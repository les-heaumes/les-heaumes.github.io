// Les Heaumes : 18 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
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
   p.vide9=true;if(dist(p,q)<4.4)fight.remue?.('vide',p)||foley(1500-420*(voices[p.weapon]?.weight||.5),180,.26,.16);signal('vide',{p,q})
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
const sienne10=p=>!autre33(p)
function depenser(p,prix,use=energie.usure.effort){
 if(!energie.on||!sienne10(p)||!(prix>0))return
 p.tenue=max(0,p.tenue-prix);p.fond=max(energie.plancher,(p.fond??1)-prix*use);p.rest=max(p.rest||0,t+(p.tenue<.02?energie.barre.vide:energie.barre.repos))
}
const prixDe=(p,k,g=p.geste,c=p.charge||0)=>{
 if(k!=='hit')return (energie.prix[k]||0)*(k==='evade'&&p.corps?.perdu.size&&sansbras(p)?.5:1)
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
 if(name==='act'){const {p,k}=e,c=ardoise(p);if(k==='hit'&&c.pris)return;p.mou9=sienne10(p)?0:(p.fil33||wire).mou||0;c.pris=true;if(k==='hit')regler(p,prixDe(p,k,null));else if(energie.prix[k])regler(p,prixDe(p,k))}
 else if(name==='style'){
  const p=e.p,c=ardoise(p);if(!sienne10(p))p.mou9=(p.fil33||wire).mou||0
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
tells.push((o,p=a)=>{o.a=Math.round(100*(p.fond??1));o.b=Math.round(100*(p.mou9||0))})
hears.push((d,w)=>{w.mou=finite(d.b,100)&&d.b>=0?d.b/100:0;b.fond=finite(d.a,100)&&d.a>=0?d.a/100:1;if(d.c===w.c&&b.k==='hit')b.mou9=w.mou})
listeners.push((name,e)=>{
 if(name!=='tick'||!energie.on||!bot||wire||school||a.k==='fall'||msg>0||closing>0||roam?.active)return
 if(a.tenue<.06&&(met9.energie||0)<2){learn9('energie',(met9.energie||0)+1);say('À bout de souffle · recule et reprends haleine',2.2)}
 else if(b.tenue<.05&&a.tenue>.3&&b.hp>0&&b.k!=='fall'&&dist(a,b)<4&&(met9.abois||0)<2){learn9('abois',(met9.abois||0)+1);say('Il est à bout de souffle · c\u2019est le moment !',2)}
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
  if(c.t<c.ouvre){c.mot='Trop tôt';fight.remue?.('vide',q)||tone(190,120,.16,'triangle',.1);return false}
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
    if(!fight.remue?.(q===a?'gagne':'perdu',q)){clang();foley(1500,300,.24,.34);tone(q===a?392:294,q===a?988:196,.26,'triangle',.13)}hitStop=max(hitStop,.07);cheer(1);if(typeof jolt==='function'&&(q===a||p===a))jolt(w,1.1)
    signal('escape',{p:q,q:p,genre:c.genre})
   }
   say(q===a?c.genre==='ceinture'?'Esquivé ! Il s\u2019étale !':c.genre==='sol'?'Renversé !':'Dégagé ! Frappe !':c.genre==='ceinture'?'Il t\u2019échappe !':'Il se dégage !',1.1)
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
  if(!fight.remue?.('saisit',q)){foley(620,120,.24,.36);tone(170,70,.2,'triangle',.16)}hitStop=max(hitStop,.03);say(p===a?'Ceinturé !':'Il te ceinture !',.8);signal('grip',{p,q,ceinture:true})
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
    if(avant<c.ouvre&&c.t>=c.ouvre&&!c.essai){hitStop=max(hitStop,.045);{const fer=typeof poings26!=='object'||poings26.fer(p)||poings26.fer(q);if(!fight.remue?.(fer?'signal':'signalNu',p)){if(fer){tone(880,1320,.12,'triangle',.12);foley(3200,1500,.08,.14)}else{tone(330,494,.09,'triangle',.14);foley(900,420,.07,.16)}}}if(typeof jolt==='function')jolt(p.h,.55);globalThis.navigator?.vibrate?.(24)}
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
  const e=make('div');e.id='anneau9';e.setAttribute('aria-hidden','true');e.innerHTML='<svg viewBox="-100 -100 200 200"><circle class="but" r="60"/><g class="va"><circle r="60"/><path d="M0-72l7 9h-14zM0 72l7-9h-14zM-72 0l9 7v-14zM72 0l-9 7v-14z"/></g></svg><b></b><span>Bloque ou saisis quand l\u2019anneau s\u2019allume</span>'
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
  if(!octets){if(enRoute||essais>3)return;enRoute=true;essais++;fetch('e-poings.mp3?v=61',{priority:'low'}).then(r=>r.ok?r.arrayBuffer():null).then(o=>{octets=o},()=>{}).finally(()=>{enRoute=false});return}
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
 {const s0=fight.swish;fight.swish=p=>{if(P.on&&!acier(p)&&!bois(p)){fight.remue?.('manche',p)||foley(near9(1180,.1),near9(260),.13,.17);return true}return s0(p)}}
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
  if(!octets){if(enRoute||essais>3)return;enRoute=true;essais++;fetch('e-fers.mp3?v=61',{priority:'low'}).then(r=>r.ok?r.arrayBuffer():null).then(o=>{octets=o},()=>{}).finally(()=>{enRoute=false});return}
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
 {const air={sword:['vole',1,.74],sun:['vole',1.06,.76],spear:['file',1,.74],axe:['fauche',1,.84],hammer:['brasse',1,.98]},s0=fight.swish;fight.swish=p=>{const L=F.pret()&&deFer(p)&&air[p.weapon];if(!L)return s0(p);F.jouer(L[0],{...ici(p),gain:L[2]*(p.geste==='appuye'?1.25:1),vitesse:L[1]*(p.geste==='appuye'?.88:1)});return true}}
 {const c0=fight.clink;fight.clink=(force=1,kind='plaque')=>{if(kind==='membre'||!F.pret())return c0(force,kind);F.jouer(kind==='arme'?'arme':kind==='ecu'?'ecusol':'piece',{gain:.16+.42*force,plat:true})}}
 {const b0=fight.boom;fight.boom=c=>{if(!F.pret())return b0(c);F.jouer('boum',{gain:.80+.3*c,vitesse:1.06-.14*c});return true}}
 {const c0=clang;clang=()=>{if(P.fer(a)||P.fer(b)){if(F.jouer('croise',{gain:.8}))return}c0()}}
 listeners.push(name=>{if(name==='round'||name==='town'||name==='look')F.veiller()})
 {const n0=enableAudio;enableAudio=x=>{n0(x);F.veiller();if(typeof setTimeout==='function')setTimeout(F.veiller,2300)}}
 if(typeof depart==='object'&&depart.quand&&typeof setTimeout==='function')depart.quand(()=>setTimeout(F.veiller,5200))
}
//@@ remue.js
'use strict'
// De vraies prises de son, taillées et superposées par atelier/remue.py (e-remue.mp3 ; sources dans entrees-LICENSE.txt). Tant que la bande n'est pas là, les petits bruits calculés gardent la parole.
const remue29={on:true,voix:true,bande:null,clap:0,dernier:'',index:{rebond1:[0.03,0.48],rebond2:[0.56,0.48],rebond3:[1.09,0.48],rebond4:[1.62,0.48],rebond5:[2.15,0.48],mou1:[2.68,0.38],mou2:[3.11,0.38],mou3:[3.54,0.38],mou4:[3.97,0.38],arrache1:[4.4,0.44],arrache2:[4.89,0.44],arrache3:[5.38,0.44],arrache4:[5.87,0.44],jambe1:[6.36,0.28],jambe2:[6.69,0.28],jambe3:[7.02,0.28],jambe4:[7.35,0.28],charge1:[7.68,0.49],charge2:[8.22,0.49],charge3:[8.76,0.49],elan1:[9.3,0.44],elan2:[9.79,0.44],elan3:[10.28,0.44],esquive1:[10.77,0.36],esquive2:[11.18,0.36],esquive3:[11.59,0.36],esquive4:[12.0,0.36],esquive5:[12.41,0.36],racle1:[12.82,0.24],racle2:[13.11,0.24],racle3:[13.4,0.24],racle4:[13.69,0.24],racle5:[13.98,0.24],racle6:[14.27,0.24],gratte1:[14.56,0.22],gratte2:[14.83,0.22],gratte3:[15.1,0.22],gratte4:[15.37,0.22],pousse1:[15.64,0.34],pousse2:[16.03,0.34],pousse3:[16.42,0.34],pousse4:[16.81,0.34],pousse5:[17.2,0.34],pousse6:[17.59,0.34],manche1:[17.98,0.21],manche2:[18.24,0.21],manche3:[18.5,0.21],manche4:[18.76,0.21],releve1:[19.02,0.76],releve2:[19.83,0.76],releve3:[20.64,0.76],reprise1:[21.45,0.48],reprise2:[21.98,0.48],reprise3:[22.51,0.48],goutte1:[23.04,0.12],goutte2:[23.21,0.12],goutte3:[23.38,0.12],goutte4:[23.55,0.12],tinte1:[23.72,0.38],tinte2:[24.15,0.38],tinte3:[24.58,0.38],envol1:[25.01,1.9],envol2:[26.96,1.9],aie1:[28.91,0.58],hum1:[29.54,0.58],aie2:[30.17,0.58],hum2:[30.8,0.58],aie3:[31.43,0.58],hum3:[32.06,0.58],aie4:[32.69,0.58],hum4:[33.32,0.58],aie5:[33.95,0.58],hum5:[34.58,0.58],aie6:[35.21,0.58],hum6:[35.84,0.58],han1:[36.47,0.46],hen1:[36.98,0.46],han2:[37.49,0.46],hen2:[38.0,0.46],han3:[38.51,0.46],hen3:[39.02,0.46],han4:[39.53,0.46],hen4:[40.04,0.46],succion1:[40.55,0.46],succion2:[41.06,0.46],succion3:[41.57,0.46],bouchon1:[42.08,0.6],bouchon2:[42.73,0.6],cueille1:[43.38,0.4],cueille2:[43.83,0.4],feuille1:[44.28,0.36],feuille2:[44.69,0.36],feuille3:[45.1,0.36],fil1:[45.51,0.4],fil2:[45.96,0.4],fil3:[46.41,0.4],piqure1:[46.86,0.16],piqure2:[47.07,0.16],piqure3:[47.28,0.16],ciseaux1:[47.49,0.38]}}
{
 const F=remue29,P=poings26,alea=(x,y)=>x+(y-x)*Math.random(),familles={},ranger=()=>{for(const k in familles)delete familles[k];for(const n in F.index)(familles[n.replace(/\d+$/,'')]??=[]).push(n)}
 ranger();F.familles=familles
 let octets=null,enRoute=false,essais=0,decode=false
 F.veiller=()=>{
  if(F.bande||R.software||typeof fetch!=='function'||typeof location!=='object'||location.protocol==='file:')return
  if(!octets){if(enRoute||essais>3)return;enRoute=true;essais++;fetch('e-remue.mp3?v=61',{priority:'low'}).then(r=>r.ok?r.arrayBuffer():null).then(o=>{octets=o},()=>{}).finally(()=>{enRoute=false});return}
  if(decode||!sound||!audioOn()||typeof ouverture16==='object'&&ouverture16.calme&&!ouverture16.calme())return;decode=true
  new Promise((ok,non)=>{const p=sound.decodeAudioData(octets,ok,non);p?.catch?.(non)}).then(b=>{const x=b.getChannelData(0),k=min(x.length,Math.floor(b.sampleRate*.1));let haut=0,i=0;for(let q=0;q<k;q++)haut=max(haut,abs(x[q]));while(i<k&&abs(x[i])<haut*.35)i++;F.clap=i/b.sampleRate-.0005;F.bande=b;octets=null},()=>{octets=null}).finally(()=>{decode=false})}
 F.pret=()=>F.on&&!!F.bande&&!!rumeur.bande
 const vu={};F.jouer=(famille,o={})=>{const L=familles[famille];if(!L||!F.pret())return false;let k=Math.floor(Math.random()*L.length);if(L.length>1&&k===vu[famille])k=(k+1)%L.length;vu[famille]=k;F.dernier=famille;return rumeur.jouer(L[k],{gain:1,...o,vitesse:(o.vitesse||1)*alea(.94,1.07)})}
 const parle=new WeakMap();F.dire=(p,quoi,gain=.34,chance=1)=>{
  if(!F.voix||typeof fatal==='object'&&fatal.S||Math.random()>chance||t-(parle.get(p)??-9)<1.7||p.outfit==='mannequin')return false;parle.set(p,t)
  const sous=P.couvert(p,'tete');p.voix61??=alea(.90,1.12);return F.jouer(sous?{aie:'hum',han:'hen'}[quoi]:quoi,{x:p.x,z:p.z,gain:gain*(sous?.85:1),vitesse:p.voix61})}
 const lourd=p=>P.couvert(p,'torse')
 const gestes61={
  rebond:(p,o,n)=>F.jouer(lourd(p)?'rebond':'mou',{...o,gain:n>1?.42:.72,vitesse:n>1?1.14:1}),
  arrache:(p,o)=>{F.dire(p,'aie',.36,.7);return F.jouer('arrache',{...o,gain:.55,vitesse:lourd(p)?.94:1.12})},
  jambe:(p,o)=>F.jouer('jambe',{...o,gain:.85}),manche:(p,o)=>F.jouer('manche',{...o,gain:.85}),
  elan:(p,o)=>{F.dire(p,'han',.26,.5);return F.jouer('elan',{...o,gain:.95})},charge:(p,o)=>F.jouer('charge',{...o,gain:1.25,vitesse:lourd(p)?.95:1.1}),
  esquive:(p,o)=>F.jouer('esquive',{...o,gain:.85}),racle:(p,o)=>F.jouer('racle',{...o,gain:.46}),gratte:(p,o)=>F.jouer('gratte',{...o,gain:.46}),
  pousse:(p,o)=>F.jouer('pousse',{...o,gain:.62}),
  vide:(p,o)=>F.jouer('manche',{...o,gain:.42,vitesse:.80}),
  tinte:(p,o,n)=>F.jouer('tinte',{gain:n?.34:.22,vitesse:n?1.33:1,plat:true}),
  releve:(p,o)=>{F.dire(p,'han',.32,.8);return F.jouer('releve',{...o,gain:.55,vitesse:lourd(p)?1:1.1})},
  reprise:(p,o)=>F.jouer('reprise',{...o,gain:.60}),goutte:(p,o)=>F.jouer('goutte',{...o,gain:.42}),
  verrou:(p,o)=>{fers29.jouer('croise',{...o,gain:.9});return F.jouer('pousse',{...o,gain:.75})},
  gagne:(p,o)=>{fers29.jouer('juste',{...o,gain:.55,vitesse:1.12});F.dire(p,'han',.32,1);return F.jouer('charge',{...o,gain:.8})},
  perdu:(p,o)=>{fers29.jouer('cogne',{...o,gain:.7,vitesse:.86});return F.jouer('arrache',{...o,gain:.5})},
  pese:(p,o)=>{F.dire(p,'han',.30,.6);F.jouer('elan',{...o,gain:.7});return F.jouer(lourd(p)?'rebond':'mou',{...o,gain:.9,vitesse:.9})},
  libere:(p,o)=>{F.jouer('esquive',{...o,gain:.7});return F.jouer('arrache',{...o,gain:.5})},
  martele:(p,o,peau)=>peau?P.jouer('lourd',{...o,gain:.7}):fers29.jouer('cogne',{...o,gain:.8,vitesse:.9}),
  signal:(p,o)=>{F.jouer('tinte',{gain:.42,vitesse:1.5,plat:true});return F.jouer('reprise',{...o,gain:.4,vitesse:1.3})},signalNu:(p,o)=>P.jouer('gifle',{...o,gain:.45,vitesse:1.15}),
  repousse:(p,o)=>{lourd(p)?fers29.jouer('gantelet',{...o,gain:.75}):P.jouer('gifle',{...o,gain:.6});return F.jouer('pousse',{...o,gain:.55})},
  arme:(p,o)=>F.jouer('manche',{...o,gain:.5,vitesse:.9}),monte:(p,o)=>F.jouer(lourd(p)?'rebond':'mou',{...o,gain:.62,vitesse:.86}),appui:(p,o)=>F.jouer('esquive',{...o,gain:.5,vitesse:.86}),
  saisit:(p,o)=>{if(lourd(p))fers29.jouer('cogne',{...o,gain:.34,vitesse:1.2});return P.jouer('saisie',{...o,gain:.6})},
  eclat:(p,o)=>fers29.jouer('piece',{...o,gain:.16,vitesse:1.35}),lance:(p,o)=>F.jouer('manche',{...o,gain:.9,vitesse:.82}),
  tranche:(p,o)=>{F.jouer('goutte',{...o,gain:.6,vitesse:.8});return fers29.jouer('chair',{...o,gain:.7,vitesse:.84})},lache:(p,o,c)=>F.jouer('charge',{...o,gain:.45+.45*(c||0),vitesse:1.2}),muet:()=>true,
  succion:(p,o,n)=>F.jouer('succion',{...o,gain:.62+.14*(n||0),vitesse:1-.05*(n||0)}),bouchon:(p,o)=>F.jouer('bouchon',{...o,gain:1.15}),cueille:(p,o)=>F.jouer('cueille',{...o,gain:.85}),froisse:(p,o)=>F.jouer('feuille',{...o,gain:.55}),
  fil:(p,o)=>F.jouer('fil',{...o,gain:.55}),pique:(p,o)=>F.jouer('piqure',{...o,gain:.60}),ciseaux:(p,o)=>F.jouer('ciseaux',{...o,gain:.70})}
 F.gestes=gestes61
 fight.remue=(quoi,p,n)=>{if(!F.pret()||!p)return false;const g=gestes61[quoi];return !!g&&g(p,{x:p.x,z:p.z},n)}
 listeners.push((name,e)=>{
  if(name==='round'||name==='town'||name==='look'){F.veiller();return}
  if(name==='hit'&&F.pret()&&e.p?.hp>0&&e.q&&!roam?.active){const n=e.full||e.points||0;if(n>=8)F.dire(e.p,'aie',.22+.012*min(16,n),.5)}
  else if(name==='release'&&F.pret()&&e.p&&!roam?.active)F.dire(e.p,'han',.30,.6)})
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
 const A=allant,humain=p=>p===a||autre33(p),rangDe=p=>clamp((forceQui(p)-.35)/.8)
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
  if(roam?.active||autre33(p))return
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
 tells.push((o,p=a)=>{if(p.k==='hit'&&p.art)o.T9=A.ordre.indexOf(p.art)})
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
   Object.assign(b,{contre9:t+.95,geste8:{t:0,d:.5,genre:'prise',cote}});if(!fight.remue?.('perdu',a)){clang();tone(294,196,.26,'triangle',.13)}hitStop=max(hitStop,.05);if(typeof jolt==='function')jolt(w,1.1);say('Il se dégage !',1.1)
  }else if(tenait)say(etat===4?'Saisie repoussée':'Il t\u2019échappe !',.9)
 }
 const auPlusPres=(w,R)=>w.trace.reduce((m,q)=>min(m,hypot(q.x-R.x,q.z-R.z)),hypot(a.x-R.x,a.z-R.z))
 function honorer(w,R){
  const abri=closing>0||!a.hp||a.k==='fall'||a.air||evading(a)||t-(w.esquive??-9)<P.esquive||abs(a.floor-R.f)>.85,L=auPlusPres(w,R)
  if(R.s==='grip'){
   const dire4=e=>{w.reponse={id:R.i,e,t}}
   if(abri||a.k==='held'||a.k==='hold'||L>2.4+P.marge)return dire4(3)
   if(a.guarding&&t-a.guardTime<.3){fight.remue?.('repousse',a)||clang();burst(a,angle(b,a),'block');say('Saisie repoussée');return dire4(4)}
   prendre(b,a);w.tenu=t;w.lache=false;return dire4(1)
  }
  if(abri||w.frappe===R.c||w.c-R.c>1||a.k==='held'&&R.s!=='kick')return
  if(L>(R.s==='hit'?fight.reach(b):R.s==='kick'?2.21:1.96)+P.marge)return
  const h=angle(b,a),g=R.s==='hit'&&b.k==='hit'&&b.geste?gestes[b.geste]:null;if(b.k===R.s)b.done=true;w.frappe=R.c
  impact(a,h,R.s==='rush'?9.65:R.s==='kick'?9.47:weaponStats[b.weapon].force*(g?g.push:1),false,R.s)
 }
 tells.push((o,p=a)=>{if(p!==a)return;const w=wire,m=w?.mot,r=w?.reponse;if(m&&t-m.t<1.6)o.J=[m.i,m.s,m.c];if(r&&(a.k==='held'||t-r.t<1.6))o.P=[r.id,r.e]})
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
modes9.splice(1,0,{cle:'garde',nom:'Duel à la garde',phrase:'Bloque du côté d\u2019où vient le coup.',regles:'Un bord de l\u2019écu s\u2019allume autour de ton rival : glisse le pouce depuis Bloquer de ce côté-là, à gauche, à droite ou en haut. Sans glisser, tu arrêtes l\u2019estoc. Bon côté, il s\u2019ouvre. Mauvais côté, ta garde cède.',prime:'40 pièces, plus selon la force du rival',camps:[1,1],niveaux:tousNiveaux,image:'mode-garde.webp',progres:()=>gagnes9('garde')})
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
 const P=phrase,S=phrase9,loin=autre33,attaques=new Set(['hit','kick','rush','grip','throw','pickup','loot'])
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
   if(fendu){guardBreak(p,h);say(p===a?'Garde ouverte !':'Fendoir ! Sa garde s\u2019ouvre',.95)}
   else if(sous){const n=max(1,Math.round((fight.soak?.(p,q,kind,ou,plein)??plein)*P.sous.part));damage(p,n);signal('sous',{p,q,n});if(!p.hp)tumble(p,h,power);else say(p===a?'Sous ton écu !':'Sous l\u2019écu !',.8)}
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
 listeners.push((n,e)=>{const w=wire;if(n!=='tick'||!w?.dire9||closing||a.k||roomClock()<w.dire9)return;w.dire9=0;say(w.lois9<LOIS?nameOf(w.k)+' joue sur une page d\u2019avant : qu\u2019il ou elle la recharge':'Ta page date un peu : recharge-la après ce duel',4)})
 tells.push((o,p=a)=>{if(p.k!=='hit'&&p.k!=='kick')return;const s=S(p);if(s.act===p.act)o.Q9=[s.f,s.choc,s.garde,s.fd,s.lien,P.sens.indexOf(s.botte),s.sorte==='frappe'?min(9,s.n):0].map(x=>Math.round(x*100)/100)})
 function recevoir(){
  const s=debut(b),q=P.on&&wire?.q9;b.d/=s.fd;Object.assign(s,{f:1,choc:1,garde:1,fd:1,lien:0,botte:'',n:0,sorte:b.k==='kick'?'pied':b.geste&&!b.art?'dirigee':'frappe'});if(!q)return
  Object.assign(s,{f:clamp(q[0],.25,1.95),choc:clamp(q[1]),garde:clamp(q[2],.25,1),fd:clamp(q[3],.6,1.7),lien:clamp(q[4]|0,0,2),botte:P.sens[q[5]|0]||'',n:clamp(q[6]|0,0,9)});b.d*=s.fd
 }
 hears.push((d,w)=>{w.q9=Array.isArray(d.Q9)&&d.Q9.length===7&&d.Q9.every(x=>finite(x,9)&&x>=0)?d.Q9:null;if(d.c===w.c&&b.k===d.k&&(b.k==='hit'||b.k==='kick'))recevoir()})
 const dire=(k,mot,s=2.6)=>{if((met9[k]||0)>1||school)return;learn9(k,(met9[k]||0)+1);say(mot,s)}
 hints.unshift(['lien','Glisse d\u2019un côté, puis de l\u2019autre, puis en haut : ça s\u2019enchaîne',()=>P.on])
 listeners.push((name,e)=>{
  if(!P.on||roam?.active)return
  if(name==='lien'&&e.p===a){learn9('lien');fight.remue?.('tinte',a,e.botte)||tone(e.botte?660:520,e.botte?1320:780,.1,'triangle',e.botte?.1:.06)}
  else if(name==='art'&&e.p===a||name==='act'&&e.p===a&&e.k==='hit'){if(S(a).sorte==='frappe'&&(S(a).n===3||S(a).file===4))dire('matraque','La même frappe perd sa force : envoie l\u2019épée ailleurs')}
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
 {nom:'Le Roi d\u2019Autrefois',mot:'Son royaume est parti, pas son bras',arme:'axe',look:tenue9('ebene','crane','blanc','hermine','noir','obsidienne','croix'),manner:{ruse:'enfonce',speed:.96,calm:1.05,coeur:.85,gout:{appuye:1.5}}},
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
`,tresPres13=`if(abs(vScar.x-22.)<.5){float p13=length(fwidth(vRest)),z13=smoothstep(.0014,.0006,p13),y13=smoothstep(.0006,.00026,p13),k13=floor(vOrne.z+.25);if(gloss>.7&&k13<3.5){float l13=(grit(vec3(vRest.x*330.,vRest.y*330.,vRest.z*6.))-.5)*.62*z13+(grit(vec3(vRest.x*760.,vRest.y*760.,vRest.z*11.))-.5)*.38*y13;outgoingLight*=1.+l13*.30;}else if(k13>6.5&&k13<7.5){float g13=(grit(vRest*300.)-.5)*.6*z13+(grit(vRest*640.)-.5)*.4*y13;outgoingLight*=1.+g13*.62;}}
`
function matiereExpo11(){
 const m=suitMaterial(),avant=m.onBeforeCompile;m.customProgramCacheKey=()=>'expo11';m.envMap=a.cloak.envMap
 m.userData.lampes11={value:Array.from({length:6},()=>new T.Vector4(0,-90,0,0))};m.userData.cache13={value:new T.Vector2(0,0)}
 m.onBeforeCompile=S=>{
  avant(S);S.uniforms.lampes11=m.userData.lampes11;S.uniforms.cache13=m.userData.cache13;S.uniforms.heure13=gentle?{value:0}:airs.uTime
  S.vertexShader=S.vertexShader.replace('varying vec4 vDye;','attribute vec3 repos;attribute vec4 teinte11;attribute float motif11;uniform vec2 cache13;varying float vMotif;varying vec2 vNum13;varying vec3 vMonde11;varying vec4 vDye;').replace('vDye=palette[role];','vDye=teinte11;vMotif=motif11;vMonde11=(modelMatrix*vec4(position,1.)).xyz;vNum13=skinIndex.yz;').replace('vRest=position;','vRest=repos;').replace('#include <project_vertex>','if(skinIndex.y>.5&&(abs(skinIndex.y-cache13.x)<.5||abs(skinIndex.y-cache13.y)<.5))transformed=vec3(0.,-9.,0.); // décrochée : sa place reste vide (rateliers.js)\n#include <project_vertex>')
  S.fragmentShader=S.fragmentShader.replace('uniform float motif,shine;','uniform float shine,heure13;varying float vMotif;varying vec2 vNum13;varying vec3 vMonde11;uniform vec4 lampes11[6];\n#define motif vMotif\n'+eclat13).replace('#include <lights_phong_fragment>',`if(vNum13.y>.5){ // un modèle d'exercice : taillé dans une planche, fil et cernes, arêtes usées par les mains, un ton plus sourd que les vraies armes
    vec3 b13=vRest*vec3(1.,1.5,1.);float n13=grit(vec3(b13.xy*5.,b13.z*1.3)+3.),c13=fract(length(b13.xy+vec2(.31,.12))*17.+n13*2.6),v13=smoothstep(.0,.62,c13)*smoothstep(1.,.86,c13),f13=grit(vec3(b13.xy*150.,b13.z*5.)),u13=smoothstep(9.,34.,length(fwidth(normal))/max(length(fwidth(vRest)),1e-5));
    diffuseColor.rgb=mix(vec3(.098,.052,.024),vec3(.232,.142,.070),v13)*(.70+.52*f13)*(.62+.42*vTon);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.235,.135),u13*.62);gloss=.06+.10*u13;
    if(vNum13.x>140.){diffuseColor.rgb=mix(vec3(.235,.136,.063),vec3(.430,.280,.145),v13)*(.76+.38*f13)*(.34+.70*clamp(vTon,0.,1.1));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.56,.40,.23),u13*.42);} // une arme de bois : la même planche, en tilleul blond
    else if(vNum13.x>100.){ // un casque sculpté : du tilleul blond, des cernes serrés, et le creux du ciseau resté sombre
     float r14=fract(length(b13.xz+vec2(.23,.41))*39.+n13*2.2),v14=smoothstep(.0,.5,r14)*smoothstep(1.,.72,r14),c14=clamp(vTon,0.,1.15);diffuseColor.rgb=mix(vec3(.255,.150,.070),vec3(.430,.280,.145),.30+.70*v14)*(.82+.30*f13)*(.20+.80*c14*c14);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.56,.40,.23),u13*.30);gloss=.05;}}
   #include <lights_phong_fragment>`).replace('#include <opaque_fragment>',`
   {vec3 n11=inverseTransformDirection(normal,viewMatrix),o11=normalize(cameraPosition-vMonde11);${acier13}if(vNum13.x>.5&&vNum13.x<50.&&vNum13.y<.5&&gloss>.8){float e=fract(heure13*.082+vNum13.x*.381)*7.-1.2,g=(-vRest.z-e+vRest.x*.55)*12.;outgoingLight+=vec3(1.,.96,.88)*exp(-g*g)*.42*smoothstep(.8,1.,gloss)*vTon;} // de temps en temps, un éclat descend le long d'une lame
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
const noms31={rond:'Rond',droit:'Croisade',barbute:'Barbute',bec:'À bec',loup:'Loup',gladiateur:'À grille',viking:'À lunettes',croise:'Ajouré',noir:'Corbeau',samourai:'Kabuto',oni:'Démon',general:'Général',dragon:'Dragon',lion:'Lion',crane:'Vieux roi',lune:'Renard'}
const tenues31={acier:'Recrues',bronze:'Bronze',argent:'Argent',jade:'Marais',ebene:'Veille',rose:'Cuivre rose',or:'Vainqueurs',email:'Minuit',neige:'Ivoire',dragon:'Dragon',gladiateur:'Gladiateur',viking:'Nord',croise:'Croisé',noir:'Plates noires',samourai:'Levant',general:'Général'}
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
 ordre11().forEach((k,i)=>{const n=niche11(i);if(n.pan!==pan)return;const plein=purse.owned.heaume.includes(k),h=i<8?Y1-n.y-.02:etages11[1]-n.y-.06,w=pas11/2-.012,f=M.n,nu=6,nv=6;M.color(plein?0x2c4684:0x243866);for(let b=0;b<=nv;b++)for(let a=0;a<=nu;a++){const u=a/nu*2-1,v=b/nv;M.vert(n.x+u*w,n.y+v*h,-.0625,-u*.2,.1,-1,u*w,v*h,vl,0,0,(plein?.50:.58)+(plein?1.05:.60)*Math.exp(-(u*u*1.3+((v-.62)/.42)**2)))}for(let b=0;b<nv;b++)for(let a=0;a<nu;a++){const p=f+b*(nu+1)+a;M.tri(p,p+1,p+nu+2);M.tri(p,p+nu+2,p+nu+1)}lampe13(M,n.x,n.y+h-.085,-.395,.86,.30)})
 M.box(0,Y1+.020,-.265,W+.05,.050,.50,c2,b);M.box(0,Y1+.065,-.275,W+.12,.045,.56,mixColor(c2,0xffffff,.10),b);if(M.genreDe){M.color(or);M.ornement=orn9.feuilles;M.mesure(W/2,.022);facette9(M,[[W/2,Y1-.002,-.5175],[-W/2,Y1-.002,-.5175],[-W/2,Y1+.042,-.5175],[W/2,Y1+.042,-.5175]],[0,0,-1],[[-W/2,-.022],[W/2,-.022],[W/2,.022],[-W/2,.022]],mt);M.demi=0;M.ornement=0}
 for(let i=0;i<9;i++)M.box((i-4)*.268,Y1+.125,-.50,.15,.080,.07,c2,b);for(const x of [-1.13,-.565,0,.565,1.13])M.lathe(x,Y1+.085,-.33,[[.036,0],[.040,.03],[.018,.05],[.034,.10],[.020,.17],[.010,.20],[0,.26]],x?c2:or,x?b:mt,10)
 M.at(0,Y1+.13,-.545,0,()=>{M.lathe(0,0,0,[[.095,0],[.080,.018],[.040,.030],[0,.034]],or,mt,18,{rx:-PI/2});M.lathe(0,0,-.010,[[.070,0],[.060,.018],[0,.026]],pan?o.two:o.main,g9.email,18,{rx:-PI/2})})
}
function ruban11(M,P,z,e,c){const n=P.length,f=M.n;M.color(c);P.forEach(([x,y],i)=>{const [a,b]=P[(i+n-1)%n],[p,q]=P[(i+1)%n];let u=q-b,v=a-p;const L=hypot(u,v)||1;u/=L;v/=L;for(const s of [-1,1])M.vert(x+s*u*e,y+s*v*e,z,s*u*.5,s*v*.5,-1,i*.03,s*e,g9.metal)});for(let i=0;i<n;i++){const a=f+i*2,b=f+(i+1)%n*2;M.tri(a,b,b+1);M.tri(a,b+1,a+1)}}
const plaques11={L:[],i:0,toile:null,m:null,P:[],U:[],I:[]}
function plaque11(W,texte,w,h,o={}){
 const Q=plaques11,k=Q.i++;Q.L[k]=[texte,o];const c=k%4,l=floor(k/4),n=Q.P.length/3,v=V();for(const [a9,b,u,t9] of [[-1,-1,1,1],[1,-1,0,1],[1,1,0,0],[-1,1,1,0]]){v.set(a9*w/2,b*h/2,0).applyMatrix4(W);Q.P.push(v.x,v.y,v.z);Q.U.push((c+u)/4,1-(l+t9)/20)}Q.I.push(n,n+2,n+1,n,n+3,n+2)}
function enseigne31(M,x,y,z,w,h,texte,etat,rx=0){const c=cos(rx),n=sin(rx),o={rx};M.box(x,y,z,w,h,.012,[0x6a4a30,0xd29a42,0xffd76a][etat],g9.metal,{...o,soft:.12});M.box(x,y+n*.005,z-c*.005,w-.020,h-.020,.008,[0x21130b,0x2a150d,0x5a1420][etat],g9.mat,{...o,skip:'b'})
 plaque11(lieu11(x,y+n*.0096,z-c*.0096,0,1,rx),texte,w*.94,w*.235,{police:'Rocker',gros:52,encre:['#dcc096','#ffe6a8','#fff2c8'][etat],clair:'rgba(12,4,2,.85)'})}
function gravures11(parent){
 const Q=plaques11;if(!Q.P.length||R.software||typeof document.createElement!=='function')return null
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(Q.P,3));G.setAttribute('uv',new T.Float32BufferAttribute(Q.U,2));G.setIndex(Q.I);G.computeVertexNormals()
 if(!Q.toile){Q.toile=typeof vraieToile11==='function'?vraieToile11(1024,1280):document.createElement('canvas');Q.toile.width=1024;Q.toile.height=1280;const t9=new T.CanvasTexture(Q.toile);t9.colorSpace=T.SRGBColorSpace;t9.anisotropy=8;Q.m=new T.MeshLambertMaterial({map:t9,transparent:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,emissive:0xffffff,emissiveIntensity:.12,emissiveMap:t9})}
 const peindre=()=>{const k=Q.toile.getContext('2d');k.clearRect(0,0,1024,1280);k.textAlign='center';k.textBaseline='middle';Q.L.forEach(([s,o],i)=>{const X=(i%4)*256+128,Y=floor(i/4)*64+33;let q=o.gros||34;do{k.font=o.police?q+'px '+o.police+',Georgia,serif':'700 '+q+'px Almendra,Georgia,serif';q-=2}while(q>15&&k.measureText(s).width>236);k.fillStyle=o.clair||'rgba(255,238,190,.55)';k.fillText(s,X,Y+1.6);k.fillStyle=o.encre||'#3a1f0c';k.fillText(s,X,Y)});Q.m.map.needsUpdate=true}
 const F=document.fonts,L9=['700 30px Almendra','30px Rocker'].filter(p=>F?.check&&!F.check(p));if(!L9.length)peindre();else Promise.all(L9.map(p=>F.load(p))).catch(()=>{}).then(peindre)
 const m=new T.Mesh(G,Q.m);m.renderOrder=1;m.receiveShadow=true;parent.add(m);return m}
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
 if(!p.root.parent)world.add(p.root);p.root.visible=true;p.root.position.set(0,0,0);dress(p,{...starter,...look});p.armed=false;pose?.(p);for(const l of p.legs){l.px=null;l.swing=null}for(let i=0;i<26;i++){pose?.(p,i);animate(p,1/60)}p.cape.flush?.();if(layered&&!R.software&&typeof ajuster==='function'){const G=p.suit?.geometry,co=p.coupe||'';p.light=1;if(G?.attributes?.dye)ajustage.gabarit(G,co);ajuster(p,0);p.light=2}
 p.root.updateMatrixWorld(true);const n0=g.children.length;let vrai=null
 const u=p.cloak.userData,S=p.suit,c=wares.armure.items[look.armure]?.coupe||'',corps=n=>(c&&figurines.recettes.has(c)&&figurine('suit-'+c,n))||stock('suit',forgeSuit,n),L=[]
 if(!layered||R.software){const t9={pal:u.palette.map(v=>v.clone()),motif:u.motif.value};p.root.traverseVisible(m=>{if(!m.isMesh||!m.geometry.attributes.dye||sans.some(k=>p.worn[k]?.m===m))return;E.pose(m.geometry,new T.Matrix4().multiplyMatrices(W,m.matrixWorld),t9)})}
 else{const data=()=>({palette:u.palette.map(v=>v.clone()),motif:{value:u.motif.value},embleme:{value:new Float32Array(u.embleme.value)},...(u.plis?{plis:{value:u.plis.value.map(v=>v.clone())}}:{})}),D=data(),M1=matiereVraie11(D,.75,3.0,-2.1,5.2)
  p.root.traverseVisible(m=>{if(!m.isMesh||sans.some(k=>p.worn[k]?.m===m))return;const G=m.geometry
   if(m===S&&m.isSkinnedMesh){const o=new T.SkinnedMesh(corps(1),M1),os=S.skeleton.bones.map(b=>{const q=new T.Object3D();q.matrixAutoUpdate=false;q.matrixWorld.copy(b.matrixWorld);return q});o.bindMode='detached';o.bind(new T.Skeleton(os,S.skeleton.boneInverses.map(b=>b.clone())),new T.Matrix4());o.boundingSphere=new T.Sphere(V(0,.95,0),1.4);o.matrix.copy(W);g.add(o);L.push([o,corps]);return}
   const w=new T.Matrix4().multiplyMatrices(W,m.matrixWorld);if(G.attributes.dye){const h=m===p.worn.heaume?.m,q=m===p.worn.cimier?.m,e=m===p.worn.ecu?.m,f=h?n=>stock('heaume-'+look.heaume,()=>forgeHead(look.heaume),n):q?n=>formeCimier11(wares.cimier.items[look.cimier].kind,look.heaume,1e9,n):e?n=>formeEcu11(look.ecu,1e9,n):m===p.sheath?.children[0]?n=>stock(p.poignee9||'poignee',()=>poignee9(facon9(p,'sword')),n):()=>G,o=new T.Mesh(G);
    {const Q=V(.75,3.0,-2.1).applyMatrix4(new T.Matrix4().copy(m.matrixWorld).invert());o.material=matiereVraie11(D,Q.x,Q.y,Q.z,5.2)}
    o.matrix.copy(w);g.add(o);L.push([o,f])}
   else if(m.material.customProgramCacheKey?.()==='cape9'){const o=new T.Mesh(G.clone(),m.material);o.matrix.copy(w);o.matrixAutoUpdate=false;o.receiveShadow=true;o.frustumCulled=false;g.add(o)}})
  const nu=torsesNus[c]&&p.shorts?.children[0],peau9=nu&&chair('torse',1);if(peau9?.attributes?.position){const G=peau9.clone(),n=G.attributes.position.count,t9=G.attributes.color,d=new Float32Array(n*3);for(let i=0;i<n;i++){d[i*3]=hue.peau;d[i*3+1]=t9?t9.getX(i):1}G.setAttribute('dye',new T.BufferAttribute(d,3))
   const Q=V(.75,3.0,-2.1).applyMatrix4(new T.Matrix4().copy(nu.matrixWorld).invert()),o=new T.Mesh(G,matiereVraie11(D,Q.x,Q.y,Q.z,5.2));o.matrix.multiplyMatrices(W,nu.matrixWorld);g.add(o);L.push([o,()=>G])}
  const v=V(0,1.15,0).applyMatrix4(W);vrai=vraie11(g,v.x,v.y,v.z,5.4,9,L)}
 p.root.visible=false;for(const o of [p.root,p.shadow,p.accents.stars,p.accents.swipe])o?.parent?.remove(o)
 return {vrai,corps:g.children.slice(n0)}}
armurerie.garnir=r=>{const W=r.w/2,D=r.d/2,M=metier9(),nord=(r.fen||[]).filter(q=>q[2]>D-.8).map(q=>[q,q[7]]);if(nord.length){for(const [q,k] of nord)q[7]=abs(q[0])<.1?0:k*.22;r.jour11=()=>{for(const [q,k] of nord)q[7]=k}}
 M.at(r.x,0,r.z,0,()=>{for(const s of [-1,1])M.at(s*(W-.20),2.42,.30,s*PI/2,()=>craft.bracketLamp9(M))});M.build(town);for(const z of baies11){wall(r.x-W+.27,r.z+z,.60,2.36,false);wall(r.x+W-.26,r.z+z,.58,2.34,false)}for(const s of [-1,1])wall(r.x+s*3.9,r.z+D-.26,2.44,.54,false);wall(r.x,r.z+D-.60,4.66,1.20,false)}
const assis11=(G,y)=>{if(!G.boundingBox)G.computeBoundingBox();const B=G.boundingBox,s=min(.575,.262/max(-B.min.x,B.max.x));return {s,Y:y+.095-max(-.62,B.min.y)*s}}
const pret11=k=>{const n=panoplieDe('heaume-'+k);return !n||R.software||figurines.recettes.has(n)}
function* tailler11(g,L){const B=[new Etal11(),new Etal11()];for(const q of L){const n=panoplieDe('heaume-'+q.k);if(!pret11(q.k)){demander(n);for(let e=0;e<1200&&!pret11(q.k)&&figurines.attendues.has(n);e++)yield 'attend';if(!pret11(q.k))continue}
  const G=stock('heaume-'+q.k,()=>forgeHead(q.k),1),{s,Y}=assis11(G,q.y),W=lieu11(q.x,Y,-.265,.20*sin(q.i*2.1+.6),s),num=101+q.i;B[q.pan].pose(G,W,bois11(),{num});Object.assign(q.o,{W,num,y:Y});yield}
 for(const E of B){if(!g.parent)return;const m=E.batir(g);if(m)m.castShadow=false;yield}}
const battus11=()=>({passants:passants.map(p=>panoplies.vus.includes(p.nom)),champions:Object.keys(champions).map(k=>laurels.vaincus.includes(k)),legendes:legendes9.map((l,i)=>i<annales.legendes)})
const cle11=()=>JSON.stringify([kinds.slice(0,8).map(k=>purse.owned[k]),purse.worn,book.worn,panoplies.vus.length,laurels.vaincus.length,annales.legendes,[...figurines.recettes.keys()].length,figurines.pret,a.cloak.envMap?.uuid])
const beaux11=(k,n)=>purse.owned[k].filter(id=>wares[k].items[id]).sort((p,q)=>(q===souche12(purse.worn[k]))-(p===souche12(purse.worn[k]))||(wares[k].items[q].price||400)-(wares[k].items[p].price||400)).slice(0,n)
armurerie.exposer=(force=false)=>{
 const A=armurerie,r=rooms.armes;if(!r?.bati)return;for(const k of purse.owned.heaume){const n=panoplieDe('heaume-'+k);if(n)demander(n)}for(const k of beaux11('armure',3)){const c=wares.armure.items[k].coupe;if(c)demander(c)}
 const cle=cle11();if(!force&&cle===A.cle)return;if(typeof piece31==='object'&&piece31.S){piece31.refaire=true;return}A.cle=cle;vrais11.length=0;for(const g of A.groupes||[]){town.remove(g);g.traverse(o=>{if(o.userData.partage){o.material.dispose();o.skeleton?.dispose?.()}else o.geometry?.dispose()});const i=r.hung?.indexOf(g)??-1;if(i>=0)r.hung.splice(i,1)}A.groupes=[];A.choses=[];if(layered){A.mat??=matiereExpo11();A.mat.envMap=a.cloak.envMap;town.updateMatrixWorld();[[-4.35,2.45,.30,.62],[0,2.95,2.10,.60],[4.45,2.45,.55,.60],[-4.2,1.2,.30,.16],[-3.9,1.95,3.30,.40],[3.9,1.95,3.30,.40]].forEach(([x,y,z,k],i)=>{const p=V(r.x+x,y,r.z+z).applyMatrix4(town.matrixWorld);A.mat.userData.lampes11.value[i].set(p.x,p.y,p.z,k)})}for(const k of ['L','P','U','I'])plaques11[k].length=0;plaques11.i=0
 const W=r.w/2,D=r.d/2,mur=(x,z,h,face)=>{const g=group(town,x,0,z);g.rotation.y=h;g.userData={q:'armes',face};A.groupes.push(g);(r.hung??=[]).push(g);g.visible=roomNow===r;return g},fin=(g,M,...P)=>{M.build(g,{cast:false});g.userData.pres11=[];for(const [E,F,x,y,z,pres] of P){const m=[E.isObject3D?E:E.batir(g),F.batir(g)];for(const q of m)if(q)q.castShadow=false;if(m[1]&&m[0]){m[0].visible=false;g.userData.pres11.push([...m,V(x,y,z),pres])}}const p=gravures11(g);for(const k of ['P','U','I'])plaques11[k].length=0;return p},chose=(g,type,id,x,y,z,q,a9=true)=>{const p=V(x,y,z).applyAxisAngle(V(0,1,0),g.rotation.y),o={type,id,x:g.position.x+p.x,y,z:g.position.z+p.z,q,a:a9,g};A.choses.push(o);return o}
 {
  const g=mur(r.x-W,r.z,-PI/2,[-1,0]),M=metier9(),mien=purse.owned.heaume,pres9=mien.length>7?3.6:6.4,manque=[],C=cimiers11.filter(k=>purse.owned.cimier.includes(k)&&k!==souche12(purse.worn.cimier)).map(k=>cuve12.mien('cimier',k)),P=[0,1].map(()=>layered&&!R.software?group(g):new Etal11()),F=[new Etal11(),new Etal11()];for(const pan of [0,1])M.at(baies11[pan],0,0,0,()=>retable11(M,pan))
  ordre11().forEach((k,i)=>{const n=niche11(i),x=baies11[n.pan]+n.x,y=n.y,a9=mien.includes(k),porte=purse.worn.heaume===k,yp=i<8?y+.014:y+.026,zp=i<8?-.5045:-.5480;champignon11(M,x,y,-.265,a9);enseigne31(M,x,yp,zp,.482,.122,noms31[k]||heads[k].name,porte?2:a9?1:0)
   if(!a9){manque.push({k,x,y,i,pan:n.pan,o:chose(g,'heaume',k,x,y+.33,-.265,.29,false)});return}
   const f=n9=>stock('heaume-'+k,()=>forgeHead(k),n9),{s,Y}=assis11(f(1),y),c=porte?purse.worn.cimier:frontPris9.has(k)?null:C.shift(),q=c&&wares.cimier.items[c],cim=q&&cimiers11.includes(souche12(c)),look={armure:porte?purse.worn.armure:robes11[k]||'acier',cape:purse.worn.cape,...(cim?{cimier:c}:{})},t9=teintes11(look),W9=lieu11(x,Y,-.265,.20*sin(i*2.1+.6),s),w=W9.clone().multiply(lieu11(0,.51+crestSeat[k],0)),fc=n9=>formeCimier11(q.kind,k,1e9,n9)
   F[n.pan].pose(formeHeaume11(k,2600),W9,t9);if(cim)F[n.pan].pose(formeCimier11(q.kind,k,1500),w,t9);let vrai=null
   if(P[n.pan].isObject3D){const D={palette:t9.pal,motif:{value:t9.motif}},L=[morceau11(P[n.pan],W9,matiereVraie11(D,.42,1.25,-1.0,.62),f)];if(cim)L.push(morceau11(P[n.pan],w,matiereVraie11(D,.42,.74-crestSeat[k],-1.0,.62),fc));vrai=vraie11(P[n.pan],x,Y,-.265,pres9,99,L)}else{P[n.pan].pose(f(1),W9,t9);if(cim)P[n.pan].pose(fc(1),w,t9)}
   Object.assign(chose(g,'heaume',k,x,Y,-.265,.29),{W:W9,look,vrai,cim:cim?q.kind:''})})
  if(manque.every(q=>pret11(q.k)))for(const _ of tailler11(g,manque));else etaler(tailler11(g,manque),'armurerie-bois');fin(g,M,...[0,1].map(i=>[P[i],F[i],baies11[i],1.5,-.3,7.6]))}
 {
  const g=mur(r.x,r.z+D,0,[0,1]),M=metier9(),E=new Etal11(),F=new Etal11();estrade11(M);const L=beaux11('armure',3),Hs=.158+socleH11;[0,-1.5,1.5].forEach((x,i)=>{const k=L[i];const pupitre=(t9,c)=>{M.at(x,.158,-1.075,0,()=>{M.box(0,.030,.012,.60,.060,.050,0x4a2c1c,3);M.box(0,.066,-.004,.66,.135,.014,0x4a2c1c,3,{rx:.62});});enseigne31(M,x,.158+.074,-1.075-.018,.66,.152,t9,c,.62)};if(!k){mannequin11(M,x,Hs,-.54);pupitre('À venir',0);return}
   const w=wares.armure.items[k],c=w.coupe,h=c&&purse.owned.heaume.includes(c)?c:purse.owned.heaume.find(q=>robes11[q]===k)||(i?'rond':purse.worn.heaume),ec=c&&purse.owned.ecu.includes(c)?c:beaux11('ecu',9)[i]||'rond';const W9=lieu11(x,Hs,-.54,x*-.12),fige=figer11(g,{pose:(...q)=>{E.pose(...q);F.pose(...q)}},W9,{armure:cuve12.mien('armure',k),heaume:purse.owned.heaume.includes(h)?h:'rond',ecu:ec,cimier:purse.worn.cimier,cape:purse.worn.cape,lame:purse.worn.lame,blason:book.worn},{sans:['ecu',...(c||i?['cimier']:[])],pose:p=>{p.calm=1}});pupitre(tenues31[k]||w.name,souche12(purse.worn.armure)===k?2:1);Object.assign(chose(g,'armure',k,x,1.1,-.56,.62),{W:W9,...fige})})
  fin(g,M,[exposerArmes13(g,M,E,F,chose),F,0,1.2,-.5,6.4])}
 {
  const g=mur(r.x+W,r.z,PI/2,[1,0]),M=metier9(),E=new Etal11(),F=new Etal11();M.at(-baies11[0],0,0,0,()=>murEcus11(M));M.at(-baies11[1],0,0,0,()=>cabinet11(M));Object.keys(wares.ecu.items).slice(0,9).forEach((k,i)=>{const bas=i>4,x=-baies11[0]+(bas?(i-5-1.5):(i-2))*.435,y=bas?.985:1.455,mien=purse.owned.ecu.includes(k);if(!mien){graverEcu13(M,k,x,y,.41);Object.assign(chose(g,'ecu',k,x,y,-.07,.19,false),{W:lieu11(x,y,-.075,0,.41)});return}M.ball(x,y+.02,-.075,.030,.030,.022,0xf0b445,g9.metal,8);{const w=lieu11(x,y,-.105,0,.41),t9=teintes11({cape:purse.worn.cape,armure:'acier'}),num=121+i;E.pose(formeEcu11(k,1e9,0),w,t9,{num});F.pose(formeEcu11(k,900),w,t9,{num});Object.assign(chose(g,'ecu',k,x,y,-.12,.21),{W:w,num})}})
  const B=battus11(),rang=(L,ok,j,ch,pas)=>L.forEach((n,i)=>{const x=-baies11[1]+(i-(L.length-1)/2)*pas,y=tiroirs11[j],bon=ok[i];M.lathe(x,y,-.215,[[.070,0],[.070,.010],[.062,.018],[.060,.026]],ch==='L'?0xf0b445:0x3a2218,ch==='L'?g9.metal:3,16);if(bon)peint11(E,F,n.cle,lieu11(x,y+.026,-.215,.16*sin(i*1.7+j)),pas>.2?.134:.119);plaque11(lieu11(x,y-.018,-.4185),bon?n.nom:'?',pas*.94,.046,{gros:30,encre:'#f0d79a',clair:'rgba(20,8,4,.8)'});chose(g,'figurine',n,x,y+.13,-.22,.10,bon)})
  rang(legendes9.map((l,i)=>({nom:l.nom,mot:l.mot,cle:'l'+i})),B.legendes,3,'L',.272);rang(Object.values(champions).map((c,i)=>({nom:c.name,mot:c.motto,cle:'c'+i})),B.champions,2,'',.290);const P=passants.map((p,i)=>({nom:p.nom,mot:p.mot,cle:'p'+i})),h=Math.ceil(P.length/2);rang(P.slice(0,h),B.passants.slice(0,h),1,'',2.16/h);rang(P.slice(h),B.passants.slice(h),0,'',2.16/h)
  const nb=[...B.passants,...B.champions,...B.legendes];enseigne31(M,-baies11[1],2.525,-.484,1.0,.158,'Rivaux vaincus · '+nb.filter(Boolean).length+' sur '+nb.length,1);fin(g,M,[E,F,-1.5,1.35,-.3,3.3]);const v=group(g);v.position.x=-baies11[1];vitres11(v)}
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
 for(const q of vrais11){if(q.tenue||!q.g.visible||q.g.parent&&!q.g.parent.visible)continue;v.copy(q.c);q.g.localToWorld(v);const d=v.distanceTo(camera.position),e=q.n<0?0:.2,k=d<q.pres+(q.n===0?e:0)?0:d<q.loin+(q.n===1?e:0)?1:2;q.poser(k||q.fin?k:1)}})}
{const ray=typeof T.Raycaster==='function'?new T.Raycaster():null,pt=new T.Vector2(),c=V(),o=V(),d=V();let tape=null
 armurerie.viser=(x,y)=>{if(!ray||roomNow!==rooms.armes)return null;camera.updateMatrixWorld();pt.set(x/innerWidth*2-1,1-y/innerHeight*2);ray.setFromCamera(pt,camera);town.updateMatrixWorld();o.copy(ray.ray.origin);d.copy(o).add(ray.ray.direction);town.worldToLocal(o);town.worldToLocal(d);d.sub(o).normalize()
  let best=null,loin=1e9;for(const q of armurerie.choses)for(let e=-(q.hh||0);e<=(q.hh||0)+1e-6;e+=.2){c.set(q.x,q.y+e,q.z).sub(o);const l=c.dot(d);if(l<.2||l>loin)continue;if(c.lengthSq()-l*l<q.q*q.q){best=q;loin=l}}return best}
 armurerie.prendre=q=>{
  if(q.type==='arme')return decrocher13(q)
  if(q.type!=='figurine'&&typeof piece31==='object'&&piece31.ouvrir(q))return
  if(q.type==='figurine'){if(!q.a){say('Cette place attend un rival de plus',1.8);foley(260,160,.10,.08);return}tone(1320,1760,.14,'sine',.04);say(q.id.nom+(q.id.mot?' · '+q.id.mot:''),2.8);return}
  const w=wares[q.type]?.items[q.id];if(!w)return;if(!q.a){foley(260,160,.10,.08);say(w.name+' · '+(w.gift?'à gagner':w.price+' pièces'),2.2);return}
  if(souche12(purse.worn[q.type])===q.id){tone(660,880,.12,'triangle',.05);say(q.type==='arme'?w.name+' · ton arme en duel':w.name+' · déjà sur toi',1.8);return}
  if(!put(q.type,q.id))return;redress();signal('look',{});if(q.type==='arme'){foley(1800,900,.16,.12);say(w.name+' · ton arme en duel',2.2)}else{burst(a,a.h+PI,'block');foley(1300,700,.12,.1);cheer(.4);say(w.name,1.6)}}
 if(typeof C==='object'&&C?.addEventListener){const libre=()=>roomNow===rooms.armes&&roam.on&&!paused&&!sheet&&!speech&&!pastime&&!$('#menu').open
  document.addEventListener('pointerdown',e=>{tape=e.target===C&&!(e.button>0)&&libre()?{id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp}:null},{capture:true,passive:true})
  document.addEventListener('pointerup',e=>{const q=tape;tape=null;if(!q||q.id!==e.pointerId||e.timeStamp-q.t>320||hypot(e.clientX-q.x,e.clientY-q.y)>12||!libre())return;const v=armurerie.viser(e.clientX,e.clientY);if(v)armurerie.prendre(v)},{capture:true,passive:true})}}
{const fiche=(id,name,x,z,facing,titre,tabs,dit)=>doors.push({id,name,...inRoom('armes',x,z),facing:0,inside:true,open(){openSheet({id:'armoire',name:titre,who:'La salle d\u2019armes',tabs,say:dit,facing,mine:true})}})
 fiche('mes-heaumes','Tes heaumes',-4.05,.25,-PI/2,'Tes heaumes',['heaume','cimier'],'Chacun à sa niche, ciré, prêt à sortir. Touche un casque au mur pour le regarder de tout près.');fiche('mes-armures','Tes armures',0,2.35,0,'Tes armures',['armure','arme','ecu','cape','lame'],'Du fer, du cuir, et un peu de fierté. Touche une armure pour la regarder de tout près.')
 doors.push({id:'mes-figurines',name:'Tes figurines',...inRoom('armes',4.15,1.6),facing:0,inside:true,open(){const B=battus11(),n=[...B.passants,...B.champions,...B.legendes],k=n.filter(Boolean).length,reste=[...passants.filter((p,i)=>!B.passants[i]).map(p=>p.nom),...Object.values(champions).filter((c,i)=>!B.champions[i]).map(c=>c.name)]
  speak('Le cabinet des figurines',!k?'Chaque rival que tu bats laisse ici sa figurine, peinte à ses couleurs. La première t\u2019attend.':k===n.length?'Les '+n.length+' figurines sont là. Pas une place de libre.':k+(k>1?' figurines sur ':' figurine sur ')+n.length+'.'+(reste.length?' Il te manque '+reste[k*7%reste.length]+'.':' Les dernières sont des légendes.'),[['Refermer',hush]])}})}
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
 '':['Fidèle','ton épée','Ta toute première. De l\u2019or tressé sous la garde, ton blason au pommeau, et pas une brèche.'],
 samourai:['Libellule','le sabre du levant','Une lame courbe, un seul tranchant. Elle se pose, et elle est déjà repartie.'],
 viking:['Morsure','l\u2019épée du Nord','Des runes courent dans l\u2019acier. Elles disent : « Ne me prête pas. »'],
 croise:['Promesse','l\u2019épée du croisé','Croix rouge et cuir clair. On la tire quand on a donné sa parole.'],
 gladiateur:['Arène','le glaive','Courte, large, une poignée d\u2019os pour quatre doigts. Elle a connu mille sandales.'],
 noir:['Corbeau','l\u2019épée du chevalier noir','Des dents le long de la lame, deux ailes pour garde. Elle n\u2019aime pas qu\u2019on rie.']}
const lances13={gladiateur:['Fourchette','le trident','Trois dents, et toujours faim.'],croise:['Bannière','la lance du croisé','On la voit venir de loin. C\u2019est fait exprès.'],noir:['Aiguillon','la lance noire','Elle ne pique qu\u2019une fois. Elle vise bien.'],general:['Croissant','la lance du général','Une lune au bout d\u2019un manche. Elle éclaire surtout les adversaires.']}
const manches13={spear:['Grande-Perche','la lance','La plus longue de la salle. Attention au lustre.'],axe:['Bûcheronne','la hache','Une seule joue qui coupe. C\u2019est bien assez.'],hammer:['Toc-Toc','le marteau','Quand Toc-Toc frappe, on ouvre.']}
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
 M.box(0,1.823,-.114,W+.01,.110,.228,c2,b);M.box(0,1.888,-.126,W+.07,.022,.270,c3,b);frise12(M,0,1.8695,-.2295,W-.02,.014,orn9.oves,or);frise12(M,0,1.8165,-.2295,W-.06,.066,orn9.entrelacs,or)
 for(let i=0;i<B.length-1;i++){const x1=B[i],x0=B[i+1],X=(x0+x1)/2,w=(x1-x0)/2,f=M.n,nu=6,nv=8,H=Y1+.01-Y0;M.color(fond)
  for(let j=0;j<=nv;j++)for(let k=0;k<=nu;k++){const u=k/nu*2-1,v=j/nv,x=X+u*w,o=(axes[i]??X)-x;M.vert(x,Y0+v*H,-.046,-u*.16,.12,-1,u*w,v*H,vl,0,0,.60+1.05*Math.exp(-(u*u*.8+((v-.80)/.40)**2))-.30*Math.exp(-((o/.085)**2))*(v>.08?1:.4))}
  for(let j=0;j<nv;j++)for(let k=0;k<nu;k++){const p=f+j*(nu+1)+k;M.tri(p,p+1,p+nu+2);M.tri(p,p+nu+2,p+nu+1)}
  arc13b(M,x0+.010,x1-.010,Ya,Y1+.006,-.100,.052,c2)}
 for(const [y,h] of [[haut,.082],[bas,.062]]){M.box(0,y,-.068,W-.10,h,.040,c2,b,{skip:'blr'});frise12(M,0,y,-.0887,W-.11,h*.52,orn9.entrelacs,or)}
 for(let i=1;i<B.length-1;i++){M.box(B[i],(Y0+Y1)/2,-.0775,.024,Y1-Y0,.047,c2,b,{skip:'btu'});for(const [y,h] of [[Y0+.016,.034],[Ya-.012,.026]])M.box(B[i],y,-.090,.044,h,.058,c3,b,{skip:'b'})}
 for(const x of [.60,-.60]){M.lathe(x,1.888,-.262,[[.030,0],[.022,.012],[.010,.020]],or,mt,10,{rx:-PI/2});M.strand([[x,1.888,-.272],[x,1.925,-.36],[x,1.952,-.47],[x,1.935,-.560]],()=>.0085,0xe0a640,mt,5);lampe13(M,x,1.880,-.575,1.25,.42)}}
const nom13=(M,x,w,texte,mien,porte)=>{for(const s of [-1,1])M.box(x+s*w*.30,.166,-.456,.050,.052,.046,0x5a3422,3,{skip:'b'});enseigne31(M,x,.178,-.4885,w,.112,texte,!mien?0:porte?2:1,.74)}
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
 const pend=(x,type,f,W,mien,y,hh)=>{const n=++numero13+(mien?0:140),t9=mien?teintes11(robeArme13(type,f)):bois11();E.pose(formeArme13(type,f,1),W,t9,{num:n});F.pose(leger11(formeArme13(type,f,1),460),W,t9,{num:n});chose(g,'arme',type,x,y,z,.17,mien);Object.assign(A.choses.at(-1),{f,n,hh,g,W:W.clone(),porte:portee13({id:type,f})})}
 const xe=-3.9,larges=lames13.map(f=>envergure13(formeArme13('sword',f,0),h,s)),jour=(2.235-larges.reduce((n,q)=>n+q[1]-q[0],0))/(lames13.length-1),axes=[],B=[R13.W/2-.05];{let x=1.100;larges.forEach(([a9,b],i)=>{axes.push(x-b);x-=b-a9;if(i<larges.length-1)B.push(x-jour/2);x-=jour})}B.push(-R13.W/2+.05)
 M.at(xe,0,0,0,()=>arcature13(M,B,0x6d1822,axes))
 lames13.forEach((f,i)=>{const x=axes[i],G=formeArme13('sword',f,0),mien=!f||purse.owned.armure.some(k=>souche12(k)===armureDe13(f)),zg=max(sousGarde13(G,.122),sousGarde13(G,-.122)),Y=yg-s*zg,W=lieu11(xe+x,Y,z,h,s,-PI/2),cb=tranche13(G,(bas-Y)/s)
  pend(xe+x,'sword',f,W,mien,.98,.62)
  D.at(xe,0,0,0,()=>{const X=.122*s,[c0,c1]=[cb[0]*s-.013,cb[1]*s+.013];console13(D,x,z,h,-X-.026,X+.026,.034,yg-.0225,.030,0x7a4f34);console13(D,x,z,h,c0-.020,c1+.020,.034,bas-.008,.026,0x7a4f34)
   D.at(x,0,z,h,()=>{for(const q of [-1,1])crochet13(D,q*X,yg-.0128,.060,-.052);for(const q of [c0,c1])cheville13b(D,q,bas+.004,.056,-.040)})})
  nom13(M,xe+x,clamp(min(i?axes[i-1]-x:1,i<axes.length-1?x-axes[i+1]:1)-.014,.30,.375),(noms13[f]||noms13[''])[0],mien,portee13({id:'sword',f}))})
 const xh=3.9,coupes=['',...purse.owned.armure.map(k=>wares.armure.items[k]?.coupe).filter(Boolean)],L=[['spear',1.02,-.352,.90],['axe',.425,z,.39],['hammer',-.480,z,-.33],['spear',-1.02,-.352,-.90]],Bh=[R13.W/2-.05,.73,-.02,-.75,-R13.W/2+.05]
 M.at(xh,0,0,0,()=>arcature13(M,Bh,0x6d1822,L.map(q=>q[1])))
 L.forEach(([type,x,Z,xn],i)=>{const v=coupes.filter(c=>c&&forges9[c+'-'+type]),f=i===3?v.at(-1)||'gladiateur':v.length&&type!=='spear'?v[0]:'',G=formeArme13(type,f,0),mien=purse.owned.arme.includes(type)&&(!f||coupes.includes(f)),[,talon]=bouts13(G),Y=.166+talon*s,tourne=type==='spear'&&x<0?PI:0,W=lieu11(xh+x,Y,Z,tourne,s,PI/2)
  pend(xh+x,type,f,W,mien,type==='spear'?1.45:1.02,type==='spear'?1.2:.62)
  D.at(xh,0,0,0,()=>{const sg=tourne?-1:1,c=tranche13(G,talon-.03),r=max(.030,(c[1]-c[0])/2*s+.010),xc=x+sg*(c[0]+c[1])/2*s;D.lathe(xc,.156,Z,[[r+.026,0],[r+.026,.008],[r+.012,.014],[r+.007,.050],[r,.054],[r-.002,.014]],0xe0a640,g9.metal,14);D.disc(xc,.170,Z,r,0x3a1a10,g9.cuir,12)
   for(const y of [haut,bas]){const k=tranche13(G,(Y-y)/s),R9=max(k[1]-k[0],k[3]-k[2])/2*s;pince13(D,x+sg*(k[0]+k[1])/2*s,y,Z,clamp(R9,.026,.075)+.005,-.0885)}})
  nom13(M,xh+xn,.46,nomArme13({id:type,f})[0],mien,portee13({id:type,f}))})
 const N=group(g);D.build(N,{cast:false});E.batir(N);return N}
function contour13(G,n=40){const p=G.attributes.position,I=G.index,L=[];let cy=0,a9=9,b=-9;for(let i=0;i<p.count;i++){a9=min(a9,p.getY(i));b=max(b,p.getY(i))}cy=(a9+b)/2;for(let k=0;k<n;k++){const h=k*tau/n+1e-4,C=cos(h),S=sin(h);let m=.05;for(let i=0;i<I.count;i++){const q=I.getX(i),r=I.getX(i%3===2?i-2:i+1),x0=p.getX(q),y0=p.getY(q)-cy,x1=p.getX(r),y1=p.getY(r)-cy,u=x0*S-y0*C,v=x1*S-y1*C;if(u*v>0||u===v)continue;const w=u/(u-v),t9=(x0+w*(x1-x0))*C+(y0+w*(y1-y0))*S;m=max(m,t9)}L.push([C*m,S*m+cy])}return L}
function graverEcu13(M,k,X,Y,e){const P=contour13(formeEcu11(k,420)).map(([x,y])=>[X+x*e,Y+y*e]),n=P.length,f=M.n,vl=g9.velours;M.color(0x2f6a50);M.vert(X,Y,-.0650,0,.1,-1,0,0,vl,0,0,1.02);for(const [x,y] of P)M.vert(x,y,-.0650,(x-X)*-2.2,(y-Y)*-2.2,-1,x-X,y-Y,vl,0,0,y>Y?.62:1.10);for(let i=0;i<n;i++)M.tri(f,f+1+(i+1)%n,f+1+i);ruban11(M,P,-.0668,.0042,0xb8862e);ruban11(M,P.map(([x,y])=>[X+(x-X)*.80,Y+(y-Y)*.80]),-.0662,.0018,0x8a6a30)}
class Ciseleur13 extends Enclume{
 pan(n){return Math.round(n*2.4)}
 fut(R0,n,c,o={}){return super.fut(o.vif||R0.length<3?R0:adoucir13(R0),this.rond&&o.pans?max(24,n):n,c,this.rond&&o.pans?{...o,pans:false,tour:0}:o.pans?{...o}:o)}
 griffe(f,z0,z1,x0,x1,h,e,c){return super.griffe(f,z0,z1,x0,x1,h,e,c,{nu:12,nv:1})}
 bras(fn,nu,n,c,o={}){return super.bras(fn,nu,this.rond&&o.pans?max(9,n):n,c,this.rond&&o.pans?{...o,pans:false,tour:0,e:.84}:o)}
 nappe(fn,nu,nv,c,o){return super.nappe(fn,nu,nv>1?nv*3:nv,c,o)}
 plaque(P,y1,e,c,o){return super.plaque(arrondir13(P),y1,e,c,o)}
 clou(x,y,z,r,c,s=1,h=.6,n=6){return super.clou(x,y,z,r,c,s,h,16)}
 virole(z,r,l,c=hue.brass,{x=0,sy=1,n=12,h=.009}={}){const P=[[z-l/2,r-.002,.7]];for(let i=0;i<=6;i++){const a=PI*i/6;P.push([z-l*.44*cos(a),r+h*(.28+.72*sin(a)),.86+.24*sin(a)])}P.push([z+l/2,r-.002,.7]);return super.fut(P,n,c,{x,sy,orne:orne9.laiton})}
 lame(z0,z1,large,mince,o={}){const deux=L=>L.flatMap((v,i)=>i?[(v+L[i-1])/2,v]:[v]);return super.lame(z0,z1,large,mince,{...o,crans:deux(o.crans||lameCrans),...(o.fin?{fin:deux(o.fin)}:{})})}
 spire(z0,z1,rayon,t,tours,c,{sy=1}={}){this.color(c);this.orne=orne9.laiton;const N=Math.round(tours*88),K=6,t0=this.idx.length,g=t*.52,d=t*.44;for(const q of [0,PI]){const f=this.n;for(let i=0;i<=N;i++){const u=i/N,a=tours*tau*u,z=mix(z0,z1,u),r=rayon(z)+t*.36,C=cos(a),S=sin(a)*sy,o=i*.46+q,x=d*cos(o),y=d*sin(o);for(let j=0;j<=K;j++){const b=j*tau/K,e=cos(b),k=sin(b);this.vert((r+x+g*e)*C,(r+x+g*e)*S,z+y+g*k,C*e,S*e,k,0,0,0,0,0,.66+.44*clamp(.5+.5*(x+g*e)/(d+g)))}}for(let i=0;i<N;i++)for(let j=0;j<K;j++){const a=f+i*(K+1)+j,b=a+K+1;this.tri(a,b,a+1);this.tri(a+1,b,b+1)}}this.orne=0;return this.sens(t0)}
 ombrer(){return this}
 *ombres(M0,force=1.25,R0=.1){const {P:p,N:m,idx:I}=M0,{P,N,K}=this,g=new Map(),cle=(x,y,z)=>x*73856093^y*19349663^z*83492791,q=v=>floor9(v/R0)
  for(let k=0;k<I.length;k+=3){const [a,b,c]=[I[k]*3,I[k+1]*3,I[k+2]*3],ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=hypot(nx,ny,nz);if(l<1e-9)continue;const o=[(p[a]+p[b]+p[c])/3,(p[a+1]+p[b+1]+p[c+1])/3,(p[a+2]+p[b+2]+p[c+2])/3,nx/l,ny/l,nz/l,l/2],h=cle(q(o[0]),q(o[1]),q(o[2]));g.has(h)?g.get(h).push(o):g.set(h,[o])}
  for(let i=0;i<this.n;i++){if(i%400===399)yield;const j=i*3,x=P[j]+N[j]*.006,y=P[j+1]+N[j+1]*.006,z=P[j+2]+N[j+2]*.006;let s=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let c=-1;c<2;c++){const l=g.get(cle(q(x)+a,q(y)+b,q(z)+c));if(l)for(const o of l){const dx=o[0]-x,dy=o[1]-y,dz=o[2]-z,r=dx*dx+dy*dy+dz*dz;if(r>R0*R0||r<1.6e-4)continue;const w=sqrt(r),ci=(dx*N[j]+dy*N[j+1]+dz*N[j+2])/w;if(ci<.10)continue;s+=o[6]*ci*abs(dx*o[3]+dy*o[4]+dz*o[5])/w/(PI*r+o[6])*(1-r/(R0*R0))}}K[j+1]*=1-min(.66,s*force)}}
}
const adoucir13=R0=>courbe29(R0.map(([z,r,k=1])=>[z,r,k]),3).map(([z,r,k])=>[z,max(0,r),k])
const arrondir13=P=>{const n=P.length,at=i=>P[(i%n+n)%n],doux=i=>{const a=at(i-1),b=at(i),c=at(i+1),ux=b[0]-a[0],uz=b[1]-a[1],vx=c[0]-b[0],vz=c[1]-b[1],l=hypot(ux,uz)*hypot(vx,vz)||1;return (ux*vx+uz*vz)/l>.62},L=[];for(let i=0;i<n;i++){const b=at(i),c=at(i+1);L.push(b);const p=doux(i),q=doux(i+1);if(!p&&!q)continue;const a=p?at(i-1):[2*b[0]-c[0],2*b[1]-c[1]],d=q?at(i+2):[2*c[0]-b[0],2*c[1]-b[1]];for(const u of [1/3,2/3])L.push([0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(3*b[k]-a[k]-3*c[k]+d[k])*u**3)))}return L}
const fines13=new Map()
function* forger13(type,f){const M=new Ciseleur13();M.rond=type==='sword';(forges9[f+'-'+type]||forges9[type])(M,hue);yield;yield* M.ombres(forgeWeapon(type,f));yield;return M.suitGeometry()}
function* ciseler13(type,f){const cle=cleArme13(type,f);if(fines13.has(cle))return fines13.get(cle);const G=yield* forger13(type,f);fines13.set(cle,G);while(fines13.size>3){const [k,g]=fines13.entries().next().value;fines13.delete(k);g.dispose()}return G}
const vitrine31={on:true,la:false,S:null,photos:0,couche:5}
{
 const V=vitrine31,C5=V.couche,pas=new T.Vector2(),coin=new T.Vector2();let flou=null,net=null,fond=null,quad=null,demande=false
 const vert='varying vec2 q;void main(){q=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}'
 const outils=()=>{if(quad)return quad;const m=(u,f)=>new T.ShaderMaterial({depthTest:false,depthWrite:false,fog:false,toneMapped:false,uniforms:u,vertexShader:vert,fragmentShader:f})
  quad={scene:new T.Scene(),oeil:new T.OrthographicCamera(-1,1,1,-1,0,1),
   petit:m({uI:{value:null},uP:{value:new T.Vector2()}},'varying vec2 q;uniform sampler2D uI;uniform vec2 uP;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++)for(int j=0;j<4;j++)c+=texture2D(uI,q+(vec2(float(i),float(j))-1.5)*uP*.25).rgb;gl_FragColor=vec4(c/16.,1.);}'),
   fondu:m({uI:{value:null},uP:{value:new T.Vector2()}},'varying vec2 q;uniform sampler2D uI;uniform vec2 uP;void main(){vec3 c=texture2D(uI,q).rgb*.135;float w=.135;for(int i=1;i<7;i++){float x=float(i)*1.6,k=.135*exp(-x*x/34.);c+=(texture2D(uI,q+uP*x).rgb+texture2D(uI,q-uP*x).rgb)*k;w+=2.*k;}gl_FragColor=vec4(c/w,1.);}')}
  quad.m=new T.Mesh(new T.PlaneGeometry(2,2),quad.petit);quad.m.frustumCulled=false;quad.scene.add(quad.m);return quad}
 const passe=(m,de,vers,x,y)=>{const Q=outils();Q.m.material=m;m.uniforms.uI.value=de;m.uniforms.uP.value.set(x,y);R.setRenderTarget(vers);R.render(Q.scene,Q.oeil)}
 const photo=(rendre,s,c)=>{const S=V.S,L=[...S.sujets(),fond].filter(o=>o?.visible),p0=c.position.clone(),q0=c.quaternion.clone(),l=R.domElement.width,h=R.domElement.height;for(const o of L)o.visible=false
  const t9=new T.FramebufferTexture(l,h);t9.minFilter=t9.magFilter=T.LinearFilter;let bon=false
  try{S.final();c.updateMatrixWorld();rendre.call(R,s,c);R.state?.activeTexture?.(33984);nettete.copier(0,0,l,h,()=>R.copyFramebufferToTexture(coin.set(0,0),t9));bon=true}finally{for(const o of L)o.visible=true;c.position.copy(p0);c.quaternion.copy(q0);c.updateMatrixWorld()}
  const w=300,e=max(60,round31(w*h/l)),cible=()=>{const r=new T.WebGLRenderTarget(w,e,{depthBuffer:false,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter});return r}
  flou??=cible();const autre=cible(),auto=R.autoClear;R.autoClear=false;try{const Q=outils();passe(Q.petit,t9,flou,1/w,1/e);passe(Q.fondu,flou.texture,autre,1/w,0);passe(Q.fondu,autre.texture,flou,0,1/e);passe(Q.fondu,flou.texture,autre,.6/w,.4/e);passe(Q.fondu,autre.texture,flou,-.4/w,.6/e)}finally{R.setRenderTarget(null);R.autoClear=auto;t9.dispose();autre.dispose()}
  fond.material.uniforms.uI.value=flou.texture;V.photos++;return bon}
 const round31=Math.round
 V.ouvrir=S=>{if(!V.on||R.software||!layered||!T.FramebufferTexture||!(R.capabilities?.isWebGL2??true))return false;V.S=S;V.la=false;demande=true
  fond??=Object.assign(new T.Mesh(new T.PlaneGeometry(16,10),new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,toneMapped:false,uniforms:{uI:{value:null},uP:{value:pas},uK:{value:0}},vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'uniform sampler2D uI;uniform vec2 uP;uniform float uK;void main(){vec2 q=gl_FragCoord.xy;float n=fract(52.9829189*fract(dot(q,vec2(.06711056,.00583715))))-.5;gl_FragColor=vec4(texture2D(uI,q*uP).rgb+n*.004,uK);}'})),{frustumCulled:false,renderOrder:5});fond.layers.enable(C5);fond.visible=false;fond.userData.scenery=true;if(!fond.parent)town.add(fond)
  world.traverse(o=>{if(o.isLight)o.layers.enable(C5)});return true}
 V.fermer=()=>{V.la=demande=false;V.S=null;if(fond){town.remove(fond);fond.visible=false}flou?.dispose();flou=null}
 V.poser=(x,y,z,ry)=>{if(fond&&V.S){fond.position.set(x,y,z);fond.rotation.y=ry;fond.matrixWorldAutoUpdate=true;fond.updateMatrixWorld(true)}}
 V.refaire=()=>{demande=!!V.S;V.la=false}
 R.domElement?.addEventListener?.('webglcontextrestored',()=>{flou=null;V.refaire()});window.addEventListener?.('resize',()=>V.S&&V.refaire())
 if(!R.software){const rendre=R.render;R.render=function(s,c){
  if(!V.S||s!==world||c!==camera||R.getRenderTarget?.())return rendre.apply(this,arguments)
  const S=V.S,k=S.part();if(demande&&k>0){demande=false;try{photo(rendre,s,c)}catch(e){V.on=false;V.fermer();return rendre.apply(this,arguments)}}
  if(!flou||!(k>0)){V.la=false;fond.visible=false;return rendre.apply(this,arguments)}
  pas.set(1/R.domElement.width,1/R.domElement.height);fond.visible=true;fond.matrixWorldAutoUpdate=true;fond.material.uniforms.uK.value=k;V.la=k>=1
  if(!V.la)return rendre.apply(this,arguments)
  for(const o of S.sujets())o?.traverse(m=>m.layers.enable(C5));const O=R.shadowMap,n=O.needsUpdate,au=O.autoUpdate;c.layers.set(C5);O.needsUpdate=O.autoUpdate=false
  try{return rendre.apply(this,arguments)}finally{c.layers.set(0);O.autoUpdate=au;O.needsUpdate=n}}}
}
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
  if(layered&&!R.software){const M1=matiereVraie11({palette:t9.pal,motif:{value:t9.motif},trempe:{value:new T.Vector4(q.a?trempes[souche12(purse.worn.lame)]||0:0,0,0,0)}},0,0,0,1.05);if(q.a)graver({cloak:M1},(blasons[book.worn]||blasons.croix).art);if(q.a)m=new T.Mesh(G,M1);else{M1.dispose();m=new Etal11().pose(G,new T.Matrix4(),t9,{num:q.n+20}).batir(o);e.neuve=true}e.mat=q.a?M1:null;if(q.a)e.fine=ciseler13(q.id,f)}else{m=new Etal11().pose(G,new T.Matrix4(),t9,q.a?{}:{num:q.n+20}).batir(o);e.neuve=true}
  if(m.parent!==o)o.add(m);m.castShadow=false;m.frustumCulled=false;e.m=m;q.g.updateMatrix();mat.multiplyMatrices(q.g.matrix,q.W).decompose(e.p,e.r,v);e.s=v.x;o.userData.q='armes';o.userData.main31=true;S.L.push(e);cacher();placer(e);foley(2500,1100,.09,.13);tone(1568,2093,.20,'sine',.035);return e}
 const centre=()=>C0.set(r.x+cote()*3.30,1.47,r.z+2.50)
 const placer=e=>{const c=centre(),{psi}=cadre(e),k=douce13((e.u-.16)/.84),l=douce13(e.u/.24),milieu=(e.b[0]+e.b[1])/2
  Q1.setFromEuler(eul.set(e.tilt,0,0));Q2.setFromEuler(eul.set(0,0,-psi));Q1.multiply(Q2);Q2.setFromEuler(eul.set(0,PI/2,0));Q1.multiply(Q2);Q2.setFromEuler(eul.set(0,0,-PI/2+e.spin));Q1.multiply(Q2)
  v.set(0,0,-milieu).applyQuaternion(Q1).add(c);v.y+=gentle?0:.010*sin(t*1.5);w.copy(e.p);w.y+=.055*l;w.z-=.17*l;if(e.vers){w.lerp(e.vers,1-k)}
  e.o.position.lerpVectors(w,v,k);e.o.position.y+=.10*sin(PI*k);e.o.quaternion.slerpQuaternions(e.r,Q1,k);e.o.scale.setScalar(mix(e.vers?.35:e.s,1,k))
  if(e.mat?.userData.spot11){e.o.updateMatrixWorld(true);lampe.set(c.x+.70*cote()*-1,c.y+1.05,c.z-1.15);town.localToWorld(lampe);e.m.worldToLocal(lampe);const p=e.mat.userData.spot11.value;p.set(lampe.x,lampe.y,lampe.z,mix(.5,1.05,k))}}
 let halo=null;if(layered&&!R.software){halo=new T.Mesh(new T.PlaneGeometry(1,1),haloMat13());halo.rotation.y=PI;halo.renderOrder=6;halo.userData.scenery=true;town.add(halo)}
 const oter=e=>{town.remove(e.o);e.mat?.dispose();if(e.neuve)e.m.geometry.dispose();S.L.splice(S.L.indexOf(e),1);cacher()}
 const nettoyer=()=>{for(const e of [...S.L])oter(e);if(halo){town.remove(halo);halo.geometry.dispose();halo=null}const c=A.mat?.userData.cache13;if(c)c.value.set(0,0);[yaw,pitch,zoom]=S.garde;a.root.visible=true;if(a.shadow)a.shadow.visible=true;if(pastime===S)pastime=null;vitrine31.fermer();hush();hudKey=''}
 const raccrocher=()=>{if(!S.but)return;S.but=0;for(const e of S.L)e.but=0;hush();foley(900,300,.10,.10)}
 const voisine=()=>{const L=A.choses.filter(k=>k.type==='arme'&&(k.x<r.x)===(cote()<0)),i=L.findIndex(k=>k.n===S.L.at(-1).q.n);return L[(i+1)%L.length]}
 const robe=q=>q.f?faconDe13(purse.worn.armure,q.id)===q.f?null:armureDe13(q.f):faconDe13(purse.worn.armure,q.id)?purse.owned.armure.find(k=>!faconDe13(k,q.id))||null:null
 const dire=()=>{const q=S.L.at(-1).q,[nom,genre,mot]=nomArme13(q),k=robe(q),porte=portee13(q),L=[];let dit=mot
  if(!q.a)dit+=' Celle-ci est un modèle en bois. '+(q.f&&purse.owned.armure.every(o=>souche12(o)!==armureDe13(q.f))?'La vraie vient avec « '+wares.armure.items[armureDe13(q.f)].name+' », '+wares.armure.items[armureDe13(q.f)].price+' pièces.':'La vraie coûte '+wares.arme.items[q.id].price+' pièces.')
  else if(porte)dit+=' C\u2019est elle que tu portes.'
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
   {const c=centre();vitrine31.poser(c.x,c.y,c.z+.66,PI)}
   if(halo){const c=centre();halo.position.set(c.x,c.y,c.z+.62);halo.scale.set(6.4,4.2,1);haloMat13().uniforms.uA.value=.80*douce13(S.vu)}
   if(!S.but&&S.vu<=0)nettoyer()},
  oeil(fin=false){const e=S.L.at(-1);if(!e)return false;const {psi,D,vf}=cadre(e),c=centre(),k=fin===true?1:douce13(S.vu),D9=D*S.k,l=-(S.zf-(e.b[0]+e.b[1])/2),x=c.x-l*cos(psi),y=c.y+l*sin(psi)-D9*vf*.25,o=toWorld(x,c.z-D9),b=toWorld(x,c.z)
   camera.position.set(o.x,y,o.z);camera.lookAt(b.x,y,b.z);if(k<1){Q3.copy(camera.quaternion);camera.position.lerpVectors(S.p0,P.copy(camera.position),k);camera.quaternion.slerpQuaternions(S.q0,Q3,k)}return true},
  key(k){if(k==='leave')raccrocher();else if(k==='act'&&S.but&&S.vu>.5)S.choix?.[0][1]()},
  end:nettoyer})
 pastime=S;hudKey='';monter(q);dire();vitrine31.ouvrir({sujets:()=>[halo,...S.L.map(e=>e.o)],final:()=>S.oeil(true),part:()=>pastime===S?clamp((S.vu-.72)/.28):0});return true}
listeners.push(n=>{if(n==='draw'&&pastime?.kind==='arme13')el('#leavePlay',o=>o.hidden=true)})
if(typeof figurer12==='function')figurer12(()=>new T.Mesh(new T.PlaneGeometry(.01,.01),haloMat13()))
for(const [id,name,x,s] of [['les-epees','Les épées',-3.9,-1],['les-manches','Lances, haches et marteaux',3.9,1]])doors.push({id,name,...inRoom('armes',x,2.98),facing:0,inside:true,open(){const L=armurerie.choses.filter(q=>q.type==='arme'&&(q.x<rooms.armes.x)===(s<0));decrocher13(L.find(q=>q.porte)||L.find(q=>q.a)||L[0])}})
//@@ pieces.js
'use strict'
const piece31={S:null,refaire:false}
{
 const Z=piece31,GENRES={
  heaume:{mettre:'Le mettre',suivant:'Le suivant',porte:'C\u2019est lui que tu portes.',bois:'Celui-ci est taillé dans le bois.',vrai:'Le vrai',x:.275,y:1.56,z:-1.95,lampe:[.85,1.15,-1.45,1.25],vues:[[3.2,1,0],[5,.56,0],[4,.66,.42]]},
  armure:{mettre:'La mettre',suivant:'La suivante',porte:'C\u2019est elle que tu portes.',x:0,y:1.30,z:-1.75,lampe:[1.00,1.65,-2.00,4.6],vues:[[3.2,1,0],[4.6,.50,.20],[3.6,.58,-.55]]},
  ecu:{mettre:'Le prendre',suivant:'Le suivant',porte:'C\u2019est lui que tu portes.',bois:'Celui-ci est taillé dans le bois.',vrai:'Le vrai',x:1.05,y:1.46,z:-1.75,lampe:[.80,1.00,-1.35,1.20],vues:[[3.4,1,0],[4.2,.60,.08]]}}
 const mots=Z.mots={
  heaume:{rond:'Le premier que l\u2019on met, et souvent celui que l\u2019on garde. Rien ne dépasse, tout rebondit.',droit:'Un seau, disent les jaloux. Un seau qui a gagné des tournois.',barbute:'Une fente pour voir, une pour respirer. Le reste est pour les coups.',bec:'Un long nez pointu : les lames glissent dessus, et les moqueries aussi.',loup:'Des oreilles droites, des crocs. La nuit, il hurle un peu.',gladiateur:'Une grille devant les yeux, une crête de bronze. Fait pour la foule.',viking:'Des lunettes de fer. On n\u2019y voit pas mieux, mais on fait peur.',croise:'Une grande croix, des trous pour l\u2019air. On y entend sa propre voix.',noir:'Deux cornes et un bec. Personne ne s\u2019assoit derrière toi au spectacle.',samourai:'Un sourire de laque qui ne s\u2019use pas.',oni:'Rouge de colère, cornes comprises. Dessous, tu peux rire tranquille.',general:'Un visage d\u2019or, une moustache qui ne bouge jamais. Il a toujours l\u2019air d\u2019avoir un plan.',dragon:'Tu regardes le monde depuis la gueule d\u2019un dragon.',lion:'Gardien des portes et des ponts. Il grogne avant toi.',crane:'Un roi d\u2019autrefois te prête sa tête. Il aimerait la revoir.',lune:'Un renard blanc qui ne sort que le soir.'},
  armure:{acier:'L\u2019armure des débuts. Elle a vu passer tous les bleus, et elle en garde quelques-uns.',bronze:'Martelée à la main, coup après coup. Au soleil, elle chauffe vite.',argent:'Des cannelures pour que les lames glissent. À frotter tous les matins.',jade:'Des écailles vertes comme l\u2019étang. Les grenouilles te saluent.',ebene:'Un acier sombre aux veines d\u2019eau, pour ceux qui gardent la nuit.',rose:'Du cuivre rose, gravé de fleurs. Personne n\u2019a osé en rire deux fois.',or:'De l\u2019or du col aux chevilles. On te voit venir de loin, et c\u2019est voulu.',email:'Un émail bleu comme minuit. Penche-toi : on s\u2019y voit.',neige:'Des plaques d\u2019ivoire, des bords d\u2019or bien roulés. Évite la boue.',dragon:'Des écailles rouges, tièdes sous la main. On ne demande pas d\u2019où elles viennent.',gladiateur:'Un bras couvert, l\u2019autre à l\u2019air. Faite pour être vue des gradins.',viking:'Du cuir et de la fourrure. Les jours de pluie, elle sent un peu le mouton.',croise:'Un tabard sur des mailles. Il flotte quand tu marches, c\u2019est tout son secret.',noir:'Des plates noires, des ailes de fer aux épaules. Les portes s\u2019ouvrent toutes seules.',samourai:'Des lames laquées, nouées à tes couleurs. Chaque n\u0153ud a son nom.',general:'Deux fauves d\u2019or te tiennent les épaules. Ils ne mordent que sur ordre.'},
  ecu:{rond:'Rond, simple, un soleil dessus. Il roule très bien dans les pentes.',ecu:'Tes armes peintes en grand. C\u2019est la première chose que l\u2019on voit de toi.',targe:'Une encoche pour la lance : on vise sans baisser la garde.',rayon:'Des rayons de laiton tout autour. À midi, il éblouit même tes amis.',rose:'Une rose de fer, pétale par pétale. Elle ne fane pas, elle se cabosse.',gladiateur:'Grand comme une porte. Derrière, on a presque le temps de s\u2019asseoir.',viking:'Des planches, du cuir, une bosse de fer au milieu. Il flotte, au besoin.',croise:'Long, en amande : il couvre jusqu\u2019au genou.',noir:'Une encoche en haut, juste de quoi surveiller l\u2019autre d\u2019un \u0153il.'}}
 const fines=new Map(),intacts=new Set(['lion','crane'])
 function* arrondir(e){for(const m of [...e.M]){const g=m.geometry;if(!g.index||g.index.count<240||g.index.count>1.2e5||!g.attributes.dye)continue;let F=fines.get(g);if(!F){F=yield* arrondi.faire(g);if(!F)continue;fines.set(g,F);while(fines.size>9){const [k,v]=fines.entries().next().value;if(Z.S?.L.some(e=>e.M.some(m=>m.geometry===v)))break;fines.delete(k);v.dispose()}}if(e.fini)return;m.geometry=F;yield}}
 const boite=e=>{const B=new T.Box3(),c=new T.Box3();for(const m of e.M){const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();if(m.isSkinnedMesh)c.set(V(-.82,0,-.52),V(.82,1.42,.52));else c.copy(g.boundingBox).applyMatrix4(m.matrix);B.union(c)}return B}
 const douce=x=>{x=clamp(x);return x*x*(3-2*x)}
 Z.ouvrir=q=>{
  const r=rooms.armes,A=armurerie,G9=GENRES[q?.type];if(!G9||!q.W||!q.g||!r||roomNow!==r||sheet||typeof visite==='object'&&visite.active)return false
  if(pastime)return pastime.kind==='piece31'&&pastime.changer(q)
  if(q.type==='armure'&&!q.vrai)return false
  clearInput();hush();goal=null
  const S={kind:'piece31',label:'',L:[],vu:0,but:1,film:0,main:9,prise:0,k:1,yf:0,place:[0,.06,.86,.74],tour:0,garde:[yaw,pitch,zoom],p0:camera.position.clone(),q0:camera.quaternion.clone()}
  const P=V(),Q1=new T.Quaternion(),Q2=new T.Quaternion(),Q3=new T.Quaternion(),eul=new T.Euler(),v=V(),w=V(),c9=V(),un=V(1,1,1),mat=new T.Matrix4(),mur=q.g,cote=mur.rotation.y,la=(x,y,z,o=V())=>o.set(x,y,z).applyMatrix4(mur.matrix)
  mur.updateMatrix()
  const libre=()=>{const e=S.L.at(-1),W=innerWidth,H=innerHeight,haut=min(76,H*.14),b=typeof document.querySelector==='function'?$('#talk')?.getBoundingClientRect?.():null;if(!e||!(b?.width>40))return [0,.06,.86,.74]
   const note=q=>min(q[2]/e.large,q[3]/e.haut),q=[[W/2,(haut+b.top)/2,W*.94,b.top-haut-12],[b.left/2,(haut+H)/2,b.left-18,H-haut-16],[(b.right+W)/2,(haut+H)/2,W-b.right-18,H-haut-16]].reduce((p,q)=>note(q)*.72>note(p)?q:p);return note(q)>0?[q[0]/W*2-1,1-q[1]/H*2,q[2]/W,q[3]/H]:[0,.06,.86,.74]}
  const cadre=e=>{const vf=Math.tan((camera.fov||49)*PI/360),as=camera.aspect||1.44,[,,l,h]=S.place;return {vf,as,D:max(e.haut/(2*vf*h),e.large/(2*vf*as*l))}}
  const cacher=()=>{const c=A.mat?.userData.cache13;if(c)c.value.set(S.L.at(-1)?.q.num||0,S.L.length>1?S.L.at(-2).q.num||0:0)}
  const monter=q=>{const o=group(town),e={q,o,M:[],u:0,but:1,spin:-.42,tilt:0,p:V(),r:new T.Quaternion(),s:1,fini:false,rendre:[],lampes:[]},vrai=q.vrai&&layered&&!R.software;o.matrixAutoUpdate=false;o.userData.q='armes';o.userData.main31=true
   if(vrai){q.vrai.tenue=true;q.vrai.poser(0);mat.copy(q.W).invert();for(const m of q.corps||q.vrai.L.map(([m])=>m)){const pere=m.parent,W0=m.matrix.clone(),s0=m.userData.scenery;e.rendre.push(()=>{m.layers.disable(5);m.matrix.copy(W0);pere.add(m)});m.matrix.premultiply(mat);o.add(m);e.M.push(m)}
    for(const m of e.M){const p=m.material.userData?.spot11;if(p&&!e.lampes.some(l=>l[1]===p)){const v0=p.value.clone();e.lampes.push([m,p]);e.rendre.push(()=>p.value.copy(v0))}}}
   else{const G=q.type==='heaume'?stock('heaume-'+q.id,()=>forgeHead(q.id),0):formeEcu11(q.id,1e9,0),t9=!q.a?bois11():q.look?teintes11(q.look):teintes11({cape:purse.worn.cape,armure:'acier'});let m
    if(layered&&!R.software&&q.a){const D={palette:t9.pal,motif:{value:t9.motif}},n=matiereVraie11(D,0,0,0,1);graver({cloak:n},(blasons[book.worn]||blasons.croix).art);m=new T.Mesh(G,n);e.lampes.push([m,n.userData.spot11]);e.rendre.push(()=>n.dispose())}
    else{m=new Etal11().pose(G,new T.Matrix4(),t9,{num:200}).batir(o);const g=m.geometry;e.rendre.push(()=>g.dispose());e.bois=true}
    m.matrixAutoUpdate=false;m.matrix.identity();if(m.parent!==o)o.add(m);e.M.push(m)}
   for(const m of e.M){m.castShadow=false;m.frustumCulled=false}
   const B=boite(e);B.getCenter(c9);e.c=c9.clone();e.haut=B.max.y-B.min.y;e.large=B.max.x-B.min.x;if(q.type==='armure'){e.c.x=0;e.c.z=0}else e.c.z=(B.min.z+B.max.z)*.5
   q.W.decompose(e.p,e.r,v);e.s=v.x;if(vrai&&!intacts.has(q.id)||!vrai&&!intacts.has(q.id)){if(typeof arrondi==='object'&&arrondi.on&&fineness>.6&&layered&&!R.software)e.fine=arrondir(e)}
   S.L.push(e);cacher();placer(e);foley(q.a?1900:900,q.a?820:420,.10,.13);tone(1318,1760,.20,'sine',.035);return e}
  const placer=e=>{const k=douce((e.u-.16)/.84),l=douce(e.u/.24);Q1.setFromEuler(eul.set(e.tilt,0,0));Q2.setFromEuler(eul.set(0,e.spin,0));Q1.multiply(Q2)
   v.copy(e.c).applyQuaternion(Q1).negate();v.x+=G9.x;v.y+=G9.y+(gentle?0:.010*sin(t*1.5));v.z+=G9.z;w.copy(e.p);w.y+=.030*l;w.z-=.24*l;if(e.vers)w.lerp(e.vers,1-k)
   P.lerpVectors(w,v,k);P.y+=.08*sin(PI*k);Q2.slerpQuaternions(e.r,Q1,k);const s=mix(e.vers?.35:e.s,1,k);e.o.matrix.compose(P,Q2,un.set(s,s,s)).premultiply(mur.matrix);e.o.matrixWorldNeedsUpdate=true
   if(e.lampes.length){e.o.updateMatrixWorld(true);const L=G9.lampe;la(G9.x+L[0],G9.y+L[1],G9.z+L[2],w);town.localToWorld(w);for(const [m,p] of e.lampes){v.copy(w);m.worldToLocal(v);p.value.set(v.x,v.y,v.z,L[3]*mix(.55,1,k))}}
   if(e.bois&&A.mat?.userData.lampes11){const L=G9.lampe;la(G9.x+L[0],G9.y+L[1],G9.z+L[2],w);town.localToWorld(w);A.mat.userData.lampes11.value[5].set(w.x,w.y,w.z,1.5*k)}}
  const lampe6=A.mat?.userData.lampes11?.value[5].clone();let halo=null;if(layered&&!R.software){halo=new T.Mesh(new T.PlaneGeometry(1,1),haloMat13());halo.rotation.y=PI+cote;halo.renderOrder=6;halo.userData.scenery=true;town.add(halo)}
  const oter=e=>{e.fini=true;for(const f of e.rendre)f();if(e.q.vrai){e.q.vrai.tenue=false;e.q.vrai.n=-1;e.q.vrai.poser(1)}town.remove(e.o);S.L.splice(S.L.indexOf(e),1);cacher()}
  const nettoyer=()=>{for(const e of [...S.L])oter(e);if(halo){town.remove(halo);halo.geometry.dispose();halo=null}const c=A.mat?.userData.cache13;if(c)c.value.set(0,0);if(lampe6)A.mat.userData.lampes11.value[5].copy(lampe6);[yaw,pitch,zoom]=S.garde;a.root.visible=true;if(a.shadow)a.shadow.visible=true;if(pastime===S)pastime=null;Z.S=null;vitrine31.fermer();hush();hudKey='';if(Z.refaire){Z.refaire=false;if(roomNow===r)A.exposer(true)}}
  const reposer=()=>{if(!S.but)return;S.but=0;for(const e of S.L)e.but=0;hush();foley(700,260,.10,.10)}
  const voisine=()=>{const L=A.choses.filter(k=>k.type===q.type&&k.W&&(k.type!=='armure'||k.vrai)),i=L.indexOf(S.L.at(-1).q);return L[(i+1)%L.length]}
  const porte=q=>souche12(purse.worn[q.type])===q.id
  const dire=()=>{const q=S.L.at(-1).q,o=wares[q.type].items[q.id],L=[];let dit=mots[q.type][q.id]||''
   if(!q.a)dit+=' '+G9.bois+' '+G9.vrai+(o.gift?' se gagne.':' coûte '+o.price+' pièces.');else if(porte(q))dit+=' '+G9.porte;else L.push([G9.mettre,prendre])
   if(voisine()!==q)L.push([G9.suivant,()=>S.changer(voisine())]);L.push(['Reposer',reposer]);S.choix=L;speak(o.name,dit,L)}
  const prendre=()=>{const e=S.L.at(-1),q=e.q;if(!q.a)return;if(!put(q.type,q.type==='armure'?cuve12.mien('armure',q.id):q.id))return;redress();signal('look',{});if(typeof here==='object'){mat.copy(mur.matrix).invert();e.vers=V(here.x,a.floor+(q.type==='heaume'?1.5:.7),here.z).applyMatrix4(mat)}burst(a,a.h+PI,'block');foley(1500,800,.15,.12);cheer(.4);say(wares[q.type].items[q.id].name,1.8);reposer()}
  Object.assign(S,{
   changer(n){const e=S.L.at(-1);if(n&&n.type!==q.type)return false;if(!n?.W||e?.q===n&&e.but){dire();return true}while(S.L.length>1)oter(S.L[0]);e.but=0;if(e.q===n)oter(e);monter(n);S.film=0;S.prise=0;S.yf=0;dire();return true},
   step(d){
    a.v=0;const c=typeof controls==='function'?controls():{strength:0},dy=angleDiff(yaw,S.garde[0]),dp=pitch-S.garde[1],z=zoom/S.garde[2];[yaw,pitch,zoom]=S.garde;const e=S.L.at(-1);if(typeof pouls9==='object')pouls9.value=t
    if(abs(z-1)>.002){S.prise=clamp((S.prise||S.k)*z,.34,1.25);S.main=0}
    const j=c.strength>.12?c.strength:0,s9=j?angleDiff(c.dir,yaw):0;if(abs(dy)+abs(dp)>1e-4||j)S.main=0;else S.main+=d
    if(e){e.spin+=dy*1.9+(j?sin(s9)*j*2.2*d:0);e.tilt=clamp(e.tilt+dp*1.2-(j?cos(s9)*j*1.1*d:0),-.55,.55)
     if(S.main>1.4){const k=douce((S.main-1.4)/1.6),f=angleDiff(e.spin,0);if(!gentle)e.spin+=.62*(1-.74*Math.exp(-f*f*1.6))*k*d;e.tilt*=1-min(1,d*1.1*k)}}
    if(S.main>.9&&!S.prise&&e?.u>.98)S.film+=d;let k=1,y=0;if(S.prise){k=S.prise;y=G9.vues[1][2]*clamp((1-k)/.4)}else if(!gentle){const n=G9.vues.reduce((n,q)=>n+q[0],0)+2.6;let T9=S.film%n;for(const [t9,k9,y9] of G9.vues){if(T9<t9){k=k9;y=y9;break}T9-=t9}
     {const f=e?angleDiff(e.spin,0):0,q=Math.exp(-f*f*1.3);k=mix(1,k,q);y*=q}}
     if(!(S.tour++%6)){const n=libre(),f=S.vu<.5?1:.35;S.place=S.place.map((v,i)=>mix(v,n[i],f))}
    const q9=1-Math.exp(-d*1.9);S.k=mix(S.k,k,q9);S.yf=mix(S.yf,y,q9)
    for(const e of S.L)if(e.fine&&e.u>.05){const de=performance.now();let r9;do r9=e.fine.next();while(!r9.done&&performance.now()-de<7);if(r9.done)e.fine=null}
    for(const e of [...S.L]){e.u=clamp(e.u+(e.but?d/.95:-d/.72));placer(e);if(!e.but&&e.u<=0){if(!e.vers)foley(1100,500,.07,.10);if(S.L.length>1)oter(e)}}
    S.vu=clamp(S.vu+(S.but?d/.95:-d/.75));const cache=S.vu>.26;a.root.visible=!cache;if(a.shadow)a.shadow.visible=!cache
    la(G9.x,G9.y,G9.z+1.05,w);vitrine31.poser(w.x,w.y,w.z,PI+cote)
    if(halo){la(G9.x,G9.y,G9.z+1.00,w);halo.position.copy(w);halo.scale.set(6.6,4.6,1);haloMat13().uniforms.uA.value=.80*douce(S.vu)}
    if(!S.but&&S.vu<=0)nettoyer()},
   oeil(fin=false){const e=S.L.at(-1);if(!e)return false;const {vf,as,D}=cadre(e),k=fin===true?1:douce(S.vu),D9=D*S.k,[cx,cy]=S.place,y=G9.y+S.yf*clamp((1-S.k)/.34)-cy*D9*vf,X=G9.x+cx*D9*vf*as;la(X,y,G9.z-D9,v);const o=toWorld(v.x,v.z);la(X,y,G9.z,w);const b=toWorld(w.x,w.z)
    camera.position.set(o.x,y,o.z);camera.lookAt(b.x,y,b.z);if(k<1){Q3.copy(camera.quaternion);camera.position.lerpVectors(S.p0,P.copy(camera.position),k);camera.quaternion.slerpQuaternions(S.q0,Q3,k)}return true},
   key(k){if(k==='leave')reposer();else if(k==='act'&&S.but&&S.vu>.5)S.choix?.[0][1]()},
   end:nettoyer})
  pastime=Z.S=S;hudKey='';monter(q);dire();vitrine31.ouvrir({sujets:()=>[halo,...S.L.map(e=>e.o)],final:()=>S.oeil(true),part:()=>pastime===S?clamp((S.vu-.72)/.28):0});return true}
 listeners.push(n=>{if(n==='draw'&&pastime?.kind==='piece31')el('#leavePlay',o=>o.hidden=true)})
}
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
  brochette:{f:'broche',fin:'fier',nom:'La brochette d\u2019Ondine',word:'En garde, le dernier morceau !',miettes:[0x5a2a16,0xd8262a,0xfbf2dc],prises:[null,{p:[.245,0,0],axe:[-1,0,0]}]}}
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
 if(bar)bar.open=()=>{const n=folk.find(n=>n.id==='ondine'),q='Ondine, tavernière';speak(q,'Qu\u2019est-ce que je te sers, champion ?',[
  ['Une rumeur',()=>{const [text,to]=rumor();speak(q,text,to?[['J\u2019y vais',()=>{leaveRoom();pendingGoal=to}],['Plus tard',hush]]:[['Santé !',hush]],n)}],
  ['Un jus de pomme · '+prix.jus,()=>servir9('jus','Pressé de ce matin. À ta santé !')],
  ['Manger un morceau',()=>speak(q,'La marmite chante et la braise est rouge. Tu prends quoi ?',[['Soupe du jour · '+prix.soupe,()=>servir9('soupe','Attention, elle est brûlante. Je l\u2019aurai dit.')],['Brochette · '+prix.brochette,()=>servir9('brochette','Quatre morceaux sur une lame. Tu connais.')]],n)]],n)}
}
//@@
