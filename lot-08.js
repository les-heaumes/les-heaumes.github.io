// Les Heaumes : 26 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l’ordre.
//@@ etages.js
'use strict'
// La maison grandit. Escaliers, cave, cour : chaque pièce s'achète sur place à Pernelle, s'ouvre sous les coups de marteau, et l'on y entre à pied.
// Une pièce est un diorama à part ; son passage est une vraie cage d'escalier ou une vraie porte. On monte quelques marches, un clin d'œil, et la marche continue.
const devis9={ // nom sur la pancarte, nom de la pièce, d'où l'on part, prix, ce qu'en dit Pernelle
 cave:{nom:'La cave',titre:'Le cellier voûté',de:'logis',prix:110,dit:'Une belle voûte dort sous ta maison. Je dégage la descente, et tu as un cellier : au frais, au calme.'},
 chambre:{nom:'L’étage',titre:'La grande chambre',de:'logis',prix:150,dit:'Là-haut, il y a de quoi faire une grande chambre sous les poutres, avec deux lucarnes. L’escalier attend, il ne manque que mes clous.'},
 cour:{nom:'La cour',titre:'La cour close',de:'logis',prix:240,dit:'Derrière cette porte, un carré de ciel rien qu’à toi : des murs, de l’herbe, un arbre. On y met un puits, un potager…'},
 armes:{nom:'La salle d’armes',titre:'La salle d’armes',de:'cour',prix:380,dit:'La vieille grange au fond de la cour a de bons os. J’en fais ta salle d’armes : du sable, de la hauteur, de la lumière.'},
 tourelle:{nom:'La tourelle',titre:'La tourelle du guet',de:'chambre',prix:650,dit:'Le plus haut toit de la rue. Huit fenêtres, toute la ville à tes pieds. C’est mon plus bel ouvrage, et il se mérite.'}}
const lireEtages=s=>{
 // Relu avec méfiance : une valeur inconnue est ignorée, une pièce sans son passage aussi.
 if(!s||typeof s!=='object')s={};const liste=(v,ok)=>Array.isArray(v)?[...new Set(v.filter(k=>typeof k==='string'&&ok(k)))]:[],o={ouvert:[],acquis:{},decor:{},route:false,essai:null}
 const voulu=liste(s.ouvert,k=>Object.hasOwn(devis9,k));for(const k of ['cave','chambre','cour','armes','tourelle'])if(voulu.includes(k)&&(devis9[k].de==='logis'||o.ouvert.includes(devis9[k].de)))o.ouvert.push(k)
 for(const g in decors9)o.acquis[g]=liste(s.acquis?.[g],k=>Object.hasOwn(decors9[g],k))
 for(const k of ['logis',...nidLieux]){o.decor[k]={};for(const g in decors9){const v=s.decor?.[k]?.[g];if(typeof v==='string'&&Object.hasOwn(decors9[g],v))o.decor[k][g]=v}}
 return o}
const etages=lireEtages(keep.get('etages',null))
const sauver9=()=>keep.set('etages',{ouvert:etages.ouvert,acquis:etages.acquis,decor:etages.decor})
// ---- Repères ---------------------------------------------------------------------------------------
const cotes9={nord:[0,1,0],sud:[0,-1,PI],ouest:[-1,0,-PI/2],est:[1,0,PI/2]}
const murDe=(r,c)=>{const [nx,nz,ry]=cotes9[c];return {nx,nz,ry,x:r.x+nx*r.w/2,z:r.z+nz*r.d/2,len:r.octo?r.w*Math.tan(PI/8):nx?r.d:r.w}}
const dansVille=(r,q,X,Z)=>{const m=murDe(r,q.cote),c=cos(m.ry),s=sin(m.ry);return {x:m.x+c*(q.u+X)+s*Z,z:m.z-s*(q.u+X)+c*Z}},dansMur=(r,q,x,z)=>{const m=murDe(r,q.cote),c=cos(m.ry),s=sin(m.ry),dx=x-m.x,dz=z-m.z;return [c*dx-s*dz-q.u,s*dx+c*dz]}
const pente9=.60,ouvert9=q=>!q.clef||etages.ouvert.includes(q.clef)
// Hauteur du sol dans une cage d'escalier : une rampe douce sous les marches, le pas ne tressaute pas.
marches9=(x,z)=>{const r=roomNow;if(!r?.issues)return 0;for(const q of r.issues)if(q.genre!=='porte'){const [X,Z]=dansMur(r,q,x,z);if(abs(X)<q.w/2+.05&&Z>.12&&Z<4)return (q.genre==='monte'?1:-1)*min(2.7,Z-.12)*pente9}return 0}
function piece9(k,o){ // une pièce de plus
 const r=rooms[k]={k,annexe:true,walls:[],issues:[],fixes:[],libres:[],name:devis9[k].titre,h:3.3,...o};Object.assign(r,{x0:r.x-r.w/2,x1:r.x+r.w/2,z0:r.z-r.d/2,z1:r.z+r.d/2})
 zones.push(...(r.sols9?.(r)||[{x0:r.x0+.55,x1:r.x1-.55,z0:r.z0+.55,z1:r.z1-.55}]).map(z=>({k,m:9,room:true,name:r.name,...z})));r.decor={...r.origine,...etages.decor[k]}
 r.enter=()=>{nidR=r;nidBuild()};quarter=k;works.push(()=>{if(etages.ouvert.includes(k))batir9(r)})
 doors.push({id:'amenager-'+k,name:'Aménager',...inRoom(k,...(r.milieu||[0,-.4])),facing:0,inside:true,open(){ouvrirAtelier9()}})
 return r
}
const ouvrirAtelier9=()=>openSheet({id:'amenager',name:'Aménager',who:'Pernelle, charpentière',tabs:['amenager'],say:'Meubles, sols, murs, boiseries : choisis, je livre dans l’heure.',facing:0})
function passage9(a9,cote,u,w,h,genre,b9,cote2,u2,w2,h2,o={}){ // les deux bouts d'un même passage
 const clef=devis9[b9].de===a9?b9:a9,retour={monte:'descend',descend:'monte',porte:'porte'}[genre],A={vers:b9,cote,u,w,h,genre,clef,...o},B={vers:a9,cote:cote2,u:u2,w:w2,h:h2,genre:retour,clef,...(o.retour||{})}
 rooms[a9].issues.push(A);rooms[b9].issues.push(B)
 for(const [k,q] of [[a9,A],[b9,B]]){const L=q.genre==='porte'?1.9:3.0,p=dansVille(rooms[k],q,0,(L-1.05)/2),ry=cotes9[q.cote][2];q.long=L;q.zone={k,room:true,issue:true,m:rooms[k].jardin?3.2:9,x:p.x,z:p.z,w:q.w/2-.40,d:(L+1.05)/2,c:cos(ry),s:sin(ry),name:rooms[k].name};if(ouvert9(q))zones.push(q.zone)
  const v=dansVille(rooms[k],q,0,-.72);if(k===a9&&!ouvert9(q)){const P=devis9[clef];q.achat={id:'achat-'+clef,name:P.nom+' · '+P.prix,x:v.x,z:v.z,facing:ry,inside:true,reach:1.2,open(){proposer9(q)}};doors.push(q.achat)}}
}
// ---- Murs, sols, boiseries --------------------------------------------------------------------------
// Un mur percé, d'un seul tenant : on le débite en bandes entre les trous. haut(x) : sa hauteur, plate ou en pignon.
function percer9(F,len,haut,trous,g=1,coupes=[]){
 const X=[...new Set([-len/2,len/2,...coupes,...trous.flatMap(t=>[t[0],t[1]])].map(v=>Math.round(clamp(v,-len/2,len/2)*1e4)/1e4))].sort((p,q)=>p-q)
 for(let i=0;i<X.length-1;i++){const a=X[i],b=X[i+1],m=(a+b)/2;if(b-a<.002)continue;let y=0;const e=1e-3,f=(y0,y1,y2)=>F.face([[a,y0,0],[b,y0,0],[b,y2,0],[a,y1,0]],[0,0,-1],g)
  for(const t of trous.filter(t=>m>t[0]&&m<t[1]).sort((p,q)=>p[2]-q[2])){if(t[2]>y+e)f(y,t[2],t[2]);y=t[3]}
  const h0=haut(a+e),h1=haut(b-e);if(min(h0,h1)>y+e)f(y,h0,h1)}
}
const lambrisse=r=>{const s=(decors9.mur[r.decor.mur]||decors9.mur.creme).s;return s<13} // chaux et faux appareil gardent leur soubassement de planches
// Les bois d'un mur : plinthe, soubassement, poteaux, sablière, encadrements. Rebâtis quand la teinte change.
function boiser9(r,c,M){
 const W=r.cotes[c],B=decors9.bois[r.decor.bois]||decors9.bois.origine,{len}=murDe(r,c),haut=W.haut||(()=>r.h),T=[...(W.baies||[]).map(b=>{const e=b.pierre?.23:.14;return [b.u-b.w/2-e,b.u+b.w/2+e,0,b.h+e]}),...(W.masques||[])].sort((p,q)=>p[0]-q[0]),F=W.fenetres||[],p=B.a,l=B.b
 const suite=(y,H,D,z,col,layer,x0=-len/2,x1=len/2,opt)=>{let x=x0;for(const t of [...T.filter(t=>t[3]>y-H/2+.02&&t[2]<y+H/2-.02&&t[1]>x0&&t[0]<x1),[x1,x1]]){if(t[0]-x>.03)M.box((x+t[0])/2,y,z,t[0]-x,H,D,col,layer,opt);x=max(x,t[1])}}
 if(!W.nu){
  if(lambrisse(r)&&W.soubassement!==false){let H=1.0;suite(H/2+.02,H,.06,-.03,l,11,-len/2,len/2,{skip:'b'});suite(H+.04,.085,.13,-.065,mixColor(l,0xffffff,.16),3);suite(H-.03,.03,.085,-.045,mixColor(l,0,.18),3)}
  suite(.075,.15,.10,-.05,mixColor(l,0,.22),3)
 }
 if(!W.sansPoteaux){const n=max(2,Math.round(len/2.5));for(let i=0;i<=n;i++){const x=mix(-len/2+.09,len/2-.09,i/n),h=haut(x)-.1,prises=[...T.map(t=>[t[0]-.1,t[1]+.1]),...F.map(f=>[f.u-f.w/2-.18,f.u+f.w/2+.18])];if(i&&i<n&&prises.some(t=>x>t[0]&&x<t[1]))continue;M.box(x,h/2,-.075,.19,h,.19,p,3,{skip:'tu'})}}
 if(!W.sansSabliere){M.box(0,r.h-.12,-.085,len+.10,.25,.25,p,3);M.box(0,r.h+(c==='e'||c==='o'?.049:.045),.06,len+.5,.09,.46,mixColor(p,0,.3),3)}
 // Encadrements des passages : poteaux chanfreinés, linteau, consoles.
 for(const b of W.baies||[]){if(b.pierre)continue;const x=b.u;for(const s of [-1,1])M.box(x+s*(b.w/2+.075),b.h/2,-.085,.15,b.h,.23,p,3,{skip:'tu'});M.box(x,b.h+.10,-.095,b.w+.42,.20,.27,p,3);for(const s of [-1,1])M.box(x+s*(b.w/2-.055),b.h-.115,-.06,.10,.32,.12,p,3,{rz:s*-.72})}
 for(const f of F)chassis9(M,f,p,l)
 if((decors9.mur[r.decor.mur]||{}).s===16&&!W.nu){const y=r.h-.40;let x=-len/2+.12;M.cyl(0,y,-.055,.018,.018,len-.2,brass,0,8,{rz:PI/2});for(;x<len/2;x+=.30)M.lathe(x,y-.005,-.055,[[.024,-.006],[.032,0],[.024,.006]],brass,0,8,{rz:PI/2})}
 W.bois?.(M,p,l)
}
function chassis9(M,f,p,l){ // dormant, meneaux, appui
 const {u,y,w,h}=f,X=w/2,Y=h/2;for(const s of [-1,1]){M.box(u+s*(X+.05),y,-.0605,.10,h+.20,.119,p,3,{skip:'b'});M.box(u,y+s*(Y+.05),-.0605,w,.10,.119,p,3,{skip:'b'})}
 const n=f.cols||2;for(let i=1;i<n;i++)M.box(u-X+w*i/n,y,.10,.055,h,.07,p,3,{skip:'tu'});for(const v of f.rangs||[-.33,.33])M.box(u,y+v*Y,.105,w,.040,.055,p,3,{skip:'lr'})
 M.box(u,y-Y-.085,-.12,w+.36,.06,.34,mixColor(p,0xb07a45,.25),3);for(const s of [-1,1])M.box(u+s*(X-.06),y-Y-.17,-.07,.07,.12,.16,p,3)
}
// Les ébrasements d'une fenêtre et son vitrail.
function baieVitree9(F,f,claire=false){const {u,y,w,h}=f,X=w/2,Y=h/2,e=.20;if(!claire)for(const [a,b] of f.ouvre?[[-X,-X+w/3],[X-w/3,X]]:[[-X,X]])F.face([[u+a,y-Y,.15],[u+b,y-Y,.15],[u+b,y+Y,.15],[u+a,y+Y,.15]],[0,0,-1],25);for(const s of [-1,1]){F.face([[u+s*X,y-Y,0],[u+s*X,y-Y,e],[u+s*X,y+Y,e],[u+s*X,y+Y,0]],[-s,0,0],27,{k:[1,1.25,1.25,1]});F.face([[u-X,y+s*Y,0],[u+X,y+s*Y,0],[u+X,y+s*Y,e],[u-X,y+s*Y,e]],[0,-s,0],27,{k:s<0?[1.1,1.1,1.35,1.35]:[.8,.8,1,1]})}}
// Derrière la baie : la cage d'escalier ou l'embrasure de la porte. Une cage est close : deux murs, un plafond qui suit la pente, un jour ou une porte au bout.
// Ses marches s'arrêtent au nu du mur, et deux cages voisines ne se touchent pas : plus une planche ne traverse la pierre d'à côté.
const joue9=.03,giron9=.26,volee9=12
function cage9(r,q,F,M){
 const {u,w,h,genre}=q,porte=genre==='porte',X=w/2+(porte?.09:joue9),B=decors9.bois[r.decor.bois]||decors9.bois.origine,L=q.long,bois=mixColor(B.a,0xb07a45,.42)
 const z0=q.pierre?.011:.031;for(const s of [-1,1])F.face([[u+s*w/2,0,z0],[u+s*w/2,0,.26],[u+s*w/2,h,.26],[u+s*w/2,h,z0]],[-s,0,0],q.pierre?26:27,{k:[.8,.7,.8,.9]});F.face([[u-w/2,h,z0+.01],[u+w/2,h,z0+.01],[u+w/2,h,.26],[u-w/2,h,.26]],[0,-1,0],q.pierre?26:27,{k:.6}) // le tableau part derrière l'encadrement (seuils : portes.js)
 if(!porte){
  const n=volee9,a9=giron9,H9=a9*pente9,g=q.pierre?26:27,D=.16+n*a9,monte=genre==='monte',e=(s,v)=>[u+s*X,...v]
  // Le profil de la cage, de la baie au fond : [distance, plafond]. Partout deux mètres quarante au-dessus des marches : un cimier y passe.
  const T9=q.toit||3.26,P=monte?[[.26,h+.05],[.26+(T9-h-.05)*.95,T9],[D,T9]]:[[.26,h+.05],[D,h+.05-(D-.26)*pente9]],bas=monte?0:-(n+1)*H9,haut=P.at(-1)[1],sous=c=>c<2.4?.62:1.02
  F.face([[u-X,0,0],[u+X,0,0],[u+X,0,.18],[u-X,0,.18]],[0,1,0],q.pierre?30:0,{k:.92})
  for(let i=0;i<n;i++){const z=.16+i*a9,y=(monte?i+1:-i-1)*H9,k=mix(monte?1:.92,.66,i/n)
   if(q.pierre){if(monte)F.pave(u,y/2,z+a9*.5,2*X,y,a9,26,'ft',{k:1-.03*i});else F.face([[u-X,y,z],[u+X,y,z],[u+X,y,z+a9],[u-X,y,z+a9]],[0,1,0],30,{k})}
   else{M.box(u,y-.028,z+a9*.5-.02,2*X,.056,a9+.05,bois,3,{skip:monte?'blr':'blru'});if(monte)M.box(u,y-H9*.5-.02,z+.01,2*X,H9,.03,mixColor(bois,0,.28),3,{skip:'blrtu'})}}
  for(const s of [-1,1])F.face([e(s,[bas,.26]),e(s,[bas,D]),...[...P].reverse().map(([z,y])=>e(s,[y,z]))],[-s,0,0],g,{k:monte?[.72,.62,1.12,1.0,.80]:[.8,1.25,.7,.72]})
  for(let i=0;i<P.length-1;i++){const [[z0,y0],[z1,y1]]=[P[i],P[i+1]];F.face([[u-X,y0,z0],[u+X,y0,z0],[u+X,y1,z1],[u-X,y1,z1]],[0,-1,monte?.3:-.6],g,{k:[.62,.62,.95,.95]})}
  F.face([[u-X,bas,D],[u+X,bas,D],[u+X,haut,D],[u-X,haut,D]],[0,0,-1],g,{k:monte?[.6,.6,1.1,1.1]:[1.3,1.3,.7,.7]})
  // Au bout de la montée : un jour serti de plomb, ou la porte de la salle, sous laquelle passe la lumière.
  if(monte){const y=haut-.62,W=min(.62,w*.46);if(!q.battant){F.face([[u-W/2,y-.30,D-.012],[u+W/2,y-.30,D-.012],[u+W/2,y+.30,D-.012],[u-W/2,y+.30,D-.012]],[0,0,-1],25);for(const s of [-1,1]){M.box(u+s*(W/2+.03),y,D-.03,.06,.72,.06,bois,3,{skip:'b'});M.box(u,y+s*.33,D-.03,W,.06,.06,bois,3,{skip:'b'})}}
   else{const y0=n*H9;M.box(u,(y0+haut)/2,D-.03,min(1.0,2*X-.1),haut-y0,.05,B.b,11,{skip:'b'});for(const v of [.3,.72])M.box(u,mix(y0,haut,v),D-.06,min(.9,2*X-.2),.06,.02,iron,0,{skip:'b'});M.ball(u+.32,mix(y0,haut,.5),D-.075,.03,.03,.03,brass,0,7);M.box(u,y0+.012,D-.058,min(.98,2*X-.12),.022,.012,0xffb765,0,{glow:-1.1,skip:'b'})}}
  if(!q.pierre){ // un limon sous chaque mur, et la main courante de corde
   const Lz=n*a9,R9=atan2(H9,a9);for(const s of [-1,1])M.box(u+s*(X-.014),(monte?1:-1)*(n*H9/2+H9*.5)+(monte?.06:.10),.16+Lz/2,.028,.24,hypot(Lz,n*H9),bois,3,{rx:monte?-R9:R9,skip:'fb'})
   if(monte){for(let i=0;i<4;i++){const z=.55+i*.72,y=(z-.16)*pente9+.98;M.ball(u+X-.05,y,z,.026,.026,.026,brass,0,8)}M.strand([...Array(12)].map((_,i)=>{const v=i/11,z=.50+v*2.3,k=abs(((v*3.2)%1)-.5);return [u+X-.055,(z-.16)*pente9+.965-.05*(1-2*k),z]}),()=>.017,0xc9a56b,9,7)}
   else for(const s of [-1,1]){M.box(u+s*(w/2-.03),.50,.60,.06,1.0,.07,B.a,3);M.strand([[u+s*(w/2-.03),.98,.12],[u+s*(w/2-.03),.52,.9],[u+s*(w/2-.03),-.34,2.3]],()=>.018,0xc9a56b,9,7)}}
 }else{ // une porte : son vantail ouvert contre le tableau, une dalle, et le jour au bout
  M.at(u-w/2+.035,0,.29,-1.60,()=>battant(M,min(w-.06,1.30),h-.04,false,decors9.porte[r.decor.porte]?.a??(B.b===0x5f6f86?0x4f7f86:B.b)));
  const D=q.fond||1.75;F.face([[u-X,.004,0],[u+X,.004,0],[u+X,.004,D],[u-X,.004,D]],[0,1,0],30);for(const s of [-1,1])F.face([[u+s*X,0,.26],[u+s*X,0,D],[u+s*X,h+.1,D],[u+s*X,h+.1,.26]],[-s,0,0],q.pierre?26:27,{k:[.8,1.15,1.15,.8]});F.face([[u-X,h+.1,.26],[u+X,h+.1,.26],[u+X,h+.1,D],[u-X,h+.1,D]],[0,-1,0],28,{k:[.6,.6,1,1]})
 }
}
// L'écran. Derrière un mur percé d'un passage se tient une cage d'escalier : on ne doit la voir que par sa baie. Un voile sans couleur, troué aux seules baies,
// se pose d'abord dans la profondeur : ni une fenêtre voisine, ni le bord du mur, ni une vue de haut ne la montrent plus.
let barrageMat9=null
const ecranMat13=()=>barrageMat9??=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide,fog:false})
// Serré : une boîte autour de chaque embrasure. Vue par-dessus le mur ou de derrière, elle n'est plus une caisse posée dehors. Pour les portes de plein air et celles de la rue.
// L : [milieu, demi-largeur, hauteur, profondeur], déjà un peu plus grands que l'embrasure.
function ecran13(r,c,g,L=r.issues.filter(q=>q.cote===c&&q.genre==='porte').map(q=>[q.u,q.w/2+.11,q.h+.13,(q.fond||1.75)+.03])){
 if(R.software||!L.length)return;const m=murDe(r,c),P=[],I=[],z=.085,pan=(...L)=>{const n=P.length/3;for(const p of L)P.push(...p);I.push(n,n+1,n+2,n,n+2,n+3)}
 for(const [u,X,h,D] of L){const a=u-X,b=u+X;for(const x of [a,b])pan([x,-.03,z],[x,-.03,D],[x,h,D],[x,h,z]);pan([a,h,z],[b,h,z],[b,h,D],[a,h,D]);pan([a,-.03,D],[b,-.03,D],[b,h,D],[a,h,D])}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setIndex(I);const o=new T.Mesh(G,ecranMat13());o.position.set(m.x,0,m.z);o.rotation.y=m.ry;o.renderOrder=-6;o.userData.ecran=true;g.add(o)}
function barrage9(r,c,g){
 const m=murDe(r,c),T9=r.issues.filter(q=>q.cote===c).map(q=>{const d=q.w/2+(q.genre==='porte'?.09:joue9)+.02;return [q.u-d,q.u+d,q.h+(q.genre==='porte'?.12:.07),q.genre==='descend'?-.24:-.02]}).sort((p,q)=>p[0]-q[0]);if(R.software||!T9.length)return;if(r.jardin){ecran13(r,c,g);return}
 const P=[],I=[],E=9,z=.30,pan=(x0,x1,y0,y1)=>{const n=P.length/3;P.push(x0,y0,z,x1,y0,z,x1,y1,z,x0,y1,z);I.push(n,n+1,n+2,n,n+2,n+3)};let x=-m.len/2-E
 for(const [a,b,h,bas] of T9){pan(x,a,-6,14);pan(a,b,h,14);pan(a,b,-6,bas);x=b
  // Entre le mur et l'écran, trois joues ferment le tour de la baie : on ne se glisse pas non plus par la tranche.
  for(const e of [a,b]){const n=P.length/3;P.push(e,bas,0,e,bas,z,e,h,z,e,h,0);I.push(n,n+1,n+2,n,n+2,n+3)}const n=P.length/3;P.push(a,h,0,b,h,0,b,h,z,a,h,z);I.push(n,n+1,n+2,n,n+2,n+3)}pan(x,m.len/2+E,-6,14)
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setIndex(I)
 const o=new T.Mesh(G,ecranMat13());o.position.set(m.x,0,m.z);o.rotation.y=m.ry;o.renderOrder=-6;o.userData.ecran=true;g.add(o)
}
// Quand l'œil est passé derrière le mur, celui-ci s'efface avec sa cage : les premières marches restent, sous les pieds de celui qui les prend.
function pas9(r,q){
 const m=murDe(r,q.cote),B=decors9.bois[r.decor.bois]||decors9.bois.origine,F=new Parement(),M=new Mason(),g=group(town),X=q.w/2+joue9,H9=giron9*pente9;q.pas?.traverse(o=>o.geometry?.dispose());q.pas?.parent?.remove(q.pas);q.pas=g;g.userData.q=r.k;g.visible=false
 F.at(m.x,0,m.z,m.ry,()=>M.at(m.x,0,m.z,m.ry,()=>{if(q.genre==='porte'){F.pave(q.u,-.08,.55,2*X,.16,1.1,30,'blrt');return}
  if(q.genre==='descend')F.pave(q.u,-.09,.08,2*X,.17,.16,q.pierre?26:28,'blrt')
  for(let i=0;i<5;i++){const y=(q.genre==='monte'?i+1:-i-1)*H9,z=.16+(i+.5)*giron9,e=q.genre==='monte'?y:.17;if(q.pierre)F.pave(q.u,y-e/2,z,2*X,e,giron9,26,'fblrt');else M.box(q.u,y-e/2,z,2*X,e,giron9+.01,mixColor(B.a,0xb07a45,.42),3)}}))
 if(F.n)F.build(g);if(M.n)M.build(g)
}
const jours9=[] // les pans de ciel au bout des portes suivent l'heure
function embrasure9(g,q,m){const D=(q.fond||1.75)-.01,X=q.w/2+.09,H=q.h+.1,P=[],C=[],I=[],E=q.dedans?[[0,0x8a6a48],[.3,0xb98a58],[.62,0xe8c08a],[1,0xc99a62]]:[[0,0x7fa04e],[.24,0x9dbb62],[.25,0xc9b48c],[.50,0xd8c49c],[.51,0xbfe2fb],[1,0x7fc4f6]];E.forEach(([v,c],i)=>{const k=new T.Color(c);for(const s of [-1,1]){P.push(q.u+s*X,v*H,D);C.push(k.r,k.g,k.b)}if(i)I.push(2*i-2,2*i,2*i-1,2*i-1,2*i,2*i+1)})
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('color',new T.Float32BufferAttribute(C,3));G.setIndex(I);const o=group(g,m.x,0,m.z);o.rotation.y=m.ry;o.add(new T.Mesh(G,jour))}
// ---- Bâtir ------------------------------------------------------------------------------------------
const loger9=(r,fn)=>{const n=town.children.length;fn();for(const o of town.children.slice(n)){o.userData.q=r.k;if(roomNow!==r)o.visible=roomNow===null&&!roam.active?o.visible:false}seen=''}
function mur9(r,c){ // une paroi : son parement, sa cage, ses bois
 const m=murDe(r,c),W=r.cotes[c],g=group(town),F=new Parement(),K=new Parement(),haut=W.haut||(()=>r.h);g.userData={face:W.face||[m.nx,m.nz],cote:c};r.walls.push(g);r.murs[c]=g
 const trous=[...(W.baies||[]).map(b=>[b.u-b.w/2,b.u+b.w/2,-.01,b.h]),...(W.fenetres||[]).map(f=>[f.u-f.w/2,f.u+f.w/2,f.y-f.h/2,f.y+f.h/2]),...(W.vides||[])]
 // Les vitres laissent voir la vraie ville (panorama.js) ; sans elle, un vitrail lumineux.
 const clair=typeof alentour9==='object'&&!!alentour9.vitrer?.(r,c,g)
 F.at(m.x,0,m.z,m.ry,()=>{percer9(F,m.len,haut,trous,1,W.coupes||[]);for(const f of W.fenetres||[])baieVitree9(F,f,clair&&f.dehors!==false);W.maconnerie?.(F)})
 g.userData.bois=group(g);F.build(g);bois9b(r,c);barrage9(r,c,g);return g
}
// Bois et cages : ce qui se rebâtit quand on change la teinte ou le décor des murs.
function bois9b(r,c){
 const g=r.murs[c],m=murDe(r,c),W=r.cotes[c],h=g.userData.bois;h.traverse(o=>o.geometry?.dispose());h.clear();const M=new Mason(),F=new Parement();M.at(m.x,0,m.z,m.ry,()=>{F.at(m.x,0,m.z,m.ry,()=>{boiser9(r,c,M);for(const q of r.issues)if(q.cote===c)cage9(r,q,F,M)})})
 if(M.n)M.build(h);if(F.n)F.build(h);for(const q of r.issues)if(q.cote===c){if(q.genre==='porte'&&!(typeof alentour9==='object'&&alentour9.porte?.(r,q)))embrasure9(h,q,m);if(!r.jardin)pas9(r,q)}
}
function sol9(r){ // le plancher, et la tranche de la maison sous lui
 const F=new Parement(),M=new Mason();F.at(r.x,0,r.z,0,()=>{if(r.dalle9)r.dalle9(F);else F.face([[-r.w/2,0,-r.d/2],[r.w/2,0,-r.d/2],[r.w/2,0,r.d/2],[-r.w/2,0,r.d/2]],[0,1,0],0)});F.build(town)
 if(!r.dalle9){M.box(r.x,-.17,r.z,r.w+.02,.30,r.d+.02,0x4a2e20,11,{skip:'t'});for(let i=0;i<9;i++)for(const s of [-1,1])M.box(r.x+mix(-r.w/2+.3,r.w/2-.3,i/8),-.17,r.z+s*(r.d/2+.03),.16,.20,.09,0x6b4a30,3);M.build(town,{cast:false})}
}
const habiller9=(r,g)=>{if(g!=='sol'&&r.murs)for(const c in r.murs)bois9b(r,c);r.surDecor?.(g);if(roomNow===r)interieur.regler(r)}
function batir9(r){
 if(r.bati)return;r.bati=true;r.murs={};const fen=[];for(const c in r.cotes){const m=murDe(r,c);for(const f of r.cotes[c].fenetres||[]){const p=dansVille(r,{cote:c,u:f.u},0,.1);fen.push([p.x-r.x,f.y,p.z-r.z,-m.nx,-m.nz,f.w/2,f.h/2,f.force??1,f.soleil?0:1])}}
 r.fen=fen.sort((p,q)=>p[8]-q[8]).slice(0,3)
 loger9(r,()=>{sol9(r);for(const c in r.cotes)mur9(r,c);r.garnir?.(r);rayons9(r);for(const q of r.issues)if(!ouvert9(q)&&q.achat)barrer9(r,q)})
}
// Rayons de lumière : le jour des fenêtres pris dans la poussière. Un seul maillage par pièce. Ses nappes se fondent l'une dans l'autre au lieu de s'additionner : le banc de fenêtre reste lisible dessous.
let rayon9=null
function rayons9(r){
 if(R.software||!r.fen?.length||!r.rai)return;const d=V(...r.rai).normalize(),P=[],U=[],I=[];let n=0
 for(const [x,y,z,nx,nz,hw,hh,force] of r.fen){const c=d.x*nx+d.z*nz;if(c<.12)continue;const tx=-nz,tz=nx,L=min(5.2,(y+hh)/max(.2,-d.y));for(let i=0;i<6;i++){const b=(i+.5)/6*2-1;for(const [a,l] of [[-1,0],[1,0],[1,1],[-1,1]]){P.push(r.x+x+tx*a*hw+d.x*L*l,y+b*hh+d.y*L*l,r.z+z+tz*a*hw+d.z*L*l);U.push(a,l,b,force*c)}I.push(n,n+1,n+2,n,n+2,n+3);n+=4}
  for(let i=0;i<4;i++){const a=(i+.5)/4*2-1;for(const [b,l] of [[-1,0],[1,0],[1,1],[-1,1]]){P.push(r.x+x+tx*a*hw+d.x*L*l,y+b*hh+d.y*L*l,r.z+z+tz*a*hw+d.z*L*l);U.push(b,l,a,force*c)}I.push(n,n+1,n+2,n,n+2,n+3);n+=4}}
 if(!n)return;const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('trait',new T.Float32BufferAttribute(U,4));G.setIndex(I)
 rayon9??=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcColorFactor,fog:false,uniforms:{uVoile:ciel.commun.uVoile,uTemps:airs.uTime,uJourC:interieur.u.uJourC,uAxe:{value:V(0,-1,0)},uMoi:{value:new T.Vector2()}},vertexShader:'attribute vec4 trait;varying vec4 q;varying vec3 w,v;void main(){q=trait;w=position;v=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec4 q;varying vec3 w,v;uniform sampler2D uVoile;uniform float uTemps;uniform vec3 uJourC,uAxe;uniform vec2 uMoi;void main(){float n=texture2D(uVoile,w.xy*.13+vec2(uTemps*.006,w.z*.11)).r,m=texture2D(uVoile,w.zy*.37-vec2(0.,uTemps*.012)).g,a=smoothstep(1.,.72,abs(q.x))*smoothstep(.02,.24,q.y)*pow(1.-q.y,1.15)*(.45+.9*n)*(.8+.4*m)*q.w*mix(1.,.16,smoothstep(.55,.95,abs(dot(normalize(v),uAxe))))*smoothstep(.5,2.6,length(v))*mix(smoothstep(.34,1.05,length(w.xz-uMoi)),1.,smoothstep(1.9,2.5,w.y))*smoothstep(.35,1.75,w.y);gl_FragColor=vec4(linearToOutputTexel(vec4(uJourC*a*.042,1.)).rgb*.62,1.);}'}) // uMoi : la poussière s'ouvre autour du chevalier, sinon les nappes de lumière le coupaient d'un trait net. Elle se fond avant les meubles et le sol, pour la même raison : sur le côté d'un banc, chaque nappe laissait une marche
 const m=new T.Mesh(G,rayon9),axe=toWorld(d.x,d.z);m.onBeforeRender=()=>{rayon9.uniforms.uAxe.value.set(axe.x,d.y,axe.z);rayon9.uniforms.uMoi.value.set(here.x,here.z)};m.renderOrder=4;m.userData.rayon=true;town.add(m);r.rayon=m
}
// Les toits, voûtes et fermes s'effacent quand ils passeraient entre l'œil et la pièce.
const drawRoom9=drawRoom
drawRoom=()=>{
 drawRoom9();const r=roomNow;if(!r?.hauts)return;const c=toTown(camera.position.x,camera.position.z),plan=pastime?.kind==='nid'||tournette13.la&&!tournette13.leve,y=camera.position.y
 for(const g of r.hauts){const u=g.userData;if(u.plan)g.visible=!plan&&(c.x-r.x)*u.plan[0]+y*u.plan[1]+(c.z-r.z)*u.plan[2]>u.plan[3];else if(u.ferme!==undefined){const p=here.z-r.z,D=here.z-c.z;g.visible=!plan&&abs(D)>2.2&&(u.ferme-p)*Math.sign(D)>.7}}
 if(r.rayon)r.rayon.visible=!plan
}
// Les premières marches ne paraissent que là, et seulement mur effacé.
{const avant=drawRoom;drawRoom=()=>{avant();const r=roomNow;if(!r?.issues)return;for(const q of r.issues)if(q.pas){const [X,Z]=dansMur(r,q,here.x,here.z);q.pas.visible=!r.murs[q.cote].visible&&Z>-.5&&abs(X)<q.w/2+.2}}}
// ---- La salle du bas s'ouvre ---------------------------------------------------------------------------
Object.assign(home,{surDecor(){for(const g of this.hauts||[])g.userData.charpente?.()},issues:[],origine:{sol:'chene',mur:'creme',bois:'origine'},rai:[.62,-.60,.30]});home.decor={...home.origine,...etages.decor.logis}
home.cotes={
 nord:{baies:[{u:.80,w:1.30,h:2.35},{u:-.56,w:1.22,h:2.24,pierre:true}],masques:[[1.72,3.68,0,1.62]],maconnerie:F=>arc9(F,-.56,1.22,2.24,true)},
 est:{baies:[{u:1.6,w:1.16,h:2.2}]},
 ouest:{fenetres:[{u:-1.1,y:1.95,w:1.15,h:1.35,soleil:true}]},
 sud:{baies:[{u:0,w:1.24,h:2.3}],fenetres:[{u:-2.9,y:1.9,w:1.1,h:1.25},{u:2.9,y:1.9,w:1.1,h:1.25}]}}
// Un arc de pierre autour d'une baie basse : claveaux et piédroits. serre : à droite, la baie voisine est tout contre, le piédroit se fait mince.
function arc9(F,u,w,h,serre=false){const R=w/2,y=h-.42;for(const s of [-1,1]){const g=serre&&s>0?.10:.24;for(let j=0;j<4;j++)F.pave(u+s*(R+g/2-.012),y*(j+.5)/4,-.055,g+(g>.2?(j%2)*.05:0),y/4-.012,.13,26,'flrtu');const n=5;for(let i=0;i<n;i++){const v0=PI/2*i/n,v1=PI/2*(i+1)/n,p=(v,k)=>[u+s*sin(v)*(R+k),y+cos(v)*(.42+k*.9)],[a,b]=[p(v0,0),p(v1,0)],[c,d]=[p(v1,g),p(v0,g)];F.face([[...a,-.12],[...b,-.12],[...c,-.12],[...d,-.12]],[0,0,-1],26,{k:i%2?1:.88});F.face([[...a,-.12],[...b,-.12],[...b,.02],[...a,.02]],[-s*sin(v0),-1,0],26,{k:.7});F.face([[...c,-.12],[...d,-.12],[...d,.0],[...c,.0]],[s,1,0],26,{k:.95})
  F.face([[...a,-.002],[...b,-.002],[u+s*R,h,-.002],[u+(i?s*R:s*sin(v0)*R),h,-.002]],[0,0,-1],26,{k:.8})}}}
// Le plafond de la salle du bas : des planches entre des solives, une maîtresse poutre. Il s'efface dès que l'œil passe au-dessus.
function plafond9(r){
 r.hauts??=[];const g=group(town),h=r.h+.05;g.userData={plan:[0,-1,0,-(r.h-.06)]};r.hauts.push(g);const F=new Parement();F.at(r.x,0,r.z,0,()=>F.face([[-r.w/2-.2,h,-r.d/2-.2],[r.w/2+.2,h,-r.d/2-.2],[r.w/2+.2,h,r.d/2+.2],[-r.w/2-.2,h,r.d/2+.2]],[0,-1,0],28,{k:.80,t:[1,0,0]}));F.build(g,{receive:false})
 const k=group(g);g.userData.charpente=()=>{k.traverse(o=>o.geometry?.dispose());k.clear();const M=new Mason(),p=(decors9.bois[r.decor.bois]||decors9.bois.origine).a;M.at(r.x,0,r.z,0,()=>{const n=Math.round(r.w/.86);for(let i=0;i<=n;i++)M.box(mix(-r.w/2+.12,r.w/2-.12,i/n),r.h-.045,0,.13,.19,r.d+.1,p,3,{skip:'tfb'})});M.build(k,{cast:false,receive:false}).userData.sand=!R.software};g.userData.charpente()
}
works.push(()=>{const q=quarter;home.garnir=r=>{ // la porte de la rue, son porche et son vantail : portes.js
  const g=r.murs.sud,m=murDe(r,'sud'),M=new Mason(),R9=.62,b=R9+.3,e=1.62,h=2.3;M.at(m.x,0,m.z,m.ry,()=>{for(const s of [-1,1]){craft.face(M,[[s*R9,0,.031],[s*R9,0,.28],[s*R9,h,.28],[s*R9,h,.031]],[-s,0,0],oak,3);craft.face(M,[[s*b,0,.27],[s*b,0,e],[s*b,h+.12,e],[s*b,h+.12,.27]],[-s,0,0],0xf0cf9a,1,[.62,.95,1.05,.74])}
   craft.face(M,[[-b,h+.12,.27],[b,h+.12,.27],[b,h+.12,e],[-b,h+.12,e]],[0,-1,0],0x6a4430,3,[.6,.6,.9,.9]);craft.face(M,[[-b,0,0],[b,0,0],[b,0,e],[-b,0,e]],[0,1,0],limestone,10,[.7,.7,1.1,1.1])});M.build(g,{cast:false});battantDeSalle(r,g,r);ecran13(r,'sud',g,[[0,b+.02,h+.14,e+.02]])
  plafond9(r)}
 batir9(home)})
{const der=works.pop();quarter='logis';works.push(der)} // ce chantier appartient à la maison
// ---- La grande chambre -------------------------------------------------------------------------------
// Sous le toit : murs bas, rampants entre chevrons, deux lucarnes, deux fermes de chêne, et la grande verrière du pignon.
const genou9=1.62,rampant9=.94,faite9=genou9+rampant9*4.8,hautRampant=x=>genou9+rampant9*(4.8-abs(x))
const chambre=piece9('chambre',{x:-210,z:60,w:9.6,d:7.6,h:genou9,haut:4.6,zoom:7.3,milieu:[0,-.5],origine:{sol:'chene',mur:'creme',bois:'brun'},rai:[-.16,-.56,-.80],lights:[[1.9,2.3,-1.2,11,true],[-.4,2.2,2.0,12]],murs9:[0,PI],clou:1.72,plafond:3.2,lustre:1.2,
 fixes:[[0,3.42,2.7,.78],[2.75,3.55,1.1,.7]],libres:[[0,-3.0,1.6,1.7],[-3.3,2.95,1.35,1.7]],pris:L=>abs(sin(L))>.5?[[-9,9]]:cos(L)>0?[[-1.45,1.45],[-4.2,-2.6],[2.1,3.4]]:[[-.95,.95]]})
Object.assign(chambre,{cotes:{
 nord:{haut:hautRampant,coupes:[0],sansSabliere:true,sansPoteaux:true,baies:[{u:-3.3,w:1.04,h:1.98,pierre:true}],fenetres:[{u:0,y:1.90,w:2.40,h:1.70,cols:3,rangs:[.30],soleil:true,force:1,ouvre:true}],maconnerie:F=>arc9(F,-3.3,1.04,1.98),
  bois:(M,p)=>{for(const s of [-1,1])M.box(s*2.4,(genou9+faite9)/2-.06,-.08,hypot(4.8,faite9-genou9),.20,.20,p,3,{rz:s*-atan2(faite9-genou9,4.8)});M.box(0,3.05,-.08,6.4,.19,.18,p,3);M.box(0,4.55,-.08,.17,2.9,.17,p,3,{skip:'tu'});M.box(0,4.30,-.075,3.7,.15,.16,p,3);for(const s of [-1,1]){M.box(s*1.62,1.5,-.075,.17,2.95,.18,p,3,{skip:'tu'});M.box(s*.75,3.68,-.07,.12,1.45,.13,p,3,{rz:s*-.80});M.box(s*4.71,genou9/2,-.075,.17,genou9,.18,p,3,{skip:'tu'})}}},
 sud:{haut:hautRampant,coupes:[0],sansSabliere:true,sansPoteaux:true,baies:[{u:0,w:1.30,h:2.2}],bois:(M,p)=>{for(const s of [-1,1])M.box(s*2.4,(genou9+faite9)/2-.06,-.08,hypot(4.8,faite9-genou9),.20,.20,p,3,{rz:s*-atan2(faite9-genou9,4.8)});M.box(0,3.05,-.08,6.4,.19,.18,p,3);M.box(0,4.55,-.08,.17,2.9,.17,p,3,{skip:'tu'});M.box(0,4.30,-.075,3.7,.15,.16,p,3)}},
 est:{haut:x=>abs(x+.5)<.56?2.56:genou9,coupes:[-1.06,.06],sansPoteaux:true,sansSabliere:true,soubassement:false,fenetres:[{u:-.5,y:1.80,w:.86,h:1.06}],bois:(M,p)=>lucarne9(M,p,-.5)},
 ouest:{haut:x=>abs(x-.5)<.56?2.56:genou9,coupes:[-.06,1.06],sansPoteaux:true,sansSabliere:true,soubassement:false,fenetres:[{u:.5,y:1.80,w:.86,h:1.06}],bois:(M,p)=>lucarne9(M,p,.5)}},
 surDecor(){for(const g of this.hauts||[])if(g.userData.charpente)g.userData.charpente()},
 garnir(r){
  r.hauts=[];const L=hypot(4.8,faite9-genou9),A=atan2(faite9-genou9,4.8),D=r.d/2,zl=.5,cale=(2.56-genou9)/rampant9
  for(const s of [-1,1]){ // un rampant : enduit entre les chevrons, percé pour la lucarne
   const g=group(town),F=new Parement(),n=[-s*rampant9,-1,0],q=(x,z)=>[s*x,hautRampant(x),z],e=4.8-cale;g.userData={plan:[-s*sin(A),-cos(A),0,-(4.8*sin(A)+genou9*cos(A))+.02],cote:s};r.hauts.push(g)
   F.at(r.x,0,r.z,0,()=>{F.face([q(4.8,-D),q(4.8,zl-.56),q(e,zl-.56),q(e,-D)],n,27,{k:[.88,.88,1,1]});F.face([q(4.8,zl+.56),q(4.8,D),q(e,D),q(e,zl+.56)],n,27,{k:[.88,.88,1,1]});F.face([q(e,-D),q(e,D),q(0,D),q(0,-D)],n,27,{k:[1,1,.82,.82]})
    for(const f of [-1,1])F.face([[s*4.8,genou9,zl+f*.56],[s*4.8,2.56,zl+f*.56],[s*e,2.56,zl+f*.56]],[0,0,-f],27,{k:[1,1.2,.95]});F.face([[s*4.8,2.56,zl-.56],[s*4.8,2.56,zl+.56],[s*e,2.56,zl+.56],[s*e,2.56,zl-.56]],[0,-1,0],27,{k:[1.15,1.15,.9,.9]})});F.build(g)
   const h=group(g);g.userData.charpente=()=>{h.traverse(o=>o.geometry?.dispose());h.clear();const M=new Mason(),B=decors9.bois[r.decor.bois]||decors9.bois.brun,p=B.a;M.at(r.x,0,r.z,0,()=>{
     for(let i=0;i<=8;i++){const z=mix(-D+.1,D-.1,i/8);if(abs(z-zl)<.5)M.box(s*(e/2),hautRampant(e/2)-.075,z,L*(e/4.8),.13,.11,p,3,{rz:-s*A,skip:'t'});else M.box(s*2.4,hautRampant(2.4)-.075,z,L,.13,.11,p,3,{rz:-s*A,skip:'t'})}
     M.box(s*2.45,hautRampant(2.45)-.17,0,.20,.18,r.d,p,3,{rz:-s*A});for(const f of [-1,1])M.box(s*((4.8+e)/2),hautRampant((4.8+e)/2)-.05,zl+f*.60,L*(cale/4.8)+.1,.12,.10,p,3,{rz:-s*A});M.box(s*(e+.02),2.50,zl,.12,.13,1.3,p,3);M.box(s*4.78,genou9+.0,-D/2+zl/2-.28,.16,.13,D+zl-.56,p,3);M.box(s*4.78,genou9+.0,D/2+zl/2+.28,.16,.13,D-zl-.56,p,3)
     M.box(0,faite9-.12,0,.20,.22,r.d,p,3)});M.build(h,{cast:false})};g.userData.charpente()
  }
  for(const z of [-1.55,1.75]){const g=group(town);g.userData={ferme:z};r.hauts.push(g);g.userData.charpente=()=>{g.traverse(o=>o.geometry?.dispose());g.clear();const M=new Mason(),p=(decors9.bois[r.decor.bois]||decors9.bois.brun).a,y=2.98,x=4.8-(y-genou9)/rampant9;M.at(r.x,0,r.z+z,0,()=>{
    M.box(0,y,0,2*x+.1,.24,.22,p,3);M.box(0,(y+faite9)/2,0,.19,faite9-y-.2,.19,p,3,{skip:'tu'});for(const s of [-1,1]){M.box(s*x/2,(y+faite9)/2-.10,0,hypot(x,faite9-y)*.99,.19,s>0?.19:.182,p,3,{rz:-s*atan2(faite9-y,x)});M.box(s*.86,y+.86,0,.13,1.95,.13,p,3,{rz:-s*.72});M.box(s*(x-.32),y-.30,0,.12,.80,.12,p,3,{rz:s*.80})}M.ball(0,y-.15,0,.10,.09,.10,p,3,9)});M.build(g)};g.userData.charpente()}
  // Le banc de fenêtre et ses coussins, le conduit de l'âtre qui traverse la chambre.
  const M=new Mason(),F=new Parement(),o=livery(),N=r.d/2;M.at(r.x,0,r.z,0,()=>{M.box(0,.22,N-.36,2.62,.40,.62,0x7a4a2c,11);M.box(0,.44,N-.37,2.74,.06,.70,0xa9713f,3);for(let i=-1;i<=1;i++){M.box(i*.86,.21,N-.68,.70,.28,.03,0x8a5a34,11);M.ball(i*.86,.24,N-.705,.022,.022,.018,brass,0,7);M.box(i*.86,.51,N-.36,.80,.10,.54,i?o.main:o.two,9,{soft:.33})}
   for(const [x,c,t9] of [[-1.05,o.hem,.3],[1.08,o.main,-.35]])M.at(x,.72,N-.20,0,()=>M.box(0,0,0,.40,.36,.13,c,9,{soft:.34}),{rx:.28,rz:t9})})
  F.at(r.x+2.75,0,r.z+N,0,()=>{const w=.50,D9=-.46,h=x=>hautRampant(2.75+x)-.02;F.face([[-w,0,D9],[w,0,D9],[w,h(w),D9],[-w,h(-w),D9]],[0,0,-1],20,{z:.02});for(const s of [-1,1])F.face([[s*w,0,D9],[s*w,0,0],[s*w,h(s*w),0],[s*w,h(s*w),D9]],[s,0,0],20,{z:.02});F.pave(0,.10,D9/2-.03,2*w+.10,.20,-D9+.06,26,'flrt');F.pave(0,1.30,D9/2-.05,2*w+.14,.10,-D9+.10,26,'flrtu')})
  M.at(r.x+2.75,1.35,r.z+N-.30,0,()=>{taper5(M,-.30,0,0,.17);taper5(M,-.18,0,.05,.11);M.lathe(.22,0,.02,[[.05,0],[.075,.09],[.045,.17],[.06,.21]],0x3f6f9a,4,12);for(let i=0;i<5;i++){const v=i*1.26;M.strand([[.22,.19,.02],[.22+.05*sin(v),.32,.02+.05*cos(v)],[.22+.10*sin(v),.40+.02*(i%2),.02+.08*cos(v)]],()=>.006,0x4f7f38,0,4);M.ball(.22+.10*sin(v),.42+.02*(i%2),.02+.08*cos(v),.032,.03,.032,i%2?0xf6c244:0xf59ab8,0,6)}})
  M.build(town);F.build(town)
  wall(r.x,r.z+N-.38,2.75,.76,false);wall(r.x+2.75,r.z+N-.24,1.05,.52,false)
 }})
const lucarne9=(M,p,u)=>{for(const s of [-1,1])M.box(u+s*.54,1.86,-.05,.11,1.32,.13,p,3,{skip:'tu'});M.box(u,2.49,-.05,1.2,.11,.15,p,3)}
// ---- Les passages -------------------------------------------------------------------------------------
passage9('logis','nord',.80,1.30,2.35,'monte','chambre','sud',0,1.30,2.2)
// La cave et la cour : annexes.js
// ---- Passer d'une pièce à l'autre -----------------------------------------------------------------------
// Un clin d'œil d'un dixième de seconde, pendant que le chevalier continue de marcher : ni la vue ni le pas ne sautent.
const clin9=fn=>{const o=$('#veil');if(!vraiJeu||!o?.classList||typeof o.append!=='function'){fn();return}
 veiled=true;o.style.transitionDuration='.12s';o.classList.add('on');setTimeout(()=>{fn();setTimeout(()=>{o.classList.remove('on');veiled=false;setTimeout(()=>{o.style.transitionDuration=''},160)},70)},135)}
function franchir9(r,q){
 if(etages.route)return;etages.route=true;const v=rooms[q.vers],j=v.issues.find(o=>o.vers===r.k),p=dansVille(r,q,0,q.long-.35);batir9(v)
 if(vraiJeu)mene([[p.x,p.z]],0,()=>{},3.1);clin9(()=>{if(roomNow===r)entrer9(v,j,r);etages.route=false})
}
function entrer9(v,j,avant){ // on ressort de l'autre côté du même passage, du même pas
 roomNow=v;for(const k of ['sky','back','monte'])v[k]=avant[k];const p=dansVille(v,j,0,vraiJeu?(j.genre==='porte'?.75:1.05):-.9),q=dansVille(v,j,0,-1.25),w=toWorld(p.x,p.z)
 a.x=w.x;a.z=w.z;a.h=gateAngle+atan2(p.x-q.x,p.z-q.z);here=p;a.floor=ground(p.x,p.z);for(const l of a.legs){l.px=null;l.swing=null}a.cape.reset?.();goal=null
 passe=null;if(vraiJeu)mene([[q.x,q.z]],0,null,3.3);dedans9(v)
}
function dedans9(v){ // l'air du lieu : pénombre des salles, ou plein ciel de la cour
 zoom=v.zoom||7.4;kept=null;seen='';hudKey='';lens.indoor=v.dehors?0:1;backdrop.visible=!!v.dehors;const [k,n]=moodGoal();lens.dusk=k;lens.night=n;world.background=v.dehors?v.sky||world.background:new T.Color(0x120c14);v.enter?.(v);say(v.name,1.8);signal('room',{k:v.k})
}
// Être posé dans une pièce de la maison sans marcher : raccourcis de l'accueil.
etages.aller=k=>{const v=rooms[k],r=roomNow;if(!v||!r||v===r||!(k==='logis'||etages.ouvert.includes(k)))return false;batir9(v);roomNow=v;for(const q of ['sky','back','monte'])v[q]=r[q];const p={x:v.x+(v.milieu?.[0]||0),z:v.z+(v.milieu?.[1]??-.6)},w=toWorld(p.x,p.z);a.x=w.x;a.z=w.z;here=p;a.floor=0;passe=null;dedans9(v);return true}
{const avant=pousse;pousse=d=>{const r=roomNow
 if(r?.issues&&!veiled&&!etages.route&&!pastime&&!sheet&&!speech)for(const q of r.issues)if(ouvert9(q)){const [X,Z]=dansMur(r,q,here.x,here.z);if(abs(X)<q.w/2&&Z>(q.genre==='porte'?.42:.98)&&(!passe||!passe.fin)){franchir9(r,q);break}}
 avant(d);if(etages.ouvrage)etages.ouvrage(d)}}
listeners.push((name,e)=>{if(name==='room'){const r=roomNow||rooms[e.k];if(r)interieur.regler(r)}else if(name==='look'&&!sheet)oublier9()})
// L'écu de la hotte, les coupes et le cadre aux plumes tiennent au mur du fond : quand il s'efface, eux aussi. On les sépare du reste de la salle, pièce par pièce.
function decrocher9(r){
 const m=den?.children.find(o=>o.isMesh&&o.geometry.index),g=m?.geometry;if(!g||m.userData.trie)return;m.userData.trie=true;const P=g.attributes.position.array,I=g.index.array,A=[],B=[];let i=0
 while(i<I.length){let fin=-1,bas=1e9,k=i,y=1e9,z=1e9;for(;k<I.length;k+=3){const u=min(I[k],I[k+1],I[k+2]);if(u>fin&&k>i)break;bas=min(bas,u);fin=max(fin,I[k],I[k+1],I[k+2])}for(let v=bas;v<=fin;v++){y=min(y,P[v*3+1]);z=min(z,P[v*3+2])}(y>1.1&&z>2.6?B:A).push([i,k]);i=k}
 if(!B.length)return;const tri=L=>{const J=new I.constructor(L.reduce((n,[a,b])=>n+b-a,0));let n=0;for(const [a,b] of L){J.set(I.subarray(a,b),n);n+=b-a}return new T.BufferAttribute(J,1)},G=new T.BufferGeometry();for(const k in g.attributes)G.setAttribute(k,g.attributes[k]);G.setIndex(tri(B));g.setIndex(tri(A));G.computeBoundingSphere()
 const h=group(town,r.x,0,r.z),n=new T.Mesh(G,m.material);n.castShadow=m.castShadow;n.receiveShadow=m.receiveShadow;n.userData.scenery=true;h.add(n);h.userData={q:r.k,face:[0,1]};(r.hung??=[]).push(h)
}
{const avant=home.enter;home.enter=r=>{avant(r);decrocher9(r);home.surDecor?.()}}
// L'œil recule parfois jusque dans une armoire ou un ciel de lit rangé contre le mur : le meuble où il entre s'efface, et le grand meuble qui cacherait le chevalier aussi, comme le mur derrière lui.
{const avant=drawRoom,o=V(),p=V();drawRoom=()=>{avant();if(!roomNow||pastime?.kind==='nid'||sheet?.fixe)return;for(const g of nidMeshes){if(g.userData.nid&&['mur','plafond'].includes(nidGoods[g.userData.nid.k]?.kind))continue
 const m=g.children.find(m=>m.isMesh);if(!m)continue;const q=m.geometry;if(!q.boundingBox)q.computeBoundingBox();const B=q.boundingBox;if(B.max.y<1)continue;o.copy(camera.position);p.set(a.x,a.floor+1.15,a.z);g.updateWorldMatrix(true,false);g.worldToLocal(o);g.worldToLocal(p)
 const dans=(v,e)=>v.x>B.min.x-e&&v.x<B.max.x+e&&v.y>B.min.y-e&&v.y<B.max.y+e&&v.z>B.min.z-e&&v.z<B.max.z+e;let cache=dans(o,.42)
 if(!cache&&B.max.y>1.3&&!dans(p,.12)){let u=0,v=1;for(const k of 'xyz'){const d=p[k]-o[k]||1e-6,s=(B.min[k]+.06-o[k])/d,r=(B.max[k]-.06-o[k])/d;u=max(u,min(s,r));v=min(v,max(s,r))}cache=u<v}
 g.visible=!cache}}}
// ---- Les passages barrés, la pancarte et l'achat ----------------------------------------------------------
let pancartes9=null
function pancarte9(g,clef,x,y,z,rz=0){ // une planchette peinte : le nom, le prix, une pièce d'or
 const M=new Mason();M.at(x,y,z,0,()=>{M.box(0,0,0,.98,.54,.045,0xd9b77e,11);for(const s of [-1,1]){M.box(0,s*.275,-.012,1.04,.045,.06,0x7a4a2c,3);M.box(s*.50,0,-.012,.045,.58,.06,0x7a4a2c,3);for(const q of [-1,1])M.ball(s*.44,q*.21,-.030,.018,.018,.012,iron,0,6)}M.strand([[-.30,.28,0],[0,.52,.01],[.30,.28,0]],()=>.010,0xc9a56b,9,5);M.ball(0,.52,0,.026,.026,.026,iron,0,6)},{rz});const pan=group(g);pan.userData.pancarte9=true;M.build(pan,{cast:false}) // un seul groupe, que la cuisine efface le temps de cuisiner
 if(R.software||typeof document.createElement!=='function')return
 const noms=Object.keys(devis9),i=noms.indexOf(clef);if(!pancartes9){const c=document.createElement('canvas');c.width=512;c.height=1024;const k=c.getContext('2d'),dess=()=>{k.clearRect(0,0,512,1024);noms.forEach((n,j)=>{const Y=j*200,P=devis9[n];k.textAlign='center';k.textBaseline='middle';k.fillStyle='#4a2414';k.font='700 '+(P.nom.length>11?58:76)+'px Georgia,"Times New Roman",serif';k.fillText(P.nom,256,Y+66);k.font='700 72px Georgia,"Times New Roman",serif';const w=k.measureText(P.prix).width,x0=256-(w+74)/2;k.beginPath();k.arc(x0+30,Y+144,29,0,7);k.fillStyle='#e2a01f';k.fill();k.lineWidth=5;k.strokeStyle='#8a5310';k.stroke();k.beginPath();k.arc(x0+30,Y+144,18,0,7);k.lineWidth=3;k.strokeStyle='#fbe08a';k.stroke();k.fillStyle='#4a2414';k.textAlign='left';k.fillText(P.prix,x0+74,Y+148)})};dess()
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;pancartes9=new T.MeshLambertMaterial({map:t,transparent:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}
 const G=new T.PlaneGeometry(.92,.92*200/512*1.22),U=G.attributes.uv;for(let j=0;j<4;j++)U.setXY(j,U.getX(j),1-(i*200+(1-U.getY(j))*200)/1024);const m=new T.Mesh(G,pancartes9),h=group(pan,x,y,z);h.rotation.order='ZYX';h.rotation.z=rz;m.position.z=-.026;m.rotation.y=PI;h.add(m)
}
const planches9=q=>{const w=q.w+.44,h=q.h,r=dice(Math.round(q.u*31+q.w*97+7)),c=[0xa9713f,0x93602f,0xb98350,0x8a5a34];return [[0,h*.20,w,.02],[.02,h*.44,w,-.035],[-.02,h*.86,w,.045],[0,h*.52,hypot(w,h*.60)*.90,atan2(h*.60,w)]].map(([x,y,L,a9],i)=>({x,y,L,a:a9,z:-.14-.045*(i%3===2?1:i===3?2:0),h:r(.17,.23),c:c[i]}))}
const lattes9=(M,p)=>{M.box(0,0,0,p.L,p.h,.038,p.c,3);for(const s of [-1,1])for(const f of [-1,1])M.ball(s*(p.L/2-.11),f*p.h*.26,-.022,.013,.013,.008,iron,0,6)}
function barrer9(r,q){ // planches clouées en travers, pancarte dessus
 const m=murDe(r,q.cote),g=q.barre=group(r.murs[q.cote],m.x,0,m.z),M=new Mason();g.rotation.y=m.ry;for(const p of planches9(q))M.at(q.u+p.x,p.y,p.z,0,()=>lattes9(M,p),{rz:p.a});M.build(g);pancarte9(g,q.clef,q.u,q.h*.62,-.29,.03)
}
function proposer9(q){
 const P=devis9[q.clef],manque=P.prix-purse.coins,m=murDe(rooms[P.de],q.cote);if(etages.ouvert.includes(q.clef))return
 speak('Pernelle, charpentière',P.dit+'\n'+(manque>0?'Il te manque '+manque+' pièce'+(manque>1?'s':'')+' : un duel ou un service, et j’arrive.':P.titre+' : '+P.prix+' pièces.'),manque>0?[['Je reviendrai',hush]]:[['Ouvrir · '+P.prix+' pièces',()=>acheter9(q)],['Plus tard',hush]])
 if(speech)speech.shot={yaw:gateAngle+m.ry+PI-.62,zoom:5.8,pitch:.26,...offsetTo(dansVille(rooms[P.de],q,0,.2).x,dansVille(rooms[P.de],q,0,.2).z),y:.15}
}
// L'achat ne se fait qu'une fois : la pièce s'inscrit avant que les pièces ne partent.
function acheter9(q){
 const k=q.clef,P=devis9[k];if(etages.ouvert.includes(k)||purse.coins<P.prix||!(P.de==='logis'||etages.ouvert.includes(P.de)))return false
 etages.ouvert.push(k);purse.coins-=P.prix;savePurse();sauver9();coinSound();hush();const i=doors.indexOf(q.achat);if(i>=0)doors.splice(i,1);for(const r of [rooms[P.de],rooms[k]])for(const o of r.issues)if(o.clef===k&&!zones.includes(o.zone))zones.push(o.zone)
 signal('logis',{k});chantier9(rooms[P.de],q);return true
}
// Le chantier : trois coups, les planches lâchent l'une après l'autre, copeaux et poussière, et le passage est libre.
let copeaux9=null
function chantier9(r,q){
 const g=q.barre,m=murDe(r,q.cote),libre=()=>{if(g){g.parent?.remove(g);g.traverse(o=>o.geometry?.dispose())}q.barre=null;bois9b(r,q.cote)}
 if(R.software||!vraiJeu||!g){libre();batir9(rooms[q.clef]);a.cheerful=3;say(devis9[q.clef].titre+' est à toi',2.6);return}
 g.traverse(o=>o.geometry?.dispose());g.clear();const L=planches9(q).map((p,i)=>{const o=group(g,q.u+p.x,p.y,p.z),M=new Mason();lattes9(M,p);M.build(o);o.rotation.z=p.a;return {o,p,t0:.62+i*.34,vy:0,vz:0,wx:0,wz:0,sol:false}}),pan=group(g);pancarte9(pan,q.clef,q.u,q.h*.62,-.29,.03)
 copeaux9??=(()=>{const M=new Mason();M.box(0,0,0,.075,.012,.030,0xe0b878,3);const c=M.geometry(),N=new Mason();N.ball(0,0,0,.10,.09,.10,0xe6d6ba,0,7);const f=(G,n)=>{const s=new T.InstancedMesh(G,stoneWork,n);s.frustumCulled=false;s.count=0;town.add(s);return s};return {c:f(c,64),p:f(N.geometry(),40),L:[]}})()
 const K=copeaux9,o3=new T.Object3D(),jet=(x,y,z,n,force)=>{const p=dansVille(r,q,x,z);for(let i=0;i<n;i++){const v=rand()*tau,s=force*(.4+rand());K.L.push({g:i%3===0,x:p.x,y,z:p.z,vx:s*sin(v),vy:i%3===0?.35+rand()*.5:1.2+rand()*2.2,vz:s*cos(v),t:0,d:i%3===0?.9+rand()*.6:1.1+rand()*.9,r:rand()*9,s:.6+rand()*1.1})}if(K.L.length>100)K.L.splice(0,K.L.length-100)}
 K.c.visible=K.p.visible=true;let T9=0,coup=0,fini=false;const cible=dansVille(r,q,0,.1)
 const coups=[.12,.32,.50,.90,1.24,1.58]
 pastime={kind:'chantier',label:'',shot:{yaw:gateAngle+m.ry+PI-.12,zoom:5.8,pitch:.24,k:5,...offsetTo(cible.x,cible.z),y:.05},key(){},end(){pastime=null;hudKey=''},step(d){a.h+=angleDiff(gateAngle+m.ry+PI,a.h)*min(1,d*8)}}
 const cote=hypot(dansVille(r,q,1.25,-1.5).x-r.x,dansVille(r,q,1.25,-1.5).z-r.z)<hypot(dansVille(r,q,-1.25,-1.5).x-r.x,dansVille(r,q,-1.25,-1.5).z-r.z)?1.25:-1.25,recul=dansVille(r,q,cote,-1.55),W9=toWorld(recul.x,recul.z)
 etages.ouvrage=d=>{
  T9+=d;if(!fini){const k=min(1,d*4.5);a.x+=(W9.x-a.x)*k;a.z+=(W9.z-a.z)*k;Object.assign(pastime?.kind==='chantier'?pastime.shot:{},offsetTo(cible.x,cible.z));el('#leavePlay',o=>o.hidden=true)}while(coup<coups.length&&T9>=coups[coup]){const i=coup++;foley(760+i*60,150,.07,.34);foley(2600,900,.03,.16);tone(190+20*(i%2),120,.06,'square',.05);jet((i%3-1)*q.w*.30,q.h*(.3+.17*i%.8),-.2,7,1.0);lens.fov=-.6}
  for(const l of L){if(T9<l.t0)continue;if(!l.vy&&!l.sol){l.vy=.5;l.vz=-(.7+.5*rand());l.wx=-(1.2+2*rand());l.wz=(rand()-.5)*3.2;foley(420,120,.16,.22)}if(!l.sol){l.vy-=9.8*d;l.o.position.y+=l.vy*d;l.o.position.z+=l.vz*d;l.o.rotation.x+=l.wx*d;l.o.rotation.z+=l.wz*d;if(l.o.position.y<.06){l.o.position.y=.045;l.sol=true;l.t1=T9;l.o.rotation.x=-PI/2;foley(210,70,.18,.34);jet(l.o.position.x-q.u,.08,l.o.position.z,9,1.1)}}else if(T9>l.t1+.55)l.o.scale.setScalar(max(.001,1-(T9-l.t1-.55)*3.2))}
  if(T9>.55){pan.position.y-=(T9-.55)*d*7;pan.rotation.z+=d*.9;if(pan.position.y<-1.5)pan.visible=false}
  if(T9>2.25&&!fini){fini=true;libre();if(pastime?.kind==='chantier')pastime.end();a.cheerful=3;cheer(.6);say(devis9[q.clef].titre+' est à toi',2.8)}
  let nc=0,np=0;for(const c of K.L){c.t+=d;if(c.t>c.d)continue;if(c.g){c.vx*=1-2.2*d;c.vz*=1-2.2*d;c.vy*=1-1.6*d}else c.vy-=7*d;c.x+=c.vx*d;c.z+=c.vz*d;c.y+=c.vy*d;if(c.y<.02){c.y=.02;c.vx*=.6;c.vz*=.6;c.vy=0}const u=c.t/c.d;o3.position.set(c.x,c.y,c.z);if(c.g){o3.rotation.set(0,0,0);o3.scale.setScalar(c.s*(.5+1.5*u)*(1-u)*1.35);o3.updateMatrix();if(np<40)K.p.setMatrixAt(np++,o3.matrix)}else{o3.rotation.set(c.r+c.t*9*(c.y>.03),c.r*2,c.r+c.t*7*(c.y>.03));o3.scale.setScalar(c.s*min(1,(1-u)*4));o3.updateMatrix();if(nc<64)K.c.setMatrixAt(nc++,o3.matrix)}}
  K.c.count=nc;K.p.count=np;K.c.instanceMatrix.needsUpdate=K.p.instanceMatrix.needsUpdate=true;if(fini&&T9>4.6){K.L.length=0;K.c.count=K.p.count=0;K.c.visible=K.p.visible=false;etages.ouvrage=null}}
 if(typeof setTimeout==='function')setTimeout(()=>batir9(rooms[q.clef]),60)
}
// ---- Le lit et l'armoire se déplacent comme le reste, et emmènent leur bouton --------------------------------
nidAncres=()=>{for(const [k,id,dx,dz] of [['lit_maison','lit',1.3,-.6],['armoire_maison','armoire',0,-1.12]]){const d=doors.find(o=>o.id===id);if(!d)continue;let lieu=null,o=null;for(const [p,L] of [['logis',nid.pose],...Object.entries(nid.salles||{})]){const q=L.find(o=>o.k===k);if(q&&(p==='logis'||etages.ouvert.includes(p)||rooms[p]?.bien)){lieu=rooms[p];o=q;break}}
 if(!o){d.x=d.z=-999;d.piece=null;continue}
 // Du côté où il reste de la place pour se tenir debout.
 const at=(x,z)=>{const c=cos(o.h),s=sin(o.h);return {x:lieu.x+o.x+x*c+z*s,z:lieu.z+o.z-x*s+z*c}},ok=p=>p.x>lieu.x0+.5&&p.x<lieu.x1-.5&&p.z>lieu.z0+.5&&p.z<lieu.z1-.5;let p=at(dx,dz);if(!ok(p)&&id==='lit')p=at(-dx,dz);if(!ok(p))p=at(0,-1.55);d.x=p.x;d.z=p.z;d.piece=lieu.k}}
{ // Première ouverture après la mise à jour : le lit garde sa place, l'armoire cède la sienne à l'escalier et trouve un mur libre. Rien d'autre ne bouge.
 const a9=k=>nidTous().flat().some(o=>o.k===k)||nid.stock[k]>0
 for(const [k,L] of [['lit_maison',[[-3.35,2.35,0]]],['armoire_maison',[[-4.12,.36,-PI/2],[4.12,.9,PI/2],[4.12,-3.0+.75,PI/2],[-4.12,-2.75,-PI/2],[1.65,-3.25,PI],[-1.65,-3.25,PI]]]])if(!a9(k)){nidR=home;let o=null;for(const [x,z,h] of L){const q={k,x,z,h};if(nidFits(q)||k==='lit_maison'){o=q;break}}o??=nidRoom(k);if(o)nid.pose.push(o);else nid.stock[k]=1}}
nidAncres()
// ---- Sols, murs et boiseries : on essaie dans la pièce, puis on décide ---------------------------------------
const possede9=(g,k,r=roomNow)=>!decors9[g][k].price||etages.acquis[g].includes(k)||r?.origine?.[g]===k
function essayer9(g,k){const r=roomNow;if(!r?.decor)return;oublier9(false);etages.essai={r,g,k,avant:r.decor[g]};r.decor[g]=k;habiller9(r,g)}
function oublier9(refaire=true){const e=etages.essai;if(!e)return;etages.essai=null;e.r.decor[e.g]=e.avant;if(refaire||e.g!=='sol')habiller9(e.r,e.g)}
function adopter9(g,k){ // payer une fois, garder partout
 const r=roomNow,f=decors9[g][k];if(!r?.decor)return false;if(!possede9(g,k)){if(purse.coins<f.price)return false;etages.acquis[g].push(k);purse.coins-=f.price;savePurse();coinSound();cheer(.4)}
 etages.essai=null;r.decor[g]=k;etages.decor[r.k][g]=k;sauver9();habiller9(r,g);foley(520,240,.14,.16);return true}
const vue9=()=>vuePiece() // regard.js, tournette.js
panes.finition=(body,cta,g)=>{
 const L=decors9[g],r=roomNow,mis=r.decor[g],e=etages.essai?.g===g?etages.essai:null,choix=e?e.k:mis,list=make('div','goods');vue9();tournette13.regarder(g==='plafond')
 for(const [k,f] of Object.entries(L)){const b=make('button','good'+(k===choix?' on':''));b.type='button';b.setAttribute('aria-pressed',String(k===choix));const pose=e?e.avant:mis;b.append(R.software?make('i','meuble'):still('finition',g+'-'+k),make('strong','',f.name),make('small','',k===pose?'En place':possede9(g,k)?'À toi':f.price+' pièces'));b.onclick=()=>{const top=list.parentNode?.scrollTop||0;if(k===(etages.essai?.g===g?etages.essai.avant:r.decor[g])){oublier9()}else essayer9(g,k);foley(900,600,.05,.08);renderSheet();$('#sheetBody').scrollTop=top};list.append(b)}
 const f=L[choix],a9=possede9(g,choix),court=(f.price||0)-purse.coins;cta.hidden=false;cta.disabled=!e||!a9&&court>0;cta.textContent=!e?'En place':a9?'Garder ce décor':court>0?'Il te manque '+court+' pièces':'Acheter · '+f.price;cta.onclick=()=>{if(etages.essai&&adopter9(g,etages.essai.k))renderSheet()}
 $('#sheetNote').textContent=e?'Regarde la pièce : c’est un essai. Il s’efface si tu fermes sans le garder.':'Touche un décor pour l’essayer dans la pièce. Acheté une fois, il sert dans toute la maison.';$('#sheetNote').classList?.toggle('general13',!e);return list
}
if(!R.software){ // les échantillons sont photographiés dans la vraie matière
 const u={};for(const k in interieur.u){const v=interieur.u[k].value;u[k]={value:v?.clone?v.clone():Array.isArray(v)?v.map(q=>q.clone()):v}}u.uTemps=airs.uTime;let m=null;const avant=stagePhoto
 stagePhoto=(k,id)=>{
  if(k!=='finition')return avant(k,id);if(!mannequin)avant('cape',purse.worn.cape);booth.clear();mannequin.root.visible=false;const [g,n]=id.split('-'),f=decors9[g][n];u.uVoile.value=ciel.commun.uVoile.value;m??=matiereInterieure(u);u.uCoins.value.set(-99,-99,99,99);u.uOeilV.value.set(0,heaven+2.2,-2.6);u.uFeu.value.set(.9,heaven+.1,2.4,.55);u.uFeuN.value.set(0,-1);u.uAmb.value.set(.7,.66,.6)
  if(g==='bois'){const M=new Mason();M.box(0,.62,0,1.5,.20,.22,f.a,3);M.box(-.55,.0,.05,.2,1.3,.2,f.a,3);M.box(.12,-.05,.10,1.15,1.1,.05,f.b,11);M.box(.12,-.52,.06,1.15,.14,.10,mixColor(f.b,0,.22),3);M.build(booth,{cast:false});return [[-.5,.35,-2.7],[0,.05,0]]}
  const F=new Parement();if(g==='sol'){u.uSol.value.set(f.s,f.g,f.s===1?f.b:0,0);teindre9(u.uSolA,f.a);teindre9(u.uSolB,f.s===1?0:f.b);F.face([[-1.6,0,-1.4],[1.6,0,-1.4],[1.6,0,2.4],[-1.6,0,2.4]],[0,1,0],0)}
  else{u.uMur.value.set(f.s,f.g||0,2.0,f.s===13?f.b:f.b!==f.a?1:0);teindre9(u.uMurA,f.a);teindre9(u.uMurB,f.s===13?0:f.b);F.face([[-1.3,.35,0],[1.3,.35,0],[1.3,2.0,0],[-1.3,2.0,0]],[0,0,-1],1)}
  const q=new T.Mesh(F.geometry(),m);q.position.y=0;booth.add(q);return g==='sol'?[[.0,1.35,-1.55],[0,0,-.05]]:[[-.45,1.25,-1.75],[0,1.18,0]]}}
//@@ annexes.js
'use strict'
// Les annexes de la maison : le cellier voûté sous la salle, la cour close et son carré de ciel. Mécanique et passages : etages.js.
// ---- Le cellier -----------------------------------------------------------------------------------------
// Une voûte en berceau, trois arcs de pierre, deux foudres couchés, un soupirail d'où tombe un rayon, deux torches.
const berceau9=x=>1.38+1.92*sqrt(max(0,1-(x/4.2)**2)),pans9=18,coupesVoute9=[...Array(pans9+1)].map((_,i)=>-4.2*cos(PI*i/pans9)) // les murs de bout sont coupés aux mêmes points que la voûte : pas un jour entre eux
const boutVoute9=x=>berceau9(x)+.03
const cave=piece9('cave',{x:-210,z:120,w:8.4,d:7.0,h:1.38,haut:3.3,zoom:7.1,milieu:[0,-.6],origine:{sol:'dalles',mur:'pierre',bois:'brun'},rai:[.10,-.74,-.62],lights:[[2.7,2.0,-.2,7.5,true],[-2.7,2.0,-.2,7,true]],murs9:[0,PI],clou:1.62,plafond:3.0,lustre:1.4,
 foyer:{x:3.70,y:1.60,z:0,nx:-1,nz:0,force:.20},fixes:[[-1.95,2.72,1.9,1.5],[.25,2.72,1.9,1.5],[-3.75,-1.55,.62,2.5],[3.95,0,.5,.6],[-3.95,0,.5,.6]],libres:[[0,-2.75,1.6,1.6]],pris:L=>abs(sin(L))>.5?[[-9,9]]:cos(L)>0?[[-9,9]]:[[-.95,.95]]})
Object.assign(cave,{cotes:{
 nord:{haut:boutVoute9,coupes:coupesVoute9,sansSabliere:true,sansPoteaux:true,nu:true,fenetres:[{u:0,y:2.36,w:1.10,h:.54,cols:3,rangs:[],soleil:true,force:1.5}]},
 sud:{haut:boutVoute9,coupes:coupesVoute9,sansSabliere:true,sansPoteaux:true,nu:true,baies:[{u:0,w:1.30,h:2.42,pierre:true}],maconnerie:F=>arc9(F,0,1.30,2.42)},
 est:{sansSabliere:true,sansPoteaux:true,nu:true},ouest:{sansSabliere:true,sansPoteaux:true,nu:true}},
 surDecor(g){if(g==='mur')this.voute?.()},
 garnir(r){
  r.hauts=[];const D=r.d/2,g=group(town);r.voute=()=>{g.traverse(o=>o.geometry?.dispose());g.clear();const s=(decors9.mur[r.decor.mur]||{}).s,F=new Parement(),n=pans9;F.at(r.x,0,r.z,0,()=>{F.nappe((u,v)=>{const h=PI*u,x=-4.2*cos(h);return [[x,1.38+1.92*sin(h),mix(-D,D,v)],[cos(h)/4.2,-sin(h)/1.92,0]]},n,6,[11,12,14,15].includes(s)?1:26,{uv:(u,v)=>[mix(-D,D,v),u*9.8],k:(u,v)=>.80+.2*sin(PI*u)})});F.build(g)};r.voute()
  // Les arcs doubleaux et leurs piliers engagés.
  for(const z of [-2.35,0,2.35]){const a9=group(town),F=new Parement();a9.userData={ferme:z};r.hauts.push(a9);F.at(r.x,0,r.z+z,0,()=>{const n=16,p=(i,k)=>{const h=PI*i/n;return [-(4.2-k)*cos(h),1.38+(1.92-k)*sin(h)]};for(let i=0;i<n;i++){const A=p(i,.02),B=p(i+1,.02),C=p(i+1,.36),E=p(i,.36),k=i%2?1:.90,q=PI*(i+.5)/n;for(const s of [-1,1])F.face([[...A,s*.19],[...B,s*.19],[...C,s*.19],[...E,s*.19]],[0,0,s],26,{k});F.face([[...E,-.19],[...C,-.19],[...C,.19],[...E,.19]],[cos(q),-sin(q),0],26,{k:k*.8})}});F.build(a9)}
  const M=new Mason(),F=new Parement(),o=livery();F.at(r.x,0,r.z,0,()=>{for(const z of [-2.35,0,2.35])for(const s of [-1,1]){F.pave(s*4.02,.69,z,.36,1.38,.44,26,'flrb');F.pave(s*3.99,.10,z,.46,.20,.54,26,'flrbt');F.pave(s*3.99,1.34,z,.46,.12,.54,26,'flrbtu')}
   // Le banc de pierre du couchant, pour les jarres et les fromages.
   F.pave(-3.80,.24,-1.30,.58,.48,1.62,26,'flrbt');F.pave(-3.80,.50,-1.30,.64,.06,1.70,26,'flrbt')})
  M.at(r.x,0,r.z,0,()=>{
   // Deux foudres couchés sur leurs chantiers : douelles, cercles, clef, robinet de laiton.
   for(const [x,c] of [[-1.95,0x9a6236],[.25,0x8f5a34]])M.at(x,.98,2.55,0,()=>{for(let i=0;i<20;i++)M.lathe(0,0,0,[[.74,-.72],[.86,-.30],[.88,0],[.86,.30],[.74,.72]],mixColor(c,i%3?0x6a4027:0xc08a50,.12*(i%4)),3,1,{rx:PI/2,from:tau*(i+.02)/20,arc:tau*.96/20});for(const f of [-1,1])M.cyl(0,0,f*.665,.735,.735,.03,mixColor(c,0,.12),11,26,{rx:PI/2});for(const z of [-.62,-.34,.34,.62]){const q=.88-.29*(z/.72)**2;M.lathe(0,0,z,[[q-.012,-.040],[q+.014,-.038],[q+.014,.038],[q-.012,.040]],iron,0,26,{rx:PI/2})}
     M.box(0,-.02,-.70,.16,1.30,.05,0x5a3626,3);M.box(0,.22,-.71,1.16,.13,.05,0x5a3626,3);M.cyl(0,-.44,-.78,.032,.032,.20,brass,0,9,{rx:PI/2});M.box(0,-.36,-.83,.03,.12,.03,brass);M.box(0,-.31,-.83,.12,.022,.022,brass);M.strand([[0,-.44,-.86],[0,-.50,-.885],[0,-.55,-.885]],()=>.022,brass,0,7)
     M.at(0,.44,-.70,0,()=>{M.cyl(0,0,0,.17,.17,.03,0x5a3626,3,18,{rx:PI/2});emblem(M,0,0,-.024,.20,o)})})
   for(const z of [2.05,3.05])M.box(-.85,.10,z,4.1,.20,.20,0x5a3626,3);for(const x of [-1.95,.25])for(const s of [-1,1])M.at(x+s*.50,.24,2.10,0,()=>M.box(0,0,0,.30,.24,.20,0x7a4a2c,3,{rz:s*-.6}))
   // Baquet sous le robinet, jarres, fromages, jambons et tresses d'ail pendus à l'arc.
   M.lathe(.25,0,1.62,[[.17,0],[.22,.24],[.20,.24],[.16,.05]],0xb07a45,3,14);M.lathe(.25,.09,1.62,[[.205,-.02],[.213,0],[.205,.02]],iron,0,14);M.disc(.25,.15,1.62,.18,0x5a1420,0,14)
   for(const [z,c,s] of [[-1.95,0xb9603c,1],[-1.48,0x8a5a34,.82],[-1.06,0xc98a4a,.92]]){M.lathe(-3.82,.53,z,[[.10*s,0],[.19*s,.14*s],[.18*s,.30*s],[.09*s,.42*s],[.11*s,.47*s]],c,0,14);M.disc(-3.82,.53+.455*s,z,.10*s,0xe9d2a0,9,10);M.lathe(-3.82,.53+.43*s,z,[[.112*s,-.012],[.122*s,0],[.112*s,.012]],0x8a5a34,0,10)}
   for(let i=0;i<3;i++)M.cyl(-3.84,.575+i*.085,-.68,.155-.012*i,.16-.012*i,.08,i%2?0xf0cf7a:0xe0b04a,0,18)
   // Torches de fer.
   for(const s of [-1,1])M.at(s*3.83,1.42,0,0,()=>{M.box(-s*.02,0,0,.03,.26,.09,iron);M.strand([[-s*.02,-.05,0],[-s*.10,-.05,0],[-s*.13,.05,0]],()=>.014,iron,0,6);M.lathe(-s*.13,.02,0,[[.028,0],[.055,.10],[.075,.20],[.062,.20],[.03,.10]],iron,0,9)})
  });
  M.build(town);F.build(town)
  for(const s of [-1,1])if(!R.software)flammes9(town,r.x+s*3.70,1.575,r.z,.34,s*.4);else(r.flames??=[]).push(flammesSimples(town,r.x+s*3.70,1.6,r.z))
  // Un cellier qui a servi : tonneaux debout, sacs, caisse de bouteilles.
  const N=new Mason();craft.barrel(N,r.x+3.45,r.z+2.85,1,0);craft.barrel(N,r.x+2.70,r.z+3.02,.92,0);craft.barrel(N,r.x+3.42,r.z+2.05,.84,0);craft.sack(N,r.x+3.5,r.z-2.95,0xd9bf8e,1.05,0);craft.sack(N,r.x+3.02,r.z-3.06,0xcbb083,.85,0);N.build(town)
  wall(r.x-.85,r.z+2.62,4.2,1.7,false);wall(r.x-3.82,r.z-1.30,.66,1.72,false);for(const z of [-2.35,0,2.35])for(const s of [-1,1])wall(r.x+s*4.0,r.z+z,.5,.56,false)
 }})
cave.fixes.push([3.35,2.65,1.4,1.55],[3.3,-3.0,1.1,.8],[-1.95,1.7,.1,.1],[.25,1.62,.5,.5])
passage9('logis','nord',-.56,1.22,2.24,'descend','cave','sud',0,1.30,2.42,{pierre:true,retour:{pierre:true,battant:true}})
// ---- La cour close ----------------------------------------------------------------------------------------
// Quatre murs, de l'herbe, un pommier, l'heure et les nuages du jeu. À gauche la maison, au fond la vieille grange.
const cour=piece9('cour',{x:-215,z:330,w:12.6,d:10.6,h:2.05,haut:2.05,zoom:8.2,milieu:[-1.2,-.9],dehors:true,jardin:true,sols9:r=>[{x0:r.x0+.55,x1:r.x1-.55,z0:r.z0+.55,z1:r.z1-.55,m:3.2}],origine:{sol:'dalles',mur:'pierre',bois:'brun'},rai:[0,-1,0],lights:[[-5.7,2.2,-1.6,0],[1.2,2.6,4.4,0]],murs9:[],libres:[[-5.3,-1.6,1.6,1.6],[1.2,4.4,2.4,1.7],[4.2,-4.6,1.5,1.2]],pris:()=>[[-9,9]],
 dalle9(F){const t=(x0,z0,x1,z1,k=1)=>F.face([[x0,.018,z0],[x1,.018,z0],[x1,.018,z1],[x0,.018,z1]],[0,1,0],0,{k});t(-6.3,-3.9,-2.7,1.2);t(-2.7,-2.4,-.1,-.8);t(-.1,-2.4,2.5,-.8);t(.3,-.8,2.1,5.3)}})
Object.assign(cour,{cotes:{
 nord:{haut:()=>.004,nu:true,sansPoteaux:true,sansSabliere:true,baies:[{u:1.2,w:1.7,h:2.5}],coupes:[]},sud:{haut:()=>2.05,nu:true,sansPoteaux:true,sansSabliere:true,baies:[{u:-4.2,w:1.5,h:2.06,pierre:true}]},est:{haut:()=>2.05,nu:true,sansPoteaux:true,sansSabliere:true},ouest:{haut:()=>.004,nu:true,sansPoteaux:true,sansSabliere:true,baies:[{u:-1.6,w:1.16,h:2.2}]}},
 garnir(r){
  const W=r.w/2,D=r.d/2,al=dice(207),sol=new Mason();
  // L'herbe de la cour. Au-delà des murs : la venelle, les jardins et les voisins (voisins.js), puis la vraie ville (panorama.js).
  sol.at(r.x,0,r.z,0,()=>{const n=14;sol.color(0x86ad4c);const f0=sol.n;for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const x=mix(-W,W,i/n),z=mix(-D,D,j/n),b=min(W-abs(x),D-abs(z));sol.vert(x,0,z,0,1,0,x,z,8,0,0,(.72+.28*ease(b/1.1))*(1+.10*sin(x*1.9+z)*cos(z*1.6-x*.5)))}for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=f0+j*(n+1)+i,b=a+n+1;sol.tri(a,b,a+1);sol.tri(a+1,b,b+1)}});r.pelouse=sol.build(town,{cast:false}) // s'efface dès que panorama.js a posé le vrai gazon
  // Le pas de la porte et le bas-côté des dalles : touffes et trèfles entre les pierres.
  const V9=new Mason();V9.at(r.x,0,r.z,0,()=>{for(const [x,z,R0,f] of [[-2.55,1.35,.20,[0xffffff]],[-.35,-.55,.17,[0xf6c244]],[2.75,-2.6,.18,null],[.08,1.6,.17,[0xf59ab8]],[2.35,2.9,.19,null],[-5.9,1.5,.22,[0xffffff,0xf6c244]],[-3.2,-4.2,.20,null]])futaie.touffe(V9,x,.05,z,R0,{graine:floor(abs(x*41+z*23))+3,fleurs:f,n:7,nf:f?5:0,c:0x6f9f45})
   // Plate-bande le long du mur du levant : roses trémières et lavandes.
   V9.box(W-.42,.10,-.9,.60,.20,5.4,0x5a3f2a,12);for(let i=0;i<9;i++)V9.box(W-.75,.12,-3.45+i*.64,.10,.24,.60,0xb9a688,2,{ry:.06*sin(i*3)});for(let i=0;i<9;i++)futaie.touffe(V9,W-.44+.1*sin(i*2),.36,-3.3+i*.60,.24,{graine:70+i,fleurs:i%3===0?[0x8a5fc9,0xa98ae0]:i%3===1?[0xe8483f,0xf59ab8]:[0xf6c244,0xffffff],n:7,nf:7,c:i%2?0x5f8f3f:0x7dab49})})
  V9.build(town)
  // Murs de moellons coiffés de tuiles : au sud et au levant. Chacun s'efface quand l'œil passe derrière. Leur face vers la cour est le parement choisi (etages.js) :
  // les moellons se tiennent quatre centimètres derrière lui, sans quoi les deux se raient l'un l'autre.
  const coiffe=(g,x,z,ry,len,trou)=>{const M=new Mason(),r1=dice(31+len);M.at(r.x+x,0,r.z+z,ry,()=>{for(const [a,b] of trou?[[-len/2,trou[0]],[trou[1],len/2]]:[[-len/2,len/2]]){const m=(a+b)/2,L=b-a;M.box(m,1.0,.22,L,2.0,.36,0xcdb594,2,{fade:.66});M.box(m,2.05,.20,L+.02,.10,.56,0xb9a07c,10);for(const s of [-1,1])M.at(m,2.24,.20+s*.17,0,()=>M.box(0,0,0,L+.06,.045,.42,0xa8503a,4,{rx:s*.62}));M.cyl(m,2.36,.20,.075,.075,L+.04,0xb5603f,0,8,{rz:PI/2})}
    if(ry===PI/2){craft.ivy(M,2.9,.0,2.6,1.9,r1,null);craft.ivy(M,-3.6,.0,1.4,1.7,r1,0xf3a6c0)}else craft.ivy(M,3.4,.0,2.2,1.8,r1,null)});M.build(g)}
  coiffe(r.murs.est,W,0,PI/2,r.d+.4);coiffe(r.murs.sud,0,-D,PI,r.w+.4,[-4.95,-3.45])
  {const M=new Mason();M.at(r.x+4.2,0,r.z-D,PI,()=>{for(const s of [-1,1]){M.box(s*.86,1.15,.20,.34,2.3,.50,0xd9c3a2,10,{fade:.7});M.box(s*.86,2.36,.20,.46,.14,.62,0xe6d2ae,10);M.ball(s*.86,2.58,.20,.15,.17,.15,0xe6d2ae,0,12)}for(let i=0;i<7;i++)M.box(-.63+i*.21,.92,.16,.185,1.75-.18*abs(i-3)*.3,.05,i%2?0x3f6f64:0x4a7d70,11);for(const y of [.42,1.36])M.box(0,y,.11,1.42,.12,.05,0x35594f,3);M.box(0,.89,.11,1.60,.11,.045,0x35594f,3,{rz:.60});M.ball(.50,1.02,.08,.045,.045,.045,brass,0,9)});M.build(r.murs.sud)}
  // Au couchant, le dos de ta maison : colombages, volets, vigne, et la porte par où l'on est venu.
  {const M=new Mason(),g=r.murs.ouest,r1=dice(17),B=finDeB(r),L=r.d;M.at(r.x-W,0,r.z,-PI/2,()=>{for(const [a,b,y0,y1] of [[-L/2,-2.21,0,2.75],[-.99,L/2,0,2.75],[-2.21,-.99,2.23,2.75]])M.box((a+b)/2,(y0+y1)/2,.18,b-a,y1-y0,.36,0xe6cfa8,1,{fade:.84});for(const [a,b] of [[-L/2,-2.23],[-.97,L/2]])M.box((a+b)/2,.257,.14,b-a,.514,.36,0xb39f82,2,{fade:.7})
    for(const s of [-1,1])for(let j=0;j<4;j++)M.box(-1.6+s*(.71+(j%2)*.05),.27+j*.54,-.02,.28+(j%2)*.10,.50,.14,limestone,2,{skip:'b'});M.box(-1.6,2.32,-.03,1.9,.26,.20,limestone,2,{skip:'b'});M.box(-1.6,-.02,-.34,1.5,.11,.62,limestone,10,{fade:.9})
    craft.window(M,1.3,1.62,1.15,1.1,r1,{stone:true,cols:3,shutter:0x28506f,box:0xf59ab8});craft.window(M,3.9,1.62,1.0,1.1,r1,{stone:true,cols:2,shutter:0x28506f,box:0xf6c244});M.box(0,2.83,.05,L+.1,.20,.62,0x46505f,3);M.box(0,4.10,.10,L,2.4,.36,0xf8f0e0,1,{skip:'u'});M.at(0,0,-.09,0,()=>craft.frames(M,L-.1,2.93,2.36,r1,{wood:0x46505f,shutter:0x28506f,flower:0xf59ab8,style:1}));craft.bracketLamp(M,-.55,2.5,.42)
    // Les deux bouts : murs, pans de bois et pignons, jusqu'au corps de la maison.
    M.at(0,5.30,1.55,PI/2,()=>{const q=craft.roof(M,3.6,L,1.9,0x9a4a3a,r1,{trim:0x46505f,front:.2,back:.2});craft.gableWall(M,3.6,1.9,q,-L/2+.02,0xf8f0e0,1);craft.gableWall(M,3.6,1.9,q,L/2-.02,0xf8f0e0,1,1)})
    for(const s of [-1,1]){M.box(s*(L/2-.10),1.375,1.85,.20,2.75,3.0,0xe6cfa8,1,{fade:.84});M.box(s*(L/2-.06),.26,1.85,.20,.52,3.0,0xb39f82,2,{fade:.7});M.box(s*(L/2-.10),4.10,1.85,.20,2.4,3.0,0xf8f0e0,1,{skip:'u'});M.box(s*(L/2-.08),2.83,1.85,.24,.20,3.0,0x46505f,3);M.at(s*L/2,0,1.72,-s*PI/2,()=>craft.frames(M,3.2,2.93,2.36,dice(40+s),{wood:0x46505f,shutter:0x28506f,flower:0xf59ab8,style:2}))}
    craft.chimney(M,3.2,6.6,1.5,1.5,r1);craft.ivy(M,2.6,.1,1.1,2.6,r1,0xf3a6c0)});M.build(g)}
  // Au fond, la vieille grange : pierre au pied, planches et colombages, un grand toit. Sa porte mène à la salle d'armes.
  {const M=new Mason(),g=r.murs.nord,r1=dice(29);M.at(r.x,0,r.z+D,0,()=>{const x0=-2.5,x1=5.4,m=(x0+x1)/2,L=x1-x0;for(const [a,b,y0,y1] of [[x0,.32,0,2.9],[2.08,x1,0,2.9],[.32,2.08,2.53,2.9]])M.box((a+b)/2,(y0+y1)/2,.196,b-a,y1-y0,.40,0xc9b292,2,{fade:.74});for(const s of [-1,1])for(let j=0;j<5;j++)M.box(1.2+s*(.98+(j%2)*.05),.27+j*.52,-.04,.30+(j%2)*.10,.48,.16,limestone,2,{skip:'b'});M.box(1.2,2.68,-.08,2.35,.34,.26,0x5a3626,3)
     M.box(m,3.0,.05,L+.2,.22,.6,0x5a3626,3);M.at(m,3.1,3.0,0,()=>{const q=craft.roof(M,L,5.8,3.3,0xa8452d,r1,{trim:0x5a3626,front:.5,back:.3});craft.gableWall(M,L,3.3,q,-2.86,0xb98350,11);M.at(0,0,-2.88,0,()=>{for(const x of [-2.3,-1.15,0,1.15,2.3]){const h=q.at(abs(x)/q.W)-.12;M.box(x,h/2,-.04,.15,h,.10,0x5a3626,3)}M.box(0,1.12,-.05,5.3,.15,.11,0x5a3626,3);M.box(0,.62,-.03,1.2,.92,.05,0x6a4027,11);for(const s of [-1,1])M.box(s*.3,.62,-.06,.05,.96,.03,iron);M.box(0,1.9,-.62,.14,.16,1.2,0x5a3626,3);M.cyl(0,1.55,-1.12,.012,.012,.6,0xc9a56b,0,4);M.cyl(0,1.78,-1.12,.09,.09,.06,iron,0,10,{rz:PI/2})})})
     for(const x of [-1.5,4.2])craft.window(M,x,1.7,.8,.95,r1,{stone:true,arch:true,lit:true});for(const s of [-1,1])craft.bracketLamp(M,1.2+s*1.45,2.5,.42)
     // Ses flancs, son dos et son pignon arrière : on la voit aussi par-dessus le mur et de la tourelle.
     for(const s of [-1,1])M.box(s<0?x0+.20:x1-.20,1.45,3.12,.40,2.9,5.44,0xc9b292,2,{fade:.74});M.box(m,1.45,5.72,L-.8,2.9,.30,0xc9b292,2,{fade:.74});{const R9=L/2+.42,bas=craft.roofHeight(L/2/R9,3.3,.36)-.07;M.at(m,3.1,3.0,0,()=>craft.gableWall(M,L,3.3,{W:R9,at:t=>craft.roofHeight(t,3.3,.36)-bas},2.86,0xb98350,11,1))}
     // De l'autre côté, un bout de mur rejoint celui du levant : la cour est close.
     M.box(6.02,1.0,.20,1.22,2.0,.40,0xcdb594,2,{fade:.66});M.box(6.02,2.05,.20,1.24,.10,.56,0xb9a07c,10);for(const s of [-1,1])M.at(5.98,2.24,.20+s*.17,0,()=>M.box(0,0,0,1.30,.045,.42,0xa8503a,4,{rx:s*.62}));M.cyl(5.98,2.36,.20,.075,.075,1.28,0xb5603f,0,8,{rz:PI/2})
     // Une treille court le long du mur bas, à gauche de la grange.
     M.box(-4.38,1.0,.20,3.74,2.0,.40,0xcdb594,2,{fade:.66});M.box(-4.38,2.05,.20,3.76,.10,.56,0xb9a07c,10);for(const s of [-1,1])M.at(-4.3,2.24,.20+s*.17,0,()=>M.box(0,0,0,3.95,.045,.42,0xa8503a,4,{rx:s*.62}));for(let i=0;i<5;i++)M.box(-5.9+i*.8,1.0,-.05,.05,1.9,.05,0x8a6a45,3);for(const y of [.6,1.2,1.75])M.box(-4.3,y,-.07,3.5,.04,.04,0x8a6a45,3);craft.ivy(M,-4.6,.1,2.9,1.9,r1,null)});M.build(g);const N=new Mason();N.at(r.x,0,r.z+D,0,()=>{for(let i=0;i<11;i++){const x=-5.7+i*.29+.1*sin(i*5),y=1.1+.5*sin(i*2.3);for(let k=0;k<9;k++)N.ball(x+.035*sin(k*2.4)*(1-k/10),y-k*.022,-.16+.03*cos(k*2.4),.026,.026,.026,i%2?0x5b2a6a:0x7a3f86,0,6)}});N.build(g,{cast:false})}
  // Le pommier.
  const A=new Mason();craft.tree(A,r.x+4.0,r.z+2.0,.92,al,0x7aa648,0xf7c6d8);A.build(town)
  // Sans carte graphique récente, la vraie ville ne se dessine pas : un pré tout autour et cinq voisins, par-dessus les murs.
  if(R.software||!layered){const X=new Mason();X.at(r.x,0,r.z,0,()=>{X.color(0x7fa24b);const c=X.vert(0,-.05,0,0,1,0,0,0,8);for(let i=0;i<=28;i++){const h=i*tau/28;X.vert(46*sin(h),-.05,46*cos(h),0,1,0,46*sin(h),46*cos(h),8,0,0,.92)}for(let i=0;i<28;i++)X.tri(c,c+1+i,c+2+i)})
   for(const [x,z,ry,o] of [[W+10.2,1.6,-PI/2,{seed:15,w:5.2,floors:2}],[W+10.6,-4.6,-PI/2,{seed:20,w:4.8,floors:3}],[-3.2,-D-14,PI,{seed:18,w:5.4,floors:2}],[4.2,-D-15,PI,{seed:10,w:5.0,floors:3}],[W+7.2,D+8.4,-.5,{seed:16,w:5.2,floors:3}]])X.at(r.x+x,0,r.z+z,ry+PI,()=>buildHouse(X,{d:4.6,barrel:false,...o,dos:true,ivy:false}));X.build(town,{cast:false})}
  wall(r.x+W-.42,r.z-.9,.72,5.5,false)
 }})
const finDeB=r=>decors9.bois[r.decor.bois]||decors9.bois.brun
cour.fixes.push([W9cour(),-.9,.8,5.6],[4.0,2.0,1.0,1.0]);function W9cour(){return 12.6/2-.42}
passage9('logis','est',1.6,1.16,2.2,'porte','cour','ouest',-1.6,1.16,2.2,{retour:{dedans:true}})
doors.push({id:'portillon',name:'Sortir en ville',...inRoom('cour',4.2,-4.5),facing:PI,inside:true,open(){sort()}})
// Le grand air : le ciel, les collines et les nuages suivent le chevalier ; les lanternes s'allument au crépuscule.
{const avant=drawRoom;drawRoom=()=>{avant();const r=roomNow;if(!r?.dehors)return;if(!R.software)voileArene(false);backdrop.position.set(0,0,0);for(const g of backdrop.children)g.visible=g===vista||g===skyDome;vista.position.set(a.x,0,a.z);if(skyDome)skyDome.position.set(a.x,0,a.z);const g=airs.uGlow.value;r.lights[0][3]=9*g;r.lights[1][3]=9*g}}
// ---- La salle d'armes ---------------------------------------------------------------------------------------
const penteG9=.46,toitG9=x=>3.5+penteG9*(5.9-abs(x)) // les deux pans du toit de la grange
// La vieille grange : murs de pierre, hautes fenêtres, une piste de sable ronde, trois fermes et leurs bannières.
const armes=piece9('armes',{x:-215,z:190,w:11.8,d:8.4,h:3.5,zoom:7.9,milieu:[0,-1.2],origine:{sol:'chene',mur:'pierre',bois:'brun'},rai:[.12,-.66,-.74],lights:[[-4.1,2.5,.30,11,true],[4.1,2.5,.30,11,true]],plafond:3.2,lustre:3.6,clou:1.85,
 fixes:[[-3.9,3.92,2.5,.60],[3.9,3.92,2.5,.60],[0,3.58,4.7,1.26],...[-1.05,1.60].flatMap(z=>[[-5.6,z,.64,2.42],[5.6,z,.62,2.40]])],libres:[[0,-3.35,2.0,1.7]],pris:L=>abs(sin(L))>.5?sin(L)>0?[[-1.4,1.4]]:[[-1.7,1.3]]:cos(L)>0?[[-5.9,5.9]]:[[-1.2,1.2]]})
Object.assign(armes,{cotes:{
 nord:{haut:toitG9,coupes:[0],fenetres:[{u:-3.7,y:2.55,w:1.15,h:1.05},{u:0,y:2.45,w:1.7,h:1.25,cols:3,soleil:true,force:.38},{u:3.7,y:2.55,w:1.15,h:1.05}]},
 sud:{haut:toitG9,coupes:[0],baies:[{u:0,w:1.7,h:2.5}],fenetres:[{u:-3.6,y:2.4,w:1.1,h:1.0},{u:3.6,y:2.4,w:1.1,h:1.0}]},
 est:{sansPoteaux:true,fenetres:[{u:1.05,y:2.45,w:1.15,h:1.05,force:.7}]},ouest:{sansPoteaux:true}}, // les fermes y ont déjà leurs poteaux
 surDecor(){for(const g of this.hauts||[])g.userData.charpente?.()},
 garnir(r){
  r.hauts=[];const D=r.d/2,W=r.w/2,couleurs=[[0x1f4d9c,0xf0bd4f],[0xb52a2a,0xf6ead0],[0x2f8f6a,0xf6c244]]
  ;[-2.4,.3,2.9].forEach((z,j)=>{const g=group(town);g.userData={ferme:z};r.hauts.push(g);g.userData.charpente=()=>{g.traverse(o=>o.geometry?.dispose());g.clear();const M=new Mason(),p=(decors9.bois[r.decor.bois]||decors9.bois.brun).a;M.at(r.x,0,r.z+z,0,()=>{M.box(0,3.52,0,r.w+.1,.28,.26,p,3);for(const s of [-1,1]){M.box(s*(W-.55),2.95,0,.15,1.30,.15,p,3,{rz:s*.80});M.box(s*(W-.12),1.7,0,.20,3.4,.24,p,3,{skip:'tu'})}{const F9=toitG9(0),A9=atan2(F9-3.5,5.9);M.box(0,(3.6+F9)/2-.1,0,.20,F9-3.8,.20,p,3,{skip:'tu'});for(const s of [-1,1]){M.box(s*2.95,toitG9(2.95)-.26,0,hypot(5.9,F9-3.5),.20,.20,p,3,{rz:-s*A9});M.box(s*1.25,4.55,0,.13,2.3,.13,p,3,{rz:-s*.98})}}
    for(const s of [-1,1]){const [c,m]=couleurs[(j+(s>0))%3];M.at(s*2.55,3.34,-.16,0,()=>craft.banner(M,0,0,.78,1.25,c,q=>craft.sun(q,.5,m),.02))}});M.build(g)};g.userData.charpente()})
  // Le toit : des planches sur des chevrons. Chaque pan s'efface quand l'œil passe au-dessus.
  for(const s of [-1,1]){const g=group(town),F=new Parement(),Y=toitG9(0),A=atan2(Y-3.5,5.9),L=hypot(5.9,Y-3.5);g.userData={plan:[-s*sin(A),-cos(A),0,-(5.9*sin(A)+3.5*cos(A))+.02],cote:s};r.hauts.push(g);F.at(r.x,0,r.z,0,()=>F.face([[s*6.0,3.45,-D-.1],[s*6.0,3.45,D+.1],[0,Y+.02,D+.1],[0,Y+.02,-D-.1]],[-s*penteG9,-1,0],28,{k:[1.25,1.25,.95,.95],t:[0,0,1]}));F.build(g,{receive:false})
   const h=group(g);g.userData.charpente=()=>{h.traverse(o=>o.geometry?.dispose());h.clear();const M=new Mason(),p=(decors9.bois[r.decor.bois]||decors9.bois.brun).a;M.at(r.x,0,r.z,0,()=>{for(let i=0;i<=10;i++)M.box(s*2.95,toitG9(2.95)-.075,mix(-D+.08,D-.08,i/10),L,.13,.11,p,3,{rz:-s*A,skip:'tlr'});M.box(s*2.9,toitG9(2.9)-.17,0,.18,.16,r.d,p,3,{rz:-s*A,skip:'fb'})});M.build(h,{cast:false,receive:false}).userData.sand=!R.software};g.userData.charpente()}
  const M=new Mason(),o=livery();M.at(r.x,0,r.z,0,()=>{
   // La piste : sable ratissé dans un cerclage de chêne.
   const n=28,R9=2.05;M.color(0xe2c48e);const c=M.vert(0,.016,.35,0,1,0,0,0,12);for(let j=1;j<=4;j++)for(let i=0;i<=n;i++){const h=i*tau/n,q=R9*j/4;M.vert(q*sin(h),.016+.006*sin(q*9),.35+q*cos(h),0,1,0,q*sin(h),q*cos(h),12,0,0,j===4?.80:1+.05*sin(q*14))}for(let j=0;j<4;j++)for(let i=0;i<n;i++){const a=c+1+(j-1)*(n+1)+i,b=c+1+j*(n+1)+i;j?(M.tri(a,b,a+1),M.tri(a+1,b,b+1)):M.tri(c,b,b+1)}
   for(let i=0;i<24;i++){const h=(i+.5)*tau/24;M.box((R9+.07)*sin(h),.035,.35+(R9+.07)*cos(h),.56,.07,.15,i%2?0x7a4a2c:0x8a5a34,3,{ry:h})}})
  M.build(town);armurerie.garnir(r) // heaumes, armures, armes, écus et figurines : armurerie.js
 }})
craft.bracketLamp9=M=>{M.box(0,.2,-.03,.09,.3,.06,iron);M.box(0,.31,-.21,.035,.035,.42,iron);M.at(0,.0,-.42,0,()=>{M.lathe(0,0,0,[[.055,-.18],[.11,-.15],[.12,-.12]],iron,0,6);M.lathe(0,0,0,[[.095,-.12],[.13,.11]],0xffdf9a,0,6,{glow:-1.1});for(let i=0;i<6;i++){const h=tau*i/6;M.box(sin(h)*.115,-.01,-cos(h)*.115,.018,.24,.018,iron)}M.lathe(0,0,0,[[.16,.11],[.05,.23],[0,.32]],iron,0,6)})} // une lanterne d'intérieur : elle n'éclaire que sa salle
passage9('cour','nord',1.2,1.7,2.5,'porte','armes','sud',0,1.7,2.5,{dedans:true})
// ---- La tourelle du guet --------------------------------------------------------------------------------------
// Huit pans, sept baies ouvertes sur la vraie ville, un toit en étoile de chevrons. Le ciel est celui du jeu, à l'heure du jeu.
Object.assign(cotes9,{ne:[.7071,.7071,PI/4],so:[-.7071,-.7071,-3*PI/4],se:[.7071,-.7071,3*PI/4],no:[-.7071,.7071,-PI/4]})
const guet9=3.15,pan9=2*guet9*Math.tan(PI/8)
const tourelle=piece9('tourelle',{x:-290,z:60,w:guet9*2,d:guet9*2,h:2.7,octo:true,zoom:6.9,milieu:[0,-.3],dehors:true,origine:{sol:'batons',mur:'chaux',bois:'clair'},rai:[-.30,-.50,-.62],lights:[[0,2.3,0,6,true],[0,2.2,1.4,4]],murs9:[],plafond:3.5,lustre:.6,fixes:[],libres:[[0,-2.45,1.5,1.5]],pris:()=>[[-9,9]],
 sols9:r=>[{x:r.x,z:r.z,r:guet9-.86}],dedans:(x,z)=>max(abs(x),abs(z),(abs(x)+abs(z))*.7071)<guet9-.52,
 dalle9(F){const q=pan9/2,L=[[q,-guet9],[guet9,-q],[guet9,q],[q,guet9],[-q,guet9],[-guet9,q],[-guet9,-q],[-q,-guet9]];for(let i=0;i<8;i++){const [a,b]=[L[i],L[(i+1)%8]];F.face([[0,0,0],[a[0],0,a[1]],[b[0],0,b[1]]],[0,1,0],0)}}})
{const ouvre=(c,o={})=>({sansPoteaux:true,sansSabliere:true,soubassement:false,masques:[],vides:c==='sud'?[]:[[-.78,.78,1.02,2.42]],maconnerie:c==='sud'?null:F=>{for(const s of [-1,1])F.face([[s*.78,1.02,0],[s*.78,1.02,.26],[s*.78,2.42,.26],[s*.78,2.42,0]],[-s,0,0],26);F.face([[-.78,1.02,0],[.78,1.02,0],[.78,1.02,.26],[-.78,1.02,.26]],[0,1,0],26,{k:1.1});F.face([[-.78,2.42,0],[.78,2.42,0],[.78,2.42,.26],[-.78,2.42,.26]],[0,-1,0],26,{k:.7})},
  bois:(M,p,l)=>{for(const s of [-1,1])M.box(s*(pan9/2-.02),1.35,-.05,.19,2.7,.19,p,3,{skip:'tu'});M.box(0,c.length===2?2.624:2.62,-.09,pan9+.06,.20,.24,p,3);if(c==='sud')return;for(const s of [-1,1])M.box(s*.83,1.72,-.061,.10,1.5,.12,p,3);M.box(0,2.46,-.05,1.76,.10,.14,p,3);M.box(0,.99,-.13,1.86,.07,.36,mixColor(p,0xffffff,.12),3);M.box(0,1.72,.13,.06,1.4,.06,p,3);M.at(0,0,-.30,0,()=>{M.box(0,.21,0,pan9-.24,.38,.42,l,11);M.box(0,.43,-.01,pan9-.12,.06,.50,mixColor(l,0xffffff,.10),3);const o=livery();for(const s of [-1,1])M.box(s*.52,.50,0,.94,.09,.42,(c.length+(s>0))%2?o.main:o.two,9,{soft:.33})})},...o})
 tourelle.cotes={nord:ouvre('nord'),est:ouvre('est'),ouest:ouvre('ouest'),ne:ouvre('ne'),no:ouvre('no'),se:ouvre('se'),so:ouvre('so'),sud:ouvre('sud',{baies:[{u:0,w:1.2,h:2.12}]})}}
// Aux angles, les bancs de deux pans voisins se croisent : un pan sur deux se pose trois millimètres plus haut.
for(const c of ['ne','no','se','so']){const W=tourelle.cotes[c],b=W.bois;W.bois=(M,p,l)=>M.at(0,.003,0,0,()=>b(M,p,l))}
Object.assign(tourelle,{surDecor(){for(const g of this.hauts||[])g.userData.charpente?.()},garnir(r){
 r.hauts=[];const Y=2.72,F9=5.5,al9=atan2(F9-Y,guet9),L=hypot(guet9,F9-Y)
 for(let i=0;i<8;i++){const h=i*PI/4,g=group(town);r.hauts.push(g);const n=[-sin(h)*sin(al9),-cos(al9),-cos(h)*sin(al9)];g.userData={plan:[...n,n[1]*F9+.02]}
  g.userData.charpente=()=>{g.traverse(o=>o.geometry?.dispose());g.clear();const M=new Mason(),F=new Parement(),p=(decors9.bois[r.decor.bois]||decors9.bois.clair).a,q=pan9/2;F.at(r.x,0,r.z,h,()=>F.face([[-q,Y,guet9],[q,Y,guet9],[0,F9,0]],[0,-1,-1],28,{k:[1.05,1.05,.7]}));M.at(r.x,0,r.z,h+PI/8,()=>{const R0=guet9/cos(PI/8);M.box(0,(Y+F9)/2-.10,R0/2,.13,.17,hypot(R0,F9-Y),p,3,{rx:atan2(F9-Y,R0)})});M.at(r.x,0,r.z,h,()=>{M.box(0,mix(Y,F9,.45)-.08,guet9*.55,pan9*.56,.11,.11,p,3);M.box(0,mix(Y,F9,.22)-.02,guet9*.78,.09,.12,L*.44,p,3,{rx:al9})});F.build(g);M.build(g)};g.userData.charpente()}
 const M=new Mason();M.at(r.x,0,r.z,0,()=>{ // rose des vents en marqueterie, poinçon et lanterne pendue
  for(let i=0;i<8;i++){const h=i*PI/4,q=i%2?.62:1.02;for(const s of [-1,1])M.sheet([[0,i%2?.016:.020,0],[s*.13*cos(h)+.26*sin(h),i%2?.016:.020,-s*.13*sin(h)+.26*cos(h)],[q*sin(h),i%2?.016:.020,q*cos(h)]],s>0?0x4a2c1c:0xe8c98a,3)}M.lathe(0,.004,0,[[1.10,0],[1.12,.014],[1.16,.014],[1.18,0]],brass,0,40)
  M.box(0,5.35,0,.20,.7,.20,0x7a4a2c,3);M.ball(0,4.95,0,.14,.15,.14,brass,0,12);M.cyl(0,4.05,0,.012,.012,1.7,iron,0,5);M.at(0,3.12,0,0,()=>{M.lathe(0,0,0,[[.09,-.22],[.17,-.19],[.19,-.15]],iron,0,8);M.lathe(0,0,0,[[.15,-.15],[.19,.13]],0xffdf9a,0,8,{glow:-1.0});for(let i=0;i<8;i++){const h=tau*i/8;M.box(sin(h)*.175,-.01,-cos(h)*.175,.020,.29,.020,iron)}M.lathe(0,0,0,[[.23,.13],[.10,.27],[.03,.33],[0,.38]],iron,0,8)})});M.build(town)
 for(const c of ['est','ouest','nord','ne','no','se','so']){const m=murDe(r,c),x=m.x-m.nx*.32,z=m.z-m.nz*.32;for(const s of [-1,0,1])post(x+s*cos(m.ry)*.78,z-s*sin(m.ry)*.78,.36)}
 // Dessous, le fût, sa ceinture de bois, et le vrai toit de la maison : deux pans de tuiles, les lucarnes de la grande chambre, sa cheminée. La place est du côté de la façade.
 {const S=new Mason(),R0=guet9/cos(PI/8),nc=chimneys.length,al=dice(63),bois=0x46505f;S.at(r.x,0,r.z,PI/8,()=>{S.lathe(0,0,0,[[R0-.03,-4.4],[R0-.03,-.30]],0xf4e9d4,1,8);S.lathe(0,0,0,[[R0-.03,-.32],[R0+.09,-.30],[R0+.09,-.05],[R0-.02,-.012]],0x6b4026,3,8)})
  S.at(r.x,-5.35,r.z,-.84+PI,()=>{S.at(0,0,-.4,0,()=>craft.roof(S,9.6,7.7,4.9,0x9a4a3a,al,{over:.55,front:.45,back:.45,trim:bois,n:7}));for(const s of [-1,1])S.at(s*4.62,1.02,-.4-s*.5,s*-PI/2,()=>craft.dormer(S,0,0,-.55,1.25,al,0x9a4a3a,0xf8f0e0,bois,0xf59ab8));craft.chimney(S,2.75,1.5,2.7,3.0,al)
   // Sous l'égout, les murs de la maison, pour l'œil qui se penche.
   S.box(0,-3.6,-.4,9.4,7.2,7.5,0xf4e9d4,1,{skip:'tu',fade:.8});for(const s of [-1,1])for(let i=0;i<=5;i++)S.box(s*4.72,-1.5,-4.1+i*1.48,.10,3.2,.16,bois,3,{skip:'tu'})})
  const m=S.build(town,{cast:false});r.cheminees=chimneys.slice(nc);chimneys.length=nc}
}})
passage9('chambre','nord',-3.3,1.04,1.98,'monte','tourelle','sud',0,1.2,2.12,{pierre:true,toit:2.9,retour:{pierre:true}})
// La vue : la vraie ville, en volume (panorama.js).
// ---- La maison vue de la place ----------------------------------------------------------------------------------
// Un étage de plus quand on l'achète, puis la tourelle au-dessus des toits. Rien ne change au sol : ni mur, ni obstacle.
const agrandie9=()=>({floors:etages.ouvert.includes('chambre')?3:2})
function toitures9(){ // ce que l'on ajoute au-dessus de l'existant
 const L=etages.ouvert,M=new Mason();if(L.includes('tourelle'))around(M,-.84,()=>craft.turret(M,-2.45,L.includes('chambre')?7.1:4.4,.95,1.15,5.3,dice(77),0x9a4a3a,0xf8f0e0,0x46505f));return M}
let combles9=null
function poserToits9(){const q=maisonnee?.mesh?.userData;if(combles9){town.remove(combles9);combles9.traverse(o=>o.geometry?.dispose());combles9=null}const M=toitures9();if(!M.n&&!M.feuillu?.n)return;combles9=M.build(town);Object.assign(combles9.userData,{q:'ouest',part:q?.part});for(const o of combles9.children)o.userData.q='ouest';if(roomNow)combles9.visible=false}
quarter='ouest';works.push(()=>{const n=lamps.length;poserToits9();lamps.length=n})
function facade9(){ // la rangée se rebâtit en place ; portes, lanternes et obstacles restent ceux du premier jour
 const old=maisonnee?.mesh;if(!old||!builtTown)return;const L=[solids,doors,lamps,chimneys,zones].map(a=>[a,[...a]]),M=new Mason(),q=quarter;M.sec=false;maisonnee(M);for(const [a,b] of L){a.length=0;a.push(...b)}quarter=q
 const m=M.build(town);m.userData={...old.userData};for(const c of m.children)c.userData.q??=old.userData.q;m.visible=old.visible;town.remove(old);old.traverse(o=>o.geometry?.dispose());maisonnee.mesh=m;m.geometry.computeBoundingBox();for(const b of boites)if(b[0]===old){b[0]=m;b[1]=m.geometry.boundingBox.clone()}const n=lamps.length;poserToits9();lamps.length=n;seen=''
}
listeners.push((name,e)=>{if(name==='logis'&&['chambre','tourelle'].includes(e.k)){if(vraiJeu)setTimeout(facade9,2600);else facade9()}})
//@@ teintes.js
'use strict'
// Les teintes d'un meuble : son bois et son étoffe, au choix, comme pour les sols et les murs. Une teinte se paie une fois et sert ensuite à tout ce que l'on possède.
// Une pièce posée garde ses teintes dans sa fiche : b pour le bois, t pour l'étoffe. Sans elles, elle est comme au premier jour.
let etoffe19=null // l'étoffe choisie pour la pièce que l'on taille ; livery() la rend à la place des couleurs portées
const lum19=(r,g,b)=>r*.2126+g*.7152+b*.0722,lin19=c=>{const k=new T.Color(c);return [k.r,k.g,k.b]}
// Reteindre au moment de tailler : chaque pièce de bois garde son clair et son sombre, chaque étoffe ses deux tons ; le blanc et l'écru des draps ne bougent pas.
Orfevre.prototype.teindre=function(b,t){
 const B=b&&decors9.ebene[b]?.a!==undefined?decors9.ebene[b]:null,D=t&&decors9.drap[t]?.a!==undefined?decors9.drap[t]:null;if(!B&&!D)return this
 const cb=B&&lin19(B.a),lb=B&&lum19(...cb),fb=B?finiDe(B.a):0,siens=D?[D.a,D.b,D.c].map(lin19):[],vert=Orfevre.prototype.vert
 this.vert=function(...o){const g=o[10]?0:this.genreDe(o[8]);let garde=null
  if(B&&(g===g9.bois||g===g9.planche)){garde=[this.r,this.g,this.b,this.fini];const k=clamp(lum19(this.r,this.g,this.b)/.105,.42,2.1)**.62,q=lb>.45?mix(1,k,.45):k;this.r=min(1.05,cb[0]*q);this.g=min(1.05,cb[1]*q);this.b=min(1.05,cb[2]*q);this.fini=fb;if(B.metal)o[8]=g9.metal}
  else if(D&&(g===g9.etoffe||g===g9.velours)){const r=this.r,v=this.g,w=this.b,M=max(r,v,w),m=min(r,v,w);if((M-m)/max(M,1e-3)>.42&&!siens.some(s=>abs(s[0]-r)+abs(s[1]-v)+abs(s[2]-w)<.012)){garde=[r,v,w,this.fini];const s=siens[lum19(r,v,w)>.30?2:lum19(r,v,w)>.045?0:1],k=clamp(lum19(r,v,w)/max(.02,lum19(...s)),.7,1.3);this.r=s[0]*k;this.g=s[1]*k;this.b=s[2]*k}}
  const n=vert.apply(this,o);if(garde)[this.r,this.g,this.b,this.fini]=garde;return n}
 return this}
const tailler9=(M,o)=>{ // une pièce avec ses teintes, ou avec celle que l'on essaie
 const e=nuancier9.essai;if(e?.o===o)o={...o,[e.c]:e.k};if(M.teindre)M.teindre(o.b,o.t);const D=o.t&&decors9.drap[o.t];etoffe19=D?.a!==undefined?{main:D.a,two:D.b,hem:D.c}:null;try{return nidModel(M,o.k)}finally{etoffe19=null}}
// Ce qui se teint dans une pièce, lu une fois dans sa forme : la part de bois ou d'étoffe que l'on voit vraiment. Une tranche de cadre ou un cordon ne suffisent pas, on ne paie pas pour si peu ; une bannière à tes armes garde les couleurs de ta cape.
const teignable9=new Map(),seTeint9=k=>{let r=teignable9.get(k);if(r)return r;if(!layered)return {b:false,t:false};const M=nidMetier(k);if(!M.genreDe)return {b:false,t:false};let b=0,d=0,tout=0,armes=0;etoffe19={main:0xa8262a,two:0x7a1c22,hem:0xffdc77};try{nidModel(M,k)}finally{etoffe19=null}
 const {P,N,K,F,idx}=M,mur=nidGoods[k].kind==='mur';for(let i=0;i<idx.length;i+=3){const [p,q,s]=[idx[i]*3,idx[i+1]*3,idx[i+2]*3],u=[0,1,2].map(l=>P[q+l]-P[p+l]),v=[0,1,2].map(l=>P[s+l]-P[p+l]),A=hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])/2;if(mur&&(N[p+2]>.6||P[p+2]>-.012))continue;tout+=A;const g=floor(F[idx[i]*2]);if(g===g9.bois||g===g9.planche)b+=A;else if(g===g9.broderie)armes+=A;else if(g===g9.etoffe||g===g9.velours){const x=max(K[p],K[p+1],K[p+2]),n=min(K[p],K[p+1],K[p+2]);if((x-n)/max(x,1e-3)>.42)d+=A}}
 r={b:b>.03&&b>tout*.05,t:d>.03&&d>tout*.05&&d>armes};teignable9.set(k,r);return r}
const possedeTon9=(g,k)=>!decors9[g][k].price||etages.acquis[g].includes(k)||g==='ebene'&&etages.acquis.bois.includes(k)
// Ranger une pièce teinte ne lui fait pas perdre sa couleur : nid.tons garde celles qui attendent au magasin.
const rangerTon9=o=>{if(!o.b&&!o.t)return;const L=(nid.tons??={})[o.k]??=[];if(L.length<99)L.push({b:o.b,t:o.t})},sortirTon9=o=>{const L=nid.tons?.[o.k];if(!L?.length)return o;const n=nid.stock[o.k]||0;if(L.length>n){const q=L.pop();if(q.b)o.b=q.b;if(q.t)o.t=q.t}if(!L.length)delete nid.tons[o.k];return o}
{const s=nid.tons,o={};if(s&&typeof s==='object')for(const [k,L] of Object.entries(s))if(nidGoods[k]&&Array.isArray(L)&&nid.stock[k]>0){const q=L.filter(v=>v&&typeof v==='object').slice(0,nid.stock[k]).map(v=>({b:Object.hasOwn(decors9.ebene,v.b)?v.b:undefined,t:Object.hasOwn(decors9.drap,v.t)?v.t:undefined})).filter(v=>v.b||v.t);if(q.length)o[k]=q}nid.tons=o
 for(const o of nidTous().flat()){if(o.b&&!Object.hasOwn(decors9.ebene,o.b))delete o.b;if(o.t&&!Object.hasOwn(decors9.drap,o.t))delete o.t}}
function donnerTon9(o,g,k){ // payer une fois, teindre à volonté
 const c=g==='ebene'?'b':'t',f=decors9[g][k];if(!f)return false;if(!possedeTon9(g,k)){if(purse.coins<f.price){say('Il te manque '+(f.price-purse.coins)+' pièces',1.4);foley(260,120,.12,.12);return false}etages.acquis[g].push(k);purse.coins-=f.price;savePurse();sauver9();coinSound();hudKey=''}
 if(f.a===undefined)delete o[c];else o[c]=k;foley(1100,500,.10,.12);later(()=>foley(900,420,.08,.08),110);nidBuild();nidMark(o);nidSave();return true}
// Le nuancier prend la place de l'étagère du bas, le temps de choisir. Toucher une teinte l'essaie, sans rien payer ; « Garder » la paie. Changer de meuble ou refermer rend l'ancienne.
const nuancier9={ouvert:false,essai:null}
function essayerTon9(o,g,k){const c=g==='ebene'?'b':'t',eu=!!nuancier9.essai;nuancier9.essai=null;if(possedeTon9(g,k)){donnerTon9(o,g,k);return}nuancier9.essai={o,g,k,c};foley(1100,500,.06,.10);nidBuild();nidMark(o)}
function rendreTon9(){if(!nuancier9.essai)return false;nuancier9.essai=null;nidBuild();return true}
function garderTon9(){const e=nuancier9.essai;if(!e)return false;nuancier9.essai=null;const f=donnerTon9(e.o,e.g,e.k);if(!f)nuancier9.essai=e;return f}
const nidEtage=nidShelf
nidShelf=function(){
 const o=$('#nidStock'),q=pastime?.kind==='nid'&&pastime.sel,p=q&&seTeint9(q.k),la=nuancier9.ouvert&&!!q&&(p.b||p.t),e=nuancier9.essai;el('#nidTon',b=>{b.disabled=!q||!p.b&&!p.t;b.classList.toggle('on',la)});el('#nidBar',b=>b.classList?.toggle('nuance',la))
 el('#nidGarde',b=>{b.hidden=!la||!e;if(e){const m=decors9[e.g][e.k].price-purse.coins;b.disabled=m>0;b.textContent=m>0?'Il te manque '+m:'Garder · '+decors9[e.g][e.k].price}});if(!la||!o?.replaceChildren||typeof document.createElement!=='function'){nidEtage();return}
 const L=[];for(const [g,c,nom] of [['ebene','b','Bois'],['drap','t','Étoffe']])if(p[c]){L.push(make('span','nom9',nom));for(const [k,f] of Object.entries(decors9[g])){const mise=e?.o===q&&e.c===c?e.k:q[c]||Object.keys(decors9[g])[0],b=make('button','ton9'+(mise===k?' on':''));b.type='button';const i=make('i');i.style.background=f.a===undefined?g==='ebene'?'linear-gradient(135deg,#a9713f 50%,#6a4027 50%)':`linear-gradient(135deg,${hex(livery().main)} 50%,${hex(livery().two)} 50%)`:g==='drap'?`linear-gradient(135deg,${hex(f.a)} 62%,${hex(f.c)} 62%)`:hex(f.a);b.append(i);if(!possedeTon9(g,k))b.append(make('b','',String(f.price)));b.setAttribute('aria-pressed',String(mise===k));b.setAttribute('aria-label',nom+' : '+f.name+(possedeTon9(g,k)?'':', '+f.price+' pièces'));b.onclick=()=>{const x=o.scrollLeft;essayerTon9(q,g,k);say(f.name,1);nidShelf();o.scrollLeft=x};L.push(b)}}
 o.replaceChildren(...L)}
{const avant=nidMark;nidMark=function(o,ok){const autre=pastime?.kind==='nid'&&pastime.sel!==o;avant(o,ok);if(autre){rendreTon9();nidShelf()}}
 const debut=nidStart;nidStart=function(f){if(typeof document.createElement==='function'&&document.body?.append&&!$('#nidTon')){const b=make('button','','Teintes'),g=make('button','gold','Garder');b.id='nidTon';g.id='nidGarde';b.type=g.type='button';g.hidden=true;b.onclick=()=>{nuancier9.ouvert=!nuancier9.ouvert;if(!nuancier9.ouvert)rendreTon9();nidShelf();const o=$('#nidStock');if(o)o.scrollLeft=0};g.onclick=()=>{garderTon9();nidShelf()};$('#nidTurn')?.before?.(b);$('#nidDone')?.before?.(g)}nuancier9.ouvert=false;nuancier9.essai=null;debut(f)}}
//@@ tentures.js
'use strict'
// Plafonds et rideaux. Le plafond ne se voit que d'en dessous : dès que l'œil passe au-dessus, il s'efface et la pièce reste ouverte.
// Listes et prix : decors9 (matieres.js). Même règle que les sols et les murs : on essaie dans la pièce, on paie une fois, on s'en sert partout.
const drapes10={avecPlafond:['logis','chambre','armes'],avecRideaux:['logis','chambre','armes']}
const vide9=g=>{g.traverse(o=>o.geometry?.dispose());g.clear()}
// Une surface tendue au-dessus de la pièce : quatre coins, vue du dessous. Les mesures vont de coin à coin, en mètres.
function dessous9(M,P,layer,c,{n=1,creux=0,raye=null}={}){
 const [A,B,D,E9]=P,mel=(u,v)=>[0,1,2].map(i=>mix(mix(A[i],B[i],u),mix(E9[i],D[i],u),v)),L=hypot(B[0]-A[0],B[1]-A[1],B[2]-A[2]),H=hypot(E9[0]-A[0],E9[1]-A[1],E9[2]-A[2]);let N=[(B[1]-A[1])*(E9[2]-A[2])-(B[2]-A[2])*(E9[1]-A[1]),(B[2]-A[2])*(E9[0]-A[0])-(B[0]-A[0])*(E9[2]-A[2]),(B[0]-A[0])*(E9[1]-A[1])-(B[1]-A[1])*(E9[0]-A[0])];const l=hypot(...N)||1,s=N[1]>0?-1:1;N=N.map(q=>q/l*s)
 for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,m=creux?5:1;M.color(raye?raye[i%raye.length]:c);if(!creux&&layer===g9.planche)M.mesure(L/2,H/2);const f=M.n;for(let j=0;j<=m;j++)for(const u of [a,b]){const v=j/m,p=mel(u,v),d=creux*4*v*(1-v)*L,e=creux*4*(1-2*v)*L/H,k=[N[0]+0*e,N[1],N[2]];p[1]-=d;M.vert(p[0],p[1],p[2],k[0]+(E9[0]-A[0])/H*e*-1,k[1],k[2]+(E9[2]-A[2])/H*e*-1,(u-.5)*L,(v-.5)*H,layer,0,0,.90)}M.demi=0
  for(let j=0;j<m;j++){const q=f+j*2;s*1<0?(M.tri(q,q+3,q+1),M.tri(q,q+2,q+3)):(M.tri(q,q+1,q+3),M.tri(q,q+3,q+2))}}
 return M}
const formePlafond9={ // chaque pan de plafond : ses coins, et de quel côté l'œil doit être pour le voir
 logis:r=>[{P:[[-r.w/2,3.29,-r.d/2],[r.w/2,3.29,-r.d/2],[r.w/2,3.29,r.d/2],[-r.w/2,3.29,r.d/2]],plan:[0,-1,0,-3.20]}],
 armes:r=>[-1,1].map(s=>{const G=typeof toitG9==='function',W=r.w/2,D=r.d/2,b=G?3.33:3.50,h=G?toitG9(0)-.17:4.82,a=atan2(h-b,W);return {P:[[s*W,b,-D],[s*W,b,D],[0,h,D],[0,h,-D]],plan:[-s*sin(a),-cos(a),0,-(W*sin(a)+b*cos(a))+.08]}}), // sous les chevrons de la grange, quand elle a son toit
 chambre:r=>[-1,1].flatMap(s=>{const D=r.d/2,zl=.5,e=4.8-(2.56-genou9)/rampant9,q=(x,z)=>[s*x,hautRampant(x)-.014,z],a=atan2(faite9-genou9,4.8),plan=[-s*sin(a),-cos(a),0,-(4.8*sin(a)+genou9*cos(a))+.03];return [[q(4.8,-D),q(4.8,zl-.60),q(e,zl-.60),q(e,-D)],[q(4.8,zl+.60),q(4.8,D),q(e,D),q(e,zl+.60)],[q(e,-D),q(e,D),q(0,D),q(0,-D)]].map(P=>({P,plan}))})}
function plafonner9(r){
 if(r===home)for(const g of [...r.hauts||[]])if(g.userData.charpente&&!g.userData.plafond){vide9(g);town.remove(g);r.hauts.splice(r.hauts.indexOf(g),1)} // un plafond tout simple peut avoir été bâti avec la salle (etages.js) : celui-ci prend sa place
 for(const g of r.plafonds9||[]){vide9(g);town.remove(g);const i=r.hauts?.indexOf(g);if(i>=0)r.hauts.splice(i,1)}r.plafonds9=[];const f=formePlafond9[r.k],s=Object.hasOwn(decors9.plafond,r.decor.plafond)?r.decor.plafond:'solives';if(!f||s==='solives'&&(r.k==='chambre'||r.k==='armes'&&typeof toitG9==='function'))return
 const B=decors9.bois[r.decor.bois]||decors9.bois.origine,o=livery(),blanc=0xe6dfcf;r.hauts??=[]
 for(const {P,plan} of f(r)){const g=group(town),M=metier9();g.userData={plan,q:r.k,plafond:true};if(roomNow!==r)g.visible=false;r.plafonds9.push(g);r.hauts.push(g);const [A,C9,D,E9]=P,L=hypot(C9[0]-A[0],C9[1]-A[1],C9[2]-A[2]),pt=(u,v,d=0)=>[0,1,2].map(i=>mix(mix(A[i],C9[i],u),mix(E9[i],D[i],u),v)+plan[i]*d),plat=r===home||!!r.plat
  M.at(r.x,0,r.z,0,()=>{
   if(s==='tente')dessous9(M,P,g9.etoffe,o.main,{n:max(4,Math.round(L/.62)),creux:plat?.018:.010,raye:[o.main,o.two,o.main,o.hem]})
   else dessous9(M,P,s==='ciel'?g9.ciel:g9.planche,s==='ciel'?0x24386e:s==='blanches'?blanc:s==='caissons'?0x6a4027:mixColor(B.a,0xb07a45,.55))
   const poutrelle=(u0,v0,u1,v1,w,h,c)=>{const a=pt(u0,v0,h/2-.004),b=pt(u1,v1,h/2-.004),l=hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),m=[0,1,2].map(i=>(a[i]+b[i])/2),lac=atan2(b[0]-a[0],b[2]-a[2]),t=-Math.asin((b[1]-a[1])/l);M.at(...m,lac,()=>M.box(0,0,0,w,h,l,c,3,{skip:'fb'}),{rx:t})}
   if(plat){const n=11,c=s==='blanches'?mixColor(blanc,0,.06):s==='ciel'?0x1c2c58:B.a;if(s!=='tente'&&s!=='caissons')for(let i=0;i<=n;i++){const u=mix(.012,.988,i/n);poutrelle(u,0,u,1,.12,.13,c);if((s==='rinceaux'||s==='ciel')&&M.genreDe){const p=pt(u,0,.127),q=pt(u,1,.127),l=q[2]-p[2];M.color(s==='ciel'?0xffc650:[0xc23a30,0x2a6cb0,0x2f8a5a][i%3]);M.ornement=s==='ciel'?orn9.losanges:orn9.feuilles;M.mesure(l/2,.040);facette9(M,[[p[0]-.040,p[1],p[2]],[p[0]+.040,p[1],p[2]],[q[0]+.040,q[1],q[2]],[q[0]-.040,q[1],q[2]]],[0,-1,0],[[-l/2,-.040],[-l/2,.040],[l/2,.040],[l/2,-.040]],s==='ciel'?g9.metal:g9.etoffe);M.demi=0;M.ornement=0}}
    if(s==='caissons'){const a=6,b=5;for(let i=0;i<=a;i++)poutrelle(mix(.008,.992,i/a),0,mix(.008,.992,i/a),1,.13,.14,0x5a3626);for(let j=0;j<=b;j++)poutrelle(0,mix(.010,.990,j/b),1,mix(.010,.990,j/b),.13,.135,0x5a3626);for(let i=0;i<a;i++)for(let j=0;j<b;j++){const p=pt((i+.5)/a,(j+.5)/b,.004);M.at(...p,0,()=>{for(let k=0;k<8;k++){const h=k*PI/4;M.ball(sin(h)*.10,-.010,cos(h)*.10,k%2?.024:.034,.010,.062,k%2?0xe0a03c:0xffc650,g9.metal,6,{ry:h})}M.ball(0,-.020,0,.036,.020,.036,(i+j)%2?0xc23a30:0x2a6cb0,g9.email,9);M.lathe(0,-.004,0,[[.205,.004],[.225,-.012],[.245,.004]],0xffc650,g9.metal,24)})}}}
   else if(s!=='tente'){const n=r.k==='armes'?4:0;for(let i=1;i<n;i++)poutrelle(0,i/n,1,i/n,.13,.15,s==='blanches'?mixColor(blanc,0,.06):B.a)}
   if(s==='tente'&&plat){M.lathe(0,3.10,0,[[.0,-.10],[.05,-.07],[.14,.0],[.16,.10]],o.hem,g9.velours,18);gland9(M,0,3.01,0,o.hem,2.2)}});if(M.n)M.build(g,{cast:false})}}
// Un rideau : la tringle, deux pans froncés, noués à mi-hauteur, un bandeau au-dessus.
function rideau9(M,f,d){
 const o=livery(),A=d.raye?o.main:d.a,B=d.raye?o.two:d.b,lay=d.velours?g9.velours:g9.etoffe,X=f.w/2,H=f.h+.40,top=f.y+f.h/2+.17,z=-.155,W=.30;M.cyl(f.u,top,z,.015,.015,f.w+.34,d.velours?0xe0a03c:fer29,g9.metal,8,{rz:PI/2});for(const s of [-1,1]){M.at(f.u+s*(X+.17),top,z,0,()=>M.lathe(0,0,0,[[.015,0],[.026,.010],[.014,.022],[.024,.042],[0,.060]],0xf0b445,g9.metal,9),{rz:-s*PI/2});M.strand([[f.u+s*(X+.10),top-.02,-.07],[f.u+s*(X+.10),top-.03,z*.8],[f.u+s*(X+.10),top-.016,z]],()=>.007,fer29,g9.metal,5)
  const nu=12,nv=12,Q=(a,b)=>{const v=1-b,n=Math.exp(-(((b-.42)/.13)**2)),l=W*mix(1,.36,n)*mix(1,.88,v*(1-n)),x=X+.14-l*a-.02*n,y=top-.012-v*H,p=a*4.5*tau;return [f.u+s*x,y,z+.012-.024*(.5+.5*sin(p))*(1-.35*n)-.030*n]},pan=(c0,a0,a1,lay2,m)=>{M.color(c0);const g=M.n;for(let j=0;j<=nv;j++)for(let i=0;i<=m;i++){const a=mix(a0,a1,i/m),b=1-j/nv,p=Q(a,b),e=.012,q=Q(min(1,a+e),b),w=Q(max(0,a-e),b),t=(q[2]-w[2])/((q[0]-w[0])||1e-4);M.vert(p[0],p[1],p[2]-(m<3?.003:0),t,0,-1,a*W*2.2,b*H,lay2,0,0,.78+.26*clamp((-p[2]+z+.012)/.024*-1+1))}for(let j=0;j<nv;j++)for(let i=0;i<m;i++){const q=g+j*(m+1)+i,w=q+m+1;s>0?(M.tri(q,w,w+1),M.tri(q,w+1,q+1)):(M.tri(q,w+1,w),M.tri(q,q+1,w+1))}}
  if(d.raye)for(let k=0;k<4;k++)pan(k%2?B:A,k/4,(k+1)/4,lay,4);else pan(A,0,1,lay,nu*2);pan(d.raye?o.hem:B,.90,1,g9.etoffe,2)
  const n=Q(.5,.42);M.lathe(n[0],n[1],n[2]+.006,[[.052,-.022],[.064,0],[.052,.022]],d.raye?o.hem:B,g9.etoffe,11,{sz:.62});if(d.velours)gland9(M,n[0]-s*.01,n[1]-.03,n[2]-.036,0xffc650,1.3)
  for(let i=0;i<5;i++)ring3(M,f.u+s*(X+.115-i*.055),top,z,.022,.0035,0xf0b445,g9.metal,9,{rz:PI/2})}}
function rideauter9(r){
 for(const g of r.rideaux9||[]){vide9(g);g.parent?.remove(g)}r.rideaux9=[];const d=decors9.rideau[r.decor.rideau];if(!d||d.a===undefined&&!d.raye||!r.murs)return
 for(const c in r.murs){const F=r.cotes[c].fenetres;if(!F?.length)continue;const M=metier9(),m=murDe(r,c),g=group(r.murs[c]);M.at(m.x,0,m.z,m.ry,()=>{for(const f of F)rideau9(M,f,d)});M.build(g);r.rideaux9.push(g)}}
function parer9(r,g){if(!r.bati||!layered&&!R.software)return;if((!g||g==='plafond'||g==='bois')&&drapes10.avecPlafond.includes(r.k)&&(g||r.pare9?.plafond!==purse.worn.cape)){plafonner9(r);(r.pare9??={}).plafond=purse.worn.cape}if((!g||g==='rideau')&&drapes10.avecRideaux.includes(r.k)&&(g||r.pare9?.rideau!==purse.worn.cape)){rideauter9(r);(r.pare9??={}).rideau=purse.worn.cape}}
for(const k of ['logis',...nidLieux]){const r=rooms[k];r.origine={plafond:'solives',rideau:'aucun',porte:'assortie',...r.origine};r.decor={...r.origine,...r.decor};const avant=r.surDecor,entre=r.enter;r.surDecor=function(g){avant?.call(this,g);parer9(this,g)};r.enter=q=>{entre?.(q);parer9(r)}}
// Les échantillons de ces trois rayons, photographiés comme les autres.
if(!R.software){const avant=stagePhoto;stagePhoto=(k,id)=>{
 const [g,n]=k==='finition'?id.split('-'):[];if(!['plafond','rideau','porte'].includes(g))return avant(k,id);if(!mannequin)avant('cape',purse.worn.cape);booth.clear();mannequin.root.visible=false;const M=metier9(),eye=g==='plafond'?[-.5,-.9,-1.5]:[-.45,.15,-2.5],h=group(booth)
 if(g==='rideau'){M.box(0,.05,.10,2.2,2.6,.05,0xf4e2c0,g9.mat);M.box(0,0,.05,1.0,1.2,.06,0x9fc4dd,g9.verre);for(const s of [-1,1]){M.box(s*.55,0,0,.10,1.4,.10,0x5a3626,3);M.box(0,s*.65,0,1.2,.10,.10,0x5a3626,3)}M.box(0,0,.02,.05,1.2,.05,0x5a3626,3);const d=decors9.rideau[n];if(d.a!==undefined||d.raye)rideau9(M,{u:0,y:0,w:1.0,h:1.2},d)}
 else if(g==='porte'){const c=decors9.porte[n].a??0x4f7f86;M.box(0,0,.03,1.0,1.8,.06,c,g9.planche);for(const y of [-.5,.5])M.box(-.05,y,-.012,.86,.08,.03,fer29,g9.metal);M.ball(.36,-.05,-.03,.045,.045,.045,0xf0b445,g9.metal,9);M.box(0,0,.10,1.5,2.4,.05,0xd9c3a2,g9.pierre)}
 else{const r0={k:'logis',x:0,z:0,w:2.6,d:2.2,decor:{plafond:n,bois:'origine'},hauts:null},sauve=[town.add,town.remove];const P=[[-1.3,.62,-1.1],[1.3,.62,-1.1],[1.3,.62,1.1],[-1.3,.62,1.1]],s=n,o=livery();if(s==='tente')dessous9(M,P,g9.etoffe,o.main,{n:6,creux:.03,raye:[o.main,o.two,o.main,o.hem]});else dessous9(M,P,s==='ciel'?g9.ciel:g9.planche,s==='ciel'?0x24386e:s==='blanches'?0xe6dfcf:s==='caissons'?0x6a4027:0x8a5a34)
  if(s!=='tente'&&s!=='caissons')for(let i=0;i<4;i++){M.box(-1.05+i*.70,.56,0,.12,.13,2.2,s==='blanches'?0xd8d0be:s==='ciel'?0x1c2c58:0x5a3626,3);if(s==='rinceaux'&&M.genreDe){M.color([0xc23a30,0x2a6cb0,0x2f8a5a][i%3]);M.ornement=orn9.feuilles;M.mesure(1.1,.04);facette9(M,[[-1.09+i*.70,.494,-1.1],[-1.01+i*.70,.494,-1.1],[-1.01+i*.70,.494,1.1],[-1.09+i*.70,.494,1.1]],[0,-1,0],[[-1.1,-.04],[-1.1,.04],[1.1,.04],[1.1,-.04]],g9.etoffe);M.demi=0;M.ornement=0}}
  if(s==='caissons'){for(let i=0;i<=2;i++){M.box(-1.2+i*1.2,.55,0,.13,.14,2.2,0x5a3626,3);M.box(0,.551,-1.0+i*1.0,2.6,.135,.13,0x5a3626,3)}for(const x of [-.6,.6])for(const z of [-.5,.5])M.at(x,.615,z,0,()=>{for(let k=0;k<8;k++){const a=k*PI/4;M.ball(sin(a)*.11,-.010,cos(a)*.11,k%2?.026:.036,.010,.066,k%2?0xe0a03c:0xffc650,g9.metal,6,{ry:a})}M.ball(0,-.02,0,.04,.022,.04,x*z>0?0xc23a30:0x2a6cb0,g9.email,9);M.lathe(0,-.004,0,[[.22,.004],[.24,-.012],[.26,.004]],0xffc650,g9.metal,20)})}}
 const m=M.build(h,{cast:false});if(M.genreDe)m.material=matiereVitrine9(eye);return [eye,g==='plafond'?[0,.60,.1]:[0,0,0]]}}
//@@ rayonnage.js
'use strict'
// La boutique du logis, rangée pour le pouce : cinq rayons en haut, leurs tiroirs dessous, et d'abord ce que l'on possède.
// Toucher un article le montre et dit ce qu'il coûte ; rien ne part tant que le bouton du bas n'est pas pressé.
const rayons29={
 moi:{nom:'À toi'},
 meubles:{nom:'Meubles',tiroirs:{assise:'Assises',table:'Tables',range:'Rangements',decor:'Décor',petit:'Petites pièces',tapis:'Tapis',fete:'Fête de l’hiver'}},
 murs:{nom:'Aux murs',tiroirs:{tableau:'Tableaux',etoffe:'Étoffes',lueur:'Miroirs et lumières',planche:'Étagères',trophee:'Trophées',fete:'Fleurs et fêtes'}},
 plafond:{nom:'Suspendus',tiroirs:{}},
 cour:{nom:'Cour',tiroirs:{}},
 decor:{nom:'Pièce',tiroirs:{f_sol:'Sols',f_mur:'Murs',f_bois:'Boiseries',f_plafond:'Plafonds',f_rideau:'Rideaux',f_porte:'Portes'}}}
const tiroirDe9=(()=>{const T9={};for(const [t9,L] of Object.entries({etoffe:'tapisserie banniere tenture_blason tenture_vent',lueur:'miroir miroir_rond vitrail lanterne_potence torchere applique horloge_dragon girandoles coucou',planche:'rayons livres etagere_coupes etagere_fioles porte_clefs etagere_plantes faiences',trophee:'panoplie bois ecu_mural haches lances tete_dragon hure espadon gouvernail cor',fete:'couronne_fleurs herbes_seches geranium fer_cheval masques guirlande_mur luth_mur nichoir cadran_mural couronne12 guirlande12 bas12'}))for(const k of L.split(' '))T9[k]=t9
 return k=>{const G=nidGoods[k];return G.kind==='mur'?T9[k]||'tableau':G.kind==='tapis'?'tapis':G.kind==='petit'?'petit':G.shelf==='mur'?'decor':G.shelf}})()
const rayonDe9=k=>{const G=nidGoods[k];return G.kind==='mur'?'murs':G.kind==='plafond'?'plafond':G.dehors||/_jardin$/.test(k)?'cour':'meubles'}
const duRayon9=(k,r,t9)=>{const G=nidGoods[k];if(G.gift&&!nid.stock[k])return false;if(r==='cour')return !!G.dehors||['banc_jardin','buis'].includes(k)||G.kind==='mur'&&G.dehors;return rayonDe9(k)===r&&(!t9||tiroirDe9(k)===t9)}
const boutique9={rayon:'meubles',tiroir:{meubles:'assise',murs:'tableau',decor:'f_sol'},vu:null}
const nomSalle9=k=>k==='logis'?'Salle du bas':devis9[k]?.titre||rooms[k]?.name||''
const ouPose9=k=>[['logis',nid.pose],...Object.entries(nid.salles||{})].flatMap(([s,L])=>L.filter(o=>o.k===k).map(o=>[s,o]))
function conseil9(k){const G=nidGoods[k],r=roomNow,L=[];if(G.kind==='mur'){L.push('S’accroche au mur.');if(r&&!cotesDe9(r).length)L.push('Ici, aucun mur ne s’y prête : garde-le pour une autre pièce.')}else if(G.kind==='plafond'){L.push('Se suspend au plafond.');if(!r?.plafond)L.push('Ici, le plafond, c’est le ciel : garde-le pour une autre pièce.')}else if(G.kind==='petit')L.push('Se pose au sol ou sur une table.');else if(G.dehors)L.push('Fait pour la cour, au grand air.')
 const s=seTeint9(k);if(s.b||s.t)L.push(s.b&&s.t?'Bois et étoffe à la couleur de ton choix.':s.b?'Bois à la couleur de ton choix.':'Étoffe à la couleur de ton choix.');return L.join(' ')||'Il reste où tu le poses, pour toujours.'}
panes.amenager=(body,cta)=>{
 const B=boutique9,fini=k=>k.startsWith('f_');if(nidShow!=='tout'&&nidShow!==B.dernier){if(fini(nidShow)){B.rayon='decor';B.tiroir.decor=nidShow}else if(rayons29[nidShow])B.rayon=nidShow;else if(rayons29.meubles.tiroirs[nidShow]){B.rayon='meubles';B.tiroir.meubles=nidShow}else if(nidShow==='mur')B.rayon='murs'} // un autre module peut encore demander un rayon par son ancien nom
 body.className='pane nid';const haut=make('div','kinds rayons9'),bas=make('div','kinds'),R9=rayons29[B.rayon],change=f=>{f();B.vu=null;if(typeof oublier9==='function')oublier9();renderSheet();$('#sheetBody').scrollTop=0}
 const mien=Object.values(nid.stock).reduce((p,q)=>p+q,0);for(const [k,r] of Object.entries(rayons29)){if(k==='cour'&&!etages.ouvert.includes('cour'))continue;const b=make('button',k===B.rayon?'on':'',r.nom+(k==='moi'&&mien?' · '+mien:''));b.type='button';b.setAttribute('aria-pressed',String(k===B.rayon));b.onclick=()=>change(()=>{B.rayon=k});haut.append(b)}
 const T9=Object.entries(R9.tiroirs||{}).filter(([k])=>B.rayon!=='decor'||!(k!=='f_sol'&&roomNow?.dehors)&&!(k==='f_plafond'&&!drapes10.avecPlafond.includes(roomNow?.k))&&!(k==='f_rideau'&&!drapes10.avecRideaux.includes(roomNow?.k)));let t9=B.tiroir[B.rayon];if(T9.length&&!T9.some(([k])=>k===t9))t9=B.tiroir[B.rayon]=T9[0][0]
 for(const [k,n] of T9){const b=make('button',k===t9?'on':'',n);b.type='button';b.setAttribute('aria-pressed',String(k===t9));b.onclick=()=>change(()=>{B.tiroir[B.rayon]=k});bas.append(b)}
 nidShow=B.dernier=B.rayon==='decor'?t9:'tout';const tete=T9.length?[haut,bas]:[haut]
 if(B.rayon==='decor'&&roomNow?.decor){const L=panes.finition(body,cta,t9.slice(2));body.replaceChildren(...tete,L);return}
 const list=make('div','goods'),moi=B.rayon==='moi',L=Object.keys(nidGoods).filter(k=>moi?nid.stock[k]>0||ouPose9(k).length:duRayon9(k,B.rayon,t9));if(moi)L.sort((p,q)=>(nid.stock[q]>0)-(nid.stock[p]>0))
 for(const k of L){const G=nidGoods[k],own=nid.stock[k]||0,P=ouPose9(k),court=G.price-purse.coins,b=make('button','good'+(B.vu===k?' on':'')+(own?' mine':''));b.type='button';b.setAttribute('aria-pressed',String(B.vu===k));const ici=P.some(([s])=>s===roomNow?.k)
  b.append(nidPic(k),make('strong','',G.name),make('small','',own?'À poser'+(own>1?' × '+own:''):moi?ici?'Ici':nomSalle9(P[0][0]):G.gift?'':G.price+' pièces'+(P.length?' · '+P.length+' chez toi':'')));if(!own&&!moi&&court>0)b.classList.add('cher');b.onclick=()=>{B.vu=B.vu===k?null:k;foley(900,600,.05,.08);const top=body.scrollTop;renderSheet();$('#sheetBody').scrollTop=top};list.append(b)}
 if(!L.length)list.append(make('p','vide9',moi?'Rien au magasin : tout ce que tu possèdes est posé.':'Rien ici pour l’instant.'))
 body.replaceChildren(...tete,list)
 const k=B.vu,G=k&&nidGoods[k],own=k&&nid.stock[k]>0,P=k?ouPose9(k):[],ici=P.find(([s])=>s===roomNow?.k)?.[1],court=G?G.price-purse.coins:0;cta.hidden=false
 $('#sheetNote').textContent=G?G.name+' : '+conseil9(k):'Touche un article pour le voir de près. Acheté, il est à toi pour toujours.';$('#sheetNote').classList?.toggle('general13',!G)
 if(!G||!own&&moi&&!ici){cta.disabled=false;cta.textContent='Déplacer mes meubles';cta.onclick=()=>nidStart();return}
 if(!own&&moi&&ici){cta.disabled=false;cta.textContent='Le déplacer';cta.onclick=()=>{B.vu=null;nidStart(ici)};return}
 cta.disabled=!own&&(G.gift||court>0);cta.textContent=own?'Le poser ici':court>0?'Il te manque '+court+' pièces':'Acheter · '+G.price
 cta.onclick=()=>{if(!(nid.stock[k]>0)){if(G.gift||purse.coins<G.price)return;purse.coins-=G.price;savePurse();nid.stock[k]=(nid.stock[k]||0)+1;coinSound();cheer(.25);nidSave()}const q=nidTake(k);B.vu=null;if(q)nidStart(q);else{B.rayon='moi';renderSheet()}}
}
//@@ glaces.js
'use strict'
// Glaces. Un miroir accroché montre la vraie pièce, et toi dedans. L'œil passe de l'autre côté de la glace et regarde par son cadre comme par une fenêtre :
// l'image a juste la taille de la glace, et rien de ce qui est derrière le mur n'y entre. Un seul à la fois, le plus proche de ceux que l'on voit.
const miroir29={rt:null,oeil:new T.PerspectiveCamera(),tour:0},boule29=new T.Sphere(),champ29=new T.Frustum()
function refleter9(){
 const E=miroir29,u=interieur.u;u.uPretes.value.z=0;if(R.software||!layered||!roomNow||typeof T.WebGLRenderTarget!=='function')return;let g=null,D=9
 for(const q of nidMeshes){const m=nidGoods[q.userData.nid.k].miroir;if(!m||!q.visible)continue;const d=q.getWorldPosition(V()).distanceTo(camera.position);if(d<D){D=d;g=q}}if(!g)return
 const [X,Y,Z]=nidGoods[g.userData.nid.k].miroir,c=g.localToWorld(V(0,0,Z)),n=V(0,0,-1).transformDirection(g.matrixWorld),e=camera.position.clone().sub(c),h=e.dot(n);if(h<.08)return;camera.updateMatrixWorld();champ29.setFromProjectionMatrix(mat19.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));boule29.set(c,hypot(X,Y));if(!champ29.intersectsSphere(boule29))return
 // L'œil virtuel, et son cadre : la droite de l'image est celle de qui regarde la glace.
 const o=camera.position.clone().addScaledVector(n,-2*h),vr=V(-1,0,0).transformDirection(g.matrixWorld).multiplyScalar(1),vu=V(0,1,0).transformDirection(g.matrixWorld),vn=n.clone().negate(),q=c.clone().sub(o),x=q.dot(vr),y=q.dot(vu),d=h,near=max(.05,d+.004),k=near/d,L=E.oeil
 // Vue de derrière la glace, la droite et la gauche s'échangent : on garde un repère direct.
 vr.negate();L.matrixAutoUpdate=false;L.matrixWorldAutoUpdate=false;L.matrixWorld.makeBasis(vr,vu,vn).setPosition(o);L.matrixWorldInverse.copy(L.matrixWorld).invert();L.projectionMatrix.makePerspective((-x-X)*k,(-x+X)*k,(y+Y)*k,(y-Y)*k,near,40);L.projectionMatrixInverse.copy(L.projectionMatrix).invert()
 E.rt??=new T.WebGLRenderTarget(384,640,{samples:0});u.uMiroirM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(L.projectionMatrix).multiply(L.matrixWorldInverse);u.uMiroirC.value.set(c.x,c.y,c.z,hypot(X,Y)+.02)
 if(E.tour++%2===0||E.pour!==g){E.pour=g;const r=roomNow,M=[...r.walls,...(r.hung||[])],v=M.map(m=>m.visible),S=R.shadowMap.autoUpdate,eye=interieur.oeil.clone(),p=toTown(o.x,o.z);for(const m of M)m.visible=true;g.visible=false;R.shadowMap.autoUpdate=false;interieur.oeil.set(p.x,o.y,p.z);const cible=R.getRenderTarget();u.uMiroir.value=null
  try{R.setRenderTarget(E.rt);R.clear();R.render(world,L)}finally{R.setRenderTarget(cible);R.shadowMap.autoUpdate=S;M.forEach((m,i)=>m.visible=v[i]);g.visible=true;interieur.oeil.copy(eye);u.uMiroir.value=E.rt.texture}}
 u.uPretes.value.z=1}
listeners.push(name=>{if(name==='view')refleter9();else if(name==='draw'&&!roomNow&&miroir29.rt){miroir29.rt.dispose();miroir29.rt=null;interieur.u.uMiroir.value=null}})
//@@ trophees.js
'use strict'
// Les trophées de la maison, refaits à chaque retour chez soi : les douze plumes dans leur vitrine, entre la descente de cave et son poteau ;
// les trois plus belles prises en haut du mur du levant, dans leur travée ; les coupes gagnées sur la cheminée ; l'écu scellé dans la hotte ; et le grand tapis, tissé.
const prises29=()=>Object.entries(album).filter(([k])=>k!=='botte').sort((x,y)=>y[1].best-x[1].best).slice(0,3),placePrise9=(i,n)=>(i-(n-1)/2)*.72,hautPrise9=2.67
// L'écu de la hotte : un cartouche de pierre sculptée, deux volutes, deux pattes de fer, et l'écu bombé aux couleurs portées.
const hotte29=Math.atan(.40/(home.h+.12-1.66)) // la pente de la brique (foyer.js) : la pierre s'y couche exactement
const volute29=(M,x,y,z,r,a0,sens,tours,e,c,l)=>{const n=Math.round(9*tours)+3,P=[];for(let i=0;i<=n;i++){const t9=i/n,a=a0+sens*t9*tours*tau,q=r*(1-.80*t9);P.push([x+cos(a)*q,y+sin(a)*q,z-.010*t9])}M.strand(P,u=>e*(1-.52*u),c,l,7);M.ball(x,y,z-.012,r*.34,r*.34,e*.9,c,l,8)}
function cartouche29(M){
 const p=0xe0ccaa,l=M.genreDe?g9.pierre:2,P=[];for(let i=0;i<=12;i++){const v=i/12;P.push([(v<.42?1:sqrt(max(0,1-((v-.42)/.58)**2))**.86)*.345,.395-v*.80])}const T9=[...P,...P.slice(0,-1).reverse().map(([x,y])=>[-x,y])];galette9(M,T9.map(([x,y])=>[x,y]),.085,p,l)
 M.strand(courbe29([...T9,T9[0]].map(([x,y])=>[x*.985,y*.985,.004]),1),()=>.026,p,l,7);M.box(0,.425,.030,.60,.060,.105,p,l);M.box(0,.462,.030,.66,.026,.125,p,l)
 for(const s of [-1,1]){volute29(M,s*.352,.372,-.010,.082,PI/2,-s,1.35,.026,p,l);volute29(M,s*.118,-.402,-.008,.050,s>0?PI*.80:PI*.20,-s,1.2,.020,p,l);M.box(s*.375,.02,.028,.11,.055,.022,fer29,M.genreDe?g9.metal:4);M.ball(s*.408,.02,.012,.013,.013,.009,0x7a7682,M.genreDe?g9.metal:4,6)}
 M.lathe(0,-.425,-.010,[[0,-.050],[.026,-.032],[.032,-.006],[.018,.014],[.030,.030]],p,l,10);ecuMural9(M,.555,livery())}
let vitrines9=[]
function exposer29(){
 for(const g of vitrines9){const i=home.hung?.indexOf(g)??-1;if(i>=0)home.hung.splice(i,1);town.remove(g);g.traverse(o=>o.geometry?.dispose())}vitrines9=[]
 const pose=(x,y,z,h,face,f)=>{const g=group(town,home.x+x,y,home.z+z),M=metier9();g.rotation.y=h;g.userData=face?{q:'logis',face}:{q:'logis'};f(M);if(!M.n)return town.remove(g);M.build(g,{cast:y>1&&!face});if(face)(home.hung??=[]).push(g);vitrines9.push(g)}
 pose(-1.80,1.93,home.d/2-.003,0,[0,1],M=>{M.box(0,0,-.014,.54,1.18,.028,0x5a3626,3);M.box(0,0,-.030,.52,1.16,.004,0x1c2850,M.genreDe?g9.velours:9,{skip:'b'});if(M.genreDe)moulure9(M,.26,.58,'fin')
  for(let i=0;i<12;i++){const x=.165-(i%3)*.165,y=.43-floor(i/3)*.285,got=treasure.includes(i),c=got?0xffd05a:0x34426e,l=got&&M.genreDe?g9.metal:9;M.at(x,y,-.036,0,()=>{M.strand([[.004,-.115,0],[0,-.04,-.006],[-.004,.05,-.010],[.006,.115,-.006]],u=>.0042*(1-.6*u),got?0xfff0b0:0x46558a,l,4);M.color(c)
   for(const s of [-1,1]){const f=M.n,n=7;for(let k=0;k<=n;k++){const u=k/n,w=.034*sin(PI*clamp(.10+u*.86))**.7*(1-.18*(k%2)),Y=-.055+u*.165,X=-.004*u;M.vert(X,Y,-.007,s*.25,0,-1,0,u*.16,l);M.vert(X+s*w,Y+.022,-.002,s*.5,.2,-1,w,u*.16+.02,l,0,0,.86)}for(let k=0;k<n;k++){const a=f+k*2;s>0?(M.tri(a,a+2,a+3),M.tri(a,a+3,a+1)):(M.tri(a,a+3,a+2),M.tri(a,a+1,a+3))}}},{rz:.10*(i%2?1:-1)})}})
 const L=prises29();L.forEach(([k,f],i)=>pose(home.w/2-.003,hautPrise9,placePrise9(i,L.length),PI/2,[1,0],M=>{const e=.62;M.lathe(0,0,0,[[0,-.034],[.262,-.034],[.262,0]],noyer9,g9.bois,26,{rx:PI/2,sz:e});if(M.genreDe)rondeur9(M,.246,'fin',30,e);M.at(0,.012,-.112,PI/2,()=>poisson9(M,k,{fin:1,long:clamp(.36+f.best/300,.38,.60)}));M.box(0,-.128,-.040,.20,.030,.008,0xf0b444,M.genreDe?g9.metal:0,{soft:.2});for(const s of [-1,1])M.ball(s*.088,-.128,-.045,.005,.005,.003,0x8a5a24,M.genreDe?g9.metal:0,5)}))
 // Le grand tapis de la salle, tissé aux couleurs portées.
 pose(-.2,.004,.6,0,null,M=>tapisBlason9(M,3.3,2.3,1.30))
 // L'écu de la hotte ; les coupes du Tournoi, puis le heaume d'argent des dix victoires.
 pose(2.7,2.42,home.d/2-(.80-.40*(2.42-1.66)/(home.h+.12-1.66)),0,null,M=>M.at(0,0,0,0,()=>M.at(0,0,-.083,0,()=>cartouche29(M)),{rx:hotte29}))
 pose(0,1.55,2.95,0,null,M=>{for(let i=0;i<min(5,laurels.titres);i++)M.at(1.95+i*.37,0,0,.2*(i%2?1:-1),()=>ameublement9.coupe[5](M),{s:.94-.10*(i%2)});if(purse.wins>=10)M.at(3.62,0,0,.25,()=>{const c=0xdde4ee,l=M.genreDe?g9.metal:0;M.box(0,.020,0,.20,.040,.16,0x2a2024,M.genreDe?g9.bois:3);M.lathe(0,.040,0,[[.030,0],[.022,.018],[.052,.030]],0xf0b445,l,12);M.lathe(0,.066,0,[[.070,0],[.082,.030],[.084,.090],[.074,.135],[.046,.168],[0,.180]],c,l,18);M.box(0,.158,-.080,.120,.014,.020,0x15161c,M.genreDe?g9.mat:0);M.box(0,.118,-.084,.014,.090,.010,0xf0b445,l);M.lathe(0,.072,0,[[.086,-.008],[.092,0],[.086,.008]],0xf0b445,l,18);M.strand([[0,.245,.0],[0,.300,.015],[0,.285,.070],[0,.215,.090]],u=>.020-.010*u,0xb8302a,M.genreDe?g9.velours:9,7)})})}
{const avant=home.enter;home.enter=r=>{avant(r);exposer29()}}
//@@ voisins.js
'use strict'
// Le voisinage de la maison : ce qui touche aux murs de ta cour, et que la vraie ville ne montre à personne d'autre. Une venelle pavée au sud, où donne le portillon ;
// des jardins au levant, avec leurs planches de choux, leurs ruches, une cabane, un épouvantail et la lessive ; et les façades des voisins, tournées vers toi.
// Tout est posé dans la ville (repère de la cour : x vers le levant, z vers la grange) et se voit de la cour, des fenêtres et de la tourelle. Dessin et tri : panorama.js.
const voisins9={
 lampes:[], // celles du voisinage : elles n'ont de halo que vues d'ici
 // Un pan de terrain plat, plus sombre à ses bords. x0, x1, z0, z1 ; teinte ; grain ; hauteur.
 sol(M,x0,x1,z0,z1,c,l,y=.03,ombre=.72){M.color(c);const n=max(1,Math.round((x1-x0)/1.6)),m=max(1,Math.round((z1-z0)/1.6)),f=M.n;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const x=mix(x0,x1,i/n),z=mix(z0,z1,j/m),b=min(min(x-x0,x1-x),min(z-z0,z1-z));M.vert(x,y,z,0,1,0,x,z,l,0,0,mix(ombre,1,ease(b/.7))*(1+.06*sin(x*1.7+z)*cos(z*1.3-x*.4)))}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,b=a+n+1;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}},
 // Le terrain dans les vraies matières des sols (paves.js), d'une seule nappe : gazon de ta cour, venelle pavée et sa flaque, jardins, verger, et le sol de la maison et de la grange,
 // que l'on voit quand l'œil recule au travers d'un mur. Chaque rectangle : x0, x1, z0, z1, mailles, matière, rang ; le plus haut recouvre.
 *terrain(N,C){
  const {pave,dalle,terre,herbe,sable}=soil,y=.022,c=cos(C.cap),s=sin(C.cap),ici=(X,Z)=>[C.x+c*X+s*Z,C.z-s*X+c*Z],teinte=(r,g,b)=>{const k=new T.Color(r,g,b);return ()=>k}
  const vert=(X,Z)=>new T.Color(1.92,2.04,1.62).multiplyScalar(.95+.07*sin(X*.9+Z*.5)*cos(Z*.7-X*.3)),bords=(X,Z)=>max(0,1-min(6.3-abs(X),5.3-abs(Z))/1.2),pas=[[-6.3,-2.7,-3.9,1.2],[-2.7,2.5,-2.4,-.8],[.3,2.1,-.8,5.3]],aupas=(X,Z)=>min(...pas.map(([a,b,e,f])=>hypot(max(a-X,0,X-b),max(e-Z,0,Z-f))))
  const nappe=(x0,x1,z0,z1,nu,nv,a,rang,{b=herbe,bord=b,ton=teinte(1,1,1),part=()=>0,eau=()=>-.4,pied=()=>0}={})=>{const i0=N.I.length,f=N.n,q=soilSize[a];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const X=mix(x0,x1,i/nu),Z=mix(z0,z1,j/nv),[x,z]=ici(X,Z);N.vert(x,y,z,X/q,Z/q,ton(X,Z),a,b,clamp(part(X,Z)),eau(X,Z),clamp(pied(X,Z)))}
   for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const o=f+j*(nu+1)+i,e=o+nu+1;N.face(o,e,o+1);N.face(o+1,e,e+1)}N.lot(i0,{rang,bord,a,b,Y:()=>y,contour:[[ici(x0,z0),ici(x1,z0),ici(x1,z1),ici(x0,z1)]]})}
  const usure=(X,Z)=>.10+.10*sin(X*1.3+Z)*cos(Z*1.7-X*.6),faite=etages.ouvert.includes('cour') // avant l'achat, une friche : ni dalles, ni pommier
  nappe(-4.4,14.4,-15.4,-9.2,15,6,herbe,0,{b:terre,bord:herbe,ton:vert,part:usure});nappe(-9.6,16,5.3,17.5,20,10,herbe,0,{b:terre,bord:herbe,ton:vert,part:usure});yield;nappe(6.3,15.4,-5.3,5.3,10,12,herbe,0,{b:terre,bord:herbe,ton:vert,part:usure});yield
  nappe(-9.6,19,-8.7,-5.3,30,6,pave,1,{ton:teinte(1.04,1,.94),part:(X,Z)=>.62*ease((abs(Z+7)-1.15)/.5),eau:(X,Z)=>-.17+.48*Math.exp(-((X-1.2)**2+(Z+7.0)**2)/1.2)+.42*Math.exp(-((X+5.4)**2+(Z+7.3)**2)/.8),pied:(X,Z)=>.8*ease((abs(Z+7)-1.0)/.6)});yield
  nappe(-6.3,6.3,-5.3,5.3,26,22,herbe,2,{b:terre,bord:herbe,ton:vert,part:(X,Z)=>faite?usure(X,Z)*.7+.62*Math.exp(-((aupas(X,Z)/.32)**2))+.75*Math.exp(-(((X-4)**2+(Z-2)**2)/.5)):usure(X,Z)*2,pied:faite?bords:()=>0});yield
  nappe(8,14.4,-.55,.35,8,2,terre,3,{part:(X,Z)=>.55*ease((abs(Z+.1)-.2)/.25)});nappe(10.7,11.4,-4.9,4.6,2,10,terre,4,{part:(X,Z)=>.55*ease((abs(X-11.05)-.15)/.2)});yield
  nappe(-12,-6.3,-5.3,5.3,6,8,dalle,3,{bord:dalle,ton:teinte(1,.96,.9)});nappe(-2.45,5.35,5.3,11.3,8,6,terre,3,{b:sable,bord:terre,ton:teinte(1.1,1.05,.98),part:usure});yield
 },
 // Les volumes que l'on ne montre qu'une fois, côté dehors. M : le maçon, C : la place de la cour dans la ville ; S : un second, pour les sols simples, qui servent tant que les images manquent.
 *batir(M,C,S=M){
  const W=6.3,D=5.3,r=dice(412),bois=0x7a5236,planche=0xa9764a,sol=(...o)=>S.at(C.x,0,C.z,C.cap,()=>voisins9.sol(S,...o))
  const feux=[],ici=f=>{const l=lamps.length,c=chimneys.length;M.at(C.x,0,C.z,C.cap,f);voisins9.lampes.push(...lamps.splice(l));feux.push(...chimneys.splice(c))} // leurs lampes et leurs fumées restent à eux
  ici(()=>{
   // La venelle, son caniveau, et le muret d'en face.
   sol(-9.6,19,-8.7,-5.3,0xd2ba98,5,.028);sol(-9.6,19,-7.32,-7.06,0xb39a7c,10,.040,1)
   M.at(0,0,-9.0,0,()=>{craft.muret(M,-4.2,3.0,1.05,.36,r);craft.muret(M,4.7,14.2,1.05,.36,r);for(const s of [-1,1])craft.pilier(M,3.85+s*.95,1.5,.46);craft.claie(M,3.15,4.55,1.05,0x8a5a34)})
  });yield;ici(()=>{
   // Derrière le muret, un verger au pied de la tour ronde.
   sol(-4.4,14.4,-15.4,-9.2,0x7fa24b,8,.022);for(const [x,z,s,c,f] of [[2.0,-11.6,.86,0x7aa648,0xf7c6d8],[8.4,-12.4,.92,0x86ad4e,null],[-3.6,-11.0,.70,0x74a046,0xf6e7a0],[12.6,-10.9,.72,0x6f9a45,0xe8483f]])craft.tree(M,x,z,s,r,c,f,false)
   for(const [x,z] of [[5.4,-11.2],[5.4,-12.8]]){M.box(x,.12,z,2.4,.24,.9,0x7a5a40,12,{fade:.7});for(let i=0;i<6;i++)futaie.boule(M,x-.95+i*.38,.34+.03*(i%2),z+r(-.14,.14),.17,.18,.17,[0x7fae4a,0x5f8f3f,0x93b355][i%3],5)}
  });yield;ici(()=>{
   // Les jardins du levant : une allée, quatre planches, une claie qui les ferme.
   sol(6.3,15.4,-5.3,11.4,0x86a94c,8,.022,1);sol(8.0,14.4,-.55,.35,0xcdb083,12,.034);sol(10.7,11.4,-4.9,4.6,0xcdb083,12,.036)
   for(const [x,z,k] of [[9.2,-3.9,0],[9.2,-1.9,1],[12.9,-3.9,2],[12.9,-1.9,0],[12.9,1.6,1]]){for(const s of [-1,1]){M.box(x,.11,z+s*.62,2.7,.22,.07,bois,3);M.box(x+s*1.32,.11,z,.07,.22,1.24,bois,3)}M.box(x,.10,z,2.6,.18,1.18,0x5a3f2a,12)
    for(let i=0;i<7;i++)for(const s of [-1,1]){const X=x-1.1+i*.37,Z=z+s*.28;if(k===0)futaie.touffe(M,X,.30,Z,.17,{graine:i*7+3,c:0x86b46a,nf:0,n:5});else if(k===1){M.box(X,.52,Z,.03,.7,.03,0x9a7a4a,3);if(i%2)M.ball(X,.40,Z-.03,.055,.055,.055,0xd8402f,0,6);futaie.touffe(M,X,.42,Z,.13,{graine:i*5+1,c:0x5f8f3f,nf:0,n:4})}else futaie.touffe(M,X,.26,Z,.14,{graine:i*3+9,fleurs:[0xf6c244,0xe8483f,0xffffff],n:4,nf:4})}}
   M.at(15.5,0,2.9,PI/2,()=>craft.claie(M,-8.5,8.4,1.15,0x8a5a34));for(const [x,z,s,c,f] of [[11.0,7.8,.80,0x86ad4e,0xf7c6d8],[13.8,9.0,.94,0x6f9a45,null],[14.0,-5.0,.66,0x74a046,0xf6e7a0]])craft.tree(M,x,z,s,r,c,f,false)
  });yield;ici(()=>{
   // L'épouvantail, vieux heaume de paille et cape rapiécée.
   M.at(11.05,0,-2.9,-1.2,()=>{M.box(0,.85,0,.09,1.7,.09,bois,3);M.box(0,1.28,0,1.35,.07,.07,bois,3);M.lathe(0,.62,0,[[.30,0],[.24,.35],[.13,.78]],0xb0793f,9,9);M.ball(0,1.60,0,.19,.21,.19,0xe3c888,9,9);M.lathe(0,1.70,0,[[.38,-.03],[.36,0],[.17,.05],[.12,.26],[0,.36]],0x8a6a3a,9,10);for(const s of [-1,1]){M.sheet([[s*.14,1.36,-.02],[s*.62,1.34,-.02],[s*.60,1.02,-.02,.05],[s*.18,.86,-.02,.03]],0x9a3a2e,9);for(let i=0;i<4;i++)M.box(s*.70,1.22-.03*i,0,.02,.18,.02,0xe3c264,9,{rz:s*(.5+.3*i)})}M.box(-.07,1.62,-.18,.04,.05,.02,ink);M.box(.07,1.62,-.18,.04,.05,.02,ink)})
   // La cabane, ses outils, et trois ruches.
   M.at(12.6,0,5.2,PI/2,()=>{M.box(0,1.05,.9,2.5,2.1,1.8,0xa9713f,11,{fade:.66});for(const x of [-1.2,1.2])M.box(x,1.1,-.02,.13,2.2,.13,bois,3);M.box(-.35,.95,-.03,.84,1.8,.05,0x6d4630,11);M.ball(-.02,.95,-.08,.035,.035,.035,iron,0,6);craft.window(M,.72,1.35,.5,.5,r,{cols:2,rows:2,sill:true});M.at(0,2.42,.85,0,()=>craft.slope(M,3.1,2.5,.8,0x9a4a3a));M.cyl(1.02,.55,-.22,.022,.022,1.5,0xa9713f,3,5,{rx:.16});M.box(1.02,-.02+.18,-.36,.26,.30,.03,iron,0,{rx:.16})})
   for(const [x,z] of [[10.0,4.0],[10.0,4.9],[10.05,5.8]]){M.box(x,.30,z,.52,.08,.52,0x7a4d2c,3);for(const s of [-1,1])for(const q of [-1,1])M.box(x+s*.2,.14,z+q*.2,.06,.28,.06,0x7a4d2c,3);M.lathe(x,.34,z,[[.24,0],[.27,.16],[.24,.36],[.14,.5],[0,.55]],0xe0bd6a,9,10);M.cyl(x+.25,.44,z,.05,.05,.04,0x2a2430,0,7,{rz:PI/2})}
  });yield;ici(()=>{
   // La lessive entre deux perches.
   for(const [a,b] of [[[9.8,2.3,2.0],[14.9,2.35,3.2]],[[9.7,2.3,9.7],[13.2,2.3,11.2]]]){for(const p of [a,b])M.box(p[0],p[1]/2,p[2],.09,p[1]+.1,.09,bois,3,{fade:.6});craft.laundry(M,a,b,r)}
   M.lathe(10.4,0,1.2,[[.24,0],[.31,.30],[.29,.30],[.22,.03]],0xb98a4c,9,10);M.ball(10.4,.27,1.2,.22,.10,.22,0xfaf6ec,9,8)
  });yield;ici(()=>{
   // Derrière la grange et la treille : bûches, un tas de foin, un grand arbre.
   sol(-9.6,6.3,5.3,11.4,0x7fa24b,8,.022,1);sol(-9.6,16,11.4,17.5,0x7fa24b,8,.022,1);for(const [x,z,s,c] of [[-6.2,10.9,1.02,0x6f9a45],[8.4,13.2,.9,0x7aa648]])craft.tree(M,x,z,s,r,c,null,false);for(let j=0;j<4;j++)for(let i=0;i<7-j;i++)M.cyl(6.5+j*.14+i*.27,.15+j*.235,9.6,.13,.13,.7,[0xa88462,0x94725a,0xb58c64][(i+j)%3],14,7,{rx:PI/2})
   M.lathe(-8.0,0,12.4,[[1.2,0],[1.3,.5],[1.0,1.3],[.35,2.0],[0,2.2]],0xe3c264,9,12);M.cyl(-8.0,1.4,12.4,.05,.05,2.9,bois,3,6)
  });yield
  ici(()=>{
   // Quand l'œil recule au travers d'un mur, il se tient chez toi ou dans la grange : on y voit leur sol, dalles ici, terre battue là.
   sol(-12,-6.3,-5.3,5.3,0xc9b08c,10,.030,.9);sol(-2.45,5.35,5.3,11.3,0xb98f62,12,.034,.9)
  });yield
  sol(-W,W,-D,D,0x86b04a,8,.022,.86) // le gazon de ta cour
  // Les façades d'en face, portes et volets tournés vers ta cour.
  for(const [x,z,ry,o] of [[17.6,1.8,PI/2,{seed:15,w:5.4,floors:2,barrel:false}],[17.9,-4.6,PI/2,{seed:20,w:4.8,floors:3,barrel:false}],[17.4,8.6,PI/2,{seed:31,w:5.2,floors:2,barrel:false}],[5.8,-16.4,PI,{seed:10,w:5.0,floors:3,barrel:false}],[11.6,-16.9,PI,{seed:18,w:5.4,floors:2,barrel:false}],[-7.4,-9.6,PI*.92,{seed:27,w:4.9,floors:2,barrel:false}],[10.6,16.6,0,{seed:16,w:5.2,floors:3,barrel:false}]]){ici(()=>M.at(x,0,z,ry,()=>buildHouse(M,{d:4.6,...o,cotes:[-1,1],ivy:o.seed===15})));yield}
  return feux
 },
 // Ce que la ville laisse nu parce que personne ne passe derrière : le dos de ta voisine de rangée, et ton propre pignon au-dessus du toit bas. Colombages, volets, une lucarne ronde.
 dos(M){
  const w=4.9,bois=pick(palette.bois,15),v=pick(palette.volet,31),p=spotAt(-.52,.9),q=spotAt(-.84,.9),B=0x46505f,n=agrandie9().floors,y=2.95+2.7*(n-1),W=5.2+.24*(n-1)*.7
  M.at(p.x,0,p.z,-.52,()=>{M.at(0,0,4.805,PI,()=>{for(const k of [-1,1])craft.window(M,k*w*.23,1.68,.86,1,dice(15+k),{stone:true,shutter:v})});M.at(0,0,4.81,PI,()=>craft.frames(M,w+.168,3.15,2.48,dice(556),{wood:bois,shutter:v,flower:0xf6c244,style:18}))})
  M.at(q.x,0,q.z,-.84,()=>M.at(0,0,4.81,PI,()=>{if(n>2)craft.frames(M,W,y-2.5,2.48,dice(97),{wood:B,shutter:0x28506f,flower:0xf59ab8,style:1});M.at(0,y,0,0,()=>{const Y=3.1,x=W*.24;M.box(0,.07,-.035,W,.14,.09,B,3,{skip:'b'});M.box(0,Y/2,-.035,.13,Y,.08,B,3,{skip:'b'});M.box(0,Y*.52,-.04,W*.46,.12,.09,B,3,{skip:'b'})
   for(const s of [-1,1]){M.box(s*x,.70,-.035,.11,1.40,.08,B,3,{skip:'b'});M.box(s*x*.5,Y*.3,-.03,.09,hypot(x,Y*.5),.07,B,3,{rz:s*atan2(x,Y*.5),skip:'b'})}M.cyl(0,Y*.27,-.055,.36,.36,.06,B,3,16,{rx:PI/2});M.cyl(0,Y*.27,-.07,.27,.27,.05,0x6f7d92,0,16,{rx:PI/2,glow:1})})}))
 },
 // Les dalles de ta cour, vues d'en haut (celles où l'on marche prennent le décor de la pièce).
 dalles(M){for(const [x0,z0,x1,z1] of [[-6.3,-3.9,-2.7,1.2],[-2.7,-2.4,2.5,-.8],[.3,-.8,2.1,5.3]])voisins9.sol(M,x0,x1,z0,z1,0xd8c4a0,10,.045,.94)},
 // Le terrain de la cour avant qu'elle soit à toi : herbes hautes, trois pommiers, une vieille charrette.
 friche(M){const r=dice(52);for(const [x,z,s,c,f] of [[-3.2,2.2,.9,0x7aa648,0xf7c6d8],[2.8,-1.6,1.0,0x6f9a45,null],[4.6,3.0,.74,0x86ad4e,0xf6e7a0]])craft.tree(M,x,z,s,r,c,f,false);for(let i=0;i<16;i++)futaie.touffe(M,r(-5.8,5.8),.14,r(-4.8,4.8),r(.22,.36),{graine:i*13+2,c:i%2?0x7f9f45:0x93a84e,fleurs:i%4===0?[0xffffff,0xf6c244]:null,n:6,nf:i%4===0?4:0});M.at(-.6,.45,-3.2,.5,()=>{M.box(0,.2,0,1.2,.08,2.0,0x8a6a45,3);for(const s of [-1,1]){M.box(s*.6,.42,0,.06,.4,2.0,0x8a6a45,3);M.lathe(s*.72,.05,.3,[[.44,-.04],[.48,0],[.44,.04]],0x7a5236,3,12,{rz:PI/2});M.box(s*.4,.1,-1.7,.06,.06,1.5,0x8a6a45,3)}})},
 // Au bord même de la fenêtre de la grande chambre : l'appui fleuri, le rebord du toit, une enseigne, le linge tendu jusqu'à la maison d'en face. Repère : pied de la façade, -z vers la place.
 fenetre(M,y){
  const r=dice(77),tuile=0x9a4a3a,b=0x5a3626
  // Le petit toit sous l'appui : trois rangs de tuiles, la gouttière de bois.
  M.at(0,y+.50,-.34,0,()=>{craft.slope(M,7.2,1.15,.62,tuile)});M.box(0,y+.02,-.98,7.3,.10,.14,b,3);for(let i=-3;i<=3;i++)M.box(i*1.1,y-.14,-.62,.12,.12,.86,b,3)
  // La jardinière et ses fers.
  M.box(0,y+.86,-.30,2.3,.20,.26,0x7a4a2e,3);for(let i=0;i<7;i++)futaie.touffe(M,-.98+i*.33,y+1.03,-.30,.17,{graine:i*11+5,fleurs:i%3?[0xe8483f,0xf59ab8]:[0xffffff,0xf6c244],c:i%2?0x5f8f3f:0x7dab49,n:6,nf:6});for(const s of [-1,1])M.box(s*.86,y+.72,-.24,.05,.10,.34,iron)
  // Volets ouverts contre la façade, potence et enseigne au heaume, lanterne.
  for(const s of [-1,1]){M.box(s*1.68,y+1.90,-.05,.82,1.76,.05,0x28506f,11);for(const v of [-.55,.55])M.box(s*1.68,y+1.90+v,-.085,.74,.09,.03,0x28506f,3)}
  M.at(-3.1,y+.9,0,0,()=>craft.sign(M,0,0,1.25,m=>{m.ball(0,.06,0,.17,.2,.05,0x9fb2cc,0,12);m.box(0,-.05,0,.3,.17,.06,0x9fb2cc);m.box(0,.0,-.05,.25,.045,.02,ink);m.box(0,.27,0,.06,.12,.04,0x2a6fb0)}))
  const n=lamps.length;craft.bracketLamp(M,2.55,y+1.35,.46);voisins9.lampes.push(...lamps.splice(n))
  // La corde à linge, de la potence jusqu'à une perche de la place.
  const A=[2.9,y+2.55,-.10],B=[7.6,y+1.1,-8.4];craft.laundry(M,A,[mix(A[0],B[0],.62),A[1]-.35,mix(A[2],B[2],.62)],r)
 },
 // Un passant, vu de loin : robe ou tunique, tête ronde, coiffe. Les pieds sur le sol, le visage vers -z. Quelques centaines de facettes.
 passant(M,i){
  const [robe,haut,peau,poil,coiffe]=[[0xb8433a,0xf0d8a8,0xf2c7a0,0x6a3f24,'fichu'],[0x3f6d9a,0x35506f,0xe8b48c,0x3a2a22,'chapeau'],[0x5f8f4a,0xe6d2a0,0xf4cfae,0xd9a441,'nue'],[0x8a5a9c,0xf3e6d0,0xc98d63,0x2a1c18,'voile'],[0xd99a34,0x7a4a2e,0xf0c39a,0xa8542a,'capuche'],[0x4c5a6a,0xb52a2a,0xecbd94,0x8d8f98,'chapeau']][i%6],r={n:0}
  M.lathe(0,0,0,[[.20,.02],[.285,.05],[.25,.30],[.185,.58],[.20,.74],[.13,.86],[.06,.90]],robe,9,9);M.lathe(0,0,0,[[.215,.50],[.222,.56],[.215,.62]],mixColor(robe,0x2a1c18,.5),3,9)
  for(const s of [-1,1]){M.ball(s*.10,.05,-.12,.075,.055,.11,0x4a3020,3,6);M.lathe(s*.205,.80,-.02,[[.075,-.40],[.082,-.20],[.055,0]],haut,9,6,{rz:s*.22});M.ball(s*.295,.38,-.03,.055,.06,.055,peau,0,6)}
  M.ball(0,1.10,0,.225,.225,.215,peau,0,10);M.ball(0,1.09,-.215,.03,.03,.03,mixColor(peau,0xd8705a,.4),0,5);for(const s of [-1,1])M.ball(s*.085,1.13,-.193,.022,.034,.016,ink,0,5)
  M.ball(0,1.15,.035,.238,.215,.215,poil,9,9)
  if(coiffe==='chapeau')M.lathe(0,1.24,.01,[[.37,.0],[.36,.03],[.21,.05],[.185,.18],[.07,.22],[0,.22]],i%2?0xc9a45a:0x6a3f24,3,10)
  else if(coiffe==='fichu'){M.ball(0,1.17,.03,.252,.225,.232,haut,9,9);M.ball(0,1.0,.20,.08,.10,.05,haut,9,6)}
  else if(coiffe==='voile'){M.ball(0,1.16,.03,.252,.23,.235,haut,9,9);M.box(0,.93,.20,.34,.42,.06,haut,9)}
  else if(coiffe==='capuche'){M.ball(0,1.14,.045,.262,.252,.235,haut,9,9);M.lathe(0,.80,.02,[[.27,0],[.20,.14]],haut,9,9)}
  if(i%3===0){M.lathe(-.33,.18,-.05,[[.09,0],[.14,.13],[.13,.14]],0xb98a4a,3,8);for(let k=0;k<4;k++)M.ball(-.33+.06*cos(k*1.6),.33,-.05+.06*sin(k*1.6),.05,.05,.05,k%2?0xd8402f:0xf0b43c,0,5)}
  if(i%6===1)M.cyl(.36,.52,-.06,.018,.02,1.04,0x7a5236,3,5)
 }
}
//@@ panorama.js
'use strict'
// Le vrai dehors. Par les fenêtres de la maison, autour de la tourelle et par-dessus les murs de la cour, on voit la vraie ville, en volume : ses maisons, sa place,
// ses fumées, ses lampes et ses collines, à leur place et à l'heure du jeu. Aucune image peinte : dès que l'on bouge, les toits glissent les uns devant les autres.
// Les formes de la ville sont triées une fois (taille vue de la maison, faces qui lui tournent le dos), puis fondues par carrés : peu d'appels, rien hors du cadre.
// Le dehors se dessine d'abord, seulement là où une fenêtre le montre, avec sa propre lumière ; la pièce se dessine ensuite par-dessus. L'un ne peut donc jamais traverser l'autre.
const alentour9={calque:7,on:true,debut:false,pret:false,jumeaux:[],bilan:null,lieux:{},
 tamis:{ville:[.016,.000009],pays:[.022,.000009],voisins:[.016,.000012]}, // [taille, surface] d'une pièce vue de la maison, au-dessous de quoi on ne la dessine pas
 carre:16} // côté, en mètres, des carrés où l'on fond la ville
{
 const D=alentour9,phi9=-.84,C9=phi9-PI/2 // la cour tourne le dos à la place : son levant regarde les prés
 // Où se tient chaque pièce dans la ville. u, z : depuis la façade de la maison, le long et vers l'arrière ; h : hauteur du plancher ; cap : direction que regarde le nord de la pièce (0 : vers +z).
 const lieu=(k,u,z,h,cap)=>{const p=devant(phi9,u,z);D.lieux[k]={x:p.x,z:p.z,h,cap}}
 lieu('tourelle',0,3.4,12.7,0);lieu('chambre',0,3.8,5.7,phi9+PI);lieu('logis',0,3.7,.05,phi9);lieu('cour',0,13,.02,C9)
 // La grange est au nord de la cour, porte à porte.
 {const c=D.lieux.cour,x=1.2,z=5.3+.4+4.2;const ici=(x,z,h=.05)=>({x:c.x+cos(C9)*x+sin(C9)*z,z:c.z-sin(C9)*x+cos(C9)*z,h,cap:C9});D.lieux.armes=ici(x,z)
 // Par la porte du levant, la salle du bas donne sur la cour : vue de là, la ville se place autrement. Les deux bouts du passage, distants de son épaisseur, se retrouvent face à face.
 D.lieux['logis>cour']=ici(-6.3-1.75-4.6,0)}
 // Une petite fenêtre qui donnerait à un mètre du mur voisin se décale de quelques pas : un jardin, un bout de toit tout proche, puis les collines.
 const pas=(cle,k,x,z,h=0)=>{const q=D.lieux[k],c=cos(q.cap),s=sin(q.cap);D.lieux[cle]={x:q.x+c*x+s*z,z:q.z-s*x+c*z,h:q.h+h,cap:q.cap}}
 pas('logis/sud','logis',0,-1.6);pas('logis/ouest','logis',-4,0);pas('chambre/est','chambre',6,-3);pas('chambre/ouest','chambre',-16,6)
 // Le pays monte derrière la dernière rue, là même où ta cour a pris place : autour d'elle on l'aplanit, et la colline reprend un peu plus loin. Négatif : terrain plat (repère de la cour).
 D.replat=(X,Z)=>max(abs(X-6)-17,abs(Z)-22)
}
if(!R.software&&layered){
 const D=alentour9,L=D.calque,groupe=new T.Group(),oeil=new T.PerspectiveCamera(49,1,.12,640),M4=new T.Matrix4(),UN=new T.Matrix4(),vue=new T.Matrix4(),coin=V()
 groupe.visible=false;groupe.matrixAutoUpdate=false;groupe.userData.dehors=true;town.add(groupe);oeil.layers.set(L);oeil.matrixAutoUpdate=oeil.matrixWorldAutoUpdate=false;D.groupe=groupe;D.oeil=oeil
 // ---- Trier et verser ----------------------------------------------------------------------------------
 // Une forme de la ville est faite de milliers de pièces posées l'une après l'autre : poutres, pierres, carreaux. On garde celles dont la taille, vue de la maison, dépasse le seuil ;
 // on retire aussi les faces qui tournent le dos à la maison, d'où que l'on y soit, et celles qui ne couvriraient pas deux points de l'écran.
 // Ce qui reste est versé dans de grands carrés de ville, une forme par carré et par matière. Tout avance par petits pas : rien ne se sent, même en marchant dans la rue.
 const bacs=new Map(),numeros=new Map(),numero=m=>{if(!numeros.has(m))numeros.set(m,numeros.size);return numeros.get(m)}
 const bac=(q,matiere,X,Z,c)=>{const k=q+'|'+numero(matiere)+'|'+Math.floor(X/c)+'|'+Math.floor(Z/c);let b=bacs.get(k);if(!b)bacs.set(k,b={q,matiere,L:[]});return b}
 const part=(b,g,mat)=>{let s=b.L.at(-1);if(!s||s.g!==g)b.L.push(s={g,mat,O:[]});return s.O}
 let coups=0;const souffler=n=>(coups+=n)>4000&&!(coups=0) // un pas : quatre mille facettes lues
 function* trier9(g,M9,ici,[seuil,menu],matiere,quartier,{hors,autour=11,c=D.carre}={}){
  const I=g.index?.array;if(!I)return 0;const P=g.attributes.position.array,mat=M9.clone(),[a0,a1,a2,,b0,b1,b2,,c0,c1,c2,,e0,e1,e2]=mat.elements,Hy=ici.h+2,n=I.length;let garde9=0,i=0
  while(i<n){
   // La pièce suivante : tant que les facettes parlent des mêmes sommets, c'est la même.
   let bas=1e9,fin=-1,k=i,x0=1e9,y0=1e9,z0=1e9,x1=-1e9,y1=-1e9,z1=-1e9;for(;k<n;k+=3){const a=I[k],b=I[k+1],d=I[k+2],m=a<b?a<d?a:d:b<d?b:d,h=a>b?a>d?a:d:b>d?b:d;if(m>fin&&k>i)break;if(m<bas)bas=m;if(h>fin)fin=h}
   for(let v=bas*3;v<=fin*3;v+=3){const x=P[v],y=P[v+1],z=P[v+2],X=a0*x+b0*y+c0*z+e0,Y=a1*x+b1*y+c1*z+e1,Z=a2*x+b2*y+c2*z+e2;if(X<x0)x0=X;if(X>x1)x1=X;if(Y<y0)y0=Y;if(Y>y1)y1=Y;if(Z<z0)z0=Z;if(Z>z1)z1=Z}
   const t9=hypot(x1-x0,y1-y0,z1-z0),X=(x0+x1)/2,Z=(z0+z1)/2,d=max(3,hypot(X-ici.x,Z-ici.z)-t9/2)
   if(t9/d>seuil&&!hors?.(X,(y0+y1)/2,Z,t9)){let O=null
    for(let f=i;f<k;f+=3){const a=I[f]*3,b=I[f+1]*3,e=I[f+2]*3,ax=a0*P[a]+b0*P[a+1]+c0*P[a+2]+e0,ay=a1*P[a]+b1*P[a+1]+c1*P[a+2]+e1,az=a2*P[a]+b2*P[a+1]+c2*P[a+2]+e2,ux=a0*P[b]+b0*P[b+1]+c0*P[b+2]+e0-ax,uy=a1*P[b]+b1*P[b+1]+c1*P[b+2]+e1-ay,uz=a2*P[b]+b2*P[b+1]+c2*P[b+2]+e2-az,vx=a0*P[e]+b0*P[e+1]+c0*P[e+2]+e0-ax,vy=a1*P[e]+b1*P[e+1]+c1*P[e+2]+e1-ay,vz=a2*P[e]+b2*P[e+1]+c2*P[e+2]+e2-az
     const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,A=sqrt(nx*nx+ny*ny+nz*nz);if(A<1e-9)continue;const dx=ici.x-ax,dy=Hy-ay,dz=ici.z-az,d2=dx*dx+dy*dy+dz*dz,L9=sqrt(d2),s=nx*dx+ny*dy+nz*dz+autour*A;if(s<=0||.5*min(A*L9,s)/(L9*d2)<menu)continue
     O??=part(bac(quartier,matiere,X,Z,c),g,mat);O.push(I[f],I[f+1],I[f+2]);garde9++}}
   if(souffler((k-i)/3))yield;i=k}
  return garde9
 }
 // Un bouquet de feuilles est une carte dont les quatre coins partagent un même point ; sa taille est rangée à part. On garde ceux qui comptent encore d'ici.
 function* cueillir9(g,M9,ici,seuil,matiere,quartier,{hors,c=D.carre}={}){
  const I=g.index?.array,F=g.attributes.fx?.array;if(!I||!F)return 0;const P=g.attributes.position.array,mat=M9.clone(),e=mat.elements;let garde9=0
  for(let i=0;i<I.length;i+=6){const k=I[i],o=I[i+2];let t9=F[k*2+1];if(!(t9>0))t9=hypot(P[o*3]-P[k*3],P[o*3+1]-P[k*3+1],P[o*3+2]-P[k*3+2])*.6
   const x=P[k*3],y=P[k*3+1],z=P[k*3+2],X=e[0]*x+e[4]*y+e[8]*z+e[12],Y=e[1]*x+e[5]*y+e[9]*z+e[13],Z=e[2]*x+e[6]*y+e[10]*z+e[14];if(souffler(2))yield;if(t9/max(2,hypot(X-ici.x,Z-ici.z))<seuil||hors?.(X,Y,Z,t9))continue;const O=part(bac(quartier,matiere,X,Z,c),g,mat);for(let j=0;j<6;j++)O.push(I[i+j]);garde9+=2}
  return garde9
 }
 const numerotes=new WeakMap()
 function* couler(){
  for(const [k,b] of bacs){
   let n=0,m=0;for(const s of b.L){const N=s.g.attributes.position.count;let T9=numerotes.get(s.g);if(!T9)numerotes.set(s.g,T9=new Int32Array(N).fill(-1));s.S=[];for(const i of s.O)if(T9[i]<0){T9[i]=n++;s.S.push(i)}s.J=Uint32Array.from(s.O,i=>T9[i]);for(const i of s.S)T9[i]=-1;m+=s.O.length;if(souffler(s.O.length/3))yield}
   const p9=new Float32Array(n*3),n9=new Int8Array(n*4),c9=new Float32Array(n*3),u9=new Float32Array(n*3),f9=new Float32Array(n*2),J=n>65535?new Uint32Array(m):new Uint16Array(m),B=new T.Box3();let o=0,j=0
   for(const s of b.L){const A=s.g.attributes,e=s.mat.elements,p=A.position.array,N=A.normal?.array,C=A.color?.array,U=A.uvw?.array,F=A.fx?.array,ech=127/(hypot(e[0],e[1],e[2])||1)
    for(const i of s.S){const x=p[i*3],y=p[i*3+1],z=p[i*3+2],X=e[0]*x+e[4]*y+e[8]*z+e[12],Y=e[1]*x+e[5]*y+e[9]*z+e[13],Z=e[2]*x+e[6]*y+e[10]*z+e[14];p9[j*3]=X;p9[j*3+1]=Y;p9[j*3+2]=Z;B.expandByPoint(coin.set(X,Y,Z))
     if(N){const u=N[i*3],v=N[i*3+1],w=N[i*3+2],l=ech/(hypot(u,v,w)||1);n9[j*4]=(e[0]*u+e[4]*v+e[8]*w)*l;n9[j*4+1]=(e[1]*u+e[5]*v+e[9]*w)*l;n9[j*4+2]=(e[2]*u+e[6]*v+e[10]*w)*l}
     for(let c=0;c<3;c++){if(C)c9[j*3+c]=C[i*3+c];if(U)u9[j*3+c]=U[i*3+c]}if(F){f9[j*2]=F[i*2];f9[j*2+1]=F[i*2+1]}j++;if(souffler(.6))yield}
    J.set(s.J,o);o+=s.J.length}
   const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(p9,3));G.setAttribute('normal',new T.BufferAttribute(n9,4,true));G.setAttribute('color',new T.BufferAttribute(c9,3));G.setAttribute('uvw',new T.BufferAttribute(u9,3));G.setAttribute('fx',new T.BufferAttribute(f9,2));G.setIndex(new T.BufferAttribute(J,1))
   if(b.matiere.side===T.DoubleSide)B.expandByScalar(.8);G.boundingBox=B;G.boundingSphere=B.getBoundingSphere(new T.Sphere());const f=new T.Mesh(G,b.matiere);f.matrixAutoUpdate=false;f.receiveShadow=true;ajouter(f,b.q,B.clone(),{fixe:true});bacs.delete(k);yield
  }
 }
 const ajouter=(m,q,B,o={})=>{m.layers.set(L);m.castShadow=false;m.frustumCulled=false;Object.assign(m.userData,{sand:true,jumelle:q});m.matrixWorldNeedsUpdate=true;groupe.add(m);D.jumeaux.push({m,B,q,...o});return m}
 // Ce qui ne se fond pas (eau, fumées, bateaux, brume) garde sa forme et sa matière : une jumelle la partage.
 const place=o=>{o.updateWorldMatrix(true,false);return M4.copy(town.matrixWorld).invert().multiply(o.matrixWorld)}
 function jumelle(o,q,opt={}){
  const g=o.geometry,m=o.isPoints?new T.Points(g,o.material):o.isInstancedMesh?new T.InstancedMesh(g,o.material,o.instanceMatrix.count):new T.Mesh(g,o.material);if(o.isInstancedMesh){m.instanceMatrix=o.instanceMatrix;m.instanceColor=o.instanceColor;m.count=o.count}
  m.matrixAutoUpdate=false;m.matrix.copy(place(o));m.receiveShadow=o.receiveShadow;m.renderOrder=o.renderOrder;g.boundingBox||g.computeBoundingBox();const B=g.boundingBox.clone().applyMatrix4(m.matrix);return ajouter(m,q,B,{o,partout:o.isPoints||o.isInstancedMesh||!isFinite(B.min.x),...opt})
 }
 const poids=g=>(g.index?g.index.count:g.attributes.position.count)/3
 function* serre(M,q,ici,tamis,autour,mat=UN){for(const N of [M,M.feuillu])if(N?.n){const g=N.geometry();yield;if(N===M)yield* trier9(g,mat,ici,tamis,stoneWork??=cityMaterial(),q,{autour});else yield* cueillir9(g,mat,ici,tamis[0]*1.2,futaie.matiere(0),q)}}
 // ---- Bâtir ---------------------------------------------------------------------------------------------
 const dansCour=(x,z)=>{const C=D.lieux.cour,c=cos(C.cap),s=sin(C.cap),dx=x-C.x,dz=z-C.z;return [c*dx-s*dz,s*dx+c*dz]} // de la ville au repère de la cour
 const retenus=new Set(['nord','sud','coeur','hotel','fond','pont','rue','mer','quai','front','large','hauts','faubourg','bourg','sente','allee','lices','arene','est','ouest'])
 function* batir(){
  const ici=D.lieux.tourelle,C=D.lieux.cour,T0=performance.now(),noter={},note=(k,de,a)=>{const o=noter[k]??={de:0,a:0};o.de+=Math.round(de);o.a+=Math.round(a)}
  // Ce qui n'a pas sa place dans la vue : ta propre maison, et les trois voisines dont ta cour, sa grange et ses jardins ont pris le terrain.
  const parties=[[-.824,30.66],[-1.059,30.92],[-.588,31.07]].map(([p,q])=>[q*sin(p),square.z+q*cos(p)])
  // La clôture des Lices passait au milieu de tes jardins : ses lisses et ses poteaux s'arrêtent avant eux.
  const lisse=(X,Z)=>{const u=clamp(((X-.85)*18.05+(Z-7.5)*16.2)/588.2);return hypot(X-.85-18.05*u,Z-7.5-16.2*u)<.45}
  const hors=(x,y,z,t)=>{if(y>24||t>40)return false;for(const [X,Z] of parties)if(hypot(x-X,z-Z)<4.9)return true;const [X,Z]=dansCour(x,z);return (X>-7.6||X>-8.4&&abs(Z)<3)&&X<15.8&&Z>-9.4&&Z<14&&y>-.2&&t<26||y<1.3&&(t<2||t>20)&&lisse(X,Z)}
  const auTilleul=(x,z)=>hypot(x-tilleul.x,z-tilleul.z)<3.9,horsPays=(x,y,z,t)=>t<16&&D.replat(...dansCour(x,z))<6.5||hors(x,y,z,t),pres=D.tamis.ville
  // Ta maison et sa voisine de rangée sont d'un seul tenant : on ne garde que la voisine. Le toit de la tienne se voit de la cour, monToit s'en charge.
  const rangee=new Set();maisonnee?.mesh?.traverse(o=>rangee.add(o));const horsRang=(x,y,z,t)=>chezMoi(x,z)||hors(x,y,z,t)
  // D'abord le ciel, les sols et le pays : dès cet instant, il y a déjà quelque chose de juste derrière les vitres. Puis les voisins et ta cour, puis la ville.
  for(const o of [skyDome,ciel.nuages,...starry.children])o?.layers.enable(L);world.traverse(o=>{if(o.isLight)o.layers.enable(L)})
  yield* sols9();if(motes)jumelle(motes,'fumees');yield
  // Le pays : prés, bois, montagnes, brume.
  for(const m of pays.children){if(!m.isMesh||m===lande.faubourg||m===lande.mer)continue;const g=m.geometry,grand=m===lande.maillage||m===lande.monts||m===lande.ruban||m.material.isShaderMaterial;if(m===lande.maillage)note('pays',poids(g),yield* terrasser(m,C));else if(m.material.isShaderMaterial&&g.index)note('pays',poids(g),yield* trouer(m));else if(grand){jumelle(m,'pays');note('pays',poids(g),poids(g))}
   else{note('pays',poids(g),yield* trier9(g,place(m),ici,D.tamis.pays,m.material,'pays',{hors:horsPays,c:58}));for(const c of m.children)if(c.isMesh&&c.geometry.attributes.fx)note('pays',poids(c.geometry),yield* cueillir9(c.geometry,place(c),ici,.018,c.material,'pays',{hors:horsPays,c:58}))}yield}
  yield* couler();D.debut=true
  // Les voisins, les abords de la fenêtre, ta cour.
  {const M=new Mason(),S=new Mason(),feux=yield* voisins9.batir(M,C,S);yield* serre(M,'voisins',{x:C.x,z:C.z,h:3},D.tamis.voisins,16);yield* serre(S,'solplat',{x:C.x,z:C.z,h:3},[0,0],16);yield* terrain9(C)
   const N=new Mason(),f=D.lieux.chambre,p=devant(-.84,0,0);N.at(p.x,0,p.z,-.84,()=>voisins9.fenetre(N,f.h));yield;yield* serre(N,'fenetre',{x:f.x,z:f.z,h:f.h},[.002,.0000008],9);feux9(feux)}
  yield;yield* maCour(C);yield* monToit();yield* couler();lueurs();yield* vivants()
  const sources=[];for(const o of town.children){const q=o.userData.part||o.userData.q;if(o===groupe||!retenus.has(q)||o===combles9||rangee.has(o)&&o!==maisonnee.mesh)continue;o.traverse(m=>{if(m.isMesh&&m.geometry?.attributes.position?.count&&!m.isSkinnedMesh&&!Array.isArray(m.material))sources.push([m,q])})}yield
  for(const [m] of sources){
   const mat=m.material,g=m.geometry,cle=mat===stoneWork?'ville':String(mat.customProgramCacheKey?.()??'').slice(0,22),feuilles=cle==='bouquets'
   if(mat===stoneWork||feuilles){
    // Le Grand Tilleul a son propre carré : on le voit de partout, sauf de la fenêtre qu'il boucherait.
    const M9=place(m).clone();if(!g.boundingBox)g.computeBoundingBox();const B=g.boundingBox.clone().applyMatrix4(M9).expandByScalar(1),deux=B.containsPoint(coin.set(tilleul.x,(B.min.y+B.max.y)/2,tilleul.z)),non=rangee.has(m)?horsRang:hors;yield
    for(const [q9,h] of deux?[['ville',(x,y,z,t)=>auTilleul(x,z)&&t<9||non(x,y,z,t)],['tilleul',(x,y,z,t)=>!auTilleul(x,z)||t>=9]]:[['ville',non]])note(cle,q9==='ville'?poids(g):0,feuilles?yield* cueillir9(g,M9,ici,pres[0]*1.2,mat,q9,{hors:h}):yield* trier9(g,M9,ici,pres,mat,q9,{hors:h}))}
   else if(cle.startsWith('heaumebourg-flot'))note('bateaux',poids(g),yield* trier9(g,place(m),ici,pres,stoneWork,'ville',{hors}))
   else if(mat.isShaderMaterial){jumelle(m,'eau');if(m===brine.mesh)large9(m);note('eau',poids(g),poids(g));yield}
  }
  yield* couler()
  D.bilan={noter,ms:Math.round(performance.now()-T0),formes:D.jumeaux.length,facettes:Math.round(D.jumeaux.reduce((s,j)=>s+poids(j.m.geometry),0)),ko:Math.round(D.jumeaux.filter(j=>j.fixe).reduce((s,j)=>s+Object.values(j.m.geometry.attributes).reduce((t9,a)=>t9+a.array.byteLength,j.m.geometry.index.array.byteLength),0)/1024)};D.pret=true;D.lieu=null
 }
 // La nappe de la mer s'arrête à cent mètres du quai : de la rue, personne ne le voit ; de la tourelle, si. Une bordure de la même eau la mène jusqu'à la brume.
 function large9(o){
  const P=[],I=[];for(const [a,b,c,e] of [[147.6,470,-330,350],[37,147.6,189.6,350],[37,147.6,-330,-53.6]]){const k=P.length/3;for(const z of [c,e])P.push(a,-.03,z,b,-.03,z);I.push(k,k+2,k+1,k+1,k+2,k+3)}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setIndex(I);G.computeBoundingBox();const f=new T.Mesh(G,o.material);f.matrixAutoUpdate=false;f.matrix.copy(place(o));f.renderOrder=o.renderOrder;ajouter(f,'eau',G.boundingBox.clone().applyMatrix4(f.matrix))
 }
 // La colline, percée d'un replat. Les grandes facettes qui mordraient sur la cour et ses jardins s'en vont ; une nappe plus fine les remplace, plate au milieu, à la pente du pays sur les bords.
 function* trouer(m){ // la même nappe, sans ce qui tombe sur le replat
  const g=m.geometry,M9=place(m).clone(),P=g.attributes.position.array,I=g.index.array,J=[],b=new Float32Array(P.length/3),p=V();for(let i=0;i<b.length;i++){p.fromArray(P,i*3).applyMatrix4(M9);b[i]=D.replat(...dansCour(p.x,p.z))}yield
  for(let i=0;i<I.length;i+=3)if(min(b[I[i]],b[I[i+1]],b[I[i+2]])>=7)J.push(I[i],I[i+1],I[i+2]);const G=new T.BufferGeometry();for(const k in g.attributes)G.setAttribute(k,g.attributes[k]);G.setIndex(J);G.computeBoundingBox()
  const f=new T.Mesh(G,m.material);f.matrixAutoUpdate=false;f.matrix.copy(M9);f.receiveShadow=m.receiveShadow;f.renderOrder=m.renderOrder;ajouter(f,'pays',G.boundingBox.clone().applyMatrix4(M9));yield;return J.length/3
 }
 function* terrasser(m,C){
  const reste=yield* trouer(m)
  const M=new Mason(),n=32,q=36,x0=-31,x1=43,z0=-42,z1=42,Y=[],lieu=(i,j)=>{const X=mix(x0,x1,i/n),Z=mix(z0,z1,j/q);return [C.x+cos(C.cap)*X+sin(C.cap)*Z,C.z-sin(C.cap)*X+cos(C.cap)*Z,D.replat(X,Z)]}
  for(let j=0;j<=q;j++){for(let i=0;i<=n;i++){const [x,z,e]=lieu(i,j),w=toWorld(x,z),s=lande.sol(w.x,w.z);Y.push(mix(min(-.12,s),s-.04,ease(clamp(e/7))))}yield}
  const h=(i,j)=>Y[clamp(j,0,q)*(n+1)+clamp(i,0,n)],dx=(x1-x0)/n,dz=(z1-z0)/q;for(let j=0;j<=q;j++){for(let i=0;i<=n;i++){const [x,z,e]=lieu(i,j),y=h(i,j),sx=(h(i+1,j)-h(i-1,j))/(2*dx),sz=(h(i,j+1)-h(i,j-1))/(2*dz),w=toWorld(x,z),c=lande.teinte(w.x,y,w.z,0);c.lerp(vert9,.55*(1-ease(clamp(e/9))));M.r=c.r;M.g=c.g;M.b=c.b;M.vert(x,y,z,-(cos(C.cap)*sx+sin(C.cap)*sz),1,-(cos(C.cap)*sz-sin(C.cap)*sx),x,z,grain.herbe)}yield}
  for(let j=0;j<q;j++)for(let i=0;i<n;i++){const u=j*(n+1)+i,v=u+n+1;M.tri(u,v,u+1);M.tri(u+1,v,v+1)}const N=M.geometry();N.computeBoundingBox();const o=new T.Mesh(N,m.material);o.matrixAutoUpdate=false;o.receiveShadow=true;ajouter(o,'pays',N.boundingBox.clone());return reste+n*q*2
 }
 const vert9=new T.Color(0x86ac45)
 // Les sols arrivent en images un peu après la ville : la jumelle les suit. La grande nappe d'herbe du pays monte elle aussi derrière la rue : on la couche au ras de la cour.
 function* aplanir(o){
  const g=o.geometry,M9=place(o).clone(),inv=M9.clone().invert(),P=g.attributes.position.array.slice(),N=g.attributes.normal.array.slice(),p=V();for(let i=0;i<P.length;i+=3){if(i%5400===5397)yield;p.fromArray(P,i).applyMatrix4(M9);const k=ease(clamp(D.replat(...dansCour(p.x,p.z))/7));if(k>=1)continue;p.y=mix(min(-.07,p.y),p.y,k);p.applyMatrix4(inv).toArray(P,i);N[i]*=k;N[i+1]=mix(1,N[i+1],k);N[i+2]*=k}
  const G=new T.BufferGeometry();for(const k in g.attributes)G.setAttribute(k,g.attributes[k]);G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('normal',new T.BufferAttribute(N,3));G.setIndex(g.index);G.computeBoundingBox();yield;yield* quadriller(G,M9,o.material,'sol',116)
 }
 // Les grandes nappes se débitent en carreaux qui partagent leurs sommets : par une fenêtre, on n'en dessine que quelques-uns.
 function* quadriller(g,M9,matiere,q='sol',c=36){
  const I=g.index.array,P=g.attributes.position.array,e=M9.elements,L9=new Map(),X=k=>e[0]*P[k]+e[4]*P[k+1]+e[8]*P[k+2]+e[12],Z=k=>e[2]*P[k]+e[6]*P[k+1]+e[10]*P[k+2]+e[14];for(let i=0;i<I.length;i+=3){if(i%6000===5997)yield;const a=I[i]*3,b=I[i+1]*3,d=I[i+2]*3,k=Math.floor((X(a)+X(b)+X(d))/3/c)+'|'+Math.floor((Z(a)+Z(b)+Z(d))/3/c);let L=L9.get(k);if(!L)L9.set(k,L=[]);L.push(I[i],I[i+1],I[i+2])}
  yield;for(const L of L9.values()){const G=new T.BufferGeometry(),B=new T.Box3();for(const k in g.attributes)G.setAttribute(k,g.attributes[k]);G.setIndex(new T.BufferAttribute(I.constructor.from(L),1));for(const i of L)B.expandByPoint(coin.fromArray(P,i*3));G.boundingBox=B;G.boundingSphere=B.getBoundingSphere(new T.Sphere());const f=new T.Mesh(G,matiere);f.matrixAutoUpdate=false;f.matrix.copy(M9);f.receiveShadow=true;ajouter(f,q,B.clone().applyMatrix4(M9));yield}
 }
 function* sols9(){D.jumeaux=D.jumeaux.filter(j=>{if(j.q!=='sol')return true;groupe.remove(j.m);return false});for(const o of town.children.filter(o=>o.userData.q==='sol'&&o.isMesh)){if(o.userData.pays)yield* aplanir(o);else if(o.geometry.index?.count>9000)yield* quadriller(o.geometry,place(o).clone(),o.material);else jumelle(o,'sol');yield}D.lieu=null}
 // Le terrain de ta cour et des jardins, dans les matières de la ville, dès que leurs images sont là. D'ici là, des sols unis tiennent la place.
 function* terrain9(C){
  if(D.terrain||!soils.laid||!soils.skin)return;const N=new Nappe();yield* voisins9.terrain(N,C);for(const p of N.lots)yield* tailler(N,[N],p);N.I=N.lots.flatMap(p=>p.F);const g=N.geometry();g.computeBoundingBox();yield
  const m=new T.Mesh(g,soils.skin);m.matrixAutoUpdate=false;m.receiveShadow=true;ajouter(m,'terrain',g.boundingBox.clone(),{fixe:true});D.terrain=true;D.lieu=null
 }
 // Les cheminées des voisins fument comme celles de la ville.
 function feux9(L9){if(!motes||!L9.length)return;const P=[],S=[];L9.slice(0,6).forEach(([x,y,z],i)=>{for(let k=0;k<5;k++){P.push(x,y,z);S.push((k+.5)/5+i*.07,0)}});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('kind',new T.Float32BufferAttribute(S,2));const m=new T.Points(g,motes.material);m.matrixAutoUpdate=false;m.renderOrder=4;ajouter(m,'fumees',new T.Box3(),{partout:true})}
 // Le soir, chaque lanterne a son halo, et sa flaque de lumière sur les pavés : un appel pour tous les halos, un pour toutes les flaques.
 let halos=null,flaques=null
 function lueurs(){
  const L9=[...lamps,...voisins9.lampes];if(L9.length){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(L9.flat(),3));halos=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,uniforms:{uGlow:airs.uGlow,uTime:airs.uTime,uPas:{value:1}},
   vertexShader:'uniform float uPas,uTime;varying float f;void main(){vec4 p=modelViewMatrix*vec4(position,1.);float L=length(p.xyz);f=(.86+.14*sin(uTime*6.3+position.x*3.7)*sin(uTime*2.9+position.z*2.3))*smoothstep(95.,30.,L);gl_Position=projectionMatrix*vec4(p.xyz*(1.-min(.45,L*.3)/L),1.);gl_PointSize=clamp(3.1*uPas/-p.z,4.,300.);}',
   fragmentShader:'uniform float uGlow;varying float f;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float k=1.-r,a=k*k*.26+pow(k,5.)*.50+pow(k,16.)*.9;gl_FragColor=vec4(mix(vec3(1.,.34,.06),vec3(1.,.62,.26),pow(k,6.))*a*f*uGlow,1.);\n#include <colorspace_fragment>\n}'}));halos.matrixAutoUpdate=false;halos.renderOrder=5;ajouter(halos,'halos',new T.Box3(),{partout:true})}
  if(typeof lightPools!=='undefined'&&lightPools?.isInstancedMesh){flaques=jumelle(lightPools,'flaques');flaques.material=lightPools.material.clone();flaques.material.color.setRGB(1,.44,.13);flaques.renderOrder=3}
 }
 const soir9=()=>{const g=airs.uGlow.value;for(const m of [halos,flaques])if(m)m.userData.rentre=g<.02;if(flaques)flaques.material.opacity=min(.9,.85*g);if(halos)halos.material.uniforms.uPas.value=.5*innerHeight*R.getPixelRatio()*camera.projectionMatrix.elements[5]}
 // Ta cour, vue de la tourelle et de la grange : ses murs, son herbe, son arbre. Tant qu'elle n'est pas à toi, c'est une friche.
 function* maCour(C){
  const loin={...D.lieux.tourelle,h:12},M=new Mason();if(!etages.ouvert.includes('cour')){M.at(C.x,0,C.z,C.cap,()=>voisins9.friche(M));yield* serre(M,'friche',loin,D.tamis.voisins,14);return}
  const r=rooms.cour;batir9(r);yield;M.at(C.x,0,C.z,C.cap,()=>voisins9.dalles(M));yield* serre(M,'macour',loin,D.tamis.voisins,14)
  const vers=new T.Matrix4().makeRotationY(C.cap).setPosition(C.x-cos(C.cap)*r.x-sin(C.cap)*r.z,C.h,C.z+sin(C.cap)*r.x-cos(C.cap)*r.z),L9=[]
  // La façade de la grange se retire quand on est dedans ; le dos de ta maison ne se voit que de la grange.
  for(const o of town.children)if(o.userData.q==='cour')o.traverse(m=>{if(m.isMesh&&m.visible)L9.push([m,o===r.murs.nord?'cour-nord':o===r.murs.ouest?'cour-ouest':'macour'])})
  for(const [m,q] of L9){const g=m.geometry,mat=vers.clone().multiply(place(m)),ici=q==='cour-ouest'?{...D.lieux.armes,h:1}:loin;if(m.material===stoneWork)yield* trier9(g,mat,ici,[.012,.000006],stoneWork,q,{autour:14});else if(g.attributes.fx&&m.material.side===T.DoubleSide)yield* cueillir9(g,mat,ici,.014,m.material,q)}
  D.courPrise=true
 }
 // Vue de la cour, ta maison se dresse derrière son toit bas : ses étages, ses combles, et la tourelle dès qu'elle est à toi.
 const chezMoi=(x,z)=>{const q=D.lieux.logis,dx=x-q.x,dz=z-q.z,c=cos(q.cap),s=sin(q.cap),X=c*dx-s*dz,Z=s*dx+c*dz;return abs(X)<3.3&&Z>-5.8&&Z<2.6}
 function* monToit(){
  const cle=etages.ouvert.length;D.toitDe=cle;const ici={...D.lieux.cour,h:2},L9=[];for(const [o,f] of [[maisonnee?.mesh,(x,y,z)=>!chezMoi(x,z)],[combles9,null]])o?.traverse(m=>{if(m.isMesh)L9.push([m,f])})
  const M=new Mason();voisins9.dos(M);yield* serre(M,'cour-toit',ici,[.012,.000006],15)
  for(const [m,hors] of L9){const g=m.geometry;if(m.material===stoneWork)yield* trier9(g,place(m),ici,[.012,.000006],stoneWork,'cour-toit',{hors,autour:15});else if(g.attributes.fx&&m.material.side===T.DoubleSide)yield* cueillir9(g,place(m),ici,.014,m.material,'cour-toit',{hors})}
 }
 const oter=q=>{D.jumeaux=D.jumeaux.filter(j=>{if(j.q!==q)return true;groupe.remove(j.m);j.m.geometry.dispose();return false})}
 // Le travail attend dans une file, dont un seul étalement prend un pas par image : une miette de deux millièmes de seconde, ou plus sous un voile. Il s'arrête où il en est, et reprend là.
 const file9=[];let suite=null,quand=0
 function* derouler(){while(file9.length){if(file9[0].next().done)file9.shift();else yield}D.enCours=false}
 D.porte=(r,q)=>q.genre==='porte'&&!q.dedans&&!r.jardin&&!!D.lieux[r.k] // cette porte s'ouvre sur le vrai dehors
 D.suspendre=()=>{const i=aisance.travaux.findIndex(o=>o.nom==='dehors');if(i>=0)aisance.travaux.splice(i,1);D.enCours=false}
 const prevoir=()=>{if(!builtTown)return false;if(!suite)file9.push(suite=batir());return file9.length>0}
 D.preparer=()=>{if(!D.enCours&&prevoir()){D.enCours=true;etaler(derouler(),'dehors')}}
 D.finir=()=>{D.suspendre();if(prevoir())for(const _ of derouler());} // tout de suite : pour les outils et les essais
 // La cour, un étage ou la tourelle que l'on vient d'acheter : ces morceaux-là se refont.
 D.reprendreCour=()=>{
  if(D.pret&&D.toitDe!==etages.ouvert.length){oter('cour-toit');file9.push((function*(){yield* monToit();yield* couler();D.lieu=null})())}
  if(D.pret&&!D.courPrise&&etages.ouvert.includes('cour')){D.courPrise=true;D.terrain=false;oter('friche');oter('terrain');file9.push(terrain9(D.lieux.cour),(function*(){yield* maCour(D.lieux.cour);yield* couler();D.lieu=null})())}}
 // Quand avancer : en ville, deux secondes après que le voile s'est levé ; chez toi, dès le voile de la porte (la salle du bas a déjà trois fenêtres et une porte sur la cour). Jamais au combat, ni pendant qu'un autre lieu s'ouvre.
 listeners.push((name,e)=>{
  if(name==='draw'){if(quand&&t>quand&&roam.active&&!roomNow&&!veiled&&soils.laid){quand=0;D.preparer()}return}
  if(name==='sols'&&suite){file9.push(sols9(),terrain9(D.lieux.cour));if(roomNow&&D.lieux[roomNow.k])D.preparer();else quand=t+2}
  else if(name==='room'&&D.lieux[e.k]&&!D.lieux[e.k].vif){quand=0;D.reprendreCour();D.preparer()}
  else if(name==='town'||name==='round'||name==='room'){D.suspendre();quand=name==='room'||name==='town'&&e.open?t+2:0}
 })
 // ---- Placer autour de la pièce -----------------------------------------------------------------------
 // Le point (x,z) de la ville vient sous l'origine de la pièce, le plancher à sa hauteur, le cap voulu face au nord.
 D.placer=(r,k=r.k)=>{const q=D.lieux[k];if(!q||D.lieu===k)return q;D.lieu=k;const t9=-q.cap,c=cos(t9),s=sin(t9);groupe.matrix.makeRotationY(t9).setPosition(r.x-c*q.x-s*q.z,-q.h,r.z+s*q.x-c*q.z);groupe.matrixWorldNeedsUpdate=true;groupe.updateMatrixWorld(true);return q}
 // ---- Les vitres --------------------------------------------------------------------------------------
 // Des losanges sertis de plomb : un verre un peu vert, un peu épais, chacun penché à sa façon. Le dehors passe au travers ; de biais, il renvoie la pièce.
 let verre9=null
 D.vitrer=(r,c,g)=>{
  const L9=(r.cotes[c].fenetres||[]).filter(f=>f.dehors!==false);if(!L9.length||!D.lieux[r.k])return false;const P=[],U=[],B=[],I=[],z=.15,m=murDe(r,c)
  for(const f of L9)for(const [a,b] of f.ouvre?[[-1,-1/3],[1/3,1]]:[[-1,1]]){const n=P.length/3;for(const [i,j] of [[a,-1],[b,-1],[b,1],[a,1]]){P.push(f.u+i*f.w/2,f.y+j*f.h/2,z);U.push(f.u+i*f.w/2,f.y+j*f.h/2);B.push(i*f.w/2,j*f.h/2,f.w/2,f.h/2)}I.push(n,n+2,n+1,n,n+3,n+2)}
  verre9??=new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,uniforms:{uVoile:ciel.commun.uVoile,uJour:{value:new T.Color(1,1,1)},uDedans:{value:new T.Color(.5,.4,.3)},uNuit:{value:0}},
   vertexShader:'attribute vec4 bord;varying vec2 p;varying vec4 q;varying vec3 w,n;void main(){p=uv;q=bord;w=(modelMatrix*vec4(position,1.)).xyz;n=normalize(mat3(modelMatrix)*vec3(0.,0.,-1.));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
   fragmentShader:`varying vec2 p;varying vec4 q;varying vec3 w,n;uniform sampler2D uVoile;uniform vec3 uJour,uDedans;uniform float uNuit;
    vec3 al3(vec2 a){vec3 b=fract(vec3(a.xyx)*vec3(.1031,.1030,.0973));b+=dot(b,b.yxz+33.33);return fract((b.xxy+b.yzz)*b.zyx);}
    void main(){const float t=.135;const mat2 R=mat2(.70710678,-.70710678,.70710678,.70710678);vec2 a=R*p/t,k=floor(a),z=(fract(a)-.5)*t;float px=length(fwidth(p))*.7;vec3 g=al3(k+5.);
     float e=t*.5-max(abs(z.x),abs(z.y)),l=max(.0042,px*.55),pl=(1.-smoothstep(l,l+px,e))*min(1.,.0055/max(px*.8,.0001)+.30);vec4 v=texture2D(uVoile,p*.9+g.xy*.4);
     vec3 V=normalize(cameraPosition-w),N=normalize(n+vec3(g.xy-.5,g.z-.5)*.10);float F=pow(1.-clamp(abs(dot(V,N)),0.,1.),3.2);
     vec3 teint=mix(vec3(.62,.86,.72),vec3(.98,.92,.70),g.x)*uJour;teint=mix(teint,vec3(.50,.74,.90)*uJour,step(.80,g.z));float ep=.07+.13*g.y+.10*smoothstep(.45,.75,v.r);
     vec2 b=q.zw-abs(q.xy);ep+=.16*(1.-smoothstep(0.,.10,min(b.x,b.y)));vec3 c=mix(teint,uDedans*(.55+.5*g.y),F);float al=max(ep,F*.62)+uNuit*.10;c+=uJour*.5*smoothstep(.026,.0,length(z-vec2(-.018,.020)))*(1.-uNuit);
     gl_FragColor=vec4(mix(c,(vec3(.050,.048,.055)+uDedans*.05)*(1.-.6*uNuit),pl),mix(al,1.,pl));
     #include <colorspace_fragment>
    }`})
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('uv',new T.Float32BufferAttribute(U,2));G.setAttribute('bord',new T.Float32BufferAttribute(B,4));G.setIndex(I);const o=new T.Mesh(G,verre9);o.position.set(m.x,0,m.z);o.rotation.y=m.ry;o.renderOrder=1;o.userData.vitre=true;g.add(o);return true
 }
 listeners.push(name=>{if(name!=='room'||!verre9)return;const {k,n}=soleil9(),u=verre9.uniforms;u.uJour.value.setRGB(mix(mix(.95,1.,k),.06,n),mix(mix(1.,.72,k),.09,n),mix(mix(1.02,.56,k),.18,n));u.uDedans.value.setRGB(.52,.38,.24);u.uNuit.value=n})
 // ---- Les ouvertures -----------------------------------------------------------------------------------
 // Chaque fenêtre visible découpe l'image : on ne dessine le dehors que dans le rectangle qui les contient, et seulement les carrés de ville qu'une fenêtre peut montrer.
 const ouvertures=r=>r.jours9??=[...Object.entries(r.cotes||{}).flatMap(([c,W])=>[...(W.fenetres||[]).filter(f=>f.dehors!==false).map(f=>[c,D.lieux[r.k+'/'+c]?r.k+'/'+c:r.k,.2,f.u,f.y,f.w,f.h]),...(W.vides||[]).map(v=>[c,r.k,.2,(v[0]+v[1])/2,(v[2]+v[3])/2,v[1]-v[0],v[3]-v[2]])]),
  ...(r.issues||[]).filter(q=>D.porte(r,q)).map(q=>[q.cote,D.lieux[r.k+'>'+q.vers]?r.k+'>'+q.vers:r.k,(q.fond||1.75)-.05,q.u,q.h/2,q.w+.18,q.h+.2])]
  .map(([c,ou,fond,u,y,w,h])=>{const m=murDe(r,c),k=cos(m.ry),s=sin(m.ry);return {c,ou,Q:[0,fond].map(z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const X=u+a*w/2,p=toWorld(m.x+k*X+s*z,m.z-s*X+k*z);return V(p.x,y+b*h/2,p.z)}))}}).map(f=>{const n=f.Q[1][0].clone().sub(f.Q[0][0]).normalize();return {...f,plan:new T.Plane(n,-n.dot(f.Q[0][0])-(f.Q[1][0].distanceTo(f.Q[0][0])>1?1.6:.1))}}) // rien de ce qui est en deçà de ce plan ne passe par l'ouverture
 const plan=new T.Frustum(),cadres=new Map(),tampon=new T.Matrix4(),proj=new T.Matrix4()
 // Le rectangle, à l'écran, d'un quadrilatère coupé au ras de l'œil.
 function borne(Q){
  const P=Q.map(p=>coin.copy(p).applyMatrix4(camera.matrixWorldInverse).toArray()),r=[9,9,-9,-9],e=-.1,vu=(x,y,z)=>{coin.set(x,y,z).applyMatrix4(camera.projectionMatrix);r[0]=min(r[0],coin.x);r[1]=min(r[1],coin.y);r[2]=max(r[2],coin.x);r[3]=max(r[3],coin.y)}
  for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4];if(a[2]<e)vu(...a);if(a[2]<e!==b[2]<e){const k=(e-a[2])/(b[2]-a[2]);vu(mix(a[0],b[0],k),mix(a[1],b[1],k),e)}}
  return r[2]<r[0]?null:r
 }
 // Dans un bien, les murs sont étroits, coupés de pignons et de pans : le rectangle commun à plusieurs fenêtres déborde de la pièce, et l'on voyait des carrés de ville flotter dans le noir.
 // On garde donc, de chaque ouverture, des bandes qui suivent ses bords ; tout le reste du rectangle redevient noir (voiler11).
 const jours11=[],contour11=Q=>{const P=Q.map(p=>coin.copy(p).applyMatrix4(camera.matrixWorldInverse).toArray()),L=[],e=-.1,vu=(x,y,z)=>{coin.set(x,y,z).applyMatrix4(camera.projectionMatrix);L.push([coin.x,coin.y])};for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4];if(a[2]<e)vu(...a);if(a[2]<e!==b[2]<e){const k=(e-a[2])/(b[2]-a[2]);vu(mix(a[0],b[0],k),mix(a[1],b[1],k),e)}}return L}
 const entre11=(L,x0,x1)=>{let bas=9,haut=-9;const va=y=>{bas=min(bas,y);haut=max(haut,y)};for(let i=0;i<L.length;i++){const [ax,ay]=L[i],[bx,by]=L[(i+1)%L.length];if(ax>=x0&&ax<=x1)va(ay);for(const x of [x0,x1])if(ax<x!==bx<x)va(mix(ay,by,(x-ax)/(bx-ax)))}return [bas,haut]}
 function bandes11(Q,[x0,y0,x1,y1]){
  const A=contour11(Q[0]),B=contour11(Q[1]),g=entre11(A,x0,x0+.004),d=entre11(A,x1-.004,x1),n=clamp(Math.ceil(max(abs(g[1]-d[1]),abs(g[0]-d[0]))/.022),1,7)||1,L=[]
  for(let i=0;i<n;i++){const a=mix(x0,x1,i/n),b=mix(x0,x1,(i+1)/n),p=entre11(A,a,b),q=entre11(B,a,b),bas=max(y0,p[0]-.008,q[0]-.008),haut=min(y1,p[1]+.008,q[1]+.008);if(haut>bas)L.push([a,bas,b,haut])}return L}
 function voiler11([x0,y0,x1,y1]){
  const px=(v,n)=>Math.round((v+1)/2*n),W=innerWidth,H=innerHeight,X=[x0-8/W,...[...new Set([x0,x1,...jours11.flatMap(b=>[b[0],b[2]])].filter(x=>x>=x0&&x<=x1))].sort((a,b)=>a-b),x1+8/W],noir=(a,b,c,d)=>{const u=px(a,W),v=px(b,H),w=px(c,W)-u,h=px(d,H)-v;if(w>0&&h>0){R.setScissor(u,v,w+1,h+1);R.clear(true,false,false)}}
  R.setScissorTest(true);R.setClearColor(nuit,1);for(let i=1;i<X.length;i++){const a=X[i-1],b=X[i],m=(a+b)/2;let y=y0-.01;for(const q of jours11.filter(q=>q[0]<m&&q[2]>m).sort((p,q)=>p[1]-q[1])){if(q[1]>y)noir(a,y,b,q[1]);y=max(y,q[3])}if(y<y1+.01)noir(a,y,b,y1+.01)}
  R.setClearColor(teinte,voile11)
 }
 let voile11=1;const tourne13=()=>typeof tournette13==='object'&&tournette13.la // on aménage : la pièce se voit de tous les côtés
 // Pour chaque mur percé : la place de la ville, le plan du mur, le rectangle utile de l'image, de -1 à 1, et celui de chaque ouverture.
 function viser(r){
  cadres.clear();jours11.length=0;if(r.dehors){cadres.set(r.k,{ou:r.k,S:[-1,-1,1,1],F:[[-1,-1,1,1]]});return true}
  for(const f of ouvertures(r)){
   if(r.murs?.[f.c]&&!r.murs[f.c].visible)continue;const [a,b]=[borne(f.Q[0]),borne(f.Q[1])];if(!a||!b)continue // on ne voit dehors que ce qui passe par l'avant et par l'arrière de la baie
   const q=[max(-1,a[0]-.01,b[0]-.01),max(-1,a[1]-.01,b[1]-.01),min(1,a[2]+.01,b[2]+.01),min(1,a[3]+.01,b[3]+.01)];if(q[2]-q[0]<.034||q[3]-q[1]<.034)continue // une fente de quelques points : rien à y voir
   const cle=f.ou+' '+f.c,o=cadres.get(cle);if(r.bien||r.reserve||tourne13())jours11.push(...bandes11(f.Q,q));if(o){o.F.push(q);o.S=[min(o.S[0],q[0]),min(o.S[1],q[1]),max(o.S[2],q[2]),max(o.S[3],q[3])]}else cadres.set(cle,{ou:f.ou,plan:f.plan,S:[...q],F:[q]})}
  // La pièce ronde d'un bien (batisses.js) : une seule vue pour toutes ses fenêtres, coupée face à l'œil au ras du mur.
  if(r.octo&&cadres.size>1&&D.lieux[r.k]?.vif){const L9=[...cadres.values()],e=camera.matrixWorld.elements,n=V(-e[8],0,-e[10]).normalize(),p=toWorld(r.x,r.z);cadres.clear();cadres.set(r.k,{ou:r.k,plan:new T.Plane(n,-n.x*p.x-n.z*p.z-r.w/2-.1),S:[0,1,2,3].map(i=>(i<2?min:max)(...L9.map(o=>o.S[i]))),F:L9.flatMap(o=>o.F)})}
  return cadres.size>0
 }
 const cachee=(q,ou)=>{const k=ou.split('/')[0];return q==='solplat'?!!D.terrain:q==='macour'?k==='cour':q==='cour-nord'?k==='cour'||k==='armes':q==='cour-ouest'?k!=='armes':q==='cour-toit'?k==='cour'?!roomNow.murs.ouest.visible:k!=='armes':q==='fenetre'?k!=='chambre':q==='tilleul'?k==='chambre':false}
 function choisir(k,F){ // une boîte par carré : visible si l'une des fenêtres le montre
  vue.multiplyMatrices(oeil.projectionMatrix,oeil.matrixWorldInverse).multiply(groupe.matrixWorld);const L9=[];for(const j of D.jumeaux){const non=cachee(j.q,k);j.m.visible=!!j.partout&&!non&&!j.m.userData.rentre;if(!j.partout&&!non&&!j.m.userData.rentre)L9.push(j)}
  for(const [x0,y0,x1,y1] of F){const w=(x1-x0)/2,h=(y1-y0)/2;tampon.set(1/w,0,0,-(x0+x1)/2/w,0,1/h,0,-(y0+y1)/2/h,0,0,1,0,0,0,0,1);plan.setFromProjectionMatrix(proj.multiplyMatrices(tampon,vue));for(const j of L9)if(!j.m.visible&&plan.intersectsBox(j.B))j.m.visible=true}
 }
 // ---- Dessiner ------------------------------------------------------------------------------------------
 // La lumière du dehors : l'heure du jeu, le ciel, l'air. Elle ne dure que le temps du premier dessin.
 // ---- La vie, dehors --------------------------------------------------------------------------------------
 // Cinq mouettes au-dessus des toits, six passants sur la place : ils n'existent que vus d'ici, et ne bougent que lorsqu'on les regarde.
 const rondes=[[0,19,17.2,.13,0],[0,23,13.6,-.11,2.1],[2,27,11.0,.10,4.4],[-12,17,18.6,.14,1.2],[7,20,10.2,-.12,5.2]] // décalage, rayon, hauteur, allure, départ
 const tours9=[[[0,60.6],[4.6,62.4],[6.4,67],[4.6,71.6],[0,73.4],[-4.6,71.6],[-6.4,67],[-4.6,62.4]],[[-16,66.4],[-7.4,64.8],[-2,60.4],[5,59.4],[9.4,62.2],[8,68],[12,71],[4,74.4],[-6,71.4]],[[12.6,67],[7.2,64.4],[1,60],[-6,60],[-8.4,66],[-3,73.8],[6.8,73]],[[-13,68.4],[-6.8,70.2],[-4.4,73],[3.4,73.4],[7.4,70],[7.2,63],[-1,59.6],[-7.2,63.6]],[[3.8,60],[8.4,60.8],[9.6,67.6],[7,74.8],[8.6,66]],[[-9,62],[-6.6,68],[-5,72.6],[1,73],[7.8,71],[7.2,63.8],[0,58.6]]]
 const allees=[];let nuee=null
 function* vivants(){
  if(typeof flight==='object'&&flight.loin&&typeof serie9==='function'){nuee=serie9(0,rondes.length,flight.loin.material);nuee.matrixAutoUpdate=false;nuee.count=rondes.length;ajouter(nuee,'oiseaux',new T.Box3(),{partout:true})}
  yield;const pris=(x,z)=>pres(x,z).some(s=>s.r!==undefined?hypot(x-s.x,z-s.z)<s.r+.3:abs(x-s.x)<s.w+.3&&abs(z-s.z)<s.d+.3)
  for(let i=0;i<tours9.length;i++){
   // Un tour qui buterait sur un étal ou un banc n'est pas emprunté.
   const P=tours9[i],L9=P.map((p,k)=>{const q=P[(k+1)%P.length];return hypot(q[0]-p[0],q[1]-p[1])});let libre=true;for(let k=0;k<P.length&&libre;k++)for(let u=0;u<1;u+=.4/L9[k])if(pris(mix(P[k][0],P[(k+1)%P.length][0],u),mix(P[k][1],P[(k+1)%P.length][1],u))){libre=false;break}yield
   if(!libre)continue;const M=new Mason();voisins9.passant(M,i);const m=new T.Mesh(M.geometry(),stoneWork);m.matrixAutoUpdate=false;ajouter(m,'passants',new T.Box3(),{mobile:true});allees.push({m,P,L:L9,long:L9.reduce((a,b)=>a+b,0),pas:.62+.09*(i*7%5),dep:i*7.3,h:0,B:D.jumeaux.at(-1).B,tard:i>1});yield}
 }
 const pose9=new T.Object3D(),nuitees=q=>q.tard&&soleil9().n>.6 // la nuit tombée, la place se vide
 function vivre(){
  if(nuee){const g=nuee.geometry.attributes,q=D.lieux.tourelle,vue9=groupe.worldToLocal(coin.copy(camera.position)).clone();rondes.forEach(([o,r,y,w,d],i)=>{const h=d+t*w,s=w>0?1:-1,plane=ease(clamp((sin(t*.42+i*1.9)+.55)/.5)),f=.42*(1-.94*plane);pose9.position.set(q.x+o+r*sin(h),y+1.1*sin(t*.23+i*2),q.z-o*.6+1.15*r*cos(h));pose9.rotation.set(.02,atan2(-s*cos(h),s*1.15*sin(h)),s*(.16+2.2/r),'YXZ');pose9.scale.setScalar(1.15*clamp((pose9.position.distanceTo(vue9)-4)/2));pose9.updateMatrix();nuee.setMatrixAt(i,pose9.matrix);g.vol.setXYZW(i,(t*9.6+i*1.7)%tau,f,0,.07+.13*plane);g.port.setXYZW(i,-s*.14,.10,0,.12);g.pas9.setXYZW(i,-1.5,-1.5,0,0)});nuee.instanceMatrix.needsUpdate=true;for(const k of ['vol','port','pas9'])g[k].needsUpdate=true}
  for(const q of allees){
   let s=((t+q.dep*9)*q.pas)%q.long,k=0;while(s>q.L[k]){s-=q.L[k];k=(k+1)%q.P.length}const a=q.P[k],b=q.P[(k+1)%q.P.length],c=q.P[(k+2)%q.P.length],u=s/q.L[k],x=mix(a[0],b[0],u),z=mix(a[1],b[1],u),v=(p,o)=>atan2(-(o[0]-p[0]),-(o[1]-p[1])),h=v(a,b)+angleDiff(v(b,c),v(a,b))*ease(clamp((u*q.L[k]-(q.L[k]-.7))/.7))*.5,p=t*q.pas*8.2+q.dep
   pose9.position.set(x,.035*abs(sin(p)),z);pose9.rotation.set(0,h,.035*sin(p),'YXZ');pose9.scale.setScalar(1);pose9.updateMatrix();q.m.matrix.copy(pose9.matrix);q.m.matrixWorldNeedsUpdate=true;q.B.min.set(x-.5,0,z-.5);q.B.max.set(x+.5,1.7,z+.5);q.m.userData.rentre=nuitees(q)}
 }
 const garde={},nuit=new T.Color(0x120c14),teinte=new T.Color();let double=false
 function plein(oui){
  if(oui){const {k,n}=soleil9();Object.assign(garde,{d:lens.dusk,n:lens.night,g:lens.gold,i:lens.indoor,D:airs.uDusk.value,N:airs.uNight.value,G:airs.uGlow.value,s:shine.value,near:world.fog.near,far:world.fog.far,b:backdrop.visible});lens.dusk=k;lens.night=n;lens.gold=0;lens.indoor=0;daylight();airs.uDusk.value=k;airs.uNight.value=n;airs.uGlow.value=clamp(k*1.5-.62)*.8+n*.3;world.fog.near=52;world.fog.far=330;soir9()
   backdrop.visible=true;backdrop.position.set(0,0,0);for(const g of backdrop.children)g.visible=g===vista||g===skyDome;vista.position.set(a.x,0,a.z);skyDome.position.set(a.x,0,a.z)}
  else{Object.assign(lens,{dusk:garde.d,night:garde.n,gold:garde.g,indoor:garde.i});daylight();airs.uDusk.value=garde.D;airs.uNight.value=garde.N;airs.uGlow.value=garde.G;shine.value=garde.s;world.fog.near=garde.near;world.fog.far=garde.far;backdrop.visible=garde.b}
 }
 const coupe=new T.Plane(),suivre=plan=>{oeil.fov=camera.fov;oeil.aspect=camera.aspect;oeil.zoom=camera.zoom;oeil.view=camera.view; // la feuille ouverte décale l'image (frameSheet) : le dehors se décale avec elle, sans quoi l'herbe et la ville glissaient sous la cour
  oeil.matrix.copy(camera.matrixWorld);oeil.matrixWorld.copy(camera.matrixWorld);oeil.matrixWorldInverse.copy(camera.matrixWorldInverse);oeil.updateProjectionMatrix();if(!plan)return
  // Le plan de coupe proche se couche sur le mur : ce qui se tient entre l'œil et la fenêtre n'est jamais dessiné.
  coupe.copy(plan).applyMatrix4(oeil.matrixWorldInverse);const e=oeil.projectionMatrix.elements,{x,y,z}=coupe.normal,w=coupe.constant,X=(Math.sign(x)+e[8])/e[0],Y=(Math.sign(y)+e[9])/e[5],W=(1+e[10])/e[14],k=2/(x*X+y*Y-z+w*W);e[2]=x*k;e[6]=y*k;e[10]=z*k+1;e[14]=w*k;oeil.projectionMatrixInverse.copy(oeil.projectionMatrix).invert()}
 D.peser=()=>{const r=roomNow;if(!D.pret||!r||!D.lieux[r.k]||!viser(r))return [0,0];vivre();let n=0,f=0;for(const {ou,plan,F} of cadres.values()){suivre(plan);D.placer(r,ou);choisir(ou,F);for(const {m} of D.jumeaux)if(m.visible){n++;f+=poids(m.geometry)*(m.isInstancedMesh?m.count:1)}}return [n,Math.round(f)]} // ce que le dehors coûte d'ici, sans rien dessiner : appels, facettes
 // Pour les outils sans écran : les rectangles où paraît le dehors, puis ce que l'un d'eux montre.
 D.croquer=()=>{const r=roomNow;return viser(r)?[...cadres].map(([k,{F}])=>[k,F]):[]};D.montrer=cle=>{const {ou,plan,F}=cadres.get(cle);D.placer(roomNow,ou);vivre();suivre(plan);choisir(ou,F);return plan?coupe.normal.toArray().concat(coupe.constant):null}
 function dessiner(){
  const r=roomNow;D.vu=null;const vif=r&&D.lieux[r.k]?.vif;if(!D.on||!D.debut&&!vif||!r||!roam.active||!D.lieux[r.k])return // vif : la ville même, sans copie (batisses.js)
  camera.updateMatrixWorld();if(!viser(r))return
  D.vu=[...cadres.keys()];if(!vif)vivre();if(r.pelouse)r.pelouse.visible=!D.terrain // le vrai gazon est dehors
  for(const p of fighters)p.accents?.lamp?.layers.enable(L)
  // Le noir de la pièce d'abord, puis le dehors dans son rectangle, puis la profondeur remise à neuf : la pièce se dessinera par-dessus.
  const W=innerWidth,H=innerHeight,auto=R.autoClear,ombres=R.shadowMap.autoUpdate,fond=world.background,voile=R.getClearAlpha();R.getClearColor(teinte)
  R.setScissorTest(false);R.setClearColor(nuit,1);R.clear(true,true,true);R.setClearColor(teinte,voile);world.background=null;R.autoClear=false;R.shadowMap.autoUpdate=false;groupe.visible=true;plein(true)
  let n=0,f=0;try{for(const {ou,plan,S,F} of cadres.values()){
   if(!r.dehors){R.setScissor(Math.floor((S[0]+1)/2*W),Math.floor((S[1]+1)/2*H),Math.ceil((S[2]-S[0])/2*W)+1,Math.ceil((S[3]-S[1])/2*H)+1);R.setScissorTest(true);if(n){R.setClearColor(nuit,1);R.clear(true,true,false);R.setClearColor(teinte,voile)}}
   suivre(plan);const q=D.placer(r,ou);if(vif)D.vif(q,F,oeil,groupe,()=>R.render(world,oeil));else{airs.uHausse.value=q.h;choisir(ou,F);R.render(world,oeil);if(tourne13())tournette13.toits(oeil,D.jumeaux)}n+=R.info.render.calls;f+=R.info.render.triangles;if((r.bien||r.reserve||tourne13())&&!r.dehors){voile11=voile;voiler11(S)}}}
  finally{D.dessins=[n,f];airs.uHausse.value=0;R.setScissorTest(false);R.setScissor(0,0,W,H);groupe.visible=false;plein(false);R.shadowMap.autoUpdate=ombres}
  R.clearDepth();Object.assign(garde,{fond,auto,loin:camera.far,ciel:backdrop.visible});if(r.dehors)backdrop.visible=false;camera.far=70;camera.updateProjectionMatrix();double=true
 }
 listeners.push(name=>{if(name==='view')dessiner()})
 const fin=world.onAfterRender;world.onAfterRender=(...o)=>{fin(...o);if(!double||o[2]!==camera)return;double=false;world.background=garde.fond;R.autoClear=garde.auto;backdrop.visible=garde.ciel;camera.far=garde.loin;camera.updateProjectionMatrix()}
}
//@@ bordures.js
'use strict'
// La cour, là où les dalles rencontrent l'herbe. Plus de trait net : une bordure de pierres posées une à une, des galets qui se perdent dans la terre puis dans le gazon (paves.js),
// des touffes entre les pierres, deux haies basses de buis le long du chemin de la grange, et des pas japonais jusqu'au portillon.
const pas12=[[-6.3,-3.9,-2.7,1.2],[-2.7,-2.4,2.5,-.8],[.3,-.8,2.1,5.3]] // les dalles de la cour : x0, z0, x1, z1 (annexes.js)
// Leur contour, hors du mur de la maison et de la porte de la grange : de, à, et de quel côté est l'herbe.
const contour12=[[-6.25,-3.9,-2.7,-3.9,0,-1],[-2.7,-3.9,-2.7,-2.4,1,0],[-2.7,-2.4,2.5,-2.4,0,-1],[2.5,-2.4,2.5,-.8,1,0],[2.5,-.8,2.1,-.8,0,1],[2.1,-.8,2.1,5.05,1,0],[.3,5.05,.3,-.8,-1,0],[.3,-.8,-2.7,-.8,0,1],[-2.7,-.8,-2.7,1.2,1,0],[-2.7,1.2,-6.25,1.2,0,1]]
const japonais12=[[2.86,-2.62,.27,.3],[3.22,-3.12,.25,1.4],[3.52,-3.62,.28,2.2],[3.92,-4.06,.25,.8],[4.18,-4.56,.29,3.0]]
// Les haies : x et z du milieu, puis la longueur.
const haies12=[[-.06,1.15,1.70],[-.06,3.55,1.90],[2.46,.55,1.50],[2.46,3.35,2.10]]
const loin12=(X,Z)=>min(...pas12.map(([a,e,b,f])=>hypot(max(a-X,0,X-b),max(e-Z,0,Z-f))),...japonais12.map(([x,z,r])=>max(0,hypot(X-x,Z-z)-r*.8)+.06)) // à combien des dalles
function bordurer12(r){
 const M=new Mason(),al=dice(1207),tons=[0xcdb594,0xb9a386,0xd9c3a2,0xa99a80,0xc4b294],touffe=(x,z,R9,o={})=>futaie.touffe(M,x,.05,z,R9,{graine:floor(abs(x*53+z*31)*3)+5,n:6,nf:0,c:0x6f9f45,...o})
 M.at(r.x,0,r.z,0,()=>{
  for(const [x0,z0,x1,z1,nx,nz] of contour12){const L=hypot(x1-x0,z1-z0),ux=(x1-x0)/L,uz=(z1-z0)/L;let s=.02;while(s<L-.08){const l=min(L-s,al(.20,.38)),w=al(.115,.150),h=al(.050,.085),m=s+l/2,x=x0+ux*m+nx*w*.42,z=z0+uz*m+nz*w*.42;s+=l+.012
    if(al()<.09){touffe(x,z,.13,{fleurs:al()<.5?[0xffffff]:null,nf:4});continue}
    M.box(x,h/2-.02,z,l,h+.04,w,tons[floor(al(5))],10,{ry:-atan2(uz,ux)+al(-.05,.05),rx:al(-.05,.05),rz:al(-.03,.03),skip:'u',fade:.55,soft:.30})
    if(al()<.42){const d=al(.11,.24);touffe(x+nx*d+ux*al(-.1,.1),z+nz*d+uz*al(-.1,.1),al(.07,.125),al()<.30?{fleurs:[[0xffffff],[0xf6c244],[0xf59ab8]][floor(al(3))],nf:4,n:5}:{n:5})}
    if(al()<.30){const d=al(.14,.42);M.ball(x+nx*d,.008,z+nz*d,al(.03,.055),.020,al(.025,.045),tons[floor(al(5))],17,6)}}} // un caillou qui a roulé
  // Les pas japonais : cinq pierres plates, l'herbe tout contre.
  for(const [x,z,R9,a] of japonais12){const n=9,P=Array.from({length:n},(_,i)=>{const h=a+i*tau/n,q=R9*(1+.13*sin(i*2.7+a*3)+.07*cos(i*4.1));return [x+sin(h)*q*1.12,z+cos(h)*q*.92]});M.color(tons[floor(a*3)%5]);const c=M.vert(x,.034,z,0,1,0,x,z,10,0,0,1.04);for(let i=0;i<=n;i++){const [X,Z]=P[i%n];M.vert(X,.028,Z,(X-x)*.5,1,(Z-z)*.5,X,Z,10)}for(let i=0;i<=n;i++){const [X,Z]=P[i%n];M.vert(x+(X-x)*1.07,-.01,z+(Z-z)*1.07,X-x,.2,Z-z,X,Z,10,0,0,.6)}for(let i=0;i<n;i++){M.tri(c,c+1+i,c+2+i);const u=c+1+i,v=u+n+1;M.tri(u,v,u+1);M.tri(u+1,v,v+1)}for(let i=0;i<4;i++){const h=a*2+i*1.7;touffe(x+sin(h)*R9*1.16,z+cos(h)*R9*1.0,.075,{n:5})}}
  // Les haies de buis, taillées à hauteur de genou, une boule à chaque bout.
  for(const [x,z,L] of haies12){const n=Math.round(L/.19);for(let i=0;i<n;i++){const Z=z-L/2+.10+(L-.20)*i/(n-1);for(const [y,q] of [[.12,.150],[.25,.135]])futaie.touffe(M,x+.012*sin(i*3+y*20),y,Z,q,{graine:400+i*2+(y>.2),n:6,nf:0,plat:.86,c:y>.2?(i%2?0x5d8f3a:0x6a9c42):0x456f2e,sway:.003})}for(const s of [-1,1])for(let i=0;i<5;i++){const h=i*tau/5;futaie.touffe(M,x+.07*sin(h),.30+.06*(i%2),z+s*(L/2)+.07*cos(h),.145,{graine:460+i,n:7,nf:0,c:i%2?0x5d8f3a:0x6fa548,sway:.003})}}
 });M.build(town)
 for(const [x,z,L] of haies12)wall(r.x+x,r.z+z,.26,L+.14,false)}
{const avant=cour.garnir;cour.garnir=function(r){avant.call(this,r);bordurer12(r)}
 cour.fixes.push(...haies12.map(([x,z,L])=>[x,z,.40,L+.30]))
 // Une seule fois par partie : un meuble de jardin posé sur une haie glisse à côté.
 const entre=cour.enter;cour.enter=r=>{deloger11(r);entre(r)}}
// Le sol lui-même, dans les matières de la ville : galets contre la bordure, puis la terre et l'herbe qui les couvrent peu à peu. Trois nappes sur le gazon, une par rectangle.
{const avant=voisins9.terrain;voisins9.terrain=function*(N,C){
  yield* avant.call(this,N,C);if(!etages.ouvert.includes('cour'))return
  const {galet,herbe}=soil,c=cos(C.cap),s=sin(C.cap),ici=(X,Z)=>[C.x+c*X+s*Z,C.z-s*X+c*Z],m=.72,bruit=(X,Z)=>.5+.27*sin(X*4.1+Z*1.7)*cos(Z*3.3-X*1.9)+.23*sin(X*9.7-Z*7.3),part=(X,Z)=>{const d=loin12(X,Z);return clamp(ease((d-.05)/.60)*1.10-.34*(1-ease(d/.7))*(bruit(X,Z)-.35)+(d>.62?1:0))}
  for(const [i,[x0,z0,x1,z1]] of [...pas12,[2.5,-4.95,4.6,-2.4]].entries()){const a=max(-6.3,x0-(i>2?0:m)),b=min(6.3,x1+(i>2?0:m)),e=max(-5.3,z0-(i>2?0:m)),f=min(5.3,z1+(i>2?0:m)),nu=Math.round((b-a)/.17),nv=Math.round((f-e)/.17),i0=N.I.length,n0=N.n,q=soilSize[galet]
   for(let j=0;j<=nv;j++)for(let k=0;k<=nu;k++){const X=mix(a,b,k/nu),Z=mix(e,f,j/nv),[x,z]=ici(X,Z),v=part(X,Z),g=ease(v);N.vert(x,.022,z,X/q,Z/q,new T.Color(mix(1.06,1.92*(.95+.07*sin(X*.9+Z*.5)*cos(Z*.7-X*.3)),g),mix(1.0,2.04*(.95+.07*sin(X*.9+Z*.5)*cos(Z*.7-X*.3)),g),mix(.90,1.62*(.95+.07*sin(X*.9+Z*.5)*cos(Z*.7-X*.3)),g)),galet,herbe,v,-.4,.55*(1-ease(loin12(X,Z)/.5)))}
   for(let j=0;j<nv;j++)for(let k=0;k<nu;k++){const o=n0+j*(nu+1)+k,p=o+nu+1;N.face(o,p,o+1);N.face(o+1,p,p+1)}N.lot(i0,{rang:2.2+i*.1,bord:()=>-1,a:galet,b:herbe,Y:()=>.022,contour:[[ici(a,e),ici(b,e),ici(b,f),ici(a,f)]]});yield}}}
//@@ tetes.js
'use strict'
// Les têtes. Crâne, joues, mâchoire, menton, arcades et nez se fondent les uns dans les autres comme de la cire, et une seule peau est moulée
// dessus : on règle des nombres, la forme suit, sans couture. Repère local de craneDe : x vers sa droite, y monte depuis le centre, face à -z.
// Ce fichier ne donne que des formes. Les teintes et les marques sont dans teint.js, les choix et la page du miroir dans visage.js et miroir.js.
const tetes=(()=>{
 const {exp,asin,acos,round,floor}=Math,lisse=(a,b,x)=>ease((x-a)/(b-a)),bosse=(x,l)=>exp(-(x*x)/(l*l))
 // ---- La cire : unions et creux fondus, œufs et boudins --------------------------------------------
 const lie=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return min(a,b)-h*h*k*.25},creuse=(a,b,k)=>{const h=max(k-abs(a+b),0)/k;return max(a,-b)+h*h*k*.25}
 const oeuf=(x,y,z,a,b,c)=>{const X=x/a,Y=y/b,Z=z/c,k=sqrt(X*X+Y*Y+Z*Z);if(k<1e-6)return -min(a,b,c);return k*(k-1)/sqrt(X*X/(a*a)+Y*Y/(b*b)+Z*Z/(c*c))}
 const boudin=(x,y,z,ax,ay,az,bx,by,bz,ra,rb)=>{const X=x-ax,Y=y-ay,Z=z-az,U=bx-ax,V=by-ay,W=bz-az,h=clamp((X*U+Y*V+Z*W)/(U*U+V*V+W*W)),p=X-U*h,q=Y-V*h,r=Z-W*h;return sqrt(p*p+q*q+r*r)-(ra+(rb-ra)*h)}
 // ---- Les choix -----------------------------------------------------------------------------------
 // Une tête : crâne [rx,ry,rz,Y,z], face [rx,ry,rz,Y,z], joue [x,Y,z,r], menton [rx,ry,rz,Y,z], angle de la mâchoire [x,Y,z,r], pommette, arcade, tempe.
 const formes={
  ronde:{nom:'Ronde',crane:[.266,.248,.252,.04,.012],face:[.232,.194,.2,-.062,-.034],joue:[.124,-.1,-.134,.101],menton:[.054,.036,.046,-.216,-.142],angle:[.132,-.118,-.02,.077],pommette:.12,arcade:.12,tempe:.1},
  ovale:{nom:'Ovale',crane:[.256,.256,.25,.046,.012],face:[.214,.2,.198,-.064,-.036],joue:[.106,-.098,-.138,.092],menton:[.05,.04,.048,-.216,-.146],angle:[.114,-.122,-.02,.071],pommette:.3,arcade:.16,tempe:.22},
  carree:{nom:'Carrée',crane:[.258,.242,.248,.038,.014],face:[.224,.196,.198,-.066,-.03],joue:[.112,-.1,-.134,.092],menton:[.08,.042,.05,-.21,-.15],angle:[.164,-.146,-.03,.071],pommette:.25,arcade:.4,tempe:.25},
  coeur:{nom:'En cœur',crane:[.27,.25,.252,.05,.01],face:[.21,.196,.196,-.056,-.036],joue:[.116,-.088,-.14,.094],menton:[.038,.04,.042,-.216,-.15],angle:[.096,-.11,-.02,.066],pommette:.4,arcade:.12,tempe:.2},
  poire:{nom:'Bien en chair',crane:[.252,.244,.248,.05,.014],face:[.246,.196,.206,-.08,-.03],joue:[.136,-.118,-.13,.114],menton:[.076,.04,.052,-.208,-.146],angle:[.16,-.144,-.03,.087],pommette:.0,arcade:.14,tempe:.08},
  longue:{nom:'Longue',crane:[.242,.262,.244,.06,.014],face:[.2,.206,.194,-.06,-.036],joue:[.098,-.094,-.14,.084],menton:[.054,.046,.048,-.218,-.148],angle:[.116,-.132,-.02,.067],pommette:.35,arcade:.26,tempe:.32},
  anguleuse:{nom:'Anguleuse',crane:[.256,.246,.25,.042,.014],face:[.21,.196,.194,-.064,-.034],joue:[.104,-.08,-.146,.077],menton:[.052,.042,.05,-.214,-.158],angle:[.148,-.134,-.03,.06],pommette:.8,arcade:.45,tempe:.5},
  large:{nom:'Trapue',crane:[.276,.236,.254,.028,.012],face:[.252,.182,.204,-.062,-.032],joue:[.136,-.092,-.134,.099],menton:[.09,.044,.056,-.21,-.164],angle:[.176,-.13,-.03,.077],pommette:.2,arcade:.36,tempe:.12}}
 // Un nez : racine [Y,z], pointe [Y,z], rayons racine et pointe, ailes [écart,rayon,Y,z], bosse de l'arête, de : écart de travers.
 const nez={
  bouton:{nom:'Bouton',r:[-.012,-.236],p:[-.052,-.272],a:.013,b:.0295,ailes:[.019,.0135,-.06,-.26],bosse:0},
  petit:{nom:'Petit',r:[.0,-.236],p:[-.05,-.268],a:.013,b:.023,ailes:[.018,.013,-.057,-.258],bosse:0},
  droit:{nom:'Droit',r:[.046,-.24],p:[-.054,-.284],a:.017,b:.023,ailes:[.024,.0165,-.062,-.262],bosse:.1},
  retrousse:{nom:'Retroussé',r:[.03,-.234],p:[-.04,-.286],a:.014,b:.0225,ailes:[.023,.016,-.054,-.262],bosse:-.5},
  aquilin:{nom:'Aquilin',r:[.05,-.244],p:[-.068,-.286],a:.017,b:.02,ailes:[.023,.0165,-.066,-.264],bosse:1.1},
  epate:{nom:'Épaté',r:[.02,-.236],p:[-.052,-.27],a:.022,b:.03,ailes:[.038,.0225,-.06,-.254],bosse:0},
  pointu:{nom:'Pointu',r:[.036,-.238],p:[-.052,-.314],a:.014,b:.0135,ailes:[.021,.015,-.06,-.264],bosse:.1},
  patate:{nom:'Patate',r:[.006,-.236],p:[-.056,-.282],a:.024,b:.044,ailes:[.034,.024,-.066,-.262],bosse:0},
  casse:{nom:'Cassé',r:[.046,-.242],p:[-.056,-.28],a:.019,b:.0245,ailes:[.028,.0175,-.063,-.26],bosse:.7,de:.017},
  long:{nom:'Long',r:[.05,-.242],p:[-.082,-.296],a:.016,b:.0235,ailes:[.023,.017,-.084,-.268],bosse:.3}}
 const oreilles={
  rondes:{nom:'Rondes',h:1,l:1,dec:.62,p:0},petites:{nom:'Petites',h:.78,l:.8,dec:.5,p:0},decollees:{nom:'Décollées',h:1.1,l:1.1,dec:1.02,p:0},
  pointues:{nom:'Pointues',h:1.05,l:1,dec:.62,p:.55},elfiques:{nom:'Elfiques',h:1.12,l:1.06,dec:.78,p:1.6},chou:{nom:'De lutteur',h:.96,l:.96,dec:.6,p:0,chou:1},entaille:{nom:'Entaillées',h:1.02,l:1,dec:.66,p:0,entaille:1}}
 // Un œil : demi-largeur w, hauteur au-dessus et au-dessous h b, bascule t (coin du dehors plus haut), sommet du haut et du bas ph pb (-1 dedans, 1 dehors),
 // coins c (.5 rond, 1 pointu), k aplati, pli de la paupière, iris, tombe : paupière qui descend au repos.
 const yeux={
  ronds:{nom:'Ronds',w:.053,h:.06,b:.053,t:0,ph:-.05,pb:0,c:.52,k:2.1,pli:.6,iris:.041},
  amande:{nom:'En amande',w:.056,h:.05,b:.041,t:.16,ph:-.12,pb:.12,c:.82,k:1.9,pli:.8,iris:.034},
  grands:{nom:'Grands',w:.056,h:.063,b:.056,t:.02,ph:-.05,pb:.02,c:.5,k:2.2,pli:.5,iris:.043},
  tombants:{nom:'Tombants',w:.054,h:.048,b:.044,t:-.24,ph:-.28,pb:.2,c:.62,k:2,pli:.8,iris:.035},
  brides:{nom:'Bridés',w:.058,h:.036,b:.026,t:.2,ph:.1,pb:0,c:.72,k:2.3,pli:0,iris:.032},
  plisses:{nom:'Plissés',w:.054,h:.026,b:.016,t:.05,ph:0,pb:0,c:.66,k:2.4,pli:.5,iris:.031,bas:.8},
  fatigues:{nom:'Fatigués',w:.052,h:.044,b:.046,t:-.08,ph:0,pb:.1,c:.56,k:2.3,pli:1,iris:.034,tombe:.24,cerne:1},
  farouches:{nom:'Farouches',w:.056,h:.047,b:.041,t:.24,ph:.24,pb:-.1,c:.74,k:1.8,pli:.9,iris:.031,colere:.55},
  malicieux:{nom:'Malicieux',w:.056,h:.04,b:.028,t:.12,ph:-.1,pb:-.05,c:.7,k:2,pli:.7,iris:.034,bas:.4},
  endormis:{nom:'Endormis',w:.054,h:.05,b:.046,t:-.04,ph:.05,pb:0,c:.54,k:2.3,pli:.9,iris:.036,tombe:.42},
  percants:{nom:'Perçants',w:.052,h:.045,b:.04,t:.1,ph:-.15,pb:.1,c:.8,k:1.8,pli:.8,iris:.029},
  ecarquilles:{nom:'Écarquillés',w:.055,h:.062,b:.057,t:0,ph:0,pb:0,c:.5,k:2.1,pli:.4,iris:.029},
  doux:{nom:'Doux',w:.054,h:.056,b:.044,t:-.06,ph:-.18,pb:.16,c:.6,k:2,pli:.7,iris:.04},
  petits:{nom:'Petits',w:.036,h:.036,b:.033,t:0,ph:0,pb:0,c:.54,k:2.1,pli:.6,iris:.027},
  felins:{nom:'Félins',w:.057,h:.049,b:.039,t:.32,ph:.18,pb:-.16,c:.86,k:1.7,pli:.7,iris:.037}}
 // Une forme d'œil, réglée : taille, bascule.
 const oeilDe=v=>{const o=yeux[v.oeil]||yeux.ronds,G=1.15,q=x=>Number.isFinite(x)?clamp(x,-1,1):0,T=1+.2*q(v.oeilT);return {...o,w:o.w*(1+.13*q(v.oeilT))*G,h:o.h*T*G,b:o.b*T*G,t:o.t+.22*q(v.oeilR),iris:o.iris*(1+.12*q(v.oeilT))*G}} // G : de grands yeux pour tous, les fins restent plus fins que les autres
 // ---- Le gabarit : tous les nombres d'une tête, choix et glissières mêlés ----------------------------
 // v : tete, nez, nezT, joues, menton, machoire, oreilles… Tout est facultatif ; plaie : bosses et enflures (voir plaies.js).
 const curseur=(v,d=0)=>Number.isFinite(v)?clamp(v,-1,1):d
 function gabarit(v={},plaie=null){
  const F=formes[v.tete]||formes.ronde,N=nez[v.nez]||nez.bouton,j=curseur(v.joues),m=curseur(v.menton),q=curseur(v.machoire),T=1+.3*curseur(v.nezT),g={F,N,O:oreilles[v.oreilles]||oreilles.rondes}
  g.crane=F.crane;g.face=[F.face[0]+.008*j+.008*q,F.face[1]+.006*m,F.face[2],F.face[3],F.face[4]]
  g.joue=[F.joue[0]+.01*j,F.joue[1]-.006*max(0,j),F.joue[2],F.joue[3]+.017*j];g.menton=[F.menton[0]*(1+.22*q),F.menton[1]*(1+.12*m),F.menton[2]*(1+.1*m),F.menton[3]-.01*m,F.menton[4]-.014*m];g.angle=[F.angle[0]+.02*q,F.angle[1]-.006*q,F.angle[2],F.angle[3]+.01*q]
  g.pommette=clamp(F.pommette-.35*j);g.arcade=F.arcade;g.tempe=F.tempe
  const zr=N.r[1],zp=zr+(N.p[1]-zr)*T;g.nr=[N.r[0],zr,N.a*(.6+.4*T)];g.np=[N.p[0]*(.72+.28*T),zp,N.b*T];g.na=[N.ailes[0]*(.4+.6*T),N.ailes[1]*T,N.ailes[2]*(.72+.28*T),zr+(N.ailes[3]-zr)*T];g.nb=N.bosse*T;g.nd=(N.de||0)+(plaie?.nez||0);g.n9=plaie?.enfleNez||0
  g.oeil=[.104+.012*curseur(v.oeilX),-.013+.016*curseur(v.oeilY)];g.o=oeilDe(v)
  // De très grands yeux ou un gros nez : les yeux s'écartent un peu, pour que la paupière ne grimpe pas sur la narine.
  g.oeil[0]+=clamp(.9*g.o.w+.6*max(g.np[2],g.na[0]+g.na[1])+.028+.003*curseur(v.oeilX)-g.oeil[0],0,clamp(.1155-g.oeil[0],0,.0095));g.zo=oeuf0(g);g.bosses=plaie?.bosses||null;g.T=T
  g.cle=[v.tete,v.nez,v.oreilles,j,m,q,T,g.oeil[0],g.oeil[1],v.oeil,v.oeilT,v.oeilR,v.boucles,v.bandeau].join()+(plaie?.cle||'');return g
 }
 // ---- Le champ : à quelle distance est la peau --------------------------------------------------------
 const O=[0,-.02,.01] // tous les rayons partent de là : la tête entière se voit de ce point, dessous du nez compris
 function champ(g){
  const [cx,cy,cz,cY,cZ]=g.crane,[fx,fy,fz,fY,fZ]=g.face,[jx,jY,jZ,jr]=g.joue,[mx,my,mz,mY,mZ]=g.menton,[ax,aY,aZ,ar]=g.angle,P=g.pommette,A=g.arcade,Te=g.tempe,[rY,rZ,ra]=g.nr,[pY,pZ,pb]=g.np,[lx,lr,lY,lZ]=g.na,nb=g.nb,nd=g.nd,n9=g.n9,[ox,oY]=g.oeil,{w:ow,h:oh,b:ob,t:ot}=g.o,zo=g.zo,B=g.bosses
  const zm=(rZ+pZ)/2-.004-.013*max(0,nb)+.012*max(0,-nb),ym=mix(rY,pY,.42)
  // Chaque morceau ne se fond qu'à courte distance : on ne le calcule que là où il compte (marge : son fondu et l'épaisseur de l'ombre lue au-dessus de la peau).
  const jy=jr*.9+.16,ay=ar*.95+.165,mh=mY+my+.14,nh=rY+ra+.115,nb0=min(pY-pb,lY-lr)-.115
  return (x,y,z)=>{
   const X=sqrt(x*x+3e-4);let d=lie(oeuf(x,y-cY,z-cZ,cx,cy,cz),oeuf(x,y-fY,z-fZ,fx,fy,fz),.1) // X : l'écart adouci, pas de pli au milieu du front
   if(y<jY+jy)d=lie(d,oeuf(X-jx,y-jY,z-jZ,jr,jr*.9,jr*.98),.075);if(y<aY+ay)d=lie(d,oeuf(X-ax,y-aY,z-aZ,ar,ar*.95,ar*1.25),.08);if(y<mh)d=lie(d,oeuf(x,y-mY,z-mZ,mx,my,mz),.06)
   if(z<.1){
    if(P>0&&y<.11&&y>-.22)d=lie(d,oeuf(X-.15,y+.052,z+.168,.05,.024,.05)+.012*(1-P),.05)
    if(y>-.09&&y<.28)d=lie(d,oeuf(X-.088,y-.094+.18*max(0,X-.088),z+.188,.085,.034,.05)+.014*(1-A),.06)
    if(z<-.07&&abs(y-oY)<.22)d=creuse(d,oeuf(X-ox,y-oY-.004,z+.3,.08,.07,.062),.06)                          // l'orbite, à peine creusée : les paupières font le relief
    if(z<-.03&&y<.03&&y>-.33){d=lie(d,oeuf(x,y+.146,z+.196,.07,.04,.045),.05)                                 // le museau
     if(X<.12&&z<-.15)d=creuse(d,oeuf(x,y+.098,z+.262,.008,.022,.014),.018)}                                  // la gouttière sous le nez
    if(z<-.12&&X<.19&&y<nh&&y>nb0){const u=x-nd*lisse(.05,-.05,y),U=abs(u)
     let n=lie(boudin(u,y,z,0,rY,rZ,0,ym,zm,ra,ra*.96+.006*max(0,nb)),boudin(u,y,z,0,ym,zm,0,pY,pZ,ra*.96+.006*max(0,nb),pb*.82),.02);n=lie(n,oeuf(u,y-pY,z-pZ,pb,pb*.95,pb)-n9,.022);n=lie(n,oeuf(U-lx,y-lY,z-lZ,lr,lr*.92,lr*1.25)-n9*.6,.02)
     d=lie(d,n,.03)}
    if(Te>0&&X>.1&&y>-.17&&y<.31)d=creuse(d,oeuf(X-.295,y-.07,z+.13,.06,.08,.07)+.02*(1-Te),.06)
   }
   if(z<-.1&&zo&&abs(y-oY)<.16)d=creuse(d,oeuf(X-ox,y-oY-ot*(X-ox)-(oh-ob)*.5-.004,z-zo,ow+.0075,(oh+ob)*.5+.013,.095),.003) // l'ouverture de l'œil : la peau s'arrête sous la paupière
   if(B)for(let i=0;i<B.length;i++){const b=B[i];d=lie(d,oeuf(x-b[0],y-b[1],z-b[2],b[3],b[4],b[5]),b[6])}
   return y>=-.1?d:lie(d,boudin(x,y,z,0,-.16,.03,0,-.29,.022,.106,.086),.055) // le cou s'arrête sous la clavicule : il tourne avec la tête, plus long il ressortait par le dos en pleine course
  }
 }
 // À quelle profondeur est la peau au centre de l'œil, avant de l'ouvrir.
 const oeuf0=g=>{g.zo=0;const f=champ(g),[x,y]=g.oeil;let z=-.38;for(let k=0;k<30&&z<0;k++){const d=f(x,y,z);z+=d;if(d<2e-4)break}return z}
 // ---- La peau : un rayon par point --------------------------------------------------------------------
 // Pas serrés là où se passe le visage, larges derrière. n parts, poids(u) la finesse voulue.
 const serre=(a,b,n,poids)=>{const K=240,S=[0];for(let i=0;i<K;i++)S.push(S[i]+poids(a+(b-a)*(i+.5)/K));const L=[];for(let j=0,i=0;j<=n;j++){const q=S[K]*j/n;while(i<K-1&&S[i+1]<q)i++;L.push(a+(b-a)*(i+(q-S[i])/(S[i+1]-S[i]))/K)}return L}
 const sens=(h,e)=>[cos(e)*sin(h),sin(e),-cos(e)*cos(h)]
 // Du dehors vers le dedans, jusqu'à la peau. d : depuis quelle distance on part.
 const toucher=(f,o,s,d=.44)=>{let q=d;for(let i=0;i<26;i++){const e=f(o[0]+s[0]*q,o[1]+s[1]*q,o[2]+s[2]*q);q-=e;if(abs(e)<2e-4)break}return q}
 const pente=(f,x,y,z,e=.0022)=>{const a=f(x+e,y-e,z-e),b=f(x-e,y-e,z+e),c=f(x-e,y+e,z-e),d=f(x+e,y+e,z+e),nx=a-b-c+d,ny=-a-b+c+d,nz=-a+b-c+d,L=hypot(nx,ny,nz)||1;return [nx/L,ny/L,nz/L]}
 // Un moule : points, normales, chair (genre, creux, rougeur, minceur), couleur propre, facettes.
 class Moule{
  constructor(){this.P=[];this.N=[];this.Q=[];this.K=[];this.I=[]}
  get n(){return this.P.length/3}
  point(p,n,q,k=null){this.P.push(p[0],p[1],p[2]);this.N.push(n[0],n[1],n[2]);this.Q.push(q[0],q[1],q[2],q[3]);k?this.K.push(k[0],k[1],k[2]):this.K.push(1,1,1);return this.n-1}
  tri(a,b,c){this.I.push(a,b,c)}
  // Une trame de (nu+1) points par rang ; sens : de quel côté elle regarde.
  trame(o,nu,nv,sens=1){const w=nu+1;for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=o+j*w+i,b=a+1,c=a+w,d=c+1;if(sens>0)this.I.push(a,b,c,b,d,c);else this.I.push(a,c,b,b,c,d)}}
  // Des normales lues sur la maille, quand la forme n'a pas de formule.
  lisser(o,t0,soude=true){const P=this.P,N=this.N,I=this.I,S=new Map(),cle=i=>soude?round(P[i*3]*4e4)+','+round(P[i*3+1]*4e4)+','+round(P[i*3+2]*4e4):i
   for(let t=t0;t<I.length;t+=3){const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2],n=[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx];for(const i of [I[t],I[t+1],I[t+2]]){const k=cle(i),s=S.get(k);if(s){s[0]+=n[0];s[1]+=n[1];s[2]+=n[2]}else S.set(k,n.slice())}}
   for(let i=o;i<this.n;i++){const s=S.get(cle(i));if(!s)continue;const L=hypot(s[0],s[1],s[2])||1;N[i*3]=s[0]/L;N[i*3+1]=s[1]/L;N[i*3+2]=s[2]/L}}
 }
 // Le tour (0 devant) et la hauteur des points de la trame, de près (fin=1) et de loin.
 const grilles=new Map(),grille=fin=>{if(!grilles.has(fin)){const nu=round(88*fin/2)*2,nv=round(60*fin);grilles.set(fin,{H:serre(-PI,PI,nu,h=>.3+1.25*bosse(h,.62)+2.5*bosse(abs(h)-.09,.065)+.9*bosse(h,.05)+1.1*bosse(abs(h)-.74,.15)),E:serre(-1.44,1.5,nv,e=>.4+1.15*bosse(e+.18,.42)+.9*bosse(e+.2,.11)+.35*bosse(e+.7,.3)+.6*bosse(e-.36,.13)),nu,nv})}return grilles.get(fin)}
 // L'état de la peau en un point [x,y,z,nx,ny,nz]. Creux : la place manque devant elle. Rougeur : le sang affleure. Minceur : elle manque derrière.
 const etat=(g,f,[x,y,z,a,b,c])=>[clamp(.55*f(x+a*.028,y+b*.028,z+c*.028)/.028+.45*f(x+a*.075,y+b*.075,z+c*.075)/.075),rougeur(g,x,y,z),clamp(1.25+f(x-a*.045,y-b*.045,z-c*.045)/.045)]
 // Le tour de l'œil où la paupière rejoint la peau : 1 sur ce tour, moins dedans (même tracé que bordPeau, mines.js).
 const tour=(g,x,y)=>{const o=g.o,u=(abs(x)-g.oeil[0]-.0035)/(o.w+.0225),Y=y-g.oeil[1]-o.t*u*o.w;return hypot(u,Y/(Y>0?o.h+.03:o.b+.026))}
 // Le trou où loge l'œil. Son bord suit celui de l'œil grand ouvert, un peu plus large, bien en deçà du tour : la paupière le recouvre de loin.
 // En un point de la face, trouDe rend [a, Y, w] : l'écart au centre dans le repère de l'œil, tourné vers le dehors, puis 1 sur le bord, moins dedans.
 const re=.092,lacet=.19 // rayon de l'œil, yeux un peu tournés vers le dehors
 const trouDe=(g,x,y)=>{const o=g.o,a=re*sin(asin(clamp((abs(x)-g.oeil[0])/re+sin(lacet),-1,1))-lacet),Y=y-g.oeil[1]-o.t*a;return [a,Y,hypot(a/(o.w+(a>0?.010:.0055)),Y/(Y>0?o.h*1.1+.007:o.b*1.06+.007))]}
 // De combien la peau rentre sous la paupière, du tour de l'œil au bord du trou. Vers la tempe elle est bombée : presque rien. Contre le nez elle est creuse, une
 // facette y passerait devant la paupière : davantage.
 const rentre=(g,x,y)=>{const u=tour(g,x,y);return mix(.0005*lisse(1,.82,u),.0016*lisse(.95,.7,u)+.007*lisse(.93,.77,u),lisse(.3,-.3,(abs(x)-g.oeil[0])/g.o.w))}
 // Rend la main à chaque rang : le moulage peut s'étaler sur plusieurs images.
 function* moulerPeau(M,g,f,f0,fin){
  const {H,E,nu,nv}=grille(fin),o=M.n,l=nu+1,avant=new Float32Array(l).fill(.44),trou=new Float32Array(l*(nv+1)).fill(9),lieu=[] // trou : où tombe chaque point par rapport au bord ; lieu : sa place sur la peau
  for(let j=nv;j>=0;j--){const e=E[j]
   for(let i=0;i<=nu;i++){const s=sens(H[i],e),q=toucher(f,O,s,min(.5,avant[i]+.05));avant[i]=q;let x=O[0]+s[0]*q,y=O[1]+s[1]*q,z=O[2]+s[2]*q,c=[x,y,z],d=0
    // Sous les paupières : la peau garde la teinte qu'elle aurait sans l'ouverture de l'œil. Elle ne plonge que dans le trou ; de là au tour de l'œil, elle
    // reste à sa place, à peine rentrée, et la paupière passe devant.
    if(z<-.1){d=f0(x,y,z);if(d<-.0006){const r=toucher(f0,O,s,min(.5,q+.07));c=[O[0]+s[0]*r,O[1]+s[1]*r,O[2]+s[2]*r]}}
    const n=pente(f0,...c);let p=[x,y,z];if(z<-.1){const j9=(nv-j)*l+i,w=trou[j9]=trouDe(g,c[0],c[1])[2],k=w<1?d>-.004?.0086:0:rentre(g,c[0],c[1]);lieu[j9]=c;p=(w<1?p:c).map((v,a)=>v-n[a]*k)}
    M.point(p,n,[0,...etat(g,f0,[...c,...n])])}
   yield}
  // Le pas de la trame est large : entre un point du dehors et le premier du trou, la peau tombait avant le bord de la paupière, et par ce jour on voyait le
  // blanc de l'œil. Un point du trou qui touche un point du dehors vient donc se poser juste sur le bord ; ceux d'après, à l'aplomb, passent derrière l'œil et font une paroi droite.
  for(const [w,fond] of [[1,0],[.93,.08]]){const L=[];for(let j=1;j<nv;j++)for(let i=1;i<nu;i++){const n=j*l+i;if(trou[n]<1&&[n-1,n+1,n-l,n+l,n-l+1,n+l-1].some(k=>trou[k]>=1))L.push(n)}
   for(const n of L){const [cx,cy,cz]=lieu[n],[A,Y]=trouDe(g,cx,cy),m=w/trou[n],a9=A*m,k=o+n,x=(cx<0?-1:1)*(g.oeil[0]+a9*cos(lacet)+(sqrt(re*re-a9*a9)-re)*sin(lacet)),y=g.oeil[1]+g.o.t*a9+Y*m;let z=cz;trou[n]=1;for(let q=0;q<14;q++){const d=f0(x,y,z);z+=d;if(abs(d)<1e-5)break}
    const a=pente(f0,x,y,z),e=etat(g,f0,[x,y,z,...a]),r=fond?0:rentre(g,x,y);[x,y,fond?g.zo+fond:z].forEach((v,q)=>{M.P[k*3+q]=v-a[q]*r;M.N[k*3+q]=a[q];M.Q[k*4+1+q]=e[q]})}
   yield}
  // Le sommet se ferme sur un point.
  M.trame(o,nu,nv);{const q=toucher(f,O,[0,1,0]),t=M.point([O[0],O[1]+q,O[2]],[0,1,0],[0,1,0,0]);for(let i=0;i<nu;i++)M.tri(t,o+i+1,o+i)}
 }
 // Où le sang affleure : joues, bout du nez, menton, front un peu.
 const rougeur=(g,x,y,z)=>z>.04?0:clamp(bosse(hypot((abs(x)-.142)/1.15,y+.085),.062)*.95+bosse(hypot(x-g.nd*.8,y-g.np[0]-.004),.036)*.8+bosse(hypot(x*.7,y+.235),.045)*.3)
 // La peau vue de face : profondeur et normale au point (x, y), lues dans une carte remplie à la demande. k écarte de la peau.
 function devant(f){
  const X0=-.2375,Y0=-.3,pas=.0125,nx=39,ny=49,T=new Float32Array(nx*ny).fill(9)
  const lire=(i,j)=>{const n=j*nx+i;if(T[n]===9){const x=X0+i*pas,y=Y0+j*pas;let z=-.38;for(let k=0;k<30&&z<0;k++){const d=f(x,y,z);z+=d;if(d<2e-4)break}T[n]=min(z,0)}return T[n]}
  // Entre quatre points de la carte ; ils y sont presque toujours déjà.
  const lu=(i,j,a,b)=>{const n=j*nx+i,p=T[n],q=T[n+1],r=T[n+nx],t=T[n+nx+1];if(p===9||q===9||r===9||t===9)return (lire(i,j)*(1-a)+lire(i+1,j)*a)*(1-b)+(lire(i,j+1)*(1-a)+lire(i+1,j+1)*a)*b;return (p*(1-a)+q*a)*(1-b)+(r*(1-a)+t*a)*b}
  const enU=x=>clamp((x-X0)/pas,0,nx-1.001),enV=y=>clamp((y-Y0)/pas,0,ny-1.001),z=(x,y)=>{const u=enU(x),v=enV(y),i=floor(u),j=floor(v);return lu(i,j,u-i,v-j)}
  const s=(x,y,k=0)=>{const e=.009,q=z(x,y),a=(z(x+e,y)-z(x-e,y))/(2*e),b=(z(x,y+e)-z(x,y-e))/(2*e),L=sqrt(a*a+b*b+1);return [x+a/L*k,y+b/L*k,q-k/L,a/L,b/L,-1/L]};s.z=z
  // Le même point, sans la pente, rangé dans o : un visage qui bouge en demande six cents par image (mines.js).
  s.dans=(x,y,k,o)=>{const e=.009,u=enU(x),v=enV(y),i=floor(u),j=floor(v),c=u-i,d=v-j,u1=enU(x+e),u2=enU(x-e),v1=enV(y+e),v2=enV(y-e),i1=floor(u1),i2=floor(u2),j1=floor(v1),j2=floor(v2)
   const q=lu(i,j,c,d),a=(lu(i1,j,u1-i1,d)-lu(i2,j,u2-i2,d))/(2*e),b=(lu(i,j1,c,v1-j1)-lu(i,j2,c,v2-j2))/(2*e),L=sqrt(a*a+b*b+1);o[0]=x+a/L*k;o[1]=y+b/L*k;o[2]=q-k/L;return o}
  return s
 }
 // ---- Une oreille : un plat creusé, bordé d'un ourlet, avec sa conque et son lobe ---------------------
 function moulerOreille(M,g,f,cote,fin){
  const o9=g.O,sH=o9.h,sL=o9.l,Y0=-.012,Z0=.022,z0=Z0-O[2],h0=PI/2+.05,s=sens(h0*cote,asin((Y0-O[1])/.27)),q=toucher(f,O,s),A=[O[0]+s[0]*(q-.006),O[1]+s[1]*(q-.006),O[2]+s[2]*(q-.006)]
  const pen=.2,D=[sin(o9.dec),0,cos(o9.dec)],Nn=[cos(o9.dec),0,-sin(o9.dec)],U=[-D[0]*sin(pen)*.6,cos(pen),D[2]*sin(pen)],V=[D[0]*cos(pen*.6),-sin(pen)*.25,D[2]]
  // Le contour, tourné du haut vers l'arrière puis vers le lobe : [recul, hauteur].
  const p=o9.p,C=[[-.004,.04],[.014,.0625],[.04+.012*p,.067+.05*p],[.0655+.004*p,.044+.012*p],[.071,.012],[.0625,-.018],[.047,-.043],[.027,-.0635],[.007,-.058],[-.004,-.034],[-.006,-.004],[-.006,.02]].map(([a,b])=>[a*sL,b*sH]),k9=C.length
  const cr=(P0,P1,P2,P3,t)=>.5*(2*P1+(P2-P0)*t+(2*P0-5*P1+4*P2-P3)*t*t+(3*P1-P0-3*P2+P3)*t*t*t),bord=u=>{const w=u*k9,i=floor(w)%k9,t=w-floor(w),G=k=>C[(i+k+k9*2)%k9];return [cr(G(-1)[0],G(0)[0],G(1)[0],G(2)[0],t),cr(G(-1)[1],G(0)[1],G(1)[1],G(2)[1],t)]}
  const nu=fin>.7?26:12,cx=.024*sL,cy=-.004*sH,rangs=fin>.7?[0,.26,.44,.6,.74,.87,.96,1.02,1.0,.72,.4]:[0,.4,.7,.94,1.02,.6],o=M.n,t0=M.I.length
  for(let j=0;j<rangs.length;j++){const dos=j>0&&rangs[j]<rangs[j-1]&&j>rangs.length/2,r=rangs[j]
   for(let i=0;i<=nu;i++){const u=i/nu,b=bord(u),haut=lisse(-.03,.02,b[1])*lisse(.0,.03,b[0]),lobe=lisse(-.03*sH,-.05*sH,b[1]),attache=lisse(.014,-.002,b[0]);let a=cx+(b[0]-cx)*min(r,1),c=cy+(b[1]-cy)*min(r,1),h
    if(o9.entaille&&haut>.3){const e=bosse(u-.27,.022)*.32+bosse(u-.42,.016)*.2;a=cx+(a-cx)*(1-e*r);c=cy+(c-cy)*(1-e*r)}
    if(dos)h=r>.9?-.007:r>.6?-.013:-.012
    else{const ourlet=.0095*bosse(r-.93,.1)*(1-lobe)*(1-attache*.8),anti=.008*bosse(r-.62,.12)*haut,conque=-.017*(1-lisse(.1,.55,r))*(1-.5*lobe),lob=.007*lobe*bosse(r-.8,.35);h=conque+anti+ourlet+lob-.003*lisse(1.0,1.02,r);if(o9.chou)h=h*.35+.011*bosse(r-.7,.3)*(1+.5*sin(u*31))}
    const w=dos?.4:clamp(.42+.62*lisse(.1,.62,r)-.34*bosse(r-.77,.09)*(1-lobe)+.1*ourlet9(r)),X=A[0]*1+cote*0
    M.point([(abs(A[0])+D[0]*a*1+V[0]*0+U[0]*c+Nn[0]*h)*cote,A[1]+U[1]*c-.02*a+Nn[1]*h,A[2]+D[2]*a+U[2]*c+Nn[2]*h],[0,0,0],[0,w,.5+.3*lobe,.85])}}
  M.trame(o,nu,rangs.length-1,cote>0?-1:1);M.lisser(o,t0)
  // Où pend une boucle : le bas du lobe, un peu devant.
  {const a=.03*sL,c=-.05*sH;return [(abs(A[0])+D[0]*a+U[0]*c+Nn[0]*.002)*cote,A[1]+U[1]*c-.02*a,A[2]+D[2]*a+U[2]*c]}
 }
 const ourlet9=r=>bosse(r-.93,.08)
 // ---- Ce qui se porte à même la tête : boucles d'oreille, bandeau sur l'œil --------------------------------
 const boucles={non:'Aucune',anneau:'Un anneau',anneaux:'Deux anneaux',clou:'Clous d’or',croc:'Un croc',perle:'Perles',os:'Un os'}
 const lin=c=>{const f=v=>(v/=255)<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);return [f(c>>16&255),f(c>>8&255),f(c&255)]}
 // Un tube fermé ou non, le long de points ; r en un point.
 function tube(M,P,r,c,n=7,boucle=false){const o=M.n,K=P.length;let s=[0,1,0];for(let i=0;i<K;i++){const a=P[boucle?(i+K-1)%K:max(0,i-1)],b=P[boucle?(i+1)%K:min(K-1,i+1)],t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=hypot(...t)||1;for(let k=0;k<3;k++)t[k]/=L;let d=s[0]*t[0]+s[1]*t[1]+s[2]*t[2];if(abs(d)>.95){s=[1,0,0];d=t[0]}s=s.map((v,k)=>v-d*t[k]);const q=hypot(...s)||1;s=s.map(v=>v/q);const u=[t[1]*s[2]-t[2]*s[1],t[2]*s[0]-t[0]*s[2],t[0]*s[1]-t[1]*s[0]],R0=typeof r==='function'?r(i/(K-1)):r;for(let j=0;j<=n;j++){const h=tau*j/n,x=cos(h),y=sin(h),m=[0,1,2].map(k=>s[k]*x+u[k]*y);M.point([P[i][0]+m[0]*R0,P[i][1]+m[1]*R0,P[i][2]+m[2]*R0],m,[7,1,0,0],c)}}
  for(let i=0;i<(boucle?K:K-1);i++)for(let j=0;j<n;j++){const a=o+i*(n+1)+j,b=o+((i+1)%K)*(n+1)+j;M.tri(a,a+1,b);M.tri(a+1,b+1,b)}}
 function boule(M,x,y,z,r,c,n=9,genre=7){const o=M.n,m=round(n*.6);for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const v=PI*j/m,h=tau*i/n,p=[sin(v)*sin(h),cos(v),-sin(v)*cos(h)];M.point([x+p[0]*r,y+p[1]*r,z+p[2]*r],p,[genre,1,0,0],c)}M.trame(o,n,m)}
 function moulerBoucles(M,g,k,lobes){const or=lin(0xf0b93e),ivoire=lin(0xf0e4c4);for(const c of k==='anneau'||k==='croc'||k==='os'?[1]:[-1,1]){const [x,y,z]=lobes[c];
  if(k==='anneau'||k==='anneaux'){const r=k==='anneau'?.026:.019,P=[];for(let i=0;i<20;i++){const h=tau*i/20;P.push([x+c*.004+.006*c*sin(h),y-r*.92+r*cos(h),z+r*sin(h)])}tube(M,P,.0044,or,7,true)}
  if(k==='clou'){boule(M,x+c*.008,y,z,.0085,or);if(c>0)boule(M,x+c*.012,y+.022,z+.012,.0062,or)}
  if(k==='perle'){boule(M,x+c*.008,y,z,.0052,or,7);boule(M,x+c*.008,y-.018,z,.0118,lin(0xf4ece0),10)}
  if(k==='croc'){boule(M,x+c*.007,y,z,.0062,or,7);tube(M,[[x+c*.008,y-.004,z],[x+c*.01,y-.022,z-.001],[x+c*.009,y-.038,z-.006],[x+c*.004,y-.05,z-.014]],u=>.0082*(1-u)**.7+.0006,ivoire,7)}
  if(k==='os'){tube(M,[[x-c*.016,y-.002,z-.008],[x+c*.03,y-.006,z+.004]],.0052,ivoire,7);for(const q of [-.016,.03])for(const e of [-1,1])boule(M,x+c*q,y-.004+e*.0052,z-.004+(q>0?.008:-.004),.0072,ivoire,7)}}}
 // Le bandeau : une coque de cuir sur l'œil, un cordon qui fait le tour du crâne en biais.
 function moulerBandeau(M,g,f,c){
  const [ox,oY]=g.oeil,o9=g.o,S=devant(f),W=o9.w+.026,H=o9.h+.022,B=o9.b+.024,cuir=lin(0x2c1d1a),bord=lin(0x4a3026),nu=22,rg=[0,.3,.6,.85,1,1.04],o=M.n,t0=M.I.length
  for(let j=0;j<rg.length;j++)for(let i=0;i<=nu;i++){const h=tau*i/nu,r=min(1,rg[j]),x=c*(ox+W*r*sin(h)*(1-.12*max(0,-cos(h)))),y=oY+(cos(h)>0?H:B)*r*cos(h),q=S(x,y),z=min(q[2],g.zo-.0105)-(.02*sqrt(max(0,1-r*r*.96))+.0055)*(rg[j]>1?.0:1);M.point([x,y,rg[j]>1?q[2]+.004:z],[0,0,-1],[6,1,0,0],j>2?bord:cuir)}
  M.trame(o,nu,rg.length-1,-c);M.lisser(o,t0)
  // Le cordon suit la peau dans un plan penché : au-dessus de l'autre œil, derrière la tête, sous l'oreille de ce côté-ci.
  const A=S(c*ox,oY+.012),u=[A[0]-O[0],A[1]-O[1],A[2]-O[2]],La=hypot(...u);u.forEach((x,k)=>u[k]=x/La);const v=[u[2]*c,.46,-u[0]*c],d=v[0]*u[0]+v[1]*u[1]+v[2]*u[2];v.forEach((x,k)=>v[k]=x-d*u[k]);const lv=hypot(...v);v.forEach((x,k)=>v[k]=x/lv)
  const n=64,o2=M.n,t2=M.I.length;for(let i=0;i<=n;i++){const h=tau*i/n,s=[0,1,2].map(k=>u[k]*cos(h)+v[k]*sin(h)),q=toucher(f,O,s),p=[0,1,2].map(k=>O[k]+s[k]*q),m=pente(f,...p),t=[0,1,2].map(k=>-u[k]*sin(h)+v[k]*cos(h)),w9=[m[1]*t[2]-m[2]*t[1],m[2]*t[0]-m[0]*t[2],m[0]*t[1]-m[1]*t[0]];for(const [w,k] of [[-.0085,-.001],[-.0075,.0052],[.0075,.0052],[.0085,-.001]])M.point([0,1,2].map(j=>p[j]+m[j]*k+w9[j]*w),m,[6,1,0,0],cuir)}
  M.trame(o2,3,n,1);{let sum=0;const P=M.P,I=M.I;for(let k=t2;k<I.length;k+=3){const [x,y,z]=[I[k]*3,I[k+1]*3,I[k+2]*3],ux=P[y]-P[x],uy=P[y+1]-P[x+1],uz=P[y+2]-P[x+2],vx=P[z]-P[x],vy=P[z+1]-P[x+1],vz=P[z+2]-P[x+2],N=M.N;sum+=(uy*vz-uz*vy)*N[x]+(uz*vx-ux*vz)*N[x+1]+(ux*vy-uy*vx)*N[x+2]}if(sum<0)for(let k=t2;k<I.length;k+=3){const q=I[k+1];I[k+1]=I[k+2];I[k+2]=q}}
 }
 // ---- Tout ce qui ne bouge pas : peau, cou, oreilles, globes des yeux ---------------------------------
 function* mouler(v,{fin=1,plaie=null}={}){
  const g=gabarit(v,plaie),f=champ(g),f0=champ({...g,zo:0}),M=new Moule();yield* moulerPeau(M,g,f,f0,fin); // f0 : la peau sans l'ouverture des yeux, pour les normales et tout ce qui se pose dessus
  const lobes={};for(const c of [-1,1]){lobes[c]=moulerOreille(M,g,f,c,fin);yield}
  if(v.boucles&&v.boucles!=='non'&&boucles[v.boucles]){moulerBoucles(M,g,v.boucles,lobes);yield}if(v.bandeau){moulerBandeau(M,g,f0,v.bandeau);yield}
  return {M,g,f:f0,S:devant(f0)}
 }
 const toutDeSuite=(v,o)=>{const G=mouler(v,o);let r;do r=G.next();while(!r.done);return r.value}
 return {re,lacet,trouDe,devant,etat,boucles,yeux,oeilDe,formes,nez,oreilles,gabarit,champ,toucher,pente,sens,O,Moule,mouler,toutDeSuite,lie,creuse,oeuf,boudin,lisse,bosse,serre}
})()
//@@ mines.js
'use strict'
// Les mines. Paupières, cils, sourcils, lèvres, dents et langue : tout ce qui bouge dans un visage, posé sur la peau de tetes.js et recalculé
// seulement quand l'humeur change. Une mine est une liste de nombres ; on passe de l'une à l'autre en un dixième de seconde, jamais d'un coup.
const mines=(()=>{
 const {exp,round,floor,asin}=Math,{lisse,bosse,lie,yeux,oeilDe}=tetes
 // ---- Les formes ----------------------------------------------------------------------------------
 // Un sourcil : bouts et milieu [x,Y], épaisseurs, mèches folles (touffe), fente.
 const sourcils={
  naturels:{nom:'Naturels',p:[[.046,-.002],[.098,.012],[.15,-.004]],e:[.0105,.0125,.0045]},
  fins:{nom:'Fins',p:[[.048,.0],[.1,.016],[.15,-.002]],e:[.0055,.0065,.003]},
  epais:{nom:'Épais',p:[[.042,-.004],[.098,.01],[.154,-.006]],e:[.016,.019,.009]},
  arques:{nom:'Arqués',p:[[.046,-.01],[.108,.026],[.154,-.006]],e:[.009,.0105,.0035]},
  droits:{nom:'Droits',p:[[.042,.0],[.098,.004],[.152,.004]],e:[.0125,.0135,.007]},
  broussailleux:{nom:'Broussailleux',p:[[.04,-.004],[.098,.008],[.158,-.01]],e:[.019,.022,.013],touffe:1},
  releves:{nom:'Relevés',p:[[.044,-.012],[.1,.008],[.156,.028]],e:[.012,.0125,.0035]},
  tombants:{nom:'Tombants',p:[[.046,.012],[.1,.012],[.152,-.02]],e:[.011,.0125,.005]},
  flammes:{nom:'En flammes',p:[[.042,-.01],[.1,.012],[.16,.034]],e:[.013,.018,.012],touffe:1.6,dresse:1},
  courts:{nom:'Courts',p:[[.058,.012],[.088,.02],[.116,.014]],e:[.013,.0165,.012]},
  fendus:{nom:'Fendus',p:[[.044,-.002],[.098,.012],[.152,-.004]],e:[.0125,.0145,.006],fente:.68},
  mono:{nom:'D’un seul trait',p:[[-.001,-.008],[.086,.01],[.152,-.006]],e:[.0105,.016,.007],touffe:.5},
  rases:{nom:'Rasés',p:[[.048,.0],[.1,.012],[.15,-.002]],e:[.0,.0,.0]}}
 // Une bouche : demi-largeur, épaisseur des lèvres haut et bas, coins (+ souriants), arc de Cupidon, biais, avancée.
 const bouches={
  simple:{nom:'Simple',w:.066,h:.0118,b:.0158,coin:.35,arc:.55,av:.0085},
  charnue:{nom:'Charnue',w:.06,h:.0175,b:.0225,coin:.25,arc:.8,av:.0135},
  fine:{nom:'Fine',w:.064,h:.0072,b:.0092,coin:.2,arc:.35,av:.006},
  large:{nom:'Large',w:.08,h:.0112,b:.0152,coin:.4,arc:.45,av:.008},
  coeur:{nom:'En cœur',w:.046,h:.0162,b:.019,coin:.35,arc:1.25,av:.0125},
  boudeuse:{nom:'Boudeuse',w:.055,h:.0108,b:.0195,coin:-.6,arc:.45,av:.0125},
  rieuse:{nom:'Rieuse',w:.07,h:.0105,b:.0142,coin:1,arc:.45,av:.008},
  travers:{nom:'De travers',w:.064,h:.0112,b:.015,coin:.45,arc:.45,av:.008,biais:.6}}
 // ---- Les humeurs ----------------------------------------------------------------------------------
 // sh sourcils plus hauts, sf froncés (- inquiets), sa l'un plus haut que l'autre ; pg pd paupières gauche et droite (1 fermée, négatif grand ouvert), pb le bas remonte ;
 // m mâchoire, lh lb lèvres écartées en haut et en bas, la largeur, co coins, bi biais, av avancée, lg langue, jo joues levées.
 const zero={sh:0,sf:0,sa:0,pg:0,pd:0,pb:0,m:0,lh:0,lb:0,la:0,co:0,bi:0,av:0,lg:0,jo:0}
 const humeurs={
  calme:{co:.55,sh:.14,jo:.2},
  ferme:{sf:.55,pb:.25,pg:.1,pd:.1,co:-.25,la:-.05,av:.1},
  dents:{sf:1.05,sh:-.3,pb:.75,pg:.2,pd:.2,lh:.0165,lb:.0165,la:.3,co:-.15,jo:.6},
  furieux:{sf:1.25,sh:-.1,pb:.3,pg:-.15,pd:-.15,m:.046,lh:.016,lb:.013,la:.24,co:-.4,jo:.55},
  aie:{sf:-.9,sh:.5,pg:.8,pd:.8,pb:.85,m:.046,lh:.011,lb:.008,la:-.02,co:-.5,jo:.6},
  epuise:{sf:-.55,sh:.08,sa:.25,pg:.34,pd:.34,pb:.12,m:.027,lh:.0075,lb:.0085,la:-.12,co:-.4,bi:.3,lg:.25},
  halete:{sf:-.45,sh:.25,pg:.22,pd:.22,m:.027,lh:.006,lb:.005,la:-.2,co:-.1},
  rire:{sh:.5,sf:-.1,pb:.75,pg:.12,pd:.12,m:.038,lh:.0115,lb:.005,la:.38,co:1,jo:1},
  sourire:{sh:.25,pb:.25,la:.12,co:.8,jo:.55},
  sonne:{sh:.5,sf:-.6,sa:.5,pg:.42,pd:.16,m:.017,lh:.003,lb:.004,la:-.12,co:-.2,bi:.35,lg:.35},
  ko:{sh:.35,sf:-.9,sa:.3,pg:.9,pd:.72,m:.03,lh:.004,lb:.005,la:-.05,co:-.35,bi:.5,lg:1},
  surpris:{sh:1.1,sf:-.2,pg:-.4,pd:-.4,m:.034,lh:.006,lb:.006,la:-.4,co:-.05,av:.5},
  triste:{sf:-1,sh:.3,pg:.2,pd:.2,pb:.15,co:-.8,av:.2},
  dort:{pg:1,pd:1,co:.1,m:.004},
  mache:{sh:.1,pb:.15,co:.15,la:-.12,av:.35,jo:.3},
  croque:{sh:.3,m:.034,lh:.007,lb:.004,la:-.08}}
 // ---- Le moulage -----------------------------------------------------------------------------------
 const {re,lacet}=tetes,ep=.0075 // rayon de l'œil et sa pente vers le dehors (tetes.js), épaisseur des paupières
 const cl=cos(lacet),sl=sin(lacet)
 // Repère d'un œil : a vers l'oreille, b vers le haut, d vers l'avant.
 const repere=(c,E)=>(a,b,d)=>[c*(E[0]+a*cl+d*sl),E[1]+b,E[2]+a*sl-d*cl]
 const profil=(s,p,k,c)=>{const q=s<p?(s-p)/(1+p):(s-p)/(1-p);return Math.pow(max(0,1-Math.pow(abs(q),k)),c)}
 // Les deux bords de l'ouverture, à l'écart s (-1 coin du nez, 1 coin du dehors). cote : 1 l'œil droit, -1 le gauche ; g : enflure de l'œil.
 function bords(o,e,cote,s,g=0,F=profil(s,o.ph,o.k,o.c),G=profil(s,o.pb,o.k,o.c)){ // F et G : les deux courbes de l'œil à cet écart, si on les a déjà
  let clos=cote>0?e.pd:e.pg;clos=clos<0?clos:clamp((o.tombe||0)+(1-(o.tombe||0))*clos);const b0=o.t*s*o.w
  const col=(e.sf+(o.colere||0)*(1-abs(min(0,e.sf)))),slant=col>0?col*.36*(.5-.5*s):-col*.3*(.5+.5*s);let H=o.h*F*(1-slant),B=o.b*G;if(clos<0){H*=1-.22*clos;B*=1-.1*clos}
  const bas=clamp((o.bas||0)*.35+e.pb*.55);B*=1-.62*bas
  let u=b0+H,l=b0-B;if(g>0){const q=ease(g*1.04),y=b0-.10*o.b*G-.004*F-.0045*s;u=mix(u,y+.0016,q);l=mix(l,y-.0016,q)}
  if(clos>0){const y=b0-o.b*G*.62+.004*(1-F);u=mix(u,y+.0004,clos);l=mix(l,y-.0004,clos*clos)}return [max(u,l+.0006),l]
 }
 // Où passe la mâchoire quand la bouche s'ouvre : le même calcul que dans la matière (teint.js).
 const suitMachoire=(x,y,z,my)=>lisse(my+.004,my-.034,y)*lisse(.07,-.06,z)*(1-lisse(-.3,-.4,y))
 const alea=n=>{const x=sin(n*127.1+3.7)*43758.5453;return x-floor(x)}
 // Un visage qui change d'humeur se refait à chaque image : deux mille points. Chacun se pose dans le même petit tableau, lu aussitôt : on n'en bâtit plus un neuf par point.
 const pt=[0,0,0],pose=(x,y,z)=>{pt[0]=x;pt[1]=y;pt[2]=z;return pt}
 const table=(n,f)=>Float64Array.from({length:n},(_,i)=>f(i))
 // Une argile que l'on remodèle : la maille ne change pas, seuls les points et les normales se récrivent.
 class Argile{
  constructor(){this.n=0;this.neuf=true;this.I=[];this.cap=0;this.P=this.N=this.Q=this.K=new Float32Array(0)}
  place(k){if(this.n+k<=this.cap)return;const c=max(this.n+k,this.cap*2,512);for(const [a,w] of [['P',3],['N',3],['Q',4],['K',3]]){const b=new Float32Array(c*w);b.set(this[a]);this[a]=b}this.cap=c}
  // Une nappe de (nu+1) sur (nv+1) points. fn(i,j) rend [x,y,z], lu aussitôt ; ton(i,j) rend [genre,creux,rougeur,minceur, r,v,b], lu une seule fois ; sens : le côté du dehors.
  nappe(nu,nv,fn,ton,sens=1,norme=null,tour=false){
   const w=nu+1,o=this.n,m=w*(nv+1),{P,N,Q,K}=(this.place(m),this)
   for(let j=0,n=o*3;j<=nv;j++)for(let i=0;i<=nu;i++,n+=3){const p=fn(i,j);P[n]=p[0];P[n+1]=p[1];P[n+2]=p[2]}
   if(this.neuf||this.repeint)for(let j=0,n=o;j<=nv;j++)for(let i=0;i<=nu;i++,n++){const q=ton(i,j);Q[n*4]=q[0];Q[n*4+1]=q[1];Q[n*4+2]=q[2];Q[n*4+3]=q[3];K[n*3]=q[4]??1;K[n*3+1]=q[5]??1;K[n*3+2]=q[6]??1}
   if(norme)for(let j=0,n=o*3;j<=nv;j++)for(let i=0;i<=nu;i++,n+=3){const q=norme(i,j);N[n]=q[0];N[n+1]=q[1];N[n+2]=q[2]}
   else for(let j=0,n=o;j<=nv;j++)for(let i=0;i<=nu;i++,n++){
    const a=(i?n-1:tour?n+nu-1:n)*3,b=(i<nu?n+1:tour?n-nu+1:n)*3,c=(j?n-w:n)*3,d=(j<nv?n+w:n)*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[d]-P[c],vy=P[d+1]-P[c+1],vz=P[d+2]-P[c+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx,L=(sqrt(x*x+y*y+z*z)||1)*sens;N[n*3]=x/L;N[n*3+1]=y/L;N[n*3+2]=z/L}
   if(tour?.peau)for(let j=tour.de;j<=nv;j++){const k=ease(1.5*(j-tour.de+1)/max(1,tour.a-tour.de));for(let i=0;i<=nu;i++){const n=(o+j*w+i)*3,q=tour.peau(i,j);N[n]=mix(N[n],q[3],k);N[n+1]=mix(N[n+1],q[4],k);N[n+2]=mix(N[n+2],q[5],k)}} // le bord se perd dans la peau
   if(this.neuf)for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=o+j*w+i,b=a+1,c=a+w,d=c+1;sens>0?this.I.push(a,b,c,b,d,c):this.I.push(a,c,b,b,c,d)}
   this.n+=m
  }
 }
 const dents=[[-.0098,.0098,.0118,0],[.0098,.0098,.0118,0],[-.0282,.0085,.0104,0],[.0282,.0085,.0104,0],[-.0448,.0077,.0112,.35],[.0448,.0077,.0112,.35],[-.059,.0066,.0092,0],[.059,.0066,.0092,0]] // en haut : écart, demi-largeur, demi-hauteur, pointe
 const dessous=[[-.0072,.0072,.0088,0],[.0072,.0072,.0088,0],[-.0218,.0072,.0088,0],[.0218,.0072,.0088,0],[-.0364,.0072,.0094,.3],[.0364,.0072,.0094,.3],[-.05,.0064,.008,0],[.05,.0064,.008,0]]
 const sautees=[[0,0],[1,3],[0,3],[1,0],[0,4]] // dans l'ordre où elles sautent : rangée, rang
 const meches9=new Set(['court','pics','boucle','carre','long','queue','tresses','chignon','cote','bol','ondule','anglaises','natte','queueHaute','vent','criniere','mouille','chignonBas','couettes','catogan','mulet','arriere']) // les coupes qui laissent tomber une mèche
 // tete : ce que rend tetes.mouler ; v : les choix ; fin : finesse. enfle : {oeilG,oeilD,levre} de 0 à 1 ; dents perdues.
 class Masque{
  constructor(tete,v,{fin=1,enfle={},perdues=0,ebrechees=0,rougies=0}={}){
   this.f=tete.f;const g=tete.g,S=this.S=tete.S,o=this.o=oeilDe(v);Object.assign(this,{g,v,fin,enfle,perdues,ebrechees,rougies});this.A=new Argile();this.rg=fin>.7?[-1,0,.1,.24,.38,.47,.57,.72,.86,1,1.2]:[-1,0,.38,.62,1,1.2] // rangs d'une paupière : le mur, le bord, le pli, la peau, puis l'ourlet qui plonge dessous
   const [ox,oY]=g.oeil,z0=g.zo,E=this.E=[ox-re*sl,oY,z0-.0085+re*cl];this.R=[repere(1,E),repere(-1,E)]
   this.so=sourcils[v.sourcil]||sourcils.naturels;this.bo=bouches[v.bouche]||bouches.simple
   this.sY=oY+.1+.016*(Number.isFinite(v.sourcilY)?clamp(v.sourcilY,-1,1):0)+max(0,o.h-.056)*.7;this.sT=1+.45*(Number.isFinite(v.sourcilT)?clamp(v.sourcilT,-1,1):0)
   this.my=min(-.14,g.np[0]-.076)-.004*(this.bo.h>.012);this.zl=S.z(0,this.my);this.trou=[0,this.my,.05,0,0,0,0] // centre, demi-largeur, haut, bas, courbe, biais : ce que la matière découpe dans la peau
   this.vus={};this.ouvert=[null,null];this.lashes={aucun:[.0042,0,0],courts:[.0082,.35,0],longs:[.0086,.7,1],ailes:[.0092,1.6,0]}[v.cils]||[.0082,.35,0]
  }
  // Les dents changent de couleur ou de bord : on relira les teintes à la prochaine pose.
  reteint(){this.A.repeint=true}
  // Une partie du visage ne se refait que si un des nombres dont elle dépend a changé ; sinon ses points et ses normales sont déjà en place, et l'on passe par-dessus. Un clignement ne refait que les paupières.
  partie(k,L,faire){const A=this.A,d=this.vus[k];if(d&&!A.neuf&&!A.repeint){let i=0;while(i<L.length&&L[i]===d.L[i])i++;if(i===L.length){A.n=d.n;return}}faire();this.vus[k]={L,n:A.n}}
  poser(e){
   const {A,enfle}=this;A.n=0;this.e=e
   for(const c of [1,-1]){const G=enfle[c>0?'oeilD':'oeilG']||0;this.partie('globe'+c,[],()=>this.poserGlobe(c));this.partie('oeil'+c,[c>0?e.pd:e.pg,e.sf,e.pb,e.jo,G],()=>this.poserPaupieres(e,c,G))}
   this.partie('sourcils',[e.sa,e.sf,e.sh],()=>this.poserSourcils(e));this.partie('meches',[this.trempe||0],()=>this.poserMeches());this.poserBouche(e);if(A.repeint){A.repeint=false;this.repeinte=true}A.neuf=false;return this
  }
  // Le globe : une calotte à peine plus grande que l'œil ouvert ; l'iris se peint dans la matière. Il ne bouge jamais.
  poserGlobe(c){
   const {A,o,fin}=this,R=this.R[c>0?0:1],pres=fin>.7,nt=pres?22:10,na=pres?6:3,rg0=re-.0008,surO=(i,j)=>{const h=i*tau/nt,q=j/na,y=cos(h),a=min(.94,(o.w+.005)/re)*q*sin(h),b=min(.94,(y>0?o.h*1.2+.005:o.b*1.09+.003)/re)*q*y;return [a,b,sqrt(max(.02,1-a*a-b*b))]}
   A.nappe(nt,na,(i,j)=>{const [a,b,d]=surO(i,j);return R(a*rg0,b*rg0,d*rg0)},(i,j)=>{const [a,b]=surO(i,j);return [1,1,0,0,a,b,c]},-c,(i,j)=>{const [a,b,d]=surO(i,j);return [c*(a*cl+d*sl),b,a*sl-d*cl]})
  }
  // Ce que vaut une paupière au rang t, du bord (0) au tour de l'œil (1) : son épaisseur en haut, en bas, la part des joues levées, l'enflure, le creux, l'accord avec la peau. Ne dépend que de la forme.
  rang(t,L=[]){const o=this.o;L[0]=t;L[1]=ep*(1.05+.3*bosse(t-.2,.18))-o.pli*.0062*bosse(t-.47,.065)+o.pli*.0052*bosse(t-.66,.13);L[2]=ep*(.85+.25*bosse(t-.15,.15))+(o.cerne||0)*.004*bosse(t-.5,.18);L[3]=bosse(t-.4,.25);L[4]=sin(PI*min(1,t*.93+.07))**.85;L[5]=.0024*bosse(t-.42,.3);L[6]=lisse(.42,.8,t);L[7]=lisse(.5,1,t);return L}
  // Les colonnes d'un œil, elles non plus ne bougent pas : écart, courbes du haut et du bas, côté (haut ou bas), tour ; et les cils.
  colonnes(c){
   const T9=this.tables??={};if(T9[c])return T9[c];const {o,rg,fin}=this,nu=fin>.7?16:8,nl=nu*2,[lw,aile]=this.lashes,rim=this.bordPeau(c),s=table(nu+1,i=>sin(PI*(i/nu-.5))),v=table(nl+1,i=>i%nu?sin(PI*i/nu):0),m=Array.from({length:nl+1},(_,i)=>{const k=i%nl;return k<=nu?k:nl-k}),f=table(nu+1,i=>lisse(.35,1,s[i]))
   return T9[c]={m,s,v,F:table(nu+1,i=>profil(s[i],o.ph,o.k,o.c)),B:table(nu+1,i=>profil(s[i],o.pb,o.k,o.c)),H:table(nl+1,i=>lisse(-.35,.35,v[i])),ws:table(nl+1,i=>o.w*s[m[i]]),ra:table(nl+1,i=>rim[i][0]),rb:table(nl+1,i=>rim[i][1]),
    R:rg.map(t=>t<0||t>=1?null:this.rang(t)),bas:this.rang(0),u:new Float64Array(nu+1),l:new Float64Array(nu+1),bd:new Float64Array(nl+1),
    cil:table(nu+1,i=>lw*(.5+.5*lisse(-1,.1,s[i]))*lisse(-.96,-.62,s[i])*(1-.82*lisse(.84,1.01,s[i])*(1-min(1,aile*.6)))),cx:table(nu+1,i=>c*aile*.0085*f[i]*f[i]),cy:table(nu+1,i=>aile*.0062*f[i]*f[i])}
  }
  poserPaupieres(e,c,G){
   const {A,S,o,E,rg,fin}=this,pres=fin>.7,nu=pres?16:8,K=this.colonnes(c),{m,s,v,H,ws,ra,rb,u,l,bd}=K,E0=E[0],E1=E[1],E2=E[2]
   for(let i=0;i<=nu;i++){const q=bords(o,e,c,s[i],G,K.F[i],K.B[i]);u[i]=q[0];l[i]=q[1]}
   this.ouvert[c>0?0:1]=[u[nu/2],l[nu/2],o.t]
   // Les paupières : un anneau fermé, du bord épais de l'ouverture jusqu'à la peau du tour de l'œil, qui passe par le pli. Le haut et le bas se rejoignent aux coins.
   const nr=rg.length-1,nl=nu*2,rim=this.bordPeau(c),jo=.0035*max(0,e.jo),gros=min(1,G*2)
   for(let i=0;i<=nl;i++){const k=m[i];bd[i]=v[i]>0?u[k]:v[i]<0?l[k]:(u[k]+l[k])/2} // aux deux coins, le haut et le bas se touchent
   // Un point de la paupière : colonne i, au rang L (voir rang) ; lève l'écarte ; q : le point de peau qu'il épouse, sur les derniers rangs.
   const sur=(i,L,leve,q)=>{const t=L[0],a=mix(ws[i],ra[i],t),b=mix(bd[i]+.0012*(1-t)*v[i],rb[i],t),r=re+leve+mix(L[2]+jo*L[3],L[1],H[i])+G*mix(.034,.052,H[i])*L[4],d=sqrt(max(1e-5,r*r-a*a-b*b))
    let x=c*(E0+a*cl+d*sl),y=E1+b,z=E2+a*sl-d*cl;z=lie(z,S.z(x,y)-.0006-L[5]-leve,.012);if(q){const k=mix(L[6],L[7],gros);x+=(q[0]-x)*k;y+=(q[1]-y)*k;z+=(q[2]-z)*k}return pose(x,y,z)}
   A.nappe(nl,nr,(i,j)=>{if(rg[j]>=1)return rim[i][2][j];if(rg[j]>=0)return sur(i,K.R[j],0,rim[i][2][j]);const k=m[i],a=o.w*s[k]*.94,b=mix((u[k]+l[k])/2,bd[i],.94),r=re-.0045,d=sqrt(max(1e-5,r*r-a*a-b*b));return pose(c*(E0+a*cl+d*sl),E1+b,E2+a*sl-d*cl)},
    (i,j)=>{const h=H[i],t=max(0,rg[j]),pd9=.29*(1-lisse(-.12,.62,t));if(rg[j]<0)return [.3,.14,.8,.2];const q=rim[i][2][j],k=q?lisse(.36,.72,t):0,U=rim[i][2][nr],u9=lisse(.06,.42,t);return [pd9,mix(mix(1,U[6],u9)*clamp(mix(1-.18*bosse(t-.1,.12)-(o.cerne||0)*.3*bosse(t-.7,.16),1-.36*o.pli*bosse(t-.47,.075)-.08*(1-t),h)),k?q[6]:1,k),mix(clamp(.55*bosse(t,.2)*(1-u9)+U[7]*u9+(o.cerne||0)*.5*(1-h)*bosse(t-.45,.3)),k?q[7]:0,k),mix(.5,k?q[8]:.5,k)]},-c,null,{peau:(i,j)=>rim[i][2][j],de:pres?nr-4:nr-2,a:nr-1})
   // Les cils : un trait épais au bord de la paupière, qui file vers la tempe ; des pointes si on les veut longs.
   const pointes=this.lashes[2],noir=[6.27,1,0,0,.05,.03,.035],L9=[],lac=(i,k)=>{const p=k===0?sur(i,K.bas,.0002,null):sur(i,this.rang(k*K.cil[i]/(o.h+.027-u[i]*.5+.01),L9),.0021,null);p[1]+=k===0?-.0012:0;p[0]+=K.cx[i]*k;p[1]+=K.cy[i]*k;return p}
   A.nappe(nu,pres?3:1,(i,j)=>lac(i,pres?j/3:j),()=>noir,-c)
   // Les longs cils : des pointes fines et courbes, plus longues vers la tempe.
   if(pointes&&pres)for(const [q,L] of [[.3,.0085],[.42,.0115],[.54,.014],[.66,.0165],[.77,.0185],[.87,.0185]]){const i=round(q*nu),s9=s[i],m9=lac(i,1).slice(),g=lac(max(0,i-1),1).slice(),d=lac(min(nu,i+1),1).slice(),W=hypot(d[0]-g[0],d[1]-g[1],d[2]-g[2])||1,e9=[0,1,2].map(n=>(d[n]-g[n])/W*.0031),f=[c*(.2+.8*s9),1-.3*abs(s9),-.32],l9=L/hypot(...f)
    A.nappe(2,3,(x,y)=>{const k=y/3,w=(x-1)*(1-k)**.75,b=L*.42*k*k;return pose(m9[0]+e9[0]*w+f[0]*l9*k+c*b*.5,m9[1]+e9[1]*w+f[1]*l9*k+b*.7-.0012,m9[2]+e9[2]*w+f[2]*l9*k-(x===1?.0012*(1-k):0)-.0006)},()=>noir,-c)}
  }
  // Le tour de l'œil, là où la paupière rejoint la peau. Ses derniers rangs épousent la peau, avec sa pente et sa teinte, et le tout dernier plonge à peine
  // dessous : aucun bord ne se voit, ni de face ni de côté. L'ourlet descend ensuite tout droit dans la peau : même là où une facette bâille, on ne voit que de la peau. Il ne bouge pas : lu une fois. Par colonne : a et b du tour, puis un point de peau par rang.
  bordPeau(c){
   const L=this.rims??={};if(L[c])return L[c];const {o,E,g,f,rg}=this,n=this.fin>.7?32:16,R=this.R[c>0?0:1],calme={...zero}
   // Où finit la paupière, à pleine largeur ; sur le flanc raide d'un gros nez, elle s'arrête plus tôt.
   const C=Array.from({length:n+1},(_,i)=>{const h=tau*i/n,s=-cos(h),v=i%(n/2)?sin(h):0,x=g.oeil[0]+.0035+(o.w+.0225)*s,y=E[1]+o.t*s*o.w+(v>0?(o.h+.03):(o.b+.026))*v,[u,l]=bords(o,calme,c,s),a=o.w*s,b=v>0?u:v<0?l:(u+l)/2,p=R(a,b,sqrt(max(1e-5,re*re-a*a-b*b)));let k=1;if(s<.2)for(;k>.65;k-=.18)if(this.exact(mix(p[0]*c,x,k)*c,mix(p[1],y,k),0)[5]<-.55)break;return {x,y,X0:p[0]*c,Y0:p[1],k}})
   return L[c]=C.map(({x,y,X0,Y0,k},i)=>{const d=C[i?i-1:n-1].k,e=C[i<n?i+1:1].k,m=(d+2*k+e)/4,X1=mix(X0,x,m),Y1=mix(Y0,y,m)
    const Q=rg.map(t=>{if(t<.5)return null;const w=min(1,t),q=this.exact(mix(X0,X1,w)*c,mix(Y0,Y1,w),0),z=t>1?-.020:t>.95?-.001:mix(.0125,-.0004,t),e=tetes.etat(g,f,q);for(let n=0;n<3;n++)q[n]+=q[n+3]*z;return [...q,...e]}),X=X1-E[0],Y=Y1-E[1];let a=X/cl;for(let n=0;n<5;n++)a=(X-sqrt(max(0,(re+ep)**2-a*a-Y*Y))*sl)/cl;return [a,Y,Q]}) // a tel que la coque, là, tombe sur ce même x
  }
  // Un point juste sur la peau, avec sa vraie normale.
  exact(x,y,k=.0006){const {S,f}=this;let z=S.z(x,y);for(let i=0;i<5;i++)z+=f(x,y,z);const n=tetes.pente(f,x,y,z);return [x+n[0]*k,y+n[1]*k,z+n[2]*k,n[0],n[1],n[2]]}
  // Des mèches trempées se collent au front et aux tempes quand on est à bout. La maille ne change pas : sèches, elles se referment sur leur racine.
  poserMeches(){
   const {A,f,g,v,fin}=this,k9=this.trempe||0;if(fin<=.7||!meches9.has(v.coupe)||v.sourcilC!=null)return
   // Leur chemin se cherche une fois, juste sur la peau.
   this.brins??=[[-.10,-.014,g.oeil[1]+.030,.9],[.28,.052,this.sY-.030,1],[-.46,-.166,g.oeil[1]+.030,1.15],[.56,.150,this.sY-.026,1]].map(([h,x1,y1,w],q)=>{
    const s=tetes.sens(h,lisiere9(h)+.05),d=tetes.toucher(f,tetes.O,s),x0=tetes.O[0]+s[0]*d,y0=tetes.O[1]+s[1]*d,D=u=>.019*sin(u*5.2+q*2.3)*u*(1.2-u),L=[]
    for(let j=0;j<=8;j++){const u=j/8,W=.0070*w*(1-u)**.6*min(1,.45+u*4),x=mix(x0,x1,u)+D(u),y=mix(y0,y1,u),X=mix(x0,x1,u+.02)+D(u+.02),Y=mix(y0,y1,u+.02),n=hypot(X-x,Y-y)||1,haut=.0042*(1-.5*u)+.0085*bosse(y-this.sY,.020)*lisse(.19,.15,abs(x));for(const a of [-1,0,1])L.push(this.exact(x-(Y-y)/n*W*a,y+(X-x)/n*W*a,haut-(a?.0042:0)))}return {L,ton:.8+.3*alea(q*5.3+5)}})
   for(const {L,ton} of this.brins)A.nappe(2,8,(i,j)=>{const u=j*k9,a=min(7,floor(u)),q=u-a,p=L[a*3+(k9?i:1)],r=L[(a+1)*3+(k9?i:1)];return pose(mix(p[0],r[0],q),mix(p[1],r[1],q),mix(p[2],r[2],q))},(i,j)=>{const n=(i===1?1.5:.95)*ton;return [4,i===1?1:.8,0,0,n,n,n]},1)
  }
  poserSourcils(e){
   const {A,S,so,sY,sT,fin}=this;if(!so.e[1])return;const pres=fin>.7,nu=pres?so.fente?34:18:7,nv=pres?5:3
   for(const c of [1,-1]){
    const [p0,p1,p2]=so.p,asy=e.sa*(c>0?.014:-.005),tf=so.touffe||0
    const axe=u=>{const x1=2*p1[0]-.5*(p0[0]+p2[0]),y1=2*p1[1]-.5*(p0[1]+p2[1]),q=1-u;return [q*q*p0[0]+2*q*u*x1+u*u*p2[0]-.0055*max(0,e.sf)*q,sY+q*q*p0[1]+2*q*u*y1+u*u*p2[1]+e.sh*.019+asy-e.sf*.021*Math.pow(q,1.4)+e.sf*.006*u]}
    const gros=u=>{const k=u<.5?mix(so.e[0],so.e[1],ease(u*2)):mix(so.e[1],so.e[2],ease(u*2-1));return k*sT*sqrt(max(0,1-(1-min(1,(u+.004)/.11))**2))*(1-.9*lisse(.8,1.02,u))*(so.fente?1-1.02*bosse(u-so.fente,.042):1)},sens=u=>{const [x,y]=axe(max(0,u-.03)),[X,Y]=axe(min(1,u+.03)),L=hypot(X-x,Y-y)||1;return [(X-x)/L,(Y-y)/L]},m9=tf?.74:1
    const C9=Array.from({length:nu+1},(_,i)=>{const u=(i/nu)**1.35;return [...axe(u),...sens(u),gros(u)*m9]}) // tout ce qui ne dépend que de la colonne
    A.nappe(nu,nv,(i,j)=>{const q=C9[i],x=q[0],y=q[1],tx=q[2],ty=q[3],k=q[4],v=2*j/nv-1;return S.dans((x-ty*k*v)*c,y+tx*k*v,j===0||j===nv?-.0015:(.42*k+.0035)*(1-.45*v*v),pt)},
     (i,j)=>{const n=.8+.2*alea(floor(i/2)*2.3+j*4.1);return [4,j===0?.7:1,0,0,n,n,n]},-c)
    // Les mèches : des feuilles bombées, pointe douce, chacune posée sur la suivante comme des tuiles, du nez vers la tempe.
    if(tf&&pres){const dr=so.dresse||0,N9=round(10+3*tf);for(let k=N9;k--;){const n=alea(k*7.3+1),u0=k/N9*.88,rg=k%3-1,[tx,ty]=sens(u0),[x0,y0]=axe(u0),g=gros(min(.8,u0+.08)),q=rg<0?-.05-.05*n:(.05+.1*n)*(rg>0?1.5:.7)+dr*(.2+.34*u0),dx=tx*cos(q)-ty*sin(q),dy=tx*sin(q)+ty*cos(q),L=(.046+.008*tf)*(.86+.28*n)*(1-.2*u0),w=g*(.46+.1*n),X0=x0-ty*g*.42*rg-dx*L*.24,Y0=y0+tx*g*.42*rg-dy*L*.24,ton=.8+.3*alea(k*3.1+2)
      A.nappe(5,4,(i,j)=>{const t=i/5,v=2*j/4-1,l=w*Math.pow(sin(PI*Math.pow(mix(.05,.985,t),.72)),.8),b=L*t*t*(dr*.14+(rg>0?-.05:rg<0?.06:0));return S.dans((X0+dx*L*t-dy*(l*v+b))*c,Y0+dy*L*t+dx*(l*v+b),(j===0||j===4?.0012:(.52*l+.0042)*(1-.4*v*v))+.0034*(1-t)+.0012*k/N9+.36*g,pt)},(i,j)=>{const e9=ton*(j===0||j===4?.7:1)*(.82+.3*i/5);return [4,1,0,0,e9,e9,e9]},-c)}}}
  }
  poserBouche(e){
   const {A,S,bo,my,zl,fin,enfle,perdues,ebrechees,rougies}=this,pres=fin>.7,nu=pres?22:10,W=bo.w*(1+.42*e.la)*(1+.0*e.av),J=max(e.m,.017*lisse(.06,.45,e.lg)),Lv=enfle.levre||0
   const co=bo.coin*.5+e.co,bi=(bo.biais||0)*.5+e.bi,etire=1-.32*e.la,courbe=s=>co*.021*(s*s-.3)+bi*.0105*s,Th=e.lh,Tb=e.lb
   const cote=enfle.levreCote||1
   const pr=pres?[[0,-.0022],[.2,.52],[.46,1],[.7,.82],[.8,.42],[1,.12],[1.02,-9]]:[[0,-.002],[.45,1],[.74,.5],[1,.1],[1.02,-9]]
   // Les colonnes de la bouche : écart, plein des lèvres, arc, mâchoire. Lues une fois.
   const C9=this.levres??=(()=>{const s=table(nu+1,i=>sin(PI*(i/nu-.5))),f=table(nu+1,i=>Math.pow(max(0,1-s[i]*s[i]),.56));return {s,f,h:table(nu+1,i=>Math.pow(f[i],.75)),b:table(nu+1,i=>Math.pow(f[i],.8)),a:table(nu+1,i=>1+bo.arc*(.24*bosse(abs(s[i])-.26,.17)-.26*bosse(s[i],.12))),m:table(nu+1,i=>Math.pow(max(0,1-s[i]*s[i]),.42)),L:new Float64Array((nu+1)*4)}})(),{s:s9,f:f9,L:L9}=C9
   // Une lèvre, de son dehors vers la bouche ; son dernier tiers, presque noir, fait la ligne de la bouche. k : 1 en haut, -1 en bas.
   const levre=k=>{
    for(let i=0;i<=nu;i++){const s=s9[i],gonfle=1+Lv*1.25*bosse(s-cote*.40,.58);L9[i*4]=k>0?bo.h*etire*gonfle*C9.h[i]*C9.a[i]:bo.b*etire*gonfle*C9.b[i];L9[i*4+1]=k>0?0:J*C9.m[i];L9[i*4+2]=my+courbe(s)+k*(k>0?Th:Tb)*f9[i];L9[i*4+3]=(bo.av*(1+.7*e.av)+Lv*.013*bosse(s-cote*.40,.55))*(.3+.7*f9[i])}
    A.nappe(nu,pr.length-1,(i,j)=>{const t=pr[j][0],h=pr[j][1],dd=L9[i*4+1];S.dans(W*s9[i],L9[i*4+2]+k*L9[i*4]*(1-min(1,t)),h===-9?0:h<0?h:h*L9[i*4+3],pt);pt[1]-=dd;pt[2]=pt[2]+(h===-9?.014:0)+.3*dd;return pt},
     (i,j)=>{const s=s9[i],t=pr[j][0],m=lisse(0,.3,t);return [5,(t>.98?.5:1)*(1-.45*lisse(.86,1,abs(s))),.3,.4,m,.4+.6*bosse(t-.45,.3),1-.96*lisse(.6,.74,t)-.1*(1-f9[i])]},k>0?1:-1)}
   this.partie('levreH',[e.la,e.co,e.bi,e.av,Th,Lv,cote],()=>levre(1));this.partie('levreB',[e.la,e.co,e.bi,e.av,Tb,J,Lv,cote],()=>levre(-1))
   this.trou=[0,my,W,Th+.3*bo.h*etire,Tb+J+.3*bo.b*etire,co,bi,Th+Tb+J>.003?1:0]
   // Le dedans : gorge sombre, langue, dents. Rien de tout cela ne se voit bouche fermée.
   this.partie('gorge',[e.la,e.co,e.bi,Th,Tb,J],()=>{
    const no=pres?18:8,ng=3,G9=Array.from({length:no+1},(_,i)=>{const h=i*tau/no,s=sin(h)*1.04,k=cos(h),y=my+courbe(clamp(s,-1,1))+(k>0?k*(Th+.012):k*(Tb+J+.013));return [s,y,S.z(W*s*.96,y),1-.62*lisse(.1,-.45,k),k<0?.3*J*-k:0]}),yc=my-J*.45
    A.nappe(no,ng,(i,j)=>{const g=G9[i],q=j===0?1:j===1?.96:j===2?.7:.0;return pose(W*g[0]*q,yc+(g[1]-yc)*q,g[2]+(j===0?.002:j===1?.022:j===2?.055:.066)*g[3]+g[4])},(i,j)=>{const bas=lisse(.15,-.5,cos(i*tau/no)),d=[.5,.34,.12,.06][j]*(1-.62*bas);return [2+.1*j,(.6-.15*j)*(1-.7*bas),0,0,d*.62,d*.13,d*.14]},1)})
   // La langue. Elle sort au-dessus de la lèvre du bas, s'y pose, puis retombe devant elle : jamais au travers.
   this.partie('langue',[e.lg,e.bi,J,Tb,e.la,e.co,e.av],()=>{
    const lg=clamp(e.lg),nl=pres?12:6,nt=pres?6:3,hb=bo.b*etire,av=bo.av*(1+.7*e.av),yl=my+courbe(0)-Tb-J,xl=bi*.012*lg,bord=(k,h,d)=>[yl-k*hb,S.z(0,yl-k*hb+J)+.3*J-h*av-d]
    const c9=bord(.54,1,.0022),L=[[my-.036-J*.95,zl+.060],[yl+.0040,zl+.034],bord(0,.12,-.004),bord(.20,.60,.0016),c9,[yl-.95*hb,c9[1]-.0030],[yl-hb-.026,c9[1]-.0022]];L[2][0]=yl+.0024
    const fin9=lg>.01?mix(1.75,6,Math.pow(lg,.72)):1.35,en=(s9,k)=>{const q=min(5,floor(s9)),f=s9-q,g=n=>L[clamp(q+n,0,6)][k];return .5*(2*g(0)+(g(1)-g(-1))*f+(2*g(-1)-5*g(0)+4*g(1)-g(2))*f*f+(3*g(0)-g(-1)-3*g(1)+g(2))*f*f*f)}
    A.nappe(nt,nl,(i,j)=>{const t=1-Math.pow(1-j/nl,1.7),u=2*i/nt-1,a9=fin9*t,Y=en(a9,0),Z=en(a9,1),dy=en(min(6,a9+.08),0)-en(max(0,a9-.08),0),dz=en(min(6,a9+.08),1)-en(max(0,a9-.08),1),n=hypot(dy,dz)||1,q9=max(0,(t-.62)/.38),bout=sqrt(max(0,1-q9*q9)),w=.0275*(1-.10*t)*mix(.10,1,bout),e9=(.0085*(1-u*u)*(1-.25*t)-.0022*bosse(u,.18))*bout+.0006;return pose(xl*t*t+w*u,Y-dz/n*e9,Z+dy/n*e9)},(i,j)=>[2.3,1,0,0,.62,.17,.19],1)})
   const b9=i=>i===0||i===3
   // Une dent ébréchée garde sa racine et perd un coin ; du sang remonte entre celles qui restent.
   const rangee=(L,sup)=>L.forEach(([x,w,h,pointu],k)=>{const rg9=sautees.findIndex(([r,n])=>r===(sup?0:1)&&n===k),saute=rg9>=0&&rg9<perdues,casse=rg9>=perdues&&rg9<perdues+ebrechees?rg9%2?-1:1:0,y0=sup?my+h+.0006:my-h-.0008-J,z0=zl+.0135+x*x*2.1+(sup?0:.0022+.3*J),al=alea(k*3.7+(sup?1:9));A.nappe(3,3,(i,j)=>{const u=i===0?-1:i===1?-.62:i===2?.62:1,v=j===0?-1:j===1?-.55:j===2?.6:1,b=(i===0||i===3||j===0||j===3)?1:0;if(saute)return pose(x,y0+(sup?h:-h),z0+.012);const wx=w*(1-(pointu||0)*.7*max(0,sup?-v:v))*(b&&(j===0||j===3)?.86:1)*.96,mord=sup?j<2:j>1,dy=casse&&mord?(sup?1:-1)*h*(1.02*clamp(.42+.62*u*casse)+.1*(i===1)):0;return pose(x+wx*u,y0+h*v*(1-.1*abs(u))+dy,z0-.0034*(1-.3*u*u)*(1-.2*v*v)+(b?.0055:0))},(i,j)=>{const col=clamp(((sup?j:3-j)/3)*1.25-.15)*rougies*(.45+.75*al)+(b9(i)?.35*rougies:0),q=clamp(col);return [3,(i===0||i===3)?.62:1,0,0,mix(.93,.50,q),mix(.88,.045,q),mix(.74,.04,q)]},-1)})
   this.partie('dentsH',[perdues,ebrechees],()=>rangee(dents,true));this.partie('dentsB',[perdues,ebrechees,J],()=>rangee(dessous,false))
  }
 }
 // Une humeur complète, et le chemin de l'une à l'autre.
 const humeur=k=>({...zero,...humeurs[k]}),vers=(e,but,k)=>{let d=0;for(const q in zero){const x=but[q]-e[q];d=max(d,abs(x));e[q]+=x*k}return d}
 return {sourcils,bouches,humeurs,zero,re,ep,lacet,repere,profil,bords,suitMachoire,Masque,humeur,vers,alea}
})()
//@@ teint.js
'use strict'
// Le teint. La matière d'un visage : peau qui laisse passer un peu de lumière, œil brillant sous sa cornée, lèvres, dents, sourcils ; et la toile,
// deux images posées sur la peau où se peignent taches, rides, fards, peintures, tatouages, cicatrices et coups. La couleur se règle sans rien remodeler.
const teint=(()=>{
 const {round,floor,acos,exp}=Math,etendue=2.18 // radians depuis le nez jusqu'au bord de la toile : oreilles et sommet du crâne compris
 // La gamme des peaux : une ligne continue, du plus clair au plus foncé. Les huit teintes d'avant la V10 tombent juste dessus.
 const peauDe=(k,ton=0)=>{const L=traits.peau,q=clamp(Number.isFinite(k)?k:4,0,L.length-1),i=min(L.length-2,floor(q)),c=mixColor(L[i],L[i+1],q-i);return ton?mixColor(c,ton>0?0xe8a23c:0xe05a78,abs(ton)*.2):c}
 const clair=c=>{const o=new T.Color(c);return .2126*o.r+.7152*o.g+.0722*o.b}
 // Le sang sous la peau : franc sur une peau claire, plus profond sur une peau foncée.
 const sangDe=c=>mixColor(c,clair(c)>.16?0xe0503c:0x8a2418,clair(c)>.16?.86:.8),levreDe=c=>clair(c)>.2?mixColor(mixColor(c,0xb0403c,.66),0x8a2420,.12):mixColor(mixColor(c,0xa8403a,.56),0x3a0c0c,.12)
 const lumiere=`
  vec3 rebond;vec4 brille;float devant; // rebond : de combien la lumière passe derrière l'arête, par couleur ; brille : force et finesse de deux reflets ; devant : 1 sur la face
  void RE_Direct_Chair(const in IncidentLight L9,const in vec3 P9,const in vec3 N9,const in vec3 V9,const in vec3 C9,const in BlinnPhongMaterial m9,inout ReflectedLight o9){
   // Une lampe qui vient de derrière la tête n'éclaire ni la lèvre ni le bout du nez : le crâne la cache.
   float cache9=1.-devant*smoothstep(-.02,.42,dot(L9.direction,vDos)),l=dot(N9,L9.direction);vec3 d=clamp((l+rebond)/(1.+rebond),0.,1.);o9.directDiffuse+=L9.color*d*d*cache9*BRDF_Lambert(m9.diffuseColor);
   float h=saturate(dot(N9,normalize(L9.direction+V9)));o9.directSpecular+=L9.color*(pow(h,brille.y)*brille.x+pow(h,brille.w)*brille.z)*smoothstep(-.05,.25,l)*cache9;}
  #undef RE_Direct
  #define RE_Direct RE_Direct_Chair
  #undef FACE14`
 // La peau du corps répond à la lumière comme celle du visage : mêmes nombres (tests/corps.test.js y veille), sans elle le torse paraissait plus clair et plus jaune que la tête.
 // Deux retenues, parce qu'un torse est large et tourné vers le ciel quand la joue ne l'est pas : le reflet, qui s’y étalait et le blanchissait, tombe à .4 ; et la lumière reçue
 // plafonne en douceur à partir de 1 (e9), sans changer de teinte. Sinon le rouge sature avant le vert, et une peau claire vire au jaune en plein soleil. La joue contre le haut du torse,
 // à l'image : moins de 12 par couleur, pour les trois peaux.
 // 1.24 : la finesse moyenne d'une tête (chair.w vers .3). s : le programme à compléter. quand : ce qui est de la peau, si la matière porte aussi autre chose. creux : l'ombre des plis, de 1 (dégagé) à 0. rouge : où le sang affleure. suite : ce qui mouille ou ternit.
 const eclairer=(s,{quand='',creux='1.',rouge='',suite=''}={})=>{
  const a9='const in IncidentLight L9,const in vec3 P9,const in vec3 N9,const in vec3 V9,const in vec3 C9,const in BlinnPhongMaterial m9,inout ReflectedLight o9'
  s.fragmentShader=s.fragmentShader.replace('#include <lights_phong_pars_fragment>','#include <lights_phong_pars_fragment>\n  const vec3 vDos=vec3(0.,0.,1.);bool peau9=true;float creux9=1.,frange9=.3;'+lumiere+(quand?`
  void RE_Direct_Peau(${a9}){if(peau9)RE_Direct_Chair(L9,P9,N9,V9,C9,m9,o9);else RE_Direct_BlinnPhong(L9,P9,N9,V9,C9,m9,o9);}
  #undef RE_Direct
  #define RE_Direct RE_Direct_Peau
  #undef FACE14`:''))
   .replace('#include <color_fragment>','#include <color_fragment>\n'+(rouge?`{float z9=${rouge};vec3 b9=diffuseColor.rgb;diffuseColor.rgb=mix(b9,dot(b9,vec3(.2126,.7152,.0722))>.16?mix(b9,vec3(.745,.080,.045),.86):mix(b9,vec3(.254,.018,.009),.80),z9*.5);}`:''))
   .replace('#include <lights_phong_fragment>',`#include <lights_phong_fragment>
    peau9=${quand||'true'};devant=0.;rebond=vec3(.42,.2,.12)*1.24;brille=vec4(.026,14.,.014,60.);brille.xz*=.4;creux9=${creux};${suite}`)
   .replace('#include <aomap_fragment>',`if(peau9){
    reflectedLight.indirectDiffuse=reflectedLight.indirectDiffuse*(.5+.5*creux9)+.12*creux9*diffuseColor.rgb*clamp(dot(reflectedLight.indirectDiffuse,vec3(2.2)),.45,1.);
    float e9=(reflectedLight.directDiffuse.r+reflectedLight.indirectDiffuse.r)/max(diffuseColor.r,.004);if(e9>1.){e9=(1.+.25*(1.-exp((1.-e9)*4.)))/e9;reflectedLight.directDiffuse*=e9;reflectedLight.indirectDiffuse*=e9;}
    float f9=1.-saturate(dot(normal,normalize(vViewPosition)));vec3 ciel9=mix(vec3(.55,.44,.40),vec3(.60,.66,.86),.5+.5*dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz));reflectedLight.indirectSpecular+=pow(f9,3.2)*frange9*ciel9*diffuseColor.rgb*1.2;}`)}
 // La mâchoire qui s'ouvre et la joue qui monte : le même calcul que mines.suitMachoire. À mettre dans toute matière posée sur la peau (barbes).
 const mouvement=`uniform vec4 uVie; // mâchoire, joues, hauteur de la bouche
  vec3 bouge(vec3 p){float k=(1.-smoothstep(uVie.z-.034,uVie.z+.004,p.y))*(1.-smoothstep(-.06,.07,p.z))*smoothstep(-.4,-.3,p.y)*uVie.x;p.y-=k;p.z+=.3*k;
   vec2 j=vec2(abs(p.x)-.128,p.y+.08);float q=exp(-dot(j,j)/.0032)*step(p.z,0.)*uVie.y;return p+q*vec3(sign(p.x)*.005,.011,-.005);}`
 const vide=()=>{const t=new T.DataTexture(new Uint8Array(4),1,1);t.needsUpdate=true;return t}
 let blanc=null
 const page=()=>blanc??=vide()
 function matiere(){
  const u={uPeau:{value:new T.Color(0xf0bd8c)},uSang:{value:new T.Color(0xe0604a)},uLevre:{value:new T.Vector4(.7,.3,.25,.6)},uPoil:{value:new T.Color(0x4a2c18)},uIris:{value:[new T.Color(0x8a5420),new T.Color(0x8a5420)]},
   uRegard:{value:new T.Vector4(0,0,.5,.42)},uPupille:{value:new T.Vector4()},uOuvre:{value:[V(.06,-.05,0),V(.06,-.05,0)]},uTrou:{value:new T.Vector4(0,-.14,.05,0)},uTrou2:{value:new T.Vector4()},uVie:{value:new T.Vector4(0,0,-.14,0)},
   uFard:{value:blanc??=vide()},uRelief:{value:blanc},uGrain:{value:new T.Vector4(.006,0,0,1)},...ecorche.uniformes(blanc)} // relief en mètres, sueur, veines, éclat des yeux ; puis les coups (ecorche.js)
  const m=new T.MeshPhongMaterial({color:0xffffff,specular:0,shininess:20});m.customProgramCacheKey=()=>'visage';m.userData.u=u
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,u)
   s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
    attribute vec4 chair;attribute vec3 fard;varying vec4 vChair;varying vec3 vFard,vTete,vDos;varying vec2 vToile;${mouvement}${ecorche.sommet}`)
   .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
    vec3 enfle9=vec3(0.);vGonfle=vec2(0.);if(chair.x<.5||chair.x>1.6&&chair.x<2.5||chair.x>3.6&&chair.x<6.6)enfle9=enfler(position,clamp(1.-fract(chair.x+.001)*3.4,0.,1.),objectNormal);`)
   .replace('#include <begin_vertex>',`vec3 transformed=position;vChair=chair;vFard=fard;
    {vec3 d=normalize(position-vec3(0.,-.02,.01));float a=acos(clamp(-d.z,-1.,1.)),r=max(length(d.xy),1e-5);vToile=.5+.5*d.xy/r*a/${etendue};}
    if(chair.x<.5)transformed=bouge(transformed);else if(uSouffle!=0.&&chair.x>1.6&&chair.x<5.5&&(chair.x<3.5||chair.x>4.5))transformed.y-=uSouffle*suivre(position,chair.x);vTete=transformed;transformed+=enfle9;
    // Le souffle : les narines s'ouvrent, les joues se gonflent quand on expire.
    if(chair.x<.5&&position.z<-.05){vec2 n9=vec2(abs(position.x)-.026,position.y-uVie.w),j9=vec2(abs(position.x)-.118,position.y+.128);transformed.x+=sign(position.x)*uMal.z*.0065*exp(-dot(n9,n9)/.00042);transformed+=vec3(sign(position.x)*.55,0.,-.7)*uMal.w*.011*exp(-dot(j9,j9)/.0030);}vDos=normalize(normalMatrix*vec3(0.,0.,1.));`)
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
    varying vec4 vChair;varying vec3 vFard,vTete,vDos;varying vec2 vToile;uniform vec3 uPeau,uSang,uPoil,uIris[2],uOuvre[2];uniform vec4 uLevre,uRegard,uPupille,uTrou,uTrou2,uGrain;uniform float uSouffle;uniform sampler2D uFard,uRelief;
    float relief(vec2 q){vec3 t=texture2D(uRelief,q).rgb;return (t.r-t.g)*uGrain.x;}
    ${ecorche.fragment}
    // La forme de la pupille : 1 ronde, 2 fendue, 3 étoile, 4 losange, 5 croix, 6 anneau, 7 cœur.
    float pupille(vec2 p,float r,float f){
     if(f<1.5)return length(p)-r;if(f<2.5)return length(vec2(p.x*3.1,p.y*.72))-r;if(f<3.5){float a=atan(p.x,p.y),k=cos(floor(.5+a/1.2566)*1.2566-a)*length(p);return mix(length(p),k*1.55,.75)-r*1.12;}
     if(f<4.5)return abs(p.x)*1.5+abs(p.y)-r*1.25;if(f<5.5)return min(max(abs(p.x)*3.,abs(p.y)),max(abs(p.y)*3.,abs(p.x)))-r*1.1;if(f<6.5)return abs(length(p)-r*.98)-r*.2;
     p.y=-p.y*1.05-r*.1;p.x=abs(p.x);return length(vec2(p.x-r*.42,min(p.y+r*.35,0.)+max(p.y+r*.35,0.)*(.55+p.x/r*.62)))-r*.74;}`)
   .replace('#include <lights_phong_pars_fragment>','#include <lights_phong_pars_fragment>'+lumiere)
   .replace('#include <color_fragment>',`
    float genre=floor(vChair.x+.5),mouille=0.,vernis=0.,mat9=0.,creux=1.,frange=.3,plein=.12;devant=1.-smoothstep(-.21,-.13,vTete.z);rebond=vec3(.42,.2,.12)*(1.+.8*vChair.w);brille=vec4(.026,14.,.014,60.);
    // Là où la bouche est ouverte, la peau s'arrête.
    if(genre<.5&&uTrou2.w>.5&&vTete.z<0.){float s=(vTete.x-uTrou.x)/uTrou.z;if(abs(s)<1.){float f=pow(1.-s*s,.56),y=vTete.y-uTrou.y-uTrou2.x*.021*(s*s-.3)-uTrou2.y*.0105*s;if(y<uTrou.w*f&&y>-(uTrou2.z+uSouffle)*f)discard;}}
    if(genre<.5||genre>4.5&&genre<5.5){
     creux=vChair.y;vec3 c=mix(uPeau,uSang,vChair.z*.5);if(genre<.5)c*=vFard;c*=mix(vec3(.72,.54,.49),vec3(1.),pow(creux,.9));
     if(genre>4.5){c=mix(c,uLevre.rgb,vFard.x*uLevre.a);c*=1.-(1.-vFard.z)*vec3(.86,.97,.97);brille=vec4(.03,16.,.035+.06*vFard.y,46.);frange=.08;}
     vec4 q=texture2D(uFard,vToile);if(genre>4.5)q*=1.-.45*vFard.x;c=pow(max(pow(c,vec3(.4545))*(1.-q.a)+q.rgb,0.),vec3(2.2));mouille=max(texture2D(uRelief,vToile).b*(genre>4.5?.6:1.),uGrain.y*(.35+.65*vChair.z)*.5);
     // La peau tendue sur une enflure rougit et luit ; son pied fait une ombre.
     c=mix(c,c*vec3(1.02,.74,.72),min(1.,vGonfle.y)*.55*uCoup.y);{float p9=min(1.,vGonfle.x)*smoothstep(.06,-.10,vTete.z);c*=1.-.24*p9*vec3(.70,1.,1.);creux*=1.-.28*p9;}if(genre<.5)brille.x+=.007*min(1.,vGonfle.y);else brille.xz*=1.-.55*min(1.,vGonfle.y); // une paupière gonflée, un bleu : le reflet s'y étale et s'éteint
     if(uCoup.x>.5)c=meurtrir(c,lieuCoup(vToile),mouille,vernis,mat9);
     brille.x+=mouille*.11;brille.z+=mouille*.34;brille.w+=mouille*70.;brille.xz*=1.-.8*mat9;frange*=1.-.6*mat9;brille=mix(brille,vec4(.012,30.,.46,190.),vernis);frange*=1.-.7*vernis;diffuseColor.rgb=c;
    }else if(genre<1.5){
     // L'œil. vFard : place sur le globe et côté.
     int k=vFard.z>0.?0:1;float ir=uRegard.z;vec2 g=vec2(uRegard.x*(k==0?1.:-1.)-.05,uRegard.y),p=vFard.xy-g;float d=length(p),h=atan(p.y,p.x);vec3 I=k==0?uIris[0]:uIris[1];float mort=k==0?uPupille.y:uPupille.z;
     vec3 o=mix(vec3(.93,.9,.86),vec3(.62,.55,.56),smoothstep(.35,.8,length(vFard.xy)));float mal=k==0?uMal.x:uMal.y,v=max(uGrain.z,mal);
     if(v>.01){float n=sin(h*9.+sin(d*31.)*1.3)*sin(h*17.+d*23.);o=mix(o,vec3(.78,.16,.13),v*smoothstep(.62,.95,n)*smoothstep(ir*1.02,ir*1.9,d));o=mix(o,vec3(.92,.5,.44),v*.42);
      // Un vaisseau a cédé : une tache rouge vif gagne le blanc de l'œil, du côté de la tempe.
      if(mal>.5){float b9=sin(h*5.)*.03+sin(h*13.+1.)*.015;o=mix(o,vec3(.60,.035,.03),smoothstep(.02,.16,vFard.x-.42+.50*mal+b9)*smoothstep(ir*.98,ir*1.12,d)*min(1.,(mal-.5)*3.));}}
     float fil=.5+.5*sin(h*23.+3.*sin(h*7.));vec3 c=mix(I*.42,min(I*1.55+.05,1.),clamp(.5-.62*p.y/ir,0.,1.)*(.8+.2*fil));c=mix(c,I*.22,smoothstep(.76,.98,d/ir));c=mix(c,mix(I*1.3+.06,I,.4),smoothstep(.62,.5,d/ir)*smoothstep(.4,.52,d/ir)*.5);
     float q=pupille(vec2(k==0?p.x:-p.x,p.y)/ir,uRegard.w,uPupille.x),aa=max(fwidth(q),.02);if(uPupille.x>.5)c=mix(c,uPupille.x>5.5&&uPupille.x<6.5?vec3(.012,.008,.012):vec3(.012,.008,.012),1.-smoothstep(-aa,aa,q));
     c=mix(c,vec3(.74,.78,.80)*(.9+.1*fil),mort*.86);float bord=max(fwidth(d),.012);o=mix(o,c,1.-smoothstep(ir-bord,ir+bord*.5,d));
     vec3 w=k==0?uOuvre[0]:uOuvre[1];o*=1.-.6*smoothstep(w.x-.3,w.x+.03,vFard.y-w.z*vFard.x);
     rebond=vec3(.5,.42,.4);brille=vec4(0.,1.,.35,220.);frange=.12;plein=.2;diffuseColor.rgb=o;
     float e1=1.-smoothstep(.25,.31,length(vec2(p.x+(k==0?-.3:.3)*ir*sign(1.),(p.y-.38*ir)/1.15)/ir)),e2=1.-smoothstep(.1,.15,length(p-vec2((k==0?-.36:.36),-.42)*ir)/ir);e1*=1.-.5*mort;
     diffuseColor.rgb*=1.-.92*e1;totalEmissiveRadiance+=vec3(1.,.98,.95)*(.95*e1+.42*e2)*uGrain.w;
    }else if(genre<2.5){creux=vChair.y;diffuseColor.rgb=vFard;rebond=vec3(.5,.3,.3)*creux;brille=vec4(.05*creux,30.,.15*creux*creux,120.);plein=.14*creux;}
    else if(genre<3.5){creux=vChair.y;diffuseColor.rgb=vFard*(.45+.55*creux);rebond=vec3(.3,.25,.2);brille=vec4(.03,20.,.3,150.);plein=.16;}
    else if(genre<4.5){creux=vChair.y;diffuseColor.rgb=uPoil*vFard;
     // Le sourcil boit ce qui coule dessus.
     if(uCoup.x>.5){vec4 q=texture2D(uPlaies,lieuCoup(vToile));float s=smoothstep(.10,.42,max(q.r,q.g)),w=q.r/max(q.r+q.g,.01);diffuseColor.rgb=mix(diffuseColor.rgb,mix(uSangs[3],uSangs[1],w)*(.6+.4*vFard.x),s*.62);vernis=s*w;mouille=.35*uCoup.z;}rebond=vec3(.2);brille=vec4(.02,14.,.02+.10*mouille+.14*vernis,60.+90.*vernis);frange=.5;}
    else if(genre<6.5){diffuseColor.rgb=vFard;brille=vec4(.03,18.,.05,80.);frange=.4;}
    else{diffuseColor.rgb=vFard;rebond=vec3(.15);brille=vec4(.16,14.,.8,120.);frange=1.2;plein=.22;}`)
   .replace('#include <normal_fragment_maps>',`
    if(genre<.5||genre>4.5&&genre<5.5){vec2 a=dFdx(vToile),b=dFdy(vToile);float h0=relief(vToile),hx=relief(vToile+a)-h0,hy=relief(vToile+b)-h0;
     if(abs(hx)+abs(hy)>1e-7){vec3 X=dFdx(-vViewPosition),Y=dFdy(-vViewPosition),A=cross(Y,normal),B=cross(normal,X);float D=dot(X,A);normal=normalize(abs(D)*normal-sign(D)*(hx*A+hy*B)*1.5);}}
    ${ecorche.normale}`)
   .replace('#include <aomap_fragment>',`
    reflectedLight.indirectDiffuse=reflectedLight.indirectDiffuse*(.5+.5*creux)+plein*creux*diffuseColor.rgb*clamp(dot(reflectedLight.indirectDiffuse,vec3(2.2)),.45,1.);
    {float f=1.-saturate(dot(normal,normalize(vViewPosition)));vec3 ciel9=mix(vec3(.55,.44,.40),vec3(.60,.66,.86),.5+.5*dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz));reflectedLight.indirectSpecular+=pow(f,3.2)*frange*ciel9*diffuseColor.rgb*1.2;
     // Le sang frais et la sueur renvoient le ciel et le sol, comme un vernis.
     if(max(mouille,vernis)>.03&&genre!=1.){vec3 r=reflect(-normalize(vViewPosition),normal);float y=dot(r,(viewMatrix*vec4(0.,1.,0.,0.)).xyz);reflectedLight.indirectSpecular+=mix(vec3(.09,.06,.045),vec3(.50,.50,.54),smoothstep(-.1,.6,y))*(max(mouille*.030,vernis*.009)+.20*pow(f,3.5)*max(mouille,vernis));}
     // La cornée renvoie le ciel et le sol.
     if(genre>.5&&genre<1.5){vec3 r=reflect(-normalize(vViewPosition),normal);float y=dot(r,(viewMatrix*vec4(0.,1.,0.,0.)).xyz);reflectedLight.indirectSpecular+=mix(vec3(.10,.07,.05),vec3(.42,.52,.70),smoothstep(-.15,.55,y))*(.05+.5*pow(f,3.));}}`)
  }
  return {m,u}
 }
 // Les marques du corps : une seconde peau, transparente, posée sur le torse sculpté et juste au-dessus des bleus du combat (plaies.js) ; le devant et le dos se lisent dans les deux moitiés de l'image.
 function matiereCorps(){
  const u={uFard:{value:page()},uRelief:{value:page()},uCadre:{value:new T.Vector2(-.1,.84)}},m=new T.MeshPhongMaterial({color:0xffffff,specular:0x33221c,shininess:20,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});m.customProgramCacheKey=()=>'corps-marques';m.userData.u=u
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vCorps;varying float vFace;uniform vec2 uCadre;').replace('#include <begin_vertex>','vec3 transformed=position+normal*.0058;vFace=normal.z;vCorps=vec2(clamp(position.x/uCadre.y+.5,.002,.998)*.5,(position.y-uCadre.x)/uCadre.y);')
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vCorps;varying float vFace;uniform sampler2D uFard,uRelief;float relief(vec2 q){vec3 t=texture2D(uRelief,q).rgb;return (t.r-t.g)*.008;}').replace('#include <color_fragment>','vec2 q9=vCorps+vec2(vFace>0.?.5:0.,0.);vec4 q=texture2D(uFard,q9);if(q.a<.004)discard;diffuseColor=vec4(pow(q.rgb/q.a,vec3(2.2)),q.a*smoothstep(.02,.3,abs(vFace)));')
    .replace('#include <normal_fragment_maps>','{vec2 a=dFdx(vCorps),b=dFdy(vCorps);float h0=relief(q9),hx=relief(q9+a)-h0,hy=relief(q9+b)-h0;vec3 X=dFdx(-vViewPosition),Y=dFdy(-vViewPosition),A=cross(Y,normal),B=cross(normal,X);float D=dot(X,A);normal=normalize(abs(D)*normal-sign(D)*(hx*A+hy*B)*1.5);}');eclairer(s)}
  return {m,u}
 }
 return {matiereCorps,eclairer,blanc:page,matiere,peauDe,clair,sangDe,levreDe,mouvement,etendue}
})()
//@@ toile.js
'use strict'
// La toile d'un visage. Tout ce qui se peint à même la peau : taches de rousseur, grains de beauté, rides, fards, peintures de guerre, tatouages et
// cicatrices. Deux images par tête, dessinées au trait : la couleur, et le relief (rouge monte, vert creuse, bleu mouille). Elles suivent la forme de
// la tête, quelle qu'elle soit : chaque dessin se donne en mètres sur la peau, depuis des repères (œil, nez, bouche), et se plie dessus.
const toile=(()=>{
 const {acos,floor,round}=Math,{lisse,O}=tetes,K={}
 const css=(c,a=1)=>'rgba('+(c>>16&255)+','+(c>>8&255)+','+(c&255)+','+a+')',melange=(a,b,k)=>{const q=n=>round(mix(a>>n&255,b>>n&255,k));return q(16)<<16|q(8)<<8|q(0)}
 const de=graine=>{let s=(abs(round(graine))+3)*48271%2147483647||7;return (x=0,y=1)=>x+(y-x)*((s=s*16807%2147483647)/2147483647)}
 // Une image ne part vers la carte graphique qu'une fois finie : si l'on repeint avant son départ, elle attend le dernier trait.
 const tenir=x=>{x.onUpdate=()=>{x.envoyee=x.version};return x},retenir=x=>{if(x)x.version=x.envoyee||0}
 class Toile{
  constructor(n){
   this.n=n;const C=(k)=>{const c=document.createElement('canvas');c.width=c.height=k;return c};this.cf=C(n);this.cr=C(n/2);this.f=this.cf.getContext('2d');this.r=this.cr.getContext('2d')
   if(typeof T==='object'&&T.CanvasTexture){const X=c=>{const x=new T.CanvasTexture(c);x.premultiplyAlpha=true;x.anisotropy=4;return tenir(x)};this.tf=X(this.cf);this.tr=X(this.cr)}
  }
  // S : la peau vue de face (tetes.devant) ; R : les repères du visage.
  ouvrir(S,R){retenir(this.tf);retenir(this.tr);this.S=S;Object.assign(this,R);const {f,r,n}=this;f.setTransform(1,0,0,1,0,0);f.globalCompositeOperation='source-over';f.clearRect(0,0,n,n);r.setTransform(1,0,0,1,0,0);r.globalCompositeOperation='source-over';r.fillStyle='#000';r.fillRect(0,0,n/2,n/2);r.globalCompositeOperation='lighter';f.lineJoin=f.lineCap='round';this.vide=true;return this}
  fermer(){if(this.tf){this.tf.needsUpdate=true;this.tr.needsUpdate=true}return this}
  sens(a,b,c){const L=hypot(a,b,c)||1,t=acos(clamp(-c/L,-1,1)),r=hypot(a,b)||1e-6,k=.5*t/teint.etendue/r;return [this.n*(.5+a*k),this.n*(.5-b*k)]}
  px(x,y){const q=this.S(x,y);return this.sens(q[0]-O[0],q[1]-O[1],q[2]-O[2])}
  tour(h,e){return this.sens(cos(e)*sin(h),sin(e),-cos(e)*cos(h))} // par les angles, pour le crâne et les tempes
  get metre(){return this.n*.5/teint.etendue/.262}
  // Une courbe souple qui passe par des points de la peau.
  courbe(P,n=9){const L=[],k=P.length;for(let i=0;i<k-1;i++){const A=P[max(0,i-1)],B=P[i],C=P[i+1],D=P[min(k-1,i+2)];for(let j=i?1:0;j<=n;j++){const t=j/n,q=d=>.5*(2*B[d]+(C[d]-A[d])*t+(2*A[d]-5*B[d]+4*C[d]-D[d])*t*t+(3*B[d]-A[d]-3*C[d]+D[d])*t*t*t);L.push([q(0),q(1)])}}return L}
  // Un ruban le long de la courbe : l dit la demi-largeur en mètres, nombre ou fonction de 0 à 1.
  contour(P,l){const L=P.map(q=>this.px(q[0],q[1])),n=L.length,m=this.metre,G=[],D=[];for(let i=0;i<n;i++){const a=L[max(0,i-1)],b=L[min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],q=hypot(dx,dy)||1,w=(typeof l==='function'?l(i/(n-1)):l)*m;G.push([L[i][0]-dy/q*w,L[i][1]+dx/q*w]);D.push([L[i][0]+dy/q*w,L[i][1]-dx/q*w])}return G.concat(D.reverse())}
  poly(g,L,k=1){g.beginPath();L.forEach((q,i)=>i?g.lineTo(q[0]*k,q[1]*k):g.moveTo(q[0]*k,q[1]*k));g.closePath();g.fill()}
  ruban(P,l,c,a=1){this.f.fillStyle=css(c,a);this.poly(this.f,this.contour(P,l))}
  // Le relief d'un ruban, en trois couches pour des bords doux. haut, creux, mouille de 0 à 1.
  relief(P,l,haut,creux=0,mouille=0,couches=3){const g=this.r;for(let i=0;i<couches;i++){const k=1-i/couches;g.fillStyle='rgb('+round(255*haut/couches)+','+round(255*creux/couches)+','+round(255*mouille/couches)+')';this.poly(g,this.contour(P,typeof l==='function'?u=>l(u)*k:l*k),.5)}}
  // Une forme pleine, donnée par son contour sur la peau.
  aplat(P,c,a=1){this.f.fillStyle=css(c,a);this.poly(this.f,P.map(q=>this.px(q[0],q[1])))}
  // Un ovale fondu. tons : [place, couleur, force]…
  tache(x,y,rx,ry,tons,rz=0){const f=this.f,[X,Y]=this.px(x,y),m=this.metre;f.save();f.translate(X,Y);f.rotate(-rz);f.scale(rx*m,ry*m);const g=f.createRadialGradient(0,0,0,0,0,1);for(const [p,c,a] of tons)g.addColorStop(p,css(c,a));f.fillStyle=g;f.fillRect(-1,-1,2,2);f.restore()}
  bosse(x,y,rx,ry,haut,creux=0,mouille=0,rz=0){const f=this.r,[X,Y]=this.px(x,y),m=this.metre*.5;f.save();f.translate(X*.5,Y*.5);f.rotate(-rz);f.scale(rx*m,ry*m);const g=f.createRadialGradient(0,0,0,0,0,1),q=k=>'rgb('+round(255*haut*k)+','+round(255*creux*k)+','+round(255*mouille*k)+')';g.addColorStop(0,q(1));g.addColorStop(.45,q(.72));g.addColorStop(.8,q(.16));g.addColorStop(1,q(0));f.fillStyle=g;f.fillRect(-1,-1,2,2);f.restore()}
  point(x,y,r,c,a=1){const f=this.f,[X,Y]=this.px(x,y);f.fillStyle=css(c,a);f.beginPath();f.arc(X,Y,r*this.metre,0,tau);f.fill()}
 }
 // ---- Les repères d'une tête : tout dessin s'y accroche ------------------------------------------------
 K.reperes=g=>({ex:g.oeil[0],ey:g.oeil[1],ew:g.o.w,eh:g.o.h,eb:g.o.b,ny:g.np[0],nz:g.np[1],my:min(-.14,g.np[0]-.076),sy:g.oeil[1]+.1})
 // ---- Taches, grains, rides ------------------------------------------------------------------------------
 K.taches={non:'Aucune',legeres:'Quelques-unes',rousseur:'De rousseur',constellation:'Partout'}
 const semer=(t,n,x0,x1,y0,y1,r0,r1,c,a,g)=>{const r=de(g);for(let i=0;i<n;i++){const x=r(x0,x1),y=r(y0,y1),q=r();if(abs(x)<.02&&y<t.ny+.02&&y>t.ny-.03)continue;t.tache(x,y,mix(r0,r1,q*q),mix(r0,r1,q*q)*r(.75,1.1),[[0,c,a*r(.6,1)],[.55,c,a*.7],[1,c,0]],r(0,3))}}
 K.peindreTaches=(t,k,peau)=>{const c=melange(peau,0x7a3212,teint.clair(peau)>.12?.62:.8);if(k==='legeres'){semer(t,26,-.165,.165,t.ey-.105,t.ey-.055,.0035,.0062,c,.6,11);return}if(k==='rousseur'||k==='constellation'){semer(t,64,-.19,.19,t.ey-.115,t.ey-.04,.0032,.0072,c,.72,5);semer(t,16,-.05,.05,t.ny-.02,t.ny+.05,.003,.0055,c,.6,17)}if(k==='constellation'){semer(t,60,-.2,.2,-.21,.17,.003,.0068,c,.62,29)}}
 K.grains={non:'Aucun',joue:'Sur la joue',levre:'Près de la lèvre',oeil:'Sous l’œil',menton:'Au menton',trois:'Trois grains'}
 const grain=(t,x,y,r=.0062)=>{t.tache(x,y,r*1.5,r*1.5,[[0,0x24120e,.95],[.5,0x2e1812,.9],[.8,0x4a2a1c,.35],[1,0x4a2a1c,0]]);t.bosse(x,y,r*1.5,r*1.5,.5)}
 K.peindreGrain=(t,k,c)=>{const G={joue:[[.132,t.ey-.125]],levre:[[.062,t.my+.03]],oeil:[[t.ex+.012,t.ey-t.eb-.028]],menton:[[.034,t.my-.052]],trois:[[.15,t.ey-.09],[.122,t.ey-.128],[.166,t.ey-.135]]}[k];for(const [x,y] of G||[])grain(t,x*c,y,k==='trois'?.005:.0065)}
 K.rides={non:'Aucune',legeres:'Légères',marquees:'Marquées',burinees:'Burinées'}
 K.peindreRides=(t,k,peau)=>{const n={legeres:1,marquees:2,burinees:3}[k]||0;if(!n)return;const c=melange(peau,0x5a2418,.55),a=.2+.13*n,ride=(P,l,f=1)=>{const L=t.courbe(P),w=u=>l*sin(PI*clamp(u,.04,.96));t.ruban(L,u=>w(u)*.8,c,a*f);t.relief(L,u=>w(u)*1.5,0,.34*n/3*f+.08);const M=L.map(([x,y])=>[x,y-l*1.7]);t.relief(M,u=>w(u)*1.4,.2*n/3*f)}
  for(const c9 of [-1,1]){const m=P=>P.map(([x,y])=>[x*c9,y]);ride(m([[.052,t.ny-.01],[.082,t.ny-.05],[.09,t.my-.004]]),.0034) // du nez à la bouche
   const E=t.ex+t.ew;for(let i=0;i<n;i++)ride(m([[E+.022,t.ey+.012-.016*i],[E+.05,t.ey+.022-.03*i]]),.0026,.9);ride(m([[t.ex-.03,t.ey-t.eb-.024],[t.ex+.008,t.ey-t.eb-.032],[t.ex+.042,t.ey-t.eb-.022]]),.0026,.8);if(n>2)ride(m([[.108,t.ny-.06],[.128,t.my-.01],[.12,t.my-.05]]),.003,.7);if(n>1)ride(m([[.012,t.sy-.012],[.016,t.sy+.022]]),.0028,.9)}
  for(let i=0;i<n;i++)ride([[-.09+.008*i,t.sy+.045+.026*i],[-.03,t.sy+.052+.026*i],[.03,t.sy+.05+.026*i],[.09-.008*i,t.sy+.044+.026*i]],.003,.9)}
 // ---- Le fard ---------------------------------------------------------------------------------------------
 K.fards={non:'Aucun',khol:'Khôl',ombre:'Ombre à paupières',charbon:'Charbon',trait:'Trait d’aile',joues:'Joues poudrées',larme:'Larme peinte',mouches:'Paillettes'}
 K.peindreFard=(t,k,col)=>{for(const c of [-1,1]){const x=t.ex*c,y=t.ey,w=t.ew,h=t.eh,b=t.eb
  const anneau=(l,co,a,ep)=>{const P=[];for(let i=0;i<=26;i++){const q=tau*i/26;P.push([x+(w+l)*sin(q),y+(q<PI/2||q>PI*1.5?(h+l):(b+l))*cos(q)])}t.ruban(P,ep,co,a)}
  if(k==='khol'){anneau(.002,col,.92,.0075);t.aplat(t.courbe([[x+c*w*.8,y-.004],[x+c*(w+.034),y+.008],[x+c*(w+.004),y+.024]],5),col,.9)}
  if(k==='ombre'){t.tache(x+c*.006,y+h*.55,w+.034,h*.95,[[0,col,.8],[.62,col,.7],[1,col,0]])}
  if(k==='charbon'){t.tache(x,y,w+.05,h+.045,[[0,col,.95],[.6,col,.88],[.78,col,.45],[1,col,0]]);for(const q of [-.022,.006,.03])t.ruban(t.courbe([[x+c*q,y-b*.8],[x+c*(q+.002),y-b-.03],[x+c*q*1.1,y-b-.052-.02*abs(q)*30]]),u=>.0042*(1-u*.8),col,.6)}
  if(k==='trait')t.aplat(t.courbe([[x-c*w*.2,y+h+.001],[x+c*w*.7,y+h*.72],[x+c*(w+.052),y+h*.62],[x+c*(w+.012),y+h*.2],[x+c*w*.86,y+h*.5],[x+c*w*.3,y+h*.92]],6),col,.95)
  if(k==='joues')t.tache(.142*c,y-.088,.062,.046,[[0,col,.62],[.5,col,.45],[1,col,0]],-.3*c)
  if(k==='mouches'){const r=de(3);for(let i=0;i<15;i++){const q=r(-.5,1.9),l=r(.012,.04),X=x+c*(w+l)*sin(q),Y=y-(b+l)*cos(q)*.95;t.point(X,Y,r(.002,.0046),i%3?col:melange(col,0xffffff,.6),.95);t.bosse(X,Y,.004,.004,.3,0,.9)}}}
  if(k==='larme'){const x=t.ex,y=t.ey-t.eb-.022,P=[[x,y],[x+.009,y-.022],[x+.0085,y-.034],[x,y-.041],[x-.0085,y-.034],[x-.009,y-.022]];t.aplat(t.courbe([...P,P[0]],5),col,.95);t.point(x-.003,y-.031,.0024,0xffffff,.8)}}
 // ---- Les peintures de guerre --------------------------------------------------------------------------------
 // d dessine ; col la couleur, enc une encre plus sombre, cl un ton clair ; q le hasard, toujours le même. La main se voit : bords irréguliers, manque de matière.
 K.peintures={
  non:{nom:'Aucune'},
  barres:{nom:'Deux barres',d(t,col){for(const c of [-1,1])for(const [y,l] of [[-.062,.082],[-.098,.066]])t.brosse([[c*.092,t.ey+y+.004],[c*(.092+l),t.ey+y+.014]],.0125,col)}},
  bandeau:{nom:'Bandeau',d(t,col){t.brosse([[-.225,t.ey+.012],[-.1,t.ey-.002],[0,t.ey+.008],[.1,t.ey-.002],[.225,t.ey+.012]],.047,col)}},
  larmes:{nom:'Coulées',d(t,col){for(const c of [-1,1])for(const [x,l] of [[-.03,.075],[0,.125],[.03,.09]])t.brosse([[c*(t.ex+x),t.ey-t.eb*.6],[c*(t.ex+x*1.12),t.ey-t.eb-l]],u=>.0088*(1-.55*u),col)}},
  griffes:{nom:'Griffes',d(t,col){for(const c of [-1,1])for(let i=0;i<3;i++)t.brosse([[c*(.2-.012*i),t.ey-.03-.034*i],[c*(.14-.012*i),t.ey-.062-.034*i],[c*(.07+.004*i),t.ey-.078-.032*i]],u=>.0105*sin(PI*clamp(u*.92+.06,.05,.97)),col)}},
  moitie:{nom:'Moitié',d(t,col){const P=[];for(let y=.235;y>-.29;y-=.025)P.push([.004*sin(y*60),y]);{const f=t.f,B=P.map(([x,y])=>t.px(x,y));for(let i=0;i<=10;i++)B.push(t.tour(mix(.2,1.5,i/10),-1.15+.1*i*.3));for(let i=0;i<=8;i++)B.push(t.tour(1.5,mix(-.85,1.0,i/8)));B.push(t.tour(1.2,1.25),t.tour(.6,1.3),t.tour(.1,1.2));f.fillStyle=css(col,.9);t.poly(f,B)};t.brosse(P.map(([x,y])=>[x+.002,y]),.004,melange(col,0,.35))}},
  croix:{nom:'La croix',d(t,col){t.brosse([[0,.215],[0,t.ny+.02],[0,t.ny-.02],[0,-.245]],.0215,col);t.brosse([[-.21,t.ey+.035],[-.08,t.ey+.055],[0,t.ey+.058],[.08,t.ey+.055],[.21,t.ey+.035]],.0215,col)}},
  crane:{nom:'Tête de mort',d(t,col,enc){t.aplat(t.courbe([[-.216,.06],[-.17,.175],[0,.228],[.17,.175],[.216,.06],[.214,-.05],[.186,-.12],[.128,-.215],[0,-.25],[-.128,-.215],[-.186,-.12],[-.214,-.05],[-.216,.06]],7),col,.93);const n=0x17120f
   for(const c of [-1,1]){t.tache(c*t.ex,t.ey,t.ew+.034,t.eh+.03,[[0,n,1],[.78,n,.98],[1,n,0]]);t.tache(c*.158,-.108,.026,.052,[[0,n,.85],[.6,n,.7],[1,n,0]],c*-.55);t.aplat(t.courbe([[c*.003,t.ny+.018],[c*.021,t.ny-.012],[c*.018,t.ny-.03],[c*.004,t.ny-.016],[c*.003,t.ny+.018]],5),n,.95)}
   t.ruban(t.courbe([[-.105,t.my+.012],[0,t.my],[.105,t.my+.012]]),.0032,n,.95);for(let i=-6;i<7;i++){const x=i*.0155,y=t.my+.012*(x/.105)**2;t.ruban([[x,y+.021-abs(i)*.0012],[x,y-.021+abs(i)*.0012]],u=>.0022*sin(PI*clamp(u,.1,.9)),n,.9)}}},
  tigre:{nom:'Tigre',d(t,col){for(const c of [-1,1]){for(const [a,b,e,l] of [[[.225,.03],[.18,.012],[.155,.022],.011],[[.226,-.02],[.18,-.045],[.15,-.036],.0125],[[.218,-.075],[.17,-.095],[.135,-.082],.0125],[[.2,-.13],[.15,-.145],[.115,-.128],.011],[[.165,-.19],[.12,-.19],[.09,-.168],.009]])t.brosse([a,b,e].map(([x,y])=>[c*x,y+t.ey]),u=>l*(1-u)**.7,col);for(const [x,h,l] of [[.028,.07,.0085],[.07,.05,.0075],[.108,.035,.0065]])t.brosse([[c*x*1.15,t.sy+.03+h],[c*x,t.sy+.03+h*.4],[c*x*.8,t.sy+.026]],u=>l*(1-u)**.6,col)}}},
  chevrons:{nom:'Chevrons',d(t,col){for(const c of [-1,1])for(let i=0;i<3;i++)t.brosse([[c*(.205-.026*i),t.ey-.05],[c*(.176-.026*i),t.ey-.082],[c*(.205-.026*i),t.ey-.114]],.0062,col);for(let i=0;i<2;i++)t.brosse([[-.04,t.sy+.028+.03*i],[0,t.sy+.008+.03*i],[.04,t.sy+.028+.03*i]],.0062,col)}},
  soleil:{nom:'Soleil',cote:1,d(t,col,enc,c){const x=t.ex*c,y=t.ey,A=t.ew+.017,B=t.eh+.015;for(let i=0;i<16;i++){const q=tau*i/16,l=i%2?.022:.04,s=.075,p=(r,e)=>[x+(A+r)*sin(q+e),y+(B+r)*cos(q+e)];t.aplat([p(.004,-s),p(l,0),p(.004,s)],col,.95)}const P=[];for(let i=0;i<=26;i++){const q=tau*i/26;P.push([x+(A-.004)*sin(q),y+(B-.004)*cos(q)])}t.ruban(P,.0062,col,.95)}},
  loup:{nom:'Le loup',d(t,col){const q=[];for(const c of [1,-1]){const L=[[0,t.ey+.03],[.05,t.ey+t.eh+.022],[t.ex,t.ey+t.eh+.03],[t.ex+t.ew+.025,t.ey+t.eh*.7],[t.ex+t.ew+.055,t.ey+t.eh+.03],[t.ex+t.ew+.03,t.ey],[t.ex+.02,t.ey-t.eb-.026],[.05,t.ey-t.eb-.004],[.026,t.ey-.03],[0,t.ey-.038]].map(([x,y])=>[x*c,y]);q.push(...t.courbe(c>0?L:L.reverse(),6))}t.aplat(q,col,.93)}},
  spirales:{nom:'Spirales',d(t,col){const spi=(x,y,r,n,s,l=.0046)=>{const P=[];for(let i=0;i<=44;i++){const u=i/44,q=s*u*tau*n;P.push([x+r*u*sin(q),y+r*u*cos(q)])}t.ruban(P,u=>l*(.45+.55*u),col,.95)};for(const c of [-1,1]){spi(c*.158,t.ey-.092,.04,2.4,c);t.ruban(t.courbe([[c*.13,t.ey-.13],[c*.085,-.17],[c*.05,-.215]]),u=>.005*(1-.6*u),col,.95)}spi(0,t.sy+.052,.031,2.2,1)}},
  points:{nom:'Perles',d(t,col,enc,c,cl){for(const c of [-1,1]){for(let i=0;i<7;i++){const u=i/6;t.point(c*(t.ex-.05+.112*u),t.sy+.03+.02*sin(PI*u)-.012*u,.0068-.0028*abs(u-.4),i%2?cl:col,.96)}for(let i=0;i<5;i++)t.point(c*(t.ex-.03+.026*i),t.ey-t.eb-.034-.012*sin(PI*i/4),.0056-.0006*i,i%2?cl:col,.96)}for(let i=0;i<4;i++)t.point(0,t.my-.03-.014*i,.0062-.0009*i,i%2?cl:col,.96)}},
  main:{nom:'La main',cote:1,d(t,col,enc,c){const X=x=>x*c,o=[X(.045),t.my-.03];t.brosse([[X(.0),t.my-.062],[X(.055),t.my-.052],[X(.105),t.my-.02]],.042,col);for(const [a,b,l] of [[[.0,-.045],[-.052,.032],.0145],[[.022,-.02],[-.012,.084],.0155],[[.05,.0],[.045,.112],.0155],[[.082,.0],[.098,.096],.0145],[[.112,-.035],[.182,-.006],.0165]])t.brosse([[X(a[0]),o[1]+a[1]+.012],[X(b[0]),o[1]+b[1]]],u=>l*(.86+.2*sin(PI*u))*(1-.25*max(0,u-.8)*5),col)}},
  flammes:{nom:'Flammes',d(t,col,enc,c,cl){for(const [k,co] of [[1,col],[.55,cl]])for(const c of [-1,1]){const P=[[.226,-.2]];const L=[[.232,.02],[.205,-.055],[.19,.0],[.165,-.075],[.143,-.03],[.125,-.115],[.1,-.085],[.09,-.16],[.066,-.15],[.05,-.225]];for(const [x,y] of L)P.push([x,mix(-.23,y,k)]);t.aplat([...t.courbe(P,4),[.05,-.28],[.2,-.28]].map(([x,y])=>[x*c,y]),co,.93)}}},
  serpent:{nom:'Serpent',cote:1,d(t,col,enc,c,cl){const P=t.courbe([[-.13,t.sy+.075],[-.05,t.sy+.05],[.03,t.sy+.078],[.11,t.sy+.045],[.178,t.sy-.0],[.176,t.ey-.055],[.128,t.ey-.082],[.142,t.ey-.13],[.108,t.my-.005]].map(([x,y])=>[x*c,y]),8);t.ruban(P,u=>.0125*lisse(0,.3,u)*(1-.1*u)+.002,enc,.95);t.ruban(P,u=>.0095*lisse(0,.3,u)*(1-.1*u)+.001,col,.96);for(let i=6;i<P.length-5;i+=4)t.point(P[i][0],P[i][1],.0042,cl,.9);const [x,y]=P.at(-1);t.aplat(t.courbe([[x-.012,y+.012],[x-.0165,y-.006],[x,y-.026],[x+.0165,y-.006],[x+.012,y+.012]],5),col,.97);for(const q of [-1,1])t.point(x+q*.0062,y-.006,.0026,0x14100c,1);t.ruban([[x,y-.026],[x,y-.036],[x-.005,y-.043]],.0013,0xc0202a,1);t.ruban([[x,y-.036],[x+.005,y-.043]],.0013,0xc0202a,1)}}}
 // Un coup de pinceau : bords qui tremblent, poils qui laissent voir la peau vers la fin.
 Toile.prototype.brosse=function(P,l,c,a=.94){
  const L=this.courbe(P,P.length>3?6:10),n=L.length,r=de(round(P[0][0]*9e3+P[0][1]*7e3)+77),B=Array.from({length:n},()=>r(.88,1.1)),w=u=>(typeof l==='function'?l(u):l)*B[min(n-1,round(u*(n-1)))]*(typeof l==='function'?1:.62+.38*sin(PI*clamp(u*1.1+.02,.0,1))**.35);this.ruban(L,w,c,a);this.relief(L,u=>w(u)*.96,.16,0,.12,2)
  const f=this.f;f.save();f.globalCompositeOperation='destination-out';const m=this.metre;for(let i=0;i<5;i++){const d=r(-.8,.8),s=r(.35,.8),Q=[];for(let k=floor(n*s);k<n;k++){const q=L[k],o=L[max(0,k-1)],dx=q[0]-o[0],dy=q[1]-o[1],h=hypot(dx,dy)||1,e=w(k/(n-1))*d;Q.push([q[0]-dy/h*e,q[1]+dx/h*e])}if(Q.length>1){f.fillStyle='rgba(0,0,0,'+r(.35,.75)+')';this.poly(f,this.contour(Q,u=>.0011*(.3+u)))}}f.restore()}
 K.peindrePeinture=(t,k,col,cote=1)=>{const o=K.peintures[k];o?.d?.(t,col,melange(col,0x120a0c,.62),cote,melange(col,0xfff2d8,.62))}
 K.Toile=Toile;K.tenir=tenir;K.retenir=retenir;K.css=css;K.melange=melange;K.de=de;return K
})()
//@@ ecorche.js
'use strict'
// L'écorché : la matière des coups au visage. coups.js ne peint que des masques, « où » et « combien » : sang frais, sang sec, entaille ; bleu jeune, bleu vieux,
// terre. Ici, la carte graphique en fait de la chair : le bleu change de teinte selon son épaisseur, le sang est mince au bord et presque noir au creux, il brille
// puis craquelle, une lèvre se relève au bord de l'entaille. Le détail vient d'une petite tuile de grain : il reste net aussi près qu'on regarde. Les enflures
// poussent la peau elle-même (uBosse) : la joue gonfle sous les yeux du joueur, sans rien remodeler. Un visage intact ne coûte rien.
const ecorche=(()=>{
 const {floor,round}=Math,E={etendue:1.5,NB:12},{de,melange:me}=toile // etendue : radians du nez au bord des masques, plus serré que la toile des fards
 // ---- La tuile de grain ------------------------------------------------------------------------------
 // Rouge : nuages. Vert : 0 sur une craquelure, 1 au milieu de l'écaille. Bleu : stries d'une éraflure. Alpha : perles de sueur, les plus grosses d'abord.
 let grain=null,travail=null
 function* moudre(){
  const n=256,D=new Uint8Array(n*n*4),sem=(w,h,g)=>{const r=de(g);return {w,h,L:Float32Array.from({length:w*h},()=>r())}},lit=(s,x,y)=>{const X=x*s.w,Y=y*s.h,i=floor(X),j=floor(Y),a=ease(X-i),b=ease(Y-j),i1=(i+1)%s.w,j1=(j+1)%s.h;return mix(mix(s.L[j*s.w+i],s.L[j*s.w+i1],a),mix(s.L[j1*s.w+i],s.L[j1*s.w+i1],a),b)}
  const O=[[4,.42],[8,.27],[16,.17],[32,.1],[64,.07]].map(([k,f],i)=>[sem(k,k,71+i*13),f]),st=[sem(4,54,311),sem(7,96,331),sem(3,23,353)],K=9,r=de(907),G=Array.from({length:K*K},()=>[r(.12,.88),r(.12,.88)])
  for(let y=0;y<n;y++){if(y%6===5)yield;for(let x=0;x<n;x++){const u=x/n,v=y/n,k=(y*n+x)*4;let q=0;for(const [s,f] of O)q+=f*lit(s,u,v)
   const w=q*.05,X=((u+w)%1)*K,Y=((v+w*.8)%1)*K,i=floor(X),j=floor(Y);let a=9,b=9;for(let J=-1;J<2;J++)for(let I=-1;I<2;I++){const c=G[((j+J+K)%K)*K+(i+I+K)%K],d=hypot(i+I+c[0]-X,j+J+c[1]-Y);if(d<a){b=a;a=d}else if(d<b)b=d}
   D[k]=255*clamp((q-.5)*2.1+.5);D[k+1]=255*clamp((b-a)*2.4);D[k+2]=255*clamp((.5*lit(st[0],u,v)+.3*lit(st[1],u,v)+.2*lit(st[2],u,v)-.5)*2.6+.5)}}
  const p=[],h=de(4241);for(let i=0;i<900&&p.length<130;i++){const R0=mix(.011,.036,h()**2.4),x=h(),y=h();if(p.some(q=>{const dx=abs(q[0]-x),dy=abs(q[1]-y);return hypot(min(dx,1-dx),min(dy,1-dy))<(q[2]+R0)*1.12}))continue;p.push([x,y,R0,.4+.6*h()])}
  for(const [x,y,R0,f] of p){const N=Math.ceil(R0*n)+1,cx=round(x*n),cy=round(y*n);for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){const d=hypot(cx+i-x*n,(cy+j-y*n)*.86)/(R0*n);if(d<1){const k=(((cy+j+n)%n)*n+(cx+i+n)%n)*4+3;D[k]=max(D[k],255*f*sqrt(1-d*d))}}}
  const t=new T.DataTexture(D,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;grain=t
 }
 // Un travail étalé peut être coupé en route par un autre du même nom : la mouture, elle, reprend où elle en était.
 E.preparer=function*(){travail??=moudre();while(!grain){travail.next();yield}}
 E.tuile=()=>{travail??=moudre();while(!grain)travail.next();return grain}
 // ---- Ce que lit la matière d'un visage ------------------------------------------------------------------
 // uCoup : marqué (0 ou 1), fraîcheur du sang, sueur, force des reliefs. uMal : rouge de l'œil droit, de l'œil gauche, narines qui s'ouvrent, joues qui soufflent.
 E.uniformes=vide=>({uPlaies:{value:vide},uHemato:{value:vide},uTuile:{value:vide},uCoup:{value:new T.Vector4(0,1,0,1)},uMal:{value:new T.Vector4()},uSouffle:{value:0},uBleu:{value:Array.from({length:5},()=>new T.Color())},uChair:{value:Array.from({length:4},()=>new T.Color())},uSangs:{value:Array.from({length:4},()=>new T.Color())},uBosse:{value:Array.from({length:E.NB*3},()=>new T.Vector4())}})
 // Les teintes d'un coup sur cette peau-là. Sur une peau foncée, un bleu se lit par le violet et le brun, pas par le jaune. Sang coupé : plus aucun rouge.
 E.teindre=(u,peau,sang)=>{
  const k=ease((teint.clair(peau)-.05)/.3),d=(clair9,fonce,a,b)=>me(peau,me(fonce,clair9,k),mix(b,a,k)),L=[d(sang?0xd63a44:0x9a6aa0,sang?0x98262c:0x6a3c68,.8,.52),d(0x6e2c88,0x55225f,.88,.76),d(0x2b0f3e,0x15071c,.92,.9),d(0xa3983a,0x8a6428,.74,.40),d(0x6a4a2c,0xb6926a,.86,.62)]
  L.forEach((c,i)=>u.uBleu.value[i].set(c));[sang?d(0xdc3c36,0xb83a34,.78,.7):d(0xb48a90,0x9a6a6a,.6,.5),d(0xf7a694,0xc9806e,.62,.5),sang?0xa3141a:d(0xa87a80,0x7a4a4c,.7,.6),sang?0x250307:d(0x6a464c,0x3a1e22,.8,.7)].forEach((c,i)=>u.uChair.value[i].set(c))
  // Sang frais mince et épais, sang sec mince et épais.
  const S=u.uSangs.value;S[0].setRGB(.40,.012,.014);S[1].setRGB(.112,.0018,.0045);S[2].setRGB(.150,.028,.018);S[3].setRGB(.040,.0065,.0055)
 }
 // ---- Les enflures ---------------------------------------------------------------------------------------------
 // Trois vecteurs par bosse : centre et hauteur, rayons inverses et raideur, sens de la poussée. Le même calcul, en JavaScript, pour ce qui coule dessus.
 // Le souffle : la mâchoire monte et descend sans que la bouche soit reposée ; lèvre du bas, dents du bas, langue et gorge suivent ici.
 E.souffle=`uniform vec4 uMal,uTrou;uniform float uSouffle;
  float suivre(vec3 p,float g){if(p.y>uTrou.y+.002)return 0.;float s=clamp((p.x-uTrou.x)/uTrou.z,-1.,1.),b=pow(1.-s*s,.42);return g>4.5?b:g>2.5?min(1.,b*b*1.15):min(1.,(uTrou.y+.002-p.y)*60.)*b*.8;}` // les dents du coin descendent avec la lèvre : plus vite qu'elle, elles perceraient le menton
 E.enflure=`uniform vec4 uBosse[36];
  varying vec2 vGonfle; // le pli au pied d'une bosse, puis la bosse elle-même
  vec3 enfler(vec3 p,float poids,inout vec3 n){ // poids : le bord d'une paupière et le fond de la bouche restent contre l'œil et les dents
  vec3 o=vec3(0.),N=n;
   for(int i=0;i<12;i++){vec4 A=uBosse[i*3];if(abs(A.w)>1e-5){vec4 B=uBosse[i*3+1];vec3 D=uBosse[i*3+2].xyz,q=(p-A.xyz)*B.xyz;float k=1.-dot(q,q);if(k>0.){float f=poids*A.w*pow(k,B.w);vec3 g=-2.*B.w*poids*A.w*pow(k,B.w-1.)*q*B.xyz;o+=D*f;N-=g*dot(D,N)/max(.35,1.+dot(g,D));vGonfle+=abs(A.w)*vec2(6.75*k*(1.-k)*(1.-k),pow(k,1.4))*26.;}}}
   n=normalize(N);return o;}`
 E.sommet=E.souffle+E.enflure
 E.pousse=(B,x,y,z)=>{let a=0,b=0,c=0;for(const q of B){const X=(x-q.c[0])/q.r[0],Y=(y-q.c[1])/q.r[1],Z=(z-q.c[2])/q.r[2],k=1-X*X-Y*Y-Z*Z;if(k>0){const f=q.h*k**q.e;a+=q.d[0]*f;b+=q.d[1]*f;c+=q.d[2]*f}}return [a,b,c]}
 E.gonfler=(u,B,force)=>{const U=u.uBosse.value;for(let i=0;i<E.NB;i++){const q=B[i],A=U[i*3];if(!q){A.w=0;continue}A.set(q.c[0],q.c[1],q.c[2],q.h*force(q));U[i*3+1].set(1/q.r[0],1/q.r[1],1/q.r[2],q.e);U[i*3+2].set(q.d[0],q.d[1],q.d[2],0)}}
 // ---- La peau meurtrie -------------------------------------------------------------------------------------------
 E.fragment=`varying vec2 vGonfle;uniform sampler2D uPlaies,uHemato,uTuile;uniform vec4 uCoup,uMal;uniform vec3 uBleu[5],uChair[4],uSangs[4];
  vec2 lieuCoup(vec2 q){return (q-.5)*${(teint.etendue/1.5).toFixed(5)}+.5;}
  // L'épaisseur d'une couche au bord tremblé : s le masque, f le grain, b où elle commence.
  float couche(float s,float f,float b,float r){return max(s+f*r*min(1.,s*7.)-b,0.)/(1.-b);}
  // La sueur perle au front, aux tempes et sous le nez : quelques grosses gouttes, jamais une peau grêlée.
  float sueur9(vec2 w,float a){vec2 q=w-.5;float ou=smoothstep(.10,.24,q.y)*(1.-smoothstep(.30,.40,length(q)))+.55*exp(-dot(q-vec2(0.,-.115),q-vec2(0.,-.115))/.0016)+.4*smoothstep(.20,.27,abs(q.x))*(1.-smoothstep(.30,.36,abs(q.x)))*step(-.12,q.y);float k=uCoup.z*min(1.,ou);return smoothstep(1.10-.42*k,1.36-.42*k,a+.28*k);}
  // Aucune image ne se lit sous une condition qui change d'un pixel à l'autre : sur certaines cartes, le bord scintillerait.
  float hautCoup(vec2 w){vec4 p=texture2D(uPlaies,w),g=texture2D(uTuile,w*17.3);float c=texture2D(uTuile,w*15.).g;float f=g.r-.5,e=p.b+f*.13*min(1.,p.b*7.);
   float h=.0030*smoothstep(.20,.46,e)-.0078*smoothstep(.47,.80,e),s=couche(p.r,f,.13,.15),d=couche(p.g,f,.15,.26);h+=.0052*s/(s+.22);
   d*=1.-min(1.,s*7.);h+=.0024*d/(d+.30)*mix(1.,.45+.55*smoothstep(.02,.20,c),smoothstep(.24,.60,d))+.0006*f*min(1.,d*8.);
   h+=smoothstep(.04,.2,p.b)*(1.-smoothstep(.3,.42,p.b))*.0010*(g.b-.5);
   if(uCoup.z>.01){float a=texture2D(uTuile,w*5.2).a;h+=.0030*sueur9(w,a)*(1.-min(1.,s*6.));}
   return h*uCoup.w;}
  // c la peau, w le lieu ; mouille : ce qui brille ; mat : ce qui ne brille plus.
  vec3 meurtrir(vec3 c,vec2 w,inout float mouille,inout float vernis,inout float mat){
   vec4 P=texture2D(uPlaies,w),H=texture2D(uHemato,w),A=texture2D(uTuile,w*4.7),B=texture2D(uTuile,w*17.3);float m=A.r-.5,f=B.r-.5,ec=texture2D(uTuile,w*15.).g,lar=max(fwidth(P.r)*1.2,.035);
   // Le bleu : du sang sous la peau. Mince, il rougit ou jaunit ; épais, il est violet, puis presque noir. Marbré, jamais rond.
   float j=H.r*(1.+.52*m+.16*f),v=H.g*(1.+.62*m+.16*f);
   c=mix(c,uBleu[3],smoothstep(.02,.34,v)*.56);c=mix(c,uBleu[0],smoothstep(.02,.55,j)*.62);
   float vi=max(smoothstep(.30,.86,j),smoothstep(.26,.74,v)),nu=max(smoothstep(.66,1.12,j),smoothstep(.62,1.06,v));c=mix(c,uBleu[1],vi*.80);c=mix(c,uBleu[2],nu*.76);
   mouille+=.10*vi;
   // La terre, en poudre : elle tient aux creux du grain.
   float te=smoothstep(.10,.95,H.b*(.72+.56*A.r)+f*.20*min(1.,H.b*4.));te*=.72+.5*B.r;c=mix(c,uBleu[4]*(.78+.44*B.r),min(.86,te));mat=max(mat,min(1.,te*1.3));
   // L'entaille : peau râpée, lèvre pâle et relevée, chair vive, fond noir.
   float e=P.b+f*.13*min(1.,P.b*7.),er=smoothstep(.04,.2,P.b)*(1.-smoothstep(.32,.46,P.b)),st=texture2D(uTuile,vec2(w.x*7.6+w.y*3.4,w.y*8.2-w.x*3.1)).b;
   c=mix(c,uChair[0],er*(.30+.62*smoothstep(.42,.70,st)));c=mix(c,uChair[2]*.8,er*smoothstep(.76,.90,st)*.8);
   c=mix(c,uChair[1],smoothstep(.26,.42,e)*(1.-smoothstep(.46,.54,e))*.46);float ou=smoothstep(.46,.56,e),fo=smoothstep(.62,.88,e);c=mix(c,uChair[2]*(.85+.5*B.r)*mix(vec3(.42,.55,.60),vec3(1.),uCoup.y),ou);c=mix(c,uChair[3],fo*.94);vernis=max(vernis,ou*uCoup.y*.5);mat*=1.-ou;
   // Le sang sec : brun, terne, en écailles.
   float d=couche(P.g,f,.15,.26);if(d>0.){float cr=smoothstep(.015,.10,ec),ep=smoothstep(.08,.50,d),al=smoothstep(0.,.10,d)*mix(.26+.40*A.r,.97,ep)*mix(1.,.30+.70*cr,smoothstep(.24,.60,d));c=mix(c,mix(uSangs[2],uSangs[3],ep)*(.75+.5*A.r),al);mouille*=1.-al;vernis*=1.-al;mat=max(mat,al*.75);}
   // Le sang frais : la lumière le traverse au bord, s'y perd au milieu.
   float s=couche(P.r,f,.13,.15);if(s>0.){vec3 k=exp(-(.04+3.3*s)*vec3(.40,3.0,2.7));float a=smoothstep(0.,lar,s);c=mix(c,c*k+mix(uSangs[0],uSangs[1],smoothstep(.10,.62,s))*(1.-k.g),a);mouille*=1.-a;vernis=max(vernis,a);mat*=1.-a;}
   if(uCoup.z>.01){float pe=sueur9(w,texture2D(uTuile,w*5.2).a);c*=1.-.16*pe*(1.-pe);mouille=max(mouille,pe*.95);}
   return c;}`
 // Le relief des coups s'ajoute à celui de la toile, avec la même règle.
 E.normale=`if(uCoup.x>.5&&(genre<.5||genre>4.5&&genre<5.5)){vec2 w=lieuCoup(vToile),a=dFdx(w),b=dFdy(w);float h0=hautCoup(w),hx=hautCoup(w+a)-h0,hy=hautCoup(w+b)-h0;
     if(abs(hx)+abs(hy)>1e-7){vec3 X=dFdx(-vViewPosition),Y=dFdy(-vViewPosition),A=cross(Y,normal),B=cross(normal,X);float D=dot(X,A);normal=normalize(abs(D)*normal-sign(D)*(hx*A+hy*B)*1.5);}}`
 // ---- Les masques et leurs pinceaux --------------------------------------------------------------------------------
 // Trois couches par image, une par couleur ; un pinceau n'en touche qu'une et garde toujours le plus fort des deux : deux traits se rejoignent sans faire de pli.
 // Les pinceaux se calculent ici, point par point, dans de simples tableaux. Une toile du navigateur y passait vingt fois plus de temps (deux à cinq cents coups de tampon par visage,
 // chacun un ordre au navigateur, puis l'image à relire), et c'était au beau milieu de l'échange, dans les secondes qui suivent chaque coup.
 const domes=new Map(),dome=e=>{let L=domes.get(e);if(!L){L=new Float32Array(257);for(let i=0;i<256;i++)L[i]=255*(1-(i+.5)/256)**e;domes.set(e,L)}return L} // la force du pinceau, selon le carré de la distance au centre
 // rx, ry : les rayons ; cs, sn : le sens ; f : la force ; laver : l'éponge, qui enlève.
 function tamponner(D,N,c,X,Y,rx,ry,cs,sn,f,L,laver){
  if(rx<1){f*=rx;rx=1}if(ry<1){f*=ry;ry=1} // plus fin qu'un point : on le pose plus pâle, il ne se casse pas
  const ex=hypot(rx*cs,ry*sn),ey=hypot(rx*sn,ry*cs),x0=max(0,Math.ceil(X-ex-.5)),x1=min(N-1,floor(X+ex-.5)),y0=max(0,Math.ceil(Y-ey-.5)),y1=min(N-1,floor(Y+ey-.5)),a=cs/rx,b=-sn/rx,p=sn/ry,q=cs/ry,l=laver?f/255:0
  for(let y=y0;y<=y1;y++){const dx=x0+.5-X,dy=y+.5-Y;let u=dx*a+dy*b,v=dx*p+dy*q,k=(y*N+x0)*4+c;for(let x=x0;x<=x1;x++,k+=4,u+=a,v+=p){const d=u*u+v*v;if(d<1){const s=L[d*256|0],g=D[k];if(laver)D[k]=g*(1-l*s)+.5;else if(s>g)D[k]=g+(s-g)*f+.5}}}
 }
 const couches={frais:[0,0],sec:[0,1],plaie:[0,2],jeune:[1,0],vieux:[1,1],terre:[1,2]}
 // Un visage blessé se repeint plusieurs fois par duel. Deux jeux de tableaux : on peint dans l'un pendant que l'autre, fini, part vers la carte par petites bandes, et seul le rectangle qui a changé (figure.js).
 const large=()=>[1e9,1e9,-1e9,-1e9],unir=(A,B)=>A?B?[min(A[0],B[0]),min(A[1],B[1]),max(A[2],B[2]),max(A[3],B[3])]:A:B
 class Masques{
  constructor(n){this.n=n;this.bord=large();this.du=this.envoi=null;this.peint=false;this.k=0;const jeu=()=>({D:[n,n/2].map(k=>new Uint8Array(k*k*4)),bord:null});this.jeux=[jeu(),jeu()];this.P=this.jeux[0].D
   this.X=typeof T==='object'&&T.DataTexture?this.jeux[1].D.map((D,i)=>{const x=new T.DataTexture(D,n>>i,n>>i);x.flipY=true;x.magFilter=T.LinearFilter;x.minFilter=T.LinearMipmapLinearFilter;x.generateMipmaps=true;x.anisotropy=4;return toile.tenir(x)}):[]}
  // Le rectangle d'une zone dans l'image i, un rien plus large qu'elle.
  cadre(d,i){const N=this.n>>i,h=i?.5:1,x0=max(0,floor(d[0]*h)-2),y0=max(0,floor(d[1]*h)-2);return [N,x0,y0,min(N,Math.ceil(d[2]*h)+2)-x0,min(N,Math.ceil(d[3]*h)+2)-y0]}
  ouvrir(S,R,B){this.X.forEach(toile.retenir);const j=this.jeux[this.k];this.P=j.D;if(j.bord)for(let i=0;i<2;i++){const [N,x0,y0,w,l]=this.cadre(j.bord,i);if(w>0)for(let y=y0;y<y0+l;y++)j.D[i].fill(0,(y*N+x0)*4,(y*N+x0+w)*4)} // on n'efface que ce qui était peint
   j.bord=null;this.bord=large();this.peint=true;this.S=S;this.B=B||[];Object.assign(this,R);return this}
  fermer(){const j=this.jeux[this.k],o=this.jeux[1-this.k];this.peint=false;j.bord=this.bord[2]>this.bord[0]?this.bord:null;this.du=unir(unir(this.du,this.envoi&&this.zone),unir(o.bord,j.bord));this.envoi=null;this.k=1-this.k;this.fini=j.D;this.X.forEach((x,i)=>x.image.data=j.D[i]);if(!this.partiel())this.tout();return this}
  // La première fois, ou si l'appareil ne sait pas faire autrement, l'image part entière.
  partiel(){return typeof R.copyTextureToTexture==='function'&&this.X.length>0&&this.X.every(x=>x.envoyee>0)}
  tout(){this.du=this.envoi=null;for(const x of this.X)x.needsUpdate=true}
  toucher(x0,y0,x1,y1){const b=this.bord;if(x0<b[0])b[0]=x0;if(y0<b[1])b[1]=y0;if(x1>b[2])b[2]=x1;if(y1>b[3])b[3]=y1}
  // Le morceau qui attend, par bandes d'un quart de mégaoctet : une par appel. Vrai tant qu'il en reste. L'image de la carte est debout, celle des tableaux a la tête en bas.
  envoyer(){
   if(!this.envoi){if(!this.du)return false;if(!this.partiel()){this.tout();return false}const d=this.zone=this.du;this.du=null;this.envoi=[];for(let i=0;i<2;i++){const [N,x0,y0,w,l]=this.cadre(d,i);if(w>0&&l>0)this.envoi.push({i,N,x0,y0,w,l,de:0,D:this.fini[i]})}}
   const q=this.envoi[0];if(q){const n=min(q.l-q.de,max(16,floor(65536/q.w))),B=new Uint8Array(n*q.w*4),x=this.X[q.i];for(let y=0;y<n;y++){const o=((q.y0+q.de+y)*q.N+q.x0)*4;B.set(q.D.subarray(o,o+q.w*4),y*q.w*4)}
    const m=new T.DataTexture(B,q.w,n);q.de+=n;const fini=q.de>=q.l;x.generateMipmaps=fini;try{R.copyTextureToTexture(V(q.x0,q.N-q.y0-q.de,0),m,x)}finally{x.generateMipmaps=true}if(fini)this.envoi.shift()} // les réductions se refont à la dernière bande
   if(!this.envoi.length)this.envoi=null;return !!(this.envoi||this.du)}
  px(x,y){const q=this.S(x,y),O=tetes.O,a=q[0]-O[0],b=q[1]-O[1],c=q[2]-O[2],L=hypot(a,b,c)||1,r=hypot(a,b)||1e-6,k=.5*Math.acos(clamp(-c/L,-1,1))/E.etendue/r;return [this.n*(.5+a*k),this.n*(.5-b*k)]}
  get metre(){return this.n*.5/E.etendue/.262}
  // La peau enflée : là où passe ce qui coule.
  gonflee(x,y){const q=this.S(x,y),o=E.pousse(this.B,q[0],q[1],q[2]);return [q[0]+o[0],q[1]+o[1],q[2]+o[2],q[3],q[4],q[5]]}
  // Un coup de tampon. e : 1 un dôme, 2 et plus une pointe douce, .5 un plat ; ax : allongement, rz : sens.
  tampon(k,x,y,r,f,{e=1,ax=1,rz=0}={}){const [i,c]=couches[k],[X,Y]=this.px(x,y);this.pose(i,c,X,Y,r*this.metre,f,e,ax,rz)}
  pose(i,c,X,Y,r,f,e,ax=1,rz=0){const h=i?.5:1,k=r*max(1,ax)*(rz?1.42:1)+1;this.toucher(X-k,Y-k,X+k,Y+k);tamponner(this.P[i],this.n>>i,c,X*h,Y*h,r*ax*h,r*h,rz?cos(rz):1,rz?sin(rz):0,clamp(f),dome(e),false)}
  // Un trait le long de points de la peau : r la demi-largeur en mètres, f la force, nombres ou fonctions de 0 à 1.
  trait(k,P,r,f=1,e=1){const [i,c]=couches[k],L=P.map(q=>this.px(q[0],q[1])),m=this.metre,R9=typeof r==='function'?r:()=>r,F9=typeof f==='function'?f:()=>f;let tot=0;const D=[0];for(let n=1;n<L.length;n++)D.push(tot+=hypot(L[n][0]-L[n-1][0],L[n][1]-L[n-1][1]));if(!tot){this.pose(i,c,L[0][0],L[0][1],R9(0)*m,F9(0),e);return}
   for(let d=0,n=1;d<=tot;){while(n<L.length-1&&D[n]<d)n++;const q=clamp((d-D[n-1])/(D[n]-D[n-1]||1)),u=d/tot,w=max(.6,R9(u)*m);this.pose(i,c,mix(L[n-1][0],L[n][0],q),mix(L[n-1][1],L[n][1],q),w,F9(u),e);d+=max(.8,w*.28)}}
  // Efface un peu : la sueur lave la terre, un gant étale le sang. (Laver et dégager n'agissent que sur ce qui est déjà peint : le rectangle ne grandit pas.)
  laver(k,P,r,f=.6){const [i,c]=couches[k],h=i?.5:1,m=this.metre,E9=dome(1.4),L=P.map(q=>this.px(q[0],q[1])),R0=max(1.2,r*m*h);for(let n=1;n<L.length;n++){const [X,Y]=L[n-1],[U,W]=L[n],N=max(1,round(hypot(U-X,W-Y)*h/R0*1.6));for(let q=0;q<N;q++)tamponner(this.P[i],this.n>>i,c,mix(X,U,q/N)*h,mix(Y,W,q/N)*h,R0*1.6,R0*1.6,1,0,f*.4,E9,true)}}
  // Sous un bandage : plus rien, dans les deux images. Un polygone, ligne par ligne.
  degager(P){const Q=P.map(q=>this.px(q[0],q[1]));for(let i=0;i<2;i++){const N=this.n>>i,h=i?.5:1,L=Q.map(([X,Y])=>[X*h,Y*h]),de9=max(0,floor(min(...L.map(q=>q[1])))),a=min(N-1,Math.ceil(max(...L.map(q=>q[1]))))
   for(let y=de9;y<=a;y++){const c=y+.5,X=[];for(let n=0;n<L.length;n++){const p=L[n],q=L[(n+1)%L.length];if(p[1]<=c!==q[1]<=c)X.push(p[0]+(c-p[1])/(q[1]-p[1])*(q[0]-p[0]))}X.sort((p,q)=>p-q);for(let n=0;n+1<X.length;n+=2){const u=max(0,Math.ceil(X[n]-.5)),v=min(N-1,floor(X[n+1]-.5));if(v>=u)this.P[i].fill(0,(y*N+u)*4,(y*N+v+1)*4)}}}}
  courbe(P,n=7){return toile.Toile.prototype.courbe(P,n)}
 }
 E.Masques=Masques;E.couches=couches;return E
})()
//@@ cicatrices.js
'use strict'
// Les cicatrices et les tatouages d'un visage. Chacune se pose à gauche ou à droite, s'ajoute aux autres, et vieillit : rouge et creuse quand elle est
// fraîche (0), rose et gonflée, puis pâle et lisse (1). On les dessine comme sur une figurine : franches, un peu plus grandes que nature.
const cicatrices=(()=>{
 // alias : une marque retirée du jeu, et celle qui la remplace, au même rang dans le code de chevalier. Aucune ne doit rappeler le fer ni le fouet des esclaves.
 const {floor,round,exp}=Math,C={max:7,alias:{fer:'mailles'}},{melange:me,de}=toile
 // Les teintes d'une marque selon la peau et son âge.
 const tons=(peau,k)=>{const cl9=teint.clair(peau)>.14,vieux=me(peau,cl9?0xfff6f0:0xf0bfa2,cl9?.78:.55),rose=me(peau,cl9?0xf27c78:0xd06a5e,.88),vif=cl9?0xa81c22:0x8e1a1e;return {coeur:k<.4?me(vif,rose,k/.4):me(rose,vieux,(k-.4)/.6),bord:me(peau,k<.4?0x7a1418:0x7a2c24,mix(.85,.5,k)),halo:me(peau,cl9?0xe0503c:0xa8382c,.7),h:mix(.6,.1,min(1,k*1.2)),k}}
 // Une balafre le long d'une courbe. l : demi-largeur ; plis : la peau se fronce de part et d'autre.
 const balafre=(t,P,l,w,{plis=1,g=5,bouts=1,griffe=0}={})=>{
  const L=t.courbe(P),n=L.length,r=de(g),j=Array.from({length:n},()=>r(.8,1.22)),e=u=>l*(griffe?ease(u*9+.12)*(1.12-1.02*u):bouts?.3+.7*sin(PI*clamp(u,.03,.97))**.6:1)*j[min(n-1,round(u*(n-1)))]
  t.ruban(L,u=>e(u)*3.4,w.halo,w.h*.38);t.ruban(L,u=>e(u)*2.3,w.halo,w.h*.6);t.ruban(L,u=>e(u)*1.62,w.bord,.72);t.ruban(L,e,w.coeur,1)
  if(w.k<.35){t.ruban(L,u=>e(u)*.5,0x3c0608,1-w.k*2);t.relief(L,u=>e(u)*2.4,.42);t.relief(L,u=>e(u)*.95,0,.75,.55*(1-w.k*2.5))}
  else{t.relief(L,u=>e(u)*2.1,0,.18);t.relief(L,u=>e(u)*1.25,.62);t.ruban(L.map(([x,y])=>[x+l*.16,y+l*.2]),u=>e(u)*.3,0xffffff,.22)}
  // Les fronces : de petits traits en travers.
  if(plis)for(let i=2;i<n-2;i+=2){const [x,y]=L[i],[a,b]=L[i-1],[c,d]=L[i+1],q=hypot(c-a,d-b)||1,nx=-(d-b)/q,ny=(c-a)/q,s=e(i/(n-1))*r(1.5,2.7);t.ruban([[x-nx*s,y-ny*s],[x+nx*s*r(.6,1),y+ny*s*r(.6,1)]],u=>l*.17*sin(PI*clamp(u,.1,.9)),w.bord,.5)}
  return L}
 // Des points de couture en travers d'une balafre.
 const coudre=(t,L,pas,l,fil=0x241614)=>{let d=0;const r=de(3);for(let i=1;i<L.length-1;i++){d+=hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);if(d<pas)continue;d=0;const [x,y]=L[i],[a,b]=L[i-1],[c,e]=L[i+1],q=hypot(c-a,e-b)||1,s=r(-.18,.18),nx=-(e-b)/q+s*(c-a)/q,ny=(c-a)/q+s*(e-b)/q,P=[[x-nx*l,y-ny*l],[x,y],[x+nx*l,y+ny*l]];t.ruban(P,.0021,fil,1);t.relief(P,.0036,.85);for(const [X,Y] of [P[0],P[2]]){t.point(X,Y,.0031,me(fil,0x7a2018,.35),1);t.bosse(X,Y,.0045,.0045,0,.5)}}}
 // Une brûlure guérie : la peau a fondu puis tiré. Une plaque lisse et un peu luisante, des plis qui filent vers un même point, un bord déchiqueté qui fait bourrelet.
 const plaque=(t,x,y,rx,ry,q,w,peau,g)=>{const r=de(g),B=[],n=11,D9=Array.from({length:n},()=>r(.86,1.1)),o=(u,v)=>[x+u*rx*cos(q)-v*ry*sin(q),y+u*rx*sin(q)+v*ry*cos(q)],sur=a=>{const k=((a/tau*n)%n+n)%n,i=floor(k),f=ease(k-i);return mix(D9[i],D9[(i+1)%n],f)*(1+.07*sin(3*a+g)+.03*sin(17*a+g)+.018*sin(31*a+2*g))},lie9=(u,v)=>{const l=hypot(u,v);return l/sur(atan2(u,v))}
  for(let i=0;i<=72;i++){const a=tau*i/72,k=sur(a);B.push(o(k*sin(a),k*cos(a)))}
  const l9=rx/.066,cl9=teint.clair(peau)>.14,chair=me(w.coeur,peau,.3+.25*w.k),pale=me(chair,cl9?0xffe4d6:0xf0b8a0,.42),fonce=me(chair,cl9?0xb0483c:0x6a2018,.5);t.tache(x,y,rx*1.5,ry*1.4,[[0,w.halo,.42+.3*w.h],[.62,w.halo,.34+.3*w.h],[1,w.halo,0]],q);for(const [k,a9] of [[1.09,.3],[1.03,.45],[.96,.72],[.88,.8]])t.aplat(B.map(([X,Y],i)=>[x+(X-x)*k*(1+.02*sin(i*2.6)),y+(Y-y)*k*(1+.02*cos(i*3.1))]),chair,a9)
  // Des nappes plus pâles et plus vives, fondues : jamais des ronds.
  for(let i=0;i<9;i++){const a=r(0,tau),u=r(.1,.62),[X,Y]=o(u*sin(a),u*cos(a)),l=r(.24,.5);t.tache(X,Y,rx*l*1.5,ry*l*.55,[[0,i%2?pale:fonce,.5],[.5,i%2?pale:fonce,.3],[1,i%2?pale:fonce,0]],q+r(-.7,.7))}
  // Des bandes de peau tendues, ondulées, qui se croisent par endroits : un pli creux, une crête luisante à côté.
  const pli=(P,l,f9=1)=>{const L=t.courbe(P.map(([u,v])=>o(u,v)),6),e=u=>l*l9*sin(PI*clamp(u,.05,.96))**.7;t.ruban(L,u=>e(u)*1.1,fonce,.34*f9);t.relief(L,u=>e(u)*1.7,0,.3*f9);const H=L.map(([X,Y])=>[X+l*l9*1.25,Y+l*l9*.4]);t.ruban(H,u=>e(u)*.8,pale,.42*f9);t.relief(H,u=>e(u)*1.8,.34*f9)}
  for(let i=0;i<7;i++){const u=mix(-.74,.74,i/6)+r(-.07,.07),h=.86*sqrt(max(.1,1-u*u)),P=[];for(let j=0;j<=4;j++)P.push([u+.1*sin(j*1.7+i*2.3)+r(-.04,.04),mix(h,-h,j/4)*r(.86,1)]);pli(P,.0046*r(.8,1.25))}
  for(let i=0;i<6;i++){const v=r(-.6,.62),u=r(-.55,.3),q9=r(-.3,.3);pli([[u,v],[u+.2,v+q9*.4+.05],[u+.42,v+q9]],.0034,.8)}
  t.bosse(x,y,rx*1.05,ry*1.05,.12,0,.36,q)
  // Le bord : un bourrelet par morceaux, le reste se fond dans la peau.
  for(let i=0;i<5;i++){const d=floor(r(0,B.length-16)),N=B.slice(d,d+floor(r(8,15)));t.ruban(N,u=>.0034*l9*sin(PI*clamp(u,.04,.96)),w.bord,.4);t.relief(N,u=>.0066*l9*sin(PI*clamp(u,.04,.96)),.42)}}
 C.plaque=plaque
 // Une encre de tatouage : elle boit un peu dans la peau, sans relief.
 const encre=(peau,c)=>me(c,peau,.2)
 const m=c=>P=>P.map(([x,y])=>[x*c,y])
 // d(t, c, w, peau, encre) dessine ; c vaut 1 à droite, -1 à gauche. tatou : une encre, dont on choisit la couleur. deux : n'a pas de côté.
 C.liste={
  oeil:{nom:'Sur l’œil',d(t,c,w){const x=t.ex*c;balafre(t,[[x-c*.022,t.sy+.085],[x-c*.012,t.sy+.03],[x-c*.004,t.ey+t.eh+.004]],.0072,w,{g:4});balafre(t,[[x+c*.004,t.ey-t.eb-.002],[x+c*.012,t.ey-t.eb-.045],[x+c*.03,t.ey-t.eb-.088]],.0072,w,{g:9})}},
  estafilade:{nom:'Estafilade',d(t,c,w){balafre(t,m(c)([[.216,t.ey-.03],[.17,t.ey-.068],[.12,t.ey-.105],[.074,t.my+.004]]),.0075,w,{g:6})}},
  croix:{nom:'Croix à la joue',d(t,c,w){balafre(t,m(c)([[.186,t.ey-.052],[.152,t.ey-.092],[.118,t.ey-.136]]),.0068,w,{g:7});balafre(t,m(c)([[.12,t.ey-.056],[.15,t.ey-.092],[.184,t.ey-.132]]),.0068,w,{g:11})}},
  griffes:{nom:'Griffes',d(t,c,w){for(let i=0;i<4;i++)balafre(t,m(c)([[.22-.004*i,t.ey+.0-.034*i],[.17-.004*i,t.ey-.042-.034*i],[.112+.003*i,t.ey-.07-.031*i],[.074+.012*i,t.ey-.072-.03*i]]),.0062-.0006*abs(i-1.5),w,{g:20+i,plis:0})}},
  patte:{nom:'Patte d’ours',deux:1,d(t,c,w){for(let i=0;i<4;i++){const o=-.075+.05*i,P=[[o+.07,t.sy+.1-.012*abs(i-1)],[o+.035,t.sy+.015],[o+.012,t.ey-.03],[o-.012,t.ey-.1],[o-.05,t.ey-.185]].map(([x,y])=>[x*c,y]);balafre(t,P,.0078-.001*abs(i-1.5),w,{g:31+i,plis:0})}}},
  arcade:{nom:'Arcade fendue',d(t,c,w){balafre(t,m(c)([[t.ex+.046,t.sy+.046],[t.ex+.026,t.sy+.008],[t.ex+.018,t.sy-.026]]),.0082,w,{g:3})}},
  nez:{nom:'En travers du nez',deux:1,d(t,c,w){balafre(t,[[-.074*c,t.ny+.032],[-.03*c,t.ny+.03],[.018*c,t.ny+.022],[.07*c,t.ny+.004]],.0068,w,{g:8})}},
  levre:{nom:'Lèvre fendue',d(t,c,w){balafre(t,m(c)([[.036,t.my+.046],[.027,t.my+.02],[.022,t.my-.004],[.026,t.my-.034]]),.006,w,{g:2,plis:0})}},
  menton:{nom:'Au menton',d(t,c,w){balafre(t,m(c)([[-.018,t.my-.046],[.016,t.my-.064],[.05,t.my-.094]]),.0066,w,{g:14})}},
  front:{nom:'Au front',d(t,c,w){balafre(t,m(c)([[.0,t.sy+.112],[.036,t.sy+.082],[.05,t.sy+.052],[.1,t.sy+.036]]),.0074,w,{g:15})}},
  sourire:{nom:'Sourire balafré',d(t,c,w){const L=balafre(t,m(c)([[.06,t.my+.002],[.092,t.my+.012],[.13,t.my+.036],[.166,t.my+.074]]),.0064,w,{g:16});if(w.k<.75)coudre(t,L,.017,.0125)}},
  couture:{nom:'Recousue',d(t,c,w){const L=balafre(t,m(c)([[.2,t.ey+.055],[.182,t.ey-.01],[.158,t.ey-.07],[.128,t.ey-.125],[.12,t.my-.055]]),.0058,w,{g:18,plis:0});coudre(t,L,.0205,.0155)}},
  rapiece:{nom:'Rapiécé',d(t,c,w,peau){const P=m(c)([[.096,t.ey-.062],[.17,t.ey-.05],[.196,t.ey-.092],[.168,t.my-.022],[.108,t.my-.012],[.088,t.ey-.105],[.096,t.ey-.062]]),L=t.courbe(P,7);t.aplat(L,me(peau,teint.clair(peau)>.14?0x9a6a4c:0xd09a78,.5),.92);t.relief(L,.012,0,.2);t.ruban(L,.0032,w.bord,.9);t.relief(L,.006,.3);coudre(t,L,.0215,.0125)}},
  brulure:{nom:'Brûlure',d(t,c,w,peau){plaque(t,.158*c,t.ey-.036,.066,.108,-.14*c,w,peau,41)}},
  morsure:{nom:'Morsure',d(t,c,w){const X=.152*c,Y=t.ey-.098;for(const s of [1,-1])for(let i=-3;i<4;i++){const q=i*.34,x=X+.041*sin(q),y=Y+s*(.034*cos(q)+.003),l=i===2||i===-2?.0082:.006;t.tache(x,y,l*1.9,l*1.9,[[0,w.halo,.5*w.h+.2],[1,w.halo,0]]);t.tache(x,y,l*.75,l*1.2,[[0,w.k<.4?0x4a0a0e:w.coeur,1],[.6,w.coeur,1],[.85,w.bord,.8],[1,w.bord,0]],-q*s);t.bosse(x,y,l*1.6,l*1.8,.35);t.bosse(x,y,l*.7,l,0,.7)}}},
  fleche:{nom:'Pointe de flèche',d(t,c,w){const x=.15*c,y=t.ey-.09;t.tache(x,y,.031,.031,[[0,w.halo,.6*w.h+.25],[1,w.halo,0]]);for(let i=0;i<7;i++){const q=tau*i/7+.3,l=.016+.007*(i%2);t.ruban([[x+.005*sin(q),y+.005*cos(q)],[x+l*sin(q),y+l*cos(q)]],u=>.0034*(1-u),w.coeur,.95);t.relief([[x,y],[x+l*sin(q),y+l*cos(q)]],u=>.005*(1-u),.35)}t.tache(x,y,.0088,.0088,[[0,w.k<.4?0x3a0608:w.bord,1],[.55,w.coeur,1],[1,w.coeur,.2]]);t.bosse(x,y,.016,.016,.5);t.bosse(x,y,.008,.008,0,1)}},
  eclair:{nom:'Coup de foudre',d(t,c,w){const r=de(23),br=(x,y,h,L,l,n)=>{const P=[[x,y]];for(let i=0;i<4;i++){h+=r(-.55,.55);x+=L/4*sin(h)*c;y-=L/4*cos(h);P.push([x,y]);if(n&&i>0&&i<4)br(x,y,h+(r()<.5?-1:1)*r(.6,1.1),L*r(.42,.62),l*.62,n-1)}t.ruban(P,u=>l*2.6*(1-.6*u),w.halo,.3*w.h+.14);t.ruban(P,u=>l*(1-.75*u),w.coeur,.95);t.relief(P,u=>l*1.5*(1-.7*u),.5)};br(.19*c,t.sy+.02,-.5,.2,.0052,2)}},
  batons:{nom:'Bâtonnets',d(t,c,w){const X=.166,Y=t.ey-.088;for(let i=0;i<4;i++)balafre(t,m(c)([[X-.033+.0165*i,Y+.024],[X-.031+.0165*i,Y-.022]]),.0036,w,{g:50+i,plis:0});balafre(t,m(c)([[X-.046,Y-.017],[X+.034,Y+.017]]),.0036,w,{g:55,plis:0})}},
  verole:{nom:'Petite vérole',deux:1,d(t,c,w,peau){const r=de(61);for(let i=0;i<52;i++){const x=r(-.2,.2),y=r(-.2,.13);if(hypot((abs(x)-t.ex)/(t.ew+.014),(y-t.ey)/(t.eh+.016))<1||abs(x)<.05&&y<t.my+.02&&y>t.my-.02)continue;const l=r(.0042,.0082);t.tache(x,y,l,l*.85,[[0,w.bord,.62],[.6,w.halo,.34],[1,w.halo,0]]);t.bosse(x,y,l,l*.85,0,.75);t.bosse(x,y+l*.7,l*1.1,l*.5,.25)}}},
  mailles:{nom:'Marque de mailles',d(t,c,w){const X=.152*c,Y=t.ey-.092,L=.0105;t.tache(X,Y,.056,.05,[[0,w.halo,.45*w.h+.26],[.7,w.halo,.36*w.h+.16],[1,w.halo,0]],.2*c);for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const u=i+(j&1?.5:0),d=hypot(u*.8,j*.95);if(d>2.25)continue;const f=1-.34*max(0,d-1),x=X+c*(u*L*1.75+j*L*.32),y=Y+j*L*1.62-u*L*.22,P=[];for(let k=0;k<=14;k++){const q=tau*k/14;P.push([x+L*sin(q),y+L*.84*cos(q)])}t.ruban(P,.0034*f,w.bord,.6*f);t.ruban(P,.0021*f,w.coeur,.95*f);t.relief(P,.0040*f,0,.6*f);t.bosse(x,y,L*.72,L*.62,.34*f)}}},
  runes:{nom:'Runes',tatou:1,d(t,c,w,peau,en){const e=encre(peau,en),G=[[[[0,-1],[0,1]],[[0,1],[.7,.45]],[[0,.45],[.7,-.1]]],[[[-.5,-1],[-.5,1]],[[.5,-1],[.5,1]],[[-.5,.5],[.5,-.3]]],[[[0,-1],[0,1]],[[-.65,.3],[0,1]],[[.65,.3],[0,1]]],[[[-.4,-1],[-.4,1]],[[-.4,1],[.5,.4],[-.4,0]],[[-.4,0],[.55,-1]]],[[[0,-1],[0,1]],[[-.55,-.35],[.55,.35]]],[[[-.5,-.9],[.5,.9]],[[.5,-.9],[-.5,.9]]]];for(let i=0;i<6;i++){const u=i/5,X=mix(.208,.13,u*u),Y=mix(t.ey+.075,t.my-.012,u),s=.0142,q=-.24*(1-u)-.5*u;for(const P of G[i]){const L=P.map(([a,b])=>[(X+(a*cos(q)-b*sin(q))*s*.82)*c,Y+(a*sin(q)+b*cos(q))*s]);t.ruban(L,.0025,e,.96)}}}},
  ronces:{nom:'Ronces',tatou:1,d(t,c,w,peau,en){const e=encre(peau,en),A=t.ew+.024,B=t.eh+.03,P=[];for(let i=0;i<=26;i++){const q=mix(-1.3,3.5,i/26),k=1+.06*sin(i*1.7);P.push([(t.ex+A*k*sin(q))*c,t.ey+(cos(q)>0?B:t.eb+.026)*k*cos(q)])}P.push([(t.ex-.03)*c,t.ey-.13],[(t.ex-.045)*c,t.my-.03]);const L=t.courbe(P,3);t.ruban(L,u=>.0036*(.5+.5*sin(PI*clamp(u*.9+.08))),e,.96);for(let i=5;i<L.length-2;i+=6){const [x,y]=L[i],[a,b]=L[i-1],[g,h]=L[i+1],q=hypot(g-a,h-b)||1,s=i%12<6?1:-1,nx=-(h-b)/q*s,ny=(g-a)/q*s,tx=(g-a)/q,ty=(h-b)/q;t.aplat([[x-tx*.005,y-ty*.005],[x+nx*.0125+tx*.005,y+ny*.0125+ty*.005],[x+tx*.004,y+ty*.004]],e,.96)}for(const k of [.24,.55,.86]){const [x,y]=L[floor(k*(L.length-1))];t.point(x,y,.0068,e,.96);t.point(x,y,.0032,me(e,0xffffff,.4),.9)}}},
  larmes:{nom:'Trois larmes',tatou:1,d(t,c,w,peau,en){const e=encre(peau,en);for(let i=0;i<3;i++){const x=(t.ex+.014+.017*i)*c,y=t.ey-t.eb-.028-.023*i,s=1-.14*i,P=[[x,y+.014*s],[x+.0072*s,y-.004*s],[x,y-.0115*s],[x-.0072*s,y-.004*s],[x,y+.014*s]];t.aplat(t.courbe(P,5),e,.96)}}},
  entrelacs:{nom:'Entrelacs',tatou:1,d(t,c,w,peau,en){const e=encre(peau,en),f=(q,s)=>Array.from({length:41},(_,i)=>{const u=i/40,x=mix(.03,.206,u),y=t.sy+.052+.018*sin(u*PI*3+q)-.075*u*u;return [x*c,y]});for(const q of [0,PI]){const L=f(q);t.ruban(L,.0052,e,.96);t.ruban(L,.0024,me(peau,e,.18),.95)}}},
  ancre:{nom:'L’ancre',tatou:1,d(t,c,w,peau,en){const e=encre(peau,en),x=.156*c,y=t.ey-.088;t.ruban([[x,y+.022],[x,y-.03]],.0032,e,.96);t.ruban([[x-.0135,y+.012],[x+.0135,y+.012]],.003,e,.96);t.ruban(Array.from({length:17},(_,i)=>[x+.0062*sin(tau*i/16),y+.03+.0062*cos(tau*i/16)]),.0024,e,.96);t.ruban(Array.from({length:13},(_,i)=>{const q=mix(-1.25,1.25,i/12);return [x+.026*sin(q),y-.004-.026*cos(q)]}),.0032,e,.96);for(const s of [-1,1])t.aplat([[x+s*.033,y-.006],[x+s*.0175,y-.008],[x+s*.0265,y-.021]],e,.96)}},
  aveugle:{nom:'Œil blanc',oeil:1,d(t,c,w){C.liste.oeil.d(t,c,w)}},
  bandeau:{nom:'Bandeau sur l’œil',oeil:1,sec:1,d(){}}}
 C.noms=Object.keys(C.liste)
 // Ce qui reste d'une liste enregistrée : [nom, côté 1, -1 ou 0 (les deux), âge de 0 à 1], sept au plus, sans doublon.
 C.propre=L=>{const vu=new Set(),out=[];for(const o of Array.isArray(L)?L:[]){const id=Array.isArray(o)?C.alias[o[0]]||o[0]:'';if(!C.liste[id]||vu.has(id)||out.length>=C.max)continue;vu.add(id);out.push([id,[1,-1,0].includes(o[1])?o[1]:1,clamp(Number.isFinite(o[2])?o[2]:.6)])}return out}
 C.peindre=(t,L,peau,en=0x1c2c3c)=>{for(const q of [1,0])for(const [k,cote,age] of L){const o=C.liste[k];if(!o||+!!o.tatou!==q)continue;for(const c of o.deux?[cote||1]:cote?[cote]:[1,-1])o.d(t,c,tons(peau,age),peau,en)}}
 C.oeilMort=(L,c)=>L.some(([k,s])=>k==='aveugle'&&(s===c||!s)),C.bandeau=(L)=>{const o=L.find(([k])=>k==='bandeau');return o?o[1]||1:0}
 C.tons=tons;C.balafre=balafre;C.coudre=coudre
 return C
})()
// ---- Le corps ------------------------------------------------------------------------------------------------------
// Mêmes pinceaux, sur le torse vu de face et de dos : une seule image, le devant à gauche, le dos à droite. Se voit torse nu, ou quand le plastron cède.
const cicatricesCorps=(()=>{
 const {floor,round}=Math,C={max:6,alias:{fouet:'clan'}},{melange:me,de}=toile
 // Les dessins sont faits sur un torse de référence : son bas, son haut, sa demi-largeur tous les cinq centimètres. Le corps que l'on marque, lui, se mesure :
 // chaque point retombe à la même place, en proportion, sur n'importe quelle carrure.
 const R0=-.045,R1=.706,RW=[.198,.257,.288,.312,.337,.34,.349,.354,.368,.374,.369,.363,.331,.302,.308,.204],larg9=(W,u)=>{const q=clamp(u)*(W.length-1),i=min(W.length-2,floor(q));return mix(W[i],W[i+1],q-i)}
 const patron={a:R0,b:R1,W:RW,bas:-.1,cote:.84,cle:''},mesures=new WeakMap()
 C.mesurer=g=>{let m=mesures.get(g);if(m)return m;const P=g?.attributes?.position?.array,n=RW.length-1;if(!P||P.length<90)return patron;let a=1e9,b=-1e9;for(let i=1;i<P.length;i+=3){a=min(a,P[i]);b=max(b,P[i])}const W=new Array(n+1).fill(0);for(let i=0;i<P.length;i+=3){const j=round((P[i+1]-a)/(b-a)*n);W[j]=max(W[j],abs(P[i]))}
  for(let j=1;j<n;j++)if(W[j]<.75*min(W[j-1],W[j+1]))W[j]=(W[j-1]+W[j+1])/2;const cote=1.05*max(b-a,2*max(...W));m={a,b,W,cote,bas:(a+b-cote)/2,cle:[a,b,max(...W)].map(v=>v.toFixed(2)).join()};mesures.set(g,m);return m}
 class ToileCorps extends toile.Toile{
  constructor(n=512){super(8);this.h=n;for(const [c,k] of [[this.cf,1],[this.cr,.5]]){c.width=2*n*k;c.height=n*k}this.dos=0}
  ouvrirCorps(){const {f,r,h}=this;f.globalCompositeOperation='source-over';f.clearRect(0,0,2*h,h);r.globalCompositeOperation='source-over';r.fillStyle='#000';r.fillRect(0,0,h,h/2);r.globalCompositeOperation='lighter';f.lineJoin=f.lineCap='round';return this}
  lieu(x,y){const q=this.corps||patron,u=(y-R0)/(R1-R0);return [x*larg9(q.W,u)/larg9(RW,u),q.a+(q.b-q.a)*u]}
  // Un dessin se pose par son centre et garde ses proportions : un rond reste rond, que le torse soit trapu ou élancé. Sans centre (une ceinture), il épouse la largeur.
  centrer(A){const q=this.corps||patron;this.ancre=A;this.ech=(q.b-q.a)/(R1-R0);if(A){const u=(A[1]-R0)/(R1-R0);this.ech=sqrt(this.ech*larg9(q.W,u)/larg9(RW,u));this.la=this.lieu(...A)}return this}
  px(x,y){const q=this.corps||patron,k=this.h/q.cote,A=this.ancre,[X,Y]=A?[this.la[0]+(x-A[0])*this.ech,this.la[1]+(y-A[1])*this.ech]:this.lieu(x,y);return [(clamp(X,-q.cote/2,q.cote/2)+q.cote/2)*k+this.dos*this.h,(q.bas+q.cote-Y)*k]}
  get metre(){return this.h/(this.corps||patron).cote*(this.ech??1)}
 }
 const {balafre,coudre,plaque}=cicatrices,m=c=>P=>P.map(([x,y])=>[x*c,y]),encre=(p,c)=>me(c,p,.2)
 C.liste={
  taillade:{ou:[-.02,.33],nom:'Grande taillade',deux:1,d(t,c,w){balafre(t,m(c)([[-.24,.52],[-.1,.42],[.06,.3],[.2,.14]]),.0125,w,{g:5})}},
  coeur:{ou:[.14,.43],nom:'Croix au cœur',d(t,c,w){balafre(t,m(c)([[.19,.5],[.14,.43],[.08,.36]]),.0105,w,{g:7});balafre(t,m(c)([[.08,.5],[.14,.43],[.2,.37]]),.0105,w,{g:8})}},
  griffes:{ou:[.19,.28],nom:'Coups de griffes',d(t,c,w){for(let i=0;i<4;i++)balafre(t,m(c)([[.29-.01*i,.36-.052*i],[.2-.01*i,.3-.052*i],[.09,.25-.05*i]]),.0095,w,{g:20+i,plis:0})}},
  flanc:{ou:[.235,.235],nom:'Flanc recousu',d(t,c,w){const L=balafre(t,m(c)([[.27,.33],[.22,.24],[.2,.13]]),.0095,w,{g:9,plis:0});coudre(t,L,.032,.025)}},
  ventre:{ou:[0,.15],nom:'Ventre recousu',deux:1,d(t,c,w){const L=balafre(t,m(c)([[-.16,.16],[-.05,.135],[.07,.14],[.17,.17]]),.01,w,{g:10,plis:0});coudre(t,L,.034,.026)}},
  fleches:{ou:[.127,.353],nom:'Pointes de flèche',d(t,c,w){for(const [x,y] of [[.12,.46],[.19,.33],[.07,.27]]){t.tache(x*c,y,.034,.034,[[0,w.halo,.5],[1,w.halo,0]]);for(let i=0;i<7;i++){const q=tau*i/7,l=.017+.008*(i%2);t.ruban([[x*c,y],[x*c+l*sin(q),y+l*cos(q)]],u=>.0046*(1-u),w.coeur,1)}t.tache(x*c,y,.011,.011,[[0,w.bord,1],[.6,w.coeur,1],[1,w.coeur,0]]);t.bosse(x*c,y,.02,.02,.5);t.bosse(x*c,y,.01,.01,0,1)}}},
  brulure:{ou:[.215,.485],nom:'Épaule brûlée',d(t,c,w,peau){plaque(t,.215*c,.485,.115,.1,.3*c,w,peau,43)}},
  clan:{ou:[0,.41],nom:'Rune de clan',tatou:1,dos:1,deux:1,d(t,c,w,peau,en){const e=encre(peau,en),x=0,y=.41,A=.128,rond=(r9,a,b)=>Array.from({length:15},(_,i)=>{const q=mix(a,b,i/14);return [x+r9*sin(q),y+r9*cos(q)]});for(let k=0;k<4;k++){const q=k*PI/2;t.ruban(rond(A,q+.2,q+PI/2-.2),u=>.0092*(.55+.45*sin(PI*u)),e,.96);t.ruban(rond(A-.021,q+.13,q+PI/2-.13),.0036,e,.96);const p=(r,o)=>[x+r*sin(q+o),y+r*cos(q+o)];t.aplat([p(A-.03,0),p(A,-.1),p(A+.034,0),p(A,.1)],e,.96)}const tr=(P,ep)=>t.ruban(P.map(([u,v])=>[x+u,y+v]),u=>ep*(.6+.4*sin(PI*u)),e,.96);tr([[-.078,-.036],[-.035,.03],[-.004,-.016],[.03,.058],[.08,-.036]],.0098);tr([[.004,-.036],[.03,.012],[.052,-.036]],.0062);tr(t.courbe([[-.066,-.06],[-.036,-.05],[-.008,-.064],[.02,-.052],[.046,-.064],[.066,-.056]],4),.0062);t.point(x-.036,y+.062,.0135,e,.96)}},
  traitre:{ou:[.115,.38],nom:'Coup dans le dos',dos:1,d(t,c,w){const L=balafre(t,m(c)([[.11,.44],[.12,.38],[.115,.32]]),.0115,w,{g:12});coudre(t,L,.026,.028)}},
  // Trois griffures courtes sur le devant de l'épaule, ouvertes en éventail comme les doigts d'une patte. Dans le dos, jamais plusieurs balafres côte à côte : elles rappelleraient le fouet.
  patte:{ou:[.215,.455],nom:'Patte d’ours',d(t,c,w){[[1.06,.200,.098,.0118],[.58,.222,.088,.0138],[.10,.192,.100,.0112]].forEach(([a,r0,r1,l],i)=>balafre(t,m(c)([0,.33,.67,1].map(u=>{const q=a+.3-.6*u,r9=mix(r0,r1,u);return [.13+r9*cos(q),.37+r9*sin(q)]})),l,w,{g:50+i,plis:0,griffe:1}))}},
  soleil:{ou:[0,.42],nom:'Le soleil',tatou:1,deux:1,d(t,c,w,peau,en){const e=encre(peau,en),x=0,y=.42;const P=[];for(let i=0;i<=30;i++){const q=tau*i/30;P.push([x+.056*sin(q),y+.056*cos(q)])}t.ruban(P,.0052,e,.96);for(let i=0;i<16;i++){const q=tau*i/16,l=i%2?.036:.062,s=.12,p=(r,o)=>[x+r*sin(q+o),y+r*cos(q+o)];t.aplat([p(.066,-s),p(.066+l,0),p(.066,s)],e,.96)}t.point(x,y,.017,e,.96)}},
  runes:{ou:[0,.36],nom:'Cercle de runes',tatou:1,deux:1,d(t,c,w,peau,en){const e=encre(peau,en),x=0,y=.36,R0=.13,G=[[[0,-1],[0,1],[.6,.4]],[[-.5,-1],[-.5,1],[.5,-.2],[.5,1]],[[-.6,.3],[0,1],[0,-1]],[[-.4,-1],[-.4,1],[.5,.4],[-.4,0],[.5,-1]],[[.4,1],[-.4,.2],[.4,-.2],[-.4,-1]],[[-.5,-.9],[.5,.9]]];for(const r9 of [R0-.03,R0+.03]){const P=[];for(let i=0;i<=44;i++){const q=tau*i/44;P.push([x+r9*sin(q),y+r9*cos(q)])}t.ruban(P,.0036,e,.96)}for(let i=0;i<14;i++){const q=tau*i/14,g=G[i%6];t.ruban(g.map(([a,b])=>{const X=a*.013,Y=R0+b*.0185;return [x+X*cos(q)+Y*sin(q),y-X*sin(q)+Y*cos(q)]}),.0036,e,.96)}}},
  ailes:{ou:[0,.44],nom:'Ailes au dos',tatou:1,dos:1,deux:1,d(t,c,w,peau,en){const e=encre(peau,en);for(const s of [-1,1]){t.ruban(t.courbe([[s*.03,.5],[s*.12,.57],[s*.24,.55]]),u=>.011*(1-.6*u),e,.96);for(let i=0;i<9;i++){const u=i/8,x=mix(.05,.25,u),y=.545+.02*sin(PI*u),l=mix(.36,.13,u*u),q=mix(.05,.5,u);t.aplat(t.courbe([[s*x,y],[s*(x+.016+l*.3*sin(q)),y-l*.5],[s*(x+l*sin(q)*.7),y-l],[s*(x-.014+l*.3*sin(q)),y-l*.55],[s*x,y]],5),e,.9);t.ruban([[s*x,y-.01],[s*(x+l*sin(q)*.62),y-l*.9]],.0018,me(peau,e,.2),.9)}}}},
  entrelacs:{nom:'Ceinture d’entrelacs',tatou:1,deux:1,d(t,c,w,peau,en){const e=encre(peau,en);for(const q of [0,PI*2/3,PI*4/3]){const P=[];for(let i=0;i<=60;i++){const u=i/60;P.push([mix(-.36,.36,u),.12+.024*sin(u*PI*8+q)])}t.ruban(P,.0082,e,.96);t.ruban(P,.0036,me(peau,e,.18),.95)}}}}
 C.propre=L=>{const vu=new Set(),out=[];for(const o of Array.isArray(L)?L:[]){const id=Array.isArray(o)?C.alias[o[0]]||o[0]:'';if(!C.liste[id]||vu.has(id)||out.length>=C.max)continue;vu.add(id);out.push([id,[1,-1,0].includes(o[1])?o[1]:1,clamp(Number.isFinite(o[2])?o[2]:.6)])}return out}
 C.peindre=(t,L,peau,en,corps=null)=>{t.corps=corps;t.ouvrirCorps();for(const q of [1,0])for(const [k,cote,age] of L){const o=C.liste[k];if(!o||+!!o.tatou!==q)continue;t.dos=o.dos?1:0;for(const c of o.deux?[cote||1]:cote?[cote]:[1,-1]){t.centrer(o.ou&&[o.ou[0]*c,o.ou[1]]);o.d(t,c,cicatrices.tons(peau,age),peau,en)}}return t.centrer(null)}
 // Une image du torse pour le rayon : une silhouette, et la marque dessus.
 let essai=null
 C.vignette=(id,peau,en)=>{const c=document.createElement('canvas');c.width=c.height=128;c.className='photo';const g=c.getContext('2d'),t=C.peindre(essai??=new ToileCorps(256),[[id,1,.55]],peau,en),css=toile.css;g.fillStyle='#4a5a7c';g.fillRect(0,0,128,128);g.save();g.beginPath();g.moveTo(34,14);g.bezierCurveTo(8,18,10,44,16,62);g.bezierCurveTo(20,86,22,102,28,122);g.lineTo(100,122);g.bezierCurveTo(106,102,108,86,112,62);g.bezierCurveTo(118,44,120,18,94,14);g.bezierCurveTo(76,20,52,20,34,14);g.closePath();const d=g.createLinearGradient(20,10,108,124);d.addColorStop(0,css(me(peau,0xffffff,.18)));d.addColorStop(1,css(me(peau,0x3a1a14,.32)));g.fillStyle=d;g.fill();g.clip();const o=C.liste[id];g.drawImage(t.cf,o.dos?256:0,0,256,256,0,0,128,128);g.restore();return c}
 C.Toile=ToileCorps;return C
})()
//@@ visage.js
'use strict'
// Le visage : ses choix, sa sauvegarde et la tête posée sur chaque chevalier. Tout est gratuit, tout se change devant le miroir (miroir.js).
// On le voit quand le heaume cède en plein duel, et en ville si l'on choisit d'aller tête nue. Les rivaux ont le leur.
const traits={
 peau:[0xfbd3b0,0xf0bd8c,0xd9a06c,0xc08050,0x9a5430,0x7d4a2e,0x5c3524,0x40241a],
 cheveux:[0x1f1a1c,0x3a2418,0x6b3f22,0xa8662e,0xd9a648,0xf0dca0,0xb5401f,0xb9b4ae,0xf4f1ea,0x2f62d8,0xd6508a,0x2f9a6a],
 yeux:[0x3a2418,0x8a5420,0x8f8a2c,0x3f9a52,0x2f86d4,0x74869c,0x8a4fc4,0xc8882a,0x1f6a5a,0x7ac0e8,0xb8302a,0xd8b030,0xd878a8,0x1c1a22],
 coupe:{court:'Court',ras:'Ras',pics:'En pics',crete:'Crête',boucle:'Bouclé',afro:'Afro',carre:'Carré',long:'Long',queue:'Queue de cheval',tresses:'Tresses',chignon:'Chignon',chauve:'Couronne',nu:'Crâne nu'},
 barbe:{non:'Sans barbe',moustache:'Moustache',bouc:'Bouc',pleine:'Barbe courte',longue:'Barbe longue'},
 signe:{non:'Aucun',rousseur:'Taches de rousseur',grain:'Grain de beauté',balafre:'Balafre',peinture:'Peinture de guerre',cache:'Cache-œil'}
}
// Les formes viennent de tetes.js et mines.js, les dessins de toile.js et cicatrices.js. Une liste s'allonge par la FIN : le code de chevalier compte les rangs.
const noms9=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,v.nom??v]))
Object.assign(traits,{tete:noms9(tetes.formes),nez:noms9(tetes.nez),oreilles:noms9(tetes.oreilles),boucles:tetes.boucles,oeil:noms9(tetes.yeux),sourcil:noms9(mines.sourcils),bouche:noms9(mines.bouches),
 cils:{courts:'Courts',aucun:'Aucun',longs:'Longs',ailes:'En aile'},pupille:{ronde:'Ronde',fendue:'Fendue',etoile:'Étoile',losange:'Losange',croix:'Croix',anneau:'Anneau',coeur:'Cœur'},
 taches:toile.taches,grain:toile.grains,rides:toile.rides,fard:toile.fards,peinture:noms9(toile.peintures)})
const visageNeuf={v:2,peau:4,ton:0,cheveux:0,yeux:1,coupe:'court',barbe:'non',signe:'non',nue:false,fait:false,tete:'ronde',joues:0,menton:0,machoire:0,oreilles:'rondes',boucles:'non',nez:'bouton',nezT:0,oeil:'ronds',oeilT:0,oeilX:0,oeilY:0,oeilR:0,iris:null,iris2:null,pupille:'ronde',cils:'courts',
 sourcil:'naturels',sourcilT:0,sourcilY:0,sourcilC:null,bouche:'simple',levres:null,taches:'non',grain:'non',grainCote:1,rides:'non',fard:'non',fardC:0x2a1a2a,peinture:'non',peintureC:0xb02222,peintureCote:1,encre:0x1c2c3c,cicatrices:[],corps:[]}
// Ce que chaque trait accepte. liste : une clef de traits ; part : de -1 à 1 ; gamme : une place sur la ligne des peaux ; teinte : une couleur, ou rien.
// Le code de chevalier suit cet ordre : on ajoute à la FIN. coiffures.js complète par champs9.push(…) avec les siens.
const champs9=[['peau','gamme',7],['ton','part',4],['tete','liste',4],['joues','part',3],['menton','part',3],['machoire','part',3],['oreilles','liste',4],['boucles','liste',3],['nez','liste',4],['nezT','part',3],['bouche','liste',4],['levres','teinte'],['oeil','liste',5],['oeilT','part',3],['oeilX','part',3],['oeilY','part',3],['oeilR','part',3],
 ['yeux','rang',4],['iris','teinte'],['iris2','teinte'],['pupille','liste',3],['cils','liste',3],['sourcil','liste',4],['sourcilT','part',3],['sourcilY','part',3],['sourcilC','teinte'],['taches','liste',3],['grain','liste',3],['grainCote','cote'],['rides','liste',2],['fard','liste',4],['fardC','teinte'],['peinture','liste',5],['peintureC','teinte'],['peintureCote','cote'],['encre','teinte'],['cicatrices','marques'],['corps','marques'],
 ['cheveux','rang',5],['coupe','liste',6],['barbe','liste',5]].map(([k,t,b])=>({k,t,b}))
// Deux visages sur trois ont de grands yeux : c'est la famille. Les yeux fins restent un choix. r() rend un nombre de 0 à 1.
const grandsYeux=['ronds','grands','doux','ronds','amande','tombants','ecarquilles','felins'],oeilAuSort=r=>r()<.68?grandsYeux[Math.floor(r()*grandsYeux.length)]:Object.keys(traits.oeil)[Math.floor(r()*Object.keys(traits.oeil).length)]
const teinte8=c=>Number.isInteger(c)&&c>=0&&c<=0xffffff,marques8={cicatrices:L=>cicatrices.propre(L),corps:L=>cicatricesCorps.propre(L)}
// Un visage lu quelque part (sauvegarde, code, autre joueur) : chaque trait abîmé retombe sur celui de départ, les autres restent.
function visagePropre(q){
 const v={...visageNeuf,...q&&typeof q==='object'?q:{}}
 for(const {k,t} of champs9){const x=v[k],n=visageNeuf[k];if(t==='liste')v[k]=(k==='coupe'||k==='barbe')&&typeof x==='string'&&/^[a-z0-9]{1,20}$/i.test(x)||traits[k]&&Object.hasOwn(traits[k],x)?x:n;else if(t==='part')v[k]=Number.isFinite(x)?clamp(x,-1,1):0;else if(t==='gamme')v[k]=Number.isFinite(x)&&x>=0&&x<=7?x:n
  else if(t==='rang')v[k]=traits[k]?.[x]!==undefined?x:n;else if(t==='teinte')v[k]=teinte8(x)?x:n;else if(t==='cote')v[k]=x===-1?-1:1;else if(t==='marques')v[k]=marques8[k](x)}
 // Les signes d'avant la V10 : la même marque, mieux dessinée.
 if(v.signe!=='non'){const s=v.signe;if(s==='rousseur')v.taches='rousseur';if(s==='grain')v.grain='joue';if(s==='peinture'){v.peinture='barres';v.peintureC=0x1742bc}if(s==='balafre'||s==='cache')v.cicatrices=cicatrices.propre([[s==='cache'?'bandeau':'oeil',s==='cache'?-1:1,.7],...v.cicatrices]);v.signe='non'}
 v.v=2;return v
}
const visage=visagePropre(keep.get('visage',{}))
// ---- Le visage dans le code de chevalier ------------------------------------------------------------------
// À la suite des douze signes : un bit par trait, zéro s'il est resté celui de départ, un suivi de sa valeur sinon ; cinq bits par signe, et un signe de contrôle.
// Un trait inconnu d'une vieille version se lit comme absent, un trait nouveau aussi : les codes d'hier et de demain se comprennent.
// Deux valeurs que le code ne distingue pas sont la même : un code relu puis récrit ne change donc jamais, et sert de nom sûr.
const bits9=({k,t,b},x)=>{
 const B=[],met=(n,b9)=>{for(let i=b9;i--;)B.push(n>>i&1)}
 if(t==='liste'){const i=Object.keys(traits[k]).indexOf(x);if(i<0||i>=2**b)return null;met(i,b)}else if(t==='part')met(round9((clamp(x,-1,1)+1)/2*(2**b-2)),b);else if(t==='gamme')met(round9(clamp(x,0,7)*18),b);else if(t==='rang')met(clamp(x,0,2**b-1),b);else if(t==='cote')met(x===-1?1:0,1)
 else if(t==='teinte'){met(x===null?0:1,1);if(x!==null)for(const d of [19,11,3])met(x>>d&31,5)}
 else{const L=Object.keys((k==='corps'?cicatricesCorps:cicatrices).liste);met(x.length,3);for(const [id,c,a] of x){met(L.indexOf(id),5);met(c===1?1:c===-1?2:0,2);met(round9(a*7),3)}}
 return B
}
function codeVisage(v){
 const B=[];for(const c of champs9){const x=v[c.k]===undefined?null:bits9(c,v[c.k]);if(!x||x.join('')===bits9(c,visageNeuf[c.k])?.join('')){B.push(0);continue}B.push(1);if(c.t!=='cote')B.push(...x)}
 while(B.length&&!B.at(-1))B.pop();if(!B.length)return '';while(B.length%5)B.push(0);let s='';for(let i=0;i<B.length;i+=5)s+=digits[B[i]*16+B[i+1]*8+B[i+2]*4+B[i+3]*2+B[i+4]];return s+checkDigit(s)
}
function lireVisage(s){
 if(!s||s.length<2||s.length>120||checkDigit(s.slice(0,-1))!==s.at(-1))return null
 const B=[];for(const c of s.slice(0,-1)){const n=digits.indexOf(c);if(n<0)return null;for(let i=5;i--;)B.push(n>>i&1)}
 let p=0;const lit=b=>{let n=0;for(let i=0;i<b;i++)n=n*2+(B[p++]||0);return n},v={},teinte=()=>[19,11,3].reduce((c,d)=>{const n=lit(5);return c|(n<<3|n>>2)<<d-3},0)
 for(const {k,t,b} of champs9){if(!lit(1))continue;if(t==='liste')v[k]=Object.keys(traits[k])[lit(b)];else if(t==='part')v[k]=lit(b)/(2**b-2)*2-1;else if(t==='gamme')v[k]=lit(b)/18;else if(t==='rang')v[k]=lit(b);else if(t==='cote')v[k]=-visageNeuf[k];else if(t==='teinte')v[k]=lit(1)?teinte():null
  else{const L=Object.keys((k==='corps'?cicatricesCorps:cicatrices).liste);v[k]=Array.from({length:lit(3)},()=>[L[lit(5)],[0,1,-1,1][lit(2)],lit(3)/7])}}
 return visagePropre(v)
}
const round9=Math.round
// Un visage aux teintes résolues, prêt à porter : des couleurs à la place des rangs.
const teintesDe=v=>{const p=teint.peauDe(v.peau,v.ton||0),c=v.cicatrices||[];return {...v,peau:p,cheveux:v.cheveuxC??traits.cheveux[v.cheveux]??v.cheveux,yeux:v.iris??traits.yeux[v.yeux]??v.yeux,yeux2:v.iris2??null,pupille:max(1,Object.keys(traits.pupille).indexOf(v.pupille)+1),bandeau:cicatrices.bandeau(c)}}
// Une tête d'habitant, agrandie à la taille du chevalier. Membre 6 : ce qui se ferme quand on cligne.
const tailleTete=1.5,hautTete=1.34,poseTete=.1-hautTete*tailleTete
// ---- Le crâne -------------------------------------------------------------------------------------
// C'est l'objet que lit coiffures.js. craneDe(v) rend la tête d'un visage v (passé par teintesDe) ; sans argument, celle de départ.
// Repère local de la tête, celui de forgerVisage avant tailleTete et poseTete : le visage regarde vers -z, +x est à sa droite, y monte.
//  C.y                  hauteur du centre du crâne (1.34) ; tous les Y ci-dessous se comptent depuis ce centre
//  C.rx C.ry C.rz C.z   rayons du crâne et recul de son centre (environ .265 .28 .25 et .01 ; ils changent avec la tête choisie)
//  C.peau(h,e,k)        un point de la peau et sa normale [x,y,z,nx,ny,nz]. h tourne autour de la tête (0 devant, PI/2 vers +x, PI derrière),
//                       e monte (0 à mi-hauteur, PI/2 au sommet, négatif vers le cou), k écarte de la peau, en mètres
//  C.devant(x,Y,k)      le même point, cherché de face
//  C.lisiere(h)         e de la ligne des cheveux tout autour : front, golfes, tempes, tour d'oreille, nuque. Au-dessus, c'est du cuir chevelu
//  C.machoire(h)        [x,y,z,nx,ny,nz] du bord de la mâchoire, du menton (h=0) à l'oreille (h=±1.5)
//  C.oreille            {h,x,Y,z,haut,large,pointe} l'oreille droite, l'autre est en miroir : une mèche passe devant, derrière ou dessus
//  C.sourcil C.oeil     Y de l'arcade et des yeux ; C.oeilX leur écart. C.nez {Y,z} bas du nez et avancée de sa pointe
//  C.levre {Y,w}        haut de la lèvre du haut et demi-largeur de la bouche : la moustache se pose dessus. C.menton {Y,z} le point le plus bas
//  C.cou {r,Y}          rayon du cou et bas de la tête ; C.cle change quand la forme change (craneDe garde les derniers crânes : l'appeler ne coûte rien)
// La mâchoire descend quand la bouche s'ouvre : une barbe suit si sa matière reprend teint.mouvement et l'uniforme p.fig.u.uVie, en repère de tête
// (points donnés par C, moins C.y). Le maillage posé dans p.face prend l'échelle tailleTete et la hauteur poseTete ; ou .1 si l'on ôte C.y.
// Une couronne inclinée vers l'arrière dégage le front : A son ouverture, B sa bascule.
const lisiere9=(h,A=1.55,B=.58)=>{const s=cos(h)*sin(B),R0=hypot(cos(B),s);return atan2(s,cos(B))+Math.asin(clamp(cos(A)/R0,-1,1))}
const cranes9=new Map()
function craneDe(v){
 const g=tetes.gabarit(v||{});if(cranes9.has(g.cle))return cranes9.get(g.cle)
 const y=hautTete,O=tetes.O,f=tetes.champ({...g,zo:0}),S=tetes.devant(f),rend=(x,Y,z,n,k)=>[x+n[0]*k,y+Y+n[1]*k,z+n[2]*k,n[0],n[1],n[2]]
 const C={y,cle:g.cle,sourcil:g.oeil[1]+.1,oeil:g.oeil[1],oeilX:g.oeil[0],nez:{Y:g.np[0]-g.np[2],z:g.np[1]-g.np[2]},oreille:{h:1.6,x:.262,Y:-.012,z:.022,haut:.066*g.O.h,large:.07*g.O.l,pointe:g.O.p},gabarit:g,champ:f}
 C.peau=(h,e,k=0)=>{const s=tetes.sens(h,e),q=tetes.toucher(f,O,s),x=O[0]+s[0]*q,Y=O[1]+s[1]*q,z=O[2]+s[2]*q;return rend(x,Y,z,tetes.pente(f,x,Y,z),k)}
 C.devant=(x,Y,k=0)=>{const q=S(x,Y);return rend(x,Y,q[2],[q[3],q[4],q[5]],k)}
 C.lisiere=h=>lisiere9(h)
 // Le bord de la mâchoire, cherché en montant depuis le cou : d'abord la peau du cou, puis le dessous qui regarde le sol, puis l'arête où elle se redresse.
 // Dans l'autre sens, on s'arrêterait au creux sous la lèvre.
 C.machoire=(h,k=0)=>{const ny=e=>C.peau(h,e)[4];let e=-1.3,dessous=false,a=null;for(;e<-.2;e+=.045){const n=ny(e);if(n<-.6)dessous=true;else if(dessous){a=e;break}}if(a===null)return C.peau(h,Math.asin((-.165-.035*cos(h))/.28),k);let b=a-.045;for(let i=0;i<5;i++){const m=(a+b)/2;ny(m)<-.6?b=m:a=m}return C.peau(h,a,k)}
 const c=C.peau(PI/2,.12),d=C.peau(PI,.12),m=C.machoire(0),haut=C.peau(0,PI/2);C.rx=c[0];C.rz=(d[2]-C.peau(0,.75)[2]*1.12)/2;C.z=d[2]-C.rz;C.ry=haut[1]-y;C.menton={Y:m[1]-y,z:m[2]}
 const w=mines.bouches[v?.bouche]||mines.bouches.simple;C.levre={Y:min(-.14,g.np[0]-.076)+w.h,w:w.w};C.cou={r:.108,Y:-.3}
 if(cranes9.size>24)cranes9.delete(cranes9.keys().next().value);cranes9.set(g.cle,C);return C
}
// ---- Cheveux et barbe -------------------------------------------------------------------------------
// coiffures.js remplace ces deux fonctions, ou les met à null et pose ses propres maillages par coiffeurs.poser(p,v,C) : p.face est la tête,
// déjà en place, v le visage aux teintes résolues, C son crâne. Appelé à chaque visage nouveau, après la peau.
const coiffeurs={poser:null,cheveux:null,barbe:null}
coiffeurs.cheveux=(M,v,C,camp)=>{
 const y=C.y,c=v.cheveux,s=v.peau
 // ---- Cheveux. Une calotte inclinée vers l'arrière dégage le front ; les mèches suivent son bord.
 const A=1.55,B=.58,bord=(h,k=1,a=A)=>{const Y=cos(a)*cos(B)+sin(a)*cos(h)*sin(B),Z=-(sin(a)*cos(h)*cos(B)-cos(a)*sin(B));return [.268*k*sin(a)*sin(h),y+.012+.285*k*Y,.012+.264*k*Z]}
 const calotte=(k=1.045,teinte=c)=>M.ball(0,y+.012,.012,.268*k,.285*k,.264*k,teinte,0,24,{cap:A,rx:B,shade:.2}),meche=(p,r,L,o={})=>M.at(p[0],p[1],p[2],o.ry||0,()=>M.ball(0,0,0,r,L,o.plat||r,o.c??c,0,9,{shade:.26}),{rz:o.rz||0,rx:o.rx||0})
 const semis=(n,k,fn)=>{for(let i=0;i<n;i++){const h=i*2.39996,a=A*sqrt((i+.5)/n);fn(bord(h,k,a),h,a,i)}},rideau=(n,de,a,Y,L,r,rentre=0)=>{for(let i=0;i<n;i++){const h=de+(a-de)*i/(n-1);meche([.268*sin(h),y+Y+(i%2?.012:0),.012-.262*cos(h)],r,L,{ry:-h,rx:rentre})}}
 const frange=(n,l,r,L,rz)=>{for(let i=0;i<n;i++){const u=-1+2*i/(n-1),p=bord(u*l,1.055);meche(p,r,L,{rz:typeof rz==='function'?rz(u):rz,ry:-u*l*.8})}},anneau=(x,Y,z,r,teinte)=>M.lathe(x,Y,z,[[r*.8,-.016],[r,0],[r*.8,.016]],teinte,0,14)
 const q=v.coupe
 if(q==='ras')calotte(1.045)
 if(q==='court'){calotte();frange(11,1.35,.038,.07,.62);semis(26,1.05,(p,h,a)=>a>.3&&meche(p,.05,.075,{ry:-h,rx:-.5}));for(const f of [-1,1])meche([f*.258,y-.01,-.075],.024,.06);rideau(17,1.72,tau-1.72,-.1,.06,.042)}
 if(q==='pics'){calotte();semis(54,1.0,(p,h,a,i)=>{const n=[p[0]/.268,(p[1]-y)/.285,p[2]/.264],L=hypot(...n);M.at(...p,atan2(n[0],n[2]),()=>M.lathe(0,0,0,[[.046,-.01],[.034,.055],[0,.13+.035*(i%3)]],c,0,7,{fade:.72}),{rx:Math.acos(clamp(n[1]/L,-1,1))+.12})})}
 if(q==='crete'){calotte(1.045,mixColor(s,c,.42));for(let i=0;i<13;i++){const b=.98-i*.235,L=.2+.09*sin(i/12*PI);M.at(0,y+.012+.285*cos(b),.012-.264*sin(b),0,()=>M.lathe(0,0,0,[[.055,-.02],[.05,.07],[.03,L*.7],[0,L]],i%2?c:mixColor(c,0xffffff,.12),0,9,{sx:.52,fade:.66}),{rx:-b})}}
 if(q==='boucle'){calotte();semis(58,1.07,(p,h,a,i)=>meche([p[0]*(1+.04*(i%3)),p[1]+.012*(i%2),p[2]],.05+.008*(i%3),.05));rideau(15,1.74,tau-1.74,-.11,.05,.052)}
 if(q==='afro'){semis(96,1.3,(p,h,a,i)=>meche([p[0],p[1]+.03,p[2]+.03],.068+.01*(i%3),.068));calotte(1.1)}
 if(q==='carre'){calotte();rideau(27,1.02,tau-1.02,-.055,.155,.04,.05);frange(13,1.12,.03,.056,0)}
 if(q==='long'){calotte();rideau(25,1.16,tau-1.16,-.1,.2,.042);rideau(17,1.7,tau-1.7,-.27,.17,.05,-.05);frange(10,1.2,.034,.085,u=>u<0?-.85:.85)}
 if(q==='queue'){calotte();frange(9,1.3,.03,.06,.5);anneau(0,y+.17,.262,.066,camp);for(let i=0;i<9;i++)meche([.012*(i%2?1:-1),y+.15-i*.066,.32+.055*sin(i*.55)],.078-.0062*i,.07)}
 if(q==='tresses'){calotte();frange(10,1.25,.03,.062,u=>u<0?-.7:.7);for(const f of [-1,1]){for(let i=0;i<9;i++)meche([f*(.262-.004*i)+(i%2?.013:-.013),y-.05-i*.052,-.1-.006*i],.042-.0018*i,.038,{rz:i%2?.6:-.6});anneau(f*.226,y-.505,-.15,.032,gold);meche([f*.226,y-.545,-.15],.026,.04)}}
 if(q==='chignon'){calotte();frange(9,1.3,.028,.056,u=>u<0?-.8:.8);M.ball(0,y+.26,.15,.115,.1,.112,c,0,14,{shade:.25});anneau(0,y+.205,.125,.092,gold);for(let i=0;i<7;i++){const h=i*tau/7;meche([.07*sin(h),y+.275,.15+.07*cos(h)],.04,.034)}for(const f of [-1,1])meche([f*.262,y-.055,-.09],.015,.085)}
 if(q==='chauve')rideau(29,1.42,tau-1.42,-.035,.07,.036)
}
coiffeurs.barbe=(M,v,C)=>{
 const y=C.y,c=v.cheveux,meche=(p,r,L,o={})=>M.at(p[0],p[1],p[2],o.ry||0,()=>M.ball(0,0,0,r,L,o.plat||r,o.c??c,0,9,{shade:.26}),{rz:o.rz||0,rx:o.rx||0})
 // ---- Barbes : elles partent de la mâchoire.
 const poil=(h,Y,r,L,o)=>meche([.238*sin(h),y+Y,-.232*cos(h)],r,L,{ry:-h,...o}),moustache=()=>{for(const f of [-1,1]){M.ball(f*.045,y-.096,-.262,.052,.021,.02,c,0,9,{rz:-f*.22});M.ball(f*.094,y-.1,-.25,.028,.015,.016,c,0,8,{rz:f*.5})}},w=v.barbe
 if(w!=='non')moustache()
 if(w==='bouc')for(let i=-1;i<2;i++)meche([i*.03,y-.215,-.222],.03,.055-.012*abs(i),{rx:.2})
 if(w==='pleine'||w==='longue'){for(let i=0;i<17;i++){const h=-1.32+i*2.64/16;poil(h,-.165-.035*cos(h),.042,.058)}for(let i=0;i<9;i++){const h=-.72+i*1.44/8;poil(h,-.225,.042,.05,{rx:.25})}M.ball(0,y-.185,-.075,.205,.095,.165,mixColor(c,0,.12),0,16)}
 if(w==='longue')for(let j=0;j<3;j++)for(let i=-2+(j>1?1:0);i<3-(j>1?1:0);i++)meche([i*(.05-.008*j),y-.27-j*.07,-.275-.012*j],.036,.064)
}
function forgerVisage(v,camp){
 const M=new Mason(true),C=craneDe(v),y=C.y,s=v.peau,oeil=()=>{M.limb=[0,0,0,6]},tete=()=>{M.limb=[0,0,0,0]},ferme={sway:(y+.012)*tailleTete+poseTete},face=mixColor(s,0xffffff,.03);tete()
 // Un point de la peau, à la hauteur Y et à l'écart x : les marques épousent le visage.
 const peauEn=(x,Y,k=1)=>-.262*k*sqrt(max(.02,1-(x/.268)**2-(Y/.282)**2))
 M.at(0,poseTete,0,0,()=>{
  M.lathe(0,y-.42,0,[[.13,0],[.1,.1],[.1,.2]],mixColor(s,0x4a1c10,.14),0,14);M.ball(0,y,0,.268,.282,.262,face,0,30)
  for(const f of [-1,1]){M.ball(f*.268,y-.015,.01,.04,.062,.045,s,0,10);M.ball(f*.276,y-.015,-.012,.02,.036,.028,mixColor(s,0x7a2a1a,.24),0,8);M.ball(f*.152,y-.075,-.203,.052,.032,.02,blush(s),0,12)}
  M.ball(0,y-.05,-.266,.036,.036,.045,mixColor(s,0xe0604a,.16),0,12)
  // Les yeux : blanc, iris, pupille, éclat, et la ligne des cils qui reste seule quand la paupière tombe.
  oeil();for(const f of [-1,1]){if(v.signe==='cache'&&f<0)continue
   M.ball(f*.1,y+.008,-.228,.048,.06,.03,0xfffaf2,0,14,ferme);M.ball(f*.098,y+.005,-.243,.034,.046,.024,v.yeux,0,14,ferme);M.ball(f*.097,y+.005,-.257,.018,.027,.014,0x17121a,0,10,ferme);M.ball(f*.097-.013,y+.025,-.266,.0105,.013,.008,0xffffff,0,7,ferme)
   for(let i=-2;i<3;i++)M.box(f*.1+i*.019,y+.066-i*i*.0042,-.252+i*i*.0025,.023,.011,.016,0x1c1418,0,{...ferme,rz:-i*.3})
  }
  tete() // les sourcils et la bouche changent avec l'humeur : voir forgerMine (plaies.js)
  coiffeurs.cheveux?.(M,v,C,camp);coiffeurs.barbe?.(M,v,C)
  // ---- Petits signes.
  if(v.signe==='rousseur')for(const f of [-1,1])for(const [x,Y] of [[.05,-.03],[.108,-.055],[.142,-.04],[.176,-.058],[.126,-.092],[.164,-.1]])M.ball(f*x,y+Y,peauEn(x,Y)-.012,.0085,.0085,.008,mixColor(s,0x8a3a1a,.55),0,6)
  if(v.signe==='grain')M.ball(.085,y-.108,peauEn(.085,-.108),.011,.011,.01,0x2a1614,0,7)
  if(v.signe==='balafre')for(let i=0;i<12;i++){const Y=.165-i*.027;if(Y<.075&&Y>-.05)continue;const x=.09+.022*sin(i*.32);M.box(x,y+Y,peauEn(x,Y)-.001,.013+.004*sin(i),.03,.012,mixColor(s,0xffd9cc,.6),0,{ry:x*3.6,rx:-Y*3.2,rz:-.08})}
  if(v.signe==='peinture')for(const f of [-1,1])for(const [Y,l] of [[-.055,4],[-.098,3]])for(let i=0;i<l;i++){const x=.118+i*.03;M.box(f*x,y+Y,peauEn(x,Y)-(x>.115?.034-.09*abs(x-.152):.022)-(Y<-.08?.006:0),.035,.024,.014,camp,0,{ry:f*x*3.6})}
  if(v.signe==='cache'){M.ball(-.1,y+.008,-.236,.064,.068,.032,0x241c22,0,16);const N=44;for(let i=0;i<N;i++){const h=i*tau/N,Y=.062-.13*sin(h),e=sqrt(max(.2,1-(Y/.3)**2)),x=-.281*sin(h)*e;M.at(x,y+Y,-.276*cos(h)*e,-h+PI,()=>M.box(0,0,0,.044,.018,.01,0x241c22),{rz:-cos(h)*.46})}}
 },{s:tailleTete})
 return M.geometry()
}
// Pose un visage sur un chevalier. p.fig : la tête vivante (figure.js). p.tete : ce que bâtit le maçon, cheveux et barbe ; sans carte graphique, toute la tête.
function donnerVisage(p,v){
 const cle=JSON.stringify(v);if(p.traitsVus===cle)return;p.traitsVus=cle;p.traits=v;p.crane=craneDe(v)
 const g=R.software?forgerVisage(v,p.team):poilDe(v,p.team,p.crane);if(p.tete)(p.tete.geometry.dispose(),p.tete.geometry=g)
 else{p.regard={uGait:{value:new T.Vector4()},uLook:{value:new T.Vector4()}};p.face.clear();p.tete=new T.Mesh(g,R.software?new T.MeshLambertMaterial({vertexColors:true}):cityMaterial(p.regard));p.tete.castShadow=!R.software;p.tete.frustumCulled=false;p.face.add(p.tete)}
 if(!R.software)figure.porter(p,v);coiffeurs.poser?.(p,v,p.crane);if(!R.software)figure.lierPoil(p)
 const m=material(v.peau),avant=p.skinMat;p.skinMat=m;for(const q of [...[...p.hands,...p.legs].flatMap(o=>o.skin),p.bare,p.shorts.children[0]])if(q&&q.material===avant)q.material=m
 for(const o of [...p.hands,...p.legs])if(o.cap){o.cap.removeFromParent();o.cap=null}
 if(!R.software&&typeof nouveauVisage==='function')nouveauVisage(p,v)
}
const poilDe=(v,camp,C)=>{const M=new Mason(true);M.limb=[0,0,0,0];M.at(0,poseTete,0,0,()=>{coiffeurs.cheveux?.(M,v,C,camp);coiffeurs.barbe?.(M,v,C)},{s:tailleTete});return M.geometry()}
// Le visage d'un rival. Les champions et les seize de passage ont chacun le leur (figures.js) ; un ami garde celui de son code ; un habitant,
// celui qu'on lui connaît en ville ; tout autre nom tire toujours les mêmes traits.
function visageDe(nom,porte=null){
 if(porte)return teintesDe(visagePropre(porte));if(Array.isArray(nom))nom=knightName(nom)
 if(typeof figures9==='object'&&figures9[nom])return teintesDe({...visageNeuf,...figures9[nom]})
 let h=7;for(const c of nom||'Le Heaume Rouge')h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;const r=k=>{h=Math.imul(h^h>>>13,1274126177)>>>0;return h%k},un=k=>{const L=Object.keys(traits[k]);return L[r(L.length)]},p=()=>(r(21)-10)/14
 const n=folk.find(n=>nom&&(nom===n.name||nom==='Dame '+n.name||nom==='Maître '+n.name)),formes={tete:un('tete'),joues:p(),machoire:p(),menton:p(),oreilles:r(4)?'rondes':un('oreilles'),nez:un('nez'),nezT:p(),oeil:oeilAuSort(()=>r(997)/997),oeilX:p(),sourcil:un('sourcil'),bouche:un('bouche'),cils:un('cils')}
 if(n){const q=n.spec;return {...teintesDe({...visageNeuf,...formes}),peau:q.skin??skins[0],cheveux:q.hair??hairs[0],yeux:0x3a2418,coupe:traits.coupe[q.style]?q.style:'court',barbe:traits.barbe[q.beard]?q.beard:'non'}}
 const cles=Object.keys(traits.coupe),coupe=cles[r(cles.length)],dame=['long','queue','tresses','chignon','carre'].includes(coupe),C=Object.keys(cicatrices.liste)
 return teintesDe({...visageNeuf,...formes,peau:r(57)/8,cheveux:r(9),yeux:r(7),coupe,barbe:dame||r(5)<2?'non':['moustache','bouc','pleine','longue'][r(4)],taches:r(5)?'non':un('taches'),grain:r(5)?'non':un('grain'),rides:r(3)?'non':un('rides'),peinture:r(4)?'non':un('peinture'),peintureC:[0xb02222,0xf2efe6,0x1c1a1e,0xe0a020][r(4)],cicatrices:r(2)?[[C[r(20)],r(2)?1:-1,.3+r(7)/10]]:[]})
}
const garderVisage=()=>{visage.fait=true;keep.set('visage',visage);donnerVisage(a,teintesDe(visage))}
// Heaume ôté : le visage paraît, le reste de l'armure ne bouge pas.
function teteNue(p,on){if(p.outfit!=='armure'||p.corps?.tete&&!on&&!p.head.visible&&bot&&!roam.active)return;p.head.visible=!on;p.face.visible=on}
let vuA9=0
const enTeteNue=()=>roam.active&&(sheet?.tab==='visage'||pastime?.kind==='repas'||pastime?.kind==='diner'||pastime?.kind==='desserte27'||visage.nue&&!(sheet&&['heaume','cimier','armure'].includes(sheet.tab))&&pastime?.kind!=='quintaine')
listeners.push((name,e)=>{
 if(name==='round'){donnerVisage(b,visageDe(foeLook?.name,foeLook?.visage));teteNue(a,false)}
 if(name!=='draw')return
 if(roam.active)teteNue(a,enTeteNue())
 if(!R.software){const d=min(.1,max(0,(performance.now()-vuA9)/1000));vuA9=performance.now();for(const p of fighters){if(p.face.visible)figure.vivre(p,d);if(p.shorts.visible&&p.traits?.corps?.length)figure.corps(p)}}
 else for(const p of fighters)if(p.face.visible&&p.regard){const k=(t+(p===a?0:1.7))%4.3,choc=['hurt','fall','held'].includes(p.k);p.regard.uGait.value.w=choc?1:k<.14?sin(k/.14*PI):0}
})
//@@ figures.js
'use strict'
// Les figures des rivaux : un visage à chacun, qu'on reconnaît dès que le heaume tombe. Les seize de passage, les sept champions du tournoi, les huit
// Légendes. Mêmes traits que devant le miroir (visageNeuf, visage.js) ; ce qui n'est pas dit reste celui de départ. Coiffures et barbes : coiffures.js
// peut les remplacer par Object.assign(figures9[nom],{…}).
const figures9={
 // ---- De passage ---------------------------------------------------------------------------------------
 'Le Heaume Rouge':{peau:2.4,tete:'carree',machoire:.5,menton:.4,nez:'casse',oeil:'farouches',oeilT:.5,iris:0xc8882a,sourcil:'broussailleux',bouche:'fine',cicatrices:[['estafilade',1,.5],['arcade',-1,.7]],rides:'legeres',cheveux:6,coupe:'court',barbe:'moustache'},
 'Brune la Faucheuse':{peau:3.2,tete:'anguleuse',nez:'droit',oeil:'felins',iris:0x3f9a52,sourcil:'releves',bouche:'fine',levres:0x6a2438,fard:'charbon',fardC:0x141014,cicatrices:[['griffes',-1,.45]],cils:'ailes',cheveux:0,coupe:'long'},
 'Odon Tête-de-Fer':{peau:1.2,tete:'large',machoire:.6,nez:'patate',nezT:.4,oeil:'petits',oeilT:.5,iris:0x74869c,sourcil:'mono',sourcilT:.5,bouche:'large',oreilles:'chou',cicatrices:[['couture',1,.6],['front',-1,.4]],cheveux:6,coupe:'nu',barbe:'longue'},
 'Isabeau des Marais':{peau:2,ton:.4,tete:'coeur',nez:'retrousse',oeil:'tombants',iris:0x1f6a5a,sourcil:'fins',bouche:'coeur',taches:'legeres',encre:0x1f6a4a,cicatrices:[['ronces',1,.6]],cils:'longs',cheveux:1,coupe:'tresses'},
 'Le Taureau d’Ambre':{peau:4.4,tete:'poire',joues:.3,machoire:.8,nez:'epate',nezT:.5,oeil:'farouches',oeilT:.5,iris:0xd8b030,sourcil:'epais',bouche:'charnue',boucles:'anneau',peinture:'barres',peintureC:0x1c1a1e,cicatrices:[['mailles',-1,.6]],cheveux:0,coupe:'crete'},
 'Sœur Acier':{peau:.6,tete:'ovale',nez:'droit',oeil:'percants',oeilT:.5,iris:0x74869c,sourcil:'droits',bouche:'fine',cicatrices:[['oeil',-1,.8]],grain:'joue',cheveux:7,coupe:'chignon'},
 'Perceval Sans-Selle':{peau:.9,tete:'longue',menton:.7,nez:'long',oeil:'doux',iris:0x2f86d4,sourcil:'arques',bouche:'rieuse',cicatrices:[['menton',1,.7]],cheveux:4,coupe:'carre'},
 'Mahaut Poing-Dur':{peau:1.6,tete:'carree',machoire:.3,nez:'casse',oeil:'amande',iris:0x8a5420,sourcil:'epais',bouche:'boudeuse',oreilles:'chou',cicatrices:[['levre',-1,.5],['croix',1,.6]],taches:'rousseur',cheveux:6,coupe:'queue'},
 'Renart le Bref':{peau:1.4,ton:.5,tete:'coeur',joues:-.6,nez:'pointu',oeil:'malicieux',oeilT:.5,iris:0xc8882a,sourcil:'releves',bouche:'travers',oreilles:'pointues',taches:'legeres',cicatrices:[['nez',1,.7]],cheveux:3,coupe:'pics',barbe:'moustache'},
 'La Dame de Braise':{peau:4.8,tete:'anguleuse',joues:-.3,nez:'aquilin',oeil:'amande',iris:0xb8302a,sourcil:'flammes',bouche:'charnue',levres:0x8a2a3a,peinture:'flammes',peintureC:0xe8702a,cils:'ailes',cheveux:6,coupe:'long'},
 'Baudouin Double-Fond':{peau:2.2,tete:'poire',joues:.9,nez:'patate',oeil:'malicieux',oeilT:.5,iris:0x3a2418,sourcil:'naturels',bouche:'rieuse',boucles:'anneau',grain:'trois',cicatrices:[['batons',1,.5]],cheveux:2,coupe:'boucle',barbe:'bouc'},
 'Le Chevalier d’Ivoire':{peau:0,ton:-.5,tete:'ovale',nez:'petit',oeil:'endormis',oeilT:.5,iris:0x7ac0e8,sourcil:'fins',bouche:'coeur',grain:'levre',cils:'longs',cheveux:8,coupe:'carre'},
 'Gisèle Casse-Noix':{peau:3.6,tete:'ronde',joues:.6,nez:'bouton',oeil:'ecarquilles',iris:0x8a5420,sourcil:'courts',bouche:'large',taches:'constellation',cicatrices:[['rapiece',-1,.6]],cheveux:1,coupe:'afro'},
 'Thierry des Brumes':{peau:1.8,tete:'longue',nez:'droit',oeil:'fatigues',iris:0x74869c,sourcil:'tombants',bouche:'fine',rides:'marquees',encre:0x3a4a5a,cicatrices:[['runes',-1,.6]],cheveux:7,coupe:'long',barbe:'pleine'},
 'Le Corbeau bleu':{peau:5.6,tete:'anguleuse',nez:'aquilin',nezT:.4,oeil:'percants',oeilT:.5,iris:0x9ad0f0,sourcil:'droits',bouche:'fine',peinture:'loup',peintureC:0x1a4aa8,encre:0xd8e4f0,cicatrices:[['larmes',1,.6]],cheveux:0,coupe:'ras'},
 'Aude Tout-Droit':{peau:1,tete:'carree',menton:.5,nez:'droit',oeil:'ronds',iris:0xc8882a,sourcil:'fendus',bouche:'simple',peinture:'bandeau',peintureC:0xf2efe6,cicatrices:[['nez',-1,.6]],cheveux:4,coupe:'crete'},
 // ---- Les sept aux casques à dents (masques.js) : dessous, des personnes ---------------------------------------
 // mine : leur air quand rien ne presse ; ebreche : des dents cassées de longue date. Deux traits de rival, hors des listes du miroir (barbier.js les lit).
 'Kaede Sang-Froid':{peau:1.1,ton:.35,tete:'coeur',joues:-.2,nez:'petit',oeil:'amande',iris:0x4a2a16,sourcil:'fins',bouche:'simple',levres:0xb4564e,cils:'ailes',cheveux:0,coupe:'court',mine:'calme'},
 'Le Démon du Gué':{peau:1.7,ton:-.7,tete:'large',joues:.8,machoire:.4,nez:'patate',nezT:.2,oeil:'malicieux',oeilT:.5,iris:0x2f86d4,sourcil:'broussailleux',bouche:'rieuse',oreilles:'decollees',rides:'legeres',fard:'joues',fardC:0xd8443a,cicatrices:[['arcade',1,.8]],cheveux:6,coupe:'long',barbe:'pleine',mine:'rire'},
 'Dame Wen':{peau:.9,ton:.3,tete:'coeur',joues:-.2,nez:'droit',nezT:-.5,oeil:'amande',oeilT:.2,iris:0x3a2418,sourcil:'fins',bouche:'coeur',levres:0xa8242e,fard:'trait',fardC:0x1a1216,cils:'ailes',boucles:'perle',cheveux:0,coupe:'chignon',mine:'calme'},
 'Gueule-Ouverte':{peau:2.3,tete:'carree',machoire:.5,menton:-.7,nez:'casse',oeil:'malicieux',oeilT:.6,iris:0x1f6a5a,sourcil:'broussailleux',sourcilY:.7,bouche:'large',taches:'rousseur',oreilles:'entaille',boucles:'anneau',cheveux:3,coupe:'long',ebreche:3,mine:'rire'},
 'Le Gardien du Seuil':{peau:5,tete:'carree',machoire:.9,menton:.5,nez:'droit',nezT:.5,oeil:'endormis',oeilT:.2,iris:0x7a4a20,sourcil:'epais',bouche:'simple',boucles:'anneau',rides:'legeres',cheveux:0,coupe:'tresses',barbe:'longue',mine:'calme'},
 'Le Roi d’Autrefois':{peau:.6,ton:-.3,tete:'longue',joues:-.9,nez:'aquilin',nezT:.4,oeil:'fatigues',iris:0x74869c,sourcil:'tombants',bouche:'fine',rides:'burinees',cheveux:8,coupe:'long',barbe:'longue',mine:'triste'},
 'Renarde de Minuit':{peau:2.4,ton:.2,tete:'coeur',joues:-.5,nez:'retrousse',oeil:'felins',iris:0xe8a020,sourcil:'releves',bouche:'travers',levres:0x9a3a48,cils:'ailes',fard:'trait',fardC:0x1a1a2e,taches:'legeres',cheveux:0,coupe:'queue',mine:'sourire'},
 // ---- Le Tournoi des Huit Heaumes ------------------------------------------------------------------------
 'Ysoir le Bûcheron':{peau:2.6,tete:'large',joues:.3,nez:'patate',nezT:.3,oeil:'plisses',oeilT:.5,iris:0x3f9a52,sourcil:'broussailleux',sourcilT:.5,bouche:'large',cicatrices:[['patte',1,.55]],rides:'legeres',cheveux:2,coupe:'court',barbe:'longue'},
 'Dame Alizée':{peau:.4,tete:'ovale',nez:'retrousse',oeil:'grands',iris:0x7ac0e8,sourcil:'arques',bouche:'coeur',levres:0xd0506a,cils:'longs',fard:'ombre',fardC:0x3a5a9a,cicatrices:[['fleche',-1,.7]],cheveux:8,coupe:'queue'},
 'Barnabé Tonnelet':{peau:1.3,ton:-.8,tete:'ronde',joues:1,nez:'patate',nezT:.2,oeil:'malicieux',oeilT:.5,iris:0x2f86d4,sourcil:'tombants',bouche:'rieuse',taches:'legeres',fard:'joues',fardC:0xd8443a,cheveux:3,coupe:'chauve',barbe:'moustache'},
 'Fulmine l’Éclair':{peau:3,tete:'coeur',joues:-.4,nez:'pointu',oeil:'felins',iris:0xd8b030,sourcil:'flammes',bouche:'travers',cicatrices:[['eclair',1,.5]],cils:'ailes',cheveux:4,coupe:'pics'},
 'Gontran la Muraille':{peau:5,tete:'carree',machoire:1,menton:.8,nez:'epate',oeil:'endormis',oeilT:.5,iris:0x3a2418,sourcil:'droits',sourcilT:.7,bouche:'boudeuse',oreilles:'petites',cicatrices:[['front',1,.5],['batons',-1,.7]],rides:'marquees',cheveux:0,coupe:'ras'},
 'Hersende Main-de-Fer':{peau:2,tete:'anguleuse',machoire:.4,nez:'casse',oeil:'farouches',oeilT:.5,iris:0x1f6a5a,sourcil:'releves',bouche:'charnue',cicatrices:[['sourire',1,.4],['arcade',1,.6]],boucles:'anneaux',cheveux:0,coupe:'carre'},
 'Le Loup de Heaumebourg':{peau:3.8,tete:'longue',machoire:.4,nez:'aquilin',oeil:'felins',iris:0xd8b030,pupille:'fendue',sourcil:'broussailleux',bouche:'large',oreilles:'pointues',peinture:'tigre',peintureC:0x1c1a1e,cicatrices:[['griffes',1,.35],['oeil',-1,.6]],cheveux:7,coupe:'long',barbe:'pleine'},
 // ---- Les Légendes ------------------------------------------------------------------------------------------
 'Aldemar des Trois Ponts':{peau:1.5,tete:'longue',nez:'long',oeil:'percants',oeilT:.5,iris:0x2f86d4,sourcil:'arques',bouche:'fine',rides:'marquees',encre:0x1a4aa8,cicatrices:[['entrelacs',1,.6],['estafilade',-1,.9]],cheveux:7,coupe:'carre',barbe:'bouc'},
 'Ermeline la Pointe':{peau:.7,tete:'coeur',joues:-.5,nez:'pointu',oeil:'amande',iris:0x1f6a5a,sourcil:'fins',bouche:'coeur',fard:'trait',fardC:0x141014,cils:'ailes',cicatrices:[['fleche',1,.5]],cheveux:5,coupe:'tresses'},
 'Hurlin Brise-Garde':{peau:3.4,tete:'large',machoire:.8,menton:.6,nez:'casse',nezT:.4,oeil:'petits',oeilT:.5,iris:0x8f8a2c,sourcil:'epais',bouche:'large',oreilles:'chou',boucles:'croc',cicatrices:[['couture',-1,.45],['brulure',1,.5],['levre',1,.5]],cheveux:6,coupe:'crete',barbe:'pleine'},
 'Les Yeux de Braise':{peau:2.8,tete:'anguleuse',joues:-.3,nez:'droit',oeil:'amande',iris:0xf08a1a,sourcil:'flammes',sourcilC:0x2a1410,bouche:'fine',peinture:'loup',peintureC:0x8f8b86,cheveux:0,coupe:'pics'},
 'Sire Corbin':{peau:.3,tete:'longue',joues:-.8,nez:'aquilin',nezT:.6,oeil:'endormis',oeilT:.5,iris:0x1c1a22,sourcil:'tombants',bouche:'boudeuse',cicatrices:[['aveugle',-1,.6]],rides:'legeres',cheveux:0,coupe:'long',barbe:'bouc'},
 'La Mère des Marteaux':{peau:2.8,tete:'poire',joues:.6,machoire:.5,nez:'epate',oeil:'doux',iris:0x8a5420,sourcil:'epais',bouche:'charnue',rides:'burinees',boucles:'perle',cicatrices:[['mailles',1,.6],['runes',-1,.6]],cheveux:8,coupe:'tresses'},
 'Frère Silence':{peau:1.1,tete:'ronde',nez:'droit',oeil:'endormis',oeilT:.5,iris:0x74869c,sourcil:'droits',bouche:'simple',cicatrices:[['sourire',0,.3]],peinture:'croix',peintureC:0xf2efe6,cheveux:1,coupe:'chauve'},
 'Le Heaume sans Nom':{peau:4,tete:'anguleuse',menton:.5,nez:'casse',oeil:'percants',oeilT:.5,iris:0xf0c040,iris2:0xc8d8e8,sourcil:'fendus',bouche:'fine',peinture:'crane',peintureC:0xf2efe6,cicatrices:[['patte',-1,.7],['levre',1,.6]],cheveux:8,coupe:'ras'}}
//@@ coups.js
'use strict'
// Les coups au visage, en trois degrés par endroit. plaies.js compte les marques ; ici elles deviennent une tête : la pommette et l'arcade enflent, l'œil se
// ferme, le nez part de travers, la lèvre éclate. Tout part des os et de la pente de la peau : le bleu suit le rebord de l'œil et la pommette, puis descend et
// jaunit ; le sang sort d'une plaie, contourne ce qui dépasse, s'attarde aux creux, coule au menton et sèche en commençant par le plus mince.
// On ne peint que des masques (ecorche.js en fait de la chair). Sang coupé dans le menu : ni plaie ouverte ni rouge ; des enflures, des bleus, des bandages.
const coups=(()=>{
 const {floor,round,exp}=Math,C={},{melange:me,de}=toile,lisse=tetes.lisse
 const cotes={G:-1,D:1},lire=k=>{const f=cotes[k.at(-1)];return f&&k.length>3?[k.slice(0,-1),f]:[k,1]}
 // L'âge d'une marque, par paliers : on ne repeint qu'en passant de l'un à l'autre.
 const paliers=[.9,2.4,6,9,14,20,28,40],palier=a=>{let i=0;while(i<paliers.length&&a>=paliers[i])i++;return i},ageDe=o=>{const i=palier(t-o.ne);return i?(paliers[i-1]+(paliers[i]??60))/2:.3},avance=a=>.30+.70*ease((a+.6)/4) // le sang descend sous les yeux, en quelques secondes
 // ---- Ce qui enfle ------------------------------------------------------------------------------------------
 // Chaque bosse : son centre sur la peau, ses rayons, sa hauteur à chaque degré, le sens où elle pousse. enfle : paupières et lèvre, l'affaire de mines.js.
 // v : le visage qui les porte. Sous une barbe, la mâchoire et la lèvre enflent moins ; sous un bandeau, l'œil n'enfle pas,
 // et la chair autour pousse moitié moins : la coque de cuir se soulève sans se cabosser.
 C.deforme=(m,r,S,v={})=>{
  const poilu=!!v?.barbe&&v.barbe!=='non',V=m.visage,B=[],enfle={oeilG:0,oeilD:0,levre:0,levreCote:1},met=(o,x,y,ra,H,d,e=2)=>{const q=S(x,y),L=hypot(...d);if(H[o.n])B.push({c:[q[0],q[1],q[2]],r:ra,h:H[o.n],h0:H[o.n-1]||0,d:d.map(v=>v/L),e,ne:o.ne})}
  for(const k in V){const o=V[k],[q,f]=lire(k),n=o.n,c=o.cote||1,cuir=v?.bandeau===f,tenu=H=>cuir?H.map(h=>h*.5):H
   if(q==='oeil'){if(!cuir)enfle[f>0?'oeilD':'oeilG']=[0,.3,.74,1][n];met(o,f*(r.ex+.004),r.ey-.012,[.098,.090,.12],tenu([0,.002,.007,.013]),[f*.22,-.06,-1],1.5)}
   if(q==='pommette')met(o,f*.166,r.ey-.092,[.108,.086,.125],tenu([0,.012,.028,.044]),[f*.70,.04,-.72],1.55)
   if(q==='arcade')met(o,f*(r.ex+.030),r.sy-.002,[.098,.050,.095],tenu([0,.005,.013,.022]),[f*.34,-.16,-.94],1.6)
   if(q==='front')met(o,.058*c,r.sy+.036,[.070,.050,.08],o.type==='lame'?[0,.002,.005,.008]:[0,.010,.022,.033],[.16*c,.10,-1],1.7) // entre le sourcil et la ligne des cheveux
   if(q==='nez'){met(o,0,r.ny+.014,[.060,.066,.09],[0,.003,.007,.012],[0,.1,-1]);if(n>1)met(o,0,r.ny+.000,[.078,.100,.14],[0,0,.010,.042],[c,-.06,.12],1.35)}
   if(q==='levre'){enfle.levre=[0,.34,.68,.92][n]*(poilu?.6:1);enfle.levreCote=c;met(o,c*.032,r.my+.002,[.066,.052,.07],[0,.003,.007,.011],[c*.22,0,-1])}
   if(q==='machoire')met(o,f*.158,r.my+.004,[.118,.090,.13],poilu?[0,.004,.009,.015]:[0,.010,.023,.037],[f*.86,-.08,-.48],1.55)
   if(q==='joue'&&n>1)met(o,f*.148,r.ey-.095,[.085,.065,.09],[0,0,.006,.011],[f*.55,0,-.84])
   if(q==='menton')met(o,.004*c,r.my-.074,[.066,.048,.07],[0,.004,.009,.015],[0,-.15,-1])
  }
  B.sort((p,q)=>q.h-p.h);B.length=min(B.length,ecorche.NB);return [B,enfle]}
 // Une bosse vient en trois temps : le coup l'enfonce, elle rebondit, puis elle gonfle pendant quelques secondes.
 C.force=q=>{const a=t-q.ne,k=.50+.50*ease(a/5.5);return a>7?1:(mix(q.h0,q.h,k)-(a<.7?(q.h*.9+.006)*exp(-a*9)*cos(a*30):0))/q.h}
 C.enfleA=(but,ne)=>but*(.35+.65*ease((t-ne)/4.5))
 // ---- Les pinceaux ------------------------------------------------------------------------------------------
 // Le bleu : jeune puis vieux. Il descend un peu en vieillissant.
 const bleuir=(t9,P,r,f,a)=>{const w=ease((a-8)/18),j=mix(.62,1,ease(a/7)),F=typeof f==='function'?f:()=>f,b=P.map(([x,y])=>[x,y-.012*w]);if(w<1)t9.trait('jeune',t9.courbe(P),r,u=>F(u)*j*(1-.75*w),1.15);if(w>0)t9.trait('vieux',t9.courbe(b),typeof r==='function'?u=>r(u)*1.18:r*1.18,u=>F(u)*(.35+.65*w),1.15)}
 // Combien reste mouillé : le mince sèche d'abord.
 const film=a=>1-ease((a-3)/8),coeur=a=>1-ease((a-9)/17),perle=a=>1-ease((a-14)/22)
 const verser=(t9,P,r,f,a,w,e=1)=>{if(!gore)return;const F=typeof f==='function'?f:()=>f;if(w>.04)t9.trait('frais',P,r,u=>F(u)*w,e);if(w<.96)t9.trait('sec',P,r,u=>F(u)*(1-.55*w),e)}
 // Une plaie : large près de l'entrée, effilée à la sortie, les bords jamais pareils. Autour, la peau est râpée.
 const fendre=(t9,P,l,f,a,g,{pic=.34,seche=0}={})=>{const L=t9.courbe(P),r=de(g),n=12,J=Array.from({length:n+1},()=>r(.72,1.22)),j=u=>{const q=clamp(u)*n,i=min(n-1,floor(q));return mix(J[i],J[i+1],q-i)},w=u=>l*(u<pic?Math.pow(u/pic,.62):Math.pow(1-(u-pic)/(1-pic),.85))*j(u)+.0011;if(!gore&&!seche)return L // sang coupé : le bandage a pris la place de la plaie
  t9.trait('plaie',L,u=>w(u)*1.9+.0062,.27*min(1,f+.3),.7);t9.trait('plaie',L,u=>w(u)*1.62,f,1.25)
  if(gore&&f>.6&&!seche)verser(t9,L,u=>w(u)*.72,.5,a,coeur(a));return L}
 // La peau râpée : une plaque rougie, quelques égratignures presque parallèles, un point de sang au bout de certaines.
 const raper=(t9,x,y,l,h,rz,f,a,g)=>{const r=de(g),cx=cos(rz),sx=sin(rz),o=(u,v)=>[x+u*cx-v*sx,y+u*sx+v*cx];for(const u of [-.5,.05,.55]){const [X,Y]=o(u*l,r(-.2,.2)*h);t9.tampon('plaie',X,Y,h*r(.8,1.1),f*.8,{ax:l/h*.62,rz,e:.8})}
  for(let i=0;i<6;i++){const v=(i-2.5)/3*h*1.15+r(-.001,.001),u=r(-.9,-.15)*l,L=r(.45,1.25)*l,q=r(-.07,.07);t9.trait('plaie',[o(u,v),o(u+L*.5,v+L*q*.5),o(u+L,v+L*q)],w=>(.0011+.0040*f)*(1-.75*w),w=>r(.26,.36)*(gore?1:.7)*(1-.35*w),.8);if(gore&&r()<.5){const [X,Y]=o(u+L*r(0,.4),v);t9.tampon(coeur(a)>.5?'frais':'sec',X,Y,r(.0012,.0024),r(.4,.75),{ax:1.4,rz})}}}
 // Le chemin du sang : la pente de la peau enflée, un peu de hasard, le détour de l'œil.
 const PAS=.006
 C.chemin=(t9,x,y,long,g,pousse=0)=>{const r=de(g),P=[[x,y]];let h=pousse,dx=0;for(let d=0;d<long;d+=PAS){
   const e=.012,q=t9.gonflee(x,y),A=t9.gonflee(x-e,y),B=t9.gonflee(x+e,y),D=t9.gonflee(x,y+e),E9=t9.gonflee(x,y-e),zx=(B[2]-A[2])/(2*e),zy=(D[2]-E9[2])/(2*e),L=hypot(zx,zy,1),nx=zx/L,ny=zy/L
   if(ny<-.86)break // sous le menton : la goutte pend
   let tx=nx*ny,ty=-1+ny*ny;const T9=hypot(tx,ty)||1;h=h*.84+r(-.42,.42);dx=mix(dx,clamp(tx/T9*1.15,-.85,.85)+h*.42,.45);x+=dx*PAS;y+=ty/T9*PAS*(1-.25*abs(dx))
   // L'œil : le sang suit le bord de la paupière.
   const X=abs(x)-t9.ex,Y=y-t9.ey,o=hypot(X/(t9.ew+.013),Y/((Y>0?t9.eh:t9.eb)+.012));if(o<1&&!t9.ferme?.[x>0?1:-1])x+=Math.sign(x||1)*(X>=-.012?1:-1)*(1-o)*.034
   if(y<-.31)break;P.push([x,y])}return P}
 // Une coulure : une pellicule d'abord, puis le filet, plus épais là où il ralentit, et la goutte au bout.
 const couler=(t9,x,y,long,l,a,g,{pousse=0,goutte=1,voile=1}={})=>{if(!gore||long*l<(t9.seuil||0))return null;const P=C.chemin(t9,x,y,long*avance(a),g,pousse);if(P.length<3)return P;const r=de(g+5),n=9,J=Array.from({length:n+1},()=>r(.62,1.3)),j=u=>{const q=clamp(u)*n,i=min(n-1,floor(q));return mix(J[i],J[i+1],ease(q-i))}
  if(voile)verser(t9,P,u=>l*(1.9+.7*sin(u*9+g))*(1-.4*u),u=>.27*(1-.45*u),a,film(a),.6)
  verser(t9,P,u=>l*j(u)*(1-.30*u),u=>.60+.24*j(1-u),a,coeur(a));if(goutte){const [X,Y]=P.at(-1),[U,W]=P.at(-3)||P[0],rz=atan2(Y-W,X-U),w=perle(a);for(const [k,f] of [['frais',w],['sec',1-w]])if(f>.05)t9.tampon(k,X,Y,l*1.30,.97*(k==='sec'?1:f),{ax:1.45,rz,e:.8})}return P}
 // Du sang étalé, d'un revers de gant : une pellicule striée, plus chargée au départ.
 const essuyer=(t9,P,l,a,g)=>{if(!gore)return;const r=de(g),L=t9.courbe(P);for(let i=0;i<7;i++){const v=(i-3)/3,s=r(0,.17),e=r(.5,1)*(1-.25*abs(v)),k=r(.15,.26),Q=L.slice(floor(s*L.length),max(floor(s*L.length)+3,floor(e*L.length))).map(([x,y],n,A)=>{const [p,q]=A[max(0,n-1)],[c,d]=A[min(A.length-1,n+1)],w=hypot(c-p,d-q)||1;return [x-(d-q)/w*v*l,y+(c-p)/w*v*l]});verser(t9,Q,u=>l*.34*(1.1-.45*u)*min(1,.55+u*4),u=>k*(1-.40*u)*min(1,.25+u*6),a,film(a),.6)}}
 // Des éclaboussures : beaucoup de fines, peu de grosses, étirées dans le sens du coup.
 const gicler=(t9,x,y,q0,n,L,a,g)=>{if(!gore)return;const r=de(g),k=coeur(a)>.45?'frais':'sec';for(let i=0;i<n;i++){const q=q0+r(-.75,.75)*(1-.5*r()),d=L*r()**.75+.008,X=x+d*cos(q),Y=y+d*sin(q),R0=.0009+.0034*r()**3;if(abs(X)>.215||Y>.2||Y<-.24)continue;const o=hypot((abs(X)-t9.ex)/t9.ew,(Y-t9.ey)/t9.eh);if(o<1)continue;const vif=r(.45,.9),l=R0*r(1.2,4.5)*(.4+d/L),h=q+r(-.35,.35);t9.tampon(k,X,Y,R0*1.5,vif,{ax:r(1,1.35),rz:h,e:.9});if(R0>.0016)t9.trait(k,[[X,Y],[X+l*cos(h),Y+l*sin(h)-l*.15]],u=>R0*(1.0-.8*u),u=>vif*(1-.45*u));if(r()<.4)t9.tampon(k,X+l*1.6*cos(h),Y+l*1.6*sin(h),R0*.55,vif*.8)}}
 // La terre : là où la peau dépasse, du côté de la chute ; la sueur y trace des rigoles.
 const terreux=(t9,n,g)=>{const r=de(g),f=r()<.5?-1:1,{ex,sy,ny,my,ey}=t9;for(const [x,y,l,h,rz,k] of [[f*.145,ey-.085,.062,.042,f*.5,.8],[f*.10,sy+.062,.08,.040,f*-.25,.74],[-f*.05,sy+.095,.07,.030,.1,.5],[0,ny+.004,.026,.022,0,.52],[f*.045,my-.078,.062,.030,.1,.78],[-f*.165,ey-.11,.045,.045,.4,.45],[f*.2,.03,.035,.07,.2,.55]])t9.tampon('terre',x+r(-.008,.008),y+r(-.008,.008),h,clamp(k*(.42+.30*n)),{ax:l/h,rz,e:.8});if(n>1)for(let i=0;i<4;i++){const x=f*r(.03,.16);t9.laver('terre',C.chemin(t9,x,sy+r(.05,.11),r(.07,.2),g+i),.0040,.5)}}
 // ---- Peindre tous les coups d'un visage ------------------------------------------------------------------------
 // Une suite de petits pas : chaque marque rend la main (voir figure.js). D'abord tout ce qui est sous la peau, puis les plaies, puis ce qui coule.
 C.peindreSur=(t9,m,peau,dur)=>{for(const _ of C.etapes(t9,m,peau,dur));}
 C.etapes=function*(t9,m,peau,dur=0){
  const V=m.visage,{ex,ey,ew,eh,eb,ny,my,sy}=t9,plaies=[],flots=[],F=[0,.44,.80,1]
  t9.ferme={1:V.oeilD?.n>2,'-1':V.oeilG?.n>2}
  // Plus il y a de plaies, moins chacune a le droit de couler : quelques grands filets se lisent, vingt petits font une bouillie.
  {const W=Object.values(V).filter(o=>o.n>1).length;t9.seuil=[0,0,0,0,.00018,.0003,.00042][min(6,W)]}
  if(m.terre>.2){terreux(t9,m.terre,17+round((m.graine||0)*50));yield}
  for(const k in V){const o=V[k],[q,f]=lire(k),n=o.n,a=ageDe(o),g=k.charCodeAt(0)*7+k.length*3+(f>0?1:0)+round((m.graine||0)*97),X=x=>f*x,c=o.cote||1,lame=o.type==='lame',B=(P,r,s)=>bleuir(t9,P,r,s,a)
   if(q==='oeil'){const s=F[n]
    B([[X(ex-ew*1.02),ey+.012],[X(ex-ew*.94),ey-.022],[X(ex-ew*.45),ey-eb-.014],[X(ex+.008),ey-eb-.026],[X(ex+ew*.66),ey-eb*.82-.018],[X(ex+ew*1.14),ey-.016]],u=>.013+.013*sin(PI*u)+.0035*n,u=>s*(1-.42*u))
    B([[X(ex-ew*.74),ey+eh*.36],[X(ex-.004),ey+eh*.80],[X(ex+ew*.86),ey+eh*.44]],.017+.0045*n,s*.88)
    if(n>1)B([[X(ex-ew*.72),ey-eb*.42],[X(ex-.004),ey-eb*.78],[X(ex+ew*.80),ey-eb*.50]],.020+.004*n,s*.86);if(n>1){B([[X(ex+ew*.72),ey+eh*.86],[X(ex+ew*1.28),ey+.022],[X(ex+ew*1.30),ey-.040]],.020+.003*n,s*.62);B([[X(ex-ew*.5),ey+eh*.3],[X(ex+ew*.6),ey+eh*.2],[X(ex+ew*.3),ey-eb*.6]],.030,s*.7)}
    if(n>2){B([[X(ex-.02),ey-eb-.040],[X(ex+.012),ey-eb-.070],[X(ex+.018),my+.036]],u=>.026*(1-.35*u),u=>.52*(1-.7*u));flots.push(()=>couler(t9,X(ex+ew*.52),ey-eb*.42,.085,.0036,a,g+3,{voile:0}))}}
   if(q==='pommette'){const s=F[n]
    B([[X(.100),ey-.104],[X(.142),ey-.088],[X(.184),ey-.058],[X(.212),ey-.022]],u=>(.020+.0085*n)*(1-.35*u),u=>s*(.82-.35*u));B([[X(.140),ey-.090],[X(.168),ey-.072]],.016+.007*n,s)
    if(n>1)B([[X(.136),ey-.115],[X(.126),my+.020],[X(.112),my-.012]],u=>.030*(1-.3*u),u=>.44*s*(1-.75*u))
    plaies.push(()=>{raper(t9,X(.158),ey-.074,.024+.006*n,.013+.003*n,f*-.42,.14+.045*n,a,g);if(n>2){fendre(t9,[[X(.132),ey-.060],[X(.152),ey-.070],[X(.170),ey-.066],[X(.186),ey-.074]],.0058,1,a,g+4);flots.push(()=>couler(t9,X(.160),ey-.076,.12,.0050,a,g+5))}})}
   if(q==='arcade'){const s=F[n]
    B([[X(ex-.018),sy+.010],[X(ex+.026),sy+.004],[X(ex+.066),sy-.022]],.017+.005*n,s*.72)
    plaies.push(()=>{const L=[0,.62,.9,1.1][n];fendre(t9,[[X(ex+.004),sy+.034],[X(ex+.020),sy+.014],[X(ex+.040),sy-.002],[X(ex+.004+.060*L),sy-.030*L]],[0,.0030,.0056,.0086][n],[0,.74,.95,1][n],a,g,{pic:.45});if(n>2)fendre(t9,[[X(ex+.026),sy+.010],[X(ex+.012),sy-.006],[X(ex-.004),sy-.012]],.0036,.92,a,g+1,{pic:.2})
     if(n<2)flots.push(()=>couler(t9,X(ex+.046),sy-.010,.030,.0036,a,g+1));else flots.push(()=>{couler(t9,X(ex+.056),sy-.018,n>2?.26:.17,n>2?.0068:.0050,a,g+4,{pousse:.6});if(n>2)couler(t9,X(ex+.034),sy-.002,.12,.0044,a,g+3);else couler(t9,X(ex+.030),sy+.002,.040,.0034,a,g+2);gicler(t9,X(ex+.05),sy,f*.2-.4,5+4*n,.10,a,g+7)})})}
   if(q==='joue'){const s=F[n];B([[X(.200),ey-.050],[X(.150),ey-.090],[X(.104),ey-.128]],.018+.004*n,s*.5)
    plaies.push(()=>{const L=[0,.62,.86,1][n],P=[[X(.206),ey-.040],[X(mix(.206,.150,L)),ey-.040-.046*L],[X(mix(.206,.082,L)),ey-.040-.094*L]];fendre(t9,P,[0,.0026,.0050,.0080][n],[0,.72,.95,1][n],a,g,{pic:.42})
     flots.push(()=>{const at=u=>[mix(P[0][0],P[2][0],u),mix(P[0][1],P[2][1],u)-.004];if(n<2){const [x,y]=at(.72);couler(t9,x,y,.026,.0032,a,g+2);return}for(const [u,l,w] of n>2?[[.40,.07,.0040],[.60,.17,.0062],[.84,.09,.0048]]:[[.58,.085,.0046],[.82,.040,.0034]]){const [x,y]=at(u);couler(t9,x,y,l,w,a,g+2+u*9)}gicler(t9,X(.13),ey-.1,f>0?PI+.5:-.5,4+4*n,.09,a,g+8)})})}
   if(q==='nez'){const s=F[n] // le nez part de travers avec tout ce qui est peint dessus : rien à décaler ici
    B([[0,ny+.058],[0,ny+.024],[0,ny-.004]],u=>.015+.006*n+.006*u,s*.62);if(n>1)for(const e of [-1,1])B([[e*(ex-ew-.004),ey+.018],[e*(ex-ew-.002),ey-.020],[e*(ex-ew*.55),ey-eb-.012]],.013+.002*n,(e===c?.95:.68)*(n>2?1:.55))
    plaies.push(()=>{if(n>2){fendre(t9,[[-.0075*c,ny+.066],[-.0045*c,ny+.053],[.0030*c,ny+.047],[.0065*c,ny+.030]],.0027,1,a,g+4,{pic:.3});fendre(t9,[[.0060*c,ny+.060],[.0090*c,ny+.050]],.0013,.8,a,g+12)}else if(lame)fendre(t9,[[-.022*c,ny+.030],[.004,ny+.022],[.024*c,ny+.014]],.0030+.001*n,.8,a,g+4)
     flots.push(()=>{const e=c,N=x=>[x,ny-.027];{const [x,y]=N(e*.0135);couler(t9,x,y,[0,.022,.085,.19][n],[0,.0034,.0056,.0072][n],a,g+6,{pousse:e*.2})}if(n>1){const [x,y]=N(-e*.0135);couler(t9,x,y,[0,0,.026,.085][n],[0,0,.0036,.0054][n],a,g+7,{pousse:-e*.35})}
      if(n>2){verser(t9,t9.courbe([[-e*.030,ny-.044],[0,ny-.052],[e*.034,ny-.046]]),u=>.0115+.004*sin(u*7),.34,a,film(a),.6);couler(t9,.004*c,ny+.040,.050,.0034,a,g+8,{pousse:-e*.5});gicler(t9,0,ny-.05,-PI/2,16,.11,a,g+9)}
      if(n>1)essuyer(t9,[[e*.014,ny-.046],[e*.062,ny-.050],[e*.110,ny-.036-.02*n],[e*.150,ny-.020-.02*n]],.0105+.0025*n,a+1,g+10)})})}
   if(q==='levre'){const s=F[n];B([[c*.052,my+.018],[c*.030,my-.010],[c*.010,my-.026]],.016+.004*n,s*.7)
    plaies.push(()=>{fendre(t9,n<2?[[c*.024,my-.002],[c*.022,my-.012],[c*.025,my-.021]]:[[c*.024,my+.024],[c*.027,my+.006],[c*.022,my-.010],[c*.026,my-.026]],[0,.0022,.0046,.0066][n],gore?[0,.8,.96,1][n]:.47,a,g,{pic:.5,seche:!gore});if(n>2)fendre(t9,[[-c*.018,my-.004],[-c*.020,my-.024]],.0034,.95,a,g+2)
     flots.push(()=>{if(n<2)return void couler(t9,c*.024,my-.016,.018,.0032,a,g+1);couler(t9,c*.025,my-.020,[0,0,.060,.11][n],[0,0,.0046,.0064][n],a,g+1);if(n>2){couler(t9,c*.054,my-.006,.075,.0042,a,g+3,{pousse:c*.3});verser(t9,t9.courbe([[-.030,my-.030],[0,my-.036],[.034,my-.030]]),.010,.32,a,film(a),.6)}})})}
   if(q==='machoire'){const s=F[n];B([[X(.186),my+.040],[X(.164),my+.002],[X(.120),my-.040],[X(.076),my-.066]],u=>(.024+.007*n)*(1-.3*u),u=>s*(.8-.3*u));plaies.push(()=>raper(t9,X(.146),my-.012,.022+.005*n,.010+.003*n,f*.5,.15+.04*n,a,g))}
   if(q==='front'){const s=F[n],x0=.058*c;B([[x0-.024,sy+.030],[x0+.004,sy+.042],[x0+.028,sy+.034]],.019+.006*n,s*(lame?.42:.86))
    plaies.push(()=>{if(lame)fendre(t9,[[-.060*c,sy+.070],[-.020*c,sy+.047],[.020*c,sy+.043],[.052*c,sy+.022]].slice(0,n<2?3:4),[0,.0028,.0052,.0080][n],[0,.74,.96,1][n],a,g+1,{pic:.4});else{raper(t9,x0,sy+.040,.020+.006*n,.011+.002*n,.3*c,.17+.05*n,a,g);if(n>2)fendre(t9,[[x0-.022*c,sy+.054],[x0-.006*c,sy+.042],[x0+.008*c,sy+.040],[x0+.020*c,sy+.027]],.0044,1,a,g+1,{pic:.3})}
     flots.push(()=>{if(n>1){couler(t9,lame?.006*c:x0,sy+.034,n>2?.175:.05,.0038+.0009*n,a,g+3);if(n>2)couler(t9,lame?-.036*c:x0-.014*c,sy+.042,.055,.0040,a,g+4)}})})}
   if(q==='menton'){const s=F[n];B([[-.030,my-.070],[.004,my-.080],[.036,my-.068]],.018+.005*n,s*.7);plaies.push(()=>{raper(t9,.004,my-.076,.026+.005*n,.012+.003*n,.15*c,.17+.045*n,a,g);if(n>1){fendre(t9,[[-.030*c,my-.070],[-.002,my-.084],[.030*c,my-.080]],.0036+.0012*n,.96,a,g+2);flots.push(()=>couler(t9,.004*c,my-.088,.05,.0056,a,g+3))}})}
   yield}
  for(const f of plaies){f();yield}
  for(const f of flots){f();yield}
  // Les gouttes de l'autre.
  if(gore&&m.gouttes){const A9=Object.values(V).map(ageDe),der=A9.length?min(...A9):4;gicler(t9,-.05,.02,.4,min(22,3+m.gouttes),.26,der,97+round((m.graine||0)*31));yield}
  if(!gore)for(const o of bandesDe(m,t9))t9.degager(cadre9(o,1.04))
  // Sueur et larmes lavent la terre et diluent ce qui sèche.
  if(m.larmes)for(const f of [-1,1])t9.laver('terre',C.chemin(t9,f*(ex+.004),ey-eb-.006,.11,41+f),.0048,.7)
 }
 // ---- Sang coupé : des bandages --------------------------------------------------------------------------------------
 // Peints sur la toile du visage, avec les fards : une bande sur l'arcade, une en travers du nez, une croix de linge sur la joue. Dessous, la plaie ne se voit plus.
 const bandesDe=(m,{ex,ey,ny,my,sy})=>{const L=[];for(const k in m.visage){const o=m.visage[k],[q,f]=lire(k),n=o.n,c=o.cote||1;if(n<2&&o.type!=='lame')continue
  if(q==='arcade')L.push([f*(ex+.034),sy+.002,f*-.72,.030+.005*n,.0155]);if(q==='joue'){L.push([f*.146,ey-.090,f*.66,.034+.006*n,.0165]);if(n>1)L.push([f*.146,ey-.090,f*-.80,.034+.004*n,.0150])}
  if(q==='nez')L.push([0,ny+.030,.06*c,.040+.005*n,.0165]);if(q==='front')L.push([.024*c,sy+.040,.10*c,.040+.009*n,.0175]);if(q==='menton'&&n>1)L.push([0,my-.078,.1*c,.032+.004*n,.0150])
  if(q==='pommette'&&n>2){L.push([f*.166,ey-.078,f*.50,.040,.0165]);L.push([f*.166,ey-.078,f*-.95,.036,.0150])}}return L}
 const cadre9=([x,y,q,l,w],k=1)=>{const cx=cos(q),sx=sin(q),P=[],r=de(round(x*900+y*700)+50);for(let i=0;i<=8;i++)P.push([mix(-l,l,i/8),w*r(.93,1.05)]);for(let i=8;i>=0;i--)P.push([mix(-l,l,i/8),-w*r(.93,1.05)]);return P.map(([a,b])=>[x+a*k*cx-b*k*sx,y+a*k*sx+b*k*cx])}
 const bander=(t9,o)=>{const [x,y,q,l,w]=o,cx=cos(q),sx=sin(q),p=(a,b)=>[x+a*cx-b*sx,y+a*sx+b*cx],L=(a,b,v)=>Array.from({length:9},(_,i)=>p(mix(a,b,i/8),v));t9.aplat(cadre9(o,1.10),0x4a2c1a,.30);t9.aplat(cadre9(o),0xe4cf9f,1);t9.relief(L(-l,l,0),w*1.02,.75,0,0,2)
  t9.ruban(L(-l*.40,l*.40,0),w*.80,0xf6ecd2,1);t9.relief(L(-l*.40,l*.40,0),w*.80,.25,0,0,2);for(let i=-3;i<4;i++)t9.ruban(L(-l*.97,l*.97,i*w*.27),.00055,i&1?0xb79a66:0xfff6e0,.42);for(let i=-7;i<8;i++)t9.ruban([p(i*l/7.4,-w*.92),p(i*l/7.4,w*.92)],.00045,0xa98c5c,.30);for(const s of [-1,1])for(const v of [-.55,.55]){const c=p(s*l*.80,v*w);t9.point(c[0],c[1],.0016,0x8f7446,1)}}
 C.signePanse=m=>{let q='';if(gore||!m)return q;for(const k in m.visage)if(m.visage[k].n>1||m.visage[k].type==='lame')q+=k+m.visage[k].n+(m.visage[k].cote||1);return q}
 C.panser=(t9,m)=>{for(const o of bandesDe(m,t9))bander(t9,o)}
 // ---- Qui repeint, et quand --------------------------------------------------------------------------------------
 C.signe=(p,age=true)=>{const m=p.marques;if(!m)return '';let q='';for(const k in m.visage){const o=m.visage[k];q+=k+o.n+o.type[0]+(age?palier(t-o.ne):'')+(o.cote||'')}return q+'|'+(gore?1:0)+min(6,round((m.terre||0)*2))+'/'+(age?min(18,m.gouttes||0):'')+(m.larmes?'l':'')} // sans l'âge : ce qui vient d'arriver, et se peint tout de suite
 // Ce qu'il reste de rouge vif dans les plaies : l'affaire de la plus récente.
 C.fraicheur=m=>{let a=99;for(const k in m.visage)a=min(a,ageDe(m.visage[k]));return gore?.25+.75*coeur(a):0}
 C.peindre=p=>{
  const o=p.fig,m=p.marques;if(!o||!m)return;m.graine??=Math.random()
  for(const k in m.visage)m.visage[k].cote??=cotes[k.at(-1)]&&k.length>3?cotes[k.at(-1)]:(m.pire||(Math.random()<.5?1:-1))
  const b=o.base;if(b){const [B,enfle]=C.deforme(m,toile.reperes(b.r.g),b.r.S,p.traits);const V=m.visage,d=m.dents||0;figure.abimer(p,B,{...enfle,rouge:[V.oeilD,V.oeilG].map(o=>[0,.78,1,1][o?.n||0])},min(5,d),V.levre?.n>1||V.machoire?.n>1||V.nez?.n>2?1+(d>1):0,gore?min(1,.34*(V.levre?.n>1)+.34*(V.nez?.n>2)+.22*min(d,3)):0)}
  figure.toile(p);figure.meurtrir(p)
 }
 C.effacer=p=>{const o=p.fig;if(!o)return;figure.abimer(p,[],{oeilG:0,oeilD:0,levre:0,levreCote:1,rouge:[0,0]},0,0);figure.toile(p);figure.meurtrir(p)}
 // ---- L'humeur que réclame l'instant --------------------------------------------------------------------------------
 // p.mine9 : une mine imposée par un autre module (repas, entrée en lice), prioritaire.
 C.mineDe=p=>{
  if(p.mine9)return p.mine9
  if(roam?.active)return pastime?.kind==='repas'?(t*1.7%1<.3?'croque':'mache'):p.salute>0?'rire':(typeof speech==='object'&&speech&&p===a)?'sourire':'calme'
  if(p.k==='fall'&&(!p.hp||p.sol&&p.sol.stay!==1))return 'ko'
  if(['hurt','held','fall','choc'].includes(p.k)||p.flash>.12)return 'aie'
  const mal=typeof misere==='function'?misere(p):0
  if(closing>0||ended)return p.hp>0&&(fight.tally?.(p)??p.hp)>(fight.tally?.(other(p))??other(p).hp)?'rire':mal>.5?'triste':'halete'
  if(p.sonne>t||p.daze>.1)return 'sonne'
  if(['hit','kick','rush','shove','slam','throw','hold','grip','lutte','croise'].includes(p.k))return mal>.45||p.k==='slam'||p.k==='rush'?'furieux':'dents'
  return (p.peine10||0)>.5||p.haleine>.45||p.marques?.visage.nez?.n>2?mal>.6?'epuise':'halete':'ferme'
 }
 return C
})()
//@@ figure.js
'use strict'
// La figure d'un chevalier : la peau moulée par tetes.js, ce que mines.js y fait bouger, la matière et la toile de teint.js, réunies sur lui et
// tenues en vie : il cligne, il suit l'autre des yeux, son humeur glisse d'une mine à l'autre. Rien ne se remodèle quand seule une couleur change.
const figure=(()=>{
 const {exp,round}=Math,F={moules:new Map(),bases:0,brouillon:false,porteurs:new Set()},vues=new Map(),hum=k=>{let h=vues.get(k);if(!h)vues.set(k,h=mines.humeur(k));return h}
 const attr=(g,n,a,w)=>g.setAttribute(n,new T.BufferAttribute(a,w))
 function forme(P,N,Q,K,I,vif){const g=new T.BufferGeometry(),n=P.length/3;attr(g,'position',P,3);attr(g,'normal',N,3);attr(g,'chair',Q,4);attr(g,'fard',K,3);g.setIndex(new T.BufferAttribute(n>65535?new Uint32Array(I):new Uint16Array(I),1));if(vif)for(const k of ['position','normal'])g.attributes[k].setUsage(T.DynamicDrawUsage);g.boundingSphere=new T.Sphere(V(),.6);return g}
 // Une peau moulée se garde : un visage déjà vu revient sans calcul. Les plus anciennes, que personne ne porte, s'en vont.
 const cleDe=(v,fin)=>tetes.gabarit(v).cle+'|'+fin
 function* mouler(v,fin){
  const cle=cleDe(v,fin);let b=F.moules.get(cle);if(b){F.moules.delete(cle);F.moules.set(cle,b);return b}
  const r=yield* tetes.mouler(v,{fin}),M=r.M;yield
  b={cle,r,geo:forme(new Float32Array(M.P),new Float32Array(M.N),new Float32Array(M.Q),new Float32Array(M.K),M.I)};r.M=null;F.bases++;F.moules.set(cle,b)
  if(F.moules.size>14)for(const [k,q] of F.moules){if([...F.porteurs].some(p=>p.fig.base===q||p.fig.suivant===q))continue;q.geo.dispose();F.moules.delete(k);if(F.moules.size<=12)break}
  return b
 }
 // Un visage que l'on montrera bientôt : sa peau se moule d'avance.
 F.prevoir=v=>mouler(v,1)
 // ---- Poser un visage --------------------------------------------------------------------------------
 const finDe=p=>p===a?F.brouillon?.62:1:p===b?1:.62
 function naitre(p){
  const {m,u}=teint.matiere(),o=p.fig={m,u,e:{...hum('calme')},but:'calme',clin:0,phase:p===a?0:1.7+fighters.indexOf(p)*.61,oeil:[0,0,0,0],bosses:[],enfle:{oeilG:0,oeilD:0,levre:0,levreCote:1,rouge:[0,0]},vaut:{oeilG:0,oeilD:0,levre:0,levreCote:1},perdues:0,ebrechees:0,rougies:0,travail:null,base:null,masque:null}
  F.porteurs.add(p);for(const k of ['peau','vif']){const q=o[k]=new T.Mesh(new T.BufferGeometry(),m);q.scale.setScalar(tailleTete);q.position.y=.1;q.frustumCulled=false;q.castShadow=k==='peau';q.userData.bare=true;q.visible=false;p.face.add(q)}
  return o
 }
 const teinte=(c,h)=>c.set(h)
 // Les couleurs : à l'instant, sans rien remodeler.
 F.teindre=p=>{
  const o=p.fig,u=o.u,v=p.traits,pe=v.peau;teinte(u.uPeau.value,pe);teinte(u.uSang.value,teint.sangDe(pe))
  const l=new T.Color(v.levres??teint.levreDe(pe));u.uLevre.value.set(l.r,l.g,l.b,v.levres!=null?.92:.9);teinte(u.uPoil.value,v.sourcilC??mixColor(v.cheveux??0x3a2418,0x140c0a,.3));teinte(u.uIris.value[0],v.yeux??0x3a2418);teinte(u.uIris.value[1],v.yeux2??v.yeux??0x3a2418)
  u.uPupille.value.x=v.pupille??1;o.rouge=1
 }
 // La peau, la mine, puis la toile : tout se prépare à part, et la nouvelle tête paraît d'un coup, marques comprises.
 function* suite(p,v){
  const o=p.fig,fin=finDe(p),b=yield* mouler(v,fin);if(p.traits!==v)return;yield
  const m=new mines.Masque(b.r,v,{fin,enfle:o.vaut,perdues:o.perdues,ebrechees:o.ebrechees,rougies:o.rougies});o.suivant=b;m.bordPeau(1);yield;m.bordPeau(-1);yield;m.poser(o.e);yield;const pose=yield* tracer(p,b);installer(p,b,m);pose();o.travail=null;if(p.marques?.n)coups.peindre(p)
 }
 function installer(p,b,m){
  const o=p.fig,A=m.A,n=A.n;o.base=b;o.suivant=null;o.masque=m;o.peau.geometry=b.geo;const vieux=o.vif.geometry;o.vif.geometry=forme(A.P.subarray(0,n*3),A.N.subarray(0,n*3),A.Q.slice(0,n*4),A.K.slice(0,n*3),A.I,true);vieux.dispose();o.peau.visible=o.vif.visible=true
  o.u.uRegard.value.z=m.o.iris/mines.re;o.u.uVie.value.z=m.my;o.u.uVie.value.w=b.r.g.na[2];reglages(o);o.neuf=true;o.coupVu=''
 }
 // Ce que la matière doit savoir de la mine : l'ouverture de la bouche, la mâchoire, le bord des paupières.
 function reglages(o){const m=o.masque,u=o.u,[x,y,w,h,b,co,bi,on]=m.trou;u.uTrou.value.set(x,y,w,h);u.uTrou2.value.set(co,bi,b,on);u.uVie.value.x=m.e.m;u.uVie.value.y=m.e.jo;for(let i=0;i<2;i++){const q=m.ouvert[i];u.uOuvre.value[i].set(q[0]/mines.re,q[1]/mines.re,q[2])}}
 // Un visage neuf se moule par petits pas ; s'il faut le montrer tout de suite, on le finit d'un trait.
 F.porter=(p,v)=>{const o=p.fig||naitre(p);p.traits=v;o.toileVue=o.coupVu='';F.teindre(p);lancer(p);F.corps(p)}
 function lancer(p,presse=p.face.visible){const o=p.fig,v=p.traits,fin=finDe(p),pret=F.moules.has(cleDe(v,fin));o.travail=suite(p,v);if(pret||presse||!coulisses.pret||typeof aisance!=='object'||!aisance.etaler)F.finir(p);else{const w=o.travail;etaler((function*(){while(o.travail===w){if(w.next().done)return;yield}})(),'figure'+numero(p))}}
 F.finir=p=>{const w=p.fig?.travail;if(!w)return;while(!w.next().done);if(p.fig.travail===w)p.fig.travail=null}
 // Les coups déforment : bosses et nez de travers poussent la peau dans la matière (ecorche.js), l'œil et la lèvre enflent avec les mines, les dents manquent.
 // Rien ne se remoule : la joue gonfle sous les yeux du joueur.
 F.abimer=(p,bosses,enfle,perdues,ebrechees=0,rougies=0)=>{const o=p.fig;if(!o)return;const V=p.marques?.visage||{},ne=k=>V[k]?.ne??-99;Object.assign(o,{bosses,enfle,ages:{oeilG:ne('oeilG'),oeilD:ne('oeilD'),levre:ne('levre')},bouge9:t+7.5,degonfle:false});o.vaut.levreCote=enfle.levreCote
  if(o.perdues!==perdues||o.ebrechees!==ebrechees||o.rougies!==rougies){Object.assign(o,{perdues,ebrechees,rougies});if(o.masque){Object.assign(o.masque,{perdues,ebrechees,rougies});o.masque.reteint();o.neuf=true}}enfler(o)}
 // Où en sont les enflures à cet instant ; rend vrai si une paupière ou la lèvre a bougé.
 function enfler(o){
  ecorche.gonfler(o.u,o.bosses,coups.force);let change=false;for(const k of ['oeilG','oeilD','levre']){const x=o.enfle[k]?coups.enfleA(o.enfle[k],o.ages[k]):0,v=o.vaut;if(abs(x-v[k])>.02||x!==v[k]&&(!x||x===o.enfle[k])){v[k]=x;change=true}}
  const w=ease((t-max(o.ages.oeilD,o.ages.oeilG))/2.5);o.u.uMal.value.x=o.enfle.rouge[0]*w;o.u.uMal.value.y=o.enfle.rouge[1]*w;return change}
 // ---- La toile -----------------------------------------------------------------------------------------
 // Tout ce qui se peint sur ce visage, dans l'ordre : taches, rides, fard, encres et cicatrices, peinture de guerre, puis les coups. Rien à peindre : pas d'image.
 const tailleToile=p=>p===a?1024:p===b?768:p.vignette?384:512
 const signeToile=p=>{const v=p.traits;return [v.taches,v.grain,v.grainCote,v.rides,v.fard,v.fardC,JSON.stringify(v.cicatrices||[]),v.encre,v.peinture,v.peintureC,v.peintureCote,v.peau].join()+coups.signePanse(p.marques)}
 // Trace tout, par petits pas, et rend de quoi montrer le résultat : l'ancienne image reste en place jusque-là.
 function* tracer(p,b){
  const o=p.fig,v=p.traits,signe=signeToile(p),c=v.cicatrices||[],m=p.marques,panse=coups.signePanse(m),orne=[v.taches,v.grain,v.rides,v.fard,v.peinture].some(k=>k&&k!=='non')||c.length||panse,u=o.u
  const fin=(f,r)=>()=>{o.toileVue=signe;u.uPupille.value.y=cicatrices.oeilMort(c,1)?1:0;u.uPupille.value.z=cicatrices.oeilMort(c,-1)?1:0;u.uFard.value=f;u.uRelief.value=r}
  if(!orne)return fin(teint.blanc(),teint.blanc())
  const q=o.toile??=new toile.Toile(tailleToile(p));q.ouvrir(b.r.S,toile.reperes(b.r.g))
  if(v.taches&&v.taches!=='non')toile.peindreTaches(q,v.taches,v.peau);if(v.rides&&v.rides!=='non')toile.peindreRides(q,v.rides,v.peau);if(v.grain&&v.grain!=='non')toile.peindreGrain(q,v.grain,v.grainCote||1)
  if(v.fard&&v.fard!=='non')toile.peindreFard(q,v.fard,v.fardC??0x2a1a2a);yield;for(const d of [c.filter(k=>cicatrices.liste[k[0]]?.tatou),c.filter(k=>!cicatrices.liste[k[0]]?.tatou)])for(const k of d){cicatrices.peindre(q,[k],v.peau,v.encre??0x1c2c3c);yield}
  if(v.peinture&&v.peinture!=='non'){toile.peindrePeinture(q,v.peinture,v.peintureC??0xb02222,v.peintureCote||1);yield}
  if(panse)coups.panser(q,m);return ()=>{q.fermer();fin(q.tf,q.tr)()}
 }
 const numero=p=>fighters.indexOf(p),etale=()=>coulisses.pret&&typeof aisance==='object'&&!!aisance.etaler
 F.toile=(p,force=false)=>{
  const o=p.fig;if(!o?.base||!p.traits||R.software||o.travail||!force&&o.toileVue===signeToile(p))return
  const G=(function*(){const w=yield* tracer(p,o.base);w()})();if(roam?.active||!p.face.visible||!etale())while(!G.next().done);else etaler(G,'toile'+numero(p))
 }
 // Les masques des coups : une seconde paire d'images, à part, pour ne jamais refaire les fards. L'ancienne reste visible jusqu'au dernier trait.
 F.meurtrir=p=>{
  const o=p.fig,m=p.marques,u=o?.u;if(!o?.base||!p.traits||R.software||o.travail)return
  const dur=p.peine10||0,marque=!!m&&(m.n>0),sue=clamp((dur-.25)*1.25),C9=u.uCoup.value;u.uGrain.value.y=dur*.5;u.uGrain.value.z=clamp(dur*.45);C9.z=sue
  if(!marque&&!sue){C9.x=0;o.coupVu='';u.uPlaies.value=u.uHemato.value=teint.blanc();return}
  u.uTuile.value=ecorche.tuile();const teinte9=p.traits.peau+(gore?'g':'');if(o.teinteVue!==teinte9){o.teinteVue=teinte9;ecorche.teindre(u,p.traits.peau,gore)}
  if(!marque){C9.x=1;return}C9.y=coups.fraicheur(m);const signe=coups.signe(p)+p.traits.peau;if(o.coupVu===signe){C9.x=1;return}
  const sur=coups.signe(p,false)+p.traits.peau;if(o.coupVu&&o.coupSur===sur&&abs(t-o.coupQuand)<2){C9.x=1;return} // rien de neuf que l'âge : plusieurs marques vieillissent ensemble, toutes les deux secondes
  const G=(function*(){const b=o.base,q=o.masques??=new ecorche.Masques(p===a||p===b9()?1024:512);q.ouvrir(b.r.S,toile.reperes(b.r.g),o.bosses);yield;yield* coups.etapes(q,m,p.traits.peau,dur);if(p.marques!==m||o.base!==b)return;q.fermer();if(p.face.visible)q.envoyer();o.coupVu=signe;o.coupSur=sur;o.coupQuand=t;u.uPlaies.value=q.X[0];u.uHemato.value=q.X[1];C9.x=1})()
  if(roam?.active||!etale())while(!G.next().done);else etaler(G,'coups'+numero(p)) // même sous le heaume : il peut voler au coup suivant, mais tout peindre d'un trait faisait trébucher le combat
 }
 const b9=()=>b // le rival : c'est son visage que l'on voit de près
 // Avant le premier coup : la tuile de grain est moulue et les images des deux duellistes sont déjà sur la carte. Rien ne se bâtit au milieu d'un échange.
 F.preparer=function*(){yield* ecorche.preparer();for(const p of [a,b]){const o=p.fig;if(!o||o.masques)continue;yield;const q=o.masques=new ecorche.Masques(1024);q.ouvrir(null,{},[]);q.fermer();yield;for(const x of [ecorche.tuile(),...q.X]){R.initTexture?.(x);yield}}}
 // ---- Le corps : les cicatrices choisies, sur le torse nu --------------------------------------------------
 F.corps=p=>{
  // La peau qui se voit : celle de corpsnu.js, qui plie à la taille avec le squelette ; l'ancien torse raide ne sert que sans elle, ou pour un corps coupé en deux.
  const o=p.fig,v=p.traits,L=v?.corps||[],b=!p.tronc10&&p.corps9?.torse||p.shorts?.children[0];if(!o||!b||R.software)return;if(o.corps&&!o.corps.isSkinnedMesh!==!b.isSkinnedMesh){o.corps.removeFromParent();o.corps.material.dispose();o.corps=null;o.corpsVu=''}
  if(!L.length){if(o.corps)o.corps.visible=false;return}
  if(!o.corps){const {m,u}=teint.matiereCorps();o.corps=b.isSkinnedMesh?new T.SkinnedMesh(b.geometry,m):new T.Mesh(b.geometry,m);if(b.isSkinnedMesh)o.corps.bind(b.skeleton,b.bindMatrix);o.corps.frustumCulled=false;o.corps.userData.bare=true;o.corps.renderOrder=1;o.uc=u;b.add(o.corps)}
  if(o.corps.geometry!==b.geometry)o.corps.geometry=b.geometry;if(o.corps.parent!==b)b.add(o.corps);o.corps.visible=true
  const c=cicatricesCorps.mesurer(b.geometry),s=JSON.stringify([L,v.peau,v.encre,c.cle]);if(o.corpsVu===s)return;o.corpsVu=s;const t=o.toileCorps??=new cicatricesCorps.Toile(512);cicatricesCorps.peindre(t,L,v.peau,v.encre??0x1c2c3c,c);t.fermer();o.uc.uFard.value=t.tf;o.uc.uRelief.value=t.tr;o.uc.uCadre.value.set(c.bas,c.cote)
 }
 // Le poil ras (chevelure.js) tient à la peau : là où elle enfle, il la suit ; sinon une joue gonflée percerait la barbe de trois jours.
 // Sans cette chevelure, ou si son texte a changé, rien ne se passe. À appeler dès qu'une tête a reçu ses cheveux.
 F.lierPoil=p=>{
  const u=p.crin?.u;if(!u||!p.fig||typeof crin9!=='object')return;u.uBosse=p.fig.u.uBosse;if(crin9.enfle!==undefined)return
  const pose='vTete9=transformed;',sens='vec3 objectNormal=vec3(normal);';crin9.enfle=crin9.place.includes(pose)&&crin9.normale.includes(sens);if(!crin9.enfle)return
  crin9.sommet+=ecorche.enflure;crin9.place=crin9.place.replace(pose,'transformed+=enfle9;'+pose)
  crin9.normale=crin9.normale.replace(sens,sens+'\n  vec3 enfle9=vec3(0.);vGonfle=vec2(0.);if(brin.w>1.5&&brin.w<3.5)enfle9=1.5*enfler((position-vec3(0.,.1,0.))/1.5,1.,objectNormal);')
 }
 // ---- Vivre --------------------------------------------------------------------------------------------
 F.humeur=(p,k)=>{if(p.fig)p.fig.but=k}
 const v1=V(),v2=V(),pose={}
 F.vivre=(p,d)=>{
  const o=p.fig;if(!o)return;if(o.travail&&!o.masque)F.finir(p);const m=o.masque;if(!m)return
  if((o.masques?.envoi||o.masques?.du)&&p.face.visible)o.masques.envoyer() // peint sous le heaume : cela part quand le heaume s'en va
  // Le sang fonce puis sèche, les bleus mûrissent : on regarde l'heure de temps en temps, et la toile ne se refait que si une marque a changé d'âge.
  if(p.marques?.n&&(o.heure=(o.heure||0)-d)<0){o.heure=o.bouge9>t?.4:1.5;F.meurtrir(p)}
  // Un clignement toutes les trois à cinq secondes, parfois deux ; les paupières suivent.
  const las=roam?.active?0:clamp(((p.peine10||0)-.45)*2),D9=.15+.22*las,k=(t+o.phase)%(4.3-1.1*las),clin=k<D9?sin(k/D9*PI):o.phase&&k>2.1&&k<2.1+D9?sin((k-2.1)/D9*PI)*(1-.4*las):0,bouge=mines.vers(o.e,hum(o.but),1-exp(-d*(o.but==='aie'?30:15))),gonfle=o.bouge9>t?enfler(o):false
  {const x=roam?.active?0:clamp(((p.peine10||0)-.5)*4);if(abs((o.moite??0)-x)>.001)o.moite=x>(o.moite||0)?min(x,(o.moite||0)+d*.8):x;if(abs((m.trempe||0)-(o.moite||0))>.06||(o.moite||0)===x&&(m.trempe||0)!==x){m.trempe=o.moite||0;o.neuf=true}} // la sueur colle les mèches au front
  if(bouge>.003||clin!==o.clin||o.neuf||gonfle){Object.assign(pose,o.e);pose.pg=max(pose.pg,clin);pose.pd=max(pose.pd,clin);o.clin=clin;o.neuf=false;m.poser(pose);const g=o.vif.geometry;g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true;if(m.repeinte){m.repeinte=false;const K=g.attributes.fard;K.array.set(m.A.K.subarray(0,K.array.length));K.needsUpdate=true}reglages(o)}
  {const s=souffler(p,o,d);o.u.uSouffle.value=s;o.u.uVie.value.x=m.e.m+s} // la barbe et le menton suivent uVie
  // Le regard : sur l'autre quand il est devant, ailleurs quand on est au calme, par petits sauts.
  const q=o.oeil;q[3]-=d;let vx=0,vy=0,z=F.cible?.(p)
  if(z){p.face.worldToLocal(v1.set(z[0],z[1],z[2]));v1.y-=.1;const L=v1.length()||1;if(v1.z<-.2*L){vx=clamp(v1.x/L,-.55,.55)*.5;vy=clamp(v1.y/L,-.5,.5)*.45}}
  if(q[3]<=0){const perdu=las*(Math.random()<.4?1:.2);q[3]=(.5+1.6*Math.random())*(1+.8*las);q[0]=(Math.random()-.5)*(z?.06+.34*perdu:.24);q[1]=(Math.random()-.5)*(z?.04:.12)-.14*perdu}
  const w=1-exp(-d*(24-17*las)),r=o.u.uRegard.value,flou=o.but==='ko'||o.but==='sonne';r.x+=(vx+q[0]-r.x)*w;r.y+=(vy+q[1]-(flou?-.12:0)-r.y)*w;o.u.uRegard.value.w+=((o.but==='aie'||flou?.5:o.but==='surpris'||o.but==='furieux'?.32:.42)-r.w)*w*.3
 }
 // Le souffle : plus il est à bout, plus la bouche cherche l'air, les narines s'ouvrent et les joues se gonflent. Même mesure que le buste (chocs.js).
 function souffler(p,o,d){
  const dur=p.peine10||0,M9=o.u.uMal.value,court=clamp((dur-.3)*1.5)*(roam?.active?0:1);if(!court){if(M9.z||M9.w)M9.z=M9.w=0;return 0}
  o.air=(o.air||0)+d*(3.2+2.6*dur);const s=sin(p.choc?.phase??o.air);M9.z=court*max(0,s)*.9;M9.w=court*max(0,-s)*.8;return o.masque.trou[7]?court*(.009+.009*s)*(o.but==='aie'?.3:1):0} // bouche fermée, on souffle par le nez
 // Une pose immobile, pour les vignettes : calme, l'œil droit devant.
 F.figer=p=>{const o=p.fig;F.finir(p);if(!o.masque)return;while(o.masques?.envoyer());o.e={...hum('calme')};o.masque.poser(o.e);const g=o.vif.geometry;g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true;reglages(o);o.u.uRegard.value.x=o.u.uRegard.value.y=0}
 // Qui regarde-t-on ? En combat, le rival ; en ville, celui qui parle.
 F.cible=p=>{const q=roam?.active?null:p===a?b:p.cible||a;return q&&q!==p?[q.x,q.floor+1.6,q.z]:null}
 return F
})()
donnerVisage(a,teintesDe(visage));donnerVisage(b,visageDe('Le Heaume Rouge'))
listeners.push(name=>{if((name==='ready'||name==='round')&&!R.software&&typeof aisance==='object'&&aisance.etaler&&!b.fig?.masques&&typeof document==='object'&&document.createElement)etaler(figure.preparer(),'grain')})
//@@ miroir.js
'use strict'
// Le miroir de la garde-robe : la page « Visage ». Un rayon par partie du visage, des vignettes qui montrent sa propre tête avec chaque choix, des glissières
// au pouce, une couleur libre partout où il y a une couleur, le hasard et le retour en arrière. Tout est gratuit et s'enregistre tout seul.
// Un autre module ajoute ses rayons par psyche.rayon({id,nom,avant,contenu:A=>[…]}) : A est l'établi décrit plus bas (voir coiffures.js).
const psyche=(()=>{
 const {floor,round}=Math,M={rayons:[],vu:'tete',pile:[],suite:null},hexa=c=>'#'+(c>>>0).toString(16).padStart(6,'0')
 const el=(t,cls,txt)=>make(t,cls||'',txt),bouton=(cls,txt,fn)=>{const b=el('button',cls,txt);b.type='button';b.onclick=fn;return b},choisi=(b,on)=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));return b}
 // ---- Changer, revenir -------------------------------------------------------------------------------
 // Un état par geste : toute une glissade, du doigt posé au doigt levé, ne compte que pour un.
 const copie=()=>JSON.stringify(visage),geste={cle:''}
 const retenir=k=>{if(k&&geste.cle===k)return;geste.cle=k;M.pile.push(copie());if(M.pile.length>40)M.pile.shift()}
 const rafraichir=()=>{const r=M.actions;if(r)r.retour.disabled=!M.pile.length}
 function poser(garder=true){visage.fait=true;if(garder)keep.set('visage',visage);donnerVisage(a,teintesDe(visage));M.montre=performance.now()}
 M.mettre=(k,v,{glisse=false,vite=false,fin=false}={})=>{retenir(glisse?k:'');if(fin)geste.cle='';visage[k]=v;figure.brouillon=vite;poser(!vite);if(!vite){figure.brouillon=false}rafraichir()}
 M.retour=()=>{const q=M.pile.pop();if(!q)return;Object.assign(visage,visagePropre(JSON.parse(q)));geste.cle='';poser();foley(700,500,.05,.06);renderSheet()}
 // ---- Les vignettes : sa propre tête, photographiée avec chaque choix -------------------------------------
 // Une par image au plus, seulement celles que l'on voit ; une vignette garde son ancienne image jusqu'à la nouvelle.
 const file=[],photos9=new Map(),cadres={tete:[.5,.05,2.35,0,0],oeil:[.1,.03,1.42,-.03,0,-.33],oeil1:[.32,.03,.80,-.03,.16,-.37],nez:[.82,0,.95,-.09,0,-.40],bouche:[.3,.02,.90,-.205,0,-.38],sourcil:[.12,.05,1.35,.06,0,-.35],oreille:[1.34,.04,1.0,-.055,.42,.11],marque:[.52,.04,1.50,-.02,.08,-.24],marqueG:[-.52,.04,1.50,-.02,-.08,-.24],dos:[2.7,.12,2.6,0,0],dessus:[.5,.6,2.5,.05,0]}
 let modele=null,loge=null;const oeil9=new T.PerspectiveCamera(24,1,.05,14)
 // v : un visage aux rangs (comme visage) ; cadre : un nom de cadres ou [tour, hauteur, distance, dy, dx, dz] : l'œil tourne autour du point que l'on vise, le nez, l'oreille… (dz : devant, c'est moins). poil : avec cheveux et barbe.
 M.vignette=(v,cadre,{poil=false,taille=128}={})=>{
  const cle=JSON.stringify([v,cadre,poil]),deja=photos9.get(cle);if(deja)return deja
  const c=el('canvas','photo'),o={c,v,cadre:cadres[cadre]||cadre,poil,cle};c.width=c.height=taille;c.voeu13=o;graver13(c,'coiffure');if(photos9.size>260)photos9.delete(photos9.keys().next().value);photos9.set(cle,c);file.push(o);return c // en attendant, une tête gravée dans le bois (vitrine.js)
 }
 const visible9=c=>{if(!c.isConnected)return false;const r=c.getBoundingClientRect(),b=c.closest('#sheetBody')?.getBoundingClientRect();return !b||r.bottom>b.top-60&&r.top<b.bottom+120}
 function tirer(){
  if(typeof relance13==='object'&&relance13.perdue)return;const quand=performance.now();let i=file.findIndex(o=>!(o.quand>quand)&&visible9(o.c));if(i<0){for(let k=file.length;k--;)if(!file[k].c.isConnected){photos9.delete(file[k].cle);file.splice(k,1)}return}
  const o=file.splice(i,1)[0],[az,ht,d,dy,dx,dz=0]=o.cadre
  if(!modele){loge=new T.Group();loge.position.y=heaven+20;world.add(loge);modele={face:new T.Group(),team:blue,marques:null,k:'',x:0,z:0,floor:0,vignette:true};loge.add(modele.face)}
  const q=teintesDe(o.v),nu=o.poil?q:{...q,coupe:'nu',barbe:'non'};loge.visible=true;figure.porter(modele,nu);if(o.poil){modele.crane=craneDe(q);if(coiffeurs.poser){coiffeurs.poser(modele,q,modele.crane);figure.lierPoil(modele)}else{const g=poilDe(q,blue,modele.crane);if(modele.poil9){modele.poil9.geometry.dispose();modele.poil9.geometry=g}else{modele.poil9=new T.Mesh(g,a.tete.material);modele.poil9.frustumCulled=false;modele.face.add(modele.poil9)}modele.poil9.visible=true}}else{if(modele.poil9)modele.poil9.visible=false;coiffeurs.retirer?.(modele)}
  figure.figer(modele)
  const Z=min(innerWidth,innerHeight,170),pr=R.getPixelRatio(),px=round(Z*pr),H=R.domElement.height,bg=world.background,n=world.fog?.near,f=world.fog?.far,S=R.shadowMap.autoUpdate,tv=town.visible,lv=land.visible,av=a.root.visible;world.background=fond9m;if(world.fog){world.fog.near=60;world.fog.far=90}R.shadowMap.autoUpdate=false;town.visible=land.visible=a.root.visible=false
  const y=heaven+20+.1+dy;oeil9.position.set(d*sin(az)*cos(ht)+dx,y+d*sin(ht),dz-d*cos(az)*cos(ht));oeil9.lookAt(dx,y,dz)
  try{R.setViewport(0,0,Z,Z);R.setScissor(0,0,Z,Z);R.setScissorTest(true);R.render(world,oeil9);const g=o.c.getContext('2d'),t9=o.c.width
   // Rien sur la photo, ou tout noir : la gravure reste, et l'on recommence un peu plus tard.
   const lu=(regarder13??=vide13())(R.domElement,0,H-px,px);if(lu.noire||lu.rien){o.essais=(o.essais||0)+1;o.quand=quand+min(2500,90*o.essais);if(o.essais<12||o.c.isConnected)file.push(o)}else{o.essais=0;g.clearRect(0,0,t9,t9);g.drawImage(R.domElement,0,H-px,px,px,0,0,t9,t9);o.c.dataset.prete='1'}}
  finally{loge.visible=false;R.setScissorTest(false);R.setViewport(0,0,innerWidth,innerHeight);world.background=bg;if(world.fog){world.fog.near=n;world.fog.far=f}R.shadowMap.autoUpdate=S;town.visible=tv;land.visible=lv;a.root.visible=av}
 }
 const fond9m=new T.Color(0x4a5a7c)
 // La carte graphique reprise puis rendue : les vignettes à l'écran reprennent leur gravure, puis leur photo, sur place ; les autres se referont.
 if(!R.software&&typeof C.addEventListener==='function')C.addEventListener('webglcontextrestored',()=>setTimeout(()=>{file.length=0;for(const [cle,c] of [...photos9]){const o=c.voeu13;if(!c.isConnected||!o){photos9.delete(cle);continue}delete c.dataset.prete;o.essais=0;o.quand=0;graver13(c,'coiffure');file.push(o)}},500))
 // ---- L'établi : de quoi composer un rayon -------------------------------------------------------------------
 const A=M.etabli={
  section(titre,...q){const s=el('section','coin');if(titre)s.append(el('h3','',titre));s.append(...q);return s},
  rang(...q){const r=el('div','rangee');r.append(...q);return r},
  // Des vignettes pour une liste de traits. o.cadre, o.v(id) : ce que l'on change pour la photo ; o.poil ; o.apres(id).
  tuiles(k,o={}){const g=el('div','tuiles'),L=Object.entries(o.liste||traits[k]),B=[];for(const [id,nom] of L){const b=bouton('tuile','',()=>{M.mettre(k,id);foley(900,600,.04,.06);for(const [q,i] of B)choisi(q,i===id);o.apres?.(id);if(o.relire)renderSheet()});if(!R.software&&o.cadre)b.append(M.vignette({...epure(o.garde),...visageDe9(k,id),...o.v?.(id)},o.cadre,{poil:!!o.poil}));b.append(el('span','',nom));choisi(b,visage[k]===id);B.push([b,id]);g.append(b)}return g},
  // Des mots, quand une image n'apprendrait rien.
  mots(k,o={}){const r=el('div','rangee'),B=[];for(const [id,nom] of o.liste||Object.entries(traits[k])){const b=bouton('',nom,()=>{M.mettre(k,id);foley(900,600,.04,.06);for(const [q,i] of B)choisi(q,i===id);if(o.relire)renderSheet()});choisi(b,visage[k]===id);B.push([b,id]);r.append(b)}return r},
  // Une glissière de -1 à 1, avec un cran doux au milieu.
  glisse(k,nom,bas,haut,o={}){const {min:m=-1,max:x=1}=o,l=el('label','glisse'),i=el('input'),t=el('span','',nom),d=el('small','',bas),f=el('small','',haut);i.type='range';i.min=m;i.max=x;i.step=(x-m)/80;i.value=visage[k]??0;i.setAttribute('aria-label',nom);if(o.fond)i.style.setProperty('--piste',o.fond)
   const lire=()=>{let v=+i.value;if(m===-1&&abs(v)<.07)v=0;return v};i.oninput=()=>M.mettre(k,lire(),{glisse:true,vite:!o.leger});i.onchange=()=>{M.mettre(k,lire(),{glisse:true,fin:true});if(o.relire)renderSheet()};l.append(t,d,i,f);return l},
  // Une couleur : des pastilles, puis deux glissières pour la choisir librement. rien : le nom du choix « aucune » (naturelle, comme l'autre œil…).
  teinte(k,titre,palette,{rien=null,vide=null}={}){
   const s=el('div','teinte'),r=el('div','rangee'),B=[],brut=()=>visage[k],vaut=()=>brut()??vide,H={},maj=()=>{for(const [b,c] of B)choisi(b,brut()===c);const c=vaut();if(c!=null){new T.Color(c).getHSL(H,T.SRGBColorSpace);if(H.s>.04)h9.value=H.h;l9.value=H.l;peindre()}}
   const h9=el('input'),l9=el('input'),peindre=()=>{h9.style.setProperty('--piste','linear-gradient(90deg,#e33,#ec3 17%,#4c4 33%,#3cc 50%,#36d 67%,#c3c 83%,#e33)');const c=new T.Color().setHSL(+h9.value,max(.35,H.s||.6),.5,T.SRGBColorSpace).getHex(T.SRGBColorSpace);l9.style.setProperty('--piste','linear-gradient(90deg,#0b0808,'+hexa(c)+' 50%,#fffaf2)')}
   if(rien!==null){const b=bouton('sans',rien,()=>{M.mettre(k,null);maj()});B.push([b,null]);r.append(b)}
   for(const c of palette){const b=bouton('pastille','',()=>{M.mettre(k,c);foley(900,600,.04,.05);maj()});b.style.setProperty('--c',hexa(c));b.setAttribute('aria-label',titre+' '+hexa(c));B.push([b,c]);r.append(b)}
   for(const [i,nom] of [[h9,'Teinte'],[l9,'Clarté']]){i.type='range';i.min=0;i.max=1;i.step=.005;i.setAttribute('aria-label',titre+' · '+nom);const lire=()=>new T.Color().setHSL(+h9.value,i===h9?max(.42,H.s||.6):(H.s??.6),clamp(+l9.value,.03,.97),T.SRGBColorSpace).getHex(T.SRGBColorSpace);i.oninput=()=>{M.mettre(k,lire(),{glisse:true,vite:true});peindre();for(const [b,c] of B)choisi(b,brut()===c)};i.onchange=()=>{M.mettre(k,lire(),{glisse:true,fin:true});new T.Color(visage[k]).getHSL(H,T.SRGBColorSpace)}}
   const libre=el('div','libre');libre.append(h9,l9);s.append(r,libre);maj();return s},
  bouton,choisi,el,mettre:M.mettre,relire:()=>renderSheet()}
 // La tête des vignettes : la sienne, sans ce qui cacherait le trait que l'on choisit.
 const epure=garde=>{const v={...visage,peinture:'non',cicatrices:[],fard:'non',nue:false,fait:false,corps:[]};for(const k of garde||[])v[k]=visage[k];return v},visageDe9=(k,id)=>({[k]:id})
 M.rayon=r=>{const i=M.rayons.findIndex(q=>q.id===r.avant);i<0?M.rayons.push(r):M.rayons.splice(i,0,r);return r}
 // ---- Les marques qui se cumulent -----------------------------------------------------------------------------
 // Une tuile s'ajoute ou s'enlève ; la dernière touchée se règle dessous : le côté, l'âge.
 M.tenue=null
 A.cumul=(k,liste,max9,cadre,photo)=>{
  const L=visage[k]||[],g=el('div','tuiles'),i=q=>L.findIndex(o=>o[0]===q),change=N=>{M.mettre(k,N);renderSheet()}
  for(const [id,o] of Object.entries(liste)){const on=i(id)>=0,b=bouton('tuile','',()=>{foley(on?600:900,on?420:600,.05,.06);if(on&&M.tenue===k+id){M.tenue=null;change(L.filter(q=>q[0]!==id))}else if(on){M.tenue=k+id;renderSheet()}else if(L.length>=max9)say(max9+' au plus. Enlève-en une d’abord.',2);else{M.tenue=k+id;change([...L,[id,1,.6]])}});if(!R.software&&photo)b.append(photo(id));b.append(el('span','',o.nom));choisi(b,on);if(M.tenue===k+id&&on)b.classList.add('tient');g.append(b)}
  const t=L.find(q=>k+q[0]===M.tenue),o=t&&liste[t[0]],S=[]
  if(o){const r=el('div','rangee reglage'),remplace=(j,v)=>change(L.map(q=>q===t?q.map((x,n)=>n===j?v:x):q));r.append(el('strong','',o.nom));if(!o.deux)for(const [n,v] of o.seulcote?[['À gauche',-1],['À droite',1]]:[['À gauche',-1],['À droite',1],['Des deux côtés',0]])if(!(o.oeil&&v===0))r.append(choisi(bouton('',n,()=>remplace(1,v)),t[1]===v));r.append(bouton('ote','Enlever',()=>{M.tenue=null;change(L.filter(q=>q!==t))}));S.push(r)
   if(!o.tatou&&!o.sec){const l=el('label','glisse'),x=el('input');x.type='range';x.min=0;x.max=1;x.step=.05;x.value=t[2];x.setAttribute('aria-label','Ancienneté');x.oninput=()=>{t[2]=+x.value;M.mettre(k,L.map(q=>[...q]),{glisse:true,vite:true})};x.onchange=()=>{t[2]=+x.value;M.mettre(k,L.map(q=>[...q]),{glisse:true,fin:true})};l.append(el('span','','Ancienneté'),el('small','','Fraîche'),x,el('small','','Ancienne'));S.push(l)}}
  return [...S,g]}
 // ---- Les rayons ------------------------------------------------------------------------------------------------
 const encres=[0x1c2c3c,0x141014,0x6a1c1c,0x1a4aa8,0x1f6a4a,0x7a3a8a,0xb06a1a],guerre=[0xb02222,0x1a4aa8,0xf2efe6,0x1c1a1e,0xe0a020,0x2a7a4a,0x7a3a9a,0xe8702a,0x58c0d8,0xd85a90],yeux9=[...traits.yeux],levres9=[0xb03a38,0xd0506a,0x8a2a3a,0x6a2438,0xe07a5a,0x3a1a22,0x7a4a9a]
 for(const r of [
  {id:'tete',nom:'Tête',contenu:()=>[A.section('Forme',A.tuiles('tete',{cadre:'tete'})),A.section('Affiner',A.glisse('joues','Joues','Creuses','Rondes'),A.glisse('machoire','Mâchoire','Fine','Large'),A.glisse('menton','Menton','Petit','Fort')),A.section('Oreilles',A.tuiles('oreilles',{cadre:'oreille',garde:['boucles']})),A.section('Boucles d’oreille',A.tuiles('boucles',{cadre:'oreille'}))]},
  {id:'peau',nom:'Peau',contenu:()=>[A.section('Teint',A.glisse('peau','Teint','Clair','Foncé',{min:0,max:7,leger:true,fond:'linear-gradient(90deg,'+traits.peau.map(hexa).join()+')'}),A.glisse('ton','Nuance','Rosé','Doré',{leger:true})),A.section('Taches',A.tuiles('taches',{cadre:'marque'})),A.section('Grain de beauté',A.tuiles('grain',{cadre:'marque',garde:['grainCote'],relire:true}),...visage.grain!=='non'?[A.cote('grainCote')]:[]),A.section('Rides',A.tuiles('rides',{cadre:'marque'}))]},
  {id:'yeux',nom:'Yeux',contenu:()=>[A.section('Forme',A.tuiles('oeil',{cadre:'oeil'})),A.section('Affiner',A.glisse('oeilT','Taille','Petits','Grands'),A.glisse('oeilX','Écart','Serrés','Écartés'),A.glisse('oeilY','Hauteur','Bas','Hauts'),A.glisse('oeilR','Inclinaison','Tombants','Relevés')),A.section('Couleur',A.teinte('iris','Couleur des yeux',yeux9,{vide:traits.yeux[visage.yeux]})),A.section('Œil gauche',A.teinte('iris2','Couleur de l’œil gauche',yeux9,{rien:'Comme l’autre',vide:visage.iris??traits.yeux[visage.yeux]})),A.section('Pupille',A.tuiles('pupille',{cadre:'oeil1'})),A.section('Cils',A.tuiles('cils',{cadre:'oeil1'}))]},
  {id:'sourcils',nom:'Sourcils',contenu:()=>[A.section('Forme',A.tuiles('sourcil',{cadre:'sourcil'})),A.section('Affiner',A.glisse('sourcilT','Épaisseur','Fins','Épais'),A.glisse('sourcilY','Hauteur','Bas','Hauts')),A.section('Couleur',A.teinte('sourcilC','Couleur des sourcils',traits.cheveux,{rien:'Comme les cheveux',vide:teintesDe(visage).cheveux}))]},
  {id:'nez',nom:'Nez',contenu:()=>[A.section('Forme',A.tuiles('nez',{cadre:'nez'})),A.section('Affiner',A.glisse('nezT','Taille','Petit','Grand'))]},
  {id:'bouche',nom:'Bouche',contenu:()=>[A.section('Forme',A.tuiles('bouche',{cadre:'bouche',garde:['levres']})),A.section('Lèvres',A.teinte('levres','Couleur des lèvres',levres9,{rien:'Naturelles',vide:0xb03a38}))]},
  {id:'cheveux',nom:'Cheveux',contenu:()=>[A.section('Coiffure',A.tuiles('coupe',{cadre:'tete',poil:true})),A.section('Couleur',A.rang(...traits.cheveux.map((c,i)=>{const b=bouton('pastille','',()=>{M.mettre('cheveux',i);renderSheet()});b.style.setProperty('--c',hexa(c));b.setAttribute('aria-label','Couleur '+(i+1));return choisi(b,visage.cheveux===i)})))]},
  {id:'barbe',nom:'Barbe',contenu:()=>[A.section('Barbe',A.tuiles('barbe',{cadre:'tete',poil:true}))]},
  {id:'marques',nom:'Cicatrices',contenu:()=>[A.section('Cicatrices',...A.cumul('cicatrices',Object.fromEntries(Object.entries(cicatrices.liste).filter(([,o])=>!o.tatou)),cicatrices.max,'marque',id=>M.vignette({...epure(),cicatrices:[[id,1,.55]]},'marque'))),A.section('Tatouages',...A.cumul('cicatrices',Object.fromEntries(Object.entries(cicatrices.liste).filter(([,o])=>o.tatou)),cicatrices.max,'marque',id=>M.vignette({...epure(['encre']),cicatrices:[[id,1,.55]]},'marque')),A.teinte('encre','Encre',encres))]},
  {id:'peintures',nom:'Peintures',contenu:()=>[A.section('Peinture de guerre',A.tuiles('peinture',{cadre:'marque',garde:['peintureC'],relire:true})),...visage.peinture!=='non'?[A.section('Couleur',A.teinte('peintureC','Couleur de la peinture',guerre),...toile.peintures[visage.peinture]?.cote?[A.cote('peintureCote')]:[])]:[],A.section('Fard',A.tuiles('fard',{cadre:'marque',garde:['fardC'],relire:true})),...visage.fard!=='non'?[A.section('Couleur du fard',A.teinte('fardC','Couleur du fard',[0x2a1a2a,0x141014,0x6a2438,0xc8486a,0x3a5a9a,0x2f7a6a,0xc89030,0x8a4fc4]))]:[]]}
  ,{id:'corps',nom:'Corps',contenu:()=>[A.section('Sur le torse et le dos',...A.cumul('corps',cicatricesCorps.liste,cicatricesCorps.max,'',id=>cicatricesCorps.vignette(id,teintesDe(visage).peau,visage.encre))),A.section('Encre des tatouages',A.teinte('encre','Encre',encres)),A.section('Se tourner',A.rang(bouton('','De face',()=>{M.tourne=0;M.cadrer()}),bouton('','De dos',()=>{M.tourne=PI;M.cadrer()})))]}
 ])M.rayon(r)
 A.cote=k=>A.rang(...[['À gauche',-1],['À droite',1]].map(([n,v])=>choisi(bouton('',n,()=>{M.mettre(k,v);renderSheet()}),visage[k]===v)))
 // ---- Au hasard : un visage qui se tient, pas un tirage de chaque trait -----------------------------------------------
 M.hasard=(r=Math.random)=>{const un=L=>L[floor(r()*L.length)],cle=k=>un(Object.keys(traits[k])),p=()=>clamp((r()+r()+r()-1.5)*1.1,-1,1),peu=q=>r()<q,C=Object.keys(cicatrices.liste).filter(k=>k!=='bandeau'),L=[];for(let n=peu(.55)?0:1+floor(r()*2.4);n--;)L.push([un(C),r()<.5?1:-1,r()]);if(peu(.08))L.push(['bandeau',r()<.5?1:-1,1])
  return visagePropre({...visage,peau:r()*7,ton:p()*.8,tete:cle('tete'),joues:p(),menton:p(),machoire:p(),oreilles:peu(.6)?'rondes':cle('oreilles'),boucles:peu(.75)?'non':cle('boucles'),nez:cle('nez'),nezT:p()*.8,oeil:oeilAuSort(r),oeilT:p()*.6+.12,oeilX:p()*.7,oeilY:p()*.6,oeilR:p()*.5,iris:null,yeux:floor(r()*7),iris2:peu(.07)?un(traits.yeux):null,pupille:peu(.93)?'ronde':cle('pupille'),cils:cle('cils'),
   sourcil:cle('sourcil'),sourcilT:p()*.6,sourcilY:p()*.5,sourcilC:null,bouche:cle('bouche'),levres:peu(.85)?null:un(levres9),taches:peu(.7)?'non':cle('taches'),grain:peu(.75)?'non':cle('grain'),grainCote:r()<.5?1:-1,rides:peu(.65)?'non':cle('rides'),fard:peu(.82)?'non':cle('fard'),peinture:peu(.72)?'non':cle('peinture'),peintureC:un(guerre),peintureCote:r()<.5?1:-1,cicatrices:L,coupe:cle('coupe'),cheveux:floor(r()*traits.cheveux.length),corps:visage.corps,barbe:peu(.55)?'non':cle('barbe'),...M.hasardPoil?.(r)})}
 // ---- La page -----------------------------------------------------------------------------------------------------------
 M.ouvrir=(body,cta)=>{
  cta.hidden=true;if(M.hautDe!==M.vu){M.hautDe=M.vu;M.haut=0}const haut=M.haut;body.className='pane miroir';$('#sheetNote').textContent='Tout est gratuit. Ton visage se voit quand ton heaume cède.'
  const r=M.rayons.find(q=>q.id===M.vu)||M.rayons[0],barre=el('div','rayons'),vitre=el('div','vitre');for(const q of M.rayons)barre.append(choisi(bouton('',q.nom,()=>{M.vu=q.id;M.tenue=null;foley(1000,700,.04,.05);renderSheet()}),q===r))
  vitre.append(...r.contenu(A));const retour=bouton('','Annuler',M.retour),hasard=bouton('gold','Au hasard',()=>{retenir('');Object.assign(visage,M.hasard());poser();tone(520,780,.12,'triangle',.06);renderSheet()}),nue=choisi(bouton('','Tête nue en ville',()=>{retenir('');visage.nue=!visage.nue;poser();renderSheet()}),visage.nue);retour.disabled=!M.pile.length;M.actions={retour}
  const pied=el('div','pied');pied.append(retour,hasard,nue);body.replaceChildren(barre,vitre,pied);vitre.scrollTop=haut;vitre.onscroll=()=>{M.haut=vitre.scrollTop}; /* la page se redessine à chaque choix : on reste où l'on était */const on=barre.querySelector('.on');if(on&&barre.scrollTo)barre.scrollLeft=on.offsetLeft-barre.clientWidth/2+on.offsetWidth/2
 }
 // ---- La vue : tout près du visage -----------------------------------------------------------------------------------------
 // Certains rayons tournent un peu la tête : les oreilles de côté, le nez de trois quarts.
 const tours={tete:.35,nez:.75,marques:.45,peintures:.35,yeux:.12,sourcils:.12,bouche:.3,cheveux:.3,barbe:.3,corps:.1},ouvert=()=>sheet?.tab==='visage'&&sheet.turn!==undefined&&roam.active
 let monte=0
 if(typeof aim==='function'){const cadre=aim;aim=function(){cadre();M.cadrer()}}
 // Le rayon du corps se regarde torse nu ; ailleurs, l'armure revient.
 const devetir=()=>{const nu=ouvert()&&M.vu==='corps';if(nu&&a.outfit==='armure')wear(a,'short',false);else if(!nu&&M.nu&&a.outfit!=='armure')wear(a,'armure',true);M.nu=nu;if(M.vu!=='corps')M.tourne=0}
 M.cadrer=()=>{devetir();if(!ouvert())return;const tel=(innerWidth<=680&&innerHeight>innerWidth*.8),b=gateAngle+sheet.shop.facing,pres=['yeux','sourcils','nez','bouche'].includes(M.vu);sheet.zoom=M.vu==='corps'?tel?3.1:2.1:pres?tel?2.95:2:tel?3.35:2.35;sheet.pitch=.03;sheet.turn=b+.1+(M.tourne||0);sheet.yaw=b+PI+.1+(tours[M.vu]||.3)}
 if(typeof direct==='function'){const dirige=direct;direct=function(d){dirige(d);const but=ouvert()?(M.vu==='corps'?.30:.36)-((innerWidth<=680&&innerHeight>innerWidth*.8)?.1:0):0;monte=abs(monte-but)<.002?but:mix(monte,but,min(1,d*4.5));if(monte)focus.y=monte}}
 listeners.push(name=>{if(name==='draw'&&M.nu&&!ouvert())devetir();if(name==='draw'&&!R.software&&sheet?.tab==='visage'&&file.length&&!(M.pas=1-(M.pas||0)))tirer()})
 M.file=file;return M
})()
wares.visage={label:'Visage',items:{}}
panes.visage=(body,cta)=>{psyche.ouvrir(body,cta);psyche.cadrer()}
// Depuis l'accueil : droit devant le miroir.
const allerMiroir=()=>{const d=doors.find(o=>o.id==='armoire');if(!d)return;if(typeof etages==='object'){if(d.piece&&d.piece!=='logis')etages.aller(d.piece);if(!d.piece){d.open();return}}const w=toWorld(d.x,d.z-.4);a.x=w.x;a.z=w.z;here=toTown(a.x,a.z);d.open()}
//@@ plaies.js
'use strict'
// Les marques et les mines. Le visage raconte le duel : la joue rougit puis vire au violet, l'œil enfle jusqu'à se fermer, l'arcade s'ouvre,
// le nez part de travers, les dents sautent, la terre et le sang collent. Il serre les dents quand il frappe, crie quand il prend.
// Toutes les marques d'une peau se mélangent dans un même masque posé dessus : aucun collage, aucun bord. Trois degrés par endroit.
// Une lame ouvre, un choc fait un bleu. Sang coupé dans le menu : les plaies deviennent des pansements, les bleus et la terre restent.
const rouge9=0xb01c2a,sombre9=0x6a0f1c,linge9=0xf2dfba,bleuit=9 // secondes avant qu'un coup rouge devienne violet
const plan9={lame:['arcade+','joue+','nez','front','levre','menton'],choc:['oeil+','pommette+','arcade+','nez','levre','machoire+','front','menton']} // + : du côté d'où vient le coup
const neuf9=()=>({visage:{},corps:{},n:0,dents:0,terre:0,gouttes:0}),teinte9=c=>{const o=new T.Color(c);return [o.r,o.g,o.b]},fondu=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]
const clarte=s=>{const [r,g,b]=teinte9(s);return .2126*r+.7152*g+.0722*b}
// Un bleu frais, puis mûr, puis presque noir : plus franc sur une peau claire, plus profond sur une peau foncée.
const tonBleu=(s,age)=>{const clair=clarte(s)>.2,p=teinte9(s);return age>1?fondu(p,teinte9(clair?0x4a1656:0x2c0c3c),.9):age?fondu(p,teinte9(clair?0x7a2f92:0x5a2470),clair?.82:.76):fondu(p,teinte9(clair?0xd8384a:0xc02a30),clair?.76:.7)}
const boue9=(s,p)=>clarte(s)>.12?fondu(p,teinte9(0x553417),.78):fondu(p,teinte9(0xb38a58),.42) // la terre du sol : sombre sur une peau claire, poudreuse sur une peau foncée
const cotePlaie=(p,cote,h)=>cote*cos(p.h-h)>0?1:-1 // la lame d'un droitier qui fait face arrive sur la gauche de l'autre
function marquer(p,type,cote=1,fort=1){
 const m=p.marques??=neuf9(),cle=cote>0?'D':'G',plan=plan9[type].map(k=>k.replace('+',cle));m.pire??=cote>0?1:-1 // le côté du premier coup mène : l'autre n'ira jamais jusqu'au troisième degré, et son œil reste ouvert
 const cache=p.traits?.bandeau||0,plafond=k=>{const f=/[a-z][DG]$/.test(k)?k.at(-1)==='D'?1:-1:0;return f&&(f!==m.pire||cache&&f!==cache&&k.startsWith('oeil'))?2:3} // un bandeau sur un œil : l'autre ne se ferme jamais
 for(let i=0;i<fort;i++){
  // La première place libre de la liste, avec un peu de hasard ; un coup au même endroit l'aggrave, jusqu'au troisième degré.
  const V=m.visage,libres=plan.filter(k=>(V[k]?.n||0)<plafond(k));if(!libres.length)break
  const k=libres[Math.random()<.6?0:Math.floor(Math.random()*min(4,libres.length))],o=m.visage[k]??={n:0,type,ne:t};o.n++;o.ne=t;if(type==='lame')o.type='lame';m.n++
  if(k==='levre'&&o.n>1||k==='nez'&&o.n>2)sauterDent(p)
  if(k==='nez'&&o.n>1)m.larmes=true // un coup sur le nez fait pleurer tout le monde
 }
 p.aPeindre=true;p.muri=false
}
function marquerCorps(p,z,type,n=1){const m=(p.marques??=neuf9()).corps[z]??={lame:0,choc:0,ne:t};m[type]=min(3,m[type]+n);m.ne=t;p.marques.n++;p.aPeindre=true;p.muri=false}
function salir(p,k){const m=p.marques??=neuf9();m.terre=min(3,m.terre+k);m.n++;p.aPeindre=true}
// ---- Peindre à même la surface ----------------------------------------------------------------------
// S(x,y) donne un point de la peau et sa normale.
const oeuf9=(cx,cy,cz,rx,ry,rz)=>(x,y)=>{const u=(x-cx)/rx,v=(y-cy)/ry,w=-sqrt(max(.03,1-u*u-v*v));return [x,y,cz+rz*w,u/rx,v/ry,w/rz]}
function sommet9(M,S,x,y,leve,c,gx=0,gy=0){const [X,Y,Z,a,b,d]=S(x,y),L=hypot(a,b,d);M.r=c[0];M.g=c[1];M.b=c[2];return M.vert(X+a/L*leve,Y+b/L*leve,Z+d/L*leve,a/L-gx,b/L-gy,d/L,0,0,0)}
// Une couche : une forme ovale aux bords fondus et un peu irréguliers. k : force, bord : où commence le fondu, relief : enflure, rude : irrégularité.
const couche=(x,y,rx,ry,c,o={})=>({x,y,rx,ry,c,k:.85,bord:.35,relief:0,rude:.12,g:x*37+y*91,ca:cos(o.rz||0),sa:sin(o.rz||0),...o})
const loin9=(o,x,y)=>{const X=x-o.x,Y=y-o.y,a=(X*o.ca+Y*o.sa)/o.rx,b=(Y*o.ca-X*o.sa)/o.ry,q=a*a+b*b;if(q>1.8225)return 2;const r=sqrt(q);if(!o.rude)return r;const h=atan2(b,a);return r*(1+o.rude*(sin(3*h+o.g)+.6*sin(5*h+2.1*o.g)+.4*sin(9*h+3.7*o.g)))}
const part9=(o,x,y)=>{const u=loin9(o,x,y);return u>=1?0:o.k*(1-ease((u-o.bord)/(1-o.bord)))}
const haut9=(L,x,y)=>{let h=0;for(let i=0;i<L.length;i++){const o=L[i],X=x-o.x,Y=y-o.y,a=(X*o.ca+Y*o.sa)/o.rx,b=(Y*o.ca-X*o.sa)/o.ry,q=a*a+b*b;if(q<1)h+=o.relief*(1-q)*(1-q)}return h}
const ton9=(L,peau,x,y)=>{let r=peau[0],g=peau[1],b=peau[2];for(let i=0;i<L.length;i++){const k=part9(L[i],x,y);if(k>0){const c=L[i].c;r+=(c[0]-r)*k;g+=(c[1]-g)*k;b+=(c[2]-b)*k}}return [r,g,b]}
// La peau gonflée : tout ce qui se pose ensuite suit l'enflure.
const enflee=(S,L9)=>{const L=L9.filter(o=>o.relief);return (x,y)=>{const q=S(x,y),h=haut9(L,x,y);if(!h)return q;const e=.012,l=hypot(q[3],q[4],q[5]),a=q[3]/l,b=q[4]/l,d=q[5]/l,gx=(haut9(L,x+e,y)-haut9(L,x-e,y))/(2*e),gy=(haut9(L,x,y+e)-haut9(L,x,y-e))/(2*e);return [q[0]+a*h,q[1]+b*h,q[2]+d*h,a-gx,b-gy,d]}}
// Le masque : une trame fine, chaque nœud mélange toutes les couches. Les carreaux intacts ne sont pas dessinés.
// Chaque « yield » est un point d'arrêt : le dessin peut s'étaler sur plusieurs images (voir peindre).
function* masque9(M,S,L,peau,[x0,x1,nx],[y0,y1,ny],dans=()=>true,leve=.0028){
 const E=enflee(S,L),N9=(nx+1)*(ny+1),id=new Int32Array(N9).fill(-1),touche=new Uint8Array(N9),C=new Float64Array(N9*3);let vide=true
 const X9=i=>x0+(x1-x0)*i/nx,Y9=j=>y0+(y1-y0)*j/ny
 for(let j=0,n=0;j<=ny;j++){if(j%9===8)yield;for(let i=0;i<=nx;i++,n++){
  const x=X9(i),y=Y9(j);if(!dans(x,y)){touche[n]=2;continue}
  let r=peau[0],g=peau[1],b=peau[2];for(let l=0;l<L.length;l++){const o=L[l],u=loin9(o,x,y);if(u>=1)continue;touche[n]=1;vide=false;const k=o.k*(1-ease((u-o.bord)/(1-o.bord)));if(k>0){r+=(o.c[0]-r)*k;g+=(o.c[1]-g)*k;b+=(o.c[2]-b)*k}}
  C[n*3]=r;C[n*3+1]=g;C[n*3+2]=b
 }}
 if(vide)return false
 const point=n=>{if(id[n]<0){const k=n*3;id[n]=sommet9(M,E,X9(n%(nx+1)),Y9(n/(nx+1)|0),leve,[C[k],C[k+1],C[k+2]])}return id[n]}
 for(let j=0;j<ny;j++){if(j%11===0)yield;for(let i=0;i<nx;i++){const n=j*(nx+1)+i,e=n+1,f=n+nx+2,h=n+nx+1,A=touche[n],B=touche[e],D=touche[f],F=touche[h];if(A===2||B===2||D===2||F===2||!(A||B||D||F))continue;const a=point(n),b=point(e),c=point(f),d=point(h);M.tri(a,c,b);M.tri(a,d,c)}}
 return true
}
// Une petite pastille : dent, goutte, tampon. tons : du centre au bord.
function tache(M,S,cx,cy,rx,ry,tons,{relief=0,leve=.003,rz=0,n=22,k=7,plat=.85}={}){
 const s=sin(rz),c=cos(rz),R0=M.n;for(let i=0;i<=k;i++){const u=i/k,q=u*(tons.length-1),a=min(tons.length-2,Math.floor(q)),col=fondu(tons[a],tons[a+1],ease(q-a)),b=relief*(1-u*u)**2,dh=-4*u*(1-u*u)*relief
  for(let j=0;j<n;j++){const h=j*tau/n,X=rx*u*cos(h),Y=ry*u*sin(h),nx=dh*cos(h)/rx,ny=dh*sin(h)/ry;sommet9(M,S,cx+X*c-Y*s,cy+X*s+Y*c,leve*(1-plat*u*u)+b,col,nx*c-ny*s,nx*s+ny*c)}}
 for(let i=0;i<k;i++)for(let j=0;j<n;j++){const a=R0+i*n+j,b=R0+i*n+(j+1)%n;if(i)M.tri(a,b,b+n);M.tri(a,b+n,a+n)}
}
// Un trait : un ruban qui suit la peau, effilé aux deux bouts. tons : couleurs d'un bord à l'autre.
function trait9(M,S,pts,l,tons,{leve=.004,bout=1,profil=u=>sin(PI*clamp(u,.02,.98))**.55,n=14,creux=0}={}){
 const at=u=>{const q=u*(pts.length-1),i=min(pts.length-2,Math.floor(q)),f=q-i,P=pts[max(0,i-1)],A=pts[i],B=pts[i+1],N=pts[min(pts.length-1,i+2)];return [0,1].map(d=>.5*(2*A[d]+(B[d]-P[d])*f+(2*P[d]-5*A[d]+4*B[d]-N[d])*f*f+(3*A[d]-P[d]-3*B[d]+N[d])*f**3))}
 const w=tons.length,R0=M.n;for(let i=0;i<=n;i++){const u=i/n,[x,y]=at(u),[X,Y]=at(min(1,u+.02)),[x2,y2]=at(max(0,u-.02)),L=hypot(X-x2,Y-y2)||1,px=-(Y-y2)/L,py=(X-x2)/L,e=l*profil(u)*bout
  for(let j=0;j<w;j++){const v=j/(w-1)*2-1;sommet9(M,S,x+px*e*v,y+py*e*v,leve*(1-v*v*.9)-creux*(1-abs(v)),tons[j])}}
 for(let i=0;i<n;i++)for(let j=0;j<w-1;j++){const a=R0+i*w+j;M.tri(a,a+1,a+w);M.tri(a+1,a+w+1,a+w)}
}
// ---- Le visage : la peau, les bosses et les mines sont l'affaire de coups.js et de figure.js -------------------------
const dunTrait=f=>(...x)=>{const g=f(...x);let r;do r=g.next();while(!r.done);return r.value} // tout d'un coup, pour qui n'est pas pressé
// ---- Une dent qui saute -----------------------------------------------------------------------------
const dents9=[];let dentMesh=null
const moulerDent=()=>{if(!dentMesh){const M=new Mason(true);M.ball(0,0,0,.03,.04,.024,0xfff8ea,0,8);M.lathe(0,-.05,0,[[.008,0],[.022,.03]],0xf1e2c4,0,6);dentMesh=M.geometry()}return dentMesh}
function sauterDent(p){
 const m=p.marques;if(!m||m.dents>4||R.software||!p.face.visible&&!p.corps?.tete&&p.head.visible)return
 m.dents++;p.aPeindre=true;signal('quenotte',{p});moulerDent()
 let o=dents9.find(o=>!o.vie);if(!o){if(dents9.length>5)return;o={g:new T.Mesh(dentMesh,p.tete.material)};o.g.frustumCulled=false;world.add(o.g);dents9.push(o)}
 const h=p.h+.5*(Math.random()-.5);Object.assign(o,{vie:5,x:p.x-.42*sin(p.h),y:p.floor+1.42,z:p.z-.42*cos(p.h),vx:-sin(h)*(1.8+Math.random()),vy:2.6+Math.random(),vz:-cos(h)*(1.8+Math.random()),r:9+8*Math.random()});o.g.visible=true;foley(2600,1500,.05,.12)
}
// ---- Le corps -------------------------------------------------------------------------------------
const lieux9={choc:[[.14,.42],[-.18,.31],[.06,.2]],lame:[[-.02,.37,.5],[.12,.27,-.6],[-.14,.22,.3]]}
// peau9 : le relief du corps sculpté (figurines.js) ; sans lui, l'ellipsoïde et le cylindre d'origine.
const peau9={torse:null,avant:null,mollet:null}
function* tracerTorse(o,s,sale){
 const M=new Mason(true),S=peau9.torse||oeuf9(0,.318,0,.39,.39,.298),p=teinte9(s),vieux=t-o.ne>bleuit,R9=teinte9(rouge9),N9=teinte9(sombre9),l9=teinte9(linge9),vif=fondu(p,teinte9(0xe0503c),.55),sang=teinte9(0x8e1220),terre=boue9(s,p),L=[],apres=[]
 for(const q of [[-.2,.12,.16,.1],[.2,.18,.14,.12],[.02,.5,.18,.07]].slice(0,Math.round(sale)))L.push(couche(...q,terre,{k:.7,bord:.15,rude:.3}))
 for(let i=0;i<o.choc;i++){const [x,Y]=lieux9.choc[i],mur=vieux||i<o.choc-1;if(mur)L.push(couche(x,Y,.18,.15,fondu(p,teinte9(0xa8902c),.5),{k:.6,bord:.5}));L.push(couche(x,Y,.14,.112,tonBleu(s,mur?1:0),{k:.95,bord:.25,relief:.014}))}
 for(let i=0;i<o.lame;i++){const [x,Y,rz]=lieux9.lame[i],l=.22,dx=cos(rz)*l/2,dy=sin(rz)*l/2,pts=[[x-dx,Y-dy],[x,Y+.012],[x+dx,Y+dy]]
  if(gore){L.push(couche(x,Y,l*.64,.055,vif,{rz,k:.9,bord:.1}));if(o.lame>2)L.push(couche(x+.02,Y-.06,.075,.09,sang,{k:.92,bord:.7,rude:.2}));apres.push(E=>{trait9(M,E,pts,.019,[R9,fondu(R9,[1,.4,.4],.2),N9,fondu(R9,[1,.4,.4],.2),R9],{leve:.009,creux:.003,n:18});for(const [u,b] of [[.5,.11],[-.35,.07]])trait9(M,E,[[x+dx*u,Y+dy*u],[x+dx*u+.004,Y+dy*u-b/2],[x+dx*u,Y+dy*u-b]],.0095,[N9,R9,R9,N9],{leve:.01,profil:u=>.6+.4*u})})}
  else apres.push(E=>{for(const q of [-.5,.5])trait9(M,E,[[x+dx*q-dy*.5,Y+dy*q+dx*.45],[x+dx*q+dy*.5,Y+dy*q-dx*.45]],.024,[l9,l9,l9],{leve:.011,profil:()=>1,n:6})})}
 yield;yield* masque9(M,S,L,p,[-.37,.37,34],[-.02,.66,30],peau9.torse?(x,Y)=>(x/.36)**2+((Y-.34)/.4)**2<.86:(x,Y)=>(x/.39)**2+((Y-.318)/.39)**2<.955,.0045);const E=enflee(S,L);yield;for(const f of apres)f(E)
 return M.n?M.geometry():null
}
// Sur un membre nu, l'os est un cylindre de hauteur 1 que le jeu étire : x fait le tour, y suit l'os.
function* tracerMembre(o,s,f,sale,os='avant'){
 const M=new Mason(true),r=.129,S=peau9[os]?.(f)||((x,Y)=>[r*sin(x),Y,-r*cos(x),sin(x),0,-cos(x)]),p=teinte9(s),vieux=t-o.ne>bleuit,R9=teinte9(rouge9),N9=teinte9(sombre9),l9=teinte9(linge9),L=[],apres=[]
 if(sale>.6)L.push(couche(.4*f,-.3,1.1,.22,boue9(s,p),{k:.7,bord:.1,rude:.3}))
 for(let i=0;i<o.choc;i++){const h=[-.5,.9,-1.7][i]*f,Y=[.16,-.2,.02][i];L.push(couche(h,Y,.66,.26,tonBleu(s,vieux||i<o.choc-1?1:0),{k:.95,bord:.2,relief:.008}))}
 for(let i=0;i<o.lame;i++){const h=[.35,-.9,1.5][i]*f,Y=[.05,.22,-.12][i],pts=[[h-.55,Y-.05],[h,Y+.01],[h+.55,Y+.07]]
  if(gore){L.push(couche(h,Y,.75,.12,fondu(p,teinte9(0xe0503c),.55),{k:.9,bord:.1}));apres.push(E=>{trait9(M,E,pts,.035,[R9,N9,R9],{leve:.008,n:12});trait9(M,E,[[h+.1,Y],[h+.12,Y-.12],[h+.08,Y-.24]],.05,[N9,R9,N9],{leve:.009,profil:u=>.5+.5*u,n:8})})}
  else apres.push(E=>trait9(M,E,[[h-1.5,Y],[h,Y+.01],[h+1.5,Y]],.075,[l9,l9,l9],{leve:.009,profil:()=>1,n:16}))}
 yield;yield* masque9(M,S,L,p,[-PI,PI,26],[-.48,.48,16],undefined,.004);const E=enflee(S,L);yield;for(const g of apres)g(E)
 return M.n?M.geometry():null
}
const forgerTorse=dunTrait(tracerTorse),forgerMembre=dunTrait(tracerMembre)
const patronMembre=(p,z)=>{const o=(z.startsWith('bras')?p.hands:p.legs)[z.endsWith('G')?0:1];return z.startsWith('bras')?o.fore:o.shin}
function poser9(p,cle,parent,g){
 const L=p.peints??={};let m=L[cle];if(!g){if(m)m.visible=false;return}
 if(!m){m=L[cle]=new T.Mesh(g,p.tete.material);m.frustumCulled=false;m.userData.bare=true;parent.add(m)}else{m.geometry.dispose();m.geometry=g;if(m.parent!==parent)parent.add(m)}
 m.visible=true;return m
}
// Refaire un visage marqué coûte bien plus qu'une image : on ne refait que ce qui a changé, trois millisecondes à la fois, et l'ancien masque
// reste en place jusqu'au dernier trait. Le coup est parti depuis un dixième de seconde quand la marque paraît.
const toiles9=[]
function peindre(p){
 p.aPeindre=false;if(R.software||!p.tete)return;const m=p.marques??=neuf9(),s=p.skinMat.color.getHex(),V=p.toile9??={},age=o=>t-o.ne>bleuit?'v':'r'
 p.peinteA=t
 const demande=(cle,signe,parent,trace)=>{if(V[cle]===signe)return;V[cle]=signe;const i=toiles9.findIndex(o=>o.p===p&&o.cle===cle&&!o.g);if(i>=0)toiles9.splice(i,1);if(trace)toiles9.push({p,cle,parent,trace,s:signe});else{for(const o of toiles9)if(o.p===p&&o.cle===cle)o.nul=true;poser9(p,cle,parent(),null)}}
 coups.peindre(p)
 if(!p.peau10&&!p.corps9)for(const z of spots9)if(z!=='tete'){ // peau10 : la peau dessine elle-même ses marques (meurtri.js)
  const o=m.corps[z]||{choc:0,lame:0,ne:-99},torse=z==='torse',vu=m.corps[z]||m.terre>(torse?.6:.9),sale=torse?Math.round(m.terre):m.terre>.6
  demande(z,vu?s+(gore?'g':'')+o.choc+o.lame+age(o)+sale:'',()=>torse?p.body:patronMembre(p,z),vu?()=>torse?tracerTorse(o,s,m.terre):tracerMembre(o,s,z.endsWith('G')?-1:1,m.terre,z.startsWith('bras')?'avant':'mollet'):null)
 }
 voirMarques(p)
}
function avancerToiles(ms){
 const de=performance.now();while(toiles9.length){const o=toiles9[0];o.g??=o.trace();const r=o.g.next();if(r.done){toiles9.shift();if(o.nul)r.value?.dispose();else{poser9(o.p,o.cle,o.parent(),r.value);voirMarques(o.p)}}if(performance.now()-de>ms)return}
}
function voirMarques(p){const L=p.peints;if(!L)return;const m=p.marques;if(L.torse)L.torse.visible=p.shorts.visible&&!!(m?.corps.torse||m?.terre>.6);for(const z of members)if(L[z])L[z].visible=!!(m?.corps[z]||m?.terre>.9)&&!p.corps?.perdu.has(z)&&patronMembre(p,z).visible}
function effacer(p){p.marques=neuf9();p.toile9={};for(let i=toiles9.length;i--;)if(toiles9[i].p===p)toiles9.splice(i,1);p.bleus={};p.dur9=p.peine10=0;p.aPeindre=false;coups.effacer(p);p.sali9={sang:0,terre:0};for(const k in p.peints||{})p.peints[k].visible=false;capeSale(p,0,0)}
// ---- L'équipement --------------------------------------------------------------------------------
// Le sang et la terre s'accrochent aussi au métal, au cuir et au drap : armure.js les dessine, ici on compte.
const tacher=(p,sang,terre=0)=>{const o=p.sali9??={sang:0,terre:0};o.sang=clamp(o.sang+sang);o.terre=clamp(o.terre+terre)}
// Où en est le corps, de 0 (neuf) à 1 (à bout) : les chutes comptent autant que la vie perdue.
const misere=p=>clamp(((p.tapis||0)+1-p.hp/maxHP)/3*1.15)
function capeSale(p,sang,terre){
 if(p.cape?.salir){const c=p.cape,cle=Math.round(sang*10)+'/'+Math.round(terre*8);if(c.saleVu!==cle){c.saleVu=cle;c.salir(sang,terre)}return}
 const c=p.cape,sheet=c?.children?.find(m=>m.geometry?.attributes.color);if(!sheet)return;const K=sheet.geometry.attributes.color;if(!c.propre)c.propre=K.array.slice()
 const cle=Math.round(sang*5)+'/'+Math.round(terre*5);if(c.saleVu===cle)return;c.saleVu=cle;const A=K.array,B=c.propre,N=23,s9=[.27,.006,.012],t9=[.19,.1,.045],alea9=n=>{const x=sin(n*127.1+31)*43758.5;return x-Math.floor(x)}
 for(let i=0;i<K.count;i++){const col=i%N,row=(i/N|0)/22,g=alea9((col/3|0)*7+(row*8|0)*31),q=alea9(i),b=clamp(terre*1.35*(row*1.25-.28)+(q-.5)*.35*terre),r=g>1-.4*sang?.55+.4*q:0;for(let k=0;k<3;k++)A[i*3+k]=mix(mix(B[i*3+k],t9[k],b*.85),s9[k],r)}
 K.needsUpdate=true
}
for(const p of fighters)if(p.cape?.dye){const dye=p.cape.dye;p.cape.dye=(...x)=>{dye(...x);p.cape.propre=null;p.cape.saleVu='0/0'}}
listeners.push((name,e)=>{
 if(name==='mend')effacer(e.p)
 else if(name==='hit'&&e.p.corps&&e.spot){
  const {p,q,kind,h}=e,z=e.spot.z,lame=kind==='hit'&&(blades.has(q.weapon)||q.weapon==='spear'),cote=cotePlaie(p,q.cote||(q.second?-1:1),h),lourd=q.weapon==='hammer'||kind==='barrel'||kind==='slam'||kind==='lutte'||(e.full||0)>=14
  p.bleus??={};tacher(p,e.spot.nu?.13:.06,.02);if(e.spot.nu)tacher(q,.05)
  // Sous le casque, seul un choc lourd marque ; à nu, tout marque, et deux fois plus fort.
  if(z==='tete'){if(e.spot.nu){marquer(p,lame?'lame':'choc',cote,lourd?3:2);if(!lame&&lourd&&Math.random()<.6)sauterDent(p)}else if(lourd)marquer(p,'choc',cote,1)}
  else if(e.spot.nu){if(lame)marquerCorps(p,z,'lame');else{p.bleus[z]=(p.bleus[z]||0)+1;marquerCorps(p,z,'choc',lourd?2:1)}}
  else if(lourd){p.bleus[z]=(p.bleus[z]||0)+.5;marquerCorps(p,z,'choc')}
  // Le sang gicle sur les deux visages ; une lame qui passe près érafle.
  if(e.spot.nu&&lame)for(const o of [p,q])if(o.face.visible){(o.marques??=neuf9()).gouttes+=o===p?2:1;o.marques.n++;o.aPeindre=true}
  if(z!=='tete'&&p.face.visible&&Math.random()<.3)marquer(p,lame?'lame':'choc',cote,1)
 }
 // La chute marque aussi : on se relève avec un œil noir, puis le nez de travers et une dent en moins.
 else if(name==='tapis'){marquer(e.p,'choc',Math.random()<.5?-1:1,e.n>1?4:3);if(e.n>1){marquer(e.p,'lame',1,2);sauterDent(e.p)}tacher(e.p,.16,.2)}
 else if(name==='gore')for(const p of fighters)p.aPeindre=true
 else if(name==='tick'){
  // À chaque chute dans le sable, la terre colle.
  for(const p of fighters){if(p.k==='fall'&&p.bounces>0){if(!p.roule9){p.roule9=true;salir(p,.55);tacher(p,0,.22)}}else if(p.k!=='fall')p.roule9=false}
  for(const o of dents9)if(o.vie>0){o.vie-=e.d;o.vy-=14*e.d;o.x+=o.vx*e.d;o.y+=o.vy*e.d;o.z+=o.vz*e.d;const sol=level(o.x,o.z)+.03;if(o.y<sol){o.y=sol;o.vy=o.vy<-1?-o.vy*.4:0;o.vx*=.6;o.vz*=.6;o.r*=.5}o.g.rotation.x+=o.r*e.d;o.g.rotation.z+=o.r*.7*e.d;o.g.position.set(o.x,o.y,o.z);if(o.vie<=0){o.vie=0;o.g.visible=false}}
 }
 else if(name==='draw'&&!R.software)for(const p of fighters){
  if(p.face.visible)figure.humeur(p,coups.mineDe(p))
  const S=p.cloak?.userData.scars.sali?.value,o=p.sali9;if(S&&o){const sg=gore?o.sang:0;S.x+=(sg-S.x)*.12;S.y+=(o.terre-S.y)*.12;capeSale(p,sg,o.terre)}
  if(!p.marques?.n&&!p.peine10&&!fatigue(p))continue
  const dur=roam?.active?0:Math.round(5*fatigue(p))/5;if(dur!==p.peine10){p.peine10=dur;p.dur9=.45*dur;p.aPeindre=true} // peine10 : l'effort et les coups, de 0 à 1, pour le visage. dur9 : ce qu'en lit chevelure.js, le sang y colle quelques mèches, il ne les teint pas toutes
  // Le rouge vire au violet : une seule retouche, quand la dernière marque a vieilli.
  if(!p.aPeindre&&p.marques?.n&&!p.muri&&t-(p.peinteA||0)>bleuit+.5){p.muri=true;p.aPeindre=true}
  if(p.aPeindre&&(p.face.visible||p.shorts.visible||p.hands.some(o=>o.nu)||p.legs.some(o=>o.nu)))peindre(p);else voirMarques(p)
 }
 if(name==='draw'&&!R.software){if(toiles9.length)avancerToiles(2.5)}
})
//@@ coiffures.js
'use strict'
// Les coiffures : des formes, rien que des formes. Chaque mèche est sculptée : elle sort du crâne, prend du corps, se couche sur sa voisine et finit en pointe.
// Tout suit la tête que donne craneDe (visage.js) : ligne des cheveux, oreilles, mâchoire. La matière, le vent, les coups et le miroir sont dans chevelure.js.
// La peau n'est sondée qu'une fois par tête : une carte des rayons autour d'elle (relief9), que toutes les mèches lisent.
// Repère : le centre du crâne, en unités de tête (tailleTete la porte à la taille du chevalier). Le visage regarde vers -z, +x est à sa droite, y monte.
//   coupes9[clé]={nom,faire(M,v)}   barbes9[clé]={nom,faire(M,v)}   postiches10[clé]={nom,faire(M,v)}   une nouveauté s'ajoute à la FIN de sa liste
// Codes de matière : 0 cheveu, 1 barbe, 2 duvet du crâne, 3 duvet des joues, 4 crépu, 5 natte collée, 6 métal, 7 étoffe ou cuir, 8 plume, 9 perle, 10 torsade, 11 feuille, 12 flamme.
const deg9=PI/180,NOEUDS9=5
const dir9=p=>{const l=hypot(p[0],p[1],p[2])||1;return [p[0]/l,p[1]/l,p[2]/l]}
const cr9=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t)
// La carte d'un crâne : à quelle distance est la peau dans chaque direction, depuis le point O d'où tetes.js lance ses rayons.
function* sonder9(C){
 if(C.relief9)return
 const O=typeof tetes==='object'?tetes.O:[0,0,0],nh=60,ne=30,R9=new Float32Array((nh+1)*(ne+1));for(let j=0;j<=ne;j++){for(let i=0;i<nh;i++){const q=C.peau(-PI+tau*i/nh,-PI/2*.99+PI*.99*j/ne);R9[j*(nh+1)+i]=hypot(q[0]-O[0],q[1]-C.y-O[1],q[2]-O[2])}if(j%3===2)yield}
 for(let j=0;j<=ne;j++)R9[j*(nh+1)+nh]=R9[j*(nh+1)]
 C.relief9={O,rayon(h,e){const x=((h/tau+.5)%1+1)%1*nh,y=clamp((e/(PI*.99)+.5)*ne,0,ne),i=min(nh-1,Math.floor(x)),j=min(ne-1,Math.floor(y)),f=x-i,g=y-j,o=j*(nh+1)+i;return (R9[o]*(1-f)+R9[o+1]*f)*(1-g)+(R9[o+nh+1]*(1-f)+R9[o+nh+2]*f)*g}}
}
const dun9=g=>{let r;while(!(r=g.next()).done);return r.value},relief9=C=>{if(!C.relief9)dun9(sonder9(C));return C.relief9}
// Une langue de feu, pour la Crête de feu et pour le cimier Flamme (brasier.js) : elle file en ondulant, puis sa pointe se redresse. r : la racine, dir : où elle part, L : sa longueur, couche : de combien elle file vers l'arrière, cote : vers le côté.
const langue9=(r,dir,L,{couche=.5,cote=0,grain=0}={})=>{const g=grain*6.28;return u=>{const m=u-.10*u*u*u,b=couche*(u**1.6-.42*ease((u-.60)/.40)*u)+.055*u*sin(u*6.2+g*1.7),s=.075*sin(u*5.6+g)*u;return [r[0]+L*(dir[0]*m+cote*u**1.4+s),r[1]+L*(dir[1]*m+.08*u**5),r[2]+L*(dir[2]*m+b)]}}
// Sa largeur : un ventre rond, une taille fine, une pointe.
const ventre9=(u,v=.3)=>(1-u)**.74*(.50+.80*sin(PI*min(1,u/v)*.5)**1.3-.30*ease((u-v)/.34)+.34*sin(PI*clamp((u-.46)/.54)))
class Perruque{
 constructor(C,fin=true,graine=7,nord=false){
  this.C=C;this.relief=relief9(C);this.fin=fin;this.nord=nord;this.r=dice(graine);this.n=0;this.cap=3000;this.idx=[];this.code=0;this.num=0;this.chaines={};this.teinte=[0,1];this.B=.5;this.bords=new Map()
  for(const [k,w] of Perruque.champs)this[k]=new Float32Array(this.cap*w)
 }
 static champs=[['P',3],['N',3],['F',4],['Q',4],['V',4],['H',4]] // place, normale, fil et avancée, travers-numéro-ombre-code, chaîne-avancée-poids-frisson, désordre et son seuil
 grandir(){this.cap*=2;for(const [k,w] of Perruque.champs){const a=new Float32Array(this.cap*w);a.set(this[k]);this[k]=a}}
 sommet(p,n,t,u,x,ombre,v,h){
  if(this.n>=this.cap)this.grandir();const i=this.n++,a=i*3,b=i*4,l=1/(hypot(n[0],n[1],n[2])||1)
  this.P[a]=p[0];this.P[a+1]=p[1];this.P[a+2]=p[2];this.N[a]=n[0]*l;this.N[a+1]=n[1]*l;this.N[a+2]=n[2]*l
  this.F[b]=t[0];this.F[b+1]=t[1];this.F[b+2]=t[2];this.F[b+3]=mix(this.teinte[0],this.teinte[1],u)
  this.Q[b]=x;this.Q[b+1]=this.num;this.Q[b+2]=ombre;this.Q[b+3]=this.code;if(v)for(let k=0;k<4;k++)this.V[b+k]=v[k];if(h)for(let k=0;k<4;k++)this.H[b+k]=h[k];return i
 }
 tri(a,b,c){this.idx.push(a,b,c)}
 // ---- Le crâne ------------------------------------------------------------------------------------
 // Un point de la peau à l'azimut h et la hauteur e, en degrés, k au-dessus d'elle. Le quatrième nombre retient k : la mèche y colle.
 peau(h,e,k=0){const a=h*deg9,b=clamp(e,-88,88)*deg9,{O,rayon}=this.relief,q=rayon(a,b)+k,c=cos(b);return [O[0]+c*sin(a)*q,O[1]+sin(b)*q,O[2]-c*cos(a)*q,k]}
 // La direction d'un point vu de O : azimut, hauteur, en radians, et sa distance.
 vers(p){const O=this.relief.O,x=p[0]-O[0],y=p[1]-O[1],z=p[2]-O[2],d=hypot(x,y,z)||1e-6;return [atan2(x,-z),Math.asin(clamp(y/d,-1,1)),d]}
 // Depuis l'épi : g tourne (0 devant, 90 à sa droite, 180 derrière), f va de 0 à l'épi à 1 sur la ligne des cheveux, au-delà il la dépasse.
 epi(g,f,k=0){
  const a=f*this.bord(g),h=g*deg9,B=this.B,S=sin(a),X=S*sin(h),Y=cos(a)*cos(B)+S*cos(h)*sin(B),Z=cos(a)*sin(B)-S*cos(h)*cos(B);return this.peau(atan2(X,-Z)/deg9,Math.asin(clamp(Y,-1,1))/deg9,k)
 }
 // Depuis la raie : t s'écarte du milieu du crâne vers une oreille, v va du front (0) au sommet (90) puis à la nuque (180).
 lat(t,v,k=0){const C=this.C,a=t*deg9,b=v*deg9,X=sin(a),Y=cos(a)*sin(b),Z=-cos(a)*cos(b);return this.peau(atan2(X,-Z)/deg9,Math.asin(clamp(Y,-1,1))/deg9,k)}
 bord(g){ // ouverture, depuis l'épi, à laquelle on croise la ligne des cheveux
  const q=((Math.round(g/5)*5)%360+360)%360,b=(q,L=this.bords)=>{const cle=q+'/'+this.B;let a=L.get(cle);if(a===undefined){const h=q*deg9,B=this.B;let lo=.4,hi=2.9;for(let i=0;i<18;i++){a=(lo+hi)/2;const S=sin(a),X=S*sin(h),Y=cos(a)*cos(B)+S*cos(h)*sin(B),Z=cos(a)*sin(B)-S*cos(h)*cos(B);Math.asin(clamp(Y,-1,1))>this.C.lisiere(atan2(X,-Z))?lo=a:hi=a}L.set(cle,a)}return a}
  const lo=Math.floor(g/5)*5,f=(g-lo)/5;return mix(b((lo%360+360)%360),b(((lo+5)%360+360)%360),f)
 }
 // Le dehors en un point : la pente de la peau en dessous, qui s'aplatit vers le bas pour ce qui pend.
 dehors(p){const C=this.C,plat=clamp(1+(p[1]+.12)*4,0,1);return [p[0]/C.rx**2,p[1]*plat/C.ry**2,(p[2]-C.z)/C.rz**2]}
 // Un chemin lisse par des points ; ceux qui portent k restent à k de la peau, les autres ne la traversent jamais.
 chemin(L,n,ecart=.004,marge=.024){
  const m=L.length-1,C=this.C,pts=[],at=(u,i=min(m-1,Math.floor(u*m)),t=u*m-i)=>{const a=L[max(0,i-1)],b=L[i],c=L[i+1],d=L[min(m,i+2)],p=[0,1,2].map(q=>cr9(a[q],b[q],c[q],d[q],t)),colle=b[3]!==undefined&&c[3]!==undefined,k=colle?cr9(a[3]??b[3],b[3],c[3],d[3]??c[3],t):ecart,O=this.relief.O,[h,b9,e]=this.vers(p),r=this.relief.rayon(h,b9),but=colle?r+k:max(e,r+k),s=but/e,q=[O[0]+(p[0]-O[0])*s,O[1]+(p[1]-O[1])*s,O[2]+(p[2]-O[2])*s];if(ecart>-1&&q[1]<-.155){const d=hypot(q[0],q[2]),n=habit9(atan2(q[0],-q[2])/deg9,q[1],this.nord)+marge;if(d<n){q[0]*=n/d;q[2]*=n/d}}return q}
  const N9=max(10,n*2),S=[at(0)],D=[0];for(let i=1;i<=N9;i++){const p=at(i/N9),o=S[i-1];S.push(p);D.push(D[i-1]+hypot(p[0]-o[0],p[1]-o[1],p[2]-o[2]))}
  const tot=D[N9];for(let i=0,j=0;i<=n;i++){const d=tot*i/n;while(j<N9-1&&D[j+1]<d)j++;const f=clamp((d-D[j])/(D[j+1]-D[j]||1));pts.push([0,1,2].map(q=>mix(S[j][q],S[j+1][q],f)))}
  pts.long=tot;return pts
 }
 // ---- La mèche ------------------------------------------------------------------------------------
 // L : chemin. l : demi-largeur, e : épaisseur rapportée à la largeur. ferme : fermée par-dessous (bout libre). bout : 'pointe', 'rond' ou 'coupe'.
 // groupe : le numéro commun de mèches qui n'en font qu'une, pour une même teinte. vrille : torsion en radians du début à la fin. noue : [rayon, tours, phase], la mèche tourne autour de son chemin (boucle). chaine : numéro de la chaîne qui la porte.
 meche(L,l,o={}){
  const {e=.55,ferme=false,bout='pointe',vrille=0,noue=null,racine=.62,vol=.34,pointe=1.35,fil=.72,ombre=1,chaine=null,souple=1,defait=null,cache=false,chair=null}=o
  const fin=this.fin,n=max(2,Math.round((o.n||7)*(fin?1:.5))),K=ferme?(fin?o.K||6:4):(fin?o.K||5:3),P=o.brut?L:this.chemin(L,n,o.ecart,o.marge),m=P.length-1;this.num=(o.groupe??this.r()*.99)+(o.motif||0);const id=this.num,first=this.n,code0=this.code;if(o.code!==undefined)this.code=o.code
  const large=o.large||(u=>(racine+(1-racine)*ease(u/vol))*(bout==='coupe'?1:bout==='rond'?sqrt(max(0,1-max(0,(u-.72)/.28)**2)):(1-u**pointe)**fil))
  let Bx=0,By=0,Bz=0;const D=defait===null?(this.r()<.5?1:-1)*(.5+this.r()):0,seuil=Math.floor(this.r(0,3)),leve=this.r(-.2,.6)
  for(let i=0;i<=m;i++){
   const u=i/m,p=P[i],q=P[min(m,i+1)],z=P[max(0,i-1)];let tx=q[0]-z[0],ty=q[1]-z[1],tz=q[2]-z[2],s=1/(hypot(tx,ty,tz)||1);tx*=s;ty*=s;tz*=s
   let [nx,ny,nz]=o.face?o.face(u,p,i):this.dehors(p);let d=nx*tx+ny*ty+nz*tz;nx-=d*tx;ny-=d*ty;nz-=d*tz;s=hypot(nx,ny,nz);if(s<1e-4){nx=-ty;ny=tx;nz=0;s=hypot(nx,ny)||1}nx/=s;ny/=s;nz/=s
   let bx=ty*nz-tz*ny,by=tz*nx-tx*nz,bz=tx*ny-ty*nx;if(o.travers){const [q,k]=o.travers(i);[bx,by,bz]=dir9([mix(bx,q[0],k),mix(by,q[1],k),mix(bz,q[2],k)])}if(i&&bx*Bx+by*By+bz*Bz<0&&!vrille&&!o.face){bx=-bx;by=-by;bz=-bz;nx=-nx;ny=-ny;nz=-nz}Bx=bx;By=by;Bz=bz
   if(vrille){const a=vrille*u+(o.phase||0),c=cos(a),w=sin(a);[bx,by,bz,nx,ny,nz]=[bx*c+nx*w,by*c+ny*w,bz*c+nz*w,nx*c-bx*w,ny*c-by*w,nz*c-bz*w]}
   let cx=p[0],cy=p[1],cz=p[2];if(noue){const a=noue[1]*tau*u+(noue[2]||0),R9=noue[0]*(noue[3]?noue[3](u):ease(u/.2)),c=cos(a)*R9,w=sin(a)*R9;cx+=bx*c+nx*w;cy+=by*c+ny*w;cz+=bz*c+nz*w}
   const U9=o.avance?o.avance(i):u,w=max(1e-5,l*large(u)),h=min(w*e,o.epais||9),dw=(large(min(1,u+.03))-large(max(0,u-.03)))*l/(.06*P.long||1),pl=(o.creux||0)*w
   const vif=this.vif(chaine,cx,cy,cz,u,souple,P.long),des=defait===null?[bx*D*.085*u*u+nx*leve*.1*u,by*D*.085*u*u+ny*leve*.1*u-.03*u*u,bz*D*.085*u*u+nz*leve*.1*u,seuil]:defait?defait(u,[cx,cy,cz],[bx,by,bz],[nx,ny,nz]):null,sombre=o.nuit?o.nuit(u,i):ombre*mix(cache?.42:.66,1,ease(u/.38))
   if(i===m&&bout==='pointe'){const k=this.sommet([cx,cy,cz],[nx+tx*.6,ny+ty*.6,nz+tz*.6],[tx,ty,tz],1,0,sombre,vif,des);const r0=first+(m-1)*K;for(let j=0;j<K-(ferme?0:1);j++)this.tri(r0+j,r0+(j+1)%K,k);break}
   for(let j=0;j<K;j++){
    const a=ferme?j/K*tau:j/(K-1)*PI,co=-cos(a),si=sin(a),bas=si<-.01&&!o.spire,z9=o.spire?1+o.spire[0]*cos(a-tau*o.spire[1]*u):1,b=co*w*z9,g=(bas?si*.5:si)*h*z9-(ferme?0:.3*h)-pl*(1-co*co),N=[bx*co/w+nx*si/h,by*co/w+ny*si/h,bz*co/w+nz*si/h],L9=1/(hypot(...N)||1),sl=clamp(dw,-1.2,1.2)
    this.sommet([cx+bx*b+nx*g,cy+by*b+ny*g,cz+bz*b+nz*g],[N[0]*L9-tx*sl,N[1]*L9-ty*sl,N[2]*L9-tz*sl],[tx,ty,tz],U9,co,sombre*(bas?.55:1-.34*co**4),vif,des)
   }
   if(i)for(let j=0;j<K-(ferme?0:1);j++){const A=first+(i-1)*K+j,A1=first+(i-1)*K+(j+1)%K,C9=A+K,C1=A1+K;this.tri(A,A1,C9);this.tri(A1,C1,C9)}
  }
  if(bout!=='pointe'){ // un petit dôme ferme le bout coupé
   const r0=first+m*K,p=P[m],o9=P[m-1],T9=[p[0]-o9[0],p[1]-o9[1],p[2]-o9[2]],s=1/(hypot(...T9)||1),t=T9.map(x=>x*s);let c=[0,0,0];for(let j=0;j<K;j++)for(let q=0;q<3;q++)c[q]+=this.P[(r0+j)*3+q]/K
   const g=l*.18*large(1),k=this.sommet([c[0]+t[0]*g,c[1]+t[1]*g,c[2]+t[2]*g],t,t,1,0,.8*ombre,[...this.V.slice(r0*4,r0*4+4)],[...this.H.slice(r0*4,r0*4+4)]);for(let j=0;j<K-(ferme?0:1);j++)this.tri(r0+j,r0+(j+1)%K,k)
  }
  if(o.folle!==undefined){const q=P[0];for(let i=first;i<this.n;i++){const a=i*3,b=i*4;for(let k=0;k<3;k++){this.H[b+k]=this.P[a+k]-q[k];this.P[a+k]=q[k]}this.H[b+3]=o.folle}} // mèche folle : repliée dans sa racine tant que l'on est bien coiffé
  this.num=id;this.code=code0;return P
 }
 // Ce qui porte un point : une chaîne (natte, queue, pan de cheveux, barbe) ou, pour une mèche courte, l'élan de toute la tête.
 vif(c,x,y,z,u,souple,long){
  if(c===null||!this.chaines[Math.floor(c)])return [0,u*(NOEUDS9-1),souple*min(1,long*2.2)*u,.4*souple*u*u]
  const R9=this.chaines[Math.floor(c)];let best=9,t=0;for(let i=0;i<NOEUDS9-1;i++){const a=R9[i],b=R9[i+1],dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],f=clamp(((x-a[0])*dx+(y-a[1])*dy+(z-a[2])*dz)/(dx*dx+dy*dy+dz*dz||1)),d=hypot(x-a[0]-dx*f,y-a[1]-dy*f,z-a[2]-dz*f);if(d<best-1e-5){best=d;t=i+f}}
  return [c,t,1,.35*souple*(t/(NOEUDS9-1))]
 }
 // Une chaîne : cinq nœuds à égale distance le long de sa pose de repos.
 chaine(i,L){const n=this.chemin(L.map(p=>p.slice(0,3)),NOEUDS9-1,-9);this.chaines[i]=n.map(p=>[...p]);return n}
 // ---- Le cuir chevelu et le duvet ---------------------------------------------------------------------
 // Une peau de cheveux au ras du crâne. d(g,f,h,e) : épaisseur du poil, 0 à 1 ; en dessous, la peau paraît. chaud(h,e) : la braise qui couve dedans, 0 à 1 (Crête de feu).
 cuir({k=.006,f1=1.03,d=null,code=2,nu=30,nv=9,ombre=.62,motif=0,chaud=null}={}){
  const F=this.fin;nu=F?nu:Math.round(nu*.55);nv=F?nv:Math.round(nv*.5);const first=this.n,a=this.code;this.code=code;this.num=.5
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
   const g=-180+360*i/nu,f=f1*(j/nv)**.9,ici=this.vers(this.epi(g,f,0)),dru=code===2&&d?ease(d(g,f,ici[0]/deg9,ici[1]/deg9)*1.25):1,kk=(typeof k==='function'?k(g,f):k)*mix(.4,1,dru),p=this.epi(g,f,kk),n=this.dehors(p),q=this.epi(g,f+.03,kk),t=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],s=1/(hypot(...t)||1),[h9,e9]=this.vers(p),h=h9/deg9,e=e9/deg9
   const bord=1-ease((f-.93)/.09),D=d?d(g,f,h,e)*(d.nu?1:bord):bord;this.sommet(p,n,t.map(x=>x*s),clamp(f*.4),D,ombre,[0,0,0,0],code===2||code===3?[h/180,e/90,motif,chaud?chaud(h,e)*bord:0]:[0,0,0,3])
  }
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const A=first+j*(nu+1)+i,B=A+nu+1;if(j)this.tri(A,A+1,B);this.tri(A+1,B+1,B)}
  this.code=a
 }
 // ---- Pièces rapportées -------------------------------------------------------------------------------
 // Un tube le long d'un chemin (anneau, cordon, perle enfilée) : r rayon ou fonction, n tours, K côtés. boucle : se referme sur lui-même.
 tube(P,r,{K=6,code=7,boucle=false,ombre=1,chaine=null,plat=1,face=null}={}){
  const F=this.fin,a=this.code;this.code=code;this.num=this.r();K=F?K:max(3,Math.round(K*.7));const m=P.length-1,first=this.n,R9=typeof r==='function'?r:()=>r;let sx=0,sy=1,sz=0,run=0
  for(let i=0;i<=m;i++){const p=P[i],q=P[i<m?i+1:boucle?1:m],o=P[i?i-1:boucle?m-1:0];let tx=q[0]-o[0],ty=q[1]-o[1],tz=q[2]-o[2],s=1/(hypot(tx,ty,tz)||1);tx*=s;ty*=s;tz*=s;if(face)[sx,sy,sz]=face(p,i/m);else if(!i&&abs(ty)>.9){sx=1;sy=0}
   let d=sx*tx+sy*ty+sz*tz;sx-=d*tx;sy-=d*ty;sz-=d*tz;s=1/(hypot(sx,sy,sz)||1);sx*=s;sy*=s;sz*=s;const nx=ty*sz-tz*sy,ny=tz*sx-tx*sz,nz=tx*sy-ty*sx,w=R9(i/m);if(i)run+=hypot(p[0]-P[i-1][0],p[1]-P[i-1][1],p[2]-P[i-1][2])
   const vif=chaine===null?[0,0,0,0]:this.vif(chaine,...p,i/m,0,0);for(let j=0;j<K;j++){const v=j/K*tau,A=cos(v)*w,B=sin(v)*w*plat;this.sommet([p[0]+sx*A+nx*B,p[1]+sy*A+ny*B,p[2]+sz*A+nz*B],[sx*cos(v)*plat+nx*sin(v),sy*cos(v)*plat+ny*sin(v),sz*cos(v)*plat+nz*sin(v)],[tx,ty,tz],run*12,cos(v),ombre,vif,null)}
   if(i)for(let j=0;j<K;j++){const A=first+(i-1)*K+j,A1=first+(i-1)*K+(j+1)%K;this.tri(A,A1,A+K);this.tri(A1,A1+K,A+K)}}
  if(!boucle)for(const [i,s] of [[0,-1],[m,1]]){const p=P[i],q=P[i?m-1:1],t=[(p[0]-q[0]),(p[1]-q[1]),(p[2]-q[2])],l=1/(hypot(...t)||1),w=R9(i/m),k=this.sommet([p[0]+t[0]*l*w*.4,p[1]+t[1]*l*w*.4,p[2]+t[2]*l*w*.4],t,t,run*12*i/m,0,ombre,this.V.slice((first+i*K)*4,(first+i*K)*4+4),null);for(let j=0;j<K;j++){const A=first+i*K+j,B=first+i*K+(j+1)%K;s>0?this.tri(A,B,k):this.tri(A,k,B)}}
  this.code=a
 }
 // Anneau autour d'une mèche : centre, axe, rayon, épaisseur.
 anneau(c,axe,r,ep,{code=6,chaine=null,K=5,n=12,haut=1}={}){
  let [ax,ay,az]=axe,s=1/(hypot(ax,ay,az)||1);ax*=s;ay*=s;az*=s;let ux=abs(ay)>.8?1:0,uy=ux?0:1,uz=0;const d=ux*ax+uy*ay;ux-=d*ax;uy-=d*ay;uz-=d*az;s=1/hypot(ux,uy,uz);ux*=s;uy*=s;uz*=s;const vx=ay*uz-az*uy,vy=az*ux-ax*uz,vz=ax*uy-ay*ux,P=[];n=this.fin?n:Math.round(n*.6)
  for(let i=0;i<=n;i++){const a=i/n*tau;P.push([c[0]+(ux*cos(a)+vx*sin(a))*r,c[1]+(uy*cos(a)+vy*sin(a))*r,c[2]+(uz*cos(a)+vz*sin(a))*r])}
  this.tube(P,ep*haut,{K,code,boucle:true,chaine,plat:1/haut,face:()=>[ax,ay,az]})
 }
 // Boule : perle, chignon serré, pompon.
 boule(c,r,{code=9,n=8,chaine=null,ry=r,rz=r,ombre=1,fn=null}={}){
  const F=this.fin,a=this.code;this.code=code;this.num=this.r();n=F?n:max(5,Math.round(n*.6));const m=max(3,Math.round(n*.6)),first=this.n,vif=chaine===null?[0,0,0,0]:this.vif(chaine,...c,1,0,0)
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const v=PI*j/m,h=tau*i/n,S=sin(v),x=S*sin(h),y=cos(v),z=-S*cos(h),k=fn?fn(h,v):1;this.sommet([c[0]+x*r*k,c[1]+y*ry*k,c[2]+z*rz*k],[x/r,y/ry,z/rz],[cos(h),0,sin(h)],j/m,x,ombre*(.8+.2*y),vif,null)}
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const A=first+j*(n+1)+i,B=A+n+1;if(j)this.tri(A,A+1,B);if(j<m-1)this.tri(A+1,B+1,B)}
  this.code=a
 }
 // Natte à trois brins le long d'un chemin. r : rayon, tours : croisements. Les brins enflent quand ils passent devant.
 natte(L,r,{tours=7,chaine=null,serre=.55,bout=true,pas=4,K=6}={}){
  const F=this.fin,n=F?tours*pas:tours*2,P=this.chemin(L,n,-9);const cadre=i=>{const p=P[i],q=P[min(n,i+1)],o=P[max(0,i-1)],t=[q[0]-o[0],q[1]-o[1],q[2]-o[2]],s=1/(hypot(...t)||1);for(let k=0;k<3;k++)t[k]*=s;const N=this.dehors(p),d=N[0]*t[0]+N[1]*t[1]+N[2]*t[2];for(let k=0;k<3;k++)N[k]-=d*t[k];const l=1/(hypot(...N)||1);for(let k=0;k<3;k++)N[k]*=l;return [p,t,N,[t[1]*N[2]-t[2]*N[1],t[2]*N[0]-t[0]*N[2],t[0]*N[1]-t[1]*N[0]]]}
  const T9=this.teinte;for(let k=0;k<3;k++){const Q=[];for(let i=0;i<=n;i++){const u=i/n,[p,,N,B]=cadre(i),a=u*tours*PI/1.5*1+k*tau/3,e=r*(1-serre*u*.75);Q.push([0,1,2].map(j=>p[j]+B[j]*e*.66*sin(a)+N[j]*e*.42*sin(2*a)))}
   this.brin(Q,u=>r*(1-serre*u*.75)*.62,{chaine,K:F?K:3})}
  if(bout){const [p,t]=cadre(n),e=r*(1-serre*.75);for(let i=0;i<(F?5:3);i++){const a=i/(F?5:3)*tau,d=[cos(a)*e*.4,0,sin(a)*e*.4];this.teinte=[T9[1]*.9,T9[1]];this.meche([[p[0]+d[0]*.4,p[1]+e*.3,p[2]+d[2]*.4],[p[0]+t[0]*e*.9+d[0],p[1]+t[1]*e*.9,p[2]+t[2]*e*.9+d[2]],[p[0]+t[0]*e*2.6+d[0]*.5,p[1]+t[1]*e*2.6,p[2]+t[2]*e*2.6+d[2]*.5]],e*.55,{ferme:true,e:.8,n:4,chaine,ecart:-9,vol:.3,racine:.8})}this.teinte=T9}
  if(F&&r>.03)for(let i=0;i<6;i++){const [p,t,N,B]=cadre(Math.round(n*(.16+i*.14))),s=i%2?1:-1;this.meche([p,[0,1,2].map(j=>p[j]+B[j]*r*1.1*s+N[j]*r*.7),[0,1,2].map(j=>p[j]+B[j]*r*1.9*s+N[j]*r*.9+t[j]*r*1.4)],r*.24,{n:4,K:4,ferme:true,ecart:-9,chaine,folle:i%3,racine:.8})}
  return P
 }
 // Un brin rond de rayon variable, à la matière du cheveu.
 brin(P,r,{K=6,chaine=null,ombre=1,souple=1}={}){
  const m=P.length-1,first=this.n;this.num=this.r();let sx=0,sy=0,sz=1,L=0;for(let i=1;i<=m;i++)L+=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1],P[i][2]-P[i-1][2])
  for(let i=0;i<=m;i++){const p=P[i],q=P[min(m,i+1)],o=P[max(0,i-1)];let tx=q[0]-o[0],ty=q[1]-o[1],tz=q[2]-o[2],s=1/(hypot(tx,ty,tz)||1);tx*=s;ty*=s;tz*=s;const D=this.dehors(p);if(!i){sx=D[0];sy=D[1];sz=D[2]}let d=sx*tx+sy*ty+sz*tz;sx-=d*tx;sy-=d*ty;sz-=d*tz;s=1/(hypot(sx,sy,sz)||1);sx*=s;sy*=s;sz*=s;const nx=ty*sz-tz*sy,ny=tz*sx-tx*sz,nz=tx*sy-ty*sx,u=i/m,w=r(u),vif=this.vif(chaine,...p,u,souple,L)
   for(let j=0;j<K;j++){const v=j/K*tau,A=cos(v)*w,B=sin(v)*w,N=[sx*cos(v)+nx*sin(v),sy*cos(v)+ny*sin(v),sz*cos(v)+nz*sin(v)],l=1/hypot(...D),f=(N[0]*D[0]+N[1]*D[1]+N[2]*D[2])*l;this.sommet([p[0]+sx*A+nx*B,p[1]+sy*A+ny*B,p[2]+sz*A+nz*B],N,[tx,ty,tz],u,sin(v),ombre*(.7+.3*f),vif,null)}
   if(i)for(let j=0;j<K;j++){const A=first+(i-1)*K+j,A1=first+(i-1)*K+(j+1)%K;this.tri(A,A1,A+K);this.tri(A1,A1+K,A+K)}}
 }
 // Rend les tableaux, mis à la taille du chevalier et au repère de p.face.
 livrer(){
  const n=this.n,s=tailleTete,dy=this.C.y*s+poseTete,o={n};for(const [k,w] of Perruque.champs)o[k]=this[k].slice(0,n*w);for(let i=0;i<n;i++){o.P[i*3]*=s;o.P[i*3+1]=o.P[i*3+1]*s+dy;o.P[i*3+2]*=s;if(o.Q[i*4+3]!==2&&o.Q[i*4+3]!==3)for(let k=0;k<3;k++)o.H[i*4+k]*=s}
  o.I=n>65535?new Uint32Array(this.idx):new Uint16Array(this.idx);o.chaines={};for(const k in this.chaines)o.chaines[k]=this.chaines[k].map(p=>[p[0]*s,p[1]*s+dy,p[2]*s]);return o
 }
}
// Ce que prend le corps autour du cou : rayon, en unités de tête, par azimut (de 20 en 20) et par hauteur. Relevé sur les armures et la cape ;
// ce qui pend passe devant. La fourrure du Nord est plus épaisse que les autres cols : elle a sa table.
const habit9=(h,y,nord=false)=>{
 if(y>-.155)return 0;h=abs(((h+540)%360)-180);const Y9=habit9.Y,T9=Array.isArray(nord)?nord:nord?habit9.nord:habit9.T; // une table à soi : un habitant (minois.js)
 let i=0;while(i<Y9.length-2&&y<Y9[i+1])i++;const f=clamp((Y9[i]-y)/(Y9[i]-Y9[i+1])),X=clamp(h/20,0,9),j=min(8,Math.floor(X)),g=X-j;return mix(mix(T9[i][j],T9[i][j+1],g),mix(T9[i+1][j],T9[i+1][j+1],g),f)
}
habit9.Y=[-.155,-.17,-.2,-.24,-.3,-.36,-.48,-.6,-.72,-.84]
habit9.T=[[0,0,0,0,0,0,0,0,0,0],[.2,.2,.2,.21,.21,.21,.21,.21,.21,.2],[.23,.23,.24,.25,.25,.25,.25,.25,.24,.23],[.27,.27,.29,.3,.39,.39,.3,.3,.29,.28],[.3,.31,.37,.38,.43,.43,.38,.33,.32,.31],[.33,.33,.35,.41,.46,.46,.41,.34,.32,.32],[.31,.31,.31,.42,.48,.5,.5,.39,.36,.35],[.28,.28,.28,.3,.47,.53,.53,.43,.39,.37],[.29,.31,.3,.4,.46,.49,.5,.49,.44,.41],[.3,.33,.35,.38,.42,.43,.51,.51,.47,.44]]
habit9.nord=habit9.T.map((L,i)=>[0,[.24,.24,.25,.26,.27,.28,.28,.29,.3,.3],[.27,.27,.28,.29,.31,.34,.34,.35,.36,.36],[.34,.34,.37,.37,.38,.4,.4,.37,.36,.36],[.42,.42,.42,.41,.48,.47,.43,.41,.4,.39],[.4,.4,.41,.44,.49,.49,.45,.45,.43,.41],[.4,.4,.4,.44,.48,.49,.49,.41,.4,.38]][i]||L)
const coupes9={},barbes9={},postiches10={}
{
 const exp9=x=>Math.exp(-x*x),P=(h,y,r)=>[r*sin(h*deg9),y,-r*cos(h*deg9)] // un point libre : azimut, hauteur, rayon
 const plus=(p,q,k=1)=>[p[0]+q[0]*k,p[1]+q[1]*k,p[2]+q[2]*k]
 // Un pan qui descend du crâne au-devant de l'habit : azimut, hauteur, et de combien il s'en écarte.
 let nord=false;const pend=(h,y,e=.03,mini=.3)=>P(h,y,max(mini,habit9(h,y,nord)+e))
 const surPeau=(M,D,k)=>M.peau(atan2(D[0],-D[2])/deg9,atan2(D[1],hypot(D[0],D[2]))/deg9,k)
 // Un arc sur le crâne, d'un point à un autre, à la hauteur k(u). devers : il penche d'un côté.
 const arc=(M,a,b,k,n=4,devers=0)=>{const O=M.relief.O,A=dir9(plus(a,O,-1)),B=dir9(plus(b,O,-1)),w=Math.acos(clamp(A[0]*B[0]+A[1]*B[1]+A[2]*B[2],-1,1)),s=sin(w)||1e-6,N=dir9([A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]]),L=[];for(let i=0;i<=n;i++){const u=i/n,p=sin((1-u)*w)/s,q=sin(u*w)/s,v=devers*sin(PI*u);L.push(surPeau(M,[0,1,2].map(j=>A[j]*p+B[j]*q+N[j]*v),typeof k==='function'?k(u):k))}return L}
 // Un rang du front à la nuque, à t degrés du milieu : les nattes collées et la crête le suivent.
 const rang=(M,t,k,n=9)=>{const L=[],C=M.C;let a=-999,b=0;for(let v=80;v>-140;v-=2){const D=[sin(t*deg9),cos(t*deg9)*cos(v*deg9),-cos(t*deg9)*sin(v*deg9)],h=atan2(D[0],-D[2]),e=Math.asin(D[1]);if(e>C.lisiere(h)){if(a<-900)a=v;b=v}}for(let i=0;i<=n;i++){const v=mix(a,b,i/n)*deg9;L.push(surPeau(M,[sin(t*deg9),cos(t*deg9)*cos(v),-cos(t*deg9)*sin(v)],typeof k==='function'?k(i/n):k))}return L}
 // Des racines à égale distance les unes des autres, sur tout le cuir chevelu.
 const seme=function*(M,n,f1,fn){let i=0;for(let j=0;j<n*1.9;j++){const a=Math.acos(1-(j+.5)/(n*1.9)*1.62),g=((j*137.508)%360+540)%360-180,f=a/M.bord(g);if(f<f1){fn(g,f,i++);if(i%5===0)yield}}}
 // Cheveux tirés de leurs racines R0 vers un lien T. Chacun prend juste la place qui le sépare de ses voisins : ni trou, ni paquet.
 const tirer=(M,R0,T,{k=.022,bombe=.4,seg=5,devers=0,...r}={})=>tendre(M,R0.map((H,i)=>arc(M,H,T,u=>(k+(i%2)*.006*(1-u))*min(1,u*7)*(1+bombe*sin(PI*u)),seg,typeof devers==='function'?devers(i):devers)),r)
 const tendre=function*(M,L,{tour=false,n=8,racine=.42,o={}}={}){
  const seg=L[0].length-1,N9=L.length,ecart=(a,b,j)=>hypot(a[j][0]-b[j][0],a[j][1]-b[j][1],a[j][2]-b[j][2])
  for(let i=0;i<N9;i++){const Q=L[i],A=L[i?i-1:tour?N9-1:0],B=L[i<N9-1?i+1:tour?0:i],W=Q.map((_,j)=>clamp((A===Q?ecart(Q,B,j)*2:B===Q?ecart(A,Q,j)*2:ecart(A,Q,j)+ecart(Q,B,j))*.375,.013,.15)),at=u=>{const x=u*seg,j=min(seg-1,Math.floor(x));return mix(W[j],W[j+1],x-j)}
   M.meche(Q,1,{n,e:.46,epais:.024,bout:'coupe',large:u=>at(u)*(racine+(1-racine)*ease(u/.16)),ombre:.95,defait:(u,p,b,N)=>{const w=sin(PI*u),c=w*.045*sin(i*2.1),e=w*(.02+.03*((i*7)%5)/4);return [b[0]*c+N[0]*e,b[1]*c+N[1]*e,b[2]*c+N[2]*e,i%3]},...o});if(i%4===3)yield}}
 const sousTire=(k=.022)=>(g,f)=>.007+k*(1-ease((f-.74)/.26)) // le dessous de cheveux tirés
 // serre : les racines du front se resserrent, pour que le sommet ait autant de mèches que les côtés quand le lien est bas.
 const tires=(M,T,{n=22,g0=-180,g1=180,f=1.01,serre=0,...r}={})=>tirer(M,Array.from({length:n},(_,i)=>{const g=mix(g0,g1,(i+.5)/n);return M.epi(g-serre*sin(g*deg9)*(abs(g)<180?1:0),f,0)}),T,{tour:g1-g0>359,...r})
 // De la raie du milieu jusqu'à un lien, d'un seul côté.
 const depuisRaie=(M,f,T,{n=11,de=46,a=214,t=1.5,...r}={})=>tirer(M,Array.from({length:n},(_,i)=>M.lat(f*t,mix(de,a,i/(n-1)),0)),T,{racine:.6,...r})
 // Une gerbe de mèches autour d'un axe : queue de cheval, houppe. r(u) : son rayon.
 const gerbe=(M,L,r,{n=8,l=.78,chaine=null,e=.6,bout='pointe',eclate=.5,seg=8,coeur=1,ombre=1,defait=null,tourne=.5}={})=>{
  const A=M.chemin(L,12,-9),fr=[];let S=[1,0,0];for(let i=0;i<=12;i++){const p=A[i],q=A[min(12,i+1)],o=A[max(0,i-1)],t=dir9([q[0]-o[0],q[1]-o[1],q[2]-o[2]]),d=S[0]*t[0]+S[1]*t[1]+S[2]*t[2];S=dir9(plus(S,t,-d));fr.push([p,t,S,[t[1]*S[2]-t[2]*S[1],t[2]*S[0]-t[0]*S[2],t[0]*S[1]-t[1]*S[0]]])}
  const axe=u=>{const x=clamp(u)*12,i=min(11,Math.floor(x)),f=x-i;return [0,2,3].map(k=>[0,1,2].map(j=>mix(fr[i][k][j],fr[i+1][k][j],f)))}
  for(let c=0;c<n+coeur;c++){const mil=c>=n,a=c/n*tau+M.r(-.2,.2),fin=mil?1:1-eclate*M.r(0,.34),Q=[];for(let i=0;i<=5;i++){const u=i/5*fin,[p,B,N]=axe(u),q=mil?0:r(u)*(.6+.12*(c%2)),v=a+tourne*u*(c%2?1:-1);Q.push([0,1,2].map(j=>p[j]+(B[j]*cos(v)+N[j]*sin(v))*q))}
   M.meche(Q,1,{n:seg,e,ferme:true,bout,chaine,ecart:-9,ombre:ombre*(mil?.72:1),large:u=>max(1e-4,r(u*fin)*l*(1-max(0,(u-.5)/.5)**1.8)**.75),face:(u,p)=>{const [q]=axe(u*fin);return mil?[p[0]+1e-3,0,p[2]]:[p[0]-q[0],p[1]-q[1],p[2]-q[2]]},defait})}
  return axe
 }
 // Une boucle enroulée sur elle-même, posée sur le crâne : le colimaçon des cheveux bouclés, ou un chignon quand elle est grosse.
 const colimacon=(M,c,N,R9,{tours=1.5,sens=1,phase=0,haut=.35,l=.36,n=11,e=.95,ferme=false,ombre=1,chaine=null,seuil=1,fuite=0}={})=>{N=dir9(N);const S=dir9(abs(N[1])>.9?[0,-N[2],N[1]]:[-N[2],0,N[0]]),U=[N[1]*S[2]-N[2]*S[1],N[2]*S[0]-N[0]*S[2],N[0]*S[1]-N[1]*S[0]],L=[],m=10;for(let i=0;i<=m;i++){const u=i/m,a=phase+sens*tours*tau*u,r=R9*(1-.9*u)*(1-.3*l)+fuite*(1-u)**4,h=R9*haut*(ease(u*1.05)-.35*(1-u)**2);L.push([0,1,2].map(j=>c[j]+(S[j]*cos(a)+U[j]*sin(a))*r+N[j]*h))}
  M.meche(L,R9*l,{n,ferme,e,ecart:-9,bout:'rond',racine:.45,vol:.22,large:u=>(.4+.6*ease(u/.2))*(1-.25*u)*sqrt(max(0,1-max(0,(u-.85)/.15)**2)),face:()=>N,ombre,chaine,defait:(u,p)=>[N[0]*.045*(1-u)-U[0]*.03*sin(phase),N[1]*.045*(1-u)-.045,N[2]*.045*(1-u)+.03*cos(phase*1.7),seuil]})}
 // Ondes : décale les points d'un chemin de droite et de gauche, de plus en plus loin de la racine.
 const onde=(L,a,ph=0)=>L.map((p,i)=>{if(!i)return p;const s=a*sin(ph+i*1.9)*min(1,i/2),l=hypot(p[0],p[2])||1,q=[p[0]-p[2]/l*s,p[1],p[2]+p[0]/l*s];if(p[3]!==undefined)q[3]=p[3];return q})
 // Les mèches folles, une fois pour toutes les coupes un peu longues : [azimut de la racine, son rang, azimut du bout, hauteur du bout, degré].
 const folles=(M,L=[[-14,.72,-30,2,0],[18,.75,12,8,1],[34,.8,46,-4,0],[-48,.8,-58,-14,1],[-4,.7,-10,-2,2],[52,.85,64,-22,2]],l=.024)=>{if(M.fin)for(const [g,f,h,y,s] of L)M.meche([M.epi(g,f,.01),M.epi(mix(g,h,.35),mix(f,1,.55),.05),[...M.peau(mix(g,h,.8),mix(38,y,.5),.045)],[...M.peau(h,y,.014)]],l,{n:7,ferme:true,e:.6,racine:.5,folle:s,souple:1.4});
  // Et des épis qui se dressent quand le coup a porté.
  if(M.fin)for(const [g,f,k,s] of [[-58,.4,.1,0],[74,.46,.09,1],[156,.3,.12,1],[-132,.52,.1,2],[34,.26,.11,2],[212,.6,.09,2],[-20,.3,.12,1],[110,.62,.08,0]])M.meche([M.epi(g,f,.01),M.epi(g+9,f+.07,k*.75),M.epi(g+26,f+.2,k),M.epi(g+44,f+.36,k*.95)],l*.62,{n:6,K:4,ferme:true,e:.55,racine:.8,folle:s,souple:1.8})}
 // Une anglaise : la même mèche du crâne à la pointe. Elle descend le long de L, puis s'enroule autour de l'axe A : un ressort régulier et creux, large d'abord, serré vers le bas ; un noyau d'ombre ferme le dedans.
 const anglaise=(M,L,A,R9,{l=.06,tours=3,sens=1,chaine=null,fond=.3,pas9=8,bombe=.024,ecart=.02,evase=0,K=4,plein=false}={})=>{
  const F=M.fin,N9=36,C=M.chemin([...L,...A],N9,ecart,R9+.006),cadre=[];let i0=0,d0=9;for(let i=0;i<=N9;i++){const p=C[i],q=C[min(N9,i+1)],o=C[max(0,i-1)],t=dir9(plus(q,o,-1)),n=M.dehors(p),d=n[0]*t[0]+n[1]*t[1]+n[2]*t[2],N=dir9(plus(n,t,-d)),g=hypot(...plus(p,A[0],-1));cadre.push([p,N,[t[1]*N[2]-t[2]*N[1],t[2]*N[0]-t[0]*N[2],t[0]*N[1]-t[1]*N[0]],t]);if(g<d0){d0=g;i0=i/N9}}
  const at=s=>{const x=clamp(s)*N9,i=min(N9-1,Math.floor(x)),f=x-i;return [0,1,2,3].map(k=>[0,1,2].map(j=>mix(cadre[i][k][j],cadre[i+1][k][j],f)))},ray=x=>R9*(1+evase*(1-x)**3)*(1-.86*ease((x-.56)/.44)**1.3),long=C.long*(1-i0)
  // Le premier tour est deux fois plus haut que les suivants : la mèche tombe, puis se met à tourner.
  const q0=Math.round(tours*(F?pas9:5)),haut=z=>1+(evase?.42:.8)*Math.exp(-((z*tours/(evase?1.1:.7))**2)),X=[0];for(let i=1;i<=q0;i++)X.push(X[i-1]+haut((i-.5)/q0));const S9=X[q0]
  const Q=[],N=[],B9=[],W=[],U=[],O9=[],k0=F?evase?7:6:2;for(let i=0;i<k0;i++){const s=i0*i/k0,[p,n,b]=at(s);Q.push(plus(p,n,ray(0)*ease(i/k0)));N.push(n);B9.push([b,0]);W.push(l*(.62+.38*ease(i/k0/.4))*(evase?1-.22*ease((i/k0-.6)/.4):1));U.push(.36*i/k0);O9.push(mix(.62,1,ease(i/k0/.5)))}
  // Sur le ressort, la largeur suit l'axe : chaque tour touche le suivant et la couture monte en biais. La mèche prend son tour peu à peu : aucun coude au départ.
  for(let i=0;i<=q0;i++){const z=i/q0,x=X[i]/S9,[p,n,b,t]=at(i0+(1-i0)*x),T9=z*tours,a=(evase?T9-.34*(1-Math.exp(-T9/.34)):T9)*tau,c=cos(a),w=sin(a)*sens,k=evase?ease((T9-.30)/.6):ease(T9/.8),R0=[0,1,2].map(j=>n[j]*c+b[j]*w);Q.push(plus(p,R0,ray(x)));N.push(dir9(R0));B9.push([t.map(v=>v*-sens),k]);W.push(min(l*1.3,(evase?.60:.51)*long*haut(z)*q0/S9/tours)*min(1,(1-z)*tours/.85)**.7*(evase?mix(.76,1.02,ease((T9-.1)/.7)):1));U.push(.36+.64*x);O9.push(.62+.38*c)}
  const m=Q.length-1,large=u=>{const x=u*m,i=min(m-1,Math.floor(x));return mix(W[i],W[i+1],x-i)};Q.long=C.long;M.meche(Q,1,{brut:true,K:F?K:3,e:.42,epais:bombe,chaine,large,face:(u,p,i)=>N[i],travers:i=>B9[i],avance:i=>U[i],nuit:(u,i)=>O9[i]})
  // Près du visage, on la voit aussi du dedans : une doublure ferme la part qui tombe droit.
  if(plein){const n9=k0+Math.round(q0/tours*.4),D=Q.slice(0,n9+1).map((p,i)=>plus(p,N[i],-.006));D.long=Q.long;M.meche(D,1,{brut:true,K:3,e:.2,epais:.008,chaine,large:u=>large(u*n9/m)*.97,face:(u,p,i)=>N[i].map(v=>-v),travers:i=>[B9[i][0].map(v=>-v),B9[i][1]],avance:i=>U[i],nuit:()=>.6})}
  if(!F)return;const V9=[],m9=evase?plein?7:5:4,s0=evase?plein?-.24:-.06:.06;for(let i=0;i<=m9;i++){const s=i0+(1-i0)*mix(s0,.95,i/m9),[p,n]=at(s);V9.push(plus(p,n,-.030*ease((i0-s)/.12)))}M.brin(V9,u=>max(.002,ray(max(0,mix(s0,.95,u)))*(evase?.95:.8)*(1-u**6)*(evase?mix(.2,1,ease(u/(plein?.22:.08))):ease(.2+u*6))),{K:evase?5:4,chaine,ombre:fond})}
 const ourlet9=h=>mix(-.09,-.21,ease((122-abs(180-h))/40)) // le bas d'une nappe : court près du visage, pour ne pas paraître sous le menton
 // Le dessous d'un rideau de cheveux : une nappe d'ombre entre les mèches et la peau, pour que rien ne paraisse au travers. r(h,y) : son rayon.
 const doublure=(M,h0,h1,y0,y1,r,{nu=18,nv=3,ombre=.36,chaine=()=>null}={})=>{const F=M.fin;nu=F?nu:Math.round(nu*.5);nv=F?nv:2;M.num=.5;for(const f of [1,-1]){const o=M.n;for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const h=mix(h0,h1,i/nu),y=mix(typeof y0==='function'?y0(h):y0,typeof y1==='function'?y1(h):y1,j/nv),p=P(h,y,r(h,y)-(f<0?.004:0));M.sommet(p,[p[0]*f,.12,p[2]*f],[0,-1,0],.2+.5*j/nv,(i%2?1:-1)*.6,ombre,M.vif(chaine(h),...p,j/nv,.6,.2),null)}
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const A=o+i*(nv+1)+j,B=A+nv+1;if(f>0){M.tri(A,B,A+1);M.tri(A+1,B,B+1)}else{M.tri(A,A+1,B);M.tri(A+1,B+1,B)}}}}
 // Le dessous d'une chevelure pleine qui se partage au milieu : épais sous les mèches, mince dans la raie et sur la ligne des cheveux.
 const sousRaie=(k,f0=.6,raie=0,pente=.26)=>(g,f)=>.01+k*(1-ease((f-f0)/(pente>.3?.5:.36)))*(abs(g)<100?ease((abs(sin(g*deg9)*f*1.5-sin(raie*deg9)*1.3)-.03)/pente):1)
 const gonfler=(k,h=1)=>u=>k*(min(1,u*7)*.42+.58*ease(u*1.9))*h // de la raie vers la tempe : la mèche se soulève un peu, puis prend tout son volume
 const cap=M=>(g,f,k=0)=>M.epi(g,f,k)
 // Deux pans devant les oreilles, qui encadrent le visage.
 const pans=(M,y,{l=.034,g=58,h=66,n=1}={})=>{for(const f of [-1,1])for(let i=0;i<n;i++){const c=cap(M),q=i*9;M.meche([c(f*(g-14-q),.62,0),c(f*(g+4-q),.86,.034),[...M.peau(f*(h-q),4,.036)],[...M.peau(f*(h+2-q),-14,.032)],P(f*(h-4-q),max(y,-.2),.27)],l,{n:9,ferme:true,e:.6,vol:.3,pointe:1.7})}}
 // Un chignon : une boule pleine et une grosse mèche roulée dessus.
 const macaron=(M,c,N,R9,{chaine=null}={})=>{M.boule(plus(c,N,-R9*.05),R9*.62,{code:0,n:10,ry:R9*.52,chaine,ombre:.7});colimacon(M,plus(c,N,-R9*.12),N,R9,{tours:2.05,l:.36,n:22,haut:.62,ferme:true,seuil:2,chaine,e:1})}
 // Une chevelure lâchée, d'un seul tenant : une nappe d'ombre, un rang qui part du tour de tête, puis un rang de larges mèches nées de la raie et de l'épi, qui se gonflent aux tempes et tombent tout autour.
 // bas(b) : la hauteur des pointes à b degrés du devant, plus courte là où l'épaule les porte. onde : l'ampleur des vagues, communes à toutes les mèches, si bien qu'elles se lisent d'un bout à l'autre ; pas9 : leur hauteur.
 const lache=function*(M,{bas,raie=0,k=.066,l=.06,onde=0,pas9=.15,r=.362,n=12,n1=17,n2=21,pointe=2.4,devant=.8}={}){
  const F=M.fin,brin9=h=>h<122?5:h<163?4:h<197?3:h<238?2:1,tour=g=>(g+360)%360;M.cuir({k:sousRaie(.044,.5,raie,.5),ombre:.46,nu:22,nv:7,f1:1});
  for(const [c,h] of [[2,214],[3,180],[4,146]]){const y=bas(abs(180-abs(180-h)));M.chaine(c,[P(h,.02,.33),P(h,-.12,.36),pend(180+(h-180)*.92,mix(-.12,y,.4),.05,.37),pend(180+(h-180)*.86,mix(-.12,y,.7),.05,.37),pend(180+(h-180)*.8,y,.05,.36)])}for(const f of [-1,1])M.chaine(f<0?1:5,[P(f*66,.05,.33),P(f*66,-.07,.35),P(f*63,-.17,.35),pend(f*56,mix(-.17,bas(56),.5),.045,.34),pend(f*48,bas(56),.045,.34)]);
  doublure(M,70,290,h=>.08-.16*ease((108-abs(180-h))/-22+1),ourlet9,(h,y)=>max(M.relief.rayon(h*deg9,Math.atan2(y,.3))*cos(Math.atan2(y,.3))+.022,habit9(h,y,nord)+.012,.285),{chaine:brin9});
  const une=(L,a,i,haut)=>{const s=a<0?-1:1,b=abs(a),dos=b>122,plein=b<104,q=r-(haut?0:.024)+.006*(i%2),y=bas(b)-.035*(((i*5)%7)/6-.5)*2-(haut?0:.025),v=dos?s*(180-(180-b)*.8):b<80?a*devant:a*.96,m=F?n:Math.round(n*.55),Z=M.chemin([...L,P(a,.02,q),P(a,-.1,q+.004),pend(mix(a,v,.45),mix(-.1,y,.45),.044,q*.98),pend(mix(a,v,.85),mix(-.1,y,.8),.046,q*.96),pend(v,y,.03,.32)],m*3,.004,.03),Q=[],O9=[],D9=[0];for(let j=1;j<Z.length;j++)D9.push(D9[j-1]+(Z[j][1]>.21?.5:1));for(let j=0,k=0;j<=m;j++){while(k<Z.length-1&&D9[k]<D9.at(-1)*j/m-1e-6)k++;Q.push([...Z[k]])}Q.long=Z.long;
   for(let j=0;j<=m;j++){const p=Q[j],w=ease((.26-p[1])/.2)*ease(j/2),f=tau*(p[1]+.012*sin(i*2.4))/pas9,g=hypot(p[0],p[2])||1,x=onde*w*sin(f),z=onde*.62*w*cos(f);O9.push(1-(onde>.01?.36*w*(.5-.5*cos(f)):0));p[0]+=-p[2]/g*x+p[0]/g*z;p[2]+=p[0]/g*x+p[2]/g*z}
   M.meche(Q,l*(F?haut?1:.94:1.16),{brut:true,K:F?plein?5:4:plein?4:3,ferme:F||plein,e:plein?.56:.50,chaine:brin9(tour(a)),racine:.62,vol:.22,pointe,fil:.76,nuit:(u,j)=>(haut?1:.8)*O9[j]*mix(.7,1,ease(u/.3))})};
  if(F)for(let i=0;i<n1;i++){const h=mix(61,299,i/(n1-1)),a=h>180?h-360:h;une([M.epi(h,.42+.1*(i%2),0),M.epi(h,.66,.045),M.epi(h,.86,.05)],a,i,false);if(i%3===2)yield}yield
  const N9=n2;for(let i=0;i<N9;i++){const h=mix(53,307,i/(N9-1)),a=h>180?h-360:h,s=a<0?-1:1,b=abs(a),q=k+.006*(i%2);une(b<58?[M.lat(raie+s*1.5,48,0),M.epi(mix(raie,s*22,.8),.9,.032),M.epi(s*42,.94,.036)]:arc(M,b<118?M.lat(raie+s*(1.5+3*(i%2)),mix(52,112,(b-58)/60),0):M.epi(h,.03+.05*(i%2),0),M.peau(a,24),b<118?gonfler(q):u=>q*(.74+.26*ease(u*1.9)),4),a,i,true);if(i%3===2)yield}}
 // Un coussin sombre sous des cheveux dressés : de profil, rien ne se voit au travers. k(u,v) : son épaisseur ; u d'une tempe à l'autre, v du front (0) vers la nuque (1).
 const coussin=(M,t9,v0,v1,k,{ombre=.42,nu=8,nv=9}={})=>{const F=M.fin;nu=F?nu:4;nv=F?nv:5;const o=M.n;M.num=.5;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,p=M.lat(mix(-t9,t9,u),mix(v0,v1,v),k(u,v)*min(1,sin(PI*u)*3)),n=M.dehors(p);M.sommet(p,n,[0,0,1],.2+.5*v,(i%2?1:-1)*.5,ombre,[0,0,0,0],null)}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const A=o+j*(nu+1)+i,B=A+nu+1;M.tri(A,B,A+1);M.tri(A+1,B,B+1)}}
 // D'où vient un point du cuir : son écart au milieu, en degrés.
 const ecart=(h,e)=>Math.asin(clamp(cos(e*deg9)*sin(h*deg9),-1,1))/deg9
 // La nuque et les côtés d'une coupe courte.
 const nuque=(M,{l=.056,n=8,de=112,a=248,k=.034,f=1.08}={})=>{const e=cap(M);for(let i=0;i<n;i++){const g=mix(de,a,i/(n-1));M.meche([e(g,.44,0),e(g+4,.7,k+.004),e(g+2,.93,k),e(g-3,f,.008)],l,{n:6,e:.5,pointe:1.7})}}
 Object.assign(coupes9,{
 court:{nom:'Court en bataille',*faire(M){const e=cap(M),r=M.r;M.cuir({k:.014,ombre:.5});yield;
  for(let i=0;i<8;i++){const g=112+i*19.4;M.meche([e(g,.46,0),e(g+4,.7,.036),e(g+2,.93,.032),e(g-3,1.09,.008)],.058,{n:6,e:.5});yield}
  for(const f of [-1,1])for(let i=0;i<3;i++){const g=f*(62+i*24);M.meche([e(g*.9,.32,0),e(g,.6,.046),e(g+f*4,.86,.042),e(g+f*8,1.05,.01)],.066,{n:6,e:.5,pointe:2});yield}
  for(let i=0;i<9;i++){const g=i*40+r(-9,9),v=20;M.meche([e(g,.02,0),e(g+v*.5,.24,.05),e(g+v,.48,.078),e(g+v*1.6,.74+.07*(i%2),.082)],.078,{n:7,ferme:true,e:.55,pointe:1.8,fil:.7});yield}
  for(let i=0;i<6;i++){const u=-1+2*i/5,g=u*46-14;M.meche([e(g*.6,.2,0),e(g,.48,.075),e(g+15,.82,.074),e(g+34,1.17-.08*(i%2),.03)],.092,{n:8,ferme:true,e:.42,pointe:2.4,fil:.66});yield}
  for(const [g,x,y] of [[-30,-.07,.10],[80,.06,.13],[190,.0,.09]]){const a=e(g,.1,.04);M.meche([a,[a[0]+x*.3,a[1]+y*.6,a[2]+.01],[a[0]+x,a[1]+y,a[2]+.04]],.04,{n:5,ferme:true,e:.7,ecart:-9});yield}
  // Un rang entre la nuque et le dessus, et l'oreille contournée : plus de crâne à nu de profil ni de dos.
  for(let i=0;i<(M.fin?9:6);i++){const g=104+i*(M.fin?19:30.4);M.meche([e(g,.26,.006),e(g+5,.48,.044),e(g+6,.70,.046),e(g+4,.90+.05*(i%2),.026)],M.fin?.066:.088,{n:6,K:5,ferme:true,e:.46,racine:.5,pointe:1.9,fil:.74});yield}
  for(const f of [-1,1])for(let i=0;i<4;i++){const g=f*(60+i*17);M.meche([e(g-f*4,.52,.008),e(g,.72,.036),e(g+f*3,.92,.030),e(g+f*5,1.05+.03*(i%2),.008)],.050,{n:6,K:5,ferme:true,e:.48,racine:.45,vol:.35,pointe:1.9});yield}folles(M);yield}},
 ras:{nom:'Ras',*faire(M){M.cuir({k:.009,ombre:.92,nu:40,nv:12,d:(g,f)=>.93*(1-ease((f-.95)/.06))});yield}},
 pics:{nom:'Hérissé',*faire(M){const e=cap(M);M.cuir({k:.03,ombre:.42});yield;
  const file=(n,g0,f0,L,h,l,c,o={})=>{for(let i=0;i<n;i++){const g=g0+i*360/n,q=1+.14*(i%2?1:-1),s=i%2?1:-1;if(o.sauf&&abs(((g+540)%360)-180)<o.sauf)continue;M.meche([e(g,f0,0),e(g+c*.3*s,f0+L*.34,h*.24),e(g+c*.8*s,f0+L*.72*q,h*.6*q),e(g+c*1.2*s,f0+L*q,h*q)],l,{n:7,ferme:true,e:.6,racine:.8,vol:.25,pointe:1.45,fil:.82})}}
  file(10,18,.46,.62,.13,.082,10,{sauf:52});yield;file(9,0,.2,.56,.2,.09,-12,{sauf:36});yield;file(6,30,.0,.42,.26,.095,14);yield;
  for(let i=0;i<5;i++){const u=-1+2*i/4,a=e(u*50,.9,0),q=1-.24*abs(u)+.1*(i%2);M.meche([a,plus(e(u*50,.8,.07*q),[0,.02,-.01]),plus(e(u*46,.66,.17*q),[0,.03,-.01]),plus(e(u*42-6,.5,.27*q),[0,.02,.02])],.088,{n:7,ferme:true,e:.55,racine:.85,vol:.25,pointe:1.5,fil:.8});yield}
  // Entre les grands pics, une couche plus courte et couchée : au-dessus de l'oreille, dans la nuque et derrière le front, le cuir ne paraît plus.
  const F=M.fin,bas9=(n,g0,f0,L,h,l,sauf)=>{for(let i=0;i<n;i++){const g=g0+i*360/n,s=i%2?1:-1,q=1+.12*s;if(abs(((g+540)%360)-180)<sauf)continue;M.meche([e(g,f0,.004),e(g+4*s,f0+L*.30,h*.62),e(g+7*s,f0+L*.68*q,h*q),e(g+9*s,f0+L*q,h*.72*q)],l,{n:6,K:5,ferme:true,e:.5,racine:.45,vol:.35,pointe:1.6,fil:.8,ombre:.92})}}
  bas9(F?15:9,0,.60,.44,.052,F?.064:.090,56);bas9(F?11:7,16,.30,.46,.070,F?.076:.105,0);for(const f of [-1,1])for(let i=0;i<(F?5:3);i++){const g=f*(56+i*(F?16:32));M.meche([e(g,.70,.004),e(g+f*3,.82,.040),e(g+f*5,.94,.040),e(g+f*6,1.05+.03*(i%2),.012)],.052,{n:5,K:5,ferme:true,e:.5,racine:.45,vol:.35,pointe:1.7});yield}folles(M);yield}},
 crete:{nom:'Crête',*faire(M){M.cuir({k:.007,ombre:.9,nu:40,nv:11,d:(g,f,h,q)=>mix(.88,.58,ease((abs(ecart(h,q))-8)/18))});yield;
  // Un éventail plein, du front à la nuque : des lames qui s'élargissent en montant et se recouvrent aux deux tiers, seules leurs pointes se détachent. Un rang au milieu, deux de chaque côté, à contretemps, de plus en plus bas. h9 : la courbe des pointes.
  const F=M.fin,h9=u=>.15+.17*sin(PI*min(1,.1+u*.94))**.8-.03*ease((u-.75)/.25),lame=(t,u,L,l,o={})=>{const v=mix(39,221,u)*deg9,a=surPeau(M,[sin(t*deg9),cos(t*deg9)*sin(v),-cos(t*deg9)*cos(v)],0),N=[0,sin(v),-cos(v)],R0=[0,cos(v),sin(v)],pli=mix(.0,.4,ease(u*1.3))*L,z=a[0]*(o.serre??.4);M.meche([plus(a,N,-.03),plus(plus(plus(a,N,L*.34),R0,pli*.08),[-z*.2,0,0]),plus(plus(plus(a,N,L*.7),R0,pli*.4),[-z*.6,0,0]),plus(plus(plus(a,N,L),R0,pli),[-z,0,0])],l,{n:7,K:o.K||5,ferme:true,e:.4,epais:.03,ecart:-9,large:q=>(.8+.28*ease(q/.3))*(1-q**1.55)**.86,face:()=>[t<0?-1:1,0,0],nuit:q=>mix(.5,1,ease(q/.45))*(o.nuit||1),defait:(q,p,b)=>[(M.r()-.5)*.004+.05*q*q*sin(u*40+t),-.03*q*q,.03*q*q,Math.floor(u*17)%3]})}
  const n=F?16:14;for(let i=0;i<n;i++){const u=i/(n-1);lame(0,u,h9(u)*(1+.05*(i%2)),F?.062:.072);yield}
  for(const s of [-1,1])for(let i=0;i<n-1;i++){const u=(i+.5)/(n-1);lame(s*5,u,h9(u)*.9*(1+.05*(i%2)),F?.06:.07,{nuit:.95,serre:.55});yield}
  if(F)for(const s of [-1,1])for(let i=0;i<n;i++){const u=i/(n-1);lame(s*10,u,h9(u)*.66*(1+.06*(i%2)),.052,{K:4,nuit:.88,serre:.6})}}},
 boucle:{nom:'Bouclé',*faire(M){M.cuir({k:.004,ombre:.5,nu:24,nv:6});yield;
  // Sous les boucles, une masse frisée et non un crâne lisse : entre deux boucles, on voit encore des cheveux, et ceux du front y tiennent.
  const n0=M.n;M.cuir({k:(g,f)=>.046*(1-ease((f-.74)/.26))-.004,f1:.995,code:4,ombre:.56,nu:24,nv:7});yield;M.masse13=[n0,M.n];yield* seme(M,M.fin?46:24,1.0,(g,f,i)=>{const c=M.epi(g,f*.95,(.046+.014*(i%3))*(1-.5*ease((f-.66)/.34))),R9=(.066+.008*((i*7)%3)-.012*max(0,f-.75)*2)*(M.fin?1:1.42);colimacon(M,c,M.dehors(c),R9,{sens:i%2?1:-1,phase:i*2.4,tours:M.fin?1.45:1.1,seuil:i%3,n:M.fin?11:14,l:M.fin?.36:.5})});yield;for(const [g,s] of [[-26,1],[8,-1],[44,1],[-62,-1],[66,-1]]){const c=M.epi(g,1.03,.04);colimacon(M,c,M.dehors(c),.05,{sens:s,phase:g,tours:1.3,ferme:true,n:10,fuite:.02});yield}}},
 afro:{nom:'Afro',*faire(M){const F=M.fin,nu=F?66:22,nv=F?27:10,first=M.n,a0=M.code,L=[];for(let i=0;i<118;i++){const Y=1-(i+.5)/118*1.8,q=sqrt(max(0,1-Y*Y)),e=i*2.39996;L.push([q*sin(e),Y,q*cos(e)])}M.code=4;M.num=.5
  const G=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const g=-180+360*i/nu,t=j/nv,f=1.07*min(1,t*1.1),p=M.epi(g,f,0),n=dir9(M.dehors(p));let b=0;for(const q of L){const d=1-((n[0]-q[0])**2+(n[1]-q[1])**2+(n[2]-q[2])**2)/.044;if(d>b)b=d}const k=(.15+.062*b**.7)*sqrt(max(0,1-max(0,(t-.28)/.72)**2.1))*(1-.22*ease((70-abs(g))/60)*ease((t-.3)/.4))+.004;G.push([plus(p,n,k),n,sqrt(b),t])}
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const o=j*(nu+1)+i,at=(a,b)=>G[clamp(b,0,nv)*(nu+1)+(a<0?nu-1:a>nu?1:a)][0],u=at(i+1,j).map((x,k)=>x-at(i-1,j)[k]),v=at(i,j+1).map((x,k)=>x-at(i,j-1)[k]),N=j?[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]:G[o][1],q=dir9(N),n=hypot(...N)<1e-9||q[0]*G[o][1][0]+q[1]*G[o][1][1]+q[2]*G[o][1][2]<-.3?G[o][1]:plus(q,G[o][1],.4);M.sommet(G[o][0],n,dir9(v),.35+.6*G[o][2],0,(.55+.5*G[o][2])*(1-.5*ease((G[o][3]-.8)/.2)),[0,4,.35,0],[G[o][1][0]*-.03,-.02*abs(G[o][1][1]),G[o][1][2]*-.03,1])}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const A=first+j*(nu+1)+i,B=A+nu+1;if(j)M.tri(A,A+1,B);M.tri(A+1,B+1,B)}M.code=a0
 }},
 carre:{nom:'Carré à frange',*faire(M){const e=cap(M);M.cuir({k:.014,ombre:.5});yield;M.chaine(1,[P(-70,.1,.31),P(-74,-.05,.32),P(-78,-.19,.3)]);M.chaine(5,[P(70,.1,.31),P(74,-.05,.32),P(78,-.19,.3)]);M.chaine(3,[P(180,.1,.33),P(180,-.06,.33),P(180,-.19,.3)]);const n=22;for(let i=0;i<n;i++){const g=mix(52,308,i/(n-1)),q=(i%2)*.009,y=-.185-.012*(i%3);M.meche([e(g,.05,0),e(g,.42,.036+q),e(g,mix(.82,.62,ease((180-abs(180-g)-90)/50)),.05+q),P(g,-.03,.326+q),P(g,-.125,.322+q),P(g,y,.286+q)],.054,{n:9,ferme:true,e:.42,bout:'coupe',chaine:g<128?5:g>232?1:3,large:u=>.42+.58*ease(u/.4)});yield}
  for(let i=0;i<7;i++){const u=-1+2*i/6,g=u*49;M.meche([e(g*.35,.1,0),e(g*.7,.5,.05),e(g*.94,.86,.056),e(g,1.12+.02*(i%2),.036)],.058,{n:7,ferme:true,e:.42,bout:'coupe',large:v=>.4+.6*ease(v/.5)});yield}folles(M,[[-14,.72,-30,2,0],[18,.75,12,6,1],[-4,.7,-10,-4,2]]);yield}},
 long:{nom:'Long lâché',*faire(M){yield* lache(M,{bas:b=>b<74?-.52:b<122?-.27-.02*abs(b-98)/24:mix(-.34,-.62,ease((b-122)/34)),onde:.008,pas9:.34,n:12,pointe:3.2});yield;folles(M,[[-14,.72,-30,2,0],[18,.75,12,8,1]]);yield}},
 queue:{nom:'Queue de cheval',*faire(M){const T9=M.peau(180,24,.03);M.cuir({k:sousTire(),ombre:.5});yield;yield* tires(M,T9,{n:25});yield;const L=[T9,[0,T9[1]+.06,T9[2]+.085],[.01,.05,.48],[.03,-.14,.485],[0,-.34,.44],[-.03,-.5,.45]];M.chaine(3,L);gerbe(M,L,u=>.036+.078*sin(PI*min(1,u*1.02+.05))**.75*(1-.45*u),{n:9,chaine:3,seg:10,eclate:.8,tourne:.8});yield;M.anneau(plus(T9,[0,.022,.035]),[0,.5,.86],.045,.014,{code:7,haut:1.8,chaine:3});yield;pans(M,-.17,{l:.026});yield;folles(M,[[-20,.78,-34,4,0],[16,.8,20,10,1],[-48,.85,-58,-14,1],[52,.85,64,-22,2]],.02);yield}},
 tresses:{nom:'Deux nattes',*faire(M){M.cuir({k:.014,ombre:.45});yield;for(const f of [-1,1]){const T9=M.peau(f*104,-20,.035);yield* depuisRaie(M,f,T9,{devers:i=>i<3?f*-.13*(3-i)/3:0})
   const L=[T9,plus(T9,[f*.035,-.06,-.02]),pend(f*72,-.25,.05,.34),pend(f*47,-.36,.055,.34),pend(f*37,-.5,.055,.34),pend(f*33,-.64,.055,.33)],c=f<0?1:5;M.chaine(c,L);M.natte(L,.052,{tours:9,chaine:c,serre:.4,pas:3});M.anneau(L[5],[L[5][0]-L[4][0],L[5][1]-L[4][1],L[5][2]-L[4][2]],.03,.009,{code:7,haut:1.8,chaine:c});yield}folles(M,[[-14,.8,-34,4,0],[18,.8,26,8,1],[-48,.85,-60,-14,1],[52,.85,66,-22,2]],.02);yield}},
 chignon:{nom:'Chignon haut',*faire(M){const T9=M.peau(180,64,.03);M.cuir({k:sousTire(),ombre:.5});yield;yield* tires(M,T9,{n:24,k:.018});yield;const N=dir9([0,1,.42]),c=plus(T9,N,.05);M.anneau(plus(T9,N,.012),N,.062,.016,{code:7,haut:1.4});yield;macaron(M,c,N,.122);yield;pans(M,-.2,{l:.026,h:64});yield;folles(M,[[-16,.8,-34,4,0],[14,.8,18,10,1],[52,.85,64,-22,2]],.018);yield}},
 chauve:{nom:'Dégarni',*faire(M){const e=cap(M);M.cuir({k:.01,ombre:.6,nu:44,nv:12,d:(g,f)=>ease((abs(g)-58)/18)*ease((f-.5)/.16)*.95});yield;for(let i=0;i<17;i++){const g=mix(72,288,i/16),q=.008*(i%2);M.meche([e(g-6,.66,0),e(g-2,.8,.04+q),e(g+3,.94,.044+q),e(g+5,1.08+.03*(i%2),.016)],.05,{n:6,ferme:true,e:.55,pointe:1.7});yield}for(const [g,h,f] of [[-26,-2,.46],[-14,10,.36]]){M.meche([e(-70,.62,-.001),e(-52,.5,.005),e(g,f+.02,.006),e(h,f+.06,.002)],.016,{n:12,e:.36,pointe:2.4,souple:.3});yield}}},
 nu:{nom:'Crâne nu',faire(){}},
 degrade:{nom:'Dégradé',*faire(M){M.cuir({k:.01,ombre:.78,nu:44,nv:14,d:(g,f,h,e)=>mix(1,.1+.8*ease((1.02-f)/.62),ease((abs(ecart(h,e))-24)/22+max(0,abs(h)-130)/40))});yield;coussin(M,36,48,140,(u,v)=>.010+.092*sin(PI*min(1,.24+v*.78))**.8,{ombre:.2});yield;for(let r=0;r<4;r++)for(let i=0;i<5+(r&1);i++){const n=4+(r&1),t=mix(-36,36,i/n)*(1-.06*r),v=50+r*25,q=1-.16*r+.1*(i%2);M.meche([M.lat(t,v,0),M.lat(t*.98,v-1,.075*q),M.lat(t*.94,v+13,.15*q),M.lat(t*.9-3,v+36,.125*q),M.lat(t*.84-5,v+54,.06*q)],.07,{n:8,ferme:true,e:.55,racine:.8,vol:.2,pointe:1.9,fil:.72});yield}
  // Les flancs : des mèches courtes qui montent du dégradé et vont se perdre sous le dessus. De profil, il n'y a plus de creux.
  const F=M.fin;for(const s of [-1,1])for(let i=0;i<(F?7:5);i++){const v=46+i*(F?11:16.5),q=1-.045*i+.08*(i%2);M.meche([M.lat(s*42,v,-.003),M.lat(s*39,v+4,.030*q),M.lat(s*35,v+13,.066*q),M.lat(s*28,v+27,.096*q),M.lat(s*21,v+38,.092*q)],F?.058:.086,{n:6,K:5,ferme:true,e:.50,racine:.45,vol:.34,pointe:2,fil:.74});yield}folles(M,[[-14,.72,-30,6,0],[14,.75,10,12,1],[-4,.7,-8,-2,2]]);yield}},
 arriere:{nom:'Plaqué, côtés rasés',*faire(M){M.chaine(3,[P(180,.0,.32),P(180,-.09,.33),P(180,-.17,.34),P(180,-.25,.36),P(180,-.31,.39)]);M.cuir({k:.009,ombre:.85,nu:44,nv:12,d:(g,f,h,e)=>mix(1,.55,ease((abs(ecart(h,e))-36)/7))});yield;for(let i=0;i<8;i++){const t=mix(-37,37,i/7),q=.007*(i%2),y=-.24-.06*sin(i*2.1);M.meche([M.lat(t*.98,37.5,-.004),M.lat(t,46,.024+q),M.lat(t,59,.048+q),M.lat(t,92,.056+q),M.lat(t*.96,132,.05+q),[t*.0052,-.02,.335+q],[t*.0046,-.13,.345+q],[t*.0036,y,.4]],.062,{n:12,ferme:true,e:.45,racine:.36,vol:.2,pointe:2.8,fil:.7,chaine:3});yield}
  // Un dessous plus court suit la nuque : de profil, plus de vide entre elle et la nappe.
  const F=M.fin;for(let i=0;i<(F?7:4);i++){const t=mix(-34,34,i/(F?6:3)),y=-.20-.04*sin(i*1.7);M.meche([M.lat(t,104,.006),M.lat(t,122,.034),M.lat(t*.97,150,.038),[t*.0050,-.05,.292],[t*.0044,-.14,.306],[t*.0038,y,.345]],F?.060:.100,{n:8,K:5,ferme:true,e:.42,racine:.5,vol:.2,pointe:2.6,fil:.7,chaine:3,ombre:.85});yield}folles(M,[[-14,.72,-30,2,0],[18,.75,16,8,1],[30,.72,44,-6,2]]);yield}},
 cote:{nom:'Mèche de côté',*faire(M){const e=cap(M);M.cuir({k:.014,ombre:.48});yield;nuque(M,{de:96,a:264,n:9});yield;for(let i=0;i<7;i++){const g=100+i*27;M.meche([e(g,.02,0),e(g+5,.24,.05),e(g+9,.46,.066),e(g+12,.7+.06*(i%2),.06)],.078,{n:7,ferme:true,e:.5,pointe:1.9,fil:.7});yield}for(let i=0;i<4;i++){const v=56+i*20;M.meche([M.lat(27,v,0),M.lat(44,v,.045),e(62+i*18,.8,.04),e(64+i*19,1.04,.012)],.064,{n:6,e:.5,pointe:2});yield}
  for(let i=0;i<5;i++){const v=112-i*15;M.meche([M.lat(25,v,-.004),M.lat(16,v+.6,.036),M.lat(2,v+2,.066),M.lat(-28,v,.074),M.lat(-52,mix(v,84,.5),.062),e(-91+i*6.2,1.02,.034),M.peau(-91+i*6.2,[-17,-10,-19,-12,-16][i],.016)],.074,{n:10,ferme:true,e:.46,pointe:2.3,fil:.68,racine:.36,vol:.26,groupe:i<2?.17:.31});yield}
  for(let i=0;i<3;i++){M.meche([M.lat(25-i*3,47+i*5,-.004),M.lat(16-i*2,48+i*5,.036+.005*i),M.lat(6,49+i*6,.066+.01*i),[...M.peau(-14-i*4,34,.064+.01*i)],[...M.peau(-34-i*3,17+i*2,.05+.011*i)],[...M.peau(-49-i*4,-6-i*5,.018+.004*i)]],.078,{n:10,ferme:true,e:.42,pointe:2.2,fil:.66,racine:.36,vol:.26,groupe:.31});yield}
  // Derrière l'oreille et à la tempe, trois mèches de plus : le cuir ne paraît plus de profil.
  for(const [g,f] of [[84,1.04],[104,1.06],[-104,1.06]]){M.meche([M.epi(g*.94,.52,.008),M.epi(g*.98,.72,.038),M.epi(g,.92,.030),M.epi(g*1.02,f,.008)],.052,{n:6,K:5,ferme:true,e:.48,racine:.45,vol:.35,pointe:1.9});yield}folles(M);yield}},
 bol:{nom:'Au bol',*faire(M){const e=cap(M);M.cuir({k:.01,ombre:.7,nu:40,nv:12,d:(g,f)=>mix(1,.5,ease((f-.6)/.1))});yield;const n=26;for(let i=0;i<n;i++){const g=(i+.5)*360/n,h=g>180?g-360:g,q=.009*(i%2),c=abs(h)/180,y=mix(25,-1,ease(c*1.3))-1.2*(i%3);M.meche([...arc(M,e(g,.04,0),M.peau(h,min(52,y+20)),u=>(.056+q)*min(1,u*4)+.012*u,3),M.peau(h,y+9,.068+q),M.peau(h,y,.054+q)],.055,{n:9,ferme:true,e:.42,bout:'coupe',large:u=>.36+.64*ease(u/.45)});yield}folles(M,[[-14,.72,-26,4,1],[18,.75,20,8,2]]);yield}},
 ondule:{nom:'Ondulé',*faire(M){yield* lache(M,{bas:b=>b<74?-.36:b<122?-.25-.02*abs(b-98)/24:mix(-.3,-.42,ease((b-122)/34)),raie:-11,k:.074,l:.064,onde:.027,pas9:.215,r:.374,n:17,n1:12,n2:19,pointe:3.2});yield;folles(M,[[10,.75,24,8,1],[-20,.7,-26,-4,2]]);yield}},
 anglaises:{nom:'Anglaises',*faire(M){const e=cap(M),F=M.fin,brin9=h=>h<128?5:h<163?4:h<197?3:h<232?2:1,tour=g=>(g+360)%360;M.cuir({k:sousRaie(.056,.46,0,.56),ombre:.46,nu:24,nv:7,f1:1});yield;
  for(const f of [-1,1])M.chaine(f<0?1:5,[P(f*74,.05,.32),P(f*74,-.06,.345),P(f*72,-.16,.36),pend(f*66,-.26,.06,.36),pend(f*60,-.36,.06,.36)]);for(const [c,h] of [[2,216],[3,180],[4,144]])M.chaine(c,[P(h,.02,.33),P(h,-.09,.35),P(h,-.2,.36),pend(h,-.3,.06,.36),pend(h,-.41,.06,.36)])
  doublure(M,51,309,h=>.25,ourlet9,(h,y)=>max(M.relief.rayon(h*deg9,Math.atan2(y,.3))*cos(Math.atan2(y,.3))+.018+(F?.086:.040)*ease((y+.03)/.16)*ease((129-abs(180-h))/24)*(1-ease((y-.13)/.12)),habit9(h,y,nord)+.012,.285-.09*ease((y-.1)/.15)),{nu:16,nv:4,ombre:.34,chaine:brin9});yield;
  // Dix-sept mèches, de la raie ou de l'épi jusqu'à leur boucle, aussi larges en haut qu'en bas : le dessus se soulève, tombe, puis se met à tourner. Longues devant les épaules et dans le dos, plus courtes au-dessus des épaulières.
  for(const f of [-1,1])for(let i=0;i<9;i++){if(i===8&&f<0)continue;const h=52+i*16,g=tour(f*h),v=[48,62,79,97,114][i],q=.005*(i%2),R9=.041+.005*((i*5)%3)/2,y1=[-.45,-.38,-.29,-.26,-.28,-.36,-.44,-.42,-.47][i]-.012*(f>0?(i*3)%4:(i*7)%4),r=[.318,.322,.330][i]??.338+q*.6,y0=i?.10-.03*(i%2):.06
   const L=i?arc(M,i>4?e(g,.04,.004):M.lat(f*1.5,v,.002),M.peau(f*h,27),i>4?u=>(.074+q)*(.6+.4*ease(u*2)):gonfler([0,.060,.071][i]||.078+q),4):[M.lat(f*1.5,48,0),e(f*17,.9,.036),e(f*37,.93,.052)]
   anglaise(M,L,[P(f*h,y0,r),P(f*h,-.03,r),pend(f*h*(i>2?1:.98),mix(-.03,y1,.55),R9+.012,r),pend(f*h*(i>2?1:.93),y1,R9+.012,r-.012)],R9,{l:.080,tours:(-y1+y0)/.122+.3,sens:f,chaine:brin9(g),bombe:.024,evase:.42,pas9:11,K:3,fond:.42,plein:i<3});yield}
  folles(M,[[-14,.72,-30,2,0],[18,.75,12,8,1]]);yield}},
 vanilles:{nom:'Vanilles',*faire(M){M.cuir({k:(g,f)=>.012+.026*(1-ease((f-.7)/.3)),ombre:.42,nu:24,nv:7});yield;yield* seme(M,M.fin?98:40,.99,(g,f,i)=>{const c=M.epi(g,f,0),N=dir9(M.dehors(c)),a=i*2.4,q=(.112+.02*(i%3))*(1+.22*ease((f-.55)/.4)*ease((abs(((g+540)%360)-180)-70)/40)-.38*ease((f-.55)/.3)*ease((78-abs(((g+540)%360)-180))/24)),d=[cos(a)*.020,0,sin(a)*.020],r=M.epi(g,f+.25,.0),t=dir9(plus(r,c,-1));M.meche([c,plus(c,N,q*.45),plus(plus(plus(c,N,q*.72),t,q*.4),d),plus(plus(plus(c,N,q*.62),t,q*.92),d,1.4)],M.fin?.0225:.028,{n:M.fin?4:8,K:5,ferme:true,e:1,bout:'rond',code:10,motif:7,ecart:.02,racine:.8,nuit:u=>mix(.5,1,ease(u/.6)),large:u=>(.8+.3*sin(PI*u))*sqrt(max(0,1-max(0,(u-.85)/.15)**2)),souple:1.3})});yield}},
 locks:{nom:'Locks',*faire(M){const F=M.fin,brin9=h=>h<122?5:h<163?4:h<197?3:h<238?2:1,tour=g=>(g+360)%360;M.cuir({k:sousRaie(.042,.55),ombre:.42,nu:26,nv:8});yield;for(const [c,h] of [[2,214],[3,180],[4,146]])M.chaine(c,[P(h,.02,.34),P(h,-.12,.36),pend(180+(h-180)*.95,-.26,.05,.37),pend(180+(h-180)*.9,-.39,.05,.37),pend(180+(h-180)*.86,-.5,.05,.37)]);for(const f of [-1,1])M.chaine(f<0?1:5,[P(f*78,.05,.33),P(f*77,-.07,.35),P(f*74,-.17,.36),pend(f*66,-.27,.045,.35),pend(f*60,-.36,.045,.35)]);let k=0;
  doublure(M,76,284,h=>.06-.12*ease((108-abs(180-h))/-22+1),-.22,(h,y)=>max(M.relief.rayon(h*deg9,Math.atan2(y,.3))*cos(Math.atan2(y,.3))+.020,habit9(h,y,nord)+.012,.285),{nu:14,ombre:.3,chaine:brin9});yield;
  // Deux couches qui se recouvrent : celle du dessous part du tour de tête, celle du dessus de la raie et de l'épi. Longues devant les épaules et dans le dos.
  const bout=h=>{const a=min(h,360-h);return a<70?-.37:a<122?-.235-.02*abs(a-96)/26:mix(-.3,-.5,ease((a-122)/36))},lock=(L,h,i,l,haut)=>{const y=bout(h)+.05*(((i*5)%7)/6-.5)-(haut?0:.03),q=haut?.374:.345,dos=min(h,360-h)>122,w=.012*sin(i*2.3),s=h>180?-1:1,a=s*min(h,360-h),v=dos?180*s+(a-180*s)*.86:a*.86,c=brin9(h),Q=[...L,P(a,.0,q),P(a+3*sin(i*1.7),mix(.0,y,.36),q+w),pend(mix(a,v,.6)+3*sin(i*2.9),mix(.0,y,.7),.036,.34),pend(v,y,.036,.34)]
   M.meche(Q,l,{n:10,K:5,ferme:true,e:1,bout:'rond',code:10,motif:15,chaine:c,racine:.7,large:u=>(.72+.28*ease(u/.14)+.1*sin(u*27+i))*sqrt(max(0,1-max(0,(u-.92)/.08)**2)),nuit:u=>(haut?1:.82)*mix(.7,1,ease(u/.2))});if(F&&i%6===2&&k++<5){const p=Q.at(-2),o=Q.at(-1);M.anneau([0,1,2].map(j=>mix(p[j],o[j],.3)),plus(o,p,-1),l*1.12,.0085,{haut:2,chaine:c,K:4,n:10})}}
  const n1=F?20:13,n2=F?23:17;for(let i=0;i<n1;i++){const h=mix(62,298,i/(n1-1));lock([M.epi(h,.42+.1*(i%2),0),M.epi(h,.62,.052),M.epi(h,.82,.056)],h,i,F?.0335:.041,false);yield}
  for(let i=0;i<n2;i++){const h=mix(55,305,i/(n2-1)),a=h>180?h-360:h,s=a<0?-1:1,b=abs(a),q=.074+.01*(i%2);lock(arc(M,b<118?M.lat(s*(2+4*(i%2)),mix(50,112,(b-55)/63),0):M.epi(h,.05+.09*(i%2),0),M.peau(a,22),gonfler(q+.006),4),h,i+3,F?.0335:.042,true);yield}
  // Quatre courtes devant, qui tombent sur le front.
  for(const [g,h,y,r] of [[-12,-33,.03,.05],[-2,-10,.085,.05],[8,16,.07,.056],[18,44,.0,.05]]){M.meche([M.epi(g,.5,0),M.epi(mix(g,h,.3),.76,r+.018),[...M.peau(mix(g,h,.7),30,r)],[...M.peau(h,Math.asin(y/.3)/deg9,r-.014)]],.028,{n:7,K:5,ferme:true,e:1,bout:'rond',code:10,motif:8,large:u=>(.8+.2*ease(u/.2))*sqrt(max(0,1-max(0,(u-.88)/.12)**2)),souple:1.3});yield}}},
 plaquees:{nom:'Tresses plaquées',*faire(M){M.cuir({k:.006,ombre:.8,d:()=>.5});yield;M.chaine(3,[P(180,-.12,.3),P(180,-.18,.33),P(180,-.24,.35),P(180,-.3,.37),P(180,-.36,.39)]);const n=9;for(let i=0;i<n;i++){const t=mix(-72,72,i/(n-1)),L=rang(M,t,u=>.004+.018*min(1,u*9),10),z=L[10],c=abs(t)>50?null:3;M.meche(L,.03,{n:16,e:.95,bout:'coupe',code:5,motif:13,large:u=>.55+.45*ease(u/.08),ombre:1});const h=atan2(z[0],-z[2])/deg9,s=abs(h)>150?1:.6,y=z[1]-.2*s;M.meche([z,P(h,z[1]-.05,.3),P(h,mix(z[1],y,.6),.33),pend(h,y,.05,.33)],.026,{n:8,ferme:true,e:.9,bout:'rond',code:5,motif:6,chaine:c,ecart:.01,large:u=>(1-.35*u)*sqrt(max(0,1-max(0,(u-.93)/.07)**2)),souple:1.2});if(M.fin){const p=pend(h,y,.05,.33);M.boule([p[0],p[1]+.012,p[2]],.021,{chaine:c,code:i%2?6:9,n:7})}yield}}},
 natte:{nom:'Natte dans le dos',*faire(M){const T9=M.peau(180,-16,.03);M.cuir({k:sousTire(),ombre:.5});yield;yield* tires(M,T9,{n:29,k:.026,serre:30});yield;const L=[T9,[0,-.17,.35],pend(180,-.3,.07),pend(178,-.45,.075),pend(182,-.62,.07),pend(180,-.78,.06)];M.chaine(3,L);M.natte(L,.066,{tours:11,chaine:3,serre:.42,pas:3});yield;M.anneau(L[5],[0,-1,.2],.034,.011,{code:7,haut:1.8,chaine:3});yield;M.anneau(plus(T9,[0,-.03,.02]),[0,1,-.5],.056,.012,{code:7,haut:1.5,chaine:3});yield;pans(M,-.18,{l:.026});yield;folles(M,[[-20,.78,-34,4,0],[16,.8,20,10,1],[-48,.85,-58,-14,1],[52,.85,64,-22,2]],.02);yield}},
 couronne:{nom:'Natte en couronne',*faire(M){const e=cap(M);M.cuir({k:.012,ombre:.5});yield;for(let i=0;i<24;i++){const g=i*15;M.meche([e(g,1.01,0),e(g+3,.9,.02),e(g+8,.72,.03)],.043,{n:4,e:.45,bout:'coupe',racine:.5});yield}for(let i=0;i<14;i++){const g=i*360/14;M.meche([e(g,.03,0),e(g+4,.3,.026),e(g+8,.58,.03)],.054,{n:4,e:.45,bout:'coupe',racine:.5});yield}const L=[];for(let i=0;i<=16;i++)L.push(e(i*22.5+180,.66+.05*cos(i*22.5*deg9),.05));M.natte(L,.046,{tours:22,serre:0,bout:false,pas:3});yield;pans(M,-.16,{l:.024});yield;folles(M,[[-16,.8,-34,4,0],[14,.8,18,10,1],[52,.85,64,-22,2]],.018);yield}},
 queueHaute:{nom:'Queue haute',*faire(M){const T9=M.peau(180,62,.03),N=dir9([0,1,.5]);M.cuir({k:sousTire(.018),ombre:.5});yield;yield* tires(M,T9,{n:24,k:.018});yield;const L=[T9,plus(T9,N,.12),[0,T9[1]+.13,T9[2]+.17],[.01,.16,.42],[-.01,-.06,.46],[.02,-.27,.43]];M.chaine(3,L);gerbe(M,L,u=>.036+.062*sin(PI*min(1,u*1.02+.05))**.8*(1-.3*u),{n:8,chaine:3,seg:10,eclate:.7});yield;for(let i=0;i<3;i++){M.anneau(plus(T9,N,.012+i*.021),N,.044,.0125,{code:7,haut:1,chaine:3});yield}pans(M,-.22,{l:.03});yield;folles(M,[[-16,.8,-34,4,0],[14,.8,18,10,1],[52,.85,64,-22,2]],.02);yield}},
 vent:{nom:'Au vent',*faire(M){const e=cap(M);M.cuir({k:(g,f)=>.012+.062*(1-ease((f-.74)/.24)),ombre:.42});yield;for(const [c,x] of [[2,-.16],[3,0],[4,.16]])M.chaine(c,[[x*1.2,.12,.26],[x*1.3,.1,.36],[x*1.25,.05,.46],[x*1.1,.03,.55],[x,.05,.64]]);
  // Le premier rang naît sur la ligne même des cheveux, se dresse d'un coup, puis part avec le vent : aucune bande de cuir au front. Celles des tempes filent au-dessus de l'oreille.
  for(let i=0;i<10;i++){const u=-1+i/4.5,g=u*59+3*sin(i*2.6),q=[0,.024,.010][i%3],x=sin(u*1.05)*.27,y=.235-.12*u*u+q,L=.24+.05*sin(i*2.2);M.meche([e(g,.985,.004),e(g*1.02,.93,.044+q*.5),e(g*1.0,.78,.088+q),e(g*.92,.46,.112+q),[x*1.02,y+.05,.24],[x*1.10,y+.02,.36+L*.4],[x*1.06+.02,y+.03*sin(i*1.7),.36+L]],.078,{n:9,K:5,ferme:true,e:.42,racine:.36,vol:.30,pointe:2,fil:.72,chaine:x<-.09?2:x>.09?4:3});yield}
  for(const f of [-1,1])for(let i=0;i<4;i++){const g=f*(68+i*13),y=.06-.045*i,L=.40-.03*(i%2);M.meche([e(g,1.0,0),e(g+f*9,.90,.034),P(f*(104+i*8),y+.03,.325),[f*(.235-.01*i),y+.01,.26],[f*(.20-.012*i),y+.02*sin(i*2),L]],.056,{n:8,ferme:true,e:.46,racine:.6,vol:.2,pointe:2,fil:.72,chaine:f<0?2:4});yield}
for(let r=1;r<4;r++){const n=6-(r>2?1:0);for(let i=0;i<n;i++){const t=mix(-68,68,i/(n-1)),v=50+r*29,q=.02*(i%2)-.01*r,x=sin(t*deg9)*.3,y=.2*cos(t*deg9)-.03-.045*r,L=.22+.05*sin(i*2.2+r)-.02*r;M.meche([M.lat(t,v,0),M.lat(t,v+8,.074+q),M.lat(t*.98,min(150,v+36),.089+q),[x*1.12,y+.05,.36+q+.02*r],[x*1.13+.01,y+.02,.36+L*.6],[x*1.08+.02,y+.03+.025*sin(i*1.7+r),.36+L]],.078,{n:9,ferme:true,e:.46,racine:.65,vol:.18,pointe:2,fil:.72,chaine:x<-.09?2:x>.09?4:3})}yield}nuque(M,{n:7,l:.06,f:1.12});yield;
  // Entre le front et le dessus, une seconde hauteur de mèches couvre la tempe ; au sommet et derrière, deux rangs couchés ferment le creux que l'on voyait de dos.
  for(const f of [-1,1])for(let i=0;i<(M.fin?3:2);i++){const g=f*(66+i*19),y=.14-.035*i,L=.42-.03*(i%2);M.meche([e(g,.86,-.003),e(g+f*8,.74,.038),e(g+f*20,.62,.070),[f*(.244-.012*i),y+.01,.27],[f*(.20-.02*i),y+.02*sin(i*2.3),L]],.070,{n:7,K:5,ferme:true,e:.46,racine:.40,vol:.26,pointe:2,fil:.72,chaine:f<0?2:4});yield}
  for(let i=0;i<(M.fin?5:3);i++){const t=mix(-44,44,i/(M.fin?4:2)),x=sin(t*deg9)*.29,y=.115-.05*abs(sin(t*deg9))-.03*(i%2);M.meche([M.lat(t,108,.010),M.lat(t,122,.052),M.lat(t*.98,140,.062),[x*1.06,y-.02,.345],[x*1.04,y-.11,.385+.02*(i%2)]],.078,{n:7,K:5,ferme:true,e:.40,racine:.45,vol:.26,pointe:2,fil:.72,ombre:.74,chaine:x<-.09?2:x>.09?4:3});yield}folles(M,[[-14,.72,-34,8,0],[24,.75,30,8,1],[40,.8,56,-10,2]]);yield}},
 criniere:{nom:'Crinière',*faire(M){const e=cap(M);M.cuir({k:.03,ombre:.38});yield;for(const [c,h] of [[2,214],[3,180],[4,146]])M.chaine(c,[P(h,.02,.36),P(h,-.1,.41),P(h,-.22,.44),pend(h,-.33,.08,.44),pend(h,-.43,.07,.44)]);for(const f of [-1,1])M.chaine(f<0?1:5,[P(f*80,.08,.35),P(f*80,-.04,.4),P(f*78,-.15,.42),pend(f*70,-.25,.05,.4),pend(f*64,-.34,.05,.4)])
  for(let i=0;i<17;i++){const g=62+i*14.75,s=i%2?1:-1,b=g>112&&g<248,y=b?-.42+.07*(i%3):-.3+.05*(i%3),h=b?180+(g-180)*.84:g>180?-(360-g)*.86:g*.86;M.meche([e(g,.12,0),e(g,.46,.07),e(g+3*s,.76,.1),P(g>180?g-360:g,-.09,.395),pend(h,mix(-.12,y,.6),.09,.42),pend(h+5*s,y,.1,.43)],.092,{n:10,ferme:true,e:.42,pointe:2.1,fil:.72,chaine:b?g<163?4:g>197?2:3:g<180?5:1});yield}
  for(let i=0;i<11;i++){const g=i*32.7+16,s=i%2?1:-1;if(abs(((g+540)%360)-180)<34)continue;M.meche([e(g,.03,0),e(g+4*s,.3,.09),e(g+8*s,.58,.13),e(g+11*s,.86,.18),e(g+13*s,1.06,.235)],.1,{n:8,ferme:true,e:.46,pointe:1.8,fil:.74});yield}
  // La ligne du front : des mèches nées sur elle, qui montent et s'ouvrent vers les tempes. Aucune bande de cuir ne reste entre la peau et la crinière.
  for(let i=0;i<10;i++){const u=-1+(2*i+1)/10,s=u<0?-1:1,g=u*58,q=[0,.024,.010][i%3];M.meche([e(g,.99,.004),e(g*1.03,.91,.040+q*.5),e(g*1.12,.76,.094+q),e(g*1.34+4*s,.66-.05*(i%2),.150+q),e(g*1.60+9*s,.76-.08*(i%3),.205)],.062,{n:7,K:5,ferme:true,e:.5,pointe:1.8,fil:.76,racine:.34,vol:.34});yield}
  for(let i=0;i<5;i++){const u=-1+i/2,s=u<0?-1:1;M.meche([M.lat(u*15,58+8*(i%2),0),M.lat(u*22,64,.10),M.lat(u*44+3*s,74,.170),M.lat(u*66+7*s,82,.215)],.090,{n:7,ferme:true,e:.46,pointe:1.9,fil:.74,racine:.75,vol:.2});yield}folles(M);yield}},
 tonsure:{nom:'Tonsure',*faire(M){const e=cap(M);M.cuir({k:.01,ombre:.6,nu:44,nv:14,d:(g,f)=>ease((f-.4)/.07)});yield;// Un premier rang, presque plat, part du crâne même : vu du dessus, aucun jour entre la couronne et la peau.
  const n=M.fin?22:14;for(let i=0;i<n;i++){const g=(i+.5)*360/n;M.meche([e(g,.455,-.004),e(g+2,.53,.008),e(g+3,.65,.019),e(g+3,.79,.014)],M.fin?.052:.076,{n:5,K:5,e:.34,racine:.45,vol:.35,pointe:2.6,fil:.6});yield}
  for(let i=0;i<22;i++){const g=i*360/22,q=.007*(i%2),c=abs(((g+540)%360)-180),a=c<60?1.03:1.05;M.meche([e(g,.49,-.002),e(g+2,.61,.033+q),e(g+3,.84,.043+q),e(g+2,a+.03*(i%2),.018)],.055,{n:6,ferme:true,e:.52,pointe:2.6,fil:.6,racine:.45,vol:.36});yield}}},
 mirase:{nom:'Mi-rasé',*faire(M){const F=M.fin;M.cuir({k:.009,ombre:.85,nu:48,nv:12,d:(g,f,h,q)=>mix(1,.5,ease((ecart(h,q)-14)/5))});yield;M.chaine(1,[P(-84,.06,.31),P(-86,-.08,.32),pend(-74,-.22,.04,.31),pend(-60,-.33,.04,.31),pend(-54,-.44,.04,.31)]);M.chaine(2,[P(226,-.02,.33),P(226,-.14,.34),pend(222,-.26,.05,.34),pend(216,-.36,.05,.35),pend(214,-.46,.05,.35)]);
  doublure(M,178,278,h=>.10-.04*ease((h-252)/24),h=>mix(-.19,-.09,ease((h-246)/26)),(h,y)=>max(M.relief.rayon(h*deg9,Math.atan2(y,.3))*cos(Math.atan2(y,.3))+.016,habit9(h,y,nord)+.012,.27),{nu:11,ombre:.32,chaine:h=>h>244?1:2});yield;
  // Devant, les mèches partent de la raie, passent par-dessus le crâne et tombent devant l'épaule.
  for(let i=0;i<5;i++){const v=48+i*14.5,h=-79-i*7,q=.007*(i%2),y=-.4+.03*i,c=M.lat(-32,mix(v,90,.2),.074+q),y1=min(.07,c[1]-.06),y2=min(-.1,y1-.12);M.meche(onde([M.lat(15,v,-.002),M.lat(-4,v+1,.066+q),c,P(h,y1,.325+q),P(h,y2,.33+q),pend(h*.9,-.25,.045+q,.32),pend(h*.76,y,.05+q,.32)],.016,i),.07,{n:12,ferme:true,e:.44,chaine:1,racine:.7,vol:.16,pointe:2.4,fil:.7});yield}
  // Derrière, elles naissent au sommet, au bord de la raie, et descendent droit, de plus en plus courtes vers elle : la nuque est couverte d'un bout à l'autre, sans pli.
  const m=F?6:4;for(let i=0;i<m;i++){const u=i/(m-1),h=-mix(119,184,u),q=.007*(i%2),y=mix(-.315,-.225,u)-.016*(i%2),a=M.lat(15,mix(106,150,u),-.003),b=M.peau(h,mix(20,10,u),.066+q);M.meche([...arc(M,a,b,w=>(mix(.068,.052,u)+q)*min(1,w*mix(2.6,1.5,u))-.003,3),P(h,.0,.322+q),P(h,-.11,.33+q),pend(mix(h,-180,.08),mix(-.20,-.17,u),.05+q,.32),pend(mix(h,-180,.16),y,.05+q,.32)],F?.070:.098,{n:12,ferme:true,e:.44,chaine:2,racine:.40,vol:.2,pointe:2.4,fil:.7});yield}folles(M,[[-14,.72,-34,2,0],[-20,.75,-22,6,1],[-4,.7,-10,-2,2]]);yield}},
 eclair:{nom:'Éclair rasé',*faire(M){M.cuir({k:.011,ombre:.92,nu:44,nv:13,motif:1,d:(g,f)=>.96*(1-ease((f-.95)/.06))});yield}},
 vagues:{nom:'Vagues rasées',*faire(M){M.cuir({k:.011,ombre:.92,nu:44,nv:13,motif:2,d:(g,f)=>.96*(1-ease((f-.95)/.06))});yield}},
 mouille:{nom:'Trempé',mouille:.85,*faire(M){const e=cap(M);M.cuir({k:.012,ombre:.4});yield;nuque(M,{n:9,l:.05,k:.016,f:1.14});yield;for(let i=0;i<6;i++){const g=104+i*30;M.meche([e(g,.02,0),e(g+4,.26,.022),e(g+7,.5,.026),e(g+8,.76,.022)],.07,{n:6,e:.4,pointe:1.8});yield}for(let i=0;i<7;i++){const g=(i<4?-1:1)*(62+(i%4)*19);M.meche([e(g*.9,.2,0),e(g,.55,.018),e(g,.88,.017),e(g*1.02,1.1+.06*(i%2),.006)],.058,{n:7,e:.4,pointe:1.7});yield}for(const [g,h,y,l] of [[-44,-58,-16,.045],[-30,-40,6,.05],[-15,-22,20,.05],[-2,-9,9,.044],[10,7,24,.05],[24,27,12,.05],[38,50,-4,.048],[50,62,-20,.04]]){M.meche([e(g*.3,.05,0),e(g*.8,.45,.026),e(g,.8,.026),[...M.peau(mix(g,h,.6),mix(38,y,.45),.02)],[...M.peau(h,y,.01)]],l,{n:9,ferme:true,e:.45,pointe:1.5,fil:.8});yield}}},
 chignonBas:{nom:'Chignon bas',*faire(M){const T9=M.peau(180,-6,.03);M.cuir({k:(g,f)=>.008+.030*(1-ease((f-.80)/.36))*ease((abs(sin(g*deg9))*f*1.5-.05)/.26),ombre:.48});yield;for(const f of [-1,1]){yield* tendre(M,Array.from({length:10},(_,i)=>i<5?[M.lat(f*1.5,47+i*17,0),M.lat(f*24,49+i*17,.05),M.lat(f*48,mix(49+i*17,96,.22),.056),M.peau(f*(82+i*7.5),27-i*2.6,.05),M.peau(f*(118+i*5.6),6+i*.5,.045),T9]:arc(M,M.lat(f*1.5,[128,140,152,163,173][i-5],0),T9,u=>.056*min(1,u*5)-.010*u,5,f*[1.34,.90,.58,.32,.12][i-5])),{racine:.6,n:10});yield}for(const f of [-1,1]){yield* tirer(M,[60,74,88,103,119,136,154].map(g=>M.epi(f*g,1.01,0)),T9,{k:.03,racine:.6});yield}const N=dir9([0,-.1,1]);macaron(M,plus(T9,N,.035),N,.12);yield;pans(M,-.2,{l:.028});yield;folles(M,[[-14,.8,-34,4,0],[18,.8,26,8,1],[52,.85,66,-22,2]],.02);yield}},
 couettes:{nom:'Couettes',*faire(M){M.cuir({k:.014,ombre:.46});yield;for(const f of [-1,1]){const T9=M.peau(f*112,34,.03),N=dir9(M.dehors(T9)),c=f<0?1:5;yield* tirer(M,[...Array.from({length:10},(_,i)=>M.lat(f*1.5,46+i*17,0)),...[172,148,124,100,76,56].map(g=>M.epi(f*g,1.01,0))],T9,{tour:true,k:.022})
   const L=[T9,plus(T9,N,.09),plus(plus(T9,N,.17),[0,-.03,.02]),plus(plus(T9,N,.2),[0,-.15,.03]),plus(plus(T9,N,.15),[f*-.02,-.27,.02])];M.chaine(c,L);gerbe(M,L,u=>.034+.075*sin(PI*min(1,u*1.02+.06))**.8,{n:7,chaine:c,eclate:.7});M.anneau(plus(T9,N,.025),N,.042,.014,{code:7,haut:1.6,chaine:c});yield}for(let i=0;i<5;i++){const u=-1+2*i/4,s=i<2?-1:1;M.meche([M.lat(s*2,60,0),M.lat(u*16+s*3,54,.05),M.epi(u*34+s*4,.9,.05),M.epi(u*42+s*6,1.14-.04*(i%2),.028)],.066,{n:7,ferme:true,e:.45,pointe:2.2,fil:.68});yield}folles(M,[[-14,.8,-34,4,1],[18,.8,26,8,2]],.02);yield}},
 catogan:{nom:'Catogan',*faire(M){const T9=M.peau(180,-20,.03);M.cuir({k:sousTire(),ombre:.5});yield;yield* tires(M,T9,{n:29,k:.026,serre:30});yield;const L=[T9,[0,-.16,.37],pend(180,-.26,.08,.38),pend(180,-.36,.075,.38)];M.chaine(3,L);gerbe(M,L,u=>.036+.034*sin(PI*min(1,u*1.05+.05)),{n:6,chaine:3,seg:7,eclate:.3});yield;const c=plus(T9,[0,-.012,.03]);M.anneau(c,[0,-.6,.8],.045,.014,{code:7,haut:1.8});yield;for(const f of [-1,1]){M.code=7;M.meche([c,plus(c,[f*.07,.035,.02]),plus(c,[f*.1,-.005,.02]),plus(c,[f*.045,-.014,.022])],.022,{n:7,ferme:true,e:.35,ecart:-9,bout:'rond',face:()=>[0,.2,1],large:()=>1,defait:()=>[0,-.02,0,2]});M.meche([c,plus(c,[f*.03,-.06,.03]),plus(c,[f*.045,-.13,.028])],.02,{n:5,ferme:true,e:.3,ecart:-9,bout:'coupe',face:()=>[0,.2,1],large:u=>.6+.5*u,chaine:3});M.code=0;yield}pans(M,-.13,{l:.024,h:70});yield;folles(M,[[-20,.78,-34,4,0],[16,.8,20,10,1],[52,.85,64,-22,2]],.02);yield}},
 mulet:{nom:'Nuque longue',*faire(M){const e=cap(M),pli=g=>g>180?g-360:g;M.cuir({k:(g,f)=>.012+.026*(1-ease((f-.66)/.3)),ombre:.42,nu:26,nv:8});yield;M.chaine(3,[P(180,-.06,.34),P(180,-.15,.36),P(180,-.24,.38),pend(180,-.33,.05,.39),pend(180,-.42,.05,.4)]);
  doublure(M,112,248,()=>.05,h=>mix(-.06,-.23,ease((66-abs(180-h))/30)),(h,y)=>max(M.relief.rayon(h*deg9,Math.atan2(y,.3))*cos(Math.atan2(y,.3))+.018,habit9(h,y,nord)+.012,.285),{nu:12,chaine:()=>3});yield;
  // La nuque, en deux épaisseurs : les longues, puis celles du dessus, plus courtes, qui partent de l'épi et les relient au sommet.
  for(let i=0;i<11;i++){const g=100+i*16,h=180+(g-180)*.74,q=.006*(i%2);M.meche([e(g,.34,.032),e(g,.52,.060+q),e(g,.72,.062+q),P(pli(g),-.09,.346+q),P(h,-.2,.368),pend(h,-.35-.05*sin(i*2),.05,.385)],.068,{n:8,K:5,ferme:true,e:.42,pointe:2.2,fil:.74,racine:.75,vol:.2,chaine:3});yield}
  for(let i=0;i<10;i++){const g=102+i*17.4,s=i%2?1:-1;M.meche([e(g,.05,.056),e(g,.32,.096),e(g+2*s,.58,.114),P(pli(g)+4*s,-.05,.384),P(pli(g)+6*s,-.18-.035*(i%3),.400)],.078,{n:7,K:5,ferme:true,e:.42,pointe:1.9,fil:.76,racine:.7,vol:.25,chaine:3});yield}
  // Les tempes : trois mèches de chaque côté, couchées du sommet jusqu'au-dessus de l'oreille.
  for(const f of [-1,1])for(let i=0;i<3;i++){const g=f*(56+i*17);M.meche([M.lat(f*30,74+i*16,.03),e(g*.94,.62,.088),e(g,.84,.070),e(g+f*5,1.06+.05*(i%2),.022)],.072,{n:6,K:5,ferme:true,e:.42,pointe:2.1,fil:.74,racine:.75,vol:.2});yield}
  // Le dessus : cinq rangs d'épis, droits au front, de plus en plus couchés et courts vers la nuque.
  for(let r=0;r<5;r++){const n=5-(r&1);for(let i=0;i<n;i++){const t=mix(-40,40,(i+(r&1?.5:0))/(5-1)),v=47+r*18.5,q=(r>3?.40:1-.115*r)*(1+.10*(i%2)),w=[7,15,24,33,42][r];M.meche([M.lat(t,v,.006),M.lat(t,v+w*.12,.085*q),M.lat(t*1.04,v+w*.48,.155*q),M.lat(t*1.09,v+w,.195*q)],.082,{n:6,K:5,ferme:true,e:.58,racine:.85,vol:.2,pointe:1.5,fil:.8})}yield}folles(M,[[-14,.72,-30,2,0],[18,.75,12,8,1],[34,.8,46,-4,2]]);yield}},
 cosaque:{nom:'Mèche de guerre',*faire(M){M.cuir({k:.006,ombre:.85,nu:40,nv:12,d:(g,f)=>.34*(1-ease((f-.93)/.08))});yield;const T9=M.peau(0,84,.012),L=[T9,[.03,.37,-.02],[-.11,.37,-.01],[-.25,.25,.01],[-.315,.07,.03],[-.33,-.1,.05],[-.345,-.23,.03]];M.chaine(1,[[-.21,.3,.0],[-.29,.17,.015],[-.32,.04,.035],[-.33,-.09,.05],[-.345,-.23,.03]]);gerbe(M,L,u=>.03+.036*sin(PI*min(1,u+.08))**.7*(1-.3*u),{n:6,chaine:1,seg:11,eclate:.4});yield;M.anneau(plus(T9,[.008,.03,-.01]),[.3,1,-.4],.036,.011,{haut:1.6});yield}},
 // Une crête de feu : de grandes langues du front à la nuque, de moins hautes à contretemps de chaque côté, et rien d'autre. Les tempes sont rasées : un duvet de suie qui rougeoie au pied de la crête, puis s'efface jusqu'à la peau. teinte : ses couleurs à elle (barbier.js).
 feu:{nom:'Crête de feu',teinte:{cheveux:0xffc93a,pointes:0xd8240e},*faire(M){const F=M.fin,r=M.r;
  // loin(h,q,k) : à combien de degrés on est du pied de la crête, qui va du front à la nuque ; k : de combien ce qui est devant elle ou sous elle compte en plus. La braise s'éteint donc avant la ligne des cheveux : jamais de bande au front.
  const loin=(h,q,k)=>{const v=atan2(sin(q*deg9),cos(q*deg9)*cos(h*deg9))/deg9,w=v<-60?v+360:v;return hypot(ecart(h,q),k*max(0,44-w,w-210))}
  M.cuir({k:.007,ombre:.9,nu:38,nv:11,d:(g,f,h,q)=>.95*(1-ease((loin(h,q,1.15)-15)/51)),chaud:(h,q)=>1-ease((loin(h,q,3.2)-10)/32)});yield;
  const flamme=(a,dir,L,l,e,o)=>{const n=F?o.n||8:4,c=langue9(a,dir,L,o),Q=[];for(let i=0;i<=n;i++)Q.push(c(i/n));Q.long=L;M.meche(Q,L*.5,{brut:true,ferme:true,K:F?6:4,code:12,spire:[0,0],e:e/l,groupe:o.grain,large:u=>l*ventre9(u),face:()=>[cos(o.tors||0),0,sin(o.tors||0)],nuit:()=>1,souple:.8*L,defait:(u,p,b)=>[b[0]*.03*u*u,-.02*u*u,b[2]*.03*u*u,Math.floor(o.grain*3)]})}
  // Un feu monte : même à la nuque, les langues se redressent.
  const pose=(t,u,k=-.012)=>{const v=mix(40,214,u)*deg9,D=[sin(t*deg9),cos(t*deg9)*sin(v),-cos(t*deg9)*cos(v)];return [surPeau(M,D,k),D]},haut=u=>.20+.21*sin(PI*min(1,.14+u*.88))**.9,monte=(D,x,u,k=.95)=>dir9([x,D[1]+k*ease((u-.22)/.55),D[2]*.9])
  const n=F?10:7;for(let i=0;i<n;i++){const u=(i+.2)/(n-.4),[a,D]=pose((i%2?1:-1)*1.2,u);flamme(a,monte(D,D[0]*.4,u),haut(u)*(1+.12*(i%2)-.06*((i*2)%3)),.62,.34,{couche:mix(.22,.46,u),cote:(i%2?1:-1)*.06,tors:(i%2?1:-1)*.35,grain:r()});yield}
  for(const s of [-1,1])for(let i=0;i<n-1;i++){const u=(i+.8)/(n-.3),[a,D]=pose(s*7.5,u);flamme(a,monte(D,s*.20,u),haut(u)*(.60+.10*((i+(s>0))%2)),.66,.36,{couche:mix(.22,.44,u),cote:s*.10,tors:s*.7,grain:r()});yield}
  if(F)for(const s of [-1,1])for(let i=0;i<8;i++){const u=(i+.5)/8,[a,D]=pose(s*14,u);flamme(a,monte(D,s*.6,u,.7),haut(u)*.36,.72,.40,{couche:mix(.2,.5,u),cote:s*.06,tors:s*1.1,grain:r(),n:6})}
}},
 })
 // ---- Barbes -----------------------------------------------------------------------------------------
 // joue(h,t) : t=0 sur la ligne de la barbe (sous la pommette, autour de la bouche), 1 au bas du menton.
 const lignes9=[[0,-30,-66],[13,-30.5,-65],[24,-31,-62],[36,-25,-58],[52,-19,-52],[70,-11,-46],[86,-1,-38],[100,12,-26]],joue=(M,h,t,k=0)=>{const a=min(100,abs(h));let i=0;while(i<lignes9.length-2&&a>lignes9[i+1][0])i++;const A=lignes9[i],B=lignes9[i+1],f=(a-A[0])/(B[0]-A[0]);return M.peau(h,mix(mix(A[1],B[1],f),mix(A[2],B[2],f),t),k)},levre=(M,x,Y,k=.014)=>{const q=M.C.devant(x,Y,k);return [q[0],q[1]-M.C.y,q[2],k]}
 // Le poil naissant sous toute barbe : joues, menton, et la lèvre du haut si on le veut.
 const naissant=(M,{d=.55,haut=0,bas=1.16,tempe=true,levreHaut=true,mentonSeul=0,mentonNu=0}={})=>{const H9=typeof haut==='function'?haut:()=>haut;const F=M.fin,nu=F?36:18,nv=F?8:4,a0=M.code,first=M.n;M.code=3;M.num=.5
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const h=mix(-102,102,i/nu),u=H9(h),t=mix(u-.1,bas,j/nv),p=joue(M,h,t,.0045),b=ease((t-u+.1)/.16)*(1-ease((t-bas+.22)/.2))*(1-ease((abs(h)-(tempe?94:78))/8))*(mentonSeul?1-ease((abs(h)-mentonSeul)/9):1)*(mentonNu?ease((abs(h)-mentonNu)/14):1);M.sommet(p,M.dehors(p),[0,-1,0],.5,d*b,.7,[0,0,0,0],[h/180,t*.5-.6,0,0])}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const A=first+j*(nu+1)+i,B=A+nu+1;M.tri(A,A+1,B);M.tri(A+1,B+1,B)}
  if(levreHaut){const o=M.n,n=F?16:6,m=F?4:2,Y0=min(-.084,M.C.nez.Y-.004);for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const x=mix(-.118,.118,i/n),w=j/m,Y=mix(Y0,M.C.levre.Y+.004,w)-(1.1+1.5*(1-w))*x*x,p=levre(M,x,Y,.0045);M.sommet(p,M.dehors(p),[0,-1,0],.5,d*(.35+.65*ease(w/.3))*(1-.5*ease((w-.75)/.25))*(1-ease((abs(x)-.07)/.045)),.7,[0,0,0,0],[x*2,Y*3,0,0])}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const A=o+j*(n+1)+i,B=A+n+1;M.tri(A,A+1,B);M.tri(A+1,B+1,B)}}
  M.code=a0}
 const enBarbe=function*(M,f){const a=M.code;M.code=1;yield* f();M.code=a}
 // Moustache : de chaque côté, un chemin sur la lèvre du haut. L : [x, y, k] du nez vers le bout.
 const bacchante=(M,L,l,o={})=>{const C=M.C,bas=max(min(0,(C.nez.Y+.081)*.9),C.levre.Y+.112);for(const f of [-1,1])M.meche(L.map(([x,Y,k],i)=>{const y=Y+bas*(1-ease((x-.07)/.08)),q=x<.013?x-.008:x;return k===undefined?[f*q,y,-.3]:k<0?[f*q,y,k]:levre(M,f*q,y,k)}),l,{n:8,ferme:true,e:.72,racine:.72,vol:.3,pointe:1.5,fil:.8,defait:(u,p,b,N)=>[f*.012*u,-.016*u*u,-.004,1],...o})}
 // Un poil qui descend de la joue en passant devant le col : azimut et hauteur au départ, à l'arrivée. k : son épaisseur sur la peau, e : sur l'habit.
 const niveau9=(M,h,y)=>{const O=M.relief.O;let e=-20;for(let i=0;i<7;i++){const p=M.peau(h,e);if(abs(p[1]-y)<.001)break;e=clamp(e+(y-p[1])/.25/deg9*.9,-84,60)}const p=M.peau(h,e);return p[1]>y+.02?0:hypot(p[0],p[2])},descente=(M,h0,y0,h1,y1,{k=.034,e=.045,n=6,ondes=0,ph=0,jet=0}={})=>{
  const L=[],R9=[];for(let i=0;i<=n;i++){const u=i/n,y=mix(y0,y1,u),h=mix(h0,h1,ease(u*1.15)),rs=niveau9(M,h,y);L.push([h,y]);R9.push(i?max(rs+k*min(1,u*n*.7),y<-.155?habit9(h,y,nord)+e:0)+jet*u*u:rs)}
  for(let t=0;t<3;t++)for(let i=1;i<n;i++)R9[i]=max(R9[i],(R9[i-1]+R9[i+1])/2);return L.map(([h,y],i)=>{const p=P(h,y,R9[i]),o=ondes*sin(ph+i*1.5)*(i/n),g=h*deg9;p[0]+=o*cos(g);p[2]+=o*sin(g);return i?p:[...p,0]})}
 // Le fond d'une barbe : une masse sombre et pleine sous les mèches, pour que rien ne paraisse entre elles. bas(h) : jusqu'où elle descend.
 const fond9=(M,bas,{haut=.06,de=94,k=.02,e=.024,vers=h=>h*.94,suit=null}={})=>{const F=M.fin,H9=typeof haut==='function'?haut:()=>haut,nu=F?26:12,nv=F?6:3,o=M.n;M.num=.5;for(let i=0;i<=nu;i++){const h=mix(-de,de,i/nu),L=descente(M,h,joue(M,h,H9(h))[1],vers(h),bas(h),{k,e,n:nv});for(let j=0;j<=nv;j++){const p=L[j],b=1-ease((abs(h)-de+16)/16);M.sommet(p,[p[0],p[1]*.2+.02,p[2]],[0,-1,0],j/nv*.5,(i%2?1:-1)*.8,(.34+.2*j/nv)*(.6+.4*b),suit?[6,M.vif(6,p[0],p[1],p[2],0,0,0)[1],suit(h)*ease(j/nv*1.6),0]:[0,j/nv*2,.12*j/nv,0],[0,0,0,3])}}for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const A=o+i*(nv+1)+j,B=A+nv+1;M.tri(A,B,A+1);M.tri(A+1,B,B+1)}}
 // Les poils d'une barbe entière, en rangs. long : ce qui pend sous le menton ; serre : se rassemble vers le milieu ; ondes : vagues ; milieu : se sépare en deux.
 const fournie=function*(M,{long=.05,l=.06,n=19,serre=0,ondes=0,pointe=1.9,vol=.034,bout='pointe',rangs=2,de=88,forme=h=>cos(h*deg9*.92)**2,desordre=0,milieu=0,e=.04,creux=.8}={}){
  if(long>.12)M.chaine(6,[[0,-.23,-.31],[0,-.25-long*.25,-.345],[0,-.25-long*.5,-.36],[0,-.25-long*.75,-.36],[0,-.25-long,-.355]])
  fond9(M,h=>{const q=forme(h);return max(-.44,mix(-.19,-.235-long*creux,q))},{...milieu?{}:{vers:h=>h*(1-serre*forme(h))*.94},suit:long>.12?h=>ease((forme(h)-.12)/.26):null})
  yield;for(let c=0;c<rangs;c++){const m=n-(c&1);for(let i=0;i<m;i++){const h=mix(-de,de,i/(m-1)),q=forme(h),y0=joue(M,h,c?.0:.3)[1],y1=mix(-.2+.028*c,-.262-long*(c?.84:1),q)-.014*(i%3)*(.4+q)+.05*c*(1-q)*0,w=desordre*sin(i*2.7+c),h1=(milieu?mix(h,(h<0?-1:1)*milieu,.75*q):h*(1-serre*q))+w*16
    M.meche(descente(M,h,y0,h1,y1,{k:vol*(c?1.15:.8)+.007*(i%2),e:e+(c?.022:0)+.006*(i%2),n:y1<-.4?8:6,ondes,ph:i*1.4,jet:abs(w)*.07}),l*.68*(1-.34*abs(h)/90),{n:y1<-.4?10:7,ferme:true,e:.5,K:5,bout:q>.6?bout:'pointe',racine:.3,vol:.42,pointe,fil:.8,chaine:long>.12&&q>.25?6:null,ombre:c?1:.88,souple:1.2,marge:0});if(i%3===2)yield}}}
 const moustachue=(M,k=1)=>bacchante(M,[[.004,-.088,.012],[.045,-.1,.024*k],[.09,-.122,.024*k],[.118,-.156,.018]],.03*k)
 Object.assign(barbes9,{
 non:{nom:'Sans barbe',faire(){}},
 moustache:{nom:'Moustache',*faire(M){yield* enBarbe(M,function*(){bacchante(M,[[.003,-.086,.012],[.044,-.098,.026],[.088,-.116,.026],[.128,-.126,.018]],.034);yield;bacchante(M,[[.012,-.094,.018],[.05,-.112,.03],[.092,-.134,.026]],.024);yield})}},
 bouc:{nom:'Bouc',*faire(M){naissant(M,{d:.4,mentonSeul:30});yield;yield* enBarbe(M,function*(){for(const [h,L] of [[-14,.03],[14,.03],[-8,.07],[8,.07],[0,.105]]){M.meche(descente(M,h,-.168-.009*(h/14)**2,h*.45,-.262-L,{k:.034,e:.05}),.035,{n:9,ferme:true,e:.62,pointe:1.7,marge:0});yield}bacchante(M,[[.003,-.088,.012],[.045,-.1,.02],[.082,-.118,.014]],.021);yield})}},
 pleine:{nom:'Barbe courte',*faire(M){naissant(M,{d:.85});yield;yield* enBarbe(M,function*(){yield* fournie(M,{long:.02,l:.064});yield;moustachue(M);yield})}},
 longue:{nom:'Barbe longue',*faire(M){naissant(M,{d:.85});yield;yield* enBarbe(M,function*(){yield* fournie(M,{long:.25,l:.066,ondes:.012,serre:.3});yield;moustachue(M,1.15);yield})}},
 naissante:{nom:'Trois jours',*faire(M){naissant(M,{d:.62});yield}},
 collier:{nom:'Collier',*faire(M){const haut=h=>.42*ease((abs(h)-7)/36);naissant(M,{d:.7,haut,levreHaut:false});yield;yield* enBarbe(M,function*(){fond9(M,h=>mix(-.19,-.235,cos(h*deg9)**2),{haut:h=>haut(h)+.03});yield;for(let i=0;i<29;i++){const h=mix(-94,94,i/28),q=cos(h*deg9*.9)**2;M.meche(descente(M,h,joue(M,h,haut(h)*.86+.01*(i%3))[1],h*.97,mix(-.2,-.272,q)-.012*(i%3),{k:.03+.007*(i%2),e:.034,n:5}),.031,{n:7,ferme:true,e:.55,K:5,racine:.3,vol:.42,pointe:1.7,marge:0});yield}})}},
 favoris:{nom:'Favoris',*faire(M){naissant(M,{d:.5,levreHaut:false,mentonNu:44});yield;M.code=1;for(const f of [-1,1])for(let r=0;r<2;r++)for(let i=0;i<9;i++){const h=99-i*4.6+r*2,e=15-i*4.4-r*4;M.meche([M.peau(f*h,e,0),M.peau(f*(h-1.5),max(e-8,-28),.022+.008*r),M.peau(f*(h-6),max(e-18,-31),.034+.008*r),M.peau(f*(h-13-2*(i%2)),max(e-28-(i%3)*2,-34-1.5*(i%3)),.02)],.027,{n:7,K:5,ferme:true,e:.6,racine:.35,vol:.4,pointe:1.7});yield}M.code=0}},
 guidon:{nom:'En guidon',*faire(M){yield* enBarbe(M,function*(){bacchante(M,[[.003,-.086,.012],[.05,-.1,.028],[.1,-.118,.03],[.146,-.108,.032],[.174,-.078,.036],[.168,-.046,.036],[.15,-.048,.034]],.033,{n:12,pointe:1.25});yield})}},
 chevron:{nom:'En chevron',*faire(M){const C=M.C,bas=max(min(0,(C.nez.Y+.081)*.9),C.levre.Y+.112),Y=C.levre.Y; // large et fournie : deux rangs qui partent du nez, couvrent la lèvre du haut et descendent aux coins de la bouche
  const rang9=(n,l,k,h)=>{for(let i=0;i<n;i++){const u=-1+2*i/(n-1),a=abs(u),y0=-.078+bas-h-.02*a**1.4,y2=Y-.011-.03*a**1.7-.004*(i%2)+h*.5;M.meche([levre(M,u*.066,y0,.004),levre(M,u*.088,mix(y0,y2,.45)+.004,k*(1-.3*a*a)),levre(M,u*.112,y2,k*(.62-.22*a))],l*(1-.12*a),{n:5,K:5,ferme:true,e:.72,racine:.72,vol:.35,pointe:2.6,fil:.62,souple:.5,defait:(q,p,b,N)=>[u*.014*q,-.012*q*q,-.004,1]})}}
  yield* enBarbe(M,function*(){rang9(15,.0165,.022,.006);rang9(14,.018,.034,-.002)})}},
 tombante:{nom:'Tombante',*faire(M){yield* enBarbe(M,function*(){M.chaine(6,[[0,-.13,-.27],[0,-.19,-.29],[0,-.25,-.32],[0,-.31,-.34],[0,-.37,-.345]]);bacchante(M,[[.003,-.086,.012],[.046,-.098,.026],[.082,-.122,.028],[.1,-.17,-.298],[.103,-.235,-.318],[.097,-.305,-.338],[.088,-.38,-.346]],.028,{n:12,chaine:6,pointe:2.4});yield})}},
 mouche:{nom:'Mouche',*faire(M){yield* enBarbe(M,function*(){for(const [h,L] of [[-5,.0],[5,.0],[0,.028]]){M.meche(descente(M,h,-.168,h*.4,-.212-L,{k:.026,e:.02,n:4}),.024,{n:6,ferme:true,e:.7,souple:.4,marge:0});yield}})}},
 royale:{nom:'À la royale',*faire(M){yield* enBarbe(M,function*(){bacchante(M,[[.003,-.088,.012],[.046,-.1,.022],[.092,-.108,.026],[.132,-.088,.028],[.146,-.062,.026]],.024,{n:10});yield;for(const [h,L] of [[-8,.03],[8,.03],[0,.1]]){M.meche(descente(M,h,-.172,h*.3,-.262-L,{k:.03,e:.045}),.03,{n:9,ferme:true,e:.7,pointe:1.6,marge:0});yield}})}},
 carree:{nom:'Barbe carrée',*faire(M){naissant(M,{d:.85});yield;yield* enBarbe(M,function*(){yield* fournie(M,{long:.13,l:.064,bout:'coupe',forme:h=>1-ease((abs(h)-30)/38),vol:.042});yield;moustachue(M,1.2);yield})}},
 pointue:{nom:'Barbe en pointe',*faire(M){naissant(M,{d:.85});yield;yield* enBarbe(M,function*(){yield* fournie(M,{long:.29,l:.06,serre:.9,forme:h=>cos(h*deg9)**3,pointe:2.1});yield;moustachue(M);yield})}},
 fourchue:{nom:'Barbe fourchue',*faire(M){naissant(M,{d:.85});yield;yield* enBarbe(M,function*(){yield* fournie(M,{long:.26,l:.058,milieu:18,forme:h=>exp9((abs(h)-22)/26),pointe:2});yield;moustachue(M,1.15);yield})}},
 tressee:{nom:'Barbe tressée',*faire(M){naissant(M,{d:.85});yield;yield* enBarbe(M,function*(){yield* fournie(M,{long:.03,l:.06});yield;const L=[[0,-.2,-.262],P(0,-.31,.38),P(0,-.42,.375),P(0,-.53,.37),P(0,-.62,.36)];M.chaine(6,L);M.natte(L,.058,{tours:7,chaine:6,serre:.5,pas:3});yield;M.anneau(L[4],[0,-1,0],.032,.01,{haut:1.8,chaine:6});yield;M.anneau(P(0,-.315,.366),[0,-1,-.1],.052,.011,{haut:1.5,chaine:6});yield;moustachue(M,1.1);yield})}},
 perlee:{nom:'Barbe à perles',*faire(M){naissant(M,{d:.85});yield;yield* enBarbe(M,function*(){yield* fournie(M,{long:.09,l:.06,serre:.15});yield;for(const [h,y,n] of [[-21,-.43,3],[0,-.5,4],[21,-.43,3]]){const L=[joue(M,h,.7,.05),P(h,-.29,.375),P(h*.95,mix(-.29,y,.5),.385),P(h*.9,y,.375)];M.meche(L,.024,{n:9,ferme:true,e:1,bout:'rond',code:10,motif:12,chaine:6,ecart:-9,large:u=>1-.25*u});for(let k=0;k<n;k++){const u=.98-k*.13,x=u*3,i=min(2,Math.floor(x)),f=x-i,p=[0,1,2].map(j=>mix(L[i][j],L[i+1][j],f));M.boule(p,.031-.002*k,{code:k%2?6:9,chaine:6,n:8})}yield}moustachue(M,1.1);yield})}},
 jumelles:{nom:'Deux tresses',*faire(M){naissant(M,{d:.85});yield;yield* enBarbe(M,function*(){yield* fournie(M,{long:.03,l:.064,n:15});yield;for(const f of [-1,1]){const L=[P(f*13,-.2,.262),P(f*16,-.32,.38),P(f*18,-.43,.375),P(f*18,-.54,.365)];if(f<0)M.chaine(6,[[0,-.235,-.33],[0,-.31,-.36],[0,-.39,-.365],[0,-.47,-.36],[0,-.54,-.355]]);M.natte(L,.044,{tours:7,chaine:6,serre:.45,pas:3,K:5});M.anneau(L[3],[0,-1,0],.027,.009,{haut:1.8,chaine:6});yield}moustachue(M,1.1);yield})}},
 fleuve:{nom:'Barbe fleuve',*faire(M){naissant(M,{d:.85});yield;yield* enBarbe(M,function*(){yield* fournie(M,{long:.44,l:.078,ondes:.02,serre:.16,vol:.042,n:16,forme:h=>1-ease((abs(h)-22)/52)});yield;moustachue(M,1.1);yield;bacchante(M,[[.028,-.1,.014],[.07,-.114,.034],[.106,-.158,-.288],[.121,-.228,-.33],[.112,-.32,-.362],[.094,-.42,-.372]],.03,{n:14,chaine:6,pointe:2.2,K:6});yield})}},
 broussaille:{nom:'En broussaille',*faire(M){naissant(M,{d:.9});yield;yield* enBarbe(M,function*(){yield* fournie(M,{long:.12,l:.064,desordre:.9,vol:.046,pointe:1.5,n:13,de:92,rangs:3,creux:.35});yield;bacchante(M,[[.003,-.086,.012],[.046,-.104,.032],[.1,-.13,.036],[.15,-.15,.03]],.036);yield;bacchante(M,[[.012,-.096,.02],[.05,-.12,.034],[.086,-.156,.026]],.026);yield})}}
 })
 // ---- Parures ------------------------------------------------------------------------------------------
 // Elles se posent sur n'importe quelle coupe. Ce qui fait le tour de la tête écrase les cheveux dessous ; ce qui pend a son propre élan.
 const tour9=(h,av=36,ar=4)=>mix(av,ar,(1-cos(h*deg9))/2),rases9=new Set(['nu','chauve','tonsure','ras','eclair','vagues']),libre=(M,L=[4,2,5,1,3])=>L.find(c=>!M.chaines[c])??null
 const serrer=(M,l,k,av,ar)=>{const [m0,m1]=M.masse13||[0,0];for(let i=0;i<M.cheveux;i++){const b=i*4,code=i>=m0&&i<m1?0:M.Q[b+3]; // masse13 : ce qui est sous les boucles se serre comme des cheveux, sans bouffer
  if(code===2||code>5&&code<10)continue;const a=i*3,[h,e,d]=M.vers([M.P[a],M.P[a+1],M.P[a+2]]),s=abs(e/deg9-tour9(h/deg9,av,ar))*.0052-l,bas=code===4&&e/deg9<tour9(h/deg9,av,ar);if(s>.14&&code!==4)continue;const f=bas?0:ease(s/.12),r=M.relief.rayon(h,e),m=min(r+k-.007+max(0,s)*(bas?.12:1.5),r+(d-r)*mix(min(1,(k-.008)/.085),1,f)),O=M.relief.O,gonfle=code===4&&!bas&&s>0?.085*ease(s/.075)*(1-ease((s-.1)/.32)):0,n=min(d,m)+gonfle; // un crépu serré par un lien bouffe au-dessus
  if(abs(n-d)>1e-5)for(let q=0;q<3;q++)M.P[a+q]=O[q]+(M.P[a+q]-O[q])*n/d;M.V[b+2]*=f;M.V[b+3]*=f;if(hypot(M.H[b],M.H[b+1],M.H[b+2])<.07)for(let q=0;q<3;q++)M.H[b+q]*=f}}
 // Un ruban plat tout autour de la tête, aux bords rentrés.
 const ceindre=(M,l,k,{av,ar,n=46,code=7,plis=.0025}={})=>{const F=M.fin,T9=F?[[-1,-.013],[-.86,.001],[-.3,.007],[.3,.008],[.86,.002],[1,-.013]]:[[-1,-.01],[0,.007],[1,-.01]],K=T9.length,first=M.n,a0=M.code;n=F?n:20;M.code=code;M.num=.5
  for(let i=0;i<=n;i++){const h=360*i/n-180,e=tour9(h,av,ar),at=(g,j)=>M.peau(g,tour9(g,av,ar)+T9[j][0]*l/.0052,k+T9[j][1]+plis*sin(g*.19+j*1.7)*(abs(T9[j][0])<.95?1:0));for(let j=0;j<K;j++){const p=at(h,j),q=at(h+4,j),N=dir9(M.dehors(p)),w=T9[j][0];M.sommet(p,[N[0],N[1]+w*abs(w)*.9,N[2]],dir9(plus(q,p,-1)),i/n*22,w,1-.35*w**6,[0,0,0,0],null)}}
  for(let i=0;i<n;i++)for(let j=0;j<K-1;j++){const A=first+i*K+j;M.tri(A,A+1,A+K);M.tri(A+1,A+K+1,A+K)}M.code=a0}
 // Deux bouts d'étoffe ou de cuir qui pendent d'un nœud. L : [décalage, longueur, largeur].
 const pendants=(M,h,e,k,L,o={})=>{const c=M.peau(h,e,k),N=dir9(M.dehors(c)),ch=o.chaine===undefined?libre(M,h>0?[4,5,2,3,1]:[2,1,4,3,5]):o.chaine,bas=(dh,y)=>pend(h+dh,y,.05,hypot(c[0],c[2])+.02),y0=c[1],lg=max(...L.map(q=>q[1])),axe=u=>u<.2?plus(c,N,.03*u/.2):bas(0,y0-lg*(u-.2)/.8);if(ch!==null)M.chaine(ch,[0,.25,.5,.75,1].map(axe));for(const [dh,g,l] of L)M.meche([plus(c,N,.006),plus(plus(c,N,.034),[0,-.02,0]),bas(dh*.6,y0-g*.5),bas(dh,y0-g)],l,{n:7,ferme:true,e:o.e||.22,ecart:-9,bout:'coupe',code:7,chaine:ch,large:o.large||(u=>.62+.5*u),souple:1.5,defait:()=>[0,0,0,3]});return [c,N,ch,bas,y0]}
 // De fines nattes à la tempe, pour porter perles ou anneaux. Rend leurs points, du haut vers le bas.
 const tempes=(M,f,g,y,fn)=>{const L=[M.epi(f*g,.74,.02),M.epi(f*(g+6),.97,.056),P(f*(g+4),-.03,.336),P(f*(g+2),mix(-.05,y,.5),.342),pend(f*(g-6),y,.05,.33)],c=M.chaines[f<0?1:5]?f<0?1:5:(M.chaine(f<0?1:5,L),f<0?1:5);M.code=0;M.natte(L,.021,{tours:6,chaine:c,serre:.25,pas:3,K:4,bout:false});M.meche([L[4],plus(L[4],[0,-.03,-.004]),plus(L[4],[f*.004,-.065,0])],.017,{n:4,ferme:true,e:.9,K:5,ecart:-9,chaine:c,racine:.8});fn(u=>{const x=u*4,i=min(3,Math.floor(x));return [0,1,2].map(j=>mix(L[i][j],L[i+1][j],x-i))},c)}
 // Un anneau qui serre une queue ou une natte à la hauteur t de sa chaîne : on mesure ce qu'il doit tenir, et on l'étrangle.
 const cercler=(M,c,t,serre=.8,ep=.01)=>{const R9=M.chaines[c],i=min(3,Math.floor(t)),A=R9[i],B=R9[i+1],o=[0,1,2].map(j=>mix(A[j],B[j],t-i)),ax=dir9(plus(B,A,-1));let r=0;const pr=[];for(let q=0;q<M.cheveux;q++){if(M.V[q*4]!==c)continue;const d=plus([M.P[q*3],M.P[q*3+1],M.P[q*3+2]],o,-1),s=d[0]*ax[0]+d[1]*ax[1]+d[2]*ax[2];if(abs(s)>.06)continue;const n=hypot(d[0]-ax[0]*s,d[1]-ax[1]*s,d[2]-ax[2]*s);if(n>.15)continue;pr.push([q,s,n]);if(abs(s)<.022)r=max(r,n)}if(r<.008)return;const R0=max(.02,r*serre);for(const [q,s,n] of pr){const m=R0-.004+max(0,abs(s)-.014)*1.5;if(n>m)for(let j=0;j<3;j++){const x=M.P[q*3+j]-o[j]-ax[j]*s;M.P[q*3+j]=o[j]+ax[j]*s+x*m/n}}M.anneau(o,ax,R0+.002,ep,{haut:1.9,chaine:c,n:12})}
 const queues9={natte:[3],tresses:[1,5],queue:[3],queueHaute:[3],catogan:[3],couettes:[1,5],cosaque:[1]}
 // Une feuille : quatre côtés, une nervure en creux.
 const feuille=(M,c,N,d,L,l,code)=>{const a0=M.code,b=dir9([d[1]*N[2]-d[2]*N[1],d[2]*N[0]-d[0]*N[2],d[0]*N[1]-d[1]*N[0]]),o=M.n;M.code=code;M.num=M.r();const S=(p,n,u,x)=>M.sommet(p,n,d,u,x,.75+.25*u,[0,0,0,0],null);S(c,N,0,0);S(plus(plus(plus(c,d,L*.45),b,l),N,L*.16),plus(N,b,.5),.5,1);S(plus(plus(c,d,L*.5),N,L*.07),N,.5,0);S(plus(plus(plus(c,d,L*.45),b,-l),N,L*.16),plus(N,b,-.5),.5,-1);S(plus(plus(c,d,L),N,L*.2),plus(N,d,.4),1,0);M.tri(o,o+1,o+2);M.tri(o,o+2,o+3);M.tri(o+1,o+4,o+2);M.tri(o+2,o+4,o+3);M.code=a0}
 Object.assign(postiches10,{
 non:{nom:'Aucune',faire(){}},
 bandeau:{nom:'Bandeau',teinte:0xa82a2a,faire(M){const k=M.cheveux&&!M.ras9?.034:.016;serrer(M,.034,k);ceindre(M,.034,k);const h=154,e=tour9(h);pendants(M,h,e,k+.008,[[-7,.2,.026],[9,.26,.028]]);M.boule(M.peau(h,e,k+.016),.026,{code:7,n:8,ry:.03,rz:.026})}},
 cordon:{nom:'Cordon',teinte:0x6a4026,faire(M){const k=M.ras9?.012:.03,n=M.fin?66:30;serrer(M,.008,k);for(const s of [0,PI]){const L=[];for(let i=0;i<=n;i++){const h=360*i/n-180,a=i/n*tau*11+s;L.push(M.peau(h,tour9(h)+1.35*sin(a),k+.006*cos(a)))}M.tube(L,.0082,{K:5,code:7,boucle:true,face:p=>M.dehors(p)})}
  const f=M.peau(0,tour9(0),k+.006),N=dir9(M.dehors(f));M.boule(f,.021,{code:6,n:10,rz:.012,ry:.021});M.boule(plus(f,N,.008),.009,{code:9,n:7});const [c,,ch,bas,y0]=pendants(M,-84,tour9(-84),k+.006,[[-4,.2,.0062],[4,.25,.0062]],{e:.9,large:()=>1,chaine:M.chaines[1]?1:undefined});M.boule(plus(c,dir9(M.dehors(c)),.006),.016,{code:7,n:7});for(const [dh,g] of [[-4,.2],[4,.25]])for(let i=0;i<3;i++)M.boule(bas(dh,y0-g+.012+i*.029),.0145-.001*i,{code:i%2?6:9,n:7,chaine:ch})}},
 perles:{nom:'Perles',teinte:0x7a5a3a,faire(M){if(M.ras9){const k=.014,n=30;for(let i=0;i<n;i++){const h=i*360/n;M.boule(M.peau(h,tour9(h),k),i%5?.0145:.02,{code:i%5?9:6,n:7})}return}for(const [f,g,y] of [[-1,54,-.2],[-1,72,-.25],[1,60,-.22]])tempes(M,f,g,y,(at,c)=>{for(let i=0;i<4;i++)M.boule(at(.98-i*.115),.0205-.0012*i,{code:i%2?6:9,n:7,chaine:c})})}},
 plume:{nom:'Plume',teinte:0x3a6fb0,faire(M){const k=M.ras9?.014:.045,c=M.peau(106,12,k),une=(L,l)=>{const Q=L.map(q=>plus(c,q));M.meche(Q,l,{n:14,ferme:true,e:.13,ecart:-9,code:8,face:()=>[1,.12,.25],large:u=>(.16+.84*ease((u-.1)/.22))*(1-max(0,(u-.55)/.45)**2.2)**.6*(1-.2*(sin(u*47)>.55?1:0)),bout:'pointe',racine:1,souple:1.6,defait:(u)=>[.02*u,-.05*u*u,.02*u,1]});M.tube(M.chemin(Q,M.fin?9:4,-9).map(p=>[p[0]+.004,p[1],p[2]]),u=>.0052*(1-.75*u),{K:4,code:9})}
  une([[0,-.05,-.02],[.04,.1,.015],[.07,.26,.075],[.05,.42,.2]],.052);une([[.006,-.05,-.01],[.045,.05,.06],[.075,.15,.16],[.07,.22,.29]],.041);const N=dir9(M.dehors(c));for(let i=0;i<3;i++)M.anneau(plus(c,[.004,-.018+i*.013,-.006+i*.006]),[0,1,.4],.017,.0062,{code:i===1?6:7,n:9,K:4})}},
 anneaux:{nom:'Anneaux',teinte:0x7a5a3a,faire(M,v){const Q=queues9[v.coupe];if(M.ras9){ceindre(M,.013,.012,{code:6,plis:0});return}if(Q){for(const c of Q)for(const t of v.coupe==='catogan'?[1.7]:[1,2,3])cercler(M,c,t,v.coupe==='natte'||v.coupe==='tresses'?.86:.62,.0105);return}for(const [f,g,y] of [[-1,56,-.22],[1,56,-.22],[-1,74,-.26]])tempes(M,f,g,y,(at,c)=>{for(const u of [.36,.62,.88]){const p=at(u),q=at(u+.05);M.anneau(p,plus(q,p,-1),.0225-.003*u,.0072,{haut:2,chaine:c,n:9,K:4})}})}},
 fleurs:{nom:'Fleurs',teinte:0xe8a0b8,faire(M){const k=M.ras9?.014:.036,F=M.fin,n=11;serrer(M,.02,k);for(let i=0;i<n;i++){const h=mix(-128,128,i/(n-1)),e=tour9(h)+3*(i%2),c=M.peau(h,e,k+.008),N=dir9(M.dehors(c)),S=dir9([-N[2],0,N[0]]),U=[N[1]*S[2]-N[2]*S[1],N[2]*S[0]-N[0]*S[2],N[0]*S[1]-N[1]*S[0]],r=i%2?.034:.044;for(let q=0;q<5;q++){const a=q/5*tau+i,d=[0,1,2].map(j=>S[j]*cos(a)+U[j]*sin(a));feuille(M,plus(c,N,.004),N,d,r,r*.56,7)}M.boule(plus(c,N,.012),r*.27,{code:6,n:6});if(F)for(const s of [-1,1]){const d=dir9(plus(S,U,s*.5));feuille(M,plus(c,d,r*.5),N,[d[0]*s,d[1]*s,d[2]*s],.05,.013,11)}}}},
 laurier:{nom:'Laurier',teinte:0x5a8a3a,faire(M){const k=M.ras9?.014:.036,n=M.fin?15:9;serrer(M,.02,k);for(const f of [-1,1])for(let i=0;i<n;i++){const h=f*mix(172,12,i/(n-1)),e=tour9(h)+1,c=M.peau(h,e,k+.004),N=dir9(M.dehors(c)),t=dir9(plus(M.peau(h-f*4,tour9(h-f*4)+1,k+.004),c,-1));for(const s of [-1,1])feuille(M,c,plus(N,[0,s*.25,0]),dir9(plus(t,[0,1,0],s*.62)),.082,.0185,6)}M.boule(M.peau(180,tour9(180),k+.01),.022,{code:6,n:8})}}
 })
 // ---- Ce qui sort du heaume --------------------------------------------------------------------------------
 // Rien ne traverse le métal : ces mèches naissent dans la coque, passent sous son bord et tombent sur la cape ou le plastron. Une coupe qui n'est pas
 // nommée ici reste rentrée. Les heaumes s'arrêtent vers -.32 et à .35 du milieu : jusque-là, on reste dedans ; un bord plus bas se contourne plus bas (v.bord).
 let creux9=[0,0];const plusBas=(h,y)=>y-(abs(((h+540)%360)-180)>90?creux9[0]:creux9[1])*clamp(1-(-.36-y)/.4),bord9=(h,y,r)=>P(h,plusBas(h,y),r),sous=(h,y,e,m)=>pend(h,plusBas(h,y),e,m),dessous=h=>[P(h,-.2,.24),bord9(h,-.35,.325)]
 const nappe=(M,y,{l=.062,n=9,ondes=.012,de=136,a=224,serre=.8}={})=>{const vers=(h,k)=>180+(h-180)*mix(1,serre,k);for(const [c,h] of [[2,214],[3,180],[4,146]])M.chaine(c,[P(h,-.3,.31),...[.25,.5,.75,1].map(k=>sous(vers(h,k),mix(-.33,y,k),.06,.36))]);for(let i=0;i<n;i++){const h=mix(de,a,i/(n-1)),q=.012*(i%2),b=y+.05*sin(i*2.3);M.meche(onde([...dessous(h),sous(vers(h,.35),mix(-.36,b,.33),.055+q,.36),sous(vers(h,.7),mix(-.36,b,.66),.06+q,.36),sous(vers(h,1),b,.055+q,.36)],ondes,i),l,{n:11,ferme:true,e:.42,chaine:h<163?4:h>197?2:3,vol:.12,racine:.7,pointe:2.4,fil:.7,ecart:-9})}}
 const pendue=(M,c,h,y,r9,o)=>{const L=[...dessous(h),sous(h,-.47,r9+.02,.36),sous(h-2,mix(-.47,y,.4),r9+.025,.36),sous(h+2,mix(-.47,y,.75),r9+.02,.36),sous(h,y,r9+.012,.36)];M.chaine(c,[P(h,-.32,.32),...L.slice(2)]);return L}
 const lien=(M,L,c,r9,ep=.011)=>{const n=L.length-1;M.anneau(L[n],plus(L[n],L[n-1],-1),r9,ep,{code:7,haut:1.8,chaine:c})}
 const queue9=(M,c,h,y,r9)=>{const L=pendue(M,c,h,y,r9);gerbe(M,L,u=>.018+r9*ease((u-.14)/.24)*sin(PI*min(1,u*.9+.16))**.8*(1-.3*u),{n:8,chaine:c,seg:10,eclate:.7,tourne:.7})}
 const sorties9={
 natte(M){const L=pendue(M,3,180,-.9,.062);M.natte(L,.062,{tours:11,chaine:3,serre:.42,pas:3});lien(M,L,3,.033)},
 tresses(M){for(const [c,h] of [[2,212],[4,148]]){const L=pendue(M,c,h,-.78,.05);M.natte(L,.05,{tours:9,chaine:c,serre:.4,pas:3});lien(M,L,c,.029,.009)}},
 queue(M){queue9(M,3,180,-.86,.09)},queueHaute(M){queue9(M,3,180,-.86,.08)},catogan(M){queue9(M,3,180,-.6,.055)},couettes(M){for(const [c,h] of [[2,216],[4,144]])queue9(M,c,h,-.66,.06)},
 long(M){nappe(M,-.76)},ondule(M){nappe(M,-.6,{ondes:.036,l:.07})},criniere(M){nappe(M,-.68,{l:.084,ondes:.02,serre:.86})},vent(M){nappe(M,-.64,{ondes:.02})},mulet(M){nappe(M,-.54,{n:7,de:140,a:220})},arriere(M){nappe(M,-.5,{n:5,de:152,a:208,l:.055})},mirase(M){nappe(M,-.66,{n:6,de:172,a:226})},
 locks(M){for(const [c,h] of [[2,214],[3,180],[4,146]])M.chaine(c,[P(h,-.3,.31),...[.25,.5,.75,1].map(k=>sous(180+(h-180)*(1-.2*k),mix(-.33,-.68,k),.06,.36))]);for(let i=0;i<11;i++){const h=mix(134,226,i/10),y=-.62-.09*((i*5)%7)/7,q=.018*(i%2);M.meche([...dessous(h),sous(180+(h-180)*.9,-.48,.045+q,.36),sous(180+(h-180)*.8,y,.05+q,.36)],.028,{n:10,ferme:true,e:1,bout:'rond',code:10,motif:15,chaine:h<163?4:h>197?2:3,ecart:-9,racine:.9,large:u=>(1+.12*sin(u*31+i))*sqrt(max(0,1-max(0,(u-.93)/.07)**2))})}},
 plaquees(M){M.chaine(3,[P(180,-.3,.31),...[.25,.5,.75,1].map(k=>sous(180,mix(-.33,-.6,k),.06,.36))]);for(let i=0;i<5;i++){const h=150+i*15,y=-.52-.05*(i%2);M.meche([...dessous(h),sous(h,-.45,.05,.36),sous(h,y,.05,.36)],.026,{n:9,ferme:true,e:.9,bout:'rond',code:5,motif:9,chaine:3,ecart:-9,large:u=>(1-.35*u)*sqrt(max(0,1-max(0,(u-.93)/.07)**2))});const p=sous(h,y,.05,.36);M.boule([p[0],p[1]+.012,p[2]],.022,{chaine:3,code:i%2?6:9,n:7})}},
 anglaises(M){for(const [c,h] of [[2,214],[3,180],[4,146]])M.chaine(c,[P(h,-.3,.31),...[.25,.5,.75,1].map(k=>sous(h,mix(-.33,-.62,k),.06,.36))]);for(let i=0;i<7;i++){const h=mix(133,227,i/6),y=-.59-.045*(i%2);anglaise(M,[P(h,-.16,.17),P(h,-.2,.2)],[P(h,-.24,.232),bord9(h,-.345,.318),sous(h,-.45,.05,.36),sous(h,y,.046,.36)],.031,{l:.046,tours:(-y-.24)/.1,sens:h>180?1:-1,chaine:h<163?4:h>197?2:3,ecart:-9})}}
 }
 // Les longues barbes passent devant, sous la mentonnière.
 const devant=(M,y,n,l,o={})=>{M.chaine(6,[P(0,-.3,.3),...[.25,.5,.75,1].map(k=>sous(0,mix(-.35,y,k),.05,.36))]);for(let i=0;i<n;i++){const u=n>1?-1+2*i/(n-1):0,h=u*(o.large||34),b=mix(y,-.42,abs(u)**1.6*(o.rond??.7)),v=o.fourche?(u<0?-1:1)*o.fourche:h*(1-(o.serre||.3)),q=.012*(i%2);M.meche(onde([P(h*.8,-.22,.22),bord9(h,-.36,.33),sous(mix(h,v,.4),mix(-.38,b,.4),.045+q,.36),sous(mix(h,v,.8),mix(-.38,b,.75),.05+q,.36),sous(v,b,.045+q,.35)],o.ondes||0,i),l,{n:9,ferme:true,e:.5,chaine:6,vol:.12,racine:.75,pointe:1.9,fil:.72,ecart:-9})}}
 const sortiesB9={
 longue(M){devant(M,-.56,7,.052,{ondes:.01})},fleuve(M){devant(M,-.76,8,.062,{ondes:.018,rond:.55})},pointue(M){devant(M,-.6,6,.048,{serre:.95,rond:.9})},fourchue(M){devant(M,-.58,6,.046,{fourche:15,rond:0})},
 tressee(M){const L=[P(0,-.22,.22),bord9(0,-.36,.335),sous(0,-.47,.06,.36),sous(0,-.6,.06,.36),sous(0,-.7,.05,.35)];M.chaine(6,[P(0,-.32,.31),...L.slice(2,4),sous(0,-.65,.055,.355),L[4]]);M.natte(L,.056,{tours:8,chaine:6,serre:.45,pas:3});M.anneau(L[4],[0,-1,0],.032,.01,{haut:1.8,chaine:6})},
 jumelles(M){M.chaine(6,[P(0,-.32,.31),...[.25,.5,.75,1].map(k=>sous(0,mix(-.36,-.62,k),.05,.36))]);for(const f of [-1,1]){const L=[P(f*16,-.22,.22),bord9(f*17,-.36,.335),sous(f*18,-.48,.055,.36),sous(f*18,-.62,.045,.35)];M.natte(L,.043,{tours:7,chaine:6,serre:.4,pas:3});M.anneau(L[3],[0,-1,0],.027,.009,{haut:1.8,chaine:6})}},
 perlee(M){M.chaine(6,[P(0,-.32,.31),...[.25,.5,.75,1].map(k=>sous(0,mix(-.36,-.58,k),.05,.36))]);for(const [h,y] of [[-20,-.52],[0,-.58],[20,-.52]]){const L=[P(h,-.22,.22),bord9(h,-.36,.335),sous(h,mix(-.38,y,.5),.05,.36),sous(h*.92,y,.045,.35)];M.meche(L,.024,{n:9,ferme:true,e:1,bout:'rond',code:10,motif:12,chaine:6,ecart:-9,large:u=>1-.25*u});for(let k=0;k<3;k++){const x=(.97-k*.1)*3,i=min(2,Math.floor(x));M.boule([0,1,2].map(j=>mix(L[i][j],L[i+1][j],x-i)),.03-.002*k,{code:k%2?6:9,chaine:6,n:8})}}}
 }
 // Ce qui dépasse d'un heaume pour ce visage-là, ou rien.
 Perruque.sort=v=>!!(sorties9[v.coupe]||sortiesB9[v.barbe])
 Perruque.sortir=(C,v,fin=true)=>{if(!Perruque.sort(v))return null;const M=new Perruque(C,fin,5,v.habit==='viking');nord=M.nord;creux9=[max(0,-.33-(v.bord?.dos??0)),max(0,-.33-(v.bord?.face??0))].map(k=>min(k,.2));sorties9[v.coupe]?.(M);M.cheveux=M.n;if(sortiesB9[v.barbe]){M.code=1;sortiesB9[v.barbe](M)}M.poils=M.n;return M}
 // Bâtit une chevelure entière, d'un trait (batir) ou par petits pas (pas). v : {coupe, barbe, parure, habit}.
 Perruque.pas=function*(C,v,fin=true){yield* sonder9(C);const M=new Perruque(C,fin,v.graine||[...(v.coupe||'')].reduce((n,c)=>n*5+c.charCodeAt(0)&255,3),v.nord19||v.habit==='viking'),ici=()=>{nord=M.nord};ici();{const g=coupes9[v.coupe]?.faire(M,v);if(g?.next)for(const _ of g){yield;ici()}}M.cheveux=M.n;yield;ici();M.ras9=rases9.has(v.coupe);{const g=barbes9[v.barbe]?.faire(M,v);if(g?.next)for(const _ of g){yield;ici()}};M.poils=M.n;yield;ici();postiches10[v.parure]?.faire(M,v);return M}
 Perruque.batir=(C,v,fin=true)=>dun9(Perruque.pas(C,v,fin))
}
//@@ minois.js
'use strict'
// Les minois. La tête d'un habitant est celle d'un chevalier : même crâne moulé (tetes.js), mêmes yeux, mêmes paupières et même bouche (mines.js), mêmes mèches
// sculptées (coiffures.js). Tout est versé dans la maille de son corps (modele.js) : une matière, un appel de dessin par habitant, comme avant.
// La matière reconnaît chaque point à son genre et lui rend la lumière de la peau, de l'œil ou du cheveu :
//   0 étoffe et le reste   1 peau   2 œil   3 cheveu   4 paupière   5 bouche   6 cil   7 crépu   8 torsade
// Ce qui bouge dans le visage est écrit dans les points : où va la paupière quand elle se ferme, où va la lèvre quand il parle (uVif19 : clin, parole, regard).
const minois19=(()=>{
 const {round,floor}=Math,F={on:true,k:1.24,bas:.05,traits:{},patrons:{},parures:{},faits:0},moules=new Map(),masques=new Map(),crins=new Map()
 const garde=(m,k,v,n)=>{m.delete(k);m.set(k,v);while(m.size>n)m.delete(m.keys().next().value);return v}
 const neuf={tete:'ronde',joues:0,menton:0,machoire:0,oreilles:'rondes',nez:'bouton',nezT:0,oeil:'ronds',oeilT:0,oeilX:0,oeilY:0,oeilR:0,cils:'courts',sourcil:'naturels',sourcilT:0,sourcilY:0,bouche:'simple',boucles:'non',coupe:'court',barbe:'non',parure:'non',humeur:'calme',fard:1}
 const parle={m:.034,lh:.0085,lb:.006,la:-.06} // la bouche grande ouverte ; la parole en prend une part
 const FIN=.62,LOIN=.3 // finesse de la peau : de près, dans la rue. De près, la mine a toute sa finesse ; dans la rue, ni dents ni langue.
 F.est=o=>F.on&&!!F.traits[o.id]
 // Les choix d'un habitant, réunis à ses teintes. Un patron sert à plusieurs : la même forme ne se moule qu'une fois.
 F.visage=o=>{const q={...F.patrons[F.traits[o.id]?.patron]||{},...F.traits[o.id]},c=q.cheveux??o.hair??hairs[0];return {...neuf,...q,peau:q.peau??o.skin??skins[0],cheveux:c,yeux:q.yeux??o.iris??0x7a4a2a,sourcilC:q.sourcilC??o.brow??mixColor(c,0x140c0a,.3),poilC:q.poilC??o.beardColor??null}}
 // ---- Ce qui se moule ---------------------------------------------------------------------------------
 function* mouler(v,fin){
  const cle=tetes.gabarit(v).cle+'|'+fin;let b=moules.get(cle);if(b)return garde(moules,cle,b,26)
  const r=yield* tetes.mouler(v,{fin}),M=r.M,n=M.n,my=min(-.14,r.g.np[0]-.076);b={cle,r,n,P:Float32Array.from(M.P),N:Float32Array.from(M.N),Q:Float32Array.from(M.Q),K:Float32Array.from(M.K),I:Uint16Array.from(M.I),J:new Float32Array(n),my};r.M=null
  for(let i=0;i<n;i++)b.J[i]=mines.suitMachoire(b.P[i*3],b.P[i*3+1],b.P[i*3+2],my);F.faits++;return garde(moules,cle,b,26)
 }
 // Paupières, cils, sourcils, lèvres, dents : la mine au repos, puis les deux autres places de chaque point, yeux clos et bouche ouverte.
 function* grimer(v,b,fin0){
  const fin=fin0>LOIN?1:fin0
  const cle=[b.cle,v.oeil,v.oeilT,v.oeilR,v.humeur,v.sourcil,v.sourcilT,v.sourcilY,v.bouche,v.cils].join('|');let q=masques.get(cle);if(q)return garde(masques,cle,q,26)
  const m=new mines.Masque(b.r,v,{fin}),A=m.A,e={...mines.humeur('calme'),...mines.humeurs[v.humeur]};m.bordPeau(1);yield;m.bordPeau(-1);yield;m.poser(e);const n=A.n,prend=()=>A.P.slice(0,n*3),I=[];for(let i=0;i<A.I.length;i+=3){const g=round(A.Q[A.I[i]*4]);if(fin>.7||g!==2&&g!==3)I.push(A.I[i],A.I[i+1],A.I[i+2])}
  q={n,P:prend(),N:A.N.slice(0,n*3),Q:A.Q.slice(0,n*4),K:A.K.slice(0,n*3),I:Uint16Array.from(I),trou:m.trou.slice(),ouvert:m.ouvert.map(x=>x.slice()),ir:m.o.iris/mines.re,my:m.my};yield
  m.poser({...e,pg:1,pd:1});q.clos=prend();m.poser({...e,...parle});q.dit=prend();q.trou2=m.trou.slice();return garde(masques,cle,q,26)
 }
 // Ce que prend le corps d'un habitant sous sa tête, en unités de tête : rayon par azimut (de 20 en 20) et par hauteur, comme habit9 (coiffures.js) pour les armures. ample : un col ou une pèlerine en plus.
 const buste=(ample=0)=>[[0,0,0,0,0,0,0,0,0,0],[.10,.10,.10,.10,.10,.10,.10,.10,.10,.10],[.11,.11,.11,.12,.12,.12,.12,.12,.12,.12],[.13,.13,.14,.15,.16,.16,.15,.14,.13,.13],[.15,.16,.18,.21,.23,.23,.21,.18,.16,.15],[.17,.18,.21,.25,.28,.28,.25,.20,.17,.16],[.18,.19,.22,.29,.32,.32,.29,.22,.18,.17],[.18,.19,.22,.30,.34,.34,.30,.21,.18,.17],[.19,.20,.24,.31,.35,.35,.31,.24,.20,.19],[.22,.23,.26,.31,.34,.34,.31,.27,.24,.23]].map((L,i)=>L.map(x=>i?x+ample*(i<3?.5:1):0))
 function* coiffer(v,C,fin){
  const cle=[C.cle,v.coupe,v.barbe,v.parure,v.ample||0,v.graine||0,fin].join('|');let q=crins.get(cle);if(q)return garde(crins,cle,q,30)
  const g=Perruque.pas(C,{coupe:v.coupe,barbe:v.barbe,parure:v.parure,graine:v.graine,nord19:buste(v.ample||0)},fin);let r;while(!(r=g.next()).done)yield;const M=r.value,n=M.n
  q={n,I:M.idx,poils:M.poils,cheveux:M.cheveux};for(const k of ['P','N'])q[k]=M[k].slice(0,n*3);for(const k of ['F','Q'])q[k]=M[k].slice(0,n*4);F.faits++;return garde(crins,cle,q,30)
 }
 // ---- Verser dans la maille du corps ---------------------------------------------------------------------
 const marque=(M,k,g,creux,x,y)=>{const e=k*4;M.G[k]=g;M.E[e]=x;M.E[e+1]=y;M.E[e+2]=0;M.E[e+3]=clamp(creux*.5)}
 const triangles=(M,a,I)=>{const L=M.idx;for(let i=0;i<I.length;i++)L.push(a+I[i])}
 const EC=.32,EX=.08 // l'étendue d'un déplacement écrit dans un point : hauteur et profondeur, puis travers
 function teintes(v){const pe=lin7(v.peau),sa=lin7(teint.sangDe(v.peau)),le=lin7(v.levres??teint.levreDe(v.peau));return {pe,sa,le,leA:v.levres!=null?.92:.9,po:lin7(v.sourcilC),ir:lin7(v.yeux).map(sqrt),fard:v.fard}}
 // La couleur d'un point de peau : le sang affleure, les creux se teintent.
 const chair=(M,T9,rouge,creux,k0,k1,k2)=>{const r=min(1,rouge*.5*T9.fard),w=max(0,creux)**.9;M.r=mix(T9.pe[0],T9.sa[0],r)*k0*mix(.72,1,w);M.g=mix(T9.pe[1],T9.sa[1],r)*k1*mix(.54,1,w);M.b=mix(T9.pe[2],T9.sa[2],r)*k2*mix(.49,1,w)}
 function verserPeau(M,T9,b){
  const a=M.n,{n,P,N,Q,K,J}=b,s=M.s;for(let i=0;i<n;i++){const j=i*3,c=i*4,x=P[j],y=P[j+1],z=P[j+2],bijou=Q[c]>5.5
   if(bijou){M.r=K[j];M.g=K[j+1];M.b=K[j+2]}else chair(M,T9,Q[c+2],Q[c+1],K[j],K[j+1],K[j+2])
   const k=M.vert(x,y+Y7,z,N[j],N[j+1],N[j+2],0,0,0);if(bijou){M.G[k]=0;M.E[k*4+2]=.6;continue}
   const d=J[i]*parle.m*s;marque(M,k,1,Q[c+1],.5-d/EC,.5+.3*d/EC);const av=z<-.08,e=k*3;M.D3[e]=clamp((x+.32)/.64);M.D3[e+1]=clamp((y+.34)/.64);M.D3[e+2]=av?1:0;M.D2[e]=M.D2[e+1]=M.D2[e+2]=0}
  triangles(M,a,b.I)
 }

 function verserMine(M,T9,q,os){
  const {n,P,N,Q,K,clos,dit}=q,s=M.s,lie=M.lie,a=M.n;os('sourcils');const leve=M.lie;M.lie=lie
  for(let i=0;i<n;i++){
   const j=i*3,c=i*4,g=round(Q[c]),x=P[j],y=P[j+1],z=P[j+2],cr=Q[c+1];let k0=K[j],k1=K[j+1],k2=K[j+2],G=0,D=null
   if(g===0){chair(M,T9,Q[c+2],cr,k0,k1,k2);G=4;D=clos}
   else if(g===1){M.r=M.g=M.b=1;if(!layered){const d=hypot(k0,k1),w=d<q.ir*.45?.02:-1;if(w>0)M.r=M.g=M.b=w;else if(d<q.ir){M.r=T9.ir[0]**2;M.g=T9.ir[1]**2;M.b=T9.ir[2]**2}}G=2}
   else if(g===2||g===3){const w=g===3?.45+.55*cr:1;M.r=k0*w;M.g=k1*w;M.b=k2*w;G=5;D=dit}
   else if(g===4){M.r=T9.po[0]*k0;M.g=T9.po[1]*k0;M.b=T9.po[2]*k0}
   else if(g===5){chair(M,T9,Q[c+2],cr,1,1,1);const w=k0*T9.leA;M.r=mix(M.r,T9.le[0],w)*(1-(1-k2)*.86);M.g=mix(M.g,T9.le[1],w)*(1-(1-k2)*.97);M.b=mix(M.b,T9.le[2],w)*(1-(1-k2)*.97);G=5;D=dit}
   else{M.r=k0;M.g=k1;M.b=k2;G=6;D=clos}
   M.lie=g===4?leve:lie;const k=M.vert(x,y+Y7,z,N[j],N[j+1],N[j+2],0,0,0),d=k*3
   if(G===2){marque(M,k,2,1,k0*.5+.5,k1*.5+.5);M.D2[d]=k2>0?1:0;M.D2[d+1]=q.ir;M.D2[d+2]=.5+.5*q.ouvert[k2>0?0:1][0]/mines.re;M.D3[d]=T9.ir[0];M.D3[d+1]=T9.ir[1];M.D3[d+2]=T9.ir[2]}
   else if(D){marque(M,k,G,cr,.5+(D[j+1]-y)*s/EC,.5+(D[j+2]-z)*s/EC);M.D3[d]=.5+(D[j]-x)*s/EX;M.D3[d+1]=M.D3[d+2]=0;M.D2[d]=M.D2[d+1]=M.D2[d+2]=0}
  }
  triangles(M,a,q.I);M.lie=lie
 }
 // Cheveux, barbe et parure. Une racine sombre, une pointe claire ; la natte et les longues mèches descendent sur le buste.
 function verserCrin(M,v,T9,q,b){
  const {n,P,N,F:F9,Q}=q,L=teintesCrin9(v),part=v.meches!=null?.34+.3*(v.partMeches||0):0,a=M.n,s=M.s,tete=M.lie,g=b.r.g,f=b.r.f,ras=new Uint8Array(n);longs5(M);const pend=M.lie;M.lie=tete
  for(let i=0;i<n;i++){
   const j=i*3,c=i*4,code=round(Q[c+3]),u=F9[c+3],om=Q[c+2],num=Q[c+1],id=num-floor(num);let x=P[j],y=P[j+1],z=P[j+2],G=3,cr=om,o=null,w9=null
   if(code===2||code===3){ // le poil ras : même pente et même ombre que la peau ; là où il s'éclaircit, il rentre dessous et son bord ne se voit pas
    const D=clamp(Q[c]),al=.985*D*D*(3-2*D);w9=tetes.pente(f,x,y,z);const pose=f(x,y,z),cache9=pose+.004*(1-ease(D/.16)),e=tetes.etat(g,f,[x-w9[0]*pose,y-w9[1]*pose,z-w9[2]*pose,...w9]);x-=w9[0]*cache9*(D<.16?1:0);y-=w9[1]*cache9*(D<.16?1:0);z-=w9[2]*cache9*(D<.16?1:0);chair(M,T9,e[1],e[0],1,1,1);const A=L[code===2?0:4],B=L[code===2?1:4];M.r=mix(M.r,mix(A.r,B.r,.25)*om,al);M.g=mix(M.g,mix(A.g,B.g,.25)*om,al);M.b=mix(M.b,mix(A.b,B.b,.25)*om,al);if(D<.05)ras[i]=1;G=1;cr=e[0]
   }else if(code>5&&code<10||code===11){o=code===6?L[6]:code===9?L[9]:code===8?null:code===11?L[3]:L[7];if(!o){const w=ease((u-.55)/.4);M.r=mix(L[7].r,L[1].r,w);M.g=mix(L[7].g,L[1].g,w);M.b=mix(L[7].b,L[1].b,w)}else{const w=code===11?.55+.45*u:.5+.5*om;M.r=o.r*w;M.g=o.g*w;M.b=o.b*w}G=0}
   else{
    const poil=code===1,w=ease((u-.05)/.9),A=L[poil?4:0],B=L[poil?5:1];let r=mix(A.r,B.r,w),e=mix(A.g,B.g,w),d=mix(A.b,B.b,w);if(!poil&&id*97%1<part){const m=mix(.72,1,w);r=L[2].r*m;e=L[2].g*m;d=L[2].b*m}
    const t9=1-.34*ease((.2126*r+.7152*e+.0722*d-.4)/.5);M.r=r*t9;M.g=e*t9;M.b=d*t9;G=code===4?7:code===5||code===10?8:3
    if(poil&&v.trempe){const w=abs(x)<.12?0:max(ease((abs(x)-.150)/.016),ease((y+.078)/.02)),[p,q9,z9]=T9.trempe??=[v.trempe>>16&255,v.trempe>>8&255,v.trempe&255].map(k=>(k/255)**2.2);M.r=mix(M.r,p,w);M.g=mix(M.g,q9,w);M.b=mix(M.b,z9,w)} // les pointes ont traîné dans le pot de couleur
   }
   M.lie=y<-.10&&code!==1&&code!==3&&!(i>=q.cheveux&&i<q.poils)?pend:tete;const k=M.vert(x,y+Y7,z,w9?w9[0]:N[j],w9?w9[1]:N[j+1],w9?w9[2]:N[j+2],0,0,0),d=k*3;M.D2[d]=M.D2[d+1]=M.D2[d+2]=M.D3[d]=M.D3[d+1]=M.D3[d+2]=0
   if(!G){M.G[k]=0;M.E[k*4+2]=code===6?.6:code===9?.5:0;continue}
   const J=y<-.1?mines.suitMachoire(x,y,z,b.my):0
   if(G===1){const m=J*parle.m*s;marque(M,k,1,cr,.5-m/EC,.5+.3*m/EC);continue}
   marque(M,k,G,cr,Q[c]*.5+.5,u);if(G===7){M.D2[d]=(x+.5);M.D2[d+1]=(y+.5);M.D2[d+2]=(z+.5)}else{M.D2[d]=F9[c]*.5+.5;M.D2[d+1]=F9[c+1]*.5+.5;M.D2[d+2]=F9[c+2]*.5+.5}
   M.D3[d]=code===1||i>=q.cheveux&&i<q.poils?J:0;M.D3[d+1]=id;M.D3[d+2]=floor(num)/32
  }
  const I=q.I,T8=M.idx;for(let i=0;i<I.length;i+=3){if(ras[I[i]]&&ras[I[i+1]]&&ras[I[i+2]])continue;T8.push(a+I[i],a+I[i+1],a+I[i+2])}M.lie=tete
 }
 // Sous un couvre-chef, les cheveux se plaquent : au-dessus de son bord (hauteur en degrés, devant, aux côtés, derrière), pas plus de k au-dessus du crâne ; ce qu'il cache tout à fait ne se dessine pas.
 function presser(q,C,{av=30,co=20,ar=4,k=.028,doux=9,cache=true,bande=0}){ // bande : seulement ce qui est à tant de degrés de la ligne, sous un ruban ou une couronne
  const O=C.relief9.O,n=q.n,P=q.P=q.P.slice(),dessous=new Uint8Array(n);for(let i=0;i<n;i++){const j=i*3,x=P[j]-O[0],y=P[j+1]-O[1],z=P[j+2]-O[2],d=hypot(x,y,z)||1e-6,h=atan2(x,-z),e=Math.asin(clamp(y/d,-1,1)),c=cos(h),e0=c*c*(c>0?av:ar)+(1-c*c)*co,w=bande?1-(abs(e*180/PI-e0)-bande)/doux:(e*180/PI-e0)/doux;if(w<=0)continue;const r=C.relief9.rayon(h,e),t9=d-r;if(t9>0){const m=mix(d,r+k*(1-Math.exp(-t9/k)),ease(w))/d;P[j]=O[0]+x*m;P[j+1]=O[1]+y*m;P[j+2]=O[2]+z*m}if(w>1.7&&!bande)dessous[i]=1}
  if(cache&&!bande){const I=[];for(let i=0;i<q.I.length;i+=3)if(!(dessous[q.I[i]]&&dessous[q.I[i+1]]&&dessous[q.I[i+2]]))I.push(q.I[i],q.I[i+1],q.I[i+2]);q.I=I}return q
 }
 // Taches de rousseur, rides : de petites pièces posées sur la peau.
 function details(M,o,v,b){
  if(!M.fin)return;const S=b.r.S,s=v.peau,pose=(x,y,k)=>{const p=S(x,y,k);return [p[0],p[1]+Y7,p[2]]},trait=(L,r,c)=>M.strand(L.map(([x,y])=>pose(x,y,-.0006)),()=>r,c,0,4)
  const n=v.rousseur??o.rousseur;if(n){const r=dice(n),c=mixColor(s,0x8a4420,.48);for(let i=0;i<20;i++){const f=i%2?1:-1,x=f*r(.034,.168),y=-.088+r(-.022,.018)-.10*max(0,abs(x)-.13),p=pose(x,y,.0004),e=r(.0034,.0058);M.ball(p[0],p[1],p[2],e,e,.0016,c,0,4)}}
  if(v.vieux??o.vieux){const c=mixColor(s,0x7a3020,.38);for(const f of [-1,1]){for(const k of [0,1])trait([[f*.176,.012-.022*k],[f*.196,.018-.036*k],[f*.212,.016-.048*k]],.0024,c);trait([[f*.058,-.074],[f*.084,-.108],[f*.088,-.142]],.0026,c)}for(const k of [0,1])trait([[-.07,.176+.026*k],[-.024,.184+.026*k],[.024,.184+.026*k],[.07,.176+.026*k]],.0024,c)}
  for(const [x,y,r,c] of v.taches||[]){const p=pose(x,y,.0016);M.ball(p[0],p[1],p[2],r*1.15,r,.0036,c,0,7);M.ball(p[0]+r*1.2,p[1]-r*.9,p[2]+.001,r*.36,r*.36,.003,c,0,5)} // des gouttes de peinture
  if(v.grain){const [x,y]=v.grain,p=pose(x,y,.001);M.ball(p[0],p[1],p[2],.0082,.0082,.004,0x4a221c,0,6)}
 }
 // La tête entière, par petits pas : os(k) choisit l'os et met à l'échelle (modele.js).
 F.tete=function*(M,o,os){
  const v=F.visage(o),fin=M.fin?FIN:LOIN,T9=teintes(v),b=yield* mouler(v,fin);yield;const q=yield* grimer(v,b,fin);yield;const C=craneDe(v);let h=null
  if(v.sous){const cle=[C.cle,v.coupe,v.barbe,v.parure,v.ample||0,v.graine||0,!!M.fin,JSON.stringify(v.sous)].join('|');h=crins.get(cle)||garde(crins,cle,presser({...(yield* coiffer(v,C,!!M.fin))},C,v.sous),30)}else h=yield* coiffer(v,C,!!M.fin)
  yield;os('tete');verserPeau(M,T9,b);verserMine(M,T9,q,os);yield;os('tete');verserCrin(M,v,T9,h,b);yield;os('tete');details(M,o,v,b);M.minois={trou:q.trou,trou2:q.trou2};F.peau=(x,y,e=0)=>b.r.S.z(x,y)-e;F.ici={b,q,C,v}
 }
 // ---- Ce qui se pose sur cette tête-là : F.ici, la dernière bâtie ------------------------------------------
 // Un point au-dessus du crâne : azimut (0 devant, 90 à sa droite, 180 derrière) et hauteur, en degrés ; k : de combien il s'écarte de la peau.
 const D7=PI/180,sur=(h,e,k=0)=>{const {C}=F.ici,O=C.relief9.O,a=h*D7,b=e*D7,r=C.relief9.rayon(a,b)+k,c=cos(b);return [O[0]+c*sin(a)*r,O[1]+sin(b)*r+Y7,O[2]-c*cos(a)*r]},bordure=(h,av,co,ar)=>{const c=cos(h*D7);return c*c*(c>0?av:ar)+(1-c*c)*co}
 F.sur=sur
 // Un lien qui fait le tour de la tête.
 F.tour=(M,c,{av=38,co=24,ar=6,k=.022,r=.016,plat=1.9,l=9,n=40}={})=>{const N=M.fin?n:16,P=[];for(let i=0;i<=N;i++){const h=360*i/N-180;P.push(sur(h,bordure(h,av,co,ar),k))}M.strand(P,()=>r,c,l,M.fin?7:4,{flat:plat,radial:true,brut:true})}
 // Une couronne de fleurs posée sur les cheveux.
 F.couronne=(M,{n=15,av=36,co=26,ar=16,k=.062,F9=[0xe8483f,0xf6c244,0xffffff,0xb565c9,0xff8a3d,0xf59ab8],g=1}={})=>{const N=M.fin?n:11;for(let i=0;i<N;i++){const h=i*360/N,q=(.050+.013*(i%3))*g,p=sur(h,bordure(h,av,co,ar)+3*(i%2),k);M.at(p[0],p[1],p[2],-h*D7,()=>{for(const s of [-1,1])M.nappe((u,w)=>[s*(.026+.086*w)+(2*u-1)*.026*sin(PI*clamp(w*.9+.08)),.016*w+.018*s,.004-.02*w],M.fin?2:1,M.fin?3:2,i%2?0x5f8f3f:0x7dab49,0,{double:true});const m=M.fin?5:4;for(let j=0;j<m;j++){const e=j*tau/m+i;M.ball(q*.68*sin(e),q*.68*cos(e),-.018,q*.50,q*.50,q*.22,F9[i%F9.length],0,6)}M.ball(0,0,-.034,q*.36,q*.36,q*.30,i%6===1?0x8a4a20:0xf6c244,0,6)},{rx:-.42})}}
 // Un bonnet d'étoffe bouffant, froncé sur son bord : il suit le crâne et laisse voir les cheveux du front. ruban : le lien qui le serre.
 F.charlotte=(M,c,{av=40,co=10,ar=-14,k=.040,bouffe=.075,ruban=null,volant=.040,n=22}={})=>{const pli=u=>.5+.5*sin(u*n*tau),nu=M.fin?n*4:26
  M.nappe((u,v)=>{const h=(u-.5)*360,e=mix(bordure(h,av,co,ar),90,v),t=sin(PI*min(1,v*1.25+.05)),p=sur(h,e,k+bouffe*t*(1-.45*v)+.010*(pli(u)-.5)*(1-v)*(v>.02?1:0));return [...p,.80+.20*pli(u)*(1-v)+.12*v]},nu,M.fin?9:4,c,9,{tour:true,sens:-1,pole2:[0,1,0]})
  M.nappe((u,v)=>{const h=(u-.5)*360,e=bordure(h,av,co,ar)-9*v,p=sur(h,e,k+.006+volant*v*(.55+.45*pli(u)));return [...p,.78+.22*pli(u)]},nu,M.fin?3:1,c,9,{tour:true,double:true})
  if(ruban!==null){F.tour(M,ruban,{av:av+1,co:co+1,ar:ar+1,k:k+.006,r:.0125,plat:1.8});const p=sur(16,av+4,k+.03);noeud5(M,p[0],p[1],p[2],.9,ruban)}}
 // Un béret : la bande suit le crâne, la calotte se gonfle et retombe d'un côté (cote : azimut).
 F.beret=(M,c,{av=30,co=28,ar=24,k=.020,cote=70,R=.335,bande=null,tire=.055,mou=0}={})=>{const n=M.fin?44:18,a9=cote*D7,X=tire*sin(a9),Z=-tire*cos(a9),haut=sur(0,90)[1]+.012;M.coupe(case7('matiere','feutre'),0,0,(x,y,z,u,v)=>[zig7(u*4),zig7(v*3)])
  const an=[[.13,.99,.0],[.30,1.03,.045],[.52,.86,.092],[.78,.45,.112],[1,0,.118]],rond=(h,q)=>[X*(1.1-q[0]*.3)+R*q[1]*sin(h),haut-.075+q[2]-.055*q[1]*cos(h-a9)*(1-q[0]*.6),Z*(1.1-q[0]*.3)-R*q[1]*cos(h)*.96]
  if(mou){ // la grande galette : le dessous se bombe, le bord s'arrondit et ondule, une tige au milieu
   const cr=courbe7([[0,.70],[.10,.88],[.20,1.0],[.29,1.035],[.38,1.0],[.55,.82],[.78,.44],[1,0]]),ch=courbe7([[0,-.018],[.10,-.040],[.20,-.032],[.29,.002],[.38,.040],[.55,.082],[.78,.104],[1,.106]]);
   M.nappe((u,v)=>{const h=(u-.5)*tau,H=h/D7,b=sur(H,bordure(H,av,co,ar)+6,k+.014),t=ease(v/.10),w=cr(v),q=rond(h,[v,w,ch(v)+mou*w*w*(.55*sin(h*3+.7)+.45*sin(h*5+2.1))]);return [0,1,2].map(i=>mix(b[i],q[i],t)).concat(v<.29?.66+.28*ease(v/.29):.94+.05*cos(h*7+v*5))},n,M.fin?24:10,c,0,{tour:true,sens:-1,pole2:[0,1,0]});M.coupe()}
  else M.nappe((u,v)=>{const h=(u-.5)*tau,H=h/D7,b=sur(H,bordure(H,av,co,ar)+6,k+.014);if(v<=.13){const t=v/.13,q=rond(h,an[0]);return [0,1,2].map(i=>mix(b[i],q[i],t)).concat(.72+.2*t)}let i=0;while(i<3&&v>an[i+1][0])i++;const t=ease((v-an[i][0])/(an[i+1][0]-an[i][0])),p=rond(h,an[i]),q=rond(h,an[i+1]);return [0,1,2].map(j=>mix(p[j],q[j],t)).concat(.94+.06*cos(h*7+v*5))},n,M.fin?15:7,c,0,{tour:true,sens:-1,pole2:[0,1,0]});M.coupe()
  M.nappe((u,v)=>{const H=(u-.5)*360,e=bordure(H,av,co,ar),p=sur(H,e+mix(-2,7,v),k+.016*sin(PI*clamp(v*.8+.15)));return [...p,.8+.2*v]},n,M.fin?4:2,bande??mixColor(c,0x100806,.28),9,{tour:true,sens:-1,double:true});M.strand([[X*.8,haut+.040,Z*.8],[X*.8+.012,haut+.075,Z*.8]],()=>.012,c,9,5)}
 // Un bonnet de laine : à côtes, un gros revers roulé, un pompon ébouriffé. Il épouse le crâne et retombe un peu en arrière.
 F.bonnet=(M,c,{av=30,co=27,ar=20,k=.030,bord=0xf6ead0,pompon=null,bouffe=.046,cotes=16}={})=>{const cote=u=>.5+.5*cos(u*cotes*tau),laine=()=>M.coupe(case7('matiere','tricot'),0,0,(x,y,z,u,v)=>[zig7(u*6),zig7(v*2)]),forme=(u,v)=>{const h=(u-.5)*360,p=sur(h,mix(bordure(h,av,co,ar),90,v),k+bouffe*sin(PI*min(1,v*.92+.05))+.006*(cote(u)-.5)*(1-v*v));p[2]+=.058*v*v;p[1]+=.034*v**3;return p};laine()
  M.nappe((u,v)=>[...forme(u,v),.80+.20*cote(u)*(1-v)+.1*v],M.fin?cotes*4:18,M.fin?10:4,c,0,{tour:true,sens:-1,pole2:[0,1,0]});laine()
  M.nappe((u,v)=>{const h=(u-.5)*360,r9=.5+.5*cos(u*26*tau),p=sur(h,bordure(h,av,co,ar)+mix(-5,12,v),k+.002+.030*sin(PI*clamp(v*.94+.03))**.6+.005*(r9-.5));return [...p,.80+.20*r9]},M.fin?104:22,M.fin?6:3,bord,0,{tour:true,sens:-1});M.coupe()
  const q=forme(.5,1);M.nappe((u,v)=>{const a=u*tau,e=(v-.5)*PI,o=sin(a*7+v*11)*sin(v*PI*7+a*2),r=.056*(1+(M.fin?.15:.06)*o);return [q[0]+r*cos(e)*sin(a),q[1]+.040+r*sin(e),q[2]-r*cos(e)*cos(a),.86+.14*o]},M.fin?28:9,M.fin?14:6,pompon??bord,0,{tour:true,sens:-1,pole:[0,-1,0],pole2:[0,1,0]})}
 // Un camail de mailles : il laisse voir le visage, passe sous le menton et tombe sur les épaules.
 F.camail=(M,c=0x8f9bb0,{ouvre=64,k=.018,or=0xc99a3c}={})=>{M.lie=(x,y)=>{const w=ease((1.14-y)/.16);return [[OS.tete,1-w],[OS.buste,w]]};M.coupe(case7('matiere','maille'),0,0,(x,y,z)=>[zig7(atan2(x,-z)/tau*6),zig7(y*3.2)],.3);const bas=-60,A=e=>ouvre*(1-ease((-e-20)/34)),P=(u,v)=>{if(v<.66){const e=mix(20,bas,v/.66),a=A(e),h=mix(a,360-a,u);return sur(h,e,k+.010*ease((-e-10)/40))}const t=(v-.66)/.34,h=u*360,p=sur(h,bas,k+.010),r=mix(.17,.292,ease(t*1.05)),q=[r*sin(h*D7),mix(p[1],.925,t),-r*cos(h*D7)*.94+.012],w=ease(t*2.4);return [0,1,2].map(i=>mix(p[i],q[i],w))}
  M.nappe((u,v)=>[...P(u,v),mix(1,.8,ease((v-.55)/.2))],M.fin?40:18,M.fin?20:9,c,0,{});M.coupe();for(const f of [0,1])M.strand(Array.from({length:M.fin?14:7},(_,i)=>P(f,i/(M.fin?13:6)*.60)),()=>.0095,or,0,M.fin?6:4)}
 // Une couronne de feuilles et de baies : du houx l'hiver, du lierre en fleur ailleurs.
 F.houx=(M,{av=33,co=25,ar=17,k=.040,vert=[0x2f6b35,0x3f8a42],baies=[0xd0262a],pique=.32,L=.105,taille=.0165}={})=>{const N=M.fin?24:14;for(let i=0;i<N;i++){const h=i*360/N,p=sur(h,bordure(h,av,co,ar)+(i%2?3:-2),k);M.at(p[0],p[1],p[2],-h*D7,()=>{const f=i%2?1:-1;M.nappe((u,w)=>{const a=w*PI,W=.034*sin(a)**.8*(1+(M.fin?pique*sin(w*17):0));return [f*(-.02+L*w)+0*u,.010*f+(2*u-1)*W+.02*w,-.012-.016*sin(a)+.010*(2*u-1)**2]},2,M.fin?10:4,vert[i%3?0:1],0,{double:true});if(i%3===0)for(const [x,y] of [[-.016,.012],[.014,.018],[.0,-.012]])M.ball(x,y,-.032,taille,taille,taille,baies[(i/3+(x<0?1:0))%baies.length|0],0,7)},{rx:-.38})}}
 // Où est la surface, devant (ou derrière), en un point du corps déjà bâti : ce que l'on y coud s'y pose au lieu de flotter.
 F.face=(M,x,y,defaut=null,dos=false)=>{const P=M.P,I=M.idx;let best=null;for(let k=0;k<I.length;k+=3){const a=I[k]*3,b=I[k+1]*3,c=I[k+2]*3,ax=P[a]-x,bx=P[b]-x,cx=P[c]-x;if(ax>0&&bx>0&&cx>0||ax<0&&bx<0&&cx<0)continue;const ay=P[a+1]-y,by=P[b+1]-y,cy=P[c+1]-y;if(ay>0&&by>0&&cy>0||ay<0&&by<0&&cy<0)continue;const d=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay);if(abs(d)<1e-10)continue;const v=(-ax*(cy-ay)+ay*(cx-ax))/d,w=(ax*(by-ay)-ay*(bx-ax))/d;if(v<-1e-4||w<-1e-4||v+w>1.0001)continue;const z=P[a+2]+(P[b+2]-P[a+2])*v+(P[c+2]-P[a+2])*w;if(best===null||(dos?z>best:z<best))best=z}return best??defaut}
 // Des besicles à la mesure de ses yeux.
 F.lunettes=(M,c=brass,{r=.074,ep=.0072,bas=0,dz=0,carre=0}={})=>{const {g}=F.ici.b.r,[ox,oY]=g.oeil,y=oY+Y7-bas,z=g.zo-.040-dz;M.brille(.5);for(const f of [-1,1]){const P=[],N=M.fin?26:12;for(let i=0;i<=N;i++){const v=i/N*tau,x=sin(v),Y=cos(v),q=carre?1/Math.pow(abs(x)**(2+carre)+abs(Y)**(2+carre),1/(2+carre)):1;P.push([f*(ox+.004)+r*x*q,y+r*Y*q,z+.055*max(0,f*x*q)**2+.004*x*x])}M.strand(P,()=>ep,c,0,M.fin?6:3,{brut:true});const o=sur(f*92,2,.012);M.strand([[f*(ox+.004+r),y+.012,z+.055],[f*.252,y+.026,-.13],[o[0],o[1]+.012,o[2]]],()=>ep*.82,c,0,4)}M.strand([[-ox-.004+r*.94,y+.018,z+.002],[0,y+.034,z-.012],[ox+.004-r*.94,y+.018,z+.002]],()=>ep*.9,c,0,5);M.brille()}
 // Ce que la matière lit de chacun : clin, parole, regard ; puis la bouche ouverte et la bouche close.
 F.uniformes=(u,M)=>{const q=M.minois;if(!q)return u;const [,my,w,h,c,co,bi]=q.trou2,z=q.trou;u.uVif19={value:new T.Vector4(0,0,0,0)};u.uTrou19={value:new T.Vector4(my,w,h,c)};u.uBord19={value:new T.Vector4(co,bi,z[3],z[4])};return u}
 F.vivre=(u,P)=>{u.uVif19?.value.set(clamp(P.clin),clamp(P.bouche*1.1),P.gx*.28,P.gy*.2)}
 // ---- La lumière ------------------------------------------------------------------------------------------
 // Les nombres sont ceux de teint.js (peau, œil) et de chevelure.js (cheveux) : un habitant à côté d'un chevalier tête nue prend le jour comme lui.
 F.glsl={
  points:`uniform vec4 uVif19;varying vec4 vGe19;
  vec3 mine19(vec3 p){float g=floor(d2.w*255.+.5);vec3 e=vec3((d3.x-.5)*${EX},(et.xy-.5)*${EC});if(g==4.||g==6.)return p+e*uVif19.x;if(g==5.)return p+e*uVif19.y;if(g==1.)return p+vec3(0.,e.yz)*uVif19.y;if(g==3.||g==7.||g==8.)return p+vec3(0.,-1.,.3)*d3.x*uVif19.y*.042;return p;}`,
  suite:`{float g=floor(d2.w*255.+.5);vGe19=vec4(et.xy,g,et.w*2.);if(g>.5){vEt=vec4(0.,0.,0.,1.);vD2=d2.rgb;vD3=d3.rgb;if(g==1.)vD3.y+=(et.x-.5)*uVif19.y*${(EC/(F.k*.64)).toFixed(4)};if(g==3.||g==8.){vec3 f=d2.rgb*2.-1.;vD2=normalize(normalMatrix*vec3(dot(osA.xyz,f),dot(osB.xyz,f),dot(osC.xyz,f))+1e-5);}}}`,
  tete:`uniform vec4 uVif19,uTrou19,uBord19;varying vec4 vGe19;float genre19=0.,creux19=1.,serre19=0.,eclat19=1.,ombre19=1.,frange19=.3,plein19=.12;vec3 rebond19=vec3(.42,.2,.12)*1.24,fil19=vec3(0.),clair19=vec3(0.),lueur19=vec3(0.),relief19=vec3(0.);vec4 brille19=vec4(.026,14.,.014,60.);
  float al19(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float bruit19(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(al19(i),al19(i+vec2(1.,0.)),f.x),mix(al19(i+vec2(0.,1.)),al19(i+vec2(1.,1.)),f.x),f.y);}
  float grain19(vec3 p){return mix(bruit19(p.xy+p.z*7.3),bruit19(p.yz+p.x*5.1),.5);}`,
  lumiere:`
  void crin19(const in IncidentLight L9,const in vec3 N9,const in vec3 V9,const in vec3 C9,inout ReflectedLight o9){
   float d=dot(N9,L9.direction),l=clamp((d+.25)/1.25,0.,1.),vu=smoothstep(-.15,.4,d)*eclat19;vec3 c=L9.color*RECIPROCAL_PI,H=normalize(L9.direction+V9);o9.directDiffuse+=c*l*C9*ombre19;
   vec3 A=normalize(fil19+N9*(-.12+serre19*.16)),B=normalize(fil19+N9*(.1+serre19*.2));float a=dot(A,H),b=dot(B,H);o9.directSpecular+=c*vu*ombre19*(clair19*pow(max(1.-a*a,0.),70.)*.5+(C9*2.+.02)*pow(max(1.-b*b,0.),16.)*.38);}
  void RE_Direct_Gens19(const in IncidentLight L9,const in vec3 P9,const in vec3 N9,const in vec3 V9,const in vec3 K9,const in LambertMaterial m9,inout ReflectedLight o9){
   if(genre19<.5||genre19==6.){float d=saturate(dot(N9,L9.direction));o9.directDiffuse+=d*L9.color*BRDF_Lambert(m9.diffuseColor);}
   else if(genre19==3.||genre19>6.5)crin19(L9,N9,V9,m9.diffuseColor,o9);
   else{float l=dot(N9,L9.direction),h=saturate(dot(N9,normalize(L9.direction+V9)));vec3 d=clamp((l+rebond19)/(1.+rebond19),0.,1.);o9.directDiffuse+=L9.color*d*d*BRDF_Lambert(m9.diffuseColor);o9.directSpecular+=L9.color*(pow(h,brille19.y)*brille19.x+pow(h,brille19.w)*brille19.z)*smoothstep(-.05,.25,l);}}
  #undef RE_Direct
  #define RE_Direct RE_Direct_Gens19
  #undef FACE14
  #undef LAMPE14`,
  teinte:`genre19=floor(vGe19.z+.5);
  if(genre19>.5){creux19=vGe19.w;float loin=clamp(length(vViewPosition)*.11-.35,0.,1.);
   if(genre19==1.){ // la peau : elle s'arrête où la bouche est ouverte
    if(uVif19.y>.03&&vD3.z>.98){vec2 q=vD3.xy*.64-vec2(.32,.34);float s=q.x/uTrou19.y;if(abs(s)<1.){float f=pow(1.-s*s,.56),y=q.y-uTrou19.x-uBord19.x*.021*(s*s-.3)-uBord19.y*.0105*s;if(y<mix(uBord19.z,uTrou19.z,uVif19.y)*f&&y>-mix(uBord19.w,uTrou19.w,uVif19.y)*f)discard;}}
   }else if(genre19==2.){ // l'œil
    float cote=vD2.x>.5?1.:-1.,ir=vD2.y;vec2 a=vGe19.xy*2.-1.,p=a-vec2(uVif19.z*cote-.05,uVif19.w);float d=length(p),h=atan(p.y,p.x),t9=.5+.5*sin(h*23.+3.*sin(h*7.));vec3 I=vD3*vD3,o=mix(vec3(.93,.9,.86),vec3(.62,.55,.56),smoothstep(.35,.8,length(a))),c=mix(I*.42,min(I*1.55+.05,1.),clamp(.5-.62*p.y/ir,0.,1.)*(.8+.2*t9));
    c=mix(c,I*.22,smoothstep(.76,.98,d/ir));c=mix(c,mix(I*1.3+.06,I,.4),smoothstep(.62,.5,d/ir)*smoothstep(.4,.52,d/ir)*.5);float q=d/ir-.42,aa=max(fwidth(q),.02),bord=max(fwidth(d),.012);c=mix(c,vec3(.012,.008,.012),1.-smoothstep(-aa,aa,q));o=mix(o,c,1.-smoothstep(ir-bord,ir+bord*.5,d));
    float w=vD2.z*2.-1.;o*=1.-.6*smoothstep(w-.3,w+.03,a.y);rebond19=vec3(.5,.42,.4);brille19=vec4(0.,1.,.35,220.);frange19=.12;plein19=.2;creux19=1.;
    float e1=1.-smoothstep(.25,.31,length(vec2(p.x-.3*cote*ir,(p.y-.38*ir)/1.15)/ir)),e2=1.-smoothstep(.1,.15,length(p-vec2(-.36*cote,-.42)*ir)/ir);diffuseColor.rgb=o*(1.-.92*e1);lueur19=vec3(1.,.98,.95)*(.95*e1+.42*e2);
   }else if(genre19==5.){brille19=vec4(.03,16.,.06,60.);frange19=.08;}
   else if(genre19==3.||genre19>6.5){ // le cheveu
    float x=vGe19.x*2.-1.,u=vGe19.y,id=vD3.y,fr;vec3 c=diffuseColor.rgb;ombre19=creux19;eclat19=1.;clair19=vec3(1.,.97,.9);fil19=genre19==7.?vec3(0.,1.,0.):normalize(vD2);
    if(genre19==8.){float z=abs(fract(u*vD3.z*32.+x*.5+9.)-.5)*2.;z=mix(z,.5,loin*.7);fr=(z-.5)*1.4;ombre19*=.5+.5*smoothstep(0.,.5,1.-z);eclat19=.5;}
    else if(genre19==7.){vec3 q=vD2;float a=grain19(q*52.),b=mix(grain19(q*118.+3.),.5,loin),g=mix(1.,.5,smoothstep(.03,.3,dot(c,vec3(.3,.5,.2))));fr=((a-.5)*1.1+(b-.5)*.8)*g;ombre19*=mix(1.,.62+.6*a,g);eclat19=.32*g*smoothstep(.45,.8,a*.55+b*.45)*2.2;clair19*=.5*g*g;relief19=vec3(a-.5,b-.5,grain19(q*52.+vec3(9.,4.,2.))-.5)*mix(1.5,.5,loin)*g;}
    else{float a=bruit19(vec2(x*2.6+id*40.,u*.9+id*9.)),b=mix(bruit19(vec2(x*8.+id*70.,u*1.6+id*5.)),.5,loin);fr=(a-.5)*.9+(b-.5)*.45;}
    c*=1.+.42*fr;eclat19*=mix(.25,1.,smoothstep(.02,.32,u));clair19*=.5+.5*smoothstep(0.,.16,max(c.r,max(c.g,c.b)));serre19=fr;diffuseColor.rgb=c;if(genre19!=7.)relief19=cross(fil19,normalize(vNormal))*fr*.55;
   }}`,
  relief:`if(genre19>.5){if(genre19==3.||genre19>6.5)normal=normalize(normal+relief19);totalEmissiveRadiance+=lueur19;}`,
  fin:`if(genre19>.5&&genre19!=6.){vec3 v9=normalize(vViewPosition),H9=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;
   if(genre19==3.||genre19>6.5){IncidentLight ciel;ciel.color=irradiance*.55;ciel.direction=normalize(v9*.6+H9);ciel.visible=true;crin19(ciel,normal,v9,material.diffuseColor,reflectedLight);reflectedLight.indirectDiffuse*=ombre19*.92;}
   else{reflectedLight.indirectDiffuse=reflectedLight.indirectDiffuse*(.5+.5*creux19)+plein19*creux19*diffuseColor.rgb*clamp(dot(reflectedLight.indirectDiffuse,vec3(2.2)),.45,1.);float f9=1.-saturate(dot(normal,v9));reflectedLight.indirectSpecular+=pow(f9,3.2)*frange19*mix(vec3(.55,.44,.40),vec3(.60,.66,.86),.5+.5*dot(normal,H9))*diffuseColor.rgb*1.2;
    if(genre19==2.){float y=dot(reflect(-v9,normal),H9);reflectedLight.indirectSpecular+=mix(vec3(.10,.07,.05),vec3(.42,.52,.70),smoothstep(-.15,.55,y))*(.05+.5*pow(f9,3.));}}}`}
 F.teindre=s=>{const G=F.glsl,O='#include '
  s.vertexShader=s.vertexShader.replace('varying vec4 vEt;','varying vec4 vEt;'+G.points).replace('vivant(position)','vivant(mine19(position))').replace('vD3=d3.rgb*d3.rgb;','vD3=d3.rgb*d3.rgb;'+G.suite)
  s.fragmentShader=s.fragmentShader.replace('uniform float uFondu;','uniform float uFondu;'+G.tete).replace(O+'<lights_lambert_pars_fragment>',O+'<lights_lambert_pars_fragment>'+G.lumiere).replace(O+'<color_fragment>',O+'<color_fragment>\n'+G.teinte).replace(O+'<emissivemap_fragment>',O+'<emissivemap_fragment>\n'+G.relief).replace(O+'<lights_fragment_end>',O+'<lights_fragment_end>\n'+G.fin)
   .replace('reflectedLight.directDiffuse + reflectedLight.indirectDiffuse','reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular')}
 return F
})()
// ---- Chacun son minois -----------------------------------------------------------------------------------
// La tête, le nez, les yeux, la bouche, la coupe et la barbe de chacun, pris dans les choix du miroir. sous : où passe le bord de son couvre-chef (degrés, devant, aux côtés, derrière).
Object.assign(minois19.traits,{
 // Les échoppes
 odile:{tete:'coeur',joues:.1,nez:'petit',oeil:'grands',cils:'longs',sourcil:'arques',bouche:'coeur',levres:0xb03a38,coupe:'chignon',fard:1.4,grain:[-.082,-.118]},
 garin:{tete:'carree',machoire:.5,joues:.2,nez:'patate',oeil:'ronds',oeilT:-.25,sourcil:'broussailleux',sourcilT:.4,bouche:'large',coupe:'nu',barbe:'pleine',humeur:'ferme'},
 isaure:{tete:'ovale',joues:.25,nez:'petit',oeil:'grands',cils:'longs',sourcil:'naturels',bouche:'rieuse',levres:0x7a2f30,coupe:'nu',ancienne:true,humeur:'sourire',fard:.9}, // sa coiffe, ses mèches et sa natte à elle (atours.js) ; le regard des autres
 valet1:{tete:'ronde',joues:.4,nez:'bouton',oeil:'ronds',cils:'courts',sourcil:'courts',bouche:'rieuse',coupe:'court',humeur:'sourire',fard:1.6,sous:{av:26,co:24,ar:18,k:.018}}, // les deux aides de lice (valets.js)
 valet2:{tete:'coeur',joues:.25,nez:'epate',oeil:'doux',cils:'courts',sourcil:'naturels',bouche:'large',coupe:'ras',humeur:'sourire',fard:1.2,sous:{av:26,co:20,ar:12,k:.016}},
 aubin:{tete:'ovale',joues:.1,nez:'retrousse',oeil:'ronds',cils:'courts',sourcil:'releves',bouche:'simple',coupe:'bol',humeur:'sourire',fard:1.3,sous:{av:31,co:31,ar:31,k:.018}},
 basile:{tete:'ronde',joues:.5,nez:'patate',oeil:'doux',sourcil:'broussailleux',bouche:'simple',coupe:'boucle',barbe:'moustache',humeur:'sourire',vieux:true,fard:1.4},
 clarisse:{tete:'ovale',joues:-.2,nez:'pointu',oeil:'amande',cils:'longs',sourcil:'fins',bouche:'fine',levres:0xb0504a,coupe:'chignonBas',sous:{av:42,co:4,ar:-22,k:.021}},
 // La rue et la place
 perrine:{tete:'ronde',joues:.55,nez:'bouton',oeil:'ronds',cils:'courts',sourcil:'arques',bouche:'rieuse',levres:0xc8503c,coupe:'natte',humeur:'sourire',fard:1.6,sous:{av:40,co:8,ar:-14,k:.020}},
 colas:{tete:'large',joues:.25,nez:'patate',oeil:'ronds',sourcil:'epais',bouche:'large',coupe:'court',humeur:'sourire',fard:1.3,sous:{av:25,co:21,ar:13,k:.006}},
 jehanne:{tete:'ronde',joues:.2,nez:'epate',oeil:'doux',cils:'courts',sourcil:'naturels',bouche:'charnue',coupe:'chignonBas',sous:{bande:6,av:32,co:22,ar:12,k:.022,doux:6}},
 thibaud:{tete:'poire',joues:.6,nez:'patate',nezT:.3,oeil:'malicieux',sourcil:'epais',bouche:'simple',coupe:'tonsure',barbe:'guidon',humeur:'sourire',fard:1.9},
 mahaut:{tete:'ronde',joues:.4,nez:'bouton',oeil:'doux',cils:'longs',sourcil:'naturels',bouche:'rieuse',levres:0xc0504a,coupe:'ondule',sous:{bande:6,av:36,co:26,ar:16,k:.034,doux:7},humeur:'sourire',fard:1.5},
 florimond:{tete:'coeur',nez:'aquilin',oeil:'amande',cils:'longs',sourcil:'fins',bouche:'travers',coupe:'boucle',barbe:'bouc',humeur:'sourire',sous:{av:40,co:36,ar:30,k:.024}},
 garde1:{tete:'ovale',joues:-.1,nez:'petit',oeil:'percants',cils:'longs',sourcil:'droits',bouche:'fine',levres:0xa84440,coupe:'tresses',humeur:'ferme',sous:{av:23,co:21,ar:16,k:.016}},
 garde2:{tete:'large',joues:.45,nez:'patate',oeil:'endormis',sourcil:'epais',bouche:'simple',coupe:'court',barbe:'pleine',sous:{av:24,co:22,ar:14,k:.016}},
 anselme:{tete:'carree',joues:.05,nez:'casse',oeil:'fatigues',sourcil:'broussailleux',bouche:'simple',coupe:'tonsure',barbe:'tressee',vieux:true,humeur:'sourire'},
 nine:{tete:'coeur',joues:.25,nez:'retrousse',oeil:'grands',cils:'courts',sourcil:'releves',bouche:'charnue',coupe:'carre',humeur:'sourire',fard:1.3,sous:{bande:7,av:34,co:22,ar:10,k:.022,doux:6}},
 guilhem:{tete:'ovale',joues:-.05,nez:'long',oeil:'malicieux',sourcil:'epais',bouche:'travers',coupe:'court',barbe:'favoris',humeur:'sourire',sous:{av:28,co:20,ar:10,k:.018}},
 ysee:{tete:'ovale',joues:-.1,nez:'droit',oeil:'grands',cils:'longs',sourcil:'fins',bouche:'fine',coupe:'long'},
 bertrande:{tete:'large',joues:.35,nez:'droit',oeil:'ronds',cils:'courts',sourcil:'naturels',bouche:'large',levres:0xc0605a,coupe:'couronne',humeur:'sourire',fard:1.5},
 milo:{tete:'ronde',joues:.4,nez:'bouton',oeil:'ecarquilles',cils:'courts',sourcil:'courts',bouche:'rieuse',coupe:'boucle',humeur:'sourire',fard:1.3,sous:{av:24,co:22,ar:20,k:.020}},
 lison:{tete:'ronde',joues:.55,nez:'bouton',oeil:'grands',cils:'courts',sourcil:'courts',bouche:'rieuse',coupe:'couettes',humeur:'sourire',fard:1.7},
 pernelle:{tete:'carree',machoire:.15,joues:.1,nez:'epate',oeil:'amande',cils:'longs',sourcil:'epais',bouche:'charnue',levres:0x9a4038,coupe:'natte',sous:{bande:7,av:34,co:22,ar:10,k:.022,doux:6}},
 tibere:{tete:'ovale',joues:-.2,nez:'aquilin',oeil:'fatigues',sourcil:'broussailleux',bouche:'fine',coupe:'tonsure',barbe:'fleuve',vieux:true,sous:{av:30,co:18,ar:6,k:.016}},
 aldric:{tete:'anguleuse',machoire:.1,nez:'droit',oeil:'amande',cils:'courts',sourcil:'epais',bouche:'simple',coupe:'ras',barbe:'guidon',humeur:'sourire',sous:{av:26,co:12,ar:4,k:.014}},
 safiya:{tete:'ovale',joues:.1,nez:'aquilin',nezT:-.2,oeil:'amande',cils:'ailes',sourcil:'arques',bouche:'charnue',levres:0x9a2f3a,coupe:'ondule',humeur:'sourire',sous:{av:34,co:20,ar:4,k:.018,doux:20}},
 aubry:{tete:'poire',joues:.5,nez:'epate',oeil:'doux',sourcil:'broussailleux',sourcilT:.05,sourcilY:.35,bouche:'simple',coupe:'court',cheveux:0xefe6d6,sourcilC:0xe6dccb,barbe:'tombante',vieux:true,humeur:'sourire',fard:1.5,sous:{av:25,co:25,ar:25,k:.016}},
 sibylle:{tete:'longue',joues:-.2,nez:'aquilin',nezT:-.15,oeil:'doux',cils:'courts',sourcil:'fins',bouche:'fine',levres:0x9a4a4c,coupe:'chignon',vieux:true},
 lucas:{tete:'ovale',joues:.15,nez:'long',nezT:.05,oeil:'malicieux',cils:'courts',sourcil:'releves',bouche:'travers',coupe:'boucle',barbe:'guidon',trempe:0x2c5fc4,taches:[[-.112,-.094,.0115,0x2c5fc4],[.016,-.066,.0080,0xf0b43c],[.142,-.098,.0070,0x3f8f4a]],humeur:'sourire',fard:1.3,sous:{av:36,co:30,ar:24,k:.024}},
 ondine:{tete:'coeur',joues:.35,nez:'bouton',oeil:'malicieux',cils:'longs',sourcil:'arques',bouche:'rieuse',levres:0xb8403c,coupe:'chignon',humeur:'sourire',fard:1.6,sous:{bande:6,av:33,co:22,ar:11,k:.022,doux:6}},
 // Le port
 goulven:{tete:'carree',joues:.2,nez:'patate',oeil:'plisses',sourcil:'broussailleux',bouche:'simple',coupe:'court',barbe:'longue',vieux:true,humeur:'sourire',fard:1.5,sous:{av:26,co:20,ar:6,k:.016}},
 rozenn:{tete:'ronde',joues:.6,nez:'retrousse',oeil:'malicieux',cils:'courts',sourcil:'releves',bouche:'rieuse',levres:0xc0503a,coupe:'boucle',humeur:'sourire',fard:1.9,sous:{av:52,co:24,ar:-6,k:.022}},
 maelle:{tete:'ovale',joues:-.05,nez:'droit',oeil:'percants',cils:'longs',sourcil:'flammes',bouche:'charnue',levres:0xa83a34,coupe:'natte',humeur:'sourire',sous:{av:28,co:27,ar:26,k:.018}},
 yann:{tete:'anguleuse',machoire:.5,nez:'epate',oeil:'amande',sourcil:'epais',bouche:'large',coupe:'ras',barbe:'naissante',humeur:'sourire'},
 groslouis:{tete:'large',machoire:.6,joues:.35,nez:'epate',nezT:.3,oeil:'petits',sourcil:'mono',bouche:'large',coupe:'ras',barbe:'pleine',sous:{av:34,co:32,ar:28,k:.014}},
 // Les lices
 brune:{tete:'anguleuse',machoire:.2,joues:-.2,nez:'droit',oeil:'farouches',cils:'longs',sourcil:'fendus',bouche:'boudeuse',levres:0x9a3a38,coupe:'crete',humeur:'ferme'},
 martin:{tete:'longue',joues:.05,nez:'retrousse',oeil:'ecarquilles',sourcil:'courts',bouche:'simple',coupe:'vent',humeur:'sourire'},
 // La fête de l'hiver
 nanon:{tete:'ronde',joues:.6,nez:'bouton',oeil:'doux',cils:'courts',sourcil:'arques',bouche:'rieuse',levres:0xc0503c,coupe:'chignonBas',humeur:'sourire',fard:1.8,sous:{av:42,co:12,ar:-12,k:.020}},
 gaspard:{tete:'poire',joues:.5,nez:'patate',oeil:'malicieux',sourcil:'epais',sourcilT:.05,sourcilY:.35,bouche:'simple',coupe:'court',barbe:'pleine',humeur:'sourire',fard:1.8,sous:{av:22,co:20,ar:18,k:.014}},
 oriane:{tete:'ovale',joues:.15,nez:'petit',oeil:'grands',cils:'longs',sourcil:'fins',bouche:'coeur',levres:0xb04040,coupe:'tresses',humeur:'sourire',fard:1.4},
 // La foire
 josselin12:{tete:'anguleuse',joues:-.1,nez:'pointu',oeil:'malicieux',sourcil:'releves',bouche:'travers',coupe:'boucle',barbe:'bouc',humeur:'sourire',sous:{av:32,co:28,ar:22,k:.018}},
 eglantine12:{tete:'coeur',joues:0,nez:'droit',nezT:-.2,oeil:'felins',cils:'longs',sourcil:'droits',bouche:'charnue',levres:0x8a3a34,coupe:'natte',sous:{bande:6,av:34,co:25,ar:16,k:.024,doux:6}},
 griotte12:{tete:'poire',joues:.55,nez:'patate',nezT:-.2,oeil:'plisses',cils:'courts',sourcil:'naturels',bouche:'rieuse',coupe:'chignon',vieux:true,humeur:'sourire',fard:1.7},
 cornebut12:{tete:'carree',joues:.3,nez:'epate',nezT:.2,oeil:'tombants',sourcil:'broussailleux',bouche:'simple',coupe:'court',barbe:'fourchue',vieux:true,sous:{av:30,co:27,ar:22,k:.014}},
 tancrede12:{tete:'longue',joues:0,nez:'long',nezT:-.2,oeil:'ronds',sourcil:'releves',bouche:'simple',coupe:'catogan',barbe:'moustache',humeur:'sourire',sous:{av:31,co:27,ar:22,k:.014}},
 toussaint12:{tete:'ronde',joues:.4,nez:'retrousse',oeil:'ecarquilles',cils:'courts',sourcil:'courts',bouche:'rieuse',coupe:'pics',humeur:'sourire',fard:1.5},
 pivoine12:{tete:'ronde',joues:.3,nez:'epate',oeil:'doux',cils:'longs',sourcil:'fins',bouche:'charnue',levres:0xa03a48,coupe:'cote',humeur:'sourire',fard:1.2},
 ferreol12:{tete:'carree',joues:.25,nez:'patate',nezT:.2,oeil:'plisses',sourcil:'broussailleux',bouche:'simple',coupe:'court',barbe:'fleuve',vieux:true,humeur:'sourire',fard:1.4,sous:{av:21,co:19,ar:16,k:.016}}
})
minois19.traits.ondine12=minois19.traits.ondine
//@@ chevelure.js
'use strict'
// La chevelure portée : la matière qui prend la lumière en bandeau, les couleurs, le vent et l'élan, le désordre du combat, ce qui dépasse du heaume.
// Les formes viennent de coiffures.js ; ici on les pose sur la tête d'un chevalier : une seule maille par tête, cheveux, barbe et parure ensemble.
//   v.coupe, v.barbe, v.parure : les clés de coupes9, barbes9, postiches10.   v.cheveux : la teinte aux racines, un nombre 0xrrggbb.
//   v.pointes, v.meches, v.poilC : pointes, mèches et barbe d'une autre teinte ; absentes, elles suivent les cheveux.   v.partMeches : combien de mèches, de -1 à 1.
//   v.parureC, v.metalC : l'étoffe et le métal de la parure.   v.dehors : -1 si rien ne doit dépasser du heaume.
// p.crin : ce que porte une tête {u (uniformes), pres et loin (deux finesses), mesh, sort (la maille qui dépasse du heaume), elan (les nœuds qui bougent)}.
// p.defait9 : le désordre voulu, de 0 à 3 ; il monte aux coups, retombe à la toilette (mend, town).
const chevelure={on:true,pres:5.4,formes:0,vent:.28,portee:15}
const foncer9=(c,k)=>mixColor(c,0x000000,k)
// ---- La matière -------------------------------------------------------------------------------------
// Deux reflets qui glissent en travers des mèches : un clair, serré, vers la racine ; un autre, large, de la couleur du cheveu. Les fils sont calculés, pas dessinés.
const crin9={
 // Le feu, pour la Crête de feu et pour le cimier Flamme (brasier.js). feu9 : de la chaleur (0 au bord et à la pointe, 1 au cœur) à la couleur ; A à la racine, B au corps, C à la pointe. onde9 : des vagues de chaleur qui montent.
 feu:`
  vec3 feu9(float c,vec3 A,vec3 B,vec3 C){vec3 o=mix(C*.62,C,smoothstep(0.,.14,c));o=mix(o,B,smoothstep(.16,.42,c));o=mix(o,A,smoothstep(.44,.74,c));return mix(o,mix(A,vec3(1.,.95,.80),.72)*1.25,smoothstep(.76,1.02,c));}
  float onde9(vec3 p,float T,float g){return .5+.25*(sin(p.y*17.-T*6.3+g*6.28+2.*sin(p.x*11.+g*9.))+sin(p.y*29.-T*9.1+p.z*13.+g*17.));}`,
 sommet:`
  attribute vec4 fil,brin,vif,fou;varying vec4 vBrin,vCuir;varying vec3 vFil,vTete9;varying float vAvance;uniform vec3 uChaine[35];uniform float uDefait,uSouffle9,uFeu,uHabit[100],uSerre;uniform vec4 uVie;uniform mat4 uCorps,uTete9;
  vec3 maille9(int i){return uChaine[i];}
  // L'habit autour du cou, le même relevé que habit9 (coiffures.js) : rayon par hauteur et par azimut.
  float habitG(float h,float y){float n=clamp(y>-.2?(y>-.17?(-.155-y)/.015:1.+(-.17-y)/.03):y>-.24?2.+(-.2-y)/.04:y>-.36?3.+(-.24-y)/.06:5.+(-.36-y)/.12,0.,8.999),x=clamp(abs(h)*2.86479,0.,8.999);int i=int(n)*10+int(x);float f=fract(n),g=fract(x);return mix(mix(uHabit[i],uHabit[i+1],g),mix(uHabit[i+10],uHabit[i+11],g),f);}
  // La chaîne porte la mèche : une courbe douce entre ses cinq nœuds.
  vec3 porte9(float c,float s){int o=int(c)*5;s=clamp(s,0.,3.999);float k=floor(s),f=s-k;int i=o+int(k);vec3 b=maille9(i),e=maille9(i+1),a=k>.5?maille9(i-1):2.*b-e,d=k<2.5?maille9(i+2):2.*e-b;return .5*(2.*b+(e-a)*f+(2.*a-5.*b+4.*e-d)*f*f+(3.*b-a-3.*e+d)*f*f*f);}`,
 place:`
  vBrin=brin;vFil=fil.xyz;vAvance=fil.w;vCuir=fou;vec3 transformed=position;float code9=floor(brin.w+.5);bool ras9=code9>1.5&&code9<3.5;
  if(!ras9){float d=clamp(uDefait-fou.w,0.,1.);transformed+=fou.xyz*(d*d*(3.-2.*d));
   vec3 o=porte9(vif.x,vif.y)*vif.z,n9=normalize(position-vec3(0.,.07,.015));o-=n9*min(dot(o,n9),0.)*smoothstep(-.42,-.16,position.y); // contre le crâne, une mèche glisse ou s'écarte : elle n'y entre pas
   if(code9>11.5){float u=fil.w,g=fract(brin.y)*6.2832,T=uSouffle9,m=vif.w*.70*uFeu;o*=1.+2.6*uFeu;transformed+=vec3(sin(T*5.3-u*4.4+g)*.62+sin(T*8.9-u*7.3+g*2.3)*.38,0.,cos(T*4.6-u*3.9+g*1.7)*.8)*m+normalize(fil.xyz+1e-5)*vif.w*uFeu*(.16*sin(T*6.1+g)+.10*sin(T*10.7+g*3.1));} // une langue de feu ondule vers sa pointe et se couche plus qu'une mèche
   transformed+=o;float w=uSouffle9*3.1+brin.y*37.+position.y*4.;transformed+=vec3(sin(w)+.4*sin(w*2.3),.3*sin(w*1.7),cos(w*.83))*.011*vif.w;}
  // La mâchoire emporte la barbe quand la bouche s'ouvre (teint.mouvement).
  {vec3 p=(position-vec3(0.,.1,0.))/1.5;float k=(1.-smoothstep(uVie.z-.034,uVie.z+.004,p.y))*(1.-smoothstep(-.06,.07,p.z))*uVie.x*(code9<.5?0.:1.);transformed.y-=k*1.5;transformed.z+=.45*k;}
  // La tête tourne, les épaules non : ce qui entrerait dans l'habit glisse à sa surface, chaque couche restant au-dessus de celle qu'elle couvrait. Le poil ras, lui, tient à la peau.
  if(uSerre>.01&&!ras9){vec3 q=(uCorps*vec4(transformed,1.)).xyz;float y=(q.y-.1)/1.5;if(y<-.155){float r=length(q.xz)/1.5,m=habitG(atan(q.x,-q.z),y)*uSerre,d=r-m;if(d<.03){q.xz*=(m+.03*exp((d-.03)/.03))/max(r,1e-4);transformed=(uTete9*vec4(q,1.)).xyz;}}}
  vTete9=transformed;`,
 normale:`
  vec3 objectNormal=vec3(normal);
  if(vif.x>.5){vec3 a=porte9(vif.x,vif.y-.35),b=porte9(vif.x,vif.y+.35),f=normalize(fil.xyz+1e-5),g=normalize(f+(b-a)*3.2*vif.z);vec3 c=cross(f,g);float k=1./(1.+max(dot(f,g),-.6));objectNormal=objectNormal*dot(f,g)+cross(c,objectNormal)+c*dot(c,objectNormal)*k;}`,
 tete:`
  varying vec4 vBrin,vCuir;varying vec3 vFil,vTete9;varying float vAvance;uniform vec3 uTeint[10];uniform vec4 uEtat;uniform float uSouffle9,uFeu; // part des mèches, eau, sang, sueur
  vec3 fil9,clair9;float eclat9,ombre9,serre9,mat9;
  float al9(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float al39(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
  float bruit9(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(al9(i),al9(i+vec2(1.,0.)),f.x),mix(al9(i+vec2(0.,1.)),al9(i+vec2(1.,1.)),f.x),f.y);}
  float bruit39(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(al39(i),al39(i+vec3(1.,0.,0.)),f.x),mix(al39(i+vec3(0.,1.,0.)),al39(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(al39(i+vec3(0.,0.,1.)),al39(i+vec3(1.,0.,1.)),f.x),mix(al39(i+vec3(0.,1.,1.)),al39(i+vec3(1.,1.,1.)),f.x),f.y),f.z);}
  `,suite:`
  float trait9(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));}
  // Ce que le rasoir a dessiné, en degrés : 1 un éclair de chaque côté, 2 trois vagues.
  float rasoir9(vec2 q,float m){q.x=abs(q.x);if(m<1.5){float d=min(min(trait9(q,vec2(54.,33.),vec2(86.,19.)),trait9(q,vec2(86.,19.),vec2(80.,29.))),trait9(q,vec2(80.,29.),vec2(116.,10.)));return min(d,min(min(trait9(q,vec2(64.,14.),vec2(88.,5.)),trait9(q,vec2(88.,5.),vec2(84.,12.))),trait9(q,vec2(84.,12.),vec2(104.,1.))));}
   float d=99.;for(int j=0;j<3;j++)d=min(d,abs(q.y-6.-13.*float(j)-4.5*sin(q.x*.105+float(j)*.6)));return q.x<56.?d+(56.-q.x)*.6:d;}`,
 lumiere:`
  void RE_Direct_Crin(const in IncidentLight L9,const in vec3 P9,const in vec3 N9,const in vec3 V9,const in vec3 C9,const in LambertMaterial m9,inout ReflectedLight o9){
   float d=dot(N9,L9.direction),l=clamp((d+mat9)/(1.+mat9),0.,1.),vu=smoothstep(-.15,.4,d)*eclat9;vec3 c=L9.color*RECIPROCAL_PI,H=normalize(L9.direction+V9);
   o9.directDiffuse+=c*l*m9.diffuseColor*ombre9;
   vec3 A=normalize(fil9+N9*(-.12+serre9*.16)),B=normalize(fil9+N9*(.1+serre9*.2));float a=dot(A,H),b=dot(B,H),e=1.-a*a;
   o9.directSpecular+=c*vu*ombre9*(clair9*pow(max(e,0.),70.)*.5*(1.+.25*uEtat.y)+(m9.diffuseColor*2.+.02)*pow(max(1.-b*b,0.),16.)*.38);}
  void RE_Direct_Bijou(const in IncidentLight L9,const in vec3 P9,const in vec3 N9,const in vec3 V9,const in vec3 C9,const in LambertMaterial m9,inout ReflectedLight o9){
   float d=saturate(dot(N9,L9.direction));vec3 c=L9.color*RECIPROCAL_PI;o9.directDiffuse+=c*d*m9.diffuseColor;o9.directSpecular+=c*clair9*pow(saturate(dot(N9,normalize(L9.direction+V9))),60.)*2.4*eclat9;}
  void RE_Direct_Mixte(const in IncidentLight L9,const in vec3 P9,const in vec3 N9,const in vec3 V9,const in vec3 C9,const in LambertMaterial m9,inout ReflectedLight o9){if(vBrin.w<5.5||vBrin.w>9.5)RE_Direct_Crin(L9,P9,N9,V9,C9,m9,o9);else RE_Direct_Bijou(L9,P9,N9,V9,C9,m9,o9);}
  #undef RE_Direct
  #define RE_Direct RE_Direct_Mixte
  #undef FACE14
  #undef LAMPE14`,
 teinte:`
  {float code=floor(vBrin.w+.5),id=fract(vBrin.y),motif=floor(vBrin.y),x=vBrin.x,u=vAvance,loin=clamp(length(vViewPosition)*.11-.35,0.,1.),fr=0.;ombre9=vBrin.z;eclat9=1.;mat9=.25;vec3 grain9=vec3(0.);clair9=vec3(1.,.97,.9);fil9=normalize(vFilV);vec3 c;
  if(code>1.5&&code<3.5){ // le poil ras : un voile qui se fond dans la peau, et un fin duvet couché dans le sens du poil
   if(vCuir.z>.5)x*=smoothstep(1.,2.4,rasoir9(vCuir.xy*vec2(180.,90.),floor(vCuir.z+.5)));
   vec3 F9=normalize(vFil),q=vTete9*74.;q-=F9*dot(q,F9)*.82;float g=mix(mix(bruit39(q),bruit39(q*2.1+7.),.45),.5,loin*.8);
   diffuseColor.a=clamp(smoothstep(.0,1.,x)*(.86+.3*g),0.,.985)*mix(smoothstep(.06,.34,abs(dot(normalize(vNormal),normalize(vViewPosition)))),1.,smoothstep(.62,.9,x));c=(code<2.5?mix(mix(uTeint[0],uTeint[1],.25),uTeint[0]*.16+.006,uFeu):uTeint[4])*ombre9*(.8+.4*g);ombre9=1.;eclat9=.14*x;mat9=.2;
   float couve=vCuir.w*uFeu;if(code<2.5&&couve>.004){ // sous une crête qui brûle, le duvet est de suie et la braise y couve : rouge, orange, puis or au pied des flammes ; sa lueur respire
    float h9=couve*(.72+.17*sin(uSouffle9*1.5+vTete9.z*2.)+.30*(onde9(vTete9*.55,uSouffle9*.30,.3)-.5))*(.55+.9*mix(bruit39(vTete9*30.),g,.5)),k9=smoothstep(.03,.42,h9);
    totalEmissiveRadiance+=mix(mix(uTeint[1]*.75,uTeint[8],smoothstep(.22,.58,h9)),uTeint[2],smoothstep(.55,.95,h9))*k9*.85;diffuseColor.a=max(diffuseColor.a,k9*.92);}
  }else if(code>5.5&&code<9.5){
   if(code<6.5){c=uTeint[6]*(.4+.6*ombre9);clair9=uTeint[6]*1.5+.12;}
   else if(code<7.5){float w=.80+.20*sin(u*26.)*sin(x*9.);c=uTeint[7]*(.5+.5*ombre9)*mix(w,.9,loin);eclat9=.05;}
   else if(code<8.5){float w=.5+.5*sin((u*26.+abs(x)*5.)*3.);c=mix(uTeint[7],uTeint[1],smoothstep(.55,.95,u))*(.72+.28*mix(w,.5,loin))*ombre9;eclat9=.1;}
   else{c=uTeint[9]*(.5+.5*ombre9);clair9=vec3(1.);}
   ombre9=1.;
  }else if(code>11.5){ // la flamme : elle brûle si sa teinte est vive (uFeu), sinon ce sont des cheveux en forme de flammes
   float w=max(0.,dot(normalize(vNormal),normalize(vViewPosition))),a=bruit9(vec2(x*2.6+id*40.,u*.9+id*9.));fr=(a-.5)*.9*(1.-uFeu);
   vec3 f9=feu9(1.-.84*u+(w*w-.62)*.62+(onde9(vTete9,uSouffle9,id)-.5)*.30,uTeint[2],uTeint[8],uTeint[1]);c=mix(uTeint[2],uTeint[1],smoothstep(.05,.95,u))*(1.+.42*fr)*(.62+.38*smoothstep(0.,.4,u));
   totalEmissiveRadiance+=f9*uFeu;c*=1.-.92*uFeu;eclat9=1.-.9*uFeu;
  }else if(code>10.5){c=uTeint[3]*(.55+.45*u)*(1.-.25*abs(x));eclat9=.12;ombre9=1.;
  }else{
   bool poil=code>.5&&code<1.5;if(poil)eclat9=.42;float k=smoothstep(.05,.95,u);c=mix(poil?uTeint[4]:uTeint[0],poil?uTeint[5]:uTeint[1],k);
   if(!poil&&fract(id*97.)<uEtat.x)c=uTeint[2]*mix(.72,1.,k);
   if(code>9.5){float z=abs(fract(u*motif+x*.5+9.)-.5)*2.;z=mix(z,.5,loin*.7);fr=(z-.5)*1.4;ombre9*=.5+.5*smoothstep(0.,.5,1.-z);eclat9=.5;}
   else if(code>4.5){float z=abs(fract(u*motif+abs(x)*.9+9.)-.5)*2.;z=mix(z,.5,loin*.7);fr=(z-.5)*1.2;ombre9*=.5+.5*smoothstep(0.,.45,1.-z);}
   else if(code>3.5){vec3 q=vTete9;float g,a=bruit39(q*52.),b=mix(bruit39(q*118.+3.),.5,loin);g=mix(1.,.5,smoothstep(.03,.3,dot(c,vec3(.3,.5,.2))));fr=((a-.5)*1.1+(b-.5)*.8)*g;ombre9*=mix(1.,.62+.6*a,g);eclat9=.32*g*smoothstep(.45,.8,a*.55+b*.45)*2.2;clair9*=.5*g*g;grain9=vec3(a-.5,b-.5,bruit39(q*52.+vec3(9.,4.,2.))-.5)*mix(1.5,.5,loin)*g;}
   else{float a=bruit9(vec2(x*2.6+id*40.,u*.9+id*9.)),b=mix(bruit9(vec2(x*8.+id*70.,u*1.6+id*5.)),.5,loin);fr=(a-.5)*.9+(b-.5)*.45;}
   c*=(1.+.42*fr)*(1.-.34*smoothstep(.4,.9,dot(c,vec3(.2126,.7152,.0722))));eclat9*=mix(.25,1.,smoothstep(.02,.32,u)); // clair, il garde son modelé en plein soleil ; à la racine, il ne luit pas
   // Trempés, sueur ou pluie : plus sombres, plus luisants. Le sang colle quelques mèches, d'abord vers les bouts.
   float eau=max(uEtat.y,uEtat.w*(.55+.45*k)*step(fract(id*53.),.35+.65*uEtat.w));c*=1.-.42*eau;eclat9*=1.+.28*eau;
   if(uEtat.z>.01){float s=smoothstep(1.02-uEtat.z,1.18-uEtat.z,fract(id*31.7)*.6+.4*k+.25*(bruit39(vTete9*17.)-.5));c=mix(c,vec3(.17,.006,.012)*(1.+.5*fr),s*.92);clair9=mix(clair9,vec3(.75,.2,.16),s*.85);eclat9*=1.+.25*s;}
  }
  if(code<5.5||code>9.5&&code<11.5)clair9*=.5+.5*smoothstep(.0,.16,max(c.r,max(c.g,c.b))); // un cheveu noir luit sans blanchir
  serre9=fr;diffuseColor.rgb=c;vec3 t9=cross(fil9,normalize(vNormal));relief9_=t9*fr*(code>5.5&&code<9.5?0.:code>3.5&&code<4.5?.2:.55)+grain9;}`,
 fin:`
  {vec3 v=normalize(vViewPosition);IncidentLight ciel;ciel.color=irradiance*.55;ciel.direction=normalize(v*.6+(viewMatrix*vec4(0.,1.,0.,0.)).xyz);ciel.visible=true;RE_Direct(ciel,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
  reflectedLight.indirectDiffuse*=ombre9*.92;if(vBrin.w>5.5&&vBrin.w<6.5||vBrin.w>8.5&&vBrin.w<9.5){vec3 r=reflect(-v,normal);float y=dot(r,(viewMatrix*vec4(0.,1.,0.,0.)).xyz);reflectedLight.indirectSpecular+=mix(vec3(.12,.08,.06),vec3(.5,.58,.72),smoothstep(-.2,.5,y))*clair9*(vBrin.w>8.?.18:.55);}}`
}
function matiereCrin9(u,voile=false){
 const m=new T.MeshLambertMaterial({color:0xffffff,transparent:voile,depthWrite:!voile});m.customProgramCacheKey=()=>'chevelure'
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);const O='#include '
  s.vertexShader=s.vertexShader.replace(O+'<common>',O+'<common>\nvarying vec3 vFilV;'+crin9.sommet).replace(O+'<beginnormal_vertex>',crin9.normale).replace(O+'<begin_vertex>',crin9.place).replace(O+'<fog_vertex>',O+'<fog_vertex>\nvFilV=normalMatrix*(fil.xyz+1e-5);')
  s.fragmentShader=s.fragmentShader.replace(O+'<common>',O+'<common>\nvarying vec3 vFilV;vec3 relief9_=vec3(0.);'+crin9.tete+crin9.feu+crin9.suite).replace(O+'<lights_lambert_pars_fragment>',O+'<lights_lambert_pars_fragment>'+crin9.lumiere).replace(O+'<color_fragment>',crin9.teinte)
   .replace(O+'<normal_fragment_maps>',O+'<normal_fragment_maps>\nnormal=normalize(normal+relief9_);').replace(O+'<lights_fragment_end>',O+'<lights_fragment_end>'+crin9.fin)
   .replace('reflectedLight.directDiffuse + reflectedLight.indirectDiffuse','reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular')
   .replace(O+'<opaque_fragment>','if(diffuseColor.a<.012)discard;gl_FragColor=vec4(outgoingLight,diffuseColor.a);')}
 return m
}
// ---- Des tableaux à la maille -------------------------------------------------------------------------
function maillage9(o,v){
 const g=new T.BufferGeometry(),A=(k,a,w)=>g.setAttribute(k,new T.BufferAttribute(a,w))
 A('position',o.P,3);A('normal',o.N,3);if(!R.software){A('fil',o.F,4);A('brin',o.Q,4);A('vif',o.V,4);A('fou',o.H,4)}
 else{ // sans carte graphique : les couleurs vont dans les sommets
  const T9=teintesCrin9(v),K=new Float32Array(o.n*3),c=new T.Color();for(let i=0;i<o.n;i++){const code=Math.round(o.Q[i*4+3]),u=o.F[i*4+3],b=code===1||code===3,q=code>5&&code<10?T9[code===6?6:code===9?9:7]:null;q?c.copy(q):c.copy(T9[b?4:code===12?2:0]).lerp(T9[b?5:1],u);const k=code===2||code===3?1:.5+.5*o.Q[i*4+2];K[i*3]=c.r*k;K[i*3+1]=c.g*k;K[i*3+2]=c.b*k}A('color',K,3)}
 g.boundingSphere=new T.Sphere(V(0,-.1,.1),1.4);if(R.software){g.setIndex(new T.BufferAttribute(o.I,1));return g}
 // Le poil ras se fond dans la peau : il se dessine après elle, avec les mêmes sommets. g.voile, quand il y en a.
 const plein=[],ras=[];for(let i=0;i<o.I.length;i+=3){const c=o.Q[o.I[i]*4+3];(c===2||c===3?ras:plein).push(o.I[i],o.I[i+1],o.I[i+2])}const pose=(q,L)=>q.setIndex(new T.BufferAttribute(o.n>65535?new Uint32Array(L):new Uint16Array(L),1))
 pose(g,plein);if(ras.length){const q=new T.BufferGeometry();for(const k in g.attributes)q.setAttribute(k,g.attributes[k]);q.boundingSphere=g.boundingSphere;pose(q,ras);g.voile=q;g.addEventListener('dispose',()=>q.dispose())}return g
}
// Une flamme brûle quand sa racine et sa pointe sont vives ; brune, grise ou noire, elle reste une coiffure. De 0 à 1.
const hsv9=h=>{const r=(h>>16&255)/255,g=(h>>8&255)/255,b=(h&255)/255,M=max(r,g,b),m=min(r,g,b);return [M?(M-m)/M:0,M]},ardeur9=v=>{if(v?.coupe!=='feu')return 0;const c=v.cheveux??0x3a2418,k=h=>{const [s,l]=hsv9(h);return ease((s-.62)/.14)*ease((l-.60)/.16)};return min(k(c),k(v.pointes??pointeFeu9(c)))}
// La pointe d'une flamme d'une seule teinte : plus sombre, et un cran plus loin sur la roue (du jaune vers le rouge, du bleu vers le violet).
const pointeFeu9=c=>{const o={},q=new T.Color(c);q.getHSL(o,T.SRGBColorSpace);const chaud=o.h<.2||o.h>.9;return q.setHSL((o.h+(chaud?-.095:.07)+1)%1,min(1,o.s*1.05),o.l*.72,T.SRGBColorSpace).getHex(T.SRGBColorSpace)}
// Racine sombre, pointe claire : dix teintes pour la matière. La neuvième est le corps d'une flamme.
function teintesCrin9(v){
 const c=v.cheveux??0x3a2418,feu=v.coupe==='feu',p=v.pointes??(feu?pointeFeu9(c):c),b=v.poilC??(feu?p:c),A=postiches10[v.parure],L=[foncer9(feu?p:c,feu?.45:.34),p,feu?c:v.meches??c,0x4f8a3a,foncer9(b,.32),v.poilC!=null?b:mixColor(b,p,.5),v.metalC??0xd9a441,v.parureC??A?.teinte??0x9a2a2a,v.meches??mixColor(c,p,.52),0xe8e0d0]
 return L.map(h=>new T.Color(h))
}
// ---- Poser une chevelure sur un chevalier -------------------------------------------------------------
// Le prochain rival entre déjà coiffé : sa chevelure se sculpte pendant que l'on lit le résultat (avance.js), et la tête qui a le même signe la prend telle quelle.
const pretes9=new Map()
// heaume : la forme de celui qu'il porte ; la natte et la barbe qui en dépassent se taillent à son bord.
// sous : aussi ce que le heaume cache, qui ne se verra que s'il vole ; cela peut attendre.
function* prevoirCrin9(v,armure,heaume=null,sous=true){
 const faux={crane:craneDe(v),look:{armure},worn:{heaume:{m:{geometry:heaume}}},crin:{v,a:{},cle:'',pres:null,loin:null,fil:null}},cle=cleCrin9(faux,v);if(fighters.some(p=>p.crin?.cle===cle))return // quelqu'un la porte déjà : preparerCrin9 s'en charge
 const o=faux.crin=pretes9.get(cle)||faux.crin;o.cle=cle
 if(heaume&&Perruque.sort(v)&&!o.a.sortPres){o.heaume=heaume;o.bord=bordDe(faux);for(const fin of [false,true]){sortie9(faux,fin);yield}}
 if(sous)for(const fin of [false,true])if(!o.a[fin?'pres':'loin']){yield* pasCrin9(faux,fin);yield}
 if(fighters.some(p=>p.crin?.cle===cle))return // il est entré pendant ce temps
 pretes9.delete(cle);pretes9.set(cle,o);while(pretes9.size>2){const [k,q]=pretes9.entries().next().value;for(const m of ['pres','loin','sortPres','sortLoin'])q[m]?.dispose();pretes9.delete(k)}}
const cleCrin9=(p,v)=>[p.crane?.cle,v.coupe,v.barbe,v.parure||'',souche12(p.look?.armure)==='viking'?'viking':''].join('|')
const rangeeCrin9=()=>Array.from({length:35},()=>V()),plat9=A=>Float32Array.from(A.flat())
function porterCrin9(p,v=p.traits){
 if(!v||!p.crane)return;let o=p.crin
 if(!o){const u={uChaine:{value:rangeeCrin9()},uDefait:{value:0},uSouffle9:{value:0},uFeu:{value:0},uVie:{value:new T.Vector4(0,0,-.14,0)},uTeint:{value:teintesCrin9(v)},uEtat:{value:new T.Vector4()},uHabit:{value:plat9(habit9.T)},uSerre:{value:0},uCorps:{value:new T.Matrix4()},uTete9:{value:new T.Matrix4()}}
  if(p.fig)u.uVie=p.fig.u.uVie // la mâchoire de cette tête-là
  o=p.crin={u,m:R.software?new T.MeshLambertMaterial({vertexColors:true}):matiereCrin9(u),voile:null,cle:'',a:{},pres:null,loin:null,mesh:null,sort:null,elan:null};o.mesh=mailleCrin9(p,o,p.face);if(!R.software){const q=o.voile=new T.Mesh(new T.BufferGeometry(),matiereCrin9(u,true));q.frustumCulled=false;q.receiveShadow=true;q.userData.bare=true;q.visible=false;q.renderOrder=1;o.mesh.add(q)}}
 if(p.tete&&!R.software)p.tete.visible=false // ce que le maçon posait là n'a plus rien à montrer
 o.v=v;o.habit=p.look?.armure;const cle=cleCrin9(p,v),T9=teintesCrin9(v);o.u.uTeint.value.forEach((c,i)=>c.copy(T9[i]));o.u.uEtat.value.x=v.meches!=null?.34+.3*(v.partMeches||0):0;o.u.uEtat.value.y=coupes9[v.coupe]?.mouille||0;o.u.uFeu.value=ardeur9(v)
 o.u.uHabit.value=plat9(souche12(p.look?.armure)==='viking'?habit9.nord:habit9.T)
 if(o.cle===cle&&!R.software){o.mesh.visible=!!o[o.vu];return}
 o.cle=cle;o.a={};for(const k of ['pres','loin','sortPres','sortLoin'])if(o[k]){o[k].dispose();o[k]=null}o.elan=null;o.sortFil=null;o.mesh.visible=false
 {const q=!p.light&&!p.vignette&&pretes9.get(cle);if(q){pretes9.delete(cle);for(const m of ['pres','loin','fil','sortPres','sortLoin','sortFil'])o[m]=q[m]||null;o.a={...q.a};if(q.heaume){o.heaume=q.heaume;o.bord=q.bord}if((o.sortPres||o.sortLoin)&&!o.sort)o.sort=mailleCrin9(p,o,p.head.parent)}}
 // Une tête que l'on regarde naît fine, sur-le-champ ; sous un heaume, rien ne presse : tout se prépare par petits pas.
 if(p.vignette||p.face.visible&&!p.light&&!R.software){if(!o.a.pres)batirCrin9(p,true);montrerCrin9(p,'pres')}else if(R.software||!coulisses.pret||p.face.visible){batirCrin9(p,false);montrerCrin9(p,'loin')}
 if(!p.vignette&&coulisses.pret)preparerCrin9(p)
}
const mailleCrin9=(p,o,parent)=>{const q=new T.Mesh(new T.BufferGeometry(),o.m);q.frustumCulled=false;q.castShadow=!R.software&&!p.light&&!p.vignette;q.receiveShadow=!R.software;q.userData.bare=true;q.visible=false;parent.add(q);return q}
const quoiCrin9=(p,v)=>({coupe:v.coupe,barbe:v.barbe,parure:v.parure,habit:p.look?.armure})
// Bâtit une finesse : la légère pour le lointain, la fine pour les gros plans. o.a retient ce qui est fait, même quand il n'y a rien à montrer (crâne nu).
function* pasCrin9(p,fin){const o=p.crin,k=fin?'pres':'loin',cle=o.cle,g=Perruque.pas(p.crane,quoiCrin9(p,o.v),fin);let r;while(!(r=g.next()).done)yield;yield;const q=r.value.livrer();yield;if(o.cle!==cle||o.a[k])return;o[k]=q.n?maillage9(q,o.v):null;o.a[k]=true;o.fil=elan9.repos(p,q.chaines);chevelure.formes++}
const batirCrin9=(p,fin)=>dun9(pasCrin9(p,fin))
// Ce qui dépasse du heaume a sa propre maille, à côté du heaume et non dedans : un heaume qui vole n'emporte pas la natte.
function sortie9(p,fin){const o=p.crin;o.a[fin?'sortPres':'sortLoin']=true;const M=Perruque.sortir(p.crane,{...quoiCrin9(p,o.v),bord:bordDe(p)},fin);if(!M)return;const q=M.livrer();o[fin?'sortPres':'sortLoin']=maillage9(q,o.v);o.sortFil=elan9.repos(p,q.chaines);chevelure.formes++}
function batirSort9(p,fin){const o=p.crin;sortie9(p,fin);if(o[fin?'sortPres':'sortLoin']&&!o.sort)o.sort=mailleCrin9(p,o,p.head.parent)}
// Le bas du heaume porté, derrière et devant, en unités de tête : on ne compte que ce qui serre le cou, une bavolette évasée laisse passer.
const bords9=new WeakMap(),bordDe=p=>{const g=p.worn?.heaume?.m?.geometry,P=g?.attributes?.position;if(!P)return null;let o=bords9.get(g);if(!o){o={dos:-.32,face:-.32};for(let i=0;i<P.count;i++){const x=P.getX(i)/tailleTete,y=(P.getY(i)-.1)/tailleTete,z=P.getZ(i)/tailleTete;if(abs(x)>.22||hypot(x,z)>.44)continue;if(z>.08)o.dos=min(o.dos,y);else if(z<-.08)o.face=min(o.face,y)}bords9.set(g,o)}return o}
// Rien ne se sculpte pendant l'assaut : tout ce que la tête pourra montrer est prêt avant.
function preparerCrin9(p){const o=p.crin,cle=o?.cle,n=fighters.indexOf(p);if(!o||R.software)return;etaler((function*(){
 if(n<0)yield* sonder9(p.crane);else // un visiteur de la ville garde son heaume : sa tête ne se bâtit pas
 for(const fin of [false,true])if(!o.a[fin?'pres':'loin']&&!(fin&&p.light)){const g=pasCrin9(p,fin);while(!g.next().done){yield;if(o.cle!==cle)return}yield}
 for(const fin of [false,true])if(o.cle===cle&&!o.a[fin?'sortPres':'sortLoin']&&!(fin&&p.light)&&Perruque.sort(o.v)){batirSort9(p,fin);yield}})(),'crin'+(n<0?'V'+crew.indexOf(p):n))}
function montrerCrin9(p,k){const o=p.crin,g=o[k]||null;o.mesh.visible=!!g;if(g&&o.mesh.geometry!==g)o.mesh.geometry=g;if(o.voile){o.voile.visible=!!g?.voile;if(g?.voile)o.voile.geometry=g.voile}o.vu=k}
// ---- Le vent et l'élan -------------------------------------------------------------------------------------
// (Le ressort vise la place qu'aura le nœud, pas celle qu'il quitte : sinon la course elle-même le pousserait vers l'avant.)
// Chaque chaîne a cinq nœuds : la racine tient à la tête, les quatre autres la suivent en retard. Un ressort les ramène à leur place, leur poids les tire quand la
// tête penche, l'air les freine et le vent les pousse. Ils contournent le crâne, l'habit, la cape et le sol. La chaîne 0 est l'élan de toute la masse.
const elan9=(()=>{
 const {ceil,round}=Math,I9=new T.Matrix4(),C9=new T.Matrix4(),RAIDE=[190,110,70,48],FREIN=[7,6,5,4.2],H=tailleTete,q9=[0,0,0]
 // Distance d'un point (repère de p.face) à la peau, comptée depuis le milieu du crâne : [sa distance, celle de la peau].
 const rayon=(C,x,y,z)=>{const O=relief9(C).O,X=x/H-O[0],Y=(y-.1)/H-O[1],Z=z/H-O[2],d=hypot(X,Y,Z)||1e-6;q9[0]=d*H;q9[1]=C.relief9.rayon(atan2(X,-Z),Math.asin(clamp(Y/d,-1,1)))*H;return q9}
 const repos=(p,ch)=>{const L=[],nord=souche12(p.look?.armure)==='viking';for(let c=1;c<7;c++){const N=ch[c];if(!N)continue;const o={c,nord,R:N,l:[0],loin:[0],tete:[0],corps:[0],dos:[0]};for(let i=1;i<NOEUDS9;i++){const a=N[i-1],b=N[i];o.l.push(hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]));o.loin.push(o.loin[i-1]+o.l[i]*.72);const [d,r]=rayon(p.crane,...b);o.tete.push(clamp(d-r,.012,.06));const e=hypot(b[0],b[2])-habit9(atan2(b[0],-b[2])/deg9,(b[1]-.1)/H,nord)*H;o.corps.push(clamp(e,.012,.06));o.dos.push(clamp(e,.035,.085))}L.push(o)}return L}
 // La nappe de la cape, vivante : ce qui pend dans le dos reste devant elle.
 const nappe=p=>{const c=p.cape;if(!c||!c.visible||p.outfit!=='armure')return null;return (c.nappe9??=c.children.find(o=>o.isMesh&&o.geometry.index&&o.geometry.attributes.position.count>=529)||0)&&c.nappe9.visible?c.nappe9.geometry.attributes.position.array:null}
 function vivre(p,L,g,d){
  const o=p.crin,U=o.u.uChaine.value,G=g.matrixWorld.elements;let e=o.elan;if(!e)e=o.elan={X:new Float32Array(105),V:new Float32Array(105),A:new Float32Array(105),B:new Float32Array(105),L:null,x:0,y:0,z:0}
  g.updateWorldMatrix(true,false);const {X,V:W,A,B}=e,x9=G[12],y9=G[13],z9=G[14],neuf=e.L!==L||d>.4||X[12]!==X[12]||hypot(x9-e.x,y9-e.y,z9-e.z)>1.2;e.x=x9;e.y=y9;e.z=z9
  // Où chaque nœud voudrait être : sa place de repos, portée par la tête d'aujourd'hui. A garde celle d'hier.
  A.set(B);const pose=(k,x,y,z)=>{B[k]=G[0]*x+G[4]*y+G[8]*z+x9;B[k+1]=G[1]*x+G[5]*y+G[9]*z+y9;B[k+2]=G[2]*x+G[6]*y+G[10]*z+z9};pose(12,0,.42,0);for(const f of L)for(let i=0;i<NOEUDS9;i++)pose((f.c*5+i)*3,...f.R[i])
  if(neuf){e.L=L;A.set(B);X.set(B);W.fill(0);for(const v of U)v.set(0,0,0);return}
  I9.copy(g.matrixWorld).invert();C9.copy(p.body.matrixWorld).invert();const I=I9.elements,K=C9.elements,n=max(1,ceil(d*59)),h=d/n,s=1/hypot(G[4],G[5],G[6]),gx=9.8*G[4]*s,gy=9.8*(G[5]*s-1),gz=9.8*G[6]*s,w=lens.indoor>.5?0:chevelure.vent*(.62+.38*sin(t*.7+x9*.2))*(1+.45*sin(t*2.3+z9*.7+x9*.4)),vx=ciel.vent.x*w,vz=ciel.vent.z*w
  const P=nappe(p),cp=p.cape?.position,fy=p.face.position.y,sol=(p.floor||0)+.03,C=p.crane
  for(let q=1;q<=n;q++){
   const f9=q/n
   {let k=12;for(let j=0;j<3;j++,k++){const but=A[k]+(B[k]-A[k])*f9,a=(but-X[k]-W[k]*h)*240+((B[k]-A[k])/d-W[k])*13+(j===0?gx:j===1?gy:gz)*.5+((j===0?vx:j===2?vz:0)-W[k])*1.2;W[k]+=a*h;X[k]+=W[k]*h}}
   for(const f of L){
    let k=f.c*15,dx=0,dy=0,dz=0;for(let j=0;j<3;j++)X[k+j]=A[k+j]+(B[k+j]-A[k+j])*f9
    for(let i=1;i<NOEUDS9;i++){
     k+=3;const r9=RAIDE[i-1],c9=FREIN[i-1],bx=A[k]+(B[k]-A[k])*f9,by=A[k+1]+(B[k+1]-A[k+1])*f9,bz=A[k+2]+(B[k+2]-A[k+2])*f9
     let ax=(bx+dx-X[k]-W[k]*h)*r9+((B[k]-A[k])/d-W[k])*c9+(vx-W[k])*1.8+gx,ay=(by+dy-X[k+1]-W[k+1]*h)*r9+((B[k+1]-A[k+1])/d-W[k+1])*c9-W[k+1]*1.8+gy,az=(bz+dz-X[k+2]-W[k+2]*h)*r9+((B[k+2]-A[k+2])/d-W[k+2])*c9+(vz-W[k+2])*1.8+gz
     let x=X[k]+(W[k]+ax*h)*h,y=X[k+1]+(W[k+1]+ay*h)*h,z=X[k+2]+(W[k+2]+az*h)*h
     // Le crâne, puis l'habit (dans le repère du corps), puis la cape et le sol.
     let lx=I[0]*x+I[4]*y+I[8]*z+I[12],ly=I[1]*x+I[5]*y+I[9]*z+I[13],lz=I[2]*x+I[6]*y+I[10]*z+I[14];rayon(C,lx,ly,lz);let m=q9[1]+f.tete[i];if(q9[0]<m){const O=C.relief9.O,u=m/q9[0],ox=O[0]*H,oy=O[1]*H+.1,oz=O[2]*H;lx=ox+(lx-ox)*u;ly=oy+(ly-oy)*u;lz=oz+(lz-oz)*u;x=G[0]*lx+G[4]*ly+G[8]*lz+x9;y=G[1]*lx+G[5]*ly+G[9]*lz+y9;z=G[2]*lx+G[6]*ly+G[10]*lz+z9}
     lx=K[0]*x+K[4]*y+K[8]*z+K[12];ly=K[1]*x+K[5]*y+K[9]*z+K[13]-fy;lz=K[2]*x+K[6]*y+K[10]*z+K[14];let bouge=false
     if(ly<-.14){m=habit9(atan2(lx,-lz)/deg9,(ly-.1)/H,f.nord)*H+f.corps[i];const u=hypot(lx,lz);if(u<m){lx*=m/(u||1);lz*=m/(u||1);bouge=true}
      if(P&&lz>-.05){const col=clamp(round((clamp(lx/.4,-1,1)+1)*11),0,22),yc=ly+fy-cp.y,zc=lz-cp.z;let mur=-9;for(let j=0;j<22;j++){const u1=(j*23+col)*3,u2=u1+69,ya=P[u1+1],yb=P[u2+1];if(yc<=ya&&yc>=yb||yc>=ya&&yc<=yb){const v=(yc-ya)/((yb-ya)||1);mur=max(mur,P[u1+2]+(P[u2+2]-P[u1+2])*v)}}if(zc<mur+f.dos[i]){lz=mur+f.dos[i]+cp.z;bouge=true}}}
     if(bouge){const M=p.body.matrixWorld.elements,yy=ly+fy;x=M[0]*lx+M[4]*yy+M[8]*lz+M[12];y=M[1]*lx+M[5]*yy+M[9]*lz+M[13];z=M[2]*lx+M[6]*yy+M[10]*lz+M[14]}
     if(y<sol)y=sol
     // Même secouée, une mèche garde quelque chose de sa forme ; et un cheveu ne s'allonge pas.
     {const ex=x-bx,ey=y-by,ez=z-bz,u=hypot(ex,ey,ez);if(u>f.loin[i]){const v=f.loin[i]/u;x=bx+ex*v;y=by+ey*v;z=bz+ez*v}}
     const ex=x-X[k-3],ey=y-X[k-2],ez=z-X[k-1],u=f.l[i]/(hypot(ex,ey,ez)||1e-6);x=X[k-3]+ex*u;y=X[k-2]+ey*u;z=X[k-1]+ez*u
     W[k]=(x-X[k])/h;W[k+1]=(y-X[k+1])/h;W[k+2]=(z-X[k+2])/h;X[k]=x;X[k+1]=y;X[k+2]=z;dx=(x-bx)*.72;dy=(y-by)*.72;dz=(z-bz)*.72
    }
   }
  }
  // L'écart de chaque nœud à son repos, dans le repère de la tête : c'est tout ce que lit la matière.
  {const x=X[12],y=X[13],z=X[14];let lx=I[0]*x+I[4]*y+I[8]*z+I[12],ly=I[1]*x+I[5]*y+I[9]*z+I[13]-.42,lz=I[2]*x+I[6]*y+I[10]*z+I[14];const u=hypot(lx,ly,lz),v=u>.07?.07/u:1;for(let i=1;i<NOEUDS9;i++)U[i].set(lx,ly,lz).multiplyScalar(v*(i/4)**2)}
  for(const f of L)for(let i=1;i<NOEUDS9;i++){const k=(f.c*5+i)*3,x=X[k],y=X[k+1],z=X[k+2],N=f.R[i];U[f.c*5+i].set(I[0]*x+I[4]*y+I[8]*z+I[12]-N[0],I[1]*x+I[5]*y+I[9]*z+I[13]-N[1],I[2]*x+I[6]*y+I[10]*z+I[14]-N[2])}
 }
 const calmer=o=>{if(o.elan?.L){o.elan.L=null;for(const v of o.u.uChaine.value)v.set(0,0,0)}}
 return {repos,vivre,calmer}
})()
// ---- Chaque image ---------------------------------------------------------------------------------------------
coiffeurs.cheveux=coiffeurs.barbe=null
coiffeurs.poser=porterCrin9
coiffeurs.retirer=p=>{if(p.crin){p.crin.mesh.visible=false}}
// Où est la tête par rapport au corps : la matière en a besoin pour contourner les épaules.
const situer9=(p,g)=>{const u=p.crin.u,E=u.uCorps.value;g.updateWorldMatrix(true,false);E.copy(p.body.matrixWorld).invert().multiply(g.matrixWorld);E.elements[13]-=p.face.position.y;u.uTete9.value.copy(E).invert();u.uSerre.value=p.outfit==='armure'?1:.8}
const vCrin9=V();let tCrin9=0
// En ville, les autres joueurs et les gens d'armes : la natte ou la barbe de leur code dépasse de leur heaume. Un visage par image, pas plus.
const visiteurs9=()=>{if(!roam?.active||typeof crew!=='object')return [];const L=crew.filter(p=>p.id&&p.knight&&p.root.visible),p=L.find(p=>p.visite10!==p.code);if(p){p.visite10=p.code;const v=visageDe(p.knight.name,p.knight.visage);if(p.crin||Perruque.sort(v)){p.traits=v;p.crane=craneDe(v);porterCrin9(p)}}return L}
function suivreCrin9(){
 const d=t-tCrin9;tCrin9=t;let bati=false;if(R.software){for(const p of fighters)if(p.crin?.sort)p.crin.sort.visible=false;return}
 for(const p of [...fighters,...visiteurs9()]){
  const o=p.crin;if(!o)continue;if(o.habit!==p.look?.armure)porterCrin9(p,o.v)
  const nue=p.face.visible,sort=!nue&&chevelure.on&&p.head.visible&&p.outfit==='armure'&&o.v.dehors!==-1&&Perruque.sort(o.v);if(o.sort)o.sort.visible=false;if(!nue&&!sort||!p.root.visible)continue
  const loin=camera.position.distanceTo(vCrin9.setFromMatrixPosition(p.body.matrixWorld)),fin=!p.light&&loin<chevelure.pres*(o.fin?1.12:1);let L=null,g=null;if(p.visite10&&(loin>24||!p.crane.relief9))continue
  if(nue){if(!o.a.loin&&!o.a.pres){batirCrin9(p,false);bati=true}else if(fin&&!o.a.pres&&!bati){batirCrin9(p,true);bati=true}const k=o.pres&&(fin||!o.loin)?'pres':'loin';if(o.vu!==k||!o.mesh.visible)montrerCrin9(p,k);if(!o.nue9){o.nue9=true;if(!roam?.active)p.defait9=max(p.defait9||0,.62)}L=o.fil;g=o.mesh}
  else{o.nue9=false;const h9=p.worn?.heaume?.m?.geometry;if(o.heaume!==h9){const A=o.bord,B=bordDe(p);o.heaume=h9;o.bord=B;if(A&&B&&(abs(A.dos-B.dos)>.01||abs(A.face-B.face)>.01))for(const k of ['sortPres','sortLoin']){o[k]?.dispose();o[k]=null;o.a[k]=false}}if(!o.a.sortLoin&&!bati){batirSort9(p,false);bati=true}if(fin&&!o.a.sortPres&&o.a.sortLoin&&!bati&&roam?.active){batirSort9(p,true);bati=true}const q=fin&&o.sortPres||o.sortLoin;if(q){if(o.sort.geometry!==q)o.sort.geometry=q;o.sort.visible=true;o.sort.position.copy(p.head.position);o.sort.quaternion.copy(p.head.quaternion);L=o.sortFil;g=o.sort}}
  o.fin=fin;const E=o.u.uEtat.value,s=p.sali9?.sang||0,D=o.u.uDefait,vise=roam?.active?0:clamp(p.defait9||0,0,3);o.u.uSouffle9.value=t%1000
  D.value+=(vise-D.value)*min(1,max(d,0)*7);E.w+=((roam?.active?0:clamp((fatigue(p)-.2)*1.25))-E.w)*min(1,max(d,0)*2);E.z=gore&&nue&&!roam?.active?clamp(max(s*.55,(p.dur9||0)*.75)-.08,0,.72):0
  if(!L||!g)continue;situer9(p,g);if(loin>chevelure.portee)elan9.calmer(o);else if(d>0)elan9.vivre(p,L,g,d)
 }
}
// ---- Ce qui décoiffe -------------------------------------------------------------------------------------------
const decoiffer9=(p,k)=>{if(p)p.defait9=clamp((p.defait9||0)+k,0,3)}
listeners.push((name,e)=>{
 if(name==='draw')suivreCrin9()
 else if(name==='hit'){const s=e.spot,tete=s?.z==='tete';decoiffer9(e.p,e.kind==='slam'||e.kind==='rush'?.3:e.kind==='lutte'?.35:tete?s.nu?.45+min(.5,(e.points||0)*.035):.16:.07)}
 else if(name==='tapis')decoiffer9(e.p,.6)
 else if(name==='mend'){if(e.p)e.p.defait9=0}
 else if(name==='town')for(const p of fighters)p.defait9=0
 else if(name==='round')for(const p of fighters)if(p.crin)preparerCrin9(p)
})
//@@ barbier.js
'use strict'
// Chez le barbier : les choix de cheveux, de barbe et de parure au miroir, leurs couleurs, et la tête que porte chaque rival, chaque champion et chaque habitant.
// Les formes sont dans coiffures.js, la matière et le mouvement dans chevelure.js, la page du miroir dans miroir.js.
{
 // ---- Les listes ---------------------------------------------------------------------------------------
 // L'ordre compte : le code de chevalier retient un rang. Les treize coupes et les cinq barbes d'avant gardent le leur, les nouvelles suivent.
 const noms=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,v.nom]))
 traits.coupe=noms(coupes9);traits.barbe=noms(barbes9);traits.parure=noms(postiches10)
 Object.assign(visageNeuf,{cheveuxC:null,pointes:null,meches:null,partMeches:0,poilC:null,parure:'non',parureC:null,metalC:null,dehors:1})
 champs9.push(...[['cheveuxC','teinte'],['pointes','teinte'],['meches','teinte'],['partMeches','part',3],['poilC','teinte'],['parure','liste',4],['parureC','teinte'],['metalC','teinte'],['dehors','cote']].map(([k,t,b])=>({k,t,b})))
 // ---- Les couleurs ----------------------------------------------------------------------------------------
 const naturelles=[0x16120f,0x2c1c14,0x3a2418,0x5a3522,0x7a4a2a,0x9a6434,0xb98746,0xd9a648,0xecd08a,0xf4ead0,0x7a2a18,0xb5401f,0xd8692a,0x6e6a68,0xb9b4ae,0xf4f1ea],vives=[0xc81e2e,0xf0568a,0xc24ad0,0x6a3fc8,0x2f62d8,0x2aa8d8,0x20a090,0x2f9a4a,0x9ac832,0xf0c020,0xf07820],toutes=[...naturelles,...vives]
 const etoffes=[0xa82a2a,0x1a4aa8,0x2f7a4a,0xe0a020,0x7a3a9a,0xf2efe6,0x1c1a1e,0x6a4026,0xd85a90,0x3a9ab0],metaux=[0xd9a441,0xc8ccd4,0xb06a3a,0x3a3a44,0xe8b8a0]
 // ---- Le miroir ---------------------------------------------------------------------------------------------
 // Une coupe se juge de trois quarts, une natte de dos.
 const A=psyche.etabli,dos=new Set(['natte','queue','catogan','chignonBas','mulet','arriere','plaquees','eclair','vagues','tonsure']),vues={dos:[2.3,.2,3.0,-.02,0],front:[.62,.14,2.9,.03,0],barbe:[.45,-.04,2.7,-.2,0],parure:[-.75,.12,2.8,.03,0],droite:[.95,.1,3.0,.06,0],feu:[.95,.12,3.3,.13,0]}
 // Le recul qu'il faut à certaines pour que rien ne soit coupé dans leur vignette : [distance, hauteur, écart], mesuré sur trois formes de tête. Seul le bout des plus longues tresses sort par le bas.
 const reculs={coupe:{court:[2.95,.1,.03],boucle:[2.95,.11,.04],cote:[2.95,.09,-.01],pics:[3.3,.25,.13],crete:[3.35,.27,.08],afro:[3.1,.19,.08],long:[3.75,-.2,0],queue:[3.75,-.19,-.24],tresses:[3.9,-.24,-.09],chignon:[2.9,.11,.02],degrade:[3,.15,-.02],arriere:[3.2,-.02,-.12],bol:[2.9,.1,.02],ondule:[3.35,-.08,0],anglaises:[3.6,-.15,-.02],vanilles:[2.95,.11,.07],locks:[3.5,-.12,0],plaquees:[3.15,-.08,-.09],natte:[3.9,-.21,-.13],queueHaute:[3,.16,.02],vent:[3.1,.15,.19],criniere:[3.7,.07,.01],mirase:[3.1,.04,-.14],couettes:[3.2,.07,.25],catogan:[3.15,-.06,-.09],mulet:[3.45,.06,-.03],cosaque:[2.95,.12,-.01],feu:[3.8,.36,.08]},
  barbe:{pleine:[2.85,-.18,-.04],longue:[3.4,-.2,-.04],carree:[3.1,-.13,-.08],pointue:[3.55,-.23,-.04],fourchue:[3.5,-.22,-.07],tressee:[3.65,-.24,-.05],perlee:[3.4,-.2,-.05],jumelles:[3.75,-.27,-.03],fleuve:[3.75,-.26,-.1],broussaille:[3.5,-.1,-.03]}}
 psyche.cadrePoil=(k,id)=>{const v=k==='barbe'?vues.barbe:id==='feu'||id==='crete'?vues.feu:dos.has(id)?vues.dos:vues.front,r=reculs[k][id];return r?[v[0],v[1],...r]:v}
 const base=()=>({...visage,peinture:'non',cicatrices:[],fard:'non',nue:false,fait:false,corps:[]})
 // La Crête de feu vient avec ses couleurs, celles de sa vignette, sauf si les tiennes brûlent déjà ; en changeant de coupe, tu retrouves les tiennes. On les règle ensuite comme les autres.
 let avantFeu=null;const teindre=o=>{const T9=o.teinte;if(T9&&T9.cheveux){if(ardeur9({...teintesDe(visage),coupe:'feu'})>.5)return;avantFeu={cheveuxC:visage.cheveuxC,pointes:visage.pointes,meches:visage.meches};A.mettre('cheveuxC',T9.cheveux,{glisse:true});A.mettre('pointes',T9.pointes,{glisse:true});A.mettre('meches',null,{glisse:true})}
  else if(avantFeu){const F=coupes9.feu.teinte;if(visage.cheveuxC===F.cheveux&&visage.pointes===F.pointes)for(const q in avantFeu)A.mettre(q,avantFeu[q],{glisse:true});avantFeu=null}}
 const auFeu=o=>o.teinte?.cheveux&&ardeur9({...teintesDe(visage),coupe:'feu'})<=.5?{cheveuxC:o.teinte.cheveux,pointes:o.teinte.pointes,meches:null}:{}
 const tuiles=(k,liste,vue,plus={})=>{const g=A.el('div','tuiles'),B=[];for(const [id,o] of Object.entries(liste)){const b=A.bouton('tuile','',()=>{const n9=psyche.pile.length;A.mettre(k,id);if(k==='coupe'){teindre(o);psyche.pile.length=min(psyche.pile.length,n9+1)}foley(900,600,.04,.06);for(const [q,i] of B)A.choisi(q,i===id)});if(!R.software)b.append(psyche.vignette({...base(),...plus,[k]:id,...auFeu(o)},vue(id),{poil:true}));b.append(A.el('span','',o.nom));A.choisi(b,visage[k]===id);B.push([b,id]);g.append(b)}return g}
 const tourner=()=>A.section('',A.rang(...[['De face',.1],['De profil',1.65],['De dos',PI]].map(([n,a])=>A.bouton('',n,()=>{if(sheet)sheet.turn=gateAngle+sheet.shop.facing+a}))))
 const refaire=(id,nom,contenu,avant)=>{const r=psyche.rayons.find(o=>o.id===id);r?Object.assign(r,{nom,contenu}):psyche.rayon({id,nom,avant,contenu})}
 refaire('cheveux','Cheveux',()=>[tourner(),A.section('Coiffure',tuiles('coupe',coupes9,id=>psyche.cadrePoil('coupe',id),{parure:'non'})),A.section('Sous le heaume',A.mots('dehors',{liste:[[1,'Ils dépassent'],[-1,'Bien rentrés']]}))])
 refaire('teintes','Teintes',()=>[A.section('Cheveux',A.teinte('cheveuxC','Couleur des cheveux',toutes,{vide:teintesDe(visage).cheveux})),A.section('Pointes',A.teinte('pointes','Couleur des pointes',toutes,{rien:'Comme les racines',vide:teintesDe(visage).cheveux})),
  A.section('Mèches',A.teinte('meches','Couleur des mèches',toutes,{rien:'Sans mèches',vide:0xecd08a}),A.glisse('partMeches','Combien','Quelques-unes','Beaucoup',{leger:true})),A.section('Barbe',A.teinte('poilC','Couleur de la barbe',toutes,{rien:'Comme les cheveux',vide:teintesDe(visage).cheveux}))],'barbe')
 refaire('barbe','Barbe',()=>[A.section('Barbe',tuiles('barbe',barbes9,id=>psyche.cadrePoil('barbe',id))),A.section('Couleur',A.teinte('poilC','Couleur de la barbe',toutes,{rien:'Comme les cheveux',vide:teintesDe(visage).cheveux}))])
 refaire('parure','Parure',()=>[A.section('Parure',tuiles('parure',postiches10,id=>id==='plume'?vues.droite:vues.parure)),A.section('Étoffe et plume',A.teinte('parureC','Couleur de l’étoffe',etoffes,{rien:'D’origine',vide:postiches10[visage.parure]?.teinte??0xa82a2a})),A.section('Métal',A.teinte('metalC','Couleur du métal',metaux,{rien:'Or',vide:0xd9a441}))],'marques')
 // Au hasard : des teintes naturelles le plus souvent, une folie de temps en temps.
 psyche.hasardPoil=r=>{const un=L=>L[Math.floor(r()*L.length)],c=r()<.78?un(naturelles):un(toutes);const k9=un(Object.keys(coupes9)),F9=k9==='feu'&&coupes9.feu.teinte;if(F9&&r()<.6)return {coupe:k9,barbe:r()<.5?'non':un(Object.keys(barbes9)),cheveuxC:F9.cheveux,pointes:F9.pointes,meches:null,partMeches:0,poilC:null,parure:'non',parureC:null,metalC:null};return {coupe:k9,barbe:r()<.5?'non':un(Object.keys(barbes9)),cheveuxC:c,pointes:r()<.22?un(toutes):null,meches:r()<.18?un(toutes):null,partMeches:r()*2-1,poilC:r()<.12?un(naturelles):null,parure:r()<.62?'non':un(Object.keys(postiches10)),parureC:r()<.5?null:un(etoffes),metalC:r()<.7?null:un(metaux)}}
 // ---- Les rivaux --------------------------------------------------------------------------------------------------
 // À chacun sa coupe et sa barbe, reconnaissables de loin : [coupe, barbe, cheveux, le reste].
 const O=(coupe,barbe,cheveuxC,o={})=>({coupe,barbe,cheveuxC,...o})
 // Une peinture à un seul rival : le masque de cendre, bords nets autour des yeux, et deux fines larmes de braise. Hors des listes, elle n'est ni au miroir, ni au hasard, ni dans les rangs du code.
 for(const [o,q] of [[traits.peinture,'Cendre et braise'],[toile.peintures,{nom:'Cendre et braise',d(t,col){toile.peintures.loup.d(t,0x8f8b86);for(const c of [-1,1]){const P=t.courbe([[0,-.016],[.004,-.046],[.002,-.076],[.005,-.1]].map(([x,y])=>[(t.ex+x)*c,t.ey-t.eb+y]),8),[x,y]=P.at(-1);t.ruban(P,u=>.0032+.0026*u*u,col,.97);t.point(x,y,.0062,col,.97);t.ruban(P.slice(5),u=>.0006+.0019*u,0xffc65a,.95);t.point(x,y,.0027,0xffc65a,.95)}}}]])Object.defineProperty(o,'cendre',{value:q})
 const tetes9={
 'Le Heaume Rouge':O('degrade','guidon',0xa8321a,{pointes:0xd8562a}),'Brune la Faucheuse':O('long','non',0x1c1416,{pointes:0x7a1a2a,parure:'anneaux',metalC:0xc8ccd4}),'Odon Tête-de-Fer':O('nu','tressee',0xb5401f,{metalC:0xaab2bc}),'Isabeau des Marais':O('tresses','non',0x4a3420,{pointes:0x5a7a3a,parure:'fleurs',parureC:0xf0e2b0}),
 'Le Taureau d’Ambre':O('crete','collier',0x16120f,{pointes:0xe8962a}),'Sœur Acier':O('chignon','non',0x9aa0a8,{parure:'bandeau',parureC:0xe8e6e0}),'Perceval Sans-Selle':O('bol','naissante',0xd9b060),'Mahaut Poing-Dur':O('queueHaute','non',0xb8441f,{parure:'bandeau',parureC:0x2a4a7a}),
 'Renart le Bref':O('pics','royale',0xc8641e,{pointes:0xf6ead8}),'La Dame de Braise':O('ondule','non',0x7a160e,{pointes:0xf09a2a,meches:0xe8481a}),'Baudouin Double-Fond':O('boucle','pleine',0x6b3f22,{meches:0x9a6434}),'Le Chevalier d’Ivoire':O('carre','non',0xf2ece0,{parure:'cordon',parureC:0xc8b890}),
 'Gisèle Casse-Noix':O('afro','non',0x3a2016,{parure:'bandeau',parureC:0xe07a2a}),'Thierry des Brumes':O('mouille','longue',0x8a9098,{pointes:0xb8c0c8}),'Le Corbeau bleu':O('locks','non',0x141418,{meches:0x2f5ad8,partMeches:.3,parure:'plume',parureC:0x1a2a6a}),'Aude Tout-Droit':O('natte','non',0xe0b85a,{parure:'anneaux'}),
 'Ysoir le Bûcheron':O('court','broussaille',0x6b3f22,{poilC:0x8a4a22}),'Dame Alizée':O('vent','non',0xf0ece4,{pointes:0x9ad0f0,parure:'plume',parureC:0xf2f4f8}),'Barnabé Tonnelet':O('chauve','favoris',0xc8762e),'Fulmine l’Éclair':O('eclair','non',0xe8c030),
 'Gontran la Muraille':O('ras','carree',0x1a1414),'Hersende Main-de-Fer':O('plaquees','non',0x1c1618,{parure:'anneaux',metalC:0xaab2bc}),'Le Loup de Heaumebourg':O('criniere','pleine',0x5a5c62,{pointes:0xd0d2d6}),
 'Aldemar des Trois Ponts':O('catogan','pointue',0xa8a6a4,{parureC:0x1a4aa8}),'Ermeline la Pointe':O('couronne','non',0xf0dca0,{parure:'perles'}),'Hurlin Brise-Garde':O('cosaque','jumelles',0xb8401c),'Les Yeux de Braise':O('feu','mouche',0xffc030,{pointes:0xc81a08,meches:0xf4661a,poilC:0x1c1210,peinture:'cendre',peintureC:0xf0641a}),
 'Sire Corbin':O('arriere','bouc',0x14141a),'La Mère des Marteaux':O('chignonBas','non',0xe8e4dc,{meches:0x8a8684,parure:'bandeau',parureC:0x6a4026}),'Frère Silence':O('tonsure','collier',0x4a2e1c),'Le Heaume sans Nom':O('mirase','naissante',0xf4f1ea,{meches:0x16120f,partMeches:-.2})}
 Object.assign(tetes9,{
 'Kaede Sang-Froid':O('court','non',0x15131c,{parure:'cordon',parureC:0xb8282a}),'Le Démon du Gué':O('feu','collier',0x3cc8ff,{pointes:0x1430e0,poilC:0x161a2c}),'Dame Wen':O('catogan','non',0x1a1418,{parure:'laurier',metalC:0xe0b040,parureC:0xb02030}),
 'Gueule-Ouverte':O('mulet','favoris',0xb07a34,{pointes:0x2f9a6a}),'Le Gardien du Seuil':O('plaquees','perlee',0x1a1412,{metalC:0xe0b040}),'Le Roi d’Autrefois':O('long','fleuve',0xdcd8d0,{parure:'laurier',metalC:0xa88a4a}),
 'Renarde de Minuit':O('couettes','non',0x2a2e5a,{meches:0xe07a3a,partMeches:-.4,parureC:0xb02a3a})})
 for(const [n,o] of Object.entries(tetes9))figures9[n]={...figures9[n],...o}
 // Leurs deux traits à eux. Une dent cassée de longue date s'ajoute à celles du duel ; un rieur rit par éclats, sourire à pleines dents entre deux, et chacun garde son air tant que rien ne presse.
 mines.humeurs.hilare={sh:.45,sf:-.1,pb:.7,pg:.1,pd:.1,m:.012,lh:.0165,lb:.0125,la:.36,co:1,jo:1}
 {const abime=figure.abimer,porte=figure.porter,mine=coups.mineDe,dents=(v,n)=>max(n,v?.ebreche||0)
 figure.abimer=(p,B,e,perdues,n=0,r=0)=>abime(p,B,e,perdues,dents(p.traits,n),r)
 figure.porter=(p,v)=>{if(p.fig)p.fig.ebrechees=dents(v,p.marques?.n?p.fig.ebrechees:0);porte(p,v);const o=p.fig;if(o&&o.ebrechees<dents(v,0))figure.abimer(p,o.bosses,o.enfle,o.perdues,o.ebrechees,o.rougies)}
 coups.mineDe=p=>{const k=mine(p),m=p.traits?.mine;return !m||k!=='calme'&&k!=='ferme'?k:m==='rire'&&(t*.21+fighters.indexOf(p)*.37)%1>.38?'hilare':m}}
 // Les compagnons d'armes des mêlées.
 Object.assign(figures9,{
 'Aubin Pied-Léger':{peau:1.4,tete:'longue',nez:'droit',oeil:'malicieux',iris:0x3f9a52,sourcil:'releves',bouche:'rieuse',taches:'legeres',...O('cote','non',0x9a5a2a)},'Flore Belle-Garde':{peau:.8,tete:'coeur',nez:'retrousse',oeil:'grands',iris:0x2f86d4,sourcil:'arques',bouche:'coeur',cils:'longs',...O('anglaises','non',0xe0b050,{parure:'fleurs',parureC:0xf0a0b8})},
 'Garin Tient-Bon':{peau:3,tete:'carree',machoire:.4,nez:'epate',oeil:'doux',iris:0x8a5420,sourcil:'epais',bouche:'large',...O('mulet','moustache',0x3a2418)},'Isaure Clair-Matin':{peau:.5,tete:'ovale',nez:'petit',oeil:'amande',iris:0x7ac0e8,sourcil:'fins',bouche:'simple',grain:'joue',...O('queue','non',0xf0dca0,{pointes:0xf4c890})},
 'Perrin du Grand-Pré':{peau:2.2,tete:'ronde',joues:.6,nez:'patate',oeil:'ronds',iris:0x8f8a2c,sourcil:'naturels',bouche:'rieuse',taches:'rousseur',...O('pics','non',0xd8792a)},'Oriane Cœur-Franc':{peau:4.6,tete:'ovale',nez:'droit',oeil:'percants',iris:0xc8882a,sourcil:'droits',bouche:'charnue',...O('vanilles','non',0x1c1412,{pointes:0x8a4a2a})}})
 // ---- Les habitants ------------------------------------------------------------------------------------------------
 // Leur tête de ville a ses propres mots : voici la coupe et la barbe qui leur ressemblent quand ils entrent en lice.
 const villes={chignonHaut:'chignon',boucles:'boucle',meches:'court',nid:'boucle',couronne:'chauve',epis:'pics',crin:'criniere',lisse:'long',bob:'carre',natteCouronne:'couronne',rase:'mirase',nattesBasses:'tresses',bandeaux:'chignonBas',sousLin:'natte',sousberet12:'boucle',rien:'nu'},poils={crocs:'guidon',roussie:'broussaille',tresse:'tressee'}
 const coiffeDe=s=>{const k=villes[s]||s;return coupes9[k]?k:'court'},barbeDe=s=>{const k=poils[s]||s;return barbes9[k]?k:'non'}
 // Un nom de l'entrée en lice peut porter ses compagnons (« … et les siens ») : la tête est celle du premier.
 const suites=/ et (son acolyte|les siens|deux autres)$/
 {const de=visageDe;visageDe=function(nom,porte=null){if(porte)return de(nom,porte);if(Array.isArray(nom))nom=knightName(nom);if(typeof nom==='string')nom=nom.replace(suites,'');const v=de(nom),n=!figures9[nom]&&folk.find(n=>nom&&(nom===n.name||nom==='Dame '+n.name||nom==='Maître '+n.name));if(n){v.coupe=coiffeDe(n.spec.style);v.barbe=barbeDe(n.spec.beard);if(n.spec.beardColor!=null&&n.spec.beardColor!==v.cheveux)v.poilC=n.spec.beardColor}else if(!figures9[nom]&&v.barbe!=='non'){let h=11;for(const c of String(nom))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;const L=Object.keys(barbes9).slice(1);v.barbe=L[(h>>>7)%L.length]}return v}}
 // Ce que l'on change le plus souvent vient juste après la forme de la tête : visible sans faire défiler la barre.
 {const L=psyche.rayons,mes=['cheveux','teintes','barbe','parure'].map(id=>L.find(r=>r.id===id));for(const r of mes)L.splice(L.indexOf(r),1);L.splice(1,0,...mes)}
 // Une moustache retirée : un visage enregistré ou reçu qui la portait encore prend celle qui tient son rang.
 {const anciens={brosse:'chevron'},lire=visagePropre;visagePropre=function(q){const v=lire(q);v.barbe=anciens[v.barbe]||v.barbe;return v}}
 // ---- Relire ce qui était déjà enregistré, puis coiffer ceux qui sont déjà là ------------------------------------------------
 Object.assign(visage,visagePropre(visage))
 for(const p of fighters){if(p.tete&&!R.software){p.tete.geometry.dispose();p.tete.geometry=new T.BufferGeometry();p.tete.visible=false}p.traitsVus='';donnerVisage(p,p===a?teintesDe(visage):p===b?visageDe('Le Heaume Rouge'):p.traits)}
}
//@@
