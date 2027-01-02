// Les Heaumes : 14 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ visage.js
'use strict'
const traits={
 peau:[0xfbd3b0,0xf0bd8c,0xd9a06c,0xc08050,0x9a5430,0x7d4a2e,0x5c3524,0x40241a],
 cheveux:[0x1f1a1c,0x3a2418,0x6b3f22,0xa8662e,0xd9a648,0xf0dca0,0xb5401f,0xb9b4ae,0xf4f1ea,0x2f62d8,0xd6508a,0x2f9a6a],
 yeux:[0x3a2418,0x8a5420,0x8f8a2c,0x3f9a52,0x2f86d4,0x74869c,0x8a4fc4,0xc8882a,0x1f6a5a,0x7ac0e8,0xb8302a,0xd8b030,0xd878a8,0x1c1a22],
 coupe:{court:'Court',ras:'Ras',pics:'En pics',crete:'Crête',boucle:'Bouclé',afro:'Afro',carre:'Carré',long:'Long',queue:'Queue de cheval',tresses:'Tresses',chignon:'Chignon',chauve:'Couronne',nu:'Crâne nu'},
 barbe:{non:'Sans barbe',moustache:'Moustache',bouc:'Bouc',pleine:'Barbe courte',longue:'Barbe longue'},
 signe:{non:'Aucun',rousseur:'Taches de rousseur',grain:'Grain de beauté',balafre:'Balafre',peinture:'Peinture de guerre',cache:'Cache-\u0153il'}
}
const noms9=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,v.nom??v]))
Object.assign(traits,{tete:noms9(tetes.formes),nez:noms9(tetes.nez),oreilles:noms9(tetes.oreilles),boucles:tetes.boucles,oeil:noms9(tetes.yeux),sourcil:noms9(mines.sourcils),bouche:noms9(mines.bouches),
 cils:{courts:'Courts',aucun:'Aucun',longs:'Longs',ailes:'En aile'},pupille:{ronde:'Ronde',fendue:'Fendue',etoile:'Étoile',losange:'Losange',croix:'Croix',anneau:'Anneau',coeur:'C\u0153ur'},
 taches:toile.taches,grain:toile.grains,rides:toile.rides,fard:toile.fards,peinture:noms9(toile.peintures)})
const visageNeuf={v:2,peau:4,ton:0,cheveux:0,yeux:1,coupe:'court',barbe:'non',signe:'non',nue:false,fait:false,tete:'ronde',joues:0,menton:0,machoire:0,oreilles:'rondes',boucles:'non',nez:'bouton',nezT:0,oeil:'ronds',oeilT:0,oeilX:0,oeilY:0,oeilR:0,iris:null,iris2:null,pupille:'ronde',cils:'courts',
 sourcil:'naturels',sourcilT:0,sourcilY:0,sourcilC:null,bouche:'simple',levres:null,taches:'non',grain:'non',grainCote:1,rides:'non',fard:'non',fardC:0x2a1a2a,peinture:'non',peintureC:0xb02222,peintureCote:1,encre:0x1c2c3c,cicatrices:[],corps:[]}
const champs9=[['peau','gamme',7],['ton','part',4],['tete','liste',4],['joues','part',3],['menton','part',3],['machoire','part',3],['oreilles','liste',4],['boucles','liste',3],['nez','liste',4],['nezT','part',3],['bouche','liste',4],['levres','teinte'],['oeil','liste',5],['oeilT','part',3],['oeilX','part',3],['oeilY','part',3],['oeilR','part',3],
 ['yeux','rang',4],['iris','teinte'],['iris2','teinte'],['pupille','liste',3],['cils','liste',3],['sourcil','liste',4],['sourcilT','part',3],['sourcilY','part',3],['sourcilC','teinte'],['taches','liste',3],['grain','liste',3],['grainCote','cote'],['rides','liste',2],['fard','liste',4],['fardC','teinte'],['peinture','liste',5],['peintureC','teinte'],['peintureCote','cote'],['encre','teinte'],['cicatrices','marques'],['corps','marques'],
 ['cheveux','rang',5],['coupe','liste',6],['barbe','liste',5]].map(([k,t,b])=>({k,t,b}))
const grandsYeux=['ronds','grands','doux','ronds','amande','tombants','ecarquilles','felins'],oeilAuSort=r=>r()<.68?grandsYeux[Math.floor(r()*grandsYeux.length)]:Object.keys(traits.oeil)[Math.floor(r()*Object.keys(traits.oeil).length)]
const teinte8=c=>Number.isInteger(c)&&c>=0&&c<=0xffffff,marques8={cicatrices:L=>cicatrices.propre(L),corps:L=>cicatricesCorps.propre(L)}
function visagePropre(q){
 const v={...visageNeuf,...q&&typeof q==='object'?q:{}}
 for(const {k,t} of champs9){const x=v[k],n=visageNeuf[k];if(t==='liste')v[k]=(k==='coupe'||k==='barbe')&&typeof x==='string'&&/^[a-z0-9]{1,20}$/i.test(x)||traits[k]&&Object.hasOwn(traits[k],x)?x:n;else if(t==='part')v[k]=Number.isFinite(x)?clamp(x,-1,1):0;else if(t==='gamme')v[k]=Number.isFinite(x)&&x>=0&&x<=7?x:n
  else if(t==='rang')v[k]=traits[k]?.[x]!==undefined?x:n;else if(t==='teinte')v[k]=teinte8(x)?x:n;else if(t==='cote')v[k]=x===-1?-1:1;else if(t==='marques')v[k]=marques8[k](x)}
 if(v.signe!=='non'){const s=v.signe;if(s==='rousseur')v.taches='rousseur';if(s==='grain')v.grain='joue';if(s==='peinture'){v.peinture='barres';v.peintureC=0x1742bc}if(s==='balafre'||s==='cache')v.cicatrices=cicatrices.propre([[s==='cache'?'bandeau':'oeil',s==='cache'?-1:1,.7],...v.cicatrices]);v.signe='non'}
 v.v=2;return v
}
const visage=visagePropre(keep.get('visage',{}))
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
const teintesDe=v=>{const p=teint.peauDe(v.peau,v.ton||0),c=v.cicatrices||[];return {...v,peau:p,cheveux:v.cheveuxC??traits.cheveux[v.cheveux]??v.cheveux,yeux:v.iris??traits.yeux[v.yeux]??v.yeux,yeux2:v.iris2??null,pupille:max(1,Object.keys(traits.pupille).indexOf(v.pupille)+1),bandeau:cicatrices.bandeau(c)}}
const tailleTete=1.5,hautTete=1.34,poseTete=.1-hautTete*tailleTete
const lisiere9=(h,A=1.55,B=.58)=>{const s=cos(h)*sin(B),R0=hypot(cos(B),s);return atan2(s,cos(B))+Math.asin(clamp(cos(A)/R0,-1,1))}
const cranes9=new Map()
function craneDe(v){
 const g=tetes.gabarit(v||{});if(cranes9.has(g.cle))return cranes9.get(g.cle)
 const y=hautTete,O=tetes.O,f=tetes.champ({...g,zo:0}),S=tetes.devant(f),rend=(x,Y,z,n,k)=>[x+n[0]*k,y+Y+n[1]*k,z+n[2]*k,n[0],n[1],n[2]]
 const C={y,cle:g.cle,sourcil:g.oeil[1]+.1,oeil:g.oeil[1],oeilX:g.oeil[0],nez:{Y:g.np[0]-g.np[2],z:g.np[1]-g.np[2]},oreille:{h:1.6,x:.262,Y:-.012,z:.022,haut:.066*g.O.h,large:.07*g.O.l,pointe:g.O.p},gabarit:g,champ:f}
 C.peau=(h,e,k=0)=>{const s=tetes.sens(h,e),q=tetes.toucher(f,O,s),x=O[0]+s[0]*q,Y=O[1]+s[1]*q,z=O[2]+s[2]*q;return rend(x,Y,z,tetes.pente(f,x,Y,z),k)}
 C.devant=(x,Y,k=0)=>{const q=S(x,Y);return rend(x,Y,q[2],[q[3],q[4],q[5]],k)}
 C.lisiere=h=>lisiere9(h)
 C.machoire=(h,k=0)=>{const ny=e=>C.peau(h,e)[4];let e=-1.3,dessous=false,a=null;for(;e<-.2;e+=.045){const n=ny(e);if(n<-.6)dessous=true;else if(dessous){a=e;break}}if(a===null)return C.peau(h,Math.asin((-.165-.035*cos(h))/.28),k);let b=a-.045;for(let i=0;i<5;i++){const m=(a+b)/2;ny(m)<-.6?b=m:a=m}return C.peau(h,a,k)}
 const c=C.peau(PI/2,.12),d=C.peau(PI,.12),m=C.machoire(0),haut=C.peau(0,PI/2);C.rx=c[0];C.rz=(d[2]-C.peau(0,.75)[2]*1.12)/2;C.z=d[2]-C.rz;C.ry=haut[1]-y;C.menton={Y:m[1]-y,z:m[2]}
 const w=mines.bouches[v?.bouche]||mines.bouches.simple;C.levre={Y:min(-.14,g.np[0]-.076)+w.h,w:w.w};C.cou={r:.108,Y:-.3}
 if(cranes9.size>24)cranes9.delete(cranes9.keys().next().value);cranes9.set(g.cle,C);return C
}
const coiffeurs={poser:null,cheveux:null,barbe:null}
coiffeurs.cheveux=(M,v,C,camp)=>{
 const y=C.y,c=v.cheveux,s=v.peau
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
 const poil=(h,Y,r,L,o)=>meche([.238*sin(h),y+Y,-.232*cos(h)],r,L,{ry:-h,...o}),moustache=()=>{for(const f of [-1,1]){M.ball(f*.045,y-.096,-.262,.052,.021,.02,c,0,9,{rz:-f*.22});M.ball(f*.094,y-.1,-.25,.028,.015,.016,c,0,8,{rz:f*.5})}},w=v.barbe
 if(w!=='non')moustache()
 if(w==='bouc')for(let i=-1;i<2;i++)meche([i*.03,y-.215,-.222],.03,.055-.012*abs(i),{rx:.2})
 if(w==='pleine'||w==='longue'){for(let i=0;i<17;i++){const h=-1.32+i*2.64/16;poil(h,-.165-.035*cos(h),.042,.058)}for(let i=0;i<9;i++){const h=-.72+i*1.44/8;poil(h,-.225,.042,.05,{rx:.25})}M.ball(0,y-.185,-.075,.205,.095,.165,mixColor(c,0,.12),0,16)}
 if(w==='longue')for(let j=0;j<3;j++)for(let i=-2+(j>1?1:0);i<3-(j>1?1:0);i++)meche([i*(.05-.008*j),y-.27-j*.07,-.275-.012*j],.036,.064)
}
function forgerVisage(v,camp){
 const M=new Mason(true),C=craneDe(v),y=C.y,s=v.peau,oeil=()=>{M.limb=[0,0,0,6]},tete=()=>{M.limb=[0,0,0,0]},ferme={sway:(y+.012)*tailleTete+poseTete},face=mixColor(s,0xffffff,.03);tete()
 const peauEn=(x,Y,k=1)=>-.262*k*sqrt(max(.02,1-(x/.268)**2-(Y/.282)**2))
 M.at(0,poseTete,0,0,()=>{
  M.lathe(0,y-.42,0,[[.13,0],[.1,.1],[.1,.2]],mixColor(s,0x4a1c10,.14),0,14);M.ball(0,y,0,.268,.282,.262,face,0,30)
  for(const f of [-1,1]){M.ball(f*.268,y-.015,.01,.04,.062,.045,s,0,10);M.ball(f*.276,y-.015,-.012,.02,.036,.028,mixColor(s,0x7a2a1a,.24),0,8);M.ball(f*.152,y-.075,-.203,.052,.032,.02,blush(s),0,12)}
  M.ball(0,y-.05,-.266,.036,.036,.045,mixColor(s,0xe0604a,.16),0,12)
  oeil();for(const f of [-1,1]){if(v.signe==='cache'&&f<0)continue
   M.ball(f*.1,y+.008,-.228,.048,.06,.03,0xfffaf2,0,14,ferme);M.ball(f*.098,y+.005,-.243,.034,.046,.024,v.yeux,0,14,ferme);M.ball(f*.097,y+.005,-.257,.018,.027,.014,0x17121a,0,10,ferme);M.ball(f*.097-.013,y+.025,-.266,.0105,.013,.008,0xffffff,0,7,ferme)
   for(let i=-2;i<3;i++)M.box(f*.1+i*.019,y+.066-i*i*.0042,-.252+i*i*.0025,.023,.011,.016,0x1c1418,0,{...ferme,rz:-i*.3})
  }
  tete()
  coiffeurs.cheveux?.(M,v,C,camp);coiffeurs.barbe?.(M,v,C)
  if(v.signe==='rousseur')for(const f of [-1,1])for(const [x,Y] of [[.05,-.03],[.108,-.055],[.142,-.04],[.176,-.058],[.126,-.092],[.164,-.1]])M.ball(f*x,y+Y,peauEn(x,Y)-.012,.0085,.0085,.008,mixColor(s,0x8a3a1a,.55),0,6)
  if(v.signe==='grain')M.ball(.085,y-.108,peauEn(.085,-.108),.011,.011,.01,0x2a1614,0,7)
  if(v.signe==='balafre')for(let i=0;i<12;i++){const Y=.165-i*.027;if(Y<.075&&Y>-.05)continue;const x=.09+.022*sin(i*.32);M.box(x,y+Y,peauEn(x,Y)-.001,.013+.004*sin(i),.03,.012,mixColor(s,0xffd9cc,.6),0,{ry:x*3.6,rx:-Y*3.2,rz:-.08})}
  if(v.signe==='peinture')for(const f of [-1,1])for(const [Y,l] of [[-.055,4],[-.098,3]])for(let i=0;i<l;i++){const x=.118+i*.03;M.box(f*x,y+Y,peauEn(x,Y)-(x>.115?.034-.09*abs(x-.152):.022)-(Y<-.08?.006:0),.035,.024,.014,camp,0,{ry:f*x*3.6})}
  if(v.signe==='cache'){M.ball(-.1,y+.008,-.236,.064,.068,.032,0x241c22,0,16);const N=44;for(let i=0;i<N;i++){const h=i*tau/N,Y=.062-.13*sin(h),e=sqrt(max(.2,1-(Y/.3)**2)),x=-.281*sin(h)*e;M.at(x,y+Y,-.276*cos(h)*e,-h+PI,()=>M.box(0,0,0,.044,.018,.01,0x241c22),{rz:-cos(h)*.46})}}
 },{s:tailleTete})
 return M.geometry()
}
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
const figures9={
 'Le Heaume Rouge':{peau:2.4,tete:'carree',machoire:.5,menton:.4,nez:'casse',oeil:'farouches',oeilT:.5,iris:0xc8882a,sourcil:'broussailleux',bouche:'fine',cicatrices:[['estafilade',1,.5],['arcade',-1,.7]],rides:'legeres',cheveux:6,coupe:'court',barbe:'moustache'},
 'Brune la Faucheuse':{peau:3.2,tete:'anguleuse',nez:'droit',oeil:'felins',iris:0x3f9a52,sourcil:'releves',bouche:'fine',levres:0x6a2438,fard:'charbon',fardC:0x141014,cicatrices:[['griffes',-1,.45]],cils:'ailes',cheveux:0,coupe:'long'},
 'Odon Tête-de-Fer':{peau:1.2,tete:'large',machoire:.6,nez:'patate',nezT:.4,oeil:'petits',oeilT:.5,iris:0x74869c,sourcil:'mono',sourcilT:.5,bouche:'large',oreilles:'chou',cicatrices:[['couture',1,.6],['front',-1,.4]],cheveux:6,coupe:'nu',barbe:'longue'},
 'Isabeau des Marais':{peau:2,ton:.4,tete:'coeur',nez:'retrousse',oeil:'tombants',iris:0x1f6a5a,sourcil:'fins',bouche:'coeur',taches:'legeres',encre:0x1f6a4a,cicatrices:[['ronces',1,.6]],cils:'longs',cheveux:1,coupe:'tresses'},
 'Le Taureau d\u2019Ambre':{peau:4.4,tete:'poire',joues:.3,machoire:.8,nez:'epate',nezT:.5,oeil:'farouches',oeilT:.5,iris:0xd8b030,sourcil:'epais',bouche:'charnue',boucles:'anneau',peinture:'barres',peintureC:0x1c1a1e,cicatrices:[['mailles',-1,.6]],cheveux:0,coupe:'crete'},
 'S\u0153ur Acier':{peau:.6,tete:'ovale',nez:'droit',oeil:'percants',oeilT:.5,iris:0x74869c,sourcil:'droits',bouche:'fine',cicatrices:[['oeil',-1,.8]],grain:'joue',cheveux:7,coupe:'chignon'},
 'Perceval Sans-Selle':{peau:.9,tete:'longue',menton:.7,nez:'long',oeil:'doux',iris:0x2f86d4,sourcil:'arques',bouche:'rieuse',cicatrices:[['menton',1,.7]],cheveux:4,coupe:'carre'},
 'Mahaut Poing-Dur':{peau:1.6,tete:'carree',machoire:.3,nez:'casse',oeil:'amande',iris:0x8a5420,sourcil:'epais',bouche:'boudeuse',oreilles:'chou',cicatrices:[['levre',-1,.5],['croix',1,.6]],taches:'rousseur',cheveux:6,coupe:'queue'},
 'Renart le Bref':{peau:1.4,ton:.5,tete:'coeur',joues:-.6,nez:'pointu',oeil:'malicieux',oeilT:.5,iris:0xc8882a,sourcil:'releves',bouche:'travers',oreilles:'pointues',taches:'legeres',cicatrices:[['nez',1,.7]],cheveux:3,coupe:'pics',barbe:'moustache'},
 'La Dame de Braise':{peau:4.8,tete:'anguleuse',joues:-.3,nez:'aquilin',oeil:'amande',iris:0xb8302a,sourcil:'flammes',bouche:'charnue',levres:0x8a2a3a,peinture:'flammes',peintureC:0xe8702a,cils:'ailes',cheveux:6,coupe:'long'},
 'Baudouin Double-Fond':{peau:2.2,tete:'poire',joues:.9,nez:'patate',oeil:'malicieux',oeilT:.5,iris:0x3a2418,sourcil:'naturels',bouche:'rieuse',boucles:'anneau',grain:'trois',cicatrices:[['batons',1,.5]],cheveux:2,coupe:'boucle',barbe:'bouc'},
 'Le Chevalier d\u2019Ivoire':{peau:0,ton:-.5,tete:'ovale',nez:'petit',oeil:'endormis',oeilT:.5,iris:0x7ac0e8,sourcil:'fins',bouche:'coeur',grain:'levre',cils:'longs',cheveux:8,coupe:'carre'},
 'Gisèle Casse-Noix':{peau:3.6,tete:'ronde',joues:.6,nez:'bouton',oeil:'ecarquilles',iris:0x8a5420,sourcil:'courts',bouche:'large',taches:'constellation',cicatrices:[['rapiece',-1,.6]],cheveux:1,coupe:'afro'},
 'Thierry des Brumes':{peau:1.8,tete:'longue',nez:'droit',oeil:'fatigues',iris:0x74869c,sourcil:'tombants',bouche:'fine',rides:'marquees',encre:0x3a4a5a,cicatrices:[['runes',-1,.6]],cheveux:7,coupe:'long',barbe:'pleine'},
 'Le Corbeau bleu':{peau:5.6,tete:'anguleuse',nez:'aquilin',nezT:.4,oeil:'percants',oeilT:.5,iris:0x9ad0f0,sourcil:'droits',bouche:'fine',peinture:'loup',peintureC:0x1a4aa8,encre:0xd8e4f0,cicatrices:[['larmes',1,.6]],cheveux:0,coupe:'ras'},
 'Aude Tout-Droit':{peau:1,tete:'carree',menton:.5,nez:'droit',oeil:'ronds',iris:0xc8882a,sourcil:'fendus',bouche:'simple',peinture:'bandeau',peintureC:0xf2efe6,cicatrices:[['nez',-1,.6]],cheveux:4,coupe:'crete'},
 'Kaede Sang-Froid':{peau:1.1,ton:.35,tete:'coeur',joues:-.2,nez:'petit',oeil:'amande',iris:0x4a2a16,sourcil:'fins',bouche:'simple',levres:0xb4564e,cils:'ailes',cheveux:0,coupe:'court',mine:'calme'},
 'Le Démon du Gué':{peau:1.7,ton:-.7,tete:'large',joues:.8,machoire:.4,nez:'patate',nezT:.2,oeil:'malicieux',oeilT:.5,iris:0x2f86d4,sourcil:'broussailleux',bouche:'rieuse',oreilles:'decollees',rides:'legeres',fard:'joues',fardC:0xd8443a,cicatrices:[['arcade',1,.8]],cheveux:6,coupe:'long',barbe:'pleine',mine:'rire'},
 'Dame Wen':{peau:.9,ton:.3,tete:'coeur',joues:-.2,nez:'droit',nezT:-.5,oeil:'amande',oeilT:.2,iris:0x3a2418,sourcil:'fins',bouche:'coeur',levres:0xa8242e,fard:'trait',fardC:0x1a1216,cils:'ailes',boucles:'perle',cheveux:0,coupe:'chignon',mine:'calme'},
 'Gueule-Ouverte':{peau:2.3,tete:'carree',machoire:.5,menton:-.7,nez:'casse',oeil:'malicieux',oeilT:.6,iris:0x1f6a5a,sourcil:'broussailleux',sourcilY:.7,bouche:'large',taches:'rousseur',oreilles:'entaille',boucles:'anneau',cheveux:3,coupe:'long',ebreche:3,mine:'rire'},
 'Le Gardien du Seuil':{peau:5,tete:'carree',machoire:.9,menton:.5,nez:'droit',nezT:.5,oeil:'endormis',oeilT:.2,iris:0x7a4a20,sourcil:'epais',bouche:'simple',boucles:'anneau',rides:'legeres',cheveux:0,coupe:'tresses',barbe:'longue',mine:'calme'},
 'Le Roi d\u2019Autrefois':{peau:.6,ton:-.3,tete:'longue',joues:-.9,nez:'aquilin',nezT:.4,oeil:'fatigues',iris:0x74869c,sourcil:'tombants',bouche:'fine',rides:'burinees',cheveux:8,coupe:'long',barbe:'longue',mine:'triste'},
 'Renarde de Minuit':{peau:2.4,ton:.2,tete:'coeur',joues:-.5,nez:'retrousse',oeil:'felins',iris:0xe8a020,sourcil:'releves',bouche:'travers',levres:0x9a3a48,cils:'ailes',fard:'trait',fardC:0x1a1a2e,taches:'legeres',cheveux:0,coupe:'queue',mine:'sourire'},
 'Ysoir le Bûcheron':{peau:2.6,tete:'large',joues:.3,nez:'patate',nezT:.3,oeil:'plisses',oeilT:.5,iris:0x3f9a52,sourcil:'broussailleux',sourcilT:.5,bouche:'large',cicatrices:[['patte',1,.55]],rides:'legeres',cheveux:2,coupe:'court',barbe:'longue'},
 'Dame Alizée':{peau:.4,tete:'ovale',nez:'retrousse',oeil:'grands',iris:0x7ac0e8,sourcil:'arques',bouche:'coeur',levres:0xd0506a,cils:'longs',fard:'ombre',fardC:0x3a5a9a,cicatrices:[['fleche',-1,.7]],cheveux:8,coupe:'queue'},
 'Barnabé Tonnelet':{peau:1.3,ton:-.8,tete:'ronde',joues:1,nez:'patate',nezT:.2,oeil:'malicieux',oeilT:.5,iris:0x2f86d4,sourcil:'tombants',bouche:'rieuse',taches:'legeres',fard:'joues',fardC:0xd8443a,cheveux:3,coupe:'chauve',barbe:'moustache'},
 'Fulmine l\u2019Éclair':{peau:3,tete:'coeur',joues:-.4,nez:'pointu',oeil:'felins',iris:0xd8b030,sourcil:'flammes',bouche:'travers',cicatrices:[['eclair',1,.5]],cils:'ailes',cheveux:4,coupe:'pics'},
 'Gontran la Muraille':{peau:5,tete:'carree',machoire:1,menton:.8,nez:'epate',oeil:'endormis',oeilT:.5,iris:0x3a2418,sourcil:'droits',sourcilT:.7,bouche:'boudeuse',oreilles:'petites',cicatrices:[['front',1,.5],['batons',-1,.7]],rides:'marquees',cheveux:0,coupe:'ras'},
 'Hersende Main-de-Fer':{peau:2,tete:'anguleuse',machoire:.4,nez:'casse',oeil:'farouches',oeilT:.5,iris:0x1f6a5a,sourcil:'releves',bouche:'charnue',cicatrices:[['sourire',1,.4],['arcade',1,.6]],boucles:'anneaux',cheveux:0,coupe:'carre'},
 'Le Loup de Heaumebourg':{peau:3.8,tete:'longue',machoire:.4,nez:'aquilin',oeil:'felins',iris:0xd8b030,pupille:'fendue',sourcil:'broussailleux',bouche:'large',oreilles:'pointues',peinture:'tigre',peintureC:0x1c1a1e,cicatrices:[['griffes',1,.35],['oeil',-1,.6]],cheveux:7,coupe:'long',barbe:'pleine'},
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
const coups=(()=>{
 const {floor,round,exp}=Math,C={},{melange:me,de}=toile,lisse=tetes.lisse
 const cotes={G:-1,D:1},lire=k=>{const f=cotes[k.at(-1)];return f&&k.length>3?[k.slice(0,-1),f]:[k,1]}
 const paliers=[.9,2.4,6,9,14,20,28,40],palier=a=>{let i=0;while(i<paliers.length&&a>=paliers[i])i++;return i},ageDe=o=>{const i=palier(t-o.ne);return i?(paliers[i-1]+(paliers[i]??60))/2:.3},avance=a=>.30+.70*ease((a+.6)/4)
 C.deforme=(m,r,S,v={})=>{
  const poilu=!!v?.barbe&&v.barbe!=='non',V=m.visage,B=[],enfle={oeilG:0,oeilD:0,levre:0,levreCote:1},met=(o,x,y,ra,H,d,e=2)=>{const q=S(x,y),L=hypot(...d);if(H[o.n])B.push({c:[q[0],q[1],q[2]],r:ra,h:H[o.n],h0:H[o.n-1]||0,d:d.map(v=>v/L),e,ne:o.ne})}
  for(const k in V){const o=V[k],[q,f]=lire(k),n=o.n,c=o.cote||1,cuir=v?.bandeau===f,tenu=H=>cuir?H.map(h=>h*.5):H
   if(q==='oeil'){if(!cuir)enfle[f>0?'oeilD':'oeilG']=[0,.3,.74,1][n];met(o,f*(r.ex+.004),r.ey-.012,[.098,.090,.12],tenu([0,.002,.007,.013]),[f*.22,-.06,-1],1.5)}
   if(q==='pommette')met(o,f*.166,r.ey-.092,[.108,.086,.125],tenu([0,.012,.028,.044]),[f*.70,.04,-.72],1.55)
   if(q==='arcade')met(o,f*(r.ex+.030),r.sy-.002,[.098,.050,.095],tenu([0,.005,.013,.022]),[f*.34,-.16,-.94],1.6)
   if(q==='front')met(o,.058*c,r.sy+.036,[.070,.050,.08],o.type==='lame'?[0,.002,.005,.008]:[0,.010,.022,.033],[.16*c,.10,-1],1.7)
   if(q==='nez'){met(o,0,r.ny+.014,[.060,.066,.09],[0,.003,.007,.012],[0,.1,-1]);if(n>1)met(o,0,r.ny+.000,[.078,.100,.14],[0,0,.010,.042],[c,-.06,.12],1.35)}
   if(q==='levre'){enfle.levre=[0,.34,.68,.92][n]*(poilu?.6:1);enfle.levreCote=c;met(o,c*.032,r.my+.002,[.066,.052,.07],[0,.003,.007,.011],[c*.22,0,-1])}
   if(q==='machoire')met(o,f*.158,r.my+.004,[.118,.090,.13],poilu?[0,.004,.009,.015]:[0,.010,.023,.037],[f*.86,-.08,-.48],1.55)
   if(q==='joue'&&n>1)met(o,f*.148,r.ey-.095,[.085,.065,.09],[0,0,.006,.011],[f*.55,0,-.84])
   if(q==='menton')met(o,.004*c,r.my-.074,[.066,.048,.07],[0,.004,.009,.015],[0,-.15,-1])
  }
  B.sort((p,q)=>q.h-p.h);B.length=min(B.length,ecorche.NB);return [B,enfle]}
 C.force=q=>{const a=t-q.ne,k=.50+.50*ease(a/5.5);return a>7?1:(mix(q.h0,q.h,k)-(a<.7?(q.h*.9+.006)*exp(-a*9)*cos(a*30):0))/q.h}
 C.enfleA=(but,ne)=>but*(.35+.65*ease((t-ne)/4.5))
 const bleuir=(t9,P,r,f,a)=>{const w=ease((a-8)/18),j=mix(.62,1,ease(a/7)),F=typeof f==='function'?f:()=>f,b=P.map(([x,y])=>[x,y-.012*w]);if(w<1)t9.trait('jeune',t9.courbe(P),r,u=>F(u)*j*(1-.75*w),1.15);if(w>0)t9.trait('vieux',t9.courbe(b),typeof r==='function'?u=>r(u)*1.18:r*1.18,u=>F(u)*(.35+.65*w),1.15)}
 const film=a=>1-ease((a-3)/8),coeur=a=>1-ease((a-9)/17),perle=a=>1-ease((a-14)/22)
 const verser=(t9,P,r,f,a,w,e=1)=>{if(!gore)return;const F=typeof f==='function'?f:()=>f;if(w>.04)t9.trait('frais',P,r,u=>F(u)*w,e);if(w<.96)t9.trait('sec',P,r,u=>F(u)*(1-.55*w),e)}
 const fendre=(t9,P,l,f,a,g,{pic=.34,seche=0}={})=>{const L=t9.courbe(P),r=de(g),n=12,J=Array.from({length:n+1},()=>r(.72,1.22)),j=u=>{const q=clamp(u)*n,i=min(n-1,floor(q));return mix(J[i],J[i+1],q-i)},w=u=>l*(u<pic?Math.pow(u/pic,.62):Math.pow(1-(u-pic)/(1-pic),.85))*j(u)+.0011;if(!gore&&!seche)return L
  t9.trait('plaie',L,u=>w(u)*1.9+.0062,.27*min(1,f+.3),.7);t9.trait('plaie',L,u=>w(u)*1.62,f,1.25)
  if(gore&&f>.6&&!seche)verser(t9,L,u=>w(u)*.72,.5,a,coeur(a));return L}
 const raper=(t9,x,y,l,h,rz,f,a,g)=>{const r=de(g),cx=cos(rz),sx=sin(rz),o=(u,v)=>[x+u*cx-v*sx,y+u*sx+v*cx];for(const u of [-.5,.05,.55]){const [X,Y]=o(u*l,r(-.2,.2)*h);t9.tampon('plaie',X,Y,h*r(.8,1.1),f*.8,{ax:l/h*.62,rz,e:.8})}
  for(let i=0;i<6;i++){const v=(i-2.5)/3*h*1.15+r(-.001,.001),u=r(-.9,-.15)*l,L=r(.45,1.25)*l,q=r(-.07,.07);t9.trait('plaie',[o(u,v),o(u+L*.5,v+L*q*.5),o(u+L,v+L*q)],w=>(.0011+.0040*f)*(1-.75*w),w=>r(.26,.36)*(gore?1:.7)*(1-.35*w),.8);if(gore&&r()<.5){const [X,Y]=o(u+L*r(0,.4),v);t9.tampon(coeur(a)>.5?'frais':'sec',X,Y,r(.0012,.0024),r(.4,.75),{ax:1.4,rz})}}}
 const PAS=.006
 C.chemin=(t9,x,y,long,g,pousse=0)=>{const r=de(g),P=[[x,y]];let h=pousse,dx=0;for(let d=0;d<long;d+=PAS){
   const e=.012,q=t9.gonflee(x,y),A=t9.gonflee(x-e,y),B=t9.gonflee(x+e,y),D=t9.gonflee(x,y+e),E9=t9.gonflee(x,y-e),zx=(B[2]-A[2])/(2*e),zy=(D[2]-E9[2])/(2*e),L=hypot(zx,zy,1),nx=zx/L,ny=zy/L
   if(ny<-.86)break
   let tx=nx*ny,ty=-1+ny*ny;const T9=hypot(tx,ty)||1;h=h*.84+r(-.42,.42);dx=mix(dx,clamp(tx/T9*1.15,-.85,.85)+h*.42,.45);x+=dx*PAS;y+=ty/T9*PAS*(1-.25*abs(dx))
   const X=abs(x)-t9.ex,Y=y-t9.ey,o=hypot(X/(t9.ew+.013),Y/((Y>0?t9.eh:t9.eb)+.012));if(o<1&&!t9.ferme?.[x>0?1:-1])x+=Math.sign(x||1)*(X>=-.012?1:-1)*(1-o)*.034
   if(y<-.31)break;P.push([x,y])}return P}
 const couler=(t9,x,y,long,l,a,g,{pousse=0,goutte=1,voile=1}={})=>{if(!gore||long*l<(t9.seuil||0))return null;const P=C.chemin(t9,x,y,long*avance(a),g,pousse);if(P.length<3)return P;const r=de(g+5),n=9,J=Array.from({length:n+1},()=>r(.62,1.3)),j=u=>{const q=clamp(u)*n,i=min(n-1,floor(q));return mix(J[i],J[i+1],ease(q-i))}
  if(voile)verser(t9,P,u=>l*(1.9+.7*sin(u*9+g))*(1-.4*u),u=>.27*(1-.45*u),a,film(a),.6)
  verser(t9,P,u=>l*j(u)*(1-.30*u),u=>.60+.24*j(1-u),a,coeur(a));if(goutte){const [X,Y]=P.at(-1),[U,W]=P.at(-3)||P[0],rz=atan2(Y-W,X-U),w=perle(a);for(const [k,f] of [['frais',w],['sec',1-w]])if(f>.05)t9.tampon(k,X,Y,l*1.30,.97*(k==='sec'?1:f),{ax:1.45,rz,e:.8})}return P}
 const essuyer=(t9,P,l,a,g)=>{if(!gore)return;const r=de(g),L=t9.courbe(P);for(let i=0;i<7;i++){const v=(i-3)/3,s=r(0,.17),e=r(.5,1)*(1-.25*abs(v)),k=r(.15,.26),Q=L.slice(floor(s*L.length),max(floor(s*L.length)+3,floor(e*L.length))).map(([x,y],n,A)=>{const [p,q]=A[max(0,n-1)],[c,d]=A[min(A.length-1,n+1)],w=hypot(c-p,d-q)||1;return [x-(d-q)/w*v*l,y+(c-p)/w*v*l]});verser(t9,Q,u=>l*.34*(1.1-.45*u)*min(1,.55+u*4),u=>k*(1-.40*u)*min(1,.25+u*6),a,film(a),.6)}}
 const gicler=(t9,x,y,q0,n,L,a,g)=>{if(!gore)return;const r=de(g),k=coeur(a)>.45?'frais':'sec';for(let i=0;i<n;i++){const q=q0+r(-.75,.75)*(1-.5*r()),d=L*r()**.75+.008,X=x+d*cos(q),Y=y+d*sin(q),R0=.0009+.0034*r()**3;if(abs(X)>.215||Y>.2||Y<-.24)continue;const o=hypot((abs(X)-t9.ex)/t9.ew,(Y-t9.ey)/t9.eh);if(o<1)continue;const vif=r(.45,.9),l=R0*r(1.2,4.5)*(.4+d/L),h=q+r(-.35,.35);t9.tampon(k,X,Y,R0*1.5,vif,{ax:r(1,1.35),rz:h,e:.9});if(R0>.0016)t9.trait(k,[[X,Y],[X+l*cos(h),Y+l*sin(h)-l*.15]],u=>R0*(1.0-.8*u),u=>vif*(1-.45*u));if(r()<.4)t9.tampon(k,X+l*1.6*cos(h),Y+l*1.6*sin(h),R0*.55,vif*.8)}}
 const terreux=(t9,n,g)=>{const r=de(g),f=r()<.5?-1:1,{ex,sy,ny,my,ey}=t9;for(const [x,y,l,h,rz,k] of [[f*.145,ey-.085,.062,.042,f*.5,.8],[f*.10,sy+.062,.08,.040,f*-.25,.74],[-f*.05,sy+.095,.07,.030,.1,.5],[0,ny+.004,.026,.022,0,.52],[f*.045,my-.078,.062,.030,.1,.78],[-f*.165,ey-.11,.045,.045,.4,.45],[f*.2,.03,.035,.07,.2,.55]])t9.tampon('terre',x+r(-.008,.008),y+r(-.008,.008),h,clamp(k*(.42+.30*n)),{ax:l/h,rz,e:.8});if(n>1)for(let i=0;i<4;i++){const x=f*r(.03,.16);t9.laver('terre',C.chemin(t9,x,sy+r(.05,.11),r(.07,.2),g+i),.0040,.5)}}
 C.peindreSur=(t9,m,peau,dur)=>{for(const _ of C.etapes(t9,m,peau,dur));}
 C.etapes=function*(t9,m,peau,dur=0){
  const V=m.visage,{ex,ey,ew,eh,eb,ny,my,sy}=t9,plaies=[],flots=[],F=[0,.44,.80,1]
  t9.ferme={1:V.oeilD?.n>2,'-1':V.oeilG?.n>2}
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
   if(q==='nez'){const s=F[n]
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
  if(gore&&m.gouttes){const A9=Object.values(V).map(ageDe),der=A9.length?min(...A9):4;gicler(t9,-.05,.02,.4,min(22,3+m.gouttes),.26,der,97+round((m.graine||0)*31));yield}
  if(!gore)for(const o of bandesDe(m,t9))t9.degager(cadre9(o,1.04))
  if(m.larmes)for(const f of [-1,1])t9.laver('terre',C.chemin(t9,f*(ex+.004),ey-eb-.006,.11,41+f),.0048,.7)
 }
 const bandesDe=(m,{ex,ey,ny,my,sy})=>{const L=[];for(const k in m.visage){const o=m.visage[k],[q,f]=lire(k),n=o.n,c=o.cote||1;if(n<2&&o.type!=='lame')continue
  if(q==='arcade')L.push([f*(ex+.034),sy+.002,f*-.72,.030+.005*n,.0155]);if(q==='joue'){L.push([f*.146,ey-.090,f*.66,.034+.006*n,.0165]);if(n>1)L.push([f*.146,ey-.090,f*-.80,.034+.004*n,.0150])}
  if(q==='nez')L.push([0,ny+.030,.06*c,.040+.005*n,.0165]);if(q==='front')L.push([.024*c,sy+.040,.10*c,.040+.009*n,.0175]);if(q==='menton'&&n>1)L.push([0,my-.078,.1*c,.032+.004*n,.0150])
  if(q==='pommette'&&n>2){L.push([f*.166,ey-.078,f*.50,.040,.0165]);L.push([f*.166,ey-.078,f*-.95,.036,.0150])}}return L}
 const cadre9=([x,y,q,l,w],k=1)=>{const cx=cos(q),sx=sin(q),P=[],r=de(round(x*900+y*700)+50);for(let i=0;i<=8;i++)P.push([mix(-l,l,i/8),w*r(.93,1.05)]);for(let i=8;i>=0;i--)P.push([mix(-l,l,i/8),-w*r(.93,1.05)]);return P.map(([a,b])=>[x+a*k*cx-b*k*sx,y+a*k*sx+b*k*cx])}
 const bander=(t9,o)=>{const [x,y,q,l,w]=o,cx=cos(q),sx=sin(q),p=(a,b)=>[x+a*cx-b*sx,y+a*sx+b*cx],L=(a,b,v)=>Array.from({length:9},(_,i)=>p(mix(a,b,i/8),v));t9.aplat(cadre9(o,1.10),0x4a2c1a,.30);t9.aplat(cadre9(o),0xe4cf9f,1);t9.relief(L(-l,l,0),w*1.02,.75,0,0,2)
  t9.ruban(L(-l*.40,l*.40,0),w*.80,0xf6ecd2,1);t9.relief(L(-l*.40,l*.40,0),w*.80,.25,0,0,2);for(let i=-3;i<4;i++)t9.ruban(L(-l*.97,l*.97,i*w*.27),.00055,i&1?0xb79a66:0xfff6e0,.42);for(let i=-7;i<8;i++)t9.ruban([p(i*l/7.4,-w*.92),p(i*l/7.4,w*.92)],.00045,0xa98c5c,.30);for(const s of [-1,1])for(const v of [-.55,.55]){const c=p(s*l*.80,v*w);t9.point(c[0],c[1],.0016,0x8f7446,1)}}
 C.signePanse=m=>{let q='';if(gore||!m)return q;for(const k in m.visage)if(m.visage[k].n>1||m.visage[k].type==='lame')q+=k+m.visage[k].n+(m.visage[k].cote||1);return q}
 C.panser=(t9,m)=>{for(const o of bandesDe(m,t9))bander(t9,o)}
 C.signe=(p,age=true)=>{const m=p.marques;if(!m)return '';let q='';for(const k in m.visage){const o=m.visage[k];q+=k+o.n+o.type[0]+(age?palier(t-o.ne):'')+(o.cote||'')}return q+'|'+(gore?1:0)+min(6,round((m.terre||0)*2))+'/'+(age?min(18,m.gouttes||0):'')+(m.larmes?'l':'')}
 C.fraicheur=m=>{let a=99;for(const k in m.visage)a=min(a,ageDe(m.visage[k]));return gore?.25+.75*coeur(a):0}
 C.peindre=p=>{
  const o=p.fig,m=p.marques;if(!o||!m)return;m.graine??=Math.random()
  for(const k in m.visage)m.visage[k].cote??=cotes[k.at(-1)]&&k.length>3?cotes[k.at(-1)]:(m.pire||(Math.random()<.5?1:-1))
  const b=o.base;if(b){const [B,enfle]=C.deforme(m,toile.reperes(b.r.g),b.r.S,p.traits);const V=m.visage,d=m.dents||0;figure.abimer(p,B,{...enfle,rouge:[V.oeilD,V.oeilG].map(o=>[0,.78,1,1][o?.n||0])},min(5,d),V.levre?.n>1||V.machoire?.n>1||V.nez?.n>2?1+(d>1):0,gore?min(1,.34*(V.levre?.n>1)+.34*(V.nez?.n>2)+.22*min(d,3)):0)}
  figure.toile(p);figure.meurtrir(p)
 }
 C.effacer=p=>{const o=p.fig;if(!o)return;figure.abimer(p,[],{oeilG:0,oeilD:0,levre:0,levreCote:1,rouge:[0,0]},0,0);figure.toile(p);figure.meurtrir(p)}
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
const figure=(()=>{
 const {exp,round}=Math,F={moules:new Map(),bases:0,brouillon:false,porteurs:new Set()},vues=new Map(),hum=k=>{let h=vues.get(k);if(!h)vues.set(k,h=mines.humeur(k));return h}
 const attr=(g,n,a,w)=>g.setAttribute(n,new T.BufferAttribute(a,w))
 function forme(P,N,Q,K,I,vif){const g=new T.BufferGeometry(),n=P.length/3;attr(g,'position',P,3);attr(g,'normal',N,3);attr(g,'chair',Q,4);attr(g,'fard',K,3);g.setIndex(new T.BufferAttribute(n>65535?new Uint32Array(I):new Uint16Array(I),1));if(vif)for(const k of ['position','normal'])g.attributes[k].setUsage(T.DynamicDrawUsage);g.boundingSphere=new T.Sphere(V(),.6);return g}
 const cleDe=(v,fin)=>tetes.gabarit(v).cle+'|'+fin
 function* mouler(v,fin){
  const cle=cleDe(v,fin);let b=F.moules.get(cle);if(b){F.moules.delete(cle);F.moules.set(cle,b);return b}
  const r=yield* tetes.mouler(v,{fin}),M=r.M;yield
  b={cle,r,geo:forme(new Float32Array(M.P),new Float32Array(M.N),new Float32Array(M.Q),new Float32Array(M.K),M.I)};r.M=null;F.bases++;F.moules.set(cle,b)
  if(F.moules.size>14)for(const [k,q] of F.moules){if([...F.porteurs].some(p=>p.fig.base===q||p.fig.suivant===q))continue;q.geo.dispose();F.moules.delete(k);if(F.moules.size<=12)break}
  return b
 }
 F.prevoir=v=>mouler(v,1)
 const finDe=p=>p===a?F.brouillon?.62:1:p===b?1:.62
 function naitre(p){
  const {m,u}=teint.matiere(),o=p.fig={m,u,e:{...hum('calme')},but:'calme',clin:0,phase:p===a?0:1.7+fighters.indexOf(p)*.61,oeil:[0,0,0,0],bosses:[],enfle:{oeilG:0,oeilD:0,levre:0,levreCote:1,rouge:[0,0]},vaut:{oeilG:0,oeilD:0,levre:0,levreCote:1},perdues:0,ebrechees:0,rougies:0,travail:null,base:null,masque:null}
  F.porteurs.add(p);for(const k of ['peau','vif']){const q=o[k]=new T.Mesh(new T.BufferGeometry(),m);q.scale.setScalar(tailleTete);q.position.y=.1;q.frustumCulled=false;q.castShadow=k==='peau';q.userData.bare=true;q.visible=false;p.face.add(q)}
  return o
 }
 const teinte=(c,h)=>c.set(h)
 F.teindre=p=>{
  const o=p.fig,u=o.u,v=p.traits,pe=v.peau;teinte(u.uPeau.value,pe);teinte(u.uSang.value,teint.sangDe(pe))
  const l=new T.Color(v.levres??teint.levreDe(pe));u.uLevre.value.set(l.r,l.g,l.b,v.levres!=null?.92:.9);teinte(u.uPoil.value,v.sourcilC??mixColor(v.cheveux??0x3a2418,0x140c0a,.3));teinte(u.uIris.value[0],v.yeux??0x3a2418);teinte(u.uIris.value[1],v.yeux2??v.yeux??0x3a2418)
  u.uPupille.value.x=v.pupille??1;o.rouge=1
 }
 function* suite(p,v){
  const o=p.fig,fin=finDe(p),b=yield* mouler(v,fin);if(p.traits!==v)return;yield
  const m=new mines.Masque(b.r,v,{fin,enfle:o.vaut,perdues:o.perdues,ebrechees:o.ebrechees,rougies:o.rougies});o.suivant=b;m.bordPeau(1);yield;m.bordPeau(-1);yield;m.poser(o.e);yield;const pose=yield* tracer(p,b);installer(p,b,m);pose();o.travail=null;if(p.marques?.n)coups.peindre(p)
 }
 function installer(p,b,m){
  const o=p.fig,A=m.A,n=A.n;o.base=b;o.suivant=null;o.masque=m;o.peau.geometry=b.geo;const vieux=o.vif.geometry;o.vif.geometry=forme(A.P.subarray(0,n*3),A.N.subarray(0,n*3),A.Q.slice(0,n*4),A.K.slice(0,n*3),A.I,true);vieux.dispose();o.peau.visible=o.vif.visible=true
  o.u.uRegard.value.z=m.o.iris/mines.re;o.u.uVie.value.z=m.my;o.u.uVie.value.w=b.r.g.na[2];reglages(o);o.neuf=true;o.coupVu=''
 }
 function reglages(o){const m=o.masque,u=o.u,[x,y,w,h,b,co,bi,on]=m.trou;u.uTrou.value.set(x,y,w,h);u.uTrou2.value.set(co,bi,b,on);u.uVie.value.x=m.e.m;u.uVie.value.y=m.e.jo;for(let i=0;i<2;i++){const q=m.ouvert[i];u.uOuvre.value[i].set(q[0]/mines.re,q[1]/mines.re,q[2])}}
 F.porter=(p,v)=>{const o=p.fig||naitre(p);p.traits=v;o.toileVue=o.coupVu='';F.teindre(p);lancer(p);F.corps(p)}
 function lancer(p,presse=p.face.visible){const o=p.fig,v=p.traits,fin=finDe(p),pret=F.moules.has(cleDe(v,fin));o.travail=suite(p,v);if(pret||presse||!coulisses.pret||typeof aisance!=='object'||!aisance.etaler)F.finir(p);else{const w=o.travail;etaler((function*(){while(o.travail===w){if(w.next().done)return;yield}})(),'figure'+numero(p))}}
 F.finir=p=>{const w=p.fig?.travail;if(!w)return;while(!w.next().done);if(p.fig.travail===w)p.fig.travail=null}
 F.abimer=(p,bosses,enfle,perdues,ebrechees=0,rougies=0)=>{const o=p.fig;if(!o)return;const V=p.marques?.visage||{},ne=k=>V[k]?.ne??-99;Object.assign(o,{bosses,enfle,ages:{oeilG:ne('oeilG'),oeilD:ne('oeilD'),levre:ne('levre')},bouge9:t+7.5,degonfle:false});o.vaut.levreCote=enfle.levreCote
  if(o.perdues!==perdues||o.ebrechees!==ebrechees||o.rougies!==rougies){Object.assign(o,{perdues,ebrechees,rougies});if(o.masque){Object.assign(o.masque,{perdues,ebrechees,rougies});o.masque.reteint();o.neuf=true}}enfler(o)}
 function enfler(o){
  ecorche.gonfler(o.u,o.bosses,coups.force);let change=false;for(const k of ['oeilG','oeilD','levre']){const x=o.enfle[k]?coups.enfleA(o.enfle[k],o.ages[k]):0,v=o.vaut;if(abs(x-v[k])>.02||x!==v[k]&&(!x||x===o.enfle[k])){v[k]=x;change=true}}
  const w=ease((t-max(o.ages.oeilD,o.ages.oeilG))/2.5);o.u.uMal.value.x=o.enfle.rouge[0]*w;o.u.uMal.value.y=o.enfle.rouge[1]*w;return change}
 const tailleToile=p=>p===a?1024:p===b?768:p.vignette?384:512
 const signeToile=p=>{const v=p.traits;return [v.taches,v.grain,v.grainCote,v.rides,v.fard,v.fardC,JSON.stringify(v.cicatrices||[]),v.encre,v.peinture,v.peintureC,v.peintureCote,v.peau].join()+coups.signePanse(p.marques)}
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
 F.meurtrir=p=>{
  const o=p.fig,m=p.marques,u=o?.u;if(!o?.base||!p.traits||R.software||o.travail)return
  const dur=p.peine10||0,marque=!!m&&(m.n>0),sue=clamp((dur-.25)*1.25),C9=u.uCoup.value;u.uGrain.value.y=dur*.5;u.uGrain.value.z=clamp(dur*.45);C9.z=sue
  if(!marque&&!sue){C9.x=0;o.coupVu='';u.uPlaies.value=u.uHemato.value=teint.blanc();return}
  u.uTuile.value=ecorche.tuile();const teinte9=p.traits.peau+(gore?'g':'');if(o.teinteVue!==teinte9){o.teinteVue=teinte9;ecorche.teindre(u,p.traits.peau,gore)}
  if(!marque){C9.x=1;return}C9.y=coups.fraicheur(m);const signe=coups.signe(p)+p.traits.peau;if(o.coupVu===signe){C9.x=1;return}
  const sur=coups.signe(p,false)+p.traits.peau;if(o.coupVu&&o.coupSur===sur&&abs(t-o.coupQuand)<2){C9.x=1;return}
  const G=(function*(){const b=o.base,q=o.masques??=new ecorche.Masques(p===a||p===b9()?1024:512);q.ouvrir(b.r.S,toile.reperes(b.r.g),o.bosses);yield;yield* coups.etapes(q,m,p.traits.peau,dur);if(p.marques!==m||o.base!==b)return;q.fermer();if(p.face.visible)q.envoyer();o.coupVu=signe;o.coupSur=sur;o.coupQuand=t;u.uPlaies.value=q.X[0];u.uHemato.value=q.X[1];C9.x=1})()
  if(roam?.active||!etale())while(!G.next().done);else etaler(G,'coups'+numero(p))
 }
 const b9=()=>b
 F.preparer=function*(){yield* ecorche.preparer();for(const p of [a,b]){const o=p.fig;if(!o||o.masques)continue;yield;const q=o.masques=new ecorche.Masques(1024);q.ouvrir(null,{},[]);q.fermer();yield;for(const x of [ecorche.tuile(),...q.X]){R.initTexture?.(x);yield}}}
 F.corps=p=>{
  const o=p.fig,v=p.traits,L=v?.corps||[],b=!p.tronc10&&p.corps9?.torse||p.shorts?.children[0];if(!o||!b||R.software)return;if(o.corps&&!o.corps.isSkinnedMesh!==!b.isSkinnedMesh){o.corps.removeFromParent();o.corps.material.dispose();o.corps=null;o.corpsVu=''}
  if(!L.length){if(o.corps)o.corps.visible=false;return}
  if(!o.corps){const {m,u}=teint.matiereCorps();o.corps=b.isSkinnedMesh?new T.SkinnedMesh(b.geometry,m):new T.Mesh(b.geometry,m);if(b.isSkinnedMesh)o.corps.bind(b.skeleton,b.bindMatrix);o.corps.frustumCulled=false;o.corps.userData.bare=true;o.corps.renderOrder=1;o.uc=u;b.add(o.corps)}
  if(o.corps.geometry!==b.geometry)o.corps.geometry=b.geometry;if(o.corps.parent!==b)b.add(o.corps);o.corps.visible=true
  const c=cicatricesCorps.mesurer(b.geometry),s=JSON.stringify([L,v.peau,v.encre,c.cle]);if(o.corpsVu===s)return;o.corpsVu=s;const t=o.toileCorps??=new cicatricesCorps.Toile(512);cicatricesCorps.peindre(t,L,v.peau,v.encre??0x1c2c3c,c);t.fermer();o.uc.uFard.value=t.tf;o.uc.uRelief.value=t.tr;o.uc.uCadre.value.set(c.bas,c.cote)
 }
 F.lierPoil=p=>{
  const u=p.crin?.u;if(!u||!p.fig||typeof crin9!=='object')return;u.uBosse=p.fig.u.uBosse;if(crin9.enfle!==undefined)return
  const pose='vTete9=transformed;',sens='vec3 objectNormal=vec3(normal);';crin9.enfle=crin9.place.includes(pose)&&crin9.normale.includes(sens);if(!crin9.enfle)return
  crin9.sommet+=ecorche.enflure;crin9.place=crin9.place.replace(pose,'transformed+=enfle9;'+pose)
  crin9.normale=crin9.normale.replace(sens,sens+'\n  vec3 enfle9=vec3(0.);vGonfle=vec2(0.);if(brin.w>1.5&&brin.w<3.5)enfle9=1.5*enfler((position-vec3(0.,.1,0.))/1.5,1.,objectNormal);')
 }
 F.humeur=(p,k)=>{if(p.fig)p.fig.but=k}
 const v1=V(),v2=V(),pose={}
 F.vivre=(p,d)=>{
  const o=p.fig;if(!o)return;if(o.travail&&!o.masque)F.finir(p);const m=o.masque;if(!m)return
  if((o.masques?.envoi||o.masques?.du)&&p.face.visible)o.masques.envoyer()
  if(p.marques?.n&&(o.heure=(o.heure||0)-d)<0){o.heure=o.bouge9>t?.4:1.5;F.meurtrir(p)}
  const las=roam?.active?0:clamp(((p.peine10||0)-.45)*2),D9=.15+.22*las,k=(t+o.phase)%(4.3-1.1*las),clin=k<D9?sin(k/D9*PI):o.phase&&k>2.1&&k<2.1+D9?sin((k-2.1)/D9*PI)*(1-.4*las):0,bouge=mines.vers(o.e,hum(o.but),1-exp(-d*(o.but==='aie'?30:15))),gonfle=o.bouge9>t?enfler(o):false
  {const x=roam?.active?0:clamp(((p.peine10||0)-.5)*4);if(abs((o.moite??0)-x)>.001)o.moite=x>(o.moite||0)?min(x,(o.moite||0)+d*.8):x;if(abs((m.trempe||0)-(o.moite||0))>.06||(o.moite||0)===x&&(m.trempe||0)!==x){m.trempe=o.moite||0;o.neuf=true}}
  if(!p.face.visible){if(bouge>.003||clin!==o.clin||gonfle)o.neuf=true}
  else if(bouge>.003||clin!==o.clin||o.neuf||gonfle){Object.assign(pose,o.e);pose.pg=max(pose.pg,clin);pose.pd=max(pose.pd,clin);o.clin=clin;o.neuf=false;m.poser(pose);const g=o.vif.geometry;g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true;if(m.repeinte){m.repeinte=false;const K=g.attributes.fard;K.array.set(m.A.K.subarray(0,K.array.length));K.needsUpdate=true}reglages(o)}
  {const s=souffler(p,o,d);o.u.uSouffle.value=s;o.u.uVie.value.x=m.e.m+s}
  const q=o.oeil;q[3]-=d;let vx=0,vy=0,z=F.cible?.(p)
  if(z){p.face.worldToLocal(v1.set(z[0],z[1],z[2]));v1.y-=.1;const L=v1.length()||1;if(v1.z<-.2*L){vx=clamp(v1.x/L,-.55,.55)*.5;vy=clamp(v1.y/L,-.5,.5)*.45}}
  if(q[3]<=0){const perdu=las*(Math.random()<.4?1:.2);q[3]=(.5+1.6*Math.random())*(1+.8*las);q[0]=(Math.random()-.5)*(z?.06+.34*perdu:.24);q[1]=(Math.random()-.5)*(z?.04:.12)-.14*perdu}
  const w=1-exp(-d*(24-17*las)),r=o.u.uRegard.value,flou=o.but==='ko'||o.but==='sonne';r.x+=(vx+q[0]-r.x)*w;r.y+=(vy+q[1]-(flou?-.12:0)-r.y)*w;o.u.uRegard.value.w+=((o.but==='aie'||flou?.5:o.but==='surpris'||o.but==='furieux'?.32:.42)-r.w)*w*.3
 }
 function souffler(p,o,d){
  const dur=p.peine10||0,M9=o.u.uMal.value,court=clamp((dur-.3)*1.5)*(roam?.active?0:1);if(!court){if(M9.z||M9.w)M9.z=M9.w=0;return 0}
  o.air=(o.air||0)+d*(3.2+2.6*dur);const s=sin(p.choc?.phase??o.air);M9.z=court*max(0,s)*.9;M9.w=court*max(0,-s)*.8;return o.masque.trou[7]?court*(.009+.009*s)*(o.but==='aie'?.3:1):0}
 F.figer=p=>{const o=p.fig;F.finir(p);if(!o.masque)return;while(o.masques?.envoyer());o.e={...hum('calme')};o.masque.poser(o.e);const g=o.vif.geometry;g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true;reglages(o);o.u.uRegard.value.x=o.u.uRegard.value.y=0}
 F.cible=p=>{const q=roam?.active?null:p===a?b:p.cible||a;return q&&q!==p?[q.x,q.floor+1.6,q.z]:null}
 return F
})()
if(R.software){donnerVisage(a,teintesDe(visage));donnerVisage(b,visageDe('Le Heaume Rouge'))}
listeners.push(name=>{if((name==='ready'||name==='round')&&!R.software&&typeof aisance==='object'&&aisance.etaler&&!b.fig?.masques&&typeof document==='object'&&document.createElement)etaler(figure.preparer(),'grain')})
//@@ miroir.js
'use strict'
const psyche=(()=>{
 const {floor,round}=Math,M={rayons:[],vu:'tete',pile:[],suite:null},hexa=c=>'#'+(c>>>0).toString(16).padStart(6,'0')
 const el=(t,cls,txt)=>make(t,cls||'',txt),bouton=(cls,txt,fn)=>{const b=el('button',cls,txt);b.type='button';b.onclick=fn;return b},choisi=(b,on)=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));return b}
 const copie=()=>JSON.stringify(visage),geste={cle:''}
 const retenir=k=>{if(k&&geste.cle===k)return;geste.cle=k;M.pile.push(copie());if(M.pile.length>40)M.pile.shift()}
 const rafraichir=()=>{const r=M.actions;if(r)r.retour.disabled=!M.pile.length}
 function poser(garder=true){visage.fait=true;if(garder)keep.set('visage',visage);donnerVisage(a,teintesDe(visage));M.montre=performance.now()}
 M.mettre=(k,v,{glisse=false,vite=false,fin=false}={})=>{retenir(glisse?k:'');if(fin)geste.cle='';visage[k]=v;figure.brouillon=vite;poser(!vite);if(!vite){figure.brouillon=false}rafraichir()}
 M.retour=()=>{const q=M.pile.pop();if(!q)return;Object.assign(visage,visagePropre(JSON.parse(q)));geste.cle='';poser();foley(700,500,.05,.06);renderSheet()}
 const file=[],photos9=new Map(),cadres={tete:[.5,.05,2.35,0,0],oeil:[.1,.03,1.42,-.03,0,-.33],oeil1:[.32,.03,.80,-.03,.16,-.37],nez:[.82,0,.95,-.09,0,-.40],bouche:[.3,.02,.90,-.205,0,-.38],sourcil:[.12,.05,1.35,.06,0,-.35],oreille:[1.34,.04,1.0,-.055,.42,.11],marque:[.52,.04,1.50,-.02,.08,-.24],marqueG:[-.52,.04,1.50,-.02,-.08,-.24],dos:[2.7,.12,2.6,0,0],dessus:[.5,.6,2.5,.05,0]}
 let modele=null,loge=null;const oeil9=new T.PerspectiveCamera(24,1,.05,14)
 M.vignette=(v,cadre,{poil=false,taille=128}={})=>{
  const cle=JSON.stringify([v,cadre,poil]),deja=photos9.get(cle);if(deja)return deja
  const c=el('canvas','photo'),o={c,v,cadre:cadres[cadre]||cadre,poil,cle};c.width=c.height=taille;c.voeu13=o;graver13(c,'coiffure');if(photos9.size>260)photos9.delete(photos9.keys().next().value);photos9.set(cle,c);file.push(o);return c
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
   const [p9,x9,y9]=nettete.tirage(px),lu=(regarder13??=vide13())(p9,x9,y9,px);if(lu.noire||lu.rien){o.essais=(o.essais||0)+1;o.quand=quand+min(2500,90*o.essais);if(o.essais<12||o.c.isConnected)file.push(o)}else{o.essais=0;g.clearRect(0,0,t9,t9);g.drawImage(p9,x9,y9,px,px,0,0,t9,t9);o.c.dataset.prete='1'}}
  finally{loge.visible=false;R.setScissorTest(false);R.setViewport(0,0,innerWidth,innerHeight);world.background=bg;if(world.fog){world.fog.near=n;world.fog.far=f}R.shadowMap.autoUpdate=S;town.visible=tv;land.visible=lv;a.root.visible=av}
 }
 const fond9m=new T.Color(0x4a5a7c)
 if(!R.software&&typeof C.addEventListener==='function')C.addEventListener('webglcontextrestored',()=>setTimeout(()=>{file.length=0;for(const [cle,c] of [...photos9]){const o=c.voeu13;if(!c.isConnected||!o){photos9.delete(cle);continue}delete c.dataset.prete;o.essais=0;o.quand=0;graver13(c,'coiffure');file.push(o)}},500))
 const A=M.etabli={
  section(titre,...q){const s=el('section','coin');if(titre)s.append(el('h3','',titre));s.append(...q);return s},
  rang(...q){const r=el('div','rangee');r.append(...q);return r},
  tuiles(k,o={}){const g=el('div','tuiles'),L=Object.entries(o.liste||traits[k]),B=[];for(const [id,nom] of L){const b=bouton('tuile','',()=>{M.mettre(k,id);foley(900,600,.04,.06);for(const [q,i] of B)choisi(q,i===id);o.apres?.(id);if(o.relire)renderSheet()});if(!R.software&&o.cadre)b.append(M.vignette({...epure(o.garde),...visageDe9(k,id),...o.v?.(id)},o.cadre,{poil:!!o.poil}));b.append(el('span','',nom));choisi(b,visage[k]===id);B.push([b,id]);g.append(b)}return g},
  mots(k,o={}){const r=el('div','rangee'),B=[];for(const [id,nom] of o.liste||Object.entries(traits[k])){const b=bouton('',nom,()=>{M.mettre(k,id);foley(900,600,.04,.06);for(const [q,i] of B)choisi(q,i===id);if(o.relire)renderSheet()});choisi(b,visage[k]===id);B.push([b,id]);r.append(b)}return r},
  glisse(k,nom,bas,haut,o={}){const {min:m=-1,max:x=1}=o,l=el('label','glisse'),i=el('input'),t=el('span','',nom),d=el('small','',bas),f=el('small','',haut);i.type='range';i.min=m;i.max=x;i.step=(x-m)/80;i.value=visage[k]??0;i.setAttribute('aria-label',nom);if(o.fond)i.style.setProperty('--piste',o.fond)
   const lire=()=>{let v=+i.value;if(m===-1&&abs(v)<.07)v=0;return v};i.oninput=()=>M.mettre(k,lire(),{glisse:true,vite:!o.leger});i.onchange=()=>{M.mettre(k,lire(),{glisse:true,fin:true});if(o.relire)renderSheet()};l.append(t,d,i,f);return l},
  teinte(k,titre,palette,{rien=null,vide=null}={}){
   const s=el('div','teinte'),r=el('div','rangee'),B=[],brut=()=>visage[k],vaut=()=>brut()??vide,H={},maj=()=>{for(const [b,c] of B)choisi(b,brut()===c);const c=vaut();if(c!=null){new T.Color(c).getHSL(H,T.SRGBColorSpace);if(H.s>.04)h9.value=H.h;l9.value=H.l;peindre()}}
   const h9=el('input'),l9=el('input'),peindre=()=>{h9.style.setProperty('--piste','linear-gradient(90deg,#e33,#ec3 17%,#4c4 33%,#3cc 50%,#36d 67%,#c3c 83%,#e33)');const c=new T.Color().setHSL(+h9.value,max(.35,H.s||.6),.5,T.SRGBColorSpace).getHex(T.SRGBColorSpace);l9.style.setProperty('--piste','linear-gradient(90deg,#0b0808,'+hexa(c)+' 50%,#fffaf2)')}
   if(rien!==null){const b=bouton('sans',rien,()=>{M.mettre(k,null);maj()});B.push([b,null]);r.append(b)}
   for(const c of palette){const b=bouton('pastille','',()=>{M.mettre(k,c);foley(900,600,.04,.05);maj()});b.style.setProperty('--c',hexa(c));b.setAttribute('aria-label',titre+' '+hexa(c));B.push([b,c]);r.append(b)}
   for(const [i,nom] of [[h9,'Teinte'],[l9,'Clarté']]){i.type='range';i.min=0;i.max=1;i.step=.005;i.setAttribute('aria-label',titre+' · '+nom);const lire=()=>new T.Color().setHSL(+h9.value,i===h9?max(.42,H.s||.6):(H.s??.6),clamp(+l9.value,.03,.97),T.SRGBColorSpace).getHex(T.SRGBColorSpace);i.oninput=()=>{M.mettre(k,lire(),{glisse:true,vite:true});peindre();for(const [b,c] of B)choisi(b,brut()===c)};i.onchange=()=>{M.mettre(k,lire(),{glisse:true,fin:true});new T.Color(visage[k]).getHSL(H,T.SRGBColorSpace)}}
   const libre=el('div','libre');libre.append(h9,l9);s.append(r,libre);maj();return s},
  bouton,choisi,el,mettre:M.mettre,relire:()=>renderSheet()}
 const epure=garde=>{const v={...visage,peinture:'non',cicatrices:[],fard:'non',nue:false,fait:false,corps:[]};for(const k of garde||[])v[k]=visage[k];return v},visageDe9=(k,id)=>({[k]:id})
 M.rayon=r=>{const i=M.rayons.findIndex(q=>q.id===r.avant);i<0?M.rayons.push(r):M.rayons.splice(i,0,r);return r}
 M.tenue=null
 A.cumul=(k,liste,max9,cadre,photo)=>{
  const L=visage[k]||[],g=el('div','tuiles'),i=q=>L.findIndex(o=>o[0]===q),change=N=>{M.mettre(k,N);renderSheet()}
  for(const [id,o] of Object.entries(liste)){const on=i(id)>=0,b=bouton('tuile','',()=>{foley(on?600:900,on?420:600,.05,.06);if(on&&M.tenue===k+id){M.tenue=null;change(L.filter(q=>q[0]!==id))}else if(on){M.tenue=k+id;renderSheet()}else if(L.length>=max9)say(max9+' au plus. Enlève-en une d\u2019abord.',2);else{M.tenue=k+id;change([...L,[id,1,.6]])}});if(!R.software&&photo)b.append(photo(id));b.append(el('span','',o.nom));choisi(b,on);if(M.tenue===k+id&&on)b.classList.add('tient');g.append(b)}
  const t=L.find(q=>k+q[0]===M.tenue),o=t&&liste[t[0]],S=[]
  if(o){const r=el('div','rangee reglage'),remplace=(j,v)=>change(L.map(q=>q===t?q.map((x,n)=>n===j?v:x):q));r.append(el('strong','',o.nom));if(!o.deux)for(const [n,v] of o.seulcote?[['À gauche',-1],['À droite',1]]:[['À gauche',-1],['À droite',1],['Des deux côtés',0]])if(!(o.oeil&&v===0))r.append(choisi(bouton('',n,()=>remplace(1,v)),t[1]===v));r.append(bouton('ote','Enlever',()=>{M.tenue=null;change(L.filter(q=>q!==t))}));S.push(r)
   if(!o.tatou&&!o.sec){const l=el('label','glisse'),x=el('input');x.type='range';x.min=0;x.max=1;x.step=.05;x.value=t[2];x.setAttribute('aria-label','Ancienneté');x.oninput=()=>{t[2]=+x.value;M.mettre(k,L.map(q=>[...q]),{glisse:true,vite:true})};x.onchange=()=>{t[2]=+x.value;M.mettre(k,L.map(q=>[...q]),{glisse:true,fin:true})};l.append(el('span','','Ancienneté'),el('small','','Fraîche'),x,el('small','','Ancienne'));S.push(l)}}
  return [...S,g]}
 const encres=[0x1c2c3c,0x141014,0x6a1c1c,0x1a4aa8,0x1f6a4a,0x7a3a8a,0xb06a1a],guerre=[0xb02222,0x1a4aa8,0xf2efe6,0x1c1a1e,0xe0a020,0x2a7a4a,0x7a3a9a,0xe8702a,0x58c0d8,0xd85a90],yeux9=[...traits.yeux],levres9=[0xb03a38,0xd0506a,0x8a2a3a,0x6a2438,0xe07a5a,0x3a1a22,0x7a4a9a]
 for(const r of [
  {id:'tete',nom:'Tête',contenu:()=>[A.section('Forme',A.tuiles('tete',{cadre:'tete'})),A.section('Affiner',A.glisse('joues','Joues','Creuses','Rondes'),A.glisse('machoire','Mâchoire','Fine','Large'),A.glisse('menton','Menton','Petit','Fort')),A.section('Oreilles',A.tuiles('oreilles',{cadre:'oreille',garde:['boucles']})),A.section('Boucles d\u2019oreille',A.tuiles('boucles',{cadre:'oreille'}))]},
  {id:'peau',nom:'Peau',contenu:()=>[A.section('Teint',A.glisse('peau','Teint','Clair','Foncé',{min:0,max:7,leger:true,fond:'linear-gradient(90deg,'+traits.peau.map(hexa).join()+')'}),A.glisse('ton','Nuance','Rosé','Doré',{leger:true})),A.section('Taches',A.tuiles('taches',{cadre:'marque'})),A.section('Grain de beauté',A.tuiles('grain',{cadre:'marque',garde:['grainCote'],relire:true}),...visage.grain!=='non'?[A.cote('grainCote')]:[]),A.section('Rides',A.tuiles('rides',{cadre:'marque'}))]},
  {id:'yeux',nom:'Yeux',contenu:()=>[A.section('Forme',A.tuiles('oeil',{cadre:'oeil'})),A.section('Affiner',A.glisse('oeilT','Taille','Petits','Grands'),A.glisse('oeilX','Écart','Serrés','Écartés'),A.glisse('oeilY','Hauteur','Bas','Hauts'),A.glisse('oeilR','Inclinaison','Tombants','Relevés')),A.section('Couleur',A.teinte('iris','Couleur des yeux',yeux9,{vide:traits.yeux[visage.yeux]})),A.section('\u0152il gauche',A.teinte('iris2','Couleur de l\u2019\u0153il gauche',yeux9,{rien:'Comme l\u2019autre',vide:visage.iris??traits.yeux[visage.yeux]})),A.section('Pupille',A.tuiles('pupille',{cadre:'oeil1'})),A.section('Cils',A.tuiles('cils',{cadre:'oeil1'}))]},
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
 M.hasard=(r=Math.random)=>{const un=L=>L[floor(r()*L.length)],cle=k=>un(Object.keys(traits[k])),p=()=>clamp((r()+r()+r()-1.5)*1.1,-1,1),peu=q=>r()<q,C=Object.keys(cicatrices.liste).filter(k=>k!=='bandeau'),L=[];for(let n=peu(.55)?0:1+floor(r()*2.4);n--;)L.push([un(C),r()<.5?1:-1,r()]);if(peu(.08))L.push(['bandeau',r()<.5?1:-1,1])
  return visagePropre({...visage,peau:r()*7,ton:p()*.8,tete:cle('tete'),joues:p(),menton:p(),machoire:p(),oreilles:peu(.6)?'rondes':cle('oreilles'),boucles:peu(.75)?'non':cle('boucles'),nez:cle('nez'),nezT:p()*.8,oeil:oeilAuSort(r),oeilT:p()*.6+.12,oeilX:p()*.7,oeilY:p()*.6,oeilR:p()*.5,iris:null,yeux:floor(r()*7),iris2:peu(.07)?un(traits.yeux):null,pupille:peu(.93)?'ronde':cle('pupille'),cils:cle('cils'),
   sourcil:cle('sourcil'),sourcilT:p()*.6,sourcilY:p()*.5,sourcilC:null,bouche:cle('bouche'),levres:peu(.85)?null:un(levres9),taches:peu(.7)?'non':cle('taches'),grain:peu(.75)?'non':cle('grain'),grainCote:r()<.5?1:-1,rides:peu(.65)?'non':cle('rides'),fard:peu(.82)?'non':cle('fard'),peinture:peu(.72)?'non':cle('peinture'),peintureC:un(guerre),peintureCote:r()<.5?1:-1,cicatrices:L,coupe:cle('coupe'),cheveux:floor(r()*traits.cheveux.length),corps:visage.corps,barbe:peu(.55)?'non':cle('barbe'),...M.hasardPoil?.(r)})}
 M.ouvrir=(body,cta)=>{
  cta.hidden=true;if(M.hautDe!==M.vu){M.hautDe=M.vu;M.haut=0}const haut=M.haut;body.className='pane miroir';$('#sheetNote').textContent='Tout est gratuit. Ton visage se voit quand ton heaume cède.'
  const r=M.rayons.find(q=>q.id===M.vu)||M.rayons[0],barre=el('div','rayons'),vitre=el('div','vitre');for(const q of M.rayons)barre.append(choisi(bouton('',q.nom,()=>{M.vu=q.id;M.tenue=null;foley(1000,700,.04,.05);renderSheet()}),q===r))
  vitre.append(...r.contenu(A));const retour=bouton('','Annuler',M.retour),hasard=bouton('gold','Au hasard',()=>{retenir('');Object.assign(visage,M.hasard());poser();tone(520,780,.12,'triangle',.06);renderSheet()}),nue=choisi(bouton('','Tête nue en ville',()=>{retenir('');visage.nue=!visage.nue;poser();renderSheet()}),visage.nue);retour.disabled=!M.pile.length;M.actions={retour}
  const pied=el('div','pied');pied.append(retour,hasard,nue);body.replaceChildren(barre,vitre,pied);vitre.scrollTop=haut;vitre.onscroll=()=>{M.haut=vitre.scrollTop}; const on=barre.querySelector('.on');if(on&&barre.scrollTo)barre.scrollLeft=on.offsetLeft-barre.clientWidth/2+on.offsetWidth/2
 }
 const tours={tete:.35,nez:.75,marques:.45,peintures:.35,yeux:.12,sourcils:.12,bouche:.3,cheveux:.3,barbe:.3,corps:.1},ouvert=()=>sheet?.tab==='visage'&&sheet.turn!==undefined&&roam.active
 let monte=0
 if(typeof aim==='function'){const cadre=aim;aim=function(){cadre();M.cadrer()}}
 const devetir=()=>{const nu=ouvert()&&M.vu==='corps';if(nu&&a.outfit==='armure')wear(a,'short',false);else if(!nu&&M.nu&&a.outfit!=='armure')wear(a,'armure',true);M.nu=nu;if(M.vu!=='corps')M.tourne=0}
 M.cadrer=()=>{devetir();if(!ouvert())return;const tel=(innerWidth<=680&&innerHeight>innerWidth*.8),b=gateAngle+sheet.shop.facing,pres=['yeux','sourcils','nez','bouche'].includes(M.vu);sheet.zoom=M.vu==='corps'?tel?3.1:2.1:pres?tel?2.95:2:tel?3.35:2.35;sheet.pitch=.03;sheet.turn=b+.1+(M.tourne||0);sheet.yaw=b+PI+.1+(tours[M.vu]||.3)}
 if(typeof direct==='function'){const dirige=direct;direct=function(d){dirige(d);const but=ouvert()?(M.vu==='corps'?.30:.36)-((innerWidth<=680&&innerHeight>innerWidth*.8)?.1:0):0;monte=abs(monte-but)<.002?but:mix(monte,but,min(1,d*4.5));if(monte)focus.y=monte}}
 listeners.push(name=>{if(name==='draw'&&M.nu&&!ouvert())devetir();if(name==='draw'&&!R.software&&sheet?.tab==='visage'&&file.length&&!(M.pas=1-(M.pas||0)))tirer()})
 M.file=file;return M
})()
wares.visage={label:'Visage',items:{}}
panes.visage=(body,cta)=>{psyche.ouvrir(body,cta);psyche.cadrer()}
const allerMiroir=()=>{const d=doors.find(o=>o.id==='armoire');if(!d)return;if(typeof etages==='object'){if(d.piece&&d.piece!=='logis')etages.aller(d.piece);if(!d.piece){d.open();return}}const w=toWorld(d.x,d.z-.4);a.x=w.x;a.z=w.z;here=toTown(a.x,a.z);d.open()}
//@@ plaies.js
'use strict'
const rouge9=0xb01c2a,sombre9=0x6a0f1c,linge9=0xf2dfba,bleuit=9
const plan9={lame:['arcade+','joue+','nez','front','levre','menton'],choc:['oeil+','pommette+','arcade+','nez','levre','machoire+','front','menton']}
const neuf9=()=>({visage:{},corps:{},n:0,dents:0,terre:0,gouttes:0}),teinte9=c=>{const o=new T.Color(c);return [o.r,o.g,o.b]},fondu=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]
const clarte=s=>{const [r,g,b]=teinte9(s);return .2126*r+.7152*g+.0722*b}
const tonBleu=(s,age)=>{const clair=clarte(s)>.2,p=teinte9(s);return age>1?fondu(p,teinte9(clair?0x4a1656:0x2c0c3c),.9):age?fondu(p,teinte9(clair?0x7a2f92:0x5a2470),clair?.82:.76):fondu(p,teinte9(clair?0xd8384a:0xc02a30),clair?.76:.7)}
const boue9=(s,p)=>clarte(s)>.12?fondu(p,teinte9(0x553417),.78):fondu(p,teinte9(0xb38a58),.42)
const cotePlaie=(p,cote,h)=>cote*cos(p.h-h)>0?1:-1
function marquer(p,type,cote=1,fort=1){
 const m=p.marques??=neuf9(),cle=cote>0?'D':'G',plan=plan9[type].map(k=>k.replace('+',cle));m.pire??=cote>0?1:-1
 const cache=p.traits?.bandeau||0,plafond=k=>{const f=/[a-z][DG]$/.test(k)?k.at(-1)==='D'?1:-1:0;return f&&(f!==m.pire||cache&&f!==cache&&k.startsWith('oeil'))?2:3}
 for(let i=0;i<fort;i++){
  const V=m.visage,libres=plan.filter(k=>(V[k]?.n||0)<plafond(k));if(!libres.length)break
  const k=libres[Math.random()<.6?0:Math.floor(Math.random()*min(4,libres.length))],o=m.visage[k]??={n:0,type,ne:t};o.n++;o.ne=t;if(type==='lame')o.type='lame';m.n++
  if(k==='levre'&&o.n>1||k==='nez'&&o.n>2)sauterDent(p)
  if(k==='nez'&&o.n>1)m.larmes=true
 }
 p.aPeindre=true;p.muri=false
}
function marquerCorps(p,z,type,n=1){const m=(p.marques??=neuf9()).corps[z]??={lame:0,choc:0,ne:t};m[type]=min(3,m[type]+n);m.ne=t;p.marques.n++;p.aPeindre=true;p.muri=false}
function salir(p,k){const m=p.marques??=neuf9();m.terre=min(3,m.terre+k);m.n++;p.aPeindre=true}
const oeuf9=(cx,cy,cz,rx,ry,rz)=>(x,y)=>{const u=(x-cx)/rx,v=(y-cy)/ry,w=-sqrt(max(.03,1-u*u-v*v));return [x,y,cz+rz*w,u/rx,v/ry,w/rz]}
function sommet9(M,S,x,y,leve,c,gx=0,gy=0){const [X,Y,Z,a,b,d]=S(x,y),L=hypot(a,b,d);M.r=c[0];M.g=c[1];M.b=c[2];return M.vert(X+a/L*leve,Y+b/L*leve,Z+d/L*leve,a/L-gx,b/L-gy,d/L,0,0,0)}
const couche=(x,y,rx,ry,c,o={})=>({x,y,rx,ry,c,k:.85,bord:.35,relief:0,rude:.12,g:x*37+y*91,ca:cos(o.rz||0),sa:sin(o.rz||0),...o})
const loin9=(o,x,y)=>{const X=x-o.x,Y=y-o.y,a=(X*o.ca+Y*o.sa)/o.rx,b=(Y*o.ca-X*o.sa)/o.ry,q=a*a+b*b;if(q>1.8225)return 2;const r=sqrt(q);if(!o.rude)return r;const h=atan2(b,a);return r*(1+o.rude*(sin(3*h+o.g)+.6*sin(5*h+2.1*o.g)+.4*sin(9*h+3.7*o.g)))}
const part9=(o,x,y)=>{const u=loin9(o,x,y);return u>=1?0:o.k*(1-ease((u-o.bord)/(1-o.bord)))}
const haut9=(L,x,y)=>{let h=0;for(let i=0;i<L.length;i++){const o=L[i],X=x-o.x,Y=y-o.y,a=(X*o.ca+Y*o.sa)/o.rx,b=(Y*o.ca-X*o.sa)/o.ry,q=a*a+b*b;if(q<1)h+=o.relief*(1-q)*(1-q)}return h}
const ton9=(L,peau,x,y)=>{let r=peau[0],g=peau[1],b=peau[2];for(let i=0;i<L.length;i++){const k=part9(L[i],x,y);if(k>0){const c=L[i].c;r+=(c[0]-r)*k;g+=(c[1]-g)*k;b+=(c[2]-b)*k}}return [r,g,b]}
const enflee=(S,L9)=>{const L=L9.filter(o=>o.relief);return (x,y)=>{const q=S(x,y),h=haut9(L,x,y);if(!h)return q;const e=.012,l=hypot(q[3],q[4],q[5]),a=q[3]/l,b=q[4]/l,d=q[5]/l,gx=(haut9(L,x+e,y)-haut9(L,x-e,y))/(2*e),gy=(haut9(L,x,y+e)-haut9(L,x,y-e))/(2*e);return [q[0]+a*h,q[1]+b*h,q[2]+d*h,a-gx,b-gy,d]}}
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
function tache(M,S,cx,cy,rx,ry,tons,{relief=0,leve=.003,rz=0,n=22,k=7,plat=.85}={}){
 const s=sin(rz),c=cos(rz),R0=M.n;for(let i=0;i<=k;i++){const u=i/k,q=u*(tons.length-1),a=min(tons.length-2,Math.floor(q)),col=fondu(tons[a],tons[a+1],ease(q-a)),b=relief*(1-u*u)**2,dh=-4*u*(1-u*u)*relief
  for(let j=0;j<n;j++){const h=j*tau/n,X=rx*u*cos(h),Y=ry*u*sin(h),nx=dh*cos(h)/rx,ny=dh*sin(h)/ry;sommet9(M,S,cx+X*c-Y*s,cy+X*s+Y*c,leve*(1-plat*u*u)+b,col,nx*c-ny*s,nx*s+ny*c)}}
 for(let i=0;i<k;i++)for(let j=0;j<n;j++){const a=R0+i*n+j,b=R0+i*n+(j+1)%n;if(i)M.tri(a,b,b+n);M.tri(a,b+n,a+n)}
}
function trait9(M,S,pts,l,tons,{leve=.004,bout=1,profil=u=>sin(PI*clamp(u,.02,.98))**.55,n=14,creux=0}={}){
 const at=u=>{const q=u*(pts.length-1),i=min(pts.length-2,Math.floor(q)),f=q-i,P=pts[max(0,i-1)],A=pts[i],B=pts[i+1],N=pts[min(pts.length-1,i+2)];return [0,1].map(d=>.5*(2*A[d]+(B[d]-P[d])*f+(2*P[d]-5*A[d]+4*B[d]-N[d])*f*f+(3*A[d]-P[d]-3*B[d]+N[d])*f**3))}
 const w=tons.length,R0=M.n;for(let i=0;i<=n;i++){const u=i/n,[x,y]=at(u),[X,Y]=at(min(1,u+.02)),[x2,y2]=at(max(0,u-.02)),L=hypot(X-x2,Y-y2)||1,px=-(Y-y2)/L,py=(X-x2)/L,e=l*profil(u)*bout
  for(let j=0;j<w;j++){const v=j/(w-1)*2-1;sommet9(M,S,x+px*e*v,y+py*e*v,leve*(1-v*v*.9)-creux*(1-abs(v)),tons[j])}}
 for(let i=0;i<n;i++)for(let j=0;j<w-1;j++){const a=R0+i*w+j;M.tri(a,a+1,a+w);M.tri(a+1,a+w+1,a+w)}
}
const dunTrait=f=>(...x)=>{const g=f(...x);let r;do r=g.next();while(!r.done);return r.value}
const dents9=[];let dentMesh=null
const moulerDent=()=>{if(!dentMesh){const M=new Mason(true);M.ball(0,0,0,.03,.04,.024,0xfff8ea,0,8);M.lathe(0,-.05,0,[[.008,0],[.022,.03]],0xf1e2c4,0,6);dentMesh=M.geometry()}return dentMesh}
function sauterDent(p){
 const m=p.marques;if(!m||m.dents>4||R.software||!p.face.visible&&!p.corps?.tete&&p.head.visible)return
 m.dents++;p.aPeindre=true;signal('quenotte',{p});moulerDent()
 let o=dents9.find(o=>!o.vie);if(!o){if(dents9.length>5)return;o={g:new T.Mesh(dentMesh,p.tete.material)};o.g.frustumCulled=false;world.add(o.g);dents9.push(o)}
 const h=p.h+.5*(Math.random()-.5);Object.assign(o,{vie:5,x:p.x-.42*sin(p.h),y:p.floor+1.42,z:p.z-.42*cos(p.h),vx:-sin(h)*(1.8+Math.random()),vy:2.6+Math.random(),vz:-cos(h)*(1.8+Math.random()),r:9+8*Math.random()});o.g.visible=true;fight.remue?.('eclat',p)||foley(2600,1500,.05,.12)
}
const lieux9={choc:[[.14,.42],[-.18,.31],[.06,.2]],lame:[[-.02,.37,.5],[.12,.27,-.6],[-.14,.22,.3]]}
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
const toiles9=[]
function peindre(p){
 p.aPeindre=false;if(R.software||!p.tete)return;const m=p.marques??=neuf9(),s=p.skinMat.color.getHex(),V=p.toile9??={},age=o=>t-o.ne>bleuit?'v':'r'
 p.peinteA=t
 const demande=(cle,signe,parent,trace)=>{if(V[cle]===signe)return;V[cle]=signe;const i=toiles9.findIndex(o=>o.p===p&&o.cle===cle&&!o.g);if(i>=0)toiles9.splice(i,1);if(trace)toiles9.push({p,cle,parent,trace,s:signe});else{for(const o of toiles9)if(o.p===p&&o.cle===cle)o.nul=true;poser9(p,cle,parent(),null)}}
 coups.peindre(p)
 if(!p.peau10&&!p.corps9)for(const z of spots9)if(z!=='tete'){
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
const tacher=(p,sang,terre=0)=>{const o=p.sali9??={sang:0,terre:0};o.sang=clamp(o.sang+sang);o.terre=clamp(o.terre+terre)}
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
  if(z==='tete'){if(e.spot.nu){marquer(p,lame?'lame':'choc',cote,lourd?3:2);if(!lame&&lourd&&Math.random()<.6)sauterDent(p)}else if(lourd)marquer(p,'choc',cote,1)}
  else if(e.spot.nu){if(lame)marquerCorps(p,z,'lame');else{p.bleus[z]=(p.bleus[z]||0)+1;marquerCorps(p,z,'choc',lourd?2:1)}}
  else if(lourd){p.bleus[z]=(p.bleus[z]||0)+.5;marquerCorps(p,z,'choc')}
  if(e.spot.nu&&lame)for(const o of [p,q])if(o.face.visible){(o.marques??=neuf9()).gouttes+=o===p?2:1;o.marques.n++;o.aPeindre=true}
  if(z!=='tete'&&p.face.visible&&Math.random()<.3)marquer(p,lame?'lame':'choc',cote,1)
 }
 else if(name==='tapis'){marquer(e.p,'choc',Math.random()<.5?-1:1,e.n>1?4:3);if(e.n>1){marquer(e.p,'lame',1,2);sauterDent(e.p)}tacher(e.p,.16,.2)}
 else if(name==='gore')for(const p of fighters)p.aPeindre=true
 else if(name==='tick'){
  for(const p of fighters){if(p.k==='fall'&&p.bounces>0){if(!p.roule9){p.roule9=true;salir(p,.55);tacher(p,0,.22)}}else if(p.k!=='fall')p.roule9=false}
  for(const o of dents9)if(o.vie>0){o.vie-=e.d;o.vy-=14*e.d;o.x+=o.vx*e.d;o.y+=o.vy*e.d;o.z+=o.vz*e.d;const sol=level(o.x,o.z)+.03;if(o.y<sol){o.y=sol;o.vy=o.vy<-1?-o.vy*.4:0;o.vx*=.6;o.vz*=.6;o.r*=.5}o.g.rotation.x+=o.r*e.d;o.g.rotation.z+=o.r*.7*e.d;o.g.position.set(o.x,o.y,o.z);if(o.vie<=0){o.vie=0;o.g.visible=false}}
 }
 else if(name==='draw'&&!R.software)for(const p of fighters){
  if(p.face.visible)figure.humeur(p,coups.mineDe(p))
  const S=p.cloak?.userData.scars.sali?.value,o=p.sali9;if(S&&o){const sg=gore?o.sang:0;S.x+=(sg-S.x)*.12;S.y+=(o.terre-S.y)*.12;capeSale(p,sg,o.terre)}
  if(!p.marques?.n&&!p.peine10&&!fatigue(p))continue
  const dur=roam?.active?0:Math.round(5*fatigue(p))/5;if(dur!==p.peine10){p.peine10=dur;p.dur9=.45*dur;p.aPeindre=true}
  if(!p.aPeindre&&p.marques?.n&&!p.muri&&t-(p.peinteA||0)>bleuit+.5){p.muri=true;p.aPeindre=true}
  if(p.aPeindre&&(p.face.visible||p.shorts.visible||p.hands.some(o=>o.nu)||p.legs.some(o=>o.nu)))peindre(p);else voirMarques(p)
 }
 if(name==='draw'&&!R.software){if(toiles9.length)avancerToiles(2.5)}
})
//@@ coiffures.js
'use strict'
const deg9=PI/180,NOEUDS9=5
const dir9=p=>{const l=hypot(p[0],p[1],p[2])||1;return [p[0]/l,p[1]/l,p[2]/l]}
const cr9=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t)
function* sonder9(C){
 if(C.relief9)return
 const O=typeof tetes==='object'?tetes.O:[0,0,0],nh=60,ne=30,R9=new Float32Array((nh+1)*(ne+1));for(let j=0;j<=ne;j++){for(let i=0;i<nh;i++){const q=C.peau(-PI+tau*i/nh,-PI/2*.99+PI*.99*j/ne);R9[j*(nh+1)+i]=hypot(q[0]-O[0],q[1]-C.y-O[1],q[2]-O[2])}if(j%3===2)yield}
 for(let j=0;j<=ne;j++)R9[j*(nh+1)+nh]=R9[j*(nh+1)]
 C.relief9={O,rayon(h,e){const x=((h/tau+.5)%1+1)%1*nh,y=clamp((e/(PI*.99)+.5)*ne,0,ne),i=min(nh-1,Math.floor(x)),j=min(ne-1,Math.floor(y)),f=x-i,g=y-j,o=j*(nh+1)+i;return (R9[o]*(1-f)+R9[o+1]*f)*(1-g)+(R9[o+nh+1]*(1-f)+R9[o+nh+2]*f)*g}}
}
const dun9=g=>{let r;while(!(r=g.next()).done);return r.value},relief9=C=>{if(!C.relief9)dun9(sonder9(C));return C.relief9}
const langue9=(r,dir,L,{couche=.5,cote=0,grain=0}={})=>{const g=grain*6.28;return u=>{const m=u-.10*u*u*u,b=couche*(u**1.6-.42*ease((u-.60)/.40)*u)+.055*u*sin(u*6.2+g*1.7),s=.075*sin(u*5.6+g)*u;return [r[0]+L*(dir[0]*m+cote*u**1.4+s),r[1]+L*(dir[1]*m+.08*u**5),r[2]+L*(dir[2]*m+b)]}}
const ventre9=(u,v=.3)=>(1-u)**.74*(.50+.80*sin(PI*min(1,u/v)*.5)**1.3-.30*ease((u-v)/.34)+.34*sin(PI*clamp((u-.46)/.54)))
class Perruque{
 constructor(C,fin=true,graine=7,nord=false){
  this.C=C;this.relief=relief9(C);this.fin=fin;this.nord=nord;this.r=dice(graine);this.n=0;this.cap=3000;this.idx=[];this.code=0;this.num=0;this.chaines={};this.teinte=[0,1];this.B=.5;this.bords=new Map()
  for(const [k,w] of Perruque.champs)this[k]=new Float32Array(this.cap*w)
 }
 static champs=[['P',3],['N',3],['F',4],['Q',4],['V',4],['H',4]]
 grandir(){this.cap*=2;for(const [k,w] of Perruque.champs){const a=new Float32Array(this.cap*w);a.set(this[k]);this[k]=a}}
 sommet(p,n,t,u,x,ombre,v,h){
  if(this.n>=this.cap)this.grandir();const i=this.n++,a=i*3,b=i*4,l=1/(hypot(n[0],n[1],n[2])||1)
  this.P[a]=p[0];this.P[a+1]=p[1];this.P[a+2]=p[2];this.N[a]=n[0]*l;this.N[a+1]=n[1]*l;this.N[a+2]=n[2]*l
  this.F[b]=t[0];this.F[b+1]=t[1];this.F[b+2]=t[2];this.F[b+3]=mix(this.teinte[0],this.teinte[1],u)
  this.Q[b]=x;this.Q[b+1]=this.num;this.Q[b+2]=ombre;this.Q[b+3]=this.code;if(v)for(let k=0;k<4;k++)this.V[b+k]=v[k];if(h)for(let k=0;k<4;k++)this.H[b+k]=h[k];return i
 }
 tri(a,b,c){this.idx.push(a,b,c)}
 peau(h,e,k=0){const a=h*deg9,b=clamp(e,-88,88)*deg9,{O,rayon}=this.relief,q=rayon(a,b)+k,c=cos(b);return [O[0]+c*sin(a)*q,O[1]+sin(b)*q,O[2]-c*cos(a)*q,k]}
 vers(p){const O=this.relief.O,x=p[0]-O[0],y=p[1]-O[1],z=p[2]-O[2],d=hypot(x,y,z)||1e-6;return [atan2(x,-z),Math.asin(clamp(y/d,-1,1)),d]}
 epi(g,f,k=0){
  const a=f*this.bord(g),h=g*deg9,B=this.B,S=sin(a),X=S*sin(h),Y=cos(a)*cos(B)+S*cos(h)*sin(B),Z=cos(a)*sin(B)-S*cos(h)*cos(B);return this.peau(atan2(X,-Z)/deg9,Math.asin(clamp(Y,-1,1))/deg9,k)
 }
 lat(t,v,k=0){const C=this.C,a=t*deg9,b=v*deg9,X=sin(a),Y=cos(a)*sin(b),Z=-cos(a)*cos(b);return this.peau(atan2(X,-Z)/deg9,Math.asin(clamp(Y,-1,1))/deg9,k)}
 bord(g){
  const q=((Math.round(g/5)*5)%360+360)%360,b=(q,L=this.bords)=>{const cle=q+'/'+this.B;let a=L.get(cle);if(a===undefined){const h=q*deg9,B=this.B;let lo=.4,hi=2.9;for(let i=0;i<18;i++){a=(lo+hi)/2;const S=sin(a),X=S*sin(h),Y=cos(a)*cos(B)+S*cos(h)*sin(B),Z=cos(a)*sin(B)-S*cos(h)*cos(B);Math.asin(clamp(Y,-1,1))>this.C.lisiere(atan2(X,-Z))?lo=a:hi=a}L.set(cle,a)}return a}
  const lo=Math.floor(g/5)*5,f=(g-lo)/5;return mix(b((lo%360+360)%360),b(((lo+5)%360+360)%360),f)
 }
 dehors(p){const C=this.C,plat=clamp(1+(p[1]+.12)*4,0,1);return [p[0]/C.rx**2,p[1]*plat/C.ry**2,(p[2]-C.z)/C.rz**2]}
 chemin(L,n,ecart=.004,marge=.024){
  const m=L.length-1,C=this.C,pts=[],at=(u,i=min(m-1,Math.floor(u*m)),t=u*m-i)=>{const a=L[max(0,i-1)],b=L[i],c=L[i+1],d=L[min(m,i+2)],p=[0,1,2].map(q=>cr9(a[q],b[q],c[q],d[q],t)),colle=b[3]!==undefined&&c[3]!==undefined,k=colle?cr9(a[3]??b[3],b[3],c[3],d[3]??c[3],t):ecart,O=this.relief.O,[h,b9,e]=this.vers(p),r=this.relief.rayon(h,b9),but=colle?r+k:max(e,r+k),s=but/e,q=[O[0]+(p[0]-O[0])*s,O[1]+(p[1]-O[1])*s,O[2]+(p[2]-O[2])*s];if(ecart>-1&&q[1]<-.155){const d=hypot(q[0],q[2]),n=habit9(atan2(q[0],-q[2])/deg9,q[1],this.nord)+marge;if(d<n){q[0]*=n/d;q[2]*=n/d}}return q}
  const N9=max(10,n*2),S=[at(0)],D=[0];for(let i=1;i<=N9;i++){const p=at(i/N9),o=S[i-1];S.push(p);D.push(D[i-1]+hypot(p[0]-o[0],p[1]-o[1],p[2]-o[2]))}
  const tot=D[N9];for(let i=0,j=0;i<=n;i++){const d=tot*i/n;while(j<N9-1&&D[j+1]<d)j++;const f=clamp((d-D[j])/(D[j+1]-D[j]||1));pts.push([0,1,2].map(q=>mix(S[j][q],S[j+1][q],f)))}
  pts.long=tot;return pts
 }
 meche(L,l,o={}){
  const {e=.55,ferme=false,bout='pointe',vrille=0,noue=null,racine=.62,vol=.34,pointe=1.35,fil=.72,ombre=1,chaine=null,souple=1,defait=null,cache=false,chair=null}=o
  const fin=this.fin,film=this.film&&!(o.brut||o.travers||o.avance||o.nuit),[n9,k9,k5]=this.film===2?[1.8,8,6]:[2.5,10,8],n=max(2,Math.round((o.n||7)*(fin?film?n9:1:.5))),K=ferme?(fin?this.film?k9:o.K||6:4):(fin?this.film?k5:o.K||5:3),P=o.brut?L:this.chemin(L,n,o.ecart,o.marge),m=P.length-1;this.num=(o.groupe??this.r()*.99)+(o.motif||0);const id=this.num,first=this.n,code0=this.code;if(o.code!==undefined)this.code=o.code
  const nait=o.nait||0,large=o.large||(u=>(u<nait?sqrt(1-(1-u/nait)**2):1)*(racine+(1-racine)*ease(u/vol))*(bout==='coupe'?1:bout==='rond'?sqrt(max(0,1-max(0,(u-.72)/.28)**2)):(1-u**pointe)**fil))
  let Bx=0,By=0,Bz=0;const D=defait===null?(this.r()<.5?1:-1)*(.5+this.r()):0,seuil=Math.floor(this.r(0,3)),leve=this.r(-.2,.6)
  for(let i=0;i<=m;i++){
   const u=i/m,p=P[i],w9=o.ample||1,q=P[min(m,i+w9)],z=P[max(0,i-w9)];let tx=q[0]-z[0],ty=q[1]-z[1],tz=q[2]-z[2],s=1/(hypot(tx,ty,tz)||1);tx*=s;ty*=s;tz*=s
   let [nx,ny,nz]=o.face?o.face(u,p,i):this.dehors(p);let d=nx*tx+ny*ty+nz*tz;nx-=d*tx;ny-=d*ty;nz-=d*tz;s=hypot(nx,ny,nz);if(s<1e-4){nx=-ty;ny=tx;nz=0;s=hypot(nx,ny)||1}nx/=s;ny/=s;nz/=s
   let bx=ty*nz-tz*ny,by=tz*nx-tx*nz,bz=tx*ny-ty*nx;if(o.travers){const [q,k]=o.travers(i);[bx,by,bz]=dir9([mix(bx,q[0],k),mix(by,q[1],k),mix(bz,q[2],k)])}if(i&&bx*Bx+by*By+bz*Bz<0&&!vrille&&!o.face){bx=-bx;by=-by;bz=-bz;nx=-nx;ny=-ny;nz=-nz}Bx=bx;By=by;Bz=bz
   if(vrille){const a=vrille*u+(o.phase||0),c=cos(a),w=sin(a);[bx,by,bz,nx,ny,nz]=[bx*c+nx*w,by*c+ny*w,bz*c+nz*w,nx*c-bx*w,ny*c-by*w,nz*c-bz*w]}
   let cx=p[0],cy=p[1],cz=p[2];if(noue){const a=noue[1]*tau*u+(noue[2]||0),R9=noue[0]*(noue[3]?noue[3](u):ease(u/.2)),c=cos(a)*R9,w=sin(a)*R9;cx+=bx*c+nx*w;cy+=by*c+ny*w;cz+=bz*c+nz*w}
   const U9=o.avance?o.avance(i):u,w=max(1e-5,l*large(u)),h=min(w*e,o.epais||9),dw=(large(min(1,u+.03))-large(max(0,u-.03)))*l/(.06*P.long||1),pl=(o.creux||0)*w
   const vif=this.vif(chaine,cx,cy,cz,u,souple,P.long),des=defait===null?[bx*D*.085*u*u+nx*leve*.1*u,by*D*.085*u*u+ny*leve*.1*u-.03*u*u,bz*D*.085*u*u+nz*leve*.1*u,seuil]:defait?defait(u,[cx,cy,cz],[bx,by,bz],[nx,ny,nz]):null,sombre=o.nuit?o.nuit(u,i):ombre*mix(cache?.42:.66,1,ease(u/.38))
   if(i===m&&bout==='pointe'){const k=this.sommet([cx,cy,cz],[nx+tx*.6,ny+ty*.6,nz+tz*.6],[tx,ty,tz],U9,0,sombre,vif,des);const r0=first+(m-1)*K;for(let j=0;j<K-(ferme?0:1);j++)this.tri(r0+j,r0+(j+1)%K,k);break}
   for(let j=0;j<K;j++){
    const a=ferme?j/K*tau:j/(K-1)*PI,co=-cos(a),si=sin(a),bas=si<-.01&&!o.spire,z9=o.spire?1+o.spire[0]*cos(a-tau*o.spire[1]*u):1,b=co*w*z9,g=(bas?si*.5:si)*h*z9-(ferme?0:.3*h)-pl*(1-co*co),N=[bx*co/w+nx*si/h,by*co/w+ny*si/h,bz*co/w+nz*si/h],L9=1/(hypot(...N)||1),sl=clamp(dw,-1.2,1.2)
    this.sommet([cx+bx*b+nx*g,cy+by*b+ny*g,cz+bz*b+nz*g],[N[0]*L9-tx*sl,N[1]*L9-ty*sl,N[2]*L9-tz*sl],[tx,ty,tz],U9,co,sombre*(bas?.55:1-.34*co**4),vif,des)
   }
   if(i)for(let j=0;j<K-(ferme?0:1);j++){const A=first+(i-1)*K+j,A1=first+(i-1)*K+(j+1)%K,C9=A+K,C1=A1+K;this.tri(A,A1,C9);this.tri(A1,C1,C9)}
  }
  if(bout!=='pointe'){
   const r0=first+m*K,p=P[m],o9=P[m-1],T9=[p[0]-o9[0],p[1]-o9[1],p[2]-o9[2]],s=1/(hypot(...T9)||1),t=T9.map(x=>x*s);let c=[0,0,0];for(let j=0;j<K;j++)for(let q=0;q<3;q++)c[q]+=this.P[(r0+j)*3+q]/K
   const g=l*.18*large(1),k=this.sommet([c[0]+t[0]*g,c[1]+t[1]*g,c[2]+t[2]*g],t,t,1,0,.8*ombre,[...this.V.slice(r0*4,r0*4+4)],[...this.H.slice(r0*4,r0*4+4)]);for(let j=0;j<K-(ferme?0:1);j++)this.tri(r0+j,r0+(j+1)%K,k)
  }
  if(o.folle!==undefined){const q=P[0];for(let i=first;i<this.n;i++){const a=i*3,b=i*4;for(let k=0;k<3;k++){this.H[b+k]=this.P[a+k]-q[k];this.P[a+k]=q[k]}this.H[b+3]=o.folle}}
  this.num=id;this.code=code0;return P
 }
 vif(c,x,y,z,u,souple,long){
  if(c===null||!this.chaines[Math.floor(c)])return [0,u*(NOEUDS9-1),souple*min(1,long*2.2)*u,.4*souple*u*u]
  const R9=this.chaines[Math.floor(c)];let best=9,t=0;for(let i=0;i<NOEUDS9-1;i++){const a=R9[i],b=R9[i+1],dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],f=clamp(((x-a[0])*dx+(y-a[1])*dy+(z-a[2])*dz)/(dx*dx+dy*dy+dz*dz||1)),d=hypot(x-a[0]-dx*f,y-a[1]-dy*f,z-a[2]-dz*f);if(d<best-1e-5){best=d;t=i+f}}
  return [c,t,1,.35*souple*(t/(NOEUDS9-1))]
 }
 chaine(i,L){const n=this.chemin(L.map(p=>p.slice(0,3)),NOEUDS9-1,-9);this.chaines[i]=n.map(p=>[...p]);return n}
 cuir({k=.006,f1=1.03,d=null,code=2,nu=30,nv=9,ombre=.62,motif=0,chaud=null}={}){
  const F=this.fin;nu=F?nu:Math.round(nu*.55);nv=F?nv:Math.round(nv*.5);const first=this.n,a=this.code;this.code=code;this.num=.5
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
   const g=-180+360*i/nu,f=f1*(j/nv)**.9,ici=this.vers(this.epi(g,f,0)),dru=code===2&&d?ease(d(g,f,ici[0]/deg9,ici[1]/deg9)*1.25):1,kk=(typeof k==='function'?k(g,f):k)*mix(.4,1,dru),p=this.epi(g,f,kk),n=this.dehors(p),q=this.epi(g,f+.03,kk),t=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],s=1/(hypot(...t)||1),[h9,e9]=this.vers(p),h=h9/deg9,e=e9/deg9
   const bord=1-ease((f-.93)/.09),D=d?d(g,f,h,e)*(d.nu?1:bord):bord;this.sommet(p,n,t.map(x=>x*s),clamp(f*.4),D,ombre,[0,0,0,0],code===2||code===3?[h/180,e/90,motif,chaud?chaud(h,e)*bord:0]:[0,0,0,3])
  }
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const A=first+j*(nu+1)+i,B=A+nu+1;if(j)this.tri(A,A+1,B);this.tri(A+1,B+1,B)}
  this.code=a
 }
 tube(P,r,{K=6,code=7,boucle=false,ombre=1,chaine=null,plat=1,face=null}={}){
  const F=this.fin,a=this.code;this.code=code;this.num=this.r();K=F?K:max(3,Math.round(K*.7));const m=P.length-1,first=this.n,R9=typeof r==='function'?r:()=>r;let sx=0,sy=1,sz=0,run=0
  for(let i=0;i<=m;i++){const p=P[i],q=P[i<m?i+1:boucle?1:m],o=P[i?i-1:boucle?m-1:0];let tx=q[0]-o[0],ty=q[1]-o[1],tz=q[2]-o[2],s=1/(hypot(tx,ty,tz)||1);tx*=s;ty*=s;tz*=s;if(face)[sx,sy,sz]=face(p,i/m);else if(!i&&abs(ty)>.9){sx=1;sy=0}
   let d=sx*tx+sy*ty+sz*tz;sx-=d*tx;sy-=d*ty;sz-=d*tz;s=1/(hypot(sx,sy,sz)||1);sx*=s;sy*=s;sz*=s;const nx=ty*sz-tz*sy,ny=tz*sx-tx*sz,nz=tx*sy-ty*sx,w=R9(i/m);if(i)run+=hypot(p[0]-P[i-1][0],p[1]-P[i-1][1],p[2]-P[i-1][2])
   const vif=chaine===null?[0,0,0,0]:this.vif(chaine,...p,i/m,0,0);for(let j=0;j<K;j++){const v=j/K*tau,A=cos(v)*w,B=sin(v)*w*plat;this.sommet([p[0]+sx*A+nx*B,p[1]+sy*A+ny*B,p[2]+sz*A+nz*B],[sx*cos(v)*plat+nx*sin(v),sy*cos(v)*plat+ny*sin(v),sz*cos(v)*plat+nz*sin(v)],[tx,ty,tz],run*12,cos(v),ombre,vif,null)}
   if(i)for(let j=0;j<K;j++){const A=first+(i-1)*K+j,A1=first+(i-1)*K+(j+1)%K;this.tri(A,A1,A+K);this.tri(A1,A1+K,A+K)}}
  if(!boucle)for(const [i,s] of [[0,-1],[m,1]]){const p=P[i],q=P[i?m-1:1],t=[(p[0]-q[0]),(p[1]-q[1]),(p[2]-q[2])],l=1/(hypot(...t)||1),w=R9(i/m),k=this.sommet([p[0]+t[0]*l*w*.4,p[1]+t[1]*l*w*.4,p[2]+t[2]*l*w*.4],t,t,run*12*i/m,0,ombre,this.V.slice((first+i*K)*4,(first+i*K)*4+4),null);for(let j=0;j<K;j++){const A=first+i*K+j,B=first+i*K+(j+1)%K;s>0?this.tri(A,B,k):this.tri(A,k,B)}}
  this.code=a
 }
 anneau(c,axe,r,ep,{code=6,chaine=null,K=5,n=12,haut=1}={}){
  let [ax,ay,az]=axe,s=1/(hypot(ax,ay,az)||1);ax*=s;ay*=s;az*=s;let ux=abs(ay)>.8?1:0,uy=ux?0:1,uz=0;const d=ux*ax+uy*ay;ux-=d*ax;uy-=d*ay;uz-=d*az;s=1/hypot(ux,uy,uz);ux*=s;uy*=s;uz*=s;const vx=ay*uz-az*uy,vy=az*ux-ax*uz,vz=ax*uy-ay*ux,P=[];n=this.fin?n:Math.round(n*.6)
  for(let i=0;i<=n;i++){const a=i/n*tau;P.push([c[0]+(ux*cos(a)+vx*sin(a))*r,c[1]+(uy*cos(a)+vy*sin(a))*r,c[2]+(uz*cos(a)+vz*sin(a))*r])}
  this.tube(P,ep*haut,{K,code,boucle:true,chaine,plat:1/haut,face:()=>[ax,ay,az]})
 }
 boule(c,r,{code=9,n=8,chaine=null,ry=r,rz=r,ombre=1,fn=null}={}){
  const F=this.fin,a=this.code;this.code=code;this.num=this.r();n=F?n:max(5,Math.round(n*.6));const m=max(3,Math.round(n*.6)),first=this.n,vif=chaine===null?[0,0,0,0]:this.vif(chaine,...c,1,0,0)
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const v=PI*j/m,h=tau*i/n,S=sin(v),x=S*sin(h),y=cos(v),z=-S*cos(h),k=fn?fn(h,v):1;this.sommet([c[0]+x*r*k,c[1]+y*ry*k,c[2]+z*rz*k],[x/r,y/ry,z/rz],[cos(h),0,sin(h)],j/m,x,ombre*(.8+.2*y),vif,null)}
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const A=first+j*(n+1)+i,B=A+n+1;if(j)this.tri(A,A+1,B);if(j<m-1)this.tri(A+1,B+1,B)}
  this.code=a
 }
 natte(L,r,{tours=7,chaine=null,serre=.55,bout=true,pas=4,K=6}={}){
  const F=this.fin,n=F?tours*pas*(this.film?2:1):tours*2,P=this.chemin(L,n,-9);const cadre=i=>{const p=P[i],q=P[min(n,i+1)],o=P[max(0,i-1)],t=[q[0]-o[0],q[1]-o[1],q[2]-o[2]],s=1/(hypot(...t)||1);for(let k=0;k<3;k++)t[k]*=s;const N=this.dehors(p),d=N[0]*t[0]+N[1]*t[1]+N[2]*t[2];for(let k=0;k<3;k++)N[k]-=d*t[k];const l=1/(hypot(...N)||1);for(let k=0;k<3;k++)N[k]*=l;return [p,t,N,[t[1]*N[2]-t[2]*N[1],t[2]*N[0]-t[0]*N[2],t[0]*N[1]-t[1]*N[0]]]}
  const T9=this.teinte;for(let k=0;k<3;k++){const Q=[];for(let i=0;i<=n;i++){const u=i/n,[p,,N,B]=cadre(i),a=u*tours*PI/1.5*1+k*tau/3,e=r*(1-serre*u*.75);Q.push([0,1,2].map(j=>p[j]+B[j]*e*.66*sin(a)+N[j]*e*.42*sin(2*a)))}
   this.brin(Q,u=>r*(1-serre*u*.75)*.62,{chaine,K:F?this.film?9:K:3})}
  if(bout){const [p,t]=cadre(n),e=r*(1-serre*.75);for(let i=0;i<(F?5:3);i++){const a=i/(F?5:3)*tau,d=[cos(a)*e*.4,0,sin(a)*e*.4];this.teinte=[T9[1]*.9,T9[1]];this.meche([[p[0]+d[0]*.4,p[1]+e*.3,p[2]+d[2]*.4],[p[0]+t[0]*e*.9+d[0],p[1]+t[1]*e*.9,p[2]+t[2]*e*.9+d[2]],[p[0]+t[0]*e*2.6+d[0]*.5,p[1]+t[1]*e*2.6,p[2]+t[2]*e*2.6+d[2]*.5]],e*.55,{ferme:true,e:.8,n:4,chaine,ecart:-9,vol:.3,racine:.8})}this.teinte=T9}
  if(F&&r>.03)for(let i=0;i<6;i++){const [p,t,N,B]=cadre(Math.round(n*(.16+i*.14))),s=i%2?1:-1;this.meche([p,[0,1,2].map(j=>p[j]+B[j]*r*1.1*s+N[j]*r*.7),[0,1,2].map(j=>p[j]+B[j]*r*1.9*s+N[j]*r*.9+t[j]*r*1.4)],r*.24,{n:4,K:4,ferme:true,ecart:-9,chaine,folle:i%3,racine:.8})}
  return P
 }
 brin(P,r,{K=6,chaine=null,ombre=1,souple=1}={}){
  const m=P.length-1,first=this.n;this.num=this.r();let sx=0,sy=0,sz=1,L=0;for(let i=1;i<=m;i++)L+=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1],P[i][2]-P[i-1][2])
  for(let i=0;i<=m;i++){const p=P[i],q=P[min(m,i+1)],o=P[max(0,i-1)];let tx=q[0]-o[0],ty=q[1]-o[1],tz=q[2]-o[2],s=1/(hypot(tx,ty,tz)||1);tx*=s;ty*=s;tz*=s;const D=this.dehors(p);if(!i){sx=D[0];sy=D[1];sz=D[2]}let d=sx*tx+sy*ty+sz*tz;sx-=d*tx;sy-=d*ty;sz-=d*tz;s=1/(hypot(sx,sy,sz)||1);sx*=s;sy*=s;sz*=s;const nx=ty*sz-tz*sy,ny=tz*sx-tx*sz,nz=tx*sy-ty*sx,u=i/m,w=r(u),vif=this.vif(chaine,...p,u,souple,L)
   for(let j=0;j<K;j++){const v=j/K*tau,A=cos(v)*w,B=sin(v)*w,N=[sx*cos(v)+nx*sin(v),sy*cos(v)+ny*sin(v),sz*cos(v)+nz*sin(v)],l=1/hypot(...D),f=(N[0]*D[0]+N[1]*D[1]+N[2]*D[2])*l;this.sommet([p[0]+sx*A+nx*B,p[1]+sy*A+ny*B,p[2]+sz*A+nz*B],N,[tx,ty,tz],u,sin(v),ombre*(.7+.3*f),vif,null)}
   if(i)for(let j=0;j<K;j++){const A=first+(i-1)*K+j,A1=first+(i-1)*K+(j+1)%K;this.tri(A,A1,A+K);this.tri(A1,A1+K,A+K)}}
 }
 livrer(){
  const n=this.n,s=tailleTete,dy=this.C.y*s+poseTete,o={n};for(const [k,w] of Perruque.champs)o[k]=this[k].slice(0,n*w);for(let i=0;i<n;i++){o.P[i*3]*=s;o.P[i*3+1]=o.P[i*3+1]*s+dy;o.P[i*3+2]*=s;if(o.Q[i*4+3]!==2&&o.Q[i*4+3]!==3)for(let k=0;k<3;k++)o.H[i*4+k]*=s}
  o.I=n>65535?new Uint32Array(this.idx):new Uint16Array(this.idx);o.chaines={};for(const k in this.chaines)o.chaines[k]=this.chaines[k].map(p=>[p[0]*s,p[1]*s+dy,p[2]*s]);return o
 }
}
const habit9=(h,y,nord=false)=>{
 if(y>-.155)return 0;h=abs(((h+540)%360)-180);const Y9=habit9.Y,T9=Array.isArray(nord)?nord:nord?habit9.nord:habit9.T;
 let i=0;while(i<Y9.length-2&&y<Y9[i+1])i++;const f=clamp((Y9[i]-y)/(Y9[i]-Y9[i+1])),X=clamp(h/20,0,9),j=min(8,Math.floor(X)),g=X-j;return mix(mix(T9[i][j],T9[i][j+1],g),mix(T9[i+1][j],T9[i+1][j+1],g),f)
}
habit9.Y=[-.155,-.17,-.2,-.24,-.3,-.36,-.48,-.6,-.72,-.84]
habit9.T=[[0,0,0,0,0,0,0,0,0,0],[.2,.2,.2,.21,.21,.21,.21,.21,.21,.2],[.23,.23,.24,.25,.25,.25,.25,.25,.24,.23],[.27,.27,.29,.3,.39,.39,.3,.3,.29,.28],[.3,.31,.37,.38,.43,.43,.38,.33,.32,.31],[.33,.33,.35,.41,.46,.46,.41,.34,.32,.32],[.31,.31,.31,.42,.48,.5,.5,.39,.36,.35],[.28,.28,.28,.3,.47,.53,.53,.43,.39,.37],[.29,.31,.3,.4,.46,.49,.5,.49,.44,.41],[.3,.33,.35,.38,.42,.43,.51,.51,.47,.44]]
habit9.nord=habit9.T.map((L,i)=>[0,[.24,.24,.25,.26,.27,.28,.28,.29,.3,.3],[.27,.27,.28,.29,.31,.34,.34,.35,.36,.36],[.34,.34,.37,.37,.38,.4,.4,.37,.36,.36],[.42,.42,.42,.41,.48,.47,.43,.41,.4,.39],[.4,.4,.41,.44,.49,.49,.45,.45,.43,.41],[.4,.4,.4,.44,.48,.49,.49,.41,.4,.38]][i]||L)
const coupes9={},barbes9={},postiches10={}
{
 const exp9=x=>Math.exp(-x*x),P=(h,y,r)=>[r*sin(h*deg9),y,-r*cos(h*deg9)]
 const plus=(p,q,k=1)=>[p[0]+q[0]*k,p[1]+q[1]*k,p[2]+q[2]*k]
 let nord=false;const pend=(h,y,e=.03,mini=.3)=>P(h,y,max(mini,habit9(h,y,nord)+e))
 const surPeau=(M,D,k)=>M.peau(atan2(D[0],-D[2])/deg9,atan2(D[1],hypot(D[0],D[2]))/deg9,k)
 const arc=(M,a,b,k,n=4,devers=0)=>{const O=M.relief.O,A=dir9(plus(a,O,-1)),B=dir9(plus(b,O,-1)),w=Math.acos(clamp(A[0]*B[0]+A[1]*B[1]+A[2]*B[2],-1,1)),s=sin(w)||1e-6,N=dir9([A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]]),L=[];for(let i=0;i<=n;i++){const u=i/n,p=sin((1-u)*w)/s,q=sin(u*w)/s,v=devers*sin(PI*u);L.push(surPeau(M,[0,1,2].map(j=>A[j]*p+B[j]*q+N[j]*v),typeof k==='function'?k(u):k))}return L}
 const rang=(M,t,k,n=9)=>{const L=[],C=M.C;let a=-999,b=0;for(let v=80;v>-140;v-=2){const D=[sin(t*deg9),cos(t*deg9)*cos(v*deg9),-cos(t*deg9)*sin(v*deg9)],h=atan2(D[0],-D[2]),e=Math.asin(D[1]);if(e>C.lisiere(h)){if(a<-900)a=v;b=v}}for(let i=0;i<=n;i++){const v=mix(a,b,i/n)*deg9;L.push(surPeau(M,[sin(t*deg9),cos(t*deg9)*cos(v),-cos(t*deg9)*sin(v)],typeof k==='function'?k(i/n):k))}return L}
 const seme=function*(M,n,f1,fn){let i=0;for(let j=0;j<n*1.9;j++){const a=Math.acos(1-(j+.5)/(n*1.9)*1.62),g=((j*137.508)%360+540)%360-180,f=a/M.bord(g);if(f<f1){fn(g,f,i++);if(i%5===0)yield}}}
 const tirer=(M,R0,T,{k=.022,bombe=.4,seg=5,devers=0,...r}={})=>tendre(M,R0.map((H,i)=>arc(M,H,T,u=>(k+(i%2)*.006*(1-u))*min(1,u*7)*(1+bombe*sin(PI*u)),seg,typeof devers==='function'?devers(i):devers)),r)
 const tendre=function*(M,L,{tour=false,n=8,racine=.42,o={}}={}){
  const seg=L[0].length-1,N9=L.length,ecart=(a,b,j)=>hypot(a[j][0]-b[j][0],a[j][1]-b[j][1],a[j][2]-b[j][2])
  for(let i=0;i<N9;i++){const Q=L[i],A=L[i?i-1:tour?N9-1:0],B=L[i<N9-1?i+1:tour?0:i],W=Q.map((_,j)=>clamp((A===Q?ecart(Q,B,j)*2:B===Q?ecart(A,Q,j)*2:ecart(A,Q,j)+ecart(Q,B,j))*.375,.013,.15)),at=u=>{const x=u*seg,j=min(seg-1,Math.floor(x));return mix(W[j],W[j+1],x-j)}
   M.meche(Q,1,{n,e:.46,epais:.024,bout:'coupe',large:u=>at(u)*(racine+(1-racine)*ease(u/.16)),ombre:.95,defait:(u,p,b,N)=>{const w=sin(PI*u),c=w*.045*sin(i*2.1),e=w*(.02+.03*((i*7)%5)/4);return [b[0]*c+N[0]*e,b[1]*c+N[1]*e,b[2]*c+N[2]*e,i%3]},...o});if(i%4===3)yield}}
 const sousTire=(k=.022)=>(g,f)=>.007+k*(1-ease((f-.74)/.26))
 const tires=(M,T,{n=22,g0=-180,g1=180,f=1.01,serre=0,...r}={})=>tirer(M,Array.from({length:n},(_,i)=>{const g=mix(g0,g1,(i+.5)/n);return M.epi(g-serre*sin(g*deg9)*(abs(g)<180?1:0),f,0)}),T,{tour:g1-g0>359,...r})
 const depuisRaie=(M,f,T,{n=11,de=46,a=214,t=1.5,...r}={})=>tirer(M,Array.from({length:n},(_,i)=>M.lat(f*t,mix(de,a,i/(n-1)),0)),T,{racine:.6,...r})
 const gerbe=(M,L,r,{n=8,l=.78,chaine=null,e=.6,bout='pointe',eclate=.5,seg=8,coeur=1,ombre=1,defait=null,tourne=.5}={})=>{
  const A=M.chemin(L,12,-9),fr=[];let S=[1,0,0];for(let i=0;i<=12;i++){const p=A[i],q=A[min(12,i+1)],o=A[max(0,i-1)],t=dir9([q[0]-o[0],q[1]-o[1],q[2]-o[2]]),d=S[0]*t[0]+S[1]*t[1]+S[2]*t[2];S=dir9(plus(S,t,-d));fr.push([p,t,S,[t[1]*S[2]-t[2]*S[1],t[2]*S[0]-t[0]*S[2],t[0]*S[1]-t[1]*S[0]]])}
  const axe=u=>{const x=clamp(u)*12,i=min(11,Math.floor(x)),f=x-i;return [0,2,3].map(k=>[0,1,2].map(j=>mix(fr[i][k][j],fr[i+1][k][j],f)))}
  for(let c=0;c<n+coeur;c++){const mil=c>=n,a=c/n*tau+M.r(-.2,.2),fin=mil?1:1-eclate*M.r(0,.34),Q=[];for(let i=0;i<=5;i++){const u=i/5*fin,[p,B,N]=axe(u),q=mil?0:r(u)*(.6+.12*(c%2)),v=a+tourne*u*(c%2?1:-1);Q.push([0,1,2].map(j=>p[j]+(B[j]*cos(v)+N[j]*sin(v))*q))}
   M.meche(Q,1,{n:seg,e,ferme:true,bout,chaine,ecart:-9,ombre:ombre*(mil?.72:1),large:u=>max(1e-4,r(u*fin)*l*(1-max(0,(u-.5)/.5)**1.8)**.75),face:(u,p)=>{const [q]=axe(u*fin);return mil?[p[0]+1e-3,0,p[2]]:[p[0]-q[0],p[1]-q[1],p[2]-q[2]]},defait})}
  return axe
 }
 const colimacon=(M,c,N,R9,{tours=1.5,sens=1,phase=0,haut=.35,l=.36,n=11,e=.95,ferme=false,ombre=1,chaine=null,seuil=1,fuite=0}={})=>{N=dir9(N);const S=dir9(abs(N[1])>.9?[0,-N[2],N[1]]:[-N[2],0,N[0]]),U=[N[1]*S[2]-N[2]*S[1],N[2]*S[0]-N[0]*S[2],N[0]*S[1]-N[1]*S[0]],L=[],m=10;for(let i=0;i<=m;i++){const u=i/m,a=phase+sens*tours*tau*u,r=R9*(1-.9*u)*(1-.3*l)+fuite*(1-u)**4,h=R9*haut*(ease(u*1.05)-.35*(1-u)**2);L.push([0,1,2].map(j=>c[j]+(S[j]*cos(a)+U[j]*sin(a))*r+N[j]*h))}
  M.meche(L,R9*l,{n,ferme,e,ecart:-9,bout:'rond',racine:.45,vol:.22,large:u=>(.4+.6*ease(u/.2))*(1-.25*u)*sqrt(max(0,1-max(0,(u-.85)/.15)**2)),face:()=>N,ombre,chaine,defait:(u,p)=>[N[0]*.045*(1-u)-U[0]*.03*sin(phase),N[1]*.045*(1-u)-.045,N[2]*.045*(1-u)+.03*cos(phase*1.7),seuil]})}
 const onde=(L,a,ph=0)=>L.map((p,i)=>{if(!i)return p;const s=a*sin(ph+i*1.9)*min(1,i/2),l=hypot(p[0],p[2])||1,q=[p[0]-p[2]/l*s,p[1],p[2]+p[0]/l*s];if(p[3]!==undefined)q[3]=p[3];return q})
 const folles=(M,L=[[-14,.72,-30,2,0],[18,.75,12,8,1],[34,.8,46,-4,0],[-48,.8,-58,-14,1],[-4,.7,-10,-2,2],[52,.85,64,-22,2]],l=.024)=>{if(M.fin)for(const [g,f,h,y,s] of L)M.meche([M.epi(g,f,.01),M.epi(mix(g,h,.35),mix(f,1,.55),.05),[...M.peau(mix(g,h,.8),mix(38,y,.5),.045)],[...M.peau(h,y,.014)]],l,{n:7,ferme:true,e:.6,racine:.5,folle:s,souple:1.4});
  if(M.fin){const nP=M.n,haut=(g,f)=>{const p=M.epi(g,f,0),N=M.dehors(p),P=M.P,q=1/(hypot(...N)||1);N[0]*=q;N[1]*=q;N[2]*=q;let h=0;for(let a=0;a<nP*3;a+=3){const x=P[a]-p[0],y=P[a+1]-p[1],z=P[a+2]-p[2],d=x*N[0]+y*N[1]+z*N[2];if(d>h&&d<.24&&x*x+y*y+z*z-d*d<.0016)h=d}return h}
   for(const [g,f,k,s] of [[-58,.4,.1,0],[74,.46,.09,1],[156,.3,.12,1],[-132,.52,.1,2],[34,.26,.11,2],[212,.6,.09,2],[-20,.3,.12,1],[110,.62,.08,0]])M.meche([[g,f,.01,-.022],[g+9,f+.07,k*.75,.008],[g+26,f+.2,k,.026],[g+44,f+.36,k*.95,.034]].map(([g,f,k,d])=>M.epi(g,f,max(k,haut(g,f)+d))),l*.62,{n:6,K:4,ferme:true,e:.55,racine:.8,folle:s,souple:1.8,avance:i=>.02*i})}}
 const anglaise=(M,L,A,R9,{l=.06,tours=3,sens=1,chaine=null,fond=.3,pas9=8,bombe=.024,ecart=.02,evase=0,K=4,plein=false}={})=>{
  const F=M.fin,N9=36,C=M.chemin([...L,...A],N9,ecart,R9+.006),cadre=[];let i0=0,d0=9;for(let i=0;i<=N9;i++){const p=C[i],q=C[min(N9,i+1)],o=C[max(0,i-1)],t=dir9(plus(q,o,-1)),n=M.dehors(p),d=n[0]*t[0]+n[1]*t[1]+n[2]*t[2],N=dir9(plus(n,t,-d)),g=hypot(...plus(p,A[0],-1));cadre.push([p,N,[t[1]*N[2]-t[2]*N[1],t[2]*N[0]-t[0]*N[2],t[0]*N[1]-t[1]*N[0]],t]);if(g<d0){d0=g;i0=i/N9}}
  const at=s=>{const x=clamp(s)*N9,i=min(N9-1,Math.floor(x)),f=x-i;return [0,1,2,3].map(k=>[0,1,2].map(j=>mix(cadre[i][k][j],cadre[i+1][k][j],f)))},ray=x=>R9*(1+evase*(1-x)**3)*(1-.86*ease((x-.56)/.44)**1.3),long=C.long*(1-i0)
  const q0=Math.round(tours*(F?pas9:5)),haut=z=>1+(evase?.42:.8)*Math.exp(-((z*tours/(evase?1.1:.7))**2)),X=[0];for(let i=1;i<=q0;i++)X.push(X[i-1]+haut((i-.5)/q0));const S9=X[q0]
  const Q=[],N=[],B9=[],W=[],U=[],O9=[],k0=F?evase?7:6:2;for(let i=0;i<k0;i++){const s=i0*i/k0,[p,n,b]=at(s);Q.push(plus(p,n,ray(0)*ease(i/k0)));N.push(n);B9.push([b,0]);W.push(l*(.62+.38*ease(i/k0/.4))*(evase?1-.22*ease((i/k0-.6)/.4):1));U.push(.36*i/k0);O9.push(mix(.62,1,ease(i/k0/.5)))}
  for(let i=0;i<=q0;i++){const z=i/q0,x=X[i]/S9,[p,n,b,t]=at(i0+(1-i0)*x),T9=z*tours,a=(evase?T9-.34*(1-Math.exp(-T9/.34)):T9)*tau,c=cos(a),w=sin(a)*sens,k=evase?ease((T9-.30)/.6):ease(T9/.8),R0=[0,1,2].map(j=>n[j]*c+b[j]*w);Q.push(plus(p,R0,ray(x)));N.push(dir9(R0));B9.push([t.map(v=>v*-sens),k]);W.push(min(l*1.3,(evase?.60:.51)*long*haut(z)*q0/S9/tours)*min(1,(1-z)*tours/.85)**.7*(evase?mix(.76,1.02,ease((T9-.1)/.7)):1));U.push(.36+.64*x);O9.push(.62+.38*c)}
  const m=Q.length-1,large=u=>{const x=u*m,i=min(m-1,Math.floor(x));return mix(W[i],W[i+1],x-i)};Q.long=C.long;M.meche(Q,1,{brut:true,K:F?K:3,e:.42,epais:bombe,chaine,large,face:(u,p,i)=>N[i],travers:i=>B9[i],avance:i=>U[i],nuit:(u,i)=>O9[i]})
  if(plein){const n9=k0+Math.round(q0/tours*.4),D=Q.slice(0,n9+1).map((p,i)=>plus(p,N[i],-.006));D.long=Q.long;M.meche(D,1,{brut:true,K:3,e:.2,epais:.008,chaine,large:u=>large(u*n9/m)*.97,face:(u,p,i)=>N[i].map(v=>-v),travers:i=>[B9[i][0].map(v=>-v),B9[i][1]],avance:i=>U[i],nuit:()=>.6})}
  if(!F)return;const V9=[],m9=evase?plein?7:5:4,s0=evase?plein?-.24:-.06:.06;for(let i=0;i<=m9;i++){const s=i0+(1-i0)*mix(s0,.95,i/m9),[p,n]=at(s);V9.push(plus(p,n,-.030*ease((i0-s)/.12)))}M.brin(V9,u=>max(.002,ray(max(0,mix(s0,.95,u)))*(evase?.95:.8)*(1-u**6)*(evase?mix(.2,1,ease(u/(plein?.22:.08))):ease(.2+u*6))),{K:evase?5:4,chaine,ombre:fond})}
 const ourlet9=h=>mix(-.09,-.21,ease((122-abs(180-h))/40))
 const doublure=(M,h0,h1,y0,y1,r,{nu=18,nv=3,ombre=.36,chaine=()=>null}={})=>{const F=M.fin;nu=F?nu:Math.round(nu*.5);nv=F?nv:2;M.num=.5;for(const f of [1,-1]){const o=M.n;for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const h=mix(h0,h1,i/nu),y=mix(typeof y0==='function'?y0(h):y0,typeof y1==='function'?y1(h):y1,j/nv),p=P(h,y,r(h,y)-(f<0?.004:0));M.sommet(p,[p[0]*f,.12,p[2]*f],[0,-1,0],.2+.5*j/nv,(i%2?1:-1)*.6,ombre,M.vif(chaine(h),...p,j/nv,.6,.2),null)}
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const A=o+i*(nv+1)+j,B=A+nv+1;if(f>0){M.tri(A,B,A+1);M.tri(A+1,B,B+1)}else{M.tri(A,A+1,B);M.tri(A+1,B+1,B)}}}}
 const sousRaie=(k,f0=.6,raie=0,pente=.26)=>(g,f)=>.01+k*(1-ease((f-f0)/(pente>.3?.5:.36)))*(abs(g)<100?ease((abs(sin(g*deg9)*f*1.5-sin(raie*deg9)*1.3)-.03)/pente):1)
 const gonfler=(k,h=1)=>u=>k*(min(1,u*7)*.42+.58*ease(u*1.9))*h
 const cap=M=>(g,f,k=0)=>M.epi(g,f,k)
 const pans=(M,y,{l=.034,g=58,h=66,n=1}={})=>{for(const f of [-1,1])for(let i=0;i<n;i++){const c=cap(M),q=i*9;M.meche([c(f*(g-14-q),.62,0),c(f*(g+4-q),.86,.034),[...M.peau(f*(h-q),4,.036)],[...M.peau(f*(h+2-q),-14,.032)],P(f*(h-4-q),max(y,-.2),.27)],l,{n:9,ferme:true,e:.6,vol:.3,pointe:1.7})}}
 const macaron=(M,c,N,R9,{chaine=null}={})=>{M.boule(plus(c,N,-R9*.05),R9*.62,{code:0,n:10,ry:R9*.52,chaine,ombre:.7});colimacon(M,plus(c,N,-R9*.12),N,R9,{tours:2.05,l:.36,n:22,haut:.62,ferme:true,seuil:2,chaine,e:1})}
 const lache=function*(M,{bas,raie=0,k=.066,l=.06,onde=0,pas9=.15,r=.362,n=12,n1=17,n2=21,pointe=2.4,devant=.8}={}){
  const F=M.fin,brin9=h=>h<122?5:h<163?4:h<197?3:h<238?2:1,tour=g=>(g+360)%360;M.cuir({k:sousRaie(.044,.5,raie,.5),ombre:.46,nu:22,nv:7,f1:1});
  for(const [c,h] of [[2,214],[3,180],[4,146]]){const y=bas(abs(180-abs(180-h)));M.chaine(c,[P(h,.02,.33),P(h,-.12,.36),pend(180+(h-180)*.92,mix(-.12,y,.4),.05,.37),pend(180+(h-180)*.86,mix(-.12,y,.7),.05,.37),pend(180+(h-180)*.8,y,.05,.36)])}for(const f of [-1,1])M.chaine(f<0?1:5,[P(f*66,.05,.33),P(f*66,-.07,.35),P(f*63,-.17,.35),pend(f*56,mix(-.17,bas(56),.5),.045,.34),pend(f*48,bas(56),.045,.34)]);
  doublure(M,70,290,h=>.08-.16*ease((108-abs(180-h))/-22+1),ourlet9,(h,y)=>max(M.relief.rayon(h*deg9,Math.atan2(y,.3))*cos(Math.atan2(y,.3))+.022,habit9(h,y,nord)+.012,.285),{chaine:brin9});
  const une=(L,a,i,haut)=>{const s=a<0?-1:1,b=abs(a),dos=b>122,plein=b<104,q=r-(haut?0:.024)+.006*(i%2),y=bas(b)-.035*(((i*5)%7)/6-.5)*2-(haut?0:.025),v=dos?s*(180-(180-b)*.8):b<80?a*devant:a*.96,fin9=M.film===2?1.7:M.film?2.3:1,m=F?Math.round(n*fin9):Math.round(n*.55),Z=M.chemin([...L,P(a,.02,q),P(a,-.1,q+.004),pend(mix(a,v,.45),mix(-.1,y,.45),.044,q*.98),pend(mix(a,v,.85),mix(-.1,y,.8),.046,q*.96),pend(v,y,.03,.32)],m*3,.004,.03),Q=[],O9=[],D9=[0];for(let j=1;j<Z.length;j++)D9.push(D9[j-1]+(Z[j][1]>.21?.5:1));for(let j=0,k=0;j<=m;j++){while(k<Z.length-1&&D9[k]<D9.at(-1)*j/m-1e-6)k++;Q.push([...Z[k]])}Q.long=Z.long;
   for(let j=0;j<=m;j++){const p=Q[j],w=ease((.26-p[1])/.2)*ease(j/2/fin9),f=tau*(p[1]+.012*sin(i*2.4))/pas9,g=hypot(p[0],p[2])||1,x=onde*w*sin(f),z=onde*.62*w*cos(f);O9.push(1-(onde>.01?.36*w*(.5-.5*cos(f)):0));p[0]+=-p[2]/g*x+p[0]/g*z;p[2]+=p[0]/g*x+p[2]/g*z}
   M.meche(Q,l*(F?haut?1:.94:1.16),{brut:true,ample:M.film?4:1,K:M.film===2?plein?8:6:M.film?plein?10:8:F?plein?5:4:plein?4:3,ferme:F||plein,e:plein?.56:.50,chaine:brin9(tour(a)),racine:.62,vol:.22,pointe,fil:.76,nuit:(u,j)=>(haut?1:.8)*O9[j]*mix(.7,1,ease(u/.3))})};
  if(F)for(let i=0;i<n1;i++){const h=mix(61,299,i/(n1-1)),a=h>180?h-360:h;une([M.epi(h,.42+.1*(i%2),0),M.epi(h,.66,.045),M.epi(h,.86,.05)],a,i,false);if(M.film||i%3===2)yield}yield
  const N9=n2;for(let i=0;i<N9;i++){const h=mix(53,307,i/(N9-1)),a=h>180?h-360:h,s=a<0?-1:1,b=abs(a),q=k+.006*(i%2);une(b<58?[M.lat(raie+s*1.5,48,0),M.epi(mix(raie,s*22,.8),.9,.032),M.epi(s*42,.94,.036)]:arc(M,b<118?M.lat(raie+s*(1.5+3*(i%2)),mix(52,112,(b-58)/60),0):M.epi(h,.03+.05*(i%2),0),M.peau(a,24),b<118?gonfler(q):u=>q*(.74+.26*ease(u*1.9)),4),a,i,true);if(M.film||i%3===2)yield}}
 const coussin=(M,t9,v0,v1,k,{ombre=.42,nu=8,nv=9}={})=>{const F=M.fin;nu=F?nu:4;nv=F?nv:5;const o=M.n;M.num=.5;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,p=M.lat(mix(-t9,t9,u),mix(v0,v1,v),k(u,v)*min(1,sin(PI*u)*3)),n=M.dehors(p);M.sommet(p,n,[0,0,1],.2+.5*v,(i%2?1:-1)*.5,ombre,[0,0,0,0],null)}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const A=o+j*(nu+1)+i,B=A+nu+1;M.tri(A,B,A+1);M.tri(A+1,B,B+1)}}
 const ecart=(h,e)=>Math.asin(clamp(cos(e*deg9)*sin(h*deg9),-1,1))/deg9
 const nuque=(M,{l=.056,n=8,de=112,a=248,k=.034,f=1.08}={})=>{const e=cap(M);for(let i=0;i<n;i++){const g=mix(de,a,i/(n-1));M.meche([e(g,.44,0),e(g+4,.7,k+.004),e(g+2,.93,k),e(g-3,f,.008)],l,{n:6,e:.5,pointe:1.7})}}
 Object.assign(coupes9,{
 court:{nom:'Court en bataille',*faire(M){const e=cap(M),r=M.r;M.cuir({k:.014,ombre:.5});yield;
  for(let i=0;i<8;i++){const g=112+i*19.4;M.meche([e(g,.46,0),e(g+4,.7,.036),e(g+2,.93,.032),e(g-3,1.09,.008)],.058,{n:6,e:.5});yield}
  for(const f of [-1,1])for(let i=0;i<3;i++){const g=f*(62+i*24);M.meche([e(g*.9,.32,0),e(g,.6,.046),e(g+f*4,.86,.042),e(g+f*8,1.05,.01)],.066,{n:6,e:.5,pointe:2});yield}
  for(let i=0;i<9;i++){const g=i*40+r(-9,9),v=20;M.meche([e(g,.02,0),e(g+v*.5,.24,.05),e(g+v,.48,.078),e(g+v*1.6,.74+.07*(i%2),.082)],.078,{n:7,ferme:true,e:.55,pointe:1.8,fil:.7});yield}
  for(let i=0;i<6;i++){const u=-1+2*i/5,g=u*46-14;M.meche([e(g*.6,.2,0),e(g,.48,.075),e(g+15,.82,.074),e(g+34,1.17-.08*(i%2),.03)],.092,{n:8,ferme:true,e:.42,pointe:2.4,fil:.66});yield}
  for(const [g,x,y] of [[-30,-.07,.10],[80,.06,.13],[190,.0,.09]]){const a=e(g,.1,.04);M.meche([a,[a[0]+x*.3,a[1]+y*.6,a[2]+.01],[a[0]+x,a[1]+y,a[2]+.04]],.04,{n:5,ferme:true,e:.7,ecart:-9});yield}
  for(let i=0;i<(M.fin?9:6);i++){const g=104+i*(M.fin?19:30.4);M.meche([e(g,.26,.006),e(g+5,.48,.044),e(g+6,.70,.046),e(g+4,.90+.05*(i%2),.026)],M.fin?.066:.088,{n:6,K:5,ferme:true,e:.46,racine:.5,pointe:1.9,fil:.74});yield}
  for(const f of [-1,1])for(let i=0;i<4;i++){const g=f*(60+i*17);M.meche([e(g-f*4,.52,.008),e(g,.72,.036),e(g+f*3,.92,.030),e(g+f*5,1.05+.03*(i%2),.008)],.050,{n:6,K:5,ferme:true,e:.48,racine:.45,vol:.35,pointe:1.9});yield}folles(M);yield}},
 ras:{nom:'Ras',*faire(M){M.cuir({k:.009,ombre:.92,nu:40,nv:12,d:(g,f)=>.93*(1-ease((f-.95)/.06))});yield}},
 pics:{nom:'Hérissé',*faire(M){const e=cap(M);M.cuir({k:.03,ombre:.42});yield;
  const file=(n,g0,f0,L,h,l,c,o={})=>{for(let i=0;i<n;i++){const g=g0+i*360/n,q=1+.14*(i%2?1:-1),s=i%2?1:-1;if(o.sauf&&abs(((g+540)%360)-180)<o.sauf)continue;M.meche([e(g,f0,0),e(g+c*.3*s,f0+L*.34,h*.24),e(g+c*.8*s,f0+L*.72*q,h*.6*q),e(g+c*1.2*s,f0+L*q,h*q)],l,{n:7,ferme:true,e:.6,racine:.8,vol:.25,pointe:1.45,fil:.82})}}
  file(10,18,.46,.62,.13,.082,10,{sauf:52});yield;file(9,0,.2,.56,.2,.09,-12,{sauf:36});yield;file(6,30,.0,.42,.26,.095,14);yield;
  for(let i=0;i<5;i++){const u=-1+2*i/4,a=e(u*50,.9,0),q=1-.24*abs(u)+.1*(i%2);M.meche([a,plus(e(u*50,.8,.07*q),[0,.02,-.01]),plus(e(u*46,.66,.17*q),[0,.03,-.01]),plus(e(u*42-6,.5,.27*q),[0,.02,.02])],.088,{n:7,ferme:true,e:.55,racine:.85,vol:.25,pointe:1.5,fil:.8});yield}
  const F=M.fin,bas9=(n,g0,f0,L,h,l,sauf)=>{for(let i=0;i<n;i++){const g=g0+i*360/n,s=i%2?1:-1,q=1+.12*s;if(abs(((g+540)%360)-180)<sauf)continue;M.meche([e(g,f0,.004),e(g+4*s,f0+L*.30,h*.62),e(g+7*s,f0+L*.68*q,h*q),e(g+9*s,f0+L*q,h*.72*q)],l,{n:6,K:5,ferme:true,e:.5,racine:.45,vol:.35,pointe:1.6,fil:.8,ombre:.92})}}
  bas9(F?15:9,0,.60,.44,.052,F?.064:.090,56);bas9(F?11:7,16,.30,.46,.070,F?.076:.105,0);for(const f of [-1,1])for(let i=0;i<(F?5:3);i++){const g=f*(56+i*(F?16:32));M.meche([e(g,.70,.004),e(g+f*3,.82,.040),e(g+f*5,.94,.040),e(g+f*6,1.05+.03*(i%2),.012)],.052,{n:5,K:5,ferme:true,e:.5,racine:.45,vol:.35,pointe:1.7});yield}folles(M);yield}},
 crete:{nom:'Crête',*faire(M){M.cuir({k:.007,ombre:.9,nu:40,nv:11,d:(g,f,h,q)=>mix(.88,.58,ease((abs(ecart(h,q))-8)/18))});yield;
  const F=M.fin,h9=u=>.15+.17*sin(PI*min(1,.1+u*.94))**.8-.03*ease((u-.75)/.25),lame=(t,u,L,l,o={})=>{const v=mix(39,221,u)*deg9,a=surPeau(M,[sin(t*deg9),cos(t*deg9)*sin(v),-cos(t*deg9)*cos(v)],0),N=[0,sin(v),-cos(v)],R0=[0,cos(v),sin(v)],pli=mix(.0,.4,ease(u*1.3))*L,z=a[0]*(o.serre??.4);M.meche([plus(a,N,-.03),plus(plus(plus(a,N,L*.34),R0,pli*.08),[-z*.2,0,0]),plus(plus(plus(a,N,L*.7),R0,pli*.4),[-z*.6,0,0]),plus(plus(plus(a,N,L),R0,pli),[-z,0,0])],l,{n:7,K:o.K||5,ferme:true,e:.4,epais:.03,ecart:-9,large:q=>(.8+.28*ease(q/.3))*(1-q**1.55)**.86,face:()=>[t<0?-1:1,0,0],nuit:q=>mix(.5,1,ease(q/.45))*(o.nuit||1),defait:(q,p,b)=>[(M.r()-.5)*.004+.05*q*q*sin(u*40+t),-.03*q*q,.03*q*q,Math.floor(u*17)%3]})}
  const n=F?16:14;for(let i=0;i<n;i++){const u=i/(n-1);lame(0,u,h9(u)*(1+.05*(i%2)),F?.062:.072);yield}
  for(const s of [-1,1])for(let i=0;i<n-1;i++){const u=(i+.5)/(n-1);lame(s*5,u,h9(u)*.9*(1+.05*(i%2)),F?.06:.07,{nuit:.95,serre:.55});yield}
  if(F)for(const s of [-1,1])for(let i=0;i<n;i++){const u=i/(n-1);lame(s*10,u,h9(u)*.66*(1+.06*(i%2)),.052,{K:4,nuit:.88,serre:.6})}}},
 boucle:{nom:'Bouclé',*faire(M){M.cuir({k:.004,ombre:.5,nu:24,nv:6});yield;
  const n0=M.n;M.cuir({k:(g,f)=>.046*(1-ease((f-.74)/.26))-.004,f1:.995,code:4,ombre:.56,nu:24,nv:7});yield;M.masse13=[n0,M.n];yield* seme(M,M.fin?46:24,1.0,(g,f,i)=>{const c=M.epi(g,f*.95,(.046+.014*(i%3))*(1-.5*ease((f-.66)/.34))),R9=(.066+.008*((i*7)%3)-.012*max(0,f-.75)*2)*(M.fin?1:1.42);colimacon(M,c,M.dehors(c),R9,{sens:i%2?1:-1,phase:i*2.4,tours:M.fin?1.45:1.1,seuil:i%3,n:M.film===2?15:M.fin?11:14,l:M.fin?.36:.5})});yield;for(const [g,s] of [[-26,1],[8,-1],[44,1],[-62,-1],[66,-1]]){const c=M.epi(g,1.03,.04);colimacon(M,c,M.dehors(c),.05,{sens:s,phase:g,tours:1.3,ferme:true,n:10,fuite:.02});yield}}},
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
  const F=M.fin;for(const s of [-1,1])for(let i=0;i<(F?7:5);i++){const v=46+i*(F?11:16.5),q=1-.045*i+.08*(i%2);M.meche([M.lat(s*42,v,-.003),M.lat(s*39,v+4,.030*q),M.lat(s*35,v+13,.066*q),M.lat(s*28,v+27,.096*q),M.lat(s*21,v+38,.092*q)],F?.058:.086,{n:6,K:5,ferme:true,e:.50,racine:.45,vol:.34,pointe:2,fil:.74});yield}folles(M,[[-14,.72,-30,6,0],[14,.75,10,12,1],[-4,.7,-8,-2,2]]);yield}},
 arriere:{nom:'Plaqué, côtés rasés',*faire(M){M.chaine(3,[P(180,.0,.32),P(180,-.09,.33),P(180,-.17,.34),P(180,-.25,.36),P(180,-.31,.39)]);M.cuir({k:.009,ombre:.85,nu:44,nv:12,d:(g,f,h,e)=>mix(1,.55,ease((abs(ecart(h,e))-36)/7))});yield;for(let i=0;i<8;i++){const t=mix(-37,37,i/7),q=.007*(i%2),y=-.24-.06*sin(i*2.1);M.meche([M.lat(t*.98,37.5,-.004),M.lat(t,46,.024+q),M.lat(t,59,.048+q),M.lat(t,92,.056+q),M.lat(t*.96,132,.05+q),[t*.0052,-.02,.335+q],[t*.0046,-.13,.345+q],[t*.0036,y,.4]],.062,{n:12,ferme:true,e:.45,racine:.36,vol:.2,pointe:2.8,fil:.7,chaine:3});yield}
  const F=M.fin;for(let i=0;i<(F?7:4);i++){const t=mix(-34,34,i/(F?6:3)),y=-.20-.04*sin(i*1.7);M.meche([M.lat(t,104,.006),M.lat(t,122,.034),M.lat(t*.97,150,.038),[t*.0050,-.05,.292],[t*.0044,-.14,.306],[t*.0038,y,.345]],F?.060:.100,{n:8,K:5,ferme:true,e:.42,racine:.5,vol:.2,pointe:2.6,fil:.7,chaine:3,ombre:.85});yield}folles(M,[[-14,.72,-30,2,0],[18,.75,16,8,1],[30,.72,44,-6,2]]);yield}},
 cote:{nom:'Mèche de côté',*faire(M){const e=cap(M);M.cuir({k:.014,ombre:.48});yield;nuque(M,{de:96,a:264,n:9});yield;for(let i=0;i<7;i++){const g=100+i*27;M.meche([e(g,.02,0),e(g+5,.24,.05),e(g+9,.46,.066),e(g+12,.7+.06*(i%2),.06)],.078,{n:7,ferme:true,e:.5,pointe:1.9,fil:.7});yield}for(let i=0;i<4;i++){const v=56+i*20;M.meche([M.lat(27,v,0),M.lat(44,v,.045),e(62+i*18,.8,.04),e(64+i*19,1.04,.012)],.064,{n:6,e:.5,pointe:2});yield}
  for(let i=0;i<5;i++){const v=112-i*15;M.meche([M.lat(25,v,-.004),M.lat(16,v+.6,.036),M.lat(2,v+2,.066),M.lat(-28,v,.074),M.lat(-52,mix(v,84,.5),.062),e(-91+i*6.2,1.02,.034),M.peau(-91+i*6.2,[-17,-10,-19,-12,-16][i],.016)],.074,{n:10,ferme:true,e:.46,pointe:2.3,fil:.68,racine:.36,vol:.26,groupe:i<2?.17:.31});yield}
  for(let i=0;i<3;i++){M.meche([M.lat(25-i*3,47+i*5,-.004),M.lat(16-i*2,48+i*5,.036+.005*i),M.lat(6,49+i*6,.066+.01*i),[...M.peau(-14-i*4,34,.064+.01*i)],[...M.peau(-34-i*3,17+i*2,.05+.011*i)],[...M.peau(-49-i*4,-6-i*5,.018+.004*i)]],.078,{n:10,ferme:true,e:.42,pointe:2.2,fil:.66,racine:.36,vol:.26,groupe:.31});yield}
  for(const [g,f] of [[84,1.04],[104,1.06],[-104,1.06]]){M.meche([M.epi(g*.94,.52,.008),M.epi(g*.98,.72,.038),M.epi(g,.92,.030),M.epi(g*1.02,f,.008)],.052,{n:6,K:5,ferme:true,e:.48,racine:.45,vol:.35,pointe:1.9});yield}folles(M);yield}},
 bol:{nom:'Au bol',*faire(M){const e=cap(M);M.cuir({k:.01,ombre:.7,nu:40,nv:12,d:(g,f)=>mix(1,.5,ease((f-.6)/.1))});yield;const n=26;for(let i=0;i<n;i++){const g=(i+.5)*360/n,h=g>180?g-360:g,q=.009*(i%2),c=abs(h)/180,y=mix(25,-1,ease(c*1.3))-1.2*(i%3);M.meche([...arc(M,e(g,.04,0),M.peau(h,min(52,y+20)),u=>(.056+q)*min(1,u*4)+.012*u,3),M.peau(h,y+9,.068+q),M.peau(h,y,.054+q)],.055,{n:9,ferme:true,e:.42,bout:'coupe',large:u=>.36+.64*ease(u/.45)});yield}folles(M,[[-14,.72,-26,4,1],[18,.75,20,8,2]]);yield}},
 ondule:{nom:'Ondulé',*faire(M){yield* lache(M,{bas:b=>b<74?-.36:b<122?-.25-.02*abs(b-98)/24:mix(-.3,-.42,ease((b-122)/34)),raie:-11,k:.074,l:.064,onde:.027,pas9:.215,r:.374,n:17,n1:12,n2:19,pointe:3.2});yield;folles(M,[[10,.75,24,8,1],[-20,.7,-26,-4,2]]);yield}},
 anglaises:{nom:'Anglaises',*faire(M){const e=cap(M),F=M.fin,brin9=h=>h<128?5:h<163?4:h<197?3:h<232?2:1,tour=g=>(g+360)%360;M.cuir({k:sousRaie(.056,.46,0,.56),ombre:.46,nu:24,nv:7,f1:1});yield;
  for(const f of [-1,1])M.chaine(f<0?1:5,[P(f*74,.05,.32),P(f*74,-.06,.345),P(f*72,-.16,.36),pend(f*66,-.26,.06,.36),pend(f*60,-.36,.06,.36)]);for(const [c,h] of [[2,216],[3,180],[4,144]])M.chaine(c,[P(h,.02,.33),P(h,-.09,.35),P(h,-.2,.36),pend(h,-.3,.06,.36),pend(h,-.41,.06,.36)])
  doublure(M,51,309,h=>.25,ourlet9,(h,y)=>max(M.relief.rayon(h*deg9,Math.atan2(y,.3))*cos(Math.atan2(y,.3))+.018+(F?.086:.040)*ease((y+.03)/.16)*ease((129-abs(180-h))/24)*(1-ease((y-.13)/.12)),habit9(h,y,nord)+.012,.285-.09*ease((y-.1)/.15)),{nu:16,nv:4,ombre:.34,chaine:brin9});yield;
  for(const f of [-1,1])for(let i=0;i<9;i++){if(i===8&&f<0)continue;const h=52+i*16,g=tour(f*h),v=[48,62,79,97,114][i],q=.005*(i%2),R9=.041+.005*((i*5)%3)/2,y1=[-.45,-.38,-.29,-.26,-.28,-.36,-.44,-.42,-.47][i]-.012*(f>0?(i*3)%4:(i*7)%4),r=[.318,.322,.330][i]??.338+q*.6,y0=i?.10-.03*(i%2):.06
   const L=i?arc(M,i>4?e(g,.04,.004):M.lat(f*1.5,v,.002),M.peau(f*h,27),i>4?u=>(.074+q)*(.6+.4*ease(u*2)):gonfler([0,.060,.071][i]||.078+q),4):[M.lat(f*1.5,48,0),e(f*17,.9,.036),e(f*37,.93,.052)]
   anglaise(M,L,[P(f*h,y0,r),P(f*h,-.03,r),pend(f*h*(i>2?1:.98),mix(-.03,y1,.55),R9+.012,r),pend(f*h*(i>2?1:.93),y1,R9+.012,r-.012)],R9,{l:.080,tours:(-y1+y0)/.122+.3,sens:f,chaine:brin9(g),bombe:.024,evase:.42,pas9:11,K:3,fond:.42,plein:i<3});yield}
  folles(M,[[-14,.72,-30,2,0],[18,.75,12,8,1]]);yield}},
 vanilles:{nom:'Vanilles',*faire(M){M.cuir({k:(g,f)=>.012+.026*(1-ease((f-.7)/.3)),ombre:.42,nu:24,nv:7});yield;yield* seme(M,M.fin?98:40,.99,(g,f,i)=>{const c=M.epi(g,f,0),N=dir9(M.dehors(c)),a=i*2.4,q=(.112+.02*(i%3))*(1+.22*ease((f-.55)/.4)*ease((abs(((g+540)%360)-180)-70)/40)-.38*ease((f-.55)/.3)*ease((78-abs(((g+540)%360)-180))/24)),d=[cos(a)*.020,0,sin(a)*.020],r=M.epi(g,f+.25,.0),t=dir9(plus(r,c,-1));M.meche([c,plus(c,N,q*.45),plus(plus(plus(c,N,q*.72),t,q*.4),d),plus(plus(plus(c,N,q*.62),t,q*.92),d,1.4)],M.fin?.0225:.028,{n:M.fin?4:8,K:5,ferme:true,e:1,bout:'rond',code:10,motif:7,ecart:.02,racine:.8,nuit:u=>mix(.5,1,ease(u/.6)),large:u=>(.8+.3*sin(PI*u))*sqrt(max(0,1-max(0,(u-.85)/.15)**2)),souple:1.3})});yield}},
 locks:{nom:'Locks',*faire(M){const F=M.fin,brin9=h=>h<122?5:h<163?4:h<197?3:h<238?2:1,tour=g=>(g+360)%360;M.cuir({k:sousRaie(.042,.55),ombre:.42,nu:26,nv:8});yield;for(const [c,h] of [[2,214],[3,180],[4,146]])M.chaine(c,[P(h,.02,.34),P(h,-.12,.36),pend(180+(h-180)*.95,-.26,.05,.37),pend(180+(h-180)*.9,-.39,.05,.37),pend(180+(h-180)*.86,-.5,.05,.37)]);for(const f of [-1,1])M.chaine(f<0?1:5,[P(f*78,.05,.33),P(f*77,-.07,.35),P(f*74,-.17,.36),pend(f*66,-.27,.045,.35),pend(f*60,-.36,.045,.35)]);let k=0;
  doublure(M,76,284,h=>.06-.12*ease((108-abs(180-h))/-22+1),-.22,(h,y)=>max(M.relief.rayon(h*deg9,Math.atan2(y,.3))*cos(Math.atan2(y,.3))+.020,habit9(h,y,nord)+.012,.285),{nu:14,ombre:.3,chaine:brin9});yield;
  const bout=h=>{const a=min(h,360-h);return a<70?-.37:a<122?-.235-.02*abs(a-96)/26:mix(-.3,-.5,ease((a-122)/36))},lock=(L,h,i,l,haut)=>{const y=bout(h)+.05*(((i*5)%7)/6-.5)-(haut?0:.03),q=haut?.374:.345,dos=min(h,360-h)>122,w=.012*sin(i*2.3),s=h>180?-1:1,a=s*min(h,360-h),v=dos?180*s+(a-180*s)*.86:a*.86,c=brin9(h),Q=[...L,P(a,.0,q),P(a+3*sin(i*1.7),mix(.0,y,.36),q+w),pend(mix(a,v,.6)+3*sin(i*2.9),mix(.0,y,.7),.036,.34),pend(v,y,.036,.34)]
   M.meche(Q,l,{n:10,K:5,ferme:true,e:1,bout:'rond',code:10,motif:15,chaine:c,racine:.7,large:u=>(.72+.28*ease(u/.14)+.1*sin(u*27+i))*sqrt(max(0,1-max(0,(u-.92)/.08)**2)),nuit:u=>(haut?1:.82)*mix(.7,1,ease(u/.2))});if(F&&i%6===2&&k++<5){const p=Q.at(-2),o=Q.at(-1);M.anneau([0,1,2].map(j=>mix(p[j],o[j],.3)),plus(o,p,-1),l*1.12,.0085,{haut:2,chaine:c,K:4,n:10})}}
  const n1=F?20:13,n2=F?23:17;for(let i=0;i<n1;i++){const h=mix(62,298,i/(n1-1));lock([M.epi(h,.42+.1*(i%2),0),M.epi(h,.62,.052),M.epi(h,.82,.056)],h,i,F?.0335:.041,false);yield}
  for(let i=0;i<n2;i++){const h=mix(55,305,i/(n2-1)),a=h>180?h-360:h,s=a<0?-1:1,b=abs(a),q=.074+.01*(i%2);lock(arc(M,b<118?M.lat(s*(2+4*(i%2)),mix(50,112,(b-55)/63),0):M.epi(h,.05+.09*(i%2),0),M.peau(a,22),gonfler(q+.006),4),h,i+3,F?.0335:.042,true);yield}
  for(const [g,h,y,r] of [[-12,-33,.03,.05],[-2,-10,.085,.05],[8,16,.07,.056],[18,44,.0,.05]]){M.meche([M.epi(g,.5,0),M.epi(mix(g,h,.3),.76,r+.018),[...M.peau(mix(g,h,.7),30,r)],[...M.peau(h,Math.asin(y/.3)/deg9,r-.014)]],.028,{n:7,K:5,ferme:true,e:1,bout:'rond',code:10,motif:8,large:u=>(.8+.2*ease(u/.2))*sqrt(max(0,1-max(0,(u-.88)/.12)**2)),souple:1.3});yield}}},
 plaquees:{nom:'Tresses plaquées',*faire(M){M.cuir({k:.006,ombre:.8,d:()=>.5});yield;M.chaine(3,[P(180,-.12,.3),P(180,-.18,.33),P(180,-.24,.35),P(180,-.3,.37),P(180,-.36,.39)]);const n=9;for(let i=0;i<n;i++){const t=mix(-72,72,i/(n-1)),L=rang(M,t,u=>.004+.018*min(1,u*9),10),z=L[10],c=abs(t)>50?null:3;M.meche(L,.03,{n:16,e:.95,bout:'coupe',code:5,motif:13,large:u=>.55+.45*ease(u/.08),ombre:1});const h=atan2(z[0],-z[2])/deg9,s=abs(h)>150?1:.6,y=z[1]-.2*s;M.meche([z,P(h,z[1]-.05,.3),P(h,mix(z[1],y,.6),.33),pend(h,y,.05,.33)],.026,{n:8,ferme:true,e:.9,bout:'rond',code:5,motif:6,chaine:c,ecart:.01,large:u=>(1-.35*u)*sqrt(max(0,1-max(0,(u-.93)/.07)**2)),souple:1.2});if(M.fin){const p=pend(h,y,.05,.33);M.boule([p[0],p[1]+.012,p[2]],.021,{chaine:c,code:i%2?6:9,n:7})}yield}}},
 natte:{nom:'Natte dans le dos',*faire(M){const T9=M.peau(180,-16,.03);M.cuir({k:sousTire(),ombre:.5});yield;yield* tires(M,T9,{n:29,k:.026,serre:30});yield;const L=[T9,[0,-.17,.35],pend(180,-.3,.07),pend(178,-.45,.075),pend(182,-.62,.07),pend(180,-.78,.06)];M.chaine(3,L);M.natte(L,.066,{tours:11,chaine:3,serre:.42,pas:3});yield;M.anneau(L[5],[0,-1,.2],.034,.011,{code:7,haut:1.8,chaine:3});yield;M.anneau(plus(T9,[0,-.03,.02]),[0,1,-.5],.056,.012,{code:7,haut:1.5,chaine:3});yield;pans(M,-.18,{l:.026});yield;folles(M,[[-20,.78,-34,4,0],[16,.8,20,10,1],[-48,.85,-58,-14,1],[52,.85,64,-22,2]],.02);yield}},
 couronne:{nom:'Natte en couronne',*faire(M){const e=cap(M);M.cuir({k:.012,ombre:.5});yield;for(let i=0;i<18;i++){const g=i*20;M.meche([e(g,1.05,-.040),e(g+2,.96,.004),e(g+4,.86,.026),e(g+8,.72,.034)],.060,{n:5,K:7,e:.55,bout:'coupe',racine:.95,ecart:-9});yield}for(let i=0;i<11;i++){const g=i*360/11;M.meche([e(g,.004,.016),e(g+5,.3,.036),e(g+10,.58,.038)],.074,{n:5,K:7,e:.5,bout:'coupe',racine:.46});yield}const L=[];for(let i=0;i<=16;i++)L.push(e(i*22.5+180,.66+.05*cos(i*22.5*deg9),.056));M.natte(L,.058,{tours:14,serre:0,bout:false,pas:4,K:7});yield;pans(M,-.16,{l:.024});yield;folles(M,[[-16,.8,-34,4,0],[14,.8,18,10,1],[52,.85,64,-22,2]],.018);yield}},
 queueHaute:{nom:'Queue haute',*faire(M){const T9=M.peau(180,62,.03),N=dir9([0,1,.5]);M.cuir({k:sousTire(.018),ombre:.5});yield;yield* tires(M,T9,{n:24,k:.018});yield;const L=[T9,plus(T9,N,.12),[0,T9[1]+.13,T9[2]+.17],[.01,.16,.42],[-.01,-.06,.46],[.02,-.27,.43]];M.chaine(3,L);gerbe(M,L,u=>.036+.062*sin(PI*min(1,u*1.02+.05))**.8*(1-.3*u),{n:8,chaine:3,seg:10,eclate:.7});yield;for(let i=0;i<3;i++){M.anneau(plus(T9,N,.012+i*.021),N,.044,.0125,{code:7,haut:1,chaine:3});yield}pans(M,-.22,{l:.03});yield;folles(M,[[-16,.8,-34,4,0],[14,.8,18,10,1],[52,.85,64,-22,2]],.02);yield}},
 vent:{nom:'Au vent',*faire(M){const e=cap(M);M.cuir({k:(g,f)=>.012+.062*(1-ease((f-.74)/.24)),ombre:.42});yield;for(const [c,x] of [[2,-.16],[3,0],[4,.16]])M.chaine(c,[[x*1.2,.12,.26],[x*1.3,.1,.36],[x*1.25,.05,.46],[x*1.1,.03,.55],[x,.05,.64]]);
  for(let i=0;i<10;i++){const u=-1+i/4.5,g=u*59+3*sin(i*2.6),q=[0,.024,.010][i%3],x=sin(u*1.05)*.27,y=.235-.12*u*u+q,L=.24+.05*sin(i*2.2);M.meche([e(g,.985,.004),e(g*1.02,.93,.044+q*.5),e(g*1.0,.78,.088+q),e(g*.92,.46,.112+q),[x*1.02,y+.05,.24],[x*1.10,y+.02,.36+L*.4],[x*1.06+.02,y+.03*sin(i*1.7),.36+L]],.078,{n:9,K:5,ferme:true,e:.42,racine:.36,vol:.30,pointe:2,fil:.72,chaine:x<-.09?2:x>.09?4:3});yield}
  for(const f of [-1,1])for(let i=0;i<4;i++){const g=f*(68+i*13),y=.06-.045*i,L=.40-.03*(i%2);M.meche([e(g,1.0,0),e(g+f*9,.90,.034),P(f*(104+i*8),y+.03,.325),[f*(.235-.01*i),y+.01,.26],[f*(.20-.012*i),y+.02*sin(i*2),L]],.056,{n:8,ferme:true,e:.46,racine:.6,vol:.2,pointe:2,fil:.72,chaine:f<0?2:4});yield}
for(let r=1;r<4;r++){const n=6-(r>2?1:0);for(let i=0;i<n;i++){const t=mix(-68,68,i/(n-1)),v=50+r*29,q=.02*(i%2)-.01*r,x=sin(t*deg9)*.3,y=.2*cos(t*deg9)-.03-.045*r,L=.22+.05*sin(i*2.2+r)-.02*r;M.meche([M.lat(t,v,0),M.lat(t,v+8,.074+q),M.lat(t*.98,min(150,v+36),.089+q),[x*1.12,y+.05,.36+q+.02*r],[x*1.13+.01,y+.02,.36+L*.6],[x*1.08+.02,y+.03+.025*sin(i*1.7+r),.36+L]],.078,{n:9,ferme:true,e:.46,racine:.65,vol:.18,pointe:2,fil:.72,chaine:x<-.09?2:x>.09?4:3})}yield}nuque(M,{n:7,l:.06,f:1.12});yield;
  for(const f of [-1,1])for(let i=0;i<(M.fin?3:2);i++){const g=f*(66+i*19),y=.14-.035*i,L=.42-.03*(i%2);M.meche([e(g,.86,-.003),e(g+f*8,.74,.038),e(g+f*20,.62,.070),[f*(.244-.012*i),y+.01,.27],[f*(.20-.02*i),y+.02*sin(i*2.3),L]],.070,{n:7,K:5,ferme:true,e:.46,racine:.40,vol:.26,pointe:2,fil:.72,chaine:f<0?2:4});yield}
  for(let i=0;i<(M.fin?5:3);i++){const t=mix(-44,44,i/(M.fin?4:2)),x=sin(t*deg9)*.29,y=.115-.05*abs(sin(t*deg9))-.03*(i%2);M.meche([M.lat(t,108,.010),M.lat(t,122,.052),M.lat(t*.98,140,.062),[x*1.06,y-.02,.345],[x*1.04,y-.11,.385+.02*(i%2)]],.078,{n:7,K:5,ferme:true,e:.40,racine:.45,vol:.26,pointe:2,fil:.72,ombre:.74,chaine:x<-.09?2:x>.09?4:3});yield}folles(M,[[-14,.72,-34,8,0],[24,.75,30,8,1],[40,.8,56,-10,2]]);yield}},
 criniere:{nom:'Crinière',*faire(M){const e=cap(M);M.cuir({k:.03,ombre:.38});yield;for(const [c,h] of [[2,214],[3,180],[4,146]])M.chaine(c,[P(h,.02,.36),P(h,-.1,.41),P(h,-.22,.44),pend(h,-.33,.08,.44),pend(h,-.43,.07,.44)]);for(const f of [-1,1])M.chaine(f<0?1:5,[P(f*80,.08,.35),P(f*80,-.04,.4),P(f*78,-.15,.42),pend(f*70,-.25,.05,.4),pend(f*64,-.34,.05,.4)])
  for(let i=0;i<17;i++){const g=62+i*14.75,s=i%2?1:-1,b=g>112&&g<248,y=b?-.42+.07*(i%3):-.3+.05*(i%3),h=b?180+(g-180)*.84:g>180?-(360-g)*.86:g*.86;M.meche([e(g,.12,0),e(g,.46,.07),e(g+3*s,.76,.1),P(g>180?g-360:g,-.09,.395),pend(h,mix(-.12,y,.6),.09,.42),pend(h+5*s,y,.1,.43)],.092,{n:10,ferme:true,e:.42,pointe:2.1,fil:.72,chaine:b?g<163?4:g>197?2:3:g<180?5:1});yield}
  for(let i=0;i<11;i++){const g=i*32.7+16,s=i%2?1:-1;if(abs(((g+540)%360)-180)<34)continue;M.meche([e(g,.03,0),e(g+4*s,.3,.09),e(g+8*s,.58,.13),e(g+11*s,.86,.18),e(g+13*s,1.06,.235)],.1,{n:8,ferme:true,e:.46,pointe:1.8,fil:.74});yield}
  for(let i=0;i<10;i++){const u=-1+(2*i+1)/10,s=u<0?-1:1,g=u*58,q=[0,.024,.010][i%3];M.meche([e(g,.99,.004),e(g*1.03,.91,.040+q*.5),e(g*1.12,.76,.094+q),e(g*1.34+4*s,.66-.05*(i%2),.150+q),e(g*1.60+9*s,.76-.08*(i%3),.205)],.062,{n:7,K:5,ferme:true,e:.5,pointe:1.8,fil:.76,racine:.34,vol:.34});yield}
  for(let i=0;i<5;i++){const u=-1+i/2,s=u<0?-1:1;M.meche([M.lat(u*15,58+8*(i%2),0),M.lat(u*22,64,.10),M.lat(u*44+3*s,74,.170),M.lat(u*66+7*s,82,.215)],.090,{n:7,ferme:true,e:.46,pointe:1.9,fil:.74,racine:.75,vol:.2});yield}folles(M);yield}},
 tonsure:{nom:'Tonsure',*faire(M){const e=cap(M);M.cuir({k:.01,ombre:.6,nu:44,nv:14,d:(g,f)=>ease((f-.4)/.07)});yield;
  const n=M.fin?22:14;for(let i=0;i<n;i++){const g=(i+.5)*360/n;M.meche([e(g,.455,-.004),e(g+2,.53,.008),e(g+3,.65,.019),e(g+3,.79,.014)],M.fin?.052:.076,{n:5,K:5,e:.34,racine:.45,vol:.35,pointe:2.6,fil:.6});yield}
  for(let i=0;i<22;i++){const g=i*360/22,q=.007*(i%2),c=abs(((g+540)%360)-180),a=c<60?1.03:1.05;M.meche([e(g,.49,-.002),e(g+2,.61,.033+q),e(g+3,.84,.043+q),e(g+2,a+.03*(i%2),.018)],.055,{n:6,ferme:true,e:.52,pointe:2.6,fil:.6,racine:.45,vol:.36});yield}}},
 mirase:{nom:'Mi-rasé',*faire(M){const F=M.fin;M.cuir({k:.009,ombre:.85,nu:48,nv:12,d:(g,f,h,q)=>mix(1,.5,ease((ecart(h,q)-14)/5))});yield;M.chaine(1,[P(-84,.06,.31),P(-86,-.08,.32),pend(-74,-.22,.04,.31),pend(-60,-.33,.04,.31),pend(-54,-.44,.04,.31)]);M.chaine(2,[P(226,-.02,.33),P(226,-.14,.34),pend(222,-.26,.05,.34),pend(216,-.36,.05,.35),pend(214,-.46,.05,.35)]);
  doublure(M,178,278,h=>.10-.04*ease((h-252)/24),h=>mix(-.19,-.09,ease((h-246)/26)),(h,y)=>max(M.relief.rayon(h*deg9,Math.atan2(y,.3))*cos(Math.atan2(y,.3))+.016,habit9(h,y,nord)+.012,.27),{nu:11,ombre:.32,chaine:h=>h>244?1:2});yield;
  for(let i=0;i<5;i++){const v=48+i*14.5,h=-79-i*7,q=.007*(i%2),y=-.4+.03*i,c=M.lat(-32,mix(v,90,.2),.074+q),y1=min(.07,c[1]-.06),y2=min(-.1,y1-.12);M.meche(onde([M.lat(15,v,-.002),M.lat(-4,v+1,.066+q),c,P(h,y1,.325+q),P(h,y2,.33+q),pend(h*.9,-.25,.045+q,.32),pend(h*.76,y,.05+q,.32)],.016,i),.07,{n:12,ferme:true,e:.44,chaine:1,racine:.7,vol:.16,pointe:2.4,fil:.7});yield}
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
  for(let i=0;i<11;i++){const g=100+i*16,h=180+(g-180)*.74,q=.006*(i%2);M.meche([e(g,.34,.032),e(g,.52,.060+q),e(g,.72,.062+q),P(pli(g),-.09,.346+q),P(h,-.2,.368),pend(h,-.35-.05*sin(i*2),.05,.385)],.068,{n:8,K:5,ferme:true,e:.42,pointe:2.2,fil:.74,racine:.75,vol:.2,chaine:3});yield}
  for(let i=0;i<10;i++){const g=102+i*17.4,s=i%2?1:-1;M.meche([e(g,.05,.056),e(g,.32,.096),e(g+2*s,.58,.114),P(pli(g)+4*s,-.05,.384),P(pli(g)+6*s,-.18-.035*(i%3),.400)],.078,{n:7,K:5,ferme:true,e:.42,pointe:1.9,fil:.76,racine:.7,vol:.25,chaine:3});yield}
  for(const f of [-1,1])for(let i=0;i<3;i++){const g=f*(56+i*17);M.meche([M.lat(f*30,74+i*16,.03),e(g*.94,.62,.088),e(g,.84,.070),e(g+f*5,1.06+.05*(i%2),.022)],.072,{n:6,K:5,ferme:true,e:.42,pointe:2.1,fil:.74,racine:.75,vol:.2});yield}
  for(let r=0;r<5;r++){const n=5-(r&1);for(let i=0;i<n;i++){const t=mix(-40,40,(i+(r&1?.5:0))/(5-1)),v=47+r*18.5,q=(r>3?.40:1-.115*r)*(1+.10*(i%2)),w=[7,15,24,33,42][r];M.meche([M.lat(t,v,.006),M.lat(t,v+w*.12,.085*q),M.lat(t*1.04,v+w*.48,.155*q),M.lat(t*1.09,v+w,.195*q)],.082,{n:6,K:5,ferme:true,e:.58,racine:.85,vol:.2,pointe:1.5,fil:.8})}yield}folles(M,[[-14,.72,-30,2,0],[18,.75,12,8,1],[34,.8,46,-4,2]]);yield}},
 cosaque:{nom:'Mèche de guerre',*faire(M){M.cuir({k:.006,ombre:.85,nu:40,nv:12,d:(g,f)=>.34*(1-ease((f-.93)/.08))});yield;const T9=M.peau(0,84,.012),L=[T9,[.03,.37,-.02],[-.11,.37,-.01],[-.25,.25,.01],[-.315,.07,.03],[-.33,-.1,.05],[-.345,-.23,.03]];M.chaine(1,[[-.21,.3,.0],[-.29,.17,.015],[-.32,.04,.035],[-.33,-.09,.05],[-.345,-.23,.03]]);gerbe(M,L,u=>.03+.036*sin(PI*min(1,u+.08))**.7*(1-.3*u),{n:6,chaine:1,seg:11,eclate:.4});yield;M.anneau(plus(T9,[.008,.03,-.01]),[.3,1,-.4],.036,.011,{haut:1.6});yield}},
 feu:{nom:'Crête de feu',teinte:{cheveux:0xffc93a,pointes:0xd8240e},*faire(M){const F=M.fin,r=M.r;
  const loin=(h,q,k)=>{const v=atan2(sin(q*deg9),cos(q*deg9)*cos(h*deg9))/deg9,w=v<-60?v+360:v;return hypot(ecart(h,q),k*max(0,44-w,w-210))}
  M.cuir({k:.007,ombre:.9,nu:38,nv:11,d:(g,f,h,q)=>.95*(1-ease((loin(h,q,1.15)-15)/51)),chaud:(h,q)=>1-ease((loin(h,q,3.2)-10)/32)});yield;
  const flamme=(a,dir,L,l,e,o)=>{const n=F?o.n||8:4,c=langue9(a,dir,L,o),Q=[];for(let i=0;i<=n;i++)Q.push(c(i/n));Q.long=L;M.meche(Q,L*.5,{brut:true,ferme:true,K:F?6:4,code:12,spire:[0,0],e:e/l,groupe:o.grain,large:u=>l*ventre9(u),face:()=>[cos(o.tors||0),0,sin(o.tors||0)],nuit:()=>1,souple:.8*L,defait:(u,p,b)=>[b[0]*.03*u*u,-.02*u*u,b[2]*.03*u*u,Math.floor(o.grain*3)]})}
  const pose=(t,u,k=-.012)=>{const v=mix(40,214,u)*deg9,D=[sin(t*deg9),cos(t*deg9)*sin(v),-cos(t*deg9)*cos(v)];return [surPeau(M,D,k),D]},haut=u=>.20+.21*sin(PI*min(1,.14+u*.88))**.9,monte=(D,x,u,k=.95)=>dir9([x,D[1]+k*ease((u-.22)/.55),D[2]*.9])
  const n=F?10:7;for(let i=0;i<n;i++){const u=(i+.2)/(n-.4),[a,D]=pose((i%2?1:-1)*1.2,u);flamme(a,monte(D,D[0]*.4,u),haut(u)*(1+.12*(i%2)-.06*((i*2)%3)),.62,.34,{couche:mix(.22,.46,u),cote:(i%2?1:-1)*.06,tors:(i%2?1:-1)*.35,grain:r()});yield}
  for(const s of [-1,1])for(let i=0;i<n-1;i++){const u=(i+.8)/(n-.3),[a,D]=pose(s*7.5,u);flamme(a,monte(D,s*.20,u),haut(u)*(.60+.10*((i+(s>0))%2)),.66,.36,{couche:mix(.22,.44,u),cote:s*.10,tors:s*.7,grain:r()});yield}
  if(F)for(const s of [-1,1])for(let i=0;i<8;i++){const u=(i+.5)/8,[a,D]=pose(s*14,u);flamme(a,monte(D,s*.6,u,.7),haut(u)*.36,.72,.40,{couche:mix(.2,.5,u),cote:s*.06,tors:s*1.1,grain:r(),n:6})}
}},
 })
 const lignes9=[[0,-30,-66],[13,-30.5,-65],[24,-31,-62],[36,-25,-58],[52,-19,-52],[70,-11,-46],[86,-1,-38],[100,12,-26]],joue=(M,h,t,k=0)=>{const a=min(100,abs(h));let i=0;while(i<lignes9.length-2&&a>lignes9[i+1][0])i++;const A=lignes9[i],B=lignes9[i+1],f=(a-A[0])/(B[0]-A[0]);return M.peau(h,mix(mix(A[1],B[1],f),mix(A[2],B[2],f),t),k)},levre=(M,x,Y,k=.014)=>{const q=M.C.devant(x,Y,k);return [q[0],q[1]-M.C.y,q[2],k]}
 const naissant=(M,{d=.55,haut=0,bas=1.16,tempe=true,levreHaut=true,mentonSeul=0,mentonNu=0}={})=>{const H9=typeof haut==='function'?haut:()=>haut;const F=M.fin,nu=F?36:18,nv=F?8:4,a0=M.code,first=M.n;M.code=3;M.num=.5
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const h=mix(-102,102,i/nu),u=H9(h),t=mix(u-.1,bas,j/nv),p=joue(M,h,t,.0045),b=ease((t-u+.1)/.16)*(1-ease((t-bas+.22)/.2))*(1-ease((abs(h)-(tempe?94:78))/8))*(mentonSeul?1-ease((abs(h)-mentonSeul)/9):1)*(mentonNu?ease((abs(h)-mentonNu)/14):1);M.sommet(p,M.dehors(p),[0,-1,0],.5,d*b,.7,[0,0,0,0],[h/180,t*.5-.6,0,0])}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const A=first+j*(nu+1)+i,B=A+nu+1;M.tri(A,A+1,B);M.tri(A+1,B+1,B)}
  if(levreHaut){const o=M.n,n=F?16:6,m=F?4:2,Y0=min(-.084,M.C.nez.Y-.004);for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const x=mix(-.118,.118,i/n),w=j/m,Y=mix(Y0,M.C.levre.Y+.004,w)-(1.1+1.5*(1-w))*x*x,p=levre(M,x,Y,.0045);M.sommet(p,M.dehors(p),[0,-1,0],.5,d*(.35+.65*ease(w/.3))*(1-.5*ease((w-.75)/.25))*(1-ease((abs(x)-.07)/.045)),.7,[0,0,0,0],[x*2,Y*3,0,0])}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const A=o+j*(n+1)+i,B=A+n+1;M.tri(A,A+1,B);M.tri(A+1,B+1,B)}}
  M.code=a0}
 const enBarbe=function*(M,f){const a=M.code;M.code=1;yield* f();M.code=a}
 const bacchante=(M,L,l,o={})=>{const C=M.C,bas=max(min(0,(C.nez.Y+.081)*.9),C.levre.Y+.112);for(const f of [-1,1])M.meche(L.map(([x,Y,k],i)=>{const y=Y+bas*(1-ease((x-.07)/.08)),q=x<.013?x-.008:x;return k===undefined?[f*q,y,-.3]:k<0?[f*q,y,k]:levre(M,f*q,y,k)}),l,{n:8,ferme:true,e:.72,racine:.72,vol:.3,pointe:1.5,fil:.8,defait:(u,p,b,N)=>[f*.012*u,-.016*u*u,-.004,1],...o})}
 const niveau9=(M,h,y)=>{const O=M.relief.O;let e=-20;for(let i=0;i<7;i++){const p=M.peau(h,e);if(abs(p[1]-y)<.001)break;e=clamp(e+(y-p[1])/.25/deg9*.9,-84,60)}const p=M.peau(h,e);return p[1]>y+.02?0:hypot(p[0],p[2])},descente=(M,h0,y0,h1,y1,{k=.034,e=.045,n=6,ondes=0,ph=0,jet=0}={})=>{
  const L=[],R9=[];for(let i=0;i<=n;i++){const u=i/n,y=mix(y0,y1,u),h=mix(h0,h1,ease(u*1.15)),rs=niveau9(M,h,y);L.push([h,y]);R9.push(i?max(rs+k*min(1,u*n*.7),y<-.155?habit9(h,y,nord)+e:0)+jet*u*u:rs)}
  for(let t=0;t<3;t++)for(let i=1;i<n;i++)R9[i]=max(R9[i],(R9[i-1]+R9[i+1])/2);return L.map(([h,y],i)=>{const p=P(h,y,R9[i]),o=ondes*sin(ph+i*1.5)*(i/n),g=h*deg9;p[0]+=o*cos(g);p[2]+=o*sin(g);return i?p:[...p,0]})}
 const fond9=(M,bas,{haut=.06,de=94,k=.02,e=.024,vers=h=>h*.94,suit=null}={})=>{const F=M.fin,H9=typeof haut==='function'?haut:()=>haut,nu=F?26:12,nv=F?6:3,o=M.n;M.num=.5;for(let i=0;i<=nu;i++){const h=mix(-de,de,i/nu),L=descente(M,h,joue(M,h,H9(h))[1],vers(h),bas(h),{k,e,n:nv});for(let j=0;j<=nv;j++){const p=L[j],b=1-ease((abs(h)-de+16)/16);M.sommet(p,[p[0],p[1]*.2+.02,p[2]],[0,-1,0],j/nv*.5,(i%2?1:-1)*.8,(.34+.2*j/nv)*(.6+.4*b),suit?[6,M.vif(6,p[0],p[1],p[2],0,0,0)[1],suit(h)*ease(j/nv*1.6),0]:[0,j/nv*2,.12*j/nv,0],[0,0,0,3])}}for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const A=o+i*(nv+1)+j,B=A+nv+1;M.tri(A,B,A+1);M.tri(A+1,B,B+1)}}
 const fournie=function*(M,{long=.05,l=.06,n=19,serre=0,ondes=0,pointe=1.9,vol=.034,bout='pointe',rangs=2,de=88,forme=h=>cos(h*deg9*.92)**2,desordre=0,milieu=0,e=.04,creux=.8}={}){
  if(long>.12)M.chaine(6,[[0,-.23,-.31],[0,-.25-long*.25,-.345],[0,-.25-long*.5,-.36],[0,-.25-long*.75,-.36],[0,-.25-long,-.355]])
  fond9(M,h=>{const q=forme(h);return max(-.44,mix(-.19,-.235-long*creux,q))},{...milieu?{}:{vers:h=>h*(1-serre*forme(h))*.94},suit:long>.12?h=>ease((forme(h)-.12)/.26):null})
  yield;for(let c=0;c<rangs;c++){const m=n-(c&1);for(let i=0;i<m;i++){const h=mix(-de,de,i/(m-1)),q=forme(h),y0=joue(M,h,c?.0:.3)[1],y1=mix(-.2+.028*c,-.262-long*(c?.84:1),q)-.014*(i%3)*(.4+q)+.05*c*(1-q)*0,w=desordre*sin(i*2.7+c),h1=(milieu?mix(h,(h<0?-1:1)*milieu,.75*q):h*(1-serre*q))+w*16
    M.meche(descente(M,h,y0,h1,y1,{k:vol*(c?1.15:.8)+.007*(i%2),e:e+(c?.022:0)+.006*(i%2),n:y1<-.4?8:6,ondes,ph:i*1.4,jet:abs(w)*.07}),l*.68*(1-.34*abs(h)/90),{n:y1<-.4?10:7,ferme:true,e:.5,K:5,bout:q>.6?bout:'pointe',racine:mix(.3,.07,ease((abs(h)-26)/22)),nait:.06,vol:.42,pointe,fil:.8,chaine:long>.12&&q>.25?6:null,ombre:c?1:.88,souple:1.2,marge:0});if(i%3===2)yield}}}
 const moustachue=(M,k=1)=>bacchante(M,[[.004,-.088,.012],[.045,-.1,.024*k],[.09,-.122,.024*k],[.118,-.156,.018]],.03*k)
 Object.assign(barbes9,{
 non:{nom:'Sans barbe',faire(){}},
 moustache:{nom:'Moustache',*faire(M){yield* enBarbe(M,function*(){bacchante(M,[[.003,-.086,.012],[.044,-.098,.026],[.088,-.116,.026],[.128,-.126,.018]],.034);yield;bacchante(M,[[.012,-.094,.018],[.05,-.112,.03],[.092,-.134,.026]],.024);yield})}},
 bouc:{nom:'Bouc',*faire(M){naissant(M,{d:.4,mentonSeul:30});yield;yield* enBarbe(M,function*(){for(const [h,L] of [[-14,.03],[14,.03],[-8,.07],[8,.07],[0,.105]]){M.meche(descente(M,h,-.168-.009*(h/14)**2,h*.45,-.262-L,{k:.034,e:.05}),.039,{n:9,ferme:true,e:.8,racine:.5,nait:.16,pointe:1.7,marge:0});yield}bacchante(M,[[.003,-.088,.012],[.045,-.1,.02],[.082,-.118,.014]],.021);yield})}},
 pleine:{nom:'Barbe courte',*faire(M){naissant(M,{d:.85});yield;yield* enBarbe(M,function*(){yield* fournie(M,{long:.02,l:.064});yield;moustachue(M);yield})}},
 longue:{nom:'Barbe longue',*faire(M){naissant(M,{d:.85});yield;yield* enBarbe(M,function*(){yield* fournie(M,{long:.25,l:.066,ondes:.012,serre:.3});yield;moustachue(M,1.15);yield})}},
 naissante:{nom:'Trois jours',*faire(M){naissant(M,{d:.62});yield}},
 collier:{nom:'Collier',*faire(M){const haut=h=>.42*ease((abs(h)-7)/36);naissant(M,{d:.7,haut,levreHaut:false});yield;yield* enBarbe(M,function*(){fond9(M,h=>mix(-.19,-.235,cos(h*deg9)**2),{haut:h=>haut(h)+.03});yield;for(let i=0;i<29;i++){const h=mix(-94,94,i/28),q=cos(h*deg9*.9)**2;M.meche(descente(M,h,joue(M,h,haut(h)*.86+.01*(i%3))[1],h*.97,mix(-.2,-.272,q)-.012*(i%3),{k:.03+.007*(i%2),e:.034,n:5}),.031,{n:7,ferme:true,e:.55,K:5,racine:.3,vol:.42,pointe:1.7,marge:0});yield}})}},
 favoris:{nom:'Favoris',*faire(M){naissant(M,{d:.5,levreHaut:false,mentonNu:44});yield;M.code=1;for(const f of [-1,1])for(let r=0;r<2;r++)for(let i=0;i<9;i++){const h=99-i*4.6+r*2,e=15-i*4.4-r*4;M.meche([M.peau(f*h,e,0),M.peau(f*(h-1.5),max(e-8,-28),.022+.008*r),M.peau(f*(h-6),max(e-18,-31),.034+.008*r),M.peau(f*(h-13-2*(i%2)),max(e-28-(i%3)*2,-34-1.5*(i%3)),.02)],.027,{n:7,K:5,ferme:true,e:.6,racine:.35,vol:.4,pointe:1.7});yield}M.code=0}},
 guidon:{nom:'En guidon',*faire(M){yield* enBarbe(M,function*(){bacchante(M,[[.003,-.086,.012],[.05,-.1,.028],[.1,-.118,.03],[.146,-.108,.032],[.174,-.078,.036],[.168,-.046,.036],[.15,-.048,.034]],.033,{n:12,pointe:1.25});yield})}},
 chevron:{nom:'En chevron',*faire(M){const C=M.C,bas=max(min(0,(C.nez.Y+.081)*.9),C.levre.Y+.112),Y=C.levre.Y;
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
 const tour9=(h,av=36,ar=4)=>mix(av,ar,(1-cos(h*deg9))/2),rases9=new Set(['nu','chauve','tonsure','ras','eclair','vagues']),libre=(M,L=[4,2,5,1,3])=>L.find(c=>!M.chaines[c])??null
 const serrer=(M,l,k,av,ar)=>{const [m0,m1]=M.masse13||[0,0];for(let i=0;i<M.cheveux;i++){const b=i*4,code=i>=m0&&i<m1?0:M.Q[b+3];
  if(code===2||code>5&&code<10)continue;const a=i*3,[h,e,d]=M.vers([M.P[a],M.P[a+1],M.P[a+2]]),s=abs(e/deg9-tour9(h/deg9,av,ar))*.0052-l,bas=code===4&&e/deg9<tour9(h/deg9,av,ar);if(s>.14&&code!==4)continue;const f=bas?0:ease(s/.12),r=M.relief.rayon(h,e),m=min(r+k-.007+max(0,s)*(bas?.12:1.5),r+(d-r)*mix(min(1,(k-.008)/.085),1,f)),O=M.relief.O,gonfle=code===4&&!bas&&s>0?.085*ease(s/.075)*(1-ease((s-.1)/.32)):0,n=min(d,m)+gonfle;
  if(abs(n-d)>1e-5)for(let q=0;q<3;q++)M.P[a+q]=O[q]+(M.P[a+q]-O[q])*n/d;M.V[b+2]*=f;M.V[b+3]*=f;if(hypot(M.H[b],M.H[b+1],M.H[b+2])<.07)for(let q=0;q<3;q++)M.H[b+q]*=f}}
 const ceindre=(M,l,k,{av,ar,n=46,code=7,plis=.0025}={})=>{const F=M.fin,T9=F?[[-1,-.013],[-.86,.001],[-.3,.007],[.3,.008],[.86,.002],[1,-.013]]:[[-1,-.01],[0,.007],[1,-.01]],K=T9.length,first=M.n,a0=M.code;n=F?n:20;M.code=code;M.num=.5
  for(let i=0;i<=n;i++){const h=360*i/n-180,e=tour9(h,av,ar),at=(g,j)=>M.peau(g,tour9(g,av,ar)+T9[j][0]*l/.0052,k+T9[j][1]+plis*sin(g*.19+j*1.7)*(abs(T9[j][0])<.95?1:0));for(let j=0;j<K;j++){const p=at(h,j),q=at(h+4,j),N=dir9(M.dehors(p)),w=T9[j][0];M.sommet(p,[N[0],N[1]+w*abs(w)*.9,N[2]],dir9(plus(q,p,-1)),i/n*22,w,1-.35*w**6,[0,0,0,0],null)}}
  for(let i=0;i<n;i++)for(let j=0;j<K-1;j++){const A=first+i*K+j;M.tri(A,A+1,A+K);M.tri(A+1,A+K+1,A+K)}M.code=a0}
 const pendants=(M,h,e,k,L,o={})=>{const c=M.peau(h,e,k),N=dir9(M.dehors(c)),ch=o.chaine===undefined?libre(M,h>0?[4,5,2,3,1]:[2,1,4,3,5]):o.chaine,bas=(dh,y)=>pend(h+dh,y,.05,hypot(c[0],c[2])+.02),y0=c[1],lg=max(...L.map(q=>q[1])),axe=u=>u<.2?plus(c,N,.03*u/.2):bas(0,y0-lg*(u-.2)/.8);if(ch!==null)M.chaine(ch,[0,.25,.5,.75,1].map(axe));for(const [dh,g,l] of L)M.meche([plus(c,N,.006),plus(plus(c,N,.034),[0,-.02,0]),bas(dh*.6,y0-g*.5),bas(dh,y0-g)],l,{n:7,ferme:true,e:o.e||.22,ecart:-9,bout:'coupe',code:7,chaine:ch,large:o.large||(u=>.62+.5*u),souple:1.5,defait:()=>[0,0,0,3]});return [c,N,ch,bas,y0]}
 const tempes=(M,f,g,y,fn)=>{const L=[M.epi(f*g,.74,.02),M.epi(f*(g+6),.97,.056),P(f*(g+4),-.03,.336),P(f*(g+2),mix(-.05,y,.5),.342),pend(f*(g-6),y,.05,.33)],c=M.chaines[f<0?1:5]?f<0?1:5:(M.chaine(f<0?1:5,L),f<0?1:5);M.code=0;M.natte(L,.021,{tours:6,chaine:c,serre:.25,pas:3,K:4,bout:false});M.meche([L[4],plus(L[4],[0,-.03,-.004]),plus(L[4],[f*.004,-.065,0])],.017,{n:4,ferme:true,e:.9,K:5,ecart:-9,chaine:c,racine:.8});fn(u=>{const x=u*4,i=min(3,Math.floor(x));return [0,1,2].map(j=>mix(L[i][j],L[i+1][j],x-i))},c)}
 const cercler=(M,c,t,serre=.8,ep=.01)=>{const R9=M.chaines[c],i=min(3,Math.floor(t)),A=R9[i],B=R9[i+1],o=[0,1,2].map(j=>mix(A[j],B[j],t-i)),ax=dir9(plus(B,A,-1));let r=0;const pr=[];for(let q=0;q<M.cheveux;q++){if(M.V[q*4]!==c)continue;const d=plus([M.P[q*3],M.P[q*3+1],M.P[q*3+2]],o,-1),s=d[0]*ax[0]+d[1]*ax[1]+d[2]*ax[2];if(abs(s)>.06)continue;const n=hypot(d[0]-ax[0]*s,d[1]-ax[1]*s,d[2]-ax[2]*s);if(n>.15)continue;pr.push([q,s,n]);if(abs(s)<.022)r=max(r,n)}if(r<.008)return;const R0=max(.02,r*serre);for(const [q,s,n] of pr){const m=R0-.004+max(0,abs(s)-.014)*1.5;if(n>m)for(let j=0;j<3;j++){const x=M.P[q*3+j]-o[j]-ax[j]*s;M.P[q*3+j]=o[j]+ax[j]*s+x*m/n}}M.anneau(o,ax,R0+.002,ep,{haut:1.9,chaine:c,n:12})}
 const queues9={natte:[3],tresses:[1,5],queue:[3],queueHaute:[3],catogan:[3],couettes:[1,5],cosaque:[1]}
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
 const devant=(M,y,n,l,o={})=>{M.chaine(6,[P(0,-.3,.3),...[.25,.5,.75,1].map(k=>sous(0,mix(-.35,y,k),.05,.36))]);for(let i=0;i<n;i++){const u=n>1?-1+2*i/(n-1):0,h=u*(o.large||34),b=mix(y,-.42,abs(u)**1.6*(o.rond??.7)),v=o.fourche?(u<0?-1:1)*o.fourche:h*(1-(o.serre||.3)),q=.012*(i%2);M.meche(onde([P(h*.8,-.22,.22),bord9(h,-.36,.33),sous(mix(h,v,.4),mix(-.38,b,.4),.045+q,.36),sous(mix(h,v,.8),mix(-.38,b,.75),.05+q,.36),sous(v,b,.045+q,.35)],o.ondes||0,i),l,{n:9,ferme:true,e:.5,chaine:6,vol:.12,racine:.75,pointe:1.9,fil:.72,ecart:-9})}}
 const sortiesB9={
 longue(M){devant(M,-.56,7,.052,{ondes:.01})},fleuve(M){devant(M,-.76,8,.062,{ondes:.018,rond:.55})},pointue(M){devant(M,-.6,6,.048,{serre:.95,rond:.9})},fourchue(M){devant(M,-.58,6,.046,{fourche:15,rond:0})},
 tressee(M){const L=[P(0,-.22,.22),bord9(0,-.36,.335),sous(0,-.47,.06,.36),sous(0,-.6,.06,.36),sous(0,-.7,.05,.35)];M.chaine(6,[P(0,-.32,.31),...L.slice(2,4),sous(0,-.65,.055,.355),L[4]]);M.natte(L,.056,{tours:8,chaine:6,serre:.45,pas:3});M.anneau(L[4],[0,-1,0],.032,.01,{haut:1.8,chaine:6})},
 jumelles(M){M.chaine(6,[P(0,-.32,.31),...[.25,.5,.75,1].map(k=>sous(0,mix(-.36,-.62,k),.05,.36))]);for(const f of [-1,1]){const L=[P(f*16,-.22,.22),bord9(f*17,-.36,.335),sous(f*18,-.48,.055,.36),sous(f*18,-.62,.045,.35)];M.natte(L,.043,{tours:7,chaine:6,serre:.4,pas:3});M.anneau(L[3],[0,-1,0],.027,.009,{haut:1.8,chaine:6})}},
 perlee(M){M.chaine(6,[P(0,-.32,.31),...[.25,.5,.75,1].map(k=>sous(0,mix(-.36,-.58,k),.05,.36))]);for(const [h,y] of [[-20,-.52],[0,-.58],[20,-.52]]){const L=[P(h,-.22,.22),bord9(h,-.36,.335),sous(h,mix(-.38,y,.5),.05,.36),sous(h*.92,y,.045,.35)];M.meche(L,.024,{n:9,ferme:true,e:1,bout:'rond',code:10,motif:12,chaine:6,ecart:-9,large:u=>1-.25*u});for(let k=0;k<3;k++){const x=(.97-k*.1)*3,i=min(2,Math.floor(x));M.boule([0,1,2].map(j=>mix(L[i][j],L[i+1][j],x-i)),.03-.002*k,{code:k%2?6:9,chaine:6,n:8})}}}
 }
 Perruque.sort=v=>!!(sorties9[v.coupe]||sortiesB9[v.barbe])
 Perruque.sortir=(C,v,fin=true)=>{if(!Perruque.sort(v))return null;const M=new Perruque(C,fin,5,v.habit==='viking');nord=M.nord;creux9=[max(0,-.33-(v.bord?.dos??0)),max(0,-.33-(v.bord?.face??0))].map(k=>min(k,.2));sorties9[v.coupe]?.(M);M.cheveux=M.n;if(sortiesB9[v.barbe]){M.code=1;sortiesB9[v.barbe](M)}M.poils=M.n;return M}
 Perruque.pas=function*(C,v,fin=true,film=false){yield* sonder9(C);const M=new Perruque(C,fin,v.graine||[...(v.coupe||'')].reduce((n,c)=>n*5+c.charCodeAt(0)&255,3),v.nord19||v.habit==='viking'),ici=()=>{nord=M.nord};M.film=film;ici();{const g=coupes9[v.coupe]?.faire(M,v);if(g?.next)for(const _ of g){yield;ici()}}M.cheveux=M.n;yield;ici();M.ras9=rases9.has(v.coupe);{const g=barbes9[v.barbe]?.faire(M,v);if(g?.next)for(const _ of g){yield;ici()}};M.poils=M.n;yield;ici();postiches10[v.parure]?.faire(M,v);return M}
 Perruque.batir=(C,v,fin=true)=>dun9(Perruque.pas(C,v,fin))
}
//@@ minois.js
'use strict'
const minois19=(()=>{
 const {round,floor}=Math,F={on:true,k:1.24,bas:.05,traits:{},patrons:{},parures:{},faits:0},moules=new Map(),masques=new Map(),crins=new Map()
 const garde=(m,k,v,n)=>{m.delete(k);m.set(k,v);while(m.size>n)m.delete(m.keys().next().value);return v}
 const neuf={tete:'ronde',joues:0,menton:0,machoire:0,oreilles:'rondes',nez:'bouton',nezT:0,oeil:'ronds',oeilT:0,oeilX:0,oeilY:0,oeilR:0,cils:'courts',sourcil:'naturels',sourcilT:0,sourcilY:0,bouche:'simple',boucles:'non',coupe:'court',barbe:'non',parure:'non',humeur:'calme',fard:1}
 const parle={m:.034,lh:.0085,lb:.006,la:-.06}
 const FIN=.62,LOIN=.3
 F.est=o=>F.on&&!!F.traits[o.id]
 F.visage=o=>{const q={...F.patrons[F.traits[o.id]?.patron]||{},...F.traits[o.id]},c=q.cheveux??o.hair??hairs[0];return {...neuf,...q,peau:q.peau??o.skin??skins[0],cheveux:c,yeux:q.yeux??o.iris??0x7a4a2a,sourcilC:q.sourcilC??o.brow??mixColor(c,0x140c0a,.3),poilC:q.poilC??o.beardColor??null}}
 function* mouler(v,fin){
  const cle=tetes.gabarit(v).cle+'|'+fin;let b=moules.get(cle);if(b)return garde(moules,cle,b,26)
  const r=yield* tetes.mouler(v,{fin}),M=r.M,n=M.n,my=min(-.14,r.g.np[0]-.076);b={cle,r,n,P:Float32Array.from(M.P),N:Float32Array.from(M.N),Q:Float32Array.from(M.Q),K:Float32Array.from(M.K),I:Uint16Array.from(M.I),J:new Float32Array(n),my};r.M=null
  for(let i=0;i<n;i++)b.J[i]=mines.suitMachoire(b.P[i*3],b.P[i*3+1],b.P[i*3+2],my);F.faits++;return garde(moules,cle,b,26)
 }
 function* grimer(v,b,fin0){
  const fin=fin0>LOIN?1:fin0
  const cle=[b.cle,v.oeil,v.oeilT,v.oeilR,v.humeur,v.sourcil,v.sourcilT,v.sourcilY,v.bouche,v.cils].join('|');let q=masques.get(cle);if(q)return garde(masques,cle,q,26)
  const m=new mines.Masque(b.r,v,{fin}),A=m.A,e={...mines.humeur('calme'),...mines.humeurs[v.humeur]};m.bordPeau(1);yield;m.bordPeau(-1);yield;m.poser(e);const n=A.n,prend=()=>A.P.slice(0,n*3),I=[];for(let i=0;i<A.I.length;i+=3){const g=round(A.Q[A.I[i]*4]);if(fin>.7||g!==3)I.push(A.I[i],A.I[i+1],A.I[i+2])}
  q={n,P:prend(),N:A.N.slice(0,n*3),Q:A.Q.slice(0,n*4),K:A.K.slice(0,n*3),I:Uint16Array.from(I),trou:m.trou.slice(),ouvert:m.ouvert.map(x=>x.slice()),ir:m.o.iris/mines.re,my:m.my};yield
  m.poser({...e,pg:1,pd:1});q.clos=prend();m.poser({...e,...parle});q.dit=prend();q.trou2=m.trou.slice();return garde(masques,cle,q,26)
 }
 const buste=(ample=0)=>[[0,0,0,0,0,0,0,0,0,0],[.10,.10,.10,.10,.10,.10,.10,.10,.10,.10],[.11,.11,.11,.12,.12,.12,.12,.12,.12,.12],[.13,.13,.14,.15,.16,.16,.15,.14,.13,.13],[.15,.16,.18,.21,.23,.23,.21,.18,.16,.15],[.17,.18,.21,.25,.28,.28,.25,.20,.17,.16],[.18,.19,.22,.29,.32,.32,.29,.22,.18,.17],[.18,.19,.22,.30,.34,.34,.30,.21,.18,.17],[.19,.20,.24,.31,.35,.35,.31,.24,.20,.19],[.22,.23,.26,.31,.34,.34,.31,.27,.24,.23]].map((L,i)=>L.map(x=>i?x+ample*(i<3?.5:1):0))
 function* coiffer(v,C,fin){
  const cle=[C.cle,v.coupe,v.barbe,v.parure,v.ample||0,v.graine||0,fin].join('|');let q=crins.get(cle);if(q)return garde(crins,cle,q,30)
  const g=Perruque.pas(C,{coupe:v.coupe,barbe:v.barbe,parure:v.parure,graine:v.graine,nord19:buste(v.ample||0)},fin,fin&&2);let r;while(!(r=g.next()).done)yield;const M=r.value,n=M.n
  q={n,I:M.idx,poils:M.poils,cheveux:M.cheveux};for(const k of ['P','N'])q[k]=M[k].slice(0,n*3);for(const k of ['F','Q'])q[k]=M[k].slice(0,n*4);F.faits++;return garde(crins,cle,q,30)
 }
 const marque=(M,k,g,creux,x,y)=>{const e=k*4;M.G[k]=g;M.E[e]=x;M.E[e+1]=y;M.E[e+2]=0;M.E[e+3]=clamp(creux*.5)}
 const triangles=(M,a,I)=>{const L=M.idx;for(let i=0;i<I.length;i++)L.push(a+I[i])}
 const EC=.32,EX=.08
 function teintes(v){const pe=lin7(v.peau),sa=lin7(teint.sangDe(v.peau)),le=lin7(v.levres??teint.levreDe(v.peau));return {pe,sa,le,leA:v.levres!=null?.92:.9,po:lin7(v.sourcilC),ir:lin7(v.yeux).map(sqrt),fard:v.fard}}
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
 function verserCrin(M,v,T9,q,b){
  const {n,P,N,F:F9,Q}=q,L=teintesCrin9(v),part=v.meches!=null?.34+.3*(v.partMeches||0):0,a=M.n,s=M.s,tete=M.lie,g=b.r.g,f=b.r.f,ras=new Uint8Array(n);longs5(M);const pend=M.lie;M.lie=tete
  for(let i=0;i<n;i++){
   const j=i*3,c=i*4,code=round(Q[c+3]),u=F9[c+3],om=Q[c+2],num=Q[c+1],id=num-floor(num);let x=P[j],y=P[j+1],z=P[j+2],G=3,cr=om,o=null,w9=null
   if(code===2||code===3){
    const D=clamp(Q[c]),al=.985*D*D*(3-2*D);w9=tetes.pente(f,x,y,z);const pose=f(x,y,z),cache9=pose+.004*(1-ease(D/.16)),e=tetes.etat(g,f,[x-w9[0]*pose,y-w9[1]*pose,z-w9[2]*pose,...w9]);x-=w9[0]*cache9*(D<.16?1:0);y-=w9[1]*cache9*(D<.16?1:0);z-=w9[2]*cache9*(D<.16?1:0);chair(M,T9,e[1],e[0],1,1,1);const A=L[code===2?0:4],B=L[code===2?1:4];M.r=mix(M.r,mix(A.r,B.r,.25)*om,al);M.g=mix(M.g,mix(A.g,B.g,.25)*om,al);M.b=mix(M.b,mix(A.b,B.b,.25)*om,al);if(D<.05)ras[i]=1;G=1;cr=e[0]
   }else if(code>5&&code<10||code===11){o=code===6?L[6]:code===9?L[9]:code===8?null:code===11?L[3]:L[7];if(!o){const w=ease((u-.55)/.4);M.r=mix(L[7].r,L[1].r,w);M.g=mix(L[7].g,L[1].g,w);M.b=mix(L[7].b,L[1].b,w)}else{const w=code===11?.55+.45*u:.5+.5*om;M.r=o.r*w;M.g=o.g*w;M.b=o.b*w}G=0}
   else{
    const poil=code===1,w=ease((u-.05)/.9),A=L[poil?4:0],B=L[poil?5:1];let r=mix(A.r,B.r,w),e=mix(A.g,B.g,w),d=mix(A.b,B.b,w);if(!poil&&id*97%1<part){const m=mix(.72,1,w);r=L[2].r*m;e=L[2].g*m;d=L[2].b*m}
    const t9=1-.34*ease((.2126*r+.7152*e+.0722*d-.4)/.5);M.r=r*t9;M.g=e*t9;M.b=d*t9;G=code===4?7:code===5||code===10?8:3
    if(poil&&v.trempe){const w=abs(x)<.12?0:max(ease((abs(x)-.150)/.016),ease((y+.078)/.02)),[p,q9,z9]=T9.trempe??=[v.trempe>>16&255,v.trempe>>8&255,v.trempe&255].map(k=>(k/255)**2.2);M.r=mix(M.r,p,w);M.g=mix(M.g,q9,w);M.b=mix(M.b,z9,w)}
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
 function presser(q,C,{av=30,co=20,ar=4,k=.028,doux=9,cache=true,bande=0,pen=0}){
  const O=C.relief9.O,n=q.n,P=q.P=q.P.slice(),dessous=new Uint8Array(n);for(let i=0;i<n;i++){const j=i*3,x=P[j]-O[0],y=P[j+1]-O[1],z=P[j+2]-O[2],d=hypot(x,y,z)||1e-6,h=atan2(x,-z),e=Math.asin(clamp(y/d,-1,1)),c=cos(h),e0=c*c*(c>0?av:ar)+(1-c*c)*co+pen*(sin(h)-1)*.5,w=bande?1-(abs(e*180/PI-e0)-bande)/doux:(e*180/PI-e0)/doux;if(w<=0)continue;const r=C.relief9.rayon(h,e),t9=d-r;if(t9>0){const m=mix(d,r+k*(1-Math.exp(-t9/k)),ease(w))/d;P[j]=O[0]+x*m;P[j+1]=O[1]+y*m;P[j+2]=O[2]+z*m}if(w>1.7&&!bande)dessous[i]=1}
  if(cache&&!bande){const I=[];for(let i=0;i<q.I.length;i+=3)if(!(dessous[q.I[i]]&&dessous[q.I[i+1]]&&dessous[q.I[i+2]]))I.push(q.I[i],q.I[i+1],q.I[i+2]);q.I=I}return q
 }
 function details(M,o,v,b){
  if(!M.fin)return;const S=b.r.S,s=v.peau,pose=(x,y,k)=>{const p=S(x,y,k);return [p[0],p[1]+Y7,p[2]]},trait=(L,r,c)=>M.strand(L.map(([x,y])=>pose(x,y,-.0006)),()=>r,c,0,4)
  const n=v.rousseur??o.rousseur;if(n){const r=dice(n),c=mixColor(s,0x8a4420,.48);for(let i=0;i<20;i++){const f=i%2?1:-1,x=f*r(.034,.168),y=-.088+r(-.022,.018)-.10*max(0,abs(x)-.13),p=pose(x,y,.0004),e=r(.0034,.0058);M.ball(p[0],p[1],p[2],e,e,.0016,c,0,4)}}
  if(v.vieux??o.vieux){const c=mixColor(s,0x7a3020,.38);for(const f of [-1,1]){for(const k of [0,1])trait([[f*.176,.012-.022*k],[f*.196,.018-.036*k],[f*.212,.016-.048*k]],.0024,c);trait([[f*.058,-.074],[f*.084,-.108],[f*.088,-.142]],.0026,c)}for(const k of [0,1])trait([[-.07,.176+.026*k],[-.024,.184+.026*k],[.024,.184+.026*k],[.07,.176+.026*k]],.0024,c)}
  for(const [x,y,r,c] of v.taches||[]){const p=pose(x,y,.0016);M.ball(p[0],p[1],p[2],r*1.15,r,.0036,c,0,7);M.ball(p[0]+r*1.2,p[1]-r*.9,p[2]+.001,r*.36,r*.36,.003,c,0,5)}
  if(v.grain){const [x,y]=v.grain,p=pose(x,y,.001);M.ball(p[0],p[1],p[2],.0082,.0082,.004,0x4a221c,0,6)}
 }
 F.tete=function*(M,o,os){
  const v=F.visage(o),fin=M.fin?FIN:LOIN,T9=teintes(v),b=yield* mouler(v,fin);yield;const q=yield* grimer(v,b,fin);yield;const C=craneDe(v);let h=null
  if(v.sous){const cle=[C.cle,v.coupe,v.barbe,v.parure,v.ample||0,v.graine||0,!!M.fin,JSON.stringify(v.sous)].join('|');h=crins.get(cle)||garde(crins,cle,presser({...(yield* coiffer(v,C,!!M.fin))},C,v.sous),30)}else h=yield* coiffer(v,C,!!M.fin)
  yield;os('tete');verserPeau(M,T9,b);verserMine(M,T9,q,os);yield;os('tete');verserCrin(M,v,T9,h,b);yield;if(!C.relief9)yield* sonder9(C)
  os('tete');details(M,o,v,b);M.minois={trou:q.trou,trou2:q.trou2};F.peau=(x,y,e=0)=>b.r.S.z(x,y)-e;F.ici={b,q,C,v}
 }
 const D7=PI/180,sur=(h,e,k=0)=>{const {C}=F.ici,R9=relief9(C),O=R9.O,a=h*D7,b=e*D7,r=R9.rayon(a,b)+k,c=cos(b);return [O[0]+c*sin(a)*r,O[1]+sin(b)*r+Y7,O[2]-c*cos(a)*r]},bordure=(h,av,co,ar)=>{const c=cos(h*D7);return c*c*(c>0?av:ar)+(1-c*c)*co}
 F.sur=sur
 F.tour=(M,c,{av=38,co=24,ar=6,k=.022,r=.016,plat=1.9,l=9,n=40}={})=>{const N=M.fin?n:16,P=[];for(let i=0;i<=N;i++){const h=360*i/N-180;P.push(sur(h,bordure(h,av,co,ar),k))}M.strand(P,()=>r,c,l,M.fin?7:4,{flat:plat,radial:true,brut:true})}
 F.couronne=(M,{n=15,av=36,co=26,ar=16,k=.062,F9=[0xe8483f,0xf6c244,0xffffff,0xb565c9,0xff8a3d,0xf59ab8],g=1}={})=>{const N=M.fin?n:11;for(let i=0;i<N;i++){const h=i*360/N,q=(.050+.013*(i%3))*g,p=sur(h,bordure(h,av,co,ar)+3*(i%2),k);M.at(p[0],p[1],p[2],-h*D7,()=>{for(const s of [-1,1])M.nappe((u,w)=>[s*(.026+.086*w)+(2*u-1)*.026*sin(PI*clamp(w*.9+.08)),.016*w+.018*s,.004-.02*w],M.fin?2:1,M.fin?3:2,i%2?0x5f8f3f:0x7dab49,0,{double:true});const m=M.fin?5:4;for(let j=0;j<m;j++){const e=j*tau/m+i;M.ball(q*.68*sin(e),q*.68*cos(e),-.018,q*.50,q*.50,q*.24,F9[i%F9.length],0,M.fin?10:6)}M.ball(0,0,-.034,q*.36,q*.36,q*.30,i%6===1?0x8a4a20:0xf6c244,0,M.fin?10:6)},{rx:-.42})}}
 F.charlotte=(M,c,{av=40,co=10,ar=-14,k=.040,bouffe=.075,ruban=null,volant=.040,n=22}={})=>{const pli=u=>.5+.5*sin(u*n*tau),nu=M.fin?n*4:26
  M.nappe((u,v)=>{const h=(u-.5)*360,e=mix(bordure(h,av,co,ar),90,v),t=sin(PI*min(1,v*1.25+.05)),p=sur(h,e,k+bouffe*t*(1-.45*v)+.010*(pli(u)-.5)*(1-v)*(v>.02?1:0));return [...p,.80+.20*pli(u)*(1-v)+.12*v]},nu,M.fin?9:4,c,9,{tour:true,sens:-1,pole2:[0,1,0]})
  M.nappe((u,v)=>{const h=(u-.5)*360,e=bordure(h,av,co,ar)-9*v,p=sur(h,e,k+.006+volant*v*(.55+.45*pli(u)));return [...p,.78+.22*pli(u)]},nu,M.fin?3:1,c,9,{tour:true,double:true})
  if(ruban!==null){F.tour(M,ruban,{av:av+1,co:co+1,ar:ar+1,k:k+.006,r:.0125,plat:1.8});const p=sur(16,av+4,k+.03);noeud5(M,p[0],p[1],p[2],.9,ruban)}}
 F.beret=(M,c,{av=30,co=28,ar=24,k=.020,cote=70,R=.335,bande=null,tire=.055,mou=0}={})=>{const n=M.fin?44:18,a9=cote*D7,X=tire*sin(a9),Z=-tire*cos(a9),haut=sur(0,90)[1]+.012;M.coupe(case7('matiere','feutre'),0,0,(x,y,z,u,v)=>[zig7(u*4),zig7(v*3)])
  const an=[[.13,.99,.0],[.30,1.03,.045],[.52,.86,.092],[.78,.45,.112],[1,0,.118]],rond=(h,q)=>[X*(1.1-q[0]*.3)+R*q[1]*sin(h),haut-.075+q[2]-.055*q[1]*cos(h-a9)*(1-q[0]*.6),Z*(1.1-q[0]*.3)-R*q[1]*cos(h)*.96]
  if(mou){
   const cr=courbe7([[0,.70],[.10,.88],[.20,1.0],[.29,1.035],[.38,1.0],[.55,.82],[.78,.44],[1,0]]),ch=courbe7([[0,-.018],[.10,-.040],[.20,-.032],[.29,.002],[.38,.040],[.55,.082],[.78,.104],[1,.106]]);
   M.nappe((u,v)=>{const h=(u-.5)*tau,H=h/D7,b=sur(H,bordure(H,av,co,ar)+6,k+.014),t=ease(v/.10),w=cr(v),q=rond(h,[v,w,ch(v)+mou*w*w*(.55*sin(h*3+.7)+.45*sin(h*5+2.1))]);return [0,1,2].map(i=>mix(b[i],q[i],t)).concat(v<.29?.66+.28*ease(v/.29):.94+.05*cos(h*7+v*5))},n,M.fin?24:10,c,0,{tour:true,sens:-1,pole2:[0,1,0]});M.coupe()}
  else M.nappe((u,v)=>{const h=(u-.5)*tau,H=h/D7,b=sur(H,bordure(H,av,co,ar)+6,k+.014);if(v<=.13){const t=v/.13,q=rond(h,an[0]);return [0,1,2].map(i=>mix(b[i],q[i],t)).concat(.72+.2*t)}let i=0;while(i<3&&v>an[i+1][0])i++;const t=ease((v-an[i][0])/(an[i+1][0]-an[i][0])),p=rond(h,an[i]),q=rond(h,an[i+1]);return [0,1,2].map(j=>mix(p[j],q[j],t)).concat(.94+.06*cos(h*7+v*5))},n,M.fin?15:7,c,0,{tour:true,sens:-1,pole2:[0,1,0]});M.coupe()
  M.nappe((u,v)=>{const H=(u-.5)*360,e=bordure(H,av,co,ar),p=sur(H,e+mix(-2,7,v),k+.016*sin(PI*clamp(v*.8+.15)));return [...p,.8+.2*v]},n,M.fin?4:2,bande??mixColor(c,0x100806,.28),9,{tour:true,sens:-1,double:true});M.strand([[X*.8,haut+.040,Z*.8],[X*.8+.012,haut+.075,Z*.8]],()=>.012,c,9,5)}
 F.bonnet=(M,c,{av=30,co=27,ar=20,k=.030,bord=0xf6ead0,pompon=null,bouffe=.046,cotes=16}={})=>{const cote=u=>.5+.5*cos(u*cotes*tau),laine=()=>M.coupe(case7('matiere','tricot'),0,0,(x,y,z,u,v)=>[zig7(u*6),zig7(v*2)]),forme=(u,v)=>{const h=(u-.5)*360,p=sur(h,mix(bordure(h,av,co,ar),90,v),k+bouffe*sin(PI*min(1,v*.92+.05))+.006*(cote(u)-.5)*(1-v*v));p[2]+=.058*v*v;p[1]+=.034*v**3;return p};laine()
  M.nappe((u,v)=>[...forme(u,v),.80+.20*cote(u)*(1-v)+.1*v],M.fin?cotes*4:18,M.fin?10:4,c,0,{tour:true,sens:-1,pole2:[0,1,0]});laine()
  M.nappe((u,v)=>{const h=(u-.5)*360,r9=.5+.5*cos(u*26*tau),p=sur(h,bordure(h,av,co,ar)+mix(-5,12,v),k+.002+.030*sin(PI*clamp(v*.94+.03))**.6+.005*(r9-.5));return [...p,.80+.20*r9]},M.fin?104:22,M.fin?6:3,bord,0,{tour:true,sens:-1});M.coupe()
  const q=forme(.5,1);M.nappe((u,v)=>{const a=u*tau,e=(v-.5)*PI,o=sin(a*7+v*11)*sin(v*PI*7+a*2),r=.056*(1+(M.fin?.15:.06)*o);return [q[0]+r*cos(e)*sin(a),q[1]+.040+r*sin(e),q[2]-r*cos(e)*cos(a),.86+.14*o]},M.fin?28:9,M.fin?14:6,pompon??bord,0,{tour:true,sens:-1,pole:[0,-1,0],pole2:[0,1,0]})}
 F.camail=(M,c=0x8f9bb0,{ouvre=64,k=.018,or=0xc99a3c}={})=>{M.lie=(x,y)=>{const w=ease((1.14-y)/.16);return [[OS.tete,1-w],[OS.buste,w]]};M.coupe(case7('matiere','maille'),0,0,(x,y,z)=>[zig7(atan2(x,-z)/tau*6),zig7(y*3.2)],.3);const bas=-60,A=e=>ouvre*(1-ease((-e-20)/34)),P=(u,v)=>{if(v<.66){const e=mix(20,bas,v/.66),a=A(e),h=mix(a,360-a,u);return sur(h,e,k+.010*ease((-e-10)/40))}const t=(v-.66)/.34,h=u*360,p=sur(h,bas,k+.010),r=mix(.17,.292,ease(t*1.05)),q=[r*sin(h*D7),mix(p[1],.925,t),-r*cos(h*D7)*.94+.012],w=ease(t*2.4);return [0,1,2].map(i=>mix(p[i],q[i],w))}
  M.nappe((u,v)=>[...P(u,v),mix(1,.8,ease((v-.55)/.2))],M.fin?40:18,M.fin?20:9,c,0,{});M.coupe();for(const f of [0,1])M.strand(Array.from({length:M.fin?14:7},(_,i)=>P(f,i/(M.fin?13:6)*.60)),()=>.0095,or,0,M.fin?6:4)}
 F.houx=(M,{av=33,co=25,ar=17,k=.040,vert=[0x2f6b35,0x3f8a42],baies=[0xd0262a],pique=.32,L=.105,taille=.0165}={})=>{const N=M.fin?24:14;for(let i=0;i<N;i++){const h=i*360/N,p=sur(h,bordure(h,av,co,ar)+(i%2?3:-2),k);M.at(p[0],p[1],p[2],-h*D7,()=>{const f=i%2?1:-1;M.nappe((u,w)=>{const a=w*PI,W=.034*sin(a)**.8*(1+(M.fin?pique*sin(w*17):0));return [f*(-.02+L*w)+0*u,.010*f+(2*u-1)*W+.02*w,-.012-.016*sin(a)+.010*(2*u-1)**2]},2,M.fin?10:4,vert[i%3?0:1],0,{double:true});if(i%3===0)for(const [x,y] of [[-.016,.012],[.014,.018],[.0,-.012]])M.ball(x,y,-.032,taille,taille,taille,baies[(i/3+(x<0?1:0))%baies.length|0],0,7)},{rx:-.38})}}
 F.face=(M,x,y,defaut=null,dos=false)=>{const P=M.P,I=M.idx;let best=null;for(let k=0;k<I.length;k+=3){const a=I[k]*3,b=I[k+1]*3,c=I[k+2]*3,ax=P[a]-x,bx=P[b]-x,cx=P[c]-x;if(ax>0&&bx>0&&cx>0||ax<0&&bx<0&&cx<0)continue;const ay=P[a+1]-y,by=P[b+1]-y,cy=P[c+1]-y;if(ay>0&&by>0&&cy>0||ay<0&&by<0&&cy<0)continue;const d=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay);if(abs(d)<1e-10)continue;const v=(-ax*(cy-ay)+ay*(cx-ax))/d,w=(ax*(by-ay)-ay*(bx-ax))/d;if(v<-1e-4||w<-1e-4||v+w>1.0001)continue;const z=P[a+2]+(P[b+2]-P[a+2])*v+(P[c+2]-P[a+2])*w;if(best===null||(dos?z>best:z<best))best=z}return best??defaut}
 F.lunettes=(M,c=brass,{r=.074,ep=.0072,bas=0,dz=0,carre=0}={})=>{const {g}=F.ici.b.r,[ox,oY]=g.oeil,y=oY+Y7-bas,z=g.zo-.040-dz;M.brille(.5);for(const f of [-1,1]){const P=[],N=M.fin?40:12;for(let i=0;i<=N;i++){const v=i/N*tau,x=sin(v),Y=cos(v),q=carre?1/Math.pow(abs(x)**(2+carre)+abs(Y)**(2+carre),1/(2+carre)):1;P.push([f*(ox+.004)+r*x*q,y+r*Y*q,z+.055*max(0,f*x*q)**2*(Y<0?1+.95*Y:1)+.004*x*x])}M.strand(P,()=>ep,c,0,M.fin?7:3,{brut:true});const o=sur(f*92,2,.012);M.strand([[f*(ox+.004+r),y+.012,z+.055],[f*.252,y+.026,-.13],[o[0],o[1]+.012,o[2]]],()=>ep*.82,c,0,4)}{const L=[],n=M.fin?12:2,X=ox+.004-r*.94;for(let i=0;i<=n;i++){const u=2*i/n-1,k=1-u*u;L.push([u*X,y+.018+.016*k,z+.002-.014*k])}M.strand(L,()=>ep*.9,c,0,M.fin?7:5,{brut:true})}M.brille()}
 F.uniformes=(u,M)=>{const q=M.minois;if(!q)return u;const [,my,w,h,c,co,bi]=q.trou2,z=q.trou;u.uVif19={value:new T.Vector4(0,0,0,0)};u.uTrou19={value:new T.Vector4(my,w,h,c)};u.uBord19={value:new T.Vector4(co,bi,z[3],z[4])};return u}
 F.vivre=(u,P)=>{u.uVif19?.value.set(clamp(P.clin),clamp(P.bouche*1.1),P.gx*.28,P.gy*.2)}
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
   }else if(genre19==2.){ // l'\u0153il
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
Object.assign(minois19.traits,{
 odile:{tete:'coeur',joues:.1,nez:'petit',oeil:'grands',cils:'longs',sourcil:'arques',bouche:'coeur',levres:0xb03a38,coupe:'chignon',fard:1.4,grain:[-.082,-.118]},
 garin:{tete:'carree',machoire:.5,joues:.2,nez:'patate',oeil:'ronds',oeilT:-.25,sourcil:'broussailleux',sourcilT:.4,bouche:'large',coupe:'nu',barbe:'pleine',humeur:'ferme'},
 isaure:{tete:'ovale',joues:.25,nez:'petit',oeil:'grands',cils:'longs',sourcil:'naturels',bouche:'rieuse',levres:0x7a2f30,coupe:'nu',ancienne:true,humeur:'sourire',fard:.9},
 valet1:{tete:'ronde',joues:.4,nez:'bouton',oeil:'ronds',cils:'courts',sourcil:'courts',bouche:'rieuse',coupe:'court',humeur:'sourire',fard:1.6,sous:{av:26,co:24,ar:18,k:.018}},
 valet2:{tete:'coeur',joues:.25,nez:'epate',oeil:'doux',cils:'courts',sourcil:'naturels',bouche:'large',coupe:'ras',humeur:'sourire',fard:1.2,sous:{av:26,co:20,ar:12,k:.016}},
 aubin:{tete:'ovale',joues:.1,nez:'retrousse',oeil:'ronds',cils:'courts',sourcil:'releves',bouche:'simple',coupe:'bol',humeur:'sourire',fard:1.3,sous:{av:31,co:31,ar:31,k:.018}},
 basile:{tete:'ronde',joues:.5,nez:'patate',oeil:'doux',sourcil:'broussailleux',bouche:'simple',coupe:'boucle',barbe:'moustache',humeur:'sourire',vieux:true,fard:1.4},
 clarisse:{tete:'ovale',joues:-.2,nez:'pointu',oeil:'amande',cils:'longs',sourcil:'fins',bouche:'fine',levres:0xb0504a,coupe:'chignonBas',sous:{av:42,co:4,ar:-22,k:.021}},
 perrine:{tete:'ronde',joues:.55,nez:'bouton',oeil:'ronds',cils:'courts',sourcil:'arques',bouche:'rieuse',levres:0xc8503c,coupe:'natte',humeur:'sourire',fard:1.6,sous:{av:40,co:8,ar:-14,k:.020}},
 colas:{tete:'large',joues:.25,nez:'patate',oeil:'ronds',sourcil:'epais',bouche:'large',coupe:'court',humeur:'sourire',fard:1.3,sous:{av:25,co:21,ar:13,k:.006}},
 jehanne:{tete:'ronde',joues:.2,nez:'epate',oeil:'doux',cils:'courts',sourcil:'naturels',bouche:'charnue',coupe:'chignonBas',sous:{bande:6,av:32,co:22,ar:12,k:.022,doux:6}},
 thibaud:{tete:'poire',joues:.6,nez:'patate',nezT:.3,oeil:'malicieux',sourcil:'epais',bouche:'simple',coupe:'tonsure',barbe:'guidon',humeur:'sourire',fard:1.9},
 mahaut:{tete:'ronde',joues:.4,nez:'bouton',oeil:'doux',cils:'longs',sourcil:'naturels',bouche:'rieuse',levres:0xc0504a,coupe:'ondule',sous:{bande:6,av:36,co:26,ar:16,k:.034,doux:7},humeur:'sourire',fard:1.5},
 florimond:{tete:'coeur',nez:'aquilin',oeil:'amande',cils:'longs',sourcil:'fins',bouche:'travers',coupe:'boucle',barbe:'bouc',humeur:'sourire',sous:{av:0,co:19,ar:15,k:.006,doux:6}},
 garde1:{tete:'ovale',oreilles:'sous',joues:-.1,nez:'petit',oeil:'percants',cils:'longs',sourcil:'droits',bouche:'fine',levres:0xa84440,coupe:'tresses',humeur:'ferme',sous:{av:23,co:21,ar:16,k:.016}},
 garde2:{tete:'large',oreilles:'sous',joues:.45,nez:'patate',oeil:'endormis',sourcil:'epais',bouche:'simple',coupe:'court',barbe:'pleine',sous:{av:24,co:22,ar:14,k:.016,pen:12}},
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
 goulven:{tete:'carree',joues:.2,nez:'patate',oeil:'plisses',sourcil:'broussailleux',bouche:'simple',coupe:'court',barbe:'longue',vieux:true,humeur:'sourire',fard:1.5,sous:{av:26,co:20,ar:6,k:.016}},
 rozenn:{tete:'ronde',joues:.6,nez:'retrousse',oeil:'malicieux',cils:'courts',sourcil:'releves',bouche:'rieuse',levres:0xc0503a,coupe:'boucle',humeur:'sourire',fard:1.9,sous:{av:52,co:24,ar:-6,k:.022}},
 maelle:{tete:'ovale',joues:-.05,nez:'droit',oeil:'percants',cils:'longs',sourcil:'flammes',bouche:'charnue',levres:0xa83a34,coupe:'natte',humeur:'sourire',sous:{av:28,co:27,ar:26,k:.018}},
 yann:{tete:'anguleuse',machoire:.5,nez:'epate',oeil:'amande',sourcil:'epais',bouche:'large',coupe:'ras',barbe:'naissante',humeur:'sourire'},
 groslouis:{tete:'large',machoire:.6,joues:.35,nez:'epate',nezT:.3,oeil:'petits',sourcil:'mono',bouche:'large',coupe:'ras',barbe:'pleine',sous:{av:34,co:32,ar:28,k:.014}},
 brune:{tete:'anguleuse',machoire:.2,joues:-.2,nez:'droit',oeil:'farouches',cils:'longs',sourcil:'fendus',bouche:'boudeuse',levres:0x9a3a38,coupe:'crete',humeur:'ferme'},
 martin:{tete:'longue',joues:.05,nez:'retrousse',oeil:'ecarquilles',sourcil:'courts',bouche:'simple',coupe:'vent',humeur:'sourire'},
 nanon:{tete:'ronde',joues:.6,nez:'bouton',oeil:'doux',cils:'courts',sourcil:'arques',bouche:'rieuse',levres:0xc0503c,coupe:'chignonBas',humeur:'sourire',fard:1.8,sous:{av:42,co:12,ar:-12,k:.020}},
 gaspard:{tete:'poire',joues:.5,nez:'patate',oeil:'malicieux',sourcil:'epais',sourcilT:.05,sourcilY:.35,bouche:'simple',coupe:'court',barbe:'pleine',humeur:'sourire',fard:1.8,sous:{av:22,co:20,ar:18,k:.014}},
 oriane:{tete:'ovale',joues:.15,nez:'petit',oeil:'grands',cils:'longs',sourcil:'fins',bouche:'coeur',levres:0xb04040,coupe:'tresses',humeur:'sourire',fard:1.4},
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
const chevelure={on:true,pres:5.4,formes:0,vent:.28,portee:15}
const foncer9=(c,k)=>mixColor(c,0x000000,k)
const crin9={
 feu:`
  vec3 feu9(float c,vec3 A,vec3 B,vec3 C){vec3 o=mix(C*.62,C,smoothstep(0.,.14,c));o=mix(o,B,smoothstep(.16,.42,c));o=mix(o,A,smoothstep(.44,.74,c));return mix(o,mix(A,vec3(1.,.95,.80),.72)*1.25,smoothstep(.76,1.02,c));}
  float onde9(vec3 p,float T,float g){return .5+.25*(sin(p.y*17.-T*6.3+g*6.28+2.*sin(p.x*11.+g*9.))+sin(p.y*29.-T*9.1+p.z*13.+g*17.));}`,
 sommet:`
  attribute vec4 fil,brin,vif,fou;varying vec4 vBrin,vCuir;varying vec3 vFil,vTete9;varying float vAvance;uniform vec3 uChaine[35];uniform float uDefait,uSouffle9,uFeu,uHabit[100],uSerre;uniform vec4 uVie;uniform mat4 uCorps,uTete9;
  vec3 maille9(int i){return uChaine[i];}
  // L'habit autour du cou, le même relevé que habit9 (coiffures.js) : rayon par hauteur et par azimut.
  float habitG(float h,float y){float n=clamp(y>-.2?(y>-.17?(-.155-y)/.015:1.+(-.17-y)/.03):y>-.24?2.+(-.2-y)/.04:y>-.36?3.+(-.24-y)/.06:5.+(-.36-y)/.12,0.,8.999),x=clamp(abs(h)*2.86479,0.,8.999);int i=int(n)*10+int(x);float f=fract(n),g=fract(x);return mix(mix(uHabit[i],uHabit[i+1],g),mix(uHabit[i+10],uHabit[i+11],g),f);}
  // La chaîne porte la mèche : une courbe douce entre ses cinq n\u0153uds.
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
  // Une barbe, elle, tient au menton même quand il s'enfonce dans le col : sa racine y reste, la mèche en passe le bord par-dessus et retombe dehors.
  if(uSerre>.01&&!ras9){vec3 q=(uCorps*vec4(transformed,1.)).xyz;float y=(q.y-.1)/1.5;if(y<-.155){float r=length(q.xz)/1.5,m=habitG(atan(q.x,-q.z),y)*uSerre,d=r-m;if(d<.03){
   bool poil=code9>.5&&code9<1.5;float f=poil?max(.003,.03+.11*(d-.03)+.036*(min(brin.z,1.)-.8)):.03*exp((d-.03)/.03),e=poil?smoothstep(.012,.115,length(position-vec3(0.,.07,.015))-.44):1.;q.xz*=mix(1.,(m+f)/max(r,1e-4),e);
   if(e<.999){float k=length(q.xz)/1.5,h=atan(q.x,-q.z),lo=y,hi=-.155;for(int i=0;i<4;i++){float c=.5*(lo+hi);if(habitG(h,c)*uSerre+.012>k)lo=c;else hi=c;}q.y=mix(q.y,hi*1.5+.1+f,smoothstep(0.,.4,e)*(1.-smoothstep(.75,1.,e)));}
   transformed=(uTete9*vec4(q,1.)).xyz;}}}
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
  {float code=floor(vBrin.w+.5),id=fract(vBrin.y),motif=floor(vBrin.y),x=vBrin.x,u=vAvance,loin=clamp(length(vViewPosition)*.11-.35,0.,1.),fr=0.;ombre9=vBrin.z;eclat9=1.;mat9=.25;vec3 grain9=vec3(0.);clair9=vec3(1.,.97,.9);fil9=normalize(vFilV);vec3 c;float pas9=fwidth(vBrin.x);
  if(code>1.5&&code<3.5){ // le poil ras : un voile qui se fond dans la peau, et un fin duvet couché dans le sens du poil
   if(vCuir.z>.5)x*=smoothstep(1.,2.4,rasoir9(vCuir.xy*vec2(180.,90.),floor(vCuir.z+.5)));
   vec3 F9=normalize(vFil),q=vTete9*74.;q-=F9*dot(q,F9)*.82;float g=mix(mix(bruit39(q),bruit39(q*2.1+7.),.45),.5,loin*.8);
   // Au fond de la raie, la couleur des racines : des pointes blanches y peignaient un trou gris au milieu de cheveux noirs (29 décembre 2026).
   diffuseColor.a=clamp(smoothstep(.0,1.,x)*(.86+.3*g),0.,.985)*mix(smoothstep(.06,.34,abs(dot(normalize(vNormal),normalize(vViewPosition)))),1.,smoothstep(.62,.9,x));c=(code<2.5?mix(mix(uTeint[0],min(uTeint[1],uTeint[0]*1.7+.012),.25),uTeint[0]*.16+.006,uFeu):uTeint[4])*ombre9*(.8+.4*g);ombre9=1.;eclat9=.14*x;mat9=.2;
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
   else{float a=bruit9(vec2(x*2.6+id*40.,u*.9+id*9.)),b=mix(bruit9(vec2(x*8.+id*70.,u*1.6+id*5.)),.5,loin);fr=(a-.5)*.9+(b-.5)*.45;
    // De tout près, les cheveux se comptent un par un : deux rangs de fils plus fins, qui s'effacent dès qu'un point de l'écran en couvrirait plusieurs.
    float n1=smoothstep(.55,.16,pas9*23.),n2=smoothstep(.55,.16,pas9*61.);if(n1>0.)fr+=(bruit9(vec2(x*23.+id*130.,u*2.2+id*7.))-.5)*.62*n1;if(n2>0.)fr+=(bruit9(vec2(x*61.+id*210.,u*3.1+id*3.))-.5)*.55*n2;}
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
function maillage9(o,v){
 const g=new T.BufferGeometry(),A=(k,a,w)=>g.setAttribute(k,new T.BufferAttribute(a,w))
 A('position',o.P,3);A('normal',o.N,3);if(!R.software){A('fil',o.F,4);A('brin',o.Q,4);A('vif',o.V,4);A('fou',o.H,4)}
 else{
  const T9=teintesCrin9(v),K=new Float32Array(o.n*3),c=new T.Color();for(let i=0;i<o.n;i++){const code=Math.round(o.Q[i*4+3]),u=o.F[i*4+3],b=code===1||code===3,q=code>5&&code<10?T9[code===6?6:code===9?9:7]:null;q?c.copy(q):code===2?c.copy(T9[0]).multiplyScalar(1.12):c.copy(T9[b?4:code===12?2:0]).lerp(T9[b?5:1],u);const k=code===2||code===3?1:.5+.5*o.Q[i*4+2];K[i*3]=c.r*k;K[i*3+1]=c.g*k;K[i*3+2]=c.b*k}A('color',K,3)}
 g.boundingSphere=new T.Sphere(V(0,-.1,.1),1.4);if(R.software){g.setIndex(new T.BufferAttribute(o.I,1));return g}
 const plein=[],ras=[];for(let i=0;i<o.I.length;i+=3){const c=o.Q[o.I[i]*4+3];(c===2||c===3?ras:plein).push(o.I[i],o.I[i+1],o.I[i+2])}const pose=(q,L)=>q.setIndex(new T.BufferAttribute(o.n>65535?new Uint32Array(L):new Uint16Array(L),1))
 pose(g,plein);if(ras.length){const q=new T.BufferGeometry();for(const k in g.attributes)q.setAttribute(k,g.attributes[k]);q.boundingSphere=g.boundingSphere;pose(q,ras);g.voile=q;g.addEventListener('dispose',()=>q.dispose())}return g
}
const hsv9=h=>{const r=(h>>16&255)/255,g=(h>>8&255)/255,b=(h&255)/255,M=max(r,g,b),m=min(r,g,b);return [M?(M-m)/M:0,M]},ardeur9=v=>{if(v?.coupe!=='feu')return 0;const c=v.cheveux??0x3a2418,k=h=>{const [s,l]=hsv9(h);return ease((s-.62)/.14)*ease((l-.60)/.16)};return min(k(c),k(v.pointes??pointeFeu9(c)))}
const pointeFeu9=c=>{const o={},q=new T.Color(c);q.getHSL(o,T.SRGBColorSpace);const chaud=o.h<.2||o.h>.9;return q.setHSL((o.h+(chaud?-.095:.07)+1)%1,min(1,o.s*1.05),o.l*.72,T.SRGBColorSpace).getHex(T.SRGBColorSpace)}
function teintesCrin9(v){
 const c=v.cheveux??0x3a2418,feu=v.coupe==='feu',p=v.pointes??(feu?pointeFeu9(c):c),b=v.poilC??(feu?p:c),A=postiches10[v.parure],L=[foncer9(feu?p:c,feu?.45:.34),p,feu?c:v.meches??c,0x4f8a3a,foncer9(b,.32),v.poilC!=null?b:mixColor(b,p,.5),v.metalC??0xd9a441,v.parureC??A?.teinte??0x9a2a2a,v.meches??mixColor(c,p,.52),0xe8e0d0]
 return L.map(h=>new T.Color(h))
}
const pretes9=new Map()
function* prevoirCrin9(v,armure,heaume=null,sous=true){
 const faux={crane:craneDe(v),look:{armure},worn:{heaume:{m:{geometry:heaume}}},crin:{v,a:{},cle:'',pres:null,loin:null,fil:null}},cle=cleCrin9(faux,v);if(fighters.some(p=>p.crin?.cle===cle))return
 const o=faux.crin=pretes9.get(cle)||faux.crin;o.cle=cle
 if(heaume&&Perruque.sort(v)&&!o.a.sortPres){o.heaume=heaume;o.bord=bordDe(faux);for(const fin of [false,true]){sortie9(faux,fin);yield}}
 if(sous)for(const fin of [false,true])if(!o.a[fin?'pres':'loin']){yield* pasCrin9(faux,fin);yield}
 if(fighters.some(p=>p.crin?.cle===cle))return
 pretes9.delete(cle);pretes9.set(cle,o);while(pretes9.size>2){const [k,q]=pretes9.entries().next().value;for(const m of ['pres','loin','sortPres','sortLoin'])q[m]?.dispose();pretes9.delete(k)}}
const cleCrin9=(p,v)=>[p.crane?.cle,v.coupe,v.barbe,v.parure||'',souche12(p.look?.armure)==='viking'?'viking':''].join('|')
const rangeeCrin9=()=>Array.from({length:35},()=>V()),plat9=A=>Float32Array.from(A.flat())
function porterCrin9(p,v=p.traits){
 if(!v||!p.crane)return;let o=p.crin
 if(!o){const u={uChaine:{value:rangeeCrin9()},uDefait:{value:0},uSouffle9:{value:0},uFeu:{value:0},uVie:{value:new T.Vector4(0,0,-.14,0)},uTeint:{value:teintesCrin9(v)},uEtat:{value:new T.Vector4()},uHabit:{value:plat9(habit9.T)},uSerre:{value:0},uCorps:{value:new T.Matrix4()},uTete9:{value:new T.Matrix4()}}
  if(p.fig)u.uVie=p.fig.u.uVie
  o=p.crin={u,m:R.software?new T.MeshLambertMaterial({vertexColors:true}):matiereCrin9(u),voile:null,cle:'',a:{},pres:null,loin:null,mesh:null,sort:null,elan:null};o.mesh=mailleCrin9(p,o,p.face);if(!R.software){const q=o.voile=new T.Mesh(new T.BufferGeometry(),matiereCrin9(u,true));q.frustumCulled=false;q.receiveShadow=true;q.userData.bare=true;q.visible=false;q.renderOrder=1;o.mesh.add(q)}}
 if(p.tete&&!R.software)p.tete.visible=false
 o.v=v;o.habit=p.look?.armure;const cle=cleCrin9(p,v),T9=teintesCrin9(v);o.u.uTeint.value.forEach((c,i)=>c.copy(T9[i]));o.u.uEtat.value.x=v.meches!=null?.34+.3*(v.partMeches||0):0;o.u.uEtat.value.y=coupes9[v.coupe]?.mouille||0;o.u.uFeu.value=ardeur9(v)
 o.u.uHabit.value=plat9(souche12(p.look?.armure)==='viking'?habit9.nord:habit9.T)
 if(o.cle===cle&&!R.software){o.mesh.visible=!!o[o.vu];return}
 o.cle=cle;o.a={};for(const k of ['pres','loin','film','sortPres','sortLoin'])if(o[k]){o[k].dispose();o[k]=null}o.elan=null;o.sortFil=null;o.mesh.visible=false
 {const q=!p.light&&!p.vignette&&pretes9.get(cle);if(q){pretes9.delete(cle);for(const m of ['pres','loin','fil','sortPres','sortLoin','sortFil'])o[m]=q[m]||null;o.a={...q.a};if(q.heaume){o.heaume=q.heaume;o.bord=q.bord}if((o.sortPres||o.sortLoin)&&!o.sort)o.sort=mailleCrin9(p,o,p.head.parent)}}
 if(p.vignette||p.face.visible&&!p.light&&!R.software){if(!o.a.pres)batirCrin9(p,true);montrerCrin9(p,'pres')}else if(R.software||!coulisses.pret||p.face.visible){batirCrin9(p,false);montrerCrin9(p,'loin')}
 if(!p.vignette&&coulisses.pret)preparerCrin9(p)
}
const mailleCrin9=(p,o,parent)=>{const q=new T.Mesh(new T.BufferGeometry(),o.m);q.frustumCulled=false;q.castShadow=!R.software&&!p.light&&!p.vignette;q.receiveShadow=!R.software;q.userData.bare=true;q.visible=false;parent.add(q);return q}
const quoiCrin9=(p,v)=>({coupe:v.coupe,barbe:v.barbe,parure:v.parure,habit:p.look?.armure})
function* pasCrin9(p,fin){const o=p.crin,k=fin?'pres':'loin',cle=o.cle,g=Perruque.pas(p.crane,quoiCrin9(p,o.v),fin);let r;while(!(r=g.next()).done)yield;yield;const q=r.value.livrer();yield;if(o.cle!==cle||o.a[k])return;o[k]=q.n?maillage9(q,o.v):null;o.a[k]=true;o.fil=elan9.repos(p,q.chaines);chevelure.formes++}
const batirCrin9=(p,fin)=>dun9(pasCrin9(p,fin))
function* filmCrin9(p){const o=p.crin;if(!o?.v||R.software||p.light||o.a.film)return;const cle=o.cle,g=Perruque.pas(p.crane,quoiCrin9(p,o.v),true,true);let r;while(!(r=g.next()).done)yield;yield;const q=r.value.livrer();yield;if(o.cle!==cle||o.a.film)return;o.a.film=true;o.film=q.n?maillage9(q,o.v):null;chevelure.formes++}
function sortie9(p,fin){const o=p.crin;o.a[fin?'sortPres':'sortLoin']=true;const M=Perruque.sortir(p.crane,{...quoiCrin9(p,o.v),bord:bordDe(p)},fin);if(!M)return;const q=M.livrer();o[fin?'sortPres':'sortLoin']=maillage9(q,o.v);o.sortFil=elan9.repos(p,q.chaines);chevelure.formes++}
function batirSort9(p,fin){const o=p.crin;sortie9(p,fin);if(o[fin?'sortPres':'sortLoin']&&!o.sort)o.sort=mailleCrin9(p,o,p.head.parent)}
const bords9=new WeakMap(),bordDe=p=>{const g=p.worn?.heaume?.m?.geometry,P=g?.attributes?.position;if(!P)return null;let o=bords9.get(g);if(!o){o={dos:-.32,face:-.32};for(let i=0;i<P.count;i++){const x=P.getX(i)/tailleTete,y=(P.getY(i)-.1)/tailleTete,z=P.getZ(i)/tailleTete;if(abs(x)>.22||hypot(x,z)>.44)continue;if(z>.08)o.dos=min(o.dos,y);else if(z<-.08)o.face=min(o.face,y)}bords9.set(g,o)}return o}
function preparerCrin9(p){const o=p.crin,cle=o?.cle,n=fighters.indexOf(p);if(!o||R.software)return;etaler((function*(){
 if(n<0)yield* sonder9(p.crane);else
 for(const fin of [false,true])if(!o.a[fin?'pres':'loin']&&!(fin&&p.light)){const g=pasCrin9(p,fin);while(!g.next().done){yield;if(o.cle!==cle)return}yield}
 for(const fin of [false,true])if(o.cle===cle&&!o.a[fin?'sortPres':'sortLoin']&&!(fin&&p.light)&&Perruque.sort(o.v)){batirSort9(p,fin);yield}})(),'crin'+(n<0?'V'+crew.indexOf(p):n))}
function montrerCrin9(p,k){const o=p.crin,g=o[k]||null;o.mesh.visible=!!g;if(g&&o.mesh.geometry!==g)o.mesh.geometry=g;if(o.voile){o.voile.visible=!!g?.voile;if(g?.voile)o.voile.geometry=g.voile}o.vu=k}
const elan9=(()=>{
 const {ceil,round}=Math,I9=new T.Matrix4(),C9=new T.Matrix4(),RAIDE=[190,110,70,48],FREIN=[7,6,5,4.2],H=tailleTete,q9=[0,0,0]
 const rayon=(C,x,y,z)=>{const O=relief9(C).O,X=x/H-O[0],Y=(y-.1)/H-O[1],Z=z/H-O[2],d=hypot(X,Y,Z)||1e-6;q9[0]=d*H;q9[1]=C.relief9.rayon(atan2(X,-Z),Math.asin(clamp(Y/d,-1,1)))*H;return q9}
 const repos=(p,ch)=>{const L=[],nord=souche12(p.look?.armure)==='viking';for(let c=1;c<7;c++){const N=ch[c];if(!N)continue;const o={c,nord,R:N,l:[0],loin:[0],tete:[0],corps:[0],dos:[0]};for(let i=1;i<NOEUDS9;i++){const a=N[i-1],b=N[i];o.l.push(hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]));o.loin.push(o.loin[i-1]+o.l[i]*.72);const [d,r]=rayon(p.crane,...b);o.tete.push(clamp(d-r,.012,.06));const e=hypot(b[0],b[2])-habit9(atan2(b[0],-b[2])/deg9,(b[1]-.1)/H,nord)*H;o.corps.push(clamp(e,.012,.06));o.dos.push(clamp(e,.035,.085))}L.push(o)}return L}
 const nappe=p=>{const c=p.cape;if(!c||!c.visible||p.outfit!=='armure')return null;return (c.nappe9??=c.children.find(o=>o.isMesh&&o.geometry.index&&o.geometry.attributes.position.count>=529)||0)&&c.nappe9.visible?c.nappe9.geometry.attributes.position.array:null}
 function vivre(p,L,g,d){
  const o=p.crin,U=o.u.uChaine.value,G=g.matrixWorld.elements;let e=o.elan;if(!e)e=o.elan={X:new Float32Array(105),V:new Float32Array(105),A:new Float32Array(105),B:new Float32Array(105),L:null,x:0,y:0,z:0}
  g.updateWorldMatrix(true,false);const {X,V:W,A,B}=e,x9=G[12],y9=G[13],z9=G[14],neuf=e.L!==L||d>.4||X[12]!==X[12]||hypot(x9-e.x,y9-e.y,z9-e.z)>1.2;e.x=x9;e.y=y9;e.z=z9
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
     let lx=I[0]*x+I[4]*y+I[8]*z+I[12],ly=I[1]*x+I[5]*y+I[9]*z+I[13],lz=I[2]*x+I[6]*y+I[10]*z+I[14];rayon(C,lx,ly,lz);let m=q9[1]+f.tete[i];if(q9[0]<m){const O=C.relief9.O,u=m/q9[0],ox=O[0]*H,oy=O[1]*H+.1,oz=O[2]*H;lx=ox+(lx-ox)*u;ly=oy+(ly-oy)*u;lz=oz+(lz-oz)*u;x=G[0]*lx+G[4]*ly+G[8]*lz+x9;y=G[1]*lx+G[5]*ly+G[9]*lz+y9;z=G[2]*lx+G[6]*ly+G[10]*lz+z9}
     lx=K[0]*x+K[4]*y+K[8]*z+K[12];ly=K[1]*x+K[5]*y+K[9]*z+K[13]-fy;lz=K[2]*x+K[6]*y+K[10]*z+K[14];let bouge=false
     if(ly<-.14){m=habit9(atan2(lx,-lz)/deg9,(ly-.1)/H,f.nord)*H+f.corps[i];const u=hypot(lx,lz);if(u<m){lx*=m/(u||1);lz*=m/(u||1);bouge=true}
      if(P&&lz>-.05){const col=clamp(round((clamp(lx/.4,-1,1)+1)*11),0,22),yc=ly+fy-cp.y,zc=lz-cp.z;let mur=-9;for(let j=0;j<22;j++){const u1=(j*23+col)*3,u2=u1+69,ya=P[u1+1],yb=P[u2+1];if(yc<=ya&&yc>=yb||yc>=ya&&yc<=yb){const v=(yc-ya)/((yb-ya)||1);mur=max(mur,P[u1+2]+(P[u2+2]-P[u1+2])*v)}}if(zc<mur+f.dos[i]){lz=mur+f.dos[i]+cp.z;bouge=true}}}
     if(bouge){const M=p.body.matrixWorld.elements,yy=ly+fy;x=M[0]*lx+M[4]*yy+M[8]*lz+M[12];y=M[1]*lx+M[5]*yy+M[9]*lz+M[13];z=M[2]*lx+M[6]*yy+M[10]*lz+M[14]}
     if(y<sol)y=sol
     {const ex=x-bx,ey=y-by,ez=z-bz,u=hypot(ex,ey,ez);if(u>f.loin[i]){const v=f.loin[i]/u;x=bx+ex*v;y=by+ey*v;z=bz+ez*v}}
     const ex=x-X[k-3],ey=y-X[k-2],ez=z-X[k-1],u=f.l[i]/(hypot(ex,ey,ez)||1e-6);x=X[k-3]+ex*u;y=X[k-2]+ey*u;z=X[k-1]+ez*u
     W[k]=(x-X[k])/h;W[k+1]=(y-X[k+1])/h;W[k+2]=(z-X[k+2])/h;X[k]=x;X[k+1]=y;X[k+2]=z;dx=(x-bx)*.72;dy=(y-by)*.72;dz=(z-bz)*.72
    }
   }
  }
  {const x=X[12],y=X[13],z=X[14];let lx=I[0]*x+I[4]*y+I[8]*z+I[12],ly=I[1]*x+I[5]*y+I[9]*z+I[13]-.42,lz=I[2]*x+I[6]*y+I[10]*z+I[14];const u=hypot(lx,ly,lz),v=u>.07?.07/u:1;for(let i=1;i<NOEUDS9;i++)U[i].set(lx,ly,lz).multiplyScalar(v*(i/4)**2)}
  for(const f of L)for(let i=1;i<NOEUDS9;i++){const k=(f.c*5+i)*3,x=X[k],y=X[k+1],z=X[k+2],N=f.R[i];U[f.c*5+i].set(I[0]*x+I[4]*y+I[8]*z+I[12]-N[0],I[1]*x+I[5]*y+I[9]*z+I[13]-N[1],I[2]*x+I[6]*y+I[10]*z+I[14]-N[2])}
 }
 const calmer=o=>{if(o.elan?.L){o.elan.L=null;for(const v of o.u.uChaine.value)v.set(0,0,0)}}
 return {repos,vivre,calmer}
})()
coiffeurs.cheveux=coiffeurs.barbe=null
coiffeurs.poser=porterCrin9
coiffeurs.retirer=p=>{if(p.crin){p.crin.mesh.visible=false}}
const situer9=(p,g)=>{const u=p.crin.u,E=u.uCorps.value;g.updateWorldMatrix(true,false);E.copy(p.body.matrixWorld).invert().multiply(g.matrixWorld);E.elements[13]-=p.face.position.y;u.uTete9.value.copy(E).invert();u.uSerre.value=p.outfit==='armure'?1:.8}
const vCrin9=V();let tCrin9=0
const visiteurs9=()=>{if(!roam?.active||typeof crew!=='object')return [];const L=crew.filter(p=>p.id&&p.knight&&p.root.visible),p=L.find(p=>p.visite10!==p.code);if(p){p.visite10=p.code;const v=visageDe(p.knight.name,p.knight.visage);if(p.crin||Perruque.sort(v)){p.traits=v;p.crane=craneDe(v);porterCrin9(p)}}return L}
function suivreCrin9(){
 const d=t-tCrin9;tCrin9=t;let bati=false;if(R.software){for(const p of fighters)if(p.crin?.sort)p.crin.sort.visible=false;return}
 for(const p of [...fighters,...visiteurs9()]){
  const o=p.crin;if(!o)continue;if(o.habit!==p.look?.armure)porterCrin9(p,o.v)
  const nue=p.face.visible,sort=!nue&&chevelure.on&&p.head.visible&&p.outfit==='armure'&&o.v.dehors!==-1&&Perruque.sort(o.v);if(o.sort)o.sort.visible=false;if(!nue&&!sort||!p.root.visible)continue
  const loin=camera.position.distanceTo(vCrin9.setFromMatrixPosition(p.body.matrixWorld)),fin=!p.light&&(p===a||!roam?.active&&fighters.includes(p)||loin<chevelure.pres*(o.fin?1.12:1));let L=null,g=null;if(p.visite10&&(loin>24||!p.crane.relief9))continue
  if(nue&&p===a&&(sheet?.tab==='visage'||roam?.active)&&!o.a.film&&o.a.pres&&typeof aisance==='object'&&aisance.etaler){if(o.vue29!==o.cle){o.vue29=o.cle;o.quand29=t+.7}else if(t>o.quand29&&!aisance.travaux.some(q=>q.nom==='crinRond'))aisance.etaler(filmCrin9(p),'crinRond')}
  if(nue){if(!o.a.loin&&!o.a.pres){batirCrin9(p,false);bati=true}else if(fin&&!o.a.pres&&!bati){batirCrin9(p,true);bati=true}const k=o.film&&fin&&(typeof fatal==='object'&&fatal.S||(p===a||!roam?.active&&fighters.includes(p))&&!(typeof pace==='object'&&pace.leger>0&&!avance27.on))?'film':o.pres&&(fin||!o.loin)?'pres':'loin';if(o.vu!==k||!o.mesh.visible)montrerCrin9(p,k);if(!o.nue9){o.nue9=true;if(!roam?.active)p.defait9=max(p.defait9||0,.62)}L=o.fil;g=o.mesh}
  else{o.nue9=false;const h9=p.worn?.heaume?.m?.geometry;if(o.heaume!==h9){const A=o.bord,B=bordDe(p);o.heaume=h9;o.bord=B;if(A&&B&&(abs(A.dos-B.dos)>.01||abs(A.face-B.face)>.01))for(const k of ['sortPres','sortLoin']){o[k]?.dispose();o[k]=null;o.a[k]=false}}if(!o.a.sortLoin&&!bati){batirSort9(p,false);bati=true}if(fin&&!o.a.sortPres&&o.a.sortLoin&&!bati&&roam?.active){batirSort9(p,true);bati=true}const q=fin&&o.sortPres||o.sortLoin;if(q){if(o.sort.geometry!==q)o.sort.geometry=q;o.sort.visible=true;o.sort.position.copy(p.head.position);o.sort.quaternion.copy(p.head.quaternion);L=o.sortFil;g=o.sort}}
  o.fin=fin;const E=o.u.uEtat.value,s=p.sali9?.sang||0,D=o.u.uDefait,vise=roam?.active?0:clamp(p.defait9||0,0,3);o.u.uSouffle9.value=t%1000
  D.value+=(vise-D.value)*min(1,max(d,0)*7);E.w+=((roam?.active?0:clamp((fatigue(p)-.2)*1.25))-E.w)*min(1,max(d,0)*2);E.z=gore&&nue&&!roam?.active?clamp(max(s*.55,(p.dur9||0)*.75)-.08,0,.72):0
  if(!L||!g)continue;situer9(p,g);if(loin>chevelure.portee)elan9.calmer(o);else if(d>0)elan9.vivre(p,L,g,d)
 }
}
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
{
 const noms=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,v.nom]))
 traits.coupe=noms(coupes9);traits.barbe=noms(barbes9);traits.parure=noms(postiches10)
 Object.assign(visageNeuf,{cheveuxC:null,pointes:null,meches:null,partMeches:0,poilC:null,parure:'non',parureC:null,metalC:null,dehors:1})
 champs9.push(...[['cheveuxC','teinte'],['pointes','teinte'],['meches','teinte'],['partMeches','part',3],['poilC','teinte'],['parure','liste',4],['parureC','teinte'],['metalC','teinte'],['dehors','cote']].map(([k,t,b])=>({k,t,b})))
 const naturelles=[0x16120f,0x2c1c14,0x3a2418,0x5a3522,0x7a4a2a,0x9a6434,0xb98746,0xd9a648,0xecd08a,0xf4ead0,0x7a2a18,0xb5401f,0xd8692a,0x6e6a68,0xb9b4ae,0xf4f1ea],vives=[0xc81e2e,0xf0568a,0xc24ad0,0x6a3fc8,0x2f62d8,0x2aa8d8,0x20a090,0x2f9a4a,0x9ac832,0xf0c020,0xf07820],toutes=[...naturelles,...vives]
 const etoffes=[0xa82a2a,0x1a4aa8,0x2f7a4a,0xe0a020,0x7a3a9a,0xf2efe6,0x1c1a1e,0x6a4026,0xd85a90,0x3a9ab0],metaux=[0xd9a441,0xc8ccd4,0xb06a3a,0x3a3a44,0xe8b8a0]
 const A=psyche.etabli,dos=new Set(['natte','queue','catogan','chignonBas','mulet','arriere','plaquees','eclair','vagues','tonsure']),vues={dos:[2.3,.2,3.0,-.02,0],front:[.62,.14,2.9,.03,0],barbe:[.45,-.04,2.7,-.2,0],parure:[-.75,.12,2.8,.03,0],droite:[.95,.1,3.0,.06,0],feu:[.95,.12,3.3,.13,0]}
 const reculs={coupe:{court:[2.95,.1,.03],boucle:[2.95,.11,.04],cote:[2.95,.09,-.01],pics:[3.3,.25,.13],crete:[3.35,.27,.08],afro:[3.1,.19,.08],long:[3.75,-.2,0],queue:[3.75,-.19,-.24],tresses:[3.9,-.24,-.09],chignon:[2.9,.11,.02],degrade:[3,.15,-.02],arriere:[3.2,-.02,-.12],bol:[2.9,.1,.02],ondule:[3.35,-.08,0],anglaises:[3.6,-.15,-.02],vanilles:[2.95,.11,.07],locks:[3.5,-.12,0],plaquees:[3.15,-.08,-.09],natte:[3.9,-.21,-.13],queueHaute:[3,.16,.02],vent:[3.1,.15,.19],criniere:[3.7,.07,.01],mirase:[3.1,.04,-.14],couettes:[3.2,.07,.25],catogan:[3.15,-.06,-.09],mulet:[3.45,.06,-.03],cosaque:[2.95,.12,-.01],feu:[3.8,.36,.08]},
  barbe:{pleine:[2.85,-.18,-.04],longue:[3.4,-.2,-.04],carree:[3.1,-.13,-.08],pointue:[3.55,-.23,-.04],fourchue:[3.5,-.22,-.07],tressee:[3.65,-.24,-.05],perlee:[3.4,-.2,-.05],jumelles:[3.75,-.27,-.03],fleuve:[3.75,-.26,-.1],broussaille:[3.5,-.1,-.03]}}
 psyche.cadrePoil=(k,id)=>{const v=k==='barbe'?vues.barbe:id==='feu'||id==='crete'?vues.feu:dos.has(id)?vues.dos:vues.front,r=reculs[k][id];return r?[v[0],v[1],...r]:v}
 const base=()=>({...visage,peinture:'non',cicatrices:[],fard:'non',nue:false,fait:false,corps:[]})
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
 refaire('parure','Parure',()=>[A.section('Parure',tuiles('parure',postiches10,id=>id==='plume'?vues.droite:vues.parure)),A.section('Étoffe et plume',A.teinte('parureC','Couleur de l\u2019étoffe',etoffes,{rien:'D\u2019origine',vide:postiches10[visage.parure]?.teinte??0xa82a2a})),A.section('Métal',A.teinte('metalC','Couleur du métal',metaux,{rien:'Or',vide:0xd9a441}))],'marques')
 psyche.hasardPoil=r=>{const un=L=>L[Math.floor(r()*L.length)],c=r()<.78?un(naturelles):un(toutes);const k9=un(Object.keys(coupes9)),F9=k9==='feu'&&coupes9.feu.teinte;if(F9&&r()<.6)return {coupe:k9,barbe:r()<.5?'non':un(Object.keys(barbes9)),cheveuxC:F9.cheveux,pointes:F9.pointes,meches:null,partMeches:0,poilC:null,parure:'non',parureC:null,metalC:null};return {coupe:k9,barbe:r()<.5?'non':un(Object.keys(barbes9)),cheveuxC:c,pointes:r()<.22?un(toutes):null,meches:r()<.18?un(toutes):null,partMeches:r()*2-1,poilC:r()<.12?un(naturelles):null,parure:r()<.62?'non':un(Object.keys(postiches10)),parureC:r()<.5?null:un(etoffes),metalC:r()<.7?null:un(metaux)}}
 const O=(coupe,barbe,cheveuxC,o={})=>({coupe,barbe,cheveuxC,...o})
 for(const [o,q] of [[traits.peinture,'Cendre et braise'],[toile.peintures,{nom:'Cendre et braise',d(t,col){toile.peintures.loup.d(t,0x8f8b86);for(const c of [-1,1]){const P=t.courbe([[0,-.016],[.004,-.046],[.002,-.076],[.005,-.1]].map(([x,y])=>[(t.ex+x)*c,t.ey-t.eb+y]),8),[x,y]=P.at(-1);t.ruban(P,u=>.0032+.0026*u*u,col,.97);t.point(x,y,.0062,col,.97);t.ruban(P.slice(5),u=>.0006+.0019*u,0xffc65a,.95);t.point(x,y,.0027,0xffc65a,.95)}}}]])Object.defineProperty(o,'cendre',{value:q})
 const tetes9={
 'Le Heaume Rouge':O('degrade','guidon',0xa8321a,{pointes:0xd8562a}),'Brune la Faucheuse':O('long','non',0x1c1416,{pointes:0x7a1a2a,parure:'anneaux',metalC:0xc8ccd4}),'Odon Tête-de-Fer':O('nu','tressee',0xb5401f,{metalC:0xaab2bc}),'Isabeau des Marais':O('tresses','non',0x4a3420,{pointes:0x5a7a3a,parure:'fleurs',parureC:0xf0e2b0}),
 'Le Taureau d\u2019Ambre':O('crete','collier',0x16120f,{pointes:0xe8962a}),'S\u0153ur Acier':O('chignon','non',0x9aa0a8,{parure:'bandeau',parureC:0xe8e6e0}),'Perceval Sans-Selle':O('bol','naissante',0xd9b060),'Mahaut Poing-Dur':O('queueHaute','non',0xb8441f,{parure:'bandeau',parureC:0x2a4a7a}),
 'Renart le Bref':O('pics','royale',0xc8641e,{pointes:0xf6ead8}),'La Dame de Braise':O('ondule','non',0x7a160e,{pointes:0xf09a2a,meches:0xe8481a}),'Baudouin Double-Fond':O('boucle','pleine',0x6b3f22,{meches:0x9a6434}),'Le Chevalier d\u2019Ivoire':O('carre','non',0xf2ece0,{parure:'cordon',parureC:0xc8b890}),
 'Gisèle Casse-Noix':O('afro','non',0x3a2016,{parure:'bandeau',parureC:0xe07a2a}),'Thierry des Brumes':O('mouille','longue',0x8a9098,{pointes:0xb8c0c8}),'Le Corbeau bleu':O('locks','non',0x141418,{meches:0x2f5ad8,partMeches:.3,parure:'plume',parureC:0x1a2a6a}),'Aude Tout-Droit':O('natte','non',0xe0b85a,{parure:'anneaux'}),
 'Ysoir le Bûcheron':O('court','broussaille',0x6b3f22,{poilC:0x8a4a22}),'Dame Alizée':O('vent','non',0xf0ece4,{pointes:0x9ad0f0,parure:'plume',parureC:0xf2f4f8}),'Barnabé Tonnelet':O('chauve','favoris',0xc8762e),'Fulmine l\u2019Éclair':O('eclair','non',0xe8c030),
 'Gontran la Muraille':O('ras','carree',0x1a1414),'Hersende Main-de-Fer':O('plaquees','non',0x1c1618,{parure:'anneaux',metalC:0xaab2bc}),'Le Loup de Heaumebourg':O('criniere','pleine',0x5a5c62,{pointes:0xd0d2d6}),
 'Aldemar des Trois Ponts':O('catogan','pointue',0xa8a6a4,{parureC:0x1a4aa8}),'Ermeline la Pointe':O('couronne','non',0xf0dca0,{parure:'perles'}),'Hurlin Brise-Garde':O('cosaque','jumelles',0xb8401c),'Les Yeux de Braise':O('feu','mouche',0xffc030,{pointes:0xc81a08,meches:0xf4661a,poilC:0x1c1210,peinture:'cendre',peintureC:0xf0641a}),
 'Sire Corbin':O('arriere','bouc',0x14141a),'La Mère des Marteaux':O('chignonBas','non',0xe8e4dc,{meches:0x8a8684,parure:'bandeau',parureC:0x6a4026}),'Frère Silence':O('tonsure','collier',0x4a2e1c),'Le Heaume sans Nom':O('mirase','naissante',0xf4f1ea,{meches:0x16120f,partMeches:-.2})}
 Object.assign(tetes9,{
 'Kaede Sang-Froid':O('court','non',0x15131c,{parure:'cordon',parureC:0xb8282a}),'Le Démon du Gué':O('feu','collier',0x3cc8ff,{pointes:0x1430e0,poilC:0x161a2c}),'Dame Wen':O('catogan','non',0x1a1418,{parure:'laurier',metalC:0xe0b040,parureC:0xb02030}),
 'Gueule-Ouverte':O('mulet','favoris',0xb07a34,{pointes:0x2f9a6a}),'Le Gardien du Seuil':O('plaquees','perlee',0x1a1412,{metalC:0xe0b040}),'Le Roi d\u2019Autrefois':O('long','fleuve',0xdcd8d0,{parure:'laurier',metalC:0xa88a4a}),
 'Renarde de Minuit':O('couettes','non',0x2a2e5a,{meches:0xe07a3a,partMeches:-.4,parureC:0xb02a3a})})
 for(const [n,o] of Object.entries(tetes9))figures9[n]={...figures9[n],...o}
 mines.humeurs.hilare={sh:.45,sf:-.1,pb:.7,pg:.1,pd:.1,m:.012,lh:.0165,lb:.0125,la:.36,co:1,jo:1}
 {const abime=figure.abimer,porte=figure.porter,mine=coups.mineDe,dents=(v,n)=>max(n,v?.ebreche||0)
 figure.abimer=(p,B,e,perdues,n=0,r=0)=>abime(p,B,e,perdues,dents(p.traits,n),r)
 figure.porter=(p,v)=>{if(p.fig)p.fig.ebrechees=dents(v,p.marques?.n?p.fig.ebrechees:0);porte(p,v);const o=p.fig;if(o&&o.ebrechees<dents(v,0))figure.abimer(p,o.bosses,o.enfle,o.perdues,o.ebrechees,o.rougies)}
 coups.mineDe=p=>{const k=mine(p),m=p.traits?.mine;return !m||k!=='calme'&&k!=='ferme'?k:m==='rire'&&(t*.21+fighters.indexOf(p)*.37)%1>.38?'hilare':m}}
 Object.assign(figures9,{
 'Aubin Pied-Léger':{peau:1.4,tete:'longue',nez:'droit',oeil:'malicieux',iris:0x3f9a52,sourcil:'releves',bouche:'rieuse',taches:'legeres',...O('cote','non',0x9a5a2a)},'Flore Belle-Garde':{peau:.8,tete:'coeur',nez:'retrousse',oeil:'grands',iris:0x2f86d4,sourcil:'arques',bouche:'coeur',cils:'longs',...O('anglaises','non',0xe0b050,{parure:'fleurs',parureC:0xf0a0b8})},
 'Garin Tient-Bon':{peau:3,tete:'carree',machoire:.4,nez:'epate',oeil:'doux',iris:0x8a5420,sourcil:'epais',bouche:'large',...O('mulet','moustache',0x3a2418)},'Isaure Clair-Matin':{peau:.5,tete:'ovale',nez:'petit',oeil:'amande',iris:0x7ac0e8,sourcil:'fins',bouche:'simple',grain:'joue',...O('queue','non',0xf0dca0,{pointes:0xf4c890})},
 'Perrin du Grand-Pré':{peau:2.2,tete:'ronde',joues:.6,nez:'patate',oeil:'ronds',iris:0x8f8a2c,sourcil:'naturels',bouche:'rieuse',taches:'rousseur',...O('pics','non',0xd8792a)},'Oriane C\u0153ur-Franc':{peau:4.6,tete:'ovale',nez:'droit',oeil:'percants',iris:0xc8882a,sourcil:'droits',bouche:'charnue',...O('vanilles','non',0x1c1412,{pointes:0x8a4a2a})}})
 const villes={chignonHaut:'chignon',boucles:'boucle',meches:'court',nid:'boucle',couronne:'chauve',epis:'pics',crin:'criniere',lisse:'long',bob:'carre',natteCouronne:'couronne',rase:'mirase',nattesBasses:'tresses',bandeaux:'chignonBas',sousLin:'natte',sousberet12:'boucle',rien:'nu'},poils={crocs:'guidon',roussie:'broussaille',tresse:'tressee'}
 const coiffeDe=s=>{const k=villes[s]||s;return coupes9[k]?k:'court'},barbeDe=s=>{const k=poils[s]||s;return barbes9[k]?k:'non'}
 const suites=/ et (son acolyte|les siens|deux autres)$/
 {const de=visageDe;visageDe=function(nom,porte=null){if(porte)return de(nom,porte);if(Array.isArray(nom))nom=knightName(nom);if(typeof nom==='string')nom=nom.replace(suites,'');const v=de(nom),n=!figures9[nom]&&folk.find(n=>nom&&(nom===n.name||nom==='Dame '+n.name||nom==='Maître '+n.name));if(n){v.coupe=coiffeDe(n.spec.style);v.barbe=barbeDe(n.spec.beard);if(n.spec.beardColor!=null&&n.spec.beardColor!==v.cheveux)v.poilC=n.spec.beardColor}else if(!figures9[nom]&&v.barbe!=='non'){let h=11;for(const c of String(nom))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;const L=Object.keys(barbes9).slice(1);v.barbe=L[(h>>>7)%L.length]}return v}}
 {const L=psyche.rayons,mes=['cheveux','teintes','barbe','parure'].map(id=>L.find(r=>r.id===id));for(const r of mes)L.splice(L.indexOf(r),1);L.splice(1,0,...mes)}
 {const anciens={brosse:'chevron'},lire=visagePropre;visagePropre=function(q){const v=lire(q);v.barbe=anciens[v.barbe]||v.barbe;return v}}
 Object.assign(visage,visagePropre(visage))
 for(const p of fighters){if(p.tete&&!R.software){p.tete.geometry.dispose();p.tete.geometry=new T.BufferGeometry();p.tete.visible=false}p.traitsVus='';donnerVisage(p,p===a?teintesDe(visage):p===b?visageDe('Le Heaume Rouge'):p.traits)}
}
//@@ gala.js
'use strict'
const galaThemes=[
 {name:'La Fête des Lances',note:'Chacun combat à la lance.',weapon:'spear',court:'all',tint:0x2f6fc4,trim:0xf6ead0},
 {name:'La Nuit des Braises',note:'Les torches s\u2019allument, les lames rougeoient.',lame:'braise',mood:'nuit',court:'all',tint:0xc8451f,trim:0xffc84a},
 {name:'La Joute du Pont',note:'Les duels se jouent sur la Passerelle. Gare au vide.',court:'pont',tint:0x2f8f6a,trim:0xf6ead0},
 {name:'La Foire aux Étals',note:'Les duels se jouent dans la Cour du marché.',court:'marche',tint:0xd08a22,trim:0xfff3d6},
 {name:'Le Bal des Haches',note:'Chacun combat à la hache. Lent, mais décisif.',weapon:'axe',court:'all',tint:0x7a2a8c,trim:0xf0d27a}]
const galaRing={x:0,z:0,r:5.2},galaStage={x:0.2,z:76.4},galaRounds=['Quart de finale','Demi-finale','Finale']
const gala={phase:'repos',left:80,theme:galaThemes[0],enrolled:false,field:[],bouts:[],round:0,show:null,mine:null,wait:0,log:[],watched:0,champion:null,away:[],book:keep.get('grandtournoi',{titres:0,editions:0})}
const galaMe=()=>({me:true,name:'Toi',look:myLook(),skill:1})
const galaShuffle=L=>{const o=[...L];for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o}
const galaClockText=s=>s>=60?Math.floor(s/60)+' min'+(s%60>=1&&s<600?' '+String(Math.floor(s%60)).padStart(2,'0'):''):Math.ceil(s)+' s'
function galaCall(left=600){
 const n=(gala.book.editions+Math.floor((globalThis.Date?.now?.()??0)/8.64e7))%galaThemes.length;gala.theme=galaThemes[n];Object.assign(gala,{phase:'annonce',left,enrolled:false,field:galaShuffle(Object.keys(champions)).map(k=>({k,name:champions[k].name,look:{...starter,...champions[k].look},skill:champions[k].skill})),bouts:[],round:0,show:null,mine:null,log:[],champion:null,hinted:0})
 galaBanner('Le Grand Tournoi','Inscris-toi sur l\u2019estrade de la place');galaHorn(true);signal('gala',{phase:'annonce'})
}
function galaEnroll(on=true){gala.enrolled=on;if(on){tone(523,784,.16,'triangle',.08);tone(784,1046,.24,'triangle',.07);a.cheerful=1.6}say(on?'Ton nom est sur la liste':'Ton nom est rayé de la liste',1.6);signal('gala',{phase:'inscription',on})}
function galaOpen(){
 const list=gala.field.slice(0,7);const last=gala.enrolled?galaMe():{name:knightName(garrison[1].name),look:{...starter,...garrison[1].look},skill:.7};const seat=[...list];seat.splice(5,0,last)
 gala.field=seat;gala.round=0;gala.bouts=[0,1,2,3].map(i=>({p:seat[i*2],q:seat[i*2+1],won:null}));gala.phase='lice';gala.show=null;gala.wait=26;gala.watched=0;gala.book.editions++;keep.set('grandtournoi',gala.book)
 if(gala.enrolled){galaBanner('Le tournoi commence','Suis les pas dorés jusqu\u2019à l\u2019arène');galaHorn()}if(gala.theme.mood&&roam.active)gala.oldMood??=mood,mood=gala.theme.mood
 if(roam.active&&!roomNow&&gala.enrolled)guideTo?.(doors.find(o=>o.id==='galalice'));signal('gala',{phase:'lice'})
}
const galaMine=()=>gala.bouts.find(b=>!b.won&&(b.p.me||b.q.me))
function galaSettle(bout,winner){bout.won=winner;gala.log.push([bout.p.name,bout.q.name,winner.name]);const out=winner===bout.p?bout.q:bout.p;out.out=true;signal('gala',{phase:'resultat',bout})}
const galaChance=(p,q)=>Math.random()<p.skill*p.skill/(p.skill*p.skill+q.skill*q.skill)?p:q
function galaNext(){
 const open=gala.bouts.filter(b=>!b.won);
 if(!open.length){
  const kept=gala.bouts.map(b=>b.won);if(kept.length===1)return galaCrown(kept[0])
  gala.round++;gala.watched=0;gala.bouts=[];for(let i=0;i<kept.length;i+=2)gala.bouts.push({p:kept[i],q:kept[i+1],won:null});gala.wait=5;return
 }
 const mine=galaMine(),other=open.find(b=>b!==mine)
 if(other&&gala.watched<1){gala.watched++;gala.show=galaBout(other);return}
 if(mine){if(gala.mine!==mine){gala.mine=mine;gala.phase='appel';const foe=mine.p.me?mine.q:mine.p;galaBanner('À toi !',(galaRounds[gala.round+(3-Math.log2(gala.field.length))]||galaRounds[gala.round])+', contre '+foe.name);galaHorn(true)}return}
 for(const b of open)galaSettle(b,galaChance(b.p,b.q));gala.wait=3
}
function galaCrown(w){
 gala.champion=w;gala.phase='sacre';gala.left=26;const me=!!w.me;if(me){gala.book.titres++;keep.set('grandtournoi',gala.book);purse.coins+=150;savePurse();coinSound?.();a.cheerful=6}
 if(me||gala.enrolled||a.siege)galaBanner(me?'Le tournoi est à toi !':w.name+' l\u2019emporte',me?'+150 pièces, ton nom rejoint le tableau':gala.theme.name);if(me||gala.enrolled||a.siege)galaHorn();cheer(1);signal('gala',{phase:'sacre',me})
}
function galaClock(d){
 if(gala.phase==='repos'){if(roam.active&&!roomNow&&!sheet&&!speech&&!pastime&&(gala.left-=d)<=0)galaCall()}
 else if(gala.phase==='annonce'){gala.left-=d;if(gala.left<60&&gala.hinted<1){gala.hinted=1;if(gala.enrolled)galaBanner('Dernier appel','Le tournoi commence dans une minute')}if(gala.left<=0){if(roam.active&&!roomNow)galaOpen();else gala.left=.5}}
 else if(gala.phase==='lice'){if(gala.show)galaSpar(d);else if((gala.wait-=d)<=0&&(roam.active||!gala.enrolled))galaNext();else if(gala.wait>1&&gala.round===0&&!gala.watched&&roam.active&&!roomNow&&here.z<19)gala.wait=min(gala.wait,3.5)}
 else if(gala.phase==='sacre'&&(gala.left-=d)<=0){gala.phase='repos';gala.left=1500;gala.show=null;galaHide();if(gala.oldMood){mood=gala.oldMood;gala.oldMood=null}}
}
const galaPair=[]
function galaKnight(i){
 if(galaPair[i])return galaPair[i]
 const p=fighter(i?red:blue,true);Object.assign(p,{x:0,z:0,h:0,k:'',u:0,d:.5,floor:0,walk:0,v:0,block:0,recoil:0,alt:0,spin:0,flash:0,rx:0,rz:0,pelvis:0,lastLeg:0,lastStep:-9,wobble:0,dodgeSide:1,tuck:0,calm:0,salute:0,force:0,loot:null,carry:null,second:false,air:null,look:null,armed:true})
 p.root.traverse(m=>{m.castShadow=false});p.accents.lamp.visible=false;const tag=document.createElement?.('div');if(tag){tag.className='tag gala';tag.innerHTML='<b></b><i><u></u></i>';$('#tags').append?.(tag)}p.tag=tag;galaPair[i]=p;return p
}
function galaBout(bout){
 const w=toWorld(galaRing.x,galaRing.z);[bout.p,bout.q].forEach((c,i)=>{const p=galaKnight(i),s=i?-1:1,e=toWorld(galaRing.x+s*3.3,galaRing.z);dress(p,{...c.look,...(gala.theme.lame?{lame:gala.theme.lame}:{})});equip(p,gala.theme.weapon||champions[c.k]?.weapon||'sword');p.root.traverse(m=>{m.castShadow=false});Object.assign(p,{x:e.x,z:e.z,h:atan2(e.x-w.x,e.z-w.z),k:'',u:0,hp:100,c,armed:true,salute:1.1,floor:0,rest:0,down:false,cheerful:0});p.root.position.set(p.x,0,p.z);for(const l of p.legs){l.px=null;l.swing=null}p.cape.reset?.();if(p.tag?.firstChild)p.tag.firstChild.textContent=c.name})
 const win=galaChance(bout.p,bout.q);cheer(.7);return {bout,win:win===bout.p?0:1,time:0,beat:2.2,orbit:Math.random()<.5?1:-1,end:0,turn:0}
}
function galaSpar(d){
 const s=gala.show,near=roam.active&&!roomNow&&here.z<26,ear=near?clamp(1.3-hypot(here.x,here.z)/24):0;s.time+=d;galaClear(near)
 const w=toWorld(galaRing.x,galaRing.z),P=galaPair
 for(let i=0;i<2;i++){
  const p=P[i],q=P[1-i],L=dist(p,q),h=angle(p,q);p.salute=max(0,p.salute-d);p.recoil=max(0,p.recoil-d*4);p.flash=max(0,p.flash-d);p.cheerful=max(0,(p.cheerful||0)-d)
  p.block=mix(p.block,p.guardFor>0?1:0,min(1,d*14));p.guardFor=max(0,(p.guardFor||0)-d)
  if(p.k){
   p.u+=d/p.d;const u=p.u
   if(p.k==='hit'){p.h+=angleDiff(h,p.h)*min(1,d*12);if(u<.42&&L>1.25)move(p,p.h,3.1*d);if(u>.36&&!p.done){p.done=true;galaTouch(p,q,p.plan,ear)}}
   else if(p.k==='evade')move(p,p.dir,8.6*sin(PI*min(1,u))*d)
   else if(p.k==='rush'){p.h+=angleDiff(h,p.h)*min(1,d*9);if(u>rushStart&&u<rushEnd&&L>1.1)move(p,p.h,10.5*d);if(u>rushStart&&!p.done&&L<1.5){p.done=true;galaTouch(p,q,p.plan,ear)}}
   else if(p.k==='hurt'||p.k==='fall')move(p,p.dir,p.force*max(0,1-u*2.2)*d)
   if(p.k==='fall'&&p.down)p.u=min(p.u,.5)
   if(p.u>=1){p.k='';p.u=0}
  }else if(!s.end&&s.time>1.8){
   p.h+=angleDiff(h,p.h)*min(1,d*7);const want=s.attack===i?1.4:s.attack===undefined?2.5:L,go=clamp((L-want)*1.5,-1,1)*2.7;move(p,p.h,go*d);move(p,p.h+PI/2,s.orbit*(i?1:1)*.85*d)
  }
  const o=toTown(p.x,p.z),R=hypot(o.x-galaRing.x,o.z-galaRing.z),m=galaRing.r-.75;if(R>m){const e=toWorld(galaRing.x+(o.x-galaRing.x)/R*m,galaRing.z+(o.z-galaRing.z)/R*m);p.x=e.x;p.z=e.z}
 }
 if(dist(P[0],P[1])<.82){const h=angle(P[0],P[1]),k=.82-dist(P[0],P[1]);move(P[0],h+PI,k/2);move(P[1],h,k/2)}
 if(s.end){if((s.end-=d)<=0){galaSettle(s.bout,s.win?s.bout.q:s.bout.p);const name=(s.win?s.bout.q:s.bout.p).name;gala.show=null;gala.wait=4.5;galaHide();if(near)say(name+' passe au tour suivant',2.4)}else if(s.end<4.6&&!P[s.win].k&&!P[s.win].salute)P[s.win].salute=1.1;return}
 if(s.time<2||(s.beat-=d)>0||P[0].k||P[1].k)return
 const i=s.attack??(Math.random()<.52?s.win:1-s.win),p=P[i],q=P[1-i];s.attack=i;const L=dist(p,q)
 const lunge=L>2.6&&Math.random()<.18;if(!lunge&&L>1.85)return
 s.attack=undefined;s.turn++;const lead=i===s.win,chance=Math.random(),pain=lead?.56:q.hp>34?.5:.2
 p.plan=chance<pain?'touche':chance<pain+.3?'garde':'esquive';p.k=lunge?'rush':'hit';p.u=0;p.d=lunge?moveTimes.rush:weaponStats[p.weapon].duration;p.done=false;p.second=!p.second;p.act=(p.act||0)+1
 if(p.plan==='garde')q.guardFor=p.d*.75;if(p.plan==='esquive')q.dodgeAt=p.d*(lunge?.5:.2);s.beat=.42+Math.random()*.75;if(Math.random()<.25)s.orbit*=-1
 if(p.plan==='esquive'){const h=angle(q,p)+PI/2*(Math.random()<.5?1:-1);q.k='evade';q.u=lunge?-.6:-.12;q.d=moveTimes.evade;q.dir=h;q.dodgeSide=sin(h-q.h)>0?1:-1;q.u=max(0,q.u)}
 if(ear>.05){tone(320,190,.12,'triangle',.03*ear);foley(1500,420,.17,.13*ear)}
}
function galaTouch(p,q,plan,ear){
 const s=gala.show,h=angle(p,q);if(!s||q.down)return
 if(plan==='garde'){q.recoil=1;burst(q,h+PI,'block');if(ear>.05){tone(976,860,.24,'triangle',.07*ear);foley(3300,480,.14,.2*ear)}return}
 if(plan==='esquive')return
 const lose=P2(q)!==s.win,n=lose?13+Math.random()*10:9+Math.random()*7;q.hp=max(lose?0:16,q.hp-n);q.flash=.2;q.dir=h;q.force=5;q.spin=Math.random()<.5?-1:1;burst(q,h,'hit');if(ear>.05){tone(155,43,.2,'triangle',.18*ear);foley(970,190,.18,.34*ear)}
 if(lose&&q.hp<=0){q.k='fall';q.u=0;q.d=moveTimes.fall;q.down=true;q.force=7;s.end=5.4;cheer(1);p.cheerful=5}else{q.k='hurt';q.u=0;q.d=moveTimes.hurt;if(Math.random()<.5)cheer(.35+.3*ear)}
}
const P2=q=>galaPair.indexOf(q)
function galaClear(near){
 for(const o of barrels)if(o.state==='ground'&&hypot(o.x,o.z)<galaRing.r+.9){o.state='away';gala.away.push(o)}
 const R=hypot(a.x,a.z),m=galaRing.r+.55;if(near&&R<m&&!a.air){const k=m/max(R,.01);a.x*=k;a.z*=k;if(R<.01)a.z=m}
}
function galaHide(){for(const o of gala.away.splice(0))if(o.state==='away')o.state='ground';for(const p of galaPair){p.root.visible=p.shadow.visible=false;p.accents.stars.visible=p.accents.swipe.visible=false;nommer14(p,false)}}
const galaSeen=V()
function galaDraw(d){
 const on=roam.active&&!roomNow&&gala.show&&here.z<30;if(!on){if(galaPair[0]?.root.visible)galaHide();return}
 for(const p of galaPair){p.root.visible=p.shadow.visible=true;p.floor=level(p.x,p.z);animate(p,d);p.cape.flush();p.accents.lamp.visible=false}
}
function galaEnter(){
 const m=gala.mine;if(!m)return;const foe=m.p.me?m.q:m.p,c=champions[foe.k];closeSheet();hush?.();gala.playing=true;gala.over=false;foeLook={name:foe.name,champion:c,look:{...foe.look,...(gala.theme.lame?{lame:gala.theme.lame}:{})}};bot=true;galaHide();if(typeof entree==='object')entree.faite=false;reset()
}
const galaStaging=staging;staging=()=>gala.playing?gala.theme.court:galaStaging()
function galaBack(){
 gala.playing=false;const go=()=>{roam.enter();const w=toWorld(1.2,7.6);a.x=w.x;a.z=w.z;here=toTown(a.x,a.z);a.floor=level(a.x,a.z);a.h=atan2(a.x,a.z);yaw=a.h;for(const l of a.legs){l.px=null;l.swing=null}a.root.position.set(a.x,a.floor,a.z);a.cape.reset?.();setOutside(false)};typeof veil==='function'?veil(go):go()
}
listeners.push((name,e)=>{
 if(name==='round'&&gala.playing){const m=gala.mine,foe=m.p.me?m.q:m.p,c=champions[foe.k];gala.over=false;if(c){skill=forceDe(c);manner=c.manner}equip(b,gala.theme.weapon||c?.weapon||'sword');if(gala.theme.weapon)equip(a,gala.theme.weapon);say(galaRounds[gala.round]+' · '+foe.name,2.6);el('#toTown',o=>o.textContent='Quitter');el('#again',o=>o.textContent='Rejouer')}
 if(name==='end'&&gala.playing&&!gala.over){
  if(e.draw){el('#again',o=>o.textContent='Rejouer la manche');return}
  gala.over=true;const m=gala.mine,me=m.p.me?m.p:m.q,foe=m.p.me?m.q:m.p;galaSettle(m,e.win?me:foe);gala.mine=null;gala.phase='lice';gala.wait=e.win?4:2.5;manner=null;skill=niveaux[niveau]
  setText('#verdict',e.win?galaRounds[gala.round]+(gala.round===2?' gagnée !':' gagnée !').replace(gala.round?'gagnée':'gagnée',gala.round?'gagnée':'gagné'):'Éliminé par '+foe.name);el('#again',o=>o.textContent='Suite du tournoi')
 }
 if(name==='town'){if(e.open){if(gala.playing&&!gala.over){gala.phase='appel'}gala.playing=false;if(gala.phase==='lice'&&gala.theme.mood)gala.oldMood??=mood,mood=gala.theme.mood}else{galaHide();if(gala.oldMood){mood=gala.oldMood;gala.oldMood=null}}}
 if(name==='draw')galaScreen()
})
el('#galaPill',o=>o.onclick=()=>{if(sheet||speech||pastime||roomNow)return;const to=doors.find(o=>o.id===(gala.phase==='annonce'?'galascene':'galalice'));if(hypot(here.x-to.x,here.z-to.z)<2.2)to.open();else guideTo?.(to)})
el('#again',o=>{const was=o.onclick;o.onclick=()=>{if(gala.playing&&gala.over)galaBack();else if(gala.playing)reset();else was?.()}})
let galaLast=0,galaText=''
function galaScreen(){
 const now=globalThis.performance?.now?.()??0,d=clamp((now-galaLast)/1000,0,.25);galaLast=now;if(!paused)galaClock(d);if(!paused)galaDraw(max(d,.004))
 const pill=$('#galaPill');if(!pill)return
 const live=roam.active&&!roomNow&&!sheet&&gala.phase!=='repos',s=!live?'':gala.phase==='annonce'?galaPresse()?(gala.enrolled?'Ta place est prise · ':'Tournoi dans ')+(gala.left>60?Math.ceil(gala.left/60)+' min':Math.ceil(gala.left)+' s'):'':gala.phase==='appel'?'À toi ! Entre en lice':gala.phase==='sacre'?(gala.champion.me?'Tu as gagné le tournoi':'Champion : '+gala.champion.name):'Tournoi · '+galaRounds[gala.round]
 if(s!==galaText){galaText=s;pill.hidden=!s;pill.textContent=s;pill.classList?.toggle('call',gala.phase==='appel')}
 for(const p of galaPair)if(p.tag&&p.root.visible){galaSeen.set(p.x,p.floor+2.55,p.z).project(camera);const seen=galaSeen.z<1&&abs(galaSeen.x)<1.1&&dist(p,a)<22;nommer14(p,seen,(galaSeen.x+1)*innerWidth/2,(1-galaSeen.y)*innerHeight/2);if(seen&&p.pv14!==p.hp){p.pv14=p.hp;p.tag.lastChild.firstChild.style.width=p.hp.toFixed(0)+'%'}}
}
const galaPresse=()=>gala.enrolled||gala.left>560||gala.left<60
function galaBanner(title,line){
 const o=$('#galaBanner');if(!o?.classList||!document.createElement||typeof setTimeout!=='function'){say(title+' · '+line,3);return}
 o.replaceChildren(make('strong','',title),make('span','',line));o.hidden=false;o.classList.remove('on');void o.offsetWidth;o.classList.add('on');clearTimeout(galaBanner.off);galaBanner.off=setTimeout(()=>{o.classList.remove('on');galaBanner.off=setTimeout(()=>o.hidden=true,620)},4200)
}
function galaHorn(short){const L=short?[392,523]:[392,392,523,659,523,659,784];if(typeof setTimeout!=='function')return;L.forEach((f,i)=>setTimeout(()=>{tone(f,f*1.004,i===L.length-1?.75:.2,'sawtooth',short?.022:.045);tone(f/2,f/2,i===L.length-1?.7:.18,'triangle',.05)},i*165))}
panes.gala=(body,cta)=>{
 body.className='pane gala';const g=gala,T=g.theme,list=make('div','field'),open=g.phase==='repos'||g.phase==='annonce',names=open?[...(g.field.length?g.field:Object.keys(champions).map(k=>({k,name:champions[k].name}))).slice(0,7),g.enrolled?galaMe():{name:'Ta place',free:true}]:g.field
 for(const c of names){const e=make('div','entrant'+(c.me?' me':'')+(c.out?' out':'')+(c.free?' free':''));if(c.k&&!R.software&&typeof HTMLCanvasElement==='function')e.append(portrait(c.k));e.append(make('span','',c.name));list.append(e)}
 body.replaceChildren(make('p','theme',g.phase==='repos'?'Aucun tournoi n\u2019est annoncé pour l\u2019instant.':T.name+'. '+T.note),list)
 $('#sheetNote').textContent=(g.book.titres?g.book.titres+(g.book.titres>1?' titres':' titre')+' à ton nom. ':'')+'Le vainqueur reçoit 150 pièces. Perdre n\u2019enlève rien.'
 cta.hidden=false;cta.disabled=false
 if(g.phase==='repos'){cta.textContent='Faire sonner l\u2019annonce';cta.onclick=()=>{galaCall();renderSheet()}}
 else if(g.phase==='annonce'){if(!g.enrolled){cta.textContent='M\u2019inscrire';cta.onclick=()=>{galaEnroll();renderSheet()}}else{cta.textContent='Commencer sans attendre';cta.onclick=()=>{closeSheet();gala.left=0;galaOpen()}}}
 else if(g.phase==='appel'){cta.textContent='Entrer en lice';cta.onclick=galaEnter}
 else{cta.textContent='Voir les duels';cta.onclick=()=>{closeSheet();auxGradins.asseoir()}}
}
const galaSheet=say=>openSheet({id:'gala',name:'Le Grand Tournoi',who:'Aubin, héraut',tabs:['gala'],say,facing:0})
doors.push({id:'galascene',name:'Le Grand Tournoi',x:galaStage.x,z:galaStage.z-2.85,facing:0,open:()=>galaSheet(gala.phase==='annonce'?'Il reste '+galaClockText(gala.left)+'. Qui veut entrer en lice ?':gala.phase==='repos'?'Pas de tournoi pour l\u2019heure. Dis un mot et je sonne.':'Les duels se jouent dans l\u2019arène, au bout de la rue.')},
 {id:'galalice',name:'Le Grand Tournoi',x:0,z:8,facing:0,open(){if(gala.phase==='appel')galaEnter();else if(gala.phase==='lice')auxGradins.asseoir();else galaSheet(gala.show?gala.show.bout.p.name+' contre '+gala.show.bout.q.name+'.':'Le sable attend ses chevaliers.')}})
nodes.estrade=[galaStage.x,galaStage.z-2.9];links.push(['no','estrade'],['ne','estrade'])
for(const [n,x] of [['ne',4.3],['no',-4.3]]){const i=links.findIndex(l=>l[0]===n&&l[1]==='nord');if(i>=0)links.splice(i,1);nodes['cote'+n]=[x,77.8];links.push([n,'cote'+n],['cote'+n,'nord'])}
nodes.sable=[0,9.6];links.push(['passage','sable'])
wall(galaStage.x,galaStage.z,4.4,2.5,false);wall(galaStage.x,galaStage.z-1.55,1.7,.6,false)
quarter='coeur'
chantier(M=>{
 const s=galaStage;M.box(s.x,.24,s.z,4.4,.48,2.5,0x8a5a34,3);M.box(s.x,.5,s.z,4.5,.06,2.6,0xb07a44,11);M.box(s.x,.12,s.z-1.55,1.7,.24,.6,0x8a5a34,3);for(const f of [-1,1]){M.cyl(s.x+f*2.05,1.75,s.z+1.05,.06,.07,3.3,0x7a4d2c,3,8);M.ball(s.x+f*2.05,3.46,s.z+1.05,.1,.1,.1,brass,0,8);M.cyl(s.x+f*2.05,.85,s.z-1.1,.05,.06,.9,0x7a4d2c,3,7)}
 M.box(s.x,3.2,s.z+1.05,4.2,.09,.09,0x7a4d2c,3);for(let i=0;i<8;i++){const X=s.x-1.96+i*.49;M.sheet([[X,3.16,s.z+1.02],[X+.49,3.16,s.z+1.02],[X+.49,.62,s.z+1.0+.05*(i%2)],[X,.62,s.z+1.0+.05*((i+1)%2)]],i%2?0xf6ead0:0xc52323,9)}
 M.box(s.x+1.2,.98,s.z-.55,.6,.9,.4,0x9a6236,11);M.at(s.x+1.2,1.46,s.z-.6,0,()=>M.box(0,0,0,.66,.05,.46,0xf6ead0,0),{rx:-.35})
})
const galaGear=new Map()
function galaDress(){
 const on=roam.active&&!roomNow&&['lice','appel','sacre'].includes(gala.phase)&&here.z<34;for(const [T2,g] of galaGear)g.visible=on&&T2===gala.theme;if(!on||galaGear.has(gala.theme))return
 const {tint,trim}=gala.theme,g=group(town),M=new Mason(),r=galaRing.r+.15;g.userData.q='arene';M.lathe(0,.03,0,[[r-.06,-.002],[r+.05,.002]],0xfff6e0,0,48)
 for(const q of [.12,.82,1.69,2.39])M.at((r+.75)*sin(q),0,(r+.75)*cos(q),q+PI,()=>{M.cyl(0,1.95,.05,.045,.06,3.9,0x7a4d2c,3,7);M.ball(0,3.96,.05,.09,.09,.09,brass,4,8);M.box(0,3.6,0,1.02,.06,.06,0x7a4d2c,3);for(const f of [1,-1]){M.sheet([[-.44*f,3.56,-.02*f,0],[.44*f,3.56,-.02*f,0],[.44*f,2.0,-.02*f,.05],[0,1.62,-.02*f,.07],[-.44*f,2.0,-.02*f,.05]],tint,9,{single:true});M.sheet([[-.35*f,3.47,-.03*f,0],[.35*f,3.47,-.03*f,0],[.35*f,2.06,-.03*f,.05],[0,1.76,-.03*f,.07],[-.35*f,2.06,-.03*f,.05]],trim,9,{single:true});M.sheet([[-.27*f,3.38,-.04*f,0],[.27*f,3.38,-.04*f,0],[.27*f,2.12,-.04*f,.05],[0,1.89,-.04*f,.07],[-.27*f,2.12,-.04*f,.05]],tint,9,{single:true})}M.at(0,2.86,-.07,0,()=>craft.sun(M,.42,trim))})
 M.build(g);galaGear.set(gala.theme,g)
}
listeners.push(name=>{if(name==='draw')galaDress()})
//@@ panoplies.js
'use strict'
const panoplies={on:true,garde:false,vus:keep.get('rivaux',[]).filter?.(n=>typeof n==='string')||[],dernier:''}
const tenue9=(armure,heaume,cimier,cape,ecu,lame,blason)=>({armure,heaume,cimier,cape,ecu,lame,blason})
const passants=[
 {nom:'Le Heaume Rouge',mot:'Il rend coup pour coup'},
 {nom:'Brune la Faucheuse',mot:'Elle vise les jambes',arme:'axe',look:tenue9('ebene','barbute','flamme','nuit','targe','braise','renard'),manner:{ruse:'tournoie',speed:1.08,coeur:.6,gout:{fauche:3.2}}},
 {nom:'Odon Tête-de-Fer',mot:'Un marteau, une idée fixe',arme:'hammer',look:tenue9('viking','viking','cornes','foret','viking','claire','forge'),manner:{ruse:'tonnerre',speed:.9,calm:1.2,rush:.5,coeur:.95}},
 {nom:'Isabeau des Marais',mot:'Elle rompt, elle tourne, elle revient',arme:'sword',look:tenue9('jade','bec','eventail','foret','rose','mer','renard'),manner:{gout:{revers:1.9},ruse:'patience',speed:1.2,calm:.85,rush:.5,coeur:.12}},
 {nom:'Le Taureau d\u2019Ambre',mot:'Il charge d\u2019abord',arme:'axe',look:tenue9('gladiateur','gladiateur','eventail','levant','gladiateur','claire','soleil'),manner:{gout:{appuye:1.6},ruse:'charges',speed:1.12,rush:1,coeur:.9}},
 {nom:'S\u0153ur Acier',mot:'Derrière son écu, elle attend',arme:'spear',look:tenue9('croise','croise','blanc','hermine','croise','rosee','rempart'),manner:{gout:{appuye:1.5},ruse:'riposte',guard:1.5,calm:1.12,far:2.7,rush:.3,coeur:.5}},
 {nom:'Perceval Sans-Selle',mot:'Toujours une lance d\u2019avance',arme:'spear',look:tenue9('email','bec','panache','givre','targe','mer','croix'),manner:{gout:{appuye:1.6,fauche:.5},ruse:'estoc',speed:1.14,far:2.86,rush:.4,coeur:.35}},
 {nom:'Mahaut Poing-Dur',mot:'Elle te veut au sol',arme:'sword',look:tenue9('rose','barbute','ailes','pourpre','rond','rosee','forge'),manner:{gout:{fauche:1.7},ruse:'etreinte',speed:1.1,grapple:.55,coeur:.85}},
 {nom:'Renart le Bref',mot:'Trois pas, un coup, trois pas',arme:'sword',look:tenue9('bronze','loup','eventail','aurore','targe','claire','renard'),manner:{ruse:'glisse',speed:1.22,calm:.8,rush:.35,coeur:.1,gout:{revers:1.8}}},
 {nom:'La Dame de Braise',mot:'Sa lame ne refroidit jamais',arme:'sword',look:tenue9('dragon','loup','flamme','levant','rayon','braise','soleil'),manner:{gout:{plongeant:1.8},ruse:'feinte',speed:1.1,calm:.76,rush:.7,coeur:.75}},
 {nom:'Baudouin Double-Fond',mot:'Il lance tout ce qui roule',arme:'axe',look:tenue9('tonnelier','tonnelier','tonnelier','tonnelier','tonnelier','claire','forge'),manner:{gout:{revers:1.5},ruse:'tonneau',speed:1.1,hunt:true,barrel:.4,rush:.5,coeur:.4}},
 {nom:'Le Chevalier d\u2019Ivoire',mot:'Pas une tache sur sa cape. Pour l\u2019instant',arme:'sword',look:tenue9('neige','bec','ailes','hermine','ecu','rosee','croix'),manner:{gout:{plongeant:1.5},ruse:'riposte',guard:1.3,calm:1,rush:.6,coeur:.55}},
 {nom:'Gisèle Casse-Noix',mot:'Elle vise toujours la tête',arme:'hammer',look:tenue9('email','droit','couronne','echiquier','ecu','obsidienne','rempart'),manner:{ruse:'enfonce',speed:.94,calm:1.15,coeur:.8,gout:{plongeant:3.4}}},
 {nom:'Thierry des Brumes',mot:'Il regarde beaucoup, il frappe juste',arme:'sword',look:tenue9('argent','barbute','blanc','givre','rayon','mer','croix'),manner:{gout:{revers:1.7,plongeant:1.3},ruse:'patience',guard:1.25,calm:1.1,rush:.4,wit:.95,coeur:.45}},
 {nom:'Le Corbeau bleu',mot:'Il tourne avant de fondre sur toi',arme:'axe',look:tenue9('noir','noir','flamme','nuit','noir','obsidienne','renard'),manner:{gout:{appuye:1.6,fauche:1.4},ruse:'perchoir',speed:1.18,rush:.9,coeur:.3}},
 {nom:'Aude Tout-Droit',mot:'Elle n\u2019a jamais reculé',arme:'spear',look:tenue9('or','droit','flamme','tournoi','ecu','braise','rempart'),manner:{gout:{appuye:1.8},ruse:'charges',speed:1.06,calm:.9,rush:.8,coeur:1}}]
const passantLibre=()=>panoplies.on&&bot&&!wire&&!tour&&!school&&!(typeof gala==='object'&&gala.playing)&&(!foeLook||!!foeLook.passant)
const signeTirage13=()=>[panoplies.dernier,panoplies.vus.length,!!purse.duels].join('|')
panoplies.prevoir=()=>{if(!passantLibre()||foeLook&&panoplies.garde)return foeLook?.passant||null;const p=panoplies.suivant;return p&&p.signe===signeTirage13()?p.r:(panoplies.suivant={signe:signeTirage13(),r:tirerPassant13()}).r}
function choisirPassant(){
 if(!passantLibre()){if(foeLook?.passant){foeLook=null;manner=null}return}
 if(foeLook&&panoplies.garde)return
 const q=panoplies.suivant,r=q&&q.signe===signeTirage13()?q.r:tirerPassant13();panoplies.suivant=null
 panoplies.dernier=r.nom;panoplies.garde=true;foeLook=r.look?{name:r.nom,look:{...starter,...r.look},passant:r}:{name:r.nom,look:null,passant:r}
}
function tirerPassant13(){
 const vieux=passants.find(r=>r.nom===panoplies.dernier),pareil=r=>r===vieux||!!vieux&&((r.arme||'sword')===(vieux.arme||'sword')||!!r.manner?.ruse&&r.manner.ruse===vieux.manner?.ruse)
 const reste=passants.filter(r=>!pareil(r)),neufs=reste.filter(r=>!panoplies.vus.includes(r.nom))
 const de=neufs.length&&Math.random()<.75?neufs:reste;return purse.duels?de[Math.floor(Math.random()*de.length)]:passants[0]
}
const maniere=()=>{const m=foeLook?.passant?.manner;return m?{...m,learns:skill>=.6}:null}
{const refaire=reset;reset=()=>{choisirPassant();if(foeLook?.passant)manner=maniere();refaire()}
 el('#reset',o=>o.onclick=()=>reset())}
listeners.push((name,e)=>{
 if(name==='round'&&foeLook?.passant){const r=foeLook.passant;manner=maniere();if(r.arme&&b.gear&&b.outfit==='armure')equip(b,r.arme);if(!r.look)undress(b)}
 if(name==='end'&&foeLook?.passant&&!wire){panoplies.garde=!e.win;el('#again',o=>o.textContent=e.win?'Rival suivant':'Revanche')}
 if(name==='round'&&!wire&&!tour)el('#again',o=>{if(['Rival suivant','Revanche'].includes(o.textContent))o.textContent='Rejouer'})
})
{const avant=bonus;bonus=e=>{const l=avant(e),r=foeLook?.passant;if(e.win&&r&&!wire&&!panoplies.vus.includes(r.nom)){panoplies.vus.push(r.nom);keep.set('rivaux',panoplies.vus);l.push(['Nouveau rival vaincu',15])}return l}}
//@@ halte.js
'use strict'
const halte={bancs,haut:.05}
{
 const marcher=gait,anime=animate
 gait=function(p,d,X,Z,height,flop){
  if(!p.siege||p.corps?.jambe){marcher(p,d,X,Z,height,flop);return}
  const k=p.siege;p.pelvis=mix(p.pelvis,0,.2)
  for(const l of p.legs){const {leg,thigh,shin,knee,foot,f}=l,b=.055*sin(t*1.7+f*.9)*k;leg.rotation.y=0;leg.position.set(f*mix(.222,.19,k),0,0)
   const hip=V(p.body.position.x*.66,height+.025,p.body.position.z*.72),ank=V(f*.03,.151+(.19+.05*abs(b)*8)*k,-(.33+b)*k),axis=ank.clone().sub(hip),bend=V(0,.4*k,-1).projectOnPlane(axis.clone().normalize()).normalize(),mid=hip.clone().lerp(ank,.5).addScaledVector(bend,Math.sqrt(max(.002,.34**2-axis.lengthSq()/4)))
   knee.position.copy(mid);l.b.knee.position.copy(mid);foot.position.copy(ank);foot.rotation.set((-.12+b*2.4)*k,-.1*f,0)
   jamber13(p,l,hip,mid,ank,bend)
   l.px=null;l.swing=null}
 }
 const rond=oui=>{const o=a.rond11??=a.shadow?.children?.find(o=>o.geometry?.type==='RingGeometry')||{};o.visible=oui}
 animate=function(p,d){anime(p,d);if(p===a){const c=p.siege>.4&&pastime?.kind==='banc';if(c!==!!p.sansRond){p.sansRond=c;rond(!c)}
   const m=p.cape,k=pastime?.dedans?p.siege||0:0;if(m&&k!==(m.rentre||0)){if(!m.rentre)m.fond=m.position.z;m.rentre=k;m.scale.set(1,1-.38*k,1-.55*k);m.position.z=m.fond-.05*k}}if(p.siege){p.rig.position.y+=((p.assise29??sieges.haut)-sieges.haut-halte.haut)*p.siege;p.body.rotation.x+=.07*p.siege}}
}
const auBanc=([x,z,c],u,w)=>[x+u*cos(c)-w*sin(c),z-u*sin(c)-w*cos(c)]
const occupe=(q,u)=>{const [x,z]=auBanc(q,u,.06);return folk.find(n=>!n.absent&&(n.assis||n.glisse)&&hypot(n.x-x,n.z-z)<sieges.ecart)}
const boutLibre=q=>{const u=(here.x-q[0])*cos(q[2])-(here.z-q[1])*sin(q[2])<0?-.46:.46;return (q.seul?[0]:[u,-u]).find(u=>!occupe(q,u))}
function asseoir(q){
 hush();goal=null;if(a.ride)dismount(a,true)
 const u=boutLibre(q)??0,voisin=q.seul?null:occupe(q,-u)
 pastime={kind:'banc',label:'Se lever',time:0,leve:0,de:[here.x,here.z],assis:auBanc(q,u,.06),debout:auBanc(q,u,.98),h:gateAngle+q[2],
  step(d){
   if(!this.leve){this.time+=d;if(this.time>.7&&controls().strength>.3)this.leve=.001}else this.leve+=d
   const k=this.leve?1-ease(this.leve/.5):ease((this.time-.12)/.5),p=this.leve?this.debout:this.de,x=mix(p[0],this.assis[0],k),z=mix(p[1],this.assis[1],k),w=toWorld(x,z)
   a.x=w.x;a.z=w.z;here={x,z};a.floor=ground(x,z);a.v=0;a.siege=k;a.h+=angleDiff(this.h,a.h)*min(1,d*9)
   if(!this.leve&&this.time-d<.6&&this.time>=.6){foley(260,150,.12,.16);say(voisin?'Tu t\u2019assieds près de '+voisin.name:q.arbre?tilleul.mot():'Tu souffles un moment',q.arbre?3.4:1.8)}
   if(this.leve>=.5)this.end()
  },
  key(){if(!this.leve)this.leve=.001},end(){a.siege=0;pastime=null;hudKey='';for(const l of a.legs){l.px=null;l.swing=null}}}
 hudKey=''
}
{
 const chercher=findAction
 findAction=()=>{chercher();if(talkTo&&!talkTo.assis||nearShop||nearDoor||guestNear||pastime||roomNow||a.ride||typeof passe!=='undefined'&&passe)return
  const q=halte.bancs.map(b=>{const u=boutLibre(b);return [u===undefined?9:hypot(...auBanc(b,u,.75).map((v,i)=>v-[here.x,here.z][i])),b]}).filter(o=>o[0]<(talkTo?.55:1.05)).sort((x,y)=>x[0]-y[0])[0];if(q)talkTo=null;if(q)nearDoor={id:'banc',name:'S\u2019asseoir',x:q[1][0],z:q[1][1],open(){asseoir(q[1])}}}
 listeners.push(name=>{if(name==='round'||name==='town'){a.siege=0;a.assise29=undefined}if(name==='draw'&&pastime?.kind==='banc')el('#leavePlay',o=>o.hidden=true)})
}
//@@ appuis.js
'use strict'
const appuis={on:true,vif:19,pas:5,tour:9}
{
 const axe9=V(),pli9=V(),mi9=V(),han9=V(),che9=V()
 function plier(p,l,tangage,lacet){
  axe9.copy(che9).sub(han9);const L=axe9.length();if(L>.655){che9.copy(han9).addScaledVector(axe9,.655/L);axe9.copy(che9).sub(han9)}
  const q=axe9.lengthSq();pli9.set(0,0,-1).addScaledVector(axe9,axe9.z/q);if(pli9.lengthSq()<1e-5)pli9.set(0,1,0);pli9.normalize();mi9.copy(han9).lerp(che9,.5).addScaledVector(pli9,sqrt(max(.002,.34**2-q/4)))
  l.knee.position.copy(mi9);l.b.knee.position.copy(mi9);l.foot.position.copy(che9);l.foot.rotation.set(tangage,lacet,0)
  jamber13(p,l,han9,mi9,che9,pli9)
  if(l.perdu){l.cap.position.copy(mi9);l.cap.quaternion.copy(l.thigh.quaternion)}
 }
 const reste=(p,r)=>{if(r.bond?.T&&r.time<r.bond.T)return r.bond.T-r.time;let T=.4;for(let i=0;i<3;i++){const D=r.vy*r.vy+35*(r.y-level(p.x+r.vx*T,p.z+r.vz*T));T=D>0?(r.vy+sqrt(D))/17.5:.02}return clamp(T,.01,3)}
 const poses={elan:[[.36,-.24,0,-.1],[.17,.32,0,-.62]],groupe:[[.41,-.2,.01,-.12],[.36,.03,.01,-.42]],recu:[[.2,-.19,.02,.16],[.165,.05,.02,.02]],pend:[[.2,.02,-.07,-.5],[.13,.07,-.07,-.62]],traine:[[.24,.17,-.06,-.72],[.17,.27,-.06,-.9]],brace:[[.32,-.2,-.03,.12],[.27,-.12,-.03,.1]],pique:[[.33,.34,0,-1.05],[.26,.4,0,-1.2]]}
 const melange=(k,...W)=>{const o=[0,0,0,0];for(const [n,w] of W)for(let i=0;i<4;i++)o[i]+=poses[n][k][i]*w;return o}
 const corps6=fight.corps;fight.corps=(p,d)=>{
  const o=corps6?.(p,d)||null,vol=!!p.air;if(p.vol8&&!vol)p.atterri9=t;p.vol8=vol
  const reste9=appuis.on&&p.k==='leap'&&!vol?sin(PI*p.u)*(1-ease((t-(p.atterri9??-9))/.085)):0;p.amorti9=.2*reste9;if(!reste9)return o
  const q=o||{px:0,py:0,pz:0,rx:0,ry:0,rz:0,tx:0,ty:0,tz:0};q.py+=.2*reste9;q.rx+=.3*reste9;return q
 }
 const marche=gait
 gait=function(p,d,X,Z,height,flop){
  const r=p.air,k=p.k,vol=appuis.on&&!p.ride&&!p.siege&&k!=='fall'&&(r&&(r.leap||r.but)||k==='cable'||k==='plonge')
  if(!vol){
   p.vol9=null;const q=p.tuck;if(appuis.on){p.tuck=0;const v=hypot(X,Z)/d*(1-flop);if(v>1.2)for(const l of p.legs){const s=l.swing,D=clamp(.5/v,.087,.237);if(s&&s.duration>D){s.time*=D/s.duration;s.duration=D}}}
   marche(p,d,X,Z,height+(p.amorti9||0),flop);p.tuck=q;return}
  let e=p.vol9;if(!e){const [A,B]=p.legs;e=p.vol9={mene:(p.corps?.jambe||0)===A.f?B.f:(p.corps?.jambe||0)===B.f?A.f:A.foot.position.z<=B.foot.position.z?A.f:B.f,L:p.legs.map(l=>[l.foot.position.x,l.foot.position.y,l.foot.position.z,l.foot.rotation.x,l.foot.rotation.y])}}
  p.pelvis*=Math.exp(-d*14);p.bond=0;const h9=p.h+p.pelvis,cs=cos(h9),sn=sin(h9),fin=1-Math.exp(-d*appuis.vif)
  let W
  if(k==='cable'){const c=r?.cable,part=c?(c.u1-r.u)*c.L/max(1,r.v):1,recu=ease((.34-part)/.2),tire=clamp(-(r?.ang||0)/.4);W=[['pend',(1-recu)*(1-tire)],['traine',(1-recu)*tire],['brace',recu]]}
  else if(k==='plonge'){const w=r?ease((r.time-r.t0)/.12):ease((p.u-.3)/.2);W=[['groupe',1-w],['pique',w]]}
  else{const T=reste(p,r),u=r.time/(r.time+T),a9=1-ease((u-.08)/.3),c9=ease((.24-T)/.17);W=[['elan',a9*(1-c9)],['groupe',(1-a9)*(1-c9)],['recu',c9]]}
  p.legs.forEach((l,i)=>{
   const f=l.f,S=e.L[i],o=melange(f===e.mene?0:1,...W),b=k==='cable'?.035*sin(t*3.7+f*1.1):0
   const but=[f*(.03+o[2]),o[0],o[1]+b,o[3]+b*2,-.08*f],D9=but.map((v,j)=>(v-S[j])*fin),L9=hypot(D9[0],D9[1],D9[2]),k9=min(1,appuis.pas*d/(L9||1)),m9=appuis.tour*d;for(let j=0;j<5;j++)S[j]+=j<3?D9[j]*k9:clamp(D9[j],-m9,m9)
   l.leg.rotation.y=p.pelvis;l.leg.position.set(cos(p.pelvis)*f*.222,0,-sin(p.pelvis)*f*.222)
   han9.set(p.body.position.x*.66,height+.025,p.body.position.z*.72);che9.set(S[0],S[1],S[2])
   if(l.f===(p.corps?.jambe||0))che9.set(f*.02,.4,l.bande?.2:-.17)
   plier(p,l,S[3],S[4])
   const x=l.foot.position.x+f*.222,z=l.foot.position.z;l.px=p.x+cs*x+sn*z;l.pz=p.z-sn*x+cs*z;l.heading=h9;l.swing=null})
  p.lastLeg=0;p.lastStep=t
 }
}
//@@
