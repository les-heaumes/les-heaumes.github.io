// Les Heaumes : 21 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l’ordre.
//@@ agonie.js
'use strict'
// L'agonie. Un rival à bout de souffle ne tombe pas toujours raide : si le dernier coup n'était pas décisif, il lui reste un point de vie.
// Selon son cœur et sa blessure, il rampe pour fuir, il jette ses armes et supplie, il met un genou à terre derrière son épée plantée et pare
// encore un coup, ou il se jette dans un dernier assaut. Tu l'achèves d'un coup, ou tu ne frappes pas : il est épargné, et la foule te le rend. Même victoire, même bourse.
// En plein combat, celui qui perd un bras se tient la plaie, celui qui n'en peut plus s'appuie sur son arme, celui qui n'a plus de main droite
// ramasse de la gauche. Toi aussi : seulement la pose, jamais tes gestes. Rien de tout cela à deux joueurs, en mêlée ni pendant la leçon.
const agonie={on:true,part:[.3,.55,.8],grace:5.4,assaut:5.6,suspens:0,dernier:'',conseil:null}
const agonise=p=>p.k==='agonie'
{
 const G=agonie,{repere,ici,vers,tourne,duCorps,bascule,cote9:cote10,doux:doux10,pointes}=empoigne.outils,v1=V(),v2=V(),v3=V(),vD=V(),vE=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion(),e1=new T.Euler(),m1=new T.Matrix4(),alea10=(a,b)=>a+(b-a)*Math.random()
 const dire=(p,moi,lui,d)=>say(p===a?moi:lui,d)
 // ---- Ce que chacun fait de son dernier souffle --------------------------------------------------------------------------
 // Le poids de chaque fin : le cœur, ce qui lui manque, ce qu'il tient. Jamais deux fois de suite la même.
 function penchants(p){
  const c=coeur(p),n=armsLeft(p),jambe=!!p.corps?.jambe,arme=p.armed
  const P={rampe:max(0,(1-c)*1.1+(jambe?1.2:.1)-(n?0:.7)),supplie:n?(1-c)*1.25+(n<2?.3:0):0,genoux:.45+.55*c+(arme?.3:0)+(n?0:.9),assaut:jambe||!n||!arme?0:max(0,c*1.55-.25)}
  if(P[G.dernier])P[G.dernier]*=.4;return P
 }
 G.penchants=penchants
 function choisir(p){const P=penchants(p);let s=0;for(const k in P)s+=P[k];let r=Math.random()*s;for(const k in P)if((r-=P[k])<=0&&P[k])return k;return 'genoux'}
 // Le dernier coup reçu dit si la fin est nette : un gros geste, une masse, un tonneau.
 {const s0=fight.soak;fight.soak=(p,q,kind,spot,full)=>{p.fatal10={q,kind,spot,geste:q.k==='hit'?q.geste:null,weapon:q.weapon,full,t};return s0?s0(p,q,kind,spot,full):full}}
 const seul=p=>bot&&!wire&&p===b&&!fight.melee&&!roam?.active&&!(typeof school!=='undefined'&&school)
 function peut(p){
  if(!G.on||R.software||!souffle.on||!seul(p)||p.agonie||p.air||!a.hp||a.k==='fall'||p.sous||p.monte||p.k==='held'||p.k==='hold')return false
  if(G.net?.(p))return false // tronc.js : ce coup-là coupe
  const f=p.fatal10,net=f&&f.t===t&&(f.geste==='appuye'||f.geste==='plongeant'||f.weapon==='hammer'||f.kind==='barrel'||f.kind==='slam');if(G.force)return true
  return Math.random()<G.part[p.corps?.perdu.size?2:p.corps?.fer.torse<=0?1:0]*(net?.45:1) // plus il est abîmé, plus il s'accroche
 }
 {const r0=fight.rise;fight.rise=p=>{if(r0?.(p))return true;if(!peut(p))return false;p.hp=1;entamer(p,G.force||choisir(p));return true}}
 function entamer(p,quoi){
  G.dernier=quoi;p.agonie={quoi,phase:'attente',pose:'',i:0,ne:t,t:0,graine:Math.random()*9,peur:0,patience:0,phi:0,res:0,cap:p.h,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0}
  p.repli=null;p.rompt=0;p.wait=9;p.quest9=null;p.carry&&drop(p);signal('agonie',{p,quoi})
 }
 G.entamer=entamer
 // Les étapes : [pose, durée]. La dernière reste.
 const suites10={rampe:[['plie',.62],['quatre',1.05],['rampe',99]],supplie:[['plie',.5],['supplie',99]],genoux:[['genoux',99]]}
 function tomber(p,sol){
  const A=p.agonie;p.initialHeading=p.h;Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,done:true,whoosh:true,geste:null,held:0,charge:0,guarding:false,balance:0,vy:0,wobble:0,wobbleSpeed:0,next:null,loot:null})
  A.pares=A.quoi==='genoux'&&!A.epuise&&armsLeft(p)&&(p.armed||hasShield(p))?1:0;A.bloc=0;A.pareA=-9;A.perd=null // après un dernier assaut, il n'a plus la force de parer
  if(A.quoi==='assaut')A.quoi='genoux';A.L=[...(sol?[['assis',.95]]:[]),...suites10[A.quoi]];A.phase='vit';A.i=0;A.pose=A.L[0][0];A.reste=A.L[0][1];A.passe=sol?.42:.36;A.ne=t;A.t=0
  // Les mains se libèrent pour ramper ou pour prier ; à genoux, on garde son arme : elle sert de canne.
  if(A.quoi!=='genoux'){lacher10(p);if(hasShield(p)){p.ecu=false;signal('shield',{p,h:p.h+PI/2})}}
  nuage(p,.7);foley(280,80,.16,.26);tone(110,52,.2,'triangle',.16);A.annonce=0
 }
 // La main s'ouvre : l'arme glisse du côté du poing et tombe à plat, sans jamais passer devant la tête.
 function lacher10(p,f=1){
  if(!p.armed)return;const s=p.gaucher?-1:1,o=fight.unhand?.(p,p.h-PI/2*s,1.2)?.flying,c=cos(p.h),n=sin(p.h);if(!o?.w)return
  o.v.set(s*c*1.5*f-n*.5,.5*f*f,-s*n*1.5*f-c*.5);v1.set(0,0,-1).applyQuaternion(o.q);v2.set(s*c*.8-n*.6,-.3,-s*n*.8-c*.6).normalize();o.w.crossVectors(v1,v2).multiplyScalar(4.6*f)
 }
 const nuage=(p,f)=>{if(typeof fumees==='object')for(const s of [-1,1])fumees.poussiere?.(p.x+s*.24*cos(p.h),p.floor,p.z-s*.24*sin(p.h),{n:3,v:.9,taille:.26*f+.1,force:.4,haut:.4})}
 const gemir=(p,f=1)=>{if(audioOn?.()){const g=.92+.16*Math.random();tone(172*g,118*g,.24,'triangle',.05*f);foley(620,300,.22,.05*f)}}
 // ---- Le temps qui passe ----------------------------------------------------------------------------------------------------
 const mots10={rampe:'Il rampe, il fuit',supplie:'Il demande grâce',genoux:'Un genou à terre, il tient encore'}
 function vivre(p,d){
  const A=p.agonie,q=other(p),L=dist(p,q),frappe=q.k==='hit'||q.k==='rush'||q.k==='kick'||q.k==='throw';A.t+=d;A.res+=d*(3.7+2.4*A.peur);A.peur=mix(A.peur,frappe&&L<3.6?1:L<2.7?.55:L<4?.2:0,min(1,d*7))
  if((A.reste-=d)<=0&&A.i<A.L.length-1){A.i++;A.pose=A.L[A.i][0];A.reste=A.L[A.i][1];A.passe=A.pose==='rampe'?.5:.42;A.pris[0]=A.pris[1]=false;if(A.pose==='quatre')nuage(p,.6)}
  if(!A.annonce&&A.t>.35){A.annonce=1;say(mots10[A.quoi],1.5);gemir(p)}else if(A.annonce===1&&A.t>2){A.annonce=2;say('Achève-le, ou laisse-lui la vie',2.6)}
  if((A.plainte=(A.plainte??1.4)-d)<0){A.plainte=alea10(1.6,3);gemir(p,.7)}
  if(A.pose==='quatre'){A.cap=versOu(p,q);p.h+=clamp(angleDiff(A.cap,p.h),-3.1*d,3.1*d)}
  else if(A.pose==='rampe')ramper(p,q,d)
  else{ // il te suit du regard et du buste ; il recule sur les genoux si tu entres
   p.h+=clamp(angleDiff(angle(p,q),p.h),-1.5*d,1.5*d);garder10(p,q,L,d);if(A.pose==='supplie'&&L<2.3&&A.t>1.3)glisser10(p,angle(p,q)+PI,.55*d*ease((2.3-L)/.5))
  }
  // Ne pas frapper, c'est épargner : plus vite encore si l'on s'écarte.
  if(A.i===A.L.length-1)A.temps=(A.temps||0)+d;if(A.temps>.6&&q.hp>0){A.patience=frappe?max(0,A.patience-d*2.5):A.patience+=d*(L>3.3?1.7:1);if(A.patience>G.grace||A.temps>12||(A.trainee>5.2&&A.pose==='rampe'))epargner(p)}
 }
 // La direction de la fuite : loin de toi, vers la porte la plus proche si elle est de ce côté.
 function versOu(p,q){const h=angle(p,q),w=typeof issue==='function'?issue(p,q,h):null;let c=w??h+PI,m=1.1;for(let k=0;k<4;k++){const g=gateAngle+k*PI/2,x=radius*sin(g),z=radius*cos(g),e=atan2(p.x-x,p.z-z),D=abs(angleDiff(e,h+PI));if(D<m){m=D;c=e}}
  // Un bord ou un mur devant : il oblique avant d'y être, au plus près de la voie déjà prise, et s'y tient.
  const A=p.agonie,D=portee10(p)+.45,r=A.voie??c;let sur=null;m=9;for(let k=-6;k<=6;k++){const e=abs(angleDiff(c+k*.3,r))+.09*abs(k);if(e<m&&!marche10(p,c+k*.3,D)){m=e;sur=c+k*.3}}
  A.voie=sur===c?null:sur;return sur??c}
 // Jusqu'où il s'étend devant lui : tout du long, ses mains sont loin devant ; coupé en deux, bien moins.
 const portee10=p=>p.agonie?.tronc?.62:/quatre|rampe/.test(p.agonie?.pose)?.95:.44
 // Une pente se monte, une marche arrête : la hauteur doit changer régulièrement devant lui, jusqu'au bout des bras et sous chaque main ; le mur aussi l'arrête.
 // Un tonneau sur la voie ? Seulement si l'on s'en approche : tombé contre lui, on peut s'en écarter.
 const tonneau10=(p,x,z)=>barrels.some(o=>{const l=hypot(o.x-x,o.z-z);return o.state==='ground'&&l<.95&&l<hypot(o.x-p.x,o.z-p.z)})
 const marche10=(p,h,loin)=>{const s=sin(h),c=cos(h),y=(k,x=0)=>level(p.x-k*s+x*c,p.z-k*c-x*s);let a=y(0),b=y(.22)
  for(let k=.44;k<loin+.1;k+=.22){const n=y(k);if(abs(n-2*b+a)>.05||abs(n-a)>.235)return true;a=b;b=n}
  return loin>.5&&(abs(y(loin,.42)+y(loin,-.42)-2*y(loin))>.07||hypot(p.x-loin*s,p.z-loin*c)>radius||tonneau10(p,p.x-.3*s,p.z-.3*c)||tonneau10(p,p.x-(loin-.2)*s,p.z-(loin-.2)*c))}
 function glisser10(p,h,l){const x=p.x-sin(h)*l,z=p.z-cos(h)*l;if(hypot(x,z)>radius-.5||marche10(p,h,portee10(p))||tonneau10(p,x,z))return false;p.x=x;p.z=z;p.floor=level(x,z);return true}
 function ramper(p,q,d){
  const A=p.agonie,tronc=!!A.tronc;A.phi+=d*(tronc?.82:.74);if((A.vers=(A.vers||0)-d)<0){A.vers=.6;A.cap=versOu(p,q)}
  p.h+=clamp(angleDiff(A.cap,p.h),-(A.coince?1.8:.7)*d,(A.coince?1.8:.7)*d);const pousse=abs(sin(tau*A.phi)),v=(tronc?.74:.78)*(.15+1.2*pousse)*pousse
  if(glisser10(p,p.h,v*d)){A.trainee+=v*d;A.trace+=v*d;A.coince=0}else if((A.coince=(A.coince||0)+d)>.5&&!tronc&&armsLeft(p)&&A.phase==='vit'){ // acculé : il se retourne et demande grâce
   A.quoi='supplie';A.L=[['quatre',.7],['supplie',99]];A.i=0;A.pose='quatre';A.reste=.7;A.coince=0;A.passe=.4;return}
  if(A.trace>.15){A.trace=0;const s=sin(p.h),c=cos(p.h),k=tronc?.55:.3;if(gore)saignee.tache?.(p.x+k*s+alea10(-.05,.05),p.z+k*c+alea10(-.05,.05),tronc?.36:.27,{genre:3,h:p.h+alea10(-.08,.08),etire:1.25,vie:70});if(Math.random()<.5&&typeof fumees==='object')fumees.poussiere?.(p.x+.5*s,p.floor,p.z+.5*c,{n:1,v:.5,taille:.24,force:.3,haut:.3});foley(420,160,.12,.05)}
 }
 // ---- Laisser la vie -------------------------------------------------------------------------------------------------------
 function clore(duree){G.suspens=t+duree;closing=.95;cancelAim()} // la vue reste sur la scène, puis va au vainqueur (final.js)
 G.clore=clore
 function epargner(p){
  const A=p.agonie,q=other(p);A.phase='epargne';A.i++;A.pose=A.pose==='rampe'?'rampe':'merci';A.passe=.6;A.L=[[A.pose,99]];A.i=0;p.hp=0;G.epargne=true;clore(2.2);signal('epargne',{p,par:q});say('Tu lui laisses la vie',1.9)
  if(typeof tribunes==='object'){tribunes.beau?.(q,1.5);tribunes.lancerOla?.()}if(typeof fumees==='object')fumees.fleurs?.(q.x,q.z,{n:46,duree:1.5});cheer(1.35);tone(392,588,.5,'triangle',.08);tone(494,740,.6,'sine',.06)
 }
 // ---- Achever ---------------------------------------------------------------------------------------------------------------
 {const t0=tumble;tumble=function(p,h,power){
  const A=p.agonie;if(!A||p.k!=='agonie')return t0(p,h,power);if(p.hp>0)return
  other(p).score++;A.phase='mort';A.mort=t;A.dos=/genoux|plie|assis/.test(A.pose);A.pose=A.dos&&cos(p.h-h)<0?'dos':'ventre';A.i=9;A.passe=.46;A.pares=0;A.bloc=0;lacher10(p,1.2);if(hasShield(p)&&A.dos){p.ecu=false;signal('shield',{p,h:p.h+PI/2})}
  tone(260,62,.44,'triangle',.17);foley(420,90,.24,.3);cheer(1);say('Achevé',1);A.choc=t+.4}}
 // Le coup qui achève tombe de haut, sauf si le doigt en a choisi un autre.
 {const s0=fight.strike;fight.strike=p=>{const q=other(p);if(agonise(q)&&q.agonie.phase==='vit'&&!p.next&&!armless(p)&&(!touch||touch.done)&&dist(p,q)<3.4)p.next={k:'plongeant'};s0(p)}}
 // Un corps à terre est plus bas qu'un corps debout : le coup compte quand le fer touche pour de bon (contacts.js), jamais en l'air au-dessus de lui.
 {const t0=fight.touche;fight.touche=(p,q,u,L)=>{
  if(!agonise(q)||typeof touche==='undefined'||!touche.on||!touche.vue)return t0(p,q,u,L);const g=p.geste?gestes[p.geste]:null;if(L>fight.reach(p)+.35||u<(g?g.at[0]-.06:.3))return false
  return croisent10(p,q)||p.heurt?.acte===p.act||u>(p.geste==='plongeant'?.67:g?g.at[1]-.01:.55)}}
 // Ce qui se couche trop bas pour un coup de pied haut se prend du bout du pied.
 listeners.push((name,e)=>{if(name==='act'&&e.k==='kick'&&!e.p.tir10&&agonise(other(e.p))&&/quatre|rampe|ventre|glisse/.test(other(e.p).agonie.pose))e.p.tir10={vers10:e.p.dir,frappe10:''}})
 // ---- Parer encore ------------------------------------------------------------------------------------------------------------------
 // Un genou à terre, il lui reste un bras et du fer : le premier coup venu de face, il le pare. L'écu saute, ou l'épée. Ensuite, il n'a plus rien.
 // Où se lève la garde, selon le geste qui arrive : main [x, y, z] ; pour l'écu, sa bascule et son tour ; pour le fer, le sens de la lame.
 const ecus10={haut:[-.25,1.36,-.48,.78,.05],gauche:[-.68,.98,-.32,.05,.95],droite:[-.02,1.02,-.50,.1,-.6],face:[-.15,1.06,-.52,.18,0],bas:[-.60,.54,-.34,-.06,.85]},fers10={haut:[.43,1.30,-.47,-.90,.36,-.24],gauche:[-.10,.84,-.60,-.34,.92,-.18],droite:[.52,.80,-.40,.22,.95,-.2],face:[.38,.86,-.48,-.76,.62,-.2]}
 const vient10=q=>{const g=q.geste,c=q.cote;return g==='fauche'?'bas':g==='revers'?c>0?'gauche':'droite':g==='appuye'?q.weapon==='hammer'?'haut':q.weapon==='axe'?'gauche':'face':'haut'}
 function garder10(p,q,L,d){
  const A=p.agonie,vu=A.pares>0&&A.pose==='genoux'&&q.k==='hit'&&!q.done&&L<3.9&&abs(angleDiff(angle(p,q),p.h))<1.1
  if(vu){A.ou=vient10(q);A.avec=hasShield(p)&&!(p.armed&&(A.ou==='droite'))?'ecu':'fer'}
  A.bloc=mix(A.bloc,vu||t<A.pareA+.26?1:0,min(1,d*(vu?17:6)));if(A.bloc<.004)A.bloc=0
  if(A.perd&&t>A.perd){A.perd=null;if(A.avec==='ecu'&&hasShield(p)){p.ecu=false;signal('shield',{p,h:p.h+PI/2})}else lacher10(p,1.9);foley(1500,300,.12,.2)}
 }
 // Deux fers se croisent : ils se touchent, ou viennent de passer l'un au travers de l'autre entre deux images.
 const fil10=(p,H,B)=>{p.sword.updateWorldMatrix(true,false);p.sword.getWorldPosition(H);p.sword.localToWorld(B.set(0,0,-(allonge9[p.weapon]||1.3)))},fA=V(),fB=V(),fC=V(),fD=V(),fU=V(),fV=V(),fW=V()
 function croisent10(p,q){
  const A=q.agonie;if(!(A.pares>0)||A.avec!=='fer'||A.bloc<.45||!p.sword.visible||!q.sword.visible||p.weapon==='hands')return false
  fil10(p,fA,fB);fil10(q,fC,fD);fU.subVectors(fB,fA);fV.subVectors(fD,fC);fW.subVectors(fA,fC);const a9=fU.dot(fU),b9=fU.dot(fV),c9=fV.dot(fV),d9=fU.dot(fW),e9=fV.dot(fW),D9=a9*c9-b9*b9,s=D9>1e-6?clamp((b9*e9-c9*d9)/D9):.5,r=clamp((b9*s+e9)/c9)
  v1.copy(fA).addScaledVector(fU,s);v2.copy(fC).addScaledVector(fV,r);const l=v1.distanceTo(v2),S=v3.crossVectors(fU,fV).dot(fW),passe=A.acte10===p.act&&S*A.signe10<0&&s>.05&&s<.99&&r>.02&&r<.99&&l<.5;A.acte10=p.act;A.signe10=S
  if(l>.09&&!passe)return false;(A.point10??=V()).copy(v2);return true
 }
 {const c0=fight.croise;fight.croise=(p,q)=>{const A=p.agonie;if(!A||p.k!=='agonie')return c0?.(p,q);if(A.phase!=='vit'||!(A.pares>0)||A.bloc<.45||q.k!=='hit')return false
  // Il a paré : étincelles là où les fers se touchent, le bras ploie, et ce qui a paré lui échappe.
  const h=q.dir;A.pares--;A.pareA=t;A.perd=t+.19;A.patience=0;if(A.avec==='fer'&&A.point10&&A.acte10===q.act&&typeof heurter==='function'){const o=q.heurt?.acte===q.act?q.heurt:heurter(q,'ecu',q.u);(o.P??=V()).copy(A.point10)}
  fight.eclat?.(p,q,'hit',h)||burst(p,h,'block');fight.knock?.(p,q,'hit',null)||clang();signal('guard',{p,q,h,kind:'hit'});signal('sursis',{p,q});hitStop=max(hitStop,.05);nuage(p,.7);gemir(p);cheer(.9);say('Il pare encore !',1.3);return true}}
 {const l0=fight.label;fight.label=()=>l0?.()||(b.agonie?.phase==='vit'&&!a.k&&dist(a,b)<3.1?'Achever':'')}
 {const s0=fight.score;fight.score=()=>{const s=s0?.()||'';return G.epargne&&bot?(s?s+' · ':'')+'Rival épargné':s}}
 // ---- Le dernier assaut ----------------------------------------------------------------------------------------------------------
 // Une charge, puis tout ce qui lui reste : cinq à six secondes de coups, sans garde ni saisie, plus vite, moins fort. S'il ne t'a pas eu, il s'effondre.
 {const f0=fight.pace;fight.pace=p=>(f0?.(p)??1)*(p.agonie?.phase==='assaut'?1.24:1)}
 {const f0=fight.power;fight.power=q=>(f0?.(q)??1)*(q.agonie?.phase==='assaut'?.7:1)}
 {const f0=fight.able;fight.able=(p,k,ask)=>(k==='guard'||k==='grip')&&p.agonie?.phase==='assaut'?false:f0?f0(p,k,ask):true}
 function charger10(p,d){
  const A=p.agonie,q=other(p);A.t+=d;if(!A.annonce){A.annonce=1;say('Dernier assaut !',1.5);tone(98,196,.5,'sawtooth',.07);foley(300,900,.5,.16);burst(p,p.h,'dust');cheer(.9);if(!p.k&&dist(p,q)>2.3)act(p,'rush');p.rushReady=t+99}
  p.wait=min(p.wait,.07);p.repli=null;p.rompt=0;p.jambes=0;p.haleine=0
  if((A.vapeur=(A.vapeur||0)-d)<0&&typeof fumees==='object'){A.vapeur=.12;fumees.poussiere?.(p.x,p.floor+1.3,p.z,{n:1,v:.4,taille:.2,force:.22,haut:.9,vie:.5})}
  if((t>A.fin&&q.k!=='fall'||q.hp<=0)&&!p.k){A.quoi='genoux';A.phase='attente';A.epuise=true;p.rushReady=t+2}
 }
 // ---- L'horloge ---------------------------------------------------------------------------------------------------------------------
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
 // ---- Les poses, dans le monde : origine aux pieds, -z devant lui, x à sa droite ------------------------------------------------------
 // o : b bassin, q corps, h tête, k hanches, M mains, C coudes, P chevilles, G genoux, F pieds (empoignade.js).
 const tete10=(o,x,y,z)=>o.h.setFromEuler(e1.set(x,y,z)),regard=(p,q)=>clamp(angleDiff(angle(p,q),p.h),-.8,.8)
 const plie10=(o,i,x,z,av=-2.25)=>{const s=cote10(i);ici(o.P[i],s*(.24+x),.16,.27+z);vers(o.G[i],s*.28,-.3,-1);tourne(o.F[i],av,-s*.14,0)}
 // Ce que tient une main libre : la plaie si elle est à portée, sinon le ventre.
 function mainPlaie(p,o,i,k=1){
  const s=cote10(i),C=p.corps,autre=C&&C.perdu.has(i?'brasG':'brasD'),r=.014*sin(p.agonie.res);if(autre)duCorps(o.M[i],o,-s*.30,.34+r,-carrure(p).c*.62-.10);else duCorps(o.M[i],o,s*.10,.12+r,-carrure(p).v-.10);o.C[i].set(s*.9,-.55,-.1).applyQuaternion(o.q)
 }
 const poses10={
  // Il plie : les deux genoux touchent le sable, les bras ballants.
  plie(p,o,A){
   const r=sin(A.res),w=regard(p,other(p))*.5;repere(p,p.h);ici(o.b,0,.45+.010*r,.08);tourne(o.q,-.30-.05*r,0,.05*sin(A.t*5));o.k.copy(o.q);tete10(o,-.10,w,.06*sin(A.t*5))
   for(const i of [0,1]){const s=cote10(i);plie10(o,i,0,0);duCorps(o.M[i],o,s*.52,-.06+.02*r,-.20);o.C[i].set(s*.9,-.1,.5).applyQuaternion(o.q)}
  },
  // Un genou à terre, l'autre pied planté. Armé, l'épée fichée dans le sable le tient debout ; le souffle soulève tout le corps, la tête tombe, il la relève.
  genoux(p,o,A){
   const r=sin(A.res),q=other(p),w=regard(p,q)*.7,arme=p.armed,c=ease((A.bloc-.04)/.82),e=t-A.pareA,choc=e<1.2?Math.exp(-e*8)*(1+.5*sin(e*26)):0,las=(1-A.peur)*(1-c)*max(0,sin(A.t*1.15+A.graine))**3,m=p.gaucher?-1:1,av=p.legs[0].perdu?1:p.legs[1].perdu?0:p.gaucher?1:0,deux=p.legs[0].perdu||p.legs[1].perdu
   repere(p,p.h);ici(o.b,(deux?0:-.03*cote10(av))+.012*sin(A.res*.31),(deux?.445:.50)+.016*r-.035*las+.02*c-.10*choc,.07+.05*choc)
   tourne(o.q,mix(-.20-.06*r-.16*las-(arme?.05:0),-.05,c)+.20*choc,(deux?0:.10*cote10(av))*(1-c),.035*sin(A.res*.31)-.03*las);o.k.copy(o.q);if(!deux)tourne(o.k,-.05,0,0)
   tete10(o,mix(-.02-.06*r-.34*las,.16,c)-.22*choc,w,.05*las*cote10(av)+.03*sin(A.res*.4))
   for(const i of [0,1])if(deux||i!==av)plie10(o,i,0,.02);else{const s=cote10(i);ici(o.P[i],s*.27,.151,-.36);vers(o.G[i],s*.42,.75,-.6);tourne(o.F[i],0,-s*.16,0)}
   const i=p.gaucher?0:1,j=1-i;for(const k of [0,1]){if(p.hands[k].perdu)continue;if(k===(p.corps?.perdu.has('brasD')?0:1)&&!arme||p.corps?.perdu.has(k?'brasG':'brasD'))mainPlaie(p,o,k);else{duCorps(o.M[k],o,cote10(k)*.36,-.03+.012*r,-.38);o.C[k].set(cote10(k)*.9,-.2,.4).applyQuaternion(o.q)}}
   if(arme){canne(p,o,A);o.M[i].copy(A.garde);o.C[i].set(cote10(i)*.95,-.25,.3).applyQuaternion(o.q)}
   if(p.shield.visible){ici(o.M[0],-.60,.55+.014*r,-.20);o.C[0].set(-.9,-.3,.3).applyQuaternion(o.q)}else if(arme&&!p.hands[j].perdu){o.M[j].copy(A.garde).add(vers(v1,cote10(j)*.30,.95,.05).multiplyScalar(.085));o.C[j].set(cote10(j)*.95,-.25,.3).applyQuaternion(o.q)}
   // La garde se lève devant le coup qui vient, encaisse, ploie.
   if(c>0){if(A.avec==='ecu'){const G=ecus10[A.ou]||ecus10.face;ici(v1,G[0]-.05*choc,G[1]-.17*choc,G[2]+.10*choc);o.M[0].lerp(v1,c);v2.set(-.9,-.45,.1).applyQuaternion(o.q);o.C[0].lerp(v2,c)}
    else if(arme&&A.ou!=='bas'){const G=fers10[A.ou]||fers10.face;ici(v1,(G[0]-.03*choc)*m,G[1]-.15*choc,G[2]+.10*choc);o.M[i].lerp(v1,c);v2.set(cote10(i)*.9,-.45,.1).applyQuaternion(o.q);o.C[i].lerp(v2,c);A.sens.lerp(vers(v2,G[3]*m,G[4]-.25*choc,G[5]),c).normalize()
     if(!p.hands[j].perdu&&!p.shield.visible){v2.copy(v1).addScaledVector(A.sens,-.09);o.M[j].lerp(v2,c)}}}
  },
  // Il demande grâce : les mains jointes qui montent et descendent ; dès que tu lèves le fer, il se protège et se détourne.
  supplie(p,o,A){
   const r=sin(A.res),x=A.peur,f=ease((x-.6)/.35),q=other(p),w=regard(p,q),tr=.012*sin(t*31)*(.4+x),s9=A.graine>4.5?1:-1,prie=max(0,sin(A.t*4.6))**1.5;repere(p,p.h)
   ici(o.b,tr,.475+.010*r-.03*f,.06+.07*f);tourne(o.q,-.06+.07*prie*(1-f)-.03*r+.30*f,.10*s9*f,.05*s9*f+tr);o.k.copy(o.q);tete10(o,.10+.10*prie*(1-f)-.12*f,w*.8+.55*s9*f,.12*s9*f+tr);for(const i of [0,1])plie10(o,i,.03*f,-.02)
   const ecu=p.shield.visible,un=armsLeft(p)<2
   for(const i of [0,1]){const s=cote10(i);if(p.hands[i].perdu)continue
    if(ecu&&i===0){duCorps(o.M[i],o,-.20+.08*f,.40+.26*f+tr,-.56);o.C[i].set(-.9,-.4,.2).applyQuaternion(o.q);continue}
    if(un||ecu)duCorps(v1,o,s*.10+.13*sin(A.t*4.2),.62+.05*prie,-.64);else duCorps(v1,o,s*.062,.50+.10*prie,-.62) // seul, l'autre bras fait « non » de la main
    duCorps(v2,o,s*.27,.84+(i?.07:0)+tr,-.56);o.M[i].copy(v1).lerp(v2,f);o.C[i].set(s*.95,-.5,.05).applyQuaternion(o.q)}
  },
  // Assis au sol, il se redresse sur les mains et te cherche des yeux.
  assis(p,o,A){
   const r=sin(A.res);repere(p,p.h);ici(o.b,0,.40,.26);tourne(o.q,.42-.05*r,0,.04);o.k.copy(o.q);tete10(o,-.30,regard(p,other(p)),0)
   for(const i of [0,1]){const s=cote10(i);ici(o.M[i],s*.56,.12,.74);o.C[i].set(s*.8,-.2,.9).applyQuaternion(o.q);ici(o.P[i],s*.29,.151,-.30-(i?.08:0));vers(o.G[i],s*.3,1,-.3);tourne(o.F[i],.15,-s*.3,0)}
  },
  // À quatre pattes : il fait demi-tour.
  quatre(p,o,A){
   const k=A.t*8.4,r=sin(k);repere(p,p.h);ici(o.b,.03*r,.50,.16);tourne(o.q,-.98,.05*r,.07*r);tourne(o.k,-.5,0,0);tete10(o,.42,.25*sin(k*.5),0)
   for(const i of [0,1]){const s=cote10(i),z=max(0,sin(k+i*PI));ici(o.M[i],s*.40,.12+.16*z,-.66-.10*z);o.C[i].set(s*.9,.1,.6).applyQuaternion(o.q);plie10(o,i,0,.10-.06*z,-1.9);o.P[i].y+=.05*z}
  },
  // Il rampe : un bras se plante et tire, l'autre va chercher devant ; les jambes poussent, le buste roule.
  rampe(p,o,A,d){
   if(A.tronc)return tirer10(p,o,A,d);const Gp=carrure(p),y=tau*A.phi,sw=sin(y),haut=Gp.v+.02,leve=.27+(A.col||0),n=armsLeft(p),arr=max(0,sin(A.t*1.35+A.graine))**6;repere(p,p.h)
   ici(o.b,.05*sw,haut+.02*abs(sw),.10);tourne(o.q,-(PI/2-leve-.05*abs(sw)),.17*sw,.10*sw);o.k.copy(o.q);tete10(o,.44-.10*abs(sw),-.14*sw+(A.graine>4.5?1:-1)*.85*arr,.06*sw);redresser10(p,o,A,d)
   for(const i of [0,1]){
    const s=cote10(i),m=p.hands[i],u=((A.phi+i*.5)%1+1)%1,seul9=n<2?((A.phi*1.15)%1+1)%1:u,x=n<2?seul9:u;if(m.perdu)continue
    // Plantée, la main reste où elle est dans le sable : c'est le corps qui passe. Puis elle repart devant.
    const sous=(A.sous??=[.05,.05])[i],sol=v=>{v.y=level(v.x,v.z)+.115+sous;return v};sol(ici(v1,s*.42,0,-.86))
    if(!A.pris[i]||x>=.5){v2.copy(A.pris[i]?A.main[i]:v1);const z=A.pris[i]?ease((x-.5)/.44):1;sol(o.M[i].copy(v2).lerp(v1,z)).y+=.19*sin(PI*z)*(A.pris[i]?1:0);if(x>.95||!A.pris[i]){A.main[i].copy(v1);A.pris[i]=true}}else sol(o.M[i].copy(A.main[i]))
    vers(o.C[i],s*.9,-.36+3*sous,.25)
   }
   for(const i of [0,1]){const s=cote10(i),z=sin(y+i*PI);ici(o.P[i],s*(.27+.05*max(0,z)),.17,.64-.16*max(0,z));vers(o.G[i],s*.9,-.35,-.3-.3*max(0,z));tourne(o.F[i],-1.75+.2*z,-s*.25,0)}
  },
  // Épargné : il porte la main au cœur et s'incline.
  merci(p,o,A){
   const r=sin(A.res),k=ease((A.t%9)/.9),q=other(p);repere(p,p.h);ici(o.b,0,.45+.01*r,.08);tourne(o.q,-.40-.12*sin(A.t*1.6)*k,0,0);o.k.copy(o.q);tete10(o,-.34,regard(p,q)*.3,0);for(const i of [0,1])plie10(o,i,0,0)
   for(const i of [0,1]){const s=cote10(i);if(p.hands[i].perdu)continue;if(i===(p.hands[1].perdu?0:1)&&!(p.armed&&i===(p.gaucher?0:1)))duCorps(o.M[i],o,-s*.10,.30,-carrure(p).c-.10);else if(p.armed&&i===(p.gaucher?0:1)){canne(p,o,A);o.M[i].copy(A.garde)}else if(p.shield.visible&&i===0)ici(o.M[i],-.62,.55,-.16);else ici(o.M[i],s*.40,.13,-.62);o.C[i].set(s*.9,-.3,.2).applyQuaternion(o.q)}
  },
  // Tombé pour de bon, face contre terre ou sur le dos.
  ventre(p,o,A,d){
   const Gp=carrure(p),s9=A.graine>4.5?1:-1,e=t-(A.mort||-9),x=e<1?Math.exp(-e*5.5)*sin(e*15):0;repere(p,p.h);tete10(o,.34+.5*x,.95*s9,.10*s9);if(A.tronc){ici(o.b,0,0,.42);reposer10(p,o,A,d,0,.04*s9)}else{ici(o.b,0,Gp.v+.09*max(0,x),-.04);tourne(o.q,-(PI/2-.18-.22*x-(A.col||0)),0,.06*s9);redresser10(p,o,A,d)}o.k.copy(o.q) // la joue dans le sable ; le coup le secoue tout entier
   for(const i of [0,1]){const s=cote10(i),av=i===(s9>0?1:0);if(A.tronc){ici(o.M[i],s*(av?.44:.66),0,av?-.52:.02);o.M[i].y=level(o.M[i].x,o.M[i].z)+.115+(A.sous?.[i]??.05);vers(o.C[i],s*.9,-.42+3*(A.sous?.[i]??.05),.25)}else{ici(o.M[i],s*(av?.66:.80),.115,av?-1.02:-.30);o.C[i].set(s,.3,.3).applyQuaternion(o.q)}ici(o.P[i],s*.30,.17+.34*max(0,x)*(i?1:.7),.66-.10*max(0,x));vers(o.G[i],s*.7,-.5,-.2);tourne(o.F[i],-1.8,-s*.5,0)}
  },
  dos(p,o,A){
   const Gp=carrure(p),s9=A.graine>4.5?1:-1;repere(p,p.h);ici(o.b,0,Gp.d+.005,.30);tourne(o.q,bascule(p)+.02,0,.05*s9);o.k.copy(o.q);tete10(o,.05,.5*s9,.1*s9)
   for(const i of [0,1]){const s=cote10(i);ici(o.M[i],s*.95,.12,.50-(i?.15:0));o.C[i].set(s*.75,-.5,.6).applyQuaternion(o.q);ici(o.P[i],s*.31,.151,-.34-(i?.05:0));vers(o.G[i],s*.5,1,-.2);tourne(o.F[i],.35,-s*.5,0)}
  }}
 // ---- La moitié haute ---------------------------------------------------------------------------------------------------------------
 // Elle repose pour de bon : le bord de la coupe touche le sable, et le buste se redresse juste assez pour que le heaume ne s'y enfonce pas. Elle suit la pente.
 // A.th : l'angle du buste au-dessus du sol. d nul : tout de suite. o.b (x, z) et o.h sont déjà donnés.
 // Tout le bas d'un heaume, relevé une fois par forme : les pointes sont trop espacées, elles manquaient le bord d'un heaume évasé quand il passe l'arête
 // en haut d'une rampe (il y entrait de trois centimètres). Deux cents directions autour de la verticale : un point tous les sept degrés.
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
   for(const q of H){v2.fromArray(q).applyQuaternion(o.h);v1.set(v2.x,.943+v2.y,v2.z).applyQuaternion(o.q);e=max(e,level(o.b.x+v1.x,o.b.z+v1.z)+.012-y-v1.y)}return e} // e : de combien le heaume s'enfoncerait
  let e=caler();for(let k=0;k<(d==null?6:3)&&abs(e+.026)>.006;k++){const w=A.th;A.th=clamp(A.th+clamp((e+.026)/.74,-pas,pas),.10,.85);if(A.th===w)break;e=caler()}
 }
 G.reposer=reposer10
 // Tout du long, un gros heaume toucherait le sable et soulèverait le corps entier : c'est le buste qui se redresse, le bassin reste posé.
 function redresser10(p,o,A,d){
  if(!p.head.visible||!p.worn?.heaume)return;let e=-9;for(const q of pointes(p.worn.heaume.m.geometry)){v2.fromArray(q).applyQuaternion(o.h);v1.set(v2.x,.943+v2.y,v2.z).applyQuaternion(o.q);e=max(e,p.floor+.022-o.b.y-v1.y)}
  A.col=clamp((A.col||0)+clamp(e/.9,-.8*d,3*d),0,.34)
 }
 // Ce qui touche sous le bras : le poing, l'avant-bras et le coude de cette armure-là, relevés une fois. Selon la forme, l'appui monte ou descend.
 const dessous10=new Map(),appuis10=(p,i)=>{
  const G=p.suit.geometry,cle=G.uuid+i;let L=dessous10.get(cle);if(L)return L;const P=G.attributes.position,J=G.attributes.skinIndex,X=G.index,vu=new Set()
  L=['fist','fore','elbow'].map(n=>{const k=joints.indexOf(n+(i?'R':'L')),A=[];for(let a=0;a<X.count;a++){const v=X.getX(a);if(J.getX(v)===k&&!vu.has(v)){vu.add(v);A.push(P.getX(v),P.getY(v),P.getZ(v))}}return [k,A.length?pointes({uuid:cle+n,attributes:{position:new T.BufferAttribute(new Float32Array(A),3)}}):[]]})
  if(dessous10.size>24)dessous10.clear();dessous10.set(cle,L);return L}
 // Après la pose : de combien le bras plane ou s'enfonce ; l'image suivante le corrige.
 function appuyer10(p,A){
  A.sous??=[.05,.05];for(const i of [0,1]){
   const m=p.hands[i];if(m.perdu)continue;if(p.outfit!=='armure'||m.nu){A.sous[i]=.022;continue}let bas=9
   for(const [k,L] of appuis10(p,i)){m1.multiplyMatrices(p.suit.skeleton.bones[k].matrixWorld,p.suit.skeleton.boneInverses[k]);for(const q of L){v1.fromArray(q).applyMatrix4(m1);bas=min(bas,v1.y-level(v1.x,v1.z))}}
   A.bas10=bas;const x=((A.phi*(armsLeft(p)<2?1.15:1)+i*.5)%1+1)%1,pose=A.pose!=='rampe'||x<.5||x>.94;if(bas<.004||pose)A.sous[i]=clamp(A.sous[i]+(.009-bas)*.5,-.02,.14)
  }
 }
 // Un bras se plante et tire, l'autre va chercher devant ; le buste pivote d'une épaule sur l'autre, la tête relevée.
 function tirer10(p,o,A,d){
  const y=tau*A.phi,sw=sin(y),n=armsLeft(p);repere(p,p.h);ici(o.b,.02*sw,0,.42);tete10(o,.74-.08*abs(sw),-.16*sw,.05*sw);reposer10(p,o,A,d,.15*sw,.05*sw);o.k.copy(o.q)
  for(const i of [0,1]){
   const s=cote10(i);duCorps(o.P[i],o,s*.2,-.4,0);o.G[i].set(0,0,-1);o.F[i].copy(o.q);if(p.hands[i].perdu)continue
   const x=((A.phi*(n<2?1.15:1)+i*.5)%1+1)%1,sous=(A.sous??=[.05,.05])[i],sol=v=>{v.y=level(v.x,v.z)+.115+sous;return v};sol(ici(v1,s*.41,0,-.50))
   // Plantée, la main reste où elle est dans le sable : c'est le corps qui passe. Puis elle repart devant, au ras du sol.
   if(!A.pris[i]||x>=.5){v2.copy(A.pris[i]?A.main[i]:v1);const z=A.pris[i]?ease((x-.5)/.44):1;sol(o.M[i].copy(v2).lerp(v1,z)).y+=.15*sin(PI*z)*(A.pris[i]?1:0);if(x>.95||!A.pris[i]){A.main[i].copy(v1);A.pris[i]=true}}else sol(o.M[i].copy(A.main[i]))
   vers(o.C[i],s*.9,-.42+3*sous,.25)
  }
 }
 // Sur une rampe, la pose se couche selon la pente : toute entière quand il est au sol, à moitié quand il est à genoux. mains : elles touchent déjà.
 const nor10=V();function incliner10(p,o,part,mains){
  const c=cos(p.h),n=sin(p.h),av=(level(p.x-.6*n,p.z-.6*c)-level(p.x+.6*n,p.z+.6*c))/1.2,dr=(level(p.x+.4*c,p.z-.4*n)-level(p.x-.4*c,p.z+.4*n))/.8;if(abs(av)+abs(dr)<.02||abs(av)+abs(dr)>1.2)return
  q3.setFromUnitVectors(v1.set(0,1,0),nor10.set(av*n-dr*c,1,av*c+dr*n).normalize());if(part<1)q3.slerp(q2.identity(),1-part)
  const tour=v=>{v.x-=p.x;v.y-=p.floor;v.z-=p.z;v.applyQuaternion(q3);v.x+=p.x;v.y+=p.floor;v.z+=p.z};tour(o.b);for(let i=0;i<2;i++){if(!mains)tour(o.M[i]);tour(o.P[i]);o.C[i].applyQuaternion(q3);o.G[i].applyQuaternion(q3);o.F[i].premultiply(q3)}o.q.premultiply(q3);o.k.premultiply(q3)
 }
 empoigne.agonie=(p,o,s,d)=>{const A=p.agonie;(poses10[A?.pose]||poses10.genoux)(p,o,A,d);if(A&&!A.tronc)incliner10(p,o,/quatre|rampe|ventre|dos|assis/.test(A.pose)?1:.45,A.pose==='rampe')}
 G.poses=poses10
 // ---- La cape se couche ------------------------------------------------------------------------------------------------------------------
 // Debout, elle pend ; à quatre pattes ou à plat ventre, elle retombe sur le dos, passe la ceinture, puis traîne sur les jambes et le sable.
 // Rangée par rangée, depuis la nuque : l'étoffe tombe autant qu'elle peut, et le corps l'arrête (capeDos : hauteur le long du corps, saillie du dos).
 const capeDos=[[.59,.128],[.36,.105],[.13,.085],[.04,.115],[-.08,.155],[-.20,.17],[-.29,.13],[-.34,-.02],[-1,-.12]],dosEn=(y,coupe)=>{if(coupe&&y<.2)return -9;for(let i=1;i<capeDos.length;i++){const a=capeDos[i-1],b=capeDos[i];if(y>=b[0])return mix(b[1],a[1],clamp((y-b[0])/(a[0]-b[0])))}return -.12}
 function coucher11(p,P,nx,ny){
  const A=p.agonie;if(!A||p.k!=='agonie')return;const C=p.cape;C.updateWorldMatrix(true,false);const m=C.matrixWorld.elements,k=ease((m[9]-.12)/.34),sol=p.floor+.028
  if(m[9]<-.15){for(let n=0;n<(nx+1)*(ny+1)*3;n+=3)P[n+2]=min(P[n+2],(sol-m[13]-m[1]*P[n]-m[5]*P[n+1])/m[9]);return} // sur le dos : à plat dessous
  if(A.tronc){const n1=nx+1,jc=Math.round(.38*ny);for(let j=jc+1;j<=ny;j++)for(let i=0;i<=nx;i++){const n=(j*n1+i)*3,c=(jc*n1+i)*3,f=(j-jc)/(ny-jc);P[n]=P[c];P[n+1]=P[c+1]-.055*f;P[n+2]=P[c+2]+.004*f}} // la lame a tranché la cape avec le reste
  if(k<=0)return;const q=hypot(m[5],m[9])||1,gy=-m[5]/q,gz=-m[9]/q,R9=.43,mil=nx/2|0,n1=nx+1;let y=P[mil*3+1],z=min(P[mil*3+2],dosEn(.59)),y0=y
  for(let j=0;j<=ny;j++){
   const o=j*n1*3,l=j?max(A.tronc?.002:.02,abs(P[o+mil*3+1]-y0)):0;y0=P[o+mil*3+1];if(j){let Y=y+gy*l,Z=z+gz*l;for(let i=0;i<3;i++){const s=dosEn(.59+Y,A.tronc);if(Z<s){Z=s;const e=Z-z;Y=y-sqrt(max(l*l*.12,l*l-e*e))}}y=Y;z=Z}
   for(let i=0;i<=nx;i++){const n=o+i*3,x=P[n],u=i/nx*2-1,f=P[n+2]-P[o+mil*3+2];let Z=z-(R9-sqrt(max(.004,R9*R9-x*x)))*.86+clamp(f+.09*u*u,-.05,.05)*.55;const w=m[13]+m[1]*x+m[5]*y+m[9]*Z;if(w<sol)Z+=(sol-w)/m[9];P[n+1]=mix(P[n+1],y,k);P[n+2]=mix(P[n+2],Z,k)}
  }
 }
 for(const p of fighters)if(p.cape)p.cape.coucher=(P,nx,ny)=>coucher11(p,P,nx,ny)
 {const n0=fighter;fighter=function(...r){const p=n0(...r);if(p.cape)p.cape.coucher=(P,nx,ny)=>coucher11(p,P,nx,ny);return p}}
 // ---- L'arme en canne -----------------------------------------------------------------------------------------------------------------
 // La pointe est plantée devant lui, la garde sous ses mains. Une lance se tient debout, le talon dans le sable.
 const talon10=p=>{const g=p.weapons[p.weapon]?.children[0]?.geometry;if(!g?.attributes)return .3;if(!g.boundingBox)g.computeBoundingBox();return max(.12,g.boundingBox.max.z)}
 const pique10=p=>p.weapon==='spear',lame10=p=>p.weapon==='sword'||p.weapon==='sun'
 function canne(p,o,A){ // A.garde : où est la main ; A.sens : vers où va la lame
  const l=allonge9[p.weapon]||1.3,g=A.garde??=V(),D=A.sens??=V(),m=p.gaucher?-1:1
  if(pique10(p)){const h=min(1.0,max(.7,talon10(p)));ici(g,.30*m,h,-.46);vers(D,.02*m,1,-.05);return}
  if(lame10(p)){ici(g,.05*m,.96+.02*sin(A.res),-.55);vers(D,-.03*m,-1,-.11);return} // une lame se plante presque droite, un bon tiers dans le sable
  const y=min(.92,l*.72);ici(g,.03*m,y,-.50);const z=sqrt(max(.05,(l+.03)*(l+.03)-y*y));ici(v1,.02*m,0,-.50-z);v1.y=level(v1.x,v1.z)-.03;D.subVectors(v1,g).normalize()
 }
 // Oriente la lame dans la main, sans les précautions d'aimSword : ici, la pointe doit toucher le sable.
 function planter10(p,D,w=1){
  const m=p.hands[p.gaucher?0:1].hand;m.updateWorldMatrix(true,false);const fz=v1.copy(D).negate(),fx=v2.set(cos(p.h),0,-sin(p.h));fx.addScaledVector(fz,-fx.dot(fz)).normalize();const fy=v3.crossVectors(fz,fx);q1.setFromRotationMatrix(basis3.makeBasis(fx,fy,fz));q1.premultiply(m.getWorldQuaternion(q2).invert());p.sword.quaternion.slerp(q1,w)
 }
 empoigne.tenirA=(p,o)=>{
  const A=p.agonie;if(!A)return;p.root.updateMatrixWorld(true);if(A.tronc?A.pose!=='glisse':A.pose==='rampe')appuyer10(p,A);if(p.armed&&(A.pose==='genoux'||A.pose==='merci')&&A.sens)planter10(p,A.sens);else if(p.armed)aimSword(p,p.h-.4,.02,0,undefined,undefined,.05)
  if(p.shield.visible){const G=ecus10[A.ou]||ecus10.face,c=A.avec==='ecu'?ease((A.bloc-.04)/.82):0;repere(p,p.h);tourne(q3,mix(-.10,G[3],c),mix(.62,G[4],c),.05*(1-c));p.shield.quaternion.copy(q1.copy(o.q).invert().multiply(q3))}
 }
 // Une lame plantée reste plantée : elle passe sous le sable, là où arsenal.js relève les fers qui s'y enfoncent.
 {const a0=animate;animate=function(p,d){a0(p,d);const A=p.agonie;if(A?.sens&&p.k==='agonie'&&p.armed&&(A.pose==='genoux'||A.pose==='merci')&&p.sword.parent!==world)planter10(p,A.sens)}}
 // ---- En plein combat : se tenir la plaie, s'appuyer, ramasser de la main gauche --------------------------------------------------------------
 const malDe=p=>p.mal10??={fin:0,cote:1,tient:0,appui:0,calme:0,garde:V(),sens:V(),pause:null,apres:0}
 // Au bout de ses forces : une jambe en moins, ou presque plus de vie et plus de souffle.
 const use10=p=>p.corps&&(p.corps.jambe||p.hp<=24&&!p.souffles&&bot)
 const pret10=p=>!R.software&&p.corps&&!p.light&&!(roam?.active&&p===a)&&p.outfit!==undefined&&!p.agonie
 {const c0=fight.corps;fight.corps=(p,d)=>{
  const o=c0?.(p,d);if(o&&p.agonie?.phase==='assaut'&&!R.software){const x=p.k?.45:1,y=sin(t*6.3);o.rx-=.17*x;o.tx+=.13*x+.03*y;o.rz+=.07*y*x;o.py-=.05*x+.015*abs(y);return o} // il titube, le buste en avant
  if(!o||!pret10(p))return o;const m=p.mal10;if(!m&&!use10(p))return o;const M=malDe(p),q=other(p),libre=!p.k&&!p.guarding&&!p.air,k=min(1,d*9)
  M.tient=mix(M.tient,libre&&t<M.fin?ease((M.fin-t)/.6):0,k);M.calme=libre&&p.v<.14&&!aimOf(p)?M.calme+d:0
  const veut=p.armed&&use10(p)&&libre&&M.calme>(p===a?.75:.12)&&dist(p,q)>2.75&&(p===a||M.pause);M.appui=mix(M.appui,+!!veut,min(1,d*(veut?5:16)));if(M.appui<.004)M.appui=0
  if(M.tient>.01){const s=M.cote;o.rx-=.20*M.tient;o.rz-=s*.13*M.tient;o.ry+=s*.18*M.tient;o.py-=.05*M.tient;o.tx+=.10*M.tient;o.ty+=s*-.30*M.tient}
  if(M.appui>.01){const w=M.appui,r=sin(t*4.4);o.rx-=(.20+.03*r)*w;o.py-=.05*w;o.pz-=.03*w;o.tx+=(.05-.04*r)*w;o.rz+=.03*sin(t*1.3)*w}
  return o}}
 const aimOf=p=>p===a&&(!!aiming||!!stick&&controls().strength>.1)
 {const b0=fight.bras;fight.bras=(p,A,B)=>{
  b0?.(p,A,B);if(!pret10(p))return
  // La main droite n'est plus là : c'est la gauche qui descend prendre l'arme.
  if(p.k==='loot'&&p.loot&&p.corps.perdu.has('brasD')){const w=ease(p.u/.43)-ease((p.u-.46)/.4);p.body.updateWorldMatrix(true,false);v1.set(p.loot.x,p.loot.floor+.2,p.loot.z);p.body.worldToLocal(v1);A.lerp(v1,w)}
  const M=p.mal10;if(!M)return
  if(M.tient>.01){const s=M.cote,H=s>0?A:B,r=.012*sin(t*5.2);H.lerp(v1.set(s*.34,.36+r,-.40),M.tient*.94)} // la main qui reste va au moignon
  if(M.appui>.01&&p.armed){
   const m=p.gaucher?-1:1,l=allonge9[p.weapon]||1.3,s=sin(p.h),c=cos(p.h),H=p.gaucher?A:B,O=p.gaucher?B:A,pique=pique10(p),av=pique?.44:.46,la=(pique?.30:.05)*m,y=pique?max(.8,talon10(p)):min(1.12,l*.80)
   M.garde.set(p.x-av*s+la*c,p.floor+y,p.z-av*c-la*s);if(pique)M.sens.set(-.05*s,1,-.05*c).normalize();else{const z=sqrt(max(.05,(l+.03)*(l+.03)-y*y)),x=p.x-(av+z)*s,Z=p.z-(av+z)*c;M.sens.set(x,level(x,Z)-.03,Z).sub(M.garde).normalize()}
   p.body.updateWorldMatrix(true,false);v1.copy(M.garde);p.body.worldToLocal(v1);H.lerp(v1,M.appui);if(!p.shield.visible&&!p.hands[p.gaucher?1:0].perdu)O.lerp(v2.copy(v1).add(v3.set(-.05*m,.075,0)),M.appui)
  }}}
 {const l0=fight.lame;fight.lame=(p,d)=>{l0?.(p,d);const M=p.mal10;if(M?.appui>.01&&p.armed&&pret10(p)&&p.sword.visible)planter10(p,M.sens,M.appui)}}
 // Le rival souffle un instant sur son arme quand tu es loin ; il se redresse dès que tu entres.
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
// Le corps coupé. Le coup de grâce rare : plastron tombé, torse deux fois entaillé, plus un souffle, et un revers à la lame (ou la hache appuyée).
// Le corps cède à la taille. Les jambes restent debout un instant, vacillent, puis tombent comme une statue de bois ; le haut glisse, atterrit
// sur les mains et rampe encore un peu. Une figurine tranchée net : peau, lard, chair, une vertèbre claire. Jamais au pied, au poing ni à la masse ;
// rien si l'option « Sang et blessures » est coupée. C'est la fin du duel, elle ne change aucun compte. repos : au plus une fois tous les trois duels.
const tronc10={on:true,y:.205,repos:3,tours:9,bas:null,pret:null}
if(!R.software&&saignee.trancher){
 const B=tronc10,{repere,ici,vers,tourne,duCorps,cote9:cote10,pointes}=empoigne.outils,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e1=new T.Euler(),m1=new T.Matrix4(),m2=new T.Matrix4(),jambes10=['thighL','thighR','kneeL','kneeR','shinL','shinR','footL','footR']
 lourds10.bas=[15,2.6]
 B.merite=p=>{const f=p.fatal10,c=p.corps;return !!(B.on&&B.tours>=B.repos&&gore&&saignee.on&&bot&&!wire&&!fight.melee&&!roam?.active&&p.chair&&c&&f&&f.t===t&&f.kind==='hit'&&f.q.armed&&blades.has(f.weapon)&&(f.geste==='revers'||f.weapon==='axe'&&f.geste==='appuye')&&c.fer.torse<=0&&c.coups.torse>=2&&!p.air&&!p.sol&&!p.sous&&!p.monte)} // p.sol : il lui restait un souffle, il se relèvera
 agonie.net=B.merite
 // ---- Les deux moitiés, taillées une fois par armure -------------------------------------------------------------------------------
 const moities=new Map()
 function* decouper(p){
  const lod=+p.light||0,suit=p.outfit==='armure',cle=(suit?p.suit.geometry.uuid:'nu')+'/'+p.skinMat.color.getHex()+lod;let o=moities.get(cle);if(o)return o
  const T9=chair('torse',lod),haut=saignee.trancher(T9,B.y,-1);yield;const bas=saignee.trancher(T9,B.y,1);yield;const L=haut.bord,peau=p.skinMat.color.getHex(),coupe=(cle,bord,z)=>saignee.coupe(haut.moyen,peau,{cle:cle+peau,bord,n:44,faisceaux:9,os:[[0,.62*haut.moyen*z,.27]]})
  o={haut:haut.g,bas:bas.g,capBas:coupe('tb',L,1)};yield;o.capHaut=coupe('th',a=>L(PI-a),-1);yield;if(!suit&&p.corps9){const Q=bas.g.attributes.position,X=bas.g.index.array,F=[];for(let i=0;i<X.length;i+=3)if(max(Q.getY(X[i]),Q.getY(X[i+1]),Q.getY(X[i+2]))>.12)F.push(X[i],X[i+1],X[i+2]);bas.g.setIndex(F)} // sous la ceinture, les braies couvrent tout : cette peau ne se dessine pas
  if(suit){const g=pieceOf(p.suit,['body']).g;yield;if(g.index?.count){o.ceintHaut=saignee.trancher(g,B.y,-1).g;yield;o.ceintBas=saignee.trancher(g,B.y,1).g;yield}}
  // Ce qui peut toucher le sol une fois coupé : tout le bord de la coupe, et les points saillants du buste.
  {const P=o.haut.attributes.position,X=o.haut.index,L9=[],vu=new Set();for(let i=0;i<X.count;i++){const k=X.getX(i);if(vu.has(k))continue;vu.add(k);if(P.getY(k)<B.y+.006)L9.push([P.getX(k),P.getY(k),P.getZ(k)])}o.pts=[...L9,...pointes({uuid:o.haut.uuid,attributes:{position:P}})]}
  if(moities.size>6)moities.clear();moities.set(cle,o);return o
 }
 // D'une traite quand le coup est là ; par petites étapes avant le duel (repit.js).
 const tailler=p=>{const k=decouper(p);let r;while(!(r=k.next()).done);return r.value}
 B.tailler=tailler;B.decouper=decouper
 // ---- Fendre -----------------------------------------------------------------------------------------------------------------------------
 // Fait les deux moitiés : le bas devient un objet à part (G9), le haut reste le chevalier, coupes posées. couche : le bassin garde l'axe du buste.
 function fendre(p,h,s,couche=false){
  B.tours=0;const o=tailler(p),t0=p.shorts.children;if(p.armed)fight.unhand?.(p,h+.9*s,2.6);if(hasShield(p)){p.ecu=false;signal('shield',{p,h:h-.9*s})}
  p.root.updateMatrixWorld(true);const G9=new T.Group(),inv=m1.copy(p.body.matrixWorld).invert().clone();p.body.matrixWorld.decompose(G9.position,G9.quaternion,v1);world.add(G9)
  const P=[],poser=(g,mat,M,large=9)=>{const m=new T.Mesh(g,mat);if(M)M.decompose(m.position,m.quaternion,m.scale);m.castShadow=true;G9.add(m);const A=g.attributes.position;m.updateMatrix();for(let i=0;i<A.count;i+=3){v1.fromBufferAttribute(A,i).applyMatrix4(m.matrix);if(hypot(v1.x,v1.z)<large)P.push(v1.x,v1.y,v1.z)}return m},de=m=>m2.multiplyMatrices(inv,m.matrixWorld)
  // Le bassin reste d'aplomb sur les jambes, même si le buste penchait : sinon, la statue se calerait assise.
  const qB=new T.Quaternion(),haut9=V(0,1,0).applyQuaternion(q1.copy(G9.quaternion).invert()),pli=Math.acos(clamp(haut9.y,-1,1));if(pli>.16&&!couche)qB.slerp(q2.setFromUnitVectors(v1.set(0,1,0),haut9),1-.16/pli);const mB=new T.Matrix4().makeRotationFromQuaternion(qB),bas9=M=>M?new T.Matrix4().multiplyMatrices(mB,M):mB
  if(p.outfit==='armure'){if(o.ceintBas)poser(o.ceintBas,p.hard,bas9(),.45); // le fourreau dépasse : il ne porte rien, sinon la statue tomberait dessus
  if(p.outfit==='armure')for(const n of jambes10){const i=joints.indexOf(n),E=p.suit.skeleton?.boneInverses[i].elements;if(E&&E[0]===0)continue;const g=pieceOf(p.suit,[n]).g;if(g.index?.count)poser(g,p.hard,de(p.bones[i]))}}
  poser(o.bas,p.skinMat,bas9());if(p.corps9)for(const [g,mat] of corpsNu.statue(p,inv,mB))poser(g,mat) // la peau et les braies se plient autour de ce même bassin
  else{for(const m of [t0[1],p.bare])if(m?.visible&&(m===p.bare||p.shorts.visible))poser(m.geometry,m.material,bas9(de(m)));for(const l of p.legs)for(const m of l.skin)if(m.visible)poser(m.geometry,m.material,de(m))}
  for(const l of p.legs)if(l.cap?.visible)l.cap.traverse(m=>{if(m.isMesh)poser(m.geometry,m.material,de(m))})
  const cb=poser(o.capBas,saignee.matiereCoupe,bas9(m2.makeTranslation(0,B.y,0)))
  // Le haut : c'est toujours lui, sans ses jambes.
  for(const n of ['body',...jambes10])setJoint(p,n,null);for(const l of p.legs){l.skin.forEach(m=>{m.visible=false});if(l.cap)l.cap.visible=false}t0[1].visible=p.bare.visible=false;p.shorts.visible=t0[0].visible=true
  const T8={entier:t0[0].geometry,L:[],pts:o.pts};t0[0].geometry=o.haut;const ajoute=(g,mat)=>{const m=new T.Mesh(g,mat);m.castShadow=true;p.body.add(m);T8.L.push(m);return m};if(o.ceintHaut)ajoute(o.ceintHaut,p.hard);const ch=ajoute(o.capHaut,saignee.matiereCoupe);ch.position.y=B.y;ch.rotation.x=PI;p.tronc10=T8;corpsNu.torse?.(p)
  // Le milieu des jambes devient le centre du corps : elles tomberont comme un seul objet (debris.js).
  const g0=new T.BufferGeometry();g0.setAttribute('position',new T.Float32BufferAttribute(P,3));g0.computeBoundingBox();const c=g0.boundingBox.getCenter(V());g0.translate(-c.x,-c.y,-c.z);const fant=new T.Mesh(g0,saignee.matiereCoupe);fant.visible=false;for(const m of G9.children)m.position.sub(c);G9.children.unshift(fant);fant.parent=G9;G9.position.add(v2.copy(c).applyQuaternion(G9.quaternion))
  return {G9,cb,ch,haut9,g0,c}
 }
 B.fendre=fendre
 // ---- Céder ------------------------------------------------------------------------------------------------------------------------------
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
 // ---- Le haut du corps : il glisse, tourne, et tombe sur les mains -----------------------------------------------------------------------
 agonie.poses.glisse=(p,o,A,d)=>{
  const u=clamp(A.t/.62),k=ease(u),s=A.glisse.s;repere(p,p.h);o.h.setFromEuler(e1.set(.40*k-.2*sin(PI*u),.3*s*sin(PI*u),0));ici(o.b,0,0,.05+.37*k);agonie.reposer(p,o,A,null);const y1=o.b.y-p.floor;q2.copy(o.q) // là où il va se poser
  o.b.y=p.floor+mix(.70,y1,u*u*u)+.10*sin(PI*min(1,u*1.3))*(1-u);tourne(q1,0,0,-.42*s*sin(PI*u));o.q.copy(q1).slerp(q2,k**1.4);o.k.copy(o.q)
  for(const i of [0,1]){const f=cote10(i);duCorps(v1,o,f*(.70+.12*sin(A.t*23+i)),.62+.22*sin(A.t*19+i*2),-.34);ici(v2,f*.42,.115,-.40);o.M[i].copy(v1).lerp(v2,ease((u-.5)/.5));vers(o.C[i],f*.9,-.35,.25);duCorps(o.P[i],o,f*.2,-.4,0);o.G[i].set(0,0,-1);o.F[i].copy(o.q)}
 }
 // Les jambes tombent d'un bloc, comme un arbre, droit devant elles (de dos ou de côté, elles se calent assises ou la tête en bas) : elles tournent autour
 // du bord de leurs semelles, de plus en plus vite, puis deviennent un objet (debris.js).
 function basculer11(J,d){
  const g=J.g;if(!J.pivot){
   const a9=J.corps+.1*J.s,x=-sin(a9),z=-cos(a9),A=g.children[0].geometry.attributes.position;let r=0;for(let i=0;i<A.count;i++){v1.fromBufferAttribute(A,i).applyQuaternion(g.quaternion).add(g.position);if(v1.y<J.pied.y+.05)r=max(r,(v1.x-g.position.x)*x+(v1.z-g.position.z)*z)}
   Object.assign(J,{pivot:V(g.position.x+x*r,J.pied.y,g.position.z+z*r),axe:V(z,0,-x),a:0,va:.6,q1:g.quaternion.clone(),p1:g.position.clone()})}
  J.va+=13*sin(J.a+.07)*d;J.a+=J.va*d;q1.setFromAxisAngle(J.axe,J.a);g.position.copy(J.p1).sub(J.pivot).applyQuaternion(q1).add(J.pivot);g.quaternion.copy(J.q1).premultiply(q1)
  // Rien ne passe sous le sable. Dès qu'un genou, une hanche ou le bord de la coupe touche, le poids fait le reste.
  let y=0;for(const q of J.pts){v1.fromArray(q).applyQuaternion(g.quaternion).add(g.position);y=max(y,level(v1.x,v1.z)-v1.y)}g.position.y+=y;if(J.a<1.1&&(y<.03||J.a<.6))return
  v2.copy(J.axe).multiplyScalar(J.va).cross(v1.copy(g.position).sub(J.pivot));const o=toss(g,[.4,.45,.3],g.position.clone(),g.quaternion,[v2.x,v2.y,v2.z],{owner:J.p,kind:'membre',spin:0,quoi:'bas'});o.w.copy(J.axe).multiplyScalar(J.va);o.droit10=J.droit;B.bas=null
 }
 listeners.push((name,e)=>{
  if(name==='tick'){
   const J=B.bas;if(J){
    // Les jambes : debout, elles oscillent autour des pieds ; puis la statue bascule.
    J.t+=e.d;const w=J.t<.95?.028*J.t*sin(J.t*15)+.05*ease((J.t-.45)/.5)*J.s:0;if(J.t<.95){q1.setFromAxisAngle(v1.set(cos(J.h),0,-sin(J.h)),-w);q2.setFromAxisAngle(v1.set(sin(J.h),0,cos(J.h)),w*J.s*.8);q1.multiply(q2);J.g.position.copy(J.ecart).applyQuaternion(q1).add(J.pied);J.g.quaternion.copy(J.q).premultiply(q1)}
    else basculer11(J,e.d)}
   for(const p of fighters){const A=p.agonie;if(!A?.tronc)continue
    if(A.pose==='glisse'){const u=clamp(A.t/.62),g=A.glisse,l=1.12*ease(u),w=g.h+PI/2*g.s*-1,x=g.x-sin(w)*l,z=g.z-cos(w)*l;if(hypot(x,z)<radius-.4&&abs(level(x,z)-p.floor)<.08){p.x=x;p.z=z}p.h=mix(g.h0,g.h1,u);if(u===1){fumees.poussiere?.(p.x,p.floor,p.z,{n:8,v:1.6,taille:.34,force:.5,haut:.5});foley(300,70,.24,.34);tone(92,40,.24,'triangle',.2);A.i++;A.t=0;if(armsLeft(p)){A.pose='rampe';A.passe=.3}else{A.pose='ventre';A.phase='mort'}}}
    else if(A.pose==='rampe'&&A.t>3){A.pose='ventre';A.phase='mort';A.passe=.55;A.i++;foley(260,80,.2,.2)}}
  }
  else if(name==='cut'&&e.z==='torse'&&e.n===2&&e.p.corps?.fer.torse<=0){B.pret=e.p;if(e.p===b&&bot&&!wire&&!e.p.souffles&&gore&&B.tours>=B.repos&&!fight.melee&&blades.has(a.weapon))say('Il ne tient plus · un revers le trancherait',1.6)}
  else if(name==='draw'&&B.pret&&!a.k){const p=B.pret;B.pret=null;if(p.chair)tailler(p)} // taillé d'avance, à un moment calme
  if(name==='round')B.tours++
  if(name==='mend'||name==='round'||name==='town'||name==='gore'&&!e.on){for(const p of name==='mend'?[e.p]:fighters)rendre(p);if(B.bas&&(name!=='mend'||B.bas.p===e.p)){world.remove(B.bas.g);B.bas=null}}
 })
 // Rendre le corps entier. Si l'option coupe le sang au milieu de la scène, il est couché, d'une seule pièce.
 function rendre(p){
  const T8=p.tronc10;if(!T8)return;for(const m of T8.L)m.removeFromParent();p.shorts.children[0].geometry=T8.entier;p.tronc10=null;corpsNu.torse?.(p)
  if(p.agonie?.tronc){p.agonie.tronc=false;p.agonie.phase='mort';p.agonie.pose='ventre';p.agonie.i++;setJoint(p,'body',identity);for(const l of p.legs){const z=l.f<0?'jambeG':'jambeD';if(p.outfit==='armure'&&p.corps.fer[z]>0)for(const n of zoneJoints(z))setJoint(p,n,identity);else l.skin.forEach(m=>{m.visible=true})}if(p.outfit!=='armure'){p.bare.visible=p.outfit==='nu';p.shorts.children[1].visible=p.outfit==='short'}for(const z of p.corps.perdu)dressLimb(p,z)}
 }
}
//@@ meurtri.js
'use strict'
// La peau meurtrie. À nu, le corps garde la trace de chaque coup, là où il est tombé et dans le sens où il est venu.
//  Un choc : rouge d'abord, violet ensuite, puis presque noir au centre et jaune-vert autour. Une lame : une coupure qui suit le fer, d'autant plus
//  ouverte qu'on frappe au même endroit, qui pleure, puis qui croûte. Une chute, une plaque arrachée : des éraflures en travées. Et la sueur qui
//  perle, la terre qui colle du côté où l'on est tombé, les côtes qui se marquent quand le souffle manque.
//  La chair plie sous le coup, le ventre se creuse, la respiration se coupe un instant.
// Tout est dessiné au pixel par la matière de peau de chaque chevalier : aucune facette, aucun masque, un seul programme. Rien aux habitants.
// Sang coupé dans le menu : les coupures deviennent des bandes de toile, les bleus restent.
const meurtri={on:true,max:16,bras:.34}
if(!R.software){
 const M=meurtri,NM=M.max,v1=V(),v2=V(),v3=V(),v4=V(),q1=new T.Quaternion(),noms10=['torse','epaule','bras','avant','coude','poing','cuisse','mollet','genou','pied'],alea10=(a,b)=>a+(b-a)*Math.random()
 // Chaque morceau de peau porte son numéro : 0 le torse, puis gauche et droite de chaque membre.
 const numero=(nom,gauche)=>{const i=noms10.indexOf(nom);return i<1?0:i*2-(gauche?1:0)},long10=nom=>['bras','avant','cuisse','mollet'].includes(nom)
 const marquer10=(g,n)=>{if(g&&!g.attributes.part10)g.setAttribute('part10',new T.BufferAttribute(new Float32Array(g.attributes.position.count).fill(n),1));return g}
 {const c0=chair;chair=function(nom,lod,gauche){return marquer10(c0(nom,lod,gauche),numero(nom,gauche))}}
 // ---- La matière -------------------------------------------------------------------------------------------------------------------------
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
   // La même lumière que le visage (teint.js). La terre et la croûte ternissent, la sueur et le sang frais luisent ; l'ombre des plis est rangée dans la couleur des sommets.
   teint.eclairer(s,{creux:'clamp(pow(max((vColor.g-.54)/.46,0.),1.11),0.,1.)',rouge:'vRo10',suite:'{float w9=mix(60.,95.,luit10);brille=vec4(brille.x*(1.-.8*sec10),brille.y,brille.z*(1.-.8*sec10)+.0374*luit10*(w9*.5+1.),w9);frange9*=1.-.6*sec10;}'})
  }
  return m
 }
 // Chaque chevalier de la lice a sa peau à lui ; les figurants et la ville gardent la peau commune.
 const vetir10=p=>{
  if(!M.on||!p.chair||p.light||p.roi||!fighters.includes(p)&&!p.extra)return;const avant=p.skinMat;if(avant===p.peau10)return
  const m=p.peau10??=matiere10(avant.color);m.color.copy(avant.color);if(p.filets10&&!m.userData.fiche10.filets)m.userData.fiche10.filets=p.filets10
  p.skinMat=m;for(const q of [...[...p.hands,...p.legs].flatMap(o=>o.skin),p.bare,p.shorts.children[0]])if(q.material===avant)q.material=m;marquer10(p.bare.geometry,99)
 }
 {const i0=incarner;incarner=function(p){if(p.peau10&&p.skinMat!==p.peau10&&!p.skinMat.userData.peau){/* la peau change de couleur */}i0(p);vetir10(p)}}
 {const n0=notch;notch=function(p,z,n){n0(p,z,gore&&p.peau10&&p.skinMat===p.peau10?0:n)}} // plus d'anneau rouge autour du bras : la coupure suit la lame
 if(figurines.pret)for(const p of fighters)vetir10(p)
 // ---- Où tombe le coup --------------------------------------------------------------------------------------------------------------------
 const mal=p=>p.meurtri10??={L:[],sueur:0,cotes:0,av:0,ar:0,imp:{t:9,a:0,ventre:0},coupe:0}
 const partDe=(p,z,parade)=>{ // le morceau touché : [maillage, nom, gauche]
  if(z==='torse')return [p.shorts.children[0],'torse',false];const g=z.endsWith('G'),o=(z.startsWith('bras')?p.hands:p.legs)[g?0:1],k=parade||Math.random()<.62?1:0;return z.startsWith('bras')?[o.skin[1+k],k?'avant':'bras',g]:[o.skin[k],k?'mollet':'cuisse',g]}
 // Le sommet de peau le plus proche du contact, du côté de celui qui frappe.
 function surface10(m,nom,P,D,p,g9){
  if(p?.corps9&&nom!=='torse'){const r=corpsNu.toucher(p,nom,g9,P,D,q1);if(r)return r}
  m.updateWorldMatrix(true,false);const g=chairDe(m,nom),A=g.attributes.position,N=g.attributes.normal,l=long10(nom),e=m.matrixWorld;v1.copy(P);m.worldToLocal(v1);m.getWorldQuaternion(q1).invert();v2.copy(D).applyQuaternion(q1);let b=0,s0=9
  for(let i=0;i<A.count;i++){const x=A.getX(i)-v1.x,y=(A.getY(i)-v1.y)*(l?M.bras:1),z=A.getZ(i)-v1.z,f=N.getX(i)*v2.x+N.getY(i)*v2.y+N.getZ(i)*v2.z,s=x*x+y*y+z*z+(f<.15?.05*(.15-f)+.02:0)+(l&&abs(A.getY(i))>.52?.05:0);if(s<s0){s0=s;b=i}}
  return {x:A.getX(b),y:A.getY(b)*(l?M.bras:1),z:A.getZ(b),nx:N.getX(b),ny:N.getY(b),nz:N.getZ(b)}
 }
 const chairDe=(m,nom)=>m.entier10||nom==='torse'&&m.geometry.attributes.part10===undefined?chair(nom,0):m.geometry
 // kind : 0 choc, 1 lame, 2 éraflure. taille : rayon du bleu, ou demi-longueur du trait. sens : la course du fer, dans le monde.
 function porter(p,z,kind,deg,taille,P,D,sens,parade){
  if(!p.peau10)return;const [m,nom,g]=partDe(p,z,parade);if(!m?.geometry||!m.geometry.attributes.position)return;const o=mal(p),s=surface10(m,nom,P,D,p,g),part=p.corps9?corpsNu.partie(nom,g):numero(nom,g)
  // Au même endroit, on aggrave au lieu d'empiler.
  const voisin=o.L.find(q=>q.part===part&&q.kind===kind&&hypot(q.x-s.x,q.y-s.y,q.z-s.z)<(kind===0?.10:.035));if(voisin&&(kind!==1||Math.random()<.5)){voisin.deg=min(3,voisin.deg+1);voisin.taille*=kind?1.06:1.14;voisin.ne=kind===0?max(voisin.ne,t-3):t;ecrire(p);return voisin}
  const q={part,kind,deg:min(3,deg),taille,x:s.x,y:s.y,z:s.z,ne:t,dx:1,dy:0,dz:0,mx:0,my:1,mz:0}
  if(kind){v3.copy(sens).applyQuaternion(q1);v4.set(s.nx,s.ny,s.nz).normalize();v3.addScaledVector(v4,-v3.dot(v4));if(v3.lengthSq()<.02)v3.set(-v4.z,.2,v4.x);v3.normalize();q.dx=v3.x;q.dy=v3.y;q.dz=v3.z;v3.crossVectors(v4,v3).normalize();q.mx=v3.x;q.my=v3.y;q.mz=v3.z}
  o.L.push(q);while(o.L.length>NM)o.L.splice(o.L.reduce((b,x,i,L)=>x.deg<L[b].deg||x.deg===L[b].deg&&x.ne<L[b].ne?i:b,0),1);ecrire(p);return q
 }
 M.porter=porter
 function ecrire(p){const F=p.peau10.userData.fiche10,L=mal(p).L;L.forEach((q,i)=>{F.A[i].set(q.x,q.y,q.z,q.part);if(q.kind)F.B[i].set(q.dx*q.taille,q.dy*q.taille,q.dz*q.taille,q.kind*4+q.deg);else F.B[i].set(q.taille,0,0,q.deg);F.C[i].set(q.mx,q.my,q.mz,q.ne)});F.n.value=L.length}
 // La chair plie là où ça touche ; le ventre se creuse, le souffle se coupe.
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
 // ---- À l'écoute ------------------------------------------------------------------------------------------------------------------------------
 const nettoyer=p=>{const o=p.meurtri10;if(!o)return;o.L.length=0;Object.assign(o,{sueur:0,cotes:0,av:0,ar:0,coupe:0});o.imp.t=9;if(p.peau10){const F=p.peau10.userData.fiche10;F.n.value=0;F.etat.value.set(0,0,0,0);F.imp.value.w=0;F.souf.value.set(0,0,-9,0)}}
 listeners.push((name,e)=>{
  if(name==='mend')nettoyer(e.p)
  else if(name==='gore')GG.value=e.on?1:0
  else if(name==='hit'&&e.p.corps&&e.spot&&e.p.peau10&&e.spot.z!=='tete'){if(e.spot.nu)recevoir(e.p,e.q,e.kind,e.h,e.spot.z,e.full||e.points)}
  else if(name==='cut'&&e.parade&&e.p.peau10)recevoir(e.p,e.q||other(e.p),'hit',e.h??angle(e.p,other(e.p)),e.z,10,true)
  // La plaque arrachée laisse sa trace ; et sous le fer, les gros coups avaient déjà fait des bleus.
  else if(name==='bare'&&e.p.peau10&&e.z!=='tete'){const p=e.p,z=e.z,h=e.h??p.h+PI;for(let i=0;i<(z==='torse'?2:1);i++){const w=h+alea10(-1.1,1.1),y=places[z].y+alea10(-.12,.16);porter(p,z,2,1+(Math.random()<.4),z==='torse'?.10:.055,V(p.x+.36*sin(w),p.floor+y,p.z+.36*cos(w)),V(sin(w),0,cos(w)),V(cos(w)*.8,alea10(-.6,.6),-sin(w)*.8))}
   const b=Math.round(p.bleus?.[z]||0);for(let i=0;i<min(2,b);i++){const w=h+alea10(-.7,.7),s=porter(p,z,0,1,z==='torse'?.085:.055,V(p.x+.36*sin(w),p.floor+places[z].y+alea10(-.1,.12),p.z+.36*cos(w)),V(sin(w),0,cos(w)),V(0,1,0));if(s)s.ne=t-7;}if(b)ecrire(p)}
  else if(name==='tick'){TT.value=t
   for(const p of fighters){const o=p.meurtri10,F=p.peau10?.userData.fiche10;if(!F||!p.corps)continue;const m=mal(p),k=min(1,e.d*.5),las=typeof fatigue==='function'?fatigue(p):0,nu=p.shorts.visible||p.hands.some(q=>q.nu)||p.legs.some(q=>q.nu);if(!nu)continue
    m.sueur+=(clamp(.10+las*.9+.25*(1-p.tenue))-m.sueur)*k*.6;m.cotes+=(clamp(.38+.62*las+(p.haleine||0)*.4)-m.cotes)*k
    if(p.k==='fall'&&p.landed!==m.chu&&p.u>.24){m.chu=p.landed;const dos=true;m.ar=min(1,m.ar+(dos?.36:.12));m.av=min(1,m.av+.10);if(p.shorts.visible&&p.bounces>0){const w=p.h+alea10(-.7,.7);porter(p,'torse',2,1,.10,V(p.x+.3*sin(w),p.floor+alea10(1.0,1.35),p.z+.3*cos(w)),V(sin(w),0,cos(w)),V(cos(w),.4,-sin(w)))}}else if(p.k!=='fall')m.chu=undefined
    if(p.k==='agonie'&&(p.agonie?.pose==='rampe'||p.agonie?.pose==='ventre'))m.av=min(.95,m.av+e.d*.22)
    const terre=p.marques?.terre||0;F.etat.value.set(m.sueur,m.cotes,min(1,m.av+terre*.12),min(1,m.ar+terre*.16))
    // Le coup : une bosse en creux qui revient en tremblant. Le souffle : la poitrine monte, sauf quand il est coupé.
    const i=m.imp;i.t+=e.d;const a9=i.t<.9?i.a*Math.exp(-i.t*6.5)*(cos(i.t*27)):0,c=p.choc?.phase||0,libre=t>m.coupe?1:0;m.air=mix(m.air??1,libre,min(1,e.d*(libre?3:16)))
    if(i.t<.9){F.imp.value.set(i.x,i.y,i.z,a9);F.souf.value.z=i.part;F.souf.value.w=i.a*.16*Math.exp(-i.t*7)*(i.t>.03?1:0)}else if(F.souf.value.z>-5){F.imp.value.w=0;F.souf.value.z=-9;F.souf.value.w=0}
    F.souf.value.x=(.0035+.0085*las)*sin(c)*m.air+.010*(1-m.air);F.souf.value.y=i.t<1.1?i.ventre*Math.exp(-i.t*3.6)*(1+.35*sin(i.t*21)):0
   }
  }
 })
 // Le souffle coupé plie le corps en deux, le temps de reprendre l'air.
 {const c0=fight.corps;fight.corps=(p,d)=>{const o=c0?.(p,d);if(!o)return o;const m=p.meurtri10;if(!m||t>m.coupe||p.k&&p.k!=='hurt')return o;const w=ease(clamp((m.coupe-t)/.45));o.rx-=.20*w;o.py-=.045*w;o.tx+=.16*w;return o}}
}
//@@ corpsnu.js
'use strict'
// Le corps nu : une seule peau, sculptée d'un bloc (atelier/nu), pliée par les os que knight.js pose déjà. Les anciens morceaux (bras.skin, jambe.skin)
// restent en coulisse : on ne les dessine plus, mais tout le jeu continue de les montrer, de les cacher et de les teindre, et la peau les suit.
// Un os de plus au milieu de l'épaule, du coude, du genou et de la hanche garde le volume quand ça plie ; deux autres partagent la torsion du poignet.
const corpsNu={pret:false,geo:new Map(),os:29,jambe:.3067,bras:.34,hanche:[.222,.025],epaule:[.435,.47],ourlet:-.222} // ourlet : le bas des braies dans la pose de la sculpture (atelier/nu/braies.py)
if(!R.software){
 const C=corpsNu,LJ=C.jambe,LB=C.bras,TOR=50*PI/180,A40=40*PI/180,NOMS=['corps','delto','haut','bras','coude','avant','tors1','tors2','poing','cuisse','genou','tibia','pied','hanche']
 const un=V(1,1,1),un9=V(1,1,1),X0=V(1,0,0),Y0=V(0,1,0),cadre=new T.Object3D(),q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion(),q4=new T.Quaternion(),qp9=new T.Quaternion(),q0=new T.Quaternion(),m1=new T.Matrix4(),m2=new T.Matrix4(),m3=new T.Matrix4(),mp9=new T.Matrix4(),v1=V(),v2=V(),v3=V(),v4=V(),v5=V(),v6=V(),k9=V(),a9=V(),Uf=[V(-sin(A40),-cos(A40),0),V(sin(A40),-cos(A40),0)]
 // Le rang d'un os dans le squelette : le buste, puis la droite, puis la gauche, puis la taille et le bassin, qui suit les jambes.
 const TAILLE=27,BASSIN=28,rang=(i,g)=>i===0?0:i===14?BASSIN:i===15?TAILLE:i+(g?13:0)
 // ---- Lire -----------------------------------------------------------------------------------------------------------------------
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
 // Les formes prêtes à dessiner : la gauche est la droite en miroir. part10 : le numéro de la peau pour ses marques (meurtri.js).
 const cleDe=(nom,lod,g)=>nom+(lod?'~':'')+(g?'-':''),vetu=p=>(p.outfit!=='armure'||p.enBraies)&&!p.tronc10
 C.forme=(nom,lod=0,g=false)=>C.geo.get(cleDe(nom,lod?1:0,g))
 // Un bras à demi vêtu (nippes.js) : la peau n'est dessinée qu'entre deux hauteurs, comptées de l'épaule (0) au coude (1) puis au poignet (2). Le reste est sous le gantelet ou sous les mailles, plus étroits que la main et que le bras.
 const demis9=new Map()
 C.entre=(lod,g,[de,a])=>{const cle=cleDe('bras',lod?1:0,g)+de+' '+a;let G=demis9.get(cle);if(G)return G
  const B=C.forme('bras',lod,g),P=B.attributes.position.array,I=B.index.array,u=Uf[1],l=i=>((abs(P[i*3])-C.epaule[0])*u.x+(P[i*3+1]-C.epaule[1])*u.y)/LB;G=new T.BufferGeometry();for(const k in B.attributes)G.setAttribute(k,B.attributes[k]);const X=[]
  for(const q of B.groups){const n0=X.length;for(let i=q.start;i<q.start+q.count;i+=3){const m=(l(I[i])+l(I[i+1])+l(I[i+2]))/3;if(m>=de&&m<=a)X.push(I[i],I[i+1],I[i+2])}G.addGroup(n0,X.length-n0,q.materialIndex)}
  G.setIndex(new T.BufferAttribute(new Uint16Array(X),1));G.boundingSphere=B.boundingSphere;demis9.set(cle,G);return G}
 // L'ombre de la grosse tête sur le haut du torse et des épaules ; au cou, elle rejoint celle que le visage porte sous le menton : la couture ne se voit plus.
 const ombre9=(x,y,z,nx,ny,nz)=>{const r=hypot(x,z)||1e-4,dy=1.06-y,l=hypot(x,dy,z),h=l/.40,o=clamp(.5*((ny*dy-nx*x-nz*z)/l*h+1)/(h*h))**1.5,d=r<.2&&y>.55?0:hypot(r-.2,y-.68);return (1-.35*o-.15*(.5-.5*z/r)*Math.exp(-d*d/.0064))**.9}
 // Au cou, la peau du torse s'oriente peu à peu comme celle de la tête : à la nuque, les deux se rejoignent sans pli ni trait. L'anneau et ses sens sont relevés sur les têtes du jeu.
 const nuque9=(q,i)=>{const x=q.P[i],y=q.P[i+1],z=q.P[i+2],r=hypot(x,z)||1e-4;if(y<.5||r>.4)return;const t9=.5-.5*z/r,rs=mix(.20,.165,ease((t9-.55)/.4))+.018*sin(PI*clamp(t9)),ys=mix(.68,.645,ease((t9-.6)/.4)),d=r<rs&&y>ys-.03?0:y>ys?max(0,r-rs):hypot(max(0,r-rs),y-ys),k=ease(t9/.72),w=mix(1,.55,k)*Math.exp(-d*d/.0042),o=mix(.86,.32,k),n=[x/r*o,-sqrt(1-o*o),z/r*o];let l=0;for(let c=0;c<3;c++){q.N[i+c]=mix(q.N[i+c],n[c],w);l+=q.N[i+c]**2}l=1/sqrt(l||1);for(let c=0;c<3;c++)q.N[i+c]*=l}
 // Le ventre et le creux du dos, adoucis : chaque orientation se rapproche de celle de ses voisines, sinon la lumière rasante montre les facettes. La forme ne bouge pas, les coutures non plus.
 const lisse9=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
 const adoucir9=q=>{const v=q.P.length/3,S=new Float32Array(v*3);for(let t9=0;t9<4;t9++){S.fill(0);for(let i=0;i<q.I.length;i+=3)for(let k=0;k<3;k++)for(let c=0;c<3;c++)S[q.I[i+k]*3+c]+=q.N[q.I[i+(k+1)%3]*3+c]+q.N[q.I[i+(k+2)%3]*3+c]
   for(let i=0;i<v;i++){const w=.72*lisse9(.30,.20,abs(q.P[i*3]))*lisse9(.60,.48,q.P[i*3+1]);if(w<.01)continue;const l=hypot(S[i*3],S[i*3+1],S[i*3+2])||1;let m=0;for(let c=0;c<3;c++){q.N[i*3+c]=mix(q.N[i*3+c],S[i*3+c]/l,w);m+=q.N[i*3+c]**2}m=1/sqrt(m||1);for(let c=0;c<3;c++)q.N[i*3+c]*=m}}}
 // Les braies sous les cuissardes. L'acier entoure la cuisse, sauf derrière. Là où il passe, la toile rentre dessous et bouffe au-dessus de son bord ; derrière, elle descend droit jusqu'à l'ourlet.
 // Tout ce qui touche l'acier suit l'os de la cuisse, comme lui : rien ne glisse, rien ne perce. D, G : le côté qui porte son fer. Mesures de la cuissarde, dans son repère : bord à 10 cm, rayon de 126 à 155 mm, ouverte au-delà de 124°.
 const mi13=.128,bord13=.106,haut13=.225
 C.retroussees=(lod,D,G)=>{const cle='retrousse'+(lod?1:0)+(D?'d':'')+(G?'g':'');let R=demis9.get(cle);if(R)return R
  const B=C.forme('braies',lod),A=B.attributes,S=[],mil=new Map();let I=Array.from(B.index.array)
  for(let i=0;i<A.position.count;i++){const w=new Map();for(let k=0;k<4;k++){const p=A.skinWeight.getComponent(i,k);if(p>.001){const o=A.skinIndex.getComponent(i,k);w.set(o,(w.get(o)||0)+p)}}S.push({p:[A.position.getX(i),A.position.getY(i),A.position.getZ(i)],n:[A.normal.getX(i),A.normal.getY(i),A.normal.getZ(i)],c:A.color.getX(i),l:A.lin9.getX(i),w,d:0})}
  // De près, chaque facette en fait quatre : il en faut assez pour un bourrelet rond.
  if(!lod){const N=[],m=(a,b)=>{const k=min(a,b)*65536+max(a,b);let n=mil.get(k);if(n===undefined){const u=S[a],v=S[b],w=new Map(),q=(x,y)=>x.map((e,i)=>(e+y[i])/2);for(const o of [u,v])for(const [z,p] of o.w)w.set(z,(w.get(z)||0)+p/2);n=S.push({p:q(u.p,v.p),n:q(u.n,v.n),c:(u.c+v.c)/2,l:(u.l+v.l)/2,w,d:0})-1;mil.set(k,n)}return n}
   for(let i=0;i<I.length;i+=3){const [a,b,c]=[I[i],I[i+1],I[i+2]],d=m(a,b),e=m(b,c),f=m(c,a);N.push(a,d,f,d,b,e,f,e,c,d,e,f)}I=N}
  for(const v of S){const d=v.p[0]>0;if(d?!D:!G)continue;const f=d?1:-1,x=v.p[0]*f-C.hanche[0],z=v.p[2],r=hypot(x,z)||1e-4,h=abs(atan2(x,-z)),t9=v.p[1]+mi13;if(t9>=haut13)continue
   const w=(1-lisse9(2.13,2.45,h))*(1-lisse9(.19,.235,r));if(w<.002)continue;let y,q
   if(t9>=.06){const u=(t9-.06)/(haut13-.06);y=bord13+u*(haut13-bord13);q=mix(.142,mix(max(r,.152)+.017,r,lisse9(.34,1,u)),lisse9(0,.30,u))}else{const u=(.06-t9)/.16;y=bord13-.006*lisse9(0,.1,u)-.05*u;q=mix(.142,.117,lisse9(0,.2,u))}
   const k=mix(1,q/r,w);v.p=[f*(C.hanche[0]+x*k),mix(v.p[1],y-mi13,w),z*k];v.d=min(1,w*3);v.c*=1-.34*w*Math.exp(-(((t9-.055)/.03)**2)) // un peu d'ombre dans le pli
   const T9=w*(1-lisse9(.135,haut13,y)),o=rang(9,!d);for(const [j,p] of v.w)v.w.set(j,p*(1-T9));v.w.set(o,(v.w.get(o)||0)+T9)}
  const lieux=new Map(),de=S.map(v=>{const k=v.p.map(x=>Math.round(x*4e3)).join();let o=lieux.get(k);if(!o)lieux.set(k,o=[0,0,0]);return o})
  for(let i=0;i<I.length;i+=3){const [a,b,c]=[S[I[i]].p,S[I[i+1]].p,S[I[i+2]].p],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2],n=[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx];for(let k=0;k<3;k++)for(let e=0;e<3;e++)de[I[i+k]][e]+=n[e]}
  const v9=S.length,P=new Float32Array(v9*3),N=new Float32Array(v9*3),K=new Float32Array(v9*3),L9=new Float32Array(v9),J=new Uint16Array(v9*4),W=new Float32Array(v9*4)
  S.forEach((v,i)=>{const l=hypot(...de[i])||1,m=v.n.map((x,k)=>mix(x,de[i][k]/l,v.d)),e=hypot(...m)||1,Q=[...v.w].sort((x,y)=>y[1]-x[1]).slice(0,4),s=Q.reduce((x,q)=>x+q[1],0)||1;P.set(v.p,i*3);N.set(m.map(x=>x/e),i*3);K.fill(v.c,i*3,i*3+3);L9[i]=v.l;Q.forEach(([j,p],k)=>{J[i*4+k]=j;W[i*4+k]=p/s})})
  R=new T.BufferGeometry();const set=(k,a,n)=>R.setAttribute(k,new T.BufferAttribute(a,n));set('position',P,3);set('normal',N,3);set('color',K,3);set('lin9',L9,1);set('skinIndex',J,4);set('skinWeight',W,4);R.setIndex(new T.BufferAttribute(v9>65535?new Uint32Array(I):new Uint16Array(I),1));R.boundingSphere=B.boundingSphere;demis9.set(cle,R);return R}
 // Des chausses de laine et des souliers de cuir (debuts.js), taillés dans la jambe sculptée : ils se dessinent à la place de la peau, rien ne la perce et rien ne s'ajoute.
 // Les orteils se fondent en un bout rond, la semelle est plate. Les couleurs, la jarretière et le bord du soulier sont dans la matière du lin (lin9 à -2).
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
  // Le ton des sommets revient à celui du visage (il était quatre centièmes au-dessus), teinté dans les creux comme lui.
  for(const q of L)if(q.nom==='torse')adoucir9(q)
  for(const q of L)if(q.nom!=='braies')for(let i=0;i<q.K.length;i+=3){const e=q.nom==='jambe'?1:ombre9(q.P[i],q.P[i+1],q.P[i+2],q.N[i],q.N[i+1],q.N[i+2]);for(let c=0;c<3;c++)q.K[i+c]*=.962*mix([.72,.54,.49][c],1,e);if(q.nom!=='jambe')nuque9(q,i)}
  for(const q of L)for(const g of q.nom==='bras'||q.nom==='jambe'?[false,true]:[false]){
   const v=q.P.length/3,P=q.P.slice(),N=q.N.slice(),I=q.I.slice(),G=new T.BufferGeometry(),set=(k,a,s)=>G.setAttribute(k,new T.BufferAttribute(a,s));if(g){for(let i=0;i<v;i++){P[i*3]*=-1;N[i*3]*=-1}for(let i=0;i<I.length;i+=3){const a=I[i];I[i]=I[i+1];I[i+1]=a}}
   set('position',P,3);set('normal',N,3);set('color',q.K,3)
   if(q.nom==='braies'){const T9=new Float32Array(v),K=new Float32Array(v*3);for(let i=0;i<v;i++){T9[i]=q.K[i*3+1]>.5?1:0;K.fill(q.K[i*3],i*3,i*3+3)}set('color',K,3);set('lin9',T9,1)}
   else set('part10',new Float32Array(v).fill(q.nom==='torse'?0:(q.nom==='bras'?6:14)-(g?1:0)),1)
   if(q.J){const J=new Uint16Array(v*4),de=q.nom==='braies'?[BASSIN,rang(13),rang(9),rang(13,true),rang(9,true),rang(10),rang(10,true)]:null;for(let i=0;i<v*4;i++)J[i]=q.W[i]?de?de[q.J[i]]:rang(q.J[i],g):0;set('skinIndex',J,4);set('skinWeight',q.W,4)}
   // L'avant-bras et le mollet viennent en dernier : un bandage peut les couvrir seuls.
   const U=Uf[1],bas=i=>q.nom==='bras'?((q.P[i*3]-C.epaule[0])*U.x+(q.P[i*3+1]-C.epaule[1])*U.y)/LB:(C.hanche[1]-q.P[i*3+1])/LJ
   const ranger=(G,I)=>{if(q.nom==='bras'||q.nom==='jambe'){const a=[],b=[];for(let i=0;i<I.length;i+=3)(bas(I[i])+bas(I[i+1])+bas(I[i+2])>3.06?b:a).push(I[i],I[i+1],I[i+2]);I=Uint16Array.from(a.concat(b));G.addGroup(0,a.length,0);G.addGroup(a.length,b.length,1)}G.setIndex(new T.BufferAttribute(I,1))}
   ranger(G,I);G.computeBoundingSphere();C.geo.set(cleDe(q.nom,q.lod,g),G)
   // Sous les braies, la peau couverte ne se dessine pas : elle ne risque pas de traverser la toile. La forge a rangé ses facettes à la fin.
   if(q.vus<I.length/3){const S=new T.BufferGeometry();for(const k in G.attributes)S.setAttribute(k,G.attributes[k]);ranger(S,I.slice(0,q.vus*3));S.boundingSphere=G.boundingSphere;C.geo.set(cleDe('sous-'+q.nom,q.lod,g),S)}
  }
 }
 // ---- Les os ----------------------------------------------------------------------------------------------------------------------
 // Chaque fonction écrit des matrices dans le repère de son parent (le buste, ou la hanche), à partir des articulations : attache, pli, bout, dehors du pli.
 const poser=(M,q,p)=>M.compose(p,q,un),selon=(M,a,b,pole,at,raide,p)=>{cadre.scale.set(1,1,1);frame3(cadre,a,b,pole,at,raide);if(p)cadre.position.copy(p);cadre.updateMatrix();return M.copy(cadre.matrix)}
 const tw=new T.Quaternion()
 C.osBras=(B,f,A,E,Q,pole,poing)=>{ // B[1…8]
  v5.copy(E).sub(A).normalize();q1.setFromUnitVectors(Uf[f<0?0:1],v5);poser(B[2],q1,A);poser(B[1],q2.copy(q0).slerp(q1,.5),A)
  selon(B[3],A,E,pole);selon(B[4],A,Q,pole,.5,true,E);selon(B[5],E,Q,pole);q2.copy(cadre.quaternion) // l'avant-bras
  q3.copy(q2).invert().multiply(poing);const w=2*atan2(q3.y,q3.w)-f*TOR,d=w-tau*Math.round(w/tau)
  for(let k=1;k<3;k++){m1.makeRotationFromQuaternion(tw.setFromAxisAngle(Y0,d*k/3));B[5+k].multiplyMatrices(B[5],m1)}
  poser(B[8],poing,Q)
 }
 // La jambe nue est plus courte que celle de l'armure : le genou ne plie que d'un rien au repos. Elle s'allonge dans les grandes foulées au lieu de se casser, et garde sa longueur d'armure à genoux.
 C.longueur=d=>max(mix(LJ,.34,ease((.52-d)/.12)),d/2/cos((mix(24,16,ease((d-.6)/.15)))*PI/360))
 // Un genou ne regarde jamais derrière : passé 50° de vrille par rapport au bassin (qP), il revient vers l'avant. Le coup de pied haut le retournait d'un demi-tour.
 const droit9=(qP,axe)=>{v3.set(0,-1,0).applyQuaternion(qP);v4.set(0,0,-1).applyQuaternion(qP).applyQuaternion(tw.setFromUnitVectors(v3,axe));const w=atan2(v3.crossVectors(v4,v6).dot(axe),v4.dot(v6)),a=abs(w),l=50*PI/180;if(a>l)v6.copy(v4).applyAxisAngle(axe,Math.sign(w)*l*(PI-a)/(PI-l))}
 C.osJambe=(B,H,K,A,qP,fer,cote=1)=>{ // B[9…11] ; le pied est déjà posé ; rend le genou. fer : la jambe porte ses plaques, et les braies suivent la même cuisse qu'elles
  v5.copy(A).sub(H);const d2=v5.lengthSq(),d=sqrt(d2);v6.copy(H).add(A).multiplyScalar(-.5).add(K);v6.addScaledVector(v5,-v6.dot(v5)/max(d2,1e-6));if(v6.lengthSq()<1e-6)v6.set(0,0,-1).addScaledVector(v5,v5.z/max(d2,1e-6));v6.normalize();if(qP&&!fer)droit9(qP,v2.copy(v5).divideScalar(d||1))
  // Accroupi, la jambe se replie presque sur elle-même : le genou s'ouvre alors devant, dehors et vers le haut. Sans cela il partait vers l'intérieur, et la cuisse perçait les braies. cote 0 : un coup de pied, une chute gardent leur genou.
  if(cote&&qP&&!fer&&d<.50){v2.set(cote*.46,.50,-1).applyQuaternion(qP);v2.addScaledVector(v5,-v2.dot(v5)/max(d2,1e-6));if(v2.lengthSq()>1e-4)v6.lerp(v2.normalize(),ease(clamp((.50-d)/.15))).normalize()}
  const l=fer?.34:C.longueur(d),g=v4.copy(H).add(A).multiplyScalar(.5).addScaledVector(v6,sqrt(max(4e-4,l*l-d2/4)));v3.copy(v6)
  selon(B[9],H,g,v3);const Q=cadre.quaternion.clone();selon(B[10],H,A,v3,.5,true,g);selon(B[11],g,A,v3);return {g:g.clone(),q:Q}
 }
 // La pose de la sculpture : bras écarté à 40°, jambe tendue. Ses matrices inverses servent une fois pour toutes.
 const repos=Array.from({length:C.os},()=>new T.Matrix4())
 {
  const c=cos(TOR),s=sin(TOR)
  for(const f of [1,-1]){
   const B=repos.slice(f>0?0:13);if(f<0)B[0]=repos[0];const U=Uf[f<0?0:1],A=V(f*C.epaule[0],C.epaule[1],0),E=A.clone().addScaledVector(U,LB),Q=A.clone().addScaledVector(U,2*LB)
   // le poing : colonnes c·X−s·Z, Y, c·Z+s·X, avec X=-n, Y=-u, Z=-z ; la gauche est son image dans le miroir
   const n=V(cos(A40),sin(A40),0),x=n.clone().multiplyScalar(-c).add(V(0,0,s)),y=V(-sin(A40),cos(A40),0),z=n.clone().multiplyScalar(-s).add(V(0,0,-c));if(f<0){x.y*=-1;x.z*=-1;y.x*=-1;z.x*=-1}
   C.osBras(B,f,A,E,Q,V(0,0,1),new T.Quaternion().setFromRotationMatrix(m1.makeBasis(x,y,z)))
   const H=V(f*C.hanche[0],C.hanche[1],0),K=V(H.x,H.y-LJ,0),P=V(H.x,H.y-2*LJ,0);selon(B[9],H,K,V(0,0,-1));selon(B[10],H,P,V(0,0,-1),.5,true,K);selon(B[11],K,P,V(0,0,-1));B[12].makeTranslation(P.x,P.y,P.z);B[13].makeTranslation(H.x,H.y,0)
  }
 }
 const inverses=repos.map(m=>m.clone().invert())
 // Le squelette se cale au dernier moment, quand le dessin commence : quoi qu'aient fait la marche, la chute ou la lutte, la peau suit.
 class Squelette extends T.Skeleton{constructor(p){super(Array.from({length:C.os},()=>new T.Object3D()),inverses);this.p=p}update(){C.suivre(this.p,this);super.update()}}
 const L1=Array.from({length:14},()=>new T.Matrix4())
 // droit : le bassin du corps coupé, dans le repère du buste ; la peau et la toile se calent sur lui au lieu de suivre les hanches (tronc.js).
 C.suivre=(p,sq=p.corps9.sq,droit)=>{
  const B=sq.bones,MB=p.body.matrixWorld;B[0].matrixWorld.copy(MB)
  for(const o of p.hands){
   const b=o.f<0?13:0,A=o.shoulder.position,E=v1.copy(o.elbow.position),Q=v2.copy(o.hand.position);let P=o.b.fist.quaternion
   if(o.perdu){v3.copy(Q).sub(A).normalize();E.copy(A).addScaledVector(v3,LB);Q.copy(A).addScaledVector(v3,2*LB);v3.set(o.f*.2,-.2,.9)}
   else{v3.copy(A).add(Q).multiplyScalar(-.5).add(E);if(v3.lengthSq()<4e-4){v4.copy(Q).sub(A).normalize();v3.set(o.f*.54,-.84,.77).addScaledVector(v4,-v3.dot(v4))}}
   C.osBras(L1,o.f,A,E,Q,v3.clone(),P);for(let i=1;i<9;i++)B[b+i].matrixWorld.multiplyMatrices(MB,L1[i])
   if(o.perdu&&o.cap?.y9!==undefined)calerCoupe(o.cap,B[b+3].matrixWorld,inverses[b+3],'bras',o.f<0)
  }
  // Le bassin suit la ligne des hanches, pas le buste : dans la course de côté, les jambes tournent et la poitrine reste face à l'autre. Le ventre partage la torsion.
  const H9=C.h9??=[V(),V()],e=MB.elements,s9=hypot(e[0],e[1],e[2]);v3.set(0,0,0)
  for(const l of p.legs){const h=l.thigh,M=l.leg.matrixWorld;H9[l.f<0?1:0].set(0,-.5*h.scale.y,0).applyQuaternion(h.quaternion).add(h.position).applyMatrix4(M);v3.x+=M.elements[4];v3.y+=M.elements[5];v3.z+=M.elements[6]}
  q1.setFromRotationMatrix(m1.extractRotation(MB));v4.setFromMatrixColumn(MB,1).normalize().lerp(v3.normalize(),.35).normalize() // le haut : surtout celui du buste
  v5.subVectors(H9[0],H9[1]).normalize();v6.setFromMatrixColumn(MB,0).normalize();{const w=Math.acos(clamp(v5.dot(v6),-1,1)),l=35*PI/180;if(w>2)v5.copy(v6);else if(w>l)v5.lerp(v6,(w-l)*.5/w).normalize()} // au-delà de 35°, le ventre ne prend que la moitié
  v5.addScaledVector(v4,-v5.dot(v4)).normalize();v6.crossVectors(v5,v4);q2.setFromRotationMatrix(m1.makeBasis(v5,v4,v6))
  v1.addVectors(H9[0],H9[1]).multiplyScalar(.5);v2.set(0,C.hanche[1],0).applyMatrix4(MB);v3.subVectors(v1,v2);v3.addScaledVector(v4,-.5*v3.dot(v4)) // en hauteur, il ne fait que la moitié du chemin
  v2.add(v3);un9.setScalar(s9);B[BASSIN].matrixWorld.compose(v1.set(0,-C.hanche[1]*s9,0).applyQuaternion(q2).add(v2),q2,un9)
  q3.copy(q1).slerp(q2,.5);v1.set(0,.27,0).applyMatrix4(MB);v2.set(0,.27,0).applyMatrix4(B[BASSIN].matrixWorld);v1.lerp(v2,.5);B[TAILLE].matrixWorld.compose(v1.add(v2.set(0,-.27*s9,0).applyQuaternion(q3)),q3,un9)
  if(droit||!vetu(p)){B[BASSIN].matrixWorld.copy(MB);if(droit)q2.setFromRotationMatrix(m1.extractRotation(B[BASSIN].matrixWorld.multiply(droit)));else q2.copy(q1);B[TAILLE].matrixWorld.copy(B[BASSIN].matrixWorld)} // sous une panoplie, les sangles du ventre sont raides : lui aussi
  const MP=B[BASSIN].matrixWorld;mp9.copy(MP).invert();q4.copy(q2)
  if(p.sheath.visible&&vetu(p)){p.sheath.matrixWorld.multiplyMatrices(MP,p.sheath.matrix);for(const m of p.sheath.children)m.matrixWorld.multiplyMatrices(p.sheath.matrixWorld,m.matrix)}
  for(const l of p.legs){
   const b=l.f<0?13:0,ML=l.leg.matrixWorld,h=l.thigh;v1.set(0,-.5*h.scale.y,0).applyQuaternion(h.quaternion).add(h.position);if(l.perdu){v2.set(0,LJ,0).applyQuaternion(h.quaternion);k9.addVectors(v1,v2);a9.addVectors(k9,v2)}else{k9.copy(l.knee.position);a9.copy(l.foot.position)} // une jambe perdue finit droite : le moignon dépasse de l'ourlet
   const r=C.osJambe(L1,v1,k9,a9,qp9.setFromRotationMatrix(m1.extractRotation(ML)).invert().multiply(q4),p.outfit==='armure'&&!l.nu,p.k?0:l.f);for(let i=9;i<12;i++)B[b+i].matrixWorld.multiplyMatrices(ML,L1[i]);B[b+12].matrixWorld.copy(l.foot.matrixWorld)
   // La hanche : à mi-chemin entre le bassin et la cuisse.
   m3.multiplyMatrices(mp9,ML);v2.copy(v1).applyMatrix4(m3).lerp(v3.set(l.f*C.hanche[0],C.hanche[1],0),.5);q1.setFromRotationMatrix(m1.extractRotation(m3)).multiply(r.q);B[b+13].matrixWorld.multiplyMatrices(MP,poser(m1,q2.copy(q0).slerp(q1,.5),v2))
   if(l.perdu&&l.cap?.y9!==undefined)calerCoupe(l.cap,B[b+9].matrixWorld,inverses[b+9],'jambe',l.f<0)
  }
 }
 // ---- La peau pliée hors du dessin : pour une marque, une statue, un membre qui vole --------------------------------------------------
 const plier10=(G,S)=>{ // S : la matrice de peau de chaque os ; rend des points et des normales neufs
  const A=G.attributes,n=A.position.count,P=new Float32Array(n*3),N=new Float32Array(n*3),J=A.skinIndex.array,W=A.skinWeight.array
  for(let i=0;i<n;i++){v1.fromBufferAttribute(A.position,i);v2.fromBufferAttribute(A.normal,i);let x=0,y=0,z=0,a=0,b=0,c=0;for(let k=0;k<4;k++){const w=W[i*4+k];if(!w)continue;const e=S[J[i*4+k]].elements;x+=w*(e[0]*v1.x+e[4]*v1.y+e[8]*v1.z+e[12]);y+=w*(e[1]*v1.x+e[5]*v1.y+e[9]*v1.z+e[13]);z+=w*(e[2]*v1.x+e[6]*v1.y+e[10]*v1.z+e[14]);a+=w*(e[0]*v2.x+e[4]*v2.y+e[8]*v2.z);b+=w*(e[1]*v2.x+e[5]*v2.y+e[9]*v2.z);c+=w*(e[2]*v2.x+e[6]*v2.y+e[10]*v2.z)}
   const s=1/(hypot(a,b,c)||1);P.set([x,y,z],i*3);N.set([a*s,b*s,c*s],i*3)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));for(const k of ['color','part10','lin9'])if(A[k])g.setAttribute(k,A[k]);g.setIndex(G.index);g.computeBoundingSphere();return g
 }
 const peaux9=(p,M,droit)=>{p.root.updateMatrixWorld(true);const sq=p.corps9.sq;C.suivre(p,sq,droit);return sq.bones.map((o,i)=>new T.Matrix4().multiplyMatrices(o.matrixWorld,inverses[i]).premultiply(M))}
 // Ce qui se voit des jambes et des braies, figé dans un repère : le bas du corps coupé (tronc.js).
 C.statue=(p,M,droit)=>{const S=peaux9(p,M,droit),L=[];for(const m of [p.corps9.jambes[0],p.corps9.jambes[1],p.corps9.braies])if(m.visible)L.push([plier10(m.geometry,S),m.material]);return L}
 // Le point de peau le plus proche d'un coup, dans la pose de la sculpture : les marques y restent à leur place quoi que fasse le membre.
 const zone9={bras:[1,2,3],avant:[4,5,6,7,8],cuisse:[9,13],mollet:[10,11,12]}
 C.toucher=(p,nom,g,P,D,q)=>{
  const Z=zone9[nom];if(!Z||!p.corps9)return null;p.root.updateMatrixWorld(true);C.suivre(p);const G=C.forme(nom==='bras'||nom==='avant'?'bras':'jambe',p.light,g),b=g?13:0,os=b+(nom==='bras'?3:nom==='avant'?5:nom==='cuisse'?9:11),S=m1.multiplyMatrices(p.corps9.sq.bones[os].matrixWorld,inverses[os]).invert()
  v1.copy(P).applyMatrix4(S);q.setFromRotationMatrix(m2.extractRotation(S));v2.copy(D).applyQuaternion(q);const A=G.attributes.position,N=G.attributes.normal,J=G.attributes.skinIndex,W=G.attributes.skinWeight;let k=-1,s0=99
  for(let i=0;i<A.count;i++){let w=0,j=0;for(let c=0;c<4;c++){const x=W.array[i*4+c];if(x>w){w=x;j=J.array[i*4+c]}}if(!Z.includes(j-b))continue;const x=A.getX(i)-v1.x,y=A.getY(i)-v1.y,z=A.getZ(i)-v1.z,f=N.getX(i)*v2.x+N.getY(i)*v2.y+N.getZ(i)*v2.z,s=x*x+y*y+z*z+(f<.15?.05*(.15-f)+.02:0);if(s<s0){s0=s;k=i}}
  return k<0?null:{x:A.getX(k),y:A.getY(k),z:A.getZ(k),nx:N.getX(k),ny:N.getY(k),nz:N.getZ(k)}
 }
 C.partie=(nom,g)=>nom==='torse'?0:(nom==='bras'||nom==='avant'?6:14)-(g?1:0)
 // ---- Un membre coupé -----------------------------------------------------------------------------------------------------------------
 // Le repère du membre : y court de l'attache vers le bout. On y taille net ; ce qui reste retourne dans la pose de la sculpture.
 const versMembre=(nom,g)=>{const f=g?-1:1;return (nom==='bras'?new T.Matrix4().makeBasis(V(-cos(A40),-f*sin(A40),0),V(f*sin(A40),-cos(A40),0),V(0,0,f)).setPosition(f*C.epaule[0],C.epaule[1],0):new T.Matrix4().makeBasis(V(-1,0,0),V(0,-1,0),V(0,0,1)).setPosition(f*C.hanche[0],C.hanche[1],0))}
 const coupe9={bras:.55*LB,jambe:.90*LJ},tailles=new Map()
 const passer=(g,M)=>{const c=g.clone();c.applyMatrix4(M);return c}
 function moignon9(nom,g,lod,couleur,sous=false){ // sous : par-dessous les braies, seulement ce qui dépasse de l'ourlet
  const cle=nom+(g?'-':'')+(lod?'~':'')+(sous?'s':'')+couleur;let o=tailles.get(cle);if(o)return o
  const M=versMembre(nom,g),q=saignee.trancher(passer(sous&&C.forme('sous-'+nom,lod,g)||C.forme(nom,lod,g),M.clone().invert()),coupe9[nom],1),y0=coupe9[nom],P=q.g.attributes.position,K=q.g.attributes.color,s=new T.Color(couleur),r=new T.Color(0x9a1019),B=[r.r/max(.004,s.r),r.g/max(.004,s.g),r.b/max(.004,s.b)]
  for(let i=0;i<P.count;i++){const a=atan2(P.getX(i),P.getZ(i)),k=clamp((P.getY(i)-(y0-.035-.04*(.5+.5*sin(a*3+1))-.05*max(0,sin(a*5+.4))))/.014)*.95;if(k)K.setXYZ(i,mix(K.getX(i),B[0],k),mix(K.getY(i),B[1],k),mix(K.getZ(i),B[2],k))}
  o={g:passer(q.g,M),coupe:saignee.coupe(q.moyen,couleur,{bord:q.bord,cle:'n'+cle})};o.g.clearGroups();if(tailles.size>24)tailles.clear();tailles.set(cle,o);return o
 }
 function calerCoupe(cap,W,inv,nom,g){m1.multiplyMatrices(W,inv).multiply(m2.copy(versMembre(nom,g)).multiply(m3.makeTranslation(0,coupe9[nom],0)));cap.matrixWorld.copy(m1);for(const m of cap.children)m.matrixWorld.multiplyMatrices(cap.matrixWorld,m.matrix)}
 // ---- Le bras nu d'une panoplie (gladiateur) -------------------------------------------------------------------------------------------
 // Sa peau était celle des anciens morceaux posés bout à bout : elle s'en va, la nouvelle paraît à sa place. Le brassard se resserre sur l'avant-bras,
 // la sangle d'épaule devient un bracelet de cuir ajusté au biceps. Les contacts (contacts.js) gardent la forme d'origine : pleine9.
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
   // Le nouveau bras, un peu plié, vu depuis l'avant-bras puis depuis le haut du bras de l'armure.
   const L=Array.from({length:14},()=>new T.Matrix4()),S=Array.from({length:C.os},()=>new T.Matrix4()),b=gauche?13:0,At=V(f*C.epaule[0],C.epaule[1],0),E=At.clone().addScaledVector(V(f*.35,-.92,.15).normalize(),LB),Q=E.clone().addScaledVector(V(f*.1,-.75,-.65).normalize(),LB),pole=E.clone().addScaledVector(At,-.5).addScaledVector(Q,-.5)
   cadre.scale.set(1,1,1);frame3(cadre,E,Q,pole);C.osBras(L,f,At,E,Q,pole.clone(),cadre.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(Y0,f*TOR)));for(let i=1;i<9;i++)S[b+i].multiplyMatrices(L[i],inverses[b+i])
   const G=plier10(C.forme('bras',0,!!gauche),S),vers=(a9,b9)=>{const M=selon(new T.Matrix4(),a9,b9,pole).invert(),B=G.attributes.position,Z=[];for(let i=0;i<B.count;i++)Z.push(V().fromBufferAttribute(B,i).applyMatrix4(M));return Z}
   // Le plus grand rayon de peau à chaque hauteur : un brassard rond n'est jamais percé, même quand le poignet tourne. Le nouveau poignet est plus haut : le brassard s'arrête avant la main.
   const rayons=(Z,m)=>y=>{let r9=0;for(const p of Z)if(abs(p.y-y)<.02){const q=hypot(p.x,p.z);if(q<m)r9=max(r9,q)}return r9||.09},neuf=rayons(vers(E,Q),.13),ancien=rayons(vieux.map(i=>V(P[i*3],P[i*3+1],P[i*3+2])),.2)
   for(const i of bouge){const y=P[i*3+1],q=hypot(P[i*3],P[i*3+2])||1e-4,y2=mix(-.048,.080,clamp((y+.13)/.2)),k=(neuf(max(y2,-.026))+.0035+clamp(q-ancien(y),0,.018))/q;P[i*3]*=k;P[i*3+1]=y2;P[i*3+2]*=k}
   // Le bracelet du biceps : un ruban de cuir bombé, un peu penché, posé sur la peau dans chaque direction.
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
 // ---- Habiller un chevalier de sa peau ---------------------------------------------------------------------------------------------------
 // Le torse est de la même peau que les bras ; l'ancien morceau raide ne revient que pour un corps coupé à la taille (tronc.js).
 // Un morceau en coulisse porte un calque muet : la ville et le retour à l'arène rallument tous les calques d'un rival, pas celui-là.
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
  const lin=C.lin(p);K.braies=fil('braies',()=>p.shorts.visible&&vetu(p),()=>{const [g,d]=p.legs.map(l=>p.outfit==='armure'&&!l.nu&&!l.perdu);return g||d?C.retroussees(lod,d,g):C.forme('braies',lod)},()=>lin)
 }
 // ---- Le lin : mat, tissé, la ceinture à la couleur de la cape ; il boit la terre et le sang -------------------------------------------------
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
     if(!gl_FrontFacing)diffuseColor.rgb*=vLin<-.5?.94:.42;}`) // l'envers n'est sombre que près d'un bord : ailleurs, c'est un pli qui se retourne
    .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nif(!gl_FrontFacing&&vLin<-.5)normal=-normal;\n{vec2 dh=vec2(dFdx(tisse),dFdy(tisse))*.0007+vec2(dFdx(relief9),dFdy(relief9));vec3 qx=dFdx(-vViewPosition),qy=dFdy(-vViewPosition),r1=cross(qy,normal),r2=cross(normal,qx);float det=dot(qx,r1);normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));}')}
  return m
 }
 C.moignon=moignon9 // taillé avant le duel (repit.js)
 // ---- Prendre la suite des anciens morceaux --------------------------------------------------------------------------------------------------
 {const i0=incarner;incarner=function(p){i0(p);monter(p);if(p.corps9)torse9(p)}}
 {const w0=wear;wear=function(p,kind,armed){const r=w0(p,kind,armed);if(p.corps9)torse9(p);return r}}
 {const t0=tournerCorps;tournerCorps=function(p){if(!p.corps9)t0(p)}} // la peau se cale au dessin
 {const c0=capOf;capOf=function(p,o,r){
  if(!p.corps9)return c0(p,o,r);const c=p.skinMat.color.getHex();if(o.cap&&o.cap.peau10===c)return o.cap;if(o.cap)o.cap.removeFromParent()
  const q=moignon9(o.leg?'jambe':'bras',o.f<0,p.corps9.lod,c),g=o.cap=group(o.leg||p.body),m=new T.Mesh(q.coupe,saignee.matiereCoupe);g.peau10=c;g.y9=g.y10=0;g.add(m);return g}}
 {const d0=dressLimb;dressLimb=function(p,z){d0(p,z);if(!p.corps9)return;const o=(z.startsWith('bras')?p.hands:p.legs)[z.endsWith('G')?0:1];for(const m of o.skin)if(m.entier10){m.geometry=m.entier10;m.entier10=null}}}
 {const n0=notch;notch=function(p,z,n){n0(p,z,p.corps9?0:n)}} // plus d'anneau posé autour d'un membre
 const envol=new Map()
 {const l0=limbMesh;limbMesh=function(p,z){
  if(!p.corps9)return l0(p,z);const nom=z.startsWith('bras')?'bras':'jambe',g=z.endsWith('G'),f=g?-1:1,c=p.skinMat.color.getHex(),cle=nom+(g?'-':'')+c;let q=envol.get(cle)
  if(!q){
   // Un peu plié, comme il était : le coude ou le genou garde sa forme en l'air.
   const L=Array.from({length:14},()=>new T.Matrix4()),S=Array.from({length:C.os},()=>new T.Matrix4()),b=g?13:0,h=nom==='bras'?.49:.47,A=V(0,h,0),y0=h-coupe9[nom]
   if(nom==='bras'){const E=V(0,h-LB,0),Q=E.clone().add(V(0,-cos(.62)*LB,-sin(.62)*LB));cadre.scale.set(1,1,1);frame3(cadre,E,Q,V(0,0,1));C.osBras(L,f,A,E,Q,V(0,.0,1),cadre.quaternion.clone().multiply(tw.clone().setFromAxisAngle(Y0,f*TOR)))}
   else{const K=V(0,h-LJ,0),P=K.clone().add(V(0,-cos(.55)*LJ,sin(.55)*LJ));selon(L[9],A,K,V(0,0,-1));selon(L[10],A,P,V(0,0,-1),.5,true,K);selon(L[11],K,P,V(0,0,-1));L[12].makeRotationX(-.75).setPosition(P);L[13].makeTranslation(0,h,0)}
   for(let i=1;i<14;i++)S[b+i].multiplyMatrices(L[i],inverses[b+i]);const G=plier10(C.forme(nom,0,g),S),T9=saignee.trancher(G,y0,1),r=saignee.souder([[T9.g,new T.Matrix4()]],c,(x,y,z)=>{const a=atan2(x,z),e=y0-.03-.05*(.5+.5*sin(a*3+1))-.05*max(0,sin(a*5+.4));return clamp((y-e)/.012)*.94})
   q={g:r,coupe:saignee.coupe(T9.moyen,c,{bord:T9.bord,cle:'v'+cle}),y:y0};if(envol.size>24)envol.clear();envol.set(cle,q)
  }
  const m=new T.Mesh(q.g,saignee.matiereChair),k=new T.Mesh(q.coupe,saignee.matiereCoupe);m.castShadow=true;k.position.y=q.y;m.add(k);return m}}
 // ---- Arrivée du fichier ----------------------------------------------------------------------------------------------------------------------
 C.poser=B=>{batir(C.lire(B));C.pret=true;const c0=chair;chair=function(nom,lod,g){return nom==='torse'?C.forme('torse',lod):c0(nom,lod,g)};for(const p of tousLesChevaliers())if(p.chair){incarner(p);denuder9(p)}}
 C.charger=async()=>{const r=await fetch('corps.txt?v=52');if(!r.ok)throw r.status;const s=atob((await r.text()).trim()),o=new Uint8Array(s.length);for(let i=0;i<s.length;i++)o[i]=s.charCodeAt(i);C.poser(await deplier(o.buffer))}
 if(typeof fetch==='function'&&typeof document.createElement==='function')C.charger().catch(()=>{}) // sans ce fichier, les anciens morceaux restent en place
}
//@@ mains.js
'use strict'
// Les mains. Une vraie main, qui s'ouvre et se ferme doigt par doigt : à plat sous une assiette, en pince au-dessus du sel, en griffe sur une carotte, autour d'une cuillère.
// Celle du corps nu (corpsnu.js) est un poing d'un seul tenant : elle s'efface, et celle-ci prend sa place au bout de l'avant-bras, sous un bracelet de cuir.
//   mains27.gestes[nom]                       les poses : quatre doigts [écart, trois plis] et le pouce [trois tours, deux plis]
//   mains27.prendre(p) · lacher(p)            les deux mains d'un chevalier apparaissent, ou rendent la place aux poings
//   mains27.poser(p,i,{ou,q,geste,coude,k})   i : 0 la gauche, 1 la droite ; ou : le creux de la main, dans le repère du buste ; q : son sens ; coude : le dehors du coude
// Repère d'une main, celui du poing : y monte vers le coude, les doigts partent vers -y, la paume regarde +z ; à droite, le pouce est du côté des x négatifs.
const mains27={on:true}
{
 const H=mains27,{hypot,sqrt,min,max,abs,sin,cos}=Math,lie=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return min(a,b)-h*h*k*.25} // deux chairs qui se fondent
 // ---- L'anatomie : la base, l'écart au repos, trois phalanges, quatre rayons ----------------------------------------------------------------
 const D9=H.doigts=[
  {b:[-.089,-.046,.003],e:-.27,L:[.068,.048,.040],r:[.0330,.0315,.0292,.0262]},
  {b:[-.030,-.058,.000],e:-.085,L:[.076,.053,.042],r:[.0338,.0322,.0298,.0266]},
  {b:[.030,-.054,.000],e:.105,L:[.070,.049,.040],r:[.0328,.0312,.0288,.0258]},
  {b:[.086,-.038,.004],e:.31,L:[.054,.038,.034],r:[.0300,.0284,.0264,.0238]}],P9=H.pouce={b:[-.060,.066,.020],d:[[-.80,-.52,.30],[-.66,-.72,.22],[-.60,-.79,.12]],L:[.066,.056,.046],r:[.0420,.0375,.0345,.0300]}
 const norme=v=>{const l=hypot(...v)||1;return v.map(x=>x/l)},plus=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k]
 // Au repos, chaque chaîne d'os est droite ; ses articulations, et le sens de chaque phalange.
 const chaines=[...D9.map(o=>{const d=[sin(o.e),-cos(o.e),0],J=[o.b];for(const l of o.L)J.push(plus(J.at(-1),d,l));return {J,d:[d,d,d],r:o.r,n:[0,0,1]}}),(()=>{const J=[P9.b],d=P9.d.map(norme);P9.L.forEach((l,i)=>J.push(plus(J.at(-1),d[i],l)));return {J,d,r:P9.r,n:norme([.42,-.10,.90])}})()]
 H.chaines=chaines
 // ---- La forme : une distance signée, un volume après l'autre -------------------------------------------------------------------------------
 const cone=(x,y,z,A,B,ra,rb)=>{const bx=B[0]-A[0],by=B[1]-A[1],bz=B[2]-A[2],px=x-A[0],py=y-A[1],pz=z-A[2],u=min(1,max(0,(px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz)));return hypot(px-bx*u,py-by*u,pz-bz*u)-(ra+(rb-ra)*u)},boule=(x,y,z,c,r,sx=1,sy=1,sz=1)=>{const a=(x-c[0])/sx,b=(y-c[1])/sy,d=(z-c[2])/sz,l=hypot(a,b,d);return (l-r)*min(sx,sy,sz)}
 const pas=(a,b,v)=>{const u=min(1,max(0,(v-a)/(b-a)));return u*u*(3-2*u)}
 const paume=(x,y,z)=>{
  const w=.052+.036*pas(.125,-.005,y),e=.020+.005*pas(-.05,.05,y),qx=abs(x)-w,qy=abs(y-.036)-.070,qz=abs(z+.002)-e,r=.029;let d=hypot(max(qx,0),max(qy,0),max(qz,0))+min(max(qx,qy,qz),0)-r
  d=lie(d,cone(x,y,z,[0,.085,-.002],[0,.138,-.002],.0660,.0735),.040) // le poignet, qui finit en boule : il tourne dans son bracelet
  d=lie(d,boule(x,y,z,[-.050,.046,.030],.040,1,1.25,.86),.030);d=lie(d,boule(x,y,z,[.058,.036,.022],.036,.86,1.55,.88),.030) // les deux coussins de la paume
  for(const o of D9)d=lie(d,boule(x,y,z,[o.b[0]*.98,o.b[1]+.010,-.012],.0285),.022) // les nœuds, sur le dos
  return -lie(-d,boule(x,y,z,[.006,-.004,.088],.046,1.25,1.35,1),.030)} // le creux
 const doigt=(x,y,z,c)=>{let d=9;for(let i=0;i<3;i++){const e=cone(x,y,z,c.J[i],c.J[i+1],c.r[i],c.r[i+1]);d=i?lie(d,e,.008):e}const J=c.J[3],D=c.d[2],n=c.n,b=c.r[3];return lie(d,boule(x,y,z,[J[0]-D[0]*.012+n[0]*.006,J[1]-D[1]*.012+n[1]*.006,J[2]-D[2]*.012+n[2]*.006],b*.98),.012)} // la pulpe, du côté de la paume
 const forme=H.forme=(x,y,z)=>{const p=paume(x,y,z);let d=p;for(let i=0;i<5;i++)d=min(d,lie(p,doigt(x,y,z,chaines[i]),i<4?.020:.034));return d}
 // ---- La peau : un filet jeté sur la forme, puis tiré jusqu'à elle ---------------------------------------------------------------------------
 const LO=[-.250,-.292,-.098],HI=[.150,.222,.112],os=16,tenue=v=>min(1,max(0,v))
 function* mailler(h){
  const n=[0,1,2].map(i=>Math.ceil((HI[i]-LO[i])/h)+1),[nx,ny,nz]=n,F=new Float32Array(nx*ny*nz),at=(i,j,k)=>(k*ny+j)*nx+i,g=3,pres=h*g*1.05
  // De loin en loin d'abord : on ne regarde de près que là où la peau passe.
  F.fill(1);const vu=new Uint8Array(nx*ny*nz),lire=(i,j,k)=>{const q=at(i,j,k);if(!vu[q]){vu[q]=1;F[q]=forme(LO[0]+i*h,LO[1]+j*h,LO[2]+k*h)}return F[q]}
  for(let k=0;k<nz;k+=g)for(let j=0;j<ny;j+=g){yield;for(let i=0;i<nx;i+=g){const c=forme(LO[0]+(i+g/2)*h,LO[1]+(j+g/2)*h,LO[2]+(k+g/2)*h);if(abs(c)>pres){if(c<0)for(let z=k;z<=k+g&&z<nz;z++)for(let y=j;y<=j+g&&y<ny;y++)for(let x=i;x<=i+g&&x<nx;x++){const q=at(x,y,z);if(!vu[q])F[q]=-1}continue}for(let z=k;z<=k+g&&z<nz;z++)for(let y=j;y<=j+g&&y<ny;y++)for(let x=i;x<=i+g&&x<nx;x++)lire(x,y,z)}}
  const P=[],I=[],ici=new Int32Array(nx*ny*nz).fill(-1),coin=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],arete=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]]
  for(let k=0;k<nz-1;k++,yield)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let s=0;const V9=coin.map(([a,b,c],m)=>{const v=F[at(i+a,j+b,k+c)];if(v<0)s|=1<<m;return v});if(!s||s===255)continue;let x=0,y=0,z=0,c=0;for(const [a,b] of arete){if((s>>a&1)===(s>>b&1))continue;const u=V9[a]/(V9[a]-V9[b]);x+=coin[a][0]+(coin[b][0]-coin[a][0])*u;y+=coin[a][1]+(coin[b][1]-coin[a][1])*u;z+=coin[a][2]+(coin[b][2]-coin[a][2])*u;c++}
   ici[at(i,j,k)]=P.length/3;P.push(LO[0]+(i+x/c)*h,LO[1]+(j+y/c)*h,LO[2]+(k+z/c)*h)}
  const q4=(a,b,c,d,sens)=>{if(a<0||b<0||c<0||d<0)return;sens?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c)}
  for(let k=1;k<nz-1;k++,k%6||(yield))for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const v=F[at(i,j,k)]<0;if(v!==F[at(i+1,j,k)]<0)q4(ici[at(i,j-1,k-1)],ici[at(i,j,k-1)],ici[at(i,j,k)],ici[at(i,j-1,k)],v);if(v!==F[at(i,j+1,k)]<0)q4(ici[at(i-1,j,k-1)],ici[at(i-1,j,k)],ici[at(i,j,k)],ici[at(i,j,k-1)],v);if(v!==F[at(i,j,k+1)]<0)q4(ici[at(i-1,j-1,k)],ici[at(i,j-1,k)],ici[at(i,j,k)],ici[at(i-1,j,k)],v)}
  const N=new Float32Array(P.length),e=.0016;for(let v=0;v<P.length;v+=3){if(v%360===0)yield;let x=P[v],y=P[v+1],z=P[v+2],a,b,c;for(let t9=0;t9<2;t9++){const d=forme(x,y,z);a=forme(x+e,y,z)-forme(x-e,y,z);b=forme(x,y+e,z)-forme(x,y-e,z);c=forme(x,y,z+e)-forme(x,y,z-e);const l=hypot(a,b,c)||1;a/=l;b/=l;c/=l;const k=max(-h*.6,min(h*.6,d));x-=a*k;y-=b*k;z-=c*k}P[v]=x;P[v+1]=y;P[v+2]=z;N[v]=a;N[v+1]=b;N[v+2]=c}
  return {P,N,I}}
 // Les ongles : cinq petites coques bombées, posées sur le dos de la dernière phalange, avec leur lunule.
 function ongles(m,J,W,K){const P=[...m.P],N=[...m.N],I=[...m.I],J9=[...J],W9=[...W],K9=[...K],nu=8,nv=6
  chaines.forEach((c,q)=>{const D=c.d[2],n=c.n.map(v=>-v),o=c.J[3],R9=c.r[3],k0=n[0]*D[0]+n[1]*D[1]+n[2]*D[2],up=norme(plus(n,D,-k0)),la=[up[1]*D[2]-up[2]*D[1],up[2]*D[0]-up[0]*D[2],up[0]*D[1]-up[1]*D[0]],d0=P.length/3
   for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu*2-1,v=j/nv*2-1,w=sqrt(max(0,1-.50*v**4*(v>0?1.2:1)))*(1-.06*v),a=u*w*.74,b=v*.80*R9+R9*.12,ch=a*1.05,bord=max(abs(u),abs(v)),haut=.0024*(1-bord**6),R8=(R9+(c.r[2]-R9)*max(0,-b)/c.r[2]*.9)*.985+haut,l=[0,1,2].map(t9=>o[t9]+D[t9]*b*.92+(la[t9]*sin(ch)+up[t9]*cos(ch))*R8+up[t9]*(-.16*R9*max(0,b/R9)**2)),nn=norme([0,1,2].map(t9=>la[t9]*(sin(ch)+.45*u**5)+up[t9]*cos(ch)+D[t9]*(.10+.45*v**5)))
    P.push(...l);N.push(...nn);J9.push(1+q*3+2,0,0,0);W9.push(1,0,0,0);const lu=pas(-.42,-.62,v-.12*(1-u*u)),br=pas(.86,1,bord),bout=pas(.74,.92,v);K9.push(1.16+.06*lu-.34*br,1.06+.18*lu+.14*bout-.46*br,1.04+.24*lu+.20*bout-.46*br)}
   for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const e=d0+j*(nu+1)+i,f=e+nu+1;I.push(e,f,e+1,e+1,f,f+1)}})
  return {P,N,I,J:new Uint8Array(J9),W:new Float32Array(W9),K:new Float32Array(K9)}}
 // Qui tire sur la peau : la paume, puis chaque phalange ; à l'articulation, moitié-moitié. Les couleurs : l'ongle, les plis, le bout des doigts un peu plus rose.
 function* habiller(m){
  const n=m.P.length/3,J=new Uint8Array(n*4),W=new Float32Array(n*4),K=new Float32Array(n*3)
  for(let v=0;v<n;v++){if(v%160===0)yield;const x=m.P[v*3],y=m.P[v*3+1],z=m.P[v*3+2],nx=m.N[v*3],ny=m.N[v*3+1],nz=m.N[v*3+2],p=paume(x,y,z);let q=-1,e=9;for(let i=0;i<5;i++){const d=doigt(x,y,z,chaines[i]);if(d<e){e=d;q=i}}
   const c=chaines[q],w=[0,0,0,0];{let s=-9;const A=c.J,rel=(j)=>(x-A[j][0])*c.d[min(2,j)][0]+(y-A[j][1])*c.d[min(2,j)][1]+(z-A[j][2])*c.d[min(2,j)][2],l=q===4?[.020,.022,.018]:[.022,.019,.016]
    const a=pas(-l[0],l[0],rel(0))*pas(.012,-.006,e-p),b=pas(-l[1],l[1],rel(1))*a,d=pas(-l[2],l[2],rel(2))*b;w[0]=1-a;w[1]=a-b;w[2]=b-d;w[3]=d}
   for(let k=0;k<4;k++){J[v*4+k]=k?1+q*3+k-1:0;W[v*4+k]=w[k]}
   let r=1,g=1,b=1;const teinte=(R9,G9,B9,k)=>{r*=1+(R9-1)*k;g*=1+(G9-1)*k;b*=1+(B9-1)*k};{const D=c.d[2],n9=c.n,bx=x-c.J[3][0],by=y-c.J[3][1],bz=z-c.J[3][2],le=bx*D[0]+by*D[1]+bz*D[2],dos=-(nx*n9[0]+ny*n9[1]+nz*n9[2])
     teinte(1.04,.90,.88,.55*pas(-.030,.004,le)*pas(.2,-.4,dos))
     // Les plis de la paume, à chaque articulation, et les nœuds un peu rouges sur le dos.
     for(let k=0;k<3;k++){const A=c.J[k],d9=c.d[k],t9=(x-A[0])*d9[0]+(y-A[1])*d9[1]+(z-A[2])*d9[2]-(k?0:.022);if(e<p+.012){teinte(.80,.66,.60,.42*pas(.0042,.0010,abs(t9))*pas(.1,-.5,dos)*(q<4||k?1:0));teinte(1.05,.90,.87,.42*pas(.020,.002,abs(t9))*pas(.3,.9,dos))}}}
   if(p<e-.004){ // les trois lignes de la main
    const ligne=(f,k)=>teinte(.80,.66,.61,k*pas(.0036,.0008,abs(f))*pas(.45,.9,nz));ligne(hypot(x+.112,y-.030)-.086,.5*pas(.125,.05,y));ligne(y+.004-.22*(x+.03)-1.6*(x+.01)**2,.42*pas(.085,.06,abs(x)));ligne(y+.026-.10*x-2.2*(x-.03)**2,.36*pas(.085,.06,abs(x)));teinte(1.03,.94,.92,.35*pas(.4,.9,nz))}
   K[v*3]=r;K[v*3+1]=g;K[v*3+2]=b}
  return ongles(m,J,W,K)}
 // La main se sculpte en un quart de seconde : on la commence quand rien ne presse, par miettes, et on la finit d'un coup si quelqu'un tend déjà la main.
 const moules=new Map(),chantiers=new Map(),ouvrir=h=>{let c=chantiers.get(h);if(!c)chantiers.set(h,c=(function*(){moules.set(h,yield* habiller(yield* mailler(h)))})());return c},finir=h=>{const c=ouvrir(h);while(!moules.has(h))c.next();return moules.get(h)}
 H.preparer=function*(h=.0085){const c=ouvrir(h);while(!moules.has(h)){c.next();yield}H.moule(false,h);yield;H.moule(true,h)};H.pret=(h=.0085)=>moules.has('-'+h)
 H.moule=(gauche=false,h=.0085)=>{const cle=(gauche?'-':'')+h;let g=moules.get(cle);if(g)return g;const m=finir(h);const n=m.P.length/3,P=Float32Array.from(m.P),N=Float32Array.from(m.N),I=Uint16Array.from(m.I);if(gauche){for(let i=0;i<n;i++){P[i*3]*=-1;N[i*3]*=-1}for(let i=0;i<I.length;i+=3){const a=I[i];I[i]=I[i+1];I[i+1]=a}}
  g=new T.BufferGeometry();for(const [k,A,w] of [['position',P,3],['normal',N,3],['color',m.K,3],['skinIndex',m.J,4],['skinWeight',m.W,4]])g.setAttribute(k,new T.BufferAttribute(A,w));g.setIndex(new T.BufferAttribute(I,1));g.boundingSphere=new T.Sphere(new T.Vector3(0,-.04,.02),.42);moules.set(cle,g);return g}
 // ---- Les os : chacun plie autour de son x, le bout vers -y, la pulpe vers +z ---------------------------------------------------------------
 const X=new T.Vector3(),Y=new T.Vector3(),Z=new T.Vector3(),mo=new T.Matrix4(),cadres=chaines.map(c=>c.d.map((d,i)=>{Y.set(-d[0],-d[1],-d[2]);Z.set(...c.n).addScaledVector(Y,-Y.dot(Z)).normalize();X.crossVectors(Y,Z);return new T.Matrix4().makeBasis(X,Y,Z).setPosition(...c.J[i])}))
 H.squelette=(gauche=false)=>{const B=[new T.Bone()],M=new T.Matrix4().makeScale(-1,1,1),W=[new T.Matrix4()];cadres.forEach((L,q)=>L.forEach((m,i)=>{const w=m.clone();if(gauche)w.premultiply(M).multiply(M);const o=new T.Bone(),pa=i?1+q*3+i-1:0,l=W[pa].clone().invert().multiply(w);l.decompose(o.position,o.quaternion,o.scale);o.userData.q0=o.quaternion.clone();B[pa].add(o);B.push(o);W.push(w)}));return {os:B,sq:new T.Skeleton(B,W.map(w=>w.clone().invert()))}}
 // ---- Les poses. Doigts : l'écart (1 : comme au repos), et trois plis en radians. Pouce : trois tours à sa racine, deux plis. -------------------
 const D4=(e,a,b,c,d=0)=>[0,1,2,3].map(i=>[e,a+d*i,b+d*i*.6,c]),G=H.gestes={
  plat:{d:D4(.62,-.10,.07,.05),p:[-.05,.10,-.10,.05,.02]},
  souple:{d:D4(.42,.38,.42,.26,.05),p:[.10,-.10,.05,.22,.18]},
  poing:{d:D4(.05,1.42,1.62,.80),p:[.62,-1.02,.42,.62,.62]},
  manche:{d:D4(.06,1.18,1.40,.62,.03),p:[.50,-.86,.30,.48,.42]},
  couteau:{d:[[.05,1.02,1.18,.52],[.05,1.14,1.34,.60],[.05,1.20,1.42,.64],[.05,1.26,1.48,.68]],p:[.30,-.62,.02,.10,.06]}, // les quatre doigts autour du manche, le pouce couché dessus, vers la lame
  anse:{d:D4(.20,.62,1.05,.52),p:[.18,-.30,.20,.30,.22]},
  pince:{d:[[.10,.92,.72,.28],[.0,1.02,.66,.24],[.15,1.02,1.02,.44],[.28,.98,1.10,.46]],p:[.44,-.66,.22,.34,.30]},
  griffe:{d:D4(.18,.42,1.22,.52),p:[.36,-.52,.20,.40,.40]},
  appui:{d:D4(.45,-.16,.26,.20),p:[.02,-.05,.0,.12,.10]},
  pose:{d:D4(.38,-.02,.16,.12,.03),p:[-.02,.02,.0,.12,.10]}, // à plat sur le bois, sans appuyer
  ouvre:{d:D4(.55,.18,.24,.14,.03),p:[-.06,.05,-.05,.10,.06]}, // elle va prendre quelque chose
  panse:{d:D4(.42,.10,.24,.18,.02),p:[-.12,.32,-.30,.06,.02]}, // contre le ventre d'un pot, le pouce par-dessus le bord
  bord:{d:D4(.45,.16,.30,.22,.02),p:[.42,-.10,.20,.16,.10]},
  coupe:{d:D4(.10,.34,.34,.22,.03),p:[.06,-.22,.10,.16,.12]}, // en coupe, sous ce qui goutte
  pense:{d:[[.20,.22,.20,.10],[.05,1.15,1.35,.60],[.05,1.25,1.45,.65],[.05,1.32,1.50,.70]],p:[-.10,.35,-.30,.06,.02]}, // l'index sur la joue, le pouce sous le menton
  frotte:{d:[[.10,.86,.94,.36],[.0,.94,.86,.32],[.15,1.02,1.02,.44],[.28,.98,1.10,.46]],p:[.50,-.80,.34,.44,.40]}}
 // Plier une main vers une pose, un nom ou un mélange déjà fait ; k, de 0 à 1, ce que l'on franchit du chemin.
 const eu=new T.Euler(),qa=new T.Quaternion(),qb=new T.Quaternion(),aX=new T.Vector3(1,0,0),aZ=new T.Vector3(0,0,1)
 H.plier=(m,pose,k=1)=>{const g=typeof pose==='string'?G[pose]:pose,s=m.gauche?-1:1,aller=(o)=>{k<1?o.quaternion.slerp(qa,k):o.quaternion.copy(qa)};m.ferme=g.d[1][1]+g.d[1][2]>1.5
  for(let q=0;q<4;q++){const F=g.d[q];for(let i=0;i<3;i++){const o=m.os[1+q*3+i];qa.copy(o.userData.q0);if(!i)qa.premultiply(qb.setFromAxisAngle(aZ,s*D9[q].e*(F[0]-1)));qa.multiply(qb.setFromAxisAngle(aX,-F[i+1]));aller(o)}}
  const F=g.p;for(let i=0;i<3;i++){const o=m.os[13+i];qa.copy(o.userData.q0);if(i)qa.multiply(qb.setFromAxisAngle(aX,-F[i+2]));else qa.multiply(qb.setFromEuler(eu.set(-F[0],s*-F[1],s*-F[2],'YXZ')));aller(o)}}
 // Le mélange de deux poses, sans en faire une nouvelle à chaque image.
 const melange={d:[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],p:[0,0,0,0,0]};H.meler=(A,B,u)=>{const a=G[A]||A,b=G[B]||B;for(let q=0;q<4;q++)for(let i=0;i<4;i++)melange.d[q][i]=a.d[q][i]+(b.d[q][i]-a.d[q][i])*u;for(let i=0;i<5;i++)melange.p[i]=a.p[i]+(b.p[i]-a.p[i])*u;return melange}
 H.faire=(gauche,matiere,h)=>{const {os,sq}=H.squelette(gauche),m=new T.SkinnedMesh(H.moule(gauche,h),matiere);m.add(os[0]);m.bind(sq,new T.Matrix4());m.frustumCulled=false;m.castShadow=true;return Object.assign(m,{os,gauche})}
 // ==== Sur un chevalier =====================================================================================================================================
 // Où passe ce que l'on tient, dans le repère de la main : le long d'un manche, au creux de la paume, au bout des doigts.
 H.creux={plat:[0,-.020,.052],souple:[0,-.03,.060],poing:[0,-.052,.046],manche:[-.004,-.058,.050],couteau:[-.004,-.056,.050],anse:[0,-.050,.056],pince:[-.040,-.118,.112],griffe:[0,-.112,.088],appui:[0,-.010,.050],pose:[0,-.030,.048],ouvre:[0,-.03,.055],panse:[0,-.050,.052],bord:[0,-.075,.050],coupe:[0,-.030,.062],pense:[-.090,-.170,.012],frotte:[-.040,-.118,.112]}
 const BRAS=.34,POIGNET=[0,.138,-.002],AVANT=.206 // le haut du bras, le poignet dans la main, et du coude au poignet
 if(typeof corpsNu==='object'&&corpsNu.suivre&&!R.software){
  // Le vieux poing se replie dans le poignet, sous le bracelet.
  const s0=corpsNu.suivre,un=new T.Vector3(.0001,.0001,.0001),po=new T.Vector3(),qo=new T.Quaternion(),ec=new T.Vector3();corpsNu.suivre=(p,sq=p.corps9.sq,droit)=>{s0(p,sq,droit);const L=p.mains27;if(L)for(const o of L){if(!o.la)continue;const b=(o.i?0:13)+8;sq.bones[b].matrixWorld.decompose(po,qo,ec);po.copy(o.W).applyMatrix4(p.body.matrixWorld);sq.bones[b].matrixWorld.compose(po,qo,un)}}
  // Un bracelet de cuir lacé, qui s'évase comme l'avant-bras.
  const bracelet=M=>{const c=0x6b3f22,o=0xd9a441,r9=y=>.0826+.150*max(0,y);M.lathe(0,0,0,[[.060,-.006],[.0752,-.012],[.0790,-.0165],[.0824,-.0140],[.0838,-.004],[r9(.036)+.0008,.036],[r9(.060)+.0014,.060],[r9(.068)-.0002,.068],[r9(.069)-.0070,.069]],c,g9.cuir,32);for(const y of [-.006,.060])M.lathe(0,y,0,[[r9(y)+.0002,-.0032],[r9(y)+.0030,0],[r9(y)+.0002,.0032]],mixColor(c,0x1c0d05,.45),g9.mat,32);for(let i=0;i<5;i++){const y=.001+i*.013,z=-r9(y);for(const k of [-1,1])M.strand([[k*.021,y-.004,z+.0030],[0,y,z-.0032],[-k*.021,y+.004,z+.0030]],()=>.0024,0xd9b46a,g9.etoffe,5);for(const k of [-1,1])M.ball(k*.0225,y+.004*k,z+.0026,.0031,.0031,.0024,o,g9.metal,6)}}
  H.prendre=p=>{if(p.mains27||!p.corps9)return p.mains27;const L=[0,1].map(i=>{const m=H.faire(!i,p.skinMat),b=group(p.body);p.body.add(m);const M=metier9();bracelet(M);M.build(b,{cast:true});H.plier(m,'souple');m.visible=b.visible=false;return {i,m,b,la:false,W:new T.Vector3(),E:new T.Vector3(),O:new T.Vector3(),Q:new T.Quaternion(),neuf:true}});return p.mains27=L}
  H.lacher=p=>{for(const o of p.mains27||[]){o.m.removeFromParent();o.m.skeleton.dispose();o.b.removeFromParent();o.b.traverse(q=>q.geometry?.dispose());p.hands[o.i].b.fist.scale.setScalar(1)}p.mains27=null}
  // Le buste, chemise comprise, est un volume plein : ni la main, ni l'avant-bras, ni le coude n'y entrent, même au milieu d'un trajet. Une tranche ovale, un peu carrée, de l'ourlet des braies aux épaules (mesurée sur la toile).
  //   mains27.enfonce(x,y,z,r)   de combien une boule de rayon r entre dans le buste ; N9 : vers où la repousser
  const BU=H.buste={w:.396,e:.276,p:2.6,bas:-.24,haut:.60},N9=new T.Vector3(),R1=.074,enfonce=H.enfonce=(x,y,z,r)=>{if(y<BU.bas-r||y>BU.haut)return 0;const k=y>.46?1-.55*((y-.46)/.14)**2:1,X=abs(x)/(BU.w*(y>.46?1-.10*(y-.46)/.14:1)),Z=abs(z)/(BU.e*k),q=Math.pow(Math.pow(X,BU.p)+Math.pow(Z,BU.p),1/BU.p)||1e-4,l=hypot(x,z),d=l*(1/q-1)+r;if(d<=0)return 0;N9.set(Math.sign(x)*Math.pow(X,BU.p-1)/BU.w,0,Math.sign(z)*Math.pow(Z,BU.p-1)/BU.e);if(N9.lengthSq()<1e-6)N9.set(0,0,-1);N9.normalize();return d}
  const PTS=H.points=[[0,-.030,.010,.074],[-.05,-.110,.020,.040],[.05,-.110,.020,.040],[-.13,.0,.05,.030],[0,.138,-.002,.070],[-.02,-.170,.022,.032],[-.04,-.215,.026,.026],[-.122,-.180,.022,.028],[.112,-.145,.022,.028]],c9=new T.Vector3(),g9_=new T.Vector3(),dehors=H.dehors=(O,Q,f,ferme)=>{for(let t9=0;t9<5;t9++){let m=0;for(const [x,y,z,r] of PTS){if(ferme&&y<-.12)continue;c9.set(x*f,y,z).applyQuaternion(Q).add(O);const d=enfonce(c9.x,c9.y,c9.z,r);if(d>m){m=d;g9_.copy(N9)}}if(m<.001)return;O.addScaledVector(g9_,m)}}
  // Ce que le bras ferait entrer dans le buste si le coude était là.
  const entre=(A,E,W)=>{let m=0;for(const u of [.55,.8]){c9.lerpVectors(A,E,u);m=max(m,enfonce(c9.x,c9.y,c9.z,.066)*.6)}for(const u of [0,.25,.5,.75,1]){c9.lerpVectors(E,W,u);m=max(m,enfonce(c9.x,c9.y,c9.z,R1))}return m}
  // Le bras suit sa main : le poignet d'abord, puis le coude, qui sort du côté que l'on dit. Tout se compte dans le repère du buste.
  const c9e=new T.Vector3(),A=new T.Vector3(),n=new T.Vector3(),u=new T.Vector3(),v=new T.Vector3(),w=new T.Vector3(),pole=new T.Vector3()
  H.poser=(p,i,O,Q,coude,d=0)=>{const L=p.mains27,o=L?.[i],arm=p.hands[i];if(!o||arm.perdu)return;const f=arm.f;o.la=true;o.m.visible=o.b.visible=true;arm.b.fist.scale.setScalar(1e-4);A.copy(arm.shoulder.position);if(H.plein!==false)dehors(O=o.O.copy(O),Q,f,o.m.ferme);w.set(...POIGNET).applyQuaternion(Q).add(O);n.subVectors(w,A);let l=n.length();const M=BRAS+AVANT-.004;if(l>M){v.copy(n).multiplyScalar(M/l-1);w.add(v);O=o.O.copy(O).add(v);if(H.plein!==false){c9e.copy(O);dehors(O,Q,f,o.m.ferme);w.add(c9e.subVectors(O,c9e))}n.subVectors(w,A);l=min(M,n.length())}
   n.divideScalar(l);pole.set(coude?coude[0]:f*.86,coude?coude[1]:-.42,coude?coude[2]:.22);pole.addScaledVector(n,-pole.dot(n)).normalize();if(d&&o.po){v.copy(o.po).addScaledVector(n,-o.po.dot(n));if(v.lengthSq()>1e-4){v.normalize();pole.lerp(v,Math.exp(-d*11));if(pole.lengthSq()<1e-3)pole.copy(v);pole.normalize()}}(o.po??=new T.Vector3()).copy(pole);const c=clamp((BRAS*BRAS+l*l-AVANT*AVANT)/(2*BRAS*l),-1,1),coudeA=h=>{X.copy(pole).applyAxisAngle(n,h);return o.E.copy(A).addScaledVector(n,BRAS*c).addScaledVector(X,BRAS*sqrt(1-c*c))};
   // Le coude tourne autour de la ligne de l'épaule au poignet, juste assez pour que rien n'entre dans le buste.
   {let but=0;if(H.plein!==false){let m=entre(A,coudeA(0),w);if(m>.002){let note=m*30;for(let k=1;k<=22;k++)for(const s of [1,-1]){const h=s*k*.075,q=entre(A,coudeA(h),w)*30+abs(h)*.55;if(q<note){note=q;but=h}}}}o.vire=d?(o.vire||0)+(but-(o.vire||0))*(1-Math.exp(-d*(abs(but)>abs(o.vire||0)?48:9))):but;coudeA(o.vire);pole.copy(X)}
   u.subVectors(w,o.E).normalize();o.W.copy(w);v.copy(o.E).addScaledVector(u,BRAS);(o.V??=new T.Vector3()).copy(v)
   arm.elbow.position.copy(o.E);arm.hand.position.copy(v);bone(arm.upper,A,o.E);bone(arm.fore,o.E,v);ferrer13(arm.b,A,o.E,v,pole);o.m.position.copy(O);o.m.quaternion.copy(Q);X.copy(pole).addScaledVector(u,-pole.dot(u)).normalize().negate();Y.copy(u).negate();Z.crossVectors(X,Y).normalize();X.crossVectors(Y,Z);mo.makeBasis(X,Y,Z);o.b.quaternion.setFromRotationMatrix(mo);o.b.position.copy(w)}
  // Le sens d'une main. axe : ce qu'elle serre monte vers le pouce ; paume : ce que regarde la paume, et vers où partent les doigts. y : de la main au coude.
  const px=new T.Vector3(),py=new T.Vector3(),pz=new T.Vector3()
  H.serrer=(f,axe,y,q,plie=.75)=>{const s=clamp(axe.dot(y),-plie,plie),c=sqrt(1-s*s);pz.copy(axe).addScaledVector(y,-axe.dot(y));if(pz.lengthSq()<1e-4)pz.set(-f,0,0).addScaledVector(y,f*y.x);pz.normalize();px.copy(pz).multiplyScalar(-f*c).addScaledVector(y,-f*s);py.copy(y).multiplyScalar(c).addScaledVector(pz,-s);pz.crossVectors(px,py);return q.setFromRotationMatrix(mo.makeBasis(px,py,pz))}
  // Un manche que l'on tient en diagonale, comme un couteau : D va vers le pouce, paume est ce que regarde la paume, biais dit de combien le poignet recule vers le bout du manche.
  H.empoigner=(f,D,paume,biais,q)=>{px.copy(D).multiplyScalar(-f);pz.copy(paume).addScaledVector(px,-paume.dot(px)).normalize();py.crossVectors(pz,px);const c=cos(biais),s=sin(biais);cu.copy(px);px.multiplyScalar(c).addScaledVector(py,-f*s);py.multiplyScalar(c).addScaledVector(cu,f*s);return q.setFromRotationMatrix(mo.makeBasis(px,py,pz))}
  // Où mettre la main pour tenir ceci comme cela. q : {P ce qu'elle tient, D son axe ou le sens de la paume, paume, vers (où partent les doigts) ou libre, geste, plie, biais} ; rend q.O, q.Q et q.pole, le dehors du coude. epaule et pole dans le même repère que P.
  // Un poignet ne plie pas n'importe comment. Le coude cherche donc la place qui laisse la main dans l'axe de l'avant-bras ; ce qui dépasse encore de ce qu'un poignet accepte, la main le rend en tournant autour de ce qu'elle touche.
  //   m : du repère de P à celui du buste, pour que rien n'y entre ; dur(E,W) : de combien l'avant-bras entre dans le décor.
  const cE=new T.Vector3(),cn=new T.Vector3(),cp=new T.Vector3(),cw=new T.Vector3(),cu=new T.Vector3(),cr=new T.Vector3(),cf=new T.Vector3(),hx=new T.Vector3(),hy=new T.Vector3(),hz=new T.Vector3(),qr=new T.Quaternion(),b1=new T.Vector3(),b2=new T.Vector3(),b3=new T.Vector3()
  const LIM=H.poignet={petit:.50,pouce:.30,dos:.60,paume:.60} // radians : la main penchée vers le petit doigt, vers le pouce ; renversée vers le dos, vers la paume
  const SOU={appui:.25,pose:.25,plat:.5,panse:.45,bord:.5,griffe:.6,coupe:.7,pense:.6},depasse=(x,a9,b9)=>x>b9?x-b9:x<a9?x-a9:0
  const angles=(e,f)=>{const y=e.dot(hy);bras27.lat=Math.atan2(e.dot(hx)*f,y);bras27.fl=Math.asin(clamp(e.dot(hz),-1,1));const a9=depasse(bras27.lat,-LIM.petit,LIM.pouce),b9=depasse(bras27.fl,-LIM.dos,LIM.paume);return .45*bras27.lat*bras27.lat+.30*bras27.fl*bras27.fl+9*(a9*a9+b9*b9)}
  const bras27={lat:0,fl:0,h:0,cout:0}
  // Le meilleur coude pour ce poignet : il tourne autour de la ligne de l'épaule au poignet. h0 : où il était, pour ne pas sauter d'une place à l'autre.
  const accouder=(epaule,pole9,f,q,m,dur,h0,pas9=.16,N=10)=>{
   cn.subVectors(cw,epaule);const L=cn.length(),l=min(BRAS+AVANT-.006,L);cn.divideScalar(L||1);cp.copy(pole9).addScaledVector(cn,-pole9.dot(cn));if(cp.lengthSq()<1e-6)cp.set(0,-1,0).addScaledVector(cn,cn.y);cp.normalize();cr.crossVectors(cn,cp);const co=clamp((BRAS*BRAS+l*l-AVANT*AVANT)/(2*BRAS*l),-1,1),si=BRAS*sqrt(1-co*co)
   hx.set(1,0,0).applyQuaternion(q.Q);hy.set(0,1,0).applyQuaternion(q.Q);hz.set(0,0,1).applyQuaternion(q.Q);let mieux=1e9,hm=0
   const essai=h=>{cE.copy(epaule).addScaledVector(cn,BRAS*co).addScaledVector(cp,si*cos(h)).addScaledVector(cr,si*sin(h));cf.subVectors(cE,cw).normalize();let k=angles(cf,f)+.10*h*h+(h0===undefined?0:.30*(h-h0)*(h-h0));const haut=cE.y-epaule.y+.07,leve=cE.y-cw.y-.09;if(haut>0)k+=90*haut*haut;if(leve>0)k+=22*leve*leve // un coude pend : il ne monte ni plus haut que l'épaule, ni bien au-dessus de la main
    if(m){b1.copy(cE).applyMatrix4(m);b2.copy(cw).applyMatrix4(m);b3.copy(epaule).applyMatrix4(m);let e=0;for(const u9 of [0,.35,.7]){c9.lerpVectors(b1,b2,u9);e=max(e,enfonce(c9.x,c9.y,c9.z,R1))}c9.lerpVectors(b3,b1,.75);e=max(e,.6*enfonce(c9.x,c9.y,c9.z,.066));k+=40*e}
    if(dur)k+=40*dur(cE,cw);return k}
   for(let i=-N;i<=N;i++){const h=i*pas9,k=essai(h);if(k<mieux){mieux=k;hm=h}}
   for(const e of [.5,.25])for(const s9 of [-1,1]){const h=hm+s9*e*pas9,k=essai(h);if(k<mieux){mieux=k;hm=h}}
   essai(hm);bras27.h=hm;bras27.cout=mieux;return mieux}
  H.chercher=(epaule,pole9,f,q,m=null,dur=null)=>{
   const c=H.creux[q.geste],placer=()=>{q.O.copy(q.P).sub(cu.set(c[0]*f,c[1],c[2]).applyQuaternion(q.Q));cw.set(...POIGNET).applyQuaternion(q.Q).add(q.O)},vu=q.vuC===q.cle&&q.vuG===q.geste,h0=vu?q.h9:undefined;q.pole??=new T.Vector3()
   if(q.biais){ // un couteau, une poêle : la main roule autour du manche et s'y couche plus ou moins, jusqu'à ce que l'avant-bras soit dans son prolongement
    if(!vu||q.ro===undefined){q.ro=0;q.be=q.biais;let mieux=1e9,R9=0,B9=q.biais;const RO=q.roule??1.4;for(let i=-7;i<=7;i++)for(const b9 of [-.20,-.05,.10]){const r9=i*RO/7;cu.copy(q.vers).applyAxisAngle(q.D,r9);H.empoigner(f,q.D,cu,q.biais+b9,q.Q);placer();const k=accouder(epaule,pole9,f,q,m,dur,undefined,.32,5)+.12*r9*r9+.5*b9*b9;if(k<mieux){mieux=k;R9=r9;B9=q.biais+b9}}q.ro=R9;q.be=B9}
    let mieux=1e9,R9=q.ro,B9=q.be;for(const [dr,db] of [[0,0],[.05,0],[-.05,0],[0,.04],[0,-.04]]){const RO=q.roule??1.4,r9=clamp(q.ro+dr,-RO,RO),b9=clamp(q.be+db,q.biais-.22,q.biais+.10);cu.copy(q.vers).applyAxisAngle(q.D,r9);H.empoigner(f,q.D,cu,b9,q.Q);placer();const k=accouder(epaule,pole9,f,q,m,dur,h0,.16,7)+.12*r9*r9+.5*(b9-q.biais)**2;if(k<mieux-1e-4){mieux=k;R9=r9;B9=b9}}
    q.ro=R9;q.be=B9;cu.copy(q.vers).applyAxisAngle(q.D,R9);H.empoigner(f,q.D,cu,B9,q.Q);placer();accouder(epaule,pole9,f,q,m,dur,h0)
   }else{
    // Le coude d'abord, deviné depuis ce que la main tient ; puis la main ; puis on affine.
    cw.subVectors(epaule,q.P).setLength(.14).add(q.P);cn.subVectors(cw,epaule);{const l=min(BRAS+AVANT-.006,cn.length());cn.normalize();cp.copy(pole9).addScaledVector(cn,-pole9.dot(cn)).normalize();const co=clamp((BRAS*BRAS+l*l-AVANT*AVANT)/(2*BRAS*l),-1,1);cE.copy(epaule).addScaledVector(cn,BRAS*co).addScaledVector(cp,BRAS*sqrt(1-co*co))}
    q.y.subVectors(cE,q.P).normalize();const tourner=()=>q.paume?H.poserA(q.D,q.libre?cu.copy(q.y).negate():q.vers,q.Q):H.serrer(f,q.D,q.y,q.Q,q.plie);tourner();placer();accouder(epaule,pole9,f,q,m,dur,h0)
    if(!q.paume||q.libre){q.y.add(cu.subVectors(cE,cw).normalize()).normalize();tourner();placer();accouder(epaule,pole9,f,q,m,dur,h0)}
    if(q.paume){const mou=SOU[q.geste]??.85,to=q.geste==='appui'?1.45:.7;let L9=0,F9=0;for(let t9=0;t9<3;t9++){
     const a9=depasse(bras27.lat,-LIM.petit*to,LIM.pouce*to),b9=depasse(bras27.fl,-LIM.dos,LIM.paume)*mou;if(abs(a9)+abs(b9)<.02)break
     const da=clamp(L9+a9,-.95,.95)-L9,db=clamp(F9+b9,-.70,.70)-F9;L9+=da;F9+=db;q.Q.multiply(qr.setFromAxisAngle(hz.set(0,0,1),-f*da)).multiply(qr.setFromAxisAngle(hx.set(1,0,0),db));placer();accouder(epaule,pole9,f,q,m,dur,h0)}}
   }
   q.vuC=q.cle;q.vuG=q.geste;q.h9=bras27.h;q.lat=bras27.lat;q.fl=bras27.fl;q.pole.copy(cp).multiplyScalar(cos(bras27.h)).addScaledVector(cr,sin(bras27.h));return q}
  // En chemin d'une prise à l'autre, la main est libre : elle se remet dans l'axe de l'avant-bras autant qu'il faut. force : 0 à l'arrivée et au départ, 1 au milieu.
  H.delier=(epaule,pole9,f,q,m=null,dur=null,force=1)=>{
   const placer=()=>cw.set(...POIGNET).applyQuaternion(q.Q).add(q.O);let L9=0,F9=0;placer();accouder(epaule,pole9,f,q,m,dur,undefined,.2,8)
   for(let t9=0;t9<4&&force>0;t9++){const a9=depasse(bras27.lat,-LIM.petit,LIM.pouce)*force,b9=depasse(bras27.fl,-LIM.dos,LIM.paume)*force;if(abs(a9)+abs(b9)<.02)break;const da=clamp(L9+a9,-1.4,1.4)-L9,db=clamp(F9+b9,-1.2,1.2)-F9;L9+=da;F9+=db;q.Q.multiply(qr.setFromAxisAngle(hz.set(0,0,1),-f*da)).multiply(qr.setFromAxisAngle(hx.set(1,0,0),db));placer();accouder(epaule,pole9,f,q,m,dur,undefined,.2,8)}
   q.pole.copy(cp).multiplyScalar(cos(bras27.h)).addScaledVector(cr,sin(bras27.h));return q}
  H.poserA=(paume,doigts,q)=>{pz.copy(paume).normalize();py.copy(doigts).negate();py.addScaledVector(pz,-py.dot(pz)).normalize();px.crossVectors(py,pz);return q.setFromRotationMatrix(mo.makeBasis(px,py,pz))}
  // Elles se sculptent en ville ou chez soi, bien avant la première recette.
  const commencer=()=>{if(!H.pret()&&roam.active&&!A9.some(o=>o==='mains27')){A9.push('mains27');etaler(H.preparer(),'mains27')}},A9=[];if(typeof later==='function')listeners.push((name,e)=>{if(name==='room'||name==='town'&&e?.open)later(commencer,name==='room'?900:7000)})
 }else{H.prendre=()=>null;H.lacher=()=>{};H.poser=()=>{};H.chercher=(a,b,f,q)=>q}
}
//@@ epilogue.js
'use strict'
// L'épilogue. Le duel est jugé, le monde continue : le vainqueur salue, souffle ou danse, le vaincu se tient la tête ou fait la moue, le compagnon accourt,
// deux petits valets arrivent avec la civière ou la brouette, le public danse et lance fleurs et casquettes, la vue tourne et change de plan.
// Rien ne s'y frappe et rien ne s'y gagne : la manche est finie (« ended »), « closing » reste au-dessus de zéro et toutes les règles du combat se taisent.
// Une scène : { pour : 'v' victoire, 'd' défaite, 'n' égalité ; titre ; quand(C) → poids ; debut(S) ; pas(S, X, d) ; plans }. Voir actes.js et valets.js.
// Un acte : ce que fait un chevalier pendant un moment ; S.role(p, [[acte, durée], …]) les enchaîne, le dernier reste. Un acte qui rend vrai est fini.
// Rejouer, le rival suivant ou la ville coupent court : tout est remis comme avant.
const epilogue={on:true,en:null,scenes:{},actes:{},calme:20,force:'',outils:null}
{
 const E=epilogue,{film,poser,etape,alea,clameur,poussiere,grains}=apparat.outils,v1=V(),v2=V(),v3=V(),v8=V(),riche=!R.software
 // ---- Quand -----------------------------------------------------------------------------------------------------------------------------
 const peut=()=>E.on&&riche&&bot&&!wire&&!roam?.active&&!stage&&!(typeof school!=='undefined'&&school)&&!(typeof gala==='object'&&gala.playing)
 // Ce que l'on sait du duel : qui a gagné, à quel prix, avec quoi, et dans quel état est l'autre.
 function contexte(e){
  const M=melee.actif,g=e.draw||e.win?a:b,p=g===a?b:a,C=p.corps,perdu=C?.perdu,debout=q=>!q.hors&&!q.absent&&q.k!=='fall'&&q.k!=='agonie'&&q.hp>0
  return {e,win:e.win,nul:!!e.draw,g,p,melee:M,amis:M?fighters.filter(q=>q!==g&&q!==p&&debout(q)&&!melee.cfg?.solo&&q.camp===g.camp):[],bas:M?fighters.filter(q=>q!==g&&q!==p&&!q.absent&&!debout(q)):[],
   net:g.hp>=maxHP&&(g.souffles??0)>=(g.reserve??0),juste:g.hp<=24&&!(g.souffles>0),nu:!g.armed||g.weapon==='hands',marteau:g.weapon==='hammer'&&g.armed,lame:g.armed&&/sword|sun|axe|spear/.test(g.weapon),
   epargne:!!agonie.epargne,tronc:!!p.tronc10,morceaux:!!p.tronc10||!!p.sanstete11||!!perdu&&(perdu.size>1||perdu.has('jambeG')||perdu.has('jambeD')),bras:armsLeft(p),mains:armsLeft(g),debout:p.hp>0&&p.k!=='fall'&&p.k!=='agonie',
   ami:pals.get(g)?.kind||g.look?.compagnon&&g.look.compagnon!=='seul'&&g.look.compagnon||''}
 }
 // Jamais deux fois la même de suite, et rarement l'avant-dernière.
 function tirer(C){
  const camp=C.nul?'n':C.win?'v':'d',vu=keep.get('epilogue',null)||{},der=vu[camp]||[];if(E.force&&E.scenes[E.force])return E.force
  const L=[];for(const k in E.scenes){const s=E.scenes[k];if(s.pour!==camp)continue;const w=(s.quand?s.quand(C):1)*(k===der[0]?0:k===der[1]?.3:1);if(w>0)L.push([k,w])}
  if(!L.length)for(const k in E.scenes)if(E.scenes[k].pour===camp&&E.scenes[k].toujours)L.push([k,1]);if(!L.length)return ''
  let r=Math.random()*L.reduce((s,x)=>s+x[1],0),k=L[0][0];for(const x of L)if((r-=x[1])<=0){k=x[0];break}
  keep.set('epilogue',{...vu,[camp]:[k,der[0]]});return k
 }
 E.contexte=contexte;E.tirer=tirer
 // ---- Commencer, finir --------------------------------------------------------------------------------------------------------------------
 E.commencer=e=>{
  if(!peut())return false;E.finir();const C=contexte(e),cle=tirer(C),s=E.scenes[cle];if(!s)return false
  const vue={p:camera.position.clone(),q:camera.quaternion.clone(),f:camera.fov};final9.ceder?.();document.body?.classList.add('fin');document.body?.classList.add('epilogue')
  const S=E.en={C,e,cle,s,g:C.g,p:C.p,X:0,fait:{},suites:new Map(),touches:new Set(),oisif:0,plan:-1,reste:0,depart:vue,k:0,ola:3.5,fleurs:5,libre:0,daz:0,del:0,yaw0:yaw,pitch0:pitch,cap:0,joie:1,objets:[],bonds:[],nus:[],buts:new Map()}
  S.une=(k,x,f)=>{if(S.X>=x&&!S.fait[k]){S.fait[k]=1;f();return true}return false};S.face=()=>(S.azcam??S.cap)+PI;S.role=(p,L,boucle=0)=>{S.touches.add(p);S.suites.set(p,{L,i:-1,x:9e9,boucle})}
  // Le monde se pose : plus d'attaque en cours, plus rien dans les mains que ses armes.
  closing=.9;hitStop=0;aiming=null;for(const q of fighters){if(q.carry)drop(q);q.salute=0;q.cheerful=0;q.next=null;if(q.k!=='fall'&&q.k!=='agonie'&&!q.hors)Object.assign(q,{k:'',u:0,guarding:false,geste:null,held:0,charge:0,force:0,air:null,balance:0,wait:9});else if(q===C.g)debout(q)}
  S.cap=atan2(vue.p.x-C.g.x,vue.p.z-C.g.z);S.titre=typeof s.titre==='function'?s.titre(S):s.titre;S.vieux=$('#finish .kicker')?.textContent;if(S.titre)setText('#finish .kicker',S.titre)
  for(const q of fighters)rond(q,false);s.debut?.(S);S.plans=typeof s.plans==='function'?s.plans(S):s.plans;if(!S.pal&&!C.melee){const p=C.ami&&C.g===a?a:C.p===a&&a.look?.compagnon&&a.look.compagnon!=='seul'?a:null;S.palA=p?7:0} // ton compagnon finit toujours par arriver
  if(globalThis.performance?.now)aisance.treve=max(aisance.treve||0,performance.now()+9000) // neuf secondes sans travaux de fond : la scène s'ouvre sans un accroc
  paused=false;mesurer();return true
 }
 const rond=(p,on)=>{const m=p.shadow.children[2];if(m)m.visible=on},cernes=on=>{for(const L of [strays,plinths])for(const q of L)for(const m of q.root.children)if(m!==q.blade)m.visible=on&&!q.flying;if(!on){if(sheen)sheen.visible=false;if(halo)halo.visible=false}} // l'anneau de couleur sous les pieds et celui des armes au sol servent au combat
 E.finir=()=>{
  const S=E.en;if(!S)return;E.en=null;S.s.fin?.(S);if(ended)closing=0;for(const q of fighters)rond(q,true);cernes(true);rendre()
  for(const p of S.touches){lacher(p);p.mine9=null;if(p.sonne>t)p.sonne=0;p.porte11=null;if(!roam.active){p.root.visible=p.shadow.visible=!p.absent}if(p.agonie?.phase==='epilogue'){p.agonie=null;if(p.k==='agonie'){p.k='';p.u=0}}}
  for(const q of S.nus)if(q!==a&&q!==b)teteNue(q,false);for(const o of S.objets)o.visible=false;document.body?.classList.remove('epilogue');if(S.vieux)setText('#finish .kicker',S.vieux);if(camera.view?.enabled)camera.clearViewOffset();capes(0);grains.fin?.()
 }
 const lacher=p=>{p.pose=p.point=null;p.mise9=null}
 fight.apres=()=>E.commencer(ended9)
 {const r0=reset;reset=(...x)=>{E.finir();return r0(...x)}}
 listeners.push((name,e)=>{if((name==='round'||name==='town')&&E.en)E.finir()})
 // ---- Se coucher, se lever -----------------------------------------------------------------------------------------------------------------
 // Au sol, la pose vient d'agonie.js : elle se fond toute seule de l'une à l'autre.
 const auSol=(p,pose,passe=.55)=>{
  const A=p.agonie??={quoi:'epilogue',phase:'epilogue',pose:'',i:0,passe,ne:t,t:0,res:0,graine:Math.random()*9,peur:0,patience:0,phi:0,cap:p.h,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0,L:[],bloc:0,pares:0,pareA:-9}
  if(A.pose===pose&&p.k==='agonie')return A;A.phase='epilogue';A.pose=pose;A.i++;A.t=0;A.passe=passe;A.sens=null
  if(p.k!=='agonie')Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,done:true,whoosh:true,geste:null,held:0,charge:0,guarding:false,balance:0,vy:0,wobble:0,wobbleSpeed:0,next:null,loot:null,sol:null,air:null});return A
 }
 function debout(p){p.k='';p.u=0;p.force=0;p.agonie=null;p.guarding=false;p.sol=null}
 const poserEcu=p=>{if(p.shield.visible&&p.shield.parent!==world){p.ecu=false;signal('shield',{p,h:p.h+PI/2})}}
 // Ses armes au sol : on le voit mieux sans, et ses mains servent.
 const deposer=p=>{if(p.armed){const s=p.gaucher?-1:1,o=fight.unhand?.(p,p.h-PI/2*s,1.1)?.flying;if(!o)p.armed=false}poserEcu(p)}
 // ---- Marcher, se tourner --------------------------------------------------------------------------------------------------------------------
 const face=(p,h,d,k=6)=>{p.h+=angleDiff(h,p.h)*min(1,d*k);return abs(angleDiff(h,p.h))}
 const marcher=(p,x,z,v,d)=>{const L=hypot(x-p.x,z-p.z);if(L<.08)return true;const h=atan2(p.x-x,p.z-z);face(p,h,d,9);move(p,p.h,min(L,v*d*max(0,cos(angleDiff(h,p.h)))));terrain(p);return false}
 // Une place libre et plate à cette distance, au plus près de la direction voulue.
 const plat=(x,z,y)=>hypot(x,z)<16.5&&abs(level(x,z)-y)<.05&&[[.5,0],[-.5,0],[0,.5],[0,-.5]].every(([i,j])=>abs(level(x+i,z+j)-y)<.08)&&!barrels.some(o=>o.state==='ground'&&hypot(o.x-x,o.z-z)<.9)
 const place=(p,h,r)=>{for(let k=0;k<13;k++){const w=h+(k%2?1:-1)*Math.ceil(k/2)*.26,x=p.x-sin(w)*r,z=p.z-cos(w)*r;if(plat(x,z,level(p.x,p.z)))return {x,z,h:w}}return {x:p.x,z:p.z,h}}
 // Un petit film joué par un chevalier : gaucher, il est en miroir ; sans arme, la lame ne compte pas.
 const jouer=(p,F,x)=>{const m=poser(p,F,x);if(p.gaucher){const k=m.a;m.a=[-m.b[0],m.b[1],m.b[2]];m.b=[-k[0],k[1],k[2]];for(const j of ['ry','ty','tz','rz','px'])m[j]*=-1;if(p.point)p.point[0]*=-1;if(m.s)m.s=[-m.s[2],m.s[3],-m.s[0],m.s[1]]}return m}
 const suivre=(S,d)=>{for(const [p,s] of S.suites){
  s.x+=d;if(s.i<0||s.x>=s.L[s.i][1]&&(s.i<s.L.length-1||s.boucle)){if(s.i>=0)E.actes[s.L[s.i][0]]?.fin?.(p,S);s.i++;if(s.i>=s.L.length)s.i=max(0,s.L.length-s.boucle);s.x=0;s.une={};lacher(p);s.A={};const o=E.actes[s.L[s.i][0]];if(o?.libre)poserEcu(p);o?.debut?.(S,p,s.A,s)}
  if(E.actes[s.L[s.i][0]]?.pas(S,p,s.x,d,s.A,(k,x,f)=>{if(s.x>=x&&!s.une[k]){s.une[k]=1;f()}})===true)s.x=9e9}
  // Un choc dans le sable : chacun saute sur place, couché ou debout.
  for(let i=S.bonds.length-1;i>=0;i--){const o=S.bonds[i],u=(S.X-o.t)/o.T,y=level(o.p.x,o.p.z);if(u>=1){o.p.floor=y;S.bonds.splice(i,1);poussiere(o.p.x,o.p.z,{n:6,v:1.3,taille:.3,force:.5,haut:.4})}else if(u>0)o.p.floor=y+o.h*4*u*(1-u)}}
 // ---- Le public -------------------------------------------------------------------------------------------------------------------------------
 // Une vague de temps en temps, des fleurs, et des casquettes qui volent. Plus la scène dure, plus il se calme, sans jamais s'éteindre.
 const casq={m:null,L:[],i:0,o:new T.Object3D()}
 function tailler(){
  const M=new Mason();M.lathe(0,0,0,[[.165,0],[.19,.02],[.215,.085],[.185,.155],[.10,.195],[.0,.20]],0xffffff,9,14);M.lathe(0,0,0,[[.12,.004],[.205,-.004],[.21,.018],[.175,.05]],0xd9c9b4,9,14);M.at(0,.012,-.15,0,()=>M.ball(0,0,-.03,.15,.018,.11,0xd9c9b4,9,10),{rx:.12});M.ball(0,.205,0,.032,.022,.032,0xe8dcc8,9,8)
  const m=casq.m=new T.InstancedMesh(M.geometry(),cityMaterial(),22);m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.castShadow=true;m.frustumCulled=false;m.count=0;m.visible=false;world.add(m)
  const c=new T.Color(),T9=[0xb8362c,0x2f5fa8,0xe0a42e,0x3f7a4a,0x7a4a9a,0xd97a3a,0xe9e0cf,0x4a3a34];for(let i=0;i<22;i++)m.setColorAt(i,c.setHex(T9[i%8]))
 }
 if(riche)coulisses.file.push(()=>{if(!casq.m)tailler()})
 function lancerCasquettes(S,n){if(!casq.m)return;for(let i=0;i<n;i++){
  const h=S.cap+PI+alea(-1.25,1.25),R0=alea(21.4,23.4);let cx=0,cz=0;for(let k=0;k<6;k++){const w=alea(tau),r=alea(1.5,5);cx=clamp(S.g.x+sin(w)*r,-15,15);cz=clamp(S.g.z+cos(w)*r,-15,15);if(fighters.every(q=>hypot(q.x-cx,q.z-cz)>1.25)&&hypot(S.p.x+.6*sin(S.p.h)-cx,S.p.z+.6*cos(S.p.h)-cz)>1.2)break}const x=R0*sin(h),z=R0*cos(h),y=4+(R0-21.3)*.66+1.1,T0=alea(1.5,2.2),sol=level(cx,cz)+.02
  const o=casq.L[casq.i]??={};casq.i=(casq.i+1)%22;Object.assign(o,{x,y,z,u:(cx-x)/T0,v:(sol-y)/T0+4.9*T0,w:(cz-z)/T0,ry:alea(tau),rx:alea(-1,1),rz:alea(-1,1),sx:alea(-9,9),sy:alea(-7,7),sz:alea(-9,9),t:-alea(.9),pose:0,ne:S.X})}}
 function capes(d){const m=casq.m;if(!m||!m.visible&&!d)return;if(!d){m.visible=false;m.count=0;casq.L.length=casq.i=0;return}
  let n=0,bouge=false;for(const o of casq.L){n++;if(o.pose>2)continue;bouge=true;o.t+=d;if(o.t>0){if(!o.pose||o.pose===1&&!o.dort){o.v-=9.8*d;o.x+=o.u*d;o.y+=o.v*d;o.z+=o.w*d;o.rx+=o.sx*d;o.ry+=o.sy*d;o.rz+=o.sz*d
     const s=level(o.x,o.z)+.012;if(o.y<s&&o.v<0){o.y=s;if(o.pose){o.dort=1;o.v=0}else{o.pose=1;o.v*=-.34;o.u*=.45;o.w*=.45;o.sx*=.3;o.sz*=.3}}}
    if(o.pose){const k=min(1,d*9);o.rx+=angleDiff(0,o.rx)*k;o.rz+=angleDiff(0,o.rz)*k;if(o.dort&&abs(angleDiff(0,o.rx))+abs(angleDiff(0,o.rz))<.02)o.pose=3}}
   const q=casq.o;q.position.set(o.x,o.t>0?o.y:-9,o.z);q.rotation.set(o.rx,o.ry,o.rz);q.updateMatrix();m.setMatrixAt(n-1,q.matrix)}
  m.count=n;m.visible=n>0;if(bouge)m.instanceMatrix.needsUpdate=true}
 // Le soir venu, quelques fusées éclatent au-dessus des gradins, du côté où regarde l'œil.
 const feux=[0xffc24a,0xff6a4a,0x7ab8ff,0xc98aff,0x8ee07a,0xfff0c8]
 function fusees(S,d){
  if(!S.C.win||S.X>30||!(lens.dusk>.45||lens.night>.1)||(S.fusee=(S.fusee??2.4)-d)>0)return;S.fusee=alea(.9,2.7);const h=(S.azcam??S.cap)+PI+alea(-.8,.8),r=alea(27,33),x=r*sin(h),z=r*cos(h),y=alea(11.5,16.5),c=feux[floor(alea(6))]
  for(let i=0;i<34;i++){const w=alea(tau),e=Math.acos(alea(-1,1)),v=alea(4,5.6);grains.jette(1,x,y,z,sin(e)*cos(w)*v,cos(e)*v+.9,sin(e)*sin(w)*v,alea(.13,.24),alea(1,1.8),i%5?c:0xffffff)}
  later(()=>{foley(900,120,.5,.10);tone(150,60,.35,'triangle',.05)},180)
 }
 function foule(S,d){
  fusees(S,d)
  const v=S.C.nul?-1:S.C.g===a?0:1,X=S.X,ardeur=clamp(1.15-X/70,.45,1);S.ardeur=ardeur
  if(v>=0){S.joie=mix(S.joie,.55+.75*max(0,sin(X*.55))**.6*ardeur+(tribunes.ola.reste>0?.3:0),min(1,d*2));const J=tribunes.joie;J[v]=S.joie;J[1-v]=max(J[1-v],.12)}else for(const k of [0,1])tribunes.joie[k]=max(tribunes.joie[k],.7)
  if((S.ola-=d)<0){S.ola=alea(8,12)/ardeur;tribunes.ola.prete=0;tribunes.lancerOla?.();cheer(.8*ardeur)}
  if((S.fleurs-=d)<0){S.fleurs=alea(4.5,7)/ardeur**2;if(!S.triste)fumees.fleurs?.(S.g.x,S.g.z,{n:Math.round(26*ardeur),duree:1.8,rayon:2.8})}
  if(!S.triste)S.une('casq',1.1,()=>lancerCasquettes(S,9));if(!S.triste)S.une('casq2',6.5,()=>lancerCasquettes(S,5));capes(d)
 }
 // ---- Un pas de temps ---------------------------------------------------------------------------------------------------------------------------
 E.pas=d=>{
  const S=E.en;t+=d;if(typeof pas99!=='undefined')pas99=d;closing=.9;S.X+=d;S.oisif+=d;roar.value=max(0,roar.value-d*1.14);roar.banner=max(0,roar.banner-d*.5)
  for(const p of fighters){p.prevX=p.x;p.prevZ=p.z}
  suivre(S,d);S.une('nu',.4,()=>{if(!S.C.nul)E.oter?.(S,S.C.g)});S.s.pas?.(S,S.X,d);foule(S,d);if(S.X<2.5){barrelTick(d);selection=near=null}if(S.palA&&S.X>S.palA){S.palA=0;S.pal=a}if(S.pal)compagnon(S,d)
  grains.vit(d);fx(d);for(const p of fighters)if(!p.absent){if(p.hors&&S.touches.has(p))p.pose9=0;animate(p,d)}
  signal('tick',{d});if(msg>0&&(msg-=d)<=0)$('output').value=''
 }
 {const s0=step;step=d=>{if(E.en&&!roam.active&&!stage){E.pas(d);return}s0(d)}}
 // Le compagnon de l'un des deux : il arrive en courant du bord, puis saute de joie autour de lui.
 const compagnon=(S,d)=>{const p=S.pal,q=palOf(p,p.look?.compagnon||'seul');if(!q){S.pal=null;return}
  if(!S.palla){S.palla=1;const h=S.palcap??S.cap+PI-.7,r=7.6;Object.assign(q,{x:p.x+sin(h)*r,z:p.z+cos(h)*r,still:0,joy:0,pace:0,panier:0,scene:0,tour9:0});q.h=angle(q,p);q.y=level(q.x,q.z);if(q.bete){q.bete.reprendre?.();for(const f of q.bete.pieds||[]){f.x=null;f.u=null}}}
  palStep(p,d,true);const L=hypot(q.x-p.x,q.z-p.z);if(L<2.1){S.palpres=(S.palpres||0)+d;if(S.palpres>.2&&(S.palsaut=(S.palsaut||0)-d)<0){q.joy=max(q.joy,1.5);S.palsaut=S.X<16?alea(1.9,2.8):alea(5,9)}}}
 // ---- La vue ---------------------------------------------------------------------------------------------------------------------------------------
 // Le panneau du résultat prend un bord de l'image ; la scène se tient au milieu de ce qui reste.
 const bord={x:0,y:0,W:0,H:0}
 function mesurer(){
  bord.W=innerWidth;bord.H=innerHeight;bord.x=bord.y=0;const r=$('#finish .panel')?.getBoundingClientRect?.();if(!r?.width||$('#finish').hidden)return
  if(r.left>innerWidth*.3)bord.x=(innerWidth-r.left)/2;else if(r.top>innerHeight*.25)bord.y=(innerHeight-r.top)/2
 }
 globalThis.addEventListener?.('resize',()=>{if(E.en)later(mesurer,60)})
 // Ce qu'occupe quelqu'un : trois boules, [recul le long du corps, hauteur, rayon, importance] ; les pieds, le corps et ses bras levés, la tête. Et sa masse : [rayon, hauteur] de ce qu'il cache.
 const TAILLES={debout:[[0,.16,.30,.5],[0,.80,.62,1],[0,1.50,.48,1.6]],assis:[[-.60,.18,.22,.5],[0,.46,.46,1],[0,1.06,.48,1.6]],couche:[[-1.02,.20,.22,.5],[0,.32,.46,1],[.86,.38,.48,1.6]],valet:[[0,.12,.15,.4],[0,.62,.28,.8],[0,1.14,.30,1.2]],brouette:[[1.25,.5,.2,.2],[0,.48,.5,.6],[-.8,.4,.32,.4]],civiere:[[-1.4,0,.2,.2],[0,0,.42,.5],[1.4,0,.2,.2]]}
 const MASSES={debout:[.40,1.88],assis:[.46,1.48],couche:[.55,.74],valet:[.27,1.42],brouette:[.62,.95],civiere:[.5,.1]}
 const posture=p=>p.os?'valet':p===E.en?.bro?'brouette':p===E.en?.civ?'civiere':p.k==='fall'||p.k==='agonie'&&/^(dos|ventre|civiere|gisant|glisse)$/.test(p.agonie?.pose)?'couche':p.k==='agonie'?'assis':'debout'
 const loin=(p,q)=>hypot(p.x-q.x,p.z-q.z),present9=p=>p.root?!p.absent&&p.root.visible:!p.g||p.g.visible
 // Couché ou assis, le corps et la tête sont là où on les voit : la pose les a peut-être décalés.
 const reel=p=>{const S=E.en,m=S.reels??=new Map();if(m.X!==S.X){m.clear();m.X=S.X}let L=m.get(p);if(!L){p.body.updateWorldMatrix(true,false);m.set(p,L=[0,.2,.93].map(y=>{v8.set(0,y,0).applyMatrix4(p.body.matrixWorld);return [v8.x-p.x,v8.y-(p.floor||0),v8.z-p.z]}))}return L}
 const boules=(p,quoi,x=p.x,z=p.z)=>{const n=sin(p.h||0),c=cos(p.h||0),y=p.floor??p.y??0,P=posture(p),L=TAILLES[P],a=P==='debout'&&p.mise9?clamp(p.mise9.rx||0,-1.4,.6):0,V9=p.body&&(P==='couche'||P==='assis')&&reel(p),i0=quoi==='buste'?1:0;return (i0?L.slice(1):L).map(([l,h,r,w],i)=>{if(V9&&i+i0){const o=V9[i+i0];return [x+o[0],y+o[1],z+o[2],r,w]}if(a&&h>.5){l+=(h-.5)*1.15*sin(a);h=.5+(h-.5)*cos(a)}return [x+l*n,y+h,z+l*c,r,w]})} // qui s'incline avance la tête
 // Celui qui marche vers sa place compte déjà à l'arrivée pour la suite du plan ; tant qu'il marche, l'image tient les deux, le départ et l'arrivée : elle ne court pas après lui.
 const vaVers=(S,p)=>{const b=S.buts.get(p),s=b&&S.suites.get(p);return s&&s.L[max(0,s.i)][0]==='va'?b:null},bientot=(S,p,u)=>u>.3&&(vaVers(S,p)||S.ira?.(p,u))||p
 const prises=(S,o,u,qui)=>o.L.flatMap(([p,q])=>{const b=bientot(S,p,u),v=u<=.3&&vaVers(S,p),L=boules(p,q,b.x,b.z);if(v)L.push(...boules(p,q,v.x,v.z));if(qui)for(const _ of L)qui.push(p);return L})
 // Tout ce qui peut se mettre devant : les gens, la brouette, les tonneaux, puis ce qui est planté dans l'arène (ressorts.js en tient la liste).
 const planter=()=>(ressorts.ici?.().pieux||[]).map(o=>({x:o.x,z:o.z,R:o.l?.4:o.r,y0:0,y1:o.l?o.y+2.4:o.r>.23?o.y+5.2:o.r<.14?1.15:o.y>.1?o.y+.36:.64,w:1})).concat(layout==='marche'?stalls.filter(s=>s.up).flatMap(s=>[-.6,.6].map(l=>({x:s.x+l*cos(s.h),z:s.z-l*sin(s.h),R:.62,y0:0,y1:2.5,w:1}))):[])
 function obstacles(S,u=-1){
  const L=[],gens=p=>{const b=u>0?bientot(S,p,u):p,[R,h]=MASSES[posture(p)],y=p.floor??p.y??0;L.push({p,x:b.x,z:b.z,R,y0:y-.05,y1:y+h,w:1})}
  for(const p of fighters)if(present9(p))gens(p);for(const v of S.gens||[])if(v.g.visible)gens(v);for(const o of [S.bro,S.civ])if(o&&S.gens?.[0].g.visible)gens(o)
  for(const o of barrels)if(o.state==='ground')L.push({o,x:o.x,z:o.z,R:.41,y0:o.y-.48,y1:o.y+.48,w:u>0&&(S.plan>0||dehors(o))?.1:1});return L.concat(S.pieux??=planter())
 }
 // L'azimut et la plongée donnés, le centre et le recul s'en déduisent : tout ce que l'on montre tient entier dans la partie libre de l'image, en largeur comme en hauteur.
 function tenir(o,az,del,B){
  const f=Math.tan((o.f||38)*PI/360),tl=f*.93*max(.3,(innerWidth-2*bord.x)/innerHeight),tv=f*.93*max(.35,1-2*bord.y/innerHeight),sa=sin(az),ca=cos(az),[X0,Y0,Z0]=B[0],el0=Math.asin(clamp((o.y-(o.vise??1.2))/o.D,-.9,.95));let el=clamp(el0+del,-.5,1.3),q=null
  for(let n=0;n<4;n++){
   const se=sin(el),ce=cos(el);let p1=-9e9,p2=p1,q1=p1,q2=p1;for(const [x,y,z,r] of B){const X=x-X0,Y=y-Y0,Z=z-Z0,e=X*sa+Z*ca,a=X*ca-Z*sa,b=Y*ce-e*se,d=-e*ce-Y*se;p1=max(p1,(a+r)/tl-d);p2=max(p2,(r-a)/tl-d);q1=max(q1,(b+r)/tv-d);q2=max(q2,(r-b)/tv-d)}
   const D0=max((p1+p2)/2,(q1+q2)/2);let D=max(o.D,D0);const cx=tl*(p1-p2)/2,cy=tv*(q1-q2)/2+(D-(q1+q2)/2)*tv*.3,x=X0+cx*ca-cy*se*sa,y=Y0+cy*ce,z=Z0-cx*sa-cy*se*ca // la place en trop va au ciel et aux gradins
   // L'œil reste dans la lice, au-dessus du sable et des terrasses.
   const m=x*sa+z*ca,k=-m+sqrt(max(.01,m*m-x*x-z*z+18.7*18.7));D=min(D,k/ce);const px=x+D*ce*sa,py=y+D*se,pz=z+D*ce*ca,sol=level(px,pz)+.45;q={x:px,y:py,z:pz,cx:x,cy:y,cz:z,D,el,el0,manque:max(0,D0-D),sa,ca,tl:tl/.93,tv:tv/.93}
   if(py>=sol||el>1.1)break;el+=min(.4,(sol-py)/D+.02)}
  return q
 }
 // Quelle part de cette boule est cachée par ce qui est là ?
 const masque=(P,b,c)=>{const dx=b[0]-P.x,dz=b[2]-P.z,L=hypot(dx,dz)||1,u=((c.x-P.x)*dx+(c.z-P.z)*dz)/(L*L);if(u<.02||u>1-(c.R*.8+.12)/L)return 0;const l=abs((c.x-P.x)*dz-(c.z-P.z)*dx)/L,y=mix(P.y,b[1],u),r=b[3]*u;return l>c.R+r||y-r>c.y1||y+r<c.y0?0:clamp((c.R+r-l)/(2*r+.001))*clamp((c.y1-y+r)/(2*r+.001))*clamp((y+r-c.y0)/(2*r+.001))}
 // Ce que vaut un plan vu de là : personne ne cache personne, ni tonneau, ni poteau, ni rampe ; personne contre l'objectif ; et celui qui gagne est entier, ou n'y est pas.
 function gene(S,o,az,O,u=-1){
  const qui=[],B=prises(S,o,u,qui)
  const P=tenir(o,az,0,B),montre=new Set(qui);let s=P.manque*3+max(0,P.D/o.D-1.2)*1.5+max(0,P.el-P.el0-.12)*1.6,K=0,W=0
  B.forEach((b,i)=>{let c=0;for(const x of O)if(x.p!==qui[i]&&!(x.p&&montre.has(x.p)&&loin(x.p,qui[i])<.5))c=max(c,masque(P,b,x)*x.w);if(c<.9)for(const k of [.15,.3,.45,.6,.75,.9])if(level(mix(P.x,b[0],k),mix(P.z,b[2],k))>mix(P.y,b[1],k)-.03){c=1;break}s+=c*b[4]*2.4;K+=c*b[4];W+=b[4]});S.cache=K/W
  for(const c of O){const d=hypot(c.x-P.x,c.z-P.z)-c.R;if(d<.7&&P.y<c.y1+.5&&P.y>c.y0-.6)s+=(.7-d)*9*max(.4,c.w)
   if(!c.p||montre.has(c.p))continue;let x0=9e9,x1=-9e9,y0=9e9,y1=-9e9;const se=sin(P.el),ce=cos(P.el);for(const [x,y,z,r] of boules(c.p,'',c.x,c.z)){const X=x-P.x,Y=y-P.y,Z=z-P.z,v=-(X*P.sa+Z*P.ca)*ce-Y*se;if(v<.4){x0=9e9;break}const a=X*P.ca-Z*P.sa;x0=min(x0,(a-r)/v/P.tl);x1=max(x1,(a+r)/v/P.tl);const h=Y*ce-(X*P.sa+Z*P.ca)*se;y0=min(y0,(h-r)/v/P.tv);y1=max(y1,(h+r)/v/P.tv)}if(x0>8||y0>1||y1<-1)continue
   const w=(c.p===S.g?7:c.p.root?3:.5)*clamp((x1-x0)*1.5)**1.5,g=(-1-x0)/(x1-x0),e=(x1-1)/(x1-x0);if(g>.04&&g<.97)s+=w;if(e>.04&&e<.97)s+=w*(bord.x?.6:1);if(y1>1.02&&x1>-1&&x0<1)s+=w*.8}
  for(const [p] of o.L)if(p.k==='agonie'&&posture(p)==='assis'&&!o.dos)s+=.9*max(0,cos(az-p.h));return s // on aime mieux les visages que les dos
 }
 const biais=[0,.28,-.28,.56,-.56,.85,-.85,1.15,-1.15,1.5,-1.5,1.9,-1.9,2.3,-2.3,2.7,-2.7,PI],temps=[.04,.35,.65,.96]
 function chercher(S,plan){let B=9e9,k=0,avec=0;const O=temps.map(u=>obstacles(S,u))
  for(const av of [0,1])for(const w of biais){let s=.36*abs(w)+.1*av;for(let i=0;i<4&&s<B;i++){const o=plan(S,temps[i],0);if(av){if(o.seul||o.L.some(x=>x[0]===S.g)||loin(S.g,o.L[0][0])>6){s=9e9;break}o.L.push([S.g])}s+=gene(S,o,o.az+w,O[i],temps[i])/4}if(s<B){B=s;k=w;avec=av}}
  S.cout=B-.36*abs(k);S.avec=avec;return k}
 // Un tonneau planté devant la scène sort de l'image au changement de plan, comme un accessoire que l'on pousse hors champ ; il est de retour au plan suivant.
 // Pendant le premier plan, qui part de la vue du combat, il ne s'en va que si l'on ne le voyait pas.
 const v7=V(),dehors=q=>{v7.set(q.x,q.y,q.z).project(camera);return v7.z>1||abs(v7.x)>1.2||abs(v7.y)>1.3},pousses=[]
 const rendre=()=>{for(const o of pousses.splice(0))if(o.state==='away')o.state='ground'}
 // On le voyait : il ne peut pas s'effacer. D'un petit bond, il se pose de côté, hors de la ligne de vue, là où il n'y a personne.
 const bondir=(q,P,b)=>{const dx=b[0]-P.x,dz=b[2]-P.z,L=hypot(dx,dz)||1,c=(q.x-P.x)*dz-(q.z-P.z)*dx>0?1:-1;for(const s of [c,-c])for(const r of [1.5,2,1.1]){const x=q.x+s*dz/L*r,z=q.z-s*dx/L*r;if(hypot(x,z)<17.8&&abs(level(x,z)-level(q.x,q.z))<.05&&fighters.every(p=>p.absent||hypot(p.x-x,p.z-z)>1)&&barrels.every(o=>o===q||o.state!=='ground'||hypot(o.x-x,o.z-z)>.9)){const T0=.56;Object.assign(q,{state:'air',vx:(x-q.x)/T0,vz:(z-q.z)/T0,vy:T0/2*gravity,time:0,spent:true,owner:a});return}}}
 function pousser(S,plan){
  rendre();for(const u of [.02,.25,.5,.75,.98]){const o=complet(S,plan(S,u,0)),az=o.az+S.biais,B=prises(S,o,u),P=tenir(o,az,0,B),tout=[...B,...(o.fond||[]).filter(present9).flatMap(p=>{const b=bientot(S,p,u);return boules(p,'',b.x,b.z)})]
   for(const q of barrels)if(q.state==='ground'){const c={x:q.x,z:q.z,R:.55,y0:q.y-.48,y1:q.y+.6},b=tout.find(b=>masque(P,b,c)>.02);if(!b&&hypot(q.x-P.x,q.z-P.z)>1.5)continue;if(S.plan>0||dehors(q)){q.state='away';pousses.push(q)}else if(b)bondir(q,P,b)}}
 }
 const complet=(S,o)=>{if(S.avec&&present9(S.g)&&!o.L.some(x=>x[0]===S.g))o.L.push([S.g]);return o}
 // Un plan : fn(S, u de 0 à 1, x) → { L : ceux que l'on montre, [qui] ou [qui, 'buste'], az, D : le recul le plus court, y : hauteur de l'œil, vise : hauteur visée, f : focale }. L'azimut est absolu.
 function voir(){
  const S=E.en,L=S.plans,d9=S.X-(S.vuA??S.X);S.vuA=S.X;let neuf=bord.W!==innerWidth||bord.H!==innerHeight;if(neuf)mesurer()
  if((S.reste-=d9)<=0){S.plan=S.plan<0?0:S.plan<L.length-1?S.plan+1:max(0,L.length-(S.s.boucle??L.length-1));S.duree=S.reste=L[S.plan][0];S.x0=S.X;S.mal=0;S.biais=chercher(S,L[S.plan][1]);if(S.plan)S.depart=null;pousser(S,L[S.plan][1]);neuf=true}
  const u=typeof gentle!=='undefined'&&gentle?.5:clamp((S.X-S.x0)/S.duree),o=complet(S,L[S.plan][1](S,u,S.X-S.x0));S.vus=o.L;S.fonds=o.fond||[] // mouvements réduits : des plans fixes
  // Le doigt sur l'image : on tourne autour de la scène ; elle reprend toute seule ensuite. Sans doigt, c'est la vue verrouillée du combat qui bouge : on l'ignore.
  const dy=angleDiff(yaw,S.yaw0),dp=pitch-S.pitch0;S.yaw0=yaw;S.pitch0=pitch;if(fingers.size&&abs(dy)+abs(dp)>1e-4){S.libre=4;S.oisif=0;S.daz+=dy;S.del=clamp(S.del+dp,-.3,.9)}else if(S.libre>0)S.libre-=d9;else if(!fingers.size){const k=min(1,d9*1.4);S.daz-=S.daz*k;S.del-=S.del*k}
  if(S.libre>0)S.reste=max(S.reste,.6);else if(S.X-S.x0>3){gene(S,o,o.az+S.biais,obstacles(S));S.mal=S.cache>.42?S.mal+d9:max(0,S.mal-d9);if(S.mal>.7)S.reste=0} // quelqu'un s'est mis devant, et il y reste : on passe au plan suivant
  const az=o.az+S.biais+S.daz,q=tenir(o,az,S.del,prises(S,o,-1)),v=S.vue9??={};if((o.fin||q.manque>.6&&!o.L.some(x=>vaVers(S,x[0])))&&S.libre<=0&&S.X-S.x0>1.4)S.reste=0 // ce que l'on suivait sort, ou l'œil n'a plus la place de reculer : plan suivant
  if(neuf)Object.assign(v,q);else{const k=1-Math.exp(-d9*6);for(const n of ['cx','cy','cz','D','el'])v[n]=mix(v[n],q[n],k)}
  const r9=v.D*cos(v.el);let x=v.cx+sin(az)*r9,y=v.cy+v.D*sin(v.el),z=v.cz+cos(az)*r9;{const r=hypot(x,z);if(r>19){x*=19/r;z*=19/r}}y=max(y,level(x,z)+.42)
  S.azcam=az-S.daz;camera.position.set(x,y,z);camera.lookAt(v.cx,v.cy,v.cz);let f=o.f||38
  if(terrasses?.cercles)terrasses.cercles.visible=false;cernes(false) // les ronds jaunes disent où ramasser : plus rien à ramasser
  const V9=S.depart;S.k=min(1,S.k+d9/1.5);if(V9){const k=ease(clamp((S.X-S.x0)/1.5));v1.copy(camera.position);q9.copy(camera.quaternion);camera.position.copy(V9.p).lerp(v1,k);camera.quaternion.copy(V9.q).slerp(q9,k);f=mix(V9.f,f,k);if(k>=1)S.depart=null}
  if(apparat.tremble>.02&&!(typeof gentle!=='undefined'&&gentle)){const k=(apparat.tremble||0)*.05;camera.position.x+=sin(S.X*61)*k;camera.position.y+=sin(S.X*47)*k;apparat.tremble=(apparat.tremble||0)*Math.exp(-d9*7)}
  if(abs(camera.fov-f)>.01)camera.fov=f;const k9=ease(S.k);camera.setViewOffset(bord.W,bord.H,bord.x*k9,bord.y*k9,bord.W,bord.H)
 }
 const q9=new T.Quaternion()
 {const c0=fight.cadre;fight.cadre=()=>{if(E.en&&!roam.active){voir();return}c0?.()}}
 // Toutes les travées sont là : l'œil est dans la lice, il voit les gradins derrière la scène.
 {const d0=fight.degage;fight.degage=(tx,tz)=>{if(E.en&&!roam.active){for(const w of walls)w.visible=true;return}d0?.(tx,tz)}}
 // ---- L'économie -------------------------------------------------------------------------------------------------------------------------------------
 // Vingt secondes sans toucher l'écran : trente images par seconde. La page cachée, plus rien. La finesse de l'image, elle, ne bouge pas.
 let dessin=0;fight.saute=now=>{const S=E.en;if(!S||roam.active)return false;if(document.hidden)return true;if(S.oisif>E.calme){if(now-dessin<30)return true;if(typeof pace==='object')pace.last=0}dessin=now;return false}
 document.addEventListener('pointerdown',()=>{if(E.en)E.en.oisif=0},{capture:true,passive:true})
 // ---- Des plans tout faits ---------------------------------------------------------------------------------------------------------------------------------
 // Le vainqueur, ses compagnons d'armes, et le vaincu s'il est assez près pour tenir dans la même image.
 const groupe=S=>{const L=[[S.g]],p=S.lui||S.p;for(const q of S.C.amis)if(loin(q,S.g)<3.8)L.push([q]);if(p!==S.g&&present9(p)&&loin(p,S.g)<5.4)L.push([p]);return L}
 // Le cap de quelqu'un au début du plan : s'il tourne sur lui-même, l'œil ne tourne pas avec lui.
 const cap9=(S,p)=>{const m=S.caps??=new Map();if(m.plan!==S.plan){m.clear();m.plan=S.plan}let h=m.get(p);if(h===undefined)m.set(p,h=p.h);return h}
 const V11={
  // De loin, tout le monde, l'œil qui tourne ; o : { a0, a1 } de part et d'autre du cap.
  large:(o={})=>(S,u)=>({L:groupe(S),az:S.cap+mix(o.a0??-.3,o.a1??.4,u),D:mix(o.D??5.4,o.D1??4.8,u),y:mix(o.y??1.9,o.y1??1.5,u),vise:o.vise??.95,f:o.f??40}),
  // D'en bas, le vainqueur contre le ciel et les bannières.
  heros:(o={})=>(S,u)=>{const p=o.de?.(S)||S.g;return {L:o.tous?[[p],...S.C.amis.filter(q=>loin(q,p)<3.8).map(q=>[q])]:[[p]],az:(o.fixe?S.cap:cap9(S,p)+PI)+mix(o.a0??-.55,o.a1??.25,u),D:mix(o.D??3.9,o.D1??3.5,u),y:o.y??.62,vise:o.vise??1.36,f:o.f??40}},
  visage:(o={})=>(S,u)=>{const p=o.de?.(S)||S.g;return {L:[[p,'buste']],az:cap9(S,p)+PI+mix(o.a0??.5,o.a1??.15,u),D:mix(o.D??2.7,o.D1??2.4,u),y:o.y??1.6,vise:o.vise??1.42,f:o.f??36}},
  bas:(o={})=>(S,u)=>{const p=o.de?.(S)||S.p;return {L:[[p]],az:cap9(S,p)+PI+mix(o.a0??-.6,o.a1??.1,u),D:mix(o.D??3.6,o.D1??3.2,u),y:o.y??1.15,vise:o.vise??.74,f:o.f??38}},
  dos:(o={})=>(S,u)=>{const p=o.de?.(S)||S.g;return {L:[[p]],dos:1,az:cap9(S,p)+mix(o.a0??-.5,o.a1??.2,u),D:mix(o.D??4.2,o.D1??3.8,u),y:o.y??1.9,vise:o.vise??1.5,f:o.f??46}},
  haut:(o={})=>(S,u)=>({L:groupe(S),az:S.cap+mix(o.a0??.6,o.a1??-.2,u),D:mix(o.D??7.6,o.D1??6.2,u),y:mix(o.y??5,o.y1??2.6,u),vise:.8,f:o.f??40})}
 E.outils={poserEcu,auSol,debout,deposer,face,marcher,plat,place,jouer,lacher,plans:V11,lancerCasquettes,mesurer,present9}
}
//@@ actes.js
'use strict'
// Les actes de l'épilogue. Ce que chacun fait une fois le duel fini, et les scènes qui les réunissent (moteur, vue, public : epilogue.js).
// Debout, un acte est un petit film (apparat.js) ; au sol, une pose d'agonie.js. Les valets, la civière et la brouette naissent en coulisse et restent cachés.
{
 const E=epilogue,{auSol,debout,deposer,face,marcher,plat,place,jouer,lacher,plans:Vu}=E.outils,{film,etape,alea,secousse,boum,clameur,poussiere,onde,bout}=apparat.outils
 const {repere,ici,vers,tourne,duCorps,bascule,cote9:cote11,cloche}=empoigne.outils,P=agonie.poses,A9=E.actes,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),e1=new T.Euler(),riche=!R.software
 const nuage=(p,n=6,v=1.4,s=.3)=>poussiere(p.x,p.z,{n,v,taille:s,force:.5,haut:.5,rayon:.3})
 // ---- Poses au sol : origine aux pieds, -z devant, x à sa droite -------------------------------------------------------------------------------------
 const tete=(o,x,y,z)=>o.h.setFromEuler(e1.set(x,y,z,'XYZ')),regard=(p,q,m=.9)=>clamp(angleDiff(angle(p,q),p.h),-m,m)
 const assise=(p,o,{y=.25,z=.14,rx=-.16,ry=0,rz=0}={})=>{repere(p,p.h);ici(o.b,0,y,z);tourne(o.q,rx,ry,rz);o.k.copy(o.q)}
 const hauts=(o,dx=.27,dz=-.40,k=.04)=>{for(const i of [0,1]){const s=cote11(i);ici(o.P[i],s*dx,.151,dz-(i?k:0));vers(o.G[i],s*.25,1,-.35);tourne(o.F[i],.05,-s*.22,0)}} // genoux levés, pieds à plat
 const tailleur=(o,b=0)=>{for(const i of [0,1]){const s=cote11(i);ici(o.P[i],-s*.13,.16,-.26-(i?.12:0));vers(o.G[i],s,.30,-.55);tourne(o.F[i],-.15-(i?b:0),s*1.1,0)}} // en tailleur
 // Assis, la tête dans les mains ; il se balance.
 P.tetemains=(p,o,A)=>{const x=A.t,w=.09*sin(x*1.6),R1=p.head.visible?.545:.445;assise(p,o,{z:.12,rx:-.22-.04*sin(x*1.1),rz:w*.5});tete(o,-.20+.05*sin(x*2.3),.15*sin(x*.8),w);hauts(o)
  for(const i of [0,1]){const s=cote11(i);if(p.hands[i].perdu)continue;duCorps(o.M[i],o,s*R1,.95+.02*sin(x*3+i*2),-.14);o.C[i].set(s*.8,-.4,-.6).applyQuaternion(o.q)}}
 // En tailleur, les bras croisés, le nez en l'air : il boude. Un coup d'œil au vainqueur, puis il se détourne aussitôt.
 P.moue=(p,o,A)=>{const x=A.t,k=x%6.4,q=other(p),G=carrure(p),vu=cloche(k,3.1,3.35,4.3,4.5),cote=A.graine>4.5?1:-1,w=regard(p,q),souffle=.02*sin(x*2.4);assise(p,o,{y:.245,z:.10,rx:.03-souffle,ry:cote*.10,rz:.02*cote})
  tete(o,.16-.14*vu,mix(-(Math.sign(w)||cote)*.66,w*.85,vu),.05*cote);tailleur(o,.35*max(0,sin(x*9))*(k<2.6?1:0))
  for(const i of [0,1]){const s=cote11(i);if(p.hands[i].perdu)continue;duCorps(o.M[i],o,-s*.19,.27+(i?.09:0)+souffle,-(G.c+(i?.17:.09)));o.C[i].set(s*.95,-.42,-.05).applyQuaternion(o.q)}}
 // Assis, bon perdant : il applaudit.
 P.applaudit=(p,o,A)=>{const x=A.t,q=other(p),G=carrure(p),k=x%5.2,tape=cloche(k,.1,.5,4,4.5),f=abs(sin(x*6.6));assise(p,o,{z:.12,rx:-.02-.02*sin(x*2.2)});tete(o,.16+.03*sin(x*6.6)*tape,regard(p,q),.05*sin(x*1.7));hauts(o,.28,-.42)
  for(const i of [0,1]){const s=cote11(i);if(p.hands[i].perdu)continue;duCorps(v1,o,s*(.045+.17*f),.48,-(G.c+.24));duCorps(v2,o,s*.34,-.02,-.42);o.M[i].copy(v2).lerp(v1,tape);o.C[i].set(s*.9,-.5,.1).applyQuaternion(o.q)}}
 // Assis, une main appuyée au sol, l'autre levée vers celle qu'on lui tend (A.vise, dans le monde).
 P.tend=(p,o,A)=>{const x=A.t,q=other(p),s9=A.cotemain??1;assise(p,o,{z:.16,rx:.06});tete(o,.24,regard(p,q),0);hauts(o,.27,-.36)
  for(const i of [0,1]){const s=cote11(i);if(p.hands[i].perdu)continue;if(s===s9){if(A.vise)o.M[i].copy(A.vise);else duCorps(o.M[i],o,s*.24,.86+.03*sin(x*3),-.52);o.C[i].set(s*.8,-.6,-.2).applyQuaternion(o.q)}else{ici(o.M[i],s*.56,.12,.52);o.C[i].set(s*.8,-.1,.8).applyQuaternion(o.q)}}}
 // À genoux, il tape des poings dans le sable, l'un après l'autre.
 P.poings=(p,o,A)=>{const x=(A.phase9=A.t*5.6),a9=max(0,sin(x)),b9=max(0,-sin(x));repere(p,p.h);ici(o.b,0,.47,.16);tourne(o.q,-.86+.10*max(a9,b9),.15*sin(x),0);tourne(o.k,-.32,0,0);tete(o,.20+.10*sin(x*.5),.10*sin(x*.7),.16*sin(x*.5))
  for(const i of [0,1]){const s=cote11(i),h=i?b9:a9;ici(o.P[i],s*.25,.16,.40);vers(o.G[i],s*.28,-.3,-1);tourne(o.F[i],-2.2,-s*.14,0);if(p.hands[i].perdu)continue;ici(o.M[i],s*.33,.125+.60*h,-.66+.12*h);o.C[i].set(s*.9,.25,.5).applyQuaternion(o.q)}}
 // Allongé sur la civière : un bras pend, l'autre fait signe, le pouce en l'air.
 P.civiere=(p,o,A)=>{const x=A.t,G=carrure(p),s9=A.cotemain??1,k=cloche(x%6.5,.9,1.4,4.6,5.3),b=.012*sin(x*9);repere(p,p.h);ici(o.b,0,G.d+.03+b,.02);tourne(o.q,bascule(p)-.10,0,.02*sin(x*2.1));o.k.copy(o.q);tete(o,-.16-.16*k,s9*(.12+.28*k),.06*sin(x*1.3))
  for(const i of [0,1]){const s=cote11(i);ici(o.P[i],s*.23,.20+b,-.62);vers(o.G[i],s*.3,1,0);tourne(o.F[i],.75,-s*.35,0);if(p.hands[i].perdu)continue
   if(s===s9){duCorps(v1,o,s*.46,.05,-.12);duCorps(v2,o,s*(.52+.07*sin(x*7)),.68,-.62);o.M[i].copy(v1).lerp(v2,k)}else ici(o.M[i],s*.74,-.06+.02*sin(x*4),.36);o.C[i].set(s*.8,-.4,.3).applyQuaternion(o.q)}}
 // Assis dans la brouette, les jambes par-dessus bord, les mains aux planches.
 P.panier=(p,o,A)=>{const x=A.t,b=.018*abs(sin(x*7)),q=other(p),k=cloche(x%5.6,.8,1.2,3.6,4.2),n=!!A.tronc;repere(p,p.h);ici(o.b,0,(n?.30:.42)+b,.10);tourne(o.q,.20+.03*sin(x*3.5),0,.04*sin(x*3.1));o.k.copy(o.q);tete(o,-.12,.25*sin(x*.9),.05*sin(x*3.1))
  for(const i of [0,1]){const s=cote11(i);if(n)duCorps(o.P[i],o,s*.2,-.4,0);else ici(o.P[i],s*.24,.50+.06*sin(x*7+i*2),-.56);vers(o.G[i],s*.2,1,-.2);tourne(o.F[i],.5,-s*.3,0);if(p.hands[i].perdu)continue
   ici(v1,s*.54,.42+b,-.02);if(i){duCorps(v2,o,s*(.62+.10*sin(x*8)),1.0,-.24);v1.lerp(v2,k)}o.M[i].copy(v1);o.C[i].set(s*.95,-.2,.3).applyQuaternion(o.q)}}
 // Assis, les mains derrière lui, le visage au ciel : le vainqueur n'en peut plus, et il rit.
 P.epuise=(p,o,A)=>{const x=A.t,r=sin(x*(3.4-min(1.6,x*.12)));assise(p,o,{y:.25,z:.10,rx:.34+.05*r});tete(o,-.02+.07*r,.28*sin(x*.45),.05*sin(x*.6));for(const i of [0,1]){const s=cote11(i);ici(o.P[i],s*.25,i?.17:.151,i?-.60:-.42);vers(o.G[i],s*.25,1,-.2);tourne(o.F[i],i?.75:.05,-s*.35,0);if(p.hands[i].perdu)continue;ici(o.M[i],s*.54,.12,.56);o.C[i].set(s*.6,-.1,1).applyQuaternion(o.q)}}
 // ---- Debout -----------------------------------------------------------------------------------------------------------------------------------------------
 const saut=(p,x,t0,h=.4,T0=.46)=>{const u=(x-t0)/T0;if(u<0||u>1)return 0;return h*4*u*(1-u)}
 const haut=(p,...S)=>{p.floor=level(p.x,p.z)+S.reduce((a,b)=>a+b,0)}
 const FL={
  leve:film([0,{w:0}],[.3,{a:[-.34,.26,-.42],b:[.6,-.08,-.2],l:[-.6,-.1],c:{rx:-.22,bas:.12,tx:-.1}}],[.6,{v:1,a:[-.74,1.02,-.1],b:[.60,1.08,-.16],l:[-.04,1.42],c:{rx:.14,bas:0,tx:.18}}],[3,{}],[3.6,{a:[-.6,.06,-.3],b:[.56,.1,-.32],l:[-.4,.5],c:{rx:0,tx:0}}],[4,{w:0}]),
  cote:film([0,{w:.6,a:[-.6,.06,-.3],b:[.6,.06,-.3],l:[-.5,.3]}],[.42,{w:1,v:1,a:[-.74,1.0,-.12],b:[.62,1.06,-.16],l:[-.05,1.42],c:{rx:.13,tx:.18}}],[1.55,{}],[2.0,{a:[-.30,.30,-.48],b:[.80,.24,-.06],l:[-1.2,.35],c:{rx:-.30,tx:-.18,bas:.05}}],[2.7,{a:[-.6,.06,-.3],b:[.6,.06,-.3],l:[-.5,.3],c:{rx:0,tx:0,bas:0}}]),
  souffle:film([0,{w:0}],[.5,{a:[-.29,-.05,-.47],b:[.31,-.05,-.47],l:[-1.0,-.45],c:{rx:-.60,bas:.13,tx:.10}}],[9,{}]),
  front:film([0,{w:1,a:[-.29,-.05,-.47],b:[.31,-.05,-.47],l:[-1.0,-.45],c:{rx:-.60,bas:.13,tx:.10}}],[.55,{a:[.14,1.0,-.50],b:[.56,.02,-.24],l:[-.7,-.1],c:{rx:.02,bas:0,tx:.05}}],[1.05,{a:[-.36,1.0,-.46]}],[1.25,{v:1,a:[-.80,.36,-.36],c:{tx:.2,rx:.1}}],[2.4,{}],[2.8,{a:[-.6,.06,-.3],c:{tx:0,rx:0}}]),
  repos:film([0,{w:0}],[.6,{a:[-.62,-.03,-.16],b:[.47,.32,-.34],l:[-.35,1.92],c:{rx:.04,tx:.04,rz:.03}}],[3.0,{c:{ty:-.35}}],[3.4,{c:{ty:.1}}],[3.8,{v:1,a:[-.80,.96,-.14],c:{tx:.12,ty:.3}}],[5.3,{}],[5.9,{a:[-.62,-.03,-.16],c:{ty:-.15,tx:.04}}],[7.4,{c:{ty:0}}]),
  poussiere:film([0,{w:0}],[.5,{a:[.20,.60,-.40],b:[.52,.20,-.34],l:[-.35,1.92],c:{ry:.10,tx:-.06,ty:-.50,tz:-.10}}],[1.9,{}],[2.3,{a:[-.18,.66,-.58],c:{ry:0,tx:-.16,ty:.18,tz:.05}}],[3.3,{}],[3.7,{a:[-.70,.18,-.30],c:{tx:.10,ty:0,tz:0,rz:.02}}],[4.2,{}]),
  reverence:film([0,{w:0}],[.4,{a:[-.80,.5,-.2],b:[.72,.44,-.24],l:[-.9,.9],c:{rx:.10,tx:.1}}],[1.0,{a:[.06,.20,-.50],b:[.90,.34,.04],l:[-1.5,.45],c:{rx:-.58,tx:-.28,bas:.12},s:[-.02,.14,.04,-.22]}],[2.0,{}],[2.6,{a:[-.62,-.03,-.16],b:[.56,.1,-.3],l:[-.5,.4],c:{rx:0,tx:0,bas:0},s:[0,0,0,0]}],[3,{w:0}]),
  masse:film([0,{w:0}],[.75,{a:[-.10,1.14,-.10],b:[.17,1.18,-.06],l:[0,2.0],c:{rx:.22,tx:.1,bas:-.02}}],[.95,{v:1,a:[-.08,.04,-.74],b:[.13,.0,-.66],l:[0,-.60],c:{rx:-.52,bas:.24,tx:.26},s:[0,.12,0,-.2]}],[1.45,{}],[2.1,{a:[-.6,.06,-.3],b:[.56,.1,-.32],l:[-.4,.5],c:{rx:0,bas:0,tx:.05},s:[0,0,0,0]}]),
  accoude:film([0,{w:0}],[.7,{a:[-.07,.46,-.60],b:[.07,.38,-.62],l:[0,-1.40],c:{rx:-.10,tx:.10}}],[9,{}]),
  tendre:film([0,{w:0}],[.5,{a:[-.20,-.02,-.86],b:[.62,.0,-.2],l:[-.9,.2],c:{rx:-.36,bas:.10,tx:.12}}],[9,{}]),
  caresse:film([0,{w:0}],[.45,{a:[-.30,.06,-.66],b:[.60,.10,-.22],l:[-.9,.4],c:{bas:.24,rx:-.36,tx:.12}}],[9,{}]),
  tape:film([0,{w:0}],[.4,{a:[-.70,.60,-.14],b:[.6,.04,-.2],l:[-.8,.3],c:{ry:.14,tx:.06,ty:.4}}],[9,{}]),
  brandir:film([0,{w:0}],[.5,{b:[.30,1.16,-.34],a:[-.56,.10,-.30],l:[.0,1.36],c:{rx:.12,tx:.2}}],[9,{}]),
  biceps:film([0,{w:0}],[.35,{a:[-.60,.10,-.36],b:[.60,.10,-.36],c:{rx:-.16,bas:.08}}],[.62,{v:1,a:[-.74,.84,-.02],b:[.74,.84,-.02],l:[-.9,1.2],c:{rx:.10,bas:0,tx:.12}}],[9,{}])}
 const vif=(p,m)=>{p.mine9=m}
 Object.assign(A9,{
  // L'arme sur l'épaule, il regarde autour de lui, salue de temps en temps.
  repos:{pas(S,p,x){const c=x<.6?x:.6+(x-.6)%6.8,m=jouer(p,FL.repos,c),w=p.gaucher?'b':'a';if(c>3.7&&c<5.5)m[w][0]+=sin(x*11)*.12*(p.gaucher?1:-1);vif(p,c>3.4&&c<5.8?'rire':'sourire')}},
  // Il lève son arme et bondit deux fois.
  leve:{pas(S,p,x,d,A,une){const m=jouer(p,FL.leve,x);haut(p,saut(p,x,.95,.34),saut(p,x,1.6,.42));m.a[1]+=.05*sin(x*13)*(x>.7&&x<3);une('cri',.6,()=>{cheer(1.1);clameur(1.3)});for(const k of [1.41,2.06])une('p'+k,k,()=>{nuage(p,7);foley(420,120,.14,.18)});vif(p,'rire')},fin:p=>haut(p)},
  // Les quatre côtés de l'arène, l'un après l'autre, et une vague qui fait le tour.
  quatre:{debut(S,p,A){A.h=p===S.g?S.face():p.h},pas(S,p,x,d,A,une){const i=min(3,floor(x/2.7)),c=x-i*2.7;face(p,A.h+i*PI/2,d,5.5);const m=jouer(p,FL.cote,min(c,2.69));if(c>.45&&c<1.6){const k=sin(x*12)*.10,w=p.gaucher?'b':'a';m[w][0]+=k}une('c'+i,i*2.7+.4,()=>{const h=p.h;roar.from=atan2(-sin(h),-cos(h));roar.at=t;roar.value=1.4;clameur(1.4);cheer(.9);if(i===1){tribunes.ola.prete=0;tribunes.lancerOla?.()}fumees.fleurs?.(p.x-3*sin(h),p.z-3*cos(h),{n:16,duree:1,rayon:1.6})});vif(p,c>.3&&c<1.7?'rire':'sourire')}},
  // Les mains aux genoux : il cherche son souffle.
  souffle:{libre:1,pas(S,p,x,d,A,une){const r=sin(x*(7.6-min(2.6,x*.6))),m=jouer(p,FL.souffle,x);m.rx+=.06*r;m.py-=.012*r;m.tx+=.10*r;for(let i=0;i<5;i++)une('s'+i,.7+i*.82,()=>{foley(900,420,.26,.05);if(p.face.visible)fumees.poussiere?.(p.x-.62*sin(p.h),p.floor+1.15,p.z-.62*cos(p.h),{n:1,h:p.h+PI,v:.7,taille:.14,force:.26,haut:.1,vie:.6})});vif(p,'halete')}},
  // Il s'essuie le front du revers du bras, et rit.
  front:{libre:1,pas(S,p,x,d,A,une){jouer(p,FL.front,x);une('goutte',1.2,()=>{const g=apparat.outils.grains;for(let i=0;i<7;i++)g.jette(3,p.x-.5*sin(p.h)-.4*cos(p.h),p.floor+1.7,p.z-.5*cos(p.h)+.4*sin(p.h),-cos(p.h)*alea(.6,1.8),alea(.6,1.7),sin(p.h)*alea(.6,1.8),alea(.02,.035),alea(.4,.7),0xcfe6ff)});vif(p,x>1.1?'rire':'epuise')}},
  // Pas une égratignure : il s'époussette l'épaule et regarde ses ongles.
  poussiere:{libre:1,pas(S,p,x,d,A,une){const m=jouer(p,FL.poussiere,x),w=p.gaucher?'b':'a',f=p.gaucher?-1:1;if(x>.5&&x<1.9){const k=sin((x-.5)*13);m[w][0]+=f*.09*k;m[w][1]+=.03*k}for(let i=0;i<3;i++)une('e'+i,.62+i*.46,()=>{const c=cos(p.h),n=sin(p.h),X=p.x+.44*c*f-.1*n,Z=p.z-.44*n*f-.1*c;fumees.poussiere?.(X,p.floor+1.22,Z,{n:3,h:p.h-PI/2*f,v:.8,taille:.16,force:.5,haut:.2,vie:.7});foley(2300,1200,.05,.07)});vif(p,x>2.1?'calme':'sourire')}},
  reverence:{pas(S,p,x,d,A,une){jouer(p,FL.reverence,x);une('b',.95,()=>{cheer(.7);clameur(1.2)});vif(p,'sourire')}},
  // Une petite danse de victoire, d'un pied sur l'autre.
  danse:{libre:1,debut(S,p,A){A.h=p.h},pas(S,p,x,d,A,une){
   const b=x/.5,s=sin(PI*b),k=min(1,x*3),r=abs(cos(PI*b)),m=jouer(p,FL.repos,.6);p.h=A.h+.42*sin(x*.9)*k;Object.assign(m,{px:.08*s*k,rz:(p.gaucher?-1:1)*0+.12*s*k,ry:.24*s*k,rx:.02,bas:.09*r*k,tx:.10,ty:0,tz:-.12*s*k});m.a=[-.64,.42+.40*s,-.36];m.b=[.64,.42-.40*s,-.36];if(p.point)p.point=[-.2,1.05-.35*s];m.s=[0,.10*max(0,s),0,.10*max(0,-s)]
   haut(p,.05*r*k);if(floor(b)!==A.n){A.n=floor(b);if(A.n%2)foley(520,200,.06,.09)}vif(p,'rire')},fin:p=>haut(p)},
  // À mains nues : gauche, droite, crochet, et l'uppercut qui le soulève du sol.
  boxe:{libre:1,debut(S,p,A){A.h=p.h},pas(S,p,x,d,A,une){
   const T0=2.6,c=x%T0,n=floor(x/T0),g=n%2?1:0,m=jouer(p,FL.repos,.6),coup=(k,l=.24)=>{const u=(c-k)/l;return u<0||u>1?0:sin(PI*u)**.7},j=coup(.42),r=coup(.72),l=coup(1.02,.27),u9=coup(1.5,.46),bal=sin(x*9.4),pas9=abs(sin(x*9.4*.5));p.h=A.h+.10*sin(x*1.3)
   let L=[-.27,.56,-.50],B=[.27,.50,-.44],f=(H,k,X)=>H.map((v,i)=>mix(v,X[i],k));L=f(L,j,[-.08,.58,-1.04]);B=f(B,r,[.06,.58,-1.06]);L=f(L,l,[.30,.60,-.80]);B=f(B,u9,[.10,1.12,-.66]);m.a=g?[-B[0],B[1],B[2]]:L;m.b=g?[-L[0],L[1],L[2]]:B;const s=g?-1:1
   Object.assign(m,{px:.05*bal,rz:.03*bal,rx:-.10+.16*u9,ry:s*(-.28*j+.42*r-.46*l+.30*u9),bas:.10+.04*pas9-.12*u9,tx:.08,ty:s*-.2*(r-l)});m.s=[0,.10+.10*r,0,-.10-.06*j];haut(p,.05*pas9,.26*u9)
   for(const [k,t9] of [['j',.42],['r',.72],['l',1.02],['u',1.5]])une(k+n,n*T0+t9,()=>{foley(1900,300,.09,.16);if(k==='u'){cheer(.5);clameur(1.1);nuage(p,5)}});vif(p,u9>.3?'dents':'furieux')},fin:p=>haut(p)},
  biceps:{libre:1,pas(S,p,x,d,A,une){const m=jouer(p,FL.biceps,min(x,8)),k=x>.7?abs(sin((x-.7)*3.2)):0;for(const w of ['a','b']){m[w][1]-=.10*k;m[w][0]*=1-.08*k}m.ry=.18*sin(x*1.6);m.ty=.4*sin(x*1.6);une('b',.62,()=>{cheer(.8);clameur(1.2)});vif(p,'dents')}},
  // Le marteau retombe : l'arène entière saute, et le vaincu avec elle.
  masse:{libre:1,pas(S,p,x,d,A,une){jouer(p,FL.masse,x);const n=()=>{const o=[p.x-1.15*sin(p.h),p.z-1.15*cos(p.h)];boum(54,.6,.8);boum(108,.3,.3);foley(260,60,.6,.5);secousse(2);onde(...o,3.4,.9);onde(...o,1.7,.8);poussiere(...o,{n:22,v:3.8,taille:.5,force:.7,haut:.9,rayon:.4,vie:1.2});cheer(1.2);clameur(1.5);Object.assign(cohue.saut,{t,f:1,h:p.h+PI,k:0});for(const q of fighters)if(q!==p&&!q.absent)S.bonds.push({p:q,t:S.X+.04+dist(p,q)*.05,h:.34,T:.42})};une('coup',.95,n);vif(p,x<.95?'dents':'rire')}},
  accoude:{libre:1,pas(S,p,x){const m=jouer(p,FL.accoude,x),r=sin(x*2.6);m.rx-=.02*r;m.py+=.008*r;m.ty=.35*sin(x*.7);vif(p,x%6<3?'sourire':'rire')}},
  // Un genou à terre derrière l'arme plantée : le salut des preux.
  genou:{debut(S,p,A){const a9=auSol(p,'genoux',.6);a9.res=0;S.une('genou'+S.X,0,()=>nuage(p,6))},pas(S,p,x,d){p.agonie&&(p.agonie.graine=1.2);vif(p,'dort')},fin:debout},
  // Il se laisse tomber assis, les mains derrière lui.
  epuise:{debut(S,p,A){deposer(p);auSol(p,'epuise',.55)},pas(S,p,x,d,A,une){une('poum',.34,()=>{nuage(p,9);foley(300,80,.2,.3);tone(104,60,.18,'triangle',.18)});vif(p,x%7<3.4?'halete':'rire')},fin:debout},
  caresse:{libre:1,pas(S,p,x){const m=jouer(p,FL.caresse,x),q=pals.get(p);if(q)face(p,angle(p,q),.016,5);const w=p.gaucher?'b':'a';m[w][0]+=.10*sin(x*6);m[w][2]+=.05*cos(x*6);vif(p,'rire')}},
  tendre:{libre:1,pas(S,p,x){jouer(p,FL.tendre,x);vif(p,'sourire')}},
  brandir:{pas(S,p,x,d,A,une){const m=jouer(p,FL.brandir,x);haut(p,saut(p,x,1.2,.3),saut(p,x,1.9,.36),saut(p,x,4.2,.3));m.b[1]+=.04*sin(x*9);une('cri',.55,()=>{cheer(1.2);clameur(1.4)});vif(p,'rire')},fin:p=>haut(p)},
  tape:{libre:1,pas(S,p,x,d,A,une){const m=jouer(p,FL.tape,x),k=max(0,sin(x*7.5)),w=p.gaucher?'b':'a';m[w][2]-=.16*k;m[w][1]+=.05*k;for(let i=0;i<4;i++)une('t'+i,.62+i*.84,()=>{foley(700,260,.07,.16);fight.clink?.(.35,'plaque')});vif(p,'rire')}},
  attend:{pas(S,p,x){vif(p,'calme')}},
  // ---- Le vaincu ---------------------------------------------------------------------------------------------------------------------------------------------
  couche:{pas(S,p,x){vif(p,x<.8?'ko':'sonne')}},
  tete:{debut(S,p,A,s){if(p.k!=='agonie'||!/tetemains|moue|applaudit|assis/.test(p.agonie?.pose)){deposer(p);oter(S,p);A.neuf=1;auSol(p,'assis',.7)}else auSol(p,'tetemains',.6);p.sonne=max(p.sonne||0,t+6)},pas(S,p,x,d,A,une){if(A.neuf)une('mains',.85,()=>{auSol(p,'tetemains',.55);foley(500,200,.1,.1)});p.sonne=max(p.sonne,x<7?t+.4:0);vif(p,x<3.6?'sonne':'triste')}},
  moue:{debut(S,p){deposer(p);oter(S,p);auSol(p,'moue',.7);p.sonne=0},pas(S,p,x,d,A,une){vif(p,(x%6.4)>3.2&&x%6.4<4.4?'triste':'furieux');for(let i=0;i<4;i++)une('h'+i,4.45+i*6.4,()=>{foley(260,130,.16,.09);tone(190,130,.16,'triangle',.05)})}},
  applaudit:{debut(S,p){deposer(p);oter(S,p);auSol(p,'applaudit',.6);p.sonne=0},pas(S,p,x,d,A){vif(p,'sourire');if((A.c=(A.c||0)-d)<0&&x%5.2<4&&x>.5){A.c=.476;foley(1900,900,.03,.08)}}},
  poings:{debut(S,p){deposer(p);oter(S,p);auSol(p,'poings',.6)},pas(S,p,x,d,A){vif(p,'furieux');const k=floor(x*5.6/PI);if(k!==A.k&&x>.5){A.k=k;const s=k%2?1:-1,X=p.x-.66*sin(p.h)+s*.33*cos(p.h),Z=p.z-.66*cos(p.h)-s*.33*sin(p.h);poussiere(X,Z,{n:4,v:1.2,taille:.24,force:.55,haut:.5});foley(300,80,.12,.22);tone(96,50,.12,'triangle',.12)}}}
 })
 for(const k in A9)A9[k].nom=k
 // ---- Le heaume que l'on ôte -------------------------------------------------------------------------------------------------------------------------------------
 // Une copie de ses pièces : elle roule dans le sable, le vrai reste caché jusqu'au prochain duel.
 function oter(S,p){
  if(p.outfit!=='armure'||!p.head.visible||p.nue9)return;const g=new T.Group(),m1=new T.Matrix4();p.head.updateWorldMatrix(true,true);const inv=p.head.matrixWorld.clone().invert(),h=p.worn?.heaume?.m?.geometry;h?.boundingBox||h?.computeBoundingBox()
  p.head.traverse(o=>{if(!o.isMesh||o===p.eyes)return;for(let q=o;q&&q!==p.head;q=q.parent)if(!q.visible)return;const m=new T.Mesh(o.geometry,o.material);m1.multiplyMatrices(inv,o.matrixWorld).decompose(m.position,m.quaternion,m.scale);m.castShadow=true;g.add(m)})
  const b9=h?.boundingBox,half=b9?[(b9.max.x-b9.min.x)/2,(b9.max.y-b9.min.y)/2,(b9.max.z-b9.min.z)/2]:[.4,.4,.4],s=Math.random()<.5?-1:1;world.add(g);p.head.getWorldPosition(v1);p.head.getWorldQuaternion(q1);v1.y+=.12
  toss(g,half,v1.clone(),q1.clone(),[cos(p.h)*s*2.1+sin(p.h)*.5,2.2,-sin(p.h)*s*2.1+cos(p.h)*.5],{owner:p,spin:4,quoi:'heaume'});teteNue(p,true);p.aPeindre=true;S.nus?.push(p);foley(1300,420,.14,.2)
 }
 E.oter=oter
 // ---- Aller quelque part, attendre quelqu'un -----------------------------------------------------------------------------------------------------------------------
 const but=(S,p,x,z,h,v=1.9)=>S.buts.set(p,{x,z,h,v})
 Object.assign(A9,{
  va:{pas(S,p,x,d,A){const b=S.buts.get(p);vif(p,'sourire');if(!b)return true;if(!A.la){A.la=marcher(p,b.x,b.z,b.v,d);if(x>7)A.la=true;return false}return b.h===undefined||face(p,b.h??S.face(),d,8)<.12}},
  // Debout et battu, au temps : les épaules tombent, il pousse le sable du pied.
  depit:{pas(S,p,x,d,A,une){const m=jouer(p,FL.repos,.01),k=min(1,x*2),c=x%5,pied=cloche(c,2.2,2.5,2.6,3);Object.assign(m,{w:k,rx:-.14*k,tx:-.30*k,py:-.04*k,ty:.3*sin(x*.7)*k,rz:.03*sin(x*.9)});m.a=[-.50,-.16,-.22];m.b=[.50,-.16,-.24];p.pose=(A1,B1)=>{A1.lerp(v1.set(...m.a),k);B1.lerp(v2.set(...m.b),k)};p.point=[-.6,-.5];m.s=[0,0,0,.34*pied];if(c>2.45&&!A.n){A.n=1;poussiere(p.x-.6*sin(p.h),p.z-.6*cos(p.h),{n:5,h:p.h+PI,v:1.6,taille:.2,force:.5,haut:.3});foley(700,260,.14,.1)}if(c<1)A.n=0;vif(p,'triste')}},
  siffle:{libre:1,pas(S,p,x,d,A,une){const m=jouer(p,FL.repos,min(.6,x));m.a=[mix(-.62,-.16,min(1,x*4)),mix(-.03,.80,min(1,x*4)),-.50];une('s',.4,()=>{tone(1400,2100,.16,'sine',.06);later(()=>tone(1700,2400,.2,'sine',.06),190)});vif(p,'surpris')}}
 })
 for(const k in A9)A9[k].nom=k
 // ---- Le rôle du vaincu, selon ce qui lui reste et son humeur -------------------------------------------------------------------------------------------------------
 const vaincu=(S,humeur='moue')=>{
  const C=S.C,p=S.p;if(C.debout)return S.role(p,[['depit',99]]);if(C.tronc||p.sanstete11)return S.role(p,[['couche',99]])
  const L={bon:[['couche',1.5],['tete',5.5],['applaudit',7.5],['tete',5],['moue',9]],moue:[['couche',1.3],['tete',5.5],['moue',12.5],['tete',6]],sonne:[['couche',2.4],['tete',9],['moue',9],['applaudit',7]]}[humeur];S.role(p,C.bras<2?L.filter(x=>x[0]!=='applaudit'):L,2)}
 E.vaincu=vaincu
 // Un peu à l'écart du vaincu, pour que l'on voie l'un et l'autre ; un cap nul : tourné vers l'œil, où qu'il soit à ce moment-là.
 const ecart=(S,r=1.5)=>{const g=S.g,h=angle(g,S.p)+PI,L=dist(g,S.p),o=L>2.9?null:place(g,h,min(r,3.2-L));if(o&&hypot(o.x-g.x,o.z-g.z)>.3)but(S,g,o.x,o.z,null);else but(S,g,g.x,g.z,null)}
 const N9=E.scenes
 Object.assign(N9,{
  // ---- Victoires ----
  quatre:{pour:'v',toujours:1,titre:'Toute l’arène est debout',quand:()=>1,debut(S){ecart(S);S.role(S.g,[['va',5],['quatre',10.8],['danse',7],['repos',99]]);vaincu(S,'moue')},
   plans:[[6,Vu.large()],[5.5,Vu.heros({fixe:1,a0:PI-.6,a1:PI+.25})],[5.6,Vu.dos()],[5.5,Vu.bas()],[6.5,Vu.haut()],[5.5,Vu.visage()]],boucle:4},
  justesse:{pour:'v',titre:'De justesse !',quand:C=>C.juste?6:0,debut(S){but(S,S.g,S.g.x,S.g.z,null);S.role(S.g,[['va',2],['souffle',4.6],['front',2.8],['leve',3.6],['epuise',99]]);S.pal=S.C.ami?S.g:null;vaincu(S,'bon')},
   plans:[[5.2,Vu.visage({D:4.4,D1:3.7,a0:.6,a1:.15,vise:1.02,y:.95})],[5.6,Vu.large({a0:.3,a1:-.3})],[5.5,Vu.bas()],[6,Vu.heros({fixe:1,vise:.95,y:.7})],[6.5,Vu.haut()],[6,Vu.large()]],boucle:4},
  net:{pour:'v',titre:'Sans une égratignure',quand:C=>C.net?6:0,debut(S){ecart(S,1.2);S.role(S.g,[['va',4],['poussiere',4.2],['reverence',3],['repos',7.4],['danse',6],['repos',99]]);vaincu(S,'moue')},
   plans:[[5.6,Vu.visage({D:3.4,D1:2.7,a0:-.6,a1:.1,vise:1.2,y:1.35})],[5.5,Vu.large()],[5.5,Vu.bas()],[6,Vu.heros({fixe:1})],[6.5,Vu.haut()],[6,Vu.dos()]],boucle:4},
  mains:{pour:'v',titre:'À mains nues !',quand:C=>C.nu&&C.mains>1?7:0,debut(S){ecart(S,1.3);S.role(S.g,[['va',4],['boxe',7.8],['biceps',4.4],['danse',6],['biceps',4.4],['repos',99]]);vaincu(S,'sonne')},
   plans:[[5.6,Vu.heros({fixe:1,a0:.7,a1:0,y:1,D:3.8})],[5.2,Vu.large()],[5,Vu.heros({a0:-.3,a1:.4,D:3.1,D1:2.8})],[5.5,Vu.bas()],[6,Vu.haut()],[6,Vu.dos()]],boucle:4},
  marteau:{pour:'v',titre:'Le marteau a parlé',quand:C=>C.marteau?5:0,debut(S){ecart(S,1.2);S.role(S.g,[['va',4],['masse',2.15],['masse',2.15],['leve',3.6],['accoude',99]]);vaincu(S,'sonne')},
   plans:[[6.2,Vu.large({D:6.2,D1:5.4,y:1.4,y1:1})],[5.2,Vu.heros({fixe:1})],[5.5,Vu.bas()],[6,Vu.haut()],[5.5,Vu.visage()],[6,Vu.large()]],boucle:4},
  preux:{pour:'v',toujours:1,titre:'Le salut des preux',quand:C=>C.lame?1.1:0,debut(S){ecart(S,1.3);S.role(S.g,[['va',4],['genou',5.6],['leve',3.8],['accoude',7],['repos',99]]);vaincu(S,'bon')},
   plans:[[6,Vu.large({a0:.35,a1:-.1,y:1.2,y1:1})],[5.5,Vu.heros({fixe:1,vise:1.1})],[5.5,Vu.dos()],[5.5,Vu.bas()],[6,Vu.haut()],[5.5,Vu.visage()]],boucle:4},
  ami:{pour:'v',titre:'Ton compagnon est fier de toi',quand:C=>C.ami&&C.g===a?2.2:0,debut(S){ecart(S,1.4);S.pal=S.g;S.role(S.g,[['va',4],['siffle',1.2],['caresse',4.6],['leve',3.6],['danse',7],['repos',99]]);vaincu(S,'moue')},
   plans:[[5.4,Vu.large()],[5.6,Vu.heros({fixe:1,D:4.1,D1:3.5,y:.9,vise:.95})],[5.5,Vu.large({a0:.5,a1:-.2})],[5.5,Vu.bas()],[6,Vu.haut()],[5.5,Vu.dos()]],boucle:4},
  // ---- Défaites ----
  sonne:{pour:'d',toujours:1,titre:'Tout tourne encore…',quand:()=>1,debut(S){ecart(S,1.5);S.role(S.g,[['va',5],['quatre',10.8],['repos',99]]);S.pal=S.C.ami||a.look?.compagnon&&a.look.compagnon!=='seul'?a:null;vaincu(S,'sonne')},
   plans:[[6,Vu.bas({a0:-.7,a1:0,D:3.9,D1:3.3})],[5.5,Vu.large({k:.65})],[5.5,Vu.bas({a0:.5,a1:.1,D:2.9,D1:2.6,vise:.95})],[5.5,Vu.heros()],[6.5,Vu.haut({k:.7})],[6,Vu.large({k:.7,a0:.4,a1:-.3})]],boucle:4},
  rage:{pour:'d',titre:'Ce n’est que partie remise',quand:C=>C.bras>1&&!C.tronc&&!C.debout?1:0,debut(S){ecart(S,1.5);S.role(S.g,[['va',5],['leve',3.6],['danse',7],['repos',99]]);S.role(S.p,[['couche',1.3],['poings',5.4],['moue',12.6],['tete',6]],2)},
   plans:[[6,Vu.bas({a0:.6,a1:.1,D:4,D1:3.4})],[5.5,Vu.large({k:.65})],[5.5,Vu.bas({a0:-.5,a1:0,D:3,D1:2.7,vise:.9})],[5.5,Vu.heros()],[6.5,Vu.haut({k:.7})],[6,Vu.large({k:.7,a0:.4,a1:-.3})]],boucle:4},
  // ---- Égalité ----
  egal:{pour:'n',toujours:1,titre:'Personne n’a cédé',quand:()=>1,debut(S){for(const p of [S.g,S.p])S.role(p,p.k==='fall'||p.k==='agonie'?[['couche',1.4],['tete',5],['applaudit',7]]:[['attend',.7],['reverence',3],['repos',7.4],['leve',3.6]],2)},
   plans:[[6,Vu.large({k:.5})],[5.5,Vu.heros()],[5.5,Vu.haut({k:.5})],[5.5,Vu.heros({de:S=>S.p})],[6,Vu.large({k:.5,a0:.6,a1:0})]],boucle:4}
 })
 Object.assign(E.outils,{but,ecart,nuage,film:FL,assise,hauts,tete,regard})
}
//@@ valets.js
'use strict'
// Les valets. Deux petits aides de lice, une civière et une brouette : ils arrivent au trot, emportent le vaincu, ramassent les morceaux, ressortent par la grande porte.
// Et les scènes où l'on se tend la main, ou à plusieurs : tout ce qui, dans l'épilogue, demande que deux personnes se touchent.
// Rien ne naît en jeu : ils sont taillés en coulisse, une pièce à la fois, et restent cachés tant qu'aucune scène ne les appelle.
const valets={L:[],civiere:null,brouette:null,pret:false}
{
 const E=epilogue,Va=valets,{auSol,debout,deposer,poserEcu,face,marcher,plat,place,jouer,lacher,plans:Vu,present9,but,ecart,nuage,film:FL}=E.outils,{alea,poussiere,clameur,boum}=apparat.outils,A9=E.actes,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion()
 const TAILLE=.8,paire=S=>S.inv?[Va.L[1],Va.L[0]]:Va.L // un valet fait les quatre cinquièmes d'un habitant ; paire : celui qui mène, celui qui suit
 // ---- Naître, en coulisse ---------------------------------------------------------------------------------------------------------------------------
 const specs=[{id:'valet1',skin:0xf0bf98,hair:0xc9863a,style:'meches',hat:'beret',hatColor:0xb8362c,top:0xb8362c,coupe:'tabard',c2:0xf0c04a,c3:0xfdf4e2,basque:'devant',b2:0xf0c04a,b3:0xfdf4e2,sleeves:0xfdf4e2,manche:'uni',low:0x3f5f8a,trim:0xf0c04a,belt:0x5a3a22,crane:1.1,oeil:1.12,rousseur:11,nez:[.036,.034,.045],iris:0x4a7a3a,bouche:{w:.06,dy:.02}},
  {id:'valet2',skin:0x8a5636,hair:0x2c1f20,style:'ras',hat:'bonnet',hatColor:0x2f5fa8,top:0x2f5fa8,coupe:'tabard',c2:0xf0c04a,c3:0xfdf4e2,basque:'devant',b2:0xf0c04a,b3:0xfdf4e2,sleeves:0xfdf4e2,manche:'uni',low:0x8a4a30,trim:0xf0c04a,belt:0x5a3a22,crane:1.08,oeil:1.1,nez:[.042,.036,.045],iris:0x5a3a22,bouche:{w:.054}}]
 function naitre(i){
  const M=taille7(specs[i],false),os=new Float32Array(osN*12),u=minois19.uniformes({uOs:{value:os},uFondu:{value:1}},M),g=group(world),m=M.build(g,{material:matiereHabit7(u),receive:false});m.customDepthMaterial=ombreVivante(u);m.geometry.boundingSphere.radius*=1.5
  g.scale.setScalar(TAILLE);g.visible=false;const v={g,m,os,u,P:poseNeutre(),Q:poseNeutre(),x:0,z:0,h:0,floor:0,phase:i*2,pas:0,vit:0,clin:2+i,haut:0,carry:true};charpente(v.P,os);Va.L[i]=v
 }
 // Une toile qui pend un peu entre ses deux bâtons, ourlée, rayée aux couleurs de la lice.
 function civiere(){
  const M=new Mason(),G9=grain,bois=0x8a5a34,L0=1.02,X=.39
  for(const s of [-1,1]){M.cyl(s*X,0,0,.030,.030,3.0,bois,G9.bois,9,{rx:PI/2});for(const z of [-1.5,1.5])M.ball(s*X,0,z,.040,.040,.05,0x6b3f24,G9.bois,8);for(const z of [-1.27,1.27])M.cyl(s*X,0,z,.037,.037,.24,0x5a2f22,G9.toile,9,{rx:PI/2})}
  for(const z of [-L0,L0]){M.cyl(0,-.012,z,.022,.022,X*2,bois,G9.bois,8,{rz:PI/2})}
  const toile=(z0,z1,c)=>{const n=3,k=8,f=(u,z)=>{const x=(u*2-1)*X;return [x,-.115*(1-(u*2-1)**2)*(1-.55*(z/L0)**4)-.004,z]};for(const s of [1,-1]){M.color(c);const a0=M.n;for(let j=0;j<=n;j++)for(let i=0;i<=k;i++){const z=mix(z0,z1,j/n),p=f(i/k,z),q=f(min(1,i/k+.02),z),r=f(max(0,i/k-.02),z),nx=-(q[1]-r[1]),ny=q[0]-r[0];M.vert(p[0],p[1]-(s<0?.012:0),p[2],nx*s,ny*s,0,p[0]*1.4,p[2]*1.4,G9.toile,0,0,s<0?.7:1)}for(let j=0;j<n;j++)for(let i=0;i<k;i++){const a=a0+j*(k+1)+i,b=a+k+1;if(s>0){M.tri(a,b,a+1);M.tri(a+1,b,b+1)}else{M.tri(a,a+1,b);M.tri(a+1,b+1,b)}}}}
  const Z=[-L0,-.82,-.66,.66,.82,L0],C9=[0xf4ead2,0xb8362c,0xf4ead2,0x2f5fa8,0xf4ead2];C9.forEach((c,i)=>toile(Z[i],Z[i+1],c))
  for(const s of [-1,1])for(let i=0;i<9;i++)M.box(s*X,.006,-.9+i*.225,.075,.05,.05,0xd9c39a,G9.toile) // les lacets qui tiennent la toile
  const g=group(world);M.build(g);g.visible=false;Va.civiere=g
 }
 // La brouette : un bac de planches évasé, deux brancards, deux pieds, une grosse roue cerclée devant.
 function brouette(){
  const M=new Mason(),G9=grain,B=[0x9a6638,0x8a5a30,0xa87240],fer=0x4a4652,g=group(world),b=.33,h=.36
  for(let i=0;i<5;i++)M.box(-.30+i*.15,.44,-.04,.142,.045,1.06,B[i%3],G9.planche)
  for(const s of [-1,1]){for(let i=0;i<3;i++)M.at(s*(.40+i*.045),.50+i*.115,-.04,0,()=>M.box(0,0,0,.04,.118,1.14+i*.05,B[(i+1)%3],G9.planche),{rz:-s*.37});M.box(s*.33,.40,.42,.065,.07,2.05,0x7a4c2a,G9.bois);M.cyl(s*.33,.40,1.46,.042,.036,.22,0x5a2f22,G9.toile,9,{rx:PI/2});M.box(s*.31,.20,.36,.07,.40,.07,0x7a4c2a,G9.bois,{rx:.12});M.box(s*.31,.02,.39,.11,.04,.14,0x6b3f24,G9.bois);M.box(s*.27,.385,-.72,.055,.06,.42,0x7a4c2a,G9.bois);for(const z of [-.52,.44])M.box(s*.455,.60,z,.03,.36,.05,fer,0,{rz:-s*.37})}
  for(let i=0;i<3;i++){M.box(0,.50+i*.115,-.59-i*.03,.74+i*.09,.118,.04,B[i%3],G9.planche,{rx:.24});M.box(0,.50+i*.115,.50+i*.03,.74+i*.09,.118,.04,B[(i+2)%3],G9.planche,{rx:-.24})}
  M.build(g);const R9=new Mason(),r=.31;R9.lathe(0,0,0,[[r-.055,-.045],[r,-.045],[r+.012,-.03],[r+.012,.03],[r,.045],[r-.055,.045],[r-.055,-.045]],0x7a4c2a,G9.bois,20,{rz:PI/2});R9.lathe(0,0,0,[[r+.010,-.032],[r+.022,-.03],[r+.022,.03],[r+.010,.032]],fer,0,20,{rz:PI/2});for(let i=0;i<6;i++)R9.at(0,0,0,0,()=>R9.box(0,(r-.05)/2,0,.045,r-.05,.05,0x9a6638,G9.bois),{rx:i*PI/3});R9.cyl(0,0,0,.065,.065,.13,fer,0,12,{rz:PI/2});R9.cyl(0,0,0,.022,.022,.50,fer,0,8,{rz:PI/2})
  const roue=group(g,0,.33,-.90);R9.build(roue);g.userData.roue=roue;g.visible=false;Va.brouette=g
 }
 if(!R.software)coulisses.file.push(()=>naitre(0),()=>naitre(1),civiere,()=>{brouette();Va.pret=true})
 // ---- Marcher, porter --------------------------------------------------------------------------------------------------------------------------------------
 const Q0=poseNeutre(),lents={assis:5}
 // La pose glisse vers celle que l'on veut ; le pied posé recule à la vitesse du corps.
 function vivre(v,d,Q={}){
  const P=v.P;v.clin-=d;const c=v.clin<0?(v.clin<-.13?(v.clin=alea(1.6,4),0):1):0;for(const k in Q0)P[k]=mix(P[k],k==='clin'?max(c,Q.clin||0):Q[k]??Q0[k],min(1,d*(k==='clin'?40:k[0]==='m'?13:lents[k]||9)))
  const f=v.foulee||.36;v.phase+=v.vit*d/TAILLE/(2*f)*tau;v.pas=mix(v.pas,v.vit>.08?1:0,min(1,d*10));v.floor=mix(v.floor,level(v.x,v.z),min(1,d*12));charpente(P,v.os,{phase:v.phase,pas:v.pas,foulee:f,haut:.06+.05*clamp(v.vit-1.5)});if(v.u.uVif19)minois19.vivre(v.u,P)
  v.g.position.set(v.x,v.floor+v.haut,v.z);v.g.rotation.set(0,v.h,v.roulis||0)
 }
 // Il va vers un point, par les rampes s'il le faut.
 function aller(v,x,z,vit,d,h){
  const L=hypot(x-v.x,z-v.z);if(L<.06){v.vit=mix(v.vit,0,min(1,d*14));if(h!==undefined)v.h+=angleDiff(h,v.h)*min(1,d*9);return true}
  let X=x,Z=z;if(L>1.6){v.but9??={floor:0};Object.assign(v.but9,{x,z,floor:level(x,z)});const o=route(v,v.but9);if(o){X=o.x;Z=o.z}}
  const c=atan2(v.x-X,v.z-Z);v.h+=angleDiff(c,v.h)*min(1,d*9);v.vit=mix(v.vit,vit*(L<.7?max(.35,L/.7):1),min(1,d*7));const l=min(L,v.vit*d);v.x-=sin(c)*l;v.z-=cos(c)*l;return false
 }
 // Avec une brouette, on ne pivote pas sur place : on tourne en marchant, d'autant plus lentement que l'on tourne court.
 function pousser(v,x,z,vit,d){
  const L=hypot(x-v.x,z-v.z);if(L<.12){v.vit=mix(v.vit,0,min(1,d*14));return true}let X=x,Z=z;if(L>1.6){v.but9??={floor:0};Object.assign(v.but9,{x,z,floor:level(x,z)});const o=route(v,v.but9);if(o){X=o.x;Z=o.z}}
  const e=angleDiff(atan2(v.x-X,v.z-Z),v.h);v.h+=clamp(e*3,-1.7,1.7)*d;v.vit=mix(v.vit,vit*max(.34,cos(e))*(L<.9?max(.35,L/.9):1),min(1,d*5));const l=min(L,v.vit*d);v.x-=sin(v.h)*l;v.z-=cos(v.h)*l;return false
 }
 // La grande porte, celle de la ville : d'où l'on vient et où l'on s'en va.
 const PORTAIL=gateAngle,porte=(r,s=0)=>({x:r*sin(PORTAIL)+s*cos(PORTAIL),z:r*cos(PORTAIL)-s*sin(PORTAIL)})
 const ouvrir=(S,d,on)=>{S.porte=mix(S.porte||0,on?1:0,min(1,d*3));if(abs((S.vantail??-1)-S.porte)>.002){S.vantail=S.porte;gate=S.porte;swingGate()}}
 // ---- Voler : ce que l'on jette dans la brouette, celui qui saute sur la civière ------------------------------------------------------------------------------
 const bonds9=(S,X)=>{for(let i=S.vols.length-1;i>=0;i--){const o=S.vols[i],u=clamp((X-o.t)/o.T);if(X<o.t)continue;o.pas(u);if(u>=1){S.vols.splice(i,1);o.fin?.()}}}
 // Un chevalier saute vers une place qui peut bouger ; il s'y pose avec un petit rebond.
 function sauter(S,p,ou,T0,haut,fin){const x0=p.x,z0=p.z,y0=p.floor,h0=p.h;S.vols.push({t:S.X,T:T0,pas(u){const o=ou();p.x=mix(x0,o.x,u);p.z=mix(z0,o.z,u);p.floor=mix(y0,o.y,u)+haut*4*u*(1-u);p.h=h0+angleDiff(o.h,h0)*ease(u)},fin})}
 // ---- La civière ---------------------------------------------------------------------------------------------------------------------------------------------------
 // F : le valet de devant mène, la civière suit comme une remorque, celui de derrière la tient.
 function menerCiviere(S,d,haut){
  const [f,r]=paire(S),C=S.civ,LG=1.36;C.haut=mix(C.haut,haut,min(1,d*7));const dx=f.x-C.rx,dz=f.z-C.rz,L=hypot(dx,dz)||1,k=2*LG;if(L>k-.02||C.libre){C.rx=f.x-dx/L*k;C.rz=f.z-dz/L*k}
  C.h=atan2(C.rx-f.x,C.rz-f.z);C.x=(f.x+C.rx)/2;C.z=(f.z+C.rz)/2;r.x=C.rx;r.z=C.rz;r.h+=angleDiff(C.h,r.h)*min(1,d*12);r.vit=f.vit
  const ya=level(f.x,f.z),yb=level(r.x,r.z),g=Va.civiere,b=.012*abs(sin(f.phase))*f.pas;C.y=(ya+yb)/2+C.haut+b;g.position.set(C.x,C.y,C.z);g.rotation.set(Math.atan2(ya-yb,k),C.h,.012*sin(f.phase)*f.pas,'YXZ');return C
 }
 const poseCiv=(C,dev,bas=0)=>{const y=(C.haut+.0)/TAILLE,w=dev?-1:1;return {fixe:1,mgx:-.47,mdx:.47,mgy:y,mdy:y,mgz:w*-.04,mdz:w*-.04,cgx:-.5,cdx:.5,cgy:-.4,cdy:-.4,cgz:.7,cdz:.7,py:-.03-bas,urx:.05+bas*1.2,brx:0}}
 // ouF : où se met le vaincu sur la toile ; ses pieds vers l'avant.
 const surToile=S=>()=>{const C=S.civ,h=C.h+(S.inv?PI:0);return {x:C.x-.34*sin(h),z:C.z-.34*cos(h),y:C.y-.07,h}}
 function debutCiviere(S){
  S.vols=[];S.gens=Va.L;const p=S.p,g=porte(21),[f,r]=Va.L,h=atan2(g.x-p.x,g.z-p.z);S.civ={haut:.42,x:0,z:0,rx:0,rz:0,h:0,y:0};S.objets.push(Va.civiere,f.g,r.g)
  // Ils entrent de la porte, déjà à mi-chemin quand la scène commence : personne n'attend.
  const L=min(10.5,hypot(g.x-p.x,g.z-p.z)-1),X=p.x+sin(h)*L,Z=p.z+cos(h)*L;Object.assign(f,{x:X,z:Z,h:atan2(sin(h),cos(h)),vit:3,pas:1,floor:level(X,Z),haut:0});S.civ.rx=X+sin(h)*2.72;S.civ.rz=Z+cos(h)*2.72;Object.assign(r,{x:S.civ.rx,z:S.civ.rz,h:f.h,vit:3,pas:1,floor:level(S.civ.rx,S.civ.rz),haut:0});S.etat='vient';garer(S,f);S.ira=(v,u)=>S.etat==='part'?enRoute(S,v,u):S.etat!=='vient'?null:v===f?S.arr:v===r?S.arr2:v===S.civ||v===p&&u>.7?{x:(S.arr.x+S.arr2.x)/2,z:(S.arr.z+S.arr2.z)/2}:null;for(const o of [f.g,r.g,Va.civiere])o.visible=true
 }
 // Quand ils s'en vont, l'œil prévoit leur chemin jusqu'à la porte : il choisit un côté d'où aucune rampe ne passera devant eux.
 const enRoute=(S,v,u)=>{const p=S.lui||S.p;if(v!==p&&v!==S.bro&&v!==S.civ&&!Va.L.includes(v))return null;const g=porte(23),dx=g.x-p.x,dz=g.z-p.z;let k=min(1,1.8*(S.duree||5)*u/(hypot(dx,dz)||1));while(k>0&&hypot(p.x+dx*k,p.z+dz*k)>16.2)k-=.05;k=max(0,k);return {x:v.x+dx*k,z:v.z+dz*k}}
 // Une place où s'arrêter, à la hauteur du vaincu : il est peut-être tombé sur une terrasse.
 const deNiveau=(p,x,z,m=.07)=>hypot(x,z)<17.2&&abs(level(x,z)-level(p.x,p.z))<m
 // Le long du corps, à un pas de côté : du côté d'où l'on vient, ou de l'autre si le premier est dans le vide.
 function garer(S,f){const p=S.p,c=cos(p.h),n=sin(p.h),s9=(f.x-p.x)*c-(f.z-p.z)*n>0?1:-1,sens=cos(angleDiff(atan2(f.x-p.x,f.z-p.z),p.h+PI))>0?1:-1,ou=(s,k,e)=>[{x:p.x+(.35+e)*n+s*1.18*c+k*1.36*n,z:p.z+(.35+e)*c-s*1.18*n+k*1.36*c,h:0},{x:p.x+(.35+e)*n+s*1.18*c-k*1.36*n,z:p.z+(.35+e)*c-s*1.18*n-k*1.36*c,h:0}]
  let L=null;for(const e of [0,-.5,.5,-1,1])for(const [s,k] of [[s9,sens],[-s9,sens]]){const q=ou(s,k,e);if(!L&&q.every(o=>deNiveau(p,o.x,o.z)))L=q}[S.arr,S.arr2]=L||ou(s9,sens,0)}
 function pasCiviere(S,X,d){
  const p=S.lui??=S.p,[f,r]=paire(S),C=S.civ,e=S.etat,dep=()=>S.X-S.quand;let haut=.44,Qf={},Qr={},bas=0
  if(e==='vient'){
   if(aller(f,S.arr.x,S.arr.z,3.3,d)||X>9.5){S.etat='pose';S.quand=S.X}menerCiviere(S,d,haut)
  }else if(e==='pose'){f.vit=0;bas=.16*ease(dep()/.3);menerCiviere(S,d,mix(.44,.13,ease(dep()/.4)));if(dep()>.55){S.etat='saute';S.quand=S.X;S.roleP='porte';S.role(p,[['porte',99]]);foley(500,200,.2,.12)
    sauter(S,p,surToile(S),.62,.75,()=>{S.surciv=true;nuage(C,10,1.8,.34);boum(92,.3,.3);foley(300,80,.2,.3);S.quand=S.X;S.etat='leve';clameur(1)})}}
  else if(e==='saute'){f.vit=0;bas=.16;menerCiviere(S,d,.13)}
  else if(e==='leve'){f.vit=0;const u=dep();bas=.16*(1-ease((u-.35)/.5));C.haut=max(C.haut,.05);menerCiviere(S,d,u<.35?.07:.46);Qf.bouche=Qr.bouche=u<.9?.6:0;Qf.sourcil=Qr.sourcil=u<.9?-.4:0;if(u>1.15){S.etat='part';S.quand=S.X;const g=porte(21);if(hypot(r.x-g.x,r.z-g.z)<hypot(f.x-g.x,f.z-g.z)){S.inv=!S.inv;C.rx=f.x;C.rz=f.z;return}}} // celui qui est du côté de la porte passe devant
  else if(e==='part'){const g=porte(25);aller(f,g.x,g.z,1.75,d); // assez loin pour que l'arrière de la civière passe la porte, lui aussi
   menerCiviere(S,d,.46);const rr=hypot(C.x,C.z);S.ouvre=hypot(f.x,f.z)>9;if(rr>20.6)S.cache??=S.X;if(hypot(C.rx,C.rz)>21.4){S.etat='fini';S.ouvre=false;for(const o of [f.g,r.g,Va.civiere])o.visible=false;p.root.visible=p.shadow.visible=false;S.p=S.g}}
  if(S.etat==='fini'){p.accents.stars.visible=false;ouvrir(S,d,false);return}
  ouvrir(S,d,S.ouvre||S.X<2.5&&hypot(r.x,r.z)>17);bonds9(S,S.X)
  if(S.surciv&&S.etat!=='fini'){const o=surToile(S)();p.x=o.x;p.z=o.z;p.floor=o.y+(S.etat==='leve'&&dep()<.35?-.05*sin(PI*dep()/.35):0);p.h=o.h}
  f.foulee=r.foulee=S.etat==='part'?.30:.42;Object.assign(Qf,{...poseCiv(C,1,bas),...Qf});Object.assign(Qr,{...poseCiv(C,0,bas),...Qr});if(S.etat==='part'){Qr.try=.35*sin(X*.8);Qf.try=.3*sin(X*.7+1);Qf.trx=.05}vivre(f,d,Qf);vivre(r,d,Qr)
 }
 A9.porte={debut(S,p){deposer(p);E.oter(S,p);auSol(p,'civiere',.45);p.sonne=0},pas(S,p,x,d,A,une){p.mine9=x%6.5<1?'sonne':x%6.5<5?'rire':'sourire'}}
 // ---- La brouette ------------------------------------------------------------------------------------------------------------------------------------------------------
 // Le premier pousse, le second ramasse ; elle suit le cap de celui qui la pousse, la roue devant.
 function menerBrouette(S,d,leve){
  const B=S.bro,v=Va.L[0],g=Va.brouette,L=1.62;B.leve=mix(B.leve,leve,min(1,d*8));B.h+=angleDiff(v.h,B.h)*min(1,d*12);B.wx=v.x-sin(B.h)*(L+.9);B.wz=v.z-cos(B.h)*(L+.9)
  const c=[v.x-sin(B.h)*L,v.z-cos(B.h)*L],y=mix(level(B.wx,B.wz),level(v.x,v.z),.4),x0=B.x??c[0],z0=B.z??c[1];B.dx=hypot(c[0]-x0,c[1]-z0);B.x=c[0];B.z=c[1];B.y=y;B.tr=(B.tr||0)+B.dx/.33
  g.position.set(B.x,y+.012*abs(sin(B.tr*1.5))*min(1,B.dx/d),B.z);g.rotation.set(-.115*B.leve+Math.atan2(level(B.wx,B.wz)-level(v.x,v.z),L+.9),B.h,.012*sin(B.tr*2.1),'YXZ');g.position.y+=.09*B.leve;g.userData.roue.rotation.x=-B.tr
  g.updateMatrixWorld(true);return B
 }
 const dansBac=(S,x=0,y=.50,z=-.05)=>{const B=S.bro,g=Va.brouette;v3.set(x,y,z);g.localToWorld(v3);return v3}
 const auBac=S=>()=>{const o=dansBac(S,0,.44,.02);return {x:o.x,z:o.z,y:o.y-.10,h:S.bro.h}}
 function debutBrouette(S){
  S.vols=[];S.gens=Va.L;const p=S.p,g=porte(21),[f,r]=Va.L,h=atan2(g.x-p.x,g.z-p.z),L=min(10,hypot(g.x-p.x,g.z-p.z)-1),X=p.x+sin(h)*L,Z=p.z+cos(h)*L,cap=h;S.bro={leve:1,wx:X-sin(h)*2.5,wz:Z-cos(h)*2.5,h:cap};S.objets.push(Va.brouette,f.g,r.g)
  Object.assign(f,{x:X,z:Z,h:cap,vit:3,pas:1,floor:level(X,Z),haut:0});Object.assign(r,{x:X+1.1*cos(h),z:Z-1.1*sin(h),h:cap,vit:3,pas:1,floor:0,haut:0});for(const o of [f.g,r.g,Va.brouette])o.visible=true
  S.etat='vient';{const w0=atan2(f.x-p.x,f.z-p.z);let w=w0+.55,R=2.8;chercher:for(const q of [2.8,2.3,1.9])for(const e of [.55,-.55,1.1,-1.1,0,1.7,-1.7,2.4,-2.4,PI])if(deNiveau(p,p.x+sin(w0+e)*q,p.z+cos(w0+e)*q)){w=w0+e;R=q;break chercher}const k=atan2(f.x-p.x-sin(w)*R,f.z-p.z-cos(w)*R);S.arr={x:p.x+sin(w)*R,z:p.z+cos(w)*R,h:0};S.arr2={x:S.arr.x-1.7*sin(k),z:S.arr.z-1.7*cos(k),h:0};S.ira=(v,u)=>S.etat==='part'?enRoute(S,v,u):S.etat!=='vient'?null:v===f?S.arr:v===S.bro?S.arr2:v===r?{x:S.arr2.x+cos(k),z:S.arr2.z-sin(k)}:null}S.charge=[];S.butin=[];S.nb=0;E.oter(S,p);deposer(p)
 }
 // Ce qui lui appartient et traîne encore : les gros morceaux d'abord, un par un ; puis le reste, plaques, écu et arme, d'une seule brassée.
 const tas=p=>[...heap.filter(o=>o.owner===p&&!o.pris11&&o.kind!=='arme'),...strays.filter(q=>q.owner===p&&q.model&&!q.flying&&q.model.parent===q.blade).map(q=>({g:q.model,arme:q,kind:'arme'}))],lieu9=o=>o.g.getWorldPosition(v1)
 const gros=p=>tas(p).filter(o=>(o.kind==='membre'||o.quoi==='heaume'||o.quoi==='plastron')&&hypot(o.g.position.x-p.x,o.g.position.z-p.z)<7).sort((A,B)=>(B.kind==='membre')-(A.kind==='membre')||hypot(A.g.position.x-p.x,A.g.position.z-p.z)-hypot(B.g.position.x-p.x,B.g.position.z-p.z)).slice(0,4)
 // Un objet quitte la physique : il suit la main du valet, vole vers le bac, puis fait corps avec la brouette.
 function saisir(o){const i=heap.indexOf(o);if(i>=0)heap.splice(i,1);o.pris11=true;if(o.arme)world.attach(o.g)}
 const coins=[[0,.60,-.34],[-.25,.60,.30],[.25,.60,.30],[-.27,.64,-.06],[.27,.64,-.06],[0,.66,.42],[-.16,.72,-.42],[.18,.72,-.40]] // les premiers se voient autour de lui ; les suivants tombent au fond du bac
 function jeter(S,o,n,apres=0,T=.55){const g=o.g,x0=g.position.x,y0=g.position.y,z0=g.position.z,q0=g.quaternion.clone(),w=alea(tau);S.vols.push({t:S.X+apres,T,pas(u){const c=dansBac(S,...coins[n%8]);g.position.set(mix(x0,c.x,u),mix(y0,c.y,u)+1.0*4*u*(1-u),mix(z0,c.z,u));g.quaternion.copy(q0);g.rotateX(u*7);g.rotateZ(u*w)},fin(){Va.brouette.attach(g);S.charge.push(o);if(n>7)g.visible=false;foley(420,140,.1,.24);fight.clink?.(.6,o.kind);tone(150,90,.08,'triangle',.1);S.choc=1}})}
 function pasBrouette(S,X,d){
  const p=S.lui??=S.p,[f,r]=Va.L,B=S.bro,e=S.etat,dep=()=>S.X-S.quand;let Qf={},Qr={},leve=1
  if(e==='vient'){if(pousser(f,S.arr.x,S.arr.z,3.1,d)||X>9.5){S.etat='pose';S.quand=S.X}}
  else if(e==='pose'){f.vit=mix(f.vit,0,min(1,d*12));leve=0;if(dep()>.5){S.etat='ramasse';S.quand=S.X;S.n=0;S.butin=gros(p);foley(260,90,.12,.25)}}
  else if(e==='ramasse'||e==='saute'){f.vit=0;leve=0}
  else if(e==='part'){const g=porte(23.4);pousser(f,g.x,g.z,dep()<.5?.5:1.9,d);S.ouvre=hypot(f.x,f.z)>7.5;if(hypot(f.x,f.z)>21.6){S.etat='fini';for(const o of [f.g,r.g,Va.brouette])o.visible=false;p.root.visible=p.shadow.visible=false;S.p=S.g}}
  if(S.etat==='fini'){p.accents.stars.visible=false;ouvrir(S,d,false);return}
  ouvrir(S,d,S.ouvre||S.X<2.2);menerBrouette(S,d,leve);S.choc=max(0,(S.choc||0)-d*5)
  // Le second : il découvre le tas, se prend la tête, puis ramasse, morceau par morceau.
  if(S.etat==='vient'){aller(r,B.x+1.0*cos(B.h),B.z-1.0*sin(B.h),3.6,d);Qr.bouche=.2}
  else if(S.etat==='pose'||S.etat==='ramasse'&&!S.vu9){const k=S.etat==='ramasse'?1:0;r.vit=0;r.h+=angleDiff(atan2(r.x-p.x,r.z-p.z),r.h)*min(1,d*8);Object.assign(Qr,{mgx:-.21,mgy:1.30,mgz:-.12,mdx:.21,mdy:1.30,mdz:-.12,cgx:-1,cdx:1,cgy:0,cdy:0,bouche:.9,sourcil:1,trx:.1});if(k&&dep()>.7)S.vu9=1}
  else if(S.etat==='ramasse'){
   const o=S.butin[S.n];if(o){const G=o.g.position;if(!S.main9){const w=atan2(r.x-G.x,r.z-G.z);if(aller(r,G.x+.34*sin(w),G.z+.34*cos(w),3.9,d)||S.X-(S.pris9??=S.X)>2.6){r.vit=0;saisir(o);S.main9=S.X}else Qr.urx=.12}
     else{const u=S.X-S.main9;r.vit=0;if(u<.30)Object.assign(Qr,{urx:.95,brx:.25,py:-.10,mgx:-.14,mgy:.42,mgz:-.42,mdx:.14,mdy:.42,mdz:-.42});else{r.h+=angleDiff(atan2(r.x-B.x,r.z-B.z),r.h)*min(1,d*14);Object.assign(Qr,{mgx:-.14,mgy:1.16,mgz:-.30,mdx:.14,mdy:1.16,mdz:-.30,urx:-.12,bouche:.3})
       if(u<.62){v1.set(r.x-.34*sin(r.h),r.floor+1.05,r.z-.34*cos(r.h));G.lerp(v1,min(1,d*13))}else{jeter(S,o,S.nb++);S.n++;S.main9=0;S.pris9=undefined}}}}
   else if(!S.brassee){ // il ouvre grand les bras et envoie tout le reste
    const R=S.reste9??=tas(p),pres=R.filter(q=>{lieu9(q);return hypot(v1.x-p.x,v1.z-p.z)<3.4});if(!R.length)S.brassee=-1;else{const c=S.milieu9??=pres.length?(()=>{let x=0,z=0;for(const q of pres){lieu9(q);x+=v1.x/pres.length;z+=v1.z/pres.length}return {x,z}})():{x:r.x,z:r.z}
     if(!S.bras9){const w=atan2(r.x-c.x,r.z-c.z);if(aller(r,c.x+.4*sin(w),c.z+.4*cos(w),4,d)||S.X-(S.pris9??=S.X)>1.7){r.vit=0;S.bras9=S.X}else Qr.urx=.12}
     else{const u=S.X-S.bras9;r.vit=0;if(u<.38)Object.assign(Qr,{urx:.9,brx:.2,py:-.12,mgx:-.46,mgy:.40,mgz:-.34,mdx:.46,mdy:.40,mdz:-.34});else{R.forEach((q,i)=>{lieu9(q);const L=hypot(v1.x-S.bro.x,v1.z-S.bro.z);saisir(q);jeter(S,q,S.nb++,i*.06,.5+.05*L)});foley(700,200,.3,.3);clameur(.8);S.brassee=S.X}}}}
   else if(S.X-S.brassee<.5)Object.assign(Qr,{mgx:-.34,mgy:1.5,mgz:-.1,mdx:.34,mdy:1.5,mdz:-.1,bouche:.6})
   else if(!S.vols.length){S.etat='saute';S.quand=S.X;S.surbro=false;S.role(p,[['panier',99]]);sauter(S,p,auBac(S),.62,.85,()=>{S.surbro=true;S.choc=1;S.quand=S.X;boum(88,.34,.32);foley(300,80,.2,.34);clameur(1);nuage(B,8,1.4,.3)})}}
  else if(S.etat==='saute'){r.vit=0;r.h+=angleDiff(atan2(r.x-B.x,r.z-B.z),r.h)*min(1,d*9);Object.assign(Qr,{mgx:-.2,mgy:.95,mgz:-.3,mdx:.2,mdy:.95,mdz:-.3,bouche:.5});if(S.surbro&&dep()>.75){S.etat='part';S.quand=S.X}}
  else{aller(r,B.x-1.15*cos(B.h)+.5*sin(B.h),B.z+1.15*sin(B.h)+.5*cos(B.h),2.6,d);const k=(X*.5)%3;if(k>1.2)Object.assign(Qr,{mdx:.42,mdy:1.36+.05*sin(X*12),mdz:-.12,bouche:.4})} // il salue la foule en trottinant
  bonds9(S,S.X);if(S.surbro){const o=auBac(S)();p.x=o.x;p.z=o.z;p.floor=o.y-.05*S.choc;p.h=o.h}
  const mains=(S.etat==='pose'?mix(.62,.42,ease(dep()/.3)):leve?.62:.42)/TAILLE;if(leve||S.etat==='pose')Object.assign(Qf,{fixe:1,mgx:-.40,mdx:.40,mgy:mains,mdy:mains,mgz:-.16,mdz:-.16,cgx:-.6,cdx:.6,cgy:-.3,cdy:-.3,cgz:.8,cdz:.8,urx:.16,trx:-.06});else Object.assign(Qf,{mgx:-.30,mgy:.66,mgz:.02,mdx:.30,mdy:.66,mdz:.02,cgx:-1,cdx:1,cgz:.2,cdz:.2,try:.4*sin(X*.9),bouche:S.choc>.3?.6:0})
  f.foulee=.40;r.foulee=.42;vivre(f,d,Qf);vivre(r,d,Qr)
 }
 function finBrouette(S){for(const o of [...S.charge||[],...S.butin||[],...S.reste9||[]])if(o.pris11){o.g.visible=true;o.g.removeFromParent()}}
 const finPorte=S=>{if(S.vantail){gate=0;swingGate()}}
 A9.panier={debut(S,p){E.oter(S,p);deposer(p);if(p.agonie?.tronc)p.agonie.tronc=p.agonie.tronc;auSol(p,'panier',.45);p.sonne=0},pas(S,p,x){p.mine9=x<1?'surpris':x%5.6<4?'furieux':'triste'}}
 // ---- Se tendre la main ---------------------------------------------------------------------------------------------------------------------------------------------------
 // g relève p : il pose ses armes, tend la main, tire ; puis ils se serrent la main et lèvent le bras ensemble.
 Object.assign(FL,{
  donne:apparat.outils.film([0,{w:0}],[.45,{a:[-.62,.06,-.22],b:[.10,-.10,-.88],c:{rx:-.40,bas:.16,tx:.18}}],[9,{}]),
  serre:apparat.outils.film([0,{w:.5}],[.35,{w:1,a:[-.60,.06,-.24],b:[.10,.34,-.84],c:{rx:-.06,tx:.08}}],[9,{}])})
 const monde=(p,i,v)=>p.hands[i].hand.getWorldPosition(v)
 const mainDans=(p,i,v,k)=>{const m=p.mise9,cle=i?'b':'a';if(!m)return;p.body.updateWorldMatrix(true,false);v2.copy(v);p.body.worldToLocal(v2);m[cle]=[mix(m[cle][0],v2.x,k),mix(m[cle][1],v2.y,k),mix(m[cle][2],v2.z,k)]}
 function debutMain(S){const g=S.g,p=S.p;S.etat='vient';S.vols=[];const h=p.h;S.pointe=V();S.bouge=0
  // Face à lui, à portée de main ; s'il est tombé contre un bord, on vient du côté libre.
  let o=null;for(const w of [0,.5,-.5,1,-1,1.6,-1.6,2.3,-2.3,PI]){const x=p.x-1.42*sin(h+w),z=p.z-1.42*cos(h+w);if(plat(x,z,level(p.x,p.z))){o={x,z,w};break}}o??={x:g.x,z:g.z,w:0};S.face9=h+o.w;S.role(p,[['couche',.9],['tete',99]]);but(S,g,o.x,o.z,S.face9+PI,2.2);S.role(g,[['va',6],['attend',99]])}
 function pasMain(S,X,d){
  const g=S.g,p=S.p,s=S.suites.get(g),dep=()=>S.X-S.quand,e=S.etat,M=S.pointe
  if(e==='vient'){if(s.i>0&&X>2.2){S.etat='tend';S.quand=S.X;deposer(g);S.role(g,[['donne',99]]);S.role(p,[['tendre9',99]])}}
  else if(e==='tend'){p.h+=angleDiff(S.face9,p.h)*min(1,d*5);monde(g,1,M);if(p.agonie){p.agonie.cotemain=1;const k=ease((dep()-.55)/.5);p.body.updateWorldMatrix(true,false);v1.set(.24,.80,-.5);p.body.localToWorld(v1);(p.agonie.vise??=V()).copy(v1).lerp(M,k)}if(dep()>1.9){S.etat='tire';S.quand=S.X;foley(420,160,.12,.14)}}
  else if(e==='tire'){const u=dep();monde(g,1,M);if(p.agonie?.vise)p.agonie.vise.copy(M);if(g.mise9){g.mise9.rx+=.34*ease(u/.4);g.mise9.pz=.10*ease(u/.4)}if(u>.42&&p.k==='agonie'){debout(p);S.role(p,[['serre',99]]);nuage(p,8);cheer(1.1);clameur(1.3);tribunes.ola.prete=0;tribunes.lancerOla?.()}if(u>.95){S.etat='serre';S.quand=S.X;S.role(g,[['serre',99]])}}
  else if(e==='serre'){const u=dep();for(const [q,o] of [[g,p],[p,g]]){face(q,angle(q,o),d,7)}M.set((g.x+p.x)/2,level(g.x,g.z)+1.12+.07*sin(u*11)*clamp(2.2-u),(g.z+p.z)/2);const k=ease(u/.4);mainDans(g,1,M,k);mainDans(p,1,M,k);S.une('poigne',0,()=>{foley(700,260,.08,.2);fight.clink?.(.4,'plaque')});if(u>2.7){S.etat='leve';S.quand=S.X;S.cap9=S.face()
     // Côte à côte, face à l'œil : chacun d'un côté selon où il est déjà.
     const c=cos(S.cap9),n=sin(S.cap9),mx=(g.x+p.x)/2,mz=(g.z+p.z)/2,s9=(g.x-p.x)*c-(g.z-p.z)*n>0?1:-1;S.ordre=s9;but(S,g,mx+s9*.80*c,mz-s9*.80*n,S.cap9,1.7);but(S,p,mx-s9*.80*c,mz+s9*.80*n,S.cap9,1.7);S.role(g,[['va',1.6],['bras9',3.8],['repos',99]]);S.role(p,[['va',1.6],['bras9',3.8],['reverence',3],['repos',99]])}}
  else if(e==='leve'){const u=dep()-1.0;if(u>0&&u<4.2){const k=ease(u/.5)*(1-ease((u-3.6)/.5));M.set((g.x+p.x)/2,level(g.x,g.z)+2.06+.05*sin(u*8),(g.z+p.z)/2);const s9=S.ordre,ig=s9>0?0:1;for(const [q,i] of [[g,ig],[p,1-ig]])if(q.mise9)mainDans(q,i,M,k);S.une('haut',S.quand+1.5,()=>{cheer(1.3);clameur(1.5);fumees.fleurs?.(M.x,M.z,{n:46,duree:1.4});tribunes.ola.prete=0;tribunes.lancerOla?.()})}}
 }
 Object.assign(A9,{
  donne:{libre:1,pas(S,p,x){jouer(p,FL.donne,x);p.mine9='sourire'}},serre:{libre:1,pas(S,p,x){jouer(p,FL.serre,x);p.mine9=x>.8?'rire':'sourire'}},
  tendre9:{debut(S,p,A){deposer(p);E.oter(S,p);auSol(p,'tend',.6);p.sonne=0},pas(S,p,x){p.mine9=x<.7?'surpris':'sourire'}},
  bras9:{pas(S,p,x){const m=jouer(p,FL.repos,.6);m.rx=.08;m.tx=.14;m.ty=0;m.rz=0;p.mine9='rire'}}})
 // ---- À plusieurs --------------------------------------------------------------------------------------------------------------------------------------------------------------
 // Les compagnons d'armes se regroupent autour du vainqueur, croisent leurs fers au-dessus de lui, puis se tapent dans le dos.
 function debutBande(S){const g=S.g,h=S.cap+PI,c=cos(h),n=sin(h);S.role(g,[['va',4],['repos',1.4],['brandir',5.4],['tape',4],['danse',6],['repos',99]]);const o=place(g,angle(g,S.p)+PI,.9);but(S,g,o.x,o.z,h);S.C.amis.forEach((q,i)=>{const s=i?-1:1;but(S,q,o.x+s*1.12*c+.22*n,o.z-s*1.12*n+.22*c,h,3.1);S.role(q,[['va',5],['croise9',max(5.4,0)],[i?'danse':'tape',4],['danse',6],['repos',99]]);q.h11=s});if(S.p.k==='fall'||S.p.k==='agonie')E.vaincu(S,'moue')}
 A9.croise9={pas(S,p,x,d,A,une){const m=jouer(p,FL.brandir,x),s=p.h11||1;m.b=[mix(.30,.30-.18*s,1),1.10,-.34];if(p.point)p.point=[s*.55,1.12];p.floor=level(p.x,p.z)+[1.2,1.9,4.2].reduce((q,t0)=>{const u=(x-t0)/.46;return q+(u>0&&u<1?.32*4*u*(1-u):0)},0);une('clac',.55,()=>{fight.clink?.(1,'arme');foley(1500,500,.08,.2)});p.mine9='rire'},fin:p=>{p.floor=level(p.x,p.z)}}
 // ---- Les scènes -----------------------------------------------------------------------------------------------------------------------------------------------------------------
 // La troupe : le vaincu, les valets et leur charge dans la même image, dès qu'ils sont assez près ; en attendant, la place où ils vont s'arrêter.
 // Pendant qu'il ramasse, le second court partout : l'image ne le suit pas.
 const charge=S=>[...Va.L.filter((v,i)=>v.g.visible&&!(i&&S.bro&&/^(pose|ramasse|saute)$/.test(S.etat))),Va.L[0].g.visible&&(S.bro||S.civ)].filter(Boolean),troupe=(o={})=>(S,u)=>{const p=S.lui||S.p,L=[[p]];if(S.etat==='vient')for(const o of [S.arr,S.arr2])L.push([{...o,floor:level(o.x,o.z),os:1}]);else for(const v of charge(S))if(hypot(v.x-p.x,v.z-p.z)<4.2)L.push([v]);if(p!==S.g&&present9(S.g)&&hypot(S.g.x-p.x,S.g.z-p.z)<5.2)L.push([S.g]);return {L,fin:hypot(p.x,p.z)>16.4,az:(S.capv??S.cap)+mix(o.a0??-.2,o.a1??.25,u),D:mix(o.D??5,o.D1??4.6,u),y:o.y??1.7,vise:o.vise??.72,f:40}}
 // Adieu : le vainqueur devant, eux qui s'en vont au loin. Suivre : on les accompagne vers la porte.
 const adieu=(o={})=>(S,u)=>{const g=S.g,p=S.lui||S.p,h=atan2(g.x-p.x,g.z-p.z);return {L:[[g]],fond:p===g?[]:[p,...charge(S)],az:h+mix(.42,.18,u),D:mix(4.4,3.9,u),y:1.5,vise:1.1,f:40}}
 const suit=(o={})=>(S,u)=>{const p=S.lui||S.p,g=porte(21),h=atan2(g.x-p.x,g.z-p.z);if(S.suivi!==S.plan){S.suivi=S.plan;S.cote9=angleDiff(S.azcam??S.capv??S.cap,h)<0?-1:1}return {L:[[p],...charge(S).filter(v=>hypot(v.x-p.x,v.z-p.z)<4.2).map(v=>[v])],fin:hypot(p.x,p.z)>16.4,az:h+S.cote9*mix(o.a0??1.3,o.a1??.95,u),D:mix(o.D??4.8,o.D1??4.2,u),y:o.y??1.3,vise:o.vise??.8,f:o.f??40}},porte9=C=>valets.pret&&C.p.root.visible&&!C.debout
 Object.assign(E.scenes,{
  grace:{pour:'v',titre:'Tu lui as laissé la vie',quand:C=>C.epargne&&C.bras&&C.mains&&!C.tronc&&!C.morceaux?12:0,debut:debutMain,pas:pasMain,
   plans:[[5.4,Vu.large({D:5.6,D1:4.8,y:1.5,y1:1.3})],[5.2,Vu.large({D:4.6,D1:4.2,y:1.25,y1:1.2,a0:.5,a1:.1})],[6,Vu.large({D:5.4,D1:4.8,y:.9,y1:.8,a0:-.2,a1:.2,vise:1.2,k:.5})],[6,Vu.haut()],[5.5,Vu.dos()],[6,Vu.large()]],boucle:3},
  loyal:{pour:'v',titre:'Beau combat',quand:C=>!C.melee&&!C.debout&&C.bras&&C.mains&&!C.tronc&&!C.morceaux&&!C.epargne?.7:0,debut:debutMain,pas:pasMain,
   plans:[[5.4,Vu.large({D:5.6,D1:4.8,y:1.5,y1:1.3})],[5.2,Vu.large({D:4.6,D1:4.2,y:1.25,y1:1.2,a0:.5,a1:.1})],[6,Vu.large({D:5.4,D1:4.8,y:.9,y1:.8,a0:-.2,a1:.2,vise:1.2,k:.5})],[6,Vu.haut()],[5.5,Vu.dos()],[6,Vu.large()]],boucle:3},
  bande:{pour:'v',titre:'La bande a gagné',quand:C=>C.amis.length?12:0,debut:debutBande,plans:[[6.2,Vu.large({D:6.4,D1:5.6,k:.1})],[5.6,Vu.heros({tous:1,fixe:1,D:4.8,D1:4.3,a0:.4,a1:-.2})],[5.5,Vu.dos({D:5.2,D1:4.8})],[5.5,Vu.bas()],[6.5,Vu.haut()],[6,Vu.heros({tous:1,fixe:1,D:5,D1:4.6})]],boucle:4},
  civiere:{pour:'v',titre:'Bon vent !',quand:C=>porte9(C)&&!C.tronc&&!C.p.sanstete11?C.morceaux?1.4:1.2:0,debut(S){ecarter9(S);S.role(S.g,[['va',4],['leve',3.6],['repos',7.4],['danse',6],['repos',99]]);S.role(S.p,[['couche',99]]);debutCiviere(S)},pas:pasCiviere,fin:finPorte,
   plans:[[6.2,troupe()],[5.6,suit({D:5,D1:4.6,y:1.35})],[5.5,adieu()],[5.5,Vu.heros({fixe:1})],[6,Vu.haut({k:.1})],[6,Vu.dos()]],boucle:3},
  brouette:{pour:'v',titre:'On ramasse les morceaux',quand:C=>porte9(C)&&(C.morceaux||C.tronc)?14:0,debut(S){ecarter9(S);S.role(S.g,[['va',4],['leve',3.6],['repos',7.4],['danse',6],['repos',99]]);S.role(S.p,[['couche',99]]);debutBrouette(S)},pas:pasBrouette,fin(S){finPorte(S);finBrouette(S)},
   plans:[[7.4,troupe()],[5.4,suit({D:5.2,D1:4.8,y:1.5,vise:.7})],[5.6,adieu()],[5.5,Vu.heros({fixe:1})],[6,Vu.haut({k:.1})],[6,Vu.dos()]],boucle:3},
  // ---- Défaites ----
  main:{pour:'d',titre:'Une main tendue',quand:C=>!C.melee&&!C.debout&&C.bras&&C.mains&&!C.tronc&&!C.morceaux?1:0,debut:debutMain,pas:pasMain,
   plans:[[5.4,Vu.large({D:5.6,D1:4.8,y:1.5,y1:1.3,k:.6})],[5.2,Vu.large({D:4.6,D1:4.2,y:1.25,y1:1.2,a0:.5,a1:.1,k:.6})],[6,Vu.large({D:5.4,D1:4.8,y:.9,y1:.8,a0:-.2,a1:.2,vise:1.2,k:.5})],[6,Vu.haut()],[5.5,Vu.heros({de:S=>S.p})],[6,Vu.large()]],boucle:3},
  porte:{pour:'d',titre:'Aux bons soins des valets',quand:C=>porte9(C)&&!C.tronc&&!C.p.sanstete11?1:0,debut(S){ecarter9(S);S.role(S.g,[['va',4],['quatre',10.8],['repos',99]]);S.role(S.p,[['couche',99]]);debutCiviere(S)},pas:pasCiviere,fin:finPorte,
   plans:[[6.2,troupe()],[5.8,suit({D:5,D1:4.4,y:1.35})],[5.4,suit({a0:2.2,a1:1.8,D:4.6,D1:4.2,y:1.4})],[5.5,Vu.heros()],[6,Vu.haut({k:.1})],[6,Vu.dos()]],boucle:3},
  morceaux:{pour:'d',titre:'En pièces détachées',quand:C=>porte9(C)&&(C.morceaux||C.tronc)?14:0,debut(S){ecarter9(S);S.role(S.g,[['va',4],['leve',3.6],['danse',6],['repos',99]]);S.role(S.p,[['couche',99]]);debutBrouette(S)},pas:pasBrouette,fin(S){finPorte(S);finBrouette(S)},
   plans:[[7.4,troupe()],[5.6,suit({D:5.2,D1:4.8,y:1.5,vise:.7})],[5.4,suit({a0:2.2,a1:1.8,D:4.8,D1:4.4,y:1.4,vise:.7})],[5.5,Vu.heros()],[6,Vu.haut({k:.1})],[6,Vu.dos()]],boucle:3},
  leurbande:{pour:'d',titre:'Trop nombreux…',quand:C=>C.amis.length?8:0,debut(S){debutBande(S)},plans:[[6,Vu.bas({a0:-.6,a1:0})],[6,Vu.large({k:.4,D:6.8,D1:6})],[5.5,Vu.heros({tous:1,fixe:1,D:4.8,D1:4.3})],[5.5,Vu.bas({a0:.5,a1:.1})],[6.5,Vu.haut()],[6,Vu.dos({D:5.2,D1:4.8})]],boucle:4}
 })
 // L'œil regarde la scène de côté : les valets entrent par un bord de l'image, le vaincu est au milieu, le vainqueur leur laisse la place et se tient derrière lui.
 function ecarter9(S){
  const p=S.p,g=porte(21),h=atan2(g.x-p.x,g.z-p.z),libre=k=>{let n=0;for(const e of [2.5,4.5]){const x=p.x+e*sin(k),z=p.z+e*cos(k);n+=hypot(x,z)>18?2:level(x,z)-level(p.x,p.z)>.1?1:0}return n},[k]=[h+PI/2,h-PI/2].sort((u,v)=>libre(u)-libre(v)||abs(angleDiff(u,S.cap))-abs(angleDiff(v,S.cap))),e=angleDiff(h+PI,k+PI)>0?1:-1;S.capv=k
  let o=null;for(const w of [.5,.85,.15,1.25,-.25,1.7]){const x=p.x+sin(k+PI+e*w)*2.1,z=p.z+cos(k+PI+e*w)*2.1;if(plat(x,z,level(p.x,p.z))){o={x,z};break}}o??=S.g;but(S,S.g,o.x,o.z,null,2.4)}
}
//@@ acharne.js
'use strict'
// L'acharnement. Le rival est K.-O. : la victoire est jugée, notée et payée une seule fois, tout de suite. Mais la main reste au joueur : il peut frapper encore,
// sauter, tourner autour. Le corps tressaute, l'armure vole, une lame tranche là où elle tombe : bras, jambes, tête, puis le buste en deux ; le marteau aplatit ;
// le pied et le poing secouent, sans jamais rien couper. Tout reste jouet : coupes nettes, morceaux ronds que l'on pousse (debris.js), aucune entraille.
// « Sang et membres » coupé : ni sang ni coupure, seulement l'armure, la poussière, des étoiles et des plumes.
// Un bandeau le dit, avec « Terminer » ; sans coup pendant six secondes, la fin vient d'elle-même. Jamais tant que l'on frappe.
// Ni récompense ni pénalité : aucun signal de coup ne part d'ici. Pas en leçon, pas à deux joueurs, pas au gala ; à plusieurs, pour le dernier tombé.
const acharne={on:true,actif:false,p:null,n:0,vide:0,attente:6,debut:5,t:0,z:{},tete:null,voile:0}
{
 const A=acharne,{repere,ici,vers,tourne,duCorps,etatDe,cote9:cote11}=empoigne.outils,P=agonie.poses,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),alea=(a,b)=>a+(b-a)*Math.random(),dom=typeof document.createElement==='function'&&!!document.body
 lourds10.tete11=[3.4,.7] // une tête roule longtemps
 const peut=p=>A.on&&!R.software&&bot&&!wire&&p!==a&&a.hp>0&&!a.hors&&!roam?.active&&!(typeof school!=='undefined'&&school)&&!(typeof gala==='object'&&gala.playing)&&!agonie.epargne
 // ---- Entrer, sortir --------------------------------------------------------------------------------------------------------------------------
 // game.js demande au moment du K.-O. : si l'on prend la suite, la manche ne se ferme pas.
 fight.acheve=p=>{if(!peut(p))return false;Object.assign(A,{actif:true,p,n:0,vide:0,t:0,z:{},voile:0,vise:null,dit:0,nus:new Map(),coup:-1});A.S={y:0,vy:0,r:0,vr:0,f:0,ph:Math.random()*9,vx:0,vz:0,vh:0,plat:0,ecrase:0,ve:0};if(melee.actif)melee.cibler(p);bandeau();return true}
 fight.gisant=p=>A.actif&&p===A.p
 const couche=p=>p.k==='agonie'&&p.agonie?.phase==='acharne'
 function finir(){if(!A.actif)return;A.actif=false;A.vise=null;bandeau();closing=max(closing,1e-4)} // l'horloge de la manche fait le reste : résultat, puis épilogue
 A.finir=finir
 // Fini sans fermer la manche : nouveau duel, ville, menu.
 function oublier(){A.actif=false;A.p=null;A.S=null;A.voile=0;bandeau()}
 // ---- Le corps, en morceaux nommés ----------------------------------------------------------------------------------------------------------------
 // Chaque partie est un segment dans le monde, lu sur la pose affichée. perdu : il n'y a plus rien là.
 const L9=['tete','torse','brasG','brasD','jambeG','jambeD'],segs=Object.fromEntries(L9.map(z=>[z,{z,a:V(),b:V(),r:.2}]))
 const parti=z=>z==='tete'?!!A.p.sanstete11:z.startsWith('jambe')&&A.p.tronc10||A.p.corps?.perdu.has(z)
 function relever(){
  const p=A.p,o=etatDe(p).vu,S=segs;duCorps(S.tete.a,o,0,.86,0);duCorps(S.tete.b,o,0,1.0,0);S.tete.r=.44;duCorps(S.torse.a,o,0,p.tronc10?.28:.0,0);duCorps(S.torse.b,o,0,.52,0);S.torse.r=.34
  for(const i of [0,1]){const s=cote11(i),b=S[i?'brasD':'brasG'],j=S[i?'jambeD':'jambeG'];duCorps(b.a,o,s*.46,.45,0);b.b.copy(o.M[i]);b.r=.17;duCorps(j.a,o,s*.222,-.06,0);j.b.copy(o.P[i]);j.r=.19}
  return Object.values(S).filter(s=>!parti(s.z))
 }
 const proche=(s,x,z,v)=>{const ax=s.b.x-s.a.x,az=s.b.z-s.a.z,k=clamp(((x-s.a.x)*ax+(z-s.a.z)*az)/(ax*ax+az*az||1));v.copy(s.a).lerp(s.b,k);return hypot(v.x-x,v.z-z)-s.r}
 // La partie que l'on vise : la plus proche de l'endroit où tombera le coup, devant soi, du côté où pousse le pouce. Le buste passe après les membres.
 function viser(k){
  const c=controls(),h=c.strength>.35?c.dir:a.h,l=k==='kick'?.8:1.15,x=a.x-l*sin(h),z=a.z-l*cos(h);let m=9,o=null
  for(const s of relever()){let e=proche(s,x,z,v1)+.12*proche(s,a.x,a.z,v2);if(s.z==='torse')e+=.34;if(s.z==='tete')e+=.05;if(e<m){m=e;o={z:s.z,P:v1.clone()};o.P.y=v1.y}}
  return o
 }
 // ---- Couché : une pose à nous, qui rebondit, roule et s'aplatit --------------------------------------------------------------------------------------
 // S : y et vy le rebond, r et vr le roulis, f le fouet des membres, vx vz vh la glissade, ecrase le choc de la masse, plat ce qu'il en reste.
 P.gisant=(p,o,G9,d)=>{const S=G9.ach||A.S;(G9.ventre?P.ventre:P.dos)(p,o,G9,d||.016);if(!S)return
  const h=p.h,x=S.ph,bas=S.plat*.10;o.b.y+=S.y-bas*.4;if(abs(S.r)>.001){q1.setFromAxisAngle(v3.set(sin(h),0,cos(h)),S.r);o.q.premultiply(q1);o.k.premultiply(q1)}
  for(const i of [0,1]){const s=cote11(i),f=S.f;o.M[i].y+=S.y+f*abs(sin(x*1.1+i*1.9))*.55;ici(v1,s*.12*f*sin(x*1.7),0,-.22*f*abs(sin(x+i)));ici(v2,0,0,0);o.M[i].add(v1.sub(v2));o.P[i].y+=S.y*.8+f*abs(sin(x*1.3+i*2.3))*.38}}
 const etat0=()=>({phase:'acharne',quoi:'acharne',pose:'gisant',i:0,passe:.3,ne:t,t:0,res:0,graine:Math.random()*9,peur:0,patience:0,phi:0,cap:0,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0,L:[],bloc:0,pares:0,pareA:-9})
 function etendre(){ // la chute est finie : le corps est à nous
  const p=A.p,G9=p.agonie;if(couche(p))return true
  if(p.k==='fall'){if(p.u<.56||p.air||p.alt>.02)return false;p.agonie=etat0();p.agonie.ach=A.S;Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,vy:0,done:true,whoosh:true,wobble:0,wobbleSpeed:0,sol:null,air:null});return true}
  if(p.k==='agonie'&&G9){if(G9.phase==='mort'&&G9.t>.5||G9.phase!=='mort'&&G9.phase!=='tronc'&&G9.phase!=='vit'){G9.ventre=G9.pose==='ventre';G9.pose='gisant';G9.i=(G9.i||0)+1;G9.passe=.25;G9.phase='acharne';G9.ach=A.S;return true}return G9.phase==='tronc'&&G9.pose!=='glisse'?(G9.ventre=true,G9.pose='gisant',G9.i++,G9.passe=.3,G9.phase='acharne',G9.ach=A.S,true):false}
  return false
 }
 function bouger(d){
  const p=A.p,S=A.S;S.ph+=d*21*(.3+S.f);S.f*=Math.exp(-d*4.2);S.vy-=17*d;S.y+=S.vy*d;if(S.y<0){S.y=0;if(S.vy<-1.5){poussiere11(p.x+.4*sin(p.h),p.z+.4*cos(p.h),{n:7,v:1.6,taille:.3,force:.5,haut:.5,rayon:.4});foley(300,80,.12,.18);S.vy*=-.33;S.f=max(S.f,.25)}else S.vy=0}
  S.vr+=(-S.r*70-S.vr*8)*d;S.r+=S.vr*d;S.ve+=((S.plat-S.ecrase)*190-S.ve*13)*d;S.ecrase+=S.ve*d;p.body.scale.set(1+.20*S.ecrase,1+.05*S.ecrase,1-.44*S.ecrase)
  const l=hypot(S.vx,S.vz);if(l>.05){const x=p.x+S.vx*d,z=p.z+S.vz*d;if(hypot(x,z)<radius-1&&abs(level(x+.7*sin(p.h),z+.7*cos(p.h))-p.floor)<.12&&abs(level(x-.5*sin(p.h),z-.5*cos(p.h))-p.floor)<.12){p.x=x;p.z=z}else S.vx=S.vz=0;const f=Math.exp(-d*4.6);S.vx*=f;S.vz*=f;if((S.tr=(S.tr||0)+l*d)>.3){S.tr=0;poussiere11(p.x,p.z,{n:2,v:.8,taille:.3,force:.4,haut:.3})}}
  p.h+=S.vh*d;S.vh*=Math.exp(-d*5)
 }
 const poussiere11=(x,z,o)=>fumees.poussiere?.(x,level(x,z),z,o)
 // ---- Frapper ---------------------------------------------------------------------------------------------------------------------------------------------
 const voisines={tete:['torse'],torse:['brasG','brasD'],brasG:['torse'],brasD:['torse'],jambeG:['jambeD','torse'],jambeD:['jambeG','torse']}
 const milieu=(z,v)=>{relever();const s=segs[z];return v.copy(s.a).lerp(s.b,z.startsWith('bras')?.6:.5)}
 function frapper(kind,h=a.dir){
  const p=A.p;if(!couche(p)||A.coup===a.act&&kind!=='onde')return false;A.coup=a.act
  const o=A.vise&&!parti(A.vise.z)?A.vise:viser(kind)||{z:'torse',P:milieu('torse',v1).clone()},S=A.S,c=p.corps,arme=kind==='hit'?(a.armed?a.weapon:'hands'):kind,lame=kind==='hit'&&a.armed&&(blades.has(arme)||arme==='spear'),masse=arme==='hammer'||kind==='slam'||kind==='onde',G9=a.k==='hit'&&a.geste
  let z=o.z;const X=o.P,fort=masse?1.6:kind==='kick'?1.05:kind==='rush'?1.3:kind==='barrel'?1.4:arme==='hands'?.62:arme==='axe'?1.2:.9,info={q:a,kind:'acharne',h,weapon:arme,geste:G9||null,cote:a.cote||1};A.n++;A.vide=0
  // Le corps répond : il saute, les membres fouettent, il roule du côté du coup ; le pied le fait glisser et tourner.
  const lat=(X.x-p.x)*cos(p.h)-(X.z-p.z)*sin(p.h),lon=-(X.x-p.x)*sin(p.h)-(X.z-p.z)*cos(p.h);S.vy=max(S.vy,1.5+1.15*fort);S.f=min(1.2,S.f+.45*fort);S.vr+=clamp(-lat*3-sin(h-p.h)*1.4,-4,4)*fort
  const pousse=kind==='kick'?3.1:kind==='rush'?3.8:kind==='barrel'?2.6:masse?.5:.7;S.vx-=sin(h)*pousse;S.vz-=cos(h)*pousse;S.vh+=clamp(lon*cos(h-p.h+PI/2)*1.5,-3.4,3.4)*(kind==='kick'||kind==='rush'?1:.35)
  const k=A.z[z]=(A.z[z]||0)+1,fer=c&&c.fer[z]>0
  if(masse){S.ve+=7.5;S.plat=min(.62,S.plat+.13)}
  // Ce qui saute, ce qui se coupe.
  let fait='';const tombe=q=>{if(c&&c.fer[q]>0){c.fer[q]=0;signal('bare',{p,z:q,...info,kind:'sol'});fait='fer'}}
  if(fer){if(masse||lame||k>1||kind==='rush'||kind==='barrel')tombe(z);else cabosser(p,z,X,arme==='hands'?'hands':arme,{force:1,h});if(masse)for(const q of voisines[z])if(!parti(q)&&Math.random()<.75)tombe(q)}
  else if(lame&&gore)fait=trancher(z,k,h,info,arme)
  else if(z==='tete'&&!parti('tete')){marquer(p,'choc',a.cote||1,1);if(k%2===0)sauterDent(p)}
  else if(typeof marquerCorps==='function'&&z!=='tete')marquerCorps(p,z,'choc')
  effets(X,h,kind,arme,{lame,masse,fait,fort,z});reagir();A.vise=null;return true
 }
 A.frapper=frapper
 // Les conseils du combat n'ont plus lieu d'être : seuls le « K.-O. » et le héraut parlent encore.
 {const s0=say;say=(...x)=>{if(!A.actif||A.parle||!A.t)s0(...x)}}const dire=(...x)=>{A.parle=1;try{say(...x)}finally{A.parle=0}}
 // Une lame, sur la peau nue : le membre part au premier coup ; la tête aussi ; le buste au troisième, et seulement s'il manque déjà deux morceaux. La lance, plus fine, demande un coup de plus.
 function trancher(z,k,h,info,arme){
  const p=A.p,c=p.corps,m=(A.nus.get(z)||0)+1,faut=arme==='spear'?2:1;A.nus.set(z,m)
  if(z==='torse'){const manque=c.perdu.size+(p.sanstete11?1:0);if(m>=3&&manque>1&&!p.tronc10&&tronc10.fendre){fendre11(h);return 'buste'}c.coups.torse=min(2,c.coups.torse+1);signal('cut',{p,z,n:c.coups.torse,...info,kind:'sol'});return 'plaie'}
  if(m<faut){signal('cut',{p,z,n:1,...info,kind:'sol'});return 'plaie'}
  if(z==='tete'){decapiter(h);return 'tete'}
  c.perdu.add(z);if(z==='jambeG')c.jambe=-1;if(z==='jambeD')c.jambe=1;if(z==='brasG'&&hasShield(p)){p.ecu=false;signal('shield',{p,...info})}if(z==='brasD'&&p.armed)fight.unhand?.(p,h,2.4)
  signal('lost',{p,z,...info});const o=[...heap].reverse().find(x=>x.kind==='membre'&&x.owner===p&&!x.vu11);if(o){o.vu11=true;const M=milieu(z,v2);o.g.position.set(M.x,max(o.g.position.y,p.floor+.4),M.z);o.v.set(-sin(h)*1.5+alea(-.9,.9),alea(3.2,4.3),-cos(h)*1.5+alea(-.9,.9))}return 'membre'
 }
 // ---- La tête ---------------------------------------------------------------------------------------------------------------------------------------------------
 // Elle quitte le corps avec ses cheveux, sa barbe et sa mine : un objet comme un autre, qui roule. Le vrai cou garde une coupe nette, elle aussi.
 let boule=null;const cous=new Map()
 function cou(p){const peau=p.skinMat.color.getHex();let o=cous.get(peau);if(!o)cous.set(peau,o={disque:saignee.coupe(.165,peau,{cle:'cou'+peau,n:30,faisceaux:6,os:[[0,.05,.30]]}),tube:new T.CylinderGeometry(.165,.18,.17,26,1,true)});return o}
 function decapiter(h){
  const p=A.p;if(p.sanstete11)return;teteNue(p,true);boule??=new T.IcosahedronGeometry(.43,2);p.root.updateMatrixWorld(true);const G9=new T.Group(),n=new T.Group(),f=new T.Mesh(boule,saignee.matiereCoupe),c=cou(p),x=V();f.visible=false;G9.add(f,n);world.add(G9)
  const y0=p.face.position.y;x.set(0,y0,0);p.body.localToWorld(x);G9.position.copy(x);p.body.getWorldQuaternion(G9.quaternion);n.position.y=-y0
  const morceau=(par,y,sens)=>{const g=new T.Group(),d9=new T.Mesh(c.disque,saignee.matiereCoupe),tb=new T.Mesh(c.tube,p.skinMat);g.position.y=y;if(sens<0)g.rotation.x=PI;d9.position.y=.005;tb.position.y=-.083;tb.castShadow=d9.castShadow=true;g.add(d9,tb);par.add(g);return g}
  p.sanstete11={G9,n,L:[morceau(n,y0-.46,-1),morceau(p.body,.60,1)],parents:[p.head.parent,p.face.parent]};n.add(p.head,p.face);n.updateMatrixWorld(true)
  const s=Math.random()<.5?-1:1,w=p.h+PI,o=toss(G9,[.43,.43,.43],G9.position.clone(),G9.quaternion.clone(),[sin(p.h)*1.7-sin(h)*1.1+s*cos(p.h)*.8,4.3,cos(p.h)*1.7-cos(h)*1.1-s*sin(p.h)*.8],{owner:p,kind:'membre',spin:9,quoi:'tete11'});A.tete=o;o.vu11=true
  saignee.ouvrir({p,noeud:p.sanstete11.L[1],y:.03,quoi:'tronc',leve:.7,force:1.2,dehors:[0,.12],fixe:true});saignee.ouvrir({p,o,noeud:p.sanstete11.L[0],y:.03,quoi:'bout',leve:.1,force:.6});p.sonne=t+4
 }
 function recoller(p){const S=p.sanstete11;if(!S)return;S.parents[0].add(p.head);S.parents[1].add(p.face);for(const g of S.L)g.removeFromParent();S.G9.removeFromParent();const i=heap.findIndex(o=>o.g===S.G9);if(i>=0)heap.splice(i,1);p.sanstete11=null;if(A.tete?.g===S.G9)A.tete=null}
 A.recoller=recoller;A.decapiter=decapiter
 // ---- Le buste en deux : les mêmes moitiés que le coup de grâce debout (tronc.js), séparées au sol --------------------------------------------------------------
 function fendre11(h){
  const p=A.p,s=a.cote||1,{G9,cb,ch,haut9}=tronc10.fendre(p,h,s,true);if(p.agonie)p.agonie.tronc=true
  const o=toss(G9,[.4,.45,.3],G9.position.clone(),G9.quaternion.clone(),[-sin(p.h)*1.5-sin(h)*.5,2.6,-cos(p.h)*1.5-cos(h)*.5],{owner:p,kind:'membre',spin:1.2,quoi:'bas'});o.droit10=haut9.clone();o.vu11=true;A.S.vx+=sin(p.h)*2.1;A.S.vz+=cos(p.h)*2.1
  for(let i=0;i<2;i++)saignee.ouvrir({p,o,noeud:cb,y:.03,quoi:'tronc',leve:.7,force:1.1,dehors:[alea(-.3,.3),alea(-.3,.3)],fixe:true});saignee.ouvrir({p,noeud:ch,y:.03,quoi:'bout',leve:.05,force:1})
 }
 // ---- Ce que l'on voit, ce que l'on entend ------------------------------------------------------------------------------------------------------------------------
 const plumes=(X,n)=>{const g=apparat.outils.grains;for(let i=0;i<n;i++){const w=alea(0,tau),v=alea(.4,1.6);g.jette(3,X.x,X.y+alea(0,.3),X.z,sin(w)*v,alea(1.2,2.8),cos(w)*v,alea(.05,.10),alea(1.4,2.6),[0xffffff,0xf4ead2,0xe9dcc4][i%3])}}
 function effets(X,h,kind,arme,{lame,masse,fait,fort,z}){
  const y=max(X.y,A.p.floor+.25),coupe9=fait==='membre'||fait==='tete'||fait==='buste';hitStop=max(hitStop,coupe9?.085:masse?.07:.035);jolt?.(h,coupe9||masse?1.1:.55)
  if(lame&&gore&&fait!=='fer'){saignee.gicler(X.x,y,X.z,h,{n:coupe9?22:12,v:coupe9?3.6:2.6,ouvert:2.2,haut:coupe9?3:2.2,taille:.034});saignee.tache?.(X.x,X.z,coupe9?.6:.34,{genre:3,h:alea(0,tau),etire:1.1,vie:90})}
  if(fait==='fer'||arme!=='hands'&&kind==='hit')fumees.etincelles?.(X.x,y+.1,X.z,h+PI,{n:fait==='fer'?14:6,v:3.4,taille:.018,ouvert:3})
  poussiere11(X.x,X.z,{n:Math.round(6+7*fort),v:1.5+1.3*fort,taille:.26+.14*fort,force:.55,haut:.6,rayon:.25});if(masse){fumees.onde?.(X.x,A.p.floor,X.z,2.6,.8);boum11(56,.5)}
  if(!lame||!gore||coupe9)starBurst(X.x,y+.2,X.z,coupe9?6:5,2.8);if(!gore&&(A.n%2||z==='tete'))plumes(X,7)
  if(!fight.knock?.(A.p,a,kind==='onde'||kind==='slam'?'slam':kind,null)){tone(155,43,.2,'triangle',.18);foley(970,190,.16,.34)}if(coupe9){foley(2600,300,.2,.26);foley(900,110,.16,.26)}if(kind==='kick'||arme==='hands')tone(120,60,.14,'triangle',.16)
 }
 const boum11=(f,v)=>{tone(f,f*.45,.5,'triangle',v);foley(260,60,.5,v)}
 // Le public suit : il scande, puis certains se cachent les yeux ; le héraut finit par soupirer.
 const mots=[[3,'La victoire est déjà à toi !'],[6,'Il a compris.'],[9,'Le héraut soupire…'],[12,'Je crois qu’il a VRAIMENT compris.'],[16,'Un enfant demande quand ça finit.'],[20,'Même les corbeaux regardent ailleurs.'],[26,'Le sable porte plainte.'],[34,'On va manquer de brouettes.'],[45,'Le héraut est parti dîner.']]
 function reagir(){
  const n=A.n;tribunes.joie[0]=min(1.5,tribunes.joie[0]+(n<7?.5:.16));cheer(n<7?.75:.35);if(n===2){tribunes.ola.prete=0;tribunes.lancerOla?.()}Object.assign(cohue.saut,{t,f:n<5?.5:.8,h:atan2(A.p.x,A.p.z),k:0});A.voile=clamp((n-4)/7)*.8
  const m=mots.find(x=>x[0]===n);if(m){A.dit=t+.55;A.mot=m[1]}bandeau()
 }
 // ---- L'horloge ------------------------------------------------------------------------------------------------------------------------------------------------------------
 listeners.push((name,e)=>{
  if(name==='mend'){recoller(e.p);e.p.body.scale.set(1,1,1);return}
  if(name==='round'||name==='town'){for(const p of fighters){recoller(p);p.body.scale.set(1,1,1)}oublier();return}
  if(name==='gore'&&!e.on){for(const p of fighters)recoller(p);return}
  if(A.tete)A.tete.life=1e9 // les vieux débris s'effacent, pas elle
  if(name==='act'&&A.actif&&e.p===a&&couche(A.p)){
   if(!['hit','kick','rush'].includes(e.k))return;const o=A.vise=viser(e.k);if(!o)return;const L=hypot(o.P.x-a.x,o.P.z-a.z);if(L<3.4){a.dir=atan2(a.x-o.P.x,a.z-o.P.z);if(e.k==='kick')a.tir10={vers10:a.dir,frappe10:''}}return}
  if(name!=='tick')return
  if(!A.actif){if(A.p?.agonie?.phase==='acharne'&&A.S&&!roam.active)bouger(e.d);return}
  const p=A.p,d=e.d;A.t+=d;if(A.t>.1)juger();apparat.outils.grains.vit(d);if(!p||p.hp>0||p.absent){finir();return}
  p.pose9=0;a.tenue=1;a.rushReady=min(a.rushReady,t);if(typeof recul==='object')a.jambes=recul.reserve;for(const q of fighters)if(q!==a&&q!==p&&!q.hors){q.wait=9;q.guarding=false;q.mine9='rire'}
  if(typeof hintIn==='number'&&hintIn>0)hintIn=max(hintIn,.5);if(A.dit&&t>A.dit){A.dit=0;dire(A.mot,2.2);if(A.n===9){tone(330,196,.7,'sine',.06);foley(500,220,.6,.05)}}
  if(!fingers.size){const k=min(1,d*1.7);pitch=mix(pitch,max(pitch,.62),k);if(camera.aspect>1)zoom=mix(zoom,min(zoom,6.5),k);if(fight.locked)yaw+=1.9*d} // l'œil monte et s'écarte un peu plus que la vue verrouillée : le corps couché se voit à côté de l'épaule
  if(!etendre()){A.vide=0;return}bouger(d);p.mine9=p.sanstete11?'sonne':A.S.f>.3?'aie':'ko';toucher()
  // Le temps sans coup : il s'arrête pendant un geste, un saut, un tonneau levé.
  if(a.k&&a.k!=='fall'||a.air||a.carry||aiming)return;A.vide+=d;const T0=A.n?A.attente:A.debut;if(dom){const k=clamp(1-A.vide/T0);if(abs(k-A.montre)>.02){A.montre=k;boite?.style.setProperty('--reste',k.toFixed(3))}}if(A.vide>=T0&&a.k!=='fall')finir()
 })
 // La lame tombe : la partie qu'elle touche vraiment, sinon celle que l'on visait au moment où le geste arrive au sol.
 function toucher(){
  if(a.done||!['hit','kick','rush'].includes(a.k)||!A.vise)return;const u=a.u,g=a.geste?gestes[a.geste]:null,tot=a.k==='hit'?(g?g.at[0]-.05:.30):a.k==='kick'?.34:rushStart,tard=a.k==='hit'?(a.geste==='plongeant'?.64:g?mix(g.at[0],g.at[1],.7):.50):a.k==='kick'?.47:.70;if(u<tot)return
  const L=proche(segs[A.vise.z],a.x,a.z,v3),portee=a.k==='hit'?fight.reach(a)+.25:a.k==='kick'?1.5:.75
  if(a.k==='hit'&&a.armed&&a.sword.visible){const S=relever(),l=allonge9[a.weapon]||1.3;a.sword.updateWorldMatrix(true,false);let m=.10,o=null;for(let i=1;i<8;i++){a.sword.localToWorld(v1.set(0,0,-mix(.3,l,i/7)));for(const s of S){const ax=v2.subVectors(s.b,s.a),k=clamp(v3.subVectors(v1,s.a).dot(ax)/(ax.lengthSq()||1)),e=v3.copy(s.a).addScaledVector(ax,k).distanceTo(v1)-s.r;if(e<m){m=e;o={z:s.z,P:v3.clone()}}}}if(o){if(o.z!=='torse'||A.vise.z==='torse')A.vise=o;a.done=true;frapper('hit');return}}
  if(u>=tard&&L<portee){a.done=true;frapper(a.k)}
 }
 // Tout ce qui viendrait frapper le corps par une autre voie (onde du marteau, plongeon, tonneau) passe par ici ; aucune règle du combat ne s'en mêle.
 {const i0=impact;impact=(p,h,force,objet=false,kind=objet?'barrel':'hit')=>{if(A.actif&&p===A.p){if(objet||kind==='onde'||kind==='slam'){A.coup=-1;A.vise=null}frapper(kind,h);return true}if(A.actif&&p===a)return false;return i0(p,h,force,objet,kind)}}
 {const t0=fight.touche;fight.touche=(p,q,u,L)=>A.actif&&q===A.p?false:t0(p,q,u,L)}
 {const f0=fight.able;fight.able=(p,k,ask)=>A.actif&&p===a&&k==='grip'?false:f0?f0(p,k,ask):true}
 {const s0=fight.strike;fight.strike=p=>{if(A.actif&&p===a&&couche(A.p)&&!p.next&&!armless(p)&&(!touch||touch.done))p.next={k:'plongeant'};s0(p)}} // sans geste choisi, le coup tombe de haut
 {const c0=agonie.clore;agonie.clore=d=>{if(!A.actif)c0(d)}} // coupé en deux d'un coup de grâce : la main reste au joueur, ici aussi
 // On marche tout contre le corps, de la tête aux pieds, sans jamais le traverser ; on peut sauter par-dessus.
 {const c0=contacts;contacts=(...r)=>{
  const p=A.p;if(!A.actif||!p||!couche(p))return c0(...r);terrain(a);if(a.air||abs(a.floor-p.floor)>.5)return
  const s=sin(p.h),c=cos(p.h),l0=p.tronc10?-.1:-.72,l1=p.sanstete11?.75:1.05,u=clamp((a.x-p.x)*s+(a.z-p.z)*c,l0,l1),x=p.x+u*s,z=p.z+u*c,dx=a.x-x,dz=a.z-z,L=hypot(dx,dz)||.001,need=.74;if(L<need){a.x+=dx/L*min(need-L,.06);a.z+=dz/L*min(need-L,.06);terrain(a)}}}
 {const l0=fight.label;fight.label=()=>A.actif&&couche(A.p)&&!a.k?'Frappe':l0?.()||''}
 // ---- Le bandeau --------------------------------------------------------------------------------------------------------------------------------------------------------------------
 let boite=null,ecrit='',mots11=null
 if(dom){boite=make('div','triomphe');boite.id='triomphe';boite.hidden=true;boite.setAttribute('role','status');const m=make('div','mots'),h=make('b'),s=make('small'),q=make('button','fini');q.type='button';q.id='terminer';q.textContent='Terminer';h.textContent='Victoire !';mots11=s;m.append(h,s);boite.append(m,q);document.body.append(boite)
  q.addEventListener('click',()=>{if(A.actif&&!paused){tone(660,990,.1,'triangle',.07);finir()}})}
 function bandeau(){
  if(!boite)return;const on=A.actif;if(boite.hidden===on){boite.hidden=!on;document.body.classList.toggle('acharne',on);A.montre=1;boite.style.setProperty('--reste',1)}if(!on)return
  const n=A.n,x=n?(n>1?n+' coups de plus':'Un coup de plus'):'Frappe encore, si tu veux';if(x!==ecrit){ecrit=x;mots11.textContent=x;boite.classList.remove('tape');void boite.offsetWidth;if(n)boite.classList.add('tape')}
 }
 A.bandeau=bandeau
 // Un tonneau lancé sur lui le touche aussi : le jeu, lui, ne vise plus un corps couché.
 listeners.push((name,e)=>{if(name==='tick'&&A.actif&&couche(A.p))for(const o of barrels)if(o.state==='air'&&!o.spent&&o.y<A.p.floor+1.1&&hypot(o.x-A.p.x-.3*sin(A.p.h),o.z-A.p.z-.3*cos(A.p.h))<1.05){o.spent=true;o.vy=2.2;o.vx*=-.2;o.vz*=-.2;A.coup=-1;A.vise=null;frapper('barrel',o.dir??a.h)}})
}
//@@ effigie.js
'use strict'
// L'effigie. Ton chevalier pris au jeu lui-même, figé dans une pose, puis taillé dans le calcaire ou coulé dans le bronze : ton heaume, ton cimier, ton écu, ta lame,
// les gravures de ton armure, et ta cape sculptée à part, en vrais plis épais, ta broderie en relief dans le drapé.
//   effigie12.poses            { clef : { nom, note, faire(o), cape, veut } } : ce que font le corps, les mains, les pieds, la lame et l'écu ; repère : pieds en y=0, face vers -z, x à sa droite
//   effigie12.fondre(spec)     suite de petits pas qui rend { pres, loin, haut, boite } : la statue d'un seul tenant, en deux finesses ; spec : { look, pose, nu, sansarme }
//   effigie12.matiere()        la matière commune : pierre, bronze, bronze doré, d'après uFonte ; chaque point porte son creux, son arête et la part de ciel qu'il voit
//   effigie12.patine(k)        règle la matière : 'pierre', 'bronze', 'dore'
// Rien ici ne touche au combat ; rien ne bouge : une fois fondue, la statue est un seul appel de dessin.
const effigie12={poses:{},toile:null,u:null,mat:null,rangs:{pierre:0,bronze:1,dore:2}}
{
 const E=effigie12,Q=()=>new T.Quaternion(),e1=new T.Euler(),q1=Q(),q2=Q(),q3=Q(),v1=V(),v2=V(),v3=V(),v4=V(),m1=new T.Matrix4(),m3=new T.Matrix3(),ax=V(),pl=V(),mi=V(),ha=V(),cote=i=>i?1:-1
 // ---- Le modèle : un chevalier de coulisse. Il n'est dans la scène que le temps d'une pose ------------------------------------------------
 let modele=null
 const appeler=look=>{const p=modele??=Object.assign(fighter(blue),{light:1});Object.assign(p,{x:0,z:0,h:0,k:'',u:0,floor:0,walk:0,v:0,block:0,recoil:0,alt:0,spin:0,flash:0,rx:0,rz:0,pelvis:0,lastLeg:0,lastStep:-9,wobble:0,dodgeSide:1,tuck:0,calm:0,salute:0,force:0,geste:null,cote:0,armed:true,air:null,ride:null,pose:null,point:null})
  if(!p.root.parent)world.add(p.root);p.root.visible=true;p.root.position.set(0,0,0);p.root.rotation.set(0,0,0);if(p.outfit!=='armure')wear(p,'armure',true);dress(p,{...starter,...look});return p}
 const congedier=p=>{p.root.visible=false;for(const o of [p.root,p.shadow,p.accents.stars,p.accents.swipe])o?.parent?.remove(o)}
 // ---- La pose ------------------------------------------------------------------------------------------------------------------------------
 // o : b bassin, q buste, k hanches, h tête ; M mains, C coudes (vers où), P chevilles, G genoux (vers où), F pieds ; lame, ecu, objets.
 const neuf=()=>({b:V(0,.712,0),q:Q(),k:Q(),h:Q(),M:[V(),V()],C:[V(),V()],P:[V(),V()],G:[V(),V()],F:[Q(),Q()],lame:null,ecu:null,objets:[],terrasse:1,arme:'sword'})
 const outils=o=>({
  corps(x,y,z,rx=0,ry=0,rz=0,part=.35){o.b.set(x,y,z);o.q.setFromEuler(e1.set(rx,ry,rz,'YXZ'));o.k.setFromEuler(e1.set(rx*part,ry*.5,rz*.3,'YXZ'));return this},
  tete(rx=0,ry=0,rz=0){o.h.setFromEuler(e1.set(rx,ry,rz,'YXZ'));return this},
  // La main i (0 gauche, 1 droite), dans le repère du buste, ou du sol si « sol ». Le coude va vers c.
  main(i,x,y,z,c=[cote(i)*.8,-.6,.5],sol=false){const M=o.M[i].set(x,y,z);if(!sol)M.applyQuaternion(o.q).add(o.b);o.C[i].set(...c);if(!sol)o.C[i].applyQuaternion(o.q);return this},
  pied(i,x,z,{y=0,g=[cote(i)*.15,.05,-1],rx=0,ry=-cote(i)*.16}={}){o.P[i].set(x,.151+y,z);o.G[i].set(...g).normalize();o.F[i].setFromEuler(e1.set(rx,ry,0,'YXZ'));return this},
  // La lame : vers où elle pointe, vers où regarde son tranchant. L'écu au bras : sa face et son haut.
  lame(d,t9=[-1,0,0]){o.lame={d:V(...d).normalize(),t:V(...t9)};return this},
  ecu(face,haut=[0,1,0]){o.ecu={f:V(...face).normalize(),h:V(...haut)};return this},
  // Ce que l'on pose à part : l'épée plantée, l'écu appuyé contre une pierre.
  posee(quoi,p,d,t9){o[quoi+'0']={p:V(...p),d:V(...d).normalize(),t:V(...t9)};return this},
  objet(f){o.objets.push(f);return this}})
 // Le bras et la jambe : deux os de trente-quatre centimètres, un pli du côté voulu. Mêmes articulations que knight.js et empoignade.js.
 function bras(p,arm,but,pole){
  const {shoulder,hand,elbow,f,b}=arm,A=shoulder.position;ax.copy(but).sub(A);let n=ax.length()||.001;ax.divideScalar(n);n=clamp(n,.2,.672);but.copy(A).addScaledVector(ax,n);pl.copy(pole).addScaledVector(ax,-pole.dot(ax));if(pl.lengthSq()<1e-4)pl.set(f*.54,-.84,.77).addScaledVector(ax,-(f*.54*ax.x-.84*ax.y+.77*ax.z));pl.normalize()
  mi.copy(A).lerp(but,.5).addScaledVector(pl,sqrt(max(.002,.34*.34-n*n*.25)));elbow.position.copy(mi);hand.position.copy(but);shoulder.rotation.z=f*.12*clamp((but.y-A.y)*2,-1,2.4)
  ferrer13(b,A,mi,but,pl)
 }
 const viser=(q,d,t9)=>{v3.copy(d).negate();v1.copy(t9).addScaledVector(d,-t9.dot(d));if(v1.lengthSq()<1e-4)v1.set(d.z,0,-d.x);v1.normalize();v2.crossVectors(v3,v1);return q.setFromRotationMatrix(m1.makeBasis(v1,v2,v3))}
 function tenirPose(p,o){
  const r=p.root,B=p.body;p.rig.position.set(0,.68,0);p.rig.rotation.set(0,0,0);B.position.copy(o.b);B.quaternion.copy(o.q);for(const t9 of [p.head,p.face]){t9.position.y=.943;t9.quaternion.copy(o.h)}p.plume.rotation.set(0,0,0);const inv=Q().copy(o.q).invert()
  for(let i=0;i<2;i++)bras(p,p.hands[i],v4.copy(o.M[i]).sub(o.b).applyQuaternion(inv).clone(),o.C[i].clone().applyQuaternion(inv))
  for(let i=0;i<2;i++){
   const l=p.legs[i],f=cote(i),{leg,knee,foot}=l;leg.position.set(f*.222,0,0);leg.rotation.set(0,0,0);ha.set(f*.222,.036,0).applyQuaternion(o.k).add(o.b).sub(leg.position);const C=o.P[i].clone().sub(leg.position)
   ax.copy(C).sub(ha);let n=ax.length()||.001;ax.divideScalar(n);if(n>.678){n=.678;C.copy(ha).addScaledVector(ax,n)}pl.copy(o.G[i]).addScaledVector(ax,-o.G[i].dot(ax));if(pl.lengthSq()<1e-4)pl.set(0,0,-1).addScaledVector(ax,ax.z);pl.normalize()
   mi.copy(ha).lerp(C,.5).addScaledVector(pl,sqrt(max(.0015,.34*.34-n*n*.25)));knee.position.copy(mi);l.b.knee.position.copy(mi);foot.position.copy(C);foot.quaternion.copy(o.F[i]);frame3(l.b.thigh,ha,mi,pl);frame3(l.b.shin,mi,C,pl);frame3(l.b.knee,ha,C,pl,.5,true);l.b.knee.position.copy(mi)}
  // L'arme en main, l'écu au bras : le poing se ferme autour de la poignée (tenir, figurines.js).
  p.sword.visible=!!o.lame;if(o.lame)p.sword.quaternion.copy(inv).multiply(viser(q2,o.lame.d,o.lame.t));p.shield.visible=!!o.ecu
  if(o.ecu){v3.copy(o.ecu.f).negate();v1.crossVectors(o.ecu.h,v3).normalize();v2.crossVectors(v3,v1);p.shield.quaternion.copy(inv).multiply(q2.setFromRotationMatrix(m1.makeBasis(v1,v2,v3)));p.shield.position.set(0,0,-.129).applyQuaternion(p.shield.quaternion)}
  p.sheath.visible=!o.lame&&!o.lame0&&o.arme==='sword';for(const m of p.hands)m.garde9=null;if(figurines.pret&&!R.software)tenir(p,1)
  // La jupe se plie devant les cuisses levées ; les jambes, elles, restent où la pose les met.
  if(typeof ajuster==='function'){const e=p.emp9;p.emp9={actif:true};p.plis9=null;ajuster(p,0);p.emp9=e}
  r.updateMatrixWorld(true)
 }
 // ---- Les formes d'une pièce, en trois finesses, et l'arête de chaque point ------------------------------------------------------------------
 const formes={heaume:(k,n)=>stock('heaume-'+k,()=>forgeHead(k),n),
  ecu:(k,b9,n)=>{const arme=k==='ecu'||k==='targe',e=blasons[b9]?b9:'croix';return stock('ecu-'+k+(arme?'-'+e:''),()=>forgeShield(k,arme&&blasons[e].art),n)},
  cimier:(k,h,n)=>{const c=k==='eventail'&&frontPris9.has(h)?'-court':'',m=mariages[h]===k&&figurines.recettes.has(h)&&figurine('cimier-'+k+'-'+h,n);return m||stock('cimier-'+k+c,()=>forgeCrest(k+c),n)},
  arme:(p,k,n)=>{const f=facon9(p,k);return stock('arme'+k+(f?'-'+f:''),()=>forgeWeapon(k,f),n)},
  garde:(p,n)=>{const f=facon9(p,'sword');return stock('poignee'+(f?'-'+f:''),()=>poignee9(f),n)},
  corps:(p,n)=>p.coupe&&figurine('suit-'+p.coupe,n)||stock('suit',forgeSuit,n)}
 E.formes=formes
 // La part d'arête de chaque point, de 0 (creux) à 1 (bosse) : le bronze s'y polit, la pierre s'y éclaircit. Relevée une fois par forme.
 const aretes=new WeakMap()
 function arete(g){
  let A=aretes.get(g);if(A)return A;const P=g.attributes.position.array,N=g.attributes.normal.array,I=g.index.array,n=P.length/3,J=g.attributes.skinIndex,ch=new Int32Array(n),vu=new Map();let k=0
  for(let i=0;i<n;i++){const c=((Math.round((P[i*3]+3)*2200)*16384+Math.round((P[i*3+1]+3)*2200))*16384+Math.round((P[i*3+2]+3)*2200))*32+(J?J.getX(i):0);let q=vu.get(c);if(q===undefined)vu.set(c,q=k++);ch[i]=q}
  const NX=new Float32Array(k*3),S=new Float32Array(k),W=new Float32Array(k);for(let i=0;i<n;i++)for(let c=0;c<3;c++)NX[ch[i]*3+c]+=N[i*3+c];for(let i=0;i<k;i++){const l=hypot(NX[i*3],NX[i*3+1],NX[i*3+2])||1;for(let c=0;c<3;c++)NX[i*3+c]/=l}
  for(let t9=0;t9<I.length;t9+=3)for(let e=0;e<3;e++){const a9=I[t9+e],b9=I[t9+(e+1)%3],p=ch[a9],q=ch[b9];if(p===q)continue;const x=P[b9*3]-P[a9*3],y=P[b9*3+1]-P[a9*3+1],z=P[b9*3+2]-P[a9*3+2],l=hypot(x,y,z)||1;S[p]+=(NX[p*3]*x+NX[p*3+1]*y+NX[p*3+2]*z)/l;W[p]++;S[q]-=(NX[q*3]*x+NX[q*3+1]*y+NX[q*3+2]*z)/l;W[q]++}
  A=new Float32Array(n);for(let i=0;i<n;i++)A[i]=clamp(.5-1.15*S[ch[i]]/max(1,W[ch[i]]));aretes.set(g,A);return A}
 // ---- Ce qui ramasse les pièces ---------------------------------------------------------------------------------------------------------------
 class Coulee{
  constructor(){this.L=[]}
  // g : une forme ; W : sa place ; os : les matrices des articulations ; role : une teinte pour toute la pièce ; matiere : 0 celle de la statue, 1 bronze, 2 doré, 3 pierre, quoi que devienne la statue.
  pose(g,W,{os=null,role=null,ton=1,matiere=0,plis=null,uv=null,plaque=false,roles=null}={}){if(g?.attributes?.position?.count>3)this.L.push({g,W:W.clone(),os:os&&os.map(b=>b.clone()),role,ton,matiere,plis,uv,plaque,roles});return this}
  forme(){let r;const g=this.couler();while(!(r=g.next()).done);return r.value}
  // La même, par petits pas : quelques milliers de points à la fois.
  *couler(){
   let n=0,f=0;for(const {g} of this.L){n+=g.attributes.position.count;f+=g.index.count}
   const P=new Float32Array(n*3),N=new Float32Array(n*3),D=new Float32Array(n*3),R0=new Float32Array(n*3),F=new Float32Array(n*4),U=new Float32Array(n*2).fill(-1),J=new Float32Array(n*4),I=n>65535?new Uint32Array(f):new Uint16Array(f),v=V(),w=V();let o=0,e=0
   for(const {g,W,os,role,ton,matiere,plis,uv,plaque,roles} of this.L){
    const A=g.attributes,p=A.position,k=A.normal,d=A.dye,j=A.skinIndex,sw=A.skinWeight,c=p.count,Ws=os?os.map(b=>new T.Matrix4().multiplyMatrices(W,b)):[W],Ns=Ws.map(q=>new T.Matrix3().getNormalMatrix(q)),ar=arete(g),deux=os&&sw&&sw.itemSize===4&&roles
    yield;for(let i=0;i<c;i++){if(i%2500===2499)yield
     const x=o+i,b=os?j.getX(i):0;v.fromBufferAttribute(p,i);w.fromBufferAttribute(k,i);const r=role??(roles?roles[Math.round(d?d.getX(i)*(roles.ech||1):0)]??4:Math.round(d.getX(i))),z=d&&!roles?d.getZ(i):0;R0[x*3]=v.x;R0[x*3+1]=v.y;R0[x*3+2]=v.z
     if(plis&&b===0&&z>.02&&z<.5){const s=min(1,z/.48);v2.copy(v).addScaledVector(w,.004);ajustage.plier(v,s,plis.A,plis.C);ajustage.plier(v2,s,plis.A,plis.C);w.copy(v2).sub(v).normalize()}
     if(deux){v1.set(0,0,0);v3.set(0,0,0);for(let q=0;q<4;q++){const s=sw.getComponent(i,q);if(!s)continue;const h=j.getComponent(i,q);v4.copy(v).applyMatrix4(Ws[h]);v1.addScaledVector(v4,s);v4.copy(w).applyMatrix3(Ns[h]);v3.addScaledVector(v4,s)}v.copy(v1);w.copy(v3).normalize()}
     else{v.applyMatrix4(Ws[b]||W);w.applyMatrix3(Ns[b]||Ns[0]).normalize()}
     v.toArray(P,x*3);w.toArray(N,x*3);D[x*3]=r;D[x*3+1]=(d?d.getY(i)*(roles?.ton||1):1)*ton;D[x*3+2]=r>23.5?z:0;F[x*4]=1;F[x*4+1]=ar[i];F[x*4+2]=1;F[x*4+3]=matiere;J[x*4]=os&&!roles?b:20;if(uv){const h=uv.getX(i);if(plaque){U[x*2]=h;U[x*2+1]=uv.getY(i)*.6655+.0006}else if(h>=0){U[x*2]=.002+h*.246;U[x*2+1]=.670+uv.getY(i)*.327}}}
    const X=g.index;for(let i=0;i<X.count;i++)I[e++]=o+X.getX(i);o+=c;yield}
   const G=new T.BufferGeometry(),set=(k,x,s)=>G.setAttribute(k,new T.BufferAttribute(x,s));set('position',P,3);set('normal',N,3);set('dye',D,3);set('repos',R0,3);set('fonte',F,4);set('drap12',U,2);set('skinIndex',J,4);G.setIndex(new T.BufferAttribute(I,1));G.computeBoundingSphere();G.computeBoundingBox();return G}
 }
 // Deux coulées n'en font qu'une : la statue, et ce qui orne son socle (dont l'ombre des creux vient de la seule courbure).
 const souder=(A,B)=>{if(!B)return A;const n=A.attributes.position.count,m=B.attributes.position.count,G=new T.BufferGeometry();for(const k in A.attributes){const a9=A.attributes[k],b9=B.attributes[k],x=new Float32Array((n+m)*a9.itemSize);x.set(a9.array);x.set(b9.array,n*a9.itemSize);G.setAttribute(k,new T.BufferAttribute(x,a9.itemSize))}const a9=A.index.array,b9=B.index.array,I=n+m>65535?new Uint32Array(a9.length+b9.length):new Uint16Array(a9.length+b9.length);I.set(a9);for(let i=0;i<b9.length;i++)I[a9.length+i]=b9[i]+n;G.setIndex(new T.BufferAttribute(I,1));G.computeBoundingSphere();G.computeBoundingBox();A.dispose();B.dispose();return G}
 E.souder=souder
 // Une partie seulement de la forme, triée par teinte : ce qui est mince et découpé (les plumes) ne s'allège pas, il se trouerait.
 const partage=(G,choix)=>{const D=G.attributes.dye.array,X=G.index.array,L=[[],[]];for(let i=0;i<X.length;i+=3)L[choix(D[X[i]*3])?1:0].push(X[i],X[i+1],X[i+2]);return L.map(I=>{const vu=new Map(),R9=[],J=I.map(i=>{let k=vu.get(i);if(k===undefined){vu.set(i,k=R9.length);R9.push(i)}return k}),g=new T.BufferGeometry();for(const k in G.attributes){const o=G.attributes[k],s=o.itemSize,x=new Float32Array(R9.length*s);R9.forEach((i,q)=>{for(let c=0;c<s;c++)x[q*s+c]=o.array[i*s+c]});g.setAttribute(k,new T.BufferAttribute(x,s))}g.setIndex(new T.BufferAttribute(R9.length>65535?new Uint32Array(J):new Uint16Array(J),1));return g})}
 const plume=k=>k===hue.plumeA||k===hue.plumeB
 function* alleger(G,but){
  if(typeof alleger11!=='function'||G.index.count/3<=but)return G;const [A,B]=partage(G,plume);let b9=B.index.count/3,P=B;if(b9>but*.34){P=yield* alleger11(B,floor(but*.34));if(P!==B)B.dispose();b9=P.index.count/3}
  const C=yield* alleger11(A,but-b9);if(C!==A)A.dispose();G.dispose();return b9?souder(C,P):(C.computeBoundingBox(),C)}
 // ---- L'ombre des creux : le volume est rangé dans une grille, et chaque point regarde vingt-huit directions ------------------------------------
 // Rend par petits pas ; écrit dans « fonte » : x ce qui reste de lumière, z la part du ciel (où la pluie coule).
 E.ombrer=ombrer
 function* ombrer(G,{sol=-.3}={}){
  const P=G.attributes.position.array,N=G.attributes.normal.array,I=G.index.array,F=G.attributes.fonte.array,n=P.length/3,B=G.boundingBox,h=max(.046,((B.max.x-B.min.x)*(B.max.y-B.min.y)*(B.max.z-B.min.z)/150000)**(1/3)),x0=B.min.x-h*2,y0=B.min.y-h*2,z0=B.min.z-h*2,nx=Math.ceil((B.max.x-x0)/h)+3,ny=Math.ceil((B.max.y-y0)/h)+3,nz=Math.ceil((B.max.z-z0)/h)+3,V9=new Uint8Array(nx*ny*nz)
  const met=(x,y,z)=>{V9[(floor((z-z0)/h)*ny+floor((y-y0)/h))*nx+floor((x-x0)/h)]=1}
  for(let t9=0;t9<I.length;t9+=3){const a9=I[t9]*3,b9=I[t9+1]*3,c9=I[t9+2]*3,l=max(hypot(P[b9]-P[a9],P[b9+1]-P[a9+1],P[b9+2]-P[a9+2]),hypot(P[c9]-P[a9],P[c9+1]-P[a9+1],P[c9+2]-P[a9+2]),hypot(P[c9]-P[b9],P[c9+1]-P[b9+1],P[c9+2]-P[b9+2])),k=min(24,max(1,Math.ceil(l/h/.8)));for(let i=0;i<=k;i++)for(let j=0;j<=k-i;j++){const u=i/k,w=j/k,s=1-u-w;met(P[a9]*s+P[b9]*u+P[c9]*w,P[a9+1]*s+P[b9+1]*u+P[c9+1]*w,P[a9+2]*s+P[b9+2]*u+P[c9+2]*w)}if(t9%9000===0)yield}
  const D=[];for(let i=0;i<44;i++){const y=1-(i+.5)/22,r=sqrt(1-y*y),a9=i*2.39996;D.push([r*cos(a9),y,r*sin(a9)])}const pas=[1,2,3,4.2,5.6,7.2,9,11.2],plein=(x,y,z)=>{if(y<sol)return 1;const i=floor((x-x0)/h),j=floor((y-y0)/h),k=floor((z-z0)/h);return i<0||j<0||k<0||i>=nx||j>=ny||k>=nz?0:V9[(k*ny+j)*nx+i]}
  for(let i=0;i<n;i++){
   const a9=i*3,X=N[a9],Y=N[a9+1],Z=N[a9+2],x=P[a9]+X*h*1.25,y=P[a9+1]+Y*h*1.25,z=P[a9+2]+Z*h*1.25;let s=0,o=0,cs=0,co=0
   for(const [dx,dy,dz] of D){const c=dx*X+dy*Y+dz*Z;if(c<.1)continue;let m=0;for(let q=0;q<8;q++){const l=pas[q]*h;if(plein(x+dx*l,y+dy*l,z+dz*l)){m=1-q*.1;break}}s+=c;o+=c*m;if(dy>.3){cs++;co+=m}}
   F[i*4]=s?1-o/s:1;F[i*4+2]=cs?(1-co/cs)*clamp(.45+Y*.8):0;if(i%1400===0)yield}
 }
 // ---- La cape : un drapé sculpté ------------------------------------------------------------------------------------------------------------------
 // vent : vers où il chasse l'étoffe (à sa droite si positif) ; souffle : 0 elle tombe, 1 elle claque derrière ; plis : combien ; long : sa longueur ; sol : la hauteur où elle se pose.
 function drape(p,{vent=.3,souffle=.5,plis=5,creux=1,long=1,phase=.4,sol=-9,serre=0,ouvre=0}={},nu,nv){
  const W=p.cape.matrixWorld,L0=.985*long,dos=[];let y=0,z=0,x=0;for(let j=0;j<=nv;j++){const v=j/nv,th=mix(.06,1.18*souffle,ease(v*1.12))+.26*souffle*sin(v*5.6+phase*2)*ease(v*2);dos.push([x,y,z]);const s=L0/nv;y-=cos(th)*s;z+=sin(th)*s;x+=vent*(.2+1.35*v)*s*(.55+.45*sin(v*3.1+.4))}
  const larg=v=>(.32+.168*v)*(1+(.30*souffle+ouvre)*v*v-serre*v),garde=v=>.118+.095*ease(v/.46)+.115*ease((v-.46)/.33),au=(u,v,out)=>{ // u de -1 à 1, v de 0 (col) à 1 (ourlet)
   const j=min(nv-1,floor(v*nv)),k=v*nv-j,A=dos[j],B=dos[j+1],l=larg(v),ph=u*PI*plis*.5*(1+.10*v*sin(u*1.7+phase))+phase+.9*v*vent,c=cos(ph),pli=abs(c)*1.9-.95+.30*cos(ph*2+1.1*u+phase),am=(.014+.074*v**1.25)*creux*(1-.35*u*u),ourlet=.020*sin(ph*2+.7)*v**3
   const X=mix(A[0],B[0],k)+u*l+.030*v*sin(ph*2)*creux,Y=mix(A[1],B[1],k)+.114*u*u*v*.9-.030*v*c+ourlet,Z=.044+.05*v+mix(A[2],B[2],k)+pli*am-.092*u*u*(1-.2*v)-.10*souffle*v*u*u;return out.set(X,Y,max(Z,garde(v)-.092*u*u+pli*.012*v))}
  const e=.013,nb=(nu+1)*(nv+1),Po=[],Ni=[],a9=V(),b9=V(),c9=V(),d9=V(),n9=V(),P=[],N=[],U=[],I=[],K=[],mettre=(q,n,u,v,k)=>{P.push(q.x,q.y,q.z);N.push(n.x,n.y,n.z);U.push(u,v);K.push(4,k,0)}
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu*2-1,v=j/nv;au(u,v,a9);au(min(1,u+.012),v,b9);au(max(-1,u-.012),v,c9);b9.sub(c9);au(u,min(1,v+.012),c9);au(u,max(0,v-.012),d9);c9.sub(d9);n9.crossVectors(c9,b9).normalize();Po.push(a9.clone().applyMatrix4(W));Ni.push(n9.clone().transformDirection(W))}
  // Sur ce qui la porte (un sol, une croupe), l'étoffe se pose et s'étale au lieu de traverser.
  for(let q=0;q<nb;q++){const w=Po[q],S=typeof sol==='function'?sol(w.x,w.z):sol,d=S+.018-w.y;if(d>0){w.y=S+.018+.010*sin(w.x*21+w.z*13);if(typeof sol!=='function')w.z+=d*.55;Ni[q].lerp(up,clamp(d*9)).normalize()}}
  for(const f of [1,-1])for(let q=0;q<nb;q++){const n=Ni[q];mettre(v1.copy(Po[q]).addScaledVector(n,f*e),v2.copy(n).multiplyScalar(f),f>0?(q%(nu+1))/nu:-1,f>0?floor(q/(nu+1))/nv*metier.haut:-1,f>0?1:.86)}
  const S=(i,j)=>j*(nu+1)+i;for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=S(i,j),b=S(i,j+1),c=S(i+1,j),d=S(i+1,j+1);I.push(a,b,c,c,b,d,nb+a,nb+c,nb+b,nb+c,nb+d,nb+b)}
  // L'ourlet : un vrai bord épais, un bourrelet tout du long.
  const bord=[];for(let j=0;j<=nv;j++)bord.push([0,j]);for(let i=1;i<=nu;i++)bord.push([i,nv]);for(let j=nv-1;j>=0;j--)bord.push([nu,j]);const o=P.length/3;bord.forEach(([i,j])=>{const q=S(i,j),n=Ni[q],d=v3.copy(Po[q]).sub(Po[S(clamp(i,1,nu-1),min(j,nv-1))]);if(d.lengthSq()<1e-8)d.set(0,-1,0);d.addScaledVector(n,-d.dot(n)).normalize();for(let k=0;k<5;k++){const h=PI*(k/4-.5),s=sin(h),c=cos(h);mettre(v1.copy(Po[q]).addScaledVector(n,-s*e*1.7).addScaledVector(d,c*e*1.9),v2.copy(n).multiplyScalar(-s).addScaledVector(d,c),-1,-1,1.1)}})
  for(let r=0;r<bord.length-1;r++)for(let k=0;k<4;k++){const a=o+r*5+k,b=a+5;I.push(a,a+1,b,a+1,b+1,b)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('dye',new T.Float32BufferAttribute(K,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);return g
 }
 E.drape=drape
 // ---- Ce qui monte sur le socle avec toi : la monture, la bête, la prise --------------------------------------------------------------------------------------------
 const roleCheval=[hue.peau,hue.crin,hue.os,hue.leather,hue.brass,hue.metal,hue.cloth,hue.trim,hue.bright],roleBete=Object.assign([hue.peau,hue.lining,hue.os,hue.bright,hue.gold,hue.cloth,hue.plumeB,hue.plumeA,hue.plumeA,hue.leather],{ech:255,ton:1.275})
 const osDe=m=>m.skeleton.bones.map((b,i)=>new T.Matrix4().multiplyMatrices(b.matrixWorld,m.skeleton.boneInverses[i])),rendre=(g,m)=>{world.remove(g);m.material.dispose();m.skeleton.dispose()}
 // Le cheval se cabre. Le tronc bascule, les jambes sont résolues depuis leurs sabots (leg, haras.js), et le cavalier suit le dos : R est sa place.
 function cabrer(look){
  const kind=look.monture&&look.monture!=='pied'?look.monture:purse.owned.monture.find(k=>k!=='pied')||'bai',g=new T.Group();world.add(g);const s=new Steed(kind,g,{cape:look.cape,blason:look.blason});s.place(0,0,0,0);s.still();const b=s.b,F=mountScale,repos=new T.Matrix4().makeScale(F,F,F).multiply(new T.Matrix4().makeTranslation(b.tronc.rest.x,b.tronc.rest.y,b.tronc.rest.z))
  b.tronc.position.set(0,1.34,.12);b.tronc.rotation.set(.62,0,0);b.bassin.rotation.set(-.16,0,0);b.encolure.rotation.set(-.42,.10,0);b.nuque.rotation.set(-.34,.12,.04);b.tete.rotation.set(.10,.06,0);b.machoire.rotation.x=.24;b.oreilleG.rotation.set(-.3,0,0);b.oreilleD.rotation.set(-.3,0,0);for(let i=1;i<6;i++)b['queue'+i].rotation.set([.55,.30,.02,-.22,-.30][i-1],0,.09*sin(i*1.3));b.drapeAv.rotation.x=.55;b.drapeAr.rotation.x=-.30
  b.tronc.updateMatrix();b.bassin.updateMatrix();trunkInv.copy(b.tronc.matrix).invert();rumpInv.copy(b.bassin.matrix).invert();[[-.16,1.16,-.90,1.25,1],[.17,1.44,-1.02,.95,1],[-.21,0,.20,0,0],[.21,0,.46,0,0]].forEach(([x,y,z,c,air],i)=>s.leg(legSet[i],x,y,z,c,air));g.updateMatrixWorld(true)
  return {s,g,R:b.tronc.matrixWorld.clone().multiply(repos.invert())}}
 function percher(kind,x,z,h,cible,k=1.12){
  const F=menagerie9.formes.get(kind);if(!F)return null;const g=new T.Group();g.position.set(x,0,z);g.rotation.y=h;g.scale.setScalar(k);world.add(g);g.updateMatrixWorld(true);const B=new (estDragon10(kind)&&typeof Dragon==='function'?Dragon:Bete)(F,g,{cape:'azur'});B.suite=99;B.vise={x:cible[0],y:cible[1],z:cible[2]};B.veut.assis=1;for(let i=0;i<90;i++){B.suite=99;B.veut.assis=1;B.clin=3;g.updateMatrixWorld(true);B.vivre(1/60);B.pose()}g.updateMatrixWorld(true);return {g,B}}
 // La plus belle prise de l'album, à sa vraie taille, ou presque : le bronze aussi exagère un peu.
 const prise=()=>{const L=typeof album==='object'?Object.entries(album).filter(([k])=>k!=='botte').sort((p,q)=>q[1].best-p[1].best)[0]:null;return L?{id:L[0],long:clamp(L[1].best/100*1.15,.62,1.75)}:{id:'sardine',long:.62}}
 const poissonner=(C,W)=>{const {id,long}=prise(),A=forme9(id,2),n=A.n??A.P.length/3,g=new T.BufferGeometry(),K=new Float32Array(n*3);for(let i=0;i<n;i++){K[i*3]=hue.bright;K[i*3+1]=clamp(.55+.6*(A.K[i*3+1]||0),.5,1.1)}let a9=9,b9=-9;for(let i=2;i<A.P.length;i+=3){a9=min(a9,A.P[i]);b9=max(b9,A.P[i])}
  g.setAttribute('position',new T.Float32BufferAttribute(A.P,3));g.setAttribute('normal',new T.Float32BufferAttribute(A.N,3));g.setAttribute('dye',new T.BufferAttribute(K,3));const I=[...A.I];for(let i=0;i<A.I.length;i+=3)if(A.Q[A.I[i]*4+2]===1)I.push(A.I[i],A.I[i+2],A.I[i+1]);g.setIndex(I);const k=long/max(.05,b9-a9);C.pose(g,W.clone().multiply(new T.Matrix4().makeScale(k,k,k)).multiply(new T.Matrix4().makeTranslation(0,0,-(a9+b9)/2)))}
 // ---- La terrasse : le rocher sous ses pieds, sur sa plinthe ------------------------------------------------------------------------------------------
 // De la pierre taillée : des pans plats et francs, chacun ses trois sommets. tas : des couronnes de points empilées, de comptes différents, cousues pan par pan.
 const roche=(M,graine)=>{
  const r9=dice(graine*7+1),al=k=>(r9()-.5)*k;M.color(hue.wood)
  const pan=(A,B,D,o)=>{let ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=D[0]-A[0],vy=D[1]-A[1],vz=D[2]-A[2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;const l=hypot(x,y,z);if(l<1e-7)return;let s=1/l,L=[A,B,D];if(x*o[0]+y*o[1]+z*o[2]<0){s=-s;L=[A,D,B]}const q=M.n;for(const p of L)M.vert(p[0],p[1],p[2],x*s,y*s,z*s,0,0,0,0,0,1);M.tri(q,q+1,q+2)}
  const coudre=(A,B,o)=>{const a9=A.length,b9=B.length;if(a9<2){for(let j=0;j<b9;j++)pan(A[0],B[j],B[(j+1)%b9],[0,1,0]);return}const hA=k=>A[k%a9][3]+tau*floor(k/a9),hB=k=>B[k%b9][3]+tau*floor(k/b9);let i=0,j=0;while(i<a9||j<b9)if(j>=b9||i<a9&&hA(i+1)<hB(j+1)){pan(A[i%a9],A[(i+1)%a9],B[j%b9],o(A[i%a9]));i++}else{pan(A[i%a9],B[j%b9],B[(j+1)%b9],o(B[j%b9]));j++}}
  // forme : le contour, 1 pour un rond ; plat : combien de couronnes, en partant du haut, regardent le ciel plutôt que le dehors.
  const tas=(X0,Z0,RX,RZ,Q,C,haut,{forme=()=>1,plat=Q.length-3,jeu=.08}={})=>{const K=Q.map((q,k)=>Array.from({length:C[k]},(_,i)=>{const h=(i+(k%2)*.5+al(.55))*tau/C[k],b=k?q*forme(h)*(1+.05*sin(h*5+graine)+.035*sin(h*9-graine*1.7))*(1+al(jeu)):0,x=X0+RX*b*sin(h),z=Z0-RZ*b*cos(h);return [x,haut(k,x,z),z,h]}));for(let k=0;k<K.length-1;k++)coudre(K[k],K[k+1],p=>[(p[0]-X0)*2,k<plat?1.6:.3,(p[2]-Z0)*2])}
  return {al,tas}}
 // Le bloc tel qu'il arrive de la carrière, déjà dégrossi : des épaules commencent à venir sous le heaume.
 const brut=(M,{w=1.2,h=1.1,d=1.3,graine=11}={})=>{const {al,tas}=roche(M,graine),e=.62,carre=a9=>1/(abs(sin(a9))**(2/e)+abs(cos(a9))**(2/e))**(e/2),Y=[1,.985,.93,.80,.62,.42,.22,.06,-.02],Q=[0,.40,.74,.93,1.0,.97,1.02,1.04,1.05];tas(0,0,w/2,d/2,Q,[1,7,14,19,22,22,24,24,24],k=>h*Y[k]+(k&&k<8?al(h*(k<3?.035:.10)):0),{forme:carre,plat:2,jeu:.075})}
 // plats : [x, z], sous les bottes, le roc est à fleur ; bosses : [x, z, rayon, hauteur], une pierre qui se dresse (où planter l'épée, où poser le pied).
 function rocher(M,{rx=.92,rz=.92,bosses=[],plats=[],n=40,ep=.17,graine=3}={}){
  const fin=n>30,{al,tas}=roche(M,graine)
  const libre=(x,z)=>{let w=1;for(const [a9,b9] of plats)w=min(w,ease((hypot(x-a9,z-b9)-.16)/.20));return w},bas=fin?[-.034,-ep*.55,-ep]:[-.05,-ep],Q=fin?[0,.19,.37,.54,.70,.84,.955,1.02,1.04]:[0,.36,.70,.94,1.03],C=fin?[1,6,11,16,20,25,30,30,30]:[1,6,11,16,16],t9=Q.length-bas.length
  tas(0,0,rx,rz,Q,C,(k,x,z)=>k<t9?-.005+libre(x,z)*(al(.062)-.004):bas[k-t9]+(k<Q.length-1?al(.045):0))
  for(const [x,z,r,h] of bosses)tas(x,z,r*.92,r*.92,[0,.55,.82,1.05],fin?[1,7,10,12]:[1,5,7,7],k=>[h,h-.006,h*.66,-.03][k]+(k===2?al(.05):k===1?al(.012):0))
  M.lathe(0,-ep-.115,0,[[1.075,0],[1.095,.012],[1.095,.050],[1.075,.062],[1.040,.074],[1.030,.092],[1.045,.104],[1.050,.120],[.99,.128],[.86,.130]],hue.trim,0,n,{sx:rx*1.03,sz:rz*1.03});return M
 }
 E.rocher=rocher
 // Ce qui accompagne une pose, taillé avec les outils de l'armurier.
 const tonneau=(M,x,z,{r=.25,h=.44,y=0,ry=0,couche=false}={})=>M.at(x,y+(couche?r*1.06:0),z,ry,()=>{const T9=()=>{const n=12,prof=[[.84,0],[.97,.24],[1.03,.5],[.97,.76],[.84,1]];for(let i=0;i<n;i++)M.lathe(0,0,0,prof.map(([a,b])=>[a*r,b*h]),hue.wood,0,2,{from:tau*(i+.04)/n,arc:tau*.92/n});M.lathe(0,0,0,prof.map(([a,b])=>[a*r*.965,b*h]),hue.ink,0,16);for(const k of [.10,.30,.70,.90]){const b=(1.03-.76*(k-.5)**2)*r;M.lathe(0,k*h,0,[[b,-.024],[b+.013,-.020],[b+.013,.020],[b,.024]],hue.trim,0,18)}M.lathe(0,h*.955,0,[[.82*r,0],[0,.002]],hue.wood,0,16);M.lathe(0,.03*h,0,[[0,-.002],[.82*r,0]],hue.wood,0,16);for(const q of [-.45,0,.45])M.box(q*r,h*.962,0,.012,.010,1.5*r*sqrt(max(0,1-q*q)),hue.ink)};couche?M.at(0,0,-h/2,0,T9,{rx:PI/2}):T9()})
 const bloc=(M,x,y,z,w,h,d,{ry=0,c=hue.wood}={})=>M.at(x,y,z,ry,()=>M.patch((u,v)=>{const a=tau*u,q=(1+.06*sin(a*3+1)+.03*sin(a*7)),e=.72,s=sin(a),k=cos(a),X=Math.sign(s)*abs(s)**e*w/2*q,Z=-Math.sign(k)*abs(k)**e*d/2*q,t9=v<.12?mix(1.04,1,v/.12):v<.80?1:v<.92?mix(1,.93,(v-.80)/.12):mix(.93,0,(v-.92)/.08),Y=v<.12?0:v<.80?mix(.02,h*.93,(v-.12)/.68):v<.92?mix(h*.93,h,(v-.80)/.12):h;return [X*t9,Y+.012*sin(X*17+Z*13)*(v>.1?1:0),Z*t9,v<.1?.7:1]},24,11,c,{out:[0,h/2,0]}))
 E.tailler={tonneau,bloc,brut}
 const pointe=(o,p,d)=>v1.copy(p).addScaledVector(d,allonge9.sword) // où finit la lame
 // ---- Les poses -------------------------------------------------------------------------------------------------------------------------------------------
 const P12=E.poses,rien=[];Object.assign(P12,{
  ciel:{nom:'L’épée au ciel',note:'Le bras levé, la cape au vent. On te voit de loin.',cape:{vent:.42,souffle:.62,plis:6,phase:.5},
   faire(o,q){q.corps(.02,.716,.01,.07,.16,-.05).tete(.16,-.20,.04).main(1,.64,1.05,-.17,[.9,-.25,.35]).lame([.10,1,-.13],[-1,0,.2]).main(0,-.60,.20,-.36,[-.9,-.5,.45]).ecu([-.46,.05,-.88]).pied(0,-.27,-.26,{ry:.10}).pied(1,.31,.19,{ry:-.46,g:[.35,0,-1]})}},
  tonneau:{nom:'Un pied sur le tonneau',note:'La lame sur l’épaule, comme après une bonne journée.',cape:{vent:-.18,souffle:.34,plis:5,phase:1.2},
   faire(o,q){q.corps(.03,.712,.10,-.06,-.14,.03).tete(.07,.30,-.03).pied(0,-.23,-.40,{y:.43,ry:.12,g:[-.42,.25,-1]}).pied(1,.29,.22,{ry:-.42,g:[.35,0,-1]}).main(0,-.36,.99,-.40,[-.9,.1,.3],true).main(1,.55,.20,-.36,[.9,-.5,.3]).lame([.17,.86,.50],[-1,.1,.1]).objet(M=>tonneau(M,-.24,-.42,{r:.27,h:.43}))}},
  pensif:{nom:'Assis, pensif',note:'Tu réfléchis à quelque chose. Personne n’ose demander à quoi.',cape:{vent:.10,souffle:.16,plis:5,phase:.2,sol:.02,ouvre:.25,creux:.8},
   faire(o,q){q.corps(0,.70,.20,-.40,.10,.02,.12).tete(-.06,-.14,.10).pied(1,.25,-.24,{ry:-.12,g:[.25,.5,-1]}).pied(0,-.27,-.44,{ry:.20,g:[-.3,.5,-1],rx:.10}).main(1,.21,.53,-.50,[.55,-.85,.2]).main(0,-.33,.86,-.22,[-.9,.1,.5],true)
    q.posee('lame',[-.66,1.18,.12],[.16,-.98,.10],[.2,0,1]).posee('ecu',[.72,.44,.20],[.86,.26,-.42],[-.25,1,.12]).objet(M=>{bloc(M,0,-.01,.26,.98,.47,.74);bloc(M,.16,-.02,-.62,.42,.10,.26,{ry:.3})})}},
  garde:{nom:'Appui sur l’épée',note:'Les deux mains sur le pommeau. La ville peut dormir.',cape:{vent:.06,souffle:.12,plis:6,phase:0,creux:1.1},
   faire(o,q){q.corps(0,.716,.05,-.02,0,0).tete(-.02,.12,0).pied(0,-.29,-.06,{ry:.34,g:[-.35,0,-1]}).pied(1,.29,-.02,{ry:-.34,g:[.35,0,-1]}).main(1,.045,1.12,-.56,[.9,-.6,.2],true).main(0,-.05,1.18,-.55,[-.9,-.6,.2],true).lame([.0,-1,-.03],[-1,0,0]).posee('ecu',[-.62,.42,-.30],[-.62,.22,-.76],[.20,1,-.10])},bosses:[[0,-.58,.34,.17]]},
  genou:{nom:'Un genou à terre',note:'Derrière l’épée plantée, le salut des preux.',cape:{vent:.12,souffle:.22,plis:6,phase:.8,sol:.0,ouvre:.30},
   faire(o,q){q.corps(0,.50,.10,-.13,0,0,.4).tete(-.10,.05,0).pied(1,.27,.52,{y:.01,rx:-1.25,ry:-.04,g:[.25,-.5,-1]}).pied(0,-.27,-.26,{ry:.12,g:[-.25,.5,-1]}).main(1,.05,.97,-.50,[.9,-.35,.3],true).main(0,-.055,1.03,-.50,[-.9,-.35,.3],true).lame([0,-1,-.05],[-1,0,0])},bosses:[[0,-.55,.36,.30]]},
  salut:{nom:'Le salut',note:'La lame devant la visière, droit dans les yeux.',cape:{vent:-.30,souffle:.44,plis:6,phase:.9},
   faire(o,q){q.corps(0,.716,.02,.04,-.10,0).tete(.05,.10,0).main(1,.27,.56,-.60,[.8,-.75,.2]).lame([-.06,1,-.05],[-1,0,.3]).main(0,-.60,.06,-.24,[-.9,-.5,.5]).ecu([-.74,.04,-.66]).pied(0,-.24,-.14,{ry:.22}).pied(1,.28,.12,{ry:-.40,g:[.3,0,-1]})}},
  combat:{nom:'En garde',note:'L’écu devant, la lame prête. Avis aux amateurs.',cape:{vent:-.34,souffle:.58,plis:6,phase:.1},
   faire(o,q){q.corps(.0,.645,.04,-.16,-.42,.02).tete(.10,.38,0).main(0,-.24,.42,-.60,[-.8,-.7,.2]).ecu([-.05,.08,-1]).main(1,.72,.72,.16,[.8,-.3,.8]).lame([-.10,.62,-.78],[-1,.2,0]).pied(0,-.24,-.44,{ry:.06,g:[-.2,.1,-1]}).pied(1,.36,.36,{ry:-.66,g:[.6,.1,-1]})}},
  triomphe:{nom:'Le triomphe',note:'Un pied sur le heaume de quelqu’un. Tu ne diras pas de qui.',cape:{vent:.30,souffle:.70,plis:6,phase:1.5},
   faire(o,q){q.corps(.02,.716,.08,.12,-.06,.03).tete(.22,.10,0).pied(0,-.24,-.38,{y:.40,ry:.10,g:[-.40,.25,-1]}).pied(1,.30,.20,{ry:-.42,g:[.35,0,-1]}).main(1,.70,1.03,-.10,[.9,-.2,.4]).lame([.24,1,-.05],[-1,0,.2]).main(0,-.72,.98,-.14,[-.9,-.2,.4]).objet((M,C)=>C.pose(formes.heaume('bec',1),m1.compose(V(-.25,.235,-.42),q1.setFromEuler(e1.set(.36,.55,-.30,'YXZ')),V(.62,.62,.62)).clone(),{ton:.96}))}},
  charge:{nom:'La charge',note:'Un pas de plus, et tu descendais du socle.',cape:{vent:.10,souffle:.98,plis:6,phase:.6,creux:1.1},
   faire(o,q){q.corps(0,.735,-.12,-.46,.20,.02).tete(.34,-.16,0).main(0,-.34,.44,-.50,[-.9,-.5,.2]).ecu([-.10,-.12,-1],[0,1,-.35]).main(1,.68,.40,.10,[.7,.1,.9]).lame([-.02,.30,-1],[-1,.3,0]).pied(0,-.22,-.50,{y:.20,rx:.30,ry:.05,g:[-.12,.55,-1]}).pied(1,.25,.46,{y:.055,rx:-.62,ry:-.12,g:[.12,.1,-1]})},bosses:[[-.22,-.56,.34,.205]]},
  croises:{nom:'Les bras croisés',note:'Tu attends. Longtemps s’il le faut.',cape:{vent:-.10,souffle:.20,plis:5,phase:.3},
   faire(o,q){q.corps(0,.716,.02,.08,.10,.02).tete(.10,.20,.03).main(1,-.12,.38,-.56,[.95,-.42,-.05]).main(0,.10,.29,-.62,[-.95,-.42,-.05]).pied(0,-.27,-.12,{ry:.30,g:[-.3,0,-1]}).pied(1,.29,.08,{ry:-.40,g:[.3,0,-1]})}},
  main:{nom:'La main tendue',note:'Pour relever quelqu’un, ou pour demander une tartine.',cape:{vent:.24,souffle:.30,plis:5,phase:1.0},
   faire(o,q){q.corps(0,.69,-.02,-.20,.06,-.03).tete(.04,.0,.06).main(0,-.24,.24,-.70,[-.7,-.8,.2]).main(1,.60,.02,-.10,[.8,-.4,.7]).lame([.45,-.55,.55],[-1,0,.3]).pied(0,-.24,-.36,{ry:.06,g:[-.2,.1,-1]}).pied(1,.30,.24,{ry:-.40,g:[.3,0,-1]})}},
  dormeur:{nom:'La sieste',note:'Même les héros. Surtout les héros.',cape:{vent:-.12,souffle:.10,plis:4,phase:.7,sol:.0,ouvre:.4,creux:.7},
   faire(o,q){q.corps(0,.275,.10,.20,.06,.05,.0).tete(-.30,.20,.24).pied(0,-.28,-.60,{rx:.55,ry:.42,g:[-.3,1,-.2]}).pied(1,.26,-.40,{ry:-.14,g:[.3,.9,-.6]}).main(0,-.30,.07,-.44,[-.95,-.3,.3]).main(1,.36,.50,-.32,[.9,-.3,.6],true).posee('lame',[.62,.30,.06],[-.25,.10,-1],[0,1,0]).objet(M=>{tonneau(M,0,.60,{r:.33,h:.62,ry:.3});bloc(M,-.62,-.02,.34,.40,.18,.36,{ry:.5})})}}
 })
 // Celles-là demandent d'avoir de la compagnie, ou d'avoir pêché.
 Object.assign(P12,{
  cheval:{nom:'Le grand cabré',note:'Ta monture a exigé d’être dessus aussi. Enfin, dessous.',cape:{vent:.22,souffle:1.0,plis:6,phase:.4,creux:1.1},k:.80,dz:-.02,tour:.62,roc:{rz:.84,rx:.84},veut:()=>purse.owned.monture.length>1,
   faire(o,q){q.corps(0,1.665,.02,-.16,.10,-.04).tete(.12,-.10,.03).pied(0,-.235,-.10,{y:.995,rx:.10,ry:.14,g:[-.42,.12,-1]}).pied(1,.235,-.10,{y:.995,rx:.10,ry:-.14,g:[.42,.12,-1]}).main(1,.62,1.02,-.20,[.9,-.25,.35]).lame([.16,1,-.22],[-1,0,.2]).main(0,-.20,.20,-.56,[-.9,-.7,.2]);o.selle=true}},
  compagnon:{nom:'Avec ton compagnon',note:'De vous deux, c’est lui que l’on vient voir.',cape:{vent:-.20,souffle:.30,plis:5,phase:.9},veut:()=>purse.owned.compagnon.length>1,
   faire(o,q){q.corps(.10,.70,.06,-.04,.22,.03).tete(-.10,.34,.06).pied(0,-.10,-.12,{ry:.20,g:[-.2,.1,-1]}).pied(1,.40,.10,{ry:-.40,g:[.35,0,-1]}).main(0,-.42,.05,-.34,[-.9,-.3,.4]).main(1,.50,.42,-.32,[.9,-.45,.3]).lame([.05,-1,-.04],[-1,0,.2]);o.bete=[-.52,-.34,.10]},bosses:[[.64,-.34,.25,.14]]},
  prise:{nom:'La plus belle prise',note:'Elle était grande comme ça. La preuve, en bronze.',cape:{vent:.14,souffle:.24,plis:5,phase:.3},veut:()=>typeof album==='object'&&Object.keys(album).some(k=>k!=='botte'),
   faire(o,q){q.corps(0,.712,.08,.10,.06,0).tete(.10,-.10,.05).pied(0,-.27,-.12,{ry:.26,g:[-.3,0,-1]}).pied(1,.28,.10,{ry:-.36,g:[.3,0,-1]}).main(0,-.36,.24,-.50,[-.9,-.7,.2]).main(1,.36,.24,-.50,[.9,-.7,.2]).objet((M,C)=>poissonner(C,m1.compose(V(0,1.06,-.66),q1.setFromEuler(e1.set(0,PI/2,.05,'YXZ')),V(1,1,1)).clone()))}}
 })
 for(const k in P12)P12[k].cle=k
 // ---- Fondre : le chevalier, ce qui l'accompagne et son rocher, d'un seul tenant ------------------------------------------------------------------------------
 // Les yeux d'un heaume : deux amandes en relief au fond de la fente, sans quoi la statue serait aveugle.
 const regard=(()=>{let g=null;return ()=>{if(g)return g;const M=new Smith();for(const f of [-1,1])M.patch((u,v)=>{const a=tau*u,h=f*.286+.108*v*cos(a),y=.014+(.046*v*sin(a))*(sin(a)>0?.82:1),r=.505+.020*(1-v*v);return [r*sin(h),y,-r*cos(h),1.25]},16,3,hue.bright,{out:[0,0,.6]});return g=M.suitGeometry()}})()
 // Ce qu'il faut avoir lu avant de fondre : une panoplie voyage encore ? on attend.
 E.prete=(look,pose)=>{if(R.software)return true;if(!figurines.pret)return false;let oui=true;for(const n of [wares.armure.items[look.armure]?.coupe,panoplieDe('heaume-'+look.heaume),panoplieDe('ecu-'+look.ecu)])if(n&&!figurines.recettes.has(n)){demander(n);if(figurines.attendues.has(n))oui=false}
  if(pose==='cheval'&&!yard.ready)oui=false;if(pose==='compagnon'){const k=look.compagnon&&look.compagnon!=='seul'?look.compagnon:purse.owned.compagnon.find(q=>q!=='seul');if(k&&!menagerie9.formes.has(k)){vouloirBete(k);oui=false}}return oui}
 function assemblage(spec,n,pas=false){ // n : finesse, 0 la plus fine ; pas : rend la coulée, à finir par petits pas
  const S=P12[spec.pose]||P12.ciel,look={...starter,...spec.look},p=appeler(look),o=neuf(),C=new Coulee(),Id=new T.Matrix4();let H=null,A9=null
  try{
   equip(p,'sword');p.armed=true;S.faire(o,outils(o),{look,spec});if(spec.sansarme)o.lame=o.lame0=null;if(o.selle){H=cabrer(look);H.R.decompose(p.root.position,p.root.quaternion,v1)}tenirPose(p,o)
   if(H){p.hands[0].hand.getWorldPosition(v1);H.s.hold(v1,v1);H.g.updateMatrixWorld(true);C.pose(H.s.m.geometry,Id,{os:osDe(H.s.m),roles:roleCheval})}
   if(o.bete){const k=look.compagnon&&look.compagnon!=='seul'?look.compagnon:purse.owned.compagnon.find(q=>q!=='seul'&&menagerie9.formes.has(q));A9=k?percher(k,...o.bete,[-1.4,1.3,-3]):null;if(A9)C.pose(A9.B.m.geometry,Id,{os:osDe(A9.B.m),roles:roleBete})}
   const G=formes.corps(p,n),plis=p.plis9&&ajustage.formes.get(p.suit.geometry)?{A:p.plis9,C:ajustage.formes.get(p.suit.geometry).C}:null;C.pose(G,Id,{os:p.suit.skeleton.bones.map(b=>b.matrixWorld),plis})
   C.pose(formes.heaume(look.heaume,n),p.worn.heaume.m.matrixWorld);C.pose(regard(),p.head.matrixWorld,{ton:1});const ci=wares.cimier.items[look.cimier];if(ci)C.pose(formes.cimier(ci.kind,look.heaume,n),p.plume.matrixWorld)
   if(o.ecu)C.pose(formes.ecu(look.ecu,look.blason,n),p.shield.matrixWorld);if(o.lame)C.pose(formes.arme(p,'sword',n),p.sword.matrixWorld);else if(p.sheath.visible)C.pose(formes.garde(p,n),p.sheath.children[0].matrixWorld)
   if(o.lame0)C.pose(formes.arme(p,'sword',n),m1.compose(o.lame0.p,viser(q2,o.lame0.d,o.lame0.t),V(1,1,1)).clone())
   if(o.ecu0){v3.copy(o.ecu0.d).negate();v1.crossVectors(o.ecu0.t,v3).normalize();v2.crossVectors(v3,v1);C.pose(formes.ecu(look.ecu,look.blason,n),m1.makeBasis(v1,v2,v3).setPosition(o.ecu0.p).clone())}
   const c=drape(p,S.cape||{},n>1?22:n?40:48,n>1?12:n?22:28);C.pose(c,Id,{uv:c.attributes.uv})
   if(S.k){const K=new T.Matrix4().makeScale(S.k,S.k,S.k).setPosition(0,0,S.dz||0);for(const q of C.L)q.W.premultiply(K)}
   if(S.tour){const K=new T.Matrix4().makeRotationY(S.tour);for(const q of C.L)q.W.premultiply(K)} // une monture se regarde de trois quarts
   const M=new Smith(),f0=fineness;fineness=n>1?.5:.8;try{if(!spec.nu)rocher(M,{bosses:S.bosses||rien,plats:o.selle?rien:o.P.filter(p=>p.y<.26).map(p=>[p.x,p.z-.05]),n:n>1?22:44,...S.roc});for(const f of o.objets)f(M,C,{p,o,n})}finally{fineness=f0}if(M.n)C.pose(M.suitGeometry(),Id)
  }finally{congedier(p);if(H)rendre(H.g,H.s.m);if(A9)rendre(A9.g,A9.B.m)}
  return pas?C:C.forme()
 }
 E.assemblage=assemblage
 // Les pièces se forgent une à une avant la pose : l'assemblage n'a plus qu'à les réunir.
 function* forger13(l){
  const look={...starter,...l},p={look,coupe:wares.armure.items[look.armure]?.coupe||''},ci=wares.cimier.items[look.cimier];if(!modele){congedier(appeler(look));yield}
  for(const n of [1,2])for(const f of [()=>formes.heaume(look.heaume,n),()=>ci&&formes.cimier(ci.kind,look.heaume,n),()=>formes.ecu(look.ecu,look.blason,n),()=>formes.corps(p,n),()=>formes.arme(p,'sword',n)]){const g=f();yield;if(g?.index){arete(g);yield}}}
 // spec.orner(C,finesse,look) : ce que le socle porte de métal ; spec.sol : la hauteur du sol sous la statue, pour l'ombre des creux.
 E.fondre=function*(spec){
  const R0=[];if(!R.software)yield* forger13(spec.look);for(const n of [1,2]){const C9=assemblage(spec,n,true);yield;const G=yield* C9.couler();yield;yield* ombrer(G);yield;let O=null;if(spec.orner){const C=new Coulee();spec.orner(C,n,{...starter,...spec.look});if(C.L.length){O=yield* C.couler();const F=O.attributes.fonte.array;for(let i=0;i<F.length;i+=4){F[i]=.34+.62*F[i+1];F[i+2]=.5}}yield}let F9=souder(G,O);yield;F9=yield* alleger(F9,n>1?spec.loin||13000:spec.pres||33000);R0.push(F9);yield}
  if(typeof document==='object'&&!R.software)yield* broder(spec.look);const [pres,loin]=R0;return {pres,loin,haut:pres.boundingBox.max.y,boite:pres.boundingBox}
 }
 // Un ouvrage sans chevalier : le bloc qui attend, dont seul un heaume sort.
 E.couler=function*(faire,{ombre=true}={}){const C=new Coulee();faire(C);const G=C.forme();yield;if(ombre)yield* ombrer(G);return G}
 // Une seule image de relief, en un seul canal : en haut la plaque (1024 sur 512), dessous la broderie de la cape (256 sur 256).
 const toiler=()=>{if(E.toile)return E.toile;const q=E.toile=new T.DataTexture(new Uint8Array(1024*768),1024,768,T.RedFormat);Object.assign(q,{magFilter:T.LinearFilter,minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true,anisotropy:8});if(E.u)E.u.uDrap12.value=q;return q}
 // L : 1024 sur 512 valeurs, une par point : 255 là où le métal est en relief.
 E.graver=L=>{const q=toiler();q.image.data.set(L.subarray(0,1024*512));q.needsUpdate=true}
 // La broderie : la toile de la cape (capes.js) garde son relief dans son quatrième canal. La statue n'en prend que cela.
 E.broder=broder
 function* broder(look){
  const c=wares.cape.items[look.cape]||wares.cape.items.azur,B=blasons[look.blason]||blasons.croix,S=256,D=new Uint8Array(S*S*4);if(typeof tisser!=='function')return
  yield* tisser(S,{main:c.main,second:c.second??c.main,hem:c.hem,motif:c.motif||'uni',bord:c.bord||bordures[souche12(look.cape)]||null,art:B.art,or:B.color},D);const t9=toiler(),X=t9.image.data;for(let j=0;j<S;j++)for(let i=0;i<S;i++)X[(512+j)*1024+i]=D[(j*S+i)*4+3];t9.needsUpdate=true}

 // ---- La matière ---------------------------------------------------------------------------------------------------------------------------------------------------
 // Celle des armures (mailles, gravures, écailles gardent leur relief), dont la couleur est reprise de zéro. fonte : lumière du creux, arête, ciel, matière imposée.
 const fonteGLSL=`
  uniform vec4 uFonte,uPoli12,uFanal[2];uniform float uMoy12;uniform vec2 uLeve12;uniform sampler2D uDrap12;varying vec3 vFig,vMonde12;varying vec4 vFonte;varying vec2 vDrap12;
  float lis12=0.,gen12=0.,dor12=0.;vec3 pen12=vec3(0.);
  vec3 pierre12(vec3 q,vec3 N,float v){
   float ao=vFonte.x,co=vFonte.y,ciel=vFonte.z,age=uFonte.z,pas=length(fwidth(q)),fin=1.-smoothstep(.0014,.0055,pas),moy=1.-smoothstep(.006,.024,pas),cote=1.-abs(N.y);
   vec4 a=pentu(q*2.3+3.),b=pentu(q*7.1+11.),c=pentu(q*23.),d=vec4(0.,0.,0.,.5);if(pas<.006)d=pentu(q*85.);
   vec3 col=mix(vec3(.56,.435,.285),vec3(.84,.735,.555),clamp(.10+.62*a.w+.42*b.w,0.,1.));col*=.93+.15*c.w;col*=mix(1.,.88+.24*d.w,fin);
   float x=dot(q,vec3(5.3,8.9,3.7))+4.2*a.w+1.5*b.w,ve=pow(1.-abs(sin(x)),18.)*smoothstep(.42,.70,a.w);col=mix(col,vec3(.60,.43,.25),ve*.42);col=mix(col,vec3(.36,.29,.21),smoothstep(.80,.90,d.w)*fin*.55); // veine rousse, pores
   // La gradine du tailleur : de fins sillons parallèles, jamais partout.
   vec3 T9=normalize(cross(N,vec3(.31,.93,.19))+1e-4);float s9=dot(q,T9)*150.+5.*b.w,gr=smoothstep(.50,.66,a.w*.6+b.w*.4)*(1.-smoothstep(.0035,.010,pas))*step(.42,ao);pen12=(c.xyz*.0050+b.xyz*.0040)*moy+d.xyz*.0034*fin+T9*cos(s9)*.17*gr;col*=1.-.07*gr*(.5-.5*sin(s9));
   col=mix(col,vec3(.93,.86,.71),.55*smoothstep(.56,.80,co)*smoothstep(.35,.7,ao));
   col*=mix(vec3(.30,.27,.25),vec3(1.),smoothstep(.12,.80,ao));float coul=pentu(vec3(q.x*15.,q.y*1.05,q.z*15.)+7.).w*.62+pentu(vec3(q.x*39.,q.y*2.2,q.z*39.)).w*.38;col*=1.-.40*age*smoothstep(.54,.72,coul)*smoothstep(.35,.9,cote)*smoothstep(.75,.45,ao);
   float mo=(N.y*.45+.75*(1.-ao)+.9*(b.w-.5)+.4*(c.w-.5)+age*.75-1.06-.20*smoothstep(0.,1.4,q.y)),mk=smoothstep(0.,.14,mo);if(mk>0.){col=mix(col,mix(vec3(.10,.145,.030),vec3(.29,.34,.075),clamp(c.w*.8+mo,0.,1.)),mk*.88);pen12=mix(pen12,c.xyz*.018,mk);}
   lis12=.05*(1.-mk);return col*mix(.72,1.06,clamp(v,0.,1.2));}
  vec3 bronze12(vec3 q,vec3 N,float v,float dore){
   float ao=vFonte.x,co=vFonte.y,ciel=vFonte.z,age=uFonte.z,pas=length(fwidth(q)),fin=1.-smoothstep(.0014,.0055,pas),moy=1.-smoothstep(.006,.024,pas),cote=1.-abs(N.y);
   vec4 a=pentu(q*2.7+2.),b=pentu(q*8.3+5.),c=pentu(q*29.),d=vec4(0.,0.,0.,.5);if(pas<.006)d=pentu(q*95.);
   float frotte=smoothstep(.55,.80,co+.24*(b.w-.5)+.12*(c.w-.5))*smoothstep(.22,.62,ao),creux=1.-smoothstep(.20,.70,ao),coul=pentu(vec3(q.x*17.,q.y*1.2,q.z*17.)+5.).w*.6+pentu(vec3(q.x*44.,q.y*2.6,q.z*44.)).w*.4;
   float vert=clamp(creux*(.25+1.0*b.w)+.85*smoothstep(.55,.70,coul)*smoothstep(.3,.9,cote)*smoothstep(.10,.45,ciel)+.55*smoothstep(.58,.80,a.w*.7+c.w*.3)*max(0.,N.y)*ciel,0.,1.)*age*(1.-frotte);
   vec3 col=mix(mix(vec3(.170,.078,.030),vec3(.355,.175,.070),clamp(.62*a.w+.45*b.w,0.,1.)),vec3(.93,.52,.21),frotte*.88)*mix(.70,1.12,clamp(v,0.,1.3)),vdg=mix(vec3(.085,.27,.215),vec3(.33,.60,.48),clamp(c.w*.65+b.w*.45-.05,0.,1.));lis12=mix(.66,1.,frotte)*(.86+.24*c.w);
   if(dore>.01){float g=dore*smoothstep(.06,.40,ao+.16*(c.w-.5))*(1.-.42*smoothstep(.64,.80,a.w*.45+c.w*.55)*(1.-frotte));vec3 orc=mix(vec3(.90,.47,.085),vec3(1.,.70,.235),clamp(.25+.55*b.w+.5*frotte,0.,1.));col=mix(col,orc*mix(.62,1.10,clamp(v,0.,1.2)),g);lis12=mix(lis12,.93+.07*frotte,g);vert*=1.-.86*g;dor12=g;}
   col=mix(col,vdg*(.45+.6*ao),vert*.86);lis12*=1.-.88*vert;pen12=(c.xyz*.0034+b.xyz*.0042)*moy*(.4+.9*vert)+d.xyz*.0016*fin;return col*mix(.52,1.,smoothstep(.05,.62,ao));}`
 E.matiere=()=>{
  if(E.mat)return E.mat;const vide=new T.DataTexture(new Uint8Array([70]),1,1,T.RedFormat);vide.needsUpdate=true;const u=E.u={uFonte:{value:new T.Vector4(1,1,.55,0)},uDrap12:{value:E.toile||vide},uPoli12:{value:new T.Vector4(.12,1.06,1.2,.75)},uMoy12:{value:.36},uLeve12:{value:new T.Vector2(99,0)},uFanal:{value:[new T.Vector4(0,-9,0,0),new T.Vector4(0,-9,0,0)]}},m=suitMaterial(),avant=m.onBeforeCompile;E.mat=m;m.customProgramCacheKey=()=>'effigie12';m.envMap=mirrorSky||a.cloak?.envMap||null;teindre(m.userData.palette)
  m.onBeforeCompile=S=>{avant(S);Object.assign(S.uniforms,u)
   // Quand il neige (neige.js), le heaume, les épaules et le rocher blanchissent ; ce que le ciel ne voit pas reste nu. Sous la pluie, la pierre fonce.
   const hiver=S.fragmentShader.includes('uEtat12'),neige=hiver?`{vec4 b12=pentu(vFig*5.3+1.),c12=pentu(vFig*19.);float k12=uEtat12.x*smoothstep(.30,.74,N12.y+.30*(b12.w-.5))*smoothstep(.20,.62,vFonte.z);k12=smoothstep(.16,.46,k12-.26*(c12.w-.35));
      if(gen12<.5)diffuseColor.rgb*=1.-.30*uEtat12.z;diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.55,.635,.78),vec3(.80,.85,.92),clamp(c12.w*.7+b12.w*.5,0.,1.)),k12);lis12*=1.-k12;dor12*=1.-k12;pen12=mix(pen12,c12.xyz*.010+b12.xyz*.006,k12);}`:'';if(hiver&&typeof neige12==='object')S.fragmentShader=S.fragmentShader.replace(neige12.glsl.fer,'')
   S.vertexShader=S.vertexShader.replace('varying vec4 vDye;','attribute vec3 repos;attribute vec4 fonte;attribute vec2 drap12;varying vec3 vFig,vMonde12;varying vec4 vFonte;varying vec2 vDrap12;varying vec4 vDye;').replace('vRest=position;','vRest=repos;vFig=position;vFonte=fonte;vDrap12=drap12;if(dye.x>18.5&&dye.x<20.5||dye.x>21.5&&dye.x<23.5||dye.x>15.5&&dye.x<16.5)vPlate=0.;').replace('#include <project_vertex>','#include <project_vertex>\n vMonde12=(modelMatrix*vec4(transformed,1.)).xyz;')
   S.fragmentShader=S.fragmentShader.replace('vec2 mailles(vec3 p,float tour)',fonteGLSL+'\n   vec2 mailles(vec3 p,float tour)')
    .replace('#include <alphatest_fragment>',`#include <alphatest_fragment>
     {float v12=diffuseColor.r;vec3 N12=normalize(inverseTransformDirection(normalize(vNormal),viewMatrix));gen12=vFonte.w>.5?(vFonte.w>2.5?0.:vFonte.w):uFonte.x;
      if(gen12<.5)diffuseColor.rgb=pierre12(vFig,N12,v12);else diffuseColor.rgb=bronze12(vFig,N12,v12,gen12>1.5?vDye.a:0.);
      if(vDrap12.x>=0.&&vDrap12.y<.6665){float l=smoothstep(.30,.66,texture2D(uDrap12,vDrap12).r);diffuseColor.rgb=mix(diffuseColor.rgb*.34,gen12>1.5?vec3(1.,.74,.30):vec3(.98,.66,.34),l);lis12=mix(lis12*.45,.97,l);pen12*=1.-l;}
      // Le fil brodé, galon et emblème : poli dans le bronze, doré dans l'or, plus clair dans la pierre.
      else if(vDrap12.x>=0.){float f=smoothstep(.50,.78,texture2D(uDrap12,vDrap12).r)*smoothstep(.10,.45,vFonte.x);if(gen12<.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.87,.70)*(.55+.45*vFonte.x),f*.42);else{diffuseColor.rgb=mix(diffuseColor.rgb,gen12>1.5?vec3(1.,.70,.24):vec3(.95,.56,.24),f*.86);lis12=mix(lis12,.96,f);}}
      ${neige}
      gloss=0.;laque=false;}`)
    .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
     {vec2 dh=vec2(dot(pen12,dFdx(vFig)),dot(pen12,dFdy(vFig)));if(vDrap12.x>=0.){vec2 dx=dFdx(vDrap12),dy=dFdy(vDrap12);float h0=texture2D(uDrap12,vDrap12).r,net=1.-smoothstep(.006,.022,length(dx)+length(dy));dh+=vec2(texture2D(uDrap12,vDrap12+dx).r-h0,texture2D(uDrap12,vDrap12+dy).r-h0)*.030*(.25+.75*net);}
      vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));specularStrength=gen12<.5?.05:lis12*(.55+.75*dor12);}`)
    .replace('#include <lights_phong_fragment>',`#include <lights_phong_fragment>
     material.specularColor=gen12<.5?vec3(1.):mix(diffuseColor.rgb*2.2,vec3(1.,.93,.80),.35);material.specularShininess=gen12<.5?12.:mix(mix(14.,70.,lis12),120.,dor12*lis12);`)
    .replace('#include <aomap_fragment>',`#include <aomap_fragment>
     {float o=mix(.30,1.,smoothstep(.0,.92,vFonte.x));reflectedLight.indirectDiffuse*=o;reflectedLight.directDiffuse*=mix(1.,o,.45);reflectedLight.directSpecular*=o;}`)
    .replace('#include <opaque_fragment>',`
     {vec3 o=normalize(cameraPosition-vMonde12),w=inverseTransformDirection(normal,viewMatrix);float nv=clamp(dot(w,o),0.,1.),ao=vFonte.x;
      #ifdef USE_ENVMAP
      if(gen12>.5){float p9=dor12*lis12,f=pow(1.-nv,4.),so=smoothstep(.10,.85,ao);vec3 r=reflect(-o,w),m=textureCube(envMap,vec3(flipEnvMap*r.x,r.yz),mix(mix(4.6,2.5,lis12),uPoli12.z,p9)).rgb;
       // Le reflet est pris dans l'arène du jour : plage au soleil ou caverne. On n'en garde que le dessin, à clarté toujours égale ; sinon l'or tourne au crème une fois sur deux.
       m*=clamp(uMoy12/max(.02,dot(.4*textureLod(envMap,vec3(0.,1.,0.),9.).rgb+.15*(textureLod(envMap,vec3(1.,0.,0.),9.).rgb+textureLod(envMap,vec3(-1.,0.,0.),9.).rgb+textureLod(envMap,vec3(0.,0.,1.),9.).rgb+textureLod(envMap,vec3(0.,0.,-1.),9.).rgb),vec3(.34,.46,.20))),0.,4.);
       vec3 q9=m*mix(diffuseColor.rgb*1.55,vec3(1.,.95,.86)*(.35+.65*max(diffuseColor.r,.25)),f*.55)*(.62+.55*f)*mix(.30,1.,so);
       // uPoli12 : ce qui reste de sa couleur propre, la force du reflet, son flou, la part du vrai décor.
       if(p9>.01){float e9=mix(mix(.20,.50,smoothstep(-.80,-.06,r.y)),.98,smoothstep(.06,.78,r.y));
        #if NUM_DIR_LIGHTS > 0
        float c9=max(0.,dot(r,inverseTransformDirection(directionalLights[0].direction,viewMatrix)));e9+=.55*pow(c9,7.)+1.5*pow(c9,60.);
        #endif
        e9*=mix(1.,.45+1.35*min(.80,dot(m,vec3(.34,.46,.20))),uPoli12.w)*mix(.30,1.,so);
        q9=mix(q9,e9*mix(mix(vec3(.80,.31,.055),vec3(1.03,.655,.215),smoothstep(.12,.85,e9)),vec3(1.,.90,.66),smoothstep(1.15,2.6,e9))*(.86+.40*f)*uPoli12.y,p9);}
       outgoingLight=outgoingLight*mix(mix(1.,.60,lis12),uPoli12.x,p9)+q9*lis12*shine*uFonte.y;
       // Un glacis brun reste au fond des creux, à toute heure : c'est lui qui dessine l'or.
       float g9=dor12*max(1.-smoothstep(.16,.74,ao),.9*smoothstep(.46,.27,vFonte.y));outgoingLight=mix(outgoingLight,outgoingLight*vec3(.42,.27,.15)+diffuseColor.rgb*vec3(.030,.016,.006),g9*.88);}
      #endif
      for(int i=0;i<2;i++){vec3 L=uFanal[i].xyz-vMonde12;float d=dot(L,L);L*=inversesqrt(d);float e=max(0.,dot(w,L)),k=uFanal[i].w*uFonte.w/(.35+d);outgoingLight+=diffuseColor.rgb*vec3(1.,.62,.27)*k*(.12+.88*e)*(.35+.65*ao)+vec3(1.,.72,.38)*k*lis12*pow(max(0.,dot(w,normalize(L+o))),mix(10.,60.,lis12))*e*1.3*ao;}
      // Au dévoilement, la lumière monte : sous son bord, le plein jour ; au-dessus, l'ombre du drap ; sur le bord, un filet d'or.
      if(uLeve12.y>.001){float b=uLeve12.x-vFig.y+.07*sin(vFig.x*8.+vFig.z*6.);outgoingLight=mix(outgoingLight,outgoingLight*mix(vec3(.30,.34,.46),vec3(1.),smoothstep(-.34,.16,b))+(diffuseColor.rgb*.7+.12)*vec3(1.,.72,.34)*1.5*exp(-b*b*26.)*(.35+.65*ao),uLeve12.y);}
      float h=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));if(h>1.05)outgoingLight*=(1.05+(1.-exp(-(h-1.05)*.8))*.5)/h;}
     #include <opaque_fragment>`)}
  return m
 }
 // La valeur de chaque teinte (combien elle renvoie de lumière) et ce que l'or y tient : l'armure, le cimier, les galons se dorent ; le drap et le cuir gardent leur brun.
 const teindre=(pal,tout=0)=>{const g=(k,v,d)=>pal[hue[k]].set(v,v,v,d);for(const k in hue)g(k,1,tout);for(const [k,v,d] of [['metal',1,1],['trim',.86,1],['brass',1.12,1],['gold',1.18,1],['cloth',.92,0],['lining',.84,0],['leather',.70,0],['mail',.92,.35],['ink',.30,0],['bright',1.2,1],['plumeA',1.02,1],['plumeB',.94,1],['ivory',1.1,1],['wood',.80,0],['edge',1.15,1],['core',.98,1],['peau',1,0],['camp',.9,0],['lin',.95,0],['laque',.95,1],['noire',.86,1],['crin',.96,.6],['os',1.04,1],['blanche',1.06,1],['ecaille',1,1],['cuir',1,1],['iris',1.2,1]])g(k,v,max(d,tout))}
 E.teindre=teindre
 // k : 'pierre', 'bronze', 'dore'. plein : l'or partout, même sur la cape. motif : ce qui est gravé dans l'armure.
 E.patine=(k,{plein=0,age,motif}={})=>{const m=E.matiere(),r=E.rangs[k]??1;E.u.uFonte.value.x=r;E.u.uFonte.value.z=age??[.62,.62,.34][r];E.u.uFonte.value.y=[1,1.05,1.12][r];teindre(m.userData.palette,plein);if(motif!==undefined)m.userData.motif.value=motif||0;return m}
}
//@@ visite.js
'use strict'
// La visite. Montrer sa ville à un ami : sur le même appareil, par un code à coller, ou depuis la liste des villes laissées par les autres joueurs.
// C'est une troisième partie (parties.js), tenue en mémoire seulement : l'ami marche, achète, joue, change tout s'il veut ; rien de ce qu'il fait ne s'écrit, et la partie d'avant revient intacte.
//   visite.decrire()             ce que ta ville a de personnel, en un objet
//   visite.code()                le même, en texte à coller (promesse)      visite.lire(texte)  l'inverse (promesse ; rien si le code ne vaut rien)
//   visite.ouvrir(v,{film,soi})  v : une ville décrite ; soi : c'est la tienne, l'ami tient ton chevalier       visite.finir()
//   visite.sujets                ce qui fait une ville : visite.sujets.add('biens') pour un module qui garde quelque chose de visible
//   visite.etapes                les plans du film : visite.etapes.push(()=>[{…}]) pour en ajouter ; un plan : {titre,sous,note,t,lieu,oeil,but}
const visite={active:false,soi:false,hote:null,nom:'',film:null,etapes:[],sujets:new Set(['nid','etages','achats','plumes','lauriers','grandtournoi','album']),pecule:100}
{
 const V=visite,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function',copie=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v)),de=n=>(/^[AEIOUYÉÈH]/i.test(n)?'d’':'de ')+n
 V.de=de
 // ---- Une ville en un objet, un objet en un code --------------------------------------------------------------
 V.decrire=()=>{
  const p={};for(const k of V.sujets){const v=partie.volets[k]?.tenir?partie.volets[k].tenir():keep.get(k,null);if(v!==null&&v!==undefined)p[k]=copie(v)}
  const s=p.exploits?.statue;if(s?.look)s.look=armorial12.montre(s.look) // la statue aussi : une figure toute faite, jamais le dessin
  return {v:1,nom:[...purse.name],look:armorial12.montre(myLook()),visage:typeof codeVisage==='function'?codeVisage(visage):'',wins:purse.wins,duels:purse.duels,titre:typeof presente==='object'?presente.monTitre():'',monture:purse.worn.monture,compagnon:purse.worn.compagnon,p}}
 const long=60000,gros=600000 // un code plus long, ou qui se déplie trop, n'est pas lu
 const enTexte=u=>{let s='';for(let i=0;i<u.length;i+=4096)s+=String.fromCharCode(...u.subarray(i,i+4096));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},enOctets=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))
 async function presser(u,Flux){
  const f=new Flux('deflate-raw'),w=f.writable.getWriter();w.write(u).catch(()=>{});w.close().catch(()=>{});const r=f.readable.getReader(),L=[];let n=0
  for(;;){const {done,value}=await r.read();if(done)break;n+=value.length;if(n>gros){r.cancel().catch(()=>{});throw new Error('trop long')}L.push(value)}
  const o=new Uint8Array(n);let i=0;for(const x of L){o.set(x,i);i+=x.length}return o}
 V.enCode=async(marque,o)=>{const u=new TextEncoder().encode(JSON.stringify(o));if(typeof CompressionStream==='function')try{return marque+'1z.'+enTexte(await presser(u,CompressionStream))}catch{}return marque+'1t.'+enTexte(u)}
 V.deCode=async(marque,texte)=>{
  const m=String(texte||'').replace(/\s+/g,'').match(new RegExp(marque+'1([zt])\\.([\\w-]{16,})'));if(!m||m[2].length>long)return null
  try{const u=enOctets(m[2]);return JSON.parse(new TextDecoder().decode(m[1]==='z'?await presser(u,DecompressionStream):u))}catch{return null}}
 V.code=()=>V.enCode('VILLE',V.decrire())
 V.lire=async texte=>propre(await V.deCode('VILLE',texte))
 // Relue avec méfiance : le chevalier passe par le même contrôle que les codes d'ami, et chaque sujet par celui de sa partie, à l'ouverture.
 function propre(o){
  if(!o||typeof o!=='object'||o.v!==1||!o.p||typeof o.p!=='object'||!Array.isArray(o.nom))return null
  const i=n=>clamp(floor(+n||0),0,31),q={name:[i(o.nom[0]),i(o.nom[1])],look:{},wins:clamp(floor(+o.wins||0),0,1023)};for(const k in starter)q.look[k]=wares[k]?.items[o.look?.[k]]?o.look[k]:starter[k];q.look.blason=blasons[o.look?.blason]&&armorial12.sien(o.look.blason)<0?o.look.blason:'croix' // jamais un dessin à la main : seulement une figure toute faite
  if(typeof o.visage==='string'&&o.visage.length<200&&typeof lireVisage==='function')try{const f=lireVisage(o.visage.toUpperCase().replace(/[^0-9A-Z]/g,''));if(f)q.visage=f}catch{}
  const p={};for(const k of V.sujets)if(o.p[k]!==undefined&&o.p[k]!==null)p[k]=copie(o.p[k]);const s=p.exploits?.statue;if(s?.look&&/^mien/.test(s.look.blason))s.look.blason='croix'
  return {v:1,hote:q,duels:max(0,floor(+o.duels||0)),titre:typeof o.titre==='string'?o.titre.slice(0,40):'',p}}
 V.propre=propre
 // ---- Entrer, sortir -------------------------------------------------------------------------------------------
 V.ouvrir=(o,{film=true,soi=false}={})=>{
  const v=o?.hote?o:propre(o);if(!v||V.active||typeof wire==='object'&&wire)return false
  const avant=partie.courante;partie.garder();carnet.oublier()
  const b=copie(purse);b.coins=V.pecule;delete b.reel;carnet.ecrire('v_bourse',b);carnet.ecrire('v_visage',copie(visage))
  if(v.p.biens&&typeof v.p.biens==='object')v.p.biens={...v.p.biens,caisse:0,jour:typeof jour11==='function'?jour11():0} // chez un hôte, aucun loyer à toucher
  for(const [k,t9] of Object.entries(partie.volets))if(!partie.communs.has(k)&&k!=='bourse'){const x=V.sujets.has(k)?v.p[k]:t9.tenir?.();if(x!==undefined&&x!==null)carnet.ecrire('v_'+k,x)}
  Object.assign(V,{active:true,soi,hote:v.hote,nom:knightName(v.hote.name),prenom:firstNames[v.hote.name[0]],titre:v.titre,duels:v.duels,avant})
  partie.entrer('visite');document.body?.classList?.add('visite11')
  if(!roam.active)roam.enter();enseigner(true);signal('visite',{ouverte:true,soi});V.placer({devant:true});if(film)V.tourner(V.plans());else V.accueillir()
  bandeau();return true}
 V.finir=()=>{
  if(!V.active)return false
  if(V.film)V.film.fin(true);V.active=false;enseigner(false);document.body?.classList?.remove('visite11')
  if(V.avant==='libre')partie.sortir();else partie.entrer(V.avant)
  const touches=carnet.oublier().filter(k=>partie.communs.has(k));if(touches.length)partie.relire(touches) // un réglage essayé par l'ami reprend sa place
  bandeau();signal('visite',{ouverte:false});return true}
 // Retour au menu, avec un duel tout prêt derrière, comme à l'ouverture du jeu.
 V.rentrer=()=>veil(()=>{if(!V.finir())return;reset();if(dom&&$('#kit')?.onclick){$('#kit').onclick();accueil.neuf=true;accueil.redire()}})
 // La maison change d'enseigne : ce n'est plus « ta » maison.
 const enseignes=new Map(),sienne=n=>/^Ta maison$/i.test(n)?'Chez '+V.prenom:n.replace(/\b(ta|ton|tes)\b/gi,m=>({ta:'sa',ton:'son',tes:'ses'})[m.toLowerCase()]).replace(/^s/,'S')
 // Une porte dont le nom change tout seul (boîte aux lettres, bâtiment à vendre) garde ce qu'elle dit, tourné pour l'ami.
 function enseigner(oui){
  if(!oui){for(const [d,n] of enseignes)Object.defineProperty(d,'name',n);enseignes.clear();hudKey='';return}
  for(const d of [...doors,...Object.values(rooms),...zones]){const n=Object.getOwnPropertyDescriptor(d,'name');if(!n||enseignes.has(d)||!n.get&&!/\b(ta|ton|tes)\b/i.test(n.value))continue;enseignes.set(d,n);Object.defineProperty(d,'name',n.get?{...n,get(){return sienne(n.get.call(this))}}:{...n,value:sienne(n.value)})}
  hudKey=''}
 // ---- Regarder sans toucher ------------------------------------------------------------------------------------
 const nonTouche=()=>{say(V.soi?'C’est à '+V.prenom+' : on regarde, on ne déplace rien':'Tu es chez '+V.prenom+' : on regarde, on ne déplace rien',2.6);tone(330,247,.16,'triangle',.05)}
 {const avant=openSheet;openSheet=s=>{if(V.active&&s?.mine){nonTouche();return}avant(s)}}
 if(typeof proposer9==='function'){const avant=proposer9;proposer9=q=>{if(V.active){say('Cette porte est encore clouée',2);return}avant(q)}}
 // ---- Se placer --------------------------------------------------------------------------------------------------
 const porte=()=>doors.find(d=>d.id==='logis'),versPlace=d=>{const x=square.x-d.x,z=square.z-d.z,L=hypot(x,z)||1;return [x/L,z/L]}
 V.placer=l=>{
  const sans=f=>{const v=veil;veil=g=>g();try{f()}finally{veil=v}}
  if(l.salle){const k=l.salle,chez=['logis',...Object.keys(devis9)].includes(k),R9=rooms[k];if(roomNow===R9)return
   sans(()=>{if(R9?.bien){if(roomNow)leaveRoom(true);passe=null;const q=biens.liste[R9.bien],p=q.at(0,q.F.bord8-.9);accueil.surPlace(p.x,p.z,q.F.ry+PI);biens.entrer(R9.bien,true);if(k!==q.salle){const o=etages.ouvert;o.push(k);try{etages.aller(k)}finally{o.splice(o.lastIndexOf(k),1)}}}else if(chez){if(!roomNow||!(roomNow===rooms.logis||etages.ouvert.includes(roomNow.k))){if(roomNow)leaveRoom(true);const d=porte();accueil.surPlace(d.x,d.z);enterRoom('logis')}if(k!=='logis')etages.aller(k)}else{if(roomNow)leaveRoom(true);const d=doors.find(o=>o.id===k);if(d)accueil.surPlace(d.x,d.z);enterRoom(k)}})
   if(l.coin){const r=roomNow,q=coinLibre(r);if(q){const w=toWorld(q.x,q.z);a.x=w.x;a.z=w.z;here={x:q.x,z:q.z};l.h=atan2(q.x-r.x,q.z-(r.z-(r.zoom||7.4)*.9));for(const g of a.legs){g.px=null;g.swing=null}a.cape.reset?.()}else l.h=0;a.h=gateAngle+l.h}else a.h=gateAngle+PI;return}
  if(roomNow){sans(()=>leaveRoom(true));passe=null} // sans quoi il marcherait encore vers la porte qu'il vient de passer
  if(l.devant){const d=porte(),[nx,nz]=versPlace(d);if(l.coin){const c=l.cote||1,q=settle({x:d.x+nx*1.25-nz*1.9*c,z:d.z+nz*1.25+nx*1.9*c});l.h=atan2(-nx,-nz);accueil.surPlace(q.x,q.z,l.h)}else{accueil.surPlace(d.x+nx*2.6-nz*1.5,d.z+nz*2.6+nx*1.5,atan2(nx,nz));yaw=gateAngle+atan2(nx,nz);pitch=.14;zoom=7.06}return}
  accueil.surPlace(l.x,l.z,l.h??PI)}
 // Un coin de la salle où il tient sans rien toucher, sur le côté : la pièce passe avant lui.
 const coinLibre=r=>{for(const [u,v] of [...(r.bien?[[.16,-.06],[-.16,-.06],[0,.04]]:[]),[.31,-.2],[-.31,-.2],[.33,.02],[-.33,.02],[.24,-.3],[-.24,-.3],[0,-.3],[0,-.1]]){const p={x:r.x+u*r.w,z:r.z+v*r.d},q=settle({...p},.55);if(hypot(q.x-p.x,q.z-p.z)<.03)return p}return null}
 // Le cercle à ses pieds sert au jeu, pas au film.
 const cercle=oui=>{const o=a.rond11??=a.shadow.children.find(o=>o.geometry?.type==='RingGeometry')||{};o.visible=oui}
 // ---- Le film : ce que la ville a de personnel, plan après plan ---------------------------------------------------
 const doux=u=>u*u*(3-2*u),large=()=>clamp(1.34/max(.4,camera.aspect),1,1.85)
 // Tour d'une salle : l'œil glisse d'un côté à l'autre, du côté où le mur s'efface.
 V.tourSalle=(r,{p=r.dehors?.86:.47,R=r.dehors?9.4:(r.zoom||7.4)*1.16,de:h0=-.55,a:h1=.5,y=.95}={})=>({oeil:u=>{const h=PI+mix(h0,h1,doux(u)),q=R*large()*(1.04-.12*u);return [r.x+sin(h)*cos(p)*q,y+sin(p)*q,r.z+cos(h)*cos(p)*q]},but:()=>[r.x,y,r.z]})
 // Une façade : on cherche d'où elle se voit vraiment. Un arbre, un étal ou le mur d'en face peuvent être devant ; l'œil prend alors le biais, au ras des branches.
 V.facade=(x,z,nx,nz,{loin=8.8,pres=5.4,haut=2.5,y0=2.1,y1=1.75}={})=>{
  const tx=-nz,tz=nx,arbre=(X,Z,Y)=>Y>2.3&&typeof tilleul==='object'&&hypot(X-tilleul.x,Z-tilleul.z)<5.4,point=(f,L)=>[x+(nx*cos(f)+tx*sin(f))*L,z+(nz*cos(f)+tz*sin(f))*L]
  const vues9=[[0,1.3],[-1.9,1.5],[1.9,1.5],[0,2.9],[-1.4,3.6],[1.4,3.6]],note=(f,L,y)=>{const [X,Z]=point(f,L);if(!clearView(X,Z,y,.25))return -9;let n=0;for(const [c,h] of vues9){const BX=x+tx*c+nx*.7,BZ=z+tz*c+nz*.7;let ok=1;for(let i=1;i<14&&ok;i++){const k=i/14,a9=mix(X,BX,k),c9=mix(Z,BZ,k),e=mix(y,h,k);if(k<.86&&!clearView(a9,c9,e)||arbre(a9,c9,e))ok=0}n+=ok}
   // Un tronc en plein cadre gâte la vue, même s'il ne cache pas la porte.
   if(typeof tilleul==='object'){const D=hypot(tilleul.x-X,tilleul.z-Z),e=abs(angleDiff(atan2(tilleul.x-X,tilleul.z-Z),atan2(x-X,z-Z)));if(D<L+2)n-=3.4*clamp(1.25-(e-Math.atan(1.7/D))/.42)}
   return n-abs(f)*.45}
  let best=null,top=-99;for(let f=-1.2;f<=1.21;f+=.15)for(let L=loin;L>=pres-.01;L-=.85){const n=note(f,L,y0)+L*.06;if(n>top){top=n;best=[f,L]}}
  const [f0,L0]=best;let f1=f0,L1=L0;for(const [e,m] of [[-.42,-1.9],[.42,-1.9],[-.26,-1.3],[.26,-1.3],[-.14,-.8],[.14,-.8]]){const f=f0+e,L=max(4,L0+m);if([.35,.7,1].every(k=>note(mix(f0,f,k),mix(L0,L,k),y1)>top-2.2-L0*.06)){f1=f;L1=L;break}}
  return {vue11:top,oeil:u=>{const k=doux(u),[X,Z]=point(mix(f0,f1,k),mix(L0,L1,k)*mix(1,large(),.35));return [X,mix(y0,y1,k),Z]},but:()=>[x+nx*.3,haut,z+nz*.3]}}
 const compte=(n,un,des)=>n+' '+(n>1?des:un)
 V.plans=()=>{
  const qui=V.nom,L=[],d=porte(),[nx,nz]=versPlace(d),pieces=['logis',...etages.ouvert.filter(k=>rooms[k])],pose9=k=>(k==='logis'?nid.pose:nid.salles?.[k]||[]).length,total=pieces.reduce((s,k)=>s+pose9(k),0),w=purse.worn
  L.push({titre:'La ville '+de(V.prenom),sous:'Heaumebourg',t:5.6,lieu:{x:.2,z:60.2,h:0},oeil:u=>{const k=doux(u);return [mix(-7.5,5.5,k),mix(14.5,9.5,k)*mix(1,large(),.5),mix(49.5,52.5,k)]},but:u=>[0,mix(.6,1.8,u),mix(67,69,u)]})
  L.push({titre:qui,sous:V.titre||'Chevalier de Heaumebourg',note:V.soi||V.hote.wins?compte(V.soi?purse.wins:V.hote.wins,'victoire','victoires')+(V.duels?' en '+compte(V.duels,'duel','duels'):''):'',t:5.4,lieu:{x:.2,z:60.2,h:0},geste:'salut',qui:true,
   oeil:u=>{const h=PI+mix(-.62,.5,doux(u)),q=mix(4.7,3.7,doux(u))*mix(1,large(),.7);return [.2+sin(h)*q,mix(1.15,1.5,u),60.2+cos(h)*q]},but:()=>[.2,1.3,60.2]})
  // Sa monture, puis sa maison. Chez un autre, la monture resterait la tienne : on passe.
  if(V.soi&&w.monture&&w.monture!=='pied'&&wares.monture.items[w.monture])L.push({titre:wares.monture.items[w.monture].name,sous:'Sa monture',t:4.8,lieu:{x:-5.4,z:60.6,h:.55},qui:true,debut(){mountUp(a,w.monture,true)},fin(){dismount(a,true)},
   oeil:u=>{const h=PI+mix(.95,.1,doux(u)),q=mix(6.4,5.3,doux(u))*mix(1,large(),.7);return [-5.4+sin(h)*q,mix(1.3,1.9,u),60.6+cos(h)*q]},but:()=>[-5.4,1.65,60.6]})
  // Il se tient à sa porte, du côté où l'œil ne passe pas : sinon son heaume emplit l'image.
  const F9=V.facade(d.x,d.z,nx,nz),loin9=c=>min(...[0,.5,1].map(u=>{const e=F9.oeil(u);return hypot(e[0]-d.x-nx*1.25+nz*1.9*c,e[2]-d.z-nz*1.25-nx*1.9*c)}))
  // Tablette et téléphone couché : le pignon entier, la porte bleue, le grand arbre au bord. Debout, l'image est trop étroite : l'œil cherche sa place.
  const G9=camera.aspect>1.15?{oeil:u=>{const k=doux(u),q=mix(1,large(),.35),x=mix(3.5,2.3,k)*q,z=mix(7.3,5.9,k)*q;return [d.x-nz*x+nx*z,mix(1.75,1.1,k),d.z+nx*x+nz*z]},but:()=>[d.x+nz*.3+nx*.2,3,d.z-nx*.3+nz*.2]}:F9
  L.push({titre:'Sa maison',sous:compte(pieces.length,'pièce','pièces')+(total?' · '+compte(total,'meuble','meubles'):''),t:4.8,lieu:{devant:true,coin:true,cote:G9!==F9?-1:loin9(1)>=loin9(-1)?1:-1},geste:'salut',devant:true,...G9})
  const titres={logis:'La grande salle',cour:'La cour close'};for(const k of pieces){const r=rooms[k],n=pose9(k);L.push({titre:titres[k]||devis9[k]?.titre||r.name,sous:n?compte(n,'objet choisi','objets choisis'):'Une page encore blanche',t:5.2,lieu:{salle:k,coin:true},geste:'salut',...V.tourSalle(r)})}
  for(const f of V.etapes)try{L.push(...f()||[])}catch(e){if(!dom)throw e;console.error('visite',e)}
  return L}
 // ---- Les bâtiments (biens.js) : la façade à ses couleurs, puis la pièce la plus garnie -----------------------------
 if(typeof biens==='object'){
  const recul12={pont:[13,3.9],tour:[17,3.7],hotel:[13.5,4.1],grange:[13,3.2],halle:[14,3.4],moulin:[12,4.6]} // d'où l'on voit chacun en entier, et où porter les yeux
  V.sujets.add('biens');const vente=biens.proposer,achat=biens.acheter;biens.proposer=id=>{if(V.active){nonTouche();return}return vente(id)};biens.acheter=id=>V.active?false:achat(id)
  V.etapes.push(()=>{
   const L=[];for(const id of biens.miens()){
    const b=biens.liste[id],F=b.F,n=F.at(0,-1),nx=n.x-F.X,nz=n.z-F.Z,[loin,haut]=recul12[id]||[12.5,3.6],vue=V.facade(F.X,F.Z,nx,nz,{loin,pres:loin*.62,haut,y0:2.6,y1:2.2}),pose9=k=>(nid.salles?.[k]||[]).length,k=Object.keys(b.pieces).sort((x,y)=>pose9(y)-pose9(x)||(y===b.salle)-(x===b.salle))[0]
    const c=[1,-1].map(c=>[c,min(...[0,.5,1].map(u=>{const e=vue.oeil(u);return hypot(e[0]-F.X-nx*1.6+nz*1.9*c,e[2]-F.Z-nz*1.6-nx*1.9*c)}))]).sort((x,y)=>y[1]-x[1])[0][0]*(id==='grange'?-1:1),q=b.at(1.9*c,-1.6) 
    L.push( // devant la grange, l'autre côté est pris par les cibles
     {titre:b.nom,sous:b.lieu||'Un bâtiment à '+V.prenom,note:usages11[biens.a[id].usage]?.nom==='Chez toi'?'':usages11[biens.a[id].usage]?.nom||'',t:4.4,lieu:{x:q.x,z:q.z,h:F.ry},devant:true,...vue},
     {titre:rooms[k].name||b.nom,sous:b.nom,t:4.8,lieu:{salle:k,coin:true},geste:'salut',...V.tourSalle(rooms[k])})}
   return L})
 }
 // ---- L'écran du film --------------------------------------------------------------------------------------------
 let E=null
 const ecran=()=>{
  if(E||!dom)return E;const o=make('div','');o.id='film11';o.hidden=true;const carton=make('div','carton11'),petit=make('small','',''),grand=make('strong','',''),note=make('p','','');carton.append(petit,grand,note)
  const points=make('div','points11'),suivant=button('Suivant',()=>V.film?.suivant(),'gold'),passer=button('Se promener',()=>V.film?.fin());const bas=make('div','bas11');bas.append(points,passer,suivant);o.append(make('i','bande11 haut'),make('i','bande11 bas'),make('i','noir11'),carton,bas);o.setAttribute('role','region');o.setAttribute('aria-label','Visite guidée')
  document.body.append(o);o.addEventListener('click',e=>{if(e.target.tagName!=='BUTTON')V.film?.suivant()});if(typeof manette==='object')manette.plans.unshift(()=>V.film&&!o.hidden?o:null);return E={o,petit,grand,note,points,carton}}
 V.tourner=L=>{
  if(!L.length)return V.accueillir();ecran();let i=-1,p=null,s=0,change=false
  const fondu=f=>{if(!E||typeof setTimeout!=='function'){f();return}change=true;E.o.classList.add('fondu11');setTimeout(()=>{if(!V.film)return;f();setTimeout(()=>{E.o.classList.remove('fondu11');change=false},140)},i<0?0:300)}
  // Personne ne passe entre l'œil et ce qu'il regarde : un habitant sur le trajet s'efface le temps du plan.
  const passants11=(c,h)=>{if(roomNow)return;for(const n of folk){const X=(h?h.x:c[0])-c[0],Z=(h?h.z:c[2])-c[2],L=X*X+Z*Z||1,k=clamp(((n.x-c[0])*X+(n.z-c[2])*Z)/L),d=hypot(n.x-c[0]-X*k,n.z-c[2]-Z*k);if(hypot(n.x-c[0],n.z-c[2])<2.4||h&&(d<1.35||hypot(n.x-h.x,n.z-h.z)<1.7))n.hors11=true;else delete n.hors11}}
  const heure=mood,lueur=()=>{const [k,n]=moodGoal();lens.dusk=k;lens.night=n};mood='soir';cercle(false)
  const montrer=()=>{p=L[i];s=0;V.placer(p.lieu);lueur();pastime=F.jeu;p.debut?.();if(p.geste==='salut')a.salute=1.1;hudKey=''
   if(E){E.petit.textContent=p.sous||'';E.grand.textContent=p.titre;E.note.textContent=p.note||'';E.points.replaceChildren(...L.map((_,j)=>make('i',j===i?'ici':j<i?'vu':'')));E.carton.classList.remove('entre11');void E.carton.offsetWidth;E.carton.classList.add('entre11')}
   tone([392,440,523,587][i%4],[523,587,659,784][i%4],.5,'sine',.03)}
  const F=V.film={L,get i(){return i},get plan(){return p},
   suivant(){if(change)return;if(i+1>=L.length){F.fin();return}fondu(()=>{p?.fin?.();i++;montrer()})},
   fin(sec){if(V.film!==F)return;V.film=null;pastime=null;mood=heure;cercle(true);for(const n of folk)delete n.hors11;p?.fin?.();hudKey='';document.body?.classList?.remove('tourne11');if(E){E.o.hidden=true;E.o.classList.remove('fondu11')}if(!sec)veil(()=>{if(V.active){V.placer({devant:true});lueur();V.accueillir()}})},
   jeu:{kind:'visite',label:'',time:0,step(d){if(!p||change)return;s+=d;a.h+=angleDiff(gateAngle+(p.lieu.h??0),a.h)*min(1,d*6);if(s>=p.t)F.suivant()},
    key(k){if(k==='leave')F.fin();else F.suivant()},end(){F.fin(true)},
    oeil(){if(!p)return false;const u=clamp(s/p.t),c=p.oeil(u),b9=p.but(u),C=toWorld(c[0],c[2]),B=toWorld(b9[0],b9[2]);camera.position.set(C.x,c[1],C.z);camera.lookAt(B.x,b9[1],B.z);passants11(c,p.qui||p.devant?here:null);return true}}}
  document.body?.classList?.add('tourne11');if(E)E.o.hidden=false;fondu(()=>{i=0;montrer()})}
 V.accueillir=()=>say(V.soi?'Promène-toi : rien ne change la partie '+de(V.prenom):'Te voilà en visite. Entre, c’est ouvert',4.2)
 // ---- Le bandeau : où l'on est, et la sortie ---------------------------------------------------------------------
 let B=null
 function bandeau(){
  if(!dom)return;if(!B){B=make('div','');B.id='chez11';const t9=make('span','','');B.append(t9,button('Terminer',()=>V.rentrer()));document.body.append(B)}
  B.hidden=!V.active;if(V.active)B.firstChild.textContent='En visite chez '+V.prenom}
 // ---- L'hôte t'attend devant sa porte ------------------------------------------------------------------------------
 label.hote='ton hôte'
 {const avant=roster;roster=()=>{const L=avant();if(!V.active||V.soi)return L;L.unshift({id:'hote',kind:'hote',k:V.hote,code:encodeKnight(V.hote)});return L.slice(0,5)}}
 {const avant=seat;seat=d=>{avant(d);if(!V.active||V.soi)return;const p=crew.find(p=>p.id==='hote');if(p&&p.chez11!==V.hote){p.chez11=V.hote;const q=porte(),[nx,nz]=versPlace(q);p.home=[q.x+nx*2.2+nz*1.7,q.z+nz*2.2-nx*1.7,atan2(nx,nz)];const w=toWorld(p.home[0],p.home[1]);Object.assign(p,{x:w.x,z:w.z,h:gateAngle+p.home[2]});p.root.position.set(p.x,0,p.z);for(const l of p.legs){l.px=null;l.swing=null}}}}
 const mots=['Bienvenue chez moi ! Entre, la porte est ouverte.','Fais le tour. J’ai tout posé moi-même.','Tu as vu la grande salle ? J’y ai passé des heures.']
 {const avant=roam.meet;let n=0;roam.meet=p=>{if(p?.kind!=='hote')return avant(p);p.salute=a.salute=1.1;greeted=t;signal('salute',{});speak(p.name,mots[n++%mots.length],[['Faire le tour de la maison',()=>V.tourner(V.plans().slice(2))],['Défier sa copie',()=>challenge(p.knight)],['Merci',null]])}}
 // Un duel commencé pendant la visite, une page qui se ferme : la visite reste une visite, et ne laisse rien derrière elle.
 listeners.push(name=>{if(name==='round'&&V.film)V.film.fin(true);if(name==='town'||name==='round')bandeau()})
}
//@@ amis.js
'use strict'
// Avec un ami : la page du menu qui réunit tout ce qui se partage.
//   · Jouer en ligne : es-tu relié, oui ou non, et pourquoi ; qui a le jeu ouvert en ce moment, un défi en direct d'un toucher ; et l'invitation, en trois étapes.
//   · Montrer sa ville, ici : l'appareil passe de main en main, un petit film guide, puis l'ami se promène (visite.js).
//   · Visiter la ville d'un autre : celles que les joueurs ont laissées, ou un code à coller.
// Et, dans les Réglages, la sauvegarde : où elle est gardée, et un code pour la reprendre ailleurs.
const amis={note:'',tape:'',code:'',partage:null,etatPartage:null,editeur:false,renomme:false}
// Le bandeau : tout ce qui vient des autres se lit au même endroit, partout dans le jeu. on : la page sait l'afficher (sinon, la question passe par la conversation : direct.js).
const bandeau15={on:false,mot:null,arrives:new Map(),plustard:new Set(),peindre(){}} // plustard : ceux que l'on ne veut pas défier maintenant
{
 // Le jeu a sa propre adresse (site19) : pas de compte, un lien suffit, et chacun arrive dans le salon que ce lien nomme (salon19).
 const seul19=globalThis.site19===true,salon19=()=>globalThis.salonSite19?.ici?.code||''
 const A=amis,V=visite,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function'
 const etats={menu:'au menu',ville:'en ville',duel:'en plein duel',visite:'en visite',fin:'sort d’un duel',cote:'a posé son appareil'},ou=o=>o.absent?'sa liaison saute':etats[o.etat]||(o.town?'en ville':'dans le jeu')
 const copier=async(texte,bien)=>{try{await navigator.clipboard.writeText(texte);A.note=bien;A.code=''}catch{A.note='Garde le doigt sur le code pour le copier.';A.code=texte}accueil.redire()}
 // Le menu se ferme, le rideau tombe, et l'on est ailleurs.
 const partirVers=fn=>{oldPause=false;$('#menu').close();veil(fn)}
 A.montrer=()=>partirVers(()=>{if(!V.ouvrir(V.decrire(),{soi:true}))say('Termine d’abord ce duel',2)})
 A.visiter=async code=>{const v=await V.lire(code);if(!v){A.note='Ce code de ville n’est pas entier. Demande-lui de le copier encore.';accueil.redire();return false}partirVers(()=>V.ouvrir(v,{soi:false}));return true}
 A.ouvre='';A.ville=async id=>{if(A.ouvre)return false;A.ouvre=id;accueil.redire();const c=await colis15.demander(id);A.ouvre='';if(wire||call?.s==='oui')return false;if(!c){A.note='Sa ville n’a pas répondu. Essaie encore dans un instant.';accueil.redire();return false}return A.visiter(c)}
 // On reste où l'on est : le bandeau attend sa réponse, et le duel part dès qu'il dit oui.
 A.defier=(peer,k)=>{if(online.has(peer)&&!(call?.s==='ask'&&call.to===peer))invite(peer,k)}
 // Es-tu relié ? Se voir demande d'être invité par son adresse et connecté à son compte ; un lien public laisse jouer, mais seul. feu : la lanterne (vert, orange, rouge, éteint).
 // Sur le site, les appareils se parlent directement. Certains réseaux ne laissent entrer personne : le jeu passe alors par une borne publique (ici.voie, ici.ms). Si même cela échoue (ici.refus), on le dit, au lieu de laisser attendre.
 const bloque19=()=>seul19&&!online.size&&Date.now()-(globalThis.salonSite19?.ici?.refus||0)<12e4
 const voie19=()=>{const q=seul19&&globalThis.salonSite19?.ici;return !q||!q.voie?'':q.voie==='direct'?'Liaison directe, d’un appareil à l’autre.':'Liaison par un relais : '+(q.ms<70?'vive':q.ms<160?'bonne':'un peu lente')+' ('+q.ms+' ms).'}
 const lent=()=>Date.now()-liaison13.de>7000,relie15=()=>bloque19()?['orange','Vos réseaux ne se parlent pas','Ton ami a bien ouvert le lien. Passez tous les deux en wifi, puis rouvrez le jeu.']:seul19&&Date.now()-(A.copie19||0)<25000&&!online.size?['vert','Ton lien est copié !','Colle-le dans un message : ton ami l’ouvre, et il est là.']:({
  ouverte:seul19&&!salon19()?['','Personne n’est relié','Envoie ton lien : ton ami l’ouvre, et il est là.']:['vert','Tu es relié',online.size?voie19():presents15.moi.size?'Tes amis te verront dès qu’ils ouvriront le jeu.':seul19?'Ton ami apparaît ici dès qu’il ouvre ton lien.':'Il n’y a personne d’autre pour l’instant.'],
  attente:['orange','Le jeu cherche les autres…',lent()?seul19?'C’est long. Vérifie ton réseau.':'C’est long. Si tu es venu par un lien ouvert à tous, ou sans compte Claude, tu joues de ton côté.':''],
  coupee:['orange','La liaison a sauté','Le jeu la rattrape tout seul. Vérifie ton wifi si cela dure.'],
  fermee:liaison13.code==='revoked'?['rouge','Tu n’es plus relié','Ton accès vient de changer. Ferme le jeu et rouvre-le.']:['rouge','Tu joues de ton côté',seul19?'La liaison entre joueurs n’a pas pu s’ouvrir. Recharge la page quand tu as du réseau.':'Tu es venu par un lien ouvert à tous, ou sans compte Claude : les autres ne te voient pas.'],
  absente:['','Pas de joueurs ici','Pour jouer à deux, va à l’adresse du jeu.']})[liaison13.etat]
 const peutInviter=()=>!!A.partage&&A.etatPartage?.action!=='copy'&&A.etatPartage?.action!=='export'
 // Trois étapes, trois images. Les mêmes mots pour qui invite et pour qui voudrait l'être.
 const etapes15=()=>seul19?peutInviter()?[['lettre','Envoie ton lien','Touche le bouton : il part par message, comme tu veux.'],['ecran','Il ouvre le lien','Rien à installer, aucun compte. Toi, garde le jeu ouvert.'],['duel','Défie-le','Une sonnerie, son nom s’allume ici. Touche « Défier ».']]:[]
  :liaison13.etat==='fermee'&&liaison13.code!=='revoked'?[['lettre','Donne ton adresse','Envoie à ton ami l’adresse mail de ton compte Claude.'],['ecran','Il t’invite','Dans son jeu : « Avec un ami », puis « Inviter un ami ».'],['duel','Ouvre son message','Ce lien-là vous relie. Son nom s’allume ici.']]
  :peutInviter()?[['lettre','Invite-le','Touche le bouton et écris son adresse mail. Un simple lien ne suffit pas.'],['ecran','Il ouvre le jeu','Avec le message qu’il reçoit et son compte Claude. Toi, garde le jeu ouvert.'],['duel','Défie-le','Une sonnerie, son nom s’allume ici. Touche « Défier ».']]
  :A.editeur?[['lettre','Invite-le','Avec le bouton « Partager » de Claude, autour du jeu : écris son adresse mail. Un simple lien ne suffit pas.'],['ecran','Il ouvre le jeu','Avec le message qu’il reçoit et son compte Claude. Toi, garde le jeu ouvert.'],['duel','Défie-le','Une sonnerie, son nom s’allume ici. Touche « Défier ».']]
  :liaison13.etat==='ouverte'?[['ecran','Donnez-vous rendez-vous','Ton ami ouvre le jeu en même temps que toi, chacun chez soi.'],['duel','Défie-le','Une sonnerie, son nom s’allume ici. Touche « Défier ».']]:[]
 // Les deux rangées de noms viennent en vue, sans chasser la ligne qui les coiffe.
 const voirNom15=()=>{const L=[...document.querySelectorAll('.dit11 .rang9')],l=L[0]?.closest('.defile9');if(!l)return;const z=l.getBoundingClientRect(),bas=L.at(-1).getBoundingClientRect().bottom-z.bottom+44,haut=L[0].previousElementSibling.getBoundingClientRect().top-z.top-18;if(bas>0)l.scrollBy({top:min(bas,haut),behavior:'smooth'})}
 // ---- La page ---------------------------------------------------------------------------------------------------
 accueil.medailles.push(['amis','Avec un ami'])
 accueil.vues.amis={titre:'Avec un ami',corps(o){
  const {el2,bouton,bruit}=o,carte=(k,titre,texte,...suite)=>el2('section','carte11 '+k,make('i','image11'),el2('div','dit11',make('h3','',titre),make('p','',texte),...suite)),rang=(nom,sous,...b)=>el2('div','rang11',el2('span','',make('strong','',nom),make('small','',sous)),...b)
  // Ceux qui sont là : le nom de leur chevalier, où ils en sont, et le défi.
  const enLigne=[...online].map(([id,q])=>{const demande=call?.s==='ask'&&call.to===id,b=bouton('puce or11 defier15',()=>{bruit('combattre');A.defier(id,q.k)},demande?'On attend…':'Défier');b.disabled=demande||!libre15(q)
   return rang(knightName(q.k.name),[ou(q),q.k.wins?q.k.wins+(q.k.wins>1?' victoires':' victoire'):''].filter(Boolean).join(' · '),b)})
  if(presents15.moi.size)enLigne.push(rang('Toi, sur un autre appareil',seul19?'La liaison marche. Pour un duel, il faut un autre joueur.':'La liaison marche. Pour un duel, il faut deux comptes.'))
  if(!shareMe&&liaison13.etat!=='fermee'&&liaison13.etat!=='absente')enLigne.push(rang('Ton chevalier est caché','Tes amis ne te voient pas arriver.',bouton('puce or11',()=>{bruit('reglage');shareMe=true;keep.set('partage',true);announce();accueil.redire()},'Me montrer')))
  const [feu,titre15,suite15]=relie15(),lanterne=el2('div','relie15 '+feu,make('i',''),el2('div','',make('strong','',titre15),suite15?make('small','',suite15):null));lanterne.setAttribute('role','status')
  const E15=online.size?[]:etapes15(),marches=E15.length?el2('ol','etapes15',...E15.map(([image,quoi,comment],i)=>el2('li',image,make('i',''),el2('div','',make('b','',(i+1)+'. '+quoi),make('span','',comment))))):null
  // Le nom sous lequel les autres me voient : un prénom et un surnom, chacun dans sa rangée (« rang9 » : onglets.js la fait glisser, et garde en vue celui qui est choisi). Chacun prend le sien ; le jeu ne lit ni ne montre jamais celui du compte.
  const rangee15=k=>{const r=el2('div','rang9',...(k?epithets:firstNames).map((n,i)=>{const ici=purse.name[k]===i,b=bouton('puce'+(ici?' or11':''),()=>{bruit('reglage');purse.name[k]=i;savePurse();announce();accueil.redire()},n);b.setAttribute('aria-pressed',ici);return b}));r.setAttribute('role','group');r.setAttribute('aria-label',k?'Surnom':'Prénom');return r}
  const monNom=liaison13.etat==='absente'?[]:[rang('Ton nom : '+knightName(purse.name),A.renomme?'Un prénom, un surnom : fais glisser, et touche.':'Donne à ton chevalier un nom que tes amis reconnaîtront.',bouton('puce or11',()=>{bruit('reglage');A.renomme=!A.renomme;accueil.redire();if(A.renomme)later(voirNom15,60)},A.renomme?'C’est bon':'Changer')),...(A.renomme?[rangee15(0),rangee15(1)]:[])]
  const depuis=at=>{const j=floor((Date.now()-at)/864e5);return !at||j<0?'':j?'il y a '+j+(j>1?' jours':' jour'):'aujourd’hui'}
  const L=[...villes.values()].sort((x,y)=>y.at-x.at).slice(0,8).map(q=>rang('La ville '+V.de(firstNames[q.k.name[0]]),['laissée '+depuis(q.at),q.k.wins?q.k.wins+(q.k.wins>1?' victoires':' victoire'):''].filter(Boolean).join(' · '),bouton('puce or11',()=>{bruit('destination');A.visiter(q.code)},'Visiter')))
  // Ceux qui jouent en ce moment et dont la ville n'est pas en ligne : elle se demande à eux.
  for(const [id,q] of online)if(q.ville&&!(q.by&&villes.has(q.by))){const prend=A.ouvre===id,b=bouton('puce or11',()=>{bruit('destination');A.ville(id)},prend?'On y va…':'Visiter');b.disabled=!!A.ouvre||!!q.absent||['visite','cote'].includes(q.etat)||q.vers?.s==='go';L.unshift(rang('La ville '+V.de(firstNames[q.k.name[0]]),'joue en ce moment'+(q.k.wins?' · '+q.k.wins+(q.k.wins>1?' victoires':' victoire'):''),b))}
  const champ=make('input','');champ.type='text';champ.placeholder='Colle ici le code de sa ville';champ.autocomplete='off';champ.spellcheck=false;champ.setAttribute('aria-label','Code de la ville d’un ami');champ.value=A.tape;champ.oninput=()=>A.tape=champ.value
  const lien=peutInviter()?bouton('gold11 inviter',()=>{bruit('ouvre');A.partage.set({open:!A.ouvert})},online.size?'Inviter un autre ami':'Inviter un ami'):!seul19&&liaison13.etat==='fermee'&&liaison13.code!=='revoked'?bouton('gold11 inviter',()=>{bruit('choix');copier('Invite-moi dans Les Heaumes avec mon adresse mail : … (celle de mon compte Claude). Dans ton jeu, touche « Avec un ami », puis « Inviter un ami ». Un simple lien ne suffit pas pour jouer ensemble.','Le message est copié. Colle-le à ton ami, avec ton adresse.')},'Copier un message pour lui'):null
  // Dans la page de Claude, il faut un compte et une adresse mail. À l'adresse du jeu, un lien suffit.
  if(!seul19&&!online.size&&typeof plein19==='object'&&plein19.adresse)monNom.unshift(rang('Plus simple : l’adresse du jeu','Là-bas, un lien suffit pour jouer à deux. Ta partie te suit.',plein19.aller('puce or11','Y aller')))
  // Le salon où l'on est entré par un lien se garde d'un jour à l'autre ; on en sort d'un geste.
  if(seul19&&salon19()&&liaison13.etat!=='fermee')monNom.push(rang('Ton salon','Tous ceux qui ont ce lien s’y retrouvent, aujourd’hui comme demain.',bouton('puce',()=>{bruit('retour');globalThis.salonSite19.ici.quitter();accueil.redire()},'Quitter')))
  const E11=peutInviter()?A.etatPartage:{},attend=E11.badge?rang(E11.badge,'Quelqu’un t’attend peut-être.',bouton('puce or11',()=>{bruit('ouvre');A.partage.set({open:true})},'Voir')):null,frein=E11.disabled?make('p','note11',E11.disabled):null;if(lien&&frein)lien.disabled=true
  const note=A.note?make('p','note11',A.note):null,code=A.code?el2('textarea','code11'):null;if(code){code.readOnly=true;code.value=A.code;code.onclick=()=>code.select()}
  return el2('div','amis11',
   el2('section','carte11 ligne'+(enLigne.length?' monde15':''),make('i','image11'),el2('div','dit11',make('h3','','Jouez ensemble, chacun chez soi'),lanterne,...enLigne,attend,marches,lien,frein,...monNom,A.code?null:note)),
   carte('montrer','Montre-lui ta ville','Passe-lui l’appareil. Un petit film lui fait voir ta maison pièce par pièce, puis il se promène avec ton chevalier. Rien de ce qu’il touche ne change ta partie.',bouton('gold11',()=>{bruit('destination');A.montrer()},'Commencer la visite')),
   carte('ailleurs','Visite la sienne',L.length?'Les villes laissées ouvertes par les autres joueurs :':'Il te donne le code de sa ville, tu le colles ici. Et le tien s’envoie comme un message.',...L,el2('div','coller11',champ,bouton('puce or11',async()=>{bruit('choix');if(await A.visiter(A.tape))A.tape=''},'Visiter')),el2('div','coller11',bouton('puce',async()=>{bruit('choix');copier(await V.code(),'Le code de ta ville est copié. Colle-le dans un message.')},'Copier le code de ma ville')),A.code?note:null,code))}}
 accueil.avis.push(()=>V.active?{petit:'En visite',grand:'Chez '+V.prenom,texte:'Rien de ce qui se passe ici ne change la partie d’avant.',bouton:'Terminer la visite',fn:()=>{oldPause=false;$('#menu').close();V.rentrer()}}:null)
 // Au menu, une fois le bandeau parti, l'ami présent garde sa place sur le billet du bas, avant les autres annonces.
 const present15=()=>[...online].find(([id,o])=>libre15(o)&&!B15.plustard.has(id)&&!(B15.arrives.has(id)&&quoi15()?.cle==='arrive'+id));let ici15=''
 accueil.avis.unshift(()=>{if(wire||call)return null;const q=present15();if(!q)return null;const [id,o]=q;return {petit:'En ligne avec toi',grand:knightName(o.k.name),texte:ou(o).replace(/^./,c=>c.toUpperCase())+'.',bouton:'Défier',fn:()=>invite(id,o.k)}})
 // ---- Le bandeau ------------------------------------------------------------------------------------------------------
 // Un ami arrive, un défi reçu ou lancé, un duel qui attend sa liaison : une planche en bas de l'écran, sous le pouce, au menu comme en ville ou devant un résultat. Elle ne bloque rien, et une mèche y brûle quand le temps compte.
 {const avant=begin;begin=(...x)=>{if(accueil.ouvert){oldPause=false;$('#menu').close()}avant(...x)}}
 const B15=bandeau15,quoi15=()=>{
  const w=wire,c=call,q=Date.now(),nomW=w?.k?nameOf(w.k):'',nomC=c?nameOf(c.k):''
  if(w?.k&&!ended){
   if($('#menu')?.open)return {cle:'menu',titre:nomW+' t’attend',texte:'Le duel est figé tant que ton menu est ouvert.',boutons:[['Arrêter',()=>interrupt('Tu as arrêté le duel')],['Reprendre le duel',()=>$('#menu').close(),'oui15']]}
   if(!w.attente||q-w.attente.de<450&&w.attente.cause!=='ailleurs')return null
   const [titre,texte]={pret:[nomW+' entre en lice…','Encore un instant.'],silence:['La liaison a sauté','On attend '+nomW+'. Rien n’est perdu.'],lui:[nomW+' ne te reçoit plus','On attend que sa liaison revienne.'],ailleurs:w.attente.quoi===3?[nomW+' regarde son menu','Le duel reprend dès son retour.']:[nomW+' a posé son appareil','Le duel vous attend tous les deux.']}[w.attente.cause]
   return {cle:'attente'+w.attente.cause+w.attente.quoi,titre,texte,de:w.attente.de,duree:reste15(w),boutons:[['Arrêter le duel',()=>interrupt('Tu as arrêté le duel')]],pris:true}}
  if(c?.s==='asked')return {cle:'recu'+c.n,titre:nomC+' te défie !',texte:'Un duel en direct, l’un contre l’autre.',de:c.at,duree:delais15.relever,boutons:[['Pas maintenant',()=>answer(false)],['Relever le défi',()=>answer(true),'oui15']],pris:true,ton:'defi'}
  if(c?.s==='oui')return {cle:'oui'+c.n,titre:'On sable la lice…',texte:nomC+' t’attend.'}
  if(c)return c.oui?{cle:'dit'+c.n,titre:nomC+' a dit oui !',texte:'Ses armes arrivent…'}:{cle:'lance'+c.n,titre:'Défi lancé à '+nomC,texte:'Vingt secondes pour le relever.',de:c.at,duree:delais15.relever,boutons:[['Annuler',()=>dismiss('no')]]}
  if(B15.mot){if(q-B15.mot.de<4600)return {cle:'mot'+B15.mot.de,titre:B15.mot.texte,ton:B15.mot.ton};B15.mot=null}
  if(!recevable15()||accueil.ouvert&&accueil.vue==='amis'&&!(document.querySelector('.corps.amis .defile9')?.scrollTop>30))return null // sur sa page, la liste le montre déjà, tant que l'on n'est pas descendu plus bas
  for(const [id,x] of B15.arrives){const o=online.get(id);if(!o||x.vu&&q-x.vu>15000){B15.arrives.delete(id);continue}if(!libre15(o))continue;x.vu||=q
   return {cle:'arrive'+id,titre:knightName(o.k.name)+(x.deja?' est là':' arrive !'),texte:ou(o).replace(/^./,c=>c.toUpperCase()),de:x.vu,duree:15000,boutons:[['Plus tard',()=>{B15.arrives.delete(id);B15.plustard.add(id);B15.peindre()}],['Défier',()=>{B15.arrives.delete(id);invite(id,o.k)},'oui15']]}}
  return null}
 let boite15=null,cle15='',secondes15=null
 // Un surnom ne se coupe pas à son trait d'union, ni une phrase avant son point d'exclamation.
 const entier15=(k,texte)=>{const e=make(k,'');e.append(...texte.replace(/ ([!?;:»])/g,'\u00a0$1').replace(/« /g,'«\u00a0').split(/(\S+-\S+)/).filter(Boolean).map(m=>/\S-\S/.test(m)?make('span','',m):m));return e}
 B15.on=dom
 B15.peindre=()=>{
  if(!dom)return;const o=quoi15();if(!o){if(boite15&&!boite15.hidden)boite15.hidden=true;cle15='';return}
  // Dans la fenêtre ouverte la plus haute s'il y en a une : ce qui est dessous ne se touche pas.
  const lieu=[...document.querySelectorAll?.('dialog[open]')||[]].at(-1)||($('#menu')?.open?$('#menu'):document.body);if(!boite15){boite15=make('div','');boite15.id='defi15';boite15.setAttribute('role','status');boite15.setAttribute('aria-live','assertive')}if(boite15.parentNode!==lieu)lieu.append(boite15)
  if(o.cle!==cle15){cle15=o.cle;secondes15=make('em','');boite15.pris=!!o.pris
   const dit=make('div','');dit.append(entier15('strong',o.titre),...(o.texte?[entier15('small',o.texte)]:[]));const rang15=make('div','row15');rang15.append(...(o.boutons||[]).map(([l,f,k])=>button(l,()=>{if(typeof sonMenu==='function')sonMenu(k?'combattre':'retour');f();B15.peindre()},k||'')))
   const meche=make('b','');if(o.duree){meche.style.animationDuration=o.duree+'ms';meche.style.animationDelay=-max(0,Date.now()-o.de)+'ms'}boite15.replaceChildren(make('i',''),dit,secondes15,...(o.boutons?.length?[rang15]:[]),...(o.duree?[meche]:[]))}
  const classe=(o.ton||'')+(accueil.ouvert?'':wire&&!ended?' duel15':roam.active?' ville15':' fin15');if(boite15.className!==classe)boite15.className=classe
  if(o.duree){const r=max(0,Math.ceil((o.de+o.duree-Date.now())/1000))+' s';if(secondes15.textContent!==r)secondes15.textContent=r}
  if(boite15.hidden)boite15.hidden=false}
 if(typeof manette==='object')manette.plans.unshift(()=>boite15&&!boite15.hidden&&boite15.pris?boite15:null);else if(typeof setTimeout==='function')setTimeout(()=>{if(typeof manette==='object')manette.plans.unshift(()=>boite15&&!boite15.hidden&&boite15.pris?boite15:null)},0)
 const ouverture15=Date.now();let vu='';for(const id of online.keys())B15.arrives.set(id,{de:Date.now(),deja:true,vu:0}) // ils étaient là avant que cette page-ci soit lue
 listeners.push((name,e)=>{
  if(name==='direct'){if(e.texte)B15.mot={texte:e.texte,ton:e.ton,de:Date.now()};if(accueil.ouvert&&accueil.vue==='amis')accueil.redire();B15.peindre()}
  // Quelqu'un ouvre le jeu : trois notes, son nom, et de quoi le défier. Ceux qui étaient là avant nous sont « déjà là ».
  else if(name==='ami'){if(!B15.arrives.has(e.peer)){B15.arrives.set(e.peer,{de:Date.now(),deja:Date.now()-ouverture15<9000,vu:0});if(!wire){tone(523,523,.16,'triangle',.09);later(()=>tone(659,659,.16,'triangle',.09),130);later(()=>tone(784,1046,.34,'triangle',.1),260)}
    if(!wire&&!recevable15()&&!roam.active)say(nameOf(e.o.k)+' est dans le jeu',2.4)}B15.peindre()}
  else if(name==='joueurs'&&accueil.ouvert&&accueil.vue==='amis'&&document.activeElement?.tagName!=='INPUT'){const k=liaison13.etat+presents15.cle+villes.size;if(k!==vu){vu=k;accueil.redire()}}
  else if(name==='round'||name==='town'||name==='end')B15.peindre()})
 if(dom){let tard=false,bloc19=false;setInterval(()=>{B15.peindre();if(bloque19()!==bloc19){bloc19=!bloc19;if(accueil.ouvert&&accueil.vue==='amis')accueil.redire();else if(bloc19&&!wire)dire15('Ton ami est là, mais vos réseaux ne se parlent pas.','non')}if(accueil.ouvert&&accueil.vue==='jeu'){const q=wire||call?null:present15(),k=q?q[0]+q[1].etat:'';if(k!==ici15){ici15=k;accueil.pose9=true;accueil.redire()}}if(accueil.ouvert&&accueil.vue==='amis'&&liaison13.etat==='attente'&&lent()!==tard){tard=lent();accueil.redire()}},300)}
 // ---- Inviter : le bouton de partage de la page, là où elle en propose un ------------------------------------------
 // change est appelé tout de suite, avant même que la commande nous soit rendue, puis à chaque changement ; rien : la page ne le propose pas en ce moment. Sans « at » : notre bouton renaît à chaque page redessinée.
 // Il dit aussi, dans la langue du joueur, pourquoi il ne sert pas (disabled) et ce qui attend derrière lui (badge : quelqu'un demande à entrer).
 if(dom&&typeof globalThis.claude?.use==='function')Promise.resolve(globalThis.claude.use('ui')).then(async ui=>{
  if(!ui?.share)return;let commande=null;let dit15='';const poser=()=>{A.partage=A.etatPartage?commande:null;const e=A.etatPartage||{},k=[peutInviter(),e.disabled,e.badge].join();if(k!==dit15){dit15=k;if(accueil.ouvert&&accueil.vue==='amis')accueil.redire()}}
  commande=await ui.share({change(e){A.etatPartage=e||null;A.ouvert=!!e?.open;poser()}});poser()}).catch(()=>{})
 // Le propriétaire sait inviter même quand la page ne lui prête pas le bouton : on lui dit où il est.
 if(dom&&typeof globalThis.claude?.use==='function')Promise.resolve(globalThis.claude.use('user')).then(async u=>{A.editeur=await u?.canEdit?.()===true;if(A.editeur&&accueil.ouvert&&accueil.vue==='amis')accueil.redire()}).catch(()=>{})
 // ---- La sauvegarde, dans les Réglages ------------------------------------------------------------------------------
 const colis19=sans=>V.enCode('PARTIE',{v:1,le:Date.now(),p:Object.fromEntries(carnet.clefs().filter(k=>!sans?.test(k)).map(k=>[k,carnet.lire(k)]).filter(([,v])=>v!==undefined&&v!==null))})
 A.sauver=()=>colis19()
 // La même, pour partir jouer à l'adresse du jeu (plein.js) : les mesures de cet appareil-ci restent, le lien en serait plus long pour rien.
 A.emporter=()=>colis19(/^(mesure|temoin|etalon)\d/)
 A.reprendre=async texte=>{const o=await V.deCode('PARTIE',texte);if(!o||o.v!==1||!o.p||typeof o.p!=='object'||V.active)return false
  for(const [k,v] of Object.entries(o.p))if(/^[\w~]{1,40}$/.test(k)&&!k.startsWith('v_')&&k!=='finesse')carnet.ecrire(k,v)
  partie.relire(Object.keys(partie.volets));announce();return true}
 let ouvert=false,colle='',dit=''
 accueil.rayons.push(o=>{
  const {rayon,geste,inter,bouton,bruit,peindre,el2}=o,ligne=carnet.etat==='en ligne',champ=make('input','');champ.type='text';champ.placeholder='Colle ici ton code de sauvegarde';champ.autocomplete='off';champ.spellcheck=false;champ.setAttribute('aria-label','Code de sauvegarde');champ.value=colle;champ.oninput=()=>colle=champ.value
  const etat=el2('div','etat11'+(ligne?' bon':''),make('strong','',ligne?'Gardée en ligne':'Gardée sur cet appareil seulement'),make('small','',ligne?'Ton chevalier, tes pièces et ta maison te suivent.':'Copie ton code de temps en temps : il rend tout, même si l’appareil efface sa mémoire.')),zone=A.codeS?make('textarea','code11'):null;if(zone){zone.readOnly=true;zone.value=A.codeS;zone.onclick=()=>zone.select()}
  return rayon('Ta sauvegarde','confort sauve11',etat,
   ...(link==='local'?[]:[inter('Laisser visiter ma ville',keep.get('villeOuverte',true)!==false?'Les autres joueurs peuvent s’y promener, sans rien toucher':'Personne ne peut y entrer',keep.get('villeOuverte',true)!==false,()=>{keep.set('villeOuverte',keep.get('villeOuverte',true)===false);announce()})]),
   geste('Copier ma sauvegarde',dit||'Un long code, à garder dans tes notes',async()=>{const c=await A.sauver();try{await navigator.clipboard.writeText(c);dit='Copiée. Colle-la dans tes notes.';A.codeS=''}catch{dit='Garde le doigt sur le code pour le copier';A.codeS=c}bruit('reglage');peindre()}),zone,
   geste('Reprendre une sauvegarde',ouvert?'Elle remplace la partie de cet appareil':'Avec un code copié plus tôt',()=>{ouvert=!ouvert;bruit('choix');peindre()}),
   ouvert?el2('div','coller11',champ,bouton('puce or11',async()=>{const oui=await A.reprendre(colle);bruit(oui?'choix':'refus');if(oui){ouvert=false;colle=''}peindre();o.mot(oui?'Ta partie est revenue.':'Ce code n’est pas entier.')},'Reprendre')):null)})
 partie.communs.add('villeOuverte')
 // On arrive de l'autre page avec sa partie dans le lien (#partie=…). Rien de commencé ici : elle prend sa place tout de suite. Sinon, on demande : elle remplacerait celle d'ici.
 A.arrivee=globalThis.location?.hash?.match(/^#partie=(PARTIE1[zt]\.[\w-]{16,60000})$/)?.[1]||''
 A.neuve=()=>!purse.duels&&!purse.wins
 A.accueillir=async()=>{const c=A.arrivee;A.arrivee='';if(!c)return false;const oui=await A.reprendre(c);dire15(oui?'Ta partie t’a suivi.':'Ta partie n’a pas pu suivre. Copie ta sauvegarde dans l’autre page, puis reprends-la ici.',oui?'':'non');A.pose19=true;if(accueil.ouvert){accueil.pose9=true;accueil.redire()}return oui}
 if(dom&&seul19&&A.arrivee){
  for(const w of new Set([globalThis,parent]))try{w.history.replaceState(null,'',w.location.pathname+w.location.search)}catch{}
  const voir=()=>{if(!accueil.ouvert)return setTimeout(voir,250);if(A.neuve())A.accueillir();else{accueil.pose9=true;accueil.redire()}};voir()
  accueil.avis.unshift(()=>A.arrivee&&!A.neuve()?{petit:'Dans ton lien',grand:'Reprends ta partie',texte:'Elle vient de l’autre page. Elle remplacera celle d’ici.',bouton:'Reprendre',fn:A.accueillir,ferme:()=>A.arrivee=''}:null)}
}
//@@ nippes.js
'use strict'
// Les nippes. Dans l'histoire (recit.js), on arrive en braies et l'armure vient morceau par morceau : des gants, un plastron, des jambes, un casque, un écu,
// une cape, un cimier. Les rivaux aussi s'habillent comme ils peuvent. L'arme du début est rouillée, ébréchée, bandée de linge ; la forge la remet à neuf.
// Rien ici ne rend plus fort : un membre nu ne protège pas, un membre couvert protège comme en duel, et une vieille lame frappe comme une neuve. Elle ne tranche pas, c'est tout.
//   p.nippes            {gants,plastron,jambes,casque,ecu,cape,cimier} ce que porte ce chevalier ; rien : l'armure entière, comme partout ailleurs
//                       apparence:1 en plus : il encaisse comme en armure, seul l'habit change, et des chausses couvrent les jambes nues (debuts.js)
//   nippes.mettre(p,o)  change sa tenue et la montre tout de suite
//   p.etatArme          0 rouillée, 1 affûtée, 2 remise à neuf (ou rien), 3 en bois ; nippes.armer(p,type,etat) la lui met en main
//   nippes.rateliers    l'état des armes qui traînent dans l'arène
const nippes={rateliers:2}
{
 const N=nippes
 // Ce que chaque pièce couvre : ses articulations, et ce qu'elle apporte à la tenue de chaque zone (blessures.js).
 const pieces9={
  gants:{os:['foreL','foreR','fistL','fistR'],fer:{brasG:2,brasD:2}},
  plastron:{os:['body','plastron','shoulderL','shoulderR','upperL','upperR','elbowL','elbowR'],fer:{torse:6,brasG:1,brasD:1}},
  jambes:{os:['thighL','thighR','kneeL','kneeR','shinL','shinR','footL','footR'],fer:{jambeG:3,jambeD:3}},
  casque:{os:[],fer:{tete:5}}}
 const pieceDe=Object.fromEntries(Object.entries(pieces9).flatMap(([k,o])=>o.os.map(j=>[j,k])))
 N.pieces=pieces9;N.noms={gants:'les gants',plastron:'le plastron',jambes:'les jambières',casque:'le casque',ecu:'l’écu',cape:'la cape',cimier:'le cimier'}
 N.tout=()=>({gants:1,plastron:1,jambes:1,casque:1,ecu:1,cape:1,cimier:1})
 const manche13=.44 // sous la manche de la chemise, le bras ne se dessine qu'à partir d'ici (0 à l'épaule, 1 au coude) ; elle finit à .6
 const porte=(p,j)=>!p.nippes||!pieceDe[j]||!!p.nippes[pieceDe[j]],tient=(n,z)=>min(places[z].fer,Object.entries(pieces9).reduce((s,[k,o])=>s+(n[k]?o.fer[z]||0:0),0))
 N.tient=tient
 // Ce que l'armure entière cache, et que la demi-tenue montre. En braies, la doublure des cuissardes et des genouillères est de toile, pas de mailles.
 // Au-dessus d'un bras nu, la manchette du gantelet tourne bien rond (chaque pan en fait deux, sur le vrai cercle), et elle est doublée de cuir, plus sombre au fond.
 const retailler=(G,toile,cuir)=>{
  const A=G.attributes,[P,N,D,J,W]=['position','normal','dye','skinIndex','skinWeight'].map(k=>Array.from(A[k].array)),n0=A.position.count,rangs=L=>new Set(L.map(n=>joints.indexOf(n)));let I=G.index.array
  if(toile){const os=rangs(['thighL','thighR','kneeL','kneeR']);for(let i=0;i<n0;i++)if(Math.round(D[i*3])===hue.mail&&os.has(J[i*4])){D[i*3]=hue.lin;D[i*3+1]*=.72}}
  if(cuir){const os=rangs(['foreL','foreR']),mil=new Map(),X=[],tour=i=>atan2(P[i*3],-P[i*3+2]),loin=i=>hypot(P[i*3],P[i*3+2]),pan=(a,b)=>loin(a)>.06&&loin(b)>.06&&abs(angleDiff(tour(a),tour(b)))>.2
   const point=(a,b)=>{const c=min(a,b)*1048576+max(a,b);let m=mil.get(c);if(m!==undefined)return m;const u=tour(a),v=tour(b),w=u+angleDiff(v,u)/2,r=(loin(a)+loin(b))/2,n=[0,0,0]
    for(const [i,h] of [[a,u],[b,v]]){const x=N[i*3],z=N[i*3+2];n[0]+=x*sin(h)-z*cos(h);n[1]+=N[i*3+1];n[2]+=x*cos(h)+z*sin(h)}const l=hypot(...n)||1;m=P.length/3;mil.set(c,m)
    P.push(r*sin(w),(P[a*3+1]+P[b*3+1])/2,-r*cos(w));N.push((n[0]*sin(w)+n[2]*cos(w))/l,n[1]/l,(-n[0]*cos(w)+n[2]*sin(w))/l);D.push(D[a*3],(D[a*3+1]+D[b*3+1])/2,(D[a*3+2]+D[b*3+2])/2);J.push(J[a*4],0,0,0);W.push(1,0,0,0);return m}
   for(let i=0;i<I.length;i+=3){let q=[I[i],I[i+1],I[i+2]];if(!os.has(J[q[0]*4])){X.push(...q);continue}
    const c=q.map((a,k)=>pan(a,q[(k+1)%3])),n=c.filter(Boolean).length;if(!n){X.push(...q);continue}const t9=n===1?c.indexOf(true):n===2?(c.indexOf(false)+1)%3:0;q=[0,1,2].map(k=>q[(t9+k)%3]);const [a,b,d]=q,e=point(a,b)
    if(n===1){X.push(a,e,d,e,b,d);continue}const f=point(b,d);if(n===2){X.push(a,e,d,e,f,d,e,b,f);continue}const g=point(d,a);X.push(a,e,g,e,b,f,g,f,d,e,f,g)}
   for(let i=0;i<P.length/3;i++)if(os.has(J[i*4])&&Math.round(D[i*3])===hue.trim&&P[i*3]*N[i*3]+P[i*3+2]*N[i*3+2]<0){D[i*3]=hue.leather;D[i*3+1]=mix(.42,1.02,clamp((P[i*3+1]+.045)/.10))}
   // Le dedans du canon, jusqu'au poignet, et le fond autour du bras : on ne voit pas à travers.
   const coupe=[[.1175,.121,.95,-1,0],[.111,.055,.66,-1,.1],[.106,.004,.40,-1,.2],[.106,.004,.36,0,1],[.050,-.010,.22,0,1]],n=28;for(const o of os){const a=P.length/3;for(const [r,y,c,x,z] of coupe)for(let k=0;k<n;k++){const h=tau*k/n;P.push(r*sin(h),y,-r*cos(h));N.push(x*sin(h),z,-x*cos(h));D.push(hue.leather,c,0);J.push(o,0,0,0);W.push(1,0,0,0)}
    for(const e of [0,1,3])for(let k=0;k<n;k++){const b=(k+1)%n,u=a+e*n,v=u+n;X.push(u+k,v+k,u+b,u+b,v+k,v+b)}}
   I=X}
  const q=new T.BufferGeometry(),v=P.length/3,met=(k,a,n)=>q.setAttribute(k,new T.BufferAttribute(a,n));met('position',new Float32Array(P),3);met('normal',new Float32Array(N),3);met('dye',new Float32Array(D),3);met('skinIndex',new Uint16Array(J),4);met('skinWeight',new Float32Array(W),4)
  q.setIndex(new T.BufferAttribute(v>65535?new Uint32Array(I):new Uint16Array(I),1));q.boundingSphere=G.boundingSphere;q.boundingBox=G.boundingBox;Object.assign(q.userData,G.userData,{mailles13:G});if(ajustage.formes.has(G))ajustage.formes.set(q,ajustage.formes.get(G));return q}
 const doublures=new WeakMap(),doubler=(p,toile,cuir)=>{
  if(!p.suit?.isSkinnedMesh)return;const g=p.suit.geometry,nue=g.userData.mailles13||g,k=(toile?1:0)+(cuir?2:0);if(!nue.attributes.dye)return
  let q=nue;if(k){let L=doublures.get(nue);if(!L)doublures.set(nue,L=[]);q=L[k]??=retailler(nue,toile,cuir)}if(g!==q)p.suit.geometry=q}
 // Montre la tenue telle qu'elle est : ce qui manque disparaît sans bruit, la peau et les braies prennent la place.
 N.poser=p=>{
  const n=p.nippes,c=p.corps;if(!n){p.enBraies=false;return}if(p.outfit!=='armure'||!p.suit)return
  p.enBraies=!n.plastron;for(const j of joints.slice(0,boned))if(!porte(p,j))setJoint(p,j,null)
  if(c&&!n.apparence)for(const z of spots9)c.fer[z]=min(c.fer[z],tient(n,z))
  if(!n.plastron){p.shorts.visible=true;p.shorts.children.forEach((m,i)=>m.visible=!i)}
  const nu=(l,oui)=>{if(oui){l.nu=true;l.skin.forEach(m=>m.visible=true)}};for(const l of p.hands){nu(l,!n.gants||!n.plastron);l.decouvert=n.gants&&n.plastron?null:[n.plastron?1:manche13,n.gants?1.46:9]}for(const l of p.legs)nu(l,!n.jambes) // de la chemise ou des mailles jusqu'au gant ou au bout des doigts : la peau paraît entre les deux, jamais à travers
  if(p.enBraies)vetir9(p)
  doubler(p,p.enBraies&&!!n.jambes,!!n.gants&&!n.plastron)
  if(!n.casque)teteNue(p,true);p.plume.visible=!!n.cimier;p.cape.visible=!!n.cape;if(!n.ecu)p.ecu=false
 }
 // ---- La chemise --------------------------------------------------------------------------------------
 // Qui n'a pas encore de plastron porte une chemise de lin rentrée dans la ceinture. On la taille dans le corps sculpté (corpsnu.js) : le torse et le haut des bras, décollés
 // de la peau, ouverts en pointe sous le menton, avec un ourlet au col et aux manches. Elle plie avec le corps, boit la terre et le sang comme les braies, et sa manche part avec le bras.
 // La taille se fait une fois par finesse, sous le voile ; sans un bras, c'est la même toile, moins la manche : rien ne se retaille en plein combat.
 const patrons=new Map(),MANCHE=.205,doux=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
 // Le col : combien de toile il y a jusqu'au tour du cou et à la pointe de devant. Négatif : la peau est dehors.
 const col13=(x,y,z)=>min(hypot(x,z-.01)-.255*doux(.50,.62,y),z<.02?abs(x)-(y-.40)*.60:9)
 // Sous la chemise, la peau ne se dessine qu'autour du col : ailleurs elle percerait la toile dès que les bras se lèvent.
 N.gorge=lod=>{const cle='g'+lod;let g=patrons.get(cle);if(g)return g;const B=corpsNu.forme('sous-torse',lod)||corpsNu.forme('torse',lod),P=B.attributes.position,I=B.index.array,X=[],h=i=>col13(P.getX(i),P.getY(i),P.getZ(i));for(let i=0;i<I.length;i+=3)if(min(h(I[i]),h(I[i+1]),h(I[i+2]))<.075)X.push(I[i],I[i+1],I[i+2])
  g=new T.BufferGeometry();for(const k in B.attributes)g.setAttribute(k,B.attributes[k]);g.setIndex(X);g.boundingSphere=B.boundingSphere;patrons.set(cle,g);return g}
 const patron=(lod,D,G)=>{
  const cle=lod*4+(D?2:0)+(G?1:0);let g=patrons.get(cle);if(g)return g;let o=patrons.get('t'+lod);if(!o)patrons.set('t'+lod,o=tailler(lod));g=o.g
  if(!D||!G){const I=o.g.index.array,X=[];for(let i=0;i<I.length;i+=3){const c=o.cote[i/3];if(c===1&&!D||c===2&&!G)continue;X.push(I[i],I[i+1],I[i+2])}g=new T.BufferGeometry();for(const k in o.g.attributes)g.setAttribute(k,o.g.attributes[k]);g.setIndex(X)}
  patrons.set(cle,g);return g}
 function tailler(lod){
  const S=[],fente=new Map();let F=[]
  // Jusqu'au bord le plus proche, en mètres : la ceinture, le tour du cou, la pointe devant, le bout de la manche. Négatif : à couper.
  const bord=(x,y,z,t)=>min(y-.150,col13(x,y,z),t>-1?MANCHE-t:9)
  const lire9=(g,bras)=>{const {position:A,normal:B,skinWeight:W9,skinIndex:J9}=g.attributes,n0=S.length,I=g.index;for(let i=0;i<A.count;i++){const q=[A.getX(i),A.getY(i),A.getZ(i)],w=new Map();for(let k=0;k<4;k++){const v=W9.getComponent(i,k);if(v>.001){let j=J9.getComponent(i,k);if(bras&&j>2&&j<9)j=2;else if(bras&&j>15&&j<22)j=15;w.set(j,(w.get(j)||0)+v)}} // la manche suit le bras sans se tordre avec lui : l'os « haut » n'a que la direction, pas la vrille du coude
    const t=bras?(abs(q[0])-.435)*.6428-(q[1]-.47)*.766:-1;S.push({p:q,n:[B.getX(i),B.getY(i),B.getZ(i)],w,t,h:bord(...q,bras?t:-1)})}for(let i=0;i<I.count;i+=3)F.push([n0+I.getX(i),n0+I.getX(i+1),n0+I.getX(i+2)])}
  lire9(corpsNu.forme('torse',lod),false);lire9(corpsNu.forme('bras',lod,false),true);lire9(corpsNu.forme('bras',lod,true),true)
  // Couper au ciseau : le long d'une ligne de niveau, un sommet neuf sur chaque arête traversée.
  const mel=(a,b,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u),mix(a[2],b[2],u)]
  const entre=(i,j,l)=>{const k=(min(i,j)*65536+max(i,j))*2+(l>.01?1:0);let n=fente.get(k);if(n===undefined){const a=S[i],b=S[j],u=(l-a.h)/(b.h-a.h),w=new Map();for(const [z,v] of a.w)w.set(z,v*(1-u));for(const [z,v] of b.w)w.set(z,(w.get(z)||0)+v*u);n=S.push({p:mel(a.p,b.p,u),n:mel(a.n,b.n,u),w,t:mix(a.t,b.t,u),h:l})-1;fente.set(k,n)}return n}
  const ciseau=(l,garde)=>{const N=[];for(const f of F){const e=[S[f[0]].h-l,S[f[1]].h-l,S[f[2]].h-l];if(e[0]>=0&&e[1]>=0&&e[2]>=0){N.push(f);continue}if(e[0]<=0&&e[1]<=0&&e[2]<=0){if(!garde)N.push(f);continue}
    for(const s of garde?[1]:[1,-1]){const P=[];for(let k=0;k<3;k++){const a=e[k]*s,b=e[(k+1)%3]*s;if(a>=0)P.push(f[k]);if(a>0&&b<0||a<0&&b>0)P.push(entre(f[k],f[(k+1)%3],l))}for(let k=1;k+1<P.length;k++)if(P[0]!==P[k]&&P[k]!==P[k+1]&&P[0]!==P[k+1])N.push([P[0],P[k],P[k+1]])}}F=N}
  ciseau(0,true);ciseau(.017,false)
  // Décoller : l'aisance du torse, le blousant au-dessus de la ceinture, des fronces, la manche qui s'évase ; l'ourlet fait un bourrelet.
  const pli=(x,z)=>sin(atan2(x,-z)*11+.8);for(const v of S){const [x,y,z]=v.p,b=v.t>0?1:0,d=.021+(1-b)*(.024*Math.exp(-(((y-.262)/.07)**2))-.020*doux(.215,.158,y)+.0065*pli(x,z)*doux(.36,.21,y)*doux(.158,.20,y))+.021*doux(.03,MANCHE,v.t)+(v.h<.0165?.0045:0);v.q=[x+v.n[0]*d,y+v.n[1]*d,z+v.n[2]*d];v.a=min(d,.013)}
  // Les endroits : les sommets qui se touchent (les coutures) ne font qu'un. lieu : le premier de chacun ; v.k : son rang.
  const rangs=new Map(),lieu=[];for(const v of S){const c=(Math.round((v.p[0]+2)*5e3)*4e4+Math.round((v.p[1]+2)*5e3))*4e4+Math.round((v.p[2]+2)*5e3);let k=rangs.get(c);if(k===undefined){rangs.set(c,k=lieu.length);lieu.push(v);v.V=new Set()}v.k=k}
  // Le buste et la manche se touchent à l'emmanchure : même place et mêmes os des deux côtés, sinon la couture s'ouvre dès que le bras bouge et sème des points clairs.
  for(const v of S)(lieu[v.k].freres??=[]).push(v)
  for(const L of lieu){const F9=L.freres,n=F9.length;if(n<2)continue;const q=[0,0,0],w=new Map();for(const v of F9){for(let i=0;i<3;i++)q[i]+=v.q[i]/n;for(const [z,p] of v.w)w.set(z,(w.get(z)||0)+p/n)}for(const v of F9){v.q=q.slice();v.w=w}}
  for(const f of F)for(let k=0;k<3;k++){const a=S[f[k]].k,b=S[f[(k+1)%3]].k;if(a!==b){lieu[a].V.add(b);lieu[b].V.add(a)}}
  // La toile est tendue, pas moulée : chaque point se rapproche de ses voisins, sans jamais toucher la peau. Les ourlets et la ceinture ne bougent pas.
  const mous=[];lieu.forEach((v,k)=>{if(v.V.size&&v.h>=.03)mous.push([v,Uint16Array.from(v.V),new Float64Array(3)])})
  for(let tour=0;tour<7;tour++){for(const [v,L,m] of mous){let x=0,y=0,z=0;for(let i=0;i<L.length;i++){const q=lieu[L[i]].q;x+=q[0];y+=q[1];z+=q[2]}const c=L.length;m[0]=mix(v.q[0],x/c,.55);m[1]=mix(v.q[1],y/c,.55);m[2]=mix(v.q[2],z/c,.55);const e=(m[0]-v.p[0])*v.n[0]+(m[1]-v.p[1])*v.n[1]+(m[2]-v.p[2])*v.n[2];if(e<v.a)for(let i=0;i<3;i++)m[i]+=v.n[i]*(v.a-e)}for(const [v,,m] of mous){v.q[0]=m[0];v.q[1]=m[1];v.q[2]=m[2]}}
  for(const [v] of mous)v.mou=true;for(const v of S)if(lieu[v.k].mou)v.q=lieu[v.k].q
  const somme=new Float64Array(lieu.length*3);for(const f of F){const A=S[f[0]],B=S[f[1]],C9=S[f[2]],a=A.q,b=B.q,c=C9.q,ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(const v of [A,B,C9]){const k=v.k*3;somme[k]+=x;somme[k+1]+=y;somme[k+2]+=z}}
  const P=[],N=[],K=[],J=[],W=[],X=[],LL=[],cote=[],rang9=i=>{const v=S[i];if(v.r!==undefined)return v.r;const [x,y,z]=v.p,k=v.k*3,l=hypot(somme[k],somme[k+1],somme[k+2])||1,L=[...v.w].sort((p,q)=>q[1]-p[1]).slice(0,4),s=L.reduce((e,q)=>e+q[1],0)||1;while(L.length<4)L.push([0,0]);v.r=P.length/3;LL.push(v.h>.07?-1:0);P.push(v.q[0],v.q[1],v.q[2]);N.push(somme[k]/l,somme[k+1]/l,somme[k+2]/l)
   const o=(1-.34*doux(.40,.60,y)*(v.t>0?1-doux(-.02,.1,v.t):1))*(1-.30*doux(.20,.155,y))*(abs(v.h-.017)<.0006?.66:v.h<.017?1.07:1)*(v.t<0?1-.022*pli(x,z)*doux(.36,.21,y):1);K.push(o,o,o);for(const [j,w] of L){J.push(j);W.push(w/s)}return v.r}
  for(const f of F){const v=S[f[0]];X.push(rang9(f[0]),rang9(f[1]),rang9(f[2]));cote.push(v.t>-.99?v.p[0]>0?1:2:0)} // lin9 à -1 : loin d'un bord, où l'envers n'est qu'un pli retourné (corpsnu.js)
  // Un point de la toile, devant, à l'aplomb de (x,y) : sa place, son sens, ses os. On ne cherche que parmi les facettes du devant.
  const devants=[];for(let k=0;k<X.length;k+=3){const i=X[k]*3,j=X[k+1]*3,l=X[k+2]*3;if(N[i+2]<=0&&max(P[i],P[j],P[l])>-.14&&min(P[i],P[j],P[l])<.24&&max(P[i+1],P[j+1],P[l+1])>.20&&min(P[i+1],P[j+1],P[l+1])<.56)devants.push(i,j,l)}
  const sonder=(x,y)=>{let r9=null,z0=9;for(let k=0;k<devants.length;k+=3){const i=devants[k],j=devants[k+1],l=devants[k+2],cx=P[l],cy=P[l+1],D9=(P[j+1]-cy)*(P[i]-cx)+(cx-P[j])*(P[i+1]-cy);if(abs(D9)<1e-9)continue
    const u=((P[j+1]-cy)*(x-cx)+(cx-P[j])*(y-cy))/D9,v=((cy-P[i+1])*(x-cx)+(P[i]-cx)*(y-cy))/D9,w=1-u-v;if(u<-.001||v<-.001||w<-.001)continue;const z=P[i+2]*u+P[j+2]*v+P[l+2]*w;if(z>z0)continue;z0=z;r9=[i,j,l,u,v,w]}
   if(!r9)return null;const [i,j,l,u,v,w]=r9,m=c=>[0,1,2].map(q=>c[i+q]*u+c[j+q]*v+c[l+q]*w),os=(u>v&&u>w?i:v>w?j:l)/3*4;return {p:m(P),n:m(N),J:J.slice(os,os+4),W:W.slice(os,os+4)}}
  const pose9=(p,n,c,l,o)=>{P.push(...p);N.push(...n);K.push(...c);LL.push(l);J.push(...o.J);W.push(...o.W);return P.length/3-1}
  // Une pièce plus sombre, cousue à gros points sur le ventre.
  const piece=(cx,cy,l,h,a)=>{const n=lod?3:6,G9=[];for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){const u=(i/n-.5)*l,v=(j/n-.5)*h,o=sonder(cx+u*cos(a)-v*sin(a),cy+u*sin(a)+v*cos(a));if(!o)return;const b=i%n&&j%n,k=b?1:i%2^j%2?1.25:.55;G9.push(pose9(o.p.map((c,q)=>c+o.n[q]*(b?.0065:.002)),o.n,[.74*k,.66*k,.62*k],0,o))}for(let i=0;i<n;i++)for(let j=0;j<n;j++){const q=G9[i*(n+1)+j],s9=G9[i*(n+1)+j+1],r=G9[(i+1)*(n+1)+j],w=G9[(i+1)*(n+1)+j+1];X.push(q,s9,r,s9,w,r)}}
  piece(.135,.30,.105,.095,.16)
  // Le lacet, croisé dans la pointe du col, de la couleur de la ceinture.
  if(!lod)for(const [y0,y1,f] of [[.455,.520,1],[.455,.520,-1]]){const A9=sonder(-f*((y0-.40)*.60+.012),y0),B9=sonder(f*((y1-.40)*.60+.012),y1);if(!A9||!B9)continue;const L=[];for(let i=0;i<=5;i++){const u=i/5,c=A9.p.map((v,q)=>mix(v,B9.p[q],u)+(q===2?-.010-.008*sin(u*PI):0));for(let k=0;k<5;k++){const h=k/5*tau,n=[0,cos(h),sin(h)];L.push(pose9(c.map((v,q)=>v+n[q]*.0062),n,[1,1,1],1,A9))}}for(let i=0;i<5;i++)for(let k=0;k<5;k++){const q=L[i*5+k],w=L[i*5+(k+1)%5],r=L[(i+1)*5+k],z=L[(i+1)*5+(k+1)%5];f>0?X.push(q,r,w,w,r,z):X.push(q,w,r,w,z,r)}}
  const g=new T.BufferGeometry(),set=(k,A9,n)=>g.setAttribute(k,new T.BufferAttribute(A9,n));set('position',new Float32Array(P),3);set('normal',new Float32Array(N),3);set('color',new Float32Array(K),3);set('lin9',new Float32Array(LL),1);set('skinIndex',new Uint16Array(J),4);set('skinWeight',new Float32Array(W),4);g.setIndex(new T.BufferAttribute(new Uint16Array(X),1));return {g,cote}}
 N.chemise=patron
 const vetir9=p=>{const K=p.corps9;if(!K?.braies||p.chemise9)return;const bras=s=>p.hands.some(o=>o.f*s>0&&!o.perdu),m=p.chemise9=new T.SkinnedMesh(patron(K.lod,true,true),K.braies.material);m.bind(K.sq,new T.Matrix4());m.boundingSphere=K.torse.boundingSphere;m.castShadow=true;m.name='chemise'
  Object.defineProperty(m,'visible',{get:()=>!!p.enBraies&&p.shorts.visible&&!p.tronc10,set(){}});Object.defineProperty(m,'geometry',{get:()=>patron(K.lod,bras(1),bras(-1)),set(){}});p.root.add(m)}
 {const i0=incarner;incarner=function(p){i0(p);if(p.enBraies)vetir9(p)}}
 // Changer de tenue : l'armure se rebâtit entière, puis perd ce qui manque.
 N.mettre=(p,o)=>{p.nippes=o?{...o}:null;p.enBraies=false;for(const l of p.legs||[])l.chausse13=!!o?.apparence&&!o.jambes;if(R.software&&!p.suit)return;doubler(p,false);const e=p.etatArme,arme=p.armed;mend(p);p.armed=arme;p.etatArme=e;p.cloak?.userData.scars?.sali?.value.set(0,0);N.teinter(p)} // la toile est propre tout de suite
 {const t0=teteNue;teteNue=(p,on)=>t0(p,on||!!p.nippes&&!p.nippes.casque)}
 {const w0=wear;wear=function(p,kind,armed){const r=w0(p,kind,armed);if(p.nippes)N.poser(p);return r}}
 // Une panoplie qui arrive du réseau retaille tout le monde (couper, figurines.js) : la chemise et les braies restent sur qui n'a pas de plastron.
 if(typeof torseVu==='function'){const t0=torseVu;torseVu=function(p){t0(p);if(p.nippes&&!p.nippes.plastron&&p.outfit==='armure'){p.shorts.visible=true;p.shorts.children.forEach((m,i)=>m.visible=!i)}}}
 {const d0=dress;dress=function(p,look){d0(p,look);if(p.nippes)N.poser(p)}}
 listeners.push((name,e)=>{if(name==='mend'&&(e.p.nippes||e.p.enBraies))N.poser(e.p);else if(name==='bare'&&e.p.enBraies&&e.z.startsWith('bras'))e.p.hands[e.z.endsWith('G')?0:1].decouvert=[manche13,9]}) // le gant a cédé : la main revient, la manche reste
 // Une plaque que l'on n'a pas ne pend pas à sa lanière et ne tombe pas non plus.
 {const h0=hangPlate;hangPlate=function(p,z){if(porte(p,platesOf(z).hang))h0(p,z)}}
 {const s0=shed;shed=function(p,mesh,list,...r){if(!list||porte(p,list[0]))s0(p,mesh,list,...r)}}
 // ---- Les vieilles armes -------------------------------------------------------------------------------
 // Des brèches d'un seul côté à la fois, là où le fil a rencontré plus dur que lui : [place le long de la lame, largeur, profondeur, côté].
 const ronge=L=>(u,w,f)=>{let k=1;for(const [c,l,h,s] of L)if(!s||s===f){const q=abs(u-c)/l;if(q<1)k-=h*(1-q)**.8}return w*max(.2,k)},serre=L=>[...new Set([0,.06,.12,.2,.28,.36,.44,.52,.6,.68,.76,.82,.87,.91,.945,.97,.988,1,...L.flatMap(([c,l])=>[c-l,c-l*.5,c-l*.12,c+l*.12,c+l*.5,c+l])])].filter(u=>u>=0&&u<=1).sort((x,y)=>x-y)
 const breches=[[.17,.034,.36,1],[.29,.022,.26,-1],[.43,.04,.44,-1],[.5,.018,.2,1],[.63,.036,.5,1],[.77,.028,.4,-1],[.86,.022,.42,1]]
 // Le linge noué autour d'une prise : des tours qui se chevauchent, et un bout qui pend.
 const linge=(M,z0,z1,r,{x=()=>0,sy=.92,n=6,bout=1}={})=>{const l=(z1-z0)/n;for(let i=0;i<n;i++){const z=z0+i*l;M.fut([[z,r],[z+l*.12,r+.008],[z+l*.86,r+.0045],[z+l*1.02,r-.002]],11,hue.lin,{x:x(z+l/2),sy,orne:orne9.toile})}
  if(bout)for(const s of [-1,1])M.nappe((u,v)=>[x(z1)+(r+.004)*cos(.5)+.012*sin(u*4),-(r*.6)-.10*u,z1-.03-.03*v+.03*u*u+s*.0012,mix(1,.8,u)],5,1,hue.lin,{dehors:[0,-.05,z1-s],orne:orne9.toile})}
 // L'épée : plus de gouttière, une pointe mouchée, un rien de travers ; une barre de fer pour garde, un écrou pour pommeau.
 forges9['vieille-sword']=(M,h)=>{
  M.lame(-.165,-allonge9.sword,u=>u<.84?mix(.094,.072,u/.84):.072*sqrt(max(0,1-((u-.84)/.16)**2.6)),u=>.034*mix(1,.7,u)*(u>.86?mix(1,.4,(u-.86)/.14):1),{gorge:[.05,.5,.26,.4],arete:.7,crans:[0,.1,.22,.34,.46,.58,.7,.8,.88,.94,.98,1],fin:serre(breches),denture:ronge(breches),onde:u=>.026*u*u-.012*sin(u*5),plat:h.metal,ame:h.metal,fil:h.metal})
  M.bras(u=>[mix(-.205,.175,u),-.158+.045*(u-.5)-.018*sin(u*5.4),mix(.026,.03,sin(u*PI)),.034],6,6,h.trim,{pans:true,orne:orne9.noir});M.pave(0,0,-.152,.09,.082,.062,.012,h.trim,{orne:orne9.noir})
  M.fut([[-.12,.036],[.16,.037]],9,h.leather,{sy:.88,orne:orne9.cuir});linge(M,-.112,.118,.0415,{n:7});M.fut([[.142,.03],[.15,.05],[.196,.054],[.222,.043],[.232,0]],6,h.trim,{pans:true,vif:true,orne:orne9.noir})
 }
 // La hache : un fer de bûcheron, un seul coin mangé, le manche fendu et ficelé.
 {const crans=[.12,.22,.3,.34,.38,.46,.58,.66,.7,.74,.82,.9],mange=u=>.055*max(0,1-abs(u-.34)/.075)+.035*max(0,1-abs(u-.7)/.06)+.05*max(0,1-u/.1)
 forges9['vieille-axe']=(M,h)=>{forges9.axe(M,h,{fer:M=>taillant9(M,-1,[[.06,-1.095],[.2,-1.09],[.36,-1.26]],[[.06,-.915],[.24,-.94],[.31,-.63]],.095,{bande:orne9.plat,joue:h.trim,ame:h.trim,fil:h.metal,rive:h.trim,ton:.94,pas:[0,.04,.08,...crans,1],denture:mange}),dos:(M,f)=>M.pave(f*.09,0,-1,.06,.1,.15,.014,h.trim,{orne:orne9.noir}),cuir:h.leather,bague:h.trim,or:h.trim,oeil:h.trim,email:0,coiffe:0})
  linge(M,-.2,.2,.0585,{x:z=>manche9(z,-1),n:8,sy:.86});linge(M,-.6,-.47,.05,{x:z=>manche9(z,-1),n:4,sy:.86,bout:0})}}
 // La lance : une perche, une feuille usée tenue par deux rivets, un chiffon à la place du fanion.
 {const L=[[.36,.05,.4,1],[.52,.04,.34,-1],[.7,.05,.44,1]],D=ronge(L)
 forges9['vieille-spear']=(M,h)=>{forges9.spear(M,h,{fanion:null,cuir:h.leather,bague:h.trim,or:h.trim,tete:(M,h,c,or)=>{douille9(M,c,or);M.lame(-1.8,-allonge9.spear,u=>.118*(u<.3?mix(.3,1,ease(u/.3)):max(0,1-((u-.3)/.7)**1.9)**.8),u=>.036*mix(1,.4,u),{gorge:[0,1,0,0],arete:.5,crans:[0,.1,.2,.3,.4,.5,.6,.7,.8,.88,.94,.98,1],fin:serre(L),plat:h.metal,fil:h.metal,denture:D});M.bras(u=>[0,mix(-1.8,-allonge9.spear+.03,u),mix(.022,.002,u),mix(.046,.012,u)],5,4,h.metal,{pans:true,orne:orne9.plat})}})
  linge(M,-.17,.17,.049,{n:9,sy:1});linge(M,-1.5,-1.36,.041,{n:5,sy:1})}}
 // Le marteau : une masse d'atelier, son coin de bois, un éclat en moins.
 forges9['vieille-hammer']=(M,h)=>{const Z=-.915
  M.bras(u=>[.006*sin(u*7),mix(.36,-1.03,u),mix(.055,.049,u),mix(.05,.045,u)],14,10,h.wood,{orne:orne9.noyer});linge(M,-.2,.24,.057,{n:9});linge(M,-.62,-.52,.051,{n:3,bout:0})
  M.pave(-.03,0,Z,.5,.235,.255,.032,h.trim,{orne:orne9.noir});for(const [x,l,k] of [[-.262,.06,1.09],[.205,.055,1.06]])M.pave(x,0,Z,l,.235*k,.255*k,.024,h.metal,{orne:orne9.noir});for(const s of [-1,1]){M.pave(-.03,s*.112,Z,.13,.03,.2,.01,h.trim,{orne:orne9.noir});for(const q of [-.07,.07])M.clou(-.03,s*.126,Z+q,.017,h.metal,s,.6,8)}
  M.pave(0,0,-1.07,.085,.082,.07,.012,h.wood,{orne:orne9.noyer});M.pave(.006,0,-(allonge9.hammer-.02),.05,.07,.04,.008,h.trim,{orne:orne9.noir});for(const q of [-.77,-.7])M.virole(q,.049,.03,h.trim,{sy:.92,h:.009})}
 // ---- L'état d'une arme : la rouille, les entailles, la façon ------------------------------------------------
 const rouille9=[1,.36,0,0],usure9=[.5,.16,0,0],facon13=e=>e===3?'bois':e<2?'vieille':''
 N.facon=facon13
 N.teinter=p=>{const e=p.etatArme??2,u=p.cloak?.userData;p.vieille=facon13(e);if(u?.trempe)u.trempe.value.w=rouille9[e];if(typeof remanier==='function')remanier(p);if(p.sheath)p.sheath.scale.setScalar(1)}
 const marquer=p=>{const W=p.cloak?.userData.scars?.wear.value,i=joints.indexOf('arme');if(W)W[i]=max(W[i],usure9[p.etatArme??2])}
 N.armer=(p,type,etat=2)=>{p.etatArme=type==='hands'?undefined:etat;N.teinter(p);equip(p,type);marquer(p)}
 // Les armes posées dans l'arène partagent une matière : tout le râtelier rouille ensemble.
 N.ranger=(etat=2)=>{N.rateliers=etat;armoury.vieille=etat<2?'vieille':'';const u=armoury.cloak.userData.trempe;if(u)u.value.w=rouille9[etat];for(const o of plinths)if(o.model)rackDisplay(o,o.type)}
 // Qui ramasse une arme la prend comme elle est ; qui la lâche la laisse comme elle était.
 {const u0=fight.unhand;fight.unhand=(p,h,power)=>{const e=p.etatArme,pad=u0(p,h,power);if(pad)pad.etat=e;return pad}}
 listeners.push((name,e)=>{if(name!=='take')return;const {p,pad}=e,avant=p.etatArme;p.etatArme=pad.etat??(pad.stray?avant:N.rateliers);pad.etat=avant;if(p.etatArme!==avant)N.teinter(p);marquer(p)})
 // Une lame rouillée ou une lame de bois marque, elle ne tranche pas : au début, personne ne perd un bras.
 {const g0=gash;gash=function(p,z,info={}){if((info.q?.etatArme===0||info.q?.etatArme===3)&&p.corps&&p.corps.coups[z]>=1){if(z==='tete')p.daze=max(p.daze||0,.5);return}g0(p,z,info)}}
 // ---- L'arme dans le dos, en ville ------------------------------------------------------------------------------
 // La poignée au fourreau va avec la ceinture du plastron ; sans lui, ou pour une autre arme que l'épée, on la porte en travers du dos.
 // Le fer en bas, sur la hanche gauche, hors du passage des jambes ; le manche contre l'épaule, sous les cheveux longs : rien ne touche la tête ni le casque. La lance se porte à la main (bourdon.js) ; les mains prises, elle passe en travers, du rein gauche à l'épaule droite, derrière les cheveux. Sous une cape, le marteau et la hache ne gardent que leur fer dehors.
 const dos9={sword:[[.22,.60,.325],[-.62,-.78,.05]],axe:[[.27,.58,.315],[-.64,-.76,.09]],hammer:[[.27,.54,.335],[-.64,-.76,.10]],spear:[[-.02,.26,.47],[.545,.838,.03]]},haut9={axe:[[-.19,.12,.40],[.60,.80,.02],-1],hammer:[[-.17,.10,.42],[.60,.80,.02]]},q9=[V(),V(),V(),new T.Matrix4()]
 N.dos=(p,type)=>{
  if(R.software)return;const place=p.cape.visible&&haut9[type]||dos9[type]||dos9.sword,f=type&&type!=='hands'?type+facon9(p,type)+place[0][1]:'';if((p.dos9?.cle||'')===f){if(p.dos9)p.dos9.g.visible=true;return}
  if(p.dos9){p.dos9.g.removeFromParent();p.dos9=null}if(!f)return
  const g=group(p.body),[at,vers,cote=1]=place,[x,y,z,M]=q9;weaponModel(g,type,p);z.set(...vers).normalize().negate();y.set(0,.08,1).addScaledVector(z,-z.z-.08*z.y).normalize();x.crossVectors(y,z);if(cote<0){x.negate();y.negate()} // le tranchant vers l'extérieur, pas dans les cheveux
  g.quaternion.setFromRotationMatrix(M.makeBasis(x,y,z));g.position.set(...at);g.scale.setScalar(type==='spear'?.9:.94);g.traverse(m=>{if(m.isMesh)m.castShadow=!p.light});p.dos9={g,cle:f}
 }
 // p.armeVille : ce qu'il porte en ville. Sans arme, ni fourreau ni poignée.
 {const a0=animate;animate=function(p,d){a0(p,d);if(!p.nippes&&!p.dos9)return
  const v=p.nippes&&roam?.active&&!p.sword.visible&&!pastime?.nu9?p.armeVille||'':'',cote=v==='sword'&&p.nippes?.plastron;if(p.nippes)p.sheath.visible=!!cote&&p.weapon==='sword';const veut=cote||p.nippes?.cape&&(v==='sword'||v==='spear'||p.nippes.casque)?'':v;if(veut)N.dos(p,veut);else if(p.dos9)p.dos9.g.visible=false}}
 // ---- Les photos : une pièce sur un mannequin en braies, une vieille arme sur l'établi --------------------------------
 const vues9={gants:[.98,2.2,.62,1.22],plastron:[1.12,2.35,.5,1.3],jambes:[.5,2.35,.55,.85],casque:[1.6,2.0,.55,1.75],ecu:[.82,2.0,-.35,1.0],cape:[1.0,3.0,PI-.35,1.35],cimier:[1.86,2.4,.8,2.05],tenue:[1.02,3.5,.42,1.35]}
 {const s0=stagePhoto;stagePhoto=function(k,id){
  if(k!=='nippe'&&k!=='vieille'){const p=mannequin;if(p&&(p.nippes||p.etatArme!=null)){p.etatArme=undefined;N.mettre(p,null)}return s0(k,id)}
  const p=habillerMannequin()
  if(k==='vieille'){const [type,e]=id.split('.');p.etatArme=+e||0;p.nippes=null;p.vieille=facon13(p.etatArme);const o0=weaponModel;weaponModel=function(parent,t9,owner,x){return o0(parent,t9,{...owner,vieille:p.vieille},x)};try{const r=s0('arme',type);p.hard.userData.trempe.value.w=rouille9[p.etatArme];return r}finally{weaponModel=o0;p.vieille=''}}
  p.etatArme=undefined;if(p.hard.userData.trempe)p.hard.userData.trempe.value.w=0;booth.clear();dress(p,myLook());donnerVisage(p,teintesDe(visage));N.mettre(p,id==='tenue'?{...a.nippes}:{[id]:1,...(id==='cimier'?{casque:1}:id==='cape'?{plastron:1}:{})});p.root.traverse(m=>{m.castShadow=false});p.armed=id==='ecu';equip(p,id==='ecu'?'sword':'hands');p.armed=id==='ecu';p.calm=p.armed?0:1;p.root.visible=true;for(let i=0;i<14;i++)animate(p,1/30);p.cape.flush(true);p.accents.stars.visible=p.accents.swipe.visible=false
  const [y,far,turn,h]=vues9[id]||vues9.tenue;return [[-far*sin(turn),h,-far*cos(turn)],[id==='ecu'?-.42:0,y,id==='ecu'?-.4:0]]}}
 // Une photo d'une pièce ou d'une vieille arme : nippes.photo('gants'), nippes.photo('axe',0).
 N.photo=(id,etat)=>{if(etat===undefined&&a.nippes)photos.delete('nippe:tenue');return etat===undefined?still('nippe',id):etat!==2?still('vieille',id+'.'+etat):still('arme',id)}
}
//@@ bourdon.js
'use strict'
// Le bourdon : en ville, qui n'a pas d'armure porte sa lance à la main, comme un pèlerin son bâton. Dans le dos, elle traversait les cheveux et la jambe.
//  · Arrêté, il la plante à côté de lui, droite, le talon au sol. En marche, il la soulève, la pointe un peu en avant ; elle suit le pas.
//  · Les mains prises (un jeu, un repas, une monture, un banc, un tonneau, un étal ouvert) : elle passe en travers du dos, derrière les cheveux et loin des jambes (nippes.js, dos9).
//   bourdon26.peut(p)   il peut la tenir ; bourdon26.tient(p)  de 0 à 1, elle est dans sa main
const bourdon26={on:true,peut:()=>false,tient:p=>p?.bourdon?.k||0}
if(typeof nippes==='object'&&!R.software){
 const N=nippes,B9=bourdon26,H=V(),D=V(),P9=V(),X=V(),Y=V(),Z=V(),M=new T.Matrix4(),ECH=.9,talons=new Map()
 // Où finit le manche : le talon de cette lance-là, compté depuis la poignée.
 const talonDe=g=>{const m=(()=>{let r=null;g.traverse(o=>{if(!r&&o.isMesh)r=o});return r})(),G=m?.geometry;if(!G)return .9;if(!talons.has(G.uuid)){G.computeBoundingBox();talons.set(G.uuid,G.boundingBox.max.z)}return talons.get(G.uuid)*ECH}
 B9.peut=p=>B9.on&&!!p.nippes&&p.armeVille==='spear'&&!!roam?.active&&!p.sword.visible&&!p.armed&&!p.ride&&!(p.siege>.01)&&!p.carry&&!p.pose&&!p.mise9&&!p.k&&!p.air&&!p.corps?.perdu?.size&&!(p===a&&(pastime||sheet))
 const garder=p=>{
  const cle='spear'+(typeof facon9==='function'?facon9(p,'spear'):''),q=p.bourdon;if(q?.cle===cle)return q
  q?.g.removeFromParent();const g=group(p.root);weaponModel(g,'spear',p);g.scale.setScalar(ECH);g.traverse(m=>{if(m.isMesh)m.castShadow=!p.light});g.visible=false;return p.bourdon={g,cle,k:q?.k||0,w:q?.w||0,talon:0}}
 // La main : à hauteur de hanche, l'avant-bras vers l'avant, un rien écartée ; elle remonte avec le pas. Le salut se fait de l'autre.
 {const b0=fight.bras;fight.bras=(p,A,B)=>{
  b0?.(p,A,B);const q=p.bourdon;if(!(q?.k>.001))return
  const s=p.gaucher?-1:1,m=s>0?B:A,l=s>0?A:B,w=q.w,k=ease(q.k);vers14(m,s*(.615+.02*w),.17-.07*w+.02*abs(sin(p.walk))*w,-.33+.10*w-.05*sin(p.walk)*w,k)
  if(p.salute>0){const v=sin(PI*clamp(p.salute/1.1));vers14(l,-s*(.5+.12*sin(t*13)),1.12,-.2,min(1,v*1.6)*k)}}}
 // La lance suit la main, l'image d'après la pose des bras : droite et plantée, ou soulevée et penchée vers l'avant.
 const poser=(p,q)=>{
  const o=p.hands[p.gaucher?0:1],s=p.gaucher?-1:1,w=q.w;o.hand.updateWorldMatrix(true,false);H.setFromMatrixPosition(o.hand.matrixWorld);p.root.worldToLocal(H)
  const pas=sin(2*p.walk)*w,a9=.03+.44*w+.035*pas,e=.075+.03*w;D.set(s*sin(e),cos(e)*cos(a9),-cos(e)*sin(a9)).normalize() // la tête s'écarte des cheveux et part en avant
  q.talon||=talonDe(q.g);const sol=level(p.x,p.z)-p.floor,haut=max(.2,(H.y-sol-.012)/D.y),bas=mix(haut,min(haut-.16,q.talon*.94),ease(w*1.6)) // du poing au talon
  Z.copy(D).negate();Y.set(0,.08,1).addScaledVector(Z,-Z.z-.08*Z.y).normalize();X.crossVectors(Y,Z);q.g.quaternion.setFromRotationMatrix(M.makeBasis(X,Y,Z));q.g.position.copy(H).addScaledVector(D,q.talon-bas)}
 {const a1=animate;animate=function(p,d){
  const veut=B9.peut(p),q=veut?garder(p):p.bourdon;if(q){q.k=veut?min(1,q.k+d*4.5):max(0,q.k-d*6);q.w=mix(q.w,min(1,p.v||0),min(1,d*7))}
  a1(p,d);if(!q)return;const dans=q.k>.35;q.g.visible=dans&&p.root.visible!==false;if(dans){poser(p,q);if(p.dos9?.cle?.startsWith('spear'))p.dos9.g.visible=false}}}
}
//@@ encres.js
'use strict'
// Les petits dessins au bas des lettres, à la plume, dans l'encre de celui qui écrit. Une vue de 120 sur 100 ; .a : l'encre de couleur, .l : un lavis léger, .f : un trait fin.
const encres12={
 houx:'<path class="l" d="M57 56q-3-9-12-10 1-7-7-10-1-6-9-8 1 8-5 11 3 6-3 12 7 1 8 8 7-3 11 4 8-6 17-7zM63 56q3-9 12-10-1-7 7-10 1-6 9-8-1 8 5 11-3 6 3 12-7 1-8 8-7-3-11 4-8-6-17-7z"/><path d="M57 56q-3-9-12-10 1-7-7-10-1-6-9-8 1 8-5 11 3 6-3 12 7 1 8 8 7-3 11 4 8-6 17-7zM63 56q3-9 12-10-1-7 7-10 1-6 9-8-1 8 5 11-3 6 3 12-7 1-8 8-7-3-11 4-8-6-17-7z"/><path class="f" d="M55 55Q42 46 30 33M44 46l-9 1M38 40l-1-7M65 55q13-9 25-22M76 46l9 1M82 40l1-7"/><path class="a" d="M60 52a6.500 6.500 0 1 1 .1 0zM52 66a6.500 6.500 0 1 1 .1 0zM68 66a6.500 6.500 0 1 1 .1 0z"/><path class="f" d="M57 44q1-2 3-2M49 58q1-2 3-2M65 58q1-2 3-2"/><path d="M60 68q1 14-3 24"/><path class="f" d="M16 18v10m-5-5h10m-8.500-3.500 7 7m0-7-7 7M102 74v10m-5-5h10m-8.500-3.500 7 7m0-7-7 7M103 14v6m-3-3h6M20 78v6m-3-3h6"/>',
 couverts:'<path class="l" d="M26 54h68q-2 30-34 32-32-2-34-32z"/><path d="M26 54h68q-2 30-34 32-32-2-34-32zM44 88h32M30 60q30 8 60 0"/><path class="f" d="M46 44q-6-8 0-15 5-7 0-14M60 42q-6-9 0-17 5-8 0-15M74 44q-6-8 0-15 5-7 0-14"/><path d="M10 92V60M6 34v12q0 7 4 8 4-1 4-8V34M10 34v14"/><path d="M110 92V62M110 62q-7-3-6-17 2-10 6-10t6 10q1 14-6 17z"/><path class="a" d="M57 71q-7-5-6-10 3-4 7 0 4-4 7 0 1 5-8 10z"/>',
 carotte:'<path class="a" d="M49 42q-3-9 9-10 12 0 11 10-2 25-10 50-9-24-10-50z"/><path d="M51 54q5 3 10 1M59 66q4 1 7-1M55 77q3 2 6 0"/><path d="M58 32Q49 19 36 17q5 11 19 15M60 32Q57 15 62 4q7 14 2 28M64 32q6-13 21-14-6 12-18 15"/><path class="f" d="M57 30Q50 23 43 20M62 30q0-12 0-20M66 31q6-7 13-10"/><path class="f" d="M10 44q12-5 18-1t18-1M72 42q10-4 18 1t20-2M20 52h7M94 53h8M30 60h4"/><text x="74" y="82" class="t">la tête</text><text x="74" y="93" class="t">en bas</text>',
 arrosoir:'<path class="l" d="M30 46h42l5 44H25z"/><path d="M30 46h42l5 44H25zM28 58h45M26 80h49"/><path d="M34 46Q30 16 52 16t18 30M74 70l22-30M76 80l28-32M92 32l18 16-7 3-13-12z"/><path class="f" d="M106 56l3 8M113 52l4 8M100 61l3 8M110 68l3 8M117 64l2 7"/><path class="a" d="M50 62q7 9 0 14-7-5 0-14z"/>',
 lavande:'<path d="M52 97Q53 72 43 48M58 97q0-30 2-52M65 97q-1-24 12-46"/><path class="a" d="M43 48q-9-5-7-13-5-8 2-14-1-9 5-13 6 6 3 14 5 7 1 14 3 7-4 12zM60 45q-7-6-4-13-5-8 1-15-3-8 3-14 6 6 3 14 6 7 1 15 3 7-4 13zM77 51q-6-7-1-14-3-9 4-14 0-8 7-12 4 8 0 14 3 8-3 14 1 8-7 12z"/><path d="M46 74q12 7 25 0M50 74l-8 9M66 75l9 8"/><path class="f" d="M97 44q7-5 14-3M99 52q7-1 13 4M93 36q4-8 11-10M96 60q6 3 8 9"/><text x="78" y="92" class="t">tchoum</text>',
 soleils:'<path d="M36 98Q28 72 45 48M86 98q9-28-10-46"/><path d="M34 78Q18 76 12 64q14-3 21 10M89 78q14-1 20-13-14-3-20 9"/><path class="a" d="M44 24Q44 13 47 13 51 18 50 24M50 24Q56 14 58 16 59 22 55 27M55 27Q65 22 66 25 63 31 57 33M57 33Q68 34 68 37 63 40 56 38M56 38Q65 45 63 48 57 48 52 42M52 42Q56 53 53 54 48 51 47 44M47 44Q44 55 41 54 39 49 42 42M42 42Q33 50 31 48 32 42 38 38M38 38Q27 40 26 37 30 33 37 33M37 33Q26 28 28 25 34 24 39 27M39 27Q33 18 36 16 41 18 44 24M76 28Q79 17 82 18 84 23 81 29M81 29Q89 22 91 24 90 30 84 33M84 33Q96 31 96 34 92 38 85 38M85 38Q96 43 94 46 89 47 83 43M83 43Q89 52 87 54 81 52 78 46M78 46Q79 57 76 57 72 53 73 46M73 46Q68 56 65 54 64 48 69 43M69 43Q59 48 58 45 60 40 67 38M67 38Q56 37 56 34 61 31 68 33M68 33Q59 26 61 24 67 24 71 29M71 29Q67 18 71 18 75 21 76 28"/><path class="l" d="M37 34a10 10 0 1 0 20 0 10 10 0 1 0-20 0zM67 37a9 9 0 1 0 18 0 9 9 0 1 0-18 0z"/><path d="M37 34a10 10 0 1 0 20 0 10 10 0 1 0-20 0zM67 37a9 9 0 1 0 18 0 9 9 0 1 0-18 0z"/><path class="f" d="M43 32q2-2 3 0M50 32q2-2 3 0M44 38q3 3 7 0M71 35q2-2 3 0M78 35q2-2 3 0M73 41q3 3 6 0"/>',
 traite:'<path class="l" d="M28 22h62v58q0 10-9 10H28z"/><path d="M28 12q-11 0-11 8 0 7 11 7M28 12h64q11 0 11 8 0 7-13 7H28M28 27v55q0 9-10 9h62q10 0 10-10V27M18 91q-8 0-8-7h18"/><path class="f" d="M38 37h42M38 45h38M38 53h42M38 61h18"/><path class="a" d="M42 80q-4-9 2-12 7-1 7 6-1 8-9 6zM66 82q-5-8 0-12 7-2 8 5 0 8-8 7z"/><path class="f" d="M43 75q2-3 5-1M67 77q2-4 5-1"/><text x="94" y="50" class="t">paix</text>',
 citrouille:'<path class="a" d="M54 34Q22 24 12 54q-5 30 21 37 21 5 42 0 27-7 22-37-10-30-43-20z"/><path d="M54 34q-15 28-2 58M54 34q17 28 5 58M42 34q-24 26-11 57M68 34q24 26 9 57"/><path d="M52 34q-1-14 9-18l3 6q-5 3-4 12M61 17q12-9 19 1-9 6-16 3"/><path class="f" d="M108 93V80m-5 13 5-7 5 7M103 83h10M108 77a4 4 0 1 1 .1 0"/><text x="100" y="66" class="t">toi</text>',
 fleur:'<path d="M44 98Q38 62 52 42 62 27 78 31"/><path d="M43 80Q26 78 18 64q17-3 25 12M44 66q12-2 20-14 6 14-19 20"/><path class="a" d="M78 31q-4-14 8-18 2 7 7 8 7-5 14 0-2 6 1 11 6 4 3 11-8 1-11 5-7 5-13 0-1-7-6-9-4-3-3-8z"/><path d="M89 34a5 5 0 1 0 .1 0M93 40l5 5M88 44l1 6M95 36l6-1"/><path class="f" d="M100 62q-2 8-9 12M108 58q0 10-6 17M92 60q-3 4-8 6"/><text x="66" y="92" class="t">bonjour</text>',
 boite:'<path class="l" d="M29 54V31q0-16 14-17l24-2q14 0 14 16l1 22z"/><path d="M50 97l-1-43M60 97l0-44M43 98q12-4 25 0"/><path d="M29 54V31q0-16 13-17t14 17l1 21zM42 14l25-2q14 0 14 16l1 22-25 2"/><path d="M35 34l15-1M40 44q3-3 5 0"/><path class="a" d="M74 30V4l17 6-16 6"/><path class="f" d="M19 57V13m-3 4 3-4 3 4m-6 36 3 4 3-4M28 64l55-3"/><text x="2" y="40" class="t">42 ?</text><text x="69" y="78" class="t">à peu près</text>',
 gustave:'<path class="l" d="M9 73l25-14q-4-14 12-21 13-4 16-13 3-12 17-12 14 1 13 15 0 7-6 12 3 22-17 32-18 8-35 0l-22 6z"/><path d="M9 73l25-14q-4-14 12-21 13-4 16-13 3-12 17-12 14 1 13 15 0 7-6 12 3 22-17 32-18 8-35 0l-22 6zM9 73l24-3"/><path d="M36 60q11-17 35-10-4 17-29 19M44 62q10-2 18-8M43 66q12-1 21-9"/><path d="M92 25l11 5-12 4"/><circle class="p" cx="82" cy="25" r="2"/><path class="a" d="M64 15Q77 1 91 13l10 2q-8 5-37 2z"/><path d="M66 42L43 64M36 63l17-4 4 15-17 4zM38 66q9 5 16 0"/><path d="M55 77l-2 13m-6 3 6-3 7 3M68 75l1 14m-6 3 6-3 7 3"/><path class="f" d="M108 12l4-5M110 20l6-2M104 6l1-5"/>',
 chat:'<path class="l" d="M44 92q-11-2-11-20t13-26q-6-6-6-16V15l11 9q8-3 16 0l11-9v15q0 10-6 16 13 9 13 28t-10 18z"/><path d="M44 92q-11-2-11-20t13-26q-6-6-6-16V15l11 9q8-3 16 0l11-9v15q0 10-6 16 13 9 13 28t-10 18zM85 86q20 1 17-22-2-11-9-7 1 14-9 16"/><path d="M36 62q-15-5-14-21 2-8 8-4 1 11 10 16M23 42l3 3M27 38l2 4"/><path d="M47 33q3-3 6 0M65 33q3-3 6 0M57 39h4l-2 3zM59 42q-3 4-6 2M59 42q3 4 6 2"/><path class="f" d="M44 38l-11-2M44 41l-11 2M74 38l11-2M74 41l11 2M54 92v-8M64 92v-8"/><path class="f" d="M12 30l-6-3M14 22l-4-5M22 18V11"/>',
 pave:'<g class="d"><path d="M8 30h32v24H8zM43 30h32v24H43zM78 30h34v24H78zM8 57h15v24H8zM26 57h32v24H26zM61 57h32v24H61zM96 57h16v24H96z"/></g><path class="a" d="M50 49q-3-9 2-14 6-3 9 3 2 6-2 13zM52 51l7 1"/><path class="f" d="M43 24h32m-28-3-4 3 4 3m24-6 4 3-4 3M8 88h85m-81-3-4 3 4 3m77-6 4 3-4 3"/><text x="51" y="19" class="t">412</text><text x="40" y="98" class="t">94 pavés</text>',
 trefle:'<path d="M58 97q2-22 2-41"/><g><path class="l" d="M60 54Q38 57 36 42q1-11 12-9 10 3 12 21zM60 54Q82 57 84 42q-1-11-12-9-10 3-12 21zM60 54Q48 33 55 25q7-6 13 1 5 9-8 28z"/><path d="M60 54Q38 57 36 42q1-11 12-9 10 3 12 21zM60 54Q82 57 84 42q-1-11-12-9-10 3-12 21zM60 54Q48 33 55 25q7-6 13 1 5 9-8 28z"/></g><path class="f" d="M59 53Q50 50 43 41M61 53q9-3 16-12M60 50q-1-10 1-20M59 78q10-3 16-12M59 88q-12-2-18-11"/><path class="f" d="M92 88q3-7 9-3 6-5 9 2-1 6-9 10-8-4-9-9z"/>',
 dragon:'<path class="l" d="M18 86q-5-26 18-31 12-2 16-12l6-20q4-12 18-11 13 1 17 9l19 1-1 9-14 6 13 8-3 9-23 1q-8 2-9 11 0 14-8 20z"/><path d="M18 86q-5-26 18-31 12-2 16-12l6-20q4-12 18-11 13 1 17 9l19 1-1 9-14 6 13 8-3 9-23 1q-8 2-9 11 0 14-8 20zM30 86v8M38 86v8M56 86v8M64 86v8M19 82Q4 84 4 66l-3 6M4 66l6 5"/><path d="M60 18l-9-2 5 9-9 1 5 8-9 3 4 7-10 1 2 8-10-2 1 9"/><path class="f" d="M36 70q2-16 18-18-2 7 2 9-7 1-7 7-8-2-13 2z"/><circle class="p" cx="79" cy="22" r="2.200"/><path d="M73 15l9 3"/><path class="f" d="M106 25l1 0M112 14q4-4 1-9M118 17q4-3 2-8"/><path class="a" d="M99 47q-8-3-6-12l0-6 5 3h4l5-3 0 6q2 9-8 12z"/><path class="f" d="M96 37q1-1 2 0M101 37q1-1 2 0M98 41q1 1 3 0M101 47q9 4 9 14"/><text x="78" y="84" class="t">Rooo !</text>',
 ruban:'<path class="a" d="M60 45Q42 20 20 26 8 32 13 48q8 12 26 6 12-4 21-9zM60 45q18-25 40-19 12 6 7 22-8 12-26 6-12-4-21-9z"/><path class="a" d="M55 50L36 92l11-4 5 9 13-44M65 50l21 40-11-3-4 10-13-44"/><path d="M53 38q7-5 14 0 3 8-1 14-7 4-13 0-3-7 0-14z"/><path class="f" d="M52 42q-14-8-28-8M52 48q-12 4-24 3M68 42q14-8 28-8M68 48q12 4 24 3"/><text x="4" y="98" class="t">rouge</text>',
 poule:'<path class="l" d="M22 40q-8-14 2-18 8 12 24 14 14-2 18-16 2-10 12-9 11 2 9 14-1 6-4 10 6 28-18 38-22 6-36-8-10-10-7-25z"/><path d="M22 40q-8-14 2-18 8 12 24 14 14-2 18-16 2-10 12-9 11 2 9 14-1 6-4 10 6 28-18 38-22 6-36-8-10-10-7-25z"/><path d="M34 52q14-8 30 0-4 16-20 14-8-4-10-14M42 58q8-2 14-5M42 62q8-1 12-5"/><path class="a" d="M70 12q-2-8 4-6 2-6 6-1 6-3 5 3 5 0 3 6"/><path class="a" d="M86 28q5 2 2 7-4 1-4-5z"/><path d="M88 20l10 4-10 3M76 17l7 3"/><circle class="p" cx="80" cy="21" r="1.700"/><path d="M50 74l-2 14m-6 3 6-3 6 3M60 73l1 14m-6 3 6-3 6 3"/><path class="f" d="M12 90q0-9 5-9t5 9q-5 5-10 0zM92 86q0-9 5-9t5 9q-5 5-10 0zM104 93q0-9 5-9t5 9q-5 5-10 0z"/>',
 aiguille:'<path d="M14 88L94 14q8-4 6 3L18 90z"/><path class="f" d="M88 22l7-6"/><path class="a s" d="M92 19q18 10 12 28-8 16-28 10-24-8-34 6-6 12 8 18 16 4 22-8 2-10-8-11-10 1-9 10 3 14 22 14 18-2 27-14"/><path class="f" d="M8 60h9m5 0h9m5 0h9" /><circle cx="24" cy="26" r="11"/><circle class="p" cx="21" cy="23" r="1.400"/><circle class="p" cx="27" cy="23" r="1.400"/><circle class="p" cx="21" cy="29" r="1.400"/><circle class="p" cx="27" cy="29" r="1.400"/>',
 epee:'<path class="l" d="M4 51l26-7 60-1v15l-60-1z"/><path d="M4 51l26-7 60-1M4 51l26 6 60 1M90 34q7 16 0 33M94 46h12v9H94z"/><circle class="a" cx="112" cy="50.500" r="5"/><path class="f" d="M26 51h60M98 46v9M102 46v9"/><path class="a s" d="M20 79l10 9 20-22"/><text x="58" y="88" class="t">à suivre</text>',
 hamecon:'<path d="M60 0v44q0 26-17 26-15-1-15-16l8 7M28 54l-5 9"/><circle cx="60" cy="42" r="3"/><path class="a" d="M54 14q6-9 12 0 1 12-6 15-7-3-6-15z"/><path class="f" d="M54 20h12M4 88q9-9 18 0t18 0 18 0 18 0 18 0 18 0M14 97q9-8 18 0t18 0 18 0 18 0 18 0"/><path class="f" d="M84 66q10-10 20-1l8-6v14l-8-6q-10 8-20-1z"/>',
 homard:'<path class="a" d="M50 40q10-8 20 0l3 20q-1 10-6 14l4 14-11-4-11 4 4-14q-5-4-6-14z"/><path d="M52 54h17M51 62h19M53 70h15"/><path class="a" d="M46 42Q30 38 28 26 14 24 16 12q6 6 11 4 0-8 8-10 8 8 2 18 4 8 13 12M74 42q16-4 18-16 14-2 12-14-6 6-11 4 0-8-8-10-8 8-2 18-4 8-13 12"/><path d="M46 54L30 50M46 60l-17 2M48 67l-15 8M74 54l16-4M74 60l17 2M72 67l15 8"/><circle class="p" cx="56" cy="45" r="1.600"/><circle class="p" cx="65" cy="45" r="1.600"/><path class="f" d="M56 40Q50 22 54 6M64 40q6-18 2-34"/><path d="M57 50q4 3 7 0"/>',
 etoiles:'<path class="l" d="M10 66L64 30l12 18-54 34z"/><path d="M10 66L64 30l12 18-54 34zM26 56l11 17M61 32l12 18M64 30l8-5 13 20-9 4M10 66l-5 4 9 14 8-2M44 66L30 98M48 64l12 34M46 66v28"/><g class="a"><path d="M100 14l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z"/></g><path class="f" d="M84 8v6m-3-3h6M110 46v6m-3-3h6M94 58v4m-2-2h4M52 8v6m-3-3h6M20 26v6m-3-3h6M36 14v4m-2-2h4"/><path class="f" d="M92 30l-6 4M112 36l3 4"/>',
 gateau:'<path class="l" d="M12 94V78h92v16zM22 78V62h72v16zM33 62V47h50v15zM43 47V34h30v13z"/><path d="M12 94V78h92v16zM22 78V62h72v16zM33 62V47h50v15zM43 47V34h30v13zM4 96h108"/><path class="a s" d="M12 80q6 8 11 0t12 0 12 0 12 0 12 0 12 0 12 0 9 0M22 64q6 7 10 0t11 0 11 0 11 0 11 0 11 0 7 0M33 49q5 6 9 0t9 0 9 0 9 0 14 0"/><path d="M50 34q-2-12 4-14l-1-9 5 4h5l5-4-1 9q6 3 4 14zM71 32q7 0 5-9"/><path class="f" d="M55 21h1M62 21h1M57 24q2 2 4 0"/><path class="f" d="M24 40l-4-5M18 48l-6-2M94 40l5-5M100 48l6-1M28 28l-2-6M88 28l3-6"/>',
 coquillage:'<path class="l" d="M22 62q-2-32 30-40 34-4 42 24 4 20-14 32-20 12-40 4-16-6-18-20z"/><path d="M22 62q-2-32 30-40 34-4 42 24 4 20-14 32-20 12-40 4-16-6-18-20zM40 82q-18 0-26 12 20 4 34-9"/><path d="M52 22q-18 14-10 32 10 14 26 6 12-8 6-20-8-8-18-3-8 6-3 13 6 5 12 1 3-5-2-7M42 54q-10 4-20 8M68 60q8 10 12 18M74 40q10 2 20 6M58 28q8-4 12-3"/><path class="f" d="M99 76q6 2 11-1M97 83q8 4 16 0M93 90q8 5 17 2"/><text x="98" y="70" class="t">chhh</text>'}
const encre12=(k,cls='')=>encres12[k]?'<svg class="encre12 '+cls+'" viewBox="0 0 120 100" aria-hidden="true">'+encres12[k]+'</svg>':''
//@@ lettres.js
'use strict'
// Les lettres des habitants. Chacun écrit avec sa main, son papier, ses taches et ses fautes ; la boîte, le pigeon et l'écran sont dans courrier.js.
//   pli12(id,{…})   de : qui écrit          papier : parchemin, sac, copeau, marin, cahier        haut : ce qui est écrit au-dessus
//     t : la lettre, un paragraphe par ligne vide ; « - objet|prix » fait une ligne de facture ; {nom} est ton prénom ; t peut être une fonction qui rend le texte
//     sig, ps : la signature, le post-scriptum     marge : un mot griffonné à côté       avant : ce que l'on remarque avant d'ouvrir
//     dessin, taches : ce qui est dessiné (encres.js), ce qui a coulé      rep : les réponses que l'on peut donner, que la suite retient
//     apres : la lettre dont il faut avoir fini le service       avec : elle arrive en même temps qu'une autre        si : une condition
//     pas : le service, étape par étape         don : le cadeau (dons.js)
//   Une étape : but (ce qu'il faut faire), puis parle:'id' | apporte:[mets],a:'id' | miette | salue:n | trouve:'quoi',n | peche:n | gagne:n | va:[x,z,rayon] | …
//     dit : la petite scène. Une réplique par ligne ; « > réponse | ce qu'il répond » sous la réplique ; entre deux étoiles, un geste.
// Une lettre tient sur un écran de téléphone. On la relit à voix haute ; ce qui est plat s'en va.
const plis12={},suite12=[],pli12=(id,o)=>{o.id=id;plis12[id]=o;const i=o.place?suite12.indexOf(o.place):-1;i<0?suite12.push(id):suite12.splice(i+1,0,id)} // place : juste après telle autre

pli12('boite',{memo:'Tu as donné ton avis sur sa boîte. Elle a surtout retenu le mot « penche ».',de:'pernelle',papier:'copeau',haut:'Ce matin, vite',t:`Salut {nom},

Voilà ta boîte aux lettres. Je l’ai taillée à l’aube. Le toit est droit. C’est la rue qui penche.

Quand tu as du courrier, le drapeau se lève. S’il ne se lève pas, tape dessus. S’il se lève tout seul, tape aussi.

Passe me voir à la taverne. Dis-moi comment tu la trouves. Mais dis-le gentiment : j’ai rangé la scie.`,sig:'Pernelle',ps:'J’ai coupé la feuille à ma règle. Elle est un peu courte. Alors si la fin de la phr',dessin:'boite',
 pas:[{parle:'pernelle',but:'Dire à Pernelle ce que tu penses de sa boîte. Elle est à la taverne',dit:`
Ah ! Ma boîte. *Elle pose sa chope bien droite. La chope glisse.* Alors ?
> Elle est parfaite. | Parfaite ? *Elle se lève d’un bond.* Il y a un piège. Je vais vérifier. … Non. Elle est juste bien. Ça fait drôle.
> Elle penche un peu. | À gauche ? … À gauche, c’est voulu. C’est pour la pluie. À droite, tu m’aurais fait peur.
*Elle tire un paquet de dessous le banc.* Avec les chutes, j’ai fait un porte-lettres. Cinq fentes. J’en voulais six. C’est la règle qui a décidé.`}],don:'porte_lettres'})

pli12('gustave',{memo:'Il t’a prêté Gustave. Gustave trouve qu’il t’a prêté Anselme.',de:'anselme',papier:'parchemin',haut:'À {nom}, salut et gloire !',t:`On t’a donné une boîte. Il te manque une poste. Je te prête Gustave.

Gustave a porté mille lettres. Il a passé la mer, deux orages et une soupe. Un jour, un faucon l’a regardé de travers. On n’a jamais revu le faucon.

Il ne demande pas de salaire. Une miette, c’est tout. Mais de ta main : il est très à cheval là-dessus. Ce qui est rare, pour un pigeon.`,sig:'Anselme, qui a tout vu',ps:'S’il te raconte l’histoire de la soupe, elle est vraie.',dessin:'gustave',taches:[['miettes',62,88,.8,20]],
 pas:[{miette:1,but:'Offrir une miette à Gustave, sur ta boîte',manque:'Trouver de quoi faire une miette : la boulangerie est sur la place',dit:`
*Gustave regarde la miette. Il te regarde. Il regarde la miette.*
> Elle est pour toi. | *Il la prend du bout du bec. On jurerait qu’il a dit merci. On jurerait qu’il ne recommencera pas.*
> C’est de la bonne. | *Il goûte. Il ferme un œil. C’est de la bonne.*
*Il ajuste sa sacoche et claque des talons. Sous la boîte, Anselme a laissé un paquet : « Un perchoir. Gustave dort où il veut. Mais il aime qu’on l’invite. »*`}],don:'perchoir'})

pli12('bonjour',{memo:'Tout a commencé par un bonjour à un chat.',de:'nine',papier:'parchemin',haut:'Pour toi seulement',t:`{nom} !

Je ne répète jamais rien. C’est pour ça que je t’écris.

Il paraît que tu as dit bonjour à un chat. Un bonjour très long. Avec la main.

Moi, je trouve ça très bien. Je ne l’ai dit à personne. Enfin, à Perrine, mais elle avait deviné. Et à Florimond, parce qu’il passait. Et au lavoir, mais tout bas.

Réponds-moi juste : c’est vrai ?`,sig:'Nine',ps:'Dépêche-toi. Florimond cherche déjà une rime.',dessin:'chat',taches:[['eau',90,52,1,0]],
 rep:[['C’est vrai.','« C’est vrai. » Gustave emporte ta réponse. Il marche très vite, pour un pigeon.'],['C’est faux.','« C’est faux. » Gustave emporte ta réponse. Il a l’air déçu.']]})

pli12('sieste',{memo:'Tu lui as gardé une brioche. Il l’a gardée après toi.',de:'garde2',papier:'sac',haut:'De mon poste, debout',t:`Salut {nom},

Je t’écris en gardant. Je garde même les yeux fermés, pour mieux entendre.

Hermine compte mes siestes. Elle en a noté quatre. Moi, je n’en ai senti que trois.

Il me faudrait une brioche. Pas pour la manger : pour rester éveillé. Bon, un peu pour la manger. Mais après, je reste éveillé.`,sig:'Eudes, bien réveillé',ps:'On dit que tu parles aux chats. Demande-leur leur secret, pour les siestes.',marge:'Ça, ce n’est pas moi.',mordue:true,taches:[['beurre',62,30,1.1,0],['miettes',84,14,.8,40]],
 pas:[{apporte:['brioche'],a:'garde2',but:'Apporter une brioche à Eudes, devant l’hôtel de ville',manque:'Acheter une brioche pour Eudes : la boulangerie est sur la place',faim:'*Il renifle l’air autour de toi. Il est très poli. Il ne dit rien. Son ventre, si.*',dit:`
*Il voit la brioche. Il se redresse. Tout le bâtiment a l’air mieux gardé.* Elle est pour moi ?
> Elle est pour le garde. | Alors je la garde. *Il la garde trois secondes. Il mord.* Voilà. Bien gardée.
> C’est contre le sommeil. | *Il mord. Ses yeux s’ouvrent en entier. On ne les avait jamais vus en entier.*
Prends mon coussin de ronde. Il a fait toutes les nuits avec moi. Maintenant, je m’assois à côté, pour ne pas dormir. *Il s’assoit à côté. Il dort.*`}],don:'coussin_ronde'})

pli12('proces',{memo:'Cinq bonjours, dûment constatés.',de:'garde1',papier:'parchemin',regle:true,haut:'PROCÈS-VERBAL Nº 118',t:`Art. 1. Ce matin, {nom} a marché sur le pavé 412. Pied gauche.

Art. 2. Le pavé va bien.

Art. 3. Entre le pavé 412 et le pavé 506, aucun bonjour n’a été relevé. Or il y avait du monde.

Art. 4. {nom} saluera cinq habitants. Tous différents. J’ai vérifié : il y en a assez.`,sig:'Hermine, garde',ps:'On me signale des fiançailles avec un chat. Merci de déclarer le chat.',dessin:'pave',
 pas:[{salue:5,but:'Saluer cinq habitants, tous différents'},{parle:'garde1',but:'Rendre compte à Hermine, devant l’hôtel de ville',dit:`
Cinq bonjours. *Elle trace cinq petits traits, à la règle.* J’en avais compté cinq. C’est agréable, quand le monde tombe juste.
> J’aurais pu en faire six. | Six n’était pas demandé. *Elle note : « A proposé un sixième. » Elle souligne. Deux fois.*
> Et le chat ? | Le chat n’a rien voulu signer.
Voici ton certificat. Article unique. Accroche-le droit. Je passerai.`}],don:'certificat'})

pli12('orage',{memo:'Tu as porté une lettre à un cheval. Il l’a mangée. Vous vous êtes compris.',de:'martin',papier:'cahier',avant:'Sur l’enveloppe : « Pour Orage, troisième stalle ». Gustave s’est trompé de cheval.',a:'Orage',haut:'Mardi soir, à l’écurie',t:`Cher Orage,

Aujourd’hui, il y a eu du vent. Tu as eu peur d’un sac. Moi, d’un monsieur. On a bien travaillé.

J’ai dit bonjour à Dame Brune. Elle n’a pas entendu. Mais je l’ai dit.

Je voudrais parler à {nom}, un jour. Je n’ose pas. Toi, tu pourrais ? Un petit signe de tête. Tu fais ça très bien.`,sig:'Ton Martin',ps:'Mange le trèfle, cette fois. Pas la lettre.',dessin:'trefle',
 pas:[{va:[-35.1,79.1,2.1],but:'Porter la lettre à son vrai destinataire : Orage, aux Lices',porte:'lettre',dit:`
*Orage renifle l’enveloppe. Il la lit, sans doute. Puis il la mange.*
> Il avait dit : pas la lettre. | *Orage te regarde. Il te fait un petit signe de tête. Il fait ça très bien.*
> C’est bien ce que je pensais. | *Il mâche. C’était pour lui. Il en fait ce qu’il veut.*`},{parle:'martin',but:'Trouver Martin, le palefrenier',dit:`
*Son balai s’arrête.* Tu… tu l’as lue ?
> Un petit peu. | *Il devient très rouge.* Alors tu sais. … Alors c’est dit. … C’était plus facile que prévu.
> Orage l’a mangée. | *Il sourit à ses bottes.* Il garde tout. C’est sa façon. … Bonjour, au fait. Voilà. Je l’ai dit.
Il t’a… il t’a répondu. *Il te tend une feuille. Il y a un sabot dessus.* C’est long, pour lui.`}],don:'reponse_orage'})

pli12('mille',{memo:'Un poisson pour le plus grand acteur du monde.',de:'lison',papier:'cahier',haut:'CHAPITRE MILLE',t:`Le chevalié {nom} arriva à minuit et demi. Il fesait noir. Le dragon tenait Moustique dans sa grande gueule !!! (Moustique, c’est mon chat. Il joue son propre rôle.)

Et là…

Et là c’est tout. Moustique veut plus jouer. Il dit qu’un acteur, sa mange. Il lui faut un poisson. Un vrai. Après, il fera semblant d’avoir peur. Il a promi.`,sig:'Lison, hauteur',ps:'Moustique é pas au courant pour le mariage. Il veut bien si y a du poisson.',dessin:'dragon',taches:[['confiture',95,88,.72,30]],
 pas:[{peche:1,but:'Pêcher un poisson pour Moustique, au bout du ponton'},{parle:'lison',porte:'poisson',but:'Porter le poisson à Lison. Elle court autour de la fontaine',dit:`
UN POISSON ! *Moustique sort de nulle part. Il y retourne, avec le poisson.*
> Et le dragon ? | Il attend. … Ça y est ! Moustique a fait semblant d’avoir peur ! Il a même fermé les yeux ! … Il dort. C’est encore mieux.
> Il joue bien ? | C’est le plus grand acteur du monde. Il fait le chat. On y croit TOUT LE TEMPS.
Tiens, c’est la couverture du livre. Toi, t’es à gauche. À droite aussi, parce que j’ai raté la première fois.`}],don:'chapitre_mille'})

pli12('rouge',{memo:'Tu as porté un ruban rouge, qui était vert, et tu n’as rien dit de trop.',de:'aldric',papier:'parchemin',haut:'De mon étal, en confidence',t:`Cher {nom},

Odile et moi, cela fera vingt et un ans jeudi. J’ai choisi pour elle un ruban rouge. Un rouge profond. Un rouge de laitue au printemps.

Je voudrais qu’elle l’ait sans façon. Si je le lui donne moi-même, j’aurai l’air de lui demander s’il est bien rouge. Or il est rouge.

Passe le prendre à mon étal, veux-tu ? Et porte-le-lui comme une chose toute simple.`,sig:'Ton Aldric',ps:'Pour ton mariage, j’ai un très beau voile blanc. Je l’ai fait vérifier.',dessin:'ruban',
 pas:[{parle:'aldric',but:'Prendre le ruban à l’étal d’Aldric',dit:`
Le voici. *Il le tient comme un oiseau. Il est vert.* Rouge, n’est-ce pas ?
> Très rouge. | *Il respire.* Je le savais. Il m’a paru rouge dès le premier jour.
> Il est magnifique. | Ce n’était pas ma question. … *Il sourit.* C’est très délicat de ta part.
Va vite. Et ne lui dis pas que je tremblais.`},{parle:'odile',porte:'ruban',but:'Porter le ruban à Odile, Au Fil d’Or',dit:`
*Elle ferme les yeux. Elle le touche du bout des doigts.* Rouge.
> Il est vert. | Chut. *Elle le noue à son poignet.* Il est rouge depuis vingt et un ans. On ne change pas une couleur qui marche.
> Parfaitement rouge. | *Elle te regarde longtemps.* Toi, tu sais tenir un secret. Une aiguille, on verra.
Dis-lui que je l’ai reconnu les yeux fermés. Et prends le reste du rouleau : j’en ai fait un nœud, pour chez toi.`}],don:'noeud_rouge'})

pli12('oeufs',{memo:'Trois œufs retrouvés. Et un pouce.',de:'basile',papier:'parchemin',haut:'(Lis tout bas, elle écoute.)',t:`{nom}, la Générale a pondu. Trois fois. Nulle part où il fallait.

Elle cache ses œufs pour voir si je tiens à elle. Un vers l’arène, un aux Lices, un au port. Moi, je cherche. Elle me suit, et elle compte les points.

Si tu les trouves, porte-les à deux mains. Et si elle te croise, marche droit. Elle juge les démarches.`,sig:'Basile',poule:true,ps:'Elle est vexée. Elle pensait être invitée au mariage.',dessin:'poule',
 pas:[{trouve:'oeuf',n:3,but:'Retrouver les œufs de la Générale : vers l’arène, aux Lices, au port'},{parle:'basile',porte:'oeufs',but:'Rapporter les œufs à Basile, à la Ménagerie',dit:`
*Il compte à voix basse.* Un. Deux. Trois. … Quatre ? *Il regarde mieux.* Ah non. Ça, c’est mon pouce.
> Elle doit être contente. | *La Générale passe. Elle ne regarde personne.* Elle est folle de joie.
> Et si elle recommence ? | Elle recommencera. C’est comme ça qu’elle dit bonjour.
J’en ai peint un, dur, pour toi. C’est elle, de profil. Elle a posé. Enfin, elle est passée.`}],don:'oeuf_generale'})

pli12('merci',{memo:'Un fil coupé à ta manche. C’était l’autre manche.',de:'odile',apres:'rouge',papier:'parchemin',haut:'Entre deux ourlets',t:`{nom},

Aldric m’a demandé si le ruban m’avait plu. J’ai répondu : « Il est d’un rouge rare. » Il a sifflé jusqu’au soir.

Tu aurais pu lui dire. Tu ne l’as pas fait. En couture, on appelle ça un point invisible. Ce sont les plus solides.

Il y a un fil qui dépasse à ta manche. Passe, je te le coupe. On fera semblant que c’est pour le fil.`,sig:'Odile',ps:'Non. L’autre manche.',dessin:'aiguille'})

pli12('facture',{memo:'Une victoire, propre, versée sur une vieille facture.',de:'brune',papier:'parchemin',regle:true,haut:'FACTURE',t:`Doit : {nom}.

- Un compliment : « Pas si mal, ta garde »|1
- Un hochement de tête|1
- Un demi-sourire (erreur de ma part)|offert

À rendre : une victoire. N’importe laquelle, mais propre.

Délai : aucun. Je ne cours pas après les gens. Je les attends.`,sig:'Dame Brune',ps:'Vœux de mariage : compris dans le prix.',dessin:'epee',
 pas:[{gagne:1,but:'Gagner un duel, proprement, pour Dame Brune'},{parle:'brune',but:'Faire solder ta facture par Dame Brune, aux Lices',dit:`
J’ai regardé. *Elle ouvre son carnet. Elle raye une ligne, lentement.* Soldé.
> C’était propre ? | C’était… *Elle cherche un mot moins gentil. Elle n’en trouve pas.* Oui.
> On est quittes. | Non. *Elle écrit une nouvelle ligne.* Ça, c’était un très beau duel. Tu me dois encore quelque chose.
Prends ce heaume. Il est trop petit pour une tête. Il tiendra tes factures. *Elle a l’air de penser qu’il y en aura d’autres.*`}],don:'presse_papier'})

pli12('poisson',{memo:'Un quart d’heure de silence, au bout du ponton. Vous avez beaucoup parlé.',de:'goulven',papier:'marin',seul:true,t:'Poisson. Toi. Ponton.',sig:'G.',ps:'Un chat. Bon.',dessin:'hamecon',taches:[['eau',70,72,1.4,0]],
 pas:[{peche:1,but:'Pêcher au bout du ponton, à côté de Goulven'},{parle:'goulven',but:'Dire bonjour à Goulven. Ou ne rien dire',dit:`
Hmpf. *Il pousse son seau de la largeur d’une main. C’est pour que tu t’assoies.*
> *S’asseoir.* | *La mer passe. Un quart d’heure aussi. Il hoche la tête. Vous avez beaucoup parlé.*
> Il fait beau. | … *Il réfléchit.* Hmpf. *C’était un oui.*
*Il décroche une ficelle de vieux flotteurs et te la pose dans les bras.* Fenêtre. *Il veut dire : ça fera joli à ta fenêtre.*`}],don:'flotteurs'})

pli12('traduction',{memo:'Elle t’a appris à lire entre « toi » et « ponton ».',de:'rozenn',avec:'poisson',papier:'marin',haut:'{nom} !',t:`GOULVEN T’A ÉCRIT ! TROIS MOTS ! JE NE L’AI PAS VU SI BAVARD DEPUIS LA GRANDE MARÉE !

JE TE TRADUIS : « Il fait doux, ça mord, viens t’asseoir près de moi. Ta compagnie me ferait grand plaisir. »

C’EST ÉCRIT LÀ, ENTRE « TOI » ET « PONTON » ! IL FAUT SAVOIR LIRE !`,sig:'ROZENN',ps:'(Vas-y, s’il te plaît. Il a repassé sa chemise.)',dessin:'homard',taches:[['eau',14,20,.9,0]]})

pli12('etoile',{memo:'Une étoile de plus, là-haut. Elle porte ton nom, à côté de la soupe.',de:'ysee',papier:'parchemin',nuit:true,haut:'Le 32, très tard ou très tôt',t:`{nom},

J’en ai trouvé une que personne n’avait comptée. Elle est petite. Elle clignote, comme quelqu’un qu’on dérange.

Va la voir au bout du quai. S’il fait jour, vas-y quand même : elle y est aussi. C’est juste qu’on ne la voit pas.

J’ai oublié de dîner, je crois. Ou alors j’ai dîné deux fois.`,sig:'Ysée',ps:'J’ai regardé pour le mariage : les astres sont d’accord. Le chat, je n’ai pas osé lui demander.',dessin:'etoiles',taches:[['tasse',84,58,1.25,0]],
 pas:[{va:[48.6,76,2.4],but:'Regarder l’étoile d’Ysée, au bout du quai',dit:()=>(moment7()==='nuit'||moment7()==='soir'?'*Là-haut, toute seule, elle clignote. Elle a l’air gênée qu’on la regarde.*':'*Du bleu. Rien que du bleu. Mais tu sais qu’elle est derrière. Elle aussi, sans doute.*')+`
> *Lui faire un signe.* | *Elle a clignoté deux fois. Ça ne prouve rien. Ça fait plaisir quand même.*
> *Ne pas bouger.* | *Vous restez là, toi et elle, sans vous déranger.*`},{parle:'ysee',but:'Dire à Ysée que tu l’as vue',dit:`
Alors ? *Elle recule pour mieux t’entendre. Elle heurte un réverbère. Elle lui demande pardon.*
> Elle est toute petite. | De loin, oui. De près, c’est nous qui devons lui paraître minuscules.
> Elle s’appelle comment ? | C’est bien le problème. Il fallait écrire quelque chose dans la colonne.
Alors j’ai écrit ton nom. C’était la seule chose que j’avais en tête. *Elle te tend la carte.* Le point doré. À côté, c’est de la soupe.`}],don:'carte_ciel'})

pli12('piece',{memo:'Quarante brioches pour un bonjour.',de:'perrine',papier:'sac',haut:'{nom} !!!',t:`LA PIÈCE MONTÉE EST PRÊTE ! Quatre étages ! Quarante brioches ! Et tout en haut, un petit chat en sucre !

Aubry a pleuré dans la pâte. Elle est encore meilleure.

Viens vite ! Et amène le chat ! Est-ce qu’il danse ? J’ai prévenu toute la rue, mais c’est une SURPRISE !`,sig:'Perrine',ps:'C’était un secret jusqu’à midi ! Il est midi une !',dessin:'gateau',taches:[['farine',24,66,1.5,0],['farine',82,24,1.1,60],['beurre',70,82,.8,0]],
 pas:[{parle:'perrine',but:'Dire la vérité à Perrine, devant sa boulangerie',dit:`
ALORS ! C’est pour quand ? *Elle a de la farine jusque dans les cils.*
> Il n’y a pas de mariage. | Pas de… *Elle regarde les quatre étages. Les quatre étages la regardent.* Pas du tout ?
> J’ai juste dit bonjour à un chat. | Bonjour ? … Juste bonjour ? *Elle s’assoit sur un sac.* J’ai fait quarante brioches pour un bonjour.
Mais c’est Florimond qui me l’a dit ! Il l’a même chanté !`},{parle:'florimond',but:'Demander à Florimond d’où vient l’histoire',dit:`
♪ Le chat dit oui au chevalier en h… ♪ Ah. C’est toi.
> D’où tiens-tu ça ? | De Milo. Il m’a dit « amoureux ». J’ai mis « mariage ». « Amoureux », avec « heaume », ça ne va pas du tout.
> Il n’y a pas de mariage. | Pas de… Mais j’ai neuf couplets ! *Il compte sur ses cordes.* Huit et demi.
Vois avec Milo. Moi, je ne fais que la musique.`},{parle:'milo',but:'Interroger Milo. Il court autour de la fontaine',dit:`
*Il freine. Sa casserole continue un peu.* C’est pas moi !
> Je n’ai encore rien dit. | Ah. … Bon, c’est un peu moi. J’ai dit « amoureux ». Parce que Nine a dit « un bonjour très très long ».
> Qui t’a parlé du chat ? | Nine ! Elle le dit à personne. Elle me l’a dit deux fois.
Alors y a plus de mariage ? Et les brioches ? *Il réfléchit très vite.* Je peux aider. Pour les brioches.`},{parle:'perrine',but:'Tout raconter à Perrine',dit:`
Nine ! *Elle éclate de rire. La pièce montée tremble.* Quarante brioches pour un bonjour ! C’est le plus beau bonjour de l’année !
> Qu’est-ce qu’on en fait ? | On les mange ! On dira que c’est la fête du bonjour. J’ai déjà prévenu la rue !
> Pardon pour les brioches. | Pardon ? Mais Aubry n’avait pas pleuré comme ça depuis notre premier four ! Il est RAVI !
Et ça, c’est pour toi. *Elle cueille le petit chat en sucre.* Ne le mange pas. Enfin, pas devant lui.`}],don:'chat_sucre'})

pli12('aveu',{memo:'C’était elle. Tu t’en doutais. Elle aussi.',de:'nine',apres:'piece',papier:'parchemin',haut:'Cette fois, vraiment pour toi seulement',t:C=>`{nom},

C’est moi. Je ne répète jamais rien, sauf cette fois.

${C.reponse('bonjour')===1?'Tu m’avais dit que c’était faux. J’ai répété que tu disais que c’était faux. Ça n’a rien arrangé.':'J’avais dit : « un bonjour très long ». Il m’est revenu : « un mariage, quatre étages, et le chat est riche ».'}

J’ai appris une chose : les gens n’ajoutent que ce qu’ils aimeraient. Tout le monde avait envie d’un mariage.

Viens me voir. Je serai dans la rue, je n’écoute personne. J’ai un objet pour toi. Il ne répète rien. Je l’ai essayé : c’est insupportable.`,sig:'Nine',ps:'Les brioches étaient très bonnes.',dessin:'coquillage',
 pas:[{parle:'nine',but:'Retrouver Nine, rue des Bannières',dit:`
*Elle regarde à gauche. Elle regarde à droite. Il n’y a personne. Elle a l’air déçue.* Tu m’en veux ?
> Un peu. | C’est juste. *Elle baisse la tête. Elle la relève.* C’était quand même une très belle pièce montée.
> C’était drôle. | *Elle te serre la main. Elle la garde un peu.* Bon. Maintenant, je ne dirai de toi que du vrai. Ça va me changer.
C’est un coquillage. Tu lui dis quelque chose, il répond toujours « chhh ». J’ai tenu deux jours. *Elle te le donne.* Avec toi, il sera bien.`}],don:'coquillage'})

// Les quatre mots que Perrine a cachés derrière les portes du calendrier de l'hiver. Leur texte est dans calendrier.js ; ici, ils prennent son papier et sa main.
// Ils ne passent pas par la boîte : ouvrir la porte, c'est recevoir le mot (courrier.js, accorder).
;[[1,'miettes'],[7,'farine'],[13,'beurre'],[20,'farine']].forEach(([porte,tache],i)=>pli12('hiver'+(i+1),{de:'perrine',papier:'sac',calendrier:i,titre:'le calendrier de l’hiver',haut:'Derrière la porte '+porte,si:()=>false,t:()=>typeof calendrier12==='object'?calendrier12.mots[i].replace(/\s*Perrine\s*$/,''):'',sig:'Perrine',dessin:'houx',taches:[[tache,80,[62,18,70,24][i],1,i*40]]}))
//@@ lettres-jardin.js
'use strict'
// Les lettres du jardin : chacune apporte ses graines (potager.js), et repart avec ce qui a poussé. Même notation que lettres.js.
//   Étapes de plus : seme:'plante' | arrose:1,n | cueille:'plante' (ou une liste),n | bonjour:1.      place : la lettre après laquelle elle se range dans la suite.
// Rien n'y presse : ce qui est semé attend, ce qui est mûr aussi.

pli12('graines',{memo:'Quatre carrés de terre. Et une carotte heureuse.',de:'colas',papier:'sac',place:'gustave',avant:'L’enveloppe fait un petit bruit de maracas.',haut:'Du fond du champ',t:`Salut {nom},

Derrière l’arène, sur le pré, il y a quatre carrés de terre. Ils sont à moi. Enfin, ils sont à qui les arrose.

Voilà deux sachets : carottes et choux. Tu sèmes, tu arroses, tu vas te battre un peu. Quand tu reviens, ça a poussé. C’est le seul travail que je connaisse qui se fait tout seul.

Et rien ne se perd. Un légume, ça attend. Il n’a que ça à faire.`,sig:'Colas',ps:'Tu peux leur parler. Mais pas de soupe : ils sont susceptibles.',dessin:'carotte',taches:[['miettes',86,90,.7,10]],
 pas:[{seme:['carotte','chou'],but:'Semer les graines de Colas : quatre carrés, sur le pré, à gauche en sortant de l’arène'},{arrose:1,but:'Arroser ce que tu as semé. L’arrosoir t’attend sur place'},{cueille:['carotte','chou'],n:3,but:'Laisser pousser, te battre un peu, puis cueillir'},{parle:'colas',but:'Montrer ta récolte à Colas, à son étal',dit:`
*Il prend une carotte. Il la renifle. Il la met à son oreille.* Elle est heureuse. Ça s’entend.
> Qu’est-ce qu’elle dit ? | Rien. C’est à ça qu’on le reconnaît. Une carotte malheureuse, ça n’arrête pas.
> Elle est un peu tordue. | Évidemment ! Une carotte toute droite, c’est une carotte qui n’a rien vécu.
Garde tout. C’est toi qui as su attendre. *Il te tend un panier.* Il était à mon père. Il n’a jamais été vide. Enfin, si. Mais on disait qu’il était grand.`}],don:'panier_recolte'})

pli12('arrosoir',{memo:'Une courge et un seau, exactement du même poids.',de:'bertrande',papier:'parchemin',place:'proces',apres:'graines',haut:'En posant mes seaux',t:`{nom}.

Tu arroses, sur le pré. Je t’observe en passant.

L’eau, ça se porte à deux mains et ça se verse sans parler. Toi, tu fais la conversation aux choux.

Je t’envoie un sachet de courges. Ça boit beaucoup. Et ça dit merci en grossissant. C’est ma façon préférée de dire merci.`,sig:'Bertrande',ps:'Ne renverse pas. C’est moi qui monte la suivante.',dessin:'arrosoir',taches:[['eau',84,20,1.1,0]],
 pas:[{arrose:1,n:2,but:'Arroser deux carrés sans rien renverser, ou presque'},{cueille:'courge',n:3,but:'Semer les courges de Bertrande, puis les cueillir'},{parle:'bertrande',but:'Apporter une courge à Bertrande',dit:`
*Elle soupèse la courge. Elle soupèse son seau.* Pareil. Mais la courge, elle, ne déborde pas.
> C’est grâce à ton eau. | L’eau ne fait rien. Elle passe. *Elle regarde ses mains.* C’est déjà beaucoup, de passer au bon endroit.
> Tu veux la goûter ? | Je préfère la regarder. *Elle la regarde trois secondes. Pour elle, c’est très long.*
Prends mon vieil arrosoir. Il fuit un peu. Comme ça, il sert même quand on ne s’en sert pas.`}],don:'arrosoir_cuivre'})

pli12('fraises',{memo:'Tu as vu un traité de paix. Il était délicieux.',de:'milo',papier:'cahier',place:'mille',apres:'graines',haut:'C’est la guère !!!',t:`Chevalié {nom}, Lison a prit le rocher de la fontaine. Moi j’ai le banc. Moustique é neutre.

On veut bien faire la paix, mais y faut un trété. Et un trété, sa se signe avec du rouge. Du vrai. Du qui se mange.

Voilà des graines de fraises. Je les é trouvé dans ma poche. Y avait aussi un escargot. Y va bien.`,sig:'Milo, générale en chef',ps:'Lison dit que cé elle, la chef. On a mis sa dans le trété aussi.',dessin:'traite',taches:[['confiture',93,57,.5,80]],
 pas:[{seme:'fraise',but:'Semer les fraises de la paix, sur le pré'},{cueille:'fraise',n:6,but:'Cueillir les fraises quand elles sont rouges'},{parle:'milo',but:'Porter les fraises à Milo, qui court autour de la fontaine',dit:`
*Il compte les fraises. Il en mange une. Il recompte.* Y en a sept. C’est parfait.
> Il y en avait huit. | C’était un espion. *Il a du rouge jusqu’aux oreilles.*
> Et Lison ? | Elle a la moitié ! C’est écrit ! Article deux : « Moitié-moitié, sauf la grosse. »
On a signé avec les doigts. Tiens, c’est ta copie. T’es le témoin. Si y a encore la guerre, faut la montrer très fort.`}],don:'traite_paix'})

pli12('herbier',{memo:'Un bouquet de lavande, porté de dos, sans courir.',de:'mahaut',papier:'parchemin',place:'merci',apres:'graines',haut:'Avec un mouchoir',t:`{nom},

Je commence un herbier. Page un : la lavanTCHOUM. Pardon. La lavande.

Je la connais très bien. De loin. Dès que j’approche, je pleure, et les clients croient que quelqu’un est mort.

Voudrais-tu en faire pousser pour moi ? Tu me l’apporterais de dos, sans courir. Voici le sachet. Je l’ai fermé avec trois nœuds et une pince à lin

TCHOUM.`,sig:'Mahaut',ps:'La tache, ce n’est pas une larme. Enfin, si. Mais une larme de rhume.',dessin:'lavande',taches:[['eau',78,70,.9,20]],
 pas:[{seme:'lavande',but:'Semer la lavande de Mahaut'},{cueille:'lavande',n:4,but:'Cueillir la lavande. Les abeilles prêtent volontiers'},{parle:'mahaut',but:'Porter la lavande à Mahaut. De dos, sans courir',dit:`
*Elle tend la main sans regarder. Elle retient son souffle. Elle devient mauve, comme la lavande.*
> À tes souhaits. | Pas encorATCHOUM ! *Elle rit et elle pleure en même temps.* C’est la plus belle que j’aie jamais vue. Enfin… devinée.
> Je la pose là. | Doucement. *Elle l’admire par-dessus son mouchoir.* Les plus belles choses du monde, je les ai toutes vues floues.
Elle ira page un. Page deux, j’ai laissé un blanc : c’est l’éternuement. *Elle te tend un cadre.* Celui-ci, c’est le double. Avec une vitre. J’ai pensé à moi.`}],don:'herbier'})

pli12('soleils',{memo:'Trois soleils tordus. Le plus tordu, c’est lui.',de:'aubry',papier:'sac',place:'aveu',apres:['piece','graines'],haut:'Trois heures du matin. Ou du soir.',t:`{nom},

Bientôt, c’est la fête de Perrine. Tu connais son soleil, sur les brioches ? Il est tordu. C’est moi qui ai taillé le tampon, la nuit de nos fiançailles. J’étais amoureux et je dormais debout.

Je voudrais lui en offrir un vrai. Un qui pousse. Tu aurais la place ? Je te mets les grai

nes. Pardon. J’ai fermé les yeux entre les deux.`,sig:'Aubry',ps:'Pas un mot avant midi. Après midi, elle aura deviné.',dessin:'soleils',taches:[['farine',72,56,1.6,0],['beurre',18,84,.8,0]],
 pas:[{seme:'tournesol',but:'Semer les tournesols d’Aubry'},{cueille:'tournesol',n:3,but:'Attendre qu’ils soient plus grands que toi, puis les cueillir'},{parle:'perrine',porte:'tournesols',but:'Offrir les tournesols à Perrine, de la part d’Aubry',dit:`
POUR MOI ? *Elle disparaît derrière. On ne voit plus que la farine.*
> De la part d’Aubry. | AUBRY ! … Il dort ? Il dort. *Elle baisse la voix. C’est encore très fort.* Regarde-le. Il a de la pâte dans l’oreille. Je l’épouserais tout de suite. ENFIN, ENCORE !
> Il y en a un de tordu. | C’est le plus beau ! *Elle le redresse. Il se penche. Elle le redresse. Il se penche.* Voilà. Celui-là, c’est lui.
On en garde un pour la boutique ! Les deux autres sont pour toi. Ils se tiennent l’un à l’autre. Ne les sépare JAMAIS !`}],don:'soleils'})

pli12('geante',{memo:'Marguerite a une cousine. On ne l’a pas pesée.',de:'colas',papier:'sac',place:'soleils',apres:'arrosoir',haut:'À lire assis',t:`{nom},

Marguerite s’ennuie. Tu sais, ma courge. Elle ne passe plus la porte, alors les visites, forcément, ça se fait rare.

Je voudrais lui donner une cousine. Une grande. Une énorme. Je t’ai mis la graine. Il n’y en a qu’une. Elle a déjà l’air d’avoir faim.

Ça prendra des jours, ou beaucoup de duels. N’aie pas peur si elle grossit la nuit. N’aie pas peur non plus si elle grossit le jour.`,sig:'Colas',ps:'Devant Marguerite, ne dis pas « citrouille ». On dit « la cousine ».',dessin:'citrouille',taches:[['miettes',14,92,.6,0]],
 pas:[{seme:'citrouille',but:'Semer la graine de la cousine. Elle prendra un carré à elle toute seule'},{cueille:'citrouille',but:'Laisser la cousine grossir autant qu’elle veut, puis la soulever'},{parle:'colas',but:'Annoncer la nouvelle à Colas',dit:`
*Il enlève son chapeau.* Elle est… *Il fait le tour avec les bras. Ses bras ne suffisent pas.* Elle est d’une rondeur.
> On la pèse ? | Jamais. On ne pèse pas la famille. *Il lui tapote le flanc, dans le vide.* Et ma balance a peur.
> Marguerite va l’aimer ? | Je les ai présentées par la fenêtre. Elles n’ont rien dit. Pendant une heure. Elles s’adorent.
Garde-la près de chez toi. Un jour de pluie, va lui parler. Elles écoutent mieux que les maigres.`}],don:'cousine'})

pli12('sansnom',{memo:'Le père de Colas disait bonjour à tout. Il en restait une graine.',de:'colas',papier:'sac',si:C=>C.etat.g.colas?.c===1,haut:'À propos de la graine',t:`{nom},

La graine que je t’ai donnée, celle qui n’a pas d’étiquette. Plante-la.

J’ai cherché dans les papiers. J’ai retrouvé son sachet, vide, avec l’écriture de mon père. Il avait marqué : « Attendre de voir. »

Donc je ne sais toujours pas ce que c’est. Mais maintenant, je sais de qui elle vient.`,sig:'Colas',ps:'Si ça mord, dis-lui que tu viens de ma part.',dessin:'fleur',
 pas:[{seme:'mystere',but:'Semer la graine sans étiquette'},{bonjour:1,but:'Attendre de voir. Et quand on voit, dire bonjour'},{parle:'colas',but:'Dire à Colas ce que c’était',dit:`
Alors ? C’est quoi ?
> Une fleur qui dit bonjour. | *Il ne rit pas. Il s’assoit sur une cagette.* … Mon père disait bonjour à tout. Aux poireaux. À la pluie. À la charrette.
> Viens la voir. | J’y suis allé ce matin. *Il tourne son chapeau entre ses doigts.* Elle m’a salué. Personne ne m’avait salué comme ça depuis mon père.
Mets-la près de ta porte. Une maison où quelqu’un dit bonjour, ce n’est jamais une maison vide.`}],don:'fleur_bonjour'})
//@@ liens.js
'use strict'
// L'amitié, habitant par habitant : ce qu'il aime, ce que l'on devine de ce qu'il aime, ce qu'il dit quand on lui offre quelque chose,
// son invitation à trois cœurs, le repas chez lui, et la vraie conversation des cinq cœurs, au bout de laquelle il donne son souvenir (cadeaux7).
//   lien12(id,{aime, indice, oh, merci, invite, table, coeur})      même notation que les scènes de lettres.js
// Rien n'est jamais repris : un cœur gagné reste gagné. Relire à voix haute, couper ce qui est plat.
const liens12={},lien12=(id,o)=>{liens12[id]=o}

lien12('odile',{aime:'coing',indice:'Elle garde un petit carré doré dans sa boîte à boutons. Ce n’est pas un bouton.',
 oh:'*Elle le tient entre deux doigts, comme un bouton rare.* De la pâte de coing. Tu as fouillé dans ma boîte, toi.',merci:'C’est gentil. Je le pose loin du velours. Très loin.',
 invite:'Viens dîner, un soir où tu n’as rien de mieux. Aldric met la table. Il est très fier des serviettes : elles sont « toutes rouges ». Dis comme moi.',table:`
*La table est mise. Une serviette rouge, une verte, une verte, une rouge.* Aldric les a assorties. N’est-ce pas ?
> Parfaitement assorties. | *Aldric gagne deux centimètres. Odile te sert en premier. C’est une décoration.*
> Elles sont… joyeuses. | Joyeuses ! *Elle rit derrière sa main.* C’est le mot que je cherchais depuis vingt et un ans.
*On mange sans se presser. Sous la table, elle te recoud un bouton. Tu ne t’en aperçois qu’au dessert.*`,coeur:`
Assieds-toi là. *Elle enfile une aiguille. Elle la repose.* Je voulais te dire quelque chose, et je couds depuis une heure pour l’éviter.
> Je t’écoute. | Voilà. Quand tu te bats, maintenant, je garde les yeux ouverts. Ce n’est pas du courage. C’est au cas où tu regarderais de mon côté.
> Tu peux coudre en parlant. | *Elle reprend l’aiguille, soulagée.* C’est plus facile, les mains prises. Quand tu te bats, maintenant, je garde les yeux ouverts. Au cas où tu regarderais.
Je n’ai pas eu d’enfant à qui coudre des ourlets. J’ai eu une ville. *Elle coupe le fil avec les dents.* Et puis toi, avec ta manche qui s’effiloche toujours du même côté.
> Je ferai attention à ma manche. | Surtout pas.
> Merci, Odile. | *Elle hoche la tête, très vite, plusieurs fois.*`})

lien12('aldric',{aime:'sureau',indice:'Il dit que sa boisson préférée est rouge. Elle est violette.',
 oh:'Du sirop de sureau ! *Il le lève vers la lumière.* Quel beau rouge. … Ne dis rien. Je sais qu’on en parle.',merci:'Oh, merci. C’est très… *il cherche la couleur* …bon.',
 invite:'Odile fait sa tarte. Moi, je choisis la nappe. Viens, et donne-moi ton avis avant elle : un hochement de tête pour « bleu », deux pour « danger ».',table:`
*Il t’attend à la porte, une nappe sur chaque bras.* Vite. Laquelle est la bleue ?
> Celle de gauche. | *Il la met. Odile entre, s’arrête, sourit.* Il te souffle, en passant : « Je te dois une nappe. »
> Les deux sont belles. | Tu es d’une prudence remarquable. *Il met les deux. C’est très réussi.*
*Il raconte comment il a rencontré Odile. Elle corrige les couleurs. Il les garde comme elles étaient.*`,coeur:`
*Il plie une étoffe. Il la déplie. Il la replie.* Je vais te dire une chose que je n’ai dite à personne. Je sais.
> Tu sais quoi ? | Pour le rouge. Pour le vert. Depuis toujours. *Il baisse la voix.* C’est elle qui ne sait pas que je sais.
> Je m’en doutais. | Évidemment. Toi, tu regardes les gens. *Il baisse la voix.* Elle, elle croit que je ne sais pas. Depuis vingt et un ans.
Chaque matin, elle range mes bobines dans le bon ordre, en cachette. Si je lui disais que je sais, elle n’aurait plus à le faire. … Et moi, je n’aurais plus la preuve.
> La preuve de quoi ? | *Il te regarde comme si tu demandais de quelle couleur est le ciel.* Eh bien. Qu’elle m’aime.
> Je ne dirai rien. | Je sais. C’est pour ça que c’est à toi que je le dis.`})

lien12('garin',{aime:'tomme',indice:'À midi, il mange toujours la même chose, sans lever les yeux. Ça vient d’une cave.',
 oh:'*Il s’arrête. Il pose le marteau. Il ne pose jamais le marteau.* Bien.',merci:'Hm. *Il le range. Il a dit merci avec le sourcil.*',
 invite:'Soupe. Ce soir. Ou demain. Viens.',table:`
*On dîne sur l’enclume. Jehanne parle, Milo parle, Garin coupe le pain.*
> C’est bon. | Hm. *Milo traduit : « Il est très content. »*
> *Couper le pain à ton tour.* | *Il regarde comment tu tiens le couteau. Il déplace ton pouce de trois millimètres. C’est tout. C’est énorme.*
*À la fin, il range les bols. Il laisse le tien dehors, pour la prochaine fois.*`,coeur:`
*Il te montre un tabouret. Il s’assoit aussi. Le feu parle un moment.* Mon père a dit onze phrases dans sa vie.
> Lesquelles ? | « Passe-moi ça. » « Pas comme ça. » « Comme ça. » … Je les ai toutes. *Il compte sur ses doigts. Il s’arrête au dernier.*
> *Attendre.* | *Le feu reparle un peu.* Tu sais attendre. Lui aussi, il savait.
La dernière, c’était : « C’est bien. » J’ai remis la pièce au feu, pour qu’il voie pas ma tête.
> Tu aurais aimé qu’il le dise avant ? | Non. … *C’est long.* Si.
> Tu parles plus que lui. | Douze phrases, là. *Il a presque souri.* C’est à cause de toi.
C’est bien. *Il a dit ça en te regardant. Puis il est retourné au feu, très vite.*`})

lien12('jehanne',{aime:'tarte',indice:'Quand elle casse une croûte, ce n’est pas de la colère. C’est de la gourmandise.',
 oh:'Une tarte. *Elle la goûte. Elle te fixe.* Ne dis surtout pas ce que tu penses. … Elle est magnifique.',merci:'Pose ça là. Loin du four, sinon je le cuis.',
 invite:'Dîner chez nous. J’ai fait cinq bols neufs. Le tien, tu le choisis. Mais si tu dis « pas mal », tu manges dans la casserole de Milo.',table:`
*Cinq bols sur l’enclume. Aucun n’est pareil.* Alors. Lequel ?
> Celui qui penche. | *Elle le tourne vers toi sans un mot. C’était le sien. Elle prend l’autre.*
> Celui avec le pouce. | Ah non. Celui-là, c’est Milo à trois ans. *Elle te regarde de biais.* Mais tu as l’œil.
*On mange. Personne ne dit « pas mal ». Garin a failli. Il a toussé.*`,coeur:`
*Elle a de l’argile jusqu’aux coudes. Elle ne s’arrête pas de tourner.* Tu sais pourquoi je casse ?
> Quand c’est raté ? | Non. Quand c’est presque réussi. Le raté, ça m’est égal.
> Parce qu’on a dit « pas mal ». | « Pas mal », ça veut dire « je n’ai pas regardé ». Ça, je ne pardonne pas.
Quand le père de Milo est parti, tout le monde m’a dit : « Tu ne t’en sors pas mal. » *Le tour s’arrête.* J’ai cassé toute une étagère.
> Tu t’en sors comment ? | … *Elle regarde ses mains.* Avec des mains. Un gamin. Un frère qui fait « hm ». Et quelqu’un qui pose la bonne question.
> *Lui tendre un chiffon.* | *Elle s’essuie. Un doigt après l’autre.* Voilà. Toi, tu regardes.`})

lien12('milo',{aime:'nougat',indice:'Quand il en mange, on ne l’entend plus pendant dix minutes.',
 oh:'DU NOUG… *Il ne peut plus ouvrir la bouche. Il fait des gestes. Ils veulent dire « merci », ou « dragon ».*',merci:'Merci ! *Il le range dans sa casserole. La casserole est sur sa tête.*',
 invite:'Invitassion ofissielle ! Vien manjé chez nous ! Y a de la soupe, mé y a aussi mon chato ! Le mot de passe é « saucisson ». Le di a personne !!!',table:`
Mot de passe ?
> Saucisson. | *Le pont-levis s’abaisse. C’est une planche.* Passe, ami ! … Attention, y a un trou.
> Fromage. | C’était celui d’hier ! *Il réfléchit.* Bon, tu passes quand même. T’as une tête à avoir faim.
*Il te fait visiter le château : une salle des gardes, un cachot et un pyjama. Vous mangez dedans, à deux, sous la couverture.*`,coeur:`
*Il a enlevé sa casserole. C’est sérieux.* Toi, quand t’as peur, tu fais quoi ?
> Je respire. | Moi aussi. Mais dans la casserole, ça fait du bruit. Alors on m’entend avoir peur.
> J’ai peur aussi, tu sais. | TOI ? … *Il s’assoit tout près.* Faut pas le dire trop fort. Y a des petits, ici.
Des fois, j’ai peur que mon papa revienne et qu’il me reconnaisse pas. Parce que j’ai grandi. Alors je mets toujours la casserole. Comme ça, il saura.
> Il te reconnaîtra. | Comment tu sais ? *Il attend vraiment la réponse.* … D’accord. Je te crois. T’as pas besoin d’expliquer.
> Et s’il ne vient pas ? | *Il réfléchit longtemps.* Ben y a toi. Et Oncle Garin. Et Maman. Ça fait déjà beaucoup de gens à protéger.`})

lien12('isaure',{aime:'tisane',indice:'Le soir, elle souffle sur quelque chose de chaud avant de parler aux heaumes.',
 oh:'De la tisane de tilleul. *Elle souffle dessus, sans bruit.* Les heaumes te remercient. Moi aussi, un peu plus fort.',merci:'C’est doux de ta part. Je le partagerai avec Bernard. Il ne mange pas. Il apprécie le geste.',
 invite:'Viens à l’heure du coucher. Celui des heaumes, pas celui du soleil. Il y aura du pain, du silence et vingt témoins. Frappe doucement : le dernier de la rangée a le sommeil léger.',table:`
*Vingt heaumes, vingt couvertures. Elle te tend la vingt et unième.* Celui-là est nouveau. Il s’endort mal.
> *Le border.* | *Elle regarde tes gestes.* Un peu plus haut, sous la visière. … Voilà. Il dort. Tu as la main.
> Comment s’appelle-t-il ? | Il n’a pas encore de nom. *Elle attend.* Quand tu en auras un, tu me le diras.
*Vous mangez du pain et du miel sans parler. C’est le plus long silence de ta vie. On en redemanderait.*`,coeur:`
*Elle pousse vers toi un tabouret, tout près de l’établi.* Celle qui m’a appris le métier ne m’a jamais dit pourquoi elle m’avait gardée. Je le lui ai demandé, le dernier hiver.
> Qu’a-t-elle répondu ? | « Parce que tu étais vivante, et que c’était mon ouvrage. On ne jette pas son meilleur ouvrage. »
> *Attendre.* | *Elle polit une fente qui brille déjà.* Elle a dit : « Parce que tu étais vivante, et que c’était mon ouvrage. »
Quand tu pars te battre, je ne prie pas. Je compte les rivets. Il y en a quarante et un sur ton heaume. Je les ai tous posés deux fois.
> Pourquoi deux fois ? | La première, pour le heaume. La deuxième, pour toi.
> Je reviendrai toujours. | Ne promets pas. *Elle ajuste ta mentonnière d’un doigt.* Attache-la. C’est la même chose, en plus solide.`})

lien12('aubin',{aime:'reglisse',indice:'Il en suce un petit bâton noir avant chaque annonce. Pour la voix.',
 oh:'DE LA RÉGL… *il se reprend* …de la réglisse. Ma gorge te remercie. Elle le dira officiellement à midi.',merci:'MERCI ! … Pardon. C’est sorti en grand.',
 invite:'AVIS À UNE SEULE PERSONNE ! Un dîner aura lieu chez moi. Il y aura une soupe. La soupe sera annoncée. Cet avis n’a été tiré qu’à un exemplaire. C’est celui-ci.',table:`
OYEZ ! *Tu sursautes. Il baisse d’un ton.* …Oyez, donc. Voici la soupe.
> Annonce le reste. | *Il se lève. Il annonce le pain, le sel, et toi. Toi, il t’annonce en dernier, avec un petit silence avant.*
> Assieds-toi, Aubin. | *Il s’assoit. Il ne sait pas quoi faire de ses mains. Tu lui donnes une cuillère.* Ah. Oui. C’est bien, ça, une cuillère.
*Au mur, onze trompes et une place vide. Il a mis ton couvert en face.*`,coeur:`
*Il parle bas. On l’entend à peine. C’est impressionnant.* Tu sais pourquoi je crie ?
> Pour qu’on t’entende. | Pour qu’on m’entende de loin. *Il regarde vers l’ouest.* De très loin.
> C’est ton métier. | C’est mon métier depuis trente ans. *Il regarde vers l’ouest.* Ça tombait bien.
Mon père a dit : « Je reviens demain. » J’étais petit. Alors, le lendemain, je l’ai appelé. Et le lendemain aussi. *Il sourit un peu.* On a trouvé que j’avais de la voix.
> Il t’entend peut-être. | Peut-être. Mais l’autre soir, j’ai crié, et c’est toi qui as tourné la tête. J’ai trouvé ça… très bien.
> Tu peux arrêter, tu sais. | Oh non. *Il secoue la tête, tout doucement.* Maintenant, je crie pour ceux qui sont là. Ça porte beaucoup mieux.`})

lien12('basile',{aime:'miche',indice:'Il en garde toujours la moitié dans sa poche. Ses oiseaux connaissent la poche.',
 oh:'*Il la coupe en deux. Il coupe sa moitié en deux. Il coupe encore.* Voilà. Tout le monde en a. Même moi.',merci:'Chut… merci. *Il le met dans sa poche. La poche bouge.*',
 invite:'(Tout bas.) Viens dîner. Ce sera debout : la Générale a pris la chaise. Elle a aussi pris le lit et le bon fauteuil. Il reste le hamac, et moi.',table:`
*La Générale préside. Elle a une serviette.* Elle a accepté que tu viennes. J’ai plaidé.
> Bonsoir, Générale. | *Elle te regarde de l’œil gauche. Puis du droit.* Oh. Tu as eu les deux yeux. Moi, je n’ai jamais eu que le gauche.
> Où est-ce que je m’assois ? | *Il regarde la chaise. La poule regarde Basile.* … Le sol est très bien. C’est de là qu’on voit le mieux les oiseaux.
*Vous mangez sous les perchoirs. Rien ne tombe dans la soupe. Basile appelle ça un miracle.*`,coeur:`
*Il ne chuchote pas. C’est la première fois. Sa voix est toute neuve.* Je voulais te montrer quelque chose. Ferme les yeux.
> *Fermer les yeux.* | *Rien. Puis un battement, tout près. Puis un autre. Puis cent.* Ils sont tous là. Ils ne viennent que si on ne les regarde pas venir.
> Pourquoi ? | Parce qu’ils sont timides. Comme tout ce qui est important. *Tu fermes les yeux. Cent battements d’ailes se posent autour de toi.*
Je ne ferme aucune cage. On croit que c’est pour les oiseaux. *Un temps.* C’est pour moi. Si quelqu’un reste alors que la porte est ouverte, ça veut dire quelque chose.
> Je reste encore un peu. | *Il ne répond pas. Il siffle. Une note. Deux.* Deux ! Tu as entendu ? … Deux !
> Et quand ils partent ? | On laisse ouvert. C’est tout le métier. On laisse ouvert, et on remet des graines.`})

lien12('garde1',{aime:'dragees',indice:'Elle n’en mange que par neuf. Elle les aligne avant.',
 oh:'*Elle les compte. Neuf.* Le bon nombre. *Elle en mange une. Elle recompte. Huit. Elle a l’air de trouver ça très osé.*',merci:'Reçu : une denrée. Signé : moi. *Elle découpe le reçu et te le donne.*',
 invite:'CONVOCATION. Objet : dîner. Lieu : chez nous, moitié gauche. Couverts : trois. Petits pois : le même nombre par assiette. Retard toléré : aucun. Bon. Un peu.',table:`
*Une ligne à la craie coupe la table en deux. À gauche, tout est droit. À droite, il y a Eudes.* Ta chaise est sur la frontière. C’est une faveur.
> *S’asseoir bien au milieu.* | *Eudes te passe le pain par la droite. Hermine te passe le sel par la gauche. Grâce à toi, ils se sont passé le sel.*
> Il y a un pois de plus, ici. | *Elle blêmit. Elle compte. Elle rougit.* … C’est exact. *Elle te donne le pois. On ne t’a jamais rien donné de plus solennel.*
*À la fin, une miette d’Eudes a passé la ligne. Elle l’a vue. Elle n’a rien dit. Elle l’a comptée.*`,coeur:`
*Elle a effacé un bout de la ligne de craie. De la largeur d’une chaise.* Assieds-toi. J’ai une déclaration.
> Je t’écoute. | Petite, je me suis perdue à la foire. J’ai compté mes pas pour rentrer. Je n’ai jamais osé arrêter. Tu comprends : ça avait marché.
> C’est grave ? | C’est ancien. Petite, je me suis perdue à la foire. J’ai compté mes pas pour rentrer. Je n’ai jamais osé arrêter.
Hier, je suis allée de l’hôtel de ville jusqu’à ta porte. En arrivant, je me suis aperçue que je n’avais pas compté. *Elle te regarde, presque inquiète.* Pas un seul pas.
> Tu pensais à quoi ? | À ce que j’allais te dire. … Je crois que, dans cette direction-là, je ne peux pas me perdre.
> Il y en a combien ? | Je ne sais pas. *Elle sourit. Au moins quatre millimètres.* Et je ne veux pas le savoir.`})

lien12('garde2',{aime:'brioche',indice:'Il suffit de l’écouter : il en parle une fois par minute.',
 oh:'*Il la prend à deux mains. Il ferme les yeux. Il garde la brioche. La brioche est très bien gardée.*',merci:'C’est pas une brioche, mais c’est gentil. *Il mange.* C’est même presque une brioche.',
 invite:'Viens manger chez nous. Moi, je suis à droite de la ligne. C’est le côté où on a le droit de mettre les coudes. Viens tard : c’est là que je suis réveillé.',table:`
*Il est assis dans le noir, la fenêtre ouverte, une couverture sur les genoux.* Viens. C’est l’heure où on garde pour de vrai.
> On garde quoi ? | *Il montre les fenêtres, une par une.* Elle, elle tousse. Lui, il lit trop tard. La petite a peur du volet. *Il montre le volet.* Je l’ai calé hier.
> *S’asseoir à côté.* | *Il partage la couverture. Il partage la brioche. Le silence, il te le laisse entier.*
*Vers deux heures, une lumière bouge à la taverne. Il lève sa brioche. En face, quelqu’un lève un torchon.*`,coeur:`
*Il est réveillé. Complètement. On voit que ce n’est pas la même personne.* Je vais te dire pourquoi je dors debout.
> Parce que tu veilles la nuit. | Tu le sais. *Il hoche la tête.* Personne ne le sait, sauf Hermine. Elle l’a compté.
> Parce que c’est confortable ? | *Il rit sans bruit.* Aussi. Mais surtout parce que la nuit, je ne dors pas.
La nuit, tout le monde a l’âge de sa première peur. J’entends les gens se lever, boire un verre d’eau, se recoucher. Si je passe dehors, ils se recouchent plus vite.
> Et toi, qui te veille ? | *Il réfléchit. Il regarde la ligne de craie.* Quand je rentre, à l’aube, ma couverture est pliée. Je ne la plie jamais.
> Tu es le meilleur garde. | Non. Je suis le plus lent. *Il bâille.* Ça laisse le temps de voir ce qui ne va pas.`})

lien12('perrine',{aime:'datte',indice:'Elle vend du sucré toute la journée, et elle rêve de celui qui a traversé trois mers.',
 oh:'UNE DATTE ! De chez Safiya ! *Elle la mange en trois fois.* C’est comme un voyage, mais avec un noyau !',merci:'OH ! Quelqu’un qui m’apporte à manger, À MOI ! *Elle le raconte déjà à la rue.*',
 invite:'VIENS DÎNER ! À l’heure du pain ! C’est-à-dire à trois heures moins vingt ! Du matin ! Oui ! Mais d’abord, on danse ! Apporte des chaussettes !',table:`
*Trois heures moins vingt. Le four ronfle. Aubry aussi, un peu, debout.* TES CHAUSSETTES ! Bien ! On y va !
> *Danser.* | *On glisse sur la farine. Perrine mène. Aubry suit en dormant. Il n’a jamais marché sur un pied.*
> Je ne sais pas danser. | PERSONNE ne sait danser en chaussettes ! C’est pour ça qu’on n’invite pas n’importe qui !
*Quand le pain sort, vous êtes assis par terre, tous les trois, contre le four. On partage la première miche avec les doigts. Elle brûle. C’est la meilleure.*`,coeur:`
*Elle ne crie pas. Elle essuie le comptoir, qui est propre.* Tu sais, le soir, quand je « perds » mes brioches ?
> Devant les bonnes portes. | *Elle rougit jusqu’à la farine.* Qui te l’a dit ? … Non. Ne réponds pas. C’est moi. C’est sûrement moi.
> Tu ne perds rien du tout. | Chut ! *Elle regarde autour d’elle.* Officiellement, je suis très distraite.
Le matin, avant d’ouvrir le volet, je compte jusqu’à trois. Et j’ai peur. Chaque matin. Qu’il n’y ait personne. *Elle lisse son tablier.* Toutes ces années, peur d’un volet.
> Un matin, ce sera moi. | *Ses yeux brillent comme une croûte dorée.* Ne me dis pas quel jour. Comme ça, j’y penserai tous les matins.
> Et après « trois » ? | Après, j’ouvre. Et il y a toujours quelqu’un. *Elle rit, elle renifle.* Tu vois que je ne suis pas distraite ! Je suis BÊTE !`})

lien12('aubry',{aime:'tisane',indice:'Il en boit pour ne pas dormir. Ça ne marche pas du tout.',
 oh:'Du tilleul… *Il respire la vapeur.* C’est exactement ce qu’il me f… *Il dort. La tasse est droite.*',merci:'Oh… merci. Je le mange tout de s… *Tu le rattrapes.*',
 invite:'Viens dîner avec nous. Je ferai du pain, évidemment. Je voulais aussi te dire que j’ai pensé à une recette, très simple, il suffit de prendre un peu de',table:`
*Il pétrit les yeux fermés. Il te tend une boule de pâte sans se retourner.* C’est vivant. Dis-lui bonjour.
> *Pétrir doucement.* | *La pâte respire sous tes mains.* Tu vois… On ne la force pas. On lui explique.
> *Taper dedans.* | Non, non, non… *Il pose ses mains sur les tiennes. Elles sont très chaudes.* On la borde.
*Un pain de plus sort du four. Il est pour « personne ». Ce soir, « personne » le mange avec lui, sur le pas de la porte.*`,coeur:`
*Il ne dort pas. Il te regarde arriver. C’est presque inquiétant.* Je me suis levé exprès. Enfin, je ne me suis pas couché. C’est pareil.
> Qu’est-ce qu’il y a ? | Rien. C’est pour ça. *Il s’assoit sur le sac de farine.* Il n’y a rien, et je voulais que tu sois là.
> Tu veux que je te remplace ? | *Il rit. Un petit nuage de farine.* Non. Tiens-moi éveillé cinq minutes. C’est tout ce que je demande.
Quand j’étais apprenti, un homme passait chaque matin. Il n’avait pas un sou. Mon maître disait : « Il y en a un de trop, monsieur. Vous nous rendriez service. » Chaque matin, il y en avait un de trop.
> Et tu continues. | L’homme ne vient plus. Mais le pain ne le sait p… *Ses yeux se ferment. Il les rouvre, très fort.* …pas.
> C’est pour ça que tu te lèves. | Perrine croit que c’est le beurre. *Il pose sa tête sur ton épaule.* Ne lui dis rien. C’est aussi le b…
*Il dort. Tu ne bouges pas. Le pain lève.*`})

lien12('colas',{aime:'tourte',indice:'Pour lui, le poireau mérite mieux que la soupe. Une croûte, par exemple.',
 oh:'De la tourte aux poireaux ! *Il la pèse dans sa main. Sans le pouce.* Voilà des poireaux qui ont réussi.',merci:'Ah, c’est gentil. *Il renifle.* Ça ne vient pas de mon jardin. Je pardonne.',
 invite:'Soupe à la maison. Il y en a trois, parce qu’on n’est pas d’accord. Tu goûteras les trois et tu ne diras rien. C’est ce qu’on appelle la paix.',table:`
*Trois marmites. Trois louches. Trois regards.* Goûte. Et surtout, garde un visage de pierre.
> *Goûter les trois, sans ciller.* | *Colas, Thibaud et Martin te fixent. Rien. Pas un cil.* … C’est du grand art. On ne saura jamais. C’est parfait.
> *Les mélanger dans ton bol.* | *Un silence terrible. Colas trempe sa cuillère dans ton bol. Thibaud aussi. Martin aussi.* … Faut pas que ça se sache. C’est très bon.
*Avant que tu partes, il te montre Marguerite. Elle a une petite couverture.* C’est pour le principe.`,coeur:`
*Il a planté sa pelle à côté de toi. Il s’appuie dessus.* J’ai lu la pelle.
> Le poème ? | « J’ai chauffé la nuit »… Je l’ai appris par cœur. Je le dis aux poireaux. Ils poussent mal, mais ils ont de la conversation.
> Toute la pelle ? | Les deux côtés. *Il tapote le manche.* Dix ans que je bêche avec un poème. Personne ne me l’avait dit.
Tu vois, mon père parlait aux choux. Moi, je trouvais ça bête. *Il remet une motte bien à plat.* C’est à nous qu’il parlait. On était derrière les choux, c’est tout.
> Qu’est-ce qu’il disait ? | « Poussez pas trop vite. » *Il se mouche.* C’est la poussière.
> Tu lui parles, toi ? | Tous les jours. Le long de la troisième rangée. *Il baisse la voix.* C’est lui qui me dit quand arroser.`})

lien12('thibaud',{aime:'bretzel',indice:'Il choisit ce qu’il mange à l’oreille.',
 oh:'*Il le casse près de son oreille. Crac.* Ah ! Ça, ça s’entend. C’est le meilleur goût que je connaisse.',merci:'Merci ! Ça sent… *Il te regarde.* Dis-moi. Ça sent quoi ?',
 invite:'Viens goûter. J’ai un nouveau fromage. Il s’appelle Maurice. Il est très timide, il faut être plusieurs. On me dit qu’il sent la noisette. « On », ce sera toi.',table:`
*Maurice est sur la table, sous une cloche. Thibaud soulève la cloche. Colas sort.* Alors ? Raconte-moi.
> La noisette. Et un peu la pluie. | *Il ferme les yeux.* La pluie sur quoi ? … Sur de la paille. Oui. Je le vois. Merci.
> C’est… puissant. | Puissant comme un orage ou comme un oncle ? *Tu réfléchis : comme un oncle.* Ah ! Formidable ! C’est Maurice tout craché !
*Tu lui racontes les odeurs, une par une. Il mange lentement. On dirait qu’il écoute de la musique.*`,coeur:`
*Il coupe deux parts. Il te donne la grande.* Tu ne m’as jamais demandé comment c’était arrivé.
> Comment c’est arrivé ? | Un rhume. Un rhume tout bête. En partant, il a tout emporté. La cave, le beurre, et le savon de ma mère.
> Je n’osais pas. | Personne n’ose. *Il sourit.* C’était un rhume. En partant, il a tout emporté. La cave, le beurre, le savon de ma mère.
Le plus dur, ce n’est pas le fromage. C’est que je ne sentais plus venir la pluie. *Il rit.* Je sortais toujours sans capuche.
> Et maintenant ? | Maintenant, Martin frappe deux coups sur la cloison. Il croit que je crois que c’est la maison qui craque.
> Je te dirai, moi. | Tu me le dis déjà. Quand tu entres, tu racontes l’air sans t’en rendre compte. … Aujourd’hui, par exemple, il fait grand bleu.`})

lien12('martin',{aime:'pomme',indice:'Il en demande toujours deux. « Une pour moi, une pour… moi aussi. »',
 oh:'*Il la coupe en deux. Il hésite. Il te tend une moitié.* Orage dit… que c’est mieux à trois.',merci:'Oh. Pour moi ? … Vraiment ? … *Il vérifie qu’il n’y a personne derrière lui.*',
 invite:'Je voulais te demander si tu. Enfin, si tu n’as rien de. Il y aura de la soupe. Voilà. (C’est une invitation. J’ai relu, on ne voit pas bien.)',table:`
*Il a préparé une phrase. Il l’a écrite dans sa main. Il a transpiré. Elle s’est effacée.*
> Bonsoir, Martin. | *Il souffle.* Bonsoir. Voilà. C’était ça, la phrase. Tu l’as dite mieux que moi.
> *Attendre tranquillement.* | *Une minute. Deux.* … Bonsoir. *Il l’a retrouvée tout seul. Il a l’air d’avoir sauté une haie.*
*Après la soupe, vous allez dire bonne nuit à Orage. Martin le dit à voix haute. Devant toi. Sans rougir. Presque.*`,coeur:`
*Il brosse un cheval qui n’est pas là. C’est plus facile, les mains prises.* Avant, je préparais tout. Les bonjours. Les mercis. J’en avais un cahier.
> Et maintenant ? | Maintenant, le cahier cale la porte de l’écurie. *Sa main s’arrête.* C’est toi qui as fait ça. Je voulais que tu le saches.
> Un cahier de bonjours ? | Trente pages. « Bonjour, beau temps. » « Bonjour, moins beau temps. » *Il rit. Il s’arrête, surpris de rire.*
Les chevaux, ils savent quand on a peur. Ils se moquent pas. Ils attendent que ça passe. *Il te regarde en face.* Toi aussi, tu attendais. J’avais cru que c’était un truc de cheval.
> C’est un compliment ? | C’est… oui. C’est le plus gros que j’aie.
> Tu n’as plus besoin de cahier. | *Il te serre la main. Trois fois de suite, pour être sûr.* Voilà. Ça, c’était pas dedans.`})

lien12('mahaut',{aime:'epices',indice:'Elle adore ce qui vient des fleurs, une fois que les abeilles ont fait le travail.',
 oh:'Du pain d’épices ! Du miel ! *Elle croque. Le poivre arrive.* A… a… *Elle rit et elle éternue en même temps.*',merci:'C’est pour m… a… *Elle lève un doigt. Tu attends.* …merci.',
 invite:'Viens dîner ! Florimond chantera la première moitié de quelque chose. La table est couverte de fl… de fleurs. Pardon pour les taches.',table:`
*La table est couverte de fleurs. Elle s’assoit à l’autre bout, un mouchoir par main.* Elles sont belles, hein ? De près ?
> *Lui en décrire une.* | *Tu racontes la pivoine. « Froissée comme un lit du dimanche. » Elle écoute comme on respire.* Oh… C’est ça. C’est exactement ça.
> On pourrait les enlever. | Jamais ! *Elle attend. Ça passe.* On n’enlève pas ce qu’on aime parce que ça pique.
*Florimond chante jusqu’au milieu du couplet. Mahaut éternue la fin. C’est en rythme.*`,coeur:`
*Elle a posé la rose noire entre vous. Elle se tient tout près.* Regarde. *Elle y met le nez. Rien. Pas un éternuement.*
> Elle sent quoi ? | *Elle ne répond pas tout de suite. Elle a six ans.* Elle sent… comme quand on ouvre une fenêtre. J’avais bonne mémoire.
> Onze ans pour ça. | Onze ans, et quarante-trois roses qui m’ont fait pleurer. *Elle rit.* De deux façons.
Tout le monde me demande : « Pourquoi fleuriste, si ça te fait mal ? » *Elle hausse les épaules.* On ne demande jamais aux marins pourquoi la mer.
> Parce que c’est beau. | Parce que c’est beau. Voilà. Il fallait juste quelqu’un pour le dire sans point d’interrogation.
> Parce que ça vaut le coup. | *Elle éternue. Une seule fois. Très fort.* Largement.`})

lien12('florimond',{aime:'sureau',indice:'Pour la voix, dit-il. Il en boit surtout entre deux couplets. Il a beaucoup d’entre-deux.',
 oh:'♪ Ô doux sirop, ô violet br… ♪ *Il boit avant de trouver la rime.*',merci:'Un présent ! J’en ferai un couplet. Enfin, j’en ferai un début.',
 invite:'♪ Viens-t’en ce soir à la maison, on y mangera du jambon, et si la lune est en visite, nous lui dirons ♪ (La suite au dessert.)',table:`
*Il a mis la table en rimes : assiette et fourchette, pichet et buffet.* Assieds-toi là. En face, c’est la gouttière. Nous sommes un duo.
> *Écouter la gouttière.* | *Plic. Ploc. Plic.* Elle tient la mesure mieux que moi. Quand il ne pleut pas, je ne sais plus où j’en suis.
> Et la suite de la chanson ? | Au dessert ! *Au dessert, il dit : « Au café. » Au café, il dit : « Quelle belle soirée. »*
*Dans l’escalier, en partant, tu entends la suite. Il la chante tout bas, pour la gouttière.*`,coeur:`
*Son luth est sur ses genoux. Il ne joue pas.* On me demande toujours la fin. Toi, tu écoutes le début comme si c’était fini.
> J’aime bien les débuts. | *Il gratte une corde, une seule.* Alors tu es la personne idéale.
> Je me suis posé la question. | *Il sourit.* C’est honnête. C’est même mieux.
J’ai fini une chanson, une fois. Elle disait au revoir à quelqu’un. Je l’ai très bien finie. *La corde s’éteint.* Et la personne est partie. Depuis, tant que je ne finis pas, personne ne s’en va.
> Je ne m’en vais pas. | *Il joue. Il arrive à l’endroit où il s’arrête toujours. Il te regarde. Il joue une note de plus.* … Voilà. Une. Demain, peut-être deux.
> On part quand même, parfois. | Oui. *Il hoche la tête.* Mais on revient pour savoir la suite. J’ai remarqué ça.`})

lien12('ysee',{aime:'miche',indice:'N’importe quoi, pourvu que ça se mange en regardant en l’air.',
 oh:'Du pain ! *Elle mord dedans. Elle a l’air surprise.* J’avais faim ! C’était donc ça ! Je cherchais depuis mardi.',merci:'Merci. Je le mets là pour ne pas l’oublier. *Elle le pose sur sa tête. Elle l’oublie.*',
 invite:'Viens dîner hier. Non, demain. Attends, je regarde. … Viens quand Jupiter sera au-dessus de la cheminée. S’il y a des nuages, viens quand même : on l’imaginera.',table:`
*La soupe est froide. Elle est de mardi. On n’est pas mardi.* Assieds-toi ! Pas là, c’est Saturne.
> *Pousser Saturne avec précaution.* | Merci ! La dernière fois, quelqu’un s’est assis dessus. J’ai dû recalculer tout l’hiver.
> C’est de la soupe ou de l’encre ? | *Elle goûte les deux bols.* … Celui-ci. Presque sûr. *Elle a la langue bleue.*
*Vous montez sur le toit avec les cuillères. Elle nomme les étoiles. Tu nommes celles qui restent.*`,coeur:`
*Elle a soufflé toutes les chandelles. Elle ne se cogne nulle part. Dans le noir, elle sait où sont les choses.* Viens. Regarde par là.
> *Regarder.* | *Une étoile. Pas plus grosse qu’une autre.* C’est elle. Celle que mon grand-père avait dessinée sur mon berceau.
> Qu’est-ce que je dois voir ? | Rien d’extraordinaire. C’est ça qui est extraordinaire. C’est celle que mon grand-père avait dessinée sur mon berceau.
Plus de quatre mille étoiles, pour en retrouver une. Et tu sais ce que j’ai fait ? *Elle rit tout bas.* J’ai couru le dire à quelqu’un. Je me suis cognée dans ta porte.
> C’était toi, le bruit ! | C’était moi. Et le réverbère. Et un seau.
> Et maintenant, tu cherches quoi ? | *Elle cherche ta main dans le noir. Elle la trouve du premier coup.* Rien. Je regarde.`})

lien12('tibere',{aime:'epices',indice:'Page trois cent deux : « On lui apporta ce qu’il aimait, et cela piquait un peu. »',
 oh:'« On lui apporta du pain d’épices. » Page trois cent deux. *Il vérifie. Il mange la preuve.*',merci:'« Et ce geste le toucha. » Ce n’était pas écrit. J’ajoute.',
 invite:'« Ce soir-là, quelqu’un vint dîner. » Je l’ai écrit hier. Il faut donc que tu viennes, sinon je dois tout barrer. Il y aura de la soupe (voir chapitre neuf).',table:`
*Il lit à voix haute pendant que tu fais.* « On s’assit, et l’on prit la cuillère de la main droite. »
> *Prendre la cuillère de la main gauche.* | *Il barre. Il récrit. Il barre encore.* Oh, j’adore ça. On n’avait pas fait mieux depuis l’an vingt.
> *Prendre la cuillère de la main droite.* | *Il ferme le livre, ému.* À mon âge, qu’une seule chose se passe comme prévu, c’est un dessert.
*À la fin, il écrit une ligne. Il souffle dessus. « Il y avait de la soupe. Et quelqu’un. »*`,coeur:`
*Le grand livre est fermé. Tu ne l’avais jamais vu fermé.* Assieds-toi. Je vais te lire une page que je n’ai pas écrite.
> Comment fais-tu ? | *Il ouvre une page blanche.* Comme ça. On la regarde. Elle attend. C’est demain.
> *Regarder la page blanche.* | *Il suit ton regard.* Tu la vois ? C’est demain. Elle est belle, hein ? Je n’ai pas encore mis de taches.
Toute ma vie, j’ai écrit d’avance pour ne pas avoir peur. *Il caresse le papier.* Et puis il y a eu toi, page six cent. Tu ne fais jamais ce que j’écris. … C’est reposant.
> Pardon pour les ratures. | Ne demande pas pardon. Ce sont mes plus belles pages. On voit qu’il y avait quelqu’un en face.
> Qu’est-ce qui vient après ? | Je ne sais pas. *Il le dit comme on dit « il neige ».* Je ne sais pas du tout.`})

lien12('nine',{aime:'bretzel',indice:'« Noué trois fois, comme une bonne histoire. » C’est elle qui le dit. À tout le monde.',
 oh:'Un bretzel ! *Elle cherche où ça commence.* C’est comme une rumeur ! Sauf que celle-là, on peut la manger !',merci:'Merci ! Je ne le dirai à personne. *Elle regarde déjà qui passe.*',
 invite:'Viens dîner chez nous ! Bertrande dit que non, mais elle a sorti trois assiettes. Ne dis pas que je te l’ai dit. Je ne te l’ai pas dit. C’est ce soir.',table:`
*Elle ouvre la porte avant que tu frappes.* Je savais que c’était toi ! Entre, j’ai une nouvelle. Une VRAIE.
> Raconte. | Bertrande a ri. *Bertrande, au fond, ne rit pas.* Mardi. À dix heures. Deux secondes. J’ai un témoin : c’est moi.
> Je sais garder un secret. | Moi aussi ! … Bon. Moi, non. Mais toi, oui. *Elle te chuchote quelque chose. C’est une recette. Elle est bouleversée.*
*On mange. Bertrande sert. Nine parle. Personne n’écoute vraiment. Tout le monde est bien.*`,coeur:`
*Elle ne dit rien. Rien du tout. Depuis au moins une minute. Tu commences à t’inquiéter.*
> Nine ? | Chut. J’essaie. *Elle tient encore dix secondes.* … Voilà. C’est pour ça que je parle. Quand je me tais, j’entends le lavoir.
> *Te taire aussi.* | *Vous vous taisez ensemble. Elle respire.* D’habitude, quand c’est silencieux, j’entends le lavoir. Là, j’entends juste toi.
On m’a trouvée là-bas, dans un panier. Personne n’a su me dire qui m’avait laissée. Alors j’ai demandé à tout le monde. *Elle hausse les épaules.* C’est comme ça que ça a commencé. Je cherchais une nouvelle.
> Tu l’as trouvée ? | Non. J’en ai trouvé des milliers d’autres. *Elle compte les fenêtres allumées.* Je sais ce que mangent tous ces gens. C’est un peu comme une famille, non ?
> Mathurine t’a gardée. | Oui. *Tout bas.* Elle a dit : « Tiens, celle-là n’est pas sale. » C’est la plus belle nouvelle que j’aie jamais répétée.`})

lien12('bertrande',{aime:'sardine',indice:'Elle a passé sa vie dans l’eau douce. Elle rêve de l’autre.',
 oh:'Sardine. *Elle la regarde dans les yeux. Elle la mange.* Elle savait nager, elle.',merci:'Bon. C’est sec. C’est un bon début.',
 invite:'Dîner. Chez nous. J’ai prévu large : Nine parle beaucoup, ça creuse. Essuie tes pieds.',table:`
*Tout est propre. Même l’air est propre.* Assis. *Elle te sert. C’est trop. Elle rajoute une louche.*
> Merci, c’est assez. | *Elle te regarde. Elle regarde l’assiette. Elle rajoute une louche.* Voilà. C’est assez.
> *Finir l’assiette.* | *Elle hoche la tête, une fois. Nine te fait signe que c’est une ovation.*
*En partant, tu trouves tes gants dans ta poche. Ils sont lavés. Ils sont même recousus. Elle nie.*`,coeur:`
*Elle a les pieds dans un baquet d’eau froide. À côté, il y a un deuxième baquet.* Enlève tes bottes.
> *Les enlever.* | *L’eau est glacée. Elle, elle ne bouge pas.* On s’habitue. C’est comme les gens.
> Elle est froide ? | Oui. *Un temps.* Enlève-les quand même.
Trente ans que je tords le linge des autres. Je connais toutes les taches. Le vin, c’est la joie. La terre, c’est les genoux. Le sel, on croit que c’est la mer. C’est pas toujours la mer.
> Et sur mes affaires ? | De l’herbe. De la poussière. Un peu de sel. *Elle regarde l’eau.* Je l’ai enlevé. J’ai rien dit.
> Tu gardes tous ces secrets ? | Je les rince. *C’est une évidence.* Après, c’est propre. On peut remettre.`})

lien12('anselme',{aime:'tourte',indice:'« À la Grande Coupe, on en mangeait des comme ça ! » Il écarte les bras. Ils ne suffisent pas.',
 oh:'Une tourte ! *Il la mesure.* Elle est petite. Dans dix ans, je dirai qu’il fallait deux chevaux pour la porter.',merci:'Ah ! De mon temps, on n’offrait pas. On lançait !',
 invite:'Ce soir, dîner de champions ! Clarisse arbitre, Lison triche, et moi je raconte la finale. Mon récit dure deux heures. C’est plus long que la vraie.',table:`
*Coup de sifflet. On s’assoit.* Donc ! La finale ! Il y avait un géant !
> Grand comment ? | Trois mètres ! *Clarisse lève un sourcil.* Deux mètres soixante ! *L’autre sourcil.* … Deux mètres dix. Assis.
> Il faisait beau ? | *Il te fixe.* C’est la première fois qu’on me le demande. … Il pleuvait. Un peu. On a ri.
*Au dessert, Lison raconte la finale à son tour. Dans sa version, c’est le chat qui gagne. Anselme prend des notes.*`,coeur:`
*Gustave dort sur son genou. Il parle bas pour ne pas le réveiller. Il n’exagère rien.* Elle riait très fort, ma femme.
> Pendant la finale ? | Quand j’ai ôté mon heaume. J’étais troisième, la bouche pleine de sable. Et toute l’arène s’est retournée vers ce rire. Je me suis dit : « Voilà. J’ai gagné. »
> Raconte-moi. | J’étais troisième, la bouche pleine de sable. J’ai ôté mon heaume. Et elle a ri si fort que toute l’arène s’est retournée. Je me suis dit : « Voilà. J’ai gagné. »
Si j’invente des géants, c’est qu’avec une histoire trop vraie, les gens baissent les yeux. *Il caresse l’oiseau.* Alors je mets trois mètres. Ils rient. Et moi, pendant qu’ils rient… je l’entends un peu.
> Raconte encore la finale. | *Il se redresse. Ses yeux s’allument.* Il faisait QUATRE mètres !
> *Rire très fort.* | *Gustave s’envole. Anselme ne bouge plus. Il te prend la main.* Voilà. Voilà. C’est ça.`})

lien12('clarisse',{aime:'pomme',indice:'Elle la coupe en quatre parts égales. Elle a un instrument pour ça.',
 oh:'Une pomme. *Elle la coupe en quatre. Elle pèse les quarts.* Équitable. *Elle te donne le plus gros. Elle croit que tu ne l’as pas vu.*',merci:'Cadeau recevable. *Elle l’inscrit.*',
 invite:'Art. 1 : dîner. Art. 2 : le récit de la finale est limité à deux heures. Art. 3 : Lison peut tricher jusqu’au fromage. Art. 4 : viens.',table:`
*Elle siffle la fin de l’entrée. Elle hésite. Elle pose son sifflet à côté de ton verre.* Garde-le. Je voudrais essayer un repas sans.
> Je le garde. | *Lison met les coudes sur la table. Anselme parle la bouche pleine. Clarisse tient bon. Son œil gauche clignote un peu.*
> *Le mettre dans ta poche.* | *Elle suit le sifflet des yeux. Puis elle se ressert. Deux fois. Sans noter.*
*Au fromage, Lison gagne une partie en trichant comme jamais. Clarisse applaudit. Tout le monde se fige.* Quoi ? C’était très beau.`,coeur:`
*Elle a sorti le règlement. Elle l’ouvre à la dernière page.* Il y a un article que je n’ai jamais lu à personne. C’est moi qui l’ai ajouté. Au crayon.
> Lis-le. | *Elle s’éclaircit la voix. Deux fois.* « Article dernier. L’arbitre est une personne. »
> Tu as changé le règlement ?! | Je sais. *Elle est presque pâle.* « Article dernier. L’arbitre est une personne. » Voilà. C’est fait.
Quand on juge, on se tient au bord. On voit très bien. Mais on n’est jamais dedans. *Elle referme le livre.* Toi, tu m’as parlé comme si j’étais dedans.
> Tu y es. | *Elle regarde ses pieds. Elle avance d’un pas. Un seul.* … Exact.
> Tu peux rester au bord, aussi. | Oui. Mais maintenant, c’est moi qui décide. *Elle souffle.* C’est vertigineux.`})

lien12('lison',{aime:'dragees',indice:'Elle les prend pour jouer aux billes. Ensuite, elle perd exprès, et elle mange les billes.',
 oh:'DES DRAGÉES ! *Elle en cache trois, elle en mange deux, elle en pose une devant Moustique.* Lui, il fait semblant.',merci:'Merci ! Moustique aussi, il dit merci. *Moustique n’a rien dit.*',
 invite:'Chapitre mille et un ! Le chevalié {nom} vien manjé chez nous ! Y a des nouilles ! C’est écri, donc sa ce passe pour de vrai !',table:`
*Elle a écrit un menu. « Entrée : des nouilles. Plat : des nouilles. Dessert : surprise. »*
> C’est quoi, la surprise ? | *Elle regarde à gauche. À droite.* … Des nouilles. Avec du sucre. Le dis pas à Maman.
> J’adore les nouilles. | *Elle raye « nouilles » et elle écrit « FESTIN ».* T’es mon personnage préféré. Après Moustique.
*Elle te lit le chapitre mille. C’est très long. Moustique meurt quatre fois. Il s’en remet toujours.*`,coeur:`
*Elle a rangé son épée de bois. Elle a mis un vrai ruban. C’est important.* J’ai une question de grande.
> Vas-y. | Quand tu gagnes… l’autre, il est triste ? *Elle a l’air d’avoir attendu longtemps avant de la poser.*
> Je t’écoute. | Quand on gagne… l’autre, il pleure, après ? Dans son lit ?
Parce que moi, je triche. Tout le temps. Mais des fois, je triche à l’envers. Pour que Milo gagne. *Elle tord son ruban.* C’est quand même tricher ?
> Non. C’est autre chose. | C’est quoi, alors ? … *Elle n’attend pas la réponse. Elle l’a trouvée.* C’est quand on aime bien la tête qu’il fait.
> Oui. C’est de la belle triche. | DE LA BELLE TRICHE ! *Elle court l’écrire. Elle revient.* Merci. Tu seras dans le chapitre deux mille.`})

lien12('guilhem',{aime:'datte',indice:'Il en achète une, il en revend la moitié, il garde le noyau. « On ne sait jamais. »',
 oh:'Une datte ! Je te la rachète le double ! … *Il l’a déjà mangée.* Je te dois le double.',merci:'Gratuit ? *Il retourne l’objet, il cherche le piège.* Tu es redoutable en affaires.',
 invite:'OFFRE EXCEPTIONNELLE ! Un dîner complet, zéro pièce, repris si l’on n’est pas content ! Il ne reste qu’une place ! (Il n’y en avait qu’une.)',table:`
*La table penche. La soupe aussi. Pernelle la trouve très droite.* Admire ! Table inclinée, vue plongeante ! Ça se paie, ça !
> *Caler la table avec ta cuillère.* | *Pernelle et Guilhem se regardent.* … On n’y avait jamais pensé. *Ils ont l’air un peu déçus.*
> C’est combien ? | Pour toi ? *Il ouvre la bouche. Il la referme.* … Rien. C’est affreux. Je n’arrive pas à trouver un prix.
*Après manger, il passe trois fois devant le clou où il accroche son sac, pour que tu le voies bien. Un clou à lui. Dans un mur.*`,coeur:`
*Le sac « pas à vendre » est ouvert sur la table. Il ne l’ouvre jamais.* Approche. On regarde, on ne touche pas. … Si. Touche.
> Qu’est-ce que c’est ? | Un bouton. Une clef. Un bout de nappe. *Il les range dans l’ordre.* Des endroits où on m’a dit « reste ».
> *Toucher doucement.* | *Un bouton. Une clef. Un bout de nappe.* À chaque fois qu’on m’a dit « reste », j’ai pris un petit quelque chose. Et je suis parti.
Un marchand, ça ne reste pas. Si on reste, les gens voient qu’on n’a rien à vendre. *Il rit. Il s’arrête.* Et ici, ils ont vu. Et ils m’ont redonné de la soupe.
> Alors reste. | *Il cherche quelque chose à prendre. Il regarde la maison tout entière.* … C’est trop gros pour le sac.
> Tu as planté un clou. | Un clou ! Moi ! *Il baisse la voix.* J’en ai acheté un deuxième. Il est pour ton chapeau.`})

lien12('pernelle',{aime:'tomme',indice:'Elle la taille au ciseau à bois. Ça fait des parts intéressantes.',
 oh:'De la tomme ! *Elle en coupe un coin. Elle le glisse sous le pied de la table. Elle mange le reste.* Les deux sont parfaits.',merci:'C’est droit, ça. *Elle le regarde de tous les côtés.* C’est trop droit. Qui a fait ça ?',
 invite:'Viens dîner. J’ai fait une chaise pour toi. Elle a quatre pieds. Trois touchent le sol, mais jamais les mêmes. C’est plus vivant.',table:`
*Ta chaise est prête. Elle a même un dossier. Des deux côtés.* Essaie. Franchement.
> *S’asseoir en toute confiance.* | *Elle craque. Elle tangue. Elle tient.* Tu vois ! Il suffisait d’y croire ! *Elle, elle n’y croyait pas du tout.*
> *S’asseoir tout doucement.* | *La chaise bascule d’un côté, de l’autre, et s’arrête.* C’est elle qui choisit. Elle t’aime bien.
*Elle te sert dans l’assiette du haut. Il n’y a pas d’assiette du haut. C’est la table.*`,coeur:`
*Elle a posé sa règle devant toi. La vieille. Celle qui est trop courte.* Tu sais d’où elle vient ?
> De ton père ? | *Elle ne demande pas comment tu le sais.* Il l’avait cassée. Il m’a dit : « Elle est encore bonne. » Il n’a jamais su dire qu’il avait cassé quelque chose.
> Non. Raconte. | De mon père. Il l’avait cassée sur son genou, un jour de colère. Il me l’a donnée en disant : « Elle est encore bonne. »
On m’a proposé des règles neuves. Cent fois. *Elle passe le pouce sur le bout cassé.* Avec une règle neuve, je ferais des tables droites. Et plus rien ne pencherait vers lui.
> Garde-la. | Je la garde. *Elle renifle.* Tout ce que je fais est un peu trop court. C’est pour ça que les gens se rapprochent.
> Tes tables sont très bien. | Elles sont affreuses. *Elle sourit de travers.* Mais on y met les coudes. C’est obligé, sinon on glisse.`})

lien12('safiya',{aime:'tarte',indice:'Elle a goûté à tout ce qui vient de loin. Ce qui l’étonne, c’est ce qui vient d’à côté.',
 oh:'Une tarte aux pommes. *Elle la respire avant de la toucher.* Le verger, la pluie, un couteau de grand-mère. Tu viens de m’offrir un pays.',merci:'Merci. Je te dois une histoire. *Elle la cherche.* « Quelqu’un donna, sans qu’on lui demande. » Voilà.',
 invite:'Ce soir, je cuisine la fenêtre ouverte. Si tu sens la cannelle, c’est prêt. Si tu sens le brûlé, c’est que je lisais. Viens dans les deux cas.',table:`
*On mange autour d’un seul plat. Elle te montre : on prend devant soi.* Ce qui est au milieu, on le laisse à celui qui arrive.
> Qui arrive ? | *On frappe. C’est Yann, avec du pain, et l’air de s’excuser d’exister.* Voilà.
> *Laisser le milieu.* | *Elle pousse vers toi le meilleur morceau.* Celui qui laisse, on le sert. C’est la vraie règle.
*Au thé, elle te demande une histoire. N’importe laquelle. Elle l’écrit au crayon, très vite, la tête penchée.*`,coeur:`
*Le grand livre est ouvert sur ses genoux. Il ne reste qu’une page blanche.* J’ai toujours dit que la plus belle histoire serait la suivante.
> Et maintenant ? | Maintenant, j’ai peur de l’écrire. *Elle referme à moitié.* Après la dernière page, il faudra bien que je défasse mes valises.
> Il faut un autre livre. | *Elle rit.* Tu parles comme un marchand de papier. … Non. Après la dernière page, il faudra bien que je défasse mes valises.
J’ai traversé trois mers pour retrouver une odeur. Elle était derrière mon propre volet, un soir de soupe. *Elle te tend la plume.* Écris-la, toi. Une ligne suffit.
> « Elle est arrivée. » | *Elle lit. Elle relit. Elle souffle sur l’encre, longtemps, pour que ça sèche, ou pour ne rien dire.*
> « Elle a ouvert la fenêtre. » | *Elle pose la main sur la page.* … C’est la plus courte du livre. C’est la seule que je ne vendrai pas.`})

lien12('goulven',{aime:'tarte',indice:'On lui en laisse parfois une part sur la fenêtre. Il dit que ce sont les mouettes.',
 oh:'*Il regarde la tarte. Il regarde la mer. Il coupe la tarte en deux avec son couteau à poisson.* Hmpf. *C’est un très grand « hmpf ».*',merci:'Hmpf.',
 invite:'Soupe. Six heures.',table:`
*Deux bols. Un banc. La mer fait la conversation.*
> *Manger sans rien dire.* | *Il te ressert. Sans rien dire. Vous êtes d’accord sur tout.*
> C’est bon. | *Il lève sa cuillère. Il la baisse.* … Rozenn. *Il veut dire que c’est sa recette.*
*Trois coups, de l’autre côté du mur. Il répond : deux. Il te montre le mur du menton. Tu frappes un coup. On te répond, très fort.*`,coeur:`
*Il répare un filet. Il te donne l’autre bout. Vous tirez chacun de votre côté. C’est long.* … La corde a pas cassé.
> Je sais. | *Il hoche la tête. Il n’a pas l’air surpris. Il a l’air plus léger.*
> Laquelle ? | *Il montre le large du menton.* Celle-là. *Tu comprends. Il voit que tu comprends. Il refait un nœud.*
Trente ans qu’on le cherchait. Je l’ai eu. Là. *Il ouvre la main.* Il m’a regardé. J’ai pensé : si je le remonte, demain, on cherche quoi ?
> Tu l’as relâché. | Hmpf. *Un temps.* Et j’ai menti. *Il tire sur le fil.* Ça m’a coûté cher, pour un poisson.
> Tu as eu peur. | *Il regarde ses mains.* Ouais. … Pas du poisson.
*C’est la plus longue conversation de sa vie. Il en est tout essoufflé.*`})

lien12('rozenn',{aime:'nougat',indice:'C’est la seule chose au monde qui l’empêche de crier.',
 oh:'DU NOUG… *Elle mord. Le quai devient silencieux. Au loin, on entend une mouette étonnée.*',merci:'C’EST POUR MOI ?! MERCI ! T’AS MANGÉ, TOI, AU MOINS ?!',
 invite:'TU ES MAIGRE COMME UN HARENG ! VIENS DÎNER ! IL Y A DE LA SOUPE DE POISSON, DU POISSON, ET POUR CEUX QUI N’AIMENT PAS LE POISSON, LA PORTE !',table:`
ASSIEDS-TOI ! MANGE ! *L’assiette arrive avant toi.* C’EST BON ? DIS QUE C’EST BON !
> C’EST BON !!! | *Un silence. Yann a lâché sa fourchette. Rozenn te regarde, les yeux humides.* … Enfin quelqu’un qui parle normalement.
> C’est très bon. | QUOI ?! *Yann répète, un tout petit peu plus fort.* AH ! BIEN SÛR QUE C’EST BON !
*À vingt et une heures vingt, elle frappe trois coups au mur. On lui en répond deux. Elle finit sa soupe. Elle ne crie plus de la soirée.*`,coeur:`
*Elle chuchote. Tu dois te pencher.* Approche. Je ne sais pas faire ça longtemps.
> Qu’est-ce qui se passe ? | Rien. Je voulais voir si tu m’entendais quand même. *Elle a une toute petite voix. Elle est jolie.*
> *Te pencher.* | *Elle a une toute petite voix. Elle est jolie. On dirait qu’elle l’a gardée dans du papier.*
Chez nous, on était neuf. Pour avoir du pain, fallait crier. Après, il y a eu le quai, le vent, les bateaux. *Elle lisse son tablier.* À force, j’ai cru que c’était ma voix.
> J’entends les deux. | *Elle serre ta main dans les siennes.* … MANGE QUELQUE CHOSE AVANT DE PARTIR ! *Ça lui a échappé. Vous riez tous les deux.*
> Crie, si tu veux. | *Elle prend son souffle. Elle s’arrête.* Non. Là, j’ai pas besoin. T’es tout près.`})

lien12('yann',{aime:'dragees',indice:'De toutes petites choses, qu’il tient comme des œufs.',
 oh:'Oh. C’est… *Il en prend une entre deux doigts énormes. Il la regarde.* C’est trop joli. Pardon. Je vais la garder un peu.',merci:'Merci. Pardon. … Merci.',
 invite:'Viens manger. Pardon pour le point de croix. J’ai commencé par « Viens », et après j’étais lancé. Rozenn fait la soupe. Je fais la serviette.',table:`
*Il y a ton nom sur la serviette. Brodé. Avec une petite vague.* C’est… Si tu t’essuies, c’est pas grave. Pardon. Je préfère pas regarder.
> *S’essuyer sur ta manche.* | *Il rougit jusqu’aux oreilles. Rozenn crie que c’est sale. Il sourit dans sa soupe.*
> C’est magnifique, Yann. | *Il se lève. Il se cogne la tête. Il se rassoit.* Pardon. Merci. C’est… le plafond.
*Il range les chaises, la table, et Rozenn, qui ne voulait pas se lever. Il s’excuse auprès des trois.*`,coeur:`
*Il a sorti son ouvrage. Il ne le cache pas sous la table. C’est nouveau.* Je peux… continuer pendant qu’on parle ?
> Bien sûr. | *L’aiguille est minuscule. Sa main est énorme. Elle ne tremble pas.* C’est le seul moment où je casse rien.
> Montre-moi. | *Une barque. Deux personnes dedans. Au milieu, un tout petit point.* C’est moi, le point. Pardon. C’est pas prétentieux, un point ?
Toute ma vie, j’ai demandé pardon avant. Avant d’entrer, avant de parler. Comme ça, si je dérangeais, c’était déjà fait. *Il coupe le fil.* L’autre jour, j’ai oublié. Et personne s’est fâché.
> Tu ne déranges pas. | *Il compte dans sa tête.* Ça fait un moment que je l’ai pas dit. *Il réfléchit.* Pard… *Il se mord la lèvre. Il rit.*
> Oublie plus souvent. | D’accord. *Il respire en grand. On dirait qu’on ouvre une porte de hangar.* D’accord.`})

lien12('maelle',{aime:'reglisse',indice:'Elle en mâche à terre, jamais en mer. Elle dit que c’est pour le style.',
 oh:'De la réglisse ! *Elle en mord un bout. Le sol se calme.* Ah. Voilà. On vogue.',merci:'À la cale ! *Elle le fourre dans son chapeau.* Merci, moussaillon.',
 invite:'JOURNAL DE BORD. Vent nul. Plancher immobile. Dîner prévu à la maison. Brune tient la barre, moi la louche. Monte par bâbord (c’est la porte).',table:`
*La table pend au plafond par quatre cordes. Elle se balance. Brune mange droit, sans une goutte à côté.* Bienvenue à bord ! Attrape ta soupe au passage !
> *La viser et l’attraper.* | *Hop ! Pas une goutte.* Ha ! Le pied marin jusque dans les poignets !
> Ça bouge beaucoup. | ENFIN quelqu’un qui le remarque ! *Elle a les joues roses. C’est la première fois qu’elle a bonne mine à terre.*
*Au dessert, Brune donne un petit coup de pied dans la corde, sans avoir l’air de rien, pour que ça ne s’arrête pas.*`,coeur:`
*Elle a déplié une carte. Les routes partent de tous les bouts du monde. Elles finissent toutes ici.* Regarde ça. Je ne m’en étais jamais aperçue.
> Tu reviens toujours. | *Elle suit une ligne du doigt.* Vingt-deux fois. Je croyais que j’étais partie vingt-deux fois. C’est une question de sens de lecture.
> C’est une belle carte. | C’est une carte idiote. Une vraie capitaine devrait avoir des routes partout. *Elle suit une ligne du doigt.* Moi, je n’ai que des retours.
La nuit, quand ça souffle, l’équipage regarde les étoiles. Moi, je pense à un crochet dans un plafond. *Elle replie la carte.* N’en parle à personne. Surtout pas au crochet.
> Brune le sait ? | Brune sait tout. Elle attend que je le dise pour avoir l’air surprise. *Elle rit. Elle ne s’accroche à rien. Elle tient debout toute seule.*
> Reste un peu plus, cette fois. | J’ai mis « réparations » dans le journal. Sans préciser de quoi. *Elle te pose son chapeau sur la tête.* Ça peut durer très longtemps, des réparations.`})

lien12('brune',{aime:'coing',indice:'Elle en mange un carré par jour, debout. Elle appelle ça « l’exercice de la mâchoire ».',
 oh:'De la pâte de coing. *Elle sort son registre. Elle le range. Elle le ressort. Elle le range.* … Merci. Sans écrire.',merci:'Noté. *Elle n’a rien noté.*',
 invite:'Convocation à un dîner. Dos droit. Maëlle a pendu la table au plafond, je n’ai rien pu faire. Si tu renverses, on dira que c’est le roulis.',table:`
*Elle t’attend devant la table qui se balance.* Avant de manger. Leçon deux. On tombe.
> *Tomber.* | *Tu tombes. Elle te regarde tomber. Elle tombe aussi. Exprès. À côté de toi.* … Voilà. Vu d’ici, le plafond est très bien.
> Sur le plancher ? | Justement. *Elle s’allonge par terre, bien droite, les mains sur le ventre.* Viens. C’est beaucoup moins dur quand on l’a décidé.
*Maëlle vous trouve par terre. Elle pose la soupe entre vous et s’allonge aussi. « Enfin un sol qui sert à quelque chose », dit-elle.*`,coeur:`
*Elle est assise. Assise ! Son dos touche même un peu la chaise.* J’ai quelque chose à te dire. Je me suis entraînée sur un poteau.
> Dis-le au poteau. | *Elle regarde le mur, très digne.* Poteau. Tu te bats bien. Tu te relèves encore mieux. C’est un honneur de te voir faire. *Un temps.* L’autre non plus ne m’avait rien répondu.
> Je t’écoute. | Tu te bats bien. *Elle souffle.* Tu te relèves encore mieux. Voilà. C’est sorti. Ne dis rien, je risquerais de compter.
Mon père disait qu’un compliment, c’est une lame : si on te la tend, c’est qu’on veut que tu la rendes. *Elle ouvre les mains. Elles sont vides.* J’ai mis trente ans à comprendre qu’on pouvait juste la garder.
> Merci, Brune. | *Elle pose son registre par terre, et met ses pieds dessus.* … De rien. *Elle a l’air de trouver ces deux mots très bien équilibrés.*
> *Lui tendre la main.* | *Elle la serre. Elle la lâche. Elle la reprend, une seconde de plus.* Ceci n’est pas un échange.`})

lien12('ondine',{aime:'sureau',indice:'Elle devine ce que boit tout le monde. À toi de deviner ce qu’elle boit.',
 oh:'ATTENDS ! Ne dis rien ! C’est… du cidre ! … *Elle goûte.* Du sureau ! C’est MA boisson ! TU AS DEVINÉ !',merci:'Pour moi ? D’habitude, c’est moi qui sers. *Elle ne sait pas où le poser. Elle s’assoit. C’est rare.*',
 invite:'Ce soir, je ferme pour de vrai ! Enfin, je ferme la porte. Toi, tu es dedans. Gros-Louis fait son plat. C’est le seul qu’il connaisse, mais il le connaît bien. Devine !',table:`
*Les chaises sont sur les tables. Sauf trois.* Ce soir, personne ne commande. On s’assoit. *Elle se relève aussitôt.* Tu veux quelque chose ?
> Que tu t’assoies. | *Elle s’assoit. Elle regarde la salle d’en bas. Elle ne l’avait jamais vue d’ici.* … Elle est belle, ma taverne.
> *Te lever et la servir.* | *Tu poses un verre devant elle.* « De l’eau ! » *Elle rit aux larmes.* Raté ! C’est merveilleux ! Continue !
*Gros-Louis apporte la marmite à deux doigts. Il a mis un nœud rouge à l’anse.*`,coeur:`
*Elle frotte un verre qui brille.* Tu sais ce que j’aurais aimé, moi ? Qu’un jour, quelqu’un entre et me demande : « Et toi ? »
> Et toi ? | *Elle pose le verre. Elle pose le torchon. Elle ne sait plus quoi faire de ses mains.* … Oh. C’est pour de vrai ?
> Et toi, Ondine, qu’est-ce que tu bois ? | *Elle cherche. Elle cherche vraiment.* Dix-neuf ans que je devine les autres. Je ne me suis jamais regardée une seconde de plus.
Je suis fatiguée, des fois. Pas des gens. D’être celle qui est contente. *Elle rit, un tout petit rire.* Voilà. Je l’ai dit. Il ne s’est rien passé. Le plafond tient.
> Ici, tu peux être fatiguée. | *Elle pose la tête sur ses bras, sur le comptoir. Dans sa propre taverne.* Cinq minutes. Tu gardes la salle ?
> C’est moi qui sers, ce soir. | *Elle ouvre la bouche pour dire non. Elle la ferme. Elle te tend le torchon. Celui de laine.*`})

lien12('groslouis',{aime:'brioche',indice:'Il la tient comme un oiseau tombé du nid. Puis il l’avale.',
 oh:'*Il la prend dans ses deux mains. On ne la voit plus.* … C’est doux. *Il attend longtemps avant d’oser.*',merci:'*Une main sur ton épaule. Tu perds quatre centimètres.* Merci.',
 invite:'VIENS. J’AI FAIT MON PLAT. IL FAUT DES GENS POUR LE PLAT ET DES MAINS POUR LA LAINE. TOI, C’EST LES DEUX.',table:`
*Il soulève le couvercle. C’est une potée. Elle pourrait nourrir un quai.* J’sais faire que ça. Pour douze. J’sais pas diviser.
> On va inviter des gens. | *Il réfléchit. Il ouvre la porte. Dehors, ils sont neuf. Ils attendaient.* … Ça tombe juste.
> Ça tombe bien, j’ai faim. | *Il te sert. C’est un tonneau avec des carottes.* Bien. Faut nourrir ses mains.
*À la fin, il te mesure le tour de tête avec un brin de laine. « Pour rien », dit-il. Il fait un nœud au brin.*`,coeur:`
*Il a posé ses aiguilles. Toutes. Il a les mains vides, et il ne sait pas où les mettre.* J’ai fait un truc. Faut que tu me dises.
> Montre. | *Il ouvre un paquet. C’est tout petit, tout blanc. Un châle, fin comme de la buée.* C’est pour Ondine. Huit mille mailles. J’ai pas respiré.
> C’est grave ? | *Il devient rouge du cou aux oreilles.* C’est un châle. Pour Ondine. Huit mille mailles. J’ai pas respiré.
Avant, quand j’entrais quelque part, les gens comptaient les portes. *Il lisse le châle d’un doigt.* Elle, la première fois, elle m’a regardé une seconde de plus que les autres. Et elle a dit : « Grenadine. »
> Donne-le-lui. | Ouais. *Il se lève. Il se rassoit.* Demain. … *Il se relève.* T’as raison. Y a toujours un demain. C’est ça, le problème.
> C’est très beau, Gros-Louis. | *Il souffle enfin. La lampe vacille.* Bon. Si c’est toi qui le dis. Bon.`})

lien12('sibylle',{aime:'tarte',indice:'Elle interdit le beurre à toute la ville. Regarde sa manche.',
 oh:'Une tarte. C’est très mauvais pour la santé. *Elle ferme la porte à clef. Elle en mange deux parts.* Théophraste n’a rien vu.',merci:'Deux fois par jour, à la cuillère. … Pardon. L’habitude. Merci.',
 invite:'ORDONNANCE. À prendre ce soir, à table : un bol de bouillon, une croûte de pain, de la compagnie (à volonté). Ne pas monter à cheval après le dessert.',table:`
*Elle t’installe sous le crocodile. Elle mesure la soupe dans un flacon.* Cent vingt gouttes. C’est la dose pour un estomac de champion.
> Et le sel ? | *Elle lève les yeux vers Théophraste. Ils se consultent.* Trois grains. Il dit quatre. Il est vieux.
> *Boire d’un trait.* | Imprudence ! *Elle prend ton pouls.* … Rien. C’était de la soupe. J’oublie toujours que ce n’est pas un remède. Enfin, si.
*Vous parlez tard. Sur la balance, elle a posé deux dragées. Une de chaque côté.*`,coeur:`
*Deux tabourets. Deux tasses. Pas une seule étiquette.* Aujourd’hui, ce n’est pas une consultation.
> C’est quoi, alors ? | *Elle lève la tête vers le crocodile. Elle la redescend.* Je crois que c’est une visite. J’en ai entendu parler.
> Tant mieux. | *Elle souffle sur sa tasse.* On vient toujours me voir avec un endroit qui fait mal. Toi, tu t’assois, et tu ne montres rien. J’ai mis du temps à comprendre.
Mon maître disait : « On ne guérit personne. On tient la lampe. » *Elle tourne sa cuillère.* Quarante ans que je tiens la lampe. J’ai un peu mal au bras.
> Passe-la-moi. | *Elle rit. Elle a un rire de très jeune fille, un peu rouillé.* Tiens. *Elle te donne vraiment la lampe. Vous restez là. On y voit aussi bien.*
> Dix gouttes ? | *Elle compte tout haut. Toi aussi. À dix, elle a les yeux qui brillent.* … Ça marche. Bon sang. Ça marche vraiment.`})
//@@ courrier.js
'use strict'
// Le courrier. Une boîte aux lettres devant ta maison, un drapeau qui se lève, Gustave le pigeon qui apporte le pli, et une vraie lettre à l'écran.
// Une lettre lue ouvre son service, sans date et sans rappel : on la rend quand on veut, dans l'ordre que l'on veut. Rien n'expire, rien ne se perd, aucun gain ne sert en duel.
// Les textes sont dans lettres.js, les petits dessins dans encres.js, les cadeaux dans dons.js, l'habillage dans courrier.css.
//   courrier12.etat          ce que l'on garde : l[id]={e:0 dans la boîte · 1 lue · 2 service ouvert · 3 finie, s:étape, n:compte, v:trouvés, r:réponse, j:jour, q:rang}, k:l'élan, g:l'amitié (amitie.js), d:les cadeaux reçus, p:ceux à poser
//   courrier12.envoyer(id)   la met dans la boîte              courrier12.ouvrir(id)     l'écran de la lettre
//   courrier12.pas(id)       l'étape en cours, ou rien         courrier12.finie(id)      vrai quand son service est rendu
//   courrier12.scene(n,texte,fin)   une petite scène, avec quelqu'un ou racontée       courrier12.donner(k)   un cadeau, une seule fois
// Le rythme : un duel fini, un service rendu, un jour nouveau ou une promenade donnent un peu d'élan ; la lettre suivante part quand il y en a.
const cires12={odile:0x7a2a8c,aldric:0x2f7a3e,garin:0x3d4350,jehanne:0xb5593a,milo:0xcf3a2c,isaure:0x2a5f9e,aubin:0xb52a2a,basile:0x2f8f6a,garde1:0x24407e,garde2:0xd9a02c,perrine:0xd9622e,aubry:0xd8c49a,colas:0xd9741e,thibaud:0xc98a24,martin:0x7a5230,mahaut:0xd05a86,florimond:0x8a4a9e,ysee:0x1f2f66,tibere:0x2c2a33,nine:0x2f97a8,bertrande:0x5a7488,anselme:0xc99a2a,clarisse:0xd8b422,lison:0xe07a2c,guilhem:0xa8762a,pernelle:0xd46a26,safiya:0xdc9322,goulven:0x2f7391,rozenn:0xd03a26,yann:0x3a6fb0,maelle:0x1f2f55,brune:0x6e1f2c,ondine:0xa82a4e,groslouis:0x5e3a28,sibylle:0x2f8078,ville:0xa8241e,personne:0x9c1712},papiers12={parchemin:0xf6e6c2,sac:0xe2c490,copeau:0xe6bd83,marin:0xeadfc2,cahier:0xfaf0d8}
const courrier12={on:typeof setTimeout==='function',max:3,etat:null,affection:4}
{
 const C=courrier12,dom=typeof document.createElement==='function'&&!!document.body,P=plis12
 // ---- Ce que l'on garde -------------------------------------------------------------------------------------
 const neuf=()=>({v:1,l:{},k:1,j:0,q:0,g:{},d:[],p:[]}),entier=(v,a,b)=>Number.isFinite(+v)?clamp(floor(+v),a,b):a
 C.lire=s=>{const o=neuf();if(!s||typeof s!=='object'||Array.isArray(s))return o
  for(const [id,l] of Object.entries(s.l&&typeof s.l==='object'?s.l:{})){const q=P[id];if(!q||!l||typeof l!=='object')continue;const n=(q.pas||[]).length,m={e:entier(l.e,0,3),s:entier(l.s,0,n),n:entier(l.n,0,99),j:entier(l.j,0,1e6),q:entier(l.q,0,9999)};if(m.e===2&&m.s>=n)m.e=n?3:1;if(m.e===3)m.s=n;if(Array.isArray(l.v))m.v=l.v.filter(v=>Number.isInteger(v)&&v>=0&&v<120).slice(0,60);if(q.rep&&Number.isInteger(l.r)&&l.r>=0&&l.r<q.rep.length)m.r=l.r;o.l[id]=m}
  o.k=entier(s.k,0,4);o.j=entier(s.j,0,1e6);o.q=entier(s.q,0,9999);for(const [id,g] of Object.entries(s.g&&typeof s.g==='object'?s.g:{}))if(liens12[id]&&g&&typeof g==='object')o.g[id]={o:entier(g.o,0,1e6),n:entier(g.n,0,999),t:entier(g.t,0,1),u:entier(g.u,0,1),c:entier(g.c,0,1),d:entier(g.d,0,1e6)}
  const L=v=>Array.isArray(v)?[...new Set(v.filter(k=>typeof k==='string'&&dons12[k]))]:[];o.d=L(s.d);o.p=L(s.p);return o}
 C.etat=C.lire(keep.get('courrier',null));partie.volet('courrier',v=>{C.etat=C.lire(v);fermer();refaire()},()=>C.etat)
 const garder=C.garder=()=>keep.set('courrier',C.etat)
 // En histoire, la boîte attend que la maison soit à toi ; chez un ami que l'on visite, elle ne bouge pas.
 const dort=C.dort=()=>!C.on||partie.courante==='visite'||typeof recit==='object'&&recit.on&&!recit.etat?.clef
 C.finie=id=>C.etat.l[id]?.e===3;C.reponse=id=>C.etat.l[id]?.r;C.lue=id=>(C.etat.l[id]?.e||0)>0
 const boite=C.boite=()=>suite12.filter(id=>C.etat.l[id]?.e===0),ouverts=C.ouverts=()=>suite12.filter(id=>C.etat.l[id]?.e===2),pas=C.pas=id=>C.etat.l[id]?.e===2?P[id].pas[C.etat.l[id].s]:null
 const texte=C.texte=(v,...q)=>typeof v==='function'?v(C,...q):v||''
 const aimer=C.aimer=(id,n)=>{if(!liens12[id])return;const m=memoire7(id),k=C.coeurs?.(id);m.a=min(60,m.a+n);garde7();C.palier?.(id,k)}
 // Les lettres rangées, les plus récentes d'abord : le porte-lettres de la maison les montre (dons.js).
 const lues=C.lues=()=>suite12.filter(C.lue).sort((p,q)=>(C.etat.l[q].q||0)-(C.etat.l[p].q||0));C.rangees=()=>lues().map(id=>({papier:papiers12[P[id].papier]||0xf6e6c2,cire:cires12[P[id].de]||0x9c1712}))
 // Les mots du calendrier de l'hiver (calendrier.js) se rangent avec les autres lettres de Perrine : une porte ouverte là-bas, une lettre ici. Une seule vérité : le nombre de portes ouvertes.
 const accorder=C.accorder=()=>{if(typeof calendrier12!=='object')return;let neuve=false;for(const id of suite12){const i=P[id].calendrier;if(i===undefined)continue;const n=calendrier12.portes.findIndex(([g,,v])=>g==='mot'&&v===i),la=n>=0&&n<calendrier12.ouvertes;if(la&&!C.etat.l[id]){poster(id);C.etat.l[id].e=3;neuve=true}else if(!la&&C.etat.l[id]){delete C.etat.l[id];neuve=true}}if(neuve){garder();afficher()}}
 // ---- La lettre suivante --------------------------------------------------------------------------------------
 const terreau12=o=>typeof potager12==='object'||!(o.pas||[]).some(p=>p.seme||p.arrose||p.cueille||p.bonjour),marmite12=o=>typeof fourneaux12==='object'||!(o.pas||[]).some(p=>p.cuisine)
 const peut=id=>{const o=P[id];return !C.etat.l[id]&&!o.avec&&terreau12(o)&&marmite12(o)&&[].concat(o.apres||[]).every(C.finie)&&(!o.si||!!o.si(C))}
 // Une invitation passe devant, jamais deux de suite.
 const suivante=C.suivante=()=>{if(boite().length>=C.max||ouverts().length>=4)return null;const der=suite12.filter(id=>C.etat.l[id]).sort((p,q)=>C.etat.l[q].q-C.etat.l[p].q)[0],inv=suite12.find(id=>P[id].invitation&&peut(id)),autre=suite12.find(id=>!P[id].invitation&&peut(id));return inv&&(!autre||!P[der]?.invitation)?inv:autre||null}
 const poster=id=>{C.etat.l[id]={e:0,s:0,n:0,j:jour7(),q:++C.etat.q}}
 C.envoyer=id=>{if(!P[id]||C.etat.l[id])return false;poster(id);for(const q of suite12)if(P[q].avec===id&&!C.etat.l[q])poster(q);C.etat.k=max(0,C.etat.k-1);garder();dire12=true;afficher();return true}
 let dire12=false // un pli vient d'arriver : Gustave doit encore le montrer
 const elan=(n=1)=>{C.etat.k=min(3,C.etat.k+n);garder()}
 listeners.push((name,e)=>{
  if(name==='end'&&!dort()){elan();if(!roam.active&&C.etat.k>0){const id=suivante();if(id)C.envoyer(id)}}
  else if(name==='town'&&e.open){attente=3.2;arrivee=boite().length?1.6:0;semer();afficher()}
  else if(name==='room'){if(e.k==='logis'&&C.etat.p.length)later(installer,700)}
  else if(name==='calendrier'||name==='partie'||name==='ready')accorder()
 })
 // ---- Le service : une étape après l'autre -------------------------------------------------------------------------
 const nomDe=id=>typeof personne==='function'&&personne(id)?.name||'',but=C.but=id=>{const p=pas(id),l=C.etat.l[id];if(!p)return '';return texte(p.manque&&!pret(p)?p.manque:p.but)+(p.salue||p.n>1||p.gagne>1||p.peche>1?' · '+(l.n||0)+' sur '+(p.salue||p.n||p.gagne||p.peche):'')}
 // A-t-on ce qu'il faut sur soi ? Du pain pour une miette, la bonne chose pour qui l'attend.
 const pains12=['miche','bretzel','brioche','tourte','tarte','epices','bonhomme12'],besoin=p=>p.miette?pains12:p.apporte||null,tenu=p=>besoin(p)?.find(k=>bag[k]>0),pret=p=>!besoin(p)||!!tenu(p)
 const prendre=k=>{bag[k]--;if(!bag[k])delete bag[k];saveBag()}
 const avancer=C.avancer=id=>{const l=C.etat.l[id],o=P[id];if(!l||l.e!==2)return;l.s++;l.n=0;delete l.v;if(l.s>=o.pas.length){finir(id);return}garder();semer();afficher();say(but(id),3.4);tone(523,659,.16,'triangle',.06)}
 const finir=id=>{const l=C.etat.l[id],o=P[id];l.e=3;l.s=(o.pas||[]).length;elan();aimer(o.de,C.affection);garder();semer();afficher();signal('courrier',{id,finie:true});a.cheerful=2.4;if(o.don)C.donner(o.don)}
 // Compter : un salut, une prise, une victoire ne servent qu'à une lettre à la fois, la plus ancienne.
 const compter=(quoi,n=1,tag)=>{if(dort())return;for(const id of ouverts()){const p=pas(id),l=C.etat.l[id],voulu=p[{wave:'salue',fish:'peche',win:'gagne',quintain:'quintaine'}[quoi]];if(!voulu)continue
   if(quoi==='quintain'){if(n>=voulu)avancer(id);return}if(tag!==undefined){const i=folk.findIndex(q=>q.id===tag);if(i<0||l.v?.includes(i))continue;(l.v??=[]).push(i)}
   l.n=(l.n||0)+1;if(l.n>=voulu)avancer(id);else{garder();say(but(id),2.2)}return}}
 {const avant=tally;tally=(quoi,n=1,tag)=>{avant(quoi,n,tag);compter(quoi,n,tag)}}
 // Le jardin et la cuisine : semer, arroser, cueillir, dire bonjour à une fleur, cuisiner. Une étape veut une sorte, plusieurs, ou n'importe laquelle (1).
 C.noter=(quoi,k,n=1)=>{if(dort())return false;for(const id of ouverts()){const p=pas(id),v=p[quoi],l=C.etat.l[id];if(!v||v!==1&&v!==k&&!(Array.isArray(v)&&v.includes(k)))continue;l.n=(l.n||0)+n;if(l.n>=(p.n||1))avancer(id);else{garder();say(but(id),2.2)}return true}return false}
 // Où cela se passe : quelqu'un, chez lui s'il est rentré, à l'auberge s'il s'y tient ; un lieu ; ma boîte.
 const porteDe=k=>{const F=foyers[k];if(F){const p=F.at(F.u,F.ou[0]==='descente'?-1.75:-1.0);return {name:F.nom,x:p.x,z:p.z,reach:1.5}}const d=doors.find(d=>d.id===k);return d&&{name:d.name,x:d.x,z:d.z,reach:1.5}}
 C.porteDe=porteDe;const lieuDe=C.lieuDe=id=>{const n=personne(id);if(!n)return null;if(n.absent||n.jour?.dedans)return porteDe(foyerDe(id));if(n.x<-60){const r=Object.values(rooms).find(r=>inside(r,n.x,n.z,.6)),d=r&&doors.find(d=>d.id===r.k&&!d.inside);if(d)return {name:n.name,x:d.x,z:d.z,reach:1.6}}return {name:n.name,reach:2.6,get x(){return n.x},get z(){return n.z}}}
 const ou=C.ou=id=>{const p=pas(id);if(!p)return null;if(p.miette)return pret(p)?porte12:porteDe('boulangerie');if(p.apporte&&!pret(p))return porteDe(p.chez||'boulangerie');if(p.chez)return porteDe(foyerDe(p.parle));if(p.parle||p.a)return lieuDe(p.parle||p.a);if((p.seme||p.arrose||p.cueille||p.bonjour)&&typeof potager12==='object')return potager12.ou(p);if(p.cuisine&&typeof fourneaux12==='object')return fourneaux12.ou(p);if(p.va)return {name:texte(p.but),x:p.va[0],z:p.va[1],reach:p.va[2]||1.6};if(p.trouve){const o=trouves.find(o=>o.id===id);return o&&{name:texte(p.but),x:o.x,z:o.z,reach:1}}const d=doors.find(d=>d.id===(p.peche?'peche':p.quintaine?'quintaine':''));return d?{name:d.name,x:d.x,z:d.z,reach:1.4}:p.ou?.()||null}
 const guider=C.guider=id=>{const o=ou(id),p=pas(id);if(!o){if(p)say(but(id),3);return false}if(roomNow&&(p.parle||p.a)){const n=personne(p.parle||p.a);if(n&&!n.absent&&inside(roomNow,n.x,n.z,.6)){say(n.name+' est ici',2);return true}}guideTo(o);return true}
 // ---- Les petites scènes ---------------------------------------------------------------------------------------------
 // « > réponse | suite » sous une réplique ; entre deux étoiles, un geste. Fermée en route, elle se rejoue : rien n'est compté avant la fin.
 const lireScene=C.lireScene=src=>{const L=[];for(let l of texte(src).split('\n')){l=l.trim();if(!l)continue;if(l[0]==='>'){const i=l.indexOf('|');L.at(-1)?.r.push([l.slice(1,i<0?undefined:i).trim(),i<0?'':l.slice(i+1).trim()])}else L.push({t:l,r:[]})}return L}
 const conte=(qui,s,o,vue)=>{speak(qui||'',s,o);if(speech&&vue)Object.assign(speech,vue());if(dom){$('#talk').classList?.toggle?.('conteur9',!qui);gestes7($('#talkText'),s);for(const b of $('#talkRow')?.children||[])gestes7(b,b.textContent||'')}}
 C.scene=(n,src,fin,{qui='',vue=null,mot='Merci'}={})=>{const L=lireScene(src);let i=0;const parle=(s,o)=>n?dit7(n,dore7(s),o):conte(qui,dore7(s),o,vue),suite=()=>{const q=L[i++];if(!q){hush();fin?.();return}const der=i>=L.length;parle(q.t,q.r.length?q.r.map(([r,v],k)=>[dore7(r),()=>{C.dit=k;v?parle(v,[[der?mot:'Suite',suite]]):suite()}]):[[der?mot:'Suite',suite]])};suite()}
 // Celui que l'on attend. Une lettre passe avant ses bavardages ; ce qu'il manque, il le dit une fois.
 const attend=C.attend=id=>{if(dort())return null;for(const q of ouverts()){const p=pas(q);if((p.parle||p.a)===id&&(!p.chez||C.chezLui?.(personne(id))))return [q,p]}return null}
 {const avant=talk;talk=n=>{const q=attend(n.id);if(!q){avant(n);return}const [id,p]=q;n.hop=.5;n.wave=.7;if(n.cause)finit(n.cause)
  if(p.apporte){const k=tenu(p);if(!k){if(n.faim12===id){avant(n);return}n.faim12=id;dit7(n,texte(p.faim)||'…',[['J’y vais',()=>guider(id)],['Parler d’autre chose',()=>avant(n)]]);return}
   C.scene(n,p.dit,()=>{prendre(k);avancer(id)});return}
  const clore=assis=>{p.fin?.(assis===true);avancer(id)};if(!(p.table&&C.tablee?.(n,p.dit,clore)))C.scene(n,p.dit,()=>clore())}}
 // Un marchand attendu passe devant son échoppe.
 const boutiques12={garin:'forge',isaure:'heaumier',aubin:'registre',odile:'tailleur',basile:'menagerie'}
 {const avant=findAction;findAction=()=>{avant();if(!nearShop||pastime||dort())return;for(const id of ouverts()){const q=pas(id),k=q.parle||q.a;if(!k||boutiques12[k]!==nearShop.id)continue;const n=personne(k);if(n&&!n.absent&&n.close<4.2){nearShop=null;talkTo=n;return}}}}
 // ---- Les cadeaux ---------------------------------------------------------------------------------------------------------
 C.donner=(k,mot)=>{const G=dons12[k];if(!G||C.etat.d.includes(k))return false;C.etat.d.push(k);nid.stock[k]=(nid.stock[k]||0)+1;garder();nidSave();coinSound();cheer(.5);if(dom&&roam.active)later(()=>montrer(k,mot),380);return true}
 // Il trouve sa place tout seul quand on rentre ; on le déplace ensuite comme tout le reste.
 const installer=()=>{if(roomNow!==rooms.logis||pastime||sheet||!den){if(C.etat.p.length&&roomNow===rooms.logis)later(installer,900);return}const r=nidR,L=[];nidR=home;for(const k of C.etat.p.splice(0)){if(!(nid.stock[k]>0))continue;const o=nidTake(k);if(o)L.push(dons12[k].name)}nidR=r;garder();if(L.length){say((L.length>1?L.length+' cadeaux sont en place':L[0]+' est en place')+' chez toi',3.2);tone(659,988,.2,'triangle',.06)}}
 const montrer=(k,mot)=>{if(ouvert||!dom)return;const G=dons12[k];ecran('cadeau12',G.name);const boite=make('div','don12'),photo=nidPic(k);boite.append(make('small','','Pour toi'),photo,make('strong','',G.name),make('p','',mot||G.mot));vue.append(boite);actes([['Le mettre chez moi',()=>{if(!C.etat.p.includes(k))C.etat.p.push(k);garder();fermer();if(roomNow===rooms.logis)installer();else say('Il t’attend chez toi, en place',2.8)}],['Le garder pour plus tard',()=>{fermer();say('Dans « Aménager », au rayon « À toi »',3)}]]);tone(523,784,.16,'triangle',.08);tone(784,1174,.3,'triangle',.06)}

 C.montrerSouvenir=(id,titre)=>{if(ouvert||!dom||pastime)return;ecran('cadeau12',titre);const e=make('div','don12');e.append(make('small','','De la part de '+nomDe(id)),R.software?make('i','meuble'):still('souvenir12',id),make('strong','',titre),make('p','','Il a sa place sur l’étagère aux souvenirs, chez toi.'));vue.append(e);actes([['Le garder',fermer]])}

 // ==== La boîte, dehors =======================================================================================================
 // Son point d'action est du côté de la porte, et court : au bout du banc, juste à gauche, c'est « S'asseoir » qui répond.
 const phi=-.84,U=-.42,Z=-.60,pied=devant(phi,U,Z),pose9=devant(phi,U+.32,Z-.80),porte12={id:'boite12',facing:phi,reach:.76,x:pose9.x,z:pose9.z,get sol(){},set sol(v){},get name(){const p=miette();return p&&pret(pas(p))?'Donner une miette à Gustave':boite().length?'Ouvrir ta boîte aux lettres':'Ta boîte aux lettres'},open(){if(partie.courante==='visite'){say('On ne lit pas le courrier des autres',2.6);return}relever()}}
 const miette=()=>ouverts().find(id=>pas(id).miette)
 doors.push(porte12);post(pied.x,pied.z,.2);C.porte=porte12;C.pied=pied
 const FAITE=1.465,mat={box:null}
 // Le meuble de Pernelle : un pilier, une petite maison à fronton, une fente de laiton, un toit de bardeaux. L'ensemble penche un peu, et c'est la rue.
 const chantier12=()=>{const M=new Mason(),r=dice(612),bleu=0x2b5674,blanc=0xf3e6c8,bois=0x7a5236,ferraille=0xd9a441
  M.at(pied.x,0,pied.z,phi,()=>{
   M.box(0,.04,0,.36,.12,.34,0xb7a688,2,{fade:.7,soft:.2});for(const [x,z,q] of [[-.17,-.13,.10],[.18,-.09,.085],[-.10,.16,.09],[.15,.15,.10]])futaie.touffe(M,x,.02,z,q,{graine:floor(x*90)+71,n:5,nf:x>0?3:0,fleurs:x>0?[0xffffff]:null,c:0x6f9f45})
   M.at(0,0,0,0,()=>{
    M.box(0,.54,0,.105,1.0,.105,bois,3,{fade:.72});for(const s of [-1,1])M.box(s*.092,.90,0,.05,.26,.07,bois,3,{rz:s*.72});M.box(0,1.01,0,.50,.045,.40,bois,3)
    M.box(0,1.165,.0,.42,.27,.33,bleu,11,{fade:.86});for(const s of [-1,1])for(const f of [-1,1])M.box(s*.205,1.165,f*.162,.036,.28,.036,blanc,3)
    for(const f of [-1,1]){const A=[-.21,1.295],B=[.21,1.295],D=[0,1.435],z=f*.158;craft.face?craft.face(M,[[A[0],A[1],z],[B[0],B[1],z],[D[0],D[1],z]],[0,0,f],bleu,11):M.sheet([[A[0],A[1],z],[B[0],B[1],z],[D[0],D[1],z]],bleu,11)}
    // Le toit : deux pans de bardeaux, un faîtage où l'on se pose.
    for(const s of [-1,1])for(let j=0;j<4;j++)for(let i=0;i<4;i++)M.at(s*(.262-j*.066),1.287+j*.0425+.004*((i+j)%2),-.158+i*.105+(j%2)*.012,0,()=>M.box(0,0,0,.088,.013,.101,mixColor(pick([0x9a4a3a,0xa8543f,0x8a4032],i*3+j*5+s),0x5a2a20,r(0,.2)),3,{soft:.3}),{rz:-s*.585})
    M.box(0,1.452,0,.052,.026,.44,0x6a3226,3,{soft:.4});for(const f of [-1,1])for(const s of [-1,1])M.box(s*.128,1.372,f*.222,.300,.030,.018,blanc,3,{rz:-s*.585})
    // La façade : la porte, la fente et son volet, une petite enveloppe peinte, un bouton.
    M.box(0,1.145,-.170,.315,.205,.014,mixColor(bleu,0xffffff,.13),11);for(const [x,y,w,h] of [[0,1.252,.33,.018],[0,1.038,.33,.018],[-.158,1.145,.018,.23],[.158,1.145,.018,.23]])M.box(x,y,-.176,w,h,.014,blanc,3)
    M.box(0,1.222,-.180,.205,.034,.010,ferraille,0);M.box(0,1.222,-.186,.165,.013,.006,0x140c0a,0);M.box(.0,1.120,-.180,.128,.084,.006,0xfaf0d6,0);for(const s of [-1,1])M.box(s*.031,1.140,-.1845,.074,.006,.003,0xb09870,0,{rz:-s*.56});M.ball(0,1.122,-.186,.015,.015,.007,0xb3231c,0,9);M.ball(-.128,1.140,-.186,.012,.012,.012,ferraille,0,8)
    for(const y of [1.215,1.075])M.box(.155,y,-.184,.030,.034,.008,0x34313f,0)
    // Le support du drapeau, et dessous la tablette aux paquets.
    M.box(-.268,1.10,-.02,.115,.026,.030,0x34313f,0);M.box(-.216,1.10,-.02,.014,.085,.060,0x34313f,0);M.box(0,.60,-.115,.26,.020,.17,bois,3);for(const s of [-1,1])M.box(s*.10,.555,-.085,.022,.085,.10,bois,3,{rx:.5})
   },{rz:.040,rx:-.012})})
  const m=M.build(town);m.userData.boite12=true;return m}
 let drapeau=null,leve=0,leveBut=0,bati=false,fac=null
 const quartier0=quarter;quarter='ouest';works.push(()=>{if(bati)return;bati=true;mat.box=chantier12()
  // Le drapeau : une tige, une flamme rouge à deux pointes, un disque d'or. Il pivote sur le flanc de la boîte.
  const M=new Mason();M.cyl(0,.19,0,.012,.011,.40,0x5a3a26,3,6);M.ball(0,.402,0,.019,.019,.019,brass,0,8);M.ball(0,0,0,.022,.022,.026,0x34313f,0,8);M.sheet([[-.010,.388,-.004],[-.010,.232,-.004],[-.130,.238,-.010,.004],[-.205,.226,-.004,.008],[-.158,.310,-.010,.006],[-.222,.392,-.004,.009],[-.110,.380,-.010,.004]],0xd12f24,9);M.lathe(-.070,.310,-.010,[[.034,0],[.030,.004],[0,.005]],0xf0c04a,0,12,{rx:-PI/2});M.lathe(-.070,.310,-.002,[[.034,0],[.030,.004],[0,.005]],0xf0c04a,0,12,{rx:PI/2})
  const p=pied,g=group(town,p.x,0,p.z);g.rotation.y=phi;const k=group(g,0,0,0);k.rotation.z=.040;drapeau=group(k,-.322,1.10,-.02);M.build(drapeau);g.userData.q='ouest'});quarter=quartier0
 // ---- Gustave ------------------------------------------------------------------------------------------------------------------
 // Le même oiseau que ceux de la place (pigeons.js), un peu plus gros, avec une casquette, une sacoche et le pli au bec. Il se tient sur le faîte tant que quelque chose attend.
 const E12=1.26,perche=(()=>{const c=cos(phi),s=sin(phi),o=[-.056,FAITE,.03];return [pied.x+o[0]*c+o[2]*s,o[1],pied.z-o[0]*s+o[2]*c]})()
 const naitre=()=>{if(fac||!nuee||!builtTown)return fac;const n=nuee.geometry,g=new T.BufferGeometry();for(const k of ['position','normal','pl','replie','aile'])g.setAttribute(k,n.attributes[k]);g.setIndex(n.index);const brosse=k=>{const b=new T.InstancedBufferAttribute(new Float32Array(4),4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b);return b},A=brosse('vol'),B=brosse('geste9'),D=brosse('pas9'),m=new T.InstancedMesh(g,nuee.material,1);D.setXYZW(0,0,.4,0,0);m.frustumCulled=false;town.add(m) // sans quartier : la ville cache d'elle-même ce qui en a un
  const corps=new T.Group(),tete=new T.Group();corps.matrixAutoUpdate=tete.matrixAutoUpdate=false;town.add(corps);corps.add(tete)
  // La courroie suit la peau, de l'épaule droite au flanc gauche, en travers de la poitrine ; ailes fermées, elle passe par-dessus l'aile. La gibecière repose là où elle descend.
  const cuir=0x7a4524,sangles=[1,0].map(pliees=>{const S=new Mason(),n=46,peau=plumage.peau,croix=(A,B)=>[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]],moins=(A,B)=>A.map((v,k)=>v-B[k]),unit=A=>{const l=hypot(...A)||1;return A.map(v=>v/l)},lis=(a,b,x)=>ease(clamp((x-a)/(b-a)))
   const L=Array.from({length:n+1},(_,i)=>{const h=i*tau/n,u=.425+.125*sin(h)-.075*cos(h),p=peau(u,h),c=plumage.fil(u);let N=unit(croix(moins(peau(u+.012,h),p),moins(peau(u,h+.05),p)));if(N[0]*p[0]+N[1]*(p[1]-c[1])+N[2]*(p[2]-c[0])<0)N=N.map(v=>-v);const e=.0012+(pliees?.0118*lis(-.088,-.056,p[2])*lis(.174,.158,p[1])*lis(.066,.080,p[1])*lis(.018,.036,abs(p[0])):0);return {p:p.map((v,k)=>v+N[k]*e),N}})
   S.color(cuir);const q=S.n;L.forEach((o,i)=>{const t9=unit(moins(L[(i+1)%n].p,L[(i+n-1)%n].p)),b=unit(croix(o.N,t9));o.t=t9;o.b=b;for(const [x,y,nx,ny,k] of [[-.0054,-.0010,-1,.1,.70],[-.0046,.0026,-.45,1,.96],[0,.0030,0,1,1.16],[.0046,.0026,.45,1,.96],[.0054,-.0010,1,.1,.70]])S.vert(...o.p.map((v,j)=>v+b[j]*x+o.N[j]*y),...[0,1,2].map(j=>b[j]*nx+o.N[j]*ny),i*.02,x,0,0,0,k)});for(let i=0;i<n;i++)for(let j=0;j<4;j++){const a9=q+i*5+j,A=[a9,a9+1,a9+6,a9+5],P=k=>[S.P[k*3],S.P[k*3+1],S.P[k*3+2]],w=croix(moins(P(A[1]),P(A[0])),moins(P(A[3]),P(A[0])));w[0]*S.N[A[0]*3]+w[1]*S.N[A[0]*3+1]+w[2]*S.N[A[0]*3+2]>0?S.quad(...A):S.quad(A[3],A[2],A[1],A[0])}
   // Les points de couture, et la boucle de laiton au milieu de la poitrine.
   for(let i=0;i<n;i+=1)for(const f of [-1,1]){const o=L[i];S.ball(...o.p.map((v,j)=>v+o.b[j]*f*.0036+o.N[j]*.0029),.0009,.0008,.0009,0xe2bd86,0,4)}
   {const o=L[Math.round(n*.50)],c=(x,y)=>o.p.map((v,j)=>v+o.b[j]*x+o.t[j]*y+o.N[j]*.0042);S.strand([c(-.0080,-.0062),c(.0080,-.0062),c(.0080,.0062),c(-.0080,.0062),c(-.0080,-.0062)],()=>.0013,brass,0,5);S.strand([c(0,-.0064),c(0,.0058)],()=>.0011,brass,0,4)}
   // La gibecière : un ventre de cuir, un rabat, son bouton, deux plis qui dépassent.
   S.at(-.0838,.0790,.006,0,()=>{S.box(0,0,0,.027,.050,.074,cuir,0,{soft:.5});S.box(-.0150,.0085,0,.0048,.036,.079,0x99602f,0,{soft:.45});S.box(-.002,.0262,0,.030,.0046,.079,0x99602f,0,{soft:.45});S.lathe(-.0172,-.0065,0,[[0,0],[.0062,.0004],[.0056,.0022],[.0024,.0034],[0,.0036]],brass,0,10,{rz:PI/2});for(const f of [-1,1]){S.box(-.0158,-.004,f*.0245,.0052,.013,.0085,mixColor(cuir,0x140a04,.35),0,{soft:.3});for(let k=0;k<5;k++)S.ball(-.0176,.022-k*.0068,f*.0362,.0008,.0011,.0011,0xe2bd86,0,4)}S.box(.0015,.0330,.010,.0030,.022,.040,0xfaf0d6,0,{rx:.12});S.box(.0050,.0315,-.012,.0030,.020,.036,0xbfd4e8,0,{rx:-.16})},{rz:.42,ry:.06})
   return S.build(corps,{cast:false})})
  const K=new Mason();K.lathe(0,.2505,-.146,[[.0305,0],[.0345,.0055],[.0400,.0150],[.0370,.0215],[0,.0265]],0x24407e,0,14,{rx:-.10});K.lathe(0,.2500,-.146,[[.0318,0],[.0326,.0035],[.0318,.0070]],0xb52a2a,0,14,{rx:-.10});K.box(0,.2505,-.184,.050,.0040,.026,0x15161e,0,{soft:.5,rx:.20});K.ball(0,.2640,-.1845,.0060,.0060,.0030,brass,0,7);K.build(tete,{cast:false})
  // Le pli : pincé par un coin au bout du bec, il pend par sa diagonale et se balance.
  const pli=group(tete,0,.2170,-.1950),L=new Mason();L.at(0,.0055,0,0,()=>{L.box(.041,-.026,0,.088,.056,.0026,0xfaf0d6,0,{soft:.2});for(const f of [-1,1]){for(const s of [-1,1])L.box(.041+s*.0215,-.0150,f*.0017,.0515,.0014,.0010,0xb09870,0,{rz:-s*.50});L.lathe(.041,-.0270,f*.0012,[[0,0],[.0088,.0002],[.0094,.0014],[.0070,.0026],[.0052,.0022],[0,.0024]],0xb3231c,0,12,{rx:f*PI/2});L.box(.041,-.0525,f*.0016,.084,.0008,.0006,0xd8c8a4,0)}},{rz:-.86});L.build(pli,{cast:false});pli.rotation.order='YXZ';pli.rotation.set(.05,.62,0)
  return fac={m,A,B,corps,tete,pli,sangles,etat:'absent',x:0,y:0,z:0,h:0,p:null,u:0,T:1,f:0,ph:0,amp:0,diedre:0,incl:0,roul:0,cou:[0,0,0,0],oeil:0,guet:0,mime:'',mt:0,t:0}}
 C.facteur=()=>fac
 const versPlace=atan2(perche[0]-square.x,perche[2]-square.z) // il tourne le dos au mur : il regarde la fontaine
 const venir=(vite=false)=>{const q=naitre();if(!q||q.etat==='pose'||q.etat==='vole')return;if(vite){Object.assign(q,{etat:'pose',x:perche[0],y:perche[1],z:perche[2],h:versPlace,f:0,amp:0,t:0});q.pli.visible=false;return}
  const D9=(u,y,z)=>{const p=devant(phi,U+u,Z+z);return [p.x,y,p.z]};q.etat='vole';q.u=0;q.T=4.4;q.p=[D9(12,9.6,-10),D9(6.4,7.6,-6.4),D9(1.9,3.7,-3.4),perche];q.f=1;q.x=q.p[0][0];q.y=q.p[0][1];q.z=q.p[0][2];q.h=atan2(q.x-perche[0],q.z-perche[2]);q.pli.visible=true;foley(1500,2600,.22,.03)}
 const partir12=()=>{const q=fac;if(!q||q.etat!=='pose')return;q.etat='part';q.u=0;q.T=3.8;{const D9=(u,y,z)=>{const p=devant(phi,U+u,Z+z);return [p.x,y,p.z]};q.p=[[q.x,q.y,q.z],D9(1.8,3.9,-2.8),D9(6.6,8.2,-7),D9(13,12,-13)]}q.pli.visible=false;foley(1500,2600,.22,.04);foley(900,1700,.12,.03)}
 const roucoule=()=>{tone(330,294,.20,'sine',.035);later(()=>tone(349,277,.34,'sine',.03),210)}
 const m4=new T.Matrix4(),m5=new T.Matrix4(),mt=new T.Matrix4(),o12=new T.Object3D();o12.rotation.order='YXZ'
 const pivot=(M,rot,x,y,z)=>M.premultiply(mt.makeTranslation(-x,-y,-z)).premultiply(rot).premultiply(mt.makeTranslation(x,y,z))
 const voler=d=>{const q=fac;if(!q)return;const w14=toWorld(q.x,q.z),vu=q.etat!=='absent'&&!roomNow&&hypot(here.x-q.x,here.z-q.z)<62&&oeil14.voit(w14.x,q.y+.2,w14.z,.8);q.m.visible=q.corps.visible=vu;if(q.etat==='absent')return
  if(q.etat==='vole'||q.etat==='part'){
   q.u=min(1,q.u+d/q.T*(q.u>.84&&q.etat==='vole'?.62:1.05));const x=courbe(q.p,q.u,0),y=courbe(q.p,q.u,1),z=courbe(q.p,q.u,2),vx=x-q.x,vz=z-q.z,vy=(y-q.y)/max(d,.001),t0=angleDiff(atan2(-vx,-vz),q.h);if(hypot(vx,vz)>1e-4)q.h+=t0*min(1,d*7);q.x=x;q.y=y;q.z=z
   const monte=q.etat==='part'&&q.u<.45,freine=q.etat==='vole'&&q.u>.76,plane=!monte&&!freine&&sin(q.u*15)>-.1;q.f+=(1-q.f)*min(1,d*13);q.ph+=d*(monte?62:freine?52:plane?14:42);q.amp+=((monte?.95:freine?.8:plane?.07:.62)-q.amp)*min(1,d*9);q.diedre+=((plane?.2:.1)-q.diedre)*min(1,d*6);q.incl+=((monte?.5:freine?.6:-.06-.03*clamp(vy,-3,2))-q.incl)*min(1,d*7);q.roul+=(clamp(-t0*2.4,-.7,.7)*(freine?.2:1)-q.roul)*min(1,d*5)
   if(q.u>=1){if(q.etat==='part'){q.etat='absent';return}q.etat='pose';q.t=0;q.x=perche[0];q.y=perche[1];q.z=perche[2];later(()=>{if(q.etat==='pose'){q.pli.visible=false;roucoule();foley(320,180,.12,.10)}},650)}}
  else{q.t+=d;q.f+=(0-q.f)*min(1,d*6.5);q.amp+=(0-q.amp)*min(1,d*9);q.diedre*=1-min(1,d*8);q.incl+=(0-q.incl)*min(1,d*8);q.roul*=1-min(1,d*8);q.ph+=d*20*q.f;q.h+=angleDiff(versPlace,q.h)*min(1,d*4);q.mt+=d
   const L=hypot(here.x-q.x,here.z-q.z);if((q.guet-=d)<0){q.guet=.6+rand()*1.6;q.mime=L<3.2?'regarde':rand()<.16?'lisse':rand()<.2?'gonfle':'';q.mt=0;q.sens=rand()<.5?-1:1;q.oeil=(rand()-.5)*1.7}
   const vers=q.mime==='regarde'?clamp(angleDiff(atan2(q.x-here.x,q.z-here.z),q.h),-1.3,1.3):q.oeil,v=q.mime==='lisse'?[0,.85+.12*sin(q.mt*17),2.4*q.sens,0]:q.mime==='gonfle'?[0,.18+.12*sin(q.mt*7),0,1]:[0,q.mime==='regarde'&&L<1.7?.42:0,vers,0];for(let i=0;i<4;i++)q.cou[i]+=(v[i]-q.cou[i])*min(1,d*(i===1?18:i===3?6:10));if(boite().length===0&&!miette()&&q.t>2.2&&!ouvert&&!speech&&!arrivee)partir12()}
  if(!vu)return // hors de l'image, il vit sa vie sans plumes à ranger
  o12.position.set(q.x,q.y,q.z);o12.rotation.set(q.incl,q.h,q.roul);o12.scale.setScalar(E12);o12.updateMatrix();q.m.setMatrixAt(0,o12.matrix);q.m.instanceMatrix.needsUpdate=true;q.A.setXYZW(0,q.f,q.ph%tau,q.amp,q.diedre);q.B.setXYZW(0,...q.cou);q.A.needsUpdate=q.B.needsUpdate=true;q.corps.matrix.copy(o12.matrix);q.corps.matrixWorldNeedsUpdate=true;q.sangles[0].visible=q.f<.5;q.sangles[1].visible=q.f>=.5;if(q.pli.visible)q.pli.rotation.set((.30+.10*sin(t*15))*q.f+.05*sin(t*2.1),.62+.10*sin(t*9)*q.f,.10*sin(t*2.7)+.12*sin(t*13)*q.f)
  // La casquette et le pli suivent la tête : mêmes pivots que le cou (pigeonVertex).
  const G=q.cou,y=clamp(G[2],-1,1);m4.identity();pivot(m4,m5.makeRotationY(y),0,0,-.122);pivot(m4,m5.makeRotationX(-G[1]*.45),0,.196,-.118);pivot(m4,m5.makeRotationX(-G[1]*.55),0,.140,-.078);pivot(m4,m5.makeRotationY(G[2]-y),0,0,-.070);m4.premultiply(mt.makeTranslation(0,0,-G[0]));q.tete.matrix.copy(m4)}
 // ---- Ce que l'on porte : un paquet, un panier. Il pend droit de la main gauche. ------------------------------------------------------------
 const charges={
  lettre:M=>{M.box(0,-.07,0,.012,.15,.22,0xfaf0d6,0,{soft:.2});M.ball(.008,-.07,0,.006,.022,.022,0xb3231c,0,8)},
  ruban:M=>{M.box(0,-.135,0,.19,.13,.24,0xe9d3a4,0,{soft:.2});M.box(0,-.135,0,.197,.137,.034,0x2f8a4a,9);M.box(0,-.135,0,.034,.137,.247,0x2f8a4a,9);for(const s of [-1,1])M.ball(s*.036,-.054,0,.040,.020,.020,0x2f8a4a,9,8,{rz:s*.5});M.strand([[0,-.055,0],[0,-.01,0]],()=>.006,0x2f8a4a,9,4)},
  poisson:M=>craft.fish(M,0,-.20,0,0,.36,0x6f9fb8,{rz:PI/2}),
  tournesols:M=>{for(const [x,z,h,r] of [[-.05,.02,.5,.10],[.05,.0,-.4,-.12],[0,-.05,0,.02]])M.at(x,.02,z,h,()=>cueilli12.tournesol(M),{s:.92,rz:r})},
  oeufs:M=>{craft.basket(M,0,-.34,0,dice(4),(x,y,z)=>{for(let i=0;i<9;i++)M.ball(x+.09*sin(i*2.4)*(i?1:0),y-.02,z+.09*cos(i*2.4)*(i?1:0),.06,.03,.06,0xe0c070,9,6);for(let i=0;i<3;i++)M.ball(x+.055*sin(i*2.1),y+.035,z+.055*cos(i*2.1),.038,.048,.038,[0xfaf0e0,0xf0dcc0,0xfaf0e0][i],0,9)})}}
 C.charges=charges
 let main12=null;const vMain=V(),porter=()=>{const id=dort()?null:ouverts().find(id=>charges[pas(id).porte]),k=id&&pas(id).porte,vu=!!k&&!a.ride&&!a.armed&&!(pastime&&['repas','peche','quintaine','nid'].includes(pastime.kind))&&a.root.visible;if(!k){if(main12)main12.g.visible=false;return}
  if(main12?.k!==k){if(main12){world.remove(main12.g);main12.g.traverse(o=>o.geometry?.dispose())}const g=group(world),M=new Mason();charges[k](M);M.build(g);main12={k,g,b:0}}
  const g=main12.g;g.visible=vu;if(!vu)return;a.root.updateMatrixWorld(true);a.hands[0].hand.getWorldPosition(vMain);const v=hypot(a.x-a.prevX,a.z-a.prevZ);main12.b=mix(main12.b,min(.35,v*4),.08);g.position.copy(vMain);g.position.y-=.05;g.rotation.set(main12.b*sin(t*8),a.h,main12.b*.3*sin(t*4+1))}
 // ---- Ce que l'on cherche par terre ---------------------------------------------------------------------------------------------------------------
 const lieux12={oeuf:[[4.75,32.4],[-33.2,60.4],[33.4,71.6]]},trouves=[],formes12={oeuf(M,i){const al=dice(i+3);for(let k=0;k<34;k++){const h=k*2.4,r=al(.13,.21);M.strand([[r*sin(h),.02+al(0,.05),r*cos(h)],[r*1.05*sin(h+.5),.03+al(0,.05),r*1.05*cos(h+.5)],[r*sin(h+1),.02+al(0,.04),r*cos(h+1)]],()=>.007,pick([0xd9b76a,0xc9a04e,0xe6cc86],k),9,3)}M.lathe(0,.03,0,[[0,-.01],[.065,.01],[.098,.075],[.090,.14],[.055,.20],[0,.225]],0xfaf0e0,0,15,{rz:.16});for(let k=0;k<5;k++)M.ball(.09*sin(k*2.2),.10+.02*(k%3),.085*cos(k*2.2),.012,.014,.012,0xc9a884,0,5)}}
 C.lieux=lieux12;const semer=C.semer=()=>{for(const o of trouves)town.remove(o.g);trouves.length=0;if(dort()||!builtTown)return;for(const id of ouverts()){const p=pas(id),L=lieux12[p.trouve];if(!L)continue;L.forEach(([x,z],i)=>{if(C.etat.l[id].v?.includes(i))return;const g=group(town,x,ground(x,z),z),M=new Mason();formes12[p.trouve](M,i);M.build(g);ring(g,0,0,.42,.05,0xfff3d0,.05);trouves.push({id,i,x,z,g})})}}
 const ramasser=()=>{for(const o of [...trouves]){if(hypot(here.x-o.x,here.z-o.z)>1.1)continue;const l=C.etat.l[o.id],p=pas(o.id);town.remove(o.g);trouves.splice(trouves.indexOf(o),1);burst(a,a.h,'block');tone(1046,1568,.25,'triangle',.08);tone(1568,2093,.3,'sine',.05);a.cheerful=1.6;if(!l||!p)continue;(l.v??=[]).push(o.i);l.n=l.v.length;if(l.n>=p.n)avancer(o.id);else{garder();say(but(o.id),2.6)}return}}
 // Arriver quelque part : la scène commence toute seule. Fermée, elle attend que l'on s'éloigne et que l'on revienne.
 let parti=null;const arriver=()=>{for(const id of ouverts()){const p=pas(id);if(!p.va)continue;const [x,z,r=1.6]=p.va,L=hypot(here.x-x,here.z-z);if(parti===id){if(L>r+1.4)parti=null;continue}if(L>r)continue;if(a.ride)dismount(a);parti=id;goal=null;const w=toWorld(x,z);C.scene(null,p.dit,()=>{parti=null;avancer(id)},{qui:p.qui,vue:()=>({face:atan2(a.x-w.x,a.z-w.z)}),mot:p.mot||'Bien'});return}}
 // ---- Une image après l'autre -------------------------------------------------------------------------------------------------------------------------
 let attente=3.2,arrivee=0,promenade=0
 const vivre=d=>{
  const non=dort();leveBut=!non&&boite().length?1:0;if(drapeau){const v=leveBut-leve;if(abs(v)>.002){const avant=leve;leve=clamp(leve+clamp(v,-1.7*d,1.7*d));if(avant<.5&&leve>=.5&&!roomNow&&hypot(here.x-pied.x,here.z-pied.z)<14)foley(1500,2100,.10,.06)}drapeau.rotation.x=mix(1.62,.0,ease(leve))+.03*sin(t*2.3)*leve}
  porter();if(non){if(fac)fac.m.visible=fac.corps.visible=false;return}
  if(arrivee>0&&!roomNow&&!veiled&&(arrivee-=d)<=0){arrivee=0;const pres=hypot(here.x-pied.x,here.z-pied.z)<34;venir(!pres);dire12=false}
  if(dire12&&!roomNow&&!veiled&&!speech&&!sheet&&!ouvert){dire12=false;venir();const L=boite();say(L.length>1?L.length+' lettres t’attendent dans ta boîte':'Une lettre de '+(nomDe(P[L[0]]?.de)||'quelqu’un')+' t’attend dans ta boîte',3.6)}
  else if((boite().length||miette())&&(!fac||fac.etat==='absent')&&!arrivee&&!roomNow)venir(hypot(here.x-pied.x,here.z-pied.z)>34)
  voler(d);if(sheet||pastime||speech||veiled||ouvert||film12())return
  if(!roomNow){ramasser();if(speech)return;arriver();if(speech)return}
  if(C.etat.j!==jour7()){C.etat.j=jour7();elan()}if((promenade+=d)>150){promenade=0;elan()}
  if((attente-=d)<=0){attente=2.4;const id=C.etat.k>0?suivante():null;if(id)C.envoyer(id)}}
 const film12=()=>typeof recit==='object'&&recit.on&&!!recit.film?.()
 {const avant=townLife;townLife=d=>{avant(d);vivre(d)}}C.vivre=vivre

 // ==== L'écran =====================================================================================================================================
 let ouvert=null,vue=null,pied12=null,boutonHaut=null,visee=false
 const ecran=(genre,titre)=>{clearInput();hush();if(!visee&&typeof manette==='object'){visee=true;manette.plans.unshift(()=>ouvert&&!ouvert.hidden?ouvert:null)}
  if(!ouvert){ouvert=make('div','');ouvert.id='pli12';ouvert.setAttribute('role','dialog');ouvert.setAttribute('aria-modal','true');vue=make('div','vue12c');ouvert.addEventListener?.('wheel',e=>e.stopPropagation(),{passive:true});pied12=make('div','actes12');ouvert.append(vue,pied12);document.body.append(ouvert)}
  ouvert.className=genre;ouvert.hidden=false;ouvert.setAttribute('aria-label',titre);vue.replaceChildren();pied12.replaceChildren();document.body.classList.add('pli12c');pastime={kind:'lettre',label:'',step(){},key(k){if(k==='leave')quitter();else pied12.firstChild?.click?.()},end(){fermer()}};hudKey='';return vue}
 const fermer=C.fermer=()=>{if(!ouvert)return;ouvert.remove();ouvert=null;document.body.classList.remove('pli12c');if(pastime?.kind==='lettre')pastime=null;hudKey=''}
 let retour=null;const quitter=()=>{const f=retour;retour=null;fermer();if(f)f()}
 const actes=(L,mise=true)=>{pied12.replaceChildren(...L.map(([l,fn],i)=>button(l,fn,i?'':'gold')));if(mise)pied12.firstChild?.focus?.({preventScroll:true})}
 if(dom)document.addEventListener('keydown',e=>{if(!ouvert)return;if(e.code==='Escape'){e.preventDefault();e.stopImmediatePropagation();quitter()}else if(['ArrowDown','ArrowUp','PageDown','PageUp'].includes(e.code)&&vue.classList.contains('long12c')){e.preventDefault();e.stopImmediatePropagation();vue.scrollBy?.({top:(/Down/.test(e.code)?1:-1)*(e.code[0]==='P'?.8*vue.clientHeight:56),behavior:'smooth'})}else if(['Enter','Space'].includes(e.code)&&!ouvert.contains(document.activeElement)){e.preventDefault();e.stopImmediatePropagation();pied12.firstChild?.click?.()||vue.querySelector('.cire12c')?.click?.()}},true)
 C.ecran=ecran;C.actes=(...q)=>actes(...q);C.vue=()=>vue
 const rangCire=Object.keys(cires12),cire12=C.cire=(id,tag='i')=>{const i=max(0,rangCire.indexOf(rangCire.includes(id)?id:'personne')),e=make(tag,'cire12c');e.style.backgroundPosition=(i%7)/6*100+'% '+floor(i/7)/5*100+'%';return e}
 // Le trait de chacun : les mots un par un quand la main danse, sinon le paragraphe tel quel.
 const dansent={lison:[3.2,1.6],milo:[4.2,2.2],perrine:[2.0,1.2],garde2:[.8,1.8],pernelle:[.5,.5]}
 const ecrireLigne=(e,s,de)=>{const D=dansent[de];if(!D){e.append(s);return e}const r=dice(s.length*7+3);s.split(' ').forEach((m,i)=>{if(i)e.append(' ');const b=make('b','',m);b.style.cssText=`transform:rotate(${r(-D[0],D[0]).toFixed(1)}deg) translateY(${r(-D[1],D[1]).toFixed(1)}px)`;e.append(b)});return e}
 // Les espaces de la ponctuation ne se coupent pas : jamais un « ? » tout seul au début d'une ligne.
 const fr12=C.fr=s=>String(s).replace(/ ([:;!?»])/g,' $1').replace(/« /g,'« '),dore12=s=>fr12(dore7(s))
 const patte='<svg viewBox="0 0 26 22" aria-hidden="true"><path d="M13 21v-7M13 14 4 4M13 14V2M13 14l9-10"/></svg>'
 // La feuille : ce qu'il y a au-dessus, la lettre, la signature, le post-scriptum, le dessin, ce qui a coulé.
 const feuille=id=>{const o=P[id],f=make('article','feuille12 p-'+(o.papier||'parchemin')+' m-'+o.de+(o.regle?' regle':'')+(o.nuit?' nuit':'')+(o.mordue?' mordue':'')+(o.seul?' seul':'')),c=make('div','corps12c')
  for(const [k,x,y,s=1,r=0] of o.taches||[]){const e=make('i','tache12 t-'+k);e.style.cssText=`left:${x}%;top:${y}%;--s:${s};--r:${r}deg`;f.append(e)}
  if(o.haut)f.append(ecrireLigne(make('h2',''),dore12(texte(o.haut)),o.de))
  for(const p of texte(o.t).split('\n\n').map(p=>p.trim()).filter(Boolean)){if(p.startsWith('- ')){const u=make('ul','');for(const l of p.split('\n')){const [x,n='']=l.replace(/^- /,'').split('|'),li=make('li','');li.append(make('span','',dore12(x)),make('em','',fr12(n)));u.append(li)}c.append(u)}else c.append(ecrireLigne(make('p',''),dore12(p),o.de))}
  f.append(c);const b=make('footer',''),g=make('div','');const s=ecrireLigne(make('p','signe12'),dore12(texte(o.sig)),o.de);g.append(s);if(o.poule){const q=make('span','pattes12');q.innerHTML=patte+patte;q.append(make('em','','et la Générale'));g.append(q)}
  if(o.ps)g.append(ecrireLigne(make('p','ps12'),(o.ps[0]==='('?'':'P.-S. : ')+dore12(texte(o.ps)),o.de));b.append(g);if(o.dessin&&encres12[o.dessin]){const d=make('div','dessin12c');d.innerHTML=encre12(o.dessin);b.append(d)}f.append(b);if(o.marge)f.append(make('p','marge12',fr12(o.marge)))
  const w=make('div','sceau12c');w.append(cire12(o.de),cire12(o.de));f.append(w);return f}
 // Elle tient sur l'écran : le caractère descend d'un demi-point jusqu'à ce que tout entre. S'il devenait trop petit, il s'arrête là et la feuille se déroule.
 const ajuster=()=>{const f=vue?.querySelector('.feuille12');if(!f)return;vue.classList.remove('long12c');const H=vue.clientHeight,L=vue.clientWidth,bas=innerHeight<=520,mini=bas?15.5:14.5;let t9=bas?18.5:min(26,max(19,L/24));for(let i=0;i<34;i++){f.style.setProperty('--t',t9+'px');if(f.scrollHeight<=H+1&&f.offsetHeight<=H+1)break;if(t9<=mini){vue.classList.add('long12c');vue.scrollTop=0;break}t9=max(mini,t9-.5)}}
 C.ajuster=ajuster;if(dom&&typeof addEventListener==='function')addEventListener('resize',()=>{if(ouvert)ajuster()})
 const lire12=id=>{const o=P[id],l=C.etat.l[id];if(l.e===0){l.e=o.pas?2:o.rep?1:3;aimer(o.de,1);if(!o.pas&&!o.rep){elan()}garder();semer();afficher();signal('courrier',{id,lue:true})}
  ouvert.className='lettre12c lue12';vue.replaceChildren();const f=feuille(id);vue.append(f);foley(2600,1400,.16,.05)
  const L=[],rest=boite();if(o.rep&&l.r===undefined)o.rep.forEach(([r],i)=>L.push([r,()=>repondre(id,i)]));else if(l.e===2){L.push([ou(id)?'J’y vais':'C’est noté',()=>{retour=null;fermer();if(!guider(id))say(but(id),3.4)}])}
  if(rest.length&&C.duTas&&!(o.rep&&l.r===undefined))L.push(['Lettre suivante',()=>{const n=boite()[0];if(n)C.ouvrir(n);else quitter()}]);if(!L.length||l.e===2||o.rep&&l.r===undefined)L.push([l.e===3||l.e===1&&l.r!==undefined?'Ranger la lettre':'Plus tard',quitter]);else if(rest.length)L.push(['Fermer',quitter]);actes(L);ajuster()}
 const repondre=(id,i)=>{const o=P[id],l=C.etat.l[id];l.r=i;l.e=3;aimer(o.de,2);elan();garder();afficher();signal('courrier',{id,reponse:i});roucoule();const s=o.rep[i][1];quitter();if(s){say(s.replace(/\*/g,''),4.2);if(fac?.etat==='pose'&&!boite().length)later(partir12,500)}}
 // Le pli fermé : on brise le cachet, le rabat se lève, la feuille sort.
 C.ouvrir=(id,{relire=false,retour:apres=null}={})=>{if(!dom||!C.etat.l[id])return false;if(sheet){closeSheet()}const o=P[id];ecran('lettre12c','Lettre de '+(nomDe(o.de)||'la ville'));retour=apres;if(relire||C.lue(id)){lire12(id);return true}
  const e=make('div','enveloppe12 p-'+(o.papier||'parchemin')+' m-'+o.de),ad=make('p','adresse12'),de=make('p','expe12');ad.append('Pour ',make('b','',o.a||prenom7()),make('small','',o.a?'troisième stalle, aux Lices':'la porte bleue, sur la place'));de.append(nomDe(o.de));const s=make('button','sceau12c');s.type='button';s.setAttribute('aria-label','Briser le cachet de '+nomDe(o.de));s.append(cire12(o.de),cire12(o.de));const pan=make('i','pan12');pan.append(make('i','rabat12'));e.append(make('i','dos12c'),pan,ad,de,s);vue.append(e);let fait=false
  const briser=()=>{if(fait||!ouvert)return;fait=true;e.classList.add('brise12');foley(900,240,.09,.22);foley(2400,900,.12,.08);tone(180,120,.05,'triangle',.05);later(()=>{if(ouvert?.contains(e))foley(3000,1500,.22,.05)},260);later(()=>{if(ouvert?.contains(e))lire12(id)},globalThis.matchMedia?.('(prefers-reduced-motion:reduce)')?.matches?60:820)}
  s.onclick=e.onclick=briser;if(o.avant)vue.append(make('p','avant12',o.avant));actes([['Briser le cachet',briser],['Plus tard',quitter]]);foley(1800,1200,.14,.05);return true}
 // À la boîte : la miette de Gustave d'abord, puis les plis, un par un ; vide, elle montre tes lettres.
 const vueBoite=()=>{const p=toWorld(pied.x,pied.z),dx=p.x-a.x,dz=p.z-a.z,h=gateAngle+phi+PI-.62;return {face:atan2(-dx,-dz),shot:{yaw:h,zoom:3.5,pitch:.06,x:dx*.72,z:dz*.72,y:.02}}}
 const relever=C.relever=()=>{if(a.ride)dismount(a);const m=miette();if(m&&pret(pas(m))){const p=pas(m);venir(true);C.scene(null,p.dit,()=>{const k=tenu(p);if(k)prendre(k);avancer(m)},{qui:'Gustave',vue:vueBoite});return}
  const id=boite()[0];if(id){C.duTas=true;foley(520,300,.10,.12);tone(660,520,.06,'triangle',.05);if(dom)C.ouvrir(id);else{C.etat.l[id].e=P[id].pas?2:P[id].rep?1:3;garder();semer()}return}C.liste()}

 // ==== La liste, le bouton, le plan, le menu ================================================================================================================
 C.liste=()=>openSheet({id:'courrier',name:'Ton courrier',who:'Gustave, pigeon postal',tabs:['courrier'],say:'Rou.',facing:angleDiff(a.h,gateAngle)})
 const tache=(id,fin)=>{const o=P[id],b=button('',()=>{closeSheet();guider(id)},'task tache9 suite12c');b.append(cire12(o.de),make('strong','',(nomDe(o.de)||'La ville')+(o.titre?' · '+o.titre:'')),make('span','',but(id)),make('small','',ou(id)?'M’y conduire':'Quand tu voudras'));return b}
 panes.courrier=(body,cta)=>{C.duTas=false;body.className='pane courrier12';const B=boite(),O=ouverts(),L=lues(),h=[]
  if(B.length){const b=button('',()=>{closeSheet();guideTo(porte12)},'task attend12');b.append(make('strong','',B.length>1?B.length+' lettres t’attendent':'Une lettre t’attend'),make('span','','Dans la boîte, devant chez toi. Gustave la garde.'),make('small','','M’y conduire'));h.push(b)}
  if(O.length)h.push(make('h3','','On compte sur toi'),...O.map(id=>tache(id)));if(L.length){const g=make('div','plis12');for(const id of L){const o=P[id],b=button('',()=>C.ouvrir(id,{relire:true,retour:()=>C.liste()}),'pli9 p-'+(o.papier||'parchemin')+(C.finie(id)?'':' en12'));b.append(cire12(o.de),make('strong','',nomDe(o.de)||'La ville'),make('small','',o.rep&&C.reponse(id)===undefined?'attend ta réponse':dore7(texte(o.haut)).slice(0,34)));g.append(b)}h.push(make('h3','','Tes lettres · '+L.length),g)}
  if(!h.length)h.push(make('p','vide9','Rien encore. Gustave fait sa tournée : le drapeau rouge de ta boîte se lèvera.'));body.replaceChildren(...h);cta.hidden=true;$('#sheetNote').textContent=L.length?'Touche une lettre pour la relire.':''}
 let nb12=null;const afficher=C.afficher=()=>{if(!boutonHaut)return;const n=dort()?0:boite().length,v=n||ouverts().length||suite12.some(C.lue);boutonHaut.hidden=dort()||!v;nb12.textContent=n?String(n):'';nb12.hidden=!n;boutonHaut.classList.toggle('plein12',n>0);boutonHaut.setAttribute('aria-label',n?'Ton courrier : '+n+(n>1?' lettres t’attendent':' lettre t’attend'):'Ton courrier')}
 if(dom)el('#cityTools',o=>{const b=make('button','');b.id='courrierButton';b.type='button';b.innerHTML='<svg viewBox="0 0 32 32"><path d="M4 8h24v17H4zM4 9l12 9 12-9M4 25l9-9m6 0 9 9"/></svg>';nb12=make('i','nb12');b.append(nb12);b.onclick=()=>{if(sheet||pastime||speech||!roam.active)return;C.liste()};o.append(b);boutonHaut=b;afficher()})
 {const avant=panes.carte;panes.carte=(body,cta)=>{avant(body,cta);if(dort()||!dom)return;const O=ouverts(),n=boite().length;if(!O.length&&!n)return;const L=[make('h3','','Le courrier')];if(n){const b=button('',()=>{closeSheet();guideTo(porte12)},'task');b.append(make('strong','',n>1?n+' lettres t’attendent':'Une lettre t’attend'),make('span','','Dans ta boîte, devant chez toi'),make('small','','M’y conduire'));L.push(b)}L.push(...O.map(id=>tache(id)));body.firstChild?.after?.(...L)}}
 accueil.avis.push(()=>{if(dort())return null;const L=boite();if(!L.length)return null;const q=[...new Set(L.map(id=>nomDe(P[id].de)||'quelqu’un'))];return {petit:'Le courrier',grand:L.length>1?L.length+' lettres t’attendent':'Une lettre t’attend',texte:'De la part de '+(q.length>1?q.slice(0,-1).join(', ')+' et '+q.at(-1):q[0])+'.',bouton:'Aller la chercher',fn:()=>accueil.partir(()=>{const p=devant(phi,U+.5,Z-2.5);accueil.surPlace(p.x,p.z,phi+PI);arrivee=.9})}})
 // Le jeu a changé de partie, ou la ville vient d'être bâtie : tout se remet à sa place.
 const refaire=C.refaire=()=>{dire12=false;semer();afficher();if(fac&&fac.etat!=='absent'&&!boite().length)fac.etat='absent'}
 if(typeof depart==='object')depart.quand?.(()=>{if(typeof banc10==='object')banc10.suites.push(()=>{for(const k in dons12)if(!C.etat.d.includes(k)){C.etat.d.push(k);nid.stock[k]=(nid.stock[k]||0)+1}garder();nidSave()})})
}
//@@ amitie.js
'use strict'
// L'amitié. Une seule mesure pour toute la ville, celle des causeries (souvenirs7) : parler, rendre service, offrir quelque chose, dîner. Elle ne fait que monter.
// Trois cœurs : une invitation arrive par la boîte, et l'on dîne chez lui. Cinq cœurs : une vraie conversation, et son souvenir rejoint l'étagère de la maison.
// Le carnet d'adresses tient tout cela : le portrait, les cœurs, ce qu'il aime quand on l'a découvert, les souvenirs, ses lettres. Rien de tout cela ne sert en duel.
//   coeurs12(id)             0 à 5                       courrier12.carnet(id)     ouvre le carnet, à sa page
//   courrier12.offrir(n,k)   lui donner un mets          courrier12.etat.g[id]     {o:jour du dernier cadeau compté, n:cadeaux, t:goût trouvé, c:grande conversation, d:jour du dîner}
// Les textes sont dans liens.js, les souvenirs en volume dans souvenirs.js.
const paliers12=[3,8,15,24,36],liensDe12=['Une tête nouvelle','On se salue','On s’apprécie','De l’amitié','Presque de la famille','De la famille'],coeurs12=id=>{const p=souvenirs7.g[id]?.a||0;let k=0;for(const n of paliers12)if(p>=n)k++;return k}
{
 const C=courrier12,dom=typeof document.createElement==='function'&&!!document.body,G=id=>C.etat.g[id]??={o:0,n:0,t:0,u:0,c:0,d:0},nom=id=>personne(id)?.name||'',chezQui=id=>foyers[foyerDe(id)]?.nom||({taverne:'À la taverne',boulangerie:'À la boulangerie',apothicaire:'À la Sauge d’Argent'})[foyerDe(id)]||''
 C.coeurs=coeurs12;C.fiche=G
 // Un cœur de plus : on le dit, une fois. Les causeries annoncent déjà les quatre premiers quand ils viennent d'une réponse.
 C.palier=(id,k0)=>{const k=coeurs12(id);if(k>k0){later(()=>{if(!pastime)say(nom(id)+' · '+liensDe12[k].toLowerCase(),2.8);tone(523,784,.18,'triangle',.05)},900);signal('amitie',{id,k})}}
 const vus=new Map();listeners.push((name,e)=>{if(name!=='causerie'||C.dort())return;const id=e.n.id,k=coeurs12(id);if((vus.get(id)??k)<k&&k===5)later(()=>say(nom(id)+' · '+liensDe12[5].toLowerCase(),2.8),900);if(vus.get(id)!==k&&k>=1)signal('amitie',{id,k});vus.set(id,k)})
 // L'invitation et le souvenir d'avant passent par ici : une lettre pour l'une, une vraie conversation pour l'autre.
 {const avant=promesse7;promesse7=function(n,m,k){return C.dort()?avant(n,m,k):null}}
 // ---- Trois cœurs : l'invitation --------------------------------------------------------------------------------------
 const papier12={garin:'sac',jehanne:'sac',milo:'cahier',lison:'cahier',perrine:'sac',aubry:'sac',colas:'sac',thibaud:'sac',martin:'cahier',pernelle:'copeau',goulven:'marin',rozenn:'marin',yann:'marin',maelle:'marin',ondine:'sac',groslouis:'sac'},signe12={aldric:'Ton Aldric',milo:'Milo, chevalier en second',lison:'Lison, hauteur',aubin:'AUBIN, HÉRAUT',garde1:'Hermine, garde',garde2:'Eudes, éveillé',goulven:'G.',rozenn:'ROZENN',brune:'Dame Brune',anselme:'Anselme',groslouis:'GROS-LOUIS',maelle:'Maëlle, capitaine',isaure:'Isaure',sibylle:'Dame Sibylle',basile:'Basile'},ajout12={garin:'(Il l’a recommencé trois fois. Jehanne)',goulven:'(IL A ÉCRIT « SOUPE » TOUT SEUL ! R.)',aubry:'(Il s’est endormi. C’est OUI ! Perrine)',rozenn:'(Yann brode les serviettes. On n’ose plus s’essuyer.)',nine:'Mets quelque chose de propre. C’est pour Bertrande.',yann:'La serviette est à toi. Pardon si c’est trop.',pernelle:'Si tu arrives et que ça penche, c’est là.'}
 const ouDine=id=>{const F=foyers[foyerDe(id)];return F?F.nom.startsWith('Chez')?F.nom.replace('Chez','chez'):'dans '+F.nom[0].toLowerCase()+F.nom.slice(1):({taverne:'à la taverne',boulangerie:'à la boulangerie',apothicaire:'sous le crocodile'})[foyerDe(id)]||'en ville'}
 for(const id in liens12)pli12('inv_'+id,{de:id,papier:papier12[id]||'parchemin',invitation:true,vite:true,titre:'invitation',haut:'Invitation',t:liens12[id].invite,sig:signe12[id]||'',ps:ajout12[id],dessin:'couverts',nuit:id==='ysee',si:()=>C.lue('bonjour')&&coeurs12(id)>=3,memo:'Un soir, tu as dîné '+ouDine(id)+'.',pas:[{parle:id,chez:true,table:true,but:()=>'Dîner avec '+nom(id)+' · '+chezQui(id),dit:liens12[id].table,fin:assis=>{G(id).d=jour7();if(!assis&&typeof repas9==='object')later(()=>{if(roomNow&&!pastime&&!speech&&!sheet&&vraiJeu)eat('soupe')},520)}}]})
 for(const id in liens12){const o=plis12['inv_'+id];if(!o.sig)o.sig=()=>nom(id)}
 // On frappe : ceux qui t'ont écrit sont rentrés. C'est eux qui invitent.
 C.chezLui=n=>!!n.jour?.dedans||!foyers[foyerDe(n.id)]&&roomNow?.k===foyerDe(n.id)
 const attendus=k=>C.dort()?[]:C.ouverts().map(C.pas).filter(p=>p.chez&&foyerDe(p.parle)===k).map(p=>personne(p.parle)).filter(Boolean)
 {const avant=frappe7;frappe7=function(k){for(const n of attendus(k))if(n.jour&&!n.jour.dedans){if(n.guet)veille7(n,false);if(n.cause)finit(n.cause);arrive7(n,k);n.jour.reste=120;n.jour.dort=false}avant(k)}}
 {const avant=installe7;installe7=function(k){for(const n of attendus(k))if(n.jour)n.jour.dort=false;avant(k)}} // il t'a invité : il ne s'est pas couché
 // ---- Offrir --------------------------------------------------------------------------------------------------------------
 // Un cadeau par jour compte pour l'amitié ; les suivants font plaisir, c'est tout. Ce qu'il préfère se découvre en essayant.
 C.offrables=()=>Object.keys(bag).filter(k=>bag[k]>0&&foods[k]).map(k=>({k,nom:foods[k].name,n:bag[k],prendre:()=>{bag[k]--;if(!bag[k])delete bag[k];saveBag()}}))
 C.aime=(id,k)=>liens12[id]?.aime===k||liens12[id]?.plat===k
 C.offrir=(n,q)=>{const L=liens12[n.id],g=G(n.id),fort=C.aime(n.id,q.k),premier=fort&&!(liens12[n.id].plat===q.k?g.u:g.t),compte=g.o!==jour7(),vert=C.motVert?.(n,q)||'';q.prendre();g.n=min(999,g.n+1);let s=fort?q.k===L.plat&&L.ohplat||L.oh:vert||L.merci
  if(fort){if(q.k===L.plat)g.u=1;else g.t=1}if(fort||vert){n.sourire=2.2;n.hop=.6}if(compte){g.o=jour7();C.garder();C.aimer(n.id,fort?premier?4:2:vert?2:1)}else{C.garder();if(!fort&&!vert)s=s+' Tu me gâtes.'}signal('cadeau',{id:n.id,k:q.k,aime:fort||!!vert});coinSound?.();return s}
 const proposer=n=>{const L=C.offrables().slice(0,5);dit7(n,'*Tu ouvres ta besace.*',[...L.map(q=>[q.nom+(q.n>1?' × '+q.n:''),()=>menu7(n,dore7(C.offrir(n,q)))]),['Rien, finalement',()=>menu7(n,'…')]])}
 {const avant=menu7;menu7=function(n,texte){avant(n,texte);if(C.dort()||!liens12[n.id]||!speech?.options?.length||!C.offrables().length)return;const o=[...speech.options];o.splice(-1,0,['J’ai quelque chose pour toi',()=>proposer(n)]);dit7(n,texte,o)}}
 // ---- Cinq cœurs : la grande conversation ----------------------------------------------------------------------------------------
 const moment12={garin:'Hm. *Il pousse un tabouret du pied.* Reste.',goulven:'… *Il se décale sur le banc. D’une place entière.*',groslouis:'*Il range ses pelotes. Toutes.* T’as cinq minutes ?',garde1:'J’ai réservé onze minutes. Pour toi. Elles commencent quand tu veux.',brune:'Tu tombes bien. J’allais parler à un poteau.',aubin:'*Tout bas.* Tu as un moment ? Un vrai ?',rozenn:'VIENS LÀ ! … *Elle baisse la voix.* Viens là.',milo:'Faut que je te parle. Entre chevaliers.',lison:'Moustique, laisse-nous. *Moustique reste.*',aubry:'Je suis réveillé. Il faut en profiter.',nine:'*Elle ne dit rien. Elle te fait signe d’approcher.*',tibere:'« Et ce jour-là, il parla sans livre. » Tu as un moment ?'}
 C.grande=(n,sinon)=>{const g=G(n.id),L=liens12[n.id];if(!L?.coeur||g.c||coeurs12(n.id)<5||t-(n.grand12??-99)<40)return false;n.grand12=t;if(n.cause)finit(n.cause);dit7(n,moment12[n.id]||'Tu as un moment ? Un vrai ?',[['J’ai tout mon temps',()=>C.scene(n,L.coeur,()=>souvenir(n),{mot:'…'})],['Une autre fois',()=>sinon()]]);return true}
 const souvenir=n=>{const id=n.id,g=G(id),m=memoire7(id),[titre,phrase]=cadeaux7[id]||['Un souvenir','Tiens. C’est pour toi.'];g.c=1;m.c|=2;garde7();C.garder();signal('amitie',{id,grande:true});dit7(n,phrase,[['Merci',()=>{hush();const neuve=!C.etat.d.includes('etagere_souvenirs');if(neuve)C.donner('etagere_souvenirs');a.cheerful=2;if(dom)later(()=>C.montrerSouvenir?.(id,titre,neuve),neuve?0:300)}]])}
 {const avant=talk;talk=n=>{if(!C.dort()&&!C.attend(n.id)&&!service7(n)&&C.grande(n,()=>avant(n)))return;avant(n)}}
 // ==== Le carnet d'adresses ============================================================================================================
 let page=null;const connus=()=>Object.keys(liens12).filter(id=>personne(id)&&((souvenirs7.g[id]?.n||0)>0||(souvenirs7.g[id]?.a||0)>0||C.lues().some(q=>plis12[q].de===id)))
 C.carnet=(id=null)=>{page=id&&liens12[id]?id:null;openSheet({id:'adresses',name:'Carnet d’adresses',who:'Tes amis',tabs:['adresses'],say:'Un cœur gagné ne se perd jamais.',facing:angleDiff(a.h,gateAngle)});if(sheet?.tab==='adresses')Object.assign(sheet,{zoom:2.35,pitch:.06})} // le chevalier en buste, à deux mètres
 const coeursVus=C.coeursVus=(k,cls='')=>{const e=make('span','coeurs12 '+cls);e.setAttribute('role','img');e.setAttribute('aria-label',k+' cœur'+(k>1?'s':'')+' sur 5');for(let i=0;i<5;i++)e.append(make('i',i<k?'':'vide12'));return e}
 // Ce que l'on se rappelle : le premier pli, les services, le dîner, les cadeaux, la grande conversation. Du plus ancien au plus récent.
 const quand=j=>{const d=jour7()-j;return !j||d<0?'':d<1?'aujourd’hui':d<2?'hier':'il y a '+d+' jours'}
 const memoires=id=>{const g=C.etat.g[id],L=C.lues().reverse().filter(q=>plis12[q].de===id&&C.finie(q)&&plis12[q].memo).map(q=>[C.texte(plis12[q].memo),C.etat.l[q].j,plis12[q].don&&C.etat.d.includes(plis12[q].don)?dons12[plis12[q].don].name:'']);if(g?.c&&cadeaux7[id])L.push(['Vous avez parlé longtemps.',0,cadeaux7[id][0]]);return L}
 C.memoires=memoires
 panes.adresses=(body,cta)=>{cta.hidden=true;body.className='pane adresses12';const L=connus().sort((p,q)=>coeurs12(q)-coeurs12(p)||(souvenirs7.g[q]?.a||0)-(souvenirs7.g[p]?.a||0))
  if(!page||!L.includes(page)){$('#sheetNote').textContent=L.length?L.length+' personne'+(L.length>1?'s':'')+' sur '+Object.keys(liens12).length+'. Parle, rends service, offre quelque chose : les cœurs viennent.':'Parle à quelqu’un : sa page s’ouvrira ici.';const g=make('div','gens12');for(const id of L){const n=personne(id),b=button('',()=>{page=id;renderSheet();$('#sheetBody').scrollTop=0},'ami12');b.append(photo7(id),make('strong','',n.name),coeursVus(coeurs12(id)));g.append(b)}body.replaceChildren(g);return}
  const id=page,n=personne(id),k=coeurs12(id),g=C.etat.g[id]||{},I=liens12[id],F=foyers[foyerDe(id)],tete=make('div','fiche12'),box=make('div','');box.append(make('strong','',n.name),make('small','',n.job+' · '+lieu7(n).toLowerCase()),coeursVus(k,'grand12'),make('em','',liensDe12[k]));tete.append(photo7(id),box)
  const gout=make('div','gout12');if(g.t)gout.append(R.software||typeof HTMLCanvasElement!=='function'?make('i','meuble'):still('mets',I.aime),make('p','',''));else gout.append(make('i','mystere12','?'),make('p','',''));gout.lastChild.append(make('strong','',g.t?foods[I.aime].name:'Ce qui lui ferait plaisir'),make('span','',g.t?'Son petit bonheur. Tu l’as trouvé.':I.indice));const plat=I.plat&&C.ligneGout?.(id)
  const row=make('div','places');row.append(button('Tout le carnet',()=>{page=null;renderSheet()}),button('M’y conduire',()=>{const o=C.lieuDe(id);closeSheet();if(o)guideTo(o)}));if(souvenirs7.g[id]?.h.length)row.append(button('Vos discussions',()=>{closeSheet();ouvreCarnet(id)}))
  const M=memoires(id),fil=make('div','memoires12');for(const [s,j,d] of M){const p=make('p','',s);if(d)p.append(make('b','',d));if(quand(j))p.append(make('small','',quand(j)));fil.append(p)}
  const P=C.lues().filter(q=>plis12[q].de===id),plis=make('div','plis12');for(const q of P){const o=plis12[q],b=button('',()=>{C.ouvrir(q,{relire:true,retour:()=>C.carnet(id)})},'pli9 p-'+(o.papier||'parchemin')+(C.finie(q)?'':' en12'));b.append(C.cire(id),make('small','',dore7(C.texte(o.haut)||'Sans titre').slice(0,30)));plis.append(b)}
  $('#sheetNote').textContent=k>=5?'De la famille. C’est écrit ici, et ça ne s’efface pas.':k===2?'Encore un peu, et une invitation arrivera par ta boîte.':'Prochain cœur : '+liensDe12[k+1].toLowerCase()+'.'
  body.replaceChildren(tete,row,make('h3','','Ce qui lui plaît'),gout,...(plat?[plat]:[]),...(M.length?[make('h3','','Vos souvenirs'),fil]:[]),...(P.length?[make('h3','','Ses lettres'),plis]:[]))}
 // Pendant une discussion, la ligne du haut montre les cinq cœurs et mène à sa page ; la liste du courrier et le plan aussi.
 {const avant=cadre7;cadre7=function(n){avant(n);if(!dom||typeof ligne7!=='object'||!ligne7||C.dort()||!liens12[n.id])return;const k=coeurs12(n.id);ligne7.firstChild.replaceChildren(coeursVus(k,'ligne12c'),liensDe12[k]);ligne7.lastChild.onclick=()=>{hush();C.carnet(n.id)}}}
 {const avant=panes.courrier;panes.courrier=(body,cta)=>{avant(body,cta);if(!dom)return;const L=connus(),b=button('',()=>{closeSheet();C.carnet()},'task carnet12');b.append(make('strong','','Carnet d’adresses'),make('span','',L.length?L.length+' visage'+(L.length>1?'s':'')+', et ce que tu sais d’eux':'Encore vide'),make('small','','L’ouvrir'));body.prepend(b)}}
}
//@@ tablee.js
'use strict'
// La tablée. À trois cœurs, on dîne chez lui pour de bon : un banc, une table, deux bols qui fument, une lanterne, la nuit bleue par la porte ouverte, et vos deux visages dans l'image.
// La place se cherche toute seule dans la salle où l'on est ; tout ce qui est posé pour le dîner repart avec lui. Rien n'est gardé ici : la lettre, les cœurs et le souvenir restent à courrier.js et amitie.js.
//   tablee13.diner(n,texte,fin,{plat})   n reçoit, texte est la scène (la notation de lettres.js), fin ce que le dîner laisse, plat la soupe que l'on vient de faire (commis.js). Rend faux s'il n'y a ni place ni image : on parle alors debout, comme avant.
//   tablee13.place(r,combien)     où poser la table dans la salle r : {x,z,cote,cam}
//   tablee13.on                   le dîner en cours : {n, gens, t, phase}
const tablee13={on:null}
{
 const D=tablee13,C=courrier12,SIEGE=.475,TABLE=.74,v1=V(),v2=V(),v3=V(),v4=V()
 // Repère du dîner : l'origine au milieu du banc, au sol ; chacun regarde vers -z, où sont la table, puis l'œil. La salle est vue tournée d'un demi-tour : le banc est dos au mur de la porte.
 const PLACE={toi:-.56,hote:.54,bout:1.40,table:-.70}
 // ---- Où poser la table ------------------------------------------------------------------------------------------------------------------
 // Au plus près du mur de la porte, un peu de côté pour que la porte reste dans l'image ; rien dessous, et l'œil au large.
 D.place=(r,combien=2)=>{
  const large=combien>2?1.72:1.18,S=solids.filter(s=>s.x>r.x0-1&&s.x<r.x1+1&&s.z>r.z0-1&&s.z<r.z1+1&&!folk.some(n=>n.jour?.solide===s)),pris=(x,z,m)=>S.some(s=>horsDe(s,{x,z},m)),libre=(X,Z)=>{let k=0;for(let i=0;i<=6;i++)for(let j=0;j<=5;j++)if(pris(X+mix(-large,large,i/6),Z+mix(-.30,1.12,j/5),.02))k++;return k}
  let best=null;for(let z=r.z0+.78;z<r.z0+2.5;z+=.12)for(let x=r.x0+large+.30;x<=r.x1-large-.30;x+=.12){
   const u=x-r.x;if(r.octo&&abs(u)+(r.z0+2.2-z)*.9>1.5)continue;const k=libre(x,z);if(k>1)continue
   const n=k*2.5+(z-r.z0-.78)*1.1+abs(abs(u)-1.35)*.85+(u>0?0:.02);if(!best||n<best.n)best={n,x,z,cote:abs(u)<.2?1:Math.sign(u)}}
  return best}
 // ---- Ce que l'on pose -----------------------------------------------------------------------------------------------------------------------
 // Le bol est celui des repas (mets.js), pour qu'il soit le même sur la table et dans la main. s : sa taille ; celui du chevalier est à l'échelle du chevalier.
 const bol=(M,s)=>M.at(0,.066*s,0,0,()=>{M.brillant=true;mets.F.bol(M);M.brillant=false;M.at(0,.044,0,0,()=>mets.F.liquide(M,.124,ton13()))},{s}),ton13=()=>D.plat?recettes12[D.plat].teinte:0xd8742a
 const pain=M=>{M.box(0,.012,0,.30,.024,.20,0xb98350,3);M.lathe(.165,.012,.0,[[.020,-.010],[.024,0],[.020,.010]],0xa8703f,3,10,{rx:PI/2});M.ball(-.01,.072,0,.108,.058,.082,0xb8722e,0,22,{shade:.35});for(let i=-1;i<=1;i++)M.strand([[-.062+i*.046,.116-.010*abs(i),-.052],[-.012+i*.046,.129-.012*abs(i),0],[.036+i*.046,.116-.010*abs(i),.052]],()=>.0062,0xf0d49a,0,5,{flat:.5});M.at(.115,.030,.055,.7,()=>{M.ball(0,.014,0,.048,.011,.040,0xf6e6c0,0,14);M.lathe(0,.013,0,[[.047,-.008],[.052,0],[.047,.008]],0xb8722e,0,18,{sz:.84})})}
 const pichet=(M,c)=>{M.brillant=true;M.lathe(0,0,0,[[.044,0],[.050,.006],[.068,.040],[.072,.078],[.056,.130],[.042,.160],[.047,.184],[.052,.190],[.046,.190],[.038,.166],[0,.160]],c,0,24);M.lathe(0,.082,0,[[.0725,-.012],[.0745,0],[.0725,.012]],0xf3e6cc,0,24);M.strand(courbe29([[.050,.166,0],[.098,.150,0],[.106,.098,0],[.066,.056,0]]),()=>.0085,c,0,7);M.sheet([[-.040,.188,-.022],[-.066,.200,0],[-.040,.188,.022]],c,0);M.brillant=false}
 // La lanterne : un socle, quatre montants, des vitres de corne, une flamme. C'est elle qui éclaire les visages.
 const lanterne=M=>{const l=0xd9962f;M.lathe(0,0,0,[[.064,0],[.068,.008],[.054,.018],[.050,.030]],l,0,16);for(let i=0;i<6;i++){const h=i*tau/6;M.strand([[.047*sin(h),.026,.047*cos(h)],[.050*sin(h),.100,.050*cos(h)],[.043*sin(h),.172,.043*cos(h)]],()=>.0040,l,0,5)}M.lathe(0,.168,0,[[.054,0],[.058,.008],[.034,.034],[.016,.046],[.018,.058],[0,.064]],l,0,16);M.strand(Array.from({length:11},(_,i)=>{const h=i*PI/10;return [.026*cos(h),.226+.030*sin(h),0]}),()=>.0034,l,0,5);M.cyl(0,.052,0,.017,.016,.050,0xfff0cf,0,12);M.lathe(0,.076,0,[[.004,0],[.0105,.012],[.0080,.028],[0,.052]],0xffc869,g9.lueur,10,{glow:-2.2});M.ball(0,.092,0,.0065,.013,.0065,0xfff3c8,g9.lueur,8,{glow:-3})}
 const mobilier=(M,o)=>{
  const {c,s,autres}=o,W=autres.length?1.02:.94,bois=0x9a6236,r=dice(o.graine)
  // Le banc : un madrier poli par les gens, deux pieds chantournés, une traverse.
  M.box(0,SIEGE-.030,.02,2.24,.058,.38,0xa9713f,g9.bois,{soft:.30});for(const f of [-1,1])M.at(f*.84,0,.02,0,()=>{M.box(0,.225,0,.070,.40,.26,0x8a5632,g9.bois,{taper:.16});M.box(0,.026,0,.085,.052,.36,0x7a4a2c,g9.bois,{soft:.3})});M.box(0,.17,.02,1.62,.050,.050,0x7a4a2c,g9.bois,{soft:.3})
  // La table : trois planches, une ceinture, deux tréteaux en X.
  const Z=PLACE.table;for(let i=-1;i<=1;i++)M.box(0,TABLE-.022,Z+i*.226,W*2,.044,.221,[0xb07a45,0xa9713f,0xb98350][i+1],g9.bois,{soft:.22});M.box(0,TABLE-.075,Z,W*1.76,.060,.46,0x7a4a2c,g9.bois);for(const f of [-1,1]){for(const q of [-1,1])M.box(f*W*.74,.345,Z,.060,.80,.066,0x7a4a2c,g9.bois,{rx:q*.62});M.lathe(f*W*.74,.345,Z,[[.020,-.050],[.024,-.044],[.024,.044],[.020,.050]],0x4a4652,g9.metal,8,{rz:PI/2})}
  // Le chemin de table aux couleurs de la maison retombe du côté de l'œil, avec sa frange.
  const L=.62,clair=mixColor(c,0xfff2d8,.72),devant=Z-.342,pli=(u,v)=>.010*sin(u*19+1)*v;M.nappe((u,v)=>{const x=(u-.5)*2*L;return v<.62?[x,TABLE+.0030+.0015*sin(x*9)*sin(v*17),mix(Z+.30,devant-.004,v/.62)]:[x+.012*sin(v*7+u*9)*(v-.62),TABLE+.003-.27*(v-.62)/.38,devant-.010-pli(u,(v-.62)/.38)-.004]},22,12,clair,g9.etoffe,{double:true})
  for(const [k,e] of [[.060,.012],[.092,.004]])M.nappe((u,v)=>{const x=(u-.5)*2*L,y=TABLE+.003-.27+k+(v-.5)*2*e;return [x+.004*sin(u*9),y,devant-.0135-pli(u,.8)-.004]},22,1,c,g9.etoffe,{double:true})
  for(let i=0;i<46;i++){const u=(i+.5)/46,x=(u-.5)*2*L;M.strand([[x,TABLE-.266,devant-.014-pli(u,1)],[x+r(-.004,.004),TABLE-.300,devant-.015-pli(u,1)]],()=>.0022,i%4?clair:c,g9.etoffe,3)}
  const pose=(x,z,ry,fn,k=1)=>M.at(x,TABLE+.0045,z,ry,()=>fn(M),{s:k});pose(-.17,Z-.05,.5,pain);pose(.20,Z-.13,-.6,m=>pichet(m,c));pose(.015,Z+.17,0,lanterne)
  // Un brin de quelque chose dans un gobelet : il a fait un effort.
  pose(.40,Z-.16,0,()=>{M.brillant=true;M.lathe(0,0,0,[[.024,0],[.030,.010],[.032,.058],[.028,.058],[.026,.014],[0,.012]],0x7fa6b8,0,14);M.brillant=false;for(let i=0;i<5;i++){const h=i*2.39996,x=.030*sin(h),z=.030*cos(h);M.strand([[x*.2,.03,z*.2],[x*.7,.10,z*.7],[x*1.5,.150+.012*(i%3),z*1.5]],()=>.0026,0x6f9a45,0,4);for(let k=0;k<6;k++){const a=k*tau/6;M.ball(x*1.5+.0115*sin(a),.153+.012*(i%3),z*1.5+.0115*cos(a),.0080,.0032,.0080,i%2?0xffffff:0xf6c244,0,6)}M.ball(x*1.5,.156+.012*(i%3),z*1.5,.0058,.0045,.0058,0xe0962a,0,7)}})
  // Une cuillère de bois près de chaque bol absent de la main, et deux tabourets pour la famille.
  for(const q of autres)M.at(q.lx,0,PLACE.table,0,()=>{M.lathe(0,SIEGE-.050,0,[[.150,0],[.178,.010],[.180,.036],[.168,.050],[0,.052]],0xa9713f,g9.bois,20);for(let i=0;i<3;i++){const h=i*tau/3+.4;M.strand([[.10*sin(h),SIEGE-.05,.10*cos(h)],[.165*sin(h),0,.165*cos(h)]],()=>.021,0x7a4a2c,g9.bois,7)}})}
 // La vapeur : une bande qui tourne vers l'œil, tissée de volutes qui montent et se défont. fumet(parent,x,y,z,large,haut,graine) ; sert aussi aux marmites.
 const fumet=D.fumet=(parent,x,y,z,w,h,graine=0,force=.62)=>{if(R.software||!layered)return null;const G=new T.PlaneGeometry(1,1,1,1);G.translate(0,.5,0);const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{uTime:airs.uTime,uT:{value:new T.Vector4(w,h,graine,force)}},
   vertexShader:'varying vec2 q;uniform vec4 uT;void main(){q=uv;vec3 c=(modelMatrix*vec4(0.,0.,0.,1.)).xyz,r=normalize(cross(vec3(0.,1.,0.),cameraPosition-c)+vec3(1e-5,0.,0.));gl_Position=projectionMatrix*viewMatrix*vec4(c+r*position.x*uT.x+vec3(0.,position.y*uT.y,0.),1.);}',
   fragmentShader:'varying vec2 q;uniform vec4 uT;uniform float uTime;float a9(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float b9(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(a9(i),a9(i+vec2(1.,0.)),f.x),mix(a9(i+vec2(0.,1.)),a9(i+vec2(1.,1.)),f.x),f.y);}void main(){float t=uTime+uT.z*7.,y=q.y,x=(q.x-.5)*2.;x+=(b9(vec2(y*2.3-t*.50,uT.z))-.5)*1.5*y;float l=mix(.34,.80,y),m=smoothstep(l,0.,abs(x)),f=b9(vec2(x*2.1+uT.z,y*2.6-t*.80))*.62+b9(vec2(x*5.2+uT.z*3.,y*5.6-t*1.45))*.38,a=m*smoothstep(.30,.74,f)*smoothstep(0.,.12,y)*smoothstep(1.,.28,y)*uT.w;if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(1.,.975,.94,1.)).rgb,a);}'});const o=new T.Mesh(G,m);o.position.set(x,y,z);o.frustumCulled=false;o.renderOrder=6;o.userData.scenery=true;parent.add(o);return o}
 // La cuillère : un manche, un creux. Origine au bout du creux, le manche monte vers +y.
 const cuillere=M=>{M.ball(0,.018,0,.0165,.024,.0070,0xb98350,g9.bois,12,{shade:.25});M.strand([[0,.036,0],[0,.100,.004],[0,.175,0]],u=>.0062-.0014*sin(u*PI),0xb98350,g9.bois,6);M.ball(0,.178,0,.0072,.0090,.0062,0xa8703f,g9.bois,7)}
 // La nuit, dans l'embrasure : un ciel qui s'éclaircit au ras des toits, des étoiles, la lune, trois fenêtres encore allumées.
 const nuit=(P,r)=>{const M=new Mason(),L=1.02,H=2.72,rangs=[[0,0x2b4f8e],[.30,0x3c69ad],[.46,0x2c5296],[.72,0x17336e],[1,0x0c1c48]],q=M.n;for(const [v,c] of rangs)for(const x of [-L,L]){M.color(c);M.vert(x,v*H,0,0,0,1,0,0,0)}for(let i=0;i<rangs.length-1;i++){const a=q+i*2;M.idx.push(a,a+1,a+2,a+1,a+3,a+2)}
  const plat=(X,z,c)=>{const o=M.n;M.color(c);for(const [x,y] of X)M.vert(x,y,z,0,0,1,0,0,0);for(let i=1;i<X.length-1;i++)M.idx.push(o,o+i,o+i+1)},rond=(x,y,z,R9,c,n=20)=>plat(Array.from({length:n},(_,i)=>[x+R9*cos(i*tau/n),y+R9*sin(i*tau/n)]),z,c),h=dice(r.graine||29)
  rond(.30,2.02,.004,.205,0x34609f,28);rond(.30,2.02,.006,.150,0x6f98cc,28);rond(.30,2.02,.008,.108,0xfdf3d2,28);rond(.262,2.05,.010,.018,0xe6dcb6,9);rond(.336,1.985,.010,.013,0xe6dcb6,8)
  for(let i=0;i<34;i++){const x=h(-L,L),y=h(1.12,2.68),s=h(.0045,.0125);if(hypot(x-.30,y-2.02)<.24)continue;plat([[x-s,y],[x,y-s*.42],[x+s,y],[x,y+s*.42]],.012,0xf4f1dc);plat([[x-s*.42,y],[x,y-s],[x+s*.42,y],[x,y+s]],.013,0xfffbe8)}
  for(const [z,c,T9] of [[.016,0x1b356c,[[-1.02,.98],[-.80,1.20],[-.52,.92],[-.40,.92],[-.40,1.34],[-.34,1.42],[-.28,1.34],[-.28,.90],[.02,1.12],[.34,.86],[.62,1.10],[1.02,.88]]],[.022,0x0f2047,[[-1.02,.66],[-.70,.92],[-.36,.62],[-.10,.62],[.18,.88],[.44,.64],[.44,.80],[.52,.80],[.52,.66],[.80,.84],[1.02,.70]]]]){const o=M.n;M.color(c);for(const [x,y] of T9){M.vert(x,0,z,0,0,1,0,0,0);M.vert(x,y,z,0,0,1,0,0,0)}for(let i=0;i<T9.length-1;i++){const a=o+i*2;M.idx.push(a,a+2,a+1,a+1,a+2,a+3)}}
  for(const [x,y] of [[-.62,.56],[.22,.60],[.86,.52]])plat([[x-.036,y-.05],[x+.036,y-.05],[x+.036,y+.04],[x,y+.07],[x-.036,y+.04]],.026,0xffc464)
  const m=new T.Mesh(M.geometry(),D.encre??=new T.MeshBasicMaterial({vertexColors:true,fog:false}));P.add(m);return m}
 // ---- Mettre la table, tout rendre ------------------------------------------------------------------------------------------------------------------------------------------------------------
 const regler=(r,feu=null)=>interieur.regler({...r,foyer:feu||(r.foyer&&typeof r.foyer==='object'?r.foyer:null)}),garde=['x','z','h','turn','haut','fixe','assis','siege','pieds','action','T0','fin','absent','voile','but','cible','phaseBut','glisse','cause','couche','wave','sourire','prises'],vers=(q,x,z)=>[q.x-x,q.z-z] // un demi-tour : x et z changent de signe
 const mettre=(n,texte,fin)=>{
  const r=roomNow,k=foyerDe(n.id),famille=(foyers[k]?.gens||[]).map(personne).filter(m=>m&&m!==n&&m.jour?.dedans).slice(0,1),P=D.place(r,2+famille.length)||(famille.length?D.place(r,2):null);if(!P)return false
  const s=P.cote,autres=(famille.length&&D.place(r,2+famille.length)?famille:[]).map(m=>({n:m,lx:-s*PLACE.bout})),toiX=PLACE.toi*-s,hoteX=PLACE.hote*-s
  const g=group(town,P.x,0,P.z);g.rotation.y=PI;g.userData.scenery=true;const gens=[{n,lx:hoteX,lz:.02,cap:-.20*Math.sign(hoteX),bol:[hoteX*.88,PLACE.table+.13]},...autres.map(q=>({...q,lz:PLACE.table,cap:PI/2*Math.sign(q.lx)*.86,bol:[q.lx*.60,PLACE.table]}))]
  const c=foyers[k]?.c??({taverne:0xa03c33,boulangerie:0xd98a2c,apothicaire:0x2f7f6a})[k]??0x2f6f8f,M=metier9();mobilier(M,{c,s,autres,graine:n.id.length*31+7});for(const q of gens)M.at(q.bol[0],TABLE+.0045,q.bol[1],q.lx,()=>bol(M,.80))
  M.build(g);const mien=group(g,toiX*.86,TABLE+.0045,PLACE.table+.13),B=metier9(),S9=metier9(),k9=a.body.getWorldScale(v1).x;B.at(0,.066,0,0,()=>{B.brillant=true;mets.F.bol(B)});B.build(mien);mien.scale.setScalar(k9);mien.soupe=group(mien,0,.066+.044,0);mets.F.liquide(S9,.124,ton13());S9.build(mien.soupe,{cast:false});for(const q of gens)fumet(g,q.bol[0],TABLE+.085,q.bol[1],.36,.58,q.lx*7,1);mien.fume=fumet(mien,0,.10,0,.36,.58,3,1)
  for(const q of gens){q.cuil=group(town);const K=metier9();cuillere(K);K.build(q.cuil,{cast:false})}
  // Ton heaume t'attend au bout du banc, tourné vers la table.
  let casque=null;if(a.outfit==='armure'&&a.head.children.length){const G9=group(g),inv=a.head.matrixWorld.clone().invert(),m1=new T.Matrix4();let bas=9;a.head.updateWorldMatrix(true,true);a.head.traverse(o=>{if(!o.isMesh||o===a.eyes||o.geometry===undefined)return;for(let q=o;q&&q!==a.head;q=q.parent)if(!q.visible)return;const m=new T.Mesh(o.geometry,o.material);m1.multiplyMatrices(inv,o.matrixWorld).decompose(m.position,m.quaternion,m.scale);m.castShadow=!R.software;m.userData.bare=true;G9.add(m)});const h=a.worn?.heaume?.m?.geometry;if(h){h.boundingBox||h.computeBoundingBox();bas=max(-.85,h.boundingBox.min.y)}else bas=-.45;G9.position.set(Math.sign(toiX)*1.52,-bas*.96,.10);G9.rotation.set(0,-Math.sign(toiX)*.55,Math.sign(toiX)*.10,'YXZ');G9.scale.setScalar(.96);casque=G9}
  const ciel9=group(town,r.x,0,r.z0-.44),vue=r.porte?.vue;nuit(ciel9,r);if(vue)vue.visible=false
  const avant={gens:gens.map(q=>({n:q.n,o:Object.fromEntries(garde.map(k=>[k,q.n[k]]))})),moi:{x:a.x,z:a.z,h:a.h,anneau:a.shadow.children[2]?.visible},yaw,pitch,mood,dusk:lens.dusk,night:lens.night,lights:r.lights,lampes:[a,b].map(p=>p.accents.lamp.color.getHex()),porte:r.porte?.but,calme:a.calm}
  mood='nuit';lens.dusk=.9;lens.night=1;regler(r,{x:P.x-r.x-.015,y:TABLE+.10,z:P.z-r.z+.53,nx:0,nz:1,force:.16});r.lights=[[P.x-r.x-s*.50,2.15,P.z-r.z+2.25,10.5],[P.x-r.x,1.02,P.z-r.z+.74,.62,true]];a.accents.lamp.color.setHex(0xffeed8);b.accents.lamp.color.setHex(0xffdcb4);if(r.porte){r.porte.but=1.45;r.porte.ang=1.45}
  for(const q of gens){finit7(q.n);Object.assign(q.n,{absent:false,voile:1,haut:0,fixe:true,assis:true,siege:SIEGE,pieds:0,but:null,cible:null,phaseBut:null,glisse:null,cause:null,vx:0,vz:0,reel:0,action:'mange13',couche:null,wave:0,prises:[true,true],T0:q.n.T-3*Math.random()});if(q.n.jour)Object.assign(q.n.jour,{pose9:null,va:null});q.n.P.assis=1}
  D.on={n,gens,P,s,g,ciel9,mien,vue,r,avant,texte,fin,t:0,u:0,phase:'parle',toi:{lx:toiX,lz:.02},casque,cam:null};asseoirTous(true);if(a.shadow.children[2])a.shadow.children[2].visible=false;a.mine9='sourire'
  pastime={kind:'diner',label:'',step:suivre,oeil:regarder,key(q){if(q==='leave'){finir(false);return}if(D.on?.phase==='mange')repas9.passer();else if(speech)$('#talkRow')?.firstChild?.click?.()},end(){rendre()}};a.pose=mains;hudKey='';document.body?.classList.add('diner13');return true}
 const finit7=n=>{if(n.cause&&typeof finit==='function')finit(n.cause);n.cause=null}
 const rendre=()=>{const o=D.on;if(!o)return;D.on=null;if(meal.k)endMeal(false);a.siege=0;if(a.pose===mains)a.pose=null;if(pastime?.kind==='diner')pastime=null;hudKey='';document.body?.classList.remove('diner13')
  for(const q of o.gens){q.cuil.traverse(m=>m.geometry?.dispose());town.remove(q.cuil)}for(const {n,o:v} of o.avant.gens){Object.assign(n,v,{couche:null,wave:0});n.P.assis=v.assis?1:0;if(n.jour?.dedans){n.jour.pose9=null;n.jour.va=null;n.jour.dort=false;if(v.couche){n.action='repos';const p=toTown(o.avant.moi.x,o.avant.moi.z);n.x=p.x+.7;n.z=p.z+.9;n.jour.p??=[n.x-o.r.x,n.z-o.r.z,n.h,'repos'];n.jour.rang??=0}n.fin=4;if(n.jour.solide){n.jour.solide.x=n.x;n.jour.solide.z=n.z}}}
  if(o.casque)for(const m of [...o.casque.children])o.casque.remove(m);for(const g of [o.g,o.ciel9]){town.remove(g);g.traverse(m=>m.geometry?.dispose())}if(o.vue)o.vue.visible=true
  o.r.lights=o.avant.lights;mood=o.avant.mood;lens.dusk=o.avant.dusk;lens.night=o.avant.night;regler(o.r);[a,b].forEach((p,i)=>p.accents.lamp.color.setHex(o.avant.lampes[i]));if(o.r.porte){o.r.porte.but=0}
  const w=o.avant.moi;a.mine9=null;if(a.shadow.children[2])a.shadow.children[2].visible=w.anneau;a.x=w.x;a.z=w.z;a.h=w.h;yaw=o.avant.yaw;pitch=o.avant.pitch;here=toTown(a.x,a.z);for(const l of a.legs){l.px=null;l.swing=null}a.cape?.reset?.();rangs.n=-1;repas9.volutes.vide()}
 // ---- Assis, chacun à sa place -----------------------------------------------------------------------------------------------------------------------------------------------------------------
 const asseoirTous=vite=>{const o=D.on,d=vite?9:1/60,[x,z]=vers(o.P,o.toi.lx,o.toi.lz),w=toWorld(x,z);a.x=a.prevX=w.x;a.z=a.prevZ=w.z;here={x,z};a.floor=ground(x,z);a.siege=1;a.v=0;const cap=gateAngle+PI-.32*Math.sign(o.toi.lx)*(o.phase==='mange'?.35:1);a.h=vite?cap:a.h+angleDiff(cap,a.h)*min(1,d*5)
  for(const q of o.gens){const [X,Z]=vers(o.P,q.lx,q.lz),n=q.n;n.x=X;n.z=Z;n.h=PI+q.cap;n.turn=n.h;n.assis=true;n.siege=SIEGE;n.reel=0;if(n.jour?.solide){n.jour.solide.x=X;n.jour.solide.z=Z}}if(vite){rangs.n=-1;a.cape?.reset?.();for(const l of a.legs){l.px=null;l.swing=null}}}
 // Les tiens : la gauche au bord de la table, la droite près du bol ; un geste de temps en temps.
 const mains=(A,B)=>{const o=D.on;if(!o)return;const k=.5+.5*sin(t*.9),r9=max(0,sin(t*.63))**6;A.lerp(v3.set(-.27,.170+.006*k,-.47),.96);B.lerp(v3.set(.25,.172+.10*r9,-.49-.05*r9),.96)}
 // Manger : la cuillère puise, monte, se vide ; on souffle dessus une fois sur trois. Les objets du métier restent rangés.
 const tour=T9=>{const u=cadence(T9,3.3),monte=ease(clamp((u-.14)/.20))*(1-ease(clamp((u-.52)/.18)));return {u,monte,plonge:sin(PI*clamp(u/.16))*(1-monte),plein:u>.10&&u<.46}}
 metiers.mange13=(Q,n,T9)=>{const {u,monte,plonge}=tour(T9),b=u>.40&&u<.50;fixes?.(Q,0);mainG(Q,-.15,.72,-.30);mainD(Q,mix(.13,.13,monte),mix(.86-.05*plonge,1.06,monte),mix(-.36,-.30,monte));coudes(Q,1,-.35,.35);Q.odx=.2;Q.trx=mix(-.24,-.02,monte);Q.urx=mix(-.10,-.03,monte);Q.bouche=b?.55:u>=.50&&u<.80?.10+.12*abs(sin(T9*9)):.05;Q.clin=max(Q.clin,b?.5:0);Q.sourcil=.25+.35*monte;Q.try=.16*sin(T9*.5+n.graine)*(1-monte);Q.tientG=Q.tientD=0}
 const suivreCuilleres=()=>{for(const q of D.on.gens){const n=q.n,parle=n.auJoueur>0,T9=n.T-(n.T0||0),{monte,plonge,plein}=tour(T9),P=n.P,[bx,bz]=vers(D.on.P,...q.bol),bouche=toTownPoint(n,0,1.205+P.py,-.285),bas=[bx,TABLE+.082-.020*plonge,bz],k=parle?0:monte,X=[0,1,2].map(i=>mix(bas[i],bouche[i],k));if(k>0&&k<1)X[1]+=.05*sin(PI*k)
   const M9=parle?[bx+.10*cos(n.h),TABLE+.16,bz-.10*sin(n.h)]:toTownPoint(n,P.mdx,P.mdy+P.py+.03,P.mdz);q.cuil.position.set(...X);v1.set(M9[0]-X[0],M9[1]-X[1],M9[2]-X[2]).normalize();q.cuil.quaternion.setFromUnitVectors(v2.set(0,1,0),v1)}}
 const suivre=d=>{const o=D.on;if(!o)return;if(roomNow!==o.r){rendre();return}o.t+=d;o.u+=d;o.d=d;for(const q of o.gens)if(o.phase!=='parle'||q.n!==o.n)q.n.auJoueur=0;asseoirTous(false);suivreCuilleres()
  if(o.phase==='mange'){meal.time+=d;if(repas9.suivre(d)){endMeal(true);a.mine9='sourire';a.pose=mains;o.phase='fin';o.u=0;for(const q of o.gens){q.n.action='rire';q.n.sourire=2}}}
  else if(o.phase==='fin'&&o.u>1.5&&!o.sort){o.sort=true;finir(true)}}
 const finir=bien=>{const o=D.on;if(!o)return;hush();veil(()=>{rendre();a.cheerful=3;if(bien){const f=()=>o.fin?.(true);if(typeof setTimeout==='function')later(f,500);else f()}})}
 // ---- L'œil : de trois quarts, du côté de la porte, à hauteur d'épaule. Pendant qu'on parle, les visages restent au-dessus du parchemin ; au téléphone couché, à sa gauche ; debout, l'œil recule. ----
 const regarder=()=>{const o=D.on;if(!o||sheet)return false;const A9=camera.aspect||1.4,q=clamp((1.30-A9)/.80),large=clamp((A9-1.70)/.40),bout=o.gens.length>1?.35:0;o.m=(o.m||0)+((o.phase==='parle'?0:1)-(o.m||0))*min(1,(o.d||.016)*1.7);const m=ease(o.m),z=mix(3.05,2.86,m)+bout+2.30*q,x=o.s*(1.05+.10*sin(o.t*.11))*(1-.35*q),y=1.50+.35*q
  const cx=o.toi.lx*.26+(o.gens.length>1?-o.s*.16:0)-.62*large*(1-m),cy=mix(mix(1.20,1.12,large)-.70*q,mix(.98,1.04,large)-.40*q,m),[X,Z]=vers(o.P,x,-z),[U,W9]=vers(o.P,cx,-.10),e=toWorld(X,Z),c=toWorld(U,W9);camera.position.set(e.x,y,e.z);camera.lookAt(c.x,cy,c.z);return true}
 // Il regarde celui qui parle, et la table entre deux.
 if(typeof figure==='object'&&figure.cible){const avant=figure.cible;figure.cible=p=>{const o=p===a&&D.on;if(!o||repas9.k)return avant(p);const q=o.gens[floor(t/7)%3===2&&o.gens[1]?1:0].n,w=toWorld(q.x,q.z);return sin(t*.5)>.86?[a.x-sin(a.h)*.8,.8,a.z-cos(a.h)*.8]:[w.x,1.30,w.z]}}
 {const v0=vieDuJour;vieDuJour=function(n,d){return D.on?.gens.some(q=>q.n===n)?true:v0(n,d)}}
 // ---- Le dîner : on passe à table, on parle, on mange, on se relève ----------------------------------------------------------------------------------------------------------------------------------------
 D.diner=(n,texte,fin,{plat=null}={})=>{if(R.software||!layered||!roomNow||roomNow.dehors||D.on||pastime||typeof repas9!=='object'||!D.place(roomNow,2))return false;hush();if(typeof clearInput==='function')clearInput();D.plat=plat
  veil(()=>{if(mettre(n,texte,fin))later(D.parler,720);else C.scene(n,texte,()=>fin(false))});return true}
 // Le rideau s'est rouvert : il parle. Quand il a fini, on mange, chacun son bol.
 D.parler=()=>{const o=D.on;if(!o||o.phase!=='parle'||speech)return;C.scene(o.n,o.texte,()=>{if(D.on!==o)return;o.phase='mange';o.u=0;const e=toWorld(...vers(o.P,o.s*1.02,-3)),y=atan2(e.x-a.x,e.z-a.z);const k9=D.plat?'plat_'+D.plat:'soupe';Object.assign(meal,{k:k9,time:0,bites:0,turn:a.h,oeil:angleDiff(y,a.h+PI)});a.mine9=null;repas9.servir(k9)
   repas9.attabler(o.mien.getWorldPosition(v4).add(v3.set(0,.066*o.mien.scale.y,0)),()=>{if(!D.on)return;o.mien.visible=true;o.mien.soupe.visible=false;if(o.mien.fume)o.mien.fume.visible=false}) // son bol part de la table et y revient, vide
   o.mien.visible=false;a.pose=dinePose;pastime.label='Passer';hudKey=''},{mot:'On mange'})}
 listeners.push(name=>{if((name==='round'||name==='town')&&D.on)rendre()})
 C.tablee=D.diner
}
//@@
