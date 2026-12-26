// Les Heaumes : 29 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l’ordre.
//@@ blessures.js
'use strict'
// Les blessures. Un coup touche une zone, selon le geste et le côté d'où il vient.
//  1. L'armure encaisse tant qu'elle tient. Chaque pièce a sa tenue, comptée en coups d'épée.
//  2. Une zone nue ne craint que les lames : épée, lame solaire, hache. Au troisième coup de lame sur le même membre, il est perdu,
//     y compris quand on pare avec les bras nus. Pieds, poings, marteau, lance et tonneaux ne tranchent jamais.
//  3. La lance fait saigner : 1 PV toutes les sept secondes, jamais le dernier. Trois secondes de garde arrêtent le sang.
// Tout revient à la manche suivante. En direct, chaque appareil tient le compte de son propre chevalier et le raconte à l'autre.
const places={tete:{name:'Tête',fer:5,y:1.66},torse:{name:'Torse',fer:6,y:1.2},brasG:{name:'Bras gauche',fer:3,y:1.14},brasD:{name:'Bras droit',fer:3,y:1.14},jambeG:{name:'Jambe gauche',fer:3,y:.44},jambeD:{name:'Jambe droite',fer:3,y:.44}}
const spots9=Object.keys(places),members=spots9.slice(2)
const toll={hands:.25,sword:1,sun:1.3,spear:.8,axe:1.5,hammer:2.5},blades=new Set(['sword','sun','axe']),blunt={kick:.4,rush:.5,slam:.7,barrel:1.4,onde:1.1,lutte:2.3}
const bleedEvery=7,bandage=3
let gore=keep.get('sang',true)!==false // l'option du menu : couper le sang et les membres perdus
const hasShield=p=>p.ecu??p.armed
const newBody=p=>({fer:Object.fromEntries(spots9.map(z=>[z,p.outfit==='armure'?places[z].fer:0])),coups:Object.fromEntries(spots9.map(z=>[z,0])),perdu:new Set(),jambe:0,sang:0,plaie:'torse',calme:0,gouttes:0,boite:0})
const armsLeft=p=>p.corps?2-p.corps.perdu.has('brasG')-p.corps.perdu.has('brasD'):2
// Rend un chevalier entier : armure, membres, écu, main droite.
function mend(p){p.corps=newBody(p);p.ecu=null;p.gaucher=false;p.sonne=0;p.daze=0;p.sure=0;p.hands[1].hand.add(p.sword);signal('mend',{p});showBody(p)}
// ---- Où tombe le coup ---------------------------------------------------------------------------
// cote : le côté d'où vient la lame, vu de celui qui frappe (1 à droite, -1 à gauche).
function zoneHit(p,q,kind,h){
 const side=(c,l)=>l+(c*cos(p.h-h)>0?'D':'G'),turn=q.cote||(q.second?-1:1)
 if(kind==='barrel')return p.act%2?'tete':'torse'
 if(kind==='onde')return side(p.act%2?1:-1,'jambe')
 if(kind!=='hit')return 'torse'
 if(q.k==='hit'&&q.geste)switch(q.geste){
  case 'plongeant':return 'tete'
  case 'fauche':return side(turn,'jambe')
  case 'revers':return side(turn,'bras')
  case 'appuye':return q.weapon==='hammer'?'tete':'torse'
  case 'tete':return 'tete'}
 // L'enchaînement fait le tour du corps : torse, bras, tête, torse, l'autre bras, jambe. Celui qui frappait a son bras d'arme devant lui.
 if(p.k==='hit'&&p.u<.56&&!p.corps?.perdu.has('brasD'))return 'brasD'
 const n=(q.act||0)%6;return n===1?side(turn,'bras'):n===2?'tete':n===4?side(-turn,'bras'):n===5?side(turn,'jambe'):'torse'
}
fight.spot=(p,q,kind,h)=>{
 const c=p.corps;if(!c||kind==='shove')return null
 let z=zoneHit(p,q,kind,h);if(c.perdu.has(z))z=z.startsWith('jambe')?z==='jambeG'?'jambeD':'jambeG':'torse'
 const nu=c.fer[z]<=0,sharp=kind==='hit'&&(blades.has(q.weapon)||q.weapon==='spear')
 return {z,nu,y:places[z].y,fx:kind==='rush'?'dust':!nu?'block':sharp&&gore?'blood':'mild'}
}
// Ce que coûte un coup bloqué : plus cher contre un gros geste, et sans bouclier.
fight.guard=(p,q,kind)=>(kind==='hit'&&q.k==='hit'&&q.geste?gestes[q.geste].guard*(q.geste==='appuye'?.75+.55*(q.charge||0):1):1)*(!p.corps||hasShield(p)?1:p.armed?1.35:1.15)
// ---- Encaisser ----------------------------------------------------------------------------------
const mine9=p=>!(wire&&p===b) // en direct, l'autre appareil décide pour son chevalier
function erode(p,z,load,info){
 const c=p.corps,was=c.fer[z];c.fer[z]=max(0,+(was-load).toFixed(2));if(c.fer[z]<.12)c.fer[z]=0
 signal('dent',{p,z,load,was,...info});if(!c.fer[z])signal('bare',{p,z,...info})
}
function gash(p,z,info={}){
 const c=p.corps;if(c.perdu.has(z))return
 const limb=members.includes(z),leg=z.startsWith('jambe'),spared=!limb||leg&&!!c.jambe // une seule jambe se perd
 c.coups[z]=min(spared?2:3,c.coups[z]+1);signal('cut',{p,z,n:c.coups[z],...info})
 if(z==='tete')p.daze=max(p.daze||0,.6)
 if(!spared&&c.coups[z]>=3)sever(p,z,info)
 else if(limb&&!spared&&c.coups[z]===2)say(p===a?places[z].name+' : plus qu’un coup':'Encore un coup sur '+(leg?'cette jambe':'ce bras')+' !',1.2)
}
function sever(p,z,info={}){
 const c=p.corps;c.perdu.add(z)
 if(z==='jambeG')c.jambe=-1;if(z==='jambeD')c.jambe=1
 // Une main perdue lâche ce qu'elle tenait.
 if(z==='brasG'){if(p.gaucher){fight.unhand?.(p,info.h??p.h,2.4);p.gaucher=false}else if(hasShield(p)){p.ecu=false;signal('shield',{p,...info})}}
 if(z==='brasD'&&!p.gaucher&&p.armed)fight.unhand?.(p,info.h??p.h,2.4)
 drop(p);signal('lost',{p,z,...info})
 say(places[z].name+(gore?z.startsWith('jambe')?' perdue !':' perdu !':' hors de combat !'),1.6)
}
function bleed(p,z){const c=p.corps;c.plaie=z;c.calme=0;if(!c.sang){c.sang=t+bleedEvery;signal('bleed',{p,on:true});say(p===a?'Tu saignes · tiens ta garde':'Il saigne',1.3)}}
function takeHit(p,q,kind,z,h){
 const c=p.corps,info={q,kind,h,weapon:kind==='hit'?q.weapon:kind,geste:q.k==='hit'?q.geste:null,cote:q.cote||(q.second?-1:1)}
 const load=kind==='hit'?toll[q.weapon]*(q.geste==='appuye'?1.2+.6*(q.charge||0):q.geste==='plongeant'?1.25:1):blunt[kind]||0
 if(c.fer[z]>0)erode(p,z,load,info);else if(kind==='hit'&&blades.has(q.weapon))gash(p,z,info)
 if(kind==='hit'&&q.weapon==='spear')bleed(p,z)
 if(info.geste==='fauche')c.boite=t+1.5
 if(info.geste==='plongeant')p.daze=max(p.daze||0,c.fer.tete>0?.42:.6)
 // Un revers sur le bras d'arme, juste avant que son coup ne parte, fait lâcher l'arme : c'est un contre, pas une habitude.
 if(info.geste==='revers'&&z==='brasD'&&p.k==='hit'&&!p.done&&p.u<.42&&!p.gaucher)disarm(p,h)
}
function disarm(p,h){if(!p.armed||t<(p.sure||0)||!mine9(p)||!fight.unhand)return;p.sure=t+18;fight.unhand(p,h,4.2);say(p===a?'Désarmé ! Ramasse ton arme':'Désarmé !',1.5);signal('disarm',{p})}
// Ce qu'un corps diminué ne peut plus faire. ask : c'est le joueur qui demande, on lui répond.
fight.able=(p,k,ask)=>{
 const c=p.corps;if(!c||!c.perdu.size)return true
 const n=armsLeft(p),ok=k==='kick'?!c.jambe:['pickup','grip','throw'].includes(k)?n===2:['loot','guard'].includes(k)?n>0:true
 if(!ok&&ask&&p===a)say(k==='kick'?'Pas sur une seule jambe':'Il faut deux bras',.9)
 return ok
}
fight.pace=p=>{const c=p.corps;return !c?1:c.jambe?.64:c.boite>t?.74:1}
// Le rival blessé recule derrière son écu pour arrêter le sang, si on lui en laisse le temps.
fight.tend=(p,q,L)=>!!p.corps?.sang&&L>2.9&&q.k!=='rush'&&!p.quest9&&p.tenue>.45&&armsLeft(p)>0
// ---- Horloge du sang ----------------------------------------------------------------------------
function bleedStep(p,d){
 const c=p.corps;if(!c?.sang)return
 if(p.guarding){c.calme+=d;if(c.calme>=bandage){c.sang=0;c.calme=0;signal('bleed',{p,on:false});say(p===a?'Le sang s’arrête':'Il a pansé sa plaie',1.2);return}}else c.calme=max(0,c.calme-d*.6)
 if(t<c.sang||closing)return
 c.sang=t+bleedEvery;c.gouttes++;if(p.hp>1)p.hp--;signal('drip',{p,z:c.plaie})
}
// ---- Silhouettes sous les barres de vie ----------------------------------------------------------
// La tienne se lit de dos, celle du rival de face : ce que tu vises à gauche est dessiné à gauche.
const vues14={a:new Float64Array(6).fill(-9),b:new Float64Array(6).fill(-9)} // ce que la silhouette montre déjà, une zone par case : perdue, ce qu'il reste de fer, ou le nombre de plaies
function showBody(p){
 const c=p.corps,k=p===a?'a':p===b?'b':'';if(!c||!k)return
 const V9=vues14[k];for(let i=0;i<6;i++){const z=spots9[i],e14=c.perdu.size&&c.perdu.has(z)?-1:c.fer[z]>0?100+c.fer[z]:c.coups[z];if(V9[i]===e14)continue;V9[i]=e14
  const f=c.fer[z]/places[z].fer,s=c.perdu.has(z)?'gone':f>.67?'full':f>.34?'worn':f>0?'loose':'bare n'+c.coups[z];const key=k+z;if(showBody[key]===s)continue;showBody[key]=s;$('#'+k+z)?.setAttribute('class',s)}
 const s=c.sang?'on':'';if(showBody[k]!==s){showBody[k]=s;$('#'+k+'drop')?.setAttribute('class',s)}
}
// ---- À l'écoute du combat ------------------------------------------------------------------------
listeners.push((name,e)=>{
 if(name==='round'||name==='town'&&e.open)for(const p of fighters)mend(p)
 else if(name==='revive'){mend(e.p);if(e.p.gear&&!e.p.armed)equip(e.p,e.p===a?purse.worn.arme:'sword')}
 else if(name==='tick'){for(const p of fighters)if(p.corps){if(mine9(p))bleedStep(p,e.d);showBody(p)}}
 else if(name==='hit'&&e.spot&&mine9(e.p)&&e.p.corps&&e.p.hp>0)takeHit(e.p,e.q,e.kind,e.spot.z,e.h)
 else if(name==='guard'&&mine9(e.p)&&e.p.corps&&(e.kind==='hit'||e.kind==='onde')){
  const {p,q,h}=e,info={q,kind:e.kind,h,weapon:q.weapon,geste:q.geste,cote:q.cote||(q.second?-1:1)}
  if(hasShield(p))signal('dent',{p,z:'ecu',load:toll[q.weapon],...info})
  else if(!p.armed&&e.kind==='hit'){
   // Parade à bras nus : le bras de garde prend la lame. Toujours le même, sauf si un revers cherche l'autre.
   const c=p.corps,lead=c.perdu.has('brasG')?'brasD':'brasG',aimed=q.geste==='revers'?zoneHit(p,q,'hit',h):lead,z=c.perdu.has(aimed)?lead:aimed
   if(c.fer[z]>0)erode(p,z,toll[q.weapon]*.8,info);else if(blades.has(q.weapon))gash(p,z,{...info,parade:true})
  }
 }
 // Au tapis : le heaume roule la première fois, le plastron cède la deuxième. On se relève à découvert.
 else if(name==='tapis'&&mine9(e.p)&&e.p.corps&&e.p.outfit==='armure'){const z=e.n===1?'tete':'torse';if(e.p.corps.fer[z]>0)erode(e.p,z,99,{q:other(e.p),kind:'sol',h:e.p.dir,weapon:'barrel',geste:null,cote:e.p.spin||1})}
 // Parade parfaite contre un gros coup : l'arme du frappeur s'envole.
 else if(name==='style'){if(e.k==='plongeant'||e.k==='appuye')e.p.heavy=t}
 else if(name==='parry'&&t-(e.q.heavy??-9)<1.9){e.q.heavy=-9;if(mine9(e.q))disarm(e.q,e.p.h)}
 else if(name==='take'){
  // Ramasser d'une seule main : la gauche lâche l'écu si la droite manque.
  const {p}=e,c=p.corps;if(!c)return
  if(c.perdu.has('brasD')){if(hasShield(p)&&p.ecu)signal('shield',{p,h:p.h});p.gaucher=true;p.ecu=false;p.hands[0].hand.add(p.sword)}
  else if(p.ecu)p.ecu=c.perdu.has('brasG')?false:null
 }
})
// ---- Duel en direct : l'état du corps tient en quinze signes ---------------------------------------
const bodyCode=(c,p)=>spots9.map(z=>Math.ceil(9*c.fer[z]/places[z].fer)).join('')+spots9.map(z=>c.coups[z]).join('')+members.reduce((n,z,i)=>n|(c.perdu.has(z)?1<<i:0),0).toString(16)+(c.sang?1:0)+(hasShield(p)?1:0)
tells.push(o=>{if(a.corps){o.u=bodyCode(a.corps,a);o.v=a.corps.gouttes}})
hears.push((d,w)=>{
 const c=b.corps;if(!c||typeof d.u!=='string'||!/^[0-9]{6}[0-3]{6}[0-9a-f][01]{2}$/.test(d.u))return
 if(finite(d.v,999)&&d.v>c.gouttes){w.bled=d.v-c.gouttes;c.gouttes=d.v;signal('drip',{p:b,z:c.plaie})}
 if(d.u===w.body)return;w.body=d.u
 const info={q:a,kind:'hit',h:finite(d.r,99)?d.r:b.h,weapon:a.weapon,geste:a.geste,cote:a.cote||1},lost=parseInt(d.u[12],16)
 spots9.forEach((z,i)=>{const f=+d.u[i]/9*places[z].fer,was=c.fer[z],n=+d.u[6+i];if(f<was-.01){c.fer[z]=f;c.plaie=z;signal('dent',{p:b,z,load:was-f,was,...info});if(!f)signal('bare',{p:b,z,...info})}else c.fer[z]=f;if(n>c.coups[z]){c.coups[z]=n;signal('cut',{p:b,z,n,...info})}else c.coups[z]=n})
 members.forEach((z,i)=>{if(lost&1<<i&&!c.perdu.has(z)){c.perdu.add(z);if(z==='jambeG')c.jambe=-1;if(z==='jambeD')c.jambe=1;signal('lost',{p:b,z,...info});say(places[z].name+(gore?z.startsWith('jambe')?' perdue !':' perdu !':' hors de combat !'),1.6)}})
 // Main droite perdue, l'arme passe à gauche ; l'écu peut rester sans arme.
 const left=c.perdu.has('brasD')&&d.w!=='hands';if(left!==!!b.gaucher){b.gaucher=left;b.hands[left?0:1].hand.add(b.sword)}b.ecu=d.u[14]==='1'
 const bleeding=d.u[13]==='1';if(bleeding!==!!c.sang){c.sang=bleeding?1e9:0;signal('bleed',{p:b,on:bleeding})}
})
// ---- L'option ------------------------------------------------------------------------------------
// Éteinte : ni sang ni coupure. Un membre « perdu » reste en place, bandé, et ne sert plus. Les règles ne changent pas.
function setGore(on){gore=!!on;keep.set('sang',gore);signal('gore',{on:gore})}
{const o=$('#gore');if(o){o.checked=gore;o.onchange=()=>setGore(o.checked)}}
//@@ ferraille.js
'use strict'
// Ferraille. Le fer garde la trace des coups, pièce par pièce : entailles et bosses là où la lame est tombée, plaque qui pend
// à sa lanière, plaque qui tombe et reste au sol, cimier tordu puis perdu, casque qui roule, cape déchirée.
// Les armes aussi finissent par terre : elles tombent, glissent, se posent, et se ramassent.
const heap=[],heapMax=15,tq=new T.Quaternion(),tm=new T.Matrix4(),tv=V(),identity=new T.Matrix4()
const sideOf=z=>z.endsWith('G')?'L':'R',signOf=z=>z.endsWith('G')?-1:1
// Les pièces d'une zone : celle qui pend la première, celles qui tombent, celles qui partent avec elles.
const platesOf=z=>{const S=sideOf(z);return z==='torse'?{hang:'plastron',fall:[['plastron']],gone:[]}:z.startsWith('bras')?{hang:'shoulder'+S,fall:[['shoulder'+S],['fore'+S,'fist'+S]],gone:['upper'+S,'elbow'+S]}:z.startsWith('jambe')?{hang:'knee'+S,fall:[['thigh'+S],['shin'+S,'foot'+S]],gone:['knee'+S]}:{hang:'',fall:[],gone:[]}}
const zoneJoints=z=>{const o=platesOf(z);return z==='tete'?['heaume','cimier']:[...o.fall.flat(),...o.gone]}
// Déplace une pièce de l'armure dans le repère de son articulation ; sans matrice, elle disparaît.
function setJoint(p,name,M){
 const i=joints.indexOf(name);if(i>=boned)return
 if(p.suitParts)p.suitParts[i].visible=p.suit.visible&&!!M
 else{const B=p.suit.skeleton.boneInverses[i];if(M)B.copy(M);else B.makeScale(0,0,0)}
}
// ---- Traces -------------------------------------------------------------------------------------
const metalSpots=new Map()
function scar(p,joint,load,info){
 if(R.software)return
 const S=p.cloak.userData.scars,id=joints.indexOf(joint),m=joint==='heaume'?p.worn.heaume.m:joint==='ecu'?p.worn.ecu.m:p.suit,frame=id<boned?p.bones[id]:m,g=m.geometry,key=g.uuid+joint
 let list=metalSpots.get(key);const D=g.attributes.dye,N=g.attributes.normal,J=g.attributes.skinIndex
 if(!list){list=[];for(let i=0;i<D.count;i++)if(J.getX(i)===id&&(joint==='ecu'||D.getX(i)<1.5||D.getX(i)>18.5&&D.getX(i)<20.5||D.getX(i)>21.5))list.push(i);if(metalSpots.size>60)metalSpots.clear();metalSpots.set(key,list)}
 if(!list.length)return
 frame.updateWorldMatrix(true,false);frame.getWorldQuaternion(tq).invert()
 const f=info.q,from=V(f.x-p.x,.25,f.z-p.z).normalize().applyQuaternion(tq);let best=0,score=-9
 for(let k=0;k<30;k++){const i=list[Math.floor(Math.random()*list.length)],s=N.getX(i)*from.x+N.getY(i)*from.y+N.getZ(i)*from.z+Math.random()*.4;if(s>score){score=s;best=i}}
 // Le coup a laissé son point de contact : la marque se pose au sommet le plus proche.
 if(info.kind!=='sol'&&p.touche9&&t-p.toucheA<.12){const P=frame.worldToLocal(tv.copy(p.touche9)),X=g.attributes.position;let d0=.2;for(const i of list){const d=hypot(X.getX(i)-P.x,X.getY(i)-P.y,X.getZ(i)-P.z);if(d<d0){d0=d;best=i}}}
 const at=V().fromBufferAttribute(g.attributes.position,best),n=V().fromBufferAttribute(N,best),w=info.weapon,put9=R0=>{S.i=(S.i??-1)+1;const k=S.i%scarMax;S.at.value[k].set(at.x,at.y,at.z,id);S.way.value[k].set(tv.x,tv.y,tv.z,R0);S.count.value=min(scarMax,S.i+1)}
 // L'entaille suit la course de la lame : à plat pour une taille, de haut en bas pour un coup plongeant.
 const h=info.h||0;info.geste==='plongeant'?tv.set(-.5*sin(h),-1,-.5*cos(h)):tv.set(-info.cote*cos(h),.16*(Math.random()-.4),info.cote*sin(h));tv.applyQuaternion(tq).addScaledVector(n,-tv.dot(n)).normalize()
 if(blades.has(w)){if(w==='axe'||info.geste==='plongeant')put9(-.1-.02*load);put9(info.geste==='appuye'?.035:.075+.035*load+.05*Math.random())}
 else if(w==='spear'){put9(-.055);put9(.028)}
 else put9(-(w==='hammer'?.15+.018*load:w==='barrel'?.17:w==='onde'?.1:w==='hands'?.06:.085))
}
// L'usure ternit la zone entière. Le casque reste plus clair : ses reflets comptent.
function grime(p){
 const W=p.cloak.userData.scars.wear.value,c=p.corps;for(const z of spots9){const k=places[z].fer?1-c.fer[z]/places[z].fer:0;for(const j of zoneJoints(z))W[joints.indexOf(j)]=p.outfit==='armure'?k*(z==='tete'?.5:.85):0}
 W[0]=W[joints.indexOf('plastron')]*.7
}
// ---- Pièces en vol, puis au sol -------------------------------------------------------------------
const cutPieces=new Map()
// Découpe dans l'armure les pièces d'une ou deux articulations. La seconde se place au bout de la première.
function pieceOf(mesh,list){
 const g=mesh.geometry,key=g.uuid+(list?.join()||'');let o=cutPieces.get(key);if(o)return o
 let G=g
 if(list){
  const I=g.index,J=g.attributes.skinIndex,ids=list.map(n=>joints.indexOf(n)),map=new Map(),idx=[],names=['position','normal','dye','skinIndex'],out=names.map(()=>[])
  for(let i=0;i<I.count;i+=3){if(!ids.includes(J.getX(I.getX(i))))continue;for(let k=0;k<3;k++){const v=I.getX(i+k);if(!map.has(v)){map.set(v,map.size);names.forEach((n,a)=>{const A=g.attributes[n];for(let c=0;c<A.itemSize;c++)out[a].push(A.array[v*A.itemSize+c]);if(a===0&&J.getX(v)===ids[1])out[0][out[0].length-2]-=.17})}idx.push(map.get(v))}}
  G=new T.BufferGeometry();names.forEach((n,a)=>G.setAttribute(n,n==='skinIndex'?new T.BufferAttribute(new Uint16Array(out[a]),4):new T.Float32BufferAttribute(out[a],g.attributes[n].itemSize)));G.setIndex(idx);G.computeBoundingSphere()
 }
 G.computeBoundingBox();const c=G.boundingBox.getCenter(V()),s=G.boundingBox.getSize(V()).multiplyScalar(.5);o={g:G,c,half:[s.x,s.y,s.z]};cutPieces.set(key,o);return o
}
// Lance un objet : il tourne, rebondit, puis se couche sur son côté le plus plat.
function toss(g,half,pos,quat,vel,{owner=null,kind='plaque',spin=9,life=1e9,small=false}={}){
 const o={g,half,owner,kind,life,small,v:V(...vel),q:quat.clone(),w:V(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(spin),rest:false,bounce:0,flat:half.indexOf(min(...half))}
 g.position.copy(pos);g.quaternion.copy(o.q);heap.push(o)
 const loose=heap.filter(x=>x.kind!=='arme'&&x.life>.4);while(loose.length>heapMax)loose.shift().life=.4;return o // les plus anciennes s'effacent
}
const quoi10={plastron:'plastron',shoulder:'epaule',fore:'bras',thigh:'cuisse',shin:'tibia'} // ce qui tombe, pour son poids et son bruit (debris.js)
function shed(p,mesh,list,frame,info,power=3){
 if(R.software)return
 const {g,c,half}=pieceOf(mesh,list),body=new T.Group(),m=new T.Mesh(g,p.hard);m.position.copy(c).negate();m.castShadow=true;body.add(m);world.add(body)
 frame.updateWorldMatrix(true,false);frame.getWorldQuaternion(tq);const h=info?.h??p.h,a0=(Math.random()-.5)*1.5
 toss(body,half,frame.localToWorld(c.clone()),tq,[-sin(h+a0)*power*.7,2.1+Math.random()*1.5,-cos(h+a0)*power*.7],{owner:p,quoi:list?quoi10[list[0].replace(/[LR]$/,'')]:Object.keys(p.worn).find(k=>p.worn[k].m===mesh)})
}
const low9=o=>{tm.makeRotationFromQuaternion(o.q);const E=tm.elements;return o.half[0]*abs(E[1])+o.half[1]*abs(E[5])+o.half[2]*abs(E[9])}
function heapStep(d){
 for(let i=heap.length-1;i>=0;i--){
  const o=heap[i],P=o.g.position;o.life-=d
  if(o.life<0){world.remove(o.g);heap.splice(i,1);continue}
  if(o.life<.4)o.g.scale.setScalar(max(.01,o.life/.4))
  if(o.rest){
   // Un pied qui passe la pousse un peu.
   if(o.kind!=='arme')for(const p of fighters)if(!p.air&&p.v>.25&&hypot(P.x-p.x,P.z-p.z)<.4&&abs(P.y-p.floor)<.5){const h=angle({x:p.x,z:p.z},{x:P.x,z:P.z})+(Math.random()-.5);o.v.set(-sin(h)*2.1,1.5,-cos(h)*2.1);o.w.set(cos(h)*5,2,-sin(h)*5);o.rest=o.down=false;o.bounce=1;fight.clink?.(.5,o.kind);break}
   continue
  }
  o.v.y-=15*d;const X=P.x,Z=P.z;P.addScaledVector(o.v,d);const wall=hypot(P.x,P.z)/(radius-.1);if(wall>1){P.x/=wall;P.z/=wall;o.v.x*=-.3;o.v.z*=-.3}
  if(level(P.x,P.z)>P.y+.45){P.x=X;P.z=Z;o.v.x*=-.3;o.v.z*=-.3} // une terrasse arrête la pièce
  const turn=o.w.length();if(turn>.01){tq.setFromAxisAngle(tv.copy(o.w).divideScalar(turn),turn*d);o.q.premultiply(tq)}
  const ground=level(P.x,P.z)+.012;let low=low9(o)
  // Une fois posée, la pièce colle au sol pendant qu'elle se couche.
  if(P.y-low<ground||o.down&&P.y-low<ground+.4){
   P.y=ground+low;if(o.down)o.v.y=0
   if(o.v.y<-1.3){fight.clink?.(min(1,-o.v.y/7),o.kind);o.v.y*=-.32;o.bounce++;o.w.multiplyScalar(.6)}else o.v.y=0
   const k=Math.exp(-d*(o.kind==='arme'?7:9));o.v.x*=k;o.v.z*=k;o.w.multiplyScalar(k)
   if(o.bounce>1||abs(o.v.y)<.5){o.down=true
    // Se coucher à plat : le plus petit côté se met debout, dans le sens le plus proche.
    tv.set(+(o.flat===0),+(o.flat===1),+(o.flat===2)).applyQuaternion(o.q);const s=tv.y<0?-1:1;tq.setFromUnitVectors(tv.multiplyScalar(s),up).multiply(o.q);o.q.slerp(tq,min(1,d*9)).normalize()
    if(o.q.angleTo(tq)<.02&&hypot(o.v.x,o.v.z)<.12){o.q.copy(tq);P.y=ground+low9(o);o.rest=true;if(o.kind!=='arme'&&heap.filter(x=>x.rest).length>8)o.g.traverse(m=>{m.castShadow=false});o.landed?.(o)} // au-delà de huit pièces, les suivantes se passent d'ombre
   }
  }
  o.g.quaternion.copy(o.q)
 }
}
function sweepHeap(p){for(let i=heap.length-1;i>=0;i--)if(!p||heap[i].owner===p){world.remove(heap[i].g);heap.splice(i,1)}}
// ---- L'armure cède, zone par zone -----------------------------------------------------------------
const hinge=(z)=>{const f=signOf(z);return z==='torse'?{at:[-.27,.6,-.08],rest:-.36}:z.startsWith('bras')?{at:[-f*.13,.15,0],rest:-f*1.02}:{at:[f*.13,.06,-.03],rest:f*.95}}
function hangPlate(p,z){const o=platesOf(z);if(!o.hang||p.hangs[z])return;const k=hinge(z);p.hangs[z]={joint:o.hang,at:k.at,rest:k.rest,a:0,v:k.rest*9};if(audioOn())fight.clink?.(.7,'plaque')}
function hangStep(p,d){
 for(const z in p.hangs){
  const o=p.hangs[z],push=p.k==='hit'||p.k==='evade'||p.k==='rush'?2.6*sin(t*17):p.v*1.7*sin(p.walk*1.1)
  o.v+=(-(o.a-o.rest)*70-o.v*3.4+push*9)*d;o.a+=o.v*d;const [x,y,q]=o.at;tm.makeRotationZ(o.a);tm.setPosition(x-(x*cos(o.a)-y*sin(o.a)),y-(x*sin(o.a)+y*cos(o.a)),0);setJoint(p,o.joint,tm)
 }
}
function stripFer(p,z,info){
 const o=platesOf(z);delete p.hangs[z];if(p.outfit!=='armure')return
 for(const list of o.fall){shed(p,p.suit,list,p.bones[joints.indexOf(list[0])],info);for(const n of list)setJoint(p,n,null)}
 for(const n of o.gone)setJoint(p,n,null)
 if(z==='torse'){p.shorts.visible=true;p.shorts.children.forEach((m,i)=>m.visible=!i)}
 else if(z==='tete'){dropCrest(p,info);shed(p,p.worn.heaume.m,null,p.worn.heaume.m,info,3.6);p.head.visible=false;p.face.visible=true}
 else{const l=z.startsWith('bras')?p.hands[signOf(z)<0?0:1]:p.legs[signOf(z)<0?0:1];l.nu=true;l.decouvert=null;l.skin.forEach(m=>m.visible=true)}
 say(p===a?places[z].name+' à découvert':places[z].name+' : son armure cède',1.2)
}
function dropCrest(p,info){if(!p.plume.visible)return;shed(p,p.worn.cimier.m,null,p.worn.cimier.m,info,2.6);p.plume.visible=false}
function hurtHead(p,info){
 const k=p.corps.fer.tete/places.tete.fer,f=info?.cote||1
 if(k<.95&&!p.lean9){p.lean9=.36*f}
 if(k<=.62)dropCrest(p,info)
 if(k<=.42&&k>0){p.worn.heaume.m.rotation.z=.1*f;p.eyes.rotation.z=.1*f}
}
// ---- Membres ---------------------------------------------------------------------------------------
const redCut=0xb3202e,softCut=0xd64a55,linen=0xf4efe2
// Une coupe pleine et nette, comme celle d'un jouet : un disque rouge, un ourlet, et rien d'autre dedans.
function capOf(p,o,r){if(o.cap)return o.cap;const g=o.cap=group(o.leg||p.body);cyl(g,0,.004,0,r,.03,p.skinMat.color.getHex(),20,r*1.02);cyl(g,0,.014,0,r*.86,.03,redCut,20);cyl(g,0,.02,0,r*.6,.03,softCut,18);if(!R.software)batch(g);return g}
const limbShapes=new Map()
function limbMesh(p,z){
 const arm=z.startsWith('bras'),skin=p.skinMat.color.getHex(),key=(arm?'b':'j')+skin;let q=limbShapes.get(key)
 if(!q){
  const g=new T.Group();if(arm){cyl(g,0,.19,0,.126,.2,skin,16,.13);egg(g,0,.08,.01,.133,.137,.138,skin,14);cyl(g,0,-.07,-.03,.13,.28,skin,16,.116).rotation.x=.2;egg(g,0,-.24,-.07,.147,.147,.157,skin,14);cyl(g,0,.295,0,.108,.03,redCut,18);cyl(g,0,.301,0,.075,.03,softCut,16)}
  else{egg(g,0,.17,0,.148,.12,.148,skin,14);cyl(g,0,0,0,.128,.34,skin,16,.146);egg(g,0,-.18,-.056,.168,.126,.216,skin,14);cyl(g,0,.262,0,.11,.05,redCut,18);cyl(g,0,.273,0,.077,.05,softCut,16)}
  batch(g);q=g.children[0];limbShapes.set(key,q)
 }
 const m=new T.Mesh(q.geometry,q.material);m.castShadow=true;return m
}
// Applique l'état d'un membre perdu : moignon si le sang est permis, bandage sinon.
function dressLimb(p,z){
 const arm=z.startsWith('bras'),o=(arm?p.hands:p.legs)[signOf(z)<0?0:1],lost=p.corps.perdu.has(z);o.perdu=lost&&gore;o.bande=lost&&!gore
 if(!lost){if(o.cap)o.cap.visible=false;return}
 capOf(p,o,arm?.127:.135).visible=o.perdu;o.nu=true;const keep9=arm?[0,1]:[0];o.skin.forEach((m,i)=>m.visible=!o.perdu||keep9.includes(i))
 o.skin[arm?2:1].material=material(o.bande?linen:p.skinMat.color.getHex())
}
function loseLimb(p,z,info){
 dressLimb(p,z);for(const m of p.notches?.[z]||[])m.visible=false
 hitStop=max(hitStop,.09);cheer(1.5);if(typeof suspend==='function')suspend(.45,.4)
 const arm=z.startsWith('bras'),o=(arm?p.hands:p.legs)[signOf(z)<0?0:1],h=info?.h??p.h,y=places[z].y
 starBurst(p.x+.4*cos(p.h)*signOf(z),p.floor+y,p.z-.4*sin(p.h)*signOf(z),gore?4:9);if(!gore||R.software)return
 burst(p,h+.5,'blood',y)
 const body=new T.Group(),m=limbMesh(p,z);body.add(m);world.add(body);const at=(arm?o.hand:o.foot).getWorldPosition(V());at.y+=arm?.1:.25
 toss(body,arm?[.15,.38,.16]:[.17,.3,.24],at,tq.setFromEuler(new T.Euler(.4,p.h,signOf(z)*.7)),[-sin(h)*2.2+cos(p.h)*signOf(z)*1.7,4.4,-cos(h)*2.2-sin(p.h)*signOf(z)*1.7],{owner:p,kind:'membre',spin:11,quoi:arm?'membre':'jambe'})
}
// Chaque entaille laisse un trait net sur le membre, ou un tour de bandage si le sang est coupé.
function notch(p,z,n){
 if(!members.includes(z))return
 p.notches??={};const list=p.notches[z]??=[],arm=z.startsWith('bras'),o=(arm?p.hands:p.legs)[signOf(z)<0?0:1],on=arm?o.fore:o.shin
 while(list.length<min(2,n)){const k=list.length,m=cyl(on,0,arm?.22-.34*k:.2-.36*k,0,arm?.1335-.004*k:.137+.004*k,.045,redCut,18,arm?.132-.004*k:.139+.004*k);list.push(m)}
 list.forEach((m,i)=>{m.visible=i<n;m.material=material(gore?redCut:linen)})
}
// ---- Étoiles ---------------------------------------------------------------------------------------
const stars9=[];let starMesh=null
if(!R.software){
 const s=new T.Shape();for(let i=0;i<10;i++){const r=i%2?.42:1,a1=i*PI/5;i?s.lineTo(r*sin(a1),r*cos(a1)):s.moveTo(0,1)}s.closePath()
 starMesh=new T.InstancedMesh(new T.ExtrudeGeometry(s,{depth:.3,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:1}),new T.MeshPhongMaterial({color:0xffcf3a,emissive:0x8a5200,shininess:60}),28);starMesh.count=0;starMesh.frustumCulled=false;world.add(starMesh)
}
function starBurst(x,y,z,n=7,speed=3){if(starMesh)for(let i=0;i<n;i++){const h=i/n*tau+Math.random()*.6,v=speed*(.6+Math.random()*.6);if(stars9.length>=28)stars9.shift();stars9.push({x,y,z,vx:v*sin(h),vz:v*cos(h),vy:2.4+Math.random()*2.4,r:Math.random()*6,life:.75+Math.random()*.3,s:.055+Math.random()*.035})}}
function starStep(d){
 if(!starMesh||!stars9.length&&!starMesh.count)return
 let n=0;for(let i=stars9.length-1;i>=0;i--){const s=stars9[i];s.life-=d;if(s.life<0){stars9.splice(i,1);continue}s.vy-=9*d;s.x+=s.vx*d;s.y+=s.vy*d;s.z+=s.vz*d;s.r+=d*7;const g=level(s.x,s.z)+.06;if(s.y<g){s.y=g;s.vy=abs(s.vy)*.5}
  place9.position.set(s.x,s.y,s.z);place9.rotation.set(0,s.r,s.r*.6);place9.scale.setScalar(s.s*min(1,s.life*5));place9.updateMatrix();starMesh.setMatrixAt(n++,place9.matrix)}
 starMesh.count=n;starMesh.instanceMatrix.needsUpdate=true
}
const place9=new T.Object3D()
// Trois gouttes de la plaie, de temps en temps ; des perles claires si le sang est coupé.
function drip(p,z){
 const y=places[z]?.y??1.2,s=z.endsWith('G')?-1:z.endsWith('D')?1:.3
 for(let i=0;i<6;i++){const m=flecks[particleIndex++%flecks.length],h=p.h+(Math.random()-.5)*2;m.visible=true;m.position.set(p.x-.32*sin(p.h)+.3*s*cos(p.h),p.floor+y,p.z-.32*cos(p.h)-.3*s*sin(p.h));m.material=material(gore?i%2?0xa6091b:0xda1524:i%2?0xffffff:0xbfe6ff);m.userData={vx:-(.3+.7*Math.random())*sin(h),vz:-(.3+.7*Math.random())*cos(h),vy:.8+Math.random()*1.2,life:.95,size:.034+Math.random()*.02,blood:gore,stretch:1.7}}
 foley(520,180,.12,.12);p.flash=max(p.flash,.1)
}
// ---- Armes tombées -----------------------------------------------------------------------------------
const strayMax=4
function strayPad(){
 let pad=strays.find(s=>!s.model&&!s.flying);if(pad)return pad
 if(strays.length>=strayMax){pad=strays.reduce((x,y)=>x.born<y.born?x:y);if(pad.flying){const i=heap.indexOf(pad.flying);if(i>=0)heap.splice(i,1);pad.flying=null}rackDisplay(pad,'hands');return pad}
 const root=group(world),blade=group(root);groundMark(root);root.children[1].visible=root.children[2].visible=false;pad={x:0,z:0,floor:0,root,blade,initial:'hands',ready:0,turn:0,stray:true,wear:0,born:0};rackDisplay(pad,'hands');strays.push(pad);return pad
}
function settlePad(pad,x,z,turn){
 pad.x=x;pad.z=z;pad.floor=level(x,z);pad.turn=turn;pad.root.position.set(x,pad.floor,z);const [rx,rz]=groundTilt(x,z);pad.root.quaternion.setFromEuler(new T.Euler(rx,0,rz)).multiply(tq.setFromAxisAngle(up,turn))
 pad.blade.position.set(0,0,0);pad.blade.quaternion.identity();for(const c of pad.root.children)c.visible=true;pad.flying=null
}
// Fait lâcher l'arme : elle s'envole, retombe à deux ou trois pas, et n'importe qui peut la reprendre.
fight.unhand=(p,h,power=4)=>{
 if(!p.armed||p.weapon==='hands')return null
 const type=p.weapon,W=p.cloak.userData.scars.wear.value,id=joints.indexOf('arme'),shield=hasShield(p)&&!p.corps?.perdu.has('brasG');p.root.updateMatrixWorld(true);const at=p.sword.getWorldPosition(V()),q=p.sword.getWorldQuaternion(new T.Quaternion())
 equip(p,'hands');p.ecu=p.corps?.perdu.has('brasG')||p.gaucher?false:shield
 const pad=strayPad();rackDisplay(pad,type,p);Object.assign(pad,{born:t,ready:t+.75,owner:p,kept:false,wear:W[id]});W[id]=0
 const mid=lying[type][2],a0=h+(Math.random()-.5)*1.1,near=clamp(power/6,.35,1),v=[-sin(a0)*power*.62,3.4+1.4*near,-cos(a0)*power*.62]
 // Le point de chute est connu tout de suite : le rival peut y courir, et la partie simulée n'a pas besoin de l'image.
 const fly=2*v[1]/15;let x=clamp(at.x+v[0]*fly*1.15,-radius+.8,radius-.8),z=clamp(at.z+v[2]*fly*1.15,-radius+.8,radius-.8);const far=hypot(x,z)/(radius-.8);if(far>1){x/=far;z/=far}
 if(abs(level(x,z)-p.floor)>.5&&p.floor<.3){x=p.x;z=p.z}
 settlePad(pad,x,z,a0+1.1);clangDrop();if(R.software)return pad
 // Vol visible : le modèle quitte son support le temps de tomber.
 pad.root.children[1].visible=pad.root.children[2].visible=false;pad.model.position.set(0,0,mid);pad.model.rotation.set(0,0,0);const L=pad.model.children[0].geometry;L.computeBoundingBox();const s=L.boundingBox.getSize(V()).multiplyScalar(.5)
 const body=new T.Group();world.add(body);body.add(pad.model);at.addScaledVector(tv.set(0,0,-1).applyQuaternion(q),mid)
 pad.flying=toss(body,[s.x,s.y,s.z],at,q,[(x-at.x)/fly,v[1],(z-at.z)/fly],{owner:p,kind:'arme',spin:8,quoi:type});pad.flying.pad=pad;pad.flying.model=pad.model
 pad.flying.landed=o=>{if(o.f&&!(wire&&p!==a)){debris.reposer(pad,o);return}const dir=tv.set(0,0,-1).applyQuaternion(o.q),turn=atan2(-dir.x,-dir.z),P=o.g.position;heap.splice(heap.indexOf(o),1);world.remove(o.g);if(pad.flying!==o)return;pad.blade.add(pad.model);layDown(pad.model,type);if(wire&&p!==a)settlePad(pad,pad.x,pad.z,turn);else settlePad(pad,P.x,P.z,turn)}
 return pad
}
const clangDrop=()=>{fight.clink?.(1,'arme')}
// Une arme ramassée en plein vol finit son geste dans la main.
listeners.push((name,e)=>{
 if(name!=='take')return
 const {p,pad}=e,W=p.cloak.userData.scars.wear.value,id=joints.indexOf('arme');if(pad.flying){const i=heap.indexOf(pad.flying);if(i>=0){world.remove(heap[i].g);heap.splice(i,1)}pad.flying=null;pad.blade.add(pad.model)}
 const w=W[id];W[id]=pad.wear||0;pad.wear=w;if(pad.stray){pad.root.children[1].visible=pad.root.children[2].visible=true;pad.owner=null}
})
// Sans arme, le rival court chercher la plus proche.
fight.quest=(p,q)=>{
 p.quest9=null;if(wire||p.weapon!=='hands'||!p.gear||p.carry||p.k||fight.able(p,'loot')===false)return null
 let best=null,cost=16;for(const list of [strays,plinths])for(const o of list)if(o.model&&t>=o.ready-1){const c=dist(o,p)+7*abs(o.floor-p.floor)+(dist(o,q)<1.2?3:0);if(c<cost){cost=c;best=o}}
 return p.quest9=best
}
// L'arme qui sera prise s'entoure d'un anneau, les autres jettent un éclat à tour de rôle.
let halo=null,sheen=null
if(!R.software){halo=new T.Mesh(new T.RingGeometry(.9,1,48).rotateX(-PI/2),new T.MeshBasicMaterial({color:0xffe28a,transparent:true,opacity:.9,depthWrite:false}));halo.visible=false;world.add(halo);sheen=new T.Sprite(new T.SpriteMaterial({map:softDot(),color:0xfff6d8,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));sheen.visible=false;world.add(sheen)}
function lureStep(){
 if(!halo)return
 const s=selection;halo.visible=!!s&&!a.k&&!roam.active;if(s){halo.position.set(s.x,s.floor+.04,s.z);halo.scale.setScalar(.98+.07*sin(t*6))}
 const list=[...plinths,...strays].filter(p=>p.root.visible&&!p.flying&&p.model),u=t%1.5,o=list[Math.floor(t/1.5)%(list.length||1)];sheen.visible=!!o&&u<.6&&!roam.active
 if(sheen.visible){const k=sin(PI*u/.6);sheen.position.set(o.x-sin(o.turn||0)*mix(.4,-.7,u/.6),o.floor+.13,o.z-cos(o.turn||0)*mix(.4,-.7,u/.6));sheen.scale.setScalar(.07+.5*k)}
}
// ---- À l'écoute --------------------------------------------------------------------------------------
listeners.push((name,e)=>{
 if(name==='round'||name==='town'){sweepHeap();stars9.length=0;for(const s of strays){s.flying=null;s.ready=0;if(s.model&&s.model.parent!==s.blade)s.blade.add(s.model);rackDisplay(s,'hands')}for(const p of plinths)p.wear=0}
 if(name==='mend'){
  const p=e.p,S=p.cloak.userData.scars,armed=p.armed;p.hangs={};p.lean9=0;sweepHeap(p);for(const s of strays)if(s.owner===p&&!wire){if(s.model&&s.model.parent!==s.blade)s.blade.add(s.model);rackDisplay(s,'hands');s.owner=null}
  for(let i=0;i<boned;i++)setJoint(p,joints[i],identity);wear(p,p.outfit,p.gear);p.armed=armed
  S.count.value=0;S.i=-1;S.wear.value.fill(0);p.cape.tear?.(0);p.plume.visible=true;p.plume.rotation.z=0;p.worn.heaume.m.rotation.z=0;p.eyes.rotation.z=0
  for(const o of [...p.hands,...p.legs]){o.nu=o.perdu=o.bande=false;o.decouvert=null;if(o.cap)o.cap.visible=false;for(const m of o.skin){m.material=p.skinMat;if(m.entier10){m.geometry=m.entier10;m.entier10=null}}} // entier10 : la forme d'avant la coupe (saignee.js)
  for(const z in p.notches||{})for(const m of p.notches[z])m.visible=false
 }
 if(name==='dent'&&e.p.hangs){
  const {p,z}=e,W=p.cloak.userData.scars.wear.value
  if(e.q&&e.weapon in weaponStats){const w=e.q.cloak.userData.scars.wear.value,i=joints.indexOf('arme');w[i]=min(1,w[i]+(z==='ecu'?.07:.045))}
  if(z==='ecu'){const i=joints.indexOf('ecu');W[i]=min(.9,W[i]+.06*e.load);scar(p,'ecu',e.load,e);return}
  if(p.outfit!=='armure')return
  const c=p.corps,k=c.fer[z]/places[z].fer;grime(p)
  if(k>0){const o=platesOf(z),list=z==='tete'?['heaume']:z==='torse'?['plastron']:z.startsWith('bras')?[o.fall[0][0],o.fall[1][0]]:[o.hang,o.fall[1][0],o.fall[0][0]];scar(p,list[Math.floor(e.was*3)%list.length],e.load,e);if(k<.55&&z!=='tete')hangPlate(p,z)}
  if(z==='tete')hurtHead(p,e)
 }
 if(name==='bare')stripFer(e.p,e.z,e)
 if(name==='shield'&&e.p.worn?.ecu)shed(e.p,e.p.worn.ecu.m,null,e.p.worn.ecu.m,e,2.4)
 if(name==='cut'){notch(e.p,e.z,e.n);if(!R.software)starBurst(e.p.x,e.p.floor+places[e.z].y,e.p.z,3,2)}
 if(name==='lost')loseLimb(e.p,e.z,e)
 if(name==='drip')drip(e.p,e.z)
 if(name==='gore')for(const p of fighters)if(p.corps){for(const z of members){dressLimb(p,z);if(p.notches?.[z])notch(p,z,p.corps.perdu.has(z)?0:p.corps.coups[z])}if(!e.on)for(const o of heap)if(o.kind==='membre')o.life=min(o.life,.3)}
 // La cape se déchire avec la vie qui s'en va, seulement sous les coups qui coupent.
 if(name==='hit'&&e.p.cape?.visible&&e.kind==='hit'&&(e.q.weapon==='spear'||blades.has(e.q.weapon))&&e.p.cape.tear){const k=Math.round((typeof misere==='function'?misere(e.p):clamp((1-e.p.hp/maxHP)*1.15))*6)/6;if(k>e.p.cape.torn)e.p.cape.tear(k)}
 if(name==='tick'){
  for(const p of fighters)if(p.hangs){hangStep(p,e.d);if(p.lean9)p.plume.rotation.z=mix(p.plume.rotation.z,p.lean9,min(1,e.d*9))}
  heapStep(e.d);starStep(e.d)
 }
 if(name==='draw')lureStep()
})
// ---- Duel en direct : l'arme tombée appartient à son chevalier ------------------------------------------
tells.push(o=>{const s=strays.find(s=>s.owner===a&&s.model);o.l=s?[+s.x.toFixed(1),+s.z.toFixed(1),Object.keys(weaponStats).indexOf(s.type)]:0})
hears.push(d=>{
 const mine=strays.find(s=>s.owner===b&&s.model),L=Array.isArray(d.l)&&finite(d.l[0],30)&&finite(d.l[1],30)?d.l:null,type=L&&Object.keys(weaponStats)[L[2]]
 if(L&&type&&type!=='hands'){if(!mine){if(b.weapon===type){fight.unhand(b,b.h+PI,4);const s=strays.find(s=>s.owner===b&&s.model);if(s&&!s.flying)settlePad(s,L[0],L[1],s.turn)}else{const s=strayPad();rackDisplay(s,type,b);Object.assign(s,{born:t,owner:b});settlePad(s,L[0],L[1],b.h)}}
  else if(!mine.flying&&hypot(mine.x-L[0],mine.z-L[1])>.12)settlePad(mine,L[0],L[1],mine.turn);else if(mine.flying){mine.x=L[0];mine.z=L[1]}
  const s=strays.find(s=>s.owner===b&&s.model);if(s)s.kept=true} // visible, mais seul son chevalier la reprend
 else if(mine){if(mine.flying){const i=heap.indexOf(mine.flying);if(i>=0){world.remove(heap[i].g);heap.splice(i,1)}mine.flying=null;mine.blade.add(mine.model)}rackDisplay(mine,'hands');mine.owner=null}
})
for(const p of fighters)mend(p) // le jeu a déjà commencé quand les modules arrivent
//@@ masse.js
'use strict'
// Le marteau. Lent, mais tout le monde l'entend venir. Maintenir Frappe lève la masse : un cercle au sol annonce la portée de l'onde
// et grandit avec l'effort. Relâcher la fait tomber : sous la masse, les plaques sautent ; plus loin, l'onde court sur le sable,
// étourdit, et s'esquive au passage. Elle ne monte ni ne descend une terrasse.
const waves=[],dustMax=90,waveSpeed=10.5,waveReach=c=>2.7+1.7*c
let warnRing=null,shockRing=null,puffs=null,cracks=[],crackNo=0
if(!R.software){
 const paint=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,side:T.DoubleSide})
 warnRing=new T.Group();warnRing.add(new T.Mesh(new T.RingGeometry(.95,1,64).rotateX(-PI/2),paint(0xff9a2e,.95)),new T.Mesh(new T.CircleGeometry(1,48).rotateX(-PI/2),paint(0xffb347,.2)));warnRing.visible=false;world.add(warnRing)
 shockRing=new T.Mesh(new T.RingGeometry(.8,1,72,3).rotateX(-PI/2),paint(0xfff0cf,.8));shockRing.visible=false;world.add(shockRing)
 // Volutes de sable : des taches douces, toujours face à la caméra, en un seul appel de dessin.
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(dustMax*3),3));g.setAttribute('puffy',new T.BufferAttribute(new Float32Array(dustMax*2),2));g.setDrawRange(0,0)
 puffs=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{map:{value:softDot()},tall:{value:800}},
  vertexShader:'attribute vec2 puffy;uniform float tall;varying float vA;void main(){vA=puffy.y;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(tall*.5,puffy.x*tall*projectionMatrix[1][1]/max(.3,-p.z));}',
  fragmentShader:'uniform sampler2D map;varying float vA;void main(){float k=texture2D(map,gl_PointCoord).a;vec2 q=gl_PointCoord-.5;vec3 c=mix(vec3(.93,.74,.5),vec3(.74,.5,.29),smoothstep(-.15,.4,q.y));gl_FragColor=vec4(c,k*vA);\n#include <colorspace_fragment>\n}'}));puffs.frustumCulled=false;puffs.renderOrder=2;world.add(puffs)
 // Étoile de fissures : des éclairs sombres partent du point d'impact.
 const star=()=>{const v=[],r=dice(cracks.length*31+7);for(let i=0;i<11;i++){let h=i/11*tau+r(-.2,.2),x=.12*sin(h),z=.12*cos(h),w=.07;const L=r(.6,1.35),n=4;for(let k=0;k<n;k++){const u=h+r(-.5,.5),X=x+sin(u)*L/n,Z=z+cos(u)*L/n,W=w*.6,px=cos(u),pz=-sin(u);v.push(x-px*w/2,0,z-pz*w/2,X-px*W/2,0,Z-pz*W/2,x+px*w/2,0,z+pz*w/2,x+px*w/2,0,z+pz*w/2,X-px*W/2,0,Z-pz*W/2,X+px*W/2,0,Z+pz*W/2);x=X;z=Z;w=W}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));const m=new T.Mesh(g,paint(0x4a2616,.8));m.visible=false;m.renderOrder=1;world.add(m);return m}
 for(let i=0;i<3;i++)cracks.push(star())
}
const dustBits=[]
function dustUp(x,y,z,vx,vy,vz,s,life=.7){if(!puffs)return;if(dustBits.length>=dustMax)dustBits.shift();dustBits.push({x,y,z,vx,vy,vz,s,life,full:life,r:Math.random()*6})}
const underHammer=p=>({x:p.x-1.18*sin(p.h),z:p.z-1.18*cos(p.h)})
function slam(p){
 const o=underHammer(p),c=p.charge||0,q=other(p),floor=level(o.x,o.z);p.done=true
 waves.push({p,x:o.x,z:o.z,floor,r:.3,far:waveReach(c)*(1-.42*(fight.mou?.(p)||0)),charge:c,hit:false});signal('slam',{p,charge:c})
 fight.boom?.(c)||(tone(92,30,.6,'triangle',.4),foley(420,70,.5,.5));hitStop=.05+.03*c;cheer(.8+c*.6);if(typeof jolt==='function')jolt(p.h,1.3+1.5*c)
 for(let i=0;i<20;i++){const h=i/20*tau,v=1.6+Math.random()*1.6;dustUp(o.x+.3*sin(h),floor+.12,o.z+.3*cos(h),v*sin(h),1.1+Math.random()*1.7,v*cos(h),.13+.13*Math.random(),.6+.3*Math.random())}
 burst({x:o.x,z:o.z,floor,h:p.h},p.h,'dust')
 if(cracks.length){const m=cracks[crackNo++%cracks.length],[rx,rz]=groundTilt(o.x,o.z);m.visible=true;m.position.set(o.x,floor+.034,o.z);m.rotation.set(rx,Math.random()*6,rz);m.scale.setScalar(.75+.55*c);m.userData.life=6}
 // Sous la masse : le coup de plein fouet. L'onde épargne alors celui qui vient de le prendre.
 if(!q.air&&abs(q.floor-floor)<.6&&hypot(q.x-o.x,q.z-o.z)<1.2&&!evading(q)){waves.at(-1).hit=true;impact(q,angle(p,q),8.6,false,'hit')}
}
function waveStep(d){
 for(let i=waves.length-1;i>=0;i--){
  const w=waves[i],q=other(w.p);w.r+=waveSpeed*d*(1.15-.5*w.r/w.far)
  const L=hypot(q.x-w.x,q.z-w.z)
  if(!w.hit&&w.r>=L-.35&&L<=w.far){w.hit=true
   if(!evading(q)&&!q.air&&q.k!=='fall'&&abs(q.floor-w.floor)<.45&&!closing){const h=atan2(w.x-q.x,w.z-q.z);w.p.wave=Math.round(3+4*w.charge);q.daze=.5+.35*w.charge;if(impact(q,h,4.6,false,'onde')){q.sonne=t+.9+.5*w.charge;q.balance=min(q.balance,3)}else q.daze=0}}
  if(puffs)for(let k=0;k<3;k++){const h=Math.random()*tau;dustUp(w.x+w.r*sin(h),w.floor+.08,w.z+w.r*cos(h),1.1*sin(h),.9+Math.random()*.7,1.1*cos(h),.09+.08*Math.random(),.45)}
  if(w.r>w.far)waves.splice(i,1)
 }
}
listeners.push((name,e)=>{
 if(name==='round'||name==='town'){waves.length=dustBits.length=0;if(puffs)puffs.geometry.setDrawRange(0,0);for(const m of cracks)m.visible=false;if(warnRing)warnRing.visible=shockRing.visible=false}
 if(name!=='tick')return
 let warn=null
 for(const p of fighters)if(p.k==='hit'&&p.geste==='appuye'&&p.weapon==='hammer'&&!p.done){if(p.u>=.46)slam(p);else if(p.held||p.u>.12)warn=p}
 waveStep(e.d);if(!warnRing)return
 warnRing.visible=!!warn;if(warn){const o=underHammer(warn),R0=waveReach(warn.charge||0)*(1-.42*(1-(fight.fonce?.(warn)??1))),[rx,rz]=groundTilt(o.x,o.z);warnRing.position.set(o.x,level(o.x,o.z)+.05,o.z);warnRing.rotation.set(rx,0,rz);warnRing.scale.setScalar(R0);warnRing.children[0].material.opacity=.65+.3*sin(t*(14+14*(warn.charge||0)));warnRing.children[1].scale.setScalar(max(.01,warn.held?warn.charge:1));warnRing.children[1].material.color.setHex(warn.charge>=1?0xff6a2a:0xffb347)}
 const w=waves.at(-1);shockRing.visible=!!w;if(w){shockRing.position.set(w.x,w.floor+.06,w.z);shockRing.scale.setScalar(w.r);shockRing.material.opacity=.85*(1-w.r/w.far)}
 for(const m of cracks)if(m.visible){m.userData.life-=e.d;m.material.opacity=.8*clamp(m.userData.life);if(m.userData.life<=0)m.visible=false}
 if(!dustBits.length&&!puffs.geometry.drawRange.count)return
 let n=0;for(let i=dustBits.length-1;i>=0;i--){const s=dustBits[i];s.life-=e.d;if(s.life<=0){dustBits.splice(i,1);continue}const k=Math.exp(-3*e.d);s.vx*=k;s.vz*=k;s.vy-=2.2*e.d;s.x+=s.vx*e.d;s.y=max(level(s.x,s.z)+.03,s.y+s.vy*e.d);s.z+=s.vz*e.d
  const u=1-s.life/s.full,{position:P,puffy:Q}=puffs.geometry.attributes;P.setXYZ(n,s.x,s.y+s.s*.6,s.z);Q.setXY(n++,s.s*(2.2+4.2*u),.62*min(1,u*9)*(1-u)**1.2)}
 const G=puffs.geometry;G.setDrawRange(0,n);G.attributes.position.needsUpdate=G.attributes.puffy.needsUpdate=true;puffs.material.uniforms.tall.value=R.domElement.height
})
//@@ bruits.js
'use strict'
// Les bruits du fer. Un corps nu rend un son mat, une armure sonne, et chaque arme a sa voix. Rien n'est enregistré :
// chaque choc est fabriqué sur le moment, avec de légers écarts, et deux chocs de suite ne se ressemblent jamais.
// Voix d'une arme : hauteur de l'acier, longueur de la résonance, poids du coup, tranchant.
const voices={hands:{hz:300,ring:.1,weight:.45,edge:0},sword:{hz:1180,ring:.3,weight:.5,edge:1},sun:{hz:1420,ring:.46,weight:.55,edge:1.1},spear:{hz:1690,ring:.2,weight:.4,edge:.7},axe:{hz:760,ring:.26,weight:.8,edge:.9},hammer:{hz:270,ring:.55,weight:1.25,edge:0}}
// Voix d'une pièce d'armure : le casque chante, le plastron gronde, les membres claquent. L'écu est de bois cerclé.
const shells={tete:{k:.82,ring:1.7,amp:1.1},torse:{k:.6,ring:1.05,amp:1.1},bras:{k:1.12,ring:.7,amp:.9},jambe:{k:.95,ring:.62,amp:.9},ecu:{k:.48,ring:.5,amp:1}}
const chords=[[1,2.76,5.4],[1,2.32,4.25],[1,2.94,4.8],[1,1.98,3.62]] // partiels d'une tôle : jamais des harmoniques justes
let lastChord=-1,lastSound=null
const near9=(x,k=.06)=>x*(1+(Math.random()*2-1)*k)
// Décrit un choc, sans le jouer : matière, hauteur, résonance. Les tests lisent cette description.
function timbre(weapon,zone,nu,worn=0,kind='hit'){
 const v=voices[kind==='hit'?weapon:'hands']||voices.hands,s=shells[zone==='tete'||zone==='torse'||zone==='ecu'?zone:zone?.startsWith('bras')?'bras':'jambe']
 const n=chords.length,c=lastChord=(lastChord+1+Math.floor(Math.random()*(n-1)))%n // jamais deux fois la même tôle de suite
 // Une plaque usée sonne plus bas et plus court : elle est fendue.
 return nu?{matter:'mat',hz:near9(kind==='kick'?150:205-62*v.weight),ring:.09+.05*v.weight,weight:v.weight,edge:kind==='hit'?v.edge:0,chord:c}:{matter:zone==='ecu'?'bois':'metal',hz:near9(v.hz*s.k*(1-.22*worn)),ring:v.ring*s.ring*(1-.45*worn),weight:v.weight,edge:kind==='hit'?v.edge:0,amp:s.amp,rattle:worn>.4?worn:0,chord:c}
}
function play9(o,vol=1){
 lastSound=o;if(!audioOn())return
 const w=o.weight
 if(o.matter==='mat'){
  // Chair : un coup sourd, une claque, et pour une lame un sifflement bref. Quatre dosages, jamais le même deux fois de suite ;
  // le ventre du coup reste assez haut pour s'entendre sur les petits haut-parleurs d'une tablette.
  const [k,slap,dry]=[[1,1,1],[.86,1.3,.7],[1.17,.78,1.3],[.94,1.55,1.05]][o.chord]
  tone(o.hz*k,62,.13+.09*w,'triangle',.3*vol*(.7+.5*w));foley(near9(520*slap,.1),170,(.09+.05*w)/dry,.5*vol*dry);foley(near9(1500*slap,.15),500,.045,.2*vol*dry);if(o.edge)foley(near9(4300,.14),1500,.1*k,.14*o.edge*vol);return
 }
 const wood=o.matter==='bois';chords[o.chord].forEach((k,i)=>{const f=near9(o.hz*k,.012);if(f<9000)tone(f,f*.985,max(.05,o.ring*(1-.24*i)),i?'sine':'triangle',(wood?.05:.1)*vol*o.amp*(w>1?1.25:1)/(1+i*(w>1?.25:.8)))})
 foley(near9(wood?620:3100,.12),wood?170:700,wood?.13:.07,(wood?.4:.27)*vol);tone(near9(wood?165:125),52,.1+.12*w,'sine',min(.2,.24*w)*vol+.05)
 if(o.edge&&!wood)foley(near9(6200,.1),3600,.09,.07*o.edge*vol)
 // Plaque branlante : deux petits cliquetis après le choc.
 if(o.rattle)for(const d of [70,135])later(()=>{const f=near9(1900,.2);tone(f,f*.97,.05,'triangle',.035*o.rattle);foley(4200,2400,.03,.05*o.rattle)},d)
}
fight.knock=(p,q,kind,spot)=>{
 const c=p.corps;if(!c)return false
 if(!spot){ // coup arrêté par la garde
  const bare=!hasShield(p)&&!p.armed;play9(bare?timbre(q.weapon,'brasG',c.fer.brasG<=0||typeof poings26==='object'&&!poings26.couvert(p,'brasG'),0,kind):timbre(q.weapon,'ecu',false,0,kind),bare?.8:1);if(!bare&&kind==='hit'&&voices[q.weapon].edge)clangRing(q.weapon);return true
 }
 const f=c.fer[spot.z]/places[spot.z].fer;play9(timbre(q.weapon,spot.z,spot.nu,1-f,kind));return true
}
const clangRing=w=>{const f=near9(voices[w].hz*1.35);tone(f,f*.97,.24,'triangle',.06);tone(f*1.71,f*1.69,.3,'sine',.045)}
// L'air fendu : court et haut pour l'épée, long et grave pour la masse.
fight.swish=p=>{const v=voices[p.weapon],g=p.geste?gestes[p.geste].d:1;foley(near9(3300-1650*v.weight),near9(260),.15+.1*v.weight*g,.2+.16*v.weight);return true}
// Le fer qui tombe au sol.
fight.clink=(force=1,kind='plaque')=>{if(!audioOn())return;if(kind==='membre'){foley(300,110,.09,.2*force);return}const f=near9(kind==='arme'?1350:940,.16);chords[Math.floor(Math.random()*4)].forEach((k,i)=>tone(f*k,f*k*.98,(kind==='arme'?.26:.15)/(1+i*.5),i?'sine':'triangle',.075*force/(1+i)));foley(2600,700,.05,.1*force)}
// La masse qui frappe le sol : le ventre d'abord, puis le sable et le métal.
fight.boom=c=>{if(!audioOn())return true;tone(near9(96),30,.62+.3*c,'sine',.36);tone(near9(190),52,.3,'triangle',.24);foley(near9(420),80,.5+.2*c,.5);foley(1500,240,.3,.26);later(()=>foley(700,200,.6,.12+.08*c),90);for(const k of [1,2.4,3.9])tone(near9(210*k,.02),200*k,.5/k+.15,'triangle',.05);return true}
//@@ pas.js
'use strict'
// Les pas. Aucun n'est enregistré, aucun ne revient à l'identique : la semelle, la maille et les plaques sont des grains de son
// forgés sur place, tirés au sort, puis refaits à mesure qu'on les use. Un pas, c'est un talon puis une pointe, sur le sol que dessine
// la ville (paves.js), et par-dessus, de temps en temps, ce que porte le chevalier. Quand on marche longtemps, tout cela s'efface.

// ---- Le grenier : des grains de son, forgés au premier besoin ------------------------------------
const grenier=(()=>{
 const F=32000,{sin,cos,max,min,abs,floor,random,round,ceil,sqrt,exp,PI}=Math,tau=2*PI,moules={},sacs={},al=(a,b)=>a+(b-a)*random(),chance=k=>random()<k,toile=d=>new Float32Array(ceil(d*F))
 // Une note amortie, par récurrence : la voix d'un corps heurté. q : début, f : hauteur, a : amortissement (s), k : force.
 const mode=(x,q,f,a,k)=>{const w=tau*f/F,r=exp(-1/(a*F)),c=2*r*cos(w),d=r*r,i0=max(0,round(q*F)),n=min(x.length,i0+ceil(a*F*7));let p=0,s=k*r*sin(w);for(let i=i0;i<n;i++){x[i]+=p;const y=c*s-d*p;p=s;s=y}}
 // Un souffle : du bruit entre deux hauteurs (lo, hi), qui monte en a et retombe en d secondes. Avec n, ce sont des grains épars, n par seconde.
 const souffle=(x,q,{a=.002,d=.03,lo=300,hi=4000,k=1,n=0,rude=0})=>{
  const A=1-exp(-tau*hi/F),B=1-exp(-tau*lo/F),r=exp(-1/(d*F)),m=max(1,round(a*F)),i0=max(0,round(q*F)),fin=min(x.length,i0+m+ceil(d*F*7)),seuil=n/F,fort=n?sqrt(1/max(seuil,.002))*.8:1;let l=0,h=0,b=0,e=1,ph=6*random(),gris=1
  for(let i=i0;i<fin;i++){const u=i-i0,v=u<m?u/m:(e*=r);if(rude){ph+=tau*rude/F*(.7+.6*random());gris=.35+.65*max(0,sin(ph))}const o=n?(random()<seuil?(random()*2-1)*fort:0):random()*2-1;l+=A*(o*v*gris-l);h+=A*(l-h);b+=B*(h-b);x[i]+=k*(h-b)}}
 // Une masse : un sinus qui descend, le poids du pied. Une bulle : un sinus qui monte, l'eau qui se referme.
 const glisse=(x,q,f0,f1,a,k,g=.25)=>{const r=exp(-1/(a*F)),v=exp(-1/(a*g*F)),i0=max(0,round(q*F)),n=min(x.length,i0+ceil(a*F*6));let p=0,e=k,d=1;for(let i=i0;i<n;i++){d*=v;e*=r;p+=tau*(f1+(f0-f1)*d)/F;x[i]+=e*sin(p)*min(1,(i-i0)/24)}}
 const masse=(x,q,f0,f1,a,k)=>glisse(x,q,f0,f1,a,k),bulle=(x,q,f,a,k)=>glisse(x,q,f,f*al(1.25,1.7),a,k,1.6)
 // Même force à l'oreille pour tous les grains d'une sorte : on mesure l'énergie sans le grave, que la tablette ne rend pas.
 const doser=(x,v)=>{const A=1-exp(-tau*420/F);let l=0,e=0,haut=0;for(const s of x){l+=A*(s-l);const y=s-l*.8;e+=y*y}const k=v/sqrt(e/(F*.1)+1e-9),n=x.length,f=min(n>>2,190);for(let i=0;i<n;i++){x[i]*=k*(n-i<f?(n-i)/f:1);haut=max(haut,abs(x[i]))}if(haut>.95)for(let i=0;i<n;i++)x[i]*=.95/haut;return x}
 const forger=k=>{const m=moules[k],x=toile(m.d);m.f(x);return doser(x,m.v)}
 // Le sac d'une sorte de grain : n tirages différents. Jamais deux fois de suite le même, et le plus vieux est refait de temps en temps.
 const sac=k=>sacs[k]??={g:[],der:-1,tour:0,vieux:0}
 const choisir=k=>{const s=sac(k),n=moules[k].n;let i=floor(random()*(s.der<0?n:n-1));if(s.der>=0&&i>=s.der)i++;s.der=i;return i}
 const crus={} // des grains forgés d'avance, avant même que le son soit ouvert
 const prendre=(k,i,calme=true)=>{const s=sac(k),m=moules[k];if(calme&&++s.tour>11&&(R.software||crus[k]?.length)){s.tour=0;s.vieux=(s.vieux+1)%m.n;s.g[s.vieux]=null}return s.g[i]??=(()=>{const x=crus[k]?.pop()||forger(k),b=sound.createBuffer(1,x.length,F);b.copyToChannel?b.copyToChannel(x,0):b.getChannelData(0).set(x);return b})()}
 // Une voix : une source et son volume, débranchés dès qu'ils se taisent.
 const G={F,moules,al,chance,mode,souffle,masse,bulle,glisse,forger,choisir,vives:0,nees:0,
  mouler(k,d,v,n,f){moules[k]={d,v,n,f}},
  // Un grain de plus en réserve pour ce bruit-là, s'il en manque : vrai si l'on vient d'en forger un (aisance.js, au menu).
  garnir(k){const m=moules[k];if(!m||(crus[k]?.length||0)>=m.n-(sacs[k]?.g.filter(Boolean).length||0)+1)return false;(crus[k]??=[]).push(forger(k));return true}, // de quoi remplir le sac, et un grain neuf pour remplacer le plus usé
  voix(k,{i=choisir(k),g=1,v=1,q=0,vers=master,echo=null,calme}={}){
   if(!audioOn()||G.vives>22)return null
   const s=sound.createBufferSource(),n=sound.createGain();s.buffer=prendre(k,i,calme);s.playbackRate.value=v;n.gain.value=g;s.connect(n);n.connect(vers);if(echo)n.connect(echo)
   G.vives++;G.nees+=2;s.onended=()=>{G.vives--;s.disconnect();n.disconnect()};s.start(sound.currentTime+max(0,q));return s}}
 return G
})()

// ---- Les moules ----------------------------------------------------------------------------------
{
 const {mouler,mode,souffle,masse,bulle,al,chance}=grenier,va=(k,e=.5)=>k*al(1-e,1+e) // aucun grain n'a le même dosage que son voisin
 // La pierre ne chante pas : c'est la semelle qui claque. Un corps court, un clic, un peu de gravier.
 const pave=(x,q=0,k=1)=>{const b=al(160,246);mode(x,q,b,al(.015,.024),va(.62*k));mode(x,q,b*al(2,2.8),al(.009,.015),va(.8*k));mode(x,q,al(800,1420),al(.005,.009),va(.7*k,.6));mode(x,q,al(1700,2900),al(.0024,.0044),va(.46*k,.7));souffle(x,q,{a:.0004,d:al(.0018,.0036),lo:1300,hi:al(4200,7000),k:va(1.9*k,.6)});masse(x,q,al(118,140),70,.017,va(.42*k))}
 const arete=(x,q,k)=>{mode(x,q,al(700,1900),al(.004,.008),k);souffle(x,q,{a:.0003,d:.0018,lo:1600,hi:6000,k:k*1.1})} // l'arête d'une pierre voisine
 mouler('paveT',.15,.07,8,x=>{pave(x);souffle(x,.002,{a:.006,d:al(.01,.032),lo:1700,hi:5600,k:va(1.2,.85),n:900});if(chance(.62))arete(x,al(.008,.03),al(.2,.65))})
 mouler('paveP',.13,.045,8,x=>{const b=al(230,372);mode(x,0,b,al(.008,.013),va(.6));mode(x,0,al(960,1900),al(.004,.007),va(.55,.7));souffle(x,0,{a:.0008,d:al(.002,.004),lo:1200,hi:5200,k:va(.9,.7)});souffle(x,.003,{a:al(.005,.018),d:al(.014,.038),lo:1300,hi:al(3600,5600),k:va(1.5,.7),n:al(1000,2200)});if(chance(.42))arete(x,al(.01,.042),al(.15,.45))})
 mouler('galetT',.16,.07,7,x=>{pave(x,0,al(.7,1));let q=0;for(let i=0,n=2+floor(al(0,2.9));i<n;i++)arete(x,q+=al(.007,.026),al(.25,.9))})
 mouler('galetP',.15,.05,7,x=>{let q=0;mode(x,0,al(220,350),.011,va(.6));for(let i=0,n=2+floor(al(0,2.9));i<n;i++){arete(x,q,al(.25,.8));q+=al(.008,.03)}souffle(x,.004,{a:.01,d:.026,lo:1200,hi:4600,k:va(1,.7),n:1100})})
 mouler('dalleT',.17,.068,8,x=>{const b=al(134,200);mode(x,0,b,al(.018,.032),va(.7));mode(x,0,b*al(2.6,3.3),al(.011,.017),va(.9));mode(x,0,al(560,920),al(.009,.014),va(.8,.6));mode(x,0,al(1250,2150),al(.0035,.006),va(.5,.7));souffle(x,0,{a:.0004,d:al(.0022,.004),lo:1000,hi:al(3600,5600),k:va(1.5,.6)});masse(x,0,al(108,128),62,.02,va(.5))})
 mouler('dalleP',.12,.042,8,x=>{mode(x,0,al(200,320),al(.01,.015),va(.7));mode(x,0,al(700,1250),al(.005,.009),va(.6,.6));souffle(x,0,{a:.0007,d:al(.002,.0036),lo:1100,hi:4600,k:va(.8,.7)});souffle(x,.003,{a:al(.004,.014),d:al(.009,.026),lo:1100,hi:3900,k:va(.6,.8)})})
 // Le bois est une caisse : quatre modes, plus graves et plus longs quand il n'y a que du vide dessous.
 const planche=(x,b,k,q=0)=>{mode(x,q,b,al(.03,.06)*k,va(.85,.65));mode(x,q,b*al(1.8,2.55),al(.02,.044)*k,va(.9,.65));mode(x,q,b*al(2.9,4.3),al(.012,.026)*k,va(1,.7));mode(x,q,b*al(4.8,7.6),al(.006,.015)*k,va(.8,.8));mode(x,q,al(1200,2600),al(.002,.005),va(.36,.85))} // selon l'endroit où tombe le pied, un mode sonne et l'autre se tait
 Object.assign(grenier,{planche,arete});mouler('boisT',.24,.07,8,x=>{planche(x,al(98,176),1);souffle(x,0,{a:.0008,d:al(.0022,.006),lo:450,hi:al(1900,4200),k:va(1.3,.75)});masse(x,0,95,58,.028,va(.42))})
 mouler('boisP',.17,.043,8,x=>{planche(x,al(160,255),.62);souffle(x,.002,{a:al(.004,.013),d:al(.01,.03),lo:650,hi:3000,k:va(.6,.8)})})
 mouler('creuxT',.34,.074,8,x=>{const b=al(72,110);planche(x,b,1.6);mode(x,.001,al(200,285),al(.04,.06),va(.6));souffle(x,0,{a:.001,d:.004,lo:400,hi:al(1900,3200),k:va(.95,.6)});if(chance(.42)){const q=al(.012,.04);mode(x,q,al(360,680),.012,al(.2,.5));souffle(x,q,{a:.0006,d:.003,lo:600,hi:3000,k:.4})}})
 mouler('creuxP',.24,.046,8,x=>{planche(x,al(114,186),1.05);souffle(x,.002,{a:al(.004,.011),d:al(.012,.026),lo:600,hi:2800,k:va(.55,.8)})})
 mouler('grince',.24,.02,6,x=>{let q=.01,p=al(.011,.017);const f=al(430,720);while(q<.2){mode(x,q,f*al(.97,1.03),.005,.5);mode(x,q,f*2.7,.0028,.3);q+=p*=al(.93,1.02)}}) // une planche qui se plaint
 mouler('tapisT',.13,.026,7,x=>{masse(x,0,al(100,118),60,.021,va(.8,.3));souffle(x,0,{a:.003,d:al(.012,.02),lo:100,hi:al(420,640),k:va(3)});souffle(x,.004,{a:.01,d:al(.018,.034),lo:1100,hi:2800,k:va(.2,.7)});mode(x,.001,al(112,150),.026,va(.24))})
 mouler('tapisP',.12,.018,7,x=>{masse(x,0,122,76,.013,va(.4));souffle(x,0,{a:al(.004,.009),d:al(.014,.026),lo:110,hi:al(520,800),k:va(2.4)});souffle(x,.004,{a:.012,d:al(.016,.032),lo:1200,hi:3000,k:va(.24,.7)})})
 mouler('terreT',.17,.044,8,x=>{masse(x,0,al(114,136),62,.024,va(.8,.35));souffle(x,0,{a:.0014,d:al(.01,.022),lo:140,hi:al(760,1200),k:va(2.9)});souffle(x,.004,{a:.005,d:al(.02,.05),lo:700,hi:3000,k:va(1.6,.8),n:al(180,360)})})
 mouler('terreP',.17,.033,8,x=>{masse(x,0,140,86,.013,va(.3));souffle(x,0,{a:al(.005,.014),d:al(.018,.04),lo:240,hi:al(1150,1900),k:va(1.5)});souffle(x,.005,{a:al(.006,.016),d:al(.026,.05),lo:800,hi:3200,k:va(1.6,.75),n:al(240,480)})})
 // L'herbe se froisse, le sable coule : des milliers de petits chocs, serrés ou épars.
 mouler('herbeT',.24,.034,8,x=>{masse(x,0,al(94,110),60,.02,va(.4));souffle(x,0,{a:.006,d:al(.015,.026),lo:110,hi:al(520,800),k:va(1.3)});souffle(x,.002,{a:al(.01,.026),d:al(.028,.062),lo:al(900,1500),hi:al(3000,4700),k:va(1.7),n:al(900,2100)})})
 mouler('herbeP',.26,.03,8,x=>{souffle(x,0,{a:al(.016,.046),d:al(.03,.066),lo:al(1000,1700),hi:al(3300,5000),k:va(1.8,.35),n:al(700,1700)});for(let i=0,n=floor(al(0,4.9));i<n;i++)souffle(x,al(.01,.1),{a:.0003,d:al(.0009,.0024),lo:1400,hi:5200,k:al(.3,1.1)})})
 mouler('sableT',.19,.042,8,x=>{masse(x,0,al(88,102),56,.02,va(.34));souffle(x,0,{a:.002,d:al(.01,.018),lo:130,hi:al(620,980),k:va(1.2)});souffle(x,.001,{a:al(.004,.013),d:al(.02,.046),lo:al(420,620),hi:al(2900,4300),k:va(1.7,.35),n:al(3600,6400)})})
 mouler('sableP',.24,.034,8,x=>{souffle(x,0,{a:al(.01,.03),d:al(.026,.064),lo:al(560,900),hi:al(2700,4200),k:va(1.7,.35),n:al(2000,5200)})})
 // L'eau : la gifle, puis les bulles qui remontent. La boue : la même chose, étouffée, qui colle au pied.
 mouler('eauT',.28,.052,7,x=>{masse(x,0,142,74,.018,va(.36));souffle(x,0,{a:al(.002,.005),d:al(.028,.064),lo:480,hi:al(3700,5600),k:va(1.5,.3)});for(let i=0,n=3+floor(al(0,2.9));i<n;i++)bulle(x,al(.02,.13),al(420,1150),al(.008,.018),al(.1,.3))})
 mouler('eauP',.3,.038,7,x=>{souffle(x,0,{a:.012,d:al(.034,.074),lo:1100,hi:6000,k:va(.8),n:2600});for(let i=0,n=4+floor(al(0,3.9));i<n;i++)bulle(x,al(.01,.19),al(520,1700),al(.006,.014),al(.12,.36))})
 mouler('boueT',.2,.042,7,x=>{masse(x,0,118,60,.026,va(.6));souffle(x,0,{a:al(.004,.009),d:al(.02,.044),lo:190,hi:al(1000,1600),k:va(2.4,.3),rude:al(38,64)})})
 mouler('boueP',.22,.03,7,x=>{souffle(x,0,{a:al(.014,.026),d:.036,lo:300,hi:1800,k:va(1.4,.3),rude:al(44,80)});for(let i=0;i<3;i++)bulle(x,al(.02,.12),al(220,520),al(.01,.02),al(.15,.5))})
 mouler('nuT',.12,.034,7,x=>{masse(x,0,142,84,.018,va(.5));souffle(x,0,{a:.001,d:al(.006,.013),lo:260,hi:al(1300,2200),k:va(1.7,.3)})}) // pied nu
 // Ce que porte le chevalier : anneaux de maille, plaque, cuir, étoffe. Puis la semelle qui racle à l'arrêt.
 mouler('maille',.17,.02,8,x=>{for(let i=0,n=12+floor(al(0,18));i<n;i++){const q=al(0,1)*al(.02,.11);mode(x,q,al(3000,7600),al(.003,.009),al(.1,.5)*(1-q*6))}souffle(x,0,{a:.014,d:.034,lo:3200,hi:8000,k:.14})})
 mouler('plaque',.26,.02,8,x=>{const un=(q,k)=>{const f=al(1250,2600);[1,al(1.38,1.6),al(2,2.3),al(2.7,3.2)].forEach((r,i)=>mode(x,q,f*r,.046/(1+i*.6)*al(.6,1.4),va(k/(1+i*.7))));mode(x,q,al(400,700),.012,va(.55*k));souffle(x,q,{a:.0004,d:.002,lo:2200,hi:7000,k:.3*k})};un(0,1);if(chance(.55))un(al(.03,.095),al(.25,.7))})
 mouler('cuir',.2,.017,7,x=>{let q=.004,p=al(.006,.011);const f=al(480,900),n=7+floor(al(0,7));for(let i=0;i<n;i++){const k=sin(PI*(i+.6)/n);mode(x,q,f*al(.96,1.05),.0044,k);mode(x,q,f*al(2.2,2.7),.0022,.45*k);q+=p*=al(.9,1.04)}})
 mouler('etoffe',.32,.018,7,x=>{souffle(x,0,{a:al(.03,.055),d:al(.045,.075),lo:260,hi:1700,k:1,rude:al(11,19)})})
 mouler('racle',.3,.03,7,x=>{souffle(x,0,{a:al(.03,.07),d:al(.03,.05),lo:650,hi:3300,k:1.2,rude:al(70,140)});souffle(x,.01,{a:.04,d:.04,lo:1500,hi:5200,k:va(.8),n:700})})
 // Le sabot : la corne creuse, le fer dessus. Sourd et large dans l'herbe.
 mouler('sabotT',.13,.07,8,x=>{const b=al(520,800);mode(x,0,b,al(.01,.016),va(1,.35));mode(x,0,b*al(1.8,2.35),al(.007,.011),va(.8));mode(x,0,al(2600,4300),.006,va(.34,.7));masse(x,0,182,92,.016,va(.5));souffle(x,0,{a:.0004,d:.0026,lo:1300,hi:6000,k:va(1,.6)});const q=al(.006,.017);mode(x,q,b*al(1.03,1.34),.009,al(.25,.7));souffle(x,q,{a:.0004,d:.002,lo:1500,hi:6000,k:al(.2,.6)})})
 mouler('sabotM',.2,.052,8,x=>{masse(x,0,al(102,120),58,.034,va(.9,.35));souffle(x,0,{a:.003,d:al(.014,.032),lo:120,hi:al(760,1200),k:va(2.4)});souffle(x,.004,{a:.01,d:al(.024,.046),lo:900,hi:3600,k:va(1.2,.7),n:900})})
}

// ---- Sur quoi l'on marche ------------------------------------------------------------------------
// Chaque sol nomme son talon et sa pointe, sa force, et la famille à laquelle l'oreille s'habitue.
const sols9={pave:{f:1,h:'pierre'},galet:{f:1,h:'pierre'},dalle:{f:.95,h:'pierre'},brique:{m:'dalle',f:.92,v:1.12,h:'pierre'},bois:{f:.95,h:'bois'},creux:{f:1,h:'bois'},tapis:{f:.75,h:'tapis'},terre:{f:.85,h:'terre'},herbe:{f:1,h:'herbe'},sable:{f:.95,h:'sable'},eau:{f:1,h:'eau'},boue:{f:.9,h:'eau'}}
const semelle={on:true,dernier:null,combat:false,vus:new WeakMap(),habitude:{},marche:0,force:.22,
 salles:{taverne:{tapis:[[-3.4,1.9,1.35]]},logis:{tapis:[[-.2,.6,3.3,2.3]]}}} // salles : tapis [x, z, rayon] ou [x, z, largeur, profondeur] ; sol:'dalle' pour une cave
{
 const S=semelle,{al,chance,choisir,voix}=grenier,matieres=['pave','dalle','terre','sable','herbe','bois','galet','brique']
 // Le relevé des nappes : on relit ce que paves.js, quais.js et pre.js dessinent, sans rien bâtir. La nappe de plus haut rang l'emporte.
 let nappes=null
 S.relever=()=>{
  nappes=[];const garde=soils.rang;soils.rang=100
  const rien=()=>0,N={I:[],P:[],N:[],K:[],T:[],M:[],R:[],S:[],lots:[],n:0,vert:rien,face:rien,milieu:rien,entre:rien,tache:rien,lot:rien,
   patch(plan,nu,nv,{rang=soils.rang++,a=soil.pave,b=soil.herbe,blend=null,wet=0}={}){nappes.push({plan,nu,nv,rang,a,b,blend,wet})},
   pointe(T3){nappes.push({plan:(u,v)=>v?T3[2]:[mix(T3[0][0],T3[1][0],u),mix(T3[0][1],T3[1][1],u)],nu:1,nv:1,rang:soils.rang++,a:soil.dalle,b:soil.dalle,blend:null,wet:0})}}
  for(const f of [...soilWorks,...soils.dehors])try{f(N)}catch{}
  soils.rang=garde;nappes.sort((p,q)=>q.rang-p.rang)
  return nappes.length
 }
 // La trame d'une nappe : ses points, calculés une fois ; quelques nappes à la fois quand la ville s'ouvre.
 const tramer=q=>{const {nu,nv,plan}=q,X=q.X=new Float64Array((nu+1)*(nv+1)),Z=q.Z=new Float64Array(X.length),c=q.c=[1e9,-1e9,1e9,-1e9];let n=0;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const [x,z]=plan(i/nu,j/nv);X[n]=x;Z[n++]=z;if(x<c[0])c[0]=x;if(x>c[1])c[1]=x;if(z<c[2])c[2]=z;if(z>c[3])c[3]=z}return c}
 const preparer=()=>{if(!nappes)S.relever();const l=nappes.filter(q=>!q.c).slice(0,9);for(const q of l)tramer(q);if(l.length)later(preparer,45)}
 // Où tombe un point dans une nappe : [u, v], ou rien.
 const dans=(q,x,z)=>{
  const c=q.c||tramer(q);if(x<c[0]||x>c[1]||z<c[2]||z>c[3])return null;const {nu,nv,X,Z}=q
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,d=a+nu+1;for(const [p,q,r,h] of [[a,a+1,d,0],[d+1,d,a+1,1]]){
   const D=(Z[q]-Z[r])*(X[p]-X[r])+(X[r]-X[q])*(Z[p]-Z[r]);if(abs(D)<1e-9)continue
   const l=((Z[q]-Z[r])*(x-X[r])+(X[r]-X[q])*(z-Z[r]))/D,m=((Z[r]-Z[p])*(x-X[r])+(X[p]-X[r])*(z-Z[r]))/D;if(l<-1e-6||m<-1e-6||l+m>1.000001)continue
   const U=m,V=1-l-m;return h?[(i+1-U)/nu,(j+1-V)/nv]:[(i+U)/nu,(j+V)/nv]}}
  return null
 }
 const nappeEn=(x,z)=>{
  if(!nappes)S.relever()
  for(const q of nappes){const p=dans(q,x,z);if(!p)continue;const k=q.blend?clamp(q.blend(...p,x,z,0)):0,e=typeof q.wet==='function'?q.wet(...p,x,z):q.wet,A=matieres[q.a],B=matieres[q.b]
   // Entre deux matières, le talon tombe sur l'une et la pointe sur l'autre.
   return {k:k>.55?B:A,k2:k>.78||k<.25?undefined:k>.55?A:B,eau:clamp((e-.13)/.15)}}
  return null
 }
 const surTapis=(L,x,z)=>L?.some(([X,Z,w,d])=>d===undefined?hypot(x-X,z-Z)<w:abs(x-X)<w/2&&abs(z-Z)<d/2)
 // Le sol sous un pied, dans le monde. echo : la voûte ou la salle qui répond.
 S.sol=(X,Z,salle=null)=>{
  if(salle){const o=S.salles[salle.k]||{},x=toTown(X,Z).x-salle.x,z=toTown(X,Z).z-salle.z,chez=salle.k==='logis'&&typeof nid==='object'&&nid.pose.some(q=>nidGoods[q.k]?.kind==='tapis'&&nidOver(q,x,z));return {k:chez||surTapis(o.tapis,x,z)?'tapis':o.sol||'bois',eau:0,echo:'salle'}}
  const p=toTown(X,Z);let r
  if(roam?.active&&horsLice9(p)){
   const q=lieuxPres(p.x,p.z).find(q=>!q.room&&inside(q,p.x,p.z)),mer=q?.k==='ponton'||q?.k==='bout'
   r=q?.seuil?{k:'bois',eau:0}:nappeEn(p.x,p.z)||{k:{passage:'dalle',cour:'dalle',portail:'dalle',descente:'galet',quai:'dalle',mole:'dalle',allee:'sable',lices:'herbe',pre:'terre',sentier:'terre',ponton:'bois',bout:'bois'}[q?.k]||'pave',eau:0};if(mer||r.k==='bois'&&p.x>34)r.k='creux'
   r.echo=q?.roof?'voute':p.z>46.4&&p.z<50.2&&abs(p.x)<3.4||abs(p.x-17.4)<1.3&&abs(p.z-67)<3?'porche':'';return r
  }
  // L'arène : sable, médaillon de pierre affleurant, terrasses de charpente ou de pierre, passerelle creuse.
  const pad=platformAt(X,Z),L=hypot(X,Z);if(pad)return {k:layout==='pont'?'creux':layout==='marche'||pad.axis==='z'?'dalle':'bois',eau:0,echo:''}
  const h=typeof piste==='object'&&piste?piste.humide(X,Z):0;if(h>.45)return {k:h>.8?'eau':'boue',eau:0,echo:''}
  return L<2.8||L>16.6&&L<17.9?{k:'dalle',k2:'sable',eau:0,echo:''}:{k:'sable',eau:0,echo:''}
 }

 // ---- Le tirage ---------------------------------------------------------------------------------
 // Ce que porte chacun : chances de maille, de plaque et de cuir à chaque pas appuyé.
 const portes9={gladiateur:[0,.1,.42],viking:[.3,.06,.34],croise:[.62,.06,.12],jade:[.5,.1,.1],dragon:[.5,.12,.1]},tenueDe=p=>{if(p.outfit&&p.outfit!=='armure')return null;const T=portes9[souche12(p.look?.armure)]||[.26,.24,.14],n=p.nippes;return n?[n.plastron?T[0]:0,n.jambes?T[1]:0,T[2]]:T} // une chemise ne cliquette pas
 const hachage=(x,z)=>{const n=Math.sin(floor(x*1.7)*12.9898+floor(z*1.7)*78.233)*43758.5453;return n-floor(n)} // chaque pierre, chaque planche a sa note
 const usure=(h)=>clamp(.68*(S.habitude[h]||0)+.32*S.marche)
 // Le temps passe : l'oreille s'habitue au sol que l'on foule, oublie les autres, et se repose à l'arrêt.
 S.vieillir=(h,dt,arret)=>{
  for(const k in S.habitude)S.habitude[k]*=Math.exp(-dt/(arret?3.4:26));if(arret){S.marche*=Math.exp(-dt/3.4);return}
  const q=S.habitude[h]||0;S.habitude[h]=q+(1-q)*(1-Math.exp(-dt/11));S.marche+=(1-S.marche)*(1-Math.exp(-dt/26))
 }
 // Décrit un pas, sans le jouer : les essais lisent cette description.
 S.tirer=(p,l,vel,ou=S.sol(l?.px??p.x,l?.pz??p.z,p===a?roomNow:null))=>{
  let v=S.vus.get(p);if(!v)S.vus.set(p,v={t:-9,fort:false,suite:0,phrase:1,vel:0,relance:6,peau:al(.98,1.02)})
  const moi=p===a,dt=t-v.t,connu=k=>sols9[k]?k:'dalle',K=connu(ou.k),o=sols9[K],m=o.m||K,K2=ou.k2&&connu(ou.k2),m2=K2?sols9[K2].m||K2:m
  if(moi){if(dt>.9||dt<0)S.vieillir('',clamp(abs(dt)-.5,0,30),true);else S.vieillir(o.h,dt,false);if(vel>4.4&&v.vel<3&&dt<1.5){for(const k in S.habitude)S.habitude[k]*=.5;S.marche*=.45}}
  // À la course, dix appuis par seconde : l'oreille n'en suit que cinq. Un pied porte, l'autre effleure ; ils échangent de temps en temps.
  const presse=dt>=0&&dt<.17;let fort=!presse||!v.fort;if(presse&&fort&&++v.suite>v.relance){fort=false;v.suite=0;v.relance=floor(al(4,10))}
  v.phrase=clamp(v.phrase+al(-.09,.09)+(1-v.phrase)*.12,.78,1.2) // on ne marche pas comme une horloge
  const u=moi?usure(o.h)*(S.combat?.5:1):S.combat?.15:.3,allure=clamp((vel-.8)/4.4),cote=l?.f<0?-1:1,note=1+(o.h==='bois'?.24:.13)*(hachage(l?.px??p.x,l?.pz??p.z)-.5),nu=p.outfit&&p.outfit!=='armure'
  let hauteur;do hauteur=v.peau*note*(1+.022*cote)*al(.93,1.075)*(1+.03*allure);while(abs(hauteur-(v.hauteur||0))<.006);v.hauteur=hauteur
  const g=o.f*(.55+.45*allure)*v.phrase*(1-.62*ease(u))*al(.78,1.2)*(moi?1:.8),T0={k:(nu&&o.h==='pierre'?'nu':m)+'T',g:g*(fort?1:0),v:hauteur*(o.v||1),q:al(0,.009)},P0={k:m2+'P',g:g*(fort?al(.72,1.02):al(.42,.66)),v:hauteur*(o.v||1)*al(.95,1.07),q:T0.q+(fort?clamp(.155/max(vel,.9),.024,.12)*al(.86,1.18):0)}
  const couches=[];if(fort){couches.push(T0);T0.i=choisir(T0.k)}P0.i=choisir(P0.k);couches.push(P0)
  if(ou.eau>.05&&ou.k!=='eau'){const k=fort?'eauT':'eauP';couches.push({k,i:choisir(k),g:g*.9*ou.eau*(fort?1:.6),v:al(.9,1.12),q:T0.q+.004});if(ou.eau>.6)for(const c of [T0,P0])c.g*=.55}
  const tenue=tenueDe(p);if(fort&&tenue){
   const reste=1-.84*ease(u),[maille,plaque,cuir]=tenue,x=Math.random(),k=x<maille*reste?'maille':x<(maille+cuir)*reste?'cuir':x<(maille+cuir+.16*allure)*reste&&p.cape?'etoffe':''
   if(k)couches.push({k,i:choisir(k),g:g*al(.5,1),v:al(.88,1.14),q:al(.004,.05)})
   if(chance(plaque*reste*(presse?.7:1)))couches.push({k:'plaque',i:choisir('plaque'),g:g*al(.35,.95),v:al(.86,1.18),q:al(.01,.07)})
  }
  if(fort&&m==='creux'&&chance(.07*(1-.7*u)))couches.push({k:'grince',i:choisir('grince'),g:g*al(.5,1),v:al(.8,1.2),q:al(.03,.09)})
  Object.assign(v,{t,fort,vel});return {p,sol:ou.k,sol2:ou.k2||ou.k,eau:ou.eau,echo:ou.echo,cote,fort,vel,usure:u,hauteur,g,couches}
 }

 // ---- Jouer -------------------------------------------------------------------------------------
 // Un petit réseau fixe : un bus qui baisse la voix pendant les coups, quatre places de gauche à droite, une voûte et une salle au besoin.
 let R9=null
 const reseau=()=>{if(R9?.sound===sound)return R9;const bus=sound.createGain();bus.gain.value=1;bus.connect(master);const place=()=>{if(!sound.createStereoPanner)return {n:bus,p:0};const n=sound.createStereoPanner();n.connect(bus);return {n,p:0}};return R9={sound,bus,moi:[place(),place()],eux:[place(),place(),place()],tour:0}}
 const poser=(c,v)=>{if(c.n.pan&&abs(c.p-v)>.01){c.n.pan.value=v;c.p=v}return c.n}
 // Une réponse de voûte : du bruit qui s'éteint, clair sur la pierre, court et sourd entre des planches.
 const repond=k=>{const N=reseau();if(!sound.createConvolver)return null;return N[k]??=(()=>{const [d,hi,g]=k==='voute'?[.95,3400,.4]:k==='porche'?[.5,3000,.24]:[.34,2100,.24],F=sound.sampleRate||44100,n=floor(d*F),b=sound.createBuffer(1,n,F),x=b.getChannelData(0),A=1-Math.exp(-tau*hi/F);let l=0,e=0;for(let i=floor(.009*F);i<n;i++){const u=i/n;l+=A*(1-.6*u)*((Math.random()*2-1)*Math.exp(-6.2*u)-l);x[i]=l;e+=l*l}const c=sound.createConvolver(),s=sound.createGain();c.normalize=false;for(let i=0;i<n;i++)x[i]/=Math.sqrt(e);c.buffer=b;s.gain.value=g;s.connect(c);c.connect(N.bus);return s})()}
 const lieu=(x,z)=>{const dx=x-a.x,dz=z-a.z,L=hypot(dx,dz);return [clamp((dx*cos(yaw)-dz*sin(yaw))/6,-.8,.8),L]}
 S.poids=()=>R9?{fixes:1+R9.moi.length+R9.eux.length}:null
 S.jouer=(o,k=1)=>{
  S.dernier=o;if(!audioOn())return 0;const N=reseau(),moi=o.p===a;let sortie,g=k*S.force
  if(moi){sortie=poser(N.moi[o.cote<0?0:1],o.cote*.09);if(S.combat)g*=.55}
  else{
   // L'autre : à sa place, plus fort quand il vient sur toi ou qu'il est hors de ta vue, muet au loin.
   const [pan,L]=lieu(o.p.x,o.p.z);if(L>13)return 0;const v=S.vus.get(o.p),vient=clamp(((v.loin??L)-L)*5,-.3,1);v.loin=L;const dos=S.combat&&(o.p.x-a.x)*-sin(yaw)+(o.p.z-a.z)*-cos(yaw)<0;g*=(S.combat?1.05+.35*vient:.5)*(dos?1.3:1)/(1+(L/(S.combat?6.5:4.2))**2);sortie=poser(N.eux[N.tour=(N.tour+1)%N.eux.length],pan)
  }
  if(g*o.g<.012)return 0
  const echo=o.echo?repond(o.echo):null;let n=0
  for(const c of o.couches)if(voix(c.k,{i:c.i,g:c.g*g,v:c.v,q:c.q,vers:sortie,echo:c.k==='etoffe'||c.k==='cuir'?null:echo,calme:!S.combat}))n+=2
  return n
 }
 // Un coup porté : les pas se taisent un instant, puis reviennent.
 const baisser=(k=.3,d=.3)=>{if(!audioOn()||!R9||R9.sound!==sound)return;const g=R9.bus.gain,q=sound.currentTime;g.cancelScheduledValues?.(q);g.setTargetAtTime(k,q,.008);g.setTargetAtTime(1,q+d,.12)}

 // ---- Branchements --------------------------------------------------------------------------------
 let pose9=null,bouge=0,repos=8,racla=true,vu={x:0,z:0,t:0}
 stepSound=p=>{pose9=p} // la marche passe par le signal qui suit ; seul, c'est une réception à pieds joints
 const reception=(p,k=1)=>{if(!S.on)return;const o=S.tirer(p,null,4.8);S.jouer(o,k);if(audioOn()){const q=S.tirer(p,{f:-o.cote,px:p.x,pz:p.z},4.8);q.couches=q.couches.slice(0,1);q.couches[0].q+=al(.012,.03);S.jouer(q,k*.7)}}
 const racler=k=>{if(!audioOn())return;const N=reseau();voix('racle',{g:S.force*k*al(.6,1.05),v:al(.85,1.2),vers:poser(N.moi[chance(.5)?0:1],0)})}
 listeners.push((nom,e)=>{
  if(!S.on)return
  if(nom==='step'){
   const p=e.p;if(pose9===p)pose9=null;S.combat=!!bot&&!roam.active;if(p===a&&e.vel>1.6)racla=false
   if(e.vel<.7||p.ride)return;if(p!==a&&hypot(p.x-a.x,p.z-a.z)>13)return
   S.jouer(S.tirer(p,e.l,e.vel))
  }else if(nom==='draw'){
   if(pose9){const p=pose9;pose9=null;reception(p)}
   // À l'arrêt, quand le corps ne va vraiment plus nulle part, la semelle racle une fois ; puis, rarement, on change d'appui.
   if(t>vu.t){if(hypot(a.x-vu.x,a.z-vu.z)>.7*(t-vu.t))bouge=t;vu.x=a.x;vu.z=a.z;vu.t=t}
   if(!racla&&t-bouge>.12){racla=true;repos=al(7,17);if(!a.air&&!a.ride&&!a.k&&chance(.7))racler(.75)}
   if(racla&&t-bouge>repos&&!S.combat&&!a.ride&&!paused){repos+=al(9,24);if(chance(.6)){const k=chance(.5)?'cuir':'maille';if(audioOn())voix(k,{g:.3*al(.6,1),v:al(.85,1.15),vers:poser(reseau().moi[0],0)})}}
  }
  else if(nom==='hit')baisser(.22,.34);else if(nom==='block'||nom==='parry'||nom==='break')baisser(.3,.26)
  else if(nom==='town'&&e.open&&!nappes)later(preparer,900)
 })
 // ---- La monture ----------------------------------------------------------------------------------
 // Quatre sabots, chacun sa note ; clair sur la pierre, creux sur le bois, sourd dans l'herbe. Lui aussi s'efface quand on chevauche longtemps.
 const corne=[1,.93,1.08,.965],cheval={t:-9,use:0}
 S.sabot=(i,s)=>{
  const h=a.ride?.horse,f=h?.feet?.[i]||a,ou=S.sol(f.x,f.z,null),mou=['terre','herbe','sable','boue','tapis'].includes(ou.k),dt=t-cheval.t;cheval.t=t;cheval.use=dt>1.2||dt<0?cheval.use*Math.exp(-clamp(abs(dt),0,30)/4):cheval.use+(1-cheval.use)*(1-Math.exp(-dt/14))
  const g=(.5+.5*clamp(s/7))*(1-.55*ease(cheval.use))*al(.8,1.15)*(i===2?1.12:1),k=mou?'sabotM':'sabotT',L=[{k,i:choisir(k),g,v:corne[i&3]*al(.95,1.055),q:al(0,.008)}]
  if(ou.k==='creux'||ou.k==='bois')L.push({k:'creuxT',i:choisir('creuxT'),g:g*.7,v:corne[i&3]*al(.8,.95),q:0});if(ou.eau>.2||ou.k==='eau')L.push({k:'eauT',i:choisir('eauT'),g:g*.7,v:al(.8,1),q:.004})
  return {p:a,sol:ou.k,eau:ou.eau,echo:ou.echo,cote:i&1?1:-1,g,mou,couches:L}
 }
 hoofBeat=(i,s)=>{const o=S.sabot(i,s);S.jouer(o,.55);if(s>6.5&&o.mou&&i>1&&a.ride?.horse)burst({x:a.ride.horse.feet[i].x,z:a.ride.horse.feet[i].z,floor:a.floor},a.h+PI,'dust')}
}
//@@ bruitage.js
'use strict'
// Les petits bruits : les planches du menu, puis la ville autour. Même règle que pour les pas (pas.js) : tout est forgé sur place,
// rien ne revient à l'identique, et chaque bruit qui insiste laisse la place au silence.
const bruitage={attente:null,compte:{}}
// À donner au menu : choix (ou survol), ouvre (destination), combat, retour, reglage, achat, refus. Sans audio, ou son coupé, elle ne fait rien.
let sonMenu=()=>false
{
 const {mouler,mode,souffle,masse,glisse,planche,arete,al,chance,voix,choisir}=grenier,B=bruitage,va=(k,e=.5)=>k*al(1-e,1+e)
 const maillon=(x,q,k)=>{const f=al(2100,4600);mode(x,q,f,al(.008,.02),k);mode(x,q,f*al(1.4,1.7),al(.005,.012),.6*k);souffle(x,q,{a:.0003,d:.0012,lo:2500,hi:7000,k:.3*k})}
 // ---- Le menu : du bois peint, du fer, une lame ----------------------------------------------------
 mouler('mSurvol',.1,.05,6,x=>{planche(x,al(330,430),.3);souffle(x,0,{a:.0006,d:.002,lo:700,hi:3200,k:.4})})
 mouler('mChoix',.14,.07,6,x=>{planche(x,al(250,340),.46);souffle(x,0,{a:.0004,d:.003,lo:600,hi:3600,k:va(1)});masse(x,0,150,96,.014,.4)})
 mouler('mOuvre',.39,.09,4,x=>{planche(x,al(136,178),.95);souffle(x,0,{a:.0004,d:.004,lo:450,hi:3800,k:1.3});const q=al(.05,.075);planche(x,al(190,240),.6,q);souffle(x,q,{a:.0004,d:.003,lo:700,hi:3600,k:.6});let c=al(.08,.11);for(let i=0,n=5+floor(al(0,3.9));i<n&&c<.33;i++){maillon(x,c,va(.34)*(1-c*1.6));c+=al(.022,.052)}})
 // La lame quitte le fourreau, un frottement qui monte et qui sonne, puis elle mord le bois.
 mouler('mCombat',.8,.1,3,x=>{
  const T0=al(.3,.36),n=14;for(let i=0;i<n;i++){const u=i/(n-1);souffle(x,u*T0*.93,{a:.012,d:.017,lo:1300+2100*u,hi:3600+4400*u,k:.09+.24*u*u})}
  const f=al(1750,2150);for(let i=0;i<5;i++)mode(x,T0*(.35+.15*i),f*[1,1.52,2.24,2.83,3.61][i]*al(.99,1.01),al(.09,.16)/(1+i*.3),.05+.03*i)
  const c=T0+al(.1,.13);for(const [b,k,q] of [[al(112,146),1.15,c],[al(235,300),.6,c+.002],[al(150,190),.9,c+.001]])planche(x,b,k,q);masse(x,c,185,70,.034,1.6);souffle(x,c,{a:.0004,d:.007,lo:350,hi:4200,k:3.4});for(let i=0;i<4;i++)arete(x,c+al(.012,.11),al(.15,.5));for(const r of [1,1.52,2.24])mode(x,c,f*r*.94,.07,.16/r)})
 mouler('mRetour',.24,.06,5,x=>{planche(x,al(225,285),.42);souffle(x,0,{a:.0006,d:.003,lo:500,hi:2800,k:.7});const q=al(.062,.085);planche(x,al(160,200),.5,q);souffle(x,q,{a:.0006,d:.003,lo:400,hi:2300,k:.5})})
 mouler('mReglage',.16,.055,6,x=>{mode(x,0,al(1800,2400),.006,.6);mode(x,0,al(3200,4300),.004,.4);souffle(x,0,{a:.0003,d:.0014,lo:1800,hi:6500,k:.7});const q=al(.04,.062);mode(x,q,al(880,1200),.01,.9);mode(x,q,al(2000,2700),.006,.5);souffle(x,q,{a:.0003,d:.002,lo:1200,hi:5200,k:.8});planche(x,al(290,370),.35,q)})
 const piece=(x,q,k)=>{const f=al(2250,3500);mode(x,q,f,al(.03,.06),k);mode(x,q,f*al(1.78,1.9),al(.02,.045),.7*k);mode(x,q,f*al(2.6,2.85),al(.012,.03),.4*k);souffle(x,q,{a:.0003,d:.001,lo:3000,hi:8000,k:.4*k})}
 mouler('mAchat',.4,.055,6,x=>{let q=0,e=al(.05,.085);for(let i=0,n=4+floor(al(0,2.9));i<n&&q<.3;i++){piece(x,q,va(.9,.4)*(1-q*1.7));q+=e;e*=al(.6,1.02)}souffle(x,al(.2,.27),{a:.006,d:.022,lo:160,hi:1000,k:.8})})
 mouler('mRefus',.3,.055,5,x=>{for(const [q,b,k] of [[0,al(158,186),1],[al(.095,.125),al(128,150),.8]]){mode(x,q,b,.03,k);mode(x,q,b*al(1.9,2.2),.02,.8*k);mode(x,q,b*al(3,3.5),.011,.4*k);masse(x,q,140,86,.018,.35*k);souffle(x,q,{a:.001,d:.006,lo:200,hi:1300,k:2*k})}})
 const menus9={survol:['mSurvol',.056],choix:['mChoix',.07],ouvre:['mOuvre',.11],destination:['mOuvre',.11],combat:['mCombat',.19],combattre:['mCombat',.19],retour:['mRetour',.09],reglage:['mReglage',.071],achat:['mAchat',.26],refus:['mRefus',.172]};let dernier9={k:'',q:-9}
 sonMenu=(k='choix')=>{
  const m=menus9[k];if(!m||muted)return false
  // Premier toucher sur iPad : le son se réveille quelques instants après. Le bruit demandé attend, puis se joue s'il a encore un sens.
  if(!audioOn()){B.attente={k,q:Date.now()};return false}
  const q=sound.currentTime;if(dernier9.k===k&&q-dernier9.q<.04&&q>=dernier9.q)return false;dernier9={k,q}
  B.compte[k]=(B.compte[k]||0)+1;return !!voix(m[0],{g:m[1]*al(.88,1.1),v:al(.955,1.05)})
 }
 const prete=audioReady;audioReady=()=>{const q=B.attente;if(q&&audioOn()){B.attente=null;if(Date.now()-q.q<900){confirmSound=false;sonMenu(q.k)}}prete()}

 // ---- La ville ------------------------------------------------------------------------------------
 // L'oreille se lasse : un bruit répété baisse, puis revient quand il s'est fait oublier.
 const ouie={},lasse=(k,plus=.06,repos=30)=>{const q=ouie[k]??={v:0,t};q.v*=Math.exp(-max(0,t-q.t)/repos);q.t=t;q.v+=plus*(1-q.v);return 1-.68*ease(q.v)}
 B.lasse=k=>ouie[k]?.v||0
 const cote=(x,z)=>{const w=toWorld(x,z),dx=w.x-a.x,dz=w.z-a.z;return clamp((dx*cos(yaw)-dz*sin(yaw))/8,-.7,.7)}
 let place9=null;const vers=pan=>{if(!sound.createStereoPanner)return master;if(place9?.s!==sound)place9={s:sound,n:0,l:[0,1,2].map(()=>{const p=sound.createStereoPanner();p.connect(master);return p})};const p=place9.l[place9.n=(place9.n+1)%3];p.pan.value=pan;return p}
 // Fait le geste d'un autre module sans son bruit d'origine, qui revenait toujours le même.
 const sansBruit=f=>{const a0=tone,b0=foley;tone=foley=()=>{};try{return f()}finally{tone=a0;foley=b0}}
 // L'enclume : tantôt le fer chaud, mat, tantôt la table, qui chante et rebondit.
 mouler('enclume',.75,.07,6,x=>{const f=al(960,1340);[1,al(1.8,1.95),al(2.6,2.9),al(3.7,4.1),5.3].forEach((r,i)=>mode(x,0,f*r,[.19,.15,.1,.065,.04][i]*al(.55,1.25),va([1,.8,.6,.4,.25][i])));souffle(x,0,{a:.0003,d:.0024,lo:1800,hi:7000,k:1});masse(x,0,210,110,.016,.8)})
 mouler('ferChaud',.22,.06,6,x=>{const f=al(560,820);mode(x,0,f,.024,1);mode(x,0,f*al(1.7,2.1),.016,.7);mode(x,0,al(2100,3000),.01,.25);souffle(x,0,{a:.0004,d:.005,lo:700,hi:4200,k:1.4});masse(x,0,190,90,.02,1)})
 {const f0=frappeEnclume;frappeEnclume=n=>{sansBruit(()=>f0(n));const L=n.close;if(!(L<17)||roomNow||!audioOn())return
  const g=.55*clamp(1.12-L/17)**1.6*lasse('forge',.05,34),pan=cote(n.x,n.z),mat=chance(.42);voix(mat?'ferChaud':'enclume',{g:g*al(.7,1.15),v:al(.93,1.07),vers:vers(pan)});if(!mat&&chance(.38)){let q=al(.12,.17);for(let i=0,k=1+floor(al(0,1.9));i<k;i++){voix('enclume',{g:g*al(.12,.3)/(1+i),v:al(1,1.12),q,vers:vers(pan)});q+=al(.08,.12)}}}}
 // Les mouettes : un appel long, un cri seul, ou un ricanement. Puis on les oublie un moment.
 const cri9=(x,q,d,f0,f1,f2)=>{const F=grenier.F,n=min(x.length-floor(q*F),floor(d*F)),i0=floor(q*F),r=al(58,96);let p=0;for(let i=0;i<n;i++){const u=i/n,f=u<.28?mix(f0,f1,ease(u/.28)):mix(f1,f2,ease((u-.28)/.72));p+=tau*f/F;const e=min(1,u*14)*Math.pow(1-u,.7)*(.72+.28*sin(tau*r*i/F));x[i0+i]+=e*(.55*sin(p)+.8*sin(2*p+.4)+.5*sin(3*p)+.26*sin(4*p+.7)+.12*sin(5*p))}}
 mouler('mouetteA',.36,.05,6,x=>{const f=al(560,680);cri9(x,0,al(.24,.35),f,f*al(1.55,1.8),f*al(1.05,1.25))})
 mouler('mouetteB',.18,.045,6,x=>{const f=al(600,740);cri9(x,0,al(.11,.17),f*1.1,f*al(1.4,1.6),f*al(.95,1.1))})
 const mouettes=()=>{const F=flight,b=F.birds?.reduce((p,q)=>nearPlayer(q.x,q.z)<nearPlayer(p.x,p.z)?q:p,F.birds[0]);if(!b||!audioOn())return;const L=nearPlayer(b.x,b.z);if(L>22||here.x<16)return
  const g=.26*clamp(1.2-L/22)*lasse('mouettes',.16,48),p=vers(cote(b.x,b.z)),v=al(.86,1.16),s=Math.random();let q=0
  if(s<.4){voix('mouetteA',{g,v,vers:p});q=al(.36,.46);for(let i=0,n=2+floor(al(0,3.9));i<n;i++){voix('mouetteB',{g:g*(1-.12*i),v:v*(1-.025*i)*al(.97,1.03),q,vers:p});q+=al(.17,.25)}}
  else if(s<.72)for(let i=0,n=1+floor(al(0,1.8));i<n;i++){voix('mouetteA',{g:g*al(.7,1),v:v*al(.95,1.05),q,vers:p});q+=al(.5,.9)}
  else for(let i=0,n=3+floor(al(0,3.5));i<n;i++){voix('mouetteB',{g:g*.7*al(.7,1),v:v*.74*al(.95,1.05),q,vers:p});q+=al(.11,.16)}}
 if(typeof liveGulls==='function'){const vol=liveGulls;liveGulls=d=>{const q=ambience;ambience=99;vol(d);ambience=q;if(flight.cry<0){flight.cry=al(7,24)*(1+B.lasse('mouettes'));mouettes()}}}
 // L'envol : quelques battements d'ailes, de plus en plus espacés.
 mouler('ailes',.56,.03,6,x=>{let q=0,e=al(.04,.056);for(let i=0;q<.5;i++){souffle(x,q,{a:.005,d:al(.008,.014),lo:al(380,620),hi:al(1900,3000),k:va(1,.3)*(1-q*1.5)});q+=e;e*=al(1.01,1.09)}})
 if(typeof decolle==='function'){const part=decolle;decolle=(b,...o)=>{sansBruit(()=>part(b,...o));const L=hypot(b.x-here.x,b.z-here.z);if(L<12&&!roomNow&&audioOn()&&grenier.vives<14)voix('ailes',{g:.34*(1-L/13)*lasse('ailes',.03,20)*al(.6,1.1),v:al(.85,1.2),q:al(0,.05),vers:vers(cote(b.x,b.z))})}}
 // La fontaine : le lit de l'eau est dans rumeur.js ; ici, les gouttes qui s'en détachent, sans mesure.
 mouler('goutte',.12,.03,8,x=>{const f=al(620,1700);glisse(x,0,f,f*al(1.3,1.9),al(.008,.018),1,1.6);if(chance(.4))glisse(x,al(.02,.06),f*al(1.1,1.5),f*1.9,.009,.5,1.6)})
 // La cloche : une volée, de loin, puis plus rien pendant une ou deux minutes.
 const cloche=(k=1)=>{const f=al(389,395);for(const [r,d,a1] of [[.5,2.4,.4],[1,1.9,1],[1.19,1.2,.4],[1.5,.9,.24],[2,.8,.42]])tone(f*r,f*r*.999,d*al(.85,1.1),'sine',.03*k*a1*al(.7,1.2))}
 mouler('braise',.09,.04,8,x=>{souffle(x,0,{a:.0002,d:al(.0008,.003),lo:al(500,1100),hi:al(2600,6000),k:1});if(chance(.35))mode(x,al(0,.02),al(280,620),.012,.5);if(chance(.3))souffle(x,al(.01,.05),{a:.0002,d:.001,lo:900,hi:4200,k:.6})})
 let cloche9=al(18,50),goutte9=0,braise9=.5,coups9=0
 const vie=townLife;townLife=d=>{
  if(ambience<20)ambience=20;if(typeof clapot==='number')clapot=t+1.9 // les anciens tintements, toujours les mêmes, se taisent
  vie(d);if(!audioOn()||paused)return
  if(!roomNow&&outside&&typeof puits==='object'){const L=hypot(here.x-puits.x,here.z-puits.z);if((goutte9-=d)<0){goutte9=chance(.3)?al(.05,.18):al(.25,1.7);if(L<9)voix('goutte',{g:.13*al(.3,1)*(1-L/9)*lasse('gouttes',.012,24),v:al(.8,1.25),vers:vers(cote(puits.x,puits.z)*.6)})}}
  if((cloche9-=d)<0){if(!coups9)coups9=2+floor(al(0,3.9));if(outside&&!roomNow&&(lens.night||0)<.6)cloche(al(.75,1.1));cloche9=--coups9?al(1.75,2.05):al(75,170)}
 }
 // Les salles. Chez soi, le feu craque par bouffées ; à la taverne, le luth joue un couplet, brode, puis se repose.
 const cordes=new Map(),pincer=f=>{const k=Math.round(f*10);if(!cordes.has(k)){if(cordes.size>26)cordes.clear();const F=grenier.F,n=floor(F*.95),x=new Float32Array(n),P=Math.round(F/f-.5),r=new Float32Array(P);let l=0;for(let i=0;i<P;i++){l+=.42*((Math.random()*2-1)-l);r[i]=l}let e=0;for(let i=0;i<n;i++){const j=i%P,y=r[j];x[i]=y*(n-i<800?(n-i)/800:1);r[j]=.996*(.5*y+.5*r[(j+1)%P]);e+=y*y}const k9=.05/Math.sqrt(e/(F*.3)),b=sound.createBuffer(1,n,F);for(let i=0;i<n;i++)x[i]*=k9;b.copyToChannel?b.copyToChannel(x,0):b.getChannelData(0).set(x);cordes.set(k,{b,v:f*(P+.5)/F})}return cordes.get(k)}
 const note9=(f,g)=>{if(!audioOn()||grenier.vives>18)return;const s=sound.createBufferSource(),n=sound.createGain();const o=pincer(f);s.buffer=o.b;s.playbackRate.value=o.v*al(.998,1.002);n.gain.value=g;s.connect(n);n.connect(master);grenier.vives++;s.onended=()=>{grenier.vives--;s.disconnect();n.disconnect()};s.start(sound.currentTime+al(0,.014))}
 let couplet=0,pas9=0,air9=0
 minstrel=d=>{
  if(!audioOn())return
  if(roomNow!==rooms.taverne){ // un âtre : des bouffées de deux ou trois craquements, puis rien. Sans feu, le silence.
   if(roomNow?.flames?.length&&(braise9-=d)<0){const q=lasse('feu',.03,40);voix('braise',{g:.08*al(.15,1)*q,v:al(.7,1.35),vers:vers(al(-.25,.35))});braise9=chance(.45)?al(.04,.2):al(.6,3.4)}return}
  beatAt-=d;if(beatAt>0)return;const i=pas9++;beatAt=.29*al(.97,1.03);if(i===0)air9=Math.random()
  if(i>=32){pas9=0;couplet++;beatAt=couplet%2?al(2.5,5):al(8,17);return} // un couplet, une reprise brodée, un long silence
  const b=couplet%2,q=lasse('luth',.006,60),f=tune[(b&&air9>.5?15-(i>>1):i>>1)%tune.length]*(b&&air9<.3?2:1)
  if(i%2===0?chance(.94):chance(b?.42:.2))note9(i%2?f*(chance(.5)?1.5:1.125):f,.13*al(.7,1.1)*q);if(drone[i%8]&&chance(.8))note9(drone[i%8],.11*al(.7,1)*q)
 }
}
//@@ mire.js
'use strict'
// La mire. Une petite touche verrouille le rival : un point blanc se pose sur son torse et suit son corps, la caméra passe
// derrière ton épaule et le garde en face, tu tournes autour de lui. La même touche libère tout. Le choix se garde d'une manche à l'autre.
let mireDot=null,mirePing=0,mireRest=0
const mireSide=()=>mix(.8,.2,ease((dist(a,b)-1.9)/4.6)) // de près, la caméra s'écarte pour que ton casque ne cache pas le rival
function setMire(on,quiet){
 fight.locked=!!on;keep.set('vise',!!on);mirePing=on?1:0;mireRest=0
 const o=$('#lock');o?.classList.toggle('on',!!on);o?.setAttribute('aria-pressed',String(!!on))
 if(quiet)return
 if(on)tone(880,1320,.09,'sine',.07);else tone(760,520,.09,'sine',.05)
}
fight.lock=()=>{if(roam.active||ended)return;setMire(!fight.locked);learn9('mire')}
hints.push(['mire','La petite cible libère la vue, et la remet sur ton rival'])
if(R.software){mireDot=egg(world,0,0,0,.05,.05,.05,0xffffff,10);mireDot.material=new T.MeshBasicMaterial({color:0xffffff})}
// Un cœur blanc et net, un liseré sombre pour le détacher de l'acier, un souffle de lumière autour.
const mireSpot=()=>{const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d'),r=g.createRadialGradient(48,48,20,48,48,47);r.addColorStop(0,'#ffffff66');r.addColorStop(1,'#ffffff00');g.fillStyle=r;g.fillRect(0,0,96,96);g.beginPath();g.arc(48,48,23,0,7);g.fillStyle='#1a1c34a0';g.fill();g.beginPath();g.arc(48,48,18,0,7);g.fillStyle='#fff';g.fill();return new T.CanvasTexture(c)}
if(!R.software){mireDot=new T.Sprite(new T.SpriteMaterial({map:mireSpot(),color:0xffffff,transparent:true,opacity:.92,depthTest:false,depthWrite:false,sizeAttenuation:false,fog:false}));mireDot.renderOrder=9;world.add(mireDot)}
mireDot.visible=false
listeners.push((name,e)=>{
 if(name==='round'&&fight.locked){mirePing=1;yaw=angle(a,b)+mireSide();pitch=max(pitch,.25)}
 if(name==='tick'&&!fight.locked&&fight.pres!==1)fight.pres=roam.active?1:mix(fight.pres||1,1,min(1,e.d*4))
 if(name==='tick'&&fight.locked&&!roam.active){
  mirePing=max(0,mirePing-e.d*3.4)
  // Un doigt sur le décor regarde ailleurs un instant ; la vue revient d'elle-même.
  fight.pres=mix(fight.pres||1,dist(a,b)<3.4?.8:.92,min(1,e.d*2.2)) // de près, la vue s'approche : les visages comptent
  if(fingers.size)mireRest=.7
  else{mireRest=max(0,mireRest-e.d);if(a.k!=='fall'&&a.k!=='croise'&&dist(a,b)>.5)yaw+=angleDiff(angle(a,b)+mireSide(),yaw)*(1-Math.exp(-e.d*(mireRest>0?1.2:6)));if(pitch<.25)pitch=mix(pitch,.25,min(1,e.d*4))}
 }
 if(name==='draw'){
  const scene=typeof stage==='object'&&stage,on=fight.locked&&!roam.active&&!ended&&!(closing>0)&&!scene&&b.hp>0;mireDot.visible=!!on;if(!on)return // pas de point pendant une mise en scène
  b.body.updateWorldMatrix(true,false);b.body.localToWorld(mireDot.position.set(0,.4,0))
  if(R.software){const d=V().copy(camera.position).sub(mireDot.position).normalize();mireDot.position.addScaledVector(d,.55);mireDot.scale.setScalar(.05*(1+1.4*mirePing))}
  else{const k=ease(mirePing);mireDot.scale.setScalar(.03*(1+.05*sin(t*3))+.08*k);mireDot.material.opacity=.95-.5*k}
 }
})
{const o=$('#lock');if(o)o.onclick=()=>fight.lock()}
setMire(keep.get('vise',true)!==false,true) // V8 : verrouillé d'office, on voit le visage du rival ; la touche libère
//@@ souffle.js
'use strict'
// Le souffle. Un duel ne se joue plus en dix coups d'épée.
//  1. L'armure encaisse : un coup sur une plaque qui tient coûte moitié moins de vie. À nu, il fait mal. La charge garde ses 7 PV.
//  2. À zéro, on tombe, mais on se relève, blessé, tant qu'il reste du souffle : deux fois en Duel. Le heaume roule à la première chute,
//     le plastron cède à la deuxième. Au tapis, personne ne frappe : l'autre recule, reprend haleine ou va chercher une arme.
//  3. Se débattre, en touchant l'écran, fait revenir plus vite et un peu plus fort.
// En direct, chaque appareil tient son propre souffle et le dit à l'autre (souffle restant, à terre ou non).
const souffle={on:true,max:2,vie:[50,36],part:.8,terre:[3.3,3.9],mini:1.25,bonus:14,grace:.8}
// Part du coup qui passe : sur le fer, puis à nu. Le marteau se moque un peu des plaques.
const absorbe={hit:[.5,.85],marteau:[.68,.9],kick:[.5,.75],barrel:[.6,.8],slam:[.7,.9]}
fight.soak=(p,q,kind,spot,full)=>{
 const k=absorbe[kind==='hit'&&q.weapon==='hammer'?'marteau':kind];if(!souffle.on||!spot||!k)return full
 return max(1,Math.round(full*k[+spot.nu]))
}
// Combien de fois il peut se relever : un écuyer une fois, un duelliste deux, un champion selon son tempérament.
const souffleDe=p=>!souffle.on||!bot?0:p===a||wire?souffle.max:manner?.souffle??(skill<.5?1:souffle.max)
fight.rise=p=>{
 if(!souffle.on||!p.souffles||wire&&wire.j==null)return false // un rival resté sur l'ancienne version ne se relève pas : moi non plus
 const n=(p.tapis||0)+1;p.souffles--;p.tapis=n
 const fort=p===a?0:.35+.65*skill;p.sol={n,stay:.6,t:0,effort:p===a?0:Math.random()*4*fort,T:souffle.terre[min(n,2)-1]*(p===a?1:1.06-.2*fort),but:Math.round(souffle.vie[min(n,souffle.vie.length)-1]*(p===a||wire?1:souffle.part))}
 signal('tapis',{p,n});return true
}
// Ce que valent deux chevaliers quand le temps s'arrête : le souffle d'abord, la vie ensuite.
fight.tally=p=>(p.souffles||0)*1000+p.hp
fight.score=()=>a.tapis||b.tapis?'Au tapis : toi '+(a.tapis||0)+' fois, ton rival '+(b.tapis||0)+' fois':''
const parTerre=p=>!!p.sol&&p.k==='fall'
function debattre(){
 if(!parTerre(a)||paused||a.sol.stay===1||a.u<.3)return false
 a.sol.effort++;a.sol.sursaut=1;foley(420,170,.09,.16);return true
}
document.addEventListener('pointerdown',e=>{if(a.sol&&!e.target?.closest?.('header,dialog,.sheet'))debattre()},{capture:true,passive:true})
document.addEventListener('keydown',e=>{if(a.sol&&!e.repeat&&['Space','Enter','KeyF'].includes(e.code))debattre()})
function relever(p){
 const s=p.sol;s.stay=1;p.hp=min(maxHP,s.but+Math.round(min(souffle.bonus,s.effort*1.6)));p.tenue=max(p.tenue,.6*(p.fond??1));p.balance=0;p.comboTime=0;p.lastMeter=-1
 signal('releve',{p,n:s.n});tone(196,392,.34,'triangle',.13);cheer(.9);say(p===a?(s.n>1?'Encore debout !':'Tu te relèves !'):s.n>1?'Il tient encore !':'Il se relève !',1.3)
}
function solStep(p,d){
 const s=p.sol;if(!s)return
 if(p.k!=='fall'){if(s.stay===1||p.hp>0){p.sol=null;p.grace=t+souffle.grace;p.wait=max(p.wait,.7)}return}
 s.sursaut=max(0,(s.sursaut||0)-d*5);if(p.air||p.u<.6||s.stay===1||wire&&p===b)return
 s.t+=d;s.part=clamp(s.t/s.T+s.effort*.055);if(s.t>=souffle.mini&&s.part>=1)relever(p)
}
// ---- À l'écran : des petites flammes sous les barres, et l'appel à se relever ---------------------------
function flammes(){
 for(const [k,p] of [['a',a],['b',b]]){
  const n=bot?p.souffles||0:0,tot=bot?p.reserve||0:0,cle=n+'/'+tot;if(flammes[k]===cle)continue;flammes[k]=cle
  const o=$('#'+k+'Souffle');if(!o||typeof document.createElement!=='function')continue
  o.replaceChildren(...Array.from({length:tot},(_,i)=>{const e=document.createElement('i');e.className=i<n?'on':'';return e}));o.setAttribute('aria-label',n?'Peut se relever '+n+' fois':'Dernier souffle')
 }
 const o=$('#releve'),on=parTerre(a)&&a.sol.stay!==1&&a.u>=.3&&!paused;if(!o)return
 if(o.hidden===on)o.hidden=!on;if(on){o.style.setProperty('--part',(100*(a.sol.part||0)).toFixed(1)+'%');o.classList.toggle('tape',a.sol.sursaut>.5)}
}
{const affiche=updateHud;updateHud=()=>{affiche();flammes()}}
listeners.push((name,e)=>{
 if(name==='round'||name==='town'&&e.open)for(const p of fighters){p.sol=null;p.tapis=0;p.grace=0;p.souffles=p.reserve=souffleDe(p)}
 else if(name==='tick')for(const p of fighters)solStep(p,e.d)
})
// ---- En direct ------------------------------------------------------------------------------------
tells.push(o=>{o.j=(a.souffles||0)*2+(a.sol&&a.sol.stay!==1?1:0)})
hears.push((d,w)=>{
 if(!finite(d.j,20)){w.j=null;return}
 const n=d.j>>1,sol=!!(d.j&1),avant=w.j??n;w.j=n
 if(n<avant){b.souffles=n;b.tapis=(b.tapis||0)+1;b.sol={n:b.tapis,stay:.6,t:0,effort:0}}
 // Il s'est relevé : sa vie remonte, et seulement à ce moment-là.
 if(w.sol&&!sol&&d.p>w.hp){w.hp=b.hp=Math.round(d.p);if(b.sol){b.sol.stay=1;b.lastMeter=-1;signal('releve',{p:b,n:b.sol.n});say('Il se relève !',1.2)}}
 w.sol=sol
})
for(const p of fighters)p.souffles=p.reserve=souffleDe(p)
//@@ recul.js
'use strict'
// Le recul. Le rival ne marche plus toujours droit sur toi : touché, blessé ou à bout de garde, il rompt, tourne, reprend haleine,
// puis revient. Quand tu es au tapis, il recule et attend. Il ne fuit jamais longtemps : au plus quatre secondes sur douze,
// et il marche moins vite que toi, pour qu'on puisse toujours le rattraper.
const recul={on:true,seuil:2,loin:[3.3,4.5],pas:2.55,reserve:4,rendu:.36}
// Chaque chevalier mené par le jeu a son caractère ; à deux, c'est celui du rival (manner, skill).
const maniereDe=p=>p.maniere9===undefined?manner:p.maniere9,forceQui=p=>p.force9??skill
const coeur=p=>maniereDe(p)?.coeur??(forceQui(p)<.5?.35:.6) // 1 : ne recule presque jamais
const hasard=(m,n)=>m+(n-m)*Math.random()
// Une direction qui éloigne sans heurter ni mur ni terrasse : droit derrière si possible, sinon de biais, sinon de côté.
function issue(p,q,h){
 let best=null,score=-1e9
 for(const e of [0,.5,-.5,1,-1,1.5,-1.5]){
  const w=h+PI+e,x=p.x-1.5*sin(w),z=p.z-1.5*cos(w),R=hypot(x,z);if(R>radius-.55||!clearWay(p.x,p.z,x,z))continue
  const s=hypot(x-q.x,z-q.z)-.35*abs(e)-1.6*max(0,R-radius+2.6)+(Math.sign(e)===p.orbit?.12:0);if(s>score){score=s;best=w}
 }
 return best
}
function rompre(p,k,duree,o={}){p.repli={k,fin:t+duree,cible:hasard(...recul.loin),...o};signal('repli',{p,k})}
// Ce qui le décide à rompre. Le risque monte avec les coups reçus coup sur coup, les plaies et la garde usée.
function envie(p,poids){
 if(!recul.on||p===a||!bot||wire||closing||p.k==='fall'||p.repli||(p.jambes??recul.reserve)<.9)return
 const las=(p.hp<45?.18:0)+(p.tenue<.45*(p.fond??1)?.18:0)+(p.corps?.sang?.12:0)-(p.souffles||p.hp>30?0:.1)
 if(Math.random()<(poids+las)*(1.25-coeur(p)))p.rompt=t+.9
}
listeners.push((name,e)=>{
 if(name==='round'||name==='town')for(const p of fighters)Object.assign(p,{repli:null,rompt:0,encaisse:0,jambes:recul.reserve,haleine:0})
 if(name==='tick'){for(const p of fighters)if(p!==a&&p.corps)p.jambes=min(recul.reserve,(p.jambes??recul.reserve)+e.d*recul.rendu);return}
 const r=e?.p;if(!r?.root)return // r : celui à qui la chose arrive
 if(name==='tapis'){r.repli=null;if(bot&&!wire)for(const p of fighters)if(p!==a&&p!==r&&other(p)===r)p.attend=true} // à terre, on ne recule plus ; en face, on attend
 if(r===a)return
 if(name==='hit'){r.encaisse=t-(r.dernier||-9)<2.6?r.encaisse+1:1;r.dernier=t;if(r.encaisse>=recul.seuil)envie(r,.34+.16*(r.encaisse-recul.seuil));else if(e.points>=9)envie(r,.22)}
 else if(name==='bare')envie(r,.4)
 else if(name==='cut'||name==='bleed')envie(r,.35)
 else if(name==='lost')envie(r,1)
 else if(name==='break')envie(r,.55)
 else if(name==='releve'){r.jambes=recul.reserve;r.rompt=t+2}
 else if(name==='act'&&e.k==='hit'&&r.attacks%4===3&&Math.random()<.5*(1.3-coeur(r)))r.tourne=true
})
// Appelé à chaque pas quand le rival est libre de ses gestes. Vrai : il suit ses propres pas, dans p.pas.
fight.pas=(p,q,L,h,d)=>{
 p.pas??={v:0,h:0};if(!recul.on||p.carry)return false
 // L'autre est au tapis : on s'écarte, on reprend haleine, on laisse la place de se relever.
 if(q.k==='fall'){
  if(!q.sol&&!p.attend)return false
  p.repli=null;p.wait=max(p.wait,.25);p.haleine=min(1,p.haleine+d*1.4);if(!energie.on)p.tenue=min(1,p.tenue+d*.2)
  const w=L<3.1?issue(p,q,h):null;p.pas.v=w===null?0:1.9*ease((3.1-L)/.7);p.pas.h=w??h;return true
 }
 p.attend=false
 if(!p.repli&&fight.las?.(p)&&L<3.4&&p.jambes>.9){p.orbit=Math.random()<.5?-1:1;rompre(p,'recule',hasard(.8,1.4),{cible:hasard(3.2,4)})} // vidé : il prend du champ, le temps que la barre remonte
 if(p.guarding){p.haleine=max(0,p.haleine-d);return false}
 if(!p.repli){
  if(p.rompt>t&&L<3.2){
   p.rompt=0;p.orbit=Math.random()<.5?-1:1;rompre(p,'recule',hasard(.8,1.5))
   // Une fois sur trois, il bondit en arrière.
   if(Math.random()<.36&&fight.able?.(p,'evade')!==false){const w=issue(p,q,h);if(w!==null){act(p,'evade');if(p.k==='evade'){p.dir=w;p.dodgeSide=sin(w-p.h)>0?1:-1;p.pas.v=0;p.pas.h=w;p.jambes-=.8;return true}}}
  }else if(p.tourne){p.tourne=false;if(L<3.6){p.orbit=Math.random()<.5?-1:1;rompre(p,'tourne',hasard(.9,1.9),{cible:hasard(2.7,3.2)})}}
  if(!p.repli){p.haleine=max(0,p.haleine-d*1.2);return false}
 }
 const r=p.repli;p.jambes-=d
 const revenir=(attente=0)=>{p.repli=null;p.wait=attente;return false}
 if(t>r.fin&&r.k!=='recule'||p.jambes<=0)return revenir(r.k==='souffle'?.1:0)
 if(r.k==='recule'){
  const w=issue(p,q,h)
  if(w===null||L>=r.cible||t>r.fin){
   // Assez loin : il souffle s'il est mal en point, sinon il tourne autour de toi.
   if(L>2.5&&(p.tenue<.6*(p.fond??1)||p.hp<55||p.corps?.sang||Math.random()<.35))rompre(p,'souffle',hasard(.9,skill<.5?2.2:1.6));else rompre(p,'tourne',hasard(.6,1.3),{cible:hasard(2.7,3.3)})
   p.pas.v=0;return true
  }
  if(L<1.95&&r.serre===undefined)r.serre=Math.random()<.4 // serré de près, il peut faire front
  if(r.serre)return revenir()
  p.pas.v=recul.pas*(L<2.4?1.12:1);p.pas.h=w;return true
 }
 if(r.k==='souffle'){
  p.haleine=min(1,p.haleine+d*2.6);if(!energie.on)p.tenue=min(1,p.tenue+d*.34);p.pas.v=0;p.pas.h=h
  if(L<2.35)return revenir()
  return true
 }
 // Tourner : un cercle, avec parfois un faux pas en avant pour te faire réagir.
 const biais=clamp((L-r.cible)*1.1,-1,1);r.faux??=Math.random()<.4?t+hasard(.25,.6):0
 if(r.faux&&t>r.faux&&t<r.faux+.42){const u=(t-r.faux)/.42;p.pas.v=2.9*sin(PI*min(1,u*1.2));p.pas.h=u<.5?h:h+PI;return true}
 const w=h+(PI/2+.75*-biais)*p.orbit,x=p.x-1.1*sin(w),z=p.z-1.1*cos(w);if(hypot(x,z)>radius-.5||!clearWay(p.x,p.z,x,z)){p.orbit*=-1;r.bute=(r.bute||0)+1;if(r.bute>2)return revenir()}
 if(L<1.9)return revenir()
 p.pas.v=1.75;p.pas.h=w;return true
}
// ---- Jamais planté ----------------------------------------------------------------------------------
// Il veut avancer et n'avance pas pendant une seconde : il jette ce qu'il porte, saute le rebord s'il est au-dessus de toi,
// ou repart de côté avant de chercher un autre chemin.
{
 const pas0=fight.pas,auBord=(p,pad)=>pad&&abs(p[pad.cross])>pad.width-.45,dehors9=(p,q,pad)=>{const s=Math.sign(p[pad.cross]||q[pad.cross]||1);return pad.cross==='x'?atan2(-s,0):atan2(0,-s)}
 // Une roulade vers l'extérieur : le bord ne retient pas celui qui s'y jette.
 const sauter=(p,q,pad)=>{if(fight.able?.(p,'evade')===false)return false;act(p,'evade');if(p.k!=='evade')return false;p.dir=p.pas.h=dehors9(p,q,pad);p.dodgeSide=1;p.pas.v=0;return true}
 fight.pas=(p,q,L,h,d)=>{
  const f=p.fige9??={x:p.x,z:p.z,t:0,n:0,part:0,h:0};p.pas??={v:0,h:0}
  const ici=()=>{f.x=p.x;f.z=p.z;f.t=0}
  if(f.part>0){f.part-=d;p.pas.v=2.6;p.pas.h=f.h;if(f.bord){const pad=platformAt(p.x,p.z);if(auBord(p,pad)&&sauter(p,q,pad)){f.part=0;f.bord=false;ici();return true}}
   if(f.part<=0||hypot(p.x-f.x,p.z-f.z)>1.5+.5*f.n){f.part=0;p.road=null;ici()}return true}
  const r=pas0?.(p,q,L,h,d),bouge=hypot(p.x-f.x,p.z-f.z)>.3
  if(r||bouge||p.guarding||q.k==='fall'||L<2.3&&abs(p.floor-q.floor)<.9){if(bouge&&f.t>=0&&hypot(p.x-f.x,p.z-f.z)>.3)f.n=max(0,f.n-d*.4);ici();return r}
  f.t+=d;if(f.t<1)return r
  ici();f.n=min(4,Math.floor(f.n)+1);f.bord=false
  if(p.carry){p.botAim=h;p.power=clamp((L-2)/7,.1,.8);act(p,'throw');p.wait=.6;p.pas.v=0;p.pas.h=h;return true}
  const pad=platformAt(p.x,p.z)
  if(pad&&p.floor-q.floor>.6){ // en haut : il gagne le bord, puis saute
   if(auBord(p,pad)){if(sauter(p,q,pad))return true}
   else{f.h=dehors9(p,q,pad);f.part=1.1;f.bord=true;return true}
  }
  // La direction la plus longue sans obstacle ; à chaque échec, on s'écarte davantage de la ligne droite.
  let best=h+PI,score=-9;for(let i=0;i<12;i++){const w=h+i*tau/12;let L9=0;for(let k=1;k<=6;k++){const x=p.x-sin(w)*k*.5,z=p.z-cos(w)*k*.5;if(hypot(x,z)>radius-.6||!clearWay(p.x,p.z,x,z))break;L9=k*.5}
   const v=L9+.5*cos(w-h)*(2.5-f.n)+.6*Math.random();if(v>score){score=v;best=w}}
  f.h=best;f.part=.5+.3*f.n;return true
 }
 listeners.push(name=>{if(name==='round')for(const p of fighters)p.fige9=null})
}
//@@ chocs.js
'use strict'
// Les chocs. Un coup se lit sur le corps : la tête part, le buste plie ou pivote, le bras s'envole, le genou cède, puis tout revient
// en oscillant, comme un corps qui encaisse. Et un corps blessé ne se tient plus pareil : il se voûte, souffle, boite, serre ses côtes.
// Rien ici ne change les règles : seulement la pose. fight.corps donne le buste et la tête, fight.bras les deux mains.
const chocs={tete:[150,10.5],buste:[135,10],bassin:[210,14],main:[120,9.5]} // raideur, amortissement
const ressort9=()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0})
const corpsNeuf=()=>({tete:ressort9(),buste:ressort9(),bassin:ressort9(),brasG:ressort9(),brasD:ressort9(),las:0,boite:0,cote:0,serre:0,vacille:0})
const pousser=(r,x,y,z)=>{r.vx+=x;r.vy+=y;r.vz+=z}
function osciller(r,C,d,fin=coupe14()){
 const k=C[0],c=C[1];let x=r.x,y=r.y,z=r.z,vx=r.vx,vy=r.vy,vz=r.vz
 while(d>.00001){const h=min(fin,d);d-=h;vx+=(-x*k-vx*c)*h;x=clamp(x+vx*h,-1.2,1.2);vy+=(-y*k-vy*c)*h;y=clamp(y+vy*h,-1.2,1.2);vz+=(-z*k-vz*c)*h;z=clamp(z+vz*h,-1.2,1.2)}
 r.x=x;r.y=y;r.z=z;r.vx=vx;r.vy=vy;r.vz=vz
}
// L'élan d'un coup, dans le repère de celui qui le reçoit : bk le pousse en arrière, cote dit d'où vient la lame.
function encaisser(p,z,h,force,cote=1,plie=false){
 const c=p.choc??=corpsNeuf(),bk=-cos(p.h-h),r=sin(p.h-h),F=force,s=z.endsWith('G')?-1:1
 if(z==='tete'){pousser(c.tete,8.5*F*bk,-6.5*F*cote,6*F*(r+.55*cote));pousser(c.buste,2.4*F*bk,-1.6*F*cote,1.6*F*cote)}
 else if(z==='torse'){if(plie){pousser(c.buste,-4.6*F,0,1.2*F*r);pousser(c.tete,-5*F,0,0);pousser(c.bassin,0,-.5*F,.55*F*bk)}else{pousser(c.buste,2.6*F*bk,-5.4*F*cote,2.6*F*cote);pousser(c.tete,-2.6*F*bk,3.6*F*cote,-2*F*cote)}}
 else if(z.startsWith('bras')){pousser(c[z],3.1*F*s,2.4*F,3.4*F*max(.4,bk));pousser(c.buste,1*F*bk,-3.6*F*s,-1.9*F*s);pousser(c.tete,0,2*F*s,1.2*F*s)}
 else{pousser(c.bassin,.55*F*s,-1.5*F,.3*F*bk);pousser(c.buste,-1.7*F,0,-3.4*F*s);pousser(c.tete,1.6*F,0,2.6*F*s);c.boite=1}
}
// L'état du corps, de 0 (frais) à 1 (au bout) : la vie, puis le dernier souffle.
const fatigue=p=>!p.corps||!bot&&p.hp>=maxHP?0:clamp((68-p.hp)/68)*.75+(p.tapis?.12*p.tapis:0)
const plaieJambe=(p,z)=>p.corps&&!p.corps.perdu.has(z)?min(1,.42*p.corps.coups[z]+.16*(p.bleus?.[z]||0)):0
const pose9={px:0,py:0,pz:0,rx:0,ry:0,rz:0,tx:0,ty:0,tz:0}
fight.corps=(p,d)=>{
 const c=p.choc??=corpsNeuf(),o=pose9;o.px=o.py=o.pz=o.rx=o.ry=o.rz=o.tx=o.ty=o.tz=0
 if(roam?.active&&p===a||p.light)return null
 osciller(c.tete,chocs.tete,d);osciller(c.buste,chocs.buste,d);osciller(c.bassin,chocs.bassin,d);osciller(c.brasG,chocs.main,d);osciller(c.brasD,chocs.main,d)
 const libre=!p.k&&!p.guarding,F=fatigue(p),haleine=p.haleine||0,k=min(1,d*4.5)
 c.las=mix(c.las,libre?clamp(F*.9+haleine*.8):p.k==='hit'?0:F*.25,k);c.vacille=max(0,c.vacille-d*1.1)
 // Le souffle : plus court et plus ample à mesure que la vie s'en va.
 const pas=3.2+2.1*F+1.4*haleine;c.phase=(c.phase||0)+d*pas;const res=sin(c.phase)*(.006+.03*F+.05*haleine)
 o.py=c.bassin.y*.5-.05*c.las-.045*haleine+res*.35;o.px=c.bassin.x*.35;o.pz=c.bassin.z*.35
 o.rx=c.buste.x-.17*c.las-.26*haleine+res*1.5;o.ry=c.buste.y;o.rz=c.buste.z
 o.tx=c.tete.x+.12*c.las+.12*haleine-res*1.1;o.ty=c.tete.y;o.tz=c.tete.z
 // Boiter : le buste tombe du côté blessé quand ce pied porte.
 const G=plaieJambe(p,'jambeG'),D=plaieJambe(p,'jambeD'),pire=max(G,D),s=G>D?-1:1
 if(pire>0&&!p.corps.jambe){const M=p.legs?.find(l=>l.f===s),N9=p.legs?.find(l=>l.f===-s);c.porte=mix(c.porte||0,N9?.swing&&!M?.swing?1:0,min(1,d*14));const porte=c.porte*p.v; // le vrai pied blessé, quand il porte seul
 o.rz-=s*pire*(.05+.15*porte);o.py-=pire*(.012+.055*porte);o.rx-=.04*pire}
 if(c.vacille>0){const v=ease(c.vacille);o.rz+=.17*v*sin(t*7.3);o.rx+=.1*v*sin(t*5.1+1);o.tz+=.2*v*sin(t*6.2+2);o.tx+=.14*v*sin(t*4.4)}
 return o
}
// Les mains : la gauche se serre sur les côtes, l'arme s'abaisse, le bras touché s'envole.
fight.bras=(p,A,B)=>{
 const c=p.choc;if(!c||p.light||roam?.active&&p===a)return
 const calme=1-min(1,p.block*1.4),las=c.las*calme,C=p.corps
 if(!p.k&&C){
  const cotes=C.fer.torse<=0&&(C.coups.torse>0||(p.bleus?.torse||0)>1)?1:0;c.serre=mix(c.serre,cotes,part14(.08))
  if(c.serre>.02&&!hasShield(p))A.lerp(V(-.17,.07,-.35),c.serre*calme*.92)
  A.y-=.13*las;B.y-=.12*las;B.z+=.05*las;A.x+=.05*las
 }
 const g=c.brasG,r=c.brasD;A.x+=g.x*.5;A.y+=g.y*.5;A.z+=g.z*.5;B.x+=r.x*.5;B.y+=r.y*.5;B.z+=r.z*.5
}
// De combien la pointe de l'arme s'abaisse quand on n'en peut plus.
fight.pointe=p=>p.choc&&!p.k?.95*p.choc.las*(1-min(1,p.block*1.4)):0
listeners.push((name,e)=>{
 if(name==='round'||name==='town'||name==='mend'){for(const p of e?.p?[e.p]:fighters)p.choc=corpsNeuf()}
 else if(name==='hit'&&e.p.corps){
  const {p,q,kind,h}=e,z=kind==='kick'||kind==='rush'||kind==='shove'||kind==='onde'?kind==='onde'?p.act%2?'jambeG':'jambeD':'torse':e.spot?.z||'torse',lourd=clamp(.34+(e.full||e.points)*.052,.4,1.5)
  encaisser(p,z,h,p.k==='fall'?lourd*.5:lourd,q.cote||(q.second?-1:1),kind==='kick'||kind==='onde'||q.geste==='appuye'&&q.weapon!=='axe'&&q.weapon!=='hammer')
  if(p.balance>=3&&p.k!=='fall')p.choc.vacille=1
 }
 else if(name==='guard'&&e.p.corps){const c=e.p.choc??=corpsNeuf();pousser(c.buste,1.5,0,.8*(e.q.second?-1:1));pousser(c.brasG,0,.7,2.1)}
 else if(name==='parry'&&e.q.corps)encaisser(e.q,'brasD',e.p.h,1.2,1)
 else if(name==='land'&&e.p.corps)pousser((e.p.choc??=corpsNeuf()).bassin,0,-1.1,0)
})
//@@ lutte.js
'use strict'
// La lutte. Un combat peut finir au sol. On y arrive de trois façons : plaquer depuis une saisie, se jeter sur un rival renversé (Saisir),
// ou ceinturer en pleine charge (Charge, puis Saisir). Celui du dessus cogne, trois fois au plus. Celui du dessous se débat, en touchant vite,
// et le renverse, un peu plus vite à chaque fois. Le heaume saute, le visage marque. Ni lame ni coupure ici. Hors ligne seulement : en direct, la saisie reste fermée.
const lutte={on:true,temps:2.9,coups:3,rythme:.36,degats:[3,4],portee:3.3,effort:6.5}
const auSol=p=>p.k==='fall'&&!p.sol&&p.hp>0&&!p.air&&!p.sous&&p.u>.12&&p.u<.6
const peutLutter=(p,q)=>lutte.on&&!wire&&!roam?.active&&!(closing>0)&&p.hp>0&&!p.air&&!p.carry&&armsLeft(p)>0&&abs(p.floor-q.floor)<.35
function monter(p,q){
 if(!peutLutter(p,q)||!auSol(q))return false
 drop(p);p.guarding=false;Object.assign(p,{k:'lutte',u:0,d:lutte.temps,done:true,geste:null,held:0,charge:0,force:0,ceinture:false,act:(p.act||0)+1})
 p.monte={t:0,n:0,prochain:.42,effort:0,coup:0,bras:p.gaucher?-1:1,veut:false,porte:false,cote:sin(yaw-p.h)<0?-1:1};q.sous=p;q.u=max(q.u,.3);q.habitude=(q.habitude||0)+1;p.monte.besoin=max(2.6,lutte.effort*.78**(q.habitude-1))
 if(p===a)buffered=null
 foley(520,110,.22,.34);tone(150,62,.2,'triangle',.16);if(p===a)say('Cogne !',1.1);signal('lutte',{p,q});return true
}
// Fin de la prise. fuite : celui du dessous l'a renversé.
function lacher(p,fuite){
 const q=other(p),m=p.monte;p.monte=null;q.sous=null;signal('delie',{p,q,fuite:!!fuite,cote:m.cote});if(p.k!=='lutte')return
 const w=angle(q,p);p.k='';p.u=0;lutte.repos=t+(fuite?5:7)
 if(fuite){act(p,'hurt');Object.assign(p,{dir:w,force:7.4,spin:m.cote,d:.5,landed:false});q.u=max(q.u,.62);q.grace=t+.9;foley(900,180,.24,.34);cheer(.8);say(q===a?'Dégagé !':'Il se dégage !',1);signal('escape',{p:q})}
 else{act(p,'evade');if(p.k==='evade'){p.dir=w;p.dodgeSide=m.cote}q.grace=t+.55}
 p.wait=max(p.wait,.6)
}
// Un poing, un pommeau. Le premier coup sur un heaume l'ébranle, le deuxième le fait sauter.
function cogner(p,q){
 const m=p.monte,h=p.h,nu=q.corps.fer.tete<=0||q.outfit!=='armure',points=lutte.degats[+nu],peau=nu||typeof poings26==='object'&&!poings26.couvert(q,'tete'),spot={z:'tete',nu,peau,y:.62,fx:peau?gore&&nu?'blood':'mild':'block'}
 m.n++;q.cote=0;p.cote=m.bras;depenser(p,.035);damage(q,points);{const o=empoigne.on&&empoigne.touche(p);burst(o?{x:o.x-.36*sin(h),z:o.z-.36*cos(h),floor:o.y-1.26}:q,h,spot.fx,.7)}hitStop=.05
 tone(150,48,.16,'triangle',.24);foley(peau?620:1900,peau?120:420,.12,peau?.22:.36);if(!peau)tone(740,420,.12,'triangle',.07)
 signal('hit',{p:q,q:p,h,kind:'lutte',points,full:points+7,power:3.4,spot});p.cote=0
 const c=q.choc;if(c)pousser(c.tete,0,-9*m.bras,5*m.bras)
}
// Appelée à chaque pas par tick, à la place des gestes ordinaires.
fight.lutte=(p,q,d)=>{
 const m=p.monte;if(!m||q.k!=='fall'){lacher(p);return}
 m.t+=d;const bx=sin(q.h),bz=cos(q.h),k=min(1,d*(m.t<.3?11:16)),X=q.x-bx*.3,Z=q.z-bz*.3
 p.x=mix(p.x,X,k);p.z=mix(p.z,Z,k);p.h+=angleDiff(q.h+PI,p.h)*min(1,d*14);p.floor=mix(p.floor,q.floor,k)
 // Celui du dessous se débat : le joueur en touchant l'écran, le rival à sa mesure.
 if(q===b)m.effort+=d*(bot?(1.5+2.5*skill)*(manner?.grapple?1.25:1):.4);m.effort=max(0,m.effort-d*.55)
 if(q.sol||!q.hp||closing>0){lacher(p);return}
 if(m.effort>=m.besoin){lacher(p,true);return}
 // Celui du dessus cogne quand son bras est revenu.
 if(m.coup>0){m.coup-=d/lutte.rythme;if(!m.porte&&m.coup<.52){m.porte=true;cogner(p,q);if(!p.monte)return}if(m.coup<=0){m.coup=0;m.bras*=-1;m.prochain=m.t+(p===a?.04:.16+.3*(1-skill))}}
 else if(m.t>=m.prochain&&q.u>.3&&(p===a?m.veut:true)){m.veut=false;m.coup=1;m.porte=false;foley(1500,300,.1,.16)}
 if(m.n>=lutte.coups&&m.coup<=0||m.t>=lutte.temps)lacher(p)
}
// ---- Les commandes --------------------------------------------------------------------------------
{const faire=queueAction;queueAction=key=>{
 if(a.k==='lutte'&&!paused){if(key==='hit'&&a.monte)a.monte.veut=true;else if(['evade','grip','kick','rush'].includes(key))lacher(a);return}
 // Saisir en pleine charge : on ceinture au lieu de percuter.
 if(key==='grip'&&a.k==='rush'&&!a.done&&!paused&&peutLutter(a,b)){a.ceinture=true;say('Ceinture !',.7);return}
 faire(key)
}}
{const appel=fight.call;fight.call=(k,side)=>{if(a.k==='lutte'){if(a.monte)a.monte.veut=true;return}appel(k,side)}}
const seDebattre=()=>{const m=a.sous?.monte;if(!m||paused)return false;m.effort++;m.sursaut=1;foley(460,180,.08,.15);return true}
document.addEventListener('pointerdown',e=>{if(a.sous&&!e.target?.closest?.('header,dialog,.sheet'))seDebattre()},{capture:true,passive:true})
document.addEventListener('keydown',e=>{if(a.sous&&!e.repeat&&['Space','Enter','KeyF','KeyC'].includes(e.code))seDebattre()})
// ---- Ce qui y mène ----------------------------------------------------------------------------------
listeners.push((name,e)=>{
 if(name==='round'||name==='town'){lutte.repos=0;lutte.zoom=lutte.pente=null;for(const p of fighters)Object.assign(p,{monte:null,sous:null,ceinture:false,suit9:0,habitude:0})}
 // Un rival qui aime le corps à corps ceinture parfois, lui aussi. La charge ordinaire, elle, ne change pas.
 else if(name==='act'){if(e.k==='rush')e.p.ceinture=e.p===b&&!wire&&bot&&Math.random()<(manner?.grapple>=.3?manner.grapple*.6:0);if(e.k==='slam')e.p.suit9=t+1.3}
 else if(name==='hit'&&e.kind==='rush'&&e.q.ceinture)e.q.suit9=t+.9
 else if(name==='tick'&&!wire){
  for(const p of fighters){
   const q=other(p);if(p.suit9>t&&auSol(q)&&q.u>.16&&(!p.k||['slam','rush'].includes(p.k)&&p.u>.3)&&dist(p,q)<3.4){p.suit9=0;p.k='';monter(p,q)}
   if(p.sous&&p.sous.monte?.sursaut>0)p.sous.monte.sursaut-=e.d*5
  }
  // La vue passe de côté, pour voir les deux visages, puis revient où elle était.
  const p=fighters.find(p=>p.monte&&(p===a||a.sous===p)),cap=p?p.h+p.monte.cote*(1.72+.16*sin(p.monte.t*1.3)):fer9.actif?fer9.h+fer9.cote*1.42:null;if(cap!==null&&!gentle){lutte.zoom??=zoom;if(!fingers.size){const k=1-Math.exp(-e.d*(p?5:7));yaw+=angleDiff(cap,yaw)*k;zoom=mix(zoom,p?5.1-.22*p.monte.t:4.7,k);if(!p){lutte.pente??=pitch;pitch=mix(pitch,.09,k)}}}
  if(lutte.pente!=null&&!fer9.actif){pitch=mix(pitch,lutte.pente,1-Math.exp(-e.d*5));if(abs(pitch-lutte.pente)<.01)lutte.pente=null}
  if(cap===null&&lutte.zoom!=null){zoom=mix(zoom,lutte.zoom,1-Math.exp(-e.d*4));if(abs(zoom-lutte.zoom)<.02){zoom=lutte.zoom;lutte.zoom=null}}
  // Le rival se jette parfois sur toi quand tu es renversé : une chance par chute.
  if(bot&&!b.k&&auSol(a)&&a.u>.2&&b.chute9!==a.act+'/'+a.dir){b.chute9=a.act+'/'+a.dir;if(t>(lutte.repos||0)&&dist(a,b)<3.1&&peutLutter(b,a)&&Math.random()<(manner?.grapple??.2*skill)){b.repli=null;act(b,'grip');b.wait=.4}}
 }
})
// Le bouton Saisir vise un rival au sol : on couvre la distance d'un bond.
const bondLutte=(p,q)=>p.k==='grip'&&auSol(q)&&peutLutter(p,q)&&dist(p,q)<lutte.portee
// ---- La pose ----------------------------------------------------------------------------------------
{const corps0=fight.corps;fight.corps=(p,d)=>{
 const o=corps0?.(p,d);if(!o||p.k!=='lutte'||!p.monte)return o
 const m=p.monte,e=ease(m.t/.22),c=m.coup,leve=c>.52?ease((1-c)/.48):c>0?ease(c/.52)*.35:.35*ease(min(1,m.t*2)),frappe=c>0&&c<=.52?sin(PI*clamp(c/.52)):0
 o.py-=.1*e;o.pz-=.44*e;o.rx-=(.3-.34*leve+.3*frappe)*e; // assis sur le ventre de l'autre, les genoux de part et d'autre
  o.ry+=m.bras*(-.5*leve+.55*frappe)*e;o.tx-=.16*e;return o
}}
{const bras0=fight.bras;fight.bras=(p,A,B)=>{
 bras0?.(p,A,B)
 if(p.k==='lutte'&&p.monte){
  const m=p.monte,c=m.coup,e=ease(m.t/.2),haut=c>.52?ease((1-c)/.48):c>0?ease(c/.52)*.25:.3,bas=c>0&&c<=.52?sin(PI*clamp(c/.52)):0,f=m.bras,[X,Y]=f>0?[B,A]:[A,B]
  X.lerp(V(f*mix(.46,.03,bas),mix(.4+.62*haut,.58,bas),mix(-.36+.3*haut,-.7,bas)),e);Y.lerp(V(-f*.17,.16,-.5),e)
 }else if(p.sous?.monte){const s=.05*sin(t*21);A.lerp(V(-.2+s,.86,-.55),.9);B.lerp(V(.22+s,.9+s,-.56),.9)}
}}
fight.pieds=p=>p.k==='lutte'&&p.monte?[-.17,-.1,.17,-.1]:null
// ---- À l'écran --------------------------------------------------------------------------------------
{const affiche=updateHud;updateHud=()=>{
 affiche();const o=$('#releve'),m=a.sous?.monte;if(!o)return
 const texte=m?'Dégage-toi !':'Relève-toi !';if((m||a.sol)&&lutte.texte!==texte){lutte.texte=texte;const b9=o.querySelector?.('b');if(b9)b9.textContent=texte}
 if(m&&!paused){o.hidden=false;o.style.setProperty('--part',(100*clamp(m.effort/m.besoin)).toFixed(1)+'%');o.classList.toggle('tape',m.sursaut>.5)}
 if(a.k==='lutte'){setText('#hitLabel','Cogner');setText('#gripLabel','Lâcher')}else if(!a.k&&auSol(b)&&peutLutter(a,b)&&dist(a,b)<lutte.portee)setText('#gripLabel','Sauter')
 $('#grip').classList.toggle('appel',!a.k&&auSol(b)&&peutLutter(a,b)&&dist(a,b)<lutte.portee);$('#hit').classList.toggle('appel',a.k==='lutte')
}}
//@@ croise.js
'use strict'
// Le fer croisé. Quand deux coups partent en même temps, les lames se rencontrent : étincelles, les deux chevaliers poussent, front contre front.
// Celui qui touche l'écran le plus vite l'emporte : l'autre recule, ouvert, sa garde entamée. Aucune vie perdue, seulement l'avantage.
const croise={on:true,duree:1.7,repos:5,apres:0,force:.115}
const fer9={actif:false,m:0,t:0,x:0,z:0,h:0,y:0,cri:0}
const peutCroiser=(p,q)=>croise.on&&!wire&&bot&&!(closing>0)&&t>croise.apres&&p.k==='hit'&&!p.done&&p.u>.2&&p.u<.6&&q.k==='hit'&&p.armed&&q.armed&&p.weapon!=='hands'&&q.weapon!=='hands'&&!['fauche','tete'].includes(p.geste)&&!['fauche','tete'].includes(q.geste)&&cos(p.h-q.h)<-.7&&abs(p.floor-q.floor)<.2&&!p.corps?.jambe&&!q.corps?.jambe
fight.croise=(p,q)=>{
 if(!peutCroiser(p,q))return false
 const h=angle(a,b);Object.assign(fer9,{actif:true,m:0,t:0,x:(a.x+b.x)/2,z:(a.z+b.z)/2,h,y:a.floor,cri:0,cote:sin(yaw-h)<0?-1:1,touche:false});croise.apres=t+croise.duree+croise.repos
 for(const f of fighters){Object.assign(f,{k:'croise',u:0,d:croise.duree,done:true,geste:null,held:0,charge:0,force:0});f.h=f===a?h:h+PI}
 buffered=null;hitStop=.09;burst(a,h,'block',1.35);clang();tone(1320,660,.3,'triangle',.1);foley(3200,900,.3,.4);cheer(1.1);signal('croise',{p:a,q:b});return true
}
function decroiser(gagne){
 fer9.actif=false;for(const p of fighters){p.pose=p.point=null;if(p.k==='croise'){p.k='';p.u=0}}
 if(closing>0||gagne===undefined)return // une chute, un tonneau : les lames se séparent d'elles-mêmes
 if(gagne===null){for(const p of fighters){act(p,'hurt');Object.assign(p,{dir:angle(other(p),p),force:4.2,landed:false})}say('Les lames se séparent',1);return}
 const p=gagne,q=other(p);act(q,'hurt');Object.assign(q,{dir:angle(p,q),force:7.6,landed:false,spin:1});q.d=.62;q.tenue=max(.12,q.tenue-.34);q.balance=min(4,(q.balance||0)+2);q.comboTime=t;q.wait=max(q.wait,.8);p.wait=0
 clang();foley(900,160,.24,.4);tone(p===a?520:300,p===a?1040:150,.22,'triangle',.12);hitStop=.05;say(p===a?'Tu l’emportes ! Frappe !':'Il te repousse !',1.2);signal('perce',{p,q})
}
listeners.push((name,e)=>{
 if(name==='round'||name==='town'){fer9.actif=false;croise.apres=t+3;for(const p of fighters)if(p.pose===poseCroise){p.pose=p.point=null}}
 if(name!=='tick'||!fer9.actif)return
 const F=fer9,d=e.d;if(a.k!=='croise'||b.k!=='croise'||closing>0){decroiser(undefined);return}
 F.t+=d;F.m-=d*(.3+.62*skill)*(1+.25*sin(t*5));if(energie.on)F.m+=d*.3*(a.tenue-b.tenue); // qui a gardé des forces pousse mieux
 F.m-=F.m*d*.25
 // Front contre front : le milieu glisse vers celui qui cède.
 const cx=F.x-sin(F.h)*F.m*.55,cz=F.z-cos(F.h)*F.m*.55,k=min(1,d*22);for(const [p,s] of [[a,1],[b,-1]]){p.x=mix(p.x,cx+sin(F.h)*tenueFer.ecart*s,k);p.z=mix(p.z,cz+cos(F.h)*tenueFer.ecart*s,k);p.h+=angleDiff(F.h+(s>0?0:PI),p.h)*k;p.pose=poseCroise;p.point=[tenueFer.vers,tenueFer.haut+.04*sin(t*31+s)]}
 if((F.cri-=d)<0){F.cri=.13+.1*Math.random();burst({x:cx,z:cz,floor:F.y},F.h+PI*Math.random(),'block',1.42);foley(2600+900*Math.random(),1500,.07,.1)}
 if(F.m>=1)decroiser(a);else if(F.m<=-1)decroiser(b);else if(F.t>=croise.duree)decroiser(abs(F.m)<.12?null:F.m>0?a:b)
})
const tenueFer={x:.16,y:.92,z:-.6,vers:.12,haut:.9,ecart:1.16,bx:-.56,by:.3,bz:-.12} // les mains devant le menton, les lames en croix entre les deux heaumes, l'écu écarté
const poseCroise=(A,B)=>{const s=.018*sin(t*37),f=tenueFer;B.lerp(V(f.x+s,f.y,f.z),.95);A.lerp(V(f.bx,f.by,f.bz),.9)}
{const corps1=fight.corps;fight.corps=(p,d)=>{const o=corps1?.(p,d);if(o&&p.k==='croise'){const s=p===a?1:-1,m=clamp(fer9.m*s,-1,1);o.rx-=.24+.12*m;o.py-=.07;o.pz-=.05;o.tx+=.12;o.rz+=.03*sin(t*29+s)}return o}}
const pousserFer=()=>{if(!fer9.actif||paused)return false;fer9.m+=croise.force;foley(1900,700,.05,.12);return true}
document.addEventListener('pointerdown',e=>{if(fer9.actif&&!e.target?.closest?.('header,dialog,.sheet')&&pousserFer())fer9.touche=true},{capture:true,passive:true})
{const faire=queueAction;queueAction=key=>{if(a.k==='croise'){if(key==='hit'){if(fer9.touche)fer9.touche=false;else pousserFer()}return}faire(key)}}
{const appel=fight.call;fight.call=(k,side)=>{if(a.k==='croise')return;appel(k,side)}}
{const affiche=updateHud;updateHud=()=>{affiche();const o=$('#releve');if(!o)return;if(fer9.actif&&!paused){const b9=o.querySelector?.('b');if(lutte.texte!=='Fer croisé !'){lutte.texte='Fer croisé !';if(b9)b9.textContent='Fer croisé !';o.classList.add('fer')}o.hidden=false;o.style.setProperty('--part',(50+50*clamp(fer9.m,-1,1)).toFixed(1)+'%');setText('#hitLabel','Pousser')}else if(o.classList.contains?.('fer'))o.classList.remove('fer');$('#hit').classList.toggle('appel',fer9.actif||a.k==='lutte')}}
//@@ elan.js
'use strict'
// L'élan. Un corps en armure pèse : il prend son temps pour partir, dépasse sa pose, revient. Ici, rien ne saute d'une pose à l'autre :
// chaque changement part de la pose précédente et la rejoint en un dixième de seconde. Le buste et la grosse tête suivent les départs et les
// arrêts, on se fend pour frapper, on se cambre pour le coup de pied, on titube quand on est touché. Seulement la pose : aucune règle ne change.
const elan={on:true,vif:{hit:36,hurt:58,fall:30,kick:34,evade:34,rush:26,croise:26}}
const elanDe=p=>p.elan9??={cle:null,t:1,v:30,off:new Float32Array(15),fin:new Float32Array(15),q:new T.Quaternion(),dq:new T.Quaternion(),neuf:true,lx:p.x,lz:p.z,vx:0,vz:0,repos:0,jeu:'',jt:0,n:0}
const elanLibre=p=>elan.on&&!p.light&&!(roam?.active&&p===a)&&!p.ride
{
 // Les courbes d'un geste : armer, partir, tenir, revenir.
 const cloche=(u,a,b,c,d)=>ease((u-a)/(b-a))-ease((u-c)/(d-c))
 // La course suit les vrais pieds : l'épaule part à l'opposé du pied qui avance, le corps descend quand on s'étire, passe au-dessus de la jambe
 // qui porte, et le buste plonge dans le sens de la marche. La tête, elle, reste à l'horizontale. En ville, la même marche, plus tranquille.
 const marcher=(p,d,o,f)=>{
  const e=elanDe(p),k=p.k;if(k&&k!=='rush'||p.v<=.03||p.carry||!p.legs){e.pas=(e.pas||0)*max(0,1-d*10);return}
  const v=p.v*(p.guarding?.6:1)*f,[L,D9]=p.legs[0].f<0?p.legs:[p.legs[1],p.legs[0]],av=-(p.rz||0),la=p.rx||0,w=sin(p.walk)*p.v
  const s=clamp(-(sin(p.h)*(D9.px-L.px)+cos(p.h)*(D9.pz-L.pz))/.46,-1,1)||0;e.pas=mix(e.pas||0,s,min(1,d*22));e.appui=mix(e.appui||0,L.swing&&!D9.swing?1:D9.swing&&!L.swing?-1:0,min(1,d*13));const q=e.pas,z=abs(q)
  o.px+=-.042*w+.034*v*e.appui;o.py+=-.042*w*sin(p.walk)+v*(.05*(1-z)-.04);o.ry+=-.069*w-.15*v*q;o.rz+=-.049*w-.045*v*e.appui-.05*v*la;o.rx-=v*f*(av>0?.2:.06)*av;o.tx+=v*f*(av>0?.15:.03)*av;o.ty+=.1*v*q;o.tz+=.05*v*la+.03*v*e.appui
 }
 const enVille=p=>elan.on&&!p.light&&roam?.active&&p===a&&!p.ride&&!(p.siege>.01)
 const corps2=fight.corps;fight.corps=(p,d)=>{
  let o=corps2?.(p,d);if(!o&&enVille(p)){o=pose9;for(const n in o)o[n]=0;marcher(p,d,o,.72);return o}
  if(!o||!elanLibre(p))return o
  const e=elanDe(p),k=p.k,u=p.u,c=p.choc
  // Départs, arrêts, volte-face : la vitesse change, le haut du corps suit avec un temps de retard.
  let dx=p.x-e.lx,dz=p.z-e.lz;e.lx=p.x;e.lz=p.z;if(d>1e-4&&hypot(dx,dz)<.4){
   const vx=dx/d,vz=dz/d,ax=vx-e.vx,az=vz-e.vz;e.vx=mix(e.vx,vx,min(1,d*30));e.vz=mix(e.vz,vz,min(1,d*30))
   if(k!=='fall'&&k!=='lutte'){const g=min(1,d*30),af=-(ax*sin(p.h)+az*cos(p.h))*g,al=(ax*cos(p.h)-az*sin(p.h))*g;pousser(c.buste,.42*af,0,-.4*al);pousser(c.tete,.62*af,0,-.55*al)}
  }else e.vx=e.vz=0
  marcher(p,d,o,1)
  if(k==='hit'&&!p.geste){ // se fendre : le poids recule, puis tombe sur la jambe avant avec la lame
   const arme=cloche(u,0,.24,.26,.4),fente=cloche(u,.26,.46,.6,.96),s=p.second?-1:1;o.pz+=.07*arme-.1*fente;o.py-=.03*arme+.055*fente;o.rx+=.09*arme-.05*fente;o.ry+=s*(-.12*arme+.16*fente);o.rz+=s*.05*fente;o.tx-=.05*arme-.09*fente
  }else if(k==='kick'){ // le genou monte, la hanche pousse, le buste se cambre
   const pre=cloche(u,0,.18,.2,.36),ext=cloche(u,.2,.38,.5,.78);o.rx+=.42*ext-.16*pre;o.ry+=.34*ext-.12*pre;o.rz+=.1*ext;o.pz-=.14*ext;o.py+=.035*ext-.06*pre;o.tx-=.3*ext;o.ty-=.22*ext
  }else if(k==='hurt'){
   const n=sin(PI*sqrt(u)),bk=-cos(p.h-p.dir),r=sin(p.h-p.dir),F=clamp((p.force||4)/6,.5,1.4);o.rx+=.2*n*bk*F;o.rz+=.2*n*r*F;o.py-=.05*n;o.pz+=.05*n*bk;o.tx-=.16*n*bk*F
  }else if(k==='rush'){ // tête baissée, l'écu devant, le corps bondit d'un appui sur l'autre
   const f=cloche(u,.12,.3,.68,.95),b9=sin(t*21);o.rx-=.14*f;o.py+=.06*f*abs(b9)-.03*f;o.ry+=.13*f*b9;o.rz+=.06*f*b9;o.tx+=.16*f
  }else if(k==='evade'){const f=sin(PI*u);o.py-=.06*f;o.rz+=.1*f*p.dodgeSide;o.tz-=.12*f*p.dodgeSide}
  else if(k==='fall'&&p.chute9){const c=p.chute9,w=c.w;o.rx+=c.B[3]*w;o.tx+=c.B[4]*w;o.tz+=c.roule*w;o.ty+=.4*c.roule*w}
  else if(k==='held'){o.ry+=.17*sin(t*6.1);o.rx+=.08+.1*sin(t*4.7);o.rz+=.07*sin(t*5.3+1);o.tz+=.16*sin(t*5.3);o.tx-=.12*sin(t*4.7)} // tenu, il se débat ; l'autre tient bon
  else if(k==='hold'){o.ry+=.08*sin(t*6.1+2.6);o.rx-=.06+.05*sin(t*4.7+.5);o.py-=.03;o.rz+=.03*sin(t*5.3)}
  else if(k==='croise'){ // arc-boutés : la jambe arrière pousse, le buste tombe sur les lames ; celui qui cède se redresse
   const m=clamp(fer9.m*(p===a?1:-1),-1,1),tremble=sin(t*43+p.h)*.02+sin(t*29)*.012;o.rx-=.16+.12*m;o.py-=.09+.03*m;o.pz-=.09*m;o.rz+=tremble;o.ry+=.06*sin(t*3.1)+tremble;o.tx+=.2+.08*m;o.tz+=.05*sin(t*5.3)
  }else if(!k&&!p.guarding&&p.v<.2){ // au repos : le poids passe d'un pied à l'autre, l'épaule roule, on se donne du cœur
   const s=sin(t*1.15+(p===a?0:2)),q=sin(t*.63+1);o.px+=.022*s;o.rz+=.022*s;o.ry+=.05*q;o.tz-=.018*s;o.ty-=.07*q
   if(e.jeu){const w=e.jt/e.jd,f=sin(PI*w);if(e.jeu==='epaules'){o.ry+=.22*sin(tau*w);o.py+=.03*f;o.tz+=.16*sin(tau*w);o.tx-=.08*f}else if(e.jeu==='ecu'){o.rx-=.08*f;o.ry-=.2*f;o.tx+=.12*f}else{o.rx+=.05*f;o.ry+=.12*sin(tau*w)}}
  }
  return o
 }
 const bras2=fight.bras;fight.bras=(p,A,B)=>{
  bras2?.(p,A,B)
  if(enVille(p)&&!p.armed&&p.v>.03){const q=(elanDe(p).pas||0)*p.v*(p.calm||0),w=p.v*sin(p.walk)*.36*(p.calm||0);A.z+=-w-.33*q;B.z+=w+.33*q;A.y+=.06*abs(q);B.y+=.06*abs(q)} // en ville, le bras gauche part avec le pied droit
  if(!elanLibre(p))return
  const k=p.k,u=p.u,e=elanDe(p)
  if(!k&&p.v>.03&&!p.carry&&p.calm<.5){const w=p.v*sin(p.walk)*.134,v=p.v*(1-.75*(p.block||0)),q=e.pas||0;A.z+=-w*(1-(p.block||0))-.17*v*q;A.y+=.05*v*abs(q)-.02*v;B.z+=w+.15*v*q;B.y+=.06*v*max(0,-q)-.02*v} // les bras balancent avec les pieds
  if(k==='kick'){const pre=cloche(u,0,.18,.2,.36),ext=cloche(u,.2,.38,.5,.78);A.x+=.1*ext;A.y+=.2*ext+.05*pre;A.z-=.14*ext;B.x+=.2*ext;B.y+=.1*ext-.03*pre;B.z+=.42*ext-.05*pre}
  else if(k==='fall'&&p.chute9&&!p.sous){ // battre l'air, amortir, se tenir le ventre, pousser sur le sol
   const c=p.chute9,M=c.M,w=c.w*ease(u/.07)*(1-ease((u-.88)/.12)),g=p.gaucher?-1:1,[X,Y]=g>0?[A,B]:[B,A],m=c.mort,s=.05*sin(t*(p===a?2.3:2.1))*(1-m)
   X.lerp(V(g*mix(M[0],-.8,m),mix(M[1],.16,m)+s,mix(M[2],.2,m)-s),w);Y.lerp(V(g*M[3],M[4],M[5]),w)
  }
  else if(k==='hurt'){const n=sin(PI*sqrt(u));A.x-=.17*n;A.y+=.17*n;A.z+=.12*n;B.x+=.19*n;B.y+=.24*n;B.z+=.16*n}
  else if(k==='hit'&&!p.geste&&p.armed){const f=cloche(u,.26,.46,.6,.96);A.x-=.12*f;A.y+=.05*f;A.z+=.2*f;B.y+=.105*f} // l'écu part en arrière et fait balancier
  else if(k==='rush'){const f=cloche(u,.12,.3,.68,.95);A.lerp(V(-.17,.42,-.66),f*.75)}
  else if(!k&&e.jeu&&p.armed){const w=e.jt/e.jd,f=sin(PI*w)
   if(e.jeu==='ecu'){const tape=max(0,sin(tau*2*w));A.lerp(V(-.2,.36,-.6),f*.85);B.lerp(V(.06-.05*tape,.44,-.66-.06*tape),f*.9)}
   else if(e.jeu==='moulinet')B.lerp(V(.52+.1*sin(tau*w),.36+.1*cos(tau*w),-.42),f)}
 }
 const pieds2=fight.pieds;fight.pieds=p=>{
  const o=pieds2?.(p);if(o||!elanLibre(p))return o
  const k=p.k,u=p.u
  if(k==='hit'){const w=u>.2&&u<.72?1:0,s=p.second;return w?s?[.03,-.26,-.05,.12]:[-.05,.12,.03,-.26]:null}
  if(k==='hurt'&&u<.7)return p.act%2?[-.05,.24,.03,-.02]:[-.03,-.02,.05,.24]
  if(k==='croise')return [-.07,-.2,.08,.33]
  if(k==='rush'&&u<rushStart)return [-.04,-.16,.05,.24]
  return null
 }
 const pointe2=fight.pointe;fight.pointe=p=>(pointe2?.(p)||0)+(elanLibre(p)&&!p.k?.035*sin(t*1.9+p.h)+(p.elan9?.jeu==='moulinet'?-.5*sin(PI*p.elan9.jt/p.elan9.jd):0):0)
 // ---- Le fondu : ce que la pose précédente avait de différent s'efface vite, sans secousse. -------------------
 const X=new Float32Array(15),q1=new T.Quaternion(),q2=new T.Quaternion(),repos9=new T.Quaternion()
 fight.fondu=(p,A,B,d)=>{
  if(!elanLibre(p)){if(p.elan9)p.elan9.neuf=true;return}
  const e=elanDe(p),P=p.body.position,R=p.body.rotation,H=p.head.rotation
  X[0]=P.x;X[1]=P.y;X[2]=P.z;X[3]=R.x;X[4]=R.y;X[5]=R.z;X[6]=H.x;X[7]=H.y;X[8]=H.z;X[9]=A.x;X[10]=A.y;X[11]=A.z;X[12]=B.x;X[13]=B.y;X[14]=B.z
  // Le geste en cours, en un mot ; on ne l'écrit que lorsqu'il change (e.cle : null quand contacts.js veut repartir de la pose présente).
  const M14=e.mot14??={k:null,act:0,geste:'',n:0},geste=p.geste||'',n=(p.carry?1:0)+(p.armed?0:2)+(p.gaucher?4:0)+(p.pose?8:0)
  let cle=e.cle;if(cle===null||M14.k!==p.k||M14.act!==p.act||M14.geste!==geste||M14.n!==n){M14.k=p.k;M14.act=p.act;M14.geste=geste;M14.n=n;cle=p.k+'/'+p.act+'/'+geste+(p.carry?'c':'')+(p.armed?'':'n')+(p.gaucher?'g':'')+(p.pose?'p':'')}
  if(e.cle!==cle){if(!e.neuf){for(let i=0;i<15;i++)e.off[i]=e.fin[i]-X[i];e.t=0;e.v=elan.vif[p.k]||28}else e.t=9;e.cle=cle;e.lame=!e.neuf;e.neuf=false}
  e.t+=d;const w=e.t<1?(1+e.v*e.t)*Math.exp(-e.v*e.t):0
  if(w>.002)for(let i=0;i<15;i++)X[i]+=e.off[i]*w
  P.set(X[0],X[1],X[2]);R.set(X[3],X[4],X[5]);H.set(X[6],X[7],X[8]);A.set(X[9],X[10],X[11]);B.set(X[12],X[13],X[14]);p.face.rotation.copy(H);e.fin.set(X);e.w=w
  // Le cimier a son propre poids.
  if(p.choc){const c=p.choc.tete,Q=p.plume.rotation;Q.set(Q.x+clamp(c.vx*.05,-.4,.4),Q.y,clamp(-c.vz*.05-c.z*.3,-.45,.45))}
 }
 fight.lame=(p,d)=>{
  if(!elanLibre(p))return
  const e=elanDe(p),q=p.sword.quaternion;if(e.lame){e.lame=false;e.dq.copy(e.q).multiply(q1.copy(q).invert())}
  if(e.w>.002&&e.t<1)q.premultiply(q2.copy(repos9).slerp(e.dq,min(1,e.w)));e.q.copy(q)
 }
 // ---- Tomber, rester à terre, se relever. -----------------------------------------------------------------------
 // Plus de planche qui bascule : le genou lâche, le bassin tombe le premier, les pieds volent, le dos rebondit. Par terre, un genou plié,
 // une main au ventre, on cherche son souffle. Pour se relever, les pieds se plantent, le buste roule en avant, la main pousse.
 // Une ligne par moment de la chute (u). Entre deux lignes, la courbe garde son élan.
 //   bassin : bascule, hauteur, recul, buste, tête · jambes : hauteur, avancée et pointe du pied, genou plié puis jambe longue · bras : écu, arme
 const chute9={
  bassin:[[0,0,.68,0,0,0],[.07,.2,.57,.1,-.24,.26],[.15,.78,.5,.26,-.1,-.2],[.235,1.34,.33,.34,.1,-.42],[.3,1.2,.32,.35,-.12,.22],[.37,1.31,.31,.34,.02,-.04],[.44,1.29,.31,.34,0,0],[.6,1.29,.31,.34,0,0],[.7,.86,.36,.3,-.42,.3],[.8,.3,.42,.13,-.62,.34],[.9,.04,.56,.02,-.34,.16],[1,0,.68,0,0,0]],
  jambes:[[0,.151,0,0,.151,0,0],[.07,.151,-.06,0,.16,-.05,.2],[.15,.42,-.26,.9,.3,-.34,.7],[.235,.84,-.2,1.6,.64,-.32,1.4],[.3,.68,-.12,1.3,.42,-.36,1.3],[.37,.24,-.08,.5,.16,-.33,1.1],[.44,.151,-.08,0,.12,-.31,1.05],[.6,.151,-.08,0,.12,-.31,1.05],[.68,.151,-.05,0,.2,-.16,.4],[.76,.151,-.02,0,.151,0,0],[1,.151,0,0,.151,0,0]],
  bras:[[0,-.5,.2,-.45,.55,.2,-.45],[.07,-.58,.42,-.6,.6,.46,-.56],[.15,-.8,.7,-.3,.82,.72,-.26],[.235,-.86,.72,.02,.88,.66,.05],[.3,-.84,.36,-.3,.86,.3,-.22],[.38,-.8,.14,.18,.84,.12,.2],[.46,-.3,.06,-.36,.82,.1,.2],[.6,-.3,.06,-.36,.82,.1,.2],[.7,-.34,-.1,-.44,.66,-.14,.26],[.8,-.3,-.16,-.5,.6,-.34,-.02],[.9,-.4,0,-.42,.58,-.1,-.2],[1,-.5,.2,-.4,.55,.1,-.35]]}
 const courbe9=(K,u,o)=>{
  let i=0;while(i<K.length-2&&u>K[i+1][0])i++;const p0=K[max(0,i-1)],p1=K[i],p2=K[i+1],p3=K[min(K.length-1,i+2)],h=p2[0]-p1[0],s=clamp((u-p1[0])/h),s2=s*s,s3=s2*s
  for(let k=1;k<p1.length;k++){const m1=(p1[k]-p0[k])*(p2[k]-p1[k])>0?(p2[k]-p0[k])/(p2[0]-p0[0])*h:0,m2=(p2[k]-p1[k])*(p3[k]-p2[k])>0?(p3[k]-p1[k])/(p3[0]-p1[0])*h:0;o[k-1]=(2*s3-3*s2+1)*p1[k]+(s3-2*s2+s)*m1+(3*s2-2*s3)*p2[k]+(s3-s2)*m2}
  return o
 }
 const angle9=new T.Euler(),pied9=V()
 fight.chute=(p,d)=>{
  if(!elanLibre(p))return null
  const e=elanDe(p),c=e.chute??={B:[],J:[],M:[],qi:new T.Quaternion(),w:0,pris:0,mort:0},u=p.u,s=p.sol
  if(u<.05&&!p.air){c.w=1;c.pris=c.mort=0}c.w=mix(c.w,p.air?0:1,min(1,d*12));c.pris=mix(c.pris,p.sous?1:0,min(1,d*9));c.mort=mix(c.mort,!p.hp&&!s?ease((u-.4)/.16):0,min(1,d*9))
  courbe9(chute9.bassin,u,c.B);courbe9(chute9.jambes,u,c.J);courbe9(chute9.bras,u,c.M)
  // À terre : le ventre se soulève, la jambe repousse le sable, la tête roule. Plus on se débat, plus ça bouge. Un vaincu ne bouge plus.
  const la=ease((u-.38)/.08)*(1-ease((u-.6)/.07))*(1-c.mort),vif=la*(p.sous?.9:s?.35+.65*(s.part||0)+.5*(s.sursaut||0):.5),B=c.B,J=c.J,k=t+(p===a?0:1.7)
  B[0]+=.05*vif*sin(k*2.1);B[1]+=.012*la*sin(k*3.4)+.03*vif*max(0,sin(k*2.6));B[3]-=.16*vif*max(0,sin(k*2.6));B[4]+=.2*vif*sin(k*2.6)-.1*c.mort
  J[1]-=.07*vif*sin(k*3.1);J[4]+=.12*vif*(.5+.5*sin(k*3.1+2));J[5]+=.25*vif*sin(k*3.1+2)
  if(c.mort>.01){J[0]=mix(J[0],.12,c.mort);J[1]=mix(J[1],-.27,c.mort);J[2]=mix(J[2],1.15,c.mort)} // les deux jambes à plat
  c.alt=p.alt||0;c.H=B[1];c.Z=B[2]*(1-c.pris);c.f1=p.spin>0?-1:1;c.X=.252+.07*la+.1*c.mort
  const roule=sin(PI*clamp((u-.6)/.4))
  c.rx=B[0];c.ry=(p.spin||1)*(.16*ease(u/.2)*(1-ease((u-.6)/.3))+.05*c.mort);c.rz=(p.wobble||0)*.3+.09*vif*sin(k*1.9)-.2*roule*(p.gaucher?-1:1)*(1-c.pris)
  c.qi.setFromEuler(angle9.set(c.rx,c.ry,c.rz)).invert();c.roule=.3*vif*sin(k*1.3)+c.mort*.34*(p.spin||1);return c
 }
 fight.bassin=(p,c)=>{const r=p.rig,w=c.w;r.position.y=mix(r.position.y,c.H+c.alt,w);r.position.z=c.Z*w;r.rotation.x=mix(r.rotation.x,c.rx,w);r.rotation.y=mix(r.rotation.y,c.ry,w);r.rotation.z=mix(r.rotation.z,c.rz,w)}
 // Le pied reste où il est posé pendant que le bassin tourne autour : on part de sa place dans le monde.
 fight.jambe=(p,c,ank,f,tilt)=>{
  const i=f===c.f1?0:3,bout=1-ease(min(p.u,1-p.u)/.1),v=pied9.set(f*mix(c.X,.252,bout),c.J[i]-c.H,c.J[i+1]+f*.044*bout-c.Z).applyQuaternion(c.qi)
  v.y-=.05;const L=v.length();if(L>.655)v.multiplyScalar(.655/L);v.y+=.73;v.x-=f*.222;ank.lerp(v,c.w);return mix(tilt,c.J[i+2]-c.rx,c.w)
 }
 // ---- Au repos, chacun s'occupe : rouler les épaules, frapper son écu, faire tourner sa lame. ----------------
 const jeux9=['epaules','ecu','moulinet']
 listeners.push((name,e)=>{
  if(name==='round'||name==='town'){for(const p of fighters)if(p.elan9)Object.assign(p.elan9,{neuf:true,cle:null,vx:0,vz:0,lx:p.x,lz:p.z,jeu:'',repos:0,pointe:false})}
  else if(name==='tick')for(const p of fighters){
   const o=elanDe(p),calme=!p.k&&!p.guarding&&p.v<.15&&dist(a,b)>2.9&&!(closing>0)&&!p.sol&&!stage&&!p.pose&&(o.pointe||!p.point)
   if(o.jeu){o.jt+=e.d;if(o.jeu==='ecu'&&p.armed){const c=Math.floor(o.jt/o.jd*2);if(c>o.n&&c<=2){o.n=c;foley(1500,700,.05,.09)}}if(o.jeu==='moulinet'&&p.armed&&calme){const w=o.jt/o.jd;p.point=[-.34+1.15*sin(tau*w)*sin(PI*w),.44+.62*(1-cos(tau*w))*.5];o.pointe=true}if(!calme||o.jt>=o.jd){if(o.pointe){p.point=null;o.pointe=false}o.jeu='';o.repos=0}}
   else if(calme){o.repos+=e.d;if(o.repos>(p===b?2.4:4.2)){o.jeu=jeux9[(o.tour=(o.tour??(p===b?1:0))+1)%3];o.jt=0;o.n=0;o.jd=o.jeu==='ecu'?1.05:o.jeu==='moulinet'?.8:.95;if(o.jeu!=='epaules'&&!hasShield(p)&&o.jeu==='ecu')o.jeu='epaules'}}
   else o.repos=0
  }
 })
}
//@@ empoignade.js
'use strict'
// L'empoignade. Au sol, deux corps en armure pleine : chacun a son volume, et rien n'entre dans rien. Celui du dessus s'assied pour de bon
// sur le ventre de l'autre, les genoux contre ses flancs ; les armes sont jetées avant le contact et reprises en se relevant ; le poing arrive
// sur le heaume à l'instant même où le coup compte. Seulement la pose, la vue et le sable : lutte.js garde toutes les règles.
// Une pose se donne dans le monde : bassin, tête, mains, coudes, chevilles, genoux, pieds. Les bras et les jambes suivent.
const empoigne={on:true,saut:.34,sortie:.26}
// Épaisseurs vraies, en mètres : ventre, dos, poitrine, demi-largeur des hanches, nuque, demi-largeur des épaules.
const carrures={acier:{v:.42,d:.4,c:.44,l:.47,n:.43,e:.45},noir:{v:.4,d:.4,c:.5,l:.47,n:.43,e:.44},viking:{v:.42,d:.4,c:.6,l:.49,n:.56,e:.62},croise:{v:.42,d:.38,c:.49,l:.5,n:.46,e:.5},gladiateur:{v:.4,d:.38,c:.34,l:.47,n:.36,e:.4},nu:{v:.33,d:.32,c:.33,l:.39,n:.33,e:.39}}
const casques9={noir:.6,gladiateur:.6,viking:.585,croise:.56,samourai:.59,oni:.58,general:.575,dragon:.62,lion:.62,lune:.585,tonnelier:.58} // rayon du heaume ; les autres font 56 cm et demi
const carrure=p=>p.outfit!=='armure'?carrures.nu:carrures[p.coupe]||carrures.acier
const crane9=p=>p.head.visible?casques9[p.look?.heaume]||.565:.44
const bec9=p=>p.head.visible&&['noir','bec','dragon','lune'].includes(p.look?.heaume)?1:0,menton9=p=>p.head.visible?{noir:.36,bec:.36,croise:.28,gladiateur:.1,samourai:.1,oni:.12,dragon:.36,lion:.14,lune:.3}[p.look?.heaume]||0:0 // visière en bec, long heaume : on relève le menton
const enLutte=p=>empoigne.on&&!p.ride&&(!roam?.active||!!p.peint12)&&(p===a||p===b||typeof melee==='object'&&melee.actif&&!p.absent&&fighters.includes(p)) // en ville, personne ne se bat au sol ; à plusieurs, n'importe quelle paire
const autre9=p=>p.sous||p.monte&&fighters.find(q=>q.sous===p)||other(p) // celui avec qui l'on est au sol
{
 const Q=()=>new T.Quaternion(),paire=f=>[f(),f()],pose0=()=>({b:V(),q:Q(),h:Q(),k:Q(),M:paire(V),C:paire(V),P:paire(V),G:paire(V),F:paire(Q),E:paire(V),N:paire(V)})
 const e1=new T.Euler(),q1=Q(),q2=Q(),q3=Q(),v1=V(),v2=V(),v3=V(),v4=V(),v5=V(),ax=V(),ha=V(),mi=V(),pl=V()
 const etatDe=p=>p.emp9??={vu:pose0(),but:pose0(),off:pose0(),base:pose0(),cle:'',t:9,w:0,actif:false,armes:null,sort:'',touche:V()}
 const cote9=i=>i?1:-1,copier=(x,y)=>{for(const k of ['b','q','h','k'])x[k].copy(y[k]);for(const k of ['M','C','P','G','F'])for(let i=0;i<2;i++)x[k][i].copy(y[k][i])}
 // ---- Lire la pose du squelette, et la lui rendre ---------------------------------------------------------------
 function lire(p,o){
  const B=p.body;B.updateWorldMatrix(true,false);B.matrixWorld.decompose(o.b,o.q,v1);o.h.copy(p.head.quaternion);o.k.copy(o.q)
  for(let i=0;i<2;i++){
   const m=p.hands[i],l=p.legs[i];o.M[i].copy(m.hand.position).applyMatrix4(B.matrixWorld)
   o.C[i].copy(m.elbow.position).sub(v1.copy(m.shoulder.position).lerp(m.hand.position,.5)).applyQuaternion(o.q).normalize()
   l.leg.updateWorldMatrix(true,false);const L=l.leg.matrixWorld;L.decompose(v2,q1,v3);o.P[i].copy(l.foot.position).applyMatrix4(L);o.F[i].copy(q1).multiply(l.foot.quaternion)
   v1.set(cote9(i)*.222,.036,0).applyMatrix4(B.matrixWorld).lerp(o.P[i],.5);o.G[i].copy(l.knee.position).applyMatrix4(L).sub(v1).normalize()
  }
  return o
 }
 // Un coude ou un genou qui changerait de côté d'un coup y va en deux ou trois images.
 const retenir=(v,avant,pas)=>{v4.subVectors(v,avant);const n=v4.length();if(n>pas)v.copy(avant).addScaledVector(v4,pas/n)}
 // sol : ni coude ni genou ne descendent sous le sable.
 function bras9(p,arm,but,pole,sol){
  if(arm.perdu){poseArm(arm,but,.2,true);return}
  const {shoulder,hand,elbow,upper,fore,f,b}=arm,A=shoulder.position;ax.copy(but).sub(A);let n=ax.length()||.001;ax.divideScalar(n);if(n>.672){n=.672;but.copy(A).addScaledVector(ax,n)}else if(n<.2){n=.2;but.copy(A).addScaledVector(ax,n)}
  pl.copy(pole).addScaledVector(ax,-pole.dot(ax));if(pl.lengthSq()<1e-4)pl.set(f*.54,-.84,.77).addScaledVector(ax,-(f*.54*ax.x-.84*ax.y+.77*ax.z));pl.normalize()
  mi.copy(A).lerp(but,.5).addScaledVector(pl,sqrt(max(.002,.34*.34-n*n*.25)));sol?.(mi,.15,f);elbow.position.copy(mi);hand.position.copy(but);shoulder.rotation.z=f*.12*clamp((but.y-A.y)*2)
  if(p.outfit!=='armure'||arm.nu){bone(upper,A,mi);bone(fore,mi,but)}
  ferrer13(b,A,mi,but,pl)
 }
 function rendre9(p,o){
  const r=p.root,g=p.rig,B=p.body;g.position.set(0,.68,0);g.rotation.set(0,0,0);q2.copy(r.quaternion).invert()
  const versRacine=v=>v.sub(r.position).applyQuaternion(q2);B.position.copy(versRacine(v1.copy(o.b)));B.quaternion.copy(q2).multiply(o.q);p.head.quaternion.copy(o.h);p.face.quaternion.copy(o.h)
  q3.copy(o.q).invert()
  const E9=p.emp9,pas=E9.suivi?12*(E9.d9||.0167):9,sol=(v,r9,f)=>{v5.copy(v).applyQuaternion(o.q).add(o.b);const i=f>0?1:0;v5.sub(r.position);retenir(v5,E9.vu.E[i],pas);E9.vu.E[i].copy(v5);v5.add(r.position);v5.y=max(v5.y,level(v5.x,v5.z)+r9);v.copy(v5.sub(o.b).applyQuaternion(q3))}
  for(let i=0;i<2;i++){const m=p.hands[i];bras9(p,m,v1.copy(o.M[i]).sub(o.b).applyQuaternion(q3),v2.copy(o.C[i]).applyQuaternion(q3),sol);o.M[i].copy(m.hand.position).applyQuaternion(o.q).add(o.b)}
  for(let i=0;i<2;i++){
   const l=p.legs[i],f=cote9(i),{leg,thigh,shin,knee,foot}=l;leg.position.set(f*.222,0,0);leg.rotation.set(0,0,0)
   ha.set(f*.222,.036,0).applyQuaternion(q3.copy(q2).multiply(o.k)).add(B.position).sub(leg.position);const C=v3.copy(versRacine(v1.copy(o.P[i]))).sub(leg.position)
   if(l.perdu||l.bande)C.copy(ha).add(v4.set(f*.03,-.33,.1).applyQuaternion(B.quaternion))
   ax.copy(C).sub(ha);let n=ax.length()||.001;ax.divideScalar(n);if(n>.72){n=.72;C.copy(ha).addScaledVector(ax,n)}
   pl.copy(o.G[i]).applyQuaternion(q2);pl.addScaledVector(ax,-pl.dot(ax));if(pl.lengthSq()<1e-4)pl.set(0,0,-1).addScaledVector(ax,ax.z);pl.normalize()
   mi.copy(ha).lerp(C,.5).addScaledVector(pl,sqrt(max(.0015,.34*.34-n*n*.25)));v1.copy(mi).add(leg.position).applyQuaternion(r.quaternion);retenir(v1,E9.vu.N[i],pas);E9.vu.N[i].copy(v1);mi.copy(v1.applyQuaternion(q2)).sub(leg.position);mi.y=max(mi.y,p.coupe==='noir'?.225:.17);knee.position.copy(mi);l.b.knee.position.copy(mi);foot.position.copy(C);foot.quaternion.copy(q2).multiply(o.F[i])
   jamber13(p,l,ha,mi,C,pl)
   if(l.perdu){l.cap.position.copy(mi);l.cap.quaternion.copy(thigh.quaternion)}
  }
 }
 // ---- Le sol et les volumes : ce qui dépasserait est repoussé, sans à-coup ------------------------------------------------
 // Le dos, les hanches, le col et le heaume ne descendent jamais sous le sable : le bassin remonte d'autant.
 const semelle=[[-.14,-.27],[.0,-.31],[-.14,.12],[-.02,.26],[-.06,-.4]]
 // Les pointes d'un heaume ou de ses cornes : une soixantaine de sommets extrêmes, cherchés une seule fois par forme.
 const extremes9=new Map(),pointes=g=>{let L=extremes9.get(g.uuid);if(L)return L;const P=g.attributes.position,S=new Set();for(let k=0;k<60;k++){const y=1-(k+.5)/30,r=sqrt(1-y*y),x=r*cos(k*2.4),z=r*sin(k*2.4);let m=-9,j=0;for(let i=0;i<P.count;i++){const d=P.getX(i)*x+P.getY(i)*y+P.getZ(i)*z;if(d>m){m=d;j=i}}S.add(j)}L=[...S].map(i=>[P.getX(i),P.getY(i),P.getZ(i)]);extremes9.set(g.uuid,L);return L}
 const raide=p=>p.plume.visible&&/cornes|couronne|dragon/.test(p.worn?.cimier?.key||'')
 function surSol(p,o,encore){
  const G=carrure(p),R1=crane9(p);let h=0;const essai=(x,y,z,r)=>{v1.set(x,y,z).applyQuaternion(o.q).add(o.b);h=max(h,level(v1.x,v1.z)+r-v1.y)}
  if(p.tronc10)for(const q of p.tronc10.pts)essai(q[0],q[1],q[2],.012);else for(const s of [-1,1]){essai(s*.24,-.12,G.d-.1,.1);essai(s*(G.l-.1),-.06,0,.1);essai(s*.24,-.12,-G.v+.1,.1);essai(s*.3,.55,G.n-.12,.1);essai(s*.34,.45,-G.c+.16,.12)}
  if(p.head.visible){for(const q of pointes(p.worn.heaume.m.geometry)){v2.fromArray(q).applyQuaternion(o.h);essai(v2.x,.943+v2.y,v2.z,.012)}
   if(raide(p)){const y=p.plume.position.y;for(const q of pointes(p.worn.cimier.m.geometry)){v2.set(q[0],q[1]+y,q[2]).applyQuaternion(o.h);essai(v2.x,.943+v2.y,v2.z,.012)}}}else essai(0,.98,0,R1)
  h=max(0,h-.012);if(!encore)h=o.leve=max(h,(o.leve||0)-2.4*(p.emp9?.d9||.0167));o.b.y+=h // soulevé vite, reposé doucement
  for(let i=0;i<2;i++){const m=o.M[i],P=o.P[i];m.y=max(m.y,level(m.x,m.z)+.115);const sol=level(P.x,P.z);let b9=.151;for(const [y,z] of semelle){if(z<-.35&&p.coupe!=='noir')continue;v1.set(0,y,z).applyQuaternion(o.F[i]);b9=max(b9,level(P.x+v1.x,P.z+v1.z)-sol-v1.y)}P.y=max(P.y,sol+b9)}
  return o
 }
 // Pousse un point hors d'un ellipsoïde tenu par un corps. k : rayon en plus, celui de la pièce qui s'approche.
 const horsDe=(v,o,x,y,z,a9,b9,c9,k)=>{v5.copy(v).sub(o.b).applyQuaternion(q3.copy(o.q).invert());v5.x-=x;v5.y-=y;v5.z-=z;const n=sqrt((v5.x/(a9+k))**2+(v5.y/(b9+k))**2+(v5.z/(c9+k))**2);if(n<1&&n>.05){v5.divideScalar(n);v5.x+=x;v5.y+=y;v5.z+=z;v.copy(v5.applyQuaternion(o.q)).add(o.b)}}
 const horsCorps=(v,p,o,k,tete=true)=>{const G=carrure(p);horsDe(v,o,0,.4,(G.n-G.c)/2,G.e+.02,.42,(G.c+G.n)/2,k);horsDe(v,o,0,-.02,0,G.l,.24,G.v,k);if(tete){const r=crane9(p);horsDe(v,o,0,.943,0,r,r,r,k)}}
 // Hors d'un os : un segment et une épaisseur.
 const horsOs=(v,A,B,r)=>{ax.subVectors(B,A);const L2=ax.lengthSq()||1e-6,h=clamp(v5.subVectors(v,A).dot(ax)/L2);v5.copy(A).addScaledVector(ax,h);ax.subVectors(v,v5);const n=ax.length();if(n<r&&n>1e-4)v.addScaledVector(ax,r/n-1)}
 const horsBras=(v,p,o,r)=>{for(let j=0;j<2;j++){duCorps(ha,o,cote9(j)*.435,.47,0);mi.copy(o.E[j]).add(p.root.position);horsOs(v,ha,mi,r+.02);horsOs(v,mi,o.M[j],r)}}
 // Enjamber : à cet endroit, à quelle hauteur faut-il passer au-dessus de celui qui est couché ? D'où que l'on vienne, on ne le traverse pas.
 const relief9=(q,S,x,z)=>{
  const bosse=(X,Y,Z,r,h)=>{const d=((x-X)**2+(z-Z)**2)/(r*r);return d<1?(Y+h-q.floor)*(1-d):0},R1=crane9(q);duCorps(v1,S,0,.943,0);let y=bosse(v1.x,v1.y,v1.z,R1*1.2+.2,R1+.17)
  for(const u of [0,.28,.56]){duCorps(v1,S,0,u,0);y=max(y,bosse(v1.x,v1.y,v1.z,.8,.86))}for(let i=0;i<2;i++){v1.copy(S.P[i]).lerp(S.b,.4);y=max(y,bosse(v1.x,v1.y,v1.z,.46,.36),bosse(S.P[i].x,S.P[i].y,S.P[i].z,.4,.3))}return y}
 const enjamber=(p,o,q,k,bassin=true)=>{const S=etatDe(q);if(!S.actif||k<=0)return;let y=9;for(let i=0;i<2;i++){const P=o.P[i];v2.set(0,-.1,-.29).applyQuaternion(o.F[i]);const X=P.x+v2.x,Z=P.z+v2.z,bas=v2.y;P.y=max(P.y,q.floor+relief9(q,S.vu,P.x,P.z)*k,q.floor+relief9(q,S.vu,X,Z)*k*.86-bas);y=min(y,P.y)}if(bassin)o.b.y=max(o.b.y,mix(o.b.y,max(y+.46,q.floor+relief9(q,S.vu,o.b.x,o.b.z)+.28),k))}
 // ---- Repères ---------------------------------------------------------------------------------------------------------------
 // Le couple : origine sous le bassin de celui du dessous, -z vers sa tête, x à droite de celui du dessus. Seul : le corps debout, -z devant lui.
 const R0={x:0,y:0,z:0,c:1,s:0,q:Q()},repere=(q,h)=>{Object.assign(R0,{x:q.x,y:q.floor,z:q.z,c:cos(h),s:sin(h)});R0.q.setFromEuler(e1.set(0,h,0));return R0}
 const ici=(v,x,y,z)=>v.set(R0.x+R0.c*x+R0.s*z,R0.y+y,R0.z-R0.s*x+R0.c*z),vers=(v,x,y,z)=>v.set(R0.c*x+R0.s*z,y,-R0.s*x+R0.c*z).normalize()
 const tourne=(q,x,y,z,ordre='YXZ')=>q.setFromEuler(e1.set(x,y,z,ordre)).premultiply(R0.q),duCorps=(v,o,x,y,z)=>v.set(x,y,z).applyQuaternion(o.q).add(o.b)
 const part=(u,a,b)=>clamp((u-a)/(b-a)),doux=(u,a,b)=>ease((u-a)/(b-a)),cloche=(u,a,b,c,d)=>doux(u,a,b)-doux(u,c,d)
 // ---- Au sol : les coups -------------------------------------------------------------------------------------------------------
 // Trois coups au plus, jamais trois fois le même : poing, revers du gantelet, coude, heaume contre heaume.
 const suites9=[['poing','revers','tete'],['revers','coude','poing'],['poing','coude','tete'],['revers','poing','coude']]
 const coupDe=(p,m)=>{ // choisi quand le bras s'arme, et tenu jusqu'au bout
  const n=max(0,m.porte&&m.coup>0?m.n-1:m.n),k=suites9[(m.no||0)%4][n%3];if(m.tn===n)return m.tq;m.tn=n;const q=autre9(p);return m.tq=bec9(q)&&k!=='revers'?'poing':k==='tete'&&(!p.head.visible||bec9(p)||carrure(p).c+carrure(q).c>.96)?'coude':k} // deux poitrines trop fortes empêchent les heaumes de se toucher
 // Où en est le bras : armé, lancé, posé sur le fer, repris. Le coup compte à .52 (lutte.js) : le poing y est.
 const temps9=m=>{const u=m.coup>0?1-m.coup:0;return m.coup>0?{u,arme:doux(u,0,.22)*(1-doux(u,.62,.98)),lance:part(u,.1,.48)**1.35,tient:1-doux(u,.55,1)}:{u:0,arme:0,lance:0,tient:0}}
 // Le poids : quand il s'assied, et à chaque coup, le ventre de l'autre s'enfonce puis se soulève.
 const pesee=m=>{const s=m.t-.27,c=m.coup>0?.52-m.coup:-1;return (s>0?Math.exp(-s*8)*cos(s*17):0)+(c>0?.7*Math.exp(-c*7)*cos(c*13):0)}
 const lutteDe=m=>clamp(max(m.sursaut||0,.3*(m.effort/(m.besoin||1))))
 // Couché, le corps repose sur les fesses, le col et le heaume : la bascule dépend de leurs épaisseurs.
 const bascule=p=>{const G=carrure(p);return Math.acos(clamp(max((G.n-G.d)/.55,(crane9(p)+.005-G.d)/.943),0,.6))}
 function dessous(q,m,o,p){
  const G=carrure(q),L9=lutteDe(m),k=t+1.7,saut=m.sursaut||0,pont=.35*L9*(.5+.5*sin(k*8.6))+.65*saut,poids=pesee(m),u=temps9(m),c=q.choc,f=m.bras,coup=u.lance*u.tient,bec=bec9(q),role=m.role??f,col=m.tq==='tete'&&m.coup>0?cloche(u.u,0,.2,.8,1):0
  repere(q,q.h+PI);const H=G.d+.005+.13*pont-.012*poids
  ici(o.b,.035*L9*sin(k*5.1),H,0);tourne(o.q,bascule(q)+.12*pont,PI+.05*L9*sin(k*4.3),.12*L9*sin(k*5.1));o.k.copy(o.q)
  o.h.setFromEuler(e1.set(-.06+.1*poids+.05*sin(k*2.4)-.1*L9+menton9(q)+.16*coup+clamp(c?.tete.x||0,-.35,.35)*.7,clamp((c?.tete.y||0)*.9,-.8,.8)+f*.22*u.arme*(1-coup)+.16*L9*sin(k*6.7),clamp((c?.tete.z||0)*.6,-.4,.4)))
  // Une main tient le poignet qui le cloue, l'autre garde le visage ; elle s'ouvre pour dévier le coup, puis retombe.
  const V9=p&&etatDe(p).actif?etatDe(p).vu:null
  for(let i=0;i<2;i++){
   const s=cote9(i),garde=ease((1-s*role)/2)*(1-col),ouvre=max(coup,.55*u.arme)*(s===-f?1:0),b9=sin(k*6.3+i*2)
   duCorps(o.M[i],o,s*mix(.4,.64,ouvre),mix(.7,.64,ouvre)+.02*b9*L9,-mix(.55,.4,ouvre)-.04*L9*b9);o.C[i].set(s*.95,-.35,-.25).applyQuaternion(o.q)
   duCorps(v1,o,s*.34,.42,-G.c-.12);if(V9){const j=1-i;v2.copy(V9.M[j]).lerp(v3.copy(V9.E[j]).add(p.root.position),.42).add(vers(v4,-s,.12,-.25).multiplyScalar(.26));v1.lerp(v2,.85)} // -s : la même main, vue de celui du dessus
   o.M[i].lerp(v1,1-garde)
   // Les jambes : pieds plantés près des fesses, genoux joints ; elles poussent pour soulever le bassin, et sautent quand le poids tombe.
   const pousse=L9*(.5+.5*sin(k*8.6+i*2.6)),bat=max(0,poids);ici(o.P[i],-s*(.24+.02*pousse),.151+.13*bat*(i?1:.6),.52-.05*pousse-.04*i+.05*bat);vers(o.G[i],-s*.1,1,-.2);tourne(o.F[i],.5*bat,PI-s*.2,0)
  }
  return o
 }
 // Le point du heaume que le poing atteint : on suit une direction du monde depuis le centre de la tête, jusqu'à la vraie surface.
 const rayons9=new Map(),surface=(p,n)=>{
  if(!p.head.visible)return .43;const g=p.worn.heaume.m.geometry,cle=g.uuid+[n.x,n.y,n.z].map(x=>Math.round(x*6)).join();if(rayons9.has(cle))return rayons9.get(cle)
  const P=g.attributes.position;let r=.5;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),L=hypot(x,y,z);if((x*n.x+y*n.y+z*n.z)>.965*L)r=max(r,L)}if(rayons9.size>200)rayons9.clear();rayons9.set(cle,r);return r}
 const visee=(v,p,o,x,y,z,k=.115,m=null)=>{v.set(R0.c*x+R0.s*z,y,-R0.s*x+R0.c*z).normalize();v5.copy(v).applyQuaternion(q3.copy(o.q).multiply(o.h).invert());let r=surface(p,v5);if(m){r=m.rv=m.rv===undefined||m.coup>.85?r:mix(m.rv,r,part14(.16))}v.multiplyScalar(r+k);return v.add(v4.set(0,.943,0).applyQuaternion(o.q).add(o.b))}
 function dessus(p,q,m,o,d){
  const Gq=carrure(q),Gp=carrure(p),sous=surSol(q,dessous(q,m,etatDe(q).assise??=pose0(),p)),haut=sous.b.y-R0.y+Gq.v+.13,u=temps9(m),f=m.bras,quoi=coupDe(p,m),k=t,res=.012*sin(k*5.2),poids=pesee(m),L9=lutteDe(m),et=etatDe(p),role=m.role=(m.role??=f)+clamp(f-m.role,-d*11,d*11);m.r9=mix(m.r9??crane9(p)+crane9(q),crane9(p)+crane9(q),min(1,d*12))
  const ar=u.arme*(1-u.lance),fr=u.lance*u.tient,tete=quoi==='tete',coude=quoi==='coude',revers=quoi==='revers'
  let L=.12+.04*sin(k*2.1)+.1*L9,tw=.06*sin(k*1.7)*(1-u.arme),av=.16+(Gp.c-.44)*.4
  if(tete){ // le buste tombe juste assez pour que les deux heaumes se touchent
   duCorps(v2,sous,0,.943,0);const z0=(v2.x-R0.x)*R0.s+(v2.z-R0.z)*R0.c,y0=v2.y-R0.y,D9=m.r9-.004;let A9=.2,B9=1.15;for(let i=0;i<9;i++){const M9=(A9+B9)/2;hypot(av-.943*sin(M9)-z0,haut+.06*fr+.943*cos(M9)-y0)>D9?A9=M9:B9=M9}L=mix(L-.34*ar,A9,fr)}else if(coude){L+=-.12*ar+.47*fr;tw+=f*(-.34*ar+.6*fr);av-=.07*fr}else if(revers){L+=-.05*ar+.3*fr;tw+=f*(-.45*ar+.42*fr)}else{L+=-.16*ar+.34*fr;tw+=f*(-.32*ar+.42*fr)}
  ici(o.b,tete?0:-.05*f*fr+.03*f*ar,haut+res-.03*poids+.03*ar+(tete?.06:.025)*fr,av);tourne(o.q,-L,tw,tete?0:-f*(.07*ar-.1*fr)+.05*L9*sin(k*5.1),'XYZ');tourne(o.k,-L*.4,tw*.12,0)
  o.h.setFromEuler(e1.set((tete?.12*ar+.06*fr:-.1+.14*ar+.02*fr)+bec9(p)*(.14+.3*fr),-tw*.75,tete?0:f*.06*fr))
  // Les deux heaumes ne se touchent qu'au coup de tête : sinon, le buste se retient.
  const R2=crane9(q),ecartes=()=>{duCorps(v1,o,0,.943,0);duCorps(v2,sous,0,.943,0);v3.subVectors(v1,v2);const n=v3.length(),D9=m.r9+(tete?-.004:.03)-n;if(D9>0)o.b.addScaledVector(v3.divideScalar(n),D9)};ecartes()
  for(let i=0;i<2;i++){
   const s=cote9(i),A=o.M[i],C=o.C[i],actif=ease((1+s*role)/2),x=s===f&&!tete?fr:0
   // Ce que fait la main libre : elle tient le plastron ; au coup de tête, les deux empoignent le col.
   const col=tete?cloche(u.u,0,.2,.8,1):0;duCorps(A,sous,-s*mix(.17,.3,col),mix(.4,.5,col),-Gq.c-.1);C.set(s,0,.33).applyQuaternion(o.q)
   if(actif>0&&col<1){
    const pret=mix(.55,1,s===f?u.arme:0),arc=sin(PI*clamp(u.lance))*u.tient
    if(revers&&s===f)duCorps(v3,o,s*mix(.52,.86,pret),mix(.42,.62,pret),mix(-.42,.2,pret));else if(coude&&s===f)duCorps(v3,o,s*.5,mix(.42,.74,pret),mix(-.42,-.5,pret));else duCorps(v3,o,s*mix(.5,.7,pret),mix(.42,1.05,pret),mix(-.42,.06,pret))
    v4.set(s*.9,mix(-.5,.1,x),mix(.6,.3,x)).applyQuaternion(o.q);A.lerp(v3,actif);C.lerp(v4,actif)
    if(x>0){
     if(coude){ // l'avant-bras se replie, le coude tombe sur le fer
      visee(v3,q,sous,s*.34,.9,.26,.14,m);et.touche.copy(v3);duCorps(v1,o,s*.435,.47,0);v2.subVectors(v3,v1);const n=min(.34,v2.length()||1);v2.normalize().multiplyScalar(n).add(v1) // v2 : le coude
      duCorps(v4,o,s*.02,.64,-.42).sub(v2).normalize().multiplyScalar(.34).add(v2);A.lerp(v4,x);C.lerp(v4.copy(v2).sub(v1.lerp(A,.5)).normalize(),x)
     }else{if(revers)visee(v3,q,sous,s*.66,.72,.22,.115,m);else visee(v3,q,sous,s*.4,.88,.24,.115,m)
      et.touche.copy(v3);A.lerp(v3,x);if(revers)A.addScaledVector(vers(v4,s,.1,0),.14*arc);else{A.y+=.2*arc;A.addScaledVector(vers(v4,s,0,0),.08*arc)}}
    }
    if(col>0){A.lerp(duCorps(v3,sous,-s*.3,.5,-Gq.c-.1),col);C.lerp(v4.set(s,0,.33).applyQuaternion(o.q),col)}
   }
   // À califourchon : le genou serre le flanc, le mollet tombe le long des hanches, la pointe vers l'arrière.
   const serre=.02*L9*sin(k*9+i*2);ici(o.P[i],s*(Gq.l+.19+serre),haut-.51,.1);vers(o.G[i],s*.6,.1,-.9);tourne(o.F[i],-.5,-s*.24,0)
  }
  if(tete){duCorps(v1,sous,0,.943,0);duCorps(v2,o,0,.943,0);et.touche.copy(v1).lerp(v2,R2/m.r9)}
  return o
 }
 // ---- Tomber, rester à terre, se relever ----------------------------------------------------------------------------------------
 // Une ligne par moment (u). Les nombres : bassin (x y z), bascule du corps (x y z), tête (x y z), main gauche, main droite, cheville gauche,
 // cheville droite (x y z chacune), genou gauche et genou droit (vers où ils plient), pointe et ouverture de chaque pied.
 // Le corps debout regarde -z : il tombe vers +z, les hanches d'abord, puis le dos, puis le heaume ; bras et pieds suivent.
 const K9=[
  [0,   0,.66,.02,  .06,0,0,    -.1,0,0,    -.5,.95,-.42,  .52,.9,-.4,    -.25,.151,-.03, .25,.151,.04,  -.1,0,-1, .1,0,-1,   0,.1,0,-.1],
  [.055,0,.57,.1,   -.02,0,0,   .34,0,0,    -.45,1.02,-.5, .5,1.05,-.46,  -.25,.151,-.13, .25,.16,-.09,  -.15,.1,-1, .15,.1,-1, .1,.1,.1,-.1],
  [.13, 0,.55,.2,   .6,0,0,     -.32,0,0,   -.82,1.4,.02,  .86,1.38,-.02, -.24,.42,-.36,  .26,.3,-.3,    -.15,.4,-1, .15,.4,-1, .8,.1,.6,-.1],
  [.21, 0,.44,.3,   1.1,0,0,    -.46,0,0,   -.98,.72,.42,  .98,.68,.38,   -.26,.88,-.38,  .28,.74,-.42,  -.15,.6,-1, .15,.6,-1, 1.5,.1,1.3,-.1],
  [.28, 0,.41,.33,  1.44,0,0,   .16,0,0,    -.99,.13,.6,   .99,.13,.54,   -.27,.74,-.26,  .28,.54,-.32,  -.2,.9,-.7, .2,.9,-.7, 1.35,.2,1.2,-.2],
  [.35, 0,.43,.33,  1.35,0,0,   -.08,0,0,   -.97,.17,.6,   .97,.15,.52,   -.28,.24,-.2,   .29,.2,-.32,   -.25,1,-.4, .25,1,-.4, .4,.2,.6,-.25],
  [.43, 0,.41,.33,  1.41,0,0,   .03,.14,0,  -.96,.13,.6,   .95,.13,.5,    -.26,.151,-.12, .31,.151,-.33, -.25,1,-.3, .4,1,-.3,  0,.25,.35,-.35],
  [.6,  0,.41,.33,  1.41,0,0,   .03,.1,0,   -.96,.13,.6,   .95,.13,.48,   -.26,.151,-.12, .31,.151,-.31, -.25,1,-.3, .4,1,-.3,  0,.25,.3,-.35],
  [.69, -.07,.4,.24,.52,.3,.42, -.3,-.12,-.2, -.86,.12,.42,.36,.74,-.14,  -.3,.17,.04,    .27,.151,-.1,  -1,.3,-.6, .25,1,-.5,  -.3,.5,0,-.2],
  [.79, -.03,.47,.08,-.3,.12,.1,.06,-.06,-.06,-.5,.66,-.4,.62,.5,-.2,     -.22,.29,.31,   .26,.151,-.19, -.2,-.6,-1,.2,.35,-1, -1.2,.1,0,-.12],
  [.9,  0,.6,.03,   -.24,.03,.02,.08,0,0,   -.52,.82,-.42,.58,.7,-.28,    -.25,.18,.12,   .26,.151,-.06, -.1,0,-1,  .1,0,-1,   -.45,.1,0,-.1],
  [1,   0,.69,0,    -.03,0,0,   0,0,0,      -.54,.86,-.37,.56,.76,-.29,   -.25,.151,-.04, .25,.151,.04,  -.1,0,-1,  .1,0,-1,   0,.08,0,-.08]]
 const L0=new Float32Array(37)
 function ligne9(u){
  let i=0;while(i<K9.length-2&&u>K9[i+1][0])i++;const p0=K9[max(0,i-1)],p1=K9[i],p2=K9[i+1],p3=K9[min(K9.length-1,i+2)],h=p2[0]-p1[0],s=clamp((u-p1[0])/h),s2=s*s,s3=s2*s
  for(let k=1;k<38;k++){const a9=p0[k],b9=p1[k],c9=p2[k],d9=p3[k],m1=(b9-a9)*(c9-b9)>0?(c9-a9)/(p2[0]-p0[0])*h:0,m2=(c9-b9)*(d9-c9)>0?(d9-b9)/(p3[0]-p1[0])*h:0;L0[k-1]=(2*s3-3*s2+1)*b9+(s3-2*s2+s)*m1+(3*s2-2*s3)*c9+(s3-s2)*m2}
  return L0
 }
 function chuter(p,o,e){
  const u=p.u,G=carrure(p),N=ligne9(u),s=p.sol,k=t+(p===a?0:1.7),alt=p.alt||0,sp=p.spin||1,f9=p.gaucher?-1:1;repere(p,p.h)
  const mort=e.mort=mix(e.mort||0,!p.hp&&!s?doux(u,.4,.56):0,part14(.12,e.d9||.0167)),la=cloche(u,.38,.46,.6,.67)*(1-mort),lent=min(1,(e.d9||.0167)*11),tape=e.tape=mix(e.tape||0,la*(s?.sursaut||0),lent),L9=e.force9=mix(e.force9||0,la*(s?.3+.6*(s.part||0):.3)+.5*tape,lent)
  const jet=e.jet>0?sin(PI*clamp(1-e.jet)):0;if(e.jet>0)e.jet-=(e.d9||.016)*5
  const dz=-.43*(p.air?0:e.apres?1-doux(u,.62,.92):cloche(u,.05,.26,.62,.92)),tour9=sp*.15*cloche(u,.05,.2,.6,.72),E=max(0,sin(k*2.6)),se9=e.se9=mix(e.se9||0,la*(s?.stay===1?0:(s?.part||0))*max(0,sin(k*2.05))**1.4,lent) // se9 : il essaie de se redresser, retombe, recommence ; apres : il était sous l'autre, le bassin part de là
  ici(o.b,N[0]*f9+.03*L9*sin(k*2.1),max(N[1],.28)+(G.d-.4)*la+.03*L9*E+.07*tape+.2*jet+alt,N[2]+dz);tourne(o.q,min(N[3],bascule(p)+.04)-.3*L9*E-.5*se9-.16*tape+.04*L9*sin(k*2.1),N[4]*f9+tour9+.3*jet*(e.cote||1),N[5]*f9+.35*jet*(e.cote||1)+.12*L9*sin(k*1.9)+(p.wobble||0)*.22*(1-la));o.k.copy(o.q)
  o.h.setFromEuler(e1.set(N[6]+.02*sin(k*2.5)*la-.2*L9*E-.3*se9+.05*mort+clamp(p.choc?.tete.x||0,-.4,.4)*.6,N[7]*f9+.34*L9*sin(k*1.3)+.5*mort*sp+clamp(p.choc?.tete.y||0,-.6,.6)*.6,N[8]*f9+.1*mort*sp))
  const vrai=porte9(p,1)&&p.shield.parent!==world
  for(let i=0;i<2;i++){
   const g=p.gaucher?1-i:i,S=cote9(i),A=o.M[i],q=9+g*3;ici(A,N[q]*f9,N[q+1]+alt*.8+(i?.03:.05)*L9*sin(k*3.1+i*2)**2,N[q+2]+dz)
   // La main libre va au ventre ; celle qui porte l'écu ou l'arme reste à plat sur le sable.
   if(la>0&&(i===0&&!vrai||i===1&&!p.armed)){duCorps(v1,o,S*.13,.14+.03*sin(k*2.6),-G.v-.09);A.lerp(v1,la*(1-.5*L9)*(i?.8:1))}
   if(mort>.01){ici(v1,S*.95,.12,.42);A.lerp(v1,mort)}
   if(p.air){duCorps(v1,o,S*(.8+.1*sin(k*11+i)),.62+.3*sin(k*13+i*2),-.15-.2*cos(k*12+i));A.lerp(v1,.8)}
   o.C[i].set(S*.75,-.5,.6).applyQuaternion(o.q)
   const P=o.P[i],r=15+g*3,z=21+g*3,b9=L9*(.5+.5*sin(k*3.1+i*2));ici(P,N[r]*f9,N[r+1]+alt+.05*b9*i,N[r+2]+dz-.07*b9);vers(o.G[i],N[z]*f9,N[z+1],N[z+2]);tourne(o.F[i],N[27+g*2]+.2*b9,N[28+g*2]*f9,0)
   if(mort>.01){ici(v1,S*.3,.151,-.34+dz);P.lerp(v1,mort);tourne(q3,.35,-S*.5,0);o.F[i].slerp(q3,mort)}
   if(p.air){P.y+=.16*sin(k*12+i*3);P.z}
  }
  e.couche=clamp((N[3]-.2)/1.1)
  return o
 }
 // ---- Quitter la prise : il saute en arrière sur ses pieds, ou l'autre le renverse et il roule par-dessus l'épaule -------------------
 function bondir(p,o,e){
  const u=p.k==='evade'?p.u:clamp(e.tr/.42),x=clamp(u/.74),haut=sin(PI*x),pose=cloche(u,.62,.78,.8,1),m=1-doux(u,0,.2);e.cap=e.tr<.03||e.cap===undefined?p.h:e.cap+clamp(angleDiff(p.h,e.cap),-.1,.1);repere(p,e.cap) // cap : tout près de l'autre, le corps tournerait comme une toupie
  ici(o.b,0,mix(1.06,.72,doux(u,.1,.5))+.3*haut-.13*pose,.1*m);tourne(o.q,-.32+.4*haut-.16*pose,0,  .1*haut*p.dodgeSide,'YXZ');o.k.copy(o.q);o.h.setFromEuler(e1.set(-.05+.1*pose,0,0))
  for(let i=0;i<2;i++){const s=cote9(i);duCorps(o.M[i],o,s*mix(.7,.2,m),mix(.5,.3,m),mix(-.2,-.62,m));o.C[i].set(s*.8,-.4,.5).applyQuaternion(o.q);ici(o.P[i],s*(.27+.12*haut),.151+.5*haut,.05*haut+(i?.06:-.06));vers(o.G[i],s*.3,.2,-1);tourne(o.F[i],-.4*haut,-s*.12,0)}
  return o
 }
 function rouler(p,o,e){
  const x=clamp(e.tr/.62),phi=tau*mix(x,ease(x),.6),beta=.45*(e.cote||1),fin=doux(x,.78,1),haut=mix(mix(1.5,.5,doux(x,0,.24)),1.02,fin);repere(p,p.h)
  o.q.setFromAxisAngle(v1.set(cos(beta),0,-sin(beta)),phi).premultiply(R0.q);o.k.copy(o.q);v1.set(0,.5,0).applyQuaternion(o.q);ici(o.b,0,haut,.05).sub(v1);o.h.setFromEuler(e1.set(-.35*sin(PI*x),0,0))
  for(let i=0;i<2;i++){
   const s=cote9(i);duCorps(o.M[i],o,s*mix(.5,.6,fin),mix(.3,.36,fin),mix(-.5,-.3,fin));o.C[i].set(s*.9,-.3,.3).applyQuaternion(o.q);duCorps(o.P[i],o,s*.25,-.3,-.42);ici(v1,s*.28,.151,i?.14:-.12);o.P[i].lerp(v1,fin)
   o.G[i].set(s*.25,.55,-1).applyQuaternion(o.q).lerp(vers(v2,s*.15,.1,-1),fin).normalize();o.F[i].copy(o.q).multiply(q1.setFromEuler(e1.set(-.2,0,0)));tourne(q3,0,-s*.12,0);o.F[i].slerp(q3,fin)
  }
  return o
 }
 // L'élan vers celui qui est à terre : une grande enjambée, le buste en avant, les mains ouvertes.
 function elancer(p,o){
  const x=ease(p.u/.5);repere(p,p.h);ici(o.b,0,.69+.12*x,-.06*x);tourne(o.q,-.12-.34*x,0,0);o.k.copy(o.q);o.h.setFromEuler(e1.set(.16*x,0,0))
  for(let i=0;i<2;i++){const s=cote9(i);duCorps(o.M[i],o,s*.36,.44,-.38-.24*x);o.C[i].set(s*.8,-.4,.5).applyQuaternion(o.q);i?ici(o.P[i],s*.24,.151+.2*x,.06+.4*x):ici(o.P[i],s*.25,.151+.26*sin(PI*x*.8),-.06-.32*x);vers(o.G[i],s*.15,.1,-1);tourne(o.F[i],i?-.95*x:.25*x,-s*.1,0)}
  return o
 }
 // ---- Passer d'une pose à l'autre : l'écart du départ s'efface, en suivant un arc quand il faut enjamber --------------
 function ecart(e,o){
  const D=e.off,U=e.vu;D.b.subVectors(U.b,o.b);for(const k of ['q','h','k'])D[k].copy(U[k]).multiply(q1.copy(o[k]).invert());for(const k of ['q','h','k'])if(D[k].w<0)D[k].set(-D[k].x,-D[k].y,-D[k].z,-D[k].w)
  for(let i=0;i<2;i++){for(const k of ['M','C','P','G'])D[k][i].subVectors(U[k][i],o[k][i]);D.F[i].copy(U.F[i]).multiply(q1.copy(o.F[i]).invert());if(D.F[i].w<0)D.F[i].set(-D.F[i].x,-D.F[i].y,-D.F[i].z,-D.F[i].w)}
 }
 const zero=Q(),melerQ=(q,d,w)=>q.premultiply(q1.copy(zero).slerp(d,w))
 function fondre(e,o,w){
  const D=e.off;if(w>.001){o.b.addScaledVector(D.b,w);melerQ(o.q,D.q,w);melerQ(o.h,D.h,w);melerQ(o.k,D.k,w);for(let i=0;i<2;i++){for(const k of ['M','C','P','G'])o[k][i].addScaledVector(D[k][i],w);melerQ(o.F[i],D.F[i],w)}}
 }
 // ---- Les armes : jetées avant le contact, posées à plat à côté, reprises en se relevant ---------------------------------
 // Une arme repose sur les deux points que donne sa forme (couchage9, armes.js) ; un écu, sur son revers.
 const couche9=p=>{const g=p.weapons[p.weapon]?.children[0]?.geometry;return g?.attributes.dye&&g.attributes.position.count>20?g.userData.couche??=couchage9(g):lying[p.weapon]||[.08,.05,.5]}
 const revers9=p=>{const g=p.worn?.ecu?.m.geometry;if(!g)return .11;if(!g.boundingBox)g.computeBoundingBox();return max(.02,g.boundingBox.max.z)+.006}
 const plat9=(x,z,y,h,n)=>{for(const u of [.35,.7,1])if(abs(level(x-sin(h)*n*u,z-cos(h)*n*u)-y)>.05)return false;return true}
 const mainDe=(p,ecu)=>p.hands[ecu?0:p.gaucher?0:1].hand,siens=(p,ecu)=>ecu?p.shield:p.sword,porte9=(p,ecu)=>ecu?p.armed&&(p.ecu??p.armed):p.armed
 function lacherArmes(p,q,cotes){ // q : celui qui est couché ; cotes : 1 pour celui du dessus, -1 pour celui du dessous
  const e=etatDe(p);if(e.armes||!p.armed)return;p.pivot9=null;const L=[],h9=q.h+PI,c=cos(h9),s=sin(h9)
  for(const ecu of [0,1]){
   if(!porte9(p,ecu))continue;const o=siens(p,ecu);o.updateWorldMatrix(true,false);const de=V(),qd=Q();o.matrixWorld.decompose(de,qd,v1)
   // Chacun jette du côté de sa main : les deux corps restent au milieu, rien ne traîne dessous.
   let x=(ecu?-1:1)*cotes*(p.gaucher&&!ecu?-1:1)*(ecu?1.3:1.08),z=cotes>0?ecu?.6:.72:ecu?-.5:-.2;const v9=autre9(q),cx=(v9.x-q.x)*c-(v9.z-q.z)*s;if(cx*x*cotes<0&&abs(cx)>.7){x=-x;z+=cotes} // venu du flanc : ses armes tombent de son côté, celles de l'autre du côté opposé ; rien ne passe à travers un corps
   const X=q.x+c*x+s*z,Z=q.z-s*x+c*z,y=level(X,Z),dehors=x>0?-.4:.4
   const [haut,penche]=ecu?[revers9(p),PI/2]:couche9(p);let w9=h9+(ecu?.4:cotes>0?PI-dehors:dehors);if(!ecu)for(let n=0;n<13;n++){const w=w9+(n%2?1:-1)*Math.ceil(n/2)*.5;if(plat9(X,Z,y,w,allonge9[p.weapon]||1.3)){w9=w;break}}
   const a9=V(X,(ecu?max(y,...[0,1,2,3].map(i=>{const Y=level(X+.4*sin(i*PI/2),Z+.4*cos(i*PI/2));return Y-y<.3?Y:y})):y)+haut,Z),qa=Q().setFromEuler(new T.Euler(penche,w9,0,'YXZ'))
   world.add(o);o.position.copy(de);o.quaternion.copy(qd);L.push({o,ecu,de,qd,a:a9,qa,t:0,d:.3+.05*ecu,etat:0})
  }
  e.armes=L.length?L:null;if(e.armes)jetees9.add(p)
 }
 function rendreArme(p,x){const m=mainDe(p,x.ecu);m.add(x.o);x.o.position.set(0,0,x.ecu?-.129:0);x.etat=3}
 const jetees9=new Set() // ceux dont les armes sont à terre, même partis de la lice
 function rendreArmes(p){const e=p.emp9;jetees9.delete(p);if(!e?.armes)return;for(const x of e.armes)if(x.etat<3)rendreArme(p,x);e.armes=null}
 // Les pièces parties de la main vivent dans le monde : elles volent, tintent, attendent, puis sautent dans la main qui se tend.
 function porterArmes(p,d,reprise){
  const e=p.emp9,L=e?.armes;if(!L)return;let reste=0
  for(const x of L){
   if(x.etat===3)continue;reste++;x.t+=d;const o=x.o;o.visible=porte9(p,x.ecu)
   if(x.etat===0){const u=min(1,x.t/x.d),k=1-(1-u)**2;o.position.copy(x.de).lerp(x.a,k);o.position.y=max(level(o.position.x,o.position.z)+.1,mix(x.de.y,x.a.y,u*u)+.3*sin(PI*u));o.quaternion.copy(x.qd).slerp(x.qa,ease(u));if(x.ecu)coucher(p,o.quaternion,o.position);if(u===1){x.etat=1;fight.clink?.(x.ecu?.8:.6,'arme');fumees.poussiere?.(x.a.x,x.a.y-.06,x.a.z,{n:3,taille:.2,force:.3,v:.6})}}
   else if(x.etat===1){o.position.copy(x.a);o.quaternion.copy(x.qa);if(reprise){x.etat=2;x.t=0;x.de.copy(x.a);x.qd.copy(x.qa)}}
   if(x.etat===2){
    const u=min(1,x.t/.2),m=mainDe(p,x.ecu);m.updateWorldMatrix(true,false);m.getWorldPosition(v1);m.getWorldQuaternion(q1);if(x.ecu)v1.add(v2.set(0,0,-.129).applyQuaternion(q1))
    q1.multiply(x.ecu?e.ecu9??=Q():e.lame9??=Q());o.position.copy(x.de).lerp(v1,ease(u));o.position.y+=.22*sin(PI*u);o.quaternion.copy(x.qd).slerp(q1,ease(u));if(x.ecu)coucher(p,o.quaternion,o.position);if(u===1){rendreArme(p,x);o.quaternion.copy(x.ecu?e.ecu9:e.lame9);foley(x.ecu?900:2400,x.ecu?300:900,.09,.13)}
   }
  }
  if(!reste)e.armes=null
 }
 // Un écu près du sol se couche autant qu'il le faut : sa tranche ne coupe jamais le sable.
 function coucher(p,S,c9){
  const g=p.worn?.ecu?.m.geometry;if(g&&!g.boundingBox)g.computeBoundingBox();const B=g?.boundingBox,r9=B?max(B.max.x,B.max.y,-B.min.y):.52,n=v1.set(0,0,-1).applyQuaternion(S),bord=.03+(n.y<0?-(B?.min.z??-.14)*-n.y:.1*n.y),h=clamp((c9.y-level(c9.x,c9.z)-bord)/r9,0,1),k9=sqrt(1-h*h)
  if(abs(n.y)<k9){v2.set(n.x,0,n.z).normalize().multiplyScalar(h);v2.y=k9*(n.y<-.25?-1:1);S.premultiply(q1.setFromUnitVectors(n,v2.normalize()))}
 }
 // En main, pendant qu'on tombe et qu'on se relève : la lame à plat sur le sable, l'écu couché sur l'avant-bras ; puis tout se redresse.
 function tenirArmes(p,o,e,etat){
  if(etat==='A'){empoigne.tenirA?.(p,o);e.lame9=(e.lame9??Q()).copy(p.sword.quaternion);e.ecu9=(e.ecu9??Q()).copy(p.shield.quaternion);return}
  const c=etat==='F'?e.couche:0,m=p.gaucher?-1:1
  if(etat){const q=q3.copy(o.q).invert();if(c>0){tourne(q2,1.32,.35,-.3*c);p.shield.quaternion.slerp(q.multiply(q2),ease(c))}}
  else{q3.copy(o.q).invert();p.sword.quaternion.premultiply(e.qb).premultiply(q3);p.shield.quaternion.premultiply(e.qb).premultiply(q3)}
  if(etat&&p.armed){const r=etat==='F'?1-c:.6;aimSword(p,p.h+m*mix(-1.3,-.34,r),mix(.02,.4,r),0,undefined,undefined,.06)}
  if(etat){const S=q2.copy(p.shield.parent===world?e.ecu9??p.shield.quaternion:p.shield.quaternion).premultiply(o.q);coucher(p,S,duCorps(v3,o,0,0,-.129).sub(o.b).add(o.M[0]));p.shield.quaternion.copy(q3.copy(o.q).invert().multiply(S))}
  e.lame9=(e.lame9??Q()).copy(p.sword.quaternion);e.ecu9=(e.ecu9??Q()).copy(p.shield.quaternion)
 }
 listeners.push((name,e)=>{
  if(name==='round'||name==='town'){for(const p of new Set([...jetees9,...fighters])){rendreArmes(p);p.plume.scale.set(1,1,1);if(p.emp9)Object.assign(p.emp9,{actif:false,cle:'',w:0,sort:'',apres:false,mort:0})}}
  else if(name==='mend'||name==='cut'||name==='disarm'||name==='shield')rendreArmes(e.p)
  else if(name==='lutte'){e.p.monte.no=empoigne.no=(empoigne.no??-1)+1;lacherArmes(e.p,e.q,1);lacherArmes(e.q,e.q,-1);etatDe(e.q).apres=true}
  else if(name==='act'&&e.k==='grip'&&!wire){const q=other(e.p);if(enLutte(e.p)&&auSol(q)&&peutLutter(e.p,q)&&dist(e.p,q)<lutte.portee){lacherArmes(e.p,q,1);lacherArmes(q,q,-1)}}
  else if(name==='delie'){const s=etatDe(e.p),r=etatDe(e.q);s.sort=e.fuite?'roule':'bond';s.cote=r.cote=e.cote;s.tr=0;r.jet=e.fuite?1:0}
 })
 // Couché, un cimier s'écrase contre le sol au lieu de s'y enfoncer.
 function plumet(p){
  p.plume.scale.set(1,1,1);const g=p.worn?.cimier?.m;if(!g||!p.plume.visible||!p.head.visible||raide(p))return;const G=g.geometry;if(!G.boundingBox)G.computeBoundingBox();const {min:A,max:B}=G.boundingBox;p.plume.updateWorldMatrix(true,false)
  const E=p.plume.matrixWorld.elements,sol=level(E[12],E[14])+.03,bas=min(E[1]*A.x,E[1]*B.x)*.6+min(E[5]*A.y,E[5]*B.y)*.8+min(E[9]*A.z,E[9]*B.z);if(bas<-.01){const k=clamp((E[13]-sol)/-bas,.12,1);p.plume.scale.set(1,k,k)}
 }
 // ---- Branchement : après la pose ordinaire ------------------------------------------------------------------------------
 const base=animate;animate=function(p,d){
  if((p.k==='fall'||p.k==='lutte'||p.k==='grip'||p.k==='agonie')&&!p.emp9?.actif&&enLutte(p)){const s=etatDe(p);lire(p,s.vu);s.lu=abs(s.vu.b.x-p.x)+abs(s.vu.b.z-p.z)<1.2} // la dernière image, corrections comprises : on part de ce que l'on voyait
  base(p,d);if(!enLutte(p)){if(p.emp9)p.emp9.actif=false;return}
  const L=p.emp9?.armes,lache=L&&(p.k==='lutte'||p.sous||['grip','slam','rush'].includes(p.k)&&auSol(other(p)))
  poser(p,d);const e=p.emp9;if(e&&(p.k==='fall'||p.k==='lutte'||p.k==='agonie'||e.plie)){plumet(p);e.plie=p.k==='fall'||e.actif}
  if(p.monte){const q=autre9(p);if(q.sous===p&&fighters.indexOf(q)<fighters.indexOf(p))poser(q,0,true)} // celui du dessous suit celui du dessus, sans une image de retard
  if(L){p.shield.visible=p.sword.visible=false;for(const x of L)if(x.etat===3)(x.ecu?p.shield:p.sword).visible=porte9(p,x.ecu);porterArmes(p,d,!lache&&(p.k==='fall'?p.u>.7:e?.sort!=='roule'||e.tr>.3))}
 }
 function poser(p,d,encore){
  const m=p.k==='lutte'&&p.monte||p.k==='fall'&&p.sous?.monte||null,e=p.emp9,q=autre9(p);let etat=''
  if(e?.actif&&abs(e.vu.b.x-p.x)+abs(e.vu.b.z-p.z)>2.6)Object.assign(e,{actif:false,cle:'',sort:'',apres:false,lu:false}) // remis en lice ailleurs (mêlée) : rien ne le relie plus à la pose d'avant
  if(m)etat=p.monte?'L':'S';else if(p.k==='fall')etat='F';else if(p.k==='agonie'&&empoigne.agonie)etat='A';else if(p.k==='grip'&&!wire&&e?.armes&&auSol(q))etat='G';else if(e?.sort==='bond'&&(p.k==='evade'?p.u<.86:!p.k&&e.tr<.36)){etat='B';e.tr+=d}else if(e?.sort==='roule'&&(p.k==='hurt'||!p.k&&e.tr<.62)){etat='R';e.tr+=d}else if(e?.sort)e.sort='' // bond : même au K.-O., il se dégage d'un saut
  if(!etat&&(!e?.actif||e.cle===''&&e.t>=e.dure)){if(e){e.actif=false;e.cle='';e.apres=false}return}
  const s=etatDe(p),o=s.but;s.d9=d;if(etat==='F'&&p.u<(s.u0??1)-.2)s.chute=(s.chute||0)+1;s.u0=p.k==='fall'?p.u:1;if(etat==='F'&&p.u<.1)s.apres=false
  const cle=etat&&etat+(m?m.no:etat==='F'?s.chute||0:etat==='A'?p.agonie?.pose+(p.agonie?.i||0):'')
  if(!s.actif){if(!s.lu)lire(p,s.vu);s.lu=false;s.actif=true;s.cle=null;s.suivi=false}
  if(etat==='L')dessus(p,q,m,o,d);else if(etat==='S')dessous(p,m,o,q);else if(etat==='F')chuter(p,o,s);else if(etat==='G')elancer(p,o);else if(etat==='A')empoigne.agonie(p,o,s,d);else if(etat==='B')bondir(p,o,s);else if(etat==='R')rouler(p,o,s);else{lire(p,o);(s.qb??=Q()).copy(o.q)}
  if(etat&&etat!=='L')surSol(p,o)
  if(s.cle!==cle){ecart(s,o);s.t=0;s.cle=cle;s.dure=etat==='L'?empoigne.saut:etat==='S'?.2:etat==='F'?p.u<.1?.11:.24:etat==='B'?.3:etat==='R'?.12:etat==='A'?p.agonie?.passe||.5:empoigne.sortie}
  s.t+=d;const x=clamp(s.t/s.dure),w=s.w=1-ease(x),arc=sin(PI*x);fondre(s,o,w)
  if(etat==='L'&&x<1){ // une jambe passe par-dessus, le genou se plante, puis l'autre ; la main la plus proche empoigne la première
   o.b.y+=.2*arc;for(let i=0;i<2;i++){const tot=(i?1:-1)===m.cote,y=tot?clamp(x*1.28):clamp((x-.2)/.8),k=1-ease(y)-w;o.P[i].addScaledVector(s.off.P[i],k);o.M[i].addScaledVector(s.off.M[i],k*.8);o.P[i].y+=.36*sin(PI*y);o.P[i].addScaledVector(vers(v4,cote9(i),0,0),.1*sin(PI*y))}}
  if(etat==='L'&&w>0)enjamber(p,o,q,clamp(w*8));else if(etat==='G')enjamber(p,o,q,clamp(s.t*9));else if(etat==='B')enjamber(p,o,q,clamp(s.t*7),false)
  if(w>(etat?0:.02))surSol(p,o,true)
  if(etat==='L')for(let i=0;i<2;i++){const S=etatDe(q).vu;if(cote9(i)!==m.bras||!m.coup)horsCorps(o.M[i],q,S,.1)}
  if(etat==='S'){const S=etatDe(q);if(S.actif)for(let i=0;i<2;i++){horsBras(o.M[i],q,S.vu,.28);horsCorps(o.M[i],q,S.vu,.12)}}
  rendre9(p,o);s.suivi=true;copier(s.vu,o);if(!encore)tenirArmes(p,o,s,etat);if(m)p.accents.stars.visible=false
 }
 empoigne.touche=p=>etatDe(p).touche
 // Les mêmes repères servent à agonie.js.
 empoigne.outils={repere,ici,vers,tourne,duCorps,bascule,etatDe,cote9,doux,cloche,pointes}
 // ---- Ce que l'on voit et entend : le poids qui tombe, l'acier qui sonne, le sable qui vole ------------------------------------
 const nuage=(x,z,o)=>fumees.poussiere?.(x,level(x,z),z,o),autour=(q,r,n,o)=>{for(let i=0;i<n;i++){const w=i/n*tau+q.h;nuage(q.x+sin(w)*r,q.z+cos(w)*r,{n:1,h:w+PI,ouvert:.7,v:1.3,taille:.34,force:.5,haut:.5,...o})}}
 listeners.push((name,e)=>{
  if(name==='tick')for(const p of fighters){
   const m=p.monte,s=p.emp9;if(m&&!m.assis&&m.t>.25){m.assis=true;const q=autre9(p),moi=p===a||q===a;autour(q,.62,9);if(moi&&typeof jolt==='function')jolt(p.h,.9);foley(240,70,.16,moi?.34:.12);if(moi)tone(92,40,.2,'triangle',.2);if(typeof poings26!=='object'||poings26.couvert(p,'torse')||poings26.couvert(q,'torse')||!poings26.jouer('avant',{x:p.x,z:p.z,gain:.5,vitesse:.86}))fight.clink?.(.7,'plaque')}
   if(s?.actif&&s.sort==='roule'&&p.k==='hurt'&&(s.trace=(s.trace||0)+e.d)>.035){s.trace=0;nuage(p.x,p.z,{n:2,h:p.dir+PI,ouvert:1.8,v:1.4,taille:.4,force:.5,haut:.6})}
   if(s?.sort==='bond'&&p.k==='evade'&&p.u>.72&&!s.pose9){s.pose9=true;autour(p,.3,5,{taille:.26});foley(420,90,.12,.2)}else if(!s?.sort&&s)s.pose9=false
  }
  else if(name==='hit'&&e.kind==='lutte'){
   const m=e.q.monte,T9=etatDe(e.q).touche,quoi=m?.tq;v1.set(0,.943,0).applyQuaternion(etatDe(e.p).vu.q).add(etatDe(e.p).vu.b);nuage(v1.x,v1.z,{n:4,v:1.5,taille:.3,force:.45,rayon:.5})
   if(!e.spot?.nu&&!e.spot?.peau){fumees.etincelles?.(T9.x,T9.y,T9.z,e.h,{n:quoi==='tete'?22:12,v:quoi==='tete'?5.4:4.2});fumees.eclair?.(T9.x,T9.y,T9.z,quoi==='tete'?.8:.5,.15)}
   if(e.spot?.peau)tone(70,38,.22,'triangle',.2);else if(quoi==='tete'){tone(612,584,.5,'sine',.1);tone(1417,1386,.36,'sine',.05);tone(70,38,.22,'triangle',.2)}else if(quoi==='coude')fight.clink?.(.9,'plaque');else foley(3000,900,.07,.12)
   if((e.p===a||e.q===a)&&typeof jolt==='function')jolt(e.h,quoi==='tete'?.9:.35)
  }
  else if(name==='bare'&&e.z==='tete'&&e.p.sous){const o=[...heap].reverse().find(x=>x.owner===e.p&&x.kind==='plaque');if(o){const h=e.p.h;o.g.position.add(v1.set(sin(h)*.4,.34,cos(h)*.4));o.v.set(sin(h)*3.4+cos(h)*1.1*(e.p.sous.monte?.bras||1),3.3,cos(h)*3.4-sin(h)*1.1*(e.p.sous.monte?.bras||1))}} // le heaume roule au-delà de la tête
 })
}
//@@ ouvrage.js
'use strict'
// Les ouvrages de Pernelle : meubles et décors de la maison, taillés dans les matières de la ville.
// Repère d'une pièce : face vers -z, posée sur y=0. Un accroché est centré sur son clou, dos au mur en z=0.
const darkwood=0x6a4027,midwood=0x8a5a34,palewood=0xb07a45,parchment=0xf3e2bd
const livery=()=>{if(typeof etoffe19!=='undefined'&&etoffe19)return {...etoffe19,art:blasons[book.worn]||blasons.croix};const c=wares.cape.items[purse.worn.cape];return {main:c.main,two:c.second??c.hem,hem:c.hem,art:blasons[book.worn]||blasons.croix}}
// Le blason porté, taillé en relief dans l'étoffe (emblemes.js) ; en rendu de secours, brodé case par case.
const emblem=(M,x,y,z,s,o)=>{if(!R.software&&armorial12.tailler(M,o.art.art,(u,v,h)=>[x-u*s*.5,y-v*s*.5,z-h],{finesse:s>.3?64:44}))return;const A=o.art.art,n=A.length,q=s/n;for(let j=0;j<n;j++)for(let i=0;i<n;){if(A[j][i]!=='#'){i++;continue}let k=i;while(A[j][k]==='#')k++;M.box(x-((i+k-1)/2-(n-1)/2)*q,y-(j-(n-1)/2)*q,z,(k-i)*q,q,.02,o.art.color,9);i=k}}
const taper5=(M,x,y,z,h=.16)=>{M.cyl(x,y+h/2,z,.028,.026,h,0xfff4dc,0,7);M.ball(x,y+h+.035,z,.017,.042,.017,0xffa94a,0,6,{glow:-1.5})}
const legs4=(M,x,z,h,w=.08,c=darkwood)=>{for(const s of [-1,1])for(const q of [-1,1])M.box(s*x,h/2,q*z,w,h,w,c,3)}
const ring3=(M,x,y,z,r,t2,c,layer=0,n=18,o={})=>M.lathe(x,y,z,[[r-t2,0],[r,-t2],[r+t2,0],[r,t2],[r-t2,0]],c,layer,n,o)
const ouvrages={ // nom, prix, [largeur, profondeur], rayon, genre, forme
 cathedre:['Cathèdre sculptée',130,[.86,.8],'assise','',M=>{const o=livery();for(const s of [-1,1]){M.box(s*.36,.36,-.3,.09,.72,.09,darkwood,3);M.box(s*.36,.98,.3,.1,1.96,.1,darkwood,3);M.box(s*.36,.75,-.02,.1,.07,.7,palewood,3);M.ball(s*.36,.79,-.36,.065,.055,.065,palewood,3,9);M.box(s*.36,.56,0,.05,.3,.52,midwood,11);M.ball(s*.36,2.02,.3,.07,.09,.07,brass,0,9)}
  M.box(0,.24,0,.66,.34,.56,midwood,11);M.box(0,.43,-.02,.74,.07,.66,palewood,11);M.box(0,.52,-.03,.6,.11,.54,o.main,9,{soft:.32});M.box(0,1.16,.32,.64,1.26,.06,midwood,11);M.box(0,1.2,.27,.52,.94,.05,o.main,9);emblem(M,0,1.32,.235,.36,o);M.lathe(0,1.78,.31,[[0,-.05],[.33,-.05],[.33,.05],[0,.05]],darkwood,3,14,{rx:PI/2,arc:PI,from:-PI/2});ring3(M,0,1.78,.27,.2,.028,brass,0,14,{rx:PI/2})}],
 curule:['Fauteuil curule',65,[.84,.66],'assise','',M=>{const o=livery();for(const q of [-.25,.25])for(const s of [-1,1])M.strand([[-s*.36,.03,q],[-s*.24,.16,q],[0,.32,q],[s*.26,.47,q],[s*.36,.74,q]],()=>.037,darkwood,3,7);for(const s of [-1,1]){M.box(s*.36,.77,0,.09,.055,.66,palewood,3);M.ball(s*.36,.79,-.33,.055,.05,.05,brass,0,8);M.box(s*.36,.97,.27,.06,.42,.06,darkwood,3);M.ball(s*.36,1.2,.27,.05,.05,.05,brass,0,8)}M.ball(0,.32,-.27,.06,.06,.04,brass,0,9);M.box(0,.5,0,.62,.07,.56,o.main,9,{soft:.3});M.box(0,.44,-.27,.62,.12,.02,o.two,9);M.box(0,.98,.27,.68,.3,.04,o.main,9);for(let i=0;i<7;i++)M.box(-.27+i*.09,.8,.27,.03,.08,.02,o.two,9)}],
 banc:['Banc à dossier',95,[1.72,.66],'assise','',M=>{const o=livery();M.box(0,.22,0,1.56,.4,.54,midwood,11);M.box(0,.44,-.02,1.68,.07,.64,palewood,11);for(const s of [-1,1]){M.box(s*.8,.58,0,.09,1.16,.6,darkwood,3);M.ball(s*.8,1.2,-.22,.06,.05,.09,palewood,3,9)}M.box(0,.92,.29,1.6,.96,.07,darkwood,11);for(let i=0;i<4;i++){M.box(-.57+i*.38,.98,.245,.3,.62,.03,midwood,11);M.box(-.57+i*.38,.98,.225,.07,.07,.02,brass,0,{rz:PI/4})}M.box(0,1.42,.28,1.72,.08,.14,palewood,3);for(const [x,c,r] of [[-.42,o.main,.12],[.0,o.two,-.1],[.44,o.main,.06]])M.box(x,.66,.13,.36,.34,.13,c,9,{rx:.22,rz:r,soft:.33})}],
 trone:['Trône du champion',420,[1.24,1.16],'assise','',M=>{const o=livery(),r=0xa8262a;M.box(0,.08,0,1.2,.16,1.12,0xd9c3a2,10);M.box(0,.2,.06,1.06,.1,.92,0xcdb594,10);for(const s of [-1,1]){M.box(s*.42,.62,-.26,.13,.8,.13,gold,4);M.box(s*.42,1.28,.36,.14,2.1,.14,gold,4);M.box(s*.42,.98,.04,.15,.09,.76,gold,4);M.ball(s*.42,1.06,-.34,.1,.1,.1,gold,4,10);M.lathe(s*.42,2.33,.36,[[.09,0],[.05,.08],[.11,.2],[0,.36]],gold,4,9);M.box(s*.42,.68,.04,.07,.5,.6,0x7a1c22,9)}
  M.box(0,.5,.02,.78,.5,.72,0x7a1c22,9);M.box(0,.8,-.02,.74,.15,.68,r,9,{soft:.33});M.box(0,1.46,.4,.76,1.5,.1,gold,4);M.box(0,1.46,.33,.62,1.34,.07,r,9);for(let i=0;i<3;i++)for(let j=0;j<4;j++)M.ball(-.18+i*.18+(j%2?.09:0)*(i<2?1:0),1.1+j*.26,.285,.024,.024,.02,gold,4,6);for(let i=-2;i<=2;i++)M.lathe(i*.16,2.2,.38,[[.07,0],[.04,.1+.05*(2-abs(i))],[0,.26+.09*(2-abs(i))]],gold,4,7);M.ball(0,2.32,.3,.07,.07,.05,0x2f7ad0,4,10)}],
 repas:['Table ronde et son repas',85,[1.46,1.46],'table','',M=>{M.cyl(0,.74,0,.72,.72,.08,palewood,11,22);ring3(M,0,.74,0,.72,.028,darkwood,3,22);M.lathe(0,0,0,[[.34,0],[.3,.07],[.11,.16],[.09,.6],[.24,.7]],darkwood,3,10);M.cyl(0,.79,0,.4,.4,.012,0xf6ead0,9,18);M.lathe(0,.79,0,[[.02,.01],[.24,.02],[.27,.05]],0xc8ccd4,4,16);M.ball(0,.9,0,.17,.12,.13,0xb8662a,0,12);for(const s of [-1,1]){M.ball(s*.13,.89,-.07,.05,.045,.09,0xc87632,0,9);M.strand([[s*.13,.9,-.12],[s*.15,.93,-.2]],()=>.016,0xf6ead0,0,5)}for(let i=0;i<4;i++){const h=i*PI/2+.4,x=.52*sin(h),z=.52*cos(h);M.lathe(x,.785,z,[[.02,0],[.1,.008],[.12,.02]],0xb98350,3,12);if(i%2)M.lathe(x+.12,.785,z-.08,[[.05,0],[.03,.05],[.055,.13],[.05,.13]],brass,4,9);else{M.ball(x,.82,z,.075,.045,.05,0xd99a4e,0,9);M.box(x,.86,z,.05,.01,.012,0xf0c886)}}M.lathe(.33,.785,.2,[[.07,0],[.1,.1],[.05,.22],[.065,.27]],0x4f7f9a,0,11);for(let i=0;i<6;i++)M.ball(-.34+.06*sin(i*1.4),.81+(i>3?.05:0),.22+.06*cos(i*1.4),.042,.042,.042,i%2?0xc83a34:0xe0a83a,0,7);taper5(M,-.1,.79,-.34)}],
 echecs:['Table d’échecs',90,[.86,.86],'table','',M=>{legs4(M,.32,.32,.66,.09);M.box(0,.62,0,.7,.1,.7,midwood,11);M.box(0,.7,0,.84,.06,.84,darkwood,11);M.box(0,.735,0,.68,.02,.68,0xf0dcae,3);for(let i=0;i<64;i++)if((i+(i>>3))%2)M.box(-.28+(i%8)*.08,.747,-.28+(i>>3)*.08,.08,.008,.08,0x4a2c1c,3);const pion=(x,z,c)=>M.lathe(x,.75,z,[[.025,0],[.012,.03],[.019,.05],[0,.07]],c,0,6),haut=(x,z,c,k)=>{M.lathe(x,.75,z,[[.029,0],[.016,.03],[.014,.07],[.026,.085+.008*k],[0,.1+.012*k]],c,0,7);if(k===4)M.box(x,.86,z,.03,.01,.008,brass)};
  const rank=[1,1.6,2.2,3.4,4,2.2,1.6,1];for(let i=0;i<8;i++){const x=-.28+i*.08;haut(x,.28,0x2a2430,rank[i]);haut(x,-.28,0xf6ead0,rank[i]);if(i!==4)pion(x,.2,0x2a2430);if(i!==3)pion(x,-.2,0xf6ead0)}pion(.04,.04,0x2a2430);pion(-.04,-.04,0xf6ead0)}],
 buffet:['Buffet garni',140,[1.5,.52],'range','',M=>{M.box(0,.44,0,1.46,.88,.48,midwood,11);M.box(0,.91,-.01,1.54,.06,.54,palewood,3);for(const s of [-1,1]){M.box(s*.36,.46,-.25,.62,.66,.04,darkwood,11);M.box(s*.36,.46,-.28,.4,.42,.02,midwood,3);M.ball(s*.1,.5,-.29,.03,.03,.03,brass,0,7);M.box(s*.71,1.42,.12,.07,1.0,.24,darkwood,3)}M.box(0,1.42,.23,1.44,1.0,.04,darkwood,11);for(const y of [1.28,1.68])M.box(0,y,.11,1.44,.05,.26,palewood,3);M.box(0,1.95,.1,1.6,.08,.34,palewood,3);for(let i=0;i<5;i++)M.cyl(-.54+i*.27,1.42,.17,.11,.11,.02,[0xd8dde6,0x7fb0c8,0xe8d9b4][i%3],4,14,{rx:PI/2-.12});for(let i=0;i<4;i++)M.lathe(-.46+i*.3,1.705,.1,[[.05,0],[.075,.08],[.05,.16],[.03,.2]],[0x4f8f6a,0x8a3a4a,0x3f6f9a,0xc89a4a][i],0,9);M.lathe(.44,.94,-.02,[[.09,0],[.13,.12],[.07,.28],[.085,.33]],0xb9603c,0,12);M.ball(-.4,1.0,-.04,.2,.09,.11,0xc98a44,0,11);for(let i=0;i<3;i++)M.box(-.48+i*.08,1.085,-.04,.02,.012,.12,0xf0c886);M.lathe(.02,.94,-.05,[[.03,0],[.18,.03],[.2,.07]],0xb98350,3,13);for(let i=0;i<5;i++)M.ball(.02+.09*sin(i*1.26),1.02,-.05+.09*cos(i*1.26),.05,.05,.05,[0xc83a34,0x7fae3a,0xe0a83a][i%3],0,7)}],
 ratelier:['Râtelier d’armes',150,[1.5,.5],'range','',M=>ratelier29(M)], // ameublement.js
 cuvier:['Bain de bois',160,[1.5,1.2],'decor','',M=>{M.lathe(0,0,0,[[.46,0],[.56,.62],[.5,.63],[.44,.12]],palewood,11,22,{sx:1.28});for(const y of [.14,.48])M.lathe(0,y,0,[[.478+y*.16,-.03],[.5+y*.16,0],[.478+y*.16,.03]],iron,4,22,{sx:1.28});M.disc(0,.52,0,.53,0x5fb6cf,0,22,1,{sx:1.26});const r=dice(5);for(let i=0;i<16;i++){const h=r(tau),q=.2+r(.26);M.ball(q*sin(h)*1.26,.53,q*cos(h),r(.05,.1),r(.04,.07),r(.05,.1),0xf4fbff,0,7)}M.box(-.52,.5,-.3,.34,.34,.03,0xf6ead0,9,{ry:-.75});M.box(-.52,.36,-.3,.34,.04,.035,livery().main,9,{ry:-.75});M.at(.56,0,.44,0,()=>{M.cyl(0,.18,0,.13,.15,.3,palewood,11,12);ring3(M,0,.26,0,.145,.012,iron,4,12);M.lathe(0,.33,0,[[.12,-.02],[.16,.0]],iron,0,12)});M.ball(.24,.56,-.1,.06,.045,.09,0xffc83c,0,9);M.ball(.24,.62,-.15,.036,.036,.036,0xffc83c,0,8);M.box(.24,.615,-.195,.02,.012,.03,0xff8a3d)}],
 rouet:['Rouet',70,[.62,1.1],'decor','',M=>{M.box(0,.42,.05,.16,.06,1.0,palewood,3,{rx:-.12});for(const [x,z,rx,rz] of [[.12,-.34,-.2,.16],[-.12,-.34,-.2,-.16],[0,.46,.2,0]])M.cyl(x*1.3,.2,z,.025,.03,.42,darkwood,3,7,{rx,rz});for(const s of [-1,1])M.box(s*.07,.66,.22,.04,.5,.05,darkwood,3);ring3(M,0,.86,.22,.38,.03,midwood,3,24,{rz:PI/2});for(let i=0;i<8;i++)M.cyl(0,.86,.22,.012,.012,.74,palewood,3,5,{rx:i*PI/8});M.cyl(0,.86,.22,.045,.045,.2,darkwood,3,9,{rz:PI/2});M.cyl(0,.92,-.34,.022,.022,.86,darkwood,3,7);M.ball(0,1.32,-.34,.12,.18,.12,0xf6ead0,9,11,{bump:.1});M.box(0,1.28,-.34,.26,.03,.26,livery().main,9,{ry:.6});M.box(0,.62,-.3,.2,.03,.04,palewood,3)}],
 metier:['Métier à tisser',145,[1.4,.8],'decor','',M=>{const o=livery();for(const s of [-1,1]){M.box(s*.62,.85,.3,.09,1.7,.09,darkwood,3);M.box(s*.62,.45,-.3,.09,.9,.09,darkwood,3);M.box(s*.62,.86,0,.07,.07,.7,palewood,3);M.box(s*.62,.12,0,.07,.07,.7,palewood,3)}M.box(0,1.66,.3,1.36,.1,.1,palewood,3);M.cyl(0,.86,-.3,.06,.06,1.2,palewood,3,9,{rz:PI/2});for(let i=0;i<26;i++)M.strand([[-.5+i*.04,1.6,.3],[-.5+i*.04,.9,-.28]],()=>.004,0xf6ead0,0,3);for(let i=0;i<7;i++)M.box(0,.93+i*.055,-.255+i*.044,1.04,.062,.012,[o.main,o.main,o.two,o.main,o.hem,o.two,o.main][i],9,{rx:.68});M.box(0,1.34,.075,1.14,.07,.05,darkwood,3);M.box(.2,1.02,-.2,.24,.04,.06,palewood,3);for(const [x,c] of [[-.3,o.main],[0,o.two],[.3,0xf6ead0]])M.ball(x,.24,-.05,.1,.1,.1,c,9,9);M.box(0,.13,-.05,.9,.04,.3,midwood,11);M.box(0,.7,-.31,1.04,.3,.012,o.main,9)}],
 candelabre:['Candélabre',60,[.62,.62],'decor','',M=>{for(let i=0;i<3;i++){const h=i*tau/3;M.strand([[0,.22,0],[.14*sin(h),.14,.14*cos(h)],[.25*sin(h),.02,.25*cos(h)]],()=>.022,iron,0,6);M.ball(.26*sin(h),.03,.26*cos(h),.03,.03,.03,iron,0,6)}M.cyl(0,.82,0,.022,.022,1.3,iron,0,8);for(const y of [.55,1.05])M.ball(0,y,0,.05,.045,.05,brass,4,9);for(let i=0;i<4;i++){const h=i*PI/2;M.strand([[0,1.2,0],[.14*sin(h),1.14,.14*cos(h)],[.26*sin(h),1.24,.26*cos(h)],[.26*sin(h),1.34,.26*cos(h)]],()=>.017,iron,0,6);M.lathe(.26*sin(h),1.34,.26*cos(h),[[.02,0],[.06,.02],[.065,.035]],brass,4,9);taper5(M,.26*sin(h),1.36,.26*cos(h),.14)}M.lathe(0,1.46,0,[[.02,0],[.07,.02],[.075,.04]],brass,4,9);taper5(M,0,1.49,0,.2)}],
 brasero:['Brasero',55,[.72,.72],'decor','',M=>{for(let i=0;i<3;i++){const h=i*tau/3+.5;M.strand([[.3*sin(h),0,.3*cos(h)],[.2*sin(h),.3,.2*cos(h)],[.28*sin(h),.56,.28*cos(h)]],()=>.028,iron,0,6)}M.lathe(0,.42,0,[[.1,0],[.27,.1],[.31,.26],[.28,.26],[.22,.12]],iron,4,16);ring3(M,0,.68,0,.31,.024,brass,4,16);const r=dice(8);for(let i=0;i<14;i++){const h=r(tau),q=r(.2);M.ball(q*sin(h),.62+r(.05),q*cos(h),r(.05,.08),.05,r(.05,.08),i%3?0xff7a2a:0x3a2420,2,6,{glow:i%3?-.9:0})}for(const [R0,h,c,x] of [[.13,.4,0xff7a1f,0],[.09,.3,0xffb43a,.05],[.05,.2,0xfff0b0,-.04]])M.lathe(x,.66,x,[[R0*.6,0],[R0,h*.22],[R0*.6,h*.6],[0,h]],c,0,7,{glow:-1.4})}],
 paravent:['Paravent brodé',85,[1.62,.4],'decor','',M=>{const o=livery();[-1,0,1].forEach((k,i)=>M.at(k*.52,0,k?0:.06,k*.42+(k?0:0),()=>{for(const s of [-1,1])M.box(s*.25,.86,0,.05,1.72,.05,darkwood,3);for(const y of [.12,1.66])M.box(0,y,0,.5,.06,.05,palewood,3);M.box(0,.89,0,.46,1.46,.02,parchment,9);for(const q of [-1,1]){const z=q*.02;M.strand([[-.12,.2,z],[-.02,.6,z],[-.1,1.0,z],[.04,1.4,z]],u=>.016-.008*u,0x7a5236,0,5);for(let j=0;j<7;j++){const y=.45+j*.15,s=j%2?1:-1;M.ball(-.05+s*.11,y,z*1.1,.055,.035,.008,0x5f8f3f,0,7,{rz:s*.5});M.ball(-.05+s*.15,y+.06,z*1.3,.03,.03,.01,j%3?o.main:o.two,0,6)}}}))}],
 cage:['Cage à oiseaux',75,[.6,.6],'decor','',M=>{M.lathe(0,0,0,[[.24,0],[.2,.04],[.04,.12],[.03,.9],[.1,.96]],darkwood,3,11);M.cyl(0,.99,0,.27,.27,.05,palewood,3,16);for(let i=0;i<14;i++){const h=i*tau/14;M.strand([[.25*sin(h),1.0,.25*cos(h)],[.25*sin(h),1.36,.25*cos(h)],[.17*sin(h),1.52,.17*cos(h)],[0,1.6,0]],()=>.007,brass,0,4)}ring3(M,0,1.3,0,.25,.01,brass,0,18);ring3(M,0,1.67,0,.05,.012,brass,0,10,{rx:PI/2});M.cyl(0,1.16,0,.01,.01,.46,darkwood,3,5,{rz:PI/2});M.ball(.03,1.25,0,.06,.07,.09,0x3f9ad0,0,9);M.ball(.03,1.32,-.06,.045,.045,.045,0x3f9ad0,0,9);M.lathe(.03,1.315,-.1,[[.018,0],[0,.04]],0xffb03a,0,5,{rx:-PI/2});M.box(.03,1.22,.12,.04,.012,.12,0x2a6fa0,0,{rx:.5});M.ball(.03,1.24,-.055,.045,.045,.03,0xffe08a,0,7);for(const s of [-1,1])M.ball(.03+s*.03,1.335,-.09,.008,.008,.006,ink,0,5)}],
 vase:['Grand vase fleuri',45,[.6,.6],'decor','',M=>{M.lathe(0,0,0,[[.15,0],[.25,.2],[.24,.42],[.12,.58],[.17,.66],[.14,.66]],0x3f6f9a,4,16);ring3(M,0,.3,0,.25,.014,gold,4,16);ring3(M,0,.58,0,.125,.014,gold,4,14);const r=dice(17);for(let i=0;i<15;i++){const h=i*2.4,q=.08+.018*i,y=.95+r(.34),x=q*1.25*sin(h),z=q*1.25*cos(h);M.strand([[.03*sin(h),.6,.03*cos(h)],[x*.6,.8,z*.6],[x,y,z]],()=>.009,0x4f7f38,0,4);M.ball(x*.7,.82,z*.7,.07,.025,.035,0x5f9a45,0,6,{ry:h});const c=[0xe8404a,0xffc83c,0xf6f0ff,0x9a6fd0,0xff9ab0][i%5];for(let k=0;k<5;k++){const e=k*tau/5;M.ball(x+.045*sin(e),y,z+.045*cos(e),.034,.02,.034,c,0,6)}M.ball(x,y+.012,z,.024,.02,.024,0xffe08a,0,6)}}],
 lutrin:['Lutrin et grimoire',80,[.66,.6],'decor','',M=>{M.box(0,.04,0,.5,.08,.46,darkwood,3);M.lathe(0,.06,0,[[.16,0],[.06,.08],[.045,.5],[.08,.62],[.05,.7],[.06,.98]],midwood,3,10);M.at(0,1.12,0,0,()=>{M.box(0,0,0,.62,.04,.46,darkwood,11);M.box(0,-.0,-.24,.62,.09,.03,palewood,3);for(const s of [-1,1]){M.box(s*.14,.05,0,.27,.06,.38,0xf6ead0,0,{rz:s*-.09});M.box(s*.145,.02,0,.29,.02,.41,0x7a1c22,9,{rz:s*-.06});for(let i=0;i<6;i++)M.box(s*.145,.088-.0,-.13+i*.05,.18-(i%3)*.03,.006,.012,0x5a4a44,0,{rz:s*-.09})}M.box(-.06,.1,-.13,.07,.008,.06,0xc52323,0);M.box(.0,.07,-.2,.025,.01,.3,0xc52323,9)},{rx:-.5});taper5(M,.27,1.28,.2,.12);M.box(.27,1.25,.2,.1,.03,.1,brass,4)}],
 luth:['Luth sur son pied',70,[.6,.5],'decor','',M=>{for(const s of [-1,1])M.strand([[s*.24,0,-.14],[s*.1,.3,.02],[s*.12,.42,-.08]],()=>.02,darkwood,3,6);M.strand([[0,0,.22],[0,.4,.1],[0,.7,.08]],()=>.02,darkwood,3,6);M.at(0,.62,-.04,0,()=>{M.ball(0,0,.05,.24,.31,.16,0xb9762f,11,16);M.ball(0,0,-.005,.235,.305,.05,0xe9c98a,3,16);M.cyl(0,.03,-.055,.065,.065,.012,0x4a2c1c,0,14,{rx:PI/2});M.box(0,.45,0,.075,.44,.05,darkwood,3);M.box(0,.7,.06,.08,.16,.04,darkwood,3,{rx:.9});for(let i=0;i<5;i++)M.box(-.024+i*.012,.26,-.062,.003,.82,.003,0xfff4dc);M.box(0,-.16,-.06,.16,.025,.02,darkwood,3);for(let i=0;i<4;i++)M.box((i%2?1:-1)*.055,.7+.02*i,.06+.02*i,.05,.012,.012,brass)},{rx:.2})}],
 horloge:['Horloge à poids',190,[.72,.5],'decor','',M=>{M.box(0,.12,0,.66,.24,.46,darkwood,11);M.box(0,.86,0,.5,1.3,.36,midwood,11);M.box(0,.84,-.185,.32,.94,.02,0x2a1c18,0);M.box(0,1.74,0,.64,.56,.44,darkwood,11);M.box(0,2.05,0,.72,.07,.5,palewood,3);for(const s of [-1,1])M.lathe(s*.3,2.08,-.16,[[.05,0],[.03,.05],[.05,.1],[0,.2]],brass,4,8);M.lathe(0,2.08,0,[[.16,0],[.1,.1],[.04,.2],[0,.36]],brass,4,10);M.cyl(0,1.74,-.23,.23,.23,.03,parchment,0,22,{rx:PI/2});ring3(M,0,1.74,-.24,.23,.022,brass,4,22,{rx:PI/2});for(let i=0;i<12;i++){const h=i*PI/6;M.box(-.185*sin(h),1.74+.185*cos(h),-.25,.018,.045,.01,ink,0,{rz:h})}M.box(-.04,1.79,-.255,.022,.13,.01,ink,0,{rz:.7});M.box(.06,1.76,-.26,.016,.17,.01,ink,0,{rz:-1.2});M.ball(0,1.74,-.26,.02,.02,.012,brass,4,7);M.box(0,.98,-.2,.012,.5,.01,brass);M.cyl(0,.7,-.205,.09,.09,.02,brass,4,16,{rx:PI/2});for(const s of [-1,1]){M.box(s*.1,1.12,-.198,.006,.4,.006,iron);M.cyl(s*.1,.88-.1*s,-.2,.035,.035,.16,steel,4,9)}}],
 jardiniere:['Jardinière d’herbes',40,[1.16,.44],'decor','',M=>{M.box(0,.2,0,1.1,.32,.38,midwood,11);for(const s of [-1,1]){M.box(s*.52,.2,0,.07,.4,.42,darkwood,3);M.box(s*.52,.02,0,.08,.05,.44,darkwood,3)}M.box(0,.36,0,1.0,.03,.3,0x4a3020,12);const r=dice(23);for(let i=0;i<22;i++){const x=-.45+i*.043,z=r(-.1,.1),h=r(.14,.34),c=[0x5f9a45,0x7dab49,0x4f7f38,0x8fae5a][i%4];M.strand([[x,.36,z],[x+r(-.04,.04),.36+h*.6,z+r(-.05,.05)],[x+r(-.07,.07),.36+h,z+r(-.07,.07)]],u=>.022*(1-.8*u),c,0,5,{flat:2.2});if(i%3===0)M.ball(x+.01,.38+h,z,.03,.045,.03,[0x9a6fd0,0xffe08a,0xf6f0ff][i%9/3|0],0,6)}}],
 niche:['Niche du compagnon',65,[.94,.98],'decor','',M=>{const o=livery();M.box(0,.3,.02,.8,.6,.84,midwood,11);for(const s of [-1,1])M.box(s*.25,.72,.0,.68,.06,1.0,o.main,11,{rz:s*-.72});M.box(0,.95,0,.1,.07,1.02,darkwood,3);for(const q of [-1,1])M.sheet([[-.4,.58,q*.43+.02],[.4,.58,q*.43+.02],[0,.94,q*.43+.02]].map(p=>p),midwood,11);M.cyl(0,.32,-.405,.2,.2,.02,0x1c1418,0,16,{rx:PI/2});M.box(0,.16,-.405,.4,.32,.02,0x1c1418,0);ring3(M,0,.32,-.415,.21,.022,palewood,3,16,{rx:PI/2,arc:PI,from:-PI/2});for(const s of [-1,1])M.box(s*.21,.16,-.415,.045,.32,.03,palewood,3);M.ball(0,.03,-.3,.22,.04,.14,o.two,9,10);M.box(0,.68,-.43,.26,.1,.02,palewood,3);M.strand([[-.06,.68,-.445],[.06,.68,-.445]],()=>.012,0xf6ead0,0,5);for(const s of [-1,1])for(const q of [-1,1])M.ball(s*.065,.68+q*.014,-.445,.014,.014,.012,0xf6ead0,0,6);M.lathe(.3,0,-.42,[[.1,0],[.12,.05],[.1,.05],[.08,.02]],steel,4,12)}],
 tresor:['Coffre au trésor',220,[1.1,.8],'range','',M=>{M.box(0,.25,0,1.0,.46,.62,midwood,11);for(const s of [-.36,.36]){M.box(s,.26,-.315,.08,.5,.02,brass,4);M.box(s,.26,.315,.08,.5,.02,brass,4)}M.box(0,.5,0,1.06,.05,.68,brass,4);M.box(0,.42,-.33,.14,.16,.03,brass,4);/* le couvercle : sa charnière est l'arête du fond ; ouvert, il reste devant le mur, tenu par ses deux compas de laiton */M.at(0,.530,.335,0,()=>{const B={rz:PI/2,arc:PI,from:0,sx:.42};M.lathe(0,0,-.31,[[.31,-.51],[.31,.51]],darkwood,11,14,B);M.lathe(0,0,-.31,[[0,-.51],[.31,-.51]],darkwood,11,14,B);M.lathe(0,0,-.31,[[.31,.51],[0,.51]],darkwood,11,14,B);M.box(0,-.008,-.31,1.02,.022,.62,midwood,11);M.box(0,-.021,-.31,.86,.012,.46,0x8e2430,9);for(const s of [-.36,.36]){M.lathe(s,0,-.31,[[.318,-.04],[.318,.04]],brass,4,14,{...B,sx:.44});M.box(s,-.004,-.624,.08,.036,.018,brass,4)}M.box(0,-.026,-.626,.13,.080,.018,brass,4)},{rx:1.31});for(const s of [-1,1]){M.cyl(s*.36,.532,.338,.018,.018,.10,brass,4,8,{rz:PI/2});M.strand([[s*.485,.525,-.06],[s*.480,.63,.035],[s*.478,.76,.125],[s*.476,.915,.205]],()=>.008,brass,4,5)}M.ball(0,.46,0,.47,.17,.28,0xe0a020,4,16,{bump:.08});const r=dice(31);for(let i=0;i<46;i++){const x=r(-.42,.42),z=r(-.24,.24),y=.5+.15*sqrt(max(0,1-(x/.47)**2-(z/.28)**2));M.cyl(x,y,z,.036,.036,.012,i%5?gold:0xffb52e,4,8,{rx:r(-.7,.7),rz:r(-.7,.7)})}for(const [x,z,c] of [[-.2,-.1,0xe8404a],[.12,.02,0x3f9ad0],[.28,-.12,0x4fc07a]])M.ball(x,.64-.2*abs(x),z,.045,.04,.045,c,4,6);M.lathe(-.05,.6,.05,[[.03,0],[.015,.05],[.06,.1],[.065,.17],[.05,.17]],gold,4,10);for(const [x,z] of [[.62,-.2],[.56,-.4],[-.58,-.3]])M.cyl(x,.01,z,.04,.04,.014,gold,4,8)}],
 arene:['Maquette de l’arène',110,[1.0,1.0],'decor','',M=>{legs4(M,.38,.38,.7,.08);M.box(0,.7,0,.96,.06,.96,palewood,11);M.cyl(0,.75,0,.44,.44,.04,0xcdb594,2,22);M.cyl(0,.775,0,.37,.37,.012,0xe0b45a,12,22);for(let i=0;i<16;i++){const h=i*tau/16;M.box(.42*sin(h),.83,.42*cos(h),.13,.12,.05,i%4?0xd9c3a2:0xc52323,2,{ry:h})}for(let i=0;i<4;i++){const h=i*PI/2+PI/4;M.box(.22*sin(h),.8,.22*cos(h),.12,.05,.12,0xb98350,11,{ry:h});M.cyl(.47*sin(h),.92,.47*cos(h),.01,.01,.36,darkwood,3,5);M.sheet([[.47*sin(h),1.09,.47*cos(h)],[.47*sin(h)+.11,1.05,.47*cos(h)],[.47*sin(h),1.01,.47*cos(h)]],i%2?0x1f4d9c:0xc52323,9)}for(const [s,c,p] of [[-1,0x8ca3c4,0x285ce1],[1,0x9a8f98,0xff5a38]]){M.ball(s*.055,.82,0,.03,.035,.028,c,4,8);M.ball(s*.055,.87,0,.033,.033,.033,c,4,8);M.ball(s*.055+s*.012,.91,0,.012,.026,.02,p,0,6);M.box(s*.02,.835,-.03,.05,.008,.008,steel,4,{rz:s*.5})}}],
 grande_table:['Grande table de chêne',55,[1.8,.9],'table','',M=>{M.box(0,.74,0,1.8,.09,.9,palewood,11);for(const s of [-1,1]){M.box(s*.68,.37,0,.13,.66,.12,darkwood,3);M.box(s*.68,.05,0,.16,.1,.76,darkwood,3);M.box(s*.68,.66,0,.15,.09,.74,darkwood,3);M.box(s*.8,.32,0,.16,.06,.05,palewood,3)}M.box(0,.32,0,1.5,.1,.06,midwood,3)}],
 petite_table:['Sellette',25,[.62,.62],'table','',M=>{M.cyl(0,.68,0,.3,.3,.05,palewood,11,18);ring3(M,0,.68,0,.3,.016,darkwood,3,18);for(let i=0;i<3;i++){const h=i*tau/3;M.strand([[.06*sin(h),.65,.06*cos(h)],[.13*sin(h),.34,.13*cos(h)],[.24*sin(h),0,.24*cos(h)]],()=>.026,darkwood,3,6)}M.lathe(0,.3,0,[[.13,-.015],[.15,0],[.13,.015]],brass,4,12)}],
 pichet:['Pichet et gobelets',12,[.42,.3],'decor','petit',M=>{M.lathe(-.08,0,0,[[.07,0],[.105,.09],[.055,.2],[.07,.25],[.055,.25]],0xb9603c,0,12);ring3(M,-.185,.14,0,.055,.012,0xb9603c,0,9,{rx:PI/2});for(const [x,z] of [[.1,-.07],[.13,.07]]){M.lathe(x,0,z,[[.035,0],[.042,.1],[.034,.1]],0xb98350,3,9);M.disc(x,.085,z,.034,0x7a2430,0,9)}}],
 fruits:['Corbeille de fruits',14,[.42,.42],'decor','petit',M=>{M.lathe(0,0,0,[[.1,0],[.19,.09],[.2,.11],[.16,.1]],0xb98a4c,9,14);[[0xc83a34,0,.0],[0xe0a83a,.09,.05],[0x7fae3a,-.09,.04],[0xc83a34,.02,-.1],[0xe8902e,-.04,.1]].forEach(([c,x,z],i)=>M.ball(x,.12+(i?0:.05),z,.055,.052,.055,c,0,8));M.strand([[0,.21,0],[.02,.25,0]],()=>.006,0x5a3626,0,4)}],
 sablier:['Sablier',22,[.24,.24],'decor','petit',M=>{for(const y of [.02,.36])M.cyl(0,y,0,.1,.1,.03,darkwood,3,12);for(let i=0;i<3;i++){const h=i*tau/3;M.cyl(.08*sin(h),.19,.08*cos(h),.01,.01,.32,brass,0,5)}M.lathe(0,.035,0,[[.06,0],[.066,.05],[.012,.155],[.066,.26],[.06,.31]],0xd8ecf4,4,12);M.lathe(0,.04,0,[[.056,0],[.05,.04],[0,.07]],0xe0b45a,12,10)}],
 grimoire:['Grimoire ouvert',28,[.44,.32],'decor','petit',M=>{for(const s of [-1,1]){M.box(s*.105,.035,0,.2,.045,.27,0xf6ead0,0,{rz:s*-.08});M.box(s*.108,.012,0,.215,.016,.3,0x3a2a5a,9,{rz:s*-.05});for(let i=0;i<5;i++)M.box(s*.108,.064,-.09+i*.042,.13-(i%3)*.02,.005,.01,0x5a4a44,0,{rz:s*-.08})}M.box(.05,.068,.08,.06,.006,.06,0x2f7ad0,0);M.box(0,.06,-.13,.02,.008,.12,0xc52323,9)}],
 couronne:['Couronne du Tournoi',400,[.44,.44],'decor','petit',M=>{M.box(0,.05,0,.4,.1,.4,0x8a262e,9,{soft:.34});for(const s of [-1,1])for(const q of [-1,1])M.ball(s*.19,.05,q*.19,.03,.03,.03,gold,4,6);M.lathe(0,.11,0,[[.13,0],[.14,.09],[.128,.09],[.12,.0]],gold,4,18);for(let i=0;i<8;i++){const h=i*PI/4;M.lathe(.135*sin(h),.19,.135*cos(h),[[.03,0],[.012,.05],[0,.07]],gold,4,5);M.ball(.137*sin(h),.15,.137*cos(h),.018,.018,.018,i%2?0xe8404a:0x3f7fd0,4,6)}}],
 ours:['Peau d’ours',95,[1.7,2.3],'mur','tapis',M=>{const c=0x6b4a34,d2=0x54382a;if(M.genreDe){peau29(M,.84,1.02,0x7a5438,0x50341f,0x3c2718);M.at(0,.0,.06,0,()=>{M.ball(0,.13,-.86,.21,.15,.2,c,g9.velours,15);M.ball(0,.1,-1.04,.1,.08,.1,0x9a7452,g9.velours,12);M.ball(0,.13,-1.13,.035,.028,.025,0x1c1418,g9.email,8);for(const s of [-1,1]){M.ball(s*.16,.26,-.8,.07,.07,.04,d2,g9.velours,10);M.ball(s*.16,.255,-.825,.040,.042,.026,0xa8846a,g9.velours,8);M.ball(s*.08,.19,-1.015,.022,.022,.018,0x1c1418,g9.email,8);M.ball(s*.074,.197,-1.032,.006,.006,.004,0xffffff,g9.email,4);for(const [X,Z] of [[.80,-.62],[.82,.70]])for(let i=-1;i<=1;i++)M.strand([[s*(X-.02),.016,Z+i*.045-.06],[s*(X+.035),.014,Z+i*.055-.06]],u=>.012*(1-.8*u),0xf0e2c8,g9.corne,5)}});M.ball(0,.035,.88,.09,.035,.1,d2,g9.velours,9);return}M.ball(0,.02,.1,.52,.03,.76,c,9,18,{bump:.06});for(const [x,z,r] of [[-.62,-.52,.55],[.62,-.52,-.55],[-.6,.72,-.6],[.6,.72,.6]]){M.ball(x*.92,.018,z,.3,.024,.17,c,9,10,{ry:r});M.ball(x*1.2,.02,z*1.06,.12,.026,.12,d2,9,8);for(let i=-1;i<=1;i++)M.ball(x*1.2+Math.sign(x)*.1,.03,z*1.06+i*.05,.035,.012,.012,0xf0e2c8,0,5)}M.ball(0,.13,-.86,.21,.15,.2,c,9,13);M.ball(0,.1,-1.04,.1,.08,.1,0x8a6448,9,10);M.ball(0,.13,-1.13,.035,.028,.025,0x1c1418,0,7);for(const s of [-1,1]){M.ball(s*.16,.26,-.8,.07,.07,.04,d2,9,8);M.ball(s*.08,.19,-1.03,.02,.02,.016,0x1c1418,0,6)}M.ball(0,.03,.93,.09,.03,.1,d2,9,8)}],
 tapis_lis:['Tapis à tes couleurs',70,[2.4,1.6],'mur','tapis',M=>{const o=livery();M.box(0,.012,0,2.24,.024,1.5,o.hem,9);M.box(0,.022,0,2.1,.024,1.36,o.main,9);M.box(0,.03,0,1.8,.022,1.06,o.two,9);M.box(0,.036,0,1.7,.024,.96,o.main,9);for(let i=0;i<5;i++)for(let j=0;j<3;j++)M.box(-.68+i*.34,.05,-.3+j*.3,(i+j)%2?.1:.15,.012,(i+j)%2?.1:.15,(i+j)%2?o.two:o.art.color,9,{ry:PI/4});for(const s of [-1,1])for(let i=0;i<15;i++)M.box(s*1.17,.012,-.7+i*.1,.1,.014,.035,0xf6ead0,9)}],
 tapis_rond:['Tapis rond à franges',55,[1.8,1.8],'mur','tapis',M=>{const o=livery();[[.82,o.hem],[.76,0xf0dcae],[.62,0x8a2f2f],[.46,0xe0b45a],[.38,0x2f5f6f],[.2,0xf0dcae]].forEach(([r,c],i)=>M.cyl(0,.012+i*.006,0,r,r,.02,c,9,28));for(let i=0;i<12;i++){const h=i*tau/12;M.box(.54*sin(h),.045,.54*cos(h),.09,.012,.09,0xf0dcae,9,{ry:h+PI/4})}for(let i=0;i<36;i++){const h=i*tau/36;M.box(.865*sin(h),.012,.865*cos(h),.03,.014,.09,0xf0dcae,9,{ry:h})}}],
 banniere:['Ta bannière',60,[1.0,.14],'mur','mur',M=>{const o=livery();M.cyl(0,.72,-.06,.03,.03,1.02,darkwood,3,8,{rz:PI/2});for(const s of [-1,1])M.ball(s*.53,.72,-.06,.05,.05,.05,brass,4,8);for(let i=0;i<4;i++)M.box(-.33+i*.22,.7,-.06,.07,.12,.08,o.hem,9);const cut=(k,z,c)=>{M.sheet([[.42*k,.66*k,z,0],[-.42*k,.66*k,z,0],[-.42*k,-.5*k,z,.012],[.42*k,-.5*k,z,.012]],c,9);M.sheet([[.42*k,-.5*k,z,.012],[0,-.5*k,z,.012],[.21*k,-.8*k,z,.02]],c,9);M.sheet([[0,-.5*k,z,.012],[-.42*k,-.5*k,z,.012],[-.21*k,-.8*k,z,.02]],c,9)};cut(1,-.045,o.hem);cut(.9,-.055,o.main);emblem(M,0,.08,-.07,.5,o);for(const s of [-1,1])M.ball(s*.21,-.83,-.05,.04,.05,.04,gold,4,7)}],
 marine:['Tableau : le port',50,[1.3,.1],'mur','mur',M=>{const f=(w,h)=>{for(const s of [-1,1]){M.box(s*w,0,-.04,.09,h*2+.09,.08,gold,4);M.box(0,s*h,-.04,w*2+.09,.09,.08,gold,4)}};f(.58,.4);[[0x7fb8d8,.28,.24],[0xa8d2e0,.1,.14],[0xffd9a0,0,.08],[0x3f8fb0,-.12,.18],[0x2f6f94,-.3,.2]].forEach(([c,y,h])=>M.box(0,y,-.02,1.1,h,.02,c,9));M.ball(-.3,.03,-.035,.08,.08,.006,0xfff0b0,0,14);M.box(.12,-.13,-.04,.34,.08,.012,0x6a4027,0);M.sheet([[.1,-.08,-.045],[-.1,-.08,-.045],[.1,.24,-.045]],0xf6ead0,9);M.sheet([[.3,-.08,-.045],[.13,-.08,-.045],[.13,.2,-.045]],0xe8404a,9);M.box(.115,.08,-.044,.014,.38,.01,0x4a2c1c);for(let i=0;i<7;i++)M.box(-.42+i*.14,-.25-(i%3)*.05,-.035,.1,.012,.006,0xd8eef4)}],
 rival:['Portrait du rival',50,[.86,.1],'mur','mur',M=>{for(const s of [-1,1]){M.box(s*.36,0,-.04,.09,1.05,.08,darkwood,3);M.box(0,s*.48,-.04,.8,.09,.08,darkwood,3)}M.box(0,0,-.02,.66,.9,.02,0x4a2030,9);M.ball(0,-.34,-.035,.27,.2,.03,0x8a8494,4,14);M.ball(0,.02,-.05,.2,.24,.05,0x9a949f,4,16);M.box(0,.04,-.1,.3,.09,.02,0x1c1418);for(const s of [-1,1])M.ball(s*.07,.04,-.115,.03,.02,.008,0xff7a3a,0,8,{glow:-.9});for(let i=0;i<5;i++)M.ball(.02+i*.035,.27+.03*sin(i*1.4),-.05,.05,.09,.025,0xff5a38,0,8,{rz:-.3*i});for(let i=0;i<4;i++)M.box(-.06+i*.04,-.08,-.1,.014,.05,.01,0x1c1418)}],
 bois:['Bois de cerf',70,[1.1,.5],'mur','mur',M=>{M.ball(0,-.2,-.03,.2,.26,.05,darkwood,3,14);M.ball(0,-.08,-.12,.09,.13,.09,0xf0e2c8,0,10);for(const s of [-1,1]){M.strand([[s*.05,.0,-.12],[s*.2,.16,-.2],[s*.4,.34,-.22],[s*.44,.62,-.16]],u=>.034-.02*u,0xb98f62,3,7);for(const [u,x,y] of [[.16,.1,.3],[.3,.24,.46],[.42,.5,.5]])M.strand([[s*u,.12+u*.55,-.2],[s*x,y,-.28]],v=>.022-.017*v,0xb98f62,3,6)}}]}
for(const [k,[name,price,size,shelf,kind,make]] of Object.entries(ouvrages))furnishings[k]={name,price,make,size,shelf,kind}
//@@ jardin.js
'use strict'
// Quatorze ouvrages de plus pour remplir les nouvelles pièces : la cour, la cave, la salle d'armes, la tourelle.
// Même repère que ouvrage.js : face vers -z, posé sur y=0. dehors : seulement dans la cour.
const ouvrages9={
 puits:['Puits de pierre',140,[1.56,1.56],'decor','',M=>{const n=14;for(let j=0;j<3;j++)for(let i=0;i<n;i++){const h=(i+(j%2)*.5)*tau/n;M.box(.60*sin(h),.15+j*.27,.60*cos(h),.27,.255,.22,[0xcdb594,0xb9a386,0xd9c3a2][(i*5+j)%3],2,{ry:h,fade:j?1:.7})}for(let i=0;i<n;i++){const h=i*tau/n;M.box(.60*sin(h),.86,.60*cos(h),.30,.09,.30,0xe0cba8,10,{ry:h})}M.disc(0,.30,0,.50,0x1f4a58,0,20);M.disc(.10,.31,.06,.16,0x4f8a9a,0,14)
  for(const s of [-1,1]){M.box(s*.62,1.45,0,.12,1.35,.12,darkwood,3);M.box(s*.62,1.98,.0,.10,.34,.10,darkwood,3,{rz:s*.7})}M.cyl(0,1.52,0,.075,.075,1.12,midwood,3,12,{rz:PI/2});for(let i=0;i<9;i++)M.lathe(-.24+i*.058,1.52,0,[[.080,-.020],[.092,0],[.080,.020]],0xc9a56b,9,12,{rz:PI/2});M.strand([[.70,1.52,0],[.80,1.52,0],[.80,1.34,.10],[.90,1.34,.10]],()=>.016,iron,0,6)
  M.cyl(0,1.24,0,.010,.010,.50,0xc9a56b,9,5);M.lathe(0,.90,0,[[.085,0],[.115,.17],[.105,.17],[.075,.02]],palewood,3,12);for(const y of [.93,1.03])M.lathe(0,y,0,[[.096,-.010],[.108,0],[.100,.010]],iron,0,12);M.strand([[-.10,1.06,0],[-.05,1.16,0],[.05,1.16,0],[.10,1.06,0]],()=>.007,iron,0,5)
  M.at(0,2.06,0,0,()=>{for(const s of [-1,1])M.at(0,.20,s*.33,0,()=>M.box(0,0,0,1.66,.05,.84,0xa8503a,4,{rx:s*.62}));M.cyl(0,.45,0,.07,.07,1.72,0xb5603f,0,8,{rz:PI/2});for(const s of [-1,1])M.sheet([[s*.66,-.05,-.56],[s*.66,-.05,.56],[s*.66,.42,0]],midwood,11)});const b=futaie.touffe;b(M,.72,.12,.42,.17,{graine:5,fleurs:[0xffffff,0xf59ab8],n:6,nf:5});b(M,-.66,.10,-.50,.15,{graine:9,n:6,nf:0})},true],
 potager:['Carré potager',75,[1.86,1.26],'decor','',M=>{for(const z of [-.58,.58])for(let j=0;j<2;j++)M.box(0,.10+j*.15,z,1.82,.14,.055,[midwood,palewood][j],3);for(const x of [-.90,.90])for(let j=0;j<2;j++)M.box(x,.10+j*.15,0,.055,.14,1.14,[palewood,midwood][j],3);for(const x of [-.90,.90])for(const z of [-.58,.58])M.box(x,.20,z,.09,.42,.09,darkwood,3);M.box(0,.25,0,1.74,.06,1.10,0x4a2f1e,12);const r=dice(61);for(let i=0;i<7;i++)M.box(-.75+i*.25,.285,0,.10,.05,1.04,0x5a3a26,12)
  // Choux, poireaux, carottes, fraises, et des haricots qui grimpent.
  for(const [x,z] of [[-.68,-.36],[-.70,.02],[-.67,.38]]){for(let i=0;i<9;i++){const h=i*2.4,q=.05+.013*i;M.ball(x+q*sin(h),.36+.012*(9-i),z+q*cos(h),.075,.055,.075,i%2?0x7fb08a:0x9cc79a,0,7,{rx:.5*cos(h),rz:-.5*sin(h)})}M.ball(x,.40,z,.085,.075,.085,0xb5d6a8,0,10)}
  for(let i=0;i<6;i++){const z=-.44+i*.17;M.cyl(-.32,.36,z,.020,.022,.17,0xf0ecd8,0,7);for(let k=0;k<5;k++){const h=k*1.26+i;M.strand([[-.32,.44,z],[-.32+.05*sin(h),.58,z+.05*cos(h)],[-.32+.13*sin(h),.60,z+.13*cos(h)]],u=>.016*(1-.7*u),k%2?0x4f8a4a:0x6aa25a,0,5)}}
  for(let i=0;i<5;i++){const z=-.42+i*.21;M.lathe(-.02,.28,z,[[.0,-.03],[.034,.03],[.026,.045],[0,.05]],0xf08a2e,0,9);for(let k=0;k<7;k++){const h=k*.9;M.strand([[-.02,.32,z],[-.02+.05*sin(h),.44,z+.05*cos(h)],[-.02+.10*sin(h),.50+.02*(k%2),z+.10*cos(h)]],u=>.009*(1-.5*u),0x5f9a45,0,4)}}
  for(let i=0;i<4;i++){const z=-.38+i*.25;futaie.touffe(M,.30,.34,z,.11,{graine:30+i,n:6,nf:0,c:0x5f9a45});for(let k=0;k<4;k++)M.lathe(.30+.10*sin(k*1.7+i),.32,z+.09*cos(k*1.7+i),[[0,-.035],[.024,.0],[.02,.02],[0,.026]],0xd8322a,0,8)}
  for(const z of [-.34,.02,.38]){M.cyl(.66,.85,z,.013,.013,1.2,palewood,3,5);M.strand([...Array(12)].map((_,i)=>[.66+.035*sin(i*1.5),.30+i*.095,z+.035*cos(i*1.5)]),()=>.010,0x5f8f3f,0,5);for(let k=0;k<4;k++)futaie.touffe(M,.66+.05*sin(k*2.2),.46+k*.25,z+.05*cos(k*2.2),.10,{graine:40+k,n:5,nf:k%2?3:0,fleurs:[0xe8483f],c:0x6fa548})}},true],
 banc_jardin:['Banc de jardin',45,[1.72,.66],'assise','',M=>{for(const s of [-1,1]){M.box(s*.68,.21,.02,.16,.42,.46,0xd9c3a2,10,{fade:.75});M.lathe(s*.68,.05,-.18,[[.10,0],[.07,.05],[.075,.30],[.10,.36]],0xe0cba8,10,10);M.box(s*.76,.64,.05,.07,.05,.46,palewood,3);M.box(s*.76,.55,-.14,.06,.20,.06,darkwood,3)}for(const z of [-.16,-.01,.14])M.box(0,.455,z,1.66,.055,.135,palewood,3);for(const y of [.66,.80,.94])M.box(0,y,.255,1.62,.10,.045,palewood,3,{rx:.10});for(const x of [-.70,0,.70])M.box(x,.72,.285,.07,.62,.05,darkwood,3,{rx:.10});M.ball(-.52,.56,.02,.17,.10,.14,0x2f5f8f,9,12)}],
 buis:['Buis taillé en pot',40,[.72,.72],'decor','',M=>{M.lathe(0,0,0,[[.20,0],[.27,.30],[.32,.40],[.32,.45],[.26,.45]],0xb9603c,0,18);M.lathe(0,.34,0,[[.29,-.02],[.315,0],[.30,.02]],0xcf7a50,0,18);for(let i=0;i<8;i++){const h=i*tau/8;M.ball(.285*sin(h),.24,.285*cos(h),.030,.045,.014,0xd98a5a,0,7,{ry:h})}M.disc(0,.43,0,.26,0x4a3020,12,14);M.cyl(0,.72,0,.030,.036,.60,0x7a5236,3,7);for(const [y,q] of [[.76,.29],[1.22,.225],[1.57,.155]]){M.ball(0,y,0,q,q*.93,q,0x4f7f38,6,16,{bump:.05,shade:.35});for(let i=0;i<14;i++){const h=i*2.4,v=(i+.5)/14*2-1,c=sqrt(1-v*v);M.ball(q*.93*c*sin(h),y+q*.88*v,q*.93*c*cos(h),.045,.040,.045,i%3?0x6fa548:0x5f8f3f,6,5)}}}],
 ruche:['Ruches de paille',60,[1.30,.66],'decor','',M=>{M.box(0,.42,0,1.26,.06,.58,palewood,11);legs4(M,.52,.20,.40,.08);for(const [x,s] of [[-.31,1],[.32,.92]])M.at(x,.45,0,0,()=>{M.lathe(0,0,0,[...Array(10)].map((_,i)=>[i>8?0:.26*sqrt(max(.02,1-(i/8*.97)**2.4))-.006,min(.47,.01+i*.053)]),0xc9984a,9,20);for(let i=0;i<9;i++){const u=i/8,q=.26*sqrt(max(.02,1-(u*.97)**2.4));M.lathe(0,.035+i*.052,0,[[q-.026,-.024],[q+.012,-.012],[q+.012,.012],[q-.026,.026]],i%2?0xd9ac5a:0xe6bd6c,9,20)}M.lathe(0,.475,0,[[.07,0],[.055,.03],[0,.045]],0xd9ac5a,9,12);M.box(0,.055,-.262,.11,.055,.03,0x2a1a12,0);M.box(0,.015,-.31,.17,.02,.10,midwood,3)},{s});for(let i=0;i<11;i++){const h=i*2.4,x=-.31+(i%2)*.62+.24*sin(h),y=.62+.045*i%0.5,z=-.30-.15*abs(cos(h));M.ball(x,y,z,.013,.011,.018,i%3?0xf2b83c:0x3a2618,0,6);M.ball(x,y+.012,z,.018,.003,.010,0xeef4f8,0,5)}},true],
 cadran:['Cadran solaire',55,[.66,.66],'decor','',M=>{M.box(0,.06,0,.62,.12,.62,0xcdb594,10,{fade:.75});M.lathe(0,.12,0,[[.22,0],[.24,.05],[.15,.12],[.115,.30],[.125,.52],[.20,.62],[.24,.66]],0xe0cba8,10,14);M.cyl(0,.815,0,.29,.29,.07,0xd9c3a2,10,20);M.cyl(0,.858,0,.255,.255,.016,brass,4,26);for(let i=0;i<13;i++){const h=-PI*.62+i*PI*1.24/12;M.box(.205*sin(h),.870,-.205*cos(h),.012,.006,i%3?.035:.060,ink,0,{ry:-h})}M.sheet([[0,.868,-.18],[0,.868,.14],[0,1.06,.14]],0xb07c2a,4);M.ball(0,1.06,.14,.018,.018,.018,brass,0,7);futaie.touffe(M,.26,.08,.24,.13,{graine:7,fleurs:[0xf6c244],n:6,nf:4})},true],
 tonnelle:['Tonnelle aux roses',120,[2.1,.96],'decor','',M=>{for(const x of [-.92,.92])for(const z of [-.36,.36]){M.box(x,1.0,z,.09,2.0,.09,0x7f9a86,3);M.box(x,.04,z,.16,.08,.16,0xcdb594,2)}for(const x of [-.92,.92]){for(let i=0;i<4;i++)M.box(x,.42+i*.42,0,.035,.05,.72,0x8fae98,3);for(const s of [-1,1])M.box(x,1.0,0,.030,1.9,.05,0x8fae98,3,{rx:s*.36})}for(const z of [-.36,.36]){const p=[...Array(9)].map((_,i)=>{const v=-PI/2+PI*i/8;return [.92*sin(v),1.98+.52*cos(v),z]});M.strand(p,()=>.045,0x7f9a86,3,6)}for(let i=0;i<7;i++){const v=-PI/2+PI*(i+.5)/7;M.box(.92*sin(v),1.99+.53*cos(v),0,.05,.035,.80,0x8fae98,3,{rz:-v})}
  M.box(0,.44,.10,1.70,.06,.42,palewood,3);for(const s of [-1,1])M.box(s*.70,.22,.10,.08,.42,.36,darkwood,3);const r=dice(91);for(let i=0;i<26;i++){const u=i/25,v=-PI/2+PI*u,bas=u<.18||u>.82,x=bas?(u<.5?-.95:.95):1.0*sin(v),y=bas?.25+1.7*(u<.5?u/.18:(1-u)/.18):2.02+.56*cos(v);futaie.touffe(M,x+r(-.05,.05),y,r(-.34,.34),.17,{graine:100+i,fleurs:i%3?[0xe8485f,0xf59ab8,0xffffff]:null,n:6,nf:i%3?4:0,c:i%2?0x4f8a3c:0x6fa548})}},true],
 mannequin:['Mannequin d’entraînement',70,[.92,.80],'mur','',M=>{for(let i=0;i<4;i++){const h=i*PI/2+PI/4;M.box(.17*sin(h),.05,.17*cos(h),.09,.09,.46,darkwood,3,{ry:h})}M.cyl(0,.50,0,.05,.06,.90,midwood,3,9);M.lathe(0,.78,0,[[.13,0],[.225,.10],[.205,.30],[.265,.52],[.23,.62],[.10,.68]],0xe0c48a,9,16);for(const y of [.90,1.12,1.32])M.lathe(0,y,0,[[.225,-.014],[.255,0],[.225,.014]],0x8a5a34,0,16);for(let i=0;i<20;i++){const h=i*2.4;M.box(.21*sin(h),.80+.03*(i%4),.21*cos(h),.012,.15,.012,0xf0d698,0,{rz:-.35*sin(h),rx:.35*cos(h)})}M.cyl(0,1.32,0,.036,.036,1.20,midwood,3,8,{rz:PI/2});for(const s of [-1,1])for(let i=0;i<7;i++){const h=i*.9;M.box(s*.62,1.32+.03*sin(h),.03*cos(h),.16,.012,.012,0xf0d698,0,{rz:s*.3*sin(h)})}
  M.ball(0,1.60,0,.155,.18,.155,0xd9b77e,9,14);M.lathe(0,1.62,0,[[.175,-.02],[.182,.04],[.150,.13],[.075,.19],[0,.205]],0x9fb2cc,4,16);M.box(0,1.62,-.172,.028,.13,.022,0x7f92ac,4);M.box(0,1.655,-.165,.30,.035,.03,0x7f92ac,4);const o=livery();M.at(-.54,1.22,-.10,0,()=>{M.cyl(0,0,0,.25,.25,.04,0x8a2f2f,3,20,{rx:PI/2});ring3(M,0,0,0,.25,.024,iron,0,20,{rx:PI/2});M.ball(0,0,-.03,.065,.065,.045,iron,0,10);for(let i=0;i<3;i++)M.box(-.05+i*.07,.06-i*.05,-.026,.014,.15,.01,0x4a1a1a,0,{rz:.5+i*.3})});M.at(.60,1.32,-.12,0,()=>{M.box(0,.0,-.34,.052,.03,.72,0xb07a45,3);M.box(0,0,.02,.19,.045,.05,darkwood,3);M.cyl(0,0,.11,.022,.022,.15,darkwood,3,7,{rx:PI/2})});emblem(M,0,1.14,-.255,.17,o)}],
 cible:['Cible d’archer',45,[1.06,.74],'mur','',M=>{for(const s of [-1,1])M.box(s*.36,.70,.10,.07,1.46,.07,darkwood,3,{rx:-.16,rz:s*-.10});M.box(0,.62,.36,.07,1.36,.07,darkwood,3,{rx:.30});M.box(0,.42,.03,.86,.06,.06,midwood,3);M.at(0,.98,-.06,0,()=>{for(let i=0;i<7;i++)M.lathe(0,0,0,[[.065*i,-.09],[.065*i+.062,-.085],[.065*i+.062,.05]],i%2?0xdcb46a:0xe8c680,9,26,{rx:PI/2});M.cyl(0,0,.05,.455,.455,.02,0xcf9f56,9,26,{rx:PI/2});[[.40,0xf6efe0],[.31,0x2f5f8f],[.215,0xc23a30],[.115,0xf6c244]].forEach(([q,c],i)=>M.cyl(0,0,-.096-.006*i,q,q,.012,c,9,26,{rx:PI/2}));for(const [x,y,a9,b9,c] of [[.03,.02,.10,.06,0xf6ead0],[-.16,.12,-.08,.12,0xe8483f],[.21,-.14,.14,-.10,0x2f8f6a]])M.at(x,y,-.12,b9,()=>{M.cyl(0,0,-.22,.0085,.0085,.50,palewood,3,5,{rx:PI/2});for(let k=0;k<3;k++)M.sheet([[0,0,-.46],[.045*sin(k*2.1),.045*cos(k*2.1),-.44],[.045*sin(k*2.1),.045*cos(k*2.1),-.36],[0,0,-.33]],c,9)},{rx:a9})},{rx:-.10})}],
 etabli:['Établi de charpentier',110,[1.72,.82],'table','',M=>{M.box(0,.80,0,1.66,.10,.70,palewood,11);for(const x of [-.70,.70])for(const z of [-.26,.26])M.box(x,.38,z,.11,.76,.11,darkwood,3);M.box(0,.20,0,1.40,.05,.54,midwood,11);M.box(0,.64,-.28,1.36,.12,.05,darkwood,3);M.box(-.60,.74,-.42,.34,.17,.09,midwood,3);M.cyl(-.60,.72,-.52,.026,.026,.20,palewood,3,9,{rx:PI/2});M.cyl(-.60,.72,-.60,.013,.013,.26,darkwood,3,6,{rz:PI/2})
  M.box(.10,.885,.02,.38,.07,.10,midwood,3,{ry:.35});M.box(.05,.95,.04,.05,.08,.06,darkwood,3,{ry:.35});M.box(.13,.94,.01,.07,.09,.014,steel,4,{ry:.35,rx:.4});M.box(.52,.862,-.12,.50,.018,.13,steel,4,{ry:-.25});M.box(.80,.875,-.05,.12,.04,.14,darkwood,3,{ry:-.25});M.cyl(-.22,.875,.18,.020,.020,.30,palewood,3,7,{rz:PI/2,ry:.7});M.box(-.34,.88,.27,.13,.06,.06,iron,0,{ry:.7});const r=dice(33);for(let i=0;i<15;i++){const x=r(-.4,.7),z=r(-.3,.3);M.lathe(x,.862,z,[[.020,0],[.026,.012],[.020,.024]],0xf0d2a0,0,7,{arc:PI*1.5,rx:r(.8),rz:r(.8)})}for(let i=0;i<9;i++)M.lathe(r(-.7,.7),.012,r(-.62,-.30),[[.022,0],[.030,.014],[.022,.028]],0xe8c890,0,7,{arc:PI*1.5,rx:r(.6)});M.box(.05,.27,.05,.70,.09,.30,0xc49a62,3);M.box(-.02,.34,.02,.62,.06,.22,0xb98350,3,{ry:.08})}],
 casier:['Casier à bouteilles',80,[1.52,.44],'range','',M=>{M.box(0,.74,.17,1.44,1.42,.04,darkwood,11);for(const s of [-1,1])M.box(s*.72,.74,0,.07,1.48,.40,darkwood,3);for(const y of [.06,1.48])M.box(0,y,0,1.52,.08,.42,midwood,3);const n=6,m=6;for(let i=1;i<n;i++)M.box(-.69+i*1.38/n,.77,0,.028,1.36,.34,midwood,3);for(let j=1;j<m;j++)M.box(0,.10+j*1.36/m,0,1.38,.026,.34,midwood,3);const r=dice(77);for(let j=0;j<m;j++)for(let i=0;i<n;i++){if(r()<.24)continue;const x=-.69+(i+.5)*1.38/n,y=.10+(j+.5)*1.36/m-.035,c=[0x2f5a3a,0x4a2430,0x3a4a2a,0x6a4a1e][floor(r(4))];M.lathe(x,y,-.0,[[.0,.13],[.062,.13],[.064,-.05],[.026,-.12],[.026,-.19],[.031,-.19],[.031,-.205],[0,-.205]].reverse(),c,4,10,{rx:-PI/2});M.cyl(x,y,-.212,.019,.019,.02,j%3?0xd9b77e:0xa8302a,0,7,{rx:PI/2})}M.lathe(-.40,1.52,0,[[.10,0],[.14,.12],[.10,.22],[.06,.25]],0xb9603c,0,14);M.ball(.35,1.60,.0,.09,.08,.09,0xc83a34,0,10);M.ball(.50,1.59,.05,.075,.07,.075,0xe0a83a,0,10)}],
 alambic:['Alambic de cuivre',130,[1.36,.82],'decor','',M=>{const c=0xc9703c,d2=0x9a4f28;for(let i=0;i<8;i++){const h=i*tau/8;M.box(-.30+.27*sin(h),.16,.27*cos(h),.20,.32,.13,[0xb56a4c,0xa55f45,0xc07a58][i%3],7,{ry:h})}M.box(-.30,.13,-.31,.20,.18,.06,0x1c1214,0);M.box(-.30,.09,-.31,.16,.07,.05,0xff7a2a,0,{glow:-1.1});M.lathe(-.30,.32,0,[[.22,0],[.30,.10],[.32,.24],[.27,.36],[.14,.44],[.12,.50]],c,4,22);M.lathe(-.30,.60,0,[[.312,-.012],[.332,0],[.312,.012]],d2,4,22);M.lathe(-.30,.82,0,[[.12,0],[.19,.07],[.20,.15],[.13,.24],[.055,.28]],c,4,20);M.strand([[-.30,1.10,0],[-.24,1.20,0],[-.05,1.22,0],[.20,1.08,0],[.40,.90,0],[.44,.80,0]],u=>.050-.022*u,c,4,10);M.lathe(.44,0,0,[[.26,0],[.29,.40],[.26,.72],[.24,.72],[.27,.40],[.24,.05]],palewood,3,18);for(const y of [.12,.36,.60])M.lathe(.44,y,0,[[.268+.01*(y===.36),-.018],[.292+.01*(y===.36),0],[.268+.01*(y===.36),.018]],iron,0,18);M.disc(.44,.66,0,.24,0x5fa6bf,0,18);M.strand([[.44,.12,-.27],[.44,.13,-.36],[.44,.09,-.38]],()=>.018,c,4,7);M.lathe(.44,0,-.36,[[.03,0],[.055,.03],[.02,.07],[.022,.09]],0xbfe0d0,4,10);M.lathe(-.02,.0,.26,[[.07,0],[.10,.07],[.06,.15],[.07,.17]],0xb9603c,0,12)}],
 lunette:['Longue-vue de guet',150,[.86,.86],'decor','',M=>{for(let i=0;i<3;i++){const h=i*tau/3+.5;M.strand([[.05*sin(h),1.06,.05*cos(h)],[.34*sin(h),.02,.34*cos(h)]],()=>.026,darkwood,3,7);M.ball(.34*sin(h),.03,.34*cos(h),.032,.03,.032,brass,0,8);M.lathe(.205*sin(h),.52,.205*cos(h),[[.030,-.02],[.036,0],[.030,.02]],brass,4,9)}M.lathe(0,.60,0,[[.12,-.012],[.135,0],[.12,.012]],brass,4,16);M.cyl(0,1.10,0,.055,.07,.09,brass,4,12);M.at(0,1.24,0,0,()=>{M.box(0,-.05,0,.13,.10,.08,0xb07c2a,4);M.cyl(0,0,-.16,.062,.056,.52,0x5a2f20,3,16,{rx:PI/2});M.cyl(0,0,.22,.047,.050,.28,brass,4,16,{rx:PI/2});M.cyl(0,0,.40,.036,.040,.14,0xd9a441,4,14,{rx:PI/2});for(const [z,q] of [[-.42,.070],[-.16,.066],[.09,.064],[.35,.054],[.47,.044]])M.lathe(0,0,z,[[q-.006,-.014],[q+.006,0],[q-.006,.014]],brass,4,16,{rx:PI/2});M.cyl(0,0,-.432,.054,.054,.012,0x9fd4ea,4,16,{rx:PI/2})},{rx:.16});M.at(.22,.605,.10,.4,()=>{})}]}
for(const [k,[name,price,size,shelf,kind,make,dehors]] of Object.entries(ouvrages9))furnishings[k]={name,price,make,size,shelf,kind,dehors}
//@@ tableaux.js
'use strict'
// Tableaux, tapisseries, bannières, miroirs. Tout ce qui s'accroche et se regarde de près : vraie moulure sculptée, clou, cordon, toile à la brosse, laine tissée.
// Les peintures viennent du jeu lui-même, repeintes à la brosse (atelier/tableaux.py → tableaux.webp). Une seule image, rendue à la carte graphique quand on quitte la maison.
// Repère d'un accroché : centré, dos au mur en z=0, face vers -z. De ce côté, la gauche du tableau est vers +x.
const peints9={loup:[4,4,404,540],acier:[412,4,404,540],corbeau:[820,4,404,540],alizee:[1228,4,404,540],rouge:[1636,4,404,540],port:[4,548,676,508],phare:[684,548,676,508],place:[1364,548,676,508],tournoi:[4,1060,676,508],nuit:[684,1060,676,508],duel:[1364,1060,676,508],carte:[4,1572,676,472],mers:[684,1572,676,472],braisou:[1364,1572,352,472],taureau:[1720,1572,320,472]}
const uvToile9=(nom,a=0,b=1)=>{if(nom==='toi')return [mix(.002,.373,a),mix(.002,.498,b)];const [x,y,w,h]=peints9[nom];return [(x+1+(w-2)*a)/2048,1-(y+1+(h-2)*(1-b))/2048]}
// Une facette posée du bon côté : N dit où elle regarde.
function facette9(M,P,N,UV,layer,k=1){
 const n=M.n;P.forEach((p,i)=>M.vert(...p,...(N[0].length?N[i]:N),...UV[i],layer,0,0,k[i]??k));const [A,B,D]=P,u=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],v=[D[0]-A[0],D[1]-A[1],D[2]-A[2]],q=N[0].length?N[0]:N,s=(u[1]*v[2]-u[2]*v[1])*q[0]+(u[2]*v[0]-u[0]*v[2])*q[1]+(u[0]*v[1]-u[1]*v[0])*q[2]
 for(let i=1;i<P.length-1;i++)s>0?M.tri(n,n+i,n+i+1):M.tri(n,n+i+1,n+i);return M}
// ---- Les moulures ------------------------------------------------------------------------------------
// Un profil : [écart, saillie] de la toile vers le dehors ; chaque bande a sa matière, sa couleur et son ornement.
const profils9={
 or:[[0,.014],{c:0xffc650},[.012,.026],{c:0xe09a34,o:1},[.034,.031],{c:0xc98632},[.046,.034],{c:0xf0b444},[.066,.060],{c:0xffc850,o:4},[.112,.074],{c:0xffd268},[.122,.070],{c:0xb87424},[.130,.050],{c:0xa5661e},[.134,.0]],
 chene:[[0,.016],{c:0xffc650},[.012,.024],{c:0x6a4027,l:'bois'},[.022,.030],{c:0x85562f,l:'bois',o:2},[.054,.046],{c:0x6a4027,l:'bois'},[.066,.052],{c:0x7a4a2c,l:'bois'},[.098,.050],{c:0x5a3626,l:'bois',o:3},[.120,.040],{c:0x4a2c1c,l:'bois'},[.124,.0]],
 noir:[[0,.014],{c:0xffc650,o:1},[.018,.026],{c:0x2a2024,l:'bois'},[.036,.030],{c:0x33272a,l:'bois',o:5},[.070,.050],{c:0x2a2024,l:'bois'},[.090,.054],{c:0xe0a03c},[.100,.050],{c:0x241b1e,l:'bois'},[.114,.036],{c:0x1c1517,l:'bois'},[.116,.0]],
 argent:[[0,.014],{c:0xdfe6f0},[.012,.024],{c:0xb4c0d0,o:7},[.040,.034],{c:0xcfd8e4},[.056,.052],{c:0xe6ecf4,o:6},[.094,.060],{c:0xc3cddb},[.106,.050],{c:0x7f8a9c},[.110,.0]],
 rustique:[[0,.020],{c:0x9a6a3c,l:'bois'},[.086,.030],{c:0x7a4f2c,l:'bois'},[.092,.0]],
 fin:[[0,.012],{c:0xffc650,o:1},[.014,.020],{c:0x5a3626,l:'bois'},[.040,.028],{c:0xe0a03c,o:3},[.054,.026],{c:0x8a5a24},[.057,.0]]}
const bandes9=P=>{const L=[];for(let i=1;i<P.length-1;i+=2){const [e0,z0]=P[i-1],[e1,z1]=P[i+1];L.push({e0,z0:-z0,e1,z1:-z1,...P[i],l:g9[P[i].l||'metal']})}return L},large9=p=>profils9[p].at(-1)[0]
function moulure9(M,X,Y,style){ // un cadre droit, coupé d'onglet
 if(!M.genreDe){const w=large9(style),B=bandes9(profils9[style]),c=(B[3]||B.at(-1)).c;for(const s of [-1,1]){M.box(s*(X+w/2),0,-.025,w,2*(Y+w),.05,c);M.box(0,s*(Y+w/2),-.025,2*X,w,.05,c)}return}
 for(const {e0,z0,e1,z1,c,l,o=0} of bandes9(profils9[style])){const H=hypot(e1-e0,z1-z0)/2,N=[(z1-z0)/(2*H),-(e1-e0)/(2*H)];M.color(c);M.ornement=o
  for(let s=0;s<4;s++){const a=s*PI/2,ox=sin(a),oy=cos(a),dx=cos(a),dy=-sin(a),L=s%2?Y:X,O=s%2?X:Y,q=(t,e,z)=>[ox*(O+e)+dx*t,oy*(O+e)+dy*t,z];M.num+=3;M.mesure(L+(e0+e1)/2,H);facette9(M,[q(-L-e0,e0,z0),q(L+e0,e0,z0),q(L+e1,e1,z1),q(-L-e1,e1,z1)],[ox*N[0],oy*N[0],N[1]],[[-L-e0,-H],[L+e0,-H],[L+e1,H],[-L-e1,H]],l);M.demi=0}}
 M.ornement=0}
function rondeur9(M,R9,style,n=30,sy=1){ // un cadre rond ou ovale, dans la même moulure
 for(const {e0,z0,e1,z1,c,l,o=0} of bandes9(profils9[style])){const H=hypot(e1-e0,z1-z0)/2,Nr=(z1-z0)/(2*H),Nz=-(e1-e0)/(2*H),Rm=R9+(e0+e1)/2,f=M.n;M.color(c);M.ornement=o;M.mesure(PI*Rm,H)
  for(let i=0;i<=n;i++){const h=tau*i/n,s=sin(h),k=cos(h);for(const [e,z,v] of [[e0,z0,-H],[e1,z1,H]])M.vert(s*(R9+e),k*(R9+e)*sy,z,s*Nr,k*Nr,Nz,(h-PI)*Rm,v,l)}M.demi=0
  for(let i=0;i<n;i++){const a=f+i*2;M.tri(a,a+1,a+3);M.tri(a,a+3,a+2)}}
 M.ornement=0}
// Un bouquet d'acanthe : bouton, deux volutes, trois feuilles. Il coiffe un angle ou le milieu d'un côté.
function acanthe9(M,x,y,z,a,s=1,c=0xffc850){M.at(x,y,z,0,()=>{M.ball(0,.004,-.012,.017,.015,.012,c,g9.metal,8);for(const q of [-1,1]){M.strand(courbe29([[q*.006,.006,-.006],[q*.030,.020,-.014],[q*.058,.012,-.012],[q*.062,-.010,-.010],[q*.046,-.014,-.010],[q*.044,-.002,-.011]],2),u=>.0095*(1-.55*u),c,g9.metal,5);M.ball(q*.026,.032,-.006,.012,.026,.008,c,g9.metal,6,{rz:-q*.75})}M.ball(0,.040,-.007,.014,.030,.010,c,g9.metal,7)},{rz:a,s})}
// Clou, rosace et cordon tressé jusqu'aux deux pitons du cadre.
function cordon19(M,X,Y,dy=.24,c=0xa83a34,z=-.030){M.ball(0,Y+dy,-.020,.018,.018,.016,0xffc650,g9.metal,9);M.cyl(0,Y+dy,-.006,.030,.026,.010,0xe0a03c,g9.metal,12,{rx:PI/2});for(const s of [-1,1]){M.strand(courbe29([[s*X*.62,Y,z],[s*X*.30,Y+dy*.52,z*.8],[s*.012,Y+dy-.006,-.020]],2),()=>.0068,c,g9.etoffe,5);M.ball(s*X*.62,Y+.004,z,.012,.010,.010,0xe0a03c,g9.metal,6)}}
const clarte9={nuit:1.75,loup:1.3,corbeau:1.3,taureau:1.25,rouge:1.25,acier:1.1,alizee:1.1,port:1.12} // les toiles les plus sombres, un peu relevées : elles se lisent de l'autre bout de la pièce
const toile29=(M,nom,w,h,z=-.012)=>{const X=w/2,Y=h/2;if(!M.genreDe){M.box(0,0,z,w,h,.01,0x5a4632);return}M.color(0xffffff);M.r=M.g=M.b=clarte9[nom]||1;M.ornement=nom==='toi'?1:0;facette9(M,[[X,-Y,z],[-X,-Y,z],[-X,Y,z],[X,Y,z]],[0,0,-1],[uvToile9(nom,0,0),uvToile9(nom,1,0),uvToile9(nom,1,1),uvToile9(nom,0,1)],g9.peinture);M.ornement=0}
function tableau9(M,nom,w,h,style='or',{coins=true,cordon=.24,penche=.045,c=0xa83a34,plaque=null}={}){ // une toile penchée vers la pièce, comme on les accroche
 const e=large9(style),X=w/2,Y=h/2;M.at(0,0,-(Y+e)*sin(penche)-.002,0,()=>{toile29(M,nom,w,h);moulure9(M,X,Y,style);M.box(0,0,-.006,w+.04,h+.04,.008,0x5a4030,g9.bois,{skip:'f'})
  if(coins){const k=min(1.35,max(.8,w)),o=style==='argent'?0xe2e9f2:0xffc850;for(const sx of [-1,1])for(const sy of [-1,1])acanthe9(M,sx*(X+e*.62),sy*(Y+e*.62),-.070,-sx*(sy>0?PI/4:3*PI/4),k,o);if(w>.8)for(const s of [-1,1])acanthe9(M,0,s*(Y+e*.70),-.074,s>0?0:PI,k*.85,o)}
  if(plaque)M.box(0,-Y-e*.52,-.074,.20,.036,.010,0xf0b444,g9.metal)},{rx:-penche})
 if(cordon)cordon19(M,X+e,Y+e*.8,cordon,c,-(Y+e)*2*sin(penche)-.02)}
// ---- Les étoffes tendues --------------------------------------------------------------------------------
// Une nappe de drap avec ses plis : ils naissent aux attaches et s'ouvrent vers le bas. uv(a,b) donne la matière en chaque point, a et b de 0 à 1.
function drape9(M,w,h,{uv,layer=g9.etoffe,c=0xffffff,nu=20,nv=8,z=-.05,plis=5,ampli=.020,bas=()=>0,k=()=>1,dos=true,phase=.7}={}){
 M.color(c);const f=M.n,X=w/2,Z=(a,b)=>z-ampli*(.30+.70*(1-b))*(sin(a*plis*tau+phase)+.45*sin(a*plis*.53*tau+2.1+(1-b)*1.3)),Y=(a,b)=>(b-.5)*h-(1-b)*bas(a),e=.004
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const a=i/nu,b=j/nv,dx=(Z(a+e,b)-Z(a-e,b))/(2*e*w),dy=(Z(a,min(1,b+e))-Z(a,max(0,b-e)))/((min(1,b+e)-max(0,b-e))*h);const [u,v]=uv?uv(a,b):[(a-.5)*w,(b-.5)*h];M.vert(X-a*w,Y(a,b),Z(a,b),-dx,-dy,-1,u,v,layer,0,0,k(a,b)*(1-.16*clamp((Z(a,b)-z)/ampli)))}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=f+j*(nu+1)+i,b=a+nu+1;M.tri(a,a+1,b+1);M.tri(a,b+1,b)}
 return {Z,Y}}
const frange9=(M,w,y,z,c,h=.07,n=0)=>{n=n||Math.round(w/.030);for(let i=0;i<n;i++){const x=-w/2+w*(i+.5)/n;M.box(x,y-h/2-.004*(i%2),typeof z==='function'?z(.5-x/w):z,w/n*.66,h,.010,i%2?c:mixColor(c,0x3a2010,.18),g9.etoffe,{skip:'bt',soft:.3})}M.box(0,y+.004,(typeof z==='function'?z(.5):z)-.004,w+.01,.022,.022,mixColor(c,0xffffff,.12),g9.etoffe)}
const gland9=(M,x,y,z,c,s=1)=>{M.ball(x,y,z,.016*s,.018*s,.016*s,c,g9.etoffe,7);M.lathe(x,y,z,[[.021*s,-.075*s],[.017*s,-.03*s],[.010*s,-.010*s],[.013*s,0]],c,g9.etoffe,8);M.lathe(x,y-.022*s,z,[[.0145*s,-.005*s],[.019*s,0],[.0145*s,.005*s]],0xffc650,g9.metal,8)}
// La tringle : bois tourné ou fer, deux pommeaux, deux consoles scellées au mur.
function tringle9(M,y,L,{c=0x5a3626,l='bois',p=0xf5b440,z=-.055,r=.017,pattes=true}={}){M.cyl(0,y,z,r,r,L,c,g9[l],9,{rz:PI/2});for(const s of [-1,1]){M.at(s*L/2,y,z,0,()=>M.lathe(0,0,0,[[.012,0],[.026,.008],[.018,.016],[.034,.040],[.030,.060],[.010,.076],[0,.092]],p,g9.metal,10),{rz:-s*PI/2});if(pattes){const x=s*(L/2-.06);M.box(x,y-.012,-.006,.034,.095,.012,teintes19.fer,g9.metal);M.strand(courbe29([[x,y-.040,-.010],[x,y-.044,z*.7],[x,y-.022,z-.012],[x,y+.006,z-.018]],2),()=>.0068,teintes19.fer,g9.metal,6);for(const q of [-1,1])M.ball(x,y-.012+q*.032,-.013,.006,.006,.004,0x7a7682,g9.metal,6)}}}
function tapisserie9(M,nom,w,h,{bord=0x1f3f7c,fil=0xe6b65a,frange=0xd9a441,b=.13}={}){ // haute lisse : la scène, sa bordure tissée, les plis, la frange
 const W=w+2*b,H=h+2*b,y=H/2+.055;tringle9(M,y,W+.12);const nu=22,uv=(a,q)=>[(a-.5)*W,(q-.5)*H]
 const S=drape9(M,W,H,{uv,c:bord,nu,nv:9,plis:4,ampli:.017,z:-.050})
 // Les bords : quatre bandes brodées, posées sur les mêmes plis.
 const pose=(a0,a1,b0,b1,layer,c,o,nx,ny,uv2,dz)=>{M.color(c);M.ornement=o;const f=M.n,lon=(a1-a0)*W>(b1-b0)*H,Hb=(lon?(b1-b0)*H:(a1-a0)*W)/2;if(o)M.mesure(((lon?(a1-a0)*W:(b1-b0)*H))/2,Hb);for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx,v=j/ny,a=mix(a0,a1,u),q=mix(b0,b1,v),e=.004,dx=(S.Z(a+e,q)-S.Z(a-e,q))/(2*e*W);const [U,V9]=uv2?uv2(u,v):lon?[(u-.5)*(a1-a0)*W,(v-.5)*2*Hb]:[(v-.5)*(b1-b0)*H,(u-.5)*2*Hb];M.vert(W/2-a*W,(q-.5)*H,S.Z(a,q)-dz,-dx,0,-1,U,V9,layer,0,0,1-.14*clamp((S.Z(a,q)+.050)/.017))}M.demi=0;M.ornement=0;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=f+j*(nx+1)+i,c9=a+nx+1;M.tri(a,a+1,c9+1);M.tri(a,c9+1,c9)}}
 const u0=b/W,v0=b/H,m=.022;pose(u0,1-u0,v0,1-v0,g9.tissage,0xffffff,0,20,8,(u,v)=>uvToile9(nom,u,v),.003)
 const q=m/W,r=m/H;pose(q,1-q,r,v0-r*.6,g9.etoffe,fil,6,20,1,null,.003);pose(q,1-q,1-v0+r*.6,1-r,g9.etoffe,fil,6,20,1,null,.003);pose(q,u0-q*.6,v0,1-v0,g9.etoffe,fil,6,2,8,null,.003);pose(1-u0+q*.6,1-q,v0,1-v0,g9.etoffe,fil,6,2,8,null,.003)
 for(let i=0;i<8;i++){const x=(i-3.5)*W/8.4;M.box(x,y-.010,-.055,.058,.085,.044,i%2?bord:fil,g9.etoffe,{soft:.3})}frange9(M,W-.02,-H/2,a=>S.Z(a,0)-.002,frange,.075)}
// Broderie aux couleurs du joueur : le même métier que les capes (capes.js), tissé une fois par tenue. Case 0 : la bannière, case 1 : la grande tenture.
const broderie9={cle:'',texture:null,portrait:'',besoin:new Set()}
const uvBrod9=(k,a,b)=>[(k+.004+.992*a)/2,.5+.5*mix(.062,.998,b)]
function banniere9(M,w,h,k=0){const o=livery(),y=h/2+.045;tringle9(M,y,w+.22,{c:teintes19.fer,l:'metal',r:.013});if(!M.genreDe||R.software){M.box(0,0,-.05,w,h,.01,o.main,9);emblem(M,0,.05,-.06,w*.55,o);return}
 broderie9.besoin.add(k);const S=drape9(M,w,h,{uv:(a,b)=>uvBrod9(k,a,b),layer:g9.broderie,plis:k?4:2.5,ampli:k?.018:.022,nu:k?24:18,nv:10,z:-.052});const n=k?9:5;for(let i=0;i<n;i++){const x=(i-(n-1)/2)*(w-.06)/(n-1);M.box(x,y-.012,-.052,.05,.075,.036,i%2?o.hem:o.main,g9.etoffe,{soft:.3})}frange9(M,w-.01,-h/2,a=>S.Z(a,0)-.002,o.hem,.06)
 for(const s of [-1,1]){M.strand(courbe29([[s*(w/2+.085),y-.004,-.055],[s*(w/2+.10),y-.12,-.060],[s*(w/2+.088),y-.24,-.055]],2),()=>.006,o.hem,g9.etoffe,5);gland9(M,s*(w/2+.088),y-.26,-.055,o.hem,1.15)}}
// ---- Charger, tisser, peindre --------------------------------------------------------------------------
let tableaux29=null
function peintures9(){ // l'image des toiles : demandée au premier pas dans la maison
 if(tableaux29||!layered||typeof Image!=='function'||typeof document.createElement!=='function')return;tableaux29={}
 const i=new Image();i.onload=()=>{const t=new T.Texture(i);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=min(4,R.capabilities.getMaxAnisotropy());t.needsUpdate=true;tableaux29.t=t;for(const u of [interieur.u,vitrine9.u])if(u){u.uTableaux.value=t;u.uPretes.value.x=1}photos.forEach((c,k)=>{if(k.startsWith('meuble:'))photos.delete(k)});if(typeof sheet==='object'&&sheet?.tab==='amenager')renderSheet()};i.onerror=()=>{tableaux29=null};i.src='tableaux.webp?v=51'}
// Hors de la maison, la carte graphique n'a plus besoin de ces images : elle les rend, et les reprend au retour.
listeners.push(name=>{if(name!=='draw')return;const ici=!!roomNow&&(roomNow===rooms.logis||roomNow.annexe),L=[tableaux29?.t,broderie9.texture];for(const t of L)if(t){if(ici)t.userData={posee:true};else if(t.userData?.posee){t.userData.posee=false;t.dispose()}}})
const atelier19=()=>{if(broderie9.texture)return broderie9.texture;const t=new T.DataTexture(new Uint8Array(1024*1024*4).fill(90),1024,1024);t.format=T.RGBAFormat;t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.anisotropy=min(4,R.capabilities.getMaxAnisotropy());broderie9.texture=t;for(const u of [interieur.u,vitrine9.u])if(u)u.uAtelier.value=t;return t}
function* tisser19(k,q){ // la toile du métier sort la tête en haut ; la nôtre se lit du bas
 const S=512,o=new Uint8Array(S*S*4),avant=metier.larg,L=k?.5:.32;metier.larg=()=>L;const f=tisser(S,q,o);try{f.next()}finally{metier.larg=avant}yield;while(!f.next().done)yield
 const D=atelier19().image.data;for(let y=0;y<S;y++){const d=((1023-y)*1024+k*S)*4;D.set(o.subarray(y*S*4,y*S*4+S*4),d)}}
function* tisserTout9(){const c=wares.cape.items[purse.worn.cape],b=blasons[book.worn]||blasons.croix,q={main:c.main,second:c.second??c.main,hem:c.hem,motif:c.motif||'uni',bord:c.bord||bordures[purse.worn.cape],art:b.art,or:b.color};for(const k of [0,1])yield* tisser19(k,{...q,large:k?1:1.38}) // la bannière est étroite : l’emblème y garde ses proportions
 for(const u of [interieur.u,vitrine9.u])if(u)u.uPretes.value.y=1;atelier19().needsUpdate=true;revoir29('banniere','tenture_blason')}
// Une vignette tirée avant que sa toile soit peinte se retire à la même place : la boutique ouverte se met à jour toute seule.
const revoir29=(...ids)=>photos.forEach((c,cle)=>{const id=cle.startsWith('meuble:')?cle.slice(7):'';if(ids.includes(id.split('|')[0])&&!wishes.some(w=>w[2]===c))wishes.push(['meuble',id,c])})
// Appelée à chaque visite : si la cape ou l'emblème ont changé, les étoffes se retissent, quelques millisecondes par image.
function tissus9(){
 if(!layered||typeof document.createElement!=='function'||!broderie9.besoin.size)return;const cle=purse.worn.cape+book.worn
 if([0,1].some(k=>broderie9.besoin.has(k))&&broderie9.cle!==cle){broderie9.cle=cle;atelier19();if(typeof aisance==='object'&&aisance.etaler)aisance.etaler(tisserTout9(),'broderie');else for(const _ of tisserTout9());}
 if(broderie9.besoin.has('toi'))tonPortrait9()}
// Ton portrait : le chevalier que tu portes pose devant l'œil de la vitrine, puis il est peint à la brosse, touche par touche.
function tonPortrait9(){
 const cle=JSON.stringify(purse.worn)+book.worn;if(broderie9.portrait===cle||R.software)return;broderie9.portrait=cle;atelier19();broderie9.pose=3}
listeners.push(name=>{if(name!=='draw'||!broderie9.pose||--broderie9.pose)return
 const Z=min(innerWidth,innerHeight,512),pr=R.getPixelRatio(),px=Math.round(Z*pr),H=R.domElement.height,bg=world.background,near=world.fog.near,far=world.fog.far,ombres=R.shadowMap.autoUpdate,tv=town.visible,lv=land.visible,c=document.createElement('canvas');c.width=384;c.height=512
 stagePhoto('cape',purse.worn.cape);const p=mannequin;dress(p,myLook());p.root.traverse(m=>{m.castShadow=false});p.armed=false;p.calm=1;for(let i=0;i<14;i++)animate(p,1/30);p.cape.flush(true);p.accents.stars.visible=p.accents.swipe.visible=false;world.background=new T.Color(0x3a2a20);world.fog.near=60;world.fog.far=90;R.shadowMap.autoUpdate=false;town.visible=land.visible=false
 const L=new T.PerspectiveCamera(33,1,.05,20);L.position.set(-1.22,heaven+1.90,-3.12);L.lookAt(0,heaven+1.46,0);R.setViewport(0,0,Z,Z);R.setScissor(0,0,Z,Z);R.setScissorTest(true);R.render(world,L);const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(R.domElement,px*.125,H-px,px*.75,px,0,0,384,512)
 p.root.visible=false;booth?.clear();R.setScissorTest(false);R.setViewport(0,0,innerWidth,innerHeight);world.background=bg;world.fog.near=near;world.fog.far=far;R.shadowMap.autoUpdate=ombres;town.visible=tv;land.visible=lv
 const suite=brosser9(c);if(typeof aisance==='object'&&aisance.etaler)aisance.etaler(suite,'portrait');else for(const _ of suite);})
function* brosser9(c){ // du large au fin ; chaque touche suit la forme
 const W=384,H=512,g=c.getContext('2d',{willReadFrequently:true}),r=dice(41),S=g.getImageData(0,0,W,H).data,f0=[S[0],S[1],S[2]],o=document.createElement('canvas');o.width=W;o.height=H;const q=o.getContext('2d',{willReadFrequently:true})
 // Le fond uni devient un fond d'atelier, clair derrière l'épaule.
 for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i+=4)if(abs(S[i]-f0[0])+abs(S[i+1]-f0[1])+abs(S[i+2]-f0[2])<20){const d=hypot((x/W-.62)*1.5,(y/H-.34)*1.2),k=clamp(1.35-1.35*d+.10*sin(x*.031+sin(y*.023)*2),.14,1.5);S[i]=148*k;S[i+1]=104*k;S[i+2]=66*k}
 g.putImageData(new ImageData(S,W,H),0,0);yield;q.drawImage(c,0,0,24,32);q.drawImage(o,0,0,24,32,0,0,W,H)
 const lum=(x,y)=>{const i=(clamp(y|0,0,H-1)*W+clamp(x|0,0,W-1))*4;return S[i]*.3+S[i+1]*.59+S[i+2]*.11};q.lineCap='round'
 for(const [R9,n] of [[17,700],[9,2100],[5,5200],[2.7,9000]]){for(let k=0;k<n;k++){const x=r(W),y=r(H),e=R9*.8,gx=lum(x+e,y)-lum(x-e,y),gy=lum(x,y+e)-lum(x,y-e),m=hypot(gx,gy);if(R9<6&&m<(R9<3?20:9))continue;const a=m<5?r(6.3):atan2(gx,-gy)+r(-.2,.2),l=R9*r(1.1,2.4),i=((y|0)*W+(x|0))*4,v=r(.90,1.10);for(const [d,b] of [[-.5,1.05],[0,1],[.5,.93]]){q.strokeStyle=`rgb(${S[i]*v*b|0},${S[i+1]*v*b|0},${S[i+2]*v*b|0})`;q.lineWidth=R9*.72;const ox=-sin(a)*R9*d,oy=cos(a)*R9*d;q.beginPath();q.moveTo(x-cos(a)*l+ox,y-sin(a)*l+oy);q.quadraticCurveTo(x+ox+r(-2,2),y+oy+r(-2,2),x+cos(a)*l+ox,y+sin(a)*l+oy);q.stroke()}if(k%160===159)yield}}
 const v=q.createRadialGradient(W*.5,H*.44,W*.42,W*.5,H*.5,H*.66);v.addColorStop(0,'#2a160800');v.addColorStop(1,'#1a0d06b0');q.fillStyle=v;q.fillRect(0,0,W,H);yield
 const P=q.getImageData(0,0,W,H).data,D=atelier19().image.data;for(let y=0;y<H;y++)D.set(P.subarray(y*W*4,y*W*4+W*4),(H-1-y)*1024*4);yield
 for(const u of [interieur.u,vitrine9.u])if(u)u.uPretes.value.y=1;atelier19().needsUpdate=true;revoir29('portrait_toi')}
// ---- Les vignettes de la boutique : la même matière, sous une lampe à elles ----------------------------------
const vitrine9={u:null,m:null}
function matiereVitrine9(eye){
 if(!layered)return null;if(!vitrine9.m){const u={};for(const k in interieur.u){const v=interieur.u[k].value;u[k]={value:v?.isTexture?v:v?.clone?v.clone():Array.isArray(v)?v.map(q=>q.clone()):v}}u.uTemps=airs.uTime;vitrine9.u=u;vitrine9.m=matiereInterieure(u)}
 const u=vitrine9.u;for(const k of ['uTableaux','uAtelier'])u[k].value=interieur.u[k].value;u.uPretes.value.copy(interieur.u.uPretes.value);u.uPretes.value.z=0;u.uVoile.value=ciel.commun.uVoile.value;u.uVille.value.identity();u.uCoins.value.set(-99,-99,99,99);u.uOeilV.value.set(eye[0],heaven+eye[1],eye[2]);u.uFeu.value.set(1.6,heaven+.2,-2.2,.40);u.uFeuN.value.set(0,1);u.uAmb.value.set(.74,.70,.64);u.uMurA.value.setHex(0xf4e2c0);u.uSolA.value.setHex(0xb28555)
 u.uFenA.value[0].set(-1.7,heaven+1.6,-2.0,.6);u.uFenB.value[0].set(.7,.7,.8,1);u.uCielC.value.setRGB(.62,.84,1);u.uRai.value.set(.3,-.6,.7).normalize();for(const i of [1,2])u.uFenB.value[i].set(0,0,1,0);return vitrine9.m}
//@@ curiosites.js
'use strict'
// Curiosités : tout ce qui s'accroche aux murs de la maison, repris un par un, et une quarantaine de pièces nouvelles pour les murs et les plafonds.
// Repère : centré sur son clou, dos au mur en z=0, face vers -z. Un suspendu part de son crochet, en y=0, et descend.
const chene9=0x7a4a2c,chenefonce9=0x5a3626,cheneclair9=0xa9713f,noyer9=0x6d4630,or29=0xffc650,fer29=teintes19.fer
const vis9=(M,x,y,z=-.004,r=.012)=>M.ball(x,y,z,r,r,r*.7,0x7a7682,g9.metal,6)
const console19=(M,x,y,d,c=chenefonce9,h=.17)=>{M.box(x,y-h/2,-.014,.046,h,.028,c,3);M.strand(courbe29([[x,y-.012,-d+.02],[x,y-.045,-d+.03],[x,y-.075,-d*.62],[x,y-h*.72,-.045],[x,y-h+.012,-.020]]),u=>.017-.004*u,c,g9.bois,7,{flat:.9});M.ball(x,y-.030,-d+.030,.022,.022,.022,c,g9.bois,8);M.ball(x,y-h+.010,-.028,.018,.018,.018,c,g9.bois,7)}
const ais9=(M,w,y,d,c=chene9)=>{M.box(0,y,-d/2,w,.030,d,c,3);M.box(0,y-.020,-d+.012,w-.02,.016,.020,mixColor(c,0,.22),3);if(M.genreDe){M.color(mixColor(c,0xffffff,.08));M.ornement=orn9.oves;M.mesure(w/2,.011);facette9(M,[[w/2,y-.011,-d-.004],[-w/2,y-.011,-d-.004],[-w/2,y+.011,-d-.004],[w/2,y+.011,-d-.004]],[0,0,-1],[[-w/2,-.011],[w/2,-.011],[w/2,.011],[-w/2,.011]],g9.bois);M.demi=0;M.ornement=0}}
const livre19=(M,x,y,z,e,h,d,c,rz=0)=>M.at(x,y,z,0,()=>{M.box(0,h/2,0,e,h,d,c,g9.cuir,{soft:.22});M.box(0,h/2,.006,e*.72,h*.94,d,0xf0e4c4,g9.mat,{skip:'f'});for(const q of [.20,.80])M.box(0,h*q,-d/2-.002,e*1.04,.007,.006,or29,g9.metal,{skip:'b'});M.box(0,h*.50,-d/2-.0015,e*.66,h*.13,.003,mixColor(c,0,.45),g9.cuir,{skip:'b'})},{rz})
const reliures9=[0x7a2420,0x1f3f6c,0x2f5a40,0x8a5a24,0x4a2c58,0x5a3a26,0x9a3a2c,0x28506f]
const rangLivres9=(M,x0,x1,y,z,r)=>{let x=x0,i=0;while(x<x1-.03){const e=r(.028,.052),h=r(.18,.27),p=r()<.10;if(x+e>x1)break;livre19(M,x+e/2,y,z,e*.96,h,.15,reliures9[floor(r(8))],p?.10:0);x+=e+(p?.022:.001);i++}return x}
// Une chandelle allumée : la cire s'éclaire vers le haut, la flamme va du bleu à l'or.
const flamme29=(M,x,y,z,s=1)=>{if(!M.genreDe){M.ball(x,y+.030*s,z,.0125*s,.034*s,.0125*s,0xffa94a,0,7,{glow:-1.9});return}const A=[[0,0,.10,.14,.50],[.0085,.007,.60,.26,.22],[.0128,.019,1,.46,.10],[.0108,.034,1,.70,.26],[.0055,.052,1,.58,.17],[0,.068,1,.32,.07]],n=7,f=M.n;for(const [r,h,R9,G,B] of A){M.r=R9;M.g=G;M.b=B;for(let i=0;i<=n;i++){const a=i*tau/n;M.vert(x+sin(a)*r*s,y+h*s,z+cos(a)*r*s,sin(a),.2,cos(a),0,0,0,0,-1)}}for(let j=0;j<5;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,b=a+n+1;if(j)M.tri(a,a+1,b);if(j<4)M.tri(a+1,b+1,b)}}
const bougie9=(M,x,y,z,h=.13,r=.017,feu=true)=>{if(!M.genreDe||!feu)M.cyl(x,y+h/2,z,r,r*.96,h,0xf8ecd0,g9.corne,9);else{const n=9,f=M.n,A=[[r,0,.40,.31,.21],[r*.98,h*.45,.55,.42,.27],[r*.97,h*.80,.86,.61,.34],[r*.96,h,1,.72,.36],[r*.45,h-.004,1,.60,.22]];for(const [q,k,R9,G,B] of A)for(let i=0;i<=n;i++){const a=i*tau/n,e=.80+.20*max(0,-cos(a-.5));M.r=R9*e;M.g=G*e;M.b=B*e;M.vert(x+sin(a)*q,y+k,z+cos(a)*q,sin(a),q<r*.5?2:.05,cos(a),0,0,0,0,-1)}for(let j=0;j<4;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,b=a+n+1;M.tri(a,a+1,b);M.tri(a+1,b+1,b)}}
 M.ball(x+r*.6,y+h*.80,z-r*.7,r*.30,h*.13,r*.30,0xf8ecd0,g9.corne,5);M.cyl(x,y+h+.004,z,.0016,.0016,.012,0x2a1a14,g9.mat,4);if(feu)flamme29(M,x,y+h+.004,z)}
const bobeche9=(M,x,y,z,c=0xf0b445,r=.036)=>{M.lathe(x,y,z,[[.008,-.014],[r*.6,-.006],[r,.006],[r*.94,.010],[r*.4,.003],[.018,.022],[.015,.022]],c,g9.metal,11)}
const chaine9b=(M,x,y0,y1,z,c=fer29,r=.013)=>{const n=max(1,Math.round((y1-y0)/(r*2.7)));if(n>26){M.cyl(x,(y0+y1)/2,z,r*.34,r*.34,y1-y0,c,g9.metal,5);return}for(let i=0;i<n;i++){const y=y0+(y1-y0)*(i+.5)/n,f=i%2;M.at(x,y,z,f?PI/2:0,()=>M.lathe(0,0,0,[[r*.62,0],[r*.86,-r*.22],[r*1.08,0],[r*.86,r*.22],[r*.62,0]],c,g9.metal,7,{rx:PI/2,sz:1}),{s:1})}}
const foliole9=(M,x,y,z,a,l,w,c,pli=.3)=>{const s=sin(a),k=cos(a);M.color(c);for(const q of [-1,1]){const P=[[x,y,z],[x+s*l*.45+k*q*w,y+k*l*.45-s*q*w,z-pli*w],[x+s*l,y+k*l,z-pli*w*.6]],n=M.n;P.forEach((p,i)=>M.vert(p[0],p[1],p[2],q*k*.35,-q*s*.35,-1,i*.05,i===1?q*w:0,g9.feuille,0,0,i?1:.8));q>0?M.tri(n,n+2,n+1):M.tri(n,n+1,n+2);const m=M.n;P.forEach((p,i)=>M.vert(p[0],p[1],p[2]+.0006,-q*k*.35,q*s*.35,1,i*.05,i===1?q*w:0,g9.feuille,0,0,.7));q>0?M.tri(m,m+1,m+2):M.tri(m,m+2,m+1)}}
const fleur9=(M,x,y,z,r,c,coeur=0xffd35a,n=5)=>{M.color(c);for(let i=0;i<n;i++){const a=i*tau/n+x*9,P=[[0,0,0],[sin(a-.62)*r*.80,cos(a-.62)*r*.80,-r*.16],[sin(a)*r*1.12,cos(a)*r*1.12,-r*.34],[sin(a+.62)*r*.80,cos(a+.62)*r*.80,-r*.16]];for(const f of [1,-1]){const m=M.n;P.forEach(([u,v,w],j)=>M.vert(x+u,y+v,z+w+(f<0?.0012:0),f*sin(a)*.4,f*cos(a)*.4,-f,u,v,g9.velours,0,0,j?j===2?1.12:.96:.62));if(f>0){M.tri(m,m+2,m+1);M.tri(m,m+3,m+2)}else{M.tri(m,m+1,m+2);M.tri(m,m+2,m+3)}}}M.ball(x,y,z-r*.12,r*.27,r*.27,r*.20,coeur,g9.mat,5)}
// Un écu de bois laqué, bombé, cerclé et clouté : champ, partition, emblème en relief. Parti de deux couleurs seulement si l'emblème se lit sur les deux ; croix : deux bandes d'or qui suivent le bombé.
const ecart9=(a,b)=>[16,8,0].reduce((n,k)=>n+abs((a>>k&255)-(b>>k&255)),0)
function ecuMural9(M,s,o,{mi=true,clous=true,croix=false}={}){const D12=!R.software&&!croix&&o.art.art.dessin,champ12=D12&&D12.champ.p!=='sans';mi&&=!champ12&&ecart9(o.art.color,o.main)>170&&ecart9(o.art.color,o.two)>170
 const L=v=>.5*(v<.42?1:sqrt(max(0,1-((v-.42)/.58)**2))**.86),nu=10,nv=13,H9=1.18,serre=u=>1-(1-u)**1.7,Z=(x,v)=>-.030-.085*(1-(x*2)**2*.92)*(1-.35*v);M.at(0,0,0,0,()=>{
  M.ornement=8;for(const [cote,c] of mi?[[-1,o.main],[1,o.two]]:[[0,champ12?D12.fils[D12.champ.bord??D12.champ.c[0]]:o.main]]){M.color(c);const f=M.n,a0=cote<0?-1:cote>0?0:-1,a1=cote<0?0:1;for(let j=0;j<=nv;j++)for(let i=0;i<=nu/2*(cote?1:2);i++){const v=serre(j/nv),u=mix(a0,a1,i/(nu/2*(cote?1:2))),x=u*L(v)*.975,e=.01;M.vert(-x,H9/2-v*H9*.985,Z(x,v),-(Z(x+e,v)-Z(x-e,v))/(2*e)*-1,-(Z(x,v-e)-Z(x,v+e))/(2*e*H9),-1,x,v*H9,g9.email)}const w=nu/2*(cote?1:2);for(let j=0;j<nv;j++)for(let i=0;i<w;i++){const a=f+j*(w+1)+i,b=a+w+1;M.tri(a,b+1,a+1);M.tri(a,b,b+1)}}
  M.ornement=0;const B=[];for(let i=0;i<=26;i++){const v=serre(i/26);B.push([L(v),H9/2-v*H9,Z(L(v),v)-.006])}const tour=[...B.map(([x,y,z])=>[x,y,z]),...B.slice(0,-1).reverse().map(([x,y,z])=>[-x,y,z])];for(let i=1;i<10;i++){const x=-.5+i/10;tour.push([x,H9/2,Z(x,0)-.006])}tour.push(tour[0]);M.strand(tour,()=>.026,0xf0b445,g9.metal,7,{flat:.9})
  if(clous)for(let i=2;i<26;i+=4)for(const q of [-1,1]){const [x,y,z]=B[i];M.ball(q*(x-.052),y,z-.012,.014,.014,.010,0xffd77a,g9.metal,6)}
  if(croix){const bande=(P,r)=>{M.strand(P,()=>r,0xf0b445,g9.metal,8,{flat:.42})};bande([...Array(13)].map((_,i)=>{const v=.015+.97*i/12;return [0,H9/2-v*H9,Z(0,v)-.004]}),.044);bande([...Array(13)].map((_,i)=>{const x=(-.97+1.94*i/12)*L(.36);return [x,H9/2-.36*H9,Z(x,.36)-.004]}),.044);M.lathe(0,H9/2-.36*H9,Z(0,.36)-.016,[[.092,0],[.080,.018],[.050,.034],[0,.040]],0xffd77a,g9.metal,14,{rx:-PI/2})}
  else if(D12){const e=.31,y0=.09,bord=[];for(let i=1;i<=26;i++){const v=serre(i/26);bord.push([L(v)*.96,H9/2-v*H9*.975])}const tour=[...bord,...bord.slice(0,-1).reverse().map(([x,y])=>[-x,y])];armorial12.tailler(M,o.art.art,(u,v,h)=>{const x=-u*e,y=y0-v*e;return [x,y,Z(x,clamp((H9/2-y)/H9))-.004-h]},{finesse:84,hauts:[.006,.014,.012,.026],champ:champ12?tour.flatMap(([x,y])=>[-x/e,(y0-y)/e]):null,ample:2.24,pas:.42,couche:c=>c===null?g9.mat:brodeur12.metaux.has(c)?g9.metal:g9.email})} // le dessin du joueur, taillé dans le bois et laqué
  else{M.ornement=8;embleme9(M,0,.10,-.124,.52,o,g9.email,true);M.ornement=0}},{s})}
const embleme9=(M,x,y,z,s,o,l=g9.metal,cerne=false)=>{if(!R.software&&armorial12.tailler(M,o.art.art,(u,v,h)=>[x-u*s*.5,y-v*s*.5,z-h*(s<.2?.5:1)],{finesse:s>.3?72:44,couche:c=>c===null?g9.mat:brodeur12.metaux.has(c)?g9.metal:l===g9.etoffe?g9.etoffe:g9.email}))return;const A=o.art.art,n=A.length,q=s/n,c=mixColor(o.art.color,0xffc650,.35);for(let j=0;j<n;j++)for(let i=0;i<n;){if(A[j][i]!=='#'){i++;continue}let k=i;while(A[j][k]==='#')k++;const X=x-((i+k-1)/2-(n-1)/2)*q,Y=y-(j-(n-1)/2)*q;if(cerne)M.box(X,Y,z+.004,(k-i)*q+.026,q+.026,.016,0x2a1812,g9.mat,{skip:'b'});M.box(X,Y,z,(k-i)*q+.002,q+.002,.020,c,l,{skip:'b',soft:.12});i=k}}
// Une vraie arme de la forge, couchée contre le mur, la lame vers le bas ; a : l'angle.
const arme9=(M,type,x,y,z,a,s,o={})=>M.at(x,y,z,0,()=>M.at(0,0,0,0,()=>exposer9(M,type,{fin:.34,...o}),{rx:-PI/2}),{rz:a,s})
const corde29=(M,pts,r=.008,c=0xc9a56b)=>{M.ornement=0;M.strand(pts,()=>r,c,g9.etoffe,6)}
const plaqueEcu9=(M,w,h,c=chene9,fond=0x6a1c22)=>{const P=[[-.5,.40],[-.34,.5],[0,.44],[.34,.5],[.5,.40],[.47,.05],[.36,-.26],[0,-.5],[-.36,-.26],[-.47,.05]].map(([x,y])=>[x*w,y*h]),n=P.length;const f=(k,z,c2,l)=>{M.color(c2);M.mesure(h/2,w/2);facette9(M,P.map(([x,y])=>[x*k,y*k,z]),[0,0,-1],P.map(([x,y])=>[y*k,x*k]),l);M.demi=0};for(let i=0;i<n;i++){const [a,b]=P[i],[c1,d]=P[(i+1)%n];M.color(mixColor(c,0,.18));facette9(M,[[a,b,0],[c1,d,0],[c1*.95,d*.95,-.036],[a*.95,b*.95,-.036]],[(a+c1)/w,(b+d)/h,-.6],[[0,0],[.1,0],[.1,.04],[0,.04]],g9.bois)}f(.95,-.036,c,g9.bois);f(.80,-.040,fond,g9.velours);M.strand([...P,P[0]].map(([x,y])=>[x*.82,y*.82,-.040]),()=>.0075,or29,g9.metal,5)}
const accroches9={ // nom, prix, genre, forme, réglages
 // ---- Repris de la V9, même nom, même place ----
 rayons:['Étagères de cuisine',35,'mur',M=>{for(const [y,g] of [[.24,1],[-.26,0]]){ais9(M,1.30,y,.25);for(const s of [-1,1])console19(M,s*.50,y-.028,.21)
   if(g){[[-.50,0x3f6f9a,1],[-.31,0xe8dcc0,.82],[-.14,0x3f6f9a,.70]].forEach(([x,c,s])=>{M.lathe(x,y+.015,-.13,[[.045*s,0],[.075*s,.06*s],[.066*s,.13*s],[.040*s,.155*s],[.046*s,.165*s]],c,g9.email,14);M.lathe(x,y+.015+.165*s,-.13,[[.048*s,0],[.040*s,.016],[.012,.024],[.014,.034],[0,.040]],0xc98a4a,g9.bois,12)});M.lathe(.14,y+.015,-.13,[[.05,0],[.034,.012],[.058,.05],[.066,.11],[.056,.105],[.03,.02]],0xf0b445,g9.metal,14);M.cyl(.17,y+.125,-.13,.010,.013,.16,0xd9a441,g9.metal,7,{rz:-.42});for(let i=0;i<4;i++)M.lathe(.42,y+.015+i*.024,-.13,[[.03,0],[.085-.004*i,.030],[.080-.004*i,.030]],i%2?0xe8dcc0:0xb9603c,g9.email,14)}
   else{M.ball(-.42,y+.065,-.13,.095,.062,.066,0xc98a44,g9.mat,11);for(let i=0;i<3;i++)M.box(-.48+i*.06,y+.122,-.13,.014,.010,.07,0xf0c886,g9.mat);M.lathe(-.10,y+.015,-.13,[[.028,0],[.115,.028],[.125,.055],[.115,.052]],0xb98350,g9.bois,14);[[0xc83a34,-.13],[0xe0a83a,-.06],[0x7fae3a,-.10],[0xd8563a,-.09]].forEach(([c,x],i)=>M.ball(x,y+(i===3?.115:.075),-.13+(i===2?.045:i===3?0:-.02),.036,.034,.036,c,g9.email,9));M.lathe(.30,y+.015,-.13,[[.06,0],[.075,.09],[.045,.17],[.050,.20],[.040,.20]],0x8a4a2c,g9.email,13);ring3(M,.375,y+.115,-.13,.040,.009,0x8a4a2c,g9.email,9,{rx:PI/2});M.lathe(.50,y+.015,-.13,[[.04,0],[.046,.11],[.038,.11]],0xb98350,g9.bois,10)}}
  M.cyl(0,-.300,-.055,.008,.008,1.02,fer29,g9.metal,6,{rz:PI/2});for(const [x,k] of [[-.28,0],[-.10,1],[.10,0],[.28,2]]){M.strand(courbe29([[x,-.296,-.055],[x,-.325,-.060],[x,-.335,-.052]]),()=>.004,fer29,g9.metal,4);if(k===0){M.box(x,-.42,-.052,.014,.17,.005,0xd07a42,g9.metal);M.ball(x,-.525,-.056,.038,.030,.020,0xd07a42,g9.metal,9)}else if(k===1){M.box(x,-.41,-.052,.012,.15,.005,0xa9b8cc,g9.metal);for(const q of [-1,0,1])M.box(x+q*.011,-.505,-.052,.005,.060,.004,0xa9b8cc,g9.metal)}else{M.box(x,-.40,-.052,.016,.13,.005,0xd07a42,g9.metal);M.lathe(x,-.52,-.056,[[.045,-.012],[.060,.030],[.054,.030]],0xd07a42,g9.metal,12)}}},{y:1.78}],
 livres:['Bibliothèque murale',58,'mur',M=>{const r=dice(19),W=1.24;M.box(0,.02,-.008,W,.74,.016,chenefonce9,11);for(const s of [-1,1]){M.box(s*W/2,.02,-.10,.034,.80,.20,chene9,3);M.ball(s*W/2,.445,-.10,.026,.026,.026,or29,g9.metal,8)}for(const y of [-.36,.02])ais9(M,W-.03,y,.21);ais9(M,W+.10,.415,.23);for(const s of [-1,1])console19(M,s*.44,-.385,.18)
   let x=rangLivres9(M,-.58,.20,-.345,-.115,r);M.lathe(.38,-.345,-.115,[[.06,0],[.06,.012],[.012,.020],[.012,.030],[.044,.055],[.040,.10],[.008,.122],[.040,.145],[.044,.19],[.012,.215],[.06,.225],[.06,.238]],0xd9a441,g9.metal,12);M.lathe(.38,-.315,-.115,[[.036,.02],[.034,.05],[.005,.094]],0xe8c98a,g9.mat,10);x=rangLivres9(M,-.26,.58,.036,-.115,r);for(let i=0;i<3;i++)M.at(-.44,.050+i*.044,-.115,.2*i-.15,()=>{M.box(0,0,0,.24-.02*i,.040,.17,reliures9[(i*3+1)%8],g9.cuir);M.box(0,0,-.004,.225-.02*i,.030,.17,0xf0e4c4,g9.mat,{skip:'b'})});M.ball(-.44,.215,-.115,.050,.050,.050,0x2f6f94,g9.email,12);M.lathe(-.44,.162,-.115,[[.034,0],[.012,.010],[.018,.018]],or29,g9.metal,9)},{y:1.80}],
 panoplie:['Panoplie d’armes',90,'mur',M=>{const o=livery();plaqueEcu9(M,.80,.94,chenefonce9,0x22304e);for(const [q,z] of [[-1,-.066],[1,-.128]]){arme9(M,'sword',q*.355,.385,z,-q*.715,.76,{fin:.24});}
   M.cyl(0,.0,-.095,.115,.125,.12,chenefonce9,g9.bois,14,{rx:PI/2});for(const q of [-1,1])M.ball(q*.305,.385,-.042,.020,.020,.014,0xffd77a,g9.metal,9);M.at(0,-.045,-.142,0,()=>ecuMural9(M,.55,{...o,main:0xa8262a},{mi:false,croix:true}))},{y:1.86}],
 tapisserie:['Tapisserie du Premier-Duel',80,'mur',M=>tapisserie9(M,'duel',1.28,.948),{}],
 banniere:['Ta bannière',60,'mur',M=>banniere9(M,.76,1.19,0),{}],
 marine:['Tableau : le port, le soir',50,'mur',M=>tableau9(M,'port',1.02,.766,'or',{plaque:1}),{}],
 rival:['Portrait du Heaume Rouge',50,'mur',M=>tableau9(M,'rouge',.60,.80,'chene',{coins:false,plaque:1}),{}],
 bois:['Bois de cerf',70,'mur',M=>{plaqueEcu9(M,.42,.56);M.at(0,.02,-.06,0,()=>{const os=0xeadfc4;M.ball(0,.02,-.03,.072,.068,.066,os,g9.corne,13);M.ball(0,-.075,-.070,.040,.105,.044,os,g9.corne,11,{rx:-.28});M.ball(0,-.165,-.095,.026,.040,.028,os,g9.corne,9);for(const s of [-1,1]){M.ball(s*.043,-.018,-.076,.022,.025,.016,0x2a1c14,g9.mat,9);M.ball(s*.015,-.172,-.116,.009,.016,.008,0x2a1c14,g9.mat,6);M.lathe(s*.045,.075,-.028,[[.030,-.012],[.036,0],[.026,.014]],0x8a6a46,g9.corne,9,{rz:-s*.5})
    const P=[[s*.050,.085,-.03],[s*.13,.19,-.055],[s*.25,.29,-.085],[s*.34,.43,-.10],[s*.345,.60,-.075],[s*.29,.72,-.05]];M.strand(P,u=>.028-.020*u,0x8f6a45,g9.corne,8);for(const [i,x,y,z,l] of [[1,.09,.36,-.15,.017],[2,.17,.50,-.15,.016],[3,.44,.60,-.14,.015],[4,.44,.76,-.10,.012]]){const [a,b,c]=P[i];M.strand(courbe29([[a,b,c],[mix(a,s*x,.55),mix(b,y,.45),mix(c,z,.75)],[s*x,y,z]]),u=>l*(1-.86*u),0xa98358,g9.corne,6);M.ball(s*x,y,z,.004,.012,.004,0xf4ead2,g9.corne,5)}}})},{y:1.72}],
 // ---- Portraits et paysages ----
 portrait_toi:['Ton portrait en armure',140,'mur',M=>{broderie9.besoin.add('toi');tableau9(M,'toi',.69,.92,'or',{plaque:1})},{}],
 portrait_loup:['Portrait : le Loup',90,'mur',M=>tableau9(M,'loup',.62,.83,'noir',{plaque:1}),{}],
 portrait_acier:['Portrait : Sœur Acier',90,'mur',M=>tableau9(M,'acier',.62,.83,'argent',{plaque:1}),{}],
 portrait_corbeau:['Portrait : le Corbeau bleu',90,'mur',M=>tableau9(M,'corbeau',.62,.83,'chene',{coins:false,plaque:1}),{}],
 portrait_alizee:['Portrait : Dame Alizée',90,'mur',M=>tableau9(M,'alizee',.62,.83,'or',{plaque:1}),{}],
 portrait_taureau:['Portrait : le Taureau d’Ambre',85,'mur',M=>tableau9(M,'taureau',.52,.767,'rustique',{coins:false}),{}],
 portrait_braisou:['Petit portrait de Braisou',65,'mur',M=>tableau9(M,'braisou',.40,.536,'fin',{coins:false,cordon:.17}),{}],
 toile_phare:['Tableau : le phare au matin',60,'mur',M=>tableau9(M,'phare',.90,.676,'chene',{coins:false,plaque:1}),{}],
 toile_place:['Tableau : la grand-place',60,'mur',M=>tableau9(M,'place',.90,.676,'or',{plaque:1}),{}],
 toile_nuit:['Tableau : la rue, la nuit',60,'mur',M=>tableau9(M,'nuit',.90,.676,'argent',{plaque:1}),{}],
 toile_tournoi:['Grand tableau du Tournoi',120,'mur',M=>tableau9(M,'tournoi',1.42,1.067,'or',{cordon:.20,plaque:1}),{}],
 carte_pays:['Carte du pays',70,'mur',M=>rouleau9(M,'carte',1.20,.838),{}],
 carte_mers:['Carte des mers',80,'mur',M=>rouleau9(M,'mers',1.20,.838),{}],
 tenture_blason:['Grande tenture à ton blason',130,'mur',M=>banniere9(M,1.44,1.44,1),{}],
 // ---- Miroirs, verre, lumière ----
 miroir:['Grand miroir doré',160,'mur',M=>{const X=.36,Y=.60;M.box(0,0,-.006,2*X+.06,2*Y+.06,.010,0x5a4030,g9.bois,{skip:'f'});if(M.genreDe){M.color(0xffffff);M.mesure(X,Y);facette9(M,[[X,-Y,-.012],[-X,-Y,-.012],[-X,Y,-.012],[X,Y,-.012]],[0,0,-1],[[-X,-Y],[X,-Y],[X,Y],[-X,Y]],g9.glace);M.demi=0}else M.box(0,0,-.012,2*X,2*Y,.01,0xbfd4e4,0);moulure9(M,X,Y,'or');const e=large9('or');for(const sx of [-1,1])for(const sy of [-1,1])acanthe9(M,sx*(X+e*.6),sy*(Y+e*.6),-.072,-sx*(sy>0?PI/4:3*PI/4),1.15);for(const s of [-1,1])for(const q of [-1,1])acanthe9(M,s*(X+e*.62),q*.26,-.072,-s*PI/2,.62)
   // Le fronton : une coquille entre deux volutes.
   M.at(0,Y+e+.02,-.03,0,()=>{for(let i=-3;i<=3;i++)M.ball(.030*i,.058+.034*cos(i*.42),-.014,.017,.055-.004*abs(i),.014,0xffc850,g9.metal,7,{rz:-i*.30});for(const s of [-1,1])M.strand(courbe29([[s*.06,.0,-.01],[s*.15,.034,-.02],[s*.235,.012,-.018],[s*.24,-.022,-.014],[s*.205,-.024,-.014],[s*.205,.0,-.016]]),u=>.019*(1-.5*u),0xf0b444,g9.metal,6);M.ball(0,.012,-.022,.030,.022,.018,0xffd77a,g9.metal,9)})},{y:1.74,miroir:[.36,.60,-.012]}],
 miroir_rond:['Miroir de sorcière',95,'mur',M=>{rondeur9(M,.20,'noir',30);if(M.genreDe){M.color(0xffffff);const f=M.n,n=24,m=5,R9=.205;M.mesure(.2,.2);for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const q=R9*j/m,h=tau*i/n,b=.055*(1-(j/m)**2);M.vert(sin(h)*q,cos(h)*q,-.012-b,sin(h)*q*2.7,cos(h)*q*2.7,-1,0,0,g9.metal)}M.demi=0;M.K.fill(1,f*3,M.n*3);for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,b=a+n+1;M.tri(a,b,b+1);M.tri(a,b+1,a+1)}}for(let i=0;i<20;i++){const h=i*tau/20,q=i%2?.415:.375;M.lathe(sin(h)*.300,cos(h)*.300,-.020,[[.014,0],[.010,(q-.300)*.55],[.0035,q-.300]],i%2?0xffc850:0xe0a03c,g9.metal,6,{rz:-h,sz:.6});if(i%2)M.ball(sin(h)*q,cos(h)*q,-.020,.013,.013,.011,0xffd77a,g9.metal,7)}cordon19(M,.12,.34,.20,0x3a5a8a,-.02)},{}],
 vitrail:['Vitrail du soleil',150,'mur',M=>{const R9=.40,pb=(P,r=.0075)=>M.strand(P,()=>r,0x2b2a30,g9.metal,5),verre=(P,c)=>{M.color(c);facette9(M,P.map(([x,y])=>[x,y,-.030]),[0,0,-1],P.map(([x,y])=>[x,y]),g9.verre)},pt=(r,h)=>[sin(h)*r,cos(h)*r],arc=(r,a,b,n)=>[...Array(n+1)].map((_,i)=>pt(r,mix(a,b,i/n)))
   for(let i=0;i<12;i++){const a=i*tau/12,b=a+tau/12,m=(a+b)/2;verre([pt(.115,a),pt(.115,b),pt(.285,m)],i%2?0xffb52a:0xff7a24);verre([pt(.115,b),pt(.285,m),pt(.285,m+tau/12)],[0x3f8fd8,0x2a6cc0][i%2]);verre([...arc(.285,m,m+tau/12,3),...arc(.385,m,m+tau/12,3).reverse()],[0xc8302c,0x2f9d68,0x8a4ab8][i%3]);pb([[...pt(.115,a),-.034],[...pt(.285,m),-.034]]);pb([[...pt(.115,b),-.034],[...pt(.285,m),-.034]]);pb([[...pt(.285,m),-.034],[...pt(.385,m),-.034]])}
   verre(arc(.115,0,tau,24).slice(0,-1),0xffd84a);for(const r of [.115,.285])pb([...arc(r,0,tau,26)].map(p=>[...p,-.034]),.0085);for(const s of [-1,1]){M.ball(s*.036,.022,-.036,.011,.015,.006,0x5a2c10,g9.mat,7)}pb([[-.045,-.026,-.036],[-.02,-.048,-.037],[.02,-.048,-.037],[.045,-.026,-.036]],.006);rondeur9(M,R9-.016,'fin',30);for(const s of [-1,1]){M.ball(s*.16,.62,-.012,.017,.017,.012,or29,g9.metal,8);chaine9b(M,s*.16,.385,.61,-.03,0x4a4652,.012)}},{}],
 lanterne_potence:['Lanterne à potence',35,'mur',M=>{M.box(0,.16,-.008,.075,.34,.016,fer29,g9.metal);for(const y of [.29,.03])vis9(M,0,y,-.018);M.strand(courbe29([[0,.27,-.012],[0,.30,-.10],[0,.29,-.22],[0,.25,-.30]]),()=>.011,fer29,g9.metal,6);M.strand(courbe29([[0,.06,-.012],[0,.13,-.05],[0,.21,-.13],[0,.275,-.17]]),()=>.008,fer29,g9.metal,6);M.strand(courbe29([[0,.25,-.30],[0,.285,-.335],[0,.31,-.315],[0,.295,-.295]]),()=>.008,fer29,g9.metal,5);M.at(0,-.02,-.30,0,()=>{M.cyl(0,.225,0,.005,.005,.10,fer29,g9.metal,5);M.lathe(0,0,0,[[.05,-.15],[.095,-.135],[.100,-.115]],fer29,g9.metal,6);M.lathe(0,0,0,[[.082,-.115],[.108,.075]],0xffcf86,g9.lueur,6,{glow:-.85});for(let i=0;i<6;i++){const h=tau*(i+.5)/6;M.strand([[sin(h)*.092,-.12,cos(h)*.092],[sin(h)*.119,.080,cos(h)*.119]],()=>.0065,fer29,g9.metal,4)}M.lathe(0,0,0,[[.135,.075],[.120,.095],[.045,.160],[.030,.180],[.036,.190],[0,.215]],fer29,g9.metal,6);M.ball(0,-.02,0,.020,.045,.020,0xfff0c0,0,7,{glow:-2.6})})},{y:2.05,lueur:[0,-.02,.95,0xffb060]}],
 torchere:['Torchère de fer',40,'mur',M=>{M.box(0,-.06,-.010,.11,.34,.020,fer29,g9.metal);M.box(0,-.06,-.020,.07,.28,.010,0x5a5662,g9.metal);for(const y of [.07,-.19])vis9(M,0,y,-.026,.014);for(const y of [.0,-.16])M.lathe(0,y,-.15,[[.034,-.012],[.044,0],[.034,.012]],fer29,g9.metal,11);for(const y of [.0,-.16])M.strand([[0,y,-.02],[0,y,-.12]],()=>.010,fer29,g9.metal,5);M.cyl(0,-.10,-.15,.018,.028,.42,0x6a4027,g9.bois,9);M.lathe(0,.10,-.15,[[.030,0],[.058,.05],[.078,.13],[.070,.13],[.034,.05]],fer29,g9.metal,10);for(let i=0;i<5;i++){const h=i*tau/5;M.strand(courbe29([[sin(h)*.060,.15,-.15+cos(h)*.060],[sin(h)*.082,.22,-.15+cos(h)*.082],[sin(h)*.072,.27,-.15+cos(h)*.072]]),()=>.0065,fer29,g9.metal,4)}M.ball(0,.20,-.15,.052,.045,.052,0x2a1a14,g9.mat,8)},{y:1.95,lueur:[0,.32,1.25,0xff8a3a],feu:[0,.215,-.15,.30]}],
 applique:['Applique aux trois chandelles',55,'mur',M=>{M.at(0,0,0,0,()=>{rondeur9(M,.085,'fin',22,1.25);M.ball(0,0,-.010,.088,.108,.020,0xf0b445,g9.metal,14);acanthe9(M,0,.175,-.03,0,1.1);acanthe9(M,0,-.175,-.03,PI,1.1)});for(const s of [-1,0,1]){const x=s*.20,z=s?-.17:-.24,y=s?.02:.08;M.strand(courbe29([[s*.02,-.03,-.03],[x*.5,-.12,z*.6],[x*.96,-.10,z],[x,y-.02,z]]),u=>.012-.004*u,0xe0a03c,g9.metal,7);if(s)M.ball(x*.62,-.125,z*.68,.018,.014,.018,0xffc850,g9.metal,7);bobeche9(M,x,y,z,0xf0b445,.042);bougie9(M,x,y+.018,z,.13)}},{y:1.95,lueur:[0,.17,1.0,0xffb060]}],
 // ---- Étagères garnies ----
 etagere_coupes:['Étagère aux coupes',130,'mur',M=>{ais9(M,1.10,-.16,.22,noyer9);for(const s of [-1,1])console19(M,s*.42,-.188,.19,noyer9);M.box(0,.13,-.010,1.02,.56,.020,noyer9,11);M.box(0,.43,-.022,1.12,.050,.044,noyer9,3);acanthe9(M,0,.46,-.045,0,1.25);const coupe=(x,s,c,anses=true)=>M.at(x,-.145,-.115,0,()=>{M.box(0,.018,0,.10,.036,.10,0x2a2024,g9.bois);M.lathe(0,.036,0,[[.044,0],[.040,.010],[.012,.030],[.010,.062],[.018,.070],[.012,.080],[.050,.110],[.062,.165],[.060,.200],[.064,.205],[.056,.205],[.050,.15]],c,g9.metal,16);if(anses)for(const q of [-1,1])M.strand(courbe29([[q*.054,.225,0],[q*.095,.235,0],[q*.098,.185,0],[q*.052,.155,0]]),()=>.006,c,g9.metal,5);M.lathe(0,.150,0,[[.054,-.004],[.058,0],[.054,.004]],0xa8302a,g9.email,14)},{s});coupe(0,1.45,0xffcf5a);coupe(-.27,1.12,0xdde4ee);coupe(.27,1.12,0xd07a42);coupe(-.45,.80,0xffcf5a,false);coupe(.45,.80,0xdde4ee,false);for(const [x,c] of [[-.36,0x1f4d9c],[.36,0xa8262a]]){M.lathe(x,.24,-.030,[[.050,-.008],[.056,0],[.050,.008]],or29,g9.metal,14,{rx:PI/2});M.cyl(x,.24,-.028,.048,.048,.008,c,g9.email,14,{rx:PI/2});for(const s of [-1,1])M.sheet([[x+s*.006,.20,-.024],[x+s*.036,.20,-.024],[x+s*.050,.075,-.028],[x+s*.028,.090,-.028],[x+s*.010,.075,-.028]],c,g9.etoffe)}},{y:1.72}],
 etagere_fioles:['Étagère d’apothicaire',75,'mur',M=>{const r=dice(47),W=.92;M.box(0,0,-.008,W,.70,.016,0x4f6a55,11);for(const s of [-1,1])M.box(s*W/2,0,-.085,.030,.74,.17,0x5f7f66,3);for(const y of [-.35,-.11,.13])M.box(0,y,-.085,W-.03,.022,.165,0x5f7f66,3);ais9(M,W+.08,.36,.20,0x5f7f66);const fiole=(x,y,s,c,k)=>{M.at(x,y,-.095,0,()=>{if(k===0)M.lathe(0,0,0,[[.026,0],[.034,.012],[.034,.075],[.012,.100],[.012,.120],[.016,.124]],c,g9.email,11);else if(k===1)M.lathe(0,0,0,[[.018,0],[.042,.032],[.040,.055],[.011,.085],[.011,.118],[.015,.122]],c,g9.email,12);else M.lathe(0,0,0,[[.034,0],[.036,.070],[.028,.082],[.030,.090]],c,g9.email,12);if(k<2)M.cyl(0,.128,0,.011,.012,.020,0xb98350,g9.bois,7);else M.lathe(0,.090,0,[[.034,0],[.030,.010],[.010,.014],[.008,.024],[0,.028]],0xe8dcc0,g9.email,10);M.box(0,.045,-.0345,.030,.024,.003,0xf3e2bd,g9.mat,{skip:'b'})},{s})};const C=[0x2f6a4a,0x7a2a3a,0x28508a,0xb06a24,0x5a3a7a,0xe8dcc0,0x3f6f9a];for(const y of [-.339,-.099,.141])for(let i=0;i<6;i++){const x=-.36+i*.144+r(-.022,.022);fiole(x,y,r(.98,1.35),C[floor(r(7))],floor(r(3)))}M.ball(.30,.415,-.095,.045,.040,.045,0xeadfc4,g9.corne,10);for(const s of [-1,1])M.ball(.30+s*.016,.418,-.134,.010,.012,.006,0x241810,g9.mat,6);for(let i=0;i<5;i++)M.at(-.24,.382+i*.0,-.095,0,()=>M.strand(courbe29([[0,0,0],[.02*sin(i*1.3),.07,.02*cos(i*1.3)],[.06*sin(i*1.3),.12+.01*i,.05*cos(i*1.3)]]),()=>.003,0x5f8f3f,g9.feuille,4));for(let i=0;i<11;i++)foliole9(M,-.24+.05*sin(i*2.4),.43+.008*i,-.095+.03*cos(i*2.4),i*2.4,.060,.016,i%2?0x5f9a45:0x7fae5a);M.lathe(-.24,.375,-.095,[[.030,0],[.042,.040],[.046,.044],[.036,.044]],0xb9603c,g9.mat,12);vis9(M,-.42,-.30);vis9(M,.42,-.30)},{y:1.80}],
 // ---- Armes et trophées ----
 ecu_mural:['Ton écu au mur',70,'mur',M=>{ecuMural9(M,.86,livery());M.strand(courbe29([[-.20,.50,-.05],[-.10,.60,-.03],[0,.66,-.02],[.10,.60,-.03],[.20,.50,-.05]]),()=>.010,0x5a2f20,g9.cuir,6);M.ball(0,.665,-.022,.018,.018,.016,or29,g9.metal,8)},{}],
 haches:['Haches croisées',75,'mur',M=>{const o=livery();M.cyl(0,.02,-.014,.24,.24,.028,noyer9,g9.bois,26,{rx:PI/2});arme9(M,'axe',.20,-.38,-.070,PI-.46,.56);arme9(M,'axe',-.20,-.38,-.052,PI+.46,.56);M.at(0,.0,-.075,0,()=>{M.lathe(0,0,0,[[.165,0],[.150,.016],[.10,.034],[.045,.050],[.030,.066],[0,.074]],o.main,g9.email,20,{rx:-PI/2});ring3(M,0,0,-.004,.165,.013,0xf0b445,g9.metal,22,{rx:PI/2});for(let i=0;i<8;i++){const h=i*PI/4;M.ball(sin(h)*.128,cos(h)*.128,-.028,.011,.011,.009,0xffd77a,g9.metal,6)}M.ball(0,0,-.062,.036,.036,.022,0xf0b445,g9.metal,10)})},{y:1.85}],
 lances:['Lances de tournoi',65,'mur',M=>{const o=livery();for(const [s,c,z] of [[-1,o.main,-.150],[1,o.two,-.100]])M.at(0,0,z,0,()=>{const n=14;for(let i=0;i<n;i++)M.cyl(0,-.78+i*1.56/n+.056,0,.018+.012*(1-i/n),.017+.012*(1-(i+1)/n),1.57/n,i%2?c:0xf6ead0,g9.bois,9,{open:true});M.lathe(0,.78,0,[[.017,0],[.030,.012],[.012,.030],[.018,.045],[0,.075]],0xd6e2f0,g9.metal,9);M.lathe(0,-.52,0,[[.030,0],[.095,.030],[.070,.055],[.028,.120]],0xf0b445,g9.metal,14);M.cyl(0,-.68,0,.024,.022,.16,0x5a2f20,g9.cuir,9)},{rz:s*.60});M.sheet([[-.44,.60,-.150],[-.40,.42,-.150],[-.70,.40,-.158],[-.60,.47,-.155],[-.72,.53,-.158]].reverse(),o.main,g9.etoffe);M.sheet([[.44,.60,-.100],[.72,.53,-.108],[.60,.47,-.105],[.70,.40,-.108],[.40,.42,-.100]].reverse(),o.two,g9.etoffe);for(const y of [0])M.lathe(0,y,-.125,[[.050,-.030],[.062,0],[.050,.030]],0x5a2f20,g9.cuir,12,{rx:PI/2});M.box(0,.0,-.012,.17,.17,.024,noyer9,g9.bois,{rz:PI/4});M.cyl(0,0,-.055,.022,.018,.08,fer29,g9.metal,9,{rx:PI/2})},{y:1.80}],
 tete_dragon:['Tête de dragon des marais',260,'mur',M=>dragonMural9(M),{y:1.86}],
 hure:['Hure de sanglier',95,'mur',M=>{plaqueEcu9(M,.50,.62);const p=0x5a4030,f=0x3a2820;M.at(0,.0,-.072,0,()=>{M.ball(0,.02,-.06,.150,.165,.13,p,g9.velours,16,{bump:.05});M.ball(0,-.035,-.20,.100,.098,.13,p,g9.velours,14,{bump:.03});M.ball(0,-.055,-.315,.066,.058,.055,0x7a5a48,g9.cuir,12);M.cyl(0,-.052,-.362,.052,.050,.022,0xa87864,g9.cuir,14,{rx:PI/2});for(const s of [-1,1]){M.ball(s*.019,-.050,-.375,.011,.014,.006,0x2a1814,g9.mat,7);M.ball(s*.075,.050,-.150,.021,.021,.016,0x1a100c,g9.email,9);M.ball(s*.068,.055,-.166,.006,.006,.004,0xffffff,0,5,{glow:-.6});M.ball(s*.080,.080,-.138,.034,.014,.024,f,g9.velours,7,{rz:-s*.35});M.ball(s*.115,.150,-.05,.040,.075,.018,f,g9.velours,9,{rz:-s*.55,rx:-.3});M.strand(courbe29([[s*.060,-.095,-.27],[s*.098,-.085,-.300],[s*.108,-.030,-.305],[s*.092,.012,-.300]]),u=>.015*(1-.82*u),0xf4ead2,g9.corne,7)}M.ball(0,-.115,-.235,.062,.030,.080,0x6a4a3a,g9.velours,10);for(let i=0;i<15;i++){const u=i/14,y=.165+.02*sin(u*3)-.10*u*u,z=.03-.20*u;M.strand([[0,y-.02,z],[.010*sin(i*2),y+.055*(1-.5*u),z+.030]],q=>.011*(1-.8*q),f,g9.velours,4)}})},{y:1.80}],
 espadon:['Espadon naturalisé',110,'mur',M=>{M.lathe(0,0,.0,[[0,-.036],[.46,-.036],[.50,-.018],[.50,0]],noyer9,g9.bois,28,{rx:PI/2,sz:.42});M.lathe(0,0,0,[[0,-.068],[.058,-.068],[.076,-.034]],noyer9,g9.bois,20,{rx:PI/2});M.at(0,.0,-.100,PI/2,()=>{for(const i of [0,4,8])M.m[i]*=.52;sculptFish(M,'espadon')},{s:.92}); /* en demi-relief, sur son taquet : aucune nageoire dans le mur */ M.box(0,-.165,-.045,.24,.040,.010,0xf0b444,g9.metal)},{y:1.95}],
 gouvernail:['Roue de gouvernail',60,'mur',M=>{const c=0x8a5530;rondeur9(M,.245,'rustique',26);for(const [r,z] of [[.285,-.034]])for(let i=0;i<8;i++){const h=i*PI/4+PI/8;M.ball(sin(h)*r,cos(h)*r,z,.012,.012,.008,or29,g9.metal,6)}for(let i=0;i<8;i++){const h=i*PI/4;M.at(0,0,-.036,0,()=>{M.lathe(0,.05,0,[[.017,0],[.013,.05],[.019,.08],[.012,.11],[.014,.20]],c,g9.bois,8);M.lathe(0,.335,0,[[.013,0],[.012,.02],[.020,.055],[.017,.095],[0,.112]],c,g9.bois,8)},{rz:h})}M.lathe(0,0,-.012,[[.078,0],[.078,.040],[.060,.052],[.030,.052],[.030,.064],[0,.066]],c,g9.bois,18,{rx:-PI/2});M.cyl(0,0,-.080,.026,.022,.014,0xf0b445,g9.metal,12,{rx:PI/2});ring3(M,0,0,-.058,.062,.006,0xf0b445,g9.metal,18,{rx:PI/2})},{}],
 cor:['Cor de chasse',45,'mur',M=>{const L=[];for(let i=0;i<=20;i++){const u=i/20,a=-2.35+u*3.7,r=.245-.03*u;L.push([sin(a)*r*1.12,-cos(a)*r-.02,-.055-.02*sin(u*3)])}M.strand(L,u=>.012+.052*u*u,0xe8d8b4,g9.corne,10);for(const u of [2,10,18]){const p=L[u],q=L[u+1],a=atan2(q[0]-p[0],q[1]-p[1]);M.at(...p,0,()=>M.lathe(0,0,0,[[.016+.052*(u/20)**2,-.012],[.022+.054*(u/20)**2,0],[.016+.052*(u/20)**2,.012]],0xf0b445,g9.metal,11),{rz:-a})}{const p=L.at(-1),o=L.at(-2),a=atan2(p[0]-o[0],p[1]-o[1]);M.at(...p,0,()=>{M.lathe(0,0,0,[[.064,-.01],[.078,.008],[.066,.014]],0xf0b445,g9.metal,14);M.disc(0,.004,0,.060,0x2a1a12,g9.mat,14)},{rz:-a})}M.strand([L[3],[-.10,.20,-.03],[0,.345,-.022],[.12,.18,-.03],L[17]],()=>.008,0x7a2420,g9.cuir,6,{flat:1.8});M.ball(0,.352,-.022,.017,.017,.015,or29,g9.metal,8);gland9(M,-.03,.10,-.075,0xa8302a,1.1);gland9(M,.02,.075,-.080,0xa8302a,1.1);M.strand(courbe29([[0,.345,-.03],[-.02,.22,-.07],[-.03,.11,-.075]]),()=>.005,0xa8302a,g9.etoffe,5);M.strand(courbe29([[0,.345,-.03],[.015,.2,-.075],[.02,.085,-.080]]),()=>.005,0xa8302a,g9.etoffe,5)},{}],
 luth_mur:['Luth au clou',65,'mur',M=>{M.at(0,-.10,-.165,0,()=>{{const L=9,m=10,r=(v,a)=>[sin(a)*.170*sin(v)**.72*(1+.10*cos(v)),-.02-.223*cos(v),.004+cos(a)*.145*sin(v)**.72];for(let i=0;i<L;i++){const a0=-PI/2+PI*i/L,a1=a0+PI/L,am=(a0+a1)/2;M.color(i%2?0xa8642c:0x7a4420);const f=M.n;for(let j=0;j<=m;j++){const v=PI*j/m;for(const a of [a0,a1]){const p=r(v,a);M.vert(...p,sin(mix(a,am,.55))*sin(v),-cos(v)*.75,cos(mix(a,am,.55))*sin(v),v*.2,(a-am)*.15,g9.bois)}}for(let j=0;j<m;j++){const q=f+j*2;M.tri(q,q+1,q+3);M.tri(q,q+3,q+2)}}}M.ball(0,-.02,-.004,.172,.225,.022,0xe9c98a,g9.bois,18);M.cyl(0,.02,-.028,.048,.048,.004,0x3a2216,g9.mat,18,{rx:PI/2});for(let i=0;i<6;i++){const h=i*PI/6;M.box(0,.02,-.031,.092,.006,.003,0x9a6a3c,g9.bois,{rz:h})}ring3(M,0,.02,-.030,.050,.004,or29,g9.metal,18,{rx:PI/2});M.box(0,.345,-.012,.050,.32,.022,0x3a2216,g9.bois);M.box(0,.53,.022,.056,.12,.020,0x3a2216,g9.bois,{rx:.95});for(let i=0;i<6;i++)M.box(-.0175+i*.007,.17,-.036,.0016,.64,.0016,0xfff4dc,g9.metal);M.box(0,-.135,-.030,.105,.014,.012,0x3a2216,g9.bois);for(let i=0;i<8;i++)M.box(0,.24+i*.032,-.025,.052,.003,.003,0xf0e2c0,g9.corne);for(let i=0;i<6;i++)M.ball((i%2?1:-1)*.042,.510+.012*i,.014+.015*i,.014,.006,.006,0xeadfc4,g9.corne,6)});M.strand(courbe29([[0,.40,-.15],[.02,.50,-.07],[0,.53,-.03],[-.02,.50,-.07],[0,.40,-.15]]),()=>.005,0xa83a34,g9.etoffe,5);M.ball(0,.53,-.018,.015,.015,.013,or29,g9.metal,7)},{}],
 // ---- Petites choses, fleurs, fêtes ----
 couronne_fleurs:['Couronne de fleurs',28,'mur',M=>{const r=dice(12);for(let k=0;k<3;k++){const L=[];for(let i=0;i<=26;i++){const a=i*tau/26;L.push([sin(a)*(.20+.012*sin(a*5+k*2.1)),cos(a)*(.20+.012*sin(a*5+k*2.1)),-.040+.012*cos(a*5+k*2.1)])}M.strand(L,()=>.008,0x6a4a30,g9.corne,5)}for(let i=0;i<58;i++){const a=i*tau/58*3.02,q=.20+r(-.035,.035);foliole9(M,sin(a)*q,cos(a)*q,-.045-r(.02),a+PI/2+r(-.8,.8),r(.055,.085),.017,[0x5f8f3f,0x7dab49,0x4f7f38,0x8fae5a][i%4])}const C=[0xe8485f,0xf6c244,0xffffff,0xf59ab8,0x8a5fc9];for(let i=0;i<13;i++){const a=i*tau/13+.2,q=.20+r(-.02,.02);fleur9(M,sin(a)*q,cos(a)*q,-.070,i%3?.022:.034,C[i%5])}for(const s of [-1,1]){M.ball(s*.045,-.205,-.075,.042,.026,.014,0xa8302a,g9.velours,8,{rz:s*.35});M.sheet([[s*.006,-.21,-.070],[s*.042,-.21,-.070],[s*.080,-.37,-.055],[s*.050,-.355,-.055],[s*.030,-.375,-.055]],0xa8302a,g9.etoffe)}M.ball(0,-.205,-.080,.018,.018,.014,0xc23a34,g9.velours,7);cordon19(M,.06,.205,.10,0xa8302a,-.03)},{}],
 herbes_seches:['Bouquets à sécher',18,'mur',M=>{const r=dice(29);M.cyl(0,.24,-.055,.016,.016,1.02,chenefonce9,g9.bois,8,{rz:PI/2});for(const s of [-1,1]){M.box(s*.42,.24,-.022,.036,.10,.044,chenefonce9,g9.bois);M.ball(s*.52,.24,-.055,.022,.022,.022,chene9,g9.bois,8)}[[-.32,0x8f9a5a,0x8a6fc0],[-.11,0xa8a060,0xe0b45a],[.11,0x7f9a55,0xc86a5a],[.32,0x9aa06a,0xf0e6d0]].forEach(([x,c,f],k)=>{corde29(M,[[x,.23,-.055],[x,.16,-.058]],.005);M.lathe(x,.145,-.058,[[.014,-.016],[.019,0],[.014,.016]],0xc9a56b,g9.etoffe,8);for(let i=0;i<11;i++){const a=i*2.4,q=.018+.0075*i,X=x+sin(a)*q*1.1,Z=-.060+cos(a)*q*.55-.012,Y=-.14-r(.09);M.strand(courbe29([[x+sin(a)*.006,.19,-.058],[mix(x,X,.5),.03,mix(-.058,Z,.6)],[X,Y,Z]]),()=>.0032,c,g9.feuille,4);if(k%2)M.ball(X,Y-.012,Z,.013,.022,.013,f,g9.velours,5);else for(let j=0;j<3;j++)M.ball(X+.004*sin(j*2),Y+.012-j*.020,Z,.0085,.013,.0085,f,g9.velours,4)}for(let i=0;i<7;i++){const a=i*.9+k;foliole9(M,x+sin(a)*.03,.06-.03*(i%3),-.075,PI+sin(a)*.6,.075,.013,c)}})},{y:2.0}],
 geranium:['Géranium au mur',24,'mur',M=>{const r=dice(37);M.lathe(0,-.02,-.15,[[.128,-.010],[.140,0],[.128,.010]],fer29,g9.metal,16);M.strand(courbe29([[0,-.02,-.02],[0,-.06,-.02],[0,-.16,-.012]]),()=>.010,fer29,g9.metal,5);M.strand(courbe29([[0,-.16,-.014],[0,-.10,-.06],[0,-.035,-.045]]),()=>.007,fer29,g9.metal,5);vis9(M,0,-.03,-.010);vis9(M,0,-.15,-.018);M.lathe(0,-.20,-.15,[[.080,0],[.112,.17],[.132,.185],[.136,.225],[.120,.225],[.105,.20]],0xb9603c,g9.mat,18);M.disc(0,.015,-.15,.112,0x3a2618,g9.mat,14);for(let i=0;i<17;i++){const a=i*2.4,q=.03+.0065*i,X=sin(a)*q*1.25,Z=-.15+cos(a)*q*.95,Y=.10+r(.10)-.006*i;M.strand(courbe29([[sin(a)*.02,.01,-.15+cos(a)*.02],[X*.6,Y*.7,mix(-.15,Z,.6)],[X,Y,Z]]),()=>.004,0x5f8f3f,g9.feuille,4);M.ball(X,Y,Z-.004,.034,.010,.032,i%2?0x5f9a45:0x79ad52,g9.feuille,8,{rx:.5*cos(a),rz:-.5*sin(a)})}for(let i=0;i<7;i++){const a=i*2.4+.8,q=.045+.012*i,X=sin(a)*q,Z=-.16+cos(a)*q*.7,Y=.21+r(.06);M.strand([[X*.4,.06,-.15],[X,Y,Z]],()=>.003,0x6f9a45,g9.feuille,4);for(let j=0;j<6;j++){const b=j*1.05;M.ball(X+.017*sin(b),Y+.010+.008*(j%2),Z+.017*cos(b),.013,.012,.013,i%3?0xe8402e:0xf07a8a,g9.velours,5)}}},{y:1.75}],
 fer_cheval:['Fer porte-bonheur',8,'mur',M=>{const L=[];for(let i=0;i<=16;i++){const a=-2.45+4.9*i/16;L.push([sin(a)*.088*(1-.10*abs(a)/2.45),-cos(a)*.105,-.014])}M.strand(L,u=>.017-.006*abs(u-.5)*2,0x7f8a9c,g9.metal,6,{flat:.55});for(const i of [3,5,7,9,11,13]){const [x,y]=L[i];M.box(x,y,-.024,.009,.009,.006,0x3a3640,g9.metal,{rz:.4*i})}M.strand(courbe29([[-.020,.155,-.012],[0,.185,-.014],[.020,.155,-.012]]),()=>.003,0xa83a34,g9.etoffe,4);M.ball(0,.188,-.014,.011,.011,.010,or29,g9.metal,7);for(const s of [-1,1]){M.ball(s*.018,.150,-.020,.018,.011,.006,0xa8302a,g9.velours,6,{rz:s*.4});M.strand([[s*.004,.150,-.018],[s*.020,.095,-.016]],()=>.005,0xa8302a,g9.etoffe,4,{flat:1.8})}},{}],
 masques:['Masques de fête',50,'mur',M=>{const visage=(x,y,s,c,c2,rire,plumes)=>M.at(x,y,0,0,()=>{const f=M.n,n=16,m=9;M.color(c);for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const v=j/m,h=tau*i/n,q=.115*v,X=sin(h)*q,Y=cos(h)*q*1.22,z=-.060*sqrt(max(0,1-v*v))-.012;M.vert(X,Y,z,sin(h)*v,cos(h)*v*.82,-sqrt(max(.04,1-v*v)),X,Y,g9.email)}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,b=a+n+1;if(j)M.tri(a,b+1,a+1);M.tri(a,b,b+1)}for(const q of [-1,1]){M.ball(q*.042,.026,-.060,.024,.014,.008,0x1c1210,g9.mat,9,{rz:q*(rire?-.28:.32)});M.strand(courbe29([[q*.018,.052,-.069],[q*.042,.066,-.064],[q*.070,.056,-.052]]),()=>.0055,c2,g9.metal,5);M.ball(q*.060,-.020,-.058,.016,.012,.006,c2,g9.email,7)}M.ball(0,-.002,-.082,.013,.030,.018,c,g9.email,8);M.strand((rire?[[-.045,-.050],[-.024,-.074],[0,-.080],[.024,-.074],[.045,-.050]]:[[-.042,-.082],[-.022,-.066],[0,-.062],[.022,-.066],[.042,-.082]]).map(([a,b])=>[a,b,-.064+abs(a)*.25]),u=>.010-.007*abs(u-.5)*2,0x5a1418,g9.mat,6);M.strand([...Array(21)].map((_,i)=>{const h=tau*i/20;return [sin(h)*.117,cos(h)*.117*1.22,-.014]}),()=>.0075,c2,g9.metal,5);plumes.forEach((p,i)=>{const a=(i-(plumes.length-1)/2)*.36;for(const [k,l,w] of [[0,.24,.036],[.5,.17,.026]])foliole9(M,sin(a+k*.2)*.115,cos(a+k*.2)*.135,-.016-.010*k,a+k*.35,l,w,k?mixColor(p,0xffffff,.25):p,.25)})},{s});visage(.155,.05,1.05,0xf6ead0,0xf0b445,true,[0xa8302a,0xe8703a,0xf6c244,0xe8703a,0xa8302a]);visage(-.155,-.05,1.05,0x2a4a8a,0xdde4ee,false,[0x2f7391,0x7fd0e0,0xffffff,0x7fd0e0,0x2f7391]);for(const [x,y,c] of [[.27,-.06,0xa8302a],[.05,-.10,0xf6c244],[-.05,-.20,0x7fd0e0],[-.27,-.16,0x2f7391]])M.strand(courbe29([[x,y,-.012],[x+.02,y-.10,-.022],[x-.01,y-.20,-.014],[x+.015,y-.28,-.018]]),()=>.0085,c,g9.etoffe,5,{flat:.3})},{}],
 porte_clefs:['Tableau de clefs',14,'mur',M=>{M.box(0,.05,-.012,.62,.17,.024,chene9,g9.bois);if(M.genreDe)M.at(0,.05,-.006,0,()=>moulure9(M,.30,.075,'fin'));for(let i=0;i<5;i++){const x=-.23+i*.115;M.strand(courbe29([[x,.045,-.026],[x,.035,-.050],[x,.050,-.060]]),()=>.005,0xf0b445,g9.metal,5);if(i===3)continue;M.at(x,.020,-.050,0,()=>{const c=[0xf0b445,0x8f9aac,0xd07a42,0,0x8f9aac][i],h=.13+.02*(i%3);ring3(M,0,-.016,0,.022,.005,c,g9.metal,11,{rx:PI/2});M.cyl(0,-.040-h/2,0,.006,.006,h,c,g9.metal,6);for(const q of [0,1])M.box(-.014,-.040-h+.012+q*.022,0,.026,.010,.007,c,g9.metal);M.lathe(0,-.042,0,[[.006,-.006],[.011,0],[.006,.006]],c,g9.metal,7)},{rz:.12*(i%2?1:-1)})}},{}],
 guirlande_mur:['Guirlande de fanions',30,'mur',M=>{const o=livery(),C=[o.main,o.two,o.hem,0xf6ead0],L=[];for(let i=0;i<=30;i++){const u=i/30,x=1.0-2*u,s=abs(((u*2)%1)-.5)*2;L.push([x,.15-.19*(1-s*s),-.030])}M.strand(L,()=>.006,0xc9a56b,g9.etoffe,5);for(let i=0;i<14;i++){const u=(i+.5)/14*30,k=floor(u),[x,y]=[0,1].map(q=>mix(L[k][q],L[k+1][q],u%1)),a=atan2(L[k+1][1]-L[k][1],L[k][0]-L[k+1][0]);M.at(x,y,-.032,0,()=>{M.color(C[i%4]);for(const [z,n] of [[0,-1],[.003,1]])facette9(M,[[.060,0,z],[-.060,0,z],[-.052,-.06,z-.008],[0,-.165,z-.014],[.052,-.06,z-.008]],[0,0,n],[[.06,0],[-.06,0],[-.05,-.06],[0,-.165],[.05,-.06]],g9.etoffe);M.box(0,-.006,-.002,.120,.014,.006,i%4===2?o.main:o.hem,g9.etoffe)},{rz:a})}for(const x of [-1,0,1]){M.ball(x,.155,-.020,.017,.017,.015,or29,g9.metal,8);for(const s of [-1,1])M.ball(x+s*.028,.155,-.034,.026,.017,.008,0xa8302a,g9.velours,7,{rz:s*.35})}},{y:2.45}],
 cadran_mural:['Cadran solaire de façade',60,'mur',M=>{M.box(0,0,-.018,.66,.70,.036,0xd9c3a2,g9.pierre);if(M.genreDe){M.ornement=0;moulure9(M,.31,.33,'rustique')}M.lathe(0,-.02,-.037,[[.225,-.004],[.235,0],[.225,.004]],0xb07c2a,g9.metal,28,{rx:PI/2});for(let i=0;i<13;i++){const a=-PI/2+PI*i/12;M.box(sin(a)*.20,-.02-cos(a)*.20,-.038,.010,i%3?.034:.058,.005,i%3?0x5a3a26:0xa83a34,g9.mat,{rz:-a+PI})}M.ball(0,.19,-.040,.055,.055,.014,0xf0b445,g9.metal,14);for(let i=0;i<12;i++){const a=i*tau/12;M.box(sin(a)*.088,.19+cos(a)*.088,-.038,.012,.040,.008,i%2?0xf0b445:0xe0803a,g9.metal,{rz:-a})}M.sheet([[0,-.02,-.036],[0,.10,-.036],[0,-.02,-.20]],0xb07c2a,g9.metal);M.strand([[0,.10,-.038],[0,-.02,-.20]],()=>.007,0xf0b445,g9.metal,5)},{dehors:true}],
 nichoir:['Nichoir aux mésanges',22,'mur',M=>{M.box(0,-.02,-.10,.20,.26,.17,0xa9713f,g9.planche);for(const s of [-1,1])M.at(s*.075,.155,-.10,0,()=>M.box(0,0,0,.20,.018,.24,0x7a3a2c,g9.planche,{rz:0}),{rz:-s*.72});M.cyl(0,.03,-.186,.030,.030,.006,0x1c120c,g9.mat,14,{rx:PI/2});ring3(M,0,.03,-.187,.032,.006,0xcfa568,g9.bois,14,{rx:PI/2});M.cyl(0,-.045,-.215,.006,.006,.07,0x6a4a30,g9.bois,6,{rx:PI/2});M.at(.0,-.012,-.232,0,()=>{M.ball(0,0,0,.024,.022,.032,0xf2d24a,g9.velours,9);M.ball(0,.026,-.016,.018,.017,.018,0x2a3a5a,g9.velours,9);for(const s of [-1,1]){M.ball(s*.011,.025,-.026,.008,.008,.006,0xf6f2e8,g9.velours,6);M.ball(s*.011,.028,-.031,.003,.003,.002,0x111111,g9.email,5);M.ball(s*.022,.002,.006,.008,.014,.026,0x4a6fa0,g9.velours,7)}M.lathe(0,.024,-.034,[[.005,0],[0,.012]],0x2a2420,g9.corne,5,{rx:-PI/2});M.box(0,.004,.040,.014,.005,.040,0x3a5a8a,g9.velours,{rx:.35})});M.box(0,-.02,-.007,.075,.44,.014,0x7a5a3a,g9.bois);vis9(M,0,.18,-.016);vis9(M,0,-.22,-.016)},{y:1.72,dehors:true}],
 horloge_dragon:['Horloge au dragon',170,'mur',M=>{const c=noyer9;M.box(0,.06,-.075,.40,.44,.15,c,g9.planche);for(const s of [-1,1]){M.at(s*.115,.355,-.085,0,()=>M.box(0,0,0,.36,.028,.23,0x4a2c1c,g9.planche),{rz:-s*.62});M.lathe(s*.185,.06,-.160,[[.016,-.20],[.012,-.17],[.020,-.13],[.011,-.06],[.013,.12],[.021,.16],[.014,.19]],chene9,g9.bois,8)}M.color(c);facette9(M,[[.20,.28,-.150],[-.20,.28,-.150],[0,.425,-.150]],[0,0,-1],[[-.2,0],[.2,0],[0,.14]],g9.bois);M.box(0,-.175,-.085,.46,.034,.18,0x4a2c1c,g9.bois);acanthe9(M,0,.36,-.158,0,1.15);M.at(0,.06,-.152,0,()=>{M.cyl(0,0,-.003,.145,.145,.008,0xf6ead0,g9.email,28,{rx:PI/2});rondeur9(M,.142,'fin',28);for(let i=0;i<12;i++){const a=i*PI/6;M.box(sin(a)*.117,cos(a)*.117,-.010,i%3?.008:.013,i%3?.022:.032,.003,0x2a1c18,g9.mat,{rz:-a})}});M.ball(0,.44,-.10,.020,.026,.020,or29,g9.metal,8);for(const s of [-1,1]){const y=s>0?-.42:-.52;M.cyl(s*.085,(y-.19)/2+.02,-.095,.003,.003,-.19-y+.04,0xf0b445,g9.metal,4);M.lathe(s*.085,y-.10,-.095,[[.010,0],[.022,.012],[.018,.045],[.024,.085],[.012,.100],[.004,.110]],0x7a5236,g9.bois,9)}},{y:1.90,vivant:'horloge'}],
 // ---- Au plafond : y=0 au crochet ----
 lustre:['Lustre de cristal',140,'plafond',M=>{const y=-.66,o=0xf0b445;M.cyl(0,-.10,0,.008,.008,.20,o,g9.metal,6);M.lathe(0,y,0,[[0,-.13],[.020,-.115],[.032,-.09],[.016,-.06],[.052,-.015],[.066,.03],[.034,.085],[.020,.13],[.030,.17],[.052,.21],[.026,.25],[.014,.33],[.026,.36],[.012,.40],[.010,.46]],o,g9.metal,14);M.ball(0,y-.165,0,.030,.036,.030,0xeaf6ff,g9.metal,9)
   const pend=(x,Y,z,s)=>{M.lathe(x,Y,z,[[0,-.050*s],[.012*s,-.026*s],[.007*s,-.004*s],[0,.004*s]],0xf4fbff,g9.metal,5);},file=(a,b,n,f)=>{for(let i=0;i<=n;i++){const u=i/n;M.ball(mix(a[0],b[0],u),mix(a[1],b[1],u)-f*sin(PI*u),mix(a[2],b[2],u),.0085,.0085,.0085,i%2?0xf4fbff:0xc6e2ff,i%2?g9.metal:0,4,i%2?{}:{glow:-.55})}},E=[]
   for(let i=0;i<8;i++){const h=i*PI/4,r=i%2?.30:.44,Y=y+(i%2?.18:.05),x=sin(h)*r,z=cos(h)*r;M.strand(courbe29([[sin(h)*.04,y+(i%2?.16:.02),cos(h)*.04],[x*.42,y+(i%2?.06:-.09),z*.42],[x*.80,Y-.085,z*.80],[x,Y-.045,z],[x,Y,z]]),u=>.011-.004*u,o,g9.metal,6);M.ball(x*.42,y+(i%2?.06:-.09),z*.42,.013,.013,.013,0xffd77a,g9.metal,6);bobeche9(M,x,Y+.008,z,o,.040);bougie9(M,x,Y+.026,z,.10,.014);for(let k=0;k<3;k++){const a=k*tau/3+h;pend(x+.036*sin(a),Y-.004,z+.036*cos(a),.85)}E.push([x,Y,z])}
   for(let i=0;i<8;i+=2){const a=E[i],b=E[(i+2)%8];file([a[0],a[1]-.02,a[2]],[b[0],b[1]-.02,b[2]],9,.10)}for(let i=1;i<8;i+=2)file([E[i][0],E[i][1]-.01,E[i][2]],[0,y+.38,0],7,.045);for(let i=0;i<8;i++){const h=i*PI/4+.2;pend(.056*sin(h),y-.01,.056*cos(h),1.15)}},{lueur:1,balance:.012}],
 jambons:['Jambons et tresses d’ail',35,'plafond',M=>{M.cyl(0,-.16,0,.020,.020,1.10,chenefonce9,g9.bois,9,{rz:PI/2});for(const s of [-1,1]){corde29(M,[[s*.03,-.02,0],[s*.46,-.15,0]],.007);M.ball(s*.555,-.16,0,.026,.026,.026,chene9,g9.bois,8)}const jam=(x,s,c)=>{corde29(M,[[x,-.15,0],[x,-.24,0]],.005);M.at(x,-.24,0,.5*s,()=>{M.lathe(0,-.44,0,[[0,0],[.060,.012],[.098,.055],[.122,.150],[.098,.255],[.050,.335],[.030,.385],[.034,.425],[.022,.44]],c,g9.email,16,{sz:.70});M.ball(0,-.335,-.058,.070,.100,.034,0xeec09e,g9.cuir,11);M.ball(0,-.345,-.088,.020,.026,.010,0xf6ead2,g9.corne,8);M.lathe(0,-.045,0,[[.034,-.010],[.040,0],[.034,.010]],0xc9a56b,g9.etoffe,9)})};jam(-.40,1,0x9a4230);jam(.40,-1,0x8a3a2a)
   for(const [x,n,q] of [[-.13,9,1],[.13,8,-1]]){corde29(M,[[x,-.15,0],[x,-.22,0],[x+.01,-.22-n*.056,0]],.006,0xd9c08a);for(let i=0;i<n;i++){const X=x+.030*(i%2?1:-1),Y=-.245-i*.056,Z=-.016+.018*(i%3);M.ball(X,Y,Z,.036,.034,.034,i%3?0xf6eedc:0xe6d2cc,g9.email,8);M.lathe(X,Y+.026,Z,[[.014,0],[.004,.022]],0xd9c08a,g9.etoffe,5)}}for(let i=0;i<4;i++){M.lathe(-.01+.012*(i%2),-.22-i*.105,.02,[[.022,-.050],[.030,-.02],[.030,.02],[.022,.050]],0xa8402e,g9.cuir,9,{rz:.18*(i%2?1:-1)})}},{balance:.02}],
 couronne_lumiere:['Couronne de lumière',110,'plafond',M=>{const R9=.46,y=-.62,L=9;for(let i=0;i<3;i++){const h=i*tau/3;M.strand(courbe29([[0,-.10,0],[sin(h)*R9*.55,-.36,cos(h)*R9*.55],[sin(h)*R9,y+.03,cos(h)*R9]]),()=>.006,fer29,g9.metal,5)}M.ball(0,-.09,0,.034,.030,.034,0xf0b445,g9.metal,9);if(M.genreDe){const n=36;for(const [r,s] of [[R9,1],[R9-.012,-1]]){M.color(0xe0a03c);M.ornement=s>0?orn9.entrelacs:0;M.mesure(PI*r,.030);const f=M.n;for(let i=0;i<=n;i++){const h=tau*i/n;for(const v of [-1,1])M.vert(sin(h)*r,y+v*.030,cos(h)*r,s*sin(h),0,s*cos(h),(h-PI)*r,v*.030,g9.metal)}M.demi=0;M.ornement=0;for(let i=0;i<n;i++){const a=f+i*2;s>0?(M.tri(a,a+2,a+3),M.tri(a,a+3,a+1)):(M.tri(a,a+3,a+2),M.tri(a,a+1,a+3))}}}for(const v of [-1,1])M.lathe(0,y+v*.032,0,[[R9-.014,-.004],[R9+.008,-.006],[R9+.010,.006],[R9-.014,.005]],0xffc850,g9.metal,36);for(let i=0;i<L;i++){const h=i*tau/L,x=sin(h)*R9,z=cos(h)*R9;bobeche9(M,x,y+.052,z,0xf0b445,.040);bougie9(M,x,y+.070,z,.11);M.lathe(x,y-.040,z,[[0,-.030],[.012,-.012],[.006,0]],0xa8302a,g9.email,7)}},{lueur:1}],
 roue_chariot:['Roue aux chandelles',70,'plafond',M=>{const R9=.50,y=-.60;for(const h of [.6,.6+PI/2,.6+PI,.6+3*PI/2])corde29(M,[[0,-.03,0],[sin(h)*R9*.5,-.34,cos(h)*R9*.5],[sin(h)*R9*.94,y+.02,cos(h)*R9*.94]],.009);M.lathe(0,-.04,0,[[.018,-.03],[.026,0],[.018,.03]],0xc9a56b,g9.etoffe,8);for(let i=0;i<7;i++)M.lathe(0,y,0,[[R9-.055,-.035],[R9,-.035],[R9,.035],[R9-.055,.035],[R9-.055,-.035]],i%2?0x7a4f2c:0x8a5a34,g9.bois,4,{from:i*tau/7+.01,arc:tau/7-.02});for(const v of [-.018,.018])M.lathe(0,y+v,0,[[R9-.002,-.007],[R9+.006,-.006],[R9+.006,.006],[R9-.002,.007]],fer29,g9.metal,28);for(let i=0;i<6;i++){const h=i*PI/3;M.box(sin(h)*R9*.5,y,cos(h)*R9*.5,.030,.030,R9*.92,0x8a5a34,g9.bois,{ry:h})}M.cyl(0,y,0,.075,.065,.11,0x7a4a2c,g9.bois,14);M.lathe(0,y,0,[[.070,-.010],[.078,0],[.070,.010]],fer29,g9.metal,14);for(let i=0;i<7;i++){const h=(i+.5)*tau/7,x=sin(h)*(R9-.028),z=cos(h)*(R9-.028);bobeche9(M,x,y+.050,z,fer29,.036);bougie9(M,x,y+.066,z,.09+.012*(i%3),.019)}},{lueur:1}],
 caraque:['La caraque suspendue',140,'plafond',M=>caraque9(M),{balance:.02}],
 cage_pendue:['Cage aux oiseaux',60,'plafond',M=>{const y=-.78,R9=.20;chaine9b(M,0,-.34,-.02,0,0xf0b445,.012);M.cyl(0,y,0,R9+.012,R9+.012,.030,0xf0b445,g9.metal,20);M.cyl(0,y+.018,0,R9-.01,R9-.01,.006,0xe0c48a,g9.mat,18);for(let i=0;i<16;i++){const h=i*tau/16;M.strand(courbe29([[sin(h)*R9,y+.01,cos(h)*R9],[sin(h)*R9,y+.25,cos(h)*R9],[sin(h)*R9*.72,y+.37,cos(h)*R9*.72],[0,y+.43,0]]),()=>.0042,0xf0b445,g9.metal,4)}for(const q of [.10,.24])ring3(M,0,y+q,0,R9,.005,0xf0b445,g9.metal,20);M.lathe(0,y+.42,0,[[.020,0],[.028,.012],[.012,.028],[.016,.040],[0,.052]],0xffc850,g9.metal,10);M.cyl(0,y+.12,0,.006,.006,R9*1.7,chene9,g9.bois,6,{rz:PI/2});const oiseau=(x,c,v,a)=>M.at(x,y+.150,0,a,()=>{M.ball(0,0,0,.027,.030,.040,c,g9.velours,10);M.ball(0,.034,-.020,.021,.020,.021,c,g9.velours,9);M.ball(0,-.006,-.018,.021,.022,.020,v,g9.velours,8);M.lathe(0,.032,-.038,[[.007,0],[0,.016]],0xffb03a,g9.corne,6,{rx:-PI/2});for(const s of [-1,1]){M.ball(s*.014,.039,-.033,.004,.004,.003,0x111111,g9.email,5);M.ball(s*.026,.0,.010,.008,.017,.030,mixColor(c,0,.3),g9.velours,7)}M.box(0,-.006,.052,.018,.006,.050,mixColor(c,0,.3),g9.velours,{rx:.5})});oiseau(-.055,0x3f9ad0,0xffe08a,.3);oiseau(.060,0xf2c23a,0xfff0c0,-.5);M.lathe(.12,y+.02,.09,[[.018,0],[.026,.018],[.020,.018]],0x3f6f9a,g9.email,9)},{balance:.03}],
 fougere:['Fougère suspendue',26,'plafond',M=>{const y=-.62,r=dice(53);for(let i=0;i<3;i++){const h=i*tau/3;corde29(M,[[0,-.02,0],[sin(h)*.09,-.30,cos(h)*.09],[sin(h)*.145,y+.10,cos(h)*.145]],.006)}M.lathe(0,y-.08,0,[[.05,0],[.115,.045],[.145,.13],[.152,.175],[.132,.175],[.10,.10]],0x3f6f8a,g9.email,18);M.lathe(0,y+.03,0,[[.146,-.010],[.152,0],[.146,.010]],0xf0e2c0,g9.email,18);M.disc(0,y+.08,0,.128,0x3a2618,g9.mat,14);for(let k=0;k<13;k++){const a=k*2.4,l=r(.26,.42),x=sin(a),z=cos(a),P=[];for(let i=0;i<=6;i++){const u=i/6;P.push([x*(.03+l*u),y+.09+.17*sin(u*2.1)-.20*u*u*(k%3?1.25:.6),z*(.03+l*u)])}M.strand(P,u=>.0045*(1-.7*u),0x5f8f3f,g9.feuille,4);for(let i=1;i<=6;i++){const [px,py,pz]=P[i];for(const s of [-1,1]){const w=.055*(1-.62*(i/6)**2);M.color([0x5f9a45,0x79ad52,0x4f8a3c][k%3]);const q=[[px,py,pz],[px+s*z*w-x*.0,py-.012,pz-s*x*w],[px+s*z*w*.7+x*.034,py-.014,pz-s*x*w*.7+z*.034]],n=M.n;for(const p of q)M.vert(...p,0,1,0,p[0],p[2],g9.feuille);const m=M.n;for(const p of q)M.vert(p[0],p[1]-.0007,p[2],0,-1,0,p[0],p[2],g9.feuille,0,0,.72);s>0?(M.tri(n,n+2,n+1),M.tri(m,m+1,m+2)):(M.tri(n,n+1,n+2),M.tri(m,m+2,m+1))}}}},{balance:.03}],
 panier_fleuri:['Panier fleuri',32,'plafond',M=>{const y=-.60,r=dice(71);for(let i=0;i<4;i++){const h=i*PI/2+.4;corde29(M,[[0,-.02,0],[sin(h)*.10,-.30,cos(h)*.10],[sin(h)*.17,y+.05,cos(h)*.17]],.005,0xb98a4c)}for(let j=0;j<6;j++){const q=.075+.098*sqrt((j+.6)/6);M.lathe(0,y-.10+j*.028,0,[[q-.008,-.014],[q+.010,0],[q-.008,.014]],j%2?0xb98a4c:0x9a6e38,g9.etoffe,18)}M.disc(0,y+.05,0,.165,0x4f7f38,g9.feuille,16);const C=[0xe8485f,0xf59ab8,0xffffff,0x8a5fc9,0xf6c244];for(let i=0;i<34;i++){const a=i*2.4,q=.030*sqrt(i)*1.05,x=sin(a)*q,z=cos(a)*q;foliole9(M,x*1.1,y+.06+r(.03),z*1.1,a,.09,.020,i%2?0x5f9a45:0x79ad52)}for(let i=0;i<22;i++){const a=i*2.4+.5,q=.038*sqrt(i),x=sin(a)*q,z=cos(a)*q,Y=y+.10+.055*(1-(q/.18)**2)+r(.02);M.at(x,Y,z,0,()=>fleur9(M,0,0,0,.028,C[i%5]),{rx:-PI/2+.9*z/.18,rz:-.0})}for(let k=0;k<7;k++){const a=k*tau/7+.3,P=[];for(let i=0;i<=5;i++){const u=i/5;P.push([sin(a)*(.16+.035*sin(u*3)),y+.05-u*r(.20,.34),cos(a)*(.16+.035*sin(u*3))])}M.strand(P,()=>.004,0x5f8f3f,g9.feuille,4);for(let i=1;i<=5;i++){M.ball(P[i][0]+.012*sin(i*2),P[i][1],P[i][2]+.012*cos(i*2),.018,.024,.018,0x6fa548,g9.feuille,5);if(i%2)M.ball(P[i][0]*1.06,P[i][1]+.01,P[i][2]*1.06,.014,.014,.014,C[(k+i)%5],g9.velours,5)}}},{balance:.03}],
 etoiles:['Trois lanternes étoiles',65,'plafond',M=>{[[-.34,-.58,1,0xffd070],[0,-.80,1.25,0xffb050],[.32,-.50,.85,0xffe0a0]].forEach(([x,y,s,c])=>{M.cyl(x,y/2+.05,0,.0035,.0035,-y-.12,0xf0b445,g9.metal,4);M.at(x,y,0,x*2,()=>{const n=10,P=[...Array(n)].map((_,i)=>{const a=i*PI/5,q=i%2?.055:.135;return [sin(a)*q,cos(a)*q]});for(const f of [-1,1])for(let i=0;i<n;i++){const [a,b]=P[i],[c1,d]=P[(i+1)%n];M.color(c);const g0=M.n;for(const p of [[0,0,f*.052],[a,b,0],[c1,d,0]])M.vert(...p,(a+c1),(b+d),f*.5,0,0,g9.lueur,0,i%2?-.80:-.62);f<0===((a*d-b*c1)<0)?M.tri(g0,g0+2,g0+1):M.tri(g0,g0+1,g0+2)}for(let i=0;i<n;i++){const [a,b]=P[i],[c1,d]=P[(i+1)%n];M.strand([[a,b,0],[c1,d,0]],()=>.0055,0xc98a2c,g9.metal,4);for(const f of [-1,1])M.strand([[a,b,0],[0,0,f*.054]],()=>.0038,0xc98a2c,g9.metal,4)}M.ball(0,.145,0,.012,.012,.012,0xf0b445,g9.metal,7)},{s})});M.cyl(0,-.03,0,.012,.012,.80,chenefonce9,g9.bois,7,{rz:PI/2});for(const s of [-1,1])M.ball(s*.40,-.03,0,.018,.018,.018,or29,g9.metal,7)},{lueur:1,balance:.02}],
 dragon_bois:['Dragon de bois volant',160,'plafond',M=>dragonBois9(M),{vivant:'dragon'}],
 fanions_plafond:['Fanions de tournoi',35,'plafond',M=>{const o=livery(),C=[o.main,0xf6ead0,o.two,o.hem];for(const q of [0,1])M.at(0,0,0,q*PI/2,()=>{const L=[];for(let i=0;i<=22;i++){const u=i/22,x=-1.5+3*u,s=abs(((u*2)%1)-.5)*2;L.push([x,-.02-.32*(1-s*s),0])}M.strand(L,()=>.006,0xc9a56b,g9.etoffe,5);for(let i=0;i<14;i++){const u=(i+.5)/14*22,k=floor(u),[x,y]=[0,1].map(e=>mix(L[k][e],L[k+1][e],u%1)),a=atan2(L[k+1][1]-L[k][1],L[k+1][0]-L[k][0]);M.at(x,y,0,0,()=>{M.color(C[i%4]);for(const n of [-1,1])facette9(M,[[-.075,0,n*.002],[.075,0,n*.002],[.012*sin(i),-.20,n*.002]],[0,0,n],[[-.07,0],[.07,0],[0,-.2]],g9.etoffe);M.box(0,-.006,0,.150,.014,.010,o.hem,g9.etoffe)},{rz:a})}});M.ball(0,-.03,0,.050,.040,.050,0xf0b445,g9.metal,11);gland9(M,0,-.08,0,o.hem,1.6)},{}],
 mobile_astres:['Mobile des astres',120,'plafond',M=>{M.cyl(0,-.22,0,.004,.004,.42,0xf0b445,g9.metal,4);M.ball(0,-.02,0,.020,.016,.020,0xf0b445,g9.metal,8)},{vivant:'astres'}]}
// Une carte sur ses deux rouleaux de bois : le papier garde un peu de sa courbe.
function rouleau9(M,nom,w,h){const y=h/2+.012;for(const s of [-1,1]){M.cyl(0,s*y,-.034,.023,.023,w+.10,noyer9,g9.bois,12,{rz:PI/2});for(const q of [-1,1])M.at(q*(w/2+.05),s*y,-.034,0,()=>M.lathe(0,0,0,[[.023,0],[.032,.008],[.020,.020],[.030,.042],[.018,.062],[0,.070]],0xf0b445,g9.metal,11),{rz:-q*PI/2})}
 if(M.genreDe){const n=9;M.color(0xffffff);const f=M.n,Z=b=>-.040+.030*sin(b*PI)*.8-.004*sin(b*9);for(let j=0;j<=n;j++)for(let i=0;i<=1;i++){const b=j/n,d=(Z(b+.01)-Z(b-.01))/(.02*h);M.vert(w/2-w*i,(b-.5)*h,Z(b),0,d,-1,...uvToile9(nom,i,b),g9.peinture)}for(let j=0;j<n;j++){const a=f+j*2;M.tri(a,a+1,a+3);M.tri(a,a+3,a+2)}}else M.box(0,0,-.035,w,h,.01,0xe9cf9c,0)
 cordon19(M,w*.52,y+.01,.21,0x7a5a34,-.034)}
// La grande tête sculptée : écailles vertes, crêtes d'ambre, gueule entrouverte. Du bois peint, dit Pernelle ; on veut bien la croire.
function dragonMural9(M){
 const v=0x2f8a6a,v2=0x1f5f4c,b=0xe8c98a,o=0xe8862e;plaqueEcu9(M,.66,.74,chenefonce9);M.at(0,.02,-.06,0,()=>{
  M.strand(courbe29([[0,-.06,.03],[0,-.02,-.10],[0,.05,-.20]]),u=>.150-.030*u,v,g9.email,16,{flat:.95});for(let i=0;i<4;i++)M.ball(0,-.13+.030*i,-.075-.045*i,.085,.030,.045,b,g9.corne,10,{rx:-.5})
  M.at(0,.09,-.26,0,()=>{M.ball(0,.020,0,.145,.110,.135,v,g9.email,18);M.ball(0,-.010,-.165,.095,.062,.130,v,g9.email,15);M.ball(0,.022,-.255,.060,.038,.050,v,g9.email,12);for(let i=0;i<5;i++)M.ball(0,.070-.012*i,-.060-.048*i,.020-.002*i,.020,.026,o,g9.email,7,{rx:.4})
   M.at(0,-.060,.02,0,()=>{M.ball(0,-.020,-.160,.078,.030,.130,v2,g9.email,13);M.ball(0,-.002,-.165,.062,.018,.115,0xb03a34,g9.email,10);M.strand(courbe29([[0,.004,-.12],[0,.018,-.22],[0,.004,-.30]]),u=>.024*(1-.6*u),0xd84a44,g9.email,7,{flat:1.6})},{rx:.30})
   for(const s of [-1,1]){M.ball(s*.030,.050,-.288,.013,.010,.010,0x16241e,g9.mat,7);M.ball(s*.088,.055,-.080,.036,.034,.026,0xffd24a,g9.email,12);M.ball(s*.101,.055,-.102,.007,.026,.010,0x140c08,g9.mat,7);M.ball(s*.092,.066,-.108,.007,.007,.004,0xffffff,0,5,{glow:-.8});M.ball(s*.086,.092,-.076,.048,.016,.034,v2,g9.email,9,{rz:-s*.42})
    M.strand(courbe29([[s*.080,.090,.010],[s*.130,.175,.045],[s*.165,.275,.030],[s*.150,.370,-.020]]),u=>.030*(1-.88*u),0xf0e2c0,g9.corne,9);M.strand(courbe29([[s*.125,.030,.030],[s*.190,.060,.060],[s*.245,.110,.055]]),u=>.018*(1-.85*u),0xf0e2c0,g9.corne,7)
    for(let i=0;i<4;i++)foliole9(M,s*.120,.010-.022*i,.02,s*(1.25+.28*i),.150-.018*i,.030,o,.2);for(let i=0;i<6;i++){const z=-.080-.036*i,x=.086-.007*i;M.lathe(s*x,-.046+.004*i,z,[[.0095,0],[0,-.030-.010*(i===4)]].reverse(),0xfffaf0,g9.corne,6)}for(let i=0;i<4;i++)M.lathe(s*(.062-.006*i),-.072-.012*i,-.110-.042*i,[[.0085,0],[0,.026]],0xfffaf0,g9.corne,6)}},{rx:.06})})}
// La caraque : coque bordée, châteaux, trois mâts, voiles gonflées, haubans. Un ex-voto comme on en pend dans les chapelles de marins.
function caraque9(M){const y=-.74,o=livery(),c=0x8a5530;for(const s of [-1,1])M.cyl(s*.24,-.20,0,.0035,.0035,.40,0xf0b445,g9.metal,4)
 M.at(0,y,0,0,()=>{const n=14,m=6,S=u=>sin(PI*clamp(.10+u*.86))**.62,Q=(u,v)=>{const x=-.46+.92*u,k=S(u),L=.115*k*sqrt(max(0,1-(1-v)**2.4)),h=.135+.075*(2*u-1)**2+(u<.2?.05*(1-u/.2):0);return [x*(1-.10*(1-v)),-.10+v*h,L]}
  for(const s of [-1,1]){M.color(c);const f=M.n;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const u=i/n,v=j/m,p=Q(u,v),a=Q(min(1,u+.02),v),b=Q(u,min(1,v+.03)),d=Q(u,max(0,v-.03)),e=Q(max(0,u-.02),v),X=[a[0]-e[0],a[1]-e[1],a[2]-e[2]],Y=[b[0]-d[0],b[1]-d[1],b[2]-d[2]],N=[X[1]*Y[2]-X[2]*Y[1],X[2]*Y[0]-X[0]*Y[2],X[0]*Y[1]-X[1]*Y[0]];M.vert(p[0],p[1],s*p[2],N[0]*.6,N[1],s*abs(N[2])+s*1e-4,p[0],v*.16,g9.planche,0,0,j>m-2?1.15:.9)}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,b=a+n+1;s>0?(M.tri(a,a+1,b+1),M.tri(a,b+1,b)):(M.tri(a,b+1,a+1),M.tri(a,b,b+1))}
   M.strand([...Array(13)].map((_,i)=>{const p=Q(i/12,1);return [p[0],p[1]+.004,s*p[2]]}),()=>.0085,0xf0b445,g9.metal,5);M.strand([...Array(13)].map((_,i)=>{const p=Q(i/12,.62);return [p[0],p[1],s*(p[2]+.003)]}),()=>.0065,0xa8302a,g9.bois,5);for(let i=0;i<5;i++){const p=Q(.24+i*.13,.80);M.box(p[0],p[1],s*(p[2]+.002),.020,.018,.006,0x2a1a12,g9.mat)}}
  M.color(0xb98a5a);{const P=[...Array(13)].map((_,i)=>Q(i/12,.90)),f=M.n;for(const p of P)for(const s of [-1,1])M.vert(p[0],p[1],s*p[2],0,1,0,p[0],s*p[2],g9.planche);for(let i=0;i<12;i++){const a=f+i*2;M.tri(a,a+1,a+3);M.tri(a,a+3,a+2)}}
  M.box(.33,.135,0,.20,.085,.135,c,g9.planche);M.box(.335,.182,0,.22,.012,.150,0xf0b445,g9.metal);for(const s of [-1,1])for(let i=0;i<3;i++)M.box(.27+i*.06,.140,s*.069,.026,.036,.004,0xffd98a,0,{glow:-.55});M.box(-.35,.165,0,.13,.06,.115,c,g9.planche);M.box(-.35,.198,0,.15,.010,.128,0xf0b445,g9.metal);M.strand([[-.42,.16,0],[-.62,.27,0]],u=>.010-.005*u,0x6a4027,g9.bois,6);M.box(.43,-.02,0,.010,.17,.030,0x5a3626,g9.bois)
  for(const [x,h,V9] of [[-.22,.50,[[.12,.24,.165],[.30,.40,.12]]],[.04,.62,[[.12,.30,.205],[.36,.52,.15]]],[.27,.46,[[.18,.34,.13]]]]){M.cyl(x,.06+h/2,0,.0085,.0055,h,0x6a4027,g9.bois,7);M.sheet([[x,.06+h+.02,0],[x,.06+h-.03,0],[x+.10,.06+h-.012,.008]],o.main,g9.etoffe);for(const [a,b,l] of V9){M.cyl(x-.012,.06+b,0,.0055,.0055,l*2.1,0x6a4027,g9.bois,6,{rx:PI/2});const nu=8,nv=5;for(const f9 of [1,-1]){M.color(0xf6ead0);const f=M.n;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu*2-1,v=j/nv,g=(1-u*u)*sin(PI*(.12+.76*v)),X=x-.016-.075*g;M.vert(X,.06+mix(a,b,v),u*l*mix(1.08,.92,v),-f9*1,f9*(.5-v)*.9*(1-u*u),-f9*u*.9,u*l,v*(b-a),g9.etoffe,0,0,.90+.1*g)}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const p=f+j*(nu+1)+i,q=p+nu+1;f9>0?(M.tri(p,p+1,q+1),M.tri(p,q+1,q)):(M.tri(p,q+1,p+1),M.tri(p,q,q+1))}}}for(const s of [-1,1])for(const q of [-1,1])M.strand([[x,.06+h*.92,0],[x+q*.055,.055,s*.085*S((x+.46)/.92)]],()=>.0022,0x4a3a2c,g9.etoffe,3)}
  M.at(.04-.098,.06+.21,0,PI/2,()=>embleme9(M,0,0,-.001,.13,o,g9.etoffe))})}
// Le dragon de bois : corps en perles enfilées, tête sculptée. Ses ailes battent (accroche.js).
function dragonBois9(M){const y=-.66,v=0xb0422c,b=0xf0c45a;for(const x of [-.20,.20])M.cyl(x,y/2+.02,0,.003,.003,-y-.06,0xc9a56b,g9.etoffe,4);M.at(0,y,0,0,()=>{for(let i=0;i<13;i++){const u=i/12,x=-.36+u*.76,q=.030+.040*sin(PI*clamp(u*1.12))*(1-.35*u);M.ball(x,.045*sin(u*5.2),.028*sin(u*4),.040,q,q,i%2?v:mixColor(v,0,.18),g9.email,10);if(i>0&&i<11)M.lathe(x,.045*sin(u*5.2)+q*.86,.028*sin(u*4),[[.010,0],[0,.034]],b,g9.email,5)}for(let i=0;i<5;i++)M.ball(.42+i*.040,.045*sin(5.2+i*.4)-.004*i,.028*sin(4+i*.4),.026,.018-.003*i,.018-.003*i,i%2?mixColor(v,0,.18):v,g9.email,7);M.sheet([[.60,.0,.0],[.70,.055,.0],[.66,0,0],[.70,-.055,0]],b,g9.email)
  M.at(-.43,.030,0,PI/2,()=>{M.ball(0,.012,0,.052,.048,.058,v,g9.email,13);M.ball(0,-.004,-.066,.034,.026,.048,v,g9.email,11);M.ball(0,-.030,-.050,.028,.011,.046,b,g9.email,9);for(const s of [-1,1]){M.ball(s*.034,.030,-.030,.014,.014,.010,0xffe08a,g9.email,8);M.ball(s*.038,.030,-.040,.005,.009,.004,0x141008,g9.mat,5);M.strand(courbe29([[s*.026,.045,.014],[s*.046,.085,.034],[s*.050,.120,.030]]),u=>.010*(1-.8*u),b,g9.corne,6);M.ball(s*.013,.012,-.108,.005,.004,.004,0x2a1410,g9.mat,5);M.strand(courbe29([[s*.020,-.005,-.100],[s*.055,-.02,-.12],[s*.075,.005,-.115]]),()=>.0025,b,g9.metal,4)}})})}
for(const [k,[name,price,kind,make,o={}]] of Object.entries(accroches9))furnishings[k]={name,price,make,size:[1,.12],shelf:kind==='mur'?'mur':'plafond',kind,...o}
//@@ ameublement.js
'use strict'
// Ameublement : une seconde fournée de meubles, de tapis et de petites pièces à poser, taillés pour la matière d'intérieur (orfevre.js).
// Repère d'ouvrage.js : face vers -z, posé sur y=0. Les étoffes prennent les couleurs portées, ou celle choisie au nuancier (teintes.js).
const coussin9=(M,x,y,z,w,h,e,c,{ry=0,rx=0,rz=0,v=true,g=null}={})=>M.at(x,y,z,ry,()=>{const n=12,m=7,l=v?g9.velours:g9.etoffe,S=q=>Math.sign(q)*abs(q)**.42;M.color(c);const f=M.n;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const a=PI*j/m,b=tau*i/n,sa=sin(a),X=S(sin(b))*sa**.45,Z=S(cos(b))*sa**.45,Y=cos(a);M.vert(X*w/2,Y*e/2*(1-.30*max(abs(X),abs(Z))**3),Z*h/2,X*.5*sa,Y*1.3,Z*.5*sa,X*w/2,Z*h/2,l)}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const q=f+j*(n+1)+i,p=q+n+1;if(j)M.tri(q,q+1,p+1);M.tri(q,p+1,p)}if(g!==null)for(const s of [-1,1])for(const t9 of [-1,1])gland9(M,s*w*.47,0,t9*h*.47,g,.75)},{rx,rz})
const pied29=(M,x,z,h,c=noyer9,r=.030)=>M.lathe(x,0,z,[[r*.55,0],[r*.95,.018],[r*.70,h*.18],[r*1.15,h*.32],[r*.62,h*.44],[r*.85,h*.72],[r*1.2,h*.90],[r*1.2,h]],c,g9.bois,10)
// Un contour découpé dans l'épaisseur : dossier, oreille de fauteuil. P : points [x, y] ; devant en z=0, dos en z=e.
const galette9=(M,P,e,c,l=g9.velours,liseret=null)=>{const n=P.length,cx=P.reduce((q,p)=>q+p[0],0)/n,cy=P.reduce((q,p)=>q+p[1],0)/n,k=.94;M.color(c);for(const [z,N] of [[0,-1],[e,1]]){const f=M.n;M.vert(cx,cy,z+N*.012,0,0,N,cx,cy,l);for(const [x,y] of P)M.vert(mix(cx,x,k),mix(cy,y,k),z,(x-cx)*.5,(y-cy)*.5,N,x,y,l);for(let i=0;i<n;i++)M.tri(f,f+1+i,f+1+(i+1)%n)}
 {const f=M.n;let L=0;for(let i=0;i<=n;i++){const [x,y]=P[i%n],[u,v]=P[(i+n-1)%n],[p,q]=P[(i+1)%n],nx=q-v,ny=u-p,d=hypot(nx,ny)||1,s=(nx*(x-cx)+ny*(y-cy))<0?-1:1;if(i)L+=hypot(x-u,y-v);for(const [w,z,g] of [[k,0,-.8],[1,e*.22,0],[1,e*.78,0],[k,e,.8]])M.vert(mix(cx,x,w),mix(cy,y,w),z,s*nx/d,s*ny/d,g,L,z,l)}for(let i=0;i<n;i++)for(let j=0;j<3;j++){const a=f+i*4+j;M.tri(a,a+4,a+5);M.tri(a,a+5,a+1)}}
 if(liseret!==null)M.strand([...P,P[0]].map(([x,y])=>[mix(cx,x,.975),mix(cy,y,.975),.004]),()=>.0075,liseret,g9.etoffe,5)}
// Une peau de bête étendue d'une pièce : le corps, les quatre pattes, le bord en mèches. w, l : demi-largeur et demi-longueur ; c, d, b : robe, échine, pattes.
const peau29=(M,w,l,c,d,b)=>{const n=52,m=8,f=M.n,G=(v,a,s)=>Math.exp(-(((v-a)/s)**4)),r=dice(9);for(let i=0;i<=n;i++){const v=mix(-.66,.80,i/n),W=(.60*clamp((v+.86)/.34)**.6*clamp((.94-v)/.30)**.8+.42*G(v,-.36,.090)+.44*G(v,.54,.095))*w;for(let j=-m;j<=m;j++){const q=j/m,bord=abs(j)===m,x=W*q*(bord?1+.05*(i%2?1:-1)+r(.03):1),patte=max(0,abs(x)/w-.52),z=(v+patte*(v<.1?-.22:.26))*l,k=clamp(abs(x)/w/.16-.35);M.color(mixColor(mixColor(d,c,k),b,clamp((abs(x)/w-.74)/.18)));M.vert(x,bord?.003:.012+.026*(1-q*q)**.6+r(.004),z,q*.8,1,0,x,z,g9.velours,0,0,.90+r(.16))}}
 for(let i=0;i<n;i++)for(let j=0;j<m*2;j++){const a=f+i*(2*m+1)+j,e=a+2*m+1;M.tri(a,a+1,e+1);M.tri(a,e+1,e)}}
const bande19=(M,x0,x1,z0,z1,y,c,o,l=g9.etoffe)=>{ // un galon à plat sur un tapis
 const lon=x1-x0>z1-z0,A=(lon?x1-x0:z1-z0)/2,B=(lon?z1-z0:x1-x0)/2,x=(x0+x1)/2,z=(z0+z1)/2;M.color(c);M.ornement=o;M.mesure(A,B);facette9(M,[[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],[0,1,0],[[x0,z0],[x1,z0],[x1,z1],[x0,z1]].map(([p,q])=>lon?[p-x,q-z]:[q-z,p-x]),l);M.demi=0;M.ornement=0}
const tapis29=(M,w,d,{fond,bord,fil,frange=0xf0e2c4,semis=null})=>{const X=w/2,Z=d/2;M.box(0,.008,0,w,.016,d,bord,g9.etoffe);bande19(M,-X+.05,X-.05,-Z+.05,Z-.05,.0175,fil,0);bande19(M,-X+.065,X-.065,-Z+.065,Z-.065,.019,bord,0);for(const s of [-1,1]){bande19(M,-X+.09,X-.09,s*(Z-.155)-.065,s*(Z-.155)+.065,.0205,fil,orn9.feuilles);bande19(M,s*(X-.155)-.065,s*(X-.155)+.065,-Z+.24,Z-.24,.0205,fil,orn9.feuilles)}bande19(M,-X+.24,X-.24,-Z+.24,Z-.24,.0215,fil,0);bande19(M,-X+.255,X-.255,-Z+.255,Z-.255,.023,fond,0);semis?.(M,X-.255,Z-.255);for(const s of [-1,1])for(let i=0,n=Math.round(d/.045);i<n;i++)M.box(s*(X+.035),.006,-Z+d*(i+.5)/n,.075,.006,d/n*.6,frange,g9.etoffe,{skip:'u',ry:.06*sin(i*7)})}
const losange29=(M,x,z,a,b,y,c,l=g9.etoffe)=>{M.color(c);facette9(M,[[x-a,y,z],[x,y,z-b],[x+a,y,z],[x,y,z+b]],[0,1,0],[[-a,0],[0,-b],[a,0],[0,b]],l)}
const tapisBlason9=(M,w,d,e)=>{ // aux couleurs portées, l'emblème au milieu, lu en entrant dans la pièce
 const o=livery(),X9=w/2-.255,Z9=d/2-.255,nx=Math.round(w/.345),nz=Math.round(d/.40);tapis29(M,w,d,{fond:o.main,bord:o.two,fil:o.hem,frange:o.hem,semis:(M,X,Z)=>{for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const x=-X+.16+i*(2*X-.32)/(nx-1),z=-Z+.16+j*(2*Z-.32)/(nz-1);if(hypot(x/(e*.68),z/(e*.62))<1)continue;losange29(M,x,z,.034,.050,.0245,o.hem)}
  if(!R.software&&armorial12.tailler(M,o.art.art,(u,v,h)=>[-u*e*.52,.0245+h*.45,-v*e*.52],{finesse:76,couche:()=>g9.etoffe}))return
  const A=o.art.art,n=A.length,q=e/n;for(let j=0;j<n;j++)for(let i=0;i<n;){if(A[j][i]!=='#'){i++;continue}let k=i;while(A[j][k]==='#')k++;M.box(-((i+k-1)/2-(n-1)/2)*q,.026,-(j-(n-1)/2)*q,(k-i)*q+.002,.010,q+.002,o.art.color,g9.etoffe,{skip:'u'});i=k}}})}
// Le râtelier : montants tournés, traverse sculptée, et les vraies armes de la forge, chacune sur son attache. L'épée pend par sa garde, les autres reposent sur la tablette.
function ratelier29(M){
 const b=noyer9,c=chene9,o=livery(),fer=0xf0b445;for(const s of [-1,1]){const x=s*.70;M.box(x,.045,0,.13,.09,.50,b,3);M.strand(courbe29([[x,.085,-.215],[x,.13,-.12],[x,.24,-.02],[x,.36,.055]]),u=>.026-.008*u,b,g9.bois,7);M.lathe(x,0,.08,[[.052,.09],[.052,.30],[.066,.322],[.066,.340],[.042,.375],[.050,.72],[.042,1.03],[.066,1.065],[.066,1.085],[.054,1.105],[.054,1.30],[.068,1.325],[.030,1.360]],b,g9.bois,9);M.lathe(x,0,.08,[[.026,1.355],[.050,1.380],[.062,1.430],[.050,1.480],[.018,1.500],[.022,1.515],[0,1.535]],fer,g9.metal,10)}
 M.box(0,1.17,.08,1.32,.12,.085,c,3);M.box(0,1.238,.075,1.34,.022,.11,b,3);M.box(0,.62,.08,1.32,.07,.06,c,3);M.box(0,.165,-.045,1.32,.045,.32,c,3);M.box(0,.195,-.196,1.32,.055,.022,b,3)
 if(M.genreDe){M.color(0xd9983a);M.ornement=orn9.entrelacs;M.mesure(.62,.040);facette9(M,[[.62,1.130,.0365],[-.62,1.130,.0365],[-.62,1.210,.0365],[.62,1.210,.0365]],[0,0,-1],[[-.62,-.04],[.62,-.04],[.62,.04],[-.62,.04]],g9.bois);M.demi=0;M.ornement=0}
 // L'épée, pointe en bas, sur deux chevilles gainées de cuir.
 arme9(M,'sword',-.40,1.315,-.055,0,.76,{fin:.2});for(const s of [-1,1]){M.cyl(-.40+s*.105,1.148,-.045,.012,.012,.17,fer,g9.metal,8,{rx:PI/2});M.ball(-.40+s*.105,1.148,-.135,.018,.018,.014,fer,g9.metal,8);M.cyl(-.40+s*.105,1.148,-.050,.016,.016,.07,0x5a2f20,g9.cuir,8,{rx:PI/2})}
 // La lance et le marteau, tenus par un collier de laiton.
 const collier=(x,y,w,z=.036)=>{M.strand(courbe29([[x-w,y,z],[x-w,y,-.045],[x-w*.6,y,-.045-w*.8],[x+w*.6,y,-.045-w*.8],[x+w,y,-.045],[x+w,y,z]],1),()=>.0085,fer,g9.metal,5);for(const s of [-1,1])M.ball(x+s*w,y,z,.016,.016,.010,fer,g9.metal,7)}
 arme9(M,'spear',-.105,.665,-.050,PI,.66,{fin:.2});collier(-.105,1.17,.046);collier(-.105,.62,.046,.048);arme9(M,'hammer',.275,.545,-.050,PI,.84,{fin:.2});collier(.275,1.17,.050)
 // L'écu rond aux couleurs portées, pendu par sa courroie devant le manche.
 M.at(.385,.60,-.120,0,()=>{for(let q=0;q<4;q++)M.lathe(0,0,0,[[.262,-.004],[.235,.010],[.150,.036],[.060,.054],[0,.058]],q%2?o.main:o.two,g9.email,6,{rx:-PI/2,from:q*PI/2,arc:PI/2});M.cyl(0,0,.012,.255,.255,.014,b,g9.planche,22,{rx:PI/2});ring3(M,0,0,-.004,.262,.017,fer,g9.metal,26,{rx:PI/2});M.lathe(0,0,0,[[.090,.044],[.082,.060],[.056,.082],[.022,.094],[0,.096]],fer,g9.metal,16,{rx:-PI/2});for(let i=0;i<8;i++){const h=(i+.5)*PI/4;M.ball(sin(h)*.222,cos(h)*.222,-.016,.013,.013,.009,0xffd77a,g9.metal,6)}
  M.strand(courbe29([[-.150,.205,.004],[-.075,.350,.055],[-.012,.520,.100],[.012,.520,.100],[.075,.350,.055],[.150,.205,.004]],2),()=>.010,0x5a2f20,g9.cuir,6,{flat:1.5});M.ball(0,.535,.098,.019,.019,.020,fer,g9.metal,8)})}
const ameublement9={ // nom, prix, [largeur, profondeur], rayon, genre, forme
 fauteuil:['Fauteuil à oreilles',120,[.88,.86],'assise','',M=>{const o=livery(),c=o.main,g=o.hem,arc=[[-.345,0],[-.352,.30],[-.345,.60]];for(let i=1;i<10;i++)arc.push([-.345+.69*i/10,.615+.155*sin(PI*i/10)**.75]);arc.push([.345,.60],[.352,.30],[.345,0])
   for(const x of [-.33,.33]){pied29(M,x,-.30,.20);M.strand(courbe29([[x,.20,.28],[x,.10,.31],[x*1.04,.0,.36]]),()=>.024,noyer9,g9.bois,7)}M.box(0,.27,-.01,.74,.15,.68,c,g9.velours,{soft:.22});if(M.genreDe){M.color(noyer9);M.ornement=orn9.oves;M.mesure(.37,.025);facette9(M,[[.37,.185,-.352],[-.37,.185,-.352],[-.37,.235,-.352],[.37,.235,-.352]],[0,0,-1],[[-.37,-.025],[.37,-.025],[.37,.025],[-.37,.025]],g9.bois);M.demi=0;M.ornement=0}coussin9(M,0,.41,-.04,.60,.62,.17,c)
   M.at(0,.36,.235,0,()=>{galette9(M,arc,.12,c,g9.velours,g);coussin9(M,0,.40,-.020,.54,.66,.13,c,{rx:PI/2});for(let i=0;i<3;i++)for(let j=0;j<3;j++)M.ball(-.15+i*.15,.22+j*.18,-.080+.012*abs(i-1)+.006*abs(j-1),.013,.013,.009,g,g9.metal,6)},{rx:.12})
   const aile=[[.10,0],[.12,.40],[.17,.72],[.10,.79],[0,.77],[-.10,.68],[-.165,.54],[-.175,.42],[-.15,.32],[-.20,.24],[-.24,0]];for(const s of [-1,1]){M.box(s*.375,.44,-.04,.11,.26,.62,c,g9.velours,{soft:.24});M.cyl(s*.378,.60,-.05,.070,.070,.62,c,g9.velours,14,{rx:PI/2});M.lathe(s*.378,.60,-.362,[[0,-.012],[.030,-.010],[.052,0],[.056,.010]],g,g9.etoffe,14,{rx:PI/2});M.ball(s*.378,.60,-.376,.012,.012,.008,g,g9.metal,7);M.at(s*.372,.40,.18,PI/2-s*.20,()=>M.at(0,0,-.035,0,()=>galette9(M,aile.map(([z,y])=>[-z,y]),.07,c,g9.velours,s>0?g:null)))}}],
 banquette:['Banquette aux coussins',130,[1.92,.76],'assise','',M=>{const o=livery();for(const x of [-.82,0,.82])for(const z of [-.26,.26])pied29(M,x,z,.22);M.box(0,.27,0,1.84,.10,.68,noyer9,g9.bois);if(M.genreDe){M.color(cheneclair9);M.ornement=orn9.entrelacs;M.mesure(.92,.040);facette9(M,[[.92,.23,-.343],[-.92,.23,-.343],[-.92,.31,-.343],[.92,.31,-.343]],[0,0,-1],[[-.92,-.04],[.92,-.04],[.92,.04],[-.92,.04]],g9.bois);M.demi=0;M.ornement=0}for(const s of [-1,1])coussin9(M,s*.45,.40,-.02,.90,.66,.18,o.main);for(const s of [-1,1])M.at(s*.91,.36,0,0,()=>{for(const z of [-.28,.28])M.strand(courbe29([[0,0,z],[s*.06,.16,z],[s*.02,.34,z],[s*.09,.42,z]]),()=>.026,noyer9,g9.bois,7);M.cyl(s*.075,.42,0,.030,.030,.60,noyer9,g9.bois,10,{rx:PI/2});for(const z of [-.31,.31])M.ball(s*.075,.42,z,.036,.036,.022,0xf0b445,g9.metal,9);M.box(s*.04,.20,0,.020,.30,.50,o.two,g9.velours,{soft:.2})});M.cyl(-.76,.555,-.02,.085,.085,.56,o.two,g9.velours,14,{rx:PI/2});for(const z of [-.30,.26])gland9(M,-.76,.555,z,o.hem,1.2);coussin9(M,.66,.60,.10,.42,.42,.16,o.two,{rx:-1.05,ry:-.25,g:o.hem});coussin9(M,.36,.58,.16,.34,.34,.14,o.hem,{rx:-1.1,ry:.2,g:o.main});coussin9(M,-.40,.59,.15,.36,.36,.14,o.main,{rx:-1.1,ry:.12,g:o.hem})}],
 coussins:['Pile de coussins',30,[.92,.92],'assise','',M=>{const o=livery();[[0,.09,0,.80,.18,o.main,.1],[.03,.245,-.02,.70,.16,o.two,.7],[-.03,.385,.02,.60,.15,o.main,.3],[.01,.515,0,.50,.14,o.hem,1.0]].forEach(([x,y,z,w,e,c,r])=>coussin9(M,x,y,z,w,w,e,c,{ry:r,g:o.hem}));coussin9(M,.34,.20,-.30,.38,.38,.14,o.two,{rx:-.85,ry:-.7,g:o.hem})}],
 chevet:['Table de chevet',38,[.52,.46],'table','',M=>{for(const x of [-.20,.20])for(const z of [-.17,.17])pied29(M,x,z,.32,chene9,.028);M.box(0,.44,0,.48,.26,.42,chene9,g9.planche);M.box(0,.585,0,.54,.035,.48,cheneclair9,g9.bois);for(const y of [.375,.50]){M.box(0,y,-.213,.42,.095,.012,cheneclair9,g9.bois);M.ball(0,y,-.228,.016,.016,.012,0xf0b445,g9.metal,8)}M.box(0,.12,0,.42,.024,.36,chene9,g9.bois);livre19(M,-.06,.132,-.02,.055,.17,.13,0x7a2420,PI/2);livre19(M,-.05,.190,-.02,.045,.16,.12,0x1f3f6c,PI/2)}],
 console_murale:['Console sculptée',95,[1.32,.46],'table','',M=>{for(const s of [-1,1]){M.strand(courbe29([[s*.58,.80,-.12],[s*.60,.62,-.19],[s*.54,.38,-.10],[s*.57,.14,-.14],[s*.60,.0,-.17]]),u=>.040-.012*sin(PI*u),noyer9,g9.bois,9);M.ball(s*.595,.70,-.18,.052,.058,.046,noyer9,g9.bois,11);acanthe9(M,s*.595,.66,-.215,PI,.9);M.box(s*.58,.40,.17,.07,.80,.06,noyer9,g9.bois)}M.strand(courbe29([[-.57,.16,-.13],[-.25,.20,-.02],[0,.23,.0],[.25,.20,-.02],[.57,.16,-.13]]),()=>.020,noyer9,g9.bois,7);M.lathe(0,.24,0,[[.020,0],[.055,.03],[.030,.07],[.045,.10],[0,.15]],0xf0b445,g9.metal,12);M.box(0,.80,0,1.24,.10,.40,noyer9,g9.bois);if(M.genreDe){M.color(0xf0b444);M.ornement=orn9.feuilles;M.mesure(.62,.038);facette9(M,[[.62,.762,-.203],[-.62,.762,-.203],[-.62,.838,-.203],[.62,.838,-.203]],[0,0,-1],[[-.62,-.038],[.62,-.038],[.62,.038],[-.62,.038]],g9.metal);M.demi=0;M.ornement=0}M.box(0,.868,0,1.32,.036,.46,0xe9e0d2,g9.email,{soft:.1})}],
 cheval_bois:['Cheval à bascule',80,[.50,1.16],'decor','',M=>{const c=0xe9dcc4,r=0xb03a2c;for(const s of [-1,1]){M.strand([...Array(11)].map((_,i)=>{const u=i/5-1;return [s*.17,.030+.135*u*u,u*.56]}),()=>.024,r,g9.bois,6);for(const [z,z2] of [[-.24,-.30],[.24,.32]])M.strand(courbe29([[s*.085,.50,z],[s*.12,.28,(z+z2)/2],[s*.165,.065,z2]]),u=>.036-.012*u,c,g9.bois,8)}for(const z of [-.36,.36])M.cyl(0,.085,z,.016,.016,.36,r,g9.bois,7,{rz:PI/2});M.ball(0,.56,.02,.130,.135,.30,c,g9.bois,16);M.strand(courbe29([[0,.57,-.18],[0,.72,-.285],[0,.85,-.335]]),u=>.108-.036*u,c,g9.bois,12);M.at(0,.885,-.375,0,()=>{M.ball(0,.0,0,.062,.075,.090,c,g9.bois,12);M.ball(0,-.050,-.100,.044,.048,.080,c,g9.bois,11);for(const s of [-1,1]){M.ball(s*.052,.012,-.042,.012,.014,.012,0x20140f,g9.email,8);M.lathe(s*.032,.060,.010,[[.018,0],[.012,.035],[0,.065]],c,g9.bois,7);M.ball(s*.020,-.058,-.172,.007,.008,.005,0x3a221a,g9.mat,6)}M.strand(courbe29([[-.056,-.010,-.055],[-.050,-.055,-.10],[0,-.075,-.135],[.050,-.055,-.10],[.056,-.010,-.055]]),()=>.007,r,g9.cuir,5)},{rx:.42,s:1.28});for(let i=0;i<10;i++){const u=i/9;M.ball(.006*(i%2?1:-1),.965-.33*u,-.285+.165*u,.028,.054,.046,0x6a4a30,g9.velours,7,{rx:-.5})}for(let i=0;i<5;i++)M.strand(courbe29([[.012*(i-2),.60,.30],[.022*(i-2),.52,.42],[.030*(i-2),.28,.44+.01*(i%2)]]),u=>.018*(1-.6*u),0x6a4a30,g9.velours,5);M.ball(0,.675,.02,.125,.045,.17,livery().main,g9.velours,13);M.lathe(0,.69,-.10,[[.02,0],[.055,.03],[.030,.055]],r,g9.cuir,10);for(const s of [-1,1]){M.strand([[s*.115,.66,.0],[s*.145,.48,.0]],()=>.008,r,g9.cuir,4,{flat:1.8});M.lathe(s*.150,.445,0,[[.030,-.006],[.036,0],[.030,.006]],0xf0b445,g9.metal,11,{rz:PI/2})}}],
 pommes:['Baril de pommes',26,[.70,.70],'decor','',M=>{for(let i=0;i<14;i++)M.lathe(0,0,0,[[.235,0],[.295,.17],[.300,.30],[.285,.48]],mixColor(0x9a6a3c,i%3?0x6a4027:0xc08a50,.12*(i%4)),g9.bois,1,{from:tau*(i+.02)/14,arc:tau*.96/14});for(const y of [.07,.40])M.lathe(0,y,0,[[.262+y*.075,-.022],[.278+y*.075,-.020],[.282+y*.075,.020],[.262+y*.075,.022]],fer29,g9.metal,20);M.disc(0,.40,0,.28,0x4a3020,g9.mat,14);const r=dice(17),C=[0xc8302c,0xd84a34,0x9ab83c,0xe0a83a];for(let i=0;i<19;i++){const a=i*2.4,q=.058*sqrt(i)*1.0,h=.47+.085*(1-(q/.25)**2);M.ball(sin(a)*q,h,cos(a)*q,.058,.053,.058,C[floor(r(4))],g9.email,9);M.strand([[sin(a)*q,h+.045,cos(a)*q],[sin(a)*q+.008,h+.072,cos(a)*q]],()=>.004,0x5a3626,g9.bois,3)}M.ball(.31,.050,-.24,.055,.050,.055,0xc8302c,g9.email,9)}],
 lion:['Lion de pierre',150,[.62,1.02],'decor','',M=>{const c=0xd2c4aa,e=0xc4b496,p=g9.pierre;M.box(0,.07,0,.58,.14,.98,0xb9a88c,p);M.box(0,.155,0,.50,.03,.90,0xcdbda0,p);M.at(0,.17,0,0,()=>{M.ball(0,.21,.16,.155,.17,.27,c,p,16);M.ball(0,.32,-.12,.160,.22,.16,c,p,15);for(const s of [-1,1]){M.ball(s*.115,.13,.26,.085,.125,.14,c,p,12);M.ball(s*.13,.035,.14,.050,.036,.11,c,p,10);M.strand(courbe29([[s*.095,.32,-.18],[s*.10,.16,-.25],[s*.10,.03,-.27]]),u=>.062-.016*u,c,p,10);M.ball(s*.10,.032,-.315,.052,.034,.070,c,p,10);for(let i=-1;i<=1;i++)M.ball(s*.10+i*.025,.026,-.375,.014,.018,.018,c,p,6)}
   // la crinière : deux rangs de mèches autour de la face, et le jabot
   for(let i=0;i<13;i++){const a=(i-6)*.44,x=sin(a),y=cos(a);M.strand(courbe29([[x*.085,.590+y*.085,-.255],[x*.170,.585+y*.165,-.225],[x*.215,.560+y*.190,-.120]],2),u=>.043*(1-.62*u),i%2?c:e,p,6)}for(let i=0;i<11;i++){const a=(i-5)*.50+.02,x=sin(a),y=cos(a);M.strand(courbe29([[x*.12,.560+y*.12,-.15],[x*.215,.520+y*.185,-.085],[x*.225,.430+y*.170,.020]],2),u=>.050*(1-.60*u),i%2?e:c,p,6)}for(let i=0;i<7;i++){const x=(i-3)/3;M.strand(courbe29([[x*.10,.48-.02*abs(x),-.235],[x*.12,.38,-.285],[x*.085,.255+.05*abs(x),-.285]],2),u=>.040*(1-.58*u),i%2?c:e,p,6)}
   M.ball(0,.590,-.215,.110,.118,.100,c,p,14);M.ball(0,.548,-.300,.066,.052,.058,c,p,12);M.ball(0,.510,-.292,.044,.026,.044,c,p,9);M.lathe(0,.566,-.352,[[0,-.006],[.026,0],[.018,.016],[0,.018]],0x9c8c72,p,8,{sz:.6});M.box(0,.530,-.352,.005,.028,.008,0x8a7a60,p);for(const s of [-1,1]){M.ball(s*.030,.536,-.338,.032,.022,.026,c,p,9);M.ball(s*.048,.622,-.300,.019,.015,.012,0x7c6c54,p,8);M.ball(s*.050,.648,-.302,.036,.013,.020,c,p,8,{rz:-s*.35});M.ball(s*.100,.712,-.205,.034,.038,.020,c,p,9,{rz:-s*.4});M.ball(s*.100,.708,-.222,.018,.022,.010,0xa8987c,p,7,{rz:-s*.4})}
   M.strand(courbe29([[0,.10,.42],[.16,.06,.47],[.24,.05,.32],[.22,.10,.16]]),()=>.022,c,p,7);for(let i=0;i<5;i++){const a=i*tau/5;M.strand([[.22,.10,.16],[.22+sin(a)*.030,.125+cos(a)*.026,.11],[.22+sin(a)*.014,.13+cos(a)*.012,.045]],u=>.021*(1-.6*u),c,p,5)}})}],
 // ---- Petites pièces, au sol ou sur une table ----
 bougeoir:['Bougeoir à trois branches',26,[.34,.20],'decor','petit',M=>{const c=0xf0b445;M.lathe(0,0,0,[[.075,0],[.070,.012],[.030,.022],[.014,.050],[.022,.070],[.012,.095],[.012,.150],[.022,.165],[.014,.180]],c,g9.metal,14);for(const s of [-1,1]){M.strand(courbe29([[0,.150,0],[s*.055,.125,0],[s*.100,.150,0],[s*.105,.190,0]]),()=>.0075,c,g9.metal,6);bobeche9(M,s*.105,.200,0,c,.028);bougie9(M,s*.105,.214,0,.085,.012)}bobeche9(M,0,.190,0,c,.030);bougie9(M,0,.204,0,.115,.013)}],
 oeuf:['Œuf de dragon',95,[.34,.34],'decor','petit',M=>{const r=dice(7);for(let i=0;i<34;i++){const a=i*2.4,q=.085+r(.055),y=.012+r(.045);M.strand(courbe29([[sin(a)*q,y,cos(a)*q],[sin(a+.55)*q*1.05,y+r(.015),cos(a+.55)*q*1.05],[sin(a+1.1)*q,y,cos(a+1.1)*q]]),()=>.0055,i%3?0xb98a4c:0x8a6236,g9.etoffe,4)}const R9=y=>.093*sqrt(max(0,1-((y-.100)/(y>.1?.140:.108))**2));M.at(0,.030,0,0,()=>{M.lathe(0,0,0,[...Array(13)].map((_,i)=>{const y=-.008+.248*i/12;return [R9(y),y]}),0x14493c,g9.email,18);for(let j=0;j<11;j++){const y=.004+j*.0212,m=max(5,Math.round(tau*R9(y)/.034)),h=.0225;for(let i=0;i<m;i++){const a=(i+(j%2)*.5)*tau/m,w=PI/m*1.06,P=[[a,R9(y+h*.8)+.001,y+h*.8],[a-w,R9(y)+.0025,y+.002],[a+w,R9(y)+.0025,y+.002],[a,R9(max(-.004,y-h))+.0085,y-h],[a,R9(y)+.0085,y-.004]].map(([b,q,t9])=>[sin(b)*q,t9,cos(b)*q]),n0=M.n;M.color([0x2a8a6e,0x33a07e,0x217a62,0x3fb08a][(i*3+j)%4]);P.forEach(([u,v,t9],l)=>M.vert(u,v,t9,sin(a+(l===1?-.55:l===2?.55:0)),(v-.10)*4+(l===3?-.5:l===0?.5:0),cos(a+(l===1?-.55:l===2?.55:0)),l*.01,v,g9.email,0,0,l===4?1.12:l===3?1:.72));for(const [q,t9] of [[0,1],[0,2],[1,3],[2,3]])M.tri(n0+q,n0+t9,n0+4)}}},{rz:.12})}],
 bouquet_champs:['Bouquet des champs',16,[.26,.26],'decor','petit',M=>{const r=dice(31);M.lathe(0,0,0,[[.038,0],[.060,.035],[.056,.085],[.030,.125],[.040,.145],[.034,.145]],0xe9dcc0,g9.email,14);for(const y of [.055,.075])M.lathe(0,y,0,[[.0585,-.003],[.0605,0],[.0585,.003]],0x2f5f9a,g9.email,14);const C=[0xe8483f,0x3f6fc8,0xfff6e0,0xf6c244,0xe8483f,0x8a5fc9];for(let i=0;i<13;i++){const a=i*2.4,q=.020+.0085*i,x=sin(a)*q,z=cos(a)*q,y=.26+r(.08)-.006*i;M.strand(courbe29([[sin(a)*.010,.13,cos(a)*.010],[x*.55,.20,z*.55],[x,y,z]]),()=>.0025,0x5f8f3f,g9.feuille,4);M.at(x,y,z,a,()=>fleur9(M,0,0,0,.030,C[i%6],0xffd35a,i%2?6:5),{rx:PI/2+.40+q*3.2})}for(let i=0;i<9;i++)M.at(0,.14,0,i*2.4,()=>foliole9(M,0,0,-.012,0,.12,.012,i%2?0x5f9a45:0x79ad52),{rx:-.5})}],
 coupe:['Coupe du vainqueur',75,[.26,.22],'decor','petit',M=>{const c=0xffcf5a;M.box(0,.022,0,.15,.044,.15,0x2a2024,g9.bois);M.box(0,.024,-.077,.09,.022,.003,c,g9.metal);M.lathe(0,.044,0,[[.060,0],[.056,.012],[.018,.036],[.014,.080],[.026,.092],[.018,.104],[.070,.150],[.088,.215],[.086,.262],[.092,.268],[.082,.268],[.074,.20]],c,g9.metal,20);for(const s of [-1,1])M.strand(courbe29([[s*.078,.310,0],[s*.128,.325,0],[s*.134,.255,0],[s*.074,.205,0]]),()=>.0075,c,g9.metal,6);M.lathe(0,.195,0,[[.0805,-.005],[.0865,0],[.0825,.005]],0x2f6fc0,g9.email,20);for(let i=0;i<6;i++){const a=i*PI/3;M.ball(sin(a)*.084,.225,cos(a)*.084,.010,.010,.006,i%2?0xc8302c:0x2f8a5a,g9.email,6,{ry:a})}}],
 boule:['Boule de voyante',60,[.26,.26],'decor','petit',M=>{for(let i=0;i<3;i++){const a=i*tau/3;M.strand(courbe29([[sin(a)*.10,.008,cos(a)*.10],[sin(a)*.075,.040,cos(a)*.075],[sin(a)*.050,.062,cos(a)*.050],[sin(a)*.070,.088,cos(a)*.070]]),()=>.009,0xf0b445,g9.metal,6);M.ball(sin(a)*.104,.012,cos(a)*.104,.014,.012,.014,0xffd77a,g9.metal,7)}M.lathe(0,.052,0,[[.060,-.006],[.068,0],[.060,.006]],0xf0b445,g9.metal,16);M.ball(0,.160,0,.100,.100,.100,0x6a4a9a,g9.email,22);M.ball(.020,.165,-.018,.040,.030,.034,0xb48aff,0,9,{glow:-.55})}],
 // ---- Tapis ----
 tapis_orient:['Tapis d’Orient',130,[2.55,1.75],'mur','tapis',M=>tapis29(M,2.40,1.70,{fond:0x8a2420,bord:0x1f3564,fil:0xe0b45a,semis:(M,X,Z)=>{losange29(M,0,0,.62,.44,.0245,0x1f3564);losange29(M,0,0,.56,.39,.0255,0xe0b45a);losange29(M,0,0,.53,.365,.0265,0xa8382c);losange29(M,0,0,.34,.23,.0275,0x1f3564);losange29(M,0,0,.20,.135,.0285,0xf0dcae);for(const s of [-1,1])for(const q of [-1,1]){losange29(M,s*(X-.12),q*(Z-.10),.17,.13,.0245,0x1f3564);losange29(M,s*(X-.12),q*(Z-.10),.11,.085,.0255,0xe0b45a)}for(let i=0;i<14;i++){const u=-X+.32+i*(2*X-.64)/13;for(const q of [-1,1])if(abs(u)>.16)losange29(M,u,q*(Z-.10),.030,.045,.0245,i%2?0xe0b45a:0x5f8fb0)}}})],
 tapis_blason:['Grand tapis à ton blason',150,[2.55,1.95],'mur','tapis',M=>tapisBlason9(M,2.40,1.90,.92)],
 tapis_prairie:['Tapis mille-fleurs',140,[2.3,1.6],'mur','tapis',M=>{tapis29(M,2.16,1.54,{fond:0x1f4a3a,bord:0x5a1c24,fil:0xe6c070});if(M.genreDe){const X=.825,Z=.515;M.color(0x1f4a3a);facette9(M,[[-X,.0245,-Z],[X,.0245,-Z],[X,.0245,Z],[-X,.0245,Z]],[0,1,0],[[X,1.05+Z],[-X,1.05+Z],[-X,1.05-Z],[X,1.05-Z]],g9.prairie)}}],
 peau_loup:['Peau de loup gris',85,[1.35,1.95],'mur','tapis',M=>{const c=0x8e8e92,d=0x5a5b62,b=0xcfccc4;peau29(M,.66,.82,c,d,b);M.at(0,0,.02,0,()=>{M.ball(0,.070,-.66,.135,.085,.14,c,g9.velours,14);M.ball(0,.085,-.62,.085,.080,.10,d,g9.velours,11);M.ball(0,.050,-.81,.062,.048,.090,b,g9.velours,11);M.ball(0,.066,-.895,.024,.018,.018,0x1c1814,g9.email,8);for(const s of [-1,1]){M.ball(s*.085,.050,-.735,.060,.045,.060,b,g9.velours,9);M.lathe(s*.085,.120,-.60,[[.044,0],[.028,.050],[0,.095]],d,g9.velours,8,{rz:-s*.25});M.lathe(s*.085,.122,-.612,[[.028,0],[.018,.045],[0,.078]],0xb9a8a0,g9.velours,7,{rz:-s*.25});M.ball(s*.056,.105,-.765,.015,.012,.010,0xf0c040,g9.email,8);M.ball(s*.056,.106,-.774,.006,.009,.005,0x15161c,g9.email,6)}});M.strand(courbe29([[0,.024,.62],[.05,.034,.80],[.10,.030,.92],[.07,.022,1.02]]),u=>.030+.055*sin(PI*min(1,u*.85+.12)),d,g9.velours,9,{flat:1.4})}],
}
for(const [k,[name,price,size,shelf,kind,make]] of Object.entries(ameublement9))furnishings[k]={name,price,make,size,shelf,kind}
//@@ merveilles.js
'use strict'
// Trente-quatre objets de plus pour la maison et la cour : grandes pièces de salon, mécaniques qui bougent, vaisselle, jeux, et de quoi faire de la cour un jardin.
// Même repère qu'ouvrage.js : face vers -z, posé sur y=0 ; un accroché est centré sur son clou, dos au mur en z=0 ; un suspendu a son crochet en y=0.
const or12=0xf0b445,orclair12=0xffd76a,faience12=0xf4f1e6,bleu12=0x2c57a0,ebene12=0x2a2024
// Un bandeau ciselé, posé sur une face qui regarde vers -z.
const frise12=(M,x,y,z,w,h,o,c=or12,l=0)=>{if(!M.genreDe){M.box(x,y,z+.004,w,h,.008,c,4);return}const X=w/2,H=h/2;M.color(c);M.ornement=o;M.mesure(X,H);facette9(M,[[x-X,y-H,z],[x+X,y-H,z],[x+X,y+H,z],[x-X,y+H,z]],[0,0,-1],[[-X,-H],[X,-H],[X,H],[-X,H]],l||g9.metal);M.ornement=0;M.demi=0}
// Le même, enroulé sur un tambour.
const ceinture12=(M,x,y,z,r,h,o,c=or12,n=16)=>{if(!M.genreDe){M.lathe(x,y,z,[[r,-h/2],[r,h/2]],c,4,n);return}const l=r*PI/n,H=h/2;for(let i=0;i<n;i++){const a=i*tau/n,b=a+tau/n,N=q=>[sin(q),0,-cos(q)],p=(q,e)=>[x+sin(q)*r,y+e,z-cos(q)*r];M.color(c);M.ornement=o;M.mesure(l,H);facette9(M,[p(a,-H),p(b,-H),p(b,H),p(a,H)],[N(a),N(b),N(b),N(a)],[[-l,-H],[l,-H],[l,H],[-l,H]],g9.metal)}M.ornement=0;M.demi=0}
const panneau12=(M,x,y,z,w,h,c)=>{M.box(x,y,z,w,h,.020,mixColor(c,0,.12),3);M.box(x,y,z-.012,w-.10,h-.10,.014,mixColor(c,0xffffff,.10),3);M.box(x,y,z-.020,w-.17,h-.17,.008,c,3)}
const poly12=(M,P,y,ny,c,l,k=1)=>{M.color(c);const n=P.length,x=P.reduce((q,p)=>q+p[0],0)/n,z=P.reduce((q,p)=>q+p[1],0)/n;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];facette9(M,[[x,y,z],[a[0],y,a[1]],[b[0],y,b[1]]],[0,ny,0],[[z,x],[a[1],a[0]],[b[1],b[0]]],l,k)}}
// Une feuille ovale, pliée sur sa nervure, la pointe qui retombe. p : le pied, d : vers la pointe, n : le dessus ; l et w : longueur et demi-largeur.
const feuille12=(M,p,d,n,l,w,c,k=1,o=0,g=g9.feuille)=>{const s=[d[1]*n[2]-d[2]*n[1],d[2]*n[0]-d[0]*n[2],d[0]*n[1]-d[1]*n[0]],L=o?[[0,0,-.12,.60],[.17,.66,-.05,.86],[.45,1,.05,.99],[.76,.66,.20,1.05],[1,0,.36,1.14]]:[[0,0,-.12,.60],[.27,.86,0,.92],[.66,.88,.16,1.02],[1,0,.34,1.14]];M.color(c);for(const e of [-1,1]){const m=M.n;for(const [u,v,t9,j] of L){const h=v*w*.36-.20*u*u*l,N=q=>n[q]-e*s[q]*.34+d[q]*t9;M.vert(p[0]+d[0]*u*l+s[0]*v*e*w+n[0]*h,p[1]+d[1]*u*l+s[1]*v*e*w+n[1]*h,p[2]+d[2]*u*l+s[2]*v*e*w+n[2]*h,N(0),N(1),N(2),u*l,v*w,g,0,0,k*j)}for(let i=1;i<L.length-1;i++)M.tri(m,m+i,m+i+1)}}
// Une assiette, un gobelet, une miche : la vaisselle des tables dressées.
// Un rang de livres simples : un dos de cuir, deux filets d'or.
const livres12=(M,x0,x1,y,z,r)=>{let x=x0;while(x<x1-.03){const e=r(.028,.050),h=r(.19,.285),p=r()<.08&&x>x0+.1?.12:0,c=reliures9[floor(r(8))];if(x+e>x1)break;M.at(x+e/2,y,z,0,()=>{M.box(0,h/2,0,e*.95,h,.17,c,g9.cuir,{skip:'bu',soft:.30});for(const q of [.18,.80])M.box(0,h*q,-.0855,e*.97,.008,.004,or12,g9.metal,{skip:'bulrt'})},{rz:p});x+=e+(p?.026:.001)}}
const coupelle12=(M,x,y,z,r,c=or12)=>M.lathe(x,y,z,[[r*.35,-.008],[r,.002],[r*.95,.008],[r*.40,.004]],c,g9.metal,10)
const assiette12=(M,x,y,z,r,c=0xd8dde6,l=g9.metal)=>M.lathe(x,y,z,[[r*.55,0],[r*.62,.004],[r,.014],[r*.98,.018],[r*.60,.008],[0,.006]],c,l,12)
const gobelet12=(M,x,y,z,c=0xd8dde6)=>M.lathe(x,y,z,[[.026,0],[.028,.006],[.022,.014],[.030,.058],[.033,.080],[.029,.080],[.024,.030],[0,.026]],c,g9.metal,10)
const miche12=(M,x,y,z,w,h,d,ry=0)=>M.at(x,y,z,ry,()=>{M.ball(0,h*.42,0,w,h*.62,d,0xc98540,g9.mat,11,{shade:.3});for(let i=-1;i<=1;i++)M.box(i*w*.42,h*.98-abs(i)*.012,0,w*.10,.008,d*1.0,0xf0cf94,g9.mat,{ry:.5,soft:.3})})
// ---- Ce qui brûle : une flamme de chandelle par point, toutes dans un seul appel -----------------------------------------------
let chandelle12=null
function flammes12(g,L,h=.052){ // L : [x,y,z]
 if(!layered||R.software)return null;const n=L.length,P=new Float32Array(n*12),Q=new Float32Array(n*12),I=[];L.forEach(([x,y,z,k=1],i)=>{for(let j=0;j<4;j++){P.set([x,y,z],(i*4+j)*3);Q.set([[-1,1,1,-1][j]*h*.62*k,[-.16,-.16,1,1][j]*h*1.6*k,i*.37+x*3],(i*4+j)*3)}I.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3)})
 const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('coin',new T.BufferAttribute(Q,3));G.setIndex(I);G.computeBoundingSphere();G.boundingSphere.radius+=.2
 chandelle12??=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uTemps:airs.uTime},vertexShader:'attribute vec3 coin;uniform float uTemps;varying vec2 q;varying float g;void main(){g=coin.z;vec3 D=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));vec4 w=modelMatrix*vec4(position,1.);w.xyz+=D*coin.x+vec3(0.,coin.y,0.);w.xyz+=normalize(cameraPosition-w.xyz)*.02;q=vec2(sign(coin.x),coin.y>0.?1.:-.1);gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:'uniform float uTemps;varying vec2 q;varying float g;void main(){float T=uTemps*1.6+g*17.,y=(q.y+.1)/1.1,x=q.x+.34*y*y*(sin(T*3.1)+.6*sin(T*7.3+g*5.))*.5,h=.80+.10*sin(T*5.1)+.06*sin(T*11.7+g),v=y/h,w=.30*sqrt(max(0.,v))*pow(max(0.,1.-v),.62)*2.1,d=1.-abs(x)/max(w,.001);float a=smoothstep(0.,.45,d)*step(v,1.),c=smoothstep(.25,.9,d)*smoothstep(.95,.2,v);vec3 k=mix(vec3(1.,.34,.05),vec3(1.,.86,.52),c);k=mix(k,vec3(.18,.32,1.),smoothstep(.22,.02,v)*.7);float o=exp(-(x*x*2.2+(y-.42)*(y-.42)*5.))*.26*smoothstep(1.,.35,abs(q.x))*smoothstep(0.,.30,y)*smoothstep(1.,.62,y);gl_FragColor=vec4(k*a*1.25+vec3(1.,.55,.18)*o,1.);\n#include <colorspace_fragment>\n}'})
 const m=new T.Mesh(G,chandelle12);m.renderOrder=5;g.add(m);return m}
// Un filet de fumée qui monte, tordu par l'air.
let brume12=null
function fumee12(g,x,y,z,h=.5,l=.10){if(!layered||R.software)return null;const G=new T.PlaneGeometry(1,1);brume12??=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uTemps:airs.uTime,uVoile:ciel.commun.uVoile},vertexShader:'varying vec2 q;void main(){q=uv;vec4 o=modelMatrix*vec4(0.,0.,0.,1.);float H=length(modelMatrix[1].xyz),L=length(modelMatrix[0].xyz);vec3 D=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));gl_Position=projectionMatrix*viewMatrix*vec4(o.xyz+D*position.x*L+vec3(0.,uv.y*H,0.),1.);}',
  fragmentShader:'uniform float uTemps;uniform sampler2D uVoile;varying vec2 q;void main(){float y=q.y,n=texture2D(uVoile,vec2(q.x*.18,y*.35-uTemps*.09)).r,x=(q.x-.5)*2.+(n-.5)*1.5*y+.50*sin(y*6.-uTemps*1.2)*y+.16*sin(y*15.-uTemps*2.3)*y,w=.16+.46*y,a=smoothstep(w,0.,abs(x))*smoothstep(0.,.10,y)*pow(1.-y,1.3)*(.35+.65*n);gl_FragColor=vec4(vec3(.86,.87,.92),a*.42);\n#include <colorspace_fragment>\n}'})
 const m=new T.Mesh(G,brume12);m.position.set(x,y,z);m.scale.set(l,h,1);m.frustumCulled=false;m.renderOrder=5;g.add(m);return m}
// L'eau : une nappe qui frise, des filets qui tombent. type 0 : à plat, 1 : en chute.
let onde12=null
function eau12(g,faces){if(!layered||R.software)return null;const P=[],U=[],I=[];for(const {p,t9=0,u=[[0,0],[1,0],[1,1],[0,1]]} of faces){const n=P.length/3;p.forEach((q,i)=>{P.push(...q);U.push(...u[i],t9)});for(let i=1;i<p.length-1;i++)I.push(n,n+i,n+i+1)}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('cours',new T.Float32BufferAttribute(U,3));G.setIndex(I);G.computeBoundingSphere()
 onde12??=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{uTemps:airs.uTime,uVoile:ciel.commun.uVoile,uJourC:interieur.u.uJourC},vertexShader:'attribute vec3 cours;varying vec3 q;varying vec3 v;void main(){q=cours;v=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float uTemps;uniform sampler2D uVoile;varying vec3 q,v;void main(){if(q.z>.5){float n=texture2D(uVoile,vec2(q.x*.22,q.y*.5-uTemps*.9)).r,m=texture2D(uVoile,vec2(q.x*.5+.3,q.y*.9-uTemps*1.4)).g,a=smoothstep(0.,.18,q.x)*smoothstep(1.,.82,q.x)*(.30+.55*n);gl_FragColor=vec4(mix(vec3(.45,.72,.86),vec3(1.),smoothstep(.5,.75,m)),a);}else{vec2 p=q.xy;float n=texture2D(uVoile,p*.6+uTemps*.03).r,m=texture2D(uVoile,p*1.3-uTemps*.045).g,r=length(p),o=sin(r*26.-uTemps*4.)*exp(-r*2.6),f=pow(1.-abs(normalize(v).y),3.);vec3 c=mix(vec3(.05,.22,.28),vec3(.22,.55,.62),.45*n+.25*m);c+=vec3(.75,.88,.92)*(smoothstep(.62,.72,.5*n+.5*m+.10*o)*.38+f*.45);gl_FragColor=vec4(c,.84);}\n#include <colorspace_fragment>\n}'})
 const m=new T.Mesh(G,onde12);m.renderOrder=3;g.add(m);return m}
const nappe12=(x,y,z,r,n=18)=>({p:Array.from({length:n},(_,i)=>[x+sin(i*tau/n)*r,y,z-cos(i*tau/n)*r]),u:Array.from({length:n},(_,i)=>[sin(i*tau/n)*r,cos(i*tau/n)*r])})
// Un filet d'eau en arc, de A vers B, large de w.
const filet12=(A,B,w,creux=.10,n=5)=>{const L=[],dx=B[0]-A[0],dz=B[2]-A[2],l=hypot(dx,dz)||1,X=-dz/l*w/2,Z=dx/l*w/2,at=u=>{const y=A[1]+(B[1]-A[1])*u*u+creux*4*u*(1-u)*.5;return [A[0]+dx*u,y,A[2]+dz*u]};for(let i=0;i<n;i++){const a=at(i/n),b=at((i+1)/n);L.push({p:[[a[0]-X,a[1],a[2]-Z],[a[0]+X,a[1],a[2]+Z],[b[0]+X,b[1],b[2]+Z],[b[0]-X,b[1],b[2]-Z]],u:[[0,i/n],[1,i/n],[1,(i+1)/n],[0,(i+1)/n]],t9:1})}return L}
// Du verre mince : un reflet qui glisse, presque rien au milieu.
let cristal12=null
const verre12=(g,G)=>{if(!layered||R.software)return null;cristal12??=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{},vertexShader:'varying vec3 n,v;void main(){n=normalize(mat3(modelMatrix)*normal);v=normalize((modelMatrix*vec4(position,1.)).xyz-cameraPosition);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 n,v;void main(){float f=1.-abs(dot(normalize(n),normalize(v))),a=.05+.55*pow(f,3.);vec3 r=reflect(normalize(v),normalize(n));float s=smoothstep(.93,.985,dot(r,normalize(vec3(-.4,.75,-.55))));gl_FragColor=vec4(mix(vec3(.72,.86,.94),vec3(1.),s),a+s*.75);\n#include <colorspace_fragment>\n}'});const m=new T.Mesh(G,cristal12);m.renderOrder=4;g.add(m);return m}
const pres12=(r,o,d)=>!!r&&hypot(here.x-r.x-o.x,here.z-r.z-o.z)<d
// ---- Les objets : nom, prix, [largeur, profondeur], rayon, genre, forme, options --------------------------------------------------
const ouvrages12={
 grande_biblio:['Bibliothèque à l’échelle',280,[2.24,.70],'range','',M=>{const c=0x5a3422,c2=0x74492e,r=dice(411),z=.165;M.box(0,.05,z,2.18,.10,.36,mixColor(c,0,.2),3);M.box(0,1.28,.335,2.10,2.36,.02,mixColor(c,0,.3),11,{skip:'b'});for(const x of [-1.05,-.35,.35,1.05])M.box(x,1.28,z,.055,2.36,.34,c,3);for(const x of [-1.05,-.35,.35,1.05])colonnette11(M,x,.67,2.36,z-.185,c2,.024)
   for(let i=0;i<3;i++){const x=(i-1)*.70;panneau12(M,x,.36,z-.165,.62,.50,c2);M.ball(x+.23,.36,z-.198,.017,.017,.012,or12,g9.metal,8)}M.box(0,.645,z-.02,2.20,.045,.42,c2,3);frise12(M,0,.612,z-.1805,2.10,.020,orn9.godrons)
   for(let j=0;j<4;j++){const y=.668+j*.435;if(j){M.box(0,y-.014,z,2.06,.026,.32,c2,3);frise12(M,0,y-.014,z-.1615,2.04,.018,orn9.perles)}for(let i=0;i<3;i++){const x0=(i-1)*.70-.315,x1=x0+.63,q=(i+j*2)%5;if(q===3){M.ball(x0+.13,y+.115,z-.02,.085,.085,.085,0x3f7fa8,g9.email,14);M.lathe(x0+.13,y,z-.02,[[.055,0],[.018,.018],[.012,.034]],or12,g9.metal,10);ring3(M,x0+.13,y+.115,z-.02,.098,.005,or12,g9.metal,18,{rx:1.2});livres12(M,x0+.27,x1,y,z-.02,r)}else if(q===1){livres12(M,x0,x1-.24,y,z-.02,r);for(const [a,b] of [[0,0],[.052,0],[.026,.044]]){M.lathe(x1-.16+a,y+.026+b,z-.02,[[.010,-.098],[.024,-.100],[.024,.100]],0xf0e0b8,g9.mat,9,{rx:PI/2});M.lathe(x1-.16+a,y+.026+b,z-.05,[[.0252,-.006],[.0252,.006]],0xb01f2e,g9.etoffe,9,{rx:PI/2})}}else livres12(M,x0,x1,y,z-.02,r)}}
   M.box(0,2.44,z-.02,2.22,.055,.42,c2,3);M.box(0,2.49,z-.03,2.24,.04,.44,mixColor(c2,0xffffff,.12),3);frise12(M,0,2.443,z-.2315,2.18,.034,orn9.oves);for(const x of [-1.0,1.0])M.lathe(x,2.51,z,[[.05,0],[.055,.03],[.025,.05],[.065,.11],[.055,.17],[.018,.20],[.026,.225],[0,.25]],or12,g9.metal,12);rosace11(M,0,2.60,z-.10,.085,0xb98350);
   // L'échelle de laiton et de noyer roule sur sa tringle.
   M.cyl(0,2.13,-.075,.011,.011,2.12,or12,g9.metal,8,{rz:PI/2});for(const x of [-1.05,0,1.05])M.strand([[x,2.13,-.075],[x,2.13,-.02]],()=>.010,or12,g9.metal,6);M.at(.52,1.10,-.190,0,()=>{for(const s of [-1,1]){M.box(s*.175,0,0,.036,2.18,.050,0x7a4a2c,3);M.strand([[s*.175,1.02,.0],[s*.175,1.10,.02],[s*.175,1.06,.05]],()=>.009,or12,g9.metal,6)}for(let i=0;i<7;i++)M.box(0,-.92+i*.29,0,.33,.024,.056,0x8f5c38,3)},{rx:.108});for(const s of [-1,1])M.lathe(.52+s*.175,.034,-.312,[[.030,-.012],[.034,0],[.030,.012]],or12,g9.metal,12,{rz:PI/2})}],
 clavecin:['Clavecin peint',340,[1.16,1.66],'decor','',M=>{const c=0x2f5a4e,c2=0x9c2f2a,S=[[-.52,-.76],[.52,-.76],[.52,-.10],[.47,.06],[.33,.22],[.16,.38],[.02,.56],[-.10,.74],[-.20,.79],[-.52,.79]],y0=.62,y1=.86,n=S.length;poly12(M,S,y0,-1,0x5a3422,g9.planche,.6);const P=S.map(p=>[p[0]*.965-.003,p[1]*.97]);poly12(M,P.map(p=>[p[0],max(p[1],-.42)]),.805,1,0xd9a868,g9.planche)
   for(let i=0;i<n;i++){const a=S[i],b=S[(i+1)%n],l=hypot(b[0]-a[0],b[1]-a[1]),N=[(b[1]-a[1])/l,0,-(b[0]-a[0])/l],k=i?1:0;if(!i)continue;M.color(c);facette9(M,[[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]]],N,[[0,0],[l,0],[l,.24],[0,.24]],g9.email);for(const [e,h] of [[y0+.022,.007],[y1-.020,.007]]){M.color(or12);facette9(M,[[a[0]+N[0]*.002,e-h,a[1]+N[2]*.002],[b[0]+N[0]*.002,e-h,b[1]+N[2]*.002],[b[0]+N[0]*.002,e+h,b[1]+N[2]*.002],[a[0]+N[0]*.002,e+h,a[1]+N[2]*.002]],N,[[0,0],[l,0],[l,.01],[0,.01]],g9.metal)}const A=P[i],B=P[(i+1)%n];M.color(0x7a4a2c);facette9(M,[[a[0],y1,a[1]],[b[0],y1,b[1]],[B[0],y1,B[1]],[A[0],y1,A[1]]],[0,1,0],[[0,0],[l,0],[l,.02],[0,.02]],g9.bois);facette9(M,[[A[0],.80,A[1]],[B[0],.80,B[1]],[B[0],y1,B[1]],[A[0],y1,A[1]]],[-N[0],0,-N[2]],[[0,0],[l,0],[l,.05],[0,.05]],g9.bois,.7)}
   // Le clavier : marches de noyer, feintes d'os, joues sculptées.
   M.box(0,.655,-.68,1.02,.07,.17,c,g9.email);M.box(0,.70,-.665,.90,.022,.15,0x3a2218,3);for(let i=0;i<22;i++){M.box(-.42+i*.0400,.716,-.672,.0365,.016,.135,ebene12,3,{skip:'ub'});if(![2,6].includes(i%7))M.box(-.40+i*.0400,.728,-.648,.017,.014,.085,0xf2ead6,g9.corne,{skip:'u'})}for(const s of [-1,1])M.box(s*.486,.74,-.67,.068,.13,.17,c,g9.email);M.box(0,.755,-.575,.92,.11,.020,0x7a4a2c,3);frise12(M,0,.765,-.586,.88,.040,orn9.feuilles)
   // La rosace et les cordes.
   M.lathe(.12,.807,-.02,[[.075,0],[.070,.004],[.052,.002]],or12,g9.metal,18);M.disc(.12,.806,-.02,.052,0x241812,g9.mat,14);for(let i=0;i<13;i++){const x=-.46+i*.066,z1=x<-.2?.70:mix(.62,-.02,clamp((x+.2)/.62));M.box(x,.822,(-.42+z1)/2,.0030,.0030,z1+.42,i%2?0xe8c060:0xc9d3e6,g9.metal,{skip:'ufb'})}M.box(0,.818,-.43,.94,.018,.03,0x5a3422,3)
   for(const [x,z] of [[-.44,-.66],[.44,-.66],[-.44,.66],[.30,.02]])M.lathe(x,0,z,[[.030,0],[.046,.020],[.040,.050],[.022,.075],[.030,.16],[.044,.30],[.050,.42],[.030,.47],[.044,.50],[.044,.62]],0x6d4630,3,10);for(const [a,b] of [[[-.44,-.66],[-.44,.66]],[[.44,-.66],[.30,.02]],[[-.44,-.30],[.38,-.30]]])M.strand([[a[0],.12,a[1]],[b[0],.12,b[1]]],()=>.018,0x5a3422,3,6)
   // Le couvercle levé : dehors vert, dedans un ciel peint.
   M.at(-.525,y1+.006,0,0,()=>{const L=S.map(p=>[p[0]+.525,p[1]]),m=L.length,cx=.38,cz=0;for(const [y,N,q] of [[.012,1,c],[0,-1,0x24407c]]){M.color(q);for(let i=0;i<m;i++){const a=L[i],b=L[(i+1)%m];facette9(M,[[cx,y,cz],[a[0],y,a[1]],[b[0],y,b[1]]],[0,N,0],[[cz,cx],[a[1],a[0]],[b[1],b[0]]],N>0?g9.email:g9.ciel)}}M.strand([...L,L[0]].map(p=>[p[0],.006,p[1]]),()=>.009,or12,g9.metal,5)},{rz:.92});M.strand([[.50,.86,-.02],[.20,1.52,-.02]],()=>.010,0x7a4a2c,3,6)
   // Un cahier de musique ouvert.
   M.at(0,.90,-.50,0,()=>{M.box(0,.10,.012,.42,.20,.012,0x7a4a2c,3);for(const s of [-1,1]){M.box(s*.092,.105,-.002,.175,.215,.008,0xf6ecd2,g9.mat,{ry:s*.10});for(let i=0;i<4;i++)M.box(s*.092,.165-i*.040,-.009-.002,.14,.012,.002,0x4a3a30,g9.mat,{ry:s*.10,skip:'b'})}},{rx:-.22})}],
 festin:['Table de banquet dressée',260,[2.24,1.10],'table','',M=>{const o=livery(),y=.80;for(const s of [-1,1]){M.lathe(s*.80,0,0,[[.24,0],[.25,.03],[.12,.07],[.09,.16],[.13,.36],[.10,.52],[.15,.62],[.15,.72]],0x6d4630,3,12)}M.box(0,.745,0,2.12,.06,.98,0x7a4a2c,3)
   {const X=1.10,Z=.535,n=20,f=0;M.box(0,y-.012,0,2*X,.016,2*Z,0xf4efe2,g9.etoffe,{skip:'u'});const T9=[];for(let i=0;i<=n;i++)T9.push([mix(-X,X,i/n),-Z,0,-1]);for(let i=1;i<=10;i++)T9.push([X,mix(-Z,Z,i/10),1,0]);for(let i=1;i<=n;i++)T9.push([mix(X,-X,i/n),Z,0,1]);for(let i=1;i<=10;i++)T9.push([-X,mix(Z,-Z,i/10),-1,0]);for(let i=0;i<T9.length-1;i++){const a=T9[i],b=T9[i+1],p=(q,j,v)=>{const w=.016*sin(j*1.9)*v+.012*v;return [q[0]+q[2]*w,y-.006-.25*v,q[1]+q[3]*w]},k=[1,1,.86,.86];for(const [c,v0,v1] of [[0xf4efe2,0,.80],[o.main,.80,.93],[o.hem,.93,1]]){M.color(c);facette9(M,[p(a,i,v0),p(b,i+1,v0),p(b,i+1,v1),p(a,i,v1)],[[a[2]+.3*cos(i*1.9)*abs(a[3]),.1,a[3]+.3*cos(i*1.9)*abs(a[2])],[b[2]+.3*cos(i*1.9+1.9)*abs(b[3]),.1,b[3]+.3*cos(i*1.9+1.9)*abs(b[2])],[b[2],.1,b[3]],[a[2],.1,a[3]]],[[i*.08,0],[i*.08+.08,0],[i*.08+.08,.2],[i*.08,.2]],g9.etoffe,k)}}}
   M.box(0,y+.001,0,2.10,.005,.26,o.main,g9.velours,{skip:'u'});for(const s of [-1,1])M.box(0,y+.003,s*.125,2.10,.005,.016,o.hem,g9.etoffe,{skip:'u'})
   // Le rôti sur son plat, les chandeliers, les fruits.
   M.lathe(0,y+.006,0,[[.16,0],[.22,.012],[.27,.022],[.262,.028],[.20,.016],[0,.012]],0xd8dde6,g9.metal,22,{sx:1.25,sz:.82});M.ball(0,y+.105,0,.17,.085,.105,0xa85a24,g9.email,14,{bump:.05,shade:.3});for(const s of [-1,1]){M.ball(.08,y+.10,s*.085,.075,.050,.042,0xb5652a,g9.email,9,{rz:-.5});M.strand([[.12,y+.12,s*.085],[.20,y+.15,s*.09]],()=>.010,0xf2e6cc,g9.corne,6);M.ball(.21,y+.152,s*.09,.017,.017,.017,0xf6ecd8,g9.corne,6)}for(let i=0;i<9;i++){const a=i*tau/9;M.ball(sin(a)*.255,y+.034,cos(a)*.165,.022,.022,.022,i%3?0x8fb23e:0xd8322a,g9.email,5)}
   for(const s of [-1,1]){const x=s*.52;M.lathe(x,y+.004,0,[[.075,0],[.070,.012],[.026,.024],[.018,.09],[.028,.11],[.015,.13],[.015,.20]],or12,g9.metal,9);for(const q of [-1,0,1]){const X=x+q*.092,Y=y+.20+(q?0:.045);if(q)M.strand(courbe29([[x,y+.15,0],[x+q*.05,y+.13,0],[X,y+.17,0],[X,Y,0]]),()=>.007,or12,g9.metal,5);else M.cyl(x,y+.22,0,.008,.008,.05,or12,g9.metal,6);coupelle12(M,X,Y+.012,0,.026);bougie9(M,X,Y+.018,0,.10,.012)}}
   M.lathe(.84,y+.004,-.02,[[.06,0],[.05,.012],[.030,.03],[.10,.07],[.135,.095],[.128,.098],[.05,.05]],or12,g9.metal,16);for(const [a,b,h,c] of [[0,0,.13,0xd8322a],[.06,.02,.11,0xe8862e],[-.06,.02,.11,0xc8d048],[.02,-.06,.11,0xd8322a],[-.02,.07,.10,0x7a2f6a],[.0,.02,.17,0xe8a02e]])M.ball(.84+a,y+h,-.02+b,.040,.038,.040,c,g9.email,7);for(let i=0;i<11;i++)M.ball(.75+.012*(i%3),y+.095-.013*floor(i/3),-.09-.010*(i%2),.013,.013,.013,0x5a2a6e,g9.email,5)
   M.lathe(-.86,y+.004,.05,[[.05,0],[.062,.02],[.075,.08],[.060,.14],[.036,.18],[.044,.225],[.038,.225],[.030,.18]],0x3f6f9a,g9.email,14);M.strand(courbe29([[-.91,y+.20,.05],[-.98,y+.19,.05],[-.985,y+.11,.05],[-.935,y+.06,.05]]),()=>.009,0x3f6f9a,g9.email,7);miche12(M,-.36,y+.006,.29,.10,.085,.062,.4);miche12(M,.30,y+.006,-.30,.085,.075,.055,-.5);M.lathe(.28,y+.006,.30,[[.085,0],[.09,.02],[.088,.055],[0,.06]],0xf0c04a,g9.mat,16,{arc:tau*.82});M.box(.17,y+.034,.33,.085,.05,.045,0xf4cc5e,g9.mat,{ry:.6})
   for(const s of [-1,1])for(const x of [-.86,-.28,.30,.88]){const z=s*.40;if(abs(x)===.28&&s>0||x===.30&&s<0||x===.30&&s>0)continue;assiette12(M,x,y+.004,z,.095);gobelet12(M,x+.13,y+.004,z-s*.05,s*x>0?or12:0xd8dde6);M.box(x-.125,y+.008,z,.010,.004,.13,0xd8dde6,g9.metal,{skip:'u'})}}],
 trone_lions:['Trône aux lions',480,[1.26,1.10],'assise','',M=>{const o=livery(),c=0x6a4027,v=0x9c1f33;M.box(0,.045,0,1.24,.09,1.08,0x4a2c1c,3);M.box(0,.115,.02,1.10,.06,.94,c,3);frise12(M,0,.115,-.4515,1.06,.040,orn9.oves);M.box(0,.34,.06,.80,.40,.70,c,11);panneau12(M,0,.34,-.300,.62,.34,c);rosace11(M,0,.34,-.324,.10,0xb98350);M.box(0,.565,.05,.88,.06,.76,0x7a4a2c,3);coussin9(M,0,.625,.02,.80,.68,.15,v)
   for(const s of [-1,1]){ // les lions assis tiennent les accoudoirs
    M.box(s*.49,.38,.10,.13,.50,.62,c,3);M.box(s*.49,.86,.08,.15,.055,.70,0x7a4a2c,3);M.lathe(s*.49,.865,-.26,[[.078,-.075],[.090,0],[.078,.075]],or12,g9.metal,12,{rz:PI/2});M.at(s*.49,.40,-.33,0,()=>{const g=or12,d=0xc98632;M.ball(0,.10,.05,.088,.19,.105,g,g9.metal,12);M.ball(0,.33,-.01,.082,.085,.080,g,g9.metal,12);for(let i=0;i<11;i++){const a=i*tau/11;M.ball(sin(a)*.090,.325+cos(a)*.095,.022,.034,.034,.040,d,g9.metal,6)}M.ball(0,.300,-.080,.040,.032,.034,orclair12,g9.metal,8);M.ball(0,.318,-.112,.014,.010,.010,0x4a2a14,g9.mat,6);for(const q of [-1,1]){M.ball(q*.030,.352,-.074,.010,.010,.008,0x1a0f0c,g9.email,6);M.strand([[q*.045,.14,-.035],[q*.050,.0,-.075],[q*.050,-.20,-.080]],u=>.034-.008*u,g,g9.metal,7);M.ball(q*.050,-.215,-.100,.038,.026,.050,g,g9.metal,8)}})
    M.box(s*.40,1.22,.40,.085,1.30,.10,c,3);colonnette11(M,s*.40,.64,1.80,.325,0xb98350,.030);M.lathe(s*.40,1.87,.40,[[.05,0],[.06,.02],[.026,.045],[.056,.09],[.040,.14],[0,.17]],or12,g9.metal,12)}
   M.box(0,1.24,.42,.74,1.24,.06,0x5a3422,11);coussin9(M,0,1.22,.372,.66,1.04,.08,v,{rx:PI/2});for(const x of [-.17,0,.17])for(const y of [.92,1.12,1.32,1.52])if((Math.round(x/.17)+Math.round(y/.2))%2===0)M.ball(x,y,.332,.012,.012,.008,or12,g9.metal,6)
   {const P=[[-.45,1.84],[-.36,1.98],[-.20,2.03],[0,2.20],[.20,2.03],[.36,1.98],[.45,1.84]];for(let i=0;i<P.length-1;i++){const [a,b]=P[i],[q,d]=P[i+1];M.color(c);M.mesure(.2,.1);facette9(M,[[a,1.80,.36],[q,1.80,.36],[q,d,.36],[a,b,.36]],[0,0,-1],[[a,-.1],[q,-.1],[q,d-1.9],[a,b-1.9]],g9.bois);facette9(M,[[a,1.80,.46],[q,1.80,.46],[q,d,.46],[a,b,.46]],[0,0,1],[[a,-.1],[q,-.1],[q,d-1.9],[a,b-1.9]],g9.bois);M.demi=0}M.strand(P.map(([x,y])=>[x,y,.41]),()=>.030,or12,g9.metal,7);M.at(0,1.95,.35,0,()=>couronne11(M,0,-.02,-.02,.95,{rx:-.15}))}embleme9(M,0,1.86,.352,.10,o)}],
 lit_dais:['Lit à baldaquin sculpté',420,[2.16,2.46],'range','',M=>{const o=livery(),c=0x6a4027,c2=0x8a5a34,X=.93,Z=1.08,H=2.28;for(const s of [-1,1])for(const z of [-Z,Z]){M.lathe(s*X,0,z,[[.075,0],[.085,.03],[.060,.06],[.085,.12],[.085,.42],[.060,.46],[.075,.50],[.050,.56]],c,3,10);M.lathe(s*X,.55,z,[[.050,0],[.052,1.50]],c,3,10);M.strand(Array.from({length:20},(_,i)=>[s*X+.050*sin(i*1.05),.58+i*.0725,z+.050*cos(i*1.05)]),()=>.017,or12,g9.metal,4);M.lathe(s*X,2.03,z,[[.050,0],[.078,.03],[.060,.08],[.080,.13],[.080,.25]],c,3,10)}
   for(const s of [-1,1])M.box(s*X,.38,0,.07,.24,2*Z-.12,c2,3);M.box(0,.38,-Z,2*X-.12,.24,.07,c2,3);frise12(M,0,.40,-Z-.0365,1.62,.09,orn9.entrelacs);M.box(0,.50,.0,2*X-.10,.18,2*Z-.12,0xf0e6d0,g9.etoffe,{soft:.2})
   // La tête de lit : panneau sculpté, deux rosaces, les armes de la maison.
   M.box(0,.90,Z-.01,2*X-.12,1.00,.07,c,11);panneau12(M,0,.98,Z-.055,1.30,.62,c2);for(const s of [-1,1])rosace11(M,s*.44,.98,Z-.078,.14,0xb98350);M.at(0,1.0,Z-.082,0,()=>embleme9(M,0,0,0,.24,o));M.strand(courbe29([[-.82,1.40,Z],[-.50,1.52,Z],[0,1.62,Z],[.50,1.52,Z],[.82,1.40,Z]],4),()=>.045,c2,3,8);for(const s of [-1,1])M.ball(s*.82,1.42,Z,.06,.06,.06,or12,g9.metal,10)
   // La couverture brodée, le revers de drap, les oreillers.
   {const n=16,m=14,f=M.n,W=X-.02,L0=-Z+.02,L1=.42;M.color(o.main);for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const u=i/n*2-1,v=j/m,b=abs(u)>.86?(abs(u)-.86)/.14:0,x=Math.sign(u)*(min(abs(u),.86)/.86*W+.035*sin(b*PI/2)),y=.635+.018*sin(u*7)*cos(v*9)-.20*b*b,z=mix(L0,L1,v);M.vert(x,y,z,Math.sign(u)*b*1.4-.12*cos(u*7),1-b*.6,.10*sin(v*9),x,z,g9.velours)}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i;M.tri(a,a+n+1,a+1);M.tri(a+1,a+n+1,a+n+2)}}
   for(const z of [-.94,-.80,.28])M.box(0,.660,z,1.62,.010,.030,o.hem,g9.etoffe,{skip:'u'});for(let i=0;i<5;i++)for(let j=0;j<3;j++)if((i+j)%2===0)losange29(M,-.60+i*.30,-.62+j*.28,.085,.085,.668,o.hem,g9.etoffe);M.box(0,.655,.50,1.76,.045,.20,0xf6f0e2,g9.etoffe,{soft:.3});for(const s of [-1,1]){coussin9(M,s*.42,.745,.80,.74,.42,.17,0xf6f0e2,{rx:-.28,v:false});coussin9(M,s*.40,.80,.62,.46,.34,.13,o.two,{rx:-.75})}
   // Le ciel de lit : cadre, lambrequin à festons, rideaux retenus.
   M.box(0,H+.02,0,2*X+.20,.06,2*Z+.20,c,3);M.box(0,H+.07,0,2*X+.26,.05,2*Z+.26,c2,3);frise12(M,0,H+.021,-Z-.1015,2*X+.18,.044,orn9.feuilles);M.box(0,H-.018,0,2*X,.012,2*Z,o.two,g9.velours,{skip:'t'})
   for(const [A,B,N] of [[[-X-.07,-Z-.075],[X+.07,-Z-.075],[0,-1]],[[-X-.075,-Z-.07],[-X-.075,Z+.07],[-1,0]],[[X+.075,-Z-.07],[X+.075,Z+.07],[1,0]]]){const n=6;for(let i=0;i<n;i++){const p=(u,y)=>[mix(A[0],B[0],u),y,mix(A[1],B[1],u)],K=6;for(let k=0;k<K;k++){const u0=(i+k/K)/n,u1=(i+(k+1)/K)/n,h=u=>{const q=(u*n-i)*2-1;return H-.02-.12-.08*sqrt(max(0,1-q*q))};M.color(i%2?o.two:o.main);facette9(M,[p(u0,H-.01),p(u1,H-.01),p(u1,h(u1)),p(u0,h(u0))],[N[0],0,N[1]],[[u0*2,0],[u1*2,0],[u1*2,.2],[u0*2,.2]],g9.velours);M.color(o.hem);facette9(M,[p(u0,h(u0)),p(u1,h(u1)),p(u1,h(u1)-.022),p(u0,h(u0)-.022)],[N[0],0,N[1]],[[u0*2,0],[u1*2,0],[u1*2,.02],[u0*2,.02]],g9.etoffe)}M.ball(mix(A[0],B[0],i/n)+N[0]*.012,H-.155,mix(A[1],B[1],i/n)+N[1]*.012,.014,.024,.014,o.hem,g9.etoffe,6)}}
   for(const s of [-1,1])for(const z of [-Z+.09,Z-.12]){const q=z<0?1:-1,n=12,L=[[2.24,.13],[1.70,.12],[1.22,.075],[1.10,.055],[.98,.075],[.50,.12],[.20,.13]],f=M.n;M.color(o.main);for(const [y,w] of L)for(let i=0;i<=n;i++){const a=i/n*tau,k=1+.24*sin(a*5);M.vert(s*(X-.02)+sin(a)*w*.45*k,y,z+q*(y<1.4&&y>.9?.02:.05)-cos(a)*w*k,sin(a)*1.6+.5*cos(a*5)*cos(a),.05,-cos(a)+.5*cos(a*5)*sin(a),a*w,y,g9.velours,0,0,.86+.22*sin(a*5))}for(let j=0;j<L.length-1;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,b=a+n+1;M.tri(a,a+1,b);M.tri(a+1,b+1,b)}M.lathe(s*(X-.02),1.10,z+q*.02,[[.050,-.02],[.066,0],[.050,.02]],o.hem,g9.etoffe,10,{sx:.75});gland9(M,s*(X-.02)-s*.02,1.06,z+q*.02-.066,o.hem,1.3)}}],
 poele:['Poêle de faïence',310,[.92,.86],'decor','',M=>{const W=.36,D=.33,tuile=(x,y,z,w,h,ry,k)=>M.at(x,y,z,ry,()=>{M.box(0,0,0,w-.006,h-.006,.020,k%2?faience12:bleu12,g9.email,{skip:'b',soft:.10});if(k%2){M.color(bleu12);for(let i=0;i<4;i++){const a=i*PI/2,p=(q,r)=>[sin(a+q)*r*w,cos(a+q)*r*h,-.0108];facette9(M,[p(0,.06),p(-.45,.24),p(0,.40),p(.45,.24)],[0,0,-1],[[0,0],[.02,0],[.02,.02],[0,.02]],g9.email)}M.ball(0,0,-.010,w*.075,h*.075,.006,0xe8a02e,g9.email,6)}else{M.color(faience12);facette9(M,[[-w*.30,0,-.0108],[0,h*.30,-.0108],[w*.30,0,-.0108],[0,-h*.30,-.0108]],[0,0,-1],[[0,0],[.02,.02],[.04,0],[.02,-.02]],g9.email)}})
   for(const s of [-1,1])for(const z of [-1,1])patte11(M,s*(W-.03),z*(D-.03),0x4a4654);M.box(0,.135,0,2*W+.08,.05,2*D+.08,faience12,g9.email);M.box(0,.52,0,2*W-.03,.72,2*D-.03,0x8a8f98,g9.mat);const n=4,h=.70/4,w=2*W/4,d=2*D/3;for(let j=0;j<4;j++){for(let i=0;i<4;i++){const x=(i-1.5)*w,y=.165+h*(j+.5);if(!(j<3&&j>0&&i>0&&i<3))tuile(x,y,-D,w,h,0,i+j);if(j||1)tuile(-x,y,D,w,h,PI,i+j)}for(let i=0;i<3;i++)for(const s of [-1,1])tuile(s*W,.165+h*(j+.5),(i-1)*d,d,h,s>0?-PI/2:PI/2,i+j)}
   M.box(0,.885,0,2*W+.08,.045,2*D+.08,bleu12,g9.email);M.box(0,.925,0,2*W+.03,.035,2*D+.03,faience12,g9.email)
   // La porte du feu : fonte ajourée, braises derrière.
   M.box(0,.515,-D-.004,.36,.35,.030,0x3a3844,g9.metal);M.box(0,.515,-D-.021,.27,.26,.006,0xff7a26,0,{glow:-1.25,skip:'b'});for(let i=0;i<5;i++)M.box(-.108+i*.054,.515,-D-.028,.014,.27,.012,0x34323c,g9.metal);for(const y of [.455,.575])M.box(0,y,-D-.028,.28,.012,.013,0x34323c,g9.metal);M.ball(.155,.515,-D-.040,.014,.014,.012,or12,g9.metal,8);for(const y of [.42,.61])M.box(-.165,y,-D-.024,.05,.030,.012,0x55525e,g9.metal);M.box(0,.245,-D-.012,.26,.07,.020,0x3a3844,g9.metal);for(let i=0;i<4;i++)M.box(-.09+i*.06,.245,-D-.0235,.030,.035,.004,0x18161c,g9.mat,{skip:'b'})
   // Le tambour du haut, ses médaillons, sa couronne de palmettes.
   M.lathe(0,.94,0,[[.33,0],[.335,.03],[.29,.05],[.285,.07],[.285,.74],[.29,.76],[.325,.79],[.335,.82],[.30,.84],[.22,.90],[.10,.94],[0,.95]],faience12,g9.email,24);for(const y of [1.03,1.66])M.lathe(0,y,0,[[.284,-.022],[.294,-.018],[.294,.018],[.284,.022]],bleu12,g9.email,24);for(let i=0;i<8;i++){const a=i*tau/8;M.at(sin(a)*.284,1.345,-cos(a)*.284,-a,()=>{M.lathe(0,0,0,[[.090,0],[.084,.008],[.076,.006]],bleu12,g9.email,14,{rx:-PI/2,sz:1.7});for(let k=0;k<5;k++){const q=(k-2)*.5;M.color(k%2?0x5a86c8:bleu12);facette9(M,[[0,-.075,-.006],[sin(q-.22)*.055,-.03+cos(q)*.06,-.006],[sin(q)*.075,-.04+cos(q)*.135,-.006],[sin(q+.22)*.055,-.03+cos(q)*.06,-.006]],[0,0,-1],[[0,0],[.01,.05],[0,.1],[-.01,.05]],g9.email)}M.ball(0,-.078,-.006,.012,.012,.006,0xe8a02e,g9.email,6)})}
   for(let i=0;i<14;i++){const a=i*tau/14;M.at(sin(a)*.325,1.76,-cos(a)*.325,-a,()=>{M.color(i%2?bleu12:faience12);for(const f of [-1,1])facette9(M,[[-.045,0,f*.008],[.045,0,f*.008],[.050,.05,f*.006],[0,.115,0],[-.050,.05,f*.006]],[0,.1,f],[[0,0],[.09,0],[.09,.05],[.05,.11],[0,.05]],g9.email)})}M.lathe(0,1.86,0,[[.05,0],[.07,.03],[.03,.06],[.05,.10],[0,.15]],0xe8a02e,g9.metal,12)},{lueur:1}],
 fontaine:['Fontaine d’intérieur',290,[1.10,1.04],'decor','',M=>{const c=0xe4d6bc,c2=0xcdbb9c,l=g9.pierre;M.lathe(0,0,0,[[.50,0],[.51,.05],[.46,.07],[.43,.20],[.47,.26],[.50,.32],[.50,.37],[.44,.37],[.42,.30],[.38,.24],[0,.22]],c,l,26);ceinture12(M,0,.315,0,.502,.035,orn9.oves,0xd9b45a,20);for(let i=0;i<8;i++){const a=i*tau/8;M.ball(sin(a)*.445,.145,-cos(a)*.445,.040,.050,.030,c2,l,8,{ry:-a})}
   M.lathe(0,.22,0,[[.13,0],[.10,.04],[.060,.10],[.075,.20],[.105,.30],[.070,.38],[.055,.44],[.10,.50]],c,l,16);M.lathe(0,.70,0,[[.06,0],[.20,.03],[.27,.075],[.285,.11],[.27,.115],[.20,.07],[0,.05]],c,l,22);M.lathe(0,.74,0,[[.06,0],[.045,.05],[.055,.12],[.035,.18],[.06,.22]],c2,l,12)
   M.ball(0,1.03,0,.055,.085,.065,c,l,10);M.strand(courbe29([[0,1.08,-.02],[.0,1.16,-.05],[.0,1.20,-.10],[0,1.17,-.15]]),u=>.032-.008*u,c,l,8);M.ball(0,1.165,-.165,.034,.030,.045,c,l,9);M.lathe(0,1.158,-.200,[[.014,0],[.010,.03],[0,.038]],0xe8a02e,g9.metal,8,{rx:-PI/2});for(const s of [-1,1])M.at(s*.05,1.05,.0,0,()=>{for(let i=0;i<4;i++)M.ball(s*(.02+i*.016),.03-i*.012,.03+i*.022,.030,.050-.006*i,.016,i%2?c2:c,l,7,{rz:-s*(.5+i*.25),rx:.4})});for(const [x,z,q] of [[-.24,.10,.05],[.22,.16,.045]]){M.ball(x,.345,z,q,.012,q,0x4f8a4a,g9.feuille,9);fleur9(M,x,.37,z,.030,0xf6c8dc,0xffd35a,7)}},{vivant:'fontaine'}],
 citronnier:['Citronnier en caisse',78,[.94,.94],'decor','',M=>{const c=0x3f7f8f,ft=g9.feuille,r=dice(733),un=(x,y,z)=>{const l=hypot(x,y,z)||1;return [x/l,y/l,z/l]},Y=1.53,O=(h,a)=>{const k=sqrt(max(0,1-h*h));return [sin(a)*k,h,cos(a)*k]},tour9=o=>{const b=un(o[0]*o[1],o[1]*o[1]-1,o[2]*o[1]);return [b,[o[1]*b[2]-o[2]*b[1],o[2]*b[0]-o[0]*b[2],o[0]*b[1]-o[1]*b[0]]]};M.box(0,.25,0,.52,.36,.52,c,3);for(const s of [-1,1])for(const q of [-1,1]){M.box(s*.25,.27,q*.25,.07,.44,.07,0xf0e6d0,3);M.ball(s*.25,.52,q*.25,.045,.045,.045,0xf0e6d0,g9.email,9);M.ball(s*.25,.035,q*.25,.045,.035,.045,or12,g9.metal,7)}for(const s of [-1,1]){for(let i=0;i<4;i++)M.at(0,0,0,i*PI/2,()=>M.box(0,.25,-.262,.50,.035,.012,0xf0e6d0,3,{rz:s*.60}))}M.box(0,.425,0,.47,.05,.47,0x4a3020,g9.mat);for(let i=0;i<5;i++)M.ball(r(-.18,.18),.452,r(-.18,.18),.022,.012,.020,i%2?0x8a7a68:0x6a4a34,g9.mat,5)
   // Le tronc et ses charpentières, puis un petit cœur sombre, que les feuilles cachent.
   M.strand(courbe29([[0,.42,0],[.022,.68,.012],[-.018,.93,-.006],[.006,1.20,.0]],3),u=>.036-.012*u,0x8a6a48,3,8);for(const [x,y,z] of [[.18,1.38,.08],[-.20,1.37,-.05],[.03,1.39,-.20],[-.05,1.38,.19]])M.strand([[0,1.10,0],[x*.55,1.23,z*.55],[x,y,z]],u=>.018-.008*u,0x8a6a48,3,5);M.ball(0,Y,0,.195,.200,.195,0x3a7038,ft,7)
   // Quinze touffes gonflent la boule ; cinq cent soixante vraies feuilles, ovales et pliées, la pointe vers le bas, chaque touffe sur son rameau. Trois verts : sombre au creux, clair au soleil.
   const B=[];for(let i=0;i<15;i++)B.push(O(1-2*(i+.5)/15,i*2.39996+r(-.2,.2)));const touffe=o=>{let e=0;for(const b of B)e=max(e,Math.exp((o[0]*b[0]+o[1]*b[1]+o[2]*b[2]-1)/.095));return e}
   for(const b of B)M.strand([[b[0]*.10,Y-.10+b[1]*.10,b[2]*.10],[b[0]*.325,Y+b[1]*.325,b[2]*.325]],u=>.0075-.004*u,0x7f8a44,3,3);for(const [n9,R0,gonfle,l0,l1,v0,v1,fin] of [[105,.215,.030,.105,.130,.05,.30,0],[125,.246,.056,.095,.120,.10,.50,0],[330,.270,.078,.088,.116,.15,.75,1]])for(let i=0;i<n9;i++){const o=O(1-2*(i+.5)/n9,i*2.39996+n9+r(-.10,.10)),e=touffe(o),R=R0+gonfle*e+r(-.013,.015),[t0,t1]=tour9(o),a=r(-1.5,1.5),v=r(v0,v1)+fin*.15*max(0,o[1]),d=un(...[0,1,2].map(q=>t0[q]*cos(a)+t1[q]*sin(a)+o[q]*v)),g=o[0]*d[0]+o[1]*d[1]+o[2]*d[2],n=un(...[0,1,2].map(q=>o[q]-d[q]*g)),l=r(l0,l1),h=clamp(.16+.42*e+.38*(.5+.5*o[1])+r(-.20,.20)-(fin?0:.3));feuille12(M,[o[0]*R,Y+o[1]*R*1.02,o[2]*R],d,n,l,l*.265,[0x4f9a42,0x76bd50,0xa8dc6e][h<.36?0:h<.68?1:2],mix(.76,1.08,e)*mix(.90,1.06,.5+.5*o[1]),fin)}
   // Les fleurs blanches, cinq pétales fins, puis dix citrons qui pendent au bord, chacun sous ses deux feuilles.
   for(let i=0;i<13;i++){const o=O(.84-1.40*(i+.5)/13,i*2.39996+.9),R=.330+.066*touffe(o),[t0,t1]=tour9(o),p=[o[0]*R,Y+o[1]*R*1.02,o[2]*R];for(let j=0;j<5;j++){const a=j*tau/5+i,d=un(...[0,1,2].map(q=>t0[q]*cos(a)+t1[q]*sin(a)+o[q]*.34)),g=o[0]*d[0]+o[1]*d[1]+o[2]*d[2];feuille12(M,p,d,un(...[0,1,2].map(q=>o[q]-d[q]*g)),.040,.0125,0xffffff,1.12,0,g9.velours)}M.color(0xffd35a);const m=M.vert(...p.map((v,q)=>v+o[q]*.013),...o,0,0,g9.mat);for(let j=0;j<7;j++){const a=j*tau/6,q=[0,1,2].map(k=>t0[k]*cos(a)+t1[k]*sin(a));M.vert(...p.map((v,k)=>v+o[k]*.004+q[k]*.0095),...o.map((v,k)=>v*.5+q[k]),0,0,g9.mat,0,0,.86);if(j)M.tri(m,m+j,m+j+1)}}
   for(let i=0;i<10;i++){const o=O(.55-1.18*(i+.5)/10,i*2.39996+.5),x=o[0]*.412,z=o[2]*.412,y=Y+o[1]*.362-.035;M.strand([[o[0]*.30,y+.118,o[2]*.30],[o[0]*.39,y+.098,o[2]*.39],[x,y+.050,z]],()=>.0045,0x6f9a44,ft,3);M.at(x,y,z,i*1.3,()=>M.lathe(0,0,0,[[0,-.069],[.010,-.060],[.032,-.034],[.0435,-.001],[.036,.031],[.015,.052],[0,.055]],i%5===4?0xdede50:0xffd930,g9.email,12),{rx:.12*sin(i*2),rz:.12*cos(i*3)});for(const s of [-1,1]){const d=un(o[2]*s+o[0]*.5,-.25,-o[0]*s+o[2]*.5),g=d[1];feuille12(M,[o[0]*.39,y+.090,o[2]*.39],d,un(-d[0]*g,1-g*g,-d[2]*g),.092,.024,s>0?0xa8dc6e:0x76bd50,1.05,1)}}}],
 meridienne:['Méridienne de velours',210,[2.08,.82],'assise','',M=>{const o=livery(),c=0x6a4027,v=o.main;for(const [x,z] of [[-.82,-.30],[.82,-.30],[-.82,.30],[.82,.30]])M.strand(courbe29([[x*.96,.28,z],[x*1.05,.17,z*1.10],[x*.99,.06,z*1.04],[x*1.05,.02,z*1.10]]),u=>.036-.012*u,or12,g9.metal,8);M.box(0,.30,0,1.76,.10,.66,c,3);frise12(M,0,.30,-.3315,1.70,.055,orn9.feuilles);coussin9(M,-.06,.42,-.01,1.62,.66,.19,v);for(let i=0;i<4;i++)for(const z of [-.14,.14])M.ball(-.62+i*.36,.512,z,.013,.009,.013,o.hem,g9.metal,6)
   // Le dossier roule d'un seul élan, de la tête aux pieds.
   {const L=[[-.86,.98],[-.72,1.00],[-.40,.90],[0,.74],[.40,.62],[.70,.56],[.86,.54]],n=18,f=M.n,P=courbe29(L.map(p=>[p[0],p[1],0]),3);M.color(v);P.forEach(([x,y],i)=>{for(const [yy,z,ny,nz] of [[.44,.20,0,-1],[mix(.44,y,.5),.19,.05,-1],[y-.04,.21,.35,-1],[y,.27,1,0],[y-.04,.33,.3,1],[.40,.33,0,1]])M.vert(x,yy,z,.0,ny,nz,x,yy,g9.velours,0,0,.92+.10*sin(x*17))});for(let i=0;i<P.length-1;i++)for(let j=0;j<5;j++){const a=f+i*6+j,b=a+6;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}M.strand(P.map(([x,y])=>[x,y+.008,.27]),()=>.022,or12,g9.metal,7);for(let i=0;i<5;i++)M.ball(-.64+i*.24,.80-i*.062,.184,.012,.012,.008,o.hem,g9.metal,6)}
   M.lathe(-.90,.72,.0,[[.105,-.34],[.125,-.31],[.13,0],[.125,.31],[.105,.34]],v,g9.velours,16,{rx:PI/2});for(const s of [-1,1]){M.lathe(-.90,.72,s*.345,[[.10,0],[.085,.012],[.030,.016],[0,.026]],or12,g9.metal,14,{rx:s*PI/2})}M.box(-.90,.50,0,.075,.34,.60,c,3);M.lathe(.64,.585,-.02,[[.0,-.30],[.08,-.29],[.095,-.25],[.095,.25],[.08,.29],[0,.30]],o.two,g9.velours,14,{rx:PI/2});for(const s of [-1,1])gland9(M,.64,.585,-.02+s*.31,o.hem,.9);coussin9(M,-.62,.60,.02,.40,.40,.13,o.two,{rz:-.75})}],
 coiffeuse:['Coiffeuse au miroir',180,[1.12,.58],'table','',M=>{const c=0x8a5a34,c2=0xf0e6d0;for(const s of [-1,1])for(const z of [-.20,.20])M.strand(courbe29([[s*.46,.64,z],[s*.50,.48,z*1.12],[s*.45,.22,z*1.02],[s*.48,.02,z*1.12]]),u=>.036-.016*u,c2,g9.email,8);M.box(0,.66,0,1.02,.15,.48,c2,g9.email);for(const x of [-.33,0,.33]){M.box(x,.66,-.243,.29,.105,.014,mixColor(c2,0x7fa8c0,.35),g9.email);M.ball(x,.66,-.258,.013,.013,.011,or12,g9.metal,8);for(const s of [-1,1])M.strand([[x-.135,.66+s*.046,-.252],[x+.135,.66+s*.046,-.252]],()=>.0035,or12,g9.metal,5)}M.box(0,.745,0,1.10,.026,.54,c,3);
   for(const s of [-1,1])M.lathe(s*.32,.758,.16,[[.045,0],[.035,.02],[.018,.05],[.022,.20],[.016,.40],[.028,.46],[0,.50]],or12,g9.metal,10);M.at(0,1.16,.15,0,()=>{const n=26,X=.27,Y=.35,P=Array.from({length:n},(_,i)=>[sin(i*tau/n)*X,cos(i*tau/n)*Y]);M.color(0xffffff);if(M.genreDe){M.mesure(X,Y);for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];facette9(M,[[0,0,-.012],[a[0],a[1],-.012],[b[0],b[1],-.012]],[0,0,-1],[[0,0],a,b],g9.glace)}M.demi=0}else M.lathe(0,0,-.01,[[X,0],[0,.002]],0xbfd4e4,0,n,{rx:-PI/2,sz:Y/X});M.lathe(0,0,.002,[[X-.010,0],[X-.004,.020],[X+.018,.030],[X+.040,.018],[X+.044,-.010],[0,-.012]],or12,g9.metal,n,{rx:-PI/2,sz:(Y+.02)/(X+.02)});for(let i=0;i<3;i++){const a=(i-1)*.5;acanthe9(M,sin(a)*(X+.04),cos(a)*(Y+.045),-.02,a,i===1?1.1:.75)}},{rx:.07})
   // Flacons, brosse, collier dans sa coupelle.
   for(const [x,z,r,h,c] of [[-.42,.04,.034,.13,0xd04a78],[-.34,.12,.028,.17,0x3f8fc8],[-.27,.02,.030,.10,0x5fb08a],[.42,.10,.036,.15,0x8a5ac8]]){M.lathe(x,.758,z,[[r*.7,0],[r,.012],[r,h*.55],[r*.35,h*.75],[r*.35,h*.86]],c,g9.email,12);M.ball(x,.758+h*.95,z,r*.45,r*.45,r*.45,orclair12,g9.metal,8)}M.at(.20,.772,-.10,.7,()=>{M.ball(0,0,0,.055,.012,.034,or12,g9.metal,10);M.box(0,-.012,0,.09,.018,.05,0xe8dcc0,g9.velours);M.cyl(.10,0,0,.010,.007,.10,or12,g9.metal,7,{rz:PI/2})});M.lathe(.36,.758,-.08,[[.03,0],[.065,.02],[.062,.024],[.02,.008]],faience12,g9.email,14);perles11(M,[[.33,.785,-.09],[.36,.79,-.05],[.40,.785,-.08],[.37,.795,-.12],[.42,.765,-.15],[.44,.765,-.19]],.0075)}],
 secretaire:['Secrétaire aux lettres',170,[1.16,.68],'table','',M=>{const c=0x6a4027,c2=0x8a5a34;for(const s of [-1,1])for(const z of [-.24,.24])pied29(M,s*.50,z,.62,c,.034);for(const s of [-1,1])M.strand([[s*.50,.12,-.24],[s*.50,.12,.24]],()=>.017,c,3,6);M.strand([[-.50,.12,0],[.50,.12,0]],()=>.017,c,3,6);M.box(0,.685,0,1.08,.13,.60,c,3);for(const x of [-.27,.27]){M.box(x,.685,-.304,.46,.095,.014,c2,3);ring3(M,x,.68,-.318,.018,.004,or12,g9.metal,10,{rx:PI/2});M.ball(x,.698,-.315,.008,.008,.006,or12,g9.metal,6)}M.box(0,.760,0,1.14,.025,.66,c2,3)
   M.box(0,.875,.20,1.06,.21,.24,c,3);for(let i=0;i<6;i++){const x=-.44+i*.176;M.box(x,.875,.078,.15,.17,.008,0x2a1a12,g9.mat,{skip:'b'});if(i===0||i===5||i===2){M.box(x,.875,.070,.145,.165,.012,c2,3);M.ball(x,.875,.060,.009,.009,.007,or12,g9.metal,6)}else for(let k=0;k<4;k++)M.box(x-.045+k*.028,.855+.008*(k%2),.085,.018,.12,.03,[0xf6ecd2,0xe8d8b0,0xf0e0c0,0xd8c8a0][k],g9.mat,{rz:.05*(k-1)})}M.box(0,.990,.19,1.10,.022,.28,c2,3);frise12(M,0,.968,.0785,1.04,.018,orn9.perles)
   // La lettre en cours, la plume, l'encrier, le sceau, la chandelle.
   M.box(.02,.776,-.10,.24,.004,.30,0xf6ecd2,g9.mat,{ry:.12});for(let i=0;i<7;i++)M.box(.02+.012*(i-3),.779,.01-i*.034,.17-.03*(i%3),.001,.006,0x2f3a5a,g9.mat,{ry:.12,skip:'u'});M.box(-.34,.777,-.12,.18,.008,.12,0xf0e0b8,g9.mat,{ry:-.3});M.ball(-.34,.783,-.12,.016,.005,.016,0xb01f2e,g9.email,9);M.lathe(.30,.773,-.02,[[.036,0],[.040,.02],[.026,.045],[.020,.05],[.018,.03]],0x2a3a5a,g9.email,12);M.strand(courbe29([[.30,.80,-.02],[.33,.90,-.01],[.38,1.00,.02],[.40,1.10,.06]]),u=>.004+.020*sin(PI*min(1,u*1.05))*(u>.25?1:.2),0xf4f0e6,g9.etoffe,6,{flat:.2});M.lathe(.42,.773,-.14,[[.022,0],[.022,.012],[.010,.02],[.013,.05],[.018,.062],[0,.07]],or12,g9.metal,10);M.lathe(-.46,1.001,.18,[[.05,0],[.045,.01],[.016,.02],[.013,.07]],or12,g9.metal,12);bobeche9(M,-.46,1.075,.18,or12,.028);bougie9(M,-.46,1.092,.18,.12,.013);for(let i=0;i<4;i++)livre19(M,.30+i*.045,1.001,.19,.040,.17-.02*(i%2),.13,reliures9[(i*3+1)%8],i===3?-.16:0)}],
 curieux:['Cabinet de curiosités',240,[1.16,.52],'range','',M=>{const c=0x3f2a22,c2=0x6d4630,z=.06;M.box(0,.05,z,1.10,.10,.40,c,3);M.box(0,.34,z,1.06,.48,.38,c2,3);for(const s of [-1,1]){panneau12(M,s*.26,.34,z-.195,.48,.42,c2);M.ball(s*.055,.34,z-.225,.013,.013,.010,or12,g9.metal,7)}M.box(0,.595,z-.01,1.12,.035,.44,c,3);M.box(0,1.28,z+.185,1.04,1.34,.02,0x24423c,g9.velours,{skip:'b'});for(const s of [-1,1]){M.box(s*.52,1.28,z,.05,1.34,.38,c,3);colonnette11(M,s*.52,.615,1.94,z-.20,or12,.018)}for(const y of [1.03,1.46])M.box(0,y,z+.01,1.0,.020,.34,c2,3);M.box(0,1.965,z-.01,1.12,.05,.44,c,3);frise12(M,0,1.965,z-.2315,1.08,.030,orn9.losanges);M.at(0,1.99,z-.12,0,()=>{for(let i=0;i<9;i++){const a=(i-4)*.36;M.ball(sin(a)*.10,.02+cos(a)*.085,0,.020,.055,.014,i%2?or12:orclair12,g9.metal,6,{rz:-a})}M.ball(0,.02,-.01,.030,.030,.022,0x3f8fc8,g9.email,9)})
   // Rang du bas : un crâne de dragon, un nautile. Au milieu : cristaux, œuf, corail. En haut : papillon, sablier, boule de verre.
   M.at(-.24,.625,z,.35,()=>{const o=0xe8dcc0,l=g9.corne;M.ball(0,.12,.05,.10,.085,.10,o,l,12);M.ball(0,.095,-.09,.062,.045,.12,o,l,10);for(const s of [-1,1]){M.ball(s*.055,.135,-.03,.026,.026,.020,0x1c1410,g9.mat,8);M.strand(courbe29([[s*.06,.18,.08],[s*.12,.26,.12],[s*.13,.34,.08]]),u=>.022*(1-u*.8),o,l,7);for(let i=0;i<5;i++)M.lathe(s*(.050-.006*i),.062,-.03-.034*i,[[.007,0],[0,-.030]].reverse(),0xfff6e0,l,5);M.ball(s*.018,.125,-.185,.009,.009,.007,0x2a1c14,g9.mat,5)}M.box(0,.045,-.06,.09,.022,.20,o,l,{soft:.3})});M.at(.24,.63,z,-.4,()=>{const N=40,P=[];for(let i=0;i<=N;i++){const a=i/N*11,r=.012*Math.exp(a*.205);P.push([sin(a)*r,.135+cos(a)*r,0])}M.strand(P,u=>.004+.052*u*u+.012*u,0xf0d8c0,g9.email,8,{flat:1.25});for(let i=0;i<6;i++){const p=P[20+i*3];M.ball(p[0],p[1],-.030-.004*i,.012,.016,.006,0xc9683c,g9.email,6)}M.lathe(0,0,0,[[.06,0],[.05,.012],[.018,.02],[.014,.05]],or12,g9.metal,10)})
   M.at(-.32,1.042,z,0,()=>{const r=dice(17);for(let i=0;i<8;i++){const a=i*2.4,q=.045*sqrt(i/8),h=.10+.11*r();M.at(sin(a)*q,0,cos(a)*q,0,()=>M.lathe(0,0,0,[[.018,0],[.020,h*.72],[0,h]],[0x8a5ad0,0xa878e8,0x6a3fb8][i%3],g9.email,6),{rx:cos(a)*q*7,rz:-sin(a)*q*7})}M.ball(0,.008,0,.075,.026,.06,0x6a5f58,g9.pierre,9)});M.lathe(0,1.042,z,[[.05,0],[.03,.02],[.035,.04]],or12,g9.metal,12);M.ball(0,1.165,z,.070,.095,.070,0x2f8f7a,g9.email,14);for(let i=0;i<22;i++){const v=(i+.5)/22*PI,a=i*2.4;M.ball(sin(v)*.071*sin(a),1.165+cos(v)*.096,z-sin(v)*.071*cos(a),.014,.012,.006,i%3?0x5fc0a0:0xe8c060,g9.email,5,{ry:-a})}M.at(.32,1.042,z,0,()=>{const br=(p,a,l,k)=>{const q=[p[0]+sin(a)*l,p[1]+cos(a)*l,p[2]+.02*sin(k*3)];M.strand([p,q],u=>.012*(1-.4*u)*(l*9),0xe0523c,g9.email,6);if(k<3)for(const s of [-1,1])br(q,a+s*.52,l*.66,k+1)};br([0,.0,0],0,.095,0);M.ball(0,.008,0,.05,.018,.045,0xe8dcc8,g9.pierre,8)})
   M.at(-.30,1.472,z,0,()=>{M.box(0,.13,.06,.30,.24,.02,0xf0e6d0,g9.mat);const A=[[0,0],[.11,.09],[.13,.02],[.06,-.02],[.10,-.08],[.04,-.09]];for(const s of [-1,1])for(let i=1;i<A.length-1;i++){M.color(i<3?0x3f7fd0:0x2f5aa8);facette9(M,[[0,.14,.045],[s*A[i][0],.14+A[i][1],.036],[s*A[i+1][0],.14+A[i+1][1],.036]],[0,0,-1],[[0,0],A[i],A[i+1]],g9.velours)}M.ball(0,.135,.040,.007,.045,.008,0x1a1418,g9.mat,7)});M.at(.02,1.472,z,0,()=>{for(const y of [.008,.232])M.lathe(0,y,0,[[.058,-.008],[.062,0],[.058,.008]],c2,3,12);for(let i=0;i<3;i++){const a=i*tau/3;M.cyl(sin(a)*.048,.12,cos(a)*.048,.005,.005,.22,or12,g9.metal,6)}M.lathe(0,.016,0,[[.030,0],[.036,.03],[.030,.075],[.005,.104],[.030,.133],[.036,.178],[.030,.208]],0xcfe4ea,g9.verre,12);M.lathe(0,.018,0,[[.028,0],[.022,.03],[0,.05]],0xe8c078,g9.mat,10)});M.lathe(.32,1.472,z,[[.055,0],[.045,.015],[.030,.03]],0x4a2c1c,3,12);M.ball(.32,1.585,z,.075,.075,.075,0x9fd0e0,g9.verre,16);M.ball(.32,1.575,z,.040,.035,.040,0x6a4ac0,g9.email,10,{bump:.3})}],
 pouf:['Pouf brodé',38,[.60,.60],'assise','',M=>{const o=livery();M.lathe(0,.05,0,[[.23,0],[.275,.06],[.285,.16],[.265,.26],[.20,.31],[0,.325]],o.main,g9.velours,22);for(let i=0;i<8;i++){const a=i*tau/8,P=[];for(let k=0;k<=7;k++){const v=k/7,R9=[.235,.268,.285,.288,.280,.262,.205,.02][k],Y=[.055,.085,.13,.18,.24,.295,.350,.374][k];P.push([sin(a)*R9,Y+.004,-cos(a)*R9])}M.strand(P,()=>.0075,o.hem,g9.etoffe,5)}M.ball(0,.378,0,.030,.014,.030,o.hem,g9.metal,9);ceinture12(M,0,.075,0,.262,.030,orn9.corde,o.hem,20);for(let i=0;i<4;i++){const a=(i+.5)*tau/4;M.ball(sin(a)*.20,.028,cos(a)*.20,.034,.028,.034,0x6a4027,3,8)}for(let i=0;i<16;i++){const a=i*tau/16;gland9(M,sin(a)*.262,.075,-cos(a)*.262,i%2?o.two:o.hem,.62)}}],
 quilles:['Jeu de quilles',42,[1.24,.66],'decor','',M=>{const T9=[0xc0392b,0x2f6fb0,0xe8a02e];M.box(0,.012,.0,1.16,.024,.58,0xb07a45,11);for(const z of [-.28,.28])M.box(0,.030,z,1.18,.045,.035,0x7a4a2c,3);let k=0;for(let i=0;i<4;i++)for(let j=0;j<=i;j++){if(k>8)break;const x=.02+i*.135,z=(j-i/2)*.135;M.at(x,.024,z,0,()=>{M.lathe(0,0,0,[[.026,0],[.034,.02],[.043,.07],[.038,.13],[.019,.175],[.017,.20],[.028,.232],[.024,.262],[0,.275]],0xf0d8a8,3,12);M.lathe(0,.150,0,[[.030,-.012],[.031,0],[.0245,.012]],T9[k%3],g9.email,12);M.lathe(0,.070,0,[[.0432,-.008],[.0445,0],[.0432,.008]],T9[(k+1)%3],g9.email,12)});k++}M.at(-.42,.024,.12,.9,()=>M.lathe(0,.040,0,[[.026,0],[.034,.02],[.043,.07],[.038,.13],[.019,.175],[.017,.20],[.028,.232],[.024,.262],[0,.275]],0xf0d8a8,3,12,{rz:PI/2}));M.ball(-.34,.100,-.10,.076,.076,.076,0x8a3a2a,g9.email,16);for(const a of [0,1.1])ring3(M,-.34,.100,-.10,.0765,.004,orclair12,g9.metal,20,{rx:a,ry:.6})}],
 // ---- Ce qui bouge ----
 automate:['Horloge à automates',360,[.84,.56],'decor','',M=>{const c=0x5a3422,c2=0x7a4a2c;M.box(0,.05,0,.78,.10,.48,c,3);M.box(0,.40,0,.66,.60,.40,c2,3);panneau12(M,0,.40,-.205,.52,.50,c2);rosace11(M,0,.40,-.232,.13,0xb98350);M.box(0,.715,0,.74,.04,.46,c,3);for(const s of [-1,1])M.box(s*.235,1.13,.0,.055,.80,.34,c2,3);M.box(0,1.13,.155,.46,.80,.03,0x24334f,g9.velours,{skip:'b'});M.box(0,.745,0,.52,.03,.34,c,3);for(const s of [-1,1])colonnette11(M,s*.262,.74,1.54,-.175,or12,.018);M.box(0,1.56,0,.76,.05,.46,c,3);frise12(M,0,1.56,-.2315,.72,.032,orn9.oves);M.box(0,1.82,.03,.62,.48,.36,c2,3);
   for(const x of [-.085,.085]){M.cyl(x,1.00+x,.03,.030,.030,.20,or12,g9.metal,12);M.cyl(x,1.35+x*.5,.03,.0035,.0035,.42,or12,g9.metal,5)}
   M.lathe(0,1.84,-.152,[[.205,0],[.200,.016],[.180,.022],[.172,.012]],or12,g9.metal,30,{rx:-PI/2});M.lathe(0,1.84,-.156,[[.174,0],[0,.002]],faience12,g9.email,28,{rx:-PI/2});for(let i=0;i<12;i++){const a=i*tau/12;M.box(sin(a)*.145,1.84+cos(a)*.145,-.160,i%3?.006:.012,i%3?.020:.034,.003,bleu12,g9.email,{rz:-a,skip:'b'})}for(let i=0;i<16;i++){const a=i*tau/16;M.color(i%2?or12:bleu12);const p=(q,r)=>[sin(a+q)*r,1.84+cos(a+q)*r,-.1595];facette9(M,[p(0,.012),p(-.16,.05),p(0,i%2?.095:.075),p(.16,.05)],[0,0,-1],[[0,0],[.01,.04],[0,.09],[-.01,.04]],i%2?g9.metal:g9.email)}
   M.box(0,2.085,.02,.72,.05,.44,c,3);frise12(M,0,2.085,-.2015,.68,.030,orn9.feuilles);
   // La scène : un petit pont crénelé où deux chevaliers joutent, sous un pavillon.
   M.box(0,2.125,-.02,.66,.03,.36,0x5f8a48,g9.velours);for(const s of [-1,1]){M.cyl(s*.29,2.36,.09,.012,.012,.46,or12,g9.metal,8);M.lathe(s*.29,2.14,.09,[[.05,0],[.045,.10],[.055,.11],[.055,.15]],0xd9c3a2,g9.pierre,10)}M.lathe(0,2.58,.06,[[.36,0],[.34,.02],[.16,.12],[.05,.20],[0,.24]],0xa8262a,g9.velours,12,{sz:.62});for(let i=0;i<12;i++){const a=(i+.5)*tau/12;M.color(i%2?0xf6ead0:0xa8262a);const p=(q,y)=>[sin(a+q)*.36,2.58+y,.06-cos(a+q)*.36*.62];facette9(M,[p(-.26,0),p(.26,0),p(0,-.065)],[sin(a),0,-cos(a)],[[0,0],[.1,0],[.05,.06]],g9.velours)}M.ball(0,2.835,.06,.022,.026,.022,or12,g9.metal,8)},{vivant:'automate'}],
 oiseau_mecanique:['Oiseau mécanique',135,[.30,.30],'decor','petit',M=>{M.lathe(0,0,0,[[.090,0],[.094,.012],[.080,.022],[.074,.050],[.082,.058],[.080,.066],[.030,.072]],0x2f4a7a,g9.email,18);ceinture12(M,0,.036,0,.078,.022,orn9.perles,or12,14);M.strand(courbe29([[0,.07,.0],[.0,.12,.03],[.02,.17,.01],[0,.205,-.01]]),u=>.010-.003*u,or12,g9.metal,7);for(const [x,y,z,a] of [[.01,.10,.03,1.0],[.02,.14,.02,-1.1],[.012,.17,.015,1.2]])foliole9(M,x,y,z,a,.055,.016,0x3f9a6a);M.cyl(0,.207,-.01,.006,.006,.10,or12,g9.metal,6,{rz:PI/2});M.lathe(-.085,.045,0,[[.006,0],[.006,.03]],or12,g9.metal,6,{rz:PI/2});for(const q of [-1,1])ring3(M,-.125,.045+q*.012,0,.012,.0035,or12,g9.metal,9,{rx:PI/2})},{vivant:'rossignol'}],
 boite_musique:['Boîte à musique',120,[.36,.30],'decor','petit',M=>{const c=0x7a2a34;M.box(0,.045,0,.26,.075,.19,c,g9.email);for(const s of [-1,1])for(const q of [-1,1])M.ball(s*.115,.008,q*.080,.013,.010,.013,or12,g9.metal,7);frise12(M,0,.045,-.0965,.24,.040,orn9.entrelacs);for(const [w,d] of [[.27,.20]])M.box(0,.085,0,w,.008,d,or12,g9.metal);M.box(0,.090,0,.235,.004,.165,0x24407c,g9.velours,{skip:'u'});M.at(0,.090,.095,0,()=>{M.box(0,.070,.006,.262,.14,.012,c,g9.email);M.box(0,.070,-.002,.22,.11,.004,0xcfe0ea,g9.verre,{skip:'b'});for(const s of [-1,1]){M.box(s*.118,.070,-.004,.014,.13,.008,or12,g9.metal);M.box(0,.070+s*.060,-.004,.235,.014,.008,or12,g9.metal)}},{rx:.24});M.lathe(0,.092,-.01,[[.034,0],[.032,.006],[.0,.007]],or12,g9.metal,14);M.strand([[.135,.045,0],[.160,.045,0],[.160,.070,0],[.175,.070,0]],()=>.004,or12,g9.metal,5)},{vivant:'musique'}],
 panier_chat:['Panier du chat',48,[.76,.62],'decor','',M=>{const o=livery(),n=26;for(let j=0;j<6;j++){const y=.025+j*.034,q=1+.035*j,L=[];for(let i=0;i<=n;i++){const a=i*tau/n,e=1+.02*(i+j)%2*0+.018*sin(i*PI+j*PI);const av=abs(sin(a/2-PI/2)),bas=j>3&&abs(angleDiff(a,0))<.75;L.push([sin(a)*.31*q*e,bas?.025+3.2*.034:y,-cos(a)*.245*q*e])}M.strand(L,()=>.019,[0xc9984a,0xb98440,0xd9ac5a][j%3],g9.etoffe,5)}M.lathe(0,.02,0,[[.30,0],[.30,.012],[0,.014]],0xa87838,g9.etoffe,18,{sz:.78});coussin9(M,0,.085,0,.54,.42,.10,o.main);if(!purse.owned.compagnon?.includes('chat')){M.ball(.03,.155,-.02,.052,.052,.052,0xc8405a,g9.etoffe,12);for(const a of [0,.8,1.6])ring3(M,.03,.155,-.02,.052,.0045,0xe06a80,g9.etoffe,14,{rx:a,ry:a*1.3});M.strand(courbe29([[.07,.13,-.05],[.13,.12,-.12],[.05,.115,-.17],[-.06,.12,-.13]]),()=>.0045,0xe06a80,g9.etoffe,5)}},{vivant:'chaton'}],
 candelabre5:['Chandelier à cinq flammes',88,[.36,.36],'decor','petit',M=>{const c=or12;M.lathe(0,0,0,[[.080,0],[.085,.010],[.066,.020],[.028,.032],[.020,.055],[.032,.075],[.018,.095],[.014,.15],[.026,.170],[.013,.19],[.012,.28]],c,g9.metal,14);ceinture12(M,0,.014,0,.0835,.012,orn9.perles,orclair12,12);for(let i=0;i<4;i++){const a=(i+.5)*PI/2,s=sin(a),k=cos(a),p=(r,y)=>[s*r,y,k*r];M.strand(courbe29([p(.012,.185),p(.045,.150),p(.092,.165),p(.112,.215),p(.112,.245)],3),()=>.0065,c,g9.metal,6);M.strand(courbe29([p(.060,.152),p(.072,.190),p(.052,.205),p(.046,.182)],2),()=>.0042,c,g9.metal,5);coupelle12(M,s*.112,.250,k*.112,.024,c);bougie9(M,s*.112,.258,k*.112,.082,.0095,!layered);gemme12(M,s*.112,.216,k*.112,.0075,.030)}coupelle12(M,0,.288,0,.026,c);bougie9(M,0,.296,0,.105,.0105,!layered)},{vivant:'bougies'}],
 brule_parfum:['Brûle-parfum de bronze',62,[.26,.26],'decor','petit',M=>{const c=0x9a6a3c,d=0x3f8f7a;for(let i=0;i<3;i++){const a=i*tau/3;M.strand(courbe29([[sin(a)*.045,.075,cos(a)*.045],[sin(a)*.080,.050,cos(a)*.080],[sin(a)*.066,.018,cos(a)*.066],[sin(a)*.084,.004,cos(a)*.084]]),u=>.013-.004*u,c,g9.metal,7)}M.lathe(0,.055,0,[[.030,0],[.070,.018],[.085,.050],[.078,.080],[.084,.088],[.076,.090]],c,g9.metal,18);ceinture12(M,0,.103,0,.0855,.020,orn9.godrons,orclair12,14);for(let i=0;i<6;i++){const a=i*tau/6;M.ball(sin(a)*.085,.108,-cos(a)*.085,.009,.009,.006,d,g9.email,6)}M.lathe(0,.146,0,[[.080,0],[.074,.030],[.050,.056],[.020,.068],[.012,.076]],c,g9.metal,18);for(let i=0;i<8;i++){const a=i*tau/8;M.ball(sin(a)*.066,.182,-cos(a)*.066,.008,.014,.006,0x1c1210,g9.mat,6,{ry:-a})}M.ball(0,.236,0,.016,.018,.016,orclair12,g9.metal,9);for(const s of [-1,1])M.strand(courbe29([[s*.080,.12,0],[s*.115,.135,0],[s*.112,.100,0],[s*.082,.092,0]]),()=>.0055,orclair12,g9.metal,6)},{vivant:'encens'}],
 armillaire:['Sphère armillaire',195,[.78,.78],'decor','',M=>{const c=0x6a4027;for(let i=0;i<4;i++){const a=(i+.5)*tau/4;M.strand(courbe29([[sin(a)*.04,.40,cos(a)*.04],[sin(a)*.16,.24,cos(a)*.16],[sin(a)*.14,.10,cos(a)*.14],[sin(a)*.27,.02,cos(a)*.27]]),u=>.026-.006*u,c,3,8);M.ball(sin(a)*.27,.024,cos(a)*.27,.026,.022,.026,or12,g9.metal,8)}M.lathe(0,.36,0,[[.05,0],[.075,.04],[.045,.08],[.060,.14],[.030,.18],[.036,.26],[.020,.30]],c,3,14);M.lathe(0,.655,0,[[.022,0],[.034,.012],[.016,.026],[.020,.040]],or12,g9.metal,12);M.lathe(0,.50,0,[[.058,-.010],[.068,0],[.058,.010]],or12,g9.metal,14);M.strand(Array.from({length:13},(_,i)=>{const a=PI*(.5+i/12);return [.33*cos(a)*-1*-1,1.02+.33*sin(a)*1*(1),0]}),()=>.012,or12,g9.metal,7);M.lathe(0,1.02,0,[[.325,-.016],[.350,-.012],[.350,.012],[.325,.016]],or12,g9.metal,34)},{vivant:'armilles'}],
 bocal:['Bocal aux poissons rouges',58,[.34,.34],'decor','petit',M=>{M.lathe(0,0,0,[[.075,0],[.080,.010],[.060,.022]],0x6a4027,3,16);const r=dice(9);for(let i=0;i<22;i++){const a=i*2.4,q=.070*sqrt(i/22);M.ball(sin(a)*q,.040+.006*r(),cos(a)*q,.013,.009,.012,[0xd9c3a2,0x8fa8b8,0xe8dcc8,0xb98a65][i%4],g9.pierre,6)}for(const [x,z,h] of [[-.045,.03,.12],[-.03,.045,.09],[.05,.04,.10]])M.strand(courbe29([[x,.04,z],[x+.012,.04+h*.4,z],[x-.010,.04+h*.75,z],[x+.004,.04+h,z]]),u=>.007*(1-.6*u),0x3f9a5a,g9.feuille,5,{flat:.4});if(!layered)M.ball(0,.13,0,.125,.115,.125,0xbfe0ea,g9.verre,14)},{vivant:'bocal'}],
 // ---- Aux murs et au plafond ----
 tenture_vent:['Tapisserie au dragon d’or',190,[1.44,.12],'mur','mur',M=>{if(!layered)voile12(M);M.at(0,0,0,0,()=>{M.cyl(0,.93,-.045,.019,.019,1.62,0x6a4027,3,10,{rz:PI/2});for(const s of [-1,1]){M.lathe(s*.82,.93,-.045,[[.020,-.02],[.034,0],[.020,.02],[0,.045]],or12,g9.metal,10,{rz:-s*PI/2});M.strand([[s*.62,.93,-.045],[s*.62,.98,-.02],[s*.62,.99,0]],()=>.009,0x4a4654,g9.metal,6)}for(let i=0;i<9;i++)M.lathe((i-4)*.175,.93,-.045,[[.024,-.020],[.027,0],[.024,.020]],0x24407c,g9.etoffe,9,{rz:PI/2})},{s:.8})},{vivant:'tenture',y:1.98,mesure:[-.70,.70,-.78,.80]}],
 coucou:['Coucou des montagnes',140,[.52,.34],'mur','mur',M=>{const c=0x6a4027,c2=0x8a5a34;M.box(0,0,-.075,.30,.30,.15,c2,3);for(const s of [-1,1]){M.at(s*.105,.215,-.095,0,()=>{for(let k=0;k<4;k++)M.box(0,.045-k*.045+(0),0,.30,.014,.25-.01*k,k%2?c:mixColor(c,0xffffff,.14),3)},{rz:s*-.74});}M.color(c2);facette9(M,[[-.15,.15,-.149],[.15,.15,-.149],[0,.285,-.149]],[0,0,-1],[[-.15,0],[.15,0],[0,.13]],g9.bois);M.box(0,.195,-.150,.075,.085,.008,0x1c1210,g9.mat,{skip:'b'});M.lathe(0,-.01,-.152,[[.092,0],[.088,.010],[.078,.008]],or12,g9.metal,22,{rx:-PI/2});M.lathe(0,-.01,-.155,[[.080,0],[0,.001]],0xf4ecd8,g9.email,20,{rx:-PI/2});for(let i=0;i<12;i++){const a=i*tau/12;M.box(sin(a)*.066,-.01+cos(a)*.066,-.1575,.004,i%3?.010:.018,.002,0x3a2218,g9.mat,{rz:-a,skip:'b'})}for(const s of [-1,1]){for(let i=0;i<5;i++)foliole9(M,s*(.15+.012*i),.12-i*.062,-.152,s*(1.0+.28*i),.085,.026,i%2?0x4f8a4a:0x6aa84f);M.ball(s*.155,-.155,-.155,.016,.016,.014,0xc8322a,g9.email,7);M.ball(s*.135,-.170,-.158,.014,.014,.012,0xd8483a,g9.email,7)}M.at(0,.33,-.12,0,()=>{M.ball(0,.0,0,.030,.036,.030,c,3,9);for(const s of [-1,1])for(let i=0;i<3;i++)foliole9(M,s*.02,.0,-.012,s*(.7+i*.45),.075,.020,0x6aa84f)});for(const s of [-1,1]){M.cyl(s*.055,-.36+s*.05,-.06,.0025,.0025,.42+s*-.1,or12,g9.metal,4);M.lathe(s*.055,-.62+s*.10,-.06,[[.006,.075],[.020,.060],[.024,.020],[.018,-.030],[0,-.045]].reverse(),c,3,9)}},{vivant:'coucou',y:1.78,mesure:[-.27,.27,-.68,.40]}],
 papillons:['Papillons sous verre',72,[1.02,.10],'mur','mur',M=>{M.box(0,0,-.012,.76,.52,.012,0xf2ead6,g9.mat,{skip:'b'});const K=[[0x2f7fd0,0x173a70],[0xe8862e,0x3a1c12],[0xf0d048,0x6a4a14],[0x5fb08a,0x1f4a3a],[0xc8506a,0x4a1424],[0x8a5ac8,0x2a1848]];K.forEach(([a,b],i)=>{const x=(i%3-1)*.235,y=(i<3?.115:-.115),A=[[.008,.0],[.085,.075],[.105,.050],[.088,.010],[.010,-.004]],B=[[.008,-.004],[.075,-.012],[.080,-.050],[.050,-.078],[.010,-.030]];for(const s of [-1,1]){for(const [P,k] of [[A,1],[B,.86]]){for(const [q,c,e] of [[1,b,0],[.80,a,.0012]]){const Q=P.map(p=>[x+s*(p[0]*q+.004),y+p[1]*q+(k<1?-.004:.004),-.030-e-abs(p[0])*.10]);M.color(c);const cx=Q.reduce((u,p)=>[u[0]+p[0]/5,u[1]+p[1]/5,u[2]+p[2]/5],[0,0,0]);for(let j=0;j<5;j++)facette9(M,[cx,Q[j],Q[(j+1)%5]],[-s*.2,0,-1],[[0,0],[.02,0],[0,.02]],g9.velours,k)}}M.ball(x+s*.075,y+.048,-.041,.007,.007,.002,0xfff6e0,g9.mat,6);M.strand(courbe29([[x+s*.002,y+.03,-.022],[x+s*.014,y+.065,-.026],[x+s*.026,y+.080,-.026]]),()=>.0014,0x2a1c18,g9.mat,4)}M.ball(x,y,-.024,.0055,.032,.006,0x2a1c18,g9.mat,7);M.box(x,y-.095,-.0195,.09,.014,.002,0xd9c8a0,g9.mat,{skip:'b'})});moulure9(M,.38,.26,'chene')},{y:1.72}],
 faiences:['Trois plats de faïence',54,[1.20,.10],'mur','mur',M=>{[[-.40,0,.17],[0,.04,.215],[.40,0,.17]].forEach(([x,y,r],i)=>M.at(x,y,-.022,0,()=>{M.lathe(0,0,0,[[r*.60,-.014],[r*.66,0],[r,.020],[r*.985,.026],[r*.66,.008],[r*.60,.004],[0,.004]],faience12,g9.email,28,{rx:-PI/2});M.lathe(0,0,0,[[r*.955,.0245],[r*.985,.0265],[r*.93,.0232]],bleu12,g9.email,28,{rx:-PI/2});const n=[10,14,10][i];for(let k=0;k<n;k++){const a=k*tau/n,p=(q,e)=>[sin(a+q)*r*e,cos(a+q)*r*e,-(.0095+(e-.66)*.049)-.0012];M.color(k%2?bleu12:0xd8763a);facette9(M,[p(0,.70),p(-.10,.80),p(0,.92),p(.10,.80)],[0,0,-1],[[0,0],[.01,.02],[0,.04],[-.01,.02]],g9.email)}
    if(i===1){for(let k=0;k<12;k++){const a=k*tau/12;M.color(k%2?0xe8a02e:bleu12);const p=(q,e)=>[sin(a+q)*r*e,cos(a+q)*r*e,-.0062];facette9(M,[p(0,.10),p(-.18,.28),p(0,k%2?.54:.42),p(.18,.28)],[0,0,-1],[[0,0],[.01,.02],[0,.05],[-.01,.02]],g9.email)}M.ball(0,0,-.006,r*.10,r*.10,.005,0xd8763a,g9.email,8)}else{const s=i?-1:1;for(let k=0;k<6;k++)M.ball(s*(-.055+k*.018),.02*sin(k*.9),-.0065,.018-.0016*abs(k-2.4),.014+.004*(k<4),.003,bleu12,g9.email,7);M.color(0xd8763a);facette9(M,[[s*.05,0,-.0072],[s*.085,.026,-.0072],[s*.074,0,-.0072],[s*.085,-.026,-.0072]],[0,0,-1],[[0,0],[.02,.02],[.02,0],[.02,-.02]],g9.email);for(let k=0;k<5;k++)M.strand(courbe29([[-.075+k*.036,-.064,-.006],[-.060+k*.036,-.056,-.006],[-.045+k*.036,-.064,-.006]]),()=>.002,0x5a86c8,g9.email,4)}}))},{y:1.86}],
 etagere_plantes:['Étagère aux plantes',64,[1.16,.28],'mur','mur',M=>{const r=dice(57);M.box(0,-.10,-.125,1.10,.030,.24,0x8a5a34,3);for(const s of [-1,1]){M.strand(courbe29([[s*.42,-.12,-.22],[s*.42,-.17,-.12],[s*.42,-.26,-.02]]),()=>.012,0x4a4654,g9.metal,6);M.box(s*.42,-.19,-.008,.022,.20,.014,0x4a4654,g9.metal)}
   [[-.40,0xc0603c],[-.10,bleu12],[.18,0xb9603c],[.42,0xe8dcc0]].forEach(([x,c],i)=>{M.lathe(x,-.084,-.12,[[.046,0],[.060,.09],[.068,.098],[.068,.120],[.058,.120]],c,i%2?g9.email:g9.mat,14);M.disc(x,.022,-.12,.055,0x3a2618,g9.mat,10);if(i===0)for(let k=0;k<16;k++){const a=k*2.4,h=.10+.12*r();M.strand(courbe29([[x,.02,-.12],[x+.05*sin(a),.02+h*.7,-.12+.05*cos(a)],[x+.12*sin(a),.02+h*.8,-.12+.06*cos(a)-.02],[x+.17*sin(a),.02+h*.35,-.13+.07*cos(a)-.02]]),u=>.007*(1-.75*u),k%2?0x5fa84a:0x8fc05a,g9.feuille,4,{flat:.4})}
    else if(i===1)for(let k=0;k<3;k++){const X=x+(k-1)*.035;let p=[X,.02,-.12];for(let j=0;j<11;j++){const q=[X+(k-1)*.10*min(1,j/4)+.018*sin(j*1.3+k),.05-max(0,j-1.5)*.052+(j<2?.03*j:.03),-.12-.10*min(1,j/2.5)];M.strand([p,q],()=>.0028,0x4f7a3a,g9.feuille,4);for(const s of [-1,1])foliole9(M,q[0],q[1],q[2],s*1.4+.3*sin(j),.040,.013,j%2?0x6fb05a:0x4f9048);p=q}}
    else if(i===2){for(let k=0;k<9;k++){const a=k*.7;M.at(x,.05,-.12,a,()=>M.ball(0,.018*(k%3),-.030,.018,.010,.040,k%2?0x8fc8a8:0x6fae90,g9.feuille,6,{rx:.6}))}M.ball(x,.065,-.12,.020,.026,.020,0xa8d8b8,g9.feuille,7)}
    else{M.strand([[x,.02,-.12],[x+.01,.20,-.125]],()=>.005,0x5f9a45,g9.feuille,5);for(let k=0;k<6;k++)foliole9(M,x+.004*k,.05+k*.022,-.13,(k%2?1:-1)*(1.0-.06*k),.085,.022,0x5f9a45);for(let k=0;k<3;k++)fleur9(M,x+(k-1)*.045,.21+.035*(k===1),-.145,.036,[0xf6a03c,0xf2d048,0xe8604a][k],0x6a2a14,8)}})},{y:1.72}],
 girandoles:['Miroir aux girandoles',210,[.98,.30],'mur','mur',M=>{const n=30,X=.26,Y=.36,P=Array.from({length:n},(_,i)=>[sin(i*tau/n)*X,cos(i*tau/n)*Y]);M.color(0xffffff);if(M.genreDe){M.mesure(X,Y);for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];facette9(M,[[0,0,-.014],[a[0],a[1],-.014],[b[0],b[1],-.014]],[0,0,-1],[[0,0],a,b],g9.glace)}M.demi=0}else M.lathe(0,0,-.01,[[X,0],[0,.002]],0xbfd4e4,0,n,{rx:-PI/2,sz:Y/X});rondeur9(M,X,'or',n,Y/X);for(let i=0;i<5;i++){const a=(i-2)*.55;acanthe9(M,sin(a)*(X+.11),cos(a)*(Y+.12),-.05,a,i===2?1.35:.95)}for(const s of [-1,1])acanthe9(M,s*.14,-Y-.12,-.05,s*2.6,.9)
   for(const s of [-1,1]){const B=[[s*(X+.05),-.18,-.05],[s*(X+.12),-.25,-.12],[s*(X+.17),-.19,-.17],[s*(X+.16),-.11,-.17]];M.strand(courbe29(B),()=>.0085,or12,g9.metal,7);bobeche9(M,s*(X+.16),-.10,-.17,or12,.032);bougie9(M,s*(X+.16),-.082,-.17,.12,.013,!layered);for(let i=0;i<5;i++){const a=i*tau/5;gemme12(M,s*(X+.16)+sin(a)*.030,-.128,-.17+cos(a)*.030,.008,.030)}}},{vivant:'girandoles',y:1.74,miroir:[.26,.36,-.014],mesure:[-.48,.48,-.52,.56]}],
 pendeloques:['Grand lustre à pendeloques',320,[1.24,1.24],'plafond','plafond',M=>{const c=or12;chaine9b(M,0,-.30,0,0,or12,.012);M.lathe(0,-.98,0,[[0,-.08],[.030,-.06],[.018,-.03],[.060,.02],[.085,.10],[.045,.18],[.026,.26],[.050,.34],[.075,.42],[.040,.50],[.022,.60],[.030,.68]],c,g9.metal,16);const B=(n,R9,y,h,ph)=>{for(let i=0;i<n;i++){const a=(i+ph)*tau/n,s=sin(a),k=cos(a),p=(r,v)=>[s*r,v,k*r];M.strand(courbe29([p(.05,y),p(R9*.35,y-.10),p(R9*.75,y-.08),p(R9,y+.02),p(R9,y+h)],2),()=>.010,c,g9.metal,6);M.strand(courbe29([p(R9*.45,y-.095),p(R9*.52,y-.02),p(R9*.40,y+.02),p(R9*.34,y-.03)],2),()=>.006,c,g9.metal,4);coupelle12(M,s*R9,y+h+.020,k*R9,.040,c);bougie9(M,s*R9,y+h+.028,k*R9,.12,.014,!layered);for(let j=0;j<5;j++){const b=j*tau/5;gemme12(M,s*R9+sin(b)*.036,y+h-.020,k*R9+cos(b)*.036,.0085,.034)}gemme12(M,s*R9,y-.055,k*R9,.014,.060)
     const a1=(i+1+ph)*tau/n,q0=p(R9,y+h-.01),q1=[sin(a1)*R9,y+h-.01,cos(a1)*R9],m=layered?8:6;for(let j=1;j<m;j++){const u=j/m;gemme12(M,mix(q0[0],q1[0],u),mix(q0[1],q1[1],u)-.085*4*u*(1-u),mix(q0[2],q1[2],u),j%2?.0085:.006,j%2?.020:.012)}}};B(8,.52,-.88,.10,0);B(4,.30,-.60,.09,.5);for(let i=0;i<8;i++){const a=i*tau/8;for(let j=1;j<6;j++){const u=j/6;gemme12(M,sin(a)*mix(.03,.50,u)*.62,-.42-.40*u-.06*4*u*(1-u),cos(a)*mix(.03,.50,u)*.62,.0075,.018)}}gemme12(M,0,-1.13,0,.030,.085)},{vivant:'pendeloques',lueur:1}],
 tapis_dragon:['Tapis au dragon',180,[2.62,1.80],'mur','tapis',M=>tapis29(M,2.46,1.74,{fond:0x1f3a5c,bord:0x7a1c24,fil:0xe0b45a,semis:(M,X,Z)=>{const c=0xe8b448,c2=0xb8782c,y=.0245,P=[];for(let i=0;i<=34;i++){const u=i/34,a=-.6+u*7.4,R9=.18+.36*u;P.push([-.06+sin(a)*R9*1.25,-cos(a)*R9*.92,.020+.075*sin(PI*min(1,u*1.12))])}for(const [q,d,e] of [[1.22,c2,0],[1,c,.0012]])for(let i=0;i<P.length-1;i++){const [x,z,w]=P[i],[X1,Z1,w1]=P[i+1],l=hypot(X1-x,Z1-z)||1,nx=-(Z1-z)/l,nz=(X1-x)/l;M.color(d);facette9(M,[[x+nx*w*q,y+e,z+nz*w*q],[X1+nx*w1*q,y+e,Z1+nz*w1*q],[X1-nx*w1*q,y+e,Z1-nz*w1*q],[x-nx*w*q,y+e,z-nz*w*q]],[0,1,0],[[i*.05,w],[i*.05+.05,w1],[i*.05+.05,-w1],[i*.05,-w]],g9.etoffe)}
    for(let i=2;i<31;i+=2){const [x,z,w]=P[i];losange29(M,x,z,w*.55,w*.35,y+.0026,0xa8382c)}const [hx,hz]=P.at(-1),T9=(L,d,e=.003)=>{M.color(d);const m=L.length;for(let i=1;i<m-1;i++)facette9(M,[L[0],L[i],L[i+1]].map(p=>[hx+p[0],y+e,hz+p[1]]),[0,1,0],[[0,0],[.1,0],[0,.1]],g9.etoffe)};T9([[-.10,-.02],[-.02,-.11],[.13,-.09],[.24,-.02],[.24,.03],[.11,.05],[.02,.10],[-.08,.08]],c);T9([[-.05,-.09],[-.16,-.20],[-.13,-.07]],c);T9([[-.02,.09],[-.14,.19],[-.10,.06]],c);T9([[.05,-.045],[.09,-.050],[.075,-.015]],0x1a1014,.004);for(const s of [-1,1])for(let k=0;k<3;k++){const b=P[12],a=-1.0+k*.45;M.color(k%2?c2:c);facette9(M,[[b[0],y+.0034,b[1]],[b[0]+s*(.18+.18*k)*cos(a)*1.1,y+.0034,b[1]-.10-.30*(1-k*.2)*s],[b[0]+s*(.32+.16*k)*cos(a+.4),y+.0034,b[1]-.04-.22*(1-k*.3)*s]],[0,1,0],[[0,0],[.2,0],[0,.2]],g9.etoffe)}for(const s of [-1,1])for(const q of [-1,1])losange29(M,s*(X-.16),q*(Z-.15),.12,.10,.0245,c)}})],
 // ---- La cour ----
 nympheas:['Bassin aux nénuphars',230,[2.02,1.78],'decor','',M=>{const n=20,A=.86,B=.74;for(let i=0;i<n;i++){const h=i*tau/n,x=sin(h)*A,z=-cos(h)*B;M.box(x,.17,z,.30,.34,.20,[0xcdb594,0xb9a386,0xd9c3a2][i%3],2,{ry:-atan2(sin(h)/A,cos(h)/B),fade:.7});M.box(x*1.0,.365,z*1.0,.31,.07,.26,i%2?0xe0cba8:0xd6bf9a,10,{ry:-atan2(sin(h)/A,cos(h)/B)})}M.lathe(0,.12,0,[[.82,0],[0,.001]],0x24404a,0,22,{sz:.86});
   for(const [x,z,r,a] of [[-.34,-.20,.16,.4],[.10,-.34,.13,2],[.36,.06,.15,4],[-.12,.26,.14,1],[-.48,.16,.11,3],[.22,.36,.10,5]]){M.color(0x4f8f45);const m=M.vert(x,.292,z,0,1,0,0,0,6),k=12;for(let i=0;i<=k;i++){const h=a+.25+i*(tau-.5)/k;M.vert(x+sin(h)*r,.294+.006*sin(h*3),z+cos(h)*r,.2*sin(h),1,.2*cos(h),sin(h)*r,cos(h)*r,6,0,0,1.12)}for(let i=0;i<k;i++)M.tri(m,m+1+i,m+2+i)}for(const [x,z,c] of [[-.30,-.16,0xf6c8dc],[.36,.10,0xffffff],[-.10,.30,0xf59ab8]])for(let k=0;k<3;k++)for(let i=0;i<8;i++){const h=i*tau/8+k*.4,q=.052-.014*k;M.ball(x+sin(h)*q,.315+.016*k,z+cos(h)*q,.017,.011,.036-.006*k,k===2?0xffe07a:c,0,6,{ry:h,rx:-.5-.3*k})}
   for(const [x,z] of [[-.62,.36],[-.55,.42],[-.66,.28]]){M.strand([[x,.20,z],[x-.02,.60,z+.02],[x-.03,.86,z+.02]],()=>.009,0x5f8f3f,0,5,{sway:.01});M.cyl(x-.03,.93,z+.02,.022,.022,.15,0x6a3f24,9,7);M.strand([[x,.20,z],[x+.10,.55,z-.02],[x+.20,.74,z-.04]],u=>.012*(1-.8*u),0x6fa548,6,4,{flat:.3})}for(const [x,z,q] of [[.78,-.52,.13],[-.80,-.44,.15],[.70,.60,.14]])futaie.touffe(M,x,.09,z,q,{graine:floor(x*90),fleurs:[0xffffff,0x9f8ae0],n:6,nf:4});M.at(.50,.40,-.60,.6,()=>{M.ball(0,.045,0,.060,.045,.070,0x6fb04a,0,10);M.ball(0,.085,-.035,.046,.036,.044,0x7fc05a,0,9);for(const s of [-1,1]){M.ball(s*.026,.115,-.045,.016,.016,.016,0x7fc05a,0,7);M.ball(s*.028,.120,-.056,.009,.010,.007,0x18140f,0,6);M.ball(s*.060,.025,.02,.030,.024,.046,0x5f9a40,0,7);M.ball(s*.050,.008,-.06,.022,.008,.024,0x7fc05a,0,6)}})},{dehors:true,vivant:'bassin'}],
 statue_heros:['Statue du premier champion',260,[1.30,1.02],'decor','',M=>{const c=0xd2c6b0;M.box(0,.05,0,.94,.10,.94,0xb9a88c,10,{fade:.75});M.box(0,.30,0,.74,.42,.74,0xcdbb9c,2);M.box(0,.535,0,.86,.07,.86,0xddcdb0,10);M.box(0,.13,0,.82,.06,.82,0xddcdb0,10);for(let i=0;i<4;i++)M.at(0,0,0,i*PI/2,()=>{M.box(0,.31,-.374,.46,.22,.012,0xb5a485,10,{skip:'b'});if(!i)for(let k=0;k<7;k++){const a=(k-3)*.42;M.ball(sin(a)*.085,.305+cos(a)*.075,-.384,.016,.034,.010,0xc8b45a,4,6,{rz:-a})}});gisant12(M,c);const r=dice(5);for(let i=0;i<5;i++)futaie.touffe(M,r(-.42,.42),.06,-.44+r(-.02,.03),.085,{graine:300+i,fleurs:i%2?[0xffffff]:null,n:5,nf:i%2?3:0,c:0x5f8f45})},{dehors:true}],
 banc_lions:['Banc de pierre aux lions',110,[1.96,.66],'assise','',M=>{const c=0xdccbac,c2=0xc4b190;for(const s of [-1,1]){M.box(s*.70,.05,0,.34,.10,.58,c2,10,{fade:.75});M.at(s*.70,.10,0,0,()=>{M.ball(0,.13,.04,.105,.13,.17,c,17,11);M.ball(0,.235,-.13,.090,.095,.085,c,17,11);for(let i=0;i<10;i++){const a=i*tau/10;M.ball(sin(a)*.095,.235+cos(a)*.10,-.10,.034,.036,.040,c2,17,6)}M.ball(0,.205,-.205,.042,.032,.036,c,17,8);M.ball(0,.222,-.236,.014,.009,.008,0x8a7a62,0,6);for(const q of [-1,1]){M.ball(q*.034,.262,-.200,.010,.010,.008,0x6a5c48,0,6);M.strand([[q*.065,.16,-.12],[q*.070,.04,-.17],[q*.070,.012,-.20]],u=>.036-.006*u,c,17,7);M.ball(q*.070,.016,-.225,.038,.020,.040,c,17,7);M.ball(q*.085,.07,.12,.050,.070,.080,c,17,8)}})}M.box(0,.445,0,1.74,.085,.60,c,10);M.box(0,.495,0,1.66,.025,.54,mixColor(c,0xffffff,.18),10);for(let i=0;i<15;i++)M.ball(-.78+i*.1114,.440,-.303,.026,.026,.010,c2,17,6);M.box(0,.78,.255,1.60,.52,.085,c,10);M.lathe(0,1.02,.255,[[.80,-.043],[.80,.043]],c,10,18,{rx:PI/2,arc:PI,from:PI/2*3,sz:.20});for(const x of [-.55,0,.55])rosace13(M,x,.80,.208,.125,c2,c);const g=futaie.touffe;g(M,-.88,.08,.22,.12,{graine:71,n:6,nf:0});g(M,.86,.08,.20,.13,{graine:73,fleurs:[0xf59ab8],n:6,nf:4})},{dehors:true}],
 four_pain:['Four à pain',220,[1.56,1.36],'decor','',M=>{const r=dice(12);M.box(0,.36,.06,1.40,.72,1.10,0xc9b292,2,{fade:.72});M.box(0,.745,.03,1.52,.07,1.22,0xe0cba8,10);for(let j=0;j<6;j++){const v=j/6*PI/2,R9=.60*cos(v),y=.78+.62*sin(v),n=max(5,Math.round(R9*22));for(let i=0;i<n;i++){const h=(i+(j%2)*.5)*tau/n,x=sin(h)*R9,z=.10-cos(h)*R9*.86;if(j<3&&abs(angleDiff(h,0))<.62)continue;M.box(x,y,z,tau*R9/n*.96,.19,.13,[0xb5603f,0xa8503a,0xc47a55][(i*5+j)%3],7,{ry:-h,rx:v*.9})}}M.ball(0,1.40,.10,.17,.05,.15,0xa8503a,7,10);for(let i=0;i<9;i++){const a=PI*(i/8)-PI/2;M.box(sin(a)*.31,.80+cos(a)*.36,-.475,.115,.115,.16,i%2?0xe0cba8:0xcdb594,10,{rz:-a})}M.box(0,.93,-.44,.52,.34,.02,0x1c1210,0);M.box(0,.83,-.455,.44,.10,.012,0xff7a26,0,{glow:-1.2});M.box(0,.36,-.495,.62,.44,.03,0x241812,0);for(let i=0;i<9;i++)M.cyl(-.22+(i%5)*.11+(i>4?.055:0),.22+floor(i/5)*.11,-.46,.050,.050,.12,[0x8a5a34,0x9a6a3c][i%2],3,8,{rx:PI/2});
   M.box(.28,1.56,.42,.26,.72,.26,0xc9b292,2);M.box(.28,1.94,.42,.34,.06,.34,0xe0cba8,10);M.lathe(.28,1.97,.42,[[.09,0],[.10,.10],[.085,.16]],0xb5603f,0,10);M.at(-.62,.79,-.38,0,()=>{for(const [x,z,a] of [[0,0,.3],[.02,.17,-.4]]){M.ball(x,.055,z,.095,.058,.062,0xc98540,0,10,{ry:a,shade:.3})}M.ball(.0,.13,.08,.085,.050,.056,0xd9984e,0,10,{ry:.9,shade:.3})});M.strand([[.70,.04,-.56],[.60,1.50,-.30]],()=>.016,0xb07a45,3,6);M.box(.595,1.58,-.285,.20,.26,.018,0xb98350,3,{rx:-.18});futaie.touffe(M,-.70,.10,-.52,.14,{graine:81,fleurs:[0xf6c244],n:6,nf:4})},{dehors:true,vivant:'fournil',feu:[0,.80,-.40,.26]}],
 pigeonnier:['Pigeonnier sur son mât',150,[.92,.92],'decor','',M=>{const c=0xf0e6d0;for(let i=0;i<4;i++){const h=i*PI/2;M.strand([[sin(h)*.36,.02,cos(h)*.36],[sin(h)*.06,.46,cos(h)*.06]],()=>.030,0x6a4027,3,6)}M.cyl(0,.95,0,.060,.070,1.90,0x7a4a2c,3,10);M.lathe(0,1.80,0,[[.10,0],[.36,.10],[.40,.12],[.40,.16]],0x8a5a34,3,8);M.lathe(0,1.96,0,[[.32,0],[.32,.58]],c,1,8);for(let j=0;j<2;j++)for(let i=0;i<8;i++){const h=(i+.5)*tau/8;if((i+j)%2)continue;M.at(sin(h)*.297,2.10+j*.27,-cos(h)*.297,-h,()=>{M.lathe(0,0,-.002,[[.062,0],[0,.001]],0x1c1410,0,12,{rx:-PI/2});M.lathe(0,0,0,[[.066,0],[.078,.010],[.066,.016]],0x8a5a34,3,12,{rx:-PI/2});M.box(0,-.085,-.05,.17,.016,.10,0x8a5a34,3)})}for(let i=0;i<8;i++){const h=i*tau/8;M.box(sin(h)*.325,2.25,-cos(h)*.325,.045,.60,.045,0x6a4027,3,{ry:-h})}M.lathe(0,2.52,0,[[.46,0],[.44,.03],[.24,.28],[.09,.48],[0,.60]],0xa8503a,4,8);for(let j=1;j<5;j++)M.lathe(0,2.52+j*.115,0,[[.455-.095*j,-.02],[.470-.095*j,-.01],[.440-.095*j,.012]],0x8a3a2a,4,8);M.ball(0,3.13,0,.035,.045,.035,brass,0,8);const P=(x,y,z,a,k)=>M.at(x,y,z,a,()=>{M.ball(0,.055,0,.045,.044,.072,k,0,9);M.ball(0,.115,-.055,.028,.030,.030,k,0,8);M.lathe(0,.112,-.082,[[.008,0],[0,.020]],0xe8a02e,0,5,{rx:-PI/2});M.box(0,.050,.080,.050,.012,.075,mixColor(k,0,.25),0,{rx:-.2});for(const s of [-1,1]){M.ball(s*.040,.060,.012,.014,.030,.056,mixColor(k,0,.14),0,7);M.ball(s*.022,.121,-.066,.005,.005,.004,0x1a1010,0,5)}});P(.30,1.96,-.22,.6,0xf6f2ea);P(-.33,1.96,-.14,-1.2,0xb8bcc8);P(.05,2.99,-.13,2.2,0xf6f2ea)},{dehors:true}],
 epouvantail:['Épouvantail',40,[1.14,.60],'decor','',M=>{const p=0xe0bc6a;M.cyl(0,.72,0,.030,.036,1.44,0x7a4a2c,3,8);M.cyl(0,1.18,0,.022,.022,1.02,0x8a5a34,3,7,{rz:PI/2});M.lathe(0,.72,0,[[.26,0],[.22,.10],[.17,.30],[.20,.48],[.12,.56]],0x8a3a34,9,12);for(let i=0;i<9;i++){const h=i*tau/9;M.sheet([[sin(h)*.255,.73,-cos(h)*.255],[sin(h+.5)*.255,.73,-cos(h+.5)*.255],[sin(h+.25)*.28,.60-.03*(i%2),-cos(h+.25)*.28]],i%2?0x7a3230:0x9a463e,9)}for(const s of [-1,1]){M.strand([[s*.16,1.18,0],[s*.44,1.17,0]],u=>.072-.012*u,0x8a3a34,9,9);for(let i=0;i<9;i++)M.strand([[s*.42,1.16+.02*sin(i),.02*cos(i)],[s*(.52+.02*(i%3)),1.13+.05*sin(i*1.4),.05*cos(i*1.4)]],()=>.006,p,0,4)}M.box(-.07,1.02,-.185,.10,.11,.012,0x4a7a8f,9,{rz:.15});M.box(.08,.90,-.215,.09,.09,.012,0xe0b04a,9,{rz:-.2});M.strand([[-.19,.98,-.02],[0,.955,-.20],[.19,.98,-.02]],()=>.014,0xc9a56b,9,5)
   M.ball(0,1.50,0,.150,.165,.145,0xe0c48a,9,14);for(const s of [-1,1]){M.ball(s*.055,1.53,-.132,.018,.022,.010,0x2a1c18,0,8);M.box(s*.055,1.578,-.137,.045,.010,.006,0x7a4a2c,0,{rz:s*-.25})}M.strand([[-.060,1.450,-.130],[-.030,1.430,-.140],[.030,1.430,-.140],[.060,1.450,-.130]],()=>.006,0x5a2a1c,0,4);for(let i=-2;i<=2;i++)M.box(i*.024,1.434+.003*i*i,-.145,.005,.022,.005,0x5a2a1c,0);M.lathe(0,1.485,-.140,[[.018,0],[0,.040]],0xe8862e,0,7,{rx:-PI/2});for(let i=0;i<14;i++){const h=i*tau/14;M.strand([[sin(h)*.10,1.37,cos(h)*.10],[sin(h)*.16,1.30-.02*(i%2),cos(h)*.16]],()=>.007,p,0,4)}M.lathe(0,1.60,0,[[.27,0],[.255,.02],[.155,.035],[.140,.12],[.075,.20],[.030,.30],[0,.33]],0x6a5030,9,14,{rx:.08});M.lathe(0,1.638,.003,[[.158,0],[.150,.030]],0xb0302a,9,14,{rx:.08});M.at(.40,1.24,0,.7,()=>{M.ball(0,.05,0,.038,.036,.060,0x24222c,0,8);M.ball(0,.098,-.045,.026,.026,.028,0x24222c,0,7);M.lathe(0,.095,-.070,[[.009,0],[0,.030]],0xe8a02e,0,5,{rx:-PI/2});M.box(0,.050,.075,.040,.010,.060,0x1a1820,0)});futaie.touffe(M,.10,.08,-.14,.12,{graine:91,fleurs:[0xf6c244,0xe8483f],n:6,nf:4})},{dehors:true}],
 brouette:['Brouette fleurie',52,[1.36,.66],'decor','',M=>{M.at(.50,.21,0,0,()=>{M.lathe(0,0,0,[[.155,-.022],[.205,-.022],[.210,0],[.205,.022],[.155,.022]],0x7a4a2c,3,18,{rx:PI/2});for(let i=0;i<6;i++)M.box(0,0,0,.022,.34,.026,0x8a5a34,3,{rz:i*PI/6});M.cyl(0,0,0,.038,.038,.09,iron,0,9,{rx:PI/2})});for(const s of [-1,1]){M.strand([[.52,.21,s*.075],[.20,.30,s*.20],[-.62,.44,s*.27]],()=>.022,0x6a4027,3,7);M.strand([[-.18,.36,s*.23],[-.24,.02,s*.24]],()=>.022,0x6a4027,3,6);M.ball(-.63,.442,s*.27,.028,.026,.026,0xb98350,3,7)}M.box(-.02,.37,0,.66,.035,.40,0x8a5a34,11);for(const s of [-1,1])M.box(-.02,.48,s*.225,.70,.21,.030,0xa8743f,11,{rx:s*.22});M.box(.32,.48,0,.030,.21,.42,0xa8743f,11,{rz:-.30});M.box(-.36,.47,0,.030,.19,.42,0xa8743f,11,{rz:.22});M.box(-.02,.50,0,.62,.08,.40,0x4a3020,12);const C9=[[0xe8485f],[0xffffff,0xf6c244],[0x9f8ae0],[0xf59ab8,0xffffff],[0xf6a03c]];for(let i=0;i<13;i++){const x=-.30+(i%5)*.14+.03*(i%2),z=(floor(i/5)-1)*.135;futaie.touffe(M,x,.60+.03*(i%3),z,.125,{graine:120+i,fleurs:C9[i%5],n:6,nf:5,c:i%2?0x5f9a45:0x7fb058})}futaie.touffe(M,.36,.50,.14,.10,{graine:140,fleurs:[0xffffff],n:5,nf:3})},{dehors:true}],
 lanterne_pierre:['Lanterne de pierre',94,[.66,.60],'decor','',M=>{const c=0xb9b2a4,c2=0xa29a8c;M.lathe(0,0,0,[[.26,0],[.26,.06],[.20,.10],[.13,.13],[.105,.20],[.10,.52],[.12,.60],[.21,.67],[.24,.70],[.24,.74]],c,10,8);for(let i=0;i<4;i++){const h=(i+.5)*PI/2;M.box(sin(h)*.165,.885,cos(h)*.165,.065,.29,.065,c,10,{ry:h})}M.box(0,.885,0,.20,.27,.20,0xffd07a,0,{glow:-1.15});for(let r=0;r<4;r++)M.at(0,0,0,r*PI/2,()=>{for(const x of [-.045,.045])M.box(x,.885,-.108,.012,.27,.010,0x5a4030,3);M.box(0,.885,-.108,.18,.012,.010,0x5a4030,3)});M.box(0,1.045,0,.40,.04,.40,c2,10);M.lathe(0,1.06,0,[[.40,0],[.385,.035],[.20,.13],[.10,.20],[.07,.21]],c,10,4,{from:PI/4});M.lathe(0,1.27,0,[[.06,0],[.085,.03],[.045,.06],[.060,.10],[0,.16]],c2,10,8);for(const [x,y,z,s] of [[.18,1.16,-.16,.08],[-.24,.05,.06,.09],[.02,.72,-.22,.05]])M.ball(x,y,z,s,s*.35,s*.8,0x6f8f4a,6,7);futaie.touffe(M,.20,.07,-.18,.10,{graine:151,fleurs:[0xffffff],n:5,nf:3})},{dehors:true,lueur:1}]}
// Une pendeloque : un cristal à six pans, étiré.
function gemme12(M,x,y,z,r,h){const n=5;M.color(0xdcecf6);for(let i=0;i<n;i++){const a=i*tau/n,b=a+tau/n,m=(a+b)/2,p=q=>[x+sin(q)*r,y,z-cos(q)*r],Z=[[0,0],[r,0],[0,r]];facette9(M,[p(a),p(b),[x,y+h*.35,z]],[sin(m),.7,-cos(m)],Z,g9.email,[1.35,.72,1.1,.84,1.5][i]);facette9(M,[p(a),p(b),[x,y-h*.65,z]],[sin(m),-.5,-cos(m)],Z,g9.email,[.8,1.3,.66,1.45,.95][i])}}
const rosace13=(M,x,y,z,r,c,c2,n=8)=>{for(let i=0;i<n;i++){const a=i*tau/n;M.ball(x+sin(a)*r*.52,y+cos(a)*r*.52,z,r*.15,r*.40,.018,i%2?c:c2,17,7,{rz:-a})}M.ball(x,y,z-.006,r*.22,r*.22,.022,c2,17,9)}
// Un chevalier de pierre : le corps des figurines, son heaume et son cimier, tout dans le même calcaire, l'épée plantée devant lui.
function gisant12(M,c){const E=new Etal11(),q=new T.Color(c),t9={motif:0,pal:Array.from({length:nbTeintes9},()=>new T.Vector4(q.r,q.g,q.b,0))},W=lieu11(0,.57,0,0,.74);const corps=corps11('','terre',.8);E.pose(corps.suitGeometry(),W,t9);const tete=W.clone().multiply(lieu11(0,1.618,0));E.pose(stock('heaume-croise',()=>forgeHead('croise'),2),tete,t9);E.pose(formeEcu11('ecu',420,2),W.clone().multiply(lieu11(-.58,.96,-.50,.42,.74)),t9);const v=V(),n3=new T.Matrix3();for(const {g,W:w} of E.L){const A=g.attributes,f=M.n;n3.getNormalMatrix(w);M.color(c);for(let i=0;i<A.position.count;i++){v.fromBufferAttribute(A.position,i).applyMatrix4(w);const p=[v.x,v.y,v.z];v.fromBufferAttribute(A.normal,i).applyMatrix3(n3).normalize();M.vert(...p,v.x,v.y,v.z,p[0]+p[2],p[1],17,0,0,(.62+.42*min(1.2,A.dye.getY(i)))*(.80+.20*max(0,v.y+.4)))}for(let i=0;i<g.index.count;i+=3)M.tri(f+g.index.getX(i),f+g.index.getX(i+1),f+g.index.getX(i+2))}
 M.at(.42,.60,-.32,0,()=>{M.box(0,.40,0,.050,.62,.016,mixColor(c,0xffffff,.1),10);M.box(0,.72,0,.22,.036,.036,c,10);M.cyl(0,.80,0,.018,.018,.13,c,10,7);M.ball(0,.88,0,.028,.028,.028,c,17,8)})}
// La tapisserie du vent : un fond de laine, une bordure, un dragon d'or et un soleil ; assez de points pour onduler.
function voile12(M){M.at(0,0,0,0,()=>voile13(M),{s:.8})}
function voile13(M){
 const X=.76,Y=.90,z=-.045,o=livery(),nu=14,nv=18,l=M.genreDe?g9.tissage-0:9,grille=(x0,x1,y0,y1,e,c,a=nu,b=nv,k=()=>1)=>{const f=M.n;M.color(c);for(let j=0;j<=b;j++)for(let i=0;i<=a;i++){const x=mix(x0,x1,i/a),y=mix(y0,y1,j/b);M.vert(x,y,z-e,0,0,-1,x,y,g9.etoffe,0,0,k(x,y))}for(let j=0;j<b;j++)for(let i=0;i<a;i++){const p=f+j*(a+1)+i;M.tri(p,p+1,p+a+2);M.tri(p,p+a+2,p+a+1)}}
 grille(-X,X,-Y,Y,0,0x7a1c24);for(const s of [-1,1]){grille(-X,X,s*(Y-.05)-.012,s*(Y-.05)+.012,.0016,0xe0b45a,nu,1);grille(s*(X-.05)-.012,s*(X-.05)+.012,-Y,Y,.0016,0xe0b45a,1,nv)}grille(-X+.10,X-.10,-Y+.10,Y-.10,.0014,0x1f3564,nu,nv,(x,y)=>.86+.3*Math.exp(-(x*x*3+(y-.35)**2*4)))
 for(let i=0;i<22;i++)for(const s of [-1,1]){const u=(i+.5)/22;losange13(M,mix(-X,X,u),s*(Y-.05),.022,.022,z-.0030,0xf6e2b0);if(i<20)losange13(M,s*(X-.05),mix(-Y,Y,(i+.5)/20),.022,.022,z-.0030,0xf6e2b0)}
 for(let i=0;i<16;i++){const a=i*tau/16,p=(q,r)=>[.30+sin(a+q)*r,.55+cos(a+q)*r,z-.0030];M.color(i%2?0xe8b448:0xf6d880);facette9(M,[p(-.12,.085),p(0,i%2?.19:.155),p(.12,.085)],[0,0,-1],[[0,0],[.02,.08],[.04,0]],g9.etoffe)}{const p=[];for(let i=0;i<14;i++)p.push([.30+sin(i*tau/14)*.088,.55+cos(i*tau/14)*.088]);M.color(0xf6d880);for(let i=1;i<13;i++)facette9(M,[p[0],p[i],p[i+1]].map(q=>[q[0],q[1],z-.0032]),[0,0,-1],[[0,0],[.05,0],[0,.05]],g9.etoffe)}
 const P=[];for(let i=0;i<=40;i++){const u=i/40;P.push([-.36+.50*sin(u*5.6+.3)*(1-.25*u)+.26*u,-.68+1.12*u,.018+.072*sin(PI*min(1,u*1.1))])}for(const [q,c,e] of [[1.24,0x9a5a1c,.0030],[1,0xe8b448,.0040]])for(let i=0;i<40;i++){const [x,y,w]=P[i],[x1,y1,w1]=P[i+1],L=hypot(x1-x,y1-y)||1,nx=-(y1-y)/L,ny=(x1-x)/L;M.color(c);facette9(M,[[x+nx*w*q,y+ny*w*q,z-e],[x1+nx*w1*q,y1+ny*w1*q,z-e],[x1-nx*w1*q,y1-ny*w1*q,z-e],[x-nx*w*q,y-ny*w*q,z-e]],[0,0,-1],[[i*.03,w],[i*.03+.03,w1],[i*.03+.03,-w1],[i*.03,-w]],g9.etoffe)}for(let i=3;i<37;i+=2)losange13(M,P[i][0],P[i][1],P[i][2]*.42,P[i][2]*.42,z-.0050,0xb8402c)
 const [hx,hy]=P[40],F=(L,c,e=.0056)=>{M.color(c);for(let i=1;i<L.length-1;i++)facette9(M,[L[0],L[i],L[i+1]].map(p=>[hx+p[0],hy+p[1],z-e]),[0,0,-1],[[0,0],[.05,0],[0,.05]],g9.etoffe)};F([[.10,-.02],[.04,.07],[-.08,.075],[-.21,.03],[-.22,-.01],[-.10,-.035],[0,-.075],[.08,-.06]],0xe8b448);F([[.03,.06],[.15,.16],[.09,.03]],0xe8b448);F([[-.02,.07],[.05,.18],[.04,.06]],0xc98632);F([[-.055,.040],[-.085,.046],[-.075,.020]],0x1a1014,.0064);F([[-.21,.0],[-.34,-.03],[-.27,.0],[-.35,.04]],0xd8482c)
 for(const [i,s] of [[17,1],[17,-1]]){const b=P[i];for(let k=0;k<4;k++){const a=.5+k*.34,r=.36-.045*k,p=(q,m)=>[b[0]+s*sin(q)*r*m,b[1]+.02+cos(q)*r*m];M.color(k%2?0xb8782c:0xe0a640);const A=p(a-.17,1),B=p(a+.17,.94);facette9(M,[[b[0],b[1]+.02,z-.0048],[...A,z-.0048],[...B,z-.0048]],[0,0,-1],[[0,0],[.1,.2],[-.1,.2]],g9.etoffe)}}
 for(let i=0;i<25;i++)M.box(-X+.03+i*(2*X-.06)/24,-Y-.032,z,.022,.064,.006,i%2?0xe0b45a:0xf6e2b0,g9.etoffe)}
const losange13=(M,x,y,a,b,z,c)=>{M.color(c);facette9(M,[[x-a,y,z],[x,y+b,z],[x+a,y,z],[x,y-b,z]],[0,0,-1],[[-a,0],[0,b],[a,0],[0,-b]],g9.etoffe)}
for(const [k,[name,price,size,shelf,kind,make,o={}]] of Object.entries(ouvrages12))furnishings[k]={name,price,make,size,shelf,kind,...o}
//@@ fleuriste.js
'use strict'
// Le fleuriste. Bouquets, vases et plantes de la maison, à la taille d'un petit chevalier : une fleur lui remplit la main, un bouquet lui arrive au menton quand il est sur la table.
// Rien n'est posé au bout d'un bâton : la tige part du fond du vase, passe le col, ploie sous sa fleur ; chaque fleur a un calice, des pétales qui se creusent, un cœur, et son âge.
//   M : le maçon de la pièce     p, d : un point, une direction, dans son repère     o.v : ce qui vit au même endroit d'une saison à l'autre
const tons13=(()=>{const q=new Map(),k=new T.Color();return c=>{let v=q.get(c);if(!v){k.setHex(c);q.set(c,v=[k.r,k.g,k.b])}return v}})()
const peindre13=(M,A,B,u,k=1)=>{M.r=mix(A[0],B[0],u)*k;M.g=mix(A[1],B[1],u)*k;M.b=mix(A[2],B[2],u)*k}
const unit13=v=>{const l=hypot(...v)||1;return [v[0]/l,v[1]/l,v[2]/l]},croix13=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],plus13=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],entre13=(a,b,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u),mix(a[2],b[2],u)]
// Le repère d'une fleur : p son pied, d où elle regarde, a et b en travers, tournés de h.
const repere13=(p,d,h=0)=>{const D=unit13(d),A=unit13(croix13(abs(D[1])>.96?[1,0,0]:[0,1,0],D)),B=croix13(D,A),c=cos(h),s=sin(h);return {p,d:D,a:plus13(A.map(v=>v*c),B,s),b:plus13(B.map(v=>v*c),A,-s)}}
const tri13=(M,a,b,c)=>Orfevre.prototype.tri.call(M,a,b,c) // une face tourne comme ses normales, chez tous les maçons
// ---- Le pétale ------------------------------------------------------------------------------------------------------------
// Il quitte le cœur en montant de e, puis s'ouvre de « ouvre » jusqu'à sa pointe ; ses bords remontent de creux. rangs : [où, largeur]. A vers B : du pied à la pointe.
// faces : 1 le dessus, 2 le dessous, 3 les deux. mince : deux points de large au lieu de trois. fripe : le bord ondule.
const dard13=[[0,.62],[.62,1],[1,.12]],forme13={plein:[[0,.24],[.32,.80],[.66,1],[.90,.80],[1,.36]],rond:[[0,.30],[.28,.80],[.60,1],[.86,.82],[1,.34]],ovale:[[0,.34],[.30,.90],[.62,.95],[.87,.56],[1,.06]],fin:[[0,.48],[.52,1],[.88,.80],[1,.22]],large:[[0,0],[.66,.86],[1,.74]],kite:[[0,0],[.58,1],[1,0]],obus:[[0,.36],[.36,1],[.74,.82],[1,.10]],ample:[[0,.24],[.28,.72],[.58,.98],[.84,.98],[1,.62]],dard:[[0,.62],[1,0]],coupe:[[0,.52],[.42,1],[.80,.86],[1,.30]],lance:[[0,.12],[.36,1],[.72,.62],[1,0]],oeuf:[[0,.30],[.28,.90],[.58,1],[.84,.68],[1,.10]],grain:[[0,.34],[.48,1],[1,0]]}
function petale13(M,F,h,{r=.008,haut=0,L=.05,W=.03,e=.4,ouvre=.5,creux=.25,rangs=forme13.plein,A,B,g=g9.velours,faces=3,mince=false,fripe=0,k=1,graine=0,dos=null,pointe=0}){
 const c=cos(h),s=sin(h),R9=plus13(F.a.map(v=>v*c),F.b,s),S=plus13(F.b.map(v=>v*c),F.a,-s)
 for(const f of [1,-1]){if(!(faces&(f>0?1:2)))continue;const plat=f<0&&faces===3,G=plat?dos||envers13(rangs):rangs,fin9=mince||plat,L9=[];let x=r,y=haut,u0=0 // l'envers se taille plus simplement : on ne le voit que de derrière
  for(const [u,w9] of G){const q=e-ouvre*(u+u0)/2,a=e-ouvre*u,w=w9*W/2;x+=cos(q)*L*(u-u0);y+=sin(q)*L*(u-u0);u0=u
   const n=[0,1,2].map(i=>F.d[i]*cos(a)-R9[i]*sin(a)),C=[0,1,2].map(i=>F.p[i]+R9[i]*x+F.d[i]*y),l=[];const k9=k*(f>0?1:.82)*mix(.56,1.08,min(1,u*1.25)**.8)
   for(const j of w<1e-5?[0]:fin9?[-1,1]:[-1,0,1]){peindre13(M,A,B,u,k9*(j||fin9?1.03:.90+.10*u));const z=abs(j)*creux*w*1.6+(fripe&&u>.6?fripe*L*sin(graine*5.1+j*2.3+h*7):0);const v=pointe&&!j&&u>.99?pointe*L:0;l.push(M.vert(...[0,1,2].map(i=>C[i]+S[i]*j*w+n[i]*z+R9[i]*v*cos(a)+F.d[i]*v*sin(a)),...[0,1,2].map(i=>f*(n[i]-S[i]*j*creux*1.1)),u*L,j*w,g))}L9.push(l)}
  for(let q=0;q<L9.length-1;q++){const a=L9[q],b=L9[q+1];if(a.length===1)for(let j=0;j<b.length-1;j++)tri13(M,a[0],b[j],b[j+1]);else if(b.length===1)for(let j=0;j<a.length-1;j++)tri13(M,a[j],a[j+1],b[0]);else for(let j=0;j<a.length-1;j++){tri13(M,a[j],a[j+1],b[j]);tri13(M,a[j+1],b[j+1],b[j])}}}}
// Un fleuron : étroit au pied, évasé, cinq dents au bout ; vu des deux côtés.
function fleuron13(M,F,h,{r=0,L=.05,W=.03,e=.4,ouvre=.3,A,B,k=1,g=g9.velours}){const c=cos(h),s=sin(h),R9=plus13(F.a.map(v=>v*c),F.b,s),S=plus13(F.b.map(v=>v*c),F.a,-s),pt=(u,v)=>{const q=e-ouvre*u*.5,x=r+cos(q)*L*u,y=sin(q)*L*u+abs(v)*W*.22;return [0,1,2].map(i=>F.p[i]+R9[i]*x+F.d[i]*y+S[i]*v*W)},n=[0,1,2].map(i=>F.d[i]*cos(e)-R9[i]*sin(e)),P=[[0,-.10],[0,.10],[.52,.27],[.80,.50],[.76,.30],[.96,.27],[.82,.11],[1,0],[.82,-.11],[.96,-.27],[.76,-.30],[.80,-.50],[.52,-.27]]
 for(const f of [1,-1]){const m=M.n,K=f>0?P:[P[0],P[1],P[3],P[5],P[7],P[9],P[11]];for(const [u,v] of [[.50,0],...K]){peindre13(M,A,B,u,k*(f>0?1:.8)*mix(.62,1.10,u)*(u===.50?.9:1));M.vert(...pt(u,v),...[0,1,2].map(i=>f*(n[i]-S[i]*v*.9)),u*L,v*W,g)}for(let i=0;i<K.length;i++)tri13(M,m,m+1+i,m+1+(i+1)%K.length)}}
const envers13=(()=>{const q=new Map();return G=>{let v=q.get(G);if(!v){const m=G.reduce((p,r,i)=>r[1]>G[p][1]?i:p,0),z=G.length-1;q.set(G,v=G.length<3||m===0?G:m===z?[G[0],G[z]]:[G[0],G[m],G[z]])}return v}})()
// Le cœur : un petit dôme à deux tons. Le calice : ce qui attache la fleur à sa tige, avec ses sépales. Les étamines : des fils et leurs grains.
function coeur13(M,F,r,h,{A,B,n=7,haut=0,g=g9.mat}){const at=(q,y,a)=>[0,1,2].map(i=>F.p[i]+(F.a[i]*cos(a)+F.b[i]*sin(a))*q+F.d[i]*(haut+y)),m=M.n;peindre13(M,A,B,1,1.10);M.vert(...at(0,h,0),...F.d,0,0,g);for(const [q,y,u,k] of [[.62,.76,.75,1],[1,0,0,.72]]){peindre13(M,A,B,u,k);for(let i=0;i<n;i++){const a=i*tau/n+(q>.9?PI/n:0),N=[0,1,2].map(j=>(F.a[j]*cos(a)+F.b[j]*sin(a))*q+F.d[j]*(1.15-q));M.vert(...at(r*q,h*y,a),...N,q*r*cos(a),q*r*sin(a),g)}}for(let i=0;i<n;i++){const j=(i+1)%n;tri13(M,m,m+1+i,m+1+j);tri13(M,m+1+i,m+1+n+i,m+1+j);tri13(M,m+1+j,m+1+n+i,m+1+n+j)}}
function calice13(M,F,r0,r1,h,c,{sepales=0,L=.02,e=.2,n=5}={}){const m=M.n,A=tons13(c);for(const [q,y,k] of [[r0,-h,.72],[r1,0,1.05]]){peindre13(M,A,A,0,k);for(let i=0;i<=n;i++){const a=i*tau/n,R9=[0,1,2].map(j=>F.a[j]*cos(a)+F.b[j]*sin(a));M.vert(...[0,1,2].map(j=>F.p[j]+R9[j]*q+F.d[j]*y),...R9,a*q,y,g9.feuille)}}for(let i=0;i<n;i++){tri13(M,m+i,m+i+1,m+n+1+i);tri13(M,m+i+1,m+n+2+i,m+n+1+i)}for(let i=0;i<sepales;i++)petale13(M,F,(i+.5)*tau/sepales,{r:r1*.8,haut:-h*.1,L,W:L*.44,e,ouvre:.3,creux:.1,rangs:forme13.dard,A,B:A,g:g9.feuille,faces:2,mince:true})}
function etamines13(M,F,n,r0,r1,h,c,bout,w=.0016){const A=tons13(c),B=tons13(bout);for(let i=0;i<n;i++){const a=i*tau/n+.3,R9=[0,1,2].map(j=>F.a[j]*cos(a)+F.b[j]*sin(a)),S=[0,1,2].map(j=>F.b[j]*cos(a)-F.a[j]*sin(a)),q=r1*(i%2?1:.78),y=h*(i%2?.84:1),P=(x,Y,k)=>[0,1,2].map(j=>F.p[j]+R9[j]*x+F.d[j]*Y+S[j]*k);peindre13(M,A,B,0,.9);let m=M.n;for(const p of [P(r0,h*.1,-w),P(r0,h*.1,w),P(q,y,0)])M.vert(...p,...F.d.map((v,j)=>v*.8-R9[j]*.4),0,0,g9.mat);tri13(M,m,m+1,m+2);peindre13(M,B,B,0,1.05);m=M.n;for(const p of [P(q-w*2.2,y,0),P(q,y+w,-w*2.2),P(q+w*2.2,y,0),P(q,y+w,w*2.2)])M.vert(...p,...F.d,0,0,g9.mat);tri13(M,m,m+1,m+2);tri13(M,m,m+2,m+3)}}
const baie13=(M,p,s,c,d=[0,1,0])=>{const F=repere13(p,d),A=tons13(c),n=4,m=M.n,at=(q,y,a)=>[0,1,2].map(i=>(F.a[i]*cos(a)+F.b[i]*sin(a))*q+F.d[i]*y);M.color(c);for(const [q,y,k] of [[0,1,1.15],[.86,.50,1.08],[.86,-.50,.84],[0,-1,.66]]){peindre13(M,A,A,0,k);for(let i=0;i<(q?n:1);i++){const v=at(q,y,i*tau/n+(y<0?PI/n:0));M.vert(...plus13(p,v,s),...v,0,0,g9.email)}}for(let i=0;i<n;i++){const j=(i+1)%n,a=m+1,b=m+1+n;tri13(M,m,a+i,a+j);tri13(M,a+i,b+i,a+j);tri13(M,a+j,b+i,b+j);tri13(M,m+1+2*n,b+i,b+j)}}
// ---- La tige et la feuille ---------------------------------------------------------------------------------------------------
const vert13=[0x5c9440,0x74ad4c,0x4a8038,0x8cbf5c]
const tige13=(M,P,r,c=0x6a9c48,n=3)=>M.strand(P,u=>r*(1-.32*u),c,g9.feuille,n)
// Une feuille : p son attache, d vers où elle part, n son dessus ; courbe : ce qu'elle perd en route.
const feuille13=(M,p,d,n,L,W,{c=0x6fa548,c2=0x9ccc62,courbe=.8,creux=.22,rangs=forme13.lance,k=1,e=0,faces=3,mince=false}={})=>{const D=unit13(d),g=n[0]*D[0]+n[1]*D[1]+n[2]*D[2],N=unit13(plus13(n,D,-g));petale13(M,{p,d:N,a:D,b:croix13(N,D)},0,{r:0,L,W,e,ouvre:courbe,creux,rangs,A:tons13(c),B:tons13(c2),g:g9.feuille,k,faces,mince})}
// ---- Les fleurs : (M, F, s, o). F : repère au sommet de la tige ; s : le rayon ouvert ; age : 0 bouton, 1 ouverte, 1,4 passée ; c : [pied, pointe, cœur] ---------------------
const fleurs13={
 marguerite(M,F,s,{age=1,c=[0xf6ecd2,0xffffff,0xf2b22c],graine=0,n=13}={}){const r=dice(700+graine),[a,b,q]=c.map(tons13);calice13(M,F,s*.07,s*.27,s*.20,0x6f9a48);for(let i=0;i<n;i++)petale13(M,F,i*tau/n+r(-.05,.05),{r:s*.20,haut:s*(i%2?.02:.0),L:s*r(.74,.86),W:s*.40,e:mix(1.35,.20,clamp(age))-max(0,age-1)*1.6+r(-.10,.10),ouvre:.42+r(-.1,.2),creux:.12,rangs:forme13.fin,A:a,B:b,mince:true,dos:dard13});coeur13(M,F,s*.29,s*.17,{A:tons13(0xc47a1c),B:q,n:7,haut:s*.03})},
 coquelicot(M,F,s,{age=1,c=[0x8a1418,0xff4a34,0x23202a],graine=0}={}){const r=dice(740+graine),[a,b,q]=c.map(tons13);calice13(M,F,s*.05,s*.13,s*.10,0x7da356);for(let i=0;i<4;i++)petale13(M,F,i*PI/2+(i%2?.12:0)+r(-.08,.08),{r:s*.05,haut:i%2?s*.05:0,L:s*r(.98,1.10),W:s*(i%2?1.18:1.38),e:mix(1.45,.74,clamp(age))-max(0,age-1)*.9+(i%2?.10:0),ouvre:.62,creux:.30,rangs:forme13.ample,A:entre13(a,b,.40),B:b,fripe:.08,graine:graine+i});coeur13(M,F,s*.17,s*.20,{A:q,B:tons13(0x8aa05a),n:6,haut:s*.06});etamines13(M,F,7,s*.16,s*.34,s*.22,0x2a2430,0x15121c,s*.016)},
 // Bleuet : une couronne de fleurons en cornet, chacun à cinq dents, autour d'un cœur violet hérissé ; dessous, un gros bouton écailleux.
 bleuet(M,F,s,{age=1,c=[0x20349c,0x5a8cff,0x7a3fb0],graine=0}={}){const r=dice(760+graine),[a,b,q]=c.map(tons13);coeur13(M,{...F,p:plus13(F.p,F.d,-s*.30),d:F.d},s*.21,s*.30,{A:tons13(0x4a6a34),B:tons13(0x8aa858),n:7,g:g9.feuille});calice13(M,{...F,p:plus13(F.p,F.d,-s*.28)},s*.08,s*.21,s*.22,0x5f7f40);for(let i=0;i<9;i++)fleuron13(M,F,i*tau/9+r(-.10,.10),{r:s*.07,L:s*r(.84,1.0),W:s*r(.62,.72),e:mix(1.35,i%2?.50:.24,clamp(age))+r(-.08,.08),ouvre:.10,A:a,B:b,k:r(.9,1.08)});for(let i=0;i<9;i++)petale13(M,F,i*tau/9+.4,{r:s*.03,L:s*(i%2?.40:.30),W:s*.075,e:1.18-.1*(i%3),ouvre:.35,creux:0,rangs:forme13.kite,A:q,B:entre13(q,tons13(0xffffff),.30),mince:true,faces:1})},
 // Rose et pivoine : un cœur roulé, une coupe serrée autour, puis les couronnes qui s'ouvrent l'une après l'autre.
 rose(M,F,s,{age=1,c=[0xc02a48,0xf0708c,0],graine=0,tours=3}={}){const r=dice(780+graine),[a,b]=c.map(tons13),o=clamp(age,0,1.3);calice13(M,F,s*.08,s*.24,s*.22,0x5f8f40,{sepales:4,L:s*.48,e:-.2})
  coeur13(M,F,s*.20,s*.30,{A:entre13(a,b,.30),B:a.map(v=>v*.62),n:6,haut:s*.22,g:g9.velours});[[3,.62,.62,1.34,.42,.13,.16,2],[4,.80,.86,1.02,.62,.15,.08,3],[5,1.0,1.10,.50,.26,.16,0,3]].slice(0,tours).forEach(([n,L,W,e,ouvre,q,h9,f],j)=>{for(let i=0;i<n;i++)petale13(M,F,(i+j*.5)*tau/n+r(-.08,.08),{r:s*q,haut:s*h9,L:s*L*r(.95,1.06),W:s*W,e:mix(e+.30,e,o)-(j===2?(o-1)*.5:0)+r(-.05,.05),ouvre:mix(-.10,ouvre,o)-(j===2&&o>1?-(o-1):0),creux:.46-.12*j,rangs:forme13.plein,A:entre13(a,b,.06+.10*j),B:entre13(b,a,.34-.17*j),faces:f,k:.90+.06*j})})},
 // Tulipe : une coupe en œuf. Trois pétales dehors, trois dedans, qui se touchent bord à bord ; passée, ils s'ouvrent et l'un d'eux se renverse.
 tulipe(M,F,s,{age=1,c=[0xd8342c,0xff6a48,0xf6c244],graine=0}={}){const r=dice(800+graine),[a,b,q]=c.map(tons13),p=max(0,age-1);calice13(M,F,s*.08,s*.20,s*.07,0x7fa858);for(let i=0;i<6;i++){const d=i%2;petale13(M,F,i*PI/3+r(-.04,.04),{r:s*(d?.16:.10),haut:d?-s*.02:s*.04,L:s*1.78*r(.96,1.04),W:s*(d?1.30:1.16),e:mix(.62,.50,clamp(age))-p*.35,ouvre:mix(-1.50,-1.30,clamp(age))+p*(i===1?4.2:2.4),creux:.46,rangs:forme13.oeuf,A:d?entre13(a,q,.22):a,B:b,faces:d?3:2,k:d?1.04:.90})}},
 jonquille(M,F,s,{age=1,c=[0xf6c22c,0xffe678,0xf28a1c],graine=0}={}){const r=dice(820+graine),[a,b,q]=c.map(tons13);calice13(M,F,s*.07,s*.15,s*.26,0x8aa850);for(let i=0;i<6;i++)petale13(M,F,i*PI/3+r(-.06,.06),{r:s*.10,haut:i%2?0:s*.02,L:s*r(.88,.98),W:s*.56,e:mix(1.4,.16,clamp(age)),ouvre:.24,creux:.18,rangs:forme13.ovale,A:a,B:b});const m=M.n,n=7;for(const [x,y,k,f] of [[.14,.02,.8,1],[.22,.34,1,1],[.33,.44,1.1,1],[.30,.42,.8,-1],[.10,.10,.45,-1]]){peindre13(M,q,q,0,k);for(let i=0;i<=n;i++){const h=i*tau/n,w=x*(y>.4?1+.10*(i%2?1:-1):1),R9=[0,1,2].map(j=>F.a[j]*cos(h)+F.b[j]*sin(h));M.vert(...[0,1,2].map(j=>F.p[j]+R9[j]*w*s+F.d[j]*y*s),...R9.map((v,j)=>f*v+F.d[j]*(f<0?.5:-.1)),h*.02,y*s,g9.velours)}}for(let j=0;j<4;j++)for(let i=0;i<n;i++){const z=m+j*(n+1)+i;tri13(M,z,z+1,z+n+1);tri13(M,z+1,z+n+2,z+n+1)}},
 dahlia(M,F,s,{age=1,c=[0xa82a5c,0xf07aa8,0xf6c244],graine=0}={}){const r=dice(840+graine),[a,b,q]=c.map(tons13);calice13(M,F,s*.08,s*.28,s*.20,0x5f8f40);[[10,1,.32,.12,.18],[8,.76,.34,.56,.13],[6,.50,.32,1.02,.07]].forEach(([n,L,W,e,q9],j)=>{for(let i=0;i<n;i++)petale13(M,F,(i+j*.5)*tau/n+r(-.06,.06),{r:s*q9,haut:s*.07*j,L:s*L*r(.94,1.05)-s*q9,W:s*W,e:mix(1.45,e,clamp(age))-max(0,age-1)*.8+r(-.06,.06),ouvre:.22-.1*j,creux:.42,rangs:forme13.fin,A:entre13(a,b,j*.12),B:entre13(b,a,j*.16),mince:true,dos:dard13,faces:j?1:3})});coeur13(M,F,s*.14,s*.10,{A:a,B:q,n:5,haut:s*.20})},
 tournesol(M,F,s,{age=1,c=[0xe89a1c,0xffd23a,0x3a2014],graine=0}={}){const r=dice(860+graine),[a,b,q]=c.map(tons13);calice13(M,F,s*.08,s*.44,s*.14,0x6f9a48);for(let i=0;i<14;i++)petale13(M,F,i*tau/14+r(-.06,.06),{r:s*.42,haut:i%2?s*.03:0,L:s*r(.52,.66),W:s*.34,e:mix(1.4,.30,clamp(age))+r(-.18,.18),ouvre:.45,creux:.24,rangs:forme13.fin,A:a,B:b,mince:true,dos:dard13});coeur13(M,F,s*.47,s*.12,{A:q,B:tons13(0x7a4a1c),n:10,haut:s*.02})},
 // Bouton : un œuf de pétales enroulés, serré dans ses sépales.
 bouton(M,F,s,{c=[0xc02a48,0xf0708c],graine=0}={}){const [a,b]=c.map(tons13),n=6,m=M.n,at=(q,y,h)=>[0,1,2].map(i=>F.p[i]+(F.a[i]*cos(h)+F.b[i]*sin(h))*q*s+F.d[i]*y*s);for(const [q,y,u,e] of [[.30,.10,0,-.3],[.52,.62,.35,.1],[.40,1.22,.75,.55],[.10,1.66,1,.9]])for(let i=0;i<n;i++){const h=i*tau/n+y*.55,k=q*(i%2?1:.90);peindre13(M,a,b,u,i%2?1.06:.84);M.vert(...at(k,y,h),...[0,1,2].map(j=>F.a[j]*cos(h)+F.b[j]*sin(h)+F.d[j]*e),h*.1,y*s,g9.velours)}for(let j=0;j<3;j++)for(let i=0;i<n;i++){const p=m+j*n+i,q=m+j*n+(i+1)%n;tri13(M,p,q,p+n);tri13(M,q,q+n,p+n)}{const z=M.n;peindre13(M,b,a,.4);M.vert(...at(0,1.70,0),...F.d,0,0,g9.velours);for(let i=0;i<n;i++)tri13(M,z,m+3*n+i,m+3*n+(i+1)%n)}calice13(M,F,s*.12,s*.36,s*.30,0x6f9a48,{sepales:4,L:s*.95,e:1.22})},
 hellebore(M,F,s,o={}){fleurs13.anemone(M,F,s,{c:[0xcfe0a8,0xfffaf2,0xd8d25a],...o})},
 anemone(M,F,s,{age=1,c=[0xf6ecf2,0xe88ab0,0x2a2238],graine=0,n=6}={}){const r=dice(880+graine),[a,b,q]=c.map(tons13);calice13(M,F,s*.06,s*.14,s*.10,0x7da356);for(let i=0;i<n;i++)petale13(M,F,i*tau/n+r(-.08,.08),{r:s*.08,haut:i%2?s*.03:0,L:s*r(.88,1.0),W:s*.90,e:mix(1.4,.42,clamp(age))-max(0,age-1)*.7,ouvre:.30,creux:.26,rangs:i%2?forme13.rond:forme13.plein,A:a,B:b});coeur13(M,F,s*.17,s*.14,{A:q,B:q,n:5,haut:s*.04});etamines13(M,F,6,s*.15,s*.34,s*.12,c[2],c[2],s*.020)},
 // Fleur d'arbre : cinq pétales légers, un point de couleur.
 fleurette(M,F,s,{c=[0xf0a0bc,0xfff0f4,0xd8486c],age=1,graine=0}={}){const r=dice(890+graine),[a,b,q]=c.map(tons13);for(let i=0;i<5;i++)petale13(M,F,i*tau/5+r(-.1,.1),{r:0,L:s*r(.9,1.05),W:s*.92,e:mix(1.3,.36,clamp(age)),ouvre:.3,creux:.22,rangs:forme13.ovale,A:a,B:b,mince:true,dos:dard13});coeur13(M,F,s*.20,s*.16,{A:q,B:tons13(0xffe08a),n:4,haut:s*.03})}}
// Ce qui pousse tout le long de sa tige : épis, blé, rameaux, brindilles. P : les points de la tige ; de : où l'épi commence.
const long13=(P,u)=>{const k=u*(P.length-1),i=min(P.length-2,floor(k)),f=k-i;return {p:entre13(P[i],P[i+1],f),d:unit13([0,1,2].map(j=>P[i+1][j]-P[i][j]))}}
const epis13={
 // Pied-d'alouette, lavande, muflier : des fleurettes en vis, de plus en plus petites, des boutons au sommet.
 epi(M,P,s,{c=[0x4a4fc8,0x93a4ff],n=14,de=.45,graine=0,petales=5}={}){const r=dice(900+graine),[a,b]=c.map(tons13);for(let i=0;i<n;i++){const u=i/(n-1),{p,d}=long13(P,mix(de,.985,u)),h=i*2.39996+r(-.2,.2),q=s*mix(1.15,.38,u**1.1),R9=repere13(p,d,h),D=unit13(plus13(R9.a,d,.25+u*1.1)),F=repere13(plus13(p,D,q*.26),D,h);if(u>.78){petale13(M,F,0,{r:0,haut:-q*.3,L:q*1.5,W:q,e:1.45,ouvre:-.2,creux:.4,rangs:forme13.grain,A:a,B:b,faces:2,mince:true});petale13(M,F,PI,{r:0,haut:-q*.3,L:q*1.5,W:q,e:1.45,ouvre:-.2,creux:.4,rangs:forme13.grain,A:a,B:b,faces:2,mince:true});continue}for(let j=0;j<petales;j++)petale13(M,F,j*tau/petales+h,{r:0,L:q*.98,W:q*.96,e:.46,ouvre:.4,creux:.18,rangs:forme13.kite,A:entre13(a,b,.1+.5*u),B:b,faces:1,mince:true,k:r(.90,1.10)});petale13(M,F,h,{r:-q*.10,haut:q*.16,L:q*.34,W:q*.26,e:.2,ouvre:0,creux:0,rangs:forme13.dard,A:tons13(0xfff2c8),B:tons13(0xffffff),faces:1,mince:true})}},
 lavande(M,P,s,{c=[0x5a4aa8,0xa08ae0],n=16,de=.60,graine=0}={}){const r=dice(910+graine),[a,b]=c.map(tons13);for(let i=0;i<n;i++){const u=i/(n-1),{p,d}=long13(P,mix(de,.99,u)),R9=repere13(p,d,i*2.39996);petale13(M,{p,d:R9.b,a:d,b:R9.a},0,{r:0,L:s*mix(1.1,.7,u),W:s*.62,e:.55,ouvre:.5,creux:.5,rangs:forme13.grain,A:a,B:b,mince:true,k:r(.85,1.1)});petale13(M,{p,d:R9.b.map(v=>-v),a:d,b:R9.a.map(v=>-v)},0,{r:0,L:s*mix(1.1,.7,u),W:s*.62,e:.55,ouvre:.5,creux:.5,rangs:forme13.grain,A:a,B:b,faces:1,mince:true,k:r(.85,1.1)})}},
 ble(M,P,s,{c=[0xdca040,0xffeaa4],n=10,de=.70,graine=0}={}){const [a,b]=c.map(tons13);for(let i=0;i<n;i++){const u=i/(n-1),{p,d}=long13(P,mix(de,.97,u)),R9=repere13(p,d,(i%2)*PI+.5+(i%3-1)*.34),q=s*(1-.35*u*u);for(const f of [1,-1])petale13(M,{p,d:R9.a.map(v=>v*f),a:d,b:R9.b.map(v=>v*f)},0,{r:-q*.2,haut:f>0?q*.14:0,L:q*1.7,W:q*.72,e:f>0?.50:-.20,ouvre:f*.55,creux:.55,rangs:forme13.grain,A:a,B:b,faces:1,mince:f<0});if(i%2===0||u>.9)petale13(M,{p:plus13(p,d,q),d:R9.b,a:unit13(plus13(d,R9.a,.30)),b:R9.a},0,{r:0,L:s*3.0,W:s*.10,e:0,ouvre:0,creux:0,rangs:forme13.dard,A:b,B:b,mince:true})}},
 // Un rameau : des feuilles deux à deux, rondes ou longues.
 rameau(M,P,s,{c=0x6f9a80,c2=0xa8c8a8,n=5,de=.28,rangs=forme13.obus,W=.96,courbe=.3,graine=0,e=.35}={}){const r=dice(920+graine);for(let i=0;i<n;i++){const u=i/(n-1),{p,d}=long13(P,mix(de,.96,u)),R9=repere13(p,d,i*1.35+graine);for(const q of i===n-1?[1]:[1,-1])feuille13(M,p,i===n-1?d:plus13(R9.a.map(v=>v*q),d,.55),plus13(d,R9.a,-q*.6),s*mix(1,.62,u)*r(.9,1.1),s*W*mix(1,.62,u),{c,c2,courbe,creux:.12,rangs,e:0,mince:true})}},
 // De la gypsophile, des ombelles : une poussière de fleurettes au bout de fils.
 brume(M,P,s,{c=[0xf0ecdc,0xffffff],n=14,graine=0,etendue=1,q=.135}={}){const r=dice(940+graine),{p,d}=long13(P,1),A=tons13(0x86ac60),[a,b]=c.map(tons13),F=repere13(p,d);for(let i=0;i<n;i++){const th=1.15*sqrt((i+.5)/n)*etendue,h=i*2.39996+graine,D=unit13([0,1,2].map(j=>F.d[j]*cos(th)+(F.a[j]*cos(h)+F.b[j]*sin(h))*sin(th))),l=s*r(.72,1.12),z=plus13(p,D,l),B9=plus13(p,d,-s*(.2+.5*r())),S=unit13(croix13(D,abs(D[1])>.9?[1,0,0]:[0,1,0])),w=.0015;peindre13(M,A,A,0,.95);for(const f of [1,-1]){const m=M.n,N=croix13(S,D).map(v=>v*f);for(const v of [plus13(B9,S,w),plus13(B9,S,-w),plus13(z,S,-w*.8),plus13(z,S,w*.8)])M.vert(...v,...N,0,0,g9.feuille);tri13(M,m,m+1,m+2);tri13(M,m,m+2,m+3)}
  const G=repere13(z,D,h),t9=s*q*r(.75,1.3);for(const f of [1,-1]){const m=M.n;peindre13(M,a,b,1,f>0?1.08:.80);M.vert(...plus13(z,D,t9*(f>0?.62:-.40)),...D.map(v=>v*f),0,0,g9.velours);for(let j=0;j<4;j++){const x=j*PI/2+i,R9=[0,1,2].map(e=>G.a[e]*cos(x)+G.b[e]*sin(x));M.vert(...plus13(z,R9,t9*.62),...R9.map((v,e)=>v+D[e]*f*.3),R9[0]*t9,R9[1]*t9,g9.velours)}for(let j=0;j<4;j++)tri13(M,m,m+1+j,m+1+(j+1)%4)}}},
 // Houx, églantier : des baies par deux ou trois, à l'aisselle des feuilles.
 baies(M,P,s,{c=0xd0242c,n=7,de=.35,feuille=0x2f6a3c,graine=0,houx=true}={}){const r=dice(960+graine);for(let i=0;i<n;i++){const {p,d}=long13(P,mix(de,.99,i/(n-1))),R9=repere13(p,d,i*2.1),q=i%2?1:-1;if(houx||i%2)feuille13(M,p,plus13(R9.a.map(v=>v*q),d,.45),plus13(d,R9.a,-q*.4),s*3.6,s*2.4,{c:feuille,c2:mixColor(feuille,0xffffff,.18),courbe:.5,creux:.5,rangs:[[0,.2],[.26,1],[.42,.62],[.60,.92],[.76,.5],[1,0]],mince:true});for(let j=0;j<(i%3?1:2);j++){const D=unit13([0,1,2].map(e=>-R9.a[e]*q+R9.b[e]*r(-.8,.8)+d[e]*.2)),z=plus13(p,D,s*.9);baie13(M,z,s*.66,c,D)}}}}
// ---- Le vase ----------------------------------------------------------------------------------------------------------------------
// Tourné par anneaux : [rayon, hauteur, couleur]. Chaque bande porte sa couleur, sans une facette de plus ; côtes : le ventre se godronne. Le col a une épaisseur, le dedans est sombre, l'eau y dort.
function tour13(M,P,n=18,{g=g9.email,cotes=0,creux=.05,x=0,y=0,z=0,k0=.72}={}){for(let j=0;j<P.length-1;j++){const [r0,y0,c,g8=g]=P[j],[r1,y1]=P[j+1];if(c===null)continue;M.color(c);const m=M.n,A=tons13(c);for(const q of [j,j+1]){const [r,h]=P[q],a=P[max(0,q-1)],b=P[min(P.length-1,q+1)],dr=b[0]-a[0],dy=b[1]-a[1],L=hypot(dr,dy)||1;peindre13(M,A,A,0,mix(k0,1,clamp(h/.06)));for(let i=0;i<=n;i++){const t9=i*tau/n,w=cotes?1+creux*(cos(t9*cotes)-.4)*clamp(sin(PI*clamp((h-P[0][1])/(P.at(-1)[1]-P[0][1])*1.05))):1,s=sin(t9),c9=-cos(t9),e=cotes?creux*cotes*sin(t9*cotes)*.8:0;M.vert(x+s*r*w,y+h,z+c9*r*w,s*dy/L+c9*e*-1,-dr/L,c9*dy/L+s*e,t9*max(.03,r),h,g8)}}for(let i=0;i<n;i++){const a=m+i,b=a+n+1;if(r0>1e-4)tri13(M,a,a+1,b);if(r1>1e-4)tri13(M,a+1,b+1,b)}}}
// Une fleurette peinte sur la panse, à la main : pétales au pinceau, un cœur, deux feuilles. r(y) : le rayon de la panse à cette hauteur.
const motif13=(M,h,y,s,R9,c,coeur,feuille,n=6)=>{const e=.0016,pt=(u,v)=>{const Y=y+v,q=R9(Y)+e,a=h+u/q;return [sin(a)*q,Y,-cos(a)*q]},N=(u,v)=>{const Y=y+v,a=h+u/R9(Y),d=(R9(Y+.004)-R9(Y-.004))/.008;return [sin(a),-d,-cos(a)]},plaque=(L,c9)=>{M.color(c9);const m=M.n;for(const [u,v] of L)M.vert(...pt(u,v),...N(u,v),u,v,g9.email);for(let i=1;i<L.length-1;i++)tri13(M,m,m+i,m+i+1)};for(let i=0;i<n;i++){const a=i*tau/n,p=(q,r)=>[sin(a+q)*r*s,cos(a+q)*r*s];plaque([p(0,.22),p(-.40,.70),p(0,1.02),p(.40,.70)],c)}plaque(Array.from({length:5},(_,i)=>[sin(i*tau/5)*s*.28,cos(i*tau/5)*s*.28]),coeur);if(feuille!==undefined)for(const q of [-1,1])plaque([[q*s*.55,-s*1.0],[q*s*1.35,-s*.70],[q*s*2.05,-s*1.05],[q*s*1.25,-s*1.35]],feuille)}
// ---- La composition ---------------------------------------------------------------------------------------------------------------------
// Un bouquet : L, la liste de ce que l'on y met : [quoi, taille, vers où (tour), combien il penche, longueur, réglages]. Les tiges se croisent au fond, passent le col et ploient.
// vase : { y : hauteur du bord, r : rayon du col, fond }. ployer : le poids des fleurs. Rend la place de chaque fleur.
function bouquet13(M,vase,L,{graine=1,ployer=.22,tige=.0052,feuillage=1}={}){
 const r=dice(graine*37+5),tetes=[]
 L.forEach(([quoi,s,h,pen,len,o={}],i)=>{
  const S=sin(h),C=-cos(h),q=min(1,pen/.62),x=vase.r*.70*q,bas=[-S*vase.r*.62+r(-.006,.006),vase.fond,-C*vase.r*.62+r(-.006,.006)],col=[S*x,vase.y,C*x],k=(o.ploie??ployer)*pen,P3=[S*sin(pen)*len+col[0],vase.y+cos(pen)*len-k*len*.40,C*sin(pen)*len+col[2]],P2=[mix(col[0],P3[0],.46)-S*k*len*.10,mix(vase.y,P3[1],.55)+k*len*.18,mix(col[2],P3[2],.46)-C*k*len*.10],P=courbe29([bas,col,P2,P3],o.pas||(pen>.7?2:1))
  const n=P.length,fin=unit13([0,1,2].map(j=>P[n-1][j]-P[n-2][j])),c9=o.tige||vert13[i%4===3?0:i%3],vers=unit13(o.vers||plus13(fin,[S*.55,-.10-k*.8,C*.55],.62)),r9=o.r||tige*(s>.055?1.15:.86);tige13(M,P,r9,c9)
  if(fleurs13[quoi]){const F=repere13(P3,vers,h*1.7+i);fleurs13[quoi](M,F,s,{graine:graine*10+i,...o});tetes.push({p:plus13(P3,vers,s*.2),s})}else epis13[quoi](M,P,s,{graine:graine*10+i,...o})
  // Les feuilles de la tige, au-dessus du col seulement.
  const nf=o.feuilles??(!feuillage||!fleurs13[quoi]?0:quoi==='bouton'||s<.05*feuillage?1:2);for(let j=0;j<nf;j++){const {p,d}=long13(P,mix(.62,.86,(j+.35)/nf)+r(-.03,.03)),a=h+(j%2?1.7:-1.5)+r(-.4,.4),D=[sin(a),.55,-cos(a)];feuille13(M,p,D,plus13(d,D,-.3),r(.078,.110)*(o.f||1),r(.026,.036)*(o.f||1),{c:vert13[(i+j)%4],c2:mixColor(vert13[(i+j)%4],0xd8e88a,.36),courbe:r(.7,1.3),mince:j%2===1})}})
 return tetes}
// La collerette : des feuilles qui retombent sur le bord du vase et cachent où les tiges se serrent.
const collerette13=(M,y,r0,n,{L=.13,W=.045,graine=1,c=vert13,courbe=1.5,e=.75,rangs=forme13.lance}={})=>{const r=dice(graine*53+7);for(let i=0;i<n;i++){const h=i*tau/n+r(-.25,.25),S=sin(h),C=-cos(h),q=r(.8,1.2),k=c[i%c.length];feuille13(M,[S*r0*.72,y-.012,C*r0*.72],[S*cos(e),sin(e),C*cos(e)],[-S*sin(e),cos(e),-C*sin(e)],L*q,W*q,{c:k,c2:mixColor(k,0xe0ec96,.34),courbe:courbe*r(.8,1.15),creux:.20,rangs})}}
// La bête à bon Dieu, partie se promener ; un pétale tombé au pied du vase.
const coccinelle13=(M,p,d,s=.011)=>{const F=repere13(p,d,.6),noir=tons13(0x141018);coeur13(M,{...F,p:plus13(p,F.d,-s*.1)},s,s*.86,{A:tons13(0xb01c1e),B:tons13(0xf0402e),n:7,g:g9.email});coeur13(M,{...F,p:plus13(p,F.a,s*.82)},s*.46,s*.50,{A:noir,B:tons13(0x2a2430),n:5,g:g9.email});for(const [u,v,q] of [[.18,.44,.17],[.18,-.44,.17],[-.42,.32,.15],[-.42,-.32,.15],[-.05,0,.10]]){const c=plus13(plus13(plus13(p,F.a,u*s),F.b,v*s),F.d,s*(.80-.42*(u*u+v*v)*1.6)),m=M.n;peindre13(M,noir,noir,0);for(const [x,y] of [[1,0],[0,1],[-1,0],[0,-1]])M.vert(...plus13(plus13(c,F.a,x*q*s),F.b,y*q*s),...plus13(plus13(F.d,F.a,u),F.b,v),0,0,g9.email);tri13(M,m,m+1,m+2);tri13(M,m,m+2,m+3)}}
const chute13=(M,x,y,z,h,L,W,c)=>petale13(M,{p:[x,y,z],d:[0,1,0],a:[1,0,0],b:[0,0,1]},h,{r:0,haut:.002,L,W,e:.28,ouvre:.55,creux:.36,rangs:forme13.rond,A:tons13(c[0]),B:tons13(c[1])})
// ---- La saison : ce que l'on cueille dehors ---------------------------------------------------------------------------------------------------
const saison13=()=>{const d=typeof saisons12==='object'&&saisons12.maintenant?saisons12.maintenant():new Date(),m=d.getMonth();return m<2||m>10?'hiver':m<5?'printemps':m<8?'ete':'automne'}
//@@ bouquets.js
'use strict'
// Les bouquets de la maison, un par saison, dans des vases à leur taille. Outils : fleuriste.js. Même nom, même prix, même place qu'avant : ce qui était posé reste posé et devient plus beau.
// Mesures (un chevalier fait 2,15 m, son heaume 1,10 m de large, son poing 0,24 m, une table 0,79 m) : le bouquet de table monte à 0,75 m pour 0,48 m de large, une grande fleur fait 0,16 m ; le grand vase monte à 1,50 m.
// L : [quoi, rayon, vers où, combien il penche, longueur, réglages]. Vers où : 0 devant, PI derrière.
const composer13={
 // ---- Sur la table ----
 champs:{
  ete:[['coquelicot',.080,.45,.50,.245],['coquelicot',.070,-2.05,.58,.235,{age:1.15}],['coquelicot',.052,2.70,.22,.315,{age:.45}],['marguerite',.070,-.62,.66,.215],['marguerite',.062,1.50,.62,.235,{age:1.1}],['marguerite',.058,-1.35,.92,.215,{ploie:.55,age:1.15}],['bleuet',.054,-.95,.16,.300],['bleuet',.050,2.22,.80,.235],['bleuet',.050,.12,.90,.180],['bouton',.028,1.35,.20,.335,{c:[0xa01c20,0xff4a34],ploie:.9,vers:[.45,-.7,-.55]}],['ble',.024,3.05,.10,.40],['ble',.023,-2.45,.30,.37,{n:9}],['brume',.100,-.10,.40,.225,{n:8,q:.12}],['brume',.092,2.95,.94,.175,{n:7,q:.12}]],
  printemps:[['tulipe',.047,.42,.42,.225],['tulipe',.045,-1.15,.50,.22,{c:[0xf0a01c,0xffe05a,0xc8482c]}],['tulipe',.043,2.40,.42,.26,{c:[0xe0507c,0xffb0c8,0xffffff],age:.6}],['tulipe',.046,-2.55,.62,.22,{age:1.3}],['tulipe',.040,1.45,.92,.205,{c:[0xe0507c,0xffb0c8,0xffffff],ploie:.6}],['jonquille',.064,-.45,.72,.205],['jonquille',.060,1.20,.44,.265],['jonquille',.056,-1.95,.24,.305,{c:[0xf0ead0,0xfffdf2,0xf6b02c]}],['anemone',.052,.02,.18,.285,{c:[0xd8d0f0,0x968af0,0x2a2238]}],['anemone',.048,.55,.98,.185,{c:[0xd8d0f0,0x968af0,0x2a2238]}],['epi',.024,.85,.12,.36,{n:9,c:[0x4a5ad0,0x8aa8ff],de:.62}],['brume',.095,-.10,.62,.18,{n:8,q:.12,c:[0xf0c8d4,0xffeef4]}],['brume',.090,2.9,.80,.19,{n:7,q:.125,c:[0xf0c8d4,0xffeef4]}]],
  automne:[['dahlia',.078,.42,.48,.235],['dahlia',.070,-1.95,.60,.225,{c:[0x8a1a24,0xe0443c,0xe89a2c]}],['dahlia',.060,2.50,.36,.29,{c:[0xd0641c,0xffb04c,0xf6d060]}],['tournesol',.078,-.60,.60,.225],['tournesol',.066,1.48,.64,.235,{age:1.1}],['marguerite',.058,-2.95,.56,.255,{c:[0xe89a3c,0xffd884,0x7a3a1c]}],['marguerite',.054,.95,.96,.20,{ploie:.55,c:[0xe89a3c,0xffd884,0x7a3a1c]}],['bouton',.026,-1.25,.20,.32,{c:[0x8a1a24,0xe0443c],ploie:.5}],['ble',.024,3.05,.10,.40],['ble',.023,-1.10,.30,.37,{n:9}],['baies',.019,2.05,.74,.27,{houx:false,c:0xe86a2c,feuille:0x9a6a28,n:6}],['rameau',.074,-1.45,.90,.23,{c:0xc8501c,c2:0xffb04c,n:4,rangs:forme13.lance,W:.58}],['rameau',.070,.75,.14,.34,{c:0xd8781c,c2:0xffc85c,n:4,rangs:forme13.lance,W:.58}],['rameau',.066,-.05,.86,.18,{c:0xc8501c,c2:0xffb04c,n:3,rangs:forme13.lance,W:.58}]],
  hiver:[['rose',.070,.42,.46,.215,{c:[0xf0e4c8,0xfffcf4]}],['rose',.062,-2.05,.58,.215,{c:[0xc01c2c,0xff5a5c],age:1.1}],['rose',.050,2.60,.32,.275,{c:[0xf0e4c8,0xfffcf4],age:.55,tours:2}],['hellebore',.060,-.62,.64,.205],['hellebore',.056,1.50,.64,.22,{c:[0xc0587c,0xffb8d0,0xe8e0a0]}],['hellebore',.054,-3.0,.56,.24,{c:[0xc0587c,0xffb8d0,0xe8e0a0]}],['baies',.021,-1.20,.26,.36,{n:5}],['baies',.021,.30,.84,.22,{n:5}],['sapin',.078,3.05,.18,.38],['sapin',.074,-1.55,.90,.26,{n:8}],['brume',.098,-.1,.24,.27,{n:7,q:.125,c:[0xd8e4f0,0xffffff]}]]},
 // ---- Au sol, dans le grand vase ----
 grand:{
  ete:[['rose',.150,.42,.50,.27,{c:[0xd84a80,0xffb0c8]}],['rose',.138,-1.25,.62,.27,{c:[0xf0a0b8,0xfff0f0],age:1.1}],['rose',.126,2.20,.52,.31,{c:[0xd84a80,0xffb0c8]}],['anemone',.116,-.42,.92,.24,{c:[0xf0ecd8,0xffffff,0xd8b83c]}],['anemone',.108,1.32,.90,.27,{c:[0xf0ecd8,0xffffff,0xd8b83c]}],['bouton',.050,-2.6,.34,.42,{c:[0xc03a68,0xff9ab8],ploie:.7}],['epi',.070,-.10,.10,.80,{n:13,de:.36}],['epi',.066,1.45,.24,.70,{n:11,de:.36,c:[0x7a48c0,0xc4a0ff]}],['epi',.060,-1.95,.28,.66,{n:11,de:.36}],['rameau',.150,3.05,.74,.46,{n:4}]],
  printemps:[['tulipe',.088,.42,.40,.33],['tulipe',.084,-1.1,.50,.31,{c:[0xe0507c,0xffb0c8,0xffffff]}],['tulipe',.080,2.2,.44,.36,{c:[0xf0a01c,0xffe05a,0xc8482c]}],['tulipe',.082,-2.5,.58,.33,{c:[0xe0507c,0xffb0c8,0xffffff],age:1.25}],['tulipe',.076,-.25,.18,.44,{c:[0xf0a01c,0xffe05a,0xc8482c],age:.7}],['jonquille',.116,-.34,.86,.25],['jonquille',.108,1.25,.82,.28],['cerisier',.052,-.15,.14,.80,{n:7}],['cerisier',.052,1.75,.36,.70,{n:7}]],
  automne:[['tournesol',.160,.40,.46,.29],['tournesol',.140,-1.85,.54,.31,{age:1.1}],['dahlia',.134,-.70,.76,.25],['dahlia',.124,1.35,.70,.28,{c:[0xd0641c,0xffb04c,0xf6d060]}],['dahlia',.114,2.55,.52,.34,{c:[0x8a1a24,0xe0443c,0xe89a2c]}],['ble',.042,-.05,.10,.78],['ble',.040,.95,.22,.72],['ble',.040,-2.6,.22,.72],['rameau',.140,-1.15,.40,.62,{c:0xc8501c,c2:0xffb04c,n:5,rangs:forme13.lance,W:.58}],['rameau',.135,2.0,.60,.54,{c:0xd8781c,c2:0xffc85c,n:5,rangs:forme13.lance,W:.58}],['baies',.034,.72,.96,.34,{houx:false,c:0xe86a2c,feuille:0x9a6a28,n:6}]],
  hiver:[['rose',.146,.42,.50,.27,{c:[0xf0e4c8,0xfffcf4]}],['rose',.134,-1.25,.60,.27,{c:[0xc01c2c,0xff5a5c]}],['rose',.122,2.20,.52,.31,{c:[0xf0e4c8,0xfffcf4],age:1.1}],['hellebore',.112,-.40,.94,.24],['hellebore',.104,1.30,.92,.27,{c:[0xc0587c,0xffb8d0,0xe8e0a0]}],['baies',.042,-.10,.12,.74,{n:6}],['baies',.040,1.40,.36,.62,{n:5}],['sapin',.150,-1.95,.34,.70,{n:9}],['sapin',.145,2.95,.46,.62,{n:9}]]}}
// Deux façons de saison : la branche de cerisier en fleur, le brin de sapin.
Object.assign(epis13,{
 cerisier(M,P,s,{n=8,graine=0}={}){const r=dice(970+graine);M.strand(P,u=>.0095*(1-.6*u),0x5a3a30,g9.bois,4);for(let i=0;i<n;i++){const {p,d}=long13(P,mix(.42,.99,i/(n-1))),R9=repere13(p,d,i*2.39996),D=unit13(plus13(R9.a,d,.35)),z=plus13(p,D,s*r(.55,.95));if(i%4===3){petale13(M,repere13(z,D),0,{r:0,L:s*.8,W:s*.6,e:1.4,ouvre:-.2,creux:.4,rangs:forme13.grain,A:tons13(0xd8688c),B:tons13(0xf6b0c8),mince:true});continue}fleurs13.fleurette(M,repere13(z,D,i),s*r(.85,1.12),{graine:graine+i,age:r(.75,1.1)});if(i%3===0)feuille13(M,p,plus13(R9.b,d,.8),R9.a,s*1.6,s*.7,{c:0x9a7a3c,c2:0xb8c85a,courbe:.5,mince:true})}},
 sapin(M,P,s,{n=15,c=0x2a6240,c2=0x6aa86c,graine=0}={}){const r=dice(980+graine);for(let i=0;i<n;i++){const u=i/(n-1),{p,d}=long13(P,mix(.26,.995,u)),R9=repere13(p,d,.4+graine),l=s*mix(1,.42,u)*r(.88,1.1);for(const [q,b] of i===n-1?[[0,0]]:[[1,0],[-1,0],[0,1],[0,-1]]){const D=unit13(plus13(plus13(R9.a.map(v=>v*q),R9.b,b),d,q?.95:9));feuille13(M,p,D,plus13(R9.b,D,.01),l,l*.16,{c,c2,courbe:.35,creux:0,rangs:forme13.dard,mince:true})}}}})
// Un pot de terre cuite, son bord roulé, sa terre et ses cailloux. Rend la hauteur de la terre.
const pot13=(M,x,y,z,r,h,c,{g=g9.mat,n=16,bord=null,cotes=0,terre=0x3f2a1c}={})=>{tour13(M,[[r*.70,0,c],[r*.76,h*.05,c],[r*.94,h*.66,bord??c],[r*1.10,h*.72,bord??c],[r*1.16,h*.84,bord??c],[r*1.12,h*.98,bord??c],[r*1.02,h,bord??c],[r*.94,h*.93,mixColor(c,0,.4)],[r*.92,h*.86,null]],n,{g,x,y,z,cotes});const m=M.n,A=tons13(terre);peindre13(M,A,A,0,1.15);M.vert(x,y+h*.90,z,0,1,0,0,0,g9.mat);for(let i=0;i<n;i++){const a=i*tau/n;peindre13(M,A,A,0,i%2?.85:1);M.vert(x+sin(a)*r*.96,y+h*.86,z+cos(a)*r*.96,sin(a)*.3,1,cos(a)*.3,sin(a)*r,cos(a)*r,g9.mat)}for(let i=0;i<n;i++)tri13(M,m,m+1+i,m+1+(i+1)%n);return y+h*.88}
// Un ruban noué, en volume : deux coques, deux pans qui tombent, un nœud. Couleurs portées, ou c.
function noeud13(M,x,y,z,s,c,{pans=1.6,rx=0}={}){M.at(x,y,z,0,()=>{for(const q of [-1,1]){const L=[[0,0,0],[q*.34,.24,-.10],[q*.62,.18,-.06],[q*.60,-.06,-.04],[q*.30,-.10,-.10],[0,0,0]].map(p=>p.map(v=>v*s)),P=courbe29(L.slice(0,-1),2);ruban13(M,[...P,L.at(-1).map((v,i)=>i===2?v-s*.02:v)],u=>s*(.10+.12*sin(PI*u)),c,[0,.25,-1]);ruban13(M,courbe29([[0,0,-.03],[q*.16,-.34,-.08],[q*.30,-.66*pans*.7,-.03],[q*.40,-pans*.78,-.05]].map(p=>p.map(v=>v*s)),2),u=>s*(.09+.05*u),c,[q*.3,.1,-1],1)}M.ball(0,0,-s*.07,s*.12,s*.13,s*.10,c,g9.velours,7)},{rx})}
// Un ruban plat, vu des deux côtés ; pointe : il finit en queue d'hirondelle.
function ruban13(M,P,large,c,dehors=[0,0,-1],pointe=0){const A=tons13(c),n=P.length;for(const f of [1,-1]){const m=M.n;P.forEach((p,i)=>{const a=P[max(0,i-1)],b=P[min(n-1,i+1)],T9=unit13([b[0]-a[0],b[1]-a[1],b[2]-a[2]]),S=unit13(croix13(T9,dehors)),N=croix13(S,T9).map(v=>v*f),w=large(i/(n-1))/2;peindre13(M,A,A,0,(f>0?1:.72)*(.84+.24*sin(i*1.9+1)));for(const j of [-1,1])M.vert(...plus13(p,S,j*w),...plus13(N,S,j*.25),i*.05,j*w,g9.velours)});if(pointe){const p=P[n-1],q=P[n-2];M.vert(...entre13(p,q,.55),0,0,-f,0,0,g9.velours)}for(let i=0;i<n-1-(pointe?1:0);i++){const a=m+i*2;tri13(M,a,a+1,a+2);tri13(M,a+1,a+3,a+2)}if(pointe){const a=m+(n-2)*2,z=m+n*2;tri13(M,a,a+1,z);tri13(M,a,z,a+2);tri13(M,a+1,a+3,z)}}}
const bouquets13={
 // Un pichet de faïence à deux bleus, une anse, des fleurs peintes sur la panse.
 bouquet_champs:[[.34,.34],M=>M.at(0,0,0,0,()=>{const S=saison13(),cr=0xf4ead2,bl=[0x2f5f9a,0x5a7f3c,0x9a4a2a,0x9a2430][['ete','printemps','automne','hiver'].indexOf(S)],P=[[.047,0,bl],[.055,.007,cr],[.079,.044,cr],[.0885,.084,cr],[.083,.124,bl],[.0795,.133,cr],[.060,.166,cr],[.051,.194,cr],[.058,.222,bl],[.066,.233,bl],[.060,.239,0x6a6a62],[.050,.205,0x2a241c],[.044,.170,null]],R9=y=>{for(let i=1;i<P.length;i++)if(P[i][1]>=y)return mix(P[i-1][0],P[i][0],(y-P[i-1][1])/(P[i][1]-P[i-1][1]));return .06};tour13(M,P,20);M.disc(0,.200,0,.050,0x24342c,g9.email,8)
  for(let i=0;i<3;i++)motif13(M,(i-.5)*tau/3+.55,.079,.027,R9,bl,0xe8a02e,0x4f8a5a,5);M.strand(courbe29([[-.056,.208,0],[-.100,.206,0],[-.112,.148,0],[-.080,.096,0]],4),u=>.0085+.003*sin(PI*u),cr,g9.email,7)
  collerette13(M,.232,.062,7,{L:.115,W:.040,graine:3,c:S==='hiver'?[0x2f6a3c,0x3f7f4c]:S==='automne'?[0x7a8a3c,0x5c8a3c]:vert13});const T9=bouquet13(M,{y:.234,r:.058,fond:.05},composer13.champs[S],{graine:4,tige:.0056});for(const [x,z,h,q] of [[.115,-.085,.4,.034],[.070,-.128,2.1,.028]])chute13(M,x,.001,z,h,q,q*.92,S==='hiver'?[0xf0e4c8,0xfffaf0]:S==='automne'?[0x9a2438,0xd8507c]:S==='printemps'?[0xd8487c,0xf6a0bc]:[0xb01c1c,0xe6392c]);if(S!=='hiver')coccinelle13(M,[-.0725*sin(.62),.150,-.0725*cos(.62)],[-sin(.62),.52,-cos(.62)],.0105)},{s:1.10})],
 // Le grand vase : une jarre bleue, un bandeau d'ivoire peint de fleurs, deux anses d'or, un bouquet plus haut que la table.
 vase:[[.60,.60],M=>{const S=saison13(),b=0x2f5f9a,b2=0x1f4478,o=0xf0b445,iv=0xf4ead2,mt=g9.metal,P=[[.122,0,b2],[.140,.014,b2],[.128,.044,o,mt],[.136,.054,b],[.172,.120,b],[.202,.210,o,mt],[.2065,.226,iv],[.213,.300,iv],[.2045,.378,o,mt],[.199,.394,b],[.160,.470,b2],[.118,.522,o,mt],[.114,.538,b2],[.122,.590,o,mt],[.144,.616,o,mt],[.132,.632,0x5a5040],[.106,.580,null]],R9=y=>{for(let i=1;i<P.length;i++)if(P[i][1]>=y)return mix(P[i-1][0],P[i][0],(y-P[i-1][1])/(P[i][1]-P[i-1][1]));return .1};tour13(M,P,20);M.disc(0,.575,0,.108,0x1c2c2c,g9.email,9)
  for(let i=0;i<5;i++)motif13(M,(i-.5)*tau/5+.3,.302,.050,R9,[0x2f5f9a,0xc8485c][i%2],0xe8a02e,0x4f8a5a,5);for(const q of [-1,1])M.strand(courbe29([[q*.116,.548,0],[q*.200,.585,0],[q*.258,.510,0],[q*.236,.418,0],[q*.182,.424,0]],3),u=>.0135-.005*abs(u-.5),o,mt,6)
  collerette13(M,.612,.128,7,{L:.24,W:.085,graine:5,c:S==='hiver'?[0x2f6a3c,0x3f7f4c]:S==='automne'?[0x7a8a3c,0x5c8a3c]:vert13});collerette13(M,.60,.105,6,{L:.36,W:.125,graine:11,e:1.22,courbe:.75,c:S==='hiver'?[0x2a6240,0x376f48]:S==='automne'?[0x6f8a3c,0x8a7a34]:[0x4a8038,0x5c9440]});bouquet13(M,{y:.618,r:.128,fond:.20},composer13.grand[S],{graine:9,tige:.0085,ployer:.20,feuillage:1.9})}]}
for(const [k,[size,make]] of Object.entries(bouquets13))if(furnishings[k])Object.assign(furnishings[k],{make,size})
//@@ plantes.js
'use strict'
// Les plantes de la maison : la jardinière, l'étagère, la couronne, les bouquets à sécher, le géranium, la fougère et le panier. Outils : fleuriste.js et bouquets.js.
// Même nom, même prix, même place : ce qui était posé reste posé. Tout pousse d'une vraie terre, tout pend à un vrai clou, et chaque saison change ce que l'on y cueille.
Object.assign(forme13,{lierre:[[0,.42],[.30,1],[.52,.56],[1,0]],ronde:[[0,.30],[.34,1],[.74,.90],[1,.26]]})
const saisonDe13=(S,L)=>L[['ete','printemps','automne','hiver'].indexOf(S)]
// Le lierre : une liane qui suit son chemin, une feuille à trois pointes à chaque pas, tournée vers celui qui regarde.
const lierre13=(M,P,n,s,{c=0x3f7f3c,c2=0x8cc060,graine=1,de=.10,dehors=[0,0,-1],rangs=forme13.lierre,large=1.05}={})=>{const r=dice(graine*41+3);M.strand(P,u=>.0050*(1-.5*u),0x5a7a3a,g9.feuille,3);for(let i=0;i<n;i++){const u=mix(de,1,i/(n-1)),{p,d}=long13(P,u),q=i%2?1:-1,S=unit13(croix13(d,dehors)),D=unit13(plus13(plus13(S.map(v=>v*q),d,.55),dehors,.30+r(.3))),l=s*mix(1.1,.55,u)*r(.85,1.15);feuille13(M,p,D,plus13(dehors,D,-.2),l,l*large,{c:i%3?c:mixColor(c,c2,.35),c2,courbe:r(.3,.9),creux:.12,rangs,mince:true})}}
// Une ombelle : des fleurettes simples serrées sur un petit dôme, la dernière pas encore ouverte.
function ombelle13(M,p,d,s,{c=[0xb81c2c,0xff5a4c],n=9,graine=0}={}){const r=dice(1000+graine),[a,b]=c.map(tons13),F=repere13(p,d,graine);for(let i=0;i<n;i++){const th=1.25*sqrt((i+.4)/n),h=i*2.39996,D=unit13([0,1,2].map(j=>F.d[j]*cos(th)+(F.a[j]*cos(h)+F.b[j]*sin(h))*sin(th))),z=plus13(p,D,s*r(.86,1.05)),G=repere13(z,D,h),q=s*.50*r(.88,1.1);for(let j=0;j<5;j++)petale13(M,G,j*tau/5,{r:0,L:q,W:q*.92,e:.34,ouvre:.3,creux:.12,rangs:forme13.kite,A:entre13(a,b,.15),B:b,faces:1,mince:true,k:r(.9,1.08)});petale13(M,G,0,{r:-q*.10,haut:q*.12,L:q*.30,W:q*.26,e:.2,ouvre:0,creux:0,rangs:forme13.dard,A:tons13(0xfff0c0),B:tons13(0xffffff),faces:1,mince:true})}}
// La joubarbe : une rosette grasse, ses feuilles en écailles, et ses petits tout autour.
const joubarbe13=(M,p,s,{c=[0x5f9a62,0xa8d08c,0xb8506a],graine=0}={})=>{const F=repere13(p,[0,1,-.25],graine),r=dice(1040+graine);[[8,1,.34,.05,0],[7,.74,.80,.04,.10],[5,.46,1.22,.02,.20]].forEach(([n,L,e,q,h],j)=>{for(let i=0;i<n;i++)petale13(M,F,(i+j*.5)*tau/n+r(-.05,.05),{r:s*q,haut:s*h,L:s*L,W:s*.42*(1-.16*j),e,ouvre:-.25,creux:.30,rangs:forme13.obus,A:tons13(c[0]),B:entre13(tons13(c[1]),tons13(c[2]),j?.12:.40),g:g9.feuille,mince:true,faces:j?2:3})})}
// Un escargot en promenade : son pied, sa coquille roulée, ses deux cornes.
function escargot13(M,p,h,s,c=0xc98a4c){const S=sin(h),C=cos(h),at=(x,y,z)=>[p[0]+(x*C+z*S)*s,p[1]+y*s,p[2]+(-x*S+z*C)*s];M.strand([at(0,.12,.95),at(0,.14,.3),at(0,.17,-.5),at(0,.42,-.95),at(0,.60,-1.12)],u=>s*mix(.14,.22,sin(PI*min(1,u*1.3)))*(u>.9?.7:1),0xd8b48a,g9.velours,5,{flat:.8});for(const q of [-1,1])M.strand([at(q*.05,.62,-1.10),at(q*.17,.98,-1.24)],()=>s*.030,0xe8c8a0,g9.velours,3);const L=[];for(let i=0;i<=13;i++){const u=i/13,a=u*tau*1.75,q=.62*(1-u)**.8;L.push(at(.02+.20*u,.72+sin(a+2.6)*q*.80,.05+cos(a+2.6)*q*.80))}M.strand(L,u=>s*mix(.34,.10,u),c,g9.email,6)}
// Le petit arrosoir de fer-blanc.
function arrosoir13(M,x,y,z,s,c=0x7f98a8){const mt=g9.metal;tour13(M,[[.30,0,c],[.34,.06,c],[.27,.52,c],[.29,.56,c],[.24,.55,0x2a3038],[.22,.40,null]].map(q=>[q[0]*s,q[1]*s,...q.slice(2)]),9,{g:mt,x,y,z});M.strand([[x-.27*s,y+.10*s,z],[x-.52*s,y+.40*s,z],[x-.66*s,y+.62*s,z]],u=>s*mix(.075,.045,u),c,mt,5);M.lathe(x-.68*s,y+.65*s,z,[[.04*s,-.02*s],[.13*s,.06*s],[0,.09*s]],c,mt,7,{rz:.75});M.strand(courbe29([[x+.26*s,y+.12*s,z],[x+.56*s,y+.34*s,z],[x+.40*s,y+.76*s,z],[x-.08*s,y+.84*s,z],[x-.24*s,y+.54*s,z]],2),()=>.030*s,c,mt,4)}
// Un brin de paille noué deux fois : ce qui tient un bouquet à sécher.
const lien13=(M,x,y,z,r,c=0xc9a56b)=>{for(const q of [-.007,.007])M.lathe(x,y+q,z,[[r-.004,-.006],[r+.004,0],[r-.004,.006]],c,g9.etoffe,8)}
const plantes13={
 // ---- Au sol : la jardinière d'herbes. Un coffre de noyer à trois panneaux, six herbes, et un escargot sur le bord. ---------------------------------------
 jardiniere:M=>{const S=saison13(),b=g9.bois,c=0x7a4a2c,c2=0x5a3422,c3=0x9a6440,r=dice(231),X=.52,Z=.170,T9=.385
  M.box(0,.205,0,1.04,.300,.340,c,11,{skip:'t'});for(const s of [-1,1]){M.box(0,.368,s*Z,1.12,.034,.060,c3,b);M.box(s*(X+.010),.368,0,.060,.034,.290,c3,b,{skip:'fb'});M.box(0,.070,s*Z,1.04,.034,.030,c2,b)}
  for(const s of [-1,1])for(const q of [-1,1]){M.box(s*X,.190,q*Z,.074,.380,.064,c2,b,{skip:'t'});M.box(s*X,.022,q*Z,.092,.044,.082,c2,b);M.ball(s*X,T9+.022,q*Z,.024,.026,.024,0xf0b445,g9.metal,6)}
  for(const h of [0,PI])M.at(0,0,0,h,()=>{for(let i=0;i<3;i++){const x=(i-1)*.325;M.box(x,.215,-.174,.285,.200,.014,c3,b,{skip:'b'});M.box(x,.215,-.186,.086,.086,.012,c2,b,{rz:PI/4,skip:'b'});M.ball(x,.215,-.194,.012,.012,.008,0xf0b445,g9.metal,5)}}) // devant comme derrière
  // La terre, un peu bombée.
  {const m=M.n,nx=8,nz=2,A=tons13(0x3a2618);for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){peindre13(M,A,A,0,r(.75,1.25));M.vert((i/nx-.5)*1.0,.352+(j===1?.018:0)+r(-.006,.006),(j/nz-.5)*.30,0,1,(j-1)*.2,i*.12,j*.15,g9.mat)}for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const q=m+j*(nx+1)+i;tri13(M,q,q+1,q+nx+1);tri13(M,q+1,q+nx+2,q+nx+1)}}
  const sol=.360,pousse=(x,z,h,a,p)=>[[x,sol,z],[x+sin(a)*p*h*.35,sol+h*.55,z-cos(a)*p*h*.35],[x+sin(a)*p*h,sol+h,z-cos(a)*p*h]]
  // La lavande, la sauge, la ciboulette, le persil.
  for(let i=0;i<7;i++){const a=i*2.4,P=pousse(-.405+sin(a)*.034,cos(a)*.034,r(.24,.36),a,.30);tige13(M,P,.0040,0x8aa07a);epis13.lavande(M,P,.026,{n:7,de:.62,graine:i})}
  for(let i=0;i<7;i++){const a=i*2.4;feuille13(M,[-.405,sol,0],[sin(a),.9,-cos(a)],[-sin(a)*.4,.6,cos(a)*.4],r(.12,.16),.016,{c:0x8fa88a,c2:0xb8ccaa,courbe:.5,mince:true})}
  for(let i=0;i<19;i++){const a=i*2.39996,e=i<8?1:0,h=i<8?.085:i<13?.040:0;feuille13(M,[-.190+sin(a)*.018,sol+h,cos(a)*.018],[sin(a),1.25-.052*(i%10),-cos(a)],[-sin(a)*.5,.7,cos(a)*.5],r(.105,.140),.050,{c:0x7f9a78,c2:0xb4c8a0,courbe:.75,creux:.22,rangs:forme13.grain,mince:i%2===1})}
  for(let i=0;i<9;i++){const a=i*2.4,P=pousse(.005+sin(a)*.026,cos(a)*.026,r(.22,.31),a,.26);M.strand(P,u=>.0062*(1-.7*u),[0x5f9a45,0x74ad4c][i%2],g9.feuille,3);if(i%2===0&&S!=='hiver'){const F=repere13(P[2],[sin(a)*.3,1,-cos(a)*.3]);coeur13(M,F,.026,.030,{A:tons13(0x8a58b8),B:tons13(0xd0a4ec),n:6,g:g9.velours});coeur13(M,{...F,d:F.d.map(v=>-v)},.026,.014,{A:tons13(0x7a4aa8),B:tons13(0x8a58b8),n:6,g:g9.velours})}}
  for(let i=0;i<21;i++){const a=i*2.39996,l=r(.10,.15),h=i<9?.095:i<15?.045:0;feuille13(M,[.195+sin(a)*.02,sol+h,.005-cos(a)*.02],[sin(a),1.35-.07*(i%11),-cos(a)],[-sin(a)*.5,.7,cos(a)*.5],l,l*.62,{c:0x4a9040,c2:0x94cc5c,courbe:.6,creux:.10,rangs:forme13.lierre,mince:true})}
  // Au bout, les fleurs de la saison.
  const [k,cs,s]=saisonDe13(S,[['marguerite',[0xf6ecd2,0xffffff,0xf2b22c],.066],['tulipe',[0xd8342c,0xff8a58,0xf6c244],.046],['dahlia',[0xd0641c,0xffb04c,0xf6d060],.062],['hellebore',[0xe8d8e0,0xfff4f6,0xd8d25a],.060]]);[[.375,-.045,.20,-.5,.30],[.455,.030,.27,.5,.22],[.400,.075,.25,2.6,.30]].forEach(([x,z,h,a,p],i)=>{const P=pousse(x,z,h,a,p);tige13(M,P,.0052);fleurs13[k](M,repere13(P[2],[sin(a)*.6,.62,-abs(cos(a))*.8-.1],i),s*[1,.88,.8][i],{c:cs,graine:i,age:[1,1.05,.8][i]});for(const q of [0,1])feuille13(M,entre13(P[0],P[2],.12+.3*q),[sin(a+2*q-1),.75,-cos(a+2*q-1)],[0,.6,.4],.11,.036,{mince:true})})
  // Du thym qui passe par-dessus bord.
  for(const [x,q,g] of [[-.29,-.05,3],[.10,.07,5],[.300,-.03,8]])lierre13(M,[[x,.375,-.10],[x+q*.5,.398,-.185],[x+q,.345,-.216],[x+q*1.3,.235,-.212]],8,.040,{c:0x5a8a48,c2:0xa4cc74,graine:g,rangs:forme13.grain,large:.62})
  escargot13(M,[.475,T9-.002,-.172],PI/2+.25,.034)},
 // ---- Au mur : l'étagère aux trois pots ---------------------------------------------------------------------------------------------------------------------
 etagere_plantes:M=>{const S=saison13(),b=g9.bois,c=0x8a5a34,c2=0x5f3a22,mt=g9.metal,Y=-.085,z=-.128,r=dice(571)
  M.box(0,Y-.014,-.122,1.10,.028,.236,c,b);M.box(0,Y-.034,-.232,1.08,.022,.014,c2,b);M.box(0,Y-.075,-.012,1.04,.070,.022,c2,b);frise12(M,0,Y-.0145,-.2408,1.06,.014,orn9.corde,0xf0b445)
  for(const s of [-1,1]){M.strand(courbe29([[s*.43,Y-.030,-.212],[s*.43,Y-.062,-.170],[s*.43,Y-.115,-.090],[s*.43,Y-.205,-.040],[s*.43,Y-.250,-.016]],1),u=>.017-.005*u,c2,b,6);M.strand(courbe29([[s*.43,Y-.205,-.040],[s*.43,Y-.175,-.090],[s*.43,Y-.125,-.082],[s*.43,Y-.135,-.052]],2),u=>.011*(1-.4*u),c2,b,5);M.ball(s*.43,Y-.258,-.018,.018,.018,.016,0xf0b445,mt,6)}
  // Un rosier nain au milieu, dans un pot vernissé ; du lierre à gauche ; une joubarbe et ses petits à droite.
  const pa=pot13(M,.350,Y,z,.082,.135,0xc0623c,{n:10,bord:0xd8784c});for(const [q,l,g,a] of [[-.10,.19,1,-.9],[-.015,.27,2,-.1],[.075,.22,3,.7]]){const S9=sin(a),C9=cos(a);lierre13(M,courbe29([[.350,pa,z],[.350+S9*.055,pa+.050,z-C9*.055],[.350+q*.8,Y+.075,z-C9*.105],[.350+q,Y+.075-l*.9,min(-.040,z-C9*.125)]],2),6+Math.round(l*14),.056,{graine:g})}for(let i=0;i<4;i++){const a=i*1.6+.4;feuille13(M,[.350,pa,z],[sin(a)*.7,1,-cos(a)*.6],[0,.4,1],.075,.075,{c:0x3f7f3c,c2:0x8cc060,rangs:forme13.lierre,mince:true})}
  const pb=pot13(M,.005,Y,z,.090,.120,0x2f6a8a,{g:g9.email,n:11,bord:0xf4ead2}),cr=saisonDe13(S,[[0xe04a7c,0xffc0d0],[0xf0a0b0,0xfff0ee],[0xd86a20,0xffc060],[0xc01c2c,0xff6a60]]);[[-.055,.190,-.030,.052,1,-.6],[.060,.140,-.040,.046,1.1,.7],[.010,.245,.010,.030,0,.1]].forEach(([x,h,dz,s,age,a],i)=>{const P=[[.005,pb-.01,z],[.005+x*.4,pb+h*.55,z+dz*.3],[.005+x,pb+h,z+dz]];tige13(M,P,.0050,0x5a7a3a);const F=repere13(P[2],[x*4,.75,-.75],i);age?fleurs13.rose(M,F,s,{c:cr,age,graine:i}):fleurs13.bouton(M,F,s,{c:cr})});for(let i=0;i<12;i++){const a=i*2.39996,h=r(.02,.13);feuille13(M,[.005+sin(a)*.02,pb+h,z-cos(a)*.02],[sin(a),.35,-cos(a)*.9],[0,1,-.3],r(.052,.072),.034,{c:vert13[i%4],c2:0x9ccc62,courbe:.7,rangs:forme13.grain,mince:true})}
  const pc=pot13(M,-.350,Y,z,.092,.082,0xb8623c,{n:11,bord:0xe0b888});joubarbe13(M,[-.350,pc+.004,z],.082,{graine:1});joubarbe13(M,[-.402,pc,z-.052],.034,{graine:2});joubarbe13(M,[-.292,pc,z-.050],.030,{graine:3});0
  // L'arrosoir pend à son clou, sous la planche.
  M.strand([[-.10,Y-.070,-.022],[-.10,Y-.070,-.062],[-.10,Y-.052,-.070]],()=>.0055,0xf0b445,mt,5);M.at(-.10,Y-.108,-.066,0,()=>arrosoir13(M,-.012,-.092,0,.130),{rz:.10})},
 // ---- Au mur : la couronne. Des brindilles tressées, le bouquet d'un seul côté, un nœud. En hiver, le houx et le sapin. ------------------------------------
 couronne_fleurs:M=>{const S=saison13(),R9=.222,r=dice(121),at=(a,q,z)=>[sin(a)*q,cos(a)*q,z],hiver=S==='hiver'
  M.strand([[0,.335,-.004],[0,.300,-.018],[0,R9+.004,-.030]],()=>.0055,0xc9a56b,g9.etoffe,4);M.ball(0,.338,-.012,.013,.013,.012,0xf0b445,g9.metal,6)
  for(let k=0;k<3;k++){const L=[];for(let i=0;i<=20;i++){const a=i*tau/20+k*.4,w=a*4+k*tau/3;L.push(at(a,R9+.014*sin(w),-.036+.014*cos(w)))}M.strand(L,()=>.0082,[0x6a4a30,0x7f5a3a,0x5a3c28][k],g9.bois,6)}
  // Les feuilles suivent le cercle, plus serrées vers les fleurs.
  const L9=saisonDe13(S,[[0x5f8f3f,0x9ccc62,forme13.lance,.34],[0x74ad4c,0xc0e07c,forme13.grain,.42],[0xa85a24,0xf0a848,forme13.grain,.46],[0x24603c,0x6aa874,forme13.dard,.24]]);for(let i=0;i<(hiver?88:36);i++){const a=(i+r(-.3,.3))*tau/(hiver?88:36),q=R9+r(-.026,.026),v=i%2?1:-1,D=[cos(a)*.95+sin(a)*v*.62,-sin(a)*.95+cos(a)*v*.62,-.30-r(.35)],l=r(.066,.094)*(hiver?1.12:1);feuille13(M,at(a,q,-.044),D,[0,0,-1],l,l*L9[3],{c:L9[0],c2:i%4?L9[1]:mixColor(L9[1],0xffffff,.2),courbe:r(-.2,.6),rangs:L9[2],mince:true})}
  // En bas à gauche de celui qui regarde : une grande, deux moyennes, et les petites qui courent.
  const F=(a,q,z,p,h=0)=>repere13(at(a,q,z),[sin(a)*p,cos(a)*p,-1],h),J=saisonDe13(S,[
   [['rose',2.45,.060,{c:[0xd84a80,0xffb0c8]}],['marguerite',3.02,.054,{}],['bleuet',1.92,.046,{}],['marguerite',1.50,.042,{age:.9}],['coquelicot',3.56,.046,{}]],
   [['anemone',2.45,.062,{c:[0xf6ecf2,0xe88ab0,0x2a2238]}],['jonquille',3.02,.054,{}],['tulipe',1.92,.036,{c:[0xf0a01c,0xffe05a,0xc8482c]}],['anemone',1.50,.040,{c:[0xd8d0f0,0x968af0,0x2a2238]}],['jonquille',3.56,.042,{}]],
   [['tournesol',2.45,.068,{}],['dahlia',3.02,.056,{}],['dahlia',1.92,.046,{c:[0xd0641c,0xffb04c,0xf6d060]}],['marguerite',1.50,.040,{c:[0xe89a3c,0xffd884,0x7a3a1c]}],['marguerite',3.56,.042,{c:[0xe89a3c,0xffd884,0x7a3a1c]}]],
   [['hellebore',2.45,.062,{}],['rose',3.02,.050,{c:[0xc01c2c,0xff5a5c]}],['hellebore',1.92,.046,{c:[0xc0587c,0xffb8d0,0xe8e0a0]}],['bouton',1.50,.026,{c:[0xc01c2c,0xff5a5c]}],['hellebore',3.60,.042,{}]]]);for(const [k,a,s,o] of J)fleurs13[k](M,F(a,R9+r(-.012,.012),-.060,.42,a*2),s,{graine:Math.round(a*9),...o})
  for(let i=0;i<6;i++){const a=[4.0,4.45,1.05,.62,5.0,.15][i],z=at(a,R9+(i%2?.018:-.016),-.058);if(hiver)for(let j=0;j<3;j++)baie13(M,plus13(z,[sin(j*2.1+a)*.013,cos(j*2.1+a)*.013,-.004*j]),.0115,0xd0242c,[0,0,-1]);else fleurs13.fleurette(M,repere13(z,[sin(a)*.4,cos(a)*.4,-1],i),.024*(1-.06*i),{c:saisonDe13(S,[[0xe8e4ff,0xffffff,0xf2b22c],[0xf0a0bc,0xfff0f4,0xd8486c],[0xc8501c,0xffb04c,0x7a3a1c],[0,0,0]]),graine:i})}
  noeud13(M,.105,-.232,-.070,.098,saisonDe13(S,[0x3a6fb8,0xe07a9c,0x8a2a2c,0xb81c28]),{pans:1.15})},
 // ---- Au mur : les bouquets à sécher, tête en bas ------------------------------------------------------------------------------------------------------------
 herbes_seches:M=>{const r=dice(291),b=g9.bois,mt=g9.metal,Y=.245,z=-.068
  M.strand([[-.525,Y+.004,z],[-.2,Y-.004,z],[.2,Y+.003,z],[.525,Y-.002,z]],()=>.0155,0x7a5434,b,6);for(const s of [-1,1]){M.strand([[s*.43,Y+.050,-.006],[s*.43,Y+.046,-.040],[s*.43,Y-.010,-.088],[s*.43,Y-.022,-.062]],()=>.0068,0x4a4654,mt,5);M.lathe(s*.43,Y+.050,-.004,[[.020,0],[.020,.004],[.010,.010]],0x4a4654,mt,8,{rx:-PI/2});M.ball(s*.532,Y,z,.021,.019,.019,0x5a3c24,b,6)}
  // Un bouquet : ses queues coupées dépassent du lien, ses têtes s'ouvrent vers le bas.
  const botte=(x,n,long,ouvre,c,tete,g)=>{const q=dice(g),yl=Y-.105;M.strand([[x-.004,Y+.018,z],[x+.004,Y-.040,z-.016],[x,yl+.004,z-.004]],()=>.0042,0xc9a56b,g9.etoffe,4);lien13(M,x,yl,z-.004,.019);for(let i=0;i<n;i++){const a=i*2.39996,u=sqrt((i+.5)/n),X=sin(a)*u,Z=cos(a)*u,l=long*q(.84,1.04),P=[[x-X*.022,yl+.050+q(.016),z-.004-Z*.018],[x+X*.006,yl,z-.004+Z*.006],[x+X*ouvre*.55,yl-l*.50,z-.012+Z*ouvre*.26],[x+X*ouvre,yl-l,z-.018+Z*ouvre*.42]];M.strand(P,()=>.0030,c,g9.feuille,3);tete(P,i,q,[X,-1,Z*.5])}}
  botte(.405,6,.345,.092,0x9aa070,(P,i)=>epis13.lavande(M,P,.034,{n:5,de:.56,c:[0x5f4a9a,0xa890d8],graine:i}),41)
  botte(.205,5,.300,.082,0x8a8a4c,(P,i,q,d)=>{fleurs13.bouton(M,repere13(P[3],d,i),.031,{c:i%3?[0x8a2438,0xc86478]:[0xc08a6a,0xf0d0b0]});{const e=i%2?1:-1;feuille13(M,long13(P,.66+.05*(i%3)).p,[e,-.8,-.4+.2*(i%3)],[0,0,-1],.056,.024,{c:0x8a8f58,c2:0xb0b078,rangs:forme13.grain,mince:true})}},43)
  botte(0,6,.330,.080,0xd0a04c,(P,i)=>epis13.ble(M,P,.0215,{n:5,de:.70,graine:i}),47)
  // La monnaie-du-pape : des lunes de nacre.
  botte(-.205,5,.310,.096,0xa89468,(P,i,q)=>{for(let k=0;k<4;k++){const {p,d}=long13(P,mix(.48,1,k/3)),s=k===3?0:k%2?1:-1,D=unit13(plus13([s*.9,-.35,0],d,.4)),l=q(.044,.054);petale13(M,{p,d:unit13([.2*s,.1,-1]),a:D,b:croix13(unit13([.2*s,.1,-1]),D)},0,{r:.004,L:l*1.15,W:l,e:0,ouvre:0,creux:.05,rangs:[[0,.24],[.28,.9],[.68,1],[1,.22]],A:tons13(0xd8ccb0),B:tons13(0xfffaf0),g:g9.email,faces:3,mince:true,dos:[[0,.24],[.5,1],[1,.22]]})}},53)
  botte(-.405,5,.335,.088,0x6f7f58,(P,i)=>epis13.rameau(M,P,.056,{n:4,de:.38,c:0x7f9a8c,c2:0xb4c8b4,graine:i,W:.9}),59)
  // L'étiquette du dernier : « tisane ».
  M.at(.405,Y-.112,z-.030,0,()=>{M.box(.020,-.030,0,.048,.032,.003,0xe8d4a0,g9.mat,{rz:.25});M.strand([[0,0,.010],[.010,-.014,.002]],()=>.0016,0xc9a56b,g9.etoffe,3)})},
 // ---- Au mur : le géranium dans son anneau de fer ---------------------------------------------------------------------------------------------------------------
 geranium:M=>{const mt=g9.metal,f=0x3a3844,z=-.158,r=dice(371),Y=-.195,rouge=[0xb81c2c,0xff5a4c]
  M.box(0,-.095,-.007,.034,.230,.010,f,mt);for(const y of [.005,-.195])M.ball(0,y,-.013,.009,.009,.006,0x6a6674,mt,5);M.lathe(0,-.040,z,[[.104,-.008],[.114,0],[.104,.008]],f,mt,14);M.strand([[0,-.040,-.008],[0,-.040,-.048]],()=>.0085,f,mt,5);M.strand(courbe29([[0,-.190,-.012],[0,-.165,-.055],[0,-.105,-.085],[0,-.060,-.058]],2),()=>.0070,f,mt,5);M.strand(courbe29([[0,-.165,-.055],[0,-.200,-.082],[0,-.182,-.108],[0,-.160,-.094]],2),u=>.0060*(1-.4*u),f,mt,4)
  const y0=pot13(M,0,Y,z,.106,.205,0xa9583a,{n:14,bord:0xbb6a48});M.at(0,0,z,0,()=>{for(const h of [-.62,.18,.98])motif13(M,h,Y+.074,.021,y=>.0808+.1555*(y-Y-.010),0xf4ead2,0xe8a02e,undefined,5)})
  // Des feuilles rondes, ourlées d'un cerne sombre ; les plus vieilles retombent.
  for(let i=0;i<17;i++){const a=i*2.39996+.3,q=.030+.0072*i,X=sin(a)*q*1.18,Z=max(-.125,-cos(a)*q),h=.150-.0092*i+r(.03),p=[X,y0+h,z+Z*.95],n=[sin(a)*.45,.9,-cos(a)*.55-.15],l=r(.060,.076);tige13(M,[[sin(a)*.018,y0-.004,z-cos(a)*.018],[X*.62,y0+h*.8,z+Z*.55],p],.0038);const D=unit13([sin(a),-.05,-cos(a)]),K=unit13(plus13(n,D,-(n[0]*D[0]+n[1]*D[1]+n[2]*D[2])));petale13(M,{p,d:K,a:D,b:croix13(K,D)},0,{r:-l*.42,L:l,W:l*1.12,e:.10,ouvre:.42,creux:.10,rangs:forme13.ronde,A:tons13(0x4a7a34),B:tons13(0x9ccc5c),g:g9.feuille,mince:i%2===1,fripe:.05,graine:i,dos:[[0,.30],[.5,1],[1,.26]]})}
  // Cinq ombelles : trois ouvertes, une qui s'ouvre, une en boutons qui baisse encore la tête.
  [[-.062,.205,-.075,.043,9],[.070,.170,-.090,.040,9],[.012,.260,-.030,.036,8],[-.120,.105,-.080,.030,6]].forEach(([x,h,dz,s,n],i)=>{const P=courbe29([[x*.2,y0,z],[x*.7,y0+h*.62,z+dz*.35],[x,y0+h,z+dz]],2);tige13(M,P,.0046,0x7da356);ombelle13(M,P.at(-1),[x*3,.8,-.7],s,{c:rouge,n,graine:i})})
  {const P=courbe29([[.02,y0,z],[.095,y0+.150,z-.040],[.130,y0+.165,z-.070],[.142,y0+.125,z-.078]],2);tige13(M,P,.0040,0x7da356);for(let i=0;i<5;i++){const a=i*2.4,p=P.at(-1),D=[sin(a)*.6,-1,cos(a)*.6];petale13(M,repere13(p,D,a),a,{r:.004,L:.030,W:.015,e:1.4,ouvre:-.3,creux:.5,rangs:forme13.grain,A:tons13(0x7da356),B:tons13(rouge[1]),faces:3,mince:true})}}
  // Un pétale est tombé sur le rebord.
  chute13(M,-.075,Y+.206,z-.086,2,.022,.020,rouge)},
 // ---- Au plafond : la fougère, dans un filet de corde ------------------------------------------------------------------------------------------------------------
 fougere:M=>{const y=-.640,r=dice(531),co=0xd8bc88,tau3=tau/4,R9=.150
  M.lathe(0,-.030,0,[[.016,-.012],[.024,0],[.016,.012]],0xf0b445,g9.metal,10,{rx:PI/2});tour13(M,[[.060,0,0x2f5f7a],[.074,.008,0x2f5f7a],[.128,.062,0x3f7a98],[.150,.118,0xf0e2c0],[.152,.142,0x3f7a98],[.150,.172,0x2f5f7a],[.140,.176,0x24465c],[.132,.140,null]],14,{y});M.disc(0,y+.150,0,.134,0x3a2618,g9.mat,10)
  // Quatre brins, noués au-dessus du pot, noués dessous ; la frange pend.
  for(let i=0;i<4;i++){const h=i*tau3+.4,s=sin(h),c=cos(h);M.strand([[s*.010,-.045,c*.010],[s*.070,-.28,c*.070],[s*(R9+.012),y+.170,c*(R9+.012)],[s*(R9+.008),y+.110,c*(R9+.008)],[s*.090,y+.018,c*.090],[0,y-.020,0]],()=>.0052,co,g9.etoffe,4);M.ball(s*(R9+.014),y+.176,c*(R9+.014),.011,.013,.011,co,g9.etoffe,5)}M.ball(0,-.052,0,.018,.020,.018,co,g9.etoffe,6);M.ball(0,y-.022,0,.017,.015,.017,co,g9.etoffe,6);for(let i=0;i<5;i++){const a=i*tau/5;M.strand([[0,y-.030,0],[sin(a)*.012,y-.062,cos(a)*.012],[sin(a)*.018,y-.088,cos(a)*.018]],()=>.0030,co,g9.etoffe,3)}
  // Les frondes : une nervure qui ploie, ses folioles par paires, de plus en plus courtes. La lumière passe au bout.
  const fronde=(a,l,h0,tombe,c)=>{const s=sin(a),C=cos(a),P=[];for(let i=0;i<=7;i++){const u=i/7;P.push([s*(.02+l*u),y+.150+h0*sin(u*2.0)-tombe*u*u,C*(.02+l*u)])}M.strand(P,u=>.0040*(1-.65*u),0x6a8f3c,g9.feuille,3);const A=tons13(c[0]),B=tons13(c[1]);for(let i=1;i<=9;i++){const u=mix(.16,.97,(i-1)/8),{p,d}=long13(P,u),w=.108*l/.36*sin(PI*min(1,.20+u*.86))**.75;for(const q of [-1,1]){const S=[C*q,-.10,-s*q],D=unit13(plus13(S,d,.42)),N=unit13(croix13(q>0?d:S,q>0?S:d));petale13(M,{p,d:N[1]<0?N.map(v=>-v):N,a:D,b:croix13(N[1]<0?N.map(v=>-v):N,D)},0,{r:0,L:w,W:w*.50+.008,e:.05,ouvre:.35,creux:.10,rangs:forme13.dard,A,B:entre13(A,B,.35+.65*u),g:g9.feuille,mince:true,faces:3})}}}
  for(let k=0;k<17;k++)fronde(k*2.39996,r(.28,.40),k<6?.23:k<11?.17:.11,k<6?r(.06,.14):k<11?r(.20,.30):r(.32,.42),[[0x4f8a3c,0x9ccc5c],[0x5f9a45,0xb0dc70],[0x3f7a34,0x86bc50]][k%3])
  // Trois jeunes crosses encore roulées.
  for(let i=0;i<3;i++){const a=i*2.1+.7,s=sin(a),c=cos(a),L=[];for(let j=0;j<=8;j++){const u=j/8,w=max(0,u-.45)/.55,b=w*4.6,q=.026*(1-.55*w);L.push(w?[s*(.045+.020)-s*q*cos(b)*1,y+.29+q*sin(b),c*(.045+.020)-c*q*cos(b)]:[s*(.02+.04*u),y+.15+.31*u,c*(.02+.04*u)])}M.strand(L,u=>.0062*(1-.45*u),0x9ccc5c,g9.feuille,4)}},
 // ---- Au plafond : le panier d'osier -------------------------------------------------------------------------------------------------------------------------------
 panier_fleuri:M=>{const S=saison13(),y=-.640,r=dice(711),o=0xc09050,o2=0x9a6e38
  M.lathe(0,-.030,0,[[.016,-.012],[.024,0],[.016,.012]],0xf0b445,g9.metal,10,{rx:PI/2})
  // L'osier : des brins couchés qui passent devant, derrière les montants.
  {const n=16,nb=6,m=M.n,A=tons13(o);for(let j=0;j<=nb*2;j++){const u=j/(nb*2),q=mix(.082,.180,u**.62),h=y+.004+u*.160,dos=j%2;for(let i=0;i<=n;i++){const a=i*tau/n,v=(i+(j>>1))%2,R9=q+(dos?.0075*(v?1:.25):-.004);peindre13(M,A,A,0,dos?(v?1.12:.86):.50);M.vert(sin(a)*R9,h,cos(a)*R9,sin(a),j%2?.1:-.5,cos(a),a*q,h,g9.etoffe)}}for(let j=0;j<nb*2;j++)for(let i=0;i<n;i++){const p=m+j*(n+1)+i;tri13(M,p,p+1,p+n+1);tri13(M,p+1,p+n+2,p+n+1)}}
  {const L=[];for(let i=0;i<=18;i++){const a=i*tau/18;L.push([sin(a)*.184,y+.166+.006*(i%2),cos(a)*.184])}M.strand(L,()=>.0125,o2,g9.etoffe,5)}M.disc(0,y+.002,0,.086,o2,g9.etoffe,10);M.disc(0,y+.150,0,.176,0x3a2a1a,g9.mat,12)
  for(let i=0;i<3;i++){const h=i*tau/3+.5,s=sin(h),c=cos(h);corde29(M,[[s*.008,-.045,c*.008],[s*.085,-.30,c*.085],[s*.182,y+.172,c*.182]],.0052,0xc9a56b);M.ball(s*.184,y+.176,c*.184,.013,.014,.013,0xc9a56b,g9.etoffe,5)}M.ball(0,-.052,0,.016,.018,.016,0xc9a56b,g9.etoffe,6)
  // Les fleurs débordent ; les plus lourdes penchent dehors, une liane descend.
  const J=saisonDe13(S,[[['anemone',{c:[0xf6e4f0,0xe06aa8,0xf6d24a]}],['marguerite',{}],['anemone',{c:[0xd8d0f8,0x8a78e8,0xf6e04a]}],['marguerite',{}]],[['jonquille',{}],['anemone',{c:[0xf6ecf2,0xe88ab0,0x2a2238]}],['anemone',{c:[0xd8d0f0,0x968af0,0x2a2238]}],['jonquille',{c:[0xf0ead0,0xfffdf2,0xf6b02c]}]],[['dahlia',{}],['marguerite',{c:[0xe89a3c,0xffd884,0x7a3a1c]}],['dahlia',{c:[0xd0641c,0xffb04c,0xf6d060]}],['marguerite',{c:[0xc8501c,0xffb04c,0x5a2a14]}]],[['hellebore',{}],['anemone',{c:[0xe8d0dc,0xd86a9a,0xf0e08a]}],['hellebore',{c:[0xc0587c,0xffb8d0,0xe8e0a0]}],['anemone',{c:[0xf6ecf2,0xffffff,0xd8c04a]}]]])
  const nf=S==='hiver'||S==='printemps'?8:9;for(let i=0;i<nf;i++){const a=i*2.39996+.5,u=sqrt((i+.35)/nf),q=.160*u,h=.150*(1-u*u)+.034+r(-.01,.01),p=[sin(a)*q*1.12,y+.165+h,cos(a)*q*1.12],[k,c]=J[i%4],d=[sin(a)*u*1.5,1-.55*u,cos(a)*u*1.5];tige13(M,[[sin(a)*q*.5,y+.145,cos(a)*q*.5],[sin(a)*q*.9,y+.150+h*.6,cos(a)*q*.9],p],.0050);fleurs13[k](M,repere13(p,d,i),[.074,.060][i%2]*r(.92,1.08),{...c,graine:i,age:r(.9,1.12)})}
  for(let i=0;i<nf+1;i++){const a=i*2.39996,q=r(.09,.17);feuille13(M,[sin(a)*q*.8,y+.155,cos(a)*q*.8],[sin(a),.55,cos(a)],[0,1,0],r(.075,.11),r(.030,.042),{c:vert13[i%4],c2:0xa4d068,courbe:r(.7,1.5),mince:true})}
  for(const [a,l,g] of [[.2,.24,1],[1.45,.16,2],[2.75,.27,3],[3.9,.18,4],[5.15,.21,5]]){const s=sin(a),c=cos(a);lierre13(M,courbe29([[s*.13,y+.155,c*.13],[s*.200,y+.185,c*.200],[s*.216,y+.115,c*.216],[s*.206,y+.170-l,c*.206]],2),5+Math.round(l*16),.050,{graine:g+10,dehors:[s,.1,c],c:0x4a8a40,c2:0xa0d068})}}}
for(const [k,make] of Object.entries(plantes13))if(furnishings[k])furnishings[k].make=make
//@@ veillee.js
'use strict'
// La veillée : le sapin et les décorations de l'hiver, à poser chez soi. On les achète au logis ou on les trouve derrière les portes du calendrier.
// Repères d'ouvrage.js et de curiosites.js : un meuble est posé sur y=0 et regarde vers -z ; un objet mural est centré sur son clou ; un suspendu part de son crochet et descend.
{
 const vert=0x2c5e38,vert2=0x3f7f4c,rouge=0xc22a2f,ivoire=0xf6ead0
 // ---- Pour la maison ------------------------------------------------------------------------------------
 // Un petit sapin en cuve : des étages de vraies branches, des boules, des bougies et une étoile.
 const sapinet=(M,h,l,cuve=true)=>{const g=dice(612),n=9,R=t9=>l*((1-t9)**.9*.95+.06),Y=t9=>h*mix(.20,.90,t9)
  if(cuve){M.lathe(0,0,0,[[.17,0],[.205,.10],[.21,.20],[.185,.205]],0x9a5a34,3,14);for(const y of [.04,.165])M.lathe(0,y,0,[[.186+.1*y,-.010],[.196+.1*y,0],[.188+.1*y,.010]],brass,0,14);M.disc(0,.19,0,.185,0x4a3324,12,12)}
  M.lathe(0,.10,0,[[.035,0],[.030,h*.4],[.010,h*.84]],0x7a5a42,3,8)
  for(let i=0;i<n;i++){const t9=i/(n-1),y=Y(t9),r=R(t9),m=Math.round(mix(13,5,t9)),dh=h*mix(.105,.07,t9),a0=g(tau);M.lathe(0,y,0,[[r*.66,-dh*.30],[r*.30,dh*.22],[0,dh*.66]],0x1d3a24,6,9)
   for(let j=0;j<m;j++){const a9=a0+j*tau/m,s=sin(a9),k=cos(a9),q=r*g(.92,1.08),w=r*tau/m*.52+.018,b=j%2?vert:vert2;M.sheet([[s*r*.18+k*w*.5,y+dh*.34,k*r*.18-s*w*.5],[s*r*.18-k*w*.5,y+dh*.34,k*r*.18+s*w*.5],[s*q*.72-k*w,y-dh*.05,k*q*.72+s*w],[s*q,y-dh*.46,k*q],[s*q*.72+k*w,y-dh*.05,k*q*.72-s*w]],mixColor(b,0x7fae62,g(.0,.35)),6)}}
  const T9=[0xc5262c,0xe8b23a,0x2f6fb4,0xe8b23a,0x7a2f8c];for(let i=0;i<20;i++){const u=.03+.84*(i/20)**.95,a9=i*2.4,r=R(u)*.99,q=.026*(1-u*.3);M.ball(sin(a9)*r,Y(u)-h*.045,cos(a9)*r,q,q,q,T9[i%5],0,8)}
  for(let i=0;i<13;i++){const u=.06+.82*(i/13)**.95,a9=i*2.4+1.2,r=R(u)*.96,x=sin(a9)*r,y=Y(u)-h*.012,z=cos(a9)*r;M.cyl(x,y,z,.0065,.0065,.042,0xf8f0dc,0,5);M.ball(x,y+.030,z,.0055,.011,.0055,0xffc46a,0,5,{glow:-1.7})}
  M.at(0,h*1.0,0,.4,()=>{for(const f of [-1,1])for(let i=0;i<10;i++){const p=k=>{const a9=k*PI/5,r=k%2?.030:.072;return [sin(a9)*r,cos(a9)*r+.02,0]},L=[[0,.02,f*.018],p(i),p(i+1)];M.sheet(f<0?L:L.reverse(),i%2?0xffd978:0xffc04a,0,{single:true,glow:-1.3})}})}
 const ruban=(M,x,y,z,s=1,c=rouge)=>M.at(x,y,z,0,()=>{for(const f of [-1,1]){M.strand([[0,0,-.01],[f*.05,.035,-.02],[f*.09,.01,-.014],[f*.05,-.025,-.02],[0,0,-.01]],()=>.014,c,9,5,{flat:.45});M.strand([[0,-.005,-.01],[f*.035,-.08,-.008],[f*.055,-.16,-.004]],u=>.015*(1-.3*u),c,9,4,{flat:.4})}M.ball(0,0,-.022,.02,.018,.015,mixColor(c,0xffffff,.12),9,7)},{s})
 const flamme=(M,x,y,z,s=1)=>M.lathe(x,y,z,[[.002,0],[.010*s,.012*s],[.008*s,.026*s],[0,.048*s]],0xffc46a,0,7,{glow:-1.75})
 const veillee={ // nom, prix, taille, rayon, genre, forme
  sapin12:['Sapin de fête',60,[.95,.95],'fete','',M=>sapinet(M,1.62,.50)],
  couronne12:['Couronne de houx',18,[1,.12],'mur','mur',M=>craft.couronne12(M,0,0,-.01,1.05)],
  guirlande12:['Guirlande de lampions',26,[1,.12],'mur','mur',M=>{const W=.95,P=u=>[mix(-W,W,u),.10-.22*4*u*(1-u)*.8,-.05];for(const s of [-1,1])M.ball(s*W,.10,-.02,.02,.02,.02,brass,0,7);M.strand([...Array(17)].map((_,i)=>P(i/16)),()=>.006,0x5a3a28,0,4);for(let i=0;i<7;i++){const [x,y,z]=P((i+.5)/7);craft.lampion12(M,x,y-.115,z,.52,[0xe8483f,0xf6b944,0x2f9a6a,0xf08a3c,0x3f7fc4,0xd8569a,0xf6b944][i],i%3)}}],
  bas12:['Grande chaussette de laine',14,[1,.12],'mur','mur',M=>{M.ball(0,.27,-.015,.016,.016,.016,brass,0,7);const P=[[.0,.24,-.045],[.0,.10,-.05],[.0,-.06,-.055],[.0,-.17,-.06],[-.035,-.245,-.06],[-.10,-.275,-.06],[-.165,-.27,-.058]];M.strand(P,u=>u<.6?.078:.078+.012*sin(PI*(u-.6)/.4)-.040*clamp((u-.86)/.14),rouge,9,13,{flat:.62});M.ball(-.175,-.268,-.058,.045,.058,.036,ivoire,9,10);M.ball(.045,-.235,-.06,.055,.060,.042,ivoire,9,10);M.lathe(0,.17,-.047,[[.080,0],[.094,.012],[.096,.075],[.082,.088]],ivoire,9,16,{sz:.62});for(let i=0;i<3;i++)M.lathe(0,.03-i*.055,-.051-i*.002,[[.0785,-.008],[.083,0],[.0785,.008]],[vert,ivoire,vert][i],9,16,{sz:.62});craft.orge12(M,.03,.22,-.05,.9,-.2);M.ball(-.035,.275,-.05,.035,.035,.030,0xf08a2a,0,9)}],
  paille12:['Étoile de paille',16,[1,.12],'plafond','plafond',M=>{M.cyl(0,-.22,0,.0025,.0025,.44,0xc9a56b,0,4);M.at(0,-.62,0,.3,()=>{for(let i=0;i<8;i++){const a9=i*PI/4;for(const e of [-.028,0,.028])M.strand([[-sin(a9)*.03+cos(a9)*e*.4,-cos(a9)*.03-sin(a9)*e*.4,(i%2)*.008],[sin(a9)*.22+cos(a9)*e*1.6,cos(a9)*.22-sin(a9)*e*1.6,(i%2)*.008]],()=>.0045,[0xe8c564,0xf0d583,0xd9ae4c][(e*36+1)|0],9,4);M.ball(sin(a9)*.13,cos(a9)*.13,(i%2)*.008,.011,.022,.011,rouge,9,6,{rz:-a9})}M.ball(0,0,0,.026,.026,.022,rouge,9,8)})}],
  epices12:['Assiette de pains d’épices',10,[.34,.34],'petit','petit',M=>{M.lathe(0,0,0,[[.085,0],[.15,.012],[.165,.026],[.150,.022],[.085,.010],[0,.009]],0xeef2f6,0,20);M.lathe(0,.021,0,[[.158,-.002],[.163,.001],[.158,.004]],0x2f6fb4,0,20);for(let i=0;i<5;i++)M.at(.075*sin(i*1.26),.022+.010*(i%2),.075*cos(i*1.26),i*1.26+.4,()=>craft.epice12(M,0,-.04,0,.82,0,i%2?'coeur':'bonhomme'),{rx:PI/2-.12});M.at(0,.045,0,.8,()=>craft.epice12(M,0,-.05,0,.95,0,'bonhomme'),{rx:PI/2-.18})}],
  bougies12:['Couronne aux quatre bougies',22,[.46,.46],'petit','petit',M=>{const n=16;M.strand([...Array(n+1)].map((_,i)=>[.155*sin(tau*i/n),.045,.155*cos(tau*i/n)]),u=>.046+.010*sin(u*n*8),vert,6,8,{shade:.3});for(let i=0;i<10;i++){const a9=i*tau/10+.3;M.ball(.175*sin(a9),.075,.175*cos(a9),.014,.014,.014,rouge,0,7);if(i%3===0)M.ball(.15*sin(a9+.3),.080,.15*cos(a9+.3),.026,.020,.026,0x7a4a2a,3,7)}for(let i=0;i<4;i++){const a9=i*PI/2+.4,x=.15*sin(a9),z=.15*cos(a9),h=.115+.012*(i%3);M.lathe(x,.07,z,[[.030,0],[.032,.012],[.026,.016]],brass,0,10);M.cyl(x,.08+h/2,z,.021,.020,h,[rouge,ivoire,rouge,ivoire][i],0,11);flamme(M,x,.08+h+.002,z,1.05)}}],
  boule12:['Boule à neige de Heaumebourg',28,[.26,.26],'petit','petit',M=>{M.lathe(0,0,0,[[.095,0],[.102,.012],[.088,.030],[.092,.046],[.078,.055]],0x6d4630,3,20);M.lathe(0,.030,0,[[.0885,-.004],[.0945,0],[.0885,.004]],brass,0,20);M.ball(0,.058,0,.070,.022,.070,0xeef2f8,0,16);M.at(0,.066,0,.3,()=>{for(const [x,z,w,h,c,r] of [[-.026,.012,.026,.034,0xf0c98a,0xb9502f],[.024,.018,.024,.028,0xcfe0e4,0x4a6d94],[.0,-.020,.030,.046,0xe9d2aa,0x3f6f9a]]){M.box(x,h/2,z,w,h,w*.8,c,0);M.lathe(x,h,z,[[w*.80,0],[.001,w*.9]],r,0,4);M.box(x,h*.45,z-w*.405,w*.26,w*.3,.002,0xffd98a,0,{glow:-1.0})}for(const [x,z] of [[-.046,-.018],[.045,-.014],[.0,.040]])M.lathe(x,-.002,z,[[.014,0],[.004,.022],[.010,.020],[0,.044]],vert,0,7);for(let i=0;i<16;i++){const a9=i*2.4,q=.018+.040*((i*7%16)/16);M.ball(q*sin(a9),.022+.064*((i*5%16)/16),q*cos(a9),.0022,.0022,.0022,0xffffff,0,4)}});const n=9;for(let i=0;i<n;i++){const a9=i*tau/n;M.strand([...Array(7)].map((_,j)=>{const b=PI*(.70*j/6);return [.0855*sin(b)*sin(a9),.128+.0855*cos(b),.0855*sin(b)*cos(a9)]}),()=>.0007,0xdcecf6,0,3)}M.ball(-.034,.170,-.058,.012,.017,.004,0xffffff,0,8,{rz:.5,glow:-.25})}],
  neige12:['Bonhomme qui ne fond pas',34,[.95,.95],'fete','',M=>M.at(0,0,0,0,()=>{const T9=fete12.bonshommes.length,S=fete12.solides.length;craft.bonhomme12(M,0,0,0,.72,{coiffe:'bonnet',c:rouge,c2:ivoire});fete12.bonshommes.length=T9;fete12.solides.length=S})],
  traineau12:['Traîneau de bois',44,[.72,1.35],'fete','',M=>{const b=0x9a5a34,c=0xb5342f;for(const s of [-1,1]){M.strand([[s*.24,.30,-.66],[s*.24,.17,-.70],[s*.24,.045,-.60],[s*.24,.022,-.40],[s*.24,.020,.10],[s*.24,.024,.56]],()=>.020,c,0,7,{flat:.7});for(const z of [-.36,.02,.40])M.lathe(s*.24,.02,z,[[.016,0],[.020,.10],[.015,.21]],b,3,7)}for(const z of [-.36,.02,.40])M.box(0,.235,z,.56,.030,.05,b,3);for(let i=0;i<5;i++)M.box(-.20+i*.10,.262,.03,.086,.022,1.05,i%2?0xb97a45:0xa9683a,3);M.strand([[-.24,.29,-.66],[0,.31,-.70],[.24,.29,-.66]],()=>.018,c,0,6);M.strand([[-.10,.30,-.68],[-.14,.22,-.86],[0,.18,-.96],[.14,.22,-.86],[.10,.30,-.68]],()=>.010,0xd9bf8e,9,5);M.at(0,.275,.14,.12,()=>{M.box(0,.10,0,.30,.20,.24,vert2,9,{soft:.1});M.box(0,.10,0,.05,.206,.246,0xf0c04a,9);M.box(0,.10,0,.306,.206,.045,0xf0c04a,9);ruban(M,0,.215,-.02,1,0xf0c04a)});M.at(-.05,.275,.40,-.3,()=>{M.box(0,.065,0,.22,.13,.18,0x2f6fb4,9);M.box(0,.065,0,.04,.136,.186,ivoire,9);ruban(M,0,.140,0,.8,ivoire)})}]
 }
 for(const [k,[name,price,size,shelf,kind,make]] of Object.entries(veillee))furnishings[k]={name,price,make,size,shelf,kind}
}
//@@ pousses.js
'use strict'
// Les pousses : tout ce qui grandit dans le potager, dessiné à tous les âges. L'âge g va de 0 (semé) à 1 (bon à cueillir) et ne redescend que si l'on cueille.
//   plantes12[k]              nom, temps qu'il lui faut en minutes, ce que l'on y cueille, à qui cela plaît
//   planter12(M,k,g,w,d,o)    remplit un carré de w sur d ; o : { y, graine, mouille, terre } ; rend les fleurs ouvertes, où viennent les abeilles
//   cueilli12[k](M)           la même chose, dans la main, dans le panier ou sur la planche de la cuisine
//   arrosoir12(M), etiquette12(M,k)
// Rien ici ne fane : après la fleur vient le fruit, et le fruit attend.
const plantes12={
 carotte:{nom:'Des carottes',les:'Tes carottes',f:1,un:'une carotte',des:'carottes',besoin:12,donne:6,mot:'Elles poussent la tête en bas. Personne n’a osé le leur dire.',duree:'Vite prêtes'},
 fraise:{nom:'Des fraises',les:'Tes fraises',f:1,un:'une fraise',des:'fraises',besoin:16,donne:8,vivace:.42,mot:'On en plante six. On en mange sept. C’est un mystère.',duree:'Vite prêtes, et elles reviennent'},
 lavande:{nom:'De la lavande',les:'Ta lavande',f:1,un:'un brin de lavande',des:'brins de lavande',besoin:26,donne:4,vivace:.40,mot:'Les abeilles se la réservent. Elles prêtent.',duree:'Elle revient toujours'},
 chou:{nom:'Des choux',les:'Tes choux',un:'un chou',des:'choux',besoin:30,donne:3,mot:'Il met toutes ses feuilles les unes sur les autres. Il est frileux.',duree:'Prennent leur temps'},
 tournesol:{nom:'Des tournesols',les:'Tes tournesols',un:'un tournesol',des:'tournesols',besoin:40,donne:3,mot:'Ils regardent tous au même endroit. On finit par regarder aussi.',duree:'Plus grands que toi'},
 courge:{nom:'Des courges',les:'Tes courges',f:1,un:'une courge',des:'courges',besoin:50,donne:3,mot:'Elle s’étale. C’est son caractère.',duree:'Prennent leurs aises'},
 citrouille:{nom:'La citrouille',les:'Ta citrouille',f:1,seule:1,un:'une part de citrouille',des:'parts de citrouille',besoin:150,donne:8,mot:'Elle grossit même quand on ne la regarde pas. Surtout quand on ne la regarde pas.',duree:'Il lui faut des jours, ou beaucoup de duels'},
 mystere:{nom:'La graine sans étiquette',les:'Ta graine sans étiquette',f:1,seule:1,un:'une fleur',des:'fleurs',besoin:60,donne:0,mot:'Colas ne sait plus ce que c’est. Elle non plus, peut-être.',duree:'On verra bien'}}
const planter12=(()=>{
 const {pow,exp}=Math,terreau=0x86603c,mouille9=0x432b1c
 // ---- Les outils du jardinier --------------------------------------------------------------------------------------
 // Une feuille : une nervure qui monte puis retombe, deux moitiés en gouttière, vue des deux côtés. h : vers où elle va, e : sa pente au départ, courbe : ce qu'elle perd en route.
 const feuille=(M,x,y,z,h,L,W,{e=.6,courbe=1,creux=.25,c=0x6fa548,clair=1.18,sombre=.78,n=3,large=.5,sway=.006,k=1}={})=>{
  const sh=sin(h),ch=cos(h),S=[];let px=x,py=y,pz=z;for(let i=0;i<=n;i++){const u=i/n,a=e-courbe*u,v=u<large?u/large*.5:.5+(u-large)/(1-large)*.5;S.push([px,py,pz,W/2*pow(max(0,sin(PI*v)),.75)+(i?0:W*.05),a,u]);px+=sh*cos(a)*L/n;pz+=ch*cos(a)*L/n;py+=sin(a)*L/n}
  M.color(c);for(const f of [1,-1]){const q=M.n;for(const [X,Y,Z,w,a,u] of S){const nx=-sin(a)*sh,ny=cos(a),nz=-sin(a)*ch,b=creux*w,j=k*mix(sombre,1,u)*(f>0?1:.80)
    M.vert(X-ch*w,Y+b,Z+sh*w,f*(nx+ch*creux),f*ny,f*(nz-sh*creux),-w,u*L,0,sway*u,0,j);M.vert(X,Y,Z,f*nx,f*ny,f*nz,0,u*L,0,sway*u,0,j*clair);M.vert(X+ch*w,Y+b,Z-sh*w,f*(nx-ch*creux),f*ny,f*(nz+sh*creux),w,u*L,0,sway*u,0,j)}
   for(let i=0;i<n;i++)for(const s of [0,1]){const A=q+i*3+s,B=A+1,C=A+3,D=C+1;if(f>0){M.tri(A,C,B);M.tri(B,C,D)}else{M.tri(A,B,C);M.tri(B,D,C)}}}}
 // Une petite feuille en losange : quatre facettes.
 const losange=(M,x,y,z,h,L,W,e,c,k=1,sway=.006)=>{const sh=sin(h),ch=cos(h),X=sh*cos(e)*L,Y=sin(e)*L,Z=ch*cos(e)*L,w=W/2;M.color(c);for(const f of [1,-1]){const q=M.n,n=[-sin(e)*sh*f,cos(e)*f,-sin(e)*ch*f],j=f>0?k:k*.8;M.vert(x,y,z,...n,0,0,0,sway*.4,0,j*.86);M.vert(x+X*.45-ch*w,y+Y*.45+w*.12,z+Z*.45+sh*w,...n,-w,L*.45,0,sway*.7,0,j);M.vert(x+X,y+Y,z+Z,...n,0,L,0,sway,0,j*1.12);M.vert(x+X*.45+ch*w,y+Y*.45+w*.12,z+Z*.45-sh*w,...n,w,L*.45,0,sway*.7,0,j);if(f>0){M.tri(q,q+1,q+2);M.tri(q,q+2,q+3)}else{M.tri(q,q+2,q+1);M.tri(q,q+3,q+2)}}}
 // Les deux premières feuilles, rondes, celles qui se ressemblent toutes.
 const levee=(M,x,y,z,s,h,c=0x9fc75a)=>{M.strand([[x,y-.01,z],[x+.004*s,y+.035*s,z],[x,y+.055*s,z]],()=>.0042*s,0xd3dc9c,0,4);for(const f of [0,PI])feuille(M,x,y+.053*s,z,h+f,.052*s,.040*s,{e:.55,courbe:.5,creux:.2,c,n:2,large:.6})}
 const tige=(M,pts,r,c,n=5,sway=.006)=>M.strand(pts,typeof r==='function'?r:u=>r*(1-.35*u),c,0,n,{sway})
 // Une fleur à pétales, tournée vers y local.
 const corolle=(M,n,L,W,c,{r=.008,e=.25,courbe=.5,creux=.3,h0=0,large=.6,pas=2,k=1}={})=>{for(let i=0;i<n;i++){const h=h0+i*tau/n;feuille(M,sin(h)*r,0,cos(h)*r,h,L,W,{e,courbe,creux,c,n:pas,large,k:k*(i%2?1:.94),sway:0})}}
 const F12=[] // les fleurs ouvertes du carré en cours
 const ouverte=(M,x,y,z)=>{const p=M.point(x,y,z);F12.push([p.x,p.y,p.z])}
 // ---- La terre : des billons bien levés, des mottes, des brins de paille ; l'eau la fonce là où elle tombe ----------------------------
 // billons : autant de crêtes, dont une sous chaque rang planté. Le sec garde les bords ; le mouillé descend dans les raies.
 const grumeau=(x,z,s)=>{const i=floor(x),j=floor(z),p=x-i,q=z-j,P=p*p*(3-2*p),Q=q*q*(3-2*q),h=(a,b)=>{const v=sin(a*127.1+b*311.7+s*74.7)*43758.5453;return v-floor(v)};return mix(mix(h(i,j),h(i+1,j),P),mix(h(i,j+1),h(i+1,j+1),P),Q)*2-1}
 // Une motte : une calotte bosselée, deux anneaux de cinq points, coupée net comme une motte que la bêche a retournée.
 const motte=(M,x,y,z,s,r,k)=>{const n=5,h0=r(tau),A=[.50,.98].map((q,j)=>Array.from({length:n},(_,i)=>{const a=h0+(i+j*.5+r(-.22,.22))*tau/n,l=s*q*r(.82,1.18);return [x+sin(a)*l,y+s*(j?-.18:r(.42,.70)),z+cos(a)*l]})),o=[x,y+s*r(.62,.80),z],F=(P,t)=>{const [a,b,c]=P,U=b.map((v,i)=>v-a[i]),V9=c.map((v,i)=>v-a[i]),N=[U[1]*V9[2]-U[2]*V9[1],U[2]*V9[0]-U[0]*V9[2],U[0]*V9[1]-U[1]*V9[0]],m=M.n;for(const e of P)M.vert(e[0],e[1],e[2],N[0]+(e[0]-x)*s*.5,N[1],N[2]+(e[2]-z)*s*.5,e[0]+e[1],e[2],12,0,0,k*t*(e[1]>y+s*.2?1.08:.74));M.tri(m,m+1,m+2)}
  if(s<.012){for(let i=0;i<n;i++)F([o,A[1][i],A[1][(i+1)%n]],1);return}
  for(let i=0;i<n;i++){const j=(i+1)%n;F([o,A[0][i],A[0][j]],1.06);F([A[0][i],A[1][i],A[0][j]],.94);F([A[0][j],A[1][i],A[1][j]],.90)}}
 const terre=(M,w,d,y,{mouille=0,rangs=2,graine=1,bombe=.070}={})=>{const r=dice(graine+71),billons=rangs===1?5:rangs*3,nx=max(10,Math.round(w/.058)),nz=billons*5,q=M.n
  const bord=(X,Z)=>{const u=X/w+.5,v=Z/d+.5;return max(0,min(1,min(u,1-u)*w/.09,min(v,1-v)*d/.06))},bosse9=(X,Z,k,g)=>(1-abs(grumeau(X*k,Z*k,g)))**2,H=(X,Z)=>{const v=Z/d+.5+.014*grumeau(X*3.3,Z*2.1,graine),b=bord(X,Z),c=abs(cos(PI*(v*billons-.5)));return y+b*(bombe*(.10+.90*pow(c,.62))*(1+.22*grumeau(X*6.1,Z*9.3,graine+3))+.024*bosse9(X,Z,14,graine+5)+.012*bosse9(X,Z,31,graine+7)-.017)-(1-b)*.020}
  const eau=(X,Z)=>mouille*clamp((bord(X,Z)-.42+.55*grumeau(X*4.2,Z*4.2,graine+9))*2.6),ton=(X,Z,h)=>(.44+.80*clamp((h-y)/(bombe*1.15)))*(1+.16*grumeau(X*19,Z*19,graine+11)),teinte=u=>mixColor(terreau,mouille9,Math.round(u*8)/8)
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const X=mix(-w/2,w/2,i/nx),Z=mix(-d/2,d/2,j/nz),e=.008,hx=(H(X+e,Z)-H(X-e,Z))/(2*e),hz=(H(X,Z+e)-H(X,Z-e))/(2*e),h=H(X,Z);M.color(teinte(eau(X,Z)));M.vert(X,h,Z,-hx,1,-hz,X,Z,12,0,0,ton(X,Z,h)+r(-.03,.03))}
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=q+j*(nx+1)+i,b=a+nx+1;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}
  const S9=w*d,mottes=Math.round(40*S9),brins=Math.round(9*S9);for(let i=0;i<mottes;i++){const X=r(-w*.46,w*.46),v9=(floor(r(billons))+r(-.24,.24))/billons,Z=clamp(d*(v9-.5),-d*.45,d*.45),s=i%5?r(.006,.0145):r(.020,.032);M.color(teinte(eau(X,Z)));motte(M,X,H(X,Z),Z,s,r,r(.92,1.22))}
  for(let i=0;i<brins;i++){const X=r(-w*.42,w*.42),Z=r(-d*.42,d*.42),a=r(tau),l=r(.030,.075),P=[-1,0,1].map(f=>{const x=X+sin(a)*l*f,z=Z+cos(a)*l*f;return [x,H(x,z)+.0045+(f?0:.004),z]});M.strand(P,()=>.0021,mixColor(i%3?0xe8cb78:0xcaa050,0x6b4c22,.45*eau(X,Z)),0,3)}
  for(let i=0;i<4;i++){const X=r(-w*.44,w*.44),Z=r(-d*.44,d*.44),s=r(.008,.014);M.ball(X,H(X,Z)+s*.25,Z,s,s*.62,s*.8,mixColor(0xb8aa96,0x6f675c,.7*eau(X,Z)),0,5)}return H}
 // ---- Le fraisier : trois folioles dentées, et un fruit qui finit en pointe ------------------------------------------------------------------
 // Une foliole : la nervure au creux, le bord en dents de scie ; dessus finement, dessous d'un seul losange.
 const foliole=(M,x,y,z,h,L,W,{e=.3,courbe=.7,creux=.30,c=0x4f9440,sway=.006,dents=4}={})=>{const sh=sin(h),ch=cos(h),n=dents,A=[];let px=x,py=y,pz=z;for(let i=0;i<=n;i++){const a=e-courbe*i/n;A.push([px,py,pz,a]);px+=sh*cos(a)*L/n;pz+=ch*cos(a)*L/n;py+=sin(a)*L/n}
  const at=(u,w)=>{const i=min(n-1,floor(u*n)),k=u*n-i,p=A[i],q=A[i+1],a=mix(p[3],q[3],k),b=abs(w)*creux-abs(w)*abs(w)/W*.9;return [mix(p[0],q[0],k)+ch*w-sin(a)*sh*b,mix(p[1],q[1],k)+cos(a)*b,mix(p[2],q[2],k)-sh*w-sin(a)*ch*b,a]},large=u=>W/2*pow(max(0,sin(PI*pow(u,.78))),.86)
  M.color(c);for(const s of [-1,1]){const q=M.n,m=[];for(let i=0;i<=n;i++){const [X,Y,Z,a]=at(i/n,0);M.vert(X,Y,Z,-sin(a)*sh-s*ch*creux*.6,cos(a),-sin(a)*ch+s*sh*creux*.6,0,i/n*L,0,sway*i/n,0,1.30)}
   for(let i=0;i<n;i++)for(const [f,l] of [[.12,.80],[.72,1.10]]){const u=min(1,(i+f)/n),w=s*max(.0012,large(u)*l),[X,Y,Z,a]=at(u,w);m.push(M.vert(X,Y,Z,-sin(a)*sh-s*ch*creux,cos(a),-sin(a)*ch+s*sh*creux,w,u*L,0,sway*u,0,l>1?.98:.76))}
   const t=(a,b,d)=>s>0?M.tri(a,d,b):M.tri(a,b,d);for(let i=0;i<n;i++){const a=q+i,b=a+1,A9=m[i*2],B9=m[i*2+1];t(a,A9,B9);t(a,B9,b);if(i<n-1)t(b,B9,m[i*2+2])}}
  const q=M.n,P=[at(0,0),at(.55,-large(.55)*.92),at(1,0),at(.55,large(.55)*.92)];M.color(mixColor(c,0xc8dca8,.35));for(const p of P)M.vert(p[0],p[1]-.0016,p[2],sin(p[3])*sh,-cos(p[3]),sin(p[3])*ch,0,0,0,sway*.6,0,.74);M.tri(q,q+2,q+1);M.tri(q,q+3,q+2)}
 // Le fruit : debout dans son repère, la queue vers le haut, la pointe en bas. m : 0 vert, 1 rouge. Le bout de sa queue est à QUEUE12*s.
 const QUEUE12=.036,mure12=(M,s,m=1,{grains=15,n=10}={})=>{const R9=[[0,-.0640],[.0085,-.0590],[.0205,-.0385],[.0284,-.0160],[.0294,-.0020],[.0245,.0090],[0,.0135]],rouge=mixColor(mixColor(0xcfd98a,0xf6c9a0,clamp(m*2)),0xd21c1c,clamp(m*1.8-.8)),pale=mixColor(rouge,m>.6?0xffc0a4:0xe9ecc0,.62),q=M.n,K9=R9.length
  R9.forEach(([r9,y],j)=>{const a=R9[max(0,j-1)],b=R9[min(K9-1,j+1)],dr=b[0]-a[0],dy=b[1]-a[1];M.color(mixColor(mixColor(rouge,0x8e0f14,m>.6?.35*clamp((-.036-y)/.028):0),pale,clamp((y+.010)/.016)));for(let i=0;i<=n;i++){const h=i*tau/n;M.vert(sin(h)*r9*s,y*s,cos(h)*r9*s,sin(h)*dy,-dr,cos(h)*dy,0,0,0)}});for(let j=0;j<K9-1;j++)for(let i=0;i<n;i++){const a=q+j*(n+1)+i,b=a+n+1;if(j<K9-2)M.tri(a+1,b+1,b);if(j)M.tri(a,a+1,b)}
  M.color(m>.5?0xffe08a:0xe6e2a0);for(let i=0;i<grains;i++){const u=(i+.6)/grains,y=mix(-.0545,-.0060,pow(u,.80)),h=i*2.39996;let r=.029;for(let j=0;j<4;j++)if(y>=R9[j][1]&&y<=R9[j+1][1])r=mix(R9[j][0],R9[j+1][0],(y-R9[j][1])/(R9[j+1][1]-R9[j][1]));const pen=y<-.034?.75:y<-.016?.35:.10,N=[sin(h)*cos(pen),-sin(pen),cos(h)*cos(pen)],T9=[sin(h)*sin(pen),cos(pen),cos(h)*sin(pen)],B=[cos(h),0,-sin(h)],O=[sin(h)*r,y,cos(h)*r].map((v,k)=>v+N[k]*.0007),q=M.n,l=.0034,g=.0021;for(const [a,b] of [[0,1],[1,0],[0,-1],[-1,0]])M.vert(...O.map((v,k)=>(v+T9[k]*l*a+B[k]*g*b)*s),...N,0,0,0);M.tri(q,q+1,q+2);M.tri(q,q+2,q+3)}
  // La collerette : cinq sépales qui sortent du milieu, passent l'épaule et rebiquent au bout.
  const C9=[[.002,.0150,.0040],[.0140,.0172,.0078],[.0262,.0118,.0062],[.0350,.0068,0]];for(let v=0;v<5;v++){const h=v*tau/5+.3,sh=sin(h),ch=cos(h),q=M.n;M.color(v%2?0x4f9430:0x6bb03c);for(const [r9,y,w] of C9)for(const f of w?[-1,0,1]:[0])M.vert((sh*r9+ch*w*f)*s,(y-abs(f)*.0014)*s,(ch*r9-sh*w*f)*s,ch*f*.5+sh*.3,1,-sh*f*.5+ch*.3,0,0,0,0,0,f?.90:1.22);for(let k=0;k<2;k++)for(const f of [0,1]){const a=q+k*3+f,b=a+3;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}M.tri(q+6,q+9,q+7);M.tri(q+7,q+9,q+8)}
  M.strand([[0,.012*s,0],[.002*s,.025*s,0],[0,QUEUE12*s,0]],()=>.0028*s,0x9dbb62,0,4)}
 // ---- Chacune à son âge ------------------------------------------------------------------------------------------------------
 const age=(g,a,b)=>ease(clamp((g-a)/(b-a)))
 const dessine={
  // Des plumes vertes, puis l'épaule orange qui sort de terre.
  carotte(M,x,y,z,g,r,i){if(g<.20){levee(M,x,y,z,.55+3*g,r(6),0x8fbf55);return}
   const k=age(g,.14,.80),H=mix(.085,.315,k),n=g<.42?3:g<.7?4:5,c=mixColor(0x86bd4e,0x4f9440,k*.7),h0=r(tau)
   for(let j=0;j<n;j++){const h=h0+j*tau/n+r(-.3,.3),e=r(1.05,1.35),L=H*r(.86,1.08),P=[];let px=x,py=y,pz=z;for(let u=0;u<=4;u++){const a=e-1.05*(u/4)**1.6;P.push([px,py,pz,a]);px+=sin(h)*cos(a)*L/4;pz+=cos(h)*cos(a)*L/4;py+=sin(a)*L/4}
    tige(M,[P[0],P[2],P[4]].map(p=>p.slice(0,3)),.0052,mixColor(c,0xd6e09a,.35),3);for(let u=1;u<=4;u++)for(const s of u===4?[0]:[-1,1]){const [X,Y,Z,a]=P[u],l=L*.34*(1-.30*u/4);losange(M,X,Y,Z,h+s*.92,l,l*.46,a*.55+.12,c,.9+.05*u,.010)}}
   const q=age(g,.55,1);if(q>.02)M.lathe(x,y-.030,z,[[.012+.018*q,0],[.010+.026*q,.030],[.008+.022*q,.046],[.006+.008*q,.053],[0,.054]],mixColor(0xf0a04a,0xee7f22,q),0,9)},
  // Une rosette bleutée, puis la pomme qui se serre.
  chou(M,x,y,z,g,r,i){if(g<.16){levee(M,x,y,z,.6+3.4*g,r(6),0x9cc48a);return}
   const k=age(g,.10,.95),rouge=i%6===4,c=rouge?0x7d5688:mixColor(0x8fbf8c,0x6fa287,k),p=rouge?0xa97fae:0xcfe3ae,n=Math.round(mix(5,11,k)),R9=mix(.09,.255,k),h0=r(tau),coeur=age(g,.45,1)
   for(let j=0;j<n;j++){const u=j/n,h=h0+j*2.39996,L=R9*mix(1,.66,u)*r(.93,1.06),e=mix(.20,1.12,u)+(1-k)*.35;feuille(M,x+sin(h)*.012,y+.012+.030*u*k,z+cos(h)*.012,h,L,L*1.04,{e,courbe:mix(.15,-.55,u)*k+.15,creux:.30+.25*u,c:mixColor(c,p,u*.55),clair:1.26,sombre:.86,large:.62,sway:.002})}
   if(coeur>.03){const q=.055+.062*coeur;M.ball(x,y+q*.92,z,q,q*.94,q,mixColor(c,p,.72),0,11,{shade:.18});for(let j=0;j<4;j++){const h=h0+j*1.7;feuille(M,x+sin(h)*q*.55,y+q*.55,z+cos(h)*q*.55,h,q*1.5,q*1.55,{e:1.42,courbe:-.72,creux:.46,c:mixColor(c,p,.60),clair:1.22,sombre:.9,large:.6,sway:.001})}}},
  // Des feuilles à trois folioles dentées, la fleur blanche, puis le fruit qui se couche sur la terre, la pointe dehors.
  fraise(M,x,y,z,g,r,i){if(g<.16){levee(M,x,y,z,.5+3*g,r(6));return}
   const k=age(g,.10,.70),n=g<.35?3:5,H=mix(.05,.150,k),c=mixColor(0x8ac15a,0x3f8a38,k*.85),h0=r(tau)
   for(let j=0;j<n;j++){const h=h0+j*tau/n+r(-.25,.25),l=H*r(.9,1.15),X=x+sin(h)*l*.66,Z=z+cos(h)*l*.66,Y=y+l*.84;tige(M,[[x,y,z],[mix(x,X,.45),y+l*.66,mix(z,Z,.45)],[X,Y,Z]],.0048,0xa8c470,3);for(const s of [0,-1,1])foliole(M,X,Y+(s?0:.003),Z,h+s*1.28,l*(s?.60:.70),l*.60,{e:s?.22:.34,courbe:.95,creux:.36,c:mixColor(c,0x9fce5a,.10*(j%3)),sway:.007,dents:s?3:4})}
   const q=age(g,.68,1),nf=g>.98?(i%2?0:1):3;for(let j=0;j<4;j++){const h=h0+.55+j*1.62+r(-.15,.15),l=H*mix(.95,1.12,j%2),X=x+sin(h)*l,Z=z+cos(h)*l,fruit=q>.05&&j<(q>.6?3:2);if(!fruit&&(age(g,.52,.66)<.05||j>=(q>.05?3+nf:nf)))continue
    if(fruit){const s=mix(.45,[1.16,1.02,.90][j],q),m=clamp(age(g,.74,.98)-[0,0,.42][j]*(i%3===1?1:0)),pose=mix(.35,1.02,q);{const e=QUEUE12*s,X9=X-sin(h)*e*sin(pose),Z9=Z-cos(h)*e*sin(pose),Y9=y+.034*s+e*cos(pose);tige(M,[[x,y+.01,z],[mix(x,X9,.52),max(y+.120,Y9+.02),mix(z,Z9,.52)],[X9,Y9,Z9]],.0036,0x9dbb62,3)}M.at(X,y+.034*s,Z,h,()=>mure12(M,s,m,{grains:q>.6?13:0,n:8}),{rx:-pose})}
    else{const Y=y+H*1.02;tige(M,[[x,y+.01,z],[mix(x,X,.5),Y*.5+y*.5+.03,mix(z,Z,.5)],[X,Y,Z]],.0036,0x9dbb62,3);M.at(X,Y,Z,h,()=>{corolle(M,5,.026,.027,0xffffff,{e:.30,courbe:.35,r:.004,large:.66});M.ball(0,.006,0,.0095,.0065,.0095,0xf6c02c,0,6);ouverte(M,0,.02,0)},{rx:.42})}}},
  // Un coussin gris-vert, des tiges qui sentent bon, les épis violets.
  lavande(M,x,y,z,g,r,i){if(g<.14){levee(M,x,y,z,.5+3*g,r(6),0xa9bf8c);return}
   const k=age(g,.08,.72),R9=mix(.055,.150,k);futaie.touffe(M,x,y+R9*.52,z,R9,{c:0x8fa884,graine:311+i*7,n:7,nf:0,plat:.92,sway:.004})
   const f=age(g,.50,.95);if(f<.03)return;const n=13,h0=r(tau),H=mix(.13,.36,f),v=mixColor(0x9fae8a,[0x8a62c8,0x7b54bd,0x9a78d6][i%3],age(g,.60,.92))
   for(let j=0;j<n;j++){const h=h0+j*2.39996,s=sqrt((j+.5)/n),pen=.46*s,L=H*r(.88,1.10),X=x+sin(h)*R9*.55*s,Z=z+cos(h)*R9*.55*s,Y=y+R9*.8,tx=X+sin(h)*sin(pen)*L,tz=Z+cos(h)*sin(pen)*L,ty=Y+cos(pen)*L;tige(M,[[X,Y,Z],[tx,ty,tz]],.0047,0x93a874,3,.014)
    const l=.046+.064*f,q=.0070+.0040*f;M.at(tx,ty,tz,h,()=>M.lathe(0,0,0,[[.003,-.004],[q,l*.13],[q*.46,l*.30],[q*.98,l*.44],[q*.44,l*.62],[q*.72,l*.76],[0,l]],mixColor(v,0xffffff,.05*(j%3)),0,6,{sway:.016}),{rx:pen});if(f>.6&&j%4===0)ouverte(M,tx,ty+l*.6,tz)}},
  // Deux feuilles, une tige, un bouton qui se penche, puis un soleil plus grand que toi.
  tournesol(M,x,y,z,g,r,i){if(g<.12){levee(M,x,y,z,.8+5*g,r(6),0x93c04f);return}
   const k=age(g,.05,.86),H=mix(.10,[1.62,1.40,1.76,1.48,1.58][i%5],k),c=0x7fae4a,penche=.05*sin(i*2.1),X=u=>x+penche*u*u*H,Z=u=>z-.05*u*u*H,m=Math.round(mix(2,8,k)),e0=r(-.18,.18),D9=-.10*H // la tête suit le soleil, un peu en avant
   tige(M,[0,.25,.5,.75,.93,1].map(u=>[X(u),y+H*u,Z(u)-(u===1?.030*k:0)]),u=>mix(.012,.022,k)*(1-.40*u),c,7,.010*k)
   for(let j=0;j<m;j++){const u=mix(.10,.86,(j+.5)/m),h=r(tau)*.12+j*2.39996,L=mix(.07,.27,k)*mix(1.05,.55,u),q=.045*k;const bx=X(u)+sin(h)*q,bz=Z(u)+cos(h)*q;tige(M,[[X(u),y+H*u,Z(u)],[bx,y+H*u+q*.7,bz]],.006,c,3);feuille(M,bx,y+H*u+q*.7,bz,h,L,L*.80,{e:.42,courbe:1.05,creux:.22,c:mixColor(0x7db24a,0x4f8c39,k*.8),large:.36,n:3,sway:.012})}
   const f=age(g,.52,.92);if(f<.02)return;const ouvre=age(g,.64,.94),q=mix(.030,[.118,.104,.126,.110,.115][i%5],f),gy=y+H-.005,gx=X(1),gz=Z(1)-.045*k
   M.at(gx,gy,gz,e0,()=>{
    M.lathe(0,-.028*f,0,[[.012,0],[q*.72,.004],[q*1.02,.020],[q*.94,.034]],0x6f9c40,0,14);for(let j=0;j<12;j++)losange(M,sin(j*tau/12)*q*.86,-.010,cos(j*tau/12)*q*.86,j*tau/12,mix(.055,.050,ouvre),.030,mix(1.25,.02,ouvre),0x76a845,1,0)
    if(ouvre>.03){for(const [n9,l,w,e,h9,c9] of [[17,.92,.42,.10,0,0xf0a81e],[17,.80,.38,.34,.18,0xfcc62e]])for(let j=0;j<n9;j++){const h=h9+j*tau/n9,L=q*l*mix(.35,1,ouvre)*(1+.07*sin(j*5.3+i));feuille(M,sin(h)*q*.88,.012,cos(h)*q*.88,h,L,q*w,{e:mix(1.35,e,ouvre),courbe:.34,creux:.34,c:c9,n:2,large:.45,clair:1.08,sombre:.80,sway:0})}}
    M.lathe(0,.012,0,[[q*.98,0],[q*.97,.012],[q*.70,.026]],0x5a3418,0,18);M.lathe(0,.012,0,[[q*.70,.026],[q*.36,.033]],mixColor(0x7f9a3a,0x38200f,ouvre),0,18);M.lathe(0,.012,0,[[q*.36,.033],[0,.035]],mixColor(0x9ab84e,0x7a6424,ouvre),0,14)
    if(ouvre>.5)for(let j=0;j<13;j++){const h=j*2.39996,s=q*(.40+.50*sqrt((j+.5)/13));losange(M,sin(h)*s,.038-.018*(s/q)**2,cos(h)*s,h,.017,.012,.25,j%2?0x7a4a20:0xc98a2c,1,0)}
    if(ouvre>.6)ouverte(M,0,.055,0)},{rx:-PI/2+.30-.10*sin(i)})},
  // Elle court par terre, ouvre ses trompettes jaunes, puis s'installe.
  courge(M,x,y,z,g,r,i,w,d){if(g<.12){levee(M,x,y,z,1+5*g,r(6),0x86b84a);return}
   const k=age(g,.06,.82),s=i%2?-1:1,h0=(s>0?PI/2:-PI/2)+r(-.2,.2),n=Math.round(mix(3,8,k)),L9=mix(.10,min(.62,w*.40),k),C=u=>{const a=h0+s*(1.9*u);return [x-s*L9*.45*sin(PI*u*.9)*.6+sin(a)*L9*u*.55,y+.018,z+(u-.45)*L9*1.25+.05*sin(u*7)]}
   tige(M,[0,.2,.4,.6,.8,1].map(C),u=>.0125*(1-.55*u),0x86ab4e,5,.001)
   for(let j=0;j<n;j++){const u=(j+.6)/n,[X,,Z]=C(u),h=h0+j*2.1+r(-.3,.3),l=mix(.05,.20,k)*mix(1.05,.7,u)*r(.9,1.1),px=X+sin(h)*l*.35,pz=Z+cos(h)*l*.35,Y=y+l*.95;tige(M,[[X,y+.02,Z],[px,Y,pz]],.0075,0x9cbb62,4,.003);feuille(M,px-sin(h)*l*.22,Y,pz-cos(h)*l*.22,h,l*1.18,l*1.35,{e:.34,courbe:.95,creux:.20,c:mixColor(0x82b84c,0x467f36,k*.85),clair:1.30,sombre:.86,n:3,large:.42,sway:.007})}
   const f=age(g,.46,.60)*(1-age(g,.94,1)*.4),q=age(g,.62,1);for(const [u,o] of [[.35,.6],[.86,2.6],[.62,4.3]]){const [X,,Z]=C(u);if(f>.05&&(q<.5||o!==.6))M.at(X+.07*sin(o),y+.05+.05*f,Z+.07*cos(o),o,()=>{M.lathe(0,-.045,0,[[.005,0],[.010,.020],[.016,.045]],0x9cbb52,0,6);corolle(M,5,.075*f,.050*f,0xf8b21c,{r:.012,e:1.02,courbe:.95,creux:.34,large:.55});M.ball(0,.018,0,.008,.016,.008,0xf6dc6a,0,6);ouverte(M,0,.06,0)},{rx:.25})}
   if(q>.03){const U=[[.50,.0],[.98,1]];for(const [u,o] of U){const [X,,Z]=C(u),a=mix(.35,1,q);courge(M,X+(o?.02:-.05*s),y+.004,Z-.02,a*(o?.92:1),o&&i%2?'verte':o?'orange':'poire',h0+o)}}},
  // Une seule, et toute la place pour elle.
  citrouille(M,x,y,z,g,r,i,w,d){if(g<.08){levee(M,x,y,z,1.1+6*g,r(6),0x86b84a);return}
   const k=age(g,.04,.50),n=Math.round(mix(3,12,k)),R9=min(w,d)/2,gros=age(g,.42,1),rc=mix(.045,min(.60,R9*.80),pow(gros,1.15)),pied=[x+w*.30,y,z+d*.32],C=u=>[mix(pied[0],x-w*.36,u)+.10*sin(u*6),y+.022,mix(pied[2],z+d*.36,u)+.05*cos(u*9)]
   tige(M,[0,.2,.4,.6,.8,1].map(C),u=>.019*(1-.5*u),0x7fa349,6,.001);tige(M,[C(.12),[pied[0]+.04,y+.03,z+.02],[pied[0]-.02,y+.03,z-d*.30]],u=>.016*(1-.5*u),0x7fa349,5,.001)
   for(let j=0;j<n;j++){const cote=j%3===2,u=(floor(j/3)+.4*(j%3))/(n/3),[X,,Z]=cote?[pied[0]+.02,0,mix(z+.1,z-d*.34,u)]:C(clamp(u)),h=cote?PI/2+r(-.8,.8):r(-.9,.9)+(j%2?0:PI*.12),l=mix(.07,.27,k)*r(.82,1.08),px=X+sin(h)*l*.3,pz=Z+cos(h)*l*.3,Y=y+l*1.05;tige(M,[[X,y+.02,Z],[px,Y,pz]],.0095,0x9cbb62,4,.003);feuille(M,px-sin(h)*l*.25,Y,pz-cos(h)*l*.25,h,l*1.2,l*1.42,{e:.30,courbe:.95,creux:.18,c:mixColor(0x82b84c,0x3f7a34,k*.85),clair:1.30,sombre:.85,n:3,large:.42,sway:.007})}
   if(g>.24&&g<.58){const f=age(g,.24,.36)*(1-age(g,.48,.58));for(const u of [.5,.9]){const p=C(u);M.at(p[0],y+.10,p[2]-.06,u*5,()=>{corolle(M,5,.105*f,.072*f,0xf8b21c,{r:.014,e:.98,courbe:.95,creux:.34,large:.55});M.ball(0,.020,0,.010,.020,.010,0xf6dc6a,0,6);ouverte(M,0,.07,0)},{rx:.3})}}
   if(gros>.01)grosse(M,x-.02,y-.012,z-.04,rc,{c:mixColor(0x8fae4a,0xec7a1e,age(g,.50,.86)),h:.3})},
  // Une tige bleutée, trois feuilles, une cloche. La cloche regarde ; elle est posée à part, pour pouvoir tourner la tête (potager.js).
  mystere(M,x,y,z,g,r,i,w,d,o){if(g<.10){levee(M,x,y,z,.9+6*g,1.2,0x8cc7b0);return}
   const k=age(g,.06,.80),H=mix(.10,.98,k);tige(M,[0,.3,.6,.85,1].map(u=>[x+.05*sin(u*3)*k,y+H*u,z+.02*sin(u*5)]),u=>mix(.009,.017,k)*(1-.35*u),0x5fa08a,7,.004);for(let j=0;j<Math.round(mix(2,5,k));j++){const u=.10+.13*j,h=.6+j*2.39996,L=mix(.09,.34,k)*(1-.10*j);feuille(M,x+.05*sin(u*3)*k,y+H*u,z,h,L,L*.40,{e:.95,courbe:1.45,creux:.30,c:mixColor(0x7fc09a,0x3f8f7a,k),clair:1.24,n:4,large:.42,sway:.008})}
   if(!o.sansTete)M.at(x+.05*sin(3)*k,y+H,z,PI,()=>cloche12(M,age(g,.55,1)));if(g>.7)ouverte(M,x,y+H,z)}}
 // La cloche de la fleur sans nom : fermée comme un poing, puis grande ouverte. Elle regarde vers -z.
 const cloche12=(M,f)=>{const q=mix(.030,.125,f);M.at(0,0,0,0,()=>{M.lathe(0,-.012,0,[[.010,0],[q*.55,.020],[q*.62,.050]],0x4f9a86,0,10);for(const [n,h9,l,c9] of [[6,0,1.0,0x6fa8f0],[6,PI/6,.86,0xa9d0ff]])for(let j=0;j<n;j++){const h=h9+j*tau/n;feuille(M,sin(h)*q*.42,.014,cos(h)*q*.42,h,q*1.55*l,q*.98,{e:mix(1.52,1.02,f),courbe:mix(-.15,1.05,f),creux:.38,c:c9,clair:1.14,sombre:.74,n:4,large:.58,sway:0})}
   if(f>.3){M.ball(0,.045,0,q*.30,q*.24,q*.30,0xffd45a,0,12);for(let j=0;j<7;j++){const h=j*tau/7;tige(M,[[0,.05,0],[sin(h)*q*.38,.05+q*.85,cos(h)*q*.38]],.0032,0xfff0b8,3,0);M.ball(sin(h)*q*.40,.055+q*.88,cos(h)*q*.40,.0085,.0085,.0085,0xffb52a,0,6)}}},{rx:-PI/2+.10})}
 // Une grosse citrouille : onze côtes, un creux en haut, une queue tordue.
 const grosse=(M,x,y,z,R9,{c=0xec7a1e,h=0,n=44,m=12,plat=.76}={})=>{const L=11,S=(i,j)=>{const a=h+i*tau/n,v=PI*j/m,sv=sin(v),cote=abs(sin((i/n)*L*PI)),k=1-.105*pow(1-cote,1.7)*pow(max(sv,.05),.5),r9=R9*pow(max(0,sv),.80)*k,Y=R9*plat*(1+cos(v))-R9*.19*exp(-((sv/.34)**2))*(v<PI/2?1:.55);return [x+sin(a)*r9,y+max(0,Y-R9*.03),z+cos(a)*r9,cote]}
  M.color(c);const q=M.n;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const p=S(i,j),a=S(i+1,j),b=S(i-1,j),u=S(i,min(m,j+1)),v=S(i,max(0,j-1)),A=[a[0]-b[0],a[1]-b[1],a[2]-b[2]],B=[u[0]-v[0],u[1]-v[1],u[2]-v[2]];let N=[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]];if(j===0)N=[0,1,0];else if(j===m)N=[0,-1,0];else{const o=(N[0]*(p[0]-x)+N[2]*(p[2]-z))+N[1]*(p[1]-y-R9*plat);if(o<0)N=N.map(e=>-e)}M.vert(p[0],p[1],p[2],...N,i/n*R9*4,j/m*R9*2,0,0,0,mix(.66,1.06,p[3]**.6)*mix(1.04,.72,(j/m)**2))}
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=q+j*(n+1)+i,b=a+n+1;if(j)M.tri(a,b,a+1);if(j<m-1)M.tri(a+1,b,b+1)}
  const t0=y+R9*plat*2-R9*.22;M.strand([[x,t0,z],[x+.02*R9,t0+R9*.13,z],[x+.10*R9,t0+R9*.24,z+.03*R9],[x+.24*R9,t0+R9*.30,z+.02*R9]],u=>R9*mix(.105,.052,u),0x7a8a46,0,6);M.lathe(x,t0-R9*.015,z,[[R9*.20,0],[R9*.13,R9*.045]],0x6f7f3e,0,8)}
 // Une courge ordinaire : la poire, l'orangée à côtes, la verte rayée.
 const courge=(M,x,y,z,s,genre='poire',h=0)=>{if(genre==='poire')M.at(x,y+.056*s,z,h,()=>{M.lathe(0,0,0,[[0,-.115*s],[.040*s,-.108*s],[.060*s,-.075*s],[.056*s,-.035*s],[.036*s,.010*s],[.031*s,.060*s],[.030*s,.095*s],[.018*s,.112*s],[0,.115*s]],0xe8b06a,0,13);M.strand([[0,.112*s,0],[.004*s,.135*s,.004*s],[.014*s,.152*s,0]],()=>.0085*s,0x8a9450,0,5)},{rx:PI/2-.10})
  else grosse(M,x,y,z,.092*s,{c:genre==='verte'?0x5f8a4a:0xe58a2e,h,n:22,m:8,plat:.70})}
 // ---- Le carré entier ----------------------------------------------------------------------------------------------------------------
 const ampleur={fraise:1.34,carotte:1.14} // un peu plus grandes que nature : un carré plein est plus gai
 const places={carotte:[5,2],chou:[3,2],fraise:[3,2],lavande:[3,2]},rangees={carotte:2,chou:2,fraise:2,lavande:2,tournesol:2,courge:1,citrouille:1,mystere:1}
 const lieux=(k,w,d)=>{const P=places[k];if(P){const [nx,nz]=P,L=[];for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)L.push([w*((i+.5)/nx-.5)*.94+(nz>1&&(k==='chou'||k==='lavande')?(j?1:-1)*.03:0),d*((j+.5)/nz-.5)]);return L}
  if(k==='tournesol')return [0,1,2,3,4].map(i=>[w*(i/4-.5)*.82,d*(i%2?-.17:.20)]);if(k==='courge')return [[-w*.24,-d*.12],[w*.24,d*.10]];return [[0,0]]}
 const planter=(M,k,g,w,d,{y=0,graine=1,mouille=0,sol=true,sansTete=false}={})=>{F12.length=0;const H=sol?terre(M,w,d,y,{mouille,rangs:rangees[k]||2,graine}):()=>y;if(!plantes12[k])return [];const L=lieux(k,w,d);L.forEach(([X,Z],i)=>{const r=dice(graine*31+i*17+5),e=L.length>1?.035:0,q=clamp(g*(1+(g<.98?r(-e,e):0)));X+=L.length>1?r(-.018,.018):0;Z+=L.length>1?r(-.018,.018):0;const Y=H(X,Z)-.004
   if(g<.035){M.ball(X,Y+.004,Z,.032,.014,.030,mixColor(terreau,mouille9,mouille*.8),12,7);return} // semé : une petite motte bien tassée
   const s=ampleur[k];if(s)M.at(X,Y,Z,0,()=>dessine[k](M,0,0,0,q,r,i,w,d,{sansTete}),{s});else dessine[k](M,X,Y,Z,q,r,i,w,d,{sansTete})});return F12.map(p=>[...p])}
 return Object.assign(planter,{foliole,mure:mure12,feuille,losange,tige,corolle,terre,grosse,courge,cloche:cloche12,dessine,lieux})
})()
// L'écriteau du carré : une ardoise au bout d'un piquet, et dessus, ce que l'on a semé.
const enseigne12={
 carotte:M=>{M.lathe(0,.012,0,[[0,-.034],[.008,-.018],[.013,.006],[.008,.014],[0,.016]],0xf08a2e,0,8,{sz:.4});for(const s of [-1,0,1])planter12.losange(M,0,.026,0,s*.1,.022,.007,1.35+.0*s,0x7fc04e,1,0);for(const s of [-1,1])M.box(s*.007,.038,0,.003,.022,.003,0x7fc04e,0,{rz:-s*.4})},
 fraise:M=>{M.lathe(0,-.004,0,[[0,-.024],[.012,-.012],[.019,.006],[.014,.016],[0,.018]],0xe0342a,0,9,{sz:.45});for(const s of [-1,0,1])M.box(s*.008,.018,0,.011,.004,.004,0x7fc04e,0,{rz:s*.5})},
 lavande:M=>{for(const s of [-1,0,1]){M.box(s*.011,-.008,0,.0025,.040,.003,0x9db07c,0,{rz:-s*.25});M.lathe(s*.017,.012,0,[[.002,0],[.006,.008],[.004,.016],[.0055,.022],[0,.030]],0x9a78d6,0,6,{sz:.6,rz:-s*.25})}},
 chou:M=>{M.ball(0,0,0,.022,.021,.010,0x9cc79a,0,10);for(const s of [-1,1])M.ball(s*.014,-.007,-.003,.014,.016,.008,0x6fa287,0,8,{rz:s*.4});M.ball(0,.003,-.007,.012,.013,.006,0xcfe3ae,0,8)},
 tournesol:M=>{for(let i=0;i<10;i++){const h=i*tau/10;M.box(.020*sin(h),.020*cos(h),0,.008,.015,.003,0xfcc62e,0,{rz:-h})}M.ball(0,0,-.002,.014,.014,.005,0x5a3418,0,10)},
 courge:M=>{M.lathe(0,-.024,0,[[0,0],[.016,.005],[.020,.018],[.011,.034],[.010,.048],[0,.054]],0xe8b06a,0,10,{sz:.45,rz:.35})},
 citrouille:M=>{for(const [x,q] of [[-.013,.013],[.013,.013],[0,.014]])M.ball(x,-.002,x?0:-.003,q,.019,.009,x?0xe07020:0xf08a2e,0,9);M.box(.002,.021,0,.005,.012,.005,0x7a8a46,0,{rz:-.3})},
 mystere:M=>{for(const [x,y,w,h,z] of [[-.009,.019,.012,.005,.7],[.0,.024,.013,.005,0],[.010,.017,.005,.014,-.2],[.004,.006,.012,.005,.8],[0,-.004,.005,.011,0],[0,-.019,.006,.006,0]])M.box(x,y,0,w,h,.003,0xfff4d8,0,{rz:z})}}
const etiquette12=(M,x,y,z,ry,k,s=1)=>M.at(x,y,z,ry,()=>{M.box(0,.075,0,.022,.21,.016,0x8a5a34,3,{taper:0});M.box(0,.190,-.012,.112,.086,.012,0x7a4c2c,3);M.box(0,.190,-.0195,.098,.072,.004,0x37424c,0);if(enseigne12[k])M.at(0,.190,-.026,0,()=>enseigne12[k](M),{s:1.05})},{s,rx:-.10})
// ---- Dans la main ---------------------------------------------------------------------------------------------------------------------------
// L'origine est là où l'on tient. y vers le haut.
const cueilli12={
 carotte(M){const r=dice(3);for(const [x,z,q] of [[-.030,.004,.12],[.030,.0,-.10],[0,-.018,.02]])M.at(x,0,z,x*20,()=>{M.lathe(0,-.004,0,[[0,-.170],[.006,-.140],[.016,-.075],[.024,-.018],[.021,0],[.008,.008],[0,.009]],0xf07f24,0,10);for(const y of [-.030,-.062,-.100])M.lathe(0,y,0,[[.0215+.10*(y+.03),-.002],[.0225+.10*(y+.03),0],[.0215+.10*(y+.03),.002]],0xc9601a,0,10);for(let i=0;i<4;i++){const h=i*1.7+x*9;planter12.tige(M,[[0,.004,0],[.020*sin(h),.070,.020*cos(h)],[.055*sin(h),.125,.055*cos(h)]],.0045,0x9cbf5a,3,0);for(let u=1;u<4;u++)for(const s of [-1,1])planter12.losange(M,.018*u*sin(h),.030+.030*u,.018*u*cos(h),h+s*1.0,.038,.017,.5,i%2?0x5f9f42:0x78b551,1,0)}},{rz:q});M.lathe(0,.010,-.004,[[.036,-.006],[.042,0],[.036,.006]],0xd9b36a,9,12,{sz:.7})},
 fraise(M){for(const [x,y,z,q] of [[0,.004,0,1.10],[-.043,-.004,.010,.98],[.043,-.002,.008,1.02],[.016,-.006,-.040,.94],[-.024,-.008,-.036,.90],[.006,.034,-.004,1.02]])M.at(x,y+.014,z,x*40+z*30,()=>planter12.mure(M,q,1,{grains:16,n:12}),{rz:x*10,rx:z*8+.25})},
 lavande(M){const r=dice(8);for(let i=0;i<15;i++){const h=i*2.39996,s=sqrt((i+.5)/15),x=sin(h)*.052*s,z=cos(h)*.052*s;planter12.tige(M,[[-x*.55,-.12,-z*.55],[0,-.01,0],[x*1.5,.13+r(.03),z*1.5]],.0030,0x9db07c,3,0);M.at(x*1.55,.13+r(.03),z*1.55,h,()=>M.lathe(0,0,0,[[.002,-.004],[.012,.012],[.007,.026],[.011,.040],[.006,.054],[.008,.066],[0,.084]],i%3?0x8a62c8:0xa98ae0,0,6),{rx:.42*s})}M.lathe(0,-.012,0,[[.016,-.010],[.021,0],[.016,.010]],0xf0ead8,9,10);for(const s of [-1,1])M.ball(s*.022,-.012,-.016,.020,.010,.008,0xf0ead8,9,7,{rz:s*.4})},
 chou(M){M.at(0,0,0,.4,()=>{for(let i=0;i<9;i++){const h=i*2.39996,u=i/9;planter12.feuille(M,sin(h)*.018,-.085+.02*u,cos(h)*.018,h,.150*mix(1,.8,u),.165,{e:mix(.75,1.25,u),courbe:-.55,creux:.42,c:mixColor(0x6fa287,0xcfe3ae,u*.6),clair:1.26,sombre:.86,large:.6,sway:0})}M.ball(0,.006,0,.098,.092,.098,0xbcd6a0,0,14,{shade:.15});for(let i=0;i<4;i++){const h=i*1.7;planter12.feuille(M,sin(h)*.058,-.036,cos(h)*.058,h,.150,.155,{e:1.42,courbe:-.75,creux:.46,c:0xa9cb95,clair:1.22,sombre:.9,large:.6,sway:0})}M.lathe(0,-.115,0,[[.020,0],[.026,.030]],0xe6ecc8,0,9)})},
 tournesol(M){planter12.tige(M,[[0,-.26,.02],[0,-.06,.01],[0,.10,0],[0,.20,-.01]],.0125,0x7fae4a,7,0);for(const [y,h] of [[-.10,1.2],[.02,-1.4]])planter12.feuille(M,0,y,0,h,.13,.10,{e:.5,courbe:1.1,c:0x5f9a40,large:.36,sway:0});M.at(0,.225,-.02,0,()=>{const q=.078;M.lathe(0,-.016,0,[[.010,0],[q*.8,.006],[q*1.0,.020]],0x6f9c40,0,14);for(const [n,l,e,h9,c] of [[16,.98,.12,0,0xf0a81e],[16,.84,.36,.19,0xfcc62e]])for(let j=0;j<n;j++){const h=h9+j*tau/n;planter12.feuille(M,sin(h)*q*.86,.010,cos(h)*q*.86,h,q*l,q*.42,{e,courbe:.34,creux:.34,c,n:2,large:.45,clair:1.08,sombre:.8,sway:0})}M.lathe(0,.010,0,[[q*.98,0],[q*.95,.010],[q*.62,.020]],0x5a3418,0,18);M.lathe(0,.010,0,[[q*.62,.020],[0,.026]],0x38200f,0,16)},{rx:-PI/2+.22})},
 courge(M){M.at(0,-.01,0,0,()=>planter12.courge(M,0,-.056,.01,1.15,'poire',0),{rz:0})},
 citrouille(M){const R9=.155,n=9,A=.62,q=M.n;for(const f of [-1,1]){M.color(0xf6b04a);const o=M.n,nr=[cos(A)*f,0,sin(A)];M.vert(0,0,.05,...nr,0,0,0,0,0,.9);for(let i=0;i<=n;i++){const v=mix(.18,PI-.18,i/n),x=R9*pow12(sin(v)),y=R9*.78*cos(v);M.vert(sin(A*f)*x,y,.05-cos(A*f)*x,...nr,x,y,0,0,0,1.02)}for(let i=0;i<n;i++)f>0?M.tri(o,o+2+i,o+1+i):M.tri(o,o+1+i,o+2+i)}
  M.color(0xe8761e);const o=M.n,m=8;for(let j=0;j<=n;j++)for(let i=0;i<=m;i++){const v=mix(.18,PI-.18,j/n),h=mix(-A,A,i/m),k=1.05+.03*abs(sin(i*PI/4)),x=R9*pow12(sin(v))*k,y=R9*.80*cos(v);M.vert(sin(h)*x,y,.05-cos(h)*x,sin(h)*sin(v),cos(v),-cos(h)*sin(v),h*R9,v*R9,0,0,0,.82+.24*abs(sin(i*PI/4)))}for(let j=0;j<n;j++)for(let i=0;i<m;i++){const a=o+j*(m+1)+i,b=a+m+1;M.tri(a,a+1,b);M.tri(a+1,b+1,b)}
  for(let i=0;i<9;i++){const f=i%2?1:-1,v=mix(.7,2.4,i/8),x=R9*.52;M.ball(sin(A*f)*x+cos(A*f)*f*.004,R9*.42*cos(v),.05-cos(A*f)*x-sin(A*f)*f*.004,.006,.010,.006,0xfbeec0,0,6,{rz:i})}},
 mystere(M){planter12.tige(M,[[0,-.22,0],[.01,-.05,0],[0,.10,0]],.010,0x5fa08a,6,0);M.at(0,.11,0,0,()=>planter12.cloche(M,.8))}}
const pow12=v=>Math.pow(max(0,v),.62)
// L'arrosoir de Bertrande : un ventre de cuivre, une anse, un long bec et sa pomme percée. On le tient par l'anse, à l'origine ; le bec va vers -z.
const arrosoir12=M=>{const c=0xb95d26,d=0xb9803a;M.lathe(0,-.285,.02,[[0,0],[.088,0],[.094,.014],[.090,.120],[.074,.176],[.062,.184]],c,0,18);for(const y of [-.268,-.165,-.106])M.lathe(0,y,.02,[[.088-(y>-.12?.016:0),-.007],[.098-(y>-.12?.016:0),0],[.088-(y>-.12?.016:0),.007]],d,0,18);M.disc(0,-.112,.02,.060,0x2f6f86,0,14)
 M.strand([[0,-.245,-.062],[0,-.205,-.135],[0,-.130,-.215],[0,-.075,-.275]],u=>.021-.010*u,c,0,8);M.at(0,-.068,-.284,0,()=>{M.lathe(0,0,0,[[.012,-.004],[.034,.026],[.036,.034],[0,.040]],c,0,14);for(let i=0;i<9;i++){const h=i*2.4,q=.026*sqrt((i+.3)/9);M.ball(sin(h)*q,.0385,cos(h)*q,.0030,.0018,.0030,0x3a1f12,0,5)}},{rx:-.85})
 M.strand([[0,-.108,-.034],[0,-.040,-.036],[0,.002,-.006],[0,-.006,.050],[0,-.090,.092],[0,-.190,.112]],()=>.0095,d,0,7);for(const y of [-.03])M.ball(0,.0,.022,.0135,.0115,.030,0x7a4a2c,3,8)}
//@@ dons.js
'use strict'
// Les cadeaux du courrier. Ce que les habitants laissent au bas d'une lettre : on le garde chez soi, on le pose où l'on veut, et il ne sert à rien d'autre qu'à être regardé.
// Même repère que les autres objets de la maison : un accroché est centré, dos au mur en z=0, face vers -z ; un posé a son pied en y=0. À l'œil, la droite d'un accroché est vers -x.
// Ce fichier passe avant demeure.js : un cadeau posé doit être connu quand on relit la maison.
//   dons12[k]   {name, mot, make, size, kind…}      don12(k, nom, genre, [largeur, profondeur], mot, forme, réglages)
const dons12={}
const don12=(k,name,kind,size,mot,make,o={})=>{const f={name,price:0,gift:true,mot,make,size,shelf:kind==='mur'?'mur':'decor',kind,courrier:true,...o};dons12[k]=f;furnishings[k]=f}
{
 const m=g9.mat,B=g9.bois,E=g9.etoffe,F=g9.metal,encre=0x3a2417,creme=0xf6ead0
 // Un aplat vu de face (points dans l'ordre, en repère de l'œil : x vers la droite), un trait de plume, une feuille de papier.
 const plat=(M,P,c,z=-.02,l=m)=>{M.color(c);facette9(M,P.map(([x,y])=>[-x,y,z]),[0,0,-1],P,l)}
 const rond=(M,x,y,r,c,z=-.02,n=14,ry=r,l=m)=>plat(M,Array.from({length:n},(_,i)=>[x+r*sin(i*tau/n),y+ry*cos(i*tau/n)]),c,z,l)
 const trait=(M,P,r,c,z=-.022)=>M.strand(P.map(([x,y])=>[-x,y,z]),typeof r==='function'?r:()=>r,c,m,4,{flat:.5})
 const lignes=(M,x0,x1,y,pas,n,c=encre,z=-.021,al=dice(5))=>{for(let j=0;j<n;j++){let x=x0;const fin=j===n-1?mix(x0,x1,.55):x1-al(.0,.03);while(x<fin-.012){const w=min(fin-x,al(.018,.055));M.box(-(x+w/2),y-j*pas,z,w,pas*.20,.002,c,m,{skip:'b'});x+=w+.009}}}
 const cachet=(M,x,y,z,r,c)=>{M.lathe(-x,y,z,[[r*1.05,-r*.10],[r*1.08,r*.06],[r*.80,r*.22],[r*.74,r*.10],[0,r*.10]],c,g9.email,13,{rx:-PI/2});M.ball(-x,y,z-r*.14,r*.34,r*.34,r*.12,mixColor(c,0xffffff,.12),g9.email,7)}
 const feuille=(M,w,h,c=0xf6e8c8,z=-.018)=>{M.box(0,0,z+.004,w,h,.006,mixColor(c,0x8a6a40,.25),m,{skip:'b'});plat(M,[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],c,z)}
 const clou=(M,x,y,z=-.024)=>M.ball(-x,y,z,.010,.010,.007,0xb8bcc8,F,7)
 // Une petite enveloppe, vue de face, son cachet au milieu.
 const enveloppe=(M,x,y,z,w,h,c,cire,rz=0)=>M.at(-x,y,z,0,()=>{M.box(0,0,0,w,h,.007,c,m,{soft:.2});trait(M,[[-w*.47,h*.46],[0,-h*.02],[w*.47,h*.46]],.0022,mixColor(c,0x6a4a2a,.45),-.005);cachet(M,0,-h*.02,-.005,h*.13,cire)},{rz})

 // ---- Pernelle : un porte-lettres à cinq fentes, qui penche. Il se remplit de tes lettres, une à une. ----
 don12('porte_lettres','Le porte-lettres de Pernelle','mur',[.70,.14],'Cinq fentes. Elle en voulait six. C’est la règle qui a décidé.',M=>M.at(0,0,0,0,()=>{
  const b=0xb57a45,s=0x8a5632;M.box(0,.02,-.012,.62,.60,.020,b,g9.planche);for(const f of [-1,1])M.box(f*.315,.02,-.030,.030,.64,.052,s,B);M.box(0,.345,-.026,.70,.036,.060,s,B,{rz:-.02});M.box(0,-.305,-.026,.66,.030,.060,s,B)
  M.box(0,.405,-.014,.30,.090,.016,s,B,{soft:.4});for(const f of [-1,1])M.ball(f*.10,.405,-.024,.012,.012,.008,or29,F,7);trait(M,[[-.045,.385],[-.045,.425],[.045,.425],[.045,.385],[-.045,.385]],.0035,creme,-.024);trait(M,[[-.045,.425],[0,.400],[.045,.425]],.0035,creme,-.024)
  const L=typeof courrier12==='object'?courrier12.rangees():[];let n=0
  for(let j=0;j<5;j++){const y=.235-j*.112;for(let i=0;i<4;i++){const q=L[n++];if(!q)continue;enveloppe(M,-.205+i*.136+.010*sin(n*2.3),y+.036+.010*sin(n*1.7),-.034-.004*(i%2),.128,.094,q.papier,q.cire,.07*sin(n*3.1))}
   M.box(0,y-.012,-.055,.585,.050,.012,j%2?b:mixColor(b,0xffffff,.10),B,{rz:.010*(j%2?1:-1)})}
 },{rz:.032}))

 // ---- Anselme : le perchoir de Gustave. Quand il n'a rien à porter, il y dort. ----
 don12('perchoir','Le perchoir de Gustave','',[.62,.50],'Gustave dort où il veut. Mais il aime qu’on l’invite.',M=>{
  M.lathe(0,0,0,[[.205,0],[.215,.018],[.190,.034],[.075,.050],[.040,.085],[.030,.13]],0x6a4027,B,20);M.lathe(0,.10,0,[[.020,0],[.016,.30],[.024,.33],[.016,.36],[.014,.80],[.026,.83],[.018,.86]],0xd99a3a,F,12)
  M.cyl(0,.985,0,.017,.017,.52,0x8a5632,B,9,{rz:PI/2});for(const s of [-1,1])M.lathe(s*.26,.985,0,[[.017,-.02],[.026,-.006],[.026,.010],[0,.026]],0xd99a3a,F,9,{rz:-s*PI/2});M.lathe(-.20,.955,0,[[0,-.030],[.040,-.022],[.052,.010],[.047,.010],[.036,-.012],[0,-.018]],0xd99a3a,F,12);for(let i=0;i<7;i++)M.ball(-.20+.022*sin(i*2.4),.945+.004*(i%2),.022*cos(i*2.4),.008,.006,.007,0xd9a45a,m,4)
  // Gustave, en boule, la tête dans l'épaule.
  M.at(.05,1.002,0,0,()=>{const g=0x8e9ab2,c=0xb9c2d4,n=0x3b4252;M.ball(0,.092,.008,.086,.090,.108,g,g9.velours,14);M.ball(0,.062,-.028,.074,.066,.074,c,g9.velours,11);M.ball(.018,.176,-.030,.048,.046,.050,0x5a7a86,g9.velours,11);M.ball(.030,.162,-.066,.012,.010,.016,0xf2efe8,m,6);M.lathe(.034,.158,-.078,[[.0075,0],[0,.024]],0x2a2430,g9.corne,6,{rx:-1.25,rz:-.2});for(const s of [-1,1]){M.ball(s*.062,.088,.030,.034,.066,.094,c,g9.velours,10,{rx:-.20,rz:s*.12});for(const k of [0,1])M.box(s*(.090-.004*k),.080-.026*k,.052,.010,.012,.070,n,g9.velours,{rx:-.28,soft:.5});M.box(s*.026,.004,-.012,.014,.012,.040,0x9a3a2a,g9.corne,{soft:.4})}
   for(let i=-2;i<=2;i++)M.box(i*.014,.046,.128,.018,.006,.090,i%2?n:g,g9.velours,{rx:.34,ry:-i*.10});M.strand([[-.012,.180,-.074],[.004,.176,-.081],[.018,.180,-.078]],()=>.0022,n,m,4)})
  // Sa casquette, pendue au bout.
  M.at(.262,.958,0,0,()=>{M.lathe(0,-.030,0,[[.034,0],[.040,.010],[.036,.026],[0,.032]],0x24407e,E,13);M.box(0,-.028,-.036,.052,.005,.030,0x1a1c26,g9.cuir,{soft:.4,rx:.2});M.ball(0,-.012,-.037,.008,.008,.005,or29,F,6)},{rz:-.5})})

 // ---- Eudes : un coussin qui a fait toutes les nuits de garde ----
 don12('coussin_ronde','Le coussin de ronde','petit',[.60,.52],'Il a fait toutes les rondes. Assis.',M=>{
  const c=0x2f4f9a,n=30,h9=12,f=M.n;M.color(c);const bord=a=>1-.15*(sin(a*2)**2),P=(a,k)=>{const q=max(0,cos(k))**.6,s=bord(a),x=.272*s*q*sin(a),z=.238*s*q*cos(a),creux=.022*sin(max(0,k))**2*Math.exp(-((x/.13)**2+(z/.11)**2));return [x,.070+.064*sin(k)-creux+.0035*sin(a*8)*q*q,z]}
  for(let j=0;j<=h9;j++)for(let i=0;i<=n;i++){const a=i*tau/n,k=mix(-PI/2+.02,PI/2-.02,j/h9),p=P(a,k),e=.02,u=P(a+e,k).map((v,i)=>v-P(a-e,k)[i]),w=P(a,min(1.55,k+e)).map((v,i)=>v-P(a,max(-1.55,k-e))[i]);let N=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];if(j<2||j>h9-2)N=[p[0]*.3,j?1:-1,p[2]*.3];else if(N[0]*p[0]+N[2]*p[2]+N[1]*sin(k)<0)N=N.map(v=>-v);M.vert(...p,...N,p[0],p[2],g9.velours)}
  for(let j=0;j<h9;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,b=a+n+1;M.tri(a,a+1,b);M.tri(a+1,b+1,b)}
  M.strand(courbe29(Array.from({length:33},(_,i)=>{const a=i*tau/32,s=bord(a);return [.276*s*sin(a),.070,.242*s*cos(a)]}),1),()=>.0075,or29,E,5);for(const [x,z] of [[1,1],[-1,1],[1,-1],[-1,-1]])gland9(M,x*.172,.068,z*.152,or29,.72)
  // Brodés dessus, une lune et trois z ; et des miettes.
  M.strand(courbe29([[-.07,.136,-.045],[-.108,.133,-.018],[-.100,.133,.028],[-.062,.134,.046],[-.082,.134,.014],[-.080,.134,-.018],[-.07,.136,-.045]],2),()=>.0045,0xf6e2a0,E,4);for(const [x,z,s] of [[.030,.048,.8],[.074,.014,1],[.116,-.030,1.2]])M.strand([[x+.014*s,.130,z+.014*s],[x-.014*s,.130,z+.014*s],[x+.014*s,.129,z-.014*s],[x-.014*s,.128,z-.014*s]],()=>.0034,0xf6e2a0,E,4)
  for(let i=0;i<9;i++)M.ball(.11*sin(i*2.4)*(.5+i*.07),.126-.0008*i*i*.3,.10*cos(i*2.4)*(.5+i*.07),.008,.006,.007,0xc98a3c,m,4)})

 // ---- Hermine : article unique ----
 don12('certificat','Le certificat de politesse','mur',[.78,.10],'Article unique : dit bonjour. À accrocher droit.',M=>{
  moulure9(M,.27,.20,'noir');feuille(M,.54,.40,0xf8f0dc);for(const y of [.150,-.158])trait(M,[[-.235,y],[.235,y]],.0022,0x24407e);M.box(0,.122,-.021,.30,.024,.002,0x24407e,m,{skip:'b'});for(const s of [-1,1])plat(M,[[s*.17,.122],[s*.19,.134],[s*.21,.122],[s*.19,.110]],0xb52a2a,-.021)
  lignes(M,-.205,.205,.076,.030,4);trait(M,[[-.20,-.092],[-.172,-.112],[-.128,-.052]],.0065,0x2f7a3e);lignes(M,-.09,.10,-.082,.030,1,0x24407e);trait(M,[[-.09,-.118],[-.055,-.104],[-.030,-.124],[.005,-.102],[.045,-.120],[.09,-.110]],.0024,encre)
  for(const [x,r] of [[.150,.16],[.186,-.10]])M.box(-x,-.142,-.024,.022,.085,.003,0xb52a2a,E,{rz:r});cachet(M,.168,-.098,-.026,.036,0x24407e);M.box(0,-.262,-.052,.16,.030,.008,or29,F,{soft:.2})})

 // ---- Orage : sa réponse à Martin, un sabot, et un coin en moins ----
 don12('reponse_orage','La réponse d’Orage','mur',[.68,.10],'C’est long, pour lui.',M=>{
  moulure9(M,.24,.23,'rustique');M.box(0,0,-.010,.48,.46,.010,0x6a4027,g9.planche,{skip:'b'});const P=[[-.20,-.19],[.19,-.20],[.20,.09],[.172,.098],[.166,.128],[.132,.130],[.126,.162],[.092,.168],[.088,.196],[-.19,.20]];M.color(0xf2e2bc);plat(M,P,0xf4e6c4,-.019)
  M.strand(courbe29([[.075,-.105,-.022],[.118,-.030,-.022],[.095,.060,-.022],[0,.100,-.022],[-.095,.060,-.022],[-.118,-.030,-.022],[-.075,-.105,-.022]],3),u=>.027-.006*abs(u-.5)*2,0x5a3a22,m,6,{flat:.22});for(const s of [-1,1])for(const [x,y] of [[.108,-.040],[.104,.020],[.062,.078]])rond(M,s*x,y,.0065,0x2a1810,-.0292,7);plat(M,[[0,.030],[.034,-.082],[0,-.060],[-.034,-.082]],0x7a5432,-.022)
  for(let i=0;i<7;i++)rond(M,-.15+.05*i+.012*sin(i*5),-.155+.020*cos(i*3),.004+.004*(i%3),0x6a4526,-.021,6)
  for(const [x,y,s] of [[-.150,.142,1],[-.108,.166,.7]]){trait(M,[[x,y-.045*s],[x+.004,y]],.0022,0x4f7a34);for(const a of [-1.1,0,1.1])rond(M,x+.014*s*sin(a),y+.014*s*cos(a),.0125*s,0x6a9c42,-.0225,8)}})

 // ---- Lison : la couverture du Chapitre mille, crayons de couleur, deux fois toi parce qu'elle a raté la première ----
 don12('chapitre_mille','La couverture du Chapitre mille','mur',[.74,.06],'Tu es à gauche. À droite aussi.',M=>M.at(0,0,0,0,()=>{
  feuille(M,.70,.52,0xfcf6e4,-.012);for(const [x,y] of [[-.33,.24],[.33,.24],[-.33,-.24],[.33,-.24]])clou(M,x,y,-.016);const z=-.0145
  for(let i=0;i<13;i++)trait(M,[[-.33+i*.053,-.185+.010*sin(i*2)],[-.30+i*.053,-.225]],.0035,i%2?0x5da23a:0x7fbf4e,z);rond(M,.285,.205,.045,0xffc93a,z,12);for(let i=0;i<8;i++){const a=i*tau/8;trait(M,[[.285+.056*sin(a),.205+.056*cos(a)],[.285+.082*sin(a),.205+.082*cos(a)]],.0032,0xf2a02c,z)}
  // Le dragon, très long ; sa flamme ; Moustique endormi sur son dos.
  plat(M,[[-.10,-.14],[.10,-.14],[.155,-.05],[.13,.04],[.03,.085],[-.08,.05],[-.135,-.03]],0x4fae5a,z);plat(M,[[.12,.0],[.20,.055],[.215,.12],[.165,.135],[.125,.08],[.09,.05]],0x4fae5a,z-.0006);plat(M,[[-.115,-.04],[-.20,-.10],[-.265,-.075],[-.19,-.055],[-.12,.01]],0x4fae5a,z-.0004);for(let i=0;i<5;i++)plat(M,[[-.075+i*.038,.058+.008*sin(i)],[-.040+i*.038,.062+.008*sin(i)],[-.058+i*.038,.098]],0xe85a3a,z-.0008);for(const x of [-.055,.055])plat(M,[[x-.018,-.135],[x+.018,-.135],[x+.016,-.185],[x-.016,-.185]],0x3f9a4a,z-.0003)
  rond(M,.180,.104,.011,0xffffff,z-.0016,9);rond(M,.183,.102,.005,0x1a1a22,z-.0024,7);plat(M,[[.205,.075],[.30,.10],[.27,.060],[.315,.045],[.26,.030],[.285,.005],[.205,.050]],0xff8a2a,z-.0012);plat(M,[[.21,.070],[.265,.072],[.215,.052]],0xffd23a,z-.0020)
  rond(M,-.020,.110,.040,0xf2a23c,z-.0016,12,.022);rond(M,.022,.124,.019,0xf2a23c,z-.0022,10);for(const s of [-1,1])plat(M,[[.022+s*.004,.136],[.022+s*.018,.134],[.022+s*.015,.153]],0xf2a23c,z-.0024);trait(M,[[-.058,.108],[-.082,.118],[-.076,.138]],.0055,0xf2a23c,z-.002);trait(M,[[.012,.124],[.018,.121],[.024,.124]],.0015,0x3a2417,z-.0044)
  for(const [x,c,s] of [[-.255,0x2f6fd0,1],[.262,0x2f6fd0,.86]])M.at(-x,-.125,0,0,()=>{rond(M,0,.10,.028,0xb8c2d2,z,11);M.box(0,.100,z-.002,.040,.008,.002,0x1a1a22,m);plat(M,[[-.032,.070],[.032,.070],[.040,-.02],[-.040,-.02]],c,z);for(const q of [-1,1])trait(M,[[q*.014,-.02],[q*.018,-.070]],.0055,0x3a4050,z);trait(M,[[.03,.045],[.075,.085]],.005,c,z-.0004);trait(M,[[.070,.070],[.110,.165]],.0050,0x9aa6ba,z-.001);trait(M,[[.058,.098],[.096,.082]],.004,0xe0a03c,z-.0016);plat(M,[[0,.125],[-.03,.165],[.02,.170],[.012,.128]],0xe8483f,z)},{s})
  for(const [x,y] of [[-.25,.17],[-.16,.20],[-.05,.19]])for(let i=0;i<3;i++)rond(M,x+.018*i,y+.006*(i%2),.017,0xbfd8f2,z-.0002*i,9)
 },{rz:-.03}))

 // ---- Aldric et Odile : le nœud « rouge » ----
 don12('noeud_rouge','Le nœud « rouge »','mur',[.52,.12],'Il est rouge depuis vingt et un ans.',M=>{
  const c=0x2f8a4a,d=0x236c3a;
  // Deux coques de ruban : l'envers, plus sombre, se voit au fond de la boucle.
  for(const s of [-1,1]){M.strand(courbe29([[s*.010,.004,-.050],[s*.070,.062,-.056],[s*.150,.078,-.060],[s*.205,.040,-.060],[s*.196,-.018,-.056],[s*.130,-.040,-.052],[s*.062,-.022,-.048],[s*.010,-.004,-.046]],4),u=>.030*(.55+.75*sin(PI*u)),c,g9.velours,8,{flat:.42});M.ball(s*.122,.018,-.040,.060,.026,.012,mixColor(d,0,.30),g9.velours,10,{rz:s*.18})
   const L=[[s*.014,-.03,-.042],[s*.044,-.11,-.036],[s*.060,-.20,-.033],[s*.098,-.29,-.030]];M.strand(courbe29(L,4),u=>.022+.018*u,c,g9.velours,6,{flat:.22});const [x,y]=L[3];for(const q of [-1,1]){const P=[[x+q*.002,y+.016,-.036],[x+q*.044,y+.012,-.036],[x+q*.044,y-.050,-.036],[x+q*.002,y-.014,-.036]];M.color(c);facette9(M,P,[0,0,-1],P.map(p=>[p[0],p[1]]),g9.velours);facette9(M,P.map(([a,b,e])=>[a,b,e+.004]),[0,0,1],P.map(p=>[p[0],p[1]]),g9.velours,.6)}}
  M.ball(0,0,-.060,.036,.044,.030,d,g9.velours,12);for(const q of [-1,1])M.strand([[q*.012,.034,-.080],[q*.006,0,-.091],[q*.012,-.034,-.080]],()=>.0035,mixColor(d,0,.35),g9.velours,4);M.ball(0,.105,-.012,.014,.014,.012,or29,F,8);M.strand([[0,.105,-.016],[0,.040,-.050]],()=>.003,0xd9bf8e,E,4)
  // L'étiquette d'Aldric. Elle dit la couleur.
  M.at(.118,-.112,-.070,0,()=>{M.box(0,0,0,.112,.060,.004,0xfaf2dc,m,{soft:.2});M.ball(.044,0,-.003,.004,.004,.003,0x8a6a3a,m,5);trait(M,[[-.030,.006],[-.014,.010],[-.002,-.010],[.012,.008],[.026,-.006],[.038,.005]],.0026,0xb52a2a,-.003)},{rz:.22});M.strand([[.076,-.100,-.070],[.040,-.052,-.078],[.012,-.010,-.092]],()=>.0022,0xd9bf8e,E,4)})

 // ---- Basile : la Générale, de profil ----
 don12('oeuf_generale','La Générale, de profil','petit',[.30,.30],'Un œuf dur, peint. Elle a posé. Enfin, elle est passée.',M=>{
  const al=dice(77);for(let i=0;i<46;i++){const a=i*2.4,r=al(.075,.125),y=.012+al(0,.045);M.strand([[r*sin(a),y,r*cos(a)],[r*1.04*sin(a+.5),y+al(-.008,.016),r*1.04*cos(a+.5)],[r*sin(a+1.0),y+al(-.006,.010),r*cos(a+1.0)]],()=>.0035,pick([0xd9b76a,0xc9a04e,0xe6cc86],i),m,3)}
  M.lathe(0,.030,0,[[0,-.012],[.046,-.004],[.074,.030],[.083,.072],[.076,.118],[.054,.158],[.026,.180],[0,.186]],0xfaf3e2,g9.email,22);for(const y of [.052,.158])M.lathe(0,.030+y-.030,0,[[y>.1?.066:.066,-.006],[y>.1?.0675:.0705,0],[y>.1?.063:.0725,.006]],0x3f7fae,g9.email,22)
  // Son profil : le corps, la queue, le cou très droit, la crête, l'œil sévère.
  const surf=(x,y)=>{const q=y-.030,r=q<.072?mix(.074,.083,clamp((q-.03)/.042)):mix(.083,.054,clamp((q-.072)/.086)**1.4);return -sqrt(max(.0004,r*r-x*x))-.0015},pose=(P,c,dz=0)=>{M.color(c);const n=P.length,cx=P.reduce((s,p)=>s+p[0],0)/n,cy=P.reduce((s,p)=>s+p[1],0)/n,f=M.n;M.vert(-cx,cy,surf(cx,cy)-dz-.002,-cx*9,0,-1,cx,cy,m);for(const [x,y] of P)M.vert(-x,y,surf(x,y)-dz,-x*9,0,-1,x,y,m);let S=0;P.forEach(([x,y],i)=>{const [u,v]=P[(i+1)%n];S+=(-x)*v-(-u)*y});for(let i=0;i<n;i++){const a=f+1+i,b=f+1+(i+1)%n;S<0?M.tri(f,a,b):M.tri(f,b,a)}}
  pose([[-.034,.098],[-.044,.116],[-.034,.122],[-.020,.108],[.006,.104],[.014,.126],[.026,.130],[.032,.118],[.028,.096],[.020,.080],[.0,.072],[-.022,.078]],0xb5482a);pose([[-.022,.100],[-.004,.102],[.010,.092],[-.006,.084]],0x8a3018,.0012);pose([[.012,.129],[.014,.140],[.019,.132],[.023,.141],[.027,.131],[.021,.126]],0xd8302a,.0008);pose([[.031,.121],[.043,.116],[.031,.113]],0xf0b03c,.0008);pose([[.030,.112],[.034,.104],[.027,.106]],0xd8302a,.0012);M.ball(-.0245,.1215,surf(.0245,.1215)-.0025,.0024,.0024,.0016,0x1a1210,m,5);for(const x of [-.004,.008])M.strand([[-x,.073,surf(x,.073)-.001],[-x-.002,.060,surf(x,.060)-.001]],()=>.0014,0xe0a03c,m,3)})

 // ---- Dame Brune : un presse-factures ----
 don12('presse_papier','Le presse-factures','petit',[.40,.32],'Trop petit pour une tête. Juste assez lourd pour des dettes.',M=>{
  for(let i=0;i<7;i++)M.at(.006*sin(i*2),.004+i*.0052,.006*cos(i*3),.05*sin(i*2.7),()=>M.box(0,0,0,.30,.0046,.215,i%2?0xf6ecd2:0xeadcb8,m));M.at(.004,.0425,0,.06,()=>{for(let j=0;j<5;j++)for(const [x,w] of [[-.065,.11],[.085,.032]])M.box(-x,0,.070-j*.026,w*(1-.1*(j%3)),.0012,.0045,encre,m);M.box(.0,.0004,-.068,.22,.0012,.003,0x9c1712,m)})
  M.at(-.035,.043,.004,.42,()=>{const a=0x9fb0c8,s=0x6b7a92;M.lathe(0,0,0,[[.052,0],[.056,.010],[.049,.018],[.052,.050],[.054,.080],[.045,.112],[.024,.132],[0,.137]],a,F,20);M.lathe(0,.0,0,[[.057,-.001],[.060,.006],[.057,.013]],or29,F,20);M.box(0,.074,-.052,.076,.0085,.010,0x120c0e,m,{soft:.3});M.box(0,.050,-.056,.010,.046,.006,s,F,{soft:.4});for(const q of [-1,1])for(let i=0;i<3;i++)M.ball(q*(.018+.008*i),.040-.004*i,-.0505+.0035*i,.0024,.0024,.0015,0x120c0e,m,5);M.strand(courbe29([[0,.040,.054],[0,.105,.052],[0,.140,.010],[0,.118,-.040]],3),()=>.0052,or29,F,6)
   M.strand(courbe29([[0,.138,.012],[0,.175,.030],[0,.182,.068],[0,.150,.102]],4),u=>.021*(1-.55*u)*(.55+.45*sin(PI*min(1,u+.25))),0x8a1f2c,g9.velours,9,{flat:.7})})})

 // ---- Goulven : ses vieux flotteurs, pour la fenêtre ----
 don12('flotteurs','Les flotteurs de Goulven','mur',[1.10,.16],'« Fenêtre. » Il veut dire : ça fera joli à ta fenêtre.',M=>{
  const y=u=>.13-.30*sin(PI*u)**1.15,n=7,X=u=>-.50+1.0*u;for(const s of [0,1]){M.ball(X(s),.135,-.016,.017,.017,.014,teintes19.fer,F,8);M.strand([[X(s),.135,-.028],[X(s)+(s?.030:-.030),.060,-.030],[X(s)+(s?.022:-.022),-.060,-.028]],u=>.006*(1-.4*u),0xc9a56b,E,5)}
  M.strand(Array.from({length:17},(_,i)=>{const u=i/16;return [X(u),y(u),-.030-.018*sin(PI*u)]}),()=>.0062,0xc9a56b,E,5)
  const C=[0x3f8fa0,0xe8dcc0,0xc8452e,0x2f6f8a,0xe0a03c,0x5fae9a,0xd8623a];for(let i=0;i<n;i++){const u=(i+.7)/(n+.4),r=[.058,.044,.052,.066,.046,.056,.043][i],x=X(u),yy=y(u)-r-.016,z=-.034-r*.55;if(i%2){M.lathe(x,yy,z,[[r*.35,-r*.95],[r*.86,-r*.6],[r,0],[r*.86,r*.6],[r*.35,r*.95]],C[i],B,12);M.lathe(x,yy,z,[[r*.98,-r*.16],[r*1.05,0],[r*.98,r*.16]],creme,B,12)}
   else{M.ball(x,yy,z,r,r,r,C[i],g9.email,15);for(let k=0;k<3;k++)M.strand(Array.from({length:13},(_,j)=>{const a=j*tau/12,h=k*PI/3;return [x+r*1.03*sin(a)*cos(h),yy+r*1.03*cos(a),z+r*1.03*sin(a)*sin(h)]}),()=>.0028,0xb8935a,E,4)}
   M.ball(x,yy+r*.98,z*.9,.009,.011,.009,0xb8935a,E,6)}
  // Au milieu, un petit poisson de bois, taillé un quart d'heure où il n'a rien dit.
  M.at(.002,-.300,-.060,0,()=>{const P=[[-.085,.0],[-.050,.030],[.010,.032],[.052,.010],[.090,.034],[.082,.0],[.090,-.034],[.052,-.010],[.010,-.032],[-.050,-.030]];for(const s of [-1,1]){M.color(0xb98a54);facette9(M,P.map(([x,y])=>[x,y,s*.010]),[0,0,s],P,B)}for(let i=0;i<P.length;i++){const [a,b]=P[i],[c,d]=P[(i+1)%P.length];M.color(0x9a6a3c);facette9(M,[[a,b,-.010],[c,d,-.010],[c,d,.010],[a,b,.010]],[(a+c)/2*.4,(b+d)/2,0],[[0,0],[.05,0],[.05,.02],[0,.02]],B)}M.ball(-.055,.008,-.011,.005,.005,.003,0x1a1210,m,6)});M.strand([[.0,-.205,-.050],[.0,-.268,-.060]],()=>.0024,0xc9a56b,E,4)},{y:1.95})

 // ---- Ysée : le ciel, avec toi dedans ----
 don12('carte_ciel','La carte du ciel d’Ysée','mur',[.92,.10],'Le point doré, c’est toi. À côté, c’est de la soupe.',M=>{
  moulure9(M,.38,.27,'fin');plat(M,[[-.38,-.27],[.38,-.27],[.38,.27],[-.38,.27]],0x1b2a5e,-.012);for(const r of [.235,.165,.09])M.strand(Array.from({length:37},(_,i)=>[r*1.32*sin(i*tau/36),r*cos(i*tau/36),-.0140]),()=>.0014,0x6a86c8,m,3);trait(M,[[-.33,0],[.33,0]],.0011,0x4a66a8,-.0136);trait(M,[[0,-.25],[0,.25]],.0011,0x4a66a8,-.0136)
  const etoile=(x,y,r,c,z=-.0155)=>plat(M,Array.from({length:10},(_,i)=>{const a=i*PI/5,q=i%2?r*.42:r;return [x+q*sin(a),y+q*cos(a)]}),c,z,F),G=[[[-.28,.17],[-.21,.20],[-.15,.155],[-.17,.09],[-.24,.08]],[[.08,.20],[.15,.165],[.22,.19],[.29,.145]],[[-.30,-.10],[-.23,-.14],[-.16,-.11],[-.12,-.18],[-.05,-.16]],[[.27,-.06],[.21,-.11],[.24,-.18],[.15,-.20]]]
  for(const g of G){trait(M,g,.0014,0xcfe0ff,-.0146);for(const [x,y] of g)etoile(x,y,.0115,0xe6efff)}const al=dice(41);for(let i=0;i<70;i++){const x=al(-.36,.36),y=al(-.25,.25);rond(M,x,y,al(.0016,.0040),pick([0xffffff,0xcfe0ff,0xfff0c0],i),-.0142,5)}
  etoile(.055,.035,.030,0xffcf5a,-.0165);for(let i=0;i<8;i++){const a=i*tau/8;trait(M,[[.055+.037*sin(a),.035+.037*cos(a)],[.055+.050*sin(a),.035+.050*cos(a)]],.0014,0xffcf5a,-.0160)}M.strand(courbe29([[-.095,.030,-.0150],[-.130,.050,-.0150],[-.175,.046,-.0150]],3),()=>.0014,0xffe6a0,m,3);lignes(M,.175,.255,.050,.014,1,0xffe6a0,-.0148)
  // La soupe : un rond, et deux gouttes.
  rond(M,.125,-.045,.030,0x8a5a3a,-.0138,15,.026);rond(M,.123,-.043,.024,0x3a3a5a,-.0144,15,.020);rond(M,.170,-.072,.007,0x8a5a3a,-.0140,8);rond(M,.184,-.052,.0045,0x8a5a3a,-.0140,7)
  cordon19(M,.40,.27,.17,0x3a5aa8)})

 // ---- Perrine : le petit chat en sucre, tout en haut de rien ----
 don12('chat_sucre','Le chat en sucre','petit',[.30,.30],'Quarante brioches pour un bonjour. Il en reste lui.',M=>{
  M.lathe(0,0,0,[[.075,0],[.078,.008],[.030,.022],[.022,.060],[.034,.076],[.126,.086],[.132,.094],[.126,.100],[0,.100]],0xf0f4f8,g9.email,24);M.lathe(0,.100,0,[[.096,0],[.100,.030],[.092,.044],[0,.050]],0xd9964a,m,20);for(let i=0;i<14;i++){const a=i*tau/14;M.ball(.095*sin(a),.112,.095*cos(a),.014,.012,.014,0xfff2ee,m,7);if(i%2)M.ball(.084*sin(a),.148,.084*cos(a),.011,.012,.011,0xffd6de,m,7)}for(let i=0;i<9;i++)M.ball(.058*sin(i*2.4),.150,.058*cos(i*2.4),.005,.005,.005,[0xf0a0b8,0x9fd0e8,0xffe08a][i%3],g9.email,5)
  M.at(0,.148,0,.25,()=>{const s=0xfdfaf6;M.ball(0,.044,.012,.040,.048,.046,s,g9.email,13);M.ball(0,.030,-.018,.030,.030,.026,s,g9.email,10);M.ball(0,.105,-.012,.033,.030,.030,s,g9.email,13);for(const q of [-1,1]){M.lathe(q*.018,.126,-.010,[[.013,0],[.008,.012],[0,.026]],s,g9.email,6,{rz:-q*.20});M.lathe(q*.018,.128,-.015,[[.007,0],[0,.016]],0xf6b0c0,m,5,{rz:-q*.20});M.ball(q*.013,.108,-.0395,.0042,.0058,.0030,0x2a3f6a,g9.email,6);M.ball(q*.014,.006,-.034,.012,.010,.016,s,g9.email,7);for(const k of [-1,1])M.strand([[q*.010,.098+.002*k,-.041],[q*.034,.100+.006*k,-.044]],()=>.0009,0xd8c8c0,m,3)}
   M.ball(0,.1005,-.0425,.0040,.0030,.0030,0xf08aa0,g9.email,5);M.strand([[-.007,.0945,-.0405],[0,.0965,-.0418],[.007,.0945,-.0405]],()=>.0010,0x9a5a5a,m,3);M.strand(courbe29([[.030,.016,.036],[.056,.018,.034],[.062,.046,.028],[.050,.066,.030]],3),u=>.0095*(1-.25*u),s,g9.email,7);for(const q of [-1,1])M.ball(q*.016,.076,-.036,.014,.009,.006,0x5aa0d8,g9.email,7,{rz:q*.35});M.ball(0,.076,-.040,.006,.006,.005,0x3f7fc0,g9.email,6)})})

 // ---- Nine : un coquillage qui ne répète rien ----
 don12('coquillage','Le coquillage qui ne répète rien','petit',[.34,.28],'Tu lui dis quelque chose. Il répond toujours « chhh ».',M=>{
  M.ball(0,.026,0,.145,.030,.110,0x7a2a4a,g9.velours,15);M.strand(Array.from({length:25},(_,i)=>[.143*sin(i*tau/24),.026,.109*cos(i*tau/24)]),()=>.0055,or29,E,5)
  // Un tour, puis deux, puis trois : la spirale grossit et s'ouvre vers toi, rose au fond.
  const n=66,tours=2.6,cx=.012,cy=.118,R=u=>.006+.060*u**1.25,G=u=>.0055+.0385*u**1.3,P=u=>{const a=-.75-u*tours*tau;return [cx+R(u)*sin(a)*1.05,cy+R(u)*cos(a),-.016*(1-u)-.004]};M.strand(Array.from({length:n+1},(_,i)=>P(i/n)),G,0xf4e2c8,g9.email,13)
  for(let i=0;i<17;i++){const u=.22+.76*i/16,p=P(u),q=P(min(1,u+.01)),r=G(u)*1.012,dx=q[0]-p[0],dy=q[1]-p[1],l=hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;M.strand(Array.from({length:9},(_,j)=>{const a=-PI*.62+PI*1.24*j/8;return [p[0]+nx*r*sin(a),p[1]+ny*r*sin(a),p[2]-r*cos(a)]}),()=>.0016+.0012*u,i%2?0xc98a52:0xa8623a,g9.email,4)}
  const e=P(1),b=P(.985),ux=e[0]-b[0],uy=e[1]-b[1],l=hypot(ux,uy),a=atan2(ux/l,uy/l);M.at(e[0],e[1],e[2],0,()=>{M.lathe(0,0,0,[[.0385,-.010],[.0450,.004],[.0525,.016],[.0500,.022],[.0400,.012],[.0290,-.004],[0,-.012]],0xf6b8a8,g9.email,18)},{rz:-a})
  for(const [x,z,s] of [[-.092,-.052,1],[.100,-.046,.8],[.074,.064,.7]])M.ball(x,.050,z,.011*s,.009*s,.011*s,[0xf0f4f8,0xf6d0dc,0xf0f4f8][s>.9?0:s>.75?1:2],g9.email,8)})

 // ==== Les cadeaux du jardin (lettres-jardin.js) ================================================================================
 // ---- Colas : le panier de son père. Il montre ce que tu as vraiment cueilli (potager.js, recolte12). ----
 don12('panier_recolte','Le panier du père de Colas','petit',[.54,.46],'Il montre ce que tu as cueilli. Vide, on dit qu’il est grand.',M=>{
  const o=[0xb98a4c,0xa07040,0xc79a5c],n=16,R9=(h,j)=>[(.158+.0095*j)*1.18*sin(h),.018+.0245*j,(.158+.0095*j)*cos(h)];M.lathe(0,0,0,[[0,.012],[.150,.012],[.158,0],[.164,.012],[.206,.150]],0x7a5230,3,22,{sx:1.16});M.lathe(0,0,0,[[.196,.150],[.152,.020],[0,.020]],0x6a4628,3,22,{sx:1.16})
  for(let i=0;i<n;i++){const h=i*tau/n,a9=R9(h,0),b9=R9(h,5.6);M.strand([a9,b9],()=>.0062,o[1],3,4)}for(let j=0;j<6;j++)M.strand(Array.from({length:n*2+1},(_,i)=>{const h=i*PI/n,p=R9(h,j),k=i%2?1:1+(i/2+j&1?.040:-.030);return [p[0]*k,p[1],p[2]*k]}),()=>.0118,o[j%3],3,4)
  for(const f of [0,1])M.strand(Array.from({length:29},(_,i)=>{const h=i*tau/28,p=R9(h,5.9);return [p[0]*(1.0+.022*sin(h*14+f*PI)),p[1]+.004+.009*cos(h*14+f*PI),p[2]*(1.0+.022*sin(h*14+f*PI))]}),()=>.0105,o[f*2],3,5)
  for(const f of [0,1])M.strand(Array.from({length:17},(_,i)=>{const v=-PI/2+PI*i/16;return [.232*sin(v),.165+.215*cos(v),.007*sin(v*9+f*PI)]}),()=>.0105,o[f],3,6)},{vivant:'recolte12'})

 // ---- Bertrande : son vieil arrosoir de cuivre. Il fuit un peu. ----
 don12('arrosoir_cuivre','L’arrosoir de Bertrande','petit',[.30,.56],'Il fuit un peu. Comme ça, il sert même quand on ne s’en sert pas.',M=>{M.at(0,.287,.075,0,()=>arrosoir12(M));M.disc(.03,.0035,-.175,.050,0x7fb8d0,m,14);M.disc(-.030,.0030,-.215,.018,0x7fb8d0,m,10)})

 // ---- Milo et Lison : le traité de paix, signé au doigt. L'escargot aussi. ----
 don12('traite_paix','Le traité de la fontaine','mur',[.56,.12],'Article deux : moitié-moitié, sauf la grosse.',M=>M.at(0,0,0,0,()=>{
  feuille(M,.46,.54,0xf8efd4,-.012);for(const s of [-1,1])for(const t9 of [-1,1])clou(M,s*.205,t9*.245,-.020);const bleu=0x2b56a0,rouge=0xc8281c,vert=0x2f7f3a
  // « PAIX », en grosses lettres de travers.
  const L=(P,x,y,c,r=.0062)=>trait(M,P.map(([a,b])=>[x+a*.052,y+b*.066]),r,c,-.017);L([[0,0],[0,1],[.7,.95],[.75,.55],[0,.5]],-.155,.165,rouge);L([[0,0],[.42,1],[.85,0]],-.090,.170,bleu);L([[.2,.35],[.66,.36]],-.090,.170,bleu);L([[.2,0],[.25,1]],-.025,.160,vert);L([[0,0],[.8,1]],.020,.168,rouge);L([[0,1],[.8,0]],.020,.168,rouge);trait(M,[[.098,.236],[.092,.186]],.0065,bleu,-.017);rond(M,.091,.172,.0055,bleu,-.017,8)
  lignes(M,-.185,.180,.120,.030,4,bleu,-.0165,dice(21));lignes(M,-.185,.120,-.018,.030,2,vert,-.0165,dice(22))
  // Deux pouces à la fraise, un tout petit rond : l'escargot a signé.
  for(const [x,y,r9,w] of [[-.105,-.150,.2,.036],[.035,-.155,-.25,.032]])M.at(-x,y,-.0150,0,()=>{for(let k=0;k<4;k++){const q=1-k*.24;M.lathe(0,0,-.0004*k,[[w*q,0],[w*(q-.13),.0018]],k%2?0xe8604a:0xc8281c,m,15,{rx:-PI/2,sz:1,sx:.78})}for(const [a,b,c] of [[1.1,.9,.006],[-1.2,.7,.004],[.9,-1.2,.005]])M.ball(a*w,b*w,0,c,c,.002,0xc8281c,m,5)},{rz:r9})
  M.at(-.145,-.205,-.017,0,()=>{M.strand(Array.from({length:17},(_,i)=>{const a=i*.62,q=.003+.0015*i;return [q*sin(a),.012+q*cos(a),0]}),()=>.0024,0x9a5a2a,m,4);M.strand([[.028,-.012,0],[-.018,-.013,0],[-.034,-.004,0],[-.038,.010,0]],u=>.0052*(1-.35*u),0xd9b070,m,5);for(const d of [0,.008])M.strand([[-.037-d,.010,0],[-.042-d,.022,0]],()=>.0013,0xd9b070,m,3)})
  trait(M,[[-.150,-.225],[-.060,-.222]],.0014,bleu,-.0165);trait(M,[[-.010,-.226],[.075,-.223]],.0014,0xb8471e,-.0165)},{rz:.018}))

 // ---- Mahaut : la page un de l'herbier, sous verre. ----
 don12('herbier','La page un de l’herbier','mur',[.52,.12],'La page deux est blanche : c’est l’éternuement.',M=>{
  moulure9(M,.20,.27,'fin');plat(M,[[-.20,-.27],[.20,-.27],[.20,.27],[-.20,.27]],0xf8f0da,-.010);const al=dice(17)
  for(const [x,h,l,k] of [[-.075,-.20,.36,0],[-.028,-.06,.42,1],[.020,.05,.40,2],[.066,.17,.35,0]]){const X=u=>x*(.35+.65*u)+.018*sin(u*3)*h,Y=u=>-.165+l*u;trait(M,[[X(0),Y(0)],[X(.3),Y(.3)],[X(.62),Y(.62)],[X(1),Y(1)]],.0022,0x8fa070,-.0135);for(let i=0;i<9;i++){const u=.60+.40*i/9,w=.0125*(1-.55*i/9);for(const s of [-1,1])M.ball(-(X(u)+s*w*.75),Y(u)+.004,-.0145-.001*(i%2),w,.0105,.0040,[0x8a62c8,0x7b54bd,0x9a78d6][(i+k)%3],m,6,{rz:s*.5})}for(const s of [-1,1]){const u=.16+.05*k;M.ball(-(X(u)+s*.020),Y(u)+.012,-.0135,.021,.0045,.0014,0x9db48a,m,7,{rz:-s*.75})}}
  M.box(0,-.160,-.0155,.062,.016,.003,0xf0dfb4,m,{rz:.08});lignes(M,-.110,.115,-.215,.020,2,0x7a2c50,-.0130,dice(9))
  for(const [x,y,r] of [[.135,-.120,.0105],[.150,-.140,.0055],[.128,-.146,.0035]])rond(M,x,y,r,0xe6dcc0,-.0118,10);for(const s of [-1,1])M.sheet([[s*.05+.09,.268,-.0165],[s*.05+.065,.268,-.0165],[s*.05-.085,-.268,-.0165],[s*.05-.060,-.268,-.0165]].slice(0,4),0xffffff,m,{single:true,glow:0});cordon19(M,.22,.27,.15,0xd05a86)})

 // ---- Perrine et Aubry : deux tournesols qui se tiennent. ----
 don12('soleils','Les deux soleils de Perrine','petit',[.46,.42],'Ils se tiennent l’un à l’autre. Ne les sépare jamais.',M=>{
  M.lathe(0,0,0,[[0,.004],[.058,0],[.070,.012],[.098,.080],[.102,.135],[.078,.190],[.052,.215],[.060,.240],[.052,.240],[.044,.215],[0,.20]],0xf0e2c4,0,20);for(const y of [.060,.170])M.lathe(0,y,0,[[.0905+(y<.1?-.004:.0),-.004],[.0955+(y<.1?-.004:.0),0],[.0905+(y<.1?-.004:.0),.004]],0xd9622e,0,20);M.at(0,.118,-.1015,0,()=>{M.lathe(0,0,0,[[.022,0],[0,.004]],0xd9622e,0,14,{rx:-PI/2});for(let i=0;i<9;i++){const h=i*tau/9+.1;M.box(.033*sin(h),.033*cos(h)*(1+.12*sin(i)),0,.006,.015,.004,0xd9622e,0,{rz:-h})}})
  // Deux tiges qui partent chacune de leur côté, puis changent d'avis.
  for(const s of [-1,1]){const P=[[s*.012,.20,0],[s*.095,.34,.012],[s*.118,.46,.008],[s*.074,.575+(s>0?.020:0),-.014]];planter12.tige(M,P,.0105,0x7fae4a,7,.002);for(const [u,h] of [[1,s*1.5],[2,s*2.3]])planter12.feuille(M,P[u][0],P[u][1],P[u][2],h,.13,.095,{e:.45,courbe:1.2,c:0x5f9a40,large:.36,sway:.002});M.at(P[3][0],P[3][1]+.012,P[3][2]-.010,0,()=>{const q=s>0?.070:.063;M.lathe(0,-.016,0,[[.010,0],[q*.8,.006],[q*1.0,.020]],0x6f9c40,0,14);for(const [n,l,e,h9,c] of [[15,.98,.12,0,0xf0a81e],[15,.84,.36,.20,0xfcc62e]])for(let j=0;j<n;j++){const h=h9+j*tau/n;planter12.feuille(M,sin(h)*q*.86,.010,cos(h)*q*.86,h,q*l,q*.44,{e,courbe:.34,creux:.34,c,n:2,large:.45,clair:1.08,sombre:.8,sway:0})}M.lathe(0,.010,0,[[q*.98,0],[q*.95,.010],[q*.62,.020]],0x5a3418,0,16);M.lathe(0,.010,0,[[q*.62,.020],[0,.026]],0x38200f,0,14)},{rx:-PI/2+.16,rz:s*.42})}
  M.strand(Array.from({length:13},(_,i)=>[.056*sin(i*tau/12),.222,.056*cos(i*tau/12)]),()=>.0055,0xe8b04a,9,5);for(const s of [-1,1])M.ball(s*.018,.220,-.062,.017,.009,.008,0xe8b04a,9,7,{rz:s*.5})})

 // ---- Colas : la cousine de Marguerite, sur sa paille, avec un ruban. On ne l'a pas pesée. ----
 don12('cousine','La cousine de Marguerite','',[1.00,.98],'On ne l’a pas pesée. On ne pèse pas la famille.',M=>{
  M.lathe(0,0,0,[[.46,0],[.44,.040],[.30,.055],[0,.045]],0xd8b25e,9,20);const r=dice(27);for(let i=0;i<40;i++){const h=r(tau),q=r(.24,.44),k=h+r(1.1,1.9),l=r(.06,.13);M.strand([[sin(h)*q,.045,cos(h)*q],[min(.47,max(-.47,sin(h)*q+sin(k)*l)),.062+r(.02),min(.46,max(-.46,cos(h)*q+cos(k)*l))]],()=>.0052,i%3?0xe6c676:0xc79a48,9,3)}
  planter12.grosse(M,0,.035,0,.425,{c:0xec7a1e,h:.3});const y=.40,P=Array.from({length:45},(_,i)=>{const h=i*tau/44,k=1-.105*(1-abs(sin(i/44*11*PI)))**1.7;return [.4335*k*sin(h+.3),y+.012*sin(h*2),.4335*k*cos(h+.3)]});M.strand(P,()=>.020,0xb52a4a,9,5,{flat:1.0})
  M.at(0,y,-.445,0,()=>{for(const s of [-1,1]){M.ball(s*.062,.008,0,.062,.036,.020,0xc8345a,9,9,{rz:s*.35});M.strand([[s*.012,-.01,.004],[s*.045,-.080,.012],[s*.060,-.150,.030]],()=>.017,0xb52a4a,9,5,{flat:.35})}M.ball(0,0,-.008,.024,.024,.018,0xd8486a,9,9)})})

 // ---- Le père de Colas : la fleur qui dit bonjour, en pot. Sa cloche suit des yeux qui passe (potager.js, bonjour12). ----
 don12('fleur_bonjour','La fleur qui dit bonjour','',[.62,.62],'Mets-la près de ta porte. Et salue-la : elle, elle n’oublie jamais.',M=>{
  M.lathe(0,0,0,[[0,.004],[.105,0],[.116,.020],[.150,.190],[.166,.196],[.168,.232],[.146,.232],[.138,.200],[0,.196]],0xc0683c,0,22);M.lathe(0,.095,0,[[.1295,-.010],[.1385,0],[.1365,.012]],0x3f7fc0,0,22);M.disc(0,.200,0,.139,0x4a3222,12,16);for(let i=0;i<5;i++)M.ball(.08*sin(i*2.4),.203,.08*cos(i*2.4),.018,.011,.016,0x5a3e2a,12,5)
  planter12.dessine.mystere(M,0,.196,0,.86,dice(4),0,.5,.5,{sansTete:true});for(const [x,z,h] of [[.085,.030,.4],[-.070,-.058,2.4]])planter12.losange(M,x,.200,z,h,.045,.018,.9,0x7fc09a,1,.002)},{vivant:'bonjour12'})
}
//@@ souvenirs.js
'use strict'
// Les souvenirs. Au bout d'une longue amitié, chacun te donne une petite chose qui ne vaut rien et que personne d'autre n'a. Elles se rangent toutes sur la même étagère, dans l'ordre où on les reçoit.
// Chaque objet tient dans dix centimètres : pied en y=0, face vers -z. Les mots qui vont avec sont dans cadeaux7 (repliques.js et les autres).
//   souvenir12.odile(M)        le bouton d'Odile, seul           rangSouvenirs12       l'ordre des places sur l'étagère
const pow13=(v,k)=>Math.pow(max(0,v),k),souvenir12={},rangSouvenirs12='odile garin perrine garde2 garde1 colas isaure basile jehanne milo aubin nine ysee aldric mahaut florimond martin thibaud aubry lison anselme clarisse tibere bertrande goulven rozenn yann maelle brune pernelle guilhem safiya ondine groslouis sibylle'.split(' ')
{
 const m=g9.mat,B=g9.bois,E=g9.etoffe,F=g9.metal,L9=g9.email,V9=g9.velours,encre=0x3a2417,creme=0xf6ead0,S=souvenir12
 const lame13=(M,f,nu,nv,ep,c,l=m,{dos=.80,bord=1.08}={})=>{ // une feuille qui a une épaisseur : deux faces, un chant. f(u,v) rend [x,y,z] ; la face regarde -z ; c : une couleur, ou c(u,v)
  const e=.002,G=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,p=f(u,v),a=f(min(1,u+e),v),b=f(max(0,u-e),v),q=f(u,min(1,v+e)),w=f(u,max(0,v-e)),A=[0,1,2].map(k=>a[k]-b[k]),B9=[0,1,2].map(k=>q[k]-w[k]);let N=[A[1]*B9[2]-A[2]*B9[1],A[2]*B9[0]-A[0]*B9[2],A[0]*B9[1]-A[1]*B9[0]];const L=(hypot(...N)||1)*(N[2]>0?-1:1);G.push([p,N.map(x=>x/L),u,v])}
  const teint=typeof c==='function'?(u,v)=>M.color(c(u,v)):()=>{};if(typeof c!=='function')M.color(c);const rang=(k,t)=>{const q=M.n;for(const [p,n,u,v] of G){teint(u,v);M.vert(p[0]+n[0]*k*ep/2,p[1]+n[1]*k*ep/2,p[2]+n[2]*k*ep/2,n[0]*k,n[1]*k,n[2]*k,p[0],p[1],l,0,0,t)}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const o=q+j*(nu+1)+i;M.quad(o,o+1,o+nu+2,o+nu+1)}};rang(1,1);rang(-1,dos)
  const chant=(L,sens)=>{for(let i=0;i<L.length-1;i++){const [a,b]=[G[L[i]],G[L[i+1]]],t=[0,1,2].map(k=>b[0][k]-a[0][k]),n=a[1],o=[t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0]].map(x=>x*sens),q=M.n;if(hypot(...o)<1e-9)continue;for(const [g,k] of [[a,1],[b,1],[b,-1],[a,-1]]){teint(g[2],g[3]);M.vert(...g[0].map((x,z)=>x+g[1][z]*k*ep/2),...o,g[2]*.05,k*ep,l,0,0,bord)}M.quad(q,q+1,q+2,q+3)}},W=nu+1
  chant(Array.from({length:nu+1},(_,i)=>i),-1);chant(Array.from({length:nu+1},(_,i)=>nv*W+i),1);chant(Array.from({length:nv+1},(_,j)=>j*W),1);chant(Array.from({length:nv+1},(_,j)=>j*W+nu),-1)}
 // Un feuillet debout : un peu creusé, un coin qui rebique vers toi.
 const papier=(M,w,h,c=0xf6e8c8,{ep=.0030,coin=.012,creux=.005}={})=>lame13(M,(u,v)=>{const k=max(0,((1-u)+v-1.60)/.40);return [(.5-u)*w,v*h,-creux*((2*u-1)**2)*.30-coin*k*k]},8,8,ep,c),trait=(M,P,r,c)=>M.strand(P,()=>r,c,m,3,{flat:.5}),socle=(M,r=.030,h=.012,c=0x6a4027)=>M.lathe(0,0,0,[[r,0],[r*1.04,h*.4],[r*.86,h],[0,h]],c,B,14)
 S.odile=M=>M.at(0,.046,0,.15,()=>{M.lathe(0,0,0,[[.040,-.005],[.043,0],[.040,.006],[.031,.006],[.029,.003],[0,.003]],0x8a3f9c,L9,30,{rx:-PI/2});for(const x of [-1,1])for(const y of [-1,1])M.ball(x*.009,y*.009,-.0035,.0035,.0035,.0015,0x1c1018,m,6);trait(M,[[-.009,-.009,-.006],[.009,.009,-.006]],.0014,0xf6c244);trait(M,[[.009,-.009,-.006],[-.012,.030,-.004],[-.028,-.046,-.012]],.0011,0xf6c244)},{rz:.3,rx:-.16})
 S.garin=M=>{M.box(0,.013,0,.062,.026,.046,0x7a4a2c,B);M.at(0,.026,0,0,()=>{M.lathe(0,0,0,[[.0035,0],[.0050,.070],[.0050,.074]],0x4a4652,F,5);M.box(0,.077,0,.019,.007,.019,0x5a5662,F,{soft:.5,ry:.4})},{rz:.09})}
 S.perrine=M=>{M.lathe(0,0,0,[[.034,0],[.036,.004],[.036,.020],[.024,.026],[.012,.034],[.011,.062],[.018,.074],[.016,.086],[0,.090]],0xc08a52,B,16);for(let i=0;i<8;i++){const a=i*tau/8+.12;M.box(.036*sin(a),.012,.036*cos(a),.006,.010,.004,0x8a5a30,m,{ry:a})}}
 S.garde2=M=>{M.lathe(0,.004,0,[[.024,0],[.036,.026],[.038,.034],[.020,.046],[0,.048]],0xd9913c,m,14,{arc:PI,from:-PI/2});M.color(0xf6e2ac);M.at(0,.004,-.001,0,()=>{const P=[[-.024,0],[.024,0],[.036,.026],[.038,.034],[.020,.046],[0,.048],[-.020,.046],[-.038,.034],[-.036,.026]];M.color(0xf6e2ac);facette9(M,P.map(([x,y])=>[x,y,0]),[0,0,-1],P,m)});for(let i=0;i<6;i++)M.ball(-.03+.013*i,.003,-.026-.006*(i%3),.004,.003,.003,0xc98a3c,m,4)}
 S.garde1=M=>{M.box(0,.034,0,.076,.066,.062,0xb9a386,g9.pierre,{soft:.35,fade:.8});const y=.036,z=-.0325,c=0x24407e;trait(M,[[.024,y+.011,z],[.024,y-.011,z]],.0022,c);trait(M,[[.014,y+.007,z],[.009,y+.011,z],[.004,y+.007,z],[.014,y-.011,z],[.003,y-.011,z]],.0020,c);trait(M,[[-.003,y+.010,z],[-.011,y+.010,z],[-.011,y-.010,z],[-.003,y-.010,z],[-.003,y+.010,z]],.0020,c);trait(M,[[-.016,y+.010,z],[-.027,y+.010,z],[-.020,y-.011,z]],.0022,c)}
 S.colas=M=>{M.lathe(0,0,0,[[.026,0],[.030,.008],[.030,.044],[.020,.056],[.020,.064]],0xcfe0dc,L9,20);M.lathe(0,.062,0,[[.017,0],[.018,.016],[0,.018]],0xb98a54,B,10);M.box(0,.028,-.0305,.030,.022,.002,creme,m,{skip:'b'});M.ball(.002,.014,-.0285,.007,.010,.004,0x5a3a1c,m,7)}
 S.isaure=M=>{for(let i=0;i<3;i++)M.box(0,.010+i*.016,0,.080-.004*i,.015,.058-.003*i,i===1?0x3a7fc0:0x2a6fb0,E,{soft:.6});M.box(0,.052,0,.030,.006,.054,0xf6c244,E,{soft:.5});M.ball(.016,.056,-.012,.006,.003,.006,or29,F,6)}
 S.basile=M=>{socle(M,.022,.012);M.at(0,.012,0,-.25,()=>{const axe=v=>[.010*sin(v*2.2)-.004,.112*v,-.012*v*v];trait(M,[0,.2,.4,.6,.8,.97].map(v=>axe(v)),.0017,creme);for(const s of [-1,1])lame13(M,(u,v)=>{const w=u,y=.20+.80*v,p=axe(min(1,y)),l=.024*pow13(sin(PI*min(1,.10+v*.90)),.62)*(1-.10*(((v*11)%1)))*w;return [p[0]+s*l,p[1]-.010*w*w*(1-v)+.008*w,p[2]-.0045*w*w*4*.25]},3,22,.0011,(u,v)=>mixColor(mixColor(0x58a8ea,0x1f4f8a,.25+.55*v),floor(v*22)%2?0xffffff:0x12305a,.10+.10*u),m)},{rz:-.12,rx:-.10})}
 S.jehanne=M=>M.at(0,.003,0,0,()=>{M.lathe(0,0,0,[[.018,0],[.032,.012],[.040,.034],[.041,.046],[.036,.046],[.030,.016],[0,.012]],0xe0862a,L9,20);M.lathe(0,.040,0,[[.0415,-.004],[.043,0],[.0415,.004]],0x3f7f8f,L9,20)},{rz:.20})
 S.milo=M=>M.at(0,.0,0,.1,()=>{papier(M,.080,.092,0xf4e4bc);M.at(0,0,-.003,0,()=>{for(let i=0;i<4;i++)trait(M,[[.030,.074-i*.012,0],[.012,.076-i*.012,0],[-.004,.073-i*.012,0],[-.028+(i===3?.02:0),.075-i*.012,0]],.0013,0x2a2430);M.box(0,.024,0,.028,.016,.002,0x2a2430,m);trait(M,[[-.014,.028,0],[-.030,.028,0]],.0024,0x2a2430)})},{rx:-.14})
 S.aubin=M=>{M.cyl(0,.014,0,.013,.013,.088,creme,m,18,{rz:PI/2});for(const s of [-1,1])M.lathe(s*.044,.014,0,[[.013,-.002],[.0045,.001]],0xd9c69a,m,12,{rz:-s*PI/2});M.lathe(0,.014,0,[[.0138,-.006],[.0148,0],[.0138,.006]],0xb52a2a,V9,12,{rz:PI/2});for(const s of [-1,1])M.ball(s*.012,.031,-.002,.012,.007,.006,0xb52a2a,V9,7,{rz:s*.5})}
 S.nine=M=>{M.box(0,.009,0,.070,.018,.050,0xffffff,E,{soft:.6});M.box(0,.024,0,.062,.013,.044,0xf4fafc,E,{soft:.6});for(const s of [-1,1])M.box(.012,.036,-.010+s*.0035,.008,.040,.005,0xd9a86a,B,{rx:s*.06});M.lathe(.012,.038,-.010,[[.0062,-.003],[.0070,0],[.0062,.003]],0x6b7389,F,8)}
 S.ysee=M=>{M.lathe(0,0,0,[[.026,0],[.028,.006],[.026,.010]],0x5a3626,B,12);for(let i=0;i<5;i++){const a=i*tau/5;trait(M,[[.024*sin(a),.010,.024*cos(a)],[.026*sin(a),.038,.026*cos(a)],[.010*sin(a),.066,.010*cos(a)]],.0012,0xd9a441)}M.lathe(0,.064,0,[[.012,0],[.012,.010],[0,.014]],0xd9a441,F,9);M.ball(.004,.036,-.004,.0065,.0065,.0065,0xfff0a0,g9.lueur,7);M.ball(.004,.036,.004,.0040,.0040,.0060,0x4a3a1a,m,5)}
 S.aldric=M=>{M.lathe(0,.030,0,[[.012,-.012],[.030,-.012],[.030,.012],[.012,.012]],0x2f8a4a,V9,28,{rx:PI/2});for(const s of [-1,1])M.lathe(0,.030,s*.013,[[.0335,-.0015],[.0335,.0015],[.011,.0015],[.011,-.0015]],0xc99a5f,B,28,{rx:PI/2});M.strand([[.026,.012,-.006],[.036,.004,-.012],[.048,.0035,-.020]],()=>.006,0x2f8a4a,V9,4,{flat:.25})}
 S.mahaut=M=>{M.lathe(0,0,0,[[.016,0],[.020,.012],[.011,.034],[.013,.042],[.010,.042]],0xdfe8f0,L9,13);trait(M,[[0,.036,0],[.003,.066,-.002],[0,.092,-.003]],.0018,0x4f7a34);for(let i=0;i<7;i++){const a=i*2.4,r=.004+.0022*i;M.ball(r*sin(a),.098-.0012*i,-.003+r*cos(a),.0085,.0100,.0085,i%2?0x2a1420:0x1c0c16,V9,7)}M.ball(.016,.066,-.004,.011,.003,.006,0x5f8f3f,m,6,{rz:.5})}
 S.florimond=M=>{M.at(0,0,0,.35,()=>papier(M,.048,.066,creme),{rx:-.10});M.at(-.004,.0,-.006,-.35,()=>papier(M,.048,.066,0xfaf2de),{rx:-.10});M.at(-.004,.038,-.017,-.3,()=>{M.ball(.006,-.010,0,.0062,.0050,.002,0x2a2430,m,7,{rz:.4});trait(M,[[.001,-.009,0],[.001,.016,0],[-.010,.011,0]],.0016,0x2a2430)})}
 S.martin=M=>{const P=(u,k)=>[.034*cos(u*5.2)*.7,.012+.004*sin(u*40+k*2.1),.020*sin(u*5.2)];for(let k=0;k<3;k++)M.strand(Array.from({length:26},(_,i)=>{const u=i/25,q=P(u,k);return [q[0]+.0045*cos(u*38+k*2.1),q[1],q[2]]}),u=>.0046*(1-.45*u),[0x9aa0ac,0x7f8694,0xb4b9c4][k],m,5);M.lathe(.024,.012,0,[[.0085,-.004],[.0095,0],[.0085,.004]],0xb52a2a,E,8,{rx:PI/2})}
 S.thibaud=M=>M.at(0,.0,.012,.2,()=>{const c=0x5a5662;M.strand(Array.from({length:15},(_,i)=>[.018*sin(i*tau/14),.092+.018*cos(i*tau/14),0]),()=>.0042,c,F,6);M.cyl(0,.040,0,.0050,.0050,.072,c,F,7);M.lathe(0,.070,0,[[.0055,-.003],[.0085,0],[.0055,.003]],c,F,8);for(const [y,w] of [[.008,.020],[.020,.014]])M.box(-w/2-.003,y,0,w,.007,.006,c,F)},{rx:-.30})
 S.aubry=M=>{const n=11;M.strand(Array.from({length:n+1},(_,i)=>{const a=-2.1+4.2*i/n;return [.030*sin(a),.016,-.026*cos(a)+.006]}),u=>.0155*sin(PI*clamp(.10+.80*u))**.8,0xc98236,m,9);for(let i=0;i<4;i++){const a=-1.1+.73*i;M.box(.030*sin(a),.0305,-.026*cos(a)+.006,.004,.002,.018,0xf2d9a0,m,{ry:a+.5})}}
 S.lison=M=>{M.lathe(0,0,0,[[.012,0],[.014,.006],[.014,.060],[.010,.066],[.010,.072]],0xcfe6ea,L9,12);M.lathe(0,.070,0,[[.009,0],[.010,.012],[0,.013]],0xb98a54,B,9);trait(M,[[.004,.010,-.0145],[-.004,.034,-.0150],[.006,.058,-.0145]],.0012,0xffffff);M.box(0,.018,-.0150,.022,.016,.001,creme,m,{skip:'b'})}
 S.anselme=M=>{for(const s of [-1,1])M.box(s*.024,.048,.004,.005,.096,.005,0x6a4027,B);M.box(0,.096,.004,.062,.006,.008,0x6a4027,B);M.box(0,.003,.004,.066,.006,.030,0x5a3626,B);for(const s of [-1,1])M.box(s*.006,.076,.001,.010,.036,.0015,s<0?0x1f4d9c:0xb52a2a,E,{rz:s*.22});M.lathe(0,.042,0,[[.021,-.003],[.0225,0],[.021,.003],[.017,.0025],[0,.0025]],0xb8743a,F,18,{rx:-PI/2});trait(M,[[.005,.049,-.0045],[-.003,.051,-.0045],[-.004,.044,-.0045],[.002,.043,-.0045],[-.004,.041,-.0045],[-.003,.034,-.0045],[.005,.035,-.0045]],.0013,0x7a4420)}
 S.clarisse=M=>M.at(0,0,0,-.12,()=>{papier(M,.056,.084,0xffffff,{ep:.0042,coin:.004});for(const [a,b] of [[[.023,.008],[-.023,.008]],[[-.023,.008],[-.023,.076]],[[-.023,.076],[.023,.076]],[[.023,.076],[.023,.008]]])trait(M,[[...a,-.0036],[...b,-.0036]],.0009,0xd9a441);for(let i=0;i<5;i++){const a=i*tau/5;M.ball(.0062*sin(a),.043+.0062*cos(a),-.0036,.0052,.0052,.0016,0xe8b84a,F,7)}},{rx:-.16})
 S.tibere=M=>M.at(0,0,0,.14,()=>{lame13(M,(u,v)=>{const d=.0045*sin(u*23)+.0030*sin(u*51+1);return [(.5-u)*.068,v*(.087+d),-.006*sin(PI*u)*v+.004*v]},14,5,.0028,(u,v)=>mixColor(0xf0deb0,0xa87f4a,max(0,v-.86)*2.6+max(0,.08-u)*2.2));for(let i=0;i<5;i++)trait(M,[[.026,.070-i*.012,-.0050],[0,.070-i*.012,-.0076],[-.026+(i===4?.030:0),.070-i*.012,i===4?-.0076:-.0050]],.0011,encre);trait(M,[[.030,.010,-.0042],[0,.043,-.0078],[-.030,.076,-.0046]],.0016,0x9c1712)},{rx:-.15})
 S.bertrande=M=>{M.lathe(0,0,0,[[.024,0],[.025,.004],[.022,.010],[.026,.056],[.028,.060],[.025,.060],[.020,.012],[0,.010]],0x9aa3b0,F,18);M.lathe(0,.034,0,[[.0246,-.002],[.0262,0],[.0250,.002]],0xc3cad6,F,18)}
 S.goulven=M=>{M.lathe(0,0,0,[[.012,0],[.024,.012],[.026,.028],[.024,.040],[.012,.052],[0,.054]],0xc8301e,B,20);M.lathe(0,.026,0,[[.0262,-.005],[.0275,0],[.0262,.005]],creme,B,14);M.strand([[0,.052,0],[.010,.066,-.004],[.024,.050,-.012],[.034,.004,-.022]],()=>.0016,0xc9a56b,E,4)}
 // L'écaille du plus gros : épaisse, creusée, rayée de côtes qui partent du bas, nacrée par vagues ; un anneau et son cordon, puisqu'elle porte bonheur.
 S.rozenn=M=>{socle(M,.024,.010);M.at(0,.013,.002,0,()=>{const R9=.040,n=9;lame13(M,(u,v)=>{const a=(u-.5)*2.9,q=.10+.90*v,b=1+.028*v*cos(u*n*tau);return [-R9*1.04*q*b*sin(a),.028+R9*q*b*cos(a)*(cos(a)<0?.80:1.10),-.0105*(1-q*q)-.0016*v*cos(u*n*tau)]},n*3,4,.0036,(u,v)=>mixColor(mixColor(0xb4e2ea,0xf4bcd8,.5+.5*sin(v*13+u*2.4)),mixColor(0x6fb7cc,0xffffff,v),.30+.18*cos(u*n*tau)),L9,{dos:.86,bord:1.16});M.lathe(0,.0285,-.0125,[[.0032,-.0012],[.0052,0],[.0032,.0012]],0xd9a441,F,12,{rx:PI/2})
  M.strand(courbe29([[0,.0265,-.0140],[-.012,.012,-.0180],[-.026,-.002,-.0200],[-.040,-.0105,-.014],[-.048,-.0110,-.004]]),()=>.0014,0xb5302a,E,5);M.ball(-.048,-.0095,-.004,.0032,.0030,.0032,0xb5302a,E,7)},{rx:-.10})}
 // Un marque-page brodé : le ruban passe le bord de la planche et retombe devant, avec sa vague et son gland.
 S.yann=M=>{const or=0xd9a441;M.strand([[0,.0030,.016],[0,.0030,.004],[0,.0030,-.030],[0,.0028,-.058],[0,.0006,-.0695],[0,-.0060,-.0738],[0,-.020,-.0744],[0,-.046,-.0742],[0,-.058,-.0740]],u=>u>.99?.0004:.0020,creme,E,8,{flat:7.8})
  for(const s of [-1,1])M.strand([[s*.0128,.0052,.015],[s*.0128,.0052,-.056],[s*.0128,.0020,-.0712],[s*.0128,-.0070,-.0764],[s*.0128,-.044,-.0762]],()=>.0009,or,E,3)
  for(const [y,k,c] of [[-.016,.0036,0x2f6fb0],[-.026,.0042,0x2f6fb0],[-.035,.0030,0x6fb0d8]])M.strand(Array.from({length:14},(_,i)=>[-.0110+.022*i/13,y+k*sin(i*1.25),-.0768]),()=>.0013,c,E,3)
  M.ball(0,-.0605,-.0742,.0040,.0040,.0040,or,E,8);M.lathe(0,-.0625,-.0742,[[0,-.0190],[.0062,-.0184],[.0050,-.0080],[.0030,-.0010],[0,0]],or,E,10);M.lathe(0,-.0660,-.0742,[[.0040,-.0010],[.0046,0],[.0040,.0010]],0xa87a24,E,8)}
 S.maelle=M=>{M.ball(0,.008,0,.040,.011,.032,0x1f2f55,V9,13);M.ball(0,.030,0,.026,.016,.020,0x8a94a0,g9.pierre,12);M.strand([[-.024,.032,-.006],[0,.034,-.0205],[.024,.031,-.005]],()=>.0016,0xe8ecf0,m,4)}
 S.brune=M=>M.at(0,0,0,.10,()=>{papier(M,.062,.086,0xf4d2d6);for(let i=0;i<4;i++)trait(M,[[.024,.072-i*.012,-.003],[-.020,.072-i*.012,-.003]],.0011,encre);trait(M,[[.028,.052,-.0035],[-.026,.056,-.0035]],.0018,0x9c1712);M.ball(-.014,.018,-.004,.0085,.0085,.003,0x6e1f2c,L9,9)},{rx:-.15})
 S.pernelle=M=>{const P=[[-.040,0],[.040,0],[-.040,.034]];for(const s of [-1,1]){M.color(0xd0965a);facette9(M,P.map(([x,y])=>[x,y,s*.022]),[0,0,s],P,B)}for(const [a,b,n] of [[0,1,[0,-1,0]],[1,2,[.4,1,0]],[2,0,[-1,0,0]]]){M.color(n[1]>0?0xe0aa6a:0xb98048);const [p,q]=[P[a],P[b]];facette9(M,[[...p,-.022],[...q,-.022],[...q,.022],[...p,.022]],n,[[0,0],[.08,0],[.08,.04],[0,.04]],B)}
  trait(M,[[-.034,.0265,-.0226],[-.022,.0205,-.0226],[-.004,.0130,-.0226]],.0011,0x3d4350);trait(M,[[-.027,.0070,-.0226],[-.022,.0125,-.0226],[-.022,.0040,-.0226]],.0011,0x3d4350);for(const [x,y,z] of [[-.052,.0025,-.020],[.030,.0025,-.034],[-.010,.0025,-.036]])M.strand([[x,y,z],[x+.006,y+.006,z-.003],[x+.012,y+.001,z],[x+.008,y-.001,z+.005]],()=>.0018,0xe9bf84,B,3,{flat:.4})}
 S.guilhem=M=>{M.box(0,.004,0,.070,.008,.046,0x7a2a2a,V9,{soft:.5});M.at(-.004,.011,0,.5,()=>{M.lathe(-.022,0,0,[[.0062,-.0022],[.0120,-.0022],[.0120,.0022],[.0062,.0022]],0xd9a441,F,20);M.box(.008,0,0,.040,.0042,.0048,0xd9a441,F);for(const x of [.018,.026])M.box(x,0,.006,.0040,.0042,.010,0xd9a441,F)});M.strand([[-.016,.012,.012],[-.030,.014,.020],[-.034,.010,.024]],()=>.0012,0xc9a56b,E,3);M.box(-.034,.0095,.018,.018,.0012,.012,creme,m,{ry:.4})}
 S.safiya=M=>{M.lathe(0,0,0,[[.018,0],[.020,.004],[.034,.012],[.036,.015],[.030,.013],[0,.008]],0x2f7f8f,L9,18);for(const [x,z,c] of [[-.009,-.006,0xd9622e],[.010,-.003,0xb0321e],[.001,.010,0xe0a03c]])M.ball(x,.0135,z,.0052,.0046,.0060,c,L9,7)}
 S.ondine=M=>{M.lathe(0,0,0,[[.020,0],[.021,.004],[.004,.010],[.004,.026],[.020,.038],[.026,.060],[.026,.074]],0xd4e6ea,L9,16);M.lathe(0,.040,0,[[.0212,0],[.0252,.016],[0,.0165]],0xc8284a,L9,15);M.lathe(0,.018,0,[[.0052,-.002],[.0072,0],[.0052,.002]],0xc8301e,E,8);for(const s of [-1,1])M.ball(s*.007,.019,-.006,.007,.004,.003,0xc8301e,E,6,{rz:s*.5})}
 S.groslouis=M=>{for(const [x,c,r] of [[-.021,0xb5302a,.12],[.021,0xb5302a,-.12]])M.at(x,0,x>0?.006:-.004,0,()=>{M.box(0,.010,0,.034,.020,.022,creme,E,{soft:.5});M.ball(0,.050,0,.0225,.036,.0150,c,E,11);M.ball(x>0?-.022:.022,.040,-.002,.0095,.0170,.0095,c,E,7,{rz:x>0?.6:-.6});for(let i=0;i<3;i++)M.ball(-.010+.010*i,.056,-.0142,.0028,.0028,.0018,creme,E,4)},{rz:r})}
 S.sibylle=M=>{M.lathe(0,0,0,[[.018,0],[.026,.012],[.026,.028],[.012,.046],[.009,.062],[.012,.066],[.009,.068]],0xb8dcd8,L9,15);M.lathe(0,.064,0,[[.0078,0],[.0092,.014],[0,.016]],0xb98a54,B,9);M.box(0,.024,-.0262,.026,.015,.0014,creme,m,{skip:'b'});trait(M,[[.008,.025,-.0278],[-.006,.024,-.0278]],.0010,encre)}
 // Le fil du bois, la trame, le grain : à la taille de ce que l'on taille. k : combien de fois plus serrés.
 const serre13=(M,k,fn)=>{const s0=M.s;M.s=s0*k;try{fn()}finally{M.s=s0}}
 // ---- L'étagère : sept objets par planche ; une planche de plus quand elle se remplit ; un petit clou attend les suivants. ----
 const TAILLES={basile:1.42,mahaut:1.70,garin:1.70,thibaud:1.70,groslouis:1.70,pernelle:1.60,yann:1.35,perrine:1.75,milo:1.75,tibere:1.75,brune:1.75,rozenn:1.75,anselme:1.80,odile:1.80,jehanne:1.80,aubin:1.80,florimond:2.0,bertrande:2.0,goulven:2.0,ysee:2.0,aubry:2.0,guilhem:2.0,safiya:2.0,martin:2.1},PAS=.214,PAR=7,recus=()=>typeof souvenirs7==='object'?rangSouvenirs12.filter(id=>(souvenirs7.g[id]?.c||0)&2&&souvenir12[id]):[],planches=()=>clamp(Math.ceil((recus().length+1)/PAR),2,5)
 don12('etagere_souvenirs','L’étagère aux souvenirs','mur',[1.62,.17],'Une petite chose de chacun. Rien n’y prend la poussière.',M=>{
  const b=0x8a5632,s=0x5a3626,W=1.50,n=planches(),H9=n*PAS+.012,Y=i=>H9/2-(i+1)*PAS,h=H9/2+.012,L=recus()
  serre13(M,2.5,()=>{M.box(0,0,-.010,W,H9+.02,.016,0x9a6438,g9.planche);for(const f of [-1,1]){M.box(f*(W/2+.018),-.004,-.085,.034,H9+.064,.160,s,B);M.lathe(f*(W/2+.018),h+.022,-.085,[[.012,0],[.017,.006],[.009,.014],[.016,.026],[.013,.038],[0,.042]],or29,F,16);M.lathe(f*(W/2+.018),-h-.050,-.085,[[0,0],[.014,.006],[.016,.018],[.013,.022]],s,B,14)}
   for(let i=0;i<n;i++){M.box(0,Y(i)-.012,-.085,W,.022,.150,b,B);M.box(0,Y(i)-.011,-.163,W,.014,.008,0xb5793f,B)}
   M.box(0,h,-.082,W,.024,.164,s,B);M.box(0,h+.036,-.036,.52,.060,.022,b,B,{soft:.4});for(const f of [-1,1])M.lathe(f*.26,h+.036,-.036,[[.0,-.013],[.028,-.012],[.030,0],[.028,.012],[0,.013]],b,B,18,{rx:PI/2})})
  for(const q of [-1,1])M.ball(q*.0068,h+.0395,-.050,.0100,.0100,.0060,0xb3231c,L9,14);M.lathe(0,h+.020,-.050,[[0,0],[.0085,.0085],[.0145,.0170],[.0100,.0205],[0,.0215]],0xb3231c,L9,14,{sz:.42})
  for(let i=0;i<n*PAR;i++){const x=W/2-.107-(i%PAR)*.2143,y=Y(floor(i/PAR)),id=L[i];if(id)serre13(M,2.2,()=>M.at(x,y,id==='yann'?-.0680:-.083,0,()=>souvenir12[id](M),{s:TAILLES[id]||1.85}));else if(i<L.length+3)M.ball(x,y+.105,-.022,.0060,.0060,.0050,0xb8bcc8,F,9)}
 })
 // Une planche de plus : on la remesure, et elle se cherche une place au plus près.
 let combien=0;listeners.push((name,e)=>{if(name!=='amitie'||!e?.grande)return;const n=planches();if(n===combien)return;combien=n;if(typeof boites9==='object')boites9.delete('etagere_souvenirs');if(typeof nid==='object')for(const o of [...nid.pose,...Object.values(nid.salles||{}).flat()])if(o?.k==='etagere_souvenirs')o.y=undefined})
 // Seul, pour sa photo.
 const avant=stagePhoto;stagePhoto=(k,id)=>{if(k!=='souvenir12')return avant(k,id);avant('monture','pied');const g=group(booth,0,1,0),M=metier9();souvenir12[id]?.(M);const o=M.build(g,{cast:false}),b=o.geometry.boundingSphere||(o.geometry.computeBoundingSphere(),o.geometry.boundingSphere),q=max(.05,b.radius);g.rotation.y=.3;const oeil=[-.3*q*3.4,1+b.center.y+q*1.5,-q*3.5];if(M.genreDe)o.material=matiereVitrine9(oeil)||o.material;return [oeil,[0,1+b.center.y,0]]}
}
//@@ oeuvres.js
'use strict'
// L'album du peintre, et ses tableaux au mur. Vingt-quatre images, pas une de plus : chacune tient dans moins de soixante mille signes, soit un méga et demi pour l'album entier.
// On ne garde pas la peinture : on garde une petite image nette, le calque qui dit où est le chevalier, et la recette (la manière, ses réglages, le hasard des coups). La toile se
// repeint quand on la regarde, à la taille qu'il faut, toujours pareille : c'est pour cela qu'un petit fichier donne un grand tableau.
//   oeuvres12.liste[i]                 une œuvre, ou rien : {id, m manière, r réglages, g hasard, f format, c cadre, b bandeau, n nom, t titre, e blason, k cape, l lieu, q date, o à qui on l'a offerte, s à l'abri en ligne}
//   oeuvres12.ajouter(o) → {i}         i vaut -1 si l'album est plein ou si l'on est en visite : l'image attend alors dans oeuvres12.attente
//   oeuvres12.remplacer(i)             celle qui attend prend la place de la i-ème        oeuvres12.changer(i,{c,b})  un autre cadre, un autre bandeau
//   oeuvres12.peindre(i, L) → toile    repeinte, L points sur son grand côté (promesse)   oeuvres12.encadree(i, L)     la même, dans son cadre
//   oeuvres12.abri(i)                  faux si l'image ne tient que jusqu'à la fermeture du jeu : l'album le dit
// Rien ne part vers un autre joueur. Chaque image a sa page (« oeuvre12-00 »…) sur l'appareil et, quand le joueur a la sienne en ligne, dans un document que lui seul peut lire.
// Au mur, trois tailles : « oeuvre12_a_03 » est la quatrième image en petit. Leur meuble existe toujours ; c'est l'album qui dit ce que l'on y voit.
const oeuvres12={max:24,signes:58000,liste:[],attente:[],expo:{h:-1},tailles:{a:{nom:'Petit',L:.54},b:{nom:'Moyen',L:.88},c:{nom:'Grand',L:1.26}},etat:'appareil'}
{
 const O=oeuvres12,N=O.max,nn=i=>String(i).padStart(2,'0'),page=i=>'oeuvre12-'+nn(i),formats={portrait:4/5,paysage:4/3,carre:1},cadres=['or','chene','noir','argent','rustique','fin','aucun'],bandeaux=['ruban','plaque','ecu','aucun'],manieres=['nette','huile','aquarelle','gravure','enluminure'],texte=(v,n)=>typeof v==='string'?v.replace(/[<>]/g,'').slice(0,n):'',plusTard=(f,ms)=>typeof setTimeout==='function'?setTimeout(f,ms):0
 partie.communs.add('oeuvres12');partie.communs.add('peintre12');partie.communs.add('aide12');for(let i=0;i<N;i++)partie.communs.add(page(i))
 const chezAmi=()=>partie.courante==='visite'&&!(typeof visite==='object'&&visite.soi)
 // ---- Relire avec méfiance -----------------------------------------------------------------------------------------------------------------------------------
 const propre=e=>{if(!e||typeof e!=='object'||!manieres.includes(e.m)||!Object.hasOwn(formats,e.f))return null;const id=texte(e.id,16);if(!/^\w{4,16}$/.test(id))return null;const r={};if(e.r&&typeof e.r==='object')for(const [k,v] of Object.entries(e.r).slice(0,4))if(/^[a-z]{2,10}$/.test(k)&&Number.isFinite(v))r[k]=clamp(v);return {id,m:e.m,r,g:clamp(Math.floor(+e.g||0),0,97),f:e.f,c:cadres.includes(e.c)?e.c:'or',b:bandeaux.includes(e.b)?e.b:'aucun',n:texte(e.n,40),t:texte(e.t,60),e:texte(e.e,24),k:texte(e.k,24),l:texte(e.l,40),q:Number.isFinite(e.q)&&e.q>0?e.q:0,...(typeof e.o==='string'&&/^[a-z0-9]{2,12}$/.test(e.o)?{o:e.o}:{}),...(e.s?{s:1}:{})}}
 // Du JPEG en lettres, puis un point et le calque : tout le reste est refusé, et rien n'est trop long.
 const saine=j=>typeof j==='string'&&j.length>200&&j.length<=O.signes&&/^\/9j\/[\w+/]+=*(\.\/9j\/[\w+/]+=*)?$/.test(j)?j:null
 // Deux images ne portent jamais le même numéro.
 const lire=v=>{const vus=new Set();return Array.from({length:N},(_,i)=>{const e=propre(Array.isArray(v)?v[i]:null);if(!e||vus.has(e.id))return null;vus.add(e.id);return e})}
 // Une page dit elle-même à qui elle est : une image ne prend jamais la recette d'une autre.
 const feuille=i=>{const v=keep.get(page(i),0),e=v&&typeof v==='object'?propre(v.e):null,j=e?saine(v.j):null;return j?{e,j,s:v.s?1:0}:null}
 O.liste=lire(keep.get('oeuvres12',null))
 const garder=()=>keep.set('oeuvres12',O.liste.map(e=>e||0))
 O.nombre=()=>O.liste.filter(Boolean).length
 O.poids=()=>O.liste.reduce((n,e,i)=>n+(e?JSON.stringify(keep.get(page(i),0)||0).length:0),0)+JSON.stringify(O.liste).length
 O.abri=i=>!O.liste[i]||!!O.liste[i].s||carnet.tenu(partie.clef(page(i)))
 O.fragiles=()=>O.liste.map((e,i)=>e&&!O.abri(i)?i:-1).filter(i=>i>=0)
 // La liste a changé sans nous (l'autre tablette, une réponse tardive) : ce qui n'existe encore qu'ici reprend une place libre ; sans place, l'image attend, et l'album le dit.
 const accorder=(v,avant)=>{
  const neuf=lire(v),la=new Set(neuf.filter(Boolean).map(e=>e.id)),a9=new Map();for(let i=0;i<N;i++){const f=feuille(i);if(f)a9.set(f.e.id,f)}
  const seules=[...a9.values()].filter(f=>!la.has(f.e.id)&&!f.s&&!O.jetees.has(f.e.id)&&(!avant||avant.some(e=>e?.id===f.e.id&&!e.s)));O.liste=neuf
  for(let i=0;i<N;i++){const e=neuf[i],f=feuille(i);if(f&&f.e.id!==e?.id)keep.set(page(i),e&&a9.get(e.id)||0)}
  for(const f of seules){const i=neuf.findIndex(e=>!e);if(i<0){O.attente.push([f.e,f.j]);continue}neuf[i]=f.e;keep.set(page(i),{e:f.e,j:f.j})}
  if(seules.length)garder();return seules.length}
 O.jetees=new Set();O.accorder=accorder
 partie.volet('oeuvres12',v=>{accorder(v,O.liste);vieux.clear();signal('oeuvres',{});veiller()})
 // Au repos, une fois : une image peinte ici, et que la liste venue d'ailleurs a oubliée, retrouve sa place.
 let retrouvees=false;O.retrouver=()=>{if(retrouvees||partie.courante==='visite')return 0;retrouvees=true;const n=accorder(O.liste,null);if(n){vieux.clear();signal('oeuvres',{})}return n}
 // ---- Ce que l'on montre : son album ; chez un ami, rien du nôtre ni du sien : ses cadres portent les paysages du pays -----------------------------------------------
 O.de=i=>chezAmi()?null:O.liste[i]||null
 O.ratio=e=>formats[e?.f]||4/5
 O.recette=e=>({maniere:e.m,reglages:e.r,graine:e.g})
 O.habits=e=>peintre12.habits({cadre:e.c,bandeau:e.b,nom:e.n,titre:e.t,blason:e.e,cape:e.k})
 // ---- La petite image ------------------------------------------------------------------------------------------------------------------------------------
 // Du JPEG, le seul que tous les appareils sachent écrire. On baisse la finesse, puis la taille, jusqu'à tenir dans sa page.
 const enJpeg=(c,max,q0=.84)=>{let L=c.width,H=c.height,k=c;for(let n=0;n<14;n++){for(let q=q0;q>.44;q-=.08){const s=String(k.toDataURL('image/jpeg',q)||'');if(!s.startsWith('data:image/jpeg'))return '';const j=s.split(',')[1]||'';if(j&&j.length<=max)return j}L=Math.round(L*.86);H=Math.round(H*.86);k=make('canvas');k.width=L;k.height=H;const g=k.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(c,0,0,L,H)}return ''}
 O.enJpeg=enJpeg
 const reduire=(texture,Hs,r,grand,calque)=>{const L=Math.round(r<1?grand*r:grand),H=Math.round(r<1?grand:grand/r),f=peintre12.toileNette(calque?'calque':'petite',L,H);manieres12[calque?'calque':'copier'](texture,f,max(0,Math.log2(Hs/H)-.2));return peintre12.lire(f,L,H)}
 O.serrer=o=>{const r=o.L/o.H,m=enJpeg(reduire(o.vue.texture,o.H,r,132,true),3600,.62),j=enJpeg(reduire(o.vue.texture,o.H,r,820),O.signes-m.length-1);return j?m?j+'.'+m:j:''}
 O.ajouter=async o=>{
  const j=saine(O.serrer(o));if(!j)return {i:-1,refus:true}
  const e=propre({id:Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36).padStart(2,'0'),m:o.maniere,r:o.recette.reglages,g:o.recette.graine,f:o.format,c:o.cadre,b:o.bandeau,n:o.nom,t:o.titre,e:o.blason,k:o.cape,l:o.lieu,q:o.quand});if(!e)return {i:-1,refus:true}
  if(partie.courante==='visite'){O.attente.push([e,j]);return {i:-1,id:e.id,visite:true}}
  const i=O.liste.findIndex(e=>!e);if(i<0){O.attente.push([e,j]);return {i:-1,id:e.id,plein:true}}ranger(i,e,j);return {i,id:e.id,abri:O.abri(i)}}
 const ranger=(i,e,j)=>{delete e.s;essais=0;O.liste[i]=e;keep.set(page(i),{e,j});garder();carnet.loger(partie.clef(page(i)));vieux.clear();signal('oeuvres',{i});monter(i);veiller()}
 // Celle qui attend entre dès qu'il y a une place : au retour d'une visite, ou quand on en jette une autre.
 O.entrer=()=>{if(partie.courante==='visite')return 0;let n=0;while(O.attente.length){const i=O.liste.findIndex(e=>!e);if(i<0)break;const [e,j]=O.attente.shift();ranger(i,e,j);n++}return n}
 O.renoncer=id=>{const k=O.attente.findIndex(([e])=>e.id===id);if(k>=0)O.attente.splice(k,1);return k>=0}
 O.remplacer=(i,id)=>{const k=max(0,O.attente.findIndex(([e])=>e.id===id)),q=O.attente[k];if(!q||!O.liste[i]||partie.courante==='visite')return false;O.attente.splice(k,1);O.retirer(i,true);ranger(i,q[0],q[1]);return true}
 listeners.push((n,e)=>{if((n==='partie'||n==='visite'&&!e.ouverte)&&partie.courante!=='visite'&&O.attente.length)plusTard(()=>O.entrer(),400)})
 O.changer=(i,o)=>{const e=O.liste[i];if(!e||partie.courante==='visite')return false;if(cadres.includes(o.c))e.c=o.c;if(bandeaux.includes(o.b))e.b=o.b;garder();vieux.clear();signal('oeuvres',{i});return true}
 O.offrir=(i,id)=>{const e=O.liste[i];if(!e||partie.courante==='visite')return false;for(const q of O.liste)if(q&&(q.o===id||q===e))delete q.o;if(id)e.o=id;garder();signal('oeuvres',{i});return true} // un tableau par habitant, un habitant par tableau
 // Jeter : l'image quitte l'album, et les murs des deux parties.
 O.retirer=(i,remplace)=>{
  if(!O.liste[i]||partie.courante==='visite')return false;const sien=k=>k?.startsWith?.('oeuvre12_')&&+k.slice(-2)===i,nettoyer=o=>{if(!o)return false;let n=0;for(const L of [o.pose,...Object.values(o.salles||{})])if(Array.isArray(L))for(let j=L.length-1;j>=0;j--)if(sien(L[j]?.k)){L.splice(j,1);n++}for(const k in o.stock||{})if(sien(k)){delete o.stock[k];n++}return n>0}
  if(typeof nid==='object'&&nettoyer(nid)){nidSave();if(roomNow&&roomNow===nidR)nidBuild()}for(const k of ['nid','h_nid'])if(k!==partie.clef('nid')){const o=carnet.lire(k);if(o&&nettoyer(o))carnet.ecrire(k,o)}
  if(O.expo.h===i)O.honorer(-1);O.jetees.add(O.liste[i].id);O.liste[i]=null;keep.set(page(i),0);garder();vieux.clear();signal('oeuvres',{i});if(!remplace){effacer(i);O.entrer()}return true}
 // ---- En ligne : un document par image, à côté du carnet, que le joueur est seul à pouvoir lire -------------------------------------------------------------------------------
 // Rien ne s'envoie tant que le carnet lui-même n'est pas en ligne. Un refus, et l'album reste sur l'appareil ; une panne, et l'on réessaie plus tard.
 const sansAppel=['invalid_argument','quota_exceeded','revoked','not_granted','capability_disabled','capability_removed'];let toit=null,ferme=false,file9=Promise.resolve(),ronde=0,essais=0
 const relier=async()=>{if(toit)return toit;if(ferme||carnet.etat!=='en ligne'||typeof globalThis.claude?.use!=='function')return null;try{const [db,user]=await Promise.all([globalThis.claude.use('db'),globalThis.claude.use('user')]),id=await user?.id?.();if(!db||!id)return null;O.etat='en ligne';return toit=i=>db.doc('data/users/'+id+'/oeuvre'+nn(i))}catch{return null}}
 const suivant=f=>file9=file9.then(f,f).catch(e=>{if(sansAppel.includes(e?.code)){O.refus=e.code;ferme=true;toit=null}})
 const monter=i=>suivant(async()=>{const D=await relier(),e=O.liste[i],f=e&&!e.s?feuille(i):null;if(!D||!f||f.e.id!==e.id)return;await D(i).set({v:1,id:e.id,j:f.j});if(O.liste[i]===e){e.s=1;garder();keep.set(page(i),{e,j:f.j,s:1})}}),effacer=i=>suivant(async()=>{const D=await relier();if(D&&!O.liste[i])await D(i).delete?.()})
 const descendre=async i=>{const D=await relier(),e=O.liste[i];if(!D||!e)return null;try{const s=await D(i).get(),d=s.exists?s.data():null,j=d?.id===e.id?saine(d.j):null;if(j&&O.liste[i]===e)keep.set(page(i),{e,j,s:1});return j}catch{return null}}
 O.rejoindre=()=>{for(let i=0;i<N;i++)if(O.liste[i]&&!O.liste[i].s)monter(i)}
 const veiller=()=>{if(ronde||ferme||typeof globalThis.claude?.use!=='function')return;ronde=plusTard(()=>{ronde=0;O.retrouver();if(!O.liste.some(e=>e&&!e.s))return;O.rejoindre();if(++essais<40)suivant(async()=>veiller())},essais?45000:9000)}
 veiller();plusTard(()=>O.retrouver(),12000)
 // ---- Repeindre ------------------------------------------------------------------------------------------------------------------------------------------------------
 const vieux=new Map(),charger=s=>new Promise((oui,non)=>{const i=new Image();i.onload=()=>oui(i);i.onerror=()=>non(Error('image'));i.src='data:image/jpeg;base64,'+s})
 O.image=async i=>{const e=O.de(i);if(!e)return null;const f=feuille(i),j=f&&f.e.id===e.id?f.j:await descendre(i);if(!j)return null;const [a9,b9]=j.split('.');try{const im=await charger(a9);im.calque=b9?await charger(b9).catch(()=>null):null;return im}catch{return null}}
 const textureDe=im=>{const t=new T.Texture(im);t.colorSpace=T.NoColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true;return t}
 O.dimensions=(e,L)=>{const r=O.ratio(e);return r<1?[Math.round(L*r),L]:[L,Math.round(L/r)]}
 O.peindre=async(i,L)=>{
  const e=O.de(i);if(!e)return null;const cle=e.id+':'+L,c=vieux.get(cle);if(c)return c;const im=await O.image(i);if(!im||!manieres12.pret||O.de(i)!==e)return null;const [l,h]=O.dimensions(e,L),t9=textureDe(im),m9=im.calque?textureDe(im.calque):null;let k=null
  try{const f=peintre12.toileNette('relue',im.width,im.height);manieres12.reunir(t9,m9,f);k=peintre12.tirer(f.texture,O.recette(e),l,h)}finally{t9.dispose();m9?.dispose()}
  if(L<=420){while(vieux.size>30)vieux.delete(vieux.keys().next().value);vieux.set(cle,k)}return k}
 O.encadree=async(i,L)=>{const e=O.de(i),c=await O.peindre(i,L);if(!c||O.de(i)!==e)return null;const [l,h]=O.dimensions(e,L);if(cadres12.liste[e.c].m)await cadres12.douce(e.c,l,h);return cadres12.composer(c,l,h,O.habits(e))}
 // ---- Au mur ------------------------------------------------------------------------------------------------------------------------------------------------------------
 O.auMur=()=>{const L=new Set();if(typeof nidTous==='function')for(const P of nidTous())for(const o of P||[])if(o.k?.startsWith?.('oeuvre12_'))L.add(+o.k.slice(-2));if(O.expo.h>=0)L.add(O.expo.h);return [...L].filter(i=>O.de(i))}
 // Au-dessus de la cheminée : une seule place, et la plus belle. Elle appartient à la partie ; l'album, lui, est commun.
 partie.volet('expo12',v=>{const h=v&&typeof v==='object'?v.h:-1;O.expo={h:!chezAmi()&&Number.isInteger(h)&&h>=0&&h<N&&O.liste[h]?h:-1};signal('oeuvres',{})},()=>({h:O.expo.h}));{const v=keep.get('expo12',null);if(v&&Number.isInteger(v.h)&&O.liste[v.h])O.expo.h=v.h}
 O.honorer=i=>{if(partie.courante==='visite')return;O.expo.h=i;keep.set('expo12',{h:i});signal('oeuvres',{});if(typeof nidR!=='undefined'&&roomNow&&roomNow===home&&nidR===home)nidBuild()}
 // Une forme par image et par taille. La toile est un morceau d'une grande image à nous (galerie.js), aux mêmes mesures que celle des tableaux du jeu ; le cadre sort du même atelier (tableaux.js).
 const secours=[['loup','acier','alizee','corbeau','rouge'],['port','place','phare','nuit','tournoi','carte']],mesures=(i,t9)=>{const L=O.tailles[t9].L,r=O.ratio(O.de(i));return r<1?[L*r,L]:[L,L/r]};O.mesures=mesures
 O.cadre3=e=>cadres12.liste[e?.c]?.t3||'or';const garni=(w,h,s)=>(s==='or'||s==='argent')&&min(w,h)>.36 // des feuilles d'acanthe aux coins : elles dépassent un peu
 O.large=(i,t9)=>{const [w,h]=mesures(i,t9),s=O.cadre3(O.de(i)),e=large9(s);return w+2*(garni(w,h,s)?max(e,e*.62+.068*min(1.35,max(.8,w))):e)}
 O.forme=(M,i,w,h,{cordon=.17}={})=>{const e=O.de(i),nom=e&&peints9['oeuvre12-'+i]?'oeuvre12-'+i:(q=>q[i%q.length])(secours[w>h?1:0]),style=O.cadre3(e);tableau9(M,nom,w,h,style,{coins:garni(w,h,style),cordon,penche:.045,c:[0xa83a34,0x2f5a8c,0x3a6b3f,0x8a6a2a][i%4],plaque:min(w,h)>.4?1:null})}
 for(const t9 of Object.keys(O.tailles))for(let i=0;i<N;i++)furnishings['oeuvre12_'+t9+'_'+nn(i)]={name:'Ton tableau, '+O.tailles[t9].nom.toLowerCase(),price:0,gift:'Peint par Maître Lucas',make:M=>{const [w,h]=mesures(i,t9);O.forme(M,i,w,h,{cordon:t9==='c'?.12:.17})},size:[O.tailles[t9].L,.12],shelf:'mur',kind:'mur'}
}
//@@ recettes.js
'use strict'
// Les recettes. Chacune vient de quelqu'un, avec sa façon de l'écrire ; on la cuisine à la cheminée (fourneaux.js), on la mange, on l'offre, ou on la pose sur sa table.
// Un plat a deux formes : celle de la table (table), que l'on voit entière, et celle de la bouche (bouchee), que l'on mord ; repas.js fait le reste. Rien ne sert en duel.
// Ce fichier passe avant demeure.js : un plat posé doit être connu quand on relit la maison.
//   recettes12[k]   {nom, de:qui la donne, note:comment il l'écrit, mot:ce que l'on en dit la bouche pleine, ing:{ce qu'il faut}, placard:'ce qu'il y a toujours', pas:[les gestes], touches:[ce que l'on pose à la fin],
//                    coupe:[ce que l'on tranche], gout:[ce que dit la marmite, ce qu'il lui faut], teinte:la couleur du bouillon, brins:[les couleurs qui y tournent], pour:[qui l'aime, ce qu'il dit]}
//   gestes : coupe · petrit · remue · sale · saute · dore · dresse
const recettes12={},recette12=(k,o)=>{o.k=k;recettes12[k]=o;furnishings['plat_'+k]={name:o.nom,price:0,gift:true,mot:o.mot,size:[.36,.36],shelf:'decor',kind:'petit',plat12:k,make:M=>o.table(M)}}
{
 const O=mets.outils,{croute,goutte}=O,{pow}=Math,bruit=mets.bruit,bosse=mets.bosse,signe=(x,p)=>Math.sign(x)*pow(abs(x),p),mel=mixColor
 // ---- La vaisselle ---------------------------------------------------------------------------------------------------
 const assiette=(M,l=0x3f7f9a,r=.165,c=0xf6f0e2)=>{M.brillant=true;M.lathe(0,0,0,[[r*.52,0],[r*.56,.005],[r*.96,.017],[r,.022],[r*.97,.025],[r*.60,.011],[0,.009]],c,0,30);M.lathe(0,0,0,[[r*.80,.0195],[r*.86,.0222],[r*.92,.0246]],l,0,30);M.brillant=false}
 const bol=(M,teinte,garnir)=>M.at(0,.074,0,0,()=>{M.brillant=true;mets.F.bol(M);M.disc(0,.046,0,.124,teinte,0,26,1);M.brillant=false;garnir?.(M,.048)},{s:1.12})
 const linge=(M,c=0xf4ead4,l=0xc23a2c)=>{const r=dice(5);M.box(0,.004,0,.33,.006,.25,c,9,{ry:.12,soft:.4});for(const s of [-1,1])M.box(s*.145,.0078,0,.008,.002,.25,l,9,{ry:0,skip:'u'})}
 const planche=M=>{M.box(0,.012,0,.33,.022,.20,0xb07a45,3);M.box(-.175,.012,0,.05,.020,.05,0xb07a45,3)}
 // Ce qui flotte dans un bol, à la hauteur y : rondelles, rubans, brins d'herbe, dés, un ruban de crème.
 const semis=(n,R,fn,g=1)=>{const r=dice(g*37+n);for(let i=0;i<n;i++){const h=i*2.39996+g,q=R*sqrt((i+.55)/n);fn(q*sin(h),q*cos(h),i,r)}}
 const rondelles=(M,y,n,c,R=.095,g=1,s=1)=>semis(n,R,(x,z,i,r)=>M.at(x,y,z,r(6),()=>{M.lathe(0,0,0,[[.019*s,-.003],[.0205*s,.002],[.017*s,.0052],[0,.0050]],c,0,10);M.lathe(0,.0053,0,[[.0085*s,0],[.006*s,.0008],[0,.0009]],mel(c,0xffe9a8,.55),0,7)},{rx:r(-.22,.22),rz:r(-.22,.22)}),g)
 const rubans=(M,y,n,c,R=.095,g=2)=>semis(n,R,(x,z,i,r)=>{const h=r(6),l=r(.018,.032),P=[];for(let k=0;k<4;k++){const u=k/3-.5;P.push([x+sin(h)*l*2*u+cos(h)*.008*sin(k*2.4),y+.003+.004*(k%2),z+cos(h)*l*2*u-sin(h)*.008*sin(k*2.4)])}M.strand(P,()=>.0048,mel(c,i%3?0xf2f6d0:0x4f8a3a,i%3?.35:.35),0,4,{flat:.4})},g)
 const herbes=(M,y,n,R=.10,c=0x4f8a3a,g=3)=>semis(n,R,(x,z,i,r)=>{const h=r(6);M.sheet([[x,y+.004,z],[x+.010*sin(h),y+.007,z+.010*cos(h)],[x+.019*sin(h+.35),y+.004,z+.019*cos(h+.35)],[x+.010*sin(h+.8),y+.005,z+.010*cos(h+.8)]],i%2?c:mel(c,0xbfe07a,.35),0)},g)
 const des=(M,y,n,c,R=.09,g=4,s=.022)=>semis(n,R,(x,z,i,r)=>M.box(x,y+.002,z,s*r(.85,1.1),s*.8,s*r(.85,1.1),i%2?c:mel(c,0xffffff,.16),0,{ry:r(3),rx:r(-.3,.3),soft:.5}),g)
 const creme=(M,y,c=0xfff6e2,R=.066,t=2.2)=>{const P=[];for(let i=0;i<=26;i++){const u=i/26,h=u*tau*t,q=R*(1-u*.94);P.push([q*sin(h),y+.0015,q*cos(h)])}M.strand(P,u=>.0026+.0040*u,c,0,5,{flat:.6})}
 const poudre=(M,y,n,R,c=0xfffaf0,g=5,s=.0055)=>semis(n,R,(x,z,i,r)=>M.box(x,y,z,s,s*.6,s,c,0,{ry:r(3)}),g)
 // ---- Les pâtes et les croûtes ------------------------------------------------------------------------------------------
 // Une galette tenue debout devant soi (x en largeur, y en hauteur) : les deux faces, le bourrelet du bord. ton(x,y,face,q) : face −1, 1, ou 0 sur la tranche ; q de 0 au centre à 1 au bord.
 const dalle=(M,W,H,E,ton,{b=1,nu=46,relief=null,gros=false}={})=>{const o=M.n,rangs=[],Q=gros?[0,.55,.92]:[0,.22,.44,.64,.80,.92],B9=gros?[-35,35]:[-60,-20,20,60];for(const q of Q)rangs.push([q,-E,0,-1]);for(const w of B9)rangs.push([.92+.08*cos(w*PI/180),E*sin(w*PI/180),cos(w*PI/180),sin(w*PI/180)]);for(const q of [...Q].reverse())rangs.push([q,E,0,1])
  rangs.forEach(([q,z,nr,nz],j)=>{for(let i=0;i<=nu;i++){const h=i/nu*tau,ch=cos(h),sh=sin(h),x=W*signe(ch,b)*q,y=H*signe(sh,b)*q,nx=signe(ch,2-b)/W,ny=signe(sh,2-b)/H,L=hypot(nx,ny)||1,f=nr>.01?0:Math.sign(nz);M.color(ton(x,y,f,q));M.vert(x,y,z+(relief&&f?relief(x,y,f)*f*(q>.9?.3:1):0),nx/L*nr,ny/L*nr,nz,0,0,0)}})
  for(let j=0;j<rangs.length-1;j++)for(let i=0;i<nu;i++){const a=o+j*(nu+1)+i,c=a+nu+1;if(j)M.idx.push(a,a+1,c);if(j<rangs.length-2)M.idx.push(a+1,c+1,c)}}
 // Une tourte vue entière ; g pose la garniture à la hauteur y, dans le rayon R.
 const tarte=(M,dessus,g,{bord=.3,haut=.034}={})=>M.at(0,.012,0,0,()=>{O.tour(M,[[0,0],[.112,0],[.132,.022],[.141,haut+.006],[.134,haut+.014],[.124,haut+.008],[.117,haut-.001],[0,haut]],(v,h)=>v>.86?mel(dessus,mel(dessus,0,.25),bruit(Math.round(h*9),Math.round(v*60))*.6):croute(bord+.32*bruit(Math.round(h*14),Math.round(v*20)),v>.5&&v<.72?.16+.12*cos(h*20):0),{n:46,m:2,onde:(h,v)=>v>.40&&v<.74?.026*cos(h*20)*sin((v-.40)/.34*PI):0});g?.(M,haut+.002,.108)})
 // Un gâteau sans croûte, une tranche en moins pour voir dedans.
 const gateau=(M,dehors,dedans,g,{h=.062,R=.132}={})=>M.at(0,.012,0,0,()=>{const A0=.55,A1=tau-.0,n=34,ton=q=>mel(dehors,mel(dehors,0x5a2a10,.5),q*.7);M.lathe(0,0,0,[[R*.94,0],[R,.010],[R,h-.012],[R*.95,h]],dehors,0,n,{arc:A1-A0,from:A0});M.lathe(0,0,0,[[R*.95,h],[0,h+.003]],mel(dehors,0xffffff,.10),0,n,{arc:A1-A0,from:A0})
  for(const [h9,s] of [[A0,1],[A1,-1]]){const c=cos(h9),q=sin(h9),P=[];for(const [y0,y1,k] of [[0,h*.46,dedans],[h*.46,h*.56,0xfff2d8],[h*.56,h,dedans]]){const V=[[0,y0],[R*.97,y0],[R*.97,y1],[0,y1]].map(([r,y])=>[r*q,y,-r*c]);M.sheet(s>0?V.reverse():V,k,0,{single:true})}}
  g?.(M,h+.004,R*.86,h=>{h=(h%tau+tau)%tau;return h>A0+.12&&h<A1-.12})})
 // La part que l'on mange : pointe vers soi. haut, sa hauteur ; cr, une croûte au bout ou rien.
 const part=(dessus,flanc,{haut=.018,bas=-.022,cr=true,garnir=null}={})=>M=>{O.part(M,.27,.42,(r,a)=>cr&&r>.82?haut+(.036+.004*cos(a*26))*pow(sin(clamp((r-.82)/.18)*PI*.93),.6):haut*min(1,r*8),r=>bas*min(1,r*8)+(r>.86?.004:0),(r,a,f)=>f===1&&(!cr||r<.82)?mel(dessus,mel(dessus,0x5a2a10,.45),.55*bruit(Math.round(r*20),Math.round(a*20))):cr?croute(.35+.3*bruit(Math.round(r*18),Math.round(a*16)),r>.95?.25:.05):f===1?dessus:mel(flanc(.2),0x7a4218,.35),(u,v)=>cr&&(u>.83||v<.30)?croute(.2,0):flanc(v));if(garnir)for(let k=0;k<4;k++)for(let i=0;i<=k;i++){const r=.17+k*.185,a=k?mix(-.27,.27,i/k)*(.9+.02*k):0;garnir(M,r*.27*sin(a),haut+.004,.135-r*.27*cos(a),k,i)}}
 const F=mets.F,bouche=(k,fn)=>{F['plat_'+k]=fn}
 // Des lettres en pâte, un peu tordues.
 const lettre=(M,c,x,y,z,ry,s=.017,t=0xfbe9b8)=>{const T={O:[[[.0,.5],[.35,.35],[.5,0],[.35,-.35],[0,-.5],[-.35,-.35],[-.5,0],[-.35,.35],[0,.5]]],Y:[[[-.4,.5],[0,0],[0,-.5]],[[.4,.5],[0,0]]],E:[[[.4,.5],[-.35,.5],[-.35,-.5],[.4,-.5]],[[-.35,0],[.25,0]]],Z:[[[-.4,.5],[.4,.5],[-.4,-.5],[.4,-.5]]],F:[[[.4,.5],[-.35,.5],[-.35,-.5]],[[-.35,0],[.25,0]]],I:[[[0,.5],[0,-.5]]],N:[[[-.4,-.5],[-.4,.5],[.4,-.5],[.4,.5]]],A:[[[-.42,-.5],[0,.5],[.42,-.5]],[[-.22,-.05],[.22,-.05]]],M:[[[-.45,-.5],[-.4,.5],[0,-.1],[.4,.5],[.45,-.5]]]}[c]||[];M.at(x,y,z,ry,()=>{for(const L of T)M.strand(L.map(([u,v],i)=>[(u+.04*sin(i*5+1))*s,0,-(v+.09*cos(i*3))*s]),()=>s*.13,t,0,5)})}
 const fraiseM=(M,x,y,z,s=1,moitie=false)=>M.at(x,y,z,x*50+z*30,()=>{M.lathe(0,0,0,[[0,-.026*s],[.012*s,-.018*s],[.021*s,.002*s],[.017*s,.014*s],[0,.017*s]],0xd9261f,0,9);if(!moitie)for(let v=0;v<5;v++){const h=v*tau/5;M.sheet([[0,.017*s,0],[.018*s*sin(h-.35),.018*s,.018*s*cos(h-.35)],[.024*s*sin(h),.014*s,.024*s*cos(h)]],0x5f9f38,0)}for(let v=0;v<6;v++){const h=v*2.4,Y=-.014+.004*v;M.ball(sin(h)*.0195*s,Y*s,cos(h)*.0195*s,.0018*s,.0024*s,.0018*s,0xf6d873,0,4)}},{rx:moitie?PI/2:PI-.25*sin(x*90)})
 const pommeM=(M,x,y,z,s=1,c=0xc9552a)=>M.at(x,y,z,x*20,()=>{O.tour(M,[[0,-.044*s],[.034*s,-.044*s],[.056*s,-.012*s],[.057*s,.014*s],[.042*s,.040*s],[.016*s,.042*s],[0,.028*s]],(v,h)=>mel(mel(c,0x8a2f16,.5+.5*sin(h*5+v*3)),0xf0b45a,v>.8?.55:.12*bruit(Math.round(h*12),Math.round(v*14))),{n:24,m:2,onde:(h,v)=>.035*cos(h*7+v*2)})
  M.lathe(0,.030*s,0,[[.018*s,0],[.012*s,.010*s],[0,.012*s]],0xe0962e,0,9);M.strand([[0,.036*s,0],[.004*s,.058*s,.002*s]],()=>.0035*s,0x5a3a1e,0,5)})
 const fumet=()=>{} // la vapeur vient de repas.js et de la marmite : un plat posé ne fume plus

 // ==== De la cheminée : trois pages déjà écrites =============================================================================================
 recette12('soupe',{nom:'La soupe du potager',de:'colas',note:'Tu coupes, tu remues, et tu attends que ça sente le dimanche.',mot:'Elle a le goût d’un champ où il fait beau.',ing:{carotte:2,chou:1},placard:'sel et poivre',coupe:['carotte','chou'],gout:['C’est bon, mais ça parle tout bas.','sel'],teinte:0xd8842e,brins:[0xf08a2e,0xcfe3a0],
  garnir:(M,y)=>{rondelles(M,y,8,0xee7f22);rubans(M,y,7,0xbcd98a);herbes(M,y+.002,5)},pour:['nine','*Elle la boit les yeux fermés.* C’est celle du lavoir. … Je ne répète rien. *Elle tend son bol.* J’en reprends.']})
 recette12('crepes',{nom:'Crêpes de lune',de:'ysee',note:'Une crêpe ronde, c’est la pleine lune. Une crêpe ratée, c’est un croissant. Rien ne se perd, au ciel.',mot:'Ronde, dorée, et déjà couchée.',ing:{},placard:'farine, œufs et lait',gout:['Elle boude un peu.','miel'],teinte:0xf4e2b0,brins:[0xf8ecc8,0xf0dca0],
  table:M=>{assiette(M,0x1f2f66);for(let i=0;i<6;i++)M.at(.004*sin(i*2.1),.014+i*.0072,.004*cos(i*1.7),i,()=>dalleA(M,.118-.002*i,.0034,(x,z,h)=>mel(0xf2cf7e,0xb8742c,clamp(bruit(Math.round(x*70),Math.round(z*70),i)*.9-.12))));M.at(0,.064,0,.4,()=>{M.box(0,0,0,.026,.012,.024,0xfbe28a,0,{soft:.5});M.lathe(0,-.006,0,[[.050,0],[.034,.003],[0,.004]],0xe0962a,0,14)})},
  bouchee:M=>dalle(M,.128,.122,.010,(x,y,f,q)=>f?mel(0xf4d486,0xb06a26,clamp(bruit(Math.round(x*64),Math.round(y*64),f)*1.05-.22)+(q>.75?.18:0)):0xc98a3c,{relief:(x,y)=>.004*sin(x*38)*cos(y*34)}),manger:['bretzel',{e:1.2,fin:'delice',mie:0xfae6b0,miettes:[0xf2cf7e,0xb8742c],bouts:[[.050,.112,0],[-.058,.108,0],[0,-.02,0]],r:[.080,.092],vers:[[.55,0,0],[.55,0,0],[.40,0,0]],vapeur:.6,prises:[{p:[-.128,-.02,0],axe:[0,1,0]},{p:[.128,-.02,0],axe:[0,1,0]}]}],pour:['milo','UNE CRÊPE ! *Il la pose sur sa casserole.* Elle tient ! *Il fait trois pas. Il mange son chapeau.*']})
 recette12('pain_perdu',{nom:'Pain perdu',de:'garde1',note:'Objet perdu : un pain. Objet retrouvé : le même, trempé, doré. Affaire classée.',mot:'Perdu à 8 h. Retrouvé à 8 h 05. Mangé à 8 h 06.',ing:{miche:1},placard:'œufs, lait et beurre',coupe:['miche'],gout:['Il gratte un peu en descendant.','creme'],teinte:0xf6e4b4,brins:[0xf8ecc8],
  table:M=>{assiette(M,0x24407e);for(let i=0;i<4;i++)M.at(-.052+i*.034,.050,.006*(i%2?1:-1),0,()=>dalle(M,.058,.046,.0105,tonPain(i),{nu:28}),{rx:0,rz:.42});M.lathe(.075,.020,.075,[[.022,0],[.026,.018],[.022,.020],[0,.014]],0x9ac0c8,0,12);M.disc(.075,.036,.075,.021,0xe0962a,0,12);poudre(M,.098,12,.05,0xfffaf0,6)},
  bouchee:M=>dalle(M,.140,.100,.022,tonPain(0),{b:.8}),manger:['bretzel',{e:1.15,fin:'delice',mie:0xfbecc4,miettes:[0xe0a040,0xfbecc4],bouts:[[.055,.092,0],[-.060,.090,0],[0,-.01,0]],r:[.080,.090],vers:[[.55,0,0],[.55,0,0],[.42,0,0]],vapeur:.7,prises:[{p:[-.146,-.01,0],axe:[0,1,0]},{p:[.146,-.01,0],axe:[0,1,0]}]}],pour:['anselme','Du pain perdu ! J’en ai perdu un, jadis, en pleine tempête. *Il l’examine.* C’est lui. Il m’a retrouvé.']})
 function tonPain(i){return (x,y,f,q)=>f?mel(mel(0xf2c46a,0xc07a2a,clamp(bruit(Math.round(x*60),Math.round(y*60),i+f)*.9)),0x8a4a1a,q>.78?.30:0):mel(0xa86428,0x7a4218,.4)}
 // La même galette, couchée à plat sur l'assiette.
 function dalleA(M,R,E,ton){const n=26,o=M.n;for(const [q,y,nr,ny] of [[1,0,1,0],[1.01,E*.6,.8,.6],[.96,E,.1,1],[.62,E*1.08,0,1],[.28,E*1.1,0,1],[0,E*1.12,0,1]])for(let i=0;i<=n;i++){const h=i/n*tau,x=R*q*sin(h),z=-R*q*cos(h);M.color(ton(x,z,y));M.vert(x,y,z,sin(h)*nr,ny,-cos(h)*nr,0,0,0)}for(let j=0;j<5;j++)for(let i=0;i<n;i++){const a=o+j*(n+1)+i,b=a+n+1;M.idx.push(a,b,a+1);if(j<4)M.idx.push(a+1,b,b+1)}}

 // ==== Du potager ======================================================================================================================
 recette12('tisane_lavande',{nom:'Infusion de lavande',de:'sibylle',note:'De l’eau, un brin, et l’on se tait trois minutes. Le crocodile compte.',mot:'Elle éteint les soucis un par un, en commençant par les petits.',ing:{lavande:1},placard:'de l’eau et de la patience',gout:['Elle fait une toute petite grimace.','miel'],teinte:0xb79ad0,brins:[0x7a4fc0,0x9a74d8],
  table:M=>{assiette(M,0x7a5aa8,.120);M.at(0,.095,0,.6,()=>{F.tasse(M);M.disc(0,.046,0,.083,0xb79ad0,0,20)});semisL(M,.143,5,.060)},manger:['tisane',{liquide:[.083,.046,0xb79ad0]}],garnir:(M,y)=>semisL(M,y,4,.055),pour:['bertrande','*Elle la pose devant elle. Elle regarde la fumée.* Quelqu’un d’autre a porté l’eau. *Elle s’assoit. C’est la première fois que tu la vois assise.*']})
 function semisL(M,y,n,R){semis(n,R,(x,z,i,r)=>{const h=r(6);for(let k=0;k<5;k++)M.ball(x+sin(h)*(k-2)*.006,y+.002,z+cos(h)*(k-2)*.006,.0048,.0036,.0048,k%2?0x7a4fc0:0x9a74d8,0,5)},7)}
 recette12('puree',{nom:'Purée d’Orage',de:'martin',note:'C’est pour… Orage. Mais il… partage. Il faut beaucoup écraser. Ça détend.',mot:'Approuvée par un cheval. Il a repris deux fois de l’assiette.',ing:{carotte:3},placard:'beurre et lait',coupe:['carotte','carotte'],gout:['Elle a encore des coudes.','creme'],teinte:0xf09236,brins:[0xf6a850,0xee7f22],
  garnir:(M,y)=>{const P=[];for(let i=0;i<=40;i++){const u=i/40,h=u*tau*3.2,q=.108*(1-u*.9);P.push([q*sin(h),y+.004+.022*u,q*cos(h)])}M.strand(P,u=>.012-.004*u,0xf29c42,0,6);M.box(0,y+.030,0,.024,.010,.022,0xfbe28a,0,{ry:.4,soft:.5});herbes(M,y+.020,4,.05)},pour:['lison','C’est de la boue de dragon ! *Elle en mange. Moustique en mange.* C’est de la TRÈS bonne boue.']})
 recette12('soupe_chou',{nom:'Soupe de Goulven',de:'goulven',note:'Chou. Eau. Banc.',mot:'On la mange sans rien dire, à côté de quelqu’un.',ing:{chou:1},placard:'sel et lard',coupe:['chou'],gout:['Elle n’a encore rien dit.','sel'],teinte:0xb9c27a,brins:[0xcfe3a0,0x8fb560],
  garnir:(M,y)=>{rubans(M,y,14,0xb6d67e);des(M,y,5,0xd98a6a,.08,9,.016)},pour:['rozenn','C’EST CELLE DE GOULVEN ! *Elle goûte. Elle ne crie plus.* … Il me l’avait faite, le premier soir.']})
 recette12('veloute',{nom:'Velouté de courge',de:'bertrande',note:'Une courge. De l’eau. Remue sans parler.',mot:'Ça remplit. Ça se tait. C’est parfait.',ing:{courge:1},placard:'une noix de beurre',coupe:['courge'],gout:['Il bâille.','poivre'],teinte:0xf0a02e,brins:[0xf6b44a,0xe8902a],
  garnir:(M,y)=>{creme(M,y);poudre(M,y+.003,8,.08,0x5f7f3a,8,.007)},pour:['ysee','C’est la couleur de la lune quand elle se lève. *Elle se penche. Elle se cogne au bol.* Elle est bonne, la lune.']})
 recette12('fondue',{nom:'La courge qui file',de:'thibaud',note:'Ne le dis pas à Colas : elle et la tomme, ça fait longtemps que ça dure.',mot:'Le fromage ne te lâche plus. C’est sa façon d’aimer.',ing:{courge:1,tomme:1},placard:'une gousse d’ail',coupe:['courge','tomme'],gout:['Elle s’est endormie sur la tomme.','poivre'],teinte:0xf6cf62,brins:[0xfbe490,0xf0a02e],
  garnir:(M,y)=>{for(let i=0;i<7;i++){const h=i*.9,P=[];for(let k=0;k<5;k++)P.push([.112*sin(h+k*.42)*(1-k*.12),y+.004+.006*sin(k*1.8+i),.112*cos(h+k*.42)*(1-k*.12)]);M.strand(P,()=>.0065,i%2?0xfbe490:0xf2c44e,0,5,{flat:.6})}des(M,y+.004,6,0xf0962a,.07,4)},pour:['colas','De la courge… avec de la TOMME ? *Il goûte. Un très long silence.* … Ne le dis pas à Thibaud.']})
 recette12('chou_farci',{nom:'Chou farci, recousu',de:'aldric',note:'Farcir. Refermer. Ficeler au fil rouge. (Le fil est vert. Ne dis rien. O.)',mot:'Recousu main. On ne voit même pas la couture.',ing:{chou:1,miche:1},placard:'œufs, lard et ficelle',coupe:['chou','miche'],gout:['Dedans, c’est tout nu.','herbes'],teinte:0xb9a070,brins:[0xcfe3a0,0xc98a4a],
  table:M=>{assiette(M,0x2f7a3e);M.at(0,.088,0,.3,()=>chouM(M))},bouchee:M=>chouM(M),manger:['brioche',{e:1.10,fin:'chaud',mie:(x,y,z)=>bruit(Math.round(x*70),Math.round(y*70),Math.round(z*70))>.5?0xc98a5a:0xe8d6a0,miettes:[0xbcd98a,0xc98a5a],bouts:[[0,.082,0],[-.050,.030,-.005],[.02,.0,.03]],r:[.080,.098],vapeur:1,prises:[{p:[-.104,-.02,0],paume:[1,.1,0]},{p:[.104,-.02,0],paume:[-1,.1,0]}]}],pour:['pernelle','*Elle le mesure. Elle le coupe. De travers.* Tu vois ? Même rond, il penche. On va bien s’entendre.']})
 function chouM(M){O.tour(M,[[0,-.076],[.060,-.074],[.098,-.030],[.104,.012],[.082,.056],[.040,.078],[0,.082]],(v,h)=>mel(mel(0x9cbf72,0xdcecae,bosse(sin(h*3.5+v*4),.35)),0x4f7a3a,.35*bruit(Math.round(h*8),Math.round(v*14))),{n:42,m:4,onde:(h,v)=>.045*cos(h*7+v*5)*sin(v*PI)});for(const r of [0,PI/2])M.strand(Array.from({length:21},(_,i)=>{const h=i*tau/20,q=.107*pow(abs(sin(h)),.92)*Math.sign(sin(h));return [q*cos(r),.003+.082*cos(h),q*sin(r)]}),()=>.0032,0x2f8a4a,0,4);for(const s of [-1,1])M.strand([[0,.085,0],[s*.020,.102,.004],[s*.034,.092,.006],[s*.016,.086,.003]],()=>.0030,0x2f8a4a,0,4)}
 recette12('gratin',{nom:'Gratin de Jehanne',de:'jehanne',note:'Le plat est de moi. Il est presque droit. Le gratin, lui, a le droit d’être tordu.',mot:'Il accroche au fond. C’est le meilleur du monde, le fond.',ing:{chou:1,tomme:1},placard:'lait et chapelure',coupe:['chou','tomme'],gout:['Il est un peu carré.','creme'],teinte:0xf2e0a4,brins:[0xcfe3a0,0xfbe490],
  table:M=>{M.lathe(0,0,0,[[.112,0],[.130,.010],[.142,.056],[.150,.062],[.142,.066],[.132,.056],[0,.050]],0xb5593a,0,30);for(const s of [-1,1])M.strand([[s*.144,.050,-.026],[s*.172,.048,0],[s*.144,.050,.026]],()=>.008,0xb5593a,0,6);O.tour(M,[[0,.050],[.134,.050],[.130,.062],[.090,.068],[0,.070]],(v,h)=>mel(0xf2c04e,0x9a5420,clamp(bruit(Math.round(h*11),Math.round(v*13))*1.3-.35)),{n:36,m:3,onde:(h,v)=>v>.1&&v<.9?.03*cos(h*9+v*8):0});},
  bouchee:part(0xe0a03c,v=>v>.8?0xb8742c:v>.45?0xdcecae:0xfbecc0,{haut:.042,bas:-.030,cr:false}),manger:['tarte',{fin:'chaud',mie:0xf6e8b0,plein:(x,y)=>y<.045,vapeur:1}],pour:['garin','Hm. *Il racle le plat. Il racle encore.* C’est bien. … C’est bien.']})
 recette12('gateau_cousine',{nom:'Gâteau de la cousine',de:'colas',note:'C’était une cousine. Elle aurait voulu qu’on en reprenne.',mot:'Moelleux comme un dimanche sous l’édredon.',ing:{citrouille:2},placard:'farine, œufs et beurre',coupe:['courge'],gout:['Il fait la tête sans savoir pourquoi.','miel'],teinte:0xf0963a,brins:[0xec7a1e,0xf6e4b4],
  table:M=>{assiette(M,0xd9741e);gateau(M,0xc9782c,0xf0a04a,(M,y,R,ok)=>{for(let i=0;i<9;i++){const h=.75+i*.62;if(ok(h))M.at(R*.86*sin(h),y,-R*.86*cos(h),h,()=>{M.lathe(0,0,0,[[.013,0],[.011,.010],[.004,.018],[0,.021]],0xfff6e2,0,8)})}M.at(-.010,y,.030,0,()=>planter12?.grosse?planter12.grosse(M,0,-.002,0,.026,{c:0xec7a1e,n:22,m:7}):M.ball(0,.016,0,.026,.02,.026,0xec7a1e,0,10))})},
  bouchee:part(0xc9782c,v=>v>.46&&v<.60?0xfff2d8:0xf0a04a,{haut:.050,bas:-.030,cr:false}),manger:['tarte',{fin:'delice',mie:0xf6b464,miettes:[0xc9782c,0xf0a04a],plein:(x,y)=>y<.053}],pour:['thibaud','*Il ferme les yeux. Il ne sent rien. Il sourit quand même.* Dis-moi ce que ça sent. … Merci. C’est exactement ce que j’imaginais.']})
 recette12('graines',{nom:'Graines grillées',de:'basile',note:'Chut. *Elle dort.* On les grille doucement, et on lui en laisse neuf. Elle compte.',mot:'La Générale en avait compté cent. Il en manque. Elle te regarde.',ing:{tournesol:1},placard:'une pincée de sel',gout:['Elles chuchotent.','sel'],teinte:0xb98a50,brins:[0x3a2a20],
  table:M=>{linge(M,0xf4ead4,0xd9a02c);M.lathe(0,.006,0,[[.050,0],[.070,.018],[.082,.044],[.076,.046],[.060,.020],[0,.018]],0x9a6238,3,18);semis(26,.062,(x,z,i,r)=>grainM(M,x,.046-.006*hypot(x,z)/.06+.006*(i%2),z,r(6),1),11);for(const [x,z,h] of [[.115,.05,.4],[.122,-.02,2],[-.12,.06,1]])grainM(M,x,.011,z,h,1)},
  bouchee:M=>{for(const [x,y,z,h] of [[-.013,0,0,.3],[.013,.004,.006,2],[0,-.006,-.010,4]])grainM(M,x,y,z,h,1.5)},manger:['datte',{fin:'sel',miettes:[0x3a2a20,0xe8dcc0],e:1.2,dur:true}],pour:['guilhem','Des graines ! À la pièce, ça fait… *Il compte. Il en mange. Il recompte.* Plus rien. C’est mon plus beau stock.']})
 function grainM(M,x,y,z,h,s){M.at(x,y,z,h,()=>{M.ball(0,0,0,.0068*s,.0040*s,.0125*s,0x2f2620,0,8);for(const q of [-1,1])M.box(q*.0026*s,.0032*s,0,.0014*s,.0016*s,.017*s,0xe8dcc0,0,{rz:-q*.4})})}
 recette12('pain_soleil',{nom:'Pain du soleil',de:'aubry',note:'Pétrir. Laisser reposer la pâte. Moi aussi, je me repoZZZ',mot:'Un soleil dessus, un autre dedans. Les deux sont tordus.',ing:{tournesol:1},placard:'farine, levain et sel',gout:['Il n’ose pas lever.','sel'],teinte:0xf0dcae,brins:[0x3a2a20,0xf6e8c4],
  table:M=>{linge(M);M.at(0,.070,0,.5,()=>painS(M))},bouchee:M=>painS(M),manger:['brioche',{e:1.16,fin:'delice',mie:0xfaecc8,miettes:[0xc98640,0x2f2620,0xfaecc8],bouts:[[0,.074,0],[-.052,.030,-.005],[.02,0,.03]],r:[.084,.104],vapeur:.6,prises:[{p:[-.122,-.02,0],paume:[1,.1,0]},{p:[.122,-.02,0],paume:[-1,.1,0]}]}],pour:['perrine','*Elle le retourne. Elle voit le soleil tordu.* … Il t’a donné sa recette. À TOI. *Elle te serre très fort. Elle a de la farine partout. Toi aussi, maintenant.*']})
 function painS(M){O.tour(M,[[0,-.062],[.074,-.062],[.112,-.026],[.120,.008],[.100,.044],[.052,.066],[0,.072]],(v,h)=>{const n=bruit(Math.round(h*10),Math.round(v*22)),r=v>.62?bosse(sin(h*6),.30)*(1-(v-.62)/.38)*1.1:0;return mel(croute(.35+.45*n*.6+(v<.4?.25:0),v<.3?.2:0),0xf8e6bc,clamp(r))},{n:46,m:4,onde:(h,v)=>v>.6?.03*cos(h*12)*(1-v):0});semis(16,.050,(x,z,i,r)=>grainM(M,x*1.5,.072-.0030*(hypot(x,z)*30)**2*.9,z*1.5,r(6),.62),13)}

 // ==== De l'étal et du quai ======================================================================================================================
 recette12('pommes_four',{nom:'Pommes au règlement',de:'clarisse',note:'Article un : la pomme entre droite. Article deux : elle ressort ridée. Article trois : c’est normal.',mot:'Conforme. Très conforme. On en redemande, hors règlement.',ing:{pomme:2},placard:'miel, beurre et cannelle',gout:['Elles font la tête, au garde-à-vous.','miel'],teinte:0xe0a050,brins:[0xf2c65a],
  table:M=>{M.lathe(0,0,0,[[.080,0],[.120,.012],[.142,.034],[.134,.036],[.112,.018],[0,.012]],0x9a5a3a,0,26);M.disc(0,.016,0,.112,0xc9782c,0,22);for(const [x,z,s] of [[-.052,.020,1],[.052,.026,1.02],[.0,-.050,.96]])pommeM(M,x,.060,z,s)},
  bouchee:M=>pommeM(M,0,0,0,1.62),manger:['pomme',{prep:'flaire',eau:false,reste:undefined,fin:'chaud',mie:0xf8dc94,miettes:[0xf8dc94,0xc9552a],vapeur:1,bouts:[[0,.0,.084],[.075,0,-.043],[-.075,0,-.043]],r:[.066,.072],e:1.14}],pour:['garde1','*Elle en inspecte une. Ridée. Droite. Au garde-à-vous.* Repos. *Elle la mange.*']})
 recette12('compote',{nom:'Compote de Mathurine',de:'nine',note:'Je ne répète rien. Mais j’écris. Quand c’est mou, c’est prêt à consoler.',mot:'Elle a déjà consolé trois générations et un chat.',ing:{pomme:3},placard:'une pincée de cannelle',coupe:['pomme','pomme'],gout:['Elle fait la moue.','miel'],teinte:0xf0cf7a,brins:[0xf8e0a0,0xe0a850],
  garnir:(M,y)=>{for(let i=0;i<9;i++){const h=i*2.4,q=.075*sqrt((i+.5)/9);M.ball(q*sin(h),y+.002,q*cos(h),.030,.012,.026,i%2?0xf6dc90:0xeec868,0,8)}poudre(M,y+.013,14,.07,0x9a5426,9,.005);M.strand([[-.03,y+.016,.0],[.035,y+.018,.02]],()=>.005,0x7a4218,0,6)},pour:['tibere','« Il n’avait plus faim. Il en reprit. » *Il écrit. Puis il en reprend.*']})
 recette12('tarte_paix',{nom:'Tarte de la paix',de:'milo',note:'On coupe en deu. La plu grosse mouatié é pour la paix. La paix sé moi.',mot:'Deux moitiés égales. La deuxième est plus égale.',ing:{fraise:6},placard:'farine, beurre et crème',coupe:['fraise'],gout:['Les fraises boudent. Elles ont fait la guerre.','miel'],teinte:0xf6dcc0,brins:[0xd9261f,0xf6ecd0],
  table:M=>{assiette(M,0xc23a2c);tarte(M,0xf8e6bc,(M,y,R)=>{for(const [n,q] of [[10,.86],[6,.50],[1,0]])for(let i=0;i<n;i++){const h=i*tau/n+q;fraiseM(M,R*q*sin(h),y+.006,R*q*cos(h),1.02,true)}})},
  bouchee:part(0xf8e6bc,v=>v>.72?0xfff2d8:0xf2d694,{garnir:(M,x,y,z)=>fraiseM(M,x,y+.004,z,.98,true)}),manger:['tarte',{fin:'delice',mie:0xfff0c8,miettes:[0xc98640,0xd9261f]}],pour:['odile','*Elle compte les fraises.* Toutes du même rouge. *Elle s’essuie un œil.* C’est la poussière. De fraise.']})
 recette12('fraises_poivre',{nom:'Fraises au poivre',de:'brune',note:'Des fraises. Du poivre. Oui, du poivre. Fais-moi confiance, ou mets-toi en garde.',mot:'Douces. Puis plus du tout. Comme elle.',ing:{fraise:4},placard:'du poivre, et du courage',coupe:['fraise'],gout:['Trop sages. Elles dorment debout.','poivre'],teinte:0xe0909a,brins:[0xd9261f],
  garnir:(M,y)=>{semis(9,.088,(x,z,i)=>fraiseM(M,x,y+.008,z,1.05,i%3!==0),6);poudre(M,y+.018,16,.09,0x2a2220,12,.004);herbes(M,y+.014,3,.05)},manger:['soupe',{fin:'pique',vapeur:0}],pour:['sibylle','Du poivre. *Elle attend. Dix secondes.* Voilà. *Derrière elle, le crocodile éternue.*']})
 recette12('tartine',{nom:'Tartine du chapitre mille',de:'lison',note:'Chapitre mille : le héros a faim. Chapitre mille un : il en a partout.',mot:'Moustique n’en a pas eu. C’est faux : il en a sur le nez.',ing:{fraise:3,miche:1},placard:'sucre et beurre',coupe:['miche','fraise'],gout:['Elle gratte encore un peu.','creme'],teinte:0xc8262a,brins:[0xe0483a,0xa81a1e],
  table:M=>{planche(M);for(const [x,z,h] of [[-.070,.012,.2],[.072,-.006,-.25]])M.at(x,.040,z,h,()=>dalle(M,.070,.052,.013,tartM(3)),{rx:-PI/2});M.lathe(.0,.024,-.075,[[.026,0],[.030,.006],[.030,.040],[.024,.048],[0,.048]],0xc8262a,0,14);M.lathe(0,.070,-.075,[[.027,0],[.028,.008],[0,.010]],0xf4ead4,9,12)},
  bouchee:M=>dalle(M,.142,.098,.022,tartM(1,-1),{b:.8,relief:(x,y,f)=>f<0&&(x/.112)**2+(y/.074)**2<1?.007+.004*bruit(Math.round(x*30),Math.round(y*30)):0}),manger:['bretzel',{e:1.15,fin:'sel',mie:0xfbecc4,miettes:[0xc98640,0xc8262a],bouts:[[.055,.090,0],[-.060,.088,0],[0,-.01,0]],r:[.080,.090],vers:[[.55,0,0],[.55,0,0],[.42,0,0]],prises:[{p:[-.146,-.01,0],axe:[0,1,0]},{p:[.146,-.01,0],axe:[0,1,0]}]}],pour:['mahaut','De la confiture sur du pain ! Et ça ne me fait même pas éternuATCHOUM. … Ça, c’était la joie.']})
 function tartM(g,cote=1){return (x,y,f,q)=>f*cote>0&&q<.80&&!(q>.6&&bruit(Math.round(x*22),Math.round(y*22),g)>.55)?mel(0xc8202a,0x8a1016,.8*bruit(Math.round(x*46),Math.round(y*46),g)):f?mel(0xf6dfa8,0xe0b468,bruit(Math.round(x*60),Math.round(y*60),g)):mel(0xb8742c,0x7a4218,.35)}
 recette12('tarte_tomme',{nom:'Tarte qui chante',de:'perrine',note:'De la tomme, de la pâte, et l’on chante devant le four. Ça l’aide à dorer. Si, si !',mot:'La croûte chante, le fromage fait les chœurs.',ing:{tomme:2},placard:'farine, œufs et crème',coupe:['tomme'],gout:['Elle somnole au milieu.','poivre'],teinte:0xf6dc8a,brins:[0xfbe490,0xf2c860],
  table:M=>{assiette(M,0xd9a02c);tarte(M,0xe8b04a,(M,y,R)=>{semis(12,R*.86,(x,z,i,r)=>M.ball(x,y-.002,z,r(.014,.024),.006,r(.014,.022),i%3?0xf6d468:0xb8742c,0,8),3);herbes(M,y+.004,5,.08)},{haut:.036})},
  bouchee:part(0xe2a840,v=>v>.8?0xc9862e:0xfbe490,{haut:.022,garnir:(M,x,y,z,k,i)=>M.ball(x,y-.002,z,.020,.006,.018,i%2?0xf6d468:0xb8742c,0,8)}),manger:['tarte',{fin:'fort',mie:0xfbe490,miettes:[0xc98640,0xf6d468],plein:(x,y)=>y<.025,vapeur:.8}],pour:['garde2','*Il la mange sans se réveiller tout à fait.* Je rêvais de toi. Tu avais une tarte. … Ah.']})
 recette12('omelette',{nom:'Omelette du guet',de:'garde2',note:'On bat les œufs. On ferme les yeux. On sent quand c’est prêt. J’ai rêvé que c’était bon.',mot:'Elle s’est faite toute seule. C’est ce qu’il a rêvé.',ing:{tomme:1},placard:'œufs et beurre',gout:['Elle dort encore.','poivre'],teinte:0xf8d860,brins:[0xfbe490,0xffffff],
  table:M=>{assiette(M,0xd9a02c);M.at(0,.036,0,.35,()=>O.pain(M,.128,q=>.050*pow(max(0,1-pow(abs(q),2.4)),.5),(x,h)=>mel(0xf8d050,0xd98a2a,clamp(bruit(Math.round(x*50),Math.round(h*5))*.9-.25)),{nu:26,nv:20,plat:.5}));herbes(M,.066,9,.055)},
  bouchee:part(0xf4c444,v=>v>.8?0xe0a03c:0xfbe68a,{haut:.026,bas:-.020,cr:false,garnir:(M,x,y,z,k,i)=>{if((k+i)%2)M.sheet([[x,y,z],[x+.010,y+.002,z+.004],[x+.016,y,z+.012],[x+.004,y+.001,z+.010]],0x4f8a3a,0)}}),manger:['tarte',{fin:'dodo',mie:0xfbe68a,plein:(x,y)=>y<.029,vapeur:1}],pour:['basile','*La Générale regarde l’omelette. L’omelette regarde la Générale.* … Je la mange dehors. C’est plus poli.']})
 recette12('soupe_quai',{nom:'Soupe du quai',de:'rozenn',note:'TU LA FAIS CHANTER ! SI TU N’ENTENDS RIEN, C’EST QU’IL MANQUE UNE SARDINE !',mot:'Elle sent le port, et elle parle fort.',ing:{sardine:2,carotte:1},placard:'safran et gros sel',coupe:['carotte'],gout:['Elle est sortie sans son manteau.','herbes'],teinte:0xe08a3a,brins:[0xf08a2e,0xcfd8dc],
  garnir:(M,y)=>{rondelles(M,y,5,0xee7f22,.09,3);M.at(.036,y+.030,.006,.5,()=>{M.ball(0,-.010,0,.012,.036,.020,0x8a9aa8,0,10);M.sheet([[0,.020,0],[-.034,.056,.003],[-.006,.044,0],[.006,.044,0],[.034,.056,-.003]],0x6a7a88,0)},{rz:.2});M.at(-.028,y+.006,.040,2.7,()=>F.sardine(M),{s:.42,rx:-PI/2+.12});herbes(M,y+.004,5)},pour:['yann','*Il sourit avant même d’avoir goûté.* Maman la crie. Toi, tu la fais tout bas. C’est la même.']})
 recette12('dattes',{nom:'Dattes en habit',de:'safiya',note:'Quatre cent huitième histoire : une datte avait froid. On lui fit un manteau d’amandes. Fin.',mot:'Quatre cent huit histoires, et celle-ci se mange.',ing:{datte:2},placard:'amandes et fleur d’oranger',coupe:['datte'],gout:['Elles rêvent encore du désert.','poivre'],teinte:0xc98a4a,brins:[0x7a3a1a],
  table:M=>{assiette(M,0xdc9322);semis(7,.080,(x,z,i,r)=>dattM(M,x,.030,z,r(6),.92),4);dattM(M,.004,.052,-.004,.7,.92)},bouchee:M=>dattM(M,0,0,0,0,1.1),manger:['datte',{fin:'delice',miettes:[0x7a3a1a,0xf6e2b0],e:1.15}],pour:['maelle','Elles ont traversé trois mers. *Elle en mange une, debout, face au port.* Moi aussi. On se comprend.']})
 function dattM(M,x,y,z,h,s){M.at(x,y,z,h,()=>{M.ball(0,0,0,.046*s,.021*s,.022*s,0x7a3a1a,0,12,{shade:.2});M.ball(0,.010*s,0,.038*s,.016*s,.012*s,0xf4dca0,0,10);for(let i=-1;i<2;i++)M.ball(i*.020*s,.026*s,0,.009*s,.005*s,.006*s,0xb8742c,0,7,{ry:.6})})}
 recette12('brochettes',{nom:'Brochettes en garde',de:'ondine',note:'Un légume, une parade, un légume, une riposte. Et l’on salue avant de manger.',mot:'On la tient comme une épée. On la perd plus vite.',ing:{carotte:1,courge:1,tomme:1},placard:'huile et thym',coupe:['carotte','courge','tomme'],gout:['C’est tout nu, sur ce bâton.','herbes'],teinte:0xe0a040,brins:[0xf08a2e],
  table:M=>{planche(M);for(const [z,h] of [[-.040,.06],[.0,-.05],[.040,.03]])M.at(0,.046,z,h,()=>brocheM(M),{s:.62})},manger:['brochette',{morceaux:['b_carotte','b_courge','b_tomme','b_carotte'],miettes:[0xf08a2e,0xf6d468,0xe8902a]}],pour:['brune','*Elle la met en garde. Elle salue. Elle mange l’épée.* Enfin un duel que j’aime perdre.']})
 const pave=(M,a,b,c,ton)=>O.peau(M,16,10,(u,v)=>{const h=u*tau,w=(v-.5)*PI;return [a*signe(sin(w),.6),b*signe(cos(w),.55)*signe(cos(h),.7),c*signe(cos(w),.55)*signe(sin(h),.7)]},(u,v)=>ton(u,v),1)
 F.b_carotte=M=>pave(M,.026,.036,.036,(u,v)=>mel(0xf08a2e,0x8a3a10,bosse(sin(u*tau*2+v*5),.22)*.6));F.b_courge=M=>pave(M,.034,.040,.038,(u,v)=>mel(0xf6b44a,0x9a5418,bosse(sin(u*tau*2+v*6),.22)*.65));F.b_tomme=M=>pave(M,.030,.038,.036,(u,v)=>mel(0xfbe490,0xb06a22,bosse(sin(u*tau*2-v*5),.24)*.7))
 function brocheM(M){F.baton(M);['b_carotte','b_courge','b_tomme','b_carotte'].forEach((k,i)=>M.at(-.150+i*.072,0,0,0,()=>F[k](M),{rx:i*1.3}))}
 recette12('debout',{nom:'La soupe qui tient debout',de:'groslouis',note:'Tu plantes la cuillère. Si elle tombe, c’est de la tisane.',mot:'La cuillère tient. Toi aussi, maintenant.',ing:{carotte:2,courge:1,chou:1},placard:'pain dur et lard',coupe:['carotte','courge','chou'],gout:['Elle ronfle.','poivre'],teinte:0xb06a2e,brins:[0xf08a2e,0xe8902a,0xcfe3a0],
  garnir:(M,y)=>{des(M,y+.004,10,0xe8902a,.095,2,.026);rondelles(M,y+.006,6,0xee7f22,.09,5,1.1);rubans(M,y+.006,6,0xb6d67e);des(M,y+.006,4,0xc98a4a,.06,8,.028)},decor:M=>M.at(.018,.150,0,.4,()=>{M.strand([[0,-.05,0],[0,.05,0],[.004,.13,0]],()=>.0070,0xb98a58,3,7);M.ball(.006,.150,0,.014,.022,.008,0xc89a66,0,9)},{rz:.10}),pour:['goulven','*Il plante la cuillère. Elle tient. Il hoche la tête.* … *Il te fait de la place sur le banc.*']})
 recette12('lettres',{nom:'Potage à lettres',de:'tibere',note:'« Et le potage parla. » J’ai mis assez de lettres pour une phrase. À toi de remuer jusqu’à la bonne.',mot:'Au fond du bol, il restait trois lettres : F, I, N.',ing:{carotte:1,chou:1},placard:'un alphabet en pâte',coupe:['carotte'],gout:['Il a des choses à dire, mais tout bas.','sel'],teinte:0xb9602a,brins:[0xfbe9b8,0xf08a2e],
  garnir:(M,y)=>{'OYEZ'.split('').forEach((c,i)=>lettre(M,c,-.066+i*.044,y+.005,-.010+.010*(i%2),.12*(i-1.5),.037,0xfff4d6));semis(12,.10,(x,z,i,r)=>{if(abs(z)<.040&&abs(x)<.092)return;lettre(M,'FINAMEOYZ'[i%9],x,y+.003,z,r(6),.024,0xf8e2b0)},8);rondelles(M,y,4,0xee7f22,.098,9,.7)},pour:['aubin','*Il lit son bol, lettre à lettre.* « O… Y… E… » OYEZ ! IL Y A ÉCRIT OYEZ ! *Tout bas :* Tu l’as fait exprès ?']})
 recette12('caillou',{nom:'Soupe au caillou',de:'guilhem',note:'Prix du caillou : trois sous. C’est lui qui fait tout. Les légumes, c’est pour lui tenir compagnie.',mot:'Le meilleur, c’est le caillou. Il faut le rendre.',ing:{carotte:1,chou:1,courge:1},placard:'un caillou, en prêt',coupe:['carotte','chou','courge'],gout:['Un caillou tout nu, ça fait de la peine.','herbes'],teinte:0xc9a45a,brins:[0xf08a2e,0xcfe3a0,0xe8902a],
  garnir:(M,y)=>{M.ball(-.012,y+.006,.004,.048,.032,.040,0x8d8a86,2,13,{bump:.12});M.box(-.012,y+.036,.004,.012,.003,.012,0x9ad0e8,0,{ry:.7});rondelles(M,y,6,0xee7f22,.112,4);rubans(M,y,6,0xb6d67e,.112);des(M,y,5,0xe8902a,.11,6)},pour:['clarisse','*Elle pèse le caillou.* Réglementaire. *Elle goûte.* Le caillou reçoit un avertissement. Il est trop bon.']})
 recette12('bouillon',{nom:'Bouillon du héraut',de:'aubin',note:'OYEZ ! DE L’EAU ! UNE CAROTTE ! *Tout bas :* et un peu de sel, s’il te plaît.',mot:'Pour la voix. Et pour ceux qui n’en ont plus.',ing:{carotte:1},placard:'thym et laurier',coupe:['carotte'],gout:['Il annonce, mais tout bas.','sel'],teinte:0xe8b85a,brins:[0xf08a2e,0x4f8a3a],
  garnir:(M,y)=>{rondelles(M,y,6,0xee7f22,.088,7,.85);herbes(M,y,8,.10);M.sheet([[-.03,y+.003,.02],[.0,y+.006,.045],[.034,y+.003,.03],[.004,y+.005,.012]],0x4f7a3a,0)},pour:['aubry','*Il se réveille au milieu du bol.* Qui a parlé ? … C’est la carotte ? *Il finit. Il ne dort plus. Pendant onze minutes.*']})
 recette12('pomme_boire',{nom:'Pommes à boire',de:'anselme',note:'De mon temps, on en buvait un tonneau avant midi. Un grand tonneau. Enfin, un verre. Un grand verre.',mot:'Chaud, sucré, et un peu plus grand chaque fois qu’on en parle.',ing:{pomme:2},placard:'cannelle et girofle',coupe:['pomme'],gout:['Elle fait une drôle de tête.','miel'],teinte:0xd98a2a,brins:[0xf6dc90,0x7a4218],
  table:M=>{linge(M,0xf4ead4,0x8a2a2a);M.at(0,.112,0,.5,()=>{F.chope(M);M.disc(0,.072,0,.073,0xd98a2a,0,20);M.lathe(.02,.074,.01,[[.030,0],[.028,.004],[0,.005]],0xf8e0a0,0,12);M.strand([[-.03,.06,-.02],[-.05,.15,-.04]],()=>.006,0x8a4a22,3,6)})},manger:['jus',{liquide:[.073,.066,0xd98a2a],mousse:false,vapeur:1,fin:'chaud'}],pour:['ondine','*Elle lève la chope.* À toi. … Qui t’a appris ? Anselme ? *Elle boit.* Il disait qu’elle faisait un tonneau.']})

 // ==== Des boîtes à biscuits =========================================================================================================================
 recette12('sables',{nom:'Sablés à la lavande',de:'mahaut',note:'Une pincée de fleurs. Une seulATCHOUM. Bon. Deux.',mot:'Mauves, croquants, et à tes souhaits.',ing:{lavande:2},placard:'farine, beurre et sucre',gout:['Ils n’osent pas.','sel'],teinte:0xf0e0c0,brins:[0x7a4fc0,0xf6ecd0],
  table:M=>{assiette(M,0x7a5aa8);[[-.055,.03,.018,.1],[.050,.040,.018,.6],[.0,-.055,.018,1.2],[-.004,.008,.034,.4],[.060,-.030,.030,2]].forEach(([x,z,y,h],i)=>M.at(x,y+.004,z,h,()=>sableM(M,.80),{rx:-PI/2+.12*(i%2),rz:i}))},bouchee:M=>sableM(M,1.05),manger:['datte',{fin:'frisson',miettes:[0xf0d8a0,0x9a74d8],e:1,dur:true}],pour:['isaure','*Elle en pose un devant chaque heaume.* Ils font semblant de ne pas avoir faim. Ils sont bien élevés.']})
 function sableM(M,s){M.at(0,0,0,0,()=>{dalle(M,.046,.046,.0075,(x,y,f,q)=>f?mel(0xf6e0ac,0xd9a558,clamp(q*q*.9)):0xc98a3c,{nu:24});semis(7,.030,(x,y,i)=>{for(const f of [-1,1])M.ball(x,y,f*.0080,.0042,.0030,.0016,i%2?0x7a4fc0:0x9a74d8,0,5)},5)},{s})}
 recette12('petits_heaumes',{nom:'Petits heaumes',de:'isaure',note:'Vingt, bien rangés, sous un torchon. Bernard est le troisième. On ne mange pas Bernard.',mot:'Il en reste dix-neuf. Bernard va bien.',ing:{},placard:'farine, beurre et miel',gout:['Ils sont intimidés.','sel'],teinte:0xe8c890,brins:[0xf6e8c4],
  table:M=>{linge(M,0xf4ead4,0x2a5f9e);for(let j=0;j<2;j++)for(let i=0;i<4;i++)M.at(-.105+i*.070,.016,-.052+j*.104,.06*sin(i*3+j),()=>heaumeM(M,.42,true),{rx:-PI/2+.05});M.at(.010,.030,-.004,.4,()=>heaumeM(M,.42,true),{rx:-PI/2+.2})},
  bouchee:M=>heaumeM(M,1),manger:['epices',{fin:'delice',e:1.2,mie:0xe8b878,miettes:[0xd99a4a,0xfff8ea],bouts:[[0,.092,0],[-.034,.030,0],[0,-.02,0]],r:[.070,.078],plein:null,prises:[null,{p:[0,-.080,0],axe:[0,1,0]}],vapeur:.3}],pour:['groslouis','*Dans sa main, ils sont minuscules. Il en prend un par le cimier.* … J’peux pas. Il me regarde. *Il le range dans son bonnet.*']})
 function heaumeM(M,s,gros=false){M.at(0,0,0,0,()=>{const c=(x,y)=>mel(mel(0xe0a452,0xb06a28,clamp(bruit(Math.round(x*50),Math.round(y*50))*.9-.2)),0x8a4a1a,.12);dalle(M,.072,.078,.017,(x,y,f,q)=>f?c(x,y):0xb8742c,{b:.72,nu:gros?20:36,gros});for(const f of gros?[1]:[-1,1]){const g=(P,r=.0046,t=0xfff8ea)=>M.strand(P.map(([x,y])=>[x,y,f*.0175]),()=>r,t,0,gros?3:5);M.box(0,.018,f*.0170,.092,.013,.003,0x4a2412,0);g([[-.052,.030],[-.020,.034],[.020,.034],[.052,.030]]);g([[-.052,.006],[-.020,.002],[.020,.002],[.052,.006]]);g([[0,.070],[0,.036]]);g([[0,.0],[0,-.062]]);for(const q of [-1,1])for(let k=0;k<3;k++)M.ball(q*.026,-.018-.016*k,f*.0175,.0042,.0042,.0020,0x4a2412,0,gros?4:6)}
  for(let i=0;i<4;i++)M.ball(-.018+.012*i,.082+.010*sin(i*1.1),0,.012,.017,.012,i%2?0xc9782c:0xe0a452,0,gros?5:8)},{s})}
 recette12('biscuit_mer',{nom:'Biscuit de haute mer',de:'maelle',note:'Il a fait deux fois le tour du monde. On le trempe, ou on le garde comme tuile.',mot:'Tu as gagné. Mais il s’est bien battu.',ing:{},placard:'farine, eau et sel',gout:['Il fait sa tête de mer.','miel'],teinte:0xeedcb4,brins:[0xf6ecd0],
  table:M=>{linge(M,0xeadfc2,0x2f3f6f);for(let i=0;i<5;i++)M.at(.010*sin(i*2),.020+i*.021,.008*cos(i*3),i*.5,()=>biscM(M,.72,i<4?2:1),{rx:-PI/2});M.at(.105,.055,.035,.3,()=>biscM(M,.72,1),{rz:.3,rx:-.25})},bouchee:M=>biscM(M,1.12),manger:['epices',{fin:'dents',e:1.18,mie:0xf0dcae,miettes:[0xe8cf98,0xfff8ea],bouts:[[0,.082,0],[-.040,.020,0],[0,-.03,0]],r:[.050,.062],plein:null,prises:[null,{p:[0,-.084,0],axe:[0,1,0]}],vapeur:0}],pour:['jehanne','*Elle tape dessus. Il sonne. Elle tape plus fort.* Il ne casse pas. *Elle le regarde comme on regarde un ami.*']})
 function biscM(M,s,gros=0){M.at(0,0,0,0,()=>{dalle(M,.074,.074,.0125,(x,y,f,q)=>f?mel(0xf0dcae,0xc99a56,clamp(q**3*.8+.35*bruit(Math.round(x*40),Math.round(y*40)))):0xc99a56,{b:.62,nu:gros?22:36,gros:!!gros});for(const f of gros>1?[]:[-1,1])for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(abs(i)+abs(j)<4)M.ball(i*.024,j*.024,f*.0122,.0034,.0034,.0012,0x8a5a2a,0,gros?4:5)},{s})}
 recette12('noeuds',{nom:'Petits nœuds au beurre',de:'yann',note:'Une boucle, un tour, et l’on serre doucement. Comme pour broder. Pardon si c’est trop joli.',mot:'On défait le nœud avec les dents. C’est permis.',ing:{},placard:'farine, beurre et lait',gout:['Ils rougissent sans rien dire.','sel'],teinte:0xf4e4bc,brins:[0xfbe28a],
  table:M=>{linge(M,0xeadfc2,0x3a6fb0);for(const [x,z,h] of [[-.075,.040,.2],[.070,.050,1.4],[-.010,-.050,2.6],[.095,-.040,.9]])M.at(x,.034,z,h,()=>noeudM(M,true),{s:.46});M.at(.004,.072,.012,.5,()=>noeudM(M,true),{s:.46})},
  bouchee:M=>noeudM(M),manger:['brioche',{e:1.05,fin:'delice',mie:0xfdeab0,miettes:[0xe0a040,0xfdeab0],bouts:[[0,.060,0],[-.050,.020,-.005],[.02,0,.03]],r:[.076,.094],vapeur:.5,prises:[{p:[-.118,-.01,0],paume:[1,.1,0]},{p:[.118,-.01,0],paume:[-1,.1,0]}]}],pour:['aldric','*Il suit le nœud du doigt.* C’est du travail de brodeur. De quelle couleur est le beurre ? … Jaune. C’est ce que je pensais. *Il est très fier.*']})
 function noeudM(M,gros=false){O.tour(M,[[0,-.056],[.070,-.054],[.106,-.018],[.108,.010],[.078,.040],[0,.050]],(v,h)=>croute(.18+.35*bruit(Math.round(h*10),Math.round(v*16)),v<.3?.2:0),{n:gros?20:34,m:gros?2:3});const P=[],K=gros?28:44;for(let i=0;i<=K;i++){const h=i/K*tau;P.push([(.052+.034*cos(3*h))*sin(2*h)*1.05,.038+.018*sin(3*h)-.10*((.052+.034*cos(3*h))/.1)**2*.18,(.052+.034*cos(3*h))*cos(2*h)*1.05])}M.strand(P,()=>.0235,0xe8ae58,0,gros?6:8,{shade:.18})}
 recette12('gaufres',{nom:'Gaufres de la forge',de:'garin',note:'Hm. Le fer, c’est moi. Le motif, c’est… un motif.',mot:'Il y a un poème imprimé dedans. Mange-le avant que Garin te voie le lire.',ing:{},placard:'farine, œufs et beurre',gout:['Elle est bourrue.','miel'],teinte:0xf6dfa0,brins:[0xfbe9b8],
  table:M=>{assiette(M,0x3d4350);for(let i=0;i<3;i++)M.at(.010*(i-1),.022+i*.021,.006*(i%2),i*.5,()=>gaufreM(M,.66),{rx:-PI/2});poudre(M,.076,16,.060,0xfffaf0,7);M.box(.012,.080,.006,.022,.012,.020,0xfbe28a,0,{ry:.6,soft:.5})},bouchee:M=>gaufreM(M,1),manger:['bretzel',{e:1.14,fin:'songe',mie:0xfbe9b8,miettes:[0xe0a040,0xfffaf0],bouts:[[.050,.108,0],[-.056,.104,0],[0,-.01,0]],r:[.078,.090],vers:[[.55,0,0],[.55,0,0],[.42,0,0]],vapeur:.8,prises:[{p:[-.128,-.01,0],axe:[0,1,0]},{p:[.128,-.01,0],axe:[0,1,0]}]}],pour:['florimond','*Il lit la gaufre.* Mais… ça rime ! « Enclume » avec… « plume » ! Qui a écrit ça ? … Personne ? *Il mange la preuve.*']})
 function gaufreM(M,s){M.at(0,0,0,0,()=>{dalle(M,.122,.116,.0115,(x,y,f,q)=>f?mel(0xe0a448,0x9a5a20,clamp(bruit(Math.round(x*40),Math.round(y*40))*.7-.05)):0xc98a3c,{nu:40});for(const f of [-1,1])for(let i=-3;i<=3;i++){const a=i*.034,l=sqrt(max(0,.108*.108-a*a));for(const v of [0,1])M.box(v?0:a,v?a:0,f*.0145,v?l*2:.0085,v?.0085:l*2,.008,mel(0xeab458,0xb8742c,.2+.3*(i&1)),0,{soft:.4,skip:f>0?'f':'b'})}},{s})}
 recette12('rimes',{nom:'Bouchées à rimes',de:'florimond',note:'Rondes comme un heaume, douces comme un… Attends. Je l’avais.',mot:'Douces comme un poème, et parfumées au… Tiens, il n’en reste plus.',ing:{coing:1},placard:'amandes et sucre',coupe:['coing'],gout:['Il leur manque un petit habit. Vert, peut-être.','herbes'],teinte:0xf0a24a,brins:[0xf08a28,0xfffaf0],
  table:M=>{assiette(M,0x8a4a9e);semis(8,.082,(x,z,i)=>rimeM(M,x,.040,z,i,.72),3);rimeM(M,0,.078,0,1,.72)},bouchee:M=>rimeM(M,0,0,0,0,1.05),manger:['coing',{fin:'songe',miettes:[0xf0a24a,0xfffaf0,0x8fb04e],e:1.05}],pour:['safiya','*Elle en goûte une. Elle attend la fin.* Il en manque une, n’est-ce pas ? *Elle sourit.* Il en manque toujours une.']})
 function rimeM(M,x,y,z,i,s){const c=[0xf0a24a,0xf6d0dc,0xcfe0a0][i%3];M.at(x,y,z,i,()=>{M.ball(0,0,0,.040*s,.036*s,.040*s,c,0,14,{shade:.15});semis(12,.034,(u,v,k)=>{const q=hypot(u,v)/.036;if(q<1)M.box(u*s,.036*s*sqrt(1-q*q)*1.0+.001,v*s,.0050*s,.0050*s,.0050*s,k%3?0xfffaf0:0x8fb04e,0,{ry:k})},i+2)})}
 // La dernière : quand tout le monde t'a confié la sienne.
 recette12('gateau_place',{nom:'Le gâteau de la place',de:'ville',note:'Chacun a mis quelque chose. Quelqu’un a mis un bouton. Signé : tout le monde.',mot:'On y reconnaît chacun. Attention au bouton.',ing:{citrouille:1,pomme:1,fraise:2,datte:1},placard:'tout ce que les voisins ont apporté',coupe:['pomme','datte','fraise'],gout:['Il y a trop de monde. On ne s’entend plus. Il faudrait l’adoucir.','creme'],teinte:0xf2c890,brins:[0xd9261f,0xec7a1e,0x7a3a1a,0xf6dc90],
  table:M=>{assiette(M,0xa8241e);gateau(M,0xf8ead0,0xe8a858,(M,y,R,ok)=>{for(let i=0;i<12;i++){const h=.70+i*.47;if(!ok(h))continue;const x=R*.84*sin(h),z=-R*.84*cos(h);i%3===0?fraiseM(M,x,y+.010,z,.8):i%3===1?M.ball(x,y+.008,z,.013,.010,.013,0xf0a24a,0,8):M.ball(x,y+.008,z,.016,.008,.009,0x7a3a1a,0,8,{ry:h})}M.at(-.018,y+.003,.022,.5,()=>{M.lathe(0,0,0,[[.019,0],[.020,.003],[.016,.005],[.014,.0035],[0,.0035]],0x8a3f9c,0,14);for(const a of [-1,1])for(const b of [-1,1])M.ball(a*.005,.0036,b*.005,.0018,.0010,.0018,0x1c1018,0,5)});for(const [x,z,c] of [[.03,.05,0xb52a2a],[-.06,.045,0x24407e],[-.05,-.03,0xf0c04a]])if(ok(atan2(x,-z)))M.at(x,y,z,x*30,()=>{M.box(0,.024,0,.0020,.048,.0020,0x8a5a36,3);M.sheet([[0,.047,0],[.024,.038,.001],[0,.029,0]],c,9)})},{h:.074})},
  bouchee:part(0xf8ead0,v=>v>.46&&v<.60?0xfff2d8:0xe8a858,{haut:.056,bas:-.034,cr:false,garnir:(M,x,y,z,k,i)=>{if(k>1)(k+i)%2?fraiseM(M,x,y+.006,z,.8,true):M.ball(x,y+.006,z,.013,.009,.013,0xf0a24a,0,8)}}),manger:['tarte',{fin:'delice',mie:0xf2c078,miettes:[0xf8ead0,0xd9261f,0xe8a858],plein:(x,y)=>y<.059}],pour:['martin','C’est pour… moi ? Tout… tout le monde a mis quelque chose ? *Il cherche. Il trouve.* Un bouton. … *Il le garde dans sa main, très fort.*']})
 // ==== Les gestes de chacun, dans l'ordre, puis les trois touches que l'on pose avant de servir ; le fanion vient toujours en dernier. ==========================================
 const fiches13={
  soupe:['coupe remue sale dresse','croutons creme persil'],crepes:['remue saute dresse','miel baies sucre'],pain_perdu:['coupe saute dresse','creme baies sucre'],
  tisane_lavande:['remue sale dresse','lavande miel fleur'],puree:['coupe remue sale dresse','beurre persil fleur'],soupe_chou:['coupe remue sale dresse','lard croutons persil'],
  veloute:['coupe remue sale dresse','creme graines persil'],fondue:['coupe remue sale dresse','tomme croutons persil'],chou_farci:['coupe petrit dore dresse','thym persil fleur'],
  gratin:['coupe sale dore dresse','tomme thym persil'],gateau_cousine:['coupe remue dore dresse','noix sucre fleur'],graines:['saute sale dresse','thym baies fleur'],
  pain_soleil:['petrit dore dresse','beurre graines fleur'],pommes_four:['sale dore dresse','cannelle noix miel'],compote:['coupe remue sale dresse','creme noix cannelle'],
  tarte_paix:['petrit coupe dore dresse','creme menthe sucre'],fraises_poivre:['coupe sale dresse','creme menthe fleur'],tartine:['coupe remue dresse','beurre fraise menthe'],
  tarte_tomme:['petrit coupe dore dresse','tomme thym fleur'],omelette:['remue saute sale dresse','tomme persil fleur'],soupe_quai:['coupe remue sale dresse','croutons creme persil'],
  dattes:['coupe petrit dresse','noix miel fleur'],brochettes:['coupe sale dore dresse','baies thym persil'],debout:['coupe remue sale dresse','lard croutons persil'],
  lettres:['coupe remue sale dresse','tomme creme persil'],caillou:['coupe remue sale dresse','croutons fleur persil'],bouillon:['coupe remue sale dresse','croutons thym persil'],
  pomme_boire:['coupe remue sale dresse','miel cannelle menthe'],sables:['petrit dore dresse','lavande sucre fleur'],petits_heaumes:['petrit dore dresse','miel baies sucre'],
  biscuit_mer:['petrit sale dore dresse','beurre miel thym'],noeuds:['petrit dore dresse','beurre miel sucre'],gaufres:['remue dore dresse','creme baies sucre'],
  rimes:['coupe petrit dresse','menthe fleur sucre'],gateau_place:['coupe petrit sale dore dresse','baies noix fleur']}
 for(const k in recettes12){const [p,t9]=fiches13[k];recettes12[k].pas=p.split(' ');recettes12[k].touches=t9.split(' ')}
 recettes12.tisane_lavande.verse='tasse';recettes12.pomme_boire.verse='chope' // on les sert à la louche, eux aussi
 // Un bol se montre plein, garni de ce qui flotte ; les autres ont déjà leur table.
 for(const k in recettes12){const o=recettes12[k];if(!o.table){o.table=M=>{bol(M,o.teinte,o.garnir);o.decor?.(M)};o.bol=true}if(o.bouchee)bouche(k,o.bouchee)}
}
//@@
