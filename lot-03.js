// Les Heaumes : 13 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ ville.js
'use strict'
const zones=[
 {k:'passage',x0:-1.12,x1:1.12,z0:17.4,z1:30.6,roof:3.7,m:.18,name:'Passage des Vainqueurs'},
 {k:'parvis',x0:-7.6,x1:7.6,z0:30.4,z1:35.72,m:.5,name:'Parvis de l\u2019Arène'},
 {k:'rue',curve:true,w:2.3,z0:35.4,z1:51.6,m:.2,name:'Rue des Bannières'},
 {k:'place',x:square.x,z:square.z,r:square.r,m:.5,name:'Place du Premier-Duel'},
 {k:'descente',x0:14.5,x1:29.4,z0:64.7,z1:69.3,m:.35,name:'Descente du Port'},
 {k:'quai',x0:28.7,x1:35,z0:50,z1:86,m:.4,sea:true,name:'Quai des Mouettes'},
 {k:'ponton',x0:34.4,x1:47.4,z0:74.9,z1:77.1,m:9,name:'Ponton des Pêcheurs'},
 {k:'bout',x0:47,x1:51.4,z0:74,z1:78,m:9,name:'Ponton des Pêcheurs'},
 {k:'allee',x0:-29,x1:-14.5,z0:64.8,z1:69.2,m:.7,name:'Allée des Tilleuls'},
 {k:'lices',x0:-49.2,x1:-28.7,z0:54.6,z1:81.7,m:3,name:'Les Lices'}]
let gulls=null
const floorMod=(a,b)=>((a%b)+b)%b
let lightPools=null
const seule29=(L,x,z,i)=>1/(1+1.15*L.reduce((s,q,j)=>s+(j===i?0:max(0,1-hypot(q[0]-x,q[1]-z)/4.2)),0))
let started=false
const chantier29={file:[],ouvert:false,a(f){if(this.ouvert)f();else this.file.push(f)},ouvrir(){this.ouvert=true;for(const f of this.file.splice(0))f()}}
function workshop(budget){
 if(!started){started=true;chantier29.ouvrir();if(layered)works.unshift(...grains().steps)}
 const from=typeof performance==='object'?performance.now():0
 while(works.length){works.shift()();if(budget&&performance.now()-from>budget)return false}
 return true
}
function buildBirds(){
 construitVoliere()
 if(!R.software)return
 const q=new T.Group();egg(q,0,0,0,.09,.075,.26,0xffffff,8);egg(q,0,.05,-.24,.06,.06,.07,0xffffff,8);cyl(q,0,.04,-.33,.002,.07,0xf0a03c,5,.016).rotation.x=-PI/2;for(const s of [-1,1]){const w=box(q,s*.34,.03,-.02,.56,.02,.17,0xf4f7fb);w.rotation.z=s*.24;const e=box(q,s*.72,.0,.0,.3,.018,.11,0x59627a);e.rotation.z=-s*.3}
 batch(q);gulls=new T.InstancedMesh(q.children[0].geometry,q.children[0].material,9);gulls.frustumCulled=false;town.add(gulls)
}
const finitions=[()=>{buildBirds();moities()},poseReperes]
function buildTown(){workshop(0);while(finitions.length)finitions.shift()()}
function poseReperes(){
 if(!R.software){
  const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#ffcf7a');r.addColorStop(.5,'#ffb95a66');r.addColorStop(1,'#ffcf7a00');g.fillStyle=r;g.fillRect(0,0,64,64)
  const low=pools.filter(p=>p[2]<3.6)
  lightPools=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending}),low.length)
  const o=new T.Object3D();low.forEach(([x,z],i)=>{o.position.set(x,ground(x,z)+.045,z);o.rotation.z=Math.atan((ground(x+1.5,z)-ground(x-1.5,z))/3);o.scale.set(6,1,6);o.updateMatrix();lightPools.setMatrixAt(i,o.matrix);const k=seule29(low,x,z,i);lightPools.setColorAt(i,new T.Color(k,k,k))});lightPools.frustumCulled=false;town.add(lightPools)
 }
 const lieux=[...shops,...doors],pose=g=>{ring(g,0,0,.95,.09,0xffd97a,.05);ring(g,0,0,.72,.04,0xfff3d0,.054)}
 if(R.software)for(const s of lieux){const g=group(town,s.x,ground(s.x,s.z),s.z);pose(g);s.mark=g}
 else{
  const or=new T.MeshBasicMaterial({vertexColors:true}),P=[],K=[],I=[],brun=new T.Color(0x4a2a12),dore=new T.Color(0xf0b23c),clair=new T.Color(0xffdf93)
  const bande=(r0,r1,c,y)=>{const o=P.length/3,n=64;for(let i=0;i<=n;i++){const h=i*tau/n;for(const r of [r0,r1]){P.push(r*cos(h),y,r*sin(h));K.push(c.r,c.g,c.b)}if(i<n){const e=o+i*2;I.push(e,e+2,e+1,e+1,e+2,e+3)}}}
  const losange=(h,k,c,y)=>{const o=P.length/3,x=.935*cos(h),z=.935*sin(h);for(const [u,v] of [[1.25,0],[0,1],[-1.25,0],[0,-1]]){P.push(x+k*(u*cos(h)-v*sin(h)),y,z+k*(u*sin(h)+v*cos(h)));K.push(c.r,c.g,c.b)}I.push(o,o+2,o+1,o,o+3,o+2)}
  bande(.895,.975,brun,.050);bande(.912,.958,dore,.053);for(let q=0;q<4;q++){const h=q*PI/2;losange(h,.095,brun,.056);losange(h,.068,dore,.059);losange(h,.030,clair,.062)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I)
  reperes=new T.InstancedMesh(g,or,12);reperes.frustumCulled=false;reperes.count=0;town.add(reperes);for(const s of lieux)s.sol=ground(s.x,s.z)
 }
 town.traverse(o=>{if(o.isMesh)o.userData.scenery=true})
}
const dansTrait=(P,x,z)=>{let s=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const p=P[i],q=P[j],b=p[1],d=q[1];if(b>z!==d>z&&x<(q[0]-p[0])*(z-b)/(d-b)+p[0])s=!s}return s}
let traitX=0,traitZ=0
const ecartTrait=(P,x,z)=>{let D=1e18;for(let i=0,j=P.length-1;i<P.length;j=i++){const m=P[j],n=P[i],a=m[0],b=m[1],dx=n[0]-a,dz=n[1]-b,u=clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)),p=a+u*dx,q=b+u*dz,e=(p-x)*(p-x)+(q-z)*(q-z);if(e<D){D=e;traitX=p;traitZ=q}}return sqrt(D)},auTrait=(P,x,z)=>{const D=ecartTrait(P,x,z);return [traitX,traitZ,D]}
const closestIn=(q,x,z)=>q.poly?dansTrait(q.poly,x,z)?[x,z]:auTrait(q.poly,x,z):q.c!==undefined?(()=>{const dx=x-q.x,dz=z-q.z,u=clamp(dx*q.c-dz*q.s,-q.w,q.w),v=clamp(dx*q.s+dz*q.c,-q.d,q.d);return [q.x+u*q.c+v*q.s,q.z-u*q.s+v*q.c]})():q.r?(()=>{const L=hypot(x-q.x,z-q.z)/q.r;return L<=1?[x,z]:[q.x+(x-q.x)/L,q.z+(z-q.z)/L]})():(()=>{const Z=clamp(z,q.z0,q.z1),c=q.curve?mid(Z):0;return [clamp(x,q.curve?c-q.w:q.x0,q.curve?c+q.w:q.x1),Z]})()
const inside=(q,x,z,m=0)=>q.poly?dansTrait(q.poly,x,z)?m>=0||ecartTrait(q.poly,x,z)>=-m:m>0&&ecartTrait(q.poly,x,z)<=m:q.c!==undefined?abs((x-q.x)*q.c-(z-q.z)*q.s)<=q.w+m&&abs((x-q.x)*q.s+(z-q.z)*q.c)<=q.d+m:q.r?hypot(x-q.x,z-q.z)<=q.r+m:z>=q.z0-m&&z<=q.z1+m&&(q.curve?abs(x-mid(clamp(z,q.z0,q.z1)))<=q.w+m:x>=q.x0-m&&x<=q.x1+m)
function settle(p,r=.42){
 for(let k=0,mu=true;mu&&k<5;k++){mu=false
  for(const s of pres(p.x,p.z)){if(s.mou&&r>.4)continue;const R=(s.r||s.w+s.d)+r;if(abs(p.x-s.x)<R&&abs(p.z-s.z)<R&&horsDe(s,p,r))mu=true}}
 if(!lieuEn(p.x,p.z,0)){
  let best=null,gap=1e9;for(const q of zones){const [x,z]=closestIn(q,p.x,p.z),d=hypot(x-p.x,z-p.z);if(d<gap){gap=d;best=[x,z]}}
  [p.x,p.z]=best
 }
 return p
}
const auvents=[{x:-38.2,z:68,c:1,s:0,w:1.5,d:1.5,y0:.3,y1:2.7}]
function clearView(x,z,y,e=0){
 if(z>18.6&&z<21&&abs(x)>.98-e*.5&&abs(x)<1.8)return false
 if(x*x+z*z<404)return true
 if(z>46.6&&z<50.2&&abs(x)<3.2&&y>3.9)return false
 if(abs(x-17.4)<.9&&abs(z-67)<2.7&&y>4)return false
 if(!(x>35&&x<60&&z>44&&z<95)){const L=lieuxPres(x,z);let dedans=false;for(let i=0;i<L.length;i++){const q=L[i];if((!q.roof||y<q.roof)&&inside(q,x,z,q.m-e)){dedans=true;break}}if(!dedans)return false}
 for(const q of auvents)if(y>q.y0&&y<q.y1){const X=x-q.x,Z=z-q.z;if(abs(X*q.c-Z*q.s)<(q.w||1.72)+e&&abs(X*q.s+Z*q.c+(q.w?0:.17))<(q.d||1.12)+e)return false}
 const h=y-ground(x,z),E=.1+e,D=E+(h>4.7?.8:h>2.3?.42:0)
 for(const s of pres(x,z)){if(!s.tall)continue;const m=min(s.w||0,s.d||0)>1.2?D:E;if(s.c!==undefined?touche14(s,x,z,m):s.r?hypot(x-s.x,z-s.z)<(s.view||s.r)+m:abs(x-s.x)<s.w+m&&abs(z-s.z)<s.d+m)return false}
 return true
}
const entretien={haut:0}
let here={x:0,z:0},outside=false,gate=0,nearShop=null,nearDoor=null,sheet=null,speech=null,reach=7,ambience=0,greeted=-9,builtTown=false,shift=0
const horsLice9=p=>p.z>19.4||hypot(p.x,p.z)>26
function setOutside(v){
 outside=v;const on=roam.active;if(!on){backdrop.position.set(0,0,0);lointainArene();for(const g of backdrop.children)g.visible=g!==vista;for(const w of walls)w.visible=true}
 world.fog.near=on?30:20;world.fog.far=on?104:78;R.invalidate?.()
}
const sight={porte:'arene rue pont hotel coeur nord est ouest fond bourg large',tout:'pont hotel coeur nord sud est ouest fond mer large allee lices',quai:'hotel mer front quai large fond',ponton:'hotel sud mer front quai large fond'}
let kept=null,high=0;const focus={x:0,y:0,z:0}
function direct(d){
 const s=sheet?null:speech?.shot||pastime?.shot||roam.plan19?.()
 if(s){kept??={zoom,pitch};const k=min(1,d*(s.k||3.6));if(!fingers.size){yaw+=angleDiff(s.yaw,yaw)*k;pitch=mix(pitch,s.pitch,k)}zoom=mix(zoom,s.zoom,k);for(const q of 'xyz')focus[q]=mix(focus[q],s[q]||0,k)}
 else{const k=min(1,d*4.5);for(const q of 'xyz')focus[q]=mix(focus[q],0,k);if(kept&&!sheet){if(fingers.size>1)kept=null;else{zoom=mix(zoom,kept.zoom,k);pitch=mix(pitch,kept.pitch,k);if(abs(zoom-kept.zoom)<.03)kept=null}}if(typeof pecheur==='object')pecheur.revient?.(d)}
}
let seen=''
function lookAround(){
 const q=lieuEn(here.x,here.z)||zones[horsLice9(here)?3:0];let list=enVue(q.k,here.x,here.z)
 if(q.room)list=q.k;if(list===seen)return
 seen=list;const on=new Set(((q.room?'':'sol ')+'peuple '+list).split(' '))
 for(const o of town.children)
 {const q=o.userData.part||o.userData.q;if(q)o.visible=on.has(q)}
}
const placeName=()=>here.z<19.5&&abs(here.x)<21?'Arène de Heaumebourg':(lieuEn(here.x,here.z)||zones[3]).name
roam={active:false,
 enter(){
  if(roam.active)return
  if(!builtTown){buildTown();builtTown=true;scatter()}
  closing=0;ended=false;paused=false;hitStop=0;roam.active=true;relief=(X,Z)=>{const p=toTown(X,Z);return horsLice9(p)?ground(p.x,p.z):undefined};clearInput();$('#finish').hidden=true;$('#take').hidden=true
  if(a.outfit!=='armure')wear(a,'armure',true)
  Object.assign(a,{k:'',u:0,air:null,carry:null,loot:null,alt:0,force:0,block:0,guarding:false,flash:0,tenue:1,hp:maxHP,armed:false,wobble:0,tuck:0,balance:0})
  raiseLayout('all');a.floor=level(a.x,a.z);for(const l of a.legs){l.px=null;l.swing=null}
  Object.assign(b,{k:'',u:0,air:null,carry:null,x:-60*gS,z:-60*gC,floor:0});for(const o of [b.shadow,b.accents.stars,b.accents.swipe,throwGuide])o.visible=false
  b.root.position.set(b.x,-40,b.z)
  for(const o of barrels){o.floor=level(o.x,o.z);Object.assign(o,{state:'ground',y:o.floor+.48,spent:true});o.root.position.set(o.x,o.floor,o.z);o.bar.position.y=.48}
  a.accents.stars.visible=a.accents.swipe.visible=false
  undress(b);redress();town.visible=true;seen='';Object.assign(lens,{x:0,y:0,z:0,fov:0,tempo:1})
  here=toTown(a.x,a.z);setOutside(false);reach=zoom;yaw=gateAngle+PI;pitch=.16;zoom=7.06
  document.body?.classList.add('town');if(track)track.volume=.26
  if(!(typeof aisance==='object'&&aisance.clos22))say('La porte de la ville est ouverte',2.4);updateHud();townHud();signal('town',{open:true})
 },
 leave(){
  if(!roam.active)return
  pastime?.end();hush();goal=null;closeSheet();leaveRoom(true);dismount(a,true);kept=null;high=0;Object.assign(focus,{x:0,y:0,z:0});roam.active=false;relief=null;town.visible=false;setOutside(false);lens.night=0;shine.value=1
  gate=0;swingGate();b.shadow.visible=true;for(const p of [a,b]){p.accents.lamp.position.set(0,1,-1.03);p.accents.lamp.decay=2}
  a.calm=a.salute=0;camera.clearViewOffset?.();shift=0;document.body?.classList.remove('town');if(track)track.volume=.48
  signal('town',{open:false})
 },
 key(k){
  if(k==='salute'||k==='grip'){a.salute=1.1;greeted=t;foley(900,1300,.2,.08);signal('salute',{});return}
  if(k==='arena'){reset();return}
  if(k==='ride'){ride();return}
  if(['act','take','hit'].includes(k)){if(sheet)return;if(speech&&!pastime){$('#talkRow').firstChild?.click?.();return}if(pastime){pastime.key('act');return}if(nearShop)openSheet(nearShop);else if(nearDoor)nearDoor.open?.();else if(talkTo){talk(talkTo)}else if(guestNear)roam.meet?.(guestNear)}
 },
 step(d){
  here=toTown(a.x,a.z);const X0=here.x,Z0=here.z;gate=mix(gate,here.z<43&&!(typeof aisance==='object'&&aisance.porte22)?1:0,min(1,d*2.6));if(here.z>43&&gate<.004)gate=0;swingGate()
  const input=passe?pasDePorte():manche8();let speed=!passe&&(sheet||pastime||speech||veiled)?0:input.strength*(roomNow?4.4:5.9);a.prevX=a.x;a.prevZ=a.z;const was=a.h
  if(roam.pep&&!a.ride)speed*=roam.pep
  if(a.ride&&!pastime){
   const r=a.ride,fige=speed&&hypot(X0-(r.X??9e9),Z0-(r.Z??0))<.012;r.X=X0;r.Z=Z0;r.coince=fige?(r.coince||0)+d:0;if(r.coince>.28){r.recule=.42;r.v=0}
   if(r.recule>0){r.recule-=d;r.coince=0;r.v=-2.1;move(a,a.h+PI,2.1*d);speed=1.4}else speed=steerRide(input.dir,speed,d)
   const p=toTown(a.x-sin(a.h)*.95,a.z-cos(a.h)*.95),q={...p};if(horsLice9(p)){settle(q,.3);const w=toWorld(q.x,q.z),o=toWorld(p.x,p.z),k=min(1,.14/max(.001,hypot(w.x-o.x,w.z-o.z)));a.x+=(w.x-o.x)*k;a.z+=(w.z-o.z)*k}
   if(here.z<29.5&&abs(here.x)<4.2){dismount(a);say('On entre dans l\u2019arène à pied',1.8)}
  }else if(speed){a.h+=angleDiff(input.dir,a.h)*(1-Math.exp(-d*11));move(a,input.dir,speed*d*clamp(1.15-abs(angleDiff(input.dir,a.h))*.4,.35,1))}
  a.calm=mix(a.calm,a.armed?0:1,min(1,d*6));a.salute=max(0,a.salute-d)
  const at=toTown(a.x,a.z)
  if(at.z>18&&abs(at.x)<1.7||horsLice9(at)){const p=settle(at,a.ride?.6:.42),m=hypot(p.x-X0,p.z-Z0),k=min(1,(.09+speed*d)/max(m,.001));p.x=mix(X0,p.x,k);p.z=mix(Z0,p.z,k);const w=toWorld(p.x,p.z);a.x=w.x;a.z=w.z;a.floor=ground(p.x,p.z)}
  else{stroll(d);for(const o of barrels)if(o.state==='ground'&&abs(o.floor-a.floor)<.65&&dist(o,a)<1.02){o.prevX=o.x;o.prevZ=o.z;move(o,angle(a,o),1.02-dist(o,a));terrain(o);o.floor=level(o.x,o.z);o.root.position.set(o.x,o.floor,o.z)}}
  frayer(d,X0,Z0,was-gateAngle);here=toTown(a.x,a.z)
  if(typeof aisance==='object'&&aisance.porte22&&here.z>19.3&&abs(here.x)<3){const w=toWorld(here.x,19.3);a.x=w.x;a.z=w.z;here=toTown(a.x,a.z)}
  {const loin=hypot(here.x,here.z);if(!outside&&loin>25.2)setOutside(true);else if(outside&&loin<21.6)setOutside(false)}
  if(speed>1&&!fingers.size){const off=angleDiff(a.h,yaw);yaw+=sin(clamp(off,-PI/2,PI/2))*(abs(off)>2.4?0:1)*d*1.5}
  if(speech?.face!==undefined)a.h+=angleDiff(speech.face,a.h)*min(1,d*7)
  pousse(d);longeMur(d);pastime?.step(d);if(a.ride)rideStep(a,d,pastime?a.ride.v:speed,angleDiff(a.h,was)/d);direct(d);townTick(d);townLife(d);roam.guests?.(d);fx(d);animate(a,d);palStep(a,d)
  if(sheet&&sheet.turn!==undefined){a.h+=angleDiff(sheet.turn,a.h)*min(1,d*5);yaw+=angleDiff(sheet.yaw,yaw)*min(1,d*4);zoom=mix(zoom,sheet.zoom,min(1,d*4));pitch=mix(pitch,sheet.pitch??.1,min(1,d*4))}
  findAction();townHud()
 },
 draw(){
  high=mix(high,a.ride?1:0,.09);const sx=sin(yaw),sz=cos(yaw),[tx,tz]=cadre(a.x+focus.x,a.z+focus.z),ty=a.floor+1.217+focus.y+.62*high,want=voulu(),pose=!sheet&&speech?.shot,fixe9=pastime?.kind==='nid'||!!sheet?.fixe,free=fixe9||pose&&pose.libre&&abs(angleDiff(pose.yaw,yaw))<.3?want:portee(yaw,pitch,want,tx,ty,tz)
  reach=fixe9?mix(reach,want,.22):free<reach?typeof regards17==='object'&&regards17.pan?max(free,reach-min(.30,.05+(reach-free)*.3)):mix(reach,free,.45):mix(reach,free,.06)
  if(sheet&&!fixe9)reach=max(reach,min(1.75,want))
  const lift=1.05*clamp(1-reach/3.4)+(sheet?.tab==='cimier'?.42*shift:0)
  signal('draw');a.cape.flush()
  if(!pastime?.oeil?.()){const cx=tx+sx*reach*cos(pitch),cz=tz+sz*reach*cos(pitch);camera.position.set(cx,surPente(tx,ty,tz,cx,ty+reach*sin(pitch)+lift,cz,reach),cz);camera.lookAt(tx,ty+lift*.5,tz)}
  if(!roomNow)lointain()
  if(abs(camera.fov-49)>.01){camera.fov=49;camera.updateProjectionMatrix()}
  frameSheet()
  lookAround();tribuneA();drawRoom()
  if(shadowSun){const x=Math.round(tx*16)/16,z=Math.round(tz*16)/16,s=toWorld(-9-3*lens.dusk,-10),low=8*lens.dusk*(1-lens.night);shadowSun.position.set(x+s.x,a.floor+18-low,z+s.z);shadowSun.target.position.set(x,a.floor,z)}
  animateCrowd();drawTown();signal('view');const cache=a.root.visible&&(tropPres()||pose&&pose.libre&&hypot(camera.position.x-a.x,camera.position.z-a.z)<2.1);const rond9=a.shadow.visible;rendre27(cache&&(()=>{a.root.visible=a.shadow.visible=false}),cache&&(()=>{a.root.visible=true;a.shadow.visible=rond9}));return true
 }}
function ride(){
 if(sheet||pastime||speech)return
 if(roomNow){say('Ta monture attend dehors',2);return}
 if(a.ride){dismount(a);return}
 if(purse.worn.monture==='pied'){say('Ta première monture t\u2019attend à la Ménagerie',3);guideTo(shops.find(s=>s.id==='menagerie'));return}
 if(here.z<30.5){say('On monte dehors, pas sous la porte',2);return}
 mountUp(a,purse.worn.monture)
}
function stroll(d){
 bound(a,radius)
 if(level(a.x,a.z)>a.floor+.3){if(level(a.prevX,a.z)<=a.floor+.3)a.x=a.prevX;else if(level(a.x,a.prevZ)<=a.floor+.3)a.z=a.prevZ;else{a.x=a.prevX;a.z=a.prevZ}}
 const g=level(a.x,a.z);a.fallV=a.floor>g+.12?(a.fallV||0)+15*d:0;a.floor=a.fallV?max(g,a.floor-a.fallV*d):g
}
function swingGate(){for(const l of gateLeaves)l.pivot.rotation.y=-l.f*1.75*ease(gate)}
let talkTo=null,guestNear=null
function townLife(d){
 liveFolk(d);breathe(d)
 stableLife(d)
 volee(d)
 ambience-=d;if(roomNow){minstrel(d);return}
 if(ambience<=0&&outside){
  ambience=2.2+rand()*2.4;const forge=shops.find(s=>s.id==='forge')
  if(hypot(here.x-forge.x,here.z-forge.z)<11){tone(1240,1180,.22,'triangle',.05);foley(3000,900,.08,.07)}
  else if(rand()<.22){tone(392,390,1.6,'sine',.05);tone(784,782,1.1,'sine',.02)}
  else foley(420+rand()*300,320,.5,.03)
 }
}
const place3=new T.Object3D()
let reperes=null,heure29=0
const proches29=[]
function poserReperes(){
 const h=clamp(t-heure29,0,.1),k=1-Math.exp(-h*9),M=reperes.instanceMatrix.array,w=t*.4,cw=cos(w),sw=sin(w),montre=!pastime&&!speech&&!sheet?.fixe;let n=0;heure29=t;proches29.length=0
 for(const L of [shops,doors])for(const s of L){if(s.sol===undefined)continue;s.but29=0;const D=s.loin29=hypot(s.x-here.x,s.z-here.z);if(montre&&D<8&&(!roomNow||inside(roomNow,s.x,s.z,.6)))proches29.push(s)}
 proches29.sort((p,q)=>p.loin29-q.loin29);if(proches29.length>4)proches29.length=4
 for(let i=0;i<proches29.length;i++){const s=proches29[i];let r=(!i&&s.loin29<3.4?.86:.52)*(s.inside?.62:1)*clamp((8-s.loin29)/1.6);for(let j=0;j<i;j++){const q=proches29[j];r=min(r,hypot(s.x-q.x,s.z-q.z)/.98-q.but29-.05)}s.but29=r<.22?0:r}
 for(const L of [shops,doors])for(const s of L){if(s.sol===undefined)continue;const v=s.vu29=mix(s.vu29||0,s.but29,k);if(v<.03||n>11)continue;const e=v*(1+.03*sin(t*3)),o=n++*16;M.fill(0,o,o+16);M[o]=M[o+10]=e*cw;M[o+2]=-e*sw;M[o+8]=e*sw;M[o+5]=1;M[o+12]=s.x;M[o+13]=s.sol;M[o+14]=s.z;M[o+15]=1}
 reperes.count=n;reperes.visible=n>0;if(n)reperes.instanceMatrix.needsUpdate=true
}
function drawTown(){
 drawTrail();dessineFolk()
 dessineVolee()
 if(gulls){for(let i=0;i<9;i++){const h=t*(.22+.03*i)+i*2.1,r=7+i*1.6,f=sin(t*(5+i*.4)+i);place3.position.set(41+r*sin(h),5.5+.6*i+.7*sin(t*.5+i),69+r*1.5*cos(h));place3.rotation.set(0,h+PI/2,.32+.12*f);place3.scale.set(1,1+.5*f,1);place3.updateMatrix();gulls.setMatrixAt(i,place3.matrix)}gulls.instanceMatrix.needsUpdate=true}
 for(const s of [...shops,...doors])if(s.mark){s.mark.visible=!pastime&&!speech;s.mark.rotation.y=t*.6;s.mark.scale.setScalar((s.inside?.58:1)*(1+.05*sin(t*3)))}
 if(reperes)poserReperes()
 if(lightPools)lightPools.material.opacity=.4*airs.uGlow.value
 if(roomNow===rooms.logis)swim()
 if(outside&&!roomNow&&!R.software&&!(airs.uGlow.value>.001))for(const p of fighters)p.accents.lamp.intensity=0
 else if(outside&&!roomNow&&!R.software){
  const near=pools.map(p=>[hypot(p[0]-here.x,p[1]-here.z),p]).sort((x,y)=>x[0]-y[0]).slice(0,2)
  near.forEach(([L,[x,z,h]],i)=>{const p=i?b:a,l=p.accents.lamp;p.root.updateWorldMatrix(true,false);const q=toWorld(x+(here.x-x)*.12,z+(here.z-z)*.12);l.position.copy(p.root.worldToLocal(V(q.x,ground(x,z)+h+.15,q.z)));l.distance=10;l.decay=1;l.intensity=airs.uGlow.value*2.7*clamp(1.7-L/9)})
 }
}
function findAction(){
 if(pastime||passe){nearShop=nearDoor=talkTo=guestNear=null;return}
 nearShop=nearDoor=talkTo=null;for(const s of shops)if((s.id!=='registre'||panes.registre)&&hypot(here.x-s.x,here.z-s.z)<1.7){nearShop=s;break}
 if(!nearShop){let D=1e9;for(const s of doors){const L=hypot(here.x-s.x,here.z-s.z);if(L<D&&L<(s.reach||(s.inside?1.05:1.5))&&offre8(s)){D=L;nearDoor=s}}}
 if(!nearShop&&!nearDoor){let D=2.1;for(const n of folk)if(n.close<D){D=n.close;talkTo=n}}
 guestNear=nearShop?null:roam.guestAt?.(here)||null;if(guestNear)talkTo=null
}
let talk=n=>{n.hop=.6;n.wave=.9;const personal=contract&&rand()<.3?'Alors, ce défi ? « '+contracts[contract].name+' », ça se tente.':purse.wins>4&&rand()<.3?purse.wins+' victoires ! On parle de toi au marché.':null;say(n.name+' : « '+(personal||n.lines[n.said++%n.lines.length])+' »',4);const f=300+floorMod(n.name.length*37,160);tone(f,f*.92,.12,'triangle',.05)}
let hudKey=''
function townHud(){
 const label=sheet?'':pastime?pastime.label:speech?'':nearShop?nearShop.name:nearDoor?nearDoor.name:guestNear?'Saluer '+guestNear.name:talkTo?'Parler à '+talkTo.name:'',key=[label,purse.coins,placeName(),!!sheet,!!speech,!!pastime,a.ride?.kind].join()
 if(key===hudKey)return
 hudKey=key;setText('#purseCount',String(purse.coins));setText('#placeName',placeName());const btn=$('#act');btn.hidden=!label;setText('#act',label);el('#leavePlay',o=>o.hidden=!pastime);el('#rideButton',o=>{o.classList.toggle('on',!!a.ride);o.setAttribute('aria-label',a.ride?'Descendre de cheval':'Monter à cheval')});document.body?.classList.toggle('busy',!!(pastime||speech))
}
const contracts={
 sansgarde:{name:'Sans bouclier',text:'Gagne un duel sans jamais bloquer.',pay:35},
 tonneau:{name:'Double tonnelée',text:'Touche deux fois ton rival au tonneau.',pay:30},
 terrasse:{name:'Le grand saut',text:'Fais tomber ton rival d\u2019une terrasse.',pay:30},
 parades:{name:'Fer contre fer',text:'Réussis deux parades parfaites dans un duel.',pay:35},
 eclair:{name:'L\u2019éclair',text:'Gagne en moins d\u2019une minute.',pay:35},
 marteau:{name:'Le dernier mot',text:'Donne le coup final au marteau.',pay:40},
 etals:{name:'Jour de marché',text:'Dans la Cour du marché, brise trois étals et gagne.',pay:35},
 passerelle:{name:'Le garde du pont',text:'Fais tomber ton rival de la Passerelle, et gagne.',pay:40}}
let contract=keep.get('contrat',null);if(!contracts[contract])contract=null
let feat={}
listeners.push((name,e)=>{
 if(name==='round'){feat={since:t};roam.leave();showContract()}
 else if(!bot||roam.active)return
 else if(name==='tick'&&a.guarding)feat.guarded=true
 else if(name==='hit'&&e.p===b){if(e.kind==='barrel')feat.barrels=(feat.barrels||0)+1;if(!b.hp)feat.last=e.kind==='hit'?a.weapon:e.kind}
 else if(name==='drop'&&e.p===b&&e.loss>0)feat.dropped=true
 else if(name==='parry'&&e.p===a)feat.parries=(feat.parries||0)+1
 else if(name==='stall')feat.stalls=(feat.stalls||0)+1
})
const fulfilled=e=>({sansgarde:e.win&&!feat.guarded,tonneau:feat.barrels>=2,terrasse:!!feat.dropped,parades:feat.parries>=2,eclair:e.win&&t-feat.since<60,marteau:e.win&&feat.last==='hammer',etals:e.win&&feat.stalls>=3,passerelle:e.win&&layout==='pont'&&!!feat.dropped})[contract]
bonus=e=>{
 if(!contract||!fulfilled(e))return []
 const c=contracts[contract];contract=null;keep.set('contrat',null);return [['Contrat « '+c.name+' »',c.pay]]
}
function showContract(){const chip=$('#contract');if(!chip)return;chip.hidden=!bot||!contract;if(contract)chip.textContent='Contrat · '+contracts[contract].text}

const panes={},make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
const hex=c=>'#'+c.toString(16).padStart(6,'0')
let trying=null
function swatch(k,id){
 if(!R.software&&typeof HTMLCanvasElement==='function')return still(k,id)
 const w=k==='blason'?blasons[id]:wares[k].items[id],s=make('i','swatch')
 if(k==='armure')s.style.background=`radial-gradient(circle at 34% 28%,#fff,${hex(w.metal)} 34%,${hex(w.trim)})`
 else if(k==='cape'){const m=hex(w.main),n=hex(w.second??w.main);s.style.background=({parti:`linear-gradient(90deg,${m} 50%,${n} 50%)`,raies:`repeating-linear-gradient(90deg,${m} 0 9px,${n} 9px 18px)`,damier:`repeating-conic-gradient(${m} 0 25%,${n} 0 50%) 0 0/24px 24px`,pointe:`linear-gradient(135deg,${m} 60%,${n} 60%)`,semis:`radial-gradient(${n} 18%,#0000 22%) 0 0/14px 14px,${m}`})[w.motif]||m;s.style.borderColor=hex(w.hem)}
 else if(k==='cimier'){
  s.style.background='#2b3a5e'
  const shapes={panache:['M20 40Q14 14 40 12T56 38Q46 24 34 26T20 40','M24 42Q24 26 40 26T50 46Q42 34 24 42'],eventail:['M10 40A22 24 0 0 1 54 40L44 40A12 13 0 0 0 20 40Z','M18 40A14 15 0 0 1 46 40L40 40A8 8 0 0 0 24 40Z'],cornes:['M24 42Q4 40 10 14Q14 30 28 34ZM40 42Q60 40 54 14Q50 30 36 34Z','M24 34h16v10H24Z'],ailes:['M28 42Q6 38 8 12Q22 18 30 34ZM36 42Q58 38 56 12Q42 18 34 34Z','M28 34h8v10h-8Z'],flamme:['M32 8Q50 26 42 46H22Q12 28 32 8','M32 24Q42 34 36 46H28Q22 34 32 24'],couronne:['M12 44V18L22 30L32 14L42 30L52 18V44Z','M12 38H52V46H12Z']},d=shapes[w.kind]||shapes.panache
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 64 56')
  d.forEach((path,i)=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',path);p.setAttribute('fill',hex(i?w.second:w.main));p.setAttribute('stroke','none');svg.append(p)});svg.style.cssText='width:100%;height:100%';s.append(svg)
 }
 else if(k==='lame')s.style.background=`linear-gradient(120deg,#22304e 36%,${hex(w.edge)} 36% 47%,${hex(w.core)} 47% 53%,${hex(w.edge)} 53% 64%,#22304e 64%)`
 else if(k==='blason'){const n=w.art.length;s.style.background='#1742bc';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(w.art[y][x]==='#'){const q=make('b');q.style.cssText=`left:${8+x*8.4}%;top:${8+y*8.4}%;background:${hex(w.color)}`;s.append(q)}}
 else {s.classList.add('arm');s.textContent=w.name[0]}
 return s
}
function openSheet(shop){
 const el=$('#boutique');if(!el||typeof el.append!=='function')return
 clearInput();hush();dismount(a,true);if(shop.mine&&roomNow&&!roomNow.dehors)shop={...shop,facing:faceLibre(shop.facing)};else if(!shop.mine&&abs(angleDiff(gateAngle+shop.facing,a.h))<.02)shop={...shop,facing:faceOuverte(shop.facing)};sheet={shop,tab:shop.tabs[0]};trying=null
 aim();say('',0);signal('shop',{shop});tone(523,784,.12,'triangle',.05)
 $('#sheetTitle').textContent=shop.name;$('#sheetWho').textContent=shop.who+' : « '+shop.say+' »'
 document.body?.classList.add('shopping');el.hidden=false;renderSheet();$('#sheetClose').focus?.({preventScroll:true})
}
function aim(){
 if(sheet.tab==='rencontre'){sheet.turn=a.h;sheet.yaw=a.h+PI/2+.45;sheet.zoom=5.6;return}
 const back=['cape','blason'].includes(sheet.tab);sheet.turn=gateAngle+sheet.shop.facing+(back?PI:0)+(back?-.25:.12);sheet.yaw=gateAngle+sheet.shop.facing+PI+.3;sheet.zoom=['cimier','heaume'].includes(sheet.tab)?4.4:sheet.tab==='compagnon'?5.8:sheet.tab==='monture'?6.6:5.1;if(sheet.tab==='monture'){const k=trying||purse.worn.monture;sheet.turn+=.72;if(k==='pied')dismount(a,true);else if(a.ride?.kind!==k||a.ride.dyed!==purse.worn.cape+'|'+(purse.harnais||'')){mountUp(a,k,true);a.ride.dyed=purse.worn.cape+'|'+(purse.harnais||'')}}else dismount(a,true);const drawn=['lame','arme','ecu'].includes(sheet.tab);a.armed=drawn;equip(a,sheet.tab==='arme'?trying||purse.worn.arme:'sword');a.armed=drawn;if(sheet.tab==='amenager')vuePiece()}
function closeSheet(){
 if(!sheet)return
 const rode=sheet.tab==='monture'&&purse.worn.monture;sheet=null;trying=null;if(a.ride&&a.ride.kind!==rode)rode&&rode!=='pied'?mountUp(a,rode,true):dismount(a,true);document.body?.classList.remove('shopping');$('#boutique').hidden=true;zoom=7.06;pitch=.16;equip(a,'sword');a.armed=false;redress();signal('look',{})
}
function renderSheet(){
 const tabs=$('#sheetTabs'),body=$('#sheetBody'),{shop,tab}=sheet;setText('#purseCount2',String(purse.coins));setText('#purseCount',String(purse.coins))
 tabs.replaceChildren(...(shop.tabs.length<2?[]:shop.tabs.map(k=>{const b=make('button',k===tab?'on':'',k==='blason'?'Broderies':wares[k].label);b.type='button';b.setAttribute('aria-pressed',String(k===tab));b.onclick=()=>{sheet.tab=k;trying=null;redress();aim();renderSheet()};return b})))
 const cta=$('#sheetBuy');cta.hidden=true
 if(panes[tab]){body.className='pane';panes[tab](body,cta);return}
 const all=tab==='blason'?blasons:wares[tab].items,worn=tab==='blason'?book.worn:souche12(purse.worn[tab]),mine=id=>tab==='blason'?book.won.includes(id)||armorial12.sien(id)>=0:purse.owned[tab].includes(id),chosen=trying&&all[trying]?trying:worn,items=shop.mine?Object.fromEntries(Object.entries(all).filter(([id])=>mine(id))):all
 body.className='grid'
 body.replaceChildren(...Object.entries(items).map(([id,w])=>{
  const b=make('button','ware'+(id===chosen?' on':'')+(mine(id)?' mine':''));b.type='button'
  const state=id===worn?(tab==='compagnon'?'À tes côtés':tab==='monture'?'Ta monture':'Porté'):mine(id)?'À toi':tab==='blason'||w.gift?'À gagner':w.price+' pièces'
  b.append(swatch(tab,cuve12.mien(tab,id)),make('span','',w.name),make('small','',cuve12.mien(tab,id)===id?state:state+' · teinte'));b.setAttribute('aria-pressed',String(id===chosen))
  b.onclick=()=>{trying=id;dress(a,{...myLook(),[tab]:cuve12.mien(tab,id)});if(tab==='arme'||tab==='monture')aim();burst(a,a.h+PI,'block');foley(1300,700,.12,.1);const top=body.scrollTop;renderSheet();body.scrollTop=top};return b
 }))
 const w=all[chosen];if(!w){$('#sheetNote').textContent='';return}
 const own=mine(chosen),short=(w.price||0)-purse.coins;cta.hidden=false
 $('#sheetNote').textContent=tab==='blason'&&!own?Object.values(w.deeds).join(' · ')+', dans un même duel':w.gift||w.note||(tab==='compagnon'?'Il te suit partout et regarde tes duels depuis la porte.':tab==='monture'?'Pour la ville et la quintaine. Jamais en duel.':'')||(tab==='blason'?'Se gagne dans l\u2019arène, ne s\u2019achète pas.':tab==='arme'?'Ton arme au début de chaque duel.':'Apparence seule, aucun avantage.')
 cta.textContent=chosen===worn?(tab==='compagnon'?'À tes côtés':tab==='monture'?'Ta monture':'Porté'):own?(tab==='compagnon'?'L\u2019emmener':tab==='monture'?'Choisir':'Porter'):tab==='blason'?'À gagner dans l\u2019arène':w.gift?'À gagner':short>0?'Il te manque '+short+' pièces':'Acheter · '+w.price
 cta.disabled=chosen===worn||!own&&(tab==='blason'||!!w.gift||short>0)
 cta.onclick=()=>{
  if(own)put(tab,chosen);else if(!buy(tab,chosen))return
  trying=null;redress();aim();cheer(.6);if(!own)coinSound();burst(a,a.h+PI,'block');renderSheet()
 }
}
function frameSheet(){
 if(!camera.setViewOffset)return
 const goal=sheet?.turn!==undefined?1:0,dit=!sheet&&speech?.shot?1:0;shift=mix(shift,goal,.14);entretien.haut=mix(entretien.haut,dit,.09);if(shift<.004&&!goal&&entretien.haut<.004&&!dit){if(camera.view?.enabled)camera.clearViewOffset();return}
 const F=frameSheet,L9=sheet?.large?sheet.libre:null,tall=(innerWidth<=680&&innerHeight>innerWidth*.8),bas=!tall&&innerHeight<=520;if(sheet){F.haut=L9?L9.haut:tall;const P15=L9?L9.part:F.haut?.23:innerHeight<=450&&innerWidth>innerHeight?.5-(typeof cabine19==='object'&&cabine19.libre?.[2]<innerWidth?cabine19.libre[2]:innerWidth*.45)/2/innerWidth:.2;F.part=mix(F.part??P15,P15,.14)}
 const haut=F.haut??tall,part=(F.part??.2)*shift;camera.setViewOffset(innerWidth,innerHeight,(haut?0:innerWidth*part)+(bas?innerWidth*.2*entretien.haut:0),innerHeight*((haut?part:0)+(tall?.03:bas?.02:.145)*entretien.haut),innerWidth,innerHeight)
}
panes.contrats=(body,cta)=>{
 $('#sheetNote').textContent=contract?'Un seul contrat à la fois. Tu peux en changer sans rien perdre.':'Choisis un défi. Il paie dès qu\u2019il est réussi.'
 body.replaceChildren(...Object.entries(contracts).map(([id,c])=>{
  const b=make('button','task'+(id===contract?' on':''));b.type='button';b.setAttribute('aria-pressed',String(id===contract))
  b.append(make('strong','',c.name),make('span','',c.text),make('small','',id===contract?'En cours':'+'+c.pay+' pièces'));b.onclick=()=>{contract=id===contract?null:id;keep.set('contrat',contract);tone(440,660,.12,'triangle',.06);renderSheet()};return b
 }))
}
if($('#sheetClose')){$('#sheetClose').onclick=()=>closeSheet();$('#toTown').onclick=$('#toTown2').onclick=()=>{if($('#menu').open){oldPause=false;$('#menu').close()}roam.enter()}}
document.addEventListener('keydown',e=>{if(e.code==='Escape'&&sheet){e.stopImmediatePropagation();closeSheet()}},true)
showContract()
//@@ direct.js
'use strict'
const roomClock=()=>Date.now()
let duelNote=null,myPeer=null,call=null,starting=false,settings=null
const tells=[],hears=[]
const moves=['hit','kick','rush','evade','hurt','fall','leap']
const nameOf=k=>knightName(k.name),token=()=>Math.floor(Math.random()*1e9)
const delais15={relever:20000,vu:4500,silence:1600,liaison:15000,ailleurs:40000,pret:45000,perdu:2500}
const dire15=(texte='',ton='')=>signal('direct',{texte,ton})
const demander15=()=>{const c=call;if(ended&&!wire&&rematch)el('#again',o=>o.textContent=c?.s==='ask'?'On attend\u2026':c?.s==='asked'&&c.to===rematch.peer?'Accepter la revanche':'Revanche');if(typeof bandeau15==='object'&&bandeau15.on){dire15();return}if(!c)hush();else if(c.s==='asked')speak(nameOf(c.k),'te défie en duel, en direct. Épée au clair ?',[['Relever le défi',()=>answer(true)],['Pas maintenant',()=>answer(false)]]);else speak(nameOf(c.k),'Ton défi est lancé. Il ou elle a vingt secondes pour le relever.',[['Annuler',()=>dismiss('no')]])}
function invite(peer,k){
 if(wire||call?.s==='oui'||typeof equipe33==='object'&&equipe33.salon)return false
 if(call?.s==='asked'&&call.to===peer){answer(true);return true}
 const o=online.get(peer),sort=ended&&lastFoe?.peer===peer&&(!o?.vers||o.vers.to===myPeer)
 if(o&&!sort&&typeof libre15==='function'&&!libre15(o)){dire15(nameOf(k)+({visite:' visite une ville. Attends son retour.',cote:' a posé son appareil.',salon:' est dans un salon : rejoins-le là-bas.'}[o.etat]||(o.absent?' a perdu sa liaison.':' est en plein duel. Attends la fin.')),'non');return false}
 const c=call={to:peer,k,n:token(),s:'ask',at:roomClock()};duelNote=()=>({to:c.to,n:c.n,s:c.s,i:floor(roomClock()/800),r:max(0,delais15.relever-roomClock()+c.at)});sendLive()
 demander15();return true
}
function dismiss(word){
 if(!call&&!duelNote)return;const c=call||{to:wire?.peer,n:wire?.n};call=null;farewell(c.to,c.n,word);demander15()
}
const refuses15=[]
function answer(yes){
 const c=call;if(!c||c.s!=='asked')return;if(!yes){refuses15.unshift(refused=c.n);refuses15.length=min(refuses15.length,8);dismiss('no');return}
 partir15(c.to,c.k,c.n,1)
}
const bati15=()=>typeof coulisses!=='object'||coulisses.pret||!coulisses.file.length||!bandeau15.on
function partir15(peer,k,n,side){
 if(bati15()){begin(peer,k,n,side);return}
 const c=call={to:peer,k,n,side,s:'oui',at:roomClock()};duelNote=()=>({to:c.to,n:c.n,s:'oui',i:floor(roomClock()/800)});sendLive();demander15()
 if(typeof aisance==='object')aisance.presse=true
}
function begin(peer,k,n,side){
 call=null;duelNote=null
 if(typeof visite==='object'&&visite.active)visite.finir();if(typeof recit==='object'&&recit.on)recit.sortir?.()
 settings??={limit:limitSeconds,slow,bot,skill};limitSeconds=180;slow=1;bot=true;skill=1;manner=null;foeLook={name:nameOf(k),look:k.look,visage:k.visage||{}};if(sheet)closeSheet();hush()
 wire={peer,k,n,side,heard:roomClock(),q:0,seq:-1,guard:false,x:0,z:0,h:0,f:0,vx:0,vz:0,hp:maxHP,te:1,c:0,y:0,mine:0,lastK:'',lastAct:0,parries:0,hold:0,attente:null,lui:0,perdu:0,fin:null,echo}
 for(const p of fighters)if(p.outfit!=='armure'||!p.gear)wear(p,'armure',true)
 duelNote=report;starting=true;try{reset()}finally{starting=false}
 if(side)for(const [p,f] of [[a,-1],[b,1]]){p.x=-2.18*f;p.z=1.13*f;p.h=atan2(p.x,p.z);p.root.position.set(p.x,0,p.z);p.root.rotation.y=p.h;for(const l of p.legs)l.px=null}
 Object.assign(wire,{x:b.x,z:b.z,h:b.h,hold:t+2.4,heard:roomClock()});for(const o of barrels)o.state='away';for(const pad of plinths)pad.ready=1e9
 document.body?.classList.add('live');say('En direct contre '+nameOf(k),2.4);sendLive();dire15()
}
const elan26={x:0,z:0}
function report(){
 const w=wire;if(!w)return null
 const o={to:w.peer,n:w.n,s:'go',q:w.q++,H:Math.round(roomClock()%1e7),V:[+elan26.x.toFixed(2),+elan26.z.toFixed(2)],x:+a.x.toFixed(2),z:+a.z.toFixed(2),h:+a.h.toFixed(2),f:+a.floor.toFixed(2),k:a.k,c:w.mine,g:a.guarding?1:0,p:a.hp,e:+a.tenue.toFixed(2),w:a.weapon,r:+(a.dir||0).toFixed(2),o:+(a.force||0).toFixed(1),y:w.parries,E:+elapsed.toFixed(1)}
 const A=document.hidden?2:$('#menu')?.open?3:w.attente&&w.attente.cause!=='lui'?1:0;if(A)o.A=A;if(closing>0&&limitSeconds&&elapsed>=limitSeconds)o.T=1
 if(w.dernier26)o.F=[compte26(a),compte26(b),1];for(const f of tells)f(o);return o
}
const compte26=p=>fight.tally?.(p)??p.hp
function echo(p,h,kind){
 const w=p.fil33||wire,q=other(p)
 if(evading(p)||p.k==='fall'||closing>0||!p.hp)return false
 w.kind=kind;if(p.guarding&&cos(p.h-h)<-.22){p.recoil=1;burst(p,h,'block');fight.knock?.(p,q,kind,null)||clang();return false}
 const spot=w.spot=fight.spot?.(p,q,kind,h)||null;burst(p,h,kind==='rush'?'dust':spot?spot.fx:'blood',spot?.y);if(!fight.knock?.(p,q,kind,spot)){tone(155,43,.2,'triangle',.16);foley(970,190,.16,.3)}hitStop=.03;return true
}
function recevable15(){
 if(wire||starting||tour||typeof equipe33==='object'&&equipe33.salon||typeof school!=='undefined'&&school||typeof gala==='object'&&gala.playing||typeof visite==='object'&&visite.film||document.body?.classList?.contains?.('butin9'))return false
 if(typeof accueil==='object'&&accueil.ouvert)return true
 return roam.active?!pastime&&!sheet&&!speech&&!veiled:ended
}
const ecart26=(w,q)=>((q%1e7-w.H)%1e7+1.5e7)%1e7-5e6
const horloge26=(w,q)=>{const e=ecart26(w,q);if(!(q-(w.H0||0)<1200)){w.H0=q;w.m1=w.m0??e;w.m0=e}else w.m0=min(w.m0,e);w.base=min(w.m0,w.m1)}
function hear(peer,d,k){
 if(typeof equipe33==='object'&&equipe33.entendre(peer,d,k))return
 const w=wire,c=call,q=roomClock(),pourMoi=!!d&&typeof d==='object'&&d.to===myPeer
 if(w&&peer===w.peer&&!(pourMoi&&d.n===w.n))w.perdu||=q
 if(!pourMoi)return
 if(!w&&ended&&rematch&&lastFoe?.peer===peer&&lastFoe.n===d.n&&d.s==='go'){if(Array.isArray(d.F)&&finite(d.p,maxHP))b.hp=max(0,Math.round(d.p));return}
 if(w&&peer===w.peer&&d.n===w.n){
  w.perdu=0;w.signe=q;if(d.s==='bye'||d.s==='no'){interrupt(nameOf(w.k)+(d.s==='no'?' a retiré son défi':' a quitté la lice'),true);return}
  if(d.s!=='go'||!finite(d.x,30)||!finite(d.z,30)||!finite(d.h,1e4)||!finite(d.f,6)||!finite(d.p,maxHP)||!finite(d.q,1e9)||d.q<=w.seq||ended)return
  w.heard=q
  w.lui=[1,2,3].includes(d.A)?d.A:0
  if(finite(d.H,1e7)&&Array.isArray(d.V)&&finite(d.V[0],20)&&finite(d.V[1],20)){w.H=d.H;w.vx=d.V[0];w.vz=d.V[1];horloge26(w,q)}
  else{const gap=max(.03,min(.3,(w.heard-(w.at||w.heard))/1000));if(w.at){w.vx=clamp((d.x-w.x)/gap,-13,13);w.vz=clamp((d.z-w.z)/gap,-13,13)}w.H=null}w.at=w.heard;w.seq=d.q;Object.assign(w,{x:d.x,z:d.z,h:d.h,f:d.f,guard:d.g===1,te:finite(d.e,2)?d.e:1});w.bled=0;for(const f of hears)f(d,w)
  if(typeof d.w==='string'&&Object.hasOwn(weaponStats,d.w)&&d.w!==b.weapon)equip(b,d.w)
  const lost=w.hp-max(0,min(w.hp,Math.round(d.p)));w.hp-=lost;b.hp=w.hp;if(lost>w.bled){b.flash=.27;signal('hit',{p:b,q:a,h:finite(d.r,99)?d.r:0,kind:w.kind||'hit',points:lost-w.bled,power:4,spot:w.spot});say(w.hp?'Touché !':w.sol?'Il est au tapis !':'K.-O.',.8)}
  if(d.c!==w.c&&finite(d.c,1e9)){w.c=d.c;if(moves.includes(d.k))mimic(d)}
  if(finite(d.y,1e6)&&d.y>w.y){w.y=d.y;if(a.k!=='fall'&&!a.air&&!closing){if(!fight.paree?.(b,a,angle(b,a))){a.k='';act(a,'hurt');Object.assign(a,{force:6,dir:angle(a,b)+PI,spin:1})}say('Il a paré !');signal('parry',{p:b,q:a})}}
  if(!w.hp&&!closing&&!w.sol)closing=souffle.on?final9.duree:1.35
  if(w.side&&!closing&&finite(d.E,1e4)&&d.E>=0&&abs(elapsed-d.E)>.5)elapsed=d.E
  if(d.T===1&&!closing){closing=1.8;cancelAim()}
  if(Array.isArray(d.F)&&finite(d.F[0],1e5)&&finite(d.F[1],1e5)){w.fin=[d.F[0],d.F[1],d.F[2]===1?1:0];if(!closing)closing=.3;if(w.fin[2])motFin26(w)}
  return
 }
 if(c&&peer===c.to&&d.n===c.n){
  if(c.s==='ask'){
   if(d.s==='go')partir15(peer,c.k,c.n,0);else if(d.s==='oui'){if(!c.oui){c.oui=true;c.at=q;dire15()}}
   else if(d.s==='no'){const who=nameOf(c.k);call=null;duelNote=null;demander15();dire15(who+' décline le défi.','non');sendLive()}
   return}
  if(c.s==='asked'&&d.s==='ask'){if(d.i!==c.i){c.i=d.i;c.vu=q}return}
  if(c.s==='oui'){if(d.s==='go'||d.s==='ask')c.at=max(c.at,q-delais15.pret+9000);if(d.s!=='no')return}
  if(d.s==='no'){call=null;if(c.s==='oui')duelNote=null;demander15();dire15(nameOf(c.k)+' a retiré son défi.','non')}
  return}
 if(d.s!=='ask'||w||!finite(d.n,1e9)||refuses15.includes(d.n))return
 if(c?.s==='ask'&&c.to===peer){if(d.n<c.n)partir15(peer,k,d.n,1);return}
 if(c||!recevable15())return
 const n=d.n;call={to:peer,k,n,i:d.i,s:'asked',at:finite(d.r,delais15.relever)&&d.r>=0?q-delais15.relever+d.r:q,vu:q}
 const sonner=()=>{if(call?.n!==n||call.s!=='asked')return;tone(659,988,.3,'triangle',.1);later(()=>tone(988,1318,.34,'triangle',.08),190);try{globalThis.navigator?.vibrate?.([90,60,90])}catch{}};sonner();later(sonner,4200);later(sonner,9000);demander15()
}
let refused=null
function suivre26(p,w,d){
 if(final9.p===p)return
 const net=w.H!=null,vieux=net?max(0,ecart26(w,roomClock())-w.base)/1000:min(.14,(roomClock()-(w.at||w.heard))/1000),age=vieux<.16?vieux:.16+.07*(1-Math.exp((.16-vieux)/.07)),X=w.x+w.vx*age,Z=w.z+w.vz*age
 if(hypot(X-p.x,Z-p.z)>(net?5:2.6)){p.x=X;p.z=Z;for(const l of p.legs)l.px=null}
 else if(net){const g=(vieux<.16?1:Math.exp((.16-vieux)/.07))*d,k=1-Math.exp(-8*d);p.x+=w.vx*g;p.z+=w.vz*g;p.x=mix(p.x,X,k);p.z=mix(p.z,Z,k)}
 else{const k=min(1,d*15);p.x=mix(p.x,X,k);p.z=mix(p.z,Z,k)}
 bound(p)
 p.h+=angleDiff(w.h,p.h)*min(1,d*14);p.floor=mix(p.floor,w.f,min(1,d*14))
}
function mimic(d){
 b.k='';b.u=0;b.done=false;b.air=null;b.alt=0;b.rushReady=0;if(closing&&d.k!=='fall')return;const h=finite(d.r,99)?d.r:b.h
 if(d.k==='fall'){fallState(b,h,max(3,min(14,+d.o||6)));tone(260,62,.44,'triangle',.17);cheer(1);return}
 if(d.k==='leap'){Object.assign(b,{k:'leap',u:0,d:moveTimes.leap,force:0});return}
 act(b,d.k);if(d.k==='evade'||d.k==='hurt'){b.dir=h;b.dodgeSide=sin(h-b.h)>0?1:-1}
}
function interrupt(text,su=false){
 const w=wire;if(!w||ended)return;if(w.equipe){equipe33.seul();return}
 ended=paused=true;closing=0;if($('#menu')?.open)oldPause=true;clearInput();track?.pause();setText('#verdict','Duel interrompu');setText('#result',text);setText('#gain','Tu ne perds rien.');$('#finish').hidden=false;duelNote=null;loosen()
 rematch=lastFoe;$('#again').textContent=online.has(w.peer)?'Défier encore':'Rejouer';if(su)sendLive();else farewell(w.peer,w.n,'bye');dire15()
}
function loosen(){if(!wire)return;const w=wire;wire=null;lastFoe={peer:w.peer,k:w.k,n:w.n};if(settings){limitSeconds=settings.limit;slow=settings.slow;skill=settings.skill;settings=null}document.body?.classList.remove('live')}
let lastFoe=null
let veille15=0
function veiller15(){
 const q=roomClock();if(abs(q-veille15)<90)return;veille15=q;const c=call,w=wire
 if(c){
  const o=online.get(c.to),nom=nameOf(c.k),age=q-c.at,finir=(mot,ton,adieu)=>{call=null;duelNote=null;if(adieu)farewell(c.to,c.n,'no');else sendLive();demander15();dire15(mot,ton)}
  if(c.s==='asked'){if(age>delais15.relever){refuses15.unshift(refused=c.n);finir('')}else if(q-c.vu>(o&&!o.absent?delais15.vu:1800))finir(o&&!o.absent?nom+' a retiré son défi.':nom+' n\u2019est plus là.','non')}
  else if(c.s==='oui'){if(age>delais15.pret)finir(nom+' n\u2019a pas pu attendre.','non',true);else if(bati15())begin(c.to,c.k,c.n,c.side)}
  else if(!o&&age>1500)finir(nom+' n\u2019est plus là.','non')
  else if(o?.etat==='duel'&&o.vers?.s==='go'&&o.vers.to!==myPeer)finir(nom+' vient de partir en duel avec quelqu\u2019un d\u2019autre.','non',true)
  else if(age>(c.oui?delais15.pret:delais15.relever))finir(nom+(c.oui?' n\u2019arrive pas jusqu\u2019à l\u2019arène.':' n\u2019a pas répondu.'),'non',true)
 }
 if(rematch&&ended&&!w&&!online.has(rematch.peer)){const nom=nameOf(rematch.k);rematch=null;el('#again',o=>o.textContent='Rejouer');dire15(nom+' n\u2019est plus là.','non')}
 if(!w||ended||!w.peer)return
 if(closing>0&&!w.attente)return
 if(document.hidden){if(w.attente)w.attente.de=q;return}
 const muet=q-w.heard>delais15.silence,cause=w.lui>1?'ailleurs':muet?w.seq<0?'pret':'silence':w.lui?'lui':''
 if(!cause){if(w.attente){w.hold=max(w.attente.hold,t+.35);w.attente=null;dire15()}}
 else{
  if(w.attente?.cause!==cause){const suite=w.attente&&cause!=='ailleurs'&&w.attente.cause!=='ailleurs';w.attente={cause,de:suite?w.attente.de:q,hold:w.attente?w.attente.hold:w.hold};w.hold=1e9;clearInput();dire15()}w.attente.quoi=w.lui
  if(q-max(w.attente.de,cause==='pret'?w.signe||0:0)>reste15(w))interrupt(cause==='ailleurs'?nameOf(w.k)+' n\u2019est pas revenu':'Plus de nouvelles de '+nameOf(w.k))
 }
 if(wire===w&&w.perdu&&q-w.perdu>delais15.perdu)interrupt(nameOf(w.k)+' n\u2019est plus là',true)
}
const reste15=w=>w.attente?.cause==='ailleurs'?delais15.ailleurs:w.attente?.cause==='pret'&&(online.get(w.peer)?.absent??1)?6000:delais15.liaison
{const pas=step;step=d=>{if(wire?.attente&&!ended&&!roam?.active){sendLive();veiller15();return}pas(d)}}
{const avant=blurGame;blurGame=()=>{if(wire&&!ended){clearInput();return}avant()};window.onblur=()=>blurGame()}
for(const q of ['#pause','#pauseLabel']){const o=$(q),f=o?.onclick;if(o)o.onclick=(...x)=>{if(wire&&!ended){say('Pas de pause en direct : passe par le menu',2.6);return}f?.(...x)}}
function motFin26(w){if(w.dernier26)return;w.dernier26=roomClock()||1;sendLive()}
listeners.push((n,e)=>{const w=wire;if(n!=='tick'||!w||w.equipe||ended||juge9||!(closing>0)||closing>e.d+1e-4)return;motFin26(w);if(!w.fin&&!w.perdu&&roomClock()-w.dernier26<900)closing=e.d+.004})
{const j0=juger;juger=()=>{const F=wire?.fin,compte=fight.tally;if(!F){j0();return}const moi=F[2]?compte26(a):F[1];fight.tally=p=>p===a?moi:F[0];try{j0()}finally{fight.tally=compte}}}
listeners.push((name,e)=>{
 const w=wire
 if(w?.equipe){if(name==='town'&&e.open||name==='round'&&!equipe33.lance)equipe33.quitter();if(name==='draw'||name==='ready')veiller15();return}
 if(name==='tick'&&w){
  if(e.d>0){const m=v=>clamp(v/e.d,-13,13);elan26.x=mix(elan26.x,m(a.x-(a.prevX??a.x)),.6);elan26.z=mix(elan26.z,m(a.z-(a.prevZ??a.z)),.6)}
  if(!(a.k==='hold'&&b.k==='held')&&b.k!=='agonie'&&!(typeof fatal==='object'&&fatal.S))suivre26(b,w,e.d)
  b.hp=w.hp;b.tenue=w.te
  if(a.k!==w.lastK||(a.act||0)!==w.lastAct){w.lastK=a.k;w.lastAct=a.act||0;w.mine++}
  sendLive();veiller15()
 }
 if(name==='parry'&&w&&e.p===a)w.parries++
 if(name==='end'&&w){
  const done=report(),F=[fight.tally?.(a)??a.hp,fight.tally?.(b)??b.hp],de=roomClock(),note=()=>{const v=roomClock()-de;return {...done,F,q:v<1800?w.q++:w.q+floor(v/700),p:a.hp}};duelNote=note;sendLive();el('#again',o=>o.textContent='Revanche');rematch=lastFoe={peer:w.peer,k:w.k}
  later(()=>{if(duelNote===note){duelNote=null;sendLive()}},15000);loosen()}
 if(name==='round'&&!starting){rematch=null;if(w)dismissLink();else if(call?.s==='ask')dismiss('no');else if(call){call=null;demander15()}}
 if(name==='town'&&e.open&&w)dismissLink()
 if(name==='draw'||name==='ready')veiller15()
})
if(typeof setInterval==='function')setInterval(()=>veiller15(),400)
let rematch=null
function farewell(to,n,s){const note=()=>({to,n,s,i:floor(roomClock()/300)});duelNote=note;sendLive();for(const ms of [350,700,1050,1400])later(()=>{if(duelNote===note)sendLive()},ms);later(()=>{if(duelNote===note){duelNote=null;sendLive()}},2000);if(typeof setTimeout!=='function')duelNote=null}
function dismissLink(){const w=wire;loosen();farewell(w.peer,w.n,'bye');dire15()}
function replay(){
 const r=rematch;if(!r)return false
 if(call?.s==='asked'&&call.to===r.peer){answer(true);return true}
 if(call)return true
 if(!online.has(r.peer)){rematch=null;el('#again',o=>o.textContent='Rejouer');dire15(nameOf(r.k)+' n\u2019est plus là.','non');return true}
 invite(r.peer,r.k);return true
}
document.addEventListener('visibilitychange',()=>{sendLive(true);if(!document.hidden)veiller15()})
if(typeof window==='object'&&typeof window.addEventListener==='function')window.addEventListener('pagehide',()=>{if(wire?.equipe){equipe33.quitter();return}if(wire&&!ended){dismissLink();ended=paused=true}else if(call)dismiss('no')})
//@@ rencontres.js
'use strict'
const garrison=[
 {name:[8,2],look:{armure:'bronze',cape:'foret',cimier:'eventail',lame:'claire',blason:'forge'},wins:0},
 {name:[17,11],look:{armure:'jade',cape:'pourpre',cimier:'cornes',lame:'mer',blason:'renard'},wins:0},
 {name:[24,22],look:{armure:'argent',cape:'tournoi',cimier:'blanc',lame:'claire',blason:'soleil',monture:'pie'},wins:0}]
const spots=[[5.9,65.6,-1.4],[-5.6,71.4,2.2],[-10.9,69.4,-.95],[-8.2,64.2,1.4],[7.4,71.4,-2.4]]
const crew=[],friends=(keep.get('amis',[])||[]).filter(c=>typeof c==='string'&&decodeKnight(c)).slice(0,12)
const passing=new Map(),online=new Map(),villes=new Map();
let shareMe=keep.get('partage',true),foeLook=null,met=null,link='local'
const label={live:'en ligne',past:'de passage',friend:'ami',guard:'de la ville'}
const sameLook=(p,k)=>p.code===encodeKnight(k)
function roster(){
 const out=[],seen=new Set([encodeKnight(myKnight())]),add=(id,kind,k,live)=>{const code=encodeKnight(k);if(out.length>=5||kind!=='live'&&seen.has(code))return;seen.add(code);out.push({id,kind,k,code,live})}
 let L=[...online].filter(([,o])=>o.town);if(L.length>5){const loin=([id,o])=>hypot(o.x-a.x,o.z-a.z)-(crew.some(p=>p.id==='o'+id)?5:0);L=L.map(q=>[loin(q),q]).sort((x,y)=>x[0]-y[0]).map(q=>q[1])}
 for(const [id,o] of L)add('o'+id,'live',o.k,o)
 friends.forEach(c=>add('f'+c,'friend',decodeKnight(c)))
 for(const [id,k] of passing)add('p'+id,'past',k)
 garrison.forEach((k,i)=>{if(out.length<3)add('g'+i,'guard',k)})
 return out
}
function newcomer(){
 const p=fighter(blue,true)
 Object.assign(p,{x:0,z:0,h:0,k:'',u:0,floor:0,walk:0,v:0,block:0,recoil:0,alt:0,spin:0,flash:0,rx:0,rz:0,pelvis:0,lastLeg:0,lastStep:-9,wobble:0,dodgeSide:1,tuck:0,calm:1,salute:0,force:0,loot:null,carry:null,second:false,air:null,look:null,armed:false})
 p.root.traverse(m=>{m.castShadow=false});p.accents.lamp.visible=false;p.accents.signal.visible=false
 p.accents.stars.visible=p.accents.swipe.visible=false
 const tag=document.createElement?.('div');if(tag){tag.className='tag';$('#tags').append?.(tag)}
 p.tag=tag;crew.push(p);return p
}
let builtAt=-9,assis14=-9,compte14=-1
function seat(d){
 const list=roster();let used=0
 for(const r of list){
  let p=crew.find(p=>p.id===r.id)
  if(!p){
   p=crew.find(p=>!p.id||!list.some(q=>q.id===p.id))
   if(!p){if(crew.length>=5||t-builtAt<.5)continue;builtAt=t;p=newcomer()}
   p.id=r.id;p.code='';const s=spots[crew.indexOf(p)%spots.length],w=r.live?r.live:toWorld(s[0],s[1])
   Object.assign(p,{x:w.x,z:w.z,h:r.live?r.live.h:gateAngle+s[2],home:s});p.root.position.set(p.x,0,p.z);p.root.rotation.y=p.h;for(const l of p.legs){l.px=null;l.swing=null}
  }
  p.kind=r.kind;p.live=r.live;p.name=knightName(r.k.name);p.knight=r.k
  const surnom=r.live?.ti||'';if(p.code!==r.code||p.surnom!==surnom){if(p.code!==r.code){p.code=r.code;dress(p,r.k.look);p.root.traverse(m=>{m.castShadow=false})}p.surnom=surnom
   if(p.tag){const s=document.createElement('small');s.textContent=label[r.kind]+(r.k.wins?' · '+r.k.wins+(r.k.wins>1?' victoires':' victoire'):'');if(surnom){const e=document.createElement('em');e.textContent=surnom;p.tag.replaceChildren(p.name,e,s)}else p.tag.replaceChildren(p.name,s)}}
  used++
 }
 for(const p of crew)if(!list.some(r=>r.id===p.id))p.id=null
}
const viewer=V()
const tours29=[0,.55,-.55,1.1,-1.1,1.7,-1.7,2.3,-2.3]
function placeLibre29(p,x,z){if(hypot(x-a.x,z-a.z)<2.15||degage29(x,z,.62)<.9)return false;for(const q of crew)if(q!==p&&q.id&&hypot(q.x-x,q.z-z)<1.5)return false;const o=place10(x,z,.5);return hypot(o.x-x,o.z-z)<.04}
function laisserPlace29(p,d){
 const g=p.marge29?.home===p.home?p.marge29:p.marge29={home:p.home,x:p.x,z:p.z,quand:0,but:null,v:0}
 if(t>g.quand||t<g.quand-2){g.quand=t+.4
  if(!placeLibre29(p,p.x,p.z)){if(!g.but||!placeLibre29(p,g.but[0],g.but[1])){g.but=null;const h=atan2(p.x-a.x,p.z-a.z);for(const r of [2.5,3.3,4.2]){for(const k of tours29){const x=a.x+sin(h+k)*r,z=a.z+cos(h+k)*r;if(placeLibre29(p,x,z)){g.but=[x,z];break}}if(g.but)break}}}
  else if(hypot(p.x-g.x,p.z-g.z)>.15&&hypot(g.x-a.x,g.z-a.z)>3.6&&placeLibre29(p,g.x,g.z))g.but=[g.x,g.z]}
 if(!g.but){g.v=0;return 0}
 const x=g.but[0]-p.x,z=g.but[1]-p.z,L=hypot(x,z);if(L<.05){g.but=null;g.v=0;return 0}
 g.v=mix(g.v,min(p.ride?2.2:1.8,L*2.2+.25),min(1,d*5));const m=min(L,g.v*d),r31=p.ride?.6:.4,[X,Z]=vers31(p,...g.but),u=X-p.x,w=Z-p.z,U=hypot(u,w)||1,fait=glisse31(p,u/U*m,w/U*m,r31)
 g.bute=fait<m*.3?(g.bute||0)+d:0;if(g.bute>1){g.but=null;g.bute=0;g.quand=0}
 const D=dist(p,a);if(D<1.25&&D>.01)glisse31(p,(p.x-a.x)/D*(1.25-D),(p.z-a.z)/D*(1.25-D),r31)
 return m>.0005?atan2(-u,-w)||1e-6:0}
const selle13=p=>{const l=p.knight?.look,k=l?.monture;if(!k||k==='pied'||p.live&&!p.live.ride||!steeds[k]||R.software||typeof yard!=='object'||!yard.ready||typeof aisance!=='object')return true;const e=blasons[l.blason]?l.blason:'croix';if(yard.arts.has(e)&&yard.shapes.has(k))return true
 if(!aisance.travaux.some(o=>o.nom==='monture'))etaler((function*(){yield* broderBadge13(e);yield;steedShape(k)})(),'monture');return false}
roam.guests=d=>{
 {const n=online.size*1e4+friends.length*100+passing.size;if(online.size||n!==compte14||t-assis14>.4||t<assis14){assis14=t;compte14=n;seat(d)}}
 oeil14.lire()
 for(const p of crew){
  if(p.id&&p.live&&!p.root.visible){p.x=p.live.x;p.z=p.live.z;p.h=p.live.h}
  if(p.id&&p.vu13!==p.id){if(!selle13(p)){p.root.visible=p.shadow.visible=false;nommer14(p,false);continue}p.vu13=p.id}
  const on=!!p.id&&here.z>21&&dist(p,a)<40&&hypot(camera.position.x-p.x,camera.position.z-p.z)>(degage29(p.x,p.z,.6)<.2?min(3.2,.62*hypot(camera.position.x-a.x,camera.position.z-a.z)):1.7)&&!p.hors12&&!(sheet&&sheet.tab!=='rencontre'&&dist(p,a)<5.5);p.root.visible=p.shadow.visible=on;if(!on){const q=pals.get(p);if(q)q.g.visible=false;nommer14(p,false);continue}
  const L=dist(p,a),X=p.x,Z=p.z,H=p.h;p.salute=max(0,p.salute-d)
  const kind=p.knight.look.monture,up=kind&&kind!=='pied'&&(!p.live||p.live.ride);if(up?p.ride?.kind!==kind:p.ride){if(up){mountUp(p,kind,true);p.ride.m.castShadow=false}else dismount(p,true)}
  if(p.live){
   const g=p.live,gap=hypot(g.x-p.x,g.z-p.z);if(gap>6){p.x=g.x;p.z=g.z;for(const l of p.legs)l.px=null}else{const k=min(1,d*7);p.x=mix(p.x,g.x,k);p.z=mix(p.z,g.z,k)}
   p.h+=angleDiff(g.h,p.h)*min(1,d*9);if(g.wave>(p.waved||0)){p.waved=g.wave;p.salute=1.1}
  }else{
   const rest=gateAngle+p.home[2],pas29=laisserPlace29(p,d);p.h+=angleDiff(pas29||(L<4?angle(p,a):rest+.25*sin(t*.4+p.home[0])),p.h)*min(1,d*(pas29?6:3.5))
   if(t-greeted<.1&&L<7)p.salute=1.1
   if(L<1.15&&L>.01){const h=angle(p,a);move(a,h,1.15-L)}
  }
  const D=oeil14.loin(p.x,p.z),vu=oeil14.voit(p.x,p.floor+1.3,p.z,2.3),r14=p.live?0:!vu?1e9:oeil14.repos(D-1.5,true);p.attend=min(.1,(p.attend||0)+d);p.recul14=(p.recul14||0)+d
  if(p.recul14+.003>=(vu&&!p.vu14||hypot(p.root.position.x-p.x,p.root.position.z-p.z)>.6?0:r14)){p.recul14=0;const e=p.attend;p.attend=0;if(p.ride)rideStep(p,p.live?d:e,min(11,hypot(p.x-X,p.z-Z)/d),angleDiff(p.h,H)/d);if(L<24){animate(p,e);p.cape.flush()}palStep(p,p.live?d:e,L<22)}p.vu14=vu

  p.accents.signal.visible=false
 }
}
function nommer14(p,vu,x,y){
 const e=p.tag;if(!e)return;if(p.nom14!==vu){p.nom14=vu;e.style.display=vu?'block':'none'}if(!vu)return
 const ou=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`;if(p.ou14!==ou)e.style.transform=p.ou14=ou
}
const rang26=[],pris26=[]
listeners.push((name,e)=>{
 if(name==='draw'&&roam.active){
  const quiet=!!(speech||pastime),low=innerHeight<521,row=low?82:clamp(innerHeight*.17,95,173);rang26.length=pris26.length=0;for(const p of crew)if(p.id&&p.tag&&p.root.visible){p.d26=dist(p,a);rang26.push(p)}rang26.sort((p,q)=>p.d26-q.d26)
  for(const p of rang26){
   if(p.d26>=17){nommer14(p,false);continue}
   viewer.set(p.x,p.floor+2.62+(p.ride?.8:0),p.z).project(camera);const px=(viewer.x+1)*innerWidth/2,py=(1-viewer.y)*innerHeight/2,fond=viewer.z
   if(p.d26<6&&a.root.visible){viewer.set(a.x,a.floor+1.6,a.z).project(camera);if(fond>viewer.z&&abs((viewer.x+1)*innerWidth/2-px)<innerHeight*.085){nommer14(p,false);continue}}
   const seen=viewer.z<1&&abs(viewer.x)<1.05&&viewer.y>-1.05&&!quiet&&py>(low?104:112)&&!(px<270&&py<(low?148:182))&&!(px>innerWidth-190&&py<150)&&!(msg>0&&abs(px-innerWidth/2)<240&&py>row-6&&py<row+74)
   const w=p.name.length*(low?3.9:4.7)+9,h=low?44:54,jeu=p.nom14?-5:7;let libre=true;if(seen)for(const q of pris26)if(abs(q[0]-px)<q[2]+w+jeu&&abs(q[1]-py)<(q[3]+h)/2+jeu){libre=false;break}if(seen&&libre)pris26.push([px,py,w,h])
   nommer14(p,seen&&libre,px,py)
  }
 }
 if(name==='town')for(const p of crew){p.root.visible=p.shadow.visible=false;const q=pals.get(p);if(q)q.g.visible=false;nommer14(p,false)}
 if(name==='look'||name==='end'||name==='town')announce()
 if(name==='round'){if(foeLook){if(foeLook.look)dress(b,foeLook.look);else undress(b);say('Duel contre '+(typeof foeLook.name==='string'?foeLook.name:knightName(foeLook.name)),2.4)}else undress(b)}
 if(name==='town'&&e.open)foeLook=null
})
roam.guestAt=h=>{const w=toWorld(h.x,h.z);let best=null,near=2.1;for(const p of crew)if(p.id&&p.root.visible){const L=hypot(p.x-w.x,p.z-w.z);if(L<near){near=L;best=p}}return best}
roam.meet=p=>{
 met=p;p.salute=a.salute=1.1;greeted=t;signal('salute',{})
 openSheet({id:'rencontre',name:p.name,who:'Chevalier '+label[p.kind],tabs:['rencontre'],say:p.kind==='guard'?'Je garde la place. Montre-moi ta garde.':'Bien rencontré.'})
}
function challenge(k){foeLook=k;closeSheet();bot=true;reset()}
const list=(k)=>[['armure','Armure'],['cape','Couleurs'],['cimier','Cimier'],['compagnon','Compagnon'],['monture','Monture']].filter(([f])=>k.look[f]&&!['seul','pied'].includes(k.look[f])).map(([f,l])=>l+' : '+wares[f].items[k.look[f]].name)
panes.rencontre=(body,cta)=>{
 const k=met.knight,code=encodeKnight(k);$('#sheetNote').textContent='Le défi se joue contre l\u2019ordinateur, dans cette tenue.'
 body.replaceChildren(make('p','',list(k).join('\n')),...(met.kind==='guard'?[]:[make('p','code',code)]))
 body.firstChild.style.whiteSpace='pre-line'
 if(met.kind!=='guard'&&!friends.includes(code)){const b=make('button','','Ajouter à mes amis');b.type='button';b.onclick=()=>{addFriend(code);renderSheet()};body.append(b)}
 cta.hidden=false;cta.disabled=false;cta.textContent='Défier';cta.onclick=()=>challenge(k)
 const peer=met.kind==='live'&&met.live&&online.get(met.id?.slice(1))?met.id.slice(1):null
 if(peer){$('#sheetNote').textContent='En direct : vous vous battez l\u2019un contre l\u2019autre, à l\u2019arme de départ, sans tonneaux.';cta.textContent='Défier en direct';cta.onclick=()=>{closeSheet();invite(peer,k)};const b=make('button','','Affronter sa copie');b.type='button';b.onclick=()=>challenge(k);body.append(b)}
}
function addFriend(code){
 const k=decodeKnight(code);if(!k)return 'Ce code n\u2019est pas valable. Vérifie chaque signe.'
 const clean=encodeKnight(k);if(clean===encodeKnight(myKnight()))return 'C\u2019est ton propre code.'
 if(friends.includes(clean))return 'Ce chevalier est déjà ton ami.'
 const connu=friends.findIndex(c=>c.slice(0,14)===clean.slice(0,14));if(connu>=0)friends.splice(connu,1)
 friends.unshift(clean);friends.length=min(friends.length,12);keep.set('amis',friends);tone(523,1046,.2,'triangle',.07);return ''
}
let notice='',typed=''
panes.registre=(body,cta)=>{
 cta.hidden=true;const me=myKnight(),card=make('div','card'),row=(...x)=>{const r=make('div','line');r.append(...x);return r},btn=(text,fn,cls='')=>{const b=make('button',cls,text);b.type='button';b.onclick=fn;return b}
 const roll=i=>()=>{purse.name[i]=(purse.name[i]+1+Math.floor(Math.random()*30))%32;savePurse();renderSheet()}
 const copy=btn('Copier',async()=>{try{await navigator.clipboard.writeText(encodeKnight(me));copy.textContent='Copié'}catch{copy.textContent='Note-le'}})
 card.append(make('strong','',knightName(me.name)),make('span','',purse.wins+(purse.wins>1?' victoires':' victoire')+' · '+purse.duels+(purse.duels>1?' duels':' duel')),row(btn('Autre prénom',roll(0)),btn('Autre surnom',roll(1))),make('small','','Ton code de chevalier'),row(make('b','code',encodeKnight(me)),copy))
 const input=make('input');input.id='friendCode';input.maxLength=140;input.placeholder='ABCD-EFGH-JKL';input.autocomplete='off';input.spellcheck=false;input.setAttribute('aria-label','Code d\u2019un ami');input.value=typed;input.oninput=()=>typed=input.value
 const add=()=>{notice=addFriend(input.value);if(!notice){typed='';notice='Il t\u2019attend sur la place.'}renderSheet()};input.onkeydown=e=>{if(e.key==='Enter')add()}
 const rows=friends.map(c=>{const k=decodeKnight(c);return row(make('span','grow',knightName(k.name)),btn('Défier',()=>challenge(k)),btn('Retirer',()=>{friends.splice(friends.indexOf(c),1);keep.set('amis',friends);renderSheet()}))})
 body.replaceChildren(card,make('h3','','Chevaliers amis'),row(input,btn('Ajouter',add,'gold')),...(notice?[make('p','notice',notice)]:[]),...rows)
 if(link!=='local'){const l=make('label'),c=make('input');c.type='checkbox';c.checked=shareMe;c.onchange=()=>{shareMe=c.checked;keep.set('partage',shareMe);announce()};l.append(c,'Montrer mon chevalier aux autres joueurs');body.append(l)}
 const live=[...online.values()].length;$('#sheetNote').textContent=link==='local'?'Échange ton code : la tenue de ton ami apparaîtra sur ta place.':live?live+(live>1?' joueurs en ligne':' joueur en ligne')+' en ce moment.':'Personne d\u2019autre en ligne pour l\u2019instant.'
}
let sendLive=()=>{},announce=()=>{}
const liaison13={etat:typeof globalThis.claude?.use==='function'?'attente':'absente',de:Date.now(),code:''}
const ouJeSuis=()=>wire?'duel':document.hidden?'cote':typeof equipe33==='object'&&equipe33.salon?'salon':partie.courante==='visite'?'visite':typeof accueil==='object'&&accueil.ouvert?'menu':roam.active?'ville':ended?'fin':'duel'
const lieux15=['menu','ville','duel','visite','fin','cote','salon'],libre15=o=>!o.absent&&(['menu','ville','fin'].includes(o.etat)||!o.etat&&o.town)
const presents15={grace:6000,moi:new Set(),cle:''}
function accueillir15(p){
 const connu=online.get(p.peer);if(connu&&connu.pair===p){connu.absent=0;return}
 const s=p.presence&&typeof p.presence==='object'?p.presence:{},k=connu&&connu.code===s.k?connu.k:typeof s.k==='string'&&s.k.length<240?decodeKnight(s.k):null
 if(!k||!finite(s.x,120)||!finite(s.z,120)||!finite(s.h,1e4)){if(connu&&wire?.peer!==p.peer)online.delete(p.peer);else if(connu){connu.pair=p;connu.absent=0;hear(p.peer,s.d,connu.k)}return}
 const d=s.d&&typeof s.d==='object'?s.d:null,o=connu||{}
 Object.assign(o,{k,code:s.k,pair:p,absent:0,by:typeof p.by==='string'?p.by:'',etat:lieux15.includes(s.s)?s.s:'',x:s.x,z:s.z,h:s.h,town:s.town===1,ride:s.ride===1,wave:finite(s.wave,1e14)?s.wave:0,ti:titreRecu12(s.ti),g:Number.isInteger(s.g)&&s.g>=0&&s.g<3.3e6?s.g:0,vers:d&&typeof d.to==='string'?{to:d.to,s:d.s}:null,ville:s.vo===1});online.set(p.peer,o)
 hear(p.peer,s.d,k);if(s.vi)colis15.lire(p.peer,s.vi);if(!connu)signal('ami',{peer:p.peer,o})
}
const colis15={demande:null,envoi:null,tasse:false,bat:false,r:0,morceau:1700,
 dire(){const {demande:D,envoi:E,r}=colis15;return D||E?.i>=0?{...D?{de:D.peer,n:D.n}:{},...E?.i>=0?{a:E.a,m:E.n,i:E.i,N:E.L.length,s:E.L[E.i]}:{},r}:null},
 demander(peer){const C=colis15;C.demande?.fin(null);return new Promise(ok=>{
  const D=C.demande={peer,n:token(),recu:[],N:0,fin(code){if(C.demande!==D)return;C.demande=null;sendLive(true);ok(code)}};C.battre();if(typeof setTimeout==='function')setTimeout(()=>D.fin(null),14000)})},
 battre(){const C=colis15;if(C.bat||typeof setTimeout!=='function')return;C.bat=true;const tour=()=>{
  if(wire){C.envoi=null;C.demande?.fin(null)}
  const E=C.envoi;if(E){const v=online.get(E.a)?.pair.presence?.vi;if(Date.now()>E.fin||v?.n!==E.n||v.de!==myPeer)C.envoi=null;else E.i=(E.i+1)%E.L.length}
  C.r=(C.r+1)%1000;sendLive(true);if(C.envoi||C.demande)setTimeout(tour,150);else C.bat=false};tour()},
 lire(peer,v){
  const C=colis15,D=C.demande;if(!v||typeof v!=='object')return
  if(v.de===myPeer&&finite(v.n,1e9)&&!wire&&!C.envoi&&!C.tasse&&shareMe&&keep.get('villeOuverte',true)!==false&&partie.courante!=='visite'){
   C.tasse=true;visite.code().then(c=>{const L=[];for(let i=0;i<c.length;i+=C.morceau)L.push(c.slice(i,i+C.morceau));if(L.length<=40){C.envoi={a:peer,n:v.n,L,i:-1,fin:Date.now()+16000};C.battre()}}).catch(()=>{}).finally(()=>C.tasse=false)}
  if(D&&v.a===myPeer&&v.m===D.n&&peer===D.peer&&typeof v.s==='string'&&v.s.length<=C.morceau&&finite(v.N,40)&&v.N>0&&finite(v.i,40)&&v.i>=0&&v.i<v.N){D.N=v.N;D.recu[v.i]=v.s;let n=0;for(let i=0;i<v.N;i++)n+=D.recu[i]!==undefined;if(n===v.N)D.fin(D.recu.slice(0,v.N).join(''))}}}
function trier15(){
 const q=Date.now();for(const [id,o] of online)if(o.absent&&wire?.peer!==id&&q-o.absent>presents15.grace)online.delete(id)
 const cle=[...online].map(([id,o])=>id+o.k.name+o.etat+(o.absent?'-':'')+(o.vers?.s||'')).join()+presents15.moi.size;if(cle!==presents15.cle){presents15.cle=cle;signal('joueurs',{n:online.size})}
}
const titreRecu12=k=>typeof k==='string'&&typeof exploits12==='object'&&Object.hasOwn(exploits12.faits,k)&&exploits12.faits[k].titre?exploits12.beau(exploits12.faits[k].titre):''
const finite=(n,m)=>typeof n==='number'&&Number.isFinite(n)&&abs(n)<=m
async function connect(){
 const host=globalThis.claude;if(!host?.use)return
 const quiet=p=>Promise.resolve(p).catch(()=>null)
 const relie=(e,code='')=>{if(liaison13.etat===e||liaison13.etat==='fermee')return;Object.assign(liaison13,{etat:e,de:Date.now(),code});signal('joueurs',{n:online.size})}
 let vue=false,tombe=0;const fil=c=>{if(typeof clearTimeout==='function')clearTimeout(tombe);if(c){vue=true;relie('ouverte')}else if(!vue)relie('attente');else if(typeof setTimeout==='function')tombe=setTimeout(()=>relie('coupee'),2000)}
 const finie=e=>{if(typeof clearTimeout==='function')clearTimeout(tombe);presents15.moi.clear();const w=wire;online.clear();relie('fermee',e?.code||'');if(w&&!ended)interrupt('La liaison est fermée');signal('joueurs',{n:0})}
 quiet(host.use('room')).then(room=>{
  if(!room){relie('fermee');return}
  try{room.onConnection?.(fil,finie)}catch{}
  link='room';let last=0,sent='',wave=0
  listeners.push(name=>{if(name==='salute')wave=Date.now()})
  sendLive=vite=>{
   const now=Date.now(),foule=online.size>3;if(!vite&&abs(now-last)<(duelNote?foule?62:42:foule?170:110))return
   const me=!shareMe&&!duelNote?{k:null,s:null,x:null,z:null,h:null,town:null,wave:null,ride:null,g:null,d:null,ti:null,vi:null,vo:null,b:null}:{b:Math.floor(now/4000)%1e4,ti:typeof exploits12==='object'&&partie.courante!=='visite'?exploits12.etat.titre||null:null,k:encodeKnight(myKnight()),s:ouJeSuis(),x:+a.x.toFixed(2),z:+a.z.toFixed(2),h:+a.h.toFixed(2),town:roam.active?1:0,wave,ride:a.ride?1:0,g:typeof cadran12==='object'?cadran12.envoi():0,d:duelNote?.()||null,vi:wire?null:colis15.dire(),vo:keep.get('villeOuverte',true)!==false?1:0},key=JSON.stringify(me)
   if(key===sent)return
   last=now;sent=key;quiet(room.presence(me))
  }
  listeners.push(name=>{if(name==='tick'&&t%1<.02||name==='town'||name==='look'||name==='exploit')sendLive()})
  const base=roam.guests;roam.guests=d=>{base(d);sendLive()}
  const fautes=new Set()
  room.onPeers(({peers})=>{
   const la=new Set(),moi=new Set();for(const p of peers)if(p.sameTab)myPeer=p.peer
   for(const p of peers){
    if(p.sameTab||p.kind!=='viewer')continue;if(p.isMe){moi.add(p.peer);continue}la.add(p.peer)
    try{accueillir15(p)}catch(e){if(!document.body)throw e;if(!fautes.has(e.message)){fautes.add(e.message);console.error('présence',e)}}
   }
   presents15.moi=moi;for(const [id,o] of online)if(!la.has(id)&&!o.absent)o.absent=Date.now();trier15()
  },finie);sendLive();if(typeof setInterval==='function')setInterval(()=>{trier15();if(document.hidden)return;if(!roam.active||paused)sendLive()},600)
 })
 const [db,user]=await Promise.all([quiet(host.use('db')),quiet(host.use('user'))])
 if(!db)return
 if(link==='local')link='db'
 const id=user?await quiet(user.id()):null;let stored=null,busy=false,pose9=0,tard9=0
 announce=async()=>{
  sendLive();if(!id||busy)return
  if(partie.courante==='visite'||partie.monde)return
  const code=shareMe?encodeKnight(myKnight()):'';busy=true;const ville=code&&typeof visite==='object'&&keep.get('villeOuverte',true)!==false?await visite.code().catch(()=>''):'',tout=code+'|'+ville;if(tout===stored){busy=false;return}
  if(stored&&stored.split('|')[0]===code&&Date.now()-pose9<20000){busy=false;clearTimeout(tard9);tard9=setTimeout(()=>announce(),21000);return}
  try{const doc=db.doc('chevaliers/'+id);if(code)await doc.set({code,at:Date.now(),...ville?{ville}:{}}).catch(()=>doc.set({code:code.slice(0,14),at:Date.now()}));else await doc.delete();stored=tout;pose9=Date.now()}catch{stored=tout}busy=false
 }
 db.collection('chevaliers').orderBy('at','desc').limit(12).onSnapshot(snap=>{
  passing.clear();villes.clear();for(const doc of snap.docs){if(doc.id===id)continue;const d=doc.data(),k=decodeKnight(d?.code);if(k){passing.set(doc.id,k);if(typeof d.ville==='string'&&d.ville.length<60000)villes.set(doc.id,{k,code:d.ville,at:+d.at||0})}}signal('joueurs',{n:online.size})
 },()=>passing.clear())
}
connect()
//@@ jeux.js
'use strict'
const el=(q,fn)=>{const o=$(q);if(o)fn(o);return o},pick2=(list,k)=>list[floor(k*list.length)%list.length]
const button=(text,fn,cls='')=>{const b=make('button',cls,text);b.type='button';b.onclick=fn;return b}
const gain=(n,why)=>{purse.coins+=n;savePurse();coinSound();say('+'+n+' pièces'+(why?' · '+why:''),2.6);hudKey=''}
function speak(who,text,options=[],n=null){
 const box=$('#talk');if(!box||typeof box.append!=='function'){speech={who,text,options};return}
 speech={who,text,options,x:here.x,z:here.z,...n&&twoShot(n)};$('#talkWho').textContent=who;$('#talkText').textContent=text
 $('#talkRow').replaceChildren(...(options.length?options:[['Merci',hush]]).map(([l,fn],i)=>button(l,()=>{speech=null;box.hidden=true;fn?.();hudKey=''},i===0&&options.length?'gold':'')));box.hidden=false;hudKey=''
}
function twoShot(n){
 const q=toWorld(n.g.position.x,n.g.position.z),dx=q.x-a.x,dz=q.z-a.z,L=hypot(dx,dz)||1,ux=dx/L,uz=dz/L;let best=0,room=-1
 for(const s of [1,-1])for(const back of [.62,.2]){const ox=-ux*back+uz*s*(1-back*.3),oz=-uz*back-ux*s*(1-back*.3),h=atan2(ox,oz);let free=0;for(let i=1;i<=11;i++){const r=i*.42,p=toTown(a.x+dx/2+sin(h)*r,a.z+dz/2+cos(h)*r);if(!clearView(p.x,p.z,a.floor+1.6))break;free=r}if(free>room+.3){room=free;best=h}}
 const small=n.spec?.child||n.g.scale.y<.85;return {face:atan2(-dx,-dz),shot:{yaw:best,zoom:4.25,pitch:small?.16:.1,x:dx/2,z:dz/2,y:small?-.32:-.1}}
}
const hush=()=>{speech=null;el('#talk',o=>o.hidden=true);hudKey=''}
const errands={
 brioche:{from:'perrine',name:'Une brioche pour la capitaine',pay:25,ask:'Ma brioche sort du four, et la capitaine Maëlle lève l\u2019ancre bientôt. Tu la lui portes, tiède ?',steps:[{talk:'maelle',hint:'Porter la brioche à Maëlle, sur le quai',text:'Une brioche de Perrine ! Encore tiède. Tu cours vite, chevalier.'}]},
 moustique:{from:'lison',name:'Le chat Moustique',pay:30,ask:'Mon chat Moustique a disparu ! Il aime l\u2019odeur du poisson. Tu m\u2019aides à le retrouver ?',steps:[{find:'chat',hint:'Chercher Moustique du côté du port'},{talk:'lison',hint:'Ramener Moustique à Lison',text:'Moustique ! Vilain chat. Merci, merci, merci !'}]},
 pages:{from:'ysee',name:'Les trois pages envolées',pay:35,ask:'Le vent m\u2019a pris trois pages de mon traité. Je les ai vues filer vers l\u2019arène, les lices et le quai.',steps:[{find:'page',count:3,hint:'Retrouver les trois pages d\u2019Ysée'},{talk:'ysee',hint:'Rapporter les pages à Ysée',text:'La page sur les parades était la plus précieuse. Lis-la : bloque au tout dernier moment.'}]},
 sardines:{from:'rozenn',name:'Deux poissons pour l\u2019étal',pay:25,ask:'Mon étal est vide avant midi ! Rapporte-moi deux prises du ponton, n\u2019importe lesquelles.',steps:[{count:2,on:'fish',hint:'Pêcher deux prises au bout du ponton'},{talk:'rozenn',hint:'Livrer la pêche à Rozenn',text:'Belle pêche ! Tu sens la sardine, chevalier. C\u2019est un compliment.'}]},
 lance:{from:'brune',name:'Le c\u0153ur de l\u2019écu',pay:30,ask:'Tu crois savoir viser ? Trois passes à la quintaine. Reviens quand tu auras cinq points.',steps:[{on:'quintain',need:5,hint:'Marquer cinq points à la quintaine'},{talk:'brune',hint:'Retrouver Dame Brune',text:'Cinq points, et tu tiens encore debout. Il y a de l\u2019espoir.'}]},
 refrain:{from:'florimond',name:'Un refrain pour la ville',pay:20,ask:'Je compose une chanson sur la politesse. Salue cinq habitants, et j\u2019aurai mon refrain.',steps:[{on:'wave',count:5,hint:'Saluer cinq habitants différents'},{talk:'florimond',hint:'Retrouver Florimond',text:'« Il salua le garde, il salua le vent\u2026 » Magnifique. Et c\u2019est toi, le héros !'}]},
 recit:{from:'anselme',name:'Un duel à raconter',pay:35,ask:'Mes histoires sont usées. Gagne un duel, et viens m\u2019en raconter une neuve.',steps:[{on:'win',count:1,hint:'Gagner un duel'},{talk:'anselme',hint:'Raconter le duel à Anselme',text:'Et là, il a reculé ? Ha ! Je la raconterai mieux que toi.'}]}}
const duty=keep.get('services',null)||{open:{},done:[]};if(!duty.open||!Array.isArray(duty.done))Object.assign(duty,{open:{},done:[]})
for(const k of Object.keys(duty.open))if(!errands[k])delete duty.open[k]
const saveDuty=()=>keep.set('services',duty),stepOf=k=>errands[k].steps[duty.open[k]?.s]
function advance(k){
 const o=duty.open[k],e=errands[k];if(!o)return
 o.s++;o.n=0;o.seen=[];if(o.s>=e.steps.length){delete duty.open[k];duty.done.push(k);saveDuty();gain(e.pay,e.name);a.cheerful=2.4;signal('service',{k});if(duty.done.length>=Object.keys(errands).length&&!purse.owned.monture.includes('licorne')){purse.owned.monture.push('licorne');savePurse();speak('Toute la ville te remercie','Les sept services sont rendus. Étoile, la licorne, t\u2019attend à la Ménagerie.',[['L\u2019essayer',()=>guideTo(shops.find(s=>s.id==='menagerie'))],['Plus tard',hush]])}}else{saveDuty();say(e.steps[o.s].hint,3)}
 scatter()
}
function tally(what,n=1,tag){
 for(const k of Object.keys(duty.open)){const s=stepOf(k),o=duty.open[k];if(s?.on!==what)continue
  if(s.need){if(n>=s.need)advance(k);continue}
  if(tag!==undefined){o.seen??=[];if(o.seen.includes(tag))continue;o.seen.push(tag)}
  o.n=(o.n||0)+n;if(o.n>=s.count)advance(k);else{saveDuty();say(errands[k].name+' · '+o.n+' sur '+s.count,2)}}
}
talk=n=>{
 n.hop=.5;n.wave=.7;const f=300+floorMod(n.name.length*37,160);tone(f,f*.92,.12,'triangle',.05);const who=n.name+', '+n.job
 for(const k of Object.keys(duty.open)){const s=stepOf(k);if(s?.talk===n.id){speak(who,s.text,[['Avec plaisir',()=>advance(k)]],n);return}}
 const k=Object.keys(errands).find(k=>errands[k].from===n.id&&!duty.done.includes(k))
 if(k&&!duty.open[k]){speak(who,errands[k].ask,[['D\u2019accord',()=>{duty.open[k]={s:0,n:0};saveDuty();scatter();say(errands[k].steps[0].hint,3.4)}],['Plus tard',hush]],n);return}
 if(k&&duty.open[k]){speak(who,'Alors ? '+stepOf(k).hint+'.',[['J\u2019y vais',hush],['Me guider',()=>guideTo(k)]],n);return}
 const personal=contract&&rand()<.25?'Ce défi, « '+contracts[contract].name+' », ça se tente.':purse.wins>4&&rand()<.25?purse.wins+' victoires ! On parle de toi au marché.':null
 speak(who,personal||n.lines[n.said++%n.lines.length],[['Bonne journée',hush]],n)
}
listeners.push((name,e)=>{
 if(name==='salute'&&roam.active)for(const n of folk)if(n.close<6)tally('wave',1,n.id)
 if(name==='end'&&e.win)tally('win')
})
const feathers=[[7.1,31.3],[-4.8,35.3],[3.6,42.7],[-10.6,56.6],[14.7,63.2],[-3.1,82],[8.4,80],[34.3,50.7],[32.8,84.8],[50.8,77.4],[-36.8,81.3],[-48.2,57]]
const treasure=keep.get('plumes',[]);const trove=[];let quillShape=null
const pageSpots=[[2.7,31.5],[-46.4,81],[31.4,55.6]],catSpot=[30.6,80.6]
function thing(kind,x,z,id){
 const g=group(town,x,ground(x,z),z);if(kind==='plume'&&!R.software&&typeof plumes13==='object')plumes13.poser(g)
 else if(kind==='plume'){if(!quillShape){const M=new Mason();for(const s of [1,-1])for(let i=0;i<9;i++){const u=i/9,v=(i+1)/9,w=q=>.115*sin(PI*clamp(.1+q*.88))**.7,c=mixColor(0xffc83c,0xfff2b8,u),p=(q,f)=>[f*w(q)*(1+.12*(i%2)),q*.62,.09*sin(q*2.2)];M.sheet([p(u,0),p(u,s),p(v,s),p(v,0)],c,0,{glow:.5})}M.cyl(0,.1,.0,.012,.008,.36,0xc98a1c,0,5);quillShape=M.geometry()}const m=new T.Mesh(quillShape,stoneWork??=cityMaterial());m.position.y=.55;m.rotation.z=.3;g.add(m);m.castShadow=!R.software;ring(g,0,0,.4,.05,0xffd97a,.05)}
 else if(kind==='page'){const M=new Mason();M.sheet([[.19,.02,.14],[-.19,.05,.14],[-.19,.02,-.14],[.19,.06,-.14]],0xfff6de,0);for(let i=0;i<4;i++)M.box(0,.062,-.08+i*.05,.26,.004,.012,0x7a5a44);M.build(g).position.y=.1;ring(g,0,0,.42,.05,0xfff3d0,.05)}
 else{const q=petMesh('chat',g);q.gait.uGait.value.set(0,0,.3,0);g.scale.setScalar(1.1);g.rotation.y=2.2;g.userData.pet=q}
 trove.push({kind,x,z,g,id})
}
function scatter(){
 if(!builtTown)return
 for(const o of trove)town.remove(o.g);trove.length=0
 feathers.forEach(([x,z],i)=>{if(!treasure.includes(i))thing('plume',x,z,i)})
 if(stepOf('pages')?.find)pageSpots.forEach(([x,z],i)=>{if(!duty.open.pages.seen?.includes(i))thing('page',x,z,i)})
 if(stepOf('moustique')?.find)thing('chat',...catSpot,0)
}
function gather(d){
 for(const o of [...trove]){
  const L=hypot(here.x-o.x,here.z-o.z);if(o.kind!=='chat'&&!(o.kind==='plume'&&!R.software&&typeof plumes13==='object')){o.g.children[0].rotation.y=t*1.5;o.g.children[0].position.y=(o.kind==='plume'?.5:.16)+.07*sin(t*2.4+o.id)}
  if(L>1.05)continue
  town.remove(o.g);trove.splice(trove.indexOf(o),1);burst(a,a.h,'block');tone(1046,1568,.25,'triangle',.08);tone(1568,2093,.3,'sine',.05);a.cheerful=1.6
  if(o.kind==='plume'){treasure.push(o.id);keep.set('plumes',treasure);if(treasure.length>=feathers.length){if(!purse.owned.cimier.includes('dore'))purse.owned.cimier.push('dore');savePurse();speak('Les douze plumes d\u2019or','La ville n\u2019a plus de secret pour toi. Le Panache d\u2019or t\u2019attend chez S\u0153ur Isaure.',[['Magnifique',hush]])}else gain(10,'plume d\u2019or '+treasure.length+' sur '+feathers.length)}
  else if(o.kind==='page'){const q=duty.open.pages;q.seen??=[];q.seen.push(o.id);q.n=q.seen.length;if(q.n>=3)advance('pages');else{saveDuty();say('Page retrouvée · '+q.n+' sur 3',2.4)}}
  else{say('Moustique te suit !',2.4);advance('moustique')}
 }
 const lost=duty.open.moustique?.s===1;if(lost){if(!stray){const g=group(world);stray={g,...petMesh('chat',g),x:a.x+1,z:a.z+1,h:a.h,step:0};g.scale.setScalar(1.1)}const s=stray,gx=a.x+1.5*sin(a.h+.7),gz=a.z+1.5*cos(a.h+.7),L=hypot(gx-s.x,gz-s.z);if(L>9){s.x=gx;s.z=gz}else if(L>.3){const v=min(L*3,6)*d;s.x+=(gx-s.x)/L*v;s.z+=(gz-s.z)/L*v;s.h+=angleDiff(atan2(s.x-gx,s.z-gz),s.h)*min(1,d*9);s.step+=v*5}s.g.visible=true;s.g.position.set(s.x,level(s.x,s.z),s.z);s.g.rotation.y=s.h;s.gait.uGait.value.set(s.step,min(.7,L),.4,0)}
 else if(stray)stray.g.visible=false
}
let stray=null
const nodes={passage:[0,22],parvis:[0,33.5],rue:[1.4,42.5],arche:[0,51.5],sud:[0,57],fontaine:[-2.6,61.6],so:[-6.8,61],se:[6.8,61],ouest:[-7.4,67],est:[7.4,67],no:[-6.4,73.2],ne:[5.9,73],nord:[0,79.4],portemer:[17,67],descente:[27,67],quai:[31.6,67],quaisud:[31.8,53],quainord:[32.4,75.7],quaifin:[31.8,84],bout:[48.6,76],portelice:[-17,67],lice:[-30.2,67],licenord:[-32.7,75.9],licesud:[-34,58.6],piste:[-36.2,65.6],pisteest:[-34.9,69.4],pistenord:[-37.6,79.8],pistesud:[-37,58.6],ouestnord:[-44.8,80.7],ouestsud:[-47.8,58.4]}
const links='passage-parvis parvis-rue rue-arche arche-sud sud-fontaine fontaine-so sud-se so-ouest se-est ouest-no est-ne no-nord ne-nord est-portemer portemer-descente descente-quai quai-quaisud quai-quainord quainord-quaifin quainord-bout ouest-portelice portelice-lice lice-licenord lice-licesud lice-piste piste-pisteest pisteest-pistenord piste-pistesud licesud-pistesud pistenord-ouestnord ouestnord-ouestsud'.split(' ').map(s=>s.split('-'))
function way(from,to){
 const near=p=>Object.entries(nodes).sort((x,y)=>hypot(x[1][0]-p.x,x[1][1]-p.z)-hypot(y[1][0]-p.x,y[1][1]-p.z))[0][0],s=near(from),g=near(to),cost={[s]:0},prev={},open=new Set([s])
 while(open.size){const u=[...open].sort((x,y)=>cost[x]-cost[y])[0];open.delete(u);if(u===g)break;for(const [p,q] of links){const v=p===u?q:q===u?p:null;if(!v)continue;const c=cost[u]+hypot(nodes[u][0]-nodes[v][0],nodes[u][1]-nodes[v][1]);if(c<(cost[v]??1e9)){cost[v]=c;prev[v]=u;open.add(v)}}}
 const path=[];for(let v=g;v;v=prev[v])path.unshift(nodes[v]);const pts=[[from.x,from.z],...path,[to.x,to.z]]
 if(pts.length>2){const [p,q,r]=pts;if((q[0]-p[0])*(r[0]-q[0])+(q[1]-p[1])*(r[1]-q[1])<0||hypot(q[0]-p[0],q[1]-p[1])<2.2)pts.splice(1,1)}
 return pts
}
let goal=null,trail=null
const place4=new T.Object3D()
function guideTo(target){
 const o=typeof target==='string'?whereIs(target):target;if(!o)return
 if(roomNow){pendingGoal=o;closeSheet();leaveRoom();return}
 goal=o;say('Suis le fil d\u2019or',2);closeSheet()
}
function whereIs(k){
 const s=stepOf(k);if(!s)return null
 if(s.talk){const n=folk.find(n=>n.id===s.talk);return n&&{name:n.name,reach:2.7,get x(){return n.g.position.x},get z(){return n.g.position.z}}}
 if(s.find==='chat')return {name:'Moustique',x:catSpot[0],z:catSpot[1]};if(s.find==='page'){const o=trove.find(o=>o.kind==='page');return o&&{name:'Une page',x:o.x,z:o.z}}
 const d=doors.find(d=>d.id===({fish:'peche',quintain:'quintaine'})[s.on]);return d&&{name:d.name,x:d.x,z:d.z}
}
function drawTrail(){
 if(!trail){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,0,-.27,.19,0,.13,0,0,.03,-.19,0,.13],3));g.setIndex([0,2,1,0,3,2]);g.computeVertexNormals();trail=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:0xffd36a,transparent:true,opacity:.92,side:T.DoubleSide}),26);trail.frustumCulled=false;trail.renderOrder=2;town.add(trail)}
 trail.visible=!!goal&&!roomNow;if(!trail.visible)return
 if(hypot(here.x-goal.x,here.z-goal.z)<(goal.reach||1.3)){goal=null;tone(784,1174,.2,'triangle',.06);return}
 const pts=way(here,goal);let i=0,left=.9-(t*1.5%1.1),k=0
 for(let s=0;s<pts.length-1&&k<26;s++){const [x0,z0]=pts[s],[x1,z1]=pts[s+1],L=hypot(x1-x0,z1-z0)||.001;let u=left;while(u<L&&k<26){const x=mix(x0,x1,u/L),z=mix(z0,z1,u/L);place4.position.set(x,ground(x,z)+.07,z);place4.rotation.set(0,atan2(x0-x1,z0-z1),0);place4.scale.setScalar(1.25*(1-k/34));place4.updateMatrix();trail.setMatrixAt(k++,place4.matrix);u+=1.1}left=u-L}
 trail.count=k;trail.instanceMatrix.needsUpdate=true
}
const svg=(tag,o={},...kids)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(o))e.setAttribute(k,v);e.append(...kids);return e}
let chart=()=>({s:svg('svg',{class:'chart'}),pins:[]})
panes.carte=(body,cta)=>{
 cta.hidden=true;$('#sheetNote').textContent='Touche un lieu : un fil d\u2019or t\u2019y mène. '+treasure.length+' plume'+(treasure.length>1?'s':'')+' d\u2019or sur '+feathers.length+'.'
 const {s,pins}=chart(),open=Object.keys(duty.open)
 body.replaceChildren(s,...(open.length?[make('h3','','Services en cours')]:[]),...open.map(k=>{const b=button('',()=>guideTo(k),'task');b.append(make('strong','',errands[k].name),make('span','',stepOf(k).hint+(duty.open[k].n?' · '+duty.open[k].n+' sur '+stepOf(k).count:'')),make('small','','M\u2019y conduire · +'+errands[k].pay+' pièces'));return b}),make('h3','','Où aller ?'),(()=>{const l=make('div','places');for(const p of pins){const b=button(p.name,()=>guideTo({name:p.name,x:p.x,z:p.z}));if(typeof carteVille==='object'&&carteVille.jeton)b.prepend(carteVille.jeton(p));l.append(b)}return l})())
}
const openMap=()=>{if(pastime||sheet)return;openSheet({id:'carte',name:'Plan de la ville',who:'Aubin',tabs:['carte'],say:'Touche un lieu : un fil d\u2019or t\u2019y mène.',facing:0})}
const fishes={
 sardine:{name:'Sardine d\u2019argent',size:[12,24],force:.12,odds:9,pay:3,c:[0xb9cbdc,0x5f86b0]},
 maquereau:{name:'Maquereau rayé',size:[25,45],force:.28,odds:7,pay:4,c:[0xdfe8ea,0x2f7f8f],stripes:true},
 rouget:{name:'Rouget grondin',size:[18,35],force:.3,odds:6,pay:5,c:[0xf2b09a,0xd8483c]},
 dorade:{name:'Dorade royale',size:[25,55],force:.4,odds:5,pay:6,c:[0xe6e2d6,0xd9a441],tall:1.5},
 bar:{name:'Bar des jetées',size:[35,85],force:.52,odds:4,pay:8,c:[0xd6dde2,0x59677a],long:1.25},
 homard:{name:'Homard du phare',size:[25,60],force:.5,odds:2.4,pay:10,c:[0x2f4a8a,0x1f2f5a],kind:'homard'},
 poulpe:{name:'Poulpe farceur',size:[30,75],force:.58,odds:2.6,pay:9,c:[0xc8607a,0xf2b0b8],kind:'poulpe'},
 botte:{name:'Vieille botte',size:[28,28],force:.08,odds:2,pay:1,c:[0x5a3f2f,0x3a2a24],kind:'botte'},
 calmar:{name:'Calmar-lanterne',size:[30,95],force:.6,odds:6,pay:12,when:'soir',c:[0xe8a0c0,0xfff0a0],kind:'calmar'},
 raie:{name:'Raie aux étoiles',size:[45,130],force:.68,odds:5,pay:14,when:'nuit',c:[0x28386a,0xffe08a],kind:'raie'},
 lune:{name:'Poisson-lune',size:[60,150],force:.72,odds:3,pay:16,when:'nuit',c:[0xc9d3e6,0x7f8fb0],tall:2.1},
 espadon:{name:'Espadon chevalier',size:[150,270],force:.92,odds:.7,pay:45,c:[0x8fa3c4,0x2a48a8],kind:'espadon',long:1.5}}
const album=keep.get('album',{});for(const k of Object.keys(album))if(!fishes[k])delete album[k]
const sculptFish=(M,id)=>poisson9(M,id)
let rod=null,bob=null,line=null,trophy=null,pastime=null,held=false
function tackle(){
 if(rod)return
 rod=new T.Group();pecheur.canne(rod);const M=new Mason();M.cyl(0,.028,-.008,.031,.034,.46,0x5a2f2a,0,12,{rx:-1.02});M.cyl(0,-.093,.189,.040,.040,.022,brass,0,12,{rx:-1.02});M.cyl(.05,.12,-.2,.05,.05,.04,brass,0,10,{rz:PI/2});M.build(rod,{material:archerie12.matiere()});a.hands[1].hand.add(rod);rod.visible=false
 bob=group(town);const B=new Mason();B.ball(0,.05,0,.085,.085,.085,0xffffff,0,10);B.ball(0,.09,0,.087,.065,.087,0xe2402f,0,10,{cap:1.5});B.cyl(0,.2,0,.01,.01,.14,0xe2402f,0,5);B.build(bob);bob.visible=false
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(14*3),3));line=new T.Line(g,new T.LineBasicMaterial({color:0xf6f2e6,transparent:true,opacity:.75}));line.frustumCulled=false;world.add(line);line.visible=false
}
const phase=()=>lens.night>.5?'nuit':lens.dusk>.55?'soir':'jour'
function bite(){
 const now=phase(),list=Object.entries(fishes).filter(([,f])=>!f.when||f.when===now||f.when==='soir'&&now==='nuit'),sum=list.reduce((s,[,f])=>s+f.odds,0);let k=Math.random()*sum
 for(const [id,f] of list){k-=f.odds;if(k<=0)return id}
 return 'sardine'
}
const promptHud=(label,text)=>{pastime.label=label;hudKey='';if(text)say(text,3)}
function goFishing(){
 tackle();hush();goal=null;const rode=a.ride?.kind;if(a.ride)dismount(a);const de=toTown(a.x,a.z);a.calm=1;rod.visible=true
 pastime={kind:'peche',state:'pret',time:0,x:0,z:0,label:'Lancer',step:fishStep,key:fishKey,oeil:pecheur.oeil,arrive:0,de:[de.x,de.z],pose:pecheur.pose,end(){peche9.lache(pastime);rod.visible=bob.visible=line.visible=false;if(trophy){town.remove(trophy);trophy=null}el('#reel',o=>o.hidden=true);pecheur.ferme(pastime);a.pose=null;pastime=null;hush();hudKey='';if(rode&&roam.active&&!roomNow)mountUp(a,rode,true)}}
 pecheur.ouvre(pastime);a.pose=pastime.pose;say('Touche Lancer, puis guette le bouchon',3);hudKey=''
}
function fishKey(k){
 const p=pastime;if(k==='leave'){p.end();return}
 if(p.state==='pret'){p.state='vol';p.time=0;p.tx=56.8+Math.random()*2.2;p.tz=74+Math.random()*4.6;if(trophy){town.remove(trophy);trophy=null}hush();foley(1450,500,.35,.16);promptHud('\u2026')}
 else if(p.state==='attente'){p.state='retour';p.time=0;promptHud('\u2026','Trop tôt ! Attends que le bouchon plonge')}
 else if(p.state==='touche'){p.state='lutte';p.time=0;p.tension=.45;p.haul=.18;p.over=p.slack=0;const f=fishes[p.id];p.force=f.force;peche9.ferre(p);tone(330,660,.16,'triangle',.1);foley(900,300,.3,.2);promptHud('Mouliner','Maintiens pour ramener, relâche si ça force trop');el('#reel',o=>o.hidden=false)}
}
function fishStep(d){
 const p=pastime;p.time+=d;if(p.arrive<1){p.arrive=min(1,p.arrive+d/.5);const k=ease(p.arrive),[X,Z]=pecheur.ici,w=toWorld(mix(p.de[0],X,k),mix(p.de[1],Z,k));a.x=w.x;a.z=w.z;here={x:mix(p.de[0],X,k),z:mix(p.de[1],Z,k)};a.floor=ground(here.x,here.z)}
 const tip=a.hands[1].hand.localToWorld(pecheur.bout.clone()),q=toTown(tip.x,tip.z);let bx=p.x,bz=p.z,by=seaLevel+.02
 const won=p.state==='prise';p.lift=mix(p.lift||0,won?1:0,min(1,d*8));a.h+=angleDiff(gateAngle+(won?PI/2-.36:-PI/2),a.h)*min(1,d*7);rod.visible=!won;pecheur.corps(p,d)
 if(p.state==='pret'){bx=q.x;bz=q.z;by=tip.y-.7}
 if(p.state==='vol'){const u=ease((p.time-.2)/.75);bx=mix(q.x,p.tx,u);bz=mix(q.z,p.tz,u);by=mix(tip.y-.7*(1-clamp(p.time/.16)),seaLevel,u)+1.7*sin(PI*u);if(p.time>=.95){p.state='attente';p.time=0;p.x=p.tx;p.z=p.tz;plouf9(p.x,p.z);p.wait=2.2+Math.random()*4.6;p.tease=.9+Math.random();foley(700,240,.3,.2);tone(210,120,.14,'sine',.08);promptHud('Remonter')}}
 if(p.state==='attente'){by+=.03*sin(t*2.6);p.tease-=d;if(p.tease<0){by-=.07*sin(PI*clamp(-p.tease/.22));if(p.tease<-.22)p.tease=.8+Math.random()*1.6}if(p.time>p.wait){p.state='touche';p.time=0;p.id=bite();cercle9m(p.x,p.z,1.1,.7);goutte9(p.x,seaLevel+.05,p.z,6,.6,1.3);foley(520,180,.4,.3);tone(880,440,.12,'square',.05);globalThis.navigator?.vibrate?.(60);promptHud('Ferrer !')}}
 if(p.state==='touche'){by-=.34+.06*sin(t*24);if(p.time>1.05-.3*fishes[p.id].force){p.state='retour';p.time=0;promptHud('\u2026','Il s\u2019est décroché. Ferre plus vite !')}}
 if(p.state==='lutte'){
  const surge=.5+.5*sin(t*(2.1+2*p.force)+p.time)*sin(t*.9);p.tension=clamp(p.tension+(held?(.42+.75*p.force*surge)*d:-(.62-.2*p.force*surge)*d));p.haul=clamp(p.haul+(held?(.3-.16*p.force)*d:-.05*(.4+p.force)*d))
  p.over=p.tension>.93?p.over+d:0;p.slack=p.tension<.06?p.slack+d:0;bx=mix(p.tx,q.x+.9,p.haul)+.25*sin(t*3.1);bz=mix(p.tz,q.z,p.haul)+.5*sin(t*2.3);by-=.16+.1*sin(t*9);p.x=bx;p.z=bz
  el('#reel',o=>{o.style.setProperty('--tension',p.tension.toFixed(3));o.style.setProperty('--haul',p.haul.toFixed(3));o.classList.toggle('hot',p.tension>.82)})
  if(p.over>.42){p.state='retour';p.time=0;peche9.lache(p,true);foley(2600,900,.2,.25);promptHud('\u2026','La ligne a cassé ! Relâche quand ça chauffe')}else if(p.slack>1.1){p.state='retour';p.time=0;peche9.lache(p,true);promptHud('\u2026','Trop de mou, il est parti')}
  else if(p.haul>=.98)land2()
 }
 if(p.state==='retour'){const u=ease(p.time/.7);bx=mix(p.x,q.x,u);bz=mix(p.z,q.z,u);by=mix(seaLevel,tip.y-.7,u);el('#reel',o=>o.hidden=true);if(p.time>.7){p.state='pret';promptHud('Lancer')}}
 if(won&&trophy)peche9.montre(p,d,trophy)
 if(p.state==='lutte'&&p.bete){[bx,by,bz]=peche9.suit(p,d,bx,by,bz,q);bob.position.set(mix(bx,q.x,.05),mix(by,tip.y,.05),mix(bz,q.z,.05))}
 bob.visible=line.visible=!won;bob.scale.setScalar(mix(bob.scale.x,p.state==='pret'?1:1.5,min(1,d*4)));if(p.state!=='lutte')bob.position.set(bx,by,bz);const w=toWorld(bx,bz),P=line.geometry.attributes.position,sag=p.state==='lutte'?.05*(1-p.tension):p.state==='attente'||p.state==='touche'?.55:.12
 for(let i=0;i<14;i++){const u=i/13;P.setXYZ(i,mix(tip.x,w.x,u),mix(tip.y,by+.12,u)-sag*sin(PI*u),mix(tip.z,w.z,u))}P.needsUpdate=true
 pecheur.tends(p,d,p.state==='pret'?null:bob.position);pecheur.suis(p,d)
}
function land2(){
 const p=pastime,f=fishes[p.id],size=Math.round(mix(f.size[0],f.size[1],Math.random()**1.4)),old=album[p.id],best=!old||size>old.best;album[p.id]={n:(old?.n||0)+1,best:max(size,old?.best||0)};keep.set('album',album)
 p.state='prise';p.time=0;el('#reel',o=>o.hidden=true);trophy=peche9.prise(p,size);a.cheerful=2.5;a.salute=.6;tone(523,784,.14,'triangle',.09);tone(784,1174,.24,'triangle',.08);say('',0)
 const pay=f.pay+(best&&old?2:0)+(old?0:5);purse.coins+=pay;savePurse();coinSound();hudKey='';tally('fish')
 speak(f.name,size+' cm'+(old?best?' · nouveau record !':' · record '+album[p.id].best+' cm':' · première prise, +5')+'\n+'+pay+' pièces · '+Object.keys(album).length+(Object.keys(album).length>1?' espèces':' espèce')+' sur '+Object.keys(fishes).length,[['Relancer',()=>{pastime.state='pret';pastime.key('act')}],['Ranger la canne',()=>pastime?.end()]]);promptHud('Relancer')
 pastime.key=k=>{if(pastime.state==='prise'&&k!=='leave'){pastime.state='pret';pastime.key=fishKey;fishKey('act')}else fishKey(k)}
}
doors.push({id:'peche',name:'Pêcher',x:50.2,z:76,facing:0,open:goFishing})
let whirl=0,jousted=+keep.get('quintaine',0)||0
function goQuintain(){
 hush();goal=null;const best=jousted;pastime={kind:'quintaine',state:'pret',run:0,score:0,time:0,label:'Charger',step:joust,key:k=>{if(k==='leave'){pastime.end();return}if(pastime.state==='pret'){pastime.state='course';pastime.time=0;pastime.aim=null;pastime.v=0;promptHud('Frapper');foley(400,160,.3,.2)}else if(pastime.state==='course'&&pastime.aim===null)pastime.aim=needle()},
  end(){el('#lance',o=>o.hidden=true);a.pose=a.point=null;a.armed=false;equip(a,'sword');a.armed=false;a.k='';if(!pastime.rode)dismount(a,true);pastime=null;hush();hudKey=''},best,rode:!!a.ride,shot:{yaw:gateAngle+.5,zoom:5.9,pitch:.13,x:0,y:.1,z:0}}
 if(!a.ride)mountUp(a,purse.worn.monture==='pied'?'bai':purse.worn.monture)
 line2();el('#lance',o=>o.hidden=false);say('Frappe quand l\u2019aiguille passe sur l\u2019or',3.2);hudKey=''
}
const needle=()=>sin(pastime.time*(3.1+pastime.run*1.15)+pastime.run)
function line2(){const w=toWorld(-37,79);a.x=w.x;a.z=w.z;a.h=gateAngle;a.floor=0;a.ride&&(a.ride.v=0);equip(a,'spear');a.armed=true;a.shield.visible=true;pastime.state='pret';pastime.time=0;promptHud('Charger')}
function joust(d){
 const p=pastime;p.time+=d;if(a.ride)a.ride.v=p.state==='course'||p.state==='passe'?p.v:0;
 {const z=toTown(a.x,a.z).z,aimAt=clamp(1-abs(z-70.4)/7);p.low=mix(p.low||0,p.state==='course'||p.state==='passe'&&z>66?1:0,min(1,d*5));a.point=[mix(-.1,.06+.4*aimAt,p.low),mix(.95,-.02-.03*aimAt,p.low)]}
 a.pose??=(A,B)=>{A.lerp(V(-.36,.26,-.5),.9);B.lerp(V(.34,.3,-.36),.92)};whirl*=Math.exp(-d*.62);if(quintain)quintain.rotation.y+=whirl*d
 a.h+=angleDiff(gateAngle,a.h)*min(1,d*8);const at=toTown(a.x,a.z),pointer=p.aim??needle();el('#lance',o=>{o.style.setProperty('--at',(50+pointer*46).toFixed(1)+'%');o.classList.toggle('set',p.aim!=null)})
 if(p.state==='course'||p.state==='passe'){
  p.v=mix(p.v,p.state==='passe'&&at.z<61?1:7.6,min(1,d*3));const w=toWorld(-37,at.z-p.v*d);a.x=w.x;a.z=w.z
  if(p.state==='course'&&at.z<69.6){
   if(p.aim===null)p.aim=1.2;const e=abs(p.aim),pts=e<.13?3:e<.36?2:e<.62?1:0;p.score+=pts;p.state='passe';if(quintain)quintain.rotation.y%=tau
   if(pts){whirl=5+pts*4;hitStop=.05;foley(300,90,.3,.4);tone(180,60,.2,'triangle',.2);cheer(.4+pts*.3);say(['','Touché · 1 point','Bel impact · 2 points','Plein écu ! · 3 points'][pts],1.8);gallery.value.z=1;lens.fov=-1.4*pts}else{whirl=-6;say('Manqué ! Attention au sac',1.8);p.bump=t+.32}
  }
  if(p.bump&&t>p.bump){p.bump=0;Object.assign(a,{});a.balance=0;foley(500,120,.3,.4);tone(140,60,.2,'triangle',.2);lens.fov=-2;a.flash=.1;a.k='hurt';a.u=0;a.d=.5;a.dir=a.h+PI;a.force=0}
  if(a.k==='hurt'){a.u=min(1,a.u+d/.5);if(a.u>=1)a.k=''}
  if(at.z<57.6){p.run++;if(p.run<3)line2();else{const total=p.score,reward=4+total*3+(total>p.best?8:0);if(total>p.best){jousted=total;keep.set('quintaine',total)}tally('quintain',total);p.state='fin';a.k='';a.cheerful=2.5;purse.coins+=reward;savePurse();coinSound()
   speak('La quintaine',total+' points sur 9'+(total>p.best?' · ton meilleur passage !':' · ton record : '+p.best)+'\n+'+reward+' pièces',[['Encore',()=>{pastime?.end();goQuintain()}],['Laisser la lance',()=>pastime?.end()]]);promptHud('Encore');p.key=k=>{hush();p.end();if(k!=='leave')goQuintain()}}}
 }
 gallery.value.z=max(0,gallery.value.z-d*.6)
}
doors.push({id:'quintaine',name:'Quintaine',x:-36.9,z:78.6,facing:0,open:goQuintain})
const champions={
 ysoir:{name:'Ysoir le Bûcheron',motto:'Il frappe rarement. Une fois suffit.',tip:'Lent : charge ou esquive entre ses coups.',skill:.7,look:{armure:'bronze',heaume:'barbute',cimier:'cornes',cape:'foret',ecu:'rond',lame:'claire',blason:'forge'},weapon:'axe',manner:{ruse:'enfonce',speed:.95,guard:.95,calm:1.25,rush:.35,wit:.45}},
 alizee:{name:'Dame Alizée',motto:'Elle te tient à bout de lance.',tip:'Rapproche-toi vite, sa lance n\u2019aime pas le corps à corps.',skill:.8,look:{armure:'argent',heaume:'bec',cimier:'blanc',cape:'givre',ecu:'targe',lame:'mer',blason:'croix'},weapon:'spear',manner:{ruse:'estoc',speed:1.1,guard:1,calm:.95,rush:.3,far:2.86,wit:.5}},
 barnabe:{name:'Barnabé Tonnelet',motto:'Il vit au milieu des tonneaux.',tip:'Reste mobile et prends-lui ses munitions.',skill:.75,look:{armure:'rose',heaume:'rond',cimier:'eventail',cape:'tournoi',ecu:'rose',lame:'claire',blason:'renard'},weapon:'sword',manner:{ruse:'tonneau',speed:1.15,guard:1,barrel:.22,hunt:true,rush:.5,wit:.45}},
 fulmine:{name:'Fulmine l\u2019Éclair',motto:'Elle fonce, et sa lame suit.',tip:'Bloque de face ou écarte-toi au cercle.',skill:.85,look:{armure:'email',heaume:'loup',cimier:'flamme',cape:'aurore',ecu:'rayon',lame:'braise',blason:'soleil'},weapon:'sword',manner:{ruse:'charges',speed:1.24,guard:.95,calm:.78,rush:1,wit:.7}},
 gontran:{name:'Gontran la Muraille',motto:'Il attend. Il attend encore.',tip:'Un coup de pied brise sa garde, une saisie aussi.',skill:.95,look:{armure:'ebene',heaume:'droit',cimier:'couronne',cape:'echiquier',ecu:'ecu',lame:'obsidienne',blason:'rempart'},weapon:'sword',manner:{ruse:'riposte',speed:.86,guard:1.9,calm:1.25,rush:.2,wit:.5}},
 hersende:{name:'Hersende Main-de-Fer',motto:'Elle préfère les mains aux lames.',tip:'Dégage-toi quand l\u2019anneau s\u2019allume. Garde tes distances.',skill:.95,look:{armure:'jade',heaume:'barbute',cimier:'ailes',cape:'losange',ecu:'rose',lame:'mer',blason:'forge'},weapon:'sword',manner:{ruse:'etreinte',speed:1.14,guard:1.05,calm:.88,rush:.4,grapple:.62,wit:.7}},
 loup:{name:'Le Loup de Heaumebourg',motto:'Il apprend pendant que tu frappes.',tip:'Change sans cesse. Il retient tes habitudes.',skill:1.12,look:{armure:'dragon',heaume:'loup',cimier:'dragon',cape:'nuit',ecu:'rayon',lame:'braise',blason:'renard'},weapon:'sword',manner:{ruse:'toutes',speed:1.16,guard:1.15,calm:.82,rush:.6,grapple:.2,wit:.8,learns:true}}}
const rounds=['Quart de finale','Demi-finale','Finale'];let tour=null;const laurels=keep.get('lauriers',{titres:0,vaincus:[]})
function enlist(){
 const first=pick2(['ysoir','alizee','barnabe'],Math.random()),second=pick2(['fulmine','gontran','hersende'],Math.random());tour={path:[first,second,'loup'],at:0};announceBout()
}
function announceBout(){
 const c=champions[tour.path[tour.at]];openSheet({id:'tournoi',name:'Tournoi des Huit Heaumes',who:'Clarisse',tabs:['tournoi'],say:rounds[tour.at]+' : '+c.name+'. '+c.motto,facing:0})
}
panes.tournoi=(body,cta)=>{
 const row=(k,i)=>{const c=champions[k],b=make('div','champion'+(tour&&i===tour.at?' on':'')+(tour&&i<tour.at?' done':''));if(!R.software&&typeof HTMLCanvasElement==='function')b.append(portrait(k));const s=make('div');s.append(make('small','',tour?rounds[i]:laurels.vaincus.includes(k)?'Déjà vaincu':'Jamais vaincu'),make('strong','',c.name),make('span','',tour&&i===tour.at?c.tip:c.motto));b.append(s);return b}
 body.className='pane';body.replaceChildren(...(tour?tour.path:Object.keys(champions)).map(row));$('#sheetNote').textContent=tour?'Ce duel se joue '+courtNames[courts[tour.at]]+'. 100 PV, et ta vie est rendue entre deux manches.':(laurels.titres?laurels.titres+(laurels.titres>1?' titres':' titre')+' à ton nom. ':'')+'Trois duels, trois champions tirés au sort. Le vainqueur emporte le Dragon du tournoi.'
 cta.hidden=false;cta.disabled=false;cta.textContent=tour?'Entrer en lice':'S\u2019inscrire';cta.onclick=()=>{if(!tour){enlist();closeSheet();announceBout()}else{const n=tour;closeSheet();tour=n;bout()}}
}
function bout(){const c=champions[tour.path[tour.at]];foeLook={name:c.name,look:{...starter,...c.look},champion:c};bot=true;skill=forceDe(c);manner=c.manner;reset()}
listeners.push((name,e)=>{
 if(name==='round'){
  if(foeLook?.champion&&tour){const c=foeLook.champion;equip(b,c.weapon);say(rounds[tour.at]+' · '+c.name,2.8);el('#toTown',o=>o.textContent='Abandonner')}
  else{manner=null;if(!foeLook?.lesson)skill=niveaux[niveau];tour=null;el('#toTown',o=>o.textContent='En ville');el('#again',o=>o.textContent='Rejouer')}
 }
 if(name==='end'&&tour){
  const k=tour.path[tour.at],c=champions[k];if(e.win){if(!laurels.vaincus.includes(k))laurels.vaincus.push(k);tour.at++
    if(tour.at>=3){laurels.titres++;const first=!purse.owned.cimier.includes('dragon');if(first)purse.owned.cimier.push('dragon');purse.coins+=120;savePurse();setText('#verdict','Tu remportes le Tournoi !');el('#gain',o=>o.textContent='+120 pièces\n'+(first?'Le Dragon du tournoi est à toi':'Ton nom rejoint le tableau des titres'));tour=null;foeLook=null;manner=null;el('#again',o=>o.textContent='Rejouer');a.cheerful=9}
    else{setText('#verdict',rounds[tour.at-1]+' gagné'+(tour.at===1?'':'e')+' !');el('#again',o=>o.textContent=rounds[tour.at])}
   }else if(!e.draw){setText('#verdict','Éliminé par '+c.name);el('#again',o=>o.textContent='Se réinscrire');tour.lost=true}
  keep.set('lauriers',laurels)
 }
 if(name==='town'&&e.open){tour=null;manner=null;skill=niveaux[niveau]}
})
el('#again',o=>o.onclick=()=>{if(replay())return;if(tour){if(tour.lost){const first=tour.path;tour=null;enlist2(first)}else bout()}else reset()})
function enlist2(){const p=[pick2(['ysoir','alizee','barnabe'],Math.random()),pick2(['fulmine','gontran','hersende'],Math.random()),'loup'];tour={path:p,at:0};bout()}
doors.push({id:'tournoi',name:'Tournoi',x:-31.5,z:62.3,facing:0,open(){tour=null;openSheet({id:'tournoi',name:'Tournoi des Huit Heaumes',who:'Clarisse',tabs:['tournoi'],say:'Huit heaumes, huit manières de se battre. Un seul dragon au bout.',facing:0})}})
el('#mapButton',o=>o.onclick=openMap);el('#rideButton',o=>o.onclick=()=>{ride();hudKey=''})
const moodIcons={auto:'M16 5a11 11 0 1 0 .1 0M16 10v6l4 3',matin:'M4 24h24M9 24a7 7 0 0 1 14 0M16 5v7m-3-3 3-4 3 4M5 16l3 2m19-2-3 2',jour:'M16 10a6 6 0 1 0 .1 0M16 3v3m0 20v3M3 16h3m20 0h3M7 7l2 2m14 14 2 2M25 7l-2 2M9 23l-2 2',soir:'M4 23h24M9 23a7 7 0 0 1 14 0M16 4v7m-3-3 3 4 3-4M9 28h14',nuit:'M21 20.500A10 10 0 0 1 12 6.500 10.500 10.500 0 1 0 25.500 19 9 9 0 0 1 21 20.500M23 6v4m-2-2h4'}
el('#moodButton',o=>{const show=()=>{if(typeof o.replaceChildren==='function'&&document.createElementNS)o.replaceChildren(svg('svg',{viewBox:'0 0 32 32'},svg('path',{d:moodIcons[mood]})));o.setAttribute('aria-label','Heure de la ville : '+moods[mood])};o.onclick=()=>{const k=Object.keys(moods);mood=k[(k.indexOf(mood)+1)%k.length];keep.set('heure',mood);say('Heure de la ville : '+moods[mood].toLowerCase(),1.8);show()};show()})
el('#leavePlay',o=>o.onclick=()=>pastime?.key('leave'))
el('#act',o=>{const on=e=>{if(pastime){held=true;e.preventDefault()}},off=()=>held=false;o.addEventListener?.('pointerdown',on);for(const k of ['pointerup','pointercancel','pointerleave'])o.addEventListener?.(k,off)})
document.addEventListener('keydown',e=>{if(pastime&&['Enter','Space','KeyE'].includes(e.code)&&!e.repeat)held=true});document.addEventListener('keyup',()=>held=false)
const townTick=d=>{gather(d);if(pendingGoal&&!roomNow&&!veiled){const o=pendingGoal;pendingGoal=null;guideTo(o)}if(speech&&speech.x!==undefined&&!pastime&&hypot(here.x-speech.x,here.z-speech.z)>3.4)hush()}
//@@ matieres.js
'use strict'
const decors9={
 sol:{
  chene:{name:'Planches de chêne',price:0,s:1,a:0xb28555,b:0,g:.55},
  blanchi:{name:'Planches blanchies',price:40,s:1,a:0xe9e2d3,b:1,g:.40},
  noyer:{name:'Planches de noyer',price:45,s:1,a:0x6d4630,b:2,g:.70},
  batons:{name:'Parquet à bâtons rompus',price:90,s:2,a:0xb87c42,b:0,g:.85},
  tomettes:{name:'Tomettes de terre cuite',price:55,s:3,a:0xb4502f,b:0xd08a58,g:.50},
  blanc:{name:'Carreaux vernissés blancs',price:80,s:4,a:0xf4f0e6,b:0xf4f0e6,g:1},
  azur:{name:'Damier blanc et azur',price:100,s:5,a:0xf4f0e6,b:0x1f4fa8,g:1},
  noir:{name:'Damier blanc et noir',price:100,s:5,a:0xf4f0e6,b:0x25242e,g:1},
  sinople:{name:'Damier blanc et vert',price:100,s:5,a:0xf4f0e6,b:0x2a7d57,g:1},
  gueules:{name:'Damier blanc et rouge',price:100,s:5,a:0xf4f0e6,b:0xa8312b,g:1},
  dalles:{name:'Dalles de pierre',price:60,s:6,a:0xc4b496,b:0,g:.16},
  armorie:{name:'Carreaux armoriés rouges',price:140,s:7,a:0x9c3d26,b:0xeec06a,g:.75},
  armorieBleu:{name:'Carreaux armoriés bleus',price:140,s:7,a:0x244a8c,b:0xf2e8cf,g:.85},
  jonc:{name:'Natte de jonc',price:25,s:8,a:0xcfae62,b:0,g:.08},
  hongrie:{name:'Point de Hongrie, chêne',price:110,s:10,a:0xb9803f,b:0,g:.85},
  hongrieNoyer:{name:'Point de Hongrie, noyer',price:120,s:10,a:0x6d4630,b:0,g:.95},
  cabochon:{name:'Marbre à cabochons noirs',price:150,s:9,a:0xf2ede2,b:0x23222b,g:1},
  cabochonRouge:{name:'Marbre à cabochons rouges',price:150,s:9,a:0xf0e6d4,b:0x94302a,g:1},
  cabochonAzur:{name:'Marbre gris, cabochons azur',price:150,s:9,a:0xb9bfc6,b:0x20508f,g:1},
  ardoises:{name:'Dalles d\u2019ardoise',price:70,s:6,a:0x6d7684,b:0,g:.30},
  tomettesNuit:{name:'Tomettes brunies',price:60,s:3,a:0x5a342c,b:0x8a5a48,g:.70},
  armorieVert:{name:'Carreaux armoriés verts',price:140,s:7,a:0x24543c,b:0xf0dca0,g:.85},
  safran:{name:'Damier safran et brun',price:100,s:5,a:0xe8b04a,b:0x5a3424,g:.9},
  grise:{name:'Planches grisées',price:40,s:1,a:0xa9a49a,b:3,g:.25}},
 mur:{
  creme:{name:'Chaux crème',price:0,s:11,a:0xf4e2c0,b:0xf4e2c0},
  chaux:{name:'Chaux blanche',price:30,s:11,a:0xfaf6ec,b:0xfaf6ec},
  ocre:{name:'Chaux ocre, filet rouge',price:45,s:11,a:0xe9b35c,b:0x9a3a26},
  garance:{name:'Chaux garance, filet or',price:45,s:11,a:0xb4493a,b:0xf0c465},
  azur:{name:'Chaux azur, filet blanc',price:45,s:11,a:0x5f8fc0,b:0xfaf3e0},
  sinople:{name:'Chaux verte, filet crème',price:45,s:11,a:0x7f9f74,b:0xf6ecd0},
  appareil:{name:'Faux appareil peint',price:70,s:12,a:0xf7eeda,b:0xb1452e},
  lambris:{name:'Lambris de chêne',price:90,s:13,a:0x9a6236,b:0,g:.6},
  lambrisBlanc:{name:'Lambris blanchi',price:95,s:13,a:0xe6dfcf,b:1,g:.45},
  brique:{name:'Brique apparente',price:80,s:14,a:0xa84a32,b:0xc97a55},
  pierre:{name:'Pierre de taille',price:85,s:15,a:0xd2bf9e,b:0},
  tentureAzur:{name:'Tenture azur aux lis',price:130,s:16,a:0x1d3f8a,b:0xf0bd4f},
  tentureRouge:{name:'Tenture pourpre aux lis',price:130,s:16,a:0x7d1f2b,b:0xeabf62},
  tentureVerte:{name:'Tenture verte aux lis',price:130,s:16,a:0x1f5a40,b:0xeed28a},
  rose:{name:'Chaux vieux rose, filet blanc',price:45,s:11,a:0xd9948a,b:0xfdf3e4},
  nuit:{name:'Chaux nuit, filet d\u2019or',price:50,s:11,a:0x34406a,b:0xf0c465},
  pochoirRoses:{name:'Pochoir aux roses',price:95,s:17,a:0xf3e4c8,b:0xa83c34},
  pochoirVert:{name:'Pochoir vert et crème',price:95,s:17,a:0x8fae8a,b:0xfaf0d6},
  pochoirNuit:{name:'Pochoir d\u2019or sur nuit',price:110,s:17,a:0x2c3560,b:0xf0bd4f},
  faience:{name:'Faïence bleue et chaux',price:140,s:18,a:0xf6efe0,b:0x1f4fa8},
  faienceVerte:{name:'Faïence verte et chaux',price:140,s:18,a:0xf6efe0,b:0x1f7a58},
  millefleurs:{name:'Mille-fleurs, fond vert',price:160,s:19,a:0x1f4a3a,b:0xf0c25a},
  millefleursRouge:{name:'Mille-fleurs, fond garance',price:160,s:19,a:0x7c2028,b:0xf4dca0},
  lambrisSauge:{name:'Lambris peint, vert sauge',price:95,s:13,a:0x7f9a78,b:1,g:.5},
  lambrisBleu:{name:'Lambris peint, bleu ardoise',price:95,s:13,a:0x5a7090,b:1,g:.5},
  marbre:{name:'Marbre blanc, filets d\u2019or',price:240,s:19.7,a:0xf3ede2,b:0xe0a93a,g:.95},
  marbreGriotte:{name:'Marbre griotte, filets d\u2019or',price:240,s:19.7,a:0x9a3f3a,b:0xe8b44a,g:.95}},
 bois:{
  origine:{name:'Chêne et bleu ardoise',price:0,a:0x5a3626,b:0x5f6f86},
  brun:{name:'Chêne brun ciré',price:20,a:0x5a3626,b:0x7a4a2c},
  clair:{name:'Chêne clair',price:30,a:0x9a6a3c,b:0xb07a45},
  fumee:{name:'Noir de fumée',price:35,a:0x2c2422,b:0x3a302e},
  lait:{name:'Blanc de lait',price:40,a:0xd9d0bd,b:0xe9e2d2},
  sauge:{name:'Vert sauge',price:45,a:0x4d5f49,b:0x6d8766},
  boeuf:{name:'Rouge sang-de-b\u0153uf',price:45,a:0x5c2620,b:0x87342b},
  roi:{name:'Bleu roi et chêne',price:45,a:0x4a2e20,b:0x274a8c},
  prune:{name:'Prune et bois noir',price:45,a:0x2e2226,b:0x5e3a58},
  miel:{name:'Pin miellé',price:30,a:0xa9713a,b:0xc9903f},
  foret:{name:'Vert forêt',price:45,a:0x24382c,b:0x2f5c46},
  marbre:{name:'Pilastres de marbre',price:180,a:0xf1e9da,b:0xe6dcc8,couche:10,pilastre:true}},
 plafond:{
  solives:{name:'Solives de chêne',price:0},blanches:{name:'Solives blanchies',price:40},ciel:{name:'Ciel étoilé',price:130},rinceaux:{name:'Solives peintes',price:90},caissons:{name:'Caissons dorés',price:150},tente:{name:'Tente à tes couleurs',price:110}},
 rideau:{aucun:{name:'Sans rideau',price:0},lin:{name:'Lin écru',price:30,a:0xe9dcc0,b:0xcdb98e},azur:{name:'Azur, galon d\u2019or',price:45,a:0x2456b0,b:0xf0c65a},garance:{name:'Garance, galon d\u2019or',price:45,a:0xa8262a,b:0xf0c65a},sinople:{name:'Vert, galon crème',price:45,a:0x2a7d57,b:0xf4e2b0},safran:{name:'Safran, galon brun',price:45,a:0xe09a2c,b:0x7a3a20},raye:{name:'Rayés à tes couleurs',price:55,raye:true},velours:{name:'Velours pourpre, glands d\u2019or',price:80,a:0x6a1a34,b:0xffc650,velours:true}},
 porte:{assortie:{name:'Assortie aux boiseries',price:0},azur:{name:'Porte azur',price:25,a:0x28508a},garance:{name:'Porte garance',price:25,a:0x9a2f28},sinople:{name:'Porte verte',price:25,a:0x2f6b4a},safran:{name:'Porte safran',price:25,a:0xc98a2c},noire:{name:'Porte noire',price:25,a:0x2c2826},blanche:{name:'Porte blanche',price:25,a:0xe6dfcf}},
 ebene:{
  naturel:{name:'Bois naturel',price:0},clair:{name:'Chêne clair',price:12,a:0xb98350},miel:{name:'Pin miellé',price:12,a:0xc9903f},brun:{name:'Noyer ciré',price:12,a:0x5c3a24},fumee:{name:'Noir de fumée',price:15,a:0x2e2624},lait:{name:'Blanc de lait',price:15,a:0xe4dccb},
  ardoise:{name:'Bleu ardoise',price:15,a:0x5a7090},sauge:{name:'Vert sauge',price:15,a:0x6f8a66},boeuf:{name:'Rouge sang-de-b\u0153uf',price:15,a:0x8a3429},prune:{name:'Prune',price:15,a:0x5e3a58},dore:{name:'Doré à la feuille',price:60,a:0xffc650,metal:true}},
 drap:{
  couleurs:{name:'À tes couleurs',price:0},garance:{name:'Garance',price:12,a:0xa8262a,b:0x7a1c22,c:0xffdc77},azur:{name:'Azur',price:12,a:0x2456b0,b:0x173a7c,c:0xffdc77},sinople:{name:'Vert',price:12,a:0x2a7d57,b:0x1a5a3e,c:0xf4e2b0},safran:{name:'Safran',price:12,a:0xe09a2c,b:0xb06a1c,c:0xfff0c8},
  prune:{name:'Prune',price:12,a:0x6a2f6c,b:0x47204a,c:0xf0c65a},ecru:{name:'Lin écru',price:12,a:0xe9dcc0,b:0xcdb98e,c:0xb08a4a},nuit:{name:'Nuit',price:12,a:0x232a4c,b:0x151a34,c:0xc9d3ff},rose:{name:'Vieux rose',price:12,a:0xc9707c,b:0x9a4a58,c:0xfbe6d8},cendre:{name:'Gris perle',price:12,a:0x9aa0a8,b:0x6f757e,c:0xf0f2f4}}}
const interieur={u:null,matiere:null,oeil:V(0,0,0)}
const teindre9=(o,c)=>{o.value.setHex(c)}
interieur.u={uVoile:{value:null},uTemps:airs.uTime,uSol:{value:new T.Vector4(1,.5,0,0)},uMur:{value:new T.Vector4(11,0,3.3,0)},uSolA:{value:new T.Color(0xb57f4b)},uSolB:{value:new T.Color(0)},uMurA:{value:new T.Color(0xf4e2c0)},uMurB:{value:new T.Color(0xf4e2c0)},
 uOeilV:{value:interieur.oeil},uFeu:{value:new T.Vector4(0,0,0,0)},uFeuN:{value:new T.Vector2(0,-1)},uFenA:{value:[0,1,2].map(()=>new T.Vector4())},uFenB:{value:[0,1,2].map(()=>new T.Vector4())},uRai:{value:V(-.35,-.62,-.7).normalize()},uJourC:{value:new T.Color(1,.93,.78)},uCielC:{value:new T.Color(.6,.8,1)},uAmb:{value:new T.Color(.55,.5,.46)},uCoins:{value:new T.Vector4(-9e3,-9e3,9e3,9e3)},
 uVille:{value:new T.Matrix4()},uTableaux:{value:null},uAtelier:{value:null},uMiroir:{value:null},uMiroirM:{value:new T.Matrix4()},uMiroirC:{value:new T.Vector4(0,-99,0,0)},uPretes:{value:new T.Vector3(0,0,0)}}
interieur.objets='void objet9(float g){Kc=vColor;} vec3 salle9(vec3 r){return uMurA*uAmb;} vec3 glace9(vec3 v,float nv){return v;}'
interieur.glsl=`varying vec3 vLieu,vPlan,vTg,vNo,vTv,vBv;${essences.plat}varying float vGenL;
 #define vGen vGenL
 uniform sampler2D uVoile;uniform float uTemps;uniform vec4 uSol,uMur,uFeu,uFenA[3],uFenB[3],uCoins;uniform vec3 uSolA,uSolB,uMurA,uMurB,uOeilV,uRai,uJourC,uCielC,uAmb;uniform vec2 uFeuN;
 vec3 Kc=vec3(.5),Em=vec3(0.);float Gl=0.,He=0.,Dc=0.,Mt=0.,Vl=0.;vec2 Pe=vec2(0.);void objet9(float g);
 float al(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 vec3 al3(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
 vec4 br(vec2 p){return texture2D(uVoile,p);}
 float trait(float e,float w,float px){float k=max(px,.0008);return (1.-smoothstep(w-k*.5,w+k,e))*min(1.,(w*2.+.001)/(k*1.5)+.12);}
 float cadre(vec2 z,vec2 d,float r){vec2 q=abs(z)-(d-r);return r-(length(max(q,0.))+min(max(q.x,q.y),0.));} // distance au bord d'un carreau aux coins ronds
 // Le bois de la maison est celui du jeu (essences.js) ; tant que ses images manquent, un fil simple.
 vec4 bois9(vec2 r,vec2 d,vec2 px,vec2 py,vec3 g,float f,vec3 c,float j){
  if(uPret>.5)return ligneux(r,d,px,py,g,f,c,j,false);
  vec4 n=br(r*vec2(.22,1.9)+g.xy);lustre=.3;return vec4(c*mix(.8,1.15,g.x)*(.78+.44*n.b),n.b*.2);}
 // ---- Sols ----
 void lames(vec2 p,vec2 px,vec2 py,vec3 c,float l,vec2 lon,float f,float cire){
  float q=p.y/l,i=floor(q);vec3 g=al3(vec2(i,3.));float L=mix(lon.x,lon.y,g.x),x=p.x+g.y*L+60.,m=floor(x/L);g=al3(vec2(i*7.+m*31.,11.));
  vec4 r=bois9(vec2(x-(m+.5)*L,(q-i-.5)*l),vec2(L,l)*.5,px,py,g,f,c,1.);vec4 n=br(p*.23);Kc=r.rgb*(.92+.16*n.r);He=r.a*.020;Gl=cire*(.62+.38*g.z)*(.70+.6*n.b)*clamp(lustre*3.2,0.,1.);Pe=(g.yz-.5)*.014;}
 void batons(vec2 p,vec2 px,vec2 py,vec3 c,float cire){
  const float b=.102,n=5.;const mat2 R=mat2(.70710678,-.70710678,.70710678,.70710678);p=R*p;px=R*px;py=R*py;vec2 g=p/b,k=floor(g),r,o;float m=mod(k.x-k.y,2.*n);bool debout=m>=n;
  if(debout){o=vec2(k.x,k.y-(2.*n-1.-m));r=vec2(g.y-o.y-n*.5,g.x-k.x-.5)*b;px=px.yx;py=py.yx;}else{o=vec2(k.x-m,k.y);r=vec2(g.x-o.x-n*.5,g.y-k.y-.5)*b;}
  vec3 h=al3(o+(debout?137.:0.));vec4 w=bois9(r,vec2(n,1.)*b*.5,px,py,h,2.,c,1.);Kc=w.rgb*(debout?1.10:.92)*mix(vec3(1.05,.98,.92),vec3(.96,1.,1.05),h.z);He=w.a*.014;Gl=cire*(.7+.3*h.y)*clamp(lustre*3.2,0.,1.);Pe=(h.xy-.5)*.020;}
 void tomettes(vec2 p,float px,vec3 a,vec3 b,float cire){
  const float t=.168;const vec2 s=vec2(1.,1.7320508);vec2 h=p/t+40.,u=mod(h,s)-s*.5,v=mod(h-s*.5,s)-s*.5,q=dot(u,u)<dot(v,v)?u:v,k=abs(q);float e=(.5-max(k.x,dot(k,vec2(.5,.8660254))))*t;vec3 g=al3(floor((h-q)*2.+.5));
  vec4 n=br(p*.7+g.xy),n2=br(p*3.3+g.yz);e+=(n2.r-.5)*.004;vec3 c=mix(a,b,clamp(g.x*g.x*.9+.35*(n.r-.4),0.,1.))*mix(.78,1.12,g.y);c*=1.+(n2.g-.5)*.34;c=mix(c,c*vec3(.56,.50,.54),smoothstep(.84,.98,g.z)*.7);c=mix(c,c*1.14,smoothstep(.02,.07,e));
  float j=trait(e,.0034,px);Kc=mix(c*mix(.74,1.,smoothstep(0.,.016,e)),vec3(.47,.41,.33)*(.75+.5*n2.g),j);He=.0052*smoothstep(0.,.012,e)+(n2.g-.5)*.0016;Gl=cire*(1.-j)*(.55+.75*n.r);Pe=(g.xy-.5)*.028;}
 void carreaux(vec2 p,float px,vec3 a,vec3 b,float t,float damier,float email){
  if(damier>.5){const mat2 R=mat2(.70710678,-.70710678,.70710678,.70710678);p=R*p;}
  vec2 k=floor(p/t),z=(fract(p/t)-.5)*t;float e=cadre(z,vec2(t*.5),.011);vec3 g=al3(k+7.);vec4 n=br(p*.62+g.xy*.5),n2=br(p*2.3+g.zx);vec3 c=damier>.5&&mod(k.x+k.y,2.)>.5?b:a;
  // L'émail : plus épais au bord, un peu nué, de fines craquelures, quelques éclats qui montrent la terre.
  c*=mix(.86,1.06,g.x);c=mix(c,c*mix(vec3(1.03,.98,.90),vec3(.92,.98,1.06),g.y),.8);c*=1.-.16*smoothstep(.42,.8,n.r);c=mix(c*.80,c,smoothstep(.0,.014,e));
  float cr=(1.-smoothstep(.0,.030,abs(n2.r-.5)))*(1.-smoothstep(.0012,.005,px));c*=1.-.09*cr*step(.35,g.z);float ecl=smoothstep(.985,1.,g.z+.10*(n2.g-.4)-smoothstep(.0,.02,e)*.08);c=mix(c,vec3(.52,.27,.16),ecl*.8);
  float j=trait(e,.0026,px);Kc=mix(c,vec3(.50,.45,.38)*(.8+.4*n2.g),j);He=.0050*smoothstep(0.,.010,e)+(n.r-.5)*.0046+(n.b-.5)*.0022;Gl=email*(1.-j)*(1.-.8*ecl);Pe=(g.xy-.5)*.036;}
 void dallage(vec2 p,float px,vec3 a,float poli){
  const float H=.50;float q=p.y/H,i=floor(q);vec3 g=al3(vec2(i,5.));float L=mix(.52,.86,g.x),x=p.x/L+g.y*5.+40.,m=floor(x);vec2 z=vec2((fract(x)-.5)*L,(q-i-.5)*H);g=al3(vec2(m*3.,i)+9.);vec4 n=br(p*.55+g.xy),n2=br(p*2.1+g.yz),n3=br(p*7.);
  float e=cadre(z,vec2(L,H)*.5,.026)+(n2.r-.5)*.014;vec3 c=a*mix(.76,1.13,g.x)*mix(vec3(1.07,.99,.89),vec3(.92,.98,1.05),g.y);c*=.84+.34*n.r;c*=1.+(n3.g-.5)*.26;c=mix(c,c*vec3(.70,.66,.62),smoothstep(.58,.78,n2.b)*.35);
  float j=trait(e,.0060,px);Kc=mix(c*mix(.70,1.,smoothstep(0.,.03,e)),vec3(.30,.26,.21)*(.7+.6*n3.g),j);He=.0085*smoothstep(0.,.020,e)+(n2.r-.5)*.0060+(n3.g-.5)*.0016;Gl=poli*(1.-j)*(.5+n.r);Pe=(g.xy-.5)*.020;}
 float vesica(vec2 p,float r,float d){p=abs(p);float b=sqrt(r*r-d*d);return (p.y-b)*d>p.x*b?length(p-vec2(0.,b)):length(p-vec2(-d,0.))-r;}
 float lis(vec2 q){ // une fleur de lis, tenue dans le carré de -1 à 1
  vec2 s=vec2(abs(q.x),q.y);float d=vesica(q-vec2(0.,.34),.86,.62);vec2 c=s-vec2(.43,.20);float A=abs(length(c)-.27)-.095*(1.-.35*smoothstep(.1,.35,c.x));A=max(A,-(c.y+.12+.35*step(c.x,0.)*c.x));A=max(A,-c.y-.10);d=min(d,A);d=min(d,length(vec2(c.x-.27,c.y+.09))-.10);
  d=min(d,length(max(abs(q-vec2(0.,-.14))-vec2(.40,.030),0.))-.035);d=min(d,vesica(q-vec2(0.,-.52),.50,.38));vec2 f=s-vec2(.24,-.40);f=mat2(.80,-.60,.60,.80)*f;return min(d,vesica(f,.42,.345));}
 void armories(vec2 p,float px,vec3 a,vec3 b,float email){
  const float t=.225;vec2 q=p/t,k=floor(q),z=(fract(q)-.5)*2.;vec3 g=al3(k+3.);vec4 n=br(p*.8+g.xy),n2=br(p*3.1+g.yz);float e=cadre(z*t*.5,vec2(t*.5),.008),d,P=px/t*2.;
  if(mod(k.x+k.y,2.)<.5)d=lis(z*1.24)/1.24;
  else{vec2 c=abs(z);float r=length(c-1.);d=min(abs(r-.70)-.085,abs(r-.36)-.055);d=min(d,length(z)-.13);vec2 w=c.x>c.y?c:c.yx;d=min(d,vesica(vec2(w.y,w.x-.36),.26,.19));} // un quart de cercle à chaque coin : quatre carreaux ferment la rosace
  float m=smoothstep(P*.7+.02,-P*.7-.01,d+(n2.r-.5)*.05);m*=1.-.75*smoothstep(.60,.80,n.b+(n2.g-.5)*.4);vec3 f=a*mix(.78,1.14,g.x)*(.86+.3*n.r),c=mix(f,b*mix(.84,1.06,g.y)*(.9+.2*n2.g),m);c=mix(c*.72,c,smoothstep(0.,.012,e));
  float j=trait(e,.0024,px);Kc=mix(c,vec3(.42,.36,.29)*(.8+.4*n2.g),j);He=.0042*smoothstep(0.,.009,e)+m*.0007+(n.r-.5)*.0030;Gl=email*(1.-j)*(.55+.6*n.r);Pe=(g.xy-.5)*.030;}
 void natte(vec2 p,float px,vec3 a){
  const float t=.070;vec2 q=p/t,k=floor(q),z=fract(q)-.5;bool h=mod(k.x+k.y,2.)<.5;float u=h?z.y:z.x,w=h?z.x:z.y,s=fract(u*4.)-.5,bombe=sqrt(max(0.,1.-s*s*3.6)),arc=1.-w*w*2.6;vec3 g=al3(vec2(h?floor(q.y*4.):floor(q.x*4.),h?k.x:k.y)+(h?0.:71.));float net=1.-smoothstep(.004,.016,px);
  vec3 c=a*mix(.72,1.16,g.x)*mix(vec3(1.06,.98,.80),vec3(.92,1.02,.86),g.y);Kc=c*mix(.90,mix(.34,1.08,bombe)*mix(.55,1.05,arc),net);He=(bombe*.35+arc)*.0062*net;Gl=.10;}
 // ---- Murs : p.x court le long du mur, p.y monte ----
 void chaux(vec2 p,float px,vec3 a,vec3 b,float filet,float haut){
  vec4 n=br(p*.17),m=br(p*.61+.3),f=br(p*2.7);vec3 c=a*(1.+(n.r-.5)*.22+(m.r-.5)*.12);c=mix(c,c*vec3(1.06,.98,.88),smoothstep(.48,.8,m.b)*.38);c*=1.-.10*smoothstep(.55,.8,n.b)*smoothstep(1.6,0.,p.y);
  float fi=(1.-smoothstep(.0,.012,abs(n.a-.52+.05*(m.g-.5))))*smoothstep(.62,.74,m.r)*(1.-smoothstep(.002,.008,px));c*=1.-.24*fi;
  if(filet>.5){float y=p.y-1.24,z=haut-.40-p.y,l=max(1.-smoothstep(.016,.016+px,abs(y-.030)),1.-smoothstep(.006,.006+px,abs(y-.072)));l=max(l,max(1.-smoothstep(.024,.024+px,abs(z-.02)),1.-smoothstep(.006,.006+px,abs(z-.075))));
   vec2 q=vec2(fract(p.x/.52)-.5,(z-.20)/.52);float d=lis(q*7.6)/7.6*.52;l=max(l,smoothstep(px,-px,d));c=mix(c,b*(.9+.2*m.r),l*(.90-.45*smoothstep(.5,.8,f.g)));}
  Kc=c;He=(m.r-.5)*.012+(m.b-.5)*.004+(f.g-.5)*.0020-fi*.0012;Gl=.035;}
 void appareil(vec2 p,float px,vec3 a,vec3 b){ // faux joints rouges et fleurettes, comme dans les châteaux
  chaux(p,px,a,b,0.,3.3);vec4 n=br(p*1.3);const vec2 M=vec2(.46,.235);vec2 q=p/M;float i=floor(q.y);q.x+=.5*mod(i,2.);vec2 z=(fract(q)-.5)*M,k=vec2(floor(q.x),i),d=M*.5-abs(z);float e=min(d.x,d.y)+(n.r-.5)*.003;
  float l=max(1.-smoothstep(.0045,.0045+px,e),(1.-smoothstep(.0022,.0022+px,abs(e-.017)))*.8);float r=length(z),A=atan(z.y,z.x),f=smoothstep(px,-px,r-.030*(.62+.38*abs(cos(A*2.5))));f=max(f*step(.009,r),0.);l=max(l,f*step(.38,al(k)));Kc=mix(Kc,b*(.85+.3*n.g),l*(.86-.5*smoothstep(.48,.75,n.b)));}
 // De grandes plaques à livre ouvert : les veines de l'une répondent à celles de sa voisine. Un soubassement plus sombre, une cimaise, et un filet d'or autour de chaque panneau.
 void marbre(vec2 p,float px,vec3 a,vec3 b,float haut,float cire){
  const float W=.94;float k=floor(p.x/W),x=p.x-(k+.5)*W,y=p.y,haute=haut-.40;bool bas=y<1.07;float y0=bas?.15:1.17,y1=bas?.97:haute-.10;
  vec2 q=vec2(x*(mod(k,2.)*2.-1.),y*.9)+vec2(floor(k*.5)*2.37+(bas?5.3:0.),bas?3.1:0.);vec4 n=br(q*.40),m=br(q*1.15+n.rg*.6),f=br(q*3.9+m.rb*.35);
  // Les veines serpentent, longues et lisses ; un grain léger en use le bord.
  float ph=floor(k*.5)*2.4+(bas?5.:0.),w1=q.x*.88+q.y*.59+.30*sin(q.y*2.3+ph)+.15*sin(q.x*4.1-q.y*3.3+ph*1.7)+.035*sin(q.y*11.+q.x*7.)+(n.r-.5)*.085,w2=q.y*1.75-q.x*1.05+.34*sin(q.x*2.9+ph*2.1)+.13*sin(q.y*6.1+q.x*3.1+ph)+(m.g-.5)*.13;
  float d1=abs(fract(w1)-.5),d2=abs(fract(w2)-.5),va=.5+.5*sin(q.x*3.1+q.y*2.3+ph*3.),gros=.008+.050*va*va,v1=1.-smoothstep(gros*.2,gros+px*1.5,d1),halo=1.-smoothstep(.0,.30,d1),v2=(1.-smoothstep(.003,.013+px*1.5,d2))*smoothstep(.15,.6,1.-va);vec3 c=a*mix(.95,1.05,n.b);if(bas)c*=vec3(.60,.67,.78);
  c=mix(c,c*vec3(.80,.81,.85),halo*halo*.55);c=mix(c,c*mix(vec3(.46,.48,.55),vec3(.78,.62,.38),smoothstep(.52,.72,n.g)),v1*.72);c=mix(c,c*vec3(.66,.66,.70),v2*.34);
  float e=cadre(vec2(x,y-(y0+y1)*.5),vec2(W*.5-.080,(y1-y0)*.5-.050),.022),j=trait(W*.5-abs(x),.0015,px),fil=1.-smoothstep(.0050,.0050+px,abs(e));
  c*=mix(.80,1.,smoothstep(.0,.016,abs(e-.012)));He=.011*smoothstep(-.002,.022,e)-.004*j;c=mix(c,c*.62,j*.7);
  // Cimaise et corniche : une moulure claire entre deux filets.
  for(int i=0;i<2;i++){float h=i==0?1.07:haute,r=i==0?.050:.066,t=y-h,d=abs(t);if(d<r+.02){float w=1.-smoothstep(r,r+px,d);c=mix(c,a*mix(.86,1.08,n.b)*mix(.80,1.06,smoothstep(-r,r,t)),w);He=mix(He,.022*sqrt(max(0.,1.-d*d/(r*r))),w);fil=max(fil*(1.-w),1.-smoothstep(.0055,.0055+px,abs(d-r+.010)));}}
  c=mix(c,b*(.74+.52*f.b),clamp(fil,0.,1.)*.96);Kc=c;Gl=cire*(.72+.35*n.g)*(1.-.8*j);Pe=(m.rb-.5)*.006;}
 void lambris(vec2 p,vec2 px,vec2 py,float pas,vec3 c,float f,float cire){
  const float W=.66;float k=floor(p.x/W),x=p.x-(k+.5)*W,y=p.y,b0=.12,b1=1.28,b2=2.58,mont=W*.5-abs(x);bool haut=y>b1;float lo=haut?b1:b0,hi=haut?(y>b2?3.6:b2):b1,tr=min(abs(y-b0),min(abs(y-b1),abs(y-b2)));vec4 r;float e;
  if(mont<.056){float s=step(0.,x);e=.056-mont;r=bois9(vec2(y-1.4,mont*(x>0.?-1.:1.)),vec2(1.9,.056),px.yx,py.yx,al3(vec2(k+s,9.)),f,c,0.);He=r.a*.014;Dc=smoothstep(.0,.010,.056-mont);}
  else if(tr<.058){r=bois9(vec2(x,tr*sign(y-lo-.3)),vec2(W*.5-.056,.058),px,py,al3(vec2(k,floor(y*3.)+40.)),f,c*.97,0.);He=r.a*.014;}
  else{e=min(mont-.056,min(y-lo,hi-y)-.058);r=bois9(vec2(y-(lo+hi)*.5,x),vec2((hi-lo)*.5-.058,W*.5-.056),px.yx,py.yx,al3(vec2(k*3.+(haut?1.:0.),23.)),f,c*1.05,0.);
   float bis=smoothstep(.012,.060,e);He=r.a*.014-.016*(1.-smoothstep(0.,.010,e))+.020*bis;r.rgb*=mix(.58,1.,smoothstep(.0,.014,e));r.rgb*=1.+.10*(1.-smoothstep(.004,.012,abs(e-.062)));} // le panneau, sa rainure et son chanfrein
  Kc=r.rgb;Gl=cire*clamp(lustre*3.,0.,1.)*.8;}
 void brique(vec2 p,float px,vec3 a,vec3 b){
  const vec2 M=vec2(.232,.076);vec2 q=p/M;float i=floor(q.y);q.x+=mod(i,2.)*.5+.05*sin(i*3.7);vec2 k=vec2(floor(q.x),i),z=(fract(q)-.5)*M;vec3 g=al3(k+13.);vec4 n=br(p*1.5+g.xy*.7),n2=br(p*4.9+g.yz);
  float e=cadre(z,M*.5-.0052-.0026*g.x,.0085)+(n2.r-.5)*.0085+(n.g-.5)*.0040,net=1.-smoothstep(.007,.026,px),B=smoothstep(-.0004-px*.5,.0010+px*.6,e);B=mix(.80,B,net);
  vec3 c=mix(a,b,clamp(g.y*.9+.3*(n.r-.5),0.,1.))*mix(.70,1.16,g.z);c=mix(c,vec3(.150,.085,.085),step(.88,g.x)*.55);c*=.82+.36*n2.g;c=mix(c,c*1.30+.018,(1.-smoothstep(.001,.008,e))*.45*net); // l'arête s'use, donc s'éclaire
  Kc=mix(vec3(.57,.50,.41)*(.72+.56*n2.g),c,B);He=mix(0.,.0100*smoothstep(-.001,.008,e)+(n2.g-.5)*.0036+(n.r-.5)*.0030,B)*net;Pe=(g.xy-.5)*.085*B;Gl=.05*B;}
 void taille(vec2 p,float px,vec3 a){ // assises réglées, blocs inégaux, coups de laye
  const float H=.31;float q=p.y/H,i=floor(q);vec3 g=al3(vec2(i,5.));float L=mix(.50,.78,g.x),x=p.x/L+g.y*3.+40.,m=floor(x),u=fract(x);if(al(vec2(m,i))>.56){m+=.5*step(.5,u);u=fract(u*2.);L*=.5;}
  vec2 z=vec2((u-.5)*L,(q-i-.5)*H);g=al3(vec2(m*2.,i)+7.);vec4 n=br(p*.52+g.xy),n2=br(p*2.4+g.yz),n3=br(p*8.);float e=cadre(z,vec2(L,H)*.5,.020)+(n2.r-.5)*.010,net=1.-smoothstep(.004,.014,px);
  vec3 c=a*mix(.78,1.12,g.x)*mix(vec3(1.07,.99,.88),vec3(.93,.98,1.05),g.y);c*=.86+.30*n.r;c*=1.+(n3.g-.5)*.22;c=mix(c,c*1.18,(1.-smoothstep(.002,.016,e))*.4);float A=mix(.5,2.2,g.z),laye=sin((z.x*cos(A)+z.y*sin(A))*150.+n2.r*22.+n.b*9.)*smoothstep(.45,.65,n2.b);c*=1.+laye*.030*net;
  float j=trait(e,.0042,px);Kc=mix(c,vec3(.60,.54,.45)*(.76+.5*n3.g),j);He=.0095*smoothstep(0.,.018,e)+laye*.0007*net+(n2.r-.5)*.0085;Pe=(g.xy-.5)*.040;Gl=.03;}
 void tenture(vec2 p,float px,vec3 a,vec3 b,float haut){
  float w=p.x*6.4+.7*sin(p.x*1.7),bas=smoothstep(haut-.3,.2,p.y),pli=.5+.5*sin(w);vec4 n=br(p*.9),n2=br(vec2(p.x*9.,p.y*2.));const vec2 M=vec2(.36,.40);vec2 q=p/M;float i=floor(q.y);q.x+=.5*mod(i,2.);vec2 z=(fract(q)-.5)*M;float d=min(lis(z/.105)*.105,length(abs(z)-M*.5)-.016),m=smoothstep(px*.8+.001,-px*.8,d);
  float y=p.y-.16,g1=1.-smoothstep(.075,.075+px,abs(y-.075)),g2=1.-smoothstep(.050,.050+px,abs(haut-.46-p.y));vec3 c=a*(.86+.28*n.r);c=mix(c,b*(.82+.36*n2.b),m*.94);vec3 ga=b*(.78+.4*n2.b);float o=abs(fract(p.x/.075)-.5)*.075;ga=mix(ga,a*.75,smoothstep(px,-px,abs(length(vec2(o-.0,y-.075))-.022)-.005));c=mix(c,ga,g1);c=mix(c,b*.86,g2);
  if(y<0.){float fr=abs(fract(p.x/.016)-.5);c=b*mix(.45,1.05,smoothstep(.5,.1,fr));}
  c*=mix(.62,1.10,pli*bas+(1.-bas)*.8);c*=.93+.14*n2.g;Kc=c;He=pli*.034*bas+m*.0012+(n2.g-.5)*.0010;Gl=.04;}
 // Marbre poli : grands carreaux aux coins coupés, un petit carré de couleur à chaque croisée.
 void cabochons(vec2 p,float px,vec3 a,vec3 b,float poli){
  const float t=.36;vec2 q=p/t,k=floor(q),z=(fract(q)-.5)*t,c=.5*t-abs(z);float e1=(c.x+c.y-.092)*.7071;bool cab=e1<0.;float e=cab?-e1:min(min(c.x,c.y),e1);vec3 g=al3(cab?floor(q+.5)+91.:k+7.);vec4 n=br(p*.42+g.xy*3.),n2=br(p*1.7+g.yz*2.),n3=br(p*4.1);
  float v=abs(n.r-.5+.30*(n2.r-.5)),veine=(1.-smoothstep(.0,.035,v))*.55+(1.-smoothstep(.0,.012,abs(n2.b-.5)))*.25;vec3 f=(cab?b:a)*mix(.90,1.06,g.x)*mix(vec3(1.03,.99,.94),vec3(.96,1.,1.04),g.y)*(.93+.14*n.b);f=mix(f,cab?f*1.9+.03:f*vec3(.66,.66,.70),veine*(cab?.35:.60));
  float j=trait(e,.0016,px);Kc=mix(f*mix(.84,1.,smoothstep(0.,.008,e)),vec3(.42,.38,.33)*(.8+.4*n3.g),j);He=.0030*smoothstep(0.,.005,e)+(n.b-.5)*.0010;Gl=poli*(1.-j);Pe=(g.xy-.5)*.012;}
 void hongrie(vec2 p,vec2 px,vec2 py,vec3 c,float cire){ // des lames coupées en biais, qui se rejoignent en pointe
  const float W=.46,h=.118;float x=p.x/W,i=floor(x),u=(x-i-.5)*W,s=mod(i,2.)*2.-1.,v=p.y+s*u,j=floor(v/h);vec3 g=al3(vec2(i*3.+5.,j));vec2 r=vec2(u*1.4142,(v/h-j-.5)*h*.7071),qx=vec2(px.x*1.4142,(px.y+s*px.x)*.7071),qy=vec2(py.x*1.4142,(py.y+s*py.x)*.7071);
  vec4 w=bois9(r,vec2(W*.7071,h*.35355),qx,qy,g,2.,c,1.);float bout=.5*W-abs(u),P=max(length(px),length(py)),j2=trait(bout,.0016,P);Kc=w.rgb*(s>0.?1.09:.93)*mix(vec3(1.05,.98,.92),vec3(.97,1.,1.04),g.z)*(1.-.72*j2);He=w.a*.014-.004*j2;Gl=cire*(.7+.3*g.y)*clamp(lustre*3.2,0.,1.)*(1.-j2);Pe=(g.xy-.5)*.018;}
 // ---- Matières fixes ----
 // Au pochoir, sur la chaux : une rose, sa tige et deux feuilles, en quinconce ; la main n'a pas toujours appuyé pareil.
 float rose9(vec2 z){float r=length(z),A=atan(z.y,z.x),d=r-.052*(.80+.20*abs(cos(A*2.5)));d=max(d,-(abs(r-.030)-.0035));d=min(d,r-.012);vec2 q=z+vec2(.012*sin(z.y*30.),0.);if(z.y<-.03&&z.y>-.150)d=min(d,abs(q.x)-.0035);vec2 f=vec2(abs(z.x)-.034,z.y+.098);f=mat2(.72,.69,-.69,.72)*f;return min(d,vesica(f,.060,.044));}
 void pochoir(vec2 p,float px,vec3 a,vec3 b,float haut){chaux(p,px,a,b,0.,haut);vec4 n=br(p*1.1),f=br(p*3.3);const vec2 M=vec2(.38,.44);vec2 q=p/M;float i=floor(q.y);q.x+=.5*mod(i,2.);vec2 k=vec2(floor(q.x),i),z=(fract(q)-.5)*M;vec3 g=al3(k+3.);z-=(g.xy-.5)*.010;float d=min(rose9(z-vec2(0.,.035)),length(vec2(abs(z.x)-.19,z.y-.02))-.009),l=smoothstep(px*.7,-px*.7,d);
  float y=p.y-.155,w=haut-.40-p.y;l=max(l,1.-smoothstep(.010,.010+px,abs(y-.05)));l=max(l,(1.-smoothstep(.014,.014+px,abs(w)))*.95);l=max(l,1.-smoothstep(.0045,.0045+px,abs(w-.034)));Kc=mix(Kc,b*(.84+.30*n.g),l*(.90-.42*smoothstep(.48,.76,f.r)*mix(.6,1.3,g.z)));}
 // Carreaux de faïence à hauteur d'appui, une frise, puis la chaux.
 void faience(vec2 p,float px,vec3 a,vec3 b,float haut){const float Y=1.395,t=.155;if(p.y>Y){chaux(p,px,a,a,0.,haut);return;}
  vec2 q=p/t,k=floor(q),z=fract(q)-.5;vec3 g=al3(k+7.);vec4 n=br(p*.9+g.xy),n2=br(p*3.7+g.zx);float e=(.5-max(abs(z.x),abs(z.y)))*t,P=px/t,d=9.,r=length(z),A=atan(z.y,z.x);vec2 c=abs(z);
  if(k.y>7.5){d=abs(z.y-.30*sin(z.x*6.2832))-.055;d=min(d,abs(abs(z.y)-.43)-.022);d=min(d,length(vec2(abs(z.x)-.25,z.y*1.-(z.x>0.?-.12:.12)))-.055);}
  else{float o=mod(k.x+k.y*2.,4.);if(o<.5)d=min(abs(r-.33)-.030,r-.20*(.55+.45*abs(cos(A*4.))));else if(o<1.5){d=abs(length(c-.5)-.30)-.035;d=min(d,vesica(vec2(min(c.x,c.y),max(c.x,c.y)-.16),.15,.105));d=min(d,r-.045);}else if(o<2.5)d=min(abs(abs(z.x)+abs(z.y)-.40)-.028,r-.15*(.62+.38*cos(A*8.)));else{vec2 w=c.x>c.y?c:c.yx;d=min(vesica(vec2(w.y,w.x-.22),.24,.18),abs(r-.44)-.016);d=min(d,r-.05);}}
  float m=smoothstep(P*.7+.012,-P*.7-.004,d+(n2.r-.5)*.030);vec3 f=vec3(.94,.92,.86)*mix(.92,1.05,g.x)*(.94+.12*n.r),C=mix(f,b*mix(.80,1.25,n2.g)*mix(.9,1.1,g.y),m*(.92-.25*smoothstep(.55,.8,n.b)));C=mix(C*.80,C,smoothstep(0.,.010,e));float j=trait(e,.0016,px);Kc=mix(C,vec3(.62,.57,.49)*(.8+.4*n2.g),j);He=.0036*smoothstep(0.,.007,e)+(n.r-.5)*.0030;Gl=.95*(1.-j);Pe=(g.xy-.5)*.030;
  if(p.y>Y-.030){float s=(p.y-Y+.030)/.030;Kc=b*(.72+.5*sin(s*3.1416));He=.010*sin(s*3.1416);Gl=.95;}}
 // Mille-fleurs : une prairie tissée, chaque touffe a sa couleur.
 void millefleurs(vec2 p,float px,vec3 a,vec3 b,float haut){
  float w=p.x*5.1+.8*sin(p.x*1.3),pli=.5+.5*sin(w),bas=smoothstep(haut-.3,.2,p.y);vec4 n=br(p*.8);vec3 c=a*(.80+.40*n.r);float rel=0.;
  for(int o=0;o<3;o++){float T=o==0?.43:o==1?.33:.24;vec2 q=p/T+float(o)*3.7,k=floor(q),z=fract(q)-.5;vec3 g=al3(k+float(o)*17.),h=al3(k+float(o)*17.+40.);if(g.z>.80)continue;z-=(g.xy-.5)*.40;z*=T/.285;float R=mix(.9,1.25,h.z);z/=R;float A=atan(z.y,z.x),r=length(z),P=px/.285/R;
   vec2 t=z+vec2(.05*sin(z.y*9.+g.x*6.),.17);float tige=abs(t.x)-.012;tige=max(tige,abs(t.y)-.17);vec2 f=vec2(abs(z.x)-.095,z.y+.20);f=mat2(.80,.60,-.60,.80)*f;float feu=min(tige,vesica(f,.135,.095));vec2 f2=vec2(abs(z.x)-.12,z.y+.30);f2=mat2(.60,.80,-.80,.60)*f2;feu=min(feu,vesica(f2,.12,.085));c=mix(c,mix(vec3(.20,.34,.12),vec3(.38,.50,.20),g.x)*(.8+.4*n.g),smoothstep(P,-P,feu));
   float np=h.x>.5?5.:4.,fl=r-.115*(.62+.38*abs(cos(A*np*.5)));vec3 C=h.y<.25?vec3(.90,.84,.70):h.y<.48?vec3(.76,.20,.17):h.y<.70?b:h.y<.86?vec3(.86,.48,.50):vec3(.34,.44,.72);float m=smoothstep(P,-P,fl);c=mix(c,C*(.78+.4*n.b),m);c=mix(c,vec3(.93,.70,.22),smoothstep(P,-P,r-.034));rel=max(rel,m*.5);}
  float y=p.y-.16,g1=1.-smoothstep(.050,.050+px,abs(y-.05)),g2=1.-smoothstep(.050,.050+px,abs(haut-.46-p.y));c=mix(c,b*.86*(.8+.4*n.g),max(g1,g2));vec2 M=vec2(330.,250.),s=p*M;float net=1.-smoothstep(.25,.9,px*300.);c*=mix(1.,.80+.36*al(floor(s)),net);if(y<0.){float fr=abs(fract(p.x/.016)-.5);c=b*mix(.40,1.,smoothstep(.5,.1,fr));}c*=mix(.66,1.08,pli*bas+(1.-bas)*.8);Kc=c;He=pli*.030*bas+rel*.0012+(fract(s.y)-.5)*.0006*net;Gl=.03;Vl=.35;}
 void foyer9(vec2 p,float px,float suie,float chevron){
  if(chevron>.5){const float b=.072,n=3.;const mat2 R=mat2(.70710678,-.70710678,.70710678,.70710678);vec2 g=R*p/b,k=floor(g),z;float m=mod(k.x-k.y,2.*n);vec2 o;if(m<n){o=vec2(k.x-m,k.y);z=vec2(g.x-o.x-n*.5,g.y-k.y-.5)*b;}else{o=vec2(k.x,k.y-(2.*n-1.-m))+71.;z=vec2(g.y-o.y+71.-n*.5,g.x-k.x-.5)*b;}
   vec3 h=al3(o);vec4 n2=br(p*4.7+h.xy);float e=cadre(z,vec2(n,1.)*b*.5-.005,.007)+(n2.r-.5)*.006,B=smoothstep(-px*.5,.001+px*.6,e);Kc=mix(vec3(.46,.40,.33)*(.7+.6*n2.g),mix(vec3(.40,.13,.075),vec3(.58,.25,.15),h.x)*mix(.7,1.15,h.y)*(.8+.4*n2.g),B);He=.009*smoothstep(0.,.008,e)*B;Pe=(h.xy-.5)*.08*B;}
  else brique(p,px,vec3(.392,.069,.032),vec3(.584,.195,.091));
  vec4 n=br(p*.8),n2=br(p*2.6);float s=clamp(suie+(n.r-.5)*.7+(n2.g-.5)*.25,0.,1.)*step(.02,suie);Kc=mix(Kc,vec3(.020,.016,.017)*(.7+.8*n2.g),s*.93);Gl=mix(Gl,.10,s);}
 void braise(vec2 p,float k){
  vec4 n=br(p*1.1),m=br(p*3.1+.3),f=br(p*8.3);float v=uTemps,pouls=.5+.5*sin(v*1.1+n.r*21.)*sin(v*.63+n.b*13.),fente=1.-smoothstep(.02,.16,abs(m.r-.5)),vif=clamp(fente*.8+smoothstep(.55,.8,f.g)*.5,0.,1.)*k;
  Kc=mix(vec3(.030,.024,.026),vec3(.36,.33,.31),smoothstep(.45,.75,m.g+(f.r-.5)*.4)*mix(.75,.25,k));Em=mix(vec3(.80,.060,.004),vec3(1.,.42,.075),vif*pouls)*(vif*(.35+1.7*pouls)+.10*k)*2.4;He=(m.r-.5)*.03+(f.g-.5)*.008;}
 void buche(vec2 p,float px,float k){
  vec4 n=br(p*1.9),n2=br(p*5.7);vec3 c;if(uPret>.5){vec4 q=texture(uEssences,vec3(p/vec2(.62,1.05),3.));c=vec3(.245,.128,.066)*pow(q.r/uMoyB[3],1.35)*1.35;He=q.a*.030;}else{c=vec3(.24,.13,.07)*(.6+.8*n.b);He=n.b*.02;}
  float noir=smoothstep(.18,.52,k+(n.r-.5)*.55);vec4 n3=br(p*vec2(3.1,2.1)+.4),n4=br(p*vec2(1.7,4.6)+.7);float ec=max(1.-smoothstep(.0,.045,abs(n3.r-.5)),1.-smoothstep(.0,.040,abs(n4.r-.52)));
  vec3 ch=mix(vec3(.026,.021,.022),vec3(.40,.37,.35),smoothstep(.46,.74,n2.g+k*.10)*.42);c=mix(c,ch*(1.-.5*ec),noir);He=mix(He,-ec*.006,noir);float pouls=.5+.5*sin(uTemps*1.4+n.r*17.+p.y*9.);Em=vec3(1.,.20,.025)*ec*noir*smoothstep(.55,1.,k)*(.5+1.6*pouls)*1.8;Kc=c;Gl=.03;}
 void vitrail(vec2 p,float px){ // losanges sertis de plomb : le dehors n'est que lumière et couleur
  const float t=.118;const mat2 R=mat2(.70710678,-.70710678,.70710678,.70710678);vec2 q=R*p/t,k=floor(q),z=(fract(q)-.5)*t;vec3 g=al3(k+5.);vec4 n=br(p*.9+g.xy*.4);float e=t*.5-max(abs(z.x),abs(z.y)),pl=1.-smoothstep(.0052,.0052+px,e);
  vec3 v=uCielC*mix(vec3(1.12,1.0,.80),vec3(.84,1.,1.10),g.x)*mix(.70,1.16,g.y)*(.82+.4*n.r+.25*(n.b-.5));v=mix(v,v*vec3(.62,.95,.70),step(.82,g.z)*.6);v+=uJourC*.35*smoothstep(.030,.0,length(z-vec2(-.014,.016)));
  Kc=mix(vec3(.02),vec3(.055,.055,.065),pl);Em=v*(1.-pl)*.92;Pe=(g.xy-.5)*.10*(1.-pl)+(n.rb-.5)*.05;He=pl*.004;Gl=mix(1.,.25,pl);}
 void matiere(float g){if(g>30.5){objet9(g);return;}
  vec2 p=vPlan.xy,px=dFdx(p),py=dFdy(p);float P=max(length(px),length(py)),s=g<.5?uSol.x:g<1.5?uMur.x:g;bool m=g>.5&&g<1.5;vec3 a=m?uMurA:uSolA,b=m?uMurB:uSolB;float l=m?uMur.y:uSol.y;
  if(s<1.5)lames(p,px,py,a,.205,vec2(1.5,2.7),uSol.z,l);else if(s<2.5)batons(p,px,py,a,l);else if(s<3.5)tomettes(p,P,a,b,l);else if(s<4.5)carreaux(p,P,a,b,.205,0.,l);else if(s<5.5)carreaux(p,P,a,b,.300,1.,l);else if(s<6.5)dallage(p,P,a,l);else if(s<7.5)armories(p,P,a,b,l);else if(s<8.5)natte(p,P,a);else if(s<9.5)cabochons(p,P,a,b,l);else if(s<10.5)hongrie(p,px,py,a,l);
  else if(s<11.5)chaux(p,P,a,b,uMur.w,uMur.z);else if(s<12.5)appareil(p,P,a,b);else if(s<13.5)lambris(p,px,py,P,a,uMur.w,l);else if(s<14.5)brique(p,P,a,b);else if(s<15.5)taille(p,P,a);else if(s<16.5)tenture(p,P,a,b,uMur.z);else if(s<17.5)pochoir(p,P,a,b,uMur.z);else if(s<18.5)faience(p,P,a,b,uMur.z);else if(s<19.5)millefleurs(p,P,a,b,uMur.z);else if(s<19.85)marbre(p,P,a,b,uMur.z,l);
  else if(s<20.5)foyer9(p,P,vPlan.z,0.);else if(s<21.5)foyer9(p,P,vPlan.z,1.);else if(s<22.5){dallage(p,P,vec3(.44,.37,.29),.42);}else if(s<23.5)braise(p,vPlan.z);else if(s<24.5)buche(p,P,vPlan.z);else if(s<25.5)vitrail(p,P);else if(s<26.5)taille(p,P,vec3(.60,.485,.335));
  else if(s<27.5)chaux(p,P,vec3(.86,.75,.56),vec3(1.),0.,3.3);else if(s<28.5){lames(p,px,py,vec3(.36,.20,.095),.19,vec2(1.8,3.),0.,.12);}else if(s<29.5){vec4 n=br(p*1.6),n2=br(p*6.);Kc=vec3(.30,.28,.265)*(.6+.8*n2.g)*(.8+.4*n.r);He=(n2.r-.5)*.012;} // cendre
  else dallage(p,P,vec3(.40,.35,.30),.20);}
 // ---- Reflets ----
 vec3 feuVu(vec3 r,float g){ // le feu, vu dans le sol ciré ou l'émail : plus le carreau est lisse, plus la flamme reste nette
  vec3 D=uFeu.xyz-vLieu;float s=-dot(r.xz,uFeuN);if(s<.02)return vec3(0.);float t=-dot(D.xz,uFeuN)/s;if(t<0.||t>14.)return vec3(0.);vec3 q=vLieu+r*t-uFeu.xyz;float n=br(vec2(q.x*.3+q.z*.3,q.y*.22-uTemps*.30)).r-.5,flou=.05+t*mix(.20,.022,g),a=dot(q.xz,vec2(-uFeuN.y,uFeuN.x))+n*.5*clamp(q.y,0.,1.2),larg=.36*(1.-.62*clamp(q.y/1.1,0.,1.))+flou;
  float i=exp(-a*a/(larg*larg))*smoothstep(-.10-flou,.06+flou*.3,q.y)*(1.-smoothstep(.45,1.10+flou*1.6,q.y));return mix(vec3(1.,.20,.025),vec3(1.,.62,.22),i)*i*uFeu.w*(.36/(.30+flou));}
 vec3 jourVu(vec3 r,float g){vec3 s=vec3(0.);for(int i=0;i<3;i++){vec4 A=uFenA[i],B=uFenB[i];if(B.w<=0.)continue;vec3 n=vec3(B.x,0.,B.y);float c=-dot(r,n);if(c<.03)continue;float t=dot(vLieu-A.xyz,n)/c;if(t<0.)continue;vec3 q=vLieu+r*t-A.xyz;float a=abs(dot(q,vec3(-B.y,0.,B.x)))/A.w,b=abs(q.y)/B.z,f=.06+t*mix(.30,.05,g);
   s+=uCielC*smoothstep(1.+f,1.-f,a)*smoothstep(1.+f,1.-f,b)*B.w;}return s*1.5;}
 // La tache de soleil d'une fenêtre, posée sur le sol et les murs, avec l'ombre de ses croisillons.
 vec3 tache(vec3 N){float k=dot(N,-uRai);if(k<.03)return vec3(0.);float s=0.;for(int i=0;i<3;i++){vec4 A=uFenA[i],B=uFenB[i];if(B.w<=0.)continue;vec3 n=vec3(B.x,0.,B.y);float c=dot(uRai,n);if(c<.05)continue;float t=dot(vLieu-A.xyz,n)/c;if(t<=.03)continue;vec3 q=vLieu-uRai*t-A.xyz;float a=dot(q,vec3(-B.y,0.,B.x))/A.w,b=q.y/B.z,f=.03+.022*t/A.w;
   float m=smoothstep(1.+f,1.-f,abs(a))*smoothstep(1.+f,1.-f,abs(b)),l=min(abs(a)*A.w,min(abs(b-.33),abs(b+.33))*B.z);m*=mix(.42,1.,smoothstep(.010,.034+.012*t,l));vec2 z=vec2(a*A.w,b*B.z)*mat2(.7071,-.7071,.7071,.7071)/.118;vec2 y=abs(fract(z)-.5);m*=1.-.22*smoothstep(.40,.5,max(y.x,y.y))*exp(-t*.35);s+=m*B.w;}
  return uJourC*s*k;}
 `
class Parement{
 constructor(){for(const k of 'PNKUTGI')this[k]=[];this.n=0;this.m=[0,0,0,1,0]}
 at(x,y,z,ry,fn){const o=this.m,[X,Y,Z,c,s]=o,q=cos(ry),r=sin(ry);this.m=[X+c*x+s*z,Y+y,Z-s*x+c*z,c*q-s*r,s*q+c*r];fn(this);this.m=o;return this}
 lieu([x,y,z]){const [X,Y,Z,c,s]=this.m;return [X+c*x+s*z,Y+y,Z-s*x+c*z]}
 sens([x,y,z]){const c=this.m[3],s=this.m[4];return [c*x+s*z,y,-s*x+c*z]}
 face(pts,vers,g,{k=null,z=0,uv=null,t=null}={}){
  let P=pts.map(p=>this.lieu(p)),K=typeof k==='number'?pts.map(()=>k):k,U=uv,W=Array.isArray(z)?z:null;const v=this.sens(vers),[a,b,d]=P,u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];const L=hypot(...n)||1;n=n.map(q=>q/L)
  if(n[0]*v[0]+n[1]*v[1]+n[2]*v[2]<0){P=[...P].reverse();n=n.map(q=>-q);if(K)K=[...K].reverse();if(U)U=[...U].reverse();if(W)W=[...W].reverse()}
  const H=hypot(n[0],n[2]),T0=t?this.sens(t):abs(n[1])>.95?[1,0,0]:[n[2]/H,0,-n[0]/H],B=[n[1]*T0[2]-n[2]*T0[1],n[2]*T0[0]-n[0]*T0[2],n[0]*T0[1]-n[1]*T0[0]],first=this.n
  P.forEach((p,i)=>{const q=K?K[i]:1;this.P.push(...p);this.N.push(...n);this.K.push(q,q,q);this.T.push(...T0);this.G.push(g);this.U.push(...(U?U[i]:[p[0]*T0[0]+p[1]*T0[1]+p[2]*T0[2],p[0]*B[0]+p[1]*B[1]+p[2]*B[2]]),W?W[i]:z);this.n++})
  for(let i=1;i<P.length-1;i++)this.I.push(first,first+i,first+i+1);return this
 }
 nappe(f,nu,nv,g,{uv,z=()=>0,t=[0,0,1],k=()=>1}){const first=this.n,T0=this.sens(t);for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,[p,n]=f(u,v),q=k(u,v);this.P.push(...this.lieu(p));this.N.push(...this.sens(n));this.K.push(q,q,q);this.T.push(...T0);this.G.push(g);this.U.push(...uv(u,v),z(u,v));this.n++}
  const V3=i=>this.P.slice(i*3,i*3+3);for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=first+j*(nu+1)+i,b=a+nu+1,A=V3(a),B=V3(a+1),D=V3(b+1),n=this.N.slice(a*3,a*3+3),x=(B[1]-A[1])*(D[2]-A[2])-(B[2]-A[2])*(D[1]-A[1]),y=(B[2]-A[2])*(D[0]-A[0])-(B[0]-A[0])*(D[2]-A[2]),w=(B[0]-A[0])*(D[1]-A[1])-(B[1]-A[1])*(D[0]-A[0]);x*n[0]+y*n[1]+w*n[2]>=0?this.I.push(a,a+1,b+1,a,b+1,b):this.I.push(a,b+1,a+1,a,b,b+1)}return this}
 pave(x,y,z,w,h,d,g,faces='flrt',o={}){const X=w/2,Y=h/2,Z=d/2,q=(s,n)=>this.face(s.map(([a,b,c])=>[x+a*X,y+b*Y,z+c*Z]),n,g,o)
  if(faces.includes('f'))q([[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1]],[0,0,-1]);if(faces.includes('b'))q([[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],[0,0,1]);if(faces.includes('l'))q([[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],[-1,0,0]);if(faces.includes('r'))q([[1,-1,-1],[1,-1,1],[1,1,1],[1,1,-1]],[1,0,0]);if(faces.includes('t'))q([[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]],[0,1,0]);if(faces.includes('u'))q([[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]],[0,-1,0]);return this}
 geometry(){const g=new T.BufferGeometry(),n=this.n,F=(k,w)=>new T.BufferAttribute(new Float32Array(this[k]),w);g.setAttribute('position',F('P',3));g.setAttribute('normal',F('N',3));g.setAttribute('color',F('K',3));if(layered){g.setAttribute('plan',F('U',3));g.setAttribute('tang',F('T',3));g.setAttribute('genre9',F('G',1))}g.setIndex(new T.BufferAttribute(n>65535?new Uint32Array(this.I):new Uint16Array(this.I),1));g.computeBoundingSphere();return g}
 build(parent,{cast=false,receive=true}={}){
  if(!layered){const c=new T.Color();for(let i=0;i<this.n;i++){const g=this.G[i],u=interieur.u;c.copy(g<.5?u.uSolA.value:g<1.5?u.uMurA.value:c.setHex({20:0x8a4a36,21:0x5a3026,22:0xa89a84,23:0xff7a1f,24:0x4a3020,25:0x9fc4dd,27:0xf0dfc0,28:0xa9713f}[g]||0xc9b594));this.K[i*3]*=c.r;this.K[i*3+1]*=c.g;this.K[i*3+2]*=c.b}}
  const m=new T.Mesh(this.geometry(),interieur.matiere??=matiereInterieure());m.castShadow=cast&&!R.software;m.receiveShadow=receive;m.userData.scenery=true;m.userData.sand=!R.software;parent.add(m);return m
 }
}
function matiereInterieure(u=interieur.u){
 const m=new T.MeshLambertMaterial({vertexColors:true});if(!layered)return m
 u.uVoile.value??=ciel.commun.uVoile.value;m.customProgramCacheKey=()=>'interieur9'
 m.onBeforeCompile=S=>{
  Object.assign(S.uniforms,airs,u);S.vertexShader=assise.vertex(S.vertexShader);S.fragmentShader=assise.fragment(S.fragmentShader)
  S.vertexShader=S.vertexShader.replace('#include <common>',`#include <common>
   attribute vec3 plan,tang;attribute float genre9;uniform mat4 uVille;varying vec3 vLieu,vPlan,vTg,vNo,vTv,vBv;${essences.plat}varying float vGenL;${essences.plat}varying vec3 vCodeL;varying vec4 vPiece;`).replace('#include <begin_vertex>',`#include <begin_vertex>
   vLieu=position;vPlan=plan;vTg=tang;vNo=normal;vGenL=genre9;vTv=normalize(normalMatrix*tang);vBv=normalize(normalMatrix*cross(normal,tang));vCodeL=vec3(1.,0.,0.);vPiece=vec4(0.);
   if(genre9>30.5){ // un objet peut être tourné ou déplacé : sa place se lit dans le repère de la ville. Ses demi-dimensions sont rangées dans plan.z, le sens de sa trame dans la longueur de tang.
    mat4 V9=uVille*modelMatrix;vLieu=(V9*vec4(position,1.)).xyz;vNo=mat3(V9)*normal;vTg=normalize(mat3(V9)*tang);float q=max(0.,plan.z-1.);vPiece.zw=vec2(mod(floor(q/4096.),2048.)/64.,mod(q,4096.)/512.)*step(.5,plan.z);if(dot(tang,tang)>2.){vCodeL.x=-1.;vBv=-vBv;}}`)
  S.fragmentShader=S.fragmentShader.replace('#include <lights_pars_begin>',T.ShaderChunk.lights_pars_begin.replace(/getDistanceAttenuation\(\s*lightDistance,\s*pointLight\.distance,\s*pointLight\.decay\s*\)/,'$&*(pointLight.decay>2.5?1.:1.1*lightDistance*lightDistance/(lightDistance*lightDistance+.80))'))
  S.fragmentShader=S.fragmentShader.replace('#include <common>','#include <common>\nprecision highp sampler2DArray;'+essences.glsl.tete+interieur.glsl).replace('#include <color_pars_fragment>','#include <color_pars_fragment>\n'+interieur.objets)
  .replace('#include <color_fragment>','matiere(vGen);diffuseColor.rgb=vGen>30.5?Kc:Kc*vColor;')
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   {vec2 dx=dFdx(vPlan.xy),dy=dFdy(vPlan.xy);float D=dx.x*dy.y-dx.y*dy.x,hx=dFdx(He),hy=dFdy(He),P=max(length(dx),length(dy));vec2 g=vec2(hx*dy.y-hy*dx.y,dx.x*hy-dy.x*hx)/(abs(D)<1e-10?1e-10:D);g*=1.-smoothstep(.006,.022,P);g*=inversesqrt(1.+dot(g,g)*4.);Pe+=g;normal=normalize(normal-Pe.x*normalize(vTv)-Pe.y*normalize(vBv));}`)
  .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=Em;')
  .replace('#include <opaque_fragment>',`{vec3 N0=normalize(vNo),TT=normalize(vTg),BB=cross(N0,TT)*vCode.x,N=normalize(N0-Pe.x*TT-Pe.y*BB),O=normalize(uOeilV-vLieu);
   // Le pied des murs et les angles s'assombrissent un peu ; près du feu, tout se réchauffe.
   vec4 c=vec4(vLieu.x-uCoins.x,vLieu.z-uCoins.y,uCoins.z-vLieu.x,uCoins.w-vLieu.z)+vec4(max(0.,N0.x),max(0.,N0.z),max(0.,-N0.x),max(0.,-N0.z))*9.;float coin=max(0.,min(min(c.x,c.y),min(c.z,c.w))),pied=N0.y>.5?9.:max(0.,vLieu.y);outgoingLight*=(1.-.30*exp(-coin*4.2))*(1.-.26*exp(-pied*4.6));
   if(uFeu.w>0.){vec3 F=uFeu.xyz+vec3(0.,.42,0.)-vLieu;float d2=dot(F,F),k=max(0.,dot(N,F)/sqrt(d2))*.75+.25;outgoingLight+=Kc*vec3(1.,.30,.060)*uFeu.w*k*.70/(.62+d2*1.45);}
   outgoingLight+=Kc*tache(N)*.86;
   if(Vl>0.)outgoingLight+=Kc*Vl*pow(1.-clamp(dot(N,O),0.,1.),2.5)*uAmb*1.5; // le velours prend la lumière par le côté
   // Un vernis est plus lisse que le bois qu'il couvre : pris à rase-mottes, le moindre grain allumait un point gris (30 décembre 2026).
   if(Mt>0.||Gl>.015){vec3 Nl=Mt>0.?N:normalize(mix(N0,N,.35)),r=reflect(-O,Nl);float nv=clamp(dot(Nl,O),0.,1.);vec3 v=Mt>0.?salle9(r):mix(uMurA*.85,vec3(.10,.075,.06),smoothstep(.02,.70,abs(r.y)))*uAmb;if(uFeu.w>0.)v+=feuVu(r,Gl)*3.4;v+=jourVu(r,Gl);
    #if NUM_POINT_LIGHTS>0
    vec3 V9=normalize(vViewPosition);float ex=mix(14.,190.,Gl*Gl);for(int i=0;i<NUM_POINT_LIGHTS;i++){vec3 l=pointLights[i].position+vViewPosition;float d=length(l);l/=d;float h=max(0.,dot(normal,normalize(l+V9)));v+=pointLights[i].color*pow(h,ex)*(ex+8.)*.010*max(0.,dot(normal,l))/(1.+d*d*.12)*(Mt>0.?2.2:.8);}
    #endif
    if(Mt>1.5)outgoingLight=glace9(v,nv);
    else if(Mt>0.)outgoingLight=outgoingLight*(1.-.78*Mt)+min(v,vec3(6.))*mix(Kc,vec3(1.),.55*pow(1.-nv,5.))*Mt;
    else{float F=.040+.96*pow(1.-nv,5.);F*=mix(.55,1.55,Gl);outgoingLight=outgoingLight*(1.-min(.6,F*Gl))+min(v,vec3(5.))*F*Gl;}}
   // Ce qui brille trop garde sa couleur, puis pâlit : l'or devient clair, jamais jaune fluo.
   float h9=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));if(h9>.80){float c9=.80+(1.-exp(-(h9-.80)*1.05))*.55;outgoingLight=mix(outgoingLight*(c9/h9),vec3(c9),.42*smoothstep(1.1,4.5,h9));}}
   #include <opaque_fragment>`)
 }
 return m
}
const soleil9=()=>{const [k,n]=({matin:[.5,0],jour:[.12,0],soir:[.92,0],nuit:[.9,1]})[mood]||moodAt(realHour());return {k,n}}
interieur.regler=r=>{
 const u=interieur.u,d=r.decor||{},s=decors9.sol[d.sol]||decors9.sol.chene,m=decors9.mur[d.mur]||decors9.mur.creme,{k,n}=soleil9()
 u.uSol.value.set(s.s,s.g,s.s===1?s.b:0,0);teindre9(u.uSolA,s.a);teindre9(u.uSolB,s.s===1?0:s.b);u.uMur.value.set(m.s,m.g||0,r.haut||r.h||3.3,m.s===13?m.b:m.b!==m.a?1:0);teindre9(u.uMurA,m.a);teindre9(u.uMurB,m.s===13?0:m.b)
 u.uCoins.value.set(r.x0,r.z0,r.x1,r.z1);const f=r.foyer;if(f){u.uFeu.value.set(r.x+f.x,f.y,r.z+f.z,1);interieur.force=f.force||1;u.uFeuN.value.set(f.nx||0,f.nz??-1)}else u.uFeu.value.set(0,-50,0,0)
 for(let i=0;i<3;i++){const q=r.fen?.[i];if(q){u.uFenA.value[i].set(r.x+q[0],q[1],r.z+q[2],q[5]);u.uFenB.value[i].set(q[3],q[4],q[6],q[7]??1)}else u.uFenB.value[i].set(0,0,1,0)}
 if(r.rai)u.uRai.value.set(...r.rai).normalize()
 u.uJourC.value.setRGB(mix(mix(1.05,1.25,k),.20,n),mix(mix(.92,.62,k),.29,n),mix(mix(.70,.30,k),.52,n)).multiplyScalar(mix(1.5,.62,n));u.uCielC.value.setRGB(mix(mix(.62,1.0,k),.070,n),mix(mix(.84,.62,k),.105,n),mix(mix(1.0,.42,k),.235,n)).multiplyScalar(mix(1.05,1.,n))
}
listeners.push(name=>{if(name==='draw'&&roomNow&&roam.active){const c=toTown(camera.position.x,camera.position.z);interieur.oeil.set(c.x,camera.position.y,c.z);if(interieur.u.uFeu.value.w>0)interieur.u.uFeu.value.w=braisier()*(interieur.force||1)}})
const braisier=()=>1+.085*sin(t*7.1)*sin(t*3.3+1)+.07*sin(t*12.7+2)+.05*sin(t*21.3)
//@@ orfevre.js
'use strict'
const g9={metal:31,email:32,etoffe:33,velours:34,peinture:35,tissage:36,broderie:37,glace:38,cuir:39,mat:40,bois:41,planche:42,feuille:43,verre:44,lueur:45,corne:46,pierre:47,brique:48,ciel:49,prairie:50}
const orn9={perles:1,oves:2,corde:3,feuilles:4,godrons:5,entrelacs:6,losanges:7}
const teintes19={or:0xffcf5a,vieilor:0xd99a3a,argent:0xdde4ee,acier:0xa9b8cc,fer:0x4a4652,cuivre:0xd07a42,laiton:0xf5ab39,etain:0x9aa3b0}
const metallise9=new Set([...metaux[0],...metaux[1],...Object.values(teintes19),steel,gold,brass,bronze,0x4c5d82,0xd8dde6,0xc8ccd4,0xc9703c,0x9a4f28,0xb07c2a,0xe0a020,0xffb52e,0xffc83c,0x7f92ac,0xd6e2f0,0xd6e6f8,0xe6f0fa,0xa9c2de,0xd9962f,0xf2c65c,0xc9d3e6])
interieur.objets=`uniform sampler2D uTableaux,uAtelier,uMiroir;uniform mat4 uMiroirM;uniform vec3 uPretes;uniform vec4 uMiroirC;
 // La pièce telle qu'un métal la renvoie : murs clairs, poteaux sombres, plancher dessous, poutres dessus.
 vec3 salle9(vec3 r){float f=clamp(1.15-Gl*1.3,0.,1.),a=atan(r.x,r.z)*1.2732,k=abs(fract(a+.13)-.5),y=r.y;vec3 c=uMurA*mix(.62,1.25,smoothstep(-.1,.32,y))*(1.-mix(.72,.30,f)*(1.-smoothstep(.035-.03*f,.055+.16*f,k))*smoothstep(-.35,-.1,y));c=mix(c,vec3(.085,.055,.040),smoothstep(.34-.10*f,.46+.12*f,y)*(.72+.28*smoothstep(.46-.26*f,.54+.26*f,abs(fract(r.z/max(.2,y)*1.3)*2.-1.))));c=mix(c,uSolA*.50,1.-smoothstep(-.22,-.10,y));return c*uAmb*1.75;}
 // Un ornement courant le long d'une moulure. p.x suit la moulure, p.y va d'un bord à l'autre, H est la demi-largeur. Rend le relief (0 à 1) et le creux où dort l'ombre.
 vec2 orne9(float o,vec2 p,float H){
  float r,c,T;vec2 z;
  if(o<1.5){T=H*2.05;z=vec2((fract(p.x/T)-.5)*T,p.y);r=length(z)/(H*.92);return vec2(sqrt(max(0.,1.-r*r)),smoothstep(.72,1.05,r));}
  if(o<2.5){T=H*1.75;float k=floor(p.x/T);z=vec2((fract(p.x/T)-.5)*T,p.y+H*.25)/H;float e=length(z*vec2(1.55,.86)),d=abs(z.x)-.80;r=sqrt(max(0.,1.-e*e*1.35));c=smoothstep(.80,.98,e)*smoothstep(1.32,1.02,e);float dard=smoothstep(.10,.02,abs(d))*smoothstep(-1.1,.6,z.y);return vec2(max(r,dard*.6),clamp(c+.25*smoothstep(.6,1.,abs(z.y)),0.,1.));}
  if(o<3.5){T=H*1.5;float u=fract((p.x+p.y*1.15)/T)-.5,w=1.-p.y*p.y/(H*H);r=sqrt(max(0.,1.-u*u*4.))*sqrt(max(0.,w));return vec2(r,smoothstep(.34,.5,abs(u))+.5*smoothstep(.25,0.,w));}
  if(o<4.5){T=H*2.5;float m=mod(floor(p.x/T),2.);z=vec2((fract(p.x/T)-.5)*T,p.y)/H;z.x*=m<.5?1.:-1.;float e=vesica(vec2(z.x*.96-.10*z.y,z.y*.92),1.12,.52),n=abs(fract((abs(z.x)*1.6-z.y*1.1)*1.7)-.5);r=smoothstep(.02,-.34,e);c=smoothstep(-.05,.10,e);float nerf=smoothstep(.10,.0,abs(z.x-.10*z.y));return vec2(clamp(r*(.72+.42*n)-nerf*.25*r,0.,1.),clamp(c+nerf*.35*(1.-c),0.,1.));}
  if(o<5.5){T=H*.92;float u=fract(p.x/T)-.5;r=sqrt(max(0.,1.-u*u*4.));return vec2(r*(.6+.4*sqrt(max(0.,1.-p.y*p.y/(H*H)))),smoothstep(.36,.5,abs(u)));}
  if(o<6.5){T=H*3.4;float a=p.x/T*6.2832,y=p.y/H,s1=.56*sin(a),s2=-s1,w=.27,d1=abs(y-s1),d2=abs(y-s2),dessus=step(0.,cos(a));float r1=sqrt(max(0.,1.-d1*d1/(w*w))),r2=sqrt(max(0.,1.-d2*d2/(w*w)));r=dessus>.5?max(r1,r2*step(w*1.25,d1)):max(r2,r1*step(w*1.25,d2));return vec2(r,1.-smoothstep(0.,.5,r));}
  T=H*2.3;z=vec2((fract(p.x/T)-.5)*T,p.y)/H;float l=abs(z.x)*.86+abs(z.y);r=smoothstep(.98,.60,l);c=smoothstep(.86,.98,l)*smoothstep(1.16,1.0,l);r=max(r*.8,smoothstep(.20,.10,length(vec2(abs(z.x)-1.15,z.y))));return vec2(r,c);}
 void objet9(float g){
  float G=floor(g+.01),code=floor(fract(g+.01)*512.-9.12),o=floor(code/32.),f=mod(floor(code/8.),4.),s=mod(code,8.)+vPiece.z*7.+vPiece.w*13.;
  vec2 p=vPlan.xy,d=vPiece.zw,px=dFdx(p),py=dFdy(p);float P=max(length(px),length(py));vec3 c=vColor,h=al3(vec2(s,7.3));float bord=d.y>0.?min(d.x-abs(p.x),d.y-abs(p.y)):9.,creux=0.,rel=0.;
  if(o>.5&&d.y>0.){float H=max(.004,d.y);vec2 q=orne9(o,p,H);float net=1.-smoothstep(H*.35,H*1.1,P);rel=q.x*H*.55*net;creux=mix(.35,q.y,net);}
  if(G<31.5){ // métal battu, doré ou argenté : la patine reste dans les creux, l'arête brille
   vec4 n=texture2D(uVoile,p*.62+h.xy,1.6),m=br(p*4.7+h.yz);c=mix(vec3(dot(c,vec3(.30,.60,.10))),c,.80);float net=1.-smoothstep(.003,.014,P),sale=clamp(creux*.95+smoothstep(.60,.92,n.b)*.24,0.,1.);Kc=c*(.88+.24*n.g);Kc=mix(Kc,Kc*vec3(.30,.20,.14),sale*.86);Kc=mix(Kc,min(c*1.22,vec3(1.1)),(1.-smoothstep(.001,.008,bord))*.6*net);
   He=rel+(m.g-.5)*.0006*(1.-smoothstep(.0003,.0012,P))+(n.r-.5)*.0042*smoothstep(.05,.012,P);Mt=1.-.72*sale;Gl=clamp(.66-.34*n.r-.30*sale,.06,.85);}
  else if(G<32.5){vec4 n=br(p*.9+h.xy),m=br(p*3.3+h.yz);Kc=c*mix(.86,1.08,n.r)*(1.-.35*creux);Kc=mix(Kc,Kc*1.35+.02,(1.-smoothstep(.001,.007,bord))*.35);He=rel+(n.b-.5)*.0022+(m.r-.5)*.0005;Gl=(o>7.5?.44:.92)*(1.-.5*creux);} // faïence, verre plein ; satinée (ornement 8), la laque des écus
  else if(G<34.5){ // drap, puis velours
   vec4 n=br(p*.55+h.xy),m=br(p*2.7+h.yz);float net=1.-smoothstep(.0011,.0040,P),tr=(.5+.5*sin(p.x*1500.))*(.5+.5*sin(p.y*1500.));bool v=G>33.5;Kc=c*mix(.82,1.12,n.r)*(.92+.16*m.g)*(v?.92:mix(1.,.84+.42*tr,net))*(1.-.45*creux);He=rel+(v?0.:tr*.00045*net)+(m.r-.5)*.0034+(n.g-.5)*.006;Vl=v?1.15:.32;}
  else if(G<35.5){ // toile peinte : la brosse, la trame dessous, le vernis dessus
   vec2 q=p*4.2;vec3 t=o>.5?uPretes.y>.5?texture2D(uAtelier,p).rgb:vec3(.30,.20,.13)*(.7+.6*br(p*3.).r):uPretes.x>.5?texture2D(uTableaux,p).rgb:vec3(.34,.24,.15)*(.7+.6*br(p*3.).r);float l=dot(t,vec3(.30,.59,.11)),P2=max(length(dFdx(q)),length(dFdy(q))),net=1.-smoothstep(.0014,.0055,P2),tr=sin(q.x*1250.)*sin(q.y*1250.);vec4 n=br(q*.7),m=br(q*2.9);
   float cr=(1.-smoothstep(.0,.020,abs(m.r-.5)))*(1.-smoothstep(.0008,.0032,P2))*smoothstep(.45,.62,n.g);Kc=t*c*(.96+.10*n.r)*(1.-.30*cr);He=(sqrt(l)*.0030+tr*.00016*net+(m.g-.5)*.0014)*(1.-smoothstep(.002,.009,P2))-cr*.0004;Gl=.40;}
  else if(G<36.5){ // tapisserie de haute lisse : chaque point est un brin de laine
   vec2 M=vec2(1024.,680.),q=p*M,k=floor(q),z=fract(q)-.5;float P2=max(length(dFdx(q)),length(dFdy(q))),net=1.-smoothstep(.28,1.1,P2);vec3 t=uPretes.x>.5?texture2D(uTableaux,mix(p,(k+.5)/M,net)).rgb:vec3(.30,.20,.14),r=al3(k+3.);Kc=t*c*mix(1.,mix(.74,1.24,r.x),net)*mix(1.,1.-.62*z.y*z.y*3.2,net)*mix(1.,.80+.32*step(.5,fract(k.y*.5)),net*.5);vec4 n=br(p*2.3);Kc*=.90+.2*n.r;He=(1.-z.y*z.y*4.)*.0011*net+(n.g-.5)*.010*(1.-smoothstep(.004,.02,P));Vl=.55;}
  else if(G<37.5){ // broderie aux couleurs du joueur : au-dessus de la moitié, le relief est du fil d'or
   vec4 t=uPretes.y>.5?texture2D(uAtelier,p):vec4(c,.3);float P2=max(length(dFdx(p)),length(dFdy(p))),net=1.-smoothstep(.0006,.0030,P2),fil=smoothstep(.52,.74,t.a);vec4 n=br(p*2.1);float tr=sin(p.x*2600.)*sin(p.y*2600.);Kc=t.rgb*c*(.90+.2*n.r)*(1.+.10*tr*net*(1.-fil));He=t.a*.0060*(1.-smoothstep(.001,.006,P2))+(n.g-.5)*.004;Mt=fil*.46;Gl=.30*fil+.02;Vl=.45*(1.-fil);}
  else if(G<38.5){Kc=vec3(.02);Mt=2.;Gl=1.;vec4 n=br(p*.7);Pe=(n.rg-.5)*.012;} // glace
  else if(G<39.5){vec4 n=br(p*1.1+h.xy),m=br(p*6.1+h.yz);Kc=c*mix(.74,1.14,n.r)*(1.-.18*smoothstep(.5,.8,m.g))*(1.-.5*creux);Kc=mix(Kc,Kc*1.5+.015,(1.-smoothstep(.001,.010,bord))*.5);He=rel+(m.g-.5)*.0016+(n.b-.5)*.0020;Gl=.26;}
  else if(G<40.5){vec4 n=br(p*.8+h.xy),m=br(p*3.9+h.yz);Kc=c*mix(.88,1.09,n.r)*(.95+.1*m.g)*(1.-.4*creux);He=rel+(m.r-.5)*.0014;Gl=.03;}
  else if(G<42.5){ // bois : un seul morceau, ou un panneau débité en planches
   vec2 r=p,D=d,qx=px,qy=py;float j=0.;vec3 k=h;if(G>41.5){float n=D.y>0.?max(1.,floor(D.y*2./.17+.5)):1.,l=D.y>0.?D.y*2./n:.17,q=r.y+(D.y>0.?D.y:.085),i=floor(q/l);k=al3(vec2(i*7.+s,11.));r.y=q-(i+.5)*l;D.y=l*.5;if(D.x<=0.)D.x=40.;j=1.;} // un tour de table, un couvercle bombé n'ont pas de bout : rien n'y noircit
   vec4 w=bois9(r,D,qx,qy,k,f,c,j);Kc=w.rgb*(1.-.62*creux);He=w.a*.012+rel;Gl=clamp(lustre*2.1,0.,1.)*.62*(1.-.6*creux);}
  else if(G<43.5){float n=br(p*1.9+h.xy).r,v=smoothstep(.10,.0,abs(p.y));Kc=c*mix(.78,1.20,n)*(1.-.22*v);He=-v*.0008;Gl=.10;Vl=.35;}
  else if(G<44.5){vec4 n=br(p*1.7+h.xy);Kc=c*.10;Em=c*uCielC*(.50+.62*n.r)*(1.+.5*uJourC*.3);He=(n.b-.5)*.0030;Gl=.95;}
  else if(G<45.5){Kc=vec3(0.);Em=c;}
  else if(G<46.5){vec4 n=br(vec2(p.x*.7,p.y*3.1)+h.xy),m=br(p*vec2(2.,9.)+h.yz);Kc=c*mix(.74,1.16,n.r)*(.9+.2*m.g);He=(m.r-.5)*.0016+(n.g-.5)*.003;Gl=.30;} // corne, os, ivoire
  else if(G<47.5){vec4 n=br(p*.7+h.xy),m=br(p*2.9+h.yz);Kc=c*mix(.80,1.14,n.r)*(.90+.2*m.g)*(1.-.45*creux);Kc=mix(Kc,Kc*1.2,(1.-smoothstep(.002,.014,bord))*.5);He=rel+(m.r-.5)*.0060;Gl=.05;}
  else if(G<48.5)brique(p,P,c,c*1.2);
  else if(G>49.5){millefleurs(p,P,c,c*vec3(6.,3.2,1.9)+vec3(.25,.20,.05),99.);He*=.2;}
  else{ // un ciel peint : bleu de nuit, étoiles d'or à cinq branches, de près on voit les planches
   vec4 n=br(p*.6),m=br(p*3.1);float T=.30;vec2 q=p/T;float i=floor(q.y);q.x+=.5*mod(i,2.);vec2 k9=vec2(floor(q.x),i),z=(fract(q)-.5)*T;vec3 e=al3(k9+5.);z-=(e.xy-.5)*.12;float r=length(z),A=atan(z.y,z.x)+e.z*6.3,R=mix(.022,.046,e.z*e.z),a=mod(A,1.2566)-.6283,d=r*cos(abs(a)-.0)-R*.42*(1.+1.35*smoothstep(.62,.0,abs(a))),j=abs(fract(p.y/.21)-.5)*.21,f=smoothstep(P,-P,d)*(1.-.5*smoothstep(.55,.8,m.r));
   Kc=c*(.72+.5*n.r)*(.92+.16*m.g)*mix(.62,1.,smoothstep(.0,.004+P,.105-j));Kc=mix(Kc,vec3(1.,.66,.20)*(.8+.4*m.b),f);Mt=f*.85;Gl=.5*f+.04;He=f*.0012-.002*smoothstep(.101,.105,j);}}
 // Le miroir : la vraie pièce quand son image est prête (uPretes.z), sinon ses murs et ses fenêtres.
 vec3 glace9(vec3 v,float nv){vec3 c=v;if(uPretes.z>.5&&distance(vSol,uMiroirC.xyz)<uMiroirC.w){vec4 q=uMiroirM*vec4(vSol,1.);vec2 u=q.xy/q.w+Pe*.6;c=mix(texture2D(uMiroir,clamp(u,.002,.998)).rgb,v,.06);}vec2 e=vPiece.zw-abs(vPlan.xy);float b=vPiece.w>0.?min(e.x,e.y):9.;c*=vec3(.93,.96,.95)*mix(.80,1.,smoothstep(.0,.05,b));c+=(uJourC*.05+.02)*smoothstep(.020,.012,abs(b-.026));vec4 n=texture2D(uVoile,vPlan.xy*1.9);return mix(c,vec3(.10,.085,.07),smoothstep(.70,.92,n.r+.30*smoothstep(.09,.0,b))*.42);}
 `
const courbe29=(P,k=3)=>{const L=[],n=P.length-1,boucle=P[0].every((v,i)=>abs(v-P[n][i])<1e-6),at=i=>boucle?P[(i%n+n)%n]:i<0?P[0].map((v,j)=>2*v-P[1][j]):i>n?P[n].map((v,j)=>2*v-P[n-1][j]):P[i];for(let i=0;i<n;i++){const a=at(i-1),b=at(i),c=at(i+1),d=at(i+2);for(let j=0;j<k;j++){const u=j/k;L.push([0,1,2].map(q=>.5*(2*b[q]+(c[q]-a[q])*u+(2*a[q]-5*b[q]+4*c[q]-d[q])*u*u+(3*b[q]-a[q]-3*c[q]+d[q])*u**3)))}}L.push(P[n]);return L}
class Orfevre extends Mason{
 constructor(){super();this.ornement=0}
 tri(a,b,c){
  const {P,N}=this,i=a*3,j=b*3,k=c*3,x=P[j]-P[i],y=P[j+1]-P[i+1],z=P[j+2]-P[i+2],u=P[k]-P[i],v=P[k+1]-P[i+1],w=P[k+2]-P[i+2];(y*w-z*v)*(N[i]+N[j]+N[k])+(z*u-x*w)*(N[i+1]+N[j+1]+N[k+1])+(x*v-y*u)*(N[i+2]+N[j+2]+N[k+2])<0?this.idx.push(a,c,b):this.idx.push(a,b,c)}
 quad(a,b,c,d){this.tri(a,b,c);this.tri(a,c,d)}
 depart(){return 0}
 genreDe(l,c){
  if(l>30)return l;if(l===3)return g9.bois;if(l===11)return g9.planche;if(l===13)return g9.bois;if(l===9)return g9.etoffe;if(l===2||l===10||l===17)return g9.pierre;if(l===7)return g9.brique;if(l===6)return g9.feuille;if(metallise9.has(this.hex))return g9.metal;return l===4?g9.email:l===0?this.brillant?g9.email:g9.mat:g9.mat}
 color(c){this.hex=c;super.color(c);this.fini=finiDe(c);return this}
 vert(x,y,z,nx,ny,nz,u,v,layer,sway=0,glow=0,k=1){
  if(this.n>=this.cap)this.grow();const n=this.n++,m=this.m,i=n*3,s=this.s,L=1/s/(sqrt(nx*nx+ny*ny+nz*nz)||1),g=glow?g9.lueur:this.genreDe(layer),brut=g>=g9.peinture&&g<=g9.broderie,e=glow?abs(glow)*1.05:1
  this.P[i]=m[0]*x+m[1]*y+m[2]*z+m[3];this.P[i+1]=m[4]*x+m[5]*y+m[6]*z+m[7];this.P[i+2]=m[8]*x+m[9]*y+m[10]*z+m[11]
  this.N[i]=(m[0]*nx+m[1]*ny+m[2]*nz)*L;this.N[i+1]=(m[4]*nx+m[5]*ny+m[6]*nz)*L;this.N[i+2]=(m[8]*nx+m[9]*ny+m[10]*nz)*L
  this.K[i]=this.r*k*e;this.K[i+1]=this.g*k*e;this.K[i+2]=this.b*k*e;this.U[i]=brut?u:u*s;this.U[i+1]=brut?v:v*s;this.U[i+2]=this.demi?-this.demi:0
  this.F[n*2]=g+(this.ornement*32+this.fini*8+this.num%8+4.5)/512;this.F[n*2+1]=0;return n}
 geometry(){
  const n=this.n,G=new T.BufferGeometry(),P=this.P,N=this.N,U=this.U,I=this.idx,t=new Float32Array(n*3),b=new Float32Array(n*3)
  for(let i=0;i<I.length;i+=3){const A=I[i]*3,B=I[i+1]*3,C9=I[i+2]*3,x1=P[B]-P[A],y1=P[B+1]-P[A+1],z1=P[B+2]-P[A+2],x2=P[C9]-P[A],y2=P[C9+1]-P[A+1],z2=P[C9+2]-P[A+2],u1=U[B]-U[A],v1=U[B+1]-U[A+1],u2=U[C9]-U[A],v2=U[C9+1]-U[A+1],D=u1*v2-u2*v1;if(abs(D)<1e-12)continue;const r=D>0?1:-1
   for(const q of [A,B,C9]){t[q]+=(x1*v2-x2*v1)*r;t[q+1]+=(y1*v2-y2*v1)*r;t[q+2]+=(z1*v2-z2*v1)*r;b[q]+=(x2*u1-x1*u2)*r;b[q+1]+=(y2*u1-y1*u2)*r;b[q+2]+=(z2*u1-z1*u2)*r}}
  for(let i=0;i<n*3;i+=3){const x=N[i],y=N[i+1],z=N[i+2];let a=t[i],c=t[i+1],e=t[i+2];const d=a*x+c*y+e*z;a-=d*x;c-=d*y;e-=d*z;let L=hypot(a,c,e);if(L<1e-9){[a,c,e]=abs(y)>.9?[1,0,0]:[z,0,-x];L=hypot(a,c,e)||1}a/=L;c/=L;e/=L;const w=(y*e-z*c)*b[i]+(z*a-x*e)*b[i+1]+(x*c-y*a)*b[i+2]<0?2:1;t[i]=a*w;t[i+1]=c*w;t[i+2]=e*w}
  const g=new Float32Array(n);for(let i=0;i<n;i++)g[i]=this.F[i*2]
  for(const [k,A,w] of [['position',P,3],['normal',N,3],['color',this.K,3],['plan',U,3]])G.setAttribute(k,new T.BufferAttribute(A.slice(0,n*w),w));G.setAttribute('tang',new T.BufferAttribute(t,3));G.setAttribute('genre9',new T.BufferAttribute(g,1))
  G.setIndex(new T.BufferAttribute(n>65535?new Uint32Array(I):new Uint16Array(I),1));G.computeBoundingSphere();return G}
 build(parent,{cast=true,receive=true,material}={}){return super.build(parent,{cast,receive,material:material||(interieur.matiere??=matiereInterieure())})}
}
const metier9=()=>{if(layered)return new Orfevre();const M=new Mason();M.tri=Orfevre.prototype.tri;M.quad=Orfevre.prototype.quad;return M}
{const avant=interieur.regler;interieur.regler=r=>{avant(r);town.updateMatrixWorld();interieur.u.uVille.value.copy(town.matrixWorld).invert()}}
//@@ foyer.js
'use strict'
const feux9={matiere:null,grains:null,pan:null,poussier:null}
function buche9(F,M,p,q,R,k0,k1,coupe=true){
 const d=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],L=hypot(...d),D=d.map(v=>v/L),A=abs(D[1])>.9?[1,0,0]:[D[2],0,-D[0]].map(v=>v/hypot(D[0],D[2])),B=[D[1]*A[2]-D[2]*A[1],D[2]*A[0]-D[0]*A[2],D[0]*A[1]-D[1]*A[0]],g=p[0]*7+p[2]*13
 F.nappe((u,v)=>{const h=u*tau,n=[0,1,2].map(i=>A[i]*cos(h)+B[i]*sin(h)),r=R*(1+.10*sin(h*3+g)+.05*sin(v*9+g))*(1-.10*v*(k1>.5?1.6:0));return [[0,1,2].map(i=>p[i]+D[i]*L*v+n[i]*r),n]},9,6,24,{uv:(u,v)=>[u*tau*R+g,v*L+g*.3],z:(u,v)=>mix(k0,k1,ease(v)),t:A})
 if(coupe)M.at(p[0],p[1],p[2],atan2(D[0],D[2]),()=>{M.disc(0,-.001,0,R*1.02,k0>.4?0x4a3020:0xd2a468,3,10,-1)},{rx:Math.acos(clamp(D[1],-1,1))})
}
function lit9(F,M,s=1){
 const r=dice(47),disque=(R0,y,g,z)=>F.nappe((u,v)=>{const h=u*tau,q=R0*v*(1+.08*sin(h*5)+.05*sin(h*9+1));return [[q*sin(h),y*(1-v*v)+.004,q*cos(h)],[sin(h)*v*.5,1,cos(h)*v*.5]]},22,5,g,{uv:(u,v)=>[R0*v*sin(u*tau),R0*v*cos(u*tau)],z,t:[1,0,0]})
 disque(.50*s,.022,29,()=>0);disque(.385*s,.085*s,23,(u,v)=>1-.72*v*v)
 for(let i=0;i<44;i++){const h=i*2.4,q=.36*s*sqrt((i+.5)/44),e=r(.026,.052)*s,y=.085*s*(1-(q/(.385*s))**2)+e*.35,k=clamp(1.15-q/(.36*s)*.85+r(-.2,.2),.05,1);F.at(q*sin(h),y,q*cos(h),r(6.3),()=>F.pave(0,0,0,e*1.5,e*1.1,e*1.25,23,'fblrt',{z:k}))}
 for(const [h,R0,y1,e,q] of [[.35,.40,.40,.046,.05],[1.12,.38,.46,.052,.03],[1.86,.41,.36,.044,.07],[2.62,.37,.50,.055,.02],[3.42,.41,.42,.050,.06],[4.16,.39,.47,.047,.03],[4.98,.40,.38,.054,.05],[5.72,.38,.44,.045,.04]])buche9(F,M,[R0*s*sin(h),.045*s,R0*s*cos(h)],[q*s*sin(h+.9),y1*s,q*s*cos(h+.9)],e*s,r(.02,.16),1)
 for(const [h,k] of [[.75,.3],[3.0,.25],[5.3,.35]]){const a=[.47*s*sin(h),.05*s,.47*s*cos(h)],b=[.12*s*sin(h+.5),.085*s,.12*s*cos(h+.5)];buche9(F,M,a,b,.042*s,k*.4,1)}
}
function flammes9(parent,x,y,z,s=1,graine=0,halo=1){
 const F=feux9;F.pan??=new T.PlaneGeometry(2,2)
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,fog:false,uniforms:{uVoile:ciel.commun.uVoile,uTemps:airs.uTime,uGraine:{value:graine},uHalo:{value:halo}},
  vertexShader:`varying vec3 vP;flat varying vec3 vB;flat varying float vS;void main(){vS=length(modelMatrix[1].xyz);vB=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;vec3 C=vB+vec3(0.,.50*vS,0.),E=cameraPosition-C;C+=E/length(E)*.24*vS;vec3 D=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),H=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
   vP=C+(D*position.x*.80+H*position.y*.80)*vS;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
  fragmentShader:`varying vec3 vP;flat varying vec3 vB;flat varying float vS;uniform sampler2D uVoile;uniform float uTemps,uGraine,uHalo;
   const float H9[6]=float[6](1.08,.76,.60,.86,.56,.68),W9[6]=float[6](.262,.176,.158,.186,.150,.165);
   vec2 axe9[6];float haut9[6]; // préparés une fois par pixel : la place et la hauteur de chaque langue à cet instant
   float feu(vec3 q){ // langue du milieu, puis cinq autres qui tournent autour, chacune à sa hauteur et à son rythme
    float y=q.y,T=uTemps+uGraine*7.;if(y<-.02||y>1.12||dot(q.xz,q.xz)>.42)return 0.;vec4 n=texture2D(uVoile,vec2(q.x*.34+q.z*.21+uGraine,y*.27-T*.36)),m=texture2D(uVoile,vec2(q.z*.66-q.x*.33+.37,y*.60-T*.86));
    vec2 p=q.xz+(vec2(n.r,m.r)-.5)*(.05+.50*y)+(vec2(m.g,n.g)-.5)*.12*smoothstep(.08,.6,y);float D=0.,co=cos(y*2.2),si=sin(y*2.2);p=vec2(co*p.x+si*p.y,co*p.y-si*p.x); // toute la gerbe se tord en montant
    for(int i=0;i<6;i++){float v=y/haut9[i];if(v>=1.)continue;float w=W9[i]*(.62+.55*smoothstep(-.02,.24,v))*sqrt(max(0.,1.-v))*(1.-.18*v);D=max(D,1.-length(p-axe9[i]*(1.-.66*v))/max(w,.004));}
    return D-smoothstep(.16,.80,y)*max(0.,m.b-.36)*2.3-smoothstep(.30,1.,y)*max(0.,n.g-.46)*1.3-.10*smoothstep(.5,.75,m.r);} // le haut se déchire
   void main(){{float T=uTemps+uGraine*7.;for(int i=0;i<6;i++){float k=float(i),A=k*1.2566+T*(.42+.06*k);haut9[i]=H9[i]*(.76+.17*sin(T*(1.9+.47*k)+k*2.1)+.10*sin(T*(4.3+.31*k)+k));axe9[i]=(i==0?.02:.205)*vec2(cos(A),sin(A));}}
    vec3 d=normalize(vP-cameraPosition),o=(cameraPosition-vB)/vS,c=o-vec3(0.,.52,0.);float b=dot(c,d),q=b*b-dot(c,c)+.62;if(q<=0.)discard;q=sqrt(q);const float N=26.;float pas=2.*q/N,t=-b-q+pas*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));vec3 S=vec3(0.);float A=0.;
    for(int i=0;i<26;i++){vec3 p=o+d*t;t+=pas;float D=feu(p);if(D<=0.)continue;float coeur=smoothstep(.34,.86,D)*(1.-.80*smoothstep(.10,.80,p.y));vec3 e=mix(vec3(.95,.060,.004),vec3(1.,.235,.020),smoothstep(.03,.34,D));e=mix(e,vec3(1.,.47,.075),smoothstep(.30,.62,D));e=mix(e,vec3(1.,.80,.36),coeur);
     e=mix(e,vec3(.07,.16,.95)*.5,smoothstep(.17,.03,p.y)*(1.-smoothstep(.10,.46,D))*.85);float a=smoothstep(0.,.55,D)*pas*5.2;a=min(a,.8);S+=(1.-A)*e*a*(1.15+1.1*coeur);A+=(1.-A)*a*.92;}
    // Un halo rond et doux, tenu par l'axe du feu.
    vec3 r=c-d*b;float l=exp(-dot(r*vec3(1.,.72,1.),r)*7.5);S+=vec3(1.,.30,.055)*l*.13*uHalo;S=S/(1.+.10*max(S.r,max(S.g,S.b)));if(max(S.r,A)<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(S,1.)).rgb,A*.9);}`})
 const g=group(parent,x,y,z);g.scale.setScalar(s);const f=new T.Mesh(F.pan,m);f.frustumCulled=false;f.renderOrder=4;f.userData.scenery=true;g.add(f)
 if(!F.grains){const n=22,P=new Float32Array(n*3),G=new Float32Array(n*4),r=dice(83);for(let i=0;i<n;i++)G.set([r(6.28),r(),r(),r(.6,1.4)],i*4);F.grains=new T.BufferGeometry();F.grains.setAttribute('position',new T.BufferAttribute(P,3));F.grains.setAttribute('grain',new T.BufferAttribute(G,4));F.grains.boundingSphere=new T.Sphere(V(0,1,0),1.6)
  F.poussier=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,uniforms:{uTemps:airs.uTime},vertexShader:`attribute vec4 grain;uniform float uTemps;varying float a;varying float u;void main(){float vie=1.5+grain.y*1.9,s=length(modelMatrix[1].xyz);u=fract(uTemps/vie+grain.z);float A=grain.x+u*(3.+4.*grain.y),r=.09+.20*u+.05*sin(u*17.+grain.x*5.);vec4 v=modelViewMatrix*vec4(r*cos(A),.12+u*(1.0+.7*grain.y),r*sin(A),1.);
   a=smoothstep(0.,.08,u)*pow(1.-u,1.4)*step(.25,fract(grain.z*7.+floor(uTemps/vie+grain.z)*.37));gl_Position=projectionMatrix*v;gl_PointSize=grain.w*s*projectionMatrix[1][1]*8.0/max(.6,-v.z);}`,
   fragmentShader:'varying float a;varying float u;void main(){float d=length(gl_PointCoord-.5)*2.,k=smoothstep(1.,.1,d);if(k*a<.01)discard;gl_FragColor=vec4(mix(vec3(1.,.78,.38),vec3(1.,.30,.05),u)*k*a*1.6,1.);}'})}
 const e=new T.Points(F.grains,F.poussier);e.renderOrder=5;g.add(e);return g
}
function flame(r,x,y,z,s=1){
 works.push(()=>{
  if(!R.software){const g=flammes9(town,r.x+x,y-.04,r.z+z,s*.78,x*.31);if(!r.foyer&&s<.9)r.foyerNu=g;return}
  const g=group(town,r.x+x,y,r.z+z);g.scale.setScalar(s);for(const [R0,h,c,X] of [[.2,.62,0xff7a1f,0],[.13,.46,0xffb43a,.05],[.08,.3,0xfff0b0,-.03]]){const m=group(g,X,0,0),M=new Mason();M.lathe(0,0,0,[[R0*.6,0],[R0,h*.22],[R0*.62,h*.6],[0,h]],c,0,8,{glow:-1.5});M.build(m,{cast:false})}(r.flames??=[]).push(g)})
 fires.push([{x:r.x+x,y:y+.2,z:r.z+z}])
}
function cheminee(r,X){
 const Z=r.d/2,zf=-.92,H=r.h+.12;r.foyer={x:X,y:.13,z:Z-.50,nz:-1}
 works.push(()=>{
  const g=group(town),F=new Parement(),M=new Mason();g.userData.face=[0,1];r.walls.push(g);r.atre=g
  F.at(r.x+X,0,r.z+Z,0,()=>{
   F.face([[-1.32,.10,-1.42],[1.32,.10,-1.42],[1.32,.10,zf],[-1.32,.10,zf]],[0,1,0],22,{k:[.92,.92,1,1]});F.face([[-1.32,0,-1.45],[1.32,0,-1.45],[1.32,.10,-1.42],[-1.32,.10,-1.42]],[0,0,-1],22,{k:[.6,.6,.95,.95]});for(const s of [-1,1])F.face([[s*1.35,0,-1.45],[s*1.35,0,0],[s*1.32,.10,0],[s*1.32,.10,-1.42]],[s,0,0],22,{k:[.6,.6,.95,.95]});for(const s of [-1,1])F.face([[s*1.05,.10,zf],[s*1.32,.10,zf],[s*1.32,.10,0],[s*1.05,.10,0]],[0,1,0],22,{k:.8})
   F.face([[-.52,.10,-.19],[.52,.10,-.19],[.52,1.30,-.19],[-.52,1.30,-.19]],[0,0,-1],21,{z:[.30,.30,1,1]})
   for(const s of [-1,1]){F.face([[s*.68,.10,zf],[s*.52,.10,-.19],[s*.52,1.30,-.19],[s*.68,1.30,zf]],[-s,0,0],20,{z:[.10,.35,1,.80]})}
   F.face([[-.68,.102,zf],[.68,.102,zf],[.52,.102,-.19],[-.52,.102,-.19]],[0,1,0],20,{z:[.25,.25,.6,.6]});F.face([[-.68,1.24,zf],[.68,1.24,zf],[.52,1.30,-.19],[-.52,1.30,-.19]],[0,-1,0],20,{z:1,k:.4})
   for(const s of [-1,1]){F.pave(s*.865,.69,(zf)/2,.37,1.18,-zf,20,'flr',{z:[.12,.12,.30,.30]});F.pave(s*.865,.20,zf/2-.03,.45,.20,-zf+.06,26,'flrt');F.pave(s*.865,1.00,zf-.05,.41,.10,.10,26,'flrtu');F.pave(s*.865,1.095,zf-.09,.39,.09,.18,26,'flrtu');F.pave(s*.865,1.19,zf-.13,.41,.10,.26,26,'flrtu')}
   F.face([[-.68,1.24,zf],[.68,1.24,zf],[.68,1.30,zf],[-.68,1.30,zf]],[0,0,-1],20,{z:.9})
   const y0=1.66,w0=.93,w1=.60,z0=-.80,z1=-.40,n=5;for(let j=0;j<n;j++){const a=j/n,b=(j+1)/n,W=u=>mix(w0,w1,u),D=u=>mix(z0,z1,u),Y=u=>mix(y0,H,u),q=u=>.62*max(0,1-u*2.6);for(let i=0;i<4;i++){const e=(v,u)=>[mix(-W(u),W(u),v),Y(u),D(u)],k=(v,u)=>q(u)*(1-(2*v-1)**2);F.face([e(i/4,a),e((i+1)/4,a),e((i+1)/4,b),e(i/4,b)],[0,.2,-1],20,{z:[k(i/4,a),k((i+1)/4,a),k((i+1)/4,b),k(i/4,b)]})}
    for(const s of [-1,1])F.face([[s*W(a),Y(a),D(a)],[s*W(a),Y(a),0],[s*W(b),Y(b),0],[s*W(b),Y(b),D(b)]],[s,.2,0],20,{z:q(a)*.3+.02,k:.92})}
   F.pave(0,1.605,-.44,2.02,.11,.90,26,'flrt');F.pave(0,H-.10,-.24,1.36,.12,.50,26,'flrtu')
   F.at(0,.105,-.50,0,()=>{M.at(r.x+X,.105,r.z+Z-.50,0,()=>lit9(F,M,.92))})
  })
  M.at(r.x+X,0,r.z+Z,0,()=>{
   const o=0x5a3626
   M.box(0,1.352,zf-.10,2.44,.23,.46,o,3);M.box(0,1.225,zf-.02,1.50,.05,.32,mixColor(o,0,.25),3);M.box(0,1.505,zf+.10,2.62,.09,1.12,mixColor(o,0xb07a45,.25),3);M.box(0,1.445,zf-.13,2.52,.05,.50,mixColor(o,0,.2),3);for(let i=-3;i<=3;i++){M.ball(i*.36,1.36,zf-.335,.034,.034,.020,brass,0,9);if(i%2)M.at(i*.36,1.36,zf-.332,0,()=>{for(let k=0;k<4;k++)M.box(0,0,0,.10,.016,.008,brass,0,{rz:k*PI/4})})}
   for(const s of [-1,1])M.at(s*.40,.10,-.98,0,()=>{for(const q of [-1,1])M.strand([[q*.10,0,0],[q*.085,.07,0],[q*.03,.12,0],[0,.13,0]],()=>.014,iron,0,6);M.strand([[0,.12,0],[0,.30,-.01],[0,.44,0]],v=>.018-.004*v,iron,0,7);M.ball(0,.25,-.005,.027,.020,.027,iron,0,8);M.lathe(0,.435,0,[[.012,0],[.034,.012],[.038,.045],[.026,.082],[0,.095]],brass,0,12);M.strand([[0,.13,0],[0,.15,.12],[0,.14,.55],[0,.02,.62]],()=>.015,iron,0,6);M.strand([[0,.36,-.01],[s*.06,.40,-.03],[s*.075,.345,-.035],[s*.035,.325,-.03]],()=>.009,iron,0,5)})
   for(const [x,k] of [[-1.075,0],[-1.09,1]]){const z=k?-.40:-.62;M.cyl(x,1.02,z,.008,.008,.05,iron,0,5,{rz:PI/2});M.cyl(x-.01,.66,z,.0085,.0085,.68,iron,0,6);M.ball(x-.01,1.01,z,.017,.022,.017,brass,0,8);if(k){M.box(x-.01,.30,z,.012,.15,.115,iron,0)}else M.strand([[x-.01,.33,z],[x-.01,.27,z+.005],[x-.01,.26,z+.05]],()=>.009,iron,0,5)}
  })
  F.build(g,{cast:false});M.build(g)
  if(!R.software){
   const c=group(g,r.x+X+1.02,.10,r.z+Z-1.14),L=new T.LatheGeometry([[0,.012],[.10,.012],[.165,.05],[.195,.13],[.182,.215],[.158,.25],[.168,.268],[.160,.274],[.150,.252],[.17,.20],[.178,.13],[.145,.06],[0,.04]].map(([x,y])=>new T.Vector2(x,y)),26),m=new T.Mesh(L,material(bronze));m.castShadow=m.receiveShadow=true;c.add(m)
   const M2=new Mason();for(const s of [-1,1]){M2.lathe(s*.172,.205,0,[[.018,-.006],[.026,0],[.018,.006]],iron,0,8,{rz:PI/2})}M2.strand([...Array(9)].map((_,i)=>{const v=PI*i/8;return [.176*cos(v),.21+.075*sin(v)*.6+.02,.16*sin(v)]}),()=>.0075,iron,0,6);M2.build(c,{cast:false})
   flammes9(g,r.x+X,.135,r.z+Z-.53,1.02,r.x*.01+X*.13)
  }else{const s=flammesSimples(g,r.x+X,.2,r.z+Z-.5);(r.flames??=[]).push(s)}
 })
}
function flammesSimples(parent,x,y,z){const g=group(parent,x,y,z);for(const [R0,h,c,X] of [[.2,.62,0xff7a1f,0],[.13,.46,0xffb43a,.05],[.08,.3,0xfff0b0,-.03]]){const m=group(g,X,0,0),M=new Mason();M.lathe(0,0,0,[[R0*.6,0],[R0,h*.22],[R0*.62,h*.6],[0,h]],c,0,8,{glow:-1.5});M.build(m,{cast:false})}return g}
let craque9=0
listeners.push(name=>{if(name!=='tick'&&name!=='draw'||!roomNow?.foyer||!roam.active||t<craque9)return;craque9=t+.12+rand()*rand()*1.5;const k=rand();foley(1700+k*3200,500+k*900,.012+.022*rand(),.012+.022*rand());if(k<.22)foley(210+rand()*80,120,.35,.018)})
//@@ mer.js
'use strict'
const mer9={pret:false,formes:new Map(),geos:new Map(),mat:null,u:null}
const especes9={
 sardine:{nom:'sardine',L:.70,c:[0x2f5f96,0xc4d3de,0xf2f4f2],cn:0x9fb4b8,ec:34,quille:.35,
  dos:[[0,.012],[.05,.038],[.12,.066],[.22,.092],[.36,.108],[.5,.103],[.7,.076],[.85,.049],[.95,.037],[1,.039]],
  ventre:[[0,-.016],[.05,-.048],[.12,-.080],[.22,-.110],[.36,-.130],[.5,-.122],[.7,-.084],[.85,-.047],[.95,-.035],[1,-.039]],
  large:[[0,.012],[.05,.034],[.15,.056],[.3,.066],[.5,.060],[.75,.036],[1,.014]],
  oeil:[.092,.014,.036],iris:0xe6d28a,bouche:[0,.006,.066,-.026],ouie:[.222,-.012,.10],
  imp:[{k:'D',sur:'dos',de:.42,a:.56,n:12,ep:0,bord:[[.455,.215],[.50,.182],[.545,.148],[.60,.128]]},{k:'A',sur:'ventre',de:.76,a:.93,n:12,ep:0,bord:[[.785,-.106],[.85,-.078],[.96,-.062]]},{k:'C',n:20,bord:[[1.27,.190],[1.17,.095],[1.085,.0],[1.17,-.095],[1.27,-.190]]}],
  paires:[{k:'P',at:[.245,-.082],n:11,base:[-.018,.018],bord:[[.165,.020],[.13,-.010],[.085,-.030]],ecart:.62,chute:.42,roule:.5},{k:'V',at:[.54,-.108],n:7,base:[-.012,.012],bord:[[.075,.016],[.06,-.010],[.035,-.018]],ecart:.45,chute:.75,roule:.4}]},
 maquereau:{nom:'maquereau',L:.74,c:[0x1f7d86,0xd9e6e6,0xf6f7f3],cn:0x5f8f90,ec:0,
  dos:[[0,.006],[.05,.036],[.12,.060],[.25,.092],[.4,.105],[.55,.098],[.7,.070],[.85,.034],[.95,.015],[1,.015]],
  ventre:[[0,-.010],[.05,-.042],[.12,-.070],[.25,-.102],[.4,-.114],[.55,-.104],[.7,-.073],[.85,-.034],[.95,-.015],[1,-.015]],
  large:[[0,.010],[.05,.034],[.15,.062],[.32,.082],[.5,.076],[.72,.044],[.9,.015],[1,.012]],
  oeil:[.095,.016,.032],iris:0xe9e2b8,bouche:[0,-.002,.088,-.028],ouie:[.245,-.008,.10],
  imp:[{k:'D1',sur:'dos',de:.31,a:.47,n:11,ep:11,bord:[[.325,.232],[.365,.212],[.42,.150],[.475,.108]]},{k:'D2',sur:'dos',de:.60,a:.70,n:10,ep:0,bord:[[.635,.165],[.665,.124],[.725,.092]]},{k:'A',sur:'ventre',de:.62,a:.72,n:10,ep:0,bord:[[.655,-.166],[.685,-.124],[.745,-.090]]},
   ...[.745,.795,.845,.89,.93].flatMap((x,i)=>[{k:'d'+i,sur:'dos',de:x,a:x+.020,n:3,ep:0,bord:[[x+.030,.086-.012*i],[x+.040,.066-.010*i]]},{k:'a'+i,sur:'ventre',de:x,a:x+.020,n:3,ep:0,bord:[[x+.030,-.086+.012*i],[x+.040,-.066+.010*i]]}]),
   {k:'C',n:22,bord:[[1.20,.195],[1.105,.090],[1.045,.0],[1.105,-.090],[1.20,-.195]]}],
  paires:[{k:'P',at:[.262,.006],n:11,base:[-.016,.016],bord:[[.125,.016],[.105,-.010],[.065,-.026]],ecart:.75,chute:.15,roule:.35},{k:'V',at:[.315,-.098],n:7,base:[-.012,.012],bord:[[.085,.014],[.065,-.008],[.04,-.018]],ecart:.45,chute:.7,roule:.4}]},
 rouget:{nom:'rouget',L:.74,c:[0xd2382a,0xef7a55,0xfbe6d6],cn:0xe0533c,ec:46,tete:1,
  dos:[[0,-.016],[.03,.016],[.08,.060],[.15,.106],[.24,.128],[.4,.116],[.6,.084],[.8,.050],[.95,.033],[1,.034]],
  ventre:[[0,-.048],[.04,-.066],[.12,-.088],[.25,-.104],[.4,-.100],[.6,-.074],[.8,-.044],[.95,-.031],[1,-.034]],
  large:[[0,.040],[.05,.064],[.14,.100],[.24,.110],[.38,.090],[.6,.056],[.8,.030],[1,.015]],
  oeil:[.150,.072,.038],iris:0xf6d27a,bouche:[0,-.032,.078,-.058],ouie:[.285,.004,.12],
  imp:[{k:'D1',sur:'dos',de:.285,a:.43,n:9,ep:9,bord:[[.300,.276],[.345,.270],[.395,.206],[.445,.136]]},{k:'D2',sur:'dos',de:.46,a:.92,n:18,ep:0,bord:[[.485,.196],[.60,.176],[.78,.130],[.95,.094]]},{k:'A',sur:'ventre',de:.48,a:.92,n:17,ep:0,bord:[[.510,-.162],[.62,-.144],[.78,-.108],[.95,-.082]]},{k:'C',n:18,bord:[[1.225,.140],[1.215,.060],[1.195,.0],[1.215,-.060],[1.225,-.140]]}],
  paires:[{k:'P',at:[.292,-.048],n:12,base:[-.040,.040],bord:[[.355,.120],[.390,.050],[.375,-.040],[.310,-.120],[.215,-.165]],ecart:1.02,chute:.10,roule:-.55},{k:'V',at:[.30,-.090],n:7,base:[-.020,.020],bord:[[.175,.030],[.160,-.010],[.095,-.045]],ecart:.7,chute:.62,roule:.3}],doigts:3},
 dorade:{nom:'dorade',L:.72,c:[0x6d7a86,0xcfd4d2,0xf7f4ec],cn:0x9a9588,ec:30,
  dos:[[0,-.030],[.03,.022],[.08,.086],[.15,.150],[.25,.202],[.38,.224],[.55,.198],[.72,.134],[.86,.070],[.95,.047],[1,.049]],
  ventre:[[0,-.056],[.04,-.086],[.12,-.128],[.25,-.166],[.4,-.180],[.55,-.162],[.72,-.112],[.86,-.062],[.95,-.044],[1,-.049]],
  large:[[0,.022],[.05,.050],[.15,.080],[.3,.098],[.5,.088],[.75,.046],[.95,.018],[1,.016]],
  oeil:[.148,.058,.040],iris:0xf2c14a,bouche:[0,-.044,.074,-.074],ouie:[.300,.010,.15],
  imp:[{k:'D',sur:'dos',de:.27,a:.85,n:24,ep:11,bord:[[.265,.256],[.32,.312],[.46,.312],[.62,.268],[.76,.212],[.895,.140]]},{k:'A',sur:'ventre',de:.62,a:.85,n:14,ep:3,bord:[[.615,-.198],[.66,-.216],[.76,-.178],[.895,-.122]]},{k:'C',n:22,bord:[[1.285,.230],[1.180,.115],[1.105,.0],[1.180,-.115],[1.285,-.230]]}],
  paires:[{k:'P',at:[.318,-.062],n:13,base:[-.022,.022],bord:[[.300,.046],[.235,.004],[.150,-.030],[.085,-.040]],ecart:.55,chute:.20,roule:.35},{k:'V',at:[.355,-.168],n:7,base:[-.018,.018],bord:[[.155,.018],[.125,-.016],[.07,-.030]],ecart:.4,chute:.6,roule:.3}]},
 bar:{nom:'bar',L:.88,c:[0x3f5468,0xb9c6cd,0xf6f6f1],cn:0x73838c,ec:42,
  dos:[[0,-.004],[.05,.036],[.12,.070],[.22,.106],[.35,.128],[.5,.120],[.68,.089],[.85,.053],[.95,.044],[1,.046]],
  ventre:[[0,-.026],[.05,-.062],[.12,-.092],[.25,-.120],[.4,-.132],[.55,-.120],[.7,-.090],[.85,-.052],[.95,-.042],[1,-.046]],
  large:[[0,.018],[.05,.044],[.15,.070],[.3,.086],[.5,.078],[.75,.044],[.95,.018],[1,.016]],
  oeil:[.120,.032,.030],iris:0xe8d9a0,bouche:[0,-.012,.112,-.056],ouie:[.285,.0,.13],
  imp:[{k:'D1',sur:'dos',de:.335,a:.53,n:9,ep:9,bord:[[.335,.196],[.385,.250],[.445,.232],[.505,.176],[.545,.138]]},{k:'D2',sur:'dos',de:.565,a:.76,n:13,ep:1,bord:[[.585,.205],[.63,.202],[.70,.158],[.795,.116]]},{k:'A',sur:'ventre',de:.64,a:.77,n:12,ep:3,bord:[[.655,-.180],[.695,-.176],[.745,-.138],[.805,-.108]]},{k:'C',n:20,bord:[[1.225,.172],[1.155,.085],[1.100,.0],[1.155,-.085],[1.225,-.172]]}],
  paires:[{k:'P',at:[.300,-.040],n:12,base:[-.020,.020],bord:[[.155,.034],[.150,.0],[.115,-.030],[.070,-.040]],ecart:.72,chute:.12,roule:.3},{k:'V',at:[.335,-.122],n:7,base:[-.016,.016],bord:[[.135,.020],[.115,-.012],[.065,-.026]],ecart:.45,chute:.62,roule:.3}]},
 lune:{nom:'lune',L:.86,c:[0x5a6c98,0xb9c6e0,0xeef2fa],cn:0x7484b4,ec:0,mola:true,
  dos:[[0,.004],[.03,.060],[.08,.128],[.18,.216],[.32,.284],[.48,.306],[.64,.292],[.80,.250],[.92,.206],[1,.180]],
  ventre:[[0,-.034],[.03,-.082],[.08,-.142],[.18,-.226],[.32,-.294],[.48,-.314],[.64,-.298],[.80,-.254],[.92,-.210],[1,-.184]],
  large:[[0,.030],[.05,.062],[.15,.104],[.32,.138],[.5,.130],[.72,.082],[.9,.040],[1,.028]],
  oeil:[.150,.062,.040],iris:0xdfe9ff,bouche:[0,-.016,.030,-.026],ouie:[.345,-.010,.06],
  imp:[{k:'D',sur:'dos',de:.70,a:.955,n:14,ep:0,bord:[[.905,.640],[.985,.665],[1.030,.560],[1.045,.400]]},{k:'A',sur:'ventre',de:.70,a:.955,n:14,ep:0,bord:[[.905,-.640],[.985,-.665],[1.030,-.560],[1.045,-.400]]},{k:'C',n:16,bord:[[1.050,.190],[1.120,.120],[1.135,.0],[1.120,-.120],[1.050,-.190]]}],
  paires:[{k:'P',at:[.375,-.012],n:11,base:[-.030,.030],bord:[[.085,.055],[.118,.030],[.122,-.010],[.088,-.050]],ecart:.85,chute:-.10,roule:.1}]},
 espadon:{nom:'espadon',L:1.42,c:[0x173a9c,0x7f9fe0,0xeaf2ff],cn:0x1f46b4,ec:0,mailles:true,
  dos:[[0,.004],[.04,.040],[.10,.078],[.2,.112],[.32,.124],[.48,.110],[.66,.077],[.83,.040],[.94,.021],[1,.021]],
  ventre:[[0,-.022],[.04,-.046],[.10,-.074],[.2,-.102],[.32,-.114],[.48,-.102],[.66,-.071],[.83,-.036],[.94,-.020],[1,-.021]],
  large:[[0,.022],[.05,.046],[.15,.082],[.3,.098],[.5,.086],[.72,.050],[.9,.022],[1,.026]],
  oeil:[.082,.014,.034],iris:0x8fe0ff,bouche:[0,-.012,.082,-.034],ouie:[.235,-.004,.11],
  imp:[{k:'D',sur:'dos',de:.18,a:.36,n:16,ep:0,bord:[[.330,.390],[.352,.330],[.362,.235],[.440,.160]]},{k:'D2',sur:'dos',de:.88,a:.93,n:4,ep:0,bord:[[.935,.066],[.965,.042]]},{k:'A',sur:'ventre',de:.62,a:.73,n:10,ep:0,bord:[[.765,-.205],[.768,-.160],[.800,-.100]]},{k:'C',n:22,bord:[[1.235,.350],[1.135,.190],[1.065,.0],[1.135,-.190],[1.235,-.350]]}],
  paires:[{k:'P',at:[.258,-.070],n:11,base:[-.024,.024],bord:[[.265,-.030],[.215,-.050],[.130,-.052],[.070,-.045]],ecart:.70,chute:.42,roule:.2}]}}
const courbe9=pts=>{
 const n=pts.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((pts[i+1][1]-pts[i][1])/(pts[i+1][0]-pts[i][0]));m.push(d[0]);for(let i=1;i<n-1;i++)m.push(d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]));m.push(d[n-2])
 return x=>{if(x<=pts[0][0])return pts[0][1];if(x>=pts[n-1][0])return pts[n-1][1];let i=0;while(x>pts[i+1][0])i++;const h=pts[i+1][0]-pts[i][0],q=(x-pts[i][0])/h,a=q*q*(3-2*q);return pts[i][1]*(1-a)+pts[i+1][1]*a+h*(q*(1-q)*(1-q)*m[i]-q*q*(1-q)*m[i+1])}
}
const fil9=(pts,u)=>{
 const n=pts.length-1,q=clamp(u)*n,i=min(n-1,floor(q)),f=q-i,p=k=>pts[clamp(k,0,n)],[a,b,c,d]=[p(i-1),p(i),p(i+1),p(i+2)];return a.map((_,k)=>.5*(2*b[k]+(c[k]-a[k])*f+(2*a[k]-5*b[k]+4*c[k]-d[k])*f*f+(3*b[k]-a[k]-3*c[k]+d[k])*f*f*f))
}
function trace9(id){
 const e=especes9[id];if(e.f)return e.f
 const D=courbe9(e.dos),B=courbe9(e.ventre),W=courbe9(e.large),r=e.mola?.05:.035,rond=x=>x>=r?1:sqrt(max(0,1-(1-max(0,x)/r)**2)),mil=x=>mix(B(x),D(x),.54)
 const f={haut:x=>mix(mil(x),D(x),rond(x)),bas:x=>mix(mil(x),B(x),rond(x)),large:x=>W(x)*rond(x),mil}
 f.imp=e.imp.map(o=>{const n=o.n,L=[];for(let i=0;i<=n;i++){const u=i/n,x=o.k==='C'?1:mix(o.de,o.a,u),b=o.k==='C'?[.985,mix(f.haut(1),f.bas(1),u)*.96]:[x,(o.sur==='dos'?f.haut(x)-.012:f.bas(x)+.012)],p=fil9(o.bord,u);L.push([...b,...p])}return {k:o.k,sur:o.sur||'queue',n,ep:o.ep||0,rayons:L}})
 f.paires=e.paires.map(o=>{const L=[];for(let i=0;i<=o.n;i++){const u=i/o.n,p=fil9(o.bord,u);L.push([0,mix(o.base[1],o.base[0],u),...p])}return {...o,rayons:L}})
 const X=[],Y=[];for(let i=0;i<=40;i++){X.push(i/40);Y.push(f.haut(i/40),f.bas(i/40))}for(const o of f.imp)for(const q of o.rayons){X.push(q[2]);Y.push(q[3])}
 const g=.012;f.cadre=[min(...X)-g,min(...Y)-g,max(...X)+g,max(...Y)+g];f.pieces=f.paires.map(o=>{const x=o.rayons.map(q=>q[2]),y=o.rayons.flatMap(q=>[q[1],q[3]]);return [-g,min(...y)-g,max(...x)+g,max(...y)+g]});return e.f=f
}
const planche9=[2048,1024],finesse9={sardine:500,maquereau:530,rouget:520,dorade:500,bar:520,lune:385,espadon:660}
function range9(){
 if(mer9.plan)return mer9.plan
 const L=[];for(const id of Object.keys(especes9)){const f=trace9(id),s=finesse9[id];[f.cadre,...f.pieces].forEach((c,i)=>L.push({id,i,s,c,w:Math.ceil((c[2]-c[0])*s)+4,h:Math.ceil((c[3]-c[1])*s)+4}))}
 const E=[];let y=0;for(const o of [...L].sort((a,b)=>b.h-a.h)){let q=E.find(q=>q.h>=o.h&&q.x+o.w<=planche9[0]);if(!q)for(const r of E)for(const c of r.trous){if(c.w>=o.w&&c.h>=o.h){q=c;break}}
  if(!q){q={x:0,y,h:o.h,trous:[]};E.push(q);y+=o.h}o.x=q.x;o.y=q.y;if(q.trous){if(q.h-o.h>24)q.trous.push({x:q.x,y:q.y+o.h,w:o.w,h:q.h-o.h});q.x+=o.w}else{q.x+=o.w;q.w-=o.w}}
 return mer9.plan={L,haut:y,ou:(id,i)=>L.find(o=>o.id===id&&o.i===i)}
}
const uv9=(o,x,y)=>[(o.x+2+(x-o.c[0])*o.s)/planche9[0],1-(o.y+2+(o.c[3]-y)*o.s)/planche9[1]]
const lin9=new Map(),rvb9=h=>{if(Array.isArray(h))return h;let c=lin9.get(h);if(!c){const q=new T.Color(h);lin9.set(h,c=[q.r,q.g,q.b])}return c},mel9=(a,b,u)=>{a=rvb9(a);b=rvb9(b);return [mix(a[0],b[0],u),mix(a[1],b[1],u),mix(a[2],b[2],u)]}
class Amas9{
 constructor(){for(const k of 'PNKTQG')this[k]=[];this.I=[];this.n=0}
 s(p,k,t=[0,0],q=[-1,0,3,0],g=[0,0,0,-1]){this.P.push(p[0],p[1],p[2]);k=rvb9(k);this.K.push(k[0],k[1],k[2]);this.T.push(t[0],t[1]);this.Q.push(q[0],q[1],q[2],q[3]);this.G.push(g[0],g[1],g[2],g[3]);this.N.push(0,0,0);return this.n++}
 tri(a,b,c){this.I.push(a,b,c)}
 grille(o,l,c,envers=false){for(let i=0;i<l-1;i++)for(let j=0;j<c-1;j++){const a=o+i*c+j,d=a+c;if(envers){this.tri(a,a+1,d);this.tri(a+1,d+1,d)}else{this.tri(a,d,a+1);this.tri(a+1,d,d+1)}}}
 lisse(v0,i0,soude=true){
  const {P,N,I}=this,S=new Map(),cle=i=>soude?Math.round(P[i*3]*2e4)+','+Math.round(P[i*3+1]*2e4)+','+Math.round(P[i*3+2]*2e4):i
  for(let k=i0;k<I.length;k+=3){const [a,b,c]=[I[k],I[k+1],I[k+2]],ux=P[b*3]-P[a*3],uy=P[b*3+1]-P[a*3+1],uz=P[b*3+2]-P[a*3+2],vx=P[c*3]-P[a*3],vy=P[c*3+1]-P[a*3+1],vz=P[c*3+2]-P[a*3+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(const i of [a,b,c]){const q=cle(i);let s=S.get(q);if(!s)S.set(q,s=[0,0,0]);s[0]+=x;s[1]+=y;s[2]+=z}}
  for(let i=v0;i<this.n;i++){const s=S.get(cle(i));if(!s)continue;const L=hypot(...s)||1;N[i*3]=s[0]/L;N[i*3+1]=s[1]/L;N[i*3+2]=s[2]/L}return this
 }
 boyau(pts,rad,teinte,{n=8,plat=1,peau=(u,a)=>[-1,0,3,0],geste=u=>[0,0,0,-1],haut=[0,1,0],bout=true}={}){
  const v0=this.n,i0=this.I.length,K=pts.length;let S=haut
  for(let i=0;i<K;i++){const p=pts[i],a=pts[max(0,i-1)],b=pts[min(K-1,i+1)],L=hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])||1,t=[(b[0]-a[0])/L,(b[1]-a[1])/L,(b[2]-a[2])/L],d=S[0]*t[0]+S[1]*t[1]+S[2]*t[2];S=[S[0]-d*t[0],S[1]-d*t[1],S[2]-d*t[2]];const q=hypot(...S)||1;S=S.map(x=>x/q);const B=[t[1]*S[2]-t[2]*S[1],t[2]*S[0]-t[0]*S[2],t[0]*S[1]-t[1]*S[0]],u=i/(K-1),r=typeof rad==='function'?rad(u):rad[i]
   for(let j=0;j<=n;j++){const h=j/n*tau,c=cos(h)*r*(typeof plat==='function'?plat(u):plat),s=sin(h)*r;this.s([p[0]+S[0]*c+B[0]*s,p[1]+S[1]*c+B[1]*s,p[2]+S[2]*c+B[2]*s],typeof teinte==='function'?teinte(u,h):teinte,[0,0],peau(u,h),geste(u))}}
  this.grille(v0,K,n+1,true);if(bout)for(const [i,s] of [[0,-1],[K-1,1]]){const c=this.s(pts[i],typeof teinte==='function'?teinte(i?1:0,0):teinte,[0,0],peau(i?1:0,0),geste(i?1:0));for(let j=0;j<n;j++){const a=v0+i*(n+1)+j;s>0?this.tri(c,a,a+1):this.tri(c,a+1,a)}}
  return this.lisse(v0,i0)
 }
 boule(x,y,z,rx,ry,rz,k,{n=10,l=7,peau=()=>[-1,0,3,0],geste=[0,0,0,-1],tour=null}={}){
  const v0=this.n,i0=this.I.length;for(let i=0;i<=l;i++)for(let j=0;j<=n;j++){const a=PI*i/l,b=tau*j/n;let p=[rx*sin(a)*sin(b),ry*cos(a),rz*sin(a)*cos(b)];if(tour)p=tour(p);this.s([x+p[0],y+p[1],z+p[2]],typeof k==='function'?k(i/l,j/n):k,[0,0],peau(i/l,j/n),geste)}this.grille(v0,l+1,n+1);return this.lisse(v0,i0)
 }
}
function forge9(id,fin=1){
 const e=especes9[id],f=trace9(id),A=new Amas9(),P=range9(),main=P.ou(id,0),Lx=max(f.cadre[2],1),x0=e.mailles?-.50:0,U=e.L/(Lx-x0),zc=(Lx+x0)/2,Y0=.06,place=(l,y,x)=>[l*U,y*U+Y0,(x-zc)*U],q=x=>clamp((x-x0)/(Lx-x0)),uv=(x,y)=>uv9(main,x,y)
 const [xo,yo,ho]=e.ouie,[bx,by,cx,cy]=e.bouche,c=e.c,gueule=fin>0&&!e.mola
 const section=(x,a)=>{const S=sin(a),C=cos(a),m=f.mil(x),h=C>=0?m+(f.haut(x)-m)*C:m+(m-f.bas(x))*C,quille=C<0?1-(e.quille||.12)*C*C:1;return [f.large(x)*Math.sign(S)*abs(S)**.86*quille,h]}
 const flanc=(x,y)=>{const m=f.mil(x),C=y>=m?(y-m)/max(1e-4,f.haut(x)-m):(y-m)/max(1e-4,m-f.bas(x)),k=clamp(C,-1,1);return f.large(x)*sqrt(1-k*k)**.86*(k<0?1-(e.quille||.12)*k*k:1)}
 const bord=y=>xo-.55*(y-yo)**2/ho,leve=(x,y)=>{const v=clamp(1-((y-yo)/ho)**2),s=x-bord(y);return s<=0?.0125*v*ease(1+s/.12):-.0035*v*ease(1-s/.03)},levre=x=>x<cx?mix(by,cy,clamp((x-bx)/(cx-bx))):0
 const teint=(x,y)=>{const u=clamp((y-f.bas(x))/max(1e-4,f.haut(x)-f.bas(x)));return u>.62?mel9(c[1],c[0],ease((u-.62)/.26)):mel9(c[2],c[1],ease((u-.12)/.34))}
 const lignes=[];if(fin>0){for(const x of [0,.006,.018,.036,.060,.088,.120])if(x<xo-.05)lignes.push(x);const a=lignes[lignes.length-1];for(let i=1;i<=3;i++)lignes.push(mix(a,xo-.012,i/3));lignes.push(xo-.0015,xo+.0015,xo+.022);const n=e.mola?9:12;for(let i=1;i<=n;i++)lignes.push(mix(xo+.022,1,(i/n)**.94));if(!e.mola)lignes.push(1.022,1.04)}else for(const x of [0,.03,.09,.17,.28,.42,.58,.76,.9,1])lignes.push(x)
 const cols=fin>0?e.mailles?12:e.tete?16:18:8,v0=A.n,i0=A.I.length,vus=[]
 for(const x9 of lignes){const fen=fin>0?Math.exp(-(((x9-xo)/.07)**2)):0;for(let j=0;j<=cols;j++){
  const a=j/cols*tau,[,y1]=section(x9,a),x=clamp(x9+fen*(bord(y1)-xo)*clamp(1-((y1-yo)/ho)**2*.5),0,1.05);let [l,y]=section(x,a);if(x>1){const u=(x-1)/.04;l*=1-.9*u*u;y=f.mil(1)+(y-f.mil(1))*(1-.75*u*u)}const s=leve(x,y)*fen*(fin>0?1:0);l+=Math.sign(l)*s
  if(gueule&&x<cx+.03){const b=x<cx?levre(x):mix(cy,f.bas(cx+.03),ease((x-cx)/.03));if(y<b){y=b;l=Math.sign(l)*min(abs(l),flanc(x,b)*.96)}}
  const v=(abs(sin(a))**.5)*(cos(a)>=0?1:-1),arc=atan2(cos(a)*(f.haut(x)-f.bas(x))*.5,abs(sin(a))*f.large(x))*mix(f.large(x),(f.haut(x)-f.bas(x))*.5,.65);A.s(place(l,y,x),teint(x,y),uv(x,mix(f.mil(x),y,.985)),[e.ec?(x-bord(y))*e.ec:-1,arc*(e.ec||1),0,0],[0,0,0,q(x)])}}
 A.grille(v0,lignes.length,cols+1);A.lisse(v0,i0)
 {const o=v0+(lignes.length-1)*(cols+1),b=A.s(place(0,(f.haut(1)+f.bas(1))/2,e.mola||fin<1?1.004:1.042),teint(1,0),uv(1.01,0),[-1,0,0,0],[0,0,0,q(1)]);for(let j=0;j<cols;j++)A.tri(b,o+j+1,o+j);A.N.splice(b*3,3,0,0,1)}
 if(gueule){
  const v1=A.n,i1=A.I.length,n=7,m=8;for(let i=0;i<=n;i++){const u=i/n,x=mix(-.004,cx+.045,u),xx=max(0,x),hautj=x<cx?levre(xx)-.0015:mix(cy,cy-.018,(x-cx)/.045),basj=min(f.bas(max(.004,xx)),hautj-.004),ferme=min(1,sqrt(u/.10));for(let j=0;j<=m;j++){const a=j/m*tau,C=cos(a),S=sin(a),y=C>=0?hautj:mix(hautj,basj,-C*ferme),l=flanc(max(.012,xx),mix(hautj,basj,.35))*Math.sign(S)*abs(S)**.8*(C<0?1-.25*C*C:1)*ferme*.985,poids=max(0,cx+.02-x);A.s(place(l,y,x),C>.05?0x8a3038:teint(xx,y),uv(max(0,xx),y),C>.05?[-1,0,3,0]:[-1,0,0,0],[3,poids*U,0,q(x)])}}A.grille(v1,n+1,m+1);A.lisse(v1,i1)}
 for(const s of [-1,1]){
  const [ex,ey,r]=e.oeil,l=flanc(ex,ey),d=.004,nx=[flanc(ex+d,ey)-flanc(ex-d,ey),flanc(ex,ey+d)-flanc(ex,ey-d)].map(v=>v/(2*d)),L=hypot(1,...nx),N=[1/L,-nx[1]/L,-nx[0]/L],T1=[-N[1],N[0],0],k=hypot(...T1),X=T1.map(v=>v/k),Z=[N[1]*X[2]-N[2]*X[1],N[2]*X[0]-N[0]*X[2],N[0]*X[1]-N[1]*X[0]]
  const at=(a,b,h)=>{const u=[0,1,2].map(i=>[l,ey,ex][i]+X[i]*a+Z[i]*b+N[i]*h);return place(s*u[0],u[1],u[2])},iris=rvb9(e.iris),anneaux=fin>0?[[1.10,-.10,mel9(c[1],0x10131a,.70)],[1.0,.10,0x0d1016],[.93,.22,mel9(e.iris,0x1a1208,.45)],[.74,.36,e.iris],[.55,.46,mel9(e.iris,0xffffff,.28)],[.52,.47,0x05060a],[.0,.56,0x05060a]]:[[1,.05,e.iris],[.55,.3,0x05060a],[0,.4,0x05060a]],m=fin>0?e.mailles?12:14:7,v2=A.n,i2=A.I.length
  if(fin>0||!mer9.pret){for(const [R,h,k] of anneaux)for(let j=0;j<=m;j++){const a=j/m*tau;A.s(at(R*r*cos(a),R*r*sin(a),h*r),k,[0,0],[cos(a)*R,sin(a)*R,2,0],[0,0,0,q(ex)])}A.grille(v2,anneaux.length,m+1,s<0);A.lisse(v2,i2)
   if(fin>0){const o=A.s(at(.34*r,-.30*r,.60*r),0xffffff,[0,0],[0,0,2,1],[0,0,0,q(ex)]);for(let j=0;j<=6;j++){const a=j/6*tau;A.s(at((.34+.15*cos(a))*r,(-.30+.15*sin(a))*r,.585*r),0xffffff,[0,0],[0,0,2,1],[0,0,0,q(ex)])}for(let j=0;j<6;j++)s<0?A.tri(o,o+1+j,o+2+j):A.tri(o,o+2+j,o+1+j);for(let i=o;i<A.n;i++)A.N.splice(i*3,3,s*N[0],N[1],N[2])}}
 }
 const voile=(R,ici,uvs,genre,{l=3,pas=1,pli=.0028,phase=0,envers=false,le=x=>1}={})=>{
  const v3=A.n,i3=A.I.length,n=R.length-1,C=[];for(let k=0;k<=n*pas;k++){const i=min(n-1,floor(k/pas)),u=k/pas-i;C.push(R[i].map((v,j)=>mix(v,R[i+1][j],u)))}
  C.forEach((r,k)=>{for(let j=0;j<=l;j++){const w=j/l,x=mix(r[0],r[2],w),y=mix(r[1],r[3],w),p=ici(x,y,w,(k%2?1:-1)*pli*sin(PI*min(1,w*1.3+.05)));A.s(p.p,mel9(e.cn,c[0],.25*(1-w)),uvs(x,y),[k,w,1,0],[genre,w*w*(genre===1?hypot(r[2]-r[0],r[3]-r[1])*U:.03),phase+k*.12,p.q])}})
  A.grille(v3,C.length,l+1,envers);A.lisse(v3,i3,false)}
 for(const o of f.imp){const pt=o.k==='C',pas=fin>0&&o.n>5&&!(e.mailles&&pt)?(pt||o.n<14?2:1):1,R=fin>0?o.rayons:o.rayons.filter((_,i)=>i%max(1,Math.round(o.n/(pt?4:3)))===0||i===o.n);if(fin<1&&/^[da]\d/.test(o.k))continue;voile(R,(x,y,w,d)=>({p:place(d,y,x),q:q(x)}),uv,pt?0:2,{l:fin>0?(o.n<5?1:3):1,pas:fin>0?pas:1,pli:fin>0?.0028:0,envers:o.sur==='ventre'})}
 f.paires.forEach((o,i)=>{if(fin<1&&o.k!=='P')return;const pl=P.ou(id,1+i),[ax,ay]=o.at,l=flanc(ax,ay),e1=o.ecart,ch=o.chute,A1=[sin(e1)*cos(ch),-sin(ch),cos(e1)*cos(ch)];let B1=[0,1,0];const d=A1[1];B1=B1.map((v,k)=>v-d*A1[k]);const k=hypot(...B1);B1=B1.map(v=>v/k);const C1=[A1[1]*B1[2]-A1[2]*B1[1],A1[2]*B1[0]-A1[0]*B1[2],A1[0]*B1[1]-A1[1]*B1[0]],R1=B1.map((v,k)=>v*cos(o.roule)+C1[k]*sin(o.roule)),N1=C1.map((v,k)=>v*cos(o.roule)-B1[k]*sin(o.roule)),R=fin>0?o.rayons:o.rayons.filter((_,j)=>j%5===0||j===o.n)
  for(const s of [-1,1])voile(R,(x,y,w,b)=>{const g=.10*w*w,p=[0,1,2].map(k=>[l*.97,ay,ax][k]+A1[k]*x+R1[k]*y+N1[k]*(b-g*x*1.6));return {p:place(s*p[0],p[1],p[2]),q:q(ax)}},(x,y)=>uv9(pl,x,y),1,{l:fin>0?3:1,pas:fin>0&&o.k==='P'?2:1,pli:fin>0?.0030:0,phase:i*1.3,envers:s<0})})
 if(e.doigts&&fin>0)for(const s of [-1,1])for(let i=0;i<e.doigts;i++){const x=.275+.018*i,y=f.bas(x)+.022,l=flanc(x,y)*.9,L=.13-.012*i,pts=[0,.25,.5,.75,1].map(u=>place(s*(l+(.045+.030*i)*u+.02*sin(PI*u)),y-.070*sin(PI*.60*u)-.012*u,x+L*u*(.5+.35*i)*(.6+.4*u)-.02*u));A.boyau(pts,u=>U*(.0075-.0052*u),mel9(c[1],c[0],.4),{n:5,bout:false,geste:u=>[1,.05*u*u,i*1.1,q(x)],peau:()=>[-1,0,3,0]})}
 if(e.mailles&&fin>-1)armure9(A,e,f,place,q,flanc,fin)
 return A
}
function armure9(A,e,f,place,q,flanc,fin){
 const n=fin>0?7:4,lame=0xdfeaf6,or1=0xf0b440,U=.72
 {const v0=A.n,i0=A.I.length,X=fin>0?[-.50,-.485,-.44,-.34,-.22,-.10,-.052]:[-.50,-.40,-.052];for(const x of X){const u=(x+.50)/.45,w=.030*Math.min(1,u*5)**.6*(.72+.28*u),h=.0085*(.6+.4*u);for(const [a,b] of [[1,0],[.30,.80],[.13,.42],[-.13,.42],[-.30,.80],[-1,0],[-.30,-.80],[-.13,-.42],[.13,-.42],[.30,-.80],[1,0]])A.s(place(b*h,-.006+a*w,x),abs(a)<.2?0x9fb4cc:lame,[0,0],[x*20,a,5,0],[0,0,0,q(0)])}A.grille(v0,X.length,11,true);A.lisse(v0,i0,false)}
 const os=(pts,r,k,o={})=>A.boyau(pts.map(p=>place(...p)),r,k,{n,peau:()=>[-1,0,5,0],geste:()=>[0,0,0,q(0)],...o})
 os([[0,.070,-.050],[0,.035,-.055],[0,-.006,-.058],[0,-.047,-.055],[0,-.082,-.050]],u=>.013*(1+.5*abs(u*2-1)**3),or1,{plat:.9});for(const s of [1,-1])A.boule(...place(0,s*.078-.006,-.050),.017,.017,.017,or1,{n:6,l:4,peau:()=>[-1,0,5,0],geste:[0,0,0,q(0)]});os([[0,-.006,-.055],[0,-.006,-.028],[0,-.006,.004]],u=>.020+.010*u,0x7a2230,{peau:(u,h)=>[u*9,h,6,0]})
 if(fin<1)return
 const coque=(x0,x1,h0,h1,k,l,ep,bord1=0)=>{for(const s of [-1,1]){const v0=A.n,i0=A.I.length,N=4,M=4;for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){const x=mix(x0,x1,i/N)-.02*sin(PI*j/M)*(1-i/N),b=f.bas(x),h=f.haut(x),y=mix(b,h,mix(h0,h1,j/M)),n1=ep*(i===0||i===N||j===0?.45:1);A.s(place(s*(flanc(x,y)+n1),y+(j===M?n1*1.1:0),x),(i<bord1||i>N-bord1||j<bord1)?or1:k,[0,0],[x*30,y*30,5,0],[0,0,0,q(x)])}A.grille(v0,N+1,M+1,s<0);A.lisse(v0,i0)}}
 coque(.008,.215,.70,1,0x5d7396,1,.013,1);coque(.122,.228,.16,.70,0x5d7396,1,.013,1);coque(.022,.124,.04,.36,0x6c83a8,1,.012,1);for(const s of [-1,1])for(const [x,h] of [[.155,.40],[.200,.40],[.080,.20]]){const y=mix(f.bas(x),f.haut(x),h);A.boule(...place(s*(flanc(x,y)+.014),y,x),U*.0052,U*.0052,U*.0052,or1,{n:4,l:2,peau:()=>[-1,0,5,0],geste:[0,0,0,q(x)]})}
 os([[0,f.haut(.03)+.004,.03],[0,f.haut(.09)+.014,.09],[0,f.haut(.15)+.016,.15],[0,f.haut(.205)+.006,.205]],u=>.008+.004*sin(PI*u),or1)
 for(let i=0;i<5;i++){const w=(i-2)/2,b=i%2,pts=[0,.25,.5,.75,1].map(u=>place(w*.055*sin(PI*u*.8),f.haut(.12)+.012+(.165+.055*b-.045*abs(w))*sin(PI*(.60+.05*b)*u),.095+(.27-.05*b)*u**1.2));A.boyau(pts,u=>U*(.006+.034*sin(PI*(.10+.80*u))**.8),u=>mel9(b?0xe02a20:0xa80f1c,0xffa04a,ease((u-.55)/.45)*.8),{n:4,plat:.55,bout:false,peau:()=>[-1,0,6,0],geste:u=>[2,.10*u*u,i*.5,q(.1)]})}
}
const nacreGLSL=`
 varying vec4 vPeau;varying vec3 vBrut;uniform float uTime,uNight,uEclat,uCarte,uAbri,shine;
 float h29(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
 float n29(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h29(i),h29(i+vec2(1.,0.)),f.x),mix(h29(i+vec2(0.,1.)),h29(i+vec2(1.,1.)),f.x),f.y);}
 // Une écaille recouvre celle de derrière, comme une tuile : x va vers la queue. Rend le bord, l'identité, et la place dans l'écaille.
 vec4 ecaille9(vec2 p){float r=floor(p.x);for(int k=-1;k<2;k++){float i=r+float(k),y=p.y+.5*mod(i,2.);vec2 d=vec2(p.x-i,y-floor(y)-.5);float e=length(d*vec2(.76,1.62));if(e<1.)return vec4(e,h29(vec2(i,floor(y))),d);}return vec4(1.,.5,0.,0.);}`
const remueGLSL=`
 attribute vec4 peau,geste;varying vec4 vPeau;varying vec3 vBrut;uniform float uTime;
 #ifdef USE_INSTANCING
 attribute vec4 vie;
 #else
 uniform vec4 uVie;
 #endif
 float onde9(float q,vec4 e){float u=q-.32;return e.y*(.10-.34*q+.98*q*q)*sin(5.6*q-e.x)+e.z*u*abs(u)*.95;}
 void remue9(inout vec3 p,inout vec3 n,vec4 e){
  float g=geste.x,w=geste.y,f=geste.z;
  if(g>.5){
   if(g<1.5)p+=n*w*(.55*sin(e.x*.8+f)-.12);
   else if(g<2.5)p.x+=w*sin(e.x*1.2+f+p.z*9.);
   else if(g<3.5){p.y-=w*e.w*.85;p.z+=w*e.w*.20;}
   else if(g<4.5){float k=w*w;p+=k*vec3(sin(e.x*.9+f*1.7+w*4.2),.7*sin(e.x*.7+f*2.3+w*3.4),cos(e.x*.8+f*2.9+w*3.8))*(.030+.12*e.y);}
   else if(g<5.5){p.y+=w*w*(.5*e.y+.035)*sin(e.x-w*1.9-p.z*2.6)*1.5;n=normalize(n+vec3(-sign(p.x)*w*1.1*cos(e.x-w*1.9-p.z*2.6)*(e.y+.07),0.,0.));}
   else p+=w*vec3(sin(e.x*1.7+f)*.6,sin(e.x*2.3+f*1.9),cos(e.x*1.5+f*1.3)*.5)*(.35+e.y*3.);
  }
  if(geste.w>=0.){float X=onde9(geste.w,e),s=(onde9(geste.w+.02,e)-onde9(geste.w-.02,e))/(.04*.78),c=1./sqrt(1.+s*s);s*=c;p.z-=p.x*s;p.x=X+p.x*c;n=vec3(n.x*c+n.z*s,n.y,n.z*c-n.x*s);}
 }`
function nacre9(){
 if(mer9.mat)return mer9.mat
 const vide=new T.DataTexture(new Uint8Array([255,255,255,255]),1,1);vide.needsUpdate=true;vide.colorSpace=T.SRGBColorSpace
 const m=new T.MeshPhongMaterial({color:0xffffff,vertexColors:true,specular:0xffffff,shininess:70,side:T.DoubleSide,transparent:true,map:mer9.carte||vide});m.forceSinglePass=true;if(mirrorSky)m.envMap=mirrorSky
 mer9.u={uTime:airs.uTime,uNight:airs.uNight,uCarte:{value:mer9.carte?1:0},shine};m.customProgramCacheKey=()=>'nacre9'
 const pose=(s,o)=>{
  Object.assign(s.uniforms,mer9.u,o)
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>'+remueGLSL).replace('#include <beginnormal_vertex>',`vec3 chair=position,objectNormal=normal;
   #ifdef USE_INSTANCING
   remue9(chair,objectNormal,vie);
   #else
   remue9(chair,objectNormal,uVie);
   #endif`).replace('#include <begin_vertex>','vec3 transformed=chair;vPeau=peau;vBrut=position;')
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>'+nacreGLSL).replace('#include <color_fragment>','').replace('#include <map_fragment>',`
   vec4 carte=texture2D(map,vMapUv);float role=floor(vPeau.z+.5),metal=0.,verni=.55,force=64.,lueur=max(0.,vPeau.w),creux=1.;vec2 pente=vec2(0.);vec4 eca=vec4(0.);
   diffuseColor.rgb*=role<1.5?mix(vColor,carte.rgb,uCarte):vColor;
   if(role<.5){metal=mix(.45,clamp(carte.a*2.-1.,0.,1.),uCarte);
    vec2 q=vPeau.xy;float net=1.-smoothstep(.28,.62,length(fwidth(q)));
    if(q.x>-.4&&net>0.){eca=ecaille9(q);float la=net*smoothstep(-.3,.9,q.x),r=smoothstep(.70,1.,eca.x);creux=1.-la*(.26*r-.14*smoothstep(.30,.72,eca.x)*(1.-r));creux*=1.+la*.16*(eca.y-.5);pente=(vec2(eca.z*.55-.10,eca.w*1.1)+(vec2(eca.y,fract(eca.y*17.3))-.5)*.62)*la*.55;metal=min(1.,metal*(1.+.35*la*eca.y));}
    verni=.42+.5*metal;force=mix(38.,90.,metal);}
   else if(role<1.5){diffuseColor.a*=mix(.80,carte.a,uCarte);if(diffuseColor.a<.04)discard;verni=.5;force=48.;}
   else if(role<2.5){verni=.9;force=420.;}
   else if(role<3.5){verni=.42;force=44.;float t=vPeau.x>0.?n29(vPeau.xy*7.)*.6+n29(vPeau.xy*19.)*.4:.5;creux=.84+.32*t;pente=vPeau.x>0.?vec2(n29(vPeau.xy*13.+3.)-.5,n29(vPeau.xy*13.+9.)-.5)*.10:vec2(0.);}
   else if(role<4.5){vec2 q=vPeau.xy;float t=n29(q*4.)*.55+n29(q*11.)*.45,g=h29(floor(q*9.));creux=.72+.5*t;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.9,1.65,1.2)+vec3(.05,.035,.01),smoothstep(.62,.80,t)*.75);pente=vec2(n29(q*9.)-.5,n29(q*9.+7.)-.5)*.30;verni=.62;force=46.;metal=.12;}
   else if(role<5.5){metal=1.;verni=1.;force=80.;creux=.93+.10*n29(vPeau.xy*vec2(3.,26.));}
   else if(role<6.5){creux=.80+.34*n29(vPeau.xy*vec2(14.,5.))+.10*(n29(vPeau.xy*41.)-.5);pente=vec2(n29(vPeau.xy*17.)-.5,n29(vPeau.xy*17.+5.)-.5)*.35;verni=.30;force=22.;}
   else{verni=.9;force=110.;float t=n29(vPeau.xy*9.)*.6+n29(vPeau.xy*23.)*.4,pois=smoothstep(.66,.74,n29(vPeau.xy*31.));creux=.9+.2*t;diffuseColor.rgb*=1.-.34*pois;}
   vec3 teinte9=diffuseColor.rgb;diffuseColor.rgb*=creux;`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   if(dot(pente,pente)>1e-6){vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);vec2 a9=dFdx(vPeau.xy),b9=dFdy(vPeau.xy);float k9=a9.x*b9.y-a9.y*b9.x;vec3 S9=(px*b9.y-py*a9.y)*sign(k9),V9=(py*a9.x-px*b9.x)*sign(k9);float ls=length(S9),lv=length(V9);if(ls>1e-9&&lv>1e-9)normal=normalize(normal+S9/ls*pente.x+V9/lv*pente.y);}`)
  .replace('#include <specularmap_fragment>','float specularStrength=verni;')
  .replace('#include <lights_phong_fragment>','BlinnPhongMaterial material;material.diffuseColor=diffuseColor.rgb*(1.06-.22*metal);material.specularColor=mix(vec3(.55,.60,.66),mix(vec3(1.),teinte9*1.5,.45),metal)*.55;material.specularShininess=force;material.specularStrength=specularStrength;')
  .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vColor*lueur;')
  .replace('#include <envmap_fragment>',`
   float face=clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),rim=pow(1.-face,2.8);
   // Nacre : la couleur glisse du rose au vert puis au bleu quand la peau tourne.
   vec3 irise=.5+.5*cos(6.2832*(vec3(.02,.36,.70)+face*1.15+eca.y*.22+vBrut.z*.9));
   #ifdef USE_ENVMAP
    vec3 oeil9=normalize(vWorldPosition-cameraPosition),wn9=inverseTransformDirection(normal,viewMatrix),rebond=reflect(oeil9,wn9),miroir9=textureCube(envMap,vec3(flipEnvMap*rebond.x,rebond.yz),role>1.5&&role<2.5?1.:2.6).rgb;
   #else
    vec3 miroir9=vec3(.62,.72,.84),rebond=reflect(-normalize(vViewPosition),normal);
   #endif
   // Autour d'un poisson, il y a l'eau et le ciel, plus que le sable de l'arène.
   {float h9=rebond.y;vec3 large=mix(mix(vec3(.30,.46,.52),vec3(.72,.85,.92),smoothstep(-.6,.1,h9)),vec3(1.0,1.06,1.14),smoothstep(.0,.8,h9))*mix(1.,.30,uNight);miroir9=mix(miroir9,large,.62);}
   if(role<.5)outgoingLight=outgoingLight*mix(vec3(1.),vec3(.90,.99,1.07),metal)+miroir9*shine*uAbri*(metal*mix(teinte9*.92+.06,irise,.10+.16*rim)*(.34+.50*rim)+.18*rim)*creux+irise*metal*rim*.09*(1.-.6*uNight);
   else if(role<1.5)outgoingLight+=teinte9*.16*(1.-.7*uNight)+miroir9*rim*.16;
   else if(role>4.5&&role<5.5)outgoingLight=outgoingLight*(.80-.2*rim)+miroir9*mix(teinte9*1.2,vec3(1.),rim)*(.42+.5*rim)*shine*uAbri*creux;
   else outgoingLight+=miroir9*verni*(role<2.5?.004+.22*rim*rim:.03+.22*rim)*mix(vec3(1.),teinte9*1.6+.1,role>2.5&&role<3.5?.65:0.)*shine*uAbri;
   // À la prise, une lumière de face et un éclat qui court du museau à la queue.
   if(uEclat>0.){vec3 v9=normalize(vViewPosition),l9=normalize(vec3(-.42,.72,.58));float d9=max(0.,dot(normal,l9)),s9=pow(max(0.,dot(normal,normalize(l9+v9))),force),b9=exp(-pow((vBrut.z-(mod(uTime*.62,2.6)-1.1))*6.5,2.));outgoingLight+=uEclat*(teinte9*creux*(.10+.42*d9)*(role<1.5&&role>.5?.7:1.)+vec3(1.,.97,.90)*s9*verni*.55+(metal*.55+.06)*b9*(teinte9*.6+irise*.5)*(role<.5||role>4.5&&role<5.5?1.:.25));}
  `)}
 m.onBeforeCompile=s=>pose(s,{uVie:{value:new T.Vector4()},uEclat:{value:0},uAbri:{value:.52}});m.userData.pose=pose;return mer9.mat=m
}
function livree9(){
 const m=nacre9(),k=m.clone();k.userData={vie:new T.Vector4(0,0,0,0),eclat:{value:0}};k.envMap=m.envMap;k.forceSinglePass=true;k.customProgramCacheKey=m.customProgramCacheKey;k.onBeforeCompile=s=>m.userData.pose(s,{uVie:{value:k.userData.vie},uEclat:k.userData.eclat,uAbri:{value:1}});(mer9.clones??=new Set()).add(k);return k
}
const sculpteurs9={}
const forme9=(id,fin=1)=>{const k=id+fin;let A=mer9.formes.get(k);if(!A)mer9.formes.set(k,A=especes9[id]?forge9(id,fin):sculpteurs9[id]?.(fin)||forge9('sardine',fin));return A}
function geo9(id,fin=1){
 const k=id+fin;let g=mer9.geos.get(k);if(g)return g
 const A=forme9(id,fin),set=(n,a,s)=>g.setAttribute(n,new T.BufferAttribute(new Float32Array(a),s));g=new T.BufferGeometry();set('position',A.P,3);set('normal',A.N,3);set('color',A.K,3);set('uv',A.T,2);set('peau',A.Q,4);set('geste',A.G,4);g.setIndex(new T.BufferAttribute(new Uint16Array(A.I),1));g.computeBoundingSphere();g.boundingSphere.radius*=1.15;mer9.geos.set(k,g);return g
}
function vivant9(id,{fin=1,ombre=false}={}){
 const g=new T.Group();if(R.software){const M=new Mason();coule9(M,forme9(id,fin));M.build(g,{cast:false});g.userData={id,vie:{x:0,y:0,z:0,w:0,set(){}},eclat:{value:0}};return g}
 const k=livree9(),m=new T.Mesh(geo9(id,fin),k);m.castShadow=ombre;m.receiveShadow=false;g.add(m);g.userData={id,vie:k.userData.vie,eclat:k.userData.eclat,peau:k};return g
}
const trophee9=(id,o)=>vivant9(id,{fin:1,...o}),vifs9=new Map(),bete9=id=>{let g=vifs9.get(id);if(!g)vifs9.set(id,g=vivant9(id));g.removeFromParent();g.position.set(0,0,0);g.rotation.set(0,0,0);g.userData.vie.set(0,0,0,0);return g}
function coule9(M,A,[kr,kg,kb]=[1,1,1]){
 const o=M.n;M.color(0xffffff);const r=M.r*kr,g=M.g*kg,b=M.b*kb;for(let i=0;i<A.n;i++){const j=i*3;M.r=r*A.K[j];M.g=g*A.K[j+1];M.b=b*A.K[j+2];const w=A.Q[i*4+3];M.vert(A.P[j],A.P[j+1],A.P[j+2],A.N[j],A.N[j+1],A.N[j+2],0,0,0,0,w>0?-w:0)}
 for(let i=0;i<A.I.length;i+=3){M.tri(o+A.I[i],o+A.I[i+1],o+A.I[i+2])}
 for(let i=0;i<A.I.length;i+=3)if(A.Q[A.I[i]*4+2]===1)M.tri(o+A.I[i],o+A.I[i+2],o+A.I[i+1]);return M
}
function poisson9(M,id,o={}){
 const A=forme9(id,o.fin??1),L=(especes9[id]?.L||sculpteurs9[id]?.L||.7),s=o.long?o.long/L:1;if(o.sol&&A.bas===undefined){A.bas=1e9;for(let i=1;i<A.P.length;i+=3)A.bas=min(A.bas,A.P[i])}
 const pose=()=>{if(R.software||M.joints||o.mat||o.grille){coule9(M,A,o.grille?[.46,.36,.28]:undefined);return}(M.maree??=[]).push({A,m:[...M.m],s:M.s,vie:o.vie||0})}
 if(s!==1||o.sol)M.at(0,o.sol?-A.bas*s:0,0,0,pose,{s});else pose();return M
}
const flanc9=(id,long)=>{const e=especes9[id],f=trace9(id);return max(...e.large.map(q=>q[1]))*long/(max(f.cadre[2],1)+(e.mailles?.5:0))}
const couche9=(M,id,x,y,z,cap,long,o={})=>M.at(x,y+flanc9(id,long)*.94,z,cap,()=>M.at(0,0,0,PI/2,()=>poisson9(M,id,{fin:0,long,...o}),{rz:o.verso?-PI/2:PI/2}),{rx:o.rx||0,rz:o.rz||0})
if(!R.software){
 const batit=Mason.prototype.build
 Mason.prototype.build=function(parent,o={}){
  const m=batit.call(this,parent,o),L=this.maree;if(!L?.length)return m
  const n=L.reduce((s,q)=>s+q.A.n,0),f=L.reduce((s,q)=>s+q.A.I.length,0),P=new Float32Array(n*3),N=new Float32Array(n*3),K=new Float32Array(n*3),U=new Float32Array(n*2),Q=new Float32Array(n*4),G=new Float32Array(n*4),I=n>65535?new Uint32Array(f):new Uint16Array(f);let v=0,i=0
  for(const {A,m:t} of L){const k=1/hypot(t[0],t[4],t[8]);for(let j=0;j<A.n;j++){const a=j*3,b=(v+j)*3,x=A.P[a],y=A.P[a+1],z=A.P[a+2],p=A.N[a],q=A.N[a+1],r=A.N[a+2];for(let c=0;c<3;c++){P[b+c]=t[c*4]*x+t[c*4+1]*y+t[c*4+2]*z+t[c*4+3];N[b+c]=(t[c*4]*p+t[c*4+1]*q+t[c*4+2]*r)*k;K[b+c]=A.K[a+c]}G[(v+j)*4+3]=-1}U.set(A.T,v*2);Q.set(A.Q,v*4);for(let j=0;j<A.I.length;j++)I[i+j]=A.I[j]+v;v+=A.n;i+=A.I.length}
  const g=new T.BufferGeometry(),set=(k,a,s)=>g.setAttribute(k,new T.BufferAttribute(a,s));set('position',P,3);set('normal',N,3);set('color',K,3);set('uv',U,2);set('peau',Q,4);set('geste',G,4);g.setIndex(new T.BufferAttribute(I,1));g.computeBoundingSphere();g.computeBoundingBox()
  const c=new T.Mesh(g,nacre9());c.castShadow=!!m.castShadow;c.receiveShadow=true;
  c.userData.scenery=true;c.layers=m.layers;m.add(c);return m
 }
 if(typeof document.createElement==='function')later(()=>new T.TextureLoader().load('mer.webp?v=20',q=>{q.colorSpace=T.SRGBColorSpace;q.anisotropy=4;q.generateMipmaps=true;q.minFilter=T.LinearMipmapLinearFilter;mer9.pret=true;chantier29.a(()=>{mer9.carte=q;const m=nacre9();for(const k of [m,...mer9.clones||[]])k.map=q;mer9.u.uCarte.value=1;R.initTexture?.(q)})},undefined,()=>{}),700)
}
const tour9=(c,s)=>p=>[p[0]*c-p[1]*s,p[0]*s+p[1]*c,p[2]]
Object.assign(sculpteurs9,{
 homard(fin){
  const A=new Amas9(),bleu=0x1f3f8c,nuit=0x12224f,clair=0x5f86cf,os=0xf0a04a,n=fin?12:7,cap=(s,a,g=1)=>(u,h)=>[u*s,h*a,4,0],Z=(x,y,z)=>[x,y,z]
  {const v0=A.n,i0=A.I.length,R=[[-.232,.004,.004],[-.215,.022,.020],[-.185,.040,.036],[-.150,.052,.049],[-.112,.058,.057],[-.100,.055,.053],[-.085,.060,.060],[-.040,.062,.062],[.000,.058,.057],[.018,.050,.050]],m=n;for(const [z,w,h] of R)for(let j=0;j<=m;j++){const a=j/m*tau,C=cos(a),S=sin(a);A.s([w*Math.sign(S)*abs(S)**.8*(C<0?.92:1),.062+(C>=0?h*C*1.05:h*C*.62)+.006*Math.exp(-((S/.12)**2))*(C>0),z],C<-.15?mel9(os,bleu,.35):mel9(bleu,nuit,clamp(.35+.5*C)),[0,0],[z*34,a*2.2,4,0],[0,0,0,-1])}A.grille(v0,R.length,m+1);A.lisse(v0,i0)}
  A.boyau([[0,.088,-.176],[0,.099,-.215],[0,.106,-.262]],u=>.013*(1-u)**.8+.0012,mel9(bleu,clair,.3),{n:6,plat:.7,peau:cap(6,2)});if(fin)for(const s of [-1,1])for(let i=0;i<3;i++)A.boyau([[s*.008,.096+.002*i,-.196-.017*i],[s*.017,.104+.002*i,-.208-.017*i]],u=>.0040*(1-u)+.0006,clair,{n:4,bout:false,peau:cap(3,2)})
  const pas=6,arc=i=>{const u=i/pas,a=-.10+.62*u*u;return {z:.022+.205*u,y:.058+.012*sin(PI*u*.9)-.030*u*u,a}}
  for(let i=0;i<pas;i++){const q=arc(i),w=.056-.0042*i,v0=A.n,i0=A.I.length,L=.046,P=fin?[[-.004,.88,.90],[.008,1,1],[L*.70,1.01,1.0],[L*.90,1.0,.985],[L,.90,.88]]:[[0,1,1],[L,.95,.93]],m=fin?8:5;for(const [dz,kw,kh] of P)for(let j=0;j<=m;j++){const a=-1.95+3.9*j/m,S=sin(a),C=cos(a),x=w*kw*S*(abs(a)>1.5?1.04:1),y=w*kh*C*.86-(abs(a)>1.75?.012:0),c9=cos(q.a),s9=sin(q.a);A.s([x,q.y+y*c9-dz*s9,q.z+dz*c9+y*s9],fin&&dz>L*.8?mel9(clair,bleu,.30):mel9(bleu,nuit,clamp(.3+.6*C)),[0,0],[(q.z+dz)*34,a*2.2,4,0],[0,0,0,-1])}A.grille(v0,P.length,m+1);A.lisse(v0,i0);if(fin&&i%2)A.boyau([[0,q.y-.018,q.z-.034],[0,q.y-.022,q.z+.05]],()=>w*.62,mel9(os,0xf6d9b0,.4),{n:6,plat:.5,bout:false,peau:cap(4,2)})
   if(fin)for(const s of [-1,1])A.boyau([[s*w*.62,q.y-.030,q.z+.02],[s*w*.80,q.y-.052,q.z+.030]],u=>.011*(1-.6*u),os,{n:4,plat:.35,bout:false,peau:cap(3,2),geste:u=>[6,.012*u,i,-1]})}
  {const q=arc(pas),palme=(a,L,w,dy)=>{const v0=A.n,i0=A.I.length,l=fin?4:2,m=fin?4:2;for(let i=0;i<=l;i++)for(let j=0;j<=m;j++){const u=i/l,v=j/m*2-1,r=.012+L*u,W=w*(.42+.75*u-.28*u**4)*v,x=sin(a)*r+cos(a)*W,z=q.z+cos(a)*r-sin(a)*W;A.s([x,q.y-.004+dy-.34*r*.55+.004*cos(v*PI*3)*u-.006*abs(v),z],u>.86?mel9(os,clair,.3):mel9(bleu,clair,.18+.4*abs(v)*u),[0,0],[u*7,v*5,4,0],[6,.03*u*u,a*3,-1])}A.grille(v0,l+1,m+1);A.lisse(v0,i0)};for(const s of [-1,1]){palme(s*1.02,.082,.027,-.006);palme(s*.52,.092,.027,-.002)}palme(0,.090,.025,.003)}
  for(const s of [-1,1]){const gros=s<0?1.22:.98,long=s<0?.98:1.12,g=u=>[6,.010*u,s,-1],p=[[s*.046,.050,-.150],[s*.092,.052,-.176],[s*.124,.066,-.222],[s*.128,.072,-.262]];A.boyau(p,[.017,.020,.022,.017],mel9(bleu,nuit,.3),{n:fin?8:5,peau:cap(5,2),geste:g});A.boule(p[2][0],p[2][1],p[2][2],.024,.022,.022,mel9(bleu,clair,.25),{n:6,l:4,peau:cap(3,3)});if(fin)for(let i=0;i<3;i++)A.boyau([[p[1][0]+s*.012*i,.074+.004*i,p[1][2]-.016*i],[p[1][0]+s*.012*i,.088+.004*i,p[1][2]-.020*i]],u=>.0055*(1-u)+.0005,clair,{n:4,bout:false,peau:cap(2,2)})
   const x=s*.130,y=.074,z=-.262,m=fin?8:5,main=(pts,k)=>{const v0=A.n,i0=A.I.length;for(const [dz,dx,w,h] of pts)for(let j=0;j<=m;j++){const a=j/m*tau;A.s([x+s*(dx*gros+w*gros*cos(a)),y+h*gros*sin(a)*.95,z+dz*long],sin(a)<-.35?mel9(os,0xf6d0a0,.4):mel9(k,nuit,clamp(.15+.45*sin(a))),[0,0],[dz*34,a*2,4,0],[6,.010,s*2,-1])}A.grille(v0,pts.length,m+1,s<0);A.lisse(v0,i0)}
   main([[.004,0,.006,.006],[-.010,.002,.022,.020],[-.045,.006,.038,.027],[-.085,.010,.043,.028],[-.112,.016,.036,.024],[-.140,.022,.026,.018],[-.170,.022,.017,.013],[-.200,.014,.008,.007],[-.212,.008,.0015,.0015]],bleu)
   main([[-.088,-.028,.004,.004],[-.100,-.030,.017,.017],[-.128,-.032,.017,.015],[-.160,-.026,.013,.012],[-.192,-.012,.007,.007],[-.206,-.002,.0015,.0015]],mel9(bleu,clair,.22))
   if(fin)for(let i=0;i<3;i++)A.boule(x+s*gros*(-.004+.004*i),y,z-long*(.114+.026*i),.0056*gros,.0050,.0056,0xf6ecd6,{n:4,l:2,peau:()=>[-1,0,3,0]})}
  for(const s of [-1,1])for(let i=0;i<4;i++){const z=-.105+.034*i,d=-.050+.036*i,K=[[s*.044,.040,z],[s*.100,.058,z+d*.4],[s*.140,.030,z+d*.9],[s*.158,-.018,z+d*1.25]];A.boyau(K,[.0095,.0085,.0065,.0016],u=>u>.75?os:mel9(bleu,clair,.2+.25*u),{n:fin?5:3,bout:false,peau:cap(5,2),geste:u=>[6,.030*u*u,i*1.3+s,-1]})}
  for(const s of [-1,1]){A.boyau([[s*.018,.086,-.196],[s*.030,.098,-.212]],()=>.0068,bleu,{n:6,peau:cap(2,2)});A.boule(s*.033,.101,-.216,.0125,.0125,.0125,0x0a0a10,{n:7,l:5,peau:(u,v)=>[cos(v*tau),sin(v*tau),2,0]})
   const w=[];for(let i=0;i<=(fin?12:5);i++){const u=i/(fin?12:5);w.push([s*(.024+.18*u+.10*u*u),.066+.17*sin(PI*u*.72)-.045*u*u,-.205-.17*sin(PI*u*.55)+.30*u*u])}A.boyau(w,u=>.0062*(1-u)**.7+.0008,u=>mel9(0xd8602a,0xf6a850,.5+.5*sin(u*60)),{n:fin?5:3,bout:false,peau:cap(20,1),geste:u=>[6,.12*u*u,s,-1]});if(fin)for(const k of [0,1])A.boyau([[s*.012,.076,-.222],[s*(.020+.012*k),.088+.014*k,-.258],[s*(.026+.030*k),.092+.034*k,-.296]],u=>.0032*(1-u)+.0006,0xd8602a,{n:4,bout:false,peau:cap(8,1),geste:u=>[6,.03*u,k+s,-1]})}
  return A},
 poulpe(fin){
  const A=new Amas9(),c=0xe0344e,clair=0xffa184,fonce=0x7d1450,ros=0xffd9cc,n=fin?14:8,g=(w,f)=>[4,w,f,-1],Y=.10
  {const R=[[-.050,.060,.052],[-.030,.078,.070],[.000,.090,.084],[.040,.104,.098],[.085,.110,.106],[.130,.103,.100],[.170,.082,.082],[.200,.056,.056],[.217,.030,.030],[.224,.001,.001]],v0=A.n,i0=A.I.length;R.forEach(([y,w,d],i)=>{for(let j=0;j<=n;j++){const a=j/n*tau,q=y*.46,x=w*sin(a)*(1+.03*sin(a*5+y*30)),z=q*.9+d*cos(a);A.s([x,Y+y+.012*cos(a)*(y>.05),z],mel9(mel9(c,clair,clamp(.5-.5*cos(a))*.35),fonce,clamp((y-.02)/.22)*.55*(.5+.5*cos(a))),[0,0],[y*22,a*2.6,3,0],g(clamp((y-.04)/.18)*.35,1))}});A.grille(v0,R.length,n+1,true);A.lisse(v0,i0)}
  if(fin)for(let i=0;i<7;i++){const a=i*2.4+.4,y=.045+.021*i,w=.108*sqrt(max(.1,1-((y-.085)/.13)**2));A.boule(w*sin(a),Y+y,y*.42+w*.95*cos(a),.010,.008,.010,mel9(c,clair,.7),{n:5,l:3,geste:g(.12,1)})}
  for(const s of [-1,1]){const x=s*.062,y=Y+.052,z=-.062;A.boule(x,y,z,.040,.038,.034,mel9(c,clair,.25),{n:fin?8:6,l:fin?5:4,peau:(u,v)=>[u*4,v*9,3,0]});const d=[s*.42,.14,-.90],L=hypot(...d),N=d.map(v=>v/L),X=[N[2],0,-N[0]],k=hypot(...X),Xn=X.map(v=>v/k),V9=[N[1]*Xn[2]-N[2]*Xn[1],N[2]*Xn[0]-N[0]*Xn[2],N[0]*Xn[1]-N[1]*Xn[0]],at=(a,b,h)=>[0,1,2].map(i=>[x,y,z][i]+Xn[i]*a+V9[i]*b+N[i]*h),m=fin?14:8,r=.027
   const v0=A.n,i0=A.I.length,T9=[[1.12,.020,0x5a1430],[1.0,.028,0x12080c],[.94,.031,0xf0c040],[.45,.038,0xffe38a],[0,.040,0xffe38a]];for(const [R,h,q] of T9)for(let j=0;j<=m;j++){const a=j/m*tau;A.s(at(R*r*cos(a),R*r*sin(a),h),q,[0,0],[cos(a),sin(a),2,0])}A.grille(v0,T9.length,m+1,true);A.lisse(v0,i0)
   {const v1=A.n,i1=A.I.length,B=[[-.80,.0],[-.55,.24],[0,.30],[.55,.24],[.80,.0],[.55,-.22],[0,-.26],[-.55,-.22]];const o=A.s(at(0,0,.0412),0x08060a,[0,0],[0,0,2,0]);for(const [a,b] of [...B,B[0]])A.s(at(a*r*.92,b*r,.0385),0x08060a,[0,0],[a,b,2,0]);for(let j=0;j<8;j++)A.tri(o,o+2+j,o+1+j);A.lisse(v1,i1)}
   if(fin)A.boule(...at(-.30*r,.42*r,.036),.0045,.0045,.0045,0xffffff,{n:5,l:3,peau:()=>[0,0,2,1]});const bas=s<0?.72:.34;{const v2=A.n,i2=A.I.length,l=fin?3:2,q=fin?7:4;for(let i=0;i<=l;i++)for(let j=0;j<=q;j++){const a=PI*j/q,b=mix(1.05,bas,i/l);A.s(at(cos(a)*r*1.16*(i?1:.98),sin(a)*r*1.16*b+(1-b)*r*.5*0,.0405-.018*(1-sin(a))+.004*(i===l)),mel9(c,fonce,.25+.25*i/l),[0,0],[i,j,3,0])}A.grille(v2,l+1,q+1,true);A.lisse(v2,i2)}}
  A.boyau([[.070,Y-.010,-.020],[.104,Y-.002,-.044],[.120,Y+.012,-.066]],[.024,.019,.015],mel9(c,clair,.45),{n:fin?9:5,peau:(u,h)=>[u*3,h*2,3,0],bout:false})
  const N=fin?10:6,bras=[];for(let k=0;k<8;k++){const a=(k+.5)*tau/8,w=1+.22*sin(k*2.7),e=(k%2?1:-1)*(1.6+.5*sin(k*1.9)),L=.255*w,pts=[];let h=a,y=Y-.040,x=.052*sin(a),z=.050*cos(a)-.004;for(let i=0;i<=N;i++){const u=i/N;pts.push([x,y,z]);const p=L/N,b=u<.35?-.95+1.4*u:mix(-.46,.95,ease((u-.35)/.65))*(.6+.5*(k%3)*.5);h+=e*u*u*.42;x+=sin(h)*p*cos(b*.9);z+=cos(h)*p*cos(b*.9);y+=p*sin(b*.9)}bras.push(pts)
   A.boyau(pts,u=>.0275*(1-u)**.82+.0026,(u,q)=>cos(q)<-.45?mel9(ros,clair,.35):mel9(c,fonce,.10+.35*max(0,cos(q))*(1-u)),{n:fin?6:4,bout:false,peau:(u,q)=>[u*10,q*2,3,0],geste:u=>g(u,k)})
   if(fin)for(let i=2;i<N-1;i++){const p=pts[i],q=pts[i+1],r=(.0275*(1-i/N)**.82)*.34+.0012,d=(.0275*(1-i/N)**.82)*.92;const t=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],o=t[1]/(hypot(...t)||1),hh=hypot(t[0],t[2])||1;const L9=hypot(...t),T8=t.map(v=>v/L9),D8=[o*t[0]/hh*1,-sqrt(max(0,1-o*o)),o*t[2]/hh],E8=[T8[1]*D8[2]-T8[2]*D8[1],T8[2]*D8[0]-T8[0]*D8[2],T8[0]*D8[1]-T8[1]*D8[0]],v9=A.n,i9=A.I.length,pt=(a,b,h)=>[0,1,2].map(c=>p[c]+D8[c]*(d+h)+T8[c]*a+E8[c]*b),q0=A.s(pt(0,0,-r*.1),0xb8506a,[0,0],[0,0,3,0],g(i/N,k));for(let j=0;j<=6;j++){const a=j/6*tau;A.s(pt(r*1.25*cos(a),r*1.25*sin(a),r*.55),ros,[0,0],[0,0,3,0],g(i/N,k))}for(let j=0;j<6;j++)A.tri(q0,q0+1+j,q0+2+j);A.lisse(v9,i9)}}
  {const v0=A.n,i0=A.I.length,l=fin?3:2;for(let k=0;k<=8;k++)for(const half of k<8?[0,.5]:[0])for(let i=0;i<=l;i++){const j=i/l*.42*N,f=j-floor(j),P=q=>{const a=bras[q%8][floor(j)],b=bras[q%8][min(N,floor(j)+1)];return [0,1,2].map(c=>mix(a[c],b[c],f))},a=P(k),b=half?P(k+1):a,u=i/l,s=half?1-.30*u:1;A.s([mix(a[0],b[0],half)*s,mix(a[1],b[1],half)+.004-(half?-.012*u:0),mix(a[2],b[2],half)*s],mel9(c,clair,.20+.4*u),[0,0],[k*2+half*2,u*4,3,0],g(u*.30,k+half))}A.grille(v0,17,l+1,true);A.lisse(v0,i0)}
  return A},
 calmar(fin){
  const A=new Amas9(),c=0xf0a4bc,clair=0xffe2e6,fonce=0xa83a78,lum=0xfff0a0,lum2=0x7ff0e0,n=fin?16:8,Y=.07,g=(w,f)=>[4,w,f,-1]
  {const R=[[-.085,.050],[-.078,.060],[-.055,.064],[.00,.066],[.06,.063],[.12,.054],[.18,.041],[.24,.025],[.285,.010],[.305,.001]],v0=A.n,i0=A.I.length;for(const [z,r] of R)for(let j=0;j<=n;j++){const a=j/n*tau;A.s([r*sin(a),Y+r*cos(a)*.94,z],mel9(mel9(clair,c,clamp(.55+.5*cos(a))),fonce,clamp((cos(a)-.2)*.55)*(.35+z*1.2)),[0,0],[z*26,a*2.4,7,0],[4,clamp(z)*.22,0,-1])}A.grille(v0,R.length,n+1);A.lisse(v0,i0);A.boyau([[0,Y,-.078],[0,Y,-.040]],[.050,.030],0x8a2c5c,{n:fin?12:6,peau:()=>[-1,0,3,0]})}
  for(const s of [-1,1]){const v0=A.n,i0=A.I.length,l=4,m=fin?10:4;for(let i=0;i<=m;i++)for(let j=0;j<=l;j++){const u=i/m,v=j/l,z=.085+.215*u,w=.125*sin(PI*u**.72)**.85*(1-.12*u),r=.058*sqrt(max(0,1-((z-.02)/.29)**2));A.s([s*(r*.72+w*v),Y+.030-.012*v+.010*sin(u*9+1)*v,z+.030*v],mel9(c,clair,.25+.6*v),[0,0],[u*9,v*6,7,0],[5,(r*.72+w*v)*2.4*v,0,-1])}A.grille(v0,m+1,l+1,s<0);A.lisse(v0,i0)}
  A.boyau([[0,Y,-.070],[0,Y-.002,-.105],[0,Y-.004,-.140]],[.044,.047,.036],(u,h)=>mel9(c,fonce,.12+.3*max(0,cos(h))),{n,peau:(u,h)=>[u*4,h*2.4,7,0]});for(const s of [-1,1]){const x=s*.040,z=-.108,m=fin?12:7,v0=A.n,i0=A.I.length,T9=[[1.18,.004,fonce],[1.05,.010,0xfff2c0],[.96,.013,0x0c1c2a],[.86,.017,0x1f9aa8],[.60,.021,0x7ff0e0],[.56,.0215,0x04060a],[0,.024,0x04060a]],r=.029;for(const [R,h,q] of T9)for(let j=0;j<=m;j++){const a=j/m*tau;A.s([x+s*h,Y+.004+R*r*sin(a),z+R*r*cos(a)],q,[0,0],[cos(a),sin(a),2,q===0xfff2c0?.7:0])}A.grille(v0,T9.length,m+1,s<0);A.lisse(v0,i0);if(fin)A.boule(x+s*.0235,Y+.014,z-.008,.0045,.0045,.0045,0xffffff,{n:5,l:3,peau:()=>[0,0,2,1]})}
  const N=fin?8:4;for(let k=0;k<10;k++){const long=k>7,a=long?(k===8?1.9:-1.9):(k+.5)*tau/8,L=long?.34:.185+.03*sin(k*2.1),pts=[];for(let i=0;i<=N;i++){const u=i/N,e=.026+(long?.050:.062)*sin(PI*u*.62)*(1+.3*sin(k*3)),q=a+.5*u*(k%2?1:-1);pts.push([e*sin(q),Y-.006+e*cos(q)*.8-.035*u*u*(long?1.6:.5),-.132-L*u+.05*u*u])}A.boyau(pts,long?u=>u>.78?.0125*sin(PI*clamp((u-.72)/.30))+.003:.0058:u=>.0135*(1-u)**.8+.0016,(u,h)=>u>.90&&!long?lum:mel9(c,cos(h)<0?clair:fonce,.35),{n:fin?5:3,bout:false,plat:long?.8:1,peau:(u,h)=>[u*9,h*2,7,u>.90&&!long?.8:0],geste:u=>g(u*(long?1.05:.8),k)})}
  const lampe=(x,y,z,r,q)=>{A.boule(x,y,z,r,r,r,q,{n:fin?6:4,l:3,peau:()=>[0,0,7,1.15],geste:[4,clamp(z)*.22,0,-1]})};for(let i=0;i<(fin?7:4);i++){const z=-.060+(fin?.046:.085)*i,r=.064*sqrt(max(.05,1-((z-.02)/.30)**2));lampe(0,Y+r*.94,z,.0085-.0006*i,lum);if(fin&&i%6)for(const s of [-1,1])lampe(s*r*.93,Y-r*.30,z+.015,.0062-.0005*i,lum2)}
  return A},
 raie(fin){
  const A=new Amas9(),nuit=0x1b2a66,bleu=0x3a56b8,clair=0xe9ecf6,or1=0xffe28a,m=fin?20:8,l=fin?9:4,Y=.05
  const av=u=>-.300+.245*u**1.22+.030*sin(PI*u)*(1-u),ar=u=>mix(.165,-.045,u**1.7)+.030*sin(PI*u*1.05),haut=(u,z)=>{const c=(z+.09)/.23;return .062*Math.exp(-((u/.26)**2))*max(0,1-c*c)**.7+.016*(1-u)**.8*max(0,1-c*c*.8)}
  for(const face of [1,-1]){const v0=A.n,i0=A.I.length;for(let i=0;i<=m;i++){const w=i/m*2-1,u=abs(w)**.9,s=Math.sign(w);for(let j=0;j<=l;j++){const v=j/l,z=mix(av(u),ar(u),v),bord1=sin(PI*clamp(v*.94+.03))**.5*(1-u**5),rive=min(1,sin(PI*clamp(v))*3.2)*(1-u**8),y=face>0?haut(u,z)*bord1+.003*rive:-.013*(1-u)*bord1-.001*rive,x=s*u*.44;A.s([x,Y+y+.030*u*u,z],face>0?mel9(mel9(nuit,bleu,clamp(.25+.6*u)),0x8fd0ff,clamp((u-.80)/.2)*.55):mel9(bleu,mel9(clair,0x9fb0dc,clamp((u-.6)/.4)*.7),ease(rive*1.4-.35)),[0,0],[x*15,z*15,3,0],[5,u*.44*2,0,-1])}}A.grille(v0,m+1,l+1,face>0);A.lisse(v0,i0)}
  const q=[];for(let i=0;i<=(fin?10:5);i++){const u=i/(fin?10:5);q.push([.018*sin(u*3.2),Y+.012-.012*u+.030*u*u,.145+.40*u])}A.boyau(q,u=>.0165*(1-u)**.8+.0022,(u,h)=>cos(h)<-.3?clair:mel9(nuit,bleu,.3+.3*u),{n:fin?8:4,peau:(u,h)=>[u*8,h*2,3,0],geste:u=>[4,u*.9,2,-1]});if(fin){for(let i=1;i<9;i++){const p=q[i];A.boyau([[p[0],p[1]+.014*(1-i/11),p[2]],[p[0],p[1]+.026*(1-i/14),p[2]+.010]],u=>.0042*(1-u)+.0005,0xcfd8f6,{n:4,bout:false,geste:()=>[4,i/10*.9,2,-1]})}
   for(const k of [7.4,8.8]){const i=floor(k),p=q[i],v0=A.n,i0=A.I.length;for(const [dz,h] of [[0,0],[.018,.030],[.044,.026],[.050,0]])for(const f of [0,1])A.s([p[0],p[1]+.004+h*f,p[2]+dz+.008*f],mel9(bleu,0x8fd0ff,f*.6),[0,0],[dz*40,f,3,0],[4,k/10*.9,2,-1]);A.grille(v0,4,2);A.lisse(v0,i0)}
   for(const s of [-1,1]){const v0=A.n,i0=A.I.length;for(let i=0;i<=4;i++)for(let j=0;j<=2;j++){const a=.25+.95*i/4,r=.030+.075*sin(PI*(.2+.7*i/4))*j/2;A.s([s*(.022+r*sin(a)),Y+.004-.004*j,.120+r*cos(a)],mel9(nuit,bleu,.4+.3*j/2),[0,0],[i*2,j*3,3,0],[5,.10*j,1,-1])}A.grille(v0,5,3,s<0);A.lisse(v0,i0)}}
  for(const s of [-1,1]){A.boule(s*.056,Y+.060,-.165,.022,.020,.026,mel9(nuit,bleu,.45),{n:fin?10:6,l:6,peau:(u,v)=>[u*3,v*6,3,0]});const x=s*.070,y=Y+.064,z=-.172,v0=A.n,i0=A.I.length,k=fin?12:7,T9=[[1.1,.002,0x0a1030],[.95,.006,or1],[.55,.009,0xfff4c8],[.5,.0092,0x05060c],[0,.0105,0x05060c]];for(const [R,h,c] of T9)for(let j=0;j<=k;j++){const a=j/k*tau,r=.0155;A.s([x+s*h,y+R*r*sin(a)+h*.5,z+R*r*cos(a)-h*.3],c,[0,0],[cos(a),sin(a),2,c===or1?.35:0])}A.grille(v0,T9.length,k+1,s<0);A.lisse(v0,i0);if(fin){A.boule(x+s*.0100,y+.010,z-.008,.0030,.0030,.0030,0xffffff,{n:5,l:3,peau:()=>[0,0,2,1]});A.boule(s*.050,Y+.050,-.128,.012,.008,.010,0x0a1030,{n:7,l:4});for(let i=0;i<4;i++)A.boyau([[s*(.040+.004*i),Y-.0135,-.105+.022*i],[s*(.066+.003*i),Y-.0125,-.112+.022*i]],()=>.0022,0x8a93bc,{n:4,bout:false})}}
  if(fin){const p=[];for(let i=0;i<=8;i++){const a=(i/8-.5)*1.9;p.push([.052*sin(a),Y-.0150,-.166-.026*cos(a)+.02])}A.boyau(p,u=>.0034+.002*sin(PI*u),0x6a4a6a,{n:5})}
  const etoile=(x,z,r,q,k)=>{const u=abs(x)/.44,y=Y+haut(u,z)*.92+.030*u*u+.0075,o=A.s([x,y+.004,z],q,[0,0],[0,0,3,k],[5,u*.88,0,-1]);for(let i=0;i<10;i++){const a=i*PI/5+x*9,R=i%2?r*.42:r;A.s([x+R*sin(a),y,z+R*cos(a)],q,[0,0],[0,0,3,k*.8],[5,u*.88,0,-1])}for(let i=0;i<10;i++)A.tri(o,o+1+i,o+1+(i+1)%10);for(let i=o;i<=o+10;i++)A.N.splice(i*3,3,0,1,0)},P=[[.0,-.215,.013],[.075,-.085,.016],[-.070,-.060,.014],[.010,.030,.017],[.165,-.055,.015],[-.170,-.075,.017],[.250,-.050,.012],[-.255,-.055,.013],[.115,.050,.012],[-.110,.060,.014],[.330,-.055,.010],[-.335,-.060,.010],[.0,.105,.011],[.205,.030,.009],[-.215,.025,.009]];P.slice(0,fin?15:7).forEach(([x,z,r],i)=>etoile(x,z,r*1.55,i%3?or1:0xfff7d8,.62))
  if(fin)for(const [a,b] of [[0,1],[0,2],[1,3],[2,3],[1,4],[2,5],[4,6],[5,7],[3,8],[3,9],[6,10],[7,11]]){const p=P[a],q=P[b],pts=[0,.5,1].map(t=>{const x=mix(p[0],q[0],t),z=mix(p[1],q[1],t),u=abs(x)/.44;return [x,Y+haut(u,z)*.92+.030*u*u+.0058,z]}),v0=A.n,i0=A.I.length,L=hypot(q[0]-p[0],q[1]-p[1]),nx=-(q[1]-p[1])/L*.0020,nz=(q[0]-p[0])/L*.0020;for(const e of pts)for(const s of [-1,1])A.s([e[0]+s*nx,e[1],e[2]+s*nz],0x9fc4ff,[0,0],[0,0,3,.30],[5,abs(e[0])*2,0,-1]);A.grille(v0,3,2);for(let i=v0;i<A.n;i++)A.N.splice(i*3,3,0,1,0)}
  return A},
 botte(fin){
  const A=new Amas9(),cuir=0x6a4630,fonce=0x3a2418,clair=0x9a7048,n=fin?14:8,cu=(s=8)=>(u,h)=>[u*s,h*2.2,6,0]
  {const R=[[0,.350,.055,.074,.082,0],[0,.338,.055,.082,.090,0],[0,.322,.055,.076,.084,0],[0,.250,.058,.069,.078,0],[0,.180,.060,.066,.078,0],[0,.130,.052,.069,.086,.10],[0,.096,.030,.072,.098,.45],[0,.074,-.010,.072,.088,.95],[0,.060,-.062,.070,.066,1.25],[0,.050,-.110,.068,.054,1.42],[0,.046,-.150,.056,.045,1.5],[0,.044,-.180,.034,.030,1.55],[0,.043,-.192,.004,.004,1.57]],v0=A.n,i0=A.I.length;R.forEach(([x,y,z,w,d,a],i)=>{for(let j=0;j<=n;j++){const h=j/n*tau,p=d*cos(h),pli=i>2&&i<8?.0035*sin(y*150+cos(h)*3):0,Yp=y-p*sin(a),Zp=z+p*cos(a);A.s([x+(w+pli)*sin(h)*(i===1?1:1),max(.014,Yp),Zp+(i===3?.004*sin(h*2):0)],i<3?mel9(clair,cuir,.35):mel9(cuir,fonce,clamp(.15+.35*sin(y*60+h*2)*.5+(y<.05?.35:0))),[0,0],[i*2.2,h*2.6,6,0])}});A.grille(v0,R.length,n+1);A.lisse(v0,i0);A.boyau([[0,.349,.055],[0,.20,.058]],[.070,.052],0x140c0a,{n,plat:1.1,peau:()=>[-1,0,6,0],haut:[0,0,1]})}
  {const l=fin?12:6,v0=A.n,i0=A.I.length;for(const k of [0,1,2,3])for(let i=0;i<=l;i++){const u=i/l,z=mix(.128,-.196,u),w=(.056+.018*sin(PI*clamp(u*1.15-.1))-.030*ease((u-.82)/.18))*(k===1||k===2?1:-1),y=(k>1?-.010:.012)-.034*ease((u-.52)/.48)+(u>.52?.0:0);A.s([w,y,z],k>1?0x2a1c16:0x5a4030,[0,0],[u*12,k*2,6,0])}for(const [a,b] of [[0,1],[1,2],[2,3],[3,0]])for(let i=0;i<l;i++){const p=v0+a*(l+1)+i,q=v0+b*(l+1)+i;A.tri(p,p+1,q);A.tri(q,p+1,q+1)}A.lisse(v0,i0,false);A.boule(0,-.014,.092,.056,.020,.046,0x3a2a20,{n:fin?12:7,l:5,peau:cu(3)});if(fin)for(let i=0;i<6;i++)for(const s of [-1,1])A.boyau([[s*(.050-.004*i),-.018,-.050-.024*i],[s*(.050-.004*i),-.001+.003*(i%2),-.050-.024*i]],u=>.0028*(1-.7*u),0xb8bcc4,{n:4,bout:false,peau:()=>[0,0,5,0]})}
  A.boule(.020,.052,-.184,.019,.017,.022,0xf0b090,{n:9,l:6});if(fin){A.boule(.020,.064,-.196,.009,.004,.008,0xffe2d2,{n:7,l:4});for(const s of [-1,1])for(let i=0;i<4;i++){const y=.132+.046*i,z=-.022+.004*i;A.boule(s*.026,y,z-.004,.0065,.0065,.004,0xd8a040,{n:7,l:4,peau:()=>[0,0,5,0]});if(i<3)A.boyau([[s*.026,y,z-.008],[0,y+.023,z-.016],[-s*.026,y+.046,z-.008]],()=>.0040,0xd9c49a,{n:5,peau:cu(20)})}
   A.boyau([[.026,.270,-.018],[.052,.262,-.046],[.060,.215,-.052],[.050,.176,-.060]],()=>.0040,0xd9c49a,{n:5,peau:cu(20),geste:u=>[4,u*.7,1,-1]});const v0=A.n,i0=A.I.length;for(let i=0;i<=3;i++)for(let j=0;j<=3;j++){const h=1.15+.62*j/3,y=.185+.062*i/3;A.s([.0705*sin(h),y,.059+.080*cos(h)],mel9(0x8a5a6a,0xa87080,(i+j)%2),[0,0],[i*3,j*3,6,0])}A.grille(v0,4,4);A.lisse(v0,i0)
   for(const [x,y,z,r] of [[-.066,.150,.040,.011],[-.070,.128,.062,.008],[-.064,.168,.066,.009],[.060,.070,.020,.008]]){A.boyau([[x,y,z],[x*1.16,y+.002,z]],[r,r*.45],0xe6ded0,{n:7,bout:false,peau:(u,h)=>[u*3,h*3,4,0]});A.boule(x*1.15,y+.002,z,r*.18,r*.42,r*.42,0x2a2028,{n:6,l:4})}
   for(let k=0;k<4;k++){const pts=[];for(let i=0;i<=6;i++){const u=i/6;pts.push([-.030+.018*k+.020*sin(u*5+k),.352-.020*u-.30*u*u*(.6+.12*k)+.03*sin(PI*u),-.020-.050*sin(PI*u*.6)-.010*k])}A.boyau(pts,u=>.0115*sin(PI*(.12+.80*u))+.0015,mel9(0x3f7a34,0x8fb84a,.3*k),{n:4,bout:false,plat:.22,haut:[1,0,0],peau:(u,h)=>[u*8,h,3,0],geste:u=>[4,u,k,-1]})}
   {const s=[];for(let i=0;i<=17;i++){const u=i/17,a=u*tau*2.2,r=.030*(1-u)**1.1;s.push([.030+r*cos(a),.362+.028*u,.070+r*sin(a)])}A.boyau(s,u=>.0195*(1-u)**.9+.0012,u=>mel9(0xe0a860,0x8a4a30,.5+.5*sin(u*46)),{n:6,peau:(u,h)=>[u*9,h*2,4,0]});for(const q of [-1,1]){A.boyau([[.012+q*.008,.360,.040],[.004+q*.012,.384,.026]],()=>.0032,0xf0c8a0,{n:5});A.boule(.004+q*.012,.388,.024,.0070,.0070,.0070,0xffffff,{n:7,l:5,peau:()=>[0,0,2,0]});A.boule(.004+q*.012,.389,.0182,.0036,.0036,.0026,0x08080c,{n:6,l:4,peau:()=>[0,0,2,0]})}}}
  return A}
});
for(const [k,L] of [['homard',.62],['poulpe',.52],['calmar',.72],['raie',.86],['botte',.44]])sculpteurs9[k].L=L
Object.assign(sculpteurs9,{
 crabe(fin){
  const A=new Amas9(),c=0xd4532c,f=0x8e2a1c,os=0xf6d2a4,n=fin?14:8,cap=(s,a)=>(u,h)=>[u*s,h*a,4,0],Y=.055
  {const v0=A.n,i0=A.I.length,R=[[.000,.02,.036],[.35,.55,.034],[.70,.86,.024],[.92,.985,.010],[1,1,.0],[.94,.96,-.010],[.6,.7,-.020],[0,.02,-.022]];for(const [,k,y] of R)for(let j=0;j<=n;j++){const a=j/n*tau,C=cos(a),x=.112*k*Math.sign(sin(a))*abs(sin(a))**.8,z=.078*k*(C>0?C*.86:C),bosse=y>0?.004*sin(a*3+.5)*k:0;A.s([x,Y+y+bosse,z],y<-.005?os:mel9(c,f,clamp(.75*k-.25)+.12*sin(a*5)),[0,0],[k*5,a*3,4,0])}A.grille(v0,R.length,n+1);A.lisse(v0,i0)}
  for(const s of [-1,1]){for(let i=0;i<4;i++){const z=-.030+.026*i,w=.052-.004*abs(i-1.5),K=[[s*.092,Y-.004,z],[s*(.092+w),Y+.026,z+(i-1.2)*.020],[s*(.092+w*1.9),Y-.012,z+(i-1.2)*.034],[s*(.092+w*2.2),.002,z+(i-1.2)*.040]];A.boyau(K,[.011,.010,.0075,.0014],u=>u>.8?f:mel9(c,os,.12*u),{n:fin?5:3,bout:false,plat:.7,peau:cap(5,2),geste:u=>[6,.022*u*u,i*1.4+s,-1]})}
   A.boyau([[s*.072,Y,-.052],[s*.112,Y+.010,-.080],[s*.098,Y+.008,-.112]],[.015,.017,.013],c,{n:fin?6:4,peau:cap(4,2)});const gros=s<0?1.15:.95;for(const [d,k] of [[0,c],[1,mel9(c,f,.4)]]){const pts=d?[[s*.082,Y+.020,-.128],[s*.066,Y+.022,-.158],[s*.052,Y+.014,-.180]]:[[s*.100,Y+.008,-.108],[s*.094,Y+.004,-.140],[s*.068,Y+.002,-.172],[s*.050,Y+.004,-.186]];A.boyau(pts,d?[.012*gros,.010*gros,.0014]:[.016*gros,.026*gros,.015*gros,.0014],u=>u>.8?0x2a1a16:k,{n:fin?7:4,bout:false,plat:.72,peau:cap(4,2),geste:u=>[6,.012*u,s*2+d,-1]})}
   A.boyau([[s*.020,Y+.020,-.070],[s*.026,Y+.036,-.082]],()=>.0045,c,{n:4,bout:false});A.boule(s*.026,Y+.041,-.083,.0085,.0085,.0085,0x0a0a0e,{n:fin?7:5,l:fin?5:3,peau:(u,v)=>[cos(v*tau),sin(v*tau),2,0]})}
  return A},
 etoile(fin){
  const A=new Amas9(),c=0xe2572b,f=0xa82c2a,clair=0xffc08a,m=fin?40:20,l=fin?5:3,v0=A.n,i0=A.I.length;for(const face of [1,-1])for(let i=0;i<=l;i++)for(let j=0;j<=m;j++){const a=j/m*tau,k=abs(((a/tau*5)%1)-.5)*2,R=mix(.040,.135,k**2.4)*(1+.05*sin(a*2+1)),u=i/l,r=R*u,h=face>0?.026*(1-u*.72)*sqrt(max(0,1-u*u*.98))*(.55+.45*k)+.004:0,p=.010*sin(a*2.5)*u*u;A.s([r*sin(a),.004+h+(face>0?p*k:p*k*.6),r*cos(a)],face>0?mel9(mel9(c,f,u*.35),clair,k>.86&&u>.15?.55:.05):clair,[0,0],[u*7,a*6,3,0])}
  A.grille(v0,l+1,m+1);A.grille(v0+(l+1)*(m+1),l+1,m+1,true);A.lisse(v0,i0);if(fin)for(let i=0;i<5;i++)for(let k=1;k<5;k++){const a=i/5*tau,r=.022*k+.012;A.boule(r*sin(a),.030-.0042*k,r*cos(a),.0042,.0034,.0042,clair,{n:5,l:2})}return A},
 coquille(fin){
  const A=new Amas9(),c=0xf0a890,clair=0xfff0e0,f=0xb8584a,m=fin?26:12,l=fin?6:3;for(const face of [1,-1]){const v0=A.n,i0=A.I.length;for(let i=0;i<=l;i++)for(let j=0;j<=m;j++){const u=i/l,w=j/m*2-1,a=w*1.15,R=.098*(1-.10*w*w),r=.010+(R-.010)*u,cote=.0036*Math.cos(j/m*PI*(fin?13:6)*2)*u;A.s([r*sin(a),.012+face*(.026*sin(PI*min(1,.12+u*.88))*(1-.35*w*w)+cote),.045-r*cos(a)],face>0?mel9(mel9(c,clair,.5+.5*sin(u*17)),f,.30*(1-u)):clair,[0,0],[u*5,w*6,4,0])}A.grille(v0,l+1,m+1,face>0);A.lisse(v0,i0)}
  A.boyau([[-.034,.012,.044],[0,.014,.050],[.034,.012,.044]],[.006,.011,.006],mel9(c,f,.4),{n:5});return A},
 moule(fin){const A=new Amas9(),n=fin?9:6;for(const f of [-1,1]){const v0=A.n,i0=A.I.length,l=fin?5:3;for(let i=0;i<=l;i++)for(let j=0;j<=n;j++){const u=i/l,a=j/n*tau,z=.052*cos(a)+.004,w=.026*sin(a)*(1+.35*cos(a)),k=sqrt(max(0,1-u*u));A.s([f*(.0006+.015*k),w*u+.018,z*u],mel9(0x1d2740,0x5a6a9a,.45*k*(.5+.5*sin(u*14))),[0,0],[u*6,a*2.4,3,0])}A.grille(v0,l+1,n+1,f>0);A.lisse(v0,i0)}return A},
 sole(fin){
  const A=new Amas9(),c=0x9a7446,f=0x5a4028,clair=0xd9b27c,m=fin?24:10,l=fin?4:2,W=z=>.112*sin(PI*clamp((z+.235)/.43))**.62*(1-.25*clamp(z/.2));for(const face of [1,-1]){const v0=A.n,i0=A.I.length;for(let i=0;i<=m;i++)for(let j=0;j<=l*2;j++){const z=mix(-.230,.190,i/m),v=j/l-1,w=W(z)+.0006;A.s([v*w,.010+face*.0125*sqrt(max(0,1-v*v)),z],face>0?mel9(mel9(c,f,clamp(sin(z*61+v*7)*sin(v*9+z*37)*.9)),clair,clamp(sin(z*97-v*13)*.6-.25)):0xf3ead8,[0,0],[z*70,v*7,3,0])}A.grille(v0,m+1,l*2+1,face<0);A.lisse(v0,i0)}
  for(const s of [-1,1]){const v0=A.n,i0=A.I.length;for(let i=0;i<=m;i++){const z=mix(-.190,.180,i/m),w=W(z),h=.026*sin(PI*i/m)**.5;for(const k of [0,1])A.s([s*(w-.004+h*k),.010+.002*sin(i*2.2)*k,z+.010*k],mel9(c,f,.2+.5*k),[0,0],[i,k*3,3,0],[5,.04*k,s,-1])}A.grille(v0,m+1,2,s<0);A.lisse(v0,i0)}
  {const v0=A.n,i0=A.I.length;for(let i=0;i<=6;i++){const a=(i/6-.5)*1.5;A.s([.020*(i/3-1),.010,.186],c,[0,0],[0,i,3,0]);A.s([.075*sin(a),.010+.003*(i%2),.196+.062*cos(a)],f,[0,0],[3,i,3,0])}A.grille(v0,7,2,true);A.lisse(v0,i0)}
  for(const [x,z] of [[-.030,-.175],[.012,-.168]]){A.boule(x,.026,z,.014,.010,.014,mel9(c,clair,.3),{n:fin?8:5,l:4});A.boule(x,.0335,z-.002,.0082,.0052,.0082,0xe8c860,{n:fin?8:5,l:3,peau:()=>[0,0,2,0]});A.boule(x,.0372,z-.003,.0045,.0025,.0045,0x06060a,{n:6,l:3,peau:()=>[0,0,2,0]})}
  return A}
});
for(const [k,L] of [['crabe',.27],['etoile',.27],['coquille',.10],['moule',.105],['sole',.49]])sculpteurs9[k].L=L
//@@ logis.js
'use strict'
const rooms={};let roomNow=null,veiled=false
let veil=fn=>{
 const o=$('#veil');if(typeof setTimeout!=='function'||!o?.classList||typeof o.append!=='function'){fn();return}
 veiled=true;o.classList.add('on');setTimeout(()=>{fn();setTimeout(()=>{o.classList.remove('on');veiled=false},90)},230)
}
function salle(k,o,furnish,wallDeco={}){
 const r=rooms[k]={k,walls:[],...o,x0:o.x-o.w/2,x1:o.x+o.w/2,z0:o.z-o.d/2,z1:o.z+o.d/2};quarter=k
 zones.push({k,x0:r.x0+.55,x1:r.x1-.55,z0:r.z0+.55,z1:r.z1-.55,m:9,room:true,name:o.name})
 if(!o.chez)chantier(M=>{M.box(o.x,-.16,o.z,o.w+.5,.32,o.d+.5,0x3a2620,11);const n=Math.round(o.d/.62);for(let i=0;i<n;i++)M.box(o.x,-.02,r.z0+(i+.5)*o.d/n,o.w,.06,o.d/n-.025,mixColor(o.floor,0x3a2018,.08+.1*((i*7)%3)),11,{fade:.9});M.at(o.x,0,o.z,0,()=>furnish(M,r))},{cast:true})
 ;(o.chez?[]:[['nord',0,1,0,o.w],['sud',0,-1,PI,o.w],['ouest',-1,0,-PI/2,o.d],['est',1,0,PI/2,o.d]]).forEach(([name,nx,nz,ry,len])=>works.push(()=>{
  const M=new Mason();M.at(o.x+nx*o.w/2,0,o.z+nz*o.d/2,ry,()=>{
   parois(M,o,len,name==='sud')
   wallDeco[name]?.(M,len,r)})
  const m=M.build(town,{cast:false});m.userData.face=[nx,nz];r.walls.push(m);if(name==='sud')battantDeSalle(r,m,o)}))
 doors.push({id:'sortir',name:'Sortir',x:o.x,z:r.z0+.6,reach:.95,facing:0,inside:true,open:()=>sort()})
 return r
}
const inRoom=(k,x,z)=>({x:rooms[k].x+x,z:rooms[k].z+z})
function enterRoom(k){
 veil(()=>{
  if(!roam.active||roomNow)return
  const r=rooms[k];hush();dismount(a,true);r.back={x:here.x,z:here.z};roomNow=r;goal=null;const q=arrive(r),w=toWorld(q.x,q.z);a.x=w.x;a.z=w.z;a.h=gateAngle+PI;a.floor=0;for(const l of a.legs){l.px=null;l.swing=null}
  here=q;yaw=gateAngle+PI;pitch=.42;zoom=r.zoom||7.6;reach=zoom;kept=null;backdrop.visible=false;r.sky=world.background;world.background=new T.Color(0x120c14);lens.dusk=.5;lens.night=0;lens.indoor=1;seen='';r.enter?.(r);say(r.name,1.8);tone(294,440,.3,'triangle',.05);signal('room',{k});hudKey=''
 })
}
function leaveRoom(now){
 const r=roomNow;if(!r)return
 const go=()=>{if(roomNow!==r)return;roomNow=null;backdrop.visible=true;world.background=r.sky;lens.indoor=0;const p=ressort(r),w=toWorld(p.x,p.z);a.x=w.x;a.z=w.z;a.h=gateAngle+p.h;a.floor=0;for(const l of a.legs){l.px=null;l.swing=null}here={x:p.x,z:p.z};yaw=gateAngle+p.vue;pitch=.16;zoom=7.06;reach=4;kept=null;seen='';hudKey='';const [k,n]=moodGoal();lens.dusk=k;lens.night=n}
 if(now===true)go();else veil(go)
}
function drawRoom(){
 const r=roomNow;if(!r)return;const c=toTown(camera.position.x,camera.position.z)
 for(const m of r.hung?[...r.walls,...r.hung]:r.walls){const [nx,nz]=m.userData.face;m.visible=(c.x-r.x)*nx+(c.z-r.z)*nz<(nx?r.w:r.d)/2-.1}
 for(const f of r.flames||[])f.children.forEach((m,i)=>{m.scale.set(1+.16*sin(t*9+i*2),.8+.3*abs(sin(t*7.3+i*1.7)),1+.16*sin(t*8+i));m.rotation.y=t*(1+i*.3)})
 if(!R.software)r.lights.forEach(([x,y,z,power,flick],i)=>{const p=i?b:a,l=p.accents.lamp;p.root.updateWorldMatrix(true,false);const q=toWorld(r.x+x,r.z+z);l.position.copy(p.root.worldToLocal(V(q.x,y,q.z)));l.distance=13;l.decay=2;l.intensity=power*(flick?1+.13*sin(t*11)+.08*sin(t*17.3):1)})
}
let stool=(M,x,z,c=0xa9713f)=>{M.at(x,0,z,x,()=>{M.cyl(0,.46,0,.2,.2,.07,c,11,12);for(let i=0;i<3;i++){const h=i*2.1;M.cyl(.12*sin(h),.237,.12*cos(h),.03,.025,.46,oak,3,5,{rx:-.12*cos(h),rz:.12*sin(h)})}})}
let trestle=(M,x,z,len,turn=0)=>M.at(x,0,z,turn,()=>{M.box(0,.76,0,len,.09,.86,0xb07a45,11);for(const s of [-1,1]){M.box(s*(len/2-.3),.38,0,.12,.72,.7,oak,3);M.box(0,.44,s*.82,len*.94,.07,.32,0x9a6236,11);for(const q of [-1,1])M.box(q*(len/2-.35),.2,s*.82,.09,.42,.26,oak,3)}})
const mug=(M,x,y,z)=>{M.cyl(x,y+.08,z,.055,.06,.16,0xb98350,3,9);M.lathe(x,y+.03,z,[[.058,0],[.062,.015],[.058,.03]],iron,0,9);M.ball(x,y+.165,z,.055,.03,.055,0xfff4dc,0,8);M.lathe(x+.075,y+.08,z,[[.03,-.01],[.042,0],[.03,.01]],0xb98350,0,8,{rx:PI/2})}
const candle=(M,x,y,z)=>{M.cyl(x,y+.06,z,.026,.026,.12,0xfff4dc,0,7);M.ball(x,y+.155,z,.016,.038,.016,0xffa94a,0,6,{glow:-1.5})}
const inn=salle('taverne',{name:'Au Rival Éternel',x:-150,z:60,w:12,d:9,h:3.6,floor:0xa06a3c,wall:0xf0d6a4,wood:0x7a4a2c,porte:{w:1.24,h:2.4,arc:true,c:0xa03c33},zoom:8,lights:[[-3.4,1.15,2.65,11.5,true],[1.6,2.7,-.2,15]],enter:hangShields},(M,r)=>{
 craft.zinc(M)
 trestle(M,-2.6,-.2,2.7,.06);trestle(M,2.2,-1.5,2.5,-.08);for(const [x,z] of [[-3.4,-.35],[-2.2,.05],[-1.7,-.4],[1.5,-1.3],[2.8,-1.75]])mug(M,x,.8,z);candle(M,-2.8,.8,.02);candle(M,2.2,.8,-1.5);M.box(-2.9,.82,-.3,.46,.03,.46,0xe9cf9c,0);for(let i=0;i<9;i++)M.cyl(-3.05+(i%3)*.15,.845,-.45+floor(i/3)*.15,.03,.03,.02,i%2?0x2a2430:0xf6ead0,0,8)
 for(const [x,z] of [[.9,.7],[-.6,-2.6],[4.6,-.4]])stool(M,x,z)
 craft.barrel(M,4.2,-2.9,1.02,0);M.cyl(4.2,.93,-2.9,.45,.45,.07,0xc08a50,11,18)
 rond8(M,-3.4,1.9,1.35,[0x8a2f2f,0xe0b45a,0x8a2f2f],{ep:.036,pas:.18});craft.barrel(M,-5.3,3.7,1,0);craft.barrel(M,-5.35,2.8,.9,0);craft.sack(M,-5.2,-3.7,0xd9bf8e,1,0);craft.sack(M,-4.6,-3.9,0xcbb083,.9,0);craft.crate(M,5.3,-3.7,.7,0,.2)
 M.box(.4,3.5,0,11.7,.26,.3,oak,3);craft.lustre(M,.4,2.72,0,.84,8);craft.estrade(M,3.45,2.87,4.4,1.22,.262,5,0x9a6a40,dice(31))
},{nord:(M,L)=>{craft.banner(M,3.4-6.8,3.05,.9,1.0,0x1f4d9c,m=>craft.sun(m,.5))},
 est:(M,L)=>{const r=dice(6);craft.window(M,-1.6,2.0,1.1,1.3,r,{lit:true})},
 sud:(M,L)=>{const r=dice(8);for(const s of [-1,1])craft.window(M,s*3.2,2.0,1.2,1.3,r,{lit:true})}})
cheminee(inn,-3.4)
let shieldWall=null
function hangShields(){
 if(shieldWall){town.remove(shieldWall);shieldWall.traverse(m=>m.geometry?.dispose())}
 shieldWall=group(town,inn.x-6,0,inn.z);shieldWall.rotation.y=-PI/2;shieldWall.userData={q:'taverne',face:[-1,0]};inn.hung=[shieldWall];const M=new Mason();M.box(0,3.12,-.06,6.1,.09,.12,oak,3)
 Object.keys(champions).forEach((k,i)=>{const c=wares.cape.items[champions[k].look.cape],x=(i-3)*.86,y=i%2?1.72:2.42,won=laurels.vaincus.includes(k),q=.31,shape=(s,z)=>[[-q*s,.38*s,z],[q*s,.38*s,z],[q*s,-.05*s,z],[q*.62*s,-.3*s,z],[0,-.46*s,z],[-q*.62*s,-.3*s,z],[-q*s,-.05*s,z]].reverse().map(([a1,b1,d])=>[x+a1,y+b1,d])
  M.sheet(shape(1.12,-.07),won?0xffc83c:0x5a4a44,0);M.sheet(shape(1,-.09),c.main,9);const half=shape(1,-.1),two=c.second??c.hem;M.sheet([[x,y+.38,-.1],[x-q,y+.38,-.1],[x-q,y-.05,-.1],[x-q*.62,y-.3,-.1],[x,y-.46,-.1]].reverse(),two,9,{single:true});M.sheet([[x,y+.38,-.1],[x-q,y+.38,-.1],[x-q,y-.05,-.1],[x-q*.62,y-.3,-.1],[x,y-.46,-.1]],two,9,{single:true});M.ball(x,y,-.13,.07,.07,.05,won?0xffc83c:0x8a8494,4,10);M.box(x,y-.6,-.05,.6,.12,.04,0xb98350,3)
  if(won)for(const s of [-1,1]){M.sheet([[x+s*.03,y-.42,-.15],[x+s*.2,y-.34,-.16],[x+s*.2,y-.5,-.16]],0xffd95a,9);M.sheet([[x+s*.02,y-.45,-.15],[x+s*.1,y-.46,-.15],[x+s*.17,y-.78,-.14,.01],[x+s*.07,y-.8,-.14,.01]],0xffd95a,9)}})
 M.build(shieldWall)
}
for(const [x,z,w,d] of [[3.1,2.1,4.9,1.0],[.95,2.9,.8,1.7],[-2.6,-.2,2.8,2.1],[2.2,-1.5,2.6,2.1],[-3.4,4.1,2.6,1.0]])wall(inn.x+x,inn.z+z,w,d,false)
for(const [x,z,q] of [[4.2,-2.9,.5],[-5.3,3.3,.6],[-5,-3.8,.6],[5.3,-3.7,.5],[.9,.7,.22],[-.6,-2.6,.22],[4.6,-.4,.22]])post(inn.x+x,inn.z+z,q)
for(const c of [
 {id:'ondine',name:'Ondine',job:'tavernière',at:[inn.x+2.6,inn.z+2.95],turn:0,do:'attend',keeps:true,spec:{skin:skins[3],hair:hairs[1],style:'chignon',top:0xf6ead0,robe:0x9a3a3a,trim:0xf6c244,apron:0xf6ead0,scarf:0x2f8f6a,belly:.03,laugh:true},lines:['Ici, le perdant paie la première tournée de jus de pomme.','Le nom de la maison ? C\u2019est le rival qui l\u2019a choisi. Il s\u2019est assis là, et il a attendu.']},
 {id:'groslouis',name:'Gros-Louis',job:'débardeur',at:[inn.x+4.95,inn.z-2.9],turn:PI/2,do:'bras',spec:{skin:skins[1],hair:hairs[0],style:'chauve',beard:'pleine',top:0xb52a2a,low:0x3a3f55,belly:.1,boots:true,frown:.26},lines:['Je décharge douze tonneaux à l\u2019heure. Et toi ?']},
 {id:'pernelle',name:'Pernelle',job:'charpentière',at:[inn.x-3.1,inn.z+.62],turn:0,do:'assis',spec:{skin:skins[4],hair:hairs[4],style:'tresses',top:0x2f7391,low:0x5a4a33,sit:true,hat:'fichu',hatColor:0xe0702f},lines:['La charpente de l\u2019arène, c\u2019est moi. Les tonneaux qui la frappent, c\u2019est toi.','J\u2019ai monté un pont au milieu du sable. Pour l\u2019essayer, vois le tableau de la place.','Une bonne table se juge au bruit des chopes.']},
 {id:'tibere',name:'Tibère',job:'chroniqueur',at:[inn.x+2.7,inn.z-2.32],turn:PI,do:'assis',spec:{skin:skins[0],hair:0xb9b4ae,style:'court',beard:'longue',beardColor:0xb9b4ae,top:0x5a3a6a,low:0x3a3f55,trim:0xf6c244,sit:true,hat:'beret',hatColor:0x2a2430},lines:['J\u2019écris l\u2019histoire du Tournoi. Il me manque la fin.','Le Loup n\u2019a jamais dit son nom. On dit qu\u2019il l\u2019a perdu aux mérelles.']}])lodge(c)
works.push(()=>{const g=group(town,inn.x-2.2,0,inn.z+2.4),q=petMesh('chat',g);q.gait.uGait.value.set(0,0,.15,0);g.rotation.y=2.4;g.scale.setScalar(1.1)})
function rumor(){
 const left=feathers.map((p,i)=>[p,i]).filter(([,i])=>!treasure.includes(i));if(!left.length)return ['Tu as trouvé toutes les plumes ? Alors c\u2019est toi, la rumeur.',null]
 const [p,i]=left[floor(rand()*left.length)],z=zones.find(z=>inside(z,...p,.6))||{name:'la vieille ville'};return ['On a vu briller une plume d\u2019or. Du côté de : '+z.name+'. Tu n\u2019as rien entendu de moi.',{name:'une plume d\u2019or',x:p[0],z:p[1]}]
}
doors.push({id:'comptoir',name:'Commander',...inRoom('taverne',2.6,.95),facing:0,inside:true,open(){
 const n=folk.find(n=>n.id==='ondine');speak('Ondine, tavernière','Qu\u2019est-ce que je te sers, champion ?',[['Une rumeur',()=>{const [text,to]=rumor();speak('Ondine, tavernière',text,to?[['J\u2019y vais',()=>{leaveRoom();pendingGoal=to}],['Plus tard',hush]]:[['Santé !',hush]],n)}],['Un jus de pomme · 2',()=>{if(purse.coins<2){speak('Ondine, tavernière','Reviens avec deux pièces. Le jus attendra.',[['Entendu',hush]],n);return}purse.coins-=2;savePurse();hudKey='';a.cheerful=6;a.salute=1.1;coinSound();speak('Ondine, tavernière','Pressé de ce matin. À ta santé !',[['Santé !',hush]],n)}]],n)}})
doors.push({id:'bras',name:'Bras de fer',...inRoom('taverne',3.25,-2.9),facing:0,inside:true,open:goWrestle})
doors.push({id:'mur',name:'Mur des champions',...inRoom('taverne',-5.0,.3),facing:0,inside:true,open(){openSheet({id:'tournoi',name:'Mur des champions',who:'Tibère',tabs:['tournoi'],say:'Chaque écu porte un nom. Le ruban d\u2019or dit que tu l\u2019as battu.',facing:0})}})
let pendingGoal=null
function goWrestle(){
 const level3=strength,n=folk.find(n=>n.id==='groslouis'),force=[.2,.29,.38][level3],w=toWorld(inn.x+3.42,inn.z-2.9);hush();a.x=w.x;a.z=w.z;a.h=gateAngle-PI/2
 const C=toWorld(inn.x+3.47,inn.z-2.985),vM=V(),vT=V(),viser=p=>{const m=clamp(p.mv,-1,1),r=p.over?0:.006*sin(t*37)+.004*sin(t*23);p.M=[inn.x+4.21-.05*max(0,m),1.27-.225*m*m+r,inn.z-2.9-(m>0?.30:.24)*m+r];const q=toWorld(p.M[0],p.M[2]);vM.set(q.x,p.M[1],q.z);const e=toWorld(inn.x+3.90,inn.z-3.15);vT.set(e.x,.985,e.z)}
 pastime={kind:'bras',label:'Pousser',time:0,m:0,mv:0,beat:0,M:null,main:vM,table:vT,shot:{yaw:gateAngle+.16,zoom:3.5,pitch:.13,k:5,x:0,z:0,y:.05},step(d){
   const p=pastime,e=ease(clamp(p.time/.5));p.time+=d;a.v=0;a.x=mix(w.x,C.x,e);a.z=mix(w.z,C.z,e);a.h+=angleDiff(gateAngle-PI/2,a.h)*min(1,d*8);if(!p.over){p.m-=force*d*(1+.35*sin(p.time*1.7));p.beat=max(0,p.beat-d*3);if(abs(p.m)>=1)finishBras(p.m>0)}
   p.mv+=(clamp(p.m,-1,1)-p.mv)*(1-Math.exp(-d*(p.over?12:9)));viser(p);const f=toWorld(inn.x+4.12,inn.z-2.9);p.shot.x=f.x-a.x;p.shot.z=f.z-a.z
   const c=a.mise9??={},k=p.over?0:.012*sin(t*29);c.rx=(-.15-.07*p.beat)*e+k;c.ry=(.30+.12*p.mv)*e;c.rz=-.10*p.mv*e;c.tx=(.10+.05*p.beat)*e;c.ty=-.22*e;c.pz=-.03*e;a.mine9=p.over?p.m>0?'sourire':'aie':p.time>.35?'dents':null
   n.tug=-p.mv;el('#lance',o=>{o.style.setProperty('--at',(50+sin(p.time*(3.4+level3*.7))*46).toFixed(1)+'%');o.style.setProperty('--haul',((p.m+1)/2).toFixed(3))})},
  key(k){const p=pastime;if(k==='leave'){p.end();return}if(p.over){hush();p.end();goWrestle();return}const e=abs(sin(p.time*(3.4+level3*.7)));if(p.beat>.25)return;p.beat=1;if(e<.3){p.m+=e<.12?.3:.19;tone(330+200*p.m,440+200*p.m,.09,'triangle',.08);a.flash=.05;lens.fov=-.5}else{p.m-=.07;foley(500,240,.08,.1)}},
  end(){el('#lance',o=>{o.hidden=true;o.classList.remove('bras')});a.pose=a.mise9=a.mine9=null;n.tug=0;pastime=null;hush();hudKey=''},pose:(A,B)=>{const p=pastime;if(!p?.M)return;const e=ease(clamp(p.time/.5));A.lerp(a.body.worldToLocal(vL9.copy(vT)),e);B.lerp(a.body.worldToLocal(vL9.copy(vM)),e)}}
 viser(pastime);const vL9=V();a.pose=pastime.pose;el('#lance',o=>{o.hidden=false;o.classList.add('bras')});say('Pousse quand l\u2019aiguille passe sur l\u2019or',3);hudKey=''
 const finishBras=won=>{const p=pastime;p.over=true;p.label='Encore';hudKey='';foley(190,80,.16,.22);if(won){const pay=[6,9,12][level3];strength=min(2,level3+1);keep.set('bras',strength);purse.coins+=pay;savePurse();coinSound();a.cheerful=3;cheer(.5);speak('Gros-Louis, débardeur',(level3<2?'Bon. D\u2019accord. La prochaine fois, je ne te laisse pas gagner.':'Deux fois ? Tu as mangé quoi ce matin ?')+'\n+'+pay+' pièces',[['Encore',()=>pastime?.key('act')],['Merci du jeu',()=>pastime?.end()]])}
  else speak('Gros-Louis, débardeur','Ha ! La mer m\u2019a fait des bras plus gros que ton heaume.',[['Revanche',()=>pastime?.key('act')],['J\u2019abandonne',()=>pastime?.end()]])}
}
const offsetTo=(x,z)=>{const w=toWorld(x,z);return {x:w.x-a.x,z:w.z-a.z}}
const furnishings={
 plante:{name:'Oranger en pot',price:50,at:[2.95,-2.95],block:.36,make:M=>{M.lathe(0,0,0,[[.24,0],[.32,.3],[.36,.42],[.3,.43]],0xb9603c,0,14);M.cyl(0,.72,0,.05,.04,.7,0x7a5236,3,7);for(const [x,y,z,q] of [[0,1.35,0,.4],[.2,1.15,.1,.28],[-.2,1.2,-.1,.3]])futaie.boule(M,x,y,z,q,q*.9,q,0x5f8f3f,11);for(let i=0;i<9;i++)M.ball(.36*sin(i*2.4),1.05+.07*i,.36*cos(i*2.4),.06,.06,.06,0xff9a2e,0,7)}},
 tapisserie:{name:'Tapisserie du Premier-Duel',price:80,side:-PI/2,at:[-4.44,-2.7],make:M=>{M.sheet([[.85,-1.0,0,.012],[-.85,-1.0,0,.012],[-.85,.6,0],[.85,.6,0]],0x1f4d9c,9);M.sheet([[.76,-.92,-.012,.012],[-.76,-.92,-.012,.012],[-.76,.52,-.012],[.76,.52,-.012]],0xf0dcae,9);for(const [s,c] of [[-1,0x1f4d9c],[1,0xc52323]]){M.ball(s*.36,-.02,-.03,.17,.17,.02,c,0,12);M.box(s*.36,-.42,-.03,.3,.5,.02,c);M.box(s*.12,-.3,-.04,.06,.7,.02,0xd6e2f0,0,{rz:s*.7});M.ball(s*.36,.2,-.03,.06,.12,.02,s<0?0x285ce1:0xff8a3d,0,8)}M.cyl(0,.64,0,.035,.035,1.95,oak,3,7,{rz:PI/2});for(const s of [-1,1])M.ball(s*1.0,.64,0,.06,.06,.06,brass,0,8);for(let i=0;i<9;i++)M.box(-.8+i*.2,-1.05,0,.08,.12,.01,0xd9a441)}},
 bibliotheque:{name:'Bibliothèque',price:120,at:[-4.2,.4],turn:-PI/2,block:[.5,1.5],make:M=>{M.box(0,1.1,.12,1.5,2.2,.06,0x5a3626,11);for(const s of [-1,1])M.box(s*.75,1.1,0,.07,2.2,.34,0x7a4a2c,11);for(let k=0;k<5;k++)M.box(0,.06+k*.53,0,1.5,.06,.34,0x7a4a2c,11);const r=dice(9);for(let k=0;k<4;k++){let x=-.68;while(x<.62){const w=r(.05,.1),h=r(.28,.42);M.box(x+w/2,.09+k*.53+h/2,-.02,w*.92,h,.24,pick([0xa03c33,0x28506f,0x3f7d5a,0xd59a38,0x6d4b8a,0x8a5a34],floor(r(6))),0,{rz:r()<.12?.12:0});x+=w}}M.ball(.2,2.32,0,.14,.14,.14,0xd9e4f2,0,12);M.cyl(.2,2.2,0,.09,.12,.06,brass,0,9)}},
 globe:{name:'Globe des mers',price:90,at:[1.95,-2.85],block:.42,make:M=>mappemonde9(M)},
 harpe:{name:'Harpe',price:110,at:[-1.9,-2.85],block:.35,make:M=>{M.strand([[.0,.05,.3],[0,.6,.36],[0,1.2,.3],[0,1.62,.1]],()=>.05,0xc98a3c,3,8);M.strand([[0,1.62,.12],[0,1.5,-.12],[0,1.66,-.36],[0,1.5,-.5]],()=>.045,0xc98a3c,3,8);M.strand([[0,.05,.3],[0,.7,-.1],[0,1.5,-.5]],v=>.09-.03*v,0xa9682c,3,8);for(let i=0;i<9;i++){const u=(i+1)/10,y0=mix(.1,1.42,u),z0=mix(.27,-.47,u),y1=mix(1.62,1.52,u);M.box(0,(y0+y1)/2,z0,.008,y1-y0,.008,0xfff4dc,0)}M.ball(0,1.68,.12,.07,.07,.07,brass,0,8);M.box(0,.03,.2,.3,.06,.5,0xa9682c,3)}},
 vivier:{name:'Vivier de tes prises',price:160,at:[4.1,1.0],turn:PI/2,block:[.6,1.5],make:M=>{M.box(0,.34,0,1.5,.68,.6,0x7a4a2c,11);M.box(0,.71,0,1.6,.07,.7,0xb07a45,3);for(const s of [-1,1])for(const q of [-1,1])M.box(s*.7,1.12,q*.27,.05,.78,.05,brass);for(const y of [.75,1.5])for(const q of [-1,1])M.box(0,y,q*.27,1.44,.04,.05,brass);M.box(0,.79,0,1.36,.06,.5,0xe0c48a);for(let i=0;i<5;i++)M.strand([[-.55+i*.27,.8,.1],[-.52+i*.27,1.0,.12],[-.57+i*.27,1.2,.1]],v=>.03*(1-.7*v),0x5f9a5a,0,5)}},
 armure:{name:'Armure d\u2019apparat',price:200,at:[3.85,-2.75],turn:.7,block:.5,make:M=>{M.box(0,.09,0,.9,.18,.9,0x5a3626,11);statue(M,0,.18,0,.92,{armure:'or',heaume:'bec',cimier:'ailes',cape:'azur'},p=>{p.armed=false;p.calm=1},0xe0b45a,0)}},
 lit_maison:{name:'Ton lit à baldaquin',price:0,gift:true,at:[-3.35,2.35],make:M=>{const o=livery(),c1=o.main,c2=o.two
  M.box(0,.3,0,1.7,.32,2.1,0x7a4a2c,11);M.box(0,.52,-.02,1.56,.2,1.96,0xf6ead0,9);M.ball(-.36,.68,.74,.36,.12,.24,0xffffff,9,12);M.ball(.36,.68,.74,.36,.12,.24,0xffffff,9,12);for(const s of [-1,1])for(const q of [-1,1]){M.box(s*.82,1.2,q*1.0,.1,2.4,.1,0x5a3626,3);for(const y of [.62,1.5])M.lathe(s*.82,y,q*1.0,[[.05,0],[.085,.05],[.085,.09],[.05,.14]],0x7a4a2c,3,9);M.ball(s*.82,2.47,q*1.0,.075,.075,.075,brass,0,8)}
  M.box(0,.92,1.02,1.64,1.05,.08,0x7a4a2c,11);for(const s of [-1,0,1])M.box(s*.52,.95,.965,.44,.78,.03,0x8f5a34,11);M.lathe(0,1.44,1.02,[[0,-.04],[.36,-.04],[.36,.04],[0,.04]],0x6a4027,3,14,{rx:PI/2,arc:PI,from:-PI/2})
  M.box(0,.66,-.35,1.6,.08,1.36,c1,9,{soft:.2});M.box(0,.67,-1.0,1.64,.1,.16,c2,9);for(const s of [-1,1])M.box(s*.80,.56,-.36,.03,.26,1.36,c1,9);for(let i=-3;i<=3;i++)for(let k=0;k<5;k++)if((i+k)%2)M.box(i*.22,.705,-.88+k*.25,.055,.012,.055,c2,9,{ry:PI/4})
  const frange=(x0,z0,x1,z1,n)=>{for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,p=(u,y,w)=>[mix(x0,x1,u),y,mix(z0,z1,u),w];M.sheet([p(a,2.36,0),p(b,2.36,0),p(b,2.10,.01),p((a+b)/2,2.0,.014),p(a,2.10,.01)],i%2?c1:c2,9)}};frange(-.88,-1.07,.88,-1.07,8);for(const s of [-1,1])frange(s*.89,-1.06,s*.89,1.06,10);M.box(0,2.39,0,1.88,.05,2.24,c1,9);M.box(0,2.36,0,1.80,.02,2.16,c2,9)
  for(const s of [-1,1])for(let i=0;i<5;i++){const z=.62+i*.075;M.strand([[s*.84,2.34,z],[s*.85,1.7,z+.02],[s*.86,1.22,.86+i*.012],[s*.85,.8,.80+i*.05],[s*.85,.34,.72+i*.07]],u=>.034-.012*Math.abs(u-.5),i%2?c1:mixColor(c1,0,.18),9,6)}for(const s of [-1,1])M.lathe(s*.86,1.22,.885,[[.05,-.02],[.07,0],[.05,.02]],brass,0,10)}},
 armoire_maison:{name:'Ta garde-robe',price:0,gift:true,at:[-4.12,.36],make:M=>{const e=0x8a5a34,s9=0x5a3626;M.box(0,1.10,.04,1.52,2.12,.56,0x6a4027,11);M.box(0,.06,0,1.62,.12,.66,s9,3);M.box(0,2.20,0,1.66,.09,.70,s9,3);M.box(0,2.28,.02,1.56,.07,.60,0x7a4a2c,3)
  for(const s of [-1,1]){M.box(s*.375,1.10,-.255,.70,1.92,.05,e,11);for(const [y,h] of [[1.56,.78],[.60,.72]]){M.box(s*.375,y,-.285,.50,h,.02,0x4a6d94,3);for(const q of [-1,1]){M.box(s*.375,y+q*h/2,-.292,.56,.05,.03,s9,3);M.box(s*.375+q*.265,y,-.292,.05,h,.03,s9,3)}M.at(s*.375,y,-.300,0,()=>{for(let k=0;k<4;k++)M.box(0,0,0,.055,.24,.010,0xe8bf5a,0,{rz:k*PI/4});M.ball(0,0,-.006,.045,.045,.012,brass,0,8)})}for(const y of [.36,1.86])M.box(s*.70,y,-.288,.10,.05,.02,iron);M.ball(s*.055,1.08,-.305,.026,.026,.026,brass,0,8);M.lathe(s*.055,1.03,-.300,[[.022,-.006],[.032,0],[.022,.006]],brass,0,9,{rx:PI/2})}
  M.lathe(0,2.32,0,[[0,-.03],[.40,-.03],[.40,.03],[0,.03]],s9,3,16,{rx:PI/2,arc:PI,from:-PI/2});M.ball(0,2.44,-.04,.07,.07,.04,brass,0,9)}},
 table_maison:{name:'Table de la maison',price:0,gift:true,at:[1.05,-.55],make:M=>{M.cyl(0,.74,0,.62,.62,.07,0xb07a45,11,20);M.lathe(0,0,0,[[.26,0],[.1,.12],[.08,.6],[.2,.72]],oak,3,9);M.box(-.1,.79,.05,.62,.012,.44,0xf3e2bd,0,{ry:.3});M.box(.16,.81,-.2,.02,.02,.4,0xfff4dc,0,{ry:.8});M.lathe(.3,.78,.22,[[.05,0],[.06,.06],[.03,.1]],0x2a2430,0,8);candle(M,-.36,.78,-.2)}},
 coffre_maison:{name:'Coffre de la maison',price:0,gift:true,at:[-1.75,3.2],make:M=>{M.box(0,.24,0,.95,.44,.5,0x8a5a34,11);M.lathe(0,.46,0,[[.25,-.47],[.25,.47]],0x7a4a2c,11,12,{rz:PI/2,arc:PI,from:0});for(const s of [-.32,.32])M.box(s,.3,-.26,.06,.5,.02,iron);M.box(0,.42,-.27,.12,.14,.03,brass)}},
 lustre:{name:'Lustre de cristal',price:140,at:[.2,0],make:M=>{M.box(0,3.15,0,8.2,.2,.24,oak,3);M.cyl(0,2.88,0,.018,.018,.4,brass,0,5);M.lathe(0,2.4,0,[[.05,.3],[.09,.2],[.05,.1],[.12,0],[.04,-.12],[0,-.2]],0xb07c2a,0,12);for(let i=0;i<6;i++){const h=i*tau/6;M.strand([[0,2.48,0],[.25*sin(h),2.36,.25*cos(h)],[.48*sin(h),2.46,.48*cos(h)]],()=>.018,brass,0,6);candle(M,.5*sin(h),2.46,.5*cos(h));for(let k=0;k<3;k++)M.lathe(.3*sin(h+.2*k),2.28-.09*k,.3*cos(h+.2*k),[[0,-.05],[.022,0],[0,.03]],0xdff2ff,0,5,{glow:-.35})}}}}
const bought=(keep.get('achats',[])||[]).filter(k=>furnishings[k]);let strength=clamp(+keep.get('bras',0)||0,0,2),meubles=(keep.get('meubles',[])||[]).filter(k=>furnishings[k]);let den=null,tank=[]
const home=salle('logis',{name:'Ta maison',x:-150,z:110,w:9.2,d:7.4,h:3.3,floor:0xb98350,wall:0xf4e2c0,wood:0x5f6f86,porte:{w:1.24,h:2.3,arc:false,c:0x28506f},zoom:7,lights:[[2.7,1.15,1.95,10.5,true],[-.2,2.5,-.4,12]],chez:true,enter:arrange},()=>{})
cheminee(home,2.7)
wall(home.x+2.7,home.z+3.4,2.4,.9,false)
let denSolids=[]
function arrange(){
 for(const g of [den,...home.hung||[]])if(g){town.remove(g);g.traverse(m=>m.geometry?.dispose())}
 for(const s of denSolids)solids.splice(solids.indexOf(s),1);const before=solids.length;den=group(town,home.x,0,home.z);den.userData.q='logis';const M=new Mason(),east=new Mason(),west=new Mason(),cape=wares.cape.items[purse.worn.cape],c1=cape.main,c2=cape.second??cape.hem,art=blasons[book.worn]||blasons.croix
 for(const k of meubles){const f=furnishings[k];if(f.side!==undefined)west.at(f.at[0],2.0,f.at[1],f.side,()=>f.make(west));else M.at(f.at[0],0,f.at[1],f.turn||0,()=>f.make(M));if(f.block)Array.isArray(f.block)?wall(home.x+f.at[0],home.z+f.at[1],f.block[0],f.block[1],false):post(home.x+f.at[0],home.z+f.at[1],f.block)}
 denSolids=solids.slice(before)
 if(purse.worn.compagnon!=='seul')coucheDe(M,purse.worn.compagnon,c1,c2)
 M.build(den);home.hung=[[east,1],[west,-1]].filter(([W])=>W.n).map(([W,s])=>{const g=group(town,home.x,0,home.z);g.userData={q:'logis',face:[s,0]};W.build(g,{cast:false});return g})
 tank=[];if(meubles.includes('vivier')){const g=group(den,4.1,1.13,1.0);g.rotation.y=PI/2;vivier9(g,Object.keys(album).filter(k=>!['botte','espadon','homard'].includes(k)).slice(-4))}
}
const swim=()=>nage9()
doors.push({id:'lit',name:'Dormir',...inRoom('logis',-2.05,1.75),facing:0,inside:true,open(){
 const wake=k=>()=>veil(()=>{mood=k;keep.set('heure',mood);hush();a.cheerful=3;say(k==='nuit'?'La nuit est tombée sur Heaumebourg':k==='matin'?'Le jour se lève sur Heaumebourg':'La ville a repris ton heure',2.6)})
 speak('Ton lit','Quand veux-tu te réveiller ?',[['Au matin',wake('matin')],['À la nuit',wake('nuit')],['À mon heure',wake('auto')]])}})
doors.push({id:'armoire',name:'Garde-robe',...inRoom('logis',.55,2.15),facing:0,inside:true,open(){openSheet({id:'armoire',name:'Ta garde-robe',who:'Le miroir',tabs:['visage','armure','heaume','cimier','ecu','cape','lame','blason','compagnon','monture'],say:'Tout ce que tu possèdes, sous un même toit.',facing:0,mine:true})}})
doors.push({id:'amenager',name:'Aménager',...inRoom('logis',-.05,-.75),facing:0,inside:true,open(){ouvrirAtelier9()}})
doors.push({id:'trophees',name:'Tes trophées',...inRoom('logis',-1.78,2.42),reach:.8,facing:0,inside:true,open(){
 const kinds2=Object.keys(album).length,big=Object.entries(album).filter(([k])=>k!=='botte').sort((x,y)=>y[1].best-x[1].best)[0]
 speak('Tes trophées',[treasure.length+' plumes d\u2019or sur '+feathers.length,kinds2+' espèces sur '+Object.keys(fishes).length+(big?', la plus belle : '+fishes[big[0]].name.toLowerCase()+', '+big[1].best+' cm':''),purse.wins+(purse.wins>1?' victoires':' victoire')+' · '+laurels.titres+(laurels.titres>1?' titres':' titre')+' au Tournoi',duty.done.length+' services rendus sur '+Object.keys(errands).length].join('\n'),[['Refermer',hush]]);if(speech)speech.shot={yaw:gateAngle+PI-.62,zoom:5.3,pitch:.2,...offsetTo(home.x-.1,home.z+3),y:.2}}})
panes.amenager=(body,cta)=>{
 cta.hidden=true;$('#sheetNote').textContent='Un meuble acheté reste à toi. Touche-le pour l\u2019installer ou le ranger.';const own=bought
 body.className='pane';body.replaceChildren(...Object.entries(furnishings).map(([k,f])=>{const has=own.includes(k),on=meubles.includes(k),b=button('',()=>{
  if(!has){if(purse.coins<f.price)return;purse.coins-=f.price;savePurse();own.push(k);keep.set('achats',own);meubles.push(k);coinSound();cheer(.4)}else if(on)meubles=meubles.filter(q=>q!==k);else meubles.push(k)
  keep.set('meubles',meubles);arrange();const top=body.scrollTop;renderSheet();body.scrollTop=top},'task'+(on?' on':''));b.append(make('strong','',f.name),make('small','',on?'Installé · toucher pour ranger':has?'Rangé · toucher pour installer':purse.coins>=f.price?f.price+' pièces':f.price+' pièces · il te manque '+(f.price-purse.coins)));b.disabled=!has&&purse.coins<f.price;return b}))
}
const tune=[293.7,440,392,349.2,329.6,293.7,349.2,440,523.3,440,392,349.2,392,329.6,261.6,293.7],drone=[146.8,0,220,0,174.6,0,196,0]
let beatAt=0,beatNo=0
function minstrel(d){
 beatAt-=d;if(beatAt>0)return
 if(roomNow?.dehors){beatAt=1.4+rand()*3.4;if(lens.night<.5){const f=2500+rand()*1100,n=1+floor(rand()*3);for(let i=0;i<n;i++)later(()=>tone(f*(1+.08*i),f*(1.22+.05*i),.055,'sine',.011),i*95)}else if(rand()<.5)foley(4200,3900,.10,.006);return}
 const inn2=roomNow===rooms.taverne,k=beatNo++;beatAt=inn2?.29:1.6;if(!inn2){foley(180+rand()*90,120,.5,.035);return}
 const f=tune[(k>>1)%tune.length];if(k%2===0||k%8===5)tone(k%2?f*1.5:f,f*.998,.42,'triangle',.022);if(drone[k%8])tone(drone[k%8],drone[k%8],.6,'sine',.018);if(k%13===0)foley(480+rand()*300,340,.5,.03)
}
//@@ mappemonde.js
'use strict'
const terres9=[
 [-168,66,-162,70,-156,71.3,-141,70,-128,70,-115,68,-108,68,-96,68,-94,72,-90,69,-85,69.5,-82,67,-87,64,-94,61,-94,58.5,-88,56.5,-82,55,-82,52.5,-79.5,51.3,-79,54.7,-76.7,57,-78,62,-73,62.3,-69.5,59,-65,60.3,-61.5,56.5,-56,52.5,-60,50.2,-66.3,50.2,-70,47,-65,49,-64.5,46.3,-60.3,46,-65.8,43.6,-70,43.6,-70,41.7,-74,40.5,-76,37,-75.8,35.2,-81,31.5,-80.2,27,-80.6,25.2,-82.2,27,-83.6,30,-89.3,30.2,-91,29.2,-97.2,27.8,-97.6,22,-94.5,18.2,-91,18.6,-90.2,21,-87,21.5,-88.2,16,-83.4,15,-83.6,11,-80,9.2,-77.4,8.6,-79.5,7.4,-83,8.3,-86,11,-88,13.1,-94,16,-100,17,-105.4,20,-105.8,22.8,-109.3,26,-112.5,30,-114.7,31.7,-112.6,28.4,-110.2,24.2,-110,22.9,-112.2,25.4,-115,29.3,-117.2,32.5,-120.6,34.5,-124.2,40.3,-124,47,-122.8,49,-128,51,-131,55,-135,58.4,-140,60,-147,61,-151,59.5,-154,58,-160,55.7,-165,54.4,-158.5,57.8,-162,59,-165.5,61.5,-164,63.3,-161,64.5,-166,64.6],
 [-73,78.2,-60,82,-33,83.6,-18,80,-20,74,-24,70,-33,67.8,-40,65,-43.5,60,-48.5,61,-52,65,-54,69,-58,75,-68,76],[-62,66.5,-66,62,-73,64.2,-78,65,-73,68,-84,70,-89,72,-85,73.6,-78,73,-70,71,-62,67.5],[-117,70,-105,69,-101,70.4,-105,73,-115,73.2],[-90,77,-78,76.5,-76,79,-62,82.5,-75,83,-92,81],[-85,22,-80,23.1,-74.3,20.2,-77.5,19.9,-82,22.2],[-74.4,18.5,-73,19.9,-68.5,18.7,-71.5,17.8],[-59.3,47.8,-55.5,51.5,-53,47,-56,47],
 [-77.4,8.6,-75,11,-72,12.2,-71,11,-68,11.2,-62,10.6,-60,8.5,-57,6,-52,5,-50,1,-48,-1,-44,-2.5,-40,-3,-35.2,-5.5,-35,-9,-39,-13,-39.2,-18,-41,-22,-45,-23.6,-48.5,-26,-49,-29,-53.2,-33.6,-57,-34.6,-57.3,-38,-62,-39,-65,-42.3,-66.3,-46,-68.2,-50,-68.6,-53,-66,-55,-71,-54.6,-75,-51,-75,-46,-73,-42,-73.5,-37,-71.5,-31,-70.5,-24,-70.3,-18.5,-76,-14,-79,-8,-81.2,-5,-80,-2.5,-80,1,-78,3.4],[-61,-51.7,-57.8,-51.5,-59,-52.4],
 [-6,35.9,-2,35,3,37,10,37.3,11,34,15.2,32.3,20,30.8,20.2,32.6,25,31.7,29,31,32,31.3,34,28,35.6,24,37.3,21,38.6,18,43,12.5,44.2,10.6,51.2,12,49,7,44,2,40,-3,39,-7,40.6,-11,40.5,-15,35,-20,35.5,-24,32.7,-26,32,-29,28,-33,23,-34.1,18.5,-34.4,17,-30,14.8,-26,12.5,-18,13.6,-12,12.2,-6,8.9,-1,9.6,3.8,7,4.4,4.5,6.3,-1,5,-5,5.2,-8,4.4,-13,8.5,-15,11,-17.4,14.7,-16.4,20,-17,21.5,-14.6,26,-10,29.5,-9.8,32],[49.3,-12,50.3,-15.7,47.5,-24.5,45,-25.5,43.4,-22,44.4,-17,47,-15.3],
 [-9,37,-9.4,39,-9,43.2,-2,43.5,-1.2,46,-4.6,48.3,-1.4,49.4,1.6,50.8,4,52,8,54,8.2,57,10.6,57.6,10.6,55,12,54.3,18.5,54.7,21,56,24,57.4,23.5,59.2,29.6,60,23,60,21.4,61.5,25.2,65,22,65.8,17.5,62,18.6,60,16.6,57,14,55.5,12.6,56,11,59,7,58,5,60.5,6,62.5,12,66,15,68.7,22,70.3,28,71.1,33,69.6,41,67,40,66,34,66.6,37.5,64,40,64.7,44,66.5,44,68.5,54,68.5,60,69.2,68,68.5,67,72,73,71.6,73.5,68,80,72,87,74.6,100,76.6,105,77.6,113,74,130,71,140,72.5,152,71,160,70,170,69.6,180,69,190.2,66.2,187,64.4,180,65,177.4,62.5,170,60,163,59.6,162,56,156.8,51,156,57,161.5,61,155,59.6,150,59.5,142,59,136,54.6,141,53,140,48,135,43.4,130.5,42.4,127.8,40,129.4,37,129,35.2,126.5,34.5,126.6,37.5,125,39.7,121.4,38.9,122,40.6,118,39,119,37.3,122.4,37,119.5,35,121.8,31.5,121.6,28.5,118,24.3,114,22.4,110,21.2,108,21.5,105.8,19,109.2,13,107,10.5,105,8.7,104.8,10.5,101,12.8,100,13.4,99.3,9.3,103.4,4.5,104.2,1.4,101.3,2.8,100.3,6,98.3,8.5,98.6,12,97.5,16.5,94.5,16,94,19,91.5,22.7,88,21.7,86.5,20,82.3,16.6,80.2,15,80,11,78,8.1,76.4,9.6,74.7,14,72.8,19,72.7,21.2,70,20.9,69,22.3,67,24.8,61.5,25.2,57,26,56.5,27,51.5,27.9,50,30,48,30,48.5,28,51.5,24.5,54,24.2,56.3,26.2,56.7,24,59.8,22.5,57.8,19,55,17,52,15.6,45,12.8,43.3,12.8,42.7,16.5,39,21.5,35,28,32.7,29.9,34.3,31.3,36,35,36,36.8,32.5,36.1,30.5,36.7,27.5,37,26.3,39.3,29,41.1,33.5,42,38,41,41.5,41.5,38,44.5,39.3,47.2,35,46.2,33.5,45,31,46.6,28.7,44.5,28,42.5,28.9,41.3,26,40.7,23.5,40.3,24,38,22.6,36.5,21.2,38,19.4,41.5,15.5,43.8,13.6,45.6,12.3,44.8,14,42.3,18.4,40,17,39,16,38,15.7,40,12.3,41.7,10.3,43.7,7.5,43.8,3.2,43.2,3,41.8,0,40,-.5,38.2,-2,36.8,-5.5,36],
 [-5.6,50,1,51,1.7,52.7,-1.5,55,-2,57.6,-5,58.6,-6,56.5,-3,54.5,-5,52],[-10,52,-6.2,52.3,-6,54.8,-8.5,55.2,-10,54],[-24,65.5,-22,66.4,-15,66.4,-14,65,-19,63.4,-23,64],[11,79,16,77,25,79,20,80.5],[52,71,56,70.6,58,74,68,76.8,60,76],[12.5,38,15.5,38.2,15.1,36.7],[8.3,41,9.6,41,9.5,39.1,8.5,39],[8.6,42.6,9.5,42.9,9.3,41.5],[23.6,35.5,26.2,35.2,24.8,34.9],[32.4,35,34.5,35.6,33.5,34.6],
 [131,34,135.5,33.6,140,35,141.9,39,141,41.4,139.5,38.5,136.8,37,132.5,35.5],[140,42,143,42,145.3,43.5,142,45.4],[130,33.5,131.8,33.3,131,31.2,130,32],[142,46,143.5,49,142.6,54,142,50],[120.2,23,121,25.2,121.9,25,120.8,22],[80,9.6,81.8,7.5,80.5,6,79.8,7.5],[120.5,18.5,122.2,18.4,122,16,124,13,120.6,14],[122,7,125.5,9.7,126.3,7,124,6],[109,1.5,113,3.2,117,7,119,5,117.5,1,116,-4,111,-3,109.2,-.5],[95.3,5.6,100.5,2.2,106,-3,105.8,-5.8,101,-3,98,1.7],[105.3,-6.7,110.5,-6.5,114.5,-7.7,114.4,-8.6,108.5,-7.8],[119.5,-5.5,120.3,-3,119,-1,120.5,1,125,1.6,121,.3,123,-1,121.5,-2,122.5,-5],[131,-.8,134,-.8,138,-1.7,145,-4.5,150.5,-10.5,147,-9.6,143,-9,138.5,-8.3,138,-5.5,133,-4],
 [113.7,-22.5,114.2,-26.5,115.8,-32,115,-34.3,118,-35,123.7,-33.9,129,-31.6,134,-32.7,136,-34.8,137.8,-32.6,138.3,-35.6,140.5,-38,146.3,-39,150,-37.3,152.9,-31.5,153.5,-28,150.8,-23.3,146.2,-19,145.3,-15,142.5,-10.7,141.6,-14,140,-17.6,135.7,-15,136.7,-12.2,132.6,-11.4,130,-13.5,129,-15,126,-14,122.2,-18,117,-20.7],[144.7,-40.8,148.2,-40.9,147.3,-43.5,146,-43.4],[172.8,-34.5,175.5,-36.7,178.3,-37.7,175.3,-41.5,173.9,-39.4,174.7,-37.5],[172.7,-40.6,174.2,-41.8,171,-44.5,169,-46.6,166.6,-46,170.5,-43],
 [-186,-78,-150,-77,-130,-74,-100,-73,-75,-73,-67,-67,-58,-63.5,-61,-66,-62,-74,-45,-78,-25,-75,-10,-71,15,-69.5,40,-69,55,-66.5,75,-69,90,-66.5,115,-66.5,135,-66,150,-68.5,165,-71,167,-77.5,186,-78,186,-93,-186,-93]]
const eaux9=[[47,45,51,47,53,45,51,42,54,40,53.7,37,50,37.5,49.5,40.5,47.5,43],[-92,46.8,-88,48.6,-84.6,46.6,-86.5,46.4],[-87.8,42,-86,45.8,-84,45.8,-82,43.2,-84,45,-86.2,43],[-83,41.6,-79,42.8,-76.3,43.8,-79,43.4,-81,42.7],[32,.3,34,0,33.6,-2.4,31.9,-2],[58.4,45,61,46.6,61,44],[-124,65.5,-120,66.5,-119,65],[-116,61.5,-110,62.7,-113,61]]
const fleuves9=[[31,30.6,32.6,25,31,20,33,16,32.5,10,32,3],[33,16,37,12],[-50,-.6,-56,-2.3,-62,-3.3,-68,-3,-74,-4.6],[-63,-3.4,-64,-9],[-90,30,-91,35,-89.5,38,-91,43,-94,47],[-90.4,38.6,-97,42,-104,47.5,-111,46],[12.6,-6,17,-2,22,2,26,0,26,-7],[6.5,5,6,9,3,13,0,16.5,-4,14.5,-9,11],[29,45,25,44,20,45,18,48,11,48.7],[47.5,46,45,49,49,54,44,56.5,36,57],[4.6,52,7,50,8,48],[69,66.5,66,62,72,60,82,56,85,52],[83,70,88,65,92,58,93,52],[127,71,126,65,120,60,108,55],[68,24.4,71,30,75,35],[89,22.6,83,26,78,29.5],[121,31.7,114,30.5,106,29.5,101,27,97,33],[118.6,37.5,111,35,109,40,103,36,97,35],[106,10,105,15,102,19,99,26],[48,30.5,43.5,34,39,37.5],[-58,-34.2,-59,-28,-54,-25,-50,-20],[-61,9,-66,7.5,-67,3],[139.6,-35.5,143,-34,148,-36],[36,-18.6,30,-16,26,-18,23,-14],[-135,69,-125,65,-117,61],[-66,49.6,-73,46,-79,43.6]]
const monts9=[[-73,8,-77,2,-79,-6,-73,-14,-68,-20,-70,-30,-71,-40,-73,-49],[-150,63,-135,60,-124,54,-115,48,-110,42,-106,36],[-104,29,-100,20],[-84,35.5,-76,41.5],[6,45.6,14,47],[20,49,25.5,46.5],[-1.4,43,2.4,42.6],[8,60.5,14,65,20,68.6],[59,52,60,60,64,66.6],[41.5,43.4,48,41.6],[-8,31,3,35],[37,14,39.5,7],[30,1,35.4,-8],[27,-31,30.4,-26],[45,36.4,54,29.4],[72,36,80,31,88,28.4,97,28.4],[76,38,86,36.8,96,36.4],[70,41,80,43,88,47],[86,50.4,98,52,108,54.4],[128,68,138,64,148,63,160,66],[145,-17,150,-25,149,-36],[74,18,76.6,10.6],[136.4,36,140.2,39.4]]
const forets9=[[-68,-9,-54,1,30],[14,-5,27,4,16],[-124,51,-98,57,24],[-92,49.6,-80,52,8],[64,56,126,63,54],[9,49,22,53,9],[99,17,104,24,7],[30,55,46,60,10],[-86,31,-80,34,6],[110,-1,115,2.4,6]]
const lon9=l=>(l+180)/360*2048,lat9=l=>(90-l)/180*1024
function* carte9(c,f=.75){
 c.width=2048*f;c.height=1024*f;const g=c.getContext('2d'),al=dice(1492),r9=(a,b)=>a+(b-a)*al();g.scale(f,f);g.lineJoin=g.lineCap='round'
 const encre='#3f2616',trait=(p,s,w)=>{g.strokeStyle=s;g.lineWidth=w;g.stroke(p)}
 const brise=(P,out,ferme,k=.13)=>{const n=P.length/2;for(let i=0;i<(ferme?n:n-1);i++){const j=(i+1)%n,va=(x0,y0,x1,y1)=>{const L=hypot(x1-x0,y1-y0);if(L<6.5||L>700){out.push([x1,y1]);return}const q=(al()-.5)*2*min(k*L,13),x=(x0+x1)/2-(y1-y0)/L*q,y=(y0+y1)/2+(x1-x0)/L*q;va(x0,y0,x,y);va(x,y,x1,y1)};va(lon9(P[i*2]),lat9(P[i*2+1]),lon9(P[j*2]),lat9(P[j*2+1]))}return out}
 const chemin=(L,ferme,k)=>{const p=new Path2D();for(const P of L){const Q=brise(P,ferme?[]:[[lon9(P[0]),lat9(P[1])]],ferme,k);for(const d of ferme&&P.some((v,i)=>!(i%2)&&abs(v)>179)?[-2048,0,2048]:[0]){Q.forEach(([x,y],i)=>i?p.lineTo(x+d,y):p.moveTo(x+d,y));if(ferme)p.closePath()}}return p}
 const terre=chemin(terres9,true),lacs=chemin(eaux9,true,.08),rus=chemin(fleuves9,false,.16)
 const lavis=(x,y,r,coul,a)=>{for(const d of [-2048,0,2048]){if(x+d+r<0||x+d-r>2048)continue;const G=g.createRadialGradient(x+d,y,0,x+d,y,r);G.addColorStop(0,coul+a+')');G.addColorStop(.6,coul+a*.55+')');G.addColorStop(1,coul+'0)');g.fillStyle=G;g.fillRect(x+d-r,y-r,2*r,2*r)}}
 const M=g.createLinearGradient(0,0,0,1024);for(const [k,v] of [[0,'#9dbcae'],[.22,'#6d9ea0'],[.5,'#4f8790'],[.78,'#6d9ea0'],[1,'#a3beae']])M.addColorStop(k,v);g.fillStyle=M;g.fillRect(0,0,2048,1024)
 for(let i=0;i<110;i++)lavis(r9(0,2048),r9(60,964),r9(50,190),i%2?'rgba(226,220,180,':'rgba(24,62,82,',r9(.05,.15))
 yield
 const roses=[[-128,-37,76],[80,-35,56],[-40,26,52]]
 for(const [a,b,R] of roses)for(let i=0;i<32;i++){const h=i*PI/16,x=lon9(a),y=lat9(b),L=R*8.5;g.beginPath();g.moveTo(x+R*sin(h),y-R*cos(h));g.lineTo(x+L*sin(h),y-L*cos(h));g.strokeStyle=i%4?'rgba(48,34,26,.20)':'rgba(150,48,30,.34)';g.lineWidth=i%4?1.1:1.6;g.stroke()}
 for(const [w,s] of [[52,'#64979b'],[38,'#6fa09f'],[26,'#7caaa5'],[15,'#8bb5ab']]){trait(terre,'rgba(28,66,80,.62)',w+2.6);trait(terre,s,w);yield}
 g.fillStyle='#ecdcb0';g.fill(terre);g.save();g.clip(terre)
 for(const [a,b,R,s,k] of [[-112,56,190,'rgba(150,168,104,',.72],[-108,38,130,'rgba(214,140,84,',.72],[-82,38,96,'rgba(206,176,92,',.7],[-98,20,80,'rgba(196,108,84,',.66],[-42,72,130,'rgba(232,236,222,',.8],[-62,-6,150,'rgba(140,166,96,',.8],[-66,-34,130,'rgba(216,150,84,',.74],[-44,-14,84,'rgba(222,190,100,',.6],[4,47,96,'rgba(206,118,96,',.76],[26,50,96,'rgba(222,170,92,',.66],[16,65,90,'rgba(150,172,130,',.7],[60,62,230,'rgba(164,176,116,',.66],[120,63,230,'rgba(196,170,104,',.62],[108,33,130,'rgba(222,170,80,',.76],[97,44,120,'rgba(206,134,88,',.6],[78,22,84,'rgba(196,112,82,',.76],[46,25,84,'rgba(230,202,130,',.8],[38,38,64,'rgba(166,170,104,',.66],[8,24,170,'rgba(226,178,96,',.8],[20,2,120,'rgba(140,162,92,',.74],[24,-22,110,'rgba(206,132,88,',.74],[134,-25,130,'rgba(216,144,86,',.76],[146,-34,70,'rgba(160,168,100,',.66],[113,0,70,'rgba(146,168,98,',.7],[140,-5,70,'rgba(170,164,96,',.7],[138,37,70,'rgba(200,120,92,',.7],[0,-80,500,'rgba(232,234,220,',.8],[-140,-80,500,'rgba(232,234,220,',.8],[140,-80,500,'rgba(232,234,220,',.8]])lavis(lon9(a),lat9(b),R*1.12,s,k)
 yield;trait(terre,'rgba(120,62,30,.20)',30);trait(terre,'rgba(120,62,30,.24)',15);trait(terre,'rgba(96,46,22,.30)',7)
 yield;trait(rus,'rgba(240,228,190,.55)',5);trait(rus,'#4f7f88',2.5)
 for(const P of monts9){const L=brise(P,[[lon9(P[0]),lat9(P[1])]],false,.05);let reste=0;for(let i=1;i<L.length;i++){const [x0,y0]=L[i-1],[x1,y1]=L[i],D=hypot(x1-x0,y1-y0);for(let s=reste;s<D;s+=12.5){for(const e of P.length>10||D>5&&al()<.5?[-6,5]:[0]){const x=mix(x0,x1,s/D)+e*.8+r9(-2,2),y=mix(y0,y1,s/D)+e+r9(-2,2),h=r9(9,14.5),w=h*.72;g.beginPath();g.moveTo(x-w,y);g.quadraticCurveTo(x-w*.35,y-h*.75,x,y-h);g.quadraticCurveTo(x+w*.3,y-h*.8,x+w,y);g.closePath();g.fillStyle='#e6cf9c';g.fill();g.beginPath();g.moveTo(x,y-h);g.quadraticCurveTo(x+w*.3,y-h*.8,x+w,y);g.lineTo(x+w*.15,y);g.closePath();g.fillStyle='rgba(108,66,38,.62)';g.fill();g.beginPath();g.moveTo(x-w,y);g.quadraticCurveTo(x-w*.35,y-h*.75,x,y-h);g.quadraticCurveTo(x+w*.3,y-h*.8,x+w,y);g.strokeStyle=encre;g.lineWidth=1.5;g.stroke()}}reste=(reste-D)%12.5;if(reste<0)reste+=12.5}}
 yield
 for(const [a,b,A,B,n] of forets9)for(let i=0;i<n;i++){const x=lon9(r9(a,A)),y=lat9(r9(b,B)),q=r9(3.4,5);g.fillStyle=encre;g.fillRect(x-.7,y,1.5,5);g.beginPath();g.arc(x,y-q*.4,q,0,7);g.fillStyle=i%3?'#6d8448':'#8a8f4c';g.fill();g.strokeStyle='rgba(50,44,20,.75)';g.lineWidth=1.2;g.stroke()}
 g.restore();g.fillStyle='#6fa09f';g.fill(lacs);trait(lacs,encre,2);trait(terre,encre,3.4)
 yield
 for(let l=-180;l<180;l+=15){g.beginPath();g.moveTo(lon9(l),0);g.lineTo(lon9(l),1024);g.strokeStyle=l%30?'rgba(44,28,18,.26)':'rgba(44,28,18,.42)';g.lineWidth=l%30?1.2:1.8;g.stroke()}
 for(let l=-75;l<=75;l+=15)if(l){g.beginPath();g.moveTo(0,lat9(l));g.lineTo(2048,lat9(l));g.strokeStyle='rgba(44,28,18,.28)';g.lineWidth=1.2;g.stroke()}
 g.fillStyle='#f0e2b8';g.fillRect(0,508,2048,8);g.fillStyle='#9c3524';for(let i=0;i<72;i++)if(i%2)g.fillRect(i*2048/72,508,2048/72,8);g.strokeStyle=encre;g.lineWidth=1.5;for(const y of [507.5,516.5]){g.beginPath();g.moveTo(0,y);g.lineTo(2048,y);g.stroke()}
 g.setLineDash([13,8]);for(const [l,w] of [[23.44,2.4],[-23.44,2.4],[66.56,2],[-66.56,2]]){g.beginPath();g.moveTo(0,lat9(l));g.lineTo(2048,lat9(l));g.strokeStyle='#a03a26';g.lineWidth=w;g.stroke()}g.setLineDash([])
 g.beginPath();for(let i=0;i<=128;i++){const x=i*16,y=lat9(23.44*sin(i/128*tau));i?g.lineTo(x,y):g.moveTo(x,y)}g.strokeStyle='rgba(74,44,16,.55)';g.lineWidth=4.2;g.stroke();g.strokeStyle='#d9a640';g.lineWidth=2.2;g.stroke()
 const sur=(l,b,fn,h=0)=>{g.save();g.translate(lon9(l),lat9(b));g.scale(1/cos(b*PI/180),1);g.rotate(h);fn();g.restore()}
 const rose=R=>{const disque=(q,s)=>{g.beginPath();g.arc(0,0,q,0,7);g.fillStyle=s;g.fill()},cercle=(q,w,s=encre)=>{g.beginPath();g.arc(0,0,q,0,7);g.strokeStyle=s;g.lineWidth=w;g.stroke()}
  disque(R,'rgba(238,224,182,.94)');cercle(R,2.6);cercle(R*.90,1.4);for(let i=0;i<64;i++){const h=i*tau/64,q=i%2?.945:.90;g.beginPath();g.moveTo(R*q*sin(h),R*q*cos(h));g.lineTo(R*sin(h),R*cos(h));g.lineWidth=1.3;g.stroke()}cercle(R*.56,1.4,'#8a5a2a')
  const branche=(n,dep,L,w,c1,c2)=>{for(let i=0;i<n;i++){const h=dep+i*tau/n;for(const s of [-1,1]){g.beginPath();g.moveTo(0,0);g.lineTo(w*sin(h+s*tau/n/2),-w*cos(h+s*tau/n/2));g.lineTo(L*sin(h),-L*cos(h));g.closePath();g.fillStyle=s<0?c1:c2;g.fill();g.strokeStyle=encre;g.lineWidth=1.1;g.stroke()}}}
  branche(16,PI/16,R*.66,R*.17,'#c08f3c','#f0e2b8');branche(8,PI/8,R*.80,R*.20,'#2f6076','#f0e2b8');branche(4,PI/4,R*.86,R*.24,'#2f6076','#e9d6a2');branche(4,0,R*1.02,R*.26,'#a33423','#f3e6c2');disque(R*.12,'#d9a640');cercle(R*.12,1.6)
  g.save();g.translate(0,-R*1.13);g.scale(R/52,R/52);g.beginPath();g.moveTo(0,-15);g.bezierCurveTo(8,-6,5,2,0,7);g.bezierCurveTo(-5,2,-8,-6,0,-15);g.moveTo(1,6);g.bezierCurveTo(5,-2,15,-7,13,2);g.bezierCurveTo(12,5,8,3,8,1);g.moveTo(-1,6);g.bezierCurveTo(-5,-2,-15,-7,-13,2);g.bezierCurveTo(-12,5,-8,3,-8,1);g.fillStyle='#a33423';g.fill();g.strokeStyle=encre;g.lineWidth=1.4;g.stroke();g.fillStyle='#d9a640';g.fillRect(-7,5,14,3.4);g.strokeRect(-7,5,14,3.4);g.restore()}
 yield;for(const [a,b,R] of roses)sur(a,b,()=>rose(R));yield
 const navire=s=>{g.scale(s,1*abs(s));g.lineWidth=1.7;g.strokeStyle=encre;const f9=(d,c)=>{const p=new Path2D(d);g.fillStyle=c;g.fill(p);g.stroke(p)};f9('M-34 6L-38-8L-26-6L-24 2L22 2L26-8L40-10L34 8Q26 22 0 22Q-26 22-34 6Z','#9a5f34');f9('M-30 9Q2 15 34 7','#0000');f9('M-15 2V-46M8 2V-58M27-4V-34','#0000');f9('M-28-8Q-18-22-26-40L-4-40Q2-24-6-8Z','#f4e8c8');f9('M-6-6Q6-26-4-50L22-50Q30-28 20-6Z','#f7edd2');f9('M20-10Q28-20 22-32L36-30Q40-20 35-11Z','#f4e8c8');g.fillStyle='#a33423';g.fillRect(5,-46,4,36);g.fillRect(-4,-31,25,4);f9('M8-58Q18-64 28-57Q18-54 8-54Z','#a33423');f9('M-15-46Q-24-52-33-45Q-24-42-15-43Z','#2f6076');g.strokeStyle='rgba(240,236,214,.85)';g.lineWidth=2;for(const x of [-34,-12,10,32]){g.beginPath();g.arc(x,28,9,PI*1.15,PI*1.85);g.stroke()}}
 sur(-30,7.6,()=>navire(-.74));sur(-156,15,()=>navire(1.05));sur(61,1.5,()=>navire(.74));sur(4,-47,()=>navire(-.8))
 const serpent=s=>{g.scale(s,abs(s));g.strokeStyle=encre;g.lineWidth=1.8;const f9=(d,c)=>{const p=new Path2D(d);g.fillStyle=c;g.fill(p);g.stroke(p)};for(const [x,h] of [[-34,20],[-4,25],[26,20]])f9(`M${x-15} 8Q${x-13} ${-h} ${x} ${-h}Q${x+13} ${-h} ${x+15} 8L${x+7} 8Q${x+6} ${-h+11} ${x} ${-h+11}Q${x-6} ${-h+11} ${x-7} 8Z`,'#7d9a5e');f9('M-62 8Q-66-26-52-34Q-40-40-34-28L-44-22Q-52-22-52 8Z','#7d9a5e');f9('M-47-37L-52-47L-42-40Z','#a33423');f9('M50 8Q54-14 66-18L62-6L70-2Q60 0 58 8Z','#7d9a5e');g.fillStyle=encre;g.beginPath();g.arc(-45,-31,2,0,7);g.fill();g.strokeStyle='rgba(240,236,214,.85)';g.lineWidth=2;for(const x of [-58,-34,-4,26,54]){g.beginPath();g.arc(x,12,11,PI*1.1,PI*1.9);g.stroke()}}
 sur(-93,-54,()=>serpent(.8));sur(104,-44,()=>serpent(-.8))
 yield
 const nom=(l,b,s,q,ecart,coul,h=0,halo='rgba(240,228,190,.72)')=>sur(l,b,()=>{g.font=`700 ${q}px Almendra,Georgia,serif`;g.textBaseline='middle';const W=[...s].map(k=>g.measureText(k).width+ecart),L=W.reduce((p,k)=>p+k,-ecart);let x=-L/2;[...s].forEach((k,i)=>{if(halo){g.strokeStyle=halo;g.lineWidth=5;g.strokeText(k,x,0)}g.fillStyle=coul;g.fillText(k,x,0);x+=W[i]})},h)
 const brun='#5a2314',bleu='#173f50',ecume='rgba(170,204,192,.60)'
 nom(-101,45.5,'AMÉRIQUE',38,8,brun,.06);nom(-60,-15,'AMÉRIQUE',27,3,brun,1.18);nom(13,17,'AFRIQUE',42,9,brun);nom(17,53.6,'EUROPE',27,4,brun);nom(92,57,'ASIE',50,22,brun);nom(134,-25,'AUSTRALIE',24,2,brun);nom(24,-75.5,'TERRES DU SUD',19,3,brun)
 nom(-35,43.5,'Mer Océane',25,2,bleu,-.04,ecume);nom(-21,-18,'Mer d\u2019Éthiopie',30,3,bleu,.9,ecume);nom(-150,37,'Mer du Couchant',32,3,bleu,.04,ecume);nom(77,-13,'Mer des Indes',28,3,bleu,.04,ecume);nom(150,17,'Mer du Levant',29,3,bleu,-.05,ecume);nom(-2,75,'Glaces',17,2,bleu,0,ecume)
 sur(-137,-4,()=>{g.lineWidth=2.2;g.strokeStyle=encre;const p=new Path2D('M-118-34Q-128-46-112-50L108-50Q130-48 120-32L120 30Q130 46 112 50L-110 50Q-130 48-118 32Z');g.fillStyle='#f0e2ba';g.fill(p);g.stroke(p);g.strokeStyle='#a33423';g.lineWidth=1.6;g.strokeRect(-106,-39,214,78);g.fillStyle=brun;g.textAlign='center';g.textBaseline='middle';g.font='700 33px Almendra,Georgia,serif';g.fillText('Globe des Mers',1,-13);g.font='400 21px Almendra,Georgia,serif';g.fillText('Pernelle me fit',1,19)})
 yield
 g.globalCompositeOperation='multiply';for(let i=0;i<46;i++)lavis(r9(0,2048),r9(40,984),r9(40,170),'rgba(176,124,70,',r9(.08,.24));const V9=g.createLinearGradient(0,0,0,1024);for(const [k,v] of [[0,'rgba(150,104,60,.55)'],[.16,'rgba(150,104,60,0)'],[.84,'rgba(150,104,60,0)'],[1,'rgba(150,104,60,.6)']])V9.addColorStop(k,v);g.fillStyle=V9;g.fillRect(0,0,2048,1024);g.globalCompositeOperation='source-over'
 yield;for(let i=0;i<260;i++){g.beginPath();g.arc(r9(0,2048),r9(50,974),r9(.7,2.3),0,7);g.fillStyle=`rgba(74,42,20,${r9(.12,.34)})`;g.fill()}
 for(let i=0;i<30;i++){let x=r9(0,2048),y=r9(90,930),h=r9(0,tau);g.beginPath();g.moveTo(x,y);for(let k=0;k<9;k++){h+=r9(-.7,.7);x+=9*cos(h);y+=9*sin(h);g.lineTo(x,y)}g.strokeStyle='rgba(58,34,18,.24)';g.lineWidth=1.1;g.stroke()}
 g.lineWidth=.8;for(let k=0;k<2;k++){g.beginPath();for(let i=k*2.7;i<(k?1024:2048);i+=5.4){if(k){g.moveTo(0,i);g.lineTo(2048,i)}else{g.moveTo(i,0);g.lineTo(i,1024)}}g.strokeStyle=k?'rgba(46,28,14,.085)':'rgba(255,246,220,.085)';g.stroke()}
 for(const [y,h] of [[0,40],[984,40]]){g.fillStyle='#c8953a';g.fillRect(0,y,2048,h);g.fillStyle='#3a2410';g.fillRect(0,y?984:37,2048,3);for(let i=0;i<24;i++)g.fillRect(i*2048/24-14,y?988:16,i%6?18:46,20)}
 return c
}
const globe9={R:.35,C:.80,cap:.38,axe:.41,tour:{value:0},elan:0,t:0,x:0,z:0,forme:null,matiere:null,ouvrage:null}
function orbe9(){
 const E=globe9,{R:R0,C,cap,axe}=E
 if(!E.forme){
  const P=[],N=[],Q=[],pt=(p,n,q)=>{P.push(p[0],p[1]+C,p[2]);N.push(...n);Q.push(q)},carre=(a,b,c,d,na,nb,q)=>{pt(a,na,q);pt(b,nb,q);pt(c,nb,q);pt(a,na,q);pt(c,nb,q);pt(d,na,q)}
  const I=new T.IcosahedronGeometry(1,1).attributes.position.array;let creux=1;for(let i=0;i<I.length;i+=9){const m=[0,1,2].map(k=>(I[i+k]+I[i+3+k]+I[i+6+k])/3);creux=min(creux,hypot(...m))}const S=R0/creux*1.004;for(let i=0;i<I.length;i+=3)pt([I[i]*S,I[i+1]*S,I[i+2]*S],[I[i],I[i+1],I[i+2]],0)
  const n=38,r0=.408,r1=.474,h=.016;for(let i=0;i<n;i++){const [s,c,S1,c1]=[sin(i/n*tau),cos(i/n*tau),sin((i+1)/n*tau),cos((i+1)/n*tau)],u=[0,1,0];carre([r0*s,h,r0*c],[r1*s,h,r1*c],[r1*S1,h,r1*c1],[r0*S1,h,r0*c1],u,u,1);carre([r1*s,-h,r1*c],[r1*S1,-h,r1*c1],[r1*S1,h,r1*c1],[r1*s,h,r1*c],[s,0,c],[S1,0,c1],1);carre([r0*S1,-h,r0*c1],[r0*s,-h,r0*c],[r0*s,h,r0*c],[r0*S1,h,r0*c1],[-S1,0,-c1],[-s,0,-c],1)}
  const m=30,q0=.361,q1=.400,e=.008,ex=[cos(cap),0,-sin(cap)],ez=[sin(cap),0,cos(cap)],V9=(q,a,z)=>[q*cos(a)*ex[0]+z*ez[0],q*sin(a),q*cos(a)*ex[2]+z*ez[2]],n9=a=>[cos(a)*ex[0],sin(a),cos(a)*ex[2]];for(let i=0;i<m;i++){const a=i/m*tau,b=(i+1)/m*tau;for(const s of [-1,1]){const L=[V9(q0,a,s*e),V9(q0,b,s*e),V9(q1,b,s*e),V9(q1,a,s*e)],w=ez.map(v=>v*s);s<0?carre(...L,w,w,2):carre(L[1],L[0],L[3],L[2],w,w,2)}carre(V9(q1,a,-e),V9(q1,b,-e),V9(q1,b,e),V9(q1,a,e),n9(a),n9(b),2)}
  const G=E.forme=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('normal',new T.Float32BufferAttribute(N,3));G.setAttribute('role',new T.Float32BufferAttribute(Q,1));G.computeBoundingSphere();G.computeBoundingBox()
 }
 if(!E.matiere){
  const c=document.createElement('canvas'),peindre=()=>{E.ouvrage=carte9(c);E.ouvrage.next()};peindre();const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.wrapS=T.RepeatWrapping;map.anisotropy=4;E.carte=map
  const F=document.fonts;if(F?.check&&!F.check('700 30px Almendra'))F.load('700 30px Almendra').then(peindre).catch(()=>{})
  const m=E.matiere=new T.MeshPhongMaterial({color:0xffffff,map,specular:0x4c3e2a,shininess:90,alphaToCoverage:true}),[sy,cy,sz,cz]=[sin(cap),cos(cap),sin(axe),cos(axe)],f9=v=>v.toFixed(5),vec=(...v)=>`vec3(${v.map(f9).join()})`
  m.onBeforeCompile=S=>{const u=interieur.u;Object.assign(S.uniforms,airs,{uTour:E.tour,uFenA:u.uFenA,uFenB:u.uFenB,uCielC:u.uCielC})
   S.vertexShader=S.vertexShader.replace('#include <common>',`#include <common>
    attribute float role;varying vec3 vOb,vSol;flat varying float vRole;flat varying vec3 vCam,vDep;flat varying mat3 vRot,vVers;flat varying vec2 vPz;`).replace('#include <begin_vertex>',`#include <begin_vertex>
    {vec3 K=vec3(0.,${f9(C)},0.);vRole=role;vOb=position-K;vCam=inverse(modelViewMatrix)[3].xyz-K;vRot=mat3(modelViewMatrix);vVers=mat3(modelMatrix);vDep=(modelViewMatrix*vec4(K,1.)).xyz;vPz=vec2(projectionMatrix[2][2],projectionMatrix[3][2]);vSol=(modelMatrix*vec4(position,1.)).xyz;}`)
   S.fragmentShader=S.fragmentShader.replace('#include <common>',`#include <common>
    varying vec3 vOb,vSol;flat varying float vRole;flat varying vec3 vCam,vDep;flat varying mat3 vRot,vVers;flat varying vec2 vPz;uniform float uTour;uniform vec2 uPlan;uniform vec4 uFenA[3],uFenB[3];uniform vec3 uCielC;
    float grave(float d,float w){float a=fwidth(d);return 1.-smoothstep(w,w+a*1.2,abs(d));}
    float crans(float a,float n,float rayon,float w,float px){float pas=6.2831853/n*rayon;return (1.-smoothstep(w,w+px*1.1,abs(fract(a*n+.5)-.5)*pas))*clamp(pas/(px*2.4)-.6,0.,1.);}
    vec3 enVille(vec3 v){return vec3(v.x*uPlan.x-v.z*uPlan.y,v.y,v.x*uPlan.y+v.z*uPlan.x);}
    vec3 fenetres(vec3 L,vec3 r){vec3 s=vec3(0.);for(int i=0;i<3;i++){vec4 A=uFenA[i],B=uFenB[i];if(B.w<=0.)continue;vec3 n=vec3(B.x,0.,B.y);float c=-dot(r,n);if(c<.03)continue;float t=dot(L-A.xyz,n)/c;if(t<0.)continue;vec3 q=L+r*t-A.xyz;float a=dot(q,vec3(-B.y,0.,B.x))/A.w,b=q.y/B.z,f=.09;s+=uCielC*smoothstep(1.+f,1.-f,abs(a))*smoothstep(1.+f,1.-f,abs(b))*mix(.45,1.,smoothstep(.02,.09,min(abs(a),abs(abs(b)-.33))))*B.w;}return s;}`)
   .replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
    vec3 nO,pO=vOb;float bord9=1.,poli9=0.;gl_FragDepth=gl_FragCoord.z;
    if(vRole<.5){vec3 d=normalize(vOb-vCam);float b=dot(vCam,d),h=b*b-dot(vCam,vCam)+${f9(R0*R0)},e=h/max(fwidth(h),1e-7);if(e<-.5)discard;bord9=clamp(e+.5,0.,1.);pO=vCam+d*(-b-sqrt(max(h,0.)));nO=pO/${f9(R0)};float z=(vRot*pO+vDep).z;gl_FragDepth=(vPz.x*z+vPz.y)/-z*.5+.5;}`)
   .replace('#include <map_fragment>',`if(vRole<.5){
     vec3 p=mat3(${vec(cy*cz,-cy*sz,sy)},${vec(sz,cz,0)},${vec(-sy*cz,sy*sz,cy)})*nO;p.xz=mat2(cos(uTour),-sin(uTour),sin(uTour),cos(uTour))*p.xz;
     vec2 q=vec2(atan(-p.x,-p.z)/6.2831853+.5-.055,asin(clamp(p.y,-1.,1.))/3.14159265+.5),X=dFdx(q),Y=dFdy(q);X.x-=floor(X.x+.5);Y.x-=floor(Y.x+.5);
     vec3 c=textureGrad(map,q,X,Y).rgb;poli9=.14;if(abs(p.y)>.9945)poli9=.6;
     // Sous l'anneau et contre le méridien, la boule s'assombrit.
     c*=(1.-.46*exp(-abs(nO.y)*9.))*mix(.62,1.,smoothstep(-.95,.10,nO.y))*(1.-.30*exp(-abs(dot(nO,${vec(...[sin(cap),0,cos(cap)])}))*15.));diffuseColor.rgb*=c;
    }else{
     // Laiton : lignes, degrés et feuillage gravés au burin.
     float g=0.,px;vec3 c=vec3(.66,.350,.060);
     if(vRole<1.5){float r=length(vOb.xz),a=atan(vOb.x,vOb.z)/6.2831853;px=length(fwidth(vOb.xz));if(vOb.y>.0155){g=max(grave(r-.4165,.0007),max(grave(r-.4300,.0007),grave(r-.4665,.0009)));g=max(g,crans(a,72.,r,.0008,px)*step(.4165,r)*step(r,.4300));g=max(g,crans(a,24.,r,.0012,px)*step(.4165,r)*step(r,.4390));
       float n=36.,k=fract(a*n)-.5,l=6.2831853/n*r;vec2 z=vec2(k*l,r-.4500);float f=clamp(l/(px*5.)-.5,0.,1.);g=max(g,(1.-smoothstep(.0009,.0009+px,abs(length(z-vec2(0.,-.004))-.0105)))*step(-.004,z.y)*f);g=max(g,(1.-smoothstep(.0022,.0022+px,length(z-vec2(l*.5*sign(k),.0065))))*f);}else c*=.86;}
     else{vec3 e=vec3(${f9(cy)},0.,${f9(-sy)});float x=dot(vOb,e),r=length(vec2(x,vOb.y)),a=(atan(vOb.y,x)-${f9(axe)})/6.2831853;px=length(fwidth(vOb));if(r<.3995){g=max(grave(r-.3920,.0007),grave(r-.3790,.0006));g=max(g,crans(a,72.,r,.0007,px)*step(r,.3790)*step(.3660,r));g=max(g,crans(a,36.,r,.0010,px)*step(r,.3920)*step(.3660,r));}}
     diffuseColor.rgb=mix(c,c*vec3(.20,.17,.14),g*.86);poli9=.72*(1.-g*.7);}`)
   .replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nif(vRole<.5)normal=normalize(vRot*nO);')
   .replace('#include <opaque_fragment>',`{vec3 V9=normalize(vViewPosition),nW=(vec4(normal,0.)*viewMatrix).xyz,r=reflect(-(vec4(V9,0.)*viewMatrix).xyz,nW);float F=1.-clamp(dot(normal,V9),0.,1.);F=F*F*F;vec3 L=enVille(vSol),q=enVille(r),f=fenetres(L,q);float autour=min(2.2,dot(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse,vec3(.3333))/max(.02,dot(diffuseColor.rgb,vec3(.3333))));
    if(vRole<.5&&poli9<.5)outgoingLight+=f*(.10+.55*F)+vec3(.95,.80,.58)*autour*(.012+.17*F*smoothstep(-.4,.7,r.y));
    else{vec3 s=mix(vec3(.10,.060,.034),vec3(1.05,.86,.58),smoothstep(-.18,.62,r.y));s=mix(s,vec3(1.3,1.1,.8),.55*exp(-pow((r.y-.34)*7.,2.)));outgoingLight=outgoingLight*(1.-.42*poli9)+(s*autour*.62+f*1.3)*vec3(1.0,.66,.20)*poli9*mix(.62,1.,F);}}
    #include <opaque_fragment>
    gl_FragColor.a=bord9;`)}
 }
 const m=new T.Mesh(E.forme,E.matiere);m.castShadow=true;m.receiveShadow=false;Object.assign(m.userData,{scenery:true,sand:true})
 m.onBeforeRender=()=>{const d=clamp(t-E.t,0,.1),dx=here.x-E.x,dz=here.z-E.z;E.t=t;E.x=here.x;E.z=here.z;const p=m.parent?.parent?.position;if(p&&roomNow&&d>0&&hypot(dx,dz)<.6){const X=here.x-p.x,Z=here.z-p.z,D=hypot(X,Z),k=(Z*dx-X*dz)/max(.2,D)/d;if(D<1.05&&abs(k)>.25)E.elan=clamp(E.elan+k*d*5,-2.6,2.6)}E.elan*=Math.exp(-d*.62);if(abs(E.elan)<.012)E.elan=0;E.tour.value=(E.tour.value+E.elan*d)%tau}
 return m
}
listeners.push(name=>{const E=globe9;if(name!=='draw'||!E.ouvrage||!E.ouvrage.next().done)return;E.ouvrage=null;E.carte.needsUpdate=true;const c=photos.get('meuble:globe');if(c)wishes.push(['meuble','globe',c])})
function mappemonde9(M){
 const {C,cap,axe}=globe9,bois=0x9c5f30,n=6
 for(let i=0;i<3;i++)M.at(0,0,0,i*tau/3+.35,()=>{
  M.strand(Array.from({length:n+1},(_,k)=>{const u=k/n;return [0,.205+.026*sin(PI*min(1,u*1.55))-.175*u*u*(3-2*u)+.012*max(0,u-.8)*5,-.03-.375*u]}),u=>.036-.014*u+.006*max(0,u-.8)*5,bois,3,4,{flat:.8})
  M.strand(Array.from({length:n+1},(_,k)=>{const q=(-88+86*k/n)*PI/180;return [0,C+.437*sin(q),-.437*cos(q)]}),u=>.019-.003*sin(PI*u),bois,3,4)})
 for(const [P,c] of [[[[.028,.118],[.057,.146],[.057,.176],[.036,.196]],0x5a3626],[[[.036,.194],[.074,.226],[.080,.262],[.042,.322]],0xb0713a],[[[.042,.318],[.062,.336],[.062,.360],[.028,.384]],0x5a3626]])M.lathe(0,0,0,P,c,3,9)
 M.at(0,C,0,cap,()=>{for(const s of [-1,1])M.cyl(0,s*.388,0,.013,.013,.076,brass,0,5)},{rz:axe})
 if(!layered){M.ball(0,C,0,.35,.35,.35,0x6fa09f,0,16);M.lathe(0,C,0,[[.408,-.016],[.474,0],[.408,.016]],brass,0,22);return}
 const bati=M.build;M.build=(p,o)=>{const m=bati.call(M,p,o);m.add(orbe9());return m}
}
//@@ fracas.js
'use strict'
const splinters=[];let staves=null,splinterNo=0
const stave=new T.Object3D(),staveLimit=R.software?0:66
if(staveLimit){
 const douve=()=>{const M=new Mason();M.box(0,0,0,.14,.74,.045,0xb07a45,3);M.K.fill(1);return M.geometry()}
 staves=new T.InstancedMesh(layered?douve():new T.BoxGeometry(.14,.74,.045),layered?cityMaterial():new T.MeshLambertMaterial({color:0xffffff}),staveLimit);
 staves.count=0;staves.frustumCulled=false;staves.castShadow=true;world.add(staves)
 for(let i=0;i<staveLimit;i++)staves.setColorAt(i,new T.Color(i%11>7?0x4a4654:[0xb07a45,0x94603a,0xc8925c][i%3]))
}
function shards(x,y,z,h,power,n=11,wide=.28){
 for(let i=0;i<n&&staveLimit;i++){const k=splinterNo++%staveLimit,a1=i/n*tau,s=splinters[k]={k,x:x+wide*sin(a1),y:y+(i%3-1)*.16,z:z+wide*cos(a1),vx:2.6*sin(a1)*(.6+Math.random()*.8)-sin(h)*power*.42,vz:2.6*cos(a1)*(.6+Math.random()*.8)-cos(h)*power*.42,vy:2.4+Math.random()*2.6,rx:Math.random()*6,ry:a1,rz:0,wx:(Math.random()-.5)*16,wy:(Math.random()-.5)*9,wz:(Math.random()-.5)*16,life:5.5+Math.random()*1.5,big:i%11>7?.7:1};s.rest=false}
}
function smash(o,h,power=5){
 if(o.state==='broken')return
 Object.assign(o,{state:'broken',spent:true,vx:0,vz:0});for(const p of fighters)if(p.carry===o)p.carry=null
 foley(1250,240,.28,.42);foley(2400,700,.12,.2);tone(140,58,.2,'triangle',.2);burst({x:o.x,z:o.z,floor:o.floor??0,h},h,'dust')
 shards(o.x,max(.4,o.y),o.z,h,power)
 signal('smashed',{o})
}
listeners.push((name,e)=>{
 if(name==='smash')smash(e.o,e.h,e.power)
 if(name==='round'||name==='town'){splinters.length=0;if(staves)staves.count=0}
 if(name==='tick'&&staves&&splinters.length){
  let n=0
  for(const s of splinters){
   if(!s||(s.life-=e.d)<0)continue
   if(!s.rest){s.vy-=15*e.d;s.x+=s.vx*e.d;s.z+=s.vz*e.d;s.y+=s.vy*e.d;s.rx+=s.wx*e.d;s.ry+=s.wy*e.d;s.rz+=s.wz*e.d;const g=level(s.x,s.z)+.05
    if(s.y<g){s.y=g;if(abs(s.vy)<1.4){s.rest=true;s.rx=PI/2;s.rz=Math.round(s.rz/PI)*PI}else{s.vy*=-.34;s.vx*=.55;s.vz*=.55;s.wx*=.4;s.wy*=.5;s.wz*=.4}}}
   const k=min(1,s.life/.7);stave.position.set(s.x,s.y-(1-k)*.12,s.z);stave.rotation.set(s.rx,s.ry,s.rz);stave.scale.setScalar(s.big*max(.01,k));stave.updateMatrix();staves.setMatrixAt(n++,stave.matrix)
  }
  staves.count=n;staves.instanceMatrix.needsUpdate=true;if(!n)splinters.length=0
 }
})
//@@ lecon.js
'use strict'
const lesson=[
 {text:'Approche-toi de moi : glisse le manche de gauche.',done:s=>dist(a,b)<2.6},
 {text:'Touche Frappe. Deux coups qui portent.',need:2,on:(n,e)=>n==='hit'&&e.p===b&&e.kind==='hit'},
 {text:'Je vais frapper : maintiens Bloquer.',need:2,plan:'hit',on:(n,e)=>(n==='block'||n==='parry')&&e.p===a},
 {text:'Un cercle s\u2019allume, je charge : touche Esquive.',need:1,plan:'rush',on:(n,e,s)=>n==='act'&&e.p===a&&e.k==='evade'&&b.k==='rush'},
 {text:'Ma garde est haute. Un coup de pied la brise.',need:1,plan:'guard',on:(n,e)=>n==='break'&&e.p===b||n==='hit'&&e.p===b&&e.kind==='kick'},
 {text:'Recule, prends de l\u2019élan : Charge !',need:1,on:(n,e)=>n==='hit'&&e.p===b&&e.kind==='rush'},
 {v8:true,seule:true,text:'Pose le pouce sur Frappe et glisse : en haut, en bas, sur un côté.',need:2,on:(n,e)=>n==='style'&&e.p===a},
 {v8:true,phrase:true,text:'Glisse depuis Frappe : d\u2019un côté, puis aussitôt de l\u2019autre, puis en haut.',need:2,on:(n,e)=>n==='lien'&&e.p===a},
 {v8:true,phrase:true,text:'Bloque juste quand ma lame arrive, puis frappe aussitôt.',plan:'hit',need:1,on:(n,e)=>n==='hit'&&e.p===b&&e.kind==='hit'&&phrase9(a).rip},
 {v8:true,text:'Saisis-moi, puis Frappe : on roule au sol. Et là, cogne !',need:2,on:(n,e)=>n==='hit'&&e.p===b&&e.kind==='lutte'},
 {v8:true,text:'À ton tour d\u2019aller au tapis. Touche vite l\u2019écran, partout.',need:1,plan:'tapis',on:(n,e)=>n==='releve'&&e.p===a}]
const leconDuJour=()=>lesson.filter(l=>(!l.v8||lutte.on&&souffle.on)&&!(phrase.on?l.seule:l.phrase))
let school=null,learned=!!keep.get('lecon',false)
function startLesson(){
 const was=school?.was??niveaux[niveau];bot=true;skill=.4;tour=null;foeLook={name:'Dame Brune',look:{...starter,armure:'bronze',heaume:'barbute',cape:'pourpre',cimier:'blanc',ecu:'targe',blason:'forge'},lesson:true};reset();manner={speed:.9,guard:0,rush:0,lesson:true};school={at:0,n:0,next:1.4,t:0,was,plan9:leconDuJour()};el('#coach',o=>o.hidden=false);document.body?.classList.add('leading');showLesson()
}
function showLesson(){const s=school,l=s.plan9[s.at];el('#coach',o=>{o.textContent=(s.at+1)+' sur '+s.plan9.length+' · '+l.text+(l.need>1?' ('+s.n+' sur '+l.need+')':'')})}
function closeLesson(){if(!school)return;skill=school.was;school=null;if(manner?.lesson)manner=null;el('#coach',o=>o.hidden=true);document.body?.classList.remove('leading')}
function advanceLesson(){
 const s=school;s.at++;s.n=0;s.t=0;s.next=1.3;tone(660,990,.2,'triangle',.09);cheer(.6)
 if(s.at<s.plan9.length){showLesson();return}
 const first=!learned;learned=true;keep.set('lecon',true);if(first){purse.coins+=30;savePurse();coinSound()}
 closeLesson();ended=paused=true;clearInput();setText('#verdict','Leçon apprise !');setText('#result','');setText('#gain',first?'+30 pièces de Dame Brune':'Le geste revient vite.');el('#blason',o=>o.textContent='');el('#again',o=>o.textContent='Premier duel');$('#finish').hidden=false;foeLook=null
}
listeners.push((name,e)=>{
 if(name==='round'&&school&&!foeLook?.lesson)closeLesson()
 if(name==='town'&&e.open)closeLesson()
 const s=school;if(!s)return
 const l=s.plan9[s.at]
 if(l?.on?.(name,e,s)){s.n++;if(s.n>=l.need)advanceLesson();else showLesson()}
 if(name==='tick'&&school===s){
  s.t+=e.d;a.hp=max(a.hp,60);b.hp=max(b.hp,60);b.wait=1;b.rushReady=0;if(l.done?.(s)&&s.t>.6){advanceLesson();return}
  if(manner)manner.far=l.plan==='rush'?4.5:0;s.next-=e.d;b.guardUntil=l.plan==='guard'?t+.3:0;if(l.plan==='guard')b.tenue=max(.35,min(.5,b.tenue))
  if(s.next<=0&&!b.k&&!a.air&&a.k!=='fall'){if(l.plan==='hit'&&dist(a,b)<2.5){act(b,'hit');s.next=1.9}else if(l.plan==='rush'&&dist(a,b)>2.9){act(b,'rush');s.next=3}else if(l.plan==='tapis'&&!a.k&&!a.sol){a.souffles=2;damage(a,999);tumble(a,angle(b,a),6);s.next=9}}
 }
})
doors.push({id:'lecon',name:'Leçon d\u2019armes',x:-33.4,z:69.1,facing:0,open(){const n=folk.find(n=>n.id==='brune');speak('Dame Brune, maîtresse d\u2019armes',learned?'Un rappel ne fait de mal à personne. Dix gestes, trois minutes.':'Dix gestes, trois minutes. Après ça, on t\u2019appellera chevalier sans sourire.',[['En garde',startLesson],['Plus tard',hush]],n)}})
doors.push({id:'honneur',name:'Tableau d\u2019honneur',x:0,z:81.6,facing:0,open(){openSheet({id:'honneur',name:'Tableau d\u2019honneur',who:'Hermine, garde',tabs:['honneur'],say:'Les noms qu\u2019on murmure sur la place.',facing:0})}})
const honours=()=>{const me=myKnight(),seen=new Set(),list=[{k:me,me:true,code:encodeKnight(me)}];const add=(k,tag)=>{const code=encodeKnight(k);if(!list.some(q=>q.code===code))list.push({k,tag,code})};for(const o of online.values())add(o.k,'en ligne');friends.forEach(c=>add(decodeKnight(c),'ami'));for(const k of passing.values())add(k,'de passage');return list.sort((x,y)=>y.k.wins-x.k.wins).slice(0,12)}
panes.honneur=(body,cta)=>{
 cta.hidden=true;const list=honours();$('#sheetNote').textContent=list.length>1?'Victoires annoncées par chaque chevalier, sans contrôle.':'Tu es seul au tableau. Ajoute un ami au Registre, ou partage la page.'
 body.className='pane';body.replaceChildren(...list.map((q,i)=>{const b=make('div','champion'+(q.me?' on':''));if(!R.software&&typeof HTMLCanvasElement==='function')b.append(still('chevalier',q.code));const s=make('div');s.append(make('small','',(i+1)+(i?'e':'er')+(q.me?' · toi':' · '+q.tag)),make('strong','',knightName(q.k.name)),make('span','',q.k.wins+(q.k.wins>1?' victoires':' victoire')));b.append(s);return b}))
}
el('#play',o=>{const usual=o.onclick;o.onclick=(...x)=>{if($('#rival').value==='lecon'){$('#rival').value=niveau;oldPause=false;$('#menu').close();startLesson();return}if(school||foeLook?.lesson){foeLook=null;closeLesson()}return usual?.(...x)}})
const offerLesson=()=>el('#lessonOffer',o=>o.hidden=bot||!!school||roam.active||learned||purse.duels>2)
el('#lessonOffer',o=>o.onclick=()=>{startLesson();offerLesson()});listeners.push(name=>{if(name==='round'||name==='town')offerLesson()});offerLesson()
//@@ cours.js
'use strict'
let habiller=null
const freestone=[0xdcb586,0xd0a577,0xe5c297,0xc99a6a],slab=(g,x,y,z,w,h,d,k)=>box(g,x,y,z,w,h,d,freestone[abs(Math.round(k))%4])
const courts=['all','marche','pont'],courtNames={all:'aux Quatre terrasses',x:'aux Rampes latérales',z:'aux Belvédères',marche:'dans la Cour du marché',pont:'sur la Passerelle'}
staging=()=>wire?wire.arene||'all':foeLook?.lesson?'all':tour&&foeLook?.champion?courts[tour.at]:contract==='etals'?'marche':contract==='passerelle'?'pont':''
dressing.pont.raise=()=>{
 if(dressing.pont.g)return
 const g=dressing.pont.g=group(land),H=1.5,W=1.9,top=6,foot=10.4,run=foot-top,tilt=Math.atan(H/run),oaks=[0xcf9157,0xbd7d47,0xc68850],arches=[-3.9,0,3.9]
 box(g,0,H/2-.07,0,2*top,H-.14,2*W-.3,0x8a5638)
 for(const f of [-1,1]){
  for(let r=0;r<4;r++)for(let i=-8;i<=8;i++){
   const x=i*.74+(r%2?.37:0),y=.17+r*.335;if(abs(x)>top-.3||arches.some(c=>abs(x-c)<(y<.6?1.16:1.06-(y-.6)*.62)))continue
   slab(g,x,y,f*(W-.08),.71,.305,.15,i*3+r*5+30)
  }
  for(const c of arches){
   box(g,c,.28,f*(W-.17),1.6,.56,.06,0x2a1c2c);cyl(g,c,.5,f*(W-.17),.76,.06,0x2a1c2c,22).rotation.x=PI/2
   for(let j=-4;j<=4;j++){const v=j*PI/8.7;slab(g,c+.87*sin(v),.5+.87*cos(v),f*(W-.03),.31,.25,.2,j?j+6:2).rotation.z=-v}
   for(const q of [-1,1])slab(g,c+q*.88,.24,f*(W-.03),.25,.48,.2,q+7)
   box(g,c,1.39,f*(W+.03),.26,.32,.16,0xf3d9ab)
   for(let k=-3;k<=3;k++){const h=.5+sqrt(.74*.74-(k*.2)**2);cyl(g,c+k*.2,h/2,f*(W-.1),.024,h,ink,6);if(k%2===0)egg(g,c+k*.2,.42,f*(W-.07),.042,.042,.03,gold,8)}
   for(const y of [.2,.42,.86])box(g,c,y,f*(W-.1),1.42*(y>.8?.84:1),.045,.035,ink)
  }
  for(const x of [-1.95,1.95]){
   const color=f>0?0x2456a8:0xad2924;box(g,x,.9,f*(W+.025),.56,.66,.03,color);box(g,x,1.25,f*(W+.04),.7,.06,.06,brass)
   const flag=group(g,x,0,f*(W+.045));flag.rotation.y=f>0?PI:0;panel(flag,[[-.28,.57,0],[.28,.57,0],[0,.36,0]],color);sunBadge(flag,0,.97,-.012,.31,gold)
  }
  box(g,0,H-.1,f*(W-.03),2*top,.13,.2,0xf0cf9f);box(g,0,H+.02,f*(W-.1),2*top,.07,.11,brass)
  for(const s of [-1,1]){
   slab(g,s*top,H/2+.02,f*(W+.02),.44,H+.04,.36,s+f+8);box(g,s*top,H+.07,f*(W+.02),.52,.1,.42,0xf0cf9f);egg(g,s*top,H+.26,f*(W+.02),.16,.17,.16,gold,12)
   box(g,s*(top+run/2),H/2+.02,f*(W-.1),hypot(run,H),.07,.11,brass).rotation.z=-s*tilt
  }
 }
 for(let i=0;i<32;i++)box(g,-top+.1875+i*.375,H-.05,0,.357,.1,2*W-.02,oaks[i%3])
 for(const s of [-1,1])for(let j=0;j<14;j++){
  const x=foot-run*(j+.5)/14,y=(foot-x)*H/run;box(g,s*x,y-.05,0,run/14/cos(tilt)-.012,.1,2*W-.02,oaks[(j+s+3)%3]).rotation.z=-s*tilt
  if(y>.2){box(g,s*x,y/2-.07,0,run/14+.01,y-.13,2*W-.3,0x8a5638);for(const f of [-1,1])slab(g,s*x,y/2-.06,f*(W-.08),run/14-.015,y-.1,.15,j*3+f+9)}
 }
 ring(g,0,0,.96,.13,0x305da4,H+.012);ring(g,0,0,.74,.035,gold,H+.013)
 for(let i=0;i<8;i++){const ray=group(g,0,H+.016,0);ray.rotation.y=i*PI/4;panel(ray,[[-.08,0,.32],[0,0,.68],[.08,0,.32]],0xffe6aa)}
 batch(g);g.children[0].castShadow=true;habiller?.(g.children[0])
}
const stalls=[],rolling=[];let fruits=null,fruitNo=0
const fruitLimit=R.software?0:84,apple=new T.Object3D()
const trades={
 pommes:{toile:[0xc7392f,0xf6e6c4],fruits:[0xd23b2f,0x8fb63f,0xe6b53a]},
 pains:{toile:[0xe0a03a,0xf8ecd2],fruits:[0xd79a52,0xc07f3c,0xe6b878]},
 etoffes:{toile:[0x6a3d92,0xe9d6f0],fruits:[0x2456a8,0xb3322c,0xe0a93a,0x2f8f6a]},
 pots:{toile:[0x2f7d86,0xe6f1ea],fruits:[0xb7633a,0x9c4f30,0xcf8456]},
 choux:{toile:[0x3f8f4c,0xf3ecca],fruits:[0x7fae4a,0x9cc765,0x5f8f3b]},
 epices:{toile:[0xd9682c,0xfbe6bd],fruits:[0xe3a02c,0xb5381f,0x7a3f22]},
 poissons:{toile:[0x2a62b0,0xe4eef8],fruits:[0xeaf6fc,0xe8622c,0xcfe8f4]}}
function dressStall(kind,x,z){
 const {toile,fruits:c}=trades[kind],h=atan2(x,z),g=group(dressing.marche.g,x,0,z),base=group(g),roof=group(g),oak1=0x9d6740,oak2=0x86522f;g.rotation.y=h
 box(base,0,.9,-.28,2.34,.09,.98,0xba8049);box(base,0,.3,.05,2.1,.07,.6,oak2)
 for(let k=-3;k<=3;k++)box(base,k*.315,.47,-.71,.292,.78,.06,k%2?0x8f5a34:oak1)
 for(const f of [-1,1]){box(base,f*1.1,.47,-.27,.07,.8,.88,oak2);box(roof,f*1.12,1.1,-.7,.09,2.2,.09,0x6f4026);box(roof,f*1.12,1.21,.52,.09,2.42,.09,0x6f4026);egg(base,f*1.12,.94,-.72,.05,.05,.03,brass,8)}
 if(kind==='etoffes')for(let i=0;i<9;i++)box(base,-.78+(i%3)*.78,1+Math.floor(i/3)*.1,-.28,.62-.06*Math.floor(i/3),.09,.46,c[i%4])
 else if(kind==='pots')for(let i=0;i<8;i++){const X=-.9+(i%4)*.6,Z=i>3?-.02:-.5;cyl(base,X,1.08,Z,.1+.04*(i%2),.26,c[i%3],10,.15);cyl(base,X,1.24,Z,.12+.03*(i%2),.05,c[(i+1)%3],10)}
 else for(let b=-1;b<=1;b++){
  box(base,b*.74,.99,-.3,.66,.1,.72,oak2);for(const f of [-1,1])box(base,b*.74,1.05,-.3+f*.35,.68,.16,.03,oak1)
  for(let i=0;i<9;i++){const X=b*.74+((i%3)-1)*.2,Z=-.3+(Math.floor(i/3)-1)*.21,Y=1.1+(i===4?.09:0);if(kind==='poissons')continue;else if(kind==='pains')egg(base,X,Y,Z,.1,.075,.13,c[(i+b+3)%3],8);else if(kind==='epices')cyl(base,X,Y,Z,.02,.16,c[(b+4)%3],8,.1);else egg(base,X,Y,Z,kind==='choux'?.12:.09,kind==='choux'?.11:.09,kind==='choux'?.12:.09,c[(i*2+b+4)%3],8)}
 }
 if(kind==='poissons'){const M=new Mason();for(let b=-1;b<=1;b++)for(let i=0;i<6;i++)couche9(M,['sardine','rouget','maquereau'][b+1],b*.74+((i%3)-1)*.19,1.045+.03*floor(i/3),-.3+(floor(i/3)-.5)*.16,PI/2+.12*sin(i*5+b),.44);M.build(g,{cast:false})}
 for(let k=-3;k<=3;k++){const q=toile[abs(k)%2];box(roof,k*.362,2.31,-.1,.366,.045,1.62,q).rotation.x=-.17;panel(roof,[[k*.362-.18,2.19,-.9],[k*.362+.18,2.19,-.9],[k*.362,1.95,-.9]],q);panel(roof,[[k*.362+.18,2.19,-.898],[k*.362-.18,2.19,-.898],[k*.362,1.95,-.898]],q)}
 for(const f of [-1,1])box(roof,0,f>0?2.42:2.17,f>0?.68:-.88,2.6,.06,.06,0x6f4026)
 batch(base);batch(roof);for(const q of [base,roof])if(q.children[0]){q.children[0].castShadow=true;habiller?.(q.children[0])}
 const s={x,z,h,g,base,roof,kind,c,hp:2,up:true,shake:0,by:-1,fall:0,feet:[-.58,.58].map(u=>({x:x+u*cos(h),z:z-u*sin(h)}))};stalls.push(s);return s
}
dressing.marche.raise=()=>{
 if(dressing.marche.g)return
 const g=dressing.marche.g=group(land),s=group(g),H=1.9,W=2.9,foot=6.4,top=10.2,end=13.7,n=14,run=(top-foot)/n
 for(let j=0;j<n;j++){
  const x=foot+run*(j+.5),y=H*(j+.5)/n;for(let k=-1;k<=1;k++)slab(s,x,y/2,k*W*.667,run+.012,y,W*.667-.02,j*2+k+8)
  box(s,x-run/2+.03,y-.02,0,.06,.05,2*W-.04,0xf6dfb4)
 }
 box(s,(top+end)/2,H/2-.07,0,end-top-.1,H-.14,2*W-.2,0x8a5638)
 for(let i=0;i<5;i++)for(let j=0;j<8;j++)box(s,top+.35+i*.7,H-.05,-W+.3625+j*.725,.68,.1,.705,(i+j)%2?0xe9cda0:0xc9905e)
 for(let r=0;r<5;r++){
  const y=.19+r*.37;for(const f of [-1,1])for(let i=0;i<5;i++)slab(s,top+.35+i*.7,y,f*(W-.08),.68,.34,.16,i+r*3+f+4)
  for(let j=0;j<8;j++)slab(s,end-.07,y,-W+.36+j*.725,.15,.34,.7,j+r*2)
 }
 for(const f of [-1,1]){box(s,(top+end)/2,H+.02,f*(W-.06),end-top,.07,.12,brass);box(s,(foot+top)/2,H/2+.05,f*(W-.06),hypot(top-foot,H),.08,.12,brass).rotation.z=Math.atan(H/(top-foot))}
 batch(s);s.children[0].castShadow=true;habiller?.(s.children[0])
 {const s=dressing.marche.arc=group(g)
 for(const f of [-1,1]){cyl(s,end-.06,H+1.02,f*1.42,.17,2.04,0xf0cf9f,14);for(const y of [H+.08,H+2.04])box(s,end-.06,y,f*1.42,.46,.16,.46,0xe5c297)}
 for(let j=-5;j<=5;j++){const v=j*PI/10.6;slab(s,end-.06,H+2.1+1.42*cos(v),1.42*sin(v),.36,.36,.47,j+7).rotation.x=v}
 cyl(s,end-.06,H+2.2,0,.52,.14,gold,24).rotation.z=PI/2;cyl(s,end-.14,H+2.2,0,.4,.05,0xffeeb0,24).rotation.z=PI/2
 for(let i=0;i<12;i++){const v=i*tau/12,r=i%2?.72:.82;const ray=box(s,end-.06,H+2.2+r*cos(v),r*sin(v),.09,i%2?.26:.4,.11,i%2?brass:gold);ray.rotation.x=v}
 batch(s);s.children[0].castShadow=true;habiller?.(s.children[0])}
 const cords=group(g);for(let i=0;i<5;i++){
  const h=i*PI/5+.31,L=19.6;for(let k=-15;k<=15;k++){const u=k/15,x=L*u*sin(h),z=L*u*cos(h),y=6.7-1.5*(1-u*u),q=group(cords,x,y,z);q.rotation.y=h+PI/2;panel(q,[[-.24,0,0],[.24,0,0],[0,-.5,0]],[0xc7392f,0xf6d36a,0x2456a8,0xf3ecca,0x3f8f4c][abs(k+i)%5]);panel(q,[[.24,0,.004],[-.24,0,.004],[0,-.5,.004]],[0xc7392f,0xf6d36a,0x2456a8,0xf3ecca,0x3f8f4c][abs(k+i)%5]);box(q,0,.01,0,1.33,.018,.018,0x6b4a35)}
 }
 batch(cords);habiller?.(cords.children[0])
 for(const [kind,x,z] of [['pommes',4.2,7.3],['etoffes',-1,8.7],['pains',-5.9,6.2],['poissons',-8.5,.4],['choux',-4.2,-7.4],['pots',.9,-8.7],['epices',5.6,-6.5]])dressStall(kind,x,z)
 if(fruitLimit){fruits=new T.InstancedMesh(new T.SphereGeometry(.09,8,6),new T.MeshLambertMaterial({color:0xffffff}),fruitLimit);for(let i=0;i<fruitLimit;i++)fruits.setColorAt(i,new T.Color(0xffffff));fruits.count=0;fruits.frustumCulled=false;fruits.castShadow=true;g.add(fruits)}
}
function breakStall(s,h,p=null){
 if(!s.up)return
 s.up=false;s.fall=.001;s.base.visible=false;s.tip=cos(h-s.h)>0?1:-1
 foley(1500,180,.34,.45);foley(3000,500,.2,.26);tone(120,48,.24,'triangle',.2);burst({x:s.x,z:s.z,floor:0,h},h,'dust')
 for(const f of s.feet)shards(f.x,.85,f.z,h,6,9,.4)
 for(let i=0;i<14&&fruitLimit;i++){
  const k=fruitNo++%fruitLimit,v=Math.random()*tau,r=rolling[k]={x:s.x+(i%5-2)*.42*cos(s.h),z:s.z-(i%5-2)*.42*sin(s.h),y:1.1+Math.random()*.2,vx:1.9*sin(v)-sin(h)*3.4*Math.random(),vz:1.9*cos(v)-cos(h)*3.4*Math.random(),vy:1.6+Math.random()*2.4,size:.8+Math.random()*.5,rest:false}
  fruits.setColorAt(k,new T.Color(s.c[i%s.c.length]));r.k=k
 }
 if(fruits?.instanceColor)fruits.instanceColor.needsUpdate=true
 if(p){const loss=min(5,p.hp-1);if(loss>0)damage(p,loss);if(bot)say('Dans l\u2019étal !'+(loss>0?'  \u2212'+loss+' PV':''),1.1);cheer(1.3)}
 signal('stall',{s,p})
}
function knockStall(s,h){s.shake=1;foley(1100,230,.16,.3);if(--s.hp<=0)breakStall(s,h)}
function stepStalls(d){
 for(const s of stalls){
  if(s.up){
   for(const p of fighters){
    if(p.air||p.floor>.6)continue
    if((p.k==='hit'||p.k==='kick')&&p.u>.3&&p.u<.6&&s.by!==p.act*2+(p===a)&&dist(p,s)<(p.k==='kick'?1.75:weaponStats[p.weapon].reach+.35)&&abs(angleDiff(angle(p,s),p.h))<.72){s.by=p.act*2+(p===a);knockStall(s,p.h);if(!s.up)break}
    for(const f of s.feet){
     const L=dist(f,p);if(L>=1.2)continue
     const thrown=(p.k==='fall'&&p.u<.39||p.k==='hurt'&&p.u<.7)&&p.force>7.5,charging=p.k==='rush'&&p.u>=rushStart&&p.u<rushEnd
     if(thrown||charging){breakStall(s,p.dir,thrown?p:null);break}
     const k=(1.2-L)/(L||1);p.x+=(p.x-f.x)*k;p.z+=(p.z-f.z)*k;bound(p,radius)
    }
    if(!s.up)break
   }
   if(s.up)for(const o of barrels){
    if(o.state==='air'&&o.y<2.1&&dist(o,s)<1.25){signal('smash',{o,h:o.dir,power:6});breakStall(s,o.dir);break}
    if(o.state==='ground')for(const f of s.feet){const L=dist(f,o);if(L<1.05){const k=(1.05-L)/(L||1);o.x+=(o.x-f.x)*k;o.z+=(o.z-f.z)*k}}
   }
   if(s.shake>0){s.shake=max(0,s.shake-d*3.4);s.g.rotation.z=.055*s.shake*sin(t*46)}
  }else if(s.fall<1){
   s.fall=min(1,s.fall+d/.62);const k=s.fall*s.fall;s.roof.scale.y=1-.55*k;s.roof.position.set(0,k*(.09-2.31*s.roof.scale.y),-.35*s.tip*k);s.roof.rotation.set(.17*k,.24*s.tip*k,.05*s.tip*sin(k*PI))
  }
 }
 let n=0
 for(const r of rolling)if(r){
  if(!r.rest){r.vy-=14*d;r.x+=r.vx*d;r.z+=r.vz*d;r.y+=r.vy*d;const g=level(r.x,r.z)+.08*r.size
   if(r.y<g){r.y=g;r.vy=abs(r.vy)>1?-r.vy*.4:0;const k=Math.exp(-2.1*d);r.vx*=k;r.vz*=k;if(hypot(r.vx,r.vz)<.07&&!r.vy)r.rest=true}}
  apple.position.set(r.x,r.y,r.z);apple.scale.setScalar(r.size);apple.updateMatrix();fruits.setMatrixAt(r.k,apple.matrix);n=max(n,r.k+1)
 }
 if(fruits){fruits.count=n;if(n)fruits.instanceMatrix.needsUpdate=true}
}
function restock(){
 rolling.length=0;fruitNo=0;if(fruits)fruits.count=0
 for(const s of stalls){Object.assign(s,{hp:2,up:true,shake:0,by:-1,fall:0});s.base.visible=s.roof.visible=true;s.roof.position.set(0,0,0);s.roof.rotation.set(0,0,0);s.roof.scale.y=1;s.g.rotation.z=0}
}
skirt=(p,w)=>{
 if(layout!=='marche')return null
 const dx=w.x-p.x,dz=w.z-p.z,L=hypot(dx,dz);if(L<.6)return null
 let first=1e9,hit=null
 for(const s of stalls)if(s.up){const u=((s.x-p.x)*dx+(s.z-p.z)*dz)/L,off=((s.x-p.x)*dz-(s.z-p.z)*dx)/L;if(u>.1&&u<L&&abs(off)<1.72&&u<first){first=u;hit={s,off}}}
 if(!hit)return null
 const k=(hit.off>0?-1:1)*2.05;return {x:hit.s.x+dz/L*k,z:hit.s.z-dx/L*k}
}
function clearSight(){
 const cx=camera.position.x,cz=camera.position.z,dx=a.x-cx,dz=a.z-cz,L=hypot(dx,dz)||1
 dressing.marche.arc.visible=!(cx>11.6&&abs(cz)<5.4)
 for(const s of stalls){
  const u=((s.x-cx)*dx+(s.z-cz)*dz)/L,off=abs((s.x-cx)*dz-(s.z-cz)*dx)/L,between=u>-1.6&&u<L-.4&&off<1.9;s.roof.visible=!(between&&s.fall<.5);if(s.up)s.base.visible=!(between&&u<2.6)
 }
}
listeners.push((name,e)=>{
 if(layout!=='marche')return
 if(name==='tick'&&!roam.active)stepStalls(e.d)
 if(name==='draw'&&!roam.active)clearSight()
 if(name==='round')restock()
})
const layouts={all:'Quatre terrasses',x:'Rampes latérales',z:'Belvédères',marche:'Cour du marché',pont:'La Passerelle'},pactPane=panes.contrats
panes.contrats=(body,cta)=>{
 pactPane(body,cta);const list=make('div','places')
 for(const [k,name] of Object.entries(layouts)){const b=button(name,()=>{wanted=k;keep.set('arene',k);tone(440,660,.12,'triangle',.06);renderSheet()},k===wanted?'on':'');b.setAttribute('aria-pressed',String(k===wanted));list.append(b)}
 body.prepend(make('h3','','L\u2019arène de tes duels'),list,make('h3','','Les défis'))
}
listeners.push(name=>{
 if(name!=='round')return
 if(keep.get('arene','all')!==wanted)keep.set('arene',wanted)
 if(bot&&!wire&&!foeLook&&layout in dressing)say('Duel '+courtNames[layout],2.2)
})
if(layouts[keep.get('arene','all')]&&keep.get('arene','all')!=='all'){wanted=keep.get('arene','all');reset()}
//@@
