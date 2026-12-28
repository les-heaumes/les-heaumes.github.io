// Les Heaumes : 23 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l’ordre.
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
const selle13=p=>{const l=p.knight?.look,k=l?.monture;if(!k||k==='pied'||p.live&&!p.live.ride||!steeds[k]||R.software||typeof yard!=='object'||!yard.ready||typeof aisance!=='object')return true;const e=blasons[l.blason]?l.blason:'croix';if(yard.arts.has(e)&&yard.shapes.has(k))return true
 if(!aisance.travaux.some(o=>o.nom==='monture'))etaler((function*(){yield* broderBadge13(e);yield;steedShape(k)})(),'monture');return false}
roam.guests=d=>{
 {const n=online.size*1e4+friends.length*100+passing.size;if(online.size||n!==compte14||t-assis14>.4||t<assis14){assis14=t;compte14=n;seat(d)}}
 oeil14.lire()
 for(const p of crew){
  if(p.id&&p.live&&!p.root.visible){p.x=p.live.x;p.z=p.live.z;p.h=p.live.h}
  if(p.id&&p.vu13!==p.id){if(!selle13(p)){p.root.visible=p.shadow.visible=false;nommer14(p,false);continue}p.vu13=p.id}
  const on=!!p.id&&here.z>21&&dist(p,a)<40&&hypot(camera.position.x-p.x,camera.position.z-p.z)>1.7&&!p.hors12&&!(sheet&&sheet.tab!=='rencontre'&&dist(p,a)<5.5);p.root.visible=p.shadow.visible=on;if(!on){const q=pals.get(p);if(q)q.g.visible=false;nommer14(p,false);continue}
  const L=dist(p,a),X=p.x,Z=p.z,H=p.h;p.salute=max(0,p.salute-d)
  const kind=p.knight.look.monture,up=kind&&kind!=='pied'&&(!p.live||p.live.ride);if(up?p.ride?.kind!==kind:p.ride){if(up){mountUp(p,kind,true);p.ride.m.castShadow=false}else dismount(p,true)}
  if(p.live){
   const g=p.live,gap=hypot(g.x-p.x,g.z-p.z);if(gap>6){p.x=g.x;p.z=g.z;for(const l of p.legs)l.px=null}else{const k=min(1,d*7);p.x=mix(p.x,g.x,k);p.z=mix(p.z,g.z,k)}
   p.h+=angleDiff(g.h,p.h)*min(1,d*9);if(g.wave>(p.waved||0)){p.waved=g.wave;p.salute=1.1}
  }else{
   const rest=gateAngle+p.home[2];p.h+=angleDiff(L<4?angle(p,a):rest+.25*sin(t*.4+p.home[0]),p.h)*min(1,d*3.5)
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
   viewer.set(p.x,p.floor+2.62+(p.ride?.8:0),p.z).project(camera);const px=(viewer.x+1)*innerWidth/2,py=(1-viewer.y)*innerHeight/2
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
 const k=met.knight,code=encodeKnight(k);$('#sheetNote').textContent='Le défi se joue contre l’ordinateur, dans cette tenue.'
 body.replaceChildren(make('p','',list(k).join('\n')),...(met.kind==='guard'?[]:[make('p','code',code)]))
 body.firstChild.style.whiteSpace='pre-line'
 if(met.kind!=='guard'&&!friends.includes(code)){const b=make('button','','Ajouter à mes amis');b.type='button';b.onclick=()=>{addFriend(code);renderSheet()};body.append(b)}
 cta.hidden=false;cta.disabled=false;cta.textContent='Défier';cta.onclick=()=>challenge(k)
 const peer=met.kind==='live'&&met.live&&online.get(met.id?.slice(1))?met.id.slice(1):null
 if(peer){$('#sheetNote').textContent='En direct : vous vous battez l’un contre l’autre, à l’arme de départ, sans tonneaux.';cta.textContent='Défier en direct';cta.onclick=()=>{closeSheet();invite(peer,k)};const b=make('button','','Affronter sa copie');b.type='button';b.onclick=()=>challenge(k);body.append(b)}
}
function addFriend(code){
 const k=decodeKnight(code);if(!k)return 'Ce code n’est pas valable. Vérifie chaque signe.'
 const clean=encodeKnight(k);if(clean===encodeKnight(myKnight()))return 'C’est ton propre code.'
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
 const input=make('input');input.id='friendCode';input.maxLength=140;input.placeholder='ABCD-EFGH-JKL';input.autocomplete='off';input.spellcheck=false;input.setAttribute('aria-label','Code d’un ami');input.value=typed;input.oninput=()=>typed=input.value
 const add=()=>{notice=addFriend(input.value);if(!notice){typed='';notice='Il t’attend sur la place.'}renderSheet()};input.onkeydown=e=>{if(e.key==='Enter')add()}
 const rows=friends.map(c=>{const k=decodeKnight(c);return row(make('span','grow',knightName(k.name)),btn('Défier',()=>challenge(k)),btn('Retirer',()=>{friends.splice(friends.indexOf(c),1);keep.set('amis',friends);renderSheet()}))})
 body.replaceChildren(card,make('h3','','Chevaliers amis'),row(input,btn('Ajouter',add,'gold')),...(notice?[make('p','notice',notice)]:[]),...rows)
 if(link!=='local'){const l=make('label'),c=make('input');c.type='checkbox';c.checked=shareMe;c.onchange=()=>{shareMe=c.checked;keep.set('partage',shareMe);announce()};l.append(c,'Montrer mon chevalier aux autres joueurs');body.append(l)}
 const live=[...online.values()].length;$('#sheetNote').textContent=link==='local'?'Échange ton code : la tenue de ton ami apparaîtra sur ta place.':live?live+(live>1?' joueurs en ligne':' joueur en ligne')+' en ce moment.':'Personne d’autre en ligne pour l’instant.'
}
let sendLive=()=>{},announce=()=>{}
const liaison13={etat:typeof globalThis.claude?.use==='function'?'attente':'absente',de:Date.now(),code:''}
const ouJeSuis=()=>wire?'duel':document.hidden?'cote':partie.courante==='visite'?'visite':typeof accueil==='object'&&accueil.ouvert?'menu':roam.active?'ville':ended?'fin':'duel'
const lieux15=['menu','ville','duel','visite','fin','cote'],libre15=o=>!o.absent&&(['menu','ville','fin'].includes(o.etat)||!o.etat&&o.town)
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
 brioche:{from:'perrine',name:'Une brioche pour la capitaine',pay:25,ask:'Ma brioche sort du four, et la capitaine Maëlle lève l’ancre bientôt. Tu la lui portes, tiède ?',steps:[{talk:'maelle',hint:'Porter la brioche à Maëlle, sur le quai',text:'Une brioche de Perrine ! Encore tiède. Tu cours vite, chevalier.'}]},
 moustique:{from:'lison',name:'Le chat Moustique',pay:30,ask:'Mon chat Moustique a disparu ! Il aime l’odeur du poisson. Tu m’aides à le retrouver ?',steps:[{find:'chat',hint:'Chercher Moustique du côté du port'},{talk:'lison',hint:'Ramener Moustique à Lison',text:'Moustique ! Vilain chat. Merci, merci, merci !'}]},
 pages:{from:'ysee',name:'Les trois pages envolées',pay:35,ask:'Le vent m’a pris trois pages de mon traité. Je les ai vues filer vers l’arène, les lices et le quai.',steps:[{find:'page',count:3,hint:'Retrouver les trois pages d’Ysée'},{talk:'ysee',hint:'Rapporter les pages à Ysée',text:'La page sur les parades était la plus précieuse. Lis-la : bloque au tout dernier moment.'}]},
 sardines:{from:'rozenn',name:'Deux poissons pour l’étal',pay:25,ask:'Mon étal est vide avant midi ! Rapporte-moi deux prises du ponton, n’importe lesquelles.',steps:[{count:2,on:'fish',hint:'Pêcher deux prises au bout du ponton'},{talk:'rozenn',hint:'Livrer la pêche à Rozenn',text:'Belle pêche ! Tu sens la sardine, chevalier. C’est un compliment.'}]},
 lance:{from:'brune',name:'Le cœur de l’écu',pay:30,ask:'Tu crois savoir viser ? Trois passes à la quintaine. Reviens quand tu auras cinq points.',steps:[{on:'quintain',need:5,hint:'Marquer cinq points à la quintaine'},{talk:'brune',hint:'Retrouver Dame Brune',text:'Cinq points, et tu tiens encore debout. Il y a de l’espoir.'}]},
 refrain:{from:'florimond',name:'Un refrain pour la ville',pay:20,ask:'Je compose une chanson sur la politesse. Salue cinq habitants, et j’aurai mon refrain.',steps:[{on:'wave',count:5,hint:'Saluer cinq habitants différents'},{talk:'florimond',hint:'Retrouver Florimond',text:'« Il salua le garde, il salua le vent… » Magnifique. Et c’est toi, le héros !'}]},
 recit:{from:'anselme',name:'Un duel à raconter',pay:35,ask:'Mes histoires sont usées. Gagne un duel, et viens m’en raconter une neuve.',steps:[{on:'win',count:1,hint:'Gagner un duel'},{talk:'anselme',hint:'Raconter le duel à Anselme',text:'Et là, il a reculé ? Ha ! Je la raconterai mieux que toi.'}]}}
const duty=keep.get('services',null)||{open:{},done:[]};if(!duty.open||!Array.isArray(duty.done))Object.assign(duty,{open:{},done:[]})
for(const k of Object.keys(duty.open))if(!errands[k])delete duty.open[k]
const saveDuty=()=>keep.set('services',duty),stepOf=k=>errands[k].steps[duty.open[k]?.s]
function advance(k){
 const o=duty.open[k],e=errands[k];if(!o)return
 o.s++;o.n=0;o.seen=[];if(o.s>=e.steps.length){delete duty.open[k];duty.done.push(k);saveDuty();gain(e.pay,e.name);a.cheerful=2.4;signal('service',{k});if(duty.done.length>=Object.keys(errands).length&&!purse.owned.monture.includes('licorne')){purse.owned.monture.push('licorne');savePurse();speak('Toute la ville te remercie','Les sept services sont rendus. Étoile, la licorne, t’attend à la Ménagerie.',[['L’essayer',()=>guideTo(shops.find(s=>s.id==='menagerie'))],['Plus tard',hush]])}}else{saveDuty();say(e.steps[o.s].hint,3)}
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
 if(k&&!duty.open[k]){speak(who,errands[k].ask,[['D’accord',()=>{duty.open[k]={s:0,n:0};saveDuty();scatter();say(errands[k].steps[0].hint,3.4)}],['Plus tard',hush]],n);return}
 if(k&&duty.open[k]){speak(who,'Alors ? '+stepOf(k).hint+'.',[['J’y vais',hush],['Me guider',()=>guideTo(k)]],n);return}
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
  if(o.kind==='plume'){treasure.push(o.id);keep.set('plumes',treasure);if(treasure.length>=feathers.length){if(!purse.owned.cimier.includes('dore'))purse.owned.cimier.push('dore');savePurse();speak('Les douze plumes d’or','La ville n’a plus de secret pour toi. Le Panache d’or t’attend chez Sœur Isaure.',[['Magnifique',hush]])}else gain(10,'plume d’or '+treasure.length+' sur '+feathers.length)}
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
 goal=o;say('Suis le fil d’or',2);closeSheet()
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
function chart(){
 const X=x=>x+58,Y=z=>104-z,s=svg('svg',{viewBox:'0 0 118 92',class:'chart',role:'img','aria-label':'Plan de Heaumebourg'}),box=(x0,z0,x1,z1,c,r=1)=>svg('rect',{x:X(x0),y:Y(z1),width:x1-x0,height:z1-z0,fill:c,rx:r}),dot=(x,z,r,c)=>svg('circle',{cx:X(x),cy:Y(z),r,fill:c,stroke:'#5a3626','stroke-width':.5})
 s.append(svg('rect',{width:118,height:92,fill:'#f3e2bd'}),svg('rect',{x:X(35.4),y:0,width:40,height:92,fill:'#8fc3d8'}),box(-52,54,-28,83,'#b7cc7e',2),box(-41.4,56,-34.6,80,'#dcc296'),svg('circle',{cx:X(0),cy:Y(20),r:9.4,fill:'#d9a873',stroke:'#8a5a3a','stroke-width':1.2}),box(-1.3,20,1.3,36,'#e8cfa0'),box(-8,30.4,8,36.4,'#e8cfa0'),svg('path',{d:`M${X(0)} ${Y(35)}Q${X(3)} ${Y(43)} ${X(0)} ${Y(52)}`,stroke:'#e8cfa0','stroke-width':5.2,fill:'none'}),box(-29,64.6,30,69.4,'#e8cfa0'),box(28.7,50,35.4,86,'#dbc39a'),box(35,74.8,47,77.2,'#c79a64',.4),box(47,74,51.6,78,'#c79a64',.4),svg('circle',{cx:X(0),cy:Y(67),r:16.6,fill:'#edd6a8',stroke:'#b98a5a','stroke-width':.8}),dot(0,67,2.4,'#8fc3d8'))
 for(let i=0;i<20;i++){const a=i*tau/20+.16;if(abs(abs(angleDiff(a,0))-PI/2)<.2||abs(angleDiff(a,PI))<.25)continue;const x=X(20.6*sin(a)),y=Y(67+20.6*cos(a));s.append(svg('path',{d:`M${x-2.3} ${y+1.6}v-2.4l2.3-2.2l2.3 2.2v2.4Z`,fill:i%3?'#b9604a':'#5f7fa8',stroke:'#5a3626','stroke-width':.35}))}
 const text=(x,z,q,size=3.1)=>svg('text',{x:X(x),y:Y(z),'font-size':size,'text-anchor':'middle',fill:'#4a2f22','font-family':'Rocker,Georgia,serif','font-weight':400},q);s.append(text(0,8.2,'L’Arène'),text(-40,50.2,'Les Lices'),text(46,90,'Le Port'),text(0,90.6,'Hôtel de ville',2.7))
 const pins=[...shops.map(o=>({...o,c:'#d9a441'})),...doors.filter(o=>!o.inside&&o.x>-900).map(o=>({...o,c:'#c9402f'}))]
 for(const p of pins)s.append(dot(p.x,p.z,1.75,p.c));for(const k of Object.keys(duty.open)){const o=whereIs(k);if(o)s.append(svg('path',{d:`M${X(o.x)} ${Y(o.z)}l-2-4.4a2.2 2.2 0 1 1 4 0Z`,fill:'#2f8f6a',stroke:'#fff','stroke-width':.5}))}
 const me=svg('path',{d:'M0-3.2L2.3 2.6L0 1.4L-2.3 2.6Z',fill:'#1742bc',stroke:'#fff','stroke-width':.6,transform:`translate(${X((roomNow?.back||here).x)} ${Y(max((roomNow?.back||here).z,20))}) rotate(${(-(a.h-gateAngle))*180/PI+180})`});s.append(me)
 return {s,pins}
}
panes.carte=(body,cta)=>{
 cta.hidden=true;$('#sheetNote').textContent=treasure.length+' plume'+(treasure.length>1?'s':'')+' d’or sur '+feathers.length+' · '+Object.keys(album).length+' espèce'+(Object.keys(album).length>1?'s':'')+' à l’album'
 const {s,pins}=chart(),open=Object.keys(duty.open)
 body.replaceChildren(s,...(open.length?[make('h3','','Services en cours')]:[]),...open.map(k=>{const b=button('',()=>guideTo(k),'task');b.append(make('strong','',errands[k].name),make('span','',stepOf(k).hint+(duty.open[k].n?' · '+duty.open[k].n+' sur '+stepOf(k).count:'')),make('small','','M’y conduire · +'+errands[k].pay+' pièces'));return b}),make('h3','','Où aller ?'),(()=>{const l=make('div','places');for(const p of pins)l.append(button(p.name,()=>guideTo({name:p.name,x:p.x,z:p.z})));return l})())
}
const openMap=()=>{if(pastime||sheet)return;openSheet({id:'carte',name:'Plan de la ville',who:'Aubin',tabs:['carte'],say:'Touche un lieu : un fil d’or t’y mène.',facing:0})}
const fishes={
 sardine:{name:'Sardine d’argent',size:[12,24],force:.12,odds:9,pay:3,c:[0xb9cbdc,0x5f86b0]},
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
 if(p.state==='pret'){p.state='vol';p.time=0;p.tx=56.8+Math.random()*2.2;p.tz=74+Math.random()*4.6;if(trophy){town.remove(trophy);trophy=null}hush();foley(1450,500,.35,.16);promptHud('…')}
 else if(p.state==='attente'){p.state='retour';p.time=0;promptHud('…','Trop tôt ! Attends que le bouchon plonge')}
 else if(p.state==='touche'){p.state='lutte';p.time=0;p.tension=.45;p.haul=.18;p.over=p.slack=0;const f=fishes[p.id];p.force=f.force;peche9.ferre(p);tone(330,660,.16,'triangle',.1);foley(900,300,.3,.2);promptHud('Mouliner','Maintiens pour ramener, relâche si ça force trop');el('#reel',o=>o.hidden=false)}
}
function fishStep(d){
 const p=pastime;p.time+=d;if(p.arrive<1){p.arrive=min(1,p.arrive+d/.5);const k=ease(p.arrive),[X,Z]=pecheur.ici,w=toWorld(mix(p.de[0],X,k),mix(p.de[1],Z,k));a.x=w.x;a.z=w.z;here={x:mix(p.de[0],X,k),z:mix(p.de[1],Z,k)};a.floor=ground(here.x,here.z)}
 const tip=a.hands[1].hand.localToWorld(pecheur.bout.clone()),q=toTown(tip.x,tip.z);let bx=p.x,bz=p.z,by=seaLevel+.02
 const won=p.state==='prise';p.lift=mix(p.lift||0,won?1:0,min(1,d*8));a.h+=angleDiff(gateAngle+(won?PI/2-.36:-PI/2),a.h)*min(1,d*7);rod.visible=!won;pecheur.corps(p,d)
 if(p.state==='pret'){bx=q.x;bz=q.z;by=tip.y-.7}
 if(p.state==='vol'){const u=ease((p.time-.2)/.75);bx=mix(q.x,p.tx,u);bz=mix(q.z,p.tz,u);by=mix(tip.y-.7*(1-clamp(p.time/.16)),seaLevel,u)+1.7*sin(PI*u);if(p.time>=.95){p.state='attente';p.time=0;p.x=p.tx;p.z=p.tz;plouf9(p.x,p.z);p.wait=2.2+Math.random()*4.6;p.tease=.9+Math.random();foley(700,240,.3,.2);tone(210,120,.14,'sine',.08);promptHud('Remonter')}}
 if(p.state==='attente'){by+=.03*sin(t*2.6);p.tease-=d;if(p.tease<0){by-=.07*sin(PI*clamp(-p.tease/.22));if(p.tease<-.22)p.tease=.8+Math.random()*1.6}if(p.time>p.wait){p.state='touche';p.time=0;p.id=bite();cercle9m(p.x,p.z,1.1,.7);goutte9(p.x,seaLevel+.05,p.z,6,.6,1.3);foley(520,180,.4,.3);tone(880,440,.12,'square',.05);globalThis.navigator?.vibrate?.(60);promptHud('Ferrer !')}}
 if(p.state==='touche'){by-=.34+.06*sin(t*24);if(p.time>1.05-.3*fishes[p.id].force){p.state='retour';p.time=0;promptHud('…','Il s’est décroché. Ferre plus vite !')}}
 if(p.state==='lutte'){
  const surge=.5+.5*sin(t*(2.1+2*p.force)+p.time)*sin(t*.9);p.tension=clamp(p.tension+(held?(.42+.75*p.force*surge)*d:-(.62-.2*p.force*surge)*d));p.haul=clamp(p.haul+(held?(.3-.16*p.force)*d:-.05*(.4+p.force)*d))
  p.over=p.tension>.93?p.over+d:0;p.slack=p.tension<.06?p.slack+d:0;bx=mix(p.tx,q.x+.9,p.haul)+.25*sin(t*3.1);bz=mix(p.tz,q.z,p.haul)+.5*sin(t*2.3);by-=.16+.1*sin(t*9);p.x=bx;p.z=bz
  el('#reel',o=>{o.style.setProperty('--tension',p.tension.toFixed(3));o.style.setProperty('--haul',p.haul.toFixed(3));o.classList.toggle('hot',p.tension>.82)})
  if(p.over>.42){p.state='retour';p.time=0;peche9.lache(p,true);foley(2600,900,.2,.25);promptHud('…','La ligne a cassé ! Relâche quand ça chauffe')}else if(p.slack>1.1){p.state='retour';p.time=0;peche9.lache(p,true);promptHud('…','Trop de mou, il est parti')}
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
 line2();el('#lance',o=>o.hidden=false);say('Frappe quand l’aiguille passe sur l’or',3.2);hudKey=''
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
 alizee:{name:'Dame Alizée',motto:'Elle te tient à bout de lance.',tip:'Rapproche-toi vite, sa lance n’aime pas le corps à corps.',skill:.8,look:{armure:'argent',heaume:'bec',cimier:'blanc',cape:'givre',ecu:'targe',lame:'mer',blason:'croix'},weapon:'spear',manner:{ruse:'estoc',speed:1.1,guard:1,calm:.95,rush:.3,far:2.86,wit:.5}},
 barnabe:{name:'Barnabé Tonnelet',motto:'Il vit au milieu des tonneaux.',tip:'Reste mobile et prends-lui ses munitions.',skill:.75,look:{armure:'rose',heaume:'rond',cimier:'eventail',cape:'tournoi',ecu:'rose',lame:'claire',blason:'renard'},weapon:'sword',manner:{ruse:'tonneau',speed:1.15,guard:1,barrel:.22,hunt:true,rush:.5,wit:.45}},
 fulmine:{name:'Fulmine l’Éclair',motto:'Elle fonce, et sa lame suit.',tip:'Bloque de face ou écarte-toi au cercle.',skill:.85,look:{armure:'email',heaume:'loup',cimier:'flamme',cape:'aurore',ecu:'rayon',lame:'braise',blason:'soleil'},weapon:'sword',manner:{ruse:'charges',speed:1.24,guard:.95,calm:.78,rush:1,wit:.7}},
 gontran:{name:'Gontran la Muraille',motto:'Il attend. Il attend encore.',tip:'Un coup de pied brise sa garde, une saisie aussi.',skill:.95,look:{armure:'ebene',heaume:'droit',cimier:'couronne',cape:'echiquier',ecu:'ecu',lame:'obsidienne',blason:'rempart'},weapon:'sword',manner:{ruse:'riposte',speed:.86,guard:1.9,calm:1.25,rush:.2,wit:.5}},
 hersende:{name:'Hersende Main-de-Fer',motto:'Elle préfère les mains aux lames.',tip:'Dégage-toi quand l’anneau s’allume. Garde tes distances.',skill:.95,look:{armure:'jade',heaume:'barbute',cimier:'ailes',cape:'losange',ecu:'rose',lame:'mer',blason:'forge'},weapon:'sword',manner:{ruse:'etreinte',speed:1.14,guard:1.05,calm:.88,rush:.4,grapple:.62,wit:.7}},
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
 cta.hidden=false;cta.disabled=false;cta.textContent=tour?'Entrer en lice':'S’inscrire';cta.onclick=()=>{if(!tour){enlist();closeSheet();announceBout()}else{const n=tour;closeSheet();tour=n;bout()}}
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
  ardoises:{name:'Dalles d’ardoise',price:70,s:6,a:0x6d7684,b:0,g:.30},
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
  nuit:{name:'Chaux nuit, filet d’or',price:50,s:11,a:0x34406a,b:0xf0c465},
  pochoirRoses:{name:'Pochoir aux roses',price:95,s:17,a:0xf3e4c8,b:0xa83c34},
  pochoirVert:{name:'Pochoir vert et crème',price:95,s:17,a:0x8fae8a,b:0xfaf0d6},
  pochoirNuit:{name:'Pochoir d’or sur nuit',price:110,s:17,a:0x2c3560,b:0xf0bd4f},
  faience:{name:'Faïence bleue et chaux',price:140,s:18,a:0xf6efe0,b:0x1f4fa8},
  faienceVerte:{name:'Faïence verte et chaux',price:140,s:18,a:0xf6efe0,b:0x1f7a58},
  millefleurs:{name:'Mille-fleurs, fond vert',price:160,s:19,a:0x1f4a3a,b:0xf0c25a},
  millefleursRouge:{name:'Mille-fleurs, fond garance',price:160,s:19,a:0x7c2028,b:0xf4dca0},
  lambrisSauge:{name:'Lambris peint, vert sauge',price:95,s:13,a:0x7f9a78,b:1,g:.5},
  lambrisBleu:{name:'Lambris peint, bleu ardoise',price:95,s:13,a:0x5a7090,b:1,g:.5}},
 bois:{
  origine:{name:'Chêne et bleu ardoise',price:0,a:0x5a3626,b:0x5f6f86},
  brun:{name:'Chêne brun ciré',price:20,a:0x5a3626,b:0x7a4a2c},
  clair:{name:'Chêne clair',price:30,a:0x9a6a3c,b:0xb07a45},
  fumee:{name:'Noir de fumée',price:35,a:0x2c2422,b:0x3a302e},
  lait:{name:'Blanc de lait',price:40,a:0xd9d0bd,b:0xe9e2d2},
  sauge:{name:'Vert sauge',price:45,a:0x4d5f49,b:0x6d8766},
  boeuf:{name:'Rouge sang-de-bœuf',price:45,a:0x5c2620,b:0x87342b},
  roi:{name:'Bleu roi et chêne',price:45,a:0x4a2e20,b:0x274a8c},
  prune:{name:'Prune et bois noir',price:45,a:0x2e2226,b:0x5e3a58},
  miel:{name:'Pin miellé',price:30,a:0xa9713a,b:0xc9903f},
  foret:{name:'Vert forêt',price:45,a:0x24382c,b:0x2f5c46}},
 plafond:{
  solives:{name:'Solives de chêne',price:0},blanches:{name:'Solives blanchies',price:40},ciel:{name:'Ciel étoilé',price:130},rinceaux:{name:'Solives peintes',price:90},caissons:{name:'Caissons dorés',price:150},tente:{name:'Tente à tes couleurs',price:110}},
 rideau:{aucun:{name:'Sans rideau',price:0},lin:{name:'Lin écru',price:30,a:0xe9dcc0,b:0xcdb98e},azur:{name:'Azur, galon d’or',price:45,a:0x2456b0,b:0xf0c65a},garance:{name:'Garance, galon d’or',price:45,a:0xa8262a,b:0xf0c65a},sinople:{name:'Vert, galon crème',price:45,a:0x2a7d57,b:0xf4e2b0},safran:{name:'Safran, galon brun',price:45,a:0xe09a2c,b:0x7a3a20},raye:{name:'Rayés à tes couleurs',price:55,raye:true},velours:{name:'Velours pourpre, glands d’or',price:80,a:0x6a1a34,b:0xffc650,velours:true}},
 porte:{assortie:{name:'Assortie aux boiseries',price:0},azur:{name:'Porte azur',price:25,a:0x28508a},garance:{name:'Porte garance',price:25,a:0x9a2f28},sinople:{name:'Porte verte',price:25,a:0x2f6b4a},safran:{name:'Porte safran',price:25,a:0xc98a2c},noire:{name:'Porte noire',price:25,a:0x2c2826},blanche:{name:'Porte blanche',price:25,a:0xe6dfcf}},
 ebene:{
  naturel:{name:'Bois naturel',price:0},clair:{name:'Chêne clair',price:12,a:0xb98350},miel:{name:'Pin miellé',price:12,a:0xc9903f},brun:{name:'Noyer ciré',price:12,a:0x5c3a24},fumee:{name:'Noir de fumée',price:15,a:0x2e2624},lait:{name:'Blanc de lait',price:15,a:0xe4dccb},
  ardoise:{name:'Bleu ardoise',price:15,a:0x5a7090},sauge:{name:'Vert sauge',price:15,a:0x6f8a66},boeuf:{name:'Rouge sang-de-bœuf',price:15,a:0x8a3429},prune:{name:'Prune',price:15,a:0x5e3a58},dore:{name:'Doré à la feuille',price:60,a:0xffc650,metal:true}},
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
  else if(s<11.5)chaux(p,P,a,b,uMur.w,uMur.z);else if(s<12.5)appareil(p,P,a,b);else if(s<13.5)lambris(p,px,py,P,a,uMur.w,l);else if(s<14.5)brique(p,P,a,b);else if(s<15.5)taille(p,P,a);else if(s<16.5)tenture(p,P,a,b,uMur.z);else if(s<17.5)pochoir(p,P,a,b,uMur.z);else if(s<18.5)faience(p,P,a,b,uMur.z);else if(s<19.5)millefleurs(p,P,a,b,uMur.z);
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
   {vec2 dx=dFdx(vPlan.xy),dy=dFdy(vPlan.xy);float D=dx.x*dy.y-dx.y*dy.x,hx=dFdx(He),hy=dFdy(He),P=max(length(dx),length(dy));vec2 g=vec2(hx*dy.y-hy*dx.y,dx.x*hy-dy.x*hx)/(abs(D)<1e-10?1e-10:D);g*=1.-smoothstep(.006,.022,P);float L=length(g);g*=min(1.,1.1/max(L,.001));Pe+=g;normal=normalize(normal-Pe.x*normalize(vTv)-Pe.y*normalize(vBv));}`)
  .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=Em;')
  .replace('#include <opaque_fragment>',`{vec3 N0=normalize(vNo),TT=normalize(vTg),BB=cross(N0,TT)*vCode.x,N=normalize(N0-Pe.x*TT-Pe.y*BB),O=normalize(uOeilV-vLieu);
   // Le pied des murs et les angles s'assombrissent un peu ; près du feu, tout se réchauffe.
   vec4 c=vec4(vLieu.x-uCoins.x,vLieu.z-uCoins.y,uCoins.z-vLieu.x,uCoins.w-vLieu.z)+vec4(max(0.,N0.x),max(0.,N0.z),max(0.,-N0.x),max(0.,-N0.z))*9.;float coin=max(0.,min(min(c.x,c.y),min(c.z,c.w))),pied=N0.y>.5?9.:max(0.,vLieu.y);outgoingLight*=(1.-.30*exp(-coin*4.2))*(1.-.26*exp(-pied*4.6));
   if(uFeu.w>0.){vec3 F=uFeu.xyz+vec3(0.,.42,0.)-vLieu;float d2=dot(F,F),k=max(0.,dot(N,F)/sqrt(d2))*.75+.25;outgoingLight+=Kc*vec3(1.,.30,.060)*uFeu.w*k*.70/(.62+d2*1.45);}
   outgoingLight+=Kc*tache(N)*.86;
   if(Vl>0.)outgoingLight+=Kc*Vl*pow(1.-clamp(dot(N,O),0.,1.),2.5)*uAmb*1.5; // le velours prend la lumière par le côté
   if(Mt>0.||Gl>.015){vec3 r=reflect(-O,N);float nv=clamp(dot(N,O),0.,1.);vec3 v=Mt>0.?salle9(r):mix(uMurA*.85,vec3(.10,.075,.06),smoothstep(.02,.70,abs(r.y)))*uAmb;if(uFeu.w>0.)v+=feuVu(r,Gl)*3.4;v+=jourVu(r,Gl);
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
 mer9.u={uTime:airs.uTime,uNight:airs.uNight,uCarte:{value:mer9.pret?1:0},shine};m.customProgramCacheKey=()=>'nacre9'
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
 if(typeof document.createElement==='function')later(()=>new T.TextureLoader().load('mer.webp?v=64',q=>{q.colorSpace=T.SRGBColorSpace;q.anisotropy=4;q.generateMipmaps=true;q.minFilter=T.LinearMipmapLinearFilter;const pose=()=>{mer9.carte=q;mer9.pret=true;const m=nacre9();for(const k of [m,...mer9.clones||[]])k.map=q;mer9.u.uCarte.value=1;R.initTexture?.(q)};pose()},undefined,()=>{}),700)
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
 M.box(.4,3.5,0,11.7,.26,.3,oak,3);M.cyl(.4,3.1,0,.02,.02,.7,iron,0,5);M.lathe(.4,2.72,0,[[.82,-.05],[.9,0],[.82,.05]],0x7a4a2c,3,20);for(let i=0;i<4;i++)M.box(.4,2.72,0,1.7,.05,.05,oak,3,{ry:i*PI/4});for(let i=0;i<8;i++){const h=i*PI/4;candle(M,.4+.84*sin(h),2.76,.84*cos(h))}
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
 {id:'ondine',name:'Ondine',job:'tavernière',at:[inn.x+2.6,inn.z+2.95],turn:0,do:'attend',keeps:true,spec:{skin:skins[3],hair:hairs[1],style:'chignon',top:0xf6ead0,robe:0x9a3a3a,trim:0xf6c244,apron:0xf6ead0,scarf:0x2f8f6a,belly:.03,laugh:true},lines:['Ici, le perdant paie la première tournée de jus de pomme.','Le nom de la maison ? C’est le rival qui l’a choisi. Il s’est assis là, et il a attendu.']},
 {id:'groslouis',name:'Gros-Louis',job:'débardeur',at:[inn.x+4.95,inn.z-2.9],turn:PI/2,do:'bras',spec:{skin:skins[1],hair:hairs[0],style:'chauve',beard:'pleine',top:0xb52a2a,low:0x3a3f55,belly:.1,boots:true,frown:.26},lines:['Je décharge douze tonneaux à l’heure. Et toi ?']},
 {id:'pernelle',name:'Pernelle',job:'charpentière',at:[inn.x-3.1,inn.z+.62],turn:0,do:'assis',spec:{skin:skins[4],hair:hairs[4],style:'tresses',top:0x2f7391,low:0x5a4a33,sit:true,hat:'fichu',hatColor:0xe0702f},lines:['La charpente de l’arène, c’est moi. Les tonneaux qui la frappent, c’est toi.','J’ai monté un pont au milieu du sable. Pour l’essayer, vois le tableau de la place.','Une bonne table se juge au bruit des chopes.']},
 {id:'tibere',name:'Tibère',job:'chroniqueur',at:[inn.x+2.7,inn.z-2.32],turn:PI,do:'assis',spec:{skin:skins[0],hair:0xb9b4ae,style:'court',beard:'longue',beardColor:0xb9b4ae,top:0x5a3a6a,low:0x3a3f55,trim:0xf6c244,sit:true,hat:'beret',hatColor:0x2a2430},lines:['J’écris l’histoire du Tournoi. Il me manque la fin.','Le Loup n’a jamais dit son nom. On dit qu’il l’a perdu aux mérelles.']}])lodge(c)
works.push(()=>{const g=group(town,inn.x-2.2,0,inn.z+2.4),q=petMesh('chat',g);q.gait.uGait.value.set(0,0,.15,0);g.rotation.y=2.4;g.scale.setScalar(1.1)})
function rumor(){
 const left=feathers.map((p,i)=>[p,i]).filter(([,i])=>!treasure.includes(i));if(!left.length)return ['Tu as trouvé toutes les plumes ? Alors c’est toi, la rumeur.',null]
 const [p,i]=left[floor(rand()*left.length)],z=zones.find(z=>inside(z,...p,.6))||{name:'la vieille ville'};return ['On a vu briller une plume d’or. Du côté de : '+z.name+'. Tu n’as rien entendu de moi.',{name:'une plume d’or',x:p[0],z:p[1]}]
}
doors.push({id:'comptoir',name:'Commander',...inRoom('taverne',2.6,.95),facing:0,inside:true,open(){
 const n=folk.find(n=>n.id==='ondine');speak('Ondine, tavernière','Qu’est-ce que je te sers, champion ?',[['Une rumeur',()=>{const [text,to]=rumor();speak('Ondine, tavernière',text,to?[['J’y vais',()=>{leaveRoom();pendingGoal=to}],['Plus tard',hush]]:[['Santé !',hush]],n)}],['Un jus de pomme · 2',()=>{if(purse.coins<2){speak('Ondine, tavernière','Reviens avec deux pièces. Le jus attendra.',[['Entendu',hush]],n);return}purse.coins-=2;savePurse();hudKey='';a.cheerful=6;a.salute=1.1;coinSound();speak('Ondine, tavernière','Pressé de ce matin. À ta santé !',[['Santé !',hush]],n)}]],n)}})
doors.push({id:'bras',name:'Bras de fer',...inRoom('taverne',3.25,-2.9),facing:0,inside:true,open:goWrestle})
doors.push({id:'mur',name:'Mur des champions',...inRoom('taverne',-5.0,.3),facing:0,inside:true,open(){openSheet({id:'tournoi',name:'Mur des champions',who:'Tibère',tabs:['tournoi'],say:'Chaque écu porte un nom. Le ruban d’or dit que tu l’as battu.',facing:0})}})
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
 viser(pastime);const vL9=V();a.pose=pastime.pose;el('#lance',o=>{o.hidden=false;o.classList.add('bras')});say('Pousse quand l’aiguille passe sur l’or',3);hudKey=''
 const finishBras=won=>{const p=pastime;p.over=true;p.label='Encore';hudKey='';foley(190,80,.16,.22);if(won){const pay=[6,9,12][level3];strength=min(2,level3+1);keep.set('bras',strength);purse.coins+=pay;savePurse();coinSound();a.cheerful=3;cheer(.5);speak('Gros-Louis, débardeur',(level3<2?'Bon. D’accord. La prochaine fois, je ne te laisse pas gagner.':'Deux fois ? Tu as mangé quoi ce matin ?')+'\n+'+pay+' pièces',[['Encore',()=>pastime?.key('act')],['Merci du jeu',()=>pastime?.end()]])}
  else speak('Gros-Louis, débardeur','Ha ! La mer m’a fait des bras plus gros que ton heaume.',[['Revanche',()=>pastime?.key('act')],['J’abandonne',()=>pastime?.end()]])}
}
const offsetTo=(x,z)=>{const w=toWorld(x,z);return {x:w.x-a.x,z:w.z-a.z}}
const furnishings={
 plante:{name:'Oranger en pot',price:50,at:[2.95,-2.95],block:.36,make:M=>{M.lathe(0,0,0,[[.24,0],[.32,.3],[.36,.42],[.3,.43]],0xb9603c,0,14);M.cyl(0,.72,0,.05,.04,.7,0x7a5236,3,7);for(const [x,y,z,q] of [[0,1.35,0,.4],[.2,1.15,.1,.28],[-.2,1.2,-.1,.3]])futaie.boule(M,x,y,z,q,q*.9,q,0x5f8f3f,11);for(let i=0;i<9;i++)M.ball(.36*sin(i*2.4),1.05+.07*i,.36*cos(i*2.4),.06,.06,.06,0xff9a2e,0,7)}},
 tapisserie:{name:'Tapisserie du Premier-Duel',price:80,side:-PI/2,at:[-4.44,-2.7],make:M=>{M.sheet([[.85,-1.0,0,.012],[-.85,-1.0,0,.012],[-.85,.6,0],[.85,.6,0]],0x1f4d9c,9);M.sheet([[.76,-.92,-.012,.012],[-.76,-.92,-.012,.012],[-.76,.52,-.012],[.76,.52,-.012]],0xf0dcae,9);for(const [s,c] of [[-1,0x1f4d9c],[1,0xc52323]]){M.ball(s*.36,-.02,-.03,.17,.17,.02,c,0,12);M.box(s*.36,-.42,-.03,.3,.5,.02,c);M.box(s*.12,-.3,-.04,.06,.7,.02,0xd6e2f0,0,{rz:s*.7});M.ball(s*.36,.2,-.03,.06,.12,.02,s<0?0x285ce1:0xff8a3d,0,8)}M.cyl(0,.64,0,.035,.035,1.95,oak,3,7,{rz:PI/2});for(const s of [-1,1])M.ball(s*1.0,.64,0,.06,.06,.06,brass,0,8);for(let i=0;i<9;i++)M.box(-.8+i*.2,-1.05,0,.08,.12,.01,0xd9a441)}},
 bibliotheque:{name:'Bibliothèque',price:120,at:[-4.2,.4],turn:-PI/2,block:[.5,1.5],make:M=>{M.box(0,1.1,.12,1.5,2.2,.06,0x5a3626,11);for(const s of [-1,1])M.box(s*.75,1.1,0,.07,2.2,.34,0x7a4a2c,11);for(let k=0;k<5;k++)M.box(0,.06+k*.53,0,1.5,.06,.34,0x7a4a2c,11);const r=dice(9);for(let k=0;k<4;k++){let x=-.68;while(x<.62){const w=r(.05,.1),h=r(.28,.42);M.box(x+w/2,.09+k*.53+h/2,-.02,w*.92,h,.24,pick([0xa03c33,0x28506f,0x3f7d5a,0xd59a38,0x6d4b8a,0x8a5a34],floor(r(6))),0,{rz:r()<.12?.12:0});x+=w}}M.ball(.2,2.32,0,.14,.14,.14,0xd9e4f2,0,12);M.cyl(.2,2.2,0,.09,.12,.06,brass,0,9)}},
 globe:{name:'Globe des mers',price:90,at:[1.95,-2.85],block:.42,make:M=>mappemonde9(M)},
 harpe:{name:'Harpe',price:110,at:[-1.9,-2.85],block:.35,make:M=>{M.strand([[.0,.05,.3],[0,.6,.36],[0,1.2,.3],[0,1.62,.1]],()=>.05,0xc98a3c,3,8);M.strand([[0,1.62,.12],[0,1.5,-.12],[0,1.66,-.36],[0,1.5,-.5]],()=>.045,0xc98a3c,3,8);M.strand([[0,.05,.3],[0,.7,-.1],[0,1.5,-.5]],v=>.09-.03*v,0xa9682c,3,8);for(let i=0;i<9;i++){const u=(i+1)/10,y0=mix(.1,1.42,u),z0=mix(.27,-.47,u),y1=mix(1.62,1.52,u);M.box(0,(y0+y1)/2,z0,.008,y1-y0,.008,0xfff4dc,0)}M.ball(0,1.68,.12,.07,.07,.07,brass,0,8);M.box(0,.03,.2,.3,.06,.5,0xa9682c,3)}},
 vivier:{name:'Vivier de tes prises',price:160,at:[4.1,1.0],turn:PI/2,block:[.6,1.5],make:M=>{M.box(0,.34,0,1.5,.68,.6,0x7a4a2c,11);M.box(0,.71,0,1.6,.07,.7,0xb07a45,3);for(const s of [-1,1])for(const q of [-1,1])M.box(s*.7,1.12,q*.27,.05,.78,.05,brass);for(const y of [.75,1.5])for(const q of [-1,1])M.box(0,y,q*.27,1.44,.04,.05,brass);M.box(0,.79,0,1.36,.06,.5,0xe0c48a);for(let i=0;i<5;i++)M.strand([[-.55+i*.27,.8,.1],[-.52+i*.27,1.0,.12],[-.57+i*.27,1.2,.1]],v=>.03*(1-.7*v),0x5f9a5a,0,5)}},
 armure:{name:'Armure d’apparat',price:200,at:[3.85,-2.75],turn:.7,block:.5,make:M=>{M.box(0,.09,0,.9,.18,.9,0x5a3626,11);statue(M,0,.18,0,.92,{armure:'or',heaume:'bec',cimier:'ailes',cape:'azur'},p=>{p.armed=false;p.calm=1},0xe0b45a,0)}},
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
 speak('Tes trophées',[treasure.length+' plumes d’or sur '+feathers.length,kinds2+' espèces sur '+Object.keys(fishes).length+(big?', la plus belle : '+fishes[big[0]].name.toLowerCase()+', '+big[1].best+' cm':''),purse.wins+(purse.wins>1?' victoires':' victoire')+' · '+laurels.titres+(laurels.titres>1?' titres':' titre')+' au Tournoi',duty.done.length+' services rendus sur '+Object.keys(errands).length].join('\n'),[['Refermer',hush]]);if(speech)speech.shot={yaw:gateAngle+PI-.62,zoom:5.3,pitch:.2,...offsetTo(home.x-.1,home.z+3),y:.2}}})
panes.amenager=(body,cta)=>{
 cta.hidden=true;$('#sheetNote').textContent='Un meuble acheté reste à toi. Touche-le pour l’installer ou le ranger.';const own=bought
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
 nom(-35,43.5,'Mer Océane',25,2,bleu,-.04,ecume);nom(-21,-18,'Mer d’Éthiopie',30,3,bleu,.9,ecume);nom(-150,37,'Mer du Couchant',32,3,bleu,.04,ecume);nom(77,-13,'Mer des Indes',28,3,bleu,.04,ecume);nom(150,17,'Mer du Levant',29,3,bleu,-.05,ecume);nom(-2,75,'Glaces',17,2,bleu,0,ecume)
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
 {text:'Un cercle s’allume, je charge : touche Esquive.',need:1,plan:'rush',on:(n,e,s)=>n==='act'&&e.p===a&&e.k==='evade'&&b.k==='rush'},
 {text:'Ma garde est haute. Un coup de pied la brise.',need:1,plan:'guard',on:(n,e)=>n==='break'&&e.p===b||n==='hit'&&e.p===b&&e.kind==='kick'},
 {text:'Recule, prends de l’élan : Charge !',need:1,on:(n,e)=>n==='hit'&&e.p===b&&e.kind==='rush'},
 {v8:true,seule:true,text:'Pose le pouce sur Frappe et glisse : en haut, en bas, sur un côté.',need:2,on:(n,e)=>n==='style'&&e.p===a},
 {v8:true,phrase:true,text:'Glisse depuis Frappe : d’un côté, puis aussitôt de l’autre, puis en haut.',need:2,on:(n,e)=>n==='lien'&&e.p===a},
 {v8:true,phrase:true,text:'Bloque juste quand ma lame arrive, puis frappe aussitôt.',plan:'hit',need:1,on:(n,e)=>n==='hit'&&e.p===b&&e.kind==='hit'&&phrase9(a).rip},
 {v8:true,text:'Saisis-moi, puis Frappe : on roule au sol. Et là, cogne !',need:2,on:(n,e)=>n==='hit'&&e.p===b&&e.kind==='lutte'},
 {v8:true,text:'À ton tour d’aller au tapis. Touche vite l’écran, partout.',need:1,plan:'tapis',on:(n,e)=>n==='releve'&&e.p===a}]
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
doors.push({id:'lecon',name:'Leçon d’armes',x:-33.4,z:69.1,facing:0,open(){const n=folk.find(n=>n.id==='brune');speak('Dame Brune, maîtresse d’armes',learned?'Un rappel ne fait de mal à personne. Dix gestes, trois minutes.':'Dix gestes, trois minutes. Après ça, on t’appellera chevalier sans sourire.',[['En garde',startLesson],['Plus tard',hush]],n)}})
doors.push({id:'honneur',name:'Tableau d’honneur',x:0,z:81.6,facing:0,open(){openSheet({id:'honneur',name:'Tableau d’honneur',who:'Hermine, garde',tabs:['honneur'],say:'Les noms qu’on murmure sur la place.',facing:0})}})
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
staging=()=>wire||foeLook?.lesson?'all':tour&&foeLook?.champion?courts[tour.at]:contract==='etals'?'marche':contract==='passerelle'?'pont':''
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
 poissons:{toile:[0x2a62b0,0xe4eef8],fruits:[0x9fb4c6,0xc9d6de,0x7f98ad]}}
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
 if(p){const loss=min(5,p.hp-1);if(loss>0)damage(p,loss);if(bot)say('Dans l’étal !'+(loss>0?'  −'+loss+' PV':''),1.1);cheer(1.3)}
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
 body.prepend(make('h3','','L’arène de tes duels'),list,make('h3','','Les défis'))
}
listeners.push(name=>{
 if(name!=='round')return
 if(keep.get('arene','all')!==wanted)keep.set('arene',wanted)
 if(bot&&!wire&&!foeLook&&layout in dressing)say('Duel '+courtNames[layout],2.2)
})
if(layouts[keep.get('arene','all')]&&keep.get('arene','all')!=='all'){wanted=keep.get('arene','all');reset()}
//@@ passage.js
'use strict'
const honey=0xf3cf98,cream=0xfceac6,amber=0xe2b57a,vault={z0:20.5,z1:25.3,w0:1.27,w1:1.72,foot:2.72,rise:1.24},court={x:3.5,z0:25.3,z1:28.7},porch={w:2.15,foot:3.2,z0:29,z1:30.5,x:3.95,r:1.42}
Object.assign(craft,{
 face(M,pts,want,c,layer,shades=null){
  const [a,b,d]=pts,n=[(b[1]-a[1])*(d[2]-a[2])-(b[2]-a[2])*(d[1]-a[1]),(b[2]-a[2])*(d[0]-a[0])-(b[0]-a[0])*(d[2]-a[2]),(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])]
  let list=pts.map((p,i)=>[p[0],p[1],p[2],0,shades?shades[i]:1]);if(n[0]*want[0]+n[1]*want[1]+n[2]*want[2]<0)list=[list[0],...list.slice(1).reverse()]
  const N=[want[0],want[1],want[2]],up=abs(want[1])>.8;M.color(c);const first=M.n
  const L=hypot(want[0],want[2])||1,ux=-want[2]/L,uz=want[0]/L;for(const p of list)M.vert(p[0],p[1],p[2],...N,up?p[0]:p[0]*ux+p[2]*uz,up?p[2]:p[1],layer,0,0,p[4]);for(let i=1;i<list.length-1;i++)M.tri(first,first+i,first+i+1)
 },
 voussoirs(M,x,y,z,R,e,d,n,{c1=cream,c2=amber,layer=10,back=true,key=.1,ry=1,sill=0}={}){
  for(let i=0;i<n;i++){const v0=-PI/2+PI*i/n,v1=-PI/2+PI*(i+1)/n,mid=i===(n-1)/2,E=e+(mid?key:0),D=mid?.05:0,p=(v,r)=>[x+sin(v)*r,y+cos(v)*r*ry],a=p(v0,R),b=p(v1,R),q=p(v1,R+E),s=p(v0,R+E),c=i%2?c1:c2,zf=z-d/2-D,zb=z+d/2
   craft.face(M,[[...a,zf],[...b,zf],[...q,zf],[...s,zf]],[0,0,-1],c,layer);if(back)craft.face(M,[[...a,zb],[...b,zb],[...q,zb],[...s,zb]],[0,0,1],c,layer)
   const h=(v0+v1)/2;craft.face(M,[[...a,zf],[...b,zf],[...b,zb],[...a,zb]],[-sin(h),-cos(h),0],c,layer,[.8,.8,.8,.8])}
 },
 pierced(M,x0,x1,y0,y1,z,cx,R,foot,sill,want,c,layer,{ry=1,shade=()=>1}={}){
  const F=(...p)=>craft.face(M,p.map(q=>[q[0],q[1],z]),[0,0,want],c,layer,p.map(q=>shade(q[0],q[1])))
  F([x0,y0],[cx-R,y0],[cx-R,y1],[x0,y1]);F([cx+R,y0],[x1,y0],[x1,y1],[cx+R,y1]);if(sill>y0)F([cx-R,y0],[cx+R,y0],[cx+R,sill],[cx-R,sill])
  for(let i=0;i<10;i++){const v0=-PI/2+PI*i/10,v1=-PI/2+PI*(i+1)/10,a=[cx+sin(v0)*R,foot+cos(v0)*R*ry],b=[cx+sin(v1)*R,foot+cos(v1)*R*ry];F(a,b,[b[0],y1],[a[0],y1])}
 }})
quarter='sol'
chantier(M=>{
 const strip=(x0,x1,z0,z1,nu,nv,c,l,k,lift)=>floorPatch(M,(u,v)=>[mix(x0,x1,u),mix(z0,z1,v)],nu,nv,c,l,k,lift)
 floorPatch(M,(u,v)=>{const a=mix(-.95,.95,u),r=mix(20.6,31,v);return [r*sin(a),r*cos(a)]},24,5,0xc9a47c,12,()=>.86,-.012)
 strip(-1.76,1.76,19.7,court.z0,6,8,0xdcc09a,10,(u,v)=>mix(mix(.74,1,ease(min(u,1-u)/.25)),1,v*.4),.014)
 strip(-court.x,court.x,court.z0,court.z1,12,8,0xe4cba4,5,(u,v)=>mix(.72,1,ease(min(u,1-u)/.14)),.014)
 strip(-porch.w,porch.w,court.z1,31,8,5,0xdcc09a,10,(u,v)=>mix(.76,1,ease(min(u,1-u)/.2)),.014)
 for(const f of [-1,1])strip(f>0?court.x+.1:-9.2,f>0?9.2:-court.x-.1,24.8,28.8,8,5,0x8fae52,8,()=>.94,.006)
 const ringOf=(r0,r1,c,l,y)=>floorPatch(M,(u,v)=>{const a=tau*u,r=mix(r0,r1,v);return [r*sin(a),27+r*cos(a)]},36,1,c,l,()=>1,y);ringOf(1.22,1.42,0xa9694a,7,.02);ringOf(.0,.52,0xf0d08a,10,.02)
 for(let i=0;i<12;i++){const a=i*PI/6,p=(r,x)=>[r*sin(a)+x*cos(a),27+r*cos(a)-x*sin(a)],q=(r,x)=>{const [X,Z]=p(r,x);return [X,.02,Z]};craft.face(M,[q(.62,.1),q(.62,-.1),q(i%2?1.0:1.14,0)],[0,1,0],i%2?0xf2dcb2:0xb56a48,10)}
},{cast:false})
works.push(()=>{town.children.at(-1).userData.ancien=true})
quarter='arene'
chantier(M=>{
 const r=dice(63),{z0,z1,w0,w1,foot,rise}=vault,wide=z=>mix(w0,w1,clamp((z-21.45)/(z1-21.45))),light=z=>mix(.86,1.12,ease((z-z0)/(z1-z0)))
 const cuts=[z0,21.45,22.4,23.4,24.35,z1];for(let i=0;i<5;i++){const a=cuts[i],b=cuts[i+1],A=wide(a),B=wide(b),ka=light(a),kb=light(b)
  for(const f of [-1,1]){craft.face(M,[[f*A,0,a],[f*B,0,b],[f*B,1.3,b],[f*A,1.3,a]],[-f,0,0],honey,2,[ka*.62,kb*.62,kb,ka]);craft.face(M,[[f*A,1.3,a],[f*B,1.3,b],[f*B,foot,b],[f*A,foot,a]],[-f,0,0],honey,2,[ka,kb,kb*.98,ka*.98])}
  for(let k=0;k<10;k++){const v0=-PI/2+PI*k/10,v1=-PI/2+PI*(k+1)/10,h=(v0+v1)/2,p=(v,w,z)=>[sin(v)*w,foot+cos(v)*rise,z];craft.face(M,[p(v0,A,a),p(v1,A,a),p(v1,B,b),p(v0,B,b)],[-sin(h),-cos(h),0],k<1||k>8?honey:0x2f66b8,k<1||k>8?2:1,[ka*.9,ka*.9,kb,kb])}}
 for(let i=0;i<58;i++){const z=r(z0+.3,z1-.15),v=r(-1.12,1.12),w=wide(z)-.030,c=[sin(v)*w,foot+cos(v)*(rise-.030),z],tx=cos(v),ty=-sin(v),q=r(.03,.062),t=r(tau),pts=[];for(let k=0;k<10;k++){const a=t+k*PI/5,R=k%2?q*.42:q;pts.push([c[0]+tx*R*cos(a),c[1]+ty*R*cos(a),c[2]+R*sin(a)])}for(let k=0;k<5;k++)craft.face(M,[c,pts[(2*k+9)%10],pts[2*k],pts[2*k+1]],[-sin(v),-cos(v),0],0xffd66a,0)}
 for(const z of [z0+.22,(z0+z1)/2]){const w=wide(z);for(const f of [-1,1]){M.box(f*(w-.03),foot/2,z,.2,foot,.34,cream,10,{skip:f>0?'r':'l',fade:.7,dim:light(z)});M.box(f*(w-.05),foot-.05,z,.28,.16,.42,0xfbeccb,10,{skip:f>0?'r':'l'})}
  M.at(0,foot,z,0,()=>craft.voussoirs(M,0,0,0,w-.13,.2,.3,11,{ry:rise/w}))}
 for(const f of [-1,1])M.at(f*(wide(23)-.128),2.35,(z0+z1)/2,f>0?PI/2:-PI/2,()=>craft.bracketLamp(M,0,0,.26))
 for(const f of [-1,1])for(const [z,c,d] of [[21.75,f>0?0xb52a2a:0x1f4d9c,0xf6d27a],[24.2,f>0?0x1f4d9c:0xb52a2a,0xf6d27a]])M.at(f*(wide(z)-.05),2.42,z,f>0?PI/2:-PI/2,()=>craft.banner(M,0,0,.78,1.35,c,m=>craft.sun(m,.52,d),.008))
 const top=6.72,dark=(x,y)=>y<.1?.66:y>6?.98:1;craft.pierced(M,-4.75,4.75,0,top,z1,0,w1,foot,0,1,honey,2,{ry:rise/w1,shade:dark})
 M.at(0,foot,z1+.02,0,()=>craft.voussoirs(M,0,0,0,w1,.42,.24,13,{ry:rise/w1}));for(const f of [-1,1])M.box(f*(w1+.21),foot/2,z1+.05,.42,foot,.2,cream,10,{skip:'f',fade:.7})
 M.box(0,4.5,z1+.1,9.4,.2,.3,cream,10,{skip:'f'});M.box(0,top-.05,z1+.1,9.5,.22,.36,cream,10,{skip:'f'});for(let i=-4;i<=4;i++)M.box(i*1.12,top+.42,z1-.05,.72,.74,.42,honey,2)
 for(const [x,c1,c2] of [[-2.5,0x1f4d9c,0xf0c85a],[0,0xb52a2a,0xf6ead0],[2.5,0x1f4d9c,0xf0c85a]])M.at(x,5.55,z1+.008,PI,()=>{const q=s=>[[-.4*s,.42*s],[.4*s,.42*s],[.4*s,-.08*s],[.24*s,-.36*s],[0,-.54*s],[-.24*s,-.36*s],[-.4*s,-.08*s]];craft.face(M,q(1.14).map(p=>[...p,-.02]),[0,0,-1],cream,10);craft.face(M,q(1).map(p=>[...p,-.045]),[0,0,-1],c1,0);M.at(0,0,-.04,0,()=>craft.sun(M,.62,c2))})
 for(const f of [-1,1]){
  const X=court.x,za=court.z0,zb=court.z1,cz=(za+zb)/2,h=3.35
  M.at(f*X,0,cz,f>0?PI/2:-PI/2,()=>{const L=(zb-za)/2;for(const s of [1,-1])M.at(0,0,s>0?0:.42,0,()=>craft.pierced(M,-L,L,0,h,0,0,1.02,1.72,.78,-s,honey,2,{shade:(x,y)=>y<.1?.66:1}))
   M.at(0,1.72,.2,0,()=>craft.voussoirs(M,0,0,0,.92,.36,.56,11));for(const s of [-1,1])M.box(s*.97,1.25,.2,.12,.94,.5,cream,10,{skip:'ut'});M.box(0,.8,.2,2.3,.12,.62,cream,10);M.box(0,h+.06,.21,L*2+.1,.16,.64,cream,10)
   for(let k=-3;k<=3;k++)if(k)M.cyl(k*.27,1.28+.0*k,.2,.016,.016,.9,iron,0,5);M.box(0,1.62,.2,1.9,.03,.03,iron);craft.flowers(M,0,.93,.02,1.5,r,f>0?0xe8483f:0xf6c244,0xffffff)
   for(const s of [-1,1]){M.lathe(s*(L-.42),h+.14,.2,[[.13,0],[.19,.16],[.23,.26],[.2,.27]],0xb9603c,0,10);for(let k=0;k<4;k++)futaie.boule(M,s*(L-.42)+.09*sin(k*1.7),h+.5,.2+.09*cos(k*1.7),.15,.16,.15,k%2?0x5f8f3f:0x7dab49,5)}
   craft.ivy(M,f*(L-.55),.1,1.2,2.7,r,f>0?0xf3a6c0:null);craft.bracketLamp(M,-f*(L-.45),2.5,.34)})
  craft.tree(M,f*6.3,27.1,.82,r,f>0?0x86ad4e:0x7aa648,f>0?0xf7c6d8:0xfff4e0,false);craft.hedge(M,f*4.7,27.95,f*5.7,27.5,.7,r);craft.hedge(M,f*6.3,27.0,f*8.2,26.1,.7,r)
  for(let i=0;i<9;i++){const x=f*(4.4+r(3.8)),z=25.7+r(1.8);futaie.boule(M,x,.12,z,.17,.15,.17,i%2?0x6d9a48:0x5f8a3e,5);for(let k=0;k<3;k++)M.ball(x+r(-.09,.09),.235+r(.03),z+r(-.09,.09),.045,.045,.045,pick(palette.fleur,i+k),0,5)}
  craft.face(M,[[f*4.7,0,25.0],[f*9.3,0,24.1],[f*9.3,5.2,24.1],[f*4.7,5.2,25.0]],[0,0,1],honey,2,[.66,.66,1,1]);{const A=[f*4.9,0,28.62],B=[f*9.3,0,28.62],C=[f*9.3,9.4,28.1],D=[f*4.9,9.4,28.62];for(const q of [-1,1]){craft.face(M,[A,B,C],[0,0,q],honey,2,[.62,.62,.98]);craft.face(M,[A,C,D],[0,0,q],honey,2,[.62,.98,.98])}}
  craft.face(M,[[f*8.7,0,24],[f*8.7,0,28.7],[f*8.7,3.1,28.7],[f*8.7,3.1,24]],[-f,0,0],0x7aa24c,6,[.6,.6,1.05,1.05]);M.box(f*8.75,3.14,26.4,.3,.14,4.7,0x86ad4e,6);for(let k=0;k<16;k++)M.ball(f*8.66,r(.7,2.9),r(24.8,28.2),.07,.07,.07,pick([0xf59ab8,0xffffff,0xe8483f],k),0,5)
 }
})
chantier(M=>{
 const {w,foot,z0,z1,x:tx,r:R}=porch,mid=(z0+z1)/2,blueTile=0x3f6f9a,crown=7.5
 for(const f of [-1,1]){
  M.at(f*tx,0,mid,0,()=>{
   M.lathe(0,0,0,[[R+.2,0],[R+.17,.62],[R+.02,.86],[R,1],[R-.03,4.55]],honey,2,18,{fade:.62});M.lathe(0,0,0,[[R-.02,4.5],[R+.1,4.58],[R+.1,4.74],[R-.03,4.82]],cream,10,18);M.lathe(0,0,0,[[R-.03,4.8],[R-.06,9.1]],honey,2,18)
   M.lathe(0,0,0,[[R-.06,9.05],[R+.12,9.3],[R+.3,9.62],[R+.32,10.3]],honey,2,18);for(let i=0;i<14;i++){const a=i*tau/14;M.box((R+.16)*sin(a),9.36,-(R+.16)*cos(a),.16,.34,.3,cream,10,{ry:-a})}
   for(let i=0;i<9;i++){const a=i*tau/9;M.box((R+.17)*sin(a),10.62,-(R+.17)*cos(a),.62,.68,.28,0xe9d2aa,2,{ry:-a})}
   M.lathe(0,10.3,0,[[R+.02,0],[R+.02,.9]],honey,2,14);M.lathe(0,11.15,0,[[R+.5,-.14],[R+.3,.1],[R*.66,R*1.15],[.05,R*2.7]],blueTile,4,18);M.lathe(0,11.15,0,[[R,-.02],[R+.48,-.15]],0x4a3026,3,18);M.lathe(0,11.15+R*2.7,0,[[.05,-.05],[.13,.14],[.05,.3],[.035,1.5]],brass,0,7)
   const y=11.15+R*2.7+1.42;for(let k=0;k<4;k++){const a=k/4,b=(k+1)/4,p=(u,e)=>[1.5*u,y-.1*u+(e?-.72*(1-u*.6):0),0,.1*u];M.sheet([p(a,0),p(b,0),p(b,1),p(a,1)],f>0?0x1f4d9c:0xb52a2a,9)}
   for(const [a,h] of [[PI,3.1],[PI,7.1],[f*1.9,5.9],[0,6.6],[f*2.5,8.0]])M.at((R-.01)*sin(a),h,-(R-.01)*cos(a),-a,()=>{M.box(0,0,-.02,.17,.78,.05,0x5a4038,0,{skip:'b',glow:.5});for(const s of [-1,1])M.box(s*.15,0,-.03,.13,.98,.1,cream,10,{skip:'b'});M.box(0,.5,-.035,.42,.14,.11,cream,10,{skip:'b'})})
  })
  M.at(f*tx,0,mid+R-.03,PI,()=>{M.box(0,8.2,-.16,.07,.07,.36,iron,0);M.at(0,8.12,-.3,0,()=>craft.banner(M,0,0,.92,3.3,f>0?0xb52a2a:0x1f4d9c,m=>craft.sun(m,.66)))})
  M.box(f*5.5,4.75,28.95,.9,9.5,1.0,honey,2,{fade:.8});M.box(f*5.75,4.4,29.62,.5,8.8,.34,0xf1d9b0,2);M.box(f*5.6,9.45,29.1,1.2,.3,1.3,cream,10)
  M.box(f*(w+.2),foot/2,mid,.4,foot,z1-z0+.1,honey,2,{fade:.7,skip:f>0?'r':'l'});M.box(f*(w+.12),foot-.02,mid,.42,.22,z1-z0+.28,cream,10,{skip:f>0?'r':'l'});M.box(f*(w+.2),.35,mid,.5,.7,z1-z0+.24,cream,10,{fade:.7,skip:f>0?'r':'l'})
  M.at(f*(w+.32),2.75,z1+.03,PI,()=>craft.bracketLamp(M,0,0,.44));M.at(f*(w+.32),2.75,z0-.03,0,()=>craft.bracketLamp(M,0,0,.4))
 }
 M.at(0,foot,mid,0,()=>craft.voussoirs(M,0,0,0,w,.52,z1-z0+.12,17,{key:.16}));const X=tx-R+.25;craft.pierced(M,-X,X,foot,crown,z1,0,w+.5,foot,foot,1,honey,2);craft.pierced(M,-X,X,foot,crown,z0,0,w+.5,foot,foot,-1,honey,2)
 M.box(0,crown-.02,mid,X*2,.22,z1-z0+.42,cream,10);M.box(0,crown+.18,mid,X*2-.02,.2,z1-z0+.1,honey,2);for(let i=-2;i<=2;i++)for(const s of [-1,1])M.box(i*1.0,crown+.6,mid+s*((z1-z0)/2-.08),.62,.72,.3,0xe9d2aa,2)
 for(let k=-4;k<=4;k++){const x=k*.42,h=foot+sqrt(max(0,w*w-x*x)),y0=foot+1.02;if(h>y0+.1){M.box(x,(h+y0)/2,mid,.085,h-y0,.085,0x4a3533,3);M.lathe(x,y0,mid,[[0,-.2],[.05,0]],iron,0,4)}}for(const y of [foot+1.22,foot+1.62]){const q=sqrt(max(0,w*w-(y-foot)**2))-.02;M.box(0,y,mid,q*2,.075,.12,0x4a3533,3)}
 M.at(0,6.45,z1+.02,PI,()=>{M.cyl(0,0,0,.66,.66,.12,brass,0,24,{rx:PI/2});M.cyl(0,0,-.03,.52,.52,.12,0x28406f,0,24,{rx:PI/2});M.at(0,-.02,-.1,0,()=>craft.sun(M,.76,0xfff0c0))})
 for(const s of [-1,1])M.at(s*1.42,6.45,z1-.006,PI,()=>{const q=[[-.3,.32],[.3,.32],[.3,-.06],[.18,-.27],[0,-.4],[-.18,-.27],[-.3,-.06]];craft.face(M,q.map(p=>[p[0]*1.18,p[1]*1.18,-.02]),[0,0,-1],cream,10);craft.face(M,q.map(p=>[...p,-.04]),[0,0,-1],s>0?0x1f4d9c:0xb52a2a,0)})
})
for(const f of [-1,1]){post(f*porch.x,(porch.z0+porch.z1)/2,porch.r+.12,true);wall(f*(porch.w+.3),29.75,.5,1.6);wall(f*7,28.7,3.4,2.2);wall(f*(court.x+.3),27,.6,3.6);wall(f*3.12,24.97,3.1,.76);wall(f*2.05,22.8,.9,4.6)}
zones[0].z1=25.4;zones[0].roof=3.75;zones[0].m=.1;zones[0].x0=-.92;zones[0].x1=.92
zones.push({k:'cour',x0:-2.95,x1:2.95,z0:25.2,z1:28.85,m:.3,name:'Cour des Vainqueurs'},{k:'portail',x0:-1.72,x1:1.72,z0:28.6,z1:31,roof:5,m:.2,name:'Porte des Vainqueurs'})
//@@ vivants.js
'use strict'
const osNoms=['bassin','buste','tete','brasG','avantG','brasD','avantD','cuisseG','jambeG','cuisseD','jambeD','yeux','bouche','sourcils','piedG','piedD','objetD','objetG'],OS=Object.fromEntries(osNoms.map((k,i)=>[k,i])),osN=osNoms.length
const gabarit={hanche:.5,genou:.285,cheville:.085,taille:.56,epaule:.94,nuque:1.06,largeur:.225,bras:.2,avant:.22,tilt:.16},handRest=f=>[f*(gabarit.largeur+.42*sin(gabarit.tilt)),gabarit.epaule-.42*cos(gabarit.tilt),0]
class Tailleur extends Mason{
 constructor(){super(true);this.lie=()=>[[0,1]]}
 sets(){return [...super.sets(),['W',4]]}
 vert(...a){const n=super.vert(...a),i=n*3,l=this.lie(this.P[i],this.P[i+1],this.P[i+2]);for(let k=0;k<4;k++){const q=l[k];this.J[n*4+k]=q?q[0]:0;this.W[n*4+k]=q?q[1]:0}return n}
 geometry(){const g=super.geometry();if(layered)g.setAttribute('poids',new T.BufferAttribute(this.W.slice(0,this.n*4),4));return g}
}
function corps(M,o){
 const s=o.skin??skins[0],hair=o.hair??hairs[0],top=o.top??0x3f7257,low=o.low??0x4a3a33,shoe=o.shoe??0x4a2f22,trim=o.trim??mixColor(top,0xfff0c8,.5),B=o.belly||0,robe=o.robe!==undefined
 const cloth=grain.toile,q=o.fine?1:.84,S=n=>max(5,Math.round(n*q)),dur=k=>{const r=[[OS[k],1]];M.lie=()=>r}
 const tronc=(x,y)=>{const w=ease((y-.5)/.2);return [[0,1-w],[1,w]]}
 const jupe=(haut,h,k)=>(x,y,z)=>{const w=ease((haut-y)/h)*k*(z<.03?1:.3),l=clamp(.5-x/.22);return [[0,1-w],[OS.cuisseG,w*l],[OS.cuisseD,w*(1-l)]]}
 for(const [f,c,j,p] of [[-1,OS.cuisseG,OS.jambeG,'piedG'],[1,OS.cuisseD,OS.jambeD,'piedD']]){
  const jambe=(x,y)=>{const w=ease((.33-y)/.09);return [[c,1-w],[j,w]]};M.lie=jambe
  if(!robe)M.lathe(f*.1,.07,0,[[.078,0],[.081,.09],[.086,.16],[.095,.205],[.097,.245],[.104,.32],[.112,.44]],low,cloth,S(9),{fade:.8});else M.lathe(f*.1,.05,0,[[.066,0],[.066,.17],[.072,.24],[.08,.38]],shoe,0,S(7))
  if(o.boots)M.lathe(f*.1,.06,0,[[.095,0],[.097,.12],[.1,.18],[.114,.195],[.1,.215]],shoe,0,S(9));dur(p);M.ball(f*.1,.066,-.05,.09,.07,.155,shoe,0,S(10))
 }
 if(robe){M.lie=jupe(.56,.42,.62);M.lathe(0,0,0,[[.36+B*.3,.1],[.35+B*.3,.14],[.327+B*.35,.23],[.3+B*.4,.32],[.262+B*.5,.44],[.215+B*.6,.56],[.19+B*.5,.64]],o.robe,cloth,S(16),{sz:.9,fade:.72});M.lathe(0,0,0,[[.352+B*.3,.12],[.372+B*.3,.15],[.355+B*.3,.2]],trim,cloth,S(16),{sz:.9})}
 M.lie=tronc
 M.lathe(0,0,0,[[.15+B*.5,.44],[.2+B*.5,.465],[.225+B,.52],[.2+B*.9,.64],[.222+B*.35,.83],[.2,.95],[.12,1.03],[.075,1.06]],top,cloth,S(16),{sz:.82+B*.6,fade:.84})
 if(!robe&&!o.short){M.lie=jupe(.53,.15,.78);M.lathe(0,0,0,[[.262+B*.7,.35],[.27+B*.7,.37],[.25+B*.85,.45],[.225+B,.53]],top,cloth,S(16),{sz:.84,fade:.8})}
 M.lie=tronc
 M.lathe(0,0,0,[[.2+B*.96,.575],[.224+B*.96,.585],[.224+B*.96,.63],[.2+B*.96,.64]],o.belt??0x5a2f2a,0,S(16),{sz:.84+B*.6});M.box(0,.607,-.19-B*1.3,.075,.07,.03,brass)
 M.lathe(0,0,0,[[.12,.985],[.152,1.0],[.135,1.055],[.085,1.075]],trim,cloth,S(14),{sz:.88})
 if(o.apron){const c=o.apron;for(let i=0;i<3;i++){const e=[[.95,.13,.172],[.83,.17,.196],[.72,.18,.192],[.64,.185,.2]],p=(k,f)=>[f*e[k][1],e[k][0],-e[k][2]-B*mix(.4,1.4,k/3)];M.sheet([p(i,-1),p(i,1),p(i+1,1),p(i+1,-1)],c,cloth,{single:true})}
  M.lie=robe?jupe(.56,.42,.62):jupe(.53,.15,.78);const w=robe?[.24,.35]:[.21,.262],end=robe?.2:.36;for(let k=0;k<3;k++){const p=(u,f)=>[f*mix(.19,w[0],u),mix(.6,end,u),-mix(.205+B*1.32,w[1]+B*.5,u)-.006];M.sheet([p(k/3,-1),p(k/3,1),p((k+1)/3,1),p((k+1)/3,-1)],c,cloth,{single:true})}}
 M.lie=tronc;if(o.stripes)for(let i=0;i<5;i++){const y=.68+i*.062;M.lathe(0,0,0,[[mix(.206,.226,ease(i/3))+(i===4?-.004:0),y],[mix(.21,.226,ease(i/3)),y+.026]],o.stripes,cloth,S(16),{sz:.835})}
 if(o.cape){M.lie=(x,y)=>{const w=ease((y-.35)/.4);return [[0,(1-w)*.6],[1,.4+w*.6]]};const court=o.shawl?[[.3,.72],[.27,.84],[.16,1.02]]:[[.34,.3],[.3,.6],[.25,.86],[.16,1.02]];M.lathe(0,0,0,court,o.cape,cloth,S(12),{arc:PI*1.15,from:PI*.425,sz:.95,fade:.8,sway:o.shawl?0:.008});M.lathe(0,0,0,court.map(([r,y])=>[r-.002,y]).reverse(),mixColor(o.cape,0,.35),cloth,S(12),{arc:PI*1.15,from:PI*.425,sz:.95});M.ball(0,1.0,-.15,.035,.035,.03,gold,0,6)}
 dur('buste');if(o.scarf)M.lathe(0,0,0,[[.11,1.0],[.155,1.02],[.15,1.08],[.1,1.1]],o.scarf,cloth,S(12),{sz:.92})
 if(o.bag){M.box(.27+B,.52,.04,.1,.2,.2,0x8a5632,0,{soft:.2});M.box(.0,.8,-.0,.045,.72,.41,0x6a4027,0,{rz:.62})}
 for(const [f,b,v] of [[-1,OS.brasG,OS.avantG],[1,OS.brasD,OS.avantD]]){
  M.lie=(x,y)=>{const u=(x-f*gabarit.largeur)*f*sin(gabarit.tilt)+(gabarit.epaule-y)*cos(gabarit.tilt),w=ease((u-.145)/.11);return [[b,1-w],[v,w]]}
  M.at(f*gabarit.largeur,gabarit.epaule,0,0,()=>{M.lathe(0,-.3,0,[[.057,0],[.063,.05],[.068,.1],[.075,.15],[.086,.24],[.07,.32],[0,.35]],o.sleeves??top,cloth,S(9));M.lathe(0,-.315,0,[[.05,0],[.066,.012],[.062,.04]],trim,cloth,S(9));M.lathe(0,-.4,0,[[.042,0],[.046,.1]],s,0,S(7));M.ball(0,-.42,-.008,.058,.066,.058,s,0,S(8));M.ball(-f*.03,-.4,-.05,.02,.035,.022,s,0,5)},{rz:f*gabarit.tilt})
 }
 for(const k of [].concat(o.held||[])){const outil=outils[k]||props[k];outil?.(M,id=>dur(id===2?'objetG':id===3?'objetD':id===1?'tete':k==='epee'?'bassin':'buste'))}
 const y=1.34,nez=o.nez||[.036,.036,.045],crane=o.crane||1,tete=fn=>crane===1?fn():M.at(0,1.06*(1-crane),0,0,fn,{s:crane});dur('tete');const face=mixColor(s,0xffffff,.03),mouth=0x7e322e
 tete(()=>{M.lathe(0,1.02,0,[[.075,0],[.07,.1]],s,0,S(8));M.ball(0,y,0,.268,.282,.262,face,0,S(18));for(const f of [-1,1]){M.ball(f*.268,y-.015,.01,.04,.062,.045,s,0,S(7));M.ball(f*.152,y-.07,-.203,.052,.032,.02,o.blush!==undefined?mixColor(s,o.blush,.45):blush(s),0,S(9))}
 M.ball(0,y-.045,-.268+(.045-nez[2])*.5,...nez,mixColor(s,0xe0604a,.16),0,S(8));M.box(0,y-.132,-.243,.046,.014,.016,mouth);for(const f of [-1,1])M.box(f*.036,y-.124,-.238,.034,.014,.016,mouth,0,{rz:f*.5})
 coiffure(M,o,hair,y,S);chapeau(M,o,y,S)})
 dur('bouche');tete(()=>{M.ball(0,y-.13,-.24,.05,.042,.022,mouth,0,S(9));M.ball(0,y-.112,-.254,.036,.013,.012,0xffffff,0,6)});dur('sourcils');tete(()=>{for(const f of [-1,1])M.box(f*.1,y+.098,-.243,.084,.02,.026,o.brow??hair,0,{rz:-f*(o.frown??.12),ry:f*.35})});dur('yeux');tete(()=>{const eye=o.eye??0x2a1d1a;for(const f of [-1,1]){M.ball(f*.1,y+.02,-.236,.033,.047,.024,eye,0,S(9));M.ball(f*.1-.01,y+.036,-.258,.0115,.013,.007,0xffffff,0,5)}})
 const parure=typeof parures==='object'&&parures[o.id];if(parure){const os=k=>{dur(k);return k},crue=crane!==1;if(crue){const at0=M.m,s0=M.s;parure(M,k=>{M.m=at0;M.s=s0;dur(k);if(k==='tete'){const e=1.06*(1-crane);M.m=at0.map((v,i)=>i%4===3?v+at0[i-2]*e:v*crane);M.s=s0*crane}});M.m=at0;M.s=s0}else parure(M,os)}
 return M
}
const peau=`attribute vec4 joint,poids;uniform vec4 uOs[${osN*3}];vec4 osA,osB,osC;
 void charpente(){osA=vec4(0.);osB=vec4(0.);osC=vec4(0.);for(int k=0;k<3;k++){float w=poids[k];if(w>0.){int i=int(joint[k]+.5)*3;osA+=w*uOs[i];osB+=w*uOs[i+1];osC+=w*uOs[i+2];}}}
 vec3 vivant(vec3 p){vec4 q=vec4(p,1.);return vec3(dot(osA,q),dot(osB,q),dot(osC,q));}`
const tamis='if(uFondu<.995&&fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>uFondu)discard;'
function matiereVivante(u){
 const m=cityMaterial();if(!layered)return m
 const base=m.onBeforeCompile;m.defines={...m.defines,GENS:1};m.customProgramCacheKey=()=>'heaumebourg-vivant'
 m.onBeforeCompile=s=>{base(s);Object.assign(s.uniforms,u)
  s.vertexShader=s.vertexShader.replace('attribute vec3 uvw;',peau+'attribute vec3 uvw;').replace('#include <beginnormal_vertex>','charpente();vec3 objectNormal=normalize(vec3(dot(osA.xyz,normal),dot(osB.xyz,normal),dot(osC.xyz,normal)));').replace('vec3 transformed=position;','vec3 transformed=vivant(position);')
  s.fragmentShader=s.fragmentShader.replace('uniform float uGlow','uniform float uFondu;uniform float uGlow').replace('#include <color_fragment>',tamis+'\n#include <color_fragment>')}
 return m
}
function fondable(m,u){
 if(!layered)return m
 const base=m.onBeforeCompile,cle=m.customProgramCacheKey();m.customProgramCacheKey=()=>cle+'-fondu'
 m.onBeforeCompile=s=>{base(s);Object.assign(s.uniforms,u);s.fragmentShader=s.fragmentShader.replace('uniform float uGlow','uniform float uFondu;uniform float uGlow').replace('#include <color_fragment>',tamis+'\n#include <color_fragment>')};return m
}
function ombreVivante(u){
 const m=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});m.customProgramCacheKey=()=>'ombre-vivante'
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+peau).replace('#include <begin_vertex>','charpente();vec3 transformed=vivant(position);')}
 return m
}
const bac3=Array.from({length:256},()=>new Float64Array(12)),zero3=[0,0,0],un3=[1,1,1];let tour3=0
const neuf3=(x,y,z)=>{const o=bac3[tour3=tour3+1&255];o[0]=x;o[1]=y;o[2]=z;return o}
const mul3=(A,B)=>{const o=neuf3(0,0,0);for(let i=0;i<3;i++){const a=A[i*4],b=A[i*4+1],c=A[i*4+2];for(let j=0;j<4;j++)o[i*4+j]=a*B[j]+b*B[4+j]+c*B[8+j]+(j===3?A[i*4+3]:0)}return o}
const app3=(A,p)=>neuf3(A[0]*p[0]+A[1]*p[1]+A[2]*p[2]+A[3],A[4]*p[0]+A[5]*p[1]+A[6]*p[2]+A[7],A[8]*p[0]+A[9]*p[1]+A[10]*p[2]+A[11])
function pivot3(p,rx,ry,rz,d=zero3,s=un3){
 const cx=cos(rx),sx=sin(rx),cy=cos(ry),sy=sin(ry),cz=cos(rz),sz=sin(rz),a0=(cy*cz+sy*sx*sz)*s[0],a1=(-cy*sz+sy*sx*cz)*s[1],a2=sy*cx*s[2],b0=cx*sz*s[0],b1=cx*cz*s[1],b2=-sx*s[2],c0=(-sy*cz+cy*sx*sz)*s[0],c1=(sy*sz+cy*sx*cz)*s[1],c2=cy*cx*s[2],o=neuf3(a0,a1,a2)
 o[3]=p[0]+d[0]-a0*p[0]-a1*p[1]-a2*p[2];o[4]=b0;o[5]=b1;o[6]=b2;o[7]=p[1]+d[1]-b0*p[0]-b1*p[1]-b2*p[2];o[8]=c0;o[9]=c1;o[10]=c2;o[11]=p[2]+d[2]-c0*p[0]-c1*p[1]-c2*p[2];return o
}
const nrm3=(x,y,z)=>{const L=sqrt(x*x+y*y+z*z)||1;return neuf3(x/L,y/L,z/L)},dot3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],off3=(v,n)=>{const d=dot3(v,n);return nrm3(v[0]-n[0]*d,v[1]-n[1]*d,v[2]-n[2]*d)},crs3=(a,b)=>neuf3(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
function os3(p0,d0,z0,p1,d1,z1,s=1){
 const a=off3(z0,d0),b=crs3(d0,a),c=off3(z1,d1),e=crs3(d1,c),r=neuf3(0,0,0)
 for(let i=0;i<3;i++){for(let j=0;j<3;j++)r[i*4+j]=d1[i]*d0[j]*s+c[i]*a[j]+e[i]*b[j];r[i*4+3]=p1[i]-(r[i*4]*p0[0]+r[i*4+1]*p0[1]+r[i*4+2]*p0[2])}
 return r
}
const pliage={E:null,T:null,p:null}
function pli3(S,G,L1,L2,pole){
 const x=G[0]-S[0],y=G[1]-S[1],z=G[2]-S[2],D=sqrt(x*x+y*y+z*z)||.001,L=clamp(D,abs(L1-L2)+.02,(L1+L2)*.9995),u=nrm3(x,y,z),h=(L1*L1-L2*L2+L*L)/(2*L),r=sqrt(max(0,L1*L1-h*h)),p=off3(pole,u)
 pliage.E=neuf3(S[0]+u[0]*h+p[0]*r,S[1]+u[1]*h+p[1]*r,S[2]+u[2]*h+p[2]*r);pliage.T=neuf3(S[0]+u[0]*L,S[1]+u[1]*L,S[2]+u[2]*L);pliage.p=p;return pliage
}
const poseNeutre=()=>({px:0,py:0,pz:0,brx:0,bry:0,brz:0,urx:0,ury:0,urz:0,trx:0,try:0,trz:0,gx:0,gy:0,bouche:0,sourcil:0,clin:0,fixe:0,
 mgx:-.275,mgy:.55,mgz:-.05,mdx:.275,mdy:.55,mdz:-.05,cgx:-.35,cgy:-.3,cgz:1,cdx:.35,cdy:-.3,cdz:1,odx:0,ody:0,odz:0,ogx:0,ogy:0,ogz:0,assis:0,pgx:0,pgy:0,pgz:0,pdx:0,pdy:0,pdz:0,tientD:1,tientG:1,saut:0,porte:0})
const cles=Object.keys(poseNeutre()),vif={mgx:10,mgy:10,mgz:10,mdx:10,mdy:10,mdz:10,gx:14,gy:14,bouche:26,clin:40,trx:7,try:6,trz:6,odx:12,ody:12,odz:12,assis:4,saut:30,tientD:9,tientG:9}
function pied(u,stride,haut){if(u<.5)return [mix(-stride/2,stride/2,u*2),0];const v=(u-.5)*2,e=v*v*(3-2*v);return [mix(stride/2,-stride/2,e),haut*sin(PI*v)]}
const bras3=[[-1,'g',OS.brasG,OS.avantG,OS.objetG],[1,'d',OS.brasD,OS.avantD,OS.objetD]].map(([f,k,...o])=>[f,o,...['m','c','o'].map(c=>['x','y','z'].map(a=>c+k+a))]),jambes3=[[-1,'g',OS.cuisseG,OS.jambeG,OS.piedG],[1,'d',OS.cuisseD,OS.jambeD,OS.piedD]].map(([f,k,...o])=>[f,o,...['x','y','z'].map(a=>'p'+k+a)])
const devant3=[0,0,1],derriere3=[0,0,-1],bas3=[0,-1,0]
const pose3=(out,k,m)=>{k*=12;for(let i=0;i<12;i++)out[k+i]=m[i]}
function charpente(P,out,{phase=0,pas=0,foulee=.34,haut=.07}={}){
 const {hanche,taille,epaule,nuque,cheville,genou,largeur,bras,avant,tilt}=gabarit,put=(k,m)=>pose3(out,k,m)
 const bob=pas*.018*cos(phase*2),B=pivot3(neuf3(0,hanche,0),P.brx,P.bry+pas*.1*sin(phase),P.brz+pas*.035*sin(phase),neuf3(P.px,P.py-pas*.012+bob,P.pz)),U=mul3(B,pivot3(neuf3(0,taille,0),P.urx,P.ury-pas*.17*sin(phase),P.urz-pas*.03*sin(phase))),H=mul3(U,pivot3(neuf3(0,nuque,0),P.trx,P.try,P.trz))
 put(0,B);put(1,U);put(2,H);put(OS.yeux,mul3(H,pivot3([0,1.36,-.236],0,0,0,[P.gx*.022,P.gy*.016,0],[1,max(.06,1-P.clin),1])));put(OS.sourcils,mul3(H,[1,0,0,0,0,1,0,P.sourcil*.034,0,0,1,0]));const o=max(.02,P.bouche);put(OS.bouche,mul3(H,pivot3([0,1.21,-.235],0,0,0,[0,-.004*o,.02*(1-min(1,o*4))],[.55+.45*min(1,o*1.6),o,1])))
 for(let i=0;i<2;i++){
  const [f,[b,v,ob],K,C,O]=bras3[i],s0=neuf3(f*largeur,epaule,0),r=neuf3(f*sin(tilt),-cos(tilt),0),e0=neuf3(s0[0]+r[0]*bras,s0[1]+r[1]*bras,0),Sh=app3(U,s0),m=neuf3(P[K[0]],P[K[1]],P[K[2]]-f*pas*.13*sin(phase)*(1-P.fixe)*(1-P.porte)),g0=app3(U,m),goal=neuf3(mix(g0[0],m[0],P.fixe),mix(g0[1],m[1],P.fixe),mix(g0[2],m[2],P.fixe))
  const {E,T:W,p}=pli3(Sh,goal,bras,avant,neuf3(P[C[0]],P[C[1]],P[C[2]]));put(b,os3(s0,r,devant3,Sh,nrm3(E[0]-Sh[0],E[1]-Sh[1],E[2]-Sh[2]),p));put(v,os3(e0,r,devant3,E,nrm3(W[0]-E[0],W[1]-E[1],W[2]-E[2]),p))
  const h=handRest(f),q=max(.001,f<0?P.tientG:P.tientD);put(ob,pivot3(h,P[O[0]],P[O[1]],P[O[2]],neuf3(W[0]-h[0],W[1]-h[1]+(f>0?P.saut:0),W[2]-h[2]),neuf3(q,q,q)))
 }
 for(let i=0;i<2;i++){
  const [f,[c,j,p],kx,ky,kz]=jambes3[i],h0=neuf3(f*.1,hanche,0),hip=app3(B,h0),u=(phase/tau+(f>0?.5:0))%1,[z,y]=pas>.01?pied(u<0?u+1:u,foulee,haut):[0,0],a=P.assis
  const G=neuf3(f*mix(.1,.125,a)+P[kx],cheville+y*pas+P[ky],z*pas+P[kz]-.37*a),D=hypot(G[0]-hip[0],G[1]-hip[1],G[2]-hip[2]),L=.415,e=max(1,D*mix(1.002,1.13,a)/L)
  const {E,T:W,p:pl}=pli3(hip,G,.215*e,.2*e,neuf3(f*.12,.25*a,-1));put(c,os3(h0,bas3,derriere3,hip,nrm3(E[0]-hip[0],E[1]-hip[1],E[2]-hip[2]),pl,e));put(j,os3(neuf3(f*.1,genou,0),bas3,derriere3,E,nrm3(W[0]-E[0],W[1]-E[1],W[2]-E[2]),pl,e))
  const v=u>.5?(u-.5)*2:0,toe=pas>.01?pas*(v?.5*sin(PI*v)*(v<.5?-1:.7):u>.42?-.25*(u-.42)/.08:0):0;put(p,pivot3(neuf3(f*.1,cheville,0),toe,0,0,neuf3(W[0]-f*.1,W[1]-cheville,W[2])))
 }
}
function pointVivant(M,out,i){const p=[M.P[i*3],M.P[i*3+1],M.P[i*3+2]],r=[0,0,0];for(let k=0;k<4;k++){const w=M.W[i*4+k];if(!w)continue;const b=M.J[i*4+k]*12;for(let c=0;c<3;c++)r[c]+=w*(out[b+c*4]*p[0]+out[b+c*4+1]*p[1]+out[b+c*4+2]*p[2]+out[b+c*4+3])}return r}
//@@ foule.js
'use strict'
const gabaritJoueur=.48,rayonDe=n=>.34*(n.size||1),corpsFixes=[],EPS=.0015
function auCoin(s,u,v,r){const a=abs(u)-s.w,b=abs(v)-s.d;if(a<=0||b<=0)return undefined;const L=hypot(a,b);if(L>=r-EPS)return false;const k=r/max(L,.001);return [(u<0?-1:1)*(s.w+a*k),(v<0?-1:1)*(s.d+b*k)]}
function horsDe(s,p,r){
 let dx=p.x-s.x,dz=p.z-s.z
 if(s.r){const need=s.r+r,L=hypot(dx,dz);if(L>=need-EPS)return false;const k=need/max(L,.001);if(L<.001)dx=.001;p.x=s.x+dx*k;p.z=s.z+dz*k;return true}
 if(s.c!==undefined){const u=dx*s.c-dz*s.s,v=dx*s.s+dz*s.c,U=s.w+r,V=s.d+r;if(abs(u)>=U-EPS||abs(v)>=V-EPS)return false;const q=auCoin(s,u,v,r)??(U-abs(u)<V-abs(v)?[(u<0?-1:1)*U,v]:[u,(v<0?-1:1)*V]);if(!q)return false;p.x=s.x+q[0]*s.c+q[1]*s.s;p.z=s.z-q[0]*s.s+q[1]*s.c;return true}
 if(abs(dx)>=s.w+r-EPS||abs(dz)>=s.d+r-EPS)return false
 const k=auCoin(s,dx,dz,r);if(k===false)return false;if(k){p.x=s.x+k[0];p.z=s.z+k[1];return true}
 if(s.w+r-abs(dx)<s.d+r-abs(dz))p.x=s.x+(dx<0?-1:1)*(s.w+r);else p.z=s.z+(dz<0?-1:1)*(s.d+r);return true
}
const etendue=(s,r)=>s.r?s.r+r:hypot(s.w+r,s.d+r)
const rangs={n:-1,der:null,m:new Map()}
function pres(x,z){
 if(rangs.n!==solids.length||rangs.der!==solids[solids.length-1]){rangs.n=solids.length;rangs.der=solids[solids.length-1];rangs.m.clear()}
 const i=floor(x/3),j=floor(z/3),k=i*4096+j;let L=rangs.m.get(k);if(L)return L
 const X=(i+.5)*3,Z=(j+.5)*3;L=[];for(const s of solids){const R=max(s.r||hypot(s.w||0,s.d||0),s.view||0)+4.7;if(abs(s.x-X)<R&&abs(s.z-Z)<R)L.push(s)}
 rangs.m.set(k,L);return L
}
const rangsLieux={n:-1,der:null,m:new Map()},boiteLieu=q=>{if(q.poly){let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const [x,z] of q.poly){a=min(a,x);b=max(b,x);c=min(c,z);d=max(d,z)}return [a,b,c,d]}const R=q.c!==undefined?hypot(q.w,q.d):q.r;if(R)return [q.x-R,q.x+R,q.z-R,q.z+R];if(!q.curve)return [q.x0,q.x1,q.z0,q.z1];let a=1e9,b=-1e9;for(let i=0;i<=24;i++){const c=mid(mix(q.z0,q.z1,i/24));a=min(a,c-q.w);b=max(b,c+q.w)}return [a-.1,b+.1,q.z0,q.z1]}
function lieuxPres(x,z){
 if(rangsLieux.n!==zones.length||rangsLieux.der!==zones[zones.length-1]){rangsLieux.n=zones.length;rangsLieux.der=zones[zones.length-1];rangsLieux.m.clear()}
 const i=floor(x/3),j=floor(z/3),k=i*4096+j;let L=rangsLieux.m.get(k);if(L)return L
 const X=(i+.5)*3,Z=(j+.5)*3;L=[];for(const q of zones){const [a,b,c,d]=boiteLieu(q),R=1.55+max(q.m||0,.6);if(X>a-R&&X<b+R&&Z>c-R&&Z<d+R)L.push(q)}
 rangsLieux.m.set(k,L);return L
}
const lieuEn=(x,z,m=.05)=>{const L=lieuxPres(x,z);for(let i=0;i<L.length;i++)if(inside(L[i],x,z,m))return L[i];return undefined}
listeners.push(nom=>{if(nom==='town'||nom==='ready')rangsLieux.n=-1})
const touche14=(s,x,z,r)=>{const dx=x-s.x,dz=z-s.z,u=abs(dx*s.c-dz*s.s),v=abs(dx*s.s+dz*s.c);if(s.r)return hypot(dx,dz)<s.r+r-EPS;if(u>=s.w+r-EPS||v>=s.d+r-EPS)return false;const a=u-s.w,b=v-s.d;return a<=0||b<=0||hypot(a,b)<r-EPS}
const plan={x0:-51,z0:24,pas:.5,nx:208,nz:126,libre:null,large:null,champs:new Map(),solides:[]}
const caseDe=(x,z)=>{const i=floor((x-plan.x0)/plan.pas),j=floor((z-plan.z0)/plan.pas);return i<0||j<0||i>=plan.nx||j>=plan.nz?-1:j*plan.nx+i},centre=k=>[plan.x0+(k%plan.nx+.5)*plan.pas,plan.z0+(floor(k/plan.nx)+.5)*plan.pas]
const ouverts=['cour','portail','parvis','rue','place','descente','quai','allee','lices']
let dehors9=[],dehorsN=-1
const dehors=()=>{if(dehorsN!==zones.length){dehorsN=zones.length;dehors9=zones.filter(q=>ouverts.includes(q.k)||q.seuil)}return dehors9}
function* dresseur(){
 const {nx,nz,pas,x0,z0}=plan,n=nx*nz,L=new Uint8Array(n),Z=dehors().filter(q=>!q.seuil);plan.champs.clear();plan.solides=solids.filter(s=>s.x>-60)
 for(let k=0;k<n;k++){if(k%650===649)yield;const [x,z]=centre(k);if(Z.some(q=>inside(q,x,z,-.05)))L[k]=1}
 const barre=(s,r)=>{const R=etendue(s,r),i0=max(0,floor((s.x-R-x0)/pas)),i1=min(nx-1,floor((s.x+R-x0)/pas)),j0=max(0,floor((s.z-R-z0)/pas)),j1=min(nz-1,floor((s.z+R-z0)/pas));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*nx+i,[x,z]=centre(k);if(L[k]&&horsDe(s,{x,z},r))L[k]=0}}
 yield;for(let i=0;i<plan.solides.length;i++){barre(plan.solides[i],.37);if(i%16===15)yield}for(const [x,z] of spots)barre({x,z,r:.75},.37)
 yield;const W=plan.large=new Uint8Array(n);for(let k=0;k<n;k++)W[k]=L[k]?9:0;for(let t=1;t<5;t++)for(let k=nx;k<n-nx;k++)if(W[k]===9&&(W[k-1]===t-1||W[k+1]===t-1||W[k-nx]===t-1||W[k+nx]===t-1))W[k]=t
 plan.libre=L
}
function dresse(){for(const _ of dresseur());}
function champ(x,z,depuis=-1){
 const key=Math.round(x*2)+','+Math.round(z*2);let F=plan.champs.get(key);if(F){if(F.seaux)etendre(F,depuis);return F}
 const {nx,nz,libre:L,large:W}=plan,n=nx*nz;F=new Uint16Array(n).fill(65535);let s=caseDe(x,z)
 if(s<0||!L[s]){let best=1e9;const [i,j]=[floor((x-plan.x0)/plan.pas),floor((z-plan.z0)/plan.pas)];for(let b=-5;b<=5;b++)for(let a1=-5;a1<=5;a1++){const u=i+a1,v=j+b;if(u<0||v<0||u>=nx||v>=nz)continue;const k=v*nx+u,d=a1*a1+b*b;if(L[k]&&d<best){best=d;s=k}}if(best>1e8)return null}
 F[s]=0;F.seaux=[[s]];F.c=0;etendre(F,depuis)
 if(plan.champs.size>90)plan.champs.delete(plan.champs.keys().next().value);plan.champs.set(key,F);return F
}
const pas8=[1,-1,plan.nx,-plan.nx,plan.nx+1,plan.nx-1,1-plan.nx,-plan.nx-1]
function etendre(F,depuis){
 const {nx,nz,libre:L,large:W}=plan,n=nx*nz,S=F.seaux;let c=F.c
 for(;c<S.length;c++){
  if(depuis>=0&&F[depuis]<c)break
  const list=S[c];if(!list)continue
  for(let i=0;i<list.length;i++){const k=list[i];if(F[k]!==c)continue
   for(let j=0;j<8;j++){const d=pas8[j],m=k+d;if(m<0||m>=n||!L[m])continue;if(j>3){const e=d>0?nx:-nx;if(!L[k+e]||!L[m-e])continue}const v=c+(j>3?14:10)+max(0,4-W[m])*4;if(v<F[m]){F[m]=v;const q=S[v];if(q)q.push(m);else S[v]=[m]}}}
  S[c]=null}
 F.c=c;if(c>=S.length)F.seaux=null
}
const droit=(x0,z0,x1,z1)=>{const L=hypot(x1-x0,z1-z0),n=Math.ceil(L/.25);for(let i=1;i<=n;i++){const k=caseDe(mix(x0,x1,i/n),mix(z0,z1,i/n));if(k<0||!plan.libre[k])return false}return true}
function cap(n,bx,bz){
 if(hypot(bx-n.x,bz-n.z)<2.6&&droit(n.x,n.z,bx,bz))return [bx,bz]
 let k=caseDe(n.x,n.z);const F=champ(bx,bz,k>=0&&plan.libre[k]?k:-1);if(!F||k<0)return [bx,bz];const {nx}=plan
 if(F[k]===65535){let best=1e9,m=-1;for(let b=-2;b<=2;b++)for(let q=-2;q<=2;q++){const u=k+b*nx+q;if(F[u]<65535&&b*b+q*q<best){best=b*b+q*q;m=u}}if(m<0)return [bx,bz];k=m}
 let go=k;for(let i=0;i<7;i++){let m=k;for(let j=0;j<8;j++){const d=pas8[j];if(F[k+d]<F[m])m=k+d}if(m===k)break;k=m;const [x,z]=centre(k);if(i>0&&!droit(n.x,n.z,x,z))break;go=k}
 return F[go]===0?[bx,bz]:centre(go)
}
const monture=[[-.98,.36],[-.3,.46],[.5,.48]]
function disquesJoueur(x=here.x,z=here.z,h=a.h-gateAngle){if(!a.ride)return [[x,z,gabaritJoueur]];return monture.map(([u,r])=>[x+sin(h)*u,z+cos(h)*u,r])}
let disques=[],invites=[]
const chevauche=(x,z,r,list)=>{for(const q of list)if(hypot(x-q[0],z-q[1])<r+q[2]-EPS)return true;return false}
const voisins=n=>folk.filter(q=>q!==n&&!q.absent)
function placeLibre(x,z,r,n,sansJoueur){
 for(const s of n?.solides||pres(x,z)){if(s.x<=-60&&!n?.solides)continue;const R=etendue(s,r);if(abs(x-s.x)>R||abs(z-s.z)>R)continue;if(horsDe(s,{x,z},r))return false}
 if(!dehors().some(q=>inside(q,x,z,.02)))return false
 for(const q of folk)if(q!==n&&!q.absent&&hypot(x-q.x,z-q.z)<r+q.r-EPS)return false
 return !(chevauche(x,z,r,invites)||!sansJoueur&&chevauche(x,z,r,disques))
}
function avance(n,dx,dz){
 const L=hypot(dx,dz);if(L<1e-6)return 0
 const p={x:n.x+dx,z:n.z+dz}
 for(let k=0;k<3;k++){let mu=false
  for(const s of pres(n.x,n.z)){if(s.x<=-60)continue;const R=etendue(s,n.r);if(abs(p.x-s.x)<R&&abs(p.z-s.z)<R&&horsDe(s,p,n.r))mu=true}
  for(const q of folk)if(q!==n&&!q.absent&&abs(p.x-q.x)<1&&abs(p.z-q.z)<1&&horsDe(q,p,n.r))mu=true
  for(const q of disques)if(horsDe({x:q[0],z:q[1],r:q[2]},p,n.r))mu=true;for(const q of invites)if(horsDe({x:q[0],z:q[1],r:q[2]},p,n.r))mu=true
  if(!mu)break}
 const D=hypot(p.x-n.x,p.z-n.z);if(D>L*1.02){p.x=n.x+(p.x-n.x)*L/D;p.z=n.z+(p.z-n.z)*L/D}
 if(!placeLibre(p.x,p.z,n.r,n))return 0
 n.x=p.x;n.z=p.z;return min(D,L)
}
function enfonce(x,z,r){
 let m=0;for(const s of pres(x,z)){const R=etendue(s,r);if(abs(x-s.x)>R||abs(z-s.z)>R)continue;const p={x,z};if(horsDe(s,p,r))m=max(m,hypot(p.x-x,p.z-z))}
 if(!zones.some(q=>inside(q,x,z))){let g=9;for(const q of zones){const [u,v]=closestIn(q,x,z);g=min(g,hypot(u-x,v-z))}m=max(m,g)}
 return m
}
function frayer(d,X,Z,H){
 const at=toTown(a.x,a.z);if(!plan.libre||roomNow||at.z<20)return
 invites=crew.filter(p=>p.id&&p.root.visible).map(p=>{const q=toTown(p.x,p.z);return [q.x,q.z,p.ride?1.1:.68]})
 const vieux=disquesJoueur(X,Z,H),gens=folk.filter(n=>!n.absent&&abs(n.x-at.x)<3&&abs(n.z-at.z)<3),places=gens.map(n=>[n.x,n.z])
 disques=disquesJoueur(at.x,at.z);const heurt=()=>{for(const q of disques)for(const n of gens)if(hypot(n.x-q[0],n.z-q[1])<n.r+q[2]-EPS)return [q,n];return null}
 for(let k=0;k<4;k++){
  const c=heurt();if(!c)break;const [q,n]=c,nx=n.x-q[0],nz=n.z-q[1],L=hypot(nx,nz)||.01,over=n.r+q[2]-L,vx=at.x-X,vz=at.z-Z,side=(vx*nz-vz*nx)>=0?1:-1,V=hypot(vx,vz)
  if(!n.fixe&&!n.assis){
   const ux=nx/L,uz=nz/L,keep=disques,px=n.x,pz=n.z,step=min(over+.004,2.6*d);disques=[]
   for(const c of V>1e-5?[side,0,-side]:[0,1,-1]){const tx=c?(V>1e-5?-vz/V:-uz)*c:0,tz=c?(V>1e-5?vx/V:ux)*c:0,sx=ux*(c?.75:1)+tx*.66,sz=uz*(c?.75:1)+tz*.66,m=hypot(sx,sz)||1;if(avance(n,sx/m*step,sz/m*step)&&hypot(n.x-q[0],n.z-q[1])>L+step*.2)break;n.x=px;n.z=pz}
   disques=keep;if(n.x!==px||n.z!==pz)bouscule(n,V/d)}
  const D=n.r+q[2]-hypot(n.x-q[0],n.z-q[1]);if(D>EPS){const ex=q[0]-n.x,ez=q[1]-n.z,m=hypot(ex,ez)||.01;at.x+=ex/m*(D+.0005);at.z+=ez/m*(D+.0005);settle(at,a.ride?.6:.42);disques=disquesJoueur(at.x,at.z)}
 }
 for(const q of invites)for(const o of disques){const D=q[2]+o[2]-hypot(q[0]-o[0],q[1]-o[1]);if(D>EPS){const m=hypot(o[0]-q[0],o[1]-q[1])||.01,u=min(D,.09);at.x+=(o[0]-q[0])/m*u;at.z+=(o[1]-q[1])/m*u;disques=disquesJoueur(at.x,at.z)}}
 const R=a.ride?.6:.42;if(enfonce(at.x,at.z,R)>max(.012,enfonce(X,Z,R)+.004)){at.x=X;at.z=Z;disques=disquesJoueur(at.x,at.z)}
 if(heurt()){at.x=X;at.z=Z;if(H!==undefined)a.h=H+gateAngle;disques=disquesJoueur(at.x,at.z,H);gens.forEach((n,i)=>{if(chevauche(n.x,n.z,n.r,vieux))[n.x,n.z]=places[i]})}
 const w=toWorld(at.x,at.z);a.x=w.x;a.z=w.z;a.floor=ground(at.x,at.z);here=at
}
const essais=[0,.32,-.32,.68,-.68,1.1,-1.1,1.6,-1.6]
function choisit(n,dir,v){
 const near=[];for(const q of folk)if(q!==n&&!q.absent&&abs(q.x-n.x)<3&&abs(q.z-n.z)<3)near.push([q.x,q.z,q.r,q.vx||0,q.vz||0,q.fixe?.6:1])
 for(const q of disques)near.push([q[0],q[1],q[2]+.12,joueurV[0],joueurV[1],a.ride?2.6:1.5]);for(const q of invites)near.push([...q,0,0,.6])
 let best=1e9,out=[dir,v]
 for(const e of essais)for(const f of e?[1]:[1,.45,0]){
  const h=dir+e,V=v*f,ux=-sin(h)*V,uz=-cos(h)*V;let cost=abs(e)*.9+(1-f)*1.15+(n.cote&&Math.sign(e)!==n.cote&&e?.18:0)
  for(let s=1;s<=4;s++){const k=caseDe(n.x+ux*s*.22,n.z+uz*s*.22);if(k<0||!plan.libre[k]){cost+=2.4/s;break}}
  for(const [x,z,r,vx,vz,w] of near){const rx=x-n.x,rz=z-n.z,wx=ux-vx,wz=uz-vz,W=wx*wx+wz*wz,T=W<1e-4?0:clamp((rx*wx+rz*wz)/W,0,1.6),D=hypot(rx-wx*T,rz-wz*T)-r-n.r;if(D<.3)cost+=w*(.3-D)*(3.6-1.7*T)+(D<.02?w*1.1:0)}
  if(cost<best){best=cost;out=[h,V];if(e)n.cote=Math.sign(e)}
 }
 if(out[0]===dir)n.cote=0;return out
}
const joueurV=[0,0];let dernierJoueur=null
function marche(n,bx,bz,v,d,near=.12){
 const L=hypot(bx-n.x,bz-n.z);if(L<near){n.vx=n.vz=0;n.allure=0;return true}
 n.pense=(n.pense||0)-d
 if(n.pense<=0||!n.cible){n.pense=.13+.05*(n.graine%3);n.cible=cap(n,bx,bz);const dir=atan2(n.x-n.cible[0],n.z-n.cible[1]);[n.dir,n.allure]=choisit(n,dir,v*clamp(L/.5,.35,1))}
 const k=min(1,d*7),tx=-sin(n.dir)*n.allure,tz=-cos(n.dir)*n.allure;n.vx=mix(n.vx||0,tx,k);n.vz=mix(n.vz||0,tz,k)
 const V=hypot(n.vx,n.vz),X=n.x,Z=n.z;if(V>.03){const turn=angleDiff(atan2(-n.vx,-n.vz),n.h);n.h+=clamp(turn,-d*7.5,d*7.5)*min(1,abs(turn)*2+.2);const s=V*d*clamp(1.25-abs(turn)*.7,.12,1),got=avance(n,n.vx/V*s,n.vz/V*s);n.bute=got<s*.3?(n.bute||0)+d:max(0,(n.bute||0)-d*2)}else n.bute=(n.bute||0)+d*.5
 n.reel=hypot(n.x-X,n.z-Z)/d;return false
}
//@@ echoppes.js
'use strict'
const etal={h:2.72,p:1.45,sol:.2,top:.92,z:-1.02,d:.8},baie=(W,id)=>({x0:-W+.42,x1:W-.42,h:etal.h,p:etal.p,sol:id==='forge'?.03:etal.sol,fond:devantures[id]?.fond})
const round3=x=>Math.round(abs(x)*3)
Object.assign(craft,{
 ouvroir(M,w,d,low,stone,layer,dim,o){
  const {x0,x1,h,p,arc}=o,X=w/2+.088,F=(pts,n,c,l,s)=>craft.face(M,pts,n,c,l,s),ks=(a,b)=>[.86,.86,b,b].map((v,i)=>i<2?a:b)
  const S=.5+(round3(M.m[3])%7)*.006;for(const s of [-1,1])M.box(s*(w/2+.03),S/2,d/2,.1,S,d+.1,0xa99078,2,{fade:.62});M.box(0,S/2-.004,d+.03,w+.148,S-.008,.1,0xa99078,2,{fade:.62});M.box(0,low/2,d/2,w,low,d,stone,layer,{fade:.86,dim,skip:dim<.7?'uft':'uf'})
  for(const [a,b] of [[-X,x0-.02],[x1+.02,X]])if(b-a>.02)M.box((a+b)/2,S/2-.004,.02,b-a,S-.008,.2,0xa99078,2,{fade:.62,skip:'b'})
  if(arc){const R=(x1-x0)/2;craft.pierced(M,-w/2,w/2,0,low,0,(x0+x1)/2,R,h-R,0,-1,stone,layer,{shade:(x,y)=>mix(.86,dim,y/low)})}
  else{F([[-w/2,0,0],[x0,0,0],[x0,low,0],[-w/2,low,0]],[0,0,-1],stone,layer,ks(.86,dim));F([[x1,0,0],[w/2,0,0],[w/2,low,0],[x1,low,0]],[0,0,-1],stone,layer,ks(.86,dim));F([[x0,h,0],[x1,h,0],[x1,low,0],[x0,low,0]],[0,0,-1],stone,layer,ks(.9,dim))}
  const e=o.fond||{mur:0x7a4c34,layer:11,sol:0xa9713f,sl:11,haut:0x4a3026},m=o.marge||0,a=x0-m,b=x1+m,H=h+(m?.12:0),z0=m?.24:0,y=m?-.01:o.sol||.03
  if(m)for(const [x,n] of [[x0,1],[x1,-1]])F([[x,0,0],[x,0,z0],[x,arc?h-(x1-x0)/2:h,z0],[x,arc?h-(x1-x0)/2:h,0]],[n,0,0],limestone,2,[.7,.6,.8,.9])
  if(m&&arc){const R=(x1-x0)/2,cx=(x0+x1)/2;for(let i=0;i<8;i++){const v0=-PI/2+PI*i/8,v1=-PI/2+PI*(i+1)/8,q=(v,z)=>[cx+sin(v)*R,h-R+cos(v)*R,z];F([q(v0,0),q(v1,0),q(v1,z0),q(v0,z0)],[-sin((v0+v1)/2),-cos((v0+v1)/2),0],limestone,2,[.8,.8,.6,.6])}}
  F([[a,0,z0],[a,0,p],[a,H,p],[a,H,z0]],[1,0,0],e.mur,e.layer,[.6,.45,.62,.86]);F([[b,0,z0],[b,0,p],[b,H,p],[b,H,z0]],[-1,0,0],e.mur,e.layer,[.6,.45,.62,.86]);F([[a,0,p],[b,0,p],[b,H,p],[a,H,p]],[0,0,-1],e.mur,e.layer,o.fond&&!m?[.72,.72,1.04,1.04]:[.5,.5,.74,.74])
  F([[a,H,z0],[b,H,z0],[b,H,p],[a,H,p]],[0,-1,0],e.haut,3,[.7,.7,.5,.5]);F([[a,y+.01,m?-.02:-.62],[b,y+.01,m?-.02:-.62],[b,y+.01,p],[a,y+.01,p]],[0,1,0],e.sol,e.sl,[.95,.95,.6,.6])
 },
 seuil(M,X,w,h,o){
  const R=w/2,arc=o.creux.arc,top=arc?h-R:h
  if(arc)M.at(X,top,0,0,()=>arc8(M,R-.012,.33,-.178,.02,0,{clef:.08}));else M.box(X,h+.14,-.07,w+.62,.28,.22,limestone,2,{skip:'b'})
  for(const s of [-1,1]){for(let j=0;j<4;j++)M.box(X+s*(R+.14+(j%2)*.04),top*(j+.5)/4,-.07,.3+(j%2)*.08,top/4-.015,.2,limestone,2,{skip:'b',fade:j?1:.75});M.box(X+s*(R+.15),top/2,-.066,.26,top,.18,0xa8957a,2,{skip:'btu'})}
  M.box(X,-.03,-.24,w+.7,.1,.5,limestone,10,{skip:'b',fade:.9});craft.bracketLamp(M,X+R+.62,h*.99)
 }})
const devant=(phi,u,z)=>({x:(square.r+.9+z)*sin(phi)+u*cos(phi),z:square.z+(square.r+.9+z)*cos(phi)-u*sin(phi)})
const chez=(phi,x,z)=>{const o=devant(phi,0,0),dx=x-o.x,dz=z-o.z;return [dx*cos(phi)-dz*sin(phi),dx*sin(phi)+dz*cos(phi)]}
const mitoyen=(()=>{const p=devant(-1.97,-2.25,-2.02),q=devant(-2.3,2.6,-2.02);return {x:(p.x+q.x)/2,z:(p.z+q.z)/2,de:'menagerie',cote:{menagerie:-1,registre:1}}})()
const piedAuvent=(s,f,W)=>mitoyen.cote[s.id]===f?chez(s.phi,mitoyen.x,mitoyen.z):[f*(W-.2),-2.02]
function devanture(M,s,r,W){
 const k=devantures[s.id],{h,p,sol}=etal,P=(n,x,y,z,ry,fn,o)=>craft.pose(M,n,x,y,z,ry,fn,o),bois=k.bois
 P('bâti façade',0,0,0,0,()=>{
  for(const f of [-1,1]){M.box(f*(W-.3),1.6,-.1,.25,3.2,.26,bois,3,{fade:.6});M.box(f*(W-.3),.09,-.11,.33,.18,.34,limestone,2,{fade:.7});M.box(f*(W-.74),2.86,-.12,.1,.8,.1,bois,3,{rz:f*.8})}M.box(0,3.02,-.12,W*2-.33,.26,.3,bois,3);for(let i=0;i<7;i++)M.box((i-3)*(W*2-1)/7,2.85,-.2,.12,.12,.16,mixColor(bois,0xffffff,.12),3)
  if(s.id!=='forge')M.box(0,sol/2-.01,-.6,2*W-.84,sol,.05,bois,3)})
 const n=k.lanes,E=W-.15,haut=(u,v)=>[mix(-E,E,u),3.36-.74*v-.13*sin(PI*v)*(.7+.3*sin(PI*u)),-.1-2.0*v]
 P('bâti toile',0,0,0,0,()=>{const from=M.n;craft.cloth(M,haut,{lanes:n,down:5,colors:k.toile,sway:(u,v)=>.02*sin(PI*v)});craft.valance(M,u=>haut(u,1),{lanes:n,colors:k.toile,drop:.3,kind:k.bord,sway:.03});craft.translucide(M,from,.1)})
 const pieds=[-1,1].map(f=>piedAuvent(s,f,W))
 P('bâti barre',0,0,0,0,()=>{const [[x0,z0],[x1,z1]]=pieds;M.box((x0+x1)/2,2.565,(z0+z1)/2-.0,hypot(x1-x0,z1-z0)+.02,.07,.07,bois,3,{ry:-atan2(z1-z0,x1-x0)});for(let i=1;i<n;i+=2){const x=mix(-E,E,i/n);M.lathe(x,2.565,-2.04,[[.05,-.012],[.058,0],[.05,.012]],0xe9dcc0,9,8,{rz:PI/2})}})
 pieds.forEach(([x,z],i)=>{const f=i*2-1,commun=mitoyen.cote[s.id]===f;if(commun&&mitoyen.de!==s.id)return;P('bâti poteau',x,0,z,0,()=>{const q=commun?.12:.1;M.box(0,.13,0,q*2.2,.26,q*2.2,limestone,2,{fade:.7});M.box(0,1.36,0,q,2.24,q,k.poteau,3,{soft:.3});for(const y of [.36,2.2])M.box(0,y,0,q*1.35,.07,q*1.35,mixColor(k.poteau,0xffffff,.25),3);M.box(0,2.5,0,commun?.34:q*1.5,.06,q*1.7,bois,3);if(!commun)M.box(-f*.2,2.33,0,.05,.5,.05,bois,3,{rz:f*.8})})})
 P('enseigne potence',0,0,0,0,()=>craft.sign(M,s.id==='forge'?-W+.5:s.id==='heaumier'?-W+.24:W-.15,4.05,1.15,signs[s.id]));P('lanterne',0,0,-.075,0,()=>craft.bracketLamp(M,-W+.05,2.9,.4))
 if(emblemes[s.id])P('enseigne',0,4.0,-.47,0,()=>craft.enseigne(M,0,0,0,k.poteau,0xe0b04a,emblemes[s.id]))
 const N=new Mason();N.m=[...M.m];N.s=M.s;rayons[s.id]?.(N,r,W,(nom,x,y,z,ry,fn,o)=>craft.pose(N,nom,x,y,z,ry,fn,o));const seuil=devant(s.phi,0,0);montres9.push({m:N.build(town),x:seuil.x,z:seuil.z,phi:s.phi})
}
const rayons={},montres9=[]
for(const s of stores){
 const W=(s.w||5.6)/2,phi=s.phi,C=devant(phi,0,etal.z)
 if(s.id==='forge'){const e=devant(phi,0,-.95),t=devant(phi,W-1.44,etal.z);post(e.x,e.z,.34);meuble(t.x,t.z,1.5,.78,phi)}else meuble(C.x,C.z,2*W-1.24,etal.d,phi)
 for(const f of [-1,1]){const [u,v]=piedAuvent(s,f,W),p=devant(phi,u,v);if(mitoyen.cote[s.id]!==f||mitoyen.de===s.id)post(p.x,p.z,.12)}
 const shop=shops.find(q=>q.id===s.id),at2=devant(phi,0,-2.25);shop.x=at2.x;shop.z=at2.z
}
const logeA=(id,phi,u,z,haut,face=0)=>{const c=citizens.find(c=>c.id===id),p=devant(phi,u,z);c.at=[p.x,p.z];c.turn=phi+face;c.haut=haut;c.local=(U,Z)=>{const q=devant(phi,U,Z);return [q.x,q.z]};c.phi=phi;return c}
logeA('odile',-1.16,.35,.02,etal.sol);logeA('garin',1.16,0,-.33,0);logeA('isaure',2.3,.3,.02,etal.sol);logeA('aubin',-2.3,-.3,.02,etal.sol);logeA('basile',-1.97,.25,.02,etal.sol)
for(const [id,x,z,t,u] of [['colas',8.6,55.4,2.55,.2],['jehanne',12,60.2,1.95,-.1],['thibaud',-6.4,33.5,-PI/2,.1],['rozenn',30.2,50.65,-PI/2,.1]]){const c=citizens.find(c=>c.id===id);c.at=[x+u*cos(t)+1.03*sin(t),z-u*sin(t)+1.03*cos(t)];c.turn=t}
Object.assign(citizens.find(c=>c.id==='mahaut'),{at:[3.12,35.38],turn:.1,haut:0})
//@@ boutiques.js
'use strict'
Object.assign(craft,{
 pose(M,nom,x,y,z,ry,fn,o){return M.at(x,y,z,ry,fn,o)},
 tablette(M,x,y,z,L,d=.36,c=0xa9713f,n=2){M.box(x,y-.025,z,L,.05,d,c,3);for(let i=0;i<n;i++){const X=n>1?x-L/2+.13+i*(L-.26)/(n-1):x;M.box(X,y-.15,z+d/2-.025,.05,.2,.045,oak,3);M.box(X,y-.12,z+.03,.04,.04,d*.7,oak,3,{rx:-.6})}},
 translucide(M,from,k=.1){for(let i=from;i<M.n;i++)M.F[i*2+1]=-k},
 plaque(M,pts,c,bord,layer=11,e=.05){const P=(z,q=pts)=>q.map(([x,y])=>[x,y,z]);M.sheet(P(-e/2),c,layer);M.sheet(P(e/2),mixColor(c,0,.3),layer);M.strand([...P(0),P(0)[0],P(0)[1]],()=>e*.62,bord,3,5)},
 enseigne(M,x,y,z,c,bord,dessin,w=1.5,h=.84){M.at(x,y,z,0,()=>{
  const p=[];for(let i=0;i<=10;i++){const u=i/10;p.push([w/2-w*u,h*.28+h*.22*sin(PI*u)**.7])}for(let i=0;i<=6;i++){const u=i/6;p.push([-w/2+w*.06+w*.88*u,-h*.36-h*.14*sin(PI*u)])}
  craft.plaque(M,p,c,bord);for(const s of [-1,1]){M.box(s*w*.3,h*.37,.05,.05,.3,.02,iron);M.box(s*w*.3,h*.46,.11,.03,.03,.12,iron);M.ball(s*w*.3,h*.27,-.035,.022,.022,.014,brass,0,6)}M.at(0,0,-.045,0,()=>dessin(M))})},
 bocal(M,x,y,z,s,c,bouchon=0xb98a58){M.lathe(x,y,z,[[.052*s,0],[.07*s,.02*s],[.07*s,.15*s],[.05*s,.19*s],[.05*s,.212*s]],c,0,10);M.lathe(x,y,z,[[.0725*s,.118*s],[.0725*s,.155*s],[.0525*s,.196*s]],0xe4eef0,0,10);M.cyl(x,y+.228*s,z,.05*s,.046*s,.036*s,bouchon,3,8)},
 corbeille(M,x,y,z,R,h,c=0xb98a4c,anse=0){M.lathe(x,y,z,[[R*.78,0],[R*.92,h*.45],[R,h*.94],[R*.94,h],[R*.86,h*.94],[R*.72,.03],[0,.03]],c,9,12);for(const [k,q] of [[.16,.83],[.55,.955],[.97,1.02]])M.lathe(x,y+h*k,z,[[R*q-.004,-.012],[R*q+.012,0],[R*q-.004,.012]],mixColor(c,0x5a3a1c,.3),9,12);if(anse){const p=[];for(let i=0;i<=8;i++){const a=PI*i/8;p.push([x+R*cos(a),y+h*.9+R*1.1*sin(a)*anse,z])}M.strand(p,()=>.013,mixColor(c,0x5a3a1c,.2),9,4)}},
 oiseau(M,x,y,z,ry,s,c,{ventre=0xf6ead0,aile=mixColor(c,0x1c2a44,.35),bec=0xf0a03c,q=.13,huppe=0,tete=0,vie=.005}={}){M.at(x,y,z,ry,()=>{const o={sway:vie}
  M.ball(0,.088,.004,.047,.052,.076,c,0,8,{...o,rx:-.3});M.ball(0,.078,-.026,.037,.043,.05,ventre,0,7,o);M.box(0,.066,.07+q/2,.036,.01,q,aile,0,{rx:.42,...o});for(const f of [-1,1]){M.ball(f*.045,.094,.018,.014,.035,.066,aile,0,6,{...o,rx:-.4});M.cyl(f*.017,.02,-.004,.0045,.0045,.045,bec,0,3)}
  M.at(0,.155,-.05,tete,()=>{M.ball(0,0,0,.042,.04,.042,c,0,8,o);M.ball(0,-.012,-.016,.031,.026,.032,ventre,0,7,o);M.lathe(0,-.004,-.04,[[.0125,0],[0,.032]],bec,0,5,{rx:-PI/2,...o});for(const f of [-1,1])M.ball(f*.0275,.01,-.026,.009,.0105,.008,0x15121a,0,5,o);if(huppe)for(let i=-1;i<2;i++)M.lathe(i*.011,.034,.006,[[.008,0],[0,huppe]],aile,0,4,{rx:.5+.2*abs(i),rz:-i*.35,...o})})},{s})},
 cage(M,R,H,{n=14,c=0xd9a441,socle=0x7a4a2c,droit=.58,porte=0}={}){const h=H*droit,e=min(.0085,R*.034)
  M.lathe(0,0,0,[[R*1.02,0],[R*1.1,.018],[R*1.06,.05],[R*.97,.056]],socle,3,16);M.disc(0,.052,0,R*.98,0xd9bd84,12,16)
  for(let i=0;i<n;i++){const a=tau*(i+.5)/n,s=sin(a),k=-cos(a);M.strand([[s*R,.05,k*R],[s*R,h,k*R],[s*R*.87,h+(H-h)*.5,k*R*.87],[s*R*.5,h+(H-h)*.87,k*R*.5],[s*.02,H,k*.02]],()=>e,c,0,3)}
  for(const y of [h*.52,h])M.lathe(0,y,0,[[R-.007,-.008],[R+.01,0],[R-.007,.008]],c,0,16);M.lathe(0,H,0,[[.05,-.022],[.045,.01],[.018,.028],[.028,.05],[0,.07]],c,0,8);M.lathe(0,H+.1,0,[[.028,-.007],[.04,0],[.028,.007]],c,0,9,{rx:PI/2})
  M.at(0,0,0,porte,()=>{const w=R*.36,a=h*.12,b=h*.5,z=-R-.004;for(const f of [-1,1])M.box(f*w,(a+b)/2,z,.018,b-a,.016,c);for(const y of [a,b])M.box(0,y,z,w*2+.018,.018,.016,c);M.ball(w*.74,(a+b)/2,z-.012,.013,.013,.01,0x8a5a24,0,5)})},
 nichoir(M,x,y,z,ry,s,c,t,h=.3){M.at(x,y,z,ry,()=>{M.box(0,h/2,0,.21,h,.19,c,11);for(const f of [-1,1]){M.box(f*.075,h+.052,0,.2,.024,.26,t,4,{rz:-f*.74});M.sheet([[.1,h,f*.093],[-.1,h,f*.093],[0,h+.09,f*.093]],c,11)}M.cyl(0,h*.66,-.098,.038,.038,.008,0x1c1410,0,10,{rx:PI/2});M.lathe(0,h*.66,-.099,[[.038,-.004],[.05,0],[.038,.004]],mixColor(c,0xffffff,.3),3,10,{rx:PI/2});M.cyl(0,h*.38,-.13,.008,.009,.075,0x7a4a2c,3,5,{rx:PI/2})},{s})},
 perchoir(M,h){M.lathe(0,0,0,[[.25,0],[.26,.03],[.2,.06],[.075,.1],[.055,.17],[.07,.21],[.042,.27],[.038,h*.5],[.06,h*.54],[.06,h*.57],[.04,h*.62],[.036,h-.12],[.062,h-.07],[.05,h-.02]],0x6f4a2e,3,10)
  M.strand([[-.36,h+.05,.03],[-.2,h+.01,.01],[0,h,0],[.2,h+.015,-.01],[.4,h+.07,.02]],u=>.036-.018*abs(u-.5),0x8a6a4a,grain.ecorce,7);M.strand([[.2,h+.015,-.01],[.27,h+.09,-.05],[.3,h+.17,-.05]],u=>.018-.008*u,0x8a6a4a,grain.ecorce,5);for(const [a,b,k] of [[.3,.17,0],[.27,.12,2.4]])M.sheet([[a,h+b,-.05],[a+.05*cos(k),h+b+.05,-.09],[a+.02,h+b+.12,-.06],[a-.05*cos(k),h+b+.05,-.03]],0x7dab49,6)
  M.lathe(-.33,h+.075,.03,[[.02,0],[.06,.02],[.065,.05],[.055,.05],[.045,.03],[0,.03]],brass,0,9)}
})
const devantures={
 menagerie:{bois:0x5a3a26,poteau:0x2f6f56,fond:{mur:0xa9cfa0,layer:11,sol:0xb98a58,sl:11,haut:0x5f7f62},toile:[0x2f8f6a,0xf6ead0],bord:'rond',lanes:9},
 registre:{bois:0x5a3626,poteau:0x8a2f2f,fond:{mur:0xe2bf84,layer:1,sol:0x9a6236,sl:11,haut:0x6a3a2c},toile:[0xb52a2a,0xffd97a],bord:'pointe',lanes:11}
}
const emblemes={
 menagerie:m=>{
  m.strand([[-.6,-.2,0],[-.3,-.17,-.01],[0,-.19,-.012],[.32,-.17,-.01],[.6,-.21,0]],()=>.022,0x6f4a2e,grain.ecorce,5);m.ball(0,-.02,0,.155,.19,.05,0xa9835a,0,14);m.ball(0,-.06,-.026,.11,.13,.04,0xf4e2c0,0,12);for(const f of [-1,1]){m.ball(f*.145,-.05,-.01,.045,.12,.04,0x6f5236,0,9,{rz:f*.2});m.ball(f*.065,.075,-.045,.066,.066,.02,0xfff6e0,0,12);m.ball(f*.062,.072,-.064,.036,.036,.012,0xffb52e,0,11);m.ball(f*.06,.072,-.075,.019,.021,.008,ink,0,8);m.sheet([[f*.03,.14,-.02],[f*.15,.25,-.01],[f*.14,.1,-.02]],0x6f5236,0);m.ball(f*.05,-.185,-.04,.03,.02,.02,0xf0a03c,0,6)}m.lathe(0,.045,-.06,[[.022,0],[0,.05]],0xf0a03c,0,6,{rx:-2.5})
  for(const [x,c] of [[-.42,0xf4c43a],[.42,0x4f9fd8]]){m.ball(x,-.1,-.01,.06,.055,.03,c,0,9);m.ball(x-Math.sign(x)*.045,-.045,-.015,.036,.034,.024,c,0,8);m.ball(x-Math.sign(x)*.056,-.04,-.036,.007,.008,.005,ink,0,5);m.sheet([[x+Math.sign(x)*.04,-.09,-.01],[x+Math.sign(x)*.14,-.05,-.01],[x+Math.sign(x)*.13,-.11,-.01]],mixColor(c,0,.3),0);m.sheet([[x-Math.sign(x)*.078,-.05,-.015],[x-Math.sign(x)*.11,-.056,-.015],[x-Math.sign(x)*.078,-.063,-.015]],0xe8782c,0)}},
 registre:m=>{
  for(const f of [-1,1]){m.at(f*.17,-.03,-.012,f*.22,()=>{m.box(0,0,0,.33,.34,.035,0xfff6df,0,{soft:.4});m.box(0,0,.02,.37,.38,.02,0x7d2b25);for(let i=0;i<5;i++)m.box(f>0&&i<2?.05:0,.1-i*.055,-.021,f>0&&i<2?.14:.24,.014,.006,0x8a7a6a);if(f>0)m.box(-.085,.08,-.022,.08,.08,.008,0xc0392b)})}m.box(0,-.03,-.03,.03,.36,.03,0xd9a441);m.at(.5,.02,-.03,0,()=>{m.sheet([[0,-.24,0],[.06,-.05,0],[.05,.18,0],[-.01,.27,0],[-.06,.1,0],[-.035,-.08,0]],0xffffff,0);m.box(0,-.03,-.01,.01,.5,.008,0xc9a86a,0,{rz:.03})},{rz:-.4});m.at(-.5,-.06,-.03,0,()=>{m.ball(0,0,0,.085,.085,.03,0xc0392b,0,12);m.ball(0,0,-.022,.05,.05,.014,0xd8584a,0,10);for(const f of [-1,1])m.sheet([[f*.02,-.05,.004],[f*.09,-.2,.004],[f*.05,-.17,.004],[f*.01,-.21,.004]],0xffc84a,9)})}
}
Object.assign(emblemes,{
 tailleur:m=>{for(const f of [-1,1]){m.box(f*.075,.06,f*.008,.05,.36,.022,0xdfe8f4,0,{rz:-f*.36,taper:.5});m.lathe(f*.135,-.19,0,[[.056,-.016],[.085,0],[.056,.016]],0xf0c04a,0,12,{rx:PI/2,sx:.8})}m.ball(0,-.035,-.02,.024,.024,.014,0xf0c04a,0,8)
  m.at(-.46,0,0,0,()=>{m.cyl(0,0,0,.13,.13,.04,0xd8402f,0,16,{rx:PI/2});m.lathe(0,0,-.022,[[.1,-.006],[.125,0],[.1,.006]],0xe8705a,0,16,{rx:PI/2});for(const [x,y] of [[-.035,.035],[.035,.035],[-.035,-.035],[.035,-.035]])m.cyl(x,y,-.022,.014,.014,.006,0x4a1a1a,0,6,{rx:PI/2})})
  m.at(.47,0,0,0,()=>{m.box(0,0,0,.022,.42,.016,0xe9f0f8,0,{rz:-.5,taper:.6});m.strand([[-.1,-.17,-.01],[-.02,-.2,-.012],[.08,-.13,-.012],[.05,-.03,-.014],[.13,.02,-.012],[.16,-.12,-.012]],()=>.009,0xffd97a,9,4)})},
 heaumier:m=>{m.lathe(0,-.2,0,[[.13,0],[.15,.1],[.155,.22],[.12,.34],[.05,.4],[0,.41]],0xd9e4f2,0,16,{sz:.42});m.box(0,.015,-.066,.27,.036,.012,ink);m.box(0,-.05,-.069,.034,.28,.012,0xf0c04a);m.box(0,.05,-.068,.28,.022,.012,0xf0c04a);for(const f of [-1,1])for(let i=0;i<3;i++)m.cyl(f*.075,-.07-.035*i,-.062+.0*i,.0085,.0085,.006,ink,0,6,{rx:PI/2})
  m.strand([[.0,.2,.0],[-.08,.27,-.01],[-.2,.24,-.012],[-.27,.12,-.01]],u=>.03+.035*sin(PI*u),0xd8402f,9,7);for(const [x,c,d] of [[-.5,0x1f4d9c,0xffd97a],[.5,0xb52a2a,0xf6ead0]]){m.sheet([[x+.11,.12,-.01],[x-.11,.12,-.01],[x-.11,-.02,-.01],[x,-.16,-.01],[x+.11,-.02,-.01]].reverse(),d,0);m.sheet([[x+.09,.1,-.018],[x-.09,.1,-.018],[x-.09,-.015,-.018],[x,-.13,-.018],[x+.09,-.015,-.018]].reverse(),c,0);m.ball(x,.015,-.02,.036,.036,.012,d,0,8)}},
 forge:m=>{m.box(0,.05,0,.44,.11,.06,0x8a94aa,0,{soft:.2});m.lathe(-.22,.055,0,[[.05,0],[.04,.08],[0,.2]],0x8a94aa,0,8,{rz:PI/2,sx:.7});m.box(0,-.04,0,.17,.1,.05,0x6b7389);m.box(0,-.13,0,.32,.09,.06,0x7a8398,0,{soft:.2});m.box(0,.11,-.002,.44,.014,.05,0xd6e0f0)
  m.at(.2,.2,-.02,0,()=>{m.cyl(0,-.02,0,.014,.016,.34,0xb98350,3,6);m.box(0,.15,0,.17,.085,.06,0xc3cede,0,{soft:.25})},{rz:-.7});m.at(-.48,0,0,0,()=>m.strand(Array.from({length:11},(_,i)=>{const a=-2.35+4.7*i/10;return [.11*sin(a),.12*cos(a)-.01,0]}),()=>.024,0xc3cede,0,5));m.lathe(.52,-.15,0,[[.055,0],[.075,.07],[.04,.18],[0,.29]],0xff9a3c,0,9,{sz:.4,glow:-.5});m.lathe(.52,-.14,-.018,[[.03,0],[.04,.05],[.018,.11],[0,.17]],0xffe08a,0,8,{sz:.4,glow:-.6})}
})
Object.assign(devantures,{
 tailleur:{bois:0x5a3626,poteau:0x6a2f7c,fond:{mur:0xf0d6c4,layer:1,sol:0xb98350,sl:11,haut:0x6a4a5a},toile:[0x7a2a8c,0xf6ead0],bord:'droit',lanes:11},
 heaumier:{bois:0x5a3626,poteau:0x2a5f96,fond:{mur:0xb4c6d8,layer:1,sol:0x9a7a5a,sl:11,haut:0x4a5a70},toile:[0x2a6fb0,0xf6ead0],bord:'rond',lanes:11},
 forge:{bois:0x4a3228,poteau:0x4a4650,fond:{mur:0xa06a52,layer:7,sol:0x8a7a6a,sl:10,haut:0x3a2c28},toile:[0x3b3f55,0xff9a3c],bord:'pointe',lanes:11}
})
const comptoir=(M,P,L,{haut=0xd49a5c,corps=0xa9713f,cadre=0x5a3626,panneau=0xc08a50,n=4,socle=true,face=null}={})=>P('bâti comptoir',0,0,etal.z,0,()=>{
 const T=etal.top,D=etal.d;for(let i=0;i<4;i++)M.box(0,T-.035,(i-1.5)*D/4,L+(i%2)*.02,.07,D/4-.004,mixColor(haut,0x7a5230,[.05,.2,0,.14][i]),3);M.box(0,(T-.07)/2+.02,.02,L-.16,T-.11,D-.2,corps,11,{fade:.6})
 if(socle)M.box(0,.07,-D/2+.09,L-.1,.14,.09,cadre,3);M.box(0,T-.115,-D/2+.075,L-.08,.09,.07,cadre,3);const w=(L-.16)/n;for(let i=0;i<=n;i++)M.box(-L/2+.08+i*w,T/2-.02,-D/2+.08,.1,T-.09,.08,cadre,3)
 for(let i=0;i<n;i++){const x=-L/2+.08+(i+.5)*w;M.box(x,.47,-D/2+.1,w-.16,.52,.035,panneau,11,{soft:.4});face?.(x,.47,-D/2+.08,w-.16,i)}})
Object.assign(rayons,{
 menagerie(M,r,W,P){const T=etal.top,S=etal.sol,Z=etal.z,B=etal.p,L=2*W-1.24,osier=[0xb98a4c,0xa87a40,0xcaa05e]
  P('bâti comptoir',0,0,Z,0,()=>{for(let i=0;i<4;i++)M.box(0,T-.035,(i-1.5)*.2,L+(i%2)*.03,.07,.194,mixColor(0xd0a068,0x7a5230,[.1,.25,.04,.18][i]),3);M.box(0,.43,.06,L-.26,.8,.46,0x4a3524,11)
   const n=8,w=(L-.2)/n;for(let i=0;i<=n;i++)M.cyl(-L/2+.1+i*w,.425,-.27,.038,.044,.85,0x7a5a3e,grain.ecorce,7);for(let j=0;j<11;j++){const p=[];for(let k=0;k<=n*2;k++)p.push([-L/2+.04+k*(L-.08)/(n*2),.06+.069*j,-.27+(k%2?0:((k/2+j)%2?.052:-.052))]);M.strand(p,()=>.035,osier[(j*2+(j>5?1:0))%3],9,5)}
   for(const s of [-1,1])for(let j=0;j<11;j++)M.box(s*(L/2-.1),.06+.069*j,.02,.05,.06,.56,osier[(j+(s>0?1:0))%3],9)})
  P('volière',-1.24,T,Z,0,()=>{craft.cage(M,.34,.98,{n:18,socle:0x2f6f56});for(const [y,z] of [[.27,.06],[.5,-.08]])M.cyl(0,y,z,.012,.012,.62,0x8a5a34,3,5,{rz:PI/2});craft.oiseau(M,-.15,.282,.06,.45,1.1,0xf4c43a,{ventre:0xffe89a,tete:.4});craft.oiseau(M,.14,.282,.06,-.5,1.1,0x3f8fd8,{ventre:0xf6e6b0,tete:-.5});craft.oiseau(M,.05,.512,-.08,.2,1.05,0xe0604a,{ventre:0xf8d8c0,tete:.6});craft.oiseau(M,-.04,.056,.12,2.4,1,0xf6efe0,{ventre:0xffffff,aile:0xb9c4cc});for(const f of [-1,1])M.box(f*.07-.14,.72,-.02,.005,.2,.005,0xc9a86a);M.cyl(-.14,.62,-.02,.01,.01,.17,0x8a5a34,3,5,{rz:PI/2});M.lathe(.2,.056,-.16,[[.03,0],[.05,.02],[.052,.04],[.044,.04],[.03,.02],[0,.02]],0x3f7f8f,0,9)})
  P('clochette',-.62,T,Z-.2,0,()=>{M.lathe(0,0,0,[[.055,0],[.05,.012],[.036,.03],[.028,.06],[.012,.075],[.014,.085],[0,.095]],brass,0,10)})
  P('coussin du chat',1.26,T,Z,.1,()=>{M.lathe(0,0,0,[[.2,0],[.27,.025],[.27,.05],[.2,.075],[0,.07]],0xc9553f,9,14,{sx:1.28});for(const f of [-1,1])for(const q of [-1,1])M.ball(f*.27,.035,q*.14,.026,.024,.026,0xf0c04a,9,5)})
  for(const [n,y] of [['basse',1.3],['haute',1.84]])P('bâti tablette '+n+' gauche',1.42,y,B-.185,0,()=>craft.tablette(M,0,0,0,1.06,.36,0xc09460))
  ;[[1.02,0xe8c060],[1.24,0x3a342e],[1.46,0xf0962c]].forEach(([x,c],i)=>P('bocal '+i,x,1.3,B-.2,0,()=>craft.bocal(M,0,0,0,1.25,c)));P('nid',1.76,1.3,B-.2,0,()=>{craft.corbeille(M,0,0,0,.14,.1,0xa8854a);for(let i=0;i<3;i++)M.ball(.04*sin(i*2.1),.055,.04*cos(i*2.1),.032,.042,.032,[0xbfe0e6,0xf6ead0,0xcfe6d8][i],0,8)})
  ;[[1.06,0xf6ead0,0xc9482f],[1.42,0x3f7fb0,0xf0b43c],[1.77,0xf0b43c,0x2f6f56]].forEach(([x,c,t],i)=>P('nichoir '+i,x,1.84,B-.19,(i-1)*.14,()=>craft.nichoir(M,0,0,0,0,1.12,c,t,.27+.04*(i%2))))
  P('bâti tablette droite',-1.44,1.84,B-.185,0,()=>craft.tablette(M,0,0,0,1.02,.36,0xc09460));P('sac de graines',-1.12,1.84,B-.2,0,()=>craft.spice(M,0,0,0,.13,0xe8c060,{h:.9}));P('nichoir double',-1.62,1.84,B-.19,.1,()=>{craft.nichoir(M,-.13,0,0,0,1.0,0xd8587a,0xf6ead0,.27);craft.nichoir(M,.13,0,0,0,1.0,0x7dab49,0x7a4a2c,.33)})
  P('arbre des perroquets',-.48,S,.98,0,()=>{const c=0x9a7a58,E=grain.ecorce,b=(p,a,z)=>M.strand(p,u=>mix(a,z,u),c,E,7);b([[0,0,0],[.02,.7,.01],[-.03,1.3,0],[.02,1.9,.02],[-.02,2.36,0]],.085,.045);M.lathe(0,0,0,[[.17,0],[.12,.05],[.085,.16]],c,E,9);b([[-.02,1.28,0],[-.16,1.46,-.05],[-.3,1.52,-.08]],.042,.024);b([[.01,1.62,0],[.18,1.8,-.06],[.36,1.86,-.1]],.04,.022);b([[-.01,1.98,0],[-.16,2.12,-.05],[-.3,2.14,-.08]],.035,.02)
   for(const [x,y,z,h,c1,o] of [[-.26,1.545,-.08,.35,0x2f8fd0,{ventre:0xf6d24a,aile:0x1f5fa8,q:.26,tete:-.5}],[.3,1.875,-.09,-.3,0xd8402f,{ventre:0xf0684a,aile:0x2f8f4a,q:.28,tete:.5}],[-.25,2.16,-.075,.2,0x3fae5a,{ventre:0xb8e06a,aile:0x1f7a4a,q:.24,huppe:.05,tete:.3}]])craft.oiseau(M,x,y,z,h,1.45,c1,{bec:0x3a342e,...o})
   for(let i=0;i<20;i++){const k=i%4,[X,Y,Q]=[[-.34,1.56,-.1],[.42,1.9,-.12],[-.34,2.18,-.1],[0,2.42,0]][k],a=i*2.4,l=.09+.03*(i%3);M.sheet([[X,Y,Q,0],[X+sin(a+.5)*l*.6,Y+.03+.02*(i%3),Q+cos(a+.5)*l*.6,.008],[X+sin(a)*l*1.3,Y+.02*(i%5)-.02,Q+cos(a)*l*1.3,.012],[X+sin(a-.5)*l*.6,Y+.03+.02*(i%3),Q+cos(a-.5)*l*.6,.008]],[0x5f8f3f,0x7dab49,0x8fbf56][i%3],6)}})
  P('cage pendue',1.5,2.0,-.12,0,()=>{craft.cage(M,.16,.38,{n:11});M.cyl(0,.69,0,.006,.006,.42,iron,0,4);M.cyl(0,.17,0,.008,.008,.3,0x8a5a34,3,4,{rz:PI/2});craft.oiseau(M,.02,.178,0,.3,.92,0x7fc4e8,{ventre:0xffffff,aile:0x3f7fb0,tete:.5,vie:.012})})
  P('perchoir du hibou',1.9,0,-1.92,-.36,()=>craft.perchoir(M,1.12));P('tonneau du dragonnet',0,0,0,0,()=>craft.barrel(M,-1.74,-1.9,.95,0));P('coussin du dragonnet',-1.74,.795,-1.9,0,()=>{M.lathe(0,0,0,[[.18,0],[.235,.03],[.23,.055],[.17,.075],[0,.07]],0x8a2f3a,9,13);M.lathe(0,.03,0,[[.236,-.012],[.247,0],[.236,.012]],0xf0b43c,9,13)})
  P('écuelle',-1.24,0,-2.36,0,()=>{M.lathe(0,0,0,[[.09,0],[.13,.02],[.115,.07],[.1,.07],[.09,.035],[0,.035]],0x3f7f8f,0,12);M.disc(0,.05,0,.094,0x9fd0e0,0,12)})},
 registre(M,r,W,P){const T=etal.top,S=etal.sol,Z=etal.z,B=etal.p,L=2*W-1.24,cuirs=[0x8a2f2f,0x2f5f8a,0x3f6f4a,0x6a4a2c,0xb98a3c,0x5a3a6a],papier=0xfff3d6
  comptoir(M,P,L,{corps:0x7a4630,cadre:0x4a2c22,panneau:0x9a2f2f,haut:0xc08a54,face:(x,y,z,w)=>{for(const [a,b,c,d] of [[0,.22,w-.06,.02],[0,-.22,w-.06,.02],[w/2-.03,0,.02,.44],[-w/2+.03,0,.02,.44]])M.box(x+a,y+b,z,c,d,.02,0xe0b04a);M.at(x,y,z-.005,0,()=>craft.sun(M,.42,0xe0b04a))}})
  P('grand livre',1.05,T,Z+.02,0,()=>{for(const f of [-1,1])M.box(f*.3,.16,.1,.05,.32,.05,0x5a3626,3,{rx:-.2});M.box(0,.02,0,.76,.04,.44,0x5a3626,3);M.at(0,.29,-.03,0,()=>{M.box(0,-.02,.035,1.02,.6,.04,0x6a4030,3);M.box(0,-.3,-.03,1.02,.045,.11,0x5a3626,3);M.box(0,0,0,.96,.55,.024,0x7d2b25,0)
    for(const f of [-1,1])M.at(f*.232,.004,-.03,f*.1,()=>{M.box(0,0,0,.45,.5,.045,papier,0,{soft:.35});M.box(0,.2,-.0245,.34,.012,.004,0xb0302c);for(let i=0;i<7;i++)M.box(f<0&&i<3?.06:0,.15-i*.055,-.0245,f<0&&i<3?.24:.35-.05*(i%3),.012,.004,0x7a6a5c);if(f<0){M.box(-.115,.1,-.025,.1,.11,.004,0x2a5fa0);M.box(-.115,.1,-.028,.05,.08,.004,0xf0b43c)}else{M.at(0,-.17,-.026,0,()=>{M.sheet([[-.06,.06,0],[.06,.06,0],[.06,-.01,0],[0,-.07,0],[-.06,-.01,0]].reverse(),0xb0302c,0);M.box(0,0,-.003,.02,.12,.004,0xffd97a)})}})
    M.sheet([[.02,.26,-.055],[-.02,.26,-.055],[-.025,-.36,-.075,.006],[.0,-.33,-.075,.006],[.025,-.36,-.075,.006]],0xb0302c,9)},{rx:.62})})
  P('écritoire',-.3,0,-.43,0,()=>{for(const f of [-1,1])for(const z of [-.1,.1])M.box(f*.27,.535,z,.045,.64,.045,0x5a3626,3);M.box(0,.875,0,.64,.05,.32,0x9a6236,3,{rx:-.12});M.box(.02,.908,.0,.42,.008,.27,papier,0,{rx:-.12});for(let i=0;i<5;i++)M.box(.02,.918+.006*(i-2)*-1*.8,-.08+i*.036,.32-.05*(i%2),.003,.008,0x6a5a5a,0,{rx:-.12})})
  P('encrier',-.68,T,Z+.24,0,()=>{M.lathe(0,0,0,[[.07,0],[.08,.03],[.06,.08],[.035,.095],[.04,.115],[.03,.115],[.025,.09]],0x2f3f6a,0,10);M.at(.0,.09,0,.4,()=>{M.box(0,.13,0,.006,.3,.006,0xc9a86a);M.sheet([[0,.04,0],[.045,.14,0],[.035,.27,0],[0,.33,0],[-.03,.22,0],[-.03,.1,0]],0xf6ead0,0)},{rz:.35})})
  P('rouleaux du comptoir',-1.2,T,Z-.02,.1,()=>{for(const [x,y,c] of [[-.14,.062,0],[0,.062,1],[.14,.062,0],[-.07,.17,1],[.07,.17,0]]){M.cyl(x,y,0,.06,.06,.5+.03*c,c?0xf2dfb2:papier,0,11,{rx:PI/2});M.lathe(x,y,0,[[.0605,-.022],[.066,0],[.0605,.022]],0xb0302c,9,11,{rx:PI/2})}})
  P('sceau',-1.72,T,Z-.12,.3,()=>{M.box(0,.012,0,.34,.024,.24,0x6a4030,3);M.cyl(-.07,.036,.02,.055,.06,.024,0xb0302c,0,12);M.lathe(.07,.024,0,[[.045,0],[.045,.02],[.018,.05],[.022,.11],[.034,.13],[0,.155]],brass,0,10);for(let i=0;i<2;i++)M.cyl(-.09+.035*i,.036,-.075,.012,.012,.15,0xc9402f,0,6,{rz:PI/2,ry:.2*i})})
  P('sablier',.36,T,Z-.2,0,()=>{for(const y of [.012,.238])M.cyl(0,y,0,.075,.075,.024,0x7a4a2c,3,11);for(let i=0;i<3;i++)M.cyl(.06*sin(i*2.1),.125,.06*cos(i*2.1),.007,.007,.21,brass,0,4);M.lathe(0,.024,0,[[.045,0],[.05,.04],[.012,.1],[.05,.16],[.045,.2]],0xdceaf0,0,10);M.lathe(0,.028,0,[[.04,0],[.03,.03],[0,.055]],0xe8b45a,12,9)})
  const casier=(nom,x,fn)=>P('bâti casier '+nom,x,0,B-.2,0,()=>{const w=1.36,b=0x7a4a2e;for(const f of [-1,1])M.box(f*w/2,1.42,0,.06,1.84,.38,b,3);for(const y of [.96,1.38,1.8,2.33])M.box(0,y-.025,0,w-.05,.05,.38,b,3);M.box(0,2.37,-.02,w+.14,.05,.44,0x5a3626,3);fn()})
  casier('livres',1.42,()=>{});casier('rouleaux',-1.5,()=>{for(let j=0;j<2;j++)for(let i=1;i<4;i++)M.box(-.68+i*.34,1.15+j*.42+.01,.02,.03,.37,.32,0x8a5a38,3)})
  const g=dice(261);[.96,1.38,1.8].forEach((y,j)=>{let x=.78,i=0;while(x<2.0){const w=g(.055,.1),h=g(.24,.33),d=g(.2,.25);if(x+w>2.04)break;if((i+j)%7===5&&x<1.74){P('pile de livres',x+.13,y,B-.21,0,()=>{for(let k=0;k<3;k++){M.box(0,.03+k*.056,0,.24-.02*k,.052,.2,cuirs[(k*2+j)%6],3,{ry:.08*(k-1)});M.box(.004,.03+k*.056,-.004,.236-.02*k,.036,.2,papier,0,{ry:.08*(k-1)})}});x+=.28}else{const c=cuirs[(i*5+j*2)%6];P('livre',x+w/2,y,B-.21,0,()=>{M.box(0,h/2,0,w-.004,h,d,c,3);for(const q of [.22,.78])M.box(0,h*q,-d/2-.002,w,.014,.006,0xe0b04a)});x+=w}i++}})
  for(let j=0;j<2;j++)for(let i=0;i<4;i++)P('rouleaux du casier',-1.5-.51+i*.34,.96+j*.42,B-.22,0,()=>{for(const [x,y] of [[-.07,.056],[.056,.056],[-.006,.16]].slice(0,(i+j)%3===2?2:3)){M.cyl(x,y,0,.055,.055,.3,(i+j)%2?papier:0xf0dcae,0,10,{rx:PI/2});M.cyl(x,y,-.152,.03,.03,.006,0xd9bd8a,0,8,{rx:PI/2})}})
  for(let i=0;i<5;i++)P('rouleau couché',-1.5-.5+i*.25,1.8,B-.2,0,()=>{M.cyl(0,.065,0,.06,.06,.32,i%2?0xf0dcae:papier,0,10,{rx:PI/2});M.lathe(0,.065,-.08,[[.061,-.014],[.067,0],[.061,.014]],i%3?0xb0302c:0x2f5f8a,9,10,{rx:PI/2})})
  P('écu de la ville',.26,2.1,B-.034,0,()=>{craft.plaque(M,[[.34,.32],[0,.36],[-.34,.32],[-.34,-.02],[-.22,-.26],[0,-.4],[.22,-.26],[.34,-.02]],0x1f4d9c,0xe0b04a,0,.05);M.at(0,.0,-.035,0,()=>craft.sun(M,.4,0xffd97a))})
  P('trompes',.26,1.42,B-.115,0,()=>{for(const f of [-1,1])M.at(0,0,f*.03,0,()=>{M.lathe(0,-.4,0,[[.012,0],[.014,.5],[.022,.64],[.075,.8],[.08,.805],[.07,.8]],brass,0,10);M.lathe(0,-.42,0,[[.02,0],[.024,.012],[.014,.03]],0xffdc77,0,8);M.sheet([[.015,-.22,-.0],[.2,-.22,0,.004],[.17,-.12,0,.004],[.2,-.02,0,.004],[.015,-.02,0]],0xb0302c,9)},{rz:f*.78});M.box(0,0,.075,.05,.05,.08,iron)})
  for(let i=0;i<5;i++)P('fanion',-1.72+i*.86,2.8,-.36,0,()=>{const c=[0x1f4d9c,0xb52a2a,0x2f8f6a,0xf0b43c,0x7a2a8c][i],d=[0xffd97a,0xf6ead0,0xf6ead0,0x7a2a2a,0xf0b43c][i];M.cyl(0,.02,0,.018,.018,.5,0x7a4a2c,3,6,{rz:PI/2});for(const f of [-1,1])M.box(f*.17,.05,.04,.014,.09,.09,iron);M.sheet([[.2,0,0],[.2,-.36,0,.01],[0,-.5,0,.014],[-.2,-.36,0,.01],[-.2,0,0]].reverse(),c,9);const z=-.012;[()=>M.sheet([[.2,-.12,z,.004],[-.2,-.24,z,.006],[-.2,-.34,z,.008],[.2,-.22,z,.006]].reverse(),d,9),()=>{M.box(0,-.2,z,.055,.3,.004,d,9,{sway:.006});M.box(0,-.16,z,.28,.055,.004,d,9,{sway:.006})},()=>M.sheet([[.2,-.34,z,.008],[0,-.18,z,.005],[-.2,-.34,z,.008],[-.2,-.25,z,.007],[0,-.09,z,.004],[.2,-.25,z,.007]].reverse(),d,9),()=>M.ball(0,-.2,z,.095,.095,.008,d,9,12,{sway:.006}),()=>{for(const [x,y] of [[-.09,-.12],[.09,-.12],[0,-.27]])M.ball(x,y,z,.042,.05,.008,d,9,8,{sway:.006})}][i]()})
  P('tonneau des bannières',2.24,0,-1.9,0,()=>{craft.barrelOuvert(M,.95);for(const [x,z,rx,rz,c,h] of [[-.1,.06,-.06,.1,0xb52a2a,1.5],[.08,.1,-.1,-.08,0x1f4d9c,1.62],[.02,-.1,.09,-.02,0xf0b43c,1.42],[.13,-.04,.03,-.12,0xf6ead0,1.34]])M.at(x,.3,z,0,()=>{M.cyl(0,h/2,0,.016,.018,h,0x9a6a3c,3,6);M.lathe(0,h,0,[[.028,-.02],[.03,.02],[0,.09]],brass,0,7);M.lathe(0,h*.42,0,[[.02,0],[.05,.05],[.055,h*.4],[.02,h*.46]],c,9,8);M.lathe(0,h*.66,0,[[.056,-.012],[.062,0],[.056,.012]],0xe0b04a,9,8)},{rx,rz})})
  P('coffre des archives',-2.02,0,-1.86,.12,()=>{M.box(0,.2,0,.72,.4,.42,0x8a5632,11,{fade:.7});for(const f of [-1,0,1])M.box(f*.29,.2,0,.06,.42,.44,iron);M.at(0,.4,.21,0,()=>{for(let i=0;i<5;i++){const a=PI*(i+.5)/5;M.box(0,.0+.2*sin(a)*.62,-.21+.21*cos(a),.74,.03,.15,0x9a6238,3,{rx:-(a-PI/2)})}},{rx:.95});M.box(0,.33,-.215,.1,.12,.02,brass);for(let i=0;i<4;i++)M.cyl(-.2+i*.13,.41+.02*(i%2),-.02,.05,.05,.32,i%2?papier:0xf0dcae,0,9,{rx:PI/2-.1,ry:.1*(i-1)});M.lathe(.24,.38,.02,[[.04,0],[.06,.03],[.05,.07]],0xb0302c,9,8)})}
})
Object.assign(craft,{
 capeAuDos(M,H,R0,R1,c,galon,ouvre=1.75){const bord=(u,v,e=0)=>{const a=(u-.5)*2*ouvre,R=R0+(R1-R0)*v**.8+e+.026*v*sin(a*7);return [R*sin(a),-H*v,-R*cos(a)*.86]};craft.cloth(M,(u,v)=>bord(u,v),{lanes:1,across:26,down:6,colors:[c],sway:(u,v)=>.012*v});craft.cloth(M,(u,v)=>bord(u,.925+.07*v,.006),{lanes:1,across:26,down:1,colors:[galon],sway:()=>.012});for(const q of [0,1])craft.cloth(M,(u,v)=>bord(q?1-.035*u:.035*u,v,.006),{lanes:1,across:1,down:6,colors:[galon],sway:(u,v)=>.012*v})
  M.lathe(0,.01,0,[[R0+.012,-.05],[R0+.018,-.01],[R0-.03,.03]],galon,9,14,{sz:.86})},
 mannequin(M){for(let i=0;i<3;i++){const a=i*tau/3+.5;M.strand([[0,.16,0],[.12*sin(a),.13,.12*cos(a)],[.24*sin(a),.02,.24*cos(a)]],u=>.026-.008*u,0x6a4027,3,6);M.ball(.245*sin(a),.022,.245*cos(a),.03,.022,.03,0x4a2c1c,3,7)}M.lathe(0,.12,0,[[.03,0],[.034,.06],[.02,.1],[.02,.5]],0x6a4027,3,8)
  M.lathe(0,.6,0,[[.0,0],[.13,.0],[.185,.08],[.175,.22],[.155,.32],[.2,.5],[.205,.62],[.15,.74],[.06,.79],[.055,.83]],0xe6d2a6,9,14,{sz:.8});M.lathe(0,1.43,0,[[.058,0],[.066,.012],[.05,.03],[.03,.05],[.034,.075],[0,.1]],0x6a4027,3,9)},
 bobine(M,x,y,z,c,s=1){M.lathe(x,y,z,[[.03*s,0],[.034*s,.008*s],[.03*s,.016*s]],0xc99c68,3,9);M.lathe(x,y,z,[[.024*s,.015*s],[.03*s,.045*s],[.024*s,.078*s]],c,9,9);M.lathe(x,y,z,[[.03*s,.076*s],[.034*s,.084*s],[.03*s,.093*s],[0,.093*s]],0xc99c68,3,9)},
 rouleau(M,x,y,z,r,L,c){M.cyl(x,y,z,r,r,L,c,9,12,{rx:PI/2,flat:true});const f=z-L/2;M.lathe(x,y,f,[[r*.62,-.006],[r*.98,0]],mixColor(c,0xffffff,.22),9,12,{rx:PI/2});M.lathe(x,y,f-.006,[[r*.26,-.004],[r*.62,0]],mixColor(c,0,.18),9,12,{rx:PI/2});M.cyl(x,y,f-.012,r*.26,r*.26,.03,0xb98a58,3,8,{rx:PI/2})},
 casier(M,w,ys,y1,d=.38,c=0x7a4a2e){const y0=ys[0]-.05;for(const f of [-1,1])M.box(f*w/2,(y0+y1)/2,0,.06,y1-y0,d,c,3);for(const y of ys)M.box(0,y-.025,0,w-.05,.05,d,c,3);M.box(0,y1+.025,-.02,w+.14,.05,d+.06,mixColor(c,0,.3),3)}
})
const expo={
 pied(M,c=0x6a4027){M.lathe(0,0,0,[[.12,0],[.125,.018],[.09,.035],[.032,.055],[.026,.1],[.05,.13],[.09,.15],[.085,.19],[0,.21]],c,3,11)},
 grand(M,c,d){M.lathe(0,.09,0,[[.135,0],[.158,.1],[.163,.2],[.15,.31],[.135,.335],[0,.352]],c,0,18,{sz:1.06});M.lathe(0,.4,0,[[.152,-.012],[.16,0],[.146,.014]],d,0,18,{sz:1.06});M.box(0,.305,-.172,.24,.026,.012,ink);M.box(0,.25,-.176,.034,.3,.016,d);M.box(0,.338,-.17,.27,.03,.018,d);for(const f of [-1,1]){M.box(f*.118,.305,-.128,.06,.026,.02,ink,0,{ry:f*.78});for(let i=0;i<3;i++)for(let j=0;j<2;j++)M.cyl(f*(.06+.035*j),.215-.035*i,-.163+.013*j,.0075,.0075,.01,ink,0,5,{rx:PI/2})}},
 bec(M,c,d){M.lathe(0,.09,0,[[.14,0],[.158,.09],[.16,.17],[.14,.26],[.085,.335],[.02,.375],[0,.385]],c,0,16);M.at(0,.235,-.09,0,()=>{M.lathe(0,0,0,[[.118,0],[.1,.07],[.055,.15],[.012,.21],[0,.215]],mixColor(c,0xffffff,.2),0,12,{rx:-PI/2-.12});M.lathe(0,0,0,[[.119,.0],[.127,.012],[.117,.024]],d,0,14,{rx:-PI/2-.12})});for(const f of [-1,1]){M.box(f*.05,.278,-.166,.07,.016,.05,ink,0,{ry:f*.45});M.ball(f*.16,.25,-.03,.022,.022,.022,d,0,7);for(let i=0;i<3;i++)M.ball(f*(.062-.012*i),.2-.018*i,-.2-.022*i,.007,.007,.007,ink,0,4)}M.lathe(0,.1,0,[[.143,-.012],[.152,0],[.145,.014]],d,0,16)},
 barbute(M,c,d){M.lathe(0,.08,0,[[.138,0],[.15,.05],[.158,.15],[.15,.24],[.11,.32],[.045,.362],[0,.37]],c,0,18,{sz:1.04});M.box(0,.27,-.155,.2,.04,.03,ink);M.box(0,.18,-.163,.045,.2,.012,ink);for(const f of [-1,1]){M.box(f*.034,.165,-.165,.014,.17,.012,d);M.box(f*.072,.298,-.152,.09,.013,.02,d,0,{ry:f*.35});M.box(f*.076,.243,-.156,.085,.013,.02,d,0,{ry:f*.35})}M.strand([[0,.44,-.09],[0,.462,-.02],[0,.455,.06],[0,.4,.13]],()=>.012,d,0,5)},
 cornes(M,c,d){M.lathe(0,.16,0,[[.155,0],[.158,.06],[.145,.13],[.1,.2],[.03,.245],[0,.25]],c,0,16);M.lathe(0,.175,0,[[.158,-.022],[.17,0],[.16,.024]],d,0,16);M.box(0,.13,-.168,.03,.13,.018,d);for(const f of [-1,1]){M.lathe(f*.068,.15,-.163,[[.04,-.007],[.056,0],[.04,.007]],d,0,10,{rx:PI/2,ry:f*.35});M.lathe(f*.15,.27,0,[[.05,0],[.052,.03],[.042,.045]],d,0,9,{rz:-f*1.25});M.strand([[f*.17,.275,0],[f*.27,.3,0],[f*.33,.385,-.01],[f*.33,.49,-.03]],u=>.04*(1-u)**.8+.004,0xf3e3c2,0,8);M.box(f*.14,.1,-.03,.02,.14,.12,mixColor(c,0,.2),0,{rz:f*.08})}},
 gladiateur(M,c,d){M.lathe(0,.12,0,[[.15,0],[.158,.08],[.15,.16],[.1,.24],[.03,.28],[0,.285]],c,0,16);M.lathe(0,.12,0,[[.155,-.01],[.245,.0],[.25,.012],[.155,.022]],d,0,18,{rx:.1});for(let i=0;i<9;i++){const u=i/8,a=-.75+2.1*u;M.box(0,.27+.15*cos(a),-.02+.17*sin(a),.028,.13,.055,i%2?0xc9302a:0xd8453a,9,{rx:a})}for(let i=0;i<5;i++)M.box((i-2)*.045,.1,-.158+.006*abs(i-2),.01,.13,.012,d);for(let i=0;i<2;i++)M.box(0,.065+.055*i,-.162,.2,.01,.012,d)},
 plume(M,x,y,z,c,h=.3,ry=0){M.at(x,y,z,ry,()=>M.strand([[0,0,0],[0,h*.55,.02],[0,h*.92,.1],[0,h*.86,.2],[0,h*.6,.25]],u=>.016+.05*sin(PI*min(1,u*1.05))**.8,c,9,7,{flat:.5,shade:.25,sway:.012}))}
}
const formesEcu={ecu:[[.27,.34],[0,.37],[-.27,.34],[-.28,.02],[-.2,-.22],[0,-.4],[.2,-.22],[.28,.02]],amande:Array.from({length:14},(_,i)=>{const a=i*tau/14+PI/14,y=cos(a);return [.25*sin(a)*(y<0?1-.62*y*y:1),y>0?.32*y:.44*y]}).reverse(),targe:[[.27,.33],[.12,.28],[0,.31],[-.24,.33],[-.28,.05],[-.24,-.24],[0,-.33],[.24,-.24],[.28,.05]],ronde:Array.from({length:18},(_,i)=>[.31*cos(i*tau/18),.31*sin(i*tau/18)])}
const ecuMural=(M,f,c,bord,dessin)=>{craft.plaque(M,formesEcu[f],c,bord,0,.05);M.at(0,0,-.034,0,()=>dessin(M));M.box(0,.2,.04,.05,.05,.05,iron)}
Object.assign(rayons,{
 tailleur(M,r,W,P){const T=etal.top,S=etal.sol,Z=etal.z,B=etal.p,L=2*W-1.24,dyes=[0x7a2a8c,0xc9302a,0x1f4d9c,0xf0b43c,0x1f7a48,0xe2572f,0x9fdcf0,0xf6ead0,0x141a3c,0xd8587a]
  comptoir(M,P,L,{corps:0xe9d6bc,cadre:0x6a2f7c,panneau:0xf6e8d2,haut:0xcf9a62,face:(x,y,z,w)=>{for(const f of [-1,1]){M.box(x,y+f*.2,z,w-.1,.018,.02,0xe0b04a);M.box(x+f*(w/2-.05),y,z,.018,.42,.02,0xe0b04a)}M.lathe(x,y,z-.004,[[.05,-.008],[.072,0],[.05,.008]],0xe0b04a,0,12,{rx:PI/2});for(const [a,b] of [[-.02,.02],[.02,.02],[-.02,-.02],[.02,-.02]])M.cyl(x+a,y+b,z-.012,.007,.007,.01,0x6a2f7c,0,5,{rx:PI/2})}})
  P('mannequin à la cape',2.08,0,-1.96,-.32,()=>{craft.mannequin(M);M.at(0,1.38,0,0,()=>craft.capeAuDos(M,1.12,.19,.37,0x7a2a8c,0xf0b43c));M.at(0,.86,-.315,0,()=>craft.sun(M,.42,0xffd97a),{rx:-.12})})
  P('étoffe à couper',1.3,T,Z,0,()=>{const w=.5,q=(u,v)=>v<.62?[mix(-w,w,u),.007,mix(.36,-.42,v/.62)]:[mix(-w,w,u),.007-.46*(v-.62)/.38,-.425-.022*sin(u*17)*(v-.62)/.38];craft.cloth(M,q,{lanes:1,across:12,down:8,colors:[0x2a8f9c],sway:(u,v)=>v>.7?.02*(v-.7):0});for(const [a,b] of [[.94,.97],[.88,.9]])craft.cloth(M,(u,v)=>{const p=q(u,mix(a,b,v));return [p[0],p[1],p[2]-.004]},{lanes:1,across:12,down:1,colors:[0xf0c04a],sway:()=>.007})
   for(const [x,z,L0,a] of [[-.2,.02,.5,.0],[.08,.2,.5,PI/2],[.32,.0,.42,.12],[.06,-.24,.46,PI/2-.1]])M.box(x,.0115,z,.012,.003,L0,0xf6f0e4,0,{ry:a});M.at(.3,.018,-.05,.7,()=>{for(const f of [-1,1]){M.box(f*.02,.004*f,-.12,.026,.007,.27,0xcfdae8,0,{ry:f*.13});M.lathe(f*.052,.0,.09,[[.026,-.007],[.044,0],[.026,.007]],0x3b3f55,0,10,{sz:1.3})}M.ball(0,.008,0,.012,.009,.012,brass,0,6)})})
  P('pelote à épingles',.72,T,Z-.24,0,()=>{M.ball(0,.032,0,.06,.04,.06,0xd8402f,9,10);for(let i=0;i<7;i++){const a=i*2.4,q=.012*sqrt(i)*1.2;M.cyl(q*sin(a),.075,q*cos(a),.0025,.0025,.04,0xdfe8f4,0,3);M.ball(q*sin(a),.097,q*cos(a),.0075,.0075,.0075,[0xf0c04a,0x9fdcf0,0xffffff][i%3],0,5)}})
  P('bobines',-.78,T,Z+.02,0,()=>{for(const [y,z,h] of [[.02,-.11,.04],[.065,.02,.13],[.11,.15,.22]])M.box(0,h/2,z,.72,h,.125,0x9a6236,3);for(let j=0;j<3;j++)for(let i=0;i<7;i++){const x=(i-3)*.096,y=[.04,.13,.22][j],z=[-.11,.02,.15][j];craft.bobine(M,x,y,z,dyes[(i+j*3)%10],1.12)}})
  P('étoffes pliées',-1.62,T,Z+.04,.08,()=>{for(let j=0;j<5;j++){const c=dyes[(j*3+2)%10],h=.052;M.box(0,h*(j+.5),0,.5-.015*(j%2),h-.006,.36,c,9,{soft:.5,ry:.05*((j*7)%3-1)});M.box(0,h*(j+.5),-.181,.49,h*.3,.008,mixColor(c,0,.25),9,{ry:.05*((j*7)%3-1)})}})
  P('mètre de ruban',-1.24,T,Z-.24,0,()=>{M.lathe(0,0,0,[[.05,0],[.055,.012],[.05,.026],[.012,.026]],0xf0c04a,9,12);M.sheet([[-.045,.004,-.0],[-.045,.004,.026],[-.2,.004,.05],[-.2,.004,.024]],0xf6d878,9)})
  P('bâti casier étoffes',1.55,0,B-.21,0,()=>{craft.casier(M,1.42,[.9,1.36,1.82],2.36,.4,0x8a5a3a);for(let j=0;j<3;j++)for(let i=1;i<3;i++)M.box(-.71+i*.473,.9+j*.46+.205,.02,.035,.41,.34,0x9a6a44,3)});let k=0;for(let j=0;j<3;j++)for(let i=0;i<3;i++)P('rouleaux du casier',1.55-.473+i*.473,.9+j*.46,B-.22,0,()=>{for(const [x,y,R] of (i+j)%2?[[-.1,.098,.096],[.1,.098,.096],[0,.262,.09]]:[[-.095,.1,.1],[.11,.09,.09]])craft.rouleau(M,x,y,0,R,.34,dyes[k++*3%10])})
  P('miroir',-.32,1.86,B-.06,0,()=>{M.cyl(0,0,.015,.3,.3,.05,0xe0b04a,0,24,{rx:PI/2,sz:1});M.lathe(0,0,-.012,[[.285,-.02],[.319,-.013],[.335,0],[.319,.014],[.285,.022]],0xf0c860,0,32,{rx:PI/2})
   const r9=.286,rond=(y0,y1,n=5)=>{const L=[];for(let i=0;i<=n;i++){const y=mix(y0,y1,i/n);L.push([sqrt(max(0,r9*r9-y*y)),y])}return [...L,...L.map(([x,y])=>[-x,y]).reverse()].filter(([x,y],i,A)=>!i||hypot(x-A[i-1][0],y-A[i-1][1])>1e-4)}
   const pan=(L,z,c,g=-.22)=>{let q=0;L.forEach(([x,y],i)=>{const [u,v]=L[(i+1)%L.length];q+=x*v-u*y});M.sheet((q>0?[...L].reverse():L).map(([x,y])=>[x,y,-z]),c,0,{single:true,glow:g})},mur=(x0,x1,y0,y1,z,c,g)=>pan([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],z,c,g)
   pan(rond(.02,r9),.0222,0x7fb2e4);pan(rond(.02,.17),.0224,0xa9d2f0);pan(rond(-.04,.07),.0226,0xf6e4c2);pan(rond(-r9,-.04),.0228,0xb59a80);pan(rond(-r9,-.13),.0230,0x8d776b);pan([[-.05,-.04],[.02,-.04],[.13,-.253],[.05,-.280],[-.05,-.280],[-.135,-.250]],.0232,0xcdb596)
   for(const [x,h,l] of [[-.225,.035,.045],[-.06,.07,.05],[.0,.045,.04],[.235,.05,.03]])pan([[x-l,-.04],[x+l,-.04],[x+l,h],[x,h+.045],[x-l,h]],.0234,0xc3b3c6)
   mur(-.225,-.09,-.055,.062,.0238,0xf4dcae);pan([[-.243,.056],[-.158,.15],[-.072,.056]],.0240,0xc4573a);mur(.028,.142,-.055,.098,.0238,0xf0ead8);pan([[.010,.092],[.085,.196],[.160,.092]],.0240,0x55699e);mur(.158,.238,-.055,.040,.0238,0xe3ad82);pan([[.146,.036],[.198,.104],[.250,.036]],.0240,0x93492f)
   for(const [x,y,w,h,c] of [[-.196,.012,.030,.038,0x43557a],[-.120,.012,.030,.038,0x43557a],[-.158,-.030,.034,.050,0x6a3c22],[.060,.052,.026,.036,0x43557a],[.110,.052,.026,.036,0x43557a],[.085,-.026,.036,.058,0x7a4526],[.198,.004,.028,.032,0x43557a]])mur(x-w/2,x+w/2,y-h/2,y+h/2,.0243,c)
   for(let i=0;i<24;i++){const a=i*tau/24,b=a+tau/24,q=(r,h)=>[r*cos(h),r*sin(h)];pan([q(.266,a),q(.287,a),q(.287,b),q(.266,b)],.0250,mixColor(0x6f93ae,0xffffff,ease(.5+.5*cos(a+tau/48-2.3))),-.28)}
   for(let i=0;i<8;i++){const q=(j,k)=>{const h=1.72+j*.135,r=.254-k*.017*sin(PI*j/8);return [r*cos(h),r*sin(h)]};pan([q(i,0),q(i+1,0),q(i+1,1),q(i,1)].filter((v,n,A)=>!n||hypot(v[0]-A[n-1][0],v[1]-A[n-1][1])>1e-4),.0254,0xffffff,-.4)}
   M.ball(0,.36,-.005,.06,.05,.03,0xf0c860,0,8);for(const f of [-1,1])M.ball(f*.07,.345,-.005,.04,.03,.022,0xf0c860,0,7)})
  P('capes au portant',-1.6,2.2,B-.2,0,()=>{M.cyl(0,.0,0,.018,.018,1.36,0xe0b04a,0,7,{rz:PI/2});for(const f of [-1,1]){M.box(f*.64,.0,.1,.03,.05,.2,oak,3);M.ball(f*.69,0,0,.03,.03,.03,0xf0c860,0,7)}
   ;[[-.45,0x1f7a48,0xf4e2b0],[0,0x1f4d9c,0xf0b43c],[.45,0xc9302a,0xf6ead0]].forEach(([x,c,g],i)=>M.at(x,-.06,0,0,()=>{M.strand([[0,.0,0],[0,.05,0],[.018,.075,0],[0,.085,0]],()=>.006,iron,0,4);M.strand([[-.15,-.05,0],[0,0,0],[.15,-.05,0]],()=>.014,0x8a5a34,3,5);const f0=(u,v)=>{const w=.155+.06*v**.7;return [(u-.5)*2*w,-.03-.05*abs(u-.5)*2*(1-v)-.94*v,-.03-.018*sin(u*21+i)*(.3+v)]};craft.cloth(M,f0,{lanes:1,across:12,down:5,colors:[c],sway:(u,v)=>.012*v});craft.cloth(M,(u,v)=>{const p=f0(u,.92+.08*v);p[2]-=.004;return p},{lanes:1,across:12,down:1,colors:[g],sway:()=>.012})}))})
  P('lustre de la boutique',.62,2.28,.32,0,()=>{craft.lampBody(M,0,0,0,.75);M.cyl(0,.34,0,.007,.007,.2,iron,0,4)})
  P('corbeille de pelotes',-2.02,0,-1.88,0,()=>{craft.corbeille(M,0,0,0,.27,.26,0xb98a4c);const g=dice(212);for(let i=0;i<7;i++){const a=i*2.4,q=i<6?.14:0,y=i<6?.2:.3,c=dyes[(i*3+1)%10];M.ball(q*sin(a),y,q*cos(a),.092,.088,.092,c,9,9);for(let j=0;j<2;j++)M.lathe(q*sin(a),y,q*cos(a),[[.0925,-.012],[.096,0],[.0925,.012]],mixColor(c,0xffffff,.25),9,10,{rx:g(3),rz:g(3)})}for(const f of [-1,1])M.at(.04*f,.33,0,0,()=>{M.cyl(0,.1,0,.006,.006,.4,0xe9dcc0,3,4);M.ball(0,.3,0,.014,.014,.014,0xd8402f,0,6)},{rz:f*.4,rx:.2})})},
 heaumier(M,r,W,P){const T=etal.top,S=etal.sol,Z=etal.z,B=etal.p,L=2*W-1.24,acier=0xc3cfdf
  comptoir(M,P,L,{corps:0x2f4f78,cadre:0x3a3f55,panneau:0x2a6fb0,haut:0xb98a5a,face:(x,y,z,w)=>{for(const f of [-1,1])M.box(x+f*(w/2-.07),y,z,.045,.5,.02,0x8a94aa);for(const f of [-1,1])for(const q of [-1,0,1])M.ball(x+f*(w/2-.07),y+q*.19,z-.014,.013,.013,.008,0xe6eef8,0,5);M.at(x,y,z-.004,0,()=>{M.sheet([[.13,.15,0],[-.13,.15,0],[-.13,-.02,0],[0,-.18,0],[.13,-.02,0]].reverse(),0xe0b04a,0);M.sheet([[.105,.125,-.008],[-.105,.125,-.008],[-.105,-.01,-.008],[0,-.145,-.008],[.105,-.01,-.008]].reverse(),0xf6ead0,0);M.box(0,.02,-.014,.03,.2,.006,0xb52a2a);M.box(0,.05,-.014,.16,.03,.006,0xb52a2a)})}})
  P('armure sur pied',2.06,0,-1.94,-.2,()=>{const c=acier,d=0xe0b04a;for(const [w,q] of [[.6,.1],[.1,.6]])M.box(0,.04,0,w,.08,q,0x5a3626,3);M.box(0,.68,0,.08,1.2,.08,0x6a4027,3);M.box(0,1.18,0,.56,.06,.06,0x6a4027,3)
   M.lathe(0,.62,0,[[.225,0],[.2,.1],[.185,.17]],mixColor(c,0,.12),0,16,{sz:.84});for(let i=0;i<3;i++)M.lathe(0,.6-.055*i,0,[[.215+.018*i,-.03],[.236+.018*i,-.022],[.21+.018*i,.045]],i%2?c:mixColor(c,0xffffff,.15),0,16,{sz:.84});M.lathe(0,.78,0,[[.18,0],[.205,.1],[.245,.25],[.235,.37],[.15,.45],[.1,.47]],c,0,18,{sz:.84});M.strand([[0,.8,-.156],[0,.95,-.2],[0,1.08,-.212],[0,1.2,-.16]],()=>.014,mixColor(c,0xffffff,.35),0,5);M.lathe(0,.785,0,[[.184,-.02],[.2,0],[.19,.022]],d,0,18,{sz:.84});M.lathe(0,1.235,0,[[.125,-.03],[.135,0],[.1,.06],[.105,.085]],c,0,16,{sz:.9});M.lathe(0,1.3,0,[[.104,0],[.116,.012],[.1,.022]],d,0,14,{sz:.9})
   for(const f of [-1,1]){for(let i=0;i<3;i++)M.ball(f*(.285+.03*i),1.135-.062*i,0,.115-.01*i,.075,.125-.008*i,i%2?mixColor(c,0xffffff,.15):c,0,11,{rz:-f*.55});M.ball(f*.29,1.15,-.118,.022,.022,.014,d,0,6);M.lathe(f*.345,.72,0,[[.045,0],[.06,.05],[.066,.2],[.056,.27]],c,0,10,{rz:f*.05});M.ball(f*.355,.69,-.01,.055,.07,.05,mixColor(c,0,.15),0,9);M.lathe(f*.35,.76,0,[[.064,-.012],[.074,0],[.066,.014]],d,0,10)}
   M.at(0,1.33,0,.12,()=>{expo.grand(M,0xd9e4f2,d);expo.plume(M,0,.43,.01,0x2a6fb0,.34);expo.plume(M,-.03,.43,.03,0xf6ead0,.26,.5)})})
  ;[[1.62,'grand',0xf2b83c,0xb0302c,.2,0xb0302c],[1.08,'bec',0xc3cfdf,0xe0b04a,.1,0],[-.72,'cornes',0x9fb0c2,0xe0b04a,-.05,0],[-1.32,'gladiateur',0xd99a48,0x8a4a22,-.15,0],[-1.86,'barbute',0x3f9c82,0xf0d27a,-.3,0xf0b43c]].forEach(([x,q,c,d,h,p])=>P('heaume '+q,x,T,Z+.02,h,()=>{expo.pied(M);M.at(0,.055,0,0,()=>{expo[q](M,c,d);if(p){expo.plume(M,0,.42,.02,p,.26);expo.plume(M,.03,.41,.0,0xf6ead0,.2,-.5)}})}))
  P('chiffon et pâte à polir',.72,T,Z-.24,0,()=>{M.lathe(0,0,0,[[.05,0],[.06,.02],[.055,.045],[.048,.045],[.045,.03],[0,.03]],0xb9603c,0,10);M.disc(0,.034,0,.045,0xe9e0d0,12,10);M.ball(-.13,.02,.03,.07,.022,.055,0xf6ead0,9,9,{bump:.12})})
  ;[[1.72,'ecu',0xb52a2a,0xf0c860,m=>{m.box(0,.02,0,.07,.62,.012,0xf6ead0);m.box(0,.1,0,.5,.07,.012,0xf6ead0)}],[.86,'ronde',0x2f8f6a,0xc3cfdf,m=>{for(let i=0;i<4;i++)m.sheet([[0,0,0],[.27*sin(i*PI/2),.27*cos(i*PI/2),0],[.27*sin(i*PI/2+PI/4),.27*cos(i*PI/2+PI/4),0]].reverse(),0xf6d24a,0);m.ball(0,0,-.012,.085,.085,.05,0xc3cfdf,0,12);m.lathe(0,0,-.004,[[.085,-.008],[.105,0],[.085,.008]],0xe0b04a,0,14,{rx:PI/2})}],[-.52,'amande',0x1f4d9c,0xf0c860,m=>{m.sheet([[.2,.12,0],[0,.02,0],[-.2,.12,0],[-.2,.0,0],[0,-.1,0],[.2,0,0]].reverse(),0xf6ead0,0);m.ball(0,.0,-.012,.05,.05,.03,0xe0b04a,0,9)}],[-1.5,'targe',0x7a2a8c,0xf0c860,m=>craft.sun(m,.5,0xffd97a)]].forEach(([x,f,c,b,d])=>P('écu '+f,x,2.08,B-.066,0,()=>ecuMural(M,f,c,b,d)))
  P('bâti tablette',.0,1.36,B-.18,0,()=>craft.tablette(M,0,0,0,4.0,.34,0xa9793f,4));for(const [x,c] of [[1.45,acier],[-1.05,0xd99a48]])P('gantelets',x,1.36,B-.2,0,()=>{for(const f of [-1,1])M.at(f*.12,0,0,f*.2,()=>{M.lathe(0,0,0,[[.075,0],[.06,.09],[.045,.14]],c,0,11);M.lathe(0,.003,0,[[.075,-.003],[.084,.008],[.074,.02]],0xe0b04a,0,11);M.ball(0,.17,0,.05,.05,.04,mixColor(c,0,.12),0,9);for(let i=0;i<4;i++)M.box((i-1.5)*.022,.235,-.004,.019,.09,.03,i%2?c:mixColor(c,0xffffff,.2),0,{soft:.5});M.box(-f*.05,.19,-.02,.02,.07,.028,c,0,{rz:f*.5,soft:.5})})})
  ;[[.75,0x2f6f56],[.95,0x8a2f2f],[-.15,0xb9603c]].forEach(([x,c],i)=>P('burette '+i,x,1.36,B-.2,0,()=>{M.lathe(0,0,0,[[.05,0],[.07,.04],[.06,.1],[.022,.15],[.02,.19],[.032,.2]],c,0,10);M.cyl(0,.21,0,.018,.016,.03,0xb98a58,3,6)}));P('coffret à rivets',.28,1.36,B-.2,0,()=>{M.box(0,.05,0,.34,.1,.2,0x7a4a2c,3);for(let i=0;i<3;i++){M.box((i-1)*.108,.1,0,.1,.012,.17,0x3a2a20);for(let j=0;j<6;j++)M.ball((i-1)*.108+.03*sin(j*2.4),.112,.05*cos(j*2.4),.014,.01,.014,[0xe0b04a,0xc3cfdf,0xd98a5a][i],0,5)}});P('petit heaume',-1.75,1.36,B-.2,.2,()=>M.at(0,-.088,0,0,()=>expo.bec(M,0xb0302c,0xe0b04a)),{s:.82});P('petit heaume de jade',1.86,1.36,B-.2,-.1,()=>M.at(0,-.078,0,0,()=>expo.barbute(M,0x2a48a8,0xe0b04a)),{s:.82})
  P('lustre de la boutique',.3,2.3,.25,0,()=>{craft.lampBody(M,0,0,0,.72);M.cyl(0,.33,0,.007,.007,.17,iron,0,4)})
  P('jarre aux plumes',-2.04,0,-1.9,0,()=>{M.lathe(0,0,0,[[.17,0],[.23,.12],[.25,.3],[.2,.46],[.14,.54],[.17,.6],[.15,.6],[.11,.54],[0,.52]],0x2f5f96,0,16);M.lathe(0,.3,0,[[.248,-.05],[.256,0],[.248,.05]],0xf6ead0,0,16);M.lathe(0,.59,0,[[.17,-.008],[.18,.006],[.166,.018]],0xe0b04a,0,14);[0xd8402f,0xf6ead0,0x2a6fb0,0xf0b43c,0xffffff,0x2f9d78,0x7a2a8c].forEach((c,i)=>{const a=i*tau/7,q=i?.06:0;M.at(q*sin(a),.5,q*cos(a),a+PI,()=>M.strand([[0,0,0],[0,.3,.02],[0,.56,.08],[0,.72,.2],[0,.7,.32],[0,.6,.38]],u=>u<.2?.008:.008+.065*sin(PI*clamp((u-.2)/.85))**.75,c,9,7,{flat:.42,shade:.25,sway:.02}),{rx:-.08})})})}
})
const fers={
 epee(M,H,w=.07,garde=.24,c=0xdce8f6){M.box(0,H*.4,0,w,H*.72,.018,c,0,{soft:.3});M.sheet([[w/2,H*.05,-.009],[-w/2,H*.05,-.009],[0,.002,0]],c,0);M.box(0,H*.42,-.011,w*.26,H*.6,.006,0xaebbd0);M.box(0,H*.775,0,garde,.034,.04,brass,0,{soft:.3});M.cyl(0,H*.86,0,.018,.02,H*.15,0x5a2f2a,9,7);M.ball(0,H*.955,0,.034,.034,.03,gold,0,8)},
 hache(M,H,double){M.cyl(0,H/2,0,.018,.022,H,0x8a5a34,3,7);for(const f of double?[-1,1]:[1]){M.sheet([[f*.02,H*.93,0],[f*.17,H*1.0,0],[f*.2,H*.88,0],[f*.17,H*.75,0],[f*.02,H*.84,0]],0xaebbd0,0);M.sheet([[f*.155,H*.985,.004],[f*.185,H*1.01,0],[f*.215,H*.88,0],[f*.185,H*.74,0],[f*.155,H*.765,.004],[f*.18,H*.88,.004]],0xeef5fd,0)}M.box(0,H*.885,0,.06,.12,.05,0x6b7389,0,{soft:.3})},
 marteau(M,H){M.cyl(0,H/2,0,.02,.024,H,0x7a4d2c,3,7);M.box(0,H*.93,0,.26,.12,.12,0x8a94aa,0,{soft:.25});for(const f of [-1,1])M.box(f*.14,H*.93,0,.03,.15,.15,0xb9c4d8,0,{soft:.3});M.lathe(0,H*.8,0,[[.025,0],[.034,.02],[.025,.04]],brass,0,8)},
 lance(M,H,c){M.cyl(0,H*.44,0,.017,.022,H*.88,0x9a6a3c,3,6);M.lathe(0,H*.86,0,[[.03,0],[.022,.03],[.045,.07],[.03,.15],[0,.24]],0xdce8f6,0,6,{sz:.4});M.sheet([[.0,H*.84,.01],[-.16,H*.8,.01,.008],[-.12,H*.74,.01,.008],[-.17,H*.67,.01,.01],[0,H*.7,.01]].reverse(),c,9)},
 fer(M,c=0x8a94aa){M.strand(Array.from({length:10},(_,i)=>{const a=-2.4+4.8*i/9;return [.075*sin(a),.085*cos(a),0]}),()=>.0165,c,0,5)}}
Object.assign(rayons,{
 forge(M,r,W,P){const X=-W+1.1,brique=0x9a6a52,p=etal.p,T=etal.top,Z=etal.z,acier=0x6b7389
  P('bâti foyer',0,0,0,0,()=>{M.box(X,.36,.8,1.24,.72,1.0,brique,7,{fade:.6,skip:'b'});M.box(X,.74,.8,1.32,.07,1.06,0x8a7a70,10);for(const s of [-1,1])M.box(X+s*.56,1.12,.8,.16,.72,.98,brique,7);M.box(X,1.56,.36,1.36,.2,.2,oak,3);M.lathe(X,1.6,.82,[[.92,0],[.78,.16],[.42,.75],[.36,1.12]],brique,7,4,{from:PI/4,sz:.74});craft.face(M,[[X-.48,.78,1.25],[X+.48,.78,1.25],[X+.48,1.6,1.25],[X-.48,1.6,1.25]],[0,0,-1],0x2a1a18,7)
   M.box(X,.36,.29,.5,.4,.02,0x2a1c1a);for(let i=0;i<3;i++)M.cyl(X-.14+i*.14,.23+.09*(i%2),.24,.05,.05,.14,i%2?0xb08c68:0x94725a,grain.ecorce,7,{rx:PI/2})
   M.ball(X,.79,.78,.4,.1,.3,0xff7a2a,0,12,{glow:-1.5});for(let i=0;i<13;i++)M.ball(X+r(-.36,.36),.84+r(.05),.78+r(-.26,.26),.07,.055,.07,i%3?0x3a2a2a:0xffb04a,0,6,{glow:i%3?0:-1.7});for(const [x,h,c,s] of R.software?[[-.12,.5,0xff8a2a,.05],[.13,.42,0xff9a34,.05],[0,.36,0xffe08a,.035]]:[])M.lathe(X+x,.82,.8,[[.1,0],[.12,h*.25],[.06,h*.6],[0,h]],c,0,8,{glow:-1.4,sway:s,free:true});M.box(X+.3,.86,.5,.05,.035,.5,acier,0,{ry:.25});M.box(X+.245,.862,.72,.052,.037,.16,0xff9a4a,0,{ry:.25,glow:-1.2})})
  fires.push([M.point(X,.95,.7),0xff8a3c])
  if(!R.software){const q=M.point(X,.80,.80);flammes9(town,q.x,q.y,q.z,.60,1.7)}
  P('soufflet',X+1.1,.04,.96,-1.35,()=>{for(const f of [-1,1])for(const z of [-.18,.2])M.box(f*.17,.31,z,.05,.62,.05,oak,3,{rz:-f*.1});M.box(0,.6,.01,.42,.05,.5,oak,3);M.at(0,.76,.0,0,()=>{M.box(0,-.09,.02,.34,.035,.52,0xa9713f,3);M.box(0,.13,.03,.34,.035,.54,0xa9713f,3,{rx:-.16});M.ball(0,.01,.06,.165,.115,.25,0x8a4a34,0,12);for(const k of [-.04,.04])M.lathe(0,.01+k,.06,[[.166-abs(k)*.4,-.01],[.172-abs(k)*.4,0],[.166-abs(k)*.4,.01]],0x5a2f22,0,14,{sz:1.5});M.lathe(0,-.05,-.2,[[.055,0],[.03,.1],[.024,.24]],iron,0,8,{rx:-PI/2});M.box(0,.19,.33,.04,.04,.22,oak,3,{rx:-.16})})})
  P('enclume',0,0,-.95,0,()=>{M.lathe(0,0,0,[[.3,0],[.27,.06],[.26,.38],[.24,.41]],0x7a5236,3,13,{fade:.6});M.disc(0,.41,0,.24,0xb98a5a,3,13);for(const y of [.1,.32])M.lathe(0,y,0,[[.27,-.028],[.281,0],[.268,.028]],iron,0,13);M.box(0,.45,0,.34,.08,.24,0x565e72,0,{soft:.2});M.box(0,.52,0,.17,.1,.15,0x4c5468,0);M.box(.02,.61,0,.46,.11,.2,acier,0,{soft:.12});M.lathe(-.2,.612,0,[[.088,0],[.075,.1],[.03,.26],[0,.29]],acier,0,10,{rz:PI/2,sx:.62});M.box(.02,.668,0,.45,.012,.19,0xc9d4e6,0)})
  P('bac à trempe',.86,.04,.34,0,()=>{craft.barrelOuvert(M,.82);M.disc(0,.6,0,.23,0x4f8fb0,0,12);M.at(.1,.62,.02,0,()=>M.cyl(0,.2,0,.014,.014,.62,iron,0,5),{rz:-.35,rx:.12})})
  P('bâti râtelier',1.5,0,p-.07,0,()=>{M.box(0,1.32,.03,1.62,1.86,.04,0xc79a68,11);M.box(0,.42,-.16,1.62,.07,.34,oak,3);M.box(0,1.18,-.08,1.62,.07,.17,oak,3);for(let i=0;i<6;i++)M.box(-.8+i*.32,1.2,-.19,.03,.03,.1,iron)})
  ;[['epee',.64,1.5],['hache',.32,1.44,true],['epee',0,1.36,.095,.3],['marteau',-.32,1.36],['lance',-.6,1.85,0xc9302a]].forEach(([q,x,...a],i)=>P('arme '+q+' '+i,1.5+x,.456,p-.31,0,()=>fers[q](M,...a)))
  P('bâti porte-outils',-.36,1.92,p-.04,0,()=>{M.box(0,-.08,.0,1.06,.66,.035,0xc79a68,11);M.box(0,.17,-.04,1.06,.05,.05,oak,3)})
  P('pinces et marteaux',-.36,1.92,p-.135,0,()=>{for(let i=0;i<5;i++){const x=(i-2)*.2;if(i%2){M.cyl(x,-.03,-.01,.015,.017,.36,0x8a5a34,3,6);M.box(x,-.2,-.01,.15,.08,.08,0x8a94aa,0,{soft:.3})}else{for(const s of [-1,1]){M.box(x+s*.016,.0,-.01,.012,.3,.014,iron,0,{rz:s*.07});M.box(x+s*.024,-.2,-.01,.014,.13,.016,iron,0,{rz:-s*.25})}M.ball(x,-.14,-.01,.018,.018,.014,0x8a94aa,0,6)}M.box(x,.17,.005,.02,.02,.05,iron)}})
  const cx=W-1.44;P('bâti établi',cx,0,Z,0,()=>{M.box(0,.42,.0,1.38,.84,.6,0x7a5236,11,{fade:.6});for(let i=0;i<4;i++)M.box(0,T-.04,(i-1.5)*.19,1.5+(i%2)*.02,.08,.186,mixColor(0xc08a52,0x6a4526,[.1,.3,0,.2][i]),3);for(const f of [-1,1])M.box(f*.69,.42,-.02,.09,.84,.68,0x4a3024,3);for(const y of [.16,.7])M.box(0,y,-.305,1.42,.06,.02,iron);for(const y of [.16,.7])for(let i=0;i<7;i++)M.ball(-.63+i*.21,y,-.318,.014,.014,.008,0x8a94aa,0,5);M.at(0,.43,-.31,0,()=>{for(const [x,s] of [[-.36,1],[0,1.25],[.36,1]])M.at(x,-.01,-.012,0,()=>fers.fer(M,0xb9c4d8),{s})})})
  P('cuir et dagues',cx+.28,T,Z,.06,()=>{M.box(0,.006,0,.66,.012,.52,0x7a3a2a,9);[[-.16,0xdce8f6,.07],[.12,0xffe0a8,-.08]].forEach(([x,c,h])=>M.at(x,.024,0,h,()=>{M.box(0,0,-.09,.052,.014,.24,c,0,{soft:.3});M.sheet([[.026,0,-.21],[-.026,0,-.21],[0,0,-.28]],c,0);M.box(0,.003,.04,.15,.026,.03,brass,0,{soft:.3});M.box(0,.002,.1,.03,.024,.1,0x5a2f2a,9);M.ball(0,.003,.16,.024,.022,.022,gold,0,7)}))})
  P('étau',cx-.58,T,Z-.16,0,()=>{M.box(0,.03,0,.14,.06,.16,0x4c5468,0,{soft:.2});M.box(0,.11,.03,.12,.12,.045,acier,0,{soft:.2});M.box(0,.11,-.045,.12,.12,.045,acier,0,{soft:.2});M.cyl(0,.09,-.12,.014,.014,.16,0xb9c4d8,0,7,{rx:PI/2});M.cyl(0,.09,-.19,.007,.007,.16,0xb9c4d8,0,5,{rz:PI/2});M.box(0,.165,-.006,.022,.12,.02,0xff8a3a,0,{glow:-.9})})
  P('anneaux de chaîne',cx-.34,T,Z+.2,0,()=>{for(let i=0;i<5;i++)M.lathe(-.12+i*.06,i%2?.04:.0135,0,[[.03,-.009],[.043,0],[.03,.009]],0x59627a,0,9,i%2?{rx:PI/2-.2,sz:1}:{sx:1.2})})
  P('meule',-1.08,0,-1.0,.12,()=>{for(const f of [-1,1]){M.box(f*.17,.36,-.24,.06,.78,.06,oak,3,{rx:-.32});M.box(f*.17,.36,.24,.06,.78,.06,oak,3,{rx:.32});M.box(f*.17,.62,0,.065,.07,.5,oak,3)}M.cyl(0,.68,0,.31,.31,.11,0xc9bda8,2,20,{rz:PI/2});M.cyl(0,.68,0,.02,.02,.5,iron,0,6,{rz:PI/2});M.box(-.29,.6,0,.02,.18,.03,iron);M.cyl(-.34,.52,0,.018,.018,.1,0xb98350,3,6,{rz:PI/2});M.box(0,.36,0,.24,.03,.5,0x8a5a34,3);for(const f of [-1,1]){M.box(f*.115,.4,0,.02,.1,.5,0x8a5a34,3);M.box(0,.4,f*.24,.24,.1,.02,0x8a5a34,3)}M.box(0,.405,0,.2,.01,.44,0x5fa8c4,0)})
  P('fers à cheval',-W+.3,0,-.255,0,()=>{for(const y of [1.38,1.68,1.98])M.at(0,y,0,0,()=>{fers.fer(M,y>1.6?0x9aa4b8:0xb9c4d8);M.ball(0,.085,.0,.012,.012,.02,brass,0,5)})})}
})
craft.barrelOuvert=(M,s=1)=>M.at(0,0,0,0,()=>{const n=14,H=[[.27,0],[.34,.2],[.36,.43],[.34,.66],[.28,.86]];for(let i=0;i<n;i++)M.lathe(0,0,0,H,[0xa8703f,0x99613a,0xb67d4a,0xa0693b][(i*7+(i>6?1:0))&3],3,1,{from:tau*(i+.025)/n,arc:tau*.95/n});M.lathe(0,0,0,[[.262,.02],[.35,.43],[.272,.85]],0x3d2616,0,n);M.lathe(0,0,0,[[.28,.86],[.25,.86],[.25,.5],[0,.5]],0x4a3020,3,n);for(const k of [.12,.3,.58,.74]){const b=.36-.42*(k-.43)**2,q=k<.43?.006:-.006;M.lathe(0,k,0,[[b-q-.008,-.032],[b-q+.012,-.03],[b+q+.012,.03],[b+q-.008,.032]],iron,0,n)}},{s})
const chopeEnseigne=m=>{m.lathe(0,-.17,0,[[.13,0],[.14,.26],[.15,.3]],0xd9a441,0,10,{sz:.5});m.ball(0,.15,0,.17,.08,.08,0xffffff,0,8);m.box(.18,-.03,0,.08,.17,.04,0xd9a441,0)}
const trinque=m=>{for(const f of [-1,1])m.at(f*.2,-.04,0,0,()=>{m.lathe(0,-.19,0,[[.13,0],[.135,.13],[.13,.27]],0xe8aa3c,0,12,{sz:.36});for(const y of [-.15,-.02,.06])m.lathe(0,y,0,[[.134,-.012],[.144,0],[.134,.012]],0xf6e2b0,0,12,{sz:.36});m.strand([[f*.13,.03,-.01],[f*.22,.0,-.01],[f*.22,-.12,-.01],[f*.13,-.14,-.01]],()=>.018,0xe8aa3c,0,5);for(let i=0;i<5;i++)m.ball((i-2)*.055,.1+.025*(i%2),-.01,.05,.045,.035,0xffffff,0,7);m.ball(-f*.1,.06,-.045,.024,.05,.016,0xffffff,0,6)},{rz:f*.24});for(let i=0;i<5;i++){const a=-.8+i*.4;m.sheet([[.02*cos(a),.2,-.01],[.17*sin(a),.2+.14*cos(a),-.012],[.17*sin(a)+.02,.2+.14*cos(a)-.02,-.012]],0xfff0b0,0)}}
craft.zinc=M=>{const P=(n,x,y,z,ry,fn,o)=>craft.pose(M,n,x,y,z,ry,fn,o),verres=[0x55a078,0xa83f54,0x4a7fb5,0xe0a03c],mur=4.32
 P('bâti comptoir',0,0,0,0,()=>{M.box(3.1,.52,1.92,4.5,1.0,.58,0x7a4a2a,11,{fade:.7});for(let i=0;i<4;i++)M.box(3.1,1.075,1.55+i*.215,4.94+(i%2)*.02,.09,.21,mixColor(0xc08a50,0x7a5230,[.05,.25,0,.15][i]),3);M.box(.95,.52,3.0,.56,1.0,1.55,0x7a4a2a,11,{fade:.7});for(let i=0;i<4;i++)M.box(.62+i*.215,1.075,3.09,.21,.09,1.62,mixColor(0xc08a50,0x7a5230,[.1,0,.22,.05][i]),3)
  for(let i=0;i<=5;i++)M.box(.9+i*.87,.55,1.6,.09,.96,.07,oak,3);for(let i=0;i<5;i++){M.box(1.335+i*.87,.6,1.61,.66,.62,.04,0xa86a3c,11,{soft:.4});M.lathe(1.335+i*.87,.6,1.585,[[.09,-.01],[.115,0],[.09,.01]],brass,0,14,{rx:PI/2});M.box(1.335+i*.87,.6,1.588,.1,.03,.014,brass);M.box(1.335+i*.87,.6,1.588,.03,.1,.014,brass)}
  M.cyl(3.1,.2,1.42,.024,.024,4.4,brass,0,8,{rz:PI/2});for(let i=0;i<5;i++)M.box(1.1+i*1.0,.2,1.5,.035,.035,.18,brass)})
 P('bâti chantier',0,0,0,0,()=>{M.box(3.55,.3,3.86,3.5,.6,.72,0x6a4027,11,{fade:.7});for(let i=0;i<3;i++)for(const z of [3.62,4.08])M.box(2.4+i*1.15,.655,z,.72,.11,.09,oak,3)})
 for(let i=0;i<3;i++)P('tonneau en perce',2.4+i*1.15,1.085,3.4,0,()=>{M.at(0,0,0,0,()=>craft.barrel(M,0,0,1.02,0),{rx:PI/2});M.at(0,-.2,.03,0,()=>{M.cyl(0,0,-.08,.022,.026,.14,brass,0,8,{rx:PI/2});M.box(0,-.035,-.13,.03,.06,.03,brass);M.cyl(0,.04,-.11,.009,.009,.06,brass,0,5);M.box(0,.075,-.11,.09,.02,.022,brass)});M.box(0,.16,-.012,.2,.1,.012,[0xf6ead0,0xf0d9a8,0xe8c9a0][i]);M.ball(0,.16,-.02,.03,.03,.008,[0xb0302c,0x2f6f56,0x7a2a8c][i],0,8)})
 for(const y of [1.86,2.42])P('bâti étagère',3.45,y,mur-.18,0,()=>craft.tablette(M,0,0,0,3.9,.34,0x9a6236,4))
 for(let i=0;i<8;i++)P(i%4===3?'pichet':'chope',1.72+i*.48,1.86,mur-.19,0,()=>{if(i%4===3)craft.jug(M,0,0,0,.72,verres[i>>2],0xf6ead0,{ry:.6});else M.at(0,0,0,.4*(i%3-1),()=>{M.lathe(0,0,0,[[.075,0],[.08,.02],[.07,.1],[.076,.2],[.066,.2],[.06,.12],[0,.1]],i%2?0xb98350:0xb9c4d0,i%2?3:0,12);for(const y of [.035,.15])M.lathe(0,y,0,[[.076,-.01],[.082,0],[.076,.01]],i%2?iron:0x8a94a4,0,12);M.strand([[.07,.17,0],[.13,.16,0],[.13,.06,0],[.075,.04,0]],()=>.012,i%2?0x7a4a2c:0x9aa6b4,0,5)})})
 for(let i=0;i<9;i++)P(i%3===1?'assiette debout':'bouteille',1.7+i*.43,2.42,mur-.17,0,()=>{if(i%3===1){M.box(0,.015,-.02,.18,.03,.1,oak,3);craft.plate(M,0,.165,.02,.15,[0x3f7f8f,0xc2683f,0x2f5f96][(i/3)|0],0xf6ead0,{rx:-1.3})}else{const c=verres[(i*3)%4];M.lathe(0,0,0,[[.06,0],[.072,.02],[.072,.16],[.05,.22],[.024,.27],[.024,.34],[.031,.345],[.031,.36],[0,.36]],c,0,11);M.lathe(0,.07,0,[[.073,0],[.0735,.06]],0xf6ead0,0,11);M.cyl(0,.375,0,.018,.02,.03,0xb98a58,3,6)}})
 const T=1.12;P('plateau servi',2.05,T,1.78,.1,()=>{M.lathe(0,0,0,[[.24,0],[.27,.012],[.275,.035],[.26,.035],[.24,.016],[0,.016]],0xc9a86a,0,18);for(const [x,z] of [[-.11,.04],[.1,.07],[.01,-.11]])mug(M,x,.016,z)});P('tourte',3.05,T,1.8,0,()=>{M.lathe(0,0,0,[[.12,0],[.05,.02],[.045,.07],[.2,.09],[.205,.1],[0,.1]],0xf6ead0,0,16);craft.pie(M,0,.1,0,.165,0xe0a85c,0xf0cc84,true)});P('coupe de pommes',4.05,T,1.82,0,()=>{M.lathe(0,0,0,[[.09,0],[.04,.03],[.06,.06],[.2,.12],[.21,.14],[.19,.14],[.05,.07],[0,.07]],0xc2683f,0,14);for(let i=0;i<7;i++)craft.fruit(M,i<6?.105*sin(i*1.05):0,i<6?.15:.225,i<6?.105*cos(i*1.05):0,.06,i%3?0xd8342c:0xa9cc4a,{n:8})});P('chandelle',4.75,T,1.8,0,()=>{M.lathe(0,0,0,[[.07,0],[.08,.012],[.075,.022],[.025,.02],[.03,.05],[0,.05]],brass,0,10);candle(M,0,.045,0)});P('clochette',1.45,T,1.68,0,()=>M.lathe(0,0,0,[[.055,0],[.05,.012],[.036,.03],[.028,.06],[.012,.075],[.014,.085],[0,.095]],brass,0,10))
 P('tonnelet',.94,T,3.45,PI/2,()=>{for(const z of [.1,.3])M.box(0,.045,z,.34,.09,.05,oak,3);M.at(0,.26,-.02,0,()=>craft.barrel(M,0,0,.52,0),{rx:PI/2});M.cyl(0,.17,-.06,.014,.016,.1,brass,0,7,{rx:PI/2});M.box(0,.145,-.1,.02,.05,.02,brass)})
 P('ardoise',.62,2.1,mur+.07,0,()=>{M.box(0,0,0,.86,.66,.03,0x2c3834,0);for(const s of [-1,1]){M.box(s*.44,0,-.006,.05,.74,.05,oak,3);M.box(0,s*.345,-.006,.92,.05,.05,oak,3)}for(let i=0;i<4;i++){M.box(-.1,.2-i*.13,-.018,.4-.06*(i%2),.022,.004,0xf0ead8);for(let k=0;k<2+i%2;k++)M.cyl(.22+k*.06,.2-i*.13,-.018,.02,.02,.005,0xf0c04a,0,8,{rx:PI/2})}})
}
for(const [phi,u,z,q] of [[-1.97,1.9,-1.92,.24],[-1.97,-1.12,-1.86,.24],[-2.3,2.24,-1.9,.35],[-1.16,2.08,-1.96,.34],[-1.16,-2.02,-1.88,.28],[2.3,2.06,-1.94,.36],[2.3,-2.04,-1.9,.26],[1.16,-1.08,-1,.36]]){const p=devant(phi,u,z);post(p.x,p.z,q)}{const p=devant(-2.3,-2.02,-1.86);meuble(p.x,p.z,.74,.46,-2.3+.12)}
const pension9=[]
quarter='ouest'
for(const [kind,phi,u,y,z,ry,s] of [['hibou',-1.97,1.9,1.135,-1.92,-.18,1.08],['dragonnet',-1.97,-1.74,.868,-1.9,-.12,.86],['chat',-1.97,1.26,etal.top+.072,etal.z,-1.15,.92],['chien',-1.97,-1.12,0,-1.8,-.25,1.05]])works.push(()=>{const p=devant(phi,u,z),g=group(town,p.x,y,p.z);g.rotation.y=phi+ry;g.scale.setScalar(s);const q=petMesh(kind,g);pension9.push({kind,g,q,x:p.x,z:p.z,h:phi+ry,look:0,clin:1.3+pension9.length*.9,vole:flyers.includes(kind)})})
listeners.push(name=>{
 if(name!=='draw'||!roam.active||roomNow)return
 {const c=toTown(camera.position.x,camera.position.z);for(const q of montres9){const x=c.x-q.x,z=c.z-q.z,on=x*sin(q.phi)+z*cos(q.phi)<.6&&hypot(x,z)<40;if(on!==q.on){q.on=on;q.m.traverse(o=>on?o.layers.enable(0):o.layers.disable(0))}}}
 for(const b of pension9){const D=hypot(b.x-here.x,b.z-here.z),on=b.q.m.visible=D<18;if(!on)continue
  const but=D<5.5?clamp(angleDiff(atan2(b.x-here.x,b.z-here.z),b.h),-1.15,1.15):.7*sin(t*.31+b.h*3+b.x)*(sin(t*.17+b.x)>0?1:.3);b.look+=(but-b.look)*.06;b.clin-=1/60;if(b.clin<-.1)b.clin=2+3*abs(sin(t*1.7+b.x))
  b.q.gait?.uGait?.value.set(0,0,b.vole?.05+.05*sin(t*1.3+b.x):.16,b.clin<0||b.dort&&lens.night<.35&&D>2.5?1:0);b.q.gait?.uLook?.value.set(b.look,D<5.5?.06:0,0,0)}
})
quarter='lices'
chantier(M=>craft.pose(M,'charrette de foin',-30.3,0,76.3,0,()=>{
 for(let i=0;i<6;i++)M.box((i-2.5)*.25,.86,0,.242,.06,2.5,mixColor(0x9a6236,0x7a4a2c,(i*.37)%1*.6),3);for(const s of [-1,1]){M.box(.72*s,1.02,0,.06,.09,2.5,0x7d4c2a,3);M.box(.72*s,1.3,0,.06,.09,2.5,0x7d4c2a,3);for(let i=0;i<6;i++)M.box(.72*s,1.12,-1.1+i*.44,.05,.48,.05,0x6a4027,3);M.box(.42*s,.79,-1.15,.075,.075,3.9,0x7d4c2a,3)
  M.at(.93*s,.56,.25,0,()=>{M.lathe(0,0,0,[[.47,-.045],[.54,-.045],[.54,.045],[.47,.045],[.47,-.045]],0x6a4027,3,18,{rz:PI/2});M.lathe(0,0,0,[[.541,-.05],[.56,-.05],[.56,.05],[.541,.05]],iron,0,18,{rz:PI/2});for(let i=0;i<8;i++)M.box(0,.27*cos(i*PI/4),.27*sin(i*PI/4),.05,.44,.055,0x7a4d2c,3,{rx:i*PI/4});M.cyl(0,0,0,.09,.09,.17,0x5a3626,3,10,{rz:PI/2});M.cyl(.09*s,0,0,.045,.04,.04,iron,0,8,{rz:PI/2})})}
 M.cyl(0,.56,.25,.045,.045,1.7,0x5a3626,3,7,{rz:PI/2});for(const s of [-1,1])M.box(.42*s,.68,.25,.1,.2,.16,0x5a3626,3);M.box(0,.4,-2.5,.07,.72,.07,0x5a3626,3);M.box(0,.76,-2.5,.95,.07,.09,0x5a3626,3)
 M.ball(0,1.22,.02,.66,.52,1.12,0xe9c25a,8,14,{bump:.09,shade:.25});for(let i=0;i<46;i++){const a=i*2.4,q=.35+.3*(i%5)/5,x=q*sin(a),z=q*1.65*cos(a),y=1.22+.5*sqrt(max(0,1-(x/.68)**2-(z/1.15)**2));M.sheet([[x,y-.02,z],[x+.09*sin(a*3),y+.05,z+.09*cos(a*3)],[x+.17*sin(a*3+.3),y+.02,z+.17*cos(a*3+.3)]],i%2?0xf4d57a:0xd8a83e,8)}
 M.at(.5,1.45,.75,0,()=>{M.cyl(0,.25,0,.018,.02,1.3,0x9a6a3c,3,6);for(const q of [-1,0,1])M.box(q*.07,-.52,0,.016,.32,.016,iron);M.box(0,-.37,0,.17,.03,.03,iron)},{rx:.5,rz:-.35})
}))
//@@ bornes.js
'use strict'
{
 const pres=(phi,u,z,w,d,tall)=>{const p=devant(phi,u,z);meuble(p.x,p.z,w,d,phi,tall)},rond=(phi,u,z,r)=>{const p=devant(phi,u,z);post(p.x,p.z,r)}
 for(const [x,z,c] of [[8.6,55.4,2.55],[12,60.2,1.95],[-6.4,33.5,-PI/2],[4.4,55.2,2.78],[30.0,62.4,-PI/2]])meuble(x+1.12*sin(c),z+1.12*cos(c),1.3,.95,c)
 pres(1.97,1.05,-.75,2.12,.9);wall(0,84.5,7.6,3.5,false)
 meuble(-30.3,76.3,2.0,2.6,0);meuble(-30.3,74.2,1.0,1.8,0)
 for(const s of [-1,1])post(17.4,67+s*3.7,1.5,true)
 wall(-40.6,67.9,.26,22.5,false);wall(-28.75,72.4,.5,2.3,false);wall(-33.8,80.95,4.6,1.05,false);wall(-28.75,62.2,.34,3,false)
 post(-38.2,68,.34);for(const [L,q] of [[-1.25,.42],[1.35,.24]])solids.push({tall:false,view:3,get x(){return -38.2+L*cos(quintain?quintain.rotation.y:0)},get z(){return 68-L*sin(quintain?quintain.rotation.y:0)},get r(){return pastime?.kind==='quintaine'?.02:q}})
 for(const [x,z,r] of [[-1.2,42,.34],[-1.45,40.5,.38],[4.1,41.1,.38],[-10.1,80.6,.36]])post(x,z,r);for(const s of [-1,1])wall(s*4.45,48.4,3.4,3.1)
 wall(inn.x+3.1,inn.z+2.0,4.95,1.22,false);post(inn.x-5.35,inn.z+2.8,.42);post(inn.x+4.95,inn.z-2.9,.34);post(inn.x-2.2,inn.z+2.4,.24);wall(home.x+2.7,home.z+3.2,2.5,1.15,false)
}
//@@ portes.js
'use strict'
const portes=[],vraiJeu=typeof setTimeout==='function'
let passe=null,muette=0
function battant(M,w,h,arc,c){
 const n=6,R=w/2+.02,H=x=>arc?h-R+sqrt(max(0,R*R-(x-w/2)**2)):h
 for(let i=0;i<n;i++){const x0=i?w*i/n+.004:0,x1=i<n-1?w*(i+1)/n-.004:w,k=[.97,1.03,1][i%3],p=z=>[[x0,.03,z],[x1,.03,z],[x1,H(x1),z],[x0,H(x0),z]],s=[.7*k,.7*k,k,k];craft.face(M,p(-.035),[0,0,-1],c,11,s);craft.face(M,p(.035),[0,0,1],c,11,s)}
 for(const [z,f] of [[-.022,-1],[.022,1]]){const pts=[[.01,.03,z],[w-.01,.03,z]];for(let i=0;i<=8;i++){const x=w-.01-(w-.02)*i/8;pts.push([x,H(x)-.01,z])}craft.face(M,pts,[0,0,f],mixColor(c,0,.55),0)}
 for(const [x,f] of [[0,-1],[w,1]])craft.face(M,[[x,.03,-.035],[x,.03,.035],[x,H(x),.035],[x,H(x),-.035]],[f,0,0],mixColor(c,0,.25),11)
 for(const y of [h*.2,h*.66])for(const z of [-.045,.045]){M.box(w*.42,y,z,w*.82,.075,.02,iron,0);M.ball(w*.84,y,z,.05,.05,.022,iron,0,7)}
 for(const f of [-1,1]){M.ball(w-.13,h*.46,f*.055,.04,.04,.03,brass,0,8);M.lathe(w-.13,h*.4,f*.06,[[.05,-.009],[.066,0],[.05,.009]],brass,0,12,{rx:PI/2})}
}
function tapis8(M,x,z,w,d,L,{y=0,ep=.024,ry=0,pas=.13,frange=null}={}){M.at(x,y,z,ry,()=>{
 const n=L.length,coin=(k,i,h=ep)=>[(i===1||i===2?1:-1)*(w/2-k*pas),h,(i>1?1:-1)*(d/2-k*pas)],F=(...o)=>craft.face(M,...o)
 for(let i=0;i<4;i++)F([coin(0,i,0),coin(0,(i+1)%4,0),coin(0,(i+1)%4),coin(0,i)],[[0,0,-1],[1,0,0],[0,0,1],[-1,0,0]][i],mixColor(L[0],0,.28),9)
 L.forEach((c,k)=>{if(k===n-1)F([0,1,2,3].map(i=>coin(k,i)),[0,1,0],c,9);else for(let i=0;i<4;i++)F([coin(k,i),coin(k,(i+1)%4),coin(k+1,(i+1)%4),coin(k+1,i)],[0,1,0],c,9)})
 if(frange!==null)for(const s of [-1,1])for(let i=0,m=Math.round(d/.075);i<m;i++){const a=-d/2+d*(i+.14)/m,b=-d/2+d*(i+.86)/m,e=w/2;F([[s*e,ep*.6,a],[s*e,ep*.6,b],[s*(e+.07),.004,b-.004],[s*(e+.07),.004,a+.004]],[0,1,0],frange,9)}})}
const paille8=c=>[mixColor(c,0xe0c890,.62),c]
function rond8(M,x,z,r,L,{y=0,ep=.024,pas=.19,n=26}={}){M.lathe(x,y,z,[[r,0],[r,ep]],mixColor(L[0],0,.28),9,n);L.forEach((c,k)=>M.lathe(x,y,z,[[r*(1-k*pas),ep],[k===L.length-1?0:r*(1-(k+1)*pas),ep]],c,9,n))}
for(const p of [{id:'taverne',phi:.84,l:5.9,u:5.9*.22,c:0xa03c33,arc:true,tenture:0x9a2f35},{id:'logis',phi:-.84,l:5.2,u:5.2*.22,c:0x28506f,arc:false,tenture:0x2f5f8f},
 {id:'boulangerie',phi:1.97,l:4.9,u:-4.9*.22,c:0x6d4b8a,arc:true,tenture:0xc9803a},{id:'apothicaire',phi:-2.62,l:4.7,u:-4.7*.22,c:0x2f7f6a,arc:true,tenture:0x3f7f5c}]){
 Object.assign(p,{w:1.24,h:2.45,ang:0,but:0});portes.push(p);const c=devant(p.phi,p.u,-.1),m=devant(p.phi,p.u,-.95)
 for(const [q,w,d] of [[c,.2,1.0],[m,.5,.42]])zones.push({k:'place',seuil:true,x:q.x,z:q.z,w,d,c:cos(p.phi),s:sin(p.phi),m:-9,name:zones[3].name})
 for(const [x0,x1,z0,z1] of [[-p.l/2,p.u-p.w/2-.01,0,4.9],[p.u+p.w/2+.01,p.l/2,0,4.9],[p.u-p.w,p.u+p.w,1.5,4.9]]){const o=devant(p.phi,(x0+x1)/2,(z0+z1)/2);meuble(o.x,o.z,x1-x0,z1-z0,p.phi,true)}
 quarter=p.phi>0?'est':'ouest'
 works.push(()=>{
  const o=devant(p.phi,p.u-p.w/2+.02,.17),g=group(town,o.x,0,o.z);g.rotation.y=p.phi;p.pivot=group(g);const M=new Mason();battant(M,p.w-.04,p.h-.02,p.arc,p.c);M.build(p.pivot)
  const V=new Mason(),f=devant(p.phi,p.u,0);V.at(f.x,0,f.z,p.phi,()=>{
   const n=12,W=1.84,pli=i=>1.56+(i%2?.09:0);for(let i=0;i<n;i++){const x0=-W/2+W*i/n,x1=-W/2+W*(i+1)/n,k=i%2?1.05:.8;V.sheet([[x1,2.32,pli(i+1),0,k],[x0,2.32,pli(i),0,k*.95],[x0,.05,pli(i)+.02,.01,k*.8],[x1,.05,pli(i+1)+.02,.01,k*.85]].reverse(),p.tenture,9,{glow:-.16})}
   V.cyl(0,2.36,1.58,.03,.03,W+.1,brass,0,7,{rz:PI/2});for(let i=0;i<n;i++)V.box(-W/2+W*(i+.5)/n,.12,1.545,W/n*.6,.07,.012,0xe8bf5a,0,{glow:-.2})
   tapis8(V,0,.875,1.0,1.15,[mixColor(p.tenture,0,.2),0xd9b05a,p.tenture],{pas:.07})})
  V.build(town,{cast:false})})
}
const baie8={av:-.19,ar:.285,jeu:.03,ep:.2,fond:1.62,haut:.12,marge:.3}
function baieDeSalle(M,q,c,l,bois=oak,sol=.01){
 const {av,ar,jeu,ep,fond:e}=baie8,R=q.w/2,r=R-jeu,top=q.arc?q.h-R:q.h,b=R+baie8.marge,H=q.h+baie8.haut,zm=(av+ar)/2,D=ar-av,F=(...o)=>craft.face(M,...o)
 for(const s of [-1,1])M.box(s*(r+ep/2),(q.arc?top:q.h+.05)/2,zm,ep,q.arc?top:q.h+.05,D,bois,3,{skip:'tu'})
 if(q.arc){
  M.at(0,top,0,0,()=>arc8(M,r,ep,av,ar,.02,{tons:[bois,mixColor(bois,0xffffff,.05)],couche:3,clef:.05,avance:.02}))
  const k=r+ep*.5,x0=sqrt(max(0,k*k-R*R));for(const s of [-1,1])for(let i=0;i<4;i++){const a=mix(x0,R,i/4),d=mix(x0,R,(i+1)/4),Y=x=>top+sqrt(max(0,k*k-x*x));F([[s*a,Y(a),.01],[s*d,Y(d),.01],[s*d,q.h,.01],[s*a,q.h,.01]],[0,0,-1],c,l)}
 }else M.box(0,q.h+ep/2-jeu,zm,q.w+.44,ep,D+.03,bois,3)
 M.box(0,sol+.001,0,2*r+.02,.03,.15,mixColor(bois,0xb07a45,.35),3,{skip:'u'})
 for(const s of [-1,1])F([[s*b,0,ar-.02],[s*b,0,e],[s*b,H,e],[s*b,H,ar-.02]],[-s,0,0],0xf0cf9a,1,[.62,.95,1.05,.74])
 F([[-b,H,ar-.02],[b,H,ar-.02],[b,H,e],[-b,H,e]],[0,-1,0],0x6a4430,3,[.6,.6,.9,.9]);F([[-b,sol,.0],[b,sol,.0],[b,sol,e],[-b,sol,e]],[0,1,0],limestone,10,[.7,.7,1.1,1.1])
}
function arc8(M,R,e,za,zb,zd,{n=9,tons=[limestone,0xcbb08a],couche=2,clef=.06,avance=.03,jeu=.006,demi=PI/2,haut=1,dos=null,sommier=0,joues=true}={}){
 const norme=v=>{const x=haut*sin(v),y=cos(v),l=hypot(x,y);return [x/l,y/l]},p=(v,h,z)=>{const [x,y]=norme(v);return [R*sin(v)+x*h,R*haut*cos(v)+y*h,z]},bloc=couche===2||couche===10
 const V=[];if(haut===1)for(let i=0;i<=n;i++)V.push(-demi+2*demi*i/n);else{const L=[0],N=240,v=i=>-demi+2*demi*i/N;for(let i=1;i<=N;i++){const a=p(v(i-1),0,0),b=p(v(i),0,0);L.push(L[i-1]+hypot(a[0]-b[0],a[1]-b[1]))}for(let i=0,k=0;i<=n;i++){while(k<N&&L[k+1]<L[N]*i/n)k++;V.push(i===n?demi:v(k+(L[N]*i/n-L[k])/(L[min(N,k+1)]-L[k]||1)))}}
 const F=(P,w,t,a,b,k=[1,1,1,1])=>{const W=Array.isArray(w[0])?w:[w,w,w,w],m=[0,1,2].map(i=>W[0][i]+W[2][i]);if(!bloc)return craft.face(M,P,m.map(q=>q/2),t,couche,k)
  const [x,y,z]=[0,1,2].map(i=>P[1][i]-P[0][i]),[X,Y,Z]=[0,1,2].map(i=>P[2][i]-P[0][i]),inverse=(y*Z-z*Y)*m[0]+(z*X-x*Z)*m[1]+(x*Y-y*X)*m[2]<0,A=max(1,Math.round(a*M.s*64))/64/M.s,U=[[-A,-b],[A,-b],[A,b],[-A,b]],f=M.n
  M.mesure(A,b);for(const i of inverse?[3,2,1,0]:[0,1,2,3])M.vert(...P[i],...W[i],...U[i],couche,0,0,k[i]);M.demi=0;M.quad(f,f+1,f+2,f+3)},long=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])/2
 for(let i=0;i<n;i++){const v0=V[i],v1=V[i+1],c=i===(n-1)/2,z=za-(c?avance:i%2?jeu:0),H=e+(c?clef:0),t=tons[i%2],g=norme(v0),d=norme(v1),bas=long(p(v0,0,0),p(v1,0,0)),sur=long(p(v0,H,0),p(v1,H,0)),l=H/2;if(bloc)M.color(t)
  F([p(v0,0,z),p(v1,0,z),p(v1,H,z),p(v0,H,z)],[0,0,-1],t,(bas+sur)/2,l);if(dos!==null)F([p(v0,0,dos),p(v1,0,dos),p(v1,H,dos),p(v0,H,dos)],[0,0,1],t,(bas+sur)/2,l)
  const G=[-g[0],-g[1],0],D=[-d[0],-d[1],0];F([p(v0,0,z),p(v0,0,zb),p(v1,0,zb),p(v1,0,z)],[G,G,D,D],t,(zb-z)/2,bas,[.8,.62,.62,.8]);F([p(v0,H,z),p(v0,H,zd),p(v1,H,zd),p(v1,H,z)],[[...g,0],[...g,0],[...d,0],[...d,0]],t,(zd-z)/2,sur)
  if(joues||c)for(const [v,s,m] of [[v0,-1,g],[v1,1,d]]){const q=c||(s<0?!i:i===n-1)?max(zb,zd):z+.02;F([p(v,0,z),p(v,0,q),p(v,H,q),p(v,H,z)],[s*m[1],-s*m[0],0],t,(q-z)/2,l)}}
 if(sommier)for(const s of [-1,1]){const A=p(s*demi,0,za),B=p(s*demi,e,za),x=A[0]+s*max(sommier,abs(B[0]-A[0])+.02),D=[x,A[1],za],C=[x,B[1],za],t=tons[1],f=q=>[q[0],q[1],zd],l=(B[1]-A[1])/2;if(bloc)M.color(t)
  F([A,D,C,B],[0,0,-1],t,abs(x-A[0])/2,l);if(abs(C[0]-B[0])>.03)F([B,C,f(C),f(B)],[0,1,0],t,abs(C[0]-B[0])/2,(zd-za)/2);F([D,f(D),f(C),C],[s,0,0],t,(zd-za)/2,l)}
}
function montants8(M,R,y0,y1,za,zb,{n=4,l=.26,saut=.08,tons=[limestone,0xcbb08a],couche=2,fade=.75}={}){
 const H=(y1-y0)/n,zm=(za+zb)/2,D=zb-za;for(const s of [-1,1]){for(let j=0;j<n;j++){const w=l+(j%2)*saut;M.box(s*(R+w/2),y0+H*(j+.5),zm,w,H-.012,D,tons[j%2],couche,{skip:'b',fade:j?1:fade})}
  M.box(s*(R+l/2),(y0+y1)/2+.015,zm+.012,l-.03,y1-y0+.03,D-.024,0xa8957a,2,{skip:'btu',fade})}
}
function parois(M,o,len,percee){
 const q=percee&&o.porte,bande=(y,z,H,D,c,l,L=len,opt)=>{if(q&&y-H/2<q.h-.05){for(const s of [-1,1])M.box(s*(L/2+q.w/2)/2,y,z,(L-q.w)/2,H,D,c,l,opt);if(y+H/2>q.h)M.box(0,(q.h+y+H/2)/2,z,q.w,y+H/2-q.h,D,c,l,opt)}else M.box(0,y,z,L,H,D,c,l,opt)}
 bande(o.h/2,.14,o.h,.26,o.wall,1,len+.5,{fade:.92});bande(.52,-.03,1.04,.08,o.wood,11);bande(1.06,-.06,.09,.14,mixColor(o.wood,0xffffff,.14),3);bande(.07,-.07,.14,.12,mixColor(o.wood,0,.25),3)
 const n=Math.round(len/2.6);for(let i=0;i<=n;i++){const x=mix(-len/2+.1,len/2-.1,i/n);if(!q||abs(x)>q.w/2+.3)M.box(x,o.h/2,-.07,.2,o.h,.2,oak,3)}M.box(0,o.h-.12,-.08,len+.3,.26,.26,oak,3);M.box(0,o.h+.05,.1,len+.6,.1,.5,mixColor(oak,0,.3),3)
 if(q)baieDeSalle(M,q,o.wall,1)
}
const jour=new T.MeshBasicMaterial({vertexColors:true,fog:false})
function battantDeSalle(r,m,o){
 const q=o.porte,b=q.w/2+.3,H=q.h+.12,G=new T.BufferGeometry(),P=[],C=[],I=[],etages=[[0,0xcdb48e],[.3,0xe6cfa6],[.31,0xf4e2c0],[.62,0xf6ead0],[.63,0xbfe2fb],[1,0x7fc4f6]]
 etages.forEach(([v,c],i)=>{const k=new T.Color(c);for(const x of [-b,b]){P.push(x,v*H,1.6);C.push(k.r,k.g,k.b)}if(i)I.push(2*i-2,2*i,2*i-1,2*i-1,2*i,2*i+1)});G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('color',new T.Float32BufferAttribute(C,3));G.setIndex(I)
 const g=group(m,o.x,0,o.z-o.d/2);g.rotation.y=PI;const vue=new T.Mesh(G,jour);g.add(vue);vue.onBeforeRender=(q,s,c)=>vue.material.oeil8?.(vue,c);const p={salle:r,vue,w:q.w,h:q.h,ang:0,but:0,pivot:group(g,-q.w/2+.035,0,.2)},M=new Mason();battant(M,q.w-.055,q.h-.02,q.arc,q.c);M.build(p.pivot,{cast:false});r.porte=p
 const S=new Mason(),d8=portes.find(p=>p.id===r.k),y=r.k==='logis'?.001:.011;if(d8)tapis8(S,0,.93,.96,.94,[mixColor(d8.tenture,0,.2),0xd9b05a,d8.tenture],{y,ep:.018,pas:.07});else tapis8(S,0,1.42,.86,.30,paille8(q.c),{y,ep:.018,pas:.055});S.build(g,{cast:false})
}
for(const k of ['taverne','logis']){const r=rooms[k];zones.push({k,room:true,seuil:true,x0:r.x-.2,x1:r.x+.2,z0:r.z0-.75,z1:r.z0+.75,m:9,name:r.name})}
const mene=(points,h,fin,v=3.4)=>{passe={points,h,fin,v,t:0}},pasDePorte=()=>{const [x,z]=passe.points[0];return {dir:gateAngle+atan2(here.x-x,here.z-z),strength:passe.v/(roomNow?4.4:5.9)}}
const elan8={cap:null,sens:0,leve:false,fin:0,dernier:0,vu:-9,court:false},brut8=()=>{const c=controls();return [c.strength,angleDiff(c.dir,yaw)]}
function garderElan8(cap,court=false){const [k,s]=brut8(),tenu=k>.2;if(tenu||t-elan8.vu<.9)Object.assign(elan8,{cap,court,sens:tenu?s:elan8.dernier,leve:!tenu,fin:t+1.6});else elan8.cap=null}
function tenirElan8(){const e=elan8,[k,s]=brut8();if(k>.2){e.dernier=s;e.vu=t;if(e.cap!==null&&(abs(angleDiff(s,e.sens))>(e.court?.4:.75)||e.leve&&t>e.fin))e.cap=null;e.leve=false}else if(e.cap!==null){if(!e.leve){e.leve=true;e.fin=t+1.4}else if(t>e.fin)e.cap=null}}
const manche8=()=>{const c=controls();return elan8.cap!==null&&c.strength>.12?{strength:c.strength,dir:elan8.cap}:c},ordre8=()=>elan8.cap===null&&controls().strength>.2
let quitte8=null
const laisser8=(id,x,z)=>{quitte8={id,x,z,t,leve:false,tenu:0}},offre8=s=>roomNow||t>muette&&quitte8?.id!==s.id
function sas8(d){
 const q=quitte8,dx=here.x-q.x,dz=here.z-q.z;if(roomNow||hypot(dx,dz)>3.4){quitte8=null;return}if(passe||veiled)return
 if(elan8.cap===null&&controls().strength<.12)q.leve=true
 q.tenu=q.leve&&t>q.t+1.6&&ordre8()&&cos(angleDiff(controls().dir-gateAngle,atan2(dx,dz)))>.94?q.tenu+d:0;if(q.tenu>.45)quitte8=null
}
const pied8=(at,loin,pres,r=.42)=>{
 let m=at(pres,0),s=9;const libre=q=>enfonce(q.x,q.z,r)<.02&&seul(q.x,q.z)
 for(let v=loin;v<=pres+.01;v+=.15)for(let u=0;u<2.2;u+=.3)for(const f of u?[-u,u]:[0]){const k=abs(v-loin)+1.4*u;if(k>=s)continue;const q=at(v,f);if(libre(q)&&[.35,.7].every(w=>{const o=at(mix(pres,v,w),f*w);return enfonce(o.x,o.z,r*.8)<.05})){s=k;m=q}}
 return m}
const local=(p,x,z)=>{const dx=x-(square.r+.9)*sin(p.phi),dz=z-square.z-(square.r+.9)*cos(p.phi);return [dx*cos(p.phi)-dz*sin(p.phi)-p.u,dx*sin(p.phi)+dz*cos(p.phi)]}
function entre(p){
 if(vraiJeu&&(passe||veiled||roomNow))return
 p.monte=a.ride?.kind;if(!vraiJeu){enterRoom(p.id);return}
 if(a.ride)dismount(a);const q=z=>{const o=devant(p.phi,p.u,z);return [o.x,o.z]};mene([q(-1.05),q(.75)],p.phi+PI,()=>enterRoom(p.id))
}
for(const s of doors){const p=portes.find(p=>p.id===s.id);if(p)s.open=()=>entre(p)}
function sort(){const r=roomNow;if(!r||passe&&vraiJeu)return;if(vraiJeu){const x=r.x+(r.sortie||0);mene([[x,r.z0+.3],[x,r.z0-.6]],0,null,3)}leaveRoom()}
function vueLibre(x,z,h,want=6){let best=0,score=-9;const w=toWorld(x,z);for(const o of [0,.35,-.35,.7,-.7,1.05,-1.05,1.4,-1.4,1.75,-1.75,2.1,-2.1,2.5,-2.5]){const q=portee(gateAngle+h+o,.16,want,w.x,ground(x,z)+1.22,w.z,14,.3),s=min(q,want)-abs(o)*.55;if(s>score){score=s;best=o}}return best}
function arrive(r){
 const z=r.z0-.35,ici=vraiJeu?z:r.z0+1.9;garderElan8(gateAngle+PI);prendreRue8(r);r.monte=portes.find(p=>p.id===r.k)?.monte;if(vraiJeu)mene([[r.x,r.z0+1.9]],PI,null);if(r.porte){r.porte.ang=vraiJeu?1.7:0;const n=lens.night,k=lens.dusk;jour.color.setRGB(mix(1,.16,n)*mix(1,1.05,k),mix(1,.2,n)*mix(1,.82,k),mix(1,.36,n)*mix(1,.68,k))}
 return {x:r.x,z:ici}
}
function ressort(r){
 const p=portes.find(q=>q.id===(r.annexe?'logis':r.k)),monte=r.monte,b=pied8((v,u=0)=>devant(p.phi,p.u+u,v),monte?-3.1:-2.7,-1.5),o=vraiJeu?devant(p.phi,p.u,.55):b,s=devant(p.phi,p.u,.4);laisser8(p.id,s.x,s.z);garderElan8(gateAngle+p.phi);p.monte=r.monte=null;p.ang=vraiJeu?1.7:0;muette=t+1.1
 if(vraiJeu)mene([[b.x,b.z]],p.phi,()=>{if(monte&&!a.ride)mountUp(a,monte)});else if(monte)mountUp(a,monte,true)
 return {x:o.x,z:o.z,h:p.phi,vue:p.phi+vueLibre(b.x,b.z,p.phi)}
}
let quitteX=0,quitteZ=0
const seul=(x,z)=>!folk.some(n=>!n.absent&&hypot(n.x-x,n.z-z)<n.r+gabaritJoueur)
function pousse(d){
 const bouge=hypot(here.x-quitteX,here.z-quitteZ);quitteX=here.x;quitteZ=here.z;tenirElan8();if(quitte8)sas8(d)
 if(passe){
  passe.t+=d;const [x,z]=passe.points[0],L=hypot(here.x-x,here.z-z);if(L<.12||passe.t>2.4){passe.points.shift();if(!passe.points.length){const f=passe.fin;passe=null;f?.()}}
  else if(!passe.fin&&passe.t>.55&&ordre8())passe=null
 }
 if(roomNow){
  const r=roomNow,p=r.porte;if(p){const but=passe||here.z<r.z0+2.1&&abs(here.x-r.x)<1.3?1.7:0;if(but&&!p.but&&p.ang<.06&&!passe&&perimee8(r))prendreRue8(r);p.but=but}
  if(p&&!passe&&!veiled&&!r.annexe&&sas9?.q!==p){if(here.z<r.z0+.02)sort();else{
   const va=manche8(),L=hypot(here.x-r.x,here.z-r.z0+.3);if(va.strength<.3||L>1.9||abs(here.x-r.x)>p.w/2+.3||cos(angleDiff(va.dir-gateAngle,atan2(here.x-r.x,here.z-r.z0+.3)))<.8){p.attente=0;p.pres=9}
   else if(L<(p.pres??9)-.05){p.pres=L;p.attente=0}else if((p.attente+=d)>.6){p.attente=0;p.pres=9;sort()}}}
 }else for(const p of portes){
  const [u,v]=local(p,here.x,here.z),proche=abs(u)<1.5&&v>-2.7&&v<2,dedans=folk.some(n=>n.dedans&&p.id==='taverne'&&!n.absent);p.but=proche||dedans?1.7:0
  if(sheet||speech||pastime||veiled||passe||t<muette||quitte8?.id===p.id||v>2||v<(a.ride?-3.5:-3.1)||abs(u)>(a.ride?3:2.6))continue
  const va=manche8(),vers=va.strength?cos(angleDiff(va.dir-gateAngle,p.phi+PI)):0;if(quitte8&&(abs(u)>.7||vers<.9))continue
  {const o=devant(p.phi,p.u,1.1),L=hypot(here.x-o.x,here.z-o.z),veut=!a.ride&&va.strength>.3&&L<3.65&&cos(angleDiff(va.dir-gateAngle,atan2(here.x-o.x,here.z-o.z)))>.82
   if(!veut){p.attente=max(0,(p.attente||0)-2*d);if(!p.attente)p.pres=9}
   else if(L<(p.pres??9)-.05){p.pres=L;p.attente=0}
   else if((p.attente=(p.attente||0)+d)>.8){p.attente=0;p.pres=9;p.monte=null;enterRoom(p.id);return}}
  if(!a.ride&&vers>.35&&abs(u)>.4&&v<-.6&&bouge<va.strength*2*d){for(const [du,dv] of [[(u>0?-4:4)*d,-2*d],[(u>0?-1.5:1.5)*d,-6*d],[0,-7*d]]){const q=devant(p.phi,p.u+u+du,max(v<-1.5?-2.75:-1.5,v+dv)),w=toWorld(q.x,q.z);if(enfonce(q.x,q.z,.4)<.03&&placeLibre(q.x,q.z,.3,null,true)&&seul(q.x,q.z)){a.x=w.x;a.z=w.z;here=q;break}}continue}
  if(vers<.45||!a.ride&&(abs(u)>.75||v<-2.3))continue
  if(a.ride){const o=devant(p.phi,p.u,.6);if((abs(u)<1.95&&v>-2.4||bouge<d*1.2)&&cos(angleDiff(va.dir-gateAngle,atan2(here.x-o.x,here.z-o.z)))>.88)entre(p);continue}
  const k=1-Math.exp(-d*6.5),q=devant(p.phi,p.u+u*(1-k),v),w=toWorld(q.x,q.z);if((placeLibre(q.x,q.z,.3,null,true)||abs(u)<.3)&&seul(q.x,q.z)){a.x=w.x;a.z=w.z;here=q}
  if(v>.4){p.monte=null;if(vraiJeu){const o=devant(p.phi,p.u,.88);mene([[o.x,o.z]],p.phi+PI,null,2.6)}enterRoom(p.id)}
 }
 for(const p of [...portes,...Object.values(rooms).map(r=>r.porte)])if(p?.pivot){if(p.but>.5&&p.ang<.08&&!p.bruit){p.bruit=true;if(p.salle===roomNow||!p.salle&&!roomNow)foley(320,150,.28,.05)}if(!p.but&&p.ang<.05)p.bruit=false;p.ang+=(p.but-p.ang)*(1-Math.exp(-d*(p.but?7:3.2)));p.pivot.rotation.y=-p.ang}
}
function cadre(X,Z){if(roomNow)return [X,Z];const q=toTown(X,Z);for(const p of portes){const [u,v]=local(p,q.x,q.z);if(abs(u)<.75&&v>-1.15&&v<1.6){const o=devant(p.phi,p.u+u,-1.15),w=toWorld(o.x,o.z);return [w.x,w.z]}}return [X,Z]}
{const quitte=roam.leave;roam.leave=()=>{quitte();passe=quitte8=elan8.cap=null;muette=0}}
//@@ statue.js
'use strict'
const marbre={normales:true,image:true,sommets:6804,triangles:11998,unite:0.0011,donnees:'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AgABAwAGAwAHAQACAAICAQADAQAFBwEBBwABCAADAgAEAQAFAQgBAAkBAAoKAQABAgABAwABBAUFAAIGAAICAQACCAEICQEBCQoBCgACAQABAgACAQABAgACAQABAAQBAAUBAgABAwACAQADAQABBQQBAg0CDw0NCwEHAAcHAQAIAQACAAICAQABAgACAQABAgACAQACAAICAQABBQMBAAYBAgAEAQMEAAIBAAMBBAMEAQABAgABAwABBAUBBQAGAAICAQABAgADAAICAQABAgAQAQMQAwABBAcBBw0BDRECEQADAQQEAQAFAQABAgACAQABAgABAwABAAMDAQA1AQI1AkYCRUYCA0U/NUY1NAEBNAACAQUFAQYBCAYBEAgPCBAPDQgQAQACNgEBNgA3NgEBNgABNwA4AAICAQABAAQFBAEFAQAHBgEHAQACAAICAQACAAICAQABAgADAAICAQABAgABAwAEAAIBBQgBCAoBCgALDQEBDQAPAQ4BDwABEAABERIEAwAFAQYGAQABAAgJCAEJAQABAAsMCwEMAQABAgADBAEBBAABAAMDAQAEAQAFAQAGAQcHAQABAgABAwAEAAICAQAEAwEBAAUFAQYBAAcOBwEOARoBGxoBAhsbAgABAwQEAAIBAAMDAQAfBAEBIR8BACICAwEBAwABBAABBQYBBgABBwABCAABCQ0NDgEOAAICAQACAAICAQABAgABAwAEBgEBBgAHAAICAQAcAQICGxwCFxsXAgkDAQAEAQABBgUHBgEHAQACAAICAQACAAICAQABAgABAwABBAYBAAMDAQQEAQABAgABAwABBAUDAgADAAIFAgABAwABAAMBAAQBCQQBAAoKAQ4OAQADAQIBAwAEAAICAQACHQEWAR0BFgABFwABGAAZFwECAAQEAQABAgACAQADAQABAgACAQADAQABAgABAwABBAABBQACAQADAQABAgAWAgEWBQIWBgUWFQYVBwYVAAgIAQkJAQwBAA0XAQIXFQEVFAEUEAENARCDAgAAAoUCAAGGAgABhwIAAYgChwLyAQGHAocChQLyAQHyAQDyAQHzAQHyAQABAwIEAwEBAAX0AQECBQEAAQcGAQAICAEKAQAL2wrRCgDcCtoK0grSCtAKAQHQCt0KAd0K3AoAAAACAwGqBawFAOsbshvsGwAAAAMBAr0niie+J+ch5QXoIeUF9yHoIYQbgxsAhRsBpwIAAAADAQIAAAABAgMAAAACAwGyBLEE4wKxBK8E4wKvBADkAuMC5AIB4wIBqgQBqwSqBKwEqwQBsASsBAGvBKwEsASqBKkE4wIAAAABAgMAAAABAgMAAAABAgP9BPcE/gT2BP4E9wT8BPcE/QT1BOoE9gT1BPQE6gTqBPQEAPUE9AQB8wQB9ATrBAHzBOsE8wTyBNcc2BzPHAAAAAIDAQAAAAECAwAAAAIDAQAAAAECAwAAAAIDAQAAAAECAwAAAAMBAoYrhCyFK4kshSuELIksiCyFK4sr3iqGKwAAAAECAwAAAAMBAgAAAAMBAgAAAAECA9wh3SHVIfMF8AWRBfUF8wWRBfUFkQX2BQAAAAMAAwQAAgEDAgAAAAMBAgAAAAMBAvoBAP8BAAAAAQIDAAAAAgMBAAAAAQIDAAAAAQIDliuYKwCZK5orAQGaK40rAY0rlyuNK5QrlyueK6IrAKErAaMrpSsBoSulK6EsAaAsAaEsnysBoCwAAAACAwEAAAADAQIAAAADAQKIA5EPkg/UC9UL5AvVC+AL5AvVC/gL4Av4C/oL4AvcC/gL1QvcC9sL+AvbC9cL+Av4C9cL1gv/C/gL1gvXC9sL3QrbC9oL3QraC4UM3QraC+AKhQzXC90K0AuDDNAL3QrdCoEMgwzdCoQMgQwAAAABAgMAAAABAgPmBOUE6wTrBOoE5gTmBOoE5wTnBOoE6QQAAAABAgP0BQD0BfUFAAICAQABAgABA/8F/wUD/gUD+AX+BYEGAf8FAYEGAAGCBoMGAgEAAwEEih2jD4sdow+KHQABix0Aix0BjB2LHYgdAQGIHQICiB0AAAAAAgMBAAAAAgMBAAAAAQIDAAAAAgMBsgGNAQCxAY4BswGOAbEBowEAAAADAQIAAAACAwEAAAACAwEAAAADAQIAAAACAwEAAAABAgPHHcEduR3HHQDCHQHHHcIdxx0ByB2ZC5gLyCuZC8grigrIK8QrigqKCsQriwrEK4wKiwrDK4wKxCvDK54sjAqMCp4sAJ8soCwBAaAsjQqLCvkJmguLCooK+QmdApwCAAGdAgABngKdAgGdAgCdAgGeApsCAZ0CiwIBmwKLAoMCAQGDAgABhAKCAgGCAoACAgGAAgMCgAKAAgAEAd8BBATfAQAB4AHbAdsB4AEAAeEB4AEB4AHfAQHfAQDgAd8BAQHfAQIC3wHeAd4B3QECA90B2wHDAQPbAcMB2wHCAcIB2wHZAcIB2QHBAcEB2QG9Ab0B2QHYAQPDAfEB8QHDAQDzAQTyAfMBAAWrAqcCAAGoAgAMAakCiAehA4kHkALIAgCHA4wDAAGNA4wDiQMBjAOJA4gDAY4ClgKVAokCCooCiQLoAQrdBZAIrwEKNUAhUCQiBlQfRmcgPWlkbzoHPkUZjgEEWDkAYpsBfQtRODYXQn1+lgGSAUFjBz4YhQIJXBpCVjpECAc/CywGDQ0fHA8HIw4dJTw6EnUzCmB6EAFgOkwGHTEINE0eBE9XUx82YShKXAIKMEIFJlwlAAMWKmk6ExMFOwsiQwsPNUYWGyMuJnAhSx4xGGUOFzEbJIIBJSEQHAdvURtOTwxud6EBPAVAIgZ3OREdV4MBCAxBNBIPLiAMKxlKRxhgD1oMLj8lJ2ItGz9XGiQYNSIWAwwbBxgKBBITAg8YCQEdCBoAA0MFBiEbJCgKGwwCB68DgAOyAhCZCcQBE5sBWQEfUm4ejwJFlgFIOio9FgO+AYYBBwgZAySjAQNMJxKIARUfOG4WhgEpFxYmnwFSNQFzHwatAf4BET9/EeICkgEglAGEAg/bAhUBhwO3Ag2lAgIgMRGiAUJSBlEEBlJQBFhxAAGLAQABUj4mXwMQXgAeCAdCEAk6QCFaFgKwAQEgB1cDsQGBARw6Sga2AQ85CBQLYIoBBEmLARhadC5LiAFBngFkADyJAQCjAzYCBywBfQQAURYC2wGOAQcRXwZB9gFmfBhnKHAEggEFA0IaAHp6BNQChQIDaqMBBaIBXRJxUgh2dTFw9AEqCUQTKgcgApEBKokBHB0xLhwpUBotGyg4bEsEPDk+GzQlGAI2xQEUOE4EKU4FJcsBJiYdFx2kA2cFjQEQkwEGHA0gCDJSBFAiBQ0/EFGIASMOPAALLCMPR50BIqoBCOsBDUYiG1IaQyYQngEmIxaHARFHBt0BCWVBABucAf8DCPsB5gMBggPhAgRZ2wEImgSyAhdhGiAGeRBILYoBEN0CowEgf2wRUHsG5QG6AVN8DiA8ThoNA5EBQQg0Ozs1SQEeBwV1QQYkCXMOJW4GFwhfJA4sHAgoEghnBwETEgBOBwA7Fgo6fCxLUjFkQxg43wKcC9UDDARxE1MuVCiNATVvnAE0CSoqGxI6CSwfLANfBgMCPjhoNyxLjgEFViEiAigMhwEGgQFONlw5QGVCKiAjA5UBM1MnTEl1cDMdPiYPAR8iUAMwN20FQwkPCgImIDcIASAaJTUjGh9qLwcWJiQGVwdCBBUpCSMAMgczJA4pDx5ZN5cBEBUqTxKGARgQHAdCSWwFEg41UFsdMhcVHhQAAABl0QniBAiLAZcBBwKaATAPcxwMWhcwEQGSAQcXagMOdg06Uh8hjQISDWEaLDEoBhMFJgpIKC4+BR0ISB4yAwkcBysAPRlJHQ8/KhAvYB4kBDAERQkCBRoRHysfDzkvCzwAWIYCJpEBd7MBIIkBXjMCQTQfPh4jIDMRUxssAhFyDxFvACVAHh7YAUEexgF2GrABCw5SARCnAQUKAhMWkAEBH3wUCTGHAQ/1AgIexgEJA38gDloBD9kBClCCBB1z3wQiG3UI4AH6BGioAfYBW0VKASsMCANAG1tRSRN1FBEkARygARkeGg0FTg8jcQgTegABhwIYFXsOAkUiAYUBEAbgA0ol3wEiFG4PMCgZBcoBDwcDORhiGiBpAA9lCBFdEhOBARYTaxgmOggLYxAjmQEIDXcIOe8BCxJTJBFbDCqiAhuKAaIDQg2ZBGwTzQFGXgMTQhUdERESDyMcIwNBRg9lCSwGPhEvJgspKDktAi4EIAwmQB1YWRcSQBBIFyoxNgxuDQ8QHB0xLhwpPR45IQ09PQ45LwIYNwQ8IwguAxgJfKoBoQEyKyQw5AE8Fv4CDSWJAg8XdCsIURAPggItD2UHCDcMDPABG09LCRJUGRUAFA/ZARwcOg83swE0F2siDbcBLoEBwwFuwAH6AssBBF4VPgkAMHU0HhwyuwSKDLUCITcHLhsSAg01B3AlBkUTGCkcAFILAyoVDp0BBQ8IMAsLRhYDAA4VNCgDeQIBcANcTi8YAgcxPxMAChJKDgsyGxAiHCIOAFBbtgEgpQEPdiSIARJnKTkNNQkBGxEHGRcFMQsFHwQlOQYdKxFKpAEQO5cBCQYNMR4AHjcDFgRoKxU1DhBEIjUZKCEMG2RwFggXTTJjFAA3CAEqAwkrAwsfCgMHBQMGGhkjDyxqIAecASwREBoCUmxXEwEBJTUJQScLTxIIBwwEQC9AKi8LSTo3XVEsEDwYRiwORCoGKgstNUkJkQEPHiQHDSnkAQfwATE4Eh0CDSMADxUNFjwMBFlKCw8KHoYBSQVpTgR8TQoiBBIrGAkYFwFtUgwECxFKQwUPERpwECw1U01yEioPASh9WCJ6DCJFBzdbByUnBw4hBUNAVlihAR2HAQ0PYQEnRwYkQgYlJRYgTgkdM7UBmQGdA14GH1ZTBFwDMg0lCS9qFxM4EnMyLIwBOyMpSlKPAQo0egpWHwkkdyEgYhASMCUqJz0scRUhOjsmbAIEbSkPTgcGF2EZPwEHQglHSwEXeAUxVyU2UhNFLQEEXSAWngEcOMsBvAUOA0YhGgYBBww9CCQZGgcpEl50MhqeAYQBecoBjgFRVizrAS8lAhMfCRUiBQ44MQE8HQUQCgiVAUIDJA4UGAMQJgoOUgw0HU8nhwEQFRo3TRMmElgVCmdXUTkLOwgABkAIPhIGCKcDzAPZAkpve1TZAQNEXRo2D1UPCTooFxMcBDUuDxcfG3BUDU2aAQ8zb0xNiAEvJnQ8QYMBBw0fBRmpAQE2MxhUYVpNDyA0TG8oswG8Ag8h3gFOIyrYAQwGRhQEPiIMSEQGOCEGAVIMRERQLBkfDiIfDExOBghBIhELG6gBECwlCA4XKgQmGDsqDzIDFisPggGDAZUBMxQcVlt2QF0MReQBC3bnAUBHrAEDSpsBMRqFAQsvEmUjNjAiXx8PU2ElVkMxa1IQd7kBdTxRnQEYdG5nKBZVtAGAAR4YEhASGAQ+IkRHN08LDgALCQsXCiAsRjNIGSIbHQEICwwYAAkfBAYTCws0AUM7CDwEGxsDAwIzBwI4JCAxT1lAKiwbNB+CAQwFbxoaVRMOHSURKB0aDDU1V1cGSCgxIUkTKTUKJhAZCgcJFhQBACwWHEoqEAAdGyERBDoXOxcKBjcUHUxaSh09FCIWFkoVpQE3KgkNTAppcWdO4gEfLwsJPDtuagAMNTBKIhk5E1dliwE5bB49WXMNMxg+FEE9PCYbQB4REj4cBiciFCoSABovBj0vEQ8AEQIDDREQAQUVGAUPJCwCAAAQFAQBAQoLFgIAAAIKATYqNjcCJyEDJQYWFScLIhEZJAoLEw8CBAwLIQ8MCQ0MCQoKJRkMESggJxUYIQUeMQM8MgM1BQguRQUsCx8jDicQEiQnA2RCHKABDjw2BCgWEUQcE8oDIgUxIBSTARcYBT6CATsBAgaZAe0BAHtLIw8IFzsbIgoFIiQEABQKAA4EAQ4AAhEPAisJAwsBBgkLAwkEBhUPARoLAR4MAAoKAQoAACUVAhUJIQUBIBINCAkDARsBAh0eAgAnAQcKBAMPDgoCDSYKHAABCz8NEQ0GFAEBDAYCEgwFAhYEChUAARoMBygADx4IDgsBBgMIBjsBAAIaARYCAyYKBhkBABwMBRQCBBAOBQgTAAgWBhgWICsNGhMFDSUXFRULOAEIFQcNBAEXIQsHFwEFDgkCKAYCEAgEBAoMJgIEFw8JAwUXEgMOBwsNCwUHDgUKDAUIGBECBAsBCgAMNwULSAgWhwENIS4QXiMBBBYBARUAChYLCSADDhsVARwACBEVARAJEREJCg8YAQcWAgsQAgcLAAopDQoJAg4GDgAdBBAKERYCCw0NDA4AAg8NCgsOAAENCgcTChwBFRQiDQIMCxYHCAYKCQIOAAAQBBkOCgEaFgcABAoMABkOCRgIAAwHDg4LAgELDRwCBAAKFBUYAAEACxgCDAYBCAgEBAMbAQwLEQALERYFDAINCxsBERwNCBQAFgYADgULBA0AGwUBDRsCDwIHEhMDDRMHDgwIAhQGChUJAAMbBBIMCAAVAQoKBAITBRMBBRUUDwcDBRQXBhgLBBIOCAESCg4BCQcbASkRAQ4PCh8JCB4PFBQcFRweAQslFBAYAwQFCAgTAAAkBgEMDwIkCQ0NCwsYAAsCCA8OABgGDQwDBBQDFgQdBAIQCgkgDgYQBQIPEgIpCQAZAyoSJg06BCMGGw8WAQEKHRUOBgMMDggKARYADAsOCwEBCREJbQ0ICwoGBBE2CBkFCQIKCg4SDBkAABkCDhQCDBgCAREMCA0aCBcoEioeDhYPAxNWKixTHQ8jFwstESYADhMHDQcFGQYLCxoJAggLAQYMDBMYAA4CCg4BAhgXBAcNDxgAEAwJAAEWAwsKCgcQBhQACgIEDQAICgwLBAUEBAUJEwwVCwIWCgoFBAAMBAEsIw41LAMDAAcOCAILBA0QAAAIAwIKBBQZAA4DCQYeGQUOCTQEFhUbBgcbFBUFAAsWBAMACA4NBA8JDwgVASABGB0LCyAGGBQEBhUmBRABCgAEAAEBCQQQDAcNAxESAwoTDQ8BAAMKBw8QAAYBBQYODAkHAg0DCwYIAx4lAgwLAhAMAAMPChIGBhwCJAQMFghWMQYvTgdaSABLO5EBXEuKATTQAZcBIH8VO00tAhczUEAAMSMdAQsMNDQKBwgIC2cEPQwvCgUgLQo3CgpJngF6QBxCQypUSh9fCAAEABEDdA0gd0yEAXghAIEBLGi8ATcB+wEikgHIAU9EWgkbLJUBfE0GOmmSAUFfFQ5qe2ZsAg2nAQVITwEDC35zDZYBtQEESZwBCnN+CmkwOwMAC7QBcZQB2wF2AS4EbichVBArlgEViQGHATCGAW4QnQE0FQAEKxkKNmMRASMyCxUEF+UBJQgCRYYBsAElBF0BFF2lATZFGA0BCSANBwcJKxADDBMBCwECNgQECAUBEQkCBQELHBMVBAIEFRIcIBcNEAAbAwQcDxABdQwzjAEICQQjLXQ7EGslbxEkGi0BGzlaRBxnVzZBK0AVGC4PFiYMIk8ZTw0PCA0bFgEFDAkADCsDAg4EDBICDBQCCAUKBjsoEzoBKiolBAYDBQ8FKRMBBwIBCwgCDBoLCBgUHgQLBQEHBQoAAQsMATIrEgQOEAwADAMGBw0GBAIDBQwCCgMJAQAQCgsbFwkSARYjDAICDg0BAAsFAwwFDicAIxYXDBQbDA0MCw4VAgAFJRAXNAIICBgSHAJWGjAOQAsAPQQkER4dUhIMigEaEAoEIh+jAQXJATELMxAADx4ADh0AGwELAA4LAwEMBAYBDgwRBAoDBZkHzwTSAiMEFDoAFC4XYW/ZCCcSCkoJEH9EVo4BCQ5hOgzUAQFIiwESHHMZNWURIwc9X0oCAycmIVAuNocBOQIVCB4ONAdHNFAKERw6HwgsJD4iBCJ+EAuAAQk/QAogC2YQdD1dGTEQMwRxRDQRRlxiDAdsM2ZLYgUZChVfGiMHD0ttA18LLUgCIUUWUSpcAWUzUx8POiwZTB8sQysGJRAgCRQcABQeCCVrrQEoZCsUBUogXjUdRUMYJlsiOGweUkQJL40BBCsxBDdLRhhFNR0OQU8gQxAVgAEQhQE1GRgwByhoXgQRQyMCAAkNDCsREAQMCA5BPlJKCCUQOzckOgwVORUMBAcSGgYQKhQAGRMOCAAEFA4HDAoFCgwVDQQJCQAfABonCRwdIBg5CVSMAQmPARgWARoAAwoAHxIJBRALBQ4KARgJAScFASgNDQ0rFxocDgEWBgItEwoKAwQXBRMBABcEAQALCxsODA0EDhsDAQQPCzoJAiUCEiUCAAUICQUMDhQIBiUJBgIJCQoLAjQDIhMBChAOAhEBDgUDAwkGDAETCwkBAAUBCgQaEAsCCgoGBgkIBA0ZYRABAA0OBAsCDA0NAAwMDj4mGRANCQcMBQUMEAoACxYVAAIYDAkDB+MC4AuKBBBCAyEbCSIxJwJo9gEhHQ5iOJQBCxMwKhgASBQgaowBP2UnFVRwZY0BWVcvlwF0pAERqQQiGycaBxMHCwEaAA0WDgMBDQcOAgASDAEBDQkZAw0dBQYoAA8RDQIQCQ8fAQwMKw06ARMfAQoCDQAaAgBADDonAhwhAQ4WAAEMCwQQDA8UAgsaAgAHEQ4zCxIRAgARBw0QCQsHDwsdEhYIHRceGQkrCwQLEAYFHBIADgwZGQYGExMQAQkMCQQLAAgNAAoMKQcYAwkMIgUJDAQUAQ8GCwwODAYDCQgMDAAmAQ0LAAkLIgQEGg4YGwUIHQEBCRALCgEHBwwIFQIKGwsQDgYVKQAUCA4MCgYAHAcAIAEJAwkCDAcAEgAPHgQWFwIOBQ8FFAIREgoTDAoDBwMLDAYyCgkOIQ0OJQsaOgwhHBICDAQwAAMYVSEYAgQFKQkSFgoCRQ0GHA4MOw8KCA4QGwAVBw0PHAklKAoOEwcAFyEQBQoFEREVAQkKDwQfBwUUAwYcARAbCwUdAAASCxAXAgISCx4fCAARAQ4uEQMrAQwXJgcXMQ4gGwhVCQAIHwpGBQYVFwgyJxAmFg0rLg0ALA8OGAkAHQQOCAsHGwAECQoFABcOFQAHGAsHFAwIFAIMDgAFAw0UDg4LAQoaCAseBgwXDAkeAAwgFQwVCw0WGQ4OBAgLIwYKBQoQJAkSPg0mPwwWHw5LEwgrEQIFIQ5AIAMXHwwmDAILCwIQAAEZBQ0XAAInAgEcBw8iAAggAAgKDAoOCwADFxQmJA8fAAkSDBoYAAoBCg8VDhMjFw5CKhUKDxIUJBElAg0AGAkcGAQQEQwcAhIEFwwSIgoPEhMPDg0hFBEbAQkFHQEZCwEpTgk6BA4PBgExBgspCg0BEQIHEwQdBw0RAiMUChISDhIPBicEEgQuCjoNDg4QCQoWCwIKCQ0gAAoJDBAdDAQQAgQJCgcRBAQRBAMLAAsREg0LKgIDIA0GAQ4KIRACGQMKEAYCDwYMAAkLCwYMAAYOCBViLRILDAYiAwEJHw8wJRILUAwMFA4gLxIFPRldMiXVBY0P/gY4DgU7vgJZZrYCxQIgYFsuWhEMCFcjU1wwPjwVARwPSRJOQiA1UyN2KnACMRAQHAMNFgIKCQoBGAcQEQUBAAQ8GCo3FSsLCgsECgGEAQIyhQEzGSIVNIQBISBRUQxcGR4rWxZtgAEzYwlBYFNYLwIwRbIBvQE6ZAYiBAs9swFRSBRajAFNE3cDXVAlVWCmAZIC8QP4At8CN3EGjAIihQIoTSMbCy8sERg4MgktAysPNQ0BCwsJDwASDAsMEAIFCAwaFxMbCQUHBxANDwUMCgWNAukFtAIELR8IB0IWWB0bJSQWOzQFPg0UMzYUKwMEKjgaKQFcAkgOUCAoTScyRgtPMhpbAx0pCkkFGER2DUJ2CD8JFTUzOFhZDghFA1kcEE48Hi5KHREMHAYVYgpbAQU0HgBLARs5FUMWGhcwRBlUBC5MTzwWMGUSrAF4Wz4YQ2wVSecBrwEoiAJKJ40CtwExChQSKS8PdSgiIicyWkkCXwE7JYABEQBMDzwrBSgaDjQuEDsiIisROzZrFmmEAQ4VEAVLCSIHYjEVTx4NZwEiDxBiU2ggXwQWEwVaAEQcFAGfAQwxDwUHWThoAUY/Hx9WCj4BEpABFFpzLwauAUoOtQFVDMABNxUuFmEJCxsFUABdURlGUgd5ExlYCRU1CQhhBDugARQLmQEZOygBBjMGBR0OUhUjTwEKWhULLyMTLQMEXisRFQsRSQ4JSjMVTR4rPkVFPUQRRjcnB1wMPAlKKhtJJ0YcLAQWCR1UCBkdEDw7CSATGzoOCi4DGRQBMCAoBG84HCsQDwBGEwonAzk6OwEmAGQUYhqfASBtZaoPBiJtLwwvCQwoEQEOAggUCwEPLwMfDAAfMgIlCgAdDAIHCQIXEgIdDgIDBwIjFwQADRonACgDHwwXCAALCAwIBgAHDQYADAQOCAANCgYBAwMFDQsFARojChYADQsOAQsMAQwAEAsEBRgDCQALEAwACwoEDwMaERcMDBMDGgMmERYAFQ00CB4DFQgnAwwlBhgfCgUbHhUCDgMLBxABBQAJCAoABQIMDgAEDRYOERYcGREUCUIjFDwdDDAAC0UFARoFCzUACCIbEjIEByAYEwQKBAsOCiAYCQ0jAQ4LAAIMBSAPDDEpIjoBCCAKASQBECcDATEAGlEJIysEABUFChkGACckFSYACx0OAxcACgcMFDQKFR4JBC0DBMMC8ANgDAUKBgYNDQACEAkDCgg5AxoEAQEZFA4KABEDDAYHDAgLAAcABAwBAQAJBQ0EBRAKCh4IDgAFCREAAgUHBwYGChQDBAsFCAwDBAUHBgcCAwoKCw8FBwMECgACCgkLBwgBBQEIAAkEAgIDCSEGFiIPCCELBhgAEAYJBw4KEwcMAgIBBQACBAAJCQ8GAw4GDhQDDgABAwIFAhUJDBgAABkLChIMAgUJAAgAABIEAgsGCQ4CEgEPBgcFCwMGBgUCDgoBCwIMCwIMDQcACwQMAwIDFgQGEwIgCAgKNgIpDgkNFwAOBgMfBgkPDAgBCwYFAAUFCgYABAsGARUFFAEJCAgDBRUJAS4cGgAN0wGTDKYBAQAAAAAANqoLJwYaARwLHRAMCysGJAcBDw8IBgsOCwIIEAoCKQANDAwAAAAECwwECwAHDgIMAhkNFiQCIwUQCwEkHRQbEgALDBgaGREYExEOBRQKCQQMABAPABAfHAULCgIACgcLCwQHCwMJDAEGDAYLAAQJAwsLDggDFRgODQw7DQwMBQALAQIADA0NAA0CAhssGCEjFhAaCQsLDAkPCgcXABwhFxoOEwwOBQAPAggQBAcCjAEGEAgGBQQAFAgEBQcIAQkTGQwDBAQAIQUWDBkIOA4YISUHLQMaFhEFFQAEFBsBGwEAFRQIEREBFgcDOgsHABgEDggEAxIDCAwIHAQLGhYZFxALAgcICgAPJYMBAw6QAQgMAAcMDAwDAAEECw4BAAAOCAsACAsLDAMLDwQXowEMMJoBDgENAAwMBwMGBgYIAgEHDAIDAQYNEAYGAw8FBQcABQALCgwACwAIAhuLARQYVgcRYQ0FAQ4QBwwDAwwUcAYRDA4MDwwJAgYQCxUEAA8RXQAKCQ4FABQQXBQEAA4NACEBZV0mMBUDBgISBxQKCAwLCRcYDAMMCgcLBwgLCxAsAxMaFRUCAAAMAhYACxgBAhwKBxMQARAAByYFAhcQAxgOAwoWCBgEDBwOAQhMNi4UCKgBAhOnAVs1Ng4AOgYAMgMALgMCCQEBGAQJIwgBIQAAcQcAQAMLRQ0BHAUFPAADMwsELQAAEAsIkAEYB0IZFBkOCw4MAh4LAhQJCiYDAkMdFiMBABQBChUIABwgGCAnDQAJByICAA0BCgQmGCYyMA5DIx4UHhwfASkXJwkFCQ0MDQAFDAsKABMDCywaExESDQwMABgLBAYLCgwMAJEBNBkLBg5NARmSAR8MMSAWI1hAMRscCDQRPzscAlgwoQEtDgERAgIJCQ0OAwUyUhIeEgAAAr0BnRN1PS0pBMAH2AUCUhMQYhMehAETC1IhDBQObFocE4kBJDXdA4gBUrsEMiaHAi4uETUvEU5WAHEVMyYjCSM9KiqQAS4rI/4BNwG0BTUmKRYK1QU4RqMBlAEoAj4qKA43qAFXC/YDPzrLA046xwE6LyEaBjMSPDQZEi8PTgUlESQGJDcjNhpXCisINA4PERYjPgJEFCcyLjxCCCsSCgSHATsZSww2ICMLQyUYLSMVCQgzDSYJFmMSYCcaAzQcMx0OIhcWICMGJEEbAFAjPEdGITIUH3wpfxK2ASsv7AEZPRIUNQ9Sf48BYFiABakBMokDKAFLEAyQASsBOAMBHBEVchcaBgYEbwgSbB8ckQEOF5oBCxaSAQkhMQ8AWSItXhAbEBARLAQQIwBbNhgxCQIvISEGIwhe3QbkATAQBBQVBkkVBa0D0gnBAw+UBoMDGgEdBAUJCh4DDBIJDA4JEBAPEQQSAQEVGfkRoQENeDHOARYOZS+aAiACKhYEPj4RkQPRATsPtAEGEC9xGsIBngE35AFomgFMWTsHAnxEDGwfADgVASY6PosBKwZFjgE1dyUkmgFMFQpSISuDARVzbQQdcSAZIx8zVQwDNVUNQVUG3gEALJYBCRYAGSSZAg7sAoUBC6sDYLABP/ABZHrvBMgG6gIHPhgDFagBBhcUACcEahqmAQMlEjwkGmAAKghLBg1ga1kMRYEBBwlEGl0AGJ0BIxZ1ZAMMIwhZkAEEDBUETVFVHkgUITcxCmYyFQEJCSgKAAMaABQ0A24NACoMAloHGBsFUj9IOeUBCCBRCjI/FhYwHAszDBgpI1AHTTYDG6QBcAPMAWwZIBUAFBEsBFEgJyMOFyUVMScWywElIlYDFnEaGoMBCjo0ABheJxsEBgBYFENABkAeGD80YAVYXRGJAR0ICUIrUDxUWkZJAmlmCQoAAjEMRyoJSBYKACMkDTESPzUCnwEgAoABBU4PD2uLAREFOSA8JSgCHQ0+ABsfOGg6bTeZATVEcAVqggJePfUBXRQlQzlRBAIrG1JgFgOPAU8RJQhAHgI+BS0KXhotHiodEgs2rgFqDh0THDExOgwZL/sBNV5eFBBdDwPwAUAo6QFNEpoBUB2GAUARBDEbUQUbaC4GkgFcDxYnD6cBMS8dMSiqAYwBgQJDRg0lCRMJEjaSATRNEEMkGCInGBRV1QMoYi3TARJECGnYA5QDAAAGAQADEhIhUNEBcgE6C0czJG58H1EPB5QBBiJbClcIB0Y9owECLCoBAToLKzgDJU4bAAACAAEBQI0JgwQBrAF+VCdJL3UpVAsCNlIoJn0aJEwmK4sBVCp0UmGFASESrAF4C9MBbygKXwshWRN8OR4YCiAlPAAtWJ0CqgfgAQU5Dwy0A1YIAhABBRcAsAHdAwwOFQ0OCgAcDRYQGRUYEAMZDAEmAQEQCwYmCRwVFxNCDCwdIQwDAwgaAgMIhAEDEwEBFXUAAoIBAhYMBA0JCgkLAScAGgwdCz0ODRkUCkURCQwWABcFDAcNCwINBhUMBg0QCBIdCiARAUYKA3cMABcOBwwPAwoOAwIlBg0DDSYRCwwCACwXC04RACIJBg4CBg8MAAkNAA8ABBsUAzZYAR5fAg16CA8NADsCAC8FARJXAhcKAhMOABUIAgpMC057AgwBO6oBGiI8FwoICxGfB+gEPkFMBAwGBgsDBwIAFgoAZfgDZwIDAwECFwAAiAEAAAEAAAADDFcEBBACBwsChQexAwQrMSoiOBgEJxQxUwsTTTQJDiAoQiceGig9Vw4MARYYDAkNCwoHBwQYAQYQAQIMFgsFJBEkFBwFOQcUAB8SJCQHKTsZVAtGDAcnGhEMIGYpqwEEEQUADwsDMBoERxsKFAIMGQUGGgQGFwUCEwgMAgIAFgcADAcADAD9AYQH8AQCAhQCBQUFEBgEBgoCBQQFDGoEAAIAAAEBDEsCABQCAREWzQfRAwI3KgxoMRgEJ1wnUSceGkZxBzAuJzIbAAQkERINAgUACRwZFAASCRARAhgFDAsbFCMBBDw9Ogo6NxoWEUYCDhMSETMDBRUBCRgWARQIADIFDmoFLlEiMTEDCw8FBwMeASIQBjoPFjY6GkchIzUeCQ8hBw0YAAYJCwksFg8XCQUACxkIDAEaDCkfCwgBCRsSEgEdBwgACUUWHhoUAisuKkoVIT4IAH4QHBwKL8sCARY/BTQGCywGOTckAhMSIxNCAhUsCQkCFQI1BAoXEQxKBReNAoYBuAEwAwER9gWUAxUgAzsMFCQEGRAJ8QFSPw5hZKICAAUJAAYHAABkAAAAAAACCwxPBAAHAwAJCgw2BAMFAQYDA2OLAwkMJx5DFj4IQQITLDJGBAkdH1grN5IBBxdtLhKDARowFTAUFTshlgI3XbsCXl4WIDAjOQcQODw0HQ8/GxQHVoADAAkHAQgFCQwOBAAFAwAJCgAcBAMDAQYDAgoaARoeAwUBBA4KABoaBQEBEvkErwQAAAsBAAoBwASGBAYDAwEGAQANPgAAAgAAAQEWLwICAQAADgAwMgAJDQAUDAC4AvkEAAABAA4AKOMJJi8EAgjIBvgDAAIIGAMcDQI4AgAAAAECAQ4MBAEBAQQAAQNHBAIBAQAOAA4OAgEAAQENCxwaAA0PBgACBgAEAgIKAwMABA4KAQgAAQkCAAwMBAADAQ4CA9wChwUEDwAAFgECBQYIpQOQBQICAAAAAgIOCgEDAgECAQIMNwICCgMDAAIOBAICCAMDAAQOCAEIAgEJAgkiDhATAw8MBwoMFgIJAQIMADDoAfUFDhUHHzEYFhEXDDIDBAoJEBcCCREAFU0CICwNDAoBCh4OAAsFDAwBCQ4LEgUBAhoRIwoIBRMSCAsIFzwTOg0VDAoAFBcEBRsOCx0cGA4JDAsGGw0FFgAFGAwADQ4OBgwJAiIVEwIFExAGEAgMCxIACwEJCQ0RHCQcDBUECg0FAhEJU78HqAYOuAEvAoMBGjIZGyQUAwoxDE5HcgFsFXJlAh9YF0keACsAGQ82JSw0GAYJHiZTECoHCRhIKwIRHAZJBhYbBx5iNRJDDhQvBxoyEQhcDxa3Ai4XSQZ3sAE+WPkEUnAbcS4EBgDtASaZATaYAUGAB78B+QL7ApMFWi8ASjFAtAEbdAIQUTowVTwiF4YBREQRWj08F6wBFUI1AQUUCxxUCwhXFB0BMyxHPQxJHgwjVBmIARwdSCRXIEVUcB5LFlRldwcafzNcGgseSSZVMTJXDTZDrAEeMHEbHl8lAi8mCFQyP3YFG1ojDKIBSwEAGg1KJCxFM0QWUR9yNjJtGhQbLlMKOCmRATlmBFNKjAExAjIoHjcmCXkwR4MBDw5vDx4IJ0RoBxBHAQ4uCRIpKxwVDkU1VC8wKyVZXjcwRy2fAUcRBBdYOlUHRwwvFxUqDgEPDQsGDgwVGQsOAAsFDQMMChcAEQILCxsGBQAKEAsBCRsGAA4KCg8GAgkVCwENCxQDASgGAgQEGScDF0IMAA4DDAgGAQsOBBYACgoNAQAMEg4DAQAHBRELAQkJLBIIJRICAw4MEAMCECMMExUCER0CCwQFCRcCAxsNCxMLAAQMAQ8LBxUJABADOgEGDgkLBwUURQcNAwoaDg4EBAsIAgoBDhQAAAUSDBwPDRIGDiMyGA0TDQcNCwwqHAoGCioFARQbCwAXDRIABgUMBwAMBAMIFA4QEBsOAiMBBxAMAhYAChALAgIKBgEOAQwHDAMGEAYFAxIDAQARCwYHAwwEEgkWDBIACgIZEyhJFwIBDQUFCT4bGAUQCAxUUFsUKwcEAggBDAU+JEgCOh9CHlshTwoCEwgRACtUJioHFnEQJwoJBSMIARIAB7IBNGYOQQgIIgMoGEBlBhYVaENTCy3nAQEZ7AEwJACYARQwBzQDhwFFCA8RMBZKFkgEGDUECikJBg8wCXtIQDhWDj4iFCxrPxA1EwAdA0AgY7oBDk5TBzhbEBAXDSAGjgFJjAFBHXwYCTAUW0YRUhREN6kC6QFgzgLEASgdIYcFkwaBAQAAAAAAABSEB/YEHwYdAAcHdvoExQYpBAMUAgAQCgcGDAIBGhAOAgAWAgAGAAkOEw8VCQAoAAIiCQhWAQYOCwoBBQ4WAQETLhoHDA4IGAoJBQoABhAqABcYGw8FOSMJDAlu/gHMAXYHOBQWJjA5FzgTCh0fTCciAE8gHyUCHR8GCyMHBEyfAYEBaAA2HBxo5wFQgwEnPkgXEigkCy2+AR+GA70E2w2rAwABAgACAQAkGAAAAAAAAgCKBvYDDARAOxyBAUoKkgELGwYICQIsGRQADFEeC0IMAAQoDghMIVIVFBx9JDs1AD0yDDYOAwg+BCgIDhkzCwW2ARpAswEqJ3UJHQAAAAAAAAIMDAEAAAAAAggMMQcCAAEDAgIQCAEDBAoCAQQMzwUACwoMCuAFFw4BAAwEGPQD1QYMlQwNCgkAFWCoAQAAAAAAAgA8OgAAAAAAAgDaBuQECwYHAQIGBRAMGg8ECQ4BELgDwwUBAgoQAQsJAwQDDQsAAQ8MEQgaCRMNDwIIDgcKDggfEgAoEQsAABMcDAExGwIbhQtNAFScAQACAAAAAgAYCgAAAgABAQTGBcIEFgAgVwpJjAEoWAIBAlAxPAAJF68BfS+SAT9KeGIKtQHDATd6UQwhNxFObCr1Af4DBQwBAgICAQAAPAEAAgEBAQAQDAQBAgEBAQHTCPsGDBgTCBEFBhAFEgcJABUOEgcKDAoLAwsFBRUCAAwcBhEiBQgVAQ0RCAMhBAcSFAAeCjkmEiI4SB0fKUwcKBMdGgsGKAkmCj8NBxM7KSwPCwcBGA4LFBUAEAMADRYLDQgGBwEDCwsFBwMRDwUeDQoMAgAhBxAEAwgQAAkWHwENFQwFCxAADBYLDBEDDBEIHgEMCwYJDw4LBxIABAoNCAIMDBEEChUDAiYVCwIQAQoXDgIBAQoFEgUBBxEGAjEGDhwXFBYHBxECDAAADgwEDSACDwAGAwwCAAEPHgsCAgkGEgAMAAYPBgIKDAcOGAgVHQY7FwIBFwoDGRABAwdADQoLBRQnBQUoCRIFAAgRCxYMAAcaDBkAAg8FDg8ECAIEGRENGgAWDgYGNRcXCwYFDw0IAxQACxEKDA0CEAAECwcSDwgPAQkmHAIIYVBUAk4nAxkfAwwPCA0EDQIZABIOCgQMCQoAGC0LBwAODAsLCAQNDwYNCQgIAgcPDgENFAcWBgAQCAkAEAEACQkABg8GDA4FAgwLCwoXHwgJEgINLAkYDw4ZEAgAGhEeCRARABALAxEHDBskGwAKEAsLFBcNFwcCER4cCwcOACEVDQkQN9oBtAEABAEBAgABJhoRDCA+B28kBykWCxMaBgMRBQ0JAAwPABAHAhAGAR0CDQYoDhEOAQIBBw0gAQATEQccEhQXEgwgNBwDOyEECQESFgIIOh4JAAxuAAAvAg0TBQkNKRMYAgMHCwIVAAM0MhoYBgwcCQQVLSETAAUaCwASAAYSAAIRCwcuCgIjCQ0aBAABGQcIEggSEAoLBg4YBQIAAA0MAAwACgwcDwoPBgkCAAsCAwgaBQQRAAsADQEyAywsCwE8AGBVTXcQCCcACQcNAgIGDQONA/wGqgZYBiozCAtJ8QfxBUYIChsCDRgEBRIFBAAJEgwDFQsQEQAKAwwVBAwBDgAPCgwIBAEWEQkMExQDDhgMDQcJCgsPFgAZCgATAhAUCQMYBwwRAQ4ACwoBARcJGhQKBBgHBQUDFg0GAEY9Aw8PKxIJGw4QCgEDFQsDFwsHGhUQFAgBChEBDQ8HBwkQBw0cBQsLDAsNExggCx8dDQ8HAwsHEAASFQwSDQwDBAwMBBgaDAwPDgALHBIXBgcUCwIIFQIYEw0GCB4MEwQbAw4MAwYKBAobABERAg0ADAwfIAQGEwwQEwwBCgsTDBoOEAIiDQMUBQwGCgsKDQsDBwsQAQYMBAEBDxkJAgQKPRoOABQGLAEOOwwIFhAIJgUEHQ4SDAoQGAAGCxAFAQUVGgkIAA8XAA4GBg4JAQ4EBgINAg4OCgsKFQwOGQsBCRYJIBAIExgAEhcJFhMJFAkNDQoCEhgJAwsDCAEJBgwJCBYIBQEUDREUAQQKABwTCCAZND8bDQ0HLgoELwUVBQACIQ0LCgEGHg0DAwk7JAUmKwIPCBcCBwYUCQAQAA0JAQETBgARFhMACAAWEzQDXh80CCsdFwAUDwYaDwUEBQsADAcTEA8JBQELCAkMDQAMAwsWEwsBAwsEAAsMAwwMAgALDRYAAgIKDA0WFBsKAB0HDwEUDCAQEhgHABgEABQJCQEVCQsVDyIMAwMLBxMJFAkBBQENEA4FDgwDBAESDRoQHQAJCg4NBhAMBAUJHAsNBCQSCQ4IAQgLBA4GARMaAw0AASUJGwAOBQsACQAMDAwACwoAEAkMBREEEgEeDBUGChQIAAgMCQ4ACQIdBQodFQAMBAwOBwANAwwACAsLDAEREhIGAggWHQIOAQoLAgINCAEJDgwJCAAKAgQOCgMKDQoCDjgRIDcbGwkDB1xWFx8CCgsDAwAYAAYOChQ2Ch8fBQ8LDQoLAQALBwsAAgQNCggNACEGAwcKAw8DCw0bDREgFBkeFBwAGxARESAAGhgMCQcMAwYMGAQMARIYAQIOAxENDQcNAwUVBgMLDQAQAAYIAgkYDhYOAQsBAgsMAQ4AAAIDCCUJDwoOAwsAAREPCRANEgsFCwsCDQIRDg8AFgccDRcFGgASEQwACQoACwkMEhEABREBDAUVGCATAAUKDBIZCwMCDDIDQRANCAgCBAwJDhMYDQ8MAxgWFv8CGk8LCQYOEAYICA8BDRUOBgUQEiIICRUBDRULCwcXABQFBxoKBxUOFRoCAA8IAA8FDg0YCwcACxAeAQcCDAkhDgMNDAQPAAwmBg0SDQEcAw4CFQQMCgAADggGAQMJGQ0OGgABCwsREgAOBBAUDggFAwYNDgUDCQkPBgsCEw0MCwAUCQEREAkNGgADAAwGEgAIBAsICBgJCwAKAAwBCwINDA4EDwAPEAgKFwkVDAIADA4EDAwTAAAQEAUTAQMbBAoRARQEGgkHABIBEQQELhgYCTMCDgwuCAIECA4AAgoBAQwbDy4oCiMEEw4OGAkHDA0DBhE2LiYTMwQEGQATAQcEPCsODgcMBxkRCQYdHxYNBxEJGQAEBhUDGRIVFgQTEwUYAgEAEQMeDQkODRMKEhcLAgwNHAoCGAQMCxMAFhQLAg4MChAKBxMBCiYaBBcUGAUAFQUYDAQCEwAQAggBCw8GGAwDCggTDAMLDAoBDBAYCQUaEQMICBAFBhIRBSgYBxELBwoSDwcLAggIAQQRFQMGAwEWBAIMBAUGAwQBGAIJEgkCDA0CBA0JBRULAxUMBAEQBRIDAxkLBRkMCQEOACABDBAeEgUDDhQjCwo8DDgpCwETBRMKCQw6HjUWCwwBDRccHxQPABMPAgkKCwcYCggQCxwCChQRCgcDBA4GCQoPDgICGwwXCQoaAggHAQ8SBwoGFA0QBAMDDxIsBRgYCCsCSxoKAhMAAgsIEwwBAAkkERYjBCUHGgIALgUHEA0NEAIDCxEGEQMNAQcFFQALCgMPEQQOCQYeAA4LBxMrBQkmCxEpAAgiERUdCwQSAwUUBQIVBQAbAQoQCQIRAAQLAAUACgwFAg8EDA4HCggBBQkGBgkVDgwQAAYYAQUDGAQGEAMAGBMPBw0DFwwBBwoUEQsNAwwBDAwGIRkPAQwBCw8QHwgKBgoTAxsRDg8ELwsUBB4HDQsLFRcRCScQASIBCwkPBRsIBxgLEQsWFhYbIQEZDwIXBQgCAzYVAicICBMPAAUACCILAysAAwsABRgNBAkEDgEBAAsPBxAZFA4RGA4OCx8QEQcSBQkACg8GAgwADggGAS4ACwIMDQIDDhAMBAoFCA0CEA4OAwQOCAUIBwIBEQACBg0KCQINDwUKAgcVAwoAEhL7AcIIkAgAAAAAAAAMDAwFAAAGAAJMwgSBBxtIJCgXDRAuGCJVOSoDC1EdCA8HABQDDyQIBCoABwAFGwYPCSkLAzAJBwYhBzcUCgkOAwsFBQYVChMOBQQNChQVBzACBUQAAFcHCAkAChsBAAACDKoBFB0wAQgDGgIVAgELEgIYAQsBFAYxDwQVAgAFLwmHAtwGlAYYWQ8DDywuOxIfogEUMHIsP2sANIcBFx5BDUonGAg6J0kuLTFCKyVoESoSBSGBASM+U0I2ISYXAClpSmUq4AEKYBh+CDglBA9CAgxKVz15FwgsLC4wMg4wDC8+Y0EjR4UBHyCMASogPUQFnwE7EAgwIEcPAxE5A0ANYEMSBC8GJiIBEikGKw0SCx4WBDsIYzAIDgYkUDUOEBEXPwAIMh8uIAVFCA00IiobBxE0ATEdIwkJHBU8JQkoPgQCDxcdRQIDPC8sKTOAASoDJyYKKk0TMzwFATUhOkoKFQEIIh8IAUMGDTwSSmlWY1ITYlAJJZ8BRAwKGh07ARUCB2sKGC4kJlhMMSgmCAYLMDQwJh8jJhsvExgBLRRPKiU7GbMBBjYkNBBmUgcWJjQaDiktOS4cFjAJGRMTAyA3IgEWGTwLQScnCQEqM01RSCVYIxFVHjVJNTAxCh4ILwgSAWBcFgITBSUnBhAhIFBeClAQRy9fNjgUWhF6KAUgGoEBFwIRNiauAVk9CQwnFEkmAgwDPhVMAVNHKg4rKTBhbUktUSEaPw8ZDiYMigEcETDXAyYRAAxpRmgnUksLTx9GSx5uLTRoSEESDVI+VAIAHBAEAQkvRwYuLhQDDQoxI0QIFwA/EzcSKxUyJCMXCwc3RRQyDCYfByk9ATdLD0YQESgTAQ8OPxQZBFZTVF0ObzorECsbHikaFw4hFxwpJAsdHUI9RCcABTsBAgIsLwccFilTIjI1PVcMggEiMhIESjcAH0Y8GUwDHAtXBx1IIkZhEmkkJjpABCoOFRITECw3AiE9GkGQARKcAQ8dLCYNFAoaIwEqL04HBU9BCQYQFURWC0VfKwc5IAIRHT4cGy8dEwg1FHMbFzYCKmqoASSvApkWcUqmBZMDBRwjCgIJFxgADgwBFA0EDhcJBQUIAwMOBgsOBgsBBgwPBgAVAAsSCxcQABMADgQBARoTEAkSBgwLCwwRDgoJEhMYAA0IDQsIAA0BLCIlABsMFggLFSQKBxgGAwsJCwwHAhQKIAQcDA8EEAgGFQgAFRgVEQYRGBQSDgcMARYBAAQJCQ4PFRsFDwUVAAwHAAwADAAOHCQADwsJCwUJFBIIHxcEDQYMDhQPCwEKEwAOBgwNCQAMEQACAg0GBBEFFAQACBcNEQACCQQAAwUWBBEXCQIaAQ0NCwEYCgcHHAEFAgsGFAARBQ0IGQQQBRkHFgEHDgIHCQsGGA4PAA0MDAAFAAsSDAsCAAwLFzIJABgACwEBDRIFFQUQRzxJEhMCC0QCBRAYDNIGtAcBAQIEAQEMXNsGAi4FCjgCLAsPFTcGAisGOlYPFRoEEQwQIwQIPAMRFAENBQwUDgIREAAJBQwICBAWEQMQAA4GCgYBEAQNAQwIDBoHAhUNBigBBxYMDAgfACEDCS0ADxkMAAkJEAELEhoLBxkAEgwdFBICAxAaEwYMKgQJEw4KBTAGKEkfAw0TGQ0HHAEFFRcDEREQBRIBCwAQBBEECg0ADQAeCxIBowGOAnoBAgEBAAQJAAwCAAEBAQAU0QOYBgcAAAEAArwBnghzFCYFEyQlFiIRABsiJhkKDDBX0QGxEbUGBAQGAAoQHAQHEBUPBQEJGgUABw4WCxACAAYKCwwADw0AQB9LIwwHARAAGAMDCQsFGgkBAAoFAQwIAAoCBylAV/ABJgKWC0AIFgweBQ0VDQIEDgseAgAQDAoMIBAFHhQdJh5MExlNP0sVCAUzmASQBDhJGh+YAU8AVwQaFwoiRiUyMEFPbRgHYyoyWksuOg1j9Q6qAwvMBdgBCwAAAAACEgwKBwIABAMCQCYBCg8ADgQGHxoGQhcBBAwELyQOJA4MRrwBRKcB+AG1CBADCxEPAAgHDRIFBQQPAw4SDw4OBAsABAwKEhsPAwcCBiAaChwCDgMBFwUXETOSB+oHQhE0HQVHIgIiJhYVEhUFLiAQHBFNVVoTIAExPwBYAS8wIhipAQMYPAsEFwEjP2IXJxEZF01SCBEBFAEKeIUByRQ5EgAIEgAHRMIOvQUrN1kKBwkgEA1JoALSCCI1IQIJRCIpBQcRGzIwMUzHDcUCpwEGMVkTPGAAKu4CAAkdAQxPCxSzAQgMuAFBFQoUFCwqGSgQBwgNCRMACgEEDlwDSRgvE1sNNhMtMAcHCisrCNUBZBUGcTCmAVcOnQEGAhAhHAxJEIABFwJ7EQxcDkN9AAQsXBVkDBGMAUEBNQ9SCBoRAkwPCkQbDBwPDRYDAAYQAAMJCBAZAAwSdCNJRwouLGcMoAF9JxoWNVMZFGMISCwEHCteVW0IRHBUZ4EBGEJTFQxjCw4oahuKAQIVJgIr9wEBJEMACIQBZxLUAS43V38JswEpG+YBC1+NAh1TAhilAegCSJQCJ15qACoBIS4FHCcHEAMDNjhFIAg7DHEYbzZ0DCQAYFE5OFUFKBgxQTFoEO4BTy4nEQEiUxg6Gh8IBB8IVEMPUpcBDAleCkc3QoQBwQEhICoCEHkMAQ4WGJQBBAtCAQcAGgsbCRwAAgobAx8KLhpLEhgbQxkVOhyOASsZmQLQBcABAwACAQEBAQwOFAIAEQIBDq4D+QcODAUKCRALAACUARZWEQEBKwECNgIICwIELAAALHMENi0ZChUGEhAJ3wGeARI9hwuXAQgDCQc+eAFEiQEOFAQOAggKECYLAgUACgwiFQ0OAAEMAQYACwsIAw8HGwYKAgcYFBsJEgoAGAoCEhABCiAMBB8AExUAFQsMBwUAHQIQEAYDIQYWChIEFAQBEggMABALDgEUCgcEFwYACwgLAAUAEQ0NEwcOAwQNEQgOAAMBCQcpCgMUERUkBwQADBgMDA8FDgYaABECEgAhARoCFAogBhUVBh4ADAYEDAMICwYABQ0aABcBHxEMBgQMAgoOEBYBHRAIJBAHCB0ADBILAxcAEw8LBAEAFBgXABgREg8VDgITAQgLHSMLAxELEAIR5ASeAnwEFGstEVQ8JKYBIEJxKxsTFxWgAR4qLSAwZC8UFhApCigIUw0xMiwGDxIkSRULWiwiAhUoExkeKB0hQx4JUBkJAAABFhQWFRMVABEK+QOKAYoFDgECBAIBA5sIqQgUHRcSBD0cCSsSBA8KEgcBDwwAAhQEAAoCDAkKAhULDAkdBxIGIggcAxEDGhYjCRQDFwsHFwILEiAACQECCwcANhAKEAMVBBgEHgYTFRQCFQUKDREEFwUZSjIwGC8MIRkOKAwNBgwLAAoADAURAAMGDQoXIAkSEgEHDAwADAwQCwsSCwEHDBAMCQAMFwcADBIPCAINGAsRFAULDAIUAgYIEwEgBhoBEAoNEAgQAQgIMRUSAAMUChcOAwAPDxYHDRcVBBQCER0PEwsLDAYLBgkMEQwoBxkIGhQYAgEFGRMaBgQUAgoALx0cGBwGLxMKLiAMCgILAgQLAAcLDAAADAwIFAcAGwAQAwUSAAENEgMDEgYSAAEJDgwTDRYMDgsYAAUACgYQEwAKDwAAEQANEwALAAkODAEIFAIJAAkLAAUOFA7/AVmUARTaB9YHDwYABwMBIpcH9QgEGo4HAEUIEigJCV8WEBEaB7ABHRgl5QYMDAYMAAJNSGISCwMAAAIAAAEtOMQFxgN5LYsCoAaCAq8BDCsHDRo2LxTIAQUTsQENB84BCjNZEAppBwluDQWfAS0S1gEFEdUBAwVaWySUAWkLiwIIAqABewE3AwduHQc8FRtIGhsohgEQNdgBAVAGNy0CNEMsCEYYRW0EVqIBBFlLEIgBYxwYbw4wKB4H2wEMH9QDNYUBGB93lQMc4AEAAAAAAAZwdHaJATQICAkH/AEaBj8bBpcBEADqAQoHQSEHExEA5QEcAcwCDAc8FgFJATo1BRcHlgEsZxoSH7MBE0IrBV8jIZ4BDgRMAg9YRgkFQxkRBDh3CyCZAQUEBGND9AEOH5QBYBVEAYEBSVJ8QwEmAAMXFAERX10EBQQDEQQKAQcGVFoEFgoNGgkXHAoLCwcMVVcHEgMAUloDZU8MDQkMjgEHO+8BAowBFAYtIQAKWwsmKUkzO0IkEAodhgEECCgOBt0BBAPMAQMA1QEUABgLBrwCTgYOCgttaQ2GAWoCTU8CREgIAAQOAgoPEgkEIwwGYHAJO6cBGNwBxAK9AQzRAVUkfiUIX3s5hwEuCQw6BQQmDQMYBwEUBDt3Ag8FChIHCy0GJB0AJQQAOSlAOEgODQIICgIODQIjDAUiRzsmIEwFGQdabT8oZAQhoQEBTJgBUl0ECQgeAAshAA4SAhAhBBEWBycUAAsNTFACTVFLSwEYH3dGNh0KOmwKAhUICRcABgYDCQYGGBgBUmICBA8IAQAuAAtFBDIABAciCTMFZ5EBAwQWESE/JCwQAxpKAwwkBhEhIhRzSVl/NGJLd201UIQBNX2BAQMrLRgHISIpGSipAQk7/AEegAEMJFEcACwUGh0OAzRXCtkBiAFuFE0LPQsLAQsLAh8LCwgMAQsACg0LEQILCgsXDgAkCQwMAxAMAxQAEgAICwwEDgAKCQwJAwAMEAAMCSUTFzISIgAJDwwMAgAMAwwABBQIDDQ+ECUKKxUrBAsLAQcNFAgUAwgUDwQUDQEQCQMwQgQzBwMdBAUTAAMHDQcOBAAbDgAFEQkIBQEJCAQBAQMLDrwBxQ9TWB2EASQcCx+iAQW9AY0B8wEwrgHCASALUnoHGHMmAggKLnwPmAGNASZfCQwuFQAuLT8WkgIGPIECDz5PCE+WAQS4AkEQWIgCMO8C+QEvMpQCTUEDHFMpDm8CqQEd7QXkCOcCDsoGmAhBGAK+ASECdxYAwgEIA1S8AjaeAUZrR6YBAaoBC8kBOn1ZLn8qBFk9BBVhKWJzJUVdE+kBrAIoOgUvN14gBxUnDngIOH8JIzUFCB4DJmJAV31XV0oEjgGOATEsFAIhJQEYGgVVUQNgZAcADB0AHE1bBScEHgIMBmtnGb4BXCMHDhQkMgaRA7sIrwYLBwokCIMCDBoAAB8REBYGKAYGFw8NBh0bGQILFAoBHAcABg0MBhgWCwgEDgQOCgMKGg0BBx0fCRoKCRUVAhUFEA0OAxcICRIRDQEBBgcOCAsCDQsGBAUODwcCDBomCwoKChUxCAwLAww8AAQhAAgXBw4BAQEOCQwBAwUlCwQEBgouEw0zCggdBwEMCwsKAQ4AAgoXEAAHFQwGAQsOAwwABg4AEgoACwsLGAsLFA0KAgkaBAgLABALBQ4ABgAMEwoCCwURJhESBw0KDBUECwADAAAMVZoBigIIFRgHAAoaGhcEDQ4HAgocFBkdBA0ICgkTAQgFCQUPAQYECQE8GAEUAAALDAEgCwAJERgRCwwEAgwsHClfBjx0DAwaFwcuJQDTAd4BpgUGIwgCDBs+ABoVOhwprgXKAQ0EAB4BAhXDB7MHDDQlB0gXBQAAAgECDL4IGCveAvYHJgcNogEKCbIDD6kDGQcGImOHARgSVgIpXAgRJwAYRRYTRg05JAZNCxQMCQMnNwcNBwcgQxYLAAdKHRkHAhJIFg0EFQN7GweGAQYaGmQQWR8FHEQCHUIII0EkJBvDBbYC9QMsngHMCSAJIj+GBNkGLAoHTmEG/wH7CdQD3AELIHsaEEjgBx4FADUYGiYhFCsLzxDdCAYKAAALLiICFxUBFAsLBggAEgYMAwoBCSIAAAUCCgcUDAgHAiMEAC4ZCwoKDQELBwIQGQsGDxsDAgMSACIAAg0GChcBAAkICwMAECwAAgEAERsGDDAdFT8KDAfuCPwBDBcKEAsCAxQZAQULEAkLBAMMGAEAAggMGQQCDA0YEAIDEhATAAcLEwUNBwYFFQwDDQYAARoHDQ4EEA4HDgsIBQ0EBBAoDAgnCQReCggADAlfAA5oDQkICwsHAA0HCAESBAkHCQFbDAsACQINFgMMAAxgBBAODwwADAYADAUAAg4JAQYPAAtdDAANGwQAEwMABBABKgACFQwCFQIKJgIAGg8ABw0JCwsIAgIsAQw2AhEMAggNABFbDAAHDgoEAxUCCgwOBRgBAwMOGSANIDcOBQkMAxkWBAwjEw8LBQwJCQoMAg5cCgwJAA1RAAkNCgkCEAYKZeIJ0ggAxxKnCgYOAQoGDB4FBisAAQ7gD+oFBidqALMPwQQLmAJTCAEEERUDHAAAFQMBIggEBgMDARgCFQwIEQIHCxAICqIO/gkOKS1GVDkMQyEbCWA3Gx5WAwccKmcrPXcqMgscggFABFNNL0EpByYQIjAcFUZQACIfORBGPkJTLn1ZEVADAE8fLW8DEjg8VWEbFxklCS4FcI4BChNJP09BEFSQARtlZRYOCjNggAENN28CPD4dYSMUVjYvVRkOTkYzG0sIQFBHLVMcSyE2iAFYc0EREkcbMnJadyQ2FytsPABBQCohEgIxOgJcExsVRhdQDggoQ1k6SjZXRkJJLwCfARoijgEPKQ9GHx1CK2AQPDhnRQRELR8PPF9OMAgAewBQFA0YLAIaJ5sBJDIYGRwIHEsxNDDzDPsCCJ4KjgMRKCI9HQR4TCEBJ2k1W0QnCUoCOMsBCi4nPBwEMBgiGwoOPyUVACAlFxkDaEpMBx9cAi4DK0cqMykKAjYgJFYUZhivARUpTQIkBjlJMzcZEQIyHiwgLSMNBQ0YCD4oDAoIBAkEDwAAAimVAUIUTpUFIzMdAzQYUicsHSo4GShVJzItOh9mFSQzRh8+Dw06UQccCDUURhElW0pCPhwbGkY7Ghc5EwNHKzgtKhIoBQw4Djl8Ekh5FgQyDTVMOyFCJFIxD2pPFhs3bwYfIlwaKwkIBkguOBEsNFEEAWAJMTIaSSqUAU5RB0odDTc4Jk8gRDShA/sCBDUDDLkR8wIKCQEJDgsRtA4FE1TWCSAHAhgiIykRIRQXJCcoFwf6ArcGBY4BEQajAfoBAgo4Mv0OiwUAAAIAAQEW5AtQOY4C6gNgmxDbBAALBAwLABgEGQwRCggQDwoPCgULFhQACQASCwEQARcKBw8GAg0ABgAYBAwGAkIxGAULDQARBg8HEBcEGBMEAgsCAAALAgsJAgAKCwwUEymyAVoK4gGPARQHChEWABTtAgoZzAEpAgABAQAAJowOrgoNtw3BCQAAAgAAAU6jBqQINgAdHBklpgEPGBKiAgV1hgRZHCwBmgGRAyIcqwEmEDIdEFUYBksUEwESFWU4USERJA4mHgsCJiUFBQCJAT8YFhcGCw2QAjF5lAGNASTaAUxRY2UN+AMJVtMBVIYB5wELHdwBLxNeESekARcfeB0lKR4DPRIDBgYRCQAODAIRAAEBAwnLAYkFqwMobQwpXkZmgQEINQklIB8WMUJjKE5JCVwOPCIXZlkhIJ4BZkSnAQkHH18WA0YqJlYxITIsRyIvHQ83KipMSw4zA1ptAgo8ExpvBi1UFyhIVw1dAQh6GSWZAQgYSCkHaxhJCjMkUBcWTwBPCDlCNgkmVgQTGzcZQAIpLkAVMTQuCx4yQiB5AyEsDxEnJj0XGUQVChQfIDUaBS0RBUIXLSoTKAkXDQgpKDUmBEkQBEA/KTAdLC0FMS4fVwoEHhooTxUXHT0VLhwjRCMnJSUIOwwkFQsqEi8ELyQqECMOFQEmC2ANA10oCWoTAUUuBicoFTgDGgieARY/HyA2Rj1EZwYQbykSSiYuexsHhAEQBDQKMyQbWBsREYEBEBY5IVgiPgLMATxdJh8RDWeAAcUBSgSyATQOFBE+YUuQAVIX3wGXAhZ0QTxNHy4xCSQQAAUqFQZWAV0mHFEpPKwBKkd6L0wpTzkiDVYmQhMGFEgBFTQVTxgDEyweAh4tAToIYRcaGSEbFIUBEWI9MBYenwFxR01aCTR5KhE1PCQMIQACIx03F15CEA8KJgYWF0oHXggAer0C8gPPBAuuCIAJDgEADgIBAccIzQgAcAIMAAYSAAMB8gHGBhP+BbYCBAADAgAECJsH3wgOAAgLDAMMGgEBHgwiBgoLBwsBEwsR7AlsHAUAH8cLAhAMDAMACwcMAh4ABgELGimsCJIHEgECAwQBBpIF7QeQAZsBOgcLAhINCggDEgAFEQICJAkKACYIFBEXCRARBAIHJQ4ZABAXDhUVExoJFAYKDAIAMAgdCh4dJBE7CwAlDAEjCgEYDQEaCQEeCQISAAUaCQEkCwRHIwIfDAQ5HgIZBgAVDAEmFwEcCwMSCys1Ew0OEQUQAgM4XgEFBgBZEQQYAANFAgANBAMCEQU0BwBMEhE5JwYlAguEARIcAiAFKAEMDQYABg0BIgABAWsBIngAEQAFBAYAHAoLCAmDAdkLwwEMFwoEGQcdwgFPDwsBJgwMFhgHBQsOCAEcCBolEwARAQwEFAAKCgAODQwJAAwSEAAWAgsTBgMUBxAUCQwADxIZDAwKDE0CCAEMIA8KBRELCxIBGQQDBg4XCQsICAsMEAsAGQQLMg8YCAEMXfQH8AcRAQIUAAAI/wi/AQAABQAABjAk4QYwAB8NCzAtPD8JDA0ADgYKDRAJDgYnBu4GDhcBBTQFBuQH0AENAAAAAQIo+QylBQ3yBMwDAAQAAAECAJYI2AEEAwEHAgAAmAPrBg4AEAQNAygDHA0WAiADGhskARQBEAgZCQoEEAIADwAGDAoHAAcBBwEHDwEAEAkMDwsIBQIRhwEQDQEQApQBBheFAQMIDQ0UBQkGBQAOAhwBEAYpAA4FCAsLAQAADgwNDQALAAwJCB4TGBEnCRghFhguEAQ3DjMjIwccAAMoAwAMFQILDAoPAhFWCwMMDAMWdAkQEAsKCQoBAwkQAAsAAAwIEgUEBQoBAFcaywEiAA4ECwIKCQgRCgAFBAsPBAAMCnISBRoNAgcLDQAMBhYHEgQGCQsOCAwLAgUPDgAOAQYCAA4TAA0gBQoMBQACAg4SDQEELpEBDgwCAA4DFDMQGBcONGUiBBEMrQH9Co0BDAMNAAoMAAEODAUNCwgYCwsMCAwABgAKDAwNAAMRCgYKBwoOBQISDgoPDQICDggGDSMOGGoyN8IHggcBAgEHAAAUywfvBwcMCwzOB/wHAwMCAwIBCasLvQNixgWKAVMIPjYSISQQHRwUHSwWIRgJV1E7YgwrVzFBD3oKHy0IYS8DMl6uARkHcCoAG0YAJDYFHJ0BHRELA1wTIguYAQ0KiAEkAytBLVQaW2U/MoQBHzkOHAMEODeFAW8GhgEiLgYDDABmQcEBCgQhlQG8AZoCGt4BOWb5ATASVxgSGBcOQQ4MRxATExwanwEmEGcUDFcSEFkQLI0BCDQPFxyxAShptgWXAQeJAlwORw4MUw4n5AErCVQNDUYPC0wTLY4CQRKcAS0aZRsCDS8WnQERFnkcFIUBHh6tASYQZRYKTRIMTRAOXRIOUxQKTxgYnwG6AT9YAAEnFjgxoQEzOio3CywlBgQYzAJ3DXIjDkoJGq8BHgOHASAWCwQAlwEwKRsuLtQBhQFHxANJFQcWFfgBNRFuHSFgFwVgHUCVAiwI5AFbIy4EtwGmA9gCAAABAwAAQa8JqQNMjwFRENIBbERYEygAZYEBIdkDCsQI5gcEAQEBBAACDQsBAAAAAAIYAQsCAgEDAgBglwjxAyL6AZsBAEkDUUJMKKIEMUkhLAkwFDIwJRQwEE8FSFwHU0gKEUcICAAAABYUFiccOCEVFVY8PE4ZM1APGBxfOW0/P2wDMDpgcDNMLhEkKS0BJHcGZioHFD0JCgQfNkkVFyYZPHAPGh9CMxwSFWY3DCgma3UkLHmRAYABFDEKcgIAQzMNagYDT2sXagMRZwkdKgUJISMjJgE4HhUPPxUxBAtlHgk4BhseKARvACgFAxYjGSQMWC4ZZScCPyFOFDA5LR1cOg8XK0JsFQVbZgh5hwEEHVoCIT9wF0sNNDwUP3QDBDBhIl4KVhx+MAcCchlWGh9KLyclbDB3AipTNxwTdwIJXAQTPyABJCNBdSocfDUCYHxpD1kfLElUCwlADwowA19ERCUuEh9cC2D5AS8bSyMWFxwEJSlSJyoWPSIlC1NPVlU0MQElQxoiRRZgABQmKmRAIy8cADVLA0NoIgYNQJoBTUoWfh9vHTFxBlwcLTg8ORVhNAYKHDsTGx8JKRUTERsYL2cKFUAzC00zHzQfAFcqKAkqIyFQFEgmVy0cCxMlRg1HYw0PHhxYbRQvMCxKH04vGidAUFEDWYoBFQw4T0YhYCJFFhlwTx4aIDkdgwFQARoVIUk3Bgo7AkYVPzMcDyVyAgEvUwEhQQA9GyojHEgUB4cBGgwfGx8ACR4ZEFAEIyEEAEoELAILGRgeGxoJHw8kJyscMAMUHhQREBt0KBKZAToxDeMBxgWyAzMHBFo9BCBDCABFEiQ3AwtCCwFMBRMyCQk8GyUaOxd8hwQADKYGBAEBAQQAKfUNxwMq6A2+AwIAAQEAAB67AqsED8gCrAQBAAAAAAIKAT8CCgICCQIAjAOVBQEEAAEBAhwwkQENxwPIBgACAAABAgEMMwIIAgIJAgMMCgICBQYMCJwB3QqnBJUB1gUlAAAAAAAAAOIE5AQAAgABAAIACjECCgAACQIAAjoAAgAAAQIFDDEGAQAADgYCDAgBCQEBDAAECAoPCwQQEgIKQQMAAgABAAICCgoABAABAQIAMBUCDxECFBADBgwECAEBCAIe8Qf5AxcREwIGEwUADgAqLQr8BrYEAAIBAQAAAgwMAAIAAAMCAJkBpwQMkAGOBAAAAAAAAAAMDAAAAAAAAgAMOgAAAAAAAABICwAAAAAAAAOMA/8FGiwHAqMEngUAAAEFAAAGDAwAAAAAAAIBtASRBQQDAwEIAQy3BIoFAAACAAAACwwWAAAAAAAACqQEkwUCCAECAwYa/RFHIioME0EaOixKExkiBR0ZHbwGrAEGGTsVLgMPkge6AwABAQACAAAMDAAAAAAAAg0MIgIBBAYCAwaIBacEAAAAAAABC+cL6AEYyAb6AQABAgACAQwAFwAAAgABAAyFCJEEAAAAAAAAAPwH1AMAAAIAAAEMDAcAAQMAAgEJDD4BAAAAAAIe0QjjAjK4De4BBKsJLTIwZTRmAQYCFiovCBORAQhIKBU6FwXtATE8HHxDJxLuAQQlKR7OA48BNPULhgP87Pro/ffF8fjl8deMUlA2sLicgE9bX1kyijlgJlO35vr07LxxaLvl8vfp8cq84vS/nuiUyGy+6u/Mtbvk8NDo7d7r6NPIq7bEr93h4t780ujE1/DevXBtr67Wg8vhzdGhtcyUmb7k0eivgK7h09fLwKM5T3KKnoeEYlVXU0EuMDQ8SIJmq35aUj0tO01gMoDSxtvYlThFUFE5dle108irwHupUC1lio5vY3XNz+HowYrD6+7VwJ63n8vM4+nr5+jQy7O4e49PYkBv2sGjtoczNzcjOTwaOPz89fTim3lTc8ntuvLg8fvv8MXZ9OzIwKKXiplhXVpYLCwmaHFTJh5KMpS/ni0gvMrh4duoroOjlaHg1513fpyats/M5tWLkYc5LDQzNiwzMTc/ND46N1dNWoPO3eLZ2qeMsd2tjkRMKkIcdJ8WGAwJBwsPEg4RGBtnMzkZG8XSzKq8tc+nkImVr7K6rZl8joeYz+fw4MC2jzghNzQ8IERDJx42T3uVOEVERkk6Nzs7RE82EAoDAgUCAQYLCxMTDhYnPDw8QUdbD/T08PHy6uTe6tzn6NXKwprV597v5/Dv4+eks0SDVlFHXCpGkSk7dnycqbaxlb+piWVOS0xJNWw+urLDmoNWKUE0CgQPAgMFBh4PAgMmDRIGBSJHfh0dCAkOBycbDwcHPyKrzMSho8msjb4wHSIgPC3fu7uCmWhslTZtm2x8xamxy+/x1ODPtbpnczFTJkB5GPD07vDq387e6dNcTzQzEwwNIC40SKOXpA4PBichRUgo9d2sbW5FKCksOHVjaXp8coi3f9nHqurM6uTy7+L28PD47dHb39DEwKahkZO3p42MfH17ZICsk7PX2n22w1wiFCFEYxUYES+3eCozMCYZPhgwLiMhKTCHndveszgNCCkHAwYRGggMNDrCvS0uCwysxjkkU2LHu0VAy/HF9sTq9+nSRjvM7OTx4vz59+3o7ezrtQgFDAccJEybjDYYIgYCDWYKGdvRztdK8vLs69uvboiBKRASGxEHBQgIAwgVESg6GQkHAxVWW7nEhWuyntvmye/58v39+OjfttPYxXuOZVkyVjMUFAgFBAcdUmtob5G7v9/Mu5ujxt3q8/X6+fLsy7Z8ildQY1pyaXxheHuGiHhnaJuZloyXsKu2jo1vY5PO29nfyY1nP1JFWUVBKSslGS03OSotGxE8J1+Sm1YgN4O2w6TArYyOlaujq6axusng29fErsXb2sqcpcm+xKu5xJeLmcrDrJ2wrmhkPCMTJTpgNBsWDAoJFyQiKDaBzOjk79ava1pcVVczEA8QHQghRSdGfrnC5r2LYpvP793w07GSTYgbah2a36+1tuCqoTJCEgoJOJ7l9/HfqEAVJGmbvJqHl6A+PRISCBAIGz0kCw0EAwYDOovHXLGTquK/gHkrRiQrPBUUKjMbsTQwCQwwSngkXChWlbmYz4e53dC8lHuV0K2Sg3t9iJyhjL+j3/Dz8Oz69/Tn8+a16uGrezpRJykgJyUrJQ0ODxQSKiARJrqu8NWYwsTS+fz6+vrdoGUvIhMKBQQKBgQCBREhFBoCCxALBEMyRR0aGSpNO3gdsb+jiqR/q9bJ2uLp7enI6dTD4tzw9yMNAwwDAgUGBQkTz8WblaK+zc7Gp52Yw9TavmlnutvfyrWnjGmEeHY6Rn9tHhgRExEWEB4tQ1I3WJBTmcXMr6laJCENIicMBAoeMzFLbtTo24swVbbu9fDk6PDw8/Lv4Obe1s/F0eXi4d673sSvu8TNtbzZ1uDj0t/h3d7i7Ozm8vLd2ef39PHy9uGwnYV/YV5pvWpEMkg38+b28/bv7u7w7evn4OLz9vzz9PP4/Pfdz+jf6usFBhMOJDJFTE1UaIawzebm5uHMeYlhUEBITWNhXWU+Lik5ZDKPt8yyZR4whLDUuIfL5trTw6uCe2l+rJdSgZiVeYueqHyJZW95fX6AfWqFlZN1T1I6XYCmcltXUaWsz7zUqNOm0+LU08LU2Or19/r46ernv8Kbu8eV1Obq4fTw2uG8yNvbwMSfpLe1ytmnlIGicpNjkJqzz6nE3M7Z5e739tvHpcOWooyemH+Fs9bSut/k38vFwtXjtfrw+f39+/jo1qfG6PH4+vrr6MfA3+jYv8nU3Obfp4ODk6ajln6GeW50e3x+mYJpcmZra3Jmibq/zNvUnWhfpcC2N4olCwQHFgQEEAQUAgsBBgQCAQEJAAEBAwYeKkdTW0E6PCcbBQM3I1VkexYyUqSnwpST2enx8+7o5Njr7Ofc0svAz8qjvo9wUjkwNjQ+N0pvdj04OTpIjGdEO0dDWkFin4pQS0tmZDcUTBZdl7HR2MTUz7TZvod1bc65wsOFrLvFxsDApX6jnJVgWUJJVVJSS0NHOzk6Ojg5Sj5FPERIWVxpZGaAd2uAgJSuzNPe1NnEyaeYvsnCmLanhXVshntWPbLJ8/f18+vz9/f28/Px6urq9fHHtM91sXNYUHh0zOLj2cukj9LZ6fH136WW3prZ9Pn36+3q3d7YzdLf6vvOpaGi0dHX39ywpryn0aTg1rTWyqCAp7Gz0driycvBv6KlkYOadKPDrsM/llMbPg8KIw0FAgMGAwICAQEFAQQDBxEEBiEOjz2xbnwmGRMHETMNBQkELhFsKUIxBQ8CAw4DBiQEAgUCAQECAgMCARFfKSl8TYWyycjoPEIAAADCi4xocpG7so/AmVqRnG4xYH7E7KdWoOT59/rZmpE3q9vcrcjlyO/y49K+a4rd6+3bwdby98XAbGUgHBAKBwoOEhAQChQnITU8U0+Hf1YiCw8PEAsLHxRfDwkEBgUFCAgHB68EBAQGBwgIBAUEBw8EA14te7DMdi0ZHhQkLmS+aTk8MY3r8OnC1o1GvNGl5Pb7+fLk+fjp+v349PTKqdX19vXo5dPx7vf6/f3+/Pv37Pnh+v37+OqufUAeCx6AozkMOQkIAzWIkjcjPun5/Pz5/f31/Pzzvz24DVIdDQ8MDgoOtcisn5+olra33ua0j3J7STIuGmuLoa6Mk8Dbwd/j5uXT1ciro1duZW9geY63vHVYUUlNTTM7LT5WVlNXUDlaVFROT0o0RwoNFAMDAwQEBAoMChYRBgQBAgECAgMCTlFRTjHp4NvQsIZ6Xozu6cxrZlzg9e3K6refmF5LWpGz0L/D3+bc4/T4++jU6sGYvvzaUDZRem8lGAoLDg4sUjFJbIGklJunk5RhRD5iroGjuJ2nsaONwsd4RjcaCxMODBw4RFFJjXU/LTVDLygXLUomDBgMBgwEBAcUJhEYLCBdgYpanLW9dcXP3d/d2b/c0uni5bzN5NXT59fk2OHDyOWZfnql0GOCmZc4NihFHrnTLzAwRrmU1EGVPw8ptrmUlRgYGHMxPlNLTFFqZHtmZFdTcH1YW1MxJgEBAfX5+f36/fn7/Pv7+c1raCkhXSIZERMWLCEVFgoLGR8dGDNJQS87TCtSbqHcvubck3XIqnIqRhwiHyNhWlhcE73D57DTFAwFBgQEAAAAAQEBAAAACh4OHiQxHhUgEAsIBwQFAwMDAQICAQIAAAAAAgICAwIDAQIBAQICAQEAAAAAAAAAAAAAAAAbMQ4eFSAlCwkCBAYHCBALEBY/Fw4dBwcQCgUJHQgDBgMCCAUBAAIAAgAAAQAAAAAAAAAAAAEAAAIGAgAAAAEDAAECAQUDAwQPDwIDRTgCAgEAAAABAQEAAABsoWiKNywpaChCO3+PkrWqw24pNgEBAQMDAwAAAAAAABQWFgAAAAAAAAAAAAAAAAAAAAAAAAQDAQEBAQEBAAAAAAAAAAAABAQEAAAABAQEAAAAAwMDAwQEBAAAAAEBAQAAAAAAAAAAAAMDA0xzYJuVmLTAudvNx7+/z8Tb07rGqefNyK2niY2elId/ebO1q56PnNR9k6eyxdbBsLm03+Lt5uHOz9nh5eTW297SysC5tMOmqdnCmZqBwM0+TGpvWlBCLg0KBAMGBAMFBQkIBgwGDyQoDQ8lfHW/0OHn08atW424kFJ0qq3SvodNcJ3P7uW238vY3fDu9fLvoDZBXFBRa2hjfYiBrXB3Tk9RS2V3m6bQ4PLm9+/x9u/0+Oi+5vj79u/i3e3o6fLu7eS4lb3v6+TX08fNzNrZydDNv7TO2dvh493c28W5ub7JzbawoabL4Orn0Ovy+fv67/v06Obm4+zgxMXYmtNYOTwlxOLdvpzDv6/g5d/l3dnj5syYdkJgteLn4L3Y0damt6xmbC2/LTgAAAABAQHi9/j5/fz79fr89e/Q2KYrNAYDAgMDBwk1j6HisOzGnH1GGhAWCw9EMholEeoICAgAAABBNA8eIVZlP0I5N2yWg0UnSD8mKDYNAAAAAAAAAgICAAAAstUAAABcJSICAgIAAAABAQECAgIDBAQFCxcUCgkFDR0KDRsKJQAAAAAAALeslFBwoNDe5eLWz7nZAAAAAAAAAAAAaVKBYH2akoFwjIxwfJGysKSPQmIeGxYpV5GLl6GzvrKon6S5o5i3q52XtcW3qcHBpK+zqqOfqa2poKiloJmtwb+gzMSgi5SXq6WSm7CfmKnP1dLJnqKshHR8UFtjaYuaoJeUwbrWosDgy8XTvKQyHi4lNjcwIiVPPFBpYkhEXn1vfYJ6fm+Bjn+FdWNTXU9BQWB5YnKEamKAhgAAAAAAAQIDAwIDAwICAgICAgIBAQIBAQEBAgIDAgIBAQAAAQECAQABAgUFBgUEBAMGBwcFBQYGBgUFBQUECRQVIS4sKzhMZEgaCQoGBQwIBQoGBw0NBwgIEwoLERINCQcGBQgKBxIPRoaPkKnAqJaSoba4qqisrsvcytvg3cKmqKmrn6WfoZOrqp3Ezrqv1ODX0bvFt7ikpZ6YrKTL0avZvYKVZV9LUW5oYlxthnyWmXdOm4GInpR7hJ+IjKuymZiIcmudUJyUu7CLoY/ExMbCsrS4spSqPRcXEwcHCBUXEgoJCQgJDRQNDhQXGhYUEBMQEhQODgcHDAkLCQUHBgUEBQsGBxAOBAYHCAsNCQYLEAwKBQYICggFBQMCAwUCAgMCAwMFBgYDBBQQBiEKBQgKCQYFBQQCAwQEAwQEBgYGAwECAgQDAwUEAwMCBAMEBQQFBQUEBQYDBAMEBQYEAwIFBQIBAQECAAUCBAMCAQUFBdzn7Ovt6djK1+/itsCvxbvOusS1p9Hq5NCpbZBhQjqRUpFjKh0sQSdin5W0ytituejPlW1BhV+lfrO2tLy9yeLo7eLk2fHq5Ne3mZNeREWDva5iPinU3ejs4ePf4tPn797MxbPg3+Xy+PTt6OHo3vDd2sTByMfN5u7c2NrEkXREKA0KDQMCBAYGHTdwt9XY4d/e8ebH2uvW16OBYjff0ubg2szJ4d2+0Khtc0E8WCU5PntNmsXExdDY3uPb093u7PXw6tPTtrfNuqPKkcyCw82vg6WilWhnRzEfJBorVY2rytafWV4oPlk8r7+01efi0M3T7+Tv9Ovt5ObaxtPKVYoiXrzZyV7B5+fe7/Le1H97QikfEw0KCAkFBwwIEhUqFw4AAAAAAAA4DBIQN1doYW5tZYDH6Pv7+e33+vz72+3fpo+pgO3j+/rv9eH29vvow9im1uXUqoJlYYO21sfTpGV4zd+vs46Xv9rR19vg2O7lwr2FiZZVS0lVWFhdlYxeS2xlRUVSWEo+OklHV2tlj1yggHmsqsrIptTC6+Ds5OK8yt7o4/Pw5fL0783a5uXpxurn6dLP4tPl19G7lJ+b0+rg08vk8evj8OPB4OXr59rr3NTs1NWzz97u15Zbkcjk0N2ylH7FtL3P09/l3+Hx7/Dr6ujg7+TE2sSwvb6noJ+Iga22q2OzmZJjZElxcbCRamlpg7dTXVhgXIJheIZ0ZVl8WXSTgJY0DAcIEAsFBwQDBAkEBAgNDQsGBwIDAwMKDAoOCg4RDQsIBwYLCAQEAwICAQEAAQIBAQABAQECAQICAgICAwICAgICAwIDAgUCBwQBAwIFBwcHBgMFAwQFCAoFAgEBAcir7ukAAAD88Nvw+fvw2rS6sdSfp9apgHdkbHRvdn+Bg6Cls5bF2sfU1MG8xsXTwrnO4en48+zf49rR3QAAAAAAAAAAAE1kWmxpg4+naWNBYqe8fEdQQVPe8Ojn8vP28Oms4EMNIi6IZiULBDEFyfPdvO/Zy+Dv253L6A4PDw8AAAAXDAcYEw0gXsB2s9bm7fns3tHE0tuJZ6vY5tbNysKryr/GtdbSim5tibesqIZiExMVJvP0/KWSpYqFYwcOCgsKBQQFAgIEBgoFBBEgCgQDAgEDBAIKDx82VVtTQUo0FA0DAgMDAwYDHwwrSm5OT0Q4NhgYICoMCAQDCRYMM1Vke2o6EQYEAQQGBBcDBBUpJCtEZ3Y/LhoUCxQRBwUGAgEEAQEKAQICAQIBAAAAAAAAtvKGjEZSXUE5RmzGw+JjkJEC9fLOv9rju7W8vcSyttDc59/X7PXy7s3Mq6+yt7K+yrCnrLCfooyPk6zJso6ttNXTtLHQrra9t77l6/Tw4LnP7Obz9/fnt97o1M/r+FGLcjFSKVZyRE15iqOKb2Z/Qy04H02BWWtiAwMDR7zz9+nlrnxoda7j9/Td8Pb29unw9u7z6tjS4+HdvOP18uLa1trR7e/r5uHPs6PCnpfG5vHcybq6rbKcmq6voLmcxODU3Nj02+P38eb38vTh0Obp59fT3d/f6uzz3JPK2duypJWWusjS7/TnARwdHewCAgEBAwWNjI8pAAAACxZ4Jj+Wp2xsVWR2oMDQ4t7l39nWysPaz76pe3VUjp1JNhoNVzgAAAAaSCA/Ll4xDxQ0FEGgd73Ao6qXpZWWmcHYxKu3xp93jigfCBISDSA8K08wFwwvIRcGBggHBSIHDQYEDAcXBxIqCCUIGUBmRlOytNuL48x/WVIjGBwNKBB9LSQEBAMGBSYJBTmdOwIBAwIDDgQIAw9XOAwMCgQJAwgjHx+HKC8JDA0yGQcFCGttt3/ZoWZEbH4tHy1DScrc3+Di5OHX2+fo0N7l2OHU3trM0e+tytqfwu315rm+aFZWe5g2LiUhOT9LdIeZfH7RzOrb66ubvp6sp6macFylWjFvWKp64ejj7KwTGAUNEeju5efi6uTk6e2EoKawuWJAHB+ugLYuDBMGGCs0GhMJSRMGBQMC9vf29/fv0by4vtru7/X08/n28fP57uS/gcip1IhCGoKCNVJvckVEmGk9j+HfzeDz+vTs2tff9fz24+fx9N3X9Nfi69esAAAAAAAAAAAAAQABAQAAAQAAAAABAAEBAQMCAQECAAAAAQAAAADExNDX6NHd4efe5O/o7fPw6+Tx6tjt5efp8vP08/P0A9vp7vHrDRoMTFRiZHtoQkMgKRMKFxoIBQcIEjVCUmFwO0UgHEojIEQzb1fVzMK1psyYpZmovrixqs3pwubXy9ubbzBiFB1ZEAYHGQUVSVqxXCAGBAUFBhxUw7rK0MynfYCw3Zk1EQYVYtjY5rqppXuttcmv2ttpFhlIsOrO41dKMyAjdIcLCg0DBAILBh01KHTpxt2xyeXmv4m34L94c8TT19Xn08y9j6ZiVGSjjVWHSWSrg5ppj2ygj8GCYLGGXMDf1r7Gy+HZ18u1v9DF6+K43OTKq7/M2uPlwcHZ4N/g6eviqqDUZVd1ro5HXTqnyNzY2+Pw0bCoe0pYdVJMQkpOQ12feIiVi5ancY2Ad1l0mFl8n66qxNHEn83WvZa23+vg8e7l393q06iszbeKjZaqoaESyMqseapcsOR0eAAAAAd0ko6qn8S53dHf1px4gYSEZInE08amrrKxtrW2A/To85QjIyPOAwMDy7efmdrJ8fPy8PXy8+zM3eTHck5IQEQoKxEUKRMNCw0MCwgGCQoHWlZvXFBIUExQQlQuVoR/iFmNelSPWT5GOztVPFE6R0REPEdAKzkxXHBQVolweJqXsq6puZy1qLysv8TU0qySk4y90b+RbV5iS1p2UnBTPU1ALStHVUddRkRESUtfVkU8Oko7PlFkbGuircrOr2lUdLrY1svHuLa7sIiUkbPM1Il8dnB7gYZ/fYiebscPDxB3laKlAQAAAKeqqMjU4ePcR1sCAgMEBAQAAADxzOC3gaJ2aXuOrdX09fr89fLy9fTw7fHy8fLw8vr59/Pu+vv65cVvKiMjJh0VGS8oVnY0IB4kKx5JIhkXFhN2kKi5ub7AtqHR4evw4+/a2urT0dbe6b7Q6OvWuraps9Cm5uYAAAAAAACy36Lo6ubu5QMCAwEBAWMAAAAAAAAMEgoSEAsIBgYHBgYGBhMHHBd0bx56zdu45fbd6Lp41GvN+uv6/f3Va3enx897SSMVESAJCwsFBNPX0rN5s4UuGhgWCwQLBQICAgUCBQUGBfPf0uHu+vmEY2hrUXBnX0tQUEE4LCwrLjgUBgYFs6kAAABFHhYUFhkkNiklERYOF3FgKSh3mZM1DA4NEwwHCxURBgoeJtq+6/jw8fP6+fj6+fT078zz+vfw8vTy5ty8ZTVVap6lk8rU0cDU8e+LYUNAQzgpPkVGQDh6PhsOCAYMHh0OAAAAZFE6FypoEhISAQEBBAQEKp/JM6GsZk04LWKpa4FZSS1thMDn4ffvxbGBMi0MJDh1roCd1cR9sNXm3Om8q2VSHVJpLz42QFB8n26+dDExESsONYSTtsetyeja8fv88sTV8fry9Orz7Pbv+Nm/1e/p5q6raYhpma5hUUo5eLXX5+Xn+Pfm/fv5+Ojw9/b07vDi8+Pc6crHeXq+m3o/NxsueTczOXg/SnGNvY4yOrfY1bqcdp3AtsvSyZ/RvXwvMw4QFtDZjnWpzN7h3dWwdTjYAAAALQAAAK0AAAACAgIGBga9AAAAAQECAQEB1QAAAAICAgICAgYFBgEBAQEBAQAAAAAAAAAAAAAAAAMDAwYDBAMIAAAAAAAATQAAAAQEBCMjIwAAAKdCAAAAAAAAAAAAAQEBAAAAIiMjw8qrqp6bnK6dAAAADAwMAAAAAAAALgAAAAoKCgQEBAAAAAAAAA0NDS71Ubja5O2u7fQ/uIhpxa0ZPTs4HmxEdiKlCzNLLw40J/Q7+xDSNThMTqBAlomFvmUvRXB3umV1sFyaW5cppBrVZ2M4tH+OVqpFlFdfZ0WDPbojhTSHVW6SU4lbSoAyhgGSILsj2yjIBvvt2yPoGcrxFvDYtPfgwbn1kcrC4D7lCE07KSNJQSL5CyHs3R/e+wg5E0oJzSTvAQbv7xD0KU/uDg3LHBYl0g3OINYt1za8GFBHNC40FbAWvWrSasKK/FzrWtcrmELSGZxCakNLOVJ7BmgoYUd/AH8AVxMZMC3VKM1gz/jsov0k0BXfPM9402bXUKd06obyvLU+/UHbb7152IPxofxH8bz4jfR8/Xrvhu6loY/viOpht4z5hcmC5HL1aOJ+/Hb3m/xv7+I7ya53pWDAlWt4tR+cZgPHI+nlFCFeELHPsWa3rILAnqOUykucM4mds17VTCusiW2zSHdYjpLbnsbAjKxLz2mgPKmJjKirsLxY4Wq/O60qfwCdMn8AiTWSMrJumGuhmnxfeWlwPVSSSpqFvryQdq5g3WvRn6+am1ZyXZ1JlT+bmSrzV3/9WL9d2Lw2oMsiNBxAIXFL0Q9lBsc5lUZtZWiAUH44SVJCbmpTSnFqa12IWNBRj0KoXbo+xRqyCNPlA+0SlAUY1gPP7sTyOgw8QBLrQhNWo0JHX4lbklOUV6pFnjvdMud+4MHxFvDYCd++qu3bBvsA3gDeRpgGQ2YqQtJJlYCWwoVajD+X3XOIkoeYPII8iEKpUcFSxneddKJpa3YUmSq8NpIACOrp2ew0/k7zV7kv6yLuMvq7+ibyvX/9R/HY4+YCAgkInwC4IJYfkjmYtIRciYuMM5gFsAcL9gr0KfQm8zDsMO4VDyDrJAws5yfkE+Uq6i7rKO0S6wceQCJuDgYbXvApDQHwJfE5HJJCmISGtohgjyaCeHvIboCRepJskIiJSJJzjkqNPItkjDuNVZQ4i06SfJdmsp6Yq5imx3auHEA2LCPjBsQPzioA7/e+5ck3hg94EkekM4kfnGYDxyPwQunD8igLNgG9Bc0QMQ8X90HdNu4c/Zy4mY+k5Wj1You/1yt36GgUEkJCUFCRUZVAmA4vFxZJDOP51RToKYaiC4gZZhRzC28MbRpbLBkW2QOXKikqPwtzQkJgPzBGXUBWZ013RF03dkV4JodRpyKHN3hDZFJpU1hNp01aOHJMWEhUV07a3mDlUFUXzSFbZ/cumFi1K4lNfWFLQG0xfSd2PlfB0UPX17g4SeTTHGzKzjNxPIZZVX0afxaKIvJUTYA1TObH0MqpstS6byVZTVtPSZtHUFpMhT1fbFpTWVScGuDU7tWavmrkWFmg/U4ShgZjV7xRaf5WWLuO8tLj6bre/PR6Qll4dXBqqE2LUZRLl1KOQHfQzs7UUlbN2NDWTGEc1iH3ufxR8hPk7xxA3Ebz0Na4/lrjHGxn9126WLVNfXqgUY9diI2Aamt4eyaCalMbXn44fTyAUIgqnFRlaCJuDl00uxOLKrBCzwyXD30vgUiGXHxlaWFeXV1eYd3eg0BnAtXjsvmO21n7c5tUfHBw4CjY5nJRxuLF3DdgW5vB5xBNEVMqQ7j+K1sMMjIdZDdWAzsQGy0a1IIFRwGKC4YUhhNlHTwlMkwoORHcEEoNWheOI4hCWTh1PXRClEaDYrRAilKIYLRZgFyHcohsf2ymcuxlniqgYLNir2TARK5gsUeykcKjvkOYK6RgykiaVd9Vy0fDQdcuw1vnKMUo0jnaPuBrzxaeQ+qSLJU/nlVT7D2flT5O9CO2N+/OFBZbkTz+RzbvuQNJ3T/nPPXNAdMF+Po15BzaqBY03ifWHNIg0h7PGdMY2h3mJucy85dLgU0u5jHrrmmIjqFRmEo/7DPb4FDdYaRqdEYslU7KhaiSfzDZKtQo2iTVCp8dP27vJNQ60pePUDUr0yTddM5Q1lfQH9cK1yXecuE41XHeeMMn41HdllabW59bo2CfYJtdrUXFBMUEpCujYqhlqWKvZbRliKlK5lbqGbwNqyQ5E1uVTDbnLNct2zLe+AmY6d6Wyck21hJ9Jdwn4intI+Ik2gyqAnUlaxFzA2Uf4gd2HeQHdg12SmALdmxQf1FmTYwOxgMZ6gh1A3gFVAOIFNkW9hbqGfwT+QTcFPopAur86PTzm/ST5e7w+eTs9ovBycbW9Jf2i+Hi3ur1kNrm9oXyk9bk1ufU8Nrv3vPb8Gb4Ufjg9+6tzfcp8073YvrP7trsx+bj6fPD8hnjNu3n7ubwHY0OiA+AEIcVhxWGFOUKGzDpAugg7xck4P72GtcVz/DfDgkFKhz46Oj7OesuHisJzAvdkQgiHQcxISoHP/gXECkQHgEZEQUPBBP6Hvgk5y7sE/X55vnbhxT62s7uQfe88Mbh+CqPEn4P8yZnDuDNudzM4c3Q2dPd5ubT5L7ZtOWp80jeLvHlkRiXFeBCkx+iDtwp+sXvFunoA/Uq+Nnb9LcOCOrZ/hYq5RTeD9rlHtUEzw04CwXx0hviLtYp2jb1J+zd9j3mQ/tF8y8OLxEjKgIfCfXN7rP5VvGVz53Kp+rO77P1x/HG6MzdstfGv8Ovy9sq3yHSH1ECZyNwGv3f7uHn5OfovPfc6Gj3aPe/9Gb53+za89L91vbb6djT29ni5ePn5d9o+WX54eSp7+fg1N7B72H65t3l3Oncwv3s2AblJdnm3LbzuQNbYSrez94/7f0cx+bWzcYD0gXFBP1ZX2TRt9zUWGdWYVJbxgfMD88P+sXTHc0UWSlaW+bT6NHjvO3P782lOYsU+8PozuzKTJtPY1Bi8M3i0VJh6dBURd3aVWJUYNjXnslZY1Ngsw7VIldC2CvWN+9L/Wj2jo9IiNUgYmBLSnN2EEpebUTH7BTeg8vH3e3NimFVeCr7zfztpLDy5KtyP21htuq24LDhrNue16TS3JqbwKi5h/aVzZO9jL+E1p+sjrCE9eKSo76RwpGulKRlnmCxk2l5p56WhVa7lKSesqq9n8GdtLGR9MWqyMmf7b65wsTGy7jYvdB6oGZEZkm857nvZC9gSLHiwenI5srWwNa740Mo1ZxeRW8yyeHE4s/b0d/a387mrenL6czl0tzT3NPa9dbHBMMCGTRo+Gn4yOjD6Gn539jh29jY29hp+GX7avl6xLDz596m9eXb4cpWZV5mUmBSXFdUTmPxwwbMKfjryuXN68vmzaQakheQG+s47cfszO7J8cXbvtOx0rHcp/XB9L7TNfuq8rnitOq3tkPpo+axnvZq+Gn7VUxTYKmkVmNOW+DP5tFQZEX7RcZa40bzVBgukiKvQbFr3D+ka9omrGzcJrdgx08JsiGlKWUKKsEmzVjlI0kwz0xOAoommkCbRr1EkH3PR5dmwHPVWJhKhEJQQZlRlVSUVYxLiN0nyB+tA9UxXAs/k3fQOpMldz+aQZmjI6cUlxuyIrEVmhS0FakdlxOdYocYnlW0W6A8Fb8i218HkwujWqVXqhCsASXYJtkr1DrlJNUk1ynTK9Ql2jDgK+Eq6ALvI+AcSSbYJdYNziXSE0pBIiDW7g4NyzYuHSUI5DoAK/Qv8Sz1LfYc2w63KvEEsiflsfyb7CX0MfOQ+CzmEx9eE2kHRQ0P1y7YKt5Y5h/WQhCCEJgupEJfEqVZoFCqTaYQrVGnWaVaRkCKSzYPOBMl1i/RINRd5QRtAOALJTi1NvEp7yvw084JlxysFaUkRC6jIY9ApD2cR6Bs51i0Tq1Swj21VNIh1BnSFNdV81HzFuBk9TrrG+dl9WX1GN0a4xnfFOEU3QzdDOQI35AMhhKGFYYUhRE1Gi4TPRSMBpIKzQAL6kD+RvXE+Cz8OOYg7Ov6Fx8T3CTXMdQiwRDJDNM0GBUwCD8MLRAbAhY0F1oD8y+HEOg6gAZ7D+Mc4uvQ6OPb/C8VGHYHHRcC1PAb8jXdIeAyCO7zOP0a/MOqGOnK2NgfJQ8+BjIAKQvf0NzB5BfuGOoQ5SH3H/rg9yX75P3m9O7288zs5+m06dLawu3U/LfZz+j4y+nN4NfM78zu5+0jIAfZFNowxhI4EqgESRhLB0AfJhgPFxsKFhkVBh8CEwXdAt0BKAAoCSgIIBIWGwogCTgRrCx/IDocWzM3GDARjDmnTbYrx1vJEdds7PDjwRLnG/MX49T5POsg3i/dGuAG8AniAdUG2gbWENcL1QvwFtEQTfVe+Gb6Zvk89f3rzRDQFF740BfLF94f0PPRFO0gwxHKCs4Q0RLLF90g2hHmEvMh7CftM+Iy8UH7PfzK9dr55PcU7Qn9FfDl1/Db4fgh7hvnF8snwCHOOOU460DvtsrMyMLJ1L7iuue2+8H80+jz8ToUIRDe19jK27T0p/5W8073vunAGjPt3yAt580qICQhKvHOHd715+Pv0e/O88ruxfLFyf0/m1i/RYupD6EqlAEhQh+RO07gPboaaREwf1WXOn9amOgg6SrpJVKUYJywBV6cZ5hgo3d3UI6pDFEN1RRCCOgp4/mrHEkMQJipDecjcAVcXF5adjaDQ5Igfm3nfqBAI+Az4WX5M+RK4Dy3IOYcvzn9EtUHwQenCtJA1yaw1/oPoCWbeNNm1z20JpZQpzaVapRqwoGTdOp673OOhu7RhI5TSHU4cTh4fWK9adhwpGZhZClycRxwb400sXaHRFOFgOt051VuRrRHfXqVrai5c4NDXFwwfzKNH5EmuzPKF7csMxlPF9IbKhhKZzlBKlSfTaV3hFmcHs0KLjomDow5fRxsAaQJTCE3MAbiBB789OT1K58DJhXhO5oK3ka8uN9nz3zgba2oh0Sxdo00s0ekZuSZvWnYcO2j0YT4bKWh0kiP7/Gm4Ibqs/JXzdLpwPqsqOv4Ifjs6hmi/QM6Fd8pvEnrMLdH0ErbvOZk9SLXTLkopBSnIZs+0FIOmtjG0NL1/d/jwN5HGC0JtQRFC0ACowNBEKsTpgiKCHUKWBQ8CXcRURhICnYNcR4yIi4jKSUlJijPvB0R07kaQOu/JTHHxCgmLSQsIBMVBQQp8sXIKyscIy0kMCAlIx4vIDgPPg4zBcEEzgwqHSAuFDcXKCUjHRL5MBwuGwbwLxg6DDADJAwwBQUTWfRk9i8IIBI5CjsDxwJb9SYCzwdd98oFQvPICsAEsA3GEL4XhxSGFFoDPglGDTkRNBU1EAQgDCEzEDgIDRVc9IISEbp2FLvQALQCRRDJIkGiPg7JDsUbyw7GE9C0abZqtmnAnyTRFMwscbhlsWjqt7JotGgX0h/Rp2O2ZBHKD8m2ZrFmD8faOgjED8kKyQ/MD8sRzhfXDsS3ibNnsGixaahqFdevaK9mrGWtPhfJvumoXqpoGNKtaK1nq3CwbTPYINld9Gf1Hs4g0rJnZvVm9SHTHdRN7FvwZvUZ2Gf1pGqyBbFbFNcV2BXYFdkQ2GX1Z/Z//n/+f/4IwAnBC8YGxYEJgQsFvyczUbAoKywptWYuIy8dtmGyZ69kohcvGS4ZNwpUAcYDNwUdGg0hGdMqDsYEDyBKtRauA78fSyNsFksGyQWtDM4M0gXRB9MLFLlBu0EDzgnMBMcLySy3KK4CvgM2BDAFKss+zVPUWc1TFM4azhXAFsgSxslHDcQQxBfHE8oLxhC/DMAPogJfFW4cRA5HDrgGby+oN58WzRXNFb0YysBIu0TGTcdPylq8WhvKuXskzhvLsi7GIsN4CQu2YbNws0C7PboeKhIXzbA9AswiyBvJsjy2c69xszyqNK02wgsH1qoopCU1FiEbHCcZH5kkoiwI2pomkR2TCB0ZkBcN1zIXBQ3i1jTXwPLcyDXjIPnFBCkOIQob1hsQKA7QAxrdCBvKAxzgIuIp41LiK+g17B/IxflJ5jL1Nv3G96rthu3O8abueth52DH7K/Qp9uf9zALpAtEE7fPQBMsE1+/nCMsFzwXFA8MDbVVxVm1VaVq5A8UDZlhmWGdVYFtdWlleXl6uA8QCXFliXG8WxgTKBtzi9NrJBd3d0e2A2M/52efR6zLnrVTE9ut6iqqUTtEoO/6PQZtSmz5Ml9LrIfFTlmWYYJZRlH2PcoZYdGaWgpWtjLuRtJC8kJ2L4jt8/SI0YJCdi59xE31Fh1JQS5xxsEGHYo6KlqGgZaOCwKOgnqOUyrSUsWaoyKyJWI59jDyOSHdSxIgwrSnqt/C99MD+OwriLxF290wrSSwDvQW9RS0BzOnlXhAd2xQtEDT0Gy0DSQ8WSOkGEC4MUHbHKbwNQRp3TEEOMCfPo2n07pLy+D+eHA0rFzcaNB01CTulJEQE7kehQe8wGRkUIezTfTwCugO+H6QSuh67Mbwep4MPfgc9JS7SuN2o683S4IbF+iEjERE1GTLrneOb20fPMZVb5zrNCLRE1svyreTB1NXN+wjQ5Mvj6+bO8RsOHQjGCeMZoA1+AVcHF+bL1paJhb4lkE7GUkY/gEt3UYp36FCRWIpXsTeLaM1r2pHKGsgj4BjnJeAz4UrgM+QU5InTEeMGzjDlUe7T6t/ilvimB08TRx5EJQ/TD71DKxlOM1taJGgUEkJVY1ZhSGpPKy5MLV8MaQJRH68KownfP402bSh5P2dNXH3NQpBDe+cnDCw0eBo1P2wqnzda5SpDO0dfHkAibhNWvqoMPAm2A89AEhjHZOse2BstG9Uh4SDGDekg3hbWEjET6A7h5fMh9iDwLfIp4R3z4f3r9+fpFfrz6Ofk2fXW99fZ3unkwOXNRwEbwyHcGtRR8hPkGNY7ENDWMh0MMp47BcgYz0C+QL5AvtrekW9wmY2ATYBhS2+EqbLyVHKGkW9wmWFLAH8AfwB/VOYcxAbou/zn4toK07e7HbWWkiC5c4NDyY7ba+pC9znqxO9Q02R9PIgqqSqpKqkqDF0ZMhBSFDUTMhA4CGsJdQtQCDsLNQM7BzDjYdte32PrbfFy+3zdOAzWCL4BugO/ALgCRgJSCSwYvQhM6pjiogE7DEsAswe8E0TC1tix0bffpdq14BkfKxoqEi8NL/an9on08ekg9on2ifyC6qkB+PKX9on2ifeJ94rxkebFGhj3NB+kNLoywkM7NHjhDRo1Kp83Wn/+f/5//tR/1H/Uf3/+f/5//pcTnWILeJ8ocUCeVUhyRBidRp9wqk+/UrpHg8G9XOJi4XXr8DLl15XFqLV8qFyt/JYPsN/dRM6azHWKVKpX03l6V5ugmGikfa6kPYo/k2SonmJ//n/+f/5//n/+f/5//n/+f/5//n/+f/4JTBzEC3ifKEQYnUYrHRwaKRAaEyUQUHUuCEVKbGE2AToDOAqxAcIDygjOE9QQ0AmOXbQ12RDcFd8m6BvmE7h79KT7GfMj59X63ejq+uXp7aWk2/Ph9JSz2/zT/R30bbUg8hHtYKkb5SXrMwox8jv91AxtK589lg82HK38MuXr8AjkBeQKQgkbEh0/hrJTU1WpskdQ1LqFPQwyOxC+/r7+vv5//n/+f/6NB40HjQd//n/+f/5A3BGu7xw0BJ0vVgOjfWIWl3SV6aXiPCUJ4wfiGtkR3BDbK1tkN9DWAH8AfwB/vn++f75/f/5//n/+f/5//n/+AH8AfwB/f/5//n/+f/5//n/+f/5//n/+f/5//n/+f/5//n/+f/5//n/+U1WyU4YAhgCGAP7+/v7+/n/+f/5//n/+f/5//n/+f/5//kmjSaNJo3/+f/5//n9/f39/f3/+f/5//tBqYq9ddRPLM+Uz5TPlf/5//n/+f39/f39/f/5//n/+f/5//n/+f/5//n/+8I3wjfCNBcYHPwbCCskG0iY/DB0P2gnKC9Qf6xYP1/c6FS8aNg0lCx4jKSsxJRA3GgzrzuALzQjr+8MRKek9+T3oMNnWFs4f4h336tbU2+/41fW98QjhFvj+H+oo+KOKjY6ujZ+KSnVJjF6Na82hkau5aZZFjn+VYrJdlpSVjZydkaCVxFaqkN92qY+pipGRWIhZg6mLqI6vkaaPQn+PlKqXsooG6NoKux1FSDExRwDmB/e99Ln2iOyz1q2UAvFhTKf2R+Mtbg0wTDFZZxhDKVQOZxxMFUkVYR1rEkJSZA2vDrYb+beU2Nyvigi2Rx83uZLikriXkNO1l9hlrqDInJblj8qTwpHTmuWWy6HSktrfpsTJDQPMz/yx2sjKurrd38Xew28IYyxaWlpafT1XWaovVlpYV1hXkA1hN3UFbk9GDnFSeVExNcpc1VR7To0qkQeWCaEU7iFcAu/Y1OTF3N3Xk+q92+DVWApdDlEPyA/W1dTS1tSJ73z70uzN89f0uhzY8fsawxifGNJDzz7i3eBI0eS3+Pmq0+xO+NLzXe/M89L15tT7s+u4zfPT8dH10/H5Iw8ZL+PP5tfg993p88QS8yDW59nfzjTE2vzEp+nR0uLX2dbk0+ze98XS1tXX0dTg1kgGw92j6r/ZoczW2dfbj+3bzdnSz5nGuZzxt+nv5sHa0rB8j+TP6cbiu+jA28y1HbEVLwrm8dzw4Obn0fIp697i0unL8DrvQsLF5VfEM/lVqurmvOTN497j2Oy/77zTvfjJ5ePc2OMsBSnc69QVS61//n/+f/5/AH8AfwDGA9UBygDcASTnQ9l15nnDLOom7QoRyAPGA8YDxgWLU3hFfk7rfYJK9YTvmHpLdVGCE8UD5uHO357Qyt/Kx52RkadXWGQ5ZD3A7tTY2dLRzYa9YEGx/XI5r8D+/v7+/v5//n/+f/5NgDVMR1BJm8XciiJdNm+Epgi3FMwieBRrWn8WN2DG4lubut5fbMHnfV5aU3/+f/5//n/+f/5//nj3ePd49wD3APcA9/QEKCN//n/+f/67B5EhF4YAfwB/AH9//n/+f/6YAJgAmAB/k3+Tf5OsWKcwTz0wlUhUOCkYNR7HOLhLtgcxJR5HvEbUPOQ5xJEhf/5//n/+fwB/AH8AWHRUiHCZYa9gpW6aZopmlmZ4fY+Njn+VSnVisn/+f/5//n/+f/5//n/+f/5//iNMBbsaMATNDxc6DUMDFbUcsQedHEo+SCBxI2EhQVQqHjdNN2VkaEqSnq+fZrNvmIdFZQk0HqE3JBQuHcIDGhwXIb1Atze2JXQWQksxPhxWH1+zELEELCIWNwAtExzIBi000xjiBgTmoxm8C+sYElkXPkYjvBUnFdQcCtMFQhVEAjkT7gca7xj4MgsMGd5LL08rXxru3P3KcAx5BQUUlBFxA2AWUCY+NkgzPDgvPjJAKUkqRiFRMjMiTNrz9C9KA+Yj4CrXDs0cGAgsDxDODDlHB7UXoQ85HXYHlh5Mb0hyBacZf0hMikujWheGkSFUOg3BEdZeKFEsRkCnWaBQXxpOJg77JgbvENUWB6w1K1gJXxKkQrwIuRDLH+gc0CGJNYdRHvUiIB/g6fcW3xHEGbgUwQ2w/r7+vv6+sN/dRLV8qFyONodPrXOLCKpXxaiWN86ach5qGopeWFdvo29yhVGOVI1WVaeWWJtPjQJuAXQAi1OSWIBSecSLj25VZFFxVGhZan10dnFWeFKqipMYs3F6UXGUS3yHMXlQcjpOimRvYFhRUFNQaTNkEVFagXFmeGMsX1l9Gbp1aRpdWtaZ33ZboG5ZaSJmgYHSftOA7afFr6fGpq7UrHyDwFWlW51koWCvb7l0w29NmLuGspqRn4q0h6Wito2ri2yhV8Zv16rHpbSEy5BSoxebJ8tXz0jDJmEbSAuXANwq1x/lDL8v1BbGO84vzi/AEUUYJSYiDdkh4DPoLTsNLwzvJDw2KzMQNBcMENkOLfL56OD7MyIZIzM8Mjcl0w3kNUoH5U30TflC2C7vJPHN5N7FMa8sph2pIbowwTbLQM8+0kbSQ9VU0iDKXDE1LhcyCuVIFPro4uQg6cvKKEwBRg5xUqUFYTeQDaEVxSzxueoXJgUpFOMfvgbGFewf7/azJvzK0Fi2Ga9i5na1SNpHjQ6GJPE5ry7qLtUnxQTtGvnfEAMrEUYNRhTUGZ9de6FTlGCxQLGnpaGphpxQg6O5iNFIjFaiea2hqaSye0KMdlqUhkSATW5XYFZeYGxhfFiOXZdglFSQTJ9SlJ5swly0U6Jho4auib9ws5GwXMNMgGPFQ5+F3WBwhchzm4WoXo1RikqXl12lWXN9UKSqX6Rgp260NdkQuHu3frFtpHW1abtsfLluuWe8V5x9vn64V3d5lXW7lbhJkDRzOoQ8o1SpmJBIepCqunVxnHqUWmhrXWMsXnBRXlRceax+wX6ce2phbluURolRjcJ+r4+9kLOOZrJLkjpfOn1GnlWqUVpmeFF9JYpQlYFYO4p7aIFxf4Nkb2kzZBFXmk6KhzFLfFN2SHNxlLqcsp2sqqGpoLCqirNxcVZ0dpW4lLOlpOntq5r65ZB1WpNmoXC9Z2FXYWpsD6DX+iawQNcjxz3oCtJT/ET9I+QDTylPKkANyxxJNi4pLTMZHSU6AOAUFhQC2RU40vXo5fHR6OUhxfjfKbwauReXF7lHVl5qIawWvS0fVH43iCZLQS4IQSsgAbUJjjWxKtQUO02mKj5blBkwAQcc2uLkxvNB9R/IHwvyHCELGSsHwQy9DKgHpzy3Kt4/5j3tR+Be2G7QSuB+uonTYpFUqz67MOUGzhHjeogyu0DSNuQgyyjMPb0fzw2eE+g2/RXf3fb59BRQIDkbKxs7ClIdwRzYRPM0zWT4tuodzwHHI+sC5efj+SEq1Ru1MMDk29Pnvfhg/r3iRfix65rVzN6Xq66bj3a/e+z73FWDmpfAkpEr2j+FbKVuy2Tmh+5H0J3yu/vFzbz1183XuCTrMutL50jl0+pR7mGzV5qy58fB3snRzNfg+TZE3J70w92o4cjFubWftrOjlJHSsO/mfI/B2oC6hNNqtJzxuLXZ0s+Z7JbGudW919vcyPSr9ZrhvcXW1d30yO3g4x38/RsP3RDuz6n8yu9A+S/yJ/UX3QLv2BkrBBMnOAfp+eK75e3huAfTCezOvqRr8qEoBhvk7DDnQ+ZD4i/mSddDy4Wsfdkfs1Dkmvi067jN8+2958rwvObU+7P5qvK30eTi3e9G4EjSO8MYwjasI5cQmRB3AlHsvt246rrU5CNjEVMdzb3IHkgpNz1OJSZCNTI/HzId6pzycZkF2re/0d/M4uKOTt059QluLQ0xGd5xTx3IP+Q8z077J/p//n/+f/5//n/+f/4h7SfzKfcv+yLpHOog6inoZPYh7SvwY/Qb8R/xFPUQ9xLy69T4CAQSGyEXFwPrCvO6CIYThhOHDYYV8fT37OMW7/Pm+AoQL+zm+PMF7v0eiSg+NGczFQ+CQbQOtjBERztTIxZJRS0lPxTLJ78iakRGWCZgGidPOqdQzDOhr/gtvUHwN9BOzGbUGIlJ0BJhPK07lB9eDmMlNEdIIBIwFTUAKQfWC1xIJS1DETk1PT0iKj0KPSIyLU4IGvK3Jesn/WJQErgaLAcu6dMIPxrAGRR30w3phAgq3RBkLK0uo1JxVSZmb1I2VWdrwmdOeFmPMm0aSSWtRGh8NI8phn6seIK/c7Exd0ZsMVQlnWC1Yp6yfbGIFnxuyDGAbbdtsliZbbpkqil0UakRiwc9KzsBzypVM6A9tiDIDmlEmUuWKotVvGfAlZbQjJ2spaNmzhmJpMCep6yriNIXhTCxEc8IKDJfNcoDOQQzPCtnNkFnA38bvkDfNOlo62j8cvC19aP6VfPC7bvp1+vN1K/aCY0i9jfi2uUa/BnqMenuor/i1cb3sPsz5hTzQ90LDQX0l9IB5CzJyTbWDWALTBswFp5V3zy8KStOOEOYR1RUQWxLIHpqDIgXcFKFDl5AN2CTCR5lnVbtae1tshXHc65Vshzod5qUfju2cOt64JZImiukp0uG7oydk7+itJ9wqk+Hk5FbqMedwqelw4G8pcis2n6/eamNcJzGiniudb1uuYe4l7KqkaV7pm9zX5abha5UX01qTGZEa0F1UHVbbEVKJRBIhT+JT5QKQgXkVaBVo0eWP5NkqJ5iSKBvckyrb6NYV7p4r3mKXqqdnZmtc4sIljfOmsx1lGuYaHpXilTiYtN5vVzFibpHg8GasaeTuJSzdZxtroGaaq+Ahp6JnpO6U4mcuK+iX3ZIdz2KrqSboIbF7+8Q9BLVIOZ//n/+f/4QHgLbFeIE5gYUGA4KDhvlQfI1/DnhDd492SjQBCIpxSrEI9gDBRbTGsIPzAW2GakCYg9CAEcLsRi8K7kNzQI5IcwJsR/JOeE05BLmNfcS9BL2sPq7/SXi1fsCHCEoAzoETiE8NSwvMRo9AH8AfwB//n/+f/5/f/5//n/+PgTQAq4Zrj63Crszt1trCZBOuRCHUYVMZBRkGipGekohUYk1yx9OJVAaLvMv7QYbLS0TzxPFCawvPgUesAiXXJRaoTbFBMEEkFePVo9TnYuITcYDyAIAgkkjCsgfJhhJHcoHkQ2wMCYeDQviVWOBf4F/gX9//n/+f/5ZVcrq3fHY7H51+gY4DFpZfXVm9iDoNusV5BPjDeIS1sL3ON8t6yzlSvNl9Wf2RPbI23bcgOl0zmLM3ZOCzInPqL2mrKPsibNysZb4QeJL59Kut+C5y+KXiMdW/P7+/v7+/oNFLOt430nnH9IpMRtFAc4SKy0ne79YilGKd+iS8pyblYDlaE1vjnRMQQ0ro2mhaQ4wlzm2i6aOJ88ad4tycXa4mW7Lj6T9nIailIvdNrcM6ClCCMEISQ8WSHbHDFApvEGK49ANQWKqppQON4vV9O6uwbaQyYlbCS0D+rdUGw4fVhRZA7UUUQ1eASYcizt3d7AFfm2xj5NLdjZ4QpIgux2kVqtcExxZC6Wdr5FZDM+Hx3O0nxchUAFPA1QQVAertMKfxF9rcJ3Dv5S3i4fIuGieHIE6mTfXK6FBkGUXN3tfGjQQLo9qHTWlJIBWRAQJO3/+f/5//n/+f/5//pcFC+eHFIcUhhWJC4gIDwGvDQkT7CcYFyURHgTqMejlGrlyHgI8yvLL3A7mvt8MyyIY3AoA2B7HC7kC5w42CjEKvBrAKME+4DrYJ9gU1e7y5wr+v+Ao9Tzxuue2GxbaywIXKAMa6tTO4eTqLQMZ8AwVKrjk8xq87j3aAc8HOQXGAiAV2RjVL+Aq2DXY4BjnHzfaN9Y04xL79N32Qfxd7Ff5iuW30LvC5+bQyf1I7fHj+tsb6xba57rqzdP0Uv3v5GUAaeEOyWN1hySyBpsIGT/UNfLG8OPX3eDnwwz7Tq2F1BVLraQxVK3U2jXsxRwg6H8AfwB/AHpKZBotLRs2GCQDI9NW11sfEcBKrjkT3gfEI9Up4jHmJdIXwwFQCawTxRPPEr4YyQ2/F8YOtxzbBLIn5Sv0HtIc1iPfJdkM2eAaJAPDAgImJPxB6RUbu+7a0azNw7Y/9ELlva38K/b0EOnc2u7T5dvM5sbZE/D0KCMlJCHMCAIuRvBG5TrmLeH3NvwiH/Us7TzxvP0x+83wz+be4d3Y4tHiz8MC3wTb2dLeMfIdyRAqIRTaCQIWIebb80fuQ65M1rTh5B7AuOWa5lvCMsYW3Cr5tfwu+xXY0KR9f/5//n/+BgSyofVicXaLv7iZ5WjP8OUdA+N6iH/+f/5//mgUtnWHtl9sut5rWpdMeBRkAi4NblmXgm6akYtmin2PmXdmeJC0YrKdkd92WIhukamHkJWpk5S3amOoUaGEuICTmn1eiWlaU61VgX9//n/+f/4r/Vn7OAygZ4dGWlkt57sOeYyO26tPZ/WffYR8knB9dXObi1xUfKlqn3ihZa+Rr4CNVXVwekKXTK5lup67frR4OOXpWQvTpVadUAEyo1moYadjvoMnzahVAsYf1Qn0CjIm0izsCB6KCLsN/PTj6WcChTEq78rqjk9ZVd3xHuOdYKJUpFoo5CbboPueZmfxn2Sucb16y4XKadd34GTdZsVau1+1V7BYskwtviDME7zPmHvvKXkTsHUVFLUKUy/EB7UBrSvPCz2oTRPeZxzZ6nwQts8tMaNEpkc8MoMWq1OtVYF/xGGvVaxL1NKhS0k8LtImyLJdS97KhU3qtWMixpk1zlvPW65SuVbXayS5zVLmUNhC+07aRcMswwybCOMs5c0FKaQx1BWthfvYrh7OTtco1ybVJNQh4/fwHPXl1B/OHUPiyBrNITHl0CrkHtgw3yLpId001CTs7twd3CYtwt0n3S7jNeUx4CsfBiOtH6QSliIeIiMIdgOHFZkiqSCt80vtIrTr6UHiPAVTI/HFIpwS5z/cwus0kuOU5MTc8my6z7Kp4YW3j5O5Za86+ID8l6dv4Oq3vOg51fxB653Ny9hJFPZ+ddjsKff6Bn+Bo4S2i7GNyorUk7F4qEy9L/he707zGdRg3HvQnMx9MsbvurhPOtLaX71kwnUw1qxXQfinUKtdMNqmX6JUpVPIJpOamT0pzqY2P4YaEyHcI+Qv0S/x0fE5+4fwVq140Kiy1OLO48vt3MrX3d7N5srR2N7a9tHzOtYv6CgzTRBt0B4mHLoiB7gmsJUELLkTmzcwYQwnW0NI2P1ZNWIreRxvI5YoUAJgFrgYBCssJikKATsyRAGGPsJh6CrY+fvTIvzhxz7+v9LbxMGX7Dz4/YTHTvomIABIQl+wYKkR7Wu1bbUd9Hm/aruLj5ZYiYKNVlWnecSFyIBSan2Lu4G82/xoWSv1z/Da6u3h7kehQW9wgFZEBH/+f/5//lWgiYKN8I3wjfAS12x/coiTi9qW5ozTxbXHq6nInr3D5JSxjspoxGrLVNJW4D3ZQNWk9Zjjs+iu6Dbd0MWt9bHtjdRHxF71ixdxZ6F/m+n62OHpx1pTiWmDQPygxxzPJN4G8nEfEZkFbAFqAdq338yOTm4ElQRxT24tDTHdOR3INzAmsGEMuQlHAS/92P1u8432rDn91hUlWTWWJSdbJf0fLC0gNxZANkxKQxlkLogZizdhKUcFtw2uN6c6rwrNARIAIhboBgS9BODPS/2K112pM8ZKpyt/DpMAzijtW+Gh38zA09Wustf22ZD+of4h8vYq2AEJKTEnVytVMyEHxQTeBxXs5+k9/Uzgq+fRyf7jMksqWjdKB60UbAJ3FwT8veYu+HbPo9KincnSfN47ziLAWMMhEwBM2D3UH6MprgXa2xfWRIXFJf2sOZYlFSX91uCW3Jo2Ab977PvcVZfAg5oQ/SvaP4US/K6bzN6yfbGIupa+sITOgr/ChaTf7EPjWtCX5F3y4eg13tmwwcqiqKK6s9Bq3MH8PPYey1rPJMcc3gbmW8JE1gvmCykH0ALXVbszyj23CsQtrj7PRbdb2WWyFe1pz1CyHO1t2zT4TMGn7qnqMuNQ55v0jM65xcCj7Ki967rKZuqJ1I3KwqyrssmJz4LMqr+n7aTAhcWlo9CMib6PvJ2skLTCZ3+bZ2u1hdZK6YRvUsAZ0wjhJevA8cIu6csluBrxWKK5zYyVmmehjymseONu20bkyfrc/WLrJ7I0tyX8oCXvKPjKM8A4yyXkLOSrycmw4Zve+rH0l9ZE3ynEL8dv63rglp7Xfju2cMlR/XzbKeYU4LL3sLxY8Tj9bc9wp0vXd9yw6cfuotjh6frN1Nfr/jPb2bvp4pe5y+Dit+CW+N8p+rHnDkE+OT71h3FVo1Lbr90QrS7TDfND1cbod65V/n/+f/5/0ufglq0KFiUsHyMjOB7lATkIShm4B+wm69Do7A/tCi7ZNtL+6Ln+uM4nYAxlHUcVyBwIEuZP505IFfSk3efrysznvi5493j3ePfYfH/+f/5//qebuI66kjt7WYlMhIuWdpyllaSVopV+paaYlag+iGCckZOpVloB6O65LfIg+rf8Ma7B8j0XCRMpGxAWJxckMAXCFsZlGxrGexsI6BWvoDExIYVFSE5mNm83lhZdEMFHAOYHuvv3vc6/4tDWva7ImaKmfKKip4+1s4joeeqMmkqbej2reF9vp1VbYX6zO2hIaXJPI3czeWpprXWXp2Wvk7m7dqt9v7THYZZut4+7qri5ypjhhcKrqtG4vrPRraO6z/qzrs7grMDaae6h8z/eBB0u3iP9reQItA9FMZUXb1vnOs0onnL1HbQXWWjiDXQzeX78amkjdwWkGGNOHCZlO2hIaSZ2HVYaREo1OHVfb1thJnBKm3nqZnp4QhJLISYaLiIJ2hEdAeb4It8CtNzz7zvlMdo6/MPlrviA4HDNTuFutlbfhtth67ueE8YtKgdEHGQIJTTyDT/XB99p9OwZuBLUN5Y60+x/qX+pf6l7TuK76fk4B3tff/5//n/+8bURC/FPFOcx+rzsyfsi+zP70+03sVbERJdlYF6ZbMJ//n/+f/6l7OFb8jvYxM+4wcXDxPtNiRTTxcm8y7v1yei3+8f8w+Kg7az9uvpH8UDsPvZh95D5l/ua9T/8pfGO+Vb3lPaJ+43zZug56j3tN+gw4xwJdgp29db3thFc8z0+6fQr97PzuvG//Lb0wvm79cERWwl2CHUQcRpnD2TtxAsj6MfjtuKv/Z3EEunz8yDTMc40/MThPPwo1O7vyvhQyuS268DN3774db678kPmMfZJzVPa5d7L98Xf4Ozn1ErMRN/z7N6n6aHM1tl//n/+f/5//n/+f/5mHLEEVRPb2vUuyNfW19LbYqpBig43AH8AfwB/GKapf6l/qX9//n/+f/63u+7Q2c/i0ODR4M/c0/LX2dHh0EpsVTJASUB0Q0Tb0UpFT0BOOkVBPEk5TPzc99T9H/LV8tL70PjNPwEwVPzRIS78Mvo39TLyNPc78DjsLgl1CXYSJCkX8CseXyJhJ1wXKeTKM1FBSuPM4dTNgkZy9tvy2fzaUypXMkoOYyddLFU0zUTYLua+zrrQZ1RmZGljPFs0WR7K0lovUVFSNktQ8zbfOva77NDxzfqu9Y2mIFhXoSCqL1dZqTPv2Ks788PATn09Wlrfdt10XVrWmWka9KxfWXj3ePd499/zzER//n/+f/44dbJb+D+0bLt4wn/IbeV2rirEWKe3YK586Nlj/XXVtK2V3XT7ov1TOgfaS5wLHzgwBbi2whavoMZlvWfyPcZ76BXcf9KMbpGQlY6bpJarlqqVrJWmlqaUppOhk6aRpZC7ldqN3Y+rlKmSp5Bula+SrJWslqCUro/Xffd+7yXvuyME5r3sv+0T7Lrmruig97nFe2SXqJlcAxotCCf19hFWEicSKxMuFigWKxooMg8WMRJgFxwVMhcvGh+cCxg+OEYfOP7+/v7+/nhCZnqkVsdz4YyhIL6+vr6+vgB/AH8Af3/+f/5//uGMzsmx0I/kDOLl49zYGT9LrQUpIOjS/cUc1No17PvY1BXmULfzxtrqzdrt+jjftsCuud2k489be+/EYSl5gX+Z0oqjvWSYuqaos7vPmHudfaKZha6Pmk/XfXOK935bajhGUW9ZZUhSKjlBPTlUKicpHDYDJhe/H70GUBwLuxJsMzQfONpLXQE6BzQEYwXq0yMUowTaHONA9WG9tcWas7umqLWLrqvbvNRy1766wfHQ4JWmmaC5bKqaZpOZo5qaT5mFiqNzilllX2lXW0GITXMxbHANAJ1LmmZhgDd5UZ1EoiK2LMw1tHGIneSLyzzBprbPzfS/5Nyj9SEbBt4F0DjvyPRH9t7JGN5ZsVKeQo1cQDvCLpMrQDtrcElaGUdLfY1cXqRYy0uaZmFPzACdmfS048nfPdwGnjnHM/f+CfNDxCy0OcRfniftXN+mDQP35rHQzsno2OjRxfookY/kfOhDcWCuuPP0y6GEamNThY+Tl5d4np6NfaJ7nZnSgX/iIH/+f/5//n78f/5//n/+6tN//n/+f/5/jX+Nf41AQEBAQEDJxP7+/v7+/n/+f/5//qkAqQCpAOhrf/5//n/+AH8AfwB/fwB/AH8AfwB/AH8AqSqpKqkqDo0OjQ6Nf/5//n/+f/5//n/+f/5//n/+f/5//n/+AH8AfwB/MVnWreyzTKcwTH/+f/5//n/+f/5//lStf/5//n/+/v7+/v7+/v7+/v7+f/5//n/+vSdWUP7+/v7+/n/+f/5//n/+f/5//iqpKqkqqX/+f/5//v7+/v7+/sHU+LqS4+lg8myU5LQ5lM2eJ3/+f/5//n/+f/5//n/+f/5//n/+f/5//p3Df/5//n/+/n/+f/5/fwB/AH8Af/5//n/+f/5//n/+/v7+/v7+KFXYsHANJgfcNOvO8UAk9iXpFvNPzCYHX2lXW8Cu75uwX5gtxwFOa3WHAgXAAmXQAlpvogGsAllHzQH0AVSgBeIBS3T0AiTbD7UB7BJgvAFZixMQzwJfrwFhOFx3CRMurAEObCqDA1O4A0yPA7EBd4cBzwIHyAELjAIrnAOAAfACT+cCaYsBDYMCCMMCNgsf3AJRtAEK6AEx6AEYSB+bAUHkBDC7BEb8AhHPASaoAzjEAiXbAnbYAXKICK4B8AIGhwEFvwEY/wHAATBeYBhYEX9pQIsBkAIPywE2xAFCb4ABICE8HxAqLBEgIB8jACwoAG8GHyw0EQwBiwypBOQIrRkjOwM40AG5AYMBMmwpLIAB/AEGLxi3AjRHXCsm0AFcTw5IOGNPO3PcAyvvAfABkAJk6APrASeJAssExwEEIR8umAE3CDaYATzXAQCDAgGcARq3AQqwARYQLBwofDwoeAMFpwF38wEmkAF8HwYkQoQCMYcCPNwBM/wBbLwBKP8BnQJkA1BVCDUslQGMAguzASvMA1IsHNABWAcsMFTkAeYB5wNIswJuswFNnAFQ2wFMyAMFgAEcDwKPAl00IVQbmAEfMybIAQR0KDcXMCTzAiaUARuQARn/Aho3E5QGA4sCYxAJOCKcATZACXc3gAIKbAdUCYMBFrwCnwEXFjcUewqoAhksC4sBlQEPKwBqvwerAYwHhgKTBT2fA+4CwARBMATnATBTCo8FGO8BDZQBBqsDOegBFnASG2N3JHMlhwEUD097GhMIQwYvQUQeNBogRQ8LJDQLKSgo6AExmAFCfyjXFbQShAIHW3qkAzmHBKIB4wEOlwEo0wEOXD+IAgVDWYcCUqgBzwHDATQDO4gDB4MCS+QBXccBPdQCCIgCeIgEbKgMSuwEN9wCLtgCCEieAZwBDowDAcMBUKwBLXROmAEwjAIIrwEx5AIKDCAkNscBDIcCFc8CKdwG3AEAPQDBAQAljwVoXBm0BHMARQAr7yEAk1nKFCDOARsDsAEYaA9XRwfTAVeZATStAdQBdXeKAzeOAaABShQekAEPlAFDEyyEAisLDh9A3wEocxagARfgAikMR/8BEhclcz47VitXwAL9ApcEsAF8yAHDAQPEAS5sNsMBHF9BQ6MBP6IBkwFddLkCcKECYP8BNHk49gEoA1DPAXe1ASNIO6QEcKECE7wBOIMBO74CqALvBa8D+AZjrAG4BpsH6ATnAv8Ba58BDwtf1wJ4R6wBOzNk5wFoJxNxf6gBS7EBA4IDU7QBCGYLxAEcvQWPAcYCTJ0BsAE7E6UCHwZYjwF4nAE/lAE/iAFLwAFDnAGMAVErkgGDAeABM7AB1wHeAkB6O4YBmAGnA/gD4QQrkgZLrALcAgjsAR47HDs0hwEEiAIaJz/kARqIARCUAVQMQXAR8AEsywIk7AEXVz3EAREvFmQurAEn4wEtexbnARWvAQPLAQGHAQsLI8gD+QG4AUK0AcsCUK8EiwGGA1upASB4O/cCP5QBIFIw3QKnAm5AeU8AO74CaFPHAYYCW54BM44C2wOcArwFpQQQiwHoARCwAawBbCeIBacsIFw/PqQBHHjLATiAAUtUKJkBRFEUrgKbARXbAQ4DEq8BLpwDJIsDAIcCuwEkO8wBXhMJM4EBXFtfPxcfnwW4AQvUAv8ESSDgAbQCGmwOfBDcARKMAQzYAVy0AULTBM0BoASyAUgNLGkHdLcDD4gCAosCITB4f1DDAuMBHBjkA2HAASyzAQWwAR6MARgUEBMAjAFOrwNz1wQvmwE2kwIztwLOAVwsgAMorAMsCxSrAjEQpQH0AhiQAswBSKsBjwMD8wIdjwIN1AFutAYshwFTzAEg8wwAtAF/kAEDqAEHGA/XARLMAqEBFzW7A8wB6AK9AcMDtgGjAQnAAS1bMvQCwwEYJIMCnAEUCdcDIawCvgGLBC84L6wDtQGzAxmUAjj0AhBwEegBMucCswH0BUDIAkyMAmSDAlWAAVq/Ak3IAUbYSZQUqAwHyAd41AIGKziDAZkBlAFP1AtJswtY8ARp4AYP2wMLfAzQAjCHAhVvOGRa+AEggwFU3wEB5AE+owEIMJABkAEEmwEO4AEAiwMKsAI2pwIesAECoAItywMnj2ODHGh/AwnIARdURYwBDIsDvwHDBDOzBvgBrwSiAVPmA6QBAJABGIsBDssBaucBREcRvASXAZMBG28AkwEVvwIzeKIB9AMnHLABLFffAjywBKQBhAMgMwCTAxlbA9APtwegA94BVNADI+wB4AMwqwIctAFKzAIJmAIytwVUjAY84AkuxwT5AYAGngHYBMsBrwUSjwEh2wYJzwMOI58CxwEbPJICxwLHBZ8CuwPfBUfrAQ3XAQeLAhebAhtIBOcCH5sCkwEwSnsw6wGfAVOKAWQE+wQhhAECUD1fZbMBRCBNpAHlAowFrAGMAfMBowOnAs8DogPcA8MDxwW6AkC1AsgMuQGXAS78AeQBgAapAfwHVOcGuAGMBbIBuAYxuwXcAqcBzgKMBIMC+AINpATvAkg7VCvgAa8B7wHeAUMFEyTbAR/wAh3IAkGjASwUDbABCNcBAlMqkANQqwNFXEIbBIMCLMwBeyP4AdQBkQFPAvwEKc8EH5sDOktSXBuwAX7PAroB6AI3T5gBnwFqqAEZOBRIKR9fGKkBcBhHUjA71wEwC0CnArMBjAM8KFN4T48FhAHzASPIAvABmwevAQdutAEz4AHvAZcBEMACaXikAV+0ApQDQ78B5AH3ASmwAXq8AUXAAT8AeSskFFlcAWCAATceJwY/GCQWVApgTxMJOAkMB0AJDwk7c7ABQIMBTJcBDS9UjAEkgAETOyAYDXMeKxYrFYMBMmdPmwEslwEM/wEI9AEEhwEd/wEeTEYTQIwBPbcBwwEIjwJ0f6ABMZACSZwSWbcBV+sGQ2f9AesFGsQE8gMsjgKPARo/igGAAROAAUUDKwMbAxEMKgxSCxYYGgsSGDIAIQ87AxsDDQhQDC5vEHAXHBIDNAMiFBgLCAwQMBUvQ1wAI3Y7FkAGKAs8EQQpJCYDMx9DMzcwFhgBEGwAFQAnD0sQLAg3FyUUJxsEAB8YQYABWmAuQ1hPLsgBBlMUCBZ3FlMEMBaIAQs4DRQbeABPIBsWQAIfHCcOMAgsBkwiCBosAbsBCvQBD8MDHMwBQYsBAlQCUwNQIIQBBGs0dABHMDAcOxRDNxczLyMfHCRkKBY8DQBINBdEAyceNAEzIisfBCAbMlwCQE8DGVAQEBMEHQAhSx8QQx8DKBlrG2ANOA44GhcgZAAcH0s3FwZoByACJAcPPgwiFyBYDAsgcwZoIGQBKAELGl8EJwJrARwOUwo3EiwTVAlLEgdASBkAMiwXBzBLAl8rHwhMMlgaRB0MIyACHziTASxAJmcgiAEmKEtYQQdYMDccEiAmDE0jGxNPOx4nMxcDOx1ACywKZAQQQiAhB0cIISgkC14HPtgBJyeHAa8BDTc3Ows/JQgfGBVkAD8bGwbPAT4/CyQJL2dXDAwVPCdTBUsNUAlQAjMdJzlPWbQBN0QoD7sBeLQBU05DXJABBE8SNxgEHlAWHBogGT8xNAUwCFAsLyJkAxwYByUTGw8hTAIPAhQVKBgPCzMaGDAQJyQKBBk7MWxECwgHHQwUIyELCxQTODYQEBsjIxOoAQQrIBAkNwIXKwQDMBpLFhQohAEGaxKIAQk8BTtHOAQABRMEIB8fGDclAC4nABsPKyEECCgbFwo/CAgHXEocGiwNDBY4B5ABBTwdW3HEASq8Ab8BrwGcAb8EuwHQB3O7Blv/AZQBzwEAY9UBN3SHAQZ4gwE8AmuSARhMuwEViAFG1wEpuwKNA9ADe4sEuwGgBMwBPAEHFoAGNm/vAugGwAG4CJcCswHeAtwWwQHrCr4CzwNYwALqAoQDD5wC4QKMBALjAuICkwMksAUOrAIJKM0CeK0DO7YCM7ICH9IB2AEIZIEDzwTQAwxJkwNAzwIZzwUmnAVNrwU5Z0xTQNcCd3MVd0C7BjIbLcgFtwLLAzfDAwbHBtcBbC5nGUsM5wE1NCIzCZgCKBwSTw1DDChOHAMISVxMJy5MJ0MftwUj0ARma1z8ApQBnwRMC1PLAQhn0QEP8AF0lAHYASigARykARXbAjgbEAccDAIHB4cBCUAJTAVMAQcV4wFPkAIFhAFUBAx7IEsCCwwsCVgcgAErBxoLEhQEIxekAVYwGzgAGwkXEQcIMAAHEBQfTzgfI1BIKAknAScKRAq3AQBQMkw2OxUoLlcSnAEqGBGAASVErQGgAhPLAQonN5gCLNQDKzQLZzH/BhuDAhgIFGwEiwEEBxIcHgwXKAEkJBAOvBraG0wFrwIBUyKTPvQDtwERzAIdzwKTAZwCF/cEE9gDfYADL+gBXg9AjwKkAWAGxwE8sANZCwcTL+QBCliHAZcBL5cBDxNr9wI5wwMW9wFwMDmXBBucAaQB7AEZ+wHEAY8CIM8BqQHMAbsBtwSEAQcuBKQBfBCoAbwBkAIUPwDUAiUXnwHkAlp/GvcBLNwBSYwBCRg1ADEfNdADvgG4Aa0B4wEK5AGjAbABergCP5MCY7MBjQHcA1SEAUzAAWDAAiWnATDbAYwBLxvUAxmPASwUDoACoQEDdhAAJBMnHQgNgwJp5AENaGZQYR9iJAMoLRxHEC4oDwMhGxMbE0MYFxRvAY8BFGM3owIQwAQSQCVMADwAOBIoFCwRQBBrDnQWF048MQMjDE4gDwgmLwQ/BQgWSxkrBUMGFByIARBvAVcBAw0bFywLYxIQEhQUWAY/BCwZQwYHBicJBCATBB8EBykvAxQLGwtcLCQCHxUrAxsaCBe4AT8sGAcVGxMkATAmAyULBLsF2xwYfwhGnAFMuwbHARtMtwSBAX86R0X3AUFn8QL0ApQB9AG9AuQEmAKfA8IC3BEmuAE+dBITGmQAUB0EICwFQBkIIEMUYw6QAQA7HEgWbwQ0VMABBmcCBBhQBagBL68BB4cBAlQDIBpQF1gAYAcjJNsBGEcAKxhMGBMmfyk4Qng4mwEcKyMvOxMdWzo0KkAEKBg7ATcANFhYDDRJIxlQAgQeLBsXGCwblAEGGwErSQM5WD4kQhMcKxcnFBgyODw0HVNgRAcoFQhFAEsbBgwbACc/R1Q2QBAXK0stVxsLFDMbyAEbRFY8VFyFAY8BQwwbwAEBXNABXAUTYEAxBJoBHDskfiwNQDxbCjs7hwFRMCgHJDgQExpLARwiYwpACmAMXxJnAkAeUwFELnsPQw6wASKrAQpXU2NseD7HAgIUPogCJF8szAFapAExswFZCF88MwA4NBcbMAweDxkwJBcvHxccISgXDwNIDS8OaBlsAVcfdAiAAS5bEFg2QAAvSCwSOE00gwGcAXZgPI8CQrMBKBNKjAJHU0icAR0rGjwJewBfCqcBCGwRjAECiAEBNAs0DBQ6dFWHAQRsAnADJx9zHW9GzAF1RCIgUZMBBBMzYC1MIHgBJDBQPVsnTxeHASNnCBs0Wx6bAY8B3AENNwm/AQefARMHJB8sbwpLG0wHSBFLHxAfxAEGJxlEHFgYGAp8AA8NZxE8AysZPwNPCTsBRy8rYRtLIAgwVAQ8MCMMKCQFJyA0Aigd+AJiHxdwAjc8tAFED5kBSCWEAWJDdPMCW8swgjDMARPfAc8D3AqDE9wCpwF4lwGAAw+7A5IB7wFrXwRbgAHXAXG8AZIBmwVJT1YbLTQlQw4oKTciAAHHAinEAihUEQARywUD8ARa+wEmvwQ+rAKMAdsCLIQBoAGwA90BpAMUywOQAUQD9ASzAnurAUcHhAO4AosEI/sEiAGgBwhsPtMKnQKYVOAEnCeiAdMSMRhyfxJ8GkhHgwEGK0wTEg8YFBMUFQQJFCIzEAQIHxgQC6Un0g1HhAGMARpjgwJ4cogBrAEnsQGsAZQBB4YB0AF9JHqEBAdU4wGcAeABiAHLAY8CjQGTAwjTAh/YAUHUAybMAhMAQHelAeMCJ7sDCqACKYQCW/gBWihTT50CrwIKoAFZlwIIswI+K0sjxQG0BQ2cAuwBAI0BAPMDlwGzAf8BvQLbBqIFuAP/BcsGkgaUARuTAX541AKbAWHjAYUCB5gCgANylAIBgwGvAVRxlAGbAYQBsgErgAH3Ap8BuAO4AkRCJ94B8AIYwwI8hwMoP2GfApsClwNbD0UMgwKvAVEE1AOMAS4oiAL7AwjQAlyLBB/3BTHcBIcC8wYR7AYnqwch8wE+UJ4CJ1SABAD7A0qIBhjLA06gAUC8BhurCLIBsAckxwKuAYgEEYABFhD1AbQB7AEDhQJcjgFMggEAjwI8QDjYAQzXAUjmATi1AcgBtAEfzwG0AR4jswGnAXvwAXoff2MY5wETqAEv1AEeyAFQkAEdSE50iwHDAwmvAlM3LtcCPKABDNcBrAHvAgLjAZsC1Adb1R3DLsgB3AEwXkxNCxk0KWggJzxzRBNOGz4gDC86Iz4cAkg4LAVEUrABDBgyFxoUASQCDw4ACxcgGAIUAxsDOFJsACcbHxsAGBcTZAojJEgFRA8UOWcVdxAcTXQHO1mEAQIkSBxIREhLRGsCCARACA8YNAEXABwTdB14PTMv6AFm8AFK1AELpwIBeAHjAQB4QuQBCYwBNwwJLwOAATUzNjgOBBeMASLDAWqQAgKMARmoAQarARbXATSXAyHPAQtvEnMRhwFdqAECdyFrAj8A9AEPeB7HAQWvCYMIAwg0CyMELA6wAQUTMTgMFCEIJDQLNA8ADgwVEAQTGB8bAD0wABskGAofByAlGBYgGRgQDAwfFQskIwoYBTASDwkfAgcSEAMnQlhBMEIMLUALKxtHEAwDEwAYBB8cExckJygFBAIcLCAvEDQMJxQQABEHHwcSGxVMBBwOKwoQBiQRMwc3BSMWOwcEASgRewsDE/gBA0AUXwBUFigYKBEXAwgQIBEAFAQsSAQgDwMuL19kAMsQxh0AAAMAnAv9GxAzkAEYRBe/AQkYCDcJBBMjFXQGFxQcARgBNAUXCAAVbxikAQEMFzQxECQXFGgtAxsfD0ARCBMoFAMmIxQPAwAcJBAfEBsNDBQUFDsWRAhYFzRwLBUEGA8BHxovA2tRgwFGPDEzFC8gEyx0QmgZLBsDHgwbxwILACMEDBMvIBAwBFM8HwcYUIQBGw+FAawBVA9ofC8TNEQxBz4fMjwkBC0Mf0cCBCEbCh8VDEFfQXM8FwMcF+QBZMMCKxgZMx0oCBgHKAATITsAQxwcJPQCRJ8CfUwCIyEjEAMVIAgsCRwFKBUEKBMYCAIcGzcAnAJeV0eMATofEDAdKAaPAUcDJlAbJBgsI0sFYEQQESQKRz9MCTQaECrTAkVHChghKBcwGFcrGxcDHCQWNE0LGzsEAxVMADwBWBUzETgAZAM7D0gXFCk4E1gdG50BmAExgAUGwwTAAawBG8gBC6wBCJgBCiMCSAh3EWsA9wIO0AEM2wEaXA68AQCjAQ6PAQgsCtADH9wBIFsPLA9cFEgOcAy7ARJ3A1ABSxF0QVxWBxZsBB8FKFHIAWkPkAGQAStUQsMBNi8ONxEMBCMVSwpsEUcZJAlEFCAQIA/HA18bGYsCENADPn9NS8EBrwEDFC2DAigIswHzBVgLFhgYLwXPAZ8BIEcAAfYV7jdchAGtNssJBHc8jwFwvwErdywdjAOBAUvKAcMBugWsAsQGiAGCA6wBGq8BGMACAE9OhwEO4wE9lARDgwHxAgvxB5ABPiikCIAC7gGQAQGcATnTAfMBI90F0AGeBdgBpAKvATIYTNgBS0hGnAIKPzWAAVLMASUgQMABEz8f5AEBSDqsAVcYQCQF2wEoNFGLARKHASGDASIcTIwBDusCG5MBI7wBK28RVyGDAQfvASqkAjSHAmW4AR3IAz5EhwKvAdkC4wEZxwEW1wPSAcACowe8Ab4EC3Aw0wEHUQMnU6cBYAcMogFAnQFw2AFf3wFY1QF/SgCCAasBiQFjF0M/ODbPAk+zAQ6zATQYNNQC6gm4ARdIII8CIrMMiw7EGukjhAECHAwoOzQjNBtIHVMJLAqoRKgEFyOEAwy/Ab4BPBwoKnSPAocDC9ACDFcQ7AIjrANojAEnC1SAAUg7KCsYcF1TL4gCUUdokAEImAEd8wFPywER1wETQyGfAQFnCXcEnAMenAIOABiTBPgB9wGhArABK8QDUotb4BUza8sEJlMsJ0a7BS8/QtcBPaMDADuEAeQCpQHkBBWAAhDMAivQBSnUAifQAQaIAQ2wAwMoCb8ClgGYAiHDAVboAlcDEogBEQcrTFn4AhqMARXAAhAUCL8Ce+8GC+sCEdsBJagBL78BF88CQOsBhgGfBTDnBwjnAy4oAUhJjAM1rAEZ8AEkyAYjqwI7nAMl1AMrb2PDAiszMK8CApcCeEdv8wFu5wMKhAUgSAuHA0jzAo0B+wF+9AKvARsC0AIVswIQNw+QAT+wAh3cBAPTAwNshQG8A7wBxAEItAFlnAEDEGv3ATjQBGMXigLgAcEBtAG9AzeqA+ABQM8BkAEwTPABpwFc+AFTRNgBMYwCCByhAcsBNVsbYK0CWDKYAVj4AROzAbQD5AKjATSkAQSdA3SSA3yHAkPpAX8Dc4wBZ7MBKPsBVydHogK7ATZ8pQLnCnQPRG8QC/0BbBkjKYMBKesDrgaoBlAwdaMGzQ0TAwwCyGSeEr9u7ggAU48CTJgDswGrAhicBAnLAg8cDuBt0wRXOQNTWE/LZakTCwEIAq4q7h/gAfUD5wN0rAHcAocCItMB8QGPAfICowHdAf8BmgOTAtcCH4oD6wLzA9AC6ASQBB24AmScAecCV0e7AXCPAogBgSTVFhRkjAPrDE8AbA7QDq0DWB87GyAzbB9XLSM0AEsYHSRJdCpLebQBNiQKFDOvAgsHMIgCIq8CDBcxJCBAGgdanAEbR4wBXzhMhgFTDRQsQAgEEQcyGypkMUQ/F4EBK+gBHzIUJTMHUCMYFgRPJxswVwyXARBDEBULIhgMBCAfPMsBS8wBV5MCPDggAIIBDGLIAVcPNBssCyq3ASSAAt0BCBPLAcUCiAFzLA/bHNAl6AFiDBEYEh8DVA2kCKceCAp0BqsERQgAAAHgAiBPCTASgFeoHJcBPvACL1sFowFKkwEcfAy0ATUTK1tYEA84IyMUBA4IIwQXJBEsCgwxOwgPGwwdCw44JAhhMDg8Eb8BPAccDxYgRSNoEBsMJBAlAyYMHBQDCx0HEQAPr1aLHFsJGA5bJTMJEwj/AlsPBAQClAIcSwdAEMAGkBS3AWCEArMBvAEH4ANIswE1zAHGAaQCT9gBMCQ9TBgLAmgsCB1MHmwMQy7DAQLYAmwkYYABJ9wCAXcf+wEGZwRsJVQL8AEK/AMIpwM53wEGSwoXMZABG4wCHuQBZcMCOuMBM0s8OysUFB9LQygfAGcNAy23ATooAnsfBzYkAbMCI2wj4wFP4AImkAINzAQXIBO/CgLDAg5zFJQBYqwBAGA8mAIDvAEQCCbnAQVzHsgCDp8K6QFgBpReaCwroAERZwXfBA57XO9gmxMoDiQD/wJBBAEDAMACGBAKOALjAScEDBQHrwfwGR8RaGLkAQsIHLgBYx8sxAI+lAQMjwNB6wMlR0VXWIAIUocJiQFQLYcBVDxRwAEs5wEqyAbHGSAQIAUjJwgKOACDAQcEDBQFXx1nPxQGJxlTOxQBoAv2DyAAHwG7CukOAA4UB88BHwACCACYAQQDACcJkwFxJBojJ/gVkQUEAQAfzEnOIm8Fr1zNGxcJowEKhwE/BwEAAhsfBwgIA+ABPgMAJwkvIQAGMAovRzAiGwQXAiMJCAIjFwARAA4fGwAEABfUFucFDCgINQcKoxfYBgAABwAfGwQCDACYAR4fBwQACxUbBwQCHxcAEQAOA0kjMEQXWx8AFAMR4BrZAzwulwFueCQwaSAXNDgjIk+WAYQBUSwTEDEIFjAXEyVEECA/hwEVLy4QIC+LAeQBHCQTQDojQk9MaBsoIGMSXARcF0MXJB0YWUMFRyUoCysrHwQLGkRLJDQsJBgk2x2YJTiJAgTAAbgBJIgBGyRKoAJqB50BoAOUAXd/jwItmwEAP02kAUsUDowBeqABDFRpCBwUbFQocI0BPGJMSGBJHIUBUMgDU2y/A4ECxAKeB6QDKKgBAwPcArcET+8BnQrsAo8LkAJSAFbQHjCvChu3AlGIATeoBHWzAp0B3AUqiwJvUArIAi+HAxEkNocDSa8DFRcVhAUsvAI0uAGaAZQDkQFchAGPA7ABqwMtA50BkwIzN5YBQJgBoAR2twJThwIzmwEB7AER3AJw7AEwrAMTSAKoARrjAUlMdawDNosDV28fGJIBhwNGG68BsAN/2AEB8wEzlwMS2wJ8vwIXCzXgAXXnARt8F48BH5MBLVd4jAJUjwJAiAJiqwNOcyAolQHLAg4AUCtHExwLCwAqIxkrDAAVVwAHFE8HEBMrBFMJMBErBx8kDxg4BmwHCwd3BpwBFTQIDAcXFzwBGBoQFSAIBw4jFBwQAwskATAVDAVvEUcFUwEACjsDSxovFAgTLxQzEEgGCAcjFDchDxgcLSgHHwscBDgABx1AGjgHU1crJB8UMEUgC3QMLDIHJjACFxMAFQgNNBtLFWMCLBNEACwUCBEHFywOCAsMDCwIBx4IEDQJCyU8AhMqTIIBDwQXCqwBMgMdiAGPAZsCIw8FKAQcbZwCAxttgwM4CwEgHluPAagBDKMDGxwSew00AqwFW0xyAzf0ASu/AQubAq8B2wIU8wYEhAdRB4cCgAIOZ+gBAB6YAicweVRcFEqYARqUAtYBiANdZGv3AkuXAhuDAQA0b8MCwQLwAZQB2AGcAQQq9AMJmwPxATPXARRPhwN5kAQhlwaCBLQFvwQTMp8X1AoAAAAA9w2ZE8ABCxwSyBztCXMGOAk4CxATFzUsA0AHIAY0JkMUfAdoBpQCBTAKAwBIBD9hGx8cMSMBABmkAR5MPiN+Iw2EBZ8E6AQmwAEjMIQBoAFI2AElV1nvAm2LAgu3ARWnAR0DtAPQAxicA1/TCasBV8EBT1uUAWTYFhjbL5wiBwIEAYRR6ggEAAAA+17nE/8BB/AEL7MFEwQyHxLLASyMAhHHAhQ7AacBFbcDOkAhnAQ9vAIBmwIROwafAgkQFcQBFu8FL9AFR7QFowcEAAAAJxsIAQACZCAkBwcAFx0HAhsG7BlHFxzLGhJUJQcVhBzvB78Jvh0UFJ8DpQEAAQACpwFnAAAAAJcO1RJACxMJBydbKigbwBrDBxsHTAYnCBQqJAYQJIQBHDMoMCEQI28joAEmKARkHa8BRvBAxCSDTZcKAwAAAcRP/AgEAQMEw2DvEqMBANQDD5cFRQsGzwNWJA6sBdoBgwVw0wOnAdgF1ALfA4wBiAFgwwK5AYwK+w0vCgQAjwE5AAMIAhchEwYQBJxauQlAPyQwICtgFgA6ZBY4Gw8eHzwHISQwIxMDIigKEBhwADCYAVxZgANM2wHHAcgBNogBHtQBHDimAS821wFvOxJ4I2g6VApDOUcVLwQ/IicIUxA/FwABKykPEQAapwECbxs/Jzw7RC44MJwBBDsRUyEnLRQbLAFALDg6BF8/BQMbSAUPG2QUKzAMgAFISWQ5IzI8AEQhP09XARcdBASgAR4EHGQABxEgAUQSeBObAQt7CXsVgwErGxY/HR8zIxA3LQAVOzMAFEBCDCpMLCAJgwEwjAECRA+TAkBDEUsmGzU/MEAiWABDFk8RBxqQAQf/A88BDM0BE0QTGyQmQwcHLTgJNxuIAXwzA0AgLAtPDzcTDBhMBGQSHAQsGlACKx4cJjwhDB87G6cBE2AF4AEaTyVUD4QBLDMpBCcXLkBMkwEBWCBgPHMWX08/GgRURxzzSuAcCAMHBTs/jwEV4AMMxAEQZBRYBysILwJHATMAPAIAFpwBFSwEBAxwAj8iVB9XHWBZBGQMFEAlGGMnALwDAMcBA0sKL0hYAR8USwLAAVdgCXAQZ1JHAWQWQABEAEMUoAERhwESWAUHLCAfRBkbCVAICwI0ABARbBpDBwcAEARcDksDABzoAQh0EoQDAdsDiAEfCwsSHwMMGKclhwzTAwf8AQ+MY48S8AIRiwEJeAdgDAAaQAw/JwMZQDo8AgAqRBMPNS8jaAqAAR0vHDcqA0IANFQxE0FAMkQDOAZ/HmQbfBYbDEcR7AKgAVMsYBhMKQ8MNwg/FncpNAhfBlMSNydLRzseQyKAAVGnAU5PFD8YAC9ALTwISB14QzwoACJcPiMzBBUMPUcPoAEfGEpAGygbMEpbLkcBOFIYDTgnSAQ/NIgBJQRXDzU8CzcdPww/JyAfCwSDARwUGYABIXARByU4E1gVHwlILTApAA1QDhs8MxdTQkwTSBxICRAkQCM7GUQlQwh4GFQVfAKDARxjGjMgNAGAARpDDAcWPB5wFQA1ZzUgFYgBNKgBQMcCSksWNAkfOAgDTx4PDz8MM5oBI2EIKHMAGDMAK0MaBzQDMGsBADmMAgyjAYcB3wFMAzEcQRsNPwIrNk8aAyA7HwAfPzc/BjsLOx9AHQAeeAAEG0M3mwEZmwEUAzGoASt4FoQBC2gcDzg7PLQBHR8cYxozBgcmTA48CgctgAEpABpMJlQdHxY3JrQBLUgVMCBAEV9DRwLDARoDIz8AAB9AADgBNxtfDQdNbw9kESwhTAIEUDRMAB1EIwMiQAI/IAMsWA0kORAlNCIIIgccPBwAGxQjExs0BagCMJ8CSjsI5APfAaMBBUMKADkcI2iLAaMBUk8cLCIEIDsBGCQkJKsBCysbVwpHTFNViwFNlAEAUC6oAQB8HSsdJCEQHVw/ECFbJisgHzoTIAcpKBE7QXglPwg7H0gCDAbDAR40JT8AXypYJD8SPwUMLlMAL0tzEAcrRAA0ADcdVwFbBCM6pAE2Hx1cSBMFhAIKWCQsAzgaYz9THYABN9cPQzsYTCskDwckTA9QLSgYByRDIHsAFxQwFEg8EAEkAhslgAEgACCYAQIMH68BIU8dUwDIARFkJIwBChA6OBUIJRgCK0hAQwMeWy1ICWglHwpHIxsaSw8IMjwiaBhXJ0tDFwAkLSgJKBcvIiwCAB5LHxAqUyk8QHsjCB0UH2sEVCtrCIcBC2MCGEMvAAMyEHV8FhAh7AEXEBMABQMGkwEs1AEbDDRQOy8fCw+YAnlriAEUQl8IDJ0BTCVAGFscmwFQSxQzSBQTD0ZzOWc0dAUEMJwBJlAiLCs7B0dHBD9AJAQ5Pwc8FTgUAx2AAQtoOwg6dB0QNFADAx4gPRsbYx8/IQsbfBqMATAkFxcJZw6AARY/EmAoPwMwCFs0HAx0BTwLJAoPQTcrDCEIBS8QPwZABVQQEwY/EEQcSAEPH6ABKw8lvwEivAIh2wEiZxAwFqwCS3QgCyKYAVJXBE8DMByAARVQGhAXYxcTCyAcSyUARnsakAEFLwhkFBgxWAkTJuABFIABGRDGASgBCAUoNAcBvAEwtwEJLz8DeSspPykbICAuQwQbPkMdVy5QHqABAT8U6wEQyAEg1wEArAEwkwEcWA5kDG8SjwEEUBxbADsAAxsfAxwdKxsLEBwPcyVcAngCDzkcKQM/SxYXOgsYaDBHCgcdGFpPAgMiUFA0D2sKWyEQfHAHLyA7PFcYVAgTIE8OLBRDLng5jwFaiwEqdxIEBnMBLBNTAAAVOwwACgAORwsUIQcAVxJ/L2c9TB5YLlwSAxsgAwMlJAYAIDwiCyNACyMTDCdEDFAXKBITMhQPMBxHKjgHdwwAMa9l6AkAAAAAPxUUAxMEmCGJCZcBkwGkASgcbbQByAGgAQyjAj43ElQMeBOcAQEEHhgigwEanAEUGEK3ASUbFyMQECI7FQQWRCiYAQDcAQGbAg4nA1cGBwWwBCGYAQQHL0cDJyNMDAclnwEWQwETWoItiiljrgH8AR5ocmy3AoAC2QED0AGHAYYCU36QAU7nAW+DAlf3AX9jxQEjI8cB+gHwAqAB2AFE6wEDvwSJATyvA8gFLdMBTewCBKQDA7MFYvwBD4wCUZACAOQCPscBfLsBgAL0AYkC/AJ0zwK0AogCDVOIAccCJlN7bIABHFwHPyRQYB6EATkscihbyAELVGqDASAsAIACPoMDDKQCGKMBT6gCJKMBXjcWzAIq4AESDAmnATAPBfgBXtgFYuMBCuwBE6cCJgcOxAJAdxHAAQ8PD08LqAMhtwSlAagEKNMBFESBAacBMX8E5wQOiAIt+ANJ3AFiIA+sAl23AUefAUeIASR0XNcBUfcHMMQBY8AEH4gBEIwBY/8BTpwBVztZayS/AjuAAQJLcdsBTuwBAssDlgHsA0rfAySjA2SfAlc0PVwNjAS1AWsF4wFKvwEfkASZAViXAZsEXHRrsAUksAEKgwH6AbACIvsDzQJAFJ8DJ0gAf3nTAwRMTZQCTqcD1gG7AZwBX3zUAR2kAYcC9xRbACSUA8wBzANKvwMaqwOFAYMC1QGYA8UBUyHcA1egAQALAJcDMvwBMUsAxwFChwEPd37vASHEAWE/MIcDbEBhKz4HdluSAWcdACYAGQAyfKIBexsAVAA0ADEARABQADgAeAACAAAAUwA1AKIBAGiwAhdoX8MCjQGYAz6kAzA/M6cBEJADP98EJdACRewBB2go+AEbvwEF9wIx8AYh/AE6dB7LATWPAk0nDjuAAXsdP6UB9wG4AbgBbqcBIp8BMXc4cGh/NvABA8wBwwLXKrgHqjqRNx9LMAV3PUAdbCZIPBsSDwoUHiQgJCEcBAMgOz4AMkwLC0FYGiAdPx1IHVg0ACRDJAQk4AFbA0p4E3NbJz8XID8fEDWoAQc8JlQRcxVzO18PhAEzRBIPOQgHLyN3SFcQBBsAH0QDjAFbUx47EGgvpwFAQxFAMTsGYwEcHTcCWwAQIAw0cA0sPmMENwsLDBAwLwMPJj8EOBiUAQAMImQCHyKHAQcXQmgCUAM3IoABIwAkPAAAIEAeAB17gwEDPzsIRzFzEvcCnwFgODuzAR8ps1zgDgQBDwbsH6sBDFEgZbABGlNmB07oAZUBUzNXD4cBDewBDFwDKwtEDUgDGxMME1MSAxsoD0gLDxk8QRQsFFkjLzwZBE4nZEM+DA48AUw5IzJQI0AjDxFPC5wBCUcXF2uQAZgBCxJTGFgCRyo3KhchKwgMIiQaNxQrI/8F3wQDARMAOwMMAAcElx7QBxwDAAD2V4QmJ0fTAUFfQ7wBNjw07wNd/Tq/DgQFDxNYBTQmBwJMDCcZGxcLCR8VLxjgAThXFQAbPAYTFkAQBA8LEwATM0jMRP8koz34BRAvcA5HGhgPXAcwHRhFIz+LAVGwAibPAbQBPwO6Js4tkAGOAbsDpQIQrAE4LNMBgwEAXQDSAQDAAQCrAQBruT+9At8GtyEsBQAATxMcCQ8I4wEhJxw/B3g7+wE6ExWsAVGPAR+HAokDzCjjAzwMNyIoEjwKEB40GSwbKwEcGVMeHwFcN1gRBBYLMvo5oiigAiSTAwrEAQF7KyMqVDuzAyBziwGfAgD4AwCUAj7HByvQAhGDAQDrAiDbAS6LATQogQF0AKgFAK1a5Qg7ACsA/CWZIke6ASgQbBHyPqIxvwFohAMQI1CbASSjAlvZH78V5AMJACIAAMcKAoABANQCFvwFDYMGdBMj2wFHnwEbKxZUAiQF0wMGY1SkAxa4AVAoEKwBTNAGrQFHxAHDBJgBlAQJQzwngAH3AijoAiKfAhucAwKDAZ8B8wIRvwNygAIYJykngwFPdT8xICMUCQsGRxsYEdsDOqQCDTu0AfcC2gGnASnEAS74Ags3B2OhAcwDDdMEjwG8BCvoAiikAxajAbkBkwUDhwIBjAoCeAC/A7QB+wdL+ALaAcwHSq8MFKgNMgAnjw95rAOjARtJTE1nRjsIswNjrwINlAHEAZQFWzM7hwOMAUuUAdsBJ7ADVocDmwNbRKsCOTRjGAu4Ag+UAxy8AxPvBBH0BG+sBzjHAQG4BBNTJ5MFBZcCBCMtpAEQFABIBhNP2AIheHhYZdsETs8+nREIBQwEBx9HCEAHvCTJBiwREAojAvADVUcGrwEG1AELMwW0AQC4AZoCvAFiKDQ4J9sG5wLjCugbHAiwR50iA7EBRDNIBTgnQwUAGbQBOkgBQAQAICgIK0w8BXQzMy0EPwQvAxVACQMyBDpAFgNMVCcTWHQZEDMHMTwAOyFoGRRAAB47AAAwRzJICkMwQAADGt8BF2wqtAEaCCM8HR8jhAEBDC2zAQYMMagBE3MLBB0YISQiCA58AQBSOA9EAUQpA04kWysVBB87CgM0OwcAM38AWzFzIWcEN05DDj8rg1yuK8gDBYsDRLQCV+QELZ8DQEsizAQrpwEv8AJIUBcoO7cCFrwBQTsXkwIg0AJBBCBHKJQBKvsBK6gCKAAAUB1PHgMY7xfxGjcGDwCgZM0KaExcCYwBGmQLMCsHKgADGAAMHywFOyGXARYcVZQBCA9BwwEaE0AnOkMvBB4MHgCLATgpcw0QS2c8DDg4Jgw8hwHBAYACOzxYUGdPDTsAAB9fARwkc1NYKyMfAx9UIFwcJxtAHDg8BB9PE0c/Yy8/IWwDLDKgAQ8HKUMlUAQogAFgAGwXRAxTKiskbwsILEs4Qx87Dzww1AEWJEeAAQEfQowBDWwHA4ABkAE9HH44eTwbOwE/AD8fBB0sNQBIUAxYAEcxDytcADcjYyQ8JYQBAgMZWDQsKgAqQzQ7AkQdLDUzBEMBTDGvCuoB02T8CzgNIAaYZakN82aCIQ96O0UIpgFPHkyvApxp+SBAH0AAx0vMIDgUAAADALgqX4cO0AGECeUKhAUTABaPAVaDBgrEBRiDBw+QAxvwAw6PBBbQBVK7BwrQBwSbA6IBwwS0AeAHC7cE2AHYAQavAzL7ASizAi2LAecBVPUCnwMJnAID/AFL6wMnsAUFywYJ4AQXhAMz2AMXnwEz7AQTqw5c5wM61zYvBwADAOxXgQmMBG0bHrMHPfABOrQEG98GGeABUlAg3AY/3wkTywE5wAIRpAEqOLUC3AI1cNgC3wFO2AJUvwQbmwIHqwKJAReGAZQBK5wDGIwEDgjQAbsHHesDxQHzAyb4A50BiAIIKxhfCMQCygEMBFgHDASTAr8BYxF/GGsbOA6AAs4BOwWDAsMB2AK6AUgKwwQdmAgBfyKQAQD4AguwAaQB4AGNASsYrwQPkwElgAcDuwYO4AYpYxS/Ca0BOwv4AugB1wPpAYwCqgHbAZ0BGBEjBy8IfAmzAu0B2AGyAt8H5wSbAqYDowH9AaMDwAHAAaIC3AEXkAELbAxQAsMDhgEXGicjJFAbBBgm0AJmH6kBMAooFW8ebBGUAowBW4sB3AITuAOQAYsDN8QFMNsFiwEQBm8PgAEQAxsoIrsBFlMHmAKlAYMCtAHMAb4B0wRm/wGXAawDkwFnAWMSFAkgEEw3zAK5ATMAEwN3F5wCEhcB3wESjwTsAWQH/wFcJHOsAjuMAR2HASbbAymzBNwB9wHrAa8DjgIHvQLPAr4CT4IBbFQEeOsKLqQQd48DdZgCBVtNiAISswhhvAP9Ae8CICMaIxx/GhgXDxJXBhwcCzoXQSAZMB9oAhsVSAEXGRgGKAUXG6MBJNwBISMGJBkDFSwDVBGgAX+/AREzWCMaHCoIKQsvFysXIZQBNRNcADwLKCsICxEgOisBKwsMGAgAGCCQPZsBpAFaQAc7BeMCowFchAE8NuQBEtsBABAg7AFoiwJBEx4nIFMQgAQo4wMqkwE1lALUAXc68AP3AdMDIoQELQc3T0sEFZMN6w6PDawPgAI56wVG3AMh/wUZ2wGJBYcFjQHEAdcCzwcc5wKCAlyCAr8BpgGvAiiHA68B2wKMAbAIzgMnf/ACbG8JuAMdswMzwwFUgAEL3AJf8wN45ALAAdADmQKkAS9zUlQ3/wHGAcwC2wEwAZQBAuQB0AHQAQkEG4QD7gGjBtUBTB9Xb6QaxQpDEsABE0A/A05UM9gBE38qHE6HAQVsF5ABFhwkJD1DF0gHPAyIASIrUDNDNzgMOlgkEz47LT8EGBgsIEMgFA5TEjxBQxc0OCgdCx8DDQARJyEHBDcjDxJDByAZYyIwFSsIOyAHJQQXXAFvHQ8eFx0gJ1wVPxx8IGwkCBoYFQAlHyMkAWsZOxLEAS4nIjw8PwAAAL8DkwMoOCMChAFDGCIrAZQBMZsBCywXbwIbHFMAFB64Aj1oATsdqAEgLyxfIBQF5AFFx020IfwDFWgoxAFExyb/Aic8GBOrAgBUZZAC6RA0C2sG1B/QFExZ/EjtIhsBBATjPrAL7DHJBX8BzwQVixI6JAXfA9IBoAIZqAJSfyTjAS/cAS5waCeSASMXqwFIDxrbATcEEleDAQMQTIUBRwlb6AEM/QHEAilfpAHQATHAATjHAUJPP98Y7wSyRugzvAEW9yXjBysTHL4B6hGdIvcFHJgERZYIzia7AgHcAS/3ASe1QP8PEA8HFFwDOwQfFBQAEBUcBlwABwUXIRgMZwOAAS4cEQcUABsfCUcGCx1YAiMLOwIXCwsAcAAHAUMJeDSfARG0Cc8WNDJEGA89CwFABBAQWAQMAGMBMDBICzwvAwBTARsPTxUzCQMvMxM8HywcDxwMDCw1H1osDyBPFFA/HjMOBBAgHBQIL2UsFCcNVBIYVhQJRxc0CzwKBCkPGx9HKAtfBUcGDBuYAQBTE0MGhAEFXBwfECccHCgMIhQwAB0nQSAHNA0HKCgHDysLFGdBfGoLHgBCBzlLEhsbIwMoUDAjK0EDBCgQPALGPI4jGr8sJCEsEaABEuMBAJdpxQfrApwB7GygBqNKyBwgBD8kYAJLBHgLFAgHK08ROwUrGZRRhBT/AU7HAp0BwwGAAaAEFKgBNi8IxwRRqwV6P2HwAvcBwwOgAecBgAFgS5wBWcADiQGvAT2EAx3TA3+DBPIBE5sBrwGeARvWAdACa5cBvAHbATAbVzSPAusCjgFgfqMBkQKAAcIBqwITR/EBDNYBpwF1bEKPAmdUMq8ChQE4kgGXA5cBmAGgAbgCQI8FpQFgIqACNqcFqwGHAWfUAtEB6AKAAWhAxAJka7MBhAMsVJcB/wJPnANRlAOMAZMCjgGUAbICU40ChAMe/AI6XLkB1wRphAMFUzy8A7gBAw/EAwKIARiQAQPMAawCkwErqAEPnAJev17NBaxf4Aq8AUsYOL8BkwHXBEyEA7IBpAMUgwlr5wFXHDO4AS9cEYcBRssBOx80rAOPAYwEQA9b7AGMAThQsAFldKUB3wcrvwNQKEenAo4BYzKkAV2DAj8jHDgrREsMEVMFBACCA54CxRyTAQBkAGFwTLwCU6sDSwBdhAI8gwJDuAI80AIcmAEQcGjXASKAA48BnwEx2wKHAb8CLvsBBgBpACF8FcAFbrMFiQGcAgmsA2j8AkKjAp0BwwPLAb8COKMBC4gBsQEsFIgChwHwASIcngE7uQGYAWHABjEnggFTOOABa/wCO8EQogYAZp4i5y08GDsh50C1AsRD7DQQEM8BQ7sBJswBLocBTcMi1QUAjQKoCLoCuAIRxBfbNAMDAAa/P6gEiC//BvQS4AgEIjwggAENOC4wJywqHx5oAAgrDy17F1MPRwIDO0AP4AJ+HyIDLFMYfwljDTsBAx4/HAAbQDHbAdEDPMsEaBZjO2S6B4MBkwQQAhMAGPw1ZNc3BAAEALNamDvEAQFkKOQEFkSlA68D9QVkP7wEzARk+gE8STx+FHJHAk+UAa8CMoQBFWwSkAE6EwDvASNTCTOLA8MD1wGIAb0CswKSAS/hBbwCtgLoA9QCZ8ECR4kBlwHtAXOvAYsBPgtcEws/EDAROwALCNgZYgDAAoMCkQJ3/gLkASBrXvQCwQGQAuMBN48C0AFd3AKCAvQByQPUAegD0wFcrAEMxAJtrAFieNQBH1jkAnePAdwB8AIIkAMAxwE4yAIR9wFI6wGAArgCBrsDSrAEF4sCesQCQQCWAYMCRIQCBACqAbcBGsMCCzCmAdcCBZ8BuwH8AZUBmAFb7wNblAFmbzBztgFLwwFzOWSgATuEAUu/AXt/ByJ7FZQBngEs0gGLAbcBd4kBOIgBf4sBvwEdjAFHhwJAY7IBdFF0bkNudyE3IjiMAasBazhqjwEIH5cCc5ICDLUCtwHOAYMCcB+hAZcHEzO4AcMBnQHcA8MBoAct0wQ1pAaJAesGGq8CCY8BlgG4AYECvAU2sAI93wGBAt8HCfcBlgJ4MtAH9QLPBgnLASXYAbcBdKMDuAiOBbQB1QLEAegBfJIBZDETeRD5AfsBcZMCfIgEeYwDjgGzAegB3AEoJL8BvAE3nAE+TOoBuAE4SADwAQRTngKTAUr3AzvjAZkCsAFB4wTKAosCgQKoAeICpwGcAfwBIQMFb6YB2AK/AQgfEz+ABBiMBAK4LYEz5xmoCjMAMwOcG+EJm0zcHiQALADDEPwMiEHJIgsCAwGMHIsNRAI7HzxFA02oARE3Ggcwy0K0CGAQ/ED3A0wdEwAnHZgBAAcetx6yCj8FCAGvJNEJgASGAhMUSBg0BCMSUA8bFZABC0MsMCZHHCAyRC5bKGQSJBF0ATA6nAE8Q3wgThhIKzEfMxs5ACcjMyNJR4oBID5QchgyGCpDTR8zIyOTAWpHGQsd1AFLCBIrsAEMLweIAQgcMwkrYzCNAZMBaBRECPsBqAEBH1k4ICMRB0nzAQWIAkEAKgALHEE7E8g8rQNAQBhCmwH3A1cexAEfcD0bICwCJD9jAAshaAI4AEsfAx1YAQwgIAonKTsdTy1EH0DMASQEpAEoHzI/L4cBCyAjKyIkHlAchwEHhAIqMAajI8QLOAg/B9sSpBcDAAgBzxk7SAEkFssBZysVBBcsGBMXixHKDzQiE0nYPeskMAYAAOMe6CrjHssFAAMAAvQ8uyUPCBgC6yC/BkwBBCDMAQgvNagBCF9fbAgEQkgJHwYgFRwWKwYvGCABQxs7EYMCVDAc2AIliwJQHw8rIycJBBloABBQNAwjFhgACBoAFiwWeCY/SmhAXFUkbMcBRBczD0knGRwYHBpDoQEIF4ACMwwrPxMUBBsnIwBUFyMHHAaXBQN4ABAWKBIzEyMFLwfgAT1wBD8BJxxUFQ8tAyBMEzsDMydACCgJawKMARIsFCAJPCinAh8sEQMVTFhcMsQBwAEkIJg+hwVACgAbBAQ8EEMPNx4kHygBNB0ACDgLJxsbAUQbQwVEEUdceJUCryS6DAAAIATPK+AUIxOoK+0UDAgIAtsI+CX7DqMUmAMLhwIftwEbowEhwwEltwIS2ANm0wJMHHTPAQ/7Ag/AAQirAa0CUMEBiAIwrAE9wwQvOx5/nQHMBBTkAw23AQb4Ak6/AqABgARVkAFkNwjvA2CUBQtfTQQVhwZ0hwEH7x2sDlzDAvQC7gJIgAFAIzhiKGhLHmDoATyYASyCATyEAaQB0AHAARZkhAKDA/UHG4QDMGosfI8BzwIjdzNnK22vAYsDSOEBYJQBCBRU5gFMtAFMxAFs/AE4mAEkcDB0NIgBNHwgcljqAesBgQEDPswBSLsBVc8BFIcBCVTjAy+nATBrYIICD8YBVBIA3gGXASioAbMChwKTBU8IT+cCR58Be4sBF4sB7AGUAyDJAocBQ6g1ox4AABACowioIACkA3/hBP8BhQKvAwTTG8sGgCq1FhMABAEbHAwCAABjAQcADAHXG+YVtwWxAxR+kAFvpCudCcsBNDNHlAFJA02PAgy8AgzEAQ2vAQsAAQMd1wEpECBDW/QCKLACGIwClgHXAmLcAgSkBJEB5wd1iAE3nwUEywQHmwEMUA6fATCsASS/ASirAhjAAWULG8MDVssBOfQFNTPgATtOmwIF1AFSuwIHsAKmAecCBtgDEGcI+AE6vwIAYyTAAyDMBBKzAxLPASzECAdAPdgBH9cBOagGRe8FPLcEOMgCS+sDLngY6wNjlAMIpAYLkwIFpAIBY60B+wEW+AEdoAIEgAGYAfwEDZgEwQHYCQOwAoMBkAJzzAE69wG6AccCggHbCB6gBhCDBB7MAQLDB2jYBynsBAXLA6YB9AIwsAJ/JGMzSaADZwRJAIsBO4IDPHYXJhg6xwM+N15gEqADgwFXTlhqiwFq6wUAjAE/nwI44wEAtwEEMzHYA2XcAW+DBDLjAk5ojwH4AVW7AyBUBT9cOzCTASJYLCueAb8DX/cBeNcBTzSIAYADEPQENPwEb+gISAAepxQU6wgYxwcr9AMd4wNF2AJ1rwM+uwN++ATVAawEV68IOMsDapQKqQHfCSmIECyQBQbPATS/AgmjBAOYAWTQARiUBAHzAYABlwFo3wIq6wIr+AMMiAERSzIULSB5VzILcYABAXMlLyWDARh/RBQEcB2HAyzsBBvUAU7TRtAKvwEM0AJacGQIZoABUCtfA21LRx9VjwEn2BvjGrgbIw8CAAPLBr4tuAafLQMABAKrIfALhCGLDAQAAAC3AS4AEwAQqxfJBgsLCASPAjP8GfQGAAMAAn8YABEADigZFwIEG48P2iOLEcMTBAAAAMAg8w8AAQgChwEWABEEDpwBKwADAAJrFhMBFBsQGwAWABMUFzgeJykjZAMBDAAUGQQFBAYzPTskLC0kDQsPDA+YDbYSCBw0By8BaEHLDvUQBwAIABgZBAMEBIgOjAjnDvEHAAEAAiAbAAAAAJgBNwMBAAAbawAAAACPF4sGKEOMFK4IAwIMBBgdAAEEAvcTzwgECgcLuBPOCAQAAABgFQQAAwDjE60IAAkQBPQCkjVIeQPEAcwBfSRGO1zvCYEZswEwK1HQGPcTAwIAAigZAAEAAogBHQgCEwXnEPMJAAAHArgdyBrPDpsQBAIHAWMCAAMIAs8ZxBUEAAMA5BenFQQACwArGwcCBwDsARsAAgQAixXGFqwR5R/MD7IWmA1LtASbAcgBALQCRgviAUQ7PCbUDk4AwwHDKhc4OowqyQWrVtIk'}
//@@ fontaine.js
'use strict'
const puits={x:square.x,z:square.z,eau:.47,socle:1.3,taille:1.14,bord:2.36,pied:.6,jet:null}
function taille(){
 const {sommets:n,triangles:m,unite:u,donnees}=marbre,B=typeof atob==='function'?Uint8Array.from(atob(donnees),c=>c.charCodeAt(0)):new Uint8Array(require('buffer').Buffer.from(donnees,'base64'));let i=0
 const lis=()=>{let v=0,s=0,b;do{b=B[i++];v+=(b&127)*2**s;s+=7}while(b>127);return v},I=new Array(m*3),P=new Float32Array(n*3),N=new Float32Array(n*3),A=new Float32Array(n);let haut=0
 for(let k=0;k<m*3;k++){const c=lis();I[k]=c?haut-c:haut++}
 const q=[0,0,0];for(let k=0;k<n;k++)for(let c=0;c<3;c++){const z=lis();q[c]+=z&1?-(z+1)/2:z/2;P[k*3+c]=q[c]*u}for(let k=0;k<n;k++)A[k]=B[i++]/255
 if(marbre.normales){for(let k=0;k<n;k++){let x=(B[i++]-127)/127,y=(B[i++]-127)/127;const z=1-abs(x)-abs(y);if(z<0){const u=x;x=(1-abs(y))*(x<0?-1:1);y=(1-abs(u))*(y<0?-1:1)}const L=hypot(x,y,z)||1;N.set([x/L,y/L,z/L],k*3)}const W=new Float32Array(n*2),w=[0,0];if(marbre.image)for(let k=0;k<n;k++)for(let c=0;c<2;c++){const z=lis();w[c]+=z&1?-(z+1)/2:z/2;W[k*2+c]=c?w[c]/4095:w[c]}return {n,I,P,N,A,W}}
 for(let k=0;k<m*3;k+=3){const [a1,b1,c1]=[I[k]*3,I[k+1]*3,I[k+2]*3],ux=P[b1]-P[a1],uy=P[b1+1]-P[a1+1],uz=P[b1+2]-P[a1+2],vx=P[c1]-P[a1],vy=P[c1+1]-P[a1+1],vz=P[c1+2]-P[a1+2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;for(const j of [a1,b1,c1]){N[j]+=nx;N[j+1]+=ny;N[j+2]+=nz}}
 for(let k=0;k<n;k++){const j=k*3,L=hypot(N[j],N[j+1],N[j+2])||1;for(let c=0;c<3;c++)N[j+c]/=L}
 return {n,I,P,N,A}
}
function sculpte(M,x,y,z,s,turn,c=0xe2cda9){
 const {n,I,P,N,A,W}=taille(),creux=mixColor(c,0x4d4636,.72),mousse=mixColor(c,0x6f7d4c,.5)
 M.at(x,y,z,turn,()=>{const first=M.n;for(let k=0;k<n;k++){const j=k*3,[X,Y,Z]=[P[j],P[j+1],P[j+2]],o=ease(clamp(A[k]*1.9-.2)),bas=clamp(1-Y/.3)*.5*clamp(.6+N[j+1]);M.color(mixColor(mixColor(creux,c,o),mousse,bas*(.4+.6*abs(sin(X*31+Z*23)))))
   const ax=abs(N[j]),ay=abs(N[j+1]),az=abs(N[j+2]);M.moule=marbre.image?1+W[k*2]%2:0;M.vert(X,Y,Z,N[j],N[j+1],N[j+2],marbre.image?floor(W[k*2]/2)/4095/M.s:ax>az&&ax>ay?Z:X,marbre.image?W[k*2+1]/M.s:ay>ax&&ay>az?Z:Y,layered?grain.statue:1,0,0,.9+.2*o)}M.moule=0;for(const i of I)M.idx.push(first+i)
  for(const [X,Y] of [[-.0751,1.1442],[.1045,1.1567]])M.ball(X,Y,-.2135,.0185,.022,.0125,0x54473a,0,9)},{s})
}
quarter='coeur'
chantier(M=>{
 const pale=0xf3e2c2,sable=0xe2c9a0,brun=0xc3a67e,r=dice(19)
 M.at(puits.x,0,puits.z,0,()=>{
  floorPatch(M,(u,v)=>{const a=tau*u,q=mix(2.5,3.82,v);return [q*sin(a),q*cos(a)]},64,4,0x86ab4a,8,(u,v)=>mix(.66,1,ease(v/.3))*mix(1,.8,ease((v-.86)/.14)),-.03)
  M.lathe(0,0,0,[[4.0,-.03],[3.985,.018],[3.82,.018],[3.8,-.03]],pale,10,64)
  for(let i=0;i<72;i++){const a=i*tau/72+.02,q=i%3===1?3.62:2.93+(i%3)*.17,X=q*sin(a),Z=q*cos(a);for(let k=0;k<4;k++){const b=k*1.57+i,h=.075+r(.05),w=.013;M.sheet([[X+w*cos(b),-.006,Z+w*sin(b),0,.7],[X-w*cos(b),-.006,Z-w*sin(b),0,.7],[X+.045*sin(b),h-.006,Z+.045*cos(b),.012,1.15]],i%2?0x7dab49:0x98bd58,0)}if(i%4===0)for(let k=0;k<3;k++){const x=X+.06*sin(k*2.1+i),z=Z+.06*cos(k*2.1+i),h=.115+.02*k;M.sheet([[x+.006,-.006,z,0],[x-.006,-.006,z,0],[x-.004,h,z,.008],[x+.004,h,z,.008]],0x7dab49,0);M.ball(x,h,z,.026,.02,.026,(i/4)%3?0xffffff:0xf6d04a,0,5,{sway:.008})}}
  M.lathe(0,0,0,[[2.8,0],[2.8,.085],[2.74,.12],[2.66,.135]],brun,2,60,{fade:.7});M.lathe(0,0,0,[[2.62,.12],[2.62,.42]],sable,2,60,{fade:.8})
  M.lathe(0,0,0,[[2.62,.40],[2.68,.425],[2.74,.45]],pale,10,60);M.lathe(0,0,0,[[2.74,.445],[2.82,.462],[2.845,.505],[2.835,.55],[2.79,.578],[2.72,.588],[2.44,.588],[2.385,.572],[2.36,.535],[2.36,.2]],pale,10,60)
  M.lathe(0,0,0,[[2.365,.21],[.4,.2]].reverse(),0x4f8f98,2,40)
  for(let i=0;i<16;i++){const a=i*PI/8+PI/16,R=2.62;M.at(R*sin(a),0,R*cos(a),a+PI,()=>{M.box(0,.265,-.035,.17,.29,.1,pale,10,{skip:'b',fade:.85});M.box(0,.415,-.05,.21,.05,.14,pale,10,{skip:'b'});M.box(0,.145,-.05,.21,.05,.14,pale,10,{skip:'b'})})
   const b=i*PI/8;M.at((R-.006)*sin(b),.268,(R-.006)*cos(b),b+PI,()=>{if(i%2){M.lathe(0,0,0,[[.088,-.02],[.1,.0],[.088,.024]],pale,0,14,{rx:PI/2});craft.sun(M,.26,brun)}else{const q=s=>[[-.085*s,.085*s],[.085*s,.085*s],[.085*s,-.02*s],[.05*s,-.075*s],[0,-.11*s],[-.05*s,-.075*s],[-.085*s,-.02*s]];M.sheet(q(1.18).map(p=>[...p,-.012]).reverse(),pale,0);M.sheet(q(1).map(p=>[...p,-.02]).reverse(),brun,0);M.box(0,-.005,-.026,.026,.17,.012,pale);M.box(0,.02,-.026,.15,.026,.012,pale)}})}
 })
})
solids.push({x:puits.x,z:puits.z,r:2.9,view:.62,tall:true})
function allege(g,pas){
 const P=g.attributes.position.array,K=g.attributes.color.array,I=g.index.array,cases=new Map(),S=[],id=new Uint32Array(P.length/3),J=[],vus=new Set()
 for(let i=0;i<id.length;i++){const k=[0,1,2].map(c=>Math.round(P[i*3+c]/pas)).join();let j=cases.get(k);if(j===undefined){cases.set(k,j=S.length);S.push([0,0,0,0,0,0,0])}const s=S[j];for(let c=0;c<3;c++){s[c]+=P[i*3+c];s[3+c]+=K[i*3+c]}s[6]++;id[i]=j}
 for(let i=0;i<I.length;i+=3){const f=[id[I[i]],id[I[i+1]],id[I[i+2]]],k=[...f].sort((x,y)=>x-y).join();if(f[0]===f[1]||f[1]===f[2]||f[0]===f[2]||vus.has(k))continue;vus.add(k);J.push(...f)}
 const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(S.flatMap(s=>s.slice(0,3).map(v=>v/s[6])),3));o.setAttribute('color',new T.Float32BufferAttribute(S.flatMap(s=>s.slice(3,6).map(v=>v/s[6])),3));o.setIndex(J);o.computeVertexNormals();return o
}
let marbreVu=null,mirage=null,jetVu=null,perles=null
works.push(()=>{
 const M=new Mason(),pale=0xf0dfbf,sable=0xdcc49c;const {socle:H,taille:s,eau:e}=puits
 M.lathe(0,0,0,[[.66,.15],[.66,e+.05],[.63,e+.09],[.56,e+.11],[.5,e+.16],[.43,e+.24],[.405,e+.34],[.42,H-.36],[.47,H-.28],[.53,H-.23],[.53,H-.2]],sable,10,24,{fade:.72});M.lathe(0,0,0,[[.53,H-.21],[.6,H-.17],[.625,H-.11],[.6,H-.055],[.53,H-.03],[.3,H-.02]],pale,10,24)
 for(let i=0;i<14;i++){const a=i*tau/14;M.ball(.575*sin(a),H-.115,.575*cos(a),.052,.052,.04,pale,10,7,{ry:a})}
 for(let i=0;i<4;i++){const a=i*PI/2+PI/4;M.at(.41*sin(a),e+.42,.41*cos(a),a+PI,()=>{const q=k=>[[-.1*k,.12*k],[.1*k,.12*k],[.1*k,-.03*k],[.06*k,-.1*k],[0,-.15*k],[-.06*k,-.1*k],[-.1*k,-.03*k]];M.sheet(q(1.16).map(p=>[...p,-.012]).reverse(),pale,0);M.sheet(q(1).map(p=>[...p,-.026]).reverse(),sable,0);for(const f of [-1,1])M.box(0,-.005,-.036,.022,.2,.014,pale,0,{rz:f*.7})})}
 M.at(0,e+.42,-.415,0,()=>{M.cyl(0,0,-.012,.115,.115,.03,brass,0,20,{rx:PI/2});M.at(0,.016,-.022,0,()=>craft.sun(M,.2,0xfff0c0))})
 sculpte(M,0,H,0,s,0)
 const g=group(town,puits.x,0,puits.z);g.userData.q='coeur';marbreVu=M.build(g,{receive:false})
 for(const o of basins.splice(0))o.removeFromParent()
 if(R.software){eauVue(g);return}
 eauVue(g)
 mirage=new T.Mesh(allege(marbreVu.geometry,.08),new T.ShaderMaterial({transparent:true,side:T.BackSide,uniforms:{...ondes,uNight:airs.uNight,uDusk:airs.uDusk},vertexShader:rides+`
  attribute vec3 color;varying vec3 c;varying vec2 q;varying float k;uniform float uNight,uDusk;
  void main(){vec4 p=modelMatrix*vec4(position,1.);vec4 o=modelMatrix*vec4(0.,0.,0.,1.);float Y=uEau,h=p.y-Y;vec3 m=vec3(p.x,Y-h,p.z),e=cameraPosition;float u=(e.y-Y)/max(.01,e.y-m.y);vec3 P=mix(e,m,u);
   mat3 R=mat3(modelMatrix);vec2 l=(P-o.xyz).xz*mat2(R[0].x,R[0].z,R[2].x,R[2].z);vec2 n=pente(l);P.xz+=n*(.05+.10*clamp(h,0.,2.));q=l;
   P.y=Y+.004+.012*clamp(1.-length(m-e)/30.,0.,1.);vec3 N=normalize(R*normal);vec3 v=normalize(e-P);k=(.2+.62*pow(1.-clamp(v.y,0.,1.),2.))*step(0.,h)*smoothstep(15.,11.,length(e-o.xyz));
   float jour=clamp(dot(N,normalize(vec3(.35,.55,-.75))),0.,1.);c=color*mix(mix(vec3(.55,.6,.66),vec3(.62,.5,.5),uDusk),vec3(.10,.13,.24),uNight)*(1.+1.0*jour);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
  fragmentShader:'varying vec3 c;varying vec2 q;varying float k;void main(){float r=length(q);if(r>2.35||r<.655||k<.01)discard;gl_FragColor=vec4(c,k);\n#include <colorspace_fragment>\n}'}));mirage.renderOrder=2;mirage.frustumCulled=false;g.add(mirage)
 gerbeEau(g)
})
{const g=9.2,s=puits.taille,y0=puits.socle+.392*s,z0=-.375*s,vy=1.55,vh=1.02,h=y0-puits.eau,T1=(vy+sqrt(vy*vy+2*g*h))/g;puits.jet={g,y0,z0,vy,vh,T1,z1:z0-vh*T1}}
const ondes={uTime:airs.uTime,uEau:{value:puits.eau},uChute:{value:new T.Vector2(0,puits.jet.z1)}}
const rides=`uniform float uTime,uEau;uniform vec2 uChute;
 vec2 rond(vec2 p,vec2 c,float f,float w,float a){vec2 d=p-c;float r=length(d)+.001;return d/r*cos(r*f-uTime*w)*a*exp(-r*1.15)*smoothstep(.0,.22,r);}
 vec2 pente(vec2 p){vec2 e=uChute*(2.36*2.36/dot(uChute,uChute))*1.02;return rond(p,uChute,27.,10.5,.42)+rond(p,uChute+vec2(.05,.03),15.,7.,.26)+rond(p,e,19.,8.,.16)+vec2(sin(p.x*7.+p.y*3.+uTime*1.3)+.6*sin(p.y*13.-uTime*1.9),cos(p.y*8.-p.x*4.+uTime*1.1)+.6*cos(p.x*12.+uTime*1.7))*.028;}`
function eauVue(g){
 const m=new T.Mesh(new T.RingGeometry(.64,2.375,56,1).rotateX(-PI/2),R.software?new T.MeshBasicMaterial({color:0x4fa9c0}):new T.ShaderMaterial({uniforms:{...T.UniformsUtils.clone(T.UniformsLib.fog),...ondes,uNight:airs.uNight,uDusk:airs.uDusk},fog:true,
  vertexShader:`varying vec3 w;varying vec2 q;varying mat3 R;
   #include <fog_pars_vertex>
   void main(){q=position.xz;R=mat3(modelMatrix);vec4 mvPosition=modelViewMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*mvPosition;
   #include <fog_vertex>
   }`,
  fragmentShader:`varying vec3 w;varying vec2 q;varying mat3 R;uniform float uNight,uDusk;
   #include <fog_pars_fragment>
   ${rides}
   float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float bruit(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
   // Le fond : une rose de pierres claires et d'émail bleu.
   vec3 fond(vec2 p){float r=length(p),a=atan(p.x,p.y)/6.28318+.5,rang=floor((r-.6)/.29),n=floor(mix(18.,46.,clamp((r-.6)/1.8,0.,1.))/2.)*2.;float u=fract(a*n+mod(rang,2.)*.5),v=fract((r-.6)/.29),j=smoothstep(.0,.07,min(u,1.-u)*6.28*r/n*3.4)*smoothstep(0.,.07,min(v,1.-v));float t=hash(vec2(floor(a*n+mod(rang,2.)*.5),rang));
    vec3 c=mix(vec3(.60,.78,.74),vec3(.82,.90,.80),t);c=mix(c,vec3(.16,.42,.62),step(.5,mod(rang,3.)*.5)*step(.35,t));return c*mix(.55,1.,j);}
   float filet(vec2 p){float a=0.;for(int i=0;i<2;i++){float k=float(i);vec2 o=p*(2.6+k*1.3)+vec2(uTime*.22,-uTime*.17)*(1.+k)+vec2(bruit(p*2.+uTime*.3),bruit(p*2.3-uTime*.27))*1.5;float n=abs(bruit(o)-.5);a+=smoothstep(.09,.0,n)*(.65-.2*k);}return a;}
   void main(){
    vec2 s=pente(q);vec3 n=normalize(R*vec3(-s.x,1.6,-s.y)),v=normalize(cameraPosition-w);float r=length(q),d=length(q-uChute),loin=length(cameraPosition-w);
    vec2 e=(transpose(R)*vec3(v.x,0.,v.z)).xz/max(.3,v.y)*.24;vec2 b=q-e+s*.16;
    vec3 f=fond(b);float c=filet(b*1.1)*(1.-smoothstep(9.,20.,loin));vec3 eau=mix(vec3(.13,.50,.60),vec3(.20,.34,.48),uDusk*.7);
    float creux=smoothstep(.62,1.0,r)*smoothstep(2.37,2.05,r);vec3 col=mix(f*vec3(.72,.92,.94),f*eau*1.35+eau*.22,.45+.35*creux);col+=vec3(.75,.95,.85)*c*.34*(1.-uDusk*.4);
    // Ciel et façades renversés, éclat du soleil.
    float fr=.05+.78*pow(1.-clamp(dot(n,v),0.,1.),3.2);vec3 z=reflect(-v,n);vec3 ciel=mix(vec3(.80,.92,.99),vec3(.36,.66,.94),clamp(z.y*1.3,0.,1.));ciel=mix(ciel,mix(vec3(1.,.72,.48),vec3(.55,.55,.74),clamp(z.y*1.3,0.,1.)),uDusk);vec3 mur=mix(vec3(.80,.66,.48),vec3(.86,.55,.38),uDusk);ciel=mix(mur,ciel,smoothstep(.12,.36,z.y+.1*sin(atan(z.x,z.z)*9.)));
    col=mix(col,ciel,clamp(fr+.10*(s.x+s.y),0.,.9));vec3 L=normalize(vec3(-.45,.62,-.55));float g=pow(max(0.,dot(z,L)),90.)+.35*pow(max(0.,dot(z,L)),16.);col+=mix(vec3(1.,.96,.84),vec3(1.,.72,.42),uDusk)*g*.8;
    // Écume à la chute, puis des copeaux qui s'éloignent.
    float o=bruit(q*13.+vec2(0.,uTime*2.6))*.6+bruit(q*27.-uTime*3.1)*.4,m=smoothstep(.30,.02,d+(.5-o)*.34),anneau=smoothstep(.05,.0,abs(fract(d*2.1-uTime*.62)-.5)*.32)*exp(-d*2.4)*smoothstep(.42,.62,o)*.9;
    col=mix(col,vec3(.97,1.,1.),clamp(m*.95+anneau,0.,.96));
    col*=mix(1.,.62,smoothstep(2.24,2.37,r)*.6);col=mix(col,vec3(.93,.98,1.),smoothstep(.70,.655,r+.02*sin(atan(q.x,q.y)*7.+uTime*2.))*.55);
    col=mix(col,col*vec3(.20,.27,.46)+vec3(.0,.012,.03),uNight);gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
    #include <fog_fragment>
   }`}))
 m.position.y=puits.eau;m.renderOrder=1;g.add(m);basins.push(m)
}
function gerbeEau(g){
 const {y0,z0,vy,vh,T1,z1,g:G}=puits.jet,nu=34,nv=7,P=[],I=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){P.push(i/nu,j/nv,0);if(i<nu&&j<nv){const k=i*(nv+1)+j;I.push(k,k+1,k+nv+1,k+1,k+nv+2,k+nv+1)}}
 const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(P,3));b.setIndex(I);const lois={uTime:airs.uTime,uNight:airs.uNight,uDusk:airs.uDusk}
 const vol=`vec3 vole(float t){return vec3(0.,${y0.toFixed(4)}+${vy.toFixed(3)}*t-${(G/2).toFixed(3)}*t*t,${z0.toFixed(4)}-${vh.toFixed(3)}*t);}`
 jetVu=new T.Mesh(b,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:lois,vertexShader:`uniform float uTime;varying float u,f;varying vec3 n;${vol}
  void main(){u=position.x;float t=u*${T1.toFixed(4)},a=position.y*6.28318;vec3 c=vole(t),d=normalize(vole(t+.01)-vole(t-.01)),x=vec3(1.,0.,0.),y=cross(d,x);
   float r=mix(.019,.030,smoothstep(.0,.35,u))*(1.-.18*u)+.0065*u*sin(u*30.-uTime*25.)+.0045*sin(u*63.-uTime*43.+a*2.);c.x+=.012*u*sin(u*11.-uTime*9.);n=normalize(normalMatrix*(x*cos(a)+y*sin(a)));vec4 mv=modelViewMatrix*vec4(c+(x*cos(a)+y*sin(a))*r,1.);f=1.-abs(dot(n,normalize(-mv.xyz)));gl_Position=projectionMatrix*mv;}`,
  fragmentShader:`uniform float uTime,uNight,uDusk;varying float u,f;varying vec3 n;void main(){float s=.5+.5*sin(u*52.-uTime*31.+n.x*5.),h=smoothstep(.25,.95,n.y*.5+n.x*.35+.45);vec3 c=mix(mix(vec3(.62,.85,.94),vec3(.92,.76,.66),uDusk*.6),vec3(1.),clamp(f*.55+h*.55+s*.18,0.,1.));c=mix(c,c*vec3(.34,.42,.66),uNight);gl_FragColor=vec4(c,(.52+.36*f+.16*s)*smoothstep(1.,.93,u));
   #include <colorspace_fragment>
  }`}));jetVu.renderOrder=4;jetVu.frustumCulled=false;g.add(jetVu)
 const n=64,S=new Float32Array(n*3),r=dice(7);for(let i=0;i<n;i++)S.set([r(),r(),i<46?0:1],i*3);const q=new T.BufferGeometry();q.setAttribute('position',new T.BufferAttribute(S,3))
 perles=new T.Points(q,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{...lois,taille:{value:400}},vertexShader:`uniform float uTime,taille;varying float k;${vol}
  void main(){float s=position.x,a=position.y*6.28318+s*17.;vec3 p;float g;if(position.z<.5){float d=.34+.34*fract(s*7.3),c=floor(uTime/d+s*9.),u=fract(uTime/d+s*9.);a+=c*2.4;float v=.25+.75*fract(s*13.7+c*.37),h=1.0+1.15*fract(s*5.1+c*.61),t=u*d;p=vec3(sin(a)*v*t,${puits.eau.toFixed(3)}+h*t-4.6*t*t,${z1.toFixed(4)}+cos(a)*v*t);k=step(${puits.eau.toFixed(3)},p.y)*(1.-u*.6);g=.020+.022*fract(s*3.3);}
   else{float d=${(T1*1.05).toFixed(4)},u=fract(uTime/d+s),t=u*d;p=vole(t)+vec3(cos(a),sin(a*1.7)*.6,sin(a))*(.02+.075*u*u);k=.75*step(${puits.eau.toFixed(3)},p.y);g=.017+.012*fract(s*9.1);}
   vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=min(26.,g*taille/max(.1,-mv.z));}`,
  fragmentShader:`uniform float uNight,uDusk;varying float k;void main(){vec2 q=gl_PointCoord-.5;float d=length(q);if(k<.02||d>.5)discard;float e=smoothstep(.22,.0,length(q+vec2(.12,.14)));vec3 c=mix(mix(vec3(.70,.89,.96),vec3(.95,.80,.70),uDusk*.6),vec3(1.),e+smoothstep(.3,.5,d)*.5);gl_FragColor=vec4(mix(c,c*vec3(.34,.42,.66),uNight),k*smoothstep(.5,.4,d)*.9);
   #include <colorspace_fragment>
  }`}));perles.renderOrder=5;perles.frustumCulled=false;g.add(perles)
}
let clapot=0
listeners.push(name=>{
 if(name!=='draw'||!roam.active||!marbreVu)return
 const L=hypot(here.x-puits.x,here.z-puits.z),k=R.domElement?.height*.5/Math.tan(camera.fov*PI/360)
 if(perles){perles.material.uniforms.taille.value=k;perles.visible=L<30;mirage.visible=hypot(camera.position.x-toWorld(puits.x,puits.z).x,camera.position.z-toWorld(puits.x,puits.z).z)<15;jetVu.visible=L<44}
 if(L<9&&!roomNow&&t>clapot){clapot=t+.42+.2*rand();foley(1500+500*rand(),700,.4,.016*(1.1-L/9))}else if(clapot>t+2)clapot=0
})
//@@ pigeons.js
'use strict'
const voliere=[],perchoirs=[];let nuee=null,volA=null
function plumage(){
 const P=[],N=[],L=[],R=[],A=[],I=[],lis=(a,b,x)=>ease(clamp((x-a)/(b-a))),n=()=>P.length/3,pt=(p,l,r,a=0)=>{P.push(...p);L.push(...l);R.push(...(r||p));A.push(a)}
 const nappe=(nu,nv,f,{tour=false,envers=false}={})=>{const o=n();for(let i=0;i<nu;i++)for(let j=0;j<nv;j++)pt(...f(i/(nu-1),j/(tour?nv:nv-1)));const q=(i,j)=>o+max(0,min(nu-1,i))*nv+(tour?(j+nv)%nv:max(0,min(nv-1,j)))
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const e=(a,b)=>[0,1,2].map(c=>P[a*3+c]-P[b*3+c]),u=e(q(i+1,j),q(i-1,j)),v=e(q(i,j+1),q(i,j-1)),k=envers?-1:1;let x=(u[1]*v[2]-u[2]*v[1])*k,y=(u[2]*v[0]-u[0]*v[2])*k,z=(u[0]*v[1]-u[1]*v[0])*k;const l=hypot(x,y,z);if(l<1e-12){const w=e(q(i,j),q(i?i-1:i+1,j)),m=hypot(...w)||1;[x,y,z]=w.map(c=>c/m)}else{x/=l;y/=l;z/=l}N.push(x,y,z)
   if(i<nu-1&&(tour||j<nv-1)){const a=q(i,j),b=q(i,j+1),c=q(i+1,j+1),d=q(i+1,j);envers?I.push(a,c,d,a,b,c):I.push(a,d,c,a,c,b)}}return o}
 const S=[[.158,.106,.012,.007],[.128,.106,.032,.020],[.088,.106,.050,.039],[.044,.105,.063,.054],[-.004,.106,.0685,.0625],[-.046,.113,.0650,.0640],[-.080,.128,.0545,.0580],[-.102,.151,.0425,.0475],[-.113,.177,.0335,.0375],[-.120,.201,.0300,.0325],[-.131,.220,.0320,.0330],[-.147,.2315,.0310,.0300],[-.162,.2325,.0240,.0225],[-.174,.2285,.0120,.0120]],K=S.length-1
 const fil=u=>{const x=u*K,i=min(K-1,floor(x)),f=x-i,q=k=>S[max(0,min(K,k))];return S[0].map((_,c)=>{const [a,b,d,e]=[q(i-1)[c],q(i)[c],q(i+1)[c],q(i+2)[c]];return b+.5*f*(d-a+f*(2*a-5*b+4*d-e+f*(3*(b-d)+e-a)))})},cou=u=>lis(.50,.74,u)
 plumage.fil=fil;plumage.peau=(u,a)=>{const [z,y,w,h]=fil(u),[z1,y1]=fil(min(1,u+.02)),[z0,y0]=fil(max(0,u-.02)),l=hypot(z1-z0,y1-y0)||1,k=1+.10*max(0,-cos(a))*lis(.62,.40,u);return [w*sin(a),y-(z1-z0)/l*h*cos(a)*k,z+(y1-y0)/l*h*cos(a)*k]}
 nappe(20,12,(u,v)=>{const [z,y,w,h]=fil(u),[z1,y1]=fil(min(1,u+.02)),[z0,y0]=fil(max(0,u-.02)),l=hypot(z1-z0,y1-y0)||1,tz=(z1-z0)/l,ty=(y1-y0)/l,a=v*tau,k=1+.10*max(0,-cos(a))*lis(.62,.40,u);return [[w*sin(a),y-tz*h*cos(a)*k,z+ty*h*cos(a)*k],[u,abs(((v+.5)%1)-.5)*2,0,cou(u)]]},{tour:true})
 for(const s of [-1,1]){
  const d=[s*.94,.20,-.28],l=hypot(...d),D=d.map(c=>c/l),X=[D[2],0,-D[0]],m=hypot(...X),U=X.map(c=>c/m),W=[D[1]*U[2]-D[2]*U[1],D[2]*U[0]-D[0]*U[2],D[0]*U[1]-D[1]*U[0]],C=[s*.0262,.2345,-.1490];nappe(4,10,(u,v)=>{const a=v*tau,r=.0092*sin(u*1.5),h=.0046*cos(u*1.5);return [C.map((c,k)=>c+D[k]*h+(U[k]*cos(a)+W[k]*sin(a))*r),[u,v,3,1]]},{tour:true})
  const tube=(L,r,v0)=>nappe(L.length,6,(u,v)=>{const i=Math.round(u*(L.length-1)),a=v*tau,p=L[i],q=L[min(L.length-1,i+1)],o=L[max(0,i-1)],t=q.map((c,k)=>c-o[k]),m=hypot(...t),T9=t.map(c=>c/m),B=[1,0,0],k=T9[0],e=B.map((c,j)=>c-T9[j]*k),h=hypot(...e),E=e.map(c=>c/h),F=[T9[1]*E[2]-T9[2]*E[1],T9[2]*E[0]-T9[0]*E[2],T9[0]*E[1]-T9[1]*E[0]];return [p.map((c,j)=>c+(E[j]*cos(a)+F[j]*sin(a))*r[i]),[v0+u,v,5,s]]},{tour:true})
  tube([[s*.025,.074,-.004],[s*.027,.046,.006],[s*.028,.026,.004],[s*.028,.010,-.003]],[.0150,.0066,.0046,.0050],0);for(const [a,q] of [[-.55,.034],[0,.040],[.55,.034],[PI,.022]]){const x=s*.028+q*sin(a)*.5,z=-.003-q*cos(a)*.5;tube([[s*.028,.0085,-.003],[x,.0095,z],[s*.028+q*sin(a),.0045,-.003-q*cos(a)],[s*.028+(q+.008)*sin(a)+1e-4,.0005,-.003-(q+.008)*cos(a)]],[.0046,.0042,.0036,.0006],1)}}
 nappe(5,8,(u,v)=>{const a=v*tau,r=mix(.0092,.0010,u**1.3);return [[r*sin(a),.2270-.0165*u*u+r*.86*cos(a),-.1725-.0315*u],[0,u,4,1]]},{tour:true});nappe(6,8,(u,v)=>{const a=v*tau,b=(u-.5)*PI;return [[.0082*cos(b)*sin(a),.2330+.0052*cos(b)*cos(a)-.002*sin(b),-.1800+.0080*-sin(b)],[1,u,4,1]]},{tour:true})
 for(let i=-4;i<=4;i++){const a=i*.066,w=.0165,h=.1125-.0011*i*i+.0009*(i&1);nappe(5,3,(u,v)=>{const q=.118*u-(v===.5?0:.010*lis(.80,1,u)),x=(v-.5)*2*w*(.55+.45*sin(min(1,.25+u)*PI/2)),z=.092+q;return [[x+z*0+q*sin(a),h-q*.10-.0035*abs(v-.5)*2,.092+q*cos(a)-x*sin(a)],[a/.264,u,2,(v-.5)*2]]},{envers:true})}
 const avant=[-.060,-.090,-.094,-.070,.000],bord=[.066,.082,.084,.092,.078],large=(z,y)=>{let k=0;for(let i=0;i<=40;i++){const [Z,Y,w,h]=fil(i/40*.55),d=abs(Z-z);if(d<.012)k=max(k,w*sqrt(max(0,1-((y-Y)/h)**2)))}return k}
 for(const s of [-1,1]){const place=(u,v,bout=0)=>{
  const k=u*4,a=min(3,floor(k)),f=ease(k-a),l=mix(avant[a],avant[a+1],f),q=mix(bord[a],bord[a+1],f)-bout*.030,bras=min(1,u*2),main=max(0,u*2-1)
  const z0=mix(-.050-.026*sin(PI*min(1,bras*.92+.04)),-.050,main),y0=mix(mix(.160,.080,ease(bras)),.096,main),c=mix(mix(.150,.128,bras),.250,main)-bout*.008,Z=z0+c*v,Y=y0+mix(mix(-.020,.004,bras),.022,main)*v,X=max(.016,large(min(Z,.14),Y))*mix(1,.62,lis(.10,.20,Z))+(.0090-.0042*lis(0,.25,main))*lis(-.02,.20,v)+.003*sin(v*PI)
  return [[s*(.045+.31*u),.118+.006*sin(v*PI),mix(l,q,v)],[u,v,1,0],[s*X,Y,Z],s]}
  nappe(21,4,(u,v)=>place(u,v*.56),{envers:s>0});for(let i=0;i<20;i++){const uc=(i+.5)/20,main=lis(.50,.80,uc),dl=(i&1?.10:0)+.05*sin(i*1.7);nappe(6,3,(t,e)=>{const v=mix(.40,1,t),b=t>.70?sqrt(max(0,1-((t-.70)/.30)**2*.94)):1,w=.031*b*(1-.42*main*t*t),x=(e-.5)*2,p=place(clamp(uc+x*w),v,dl),h=(i&1?.0016:-.0002)+.0030*(1-x*x)*(1-.4*t)-.0014;p[0][1]+=h;p[0][0]+=s*main*t*(uc-.60)*.030;p[2][0]+=s*(.0012+.35*h);p[1][0]=clamp(uc+x*.024);return p},{envers:s>0})}}
 const g=new T.BufferGeometry();for(const [k,a,w] of [['position',P,3],['normal',N,3],['pl',L,4],['replie',R,3],['aile',A,1]])g.setAttribute(k,new T.Float32BufferAttribute(a,w));g.setIndex(I);return g
}
const pigeonniers=[[0x8e9ab2,0xb9c2d4,0x3b4252,0x6f7c98],[0x828ea8,0xa9b3c8,0x343b4c,0x66738f],[0x5a6377,0x707a90,0x262b38,0x4c556a],[0xc9a08a,0xe6cdb8,0x9a5236,0xa9674c],[0xeeeff3,0xf6f7fa,0xb9c0cd,0xd9dde6]],sortes9=[0,0,1,0,1,2,0,3,1,0,4,0,1,2,3]
const N0=15
let volB=null,volC=null
const pigeonVertex=`#include <common>
  attribute vec3 replie;attribute float aile;attribute vec4 pl,vol,geste9,pas9;varying vec4 vPl;varying vec2 vSorte;
  void tourneX(inout vec3 p,inout vec3 n,vec2 c,float a){float s=sin(a),k=cos(a);vec2 q=p.yz-c;p.yz=c+vec2(q.x*k-q.y*s,q.x*s+q.y*k);n.yz=vec2(n.y*k-n.z*s,n.y*s+n.z*k);}
  void tourneY(inout vec3 p,inout vec3 n,vec2 c,float a){float s=sin(a),k=cos(a);vec2 q=p.xz-c;p.xz=c+vec2(q.x*k+q.y*s,-q.x*s+q.y*k);n.xz=vec2(n.x*k+n.z*s,-n.x*s+n.z*k);}
  vec3 plume(vec3 p,out vec3 n){n=normal;vPl=pl;vSorte=pas9.xy;float f=vol.x;
   if(pl.z<.5||pl.z>2.5&&pl.z<4.5){float w=pl.w;p.xz*=1.+geste9.w*.20*smoothstep(.1,.6,w)*smoothstep(1.,.75,w); // cou : il se baisse par le bas, la tête se tourne au bout
    float h=smoothstep(.55,1.,w),y=clamp(geste9.z,-1.,1.);
    tourneY(p,n,vec2(0.,-.122),y*h);tourneX(p,n,vec2(.196,-.118),-geste9.y*.45*h);tourneX(p,n,vec2(.140,-.078),-geste9.y*.55*smoothstep(0.,.7,w));tourneY(p,n,vec2(0.,-.070),(geste9.z-y)*smoothstep(0.,.9,w));p.z-=geste9.x*w;return p;}
   if(pl.z>4.5){float d=pl.w,a=d*pas9.z;vec2 c=vec2(.072,-.004);a+=f*1.25;tourneX(p,n,c,a);p.y+=(1.-f)*max(0.,d*pas9.w)*.022;return p;} // pattes : un pas, ou repliées en vol
   if(pl.z>1.5){float q=p.z-.09,e=pl.x*.42*f;p.x+=q*sin(e);p.z-=q*(1.-cos(e));p.y+=q*(.10*f+.10*geste9.w);return p;}
   float s=abs(p.x)-.045,a=vol.w+vol.z*sin(vol.y),b=.12*vol.x+vol.z*.85*sin(vol.y-1.05),i=min(s,.125),o=max(0.,s-.125);vec2 q=vec2(cos(a),sin(a))*i+vec2(cos(a+b),sin(a+b))*o;
   vec3 d=vec3(aile*(.045+q.x),p.y+q.y,p.z+.05*s*cos(vol.y)*vol.z);n=normalize(mix(vec3(aile*.92,(replie.y-.088)*13.,.05),vec3(-aile*sin(a+b*step(.125,s)),cos(a+b*step(.125,s)),0.)+.35*normal*vec3(1.,0.,1.),f));
   vec3 r=mix(replie,d,f);r.x+=aile*.05*sin(f*3.14159)*s;return r;}`
const pigeonCouleur=`#include <color_fragment>
  {int S9=int(vSorte.x+.5)*4;vec3 corps=uPlumage[S9],clair=uPlumage[S9+1],nuit=uPlumage[S9+2],cou=uPlumage[S9+3],c=corps;float u=vPl.x,v=vPl.y,f9=clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.),r9=0.;bool blanc=S9>14;
   if(vPl.z<.5){ // corps : croupion clair, ventre clair, cou aux reflets verts et mauves
    vec2 e=vec2(v*9.,u*34.);e.x+=.5*mod(floor(e.y),2.);vec2 k=fract(e)-.5;float bord=smoothstep(.18,.52,length(k*vec2(1.,.8)-vec2(0.,-.12)));
    c=mix(c,clair,.75*smoothstep(.30,.16,u)*smoothstep(.55,.25,v));c=mix(c,mix(corps,clair,.45),smoothstep(.55,.95,v)*smoothstep(.55,.35,u));c*=1.-.10*bord*smoothstep(.72,.60,u);
    float m=smoothstep(.485,.60,u)*smoothstep(.86,.76,u),b=smoothstep(.36,.47,u)*(1.-m);vec3 iris=mix(vec3(.030,.255,.150),vec3(.330,.085,.300),smoothstep(.10,1.05,f9*.75+.10*sin(u*52.+v*5.)+1.1*smoothstep(.62,.50,u)));
    if(!blanc){c=mix(c,mix(corps,vec3(.36,.22,.33),.42),b*smoothstep(.35,.8,v));c=mix(c,mix(cou,iris,.78),m);r9=m;c=mix(c,cou,smoothstep(.78,.86,u));}
   }else if(vPl.z<1.5){ // aile : couvertures en écailles, deux bandes, rémiges sombres au bout
    float n=u*20.,g=abs(fract(n)-.5)*2.*smoothstep(.75,.25,fwidth(n)),main=smoothstep(.50,.56,u),long9=smoothstep(.40,.50,v);vec2 e=vec2(n*.9,v*11.);e.x+=.5*mod(floor(e.y),2.);vec2 k=fract(e)-.5;float ec=smoothstep(.20,.56,length(k-vec2(0.,-.16)));
    c=mix(clair,corps,max(.25+.35*v+.2*main,(1.-main)*smoothstep(.16,.0,v)));c*=1.-.16*ec*(1.-long9)*(1.-main)*smoothstep(.9,.35,length(fwidth(e)));c*=1.-.24*smoothstep(.80,.98,g)*long9;
    float ba=(smoothstep(.43,.46,v)*smoothstep(.60,.57,v)+smoothstep(.76,.79,v)*smoothstep(.96,.92,v))*(1.-main);if(S9==4)ba=max(ba,(1.-main)*smoothstep(.12,.2,v)*smoothstep(.62,.5,v)*step(.42,fract(sin(dot(floor(e),vec2(12.99,78.2)))*437.5))*smoothstep(.50,.40,length(k*vec2(1.,.9))));
    if(!blanc)c=mix(c,nuit,.92*ba);c=mix(c,nuit,(blanc?.35:.86)*main*smoothstep(.20,.75,v+.35*(u-.5)));c=mix(c,clair,.45*main*smoothstep(.90,1.,g)*smoothstep(.45,.6,v));
   }else if(vPl.z<2.5){c=mix(corps,clair,.25)*(1.-.18*smoothstep(.55,1.,abs(vPl.w)));c=mix(c,nuit,(blanc?.25:.90)*smoothstep(.70,.74,v)*smoothstep(.97,.94,v));}
   else if(vPl.z<3.5){c=u<.42?vec3(.008):u<.74?mix(vec3(.80,.16,.02),vec3(.95,.42,.05),v):mix(corps,vec3(.60),.6);if(length(vec2(u*cos(v*6.283)-.16,u*sin(v*6.283)-.26))<.17)c=vec3(1.4);}
   else if(vPl.z<4.5)c=u>.5?vec3(.78,.76,.74):mix(vec3(.115,.085,.090),vec3(.035),v);
   else c=v<0.?vec3(.62,.12,.10):u<.22?mix(corps,clair,.4):u>1.93?vec3(.06):vec3(.60,.115,.095);
   diffuseColor.rgb=c*(1.+r9*.35*pow(1.-f9,2.));}`
let plume14=null,plumes14=null
const formePigeon=()=>{const b=plume14??=plumage(),g=new T.BufferGeometry();for(const k of ['position','normal','pl','replie','aile'])g.setAttribute(k,b.attributes[k]);g.setIndex(b.index);return g}
const matierePigeon=()=>{if(plumes14)return plumes14;const m=plumes14=new T.MeshLambertMaterial({side:T.DoubleSide,color:R.software?0x97a1b8:0xffffff})
 if(!R.software){const uPlumage={value:pigeonniers.flat().map(h=>new T.Color(h))};m.customProgramCacheKey=()=>'pigeon';m.onBeforeCompile=s=>{s.uniforms.uPlumage=uPlumage
  s.vertexShader=s.vertexShader.replace('#include <common>',pigeonVertex).replace('#include <beginnormal_vertex>','vec3 plumeN;vec3 plumeP=plume(position,plumeN);vec3 objectNormal=plumeN;').replace('#include <begin_vertex>','vec3 transformed=plumeP;')
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uPlumage[20];varying vec4 vPl;varying vec2 vSorte;').replace('#include <color_fragment>',pigeonCouleur)}}
 return m}
function construitVoliere(){
 const g=formePigeon(),m=matierePigeon(),pinceau=k=>{const b=new T.InstancedBufferAttribute(new Float32Array(N0*4),4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b);return b};volA=pinceau('vol');volB=pinceau('geste9');volC=pinceau('pas9');for(let i=0;i<N0;i++)volC.setXYZW(i,sortes9[i],i*.37%1,0,0)
 nuee=new T.InstancedMesh(g,m,N0);nuee.frustumCulled=false;nuee.castShadow=false;nuee.userData.q='coeur';town.add(nuee)
 if(layered)etaler((function*(){const A=g.attributes,[I]=yield* degrossir14(g,[[60,.0042]],{formes:[A.replie.array],traits:[[A.pl.array,4,[.012,.012,1,.02]],[A.aile.array,1,[1]]]}),q=new T.BufferGeometry();for(const k of ['position','normal','pl','replie','aile'])q.setAttribute(k,A[k]);q.setIndex(new T.BufferAttribute(I,1));for(const k of ['vol','geste9','pas9']){const b=new T.InstancedBufferAttribute(new Float32Array(N0*4),4);b.setUsage(T.DynamicDrawUsage);q.setAttribute(k,b)}
  const o=new T.InstancedMesh(q,m,N0);o.frustumCulled=false;o.castShadow=false;o.count=0;o.userData.q='coeur';o.userData.scenery=true;town.add(o);nuee.loin14=o})(),'finesses-pigeons')
 const H=puits.socle,s=puits.taille;for(let i=0;i<7;i++){const a=i*tau/7+.3;perchoirs.push([puits.x+2.6*sin(a),.588,puits.z+2.6*cos(a),a+PI/2])}
 perchoirs.push([puits.x,H+1.5*s,puits.z-.13*s,0],[puits.x+.02,H+1.76*s,puits.z+.22*s,2.2]);for(const x of [-3.6,-1.9,2.1,3.9])perchoirs.push([x,5.285,84.3,.4*x]);for(const [x,z] of [[-5.8,53.6],[5.8,53.6],[-7,79.4],[6.3,81.65]])for(const f of [-1,1])perchoirs.push([x+f*.2,2.245,z,f])
 const r=dice(83);for(let i=0;i<N0;i++){const pres=i<6,c=pres?[-4.9,75.4]:[0,square.z];let x,z,k=0;do{const a=r(tau),q=pres?r(.3,1.9):r(4.6,12.5);x=c[0]+q*sin(a);z=c[1]+q*cos(a)}while(!solPigeon(x,z)&&k++<60);voliere.push({cou:[0,0,0,0],mime:'',allant:0,sens:1,x,z,y:0,h:r(tau),but:null,home:c,rayon:pres?2.1:0,etat:'sol',t:r(4),f:0,ph:r(tau),amp:0,diedre:0,pas:0,pique:0,incl:0,roul:0,vx:0,vy:0,vz:0,attente:0,seed:r(9)})}
}
const solPigeon=(x,z)=>hypot(x-puits.x,z-puits.z)>3.0&&hypot(x,z-square.z)<15.2&&!pres(x,z).some(s=>{const R=(s.r||hypot(s.w,s.d))+.16;return abs(x-s.x)<R&&abs(z-s.z)<R&&horsDe(s,{x,z},.12)})&&!folk.some(n=>!n.absent&&hypot(n.x-x,n.z-z)<n.r+.2)
function decolle(b,dx,dz,vif=1){
 const L=hypot(dx,dz)||1,ux=dx/L,uz=dz/L;let but=null
 if(rand()<.42){const l=perchoirs.filter(p=>!voliere.some(q=>q!==b&&(q.perche===p))&&hypot(p[0]-here.x,p[2]-here.z)>3.4&&hypot(p[0]-b.x,p[2]-b.z)>2);if(l.length)but=auHasard(l)}
 b.perche=but;let x1,z1,y1=0;if(but)[x1,y1,z1]=but;else{let k=0;do{const a=atan2(ux,uz)+(rand()-.5)*2.6,q=entre2(5,11);x1=b.x+q*sin(a);z1=b.z+q*cos(a)}while((!solPigeon(x1,z1)||hypot(x1-here.x,z1-here.z)<4.2)&&k++<40);if(!solPigeon(x1,z1)){let k=0;do{const a=rand()*tau,q=entre2(5,13);x1=q*sin(a);z1=square.z+q*cos(a)}while(!solPigeon(x1,z1)&&k++<60)}}
 const D=hypot(x1-b.x,z1-b.z),haut=max(b.y,y1)+entre2(1.7,2.9)+D*.1,coude=entre2(-1,1)*min(4,D*.35);b.vol={p:[[b.x,b.y,b.z],[b.x+ux*D*.22,haut*.86,b.z+uz*D*.22],[mix(b.x,x1,.66)-(z1-b.z)/max(D,.1)*coude,haut,mix(b.z,z1,.66)+(x1-b.x)/max(D,.1)*coude],[x1,y1,z1]],u:0,T:clamp(D/4.6+.9,1.5,4.6)/vif};b.etat='vol';b.f=max(b.f,.25);b.ph=0
 if(!roomNow&&hypot(b.x-here.x,b.z-here.z)<12){foley(1500,2600,.22,.035);foley(900,1700,.12,.03)}
}
const courbe=(p,u,c)=>{const v=1-u;return v*v*v*p[0][c]+3*v*v*u*p[1][c]+3*v*u*u*p[2][c]+u*u*u*p[3][c]}
function volee(d){
 if(!voliere.length)return
 const V=hypot(...joueurV),peur=a.ride?3.9:V>5?3.1:V>.4?2.15:1.25,vifs=[];for(const n of folk)if(n.reel>1.5)vifs.push(n)
 for(const b of voliere){
  b.t-=d
  if(b.etat==='vol'){
   const q=b.vol,u0=q.u;q.u=min(1,q.u+d/q.T*(q.u<.12?.75:q.u>.86?.62:1.08));let x=courbe(q.p,q.u,0),z=courbe(q.p,q.u,2);const y=courbe(q.p,q.u,1);
   if(!roomNow&&y<(a.ride?3.2:2.5)){const m=a.ride?1.35:.72,ex=x-here.x,ez=z-here.z,L=hypot(ex,ez);if(L<m){const k=m/max(L,.05);x=here.x+ex*k;z=here.z+ez*k}}
   const vx=x-b.x,vz=z-b.z,vy=(y-b.y)/max(d,.001),h=atan2(-vx,-vz),t0=angleDiff(h,b.h);if(hypot(vx,vz)>1e-4)b.h+=t0*min(1,d*7);b.x=x;b.y=y;b.z=z
   const montee=q.u<.38,pose=q.u>.8,plane=!montee&&!pose&&sin(q.u*13+b.seed)>-.25;b.f+=(1-b.f)*min(1,d*13);b.ph+=d*(montee?66:pose?52:plane?14:44);b.amp+=((montee?.95:pose?.8:plane?.07:.62)-b.amp)*min(1,d*9);b.diedre+=((plane?.2:.1)-b.diedre)*min(1,d*6)
   b.incl+=((montee?.52:pose?.62:-.06-.03*clamp(vy,-3,2))-b.incl)*min(1,d*7);b.roul+=(clamp(-t0*2.4,-.75,.75)*(pose?.2:1)-b.roul)*min(1,d*5)
   if(q.u>=1&&!b.perche&&!solPigeon(x,z)){decolle(b,x-here.x,z-here.z);continue}
   if(q.u>=1){b.etat=b.perche?'perche':'sol';b.t=b.perche?entre2(5,16):entre2(.6,2);b.y=q.p[3][1];b.vol=null;b.but=null;if(b.perche)b.h=b.perche[3]}
   continue}
  b.f+=(0-b.f)*min(1,d*6.5);b.amp+=(0-b.amp)*min(1,d*9);b.diedre*=1-min(1,d*8);b.incl+=(0-b.incl)*min(1,d*8);b.roul*=1-min(1,d*8);b.ph+=d*20*b.f
  const dx=b.x-here.x,dz=b.z-here.z,L=hypot(dx,dz);let g=roomNow?null:L<peur?[dx,dz]:null
  if(!g)for(const n of vifs)if(hypot(b.x-n.x,b.z-n.z)<1.15){g=[b.x-n.x,b.z-n.z];break}
  if(g&&b.y<2.6){b.attente=(b.attente||0)+d;if(b.attente>.02+.13*(b.seed%1)){b.attente=0;decolle(b,...g,1.05);for(const o of voliere)if(o!==b&&o.etat!=='vol'&&o.y<1&&hypot(o.x-b.x,o.z-b.z)<1.7)o.t=min(o.t,0),o.suit=.08+.3*rand()}continue}
  b.attente=0;if(b.suit>0&&(b.suit-=d)<=0){b.suit=0;decolle(b,dx,dz);continue}
  if(b.etat==='perche'){b.pique=max(0,b.pique-d*3);if(rand()<d*.4)b.h+=(rand()-.5)*1.4;if(b.t<=0)decolle(b,sin(b.h),cos(b.h),.92);continue}
  const m=b.but?'':b.mime;b.mt=(b.mt||0)+d;b.pique+=((m==='pique'?(.5+.5*sin(b.mt*8.6-1.57))**.7*min(1,b.t*5):0)-b.pique)*min(1,d*26)
  if(b.but){const X=b.but[0]-b.x,Z=b.but[1]-b.z,D=hypot(X,Z),q=angleDiff(atan2(-X,-Z),b.h);b.h+=clamp(q,-d*6,d*6);b.allant=(b.allant||0)+((abs(q)<.7?1:.25)*min(1,D*7+.15)-(b.allant||0))*min(1,d*9);if(D<.04||b.t<0)b.but=null;else{const v=.31*d*b.allant,nx=b.x-sin(b.h)*v,nz=b.z-cos(b.h)*v;b.pas+=v/.112*tau;if(solPigeon(nx,nz)){b.x=nx;b.z=nz}else b.but=null}}
  else{b.allant=(b.allant||0)*(1-min(1,d*12));if(m==='roucoule')b.h+=d*2.1*b.sens;if(b.t<0){b.seed=(b.seed*1.7+rand()*3)%9;b.sens=rand()<.5?-1:1;b.mt=0;const k=rand();b.mime=k<.42?'pique':k<.56?'lisse':k<.68&&voliere.some(o=>o!==b&&o.etat==='sol'&&hypot(o.x-b.x,o.z-b.z)<1.6)?'roucoule':'';b.t=b.mime==='pique'?entre2(1.1,2.9):b.mime?entre2(2.2,3.4):entre2(.6,1.6)
   if(!b.mime&&rand()<.86){const loin=b.rayon&&hypot(b.x-b.home[0],b.z-b.home[1])>b.rayon,a1=loin?atan2(b.home[0]-b.x,b.home[1]-b.z):rand()*tau,q=entre2(.35,1.3),x=b.x+q*sin(a1),z=b.z+q*cos(a1);if(solPigeon(x,z)){b.but=[x,z];b.t=6}}}}
 }
 for(const b of voliere){
  const G=b.cou,vol=b.etat==='vol',m=vol||b.but?'':b.mime,p=b.pas/PI%1,va=vol?0:b.allant||0;if((b.guet=(b.guet||0)-d)<0){b.guet=entre2(.4,1.5);b.oeil=vol?0:entre2(-1,1)*.95}
  G[0]+=((vol?.010:va*.021*(p<.62?1-2*p/.62:-1+2*(p-.62)/.38))-G[0])*min(1,d*60);G[1]+=((vol?.62:m==='roucoule'?.24+.26*sin(b.mt*7.5):m==='lisse'?.95+.12*sin(b.mt*17):0)-G[1])*min(1,d*(m?22:9))
  G[2]+=((m==='lisse'?2.7*b.sens:m==='roucoule'?0:(b.oeil||0)*(1-va*.8)*(1-b.pique))-G[2])*min(1,d*(m==='lisse'?9:22));G[3]+=((m==='roucoule'?1:0)-G[3])*min(1,d*6)}
}
const place5=new T.Object3D();place5.rotation.order='YXZ'
function dessineVolee(){
 if(!nuee)return;const F=nuee.loin14,la=!roomNow&&seen.includes('coeur');nuee.visible=la;if(F)F.visible=la
 if(!la)return
 let n=0,l=0;for(let i=0;i<voliere.length;i++){
  const b=voliere[i],w=toWorld(b.x,b.z);if(!oeil14.voit(w.x,b.y+.15,w.z,.5))continue
  const loin=F&&oeil14.loin(w.x,w.z)>6.5,S=loin?F:nuee,j=loin?l++:n++,A=S.geometry.attributes,vol=b.etat==='vol',va=vol?0:b.allant||0,q=vol?0:b.pique,G=b.cou
  place5.position.set(b.x,b.y+(b.y<.5?.022:0)+.004*va*abs(sin(b.pas)),b.z);place5.rotation.set(b.incl-.34*q,b.h,b.roul+.05*va*sin(b.pas));place5.scale.setScalar(1.12+.10*(b.seed0??=b.seed%1)-.05);place5.updateMatrix();S.setMatrixAt(j,place5.matrix)
  A.vol.setXYZW(j,b.f,b.ph%tau,b.amp,b.diedre);A.geste9.setXYZW(j,G[0],G[1]+1.22*q,G[2],G[3]);A.pas9.setXYZW(j,sortes9[i],i*.37%1,.42*va*sin(b.pas),va*cos(b.pas))}
 for(let k=0;k<2;k++){const S=k?F:nuee,c=k?l:n;if(!S)continue;S.count=c;if(!c){S.visible=false;continue}const A=S.geometry.attributes;S.instanceMatrix.needsUpdate=A.vol.needsUpdate=A.geste9.needsUpdate=A.pas9.needsUpdate=true}
}
//@@ metiers.js
'use strict'
const HX=handRest(1)[0],HY=handRest(1)[1],paille=0xe0b85a,outils={
 marteau(M,on){on(3);M.cyl(HX,HY,-.12,.017,.02,.36,0x7a4d2c,3,7,{rx:PI/2});M.box(HX,HY,-.31,.09,.13,.09,0x59627a,0,{soft:.25});for(const s of [-1,1])M.cyl(HX,HY+s*.075,-.31,.05,.05,.02,0x8a94ab,0,8)},
 pinces(M,on){on(2);for(const s of [-1,1])M.box(-HX+s*.014,HY,-.1,.012,.02,.26,iron,0,{ry:s*.06});M.box(-HX,HY,-.31,.05,.032,.2,0xff8a2a,0,{glow:-1.15});M.box(-HX,HY,-.24,.06,.04,.03,iron)},
 balai(M,on){on(3);M.cyl(HX,HY-.08,0,.016,.018,1.26,0xa9713f,3,7);M.lathe(HX,HY-.79,0,[[.13,0],[.115,.12],[.05,.2],[.02,.23]],paille,9,9);M.lathe(HX,HY-.6,0,[[.056,-.012],[.062,0],[.05,.014]],0x8a3a2a,0,8)},
 hallebarde(M,on){on(3);const x=HX+.02;M.cyl(x,HY+.13,-.03,.02,.022,2.15,0x7a4d2c,3,7);M.lathe(x,HY+1.18,-.03,[[.05,0],[.04,.1],[0,.36]],0xd6e2f0,0,4);M.sheet([[x+.01,HY+1.2,-.05],[x+.01,HY+1.08,-.33],[x+.01,HY+.86,-.31],[x+.01,HY+.98,-.05]],0xd6e2f0,0);M.ball(x,HY+1.02,-.03,.05,.06,.05,0xb52a2a,9,7)},
 livre(M,on){on(2);M.box(-HX,HY+.02,-.08,.34,.02,.24,0x7d2b25,0);for(const s of [-1,1]){M.box(-HX+s*.08,HY+.042,-.08,.155,.022,.21,0xfff3d6,0,{rz:s*.09});for(let i=0;i<4;i++)M.box(-HX+s*.08,HY+.056+s*0,-.15+i*.042,.11,.004,.01,0x7a6a60,0,{rz:s*.09})}},
 plume(M,on){on(3);M.cyl(HX,HY+.04,-.05,.004,.002,.2,0xf6ead0,0,4,{rx:-.5,rz:-.2});M.sheet([[HX+.01,HY+.06,-.06],[HX+.05,HY+.17,-.1],[HX+.045,HY+.27,-.13],[HX+.0,HY+.16,-.1]],0xffffff,9)},
 chiffon(M,on){on(3);M.ball(HX,HY-.07,-.03,.085,.028,.075,0xf6ead0,9,9,{bump:.12});M.sheet([[HX-.07,HY-.06,.02],[HX+.06,HY-.06,.03],[HX+.05,HY-.16,.05],[HX-.05,HY-.15,.05]],0xf6ead0,9)},
 heaume(M,on){on(2);M.at(-HX+.140,HY+.100,-.025,0,()=>{const fin=M.fin,acier=0x94abce,laiton=0xe0a02c,laine=0xf0b13a,raie=0xfff6e4,R=y=>y<.075?.116:.116-.010*((y-.075)/.07)**2,plaque=(a,b,y0,y1,e,c,n,l=4)=>M.nappe((u,v)=>{const h=mix(a,b,u),y=mix(y0,y1,v),r=R(y)+e;return [r*sin(h),y,-r*cos(h)]},n,1,c,l,{sens:-1})
  M.brille(.45);M.lathe(0,0,0,[[.116,-.02],[.116,.075],[.108,.140],[.088,.168],[.048,.185],[0,.190]],acier,4,16);M.brille(.6)
  plaque(-.17,.17,-.05,.150,.005,laiton,2);plaque(-1.0,1.0,.058,.114,.0065,laiton,fin?8:4);M.lathe(0,.142,0,[[.100,-.010],[.113,-.004],[.113,.006],[.100,.012]],laiton,4,15);M.brille();for(const f of [-1,1])plaque(f>0?.24:-.82,f>0?.82:-.24,.076,.097,.0085,0x120e16,fin?3:1,0)
  if(fin)for(const f of [-1,1])for(const [a,y] of [[.42,.036],[.62,.030],[.52,.014]])M.ball(.117*sin(f*a),y,-.117*cos(a),.0072,.0072,.004,0x120e16,0,4)
  const prof=courbe7([[0,.132],[.16,.158],[.42,.158],[.68,.124],[.88,.066],[1,.0]]),bord=h=>mix(-.040,.098,ease(abs(h)/1.75)),sur=(h,v,e=0)=>{const g=((h+PI)%tau+tau)%tau-PI,r=prof(v)+e;return [r*sin(h),mix(bord(g),-.200,1-(1-v)**1.55),-r*cos(h)*.97]},pan=h=>h<0?0:.60*clamp(h/.86)**1.25
  const bandes=[[0,.24,laine],[.24,.37,raie],[.37,.62,laine],[.62,.73,raie],[.73,1,laine]],lez=(a,b,n,e,g)=>{for(const [p,q,c] of bandes)M.nappe((u,v)=>{const h=mix(a,b,u),s=mix(p,q,v),k=g(h);return [...sur(h,k+(1-k)*s,e*ease((h+2.5)/.5)),1-.22*(1-ease(s/.16))]},n,fin&&q-p>.2?2:1,c,9,{sens:1,pole:[0,-1,0]})}
  lez(-.1,tau-2.3,fin?15:7,0,()=>0);lez(-2.5,.88,fin?13:5,.0115,pan)
  const joncs=(a,b,n,e,g,r)=>{const L=[];for(let i=0;i<=n;i++){const h=mix(a,b,i/n);L.push(sur(h,g(h),e*ease((h+2.6)/.5)))}M.strand(L,r,laine,9,fin?7:4,{brut:true})};joncs(.12,tau-2.5,fin?15:5,.002,()=>0,()=>.0190);joncs(-2.6,.90,fin?17:6,.012,pan,u=>.0200*(1-.45*ease((u-.9)/.1)))})},
 torchon(M,on){on(3);const d=[.80,.60];M.drap17((u,v)=>{const s=2*u-1,w=mix(.030,.064,ease(v*1.4)),k=.014*cos(u*PI*3)*v;return [HX+.020+.050*v+s*w*d[0]+k*d[1],HY+.030-.215*v+.022*v*s*s,-.020+.012*v+s*w*d[1]-k*d[0],1-.14*(.5-.5*cos(u*PI*3))*v]},6,5,0xfffaf0,{ep:.010,jonc:.0095,bords:'u1v1u0',envers:0xe8e0d0,ourlet:0xf0b13a,vers:[.6,0,-.8],loin:[2,2]})},
 pomme(M,on){on(3);M.ball(HX,HY-.07,-.05,.055,.052,.055,0xd8483c,0,9);M.cyl(HX,HY-.01,-.05,.005,.005,.03,0x5a3626,0,4)},
 oiseau(M,on){on(2);const x=-HX,y=HY+.075;M.ball(x,y+.03,-.05,.05,.06,.075,0x4f9fd8,0,9);M.ball(x,y+.09,-.1,.038,.038,.038,0x4f9fd8,0,8);M.ball(x,y+.01,-.07,.035,.04,.05,0xf6e6b0,0,7);M.lathe(x,y+.088,-.13,[[.012,0],[0,.035]],0xf0a03c,0,5,{rx:-PI/2});M.box(x,y+.035,.03,.04,.012,.1,0x2f6fa8,0,{rx:.35});for(const s of [-1,1])M.ball(x+s*.028,y+.097,-.118,.008,.01,.006,ink,0,5)},
 couteau(M,on){on(3);M.box(HX,HY,-.06,.02,.035,.1,0x5a2f2a);M.sheet([[HX,HY+.02,-.1],[HX,HY+.02,-.27],[HX,HY-.03,-.22],[HX,HY-.03,-.1]],0xdce8f6,0)},
 cruche(M,on){on(2);M.lathe(-HX+.06,HY-.09,-.12,[[.05,0],[.095,.09],[.085,.17],[.05,.23],[.062,.27]],0xb9603c,0,12);M.lathe(-HX+.155,HY+.04,-.12,[[.035,-.012],[.05,0],[.035,.012]],0xb9603c,0,8,{rx:PI/2})},
 chope(M,on){on(3);M.cyl(HX,HY-.01,-.09,.052,.056,.15,0xb98350,3,9);M.lathe(HX,HY-.05,-.09,[[.056,0],[.061,.012],[.056,.024]],iron,0,9);M.ball(HX,HY+.07,-.09,.052,.028,.052,0xfff4dc,0,8)},
 poisson(M,on){on(3);M.at(HX,HY-.045,-.09,0,()=>poisson9(M,'dorade',{fin:0,long:.36}))},
 miettes(M,on){on(2);M.lathe(-HX,HY-.1,-.04,[[.04,0],[.07,.05],[.055,.12],[.07,.15]],0xd9bf8e,9,9)},
 etoffe(M,on){on(2);const c=0x8a35a0,or=0xf6c244,R9=.054,L=.185,x0=-HX+.055,y0=HY-.012,z0=-.098;M.at(x0,y0,z0,0,()=>{M.lathe(L,0,0,[[0,-.002],[R9*.86,-.002],[R9,.010],[R9,2*L-.010],[R9*.86,2*L+.002],[0,2*L+.002]],c,9,15,{rz:PI/2});if(M.fin)for(const s of [-1,1]){const P=[];for(let i=0;i<=20;i++){const a=i*.72,r=.007+.040*i/20;P.push([s*(L+.003),r*sin(a),r*cos(a)])}M.strand(P,()=>.0042,mixColor(c,0xffffff,.35),9,4,{brut:true})}})
  const r=R9+.007,A=PI*.62,l=r*A,H=.165,T9=l+H;M.drap17((u,v)=>{const s=v*T9,x=x0+(2*u-1)*.150;if(s<l){const a=s/r-.12;return [x,y0+r*cos(a),z0-r*sin(a)]}const d=s-l,a=A-.12,k=d/H;return [x+.012*k*(2*u-1),y0+r*cos(a)-d,z0-r*sin(a)+.020*k+.013*sin(u*PI*3.2+.6)*k,1-.16*(.5-.5*sin(u*PI*3.2+.6))*k]},9,8,c,{ep:.009,jonc:.0085,bords:'u1v1u0',ourlet:or,vers:[0,0,-1],dos:.5,ombre:.62,peint:(()=>{const A9=lin7(c),B9=lin7(or);return (u,v)=>v>.80&&v<.93?B9:A9})(),loin:[3,4]})},
 baton(M,on){on(3);M.cyl(HX,HY-.03,-.03,.016,.02,1.0,0x7a4d2c,3,7);M.ball(HX,HY+.48,-.03,.034,.034,.034,brass,0,8)},
 linge(M,on){on(2);M.lathe(-.31,.36,-.02,[[.11,0],[.17,.1],[.175,.13],[.15,.12]],0xb98a4c,9,11);for(let i=0;i<4;i++)M.ball(-.31+.07*sin(i*1.6),.5,-.02+.07*cos(i*1.6),.075,.04,.07,[0xffffff,0x9fc4dd,0xf6e6c4,0xe8a08a][i],9,7);M.lathe(-.31,.4,-.02,[[.15,0],[.15,.12],[.03,.21]],0xb98a4c,9,8,{arc:.35,from:1.4})}}
const mainG=(Q,x,y,z)=>{Q.mgx=x;Q.mgy=y;Q.mgz=z},mainD=(Q,x,y,z)=>{Q.mdx=x;Q.mdy=y;Q.mdz=z},coudes=(Q,x,y,z)=>{Q.cgx=-x;Q.cdx=x;Q.cgy=Q.cdy=y;Q.cgz=Q.cdz=z}
const onde=(n,f,k=0)=>sin(t*f+n.graine*2.17+k),cadence=(T,p)=>((T/p)%1+1)%1
const tenues={
 hanches(Q){mainG(Q,-.205,.64,-.06);mainD(Q,.205,.64,-.06);coudes(Q,1,-.1,.35)},
 dos(Q){mainG(Q,-.05,.62,.2);mainD(Q,.05,.6,.22);coudes(Q,1,-.2,.6);Q.urx=.05},
 croises(Q){mainG(Q,.1,.77,-.235);mainD(Q,-.1,.8,-.265);coudes(Q,1,-.55,-.15);Q.urx=.03},
 berce(Q){coudes(Q,.55,-1,.25);garde17(Q);mainD(Q,.098,.950,-.300);Q.trx=-.05},
 ventre(Q){mainG(Q,-.035,.66,-.26);mainD(Q,.035,.64,-.27);coudes(Q,.9,-.5,.3)},
 ballants(Q){},
 poche(Q){mainG(Q,-.2,.62,-.05);coudes(Q,.8,-.2,.6)}}
const garde17=Q=>{mainG(Q,-.150,.688,-.280);Q.cgx=-.55;Q.cgy=-1;Q.cgz=.25;Q.mdx=max(Q.mdx,.20);Q.ogz=.05*sin(t*1.25);Q.tientG=1;Q.porte=.9}
function repos(Q,n){
 (tenues[n.tenue]||tenues.ballants)(Q);const p=ease(.5+.9*onde(n,.23));Q.px=mix(-.022,.022,p);Q.brz=mix(-.035,.035,p);Q.urz=mix(.04,-.04,p);Q.py=.004*onde(n,2.1);Q.urx+=.012*onde(n,2.1,.6);Q.mgy+=.008*onde(n,2.1);Q.mdy+=.008*onde(n,2.1)
}
const discours=[
 (Q,u,k)=>{mainD(Q,.27,.8+.05*u*k,-.32);mainG(Q,-.27,.8+.05*u*k,-.32)},
 (Q,u,k)=>{mainD(Q,.2,1.12+.04*u,-.3);Q.trx=.05},
 (Q,u,k)=>{mainD(Q,.4,.86,-.2-.05*u);mainG(Q,-.4,.86,-.2);Q.sourcil=.7;Q.trz=.12},
 (Q,u,k)=>{mainD(Q,.02,.84,-.225);Q.urx=-.05},
 (Q,u,k)=>{mainD(Q,.36,.98,-.32+.05*u);Q.ury=-.18},
 (Q,u,k)=>{mainG(Q,-.44,.98+.05*u*k,-.18);mainD(Q,.44,.98+.05*u*k,-.18);Q.sourcil=.9},
 (Q,u,k)=>{mainD(Q,.12,.78,-.36+.05*u);mainG(Q,-.1,.74,-.32)},
 (Q,u,k)=>{mainD(Q,.31,.72,-.24+.08*u);Q.trz=-.08}]
function parle(Q,n,entrain=1){
 const s=floor(t*.62+n.graine*3.7),i=(s*7+n.graine*5)%discours.length|0,u=sin(t*5.2+n.graine);discours[i](Q,u,entrain);coudes(Q,.55,-.7,.45)
 Q.bouche=max(.05,.32+.36*sin(t*13.1+n.graine)*sin(t*4.7+n.graine*2));Q.trx+=.05*sin(t*3.1+n.graine)+.02;Q.try+=.08*sin(t*1.3+n.graine);Q.urx-=.03+.025*sin(t*2.6);Q.brz=.03*sin(t*1.7+n.graine);Q.sourcil=max(Q.sourcil,.35+.35*sin(t*1.9+n.graine))
}
function ecoute(Q,n){repos(Q,n);const h=(t*.41+n.graine*.37)%1;if(h<.16)Q.trx-=.16*sin(h/.16*PI*2);Q.trz+=.07*onde(n,.5);Q.sourcil=.25+.3*onde(n,.8)}
function rit(Q,n,k=1){Q.trx=.2*k;Q.urx=.07*k+.03*sin(t*17);Q.bouche=.7*k;Q.py=.012*sin(t*17)*k;mainD(Q,.04,.68,-.26);coudes(Q,.8,-.4,.4);Q.clin=max(Q.clin,.72*k);Q.sourcil=.6}
const saluts={
 main(Q,n,k){const s=k*(1+.0);Q.mdx=mix(Q.mdx,.34+.1*sin(t*12),s);Q.mdy=mix(Q.mdy,1.3,s);Q.mdz=mix(Q.mdz,-.12,s);Q.cdx=mix(Q.cdx,1,s);Q.cdy=mix(Q.cdy,-.4,s);Q.cdz=mix(Q.cdz,.1,s);Q.trz+=.09*s;Q.sourcil=.7*s;Q.bouche=max(Q.bouche,.4*s)},
 chapeau(Q,n,k){Q.mdx=mix(Q.mdx,.2,k);Q.mdy=mix(Q.mdy,1.5,k);Q.mdz=mix(Q.mdz,-.2,k);Q.cdx=mix(Q.cdx,1,k);Q.cdy=mix(Q.cdy,.1,k);Q.trx-=.2*k;Q.urx-=.06*k},
 reverence(Q,n,k){Q.urx-=.62*k;Q.brx-=.12*k;Q.trx-=.1*k;Q.mdx=mix(Q.mdx,.02,k);Q.mdy=mix(Q.mdy,.82,k);Q.mdz=mix(Q.mdz,-.22,k);Q.mgx=mix(Q.mgx,-.42,k);Q.mgz=mix(Q.mgz,.12,k);Q.pdz=.12*k},
 tete(Q,n,k){Q.trx-=.26*k*abs(sin(t*4.4));Q.sourcil=.6*k},
 bras(Q,n,k){for(const s of [-1,1]){const c=s<0?'g':'d';Q['m'+c+'x']=mix(Q['m'+c+'x'],s*(.36+.07*sin(t*13+s)),k);Q['m'+c+'y']=mix(Q['m'+c+'y'],1.34,k);Q['m'+c+'z']=mix(Q['m'+c+'z'],-.06,k);Q['c'+c+'x']=mix(Q['c'+c+'x'],s,k)}Q.py+=.05*abs(sin(t*7))*k;Q.bouche=max(Q.bouche,.7*k);Q.sourcil=.9*k}}
function sursaute(Q,n,k){Q.urx+=.2*k;Q.trx+=.05*k;Q.sourcil=1.2*k;Q.bouche=max(Q.bouche,.55*k);Q.mgx=mix(Q.mgx,-.26,k);Q.mgy=mix(Q.mgy,1.0,k);Q.mgz=mix(Q.mgz,-.3,k);Q.mdx=mix(Q.mdx,.26,k);Q.mdy=mix(Q.mdy,1.04,k);Q.mdz=mix(Q.mdz,-.3,k)}
const fixes=(Q,k=1)=>{Q.fixe=k}
const metiers={
 martele(Q,n,T){
  const P=1.02,u=cadence(T,P),k=u<.5?ease(u/.5):u<.62?1-((u-.5)/.12)**2:.16*sin(PI*clamp((u-.62)/.2)),hit=u>=.62&&u<.7
  fixes(Q);mainG(Q,-.13,.695,-.36);Q.ogy=-.46;mainD(Q,mix(.012,.27,k),mix(.768,1.17,k),mix(-.318,-.1,k));Q.odx=1.75*k;Q.ody=-.1*k;Q.cgx=-.9;Q.cgy=-.5;Q.cgz=.5;Q.cdx=1;Q.cdy=mix(-.3,.05,k);Q.cdz=.5
  Q.urx=mix(-.2,.05,k);Q.ury=mix(.12,-.14,k);Q.trx=mix(-.24,-.1,k);Q.py=hit?-.02:.012*k;Q.sourcil=-.4;Q.pgz=-.1;Q.pdz=.1;Q.pdx=.05;Q.pgx=-.05
  const c=floor((T-.62*P)/P);if(n.coup===undefined)n.coup=c;if(c>n.coup){n.coup=c;n.frappe?.()}
 },
 regarde(Q,n,T){fixes(Q,.0);mainG(Q,-.02,.98+.02*sin(T*2),-.3);Q.ogx=.5;Q.ogy=-.5+.6*sin(T*1.6);mainD(Q,.27,.6,-.1);Q.trx=-.08;Q.try=.1;Q.trz=.1*sin(T*.9);Q.sourcil=.4},
 essuie(Q,n,T){mainG(Q,-.24,.62,-.16);mainD(Q,.05+.13*sin(T*3.4),1.49,-.29);Q.odx=2.4;coudes(Q,1,.1,0);Q.trx=.12;Q.clin=.8;Q.urx=.06},
 souffle(Q,n,T){const u=sin(T*3.1);mainD(Q,.27,.86-.12*u,-.27);mainG(Q,-.05,.72,-.33);Q.ogx=.1;Q.urx=-.16-.07*u;Q.trx=-.05;Q.brx=-.03*u;Q.odx=-.4},
 balaie(Q,n,T){const u=sin(T*2.7),a=.5*u,b=-.3;fixes(Q,.75);mainD(Q,.13+.1*u,.77,-.3);Q.odz=a;Q.odx=b;const h=.31;mainG(Q,Q.mdx-h*sin(a),Q.mdy+h*cos(a)*cos(b),Q.mdz+h*cos(a)*sin(b)*.9);Q.cgx=-1;Q.cgy=.0;Q.cgz=.2;Q.cdx=1;Q.cdy=-.5;Q.cdz=.6;Q.ury=-.2*u;Q.urx=-.13;Q.trx=-.2;Q.px=.02*u},
 joue(Q,n,T){const b=T*4.6;mainG(Q,-.29+.035*floor(1.5+1.5*sin(T*.9)),1.0-.02*sin(T*.9),-.29);mainD(Q,.07,.78+.035*sin(b*2),-.355);coudes(Q,1,-.4,.2);Q.cdy=-.1;Q.urz=.06*sin(b/2);Q.brz=-.05*sin(b/2);Q.px=.03*sin(b/2);Q.trz=.1*sin(b/2);Q.try=.25*sin(T*.37);Q.trx=.05+.05*sin(b);Q.pdy=.022*max(0,sin(b));Q.bouche=sin(T*.21)>-.3?.25+.4*max(0,sin(b/2))*abs(sin(T*5.3)):.04;Q.sourcil=.3+.4*sin(b/4);Q.clin=sin(T*.31)>.6?.85:Q.clin},
 peche(Q,n,T){mainD(Q,.24,.76+.015*sin(T*1.1),-.27);mainG(Q,.05,.79+.015*sin(T*1.1),-.36);Q.odx=.42+.04*sin(T*1.1)+(cadence(T,9)<.06?.22:0);coudes(Q,.8,-.6,.4);Q.trx=-.16;Q.gy=-.5;Q.urx=-.05},
 garde(Q,n,T){mainD(Q,.33,.9,-.1);Q.cdx=1;Q.cdy=-.4;Q.cdz=.4;mainG(Q,-.24,.6,-.02);Q.urx=.05;Q.trx=.03;Q.px=.012*sin(T*.4);Q.brz=.02*sin(T*.4)},
 armes(Q,n,T){(sin(T*.19+n.graine)>.1?tenues.croises:tenues.hanches)(Q);Q.trx=.04;Q.px=.02*sin(T*.5);Q.sourcil=-.3},
 coud(Q,n,T){const u=cadence(T,1.5),k=u<.45?ease(u/.45):1-ease((u-.45)/.55);mainG(Q,-.09,.8,-.33);mainD(Q,.03+.2*k,.82+.22*k,-.31+.03*k);coudes(Q,1,-.5,.3);Q.ogy=.25;Q.trx=-.26;Q.try=.04+.1*k;Q.gx=.5*k;Q.urx=-.07},
 polit(Q,n,T){const a=T*4.4;mainG(Q,-.10,.66,-.26);Q.ogy=.30*sin(T*.5);mainD(Q,.115+.026*cos(a),.955+.040*sin(a),-.300+.030*cos(a));coudes(Q,1,-.4,.2);Q.trx=-.22;Q.try=.05;Q.trz=.07*sin(T*.7);Q.urx=-.08+.012*sin(a)},
 ecrit(Q,n,T){const u=cadence(T,2.6);mainG(Q,-.17,.76,-.36);mainD(Q,mix(-.08,.14,u),.775+.012*sin(T*22),-.4);coudes(Q,.9,-.4,.5);Q.trx=-.27;Q.try=mix(.08,-.08,u);Q.gx=mix(-.6,.6,u);Q.urx=-.14;Q.clin=max(Q.clin,.25)},
 oiseau(Q,n,T){const h=sin(T*.8);mainG(Q,-.15,1.02+.03*h,-.31);mainD(Q,-.03,.98+.02*sin(T*6),-.35);coudes(Q,.8,-.6,.3);Q.ogx=.12*sin(T*2.3);Q.ogz=.1*sin(T*3.1);Q.try=.22;Q.trx=-.05;Q.trz=.13*sin(T*.9);Q.bouche=sin(T*1.7)>.4?.16:.03;Q.sourcil=.5},
 jongle(Q,n,T){const u=cadence(T,.95),v=u<.62?sin(PI*u/.62):0;mainD(Q,.2,.84-.05*(u>.62?sin(PI*(u-.62)/.38):0),-.34);Q.saut=.62*v;mainG(Q,-.24,.74,-.3);coudes(Q,.8,-.6,.4);Q.trx=-.04+.24*v;Q.gy=v;Q.sourcil=.35;Q.urx=-.03},
 range(Q,n,T){const a=T*1.5;mainG(Q,-.2+.07*sin(a),.8+.05*max(0,sin(a*2)),-.35);mainD(Q,.2+.07*sin(a+1.7),.8+.05*max(0,sin(a*2+2)),-.35);coudes(Q,.9,-.4,.4);Q.trx=-.24;Q.try=.22*sin(a);Q.urx=-.12;Q.ury=.1*sin(a)},
 coupe(Q,n,T){const a=sin(T*6);mainG(Q,-.09,.79,-.37);mainD(Q,.07,.84+.045*a,-.34+.03*a);Q.odx=-.15;coudes(Q,1,-.3,.4);Q.trx=-.26;Q.urx=-.12},
 crie(Q,n,T){mainG(Q,-.13,1.2,-.24);mainD(Q,.34,1.12+.06*sin(T*5),-.24);Q.odx=.4;Q.ody=.5*sin(T*2);coudes(Q,1,-.3,.2);Q.trx=.12;Q.bouche=.45+.4*abs(sin(T*4.3));Q.sourcil=.8;Q.urx=.06},
 accoude(Q,n,T){mainG(Q,-.2,.775,-.35);mainD(Q,.2,.775,-.35);coudes(Q,1,-.2,.3);Q.urx=-.17;Q.trx=.1;Q.try=.5*sin(T*.45);Q.px=.03*sin(T*.3);Q.brz=.04*sin(T*.3)},
 cruche(Q,n,T){const a=T*3.4;mainG(Q,-.13,.82,-.3);Q.ogy=.5*T%tau;mainD(Q,.05,.86+.07*sin(a),-.33);coudes(Q,1,-.4,.3);Q.trx=-.22;Q.urx=-.07},
 bouquet(Q,n,T){const a=T*2;mainG(Q,-.08,.82,-.32);mainD(Q,.06+.06*sin(a),.98+.03*sin(a*1.7),-.34);coudes(Q,.9,-.5,.4);Q.ogy=.4*sin(T*.6);Q.trx=-.2;Q.trz=.1*sin(T*.8);Q.bouche=.04},
 essuieChope(Q,n,T){const a=T*5;mainG(Q,-.07,.86,-.28);mainD(Q,.03+.03*cos(a),.9+.03*sin(a),-.3);coudes(Q,1,-.5,.3);Q.trx=-.05;Q.try=.35*sin(T*.4);Q.trz=.05},
 assisMains(Q,n,T){mainG(Q,-.14,.6,-.26);mainD(Q,.14,.6,-.26);coudes(Q,.8,-.5,.4);Q.urx=-.03;Q.try=.3*onde(n,.31)},
 nourrit(Q,n,T){const u=cadence(T,3.4),k=u<.3?ease(u/.3):u<.42?1-ease((u-.3)/.12):0;mainG(Q,-.1,.68,-.27);mainD(Q,mix(-.03,.3,k),mix(.72,.86,k),mix(-.28,-.38,k));coudes(Q,.8,-.5,.4);Q.trx=-.16;Q.gy=-.6;Q.urx=-.1-.06*k;Q.sourcil=.3},
 somnole(Q,n,T){const u=cadence(T,6.2);tenues.ventre(Q);Q.mgy-=.03;Q.mdy-=.03;Q.trx=u<.86?-.36*ease(u/.8):-.05;Q.trz=.12*ease(u/.8);Q.clin=u<.88?1:0;Q.urx=-.08*ease(u);Q.sourcil=u>.88?1:.1},
 boit(Q,n,T){const u=cadence(T,5.4),k=ease(clamp((u-.55)/.1))-ease(clamp((u-.8)/.12));mainD(Q,mix(.17,.03,k),mix(.8,1.16,k),mix(-.36,-.27,k));Q.odx=.75*k;mainG(Q,-.15,.8,-.34);coudes(Q,1,-.2,.2);Q.trx=.16*k;Q.clin=max(Q.clin,.6*k);Q.try=(1-k)*.25*onde(n,.4)},
 consigne(Q,n,T){metiers.ecrit(Q,n,T);Q.mdy=.815+.012*sin(T*22);Q.mgy=.81;Q.mdz=-.36;Q.mgz=-.33},
 bras(Q,n,T){const q=n.tug||0,M=pastime?.kind==='bras'&&pastime.M,over=M&&pastime.over;fixes(Q);mainG(Q,-.27,.6,-.12);Q.cdx=.3;Q.cdy=-1;Q.cdz=0
  if(M){const e=ease(clamp(pastime.time/.5)),c=cos(n.h),s=sin(n.h),x=M[0]-.02-n.x,z=M[2]-.05-n.z,sx=n.g?.scale.x||1.28,sy=n.g?.scale.y||1.12;mainD(Q,mix(.06,(x*c-z*s)/sx,e),mix(1.12,(M[1]-.01)/sy,e),mix(-.46,(x*s+z*c)/sx,e));Q.urx=-.14-.08*e+(over?0:.014*sin(T*30));Q.ury=(.46+.22*q)*e;Q.urz=.08*q;Q.trx=.10;Q.try=-(.36+.18*q)*e;Q.sourcil=over?q>0?.5:-.2:-.8;Q.bouche=over?q>0?.55:.1:.22+.06*sin(T*5)}
  else{mainD(Q,.06+.2*q,1.12-.05*abs(q),-.46);Q.urx=-.14;Q.ury=-.12*q;Q.trx=.06;Q.sourcil=-.5}},
 puise(Q,n,T){const u=cadence(T,4.2),k=ease(clamp(u/.25))-ease(clamp((u-.62)/.25));fixes(Q,k);mainG(Q,mix(-.27,-.12,k),mix(.56,.66,k),mix(-.06,-.5,k));mainD(Q,mix(.25,.1,k),mix(.62,.72,k),mix(-.1,-.46,k));Q.urx=-.42*k;Q.brx=-.1*k;Q.trx=-.05*k;Q.pdz=.1*k;Q.ogx=-.3*k},
 lave(Q,n,T){const a=sin(T*5.4);fixes(Q,.8);mainG(Q,-.09,.64,-.44-.05*a);mainD(Q,.09,.64,-.44+.07*a);coudes(Q,.9,-.1,.6);Q.urx=-.34+.05*a;Q.trx=-.12;Q.brx=-.06},
 lit(Q,n,T){mainG(Q,-.09,.8,-.3);mainD(Q,.13,.79,-.3);Q.ogx=.62;Q.ogy=0;coudes(Q,.8,-.7,.5);Q.trx=-.24;Q.gx=.7*sin(T*2.2);Q.try=.05*sin(T*2.2);Q.clin=max(Q.clin,.2)},
 contemple(Q,n,T){n.tenue==='berce'?tenues.berce(Q):tenues.dos(Q);Q.trx=.3+.05*onde(n,.4);Q.try=.25*onde(n,.23);Q.sourcil=.5;Q.urx=.09},
 cherche(Q,n,T){mainD(Q,.12,1.45,-.27);Q.cdx=1;Q.cdy=.2;Q.try=.7*sin(T*.9);Q.ury=.25*sin(T*.9);tenues.poche(Q);mainD(Q,.12,1.45,-.27)},
 appelle(Q,n,T){mainG(Q,-.13,1.2,-.24);mainD(Q,.13,1.2,-.24);coudes(Q,1,-.1,.1);Q.trx=.16;Q.bouche=.8*abs(sin(T*3.2));Q.sourcil=.7;Q.urx=.05},
 etire(Q,n,T){const k=sin(PI*cadence(T,3.2));mainG(Q,-.3,mix(.6,1.42,k),.02);mainD(Q,.3,mix(.6,1.42,k),.02);Q.urx=.16*k;Q.trx=.22*k;Q.bouche=.75*k;Q.clin=k;Q.py=.02*k},
 danse(Q,n,T){const a=T*6.4;mainG(Q,-.36,1.0+.18*sin(a),-.12);mainD(Q,.36,1.0-.18*sin(a),-.12);Q.brz=.13*sin(a);Q.urz=-.16*sin(a);Q.px=.05*sin(a);Q.py=.035*abs(cos(a));Q.pgy=.09*max(0,sin(a));Q.pdy=.09*max(0,-sin(a));Q.bouche=.5;Q.trz=.12*sin(a);Q.sourcil=.7},
 cloche(Q,n,T){const a=abs(sin(T*5.2));Q.py=.11*a;Q.pgy=.2;Q.pgz=.14;mainG(Q,-.38,.86+.05*a,0);mainD(Q,.38,.86+.05*a,0);Q.urz=.1;Q.bouche=.4;Q.trx=.05},
 souffleEnfant(Q,n,T){mainG(Q,-.13,.44,-.17);mainD(Q,.13,.44,-.17);coudes(Q,.8,.1,.6);Q.urx=-.45+.05*sin(T*7);Q.trx=.3;Q.bouche=.5+.2*sin(T*7)}}
const coupDeFeu={value:-9},foyer={value:new T.Vector3()};let gerbe=null
quarter='est';works.push(()=>{
 if(R.software)return
 const n=26,P=new Float32Array(n*3),r=dice(5);for(let i=0;i<n;i++){const a=r(tau),v=r(.5,1.9);P.set([sin(a)*v,r(1.1,3.1),cos(a)*v],i*3)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3))
 gerbe=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,userData:{eteint14:()=>{const u=airs.uTime.value-coupDeFeu.value;return u<0||u>.641}},blending:T.AdditiveBlending,uniforms:{uTime:airs.uTime,uCoup:coupDeFeu,uFoyer:foyer,taille:{value:400}},
  vertexShader:'uniform float uTime,uCoup,taille;uniform vec3 uFoyer;varying float k;void main(){float u=uTime-uCoup,d=.34+.3*fract(position.y*7.3);k=u<0.||u>d?0.:1.-u/d;vec3 p=uFoyer+vec3(position.x*u,max(-.62,position.y*u-5.4*u*u),position.z*u);vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=k<=0.?0.:min(16.,(.03+.03*k)*taille/max(.1,-mv.z));}',
  fragmentShader:'varying float k;void main(){float d=length(gl_PointCoord-.5);if(k<=0.||d>.5)discard;gl_FragColor=vec4(mix(vec3(1.,.42,.1),vec3(1.,.95,.7),k),smoothstep(.5,.1,d)*min(1.,k*2.));}'}))
 gerbe.frustumCulled=false;gerbe.renderOrder=5;town.add(gerbe)
})
listeners.push(name=>{if(name==='draw'&&roam.active&&gerbe)gerbe.material.uniforms.taille.value=(R.domElement?.height||800)*.5/Math.tan(camera.fov*PI/360)})
function frappeEnclume(n){
 const f=toTownPoint(n,.013,.69,-.63);foyer.value.set(...f);coupDeFeu.value=airs.uTime.value;const L=n.close;if(L<15&&!roomNow){const q=clamp(1.15-L/15);tone(1240,1180,.24,'triangle',.05*q);tone(2310,2260,.3,'sine',.022*q);foley(3100,900,.06,.09*q)}
}
const toTownPoint=(n,x,y,z)=>[n.x+(x*cos(n.h)+z*sin(n.h))*(n.size||1),ground(n.x,n.z)+(n.haut||0)+y*(n.size||1),n.z+(-x*sin(n.h)+z*cos(n.h))*(n.size||1)]
//@@ modele.js
'use strict'
const modele={N:1024,image:null,pret:false,fins:[],portee:5.6,garde:4}
const etoffes7={torse:['sobre','lacee','miparti','rayeV','rayeH','losange','tabard','pourpoint','galon','etoiles','bure','matelas','fleurs','corsage','boutons','echarpe'],
 bas:['plis','bande','rayeV','devant','etages','brode','semis','rayeH'],manche:['uni','rayeH','creves','maille','revers','rayeV','galon','semis'],
 matiere:['cheveux','paille','feutre','maille','tricot','fourrure','cuir','acier'],petit:['uni','plume','osier','dentelle','carreaux','laine']}
const case7=(genre,nom)=>{const i=max(0,etoffes7[genre].indexOf(nom));return genre==='torse'?[i%4*256,(i>>2)*128,256,128]:genre==='bas'?[i%4*256,512+(i>>2)*128,256,128]:genre==='matiere'?[i*128,768,128,128]:genre==='manche'?[i*128,896,128,64]:[i*64,960,64,64]}
function peintEtoffes7(){
 const N=modele.N,feuille=()=>{const c=document.createElement('canvas');c.width=c.height=N;return c.getContext('2d',{willReadFrequently:true})},O=feuille(),D=feuille(),E=feuille(),r=dice(4107)
 O.fillStyle='#808080';O.fillRect(0,0,N,N);for(const g of [D,E]){g.fillStyle='#000';g.fillRect(0,0,N,N)}
 const noir=a=>`rgba(0,0,0,${a})`,clair=a=>`rgba(255,255,255,${a})`,plein='#fff',oeuf=(g,x,y,a,b,c=plein)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,tau);g.fill()}
 const trait=(g,w,c,...P)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(P[0],P[1]);if(P.length===6)g.quadraticCurveTo(P[2],P[3],P[4],P[5]);else for(let i=2;i<P.length;i+=2)g.lineTo(P[i],P[i+1]);g.stroke()}
 const pli=(w,a,...P)=>{for(let k=3;k>0;k--)trait(O,w*k,noir(a/3),...P);O.save();O.translate(-w*1.6,0);trait(O,w,clair(a*.5),...P);O.restore()}
 const couture=(...P)=>{trait(O,1.6,noir(.42),...P);O.setLineDash([3.4,3]);O.save();O.translate(2.6,1.4);trait(O,1.2,clair(.5),...P);O.restore();O.setLineDash([])}
 const soleil=(g,x,y,s)=>{g.fillStyle=plein;g.beginPath();g.arc(x,y,s*.42,PI,0);g.fill();for(let i=-2;i<=2;i++){g.save();g.translate(x,y);g.rotate(i*.6);g.fillRect(-s*.075,-s*.95,s*.15,s*.4);g.restore()}}
 const etoile=(g,x,y,s)=>{g.fillStyle=plein;g.beginPath();for(let k=0;k<10;k++){const a=k*tau/10,q=k%2?s*.42:s;g[k?'lineTo':'moveTo'](x+q*sin(a),y-q*cos(a))}g.fill()}
 const fleur=(x,y,s)=>{for(let k=0;k<5;k++){const a=k*tau/5;oeuf(D,x+s*.62*sin(a),y-s*.62*cos(a),s*.42,s*.42)}oeuf(D,x,y,s*.3,s*.3,'#000');oeuf(E,x,y,s*.3,s*.3)}
 const dans=(c,fn)=>{const [x,y,w,h]=c;for(const g of [O,D,E]){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.translate(x,y)}fn(w,h);for(const g of [O,D,E])g.restore()}
 const bord=(g,y,h)=>{g.fillStyle=plein;g.fillRect(0,y,256,h)}
 const torses={
  sobre(){couture(60,26,96,34,160,34,196,26);couture(128,0,128,30);for(const y of [9,20])oeuf(E,128,y,3,3);for(const f of [-1,1])couture(128+f*78,8,128+f*72,60,128+f*76,128)},
  lacee(){D.fillStyle=plein;D.beginPath();D.moveTo(108,0);D.lineTo(128,50);D.lineTo(148,0);D.fill();for(let k=0;k<4;k++){const w=15-k*3.6,y=8+k*10;trait(E,2.4,plein,128-w,y,128+w,y+8);trait(E,2.4,plein,128+w,y,128-w,y+8)}couture(105,0,128,55);couture(151,0,128,55)},
  miparti(){D.fillStyle=plein;D.fillRect(128,0,128,128);trait(O,2,noir(.45),128,0,128,128);for(let k=0;k<6;k++)oeuf(E,128,9+k*15,3.8,3.8)},
  rayeV(){D.fillStyle=plein;for(let k=0;k<13;k++)D.fillRect(4+k*20,0,9,128);trait(O,1.6,noir(.4),128,0,128,128)},
  rayeH(){for(let k=0;k<6;k++)bord(D,8+k*21,10);couture(128,0,128,24);for(const y of [6,17])oeuf(E,128,y,3,3)},
  losange(){D.fillStyle=plein;for(let y=-1;y<6;y++)for(let x=-1;x<9;x++){const X=x*32+(y&1)*16,Y=y*26+8;D.beginPath();D.moveTo(X,Y-13);D.lineTo(X+16,Y);D.lineTo(X,Y+13);D.lineTo(X-16,Y);D.fill();oeuf(E,X+16,Y,1.8,1.8)}},
  tabard(){D.fillStyle=plein;D.fillRect(76,0,104,128);for(const x of [76,180])trait(E,5,plein,x,0,x,128);soleil(E,128,60,42);for(const f of [-1,1])pli(2.4,.34,128+f*30,82,128+f*33,128)},
  pourpoint(){for(const f of [-1,1])for(const x of [17,36,58,82])pli(2.2,.42,128+f*x,6,128+f*x*.88,60,128+f*x*.8,94);for(let k=0;k<7;k++){oeuf(O,129.5,10+k*13,4.6,4.6,noir(.4));oeuf(E,128,9+k*13,3.8,3.8)}bord(D,98,30);trait(O,2,noir(.4),0,98,256,98)},
  galon(){E.fillStyle=plein;E.beginPath();E.ellipse(128,-12,84,46,0,0,tau);E.fill();D.beginPath();D.fillStyle=plein;D.ellipse(128,-14,68,36,0,0,tau);D.fill();oeuf(E,128,-14,68,36,'#000');for(let k=0;k<13;k++){const a=.2+k*.229;oeuf(D,128+76*cos(a),-13+41*sin(a),2.8,2.8);oeuf(E,128+76*cos(a),-13+41*sin(a),2.8,2.8,'#000')}for(let k=0;k<5;k++)oeuf(E,128,42+k*12,2.6,2.6)},
  etoiles(){for(let i=0;i<26;i++){const x=(i*61+11)%256,y=6+(i*37)%120;etoile(i%3?D:E,x,y,i%4?4.2:6.4)}couture(128,0,128,92);for(let k=0;k<5;k++)oeuf(E,128,12+k*17,3.4,3.4)},
  bure(){for(const x of [16,44,74,104,152,182,212,240])pli(2.6,.5,x,8,x+3,60,x-3,128);trait(O,2,noir(.4),96,0,128,30,160,0);trait(O,2,noir(.3),104,0,128,24,152,0)},
  matelas(){for(let k=-8;k<20;k++){trait(O,2.2,noir(.4),k*18,0,k*18+128,128);trait(O,2.2,noir(.4),k*18+128,0,k*18,128);O.save();O.translate(-2,-2);trait(O,1.2,clair(.25),k*18,0,k*18+128,128);O.restore()}for(let k=0;k<6;k++)oeuf(E,128,9+k*15,3.4,3.4)},
  fleurs(){for(let i=0;i<20;i++){const x=(i*73+9)%256,y=10+(i*41)%112;fleur(x,y,i%3?6:8)}couture(98,0,128,40,158,0)},
  corsage(){E.fillStyle=plein;E.beginPath();E.moveTo(82,0);E.lineTo(92,26);E.quadraticCurveTo(128,34,164,26);E.lineTo(174,0);E.fill();D.fillStyle=plein;D.beginPath();D.moveTo(106,30);D.lineTo(150,30);D.lineTo(142,96);D.lineTo(114,96);D.fill();for(let k=0;k<6;k++){trait(E,2.4,plein,112+k*.8,36+k*10,144-k*.8,43+k*10);trait(E,2.4,plein,144-k*.8,36+k*10,112+k*.8,43+k*10)}couture(104,30,112,96);couture(152,30,144,96);trait(O,2.4,noir(.36),92,28,128,36,164,28);for(const f of [-1,1])pli(2,.3,128+f*46,34,128+f*34,94)},
  boutons(){D.fillStyle=plein;D.beginPath();D.moveTo(100,0);D.lineTo(156,0);D.lineTo(146,96);D.lineTo(110,96);D.fill();for(const f of [-1,1])for(let k=0;k<5;k++){const x=128+f*(21-k*2.2),y=12+k*18;oeuf(O,x+1.4,y+1.4,4.6,4.6,noir(.42));oeuf(E,x,y,4,4);trait(E,1.4,plein,x,y,128+f*4,y)}couture(97,0,107,96);couture(159,0,149,96)},
  echarpe(){O.strokeStyle=noir(.34);O.lineWidth=40;O.beginPath();O.moveTo(66,-8);O.lineTo(196,112);O.stroke();D.strokeStyle=plein;D.lineWidth=32;D.beginPath();D.moveTo(66,-8);D.lineTo(196,112);D.stroke();for(const f of [-1,1])trait(E,3,plein,66+f*12,-8-f*13,196+f*12,112-f*13);couture(128,0,128,30)}}
 etoffes7.torse.forEach(k=>dans(case7('torse',k),()=>{const q=O.createLinearGradient(0,0,0,128);q.addColorStop(0,noir(.24));q.addColorStop(.16,noir(0));q.addColorStop(.62,noir(0));q.addColorStop(.73,noir(.22));q.addColorStop(1,noir(.1));O.fillStyle=q;O.fillRect(0,0,256,128);if(!['bure','pourpoint','matelas'].includes(k))for(const f of [-1,1]){pli(2.2,.28,128+f*66,16,128+f*52,56,128+f*58,94);pli(1.8,.24,128+f*30,70,128+f*34,96)}torses[k]()}))
 const basques={
  plis(){bord(E,114,14);trait(O,2,noir(.4),0,113,256,113)},bande(){bord(D,86,42);bord(E,82,5);for(let k=0;k<17;k++)oeuf(E,8+k*16,107,3,3)},rayeV(){D.fillStyle=plein;for(let k=0;k<13;k++)D.fillRect(4+k*20,0,9,128);bord(E,118,10)},
  devant(){D.fillStyle=plein;D.fillRect(84,0,88,128);couture(83,0,83,128);couture(173,0,173,128);bord(E,116,12)},etages(){for(let k=0;k<3;k++){const y=34+k*32;O.fillStyle=noir(.32);O.fillRect(0,y,256,4);O.fillStyle=clair(.18);O.fillRect(0,y+4,256,3);if(k%2===0)bord(D,y+4,28);for(let i=0;i<22;i++)trait(O,1.6,noir(.22),i*12,y+5,i*12+2,y+18)}bord(E,122,6)},
  brode(){bord(E,118,10);for(let k=0;k<11;k++){const x=12+k*23.3;E.strokeStyle=plein;E.lineWidth=2.6;E.beginPath();E.arc(x,96,10,PI,0);E.stroke();oeuf(D,x,97,3.4,3.4);oeuf(D,x+11.6,84,2.4,2.4)}trait(E,2.4,plein,0,110,256,110)},
  semis(){for(let i=0;i<34;i++){const x=(i*67+5)%256,y=8+(i*43)%98;etoile(i%3?D:E,x,y,i%4?4.4:7)}bord(E,116,12)},rayeH(){for(let k=0;k<5;k++)bord(D,6+k*26,12);bord(E,120,8)}}
 etoffes7.bas.forEach(k=>dans(case7('bas',k),()=>{const q=O.createLinearGradient(0,0,0,128);q.addColorStop(0,noir(.3));q.addColorStop(.2,noir(0));q.addColorStop(1,noir(.14));O.fillStyle=q;O.fillRect(0,0,256,128);basques[k]()}))
 const manches={uni(){},rayeH(){for(let k=0;k<4;k++)bord(D,4+k*14,7)},creves(){for(let k=0;k<7;k++)oeuf(D,9+k*18.3,14,4,12)},maille(){for(let y=0;y<11;y++)for(let x=0;x<22;x++){O.strokeStyle=noir(.42);O.lineWidth=1.5;O.beginPath();O.arc(x*6+(y%2)*3,y*6,2.6,0,PI);O.stroke()}},revers(){bord(D,38,26);trait(O,2,noir(.4),0,38,128,38)},rayeV(){D.fillStyle=plein;for(let k=0;k<7;k++)D.fillRect(3+k*18.3,0,9,64)},galon(){bord(E,24,8);for(let k=0;k<9;k++)oeuf(D,7+k*14.2,28,2.4,2.4)},semis(){for(let i=0;i<10;i++)etoile(i%3?D:E,(i*41+6)%128,6+(i*19)%46,4)}}
 etoffes7.manche.forEach(k=>dans(case7('manche',k),()=>{const q=O.createLinearGradient(0,0,0,64);q.addColorStop(0,clair(.08));q.addColorStop(1,noir(.18));O.fillStyle=q;O.fillRect(0,0,128,64);if(k!=='maille')for(const x of [14,54,94])pli(1.6,.24,x,26,x+13,32,x+24,28);manches[k]();bord(E,56,8);trait(O,1.6,noir(.4),0,55,128,55)}))
 const mat={
  cheveux(){for(let i=0;i<64;i++){const x=r(-8,136),a=r(-7,7);trait(O,r(2.4,7),r()<.54?noir(r(.04,.13)):clair(r(.03,.1)),x,-4,x+a,60,x-a*.4,134)}const q=O.createLinearGradient(0,0,0,128);q.addColorStop(0,noir(.04));q.addColorStop(.26,clair(.2));q.addColorStop(.46,noir(0));q.addColorStop(1,noir(.26));O.fillStyle=q;O.fillRect(0,0,128,128)},
  paille(){for(let y=0;y<16;y++)for(let x=0;x<16;x++){O.fillStyle=(x+y)%2?noir(.24):clair(.16);O.fillRect(x*8+.6,y*8+.6,6.8,6.8)}},
  feutre(){for(let i=0;i<900;i++){O.fillStyle=r()<.5?noir(.06):clair(.06);O.fillRect(r(128),r(128),r(1,4),r(1,3))}for(let i=0;i<7;i++){const x=r(128);pli(2.6,.2,x,r(10,30),x+r(-14,14),r(50,80),x+r(-20,20),128)}},
  maille(){O.fillStyle=noir(.22);O.fillRect(0,0,128,128);for(let y=-1;y<12;y++)for(let x=-1;x<12;x++){const X=x*11.6+(y&1)*5.8,Y=y*11.6+4;O.lineWidth=2.6;O.strokeStyle=noir(.42);O.beginPath();O.arc(X,Y+1.2,4.6,0,PI);O.stroke();O.strokeStyle=clair(.42);O.beginPath();O.arc(X,Y,4.6,.25,PI-.25);O.stroke()}},
  tricot(){for(let y=0;y<17;y++)for(let x=0;x<13;x++){const X=x*10+2,Y=y*8;trait(O,3,clair(.16),X,Y,X+4,Y+6);trait(O,3,noir(.2),X+8.4,Y,X+4.4,Y+6)}},
  fourrure(){for(let i=0;i<420;i++){const x=r(128),y=r(128),a=r(-3,3);trait(O,r(1.4,3),r()<.5?noir(r(.1,.26)):clair(r(.1,.3)),x,y,x+a,y+r(6,13))}},
  cuir(){for(let i=0;i<500;i++)oeuf(O,r(128),r(128),r(.6,2.4),r(.6,2),r()<.5?noir(.1):clair(.08));for(const y of [7,120]){O.setLineDash([5,4]);trait(O,1.8,clair(.5),0,y,128,y);O.setLineDash([])}},
  acier(){const q=O.createLinearGradient(0,0,0,128);for(const [k,a] of [[0,-.12],[.14,.5],[.26,.16],[.46,-.42],[.58,-.3],[.7,.26],[.8,-.06],[1,-.52]])q.addColorStop(k,a>0?clair(a):noir(-a));O.fillStyle=q;O.fillRect(0,0,128,128);const p=O.createLinearGradient(0,0,128,0);for(const [k,a] of [[0,0],[.2,.2],[.34,0],[.62,-.14],[.8,.12],[1,0]])p.addColorStop(k,a>0?clair(a):noir(-a));O.fillStyle=p;O.fillRect(0,0,128,128)}}
 etoffes7.matiere.forEach(k=>dans(case7('matiere',k),()=>mat[k]()))
 const petits={uni(){},plume(){trait(O,2,clair(.6),32,0,32,64);for(let y=-10;y<70;y+=5)for(const f of [-1,1])trait(O,1.3,noir(.3),32,y+8,32+f*30,y-6)},osier(){for(let y=0;y<9;y++)for(let x=0;x<5;x++){O.fillStyle=(x+y)%2?noir(.38):clair(.2);O.beginPath();O.ellipse(x*14+7,y*7+4,6.6,3.2,0,0,tau);O.fill()}},dentelle(){for(let y=0;y<5;y++)for(let x=0;x<6;x++)oeuf(O,x*12+(y%2)*6,y*13+6,3.2,3.2,noir(.45))},carreaux(){D.fillStyle=plein;for(let y=0;y<4;y++)for(let x=0;x<4;x++)if((x+y)%2)D.fillRect(x*16,y*16,16,16)},laine(){for(let i=0;i<60;i++){const x=r(64),y=r(64),a=r(tau);O.strokeStyle=i%2?noir(.24):clair(.26);O.lineWidth=2;O.beginPath();O.arc(x,y,r(3,6),a,a+3);O.stroke()}}}
 etoffes7.petit.forEach(k=>dans(case7('petit',k),()=>petits[k]()))
 const s=modele.image.image.data,L=[O,D,E].map(g=>g.getImageData(0,0,N,N).data);for(let i=0;i<s.length;i+=4){s[i]=L[0][i];s[i+1]=L[1][i];s[i+2]=L[2][i];s[i+3]=255}modele.image.needsUpdate=true;modele.pret=true
}
function imageEtoffes7(){
 if(modele.image)return modele.image
 const N=modele.N,t=modele.image=new T.DataTexture(new Uint8Array(N*N*4),N,N,T.RGBAFormat,T.UnsignedByteType);for(let i=0;i<N*N;i++){t.image.data[i*4]=128;t.image.data[i*4+3]=255}
 t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=min(4,R.capabilities.getMaxAnisotropy?.()||1);t.needsUpdate=true
 if(typeof document.createElement==='function'&&typeof setTimeout==='function')setTimeout(()=>{try{peintEtoffes7()}catch(e){ }},60);return t
}
function matiereHabit7(u){
 const m=matiereVivante(u);if(!layered)return m
 const base=m.onBeforeCompile,im={uEtoffe:{value:imageEtoffes7()}};m.customProgramCacheKey=()=>'heaumebourg-habit'
 m.onBeforeCompile=s=>{base(s);Object.assign(s.uniforms,im)
  s.vertexShader=s.vertexShader.replace('attribute vec3 uvw;','attribute vec3 uvw;attribute vec4 et;attribute vec4 d2,d3;varying vec4 vEt;varying vec3 vD2,vD3;').replace('vec3 transformed=vivant(position);','vec3 transformed=vivant(position);vEt=vec4(et.xyz,et.w*2.);vD2=d2.rgb*d2.rgb;vD3=d3.rgb*d3.rgb;')
  s.fragmentShader=s.fragmentShader.replace('uniform float uFondu;','uniform float uFondu;uniform sampler2D uEtoffe;varying vec4 vEt;varying vec3 vD2,vD3;vec2 pente7=vec2(0.);').replace('#include <color_fragment>',`#include <color_fragment>
   vec2 gx7=dFdx(vEt.xy),gy7=dFdy(vEt.xy);if(vEt.x>.001){vec3 k7=textureGrad(uEtoffe,vEt.xy,gx7,gy7).rgb;vec2 w7=clamp(fwidth(k7.gb)*.75,.03,.5),n7=smoothstep(vec2(.5)-w7,vec2(.5)+w7,k7.gb);
    diffuseColor.rgb=mix(mix(diffuseColor.rgb,vD2*vEt.w,n7.x),vD3*vEt.w,n7.y)*(.16+1.68*k7.r);
    float e7=max(1.,1.4/(1024.*max(length(gx7),length(gy7))+1e-6)),h7=k7.r+.05*(k7.g+k7.b);vec3 a7=textureGrad(uEtoffe,vEt.xy+gx7*e7,gx7,gy7).rgb,b7=textureGrad(uEtoffe,vEt.xy+gy7*e7,gx7,gy7).rgb;
    pente7=vec2(a7.r+.05*(a7.g+a7.b)-h7,b7.r+.05*(b7.g+b7.b)-h7)/e7;}`)
   .replace('vec2(dFdx(weave.a),dFdy(weave.a))','(vec2(dFdx(weave.a),dFdy(weave.a))+pente7*.5)').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n lustre=max(lustre,vEt.z);');if(typeof minois19==='object')minois19.teindre(s)}
 return m
}
const lin7=c=>{tmpColor.setHex(c);return [tmpColor.r,tmpColor.g,tmpColor.b]},cr7=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t)
const lisse7=(P,k)=>{const n=P.length,o=[];for(let i=0;i<n-1;i++)for(let j=0;j<k;j++){const t=j/k;o.push(P[i].map((_,q)=>cr7(P[max(0,i-1)][q],P[i][q],P[i+1][q],P[min(n-1,i+2)][q],t)))}o.push(P[n-1].slice());return o}
const courbe7=P=>y=>{let i=0;while(i<P.length-2&&y>P[i+1][0])i++;const a=P[i],b=P[i+1],t=clamp((y-a[0])/(b[0]-a[0]||1));return cr7(P[max(0,i-1)][1],a[1],b[1],P[min(P.length-1,i+2)][1],t)}
const chemin7=P=>u=>{const s=clamp(u)*(P.length-1),i=min(P.length-2,floor(s)),t=s-i;return [0,1,2].map(q=>cr7(P[max(0,i-1)][q],P[i][q],P[i+1][q],P[min(P.length-1,i+2)][q],t))}
class Couturier extends Tailleur{
 constructor(fin){super();this.fin=fin;this.tissu=null;this.gloss=0;this.aplat=false;this.genre=0}
 sets(){return [...super.sets(),['E',4],['D2',3],['D3',3],['G',1]]}
 coupe(c,c2=0xffffff,c3=c2,uv=null,gloss=0){this.tissu=c?{c,uv,a:lin7(c2).map(sqrt),b:lin7(c3).map(sqrt)}:null;this.gloss=c?gloss:0;return this}
 brille(g=0){this.gloss=g;return this}
 vert(x,y,z,nx,ny,nz,u,v,l,sw=0,g=0,k=1){
  const n=super.vert(x,y,z,nx,ny,nz,u,v,l===4?0:l,sw,g,k),q=this.tissu,i=n*4,j=n*3
  if(q){const [U,V]=q.uv?q.uv(x,y,z,u,v):[u,v],[X,Y,W,H]=q.c;this.E[i]=(X+W*clamp(U,.015,.985))/1024;this.E[i+1]=(Y+H*(1-clamp(V,.02,.98)))/1024;for(let e=0;e<3;e++){this.D2[j+e]=q.a[e];this.D3[j+e]=q.b[e]}}else this.E[i]=this.E[i+1]=0
  this.E[i+2]=l===4?max(.5,this.gloss):this.gloss;this.E[i+3]=clamp(k*.5);if((this.G[n]=this.genre)){this.E[i]=this.E[i+1]=.5;this.E[i+2]=0;for(let e=0;e<3;e++)this.D2[j+e]=this.D3[j+e]=0}return n
 }
 geometry(){const g=super.geometry();if(layered){const n=this.n,e=new Uint16Array(n*4),a=new Uint8Array(n*4),b=new Uint8Array(n*4);for(let i=0;i<n*4;i++)e[i]=clamp(this.E[i])*65535+.5;for(let i=0;i<n;i++)for(let k=0;k<3;k++){a[i*4+k]=clamp(this.D2[i*3+k])*255+.5;b[i*4+k]=clamp(this.D3[i*3+k])*255+.5}for(let i=0;i<n;i++)a[i*4+3]=this.G[i];g.setAttribute('et',new T.BufferAttribute(e,4,true));g.setAttribute('d2',new T.BufferAttribute(a,4,true));g.setAttribute('d3',new T.BufferAttribute(b,4,true))}return g}
 tours(n){return this.fin?min(26,Math.round(n<7?n+1:n*1.22)):max(4,Math.round(n*.6))}
 lathe(x,y,z,p,c,l=0,n=14,o={}){if(o.rx||o.ry||o.rz)return super.lathe(x,y,z,p,c,l,n,o);return super.lathe(x,y,z,this.fin&&p.length>2&&!o.net?lisse7(p,p.length>5?2:3):p,c,l,this.tours(n),o)}
 ball(x,y,z,a,b,d,c,l=0,n=12,o={}){if(o.rx||o.ry||o.rz)return super.ball(x,y,z,a,b,d,c,l,n,o);return super.ball(x,y,z,a,b,d,c,l,this.tours(n),o)}
 disc(x,y,z,r,c,l=0,n=16,...o){return super.disc(x,y,z,r,c,l,this.tours(n),...o)}
 strand(P,rad,c,l=0,n=8,{flat=1,sway=0,glow=0,shade=0,radial=false,brut=false}={}){
  const K0=P.length,f=typeof rad==='function'?rad:u=>{const s=u*(K0-1),i=min(K0-2,floor(s));return mix(rad[i],rad[i+1],s-i)};if(this.fin&&K0>2&&!brut)P=lisse7(P,K0>9?1:2)
  if(!brut)n=this.fin?this.tours(n):max(3,Math.round(n*.6));const K=P.length,first=this.n;this.color(c);let sx=0,sy=0,sz=0,run=0;const bouts=[]
  for(let i=0;i<K;i++){
   const p=P[i],q=P[min(K-1,i+1)],o=P[max(0,i-1)];let tx=q[0]-o[0],ty=q[1]-o[1],tz=q[2]-o[2];const L=hypot(tx,ty,tz)||1;tx/=L;ty/=L;tz/=L
   if(radial){const e=hypot(p[0],p[2])||1,rx=p[0]/e,rz=p[2]/e,ax=ty*rz,ay=tz*rx-tx*rz,az=-ty*rx,k=i&&ax*sx+ay*sy+az*sz<0?-1:1;sx=ax*k;sy=ay*k;sz=az*k}else if(!i)abs(tx)<.75?sx=1:sy=1
   const dot=sx*tx+sy*ty+sz*tz;sx-=dot*tx;sy-=dot*ty;sz-=dot*tz;let S=hypot(sx,sy,sz);if(S<1e-5){sx=ty;sy=-tx;sz=0;S=hypot(sx,sy)||1}sx/=S;sy/=S;sz/=S;const nx=ty*sz-tz*sy,ny=tz*sx-tx*sz,nz=tx*sy-ty*sx;if(i)run+=hypot(p[0]-o[0],p[1]-o[1],p[2]-o[2])
   const w=i/(K-1),r=f(w);if(!i||i===K-1)bouts.push([p,i?1:-1,tx,ty,tz,r,first+i*(n+1)])
   for(let j=0;j<=n;j++){const a=j/n*tau,u=cos(a),v=sin(a),A=r*flat*u,B=r*v;this.vert(p[0]+sx*A+nx*B,p[1]+sy*A+ny*B,p[2]+sz*A+nz*B,sx*u/flat+nx*v,sy*u/flat+ny*v,sz*u/flat+nz*v,this.tissu?j/n:l===3?run:a*r,this.tissu?w:l===3?a*r:run,l,sway*w,glow,1-shade*(.5-.5*cos(a*3))*(i?1:.6))}
  }
  for(let i=0;i<K-1;i++)for(let j=0;j<n;j++){const a=first+i*(n+1)+j,b=a+n+1;this.tri(a,a+1,b);this.tri(a+1,b+1,b)}
  for(const [p,e,tx,ty,tz,r,a] of bouts)if(r>.006){const m=this.vert(p[0]+tx*e*r*.3,p[1]+ty*e*r*.3,p[2]+tz*e*r*.3,tx*e,ty*e,tz*e,.5,e>0?1:0,l,0,glow,.9);for(let j=0;j<n;j++)e>0?this.tri(m,a+j,a+j+1):this.tri(m,a+j+1,a+j)}
  return this
 }
 sheet(P,c,l=0,o={}){
  if(!this.fin||P.length!==4||this.aplat||P.some(p=>p[3])||o.glow)return super.sheet(P,c,l,o)
  const [a,b,d,e]=P,L=min(hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),hypot(e[0]-a[0],e[1]-a[1],e[2]-a[2]));if(L<.05)return super.sheet(P,c,l,o)
  const N=[(b[1]-a[1])*(e[2]-a[2])-(b[2]-a[2])*(e[1]-a[1]),(b[2]-a[2])*(e[0]-a[0])-(b[0]-a[0])*(e[2]-a[2]),(b[0]-a[0])*(e[1]-a[1])-(b[1]-a[1])*(e[0]-a[0])],m=hypot(...N)||1,h=.07*L
  const f=(u,v)=>{const q=h*(1-(2*u-1)**4)*(1-(2*v-1)**4)/m;return [0,1,2].map(i=>mix(mix(a[i],b[i],u),mix(e[i],d[i],u),v)+N[i]*q)};this.nappe(f,4,4,c,l,{double:!o.single});return this
 }
 drap17(fn,nu,nv,c,{ep=.012,jonc=.011,bords='v0u1v1u0',tour=false,envers=null,ourlet=null,peint=null,l=9,sens=1,vers=null,dos=tour?.5:1,ombre=.7,fil=1,loin=null}={}){
  if(vers){let q=0;for(const [u,v] of [[.3,.5],[.5,.5],[.7,.5],[.5,.3],[.5,.7]]){const a=fn(u+.04,v),b=fn(u-.04,v),d=fn(u,v+.04),e=fn(u,v-.04),x=[0,1,2].map(i=>a[i]-b[i]),y=[0,1,2].map(i=>d[i]-e[i]);q+=(x[1]*y[2]-x[2]*y[1])*vers[0]+(x[2]*y[0]-x[0]*y[2])*vers[1]+(x[0]*y[1]-x[1]*y[0])*vers[2]}sens=q<0?-1:1}
  if(!this.fin){const [a,b]=loin||[max(2,Math.round(nu*(tour?.4:.34))),max(1,Math.round(nv*.4))];return this.nappe(fn,a,b,c,l,{double:dos>0,tour,sens,peint})}
  const w=nu+1,G=[],N=[],at=(i,j)=>G[j*w+i],ec=(p,q)=>[p[0]-q[0],p[1]-q[1],p[2]-q[2]],vec=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],un=a=>{const m=hypot(...a)||1;return a.map(x=>x/m)};for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)G.push(fn(i/nu,j/nv))
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const n=vec(ec(at(i<nu?i+1:tour?1:nu,j),at(i?i-1:tour?nu-1:0,j)),ec(at(i,min(nv,j+1)),at(i,max(0,j-1))));N.push(hypot(...n)<1e-7?null:un(n).map(x=>x*sens))}
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)if(!N[j*w+i]){let q=null;for(let r=1;r<=max(nu,nv)&&!q;r++)for(const [a,b] of [[i-r,j],[i+r,j],[i,j-r],[i,j+r]])if(a>=0&&a<=nu&&b>=0&&b<=nv&&N[b*w+a]){q=N[b*w+a];break}N[j*w+i]=q||[0,1,0]}
  const long=(a,b,n)=>{let q=0;for(let k=0;k<n;k++)q+=hypot(...ec(a(k),b(k)));return q},Lu=long(k=>at(k+1,nv>>1),k=>at(k,nv>>1),nu),Lv=long(k=>at(nu>>1,k+1),k=>at(nu>>1,k),nv)
  for(const f of dos?[1,-1]:[1]){this.color(f>0?c:envers??c);const a0=this.n,pas=(m,k)=>{const q=f>0?m:max(1,Math.round(m*k));return [...Array(q+1).keys()].map(i=>Math.round(i*m/q))},I=pas(nu,dos),J=pas(nv,dos),t=I.length;for(const j of J)for(const i of I){const p=at(i,j),n=N[j*w+i],e=f*ep/2;if(peint&&(f>0||envers===null)){const q=peint(i/nu,j/nv,p[0],p[1],p[2]);this.r=q[0];this.g=q[1];this.b=q[2]}this.vert(p[0]+n[0]*e,p[1]+n[1]*e,p[2]+n[2]*e,n[0]*f,n[1]*f,n[2]*f,this.tissu?i/nu:i/nu*Lu*fil,this.tissu?j/nv:j/nv*Lv*fil,l,0,0,(p[3]??1)*(f<0?ombre:1))}
   for(let j=0;j<J.length-1;j++)for(let i=0;i<t-1;i++){const a=a0+j*t+i,b=a+t;if(sens*f>0){this.tri(a,a+1,b);this.tri(a+1,b+1,b)}else{this.tri(a,b,a+1);this.tri(a+1,b,b+1)}}}
  const cote={v0:[...Array(w).keys()].map(i=>[i,0,0,-1]),u1:[...Array(nv+1).keys()].map(j=>[nu,j,1,0]),v1:[...Array(w).keys()].map(i=>[nu-i,nv,0,1]),u0:[...Array(nv+1).keys()].map(j=>[0,nv-j,-1,0])},suite=[];let trait=null
  for(const k of tour?['v0','v1']:['v0','u1','v1','u0']){if(!bords.includes(k)){trait=null;continue}if(!trait||tour)suite.push(trait=[]);let L=cote[k].map(q=>q.slice());if(tour)L.pop();else if(hypot(...ec(at(...L[0]),at(...L.at(-1))))<jonc/2&&trait.length)L=[L[L.length>>1]];
   if(trait.length){const d=L.shift(),z=trait.at(-1);z[2]+=d[2];z[3]+=d[3]}trait.push(...L)}
  const boucle=!tour&&suite.length===1&&bords.length===8;if(boucle){const L=suite[0],d=L.pop();L[0][2]+=d[2];L[0][3]+=d[3]}else if(!tour&&suite.length>1&&bords.startsWith('v0')&&bords.includes('u0')){const z=suite.pop(),d=suite[0].shift();z.at(-1)[2]+=d[2];z.at(-1)[3]+=d[3];suite[0].unshift(...z)}
  this.color(ourlet??c);const A=[1,.36,-.36,-1].map(q=>q*(PI-Math.asin(min(.98,ep/2/jonc))));const tissu=this.tissu;this.tissu=null
  for(const L of suite){const n=L.length,ferme=boucle||tour,a0=this.n;let run=0;for(let k=0;k<=(ferme?n:n-1);k++){const [i,j,a,b]=L[k%n],p=at(i,j),m=N[j*w+i],du=a?ec(at(i,j),at(i-a,j)):[0,0,0],dv=b?ec(at(i,j),at(i,j-b)):[0,0,0],q=ec(at(...L[(k+1)%n].slice(0,2)),at(...L[(k+n-1)%n].slice(0,2)));if(k)run+=hypot(...ec(p,at(...L[k-1].slice(0,2))))
    let t=un([0,1,2].map(e=>(hypot(...du)?un(du)[e]:0)+(hypot(...dv)?un(dv)[e]:0)));const o=un(q),z=t[0]*o[0]+t[1]*o[1]+t[2]*o[2];if(!(a&&b))t=un(t.map((x,e)=>x-o[e]*z));const y=t[0]*m[0]+t[1]*m[1]+t[2]*m[2];t=un(t.map((x,e)=>x-m[e]*y));for(const h of A){const cs=cos(h),sn=sin(h);this.vert(p[0]+(t[0]*cs+m[0]*sn)*jonc,p[1]+(t[1]*cs+m[1]*sn)*jonc,p[2]+(t[2]*cs+m[2]*sn)*jonc,t[0]*cs+m[0]*sn,t[1]*cs+m[1]*sn,t[2]*cs+m[2]*sn,h*jonc,run,l,0,0,(p[3]??1)*(1.04+.06*sn))}}
   const K=ferme?n:n-1,g=A.length;let vol=0;const t0=this.idx.length;for(let k=0;k<K;k++)for(let h=0;h<g-1;h++){const a=a0+k*g+h,b=a+g;this.tri(a,b,a+1);this.tri(a+1,b,b+1)}
   {const P=this.P,M=this.N,I=this.idx;for(let k=t0;k<I.length;k+=3){const a=I[k]*3,b=I[k+1]*3,d=I[k+2]*3,x=vec([P[b]-P[a],P[b+1]-P[a+1],P[b+2]-P[a+2]],[P[d]-P[a],P[d+1]-P[a+1],P[d+2]-P[a+2]]);vol+=x[0]*M[a]+x[1]*M[a+1]+x[2]*M[a+2]}if(vol<0)for(let k=t0;k<I.length;k+=3){const q=I[k+1];I[k+1]=I[k+2];I[k+2]=q}}}
  this.tissu=tissu;return this
 }
 meche17(P,L,c,{e=L*.62,racine=.55,ventre=.36,file=1.5,n=8,c2=null,dehors=null,pas=2,bout=.0,creux=.62,ton=1}={}){
  const K0=P.length;if(this.fin)P=lisse7(P,pas);else{n=max(4,Math.round(n*.5));if(K0>3)P=P.filter((_,i)=>i%2===0||i===K0-1)}
  const K=P.length,a0=this.n,A=lin7(c),B=lin7(c2??c),un=a=>{const m=hypot(...a)||1;return a.map(x=>x/m)};this.color(c)
  for(let i=0;i<K;i++){const u=i/(K-1),p=P[i],T=un([0,1,2].map(q=>P[min(K-1,i+1)][q]-P[max(0,i-1)][q]));let O=dehors?dehors(p,u):[p[0],p[1]-Y7,p[2]];const d=O[0]*T[0]+O[1]*T[1]+O[2]*T[2];O=un(O.map((x,q)=>x-T[q]*d));const W=[T[1]*O[2]-T[2]*O[1],T[2]*O[0]-T[0]*O[2],T[0]*O[1]-T[1]*O[0]]
   const f=(racine+(1-racine)*sin(PI/2*min(1,u/ventre)))*max(bout,1-max(0,(u-ventre)/(1-ventre))**file),clair=(.74+.26*ease(u/.3))*ton,touche=c2===null?0:ease((u-.08)/.2)*(1-ease((u-.72)/.24))
   for(let j=0;j<=n;j++){const a=j/n*tau,x=cos(a),y=sin(a),h=e*(y>0?1:.55),q=max(0,1-abs(a-PI/2)/.72)*touche;this.r=mix(A[0],B[0],q);this.g=mix(A[1],B[1],q);this.b=mix(A[2],B[2],q)
    this.vert(p[0]+(W[0]*x*L+O[0]*y*h)*f,p[1]+(W[1]*x*L+O[1]*y*h)*f,p[2]+(W[2]*x*L+O[2]*y*h)*f,W[0]*x/L+O[0]*y/h,W[1]*x/L+O[1]*y/h,W[2]*x/L+O[2]*y/h,a*L,u*.3,0,0,0,clair*(y<-.1?creux:mix(.8,1.06,max(0,y))))}}
  const t0=this.idx.length;for(let i=0;i<K-1;i++)for(let j=0;j<n;j++){const a=a0+i*(n+1)+j,b=a+n+1;this.tri(a,a+1,b);this.tri(a+1,b+1,b)}
  {const D=(a,b,d)=>{const M=this.P,x=[M[b*3]-M[a*3],M[b*3+1]-M[a*3+1],M[b*3+2]-M[a*3+2]],y=[M[d*3]-M[a*3],M[d*3+1]-M[a*3+1],M[d*3+2]-M[a*3+2]];return (x[1]*y[2]-x[2]*y[1])*this.N[a*3]+(x[2]*y[0]-x[0]*y[2])*this.N[a*3+1]+(x[0]*y[1]-x[1]*y[0])*this.N[a*3+2]},I=this.idx,m=t0+floor((K-1)*.4)*n*6;let s=0;for(let k=m;k<m+n*6;k+=3)s+=D(I[k],I[k+1],I[k+2]);if(s<0)for(let k=t0;k<I.length;k+=3){const q=I[k+1];I[k+1]=I[k+2];I[k+2]=q}}
  return this
 }
 nappe(fn,nu,nv,c,l=0,{tour=false,pole=null,pole2=null,sens=1,double=false,glow=0,sway=0,mu=.5,mv=.5,peint=null}={}){
  nu=Math.round(nu);const w=nu+1,G=new Float32Array(w*(nv+1)*4);for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const p=fn(i/nu,j/nv),o=(j*w+i)*4;G[o]=p[0];G[o+1]=p[1];G[o+2]=p[2];G[o+3]=p[3]??1}
  this.color(c);const at=(i,j,k)=>G[(j*w+i)*4+k],faces=double?[1,-1]:[1]
  for(const f of faces){const first=this.n;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
    const i0=i?i-1:tour?nu-1:0,i1=i<nu?i+1:tour?1:nu,j0=max(0,j-1),j1=min(nv,j+1),ux=at(i1,j,0)-at(i0,j,0),uy=at(i1,j,1)-at(i0,j,1),uz=at(i1,j,2)-at(i0,j,2),vx=at(i,j1,0)-at(i,j0,0),vy=at(i,j1,1)-at(i,j0,1),vz=at(i,j1,2)-at(i,j0,2)
    let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;if(nx*nx+ny*ny+nz*nz<1e-14){const q=(j<nv/2?pole:pole2)||pole||[0,1,0];nx=q[0]*sens;ny=q[1]*sens;nz=q[2]*sens}
    if(peint){const q=peint(i/nu,j/nv,at(i,j,0),at(i,j,1),at(i,j,2));this.r=q[0];this.g=q[1];this.b=q[2]}
    this.vert(at(i,j,0),at(i,j,1),at(i,j,2),nx*sens*f,ny*sens*f,nz*sens*f,this.tissu?i/nu:i/nu*mu,this.tissu?j/nv:j/nv*mv,l,sway*(1-j/nv),glow,at(i,j,3)*(f<0?.72:1))}
   for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=first+j*w+i,b=a+w;if(sens*f>0){this.tri(a,a+1,b);this.tri(a+1,b+1,b)}else{this.tri(a,b,a+1);this.tri(a+1,b,b+1)}}}
  return this
 }
}
Object.assign(Mason.prototype,{nappe:Couturier.prototype.nappe,drap17:Couturier.prototype.drap17,coupe(){return this},brille(){return this}})
let peau19=null
const Y7=1.34,exp7=q=>Math.exp(-q),face7=(x,y,e=0)=>peau19?peau19(x,y-Y7,e):-.262*sqrt(max(.02,1-(x/.268)**2-((y-Y7)/.282)**2))-e, sur7=(P,e=.004)=>P.map(([x,y])=>[x,y,face7(x,y,e)])
const mel7=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k)]
function tete7(M,o,s){
 const P=M.fin,base=lin7(mixColor(s,0xffffff,.03)),rose=lin7(o.blush!==undefined?mixColor(s,o.blush,.62):mixColor(s,0xe0523c,.42)),creux=lin7(mixColor(s,0x7a2f22,.38)),jeune=(o.crane||1)>1.03,front=o.front??.16,fard=o.fard??(o.robe!==undefined?.62:.42)
 M.coupe();M.lathe(0,1.0,0,[[.085,0],[.074,.03],[.07,.12]],mixColor(s,0x7a2f22,.14),0,12)
 M.nappe((u,v)=>{const q=2*u-1,h=PI*(.56*q+.44*q*q*q),a=PI*v,S=sin(a),X=S*sin(h),Y=cos(a),Z=-S*cos(h),joue=exp7((abs(h)-.72)**2/.16+(a-1.86)**2/.11),ment=exp7(h*h/.12+(a-2.4)**2/.07),m=1+(jeune?.045:.022)*joue+.02*ment;return [.268*X*m,Y7+.282*Y*(1+.012*ment),.262*Z*m]},P?32:17,P?20:10,s,0,{tour:true,pole:[0,1,0],pole2:[0,-1,0],peint:(u,v,x,y,z)=>{
  let c=base;if(z<.02){const Yy=y-Y7,j=exp7(((abs(x)-.15)/.058)**2+((Yy+.07)/.046)**2),n=exp7((x/.055)**2+((Yy+.045)/.05)**2);c=mel7(c,rose,clamp(fard*j+.26*n+.12*exp7((x/.07)**2+((Yy+.2)/.05)**2)));c=mel7(c,creux,.34*ease((Yy-front)/.06)*(z<-.05?1:.6))}return y<Y7-.2?mel7(c,creux,.34*ease((Y7-.2-y)/.07)):c}})
 if(o.oreilles!==false)for(const f of [-1,1]){M.ball(f*.268,Y7-.015,.012,.04,.064,.047,s,0,8);if(P)M.ball(f*.288,Y7-.012,-.004,.02,.04,.028,mixColor(s,0xb0402e,.4),0,6)}
 const nez=o.nez||[.036,.036,.045];M.ball(0,Y7-.045,-.268+(.045-nez[2])*.5,...nez,mixColor(s,0xe0604a,.2),0,10);if(P)M.ball(-.01,Y7-.045+nez[1]*.42,-.268-nez[2]*.62,.009,.007,.005,mixColor(s,0xffffff,.55),0,5)
 const b=o.bouche||{},w=b.w??(o.robe!==undefined?.046:.054),lv=b.c??(o.robe!==undefined?0xb03a38:mixColor(s,0x6e2420,.72)),dy=b.dy??.014,yb=Y7-.127+(b.y||0),bi=b.biais||0,arc=(k,e)=>[-1,-.5,0,.5,1].map(q=>{const y=yb-dy*(1-q*q)*k+bi*q*.012;return [q*w,y,face7(q*w,y,e)]})
 if((o.robe!==undefined&&b.levres!==false)||b.levres){M.strand(arc(1.5,.0),u=>.0025+.0115*sin(PI*clamp(u,.02,.98)),lv,0,6,{flat:.7});if(P)M.strand(arc(.55,.006),u=>.001+.0042*sin(PI*clamp(u,.02,.98)),mixColor(lv,0x2a0a0a,.5),0,4)}else M.strand(arc(1,.002),u=>.0032+.0045*sin(PI*clamp(u,.02,.98)),lv,0,5)
 if(P)for(const f of [-1,1])M.ball(f*(w+.007),yb+.002+bi*f*.012,face7(w+.007,yb,-.002),.006,.009,.004,mixColor(s,0x8a3524,.5),0,5)
}
function regard7(M,o,s,hair,dur){
 const P=M.fin,fille=o.robe!==undefined||o.cils,vieux=o.vieux,eye=o.eye??0x21130f,iris=o.iris??0x7a4a2a,brow=o.brow??mixColor(hair,0x1c100c,.35),fr=o.frown??-.14,e=o.oeil||1
 dur('bouche');M.ball(0,Y7-.13,-.24,.052,.044,.022,0x5e1518,0,10);M.ball(0,Y7-.11,-.254,.038,.013,.012,0xfffaf0,0,6);if(P)M.ball(0,Y7-.152,-.25,.03,.018,.016,0xd2635a,0,6)
 dur('sourcils');for(const f of [-1,1]){const y=Y7+.098+(o.haut7||0),g=o.gros??(fille?.0075:.0135);M.strand(sur7([[f*.056,y-.004-fr*.05],[f*.098,y+.013],[f*.142,y+.002+fr*.03]],.006),u=>g*(.16+1.28*sin(PI*mix(.07,.97,u))**.75),brow,0,8,{flat:1.35})}
 dur('yeux');for(const f of [-1,1]){M.brille(.5);M.ball(f*.1,Y7+.02,-.2345,.0345*e,.0485*e,.026,eye,0,11);if(P){M.brille(.2);const g=o.prunelle||1;M.ball(f*.1,Y7+.0045+.004*(g-1),-.2395,.0225*e*g,.026*e*g,.0238+.007*(g-1),iris,0,9)}M.brille(0);M.ball(f*.1-.0115,Y7+.038,-.2585,.0128,.0148,.0065,0xffffff,0,6,{glow:-.35});if(P)M.ball(f*.1+.0115,Y7+.001,-.2595,.0058,.0066,.004,0xffffff,0,5,{glow:-.2})}
 for(const f of [-1,1]){const y=Y7+.02,l=fille?1:.72;M.strand([[f*(.1-.026*e),y+.038*e,-.25],[f*.108,y+.055*e,-.252],[f*(.1+.033*e),y+.032*e,-.236],...fille?[[f*(.1+.053*e),y+.044*e,-.222]]:[]],u=>.0068*l*(1-.62*abs(2*u-.9)),0x1d0f0c,0,4)}
 dur('tete');if(P)for(const f of [-1,1])M.strand(sur7([[f*.062,Y7+.072],[f*.104,Y7+.089],[f*.146,Y7+.068]],-.001),u=>.0045*sin(PI*clamp(u,.05,.95)),mixColor(s,0x7a3020,.42),0,4)
 if(vieux&&P){const c=mixColor(s,0x7a3020,.4);for(const f of [-1,1]){for(const k of [0,1])M.strand(sur7([[f*.158,Y7+.03-.024*k],[f*.196,Y7+.036-.052*k]],-.001),()=>.0038,c,0,4);M.strand(sur7([[f*.06,Y7-.06],[f*.086,Y7-.1],[f*.082,Y7-.135]],-.001),()=>.0036,c,0,4)}for(const k of [0,1])M.strand(sur7([[-.06,Y7+.14+.026*k],[0,Y7+.146+.026*k],[.06,Y7+.14+.026*k]],-.001),()=>.0034,c,0,4)}
 if(o.rousseur&&P){const r=dice(o.rousseur);for(let i=0;i<18;i++){const x=r(-.15,.15),y=Y7-.045+r(-.03,.034);M.ball(x,y,face7(x,y,-.003),.0055,.0055,.004,mixColor(s,0x8a4420,.5),0,3)}}
}
const zig7=x=>abs(((x%2)+2)%2-1),poil7=(M,c,k=6)=>M.coupe(case7('matiere','cheveux'),0,0,(x,y,z,u,v)=>[.08+.84*zig7(u*k),1-v],.12)
const bas7=(front,cote,nuque)=>h=>h<90?mix(front,cote,ease((h-16)/62)):mix(cote,nuque,ease((h-90)/62)),meche1=(n,q)=>{const s=n*q,f=s-floor(s);return [sqrt(max(0,1-(2*f-1)**2)),1-abs(2*f-1),floor(s)]}
function coque7(M,c,{bas=bas7(68,98,118),haut=0,n=17,creux=.06,pointe=11,k=1.075,rx=.24,rz=0,vrille=.35,vol=null,ep=.97,ombre=.34,c2=null,y=Y7,masque=null,etoffe=null}={}){
 const P=M.fin,nu=P?min(84,n*4):max(12,Math.round(n*1.2)),nv=P?9:4,cx=cos(rx),sx=sin(rx),cz=cos(rz),sz=sin(rz),D=PI/180,A=lin7(c),B=c2===null?null:lin7(c2);if(etoffe===null)poil7(M,c);else if(etoffe)etoffe()
 const meche=(h,v)=>meche1(1,n*(h+.1*sin(3*h+1.3)+.055*sin(5*h))/tau+vrille*v+99)
 M.nappe((u,v)=>{const h=(u-.5)*tau,t=min(1,v*nv/(nv-1)),fin=v>1-.5/nv,[m,p]=meche(h,t),r=ease(t/.4),g=abs(h)/D,h0=typeof haut==='function'?haut(g):haut,a=(h0+(bas(g)-h0+pointe*(p-.5)*(P?1:.4)*(masque?masque(g):1))*t)*D,S=sin(a),X=S*sin(h),Y=cos(a),Z=-S*cos(h),x1=X*cz-Y*sz,y1=X*sz+Y*cz,y2=y1*cx-Z*sx,z2=y1*sx+Z*cx,R0=fin?ep:k*(1+creux*(m-.62)*r+(vol?vol(h,t):0))*(1-.035*(t>.88?(t-.88)/.12:0))*(h0>0?mix(.9,1,ease(t/.16)):1),R=masque?mix(.955,R0,masque(g)):R0;return [.268*x1*R,y+.282*y2*R,.262*z2*R,fin?.5:1-ombre*(1-m)*r+.1*m*r]},nu,nv,c,0,{tour:true,pole:[-sz,cz*cx,sx],peint:B?(u,v)=>meche((u-.5)*tau,v)[2]%3===1?B:A:null});M.coupe()
}
function nuage7(M,c,{bas=bas7(62,104,128),k=1.05,gros=.36,relief=.17,n=40,rx=.18,c2=null,y=Y7,pointe=6}={}){
 const P=M.fin,D=PI/180,cx=cos(rx),sx=sin(rx),L=[];for(let i=0;i<n;i++){const Y=1-(i+.5)/n*1.72,q=sqrt(max(0,1-Y*Y)),e=i*2.39996;L.push([q*sin(e),Y,q*cos(e),i])}const A=lin7(c),B=c2===null?A:lin7(c2),nv=P?12:5;poil7(M,c);let qui=0
 const bosse=(x,y1,z)=>{let b=0;qui=0;for(const p of L){const d=1-((x-p[0])**2+(y1-p[1])**2+(z-p[2])**2)/(gros*gros);if(d>b){b=d;qui=p[3]}}return sqrt(b)}
 M.nappe((u,v)=>{const h=(u-.5)*tau,t=min(1,v*nv/(nv-1)),fin=v>1-.5/nv,a=(bas(abs(h)/D)+pointe*sin(h*9))*t*D,S=sin(a),X=S*sin(h),Y=cos(a),Z=-S*cos(h),y2=Y*cx-Z*sx,z2=Y*sx+Z*cx,b=bosse(X,y2,z2),R=fin?.96:k*(1+relief*b);return [.268*X*R,y+.282*y2*R,.262*z2*R,fin?.45:.6+.52*b]},P?48:15,nv,c,0,{tour:true,pole:[0,cx,sx],peint:c2===null?null:(u,v,x,y1,z)=>{const q=hypot(x/.268,(y1-y)/.282,z/.262);bosse(x/.268/q,(y1-y)/.282/q,z/.262/q);return qui%4===1?B:A}});M.coupe()
}
const meche7=(M,P,r,c,{plat=1.5,n=7,bout=.94,rond=0,libre=0}={})=>{poil7(M,c,2);M.strand(P,u=>r*(1-bout*u**(rond?3:1.7))*(.72+.28*ease(u/.2)),c,0,n,{flat:plat,radial:!libre});M.coupe()}
function tresse7(M,P,r,c,{tours=5,c2=null}={}){
 const f=chemin7(P),n=M.fin?tours*5:0;poil7(M,c,2);if(!n)M.strand(P,u=>r*(1.05-.45*u),c,0,6)
 else for(let k=0;k<3;k++){const Q=[];for(let i=0;i<=n;i++){const u=i/n,p=f(u),q=f(min(1,u+.02)),o=f(max(0,u-.02)),T0=[q[0]-o[0],q[1]-o[1],q[2]-o[2]],m=hypot(...T0)||1,t=T0.map(e=>e/m),S=[t[1],-t[0],0],l=hypot(S[0],S[1]);if(l<.2){S[0]=1;S[1]=0}else{S[0]/=l;S[1]/=l}const N=[S[1]*t[2],-S[0]*t[2],S[0]*t[1]-S[1]*t[0]],a=u*tours*tau/1.5+k*tau/3,e=r*(1.05-.42*u);Q.push([0,1,2].map(j=>p[j]+S[j]*e*.62*sin(a)+N[j]*e*.4*sin(2*a)))}M.strand(Q,u=>r*.62*(1.05-.42*u)*(u>.97?.7:1),k===1&&c2!==null?c2:c,0,5,{shade:.25,brut:true})}M.coupe()
}
const chignon7=(M,c,x,y,z,r,{ecrase=.92,tours=4,rx=0,rz=0}={})=>{poil7(M,c);M.at(x,y,z,0,()=>M.nappe((u,v)=>{const h=u*tau,a=PI*v,b=abs(sin(h*tours/2+v*9)),R=r*(.9+.13*b);return [R*sin(a)*sin(h),R*ecrase*cos(a),-R*sin(a)*cos(h),.68+.42*b]},M.fin?26:10,M.fin?11:6,c,0,{tour:true,pole:[0,1,0],pole2:[0,-1,0]}),{rx,rz});M.coupe()}
function chute7(M,c,{y0=Y7+.06,y1=.62,large=1.15,r0=.285,r1=.3,n=11,creux=.05,pointe=.09,recul=.02,c2=null,serre=0}={}){
 const P=M.fin,A=lin7(c),B=c2===null?A:lin7(c2);longs5(M);poil7(M,c)
 M.nappe((u,v)=>{const a=PI+(u-.5)*PI*large*(1-serre*v),[m,p]=meche1(n,u*.9999),y=mix(y0,y1-pointe*(p-.4),v),r=mix(r0,r1,ease(v))*(1+creux*(m-.5))+.012*sin(v*5+u*7);return [r*sin(a),y,-r*cos(a)*.96+recul*v,.66+.42*m]},P?n*4:Math.round(n*1.4),P?8:3,c,0,{double:true,peint:c2===null?null:u=>meche1(n,u*.9999)[2]%3===1?B:A});M.coupe()
}
function barbe7(M,c,{n=13,long=.05,k=1.06,vol=.13,creux=.1,pointe=.03,haut=126,joue=88,ouvre=112,avant=.03,c2=null,serre=.25}={}){
 const P=M.fin,D=PI/180,A=lin7(c),B=c2===null?A:lin7(c2);poil7(M,c)
 M.nappe((u,v)=>{const h=(u-.5)*2*ouvre,g=abs(h),[m,p]=meche1(n,u*.9999),front=1-ease((g-14)/52),h0=mix(joue,haut,1-ease((g-20)/34)),b0=mix(112,160,1-ease((g-30)/70)),a=mix(h0,b0,min(1,v*1.02))*D,S=sin(a),t=v,R=t<.06?.97:k+vol*sin(PI*min(1,t*.92+.06))*(.35+.65*front)+creux*(m-.5)*ease(t/.3),x=.268*S*sin(h*D)*R,y=Y7+.282*cos(a)*R,z=-.262*S*cos(h*D)*R,q=t*t*front;return [x*(1-serre*q*(long>.1?1:.4)),y-(long+pointe*(p-.3))*q-(1-front)*.02*t*p,z-avant*q*(1-t*.4),(t>.97?.62:1)-.36*(1-m)*ease(t/.3)+.06*m]},P?n*4:Math.round(n*1.5),P?9:5,c,0,{pole2:[0,-1,0],peint:c2===null?null:u=>meche1(n,u*.9999)[2]%3===1?B:A});M.coupe()
}
const bacchante7=(M,c,{w=.13,r=.034,bas=.02,leve=0,plat=1.1}={})=>{poil7(M,c,2);for(const f of [-1,1])M.strand([[f*.004,Y7-.083,-.262],[f*w*.36,Y7-.09-bas*.4,-.27],[f*w*.75,Y7-.092-bas,-.254],[f*w,Y7-.09-bas+leve,-.234],...leve>.03?[[f*w*1.04,Y7-.05-bas+leve,-.226]]:[]],u=>r*(.55+.6*sin(PI*clamp(u*.8+.12)))*(1-.8*u*u),c,0,8,{flat:plat});M.coupe()}
const cols7={
 roule(M,c){M.lathe(0,0,0,[[.1,.985],[.15,.995],[.158,1.03],[.13,1.06],[.082,1.07]],c,9,15,{sz:.9})},
 fraise(M,c){const n=17;for(const k of M.fin?[0,1]:[0])M.nappe((u,v)=>{const h=u*tau,o=sin(h*n+k*PI),r=mix(.085,.205-.012*k,v)+.004*o*v,y=1.034+.021*k+.0105*o*ease(v*1.4)-.012*v*v;return [r*sin(h),y,-r*cos(h)*.95,.93+.09*o*v]},M.fin?n*6:n*2,M.fin?3:1,c,9,{tour:true,double:true})},
 rabat(M,c){for(const f of [-1,1])M.nappe((u,v)=>{const h=f*mix(.12,2.9,u),r=mix(.1,.1+.095*(1-.35*u)+.03*exp7(((u-.08)/.12)**2),v);return [r*sin(h),1.052-.055*v-.035*v*exp7(((u-.05)/.16)**2),-r*cos(h)*.94-.006,1-.14*(1-v)]},M.fin?14:6,M.fin?4:2,c,9,{sens:f,double:true})},
 montant(M,c){M.lathe(0,0,0,[[.12,.975],[.128,1.0],[.118,1.06],[.124,1.085],[.106,1.088],[.1,1.03]],c,9,15,{sz:.92})},
 pelerine(M,c,{k=1,e=0,n=12,tourne=0}={}){const R=courbe7([[0,.098],[.35,.17],[.7,.236],[1,.254]]);M.nappe((u,v)=>{const h=u*tau+tourne,p=meche1(n,u*.9999)[1],r=R(v*k)+e;return [r*sin(h),mix(1.065+e*.6,mix(1.065,.89,k)-.05*sqrt(p),v),-r*cos(h)*.88,.8+.24*p*v]},M.fin?n*4:n*2,M.fin?5:2,c,9,{tour:true,double:true})},
 rien(){}}
function corps7(M,o){for(const _ of corpsPas7(M,o));return M}
function* corpsPas7(M,o){
 const vif19=typeof minois19==='object'&&minois19.est(o),P=M.fin,s=o.skin??skins[0],hair=o.hair??hairs[0],top=o.top??0x3f7257,low=o.low??0x4a3a33,shoe=o.shoe??0x4a2f22,trim=o.trim??mixColor(top,0xfff0c8,.5),c2=o.c2??trim,c3=o.c3??trim,B=o.belly||0,robe=o.robe!==undefined,dur=k=>{const r=[[OS[k],1]];M.lie=()=>r},Q=(a,b)=>P?a:b
 const tronc=(x,y)=>{const w=ease((y-.5)/.2);return [[0,1-w],[1,w]]},jupe=(haut,h,k)=>(x,y,z)=>{const w=ease((haut-y)/h)*k*(z<.03?1:.3),l=clamp(.5-x/.22);return [[0,1-w],[OS.cuisseG,w*l],[OS.cuisseD,w*(1-l)]]}
 for(const [f,c,j,p] of [[-1,OS.cuisseG,OS.jambeG,'piedG'],[1,OS.cuisseD,OS.jambeD,'piedD']]){
  M.lie=(x,y)=>{const w=ease((.33-y)/.09);return [[c,1-w],[j,w]]}
  const r=robe?courbe7([[.05,.066],[.2,.067],[.3,.076],[.44,.085]]):courbe7([[.07,.079],[.14,.083],[.22,.091],[.285,.1],[.36,.107],[.47,.114]]),bouf=o.bouffant||0
  M.nappe((u,v)=>{const h=u*tau,y=mix(.06,.47,v),q=P?exp7(((y-.29)/.05)**2):0,k=1+.045*q*sin(y*120+2*sin(h)+f)+bouf*exp7(((y-.38)/.07)**2)*(1+.09*cos(h*9)),R=r(y)*k;return [f*.1+R*sin(h),y,-R*cos(h),(1-.2*q*(.5-.5*sin(y*120+2*sin(h)+f)))*mix(.82,1,ease((y-.06)/.12))]},robe?Q(10,6):bouf?Q(27,9):Q(13,7),robe?Q(5,2):Q(11,4),robe?(o.bas7??mixColor(s,0xffffff,.5)):low,9,{tour:true,sens:-1})
  if(o.boots){const Rb=courbe7([[.05,.092],[.12,.092],[.19,.102],[.235,.114]]);M.nappe((u,v)=>{const h=u*tau,y=mix(.05,.235,v),R=Rb(y)*(1+.02*sin(y*90+h));return [f*.1+R*sin(h),y,-R*cos(h),mix(.8,1,v)]},Q(13,7),Q(5,2),shoe,0,{tour:true,sens:-1});M.lathe(f*.1,.2,0,[[.104,0],[.124,.006],[.127,.034],[.118,.05],[.1,.046]],o.revers??mixColor(shoe,0xe0b080,.35),0,12)}
  dur(p);M.nappe((u,v)=>{const h=u*tau,a=PI*v,S=sin(a),Z=-S*cos(h),y=max(-.05,.068*cos(a)*(Z<0?1-.22*Z*Z:1));return [f*.1+.09*S*sin(h)*(1-.12*Z),.066+y,-.04+Z*(Z<0?.172:.1),y<-.045?.6:1]},Q(14,8),Q(8,4),shoe,0,{tour:true,pole:[0,1,0],pole2:[0,-1,0]});if(P){M.ball(f*.1,.02,-.076,.097,.02,.142,mixColor(shoe,0x140a08,.55),0,11);if(!o.boots)M.strand([[f*.1-.075,.085,-.03],[f*.1,.132,-.052],[f*.1+.075,.085,-.03]],()=>.011,mixColor(shoe,0xe0b080,.3),0,4,{flat:.5})}
  yield}
 const n=o.plis||12,ampleur=o.ample||1,[pf,po]=o.fronce||[.07,.3]
 if(robe){M.lie=jupe(.56,.42,.62);const R=courbe7([[.09,.352],[.16,.343],[.26,.317],[.36,.284],[.46,.25],[.55,.214],[.63,.194]]);M.coupe(case7('bas',o.basque||'plis'),o.b2??c2,o.b3??trim)
  const drap=(u,v)=>{const h=(u-.5)*tau,y=mix(.09,.63,v),a=(1-v)**.85,c=cos(h*n+.7*sin(h*2)),q=c*.62+.38*c*abs(c);return [h,y,(R(y)*(1+(ampleur-1)*a)+B*mix(.62,.3,a))*(1+pf*a*q),q,a]};M.drape=drap;M.jupe19=(h,y,e=0)=>{const [,,r,q,a]=drap(.5+h/tau,clamp((y-.09)/.54)),R9=r/(1+pf*a*q)*(1+pf*a*(.6+.4*q))+e;return [R9*sin(h),y,-R9*cos(h)*.91]};M.nappe((u,v)=>{const [h,y,r,q,a]=drap(u,v);return [r*sin(h),y+.008*q*a*a,-r*cos(h)*.91,1-po*a*(.5-.5*q)]},Q(n*(o.fronce?6:4),Math.round(n*1.7)),Q(o.fronce?7:9,3),o.robe,9,{tour:true,sens:-1});M.coupe()
  if(P){M.nappe((u,v)=>{const [h,y,r]=drap(u,v*.34);return [(r-.014)*sin(h),y,-(r-.014)*cos(h)*.91,.5]},n*2,2,mixColor(o.robe,0x1a0c14,.45),9,{tour:true});if(o.jupon!==undefined)M.nappe((u,v)=>{const h=u*tau,y=mix(.062,.12,v),r=.34+.016*cos(h*n)*(1-v);return [r*sin(h),y+.008*cos(h*n)*(1-v),-r*cos(h)*.91,.84+.16*cos(h*n)]},n*4,2,o.jupon,9,{tour:true,sens:-1})}}
 yield
 M.lie=tronc;const taille=robe?.186:.204,buste=courbe7([[.44,.15+B*.5],[.47,.2+B*.62],[.53,(robe?.208:.226)+B],[.607,taille+B*.95],[.7,.206+B*.72],[.82,.224+B*.32],[.92,.21],[.99,.158],[1.05,.085],[1.06,.076]]),sz=.82+B*.6
 M.coupe(case7('torse',o.coupe||'sobre'),c2,c3);M.nappe((u,v)=>{const h=(u-.5)*tau,y=mix(.44,1.06,v),w=P?exp7(((y-.62)/.075)**2):0,f=cos(h*13+sin(h*3)),r=buste(y)*(1+.026*w*f)*(robe||!o.short?mix(.84,1,ease((y-.47)/.105)):1);return [r*sin(h),y,-r*cos(h)*sz,(1-.18*exp7(((y-.602)/.035)**2)-.1*w*(.5-.5*f))*mix(1,.74,ease((y-.95)/.09))]},Q(36,14),Q(16,7),top,9,{tour:true,sens:-1});M.coupe()
 yield;if(!robe&&!o.short){M.lie=jupe(.53,.15,.78);M.coupe(case7('bas',o.basque||'plis'),o.b2??c2,o.b3??trim);const m=o.plis||11,R=courbe7([[.33,.275],[.4,.262],[.48,.24],[.56,.222],[.6,.210]]);M.jupe19=(h,y,e=0)=>{const a=(1-clamp((y-.335)/.265))**.8,r=(R(y)+B*mix(.92,.72,a))*(1+.055*a*ampleur*(.6+.4*cos(h*m+.6*sin(h*3))))+e;return [r*sin(h),y,-r*cos(h)*mix(sz,.9,a*.5)]};M.nappe((u,v)=>{const h=(u-.5)*tau,y=mix(.335,.6,v),a=(1-v)**.8,c=cos(h*m+.6*sin(h*3)),r=(R(y)+B*mix(.92,.72,a))*(1+.055*a*c*ampleur);return [r*sin(h),y+.006*c*a*a,-r*cos(h)*mix(sz,.9,a*.5),1-.26*a*(.5-.5*c)]},Q(m*4,Math.round(m*1.5)),Q(6,2),o.pan7??top,9,{tour:true,sens:-1});M.coupe();if(P)M.nappe((u,v)=>{const h=u*tau,y=mix(.337,.44,v),r=(R(y)+B*.9)*.965;return [r*sin(h),y,-r*cos(h)*.88,.45]},20,2,mixColor(top,0x140a10,.5),9,{tour:true})}
 yield
 M.lie=tronc;const cb=o.belt??0x5a2f2a,rb=taille+B*.95,zb=-(rb+.018)*sz;if(o.belt!==null&&o.belt!==false){M.lathe(0,0,0,[[rb-.004,.572],[rb+.016,.578],[rb+.02,.607],[rb+.016,.636],[rb-.004,.642]],cb,0,17,{sz});if(P){M.brille(.6);const k=.034;M.aplat=true;M.strand([[-k,.607-k,zb-.012],[k,.607-k,zb-.012],[k,.607+k,zb-.012],[-k,.607+k,zb-.012],[-k,.607-k,zb-.012]],()=>.0075,brass,0,6,{brut:true});M.strand([[-.026,.607,zb-.016],[.03,.607,zb-.014]],()=>.005,brass,0,4);M.aplat=false;M.brille(0);M.nappe((u,v)=>[mix(.05,.095,u)+.03*v*v,mix(.615,.49,v),zb-.012-.034*v-B*.1*v,1],2,5,cb,0,{double:true})}else M.box(0,.607,zb-.006,.07,.066,.02,brass)}
 M.lie=(x,y)=>[[1,1]];(cols7[o.col||'roule']||cols7.roule)(M,o.colC??trim,o)
 yield;if(o.scarf)M.lathe(0,0,0,[[.1,.985],[.158,1.0],[.17,1.035],[.15,1.075],[.1,1.09]],o.scarf,9,15,{sz:.92})
 if(o.apron)tablier7(M,o,{robe,B,sz,buste,jupe})
 if(o.apron)yield;if(o.cape)cape7(M,o.cape,{doublure:o.doublure??mixColor(o.cape,0x140a10,.4),long:o.shawl?.7:.3})
 if(o.cape)yield;if(o.bag){dur('buste');M.box(.27+B,.52,.04,.1,.2,.2,0x8a5632,0,{soft:.3});M.strand([[.27+B,.6,.06],[.05,.9,-.2],[-.14,1.03,-.06]],()=>.018,0x6a4027,0,6,{flat:.5})}
 for(const [f,b,v] of [[-1,OS.brasG,OS.avantG],[1,OS.brasD,OS.avantD]]){
  M.lie=(x,y)=>{const u=(x-f*gabarit.largeur)*f*sin(gabarit.tilt)+(gabarit.epaule-y)*cos(gabarit.tilt),w=ease((u-.145)/.11);return [[b,1-w],[v,w]]}
  M.at(f*gabarit.largeur,gabarit.epaule,0,0,()=>{const nus=o.brasNus,y0=nus?-.18:-.318,gr=o.manchon||0,bf=o.bouffe||0,R=courbe7(nus?[[-.18,.082],[-.12,.08],[-.05,.086+bf*.6],[.01,.082+bf*.5],[.05,.052],[.068,.002]]:[[-.318,.058+gr],[-.26,.064+gr*.6],[-.2,.069+gr*.2],[-.14,.075],[-.06,.085+bf],[.005,.082+bf*.8],[.05,.052+bf*.2],[.068,.002]])
   if(o.sleeves!=='peau')M.coupe(case7('manche',o.manche||'uni'),o.m2??c2,o.m3??trim,(x,y,z)=>[.5+atan2(x*f,-z)/tau,(y-y0)/(.06-y0)]);M.nappe((u,w)=>{const h=(u-.5)*tau,y=mix(y0,.068,w),q=nus||!P?0:exp7(((y+.2)/.04)**2),g=.5+.5*cos(h*11),e=sin(y*150+1.6*sin(h)),r=R(y)*(1+.05*q*e)*(bf&&P?1+.07*(g-.5)*exp7(((y+.04)/.06)**2):1);return [r*sin(h),y,-r*cos(h),1-.2*q*(.5-.5*e)-(bf?.16*(1-g)*exp7(((y+.04)/.07)**2):0)]},bf?Q(33,9):Q(14,7),Q(12,5),o.sleeves==='peau'?s:o.sleeves??top,o.sleeves==='peau'?0:9,{tour:true,sens:-1});M.coupe()
   if(bf)M.lathe(0,-.128-bf*.1,0,[[.076,-.012],[.09,-.004],[.09,.01],[.076,.016]],o.lien??trim,9,12)
   if(nus){if(o.sleeves!=='peau')M.lathe(0,-.2,0,[[.076,0],[.092,.008],[.094,.036],[.08,.044]],o.sleeves??top,9,12);M.genre=vif19?1:0;M.lathe(0,-.4,0,[[.042,0],[.05,.08],[.058,.15],[.062,.22]],s,0,11);M.genre=0}else{M.lathe(0,-.33,0,[[.05,0],[.069+gr,.008],[.072+gr,.034],[.062+gr,.044]],o.poignet??trim,9,12);M.genre=vif19?1:0;M.lathe(0,-.4,0,[[.041,0],[.046,.05],[.05,.1]],s,0,8)}
   M.genre=vif19&&o.gants===undefined?1:0;M.at(0,.425*.16,0,0,()=>main7(M,f,o.gants??s),{s:1.16});M.genre=0},{rz:f*gabarit.tilt});yield}
 for(const k of [].concat(o.held||[])){const outil=outils[k]||props[k];outil?.(M,id=>dur(id===2?'objetG':id===3?'objetD':id===1?'tete':k==='epee'?'bassin':'buste'));yield}
 const crane=(o.crane||1)*(vif19?minois19.k:1),at0=M.m,s0=M.s,reduit=()=>{const e=1.06*(1-crane)-(vif19?minois19.bas:0);M.m=at0.map((v,i)=>i%4===3?v+at0[i-2]*e:v*crane);M.s=s0*crane},os=k=>{M.m=at0;M.s=s0;M.coupe();M.brille();dur(k);if(crane!==1&&['tete','yeux','bouche','sourcils'].includes(k))reduit();return k}
 if(vif19){yield* minois19.tete(M,o,os);yield;peau19=minois19.peau;try{if(minois19.traits[o.id]?.ancienne){os('tete');coupes[o.style]?.(M,o,hair,Y7);yield}if(o.hat){os('tete');chapeau(M,o,Y7,k=>k)}(minois19.parures[o.id]??parures[o.id])?.(M,os)}finally{peau19=null}os('buste');M.m=at0;M.s=s0;return M}
 os('tete');tete7(M,o,s);yield;regard7(M,o,s,hair,os);yield;os('tete');coupes[o.style]?.(M,o,hair,Y7);yield;os('tete');if(o.beard)(barbes[o.beard]||barbes.pleine)(M,o.beardColor??hair,Y7,o);os('tete');if(o.hat)chapeau(M,o,Y7,k=>k)
 parures[o.id]?.(M,os);os('buste');M.m=at0;M.s=s0;return M
}
function main7(M,f,s){
 if(!M.fin){M.ball(0,-.43,-.006,.046,.068,.054,s,0,10);M.ball(-f*.026,-.41,-.05,.02,.036,.02,s,0,6);return}
 M.nappe((u,v)=>{const h=u*tau,a=PI*v,S=sin(a),y=-.432+.056*cos(a);return [.034*S*sin(h)*(1-.12*cos(h)),y,-.05*S*cos(h)*(1-.1*cos(a)),1]},12,7,s,0,{tour:true,pole:[0,1,0],pole2:[0,-1,0]})
 const pli=mixColor(s,0x8a3a28,.1);[[-.036,.047,.0138],[-.013,.056,.0148],[.0105,.052,.0145],[.0325,.041,.0128]].forEach(([z,L,r],i)=>{M.strand(lisse7([[f*.004,-.452,z*.92],[f*.004,-.47-L*.3,z],[-f*.012,-.47-L*.62,z],[-f*.03,-.468-L*.5,z*.96]],2),u=>r*(1-.2*u*u),i%2?s:pli,0,5,{brut:true});M.ball(-f*.031,-.468-L*.5,z*.96,r*.84,r*.84,r*.84,s,0,5)})
 M.strand(lisse7([[-f*.004,-.402,-.03],[-f*.016,-.42,-.056],[-f*.03,-.45,-.062],[-f*.036,-.468,-.056]],2),u=>.0182*(1-.3*u),s,0,6,{brut:true});M.ball(-f*.036,-.468,-.056,.0127,.0127,.0127,mixColor(s,0xffe8dc,.3),0,5)
}
function tablier7(M,o,{robe,B,sz,buste,jupe}){
 const P=M.fin,c=o.apron,bord=o.a2??mixColor(c,0x6a4a3a,.28),bav=o.bavette!==false
 if(o.tissu7)M.coupe(case7('matiere',o.tissu7),0,0,(x,y)=>[zig7(x*1.7+.5),zig7(y*1.4)]);else if(o.carreaux!==undefined)M.coupe(case7('petit','carreaux'),o.carreaux,o.carreaux,(x,y)=>[zig7(x*5),zig7(y*5)])
 M.lie=(x,y)=>{const w=ease((y-.5)/.2);return [[0,1-w],[1,w]]}
 const haut=(u,v)=>{const y=mix(.6,.925-.022*(2*u-1)**2*0,v),w=mix(.2,.128,ease(v)),x=(2*u-1)*w,r=buste(y)+.015;return [x,y,-sqrt(max(.0004,r*r-x*x))*sz-.005,1-.12*exp7(((y-.61)/.03)**2)]};if(bav)M.drap17((u,v)=>haut(u,1-v),7,4,c,{ep:.011,jonc:.0095,ourlet:bord,bords:'v0u1u0',vers:[0,0,-1],dos:0,loin:[3,2]})
 M.lie=robe?jupe(.56,.42,.62):jupe(.53,.15,.78);const y1=robe?(o.court7?.3:.165):.315,W=robe?[.88,.70]:[.86,.80]
 M.drap17((u,v)=>{const s=2*u-1,y=mix(.618,y1,v)+(robe?.040:.026)*abs(s)**6*v**5,p=M.jupe19(s*mix(W[0],W[1],ease(v*1.3)),y,.011);p[3]=1-.22*(1-ease(v/.14));return p},robe?9:8,robe?6:4,c,{ep:.012,jonc:.0105,ourlet:bord,vers:[0,0,-1],dos:0,loin:[4,3]});M.coupe()
 if(P){M.lie=(x,y)=>[[0,1]];for(const f of [-1,1]){M.ball(f*.055,.6,.2+B,.055,.034,.02,bord,9,7,{rz:f*.4});M.strand([[f*.02,.59,.21+B],[f*.05,.48,.235+B],[f*.07,.38,.28+B]],()=>.012,bord,9,4,{flat:1.8})}}
 if(bav){M.lie=(x,y)=>[[1,1]];for(const f of [-1,1])M.strand([[f*.118,.905,-.186-B*.3],[f*.120,.99,-.142],[f*.11,1.045,-.03],[f*.1,1.0,.12],[f*.06,.8,.19],[f*.02,.62,.2+B]],()=>.013,bord,9,5,{flat:1.7})}
}
function cape7(M,c,{doublure=0x3a2030,long=.3,arc=1.12,centre=PI,agrafe=true,n=8,ample=1,festons=0,souple=.006,carreaux=null}={}){
 const P=M.fin;if(carreaux!==null)M.coupe(case7('petit','carreaux'),carreaux,carreaux,(x,y,z,u,v)=>[zig7(u*7),zig7(v*4)]);M.lie=(x,y)=>{const w=ease((y-.35)/.4);return [[0,(1-w)*.6],[1,.4+w*.6]]};const R=courbe7([[0,.352*ample],[.35,.318*ample],[.7,.268],[.9,.2],[1,.145]])
 for(const s of [1,-1])M.nappe((u,v)=>{const a=centre+(u-.5)*PI*arc*mix(1.02,.9,v),q=cos((u-.5)*PI*n),t=1-v,r=(R(v)-(s<0?.007:0))*(1+.045*t*q),p=festons?meche1(festons,u*.9999)[1]:0;return [r*sin(a),mix(long-.06*p,1.035,v),-r*cos(a)*.95,(s<0?.8:1)-.28*t*(.5-.5*q)]},P?n*4:Math.round(n*1.6),P?8:3,s>0?c:doublure,9,{sens:s>0?-1:1,sway:souple})
 M.coupe();if(agrafe){M.lie=(x,y)=>[[1,1]];for(const f of [-1,1])M.ball(f*.13,1.005,-.115,.03,.03,.02,gold,4,7);M.strand([[-.13,1.0,-.12],[0,.965,-.175],[.13,1.0,-.12]],()=>.0085,gold,4,5)}
}
const taille7=(spec,fin)=>{const M=new Couturier(fin);corps7(M,spec);return M}
let guet7=0
function approche7(d){
 if(!layered||(guet7-=d)>0)return;guet7=.12
 let best=null,fines=0;for(const n of folk){if(!n.leger)continue;const pres=!n.absent&&n.close<(n.fine?modele.portee+1.6:modele.portee)&&(n.x<-60)===!!roomNow
  if(!pres&&n.fine){n.m.geometry=n.leger;n.fine=false}else if(pres&&!n.fine&&(!best||n.close<best.close))best=n;if(n.fine)fines++}
 if(!best)return
 if(fines>=3){const loin=folk.filter(n=>n.fine).sort((p,q)=>q.close-p.close)[0];if(loin.close<best.close+.8)return;loin.m.geometry=loin.leger;loin.fine=false}
 if(best.fin7||typeof aisance!=='object'||!aisance.etaler||!coulisses.pret)affine7(best)
 else if(!taillage7){taillage7=best;etaler(affinage7(best),'habitant');aisance.travaux.unshift(aisance.travaux.pop())}
}
let taillage7=null
function* affinage7(n){try{const M=new Couturier(true);yield* corpsPas7(M,n.spec);yield;const g=M.geometry();yield;if(!n.fin7)garder7(n,g);if(!n.absent&&n.close<modele.portee+2){n.m.geometry=n.fin7;n.fine=true}}finally{taillage7=null}}
function garder7(n,g){n.fin7=g;g.boundingSphere.radius*=1.4;modele.fins.push(n);while(modele.fins.length>modele.garde){const i=modele.fins.findIndex(q=>!q.fine&&q!==n);if(i<0)break;const [q]=modele.fins.splice(i,1);q.fin7.dispose();q.fin7=null}}
function affine7(n){
 if(!n.fin7)garder7(n,taille7(n.spec,true).geometry())
 n.m.geometry=n.fin7;n.fine=true
}
//@@
