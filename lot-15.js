// Les Heaumes : 35 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ trousseau.js
'use strict'
const refaites15=new Set(['pont2','gradins']),refaite15=r=>!!r&&refaites15.has(r.k==='chez'?r.foyer:r.k)
const peau15=(w,d,e,creux=.16,carre=5)=>{const f=(a,b)=>{const q=hypot(a,b),h=(max(0,1-abs(a)**carre)*max(0,1-abs(b)**carre))**.42,r=.020*sin(atan2(b,a)*4)**2*q*q*(1-q*.5);return [a*w/2*(1-.05*(1-b*b)),e*.42+e*.58*h*(1-creux*Math.exp(-(a*a+b*b)*3.2))+r*e,b*d/2*(1-.05*(1-a*a))]};return (a,b)=>{const h=.02,p=f(a,b);return {p,n:v13.un(v13.croix(v13.moins(f(a,b+h),f(a,b-h)),v13.moins(f(a+h,b),f(a-h,b))))}}}
const plat15=(x,y,z,s,ry=0)=>{const c=cos(ry),q=sin(ry);return (a,b)=>({p:[x+(c*a+q*b)*s,y,z+(-q*a+c*b)*s],n:[0,1,0]})}
const mur15=(x,y,z,s)=>(a,b)=>({p:[x+a*s,y+b*s,z],n:[0,0,-1]})
let brode15=g9.etoffe
const marque15=(l,fn)=>{const a=brode15;brode15=l;try{fn()}finally{brode15=a}}
const tache15=(M,L,p,c,{l=brode15,k=1,o=null,dz=.0028}={})=>{const n=L.length,q=o||[L.reduce((s,v)=>s+v[0],0)/n,L.reduce((s,v)=>s+v[1],0)/n],m=M.n,v=(a,b,k)=>{const {p:P,n:N}=p(a,b);M.vert(...v13.plus(P,N,dz),...N,a*.2,b*.2,l,0,0,k)};M.color(c);v(q[0],q[1],k*1.08);for(const [a,b] of L)v(a,b,k*.92);for(let i=0;i<n;i++)facette13(M,m,m+1+i,m+1+(i+1)%n)}
const fil15=(M,L,p,w,c,{l=brode15,o=0,dz=.0034}={})=>{const R9=L.map(q=>p(q[0],q[1]));galon13(M,R9.map(r=>r.p),w,R9.map(r=>r.n),c,l,{o,dz})}
const tour15=(n,r,x=0,y=0,h=0)=>Array.from({length:n+1},(_,i)=>[x+sin(h+i*tau/n)*r,y+cos(h+i*tau/n)*r])
const ourlet15=(M,p,r,w,c,o=0,n=4)=>{const L=[],K=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let i=0;i<4;i++)for(let j=0;j<n;j++)L.push([mix(K[i][0],K[(i+1)%4][0],j/n)*r,mix(K[i][1],K[(i+1)%4][1],j/n)*r]);L.push(L[0]);fil15(M,L,p,w,c,{o})}
const folle15=(M,p,x,y,h,L,W,c)=>{const s=sin(h),k=cos(h),q=(u,v)=>[x+s*u+k*v,y+k*u-s*v];tache15(M,[q(0,0),q(L*.45,W),q(L,0),q(L*.45,-W)],p,c)}
const motifs15={
 rose(M,p,c,c2,s=1){for(const h of [.55,2.65,4.72]){folle15(M,p,sin(h)*.46*s,cos(h)*.46*s,h+.35,.36*s,.10*s,0x5f8a4a);folle15(M,p,sin(h)*.46*s,cos(h)*.46*s,h-.45,.30*s,.09*s,0x79a35c)}for(let i=0;i<6;i++){const h=i*tau/6,q=(u,r)=>[sin(h+u)*r*s,cos(h+u)*r*s];tache15(M,[q(0,.08),q(-.46,.32),q(-.34,.54),q(0,.60),q(.34,.54),q(.46,.32)],p,i%2?c:mixColor(c,0xffffff,.22),{dz:.0036})}tache15(M,rond13(0,0,.17*s,8),p,c2,{dz:.0050})},
 etoile(M,p,c,c2,s=1){for(const [P,q] of etoile13(.70*s,c,mixColor(c,0,.28),{n:8,r2:.42}))tache15(M,P,p,q,{o:P[0]});tache15(M,rond13(0,0,.13*s,7),p,c2,{dz:.0045});for(let i=0;i<8;i++){const h=(i+.5)*tau/8;tache15(M,rond13(sin(h)*.62*s,cos(h)*.62*s,.055*s,5),p,c2)}},
 coeur(M,p,c,c2,s=1){const L=Array.from({length:14},(_,i)=>{const h=i*tau/14;return [sin(h)**3*.52*s,(.45*cos(h)-.18*cos(2*h)-.07*cos(3*h)-.03*cos(4*h)+.02)*s]});tache15(M,L,p,c,{o:[0,.06*s]});for(const q of [-1,1]){folle15(M,p,q*.10*s,-.50*s,q*1.15,.46*s,.09*s,0x5f8a4a);folle15(M,p,q*.62*s,-.10*s,q*.35,.40*s,.08*s,0x79a35c)}tache15(M,rond13(0,.10*s,.10*s,6),p,c2,{dz:.0045})},
 pont(M,p,c,c2,s=1){const q=L=>L.map(([a,b])=>[a*s,b*s]),arc=[];for(let i=0;i<=8;i++){const h=-PI/2+PI*i/8;arc.push([sin(h)*.40*s,(cos(h)*.44-.32)*s])}fil15(M,arc,p,.030,c);tache15(M,q([[-.86,.12],[.86,.12],[.86,.26],[-.86,.26]]),p,c);for(const u of [-1,1]){tache15(M,q([[u*.52,-.34],[u*.80,-.34],[u*.80,.60],[u*.52,.60]]),p,c);tache15(M,q([[u*.45,.58],[u*.87,.58],[u*.66,.92]]),p,c2,{dz:.0038});tache15(M,q([[u*.61,.34],[u*.71,.34],[u*.71,.48],[u*.61,.48]]),p,0x2a2430,{dz:.0045})}for(const y of [-.52,-.70])fil15(M,Array.from({length:9},(_,i)=>[(-.80+i*.20)*s,(y+.05*(i%2))*s]),p,.012,c2)},
 clef(M,p,c,c2,s=1){fil15(M,tour15(10,.22*s,0,.46*s),p,.022,c);tache15(M,[[-.05*s,.26*s],[.05*s,.26*s],[.05*s,-.66*s],[-.05*s,-.66*s]],p,c);for(const y of [-.38,-.58])tache15(M,[[.05*s,(y-.06)*s],[.28*s,(y-.06)*s],[.28*s,(y+.06)*s],[.05*s,(y+.06)*s]],p,c);for(const u of [-1,1])for(const y of [-.30,.05])folle15(M,p,u*.14*s,y*s,u*1.0,.40*s,.09*s,c2)},
 oiseau(M,p,c,c2,s=1){tache15(M,Array.from({length:12},(_,i)=>{const h=i*tau/12;return [(sin(h)*.42-.02)*s,(cos(h)*.26-.06)*s]}),p,c);tache15(M,rond13(.34*s,.26*s,.19*s,9),p,c,{dz:.0034});tache15(M,[[-.36*s,.02*s],[-.82*s,.26*s],[-.78*s,-.02*s],[-.40*s,-.16*s]],p,mixColor(c,0,.22));tache15(M,[[.50*s,.32*s],[.72*s,.24*s],[.50*s,.18*s]],p,0xe8a23c);tache15(M,[[.18*s,.02*s],[-.10*s,.12*s],[-.42*s,-.04*s],[-.10*s,-.18*s]],p,c2,{dz:.0045});tache15(M,rond13(.39*s,.31*s,.035*s,5),p,0x1c1820,{dz:.0050});fil15(M,[[-.70,-.50],[-.30,-.40],[.20,-.48],[.70,-.40]].map(q=>q.map(v=>v*s)),p,.014,0x7a5a34);for(const [x,h] of [[-.45,.6],[.05,-.5],[.42,.5]])folle15(M,p,x*s,-.44*s,h,.28*s,.08*s,0x5f8a4a)},
 heaume(M,p,c,c2,s=1){const q=L=>L.map(([a,b])=>[a*s,b*s]);tache15(M,q([[-.38,-.50],[.38,-.50],[.46,.05],[.34,.36],[0,.48],[-.34,.36],[-.46,.05]]),p,c,{o:[0,0]});tache15(M,q([[-.32,-.02],[.32,-.02],[.32,.10],[-.32,.10]]),p,0x1c1820,{dz:.0042});tache15(M,q([[-.045,-.50],[.045,-.50],[.045,.46],[-.045,.46]]),p,c2,{dz:.0038});for(let i=0;i<4;i++)folle15(M,p,.02*s,.44*s,-.25-i*.42,(.62-.06*i)*s,.10*s,i%2?0xb8332c:0xd8503c)},
 raies(M,p,c,c2){for(const [a,q] of [[-.60,c],[-.30,c2],[0,c],[.30,c2],[.60,c]])fil15(M,Array.from({length:6},(_,i)=>[a,-.88+i*.352]),p,q===c?.040:.016,q)},
 lacis(M,p,c,c2){for(const s of [-1,1])for(const o of [-.8,0,.8])fil15(M,Array.from({length:7},(_,i)=>{const u=-.86+i*.2867;return [u,clamp(s*u+o,-.86,.86)]}).filter(([u,v])=>abs(v)<.86||abs(s*u+o)<.95),p,.009,c);for(const [x,y] of [[0,0],[.4,.4],[-.4,.4],[.4,-.4],[-.4,-.4],[.8,0],[-.8,0],[0,.8],[0,-.8]])if(max(abs(x),abs(y))<.7||x*y===0)tache15(M,rond13(x*.98,y*.98,.075,6),p,c2,{dz:.0045})}}
const coussin15=(M,x,y,z,w,d,e,c,{ry=0,rx=0,rz=0,motif=null,c2=0xf3e2b8,c3=0xd8a23c,passe=orvif13,gland=null,creux=.16,n=7,dessous=false,l=g9.velours,galon=true,s=.92,carre=2.5}={})=>{coussin13(M,x,y,z,w,d,e,c,{ry,rx,rz,l,passe,gland,creux,n,dessous,carre,coins4:gland!==null});if(!motif&&!galon)return;M.at(x,y,z,ry,()=>{const p=peau15(w,d,e,creux,carre);if(galon)ourlet15(M,p,.82,.010,c3);if(motif)motifs15[motif](M,p,c2,c3,s*.86)},{rx,rz})}
const souple15=(P,k=2)=>fil13(P,k).map(p=>[p[0],p[1]])
const miroir15=P=>[...P,...P.slice().reverse().filter(p=>abs(p[0])>1e-4).map(([x,y])=>[-x,y])]
const fut15=(M,x,y,z,P,c,n=9,l=g9.bois)=>M.lathe(x,y,z,P,c,l,n)
const pomme15=(M,x,y,z,r,c,l=g9.bois,n=8)=>M.lathe(x,y,z,[[r*.50,0],[r*.62,r*.22],[r*.46,r*.42],[r*.92,r*.86],[r,r*1.30],[r*.84,r*1.78],[r*.36,r*2.10],[0,r*2.16]],c,l,n)
function vantail15(M,w,h,arc,c,{n=5,fer=0x4a4652}={}){
 const R9=w/2+.02,H=x=>arc?h-R9+sqrt(max(0,R9*R9-(x-w/2)**2)):h,e=.030,X=w*.80,fleur=[[0,-.034],[X*.55,-.024],[X-.090,-.016],[X-.074,-.048],[X-.034,-.042],[X-.036,-.014],[X,0],[X-.036,.014],[X-.034,.042],[X-.074,.048],[X-.090,.016],[X*.55,.024],[0,.034]]
 for(let i=0;i<n;i++){const x0=w*i/n+(i?.0025:0),x1=w*(i+1)/n-(i<n-1?.0025:0),P=[[x0,.02],[x1,.02]];for(let j=0,m=arc?3:1;j<=m;j++){const x=mix(x1,x0,j/m);P.push([x,H(x)])}M.at(0,0,-e,0,()=>decoupe13(M,P,2*e,mixColor(c,i%2?0x1c0f0a:0xffe2b0,[.05,.12,.02,.09,.07][i%5]),{b:.007}))}
 for(const f of [0,1])M.at(f*w,0,0,f*PI,()=>M.at(0,0,-e-.009,0,()=>{const q=x=>f?w-x:x
  for(const y of [h*.19,h*.68]){decoupe13(M,fleur.map(([a,b])=>[q(a),y+b]),.009,fer,{l:g9.metal,b:.003,dos:false});for(const x of [.05,w*.22,w*.40,w*.57])clou13(M,[q(x),y,0],[0,0,-1],.012,fer,g9.metal,6)}
  const x=q(w-.115),y=h*.455;decoupe13(M,[[0,.085],[.030,.062],[.026,-.050],[0,-.078],[-.026,-.050],[-.030,.062]].map(([a,b])=>[x+a,y+b]),.008,0xb8862f,{l:g9.metal,b:.003,dos:false});M.ball(x,y+.030,-.012,.015,.015,.014,0xd9a441,g9.metal,8);ring3(M,x,y-.022,-.016,.046,.0065,0xd9a441,g9.metal,14,{rx:PI/2})}))
}
const listel15=(M,x,y,z,L,h,d,c,{k=1,l=g9.bois,bouts=true}={})=>{const P=[[0,0],[d*.35,0],[d*.50,h*.22],[d*.95,h*.46],[d,h*.62],[d*.86,h*.80],[d*.86,h],[0,h]],X=L/2;for(let i=0;i<P.length-1;i++){const [a,b]=P[i],[e,f]=P[i+1],D=hypot(e-a,f-b);if(D<1e-4)continue;face13(M,[[x-X,y+b,z-a],[x+X,y+b,z-a],[x+X,y+f,z-e],[x-X,y+f,z-e]],[0,-(e-a)/D,-(f-b)/D],[[-X,-D/2],[X,-D/2],[X,D/2],[-X,D/2]],c,l,{mes:[X,D/2],k})}if(bouts)for(const s of [-1,1]){M.color(c);const m=M.n;for(const [a,b] of P)M.vert(x+s*X,y+b,z-a,s,0,0,a,b,l,0,0,.86*k);for(let i=1;i<P.length-1;i++)facette13(M,m,m+i,m+i+1)}}
function banc15(M,{w=1.72,h=1.42,bois=noyer13,clair=chene13,galette=0x1f3f7a,coussins=[[0x1f3f7a,'pont'],[0xd8a23c,'clef'],[0x1f3f7a,'pont']],fond=.62,dos=true}={}){
 const X=w/2-.045,F=fond/2,P=[[-F,0],[-F*.62,0],...souple15([[-F*.52,.035],[0,.080],[F*.52,.035]],3),[F*.62,0],[F,0],...souple15([[F*1.02,.10],[F*.90,.26],[F*.96,.44],[F*1.04,.58],[F*1.03,.68],[F*.84,.735],[F*.52,.715],[F*.12,.735],[-F*.22,.82],[-F*.40,.98],[-F*.46,h*.82],[-F*.60,h*.95],[-F*.84,h],[-F,h*.965]],2)]
 for(const s of [-1,1]){M.at(s*X-.035,0,0,PI/2,()=>decoupe13(M,P,.070,bois,{b:.007}));for(const u of [-1,1])M.at(s*X+u*.0362,.44,-.02,0,()=>M.at(0,0,0,-u*PI/2,()=>incruste13(M,etoile13(.085,poirier13,loupe13,{n:8,r2:.40}),(a,b)=>[a,b,0],[0,0,-1])));clou13(M,[s*X,.655,-F*1.045],[0,0,-1],.020,or13b,g9.metal,8)}
 const L=2*X-.07,n=max(2,Math.round(L/.52)),b=L/n
 M.box(0,.235,.02,L,.36,fond-.12,mixColor(bois,0,.30),g9.bois,{skip:'tuf'});for(let i=0;i<n;i++)panneau13(M,-L/2+b*(i+.5),.245,-fond/2+.055,b,.33,{c:bois,c2:clair,b:.045,chevilles:false});listel15(M,0,.050,-fond/2+.060,L,.050,.022,mixColor(bois,0,.16));listel15(M,0,.396,-fond/2+.058,L,.022,.018,bois)
 plateau13(M,rect13(L,fond+.02),.418,.036,clair,{lt:g9.planche})
 const zd=fond/2-.055,Y0=.47,Y1=h-.20,m=max(3,Math.round(L/.42)),e=L/m;M.at(0,0,zd,0,()=>{for(let i=0;i<m;i++){const x=-L/2+e*(i+.5);panneau13(M,x,(Y0+Y1)/2,0,e,Y1-Y0,{c:bois,c2:clair,b:.040,chevilles:false});const p=mur15(x,Y1-.19,.0008,.105);marque15(g9.bois,()=>motifs15[i%2?'clef':'etoile'](M,p,poirier13,loupe13,.9))}
  frise12(M,0,Y1+.045,-.004,L,.075,orn9.entrelacs,clair,g9.bois);listel15(M,0,Y1+.085,0,L,.030,.034,bois,{bouts:false});listel15(M,0,Y1-.004,0,L,.014,.012,bois,{bouts:false})
  if(dos){M.at(0,0,.052,PI,()=>{for(let i=0;i<m;i++)panneau13(M,-L/2+e*(i+.5),(Y0+Y1)/2-.02,0,e,Y1-Y0+.04,{c:bois,c2:mixColor(clair,bois,.4),b:.050,chevilles:false});M.box(0,Y1+.065,0,L,.13,.002,bois,g9.bois,{skip:'lrtub'})})}
  M.at(0,Y1+.110,-.016,0,()=>decoupe13(M,miroir15([[0,.150],...souple15([[.10,.138],[.17,.086],[.30,.070],[L*.36,.052],[L/2-.03,.070],[L/2+.02,.046]],2),[L/2+.02,0]]).reverse(),.064,bois,{b:.007}));coquille13(M,0,Y1+.150,-.020,.074,{c:poirier13,l:g9.bois,n:7});for(const s of [-1,1])volute13(M,s*.155,Y1+.150,-.018,.026,{c:poirier13,l:g9.bois,e:.007,sens:-s,n:8,q:4})})
 if(galette!==null)coussin13(M,0,.452,-.030,L-.03,fond-.12,.078,galette,{creux:.05,n:7,coins:.02})
 coussins.forEach(([c,motif,c2,c3],i)=>{const k=coussins.length,x=(i-(k-1)/2)*min(.50,(L-.44)/max(1,k-1)),r=[.10,-.07,.05,-.12][i%4];coussin15(M,x,.51+.180,zd-.020-.012*(i%2),.41,.41,.215,c,{rx:-PI/2+.27,rz:r,motif,c2:c2??0xf3e2b8,c3:c3??0xe0b04c,creux:.10,dessous:true})})}
const treteau15=(M,x,h,d,bois,clair)=>{const D=d*.40;M.at(x-.027,0,0,PI/2,()=>decoupe13(M,miroir15([[0,.085],[.10,.085],...souple15([[.125,.13],[.085,.20],[.050,.27],[.075,.33],[.135,.40],[.150,.47],[.105,.54],[.090,h-.115],[.150,h-.085]],2),[.150,h-.07],[0,h-.07]]).filter((p,i,L)=>!i||p[0]!==L[i-1][0]||p[1]!==L[i-1][1]).reverse(),.054,clair,{b:.007}))
 M.at(x-.045,0,0,PI/2,()=>decoupe13(M,miroir15([[0,.030],[D*.55,.030],[D*.70,0],...souple15([[D+.02,0],[D+.05,.028],[D+.035,.062],[D*.80,.080],[D*.45,.100]],2),[0,.105]]).reverse(),.090,bois,{b:.007}))
 pave13(M,x,h-.045,0,.10,.075,d*.80,bois);for(const s of [-1,1])clou13(M,[x+s*.029,h*.52,0],[s,0,0],.026,poirier13,g9.bois,8)}
function chemin15(M,{w=1.8,y=.785,l=.36,L9=.20,c=0x7a2430,c2=0xe0b04c,motif='losange'}={}){
 const T9=w+2*L9,X=w/2+.012,S=u=>(u-.5)*T9,f=(u,v)=>{const s=S(u),a=abs(s),q=Math.sign(s),b=(v-.5)*l;if(a<X-.02)return [s,y+.004,b];const t9=clamp((a-X+.02)/.04),d=max(0,a-X);return [q*(X-.012+.016*t9+.010*sin(b*26+q)*clamp(d/.16)),y+.004-max(0,a-X+.012)*(t9>.99?1:t9*.7),b*(1+.05*clamp(d/L9))]}
 nappe13(M,22,4,f,c,g9.etoffe,{vers:[0,1,0],uv:[T9,l],k:(u,v)=>(abs(S(u))>X?.90+.12*sin((v-.5)*l*26+1):1)})
 const p=(a,b)=>{const u=.5+a/2,v=.5+b/2,P=f(u,v),n=abs(S(u))>X?[Math.sign(a),.12,0]:[0,1,0];return {p:P,n:v13.un(n)}},M9=22,bord=b=>Array.from({length:M9+1},(_,i)=>[i/M9*2-1,b])
 for(const b of [-.84,.84])fil15(M,bord(b),p,.013,c2,{dz:.0022});for(let i=0;i<9;i++){const a=(i-4)*.205,s=.075;if(motif==='losange'){tache15(M,[[a-s,0],[a,-.42],[a+s,0],[a,.42]],p,i%2?c2:0xf3e2b8,{dz:.0020});tache15(M,[[a-s*.45,0],[a,-.19],[a+s*.45,0],[a,.19]],p,i%2?c:0x2a4a7c,{dz:.0034})}}
 for(const s of [-1,1])frange13(M,[[s*(X+.006),y-L9+.020,-l*.52],[s*(X+.006),y-L9+.020,l*.52]],.052,{c:c2,c2:0xf3e2b8,N:[s,0,0],pas:.020})}
function table15(M,{w=1.8,d=.9,h=.785,bois=noyer13,clair=chene13,dessus=0xa9743c,chemin=null}={}){
 const e=.052;plateau13(M,rect13(w-.17,d-.006),h-e+.001,e-.001,dessus,{lt:g9.planche,P:[[-.004,0],[0,.008],[0,e-.012],[-.005,e-.001]]});for(const s of [-1,1]){pave13(M,s*(w/2-.045),h-e/2,0,.090,e+.003,d,mixColor(dessus,bois,.30),g9.bois,{b:.009});for(const q of [-.30,0,.30])cheville13b15(M,s*(w/2-.045),h+.0016,q*d,.007,bois)}
 const X=w/2-.20,Z=d/2-.10;for(const s of [-1,1]){M.at(0,0,0,s>0?PI:0,()=>{pave13(M,0,h-e-.045,-Z,2*X+.10,.088,.028,bois,g9.bois,{skip:'t'});frise12(M,0,h-e-.046,-Z-.0146,2*X-.02,.052,orn9.feuilles,clair,g9.bois)});pave13(M,s*(X+.05),h-e-.045,0,.028,.088,2*Z,bois,g9.bois,{skip:'t'})}
 for(const s of [-1,1])treteau15(M,s*(w/2-.32),h-e,d,bois,clair);pave13(M,0,.300,0,w-.42,.092,.040,bois);for(const s of [-1,1]){pave13(M,s*(w/2-.235),.300,0,.026,.150,.060,clair,g9.bois,{rz:s*.08})}
 if(chemin)chemin15(M,{w,y:h,...chemin})}
const cheville13b15=(M,x,y,z,r,c)=>M.at(x,y,z,0,()=>cheville13(M,0,0,0,r,c),{rx:PI/2})
const pied15=(M,x,z,h,r,c,n=9)=>M.lathe(x,0,z,[[r*.62,0],[r*.86,.010],[r*.80,.040],[r*.50,.062],[r*.62,.085],[r*.78,h*.34],[r*.92,h*.46],[r*.60,h*.56],[r*.98,h*.62],[r*.98,h*.66],[r*.56,h*.70],[r*.70,h*.84],[r,h*.90],[r,h]],c,g9.bois,n)
function lit15(M,{w=1.05,l=1.95,tete=1.15,pied=.62,bois=noyer13,clair=chene13,motif='rose',...o}={}){
 const X=w/2,Z=l/2,poteau=(x,z,h)=>{M.lathe(x,0,z,[[.030,0],[.046,.030],[.030,.085],[.041,.24],[.030,.415],[.047,.450],[.029,.490],[.036,mix(.49,h,.55)],[.026,h-.045],[.043,h-.018],[.022,h]],bois,g9.bois,8);pomme15(M,x,h,z,.044,clair,g9.bois,7)}
 for(const s of [-1,1]){poteau(s*X,Z,tete);poteau(s*X,-Z,pied);pave13(M,s*(X-.004),.335,0,.040,.150,l-.06,bois,g9.bois)}
 const chevet=(z,H,bas,e)=>{const A=souple15([[0,H+.075],[w*.10,H+.060],[w*.20,H-.030],[w*.32,H-.075],[X-.030,H-.130]],2);M.at(0,0,z,0,()=>{decoupe13(M,miroir15([...A,[X-.030,bas],[0,bas]]),e,clair,{b:.006,cf:clair});galon13(M,[...A.slice().reverse().map(([x,y])=>[-x*.94,y-.040,-.001]),...A.slice(1).map(([x,y])=>[x*.94,y-.040,-.001])],.024,[0,0,-1],bois,g9.bois,{dz:.0016,o:orn9.corde})})}
 chevet(Z-.018,tete,.34,.036);chevet(-Z-.018,pied,.26,.036);marque15(g9.bois,()=>{motifs15[motif](M,mur15(0,tete-.185,Z-.0190,.135),poirier13,loupe13);motifs15[motif](M,mur15(0,pied-.135,-Z-.0190,.095),poirier13,loupe13)});literie15(M,{w,l,...o})}
function literie15(M,{w=1.05,l=1.95,C=[0x8a2a2a,0xe9d7b0,0xb8683c],c2=0xe0b04c,drap=0xf4ecdc,lisere=null,carres='fleurs',oreillers=1,defait=0,couette=.50}={}){
 const X=w/2,Z=l/2
 M.box(0,.395,0,w-.05,.21,l-.07,drap,g9.etoffe,{soft:.22,skip:'u'});nappe13(M,8,4,(u,v)=>{const a=(u-.5)*(w-.05),b=mix(Z-couette-.06,Z-.045,v);return [a,.503+.022*(1-(u*2-1)**4)+.006*sin(a*19+b*31)*sin(b*23),b]},drap,g9.etoffe,{k:(u,v)=>.90+.12*v})
 const W=X+.024,R9=.055,T9=W-R9+R9*PI/2+.175,z0=Z-couette,z1=-Z+.052,nz=max(5,Math.round((z0-z1)/.195)),nx=max(6,Math.round(2*T9/.190)),nap=(s,z,off=0)=>{const a=abs(s),g=s<0?-1:1,t9=(a-W+R9)/R9,pli=sin(z*17+g*1.3)*.5+sin(z*31+g)*.3;let p,n;if(t9<=0){p=[s,.560+.020*(1-(s/W)**2)+(defait?.034*sin(s*7+z*3)*sin(z*5+1):0),z];n=[s*.08,1,0]}else if(t9<PI/2){p=[g*(W-R9+R9*sin(t9)),.560-R9*(1-cos(t9)),z];n=[g*sin(t9),cos(t9),0]}else{const d=a-(W-R9)-R9*PI/2;p=[g*(W+.016*d/.175+.020*pli*d/.175),.560-R9-d*(1+.05*pli),z];n=[g,.10,0]}
  const f=clamp((z1+.10-z)/.10);if(f>0&&t9<PI/2)p[1]-=.085*f*f;return {p:v13.plus(p,v13.un(n),off),n:v13.un(n)}}
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const S=u=>((i+u)/nx*2-1)*T9,ZZ=v=>mix(z0,z1,(j+v)/nz),c=C[carres==='damier'?(i+j)%2:carres==='raies'?i%C.length:(i+j*2)%C.length],m=nap(S(.5),ZZ(.5)).n;nappe13(M,2,2,(u,v)=>nap(S(u),ZZ(v),.013*(sin(PI*u)*sin(PI*v))**.6).p,c,g9.etoffe,{vers:m,uv:[2*T9/nx,(z0-z1)/nz],k:(u,v)=>.72+.36*(sin(PI*u)*sin(PI*v))**.5})
  if(carres!=='raies'&&(i+j)%2===0){const P=(a,b)=>{const q=nap(S(.5+a*.5),ZZ(.5-b*.5),.0135);return q};if(carres==='fleurs'){for(let k=0;k<4;k++){const h=k*PI/2+PI/4;tache15(M,[[sin(h-.5)*.18,cos(h-.5)*.18],[sin(h-.42)*.52,cos(h-.42)*.52],[sin(h)*.64,cos(h)*.64],[sin(h+.42)*.52,cos(h+.42)*.52],[sin(h+.5)*.18,cos(h+.5)*.18]],P,c2,{dz:.0016})}tache15(M,rond13(0,0,.17,6),P,C[(i+j*2+1)%C.length],{dz:.0030})}else tache15(M,[[0,.48],[.48,0],[0,-.48],[-.48,0]],P,c2,{dz:.0016})}}
 for(const s of [-1,1])galon13(M,Array.from({length:nz*2+1},(_,i)=>nap(s*(T9-.010),mix(z0,z1,i/nz/2),.002).p),.022,[s,.1,0],c2,g9.etoffe,{o:orn9.corde})
 const zr=z=>mix(z0+.030,z0-.165,z),li=lisere??C[0];nappe13(M,18,4,(u,v)=>{const s=(u*2-1)*(T9-.03),r=v<.18?.030*sin(v/.18*PI/2):.030-.012*(v-.18);return nap(s,zr(v)+(v>.9?.006*sin(s*23):0),r-(v<.02?.018:0)).p},drap,g9.etoffe,{vers:[0,1,0],k:(u,v)=>.88+.16*sin(PI*min(1,v*1.4))})
 for(const [v,q,o] of [[.70,.012,0],[.86,.022,orn9.losanges]])galon13(M,Array.from({length:19},(_,i)=>nap((i/18*2-1)*(T9-.034),zr(v),.030-.012*(v-.18)+.0024).p),q,Array.from({length:19},(_,i)=>nap((i/18*2-1)*(T9-.034),zr(v)).n),li,g9.etoffe,{o})
 for(let i=0;i<oreillers;i++){const q=oreillers>1?(i-.5)*w*.44:.0,W9=oreillers>1?w*.44:w*.80;coussin13(M,q,.500,Z-.245,W9,.40,.185,0xfbf6ea,{l:g9.etoffe,passe:null,creux:.36,n:9,carre:2.6,coins:.09,rx:.16,ry:oreillers>1?(i?.05:-.06):.03,pli:2.2});M.at(q,.500,Z-.245,oreillers>1?(i?.05:-.06):.03,()=>{const p=peau15(W9,.40,.185,.36,2.6);ourlet15(M,p,.86,.010,li)},{rx:.16})}}
const tabouret15=(M,x,z,{h=.46,r=.185,c=chene13,p=noyer13,coussin=null,motif='etoile',ry=0}={})=>M.at(x,0,z,ry,()=>{M.lathe(0,0,0,[[r*.80,h-.048],[r*.98,h-.040],[r*1.04,h-.022],[r*1.02,h-.006],[r*.94,h],[r*.55,h-.010],[0,h-.013]],c,g9.bois,16);for(let i=0;i<3;i++){const a=i*tau/3+.4,s=sin(a),k=cos(a);M.strand([[s*r*.56,h-.040,k*r*.56],[s*r*.70,h*.72,k*r*.70],[s*r*.80,h*.52,k*r*.80],[s*r*.86,h*.44,k*r*.86],[s*r*1.05,h*.12,k*r*1.05],[s*r*1.12,0,k*r*1.12]],[.017,.021,.026,.017,.021,.014],p,g9.bois,7)}for(let i=0;i<3;i++){const a=i*tau/3+.4,b=a+tau/3;M.strand([[sin(a)*r*.88,h*.38,cos(a)*r*.88],[sin(b)*r*.88,h*.38,cos(b)*r*.88]],()=>.009,p,g9.bois,5)}if(coussin!==null)coussin15(M,0,h-.014,0,r*1.75,r*1.75,.075,coussin,{motif,creux:.12,n:6,ry:.3,dessous:true})})
function chaise15(M,{h=.47,w=.42,d=.40,H=1.02,c=chene13,p=noyer13,coussin=null,motif='rose',c2=0xf3e2b8}={}){
 const X=w/2-.02,Z=d/2-.02;for(const s of [-1,1]){pied15(M,s*X,-Z,h-.020,.024,p,8);M.lathe(s*X,0,Z,[[.014,0],[.022,.012],[.018,.10],[.024,h*.5],[.018,h*.62],[.024,h-.03],[.022,h+.05],[.017,h+.16],[.023,h+.30],[.018,H-.05],[.026,H-.03],[.012,H]],p,g9.bois,8);pomme15(M,s*X,H-.004,Z,.026,c)
  M.strand([[s*X,h*.30,-Z],[s*X,h*.30,Z]],()=>.010,p,g9.bois,5)}M.strand([[-X,h*.30,0],[X,h*.30,0]],()=>.010,p,g9.bois,5)
 for(const [q,z] of [[-1,-Z],[1,Z]])pave13(M,0,h-.045,z,2*X-.03,.048,.022,p,g9.bois);for(const s of [-1,1])pave13(M,s*X,h-.045,0,.022,.048,2*Z-.03,p,g9.bois)
 {const y=h-.016,b=.020,A=[[-X-.012,-Z-.012],[X+.012,-Z-.012],[X+.012,Z+.012],[-X-.012,Z+.012]];for(let i=0;i<4;i++){const [a,e]=[A[i],A[(i+1)%4]];for(let j=0;j<5;j++){const u=j/5,v=(j+1)/5,m=(q,k)=>[mix(q[0],0,k),y+b*sin(k*1.4)*.6-(j%2?.001:0),mix(q[1],0,k)];M.color(j%2?0xc9a35a:0xdab872);facette9(M,j<4?[m(a,u),m(e,u),m(e,v),m(a,v)]:[m(a,u),m(e,u),m(e,1)],[0,1,0],[[0,u],[1,u],[1,v],[0,v]].slice(0,j<4?4:3),g9.etoffe)}}}
 for(const [y,e] of [[h+.22,.070],[H-.115,.085]])M.at(0,y,Z-.010,0,()=>decoupe13(M,miroir15([...souple15([[0,e*.62],[X*.35,e*.48],[X*.75,e*.30],[X-.012,e*.36]],2),[X-.012,-e*.36],...souple15([[X*.75,-e*.30],[X*.35,-e*.44],[0,-e*.30]],2)]),.018,c,{b:.004}));marque15(g9.bois,()=>motifs15.coeur(M,mur15(0,H-.110,Z-.0110,.052),poirier13,loupe13))
 if(coussin!==null)coussin15(M,0,h-.008,-.005,w-.01,d-.01,.080,coussin,{motif,c2,creux:.14,n:6,dessous:true})}
function fauteuil15(M,{c=0x8a2a2a,bois=noyer13,c2=0xe0b04c,motif=null,plaid=null}={}){
 const v=g9.velours;for(const s of [-1,1]){galbe13(M,s*.335,-.300,.285,bois,{r:.036,n:7,a:s*.55});M.strand([[s*.315,.30,.290],[s*.325,.14,.330],[s*.335,0,.385]],[.030,.024,.017],bois,g9.bois,7)}
 M.at(0,0,-.342,0,()=>decoupe13(M,miroir15([[0,.345],[.345,.345],[.345,.255],...souple15([[.300,.235],[.190,.250],[.105,.215],[0,.190]],2)]),.030,bois,{b:.006}));coquille13(M,0,.262,-.346,.050,{c:poirier13,l:g9.bois,n:7});for(const s of [-1,1])pave13(M,s*.350,.295,0,.034,.095,.640,bois,g9.bois);pave13(M,0,.295,.318,.68,.095,.034,bois,g9.bois)
 M.box(0,.372,-.010,.665,.070,.625,c,v,{soft:.24});coussin13(M,0,.388,-.030,.640,.600,.150,c,{creux:.20,n:9,carre:3.2,coins:.03});if(motif)M.at(0,.388,-.030,0,()=>motifs15[motif](M,peau15(.64,.60,.15,.20,3.2),c2,0xf3e2b8,.62))
 const W=.315,H=.74,y0=.44,F=(u,q)=>{const a=(u*2-1),y=q*H*(1+.055*(1-a*a)*q),x=a*W*(1-.07*q);return {p:[x,y0+y,.215+.150*q-.045*a*a*(1-q*.4)],n:v13.un([a*.22,.18,-1])}};capiton13(M,(u,q)=>F(u,q),6,6,.050,c,{f:2,bouton:c2,rb:.0095});nappe13(M,6,4,(u,q)=>{const {p,n}=F(u,q);return v13.plus(p,n,-.050)},c,v,{vers:[0,0,1]})
 {const B=[];for(let i=0;i<=4;i++)B.push(F(0,i/4).p);for(let i=1;i<=8;i++)B.push(F(i/8,1).p);for(let i=3;i>=0;i--)B.push(F(1,i/4).p);membre13(M,B.map(p=>[p[0]*1.055,p[1]+.004,p[2]+.018]),.024,.032,bois,g9.bois,7,{p:2.6,S:[0,0,1],bouts:'ab'});clous13(M,B.map(p=>[p[0]*.985,p[1]-.012,p[2]-.004]),[0,.12,-1],{pas:.046,r:.0070})}
 const t9=F(.5,1).p;coquille13(M,0,t9[1]+.030,t9[2]+.002,.062,{c:poirier13,l:g9.bois,n:7});for(const s of [-1,1])volute13(M,s*.100,t9[1]+.026,t9[2]+.002,.024,{c:poirier13,l:g9.bois,e:.007,sens:-s,n:8,q:4})
 for(const s of [-1,1]){const A=courbe29([[s*.318,.735,.255],[s*.365,.715,.100],[s*.385,.690,-.120],[s*.372,.668,-.285]],4);membre13(M,A,u=>.024+.006*sin(PI*u),.020,bois,g9.bois,7,{p:2.8,S:[1,0,0],bouts:'b'});M.lathe(s*.370,.652,-.300,[[.012,-.030],[.034,-.026],[.038,0],[.034,.026],[.012,.030]],bois,g9.bois,10,{rz:PI/2});for(const u of [-1,1])clou13(M,[s*.370+u*.030,.652,-.300],[u,0,0],.012,or13b,g9.metal,7);M.strand(courbe29([[s*.368,.650,-.275],[s*.378,.540,-.215],[s*.352,.430,-.250],[s*.345,.335,-.290]],3),u=>.024-.004*sin(PI*u),bois,g9.bois,7)
  nappe13(M,6,4,(u,q)=>{const i=mix(.16,.72,u),P=long13(A,i).p,h=(q-.5)*PI*.92;return [P[0]+sin(h)*.040,P[1]+.014+cos(h)*.030*sin(PI*clamp(u*1.0,.06,.94))**.35,P[2]]},c,v,{vers:[0,1,0],k:(u,q)=>.80+.26*sin(PI*q)})}
 if(plaid)plaid15(M,plaid)}
const plaid15=(M,{c=0x3f5f7a,c2=0xe9d7b0,x=.10,w=.34,y=1.245,z=.355,av=.52,ar=.40}={})=>{const L9=av+ar,f=(u,v)=>{const s=v*L9-av,a=(u-.5)*w,o=.012*sin(a*34+v*3);if(s<-.05)return [x+a*(1+.10*(-s)),y+s*.985,z-.115+(s+.05)*.165-.010+o];if(s>.05)return [x+a*(1+.06*s),y-s,z+.055+o*.8];const h=s/.05*PI/2;return [x+a,y+.024+.012*cos(h),z-.030+.085*sin(h)*1.0]};nappe13(M,8,16,f,c,g9.etoffe,{vers:[0,.6,-1],dos:.004,cdos:mixColor(c,0,.2)});for(const u of [.12,.30,.70,.88]){const P=[],N=[];for(let i=0;i<=16;i++){const p=f(u,i/16),q=f(min(1,u+.03),i/16),r=f(u,min(1,i/16+.03)),o=f(u,max(0,i/16-.03)),n=v13.un(v13.croix(v13.moins(q,p),v13.moins(r,o))),s=i/16*L9-av;P.push(p);N.push(v13.dot(n,[0,.4,s<.02?-1:1])<0?n.map(v=>-v):n)}galon13(M,P,u<.2||u>.8?.026:.011,N,c2,g9.etoffe,{dz:.0024})}frange13(M,[f(0,0),f(.5,0),f(1,0)],.045,{c:c2,c2:c,N:[0,.1,-1],pas:.018,tete:0})}
const bougie15=(M,x,y,z,{h=.13,r=.016,pied='laiton',c=0xd9a441,n=1}={})=>{if(pied==='laiton'){M.lathe(x,y,z,[[.066,0],[.068,.006],[.058,.012],[.026,.018],[.014,.032],[.020,.046],[.012,.060],[.024,.070],[.046,.074],[.050,.082],[.030,.080],[.022,.100],[.019,.100]],c,g9.metal,12);M.strand(courbe29([[x+.052,y+.010,z],[x+.096,y+.016,z],[x+.098,y+.046,z],[x+.050,y+.014,z]],3),()=>.0048,c,g9.metal,5);return feu15(M,x,cire13(M,x,y+.088,z,h,r,n),z)}
 if(pied==='terre'){M.lathe(x,y,z,[[.050,0],[.070,.008],[.074,.024],[.064,.022],[.030,.012],[r,.012]],c,g9.email,12);return feu15(M,x,cire13(M,x,y+.012,z,h,r,n),z)}return feu15(M,x,cire13(M,x,y,z,h,r,n),z)}
function lustre15(M,x,y,z,{r=.55,n=6,bois=noyer13,fer=0x4a4652,haut=y+.9,bob=0xd9a441}={}){
 const F=[];M.lathe(x,y,z,[[r-.052,-.030],[r+.010,-.030],[r+.018,-.018],[r+.018,.018],[r+.010,.030],[r-.052,.030],[r-.058,0],[r-.052,-.030]],bois,g9.bois,28);for(const q of [-.017,.017])M.lathe(x,y+q,z,[[r+.019,-.006],[r+.024,0],[r+.019,.006]],fer,g9.metal,28);for(let i=0;i<16;i++){const a=(i+.5)*tau/16;clou13(M,[x+sin(a)*(r+.018),y,z+cos(a)*(r+.018)],[sin(a),0,cos(a)],.0085,bob,g9.metal,5)}
 for(let i=0;i<2;i++)pave13(M,x,y-.004*i,z,2*r-.07,.040,.050,bois,g9.bois,{ry:i*PI/2+PI/4});M.lathe(x,y,z,[[0,-.120],[.018,-.112],[.046,-.070],[.026,-.044],[.078,-.026],[.082,.020],[.040,.036],[.026,.090],[.034,.120],[.014,.150]],bois,g9.bois,12);M.lathe(x,y,z,[[.016,.146],[.024,.156],[.016,.168]],fer,g9.metal,9)
 const Y=min(haut-.10,y+.46);for(let i=0;i<4;i++){const a=i*PI/2,s=sin(a),k=cos(a);M.strand([[x+s*(r-.02),y+.028,z+k*(r-.02)],[x+s*r*.52,mix(y,Y,.44),z+k*r*.52],[x+s*.022,Y,z+k*.022]],()=>.0065,fer,g9.metal,5);M.ball(x+s*(r-.02),y+.036,z+k*(r-.02),.015,.015,.015,fer,g9.metal,6)}M.lathe(x,Y+.004,z,[[.026,-.010],[.034,0],[.026,.010],[.018,0],[.026,-.010]],fer,g9.metal,12);if(haut-Y>.06)chaine9b(M,x,Y+.01,haut,z,fer,.030)
 for(let i=0;i<n;i++){const a=(i+.5)*tau/n,X=x+sin(a)*(r-.022),Z=z+cos(a)*(r-.022);M.lathe(X,y,Z,[[.014,.028],[.012,.040],[.034,.050],[.048,.060],[.044,.064],[.022,.058],[.022,.074],[.019,.074]],bob,g9.metal,7);F.push(feu15(M,X,cire13(M,X,y+.062,Z,.088+.022*((i*5)%3),.0185,i+1),Z))}return F}
function lanterne15(M,x,y,z,{s=1,c=0x3a3640,ry=0,vitre=0xe8a24a,laiton=0xc98f3c}={}){let f=null;M.at(x,y,z,ry,()=>{M.lathe(0,0,0,[[.088,0],[.092,.010],[.080,.022],[.074,.026],[0,.026]],c,g9.metal,8,{from:PI/8});for(let i=0;i<4;i++){const a=i*PI/2+PI/4,X=sin(a)*.074,Z=cos(a)*.074;M.strand([[X,.022,Z],[X,.214,Z]],()=>.0068,c,g9.metal,5)}for(let i=0;i<4;i++)M.at(0,0,0,i*PI/2,()=>{face13(M,[[-.050,.030,-.0505],[.050,.030,-.0505],[.050,.206,-.0505],[-.050,.206,-.0505]],[0,0,-1],[[-.05,-.09],[.05,-.09],[.05,.09],[-.05,.09]],vitre,g9.lueur,{k:[.62,.62,.30,.30]});M.strand([[-.050,.118,-.054],[.050,.118,-.054]],()=>.0032,c,g9.metal,4)})
  M.lathe(0,.206,0,[[.094,0],[.098,.010],[.070,.040],[.036,.072],[.030,.094],[.040,.104],[.022,.126],[0,.132]],laiton,g9.metal,8,{from:PI/8});M.lathe(0,.362,0,[[.026,0],[.031,-.0045],[.036,0],[.031,.0045],[.026,0]],c,g9.metal,10,{rx:PI/2});M.lathe(0,.026,0,[[.026,0],[.024,.014],[.020,.060],[.012,.064],[0,.062]],0xf6e6c4,g9.corne,8);f=feu15(M,0,.092,0,.8)},{s});return f}
const feux15=(g,F,h=.050)=>{if(F.length)flammes12(g,F,h)}
const anneau15=(M,r0,r1,y,c,n=36,l=g9.etoffe,o=0)=>{if(!o)return M.lathe(0,0,0,[[r0,y],[r1,y]],c,l,n);const R9=(r0+r1)/2,w=abs(r0-r1),P=Array.from({length:n+1},(_,i)=>[sin(i*tau/n)*R9,y,cos(i*tau/n)*R9]);galon13(M,P,w,[0,1,0],c,l,{o,ferme:true})}
function rond15(M,x,z,r,{fond=0x7a2430,bord=0x24365f,fil=0xe0b04c,clair=0xf0dfb8,motif='rose',ronde='coeur',n=9,y=0,ry=0}={}){M.at(x,y,z,ry,()=>{
 M.lathe(0,0,0,[[r,0],[r+.004,.007],[r-.008,.016]],bord,g9.etoffe,36);anneau15(M,r-.006,r*.90,.0162,bord);anneau15(M,r*.905,r*.875,.0174,fil);anneau15(M,r*.876,r*.52,.0180,fond);anneau15(M,r*.535,r*.50,.0192,fil,36,g9.etoffe);anneau15(M,r*.502,.001,.0200,bord);for(let i=0;i<40;i++){const a=(i+.5)*tau/40;tache15(M,[[sin(a-.045)*r*.950,cos(a-.045)*r*.950],[sin(a)*r*.978,cos(a)*r*.978],[sin(a+.045)*r*.950,cos(a+.045)*r*.950],[sin(a)*r*.922,cos(a)*r*.922]],plat15(0,.0166,0,1),i%2?fil:clair,{dz:.0010})}
 for(let i=0;i<n;i++){const a=i*tau/n,p=plat15(sin(a)*r*.70,.0186,cos(a)*r*.70,r*.150,a);motifs15[ronde](M,p,i%2?clair:fil,i%2?fil:0xb8483a,.92);const b=a+PI/n;tache15(M,[[0,-.045],[.026,0],[0,.045],[-.026,0]].map(([u,v])=>[u*cos(b)+v*sin(b)+sin(b)*.70,-u*sin(b)+v*cos(b)+cos(b)*.70]),plat15(0,.0186,0,r),fil,{dz:.0012})}
 motifs15[motif](M,plat15(0,.0206,0,r*.46),clair,fil,.95);M.color(clair);for(let i=0;i<96;i++){const a=(i+.5)*tau/96,s=sin(a),k=cos(a),q=.018+.007*((i*7)%3),t9=.012*sin(i*3.1);facette9(M,[[(r-.004)*s-.022*k,.009,(r-.004)*k+.022*s],[(r-.004)*s+.022*k,.009,(r-.004)*k-.022*s],[(r+q+.030)*sin(a+t9)+.015*k,.004,(r+q+.030)*cos(a+t9)-.015*s],[(r+q+.030)*sin(a+t9)-.015*k,.004,(r+q+.030)*cos(a+t9)+.015*s]],[0,1,0],[[-.01,0],[.01,0],[.01,.07],[-.01,.07]],g9.etoffe,i%3?1:.86)}})}
const tapis15=(M,x,z,w,d,{ry=0,fond=0x7a2430,bord=0x24365f,fil=0xe0b04c,frange=0xf0dfb8,motifs=[],y=0,c=0xf0dfb8,c2=0xe0b04c,s=.24,semis=true}={})=>M.at(x,y,z,ry,()=>tapis29(M,w,d,{fond,bord,fil,frange,semis:(M,X,Z)=>{motifs.forEach((m,i)=>motifs15[m](M,plat15((i-(motifs.length-1)/2)*2*X/motifs.length,.0236,0,s),c,c2,1));if(semis){const nx=max(3,Math.round(X*2/.26));for(let i=0;i<nx;i++)for(const q of [-1,1])losange29(M,-X+(i+.5)*2*X/nx,q*(Z-.055),.030,.040,.0245,i%2?fil:frange)}}}))
function cercle15(M,x,z,R9,{c=0xefe2c4,c2=0xa8382c,c3=0xd9a441,bois=0xa9743c,ry=0,graine=5,etoile=true}={}){const r=dice(graine),l=g9.mat,y=.0045,B=tons13(bois),trait=(P,w,c9,use=.18)=>{const n=P.length,A=tons13(c9),ph=r(tau),U=P.map((p,i)=>clamp(use+.20*sin(i*.55+ph)*sin(i*.23+ph*2)+r(-.10,.16))),m=M.n;M.color(c9);for(let i=0;i<n;i++){const a=P[max(0,i-1)],b=P[min(n-1,i+1)],L=hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/L,nz=(b[0]-a[0])/L,q=w*(1-.55*U[i]*U[i]+r(-.05,.05));for(const s of [-1,1]){peindre13(M,A,B,min(.92,U[i]*(s>0?1.25:.9)),s>0?.95:1.03);M.vert(P[i][0]+nx*q*s,y,P[i][1]+nz*q*s,0,1,0,i*.05,s*w,l)}}for(let i=0;i<n-1;i++){if(min(U[i],U[i+1])>.60)continue;const e=m+i*2;facette13(M,e,e+1,e+3);facette13(M,e,e+3,e+2)}},rond=(q,n,a0=0,a1=tau)=>Array.from({length:n+1},(_,i)=>{const a=mix(a0,a1,i/n);return [sin(a)*q,cos(a)*q]})
 M.at(x,0,z,ry,()=>{trait(rond(R9,80),.034,c,.20);trait(rond(R9-.105,72),.012,c2,.26);
  for(const s of [-1,1]){trait([[-.40,s*.46],[-.14,s*.46],[.14,s*.46],[.40,s*.46]],.022,c,.20);for(const q of [-1,1])trait([[q*.10,s*.60],[q*.13,s*.68],[q*.15,s*.80]],.030,c2,.30)}
  for(let i=0;i<8;i++){const a=i*PI/4,s=sin(a),k=cos(a),q=i%2?.10:.17;M.color(mixColor(i%2?c3:c2,bois,r(.05,.30)));facette9(M,[[s*(R9-.17-q),y+.0008,k*(R9-.17-q)],[s*(R9-.145)+k*.050,y+.0008,k*(R9-.145)-s*.050],[s*(R9-.145)-k*.050,y+.0008,k*(R9-.145)+s*.050]],[0,1,0],[[0,q],[.05,0],[-.05,0]],l)}
  if(etoile)for(let i=0;i<8;i++){const a=i*PI/4,q=(h,R0)=>[sin(h)*R0,y+.0004,cos(h)*R0],L=i%2?.17:.27;for(const s of [-1,1]){M.color(mixColor(s>0?c:c3,bois,r(.10,.42)));facette9(M,[q(0,0),q(a,L),q(a+s*PI/8,.085)],[0,1,0],[[0,0],[.1,.1],[.1,0]],l)}}
  for(let i=0;i<9;i++){const a=r(tau),q=r(.3,R9*.85),b=r(tau),L=r(.06,.15);trait([[sin(a)*q,cos(a)*q],[sin(a)*q+sin(b)*L*.5,cos(a)*q+cos(b)*L*.5],[sin(a)*q+sin(b+.4)*L,cos(a)*q+cos(b+.4)*L]],.010,0x4a3022,.45)}})}
const alphabet15={A:'00 26 40|13 33',B:'00 06 36 45 33 03|33 42 40 00',C:'45 26 04 02 20 41',D:'00 06 26 44 42 20 00',E:'46 06 00 40|03 33',F:'46 06 00|03 33',G:'45 26 04 02 20 41 43 23',H:'00 06|40 46|03 43',I:'20 26',J:'36 32 10 01',K:'00 06|46 03 40',L:'06 00 40',M:'00 06 23 46 40',N:'00 06 40 46',O:'20 02 04 26 44 42 20',P:'00 06 36 45 44 33 03',Q:'20 02 04 26 44 42 20|22 40',R:'00 06 36 45 44 33 03|23 40',S:'45 26 05 04 42 41 20 01',T:'06 46|26 20',U:'06 02 20 42 46',V:'06 20 46',W:'06 10 23 30 46',X:'00 46|06 40',Y:'06 23 46|23 20',Z:'06 46 00 40',0:'20 02 04 26 44 42 20',1:'04 26 20',2:'05 26 45 44 00 40',3:'05 26 45 33 42 20 01',4:'30 36 02 42',5:'46 06 04 33 42 20 01',6:'45 26 03 02 20 42 33 03',7:'06 46 20',8:'23 04 26 44 23 02 20 42 23',9:'01 20 43 44 26 04 13 43','!':'26 22|20 21','?':'05 26 45 44 23 22|20 21','+':'22 24|13 33','-':'13 33',':':'21 22|24 25','.':'20 21','\u2019':'26 14',',':'21 10'}
const craie15=(M,P,z,w=.007,c=0xf2eee2,l=g9.mat)=>pinceau13(M,P.length>2?souple15(P,2):P,u=>w*(.66+.34*sin(u*21+P[0][0]*47+P[0][1]*31)),c,z,{g:l,k:1})
const trait15=(M,P,z,w=.007,c=0xf2eee2,l=g9.mat)=>pinceau13(M,P,u=>w*(.72+.28*sin(u*19+P[0][0]*53)),c,z,{g:l})
const ecrit15=(M,T9,x,y,h,z,{w=h*.055,c=0xf2eee2,l=g9.mat,pas=.86,penche=.06,tremble=.05}={})=>{let X=x;const u=h/6;for(const ch of T9.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')){const G=alphabet15[ch];if(G)G.split('|').forEach((t9,j)=>trait15(M,t9.split(' ').map((q,i)=>{const a=+q[0],b=+q[1];return [X-(a+b*penche+tremble*sin(a*5+b*3+X*40+i))*u,y+(b+tremble*2*sin(a*3+b*7+X*31))*u]}),z,w,c,l));X-=(ch===' '?3:'I1!:.,\u2019'.includes(ch)?3.2:5.4)*u*pas+(ch==='M'||ch==='W'?.4*u:0)}return x-X}
const baton15=(M,x,y,h,z,n,{c=0xf2eee2,w=.006}={})=>{for(let i=0;i<n;i++){const g=floor(i/5),k=i%5,X=x-g*h*1.02-k*h*.17;if(k<4)trait15(M,[[X+.006*sin(i*3),y],[X-.004*sin(i*5),y+h]],z,w,c);else trait15(M,[[X+h*.80,y+h*.14],[X-h*.02,y+h*.84]],z,w,c)}}
function tableau15(M,x,y,z,w,h,fn,{bois=noyer13,ardoise=0x26332f}={}){M.at(x,y,z,0,()=>{const X=w/2,Y=h/2;face13(M,[[-X,-Y,-.012],[X,-Y,-.012],[X,Y,-.012],[-X,Y,-.012]],[0,0,-1],[[-X,-Y],[X,-Y],[X,Y],[-X,Y]],ardoise,g9.mat);const r=dice(17);for(let i=0;i<7;i++){const a=r(-X*.72,X*.72),b=r(-Y*.66,Y*.66),q=r(.10,.24),e=r(.35,.6),t9=r(-.5,.5);aplat13(M,Array.from({length:12},(_,j)=>{const v=j*tau/12,u=sin(v)*q*1.7,k=cos(v)*q*e;return [clamp(a+u*cos(t9)-k*sin(t9),-X,X),clamp(b+u*sin(t9)+k*cos(t9),-Y,Y)]}),mixColor(ardoise,0xffffff,.075),-.0124-.0001*i,{g:g9.mat,c2:ardoise})}
 cadre13(M,0,0,0,rect13(w,h),[[.062,0],{c:bois,l:g9.bois},[.062,.020],{c:bois,l:g9.bois,k:1.08},[.050,.034],[.022,.034],{c:mixColor(bois,0xffe2b0,.22),l:g9.bois,o:orn9.corde},[.008,.026],{c:bois,l:g9.bois,k:.8},[-.004,.010]]);for(const s of [-1,1])for(const q of [-1,1])clou13(M,[s*(X+.036),q*(Y+.036),-.034],[0,0,-1],.012,or13b,g9.metal,6)
 pave13(M,0,-Y-.066,-.050,w*.72,.016,.076,bois);listel15(M,0,-Y-.058,-.086,w*.72,.018,.008,bois);[[.20,0xf6f2e6,.075],[.13,0xe8a0a0,.050],[.075,0xf0d070,.062],[-.24,0x9cc4e0,.040]].forEach(([u,c,L],i)=>M.lathe(u*w,-Y-.050,-.048+.012*(i%2),[[.0085,-L/2],[.0092,L/2-.004],[.006,L/2]],c,g9.mat,7,{rz:PI/2,ry:.2*sin(i*2)}));coussin13(M,-w*.10,-Y-.058,-.046,.115,.055,.036,0x9a8a74,{passe:null,l:g9.etoffe,n:4})
 fn?.(M,-.0145)})}
function livre15(M,x,y,z,{ry=0,rx=0,rz=0,w=.20,d=.27,cuir=0x7a2420,page=0xf4e8cc,encre=0x4a3a34,lettre=0xb8332c,signet=0xc52323,lignes=9,image=null}={}){M.at(x,y,z,ry,()=>{
 for(const s of [-1,1])pave13(M,s*(w*.5+.006),.005,0,w+.016,.010,d+.024,cuir,g9.cuir,{b:.003});M.lathe(0,.006,0,[[.013,-d/2-.010],[.015,0],[.013,d/2+.010]],cuir,g9.cuir,8,{rx:PI/2})
 const Y=u=>.012+.030*sin(PI*min(1,u*.86+.10))**.75;for(const s of [-1,1]){const f=(u,v)=>[s*u*w,Y(u)+.0015*sin(v*9+s)*u,(v-.5)*d];nappe13(M,7,2,f,page,g9.mat,{k:(u,v)=>.70+.34*min(1,u*3)});for(const q of [0,1])face13(M,[0,.18,.42,.70,1].map(u=>f(u,q)).concat([[s*w,.010,(q-.5)*d],[0,.010,(q-.5)*d]]),[0,0,q?1:-1],[[0,0],[.03,.03],[.08,.03],[.14,.03],[.2,.02],[.2,0],[0,0]],mixColor(page,0x9a7a4a,.32),g9.mat);face13(M,[f(1,0),f(1,1),[s*w,.010,d/2],[s*w,.010,-d/2]],[s,0,0],[[0,.02],[.27,.02],[.27,0],[0,0]],mixColor(page,0x9a7a4a,.32),g9.mat)
  const p=(a,b)=>{const u=clamp(s>0?1-a:a),v=clamp(1-b),P=f(u,v),e=.03,t9=v13.moins(f(min(1,u+e),v),f(max(0,u-e),v));return {p:P,n:v13.un([-t9[1]*Math.sign(t9[0]||1),abs(t9[0]),0])}},g=s>0;if(image&&!g){image(M,(a,b)=>p(.5+a*.42,.5+b*.42))}else for(let i=0;i<lignes;i++){const b=.10+.82*i/lignes,a0=g&&i<3?.36:.12,a1=.88-((i*37+(g?5:11))%7)*.035;fil15(M,[0,1,2,3].map(k=>[mix(a0,a1,k/3),b]),p,.0034,encre,{l:g9.mat,dz:.0012})}
  if(g){tache15(M,[[.12,.07],[.31,.07],[.31,.30],[.12,.30]],p,lettre,{l:g9.mat,dz:.0014});tache15(M,[[.165,.12],[.265,.12],[.215,.26]],p,0xf0c65a,{l:g9.metal,dz:.0022})}}
 galon13(M,[[.004,Y(.02)+.004,d*.46],[.008,Y(.05)+.004,0],[.012,Y(.05)+.004,-d*.48],[.018,.010,-d*.56],[.022,-.012,-d*.62]],.010,[0,1,-.1],signet,g9.etoffe,{dz:.001})},{rx,rz})}
function lutrin15(M,x,z,ry,{h=1.06,bois=noyer13,clair=chene13,livre={}}={}){let f=null;M.at(x,0,z,ry,()=>{for(let i=0;i<3;i++)M.at(0,0,0,i*tau/3+PI,()=>M.at(-.020,0,0,PI/2,()=>decoupe13(M,[[.020,.20],...souple15([[.075,.150],[.130,.075],[.205,.050],[.245,.030]],2),[.262,.012],[.255,0],[.190,0],...souple15([[.150,.030],[.090,.060],[.020,.070]],2)],.040,bois,{b:.005})));M.lathe(0,0,0,[[.030,.055],[.046,.075],[.046,.20],[.030,.225],[.050,.250],[.050,.268],[.026,.290]],bois,g9.bois,12);M.lathe(0,0,0,[[.024,.285],[.034,.325],[.040,.385],[.036,.450],[.024,.530],[.018,.600],[.030,.612],[.030,.630],[.018,.642],[.021,.720],[.018,h-.172]],clair,g9.bois,11);M.lathe(0,h-.185,0,[[.026,0],[.046,.020],[.030,.036],[.036,.060],[.058,.090],[.030,.110],[.030,.150]],bois,g9.bois,12)
  M.at(0,h,-.010,0,()=>{pave13(M,0,0,0,.56,.026,.40,bois,g9.bois);for(const s of [-1,1])pave13(M,s*.272,.012,0,.020,.018,.40,clair,g9.bois);pave13(M,0,.026,-.196,.56,.052,.022,clair,g9.bois);frise12(M,0,.022,-.2076,.50,.030,orn9.feuilles,clair,g9.bois);livre15(M,0,.014,.006,{w:.225,d:.315,...livre})},{rx:-.52});
  M.strand(courbe29([[.250,h-.050,-.05],[.330,h-.060,-.04],[.365,h-.010,-.03],[.360,h+.040,-.03]],3),()=>.0055,0xd9a441,g9.metal,5);const [X,Y,Z]=[.360,h+.044,-.03];M.lathe(X,Y,Z,[[.010,0],[.036,.010],[.040,.016],[.018,.014],[.017,.030],[.014,.030]],0xd9a441,g9.metal,10);f=feu15(M,X,cire13(M,X,Y+.020,Z,.115,.0145,3),Z)});return f}
const patere15=(M,x,y,z,w,L,{bois=noyer13,clair=chene13}={})=>M.at(x,y,z,0,()=>{decoupe13b15(M,w,bois);for(const u of L){M.lathe(u,-.010,-.024,[[.020,0],[.024,.008],[.012,.016],[.010,.055],[.013,.066],[.024,.078],[.026,.090],[.018,.104],[0,.110]],clair,g9.bois,7,{rx:-PI/2})}})
const decoupe13b15=(M,w,c)=>{M.at(0,0,-.024,0,()=>decoupe13(M,miroir15([...souple15([[0,.085],[w*.10,.074],[w*.22,.056],[w*.40,.060],[w/2-.03,.052]],2),[w/2,.040],[w/2,-.052],[0,-.060]]),.024,c,{b:.005,dos:false}))}
const cape15=(M,x,y,z,{w=.44,h=1.0,c=0x2f5f7a,d=0xe0b04c,plis=4,col=true,biais=0}={})=>{const f=(u,v)=>{const a=u*2-1,W=mix(.050,w/2,min(1,v*1.5)**.62)*(1-.10*v*v),e=.012+.034*min(1,v*1.8),k=cos(a*PI*plis+v*1.1);return [x+a*W+biais*v*.12+.012*sin(v*5+a*2),y+.012-v*h*(1-.05*a*a),z-.030-.020*(1-v)*(1-a*a)-e*(.5+.5*k)*(1-.55*abs(a))]};nappe13(M,plis*5,7,f,c,g9.etoffe,{vers:[0,0,-1],k:(u,v)=>.70+.34*(.5+.5*cos((u*2-1)*PI*plis+v*1.1))});galon13(M,Array.from({length:plis*5+1},(_,i)=>f(i/plis/5,.965)),.040,Array.from({length:plis*5+1},()=>[0,0,-1]),d,g9.etoffe,{dz:.005});if(col){M.lathe(x,y-.012,z-.052,[[.030,-.030],[.050,-.012],[.054,.010],[.040,.026]],d,g9.velours,10,{sz:.55});clou13(M,[x,y-.030,z-.086],[0,0,-1],.012,or13b,g9.metal,7)}}
const chapeau15=(M,x,y,z,{c=0x5a4632,ruban=0xa8322c,plume=0xf0e2c0,rx=0,ry=0,rz=0,s=1}={})=>M.at(x,y,z,ry,()=>{M.lathe(0,0,0,[[.196,.018],[.206,.022],[.200,.030],[.150,.018],[.108,.016],[.106,.040],[.102,.090],[.086,.122],[.050,.128],[.030,.112],[0,.108]],c,g9.velours,16,{sx:1.02,sz:.94});M.lathe(0,0,0,[[.1095,.022],[.1105,.034],[.1075,.052]],ruban,g9.etoffe,16,{sx:1.02,sz:.94});if(plume!==null&&typeof plume13==='function')plume13(M,[[.100,.034,-.030],[.140,.110,.020],[.130,.190,.090],[.060,.230,.160]],.030,plume)},{rx,rz,s})
const panier15=(M,x,y,z,{r=.20,h=.20,c=0xb98a4c,c2=0x8f6534,anse=false,n=16}={})=>{for(let j=0;j<6;j++){const u=j/6,v=(j+1)/6,R9=q=>r*mix(.76,1,q**.7);for(let i=0;i<n;i++){const a=i*tau/n,b=(i+1)*tau/n,k=(i+j)%2,e=k?.010:.002,P=(h9,q,o)=>[x+sin(h9)*(R9(q)+o),y+q*h,z+cos(h9)*(R9(q)+o)],m=(a+b)/2;M.color(k?c:c2);facette9(M,[P(a,u,.001),P(m,u,e),P(m,v,e),P(a,v,.001)],[sin(a-.1),-.1,cos(a-.1)],[[0,0],[.03,0],[.03,.03],[0,.03]],g9.etoffe,[.72,.86,1.04,.90]);facette9(M,[P(m,u,e),P(b,u,.001),P(b,v,.001),P(m,v,e)],[sin(b+.1),-.1,cos(b+.1)],[[0,0],[.03,0],[.03,.03],[0,.03]],g9.etoffe,[.86,.72,.90,1.04])}}M.lathe(x,y+h,z,[[r-.012,-.004],[r+.014,-.010],[r+.018,.004],[r+.002,.016],[r-.014,.006],[r-.012,-.004]],c,g9.etoffe,n);M.lathe(x,y+h,z,[[r-.012,0],[r*.76,-h+.010],[0,-h+.012]],c2,g9.etoffe,n);if(anse)M.strand(Array.from({length:9},(_,i)=>{const a=PI*i/8;return [x+cos(a)*r,y+h+sin(a)*r*1.15,z]}),()=>.013,c,g9.etoffe,6)}
const corde15=(M,x,y,z,{r=.17,e=.021,n=5,c=0xc7a56c}={})=>{for(let i=0;i<n;i++){const q=r-(i%2)*.014-.006*((i*3)%4),Y=y+e*(1+i*1.52);M.lathe(x+.008*sin(i*2),Y,z+.008*cos(i*3),[[q-e,0],[q,-e],[q+e,0],[q,e],[q-e,0]],i%2?c:mixColor(c,0x6a4a24,.22),g9.etoffe,20)}M.strand(courbe29([[x+r,y+e*(1+(n-1)*1.52),z],[x+r+.05,y+e*3,z-.09],[x+r+.02,y+e,z-.20],[x+r-.12,y+e*.9,z-.27]],3),()=>e*.92,c,g9.etoffe,6)}
function coffre15(M,{w=.9,d=.48,h=.62,c=chene13,bois=noyer13,fer=0x4a4652}={}){const X=w/2,Z=d/2,Hb=h-Z*.72;M.box(0,.045,0,w+.02,.09,d+.02,bois,g9.bois);listel15(M,0,.078,-Z-.008,w+.02,.026,.018,bois);M.box(0,(Hb+.115)/2,.012,w-.012,Hb-.065,d-.030,bois,g9.bois,{skip:'tuf'});const n=max(2,Math.round(w/.34));for(let i=0;i<n;i++)panneau13(M,-X+w*(i+.5)/n,(Hb+.10)/2,-Z+.004,w/n,Hb-.10,{c:bois,c2:c,b:.044,chevilles:false})
 for(const s of [-1,1])M.at(s*(X-.004),0,0,s*-PI/2,()=>panneau13(M,0,(Hb+.10)/2,0,d-.02,Hb-.10,{c:bois,c2:c,b:.05,chevilles:false}));const L=(u,e=0)=>{const a=-PI/2+u*PI;return [0,Hb+.018+cos(a)*(Z*.72+e),sin(a)*(Z+.012+e)]};nappe13(M,2,12,(u,v)=>{const p=L(v);return [(u-.5)*(w+.030),p[1],p[2]]},c,g9.planche,{centre:[0,Hb-.1,0],mes:[X,d*.75]});for(const s of [-1,1])plein13(M,Array.from({length:13},(_,i)=>{const p=L(i/12);return [p[2],p[1]]}),0,bois,g9.bois,{pose:(a,b)=>[s*(X+.015),b,a],N:[s,0,0]})
 listel15(M,0,Hb-.006,-Z-.010,w+.036,.026,.014,bois);for(const s of [-.62,.62]){const P=Array.from({length:9},(_,i)=>{const p=L(i/8,.003);return [s*X,p[1],p[2]]}),N=P.map(p=>v13.un([0,(p[1]-Hb)/(Z*.72)**2,p[2]/Z**2]));galon13(M,P,.052,N,fer,g9.metal,{dz:.0010});for(let i=1;i<8;i+=2)clou13(M,v13.plus(P[i],N[i],.002),N[i],.0085,0xb8862f,g9.metal,6);galon13(M,[[s*X,Hb-.01,-Z-.002],[s*X,.10,-Z-.002]],.052,[0,0,-1],fer,g9.metal,{dz:.0012});for(const y of [.14,Hb*.55,Hb-.05])clou13(M,[s*X,y,-Z-.004],[0,0,-1],.0085,0xb8862f,g9.metal,6)}
 M.at(0,Hb-.035,-Z-.020,0,()=>{decoupe13(M,miroir15([[0,.062],[.040,.050],[.044,-.010],[.030,-.044],[0,-.062]]),.010,0xc98f3c,{l:g9.metal,b:.003,dos:false});aplat13(M,rond13(0,-.008,.0085,7),0x1c1414,-.0016,{g:g9.mat});aplat13(M,[[-.004,-.010],[.004,-.010],[.006,-.032],[-.006,-.032]],0x1c1414,-.0016,{g:g9.mat})});for(const s of [-1,1])M.strand(courbe29([[s*(X+.006),Hb*.72,-.075],[s*(X+.034),Hb*.62,-.055],[s*(X+.036),Hb*.58,0],[s*(X+.034),Hb*.62,.055],[s*(X+.006),Hb*.72,.075]],3),()=>.0085,fer,g9.metal,6)}
const tablette15=(M,x,y,z,w,d=.20,{c=chene13,bois=noyer13,n=2}={})=>M.at(x,y,z,0,()=>{plateau13(M,[[-w/2,-d],[w/2,-d],[w/2,0],[-w/2,0]],-.026,.026,c,{});for(let i=0;i<n;i++){const u=n===1?0:(i/(n-1)-.5)*(w-.20);M.at(u-.014,-.026,0,PI/2,()=>decoupe13(M,[[0,0],[d*.86,0],...souple15([[d*.80,-.030],[d*.50,-.052],[d*.30,-.095],[.030,-.150]],2),[0,-.165]],.028,bois,{b:.004}))}})
const coupe15=(M,x,y,z,s=1,c=0xd9a441,{cabosse=0,ry=0}={})=>M.at(x,y,z,ry,()=>{tour13(M,[[.052,0,c],[.056,.008,c],[.030,.022,c],[.012,.040,c],[.019,.058,c],[.012,.074,c],[.040,.098,c]],9,{g:g9.metal});tour13(M,[[.040,.098,c],[.066,.140,c],[.074,.190,c],[.080,.232,c],[.086,.240,c],[.074,.236,c],[.050,.130,c]],12,{g:g9.metal,cotes:6,creux:.05+cabosse*.09});for(const k of [-1,1])M.strand(courbe29([[k*.068,.215,0],[k*.108,.222,0],[k*.106,.165,0],[k*.058,.128,0]],2),()=>.0068,c,g9.metal,5)},{s})
const banniere15=(M,x,y,z,w,h,c,motif='heaume',c2=0xf0dfb8,c3=0xe0b04c)=>{const f=(u,v)=>{const a=u-.5;return [x+a*w,y-v*h+(v>.8?-(v-.8)*h*.55*(1-abs(a)*2):0),z-.030-.016*sin(u*9.4+v*1.2)*(.3+v)]};nappe13(M,10,6,f,c,g9.etoffe,{vers:[0,0,-1],k:(u,v)=>.88+.16*sin(u*9.4+v*1.2+1.4)});const p=(a,b)=>{const u=clamp(.5+a*.5),v=clamp(.44-b*.40*w/h*1.05);const q=f(u,v);return {p:[q[0],q[1],q[2]-.002],n:[0,0,-1]}};motifs15[motif](M,p,c2,c3,.80);for(const s of [.035,.965])galon13(M,Array.from({length:7},(_,i)=>f(s,i/6)),.022,[0,0,-1],c3,g9.etoffe,{dz:.003});frange13(M,Array.from({length:7},(_,i)=>f(i/6,1)),.055,{c:c3,c2,pas:.022,tete:.018});M.cyl(x,y+.012,z-.032,.013,.013,w+.16,noyer13,g9.bois,8,{rz:PI/2});for(const s of [-1,1])M.lathe(x+s*(w/2+.08),y+.012,z-.032,[[.013,0],[.026,.012],[.014,.026],[.022,.042],[0,.062]],0xd9a441,g9.metal,8,{rz:-s*PI/2})}
const fanions15=(M,P,C,{pas=.17,h=.17}={})=>{const L=courbe29(P,5),Q=pas13(L,pas);M.strand(L,()=>.0045,0xc9a870,g9.etoffe,4);Q.forEach((q,i)=>{const n=Q[min(Q.length-1,i+1)],p=Q[max(0,i-1)],d=v13.un(v13.moins(n,p)),e=pas*.40;M.color(C[i%C.length]);for(const s of [-1,1])facette9(M,[v13.plus(q,d,-e),v13.plus(q,d,e),[q[0]+.012*sin(i*2),q[1]-h,q[2]-.012*cos(i*2.3)]].map(t9=>[t9[0],t9[1],t9[2]+s*.0012]),[0,.1,s],[[0,0],[pas*.8,0],[pas*.4,h]],g9.etoffe,[1.05,1.05,.85])})}
const toise15=(M,x,y,z,h,N,{c=0xe9d9b4,bois=noyer13}={})=>M.at(x,y,z,0,()=>{decoupe13(M,miroir15([...souple15([[0,h+.10],[.05,h+.085],[.09,h+.02]],2),[.095,h],[.095,.02],[.075,0],[0,0]]),.020,c,{b:.004,dos:false});marque15(g9.mat,()=>motifs15.coeur(M,mur15(0,h+.015,-.0212,.050),0xb8483a,0xe0b04c));for(let i=1;i<h/.05;i++)trait15(M,[[.090,i*.05],[.090-(i%2?.018:.034),i*.05]],-.0212,.0018,0x5a3a28);N.forEach(([v,t9],i)=>{trait15(M,[[.050,v],[-.080,v+.002]],-.0214,.0030,i===N.length-1?0xb8332c:0x3a4a7a);ecrit15(M,t9,.030,v+.008,.030,-.0214,{c:0x3a2a24,w:.0020})});for(const v of [.05,h-.04])clou13(M,[0,v,-.021],[0,0,-1],.008,or13b,g9.metal,6)})
const tonneau15=(M,x,y,z,{r=.26,h=.62,c=chene13,plein=0x3a2418,fer=0x4a4652}={})=>{const n=14,B=v=>r*(.86+.14*sin(PI*(.10+.80*v)))/.98;for(let i=0;i<n;i++)M.lathe(x,y,z,[0,.25,.5,.75,1].map(v=>[B(v),v*h]),mixColor(c,i%3?0x5a3420:0xd9a468,.10+.10*((i*5)%3)),g9.bois,1,{from:tau*(i+.03)/n,arc:tau*.94/n});M.lathe(x,y,z,[0,.25,.5,.75,1].map(v=>[B(v)-.010,v*h]),mixColor(c,0x1a0e08,.72),g9.mat,n);M.lathe(x,y,z,[[B(1),h],[B(1)-.022,h+.002],[B(1)-.024,h-.05],[0,h-.052]],plein,g9.mat,n);for(const v of [.10,.50,.90])M.lathe(x,y+v*h,z,[[B(v)-.004,-.020],[B(v)+.007,-.018],[B(v)+.007,.018],[B(v)-.004,.020]],fer,g9.metal,n)}
const fichee15=(M,x,y,z,{rx=0,rz=0,ry=0,c=0xc99a62,fil=0x24406f}={})=>M.at(x,y,z,ry,()=>{M.box(0,-.13,0,.046,.26,.014,c,g9.bois,{skip:'b'});pave13(M,0,.012,0,.170,.028,.034,mixColor(c,0x5a3420,.35),g9.bois,{b:.006});M.lathe(0,.024,0,[[.015,0],[.018,.045],[.014,.100],[.013,.112]],fil,g9.cuir,6);M.ball(0,.150,0,.024,.024,.024,mixColor(c,0x5a3420,.25),g9.bois,7)},{rx,rz})
const bottes15=(M,x,z,ry,{c=0x4a3024,s=1,revers=0x8a5a38}={})=>M.at(x,0,z,ry,()=>{for(const q of [-1,1])M.at(q*.085,0,q*.022,q*-.12,()=>{M.lathe(0,0,0,[[.052,.020],[.056,.075],[.050,.150],[.058,.250],[.066,.300]],c,g9.cuir,8,{sz:1.12});M.lathe(0,0,0,[[.066,.255],[.074,.262],[.076,.305],[.066,.310],[0,.250]],revers,g9.cuir,8,{sz:1.12});M.ball(0,.046,-.058,.050,.044,.100,c,g9.cuir,8);M.box(0,.010,-.035,.092,.020,.215,0x2a1c16,g9.cuir,{soft:.3})},{rz:q*(q>0?.05:.02)})},{s})
const gueridon15=(M,x,z,{r=.26,h=.60,c=chene13,p=noyer13}={})=>{M.lathe(x,0,z,[[r*.90,h-.034],[r*.98,h-.026],[r,h-.012],[r*.985,h-.002],[r*.93,h],[r*.90,h-.006],[0,h-.006]],c,g9.bois,20);M.lathe(x,0,z,[[.030,.10],[.052,.13],[.030,.18],[.040,.26],[.026,.36],[.022,.44],[.038,h-.09],[.070,h-.034]],p,g9.bois,10);for(let i=0;i<3;i++){const a=i*tau/3+.5,s=sin(a),k=cos(a);M.strand(courbe29([[x+s*.020,.150,z+k*.020],[x+s*.090,.135,z+k*.090],[x+s*.150,.055,z+k*.150],[x+s*.195,.014,z+k*.195]],2),u=>.024-.009*u,p,g9.bois,6)}}
function dais15(M,x,z,w,d,y0,y1,c=0xa8343a,c2=0xf0e2c2,{bois=noyer13,faite=.42,n=8,coins='1111'}={}){const X=w/2,Z=d/2;for(let i=0;i<4;i++){if(coins[i]!=='1')continue;const sx=i%2?1:-1,sz=i<2?-1:1;M.lathe(x+sx*X,0,z+sz*Z,[[.024,y0],[.030,y0+.03],[.018,y0+.06],[.018,y1-.05],[.028,y1-.03],[.016,y1]],bois,g9.bois,7);M.lathe(x+sx*X,y1,z+sz*Z,[[.012,0],[.026,.024],[.012,.052],[0,.070]],0xd9a441,g9.metal,7);if(sz<0){const c9=i%2?c:0x24406f;M.strand([[x+sx*X,y1+.06,z+sz*Z],[x+sx*X,y1+.30,z+sz*Z]],()=>.0045,bois,g9.bois,4);M.color(c9);for(const s of [-1,1])facette9(M,[[x+sx*X,y1+.29,z+sz*Z+s*.001],[x+sx*X,y1+.17,z+sz*Z+s*.001],[x+sx*X-sx*.19,y1+.225,z+sz*Z+.03+s*.001]],[0,0,s],[[0,0],[0,.12],[.19,.06]],g9.etoffe)}}
 for(let i=0;i<n;i++)for(const s of [-1,1])nappe13(M,1,3,(u,v)=>{const a=(i+u)/n,e=1-v;return [x-X-.03+(w+.06)*a,y1+faite*v-.045*sin(PI*v)-.022*sin(PI*a)*(1-v),z+s*(Z+.03)*e]},i%2?c2:c,g9.etoffe,{vers:[0,.6,s*.6],k:(u,v)=>.88+.16*v});
 for(const s of [-1,1])for(let i=0;i<n;i++){const a=x-X-.03+(w+.06)*i/n,b=a+(w+.06)/n,zz=z+s*(Z+.032),q=[[a,y1+.004,zz],[b,y1+.004,zz],[b,y1-.10,zz],[(a+b)/2,y1-.155,zz],[a,y1-.10,zz]];for(const k of [-1,1]){M.color(i%2?c2:c);facette9(M,q.map(p=>[p[0],p[1],p[2]+k*.0015]),[0,0,k],q.map(p=>[p[0]-a,p[1]-y1]),g9.etoffe,[1.05,1.05,.92,.86,.92])}}
 galon13(M,[[x-X-.03,y1-.004,z-Z-.036],[x+X+.03,y1-.004,z-Z-.036]],.022,[0,0,-1],0xe0b04c,g9.etoffe,{o:orn9.corde});for(const s of [-1,1]){M.color(c);for(const k of [-1,1])facette9(M,[[x+s*(X+.03)+k*.001,y1,z-Z-.03],[x+s*(X+.03)+k*.001,y1,z+Z+.03],[x+s*(X+.03)+k*.001,y1+faite,z]],[k,0,0],[[0,0],[d,0],[d/2,faite]],g9.etoffe,[.9,.9,1.1])}}
//@@ chezeux.js
'use strict'
class Huchier15 extends Orfevre{
 constructor(r=null){super();this.feux=[];this.atres=[];this.salle=r}
 cyl(x,y,z,a,b,h,c,l,n,o){if(c===0xfff4dc&&a===.026&&h===.12){feu15(this,x,cire13(this,x,y-.06,z,.118,.0185,this.feux.length+1),z);return this}return super.cyl(x,y,z,a,b,h,c,l,n,o)}
 ball(x,y,z,a,b,d,c,l,n,o){if(c===0xffa94a&&b===.038&&o?.glow)return this;return super.ball(x,y,z,a,b,d,c,l,n,o)}
 box(x,y,z,w,h,d,c,l=0,o={}){const m=min(w,h,d);if((l===3||l===11)&&m>=.030&&w*h+h*d+w*d>.075&&!o.taper&&!o.glow&&!o.skip&&!o.sway)return pave13(this,x,y,z,w,h,d,c,l===11&&m<.20?g9.planche:g9.bois,{rx:o.rx||0,ry:o.ry||0,rz:o.rz||0});return super.box(x,y,z,w,h,d,c,l,o)}
}
const feu15=(M,x,y,z,k=1)=>{if(M.feux){const p=M.point(x,y,z);M.feux.push([p.x,p.y,p.z,k])}return [x,y,z]}
function atre15(r,cote,u,{l=.98,d=.72,hotte=27,jambe=20,bois=0x5a3626,clair=0x9a6a3c,manteau=1.30,chaudron=0xc9713c,s=.86}={}){
 const m=murDe(r,cote),c=cos(m.ry),q=sin(m.ry),X=m.x+c*u,Z=m.z-q*u,zf=-d,o=l*.60,zc=-d*.56,H=r.h+.12,g=group(town),F=new Parement(),M=new Mason();g.userData.face=[m.nx,m.nz];r.walls.push(g);r.atre=g;r[r.k==='chez'?'feu15':'foyer']={x:X-r.x+q*zc,y:.13,z:Z-r.z+c*zc,nx:-m.nx,nz:-m.nz}
 F.at(X,0,Z,m.ry,()=>{const L=l+.24,D=d+.40
  F.face([[-L,.08,-D+.03],[L,.08,-D+.03],[L,.08,zf],[-L,.08,zf]],[0,1,0],22,{k:[.92,.92,1,1]});F.face([[-L,0,-D],[L,0,-D],[L,.08,-D+.03],[-L,.08,-D+.03]],[0,0,-1],22,{k:[.6,.6,.95,.95]});for(const s of [-1,1]){F.face([[s*(L+.03),0,-D],[s*(L+.03),0,0],[s*L,.08,0],[s*L,.08,-D+.03]],[s,0,0],22,{k:[.6,.6,.95,.95]});F.face([[s*l,.08,zf],[s*L,.08,zf],[s*L,.08,0],[s*l,.08,0]],[0,1,0],22,{k:.8})}
  F.face([[-o*.82,.08,-.12],[o*.82,.08,-.12],[o*.82,manteau,-.12],[-o*.82,manteau,-.12]],[0,0,-1],21,{z:[.30,.30,1,1]});for(const s of [-1,1])F.face([[s*o,.08,zf],[s*o*.82,.08,-.12],[s*o*.82,manteau,-.12],[s*o,manteau,zf]],[-s,0,0],20,{z:[.10,.35,1,.80]})
  F.face([[-o,.082,zf],[o,.082,zf],[o*.82,.082,-.12],[-o*.82,.082,-.12]],[0,1,0],20,{z:[.25,.25,.6,.6]});F.face([[-o,manteau-.04,zf],[o,manteau-.04,zf],[o*.82,manteau,-.12],[-o*.82,manteau,-.12]],[0,-1,0],20,{z:1,k:.4})
  for(const s of [-1,1]){const w=l-o,x=s*(o+w/2);F.pave(x,manteau*.53,zf/2,w,manteau*.92,-zf,jambe,'flr',{z:[.12,.12,.30,.30]});F.pave(x,.17,zf/2-.03,w+.07,.18,-zf+.06,26,'flrt');for(const [y,e,h] of [[manteau-.30,.10,.08],[manteau-.215,.17,.08],[manteau-.13,.24,.09]])F.pave(x,y,zf-e/2,w+.05,h,e,26,'flrtu')}
  F.face([[-o,manteau-.09,zf],[o,manteau-.09,zf],[o,manteau,zf],[-o,manteau,zf]],[0,0,-1],20,{z:.9})
  const y0=manteau+.31,w0=l*.94,w1=l*.58,z0=zf*.90,z1=zf*.46,n=5;for(let j=0;j<n;j++){const a=j/n,b=(j+1)/n,W=v=>mix(w0,w1,v**.8),E=v=>mix(z0,z1,v**.8),Y=v=>mix(y0,H,v),k=v=>.5*max(0,1-v*2.8);for(let i=0;i<4;i++){const e=(t9,v)=>[mix(-W(v),W(v),t9),Y(v),E(v)],f=(t9,v)=>k(v)*(1-(2*t9-1)**2);F.face([e(i/4,a),e((i+1)/4,a),e((i+1)/4,b),e(i/4,b)],[0,.2,-1],hotte,{z:hotte===20?[f(i/4,a),f((i+1)/4,a),f((i+1)/4,b),f(i/4,b)]:0,k:hotte===20?1:[1-.5*f(i/4,a),1-.5*f((i+1)/4,a),1-.4*f((i+1)/4,b),1-.4*f(i/4,b)]})}for(const s of [-1,1])F.face([[s*W(a),Y(a),E(a)],[s*W(a),Y(a),0],[s*W(b),Y(b),0],[s*W(b),Y(b),E(b)]],[s,.2,0],hotte,{k:.86})}
  F.pave(0,y0-.03,zf*.50,l*2.02,.10,-zf*1.0,26,'flrt');F.pave(0,H-.10,z1*.6,l*1.3,.11,-z1*1.2,26,'flrtu')
  F.at(0,.085,zc,0,()=>M.at(X,0,Z,m.ry,()=>M.at(0,.085,zc,0,()=>lit9(F,M,s*.92))))})
 M.at(X,0,Z,m.ry,()=>{const y=manteau+.10;M.box(0,y,zf-.055,l*2.26,.19,.34,bois,3);M.box(0,y-.125,zf-.02,l*1.44,.05,.24,mixColor(bois,0,.25),3);M.box(0,y+.125,zf*.62-.08,l*2.42,.07,-zf*.98,clair,3);M.box(0,y+.082,zf-.075,l*2.34,.035,.37,mixColor(bois,0,.2),3);for(let i=-3;i<=3;i++){M.ball(i*l*.33,y,zf-.232,.028,.028,.016,brass,0,8);if(i%2)M.at(i*l*.33,y,zf-.228,0,()=>{for(let k=0;k<4;k++)M.box(0,0,0,.085,.014,.007,brass,0,{rz:k*PI/4})})}
  for(const s of [-1,1])M.at(s*o*.62,.08,zf-.02,0,()=>{for(const k of [-1,1])M.strand([[k*.08,0,0],[k*.07,.055,0],[k*.02,.10,0],[0,.105,0]],()=>.012,iron,0,6);M.strand([[0,.10,0],[0,.25,-.01],[0,.37,0]],v=>.016-.004*v,iron,0,7);M.lathe(0,.365,0,[[.010,0],[.030,.010],[.034,.040],[.022,.070],[0,.082]],brass,0,11);M.strand([[0,.11,0],[0,.12,.10],[0,.11,-zf*.55],[0,.02,-zf*.62]],()=>.013,iron,0,6)})
  for(const [z,k] of [[zf*.66,0],[zf*.40,1]]){const x=-l-.06;M.cyl(x+.02,.90,z,.007,.007,.05,iron,0,5,{rz:PI/2});M.cyl(x,.58,z,.0078,.0078,.60,iron,0,6);M.ball(x,.89,z,.015,.020,.015,brass,0,8);if(k)M.box(x,.27,z,.011,.13,.10,iron,0);else M.strand([[x,.30,z],[x,.24,z+.005],[x,.23,z+.045]],()=>.008,iron,0,5)}})
 F.build(g,{cast:false});M.build(g)
 if(chaudron!==null&&!R.software){const [cx,cz]=[l+.02,zf-.22],k=metier9();k.at(X+c*cx+q*cz,.08,Z-q*cx+c*cz,m.ry,()=>{k.lathe(0,0,0,[[0,.010],[.085,.010],[.140,.045],[.165,.112],[.154,.185],[.134,.214],[.143,.230],[.136,.235],[.127,.215],[.145,.170],[.150,.110],[.122,.052],[0,.036]],chaudron,g9.metal,18);k.strand(Array.from({length:9},(_,i)=>{const v=PI*i/8;return [.148*cos(v),.20+.045*sin(v),.13*sin(v)]}),()=>.0065,0x4a4652,g9.metal,5)});k.build(g,{cast:false})}
 if(!R.software)flammes9(g,X+q*zc,.11,Z+c*zc,s,u*.37+X*.13);else (r.flames??=[]).push(flammesSimples(g,X+q*zc,.18,Z+c*zc));return g}
{
 const neuf=(k,fn)=>{const a=meubler[k];meubler[k]=(M,...q)=>M instanceof Huchier15?fn(M,...q):a(M,...q)},fonce=(c,k=.25)=>mixColor(c,0x1c0f0a,k),pale=(c,k=.25)=>mixColor(c,0xffe2b0,k)
 neuf('lit',(M,x,z,ry,{w=1.05,l=1.95,c=0x7a2a8c,drap=0xfdf8ee,bois=0x7a4a2c,tete=1.15,pied=.62,defait=false,...o}={})=>M.at(x,0,z,ry,()=>lit15(M,{w,l,tete,pied,bois:fonce(bois,.18),clair:pale(bois,.10),C:[c,pale(c,.62),mixColor(c,0xd99a4a,.42)],drap,defait:defait?1:0,...o})))
 neuf('table',(M,x,z,ry,w,d,h=.76,c=0xb07a45,c2=0x6a4027)=>M.at(x,0,z,ry,()=>{if(w>=1.25)table15(M,{w,d,h,bois:fonce(c2,.10),clair:pale(c2,.12),dessus:c});else{const X=w/2-.09,Z=d/2-.09;plateau13(M,rect13(w,d,.02),h-.045,.045,c,{lt:g9.planche});for(const s of [-1,1]){for(const q of [-1,1])pied15(M,s*X,q*Z,h-.045,.036,fonce(c2,.10));pave13(M,s*X,h-.095,0,.024,.085,2*Z-.04,c2,g9.bois);pave13(M,0,h-.095,s*Z,2*X-.04,.085,.024,c2,g9.bois)}}}))
 neuf('chaise',(M,x,z,ry,c=0x8a5a34,coussin=null,h=.47)=>M.at(x,0,z,ry,()=>chaise15(M,{h,c:pale(c,.08),p:fonce(c,.22),coussin,motif:['rose','etoile','coeur','lacis'][floor(abs(x*3+z*5))%4]})))
 neuf('tabouret',(M,x,z,c=0xa9713f,h=.46)=>tabouret15(M,x,z,{h,c,p:fonce(c,.35),ry:x*2+z}))
 neuf('fauteuil',(M,x,z,ry,c,bois=0x5a3626)=>M.at(x,0,z,ry,()=>fauteuil15(M,{c,bois,plaid:{c:mixColor(c,0x2a3a5a,.55)}})))
 neuf('etagere',(M,x,y,z,ry,w,n,pas,fn,c=0x8a5a34,p=.3)=>M.at(x,y,z,ry,()=>{for(let k=0;k<n;k++){M.at(0,k*pas-.0225,0,0,()=>plateau13(M,rect13(w,p),0,.045,c,{}));fn(k,k*pas+.024)}const H=(n-1)*pas+.12;for(const s of [-1,1])M.at(s*(w/2+.02)-.0225,-.06,0,PI/2,()=>decoupe13(M,[[-p/2,0],...souple15([[p*.34,0],[p*.46,.05],[p*.40,H*.30],[p*.48,H*.55],[p*.38,H*.86],[p*.44,H+.02]],2),[p*.30,H+.07],[-p/2,H+.10]],.045,fonce(c),{b:.005}))}))
 neuf('tapis',(M,x,z,w,d,L,ry=0)=>tapis15(M,x,z,w-.08,d,{ry,fond:L[0],bord:L[1]??fonce(L[0]),fil:L[2]??0xe0b04c,frange:L[3]??0xf0dfb8,motifs:w>2.2?['etoile','rose','etoile']:['rose'],c:L[2]??0xf0dfb8,c2:L[1]??0xe0b04c,s:min(.30,d*.16)}))
 neuf('rond',(M,x,z,r,L)=>rond15(M,x,z,r-.05,{bord:L[0],fil:L[1],fond:L[2]??fonce(L[0],-.2),clair:pale(L[1],.4)}))
 neuf('rideau',(M,x,y,z,ry,w,h,L,vent=0)=>M.at(x,y,z,ry,()=>rideau15(M,w,h,L)))
 neuf('atre',(M,x,z,ry,o={})=>{M.atres.push([x,z,ry,o])})
 neuf('poele',(M,x,z,ry,c=0x3f7f8f,h=3.4)=>M.at(x,0,z,ry,()=>poele15(M,c,h)))
 neuf('armoire',(M,x,z,ry,{w=1.4,h=2.1,c=0x6a4027,p=0x8a5a34,panneau=0x4a6d94}={})=>M.at(x,0,z,ry,()=>armoire15(M,{w,h,bois:c,clair:p,panneau})))
 neuf('coffre',(M,x,z,ry,w=.9,c=0x8a5a34,fer=0x4a4652)=>M.at(x,0,z,ry,()=>coffre15(M,{w,d:.48,h:.66,c,bois:fonce(c,.28),fer:fer===iron?0x4a4652:fer})))
 neuf('cadre',(M,x,y,z,w,h,c,fond,fn)=>{cadre13(M,x,y,z,rect13(w,h),[[.060,0],{c,l:g9.bois},[.060,.018],{c,l:g9.bois,k:1.08},[.046,.032],[.018,.030],{c:pale(c,.35),l:g9.bois,o:orn9.perles},[.004,.022],{c,l:g9.bois,k:.8},[-.004,.010]]);face13(M,[[x-w/2,y-h/2,z-.010],[x+w/2,y-h/2,z-.010],[x+w/2,y+h/2,z-.010],[x-w/2,y+h/2,z-.010]],[0,0,-1],[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],fond,g9.etoffe);fn?.(z-.013)})
 neuf('lustre',(M,x,y,z,r=.55,n=6,c=0x7a4a2c)=>lustre15(M,x,y,z,{r,n,bois:fonce(c,.12),haut:(M.salle?.h??y+.8)-.02}))
 neuf('falot',(M,x,y,z,s=1)=>{lanterne15(M,x,y,z,{s:1.25*s});const h=(M.salle?.h??y+1)-.02,b=y+.49*s;if(h>b+.05&&h-b<2.4)chaine9b(M,x,b,h,z,0x4a4652,.017)})
 neuf('poutres',()=>{})
 const tome=(M,x,y,z,e,h,p,c,rz,or)=>M.at(x,y,z,0,()=>{const Z=-p/2,a=e/2,l=g9.cuir;M.color(c);const m=M.n;for(const [u,w,n,v] of [[-a,Z+.012,-.8,-.6],[-a*.5,Z,-.3,-.95],[a*.5,Z,.3,-.95],[a,Z+.012,.8,-.6]])for(const [q,k] of [[0,.72],[h,1.04]])M.vert(u,q,w,n,0,v,q,u,l,0,0,k);for(let i=0;i<3;i++){facette13(M,m+i*2,m+i*2+1,m+i*2+3);facette13(M,m+i*2,m+i*2+3,m+i*2+2)}M.box(0,h/2,.004,e,h,p-.016,c,l,{skip:'fbu'});if(or)for(const q of [.20,.80])face13(M,[[-a*.7,h*q-.004,Z-.0012],[a*.7,h*q-.004,Z-.0012],[a*.7,h*q+.004,Z-.0012],[-a*.7,h*q+.004,Z-.0012]],[0,0,-1],[[0,0],[e,0],[e,.008],[0,.008]],0xd9a441,g9.metal)},{rz})
 neuf('livres',(M,x,y,z,w,r,{L=[0xa03c33,0x28506f,0x3f7d5a,0xd59a38,0x6d4b8a,0x8a5a34],h=[.24,.36],p=.2}={})=>{let X=x-w/2;while(X<x+w/2-.05){const e=r(.036,.072),H=r(...h);tome(M,X+e/2,y,z,e*.95,H,p,L[floor(r(L.length))],r()<.09?.13:0,r()<.6);X+=e+.003}})
 neuf('oiseau',(M,x,y,z,ry,c,s=1,c2=0xf6ead0)=>M.at(x,y,z,ry,()=>oiseau15(M,c,c2,s)))
 neuf('affaires',(M,x,y,z,r,L)=>{L.forEach(([dx,dz,c,h,R0])=>M.lathe(x+dx,y,z+dz,[[R0*.62,0],[R0*.86,h*.08],[R0,h*.36],[R0*.80,h*.62],[R0*.46,h*.80],[R0*.50,h*.90],[R0*.66,h],[R0*.54,h*.98],[R0*.40,h*.86]],c,g9.email,12))})
}
const oiseau15=(M,c=0x9aa4b4,c2=0x7a8a9a,s=1)=>M.at(0,0,0,0,()=>{sculpte13(M,'oiseau',0,0,0,{s:1.15,c,l:g9.velours,patine:.8,teinte:(x,y,z)=>z<-.088?0xe8a43c:z>.075||abs(x)>.043?c2:y>.115?mixColor(c,c2,.45):c});for(const e of [-1,1]){M.ball(e*.0280,.162,-.0785,.0058,.0064,.0050,0x140e12,g9.email,5);M.strand([[e*.018,.036,0],[e*.019,.006,-.002],[e*.021,.001,-.024]],()=>.0034,0xe07a52,g9.mat,4)}},{s})
const rideau15=(M,w,h,L)=>{const n=max(3,Math.round(w/.085)),f=(u,v)=>{const x=(u-.5)*w*(1-.05*sin(PI*v)),k=cos(u*n*PI);return [x,-v*h,.018-(.020+.014*v)*(.5+.5*k)]};if(L.length<2)nappe13(M,n*2,4,f,L[0],g9.etoffe,{vers:[0,0,-1],k:(u,v)=>.72+.32*(.5+.5*cos(u*n*PI))});else{const m=max(2,Math.round(w/.17));for(let i=0;i<m;i++)nappe13(M,4,4,(u,v)=>f((i+u)/m,v),L[i%L.length],g9.etoffe,{vers:[0,0,-1],k:(u,v)=>.72+.32*(.5+.5*cos((i+u)/m*n*PI))})}galon13(M,Array.from({length:n*2+1},(_,i)=>f(i/n/2,.985)),.030,[0,0,-1],mixColor(L[0],0xffe2a0,.5),g9.etoffe,{dz:.003});M.cyl(0,.03,0,.013,.013,w+.18,0xb98a3c,g9.metal,8,{rz:PI/2});for(const s of [-1,1])M.lathe(s*(w/2+.09),.03,0,[[.013,0],[.026,.010],[.016,.022],[.024,.040],[0,.056]],0xd9a441,g9.metal,9,{rz:-s*PI/2});for(let i=0;i<=min(n,9);i++)ring3(M,(i/min(n,9)-.5)*(w-.04),.018,0,.020,.0030,0xb98a3c,g9.metal,8,{rz:PI/2})}
function poele15(M,c=0x3f7f8f,h=3.4){const k=mixColor(c,0xffffff,.55),d=mixColor(c,0x101820,.30);plateau13(M,rect13(.92,.80,.03),0,.10,0xb9ab90,{l:g9.pierre});for(const s of [-1,1])for(const q of [-1,1])M.lathe(s*.34,.10,q*.28,[[.030,0],[.046,.012],[.040,.050],[.050,.070]],d,g9.email,8);plateau13(M,rect13(.82,.72,.02),.165,.055,d,{l:g9.email});M.box(0,.72,0,.74,1.02,.64,c,g9.email,{skip:'tu',soft:.04})
 for(const [ry,W,D] of [[0,.74,.32],[PI/2,.64,.37],[-PI/2,.64,.37]])M.at(0,0,0,ry,()=>{const n=3,e=W/n;for(let j=0;j<4;j++)for(let i=0;i<n;i++){if(!ry&&i===1&&j<2)continue;const x=-W/2+e*(i+.5),y=.225+.255*(j+.5),q=(i+j)%2?c:k;panneau13(M,x,y,-D-.004,e-.006,.248,{c:q,c2:mixColor(q,0xffffff,.12),b:.018,g:.008,ch:.024,chevilles:false,l:g9.email});marque15(g9.email,()=>motifs15[(i+j)%2?'etoile':'rose'](M,mur15(x,y,-D-.0055,.082),(i+j)%2?k:c,0xe0b04c,.9))}})
 plateau13(M,rect13(.86,.76,.03),1.225,.075,d,{l:g9.email,P:[[-.030,0],{c:d,l:g9.email},[0,.022],{c:k,l:g9.email,o:orn9.oves},[0,.052],{c:d,l:g9.email},[-.020,.075]]});M.lathe(0,1.30,0,[[.30,0],[.31,.030],[.25,.085],[.26,.110],[.16,.200],[.17,.225],[.09,.290],[.085,.310]],c,g9.email,16);const H=h-1.6;if(H>.06){M.cyl(0,1.6+H/2,0,.066,.066,H,0x4a4652,g9.metal,11);for(const y of [1.62,1.6+H*.55])M.lathe(0,y,0,[[.067,-.018],[.075,0],[.067,.018]],0x3a3640,g9.metal,11)}
 M.at(0,.475,-.330,0,()=>{decoupe13(M,miroir15([...souple15([[0,.170],[.07,.160],[.12,.110]],2),[.125,-.150],[0,-.150]]),.020,0x3a3640,{l:g9.metal,b:.004,dos:false});for(let i=-1;i<=1;i++)face13(M,[[i*.062-.020,-.090,-.0022],[i*.062+.020,-.090,-.0022],[i*.062+.020,.060,-.0022],[i*.062,.092,-.0022],[i*.062-.020,.060,-.0022]],[0,0,-1],[[-.02,-.08],[.02,-.08],[.02,.06],[0,.08],[-.02,.06]],0xff8a2a,g9.lueur,{k:[1.25,1.25,.70,.45,.70]});M.ball(.098,-.02,-.012,.012,.012,.010,0xd9a441,g9.metal,7)})}
function armoire15(M,{w=1.4,h=2.1,bois=0x6a4027,clair=0x8a5a34,panneau=0x4a6d94}={}){const X=w/2,d=.55,z=-.225;for(const s of [-1,1])for(const q of [-.20,.27])M.lathe(s*(X-.09),0,q,[[.030,0],[.056,.018],[.060,.050],[.040,.080]],bois,g9.bois,9);M.box(0,(h+.08)/2,.05,w,h-.08,d,bois,g9.bois,{skip:'tuf'});M.box(0,h*.5,-.212,w,h-.10,.012,mixColor(bois,0,.3),g9.bois,{skip:'b'})
 for(const s of [-1,1]){const x=s*w*.246,W=w*.462;for(const [y,H] of [[h*.695,h*.50],[h*.262,h*.355]]){panneau13(M,x,y,z,W,H,{c:bois,c2:clair,b:.060,milieu:mixColor(panneau,clair,.25),chevilles:false});M.mesure?.(0,0);M.demi=0;marque15(g9.mat,()=>{motifs15[H>h*.4?'rose':'coeur'](M,mur15(x,y,z+.0002,min(W,H)*.30),0xf0dfb8,0xd9a23c,.95)})}clou13(M,[s*.040,h*.50,z-.004],[0,0,-1],.016,or13b,g9.metal,8);M.at(s*.040,h*.50-.040,z-.006,0,()=>M.lathe(0,0,0,[[.016,-.003],[.021,0],[.016,.003]],or13b,g9.metal,9,{rx:PI/2}))}
 for(const s of [-1,1])M.at(s*(X+.001),0,.05,s*-PI/2,()=>{for(const [y,H] of [[h*.695,h*.50],[h*.262,h*.355]])panneau13(M,0,y,0,d-.03,H,{c:bois,c2:clair,b:.070,chevilles:false})});listel15(M,0,.075,z-.004,w+.02,.050,.026,bois);plateau13(M,rect13(w+.02,d+.04).map(([a,b])=>[a,b+.045]),h-.02,.125,bois,{P:[[-.010,0],[.004,.018],{o:orn9.oves,c:clair,l:g9.bois},[.020,.052],{c:bois,l:g9.bois},[.062,.082],[.066,.108],[.050,.125]]});M.at(0,h+.095,z-.018,0,()=>decoupe13(M,miroir15([...souple15([[0,.170],[.09,.155],[.17,.085],[.30,.060],[X*.72,.045],[X-.02,.006]],2),[X-.02,0],[0,0]]),.030,bois,{b:.005}));coquille13(M,0,h+.170,z-.022,.056,{c:poirier13,l:g9.bois,n:7})}
for(const [g,L] of [['mur',{violette15:{name:'Tenture violette',price:0,s:16,a:0x5c2f6c,b:0xe0b45a},safranee15:{name:'Chaux safran, filet grenat',price:0,s:11,a:0xefcd8e,b:0x8a2444}}],['bois',{lavoir15:{name:'Bleu de lessive',price:0,a:0x6f97a3,b:0x7fb0bf},grenat15:{name:'Grenat',price:0,a:0x4e2420,b:0x7c2440},mer15:{name:'Bleu de mer',price:0,a:0xd9d2c0,b:0x2f7c9c},marine15:{name:'Bleu marine',price:0,a:0x4c2c1c,b:0x223459}}]])for(const k in L)Object.defineProperty(decors9[g],k,{value:L[k],enumerable:false})
const fiches15={
 gradins:{sol:'chene',mur:'creme',bois:'boeuf',rai:[-.62,-.62,.22],masques:{nord:[[-1.5,.72],[-4.65,-4.2],[-2.85,-2.4]],est:[[1.0,2.85],[-.75,.55]],ouest:[[-2.2,-.2],[.25,2.15]],sud:[[1.0,2.42],[-1.75,-1.5]]}},
 fil:{sol:'batons',mur:'violette15',bois:'prune'},craie:{sol:'ardoises',mur:'pierre',bois:'fumee'},plumes:{sol:'jonc',mur:'pochoirVert',bois:'foret'},feu:{sol:'tomettesNuit',mur:'brique',bois:'fumee'},veille:{sol:'azur',mur:'chaux',bois:'roi'},trompe:{sol:'safran',mur:'ocre',bois:'boeuf'},
 serre:{sol:'tomettes',mur:'sinople',bois:'sauge'},etoiles:{sol:'noyer',mur:'nuit',bois:'prune'},lavoir:{sol:'blanc',mur:'faience',bois:'lavoir15'},soupe:{sol:'tomettes',mur:'creme',bois:'sauge'},epices:{sol:'cabochonRouge',mur:'safranee15',bois:'grenat15'},cabane:{sol:'grise',mur:'lambrisBleu',bois:'origine'},
 tablee:{sol:'azur',mur:'chaux',bois:'mer15'},cabine:{sol:'noyer',mur:'lambris',bois:'marine15'},copeaux:{sol:'hongrie',mur:'creme',bois:'clair'}}
const faire15=fn=>{const n=works.length;fn();for(const w of works.splice(n))w()}
const planches15=(r,c)=>{const p=r.porte;if(!p?.pivot)return;p.pivot.traverse(o=>o.geometry?.dispose());p.pivot.clear();const M=new Huchier15(r);vantail15(M,p.w-.055,p.h-.02,false,mixColor(c,0x7a4a2c,.22));M.build(p.pivot,{cast:false})}
function batirFin15(k){
 if(chez7.salle)defait7();const de=typeof performance==='object'?performance.now():0,S=fiches15[k],I=interieurs7[k],o={porte:{w:1.24,h:2.3,arc:false,c:foyers[k].c},graine:k.length*13+5,...I,...S,...chez7.ou},avant=[solids.length,zones.length,doors.length],n0=town.children.length
 const cotes=o.octo?huit11:['nord','est','sud','ouest'],r=chez7.salle={k:'chez',foyer:k,walls:[],hung:[],hauts:[],flames:[],issues:[],lights:o.lampes,...o,name:foyers[k].nom,x0:o.x-o.w/2,x1:o.x+o.w/2,z0:o.z-o.d/2,z1:o.z+o.d/2,enter:()=>installe7(k),objets:[]};delete r.sol;delete r.mur;delete r.bois
 r.decor={sol:S.sol,mur:S.mur,bois:S.bois,porte:'assortie',rideau:'aucun',plafond:'solives'};if(o.octo)r.dalle9=dalleRonde11(0);r.rai=S.rai||[.30,-.58,-.60]
 const murs=cotes.map((c,i)=>[c,o.murs?.[o.octo?i:c],i]),len=c=>murDe(r,c).len,fen0=craft.window;r.cotes=o.octo?mursRonds11(o.w,o.h,{}):{nord:{},est:{},sud:{},ouest:{}};for(const [c,fn] of murs){const L=[];if(fn){craft.window=(M,x,y,w,h)=>{L.push({u:x,y,w,h})};try{fn(new Huchier15(r),len(c),dice(7))}finally{craft.window=fen0}}const W=r.cotes[c];if(L.length)W.fenetres=L.map(f=>({cols:f.w>1.15?3:2,force:.55,...f,soleil:c===(S.soleil||'est')}))}
 for(const c in S.masques||{})(r.cotes[c].masques??=[]).push(...S.masques[c].map(([a,b])=>[a,b,1.3,3]))
 Object.assign(r.cotes.sud,{baies:[{u:0,w:r.porte.w,h:r.porte.h}]})
 r.garnir=()=>{porche11(r,{mur:0xe9d2a8});planches15(r,o.porte.c);if(o.octo)plafondRond11(r);else plafond9(r)
  for(const [c,fn,i] of murs){if(!fn)continue;const W=new Huchier15(r),m=murDe(r,c);craft.window=()=>{};try{W.at(m.x,0,m.z,m.ry,()=>fn(W,m.len,dice(o.graine+i*3)))}finally{craft.window=fen0}if(W.n)W.build(r.murs[c],{cast:false});feux15(r.murs[c],W.feux)}
  const M=new Huchier15(r);M.at(o.x,0,o.z,0,()=>o.meuble(M,r,dice(o.graine)));for(const [x,z,ry,q] of M.atres){const c=abs(sin(ry))<.5?cos(ry)>0?'nord':'sud':sin(ry)>0?'est':'ouest',m=murDe(r,c),u=cos(m.ry)*(o.x+x-m.x)-sin(m.ry)*(o.z+z-m.z);atre15(r,c,u,{l:min(1.05,(q.manteau||2.2)*.445),bois:q.linteau&&q.linteau!==oak?q.linteau:0x5a3626,...S.atre})}
  M.build(town,{cast:true});const g=group(town);feux15(g,M.feux);S.plus?.(r,M)}
 r.bati=false;batir9(r)
 if(!r.feu15)for(const [x,y,z,s] of o.feux||[]){const g=group(town);if(!R.software)flammes9(g,o.x+x,y-.04,o.z+z,(s||1)*.72,x*.31);else r.flames.push(flammesSimples(g,o.x+x,y,o.z+z));r.feu15??={x,y,z,nz:-1}}
 for(const m of town.children.slice(n0)){m.userData.q='chez';chez7.objets.push(m)}
 for(const [x,z,w,d] of o.blocs||[])wall(o.x+x,o.z+z,w,d,false);for(const [x,z,q] of o.ronds||[])post(o.x+x,o.z+z,q)
 if(o.octo)for(const s of [-1,1])for(const q of [-1,1])solids.push({x:o.x+s*o.w*.5,z:o.z+q*o.d*.5,w:o.w*.29,d:.6,c:cos(s*q*PI/4),s:sin(s*q*PI/4),tall:false})
 zones.push({k:'chez',x0:r.x0+.5,x1:r.x1-.5,z0:r.z0+.5,z1:r.z1-.5,m:9,room:true,name:r.name},{k:'chez',room:true,seuil:true,x0:r.x-.2,x1:r.x+.2,z0:r.z0-.75,z1:r.z0+.75,m:9,name:r.name})
 doors.push({id:'sortir',name:'Sortir',x:o.x,z:r.z0+.6,reach:.95,facing:0,inside:true,open:()=>sort()});for(const [name,x,z,texte] of o.regards||[])doors.push({id:'regard',name,x:o.x+x,z:o.z+z,reach:1.0,facing:0,inside:true,open:()=>regarde7(name,texte)})
 chez7.solides=solids.slice(avant[0]);chez7.zones=zones.slice(avant[1]);chez7.portes=doors.slice(avant[2]);chez7.entrees++;r.dormeurs=[];chez7.ms=(typeof performance==='object'?performance.now():0)-de;return r}
{const avant=interieur.regler;interieur.regler=r=>avant(r.k==='chez'?Object.assign(Object.create(r),{foyer:r.feu15||null}):r)}
{const avant=batir7;batir7=k=>fiches15[k]&&refaites15.has(k)&&layered&&!R.software?batirFin15(k):avant(k)}
//@@ maisons.js
'use strict'
{
 const F=interieurs7.gradins,VIN=0x7a2630,NUIT=0x24406f,OR=0xd9a441,LIN=0xf0e2c2,VERT=0x3f7050,ROSE=0xc8687a,bois=0x4e2a20,clair=0x8f5836
 F.lampes=[[-3.5,1.4,-1.2,10,true],[.6,2.9,.0,14]]
 F.regards=[['La coupe cabossée',-3.5,-2.5,'Trois ans qu\u2019Anselme y buvait son café. Clarisse a fini par y planter une marguerite. « Elle est mieux arrosée que moi », dit Anselme.'],['Le tableau',3.4,-2.2,'« Vaisselle : Grand-père 41, Lison 43. » En dessous, d\u2019une autre écriture : « Contestation déposée. » Et encore dessous : « Rejetée. C. »'],['Le cercle d\u2019entraînement',.4,-1.1,'Un vrai cercle, peint par Anselme et repeint par Lison. Ici, on règle les disputes en trois manches. Moustique, le chat, a gagné l\u2019hiver dernier.'],['La toise',1.6,-3.0,'Un trait par anniversaire. Le dernier est tout en haut du ruban rouge. À côté, minuscule : « Dans deux ans, je bats Papi. »']]
 F.ronds=[[2.85,-2.75,.45],[-2.4,-2.7,.34],[-3.42,.20,.26]]
 const dessin=(M,x0,y0,s,z)=>{const p=L=>L.map(([a,b])=>[x0-a*s,y0+b*s]),t9=(L,c,w=.0075)=>craie15(M,p(L),z,w,c),rond=(x,y,r,c,w)=>craie15(M,p(tour15(9,r,x,y)),z,w,c),b=0xf2eee2,j=0xf0d070,r=0xe89a90,v=0x9cc4e0
  rond(-.62,.62,.13,j);for(let i=0;i<8;i++){const a=i*tau/8;t9([[-.62+sin(a)*.18,.62+cos(a)*.18],[-.62+sin(a)*.27,.62+cos(a)*.27]],j,.006)}
  t9([[-.16,.28],[-.20,.60],[-.02,.74],[.16,.60],[.12,.28]],b);t9([[-.16,.28],[.12,.28]],b);t9([[-.12,.50],[.09,.50]],b,.011);t9([[-.02,.74],[-.10,.96],[.10,1.0],[.24,.88]],r,.010);t9([[-.14,.26],[-.24,-.18],[.20,-.18],[.10,.26]],b);t9([[-.10,-.18],[-.12,-.50],[-.22,-.52]],b);t9([[.08,-.18],[.10,-.50],[.20,-.52]],b);t9([[.13,.12],[.36,.20]],b);t9([[.36,.02],[.40,.86]],v,.011);t9([[.27,.24],[.49,.20]],v,.009);t9([[-.18,.12],[-.36,.02]],b);rond(-.44,-.04,.15,r)
  t9([[.74,-.50],[.70,-.22],[.92,-.18],[1.02,-.50]],b);rond(.70,-.08,.115,b);t9([[.61,-.01],[.59,.13],[.68,.03]],b);t9([[.74,.03],[.82,.12],[.81,-.03]],b);t9([[1.02,-.46],[1.18,-.30],[1.12,-.12]],b);for(const q of [-1,1])t9([[.60,-.08+q*.015],[.46,-.08+q*.055]],b,.0035);for(const q of [-.04,.05])t9([[.70+q,-.05],[.70+q,-.08]],b,.009)
  t9([[-.90,-.56],[-.30,-.53],[.30,-.57],[1.20,-.54]],0x9ad0a0,.006)}
 F.murs={
  nord(M){craft.window(M,-3.6,2.25,1.0,1.35);craft.window(M,4.02,2.25,.86,1.35);banniere15(M,-.98,3.42,-.02,.86,1.42,VIN,'heaume');banniere15(M,.22,3.42,-.02,.86,1.42,NUIT,'etoile');fanions15(M,[[-3.0,3.42,-.06],[-2.35,3.24,-.08],[-1.62,3.40,-.06]],[OR,ROSE,NUIT,LIN,VERT]);
   for(const [x,c,m] of [[-4.42,VIN,'lacis'],[-2.62,NUIT,'coeur']])M.at(x,1.72,-.02,0,()=>{decoupe13(M,miroir15([...souple15([[0,.22],[.10,.205],[.185,.215],[.190,.05],[.140,-.12],[0,-.25]],2)]),.030,c,{l:g9.email,b:.010,dos:false});M.at(0,0,-.001,0,()=>motifs15[m](M,mur15(0,0,0,.140),LIN,OR,.9));clous13(M,[[-.16,.19,-.002],[0,.198,-.002],[.16,.19,-.002]],[0,0,-1],{pas:.075})})},
  est(M){craft.window(M,-1.9,2.25,1.05,1.4)
   tableau15(M,1.92,2.12,-.035,1.72,1.06,(M,z)=>{ecrit15(M,'Vaisselle',.76,.335,.105,z);trait15(M,[[.76,.300],[.40,.306],[.10,.298]],z,.004);ecrit15(M,'Papi 41',.76,.165,.078,z);baton15(M,.745,.070,.058,z,41,{w:.0032});ecrit15(M,'Lison 43',.76,-.070,.078,z,{c:0xf0d070});baton15(M,.745,-.165,.058,z,43,{w:.0032,c:0xf0d070});ecrit15(M,'Conteste !',.70,-.315,.060,z,{c:0x9cc4e0,penche:.18});ecrit15(M,'Rejete. C.',.60,-.425,.060,z,{c:0xe89a90});dessin(M,-.42,-.02,.36,z)},{bois})
   M.at(.28,2.12,-.030,0,()=>{cadre13(M,0,0,0,rect13(.46,.60),[[.045,0],{c:bois,l:g9.bois},[.045,.016],[.034,.028],{c:OR,l:g9.metal,o:orn9.perles},[.010,.022],{c:bois,l:g9.bois},[-.002,.008]]);face13(M,[[-.23,-.30,-.008],[.23,-.30,-.008],[.23,.30,-.008],[-.23,.30,-.008]],[0,0,-1],[[-.23,-.3],[.23,-.3],[.23,.3],[-.23,.3]],0xeeddb4,g9.mat);ecrit15(M,'Regles',.165,.185,.062,-.0092,{c:0x7a2a24});for(let i=0;i<6;i++){ecrit15(M,String(i+1),.185,.105-i*.072,.034,-.0092,{c:0x7a2a24});trait15(M,[[.140,.120-i*.072],[0,.122-i*.072],[-.18+.05*((i*3)%4),.119-i*.072]],-.0092,.0042,0x4a3a34)}tache15(M,rond13(-.13,-.235,.035,9),mur15(0,0,-.0092,1),0xa82a2a,{l:g9.email})})
   for(const [s,c] of [[-1,0xb8434a],[1,0x24406f]])M.at(-.42+s*.02,1.98,-.055,0,()=>{M.cyl(0,.0,0,.009,.009,.86,bois,g9.bois,6);M.lathe(0,.43,0,[[.009,0],[.018,.012],[0,.032]],OR,g9.metal,7);nappe13(M,4,3,(u,v)=>[-s*(.008+u*.30),.40-v*.24-.02*sin(u*5),-.012*sin(u*6)],c,g9.etoffe,{vers:[0,0,-1],dos:.003})},{rz:s*.38})},
  ouest(M){
   tablette15(M,1.15,2.02,-.02,1.75,.24,{c:clair,bois});[[-.68,.95,OR,0],[-.34,1.18,0xc3ccdb,0],[.02,.84,0xc98a4a,1],[.36,1.08,0xc3ccdb,0],[.70,.98,OR,0]].forEach(([u,s,c,k],i)=>coupe15(M,1.15+u,2.02,-.14,s,c,{cabosse:k,ry:i*.7}));patere15(M,1.15,1.62,-.02,1.75,[-.66,-.36,0,.36,.66],{bois,clair});for(const u of [-.51,.18])arme9(M,'bois-sword',1.15+u,1.63,-.085,0,.62,{fin:.16});M.at(1.90,1.47,-.09,0,()=>{for(let q=0;q<4;q++)M.lathe(0,0,0,[[.235,-.004],[.210,.012],[.130,.034],[.050,.050],[0,.054]],q%2?VIN:LIN,g9.email,5,{rx:-PI/2,from:q*PI/2,arc:PI/2});ring3(M,0,0,-.004,.236,.015,0x4a4652,g9.metal,22,{rx:PI/2});M.lathe(0,0,0,[[.070,.040],[.050,.070],[.018,.082],[0,.084]],0xb8862f,g9.metal,12,{rx:-PI/2})})},
  sud(M){for(const s of [-1,1])craft.window(M,s*3.15,2.2,1.05,1.4)
   patere15(M,1.72,1.78,-.02,1.36,[-.50,-.17,.17,.50],{bois,clair});cape15(M,1.22,1.72,-.09,{w:.50,h:1.24,c:VIN,d:OR});cape15(M,1.55,1.72,-.09,{w:.40,h:1.06,c:0x2a2632,d:LIN,plis:3});patere15(M,2.24,1.18,-.02,.30,[0],{bois,clair});cape15(M,2.24,1.13,-.09,{w:.30,h:.62,c:ROSE,d:LIN,plis:3});chapeau15(M,1.89,1.79,-.125,{c:0x4a3a2c,ruban:VIN,plume:LIN,rx:-1.36,rz:.25});bottes15(M,1.30,-.24,.1,{});bottes15(M,1.66,-.22,-.1,{c:0x2a2224,revers:0x5a5260,s:.92});bottes15(M,2.20,-.20,.2,{c:0x7a4a30,revers:ROSE,s:.62})
   toise15(M,-1.62,.40,-.02,1.32,[[.38,'2 ans'],[.52,'3 ans'],[.67,'4 ans'],[.80,'5 ans'],[.93,'6 ans'],[1.06,'7 ans']],{bois,c:0xb98a56})}}
 F.meuble=(M,r,g)=>{
  const P9=[[VIN,'heaume'],[LIN,'lacis'],[NUIT,'etoile'],[LIN,'coeur'],[VIN,'heaume']];for(let k=0;k<3;k++){const y=.49+k*.46,z=2.40+k*.5;M.at(.80,0,0,0,()=>{M.box(0,y-.27,z+.30,4.60,.44,.56,bois,g9.bois,{skip:'tuf'});P9.forEach(([c],i)=>{const [q,m]=P9[(i+k)%5];panneau13(M,-1.84+i*.92,y-.255,z,.92,.40,{c:bois,c2:clair,b:.050,milieu:mixColor(q,clair,.18),chevilles:false});marque15(g9.mat,()=>motifs15[m](M,mur15(-1.84+i*.92,y-.255,z+.0010,.115),q===LIN?VIN:LIN,OR,.95))});M.at(0,y-.046,z+.265,0,()=>plateau13(M,rect13(4.70,.62),0,.046,clair,{lt:g9.planche}))})}
  for(const s of [-1,1])for(let k=0;k<3;k++)M.lathe(.80+s*2.30,.49+k*.46-.02,2.42+k*.5,[[.034,-.46],[.034,-.05],[.046,-.02],[.046,.02],[.026,.045],[.042,.085],[.030,.120],[0,.130]],bois,g9.bois,6)
  for(let i=0;i<5;i++){const y=.235*(i+1),z=2.42+i*.29;M.at(-1.80,0,z,0,()=>{pave13(M,0,y-.020,.13,.50,.040,.32,clair,g9.bois);pave13(M,0,y-.130,.0,.46,.180,.024,mixColor(bois,clair,.3),g9.bois,{skip:'btu'})})}for(const s of [-1,1])M.at(-1.80+s*.235,0,0,PI/2,()=>decoupe13(M,[[-3.88,0],[-2.40,0],[-2.40,.20],[-3.60,1.17],[-3.88,1.17]],.022,bois,{b:.004}))
  ;[[-.95,0,VIN,'etoile',.2],[.80,0,OR,'heaume',-.05],[2.35,0,NUIT,'coeur',-.2],[-.10,1,ROSE,'rose',.1],[1.55,1,VERT,'lacis',-.15]].forEach(([x,k,c,m,ry],i)=>coussin15(M,x,.49+k*.46,2.645+k*.5,.46,.42,.115,c,{ry,motif:m,c2:c===OR?VIN:LIN,c3:c===OR?VIN:0xe0b04c,creux:.22,n:6,dessous:true}))
  M.at(1.90,.98,3.37,PI/2,()=>literie15(M,{w:.76,l:1.84,C:[ROSE,LIN,0xe0a0a8],c2:OR,carres:'damier',lisere:ROSE,defait:1}));dais15(M,1.90,3.36,2.02,.90,1.41,2.98,ROSE,LIN,{bois});M.at(1.90,1.41,2.92,0,()=>{for(let i=0;i<9;i++)M.lathe(-.88+i*.22,0,0,[[.016,0],[.024,.05],[.013,.12],[.022,.20],[.013,.28],[.018,.34]],clair,g9.bois,5);pave13(M,0,.360,0,1.98,.036,.056,bois,g9.bois)})
  M.at(-1.02,1.41,3.62,.5,()=>{coussin13(M,0,0,0,.50,.46,.10,0x5a6a8a,{creux:.30,n:6});sculpte13(M,'chat',0,.062,0,{s:1.12,c:0xd08a3c,l:g9.velours,patine:.7,teinte:(x,y,z)=>sin(z*62+x*22)>.55?0xa8622a:y<.045&&z<-.06?0xf0dcc0:0xd08a3c})})
  cercle15(M,.5,-.5,1.45,{bois:0xa8743e,ry:.3})
  meubler.atre(M,-4.6,-1.2,-PI/2,{linteau:0x5a3020,manteau:2.1});rond15(M,-2.62,-1.0,.92,{fond:VIN,bord:0x3a1c22,fil:OR,clair:LIN,motif:'heaume',ronde:'coeur'});M.at(-2.95,0,-1.0,PI/2,()=>fauteuil15(M,{c:VIN,bois:noyer13,plaid:{c:0x3f5a52,c2:LIN}}));gueridon15(M,-3.42,.20,{r:.25,h:.58});bougie15(M,-3.50,.58,.12,{h:.085,n:2});M.at(-3.33,.58,.27,.5,()=>{livre15(M,0,0,0,{w:.105,d:.145,cuir:0x3a5a48,lignes:6})});M.at(-3.52,.58,.32,0,()=>{tour13(M,[[.036,0,0xc98a5a],[.044,.020,0xc98a5a],[.040,.075,0xc98a5a],[.043,.090,0xc98a5a],[.036,.086,0xc98a5a],[.030,.050,0x4a2a1c]],10);M.strand(courbe29([[.040,.074,0],[.070,.066,0],[.066,.030,0],[.040,.026,0]],2),()=>.006,0xc98a5a,g9.email,5)})
  tabouret15(M,-3.5,-2.78,{h:.44,c:clair,p:bois});M.at(-3.5,.432,-2.78,.6,()=>{coupe15(M,0,0,0,1.5,OR,{cabosse:1});M.lathe(0,0,0,[[.098,.330],[0,.338]],0x3a2418,g9.mat,10);const T9=courbe29([[0,.33,0],[.02,.47,-.01],[.05,.60,-.03]],3);tige13(M,T9,.0060);for(const [h,a] of [[.42,1.2],[.48,-1.4]])feuille13(M,[.014,h,-.005],[sin(a),.6,cos(a)],[0,1,.2],.085,.030);const F9=repere13([.05,.603,-.03],[.25,.75,-.6]);for(let i=0;i<11;i++)petale13(M,F9,i*tau/11,{r:.012,L:.050,W:.018,e:.10,ouvre:.25,creux:.15,A:tons13(0xf0e6dc),B:tons13(0xffffff),faces:2,mince:true,rangs:forme13.ovale});coeur13(M,F9,.019,.012,{A:tons13(0xd8902c),B:tons13(0xf6cc50)})})
  M.at(-3.4,0,2.85,PI/2,()=>lit15(M,{w:1.12,l:1.92,C:[VIN,LIN,0xb87a48],c2:OR,bois,clair,motif:'heaume',lisere:VIN}));M.at(-2.62,0,2.02,0,()=>bottes15(M,0,0,2.4,{c:0x6a4a38,revers:0xd9c8a8,s:.62}))
  M.at(-2.4,0,-2.7,0,()=>{M.lathe(0,0,0,[[.20,0],[.215,.016],[.17,.036],[.060,.052],[.038,.085],[.046,.14],[.026,.30],[.034,.62],[.022,.86],[.036,1.02],[.028,1.10]],bois,g9.bois,11);M.lathe(0,1.10,0,[[.028,0],[.13,.018],[.185,.050],[.190,.066],[.165,.052],[0,.030]],clair,g9.bois,14);for(let i=0;i<22;i++){const a=i*2.4,q=.150+.012*sin(i*3);M.strand([[sin(a)*q,1.150+.006*(i%4),cos(a)*q],[sin(a+.55)*(q+.008),1.158+.007*(i%3),cos(a+.55)*(q+.008)],[sin(a+1.05)*q,1.150+.005*(i%2),cos(a+1.05)*q]],()=>.0052,i%3?0xc9a055:0x9a7434,g9.etoffe,3)}M.at(0,1.150,0,.6,()=>oiseau15(M,0xa9b2c2,0x707c90,1.25))})
  M.at(4.1,0,-.6,PI,()=>lit15(M,{w:1.05,l:1.95,C:[0x2a2632,0xf0e8d8],c2:OR,carres:'damier',bois:0xb8ab94,clair:0xe6dfcf,motif:'etoile',lisere:0x2a2632,drap:0xfaf6ec}));tapis15(M,3.02,-.6,.74,1.40,{fond:0xe6dcc4,bord:0x2a2632,fil:OR,motifs:['etoile'],c:0x2a2632,s:.20,semis:false});lutrin15(M,3.88,1.02,PI/2,{bois:0x3a2c30,clair:0x6a4a3c,livre:{cuir:0x24406f}})
  tonneau15(M,3.02,0,-2.92,{r:.25,h:.56});for(let i=0;i<4;i++){const a=i*1.6+.3,s=sin(a),k=cos(a);fichee15(M,3.02+s*.09,.66+.03*(i%2),-2.92+k*.09,{ry:a,rx:.15+.03*i,c:i%2?0xc99a62:0xb98350,fil:[VIN,NUIT,VERT,OR][i]})}panier15(M,2.62,0,-2.50,{r:.21,h:.19,n:12});[[0,0,VIN],[.11,.03,NUIT],[-.10,.05,OR],[.02,-.11,ROSE],[-.04,.11,LIN],[.04,.02,VERT,.11]].forEach(([a,b,c,h=0],i)=>{M.ball(2.62+a,.165+h,-2.50+b,.066,.064,.066,c,g9.cuir,8);M.lathe(2.62+a,.165+h,-2.50+b,[[.0655,-.007],[.0675,.007]],LIN,g9.etoffe,8,{rx:i,rz:i*.7})})
  meubler.lustre(M,.6,2.98,.2,.56,6,bois)}
}
//@@ biensneufs.js
'use strict'
{
 const F=furnishings,ici=()=>nidR?.bien==='pont'?['pont','clef','pont']:['heaume','etoile','heaume']
 F.banc.make=M=>{const o=livery(),m=ici();banc15(M,{w:1.70,h:1.40,fond:.60,galette:o.main,coussins:[[o.main,m[0],o.hem,o.hem],[o.two,m[1],o.main,o.hem],[o.main,m[2],o.hem,o.hem]]})}
 F.grande_table.make=M=>{const o=livery();table15(M,{w:1.8,d:.88,h:.783,chemin:{c:o.main,c2:o.hem,l:.34,L9:.17}})}
 F.tapis_rond.make=M=>{const o=livery();rond15(M,0,0,.85,{fond:mixColor(o.main,0x301018,.12),bord:mixColor(o.two,0x1c1a2a,.45),fil:o.hem,clair:0xf0dfb8})}
 F.bibliotheque.make=M=>biblio15(M)
 const cires=[[-.052,.018,.150,.0165],[.042,-.030,.105,.0165],[.040,.048,.068,.0175]]
 const neuf=(k,make,vivant)=>{const G=nidGoods[k];if(!G)return;G.make=make;if(vivant)G.vivant=vivant;furnishings[k]=G}
 neuf('chandelles',M=>{M.lathe(0,0,0,[[.086,0],[.108,.004],[.116,.016],[.110,.018],[.100,.008],[0,.006]],0xd9a441,g9.metal,20,{sz:.80});for(const [x,z,h,r] of cires)cire13(M,x,.008,z,h,r,floor(h*90));for(const s of [-1,1])M.strand(courbe29([[s*.106,.012,-.026],[s*.128,.026,-.014],[s*.128,.026,.014],[s*.106,.012,.026]],3),()=>.0042,0xd9a441,g9.metal,5)},'cires15')
 vivants29.cires15=g=>{flammes12(g,cires.map(([x,z,h,r])=>[x,.008+h+r*.30,z]),.046);return ()=>{}}
 F.pichet.make=M=>{const c=0xb9693c,c2=0xe9d8b4;tour13(M,[[.058,0,c],[.078,.012,c],[.092,.060,c],[.090,.105,c2],[.074,.140,c2],[.050,.168,c],[.044,.192,c],[.056,.222,c],[.052,.226,c],[.040,.196,0x5a2e1c],[.030,.150,0x5a2e1c]],18,{x:-.10});for(let i=0;i<9;i++){const h=i*tau/9;tache15(M,[[-.012,.106],[.012,.106],[.007,.126],[-.007,.126]],(u,v)=>{const R9=mix(.0905,.079,(v-.105)/.035)+.0008,a=h+u/R9;return {p:[-.10+sin(a)*R9,v,-cos(a)*R9],n:[sin(a),.3,-cos(a)]}},0x2f5f7a,{l:g9.email})}M.strand(courbe29([[-.148,.204,0],[-.200,.196,0],[-.208,.130,0],[-.186,.072,0]],3),u=>.0100-.002*u,c,g9.email,7);M.lathe(-.10,.196,0,[[.040,0],[0,.002]],0x7a1f2a,g9.verre,14);for(const [x,z] of [[.075,-.045],[.115,.055]]){tour13(M,[[.024,0,0xb7bdc9],[.030,.006,0xb7bdc9],[.022,.016,0xb7bdc9],[.032,.050,0xb7bdc9],[.036,.088,0xb7bdc9],[.032,.088,0xb7bdc9],[.026,.040,0x8a8f9c]],13,{g:g9.metal,x,z});M.lathe(x,.064,z,[[.0318,0],[0,.001]],0x7a1f2a,g9.verre,11)}}
 F.fruits.make=M=>{tour13(M,[[.070,0,0x7a4a2c],[.080,.010,0x7a4a2c],[.050,.026,0x7a4a2c],[.120,.056,0x9a6238],[.172,.092,0x9a6238],[.180,.100,0xb87a48],[.168,.098,0x8a5530],[.100,.060,0x6a3e24],[0,.046,0x6a3e24]],20,{g:g9.bois});const fruit=(x,y,z,r,c,k=.92)=>{M.ball(x,y,z,r,r*k,r,c,g9.email,11);M.strand([[x,y+r*k*.86,z],[x+.004,y+r*k+.016,z+.002]],()=>.0022,0x4a3020,g9.bois,3)};fruit(-.070,.112,-.045,.052,0xc23a2c);fruit(.050,.114,-.062,.050,0x9ab83c);fruit(.082,.112,.040,.052,0xd8902c);fruit(-.030,.112,.070,.050,0xc8452c);fruit(.004,.172,-.006,.050,0xd04a34);M.lathe(-.098,.092,.040,[[0,0],[.034,.012],[.040,.034],[.026,.062],[.014,.082],[0,.088]],0xc8c04c,g9.email,11,{rz:.5});for(let i=0;i<17;i++){const a=i*2.4,q=.010+.0068*i**.7,t9=i/17;baie13(M,[.118+sin(a)*q*.8+t9*.030,.118-t9*.030+.010*cos(i),-.026+cos(a)*q],.0145,i%3?0x4a2a5e:0x5e3a78)}feuille13(M,[.10,.142,-.01],[.4,.4,.5],[0,1,0],.070,.034,{})}
 F.grimoire.make=M=>livre15(M,0,0,.005,{w:.200,d:.275,cuir:0x5a1f2a,lignes:11,image:(M,p)=>{tache15(M,[[-.9,-.9],[.9,-.9],[.9,.9],[-.9,.9]],p,0x24406f,{l:g9.mat,dz:.0012});marque15(g9.mat,()=>motifs15.heaume(M,p,0xe8dcc0,0xd9a441,.95));fil15(M,[[-.9,-.9],[.9,-.9],[.9,.9],[-.9,.9],[-.9,-.9]],p,.007,0xd9a441,{l:g9.metal,dz:.0020})}})
}
function biblio15(M,{w=1.50,d=.38,h=2.16,bois=noyer13,clair=chene13}={}){
 const X=w/2,Z=d/2,r=dice(29),b=g9.bois;M.box(0,h/2+.02,Z-.020,w-.02,h-.02,.028,mixColor(bois,0,.35),g9.planche,{skip:'tu'});for(const s of [-1,1]){pave13(M,s*(X-.020),h/2+.03,0,.040,h-.06,d,bois);M.at(s*(X+.0005),0,0,s*-PI/2,()=>{for(const [y,H] of [[.355,.52],[1.36,1.42]])panneau13(M,0,y,0,d-.03,H,{c:bois,c2:clair,b:.045,chevilles:false})})}
 plateau13(M,rect13(w+.05,d+.03),0,.085,bois,{P:[[0,0],[0,.050],[-.010,.062],[-.022,.066],[-.026,.085]]});plateau13(M,rect13(w+.03,d+.03),.640,.036,clair,{});for(const s of [-1,1]){panneau13(M,s*w*.243,.362,-Z-.002,w*.462,.530,{c:bois,c2:clair,b:.052,chevilles:false});marque15(b,()=>motifs15.rose(M,mur15(s*w*.243,.362,-Z-.0018,.125),poirier13,loupe13,.9));clou13(M,[s*.034,.40,-Z-.004],[0,0,-1],.013,or13b,g9.metal,7)}
 const Y=[.676,1.060,1.425,1.780];for(const y of Y.slice(1)){pave13(M,0,y-.013,.012,w-.08,.026,d-.045,clair);listel15(M,0,y-.024,-Z+.034,w-.08,.022,.010,bois,{bouts:false})}
 const x0=-X+.048,x1=X-.048;rang13(M,x0,x0+.62,Y[0],.030,r,.33);rang13(M,x0+.92,x1,Y[0],.030,r,.33);M.lathe(x0+.77,Y[0],-.01,[[.070,0],[.074,.010],[.030,.026],[.022,.050],[.070,.085],[.082,.135],[.066,.190],[.036,.225],[.046,.250]],0x2f6f7a,g9.email,14);M.lathe(x0+.77,Y[0]+.118,-.01,[[.0815,-.012],[.0845,0],[.0815,.012]],0xe0b04c,g9.metal,14)
 rang13(M,x0,x0+.30,Y[1],.030,r,.30);for(const [a,e] of [[0,0],[.066,0],[.033,.056],[.132,0],[.099,.056]]){const x=x0+.40+a;M.lathe(x,Y[1]+.033+e,.02,[[.012,-.13],[.0300,-.131],[.0300,.125],[0,.125]],0xf0e0b8,g9.mat,7,{rx:PI/2});M.lathe(x,Y[1]+.033+e,-.06,[[.0312,-.008],[.0312,.008]],[0xb01f2e,0x1f4f8a,0x2f7a50][(a*100|0)%3],g9.etoffe,7,{rx:PI/2})}rang13(M,x0+.60,x1,Y[1],.030,r,.30)
 rang13(M,x0,x0+.72,Y[2],.030,r,.29);M.at(x0+.95,Y[2],-.01,0,()=>sculpte13(M,'crane',0,0,0,{s:.52,c:0xeadfc4,l:g9.corne,patine:.9}));rang13(M,x0+1.14,x1,Y[2],.030,r,.29)
 rang13(M,x0,x0+.24,Y[3],.030,r,.29);for(const [e,h9,c,q] of [[.24,.040,0x7a2420,.10],[.21,.034,0x1f3f6c,-.14],[.185,.036,0x2f5a40,.20]].reduce((L,[a,k,c,q])=>{L.push([a,k,c,q]);return L},[]))M.at(x0+.42,Y[3]+[0,.040,.074][[.24,.21,.185].indexOf(e)],.01,q,()=>{pave13(M,0,h9/2,0,e,h9,e*.70,c,g9.cuir,{b:.004});M.box(0,h9/2,-.004,e*.96,h9*.66,e*.71,0xf0e4c4,g9.mat,{skip:'tub'})});rang13(M,x0+.60,x1,Y[3],.030,r,.29)
 plateau13(M,rect13(w+.03,d+.02),h-.02,.110,bois,{P:[[-.012,0],[0,.016],{o:orn9.oves,c:clair},[.012,.046],{c:bois},[.044,.074],[.048,.096],[.036,.110]]});M.at(0,h+.088,-Z+.010,0,()=>decoupe13(M,miroir15([...souple15([[0,.135],[.10,.120],[.18,.070],[.32,.052],[X*.76,.036],[X-.01,.004]],2),[X-.01,0],[0,0]]),.028,bois,{b:.005}));coquille13(M,0,h+.150,-Z+.006,.048,{c:poirier13,l:b,n:7})
 M.lathe(-.42,h+.090,.03,[[.075,0],[.078,.010],[.026,.024],[.018,.050],[.030,.060]],bois,b,11);M.ball(-.42,h+.235,.03,.092,.092,.092,0x3f7fa0,g9.email,13);ring3(M,-.42,h+.235,.03,.104,.0055,0xd9a441,g9.metal,16,{rz:.42,rx:PI/2});for(const [a,u] of [[.4,.2],[2.2,-.3],[3.9,.35],[5.2,-.1]]){const c=sqrt(1-u*u);M.ball(-.42+sin(a)*c*.084,h+.235+u*.084,.03+cos(a)*c*.084,.030,.024,.030,0xb7c878,g9.email,6)}}
{let hier=0;const avant=drawRoom;drawRoom=()=>{avant();const L=roomNow?.vantaux15,d=clamp(t-hier,0,.1);hier=t;if(L)for(const p of L){const but=hypot(here.x-p.x,here.z-p.z)<p.pres?p.ouvre:0;if(!but&&!p.ang)continue;if(but&&abs(p.ang)<.04&&!p.bruit){p.bruit=true;foley(300,140,.28,.045)}if(!but&&abs(p.ang)<.04)p.bruit=false;p.ang+=(but-p.ang)*(1-Math.exp(-d*(but?7:3.2)));if(!but&&abs(p.ang)<.003)p.ang=0;p.pivot.rotation.y=p.ang}}}
{
 const R9=rooms.pont2,BOIS=0x4a2c1e,CLAIR=0x8f5f36,FER=0x4a4652,OR=0xd9a441,CORDE=0xc9ab74
 for(const f of [...R9.cotes.nord.fenetres,...R9.cotes.sud.fenetres])f.force=f.soleil?.52:.34
 R9.cotes.ouest.masques=[[-2.75,-1.45,1.3,3]];R9.cotes.est.masques=[[1.42,2.75,1.3,3]]
 fixes29.pont2={...fixes29.pont2,ouest:()=>[[-2.75,-1.15,1.0,2.5],[1.42,2.62,1.2,2.5]],est:()=>[[1.42,2.75,1.2,2.6],[-.42,-.12,1.4,2.4]],sud:()=>[[-1.3,1.3,1.2,2.6]]}
 const base=R9.fixes.map(q=>q.slice()),pose=r=>nidDe9(r)||[],libre=(r,x,z,w,d)=>!pose(r).some(o=>{const G=nidGoods[o.k];if(!G||['mur','plafond','tapis'].includes(G.kind))return false;const [a,b]=nidHalf(o),c=abs(cos(o.h)),s=abs(sin(o.h)),X=a*c+b*s,Z=a*s+b*c;return abs(o.x-x)<X+w/2&&abs(o.z-z)<Z+d/2})
 const oriel=(M,N,o)=>{M.at(0,0,N,0,()=>{M.box(0,.22,-.31,2.56,.40,.56,BOIS,g9.bois,{skip:'tufb'});for(let i=0;i<4;i++){const x=-.96+i*.64;panneau13(M,x,.235,-.602,.64,.37,{c:BOIS,c2:CLAIR,b:.050,chevilles:false});marque15(g9.bois,()=>motifs15[i%3?'pont':'clef'](M,mur15(x,.235,-.6010,.095),poirier13,loupe13,.95))}listel15(M,0,.02,-.598,2.60,.045,.020,BOIS);M.at(0,.418,-.335,0,()=>plateau13(M,rect13(2.68,.66),0,.040,CLAIR,{lt:g9.planche}));for(const s of [-1,1])M.at(s*1.300-.028,0,-.335,PI/2,()=>decoupe13(M,[[-.33,.44],[.30,.44],...souple15([[.325,.52],[.30,.62],[.20,.66],[.05,.64],[-.10,.70],[-.20,.82],[-.33,.86]],2)],.056,BOIS,{b:.006}))
   for(let i=-1;i<=1;i++)coussin13(M,i*.825,.458,-.335,.81,.60,.125,i?o.main:o.two,{creux:.14,n:7,carre:3.4,coins:.03,passe:o.hem});coussin15(M,-1.05,.735,-.140,.42,.42,.20,o.two,{rx:-1.20,rz:.10,ry:-.10,motif:'pont',c2:o.main,c3:o.hem,creux:.12,n:6,dessous:true});coussin15(M,.98,.730,-.150,.40,.40,.20,o.main,{rx:-1.16,rz:-.14,ry:.16,motif:'rose',c2:o.hem,c3:o.hem,creux:.12,n:6,dessous:true});livre15(M,.36,.572,-.36,{ry:.5,rx:-.03,w:.135,d:.185,cuir:0x2f5a40,lignes:7})})}
 const treuil=(M)=>M.at(0,0,-1.95,0,()=>{
  for(const s of [-1,1]){M.at(s*.80-.045,0,0,PI/2,()=>decoupe13(M,miroir15([[0,1.10],...souple15([[.085,1.09],[.115,1.02],[.095,.93],[.105,.80],[.170,.50],[.250,.22]],2),[.300,.10],[.340,0],[.220,0],...souple15([[.150,.20],[.080,.34],[0,.38]],2)]),.090,BOIS,{b:.010}));pave13(M,s*.80,.045,0,.150,.090,1.04,BOIS,g9.bois,{b:.012});M.lathe(s*.80,.86,0,[[.050,-.062],[.088,-.058],[.088,.058],[.050,.062]],FER,g9.metal,12,{rz:PI/2});for(const q of [-.36,.36])clou13(M,[s*.80,.092,q],[0,1,0],.020,FER,g9.metal,6)}
  pave13(M,0,.150,0,1.52,.090,.075,BOIS);M.lathe(0,.86,0,[[.120,-.700],[.176,-.695],[.176,-.500],[.150,-.480],[.150,.420],[.176,.440],[.176,.695],[.120,.700]],CLAIR,g9.bois,14,{rz:PI/2});for(const x of [-.60,.56])M.lathe(x,.86,0,[[.177,-.020],[.183,-.016],[.183,.016],[.177,.020]],FER,g9.metal,16,{rz:PI/2})
  for(let i=0;i<11;i++){const x=-.36+i*.066;M.lathe(x,.86,0,[[.150,-.032],[.176,-.024],[.187,0],[.176,.024],[.150,.032]],i%3?CORDE:mixColor(CORDE,0x5a3f20,.22),g9.etoffe,14,{rz:PI/2})}for(const s of [-1,1])M.strand([[s*.30,.88,-.186],[s*.30,.44,-.204],[s*.30,.02,-.20]],()=>.020,CORDE,g9.etoffe,6)
  M.at(-.665,.86,0,PI/2,()=>decoupe13(M,Array.from({length:32},(_,i)=>{const a=-i*tau/32,q=[.285,.300,.335,.262][i%4];return [sin(a)*q,cos(a)*q]}),.040,FER,{l:g9.metal,b:.004}));M.strand(courbe29([[-.655,1.24,.16],[-.655,1.21,.05],[-.655,1.17,-.02]],3),u=>.022-.008*u,FER,g9.metal,6);M.strand([[-.655,1.24,.16],[-.80,1.24,.16]],()=>.014,FER,g9.metal,6)
  for(const s of [-1,1]){M.cyl(s*.98,.86,0,.026,.026,.26,FER,g9.metal,9,{rz:PI/2});M.at(s*1.085,.86,0,0,()=>{M.strand(courbe29([[0,-.03,0],[0,.10,.03],[0,.24,.02],[0,.34,0]],3),()=>.021,FER,g9.metal,7);M.ball(0,0,0,.040,.040,.040,FER,g9.metal,8)},{rx:s*.5});const y=.86+.34*cos(.5),z=s*.34*sin(.5);M.lathe(s*1.085,y,z,[[.012,0],[.026,.020],[.030,.090],[.024,.160],[.030,.215],[.016,.235],[0,.237]],0xb98350,g9.bois,9,{rz:-s*PI/2})}
  M.box(0,.012,-.16,1.30,.020,.74,0x140e0c,g9.mat,{skip:'u'});for(let i=0;i<8;i++)pave13(M,-.56+i*.16,.032,-.16,.030,.026,.74,FER,g9.metal,{b:.005});for(const z of [-.50,-.16,.18])pave13(M,0,.036,z,1.34,.026,.034,FER,g9.metal,{b:.005});for(const s of [-1,1]){pave13(M,s*.69,.030,-.16,.085,.060,.88,0xc8b896,g9.pierre,{b:.012});pave13(M,0,.030,-.16+s*.425,1.46,.060,.085,0xc8b896,g9.pierre,{b:.012})}
  M.at(.14,1.030,.01,0,()=>{M.lathe(0,0,0,[[.075,-.010],[.128,.010],[.150,.050],[.138,.078],[.112,.070],[.080,.036],[0,.026]],0xa9803c,g9.etoffe,14);for(let i=0;i<26;i++){const a=i*2.4,q=.128+.018*sin(i*3.1),y=.022+.013*(i%5);M.strand([[sin(a)*q,y,cos(a)*q],[sin(a+.55)*(q+.014),y+.012,cos(a+.55)*(q+.014)],[sin(a+1.1)*(q+.004),y+.002,cos(a+1.1)*(q+.004)]],()=>.0050,i%3?0xc9a055:0x8f6c30,g9.etoffe,3)}M.at(-.012,.040,.004,.9,()=>oiseau15(M,0xb4bccb,0x7c88a0,1.25));M.ball(.066,.062,-.050,.022,.028,.022,0xf6f0e2,g9.email,7)})
  M.at(-.80,1.098,.0,-.7,()=>oiseau15(M,0x8f9ab2,0x5c6784,1.15))})
 const murs={
  ouest(M){
   M.strand(courbe29([[-.02,1.44,1.02],[-.10,1.50,1.02],[-.17,1.47,1.02],[-.17,1.41,1.02]],3),()=>.011,FER,g9.metal,6);lanterne15(M,-.17,1.02,1.02,{s:1.0,ry:.4})
   patere15(M,-2.10,1.80,-.02,1.14,[-.40,0,.40],{bois:BOIS,clair:CLAIR});cape15(M,-2.50,1.74,-.09,{w:.48,h:1.18,c:0x2f4a5e,d:OR,plis:4});chapeau15(M,-2.10,1.80,-.13,{c:0x54402c,ruban:0x2f4a5e,plume:0xe8dcc0,rx:-1.36,rz:-.2});M.at(-1.70,1.775,-.125,0,()=>{ring3(M,0,-.075,0,.062,.0065,FER,g9.metal,16,{rx:PI/2});for(let i=0;i<4;i++)M.at(0,-.135,0,0,()=>{M.box(0,-.085,0,.014,.17,.012,i%2?OR:FER,g9.metal);ring3(M,0,.012,0,.024,.006,i%2?OR:FER,g9.metal,9,{rx:PI/2});M.box(.020,-.150,0,.032,.030,.010,i%2?OR:FER,g9.metal)},{rz:(i-1.5)*.20})});bottes15(M,-2.42,-.20,.12,{c:0x3a2a20})
   for(const [u,y] of [[-1.31,1.92],[1.62,1.92]]){M.strand(courbe29([[u,y+.30,-.01],[u,y+.36,-.10],[u,y+.32,-.22],[u,y+.24,-.24]],3),()=>.012,FER,g9.metal,6);M.lathe(u,y+.26,-.012,[[.012,-.05],[.030,-.045],[.030,.045],[.012,.05]],FER,g9.metal,8);lanterne15(M,u,y-.17,-.24,{s:1.12})}
   M.at(2.20,1.84,-.03,0,()=>{decoupe13(M,miroir15([...souple15([[0,.33],[.14,.315],[.27,.325],[.275,.08],[.205,-.17],[0,-.36]],2)]),.034,0x24406f,{l:g9.email,b:.012,dos:false});motifs15.pont(M,mur15(0,.02,-.0010,.205),0xf0e2c2,OR,.95);clous13(M,[[-.24,.285,-.003],[0,.295,-.003],[.24,.285,-.003]],[0,0,-1],{pas:.08})})},
  est(M){tablette15(M,2.08,1.46,-.02,1.20,.24,{c:CLAIR,bois:BOIS});M.at(1.86,1.50,-.14,0,()=>M.at(0,0,0,.35,()=>{M.lathe(0,.040,0,[[.036,-.27],[.040,-.26],[.040,-.06],[.036,-.05]],0x6a3a26,g9.cuir,12,{rz:PI/2});M.lathe(0,.040,0,[[.030,-.05],[.031,.12],[.036,.125],[.036,.140],[.026,.142],[.026,.27],[.032,.275],[.032,.290],[.018,.292],[0,.288]],OR,g9.metal,12,{rz:PI/2});M.lathe(0,.040,0,[[.041,-.275],[.044,-.262],[.041,-.250]],OR,g9.metal,12,{rz:PI/2})}));M.at(2.38,1.46,-.13,0,()=>{for(const y of [0,.185])M.lathe(0,y,0,[[.060,0],[.064,.008],[.060,.018],[0,.018]],BOIS,g9.bois,11);for(let i=0;i<3;i++){const a=i*tau/3;M.cyl(sin(a)*.050,.10,cos(a)*.050,.0055,.0055,.17,OR,g9.metal,6)}M.lathe(0,.018,0,[[.034,0],[.042,.030],[.030,.066],[.006,.084],[.030,.102],[.042,.138],[.034,.168]],0xd4e6ea,g9.verre,11);M.lathe(0,.020,0,[[.030,0],[.020,.026],[0,.042]],0xe0bc74,g9.mat,9)});for(const [x,e,c] of [[2.58,0,0xb01f2e],[2.63,.058,0x1f4f8a]]){M.lathe(x-.02,1.495+e,-.13,[[.012,-.11],[.034,-.112],[.034,.11],[0,.11]],0xf0e0b8,g9.mat,8,{rx:PI/2});M.lathe(x-.02,1.495+e,-.17,[[.0352,-.008],[.0352,.008]],c,g9.etoffe,8,{rx:PI/2})}
   M.at(2.08,2.13,-.030,0,()=>{cadre13(M,0,0,0,rect13(.98,.60),[[.050,0],{c:BOIS,l:g9.bois},[.050,.018],[.038,.030],{c:OR,l:g9.metal,o:orn9.corde},[.012,.022],{c:BOIS,l:g9.bois},[-.002,.008]]);face13(M,[[-.49,-.30,-.008],[.49,-.30,-.008],[.49,.30,-.008],[-.49,.30,-.008]],[0,0,-1],[[-.49,-.3],[.49,-.3],[.49,.3],[-.49,.3]],0xeeddb4,g9.mat);marque15(g9.mat,()=>motifs15.pont(M,(a,b)=>({p:[a*.36,b*.24+.010,-.0092],n:[0,0,-1]}),0x7a4a34,0x9a3a2c,.95));ecrit15(M,'Le Pont',.16,.215,.058,-.0094,{c:0x5a3024});for(const [x,y,l] of [[.42,.06,.10],[.42,.02,.07],[-.32,.10,.11],[-.32,.06,.08],[-.32,-.12,.10]])trait15(M,[[x,y],[x-l,y+.002]],-.0094,.0035,0x6a5648)})
   M.strand(courbe29([[-.27,2.22,-.01],[-.27,2.28,-.10],[-.27,2.24,-.20],[-.27,2.17,-.22]],3),()=>.012,FER,g9.metal,6);lanterne15(M,-.27,1.75,-.22,{s:1.12})},
  sud(M){tableau15(M,.10,1.90,-.03,1.24,.70,(M,z)=>{ecrit15(M,'Passages',.55,.215,.088,z);baton15(M,.54,.095,.070,z,38,{w:.0038});ecrit15(M,'Herse',.55,-.075,.066,z,{c:0x9cc4e0});ecrit15(M,'0 fois',.14,-.075,.066,z,{c:0xf0d070});trait15(M,[[.55,-.115],[.10,-.110],[-.22,-.117]],z,.0035,0x9cc4e0);ecrit15(M,'Pigeons',.55,-.235,.066,z,{c:0xe89a90});baton15(M,.06,-.232,.062,z,7,{w:.0036,c:0xe89a90})},{bois:BOIS})
   M.at(-.86,2.20,-.02,0,()=>{M.strand(courbe29([[0,-.10,-.01],[0,.12,-.05],[0,.20,-.16],[0,.17,-.27]],3),()=>.015,FER,g9.metal,6);M.strand([[0,.02,-.02],[0,.15,-.20]],()=>.009,FER,g9.metal,5);tour13(M,[[.018,.150,OR],[.050,.140,OR],[.070,.100,OR],[.078,.030,OR],[.108,-.040,OR],[.120,-.055,OR],[.108,-.060,OR],[.085,-.020,OR]],16,{g:g9.metal,z:-.27});M.ball(0,-.062,-.27,.022,.026,.022,FER,g9.metal,7);M.strand(courbe29([[0,-.085,-.27],[.012,-.30,-.262],[-.008,-.55,-.268],[0,-.74,-.262]],3),()=>.0085,CORDE,g9.etoffe,5);M.ball(0,-.755,-.262,.022,.026,.022,CORDE,g9.etoffe,7)})
   M.at(.98,1.92,-.075,0,()=>{M.strand(courbe29([[-.10,.17,0],[-.13,.02,-.01],[-.05,-.12,-.02],[.09,-.10,-.02],[.15,.05,-.01]],4),u=>.012+.040*u*u,0xd8c49a,g9.corne,9);M.lathe(.158,.075,-.008,[[.050,0],[.060,.010],[.058,.024],[.044,.020]],OR,g9.metal,11,{rz:-.35});M.strand(courbe29([[-.10,.17,0],[.02,.30,.02],[.15,.10,0]],3),()=>.0055,0x7a2a30,g9.etoffe,4);clou13(M,[.02,.28,.012],[0,0,-1],.012,FER,g9.metal,6)})}}
 const couchette=M=>M.at(3.90,0,-2.45,0,()=>{M.box(0,.20,.02,2.08,.36,.60,BOIS,g9.bois,{skip:'tub'});M.at(0,0,0,PI,()=>{for(let i=0;i<3;i++){panneau13(M,-.69+i*.69,.215,-.322,.67,.31,{c:BOIS,c2:CLAIR,b:.045,chevilles:false});ring3(M,-.69+i*.69,.205,-.335,.028,.005,OR,g9.metal,10,{rx:PI/2});clou13(M,[-.69+i*.69,.236,-.324],[0,0,-1],.010,OR,g9.metal,6)}listel15(M,0,.010,-.318,2.10,.040,.018,BOIS);listel15(M,0,.378,-.318,2.10,.030,.020,CLAIR)});for(const s of [-1,1])M.at(s*1.050-.026,0,0,PI/2,()=>decoupe13(M,[[-.33,0],[.33,0],...souple15([[.33,.40],[.315,.54],[.22,.60],[.02,.58],[-.16,.66],[-.33,s>0?.92:.74]],2)],.052,BOIS,{b:.007}));M.at(0,-.115,0,PI/2,()=>literie15(M,{w:.60,l:2.02,C:[0x2f4a5e,0xe6dac0,0xa8583c],c2:OR,lisere:0x2f4a5e,carres:'fleurs',couette:.56}))})
 const cordages=(M,o)=>M.at(-3.90,0,-2.46,0,()=>{M.box(0,.21,.02,2.40,.38,.56,BOIS,g9.bois,{skip:'tub'});M.at(0,0,0,PI,()=>{for(let i=0;i<4;i++)panneau13(M,-.90+i*.60,.225,-.302,.60,.33,{c:BOIS,c2:CLAIR,b:.045,chevilles:false});listel15(M,0,.010,-.298,2.44,.040,.018,BOIS)});M.at(0,.405,0,0,()=>plateau13(M,rect13(2.50,.64),0,.036,CLAIR,{lt:g9.planche}));for(const s of [-1,1])pave13(M,s*1.215,.21,.02,.040,.38,.57,BOIS)
   coussin13(M,.62,.441,-.01,1.10,.54,.105,o.main,{creux:.10,n:7,carre:3.2,coins:.03,passe:o.hem});coussin15(M,1.00,.690,-.12,.38,.38,.19,o.two,{rx:PI-1.95,ry:PI,rz:.12,motif:'clef',c2:o.main,c3:o.hem,creux:.12,n:6,dessous:true});corde15(M,-.86,.441,.02,{r:.155,e:.019,n:5});M.at(-.36,.441,.05,.5,()=>{for(const [i,c] of [0xb8332c,0xf0e2c2,0x24406f].entries())M.at(.012*i,.022+i*.040,0,.10*(i-1),()=>coussin13(M,0,-.02,0,.30,.22,.044,c,{passe:null,l:g9.etoffe,n:4,creux:0}))});lanterne15(M,-.14,.441,.16,{s:.95});M.at(-.62,.441,-.16,0,()=>{for(let i=0;i<3;i++)M.lathe(-.10+i*.012,.026+i*.046,0,[[.010,-.17],[.025,-.172],[.025,.17],[0,.17]],[0xf0e0b8,0xe6d2a4,0xf0e0b8][i],g9.mat,7,{rz:PI/2,ry:.1*i})})})
 const vieux=R9.garnir;R9.garnir=r=>{
  if(!layered||R.software){r.fixes=base;vieux.call(r,r);return}
  r.hauts=[];plafond9(r);const o=livery(),N=r.d/2,M=new Huchier15(r);r.fixes=base.map(q=>q.slice());M.at(r.x,0,r.z,0,()=>{oriel(M,N,o);treuil(M);if(libre(r,3.90,-2.45,2.2,.72)){couchette(M);r.fixes.push([3.90,-2.47,2.2,.66]);r.couchette15=true}if(libre(r,-3.90,-2.46,2.56,.72)){cordages(M,o);r.fixes.push([-3.90,-2.47,2.56,.66]);r.cordages15=true}})
  {const m=murDe(r,'ouest'),c=cos(m.ry),q=sin(m.ry),u=-.55,g=group(r.murs.ouest,m.x+c*(u-.585)+q*.115,0,m.z-q*(u-.585)+c*.115),V9=new Huchier15(r);g.rotation.y=m.ry;const p=group(g);vantail15(V9,1.17,2.235,true,0x6a4128);V9.build(p,{cast:false});r.vantaux15=[{pivot:p,x:m.x+c*u,z:m.z-q*u,pres:1.75,ouvre:-1.60,ang:0}]}
  M.build(town);feux15(group(town),M.feux);for(const [x,z,w,d] of r.fixes)wall(r.x+x,r.z+z+(z===base[0][1]?0:.0),w-.1,d-.04,false)
  for(const c in murs){const m=murDe(r,c),W=new Huchier15(r),B=new Mason();W.at(m.x,0,m.z,m.ry,()=>B.at(m.x,0,m.z,m.ry,()=>murs[c](W,B)));if(W.n)W.build(r.murs[c],{cast:false});if(B.n)B.build(r.murs[c],{cast:false});feux15(r.murs[c],W.feux)}}
}
{
 const avant=biens.liste.pont.meubles.pont2.map(o=>({...o})),neuf=[{k:'grande_table',x:-2.6,z:.35,h:0},{k:'banc',x:-2.6,z:1.35,h:0},{k:'banc',x:-2.6,z:-.65,h:PI},...avant.filter(o=>!['grande_table','banc'].includes(o.k)),{k:'chandelles',x:-2.62,z:.55,h:0},{k:'pichet',x:-3.12,z:.38,h:.2},{k:'fruits',x:-2.02,z:.36,h:0},{k:'grimoire',x:-2.60,z:.14,h:PI}]
 biens.liste.pont.meubles.pont2=neuf;const pareil=(A,B)=>A.length===B.length&&A.every((o,i)=>['k','x','z','h'].every(c=>typeof o[c]==='number'?abs(o[c]-(B[i][c]||0))<.02:o[c]===B[i][c]))
 const ouvrir=biens.ouvrir;biens.ouvrir=function(id,...q){if(id==='pont'&&nid.salles?.pont2&&pareil(nid.salles.pont2,avant))nid.salles.pont2=neuf.map(o=>({...o}));return ouvrir.call(this,id,...q)}
}
//@@ premiers.js
'use strict'
{
 const B=g9.bois,F=g9.metal,E=g9.email,D=g9.etoffe,fer=0x4a4652,laiton=0xd9a441,etain=0xb7bdc9,lin=0xf4ecda,mie=0xf2d49a,croute=0xc07c34
 const cires={},feu=(M,k,q)=>{const p=M.point(...q);(cires[k]??=[]).push([p.x,p.y,p.z,1])}
 const refait=(k,make,vivant)=>{const G=nidGoods[k];if(!G)return;G.make=M=>{cires[k]=[];make(M)};if(vivant){vivants29['premier_'+k]=vivant===true?g=>{if(cires[k]?.length)flammes12(g,cires[k],.046);return ()=>{}}:vivant;G.vivant='premier_'+k}furnishings[k]=G}
 const assiette=(M,x,y,z,r=.105,c=etain,g=F)=>tour13(M,[[r*.55,0,c],[r*.62,.004,c],[r*.95,.014,c],[r,.018,c],[r*.97,.021,c],[r*.62,.009,c],[0,.007,c]],18,{g,x,y,z})
 const gobelet=(M,x,y,z,c=etain,vin=0x7a1f2a)=>{tour13(M,[[.024,0,c],[.030,.006,c],[.022,.016,c],[.031,.048,c],[.036,.086,c],[.032,.086,c],[.026,.040,0x8a8f9c]],13,{g:F,x,y,z});M.lathe(x,y+.064,z,[[.0318,0],[0,.001]],vin,g9.verre,11)}
 const cruche=(M,x,y,z,s=1,c=0x3f6f9a,c2=0xf0ead8,ry=0)=>M.at(x,y,z,ry,()=>{tour13(M,[[.046,0,c],[.056,.010,c],[.074,.058,c],[.076,.098,c],[.056,.142,c],[.038,.170,c],[.038,.190,c],[.048,.218,c],[.043,.219,c],[.031,.186,mixColor(c,0,.4)]],18,{g:E});for(const [r,h] of [[.0772,.080],[.0392,.180]])M.lathe(0,0,0,[[r,h-.006],[r+.0014,h],[r,h+.006]],c2,E,18);for(let i=0;i<8;i++){const a=i*tau/8;tache15(M,[[-.011,.092],[0,.078],[.011,.092],[0,.112]],(u,v)=>{const R9=mix(.0768,.0735,clamp((v-.078)/.034))+.0006,h=a+u/R9;return {p:[sin(h)*R9,v,-cos(h)*R9],n:[sin(h),.15,-cos(h)]}},c2,{l:E})}M.strand(courbe29([[-.040,.196,0],[-.092,.198,0],[-.108,.142,0],[-.082,.082,0],[-.066,.070,0]],3),u=>.0092-.002*u,c,E,7)},{s})
 const miche=(M,x,y,z,s=1,ry=0)=>M.at(x,y,z,ry,()=>{M.ball(0,.034,0,.100,.050,.078,croute,g9.mat,14,{shade:.42});for(const q of [-.045,0,.045])nappe13(M,4,1,(u,v)=>{const Z=(u-.5)*.096,X=q+(v-.5)*.015*(1-abs(u*2-1)**2)+Z*.30;return [X,.0352+.0496*sqrt(max(0,1-(X/.100)**2-(Z/.078)**2)),Z]},mie,g9.mat)},{s})
 const petitpain=(M,x,y,z,h=0)=>{M.ball(x,y+.026,z,.044,.030,.036,0xcf8a40,g9.mat,10,{ry:h,shade:.35});M.strand([[x-.024*cos(h),y+.0540,z+.024*sin(h)],[x+.024*cos(h),y+.0540,z-.024*sin(h)]],()=>.0032,mie,g9.mat,3)}
 const pomme=(M,x,y,z,c,r=.040)=>{M.ball(x,y+r*.9,z,r,r*.92,r,c,E,12);M.strand([[x,y+r*1.72,z],[x+.004,y+r*2.1,z+.002]],()=>.0022,0x4a3020,B,3)}
 const fromage=(M,x,y,z,ry=0)=>M.at(x,y,z,ry,()=>{const a0=.5,arc=tau*.80;M.lathe(0,0,0,[[.086,0],[.092,.008],[.092,.046],[.084,.056]],0xd8463a,g9.mat,20,{arc,from:a0});M.lathe(0,0,0,[[.084,.0562],[0,.0562]],0xf6d060,g9.mat,20,{arc,from:a0});for(const h of [a0,a0+arc])face13(M,[[0,.002,0],[sin(h)*.089,.002,-cos(h)*.089],[sin(h)*.086,.056,-cos(h)*.086],[0,.056,0]],[h<1?-cos(h):cos(h),0,h<1?-sin(h):sin(h)],[[0,0],[.09,0],[.09,.05],[0,.05]],0xf2c650,g9.mat);for(const [r,q] of [[.034,.030],[.062,.018]])for(const h of [a0,a0+arc])M.ball(sin(h)*r,q,-cos(h)*r,.0075,.0075,.0075,0xd9a83a,g9.mat,6)})
 const planche=(M,x,y,z,w,d,ry=0)=>M.at(x,y,z,ry,()=>{plateau13(M,rect13(w,d,.03,3),0,.018,0xb98350,{});M.lathe(w/2-.03,.0184,0,[[.010,0],[.013,.0012],[.010,.0016]],0x5a3a22,B,10)})
 const couteau=(M,x,y,z,ry=0)=>M.at(x,y,z,ry,()=>{M.box(0,.003,-.045,.013,.003,.100,etain,F);pave13(M,0,.006,.040,.015,.011,.075,0x5a3420,B,{b:.003})})
 const couvert=(M,x,y,z,ry=0,{pain=false}={})=>M.at(x,y,z,ry,()=>{assiette(M,0,0,0);gobelet(M,-.135,0,.050);couteau(M,.125,0,-.005);if(pain)petitpain(M,-.135,0,-.060,.6)})
 const nappe26=(M,X,Z,y,H,c,ourlet,{plis=24,coin=.10}={})=>{const C=rect13(2*X,2*Z,.05,3),L=ligne13([...C,C[0]].map(p=>[p[0],0,p[1]])),k9=(x,z)=>Math.exp(-(((X-abs(x))**2+(Z-abs(z))**2)/.010)),f=(u,v)=>{const [x,,z]=L(u),a=L((u+.004)%1),q=L((u+.996)%1),l=hypot(a[0]-q[0],a[2]-q[2])||1,nx=(a[2]-q[2])/l,nz=-(a[0]-q[0])/l,k=k9(x,z),pli=(sin(u*tau*plis)+.35*sin(u*tau*11+1.3))*(1-k),h=H+coin*k+.006*sin(u*tau*plis+.8),w=v**.62*(.022+.020*pli*(.45+.55*v)+.030*k);return [x+nx*w,y-h*v,z+nz*w]},ton=(u,v)=>.84+.25*sin(u*tau*plis)*min(1,v*2.2)
  for(const [v0,v1,nv,cc] of [[0,.76,3,c],[.76,.90,1,ourlet],[.90,1,1,c]])nappe13(M,96,nv,(u,v)=>f(u,mix(v0,v1,v)),cc,D,{centre:[0,y-.3,0],boucle:true,e:.0015,k:(u,v)=>ton(u,mix(v0,v1,v)),uv:(u,v)=>[u*5,-mix(v0,v1,v)*.25]});nappe13(M,40,1,(u,v)=>{const p=f(u,v);return [p[0]*.992,p[1],p[2]*.992]},mixColor(c,0x8a7a60,.3),D,{centre:[0,y-.3,0],boucle:true,dedans:true,k:()=>.62});fond13(M,C,y+.0015,c,D)}
 refait('chaise',M=>chaise15(M,{h:.48,w:.52,d:.50,H:1.08}))
 refait('tabouret',M=>tabouret15(M,0,0,{h:.42,r:.225}))
 refait('lit',M=>{const o=livery();M.at(-.38,0,.03,0,()=>lit15(M,{w:1.06,l:2.02,tete:1.14,pied:.62,motif:'etoile',C:[o.main,0xf0e2c2,o.two],c2:o.hem,lisere:o.main}))
  tapis15(M,.58,-.12,.62,1.02,{motifs:['etoile'],fond:o.two,bord:o.main,fil:o.hem,s:.20,semis:false});gueridon15(M,.60,.80,{r:.205,h:.56});M.at(.60,.5545,.80,0,()=>{feu(M,'lit',bougie15(M,-.055,0,.045,{h:.105}));M.at(.060,0,-.050,.45,()=>{for(const s of [0,1])pave13(M,0,.004+s*.030,0,.130,.006,.180,0x7a2420,g9.cuir,{b:.002});M.box(.003,.019,0,.120,.025,.170,0xf0e4c4,g9.mat,{skip:'ub'});pave13(M,-.064,.019,0,.006,.034,.180,0x6a1e1c,g9.cuir,{b:.002});M.lathe(0,.0375,0,[[.018,0],[.020,.0015],[.014,.003]],laiton,F,10)})});bottes15(M,.52,-.68,.35,{c:0x5a3a28,revers:0xa8693c})},true)
 refait('gueridon',M=>{gueridon15(M,0,0,{r:.31,h:.70});M.at(0,.6945,0,0,()=>{feu(M,'gueridon',bougie15(M,.055,0,.080,{h:.165,r:.019}))
  M.at(-.105,0,-.060,.38,()=>{pave13(M,0,.0035,0,.165,.005,.105,0xf4e8cc,g9.mat,{b:.001});for(const s of [-1,1])trait15m(M,[[s*.080,.0068,-.050],[0,.0070,.012]]);tour13(M,[[.016,0,0xa8282c],[.017,.003,0xb8333a],[.012,.005,0xc9454a],[0,.0044,0xb8333a]],12,{g:E,x:0,y:.0062,z:.010})})
  M.at(.130,0,-.115,-.5,()=>{ring3(M,0,.005,0,.030,.0036,fer,F,16);for(const [a,l,c] of [[.5,.085,laiton],[1.1,.070,fer]])M.at(0,.0045,0,a,()=>{M.strand([[.028,0,0],[.028+l,0,0]],()=>.0042,c,F,6);ring3(M,.022,.001,0,.0120,.0034,c,F,10);for(const q of [0,.014])M.box(.022+l-q,0,.010,.005,.004,.014,c,F)})})})},true)
 const trait15m=(M,P)=>M.strand(P,()=>.0009,0xb8a27a,g9.mat,3)
 refait('table_nappe',M=>{const o=livery(),X=.66,y=.770;for(const s of [-1,1])for(const k of [-1,1])pied15(M,s*(X-.09),k*(X-.09),y-.03,.036,noyer13,10);nappe26(M,X,X,y,.27,0xf6f0e2,o.main,{plis:26,coin:.11})
  {const r=.60,P=[[0,-r],[r,0],[0,r],[-r,0]];M.color(o.main);facette9(M,P.map(p=>[p[0],y+.0032,p[1]]),[0,1,0],P,g9.velours);for(const [q,w,c] of [[.93,.016,o.hem],[.80,.006,o.hem]])galon13(M,[...P,P[0]].map(p=>[p[0]*q,y+.0035,p[1]*q]),w,[0,1,0],c,D,{dz:.0012,o:w>.01?orn9.corde:0});marque15(D,()=>motifs15.etoile(M,plat15(0,y+.0040,0,.17),o.hem,0xf6f0e2))}
  M.at(0,y+.003,0,0,()=>{for(let i=0;i<4;i++){const a=i*PI/2;M.at(sin(a)*.475,0,-cos(a)*.475,-a,()=>couvert(M,0,0,0,0,{pain:i%2===0}))}
   tour13(M,[[.070,0,etain],[.076,.008,etain],[.026,.022,etain],[.022,.060,etain],[.095,.086,etain],[.150,.112,etain],[.157,.118,etain],[.145,.116,etain],[.080,.094,0x8a8f9c],[0,.088,0x8a8f9c]],22,{g:F});for(const [x,z,h,c] of [[-.055,-.035,.098,0xc23a2c],[.050,-.050,.098,0x9ab83c],[.062,.040,.098,0xd8902c],[-.035,.060,.098,0xc8452c],[.004,-.002,.150,0xd04a34]])pomme(M,x,h,z,c,.042)
   cruche(M,-.250,0,.115,1.0,0x3f6f9a,0xf0ead8,.6);for(const s of [-1,1])feu(M,'table_nappe',bougie15(M,s*.215,0,-.150,{h:.150}))})},true)
 refait('banquet',M=>{const o=livery(),y=.785;M.at(0,0,0,PI/2,()=>{table15(M,{w:2.56,d:.78,h:y,chemin:{c:o.main,c2:o.hem,l:.26,L9:.17}})
   for(const s of [-1,1])M.at(0,0,s*.555,0,()=>{plateau13(M,rect13(2.20,.235,.02,2),.405,.045,chene13,{});for(const q of [-1,1])M.at(q*.86-.025,0,0,PI/2,()=>decoupe13(M,miroir15([[0,.405],[.095,.405],...souple15([[.085,.300],[.060,.210],[.085,.110]],2),[.112,0],[.060,0],...souple15([[.040,.050],[0,.072]],2)]).reverse(),.050,noyer13,{b:.006}));pave13(M,0,.250,0,1.76,.060,.030,noyer13)})
   M.at(0,y+.005,0,0,()=>{
    planche(M,-.02,0,0,.52,.29);M.at(-.02,.018,0,.12,()=>sculpte13(M,'roti',0,0,0,{s:1.28,c:0xb8642a,l:E,patine:.9,teinte:(x,q,z,k)=>q>.135?0x8f4318:q>.09?0xa9551f:q<.045||k<.45?0xd08a3c:0xbd6a28}));for(const [x,z,c] of [[-.235,-.085,0xc8452c],[-.225,.080,0x9ab83c],[.190,.095,0xd8902c],[.200,-.090,0xc23a2c]])pomme(M,x,.018,z,c,.034)
    miche(M,.560,0,.075,1.15,.4);miche(M,.720,0,-.060,1.0,-.5);fromage(M,-.560,0,-.050,.8);planche(M,-.560,-.002,-.050,.26,.24,.2);cruche(M,.420,0,-.135,1.15,0xa8573a,0xf0dfb8,2.4);cruche(M,-.830,0,.090,1.15,0xa8573a,0xf0dfb8,-.5)
    for(const [x,s] of [[.300,1],[-.350,-1]])feu(M,'banquet',bougie15(M,x,0,s*.055,{h:.170}))
    for(const s of [-1,1])for(const [i,x] of [-.92,-.32,.30,.90].entries())M.at(x,0,s*.285,s>0?PI:0,()=>{tour13(M,[[.040,0,0x9a6238],[.048,.006,0x9a6238],[.080,.036,0x9a6238],[.086,.050,0xb87a48],[.079,.050,0x8a5530],[.040,.016,0x6a3e24],[0,.012,0x6a3e24]],16,{g:B});M.lathe(0,.034,0,[[.072,0],[0,.002]],[0xc8863a,0xa8482c,0x9aa04a][(i+(s>0?1:0))%3],E,14);gobelet(M,-.130,0,.030,i%2?laiton:etain);M.strand(courbe29([[.020,.046,.010],[.070,.066,-.020],[.115,.074,-.050]],3),()=>.0046,0xb98350,B,5)})})})},true)
 refait('commode',M=>{const X=.285,Z=.245,h=.560;for(const s of [-1,1])for(const k of [-1,1])pied15(M,s*X,k*Z,h,.027,noyer13,9);for(const s of [-1,1])pave13(M,s*X,.115,0,.030,.036,2*Z,noyer13);pave13(M,0,.115,0,2*X,.036,.030,noyer13);M.lathe(0,.134,0,[[.020,0],[.030,.012],[.018,.030],[0,.036]],chene13,B,9)
  M.box(0,h+.070,.004,2*X+.044,.140,2*Z+.030,mixColor(noyer13,0,.25),B,{skip:'uf'});panneau13(M,0,h+.070,-Z-.026,2*X+.056,.140,{c:noyer13,c2:chene13,b:.028,chevilles:false});for(const s of [-1,1]){M.at(s*(X+.0285),0,0,s*-PI/2,()=>panneau13(M,0,h+.070,0,2*Z+.052,.140,{c:noyer13,c2:chene13,b:.030,chevilles:false}));clou13(M,[s*.110,h+.070,-Z-.024],[0,0,-1],.015,laiton,F,9)}listel15(M,0,h-.010,-Z-.026,2*X+.060,.022,.014,noyer13)
  plateau13(M,rect13(2*X+.090,2*Z+.090,.012,2),h+.140,.028,chene13,{})
  M.at(0,h+.214,-.075,0,()=>{pave13(M,0,0,0,.560,.022,.375,chene13);pave13(M,0,.020,-.184,.560,.030,.018,noyer13);livre15(M,.010,.012,.005,{w:.165,d:.235,cuir:0x24406f,lignes:9})},{rx:-.30});for(const s of [-1,1])M.at(s*.272-.008,h+.168,-.075,PI/2,()=>decoupe13(M,[[-.180,0],[.180,0],[.180,.090],[-.180,-.004+.012]],.016,noyer13,{b:.003}))
  M.at(0,h+.168,.195,0,()=>{for(const x of [-.292,0,.292])pave13(M,x,.075,.010,.016,.150,.120,noyer13);pave13(M,0,.156,.010,.620,.018,.136,chene13);M.box(0,.075,.066,.590,.150,.010,mixColor(noyer13,0,.3),B);for(let i=0;i<4;i++)M.box(-.235+i*.026,.055,.005,.018,.105-.012*(i%3),.085,[0x7a2420,0x2f5a40,0xb0862c,0x2a4a7c][i],g9.cuir);for(const [x,y,c] of [[.085,.022,0xf0e4c4],[.150,.022,0xe6d2a4],[.118,.062,0xf0e4c4]]){M.lathe(x,y,.010,[[0,-.060],[.0205,-.060],[.0205,.050],[0,.050]],c,g9.mat,9,{rx:PI/2});M.lathe(x,y,-.030,[[.0212,-.004],[.0212,.004]],0xa8282c,D,9,{rx:PI/2})}
   M.at(0,.165,.004,0,()=>{tour13(M,[[.032,0,0x2f5f7a],[.036,.006,0x2f5f7a],[.034,.028,0x2f5f7a],[.016,.040,0x2f5f7a],[.018,.046,0x2f5f7a],[.012,.045,0x15131c],[0,.040,0x15131c]],14,{g:E,x:.170});if(typeof plume13==='function')plume13(M,[[.170,.042,0],[.190,.115,-.010],[.225,.190,-.012],[.290,.245,.004]],.026,0xf4ecda);feu(M,'commode',bougie15(M,-.200,0,0,{h:.120}))})})},true)
 refait('coffre',M=>coffre15(M,{w:.88,d:.62,h:.70}))
 const rond=(r,n=20)=>Array.from({length:n},(_,i)=>[sin(i*tau/n)*r,-cos(i*tau/n)*r]),robinet=(M,x,y,z)=>{M.lathe(x,y,z,[[.020,0],[.024,.008],[.013,.016],[.012,.060],[.020,.068],[.020,.078],[.011,.084],[.011,.110]],laiton,F,10,{rx:-PI/2});M.strand(courbe29([[x,y,z-.092],[x,y-.002,z-.112],[x,y-.034,z-.116]],3),()=>.0095,laiton,F,7);M.strand([[x,y+.012,z-.074],[x,y+.044,z-.074]],()=>.0050,laiton,F,6);M.strand([[x-.022,y+.046,z-.074],[x+.022,y+.046,z-.074]],()=>.0062,laiton,F,6)}
 refait('tonneau',M=>{tonneau15(M,0,0,0,{r:.42,h:.92,plein:chene13});M.at(0,.868,0,.4,()=>{plein13(M,rond(.362,22),.003,0xa9743c,g9.planche);pave13(M,0,.014,0,.60,.022,.070,noyer13)});M.lathe(0,.10,0,[[.395,-.02],[0,-.02]],0x4a3020,g9.mat,20)
  M.at(.120,.895,-.110,0,()=>{gobelet(M,0,0,0,laiton,0xc8862a);for(const [x,z,h] of [[-.110,.030,.3],[-.075,-.035,1.1]])pave13(M,x,.012,z,.024,.024,.024,0xf6efe0,g9.corne,{b:.004,ry:h})});M.at(-.160,.8745,.040,.8,()=>{for(let i=0;i<3;i++)pave13(M,.012*i,.003+i*.0022,.010*i,.085,.0016,.120,[0xf2e4c4,0xe8d4a8,0xf6ecd4][i],g9.mat,{b:.0005,ry:.24*i})})})
 refait('futs',M=>{const corps=(x,y,r,l,k)=>M.at(x,y,0,0,()=>{M.at(0,0,l/2,0,()=>{tonneau15(M,0,0,0,{r,h:l,plein:0xa9743c,c:k?0x9a6238:chene13});M.lathe(0,.045,0,[[r*.84,0],[0,.001]].reverse(),0x6a4426,g9.mat,14)},{rx:-PI/2});M.lathe(0,0,-l/2+.050,[[r*.80,0],[r*.12,-.002]],0xa9743c,B,14,{rx:-PI/2})})
  const y0=.300,l=.62;for(const [x,k] of [[-.290,0],[.290,1]]){corps(x,y0,.268,l,k);robinet(M,x,y0-.110,-l/2+.052)}corps(0,y0+.452,.225,.54,0)
  for(const s of [-1,1]){pave13(M,0,.045,s*.215,1.20,.090,.075,noyer13);for(const x of [-.560,-.020,.020,.560])M.at(x,.090,s*.215,0,()=>pave13(M,0,.030,0,.085,.055,.070,chene13,B,{rz:x<-.5||x===.020?-.45:.45}))}
  M.at(0,y0+.452,-.27+.048,0,()=>ecrit15(M,'Cidre',.128,-.028,.058,-.001,{c:0x3a2014,w:.0050}));for(const x of [-.290,.290])M.lathe(x,y0+.262,0,[[.020,0],[.024,.012],[.018,.022],[0,.024]],0xb98350,B,9)
  cruche(M,-.290,0,-l/2-.075,.95,0xa8573a,0xf0dfb8,2.2)})
}
{
 const B=g9.bois,F=g9.metal,E=g9.email,D=g9.etoffe,P9=g9.pierre,T9=g9.mat,laiton=0xd9a441,CREPI=0xf1e6cc,PIERRE=0xcabfa8,HERBE=0x6f9a48
 const refait=(k,make,vivant)=>{const G=nidGoods[k];if(!G)return;G.make=make;if(vivant){vivants29['premier_'+k]=vivant;G.vivant='premier_'+k}furnishings[k]=G}
 const toit=(M,x,y,z,r,h,c,{n=14,rangs=5,l=E,creux=.10}={})=>{const L=[];for(let j=0;j<rangs;j++){const u=j/rangs,v=(j+1)/rangs,R9=q=>r*(1-q)**(1+creux*2)*(1-creux*sin(PI*q));L.push([R9(u)*1.05+.0012,h*u-.003],[R9(v)+.0004,h*v-.002])}L.push([0,h+.004]);for(let j=0;j<rangs;j++)M.lathe(x,y,z,[[max(0,L[j*2][0]-.006),L[j*2][1]-.001],L[j*2],L[j*2+1]],mixColor(c,j%2?0xffffff:0x101828,j%2?.10:.08),l,n);M.lathe(x,y+h-.012,z,[[.005,0],[.007,.006],[.003,.012],[.0075,.021],[0,.030]],laiton,F,8)}
 const fanion=(M,x,y,z,c,h=.075,s=1)=>{M.strand([[x,y,z],[x,y+h,z]],()=>.0020,0x6a4a2c,B,5);for(const k of [-1,1]){M.color(c);facette9(M,[[x,y+h-.002,z+k*.0006],[x+s*.024,y+h-.007,z+.004+k*.0006],[x+s*.050,y+h-.012,z-.002+k*.0006],[x+s*.024,y+h-.020,z+.003+k*.0006],[x,y+h-.026,z+k*.0006]],[0,0,k],[[0,0],[.02,0],[.05,.01],[.02,.02],[0,.02]],D,[1.05,1,.9,.95,1])}}
 const buisson=(M,x,y,z,r,c=0x5f8f3e)=>{for(const [a,b,h,k] of [[0,0,.75,1],[.8,.3,.5,.72],[-.7,.4,.48,.70],[.1,-.8,.46,.66]])M.ball(x+a*r*.7,y+h*r,z+b*r*.7,r*k,r*k*.86,r*k,mixColor(c,k<.7?0x2f5a2a:0xb8d46a,.14),T9,8,{shade:.4})}
 const fenetre=(M,x,y,z,ry,w=.018,h=.030)=>M.at(x,y,z,ry,()=>{decoupe13(M,[[-w/2-.004,-h/2-.004],[w/2+.004,-h/2-.004],[w/2+.004,h*.2],...[1,2,3,4].map(i=>{const a=i/5*PI;return [cos(a)*(w/2+.004),h*.2+sin(a)*(w/2+.006)]}),[-w/2-.004,h*.2]],.004,0x5a3a24,{b:.001,dos:false});face13(M,[[-w/2,-h/2,-.0006],[w/2,-h/2,-.0006],[w/2,h*.2,-.0006],[0,h*.2+w/2+.002,-.0006],[-w/2,h*.2,-.0006]],[0,0,-1],[[-w/2,-h/2],[w/2,-h/2],[w/2,h*.2],[0,h/2],[-w/2,h*.2]],0xf0b45a,g9.lueur,{k:.62});M.box(0,-.002,-.0012,.0016,h,.0012,0x4a3020,B,{skip:'b'});M.box(0,-.002,-.0012,w,.0016,.0012,0x4a3020,B,{skip:'b'})})
 const socle=(M,w,d,h)=>{plateau13(M,rect13(w,d,.04,3),0,h,noyer13,{P:[[-.010,0],[0,.004],[0,h*.36],{c:chene13},[-.004,h*.44],[-.004,h*.62],{c:noyer13},[-.010,h*.70],[-.013,h]]})}
 const AXE=[0,.455,-.108]
 refait('moulin',M=>{const o=livery();socle(M,.60,.43,.046);M.at(0,.046,0,0,()=>{
   nappe13(M,18,12,(u,v)=>{const x=(u-.5)*.560,z=(v-.5)*.390,q=clamp(1-hypot(x/.27,(z-.02)/.19));return [x,.002+.044*ease(q)+.003*sin(x*61+z*43)*sin(z*71),z]},HERBE,T9,{vers:[0,1,0],k:(u,v)=>.86+.20*abs(sin(u*37)*sin(v*29))});
   for(let i=0;i<7;i++){const u=i/6,x=.005+.030*sin(u*4),z=-.080-.105*u;tache15(M,rond13(0,0,1,9,.8),plat15(x,.0445-.040*ease(u*1.05)+.0025,z,.024-.004*u),mixColor(0xe0c890,0xb8955a,.12*(i%3)),{l:T9,dz:.0008+.0002*i})}
   for(const [x,z,r] of [[-.215,.120,.038],[-.170,.150,.027],[.225,.125,.034],[.235,-.120,.024]])buisson(M,x,.004,z,r);for(let i=0;i<5;i++)M.box(.118+i*.034,.024,-.158,.008,.040,.006,0xb98a58,B);for(const y of [.018,.032])M.box(.186,y,-.158,.150,.005,.004,0xa87848,B)
   const tour=[[.128,.030],[.118,.085],[.082,.350]],R8=y=>y<.085?mix(.128,.118,clamp((y-.03)/.055)):mix(.118,.082,(y-.085)/.265),coin=(i,y,e=0)=>{const a=(i+.5)*tau/8;return [sin(a)*(R8(y)+e),y,.02-cos(a)*(R8(y)+e)]};M.lathe(0,0,.02,[[.134,.026],[.136,.040],[.128,.080],[.122,.086]],PIERRE,P9,8,{from:PI/8});M.lathe(0,0,.02,[[R8(.085),.085],[R8(.350),.350]],CREPI,T9,8,{from:PI/8})
   for(let i=0;i<8;i++){M.strand([coin(i,.086),coin(i,.350)],()=>.0052,noyer13,B,5);for(const y of [.200,.300])M.strand([coin(i,y),coin(i+1,y)],()=>.0040,noyer13,B,4)}
   M.at(0,.030,.02-R8(.075)*cos(PI/8)-.004,0,()=>{decoupe13(M,miroir15([[0,.094],...[1,2,3].map(i=>{const a=PI/2-i*PI/6;return [cos(a)*.026,.068+sin(a)*.026]}),[.026,0],[0,0]]).reverse(),.012,0x7a4a2c,{b:.002});for(const x of [-.011,0,.011])M.box(x,.036,-.0008,.0012,.070,.001,0x4a2c1a,B,{skip:'b'});clou13(M,[.016,.042,-.001],[0,0,-1],.0032,laiton,F,6);for(const [y,w] of [[-.004,.070],[-.012,.086]])pave13(M,0,y,-.012-(w-.070)*.8,w,.010,.030,PIERRE,P9,{b:.002})});for(const [i,y] of [[0,.250],[2,.255],[6,.255]]){const a=i*tau/8;fenetre(M,sin(a)*(R8(y)*cos(PI/8)+.0008),y,.02-cos(a)*(R8(y)*cos(PI/8)+.0008),-a)}
   M.lathe(0,.150,.02,[[.090,0],[.156,0],[.158,.004],[.156,.008],[.090,.008]],0xa9743c,g9.planche,24);for(let i=0;i<8;i++){const a=(i+.5)*tau/8,s=sin(a),k=-cos(a);M.strand([[s*R8(.112),.112,.02+k*R8(.112)],[s*.146,.150,.02+k*.146]],()=>.0042,noyer13,B,4)}for(let i=0;i<20;i++){const a=(i+.5)*tau/20;M.strand([[sin(a)*.151,.158,.02-cos(a)*.151],[sin(a)*.151,.186,.02-cos(a)*.151]],()=>.0024,noyer13,B,4)}ring3(M,0,.187,.02,.151,.0036,0xa9743c,B,24)
   M.lathe(0,.350,.02,[[.086,-.002],[.098,.004],[.098,.012],[.090,.016]],noyer13,B,16);toit(M,0,.364,.02,.093,.128,0xa8483a,{n:16,rangs:6,creux:-.16});M.strand([[0,.409,.040],[0,.409,-.100]],()=>.0095,noyer13,B,8);M.at(0,.497,.02,.5,()=>{M.strand([[0,-.012,0],[0,.048,0]],()=>.0020,laiton,F,5);M.box(0,.040,0,.062,.0022,.0022,laiton,F);for(const k of [-1,1]){M.color(laiton);facette9(M,[[-.034,.030,k*.0005],[-.014,.040,k*.0005],[-.034,.052,k*.0005]],[0,0,k],[[0,0],[.02,.01],[0,.02]],F);facette9(M,[[.026,.034,k*.0005],[.044,.040,k*.0005],[.026,.047,k*.0005]],[0,0,k],[[0,0],[.02,.01],[0,.02]],F)}});
   souris13(M,-.105,.026,-.128,.35,{s:.62});for(const [x,z,h] of [[-.160,-.095,.3],[-.142,-.140,1.4],[-.186,-.132,2.2]])M.at(x,.018,z,h,()=>{M.lathe(0,0,0,[[.018,0],[.024,.008],[.024,.028],[.012,.038],[.007,.042],[.013,.050],[0,.047]],0xe9dcc0,D,9);M.lathe(0,.0385,0,[[.0085,-.002],[.0095,0],[.0085,.002]],0xa8583c,D,8)})})
  },g=>{const o=livery(),M=metier9();for(let i=0;i<4;i++)M.at(0,0,0,0,()=>{M.strand([[0,.010,0],[0,.262,0]],u=>.0056-.0020*u,noyer13,B,6);const L=.036;for(let j=0;j<7;j++)M.box(L/2-.002,.072+j*.030,.0005,L+.006,.0030,.0030,0xa9743c,B);for(const x of [L*.48,L])M.box(x,.162,.0005,.0026,.186,.0026,0xa9743c,B)
    nappe13(M,2,8,(u,v)=>[.002+u*(L-.003),.074+v*.176,-.0030-.0065*sin(PI*v)*sin(PI*u)],i%2?0xf4ead2:o.main,D,{vers:[0,0,-1],dos:.0016,k:(u,v)=>.90+.14*sin(PI*v)});for(const v of [.08,.92])galon13(M,[0,.5,1].map(u=>[.002+u*(L-.003),.074+v*.176,-.0036-.0065*sin(PI*v)*sin(PI*u)]),.007,[0,0,-1],o.hem,D,{dz:.0008})},{rz:i*PI/2+.35});
   M.lathe(0,0,0,[[0,.004],[.012,.002],[.014,-.008],[.008,-.018],[.004,-.022],[0,-.023]].map(([r,y])=>[r,y]),laiton,F,10,{rx:PI/2});const h=group(g,...AXE);M.build(h);let v=.35;return (r,d,q)=>{const e=d||0,p=r&&q?clamp(1.6-hypot(here.x-r.x-q.x,here.z-r.z-q.z)*.35):0;v+=(.35+1.5*p-v)*min(1,e*1.5);h.rotation.z-=v*e}})
 refait('chateau',M=>{const o=livery(),bleu=o.main;socle(M,.485,.535,.044);M.at(0,.044,0,0,()=>{
   nappe13(M,14,14,(u,v)=>{const x=(u-.5)*.450,z=(v-.5)*.500;return [x,.004+.0006*sin(x*90+z*30)*sin(z*80),z]},0x3f86a8,g9.verre,{vers:[0,1,0],k:(u,v)=>.86+.22*abs(sin(u*31)*sin(v*23))});const H0=.050,bosse=(h,r)=>1+.05*sin(h*5+r*9)+.035*sin(h*9+1.3);const pente=(L,v)=>{const i=min(L.length-2,floor(v*(L.length-1))),k=v*(L.length-1)-i;return mix(L[i],L[i+1],k)};nappe13(M,44,5,(u,v)=>{const h=u*tau,r=pente([.214,.204,.196,.184,.174,.166],v)*mix(bosse(h,.4),bosse(h,1),v)*(1-(1-v)*.17*Math.exp(-((atan2(sin(h),cos(h))/.42)**2)));return [sin(h)*r,pente([-.004,.012,.024,.036,.046,H0],v),-cos(h)*r*1.1]},0x8d8272,P9,{centre:[0,-.10,0],boucle:true,k:(u,v)=>.70+.34*v+.12*abs(sin(u*47))});nappe13(M,28,2,(u,v)=>{const h=u*tau,r=v*.168*bosse(h,1);return [sin(h)*r,H0+.001,-cos(h)*r*1.1]},HERBE,T9,{vers:[0,1,0],boucle:true})
   nappe13(M,16,8,(u,v)=>{const w=min(1,v*8/7),x=(u-.5)*.200,z=mix(-.198,-.2480,w),q=min(clamp((1-abs(u-.5)*2)*2.6),clamp(w*3.2+.02));return [x,v>.99?.001:.001+.0465*ease(q),v>.99?-.2500:z]},HERBE,T9,{vers:[0,1,0],k:(u,v)=>.86+.22*abs(sin(u*29)*sin(v*17))});for(let i=0;i<4;i++)tache15(M,rond13(0,0,1,9,.8),plat15(.004*(i%2?1:-1),.0478,-.216-i*.009,.0105),mixColor(0xe0c890,0xb8955a,.12*i),{l:T9,dz:.0008+.0002*i})
   M.at(0,H0,0,0,()=>{
    const creneaux=(x0,z0,x1,z1,y,n,e=.012)=>{for(let i=0;i<n;i++){const u=(i+.5)/n;M.box(mix(x0,x1,u),y+.0065,mix(z0,z1,u),abs(x1-x0)>abs(z1-z0)?abs(x1-x0)/n*.56:e,.013,abs(x1-x0)>abs(z1-z0)?e:abs(z1-z0)/n*.56,PIERRE,P9)}},W=.122,h=.092
    for(const s of [-1,1]){pave13(M,s*W,h/2,0,.022,h,2*W,PIERRE,P9,{b:.002});creneaux(s*(W+.005),-W+.03,s*(W+.005),W-.03,h,7)}pave13(M,0,h/2,W,2*W,h,.022,PIERRE,P9,{b:.002});creneaux(-W+.03,W+.005,W-.03,W+.005,h,7);for(const s of [-1,1]){pave13(M,s*.078,h/2,-W,.080,h,.022,PIERRE,P9,{b:.002});creneaux(s*.056,-W-.005,s*.100,-W-.005,h,2)}
    const ronde=(x,z,r,H,t9,{c=bleu,flag=o.hem,s=1,fen=[]}={})=>{M.lathe(x,0,z,[[r*1.14,0],[r*1.03,H*.14],[r,H*.86],[r*1.02,H*.88],[r*1.24,H*.93],[r*1.24,H]],PIERRE,P9,16);M.lathe(x,H,z,[[r*1.24,0],[r*1.24,.003],[r*1.05,.003]],PIERRE,P9,16);for(let i=0;i<8;i++){const a=(i+.5)*tau/8;M.at(x,H+.002,z,a,()=>M.box(0,.0065,-r*1.14,r*.50,.013,r*.22,PIERRE,P9))}for(let i=0;i<10;i++){const a=(i+.5)*tau/10;M.at(x,H*.905,z,a,()=>M.box(0,0,-r*1.10,r*.20,H*.035+.004,r*.20,mixColor(PIERRE,0x6a5a48,.25),P9))}if(t9){M.lathe(x,H,z,[[r*.90,.002],[r*.90,.018]],PIERRE,P9,14);toit(M,x,H+.018,z,r*1.10,t9,c);fanion(M,x,H+.018+t9+.010,z,flag,.052,s)}for(const [a,y] of fen)fenetre(M,x+sin(a)*r*1.005,y,z-cos(a)*r*1.005,-a,.012,.022)}
    ronde(-W,-W,.034,.140,.090,{s:-1,fen:[[0,.085],[-.8,.060]]});ronde(W,-W,.034,.140,.090,{fen:[[0,.085],[.8,.060]]});ronde(-W,W,.034,.150,.095,{s:-1,flag:o.two,fen:[[-1.2,.090]]});ronde(W,W,.034,.150,.095,{flag:o.two,fen:[[1.2,.090]]})
    for(const s of [-1,1])ronde(s*.040,-W-.006,.019,.128,.052,{c:o.two,s});M.at(0,0,-W-.014,0,()=>{decoupe13(M,[[-.034,0],[-.034,.122],[.034,.122],[.034,0],[.018,0],[.018,.042],...[1,2,3,4,5].map(i=>{const a=i*PI/6;return [cos(a)*.018,.042+sin(a)*.018]}),[-.018,.042],[-.018,0]].reverse(),.030,PIERRE,{l:P9,b:.0015});for(const x of [-.012,-.004,.004,.012])M.box(x,.050,.012,.0018,.022,.0018,0x3a3640,F);M.box(0,.045,.012,.030,.0018,.0018,0x3a3640,F);M.box(0,.030,.020,.036,.060,.002,0x2a1c18,T9,{skip:'b'});marque15(D,()=>{tache15(M,[[-.013,.114],[.013,.114],[.013,.090],[0,.078],[-.013,.090]],(a,b)=>({p:[a,b,-.0004],n:[0,0,-1]}),bleu,{dz:.0008});motifs15.etoile(M,mur15(0,.099,-.0012,.011),o.hem,o.hem,.9)})})
    M.at(0,-.001,-W-.016,0,()=>{for(let i=0;i<5;i++)M.box(-.016+i*.008,-.002,-.040,.0072,.004,.086,i%2?0xa9743c:0x9a6632,B);for(const z of [-.016,-.066])M.box(0,-.0055,z,.042,.004,.006,noyer13,B);for(const s of [-1,1])M.strand([[s*.021,.072,.000],[s*.0195,.038,-.034],[s*.0185,.002,-.072]],()=>.0013,0x4a4652,F,4)})
    M.at(.018,0,.030,0,()=>{pave13(M,0,.130,0,.104,.260,.104,PIERRE,P9,{b:.004});pave13(M,0,.262,0,.122,.018,.122,PIERRE,P9,{b:.003});for(const s of [-1,1]){creneaux(s*.055,-.055,s*.055,.055,.270,4,.011);creneaux(-.055,s*.055,.055,s*.055,.270,4,.011)}M.lathe(0,.270,0,[[.066,.001],[.066,.014]],PIERRE,P9,4,{from:PI/4});for(let j=0;j<6;j++){const u=j/6,v=(j+1)/6,R9=q=>.070*(1-q)**1.12;M.lathe(0,.284,0,[[R9(u)*1.06,.110*u-.002],[R9(v),.110*v-.001]],mixColor(bleu,j%2?0xffffff:0x101828,.09),E,4,{from:PI/4})}M.lathe(0,.388,0,[[.004,0],[.007,.008],[.003,.014],[0,.026]],laiton,F,8)
     for(const [x,y] of [[-.026,.205],[.026,.205],[0,.140]])fenetre(M,x,y,-.0525,0,.016,.028);for(const y of [.120,.200])fenetre(M,.0525,y,0,-PI/2,.014,.026);M.at(0,.176,-.0535,0,()=>{for(const s of [-1,1])M.box(s*.032,.004,-.002,.0016,.074,.0016,laiton,F);nappe13(M,3,4,(u,v)=>[(u-.5)*.030,-.004-v*.052+(v>.8?-(v-.8)*.05*(1-abs(u-.5)*2):0),-.0045-.0016*sin(u*7+v*3)],o.main,D,{vers:[0,0,-1]});galon13(M,[0,.5,1].map(u=>[(u-.5)*.030,-.004,-.0055]),.005,[0,0,-1],o.hem,D,{dz:.0006})})})
    ronde(-.046,.066,.030,.400,.150,{flag:o.hem,s:-1,fen:[[0,.340],[-.5,.255],[-1.3,.330]]})
    for(const [x,z,w,d,q] of [[-.074,-.020,.052,.092,0],[.088,-.046,.036,.070,0]])M.at(x,0,z,q,()=>{pave13(M,0,.026,0,w,.052,d,CREPI,T9,{b:.001});for(const s of [-1,1]){const n=[s*.80,.60,0];face13(M,[[s*(w/2+.006),.050,-d/2-.004],[s*(w/2+.006),.050,d/2+.004],[0,.050+w*.62,d/2+.004],[0,.050+w*.62,-d/2-.004]],n,[[0,0],[d,0],[d,w*.7],[0,w*.7]],0xb4573f,g9.brique)}for(const s of [-1,1])face13(M,[[-w/2,.050,s*d/2],[w/2,.050,s*d/2],[0,.050+w*.58,s*d/2]],[0,0,s],[[0,0],[w,0],[w/2,w*.6]],CREPI,T9);for(const k of [-1,1])M.box(k*w*.5,.026,-d/2-.0006,.003,.052,.002,noyer13,B);fenetre(M,0,.030,-d/2-.0014,0,.012,.022)})
    M.at(.018,.283,-.026,.30,()=>sculpte13(M,'braisou',0,0,0,{s:.27,c:0x3f9a5a,l:E,patine:.8}));for(const [x,z,c] of [[-.150,-.004,0],[.152,.050,1],[-.146,.060,0]].map(q=>[q[0],q[1],q[2]]))for(let j=0;j<3;j++)M.lathe(x,.004+j*.017,z,[[.017-j*.004,0],[.006,.024],[0,.026]],j%2?0x3f7f3f:0x35703a,T9,8)})
   for(const [x,c,p] of [[-.018,bleu,0xe9d9a0],[.020,0xb8332c,0xf4ead2]])M.at(x*1.7,.0670,-.2330,x*8,()=>{M.lathe(0,-.0195,0,[[.0060,0],[.0062,.010],[.0078,.016],[.0040,.020]],0xa9b4c4,F,8);M.lathe(0,-.0195,0,[[.0064,.004],[.0072,.012]],c,D,8);M.ball(0,.0065,0,.0070,.0074,.0070,0xb7c0ce,F,9);M.box(0,.0070,-.0064,.0090,.0018,.0020,0x1c1820,T9);M.ball(0,.0148,.0015,.0022,.0042,.0040,p,D,6)})})})
}
{
 const B=g9.bois,F=g9.metal,E=g9.email,D=g9.etoffe,laiton=0xd9a441,fer=0x4a4652
 const HOUX=[[0,.10],[.13,.76],[.25,.42],[.41,1],[.55,.52],[.69,.80],[.81,.34],[1,0]],cires={}
 const refait=(k,make,vivant,plus={})=>{const G=nidGoods[k];if(!G)return;Object.assign(G,plus,{make});if(vivant){vivants29['premier_'+k]=vivant;G.vivant='premier_'+k}furnishings[k]=G}
 const pin26=(M,p,d,s=1,h=0)=>{const A=tons13(0x5a3420),C=tons13(0xc49a64);for(let j=0;j<5;j++){const u=j/4,F9=repere13(plus13(p,unit13(d),(.004+.036*u)*s),d,h+j*.6);for(let i=0;i<7-j;i++)petale13(M,F9,i*tau/(7-j),{r:(.010-.006*u)*s,L:(.017-.008*u)*s,W:(.017-.008*u)*s,e:.35+.85*u,ouvre:-.3,creux:.15,rangs:forme13.rond,A,B:C,g:g9.mat,faces:1,mince:true})}}
 const couronne26=(M,R9,{q=1,graine=3,n=13,baies=7,pins=3,trous=[]}={})=>{const r=dice(90+graine),cer=(a,b,e)=>{const s=sin(a),c=cos(a),N=[s*sin(b),c*sin(b),-cos(b)];return {p:[s*R9+N[0]*e,c*R9+N[1]*e,-.032*q+N[2]*e],t:[c,-s,0],N}},libre=a=>trous.every(([h,w])=>abs(atan2(sin(a-h),cos(a-h)))>w)
  M.strand([...Array(29)].map((_,i)=>{const a=i*tau/28;return [sin(a)*R9,cos(a)*R9,-.030*q]}),()=>.027*q,0x23401f,g9.feuille,6,{shade:.35})
  for(let i=0;i<64;i++){const a=(i+r(-.4,.4))*tau/64,b=r(-1.75,1.75),{p,t,N}=cer(a,b,.016*q);feuille13(M,p,t.map((v,j)=>v*.8+N[j]*r(.5,.95)),N,r(.060,.090)*q,.011*q,{c:0x2c5a38,c2:0x5c8f4e,courbe:.3,rangs:forme13.dard,faces:3,mince:true,k:r(.85,1.1)})}
  for(const [b,m,e,L] of [[1.45,n+3,.018,.098],[-1.35,n-3,.018,.086],[.72,n+1,.026,.094],[-.62,n-1,.026,.090],[0,n,.030,.092]])for(let i=0;i<m;i++){const a=(i+r(-.2,.2))*tau/m,{p,t,N}=cer(a,b+r(-.2,.2),e*q),s=i%2?1:-1,cote=[0,1,2].map(j=>t[(j+1)%3]*N[(j+2)%3]-t[(j+2)%3]*N[(j+1)%3]);feuille13(M,p,t.map((v,j)=>v*.80+N[j]*r(.22,.5)+cote[j]*s*r(.25,.6)),N,L*q*r(.88,1.1),.056*q,{c:[0x2a6a38,0x357a42,0x22562f][i%3],c2:[0x5f9f4e,0x76b056,0x4b8a44][i%3],courbe:.75,creux:.34,rangs:HOUX,faces:3,mince:false,k:r(.9,1.12)})}
  for(let i=0;i<baies;i++){const a=(i+.35+r(-.2,.2))*tau/baies;if(!libre(a))continue;const {p,t,N}=cer(a,r(-.5,.5),.044*q);for(const [u,v,w] of [[0,.012,0],[-.012,-.007,.003],[.012,-.006,-.002]])baie13(M,[0,1,2].map(j=>p[j]+t[j]*u*q+(j===0?-t[1]:j===1?t[0]:0)*v*q+N[j]*w*q),.0112*q,i%4===3?0xb01c24:0xd8262c,N)}
  for(let i=0;i<pins;i++){const a=(i+.80)*tau/pins;if(!libre(a))continue;const {p,t,N}=cer(a,.15,.026*q);pin26(M,p,N.map((v,j)=>v+t[j]*(i%2?.7:-.6)),1.12*q,i)}}
 const noeud26=(M,x,y,z,s,c,ourlet)=>M.at(x,y,z,0,()=>{for(const f of [-1,1]){const O=v=>[f*(.006+.098*sin(PI*v)**.85),.030*sin(PI*v)**1.4,-.010-.024*cos(PI*v)-.012*sin(PI*v)];
   for(const [w0,w1,cc,dz] of [[-.5,.5,c,0]])nappe13(M,2,10,(u,v)=>{const p=O(v),w=.024+.034*sin(PI*v);return [p[0],p[1]+mix(w0,w1,u)*w,p[2]-dz]},cc,g9.velours,{vers:[0,0,-1],dos:.0022,k:(u,v)=>.70+.42*sin(PI*min(1,v*1.15))});for(const k of [-1,1])galon13(M,[...Array(7)].map((_,i)=>{const v=.03+.47*i/6,p=O(v),w=(.024+.034*sin(PI*v))*.40*k;return [p[0],p[1]+w,p[2]-.0016]}),.0052,[0,0,-1],ourlet,D,{dz:.0009})
   const P9=(u,v)=>[f*(.008+.052*v+.012*sin(v*5))+(u-.5)*(.030+.018*v),-.010-.150*v+(v>.99?.020*(1-2*abs(u-.5)):0)+f*(u-.5)*.012,-.020-.010*sin(v*6.5+f)-.006*v];nappe13(M,2,8,P9,c,g9.velours,{vers:[0,0,-1],dos:.0022,k:(u,v)=>.78+.30*abs(sin(v*6.5+f))});for(const u of [.12,.88])galon13(M,[0,.2,.4,.6,.8,.97].map(v=>{const p=P9(u,v);return [p[0],p[1],p[2]-.0014]}),.0052,[0,0,-1],ourlet,D,{dz:.0009})}
  M.ball(0,.002,-.026,.019,.023,.015,mixColor(c,0xffffff,.06),g9.velours,9);for(const k of [-1,1])M.strand([[k*.006,.020,-.034],[k*.0075,.002,-.0415],[k*.006,-.016,-.034]],()=>.0019,ourlet,D,4)},{s})
 const grelot26=(M,x,y,z,r)=>{M.ball(x,y,z,r,r,r,laiton,F,10);M.lathe(x,y,z,[[r*1.01,-r*.10],[r*1.08,0],[r*1.01,r*.10]],0xf0c868,F,11);M.box(x,y-r*.62,z-r*.70,r*.16,r*.55,r*.30,0x3a2414,g9.mat);M.lathe(x,y+r*.94,z,[[r*.18,0],[r*.26,r*.12],[r*.14,r*.30]],laiton,F,7)}
 refait('couronne12',M=>{M.ball(0,.335,-.012,.013,.013,.013,laiton,F,8);M.strand([[0,.332,-.018],[0,.285,-.030],[0,.225,-.036]],()=>.0068,0xc22a2f,g9.velours,4,{flat:.4});M.at(0,.004,0,0,()=>{couronne26(M,.225,{q:1.10,graine:3,n:14,baies:9,pins:4,trous:[[PI,.42]]});noeud26(M,0,-.216,-.062,1.12,0xc22a2f,0xf0c868);for(const [x,y] of [[-.021,-.262],[.020,-.270]])grelot26(M,x,y,-.098,.0135)})})
 refait('bougies12',M=>{cires.bougies12=[];M.lathe(0,0,0,[[.172,0],[.178,.004],[.176,.010],[.120,.012],[.116,.006]],0x7a4a2a,B,22);M.at(0,.010,0,0,()=>couronne26(M,.146,{q:.80,graine:9,n:11,baies:8,pins:4}),{rx:PI/2});const o=[[.45,.092],[2.02,.112],[3.59,.076],[5.16,.100]];o.forEach(([a,h],i)=>{const x=.146*sin(a),z=.146*cos(a),y=.056;tour13(M,[[.012,-.012,laiton],[.030,0,laiton],[.034,.004,laiton],[.032,.009,laiton],[.023,.006,laiton],[.0225,.018,laiton],[.0195,.018,laiton]],13,{g:F,x,y,z});const p=bougie15(M,x,y+.006,z,{h,r:.0185,pied:'',n:i+1}),q=M.point(...p);cires.bougies12.push([q.x,q.y,q.z,1])})},g=>{if(cires.bougies12?.length)flammes12(g,cires.bougies12,.046);return ()=>{}})
 refait('brasero',M=>{const r=dice(8);for(let i=0;i<3;i++){const h=i*tau/3+PI/3,s=sin(h),c=cos(h);M.strand(courbe29([[s*.150,.430,c*.150],[s*.275,.360,c*.275],[s*.215,.190,c*.215],[s*.235,.070,c*.235],[s*.300,.026,c*.300]],4),u=>.0225-.0075*sin(PI*u)+.004*u,fer,F,8);M.ball(s*.305,.026,c*.305,.034,.026,.034,fer,F,9);for(const k of [-.45,0,.45])M.ball(s*.335+c*k*.050,.016,c*.335-s*k*.050,.013,.016,.018,fer,F,7,{ry:h});M.ball(s*.268,.372,c*.268,.026,.026,.026,laiton,F,9);M.strand(courbe29([[s*.224,.196,c*.224],[s*.150,.240,c*.150],[s*.110,.180,c*.110],[s*.150,.150,c*.150]],3),()=>.0090,fer,F,6)}ring3(M,0,.185,0,.212,.0095,fer,F,24)
  tour13(M,[[.040,.372,fer],[.052,.388,laiton],[.040,.402,fer],[.150,.428,fer],[.262,.492,fer],[.300,.560,fer],[.306,.600,fer],[.322,.610,laiton],[.326,.622,laiton],[.314,.632,laiton],[.294,.626,fer],[.280,.560,0x2a2428],[.180,.500,0x2a2428],[0,.492,0x2a2428]],26,{g:F});for(let i=0;i<16;i++){const a=i*tau/16;M.at(0,.556,0,a,()=>{tache15(M,[[-.017,-.024],[.017,-.024],[.017,.006],[.010,.020],[0,.026],[-.010,.020],[-.017,.006]],(u,v)=>{const R9=.2985+.10*v,h=u/R9;return {p:[sin(h)*R9,v,-cos(h)*R9],n:[sin(h),-.25,-cos(h)]}},0xff8a2e,{l:g9.lueur,k:1.15,dz:.0024})})}for(const s of [-1,1]){M.ball(s*.318,.585,0,.020,.022,.020,laiton,F,9);ring3(M,s*.336,.548,0,.036,.0060,laiton,F,16,{rz:PI/2})}
  M.lathe(0,.575,0,[[.285,0],[.20,.020],[0,.030]],0xd8481c,g9.lueur,18);for(let i=0;i<34;i++){const a=i*2.4,q=.262*sqrt((i+.5)/34),e=r(.026,.044);M.ball(q*sin(a),.594+.030*(1-q/.27)+r(.010),q*cos(a),e,e*.72,e*.92,i%3?0x2a1e1c:0xff7a2a,i%3?g9.mat:g9.lueur,6,{ry:a,shade:.3})}for(let i=0;i<5;i++){const a=i*tau/5+.3,s=sin(a),c=cos(a);M.strand([[s*.215,.600,c*.215],[s*.120,.665,c*.120],[s*.030,.735,c*.030]],u=>.029-.010*u,i%2?0x4a3020:0x3a2418,B,8,{shade:.4});M.ball(s*.030,.738,c*.030,.017,.012,.017,0xffa23a,g9.lueur,7)}},null,{feu:[0,.610,0,.46]})
 refait('plante',M=>{const T9=0xb9603c,T2=0xcf7a50,l=0;M.lathe(0,0,0,[[.300,0],[.312,.012],[.296,.030],[.240,.032]],mixColor(T9,0,.12),l,22);M.lathe(0,.030,0,[[.205,0],[.222,.010],[.268,.180],[.300,.300],[.296,.318],[.322,.330],[.336,.352],[.336,.392],[.322,.410],[.296,.410],[.286,.372],[0,.372]],T9,l,24);for(const [y,q] of [[.228,.279],[.240,.284]])M.lathe(0,y,0,[[q,-.003],[q+.007,0],[q,.003]],T2,l,24);for(let i=0;i<9;i++){const a=i*tau/9,b=(i+1)*tau/9,P=[0,.25,.5,.75,1].map(u=>{const h=mix(a,b,u),y=.330-.062*4*u*(1-u),R9=mix(.262,.303,clamp((y-.20)/.13))+.006;return [sin(h)*R9,y,cos(h)*R9]});M.strand(P,u=>.0085+.007*sin(PI*u),T2,l,5);M.ball(sin(a)*.309,.334,cos(a)*.309,.018,.018,.018,T2,l,7)}
  M.lathe(0,.386,0,[[.288,0],[.15,.020],[0,.026]],0x4a3222,l,14);for(let i=0;i<9;i++){const a=i*2.4+.4,q=.09+.018*i;M.ball(q*sin(a),.404,q*cos(a),.022,.012,.019,i%3?0x6f8f45:0x8a7458,l,6)}
  M.strand([[0,.39,0],[.022,.60,.012],[-.012,.82,-.010],[.010,1.02,0]],u=>.050-.018*u,0x7a5236,3,9);for(const [x,y,z] of [[.20,1.12,.10],[-.22,1.16,-.08],[.02,1.24,-.18]])M.strand([[0,.90,0],[x*.5,1.0,z*.5],[x,y,z]],u=>.026-.014*u,0x7a5236,3,6)
  const V=[[0,1.36,0,.40],[.22,1.15,.12,.28],[-.22,1.20,-.10,.30],[.02,1.16,-.24,.25],[-.08,1.12,.24,.24]];for(const [x,y,z,q] of V)futaie.boule(M,x,y,z,q,q*.88,q,0x5f8f3f,11)
  for(let i=0;i<17;i++){const a=i*2.4,e=-.55+1.45*((i*.618)%1),d=[cos(e)*sin(a),sin(e),cos(e)*cos(a)];let u=.1;while(u<.7&&V.some(([x,y,z,q])=>hypot(d[0]*u-x,(1.22+d[1]*u-y)/.88,d[2]*u-z)<q*1.22))u+=.01;const p=[d[0]*u,1.22+d[1]*u-.012,d[2]*u];M.ball(...p,.056,.053,.056,i%4===3?0xf2b23a:0xf58a22,l,10,{shade:.25});M.ball(p[0],p[1]+.052,p[2],.009,.006,.009,0x4a6a2c,l,5)}})
}
//@@ chaperon.js
'use strict'
{
 const pierre=0xcdbd9e
 const dalle=(M,x0,x1,y,h,z0,z1,c,bouts=0)=>{const b=.035,X=(x0+x1)/2,w=x1-x0-.010,P=[[z0,y],[z0,y+h-b],[z0+b,y+h],[(z0+z1)/2,y+h+.012],[z1-b,y+h],[z1,y+h-b],[z1,y]];for(let i=0;i<P.length-1;i++){const [a,e]=P[i],[f,g]=P[i+1],D=hypot(f-a,g-e);M.color(c);M.mesure(w/2,D/2);const n=[0,(f-a)/D,-(g-e)/D],m=M.n;for(const [s,q,t9] of [[-1,0,-1],[1,0,-1],[1,1,1],[-1,1,1]])M.vert(X+s*w/2,q?g:e,q?f:a,...n,s*w/2,t9*D/2,10,0,0,i===0||i===5?.86:1);M.demi=0;M.quad(m,m+3,m+2,m+1)}
  for(const s of [-1,1]){if(!(bouts&(s<0?1:2)))continue;M.color(c);M.mesure((z1-z0)/2,h/2);const m=M.n;for(const [z,v] of P)M.vert(X+s*w/2,v,z,s,0,0,z-(z0+z1)/2,v-y-h/2,10,0,0,.9);M.demi=0;for(let i=1;i<P.length-1;i++)s>0?M.tri(m,m+i,m+i+1):M.tri(m,m+i+1,m+i)}}
 function couronner(M,r,c,len){
  const h=r.h+.092,cote=c==='est'||c==='ouest'||c.length===2,al=dice(Math.round(len*13)+c.length),z0=-.125,z1=.315,e=cote?-.004:.0,X=len/2+(r.octo?.06:.30),n=max(2,Math.round(2*X/.86));let x=-X;for(let i=0;i<n;i++){const v=i===n-1?X:-X+2*X*(i+1)/n+al(-.09,.09);dalle(M,x,v,h+e,.105,z0,z1,mixColor(pierre,al()<.5?0xffffff:0x8a7658,al(.02,.16)),(i?0:1)|(i===n-1?2:0));x=v}
  if(r.octo)return;const k=8,H=(r.h+.09+.02)/k;for(const s of [-1,1])for(let j=0;j<k;j++){const w=j%2?.30:.225;M.box(s*(len/2+w/2+.002),H*(j+.5)-.02,.150,w,H-.010,.30,mixColor(pierre,al()<.5?0xffffff:0x8a7658,al(.02,.18)),10,{skip:s>0?'ltu':'rtu',fade:j?1:.8})}}
 const socler=r=>{const M=new Mason();M.at(r.x,0,r.z,0,()=>{for(const [ry,L,D] of [[0,r.w,r.d],[PI/2,r.d,r.w],[PI,r.w,r.d],[-PI/2,r.d,r.w]])M.at(0,0,0,ry,()=>{const z=D/2+.045,al=dice(Math.round(L*7)),n=max(3,Math.round(L/.92));for(let i=0;i<n;i++)M.box(-L/2-.045+(L+.09)*(i+.5)/n,-.435,z-.02,(L+.09)/n-.012,.215,.20,mixColor(pierre,al()<.5?0xffffff:0x6a5a48,al(.05,.24)),10,{skip:'fu'});M.box(0,-.335,z,L+.24,.045,.28,mixColor(pierre,0xffffff,.14),10,{skip:'fu'})})});return M}
 {const avant=boiser9;boiser9=(r,c,M)=>{avant(r,c,M);if(!refaite15(r))return;const W=r.cotes[c];if(!W.sansSabliere&&!r.dehors&&!r.jardin)couronner(M,r,c,murDe(r,c).len);else if(r.octo&&W.haut11&&!r.dehors)couronner(M,r,c,murDe(r,c).len)}}
 {const avant=sol9;sol9=r=>{avant(r);if(refaite15(r)&&!r.dalle9&&!r.dehors&&!r.jardin&&!R.software)socler(r).build(town,{cast:false})}}
}
const dehors15={on:true,o:null,m:null,k:-9,n:-9,creux:{}}
{
 const O=dehors15
 O.creux={cave:false,cour:false,tourelle:false,tour3:false,chambre:3.4,armes:.62,pont2:4.4,pont3:7.4,tour2:4.2,hotel2:4.2,hotel3:7.6,grange2:3.6,grange3:.62,halle2:4,halle3:.62,moulin2:3.8,boulangerie:.62,'grenier-saline':false,'grenier-voilerie':false,saline:false,voilerie:false}
 function peindre(){
  const P=[],C=[[],[],[]],I=[],al=dice(151),k=new T.Color(),BRUME=[0x93a5ac,0x84596e,0x1c2342],JOUR=[[.80,.80,.78],[.78,.50,.45],[.15,.18,.32]],rvb=h=>{k.setHex(h);return [k.r,k.g,k.b]},voile=BRUME.map(rvb)
  const trois=(c,l=0)=>Array.isArray(c)?c.map(rvb):JOUR.map((L,h)=>rvb(c).map((v,i)=>mix(v*L[i],voile[h][i],l)))
  const poser=(L,c,q=1,envers=false)=>{const n=P.length/3,m=L.length,un=!Array.isArray(c[0][0]);for(let j=0;j<m;j++){const i=envers?m-1-j:j,e=Array.isArray(q)?q[i]:q,t9=un?c:c[i];P.push(...L[i]);for(let h=0;h<3;h++)C[h].push(t9[h][0]*e,t9[h][1]*e,t9[h][2]*e)}for(let i=1;i<m-1;i++)I.push(n,n+i,n+i+1)}
  const normale=L=>{const u=[0,1,2].map(i=>L[1][i]-L[0][i]),v=[0,1,2].map(i=>L[2][i]-L[0][i]);return [u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]}
  const face=(L,c,q)=>{const n=normale(L);poser(L,c,q,-n[0]*L[0][0]+n[1]*(6-L[0][1])-n[2]*L[0][2]<0)}
  const S=[[51,[0x40628c,0x2a2a52,0x090d20]],[31,[0x5b80a4,0x4a3866,0x0f1530]],[17,[0x7c9cb4,0x7a4c72,0x171f42]],[8.4,[0xa0b6be,0xb06a72,0x202a52]],[2.6,[0xc4c8bc,0xd89a78,0x2e3a66]],[-8,[0x9aa69c,0x8a5a66,0x1c2342]]].map(([y,c])=>[y,trois(c)]),R9=53,n=40
  for(let j=0;j<S.length-1;j++)for(let i=0;i<n;i++){const p=(a,[y])=>{const e=sqrt(max(.01,R9*R9-y*y));return [sin(a)*e,y,cos(a)*e]},a=i*tau/n,b=(i+1)*tau/n;face([p(a,S[j+1]),p(b,S[j+1]),p(b,S[j]),p(a,S[j])],[S[j+1][1],S[j+1][1],S[j][1],S[j][1]])}
  face(Array.from({length:12},(_,i)=>[sin(i*tau/12)*15,50.6,cos(i*tau/12)*15]),S[0][1])
  const ciel9=y=>{let j=0;while(j<S.length-2&&y<S[j+1][0])j++;const u=clamp((S[j][0]-y)/(S[j][0]-S[j+1][0]));return S[j][1].map((a,h)=>a.map((v,i)=>mix(v,S[j+1][1][h][i],u)))}
  for(let i=0;i<70;i++){const a=al(tau),y=al(16,48),e=sqrt(max(4,R9*R9-y*y))*.985,q=al(.06,.14),s=sin(a),c=cos(a),f=ciel9(y+q*.5),N=rvb(0xdfe4ff),b=al(.45,1);face([[s*e-c*q,y,c*e+s*q],[s*e+c*q,y,c*e-s*q],[s*e,y+q*1.7,c*e]],[f[0],f[1].map((v,j)=>mix(v,N[j],.22*b)),N.map(v=>v*b)])}
  for(const [r,h,c,c2,l,ph] of [[50,6.0,0x6f8f86,0x86a08c,.78,0],[42,3.9,0x5f8460,0x7a9a6c,.60,2]])for(let i=0;i<48;i++){const H=q=>h*(.45+.35*sin(q*3+ph)+.25*sin(q*7+ph*2)),a=i*tau/48,b=(i+1)*tau/48,A=trois(c,l),B=trois(c2,l);face([[sin(a)*r,-8,cos(a)*r],[sin(b)*r,-8,cos(b)*r],[sin(b)*r,H(b),cos(b)*r],[sin(a)*r,H(a),cos(a)*r]],[B,B,A,A])}
  const L=[0,5,8,11,15,21,30,44],T9=[[0x6d655e,0],[0x6d655e,0],[0x6f6a5e,0],[0x6f7a58,.06],[0x6e8456,.14],[0x708a5c,.26],[0x76906a,.44],[0x86a08c,.60]].map(([c,l])=>trois(c,l));for(let j=0;j<L.length-1;j++)for(let i=0;i<36;i++){const a=i*tau/36,b=(i+1)*tau/36,p=(q,e)=>[sin(q)*e,0,cos(q)*e],g=q=>j<2?1:.95+.09*sin(q*5+j)*sin(q*3+j*2);j?face([p(a,L[j]),p(a,L[j+1]),p(b,L[j+1]),p(b,L[j])],[T9[j],T9[j+1],T9[j+1],T9[j]],[g(a),g(a),g(b),g(b)]):face([p(0,0),p(a,L[1]),p(b,L[1])],T9[0])}
  for(let i=-13;i<=13;i++)for(let j=-14;j<=14;j++){const x=(i+.5*(j&1))*.92+al(-.04,.04),z=j*.72+al(-.03,.03),r=max(abs(x)*.92,abs(z)*1.05);if(r>10.4||al()<clamp((r-7.4)/3.2))continue;const w=al(.40,.445),d=al(.30,.342),q=al(-.035,.035),c=trois(mixColor(0x857b70,0x9f9486,al()));face((r>2.8&&r<7.6?[[-w+.05,-d],[w-.05,-d],[w,-d+.05],[w,d-.05],[w-.05,d],[-w+.05,d],[-w,d-.05],[-w,-d+.05]]:[[-w,-d],[w,-d],[w,d],[-w,d]]).map(([u,v])=>[x+u*cos(q)+v*sin(q),.012,z-u*sin(q)+v*cos(q)]),c,1-.05*max(0,r-6))}
  const M9=[];for(const [r,m,s] of [[37,30,1.08],[30.5,27,1.0],[24.5,22,.94],[19,17,.88]])for(let i=0;i<m;i++)M9.push([r+al(-1.7,1.7),(i+al(-.28,.28))*tau/m,s*al(.85,1.15)]);M9.sort((p,q)=>q[0]-p[0])
  for(const [r,a,s] of M9){const x=sin(a)*r,z=cos(a)*r,loin=clamp((r-18)/20),b9=mix(.10,.62,loin),teint=c=>trois(c,b9)
   if(al()<.18){const h=al(1.5,2.6)*s,e=1.25*s,v0=al(tau),fonce=[0x48693e,0x40603c,0x56703c][floor(al(3))],clair=mixColor(fonce,0xc0d080,.34);for(const [u,v,q,c] of [[-.62,.55,.80,fonce],[.66,.62,.76,fonce],[.05,.98,.94,fonce],[-.20,1.12,.60,clair],[.42,.86,.46,clair]]){const T8=trois(c,b9),B8=trois(mixColor(c,0x1c2a24,.30),b9),n8=12;face(Array.from({length:n8},(_,i)=>{const b=i*tau/n8,g=(sin(b)*(1+.07*sin(b*5+v0))*q+u)*e;return [x+g*cos(a),h*(v*.75+.35)+cos(b)*q*e*.86,z-g*sin(a)]}),Array.from({length:n8},(_,i)=>i<3||i>9?T8:B8))}continue}
   const w=al(3.0,4.6)*s,d=al(3.4,5.2)*s,h=al(2.1,3.4)*s,t9=al(1.5,2.3)*s,ry=a+(al()<.5?0:PI/2)+al(-.22,.22),c=cos(ry),q=sin(ry),pt=(u,y,v)=>[x+c*u+q*v,y,z-q*u+c*v],mur=[0xcdb592,0xc79f6c,0xb9b2a6,0xd9c7a2][floor(al(4))],toit=[0x9c4a34,0xa85a38,0x5c6c80,0x86443a,0x66758a][floor(al(5))],W=w/2,D=d/2,o=.28,Mu=teint(mur),haut=(e,i)=>teint(mixColor(toit,i&1?0x2a1a18:0xffd8b0,i&1?.16:.06))
   const vers=(L,m,c9,e)=>{const n9=[0,1,2].map(i=>(L[0][i]+L[2][i])/2-m[i]);if(n9[0]*L[0][0]+n9[2]*L[0][2]>0&&abs(n9[1])<.4)return;const k9=normale(L);poser(L,c9,e,k9[0]*n9[0]+k9[1]*n9[1]+k9[2]*n9[2]<0)},m=pt(0,h*.5,0)
   for(const f of [-1,1]){vers([pt(f*W,0,-D),pt(f*W,0,D),pt(f*W,h,D),pt(f*W,h,-D)],m,Mu,[.66,.66,1,1]);vers([pt(-W,0,f*D),pt(W,0,f*D),pt(W,h,f*D),pt(0,h+t9,f*D),pt(-W,h,f*D)],m,Mu,[.66,.66,1,1.05,1])}
   for(const f of [-1,1]){const n8=r<34?6:3,E=f*(W+o),y0=h-.20,y1=h+t9+.10;for(let i=0;i<n8;i++){const u0=i/n8,u1=(i+1)/n8,V8=v=>[E*(1-v),mix(y0,y1,v)],[a0,b0]=V8(u0),[a1,b1]=V8(u1);vers([pt(a0,b0,-D-o),pt(a0,b0,D+o),pt(a1,b1,D+o),pt(a1,b1,-D-o)],pt(0,h-.6,0),haut(f,i),[.84,.84,1.04,1.04])}}
   {const y=h+t9+.10;poser([pt(-.16,y-.09,-D-o),pt(.16,y-.09,-D-o),pt(.16,y-.09,D+o),pt(-.16,y-.09,D+o)],teint(mixColor(toit,0xffd8b0,.30)),1.02,normale([pt(-.16,0,-D),pt(.16,0,-D),pt(.16,0,D)])[1]<0)}
   const V9=[0x55666e,0xf2b45c,0xffc772].map(rvb).map((v,h)=>v.map((q,i)=>mix(q,voile[h][i],b9*(h?.35:.8))));for(let j=0;j<4;j++){const cote=j<2,f=j%2?1:-1,N=cote?[c*f,-q*f]:[q*f,c*f];if(N[0]*x+N[1]*z>-.35*r||al()<.30)continue;const e=al(-.22,.22)*(cote?d:w),y=h*al(.42,.62),g=.24*s,u9=.012,veille=al()<.55?1:.38;face(cote?[pt(f*(W+u9),y-g,e-g*.8),pt(f*(W+u9),y-g,e+g*.8),pt(f*(W+u9),y+g,e+g*.8),pt(f*(W+u9),y+g,e-g*.8)]:[pt(e-g*.8,y-g,f*(D+u9)),pt(e+g*.8,y-g,f*(D+u9)),pt(e+g*.8,y+g,f*(D+u9)),pt(e-g*.8,y+g,f*(D+u9))],[V9[0],V9[1].map(v=>v*mix(.6,1,veille)),V9[2].map(v=>v*veille)])}
   if(al()<.6){const u=al(-.2,.2)*w,v=al(-.3,.3)*d,e=.24*s,y=h+t9*.75,Ch=teint(mixColor(mur,0x7a5a4c,.45));for(const f of [-1,1]){vers([pt(u+f*e,y,v-e),pt(u+f*e,y,v+e),pt(u+f*e,y+1.0*s,v+e),pt(u+f*e,y+1.0*s,v-e)],pt(u,y+.5*s,v),Ch,.9);vers([pt(u-e,y,v+f*e),pt(u+e,y,v+f*e),pt(u+e,y+1.0*s,v+f*e),pt(u-e,y+1.0*s,v+f*e)],pt(u,y+.5*s,v),Ch,.8)}}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(P.length),3));G.setIndex(I);G.computeBoundingSphere();O.heures=C.map(L=>new Float32Array(L));return G}
 O.teinter=()=>{const {k,n}=soleil9();if(abs(k-O.k)+abs(n-O.n)<.02)return;O.k=k;O.n=n;const A=O.o.geometry.attributes.color,c=A.array,[J,S,N]=O.heures;for(let i=0;i<c.length;i++)c[i]=mix(mix(J[i],S[i],k),N[i],n);A.needsUpdate=true}
 const ranger=()=>{O.o?.parent?.remove(O.o)};{const rendre=ressort;ressort=r=>{ranger();return rendre(r)}}
 O.suivre=r=>{
  if(!O.on||R.software)return;const c=refaite15(r)?O.creux[r.k]:false;if(c===false){ranger();return}if(!O.o){O.m=new T.MeshBasicMaterial({vertexColors:true,fog:false,depthWrite:false,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:1e8});O.o=new T.Mesh(peindre(),O.m);O.o.renderOrder=-9;O.o.frustumCulled=false;O.o.userData.scenery=true;O.o.userData.dehors15=true}
  if(O.o.parent!==town)town.add(O.o);O.o.userData.q=r.k;O.o.visible=true;O.o.rotation.y=floor(abs(r.x*.37+r.z*.11)%4)*PI/2;O.ou=[r.x,-(c??.62),r.z];O.teinter();O.placer()}
 const pres=.60;O.placer=()=>{const o=O.o;if(!o?.visible||!O.ou)return;O.teinter();const c=toTown(camera.position.x,camera.position.z);o.position.set(mix(c.x,O.ou[0],pres),mix(camera.position.y,O.ou[1],pres),mix(c.z,O.ou[2],pres));o.scale.setScalar(pres)}
 {const avant=drawRoom;drawRoom=()=>{avant();O.placer()}}
 const garder=r=>{if(!refaite15(r)||!r.murs||typeof alentour9!=='object'||!alentour9.lieux?.[r.k])return;for(const c in r.murs){const u=r.murs[c].userData;if(u.garde15)continue;u.garde15=true;const W=r.cotes?.[c]||{},P=[],I=[],pan=(x0,x1,y0,y1,z)=>{const n=P.length/3;P.push(x0,y0,z,x1,y0,z,x1,y1,z,x0,y1,z);I.push(n,n+1,n+2,n,n+2,n+3)}
   for(const f of W.fenetres||[])if(f.dehors!==false)pan(f.u-f.w/2-.02,f.u+f.w/2+.02,f.y-f.h/2-.02,f.y+f.h/2+.02,.215);for(const v of W.vides||[])pan(v[0]-.02,v[1]+.02,v[2]-.02,v[3]+.02,.235);for(const q of r.issues||[])if(q.cote===c&&alentour9.porte?.(r,q))pan(q.u-q.w/2-.12,q.u+q.w/2+.12,-.02,q.h+.14,(q.fond||1.75)+.02)
   if(!P.length)continue;const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setIndex(I);const m=murDe(r,c),o=new T.Mesh(G,ecranMat13());o.position.set(m.x,0,m.z);o.rotation.y=m.ry;o.renderOrder=-10;o.userData.ecran=true;r.murs[c].add(o)}}
 listeners.push(name=>{if(name==='room'&&roomNow&&!R.software){garder(roomNow);O.suivre(roomNow)}})
}
//@@ visiere.js
'use strict'
const visiere15={on:true,partout:true,haut:1.25,lots:11,ms:0,caches:0}
{
 const O=visiere15,M4=new T.Matrix4(),v=V(),E=[0,0,0]
 const place=O.place=o=>{const M=new T.Matrix4();for(let q=o;q&&q!==town;q=q.parent){if(q.matrixAutoUpdate!==false)q.updateMatrix();M.premultiply(q.matrix)}return M}
 function pieces(g,M,vers=null){
  const I=g.index.array,P=g.attributes.position,L=[],Z=min(I.length,g.drawRange.start+g.drawRange.count);let i=g.drawRange.start;while(i<Z){let fin=-1,k=i,bas=1e9;for(;k<Z;k+=3){const u=min(I[k],I[k+1],I[k+2]);if(u>fin&&k>i)break;bas=min(bas,u);fin=max(fin,I[k],I[k+1],I[k+2])}
   const b=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let n=bas;n<=fin;n++){v.fromBufferAttribute(P,n).applyMatrix4(M);const q=vers?vers(v.x,v.y,v.z):[v.x,v.y,v.z];for(let c=0;c<3;c++){if(q[c]<b[c])b[c]=q[c];if(q[c]>b[c+3])b[c+3]=q[c]}}L.push({i,k,b});i=k}
  return L}
 const touche=(a,b,e)=>a[0]-e<b[3]&&a[3]+e>b[0]&&a[1]-e<b[4]&&a[4]+e>b[1]&&a[2]-e<b[5]&&a[5]+e>b[2],unir=(a,b)=>{for(let c=0;c<3;c++){a[c]=min(a[c],b[c]);a[c+3]=max(a[c+3],b[c+3])}return a}
 const plancher=r=>r.etage?ground(r.x1-.6,(r.z0+r.z1)/2):0
 const auMur=(b,r)=>{if(!r?.w||!r.d)return false;const X=b[3]-b[0],Z=b[5]-b[2];return X>Z?r.d/2-abs((b[2]+b[5])/2-r.z)<.95:r.w/2-abs((b[0]+b[3])/2-r.x)<.95}
 const poutre=O.poutre=(b,s,r=null)=>b[1]>s+1.9&&max(b[3]-b[0],b[5]-b[2])>2.4&&min(b[3]-b[0],b[5]-b[2],b[4]-b[1])<.7&&!auMur(b,r)
 const menu=b=>max(b[3]-b[0],b[4]-b[1],b[5]-b[2])<.16
 const plat=(b,s)=>b[4]<s+.12||b[4]<s+1&&(b[3]-b[0])*(b[5]-b[2])>9||max(b[3]-b[0],b[5]-b[2])>60
 const ecart=(a,b)=>hypot(max(0,a[0]-b[3],b[0]-a[3]),max(0,a[1]-b[4],b[1]-a[4]),max(0,a[2]-b[5],b[2]-a[5]))
 const serrer=B=>{if(B.length<48)return B;const m=new Map();for(const b of B){const k=[0,1,2].map(c=>floor((b[c]+b[c+3])*1.67)).join(),q=m.get(k);if(q)unir(q,b);else m.set(k,b.slice())}return [...m.values()]}
 const solide=o=>o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&o.geometry?.index&&!o.renderOrder&&!o.material.transparent&&o.material.colorWrite!==false
 const formes=(r,deja)=>{const regles=new Set([...r.walls||[],...r.hung||[],...r.hauts||[]]),L=[],voir=m=>{if(m.userData.visiere){deja.push(m);return}if(regles.has(m)||m.userData.nid||m.userData.rayon||m.userData.plan||m.userData.face||m.userData.dehors15||m.userData.main31)return;if(solide(m)&&m.geometry.index.count>=36)L.push(m);for(const c of m.children)voir(c)};for(const o of town.children)if(o.userData.q===r.k)voir(o);return L}
 const versMur=(r,[nx,nz],p,o)=>{const x=p[0]-r.x,z=p[2]-r.z;o[0]=z*nx-x*nz;o[1]=p[1];o[2]=(nx?r.w:r.d)/2-x*nx-z*nz;return o}
 function saillies(r){const s=plancher(r);for(const m of [...r.walls||[],...r.hung||[]]){const u=m.userData;if(!u.face||u.boites15)continue;const vers=(x,y,z)=>versMur(r,u.face,[x,y,z],[0,0,0]),B=[];m.traverse(o=>{if(o!==m&&o.userData.nid)return;if(solide(o))for(const {b} of pieces(o.geometry,place(o),vers))if(b[4]>s+1.35&&b[5]>.10&&b[2]<2.4&&b[3]-b[0]<60)B.push(b)});u.boites15=serrer(B);u.large15=B.length?B.reduce((a,b)=>unir(a,b),B[0].slice()):null}}
 const flammes=r=>{const L=[];if(!chandelle12)return L;for(const o of town.children)if(o.userData.q===r.k&&!o.userData.nid)o.traverse(m=>{if(m.isMesh&&m.material===chandelle12&&!m.userData.visiere&&!m.userData.vu15)L.push(m)});return L}
 const commune=g=>{for(const F of [typeof forged==='object'?forged:null,typeof figurines==='object'?figurines.formes:null])if(F)for(const v of F.values())if(v===g)return true;return false}
 let tour=0;const debout=m=>{while(m.parent)m=m.parent;return m===world}
 function preparer(r){
  if(R.software)return;const chantier=r.reserve?.groupe||r.murs||r,neuf=!r.visiere15||r.visiere15.de!==chantier;if(!neuf&&++tour%24)return
  const de=typeof performance==='object'?performance.now():0,s=plancher(r),S=[],deja=[];saillies(r);const F9=formes(r,deja).filter(m=>!m.userData.vu15);if(!neuf&&!F9.length)return
  r.visiere15=neuf?[]:r.visiere15.filter(l=>l.M.some(debout));r.visiere15.de=chantier
  for(const m of F9){m.userData.vu15=true;const M=place(m);for(const q of pieces(m.geometry,M))if(q.k>q.i){q.m=m;S.push(q)}}
  const pere=S.map((_,i)=>i),tete=i=>{while(pere[i]!==i)i=pere[i]=pere[pere[i]];return i},cases=new Map(),G=S.map(q=>poutre(q.b,s,r)?1:plat(q.b,s)?2:0)
  S.forEach((q,i)=>{if(G[i])return;const b=q.b;for(let x=floor(b[0]*2);x<=floor(b[3]*2);x++)for(let z=floor(b[2]*2);z<=floor(b[5]*2);z++){const k=x*4099+z,c=cases.get(k);if(!c){cases.set(k,[i]);continue}for(const j of c){const p=tete(i),n=tete(j);if(p!==n&&touche(b,S[j].b,menu(b)||menu(S[j].b)?.045:.012))pere[max(p,n)]=min(p,n)}c.push(i)}})
  const lots=new Map();S.forEach((q,i)=>{if(G[i]===2)return;const k=G[i]===1?'p'+floor(q.b[1]):tete(i),l=lots.get(k);if(l){unir(l.b,q.b);l.L.push(q)}else lots.set(k,{b:q.b.slice(),L:[q],p:G[i]===1})})
  const pese=l=>(l.b[4]-s-1)*hypot(l.b[3]-l.b[0]+.1,l.b[5]-l.b[2]+.1)*(l.b[1]>s+1.5?3:1),H=[...lots.values()].filter(l=>l.b[4]>s+O.haut),W=H.filter(l=>l.p),L=H.filter(l=>!l.p).sort((p,q)=>pese(q)-pese(p)),T9=L.splice(0,O.lots)
  const coins=new Map();for(const l of L){const g=T9.find(g=>ecart(g.b,l.b)<.22);if(g){unir(g.b,l.b);g.L.push(...l.L);continue}const k=(l.b[0]+l.b[3]>2*r.x?1:0)+(l.b[2]+l.b[5]>2*r.z?2:0)+(l.b[1]>s+1.6?4:0),c=coins.get(k);if(c){unir(c.b,l.b);c.L.push(...l.L)}else coins.set(k,l)}
  if(neuf)for(const m of deja){const q=m.userData.lot15;m.visible=true;if(q)r.visiere15.push({...q,M:[m],cache:false})}
  const tous=[...W,...T9,...coins.values()];if(!tous.length)return;const pris=new Map();tous.forEach((l,n)=>{for(const q of l.L)pris.set(q,n);l.M=[];l.B=serrer(l.L.map(q=>q.b))})
  const par=new Map();for(const q of S){let e=par.get(q.m);if(!e)par.set(q.m,e=new Map());const n=pris.get(q)??-1;let l=e.get(n);if(!l)e.set(n,l=[]);l.push(q)}
  for(const [o,e] of par){let g=o.geometry;const I=g.index.array;if(e.size===1&&e.has(-1))continue
   if(commune(g)){const n=new T.BufferGeometry();for(const k in g.attributes)n.setAttribute(k,g.attributes[k]);n.setIndex(g.index);n.boundingSphere=g.boundingSphere?.clone()||null;o.geometry=g=n}
   const liste=L9=>{const J=new I.constructor(L9.reduce((n,q)=>n+q.k-q.i,0));let n=0;for(const q of L9){J.set(I.subarray(q.i,q.k),n);n+=q.k-q.i}return new T.BufferAttribute(J,1)}
   for(const [n,L9] of e){if(n<0)continue;const G9=new T.BufferGeometry();for(const k in g.attributes)G9.setAttribute(k,g.attributes[k]);G9.setIndex(liste(L9));G9.computeBoundingSphere();const m=new T.Mesh(G9,o.material);Object.assign(m,{castShadow:o.castShadow,receiveShadow:o.receiveShadow,customDepthMaterial:o.customDepthMaterial});Object.assign(m.userData,{visiere:true,sand:o.userData.sand,scenery:o.userData.scenery});m.userData.lot15={b:tous[n].b,B:tous[n].B,p:tous[n].p};o.add(m);tous[n].M.push(m)}
   g.setIndex(liste(e.get(-1)||[]));g.setDrawRange(0,Infinity);g.computeBoundingSphere()}
  for(const o of flammes(r)){o.userData.vu15=true;const g=o.geometry,P=g.attributes.position,Mo=place(o),par=new Map();for(let n=0;n<P.count;n+=4){v.fromBufferAttribute(P,n).applyMatrix4(Mo);const q=[v.x-.03,v.y-.07,v.z-.03,v.x+.03,v.y+.01,v.z+.03],l=tous.findIndex(l=>touche(l.b,q,.01)&&(l.B||[l.b]).some(b=>touche(b,q,.02)));let e=par.get(l);if(!e)par.set(l,e=[]);e.push(n,n+1,n+2,n,n+2,n+3)}
   if(par.size===1&&par.has(-1))continue;for(const [l,I] of par){if(l<0)continue;const G9=new T.BufferGeometry();for(const k in g.attributes)G9.setAttribute(k,g.attributes[k]);G9.setIndex(I);G9.boundingSphere=g.boundingSphere;const m=new T.Mesh(G9,o.material);m.renderOrder=o.renderOrder;m.userData.visiere=true;m.userData.lot15={b:tous[l].b,B:tous[l].B,p:tous[l].p};o.add(m);tous[l].M.push(m)}g.setIndex(par.get(-1)||[])}
  r.visiere15.push(...tous.map(({b,B,M,p})=>({b,B,M,p,cache:false})));O.ms=(typeof performance==='object'?performance.now():0)-de}
 O.preparer=preparer
 const fond=(g,r,p)=>{let e=0;g.traverse(o=>{const P=o.isMesh&&o.geometry?.attributes.position;if(!P)return;const M=place(o);for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(M);e=max(e,(v.x-r.x)*p[0]+v.y*p[1]+(v.z-r.z)*p[2]-p[3])}});return min(e,1.1)}
 const coupe=(b,o,q,e,fin)=>{let u=0,w=fin;for(let c=0;c<3;c++){const d=q[c]-o[c],lo=b[c]-e-o[c],hi=b[c+3]+e-o[c];if(abs(d)<1e-6){if(lo>0||hi<0)return false;continue}const s=lo/d,r=hi/d;u=max(u,min(s,r));w=min(w,max(s,r));if(u>=w)return false}return true}
 const vises=[[0,1.66],[0,2.02],[-.34,1.62],[.34,1.62],[-.24,1.94],[.24,1.94],[0,1.28]],Q=vises.map(()=>[0,0,0]),oeil=[0,0,0],K=vises.map(()=>[0,0,0])
 const loin=(b,o)=>{let d=0;for(let c=0;c<3;c++)d+=max(0,b[c]-o[c],o[c]-b[c+3])**2;return d}
 function gene(b,B,cache,pres,combien,o=E,L=Q){
  const e=cache?.16:.05,p=(pres+(cache?.15:0))**2,large=loin(b,o)<p;let vu=false;if(!large){for(let i=0;i<combien&&!vu;i++)vu=coupe(b,o,L[i],e,1);if(!vu)return false}
  for(const q of B||[b]){if(large&&loin(q,o)<p)return true;for(let i=0;i<combien;i++){const c=L[i],d=hypot(c[0]-o[0],c[1]-o[1],c[2]-o[2]);if(coupe(q,o,c,e,max(0,1-.42/d)))return true}}
  return false}
 O.viser=()=>{const c=toTown(camera.position.x,camera.position.z);E[0]=c.x;E[1]=camera.position.y;E[2]=c.z;const dx=here.x-c.x,dz=here.z-c.z,l=hypot(dx,dz)||1,y=a.floor;vises.forEach(([s,h],i)=>{Q[i][0]=here.x-dz/l*s;Q[i][1]=y+h;Q[i][2]=here.z+dx/l*s})}
 const boitesNid=g=>g.userData.boites15??=(()=>{const L=[];g.traverse(o=>{if(solide(o))for(const {b} of pieces(o.geometry,place(o)))if(b[3]>=b[0])L.push(b)});return {B:serrer(L),b:L.length?L.reduce((a,b)=>unir(a,b),L[0].slice()):null}})()
 const libre=()=>pastime?.kind==='nid'||!!sheet?.fixe
 {const avant=drawRoom;drawRoom=()=>{
  avant();const r=roomNow;if(!r||!O.on||!O.partout&&!refaite15(r))return;preparer(r);const tout=libre();O.viser();let n=0
  for(const q of r.visiere15||[]){const c=!tout&&(q.p&&E[1]>q.b[1]-.25||gene(q.b,q.B,q.cache,q.b[1]>a.floor+1.5?.85:.5,7));if(c)n++;if(c!==q.cache){q.cache=c;for(const m of q.M)m.visible=!c}}
  if(!tout)for(const L of [r.walls,r.hung])for(const m of L||[]){const u=m.userData;if(!m.visible||!u.large15)continue;versMur(r,u.face,E,oeil);for(let i=0;i<6;i++)versMur(r,u.face,Q[i],K[i]);const c=gene(u.large15,u.boites15,u.cache15,.45,6,oeil,K);u.cache15=c;if(c){m.visible=false;n++}}
  if(!tout)for(const g of r.hauts||[]){const u=g.userData,p=u.plan;if(p&&g.visible&&(E[0]-r.x)*p[0]+E[1]*p[1]+(E[2]-r.z)*p[2]-p[3]<(u.fond15??=fond(g,r,p))+.32)g.visible=false}
  for(const g of nidMeshes){const o=g.userData.nid;if(!o||o===pastime?.objet)continue;const k=nidGoods[o.k]?.kind;if(k==='mur'||k==='tapis'||k==='petit')continue;const {b,B}=boitesNid(g);if(!b||b[4]<a.floor+1.45&&k!=='plafond')continue;const c=!tout&&gene(b,B,g.userData.cache15,.45,6);g.userData.cache15=c;if(k==='plafond')g.visible=!c;else if(c)g.visible=false;if(c)n++}
  O.caches=n}}
 listeners.push(name=>{if(name==='room'&&roomNow&&(O.partout||refaite15(roomNow)))preparer(roomNow)})
}
//@@ ouverture.js
'use strict'
// Un seul fichier, ouverture.mp3, fait de six petits MP3 bout à bout : le film (montée et choc), puis les cinq parties du thème. Partition, outils et sources dans atelier/ouverture, licences dans ouverture-LICENSE.txt.
const ouverture16={repere: {"tranches":{"film":[0,159347],"defi":[159347,280449],"camp":[439796,280449],"serment":[720245,280449],"chevauchee":[1000694,280449],"tous":[1281143,280449]},"debut":0.1,"montee":[0.1,2.96],"choc":[3.105,4.728254],"avant":0.246667,"tour":15.786667,"queue":1.2499} ,mesure:4*2.96/6,volume:.74,page:.46,tranches:{},suite:null,etat:'silence',passees:[]}
{
 const O=ouverture16,D=typeof depart==='object'?depart:{},box=typeof $==='function'?$('#menu'):null,ici=()=>sound?.currentTime||0,airs=k=>k.split('+'),prete=k=>airs(k).every(q=>O.tranches[q])
 let octets=null,poste=null,choc=0,film=false,joue=false,terme=0,apres=0,coups={},theme=null,garde=0,baisse=0
 const enRoute={},rates={},calme=O.calme=()=>!film&&performance.now()>apres
 O.lire=nom=>{
  if(O.tranches[nom])return Promise.resolve(O.tranches[nom]);if(enRoute[nom])return enRoute[nom];if(!calme()||rates[nom]>2)return Promise.resolve(null)
  return enRoute[nom]=(async()=>{
   if(D.lu!==false)D.demander?.();octets??=await D.musique;const s=D.ecouter?.()||sound,[de,l]=O.repere.tranches[nom];if(!octets||!s||!calme())return null
   const b=await new Promise((ok,non)=>{const p=s.decodeAudioData(octets.slice(de,de+l),ok,non);p?.catch?.(non)});return O.recevoir(nom,b)
  })().catch(()=>{rates[nom]=(rates[nom]||0)+1;return null}).finally(()=>{delete enRoute[nom]})
 }
 O.recevoir=(nom,b)=>{const n=min(b.length,floor(b.sampleRate*.085)),x=new Float32Array(n);if(b.copyFromChannel)b.copyFromChannel(x,0);else x.set(b.getChannelData(0).subarray(0,n));let haut=0,i=0;for(let k=0;k<n;k++)haut=max(haut,abs(x[k]));while(i<n&&abs(x[i])<haut*.35)i++;return O.tranches[nom]={b,clap:i/b.sampleRate}}
 const menage=()=>{const {tour,queue}=O.repere,G=new Set([...(theme?.U||[]).filter(u=>u[1]+tour+queue>ici()-.2).flatMap(u=>airs(u[0])),...airs(O.suite||'')]);if(!joue||ici()<choc+O.repere.choc[1]+.3)G.add('film');for(const q in O.tranches)if(!G.has(q))delete O.tranches[q]}
 const gain=(v,vers)=>{const g=sound.createGain();g.gain.value=v;g.connect(vers);return g}
 const table=()=>{
  if(poste?.s===sound)return poste
  const V=gain(O.volume,sound.sortie||sound.destination),F=sound.createBiquadFilter();F.type='lowpass';F.frequency.value=19000;F.Q.value=.3;F.connect(V);coups={};theme=null;return poste={s:sound,V,F}
 }
 const source=(g,nom,quand,de,duree)=>{const q=sound.createBufferSource(),t9=O.tranches[nom];q.buffer=t9.b;q.connect(g);q.start(max(ici(),quand),t9.clap+de,duree);return q}
 const poser=(nom,quand,{de=0,fondu=0}={})=>{
  const P=table(),[d0,l]=O.repere[nom],t0=max(ici(),quand),g=gain(fondu?.0001:1,P.V);if(fondu){g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(1,t0+fondu)}
  const e={g,t0,nom,L:[source(g,'film',t0,d0+de,max(.01,l-de))]};e.L[0].onended=()=>{try{g.disconnect()}catch{}if(coups[nom]===e)delete coups[nom]};return coups[nom]=e
 }
 const eteindre=(e,d=.05)=>{
  if(!e)return;const n=ici();if(coups[e.nom]===e)delete coups[e.nom]
  if(theme===e){theme=null;while(e.U.length&&e.U.at(-1)[1]>n-2){O.suite=e.U.pop()[0];O.passees.pop()}}
  try{if(e.t0>n+.002){for(const q of e.L)q.stop(0);return}const v=e.g.gain.value;e.g.gain.cancelScheduledValues?.(n);e.g.gain.setValueAtTime(v,n);e.g.gain.linearRampToValueAtTime(0,n+d);for(const q of e.L)q.stop(n+d+.02)}catch{}
 }
 O.ordre=['defi','camp','serment','chevauchee','tous'];O.poids={defi:1,camp:1.2,serment:1,chevauchee:1.1,tous:.5,'camp+defi':.7,'camp+serment':.7,'camp+tous':.5,'defi+tous':.6,'serment+defi':.6,'serment+tous':.5}
 O.suivante=(L,hasard=Math.random)=>{
  if(L.length<O.ordre.length)return O.ordre[L.length]
  const fin=L.at(-1),grande=airs(fin).at(-1)==='tous',choix=n=>Object.keys(O.poids).filter(k=>!airs(k).some(q=>airs(fin).includes(q))&&!L.slice(-n).includes(k)&&!(grande&&(airs(k).includes('tous')||!['camp','serment'].includes(airs(k)[0])))),C=[4,2,1].map(choix).find(c=>c.length)||['camp']
  let q=hasard()*C.reduce((s,k)=>s+O.poids[k],0);for(const k of C)if((q-=O.poids[k])<0)return k;return C.at(-1)
 }
 const apresCela=()=>O.suite??=O.suivante(O.passees)
 const partie16=(k,quand)=>{
  const {debut,avant,tour,queue}=O.repere,[p,q]=airs(k),m=tour/2,u=quand+m-avant;if(!q)return [source(theme.g,p,quand-avant,debut,avant+tour+queue)]
  const g1=gain(1,theme.g),g2=gain(0,theme.g);g1.gain.setValueAtTime(1,u-.02);g1.gain.linearRampToValueAtTime(0,u+.08);g2.gain.setValueAtTime(0,u-.02);g2.gain.linearRampToValueAtTime(1,u+.02)
  return [source(g1,p,quand-avant,debut,m+.1),source(g2,q,u-.02,debut+m-.02,avant+m+queue+.02)]
 }
 const jouerTheme=(quand,fondu=0)=>{
  const P=table(),g=gain(fondu?.0001:1,P.F),t0=max(ici(),quand-O.repere.avant);if(fondu){g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(1,t0+fondu)}
  theme={g,t0,nom:'theme',L:[],U:[],prochaine:quand};enchainer()
 }
 const enchainer=()=>{
  const {tour}=O.repere,reste=()=>theme.prochaine-ici();if(!film)menage()
  if(theme.U.length&&reste()<13&&!prete(apresCela()))for(const q of airs(O.suite))O.lire(q)
  while(reste()<10){
   let k=apresCela();if(prete(k))O.suite=null;else{if(!theme.U.length||reste()>.9)break;k=airs(theme.U.at(-1)[0]).at(-1)}
   O.passees.push(k);theme.U.push([k,theme.prochaine]);theme.L=[...theme.L.slice(-4),...partie16(k,theme.prochaine)];theme.prochaine+=tour
  }
 }
 const retard=()=>min(.12,max(0,(sound.outputLatency||sound.baseLatency||0)-.012))
 const armer=q=>{eteindre(coups.choc);eteindre(theme);choc=q;poser('choc',q);if(prete(apresCela()))jouerTheme(q+O.mesure);O.etat='film'}
 const peut=()=>!!O.tranches.film&&typeof sound==='object'&&!!sound&&audioOn()&&!muted
 const rejoindre=()=>{
  if(!film||coups.montee||O.etat==='film'||!peut())return false;const n=ici(),l=O.repere.montee[1],reste=(terme-performance.now())/1000;if(reste<.15)return false
  rumeur?.taire?.(.05);const de=l-reste;poser('montee',n+.012,de<.05?{}:{de,fondu:.03});armer(n+.012+reste-retard());return true
 }
 O.ecoute=(quoi,ms=0,presse=false)=>{
  const n=ici()
  if(quoi==='film'){film=true;terme=performance.now()+ms;apres=terme+2500;return rejoindre()}
  if(quoi==='choc')apres=performance.now()+ms+2500;if(quoi==='fini')joue=true
  if(!film||!peut()){film=film&&quoi!=='fini';return false}
  if(quoi==='choc'){
   const q=n+ms/1000-retard();if(O.etat==='silence'){armer(q);return true}
   if(presse){const [,l]=O.repere.montee,de=max(0,l-ms/1000);eteindre(coups.montee,.05);poser('montee',n+.004,{de,fondu:.045})}
   if(abs(q-choc)>.004)armer(q);return true
  }
  if(quoi==='fini'){film=false;if(n<choc-.03){eteindre(coups.montee,.03);armer(n+.016)}return true}
  return false
 }
 const cache=()=>typeof document==='object'&&!!document.hidden,enPage=()=>typeof accueil==='object'&&accueil.vue!=='jeu'||document.querySelector?.('dialog[open]:not(#menu)')?.open===true||$('#boutique')?.hidden===false
 O.sonne=()=>!!(theme||coups.choc||coups.montee)
 O.ceder=(d=.09)=>{for(const e of [theme,...Object.values(coups)])eteindre(e,d);film=false;baisse=0;O.etat='silence'}
 O.regler=()=>{
  if(!poste&&!octets&&!Object.keys(O.tranches).length&&!D.musique)return
  const la=!!box?.open;if(la)joue=true;if(theme)enchainer();else if(film)rejoindre();if(film&&!la&&ici()<choc+.6)return
  if(film&&la&&ici()>choc)film=false
  if(!la||muted||cache()){
   if(O.sonne())O.ceder(muted?.03:cache()?.2:.6);if(joue&&!film&&!garde&&Object.keys(O.tranches).length&&typeof setTimeout==='function')garde=setTimeout(()=>{garde=0;if(!O.sonne()&&!film)O.tranches={}},20000);return
  }
  if(garde){clearTimeout(garde);garde=0}
  if(!audioOn())return
  if(!theme&&!film){
   if(!prete(apresCela())){for(const q of airs(O.suite))O.lire(q);return}
   rumeur?.taire?.(.05);jouerTheme(ici()+.02+O.repere.avant,.3);O.etat='menu';O.vise=0
  }
  if(baisse&&ici()-baisse>1.4){baisse=0;const g=theme?.g.gain,n=ici();try{g.cancelScheduledValues(n);g.setValueAtTime(g.value,n);g.linearRampToValueAtTime(1,n+.4)}catch{}}
  const v=(enPage()?O.page:1)*(1-.24*min(1,max(0,(theme?.U.length||0)-9)/16)),n=ici()
  if(abs((O.vise||0)-v)>.004&&n>choc+.4){O.vise=v;try{poste.V.gain.setTargetAtTime(O.volume*v,n,.16);poste.F.frequency.setTargetAtTime(enPage()?1500:19000,n,enPage()?.12:.3)}catch{}}
 }
 O.porte=()=>{const s=D.oreille;return !!s&&!muted&&!!D.musique&&s.state!=='running'&&!(globalThis.navigator?.webdriver&&!globalThis.porteEssai16)}
 O.ouvrir=()=>{
  O.muetBip=true;try{enableAudio()}catch{}confirmSound=false
  return new Promise(ok=>{const de=performance.now(),voir=()=>{if(audioOn()||performance.now()-de>110){O.muetBip=false;ok(audioOn())}else setTimeout(voir,12)};voir()})
 }
 {const prets=audioReady;audioReady=()=>{if(O.muetBip||box?.open||film)confirmSound=false;prets();O.regler()}}
 {const dit=audioStatus;audioStatus=()=>{dit();if(poste)O.regler()}}
 if(typeof arrivee==='object')arrivee.ecoute=(...x)=>{try{return O.ecoute(...x)}catch(e){console.error('ouverture',e);return false}}
 if(typeof keep==='object'&&keep.get('muet',false)===true)muted=true
 {const bascule=toggleAudio;toggleAudio=()=>{bascule();keep.set('muet',!!muted)};const b=$('#audio');if(b)b.onclick=toggleAudio}
 if(typeof setInterval==='function'&&box?.addEventListener&&typeof document.createElement==='function'){
  if(!muted)O.lire('film').then(()=>O.lire(airs(apresCela())[0]))
  setInterval(()=>{try{O.regler()}catch{}},100);box.addEventListener('close',()=>O.regler());document.addEventListener('visibilitychange',()=>O.regler())
  box.addEventListener('click',e=>{if(theme&&e.target?.closest?.('.combattre,.gold.large')&&coulisses.pret){const g=theme.g.gain,n=ici();baisse=n;try{g.cancelScheduledValues(n);g.setValueAtTime(g.value,n);g.linearRampToValueAtTime(.22,n+.25)}catch{}}},true)
 }
}
//@@ repit.js
'use strict'
const repit15={vif:0,mot:null,sautes:0,refus:0,coups:0,forts:new Set(['hit','bare','cut','lost','shield','break','parry','block','smash','smashed','tronc','delie','disarm','brise','slam','bond'])}
if(!R.software){
 const P=repit15,duel=()=>!roam?.active&&!paused
 listeners.unshift(name=>{if(P.forts.has(name)&&duel()){if(P.vif<3)P.coups++;P.vif=3}})
 listeners.push(name=>{if(name==='ready')brouiller15()})
 const dire=billets.dire,rendre=()=>{const [s,d]=P.mot;P.mot=null;if(!billets.annonce())dire(s,d)};billets.dire=(s,d)=>{if(s&&duel()&&!ended){P.mot=[s,d,P.vif>2?3:2,0];msg=max(msg,.05)}else{P.mot=null;dire(s,d)}}
 const due=pageDue14;pageDue14=now=>{if(P.vif>2&&P.sautes<3){P.sautes++;return false}P.sautes=0;return due(now)}
 listeners.push(name=>{if(name==='tick'){if(P.mot&&++P.mot[3]>8)rendre();return}if(name!=='draw')return;if(P.vif>0)P.vif--;if(P.mot&&--P.mot[2]<=0)rendre()})
}
{
 const P=repit15
 P.apprets=function*(q){
  if(R.software||!q?.chair||!q.corps9||typeof corpsNu!=='object'||!corpsNu.pret)return
  const C=corpsNu,lod=q.corps9.lod||0,peau=q.skinMat.color.getHex(),nus=(q.outfit!=='armure'||q.enBraies)&&!q.tronc10
  for(const [d,g] of [[true,true],[true,false],[false,true]]){C.retroussees(lod,d,g);yield}
  if(typeof gore!=='undefined'&&!gore)return
  for(const n of ['bras','jambe'])for(const g of [false,true]){C.moignon(n,g,lod,peau,nus);yield;limbMesh(q,n+(g?'G':'D'));yield}
  if(typeof tronc10==='object'&&tronc10.decouper&&q.suit)yield* tronc10.decouper(q)
  if(q.crin&&fighters.includes(q)&&typeof filmCrin9==='function')yield* filmCrin9(q)
 }
 P.figurant=(suit,v)=>({chair:true,corps9:{lod:0},light:0,outfit:'armure',suit:{geometry:suit},skinMat:material(v.peau)})
 if(!R.software&&typeof aisance==='object')listeners.push(name=>{if(name==='round'&&!roam?.active)aisance.etaler?.((function*(){yield* P.apprets(a);yield* P.apprets(b)})(),'apprets')})
}
//@@ plateau.js
'use strict'
const plateau19={pret:false,cles:new Set(),sons:{},appret:{}}
if(typeof reveils==='object'&&reveils.riche&&layered){
 const P=plateau19,A=apparat,L=entrees9,R9=reveils,neuves=S=>!!S&&!!S.E.tout19
 {const a0=parade.aide;parade.aide=(...q)=>neuves(A.en)?!q.length&&A.en.flou19>.02:a0(...q)}
 {const p0=parade.prises;parade.prises=(p,...q)=>p===a&&P.cles.has(A.de(p))?[]:p0(p,...q)}
 {const p0=parade.pouls;if(p0)parade.pouls=(...q)=>{if(!neuves(A.en))p0(...q)}}
 const ici=V(),reste={rais:1,brume:.16,lisere:1}
 {const d0=A.peindre;A.peindre=(...q)=>{
  const S=A.en;if(!neuves(S)||!parade.sujet||q[1]===0){d0(...q);return}
  parade.flou=S.flou19||0;const o=S.point19;parade.sujet={x:S.x,z:S.z,y:S.sol,r:S.large19||4.6,d:o?camera.position.distanceTo(ici.set(o[0],o[1],o[2])):0};for(const k in reste)parade[k]=S[k+'19']??reste[k]
  try{d0(...q)}finally{for(const k in reste)parade[k]=reste[k]}}}
 P.hausser=o=>{if(o.oeil){const y=level(o.oeil[0],o.oeil[2])+.15;if(o.oeil[1]<y)o.oeil[1]=y}return o}
 P.loger=(cle=A.de(a))=>!!P.sons[cle]?.some(q=>grenier.garnir?.(q))||!!P.appret[cle]?.(a)
 coulisses.file.push(()=>{if(typeof aisance!=='object'||!aisance.loge)return;const l0=aisance.loge;aisance.loge=()=>l0()||!!figurines.pret&&!roam.active&&P.loger()})
 listeners.push(name=>{if(name==='round'&&coulisses.pret)etaler((function*(){while(P.loger())yield})(),'plateau')})
 P.bruit=(S,nom,o={})=>R9.bruit(nom,S.son9?{...o,vers:S.son9.g}:o)
 const RUBAN=48,FIN=3,RANGS=[[0,0],[.55,.30],[.96,1],[1.05,0]],ruban=P.ruban={m:null,L:[],vie:.30,force:1,teinte:new T.Color(1,.96,.86)},r1=V(),r2=V()
 coulisses.file.push(()=>{
  const g=new T.BufferGeometry(),I=[],n=RANGS.length;for(const k of ['position','color'])g.setAttribute(k,new T.BufferAttribute(new Float32Array(RUBAN*n*3),3).setUsage(T.DynamicDrawUsage));for(let i=0;i<RUBAN-1;i++)for(let k=0;k<n-1;k++){const q=i*n+k;I.push(q,q+n,q+1,q+1,q+n,q+n+1)}g.setIndex(I)
  const m=ruban.m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));m.frustumCulled=false;m.renderOrder=6;m.visible=false;world.add(m)})
 ruban.vide=()=>{ruban.L.length=0;if(ruban.m)ruban.m.visible=false}
 const courbe=(v,q,i,u,c)=>{const p0=q[max(0,i-1)][c],p1=q[i][c],p2=q[min(q.length-1,i+1)][c],p3=q[min(q.length-1,i+2)][c],f=(a9,b9,d9,e9)=>.5*(2*b9+(d9-a9)*u+(2*a9-5*b9+4*d9-e9)*u*u+(3*b9-a9-3*d9+e9)*u*u*u);return v.set(f(p0.x,p1.x,p2.x,p3.x),f(p0.y,p1.y,p2.y,p3.y),f(p0.z,p1.z,p2.z,p3.z))}
 ruban.suivre=(x,A9,B9)=>{
  const q=ruban.L,m=ruban.m;if(!m)return;if(A9&&(!q.length||x>q[0].x+.004))q.unshift({x,a:A9.clone(),b:B9.clone()});while(q.length&&(q.length*FIN>RUBAN||x-q.at(-1).x>ruban.vie))q.pop();m.visible=q.length>1;if(!m.visible)return
  const P9=m.geometry.attributes.position.array,K9=m.geometry.attributes.color.array,c=ruban.teinte;let n=0,rangs=0;for(let i=0;i<q.length;i++)for(let s=0;s<(i<q.length-1?FIN:1);s++,rangs++){const w=s/FIN,o=courbe(r1,q,i,w,'a'),h=courbe(r2,q,i,w,'b'),x9=mix(q[i].x,q[min(q.length-1,i+1)].x,w),u=clamp(1-(x-x9)/ruban.vie),f=u*u*ruban.force*(i+s?1:.4)
   for(const [k,v] of RANGS){P9[n]=mix(o.x,h.x,k);P9[n+1]=mix(o.y,h.y,k);P9[n+2]=mix(o.z,h.z,k);K9[n]=c.r*f*v;K9[n+1]=c.g*f*v;K9[n+2]=c.b*f*v;n+=3}}
  m.geometry.setDrawRange(0,(rangs-1)*(RANGS.length-1)*6);m.geometry.attributes.position.needsUpdate=m.geometry.attributes.color.needsUpdate=true}
 P.jouer=(cle,grande,note)=>{const courte={...L[cle]};P.cles.add(cle);Object.assign(L[cle],{film:null,debut:null,pas:null,vue:null,fin:null},grande,{tout19:true,note:note||L[cle].note,court:courte});return courte}
 P.ouvrir=(p,S)=>{while(veiled&&P.loger(S.cle));S.son9=A.outils.canal()}
 P.fermer=(p,S)=>{S.son9?.taire(.4);R9.eteint(p,S);if(R9.rayons)R9.rayons.visible=false;ruban.vide();p.root.visible=true;p.oeil11=undefined;if(p.eyes)p.eyes.visible=true;if(p.cape)parade.souffler(p,0);A.nuit=0;tribunes.chut=0;for(const k in p.weapons)p.weapons[k].position.z=0}
 P.objets=()=>[typeof petales19==='object'&&petales19.objets,typeof banniere19==='object'&&banniere19.objets,typeof adeux19==='object'&&adeux19.objets].filter(Boolean).flatMap(o=>Object.values(o).filter(m=>m?.isObject3D&&m.parent===world))
 P.pret=true
}
//@@ petales.js
'use strict'
const petales19={}
if(plateau19.pret){
 const P19=petales19,S19=plateau19,A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,etape,alea,boum,clameur,poussiere,onde,grains}=A.outils,doux=R9.doux
 const Q=P19.Q={T:6.8,pose:1.14,large:1.36,vent:[1.42,2.0],monte:[2.26,3.22],tait:[3.26,3.46],lame:3.60,coupe:3.84,eclate:4.44,droit:[4.92,5.44],dernier:5.98}
 const RONDE=R9.ralenti([[0,0],[Q.vent[0],0],[Q.vent[0]+.30,1.5],[Q.tait[0],1.5],[Q.tait[1],.05],[9,.05]],9),ENVOL=R9.ralenti([[0,1.8],[.10,1.5],[.27,.16],[.60,.20],[1.02,1.14],[6,1.14]],6)
 const large=v=>{v=clamp(v);return v<.64?.05*sqrt(min(1,v/.05))+.38*Math.pow(sin(PI/2*v/.64),1.35):.43*Math.pow(max(0,1-((v-.64)/.36)**2),.46)}
 const forme=(nx,ny)=>{
  const M=[],O=[],I=[];for(let j=0;j<=ny;j++){const v=j/ny,l=max(large(v),large(clamp(v-.5/ny)),large(clamp(v+.5/ny)))*1.03+.012,bout=ease((v-.62)/.38);for(let i=0;i<=nx;i++){const u=i/nx*2-1,x=u*l,e=min(1.2,(x/.43)**2);M.push(x,.15*e*ease(v/.5)+.34*(v-.46)**2-.17*bout*bout*(.45+.55*e),v-.5);O.push(x,v);if(i<nx&&j<ny){const a=j*(nx+1)+i;I.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(M,3));g.setAttribute('ou',new T.Float32BufferAttribute(O,2));g.setIndex(I);g.computeVertexNormals();return g}
 const u19=P19.u={uLieu:{value:V()},uRonde:{value:0},uEclat:{value:0},uLueur:{value:0},uPerce:{value:.6},uQui:{value:[0,1,2,3].map(()=>new T.Vector4())},uHaut:{value:2.4},uCap:{value:0},uBas:{value:0},uCoeur:{value:new T.Vector4()},uTete:{value:new T.Vector4()}}
 const VOL=`attribute vec2 ou;attribute vec4 nee,jet,robe;uniform vec3 uLieu;uniform float uRonde,uEclat,uHaut,uCap,uBas;uniform vec4 uQui[4],uTete;varying vec2 vOu;varying vec4 vRobe;
  mat3 tourne19(vec3 a){vec3 c=cos(a),s=sin(a);return mat3(c.y*c.z,c.y*s.z,-s.y,s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y,c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y);}
  // La ronde : ils arrivent de loin, au ras du sable, par bonds, de derrière l'\u0153il et le long du mur ; ils tournent autour de lui, puis montent. Avant leur heure, personne.
  vec3 ronde19(float s,out vec3 a,out float la){float g=nee.w,h=fract(g*17.31),de=.95*fract(g*7.77),t=max(0.,s-de),q=clamp(t/(1.05+.25*h),0.,1.),k=smoothstep(.35,1.5,t);la=step(.0005,s-de);
   float galbe=1.26+.70*pow(abs(nee.z-.28)/.72,1.5)+.40*(h-.5),r=galbe+(nee.x-galbe)*pow(1.-q,1.9),th=nee.y+uCap+2.9*q*q*q+(1.9+2.9*fract(g*5.31))*max(0.,t-.50)*smoothstep(.4,1.1,t);
   vec3 p=uLieu+vec3(cos(th)*r,.03+(.06+.26*g)*abs(sin(t*6.5+g*30.))*(1.-k)+nee.z*2.80*smoothstep(.70,2.05,t)+k*.07*sin(t*3.1+g*40.),sin(th)*r);
   a=vec3(1.3*sin(t*(3.4+2.*h)+g*50.)+h*2.,g*40.+t*(1.6+h),1.1*sin(t*(2.6+g)+g*70.)+.5);return p;}
  void voler19(out vec3 p,out mat3 M9,out float taille){
   float g=nee.w,h=fract(g*17.31),la;vec3 a,c=ronde19(uRonde,a,la);p=c;taille=robe.w*la;vOu=ou;vRobe=vec4(robe.rgb,g);
   if(uEclat>0.){vec3 d;if(jet.w>.5){d=vec3(cos(nee.y),0.,sin(nee.y));c=uLieu+vec3(d.x*nee.x,nee.z,d.z*nee.x);a=vec3(g*7.,g*40.,g*5.);}else{d=vec3(c.x-uLieu.x,0.,c.z-uLieu.z);d/=max(length(d),1e-3);}
    // Lancé, freiné par l'air, puis il tombe en se balançant ; à terre il se couche et ne bouge plus.
    float K=2.4,vt=jet.w>.5?.50+.48*h:1.15+.85*h,Tl=max(.02,(c.y-uLieu.y+(jet.y+vt)/K-.016)/vt),t=min(uEclat,Tl),f=(1.-exp(-K*t))/K,b=t*(2.2+1.9*g)+g*40.,fou=exp(-t*2.1),pose=smoothstep(Tl-.30,Tl,uEclat);
    vec3 v=d*jet.x+vec3(-d.z,0.,d.x)*jet.z;v.y=jet.y;p=c+v*f;p.y-=vt*(t-f);p.xz+=.21*min(1.,t*1.5)*sin(b)*vec2(cos(g*50.),sin(g*50.));p.y=max(p.y,uLieu.y+.014+.010*g);
    a=vec3((1.-pose)*mix(.95*cos(b)+.35,a.x+t*(14.*g-7.),fou),g*40.+t*1.6*(h-.5),(1.-pose)*mix(.85*sin(b*.9+g*9.),a.z+t*(12.*h-6.),fou));}
   else if(jet.w>.5)taille=0.;
   // Il glisse autour du corps, de l'écu, de la bête : il ne les traverse pas.
   {vec2 e=p.xz-uQui[0].xz;float R=uQui[0].w*smoothstep(uHaut+.35,uHaut-.05,p.y),l=length(e);p.xz=uQui[0].xz+e*sqrt(l*l+R*R)/max(l,1e-3);}
   for(int i=1;i<4;i++){vec3 e=p-uQui[i].xyz;float l=length(e);p=uQui[i].xyz+e*sqrt(l*l+uQui[i].w*uQui[i].w)/max(l,1e-3);}p.y=max(p.y,uLieu.y+.012);
   #ifndef OMBRE19
   // Rien devant son regard ; et contre la vitre, ils s'effacent.
   if(uTete.w>0.){vec3 x=uTete.xyz-cameraPosition;float u=dot(p-cameraPosition,x)/dot(x,x);if(u>0.&&u<1.){vec3 e=p-cameraPosition-x*u;e.y-=clamp(e.y,-uBas*u,.12*u);float l=length(e),r=(.36*u+.05)*uTete.w*smoothstep(0.,.14,u)*smoothstep(1.,.86,u);p+=e*(sqrt(l*l+r*r)/max(l,1e-3)-1.);}}
   taille*=smoothstep(.45,2.3,distance(p,cameraPosition));
   #endif
   M9=tourne19(a);}`
 const PEAU=`varying vec2 vOu;varying vec4 vRobe;uniform float uLueur,uPerce;uniform vec4 uCoeur;float net19=1.,fil19=0.;
  float large19(float v){v=clamp(v,0.,1.);float q=(v-.64)/.36;return v<.64?.05*sqrt(min(1.,v/.05))+.38*pow(sin(1.5708*v/.64),1.35):.43*pow(max(0.,1.-q*q),.46);}
  float dedans19(vec2 o){return min(large19(o.y)-abs(o.x),(1.-.115*exp(-abs(o.x)/.062)-o.y)*.8);}`
 const COULEUR=`#include <color_fragment>
  {float v=vOu.y,l=large19(v),u=vOu.x/max(l,.03),d=dedans19(vOu),w=max(fwidth(d),1e-4);net19=clamp(d/w+.5,0.,1.);
   #ifdef VEDETTE19
   {float s=vOu.x*vCoupe.y+(v-.5)*vCoupe.z,q=s*vCoupe.x;if(vCoupe.x!=0.){net19*=clamp(q/max(fwidth(s),1e-4)+.5,0.,1.);fil19=exp(-abs(s)*46.)*vCoupe.w;}}
   #endif
   if(net19<.02)discard;vec3 c=vRobe.rgb,k=mix(mix(c*.70,uCoeur.rgb,uCoeur.a),c,smoothstep(.04,.52,v));k=mix(k,mix(c,vec3(.98,.97,.96),.40),.80*smoothstep(.45,1.0,v+.12*u*u));k=mix(mix(c,vec3(1.,.93,.76),.62),k,smoothstep(.0,.13,v));
   #ifdef VEDETTE19
   {float f=u*4.5*(1.+.5*v)+.22*sin(v*11.+u*3.)+.10*sin(v*29.),m=smoothstep(.13,.0,abs(fract(f)-.5))*(1.-smoothstep(.62,.95,v)),g=u*21.+1.4*sin(v*15.+u*5.),n=smoothstep(.5,.0,abs(fract(g)-.5));k*=1.-(.085*m+.04*n)*clamp(1.4-fwidth(g)*1.2,0.,1.);} // des veines fines, à peine
   #endif
   diffuseColor.rgb=k*(.93+.14*fract(vRobe.w*7.7));}`
 const LUMIERE=`#include <lights_fragment_end>
  #if NUM_DIR_LIGHTS > 0
  for(int i=0;i<NUM_DIR_LIGHTS;i++){float dos=max(0.,-dot(normal,directionalLights[i].direction));reflectedLight.directDiffuse+=diffuseColor.rgb*mix(vec3(1.),diffuseColor.rgb,.35)*directionalLights[i].color*dos*uPerce;}
  #endif`
 const matiere=vedette=>{
  const m=new T.MeshPhongMaterial({color:0xffffff,specular:0x3a3230,shininess:22,side:T.DoubleSide});m.alphaToCoverage=true;if(vedette)m.defines={VEDETTE19:1};m.customProgramCacheKey=()=>'petale19'+(vedette?'v':'')
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u19)
   s.vertexShader=vedette?s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 ou;attribute vec4 coupe,robe;varying vec2 vOu;varying vec4 vRobe,vCoupe;').replace('#include <begin_vertex>','#include <begin_vertex>\nvOu=ou;vRobe=robe;vCoupe=coupe;')
    :s.vertexShader.replace('#include <common>','#include <common>\n'+VOL).replace('#include <beginnormal_vertex>','vec3 lieu19;mat3 sens19;float long19;voler19(lieu19,sens19,long19);vec3 objectNormal=sens19*normal;').replace('#include <begin_vertex>','vec3 transformed=sens19*(position*long19)+lieu19;')
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+(vedette?'varying vec4 vCoupe;':'')+PEAU).replace('#include <color_fragment>',COULEUR).replace('#include <lights_fragment_end>',LUMIERE)
    .replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*uLueur+vec3(1.,.97,.88)*fil19;\n#include <opaque_fragment>\ngl_FragColor.a=net19;')}
  return m}
 const N=1060,TOUR=720;let O19=null
 {const f={};coulisses.file.push(()=>{f.fin=forme(2,4);f.gros=forme(12,14);f.ombre=forme(1,2)})
  coulisses.file.push(()=>{
   const r=dice(1907),nee=new Float32Array(N*4),jet=new Float32Array(N*4),robe=new Float32Array(N*4)
   for(let i=0;i<N;i++){const tour=i<TOUR,g=r(),k=i*4;nee.set(tour?[r(8.6,12.5),(i%5<3?-.72:1.10)+r(-.42,.42),r()**1.05,g]:[r(.05,.5),r(tau),r(.9,2.3),g],k);jet.set(tour?[r(1.2,6.6),r(-.6,3.4)+(i%7?0:2.2),r(.5,1.9),0]:[7.2*sqrt(r()),r(4.6,11.5),r(-.6,.6),1],k);robe[k+3]=r(.105,.190)}
   const inst=(g0,n)=>{const g=new T.InstancedBufferGeometry();for(const k in g0.attributes)g.setAttribute(k,g0.attributes[k]);g.setIndex(g0.index);for(const [k,x] of [['nee',nee],['jet',jet]])g.setAttribute(k,new T.InstancedBufferAttribute(x,4));g.instanceCount=n;return g},teinte=new T.InstancedBufferAttribute(robe,4)
   const g=inst(f.fin,N);g.setAttribute('robe',teinte);const nuee=new T.Mesh(g,matiere(false));nuee.castShadow=false;nuee.receiveShadow=false
   const go=inst(f.ombre,0);go.setAttribute('robe',teinte);const ombre=new T.Mesh(go,nuee.material),d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});d.defines={OMBRE19:1};d.customProgramCacheKey=()=>'petale19-ombre'
   d.onBeforeCompile=s=>{Object.assign(s.uniforms,u19);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VOL).replace('#include <begin_vertex>','vec3 lieu19;mat3 sens19;float long19;voler19(lieu19,sens19,long19);vec3 transformed=sens19*(position*long19*.9)+lieu19;')};ombre.customDepthMaterial=d;ombre.castShadow=true
   Object.defineProperty(ombre,'frustumCulled',{get:()=>false,set(){}});ombre.onBeforeShadow=()=>go.instanceCount=N;ombre.onAfterShadow=()=>go.instanceCount=0
   const gv=f.gros;gv.setAttribute('coupe',new T.InstancedBufferAttribute(new Float32Array(12),4));gv.setAttribute('robe',new T.InstancedBufferAttribute(new Float32Array(12),4));for(const k of ['coupe','robe'])gv.attributes[k].setUsage(T.DynamicDrawUsage)
   const vedettes=new T.InstancedMesh(gv,matiere(true),3);vedettes.instanceMatrix.setUsage(T.DynamicDrawUsage);vedettes.count=0;vedettes.castShadow=true
   for(const m of [nuee,ombre,vedettes]){m.frustumCulled=false;m.visible=false;world.add(m)}O19=P19.objets={nuee,ombre,vedettes,robe,teinte,N}})}
 const habiller=p=>{
  const l=wares.cape.items[(p===a?myLook():p.look)?.cape]||{main:p.team,hem:gold},c=h=>new T.Color(h),blanc=c(0xfffaf2),vif=h=>{const q=c(h),n=max(q.r,q.g,q.b);return n<.42?q.multiplyScalar(.42/max(.012,n)).lerp(blanc,.05):q},doser=q=>{const n=max(q.r,q.g,q.b);return n>.50?q.multiplyScalar(.50/n):q},m=doser(vif(l.main)),s=doser(vif(l.second??l.main))
  const clair=k=>m.clone().lerp(blanc,k).multiplyScalar(1-.16*k),K=[[.44,m],[.72,clair(.16)],[.88,clair(.34)],[.97,l.second!==undefined?s:clair(.52)],[1,clair(.72)]],r=dice(77);for(let i=0;i<N;i++){const u=r(),q=K.find(k=>u<=k[0])[1];O19.robe[i*4]=q.r;O19.robe[i*4+1]=q.g;O19.robe[i*4+2]=q.b}O19.teinte.needsUpdate=true
  {const force=h=>{const q=c(h),n=max(q.r,q.g,q.b),b9=min(q.r,q.g,q.b);return n<.03?0:(n-b9)/n*(1-.6*n)},k=[l.hem,l.second].filter(h=>h!==undefined).sort((x,y)=>force(y)-force(x))[0],q=c(l.main),pale=clamp((min(q.r,q.g,q.b)-.18)/.25),v=c(k??l.main).lerp(blanc,.10);u19.uCoeur.value.set(v.r,v.g,v.b,.70*pale)}
  P19.vif=m.clone().lerp(blanc,.07);P19.pale=m.clone().lerp(blanc,.45)}
 {const {mouler,mode,souffle,al}=grenier
  mouler('ronde19',1.5,.05,2,x=>{souffle(x,0,{a:.5,d:.34,lo:500,hi:2600,k:1.1,rude:7});for(let i=0;i<70;i++){const q=al(.05,1.25);souffle(x,q,{a:al(.004,.012),d:al(.010,.026),lo:al(900,1700),hi:al(2600,5200),k:al(.2,1)*sin(PI*min(1,.1+q*.7))})}})
  mouler('taille19',.9,.085,2,x=>{souffle(x,0,{a:.018,d:.035,lo:900,hi:7000,k:2.2});for(const [f,k] of [[2093,1],[3140,.6],[4186,.42],[5274,.25]])mode(x,.022,f*al(.997,1.003),.16,k*.5)})
  mouler('gerbe19',1.4,.09,2,x=>{souffle(x,0,{a:.006,d:.11,lo:140,hi:3600,k:2.2});for(let i=0;i<120;i++){const q=1.15*al(0,1)**1.6;souffle(x,q,{a:al(.003,.01),d:al(.010,.030),lo:al(700,1500),hi:al(2600,5600),k:al(.3,1.1)*(1-q*.6)})}})
  S19.sons.petales=['ronde19','taille19','gerbe19']}
 const goutte=(f,v=.05,l=1.4)=>{tone(f,f*.999,l,'sine',v);tone(f*2.01,f*2,l*.55,'sine',v*.34);tone(f*3.02,f*3,l*.3,'sine',v*.14)}
 const GESTE={noms:['rx','ry','tx','ty','bas','py'],
  b:[[0,.60,.12,-.34],[2.30,.60,.12,-.34],[2.80,.70,.50,-.30],[3.20,.60,1.00,-.10],[3.60,.60,1.02,-.06],[3.72,.64,.90,-.36],[3.84,.62,.60,-.54],[4.00,.44,.30,-.58],[4.18,.14,.04,-.54],[4.44,-.10,-.02,-.46],[4.92,-.12,-.02,-.44],[5.18,.38,.22,-.54],[5.44,.66,.36,-.40],[5.98,.66,.36,-.40],[6.07,.66,.342,-.40],[6.5,.66,.36,-.40],[6.8,.66,.36,-.40]],
  a:[[0,-.58,.02,-.18],[2.30,-.58,.02,-.18],[3.20,-.62,.16,-.36],[3.60,-.62,.18,-.38],[3.84,-.72,.10,-.14],[4.44,-.84,.10,.16],[4.92,-.84,.10,.16],[5.44,-.64,.20,-.36],[6.8,-.64,.20,-.36]],
  l:[[0,-1.12,-.30],[2.30,-1.12,-.30],[2.80,-.80,.62],[3.20,.10,1.40],[3.60,.20,1.45],[3.84,.70,.10],[4.18,1.0,-.70],[4.44,1.42,-.40],[4.92,1.42,-.40],[5.18,.12,.24],[5.44,-1.0,1.20],[5.98,-1.0,1.20],[6.07,-1.0,1.17],[6.5,-1.0,1.20],[6.8,-1.0,1.20]],
  c:[[0,-.16,-.04,-.56,.04,.05,0],[2.30,-.16,-.04,-.56,.04,.05,0],[3.20,-.02,-.30,-.30,.26,.10,.01],[3.60,-.01,-.34,-.28,.30,.12,.01],[3.84,-.10,.06,-.16,-.04,.14,0],[4.18,-.20,.26,-.02,-.20,.18,-.01],[4.44,-.24,.30,.10,-.58,.27,-.02],[4.92,-.23,.28,.10,-.56,.26,-.02],[5.44,.04,-.05,.02,.04,.02,.02],[6.8,.03,-.05,.04,.04,.02,.02]],
  s:[[0,-.06,-.04,.08,.06],[2.75,-.12,-.18,.14,.22],[4.38,-.16,.24,.20,-.34],[5.10,-.10,-.04,.12,.04]]}
 const PRISE={spear:1.12},vX=V(),vY=V(),vZ=V(),qA=new T.Quaternion(),qB=new T.Quaternion(),eA=new T.Euler(),mA=new T.Matrix4(),un=V(1,1,1)
 const fer=(p,S,s,v=V())=>p.sword.localToWorld(v.set(0,0,(S.prise||0)-(allonge9[p.weapon]||.5)*mix(.18,1,s)))
 const perchoir=(p,S)=>{
  if(!p.armed||!p.sword.visible)return p.hands[1].hand.localToWorld(V(0,.17,-.03));const m=p.weapons[p.weapon].children[0],g=m.geometry,L9=allonge9[p.weapon];m.updateWorldMatrix(true,false)
  if(S.perche?.g!==g||S.perche.quand!==S.scene){const Z=g.attributes.position;let y=-9,k=0;for(let i=0;i<Z.count;i++){if(Z.getZ(i)>-L9+.17||Z.getZ(i)<-L9+.03)continue;vX.fromBufferAttribute(Z,i).applyMatrix4(m.matrixWorld);if(vX.y>y){y=vX.y;k=i}}S.perche={g,quand:S.scene,v:V().fromBufferAttribute(Z,k)}}
  return S.perche.v.clone().applyMatrix4(m.matrixWorld)}
 Object.assign(P19,{fer,perchoir,habiller});const DEVANT=P19.DEVANT=[.0,1.12,1.49]
 const LONG=.235,montrer=(S,p9,q9,taille,moitie=0,fil=0,c=P19.vif)=>{const m=O19.vedettes,n=m.count++,g=m.geometry.attributes;m.setMatrixAt(n,mA.compose(p9,q9,vZ.setScalar(taille)));g.coupe.array.set([moitie,S.trait[0],S.trait[1],fil],n*4);g.robe.array.set([c.r,c.g,c.b,.4],n*4)}
 const vedettes=(p,S,X)=>{
  const m=O19.vedettes;m.count=0;const T9=X<Q.monte[0]||X>Q.dernier-1.3?perchoir(p,S):null
  if(X<Q.monte[0]){
   const u=clamp(X/Q.pose),r=1-u,ph=X*4.3+.6,x=X-Q.pose,pend=x>0?Math.exp(-x*4.2)*cos(x*15):0,frisson=etape(Q.vent[0]-.1,Q.vent[0]+.4,X);S.ou=vY.copy(T9);const [dx,,dz]=R9.la(S,.30*cos(ph)*r**.8,.24*sin(ph*.8)*r**.8)
   vY.x+=dx-S.x;vY.z+=dz-S.z;vY.y+=.020+1.02*r**1.25-.05*sin(ph*2)*r;eA.set(.95*sin(ph)*min(1,r*2.4)+.42*pend+.10+.16*frisson*sin(X*31),S.h+1.9+X*.9*r,.70*cos(ph*.9)*min(1,r*2.4)+.20*pend+.10*frisson*sin(X*37),'YXZ');montrer(S,S.p19=vY.clone(),S.q19=qA.setFromEuler(eA).clone(),LONG)}
  else if(X<Q.eclate){
   const u=ease((X-Q.monte[0])/(Q.monte[1]-Q.monte[0])),H=V(...R9.la(S,...DEVANT)),cap=S.h+PI+(S.phi19||0),x=X-Q.coupe;eA.set(PI/2-.10+.05*sin(X*1.7),cap,.16+.05*sin(X*2.1),'YXZ');qB.setFromEuler(eA)
   vY.copy(S.p19).lerp(H,u);vY.y+=.34*sin(PI*u)*(1-u)+.012*sin(X*2.3);const w=(1-u)*u*4;eA.set(3.1*w,2.4*w,1.2*w);qA.copy(S.q19).slerp(qB,u).multiply(new T.Quaternion().setFromEuler(eA))
   if(x<0)montrer(S,vY,qA,LONG*mix(1,1.12,u))
   else{
    const e=.115*(1-Math.exp(-x*8))+.13*x,l=.055*(1-Math.exp(-x*7)),[rx,,rz]=R9.la(S,-1,0);for(const f of [1,-1]){const o=vY.clone();o.y+=f*(f>0?e*1.02:e*.92)-.05*x*x;o.x+=(rx-S.x)*l*(f>0?1.25:.65);o.z+=(rz-S.z)*l*(f>0?1.25:.65);{const k=f*.045*(1-Math.exp(-x*16)),[fx,,fz]=R9.la(S,0,1);o.x+=(fx-S.x)*k;o.z+=(fz-S.z)*k}eA.set(-f*.95*(1-Math.exp(-max(0,x-.03)*3.4)),f*.35*(1-Math.exp(-x*3)),f*.30*(1-Math.exp(-x*4)));montrer(S,o,qA.clone().multiply(qB.setFromEuler(eA)),LONG*1.12,f,1.6*Math.exp(-x*4.5))}}}
  if(X>Q.dernier-1.3){
   const x=X-Q.dernier,u=clamp(1+x/1.3),r=1-u,ph=X*3.7+1.2,pend=x>0?Math.exp(-x*4.2)*cos(x*14):0,[dx,,dz]=R9.la(S,.34*cos(ph)*r**.8,.26*sin(ph)*r**.8);vY.copy(T9);vY.x+=dx-S.x;vY.z+=dz-S.z;vY.y+=.020+1.25*r**1.15-.05*sin(ph*2)*r
   eA.set(.9*sin(ph)*min(1,r*2.4)+.38*pend+.10,S.h+1.2+X*.7*r,.65*cos(ph*.9)*min(1,r*2.4)+.18*pend,'YXZ');montrer(S,vY,qA.setFromEuler(eA),LONG*1.42,0,0,P19.pale)}
  m.visible=m.count>0;m.instanceMatrix.needsUpdate=m.geometry.attributes.coupe.needsUpdate=m.geometry.attributes.robe.needsUpdate=true}
 P19.pluie=(p,S,x)=>{
  const vu=x!==undefined;for(const m of [O19.nuee,O19.ombre])m.visible=vu;if(!vu)return;if(S.pluie9!==1){S.pluie9=1;habiller(p);u19.uLieu.value.set(S.x,S.sol,S.z);u19.uRonde.value=1.5;u19.uLueur.value=.05;u19.uPerce.value=.70;for(const v of u19.uQui.value)v.set(S.x,S.sol-9,S.z,0)}
  const E9=u19.uQui.value;u19.uEclat.value=max(.001,x);E9[0].set(p.x,0,p.z,.56);u19.uHaut.value=S.sol+2.15;u19.uBas.value=1.5;if(p.shield.visible){p.shield.getWorldPosition(vX);E9[1].set(vX.x,vX.y,vX.z,.34)}p.head.getWorldPosition(vX);u19.uTete.value.set(vX.x,vX.y+.04,vX.z,1.7)}
 const film19=film([0,{a:GESTE.a[0].slice(1),b:GESTE.b[0].slice(1),l:GESTE.l[0].slice(1),c:{rx:-.12,tx:-.40,bas:.05}}],[Q.T,{}])
 S19.jouer('petales',{T:Q.T,bref:.3,dit:Q.eclate+.34,film:film19,Q,
  debut(p,S){
   S19.ouvrir(p,S);habiller(p);S.trait=[sin(.62),cos(.62)];S.scene=0;S.p19=V(S.x,S.sol+.4,S.z);S.q19=new T.Quaternion();S.prise0=PRISE[p.weapon]||0;const e=a===p&&typeof escorte==='object'&&escorte.avec?pals.get(a):null;S.bete=e
   u19.uLieu.value.set(S.x,S.sol,S.z);u19.uRonde.value=u19.uEclat.value=0;for(const v of u19.uQui.value)v.set(S.x,S.sol-9,S.z,0);for(const m of [O19.nuee,O19.ombre])m.visible=true},
  pas(p,S,X,d){
   const m=p.mise9,u=X-Q.eclate,bruit=(k,o)=>S19.bruit(S,k,o);S.scene=X<Q.monte[0]?0:1;tenir(p,GESTE,X)
   S.prise=S.prise0*etape(2.35,3.05,X)*(1-.30*etape(4.98,5.40,X));const w=p.weapons?.[p.weapon];if(w)w.position.z=S.prise
   if(X>Q.lame&&X<Q.eclate+.10&&p.point&&p.armed){const H=vX.set(...R9.la(S,...DEVANT)).sub(p.hands[1].hand.getWorldPosition(vY)),cap=angleDiff(atan2(-H.x,-H.z),p.h),el=Math.asin(clamp(H.y/H.length(),-1,1)),[de]=piste([[Q.lame,1.36],[Q.lame+.12,.92],[Q.coupe-.04,.17],[Q.coupe,.03],[Q.coupe+.07,-.10],[Q.coupe+.17,-.36],[Q.coupe+.30,-.95],[Q.eclate,-1.0]],X),k=etape(Q.lame,Q.lame+.10,X)*(1-etape(Q.coupe+.20,Q.eclate-.04,X));p.point=[mix(p.point[0],cap,k),mix(p.point[1],el+de,k)]}
   if(m&&X>Q.droit[1]){m.b[1]+=.005*sin(X*2.6);m.py+=.004*sin(X*2.6)}
   S.lent=X<Q.tait[0]?1:X<Q.eclate?mix(1,.16,etape(...Q.tait,X)):mix(mix(1,.30,etape(.10,.24,u)),1,etape(.62,1.05,u))
   if(p.cape){const v=etape(...Q.vent,X)*(1-etape(...Q.tait,X));parade.souffler(p,u<0?.05+.46*v:1.0*Math.exp(-u*1.7)+.34,u<0?1:-1);p.cime9=[u<0?.22*v*(1+.3*sin(X*9)):.48*Math.exp(-u*2.4)*cos(u*8),(u<0?.12*v:.10*Math.exp(-u))*sin(X*5)]}
   const y=X-Q.coupe-.05;if(p.eyes)p.eyes.visible=y>0;if(p.lids)p.oeil11=y<=0?0:y<.12?2.0*ease(y/.12):1+1.0*Math.exp(-(y-.12)*3.2)
   tribunes.chut=X<Q.eclate?max(.85-.25*etape(Q.large-.2,Q.large+.4,X),etape(Q.tait[0]-.35,Q.tait[0],X)):0;clameur(X<Q.eclate?.10:1.5)
   u19.uRonde.value=RONDE(X);u19.uEclat.value=u>0?ENVOL(u):0
   if(grains.m&&!doux){S.po=(S.po||0)+d*20*S.lent;while(S.po>1){S.po--;const h=alea(tau),r=alea(.5,2.6);grains.jette(6,S.x+sin(h)*r,S.sol+alea(.05,2.6),S.z+cos(h)*r,alea(-.1,.1),alea(.02,.18),alea(-.1,.1),alea(.010,.022),alea(1.8,3),0xffe2ae)}}
   if(X<.04&&grains.m&&!doux&&!S.fait.or){S.fait.or=1;for(let i=0;i<34;i++){const h=alea(tau),r=alea(.4,2.4);grains.jette(6,S.x+sin(h)*r,S.sol+alea(.1,1.8),S.z+cos(h)*r,alea(-.1,.1),alea(.02,.14),alea(-.1,.1),alea(.010,.022),alea(2,3.4),0xffe2ae,{dans:-alea(.3,1.5)})}}
   S.une('air',.04,()=>foley(420,760,1.3,.035));S.une('pose',Q.pose,()=>goutte(1568,.060,1.8))
   S.une('vent',Q.vent[0],()=>{foley(300,900,1.2,.12);bruit('ronde19',{g:.55,v:.9})});S.une('vent2',2.25,()=>{foley(500,1500,1.0,.13);bruit('ronde19',{g:.85,v:1.05})});[[1.86,784],[2.12,988],[2.40,1175],[2.70,1480],[2.98,1568]].forEach(([x,f],i)=>S.une('note'+i,x,()=>goutte(f,.030,1.1)))
   S.une('tait',Q.tait[0]+.02,()=>S.son9?.taire(.16));S.une('coeur',3.30,()=>parade.son.coeur(.55))
   S.une('taille',Q.coupe-.05,()=>{S.son9?.rendre();bruit('taille19',{g:2.8,v:.94});foley(4200,1300,.16,.55);rumeur.jouer?.('acier1',{gain:.30,vitesse:1.62,plat:true});tone(2349,2330,.75,'sine',.10);tone(3520,3496,.5,'sine',.06);tone(5274,5230,.3,'sine',.03)})
   S.une('yeux',Q.coupe+.06,()=>{tone(147,294,.42,'sine',.13);tone(587,1175,.40,'sine',.035)})
   S.une('eclate',Q.eclate,()=>{boum(56,.50,.75);boum(112,.24,.30);foley(1900,300,.5,.40);bruit('gerbe19',{g:1.5,v:.95});R9.secoue(1.5);cheer(1.7);tribunes.ola.prete=0;tribunes.lancerOla?.();onde(S.x,S.z,3.6,.7);poussiere(S.x,S.z,{n:14,v:3.4,taille:.42,force:.35,haut:.4,rayon:.5});});[784,988,1175,1568].forEach((f,i)=>S.une('gerbe'+i,Q.eclate+.10+.09*i,()=>goutte(f,.038,1.6)))
   S.une('essuie',5.10,()=>{foley(2300,480,.24,.18);tone(1320,1296,.6,'sine',.030)});S.une('dernier',Q.dernier,()=>{goutte(1568,.055,1.8);if(grains.m&&!doux){const q=perchoir(p,S);for(let i=0;i<9;i++){const h=alea(tau),k=alea(.12,.5);grains.jette(4,q.x,q.y+.03,q.z,sin(h)*k,alea(.05,.5),cos(h)*k,alea(.018,.034),alea(.4,.9),0xfff0d0)}}})
  },
  vue:(()=>{
   const pointe=S=>{const q=S.p19,x=q.x-S.x,z=q.z-S.z,s=sin(S.h),c=cos(S.h);return [x*c-z*s,-x*s-z*c,q.y-S.sol]},E=Q.eclate
   const v=R9.vues(
    [Q.large,(u,X,p,S)=>{const [s,f,y]=pointe(S),k=ease(u);return {de:[s-mix(1.02,.80,k),f+mix(.84,.74,k),mix(y,y+.02,k)+mix(.10,.16,k)],a:[s+.02,f,y+mix(.02,.05,k)],large:.25,f:mix(31,28,k)}}],
    [Q.coupe-.16,(u,X)=>{const [s,f,y,as,af,ay,o]=piste([[Q.large,1.20,5.85,.24,-.05,0,1.14,38],[2.20,.86,5.25,.32,-.04,0,1.16,38],[2.88,.48,4.50,.62,-.02,.04,1.30,38],[3.44,-.03,2.36,1.49,0,.26,1.50,33],[Q.coupe-.16,-.02,2.28,1.53,0,.30,1.505,33]],X);return {de:[s,f,y],a:[as,af,ay],large:.32,f:o}}],
    [E,u=>({de:[mix(-.02,-.05,u),mix(2.24,2.04,ease(u)),mix(1.53,1.50,u)],a:[0,.30,mix(1.50,1.475,u)],large:.32,f:33})],
    [Q.T,(u,X)=>{const x=X-E;return {phi:mix(-.52,-.20,etape(.1,1.7,x)),D:mix(3.1,5.5,ease(x/.19))-mix(0,.75,etape(.45,1.8,x)),y:mix(.34,.74,etape(.3,1.6,x)),vise:mix(1.55,1.34,etape(.4,1.5,x)),f:mix(48,40,etape(.4,1.7,x))}}])
   return (p,S,X,U)=>{
    if(X<Q.large)vedettes(p,S,X)
    const o=S19.hausser(v(p,S,X,U)),q=R9.cadrer(S,o),x=X-E;S.phi19=X>2.5?clamp(atan2(q.p[0]-S.x,q.p[2]-S.z)-S.h-PI,-9,9):0;S.phi19=angleDiff(S.phi19,0)*.6;camera.position.set(...q.p);vedettes(p,S,X)
    const E9=u19.uQui.value;E9[0].set(p.x,0,p.z,X<Q.eclate?.30:.58);u19.uHaut.value=S.sol+2.15;u19.uBas.value=X<Q.large||x>0?1.5:0;if(p.shield.visible){p.shield.getWorldPosition(vX);E9[1].set(vX.x,vX.y,vX.z,.34)}else E9[1].w=0;const b9=S.bete;if(b9?.g.visible)E9[2].set(b9.x,b9.y+.32,b9.z,.40);else E9[2].w=0;fer(p,S,1,vX);E9[3].set(vX.x,vX.y+.06,vX.z,.80*etape(Q.droit[1]-.3,Q.dernier-.3,X))
    p.head.getWorldPosition(vX);u19.uTete.value.set(vX.x,vX.y+.04,vX.z,x<0?.95*etape(2.3,3.1,X):mix(1.0,1.75,etape(.35,1.1,x)))
    const k=etape(Q.large-.1,Q.tait[0],X)*(x<0?1:0),y9=etape(Q.coupe,Q.coupe+.10,X),fend=x<0?etape(Q.coupe-.10,Q.coupe-.03,X)*(1-etape(Q.coupe+.06,Q.coupe+.26,X)):0;R9.lune(.80*k,x<0?mix(1,.24,k):mix(1.08,1,etape(.05,.9,x)));u19.uLueur.value=x<0?mix(.05,.24,k):mix(.26,.04,etape(0,.8,x));u19.uPerce.value=.70
    if(x<0)R9.eclaire(p,S,0,0xffe6c4,.10*etape(2.4,3.3,X)+.16*y9+.55*fend,mix(.95,-.05,fend),mix(.95,1.62,fend),mix(1.15,1.74,fend),2.4);else R9.eclaire(p,S,0,0xffd9a0,1.1*Math.exp(-x*2.2),.5,1.5,1.9,5)
    R9.eclaire(p,S,1,0xffb978,x<0?8*k:3*Math.exp(-x*2),-1.1,-1.7,2.5,6.5)
    S.flou19=X<Q.large?1:x<0?mix(.40,1,etape(2.2,3.3,X)):mix(.26,.44,etape(.4,1.6,x));S.point19=X<Q.large?[S.p19.x,S.p19.y,S.p19.z]:null;S.rais19=X<Q.large?.8:x<0?.9:1;S.brume19=.14
    S19.ruban.force=.30;S19.ruban.vie=.20;S19.ruban.teinte.copy(P19.pale);if(p.armed&&X>Q.lame+.02&&X<E-.10)S19.ruban.suivre(X,X<Q.coupe+.24?fer(p,S,.55,vX):null,X<Q.coupe+.24?fer(p,S,1,vZ):null);else S19.ruban.vide()
    return o}
  })(),
  fin(p,S){S19.fermer(p,S);if(O19)for(const m of [O19.nuee,O19.ombre,O19.vedettes])m.visible=false;O19.vedettes.count=0}
 },'Un pétale se pose sur ton arme. Tu le tranches, et mille autres pleuvent.')
}
//@@ banniere.js
'use strict'
const banniere19={}
if(plateau19.pret){
 const B19=banniere19,S19=plateau19,A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,etape,alea,boum,clameur,poussiere,onde,grains}=A.outils,doux=R9.doux
 const Q=B19.Q={T:6.8,main:1.24,leve:[1.40,2.00],terre:2.30,plante:2.40,pres:2.76,delie:2.86,devide:[2.90,3.56],tait:3.46,claque:3.76,recule:[4.18,4.98],fanions:[4.40,5.16],lache:5.04,tire:5.27,droit:5.52}
 const HAMPE=3.26,BAS=1.76,HAUT=1.26,LONG=2.0,QUEUE=.36,RAYON=.036,EPAIS=.012,GRIP=1.06,TENUE=1.28,FICHE=.17
 let O19=null
 const tailler=()=>{const M=new Mason(),bois=0x5e3a22,or=0xf0b848,cuir=0x4a2318
  M.lathe(0,0,0,[[0,0],[.010,.03],[.026,.13],[.037,.17],[.040,.19]],0x8f98a6,0,16);M.lathe(0,0,0,[[.046,.17],[.052,.19],[.046,.22],[.040,.235]],or,0,18)
  M.lathe(0,0,0,[[.034,.22],[.036,.8],[.034,1.7],[.031,HAMPE]],bois,3,16)
  M.lathe(0,0,0,[[.0385,.92],[.0395,1.0],[.0395,1.40],[.0385,1.48]],cuir,0,18);{const P=[],n=96;for(let i=0;i<=n;i++){const h=i/n*tau*9;P.push([.0405*sin(h),.93+.54*i/n,.0405*cos(h)])}M.strand(P,P.map(()=>.0048),0x7a4028,0,5)}
  for(const [y,k] of [[.90,1],[1.50,1],[BAS-.05,1.15],[BAS+HAUT+.05,1.15]])M.lathe(0,y,0,[[.034,-.032],[.044*k,-.026],[.050*k,-.010],[.050*k,.010],[.044*k,.026],[.034,.032]],or,0,20)
  for(const [y0,y1,t9] of [[.25,.86,3],[1.54,BAS-.10,1]]){const P=[],n=t9*18;for(let i=0;i<=n;i++){const h=i/n*tau*t9;P.push([.0355*sin(h),y0+(y1-y0)*i/n,.0355*cos(h)])}M.strand(P,P.map(()=>.0042),0xd99a34,0,5)}
  M.lathe(0,HAMPE,0,[[.030,-.04],[.050,-.02],[.058,.01],[.046,.04],[.026,.06]],or,0,20);M.ball(0,HAMPE+.095,0,.050,.044,.050,or,0,16);M.lathe(0,HAMPE+.12,0,[[.024,0],[.030,.015],[.022,.04]],or,0,16);M.at(0,HAMPE+.14,0,PI/4,()=>M.lathe(0,0,0,[[.012,0],[.034,.03],[.062,.12],[.046,.21],[0,.34]],0xffd27a,0,4))
  for(const f of [-1,1])M.strand([...Array(9)].map((_,i)=>{const a=i/8*4.3;return [f*(.030+.052*sin(a)*(1-i*.035)),HAMPE+.13+.050*(1-cos(a))*(1-i*.04),0]}),[...Array(9)].map((_,i)=>.013*(1-i*.07)),or,0,7)
  for(const [x,z,l] of [[-.05,-.030,.62],[-.045,.034,.78]]){
   const y=BAS+HAUT+.12,n=Math.round(l*92),C=u=>[x-.10*sin(u*2.6),y-l*u,z*(1+.7*u)],[ex,ey,ez]=C(1);for(const f of [0,PI]){const P=[];for(let i=0;i<=n;i++){const [px,py,pz]=C(i/n),h=f+i/n*tau*l/.078;P.push([px+.0054*cos(h),py,pz+.0054*sin(h)])}M.strand(P,P.map(()=>.0060),0xe5ac3e,0,5)}
   M.lathe(ex,ey,ez,[[.007,.012],[.016,.004],[.0205,-.012],[.017,-.026],[.0115,-.032],[.0150,-.038]],0xf0b848,0,12);M.lathe(ex,ey,ez,[[.0118,-.033],[.018,-.070],[.0185,-.132]],0x8a5a1c,0,9);for(let i=0;i<11;i++){const h=i/11*tau,c=cos(h),q=sin(h),k=.004*sin(i*7.1);M.strand([[ex+.0125*c,ey-.034,ez+.0125*q],[ex+.0205*c,ey-.066,ez+.0205*q],[ex+.0225*c,ey-.138+k,ez+.0225*q]],[.0044,.0056,.0050],i%2?0xe5ac3e:0xd39a30,0,4)}}
  return M}
 const u19=B19.u={uToile:{value:null},uFilets:{value:null},uFil:{value:LONG},uSens:{value:new T.Vector2(1,0)},uChute:{value:1},uVent:{value:0},uGonfle:{value:0},uClaque:{value:-1},uHeure:{value:0},uLacs:{value:-1},uOr:{value:new T.Color(0xffcb53)},uPerce:{value:.5},uLueur:{value:.03}}
 const DRAP=`attribute vec4 lien;uniform float uFil,uChute,uVent,uGonfle,uClaque,uHeure,uLacs;uniform vec2 uSens;varying vec2 vOu;varying float vLien;
  const float L19=${LONG.toFixed(3)},H19=${HAUT.toFixed(3)},R19=${RAYON.toFixed(4)},E19=${EPAIS.toFixed(4)};
  float rayon19(float a){return sqrt(R19*R19+a*E19*.31831);}
  vec3 drap19(vec2 q){float a=q.x*L19,m=min(a,uFil),r=rayon19(m),th=6.28319/E19*(r-rayon19(uFil)),y=q.y*H19;vec2 d=uSens,n=vec2(-d.y,d.x),p=r*(-n*cos(th)+d*sin(th));float b=a-m;
   if(b>0.){float w=b/L19,A=uVent*pow(w,.85),o=uHeure;
    // Elle vole : des ondes qui filent vers le bout, un ventre, et le fouet quand elle claque.
    float z=A*(.215*sin(4.5*b-o*5.2+.9*y)+.085*sin(9.3*b-o*8.6-1.8*y+.7)+.022*sin(17.*b-o*13.+3.3*y))+uGonfle*b*(1.-.50*w)*sin(2.5*q.y+.3)*.34,yy=y-.05*w*w-A*.05*sin(4.5*b-o*5.2+1.2),x=b*(1.-.080*uVent*w-.05*uGonfle);
    if(uClaque>=0.){float c=uClaque,g=(b-7.6*c)/.30;z+=.36*exp(-g*g-c*1.4)*(.75+.25*cos(3.*y));z+=.17*exp(-c*2.3)*w*w*sin(c*30.-b*5.5+1.4*y);yy+=.05*exp(-c*2.6)*w*sin(c*24.-b*4.);}
    // Elle pend. Tout tombe du coin d'en haut : chaque fil garde sa distance à ce coin, l'éventail se referme et l'étoffe de trop fait des plis qui en rayonnent. Le long du bois, rien ne bouge ; le bas quitte la hampe à plat, puis s'arrondit.
    if(uChute>0.){float t9=(1.-q.y)*H19,ro=length(vec2(b,t9)),al=atan(b,t9+1e-4),r9=smoothstep(0.,.42,al),k=uChute,ph=al*9.2+ro*1.5+.35*sin(ro*3.7+al*2.+o*.5),be=al*(.235+.012*sin(o*.9))+.030*sin(ph+1.5)*r9;
     z=mix(z,ro*r9*(.098*sin(ph)+.026*sin(ph*2.2+1.+ro*2.))+.020*sin(o*1.1+ro)*w,k);yy=mix(yy,H19-ro*cos(be),k);x=mix(x,ro*sin(be),k);}
    p+=d*x+n*z;y=yy;}
   return vec3(p.x,y,p.y);}
  vec3 lacs19(out vec3 nn){float r=rayon19(L19)+lien.y,f=lien.x,t=max(0.,uLacs),k=floor(lien.w)-1.5;vec2 e=vec2(cos(f),sin(f));r*=(1.+t*(2.0+k))*(1.-smoothstep(.16,.34,t));vec2 n=vec2(-uSens.y,uSens.x);vec3 p=vec3(e*r,lien.z).xzy;p.y+=t*(.7+.5*k)-6.5*t*t+.22*t*sin(f*2.+t*20.);p.xz-=n*(2.2*t);p.xz-=uSens*(.9*t*(1.+.5*k));
   nn=vec3(e.x*position.x-e.y*position.y,position.z,e.y*position.x+e.x*position.y);return p;}
  vec3 place19(out vec3 nn){vOu=position.xy;vLien=lien.w;if(lien.w>.5)return lacs19(nn);const float h=.004;vec2 q=position.xy;vec3 dx=drap19(q+vec2(h,0.))-drap19(q-vec2(h,0.)),dy=drap19(q+vec2(0.,h))-drap19(q-vec2(0.,h));nn=normalize(cross(dx,dy)+1e-7);return drap19(q);}`
 const COUPE=`varying vec2 vOu;varying float vLien;float bord19=0.;
  float net19(){if(vLien>.5)return 1.;float fin=${LONG.toFixed(3)}-${QUEUE.toFixed(3)}*(1.-abs(2.*vOu.y-1.));bord19=(fin-vOu.x*${LONG.toFixed(3)})*.87;return bord19;}`
 const matiere=()=>{
  const m=new T.MeshPhongMaterial({color:0xffffff,specular:0xffffff,shininess:20,side:T.DoubleSide});m.alphaToCoverage=true;m.customProgramCacheKey=()=>'banniere19'
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u19)
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+DRAP).replace('#include <beginnormal_vertex>','vec3 objectNormal;vec3 lieu19=place19(objectNormal);').replace('#include <begin_vertex>','vec3 transformed=lieu19;')
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\n${COUPE}
    uniform sampler2D uToile,uFilets;uniform vec3 uOr;uniform float uPerce,uLueur;float orF=0.,ombreF=0.,reliefF=0.,franF=0.,alpha19=1.;
    float hB(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
    float nB(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hB(i),hB(i+vec2(1,0)),f.x),mix(hB(i+vec2(0,1)),hB(i+vec2(1,1)),f.x),f.y);}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
    {float d=net19(),e=max(fwidth(d),1e-4);if(vLien<.5){alpha19=clamp(d/e+.5,0.,1.);vec2 q=vec2(1.-vOu.x,vOu.y);vec4 k=texture2D(uToile,q),f=texture2D(uFilets,q);orF=f.r;reliefF=f.b;vec2 fil=vOu*vec2(${LONG.toFixed(3)},${HAUT.toFixed(3)});
      // La frange : des fils serrés, au-delà du galon.
      franF=smoothstep(.052,.046,d);float s=vOu.y*${HAUT.toFixed(3)}/.0105,pas=fwidth(s),brin=.5+.5*sin(s*6.28319+1.5*sin(floor(s)*7.));if(franF>.5){alpha19*=mix(smoothstep(.10,.42,brin+(.03-d)*3.),.8,clamp(pas*1.4-.5,0.,1.));k.rgb=uOr*(.50+.55*brin)*(.72+6.*d);orF=.8;reliefF=brin;}
      if(alpha19<.02)discard;float pas2=length(fwidth(fil)),loupe=clamp(1.5-pas2*420.,0.,1.),trame=.5+.5*sin(fil.x*2300.)*sin(fil.y*2300.);diffuseColor.rgb=k.rgb*(1.-.14*loupe*trame*(1.-orF))*(.95+.10*nB(fil*7.));}
     else{orF=.8;diffuseColor.rgb=uOr*mix(.92,.30,min(1.,fract(vLien)*2.));}}`)
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    if(vLien<.5){vec2 q=vOu*vec2(${LONG.toFixed(3)},${HAUT.toFixed(3)});float pas=length(fwidth(q)),h=reliefF*.0042*orF+.00035*nB(q*34.)*(1.-orF)+.0004*nB(q*vec2(330.,210.))*clamp(1.5-pas*380.,0.,1.);vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);vec2 dh=vec2(dFdx(h),dFdy(h));normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));}`)
    .replace('#include <specularmap_fragment>','float specularStrength=.07+.55*orF*orF;')
    .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
    #if NUM_DIR_LIGHTS > 0
    for(int i=0;i<NUM_DIR_LIGHTS;i++){float dos=max(0.,-dot(normal,directionalLights[i].direction));reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[i].color*dos*uPerce*(1.-.72*orF)*(1.-.4*vLien);}
    #endif`)
    .replace('#include <opaque_fragment>',`{float nv=clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);vec3 li=(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)/max(diffuseColor.rgb,vec3(.02));outgoingLight*=mix(1.,.40+.66*nv,1.-.35*orF);outgoingLight+=mix(diffuseColor.rgb,vec3(1.),.24)*li*pow(1.-nv,2.6)*.55*(1.-orF)+diffuseColor.rgb*uLueur;}
    #include <opaque_fragment>\ngl_FragColor.a=alpha19;`)}
  return m}
 const sombre=()=>{const d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});d.customProgramCacheKey=()=>'banniere19-ombre';d.onBeforeCompile=s=>{Object.assign(s.uniforms,u19);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+DRAP).replace('#include <begin_vertex>','vec3 sans19;vec3 transformed=place19(sans19);');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+COUPE).replace('void main() {','void main() {\nif(net19()<0.)discard;')};return d}
 const nappe=()=>{
  const NX=120,NY=20,P=[],K=[],I=[];for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){P.push(i/NX,j/NY,0);K.push(0,0,0,0);if(i<NX&&j<NY){const q=j*(NX+1)+i;I.push(q,q+1,q+NX+1,q+1,q+NX+2,q+NX+1)}}
  const RT=.112,CORDE=[],ROND=[],JUPE=[];for(let j=0;j<=12;j++){const h=j/12*tau,c=cos(h),q=sin(h),r=.50*abs(c)+sqrt(.3844-.25*q*q),n=atan2(r*q,abs(c)<.02?0:r*c-.50*Math.sign(c));CORDE.push([r,h,n,.47*(1-abs(c))**1.5]);ROND.push([1,h,h,0])}
  for(let i=0;i<11;i++)for(const [e,r,n,o] of [[-1,.82,-1.15,.45],[-.38,1,-.35,0],[.38,1,.35,0],[1,.82,1.15,.45]]){const h=(i+.5+e/2)/11*tau;JUPE.push([r,h,(i+.5)/11*tau+n,o,sin(i*7.1)])}
  const cordon=(n,S9,id,ou,R9,tours=0,dent=0)=>{const de=P.length/3,m=S9.length-1;for(let i=0;i<=n;i++){const u=i/n,[f,o,y,k=1]=ou(u),A=ou(min(1,u+.004)),B9=ou(max(0,u-.004)),dt=(A[0]-B9[0])*RT,dy=A[2]-B9[2],L=hypot(dt,dy)||1,tx=dt/L,ty=dy/L,tord=tours*u*tau,file=tours*tau*R9*k/(abs(L)/(min(1,u+.004)-max(0,u-.004)))
    for(let j=0;j<=m;j++){const [r,h,nn,ao,d=0]=S9[j],a9=h+tord,b9=nn+tord,c=R9*k*r*cos(a9),q=R9*k*r*sin(a9),av=S9[(j-1+m)%m],ap=S9[(j+1)%m],al=tours?clamp((ap[0]-av[0])/(2*tau/m)*file,-1.2,1.2)*cos(nn-h):0,l=1/hypot(1,al)
     P.push(cos(b9)*l,(tx*al-ty*sin(b9))*l,(ty*al+tx*sin(b9))*l);K.push(f-ty*q/RT,o+c,y+tx*q+dent*d*u*u,id+ao);if(i<n&&j<m){const q9=de+i*(m+1)+j;I.push(q9,q9+1,q9+m+1,q9+1,q9+m+2,q9+m+1)}}}}
  ;[.20,.79].forEach((v,c)=>{const y=v*HAUT,id=c+1
   for(const e of [-1,1])cordon(62,CORDE,id,u=>[-PI/2+u*tau,.0135+.0026*sin(2*u*tau+c+e),y+e*.0142+.0075*sin(u*tau+.4+c*1.3)+.0022*sin(3*u*tau+e*1.1)],.0118,8)
   cordon(34,CORDE,id,u=>{const h=u*2.2*tau+.6;return [-PI/2+.30*(u-.5),.0120+.0225*cos(h),y+.0350*sin(h)]},.0098,5)
   for(const f of [-1,1]){const l=.165+.035*f,q=u=>[-PI/2+f*(.05+.27*(1-(1-u)**2.6)),.018+.012*sin(PI*u),y-.026-l*(.35*u+.65*u*u)],[ef,eo,ey]=q(1);cordon(16,CORDE,id,q,.0084,3)
    cordon(8,ROND,id,u=>[ef,eo,ey+.006-.040*u,[.7,1.25,1.72,1.95,1.95,1.72,1.35,1.12,1.25][Math.round(u*8)]],.0100);cordon(5,JUPE,id,u=>[ef,eo,ey-.032-.074*u,[1.18,1.62,1.92,2.08,2.14,2.12][Math.round(u*5)]],.0102,0,.007)}})
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('lien',new T.Float32BufferAttribute(K,4));g.setIndex(I);return g}
 const NAPPE=120*20*6
 const PM=640,W19=LONG*PM,H19=Math.round(HAUT*PM),capeDe=p=>(p===a?myLook():p.look)?.cape||(p===a?'azur':''),blasonDe=p=>(p===a?myLook():p.look)?.blason||'croix'
 function* peindre(C,F,k,camp,art){
  const w=wares.cape.items[k]||{main:camp,hem:gold},B=w.bord||bordures[k]||bordures.azur,G=galons[B.g]||galons.entrelacs,second=w.second??w.main,pale=luisance9(w.main)>.6,fil=B.fil??w.hem??gold,drapU=pale?fondre(w.main,0x9a8c80,.30):w.main,H=H19,W=W19,q=QUEUE*PM,xe=W*.545,ye=H/2
  const encres={fil,clair:fondre(fil,0xffffff,.55),ombre:fondre(B.fond??w.main,0x120a10,.68),fond:B.fond??fondre(w.main,pale?0x3a2a20:0x080a18,pale?.62:.5),joyau:second!==w.main?second:fondre(w.main,0xffffff,.3),bord:fondre(fil,0x5a3410,.12)},dor=new Set(['fil','clair','bord'])
  const deux=f=>{f(C,(e,h=.3)=>{C.fillStyle=C.strokeStyle=pleine(encres[e]??e)});F.save();F.scale(.5,.5);f(F,(e,h=.3)=>{F.fillStyle=F.strokeStyle=`rgb(${dor.has(e)?235:0},0,${Math.round(h*255)})`});F.restore()}
  const contour=g=>{g.beginPath();g.moveTo(W,0);g.lineTo(0,0);g.lineTo(q,ye);g.lineTo(0,H);g.lineTo(W,H);g.closePath()}
  for(const g of [C,F]){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  deux((g,d)=>{d(drapU);g.fillRect(0,0,W,H)});yield
  if(second!==w.main)deux((g,d)=>{const m=w.motif;d(luisance9(second)>.72?fondre(second,0x9a8c80,.22):second,.34);if(m==='parti')g.fillRect(0,ye,W,ye);else if(m==='raies')for(const i of [0,2,4])g.fillRect(0,H*(i+.5)/5.5,W,H/5.5);else if(m==='damier'){const n=H/4;for(let i=0;i*n<W;i++)for(let j=0;j<4;j++)if((i+j)%2)g.fillRect(W-(i+1)*n,j*n,n,n)}
   else if(m==='pointe'){for(const [x0,x1] of [[W*.02,W*.16],[W*.20,W*.23],[W*.86,W*1.3]]){g.beginPath();g.moveTo(x0,0);g.lineTo(x0+W*.16,ye);g.lineTo(x0,H);g.lineTo(x1,H);g.lineTo(x1+W*.16,ye);g.lineTo(x1,0);g.fill()}}
   else if(m==='rayons'){for(let i=0;i<16;i++){const a9=i*tau/16,b9=a9+PI/16;g.beginPath();g.moveTo(xe,ye);g.lineTo(xe+cos(a9)*2*W,ye+sin(a9)*2*W);g.lineTo(xe+cos(b9)*2*W,ye+sin(b9)*2*W);g.fill()}}
   else if(m==='losange'){const n=H/5;g.save();g.translate(W,0);for(let i=0;i<14;i++)for(let j=0;j<=5;j++){g.beginPath();g.moveTo(-i*n-n/2,j*n);g.lineTo(-i*n,j*n-n/2);g.lineTo(-i*n+n/2,j*n);g.lineTo(-i*n,j*n+n/2);g.fill()}g.restore()}
   else if(m==='semis'){for(let i=0;i<13;i++)for(let j=0;j<7;j++){const x=W-40-i*102-(j%2)*51,y=36+j*(H-72)/6;if(hypot(x-xe,y-ye)>330){etoile9(g,x,y,17,7,5);g.fill()}}}
   else g.fillRect(0,ye,W,ye)});yield
  deux((g,d)=>{const n=84;d(fondre(w.main,pale?0x5a4a3a:0xffffff,pale?.10:.13),.62);if(g===C)g.globalAlpha=.55;for(let i=0;i*n<W+n;i++)for(let j=0;j*n<H+n;j++)for(const o of [0,.5]){const x=(i+o)*n,y=(j+o)*n;for(let e=0;e<4;e++){g.save();g.translate(x,y);g.rotate(e*PI/2);g.beginPath();g.ellipse(0,-n*.20,n*.075,n*.15,0,0,tau);g.fill();g.restore()}g.beginPath();g.arc(x,y,n*.045,0,tau);g.fill()}g.globalAlpha=1});yield
  const e=.074*PM,bande=(x0,y0,x1,y1,dedans=0)=>deux((g,d)=>{const l=hypot(x1-x0,y1-y0),n=max(1,Math.round(l/(G.pas*e*.42)));g.save();contour(g);g.clip();g.translate(x0,y0);g.rotate(atan2(y1-y0,x1-x0));if(dedans){d(drapU);g.fillRect(-e,-2,l+2*e,dedans+4);g.translate(0,dedans)}d('fond',.12);g.fillRect(-e,-2,l+2*e,e+2);for(let i=-1;i<=n;i++){g.save();g.translate((i+.5)*l/n,e*.5);g.scale(l/n/G.pas,e*.40);G.trace(g,d);g.restore()}
   d('bord',.75);g.fillRect(-e,0,l+2*e,e*.09);g.fillRect(-e,e*.91,l+2*e,e*.09);d('clair',1);g.fillRect(-e,e*.03,l+2*e,2);g.fillRect(-e,e*.94,l+2*e,2);d('fil',.7);g.fillRect(-e,e*1.12,l+2*e,3);g.restore()})
  bande(W,H,0,H);yield;bande(0,0,W,0);yield;{const f=.050*PM;bande(q,ye,0,0,f);bande(0,H,q,ye,f);yield;deux((g,d)=>{const x=q+f*1.15+e*.55;d('fond',.12);g.beginPath();g.moveTo(x-e*1.05,ye);g.lineTo(x,ye-e*.95);g.lineTo(x+e*1.05,ye);g.lineTo(x,ye+e*.95);g.fill();d('fil',.9);g.beginPath();g.moveTo(x-e*.8,ye);g.lineTo(x,ye-e*.72);g.lineTo(x+e*.8,ye);g.lineTo(x,ye+e*.72);g.fill();d('joyau',.95);g.beginPath();g.moveTo(x-e*.5,ye);g.lineTo(x,ye-e*.45);g.lineTo(x+e*.5,ye);g.lineTo(x,ye+e*.45);g.fill();perle9(g,d,x,ye,e*.16)})}yield;bande(W,0,W,H);yield
  deux((g,d)=>{for(const [x,y] of [[W-e*.5,e*.5],[W-e*.5,H-e*.5]]){d('fond',.12);g.fillRect(x-e*.5,y-e*.5,e,e);d('fil',.9);g.save();g.translate(x,y);g.rotate(PI/4);g.fillRect(-e*.27,-e*.27,e*.54,e*.54);g.restore();perle9(g,d,x,y,e*.15)}});yield
  const R0=.455*PM,m0=.352*PM
  deux((g,d)=>{if(g===C){d(encres.ombre);g.globalAlpha=.20;g.beginPath();g.arc(xe,ye+5,R0+26,0,tau);g.fill();g.globalAlpha=1}d('fond',.10);if(g===C)g.globalAlpha=.42;g.beginPath();g.arc(xe,ye,R0-26,0,tau);g.fill();g.globalAlpha=1;for(const [r,l] of [[R0-26,5],[R0+27,4]]){d('ombre',.2);g.lineWidth=l+5;g.beginPath();g.arc(xe,ye+2,r,0,tau);g.stroke();d('fil',.85);g.lineWidth=l;g.beginPath();g.arc(xe,ye,r,0,tau);g.stroke()}});yield
  deux((g,d)=>{const n=28;for(const f of [-1,1])for(let i=0;i<n/2;i++){const a9=PI/2+f*(.17+i*(PI-.30)/(n/2)),x=xe+R0*cos(a9),y=ye+R0*sin(a9);for(const s of [-1,1]){g.save();g.translate(x,y);g.rotate(a9+f*PI/2+s*f*.50);for(const [en,kk,h] of [['ombre',1.22,.3],['fil',1,.8],['clair',.42,1]]){d(en,h);g.beginPath();g.moveTo(-4,0);g.quadraticCurveTo(18*kk,-15*kk,47*kk,0);g.quadraticCurveTo(18*kk,15*kk,-4,0);g.fill()}g.restore()}perle9(g,d,xe+(R0+s9(i))*cos(a9+f*.05),ye+(R0+s9(i))*sin(a9+f*.05),4.6)}
   perle9(g,d,xe,ye+R0,11);perle9(g,d,xe,ye-R0,9)});yield
  const im=art.dessin?yield* armorial12.broder(art,Math.round(m0*2*armorial12.marge),{drap:B.fond??w.main}):null
  if(im){const c=m0*2*armorial12.marge;C.save();C.shadowColor='rgba(0,0,0,.55)';C.shadowBlur=16;C.shadowOffsetY=6;C.drawImage(im,xe-c/2,ye-c/2,c,c);C.restore();yield;const t9=document.createElement('canvas');t9.width=t9.height=Math.round(c/2);const g=t9.getContext('2d');g.drawImage(im,0,0,t9.width,t9.height);g.globalCompositeOperation='source-in';g.fillStyle='rgb(48,0,215)';g.fillRect(0,0,t9.width,t9.height);F.drawImage(t9,(xe-c/2)/2,(ye-c/2)/2)}
 }
 const s9=i=>i%2?17:-17
 const tiroirs=new Map(),toile=(w,h,couleur)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const q=new T.CanvasTexture(c);q.anisotropy=8;if(couleur)q.colorSpace=T.SRGBColorSpace;return [c,q]}
 const avancer=p=>{const cle=p===a?'a':'b',o=tiroirs.get(cle)??tiroirs.set(cle,{C:toile(W19,H19,true),F:toile(W19/2,Math.round(H19/2))}).get(cle),k=capeDe(p),n=blasonDe(p),nom=k+'|'+n+'|'+(blasons[n]?.art.clef||'')+'|'+(k?'':p.team);if(o.nom===nom)return false
  if(o.cours!==nom){o.cours=nom;o.g=peindre(o.C[0].getContext('2d'),o.F[0].getContext('2d'),k,p.team,(blasons[n]||blasons.croix).art)}
  if(o.g.next().done){o.nom=nom;o.g=null;for(const q of [o.C[1],o.F[1]]){q.needsUpdate=true;R.initTexture?.(q)}}return true}
 S19.appret.banniere=avancer
 const habiller=p=>{while(avancer(p));const o=tiroirs.get(p===a?'a':'b'),k=capeDe(p),w=wares.cape.items[k]||{main:p.team,hem:gold};u19.uToile.value=o.C[1];u19.uFilets.value=o.F[1];u19.uOr.value.setHex((w.bord||bordures[k])?.fil??w.hem??gold);u19.uOr.value.lerp(new T.Color(0xffc850),.25)
  const c=h=>new T.Color(h),f=fan19;f.uUn.value.copy(c(w.main));f.uDeux.value.copy(c(w.second??w.hem??gold));f.uTrois.value.copy(c(w.hem??gold));for(const q of [f.uUn,f.uDeux])if(max(q.value.r,q.value.g,q.value.b)<.12)q.value.lerp(c(0xffffff),.08).multiplyScalar(1.6)}
 const fan19=B19.fanions={uUn:{value:new T.Color(1,1,1)},uDeux:{value:new T.Color(1,1,1)},uTrois:{value:new T.Color(1,1,1)},uHeure:u19.uHeure,uLeve:{value:0},uVers:{value:new T.Vector2(1,0)}}
 const fanionner=()=>{
  const {rang,haut,estPassage}=tribunes.outils,r=dice(319),lieu=[],humeur=[],P=[],K=[],I=[],PAS=tribunes.pas,portail=i=>i%10===2,loge=i=>i>=16&&i<=18
  for(let j=0;j<2;j++)for(let i=0;i<3;i++){const h=i*tau/3;P.push(.016*cos(h),j,.016*sin(h));K.push(0)}for(let i=0;i<3;i++){const q=(i+1)%3;I.push(i,q,i+3,q,q+3,i+3)}
  const N=7,de=P.length/3;for(let i=0;i<=N;i++)for(const s of [-1,1]){P.push(i/N,s*(1-i/N),0);K.push(1);if(i<N&&s<0){const q=de+i*2;I.push(q,q+1,q+2,q+1,q+3,q+2)}}
  for(let i=12;i<=32;i++){if(portail(i)||loge(i)||estPassage(i))continue;for(let k=0;k<4;k++)for(let n=0;n<5;n++){if(r()<.16)continue;const h=(i-.5+(n+.15+.7*r())/5)*PAS,q=rang(k)+.50+.28*r();lieu.push(q*sin(h),haut(k)+.1,q*cos(h),r());humeur.push(clamp(abs(i-22)/10)*.62+.10*r()+k*.035,1.50+.42*r()+.05*k,r(),.62+.24*r())}}
  const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('genre',new T.Float32BufferAttribute(K,1));g.setIndex(I);g.setAttribute('lieu',new T.InstancedBufferAttribute(new Float32Array(lieu),4));g.setAttribute('humeur',new T.InstancedBufferAttribute(new Float32Array(humeur),4));g.instanceCount=lieu.length/4
  const m=new T.MeshLambertMaterial({color:0xffffff,side:T.DoubleSide});m.customProgramCacheKey=()=>'fanions19';m.onBeforeCompile=s=>{Object.assign(s.uniforms,fan19)
   s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nattribute float genre;attribute vec4 lieu,humeur;uniform vec3 uUn,uDeux,uTrois;uniform float uHeure,uLeve;uniform vec2 uVers;varying vec3 vTeinte19;
    vec3 fanion19(out vec3 nn){float k=clamp((uLeve-humeur.x)/.30,0.,1.),e=k*k*(3.-2.*k)+.16*sin(k*3.14159)*k,o=uHeure*(3.1+humeur.z)+lieu.w*40.,H=humeur.y,l=humeur.w;vec3 d=vec3(uVers.x,0.,uVers.y),n=vec3(-uVers.y,0.,uVers.x);vec3 p;
     if(genre<.5){p=vec3(position.x,position.y*(H+.34)-.34,position.z);nn=normalize(vec3(position.x,0.,position.z));}else{float b=position.x*l,z=position.x*.095*sin(b*11.-o*3.2)+position.x*position.x*.03*sin(o*1.7);p=vec3(0.,H-.20+position.y*.195-.07*position.x*position.x,0.)+d*b+n*z;nn=n+d*.60*cos(b*11.-o*3.2);nn=normalize(nn);}
     float a=.14*sin(o)+.05*sin(o*2.3);p.xz+=d.xz*a*p.y;p.y+=mix(-1.25,.07*sin(o*2.)*step(.98,k),e);return p*step(.001,k)+lieu.xyz;}`)
    .replace('#include <beginnormal_vertex>','vec3 objectNormal;vec3 lieu19=fanion19(objectNormal);').replace('#include <begin_vertex>','vec3 transformed=lieu19;vTeinte19=genre<.5?vec3(.30,.17,.09):humeur.z<.62?mix(uUn,uTrois,smoothstep(.42,.40,position.x)*step(.24,position.x)):humeur.z<.88?uDeux:mix(uTrois,uUn,step(.5,position.x));')
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vTeinte19;').replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=vTeinte19;')}
  const o=new T.Mesh(g,m);o.frustumCulled=false;o.visible=false;o.castShadow=o.receiveShadow=false;return o}
 const mot19=B19.mottes={uChoc:{value:-1},uPied:{value:V()}},MOTTES=150
 const emietter=()=>{
  const r=dice(733),b9=new T.OctahedronGeometry(1,0),g=new T.InstancedBufferGeometry(),E9=[],F9=[];g.setAttribute('position',b9.attributes.position);g.setAttribute('normal',b9.attributes.normal);if(b9.index)g.setIndex(b9.index)
  for(let i=0;i<MOTTES;i++){const h=r()*tau,k=r(),haute=i%3===0,v=haute?.30+1.2*k:1.3+3.0*k;E9.push(v*sin(h),haute?2.6+2.8*r():.9+2.2*r(),v*cos(h),haute?.012+.020*r():.012+.032*r()*r());F9.push(r(),r(),r(),.55+.45*r())}
  g.setAttribute('elan',new T.InstancedBufferAttribute(new Float32Array(E9),4));g.setAttribute('grain',new T.InstancedBufferAttribute(new Float32Array(F9),4));g.instanceCount=MOTTES
  const m=new T.MeshLambertMaterial({color:0xffffff});m.customProgramCacheKey=()=>'mottes19';m.onBeforeCompile=s=>{Object.assign(s.uniforms,mot19)
   s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nattribute vec4 elan,grain;uniform float uChoc;uniform vec3 uPied;varying float vGrain;
    mat3 roule19(vec3 a){vec3 c=cos(a),s=sin(a);return mat3(c.y*c.z,c.y*s.z,-s.y,s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y,c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y);}`)
    .replace('#include <beginnormal_vertex>',`float t19=max(0.,uChoc),sol19=(elan.y+sqrt(elan.y*elan.y+19.6*.05))/9.8,vol19=min(t19,sol19),glisse19=.10*(1.-exp(-6.*max(0.,t19-sol19)));mat3 M19=roule19(grain.xyz*6.28+vol19*(grain.zxy*22.-8.));vec3 objectNormal=M19*normal;`)
    .replace('#include <begin_vertex>','vec3 transformed=M19*(position*vec3(1.,.72,.86)*elan.w)*smoothstep(0.,.03,t19)+uPied+vec3(elan.x*(vol19+glisse19)*.86,.05+elan.y*vol19-4.9*vol19*vol19-.045*step(sol19,t19),elan.z*(vol19+glisse19)*.86);vGrain=grain.w;')
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vGrain;').replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=vec3(.58,.33,.155)*vGrain;')}
  const o=new T.Mesh(g,m);o.frustumCulled=false;o.visible=false;o.castShadow=o.receiveShadow=false;return o}
 coulisses.file.push(()=>{O19=B19.objets={mat:group(world)};O19.mat.visible=false;O19.mat.rotation.order='YXZ';tailler().build(O19.mat)})
 coulisses.file.push(()=>{const m=O19.drap=new T.Mesh(nappe(),matiere());m.position.y=BAS;m.customDepthMaterial=sombre();m.castShadow=true;m.receiveShadow=false;m.frustumCulled=false;m.onBeforeShadow=()=>{m.lacs=m.geometry.drawRange.count;m.geometry.setDrawRange(0,NAPPE)};m.onAfterShadow=()=>m.geometry.setDrawRange(0,m.lacs);O19.mat.add(m)})
 coulisses.file.push(()=>{world.add(O19.fanions=fanionner());world.add(O19.mottes=emietter())})
 {const {mouler,mode,souffle,masse,al}=grenier
  mouler('devide19',1.0,.07,2,x=>{let q=.02;for(let i=0;i<9;i++){souffle(x,q,{a:.05,d:.045,lo:120+14*i,hi:620+130*i,k:.5+.10*i,rude:al(14,22)});q+=.075+.007*i}souffle(x,.0,{a:.6,d:.25,lo:300,hi:1500,k:.5,rude:9})})
  mouler('claque19',1.1,.11,2,x=>{souffle(x,0,{a:.0010,d:.010,lo:500,hi:7500,k:3.4});masse(x,.001,150,62,.040,1.5);souffle(x,.012,{a:.004,d:.05,lo:160,hi:2400,k:1.8});let q=.11;for(let i=0;i<6;i++){souffle(x,q,{a:.012,d:.030,lo:150,hi:al(1100,1900),k:1.25*Math.pow(.72,i)});q+=.105+.012*i}})
  mouler('fanions19',1.4,.05,2,x=>{for(let i=0;i<90;i++){const q=1.15*al(0,1);souffle(x,q,{a:al(.004,.014),d:al(.012,.03),lo:al(350,800),hi:al(1500,3600),k:al(.3,1)*sin(PI*min(1,q/1.15+.08))})}})
  mouler('plante19',.7,.12,2,x=>{masse(x,0,96,38,.10,2.2);mode(x,0,118,.09,1.3);mode(x,0,286,.05,.9);mode(x,.001,640,.022,.6);souffle(x,0,{a:.0006,d:.006,lo:300,hi:3800,k:2.2});souffle(x,.02,{a:.02,d:.10,lo:160,hi:1500,k:1.1})})
  S19.sons.banniere=['devide19','claque19','fanions19','plante19','velours']}
 const commun=[[0,.50,.40,-.50],[1.24,.50,.40,-.50],[1.50,.55,.28,-.50],[2.02,.64,1.03,-.24],[2.26,.66,1.07,-.20],[2.33,.74,.80,-.42],[2.40,.84,.40,-.42],[2.62,.86,.36,-.40],[5.04,.86,.42,-.36]],FIN=[[5.52,.56,.46,-.42],[6.8,.56,.46,-.42]]
 const GESTE={noms:['rx','ry','tx','ty','bas','py'],
  a:[[0,-.56,.10,-.30],[1.24,-.56,.10,-.30],[2.02,-.76,.02,.0],[2.26,-.78,.00,.04],[2.40,-.66,.30,-.34],[2.9,-.60,.16,-.38],[5.04,-.62,.18,-.38],[5.29,-.74,.26,-.16],[5.52,-.64,.20,-.38],[6.8,-.64,.20,-.38]],
  c:[[0,-.04,0,-.36,0,.05,0],[1.24,-.04,0,-.32,0,.05,0],[1.50,-.13,-.05,-.20,0,.15,0],[2.02,.15,-.12,.18,.05,0,.02],[2.26,.19,-.14,.24,.05,0,.03],[2.40,-.30,-.10,-.16,0,.30,0],[2.62,-.27,-.10,-.22,0,.28,0],[3.4,-.10,-.05,-.05,0,.14,0],[4.3,.02,-.05,.02,.05,.04,.01],[5.04,.02,-.05,.03,.05,.04,.01],[5.29,-.07,.26,.02,-.16,.11,0],[5.41,0,-.10,.02,.10,.06,.01],[5.54,.05,-.06,.03,.05,.02,.02],[6.8,.04,-.06,.04,.05,.02,.02]],
  s:[[0,-.08,-.06,.10,.06],[1.44,-.10,-.02,.16,-.04],[2.34,-.18,.18,.20,-.26],[3.9,-.12,-.02,.14,.04]]}
 const HANCHE={...GESTE,b:[...commun,[5.17,.34,.08,-.52],[5.27,-.16,-.06,-.38],[5.40,.40,.10,-.62],...FIN],l:[[0,0,1.50],[1.24,0,1.50],[2.02,-.6,1.40],[2.26,-.6,1.37],[2.40,0,1.55],[5.04,0,1.55],[5.17,1.6,.2],[5.27,2.35,-.36],[5.34,1.5,-.30],[5.42,-.10,.06],[5.52,-.42,1.30],[6.8,-.30,1.32]]}
 const DOS={...GESTE,b:[...commun,[5.17,.68,.66,-.06],[5.27,.52,.86,.10],[5.40,.64,.98,-.12],...FIN],l:[[0,0,1.50],[1.24,0,1.50],[2.02,-.6,1.40],[2.26,-.6,1.37],[2.40,0,1.55],[5.04,0,1.55],[5.07,PI,1.55],[5.17,PI,-.6],[5.27,PI,-1.20],[5.40,PI,.55],[5.52,PI,1.80],[6.8,PI,1.80]]}
 const PRISE={spear:1.12},TOUR={axe:PI/2+.55,hammer:PI/2+.35},v1=V(),v2=V(),HAUTV=V(0,1,0),q1=new T.Quaternion(),q2=new T.Quaternion(),e1=new T.Euler()
 const porter=(p,S,X)=>{
  const m=O19.mat,grip=mix(GRIP,TENUE,etape(1.30,2.20,X));if(X<Q.plante){p.sword.updateWorldMatrix(true,false);p.sword.getWorldPosition(v1);v2.set(0,0,-1).transformDirection(p.sword.matrixWorld);q1.setFromUnitVectors(HAUTV,v2);q2.setFromAxisAngle(HAUTV,S.h+.10);m.quaternion.copy(q1).multiply(q2);m.position.copy(v1).addScaledVector(v2,-grip);S.ou=[v1.x,v1.z]}
  else{if(!S.la)S.la={x:m.position.x+v2.x*0,z:m.position.z};const x=X-Q.plante,f=.045*Math.exp(-x*5)*cos(x*26)+.010*sin(X*1.7)*etape(3,4,X);e1.set(f*.6,S.h+.10*(1-etape(0,.12,x)),f,'YXZ');m.quaternion.setFromEuler(e1);m.position.set(S.la.x,S.sol-FICHE,S.la.z)}
  if(S.tour&&S.outil)S.outil.rotation.z=S.tour
  m.updateMatrixWorld(true)}
 const SABLE=[.80,.58,.35],jaillir=(x,y,z)=>{if(!A.outils.riche)return;if(fumees.grain){for(let i=0;i<30;i++){const h=i/30*tau+alea(-.08,.08),v=alea(1.5,3.1);fumees.grain(0,x+.10*sin(h),y+.08,z+.10*cos(h),alea(.42,.70),alea(.75,.98),alea(.45,.95),sin(h)*v,alea(.10,.50),cos(h)*v,SABLE,.10)}for(let i=0;i<14;i++){const h=alea(tau),v=alea(.15,.8);fumees.grain(0,x,y+.06,z,alea(.24,.44),alea(.7,.98),alea(.35,.70),sin(h)*v,alea(.9,2.4),cos(h)*v,SABLE,.10)}}
  if(grains.m&&!doux)for(let i=0;i<70;i++){const h=alea(tau),k=alea(.4,2.8);grains.jette(6,x+.05*sin(h),y+.04,z+.05*cos(h),sin(h)*k,alea(.8,4.2),cos(h)*k,alea(.010,.030),alea(.5,1.2),i%3?0xd9a566:0xffdca0)}}
 Object.assign(B19,{LONG,TENUE,FICHE,avancer})
 const film19=film([0,{a:GESTE.a[0].slice(1),b:commun[0].slice(1),l:[0,1.5],c:{rx:-.04,tx:-.36,bas:.05}}],[Q.T,{}])
 S19.jouer('banniere',{T:Q.T,bref:.3,dit:4.86,film:film19,Q,
  debut(p,S){
   S19.ouvrir(p,S);habiller(p);S.geste=p.weapon==='sword'||p.weapon==='sun'?HANCHE:DOS;S.outil=p.weapons?.[p.weapon]||null;if(S.outil)S.outil.visible=false;S.arme0=p.armed;S.prise0=PRISE[p.weapon]||0;S.tour=TOUR[p.weapon]||0;S.corr=[0,0,0]
   u19.uFil.value=LONG;u19.uClaque.value=u19.uLacs.value=-1;fan19.uLeve.value=0;O19.mat.visible=true;O19.drap.visible=true;O19.fanions.visible=O19.mottes.visible=false;const [x,,z]=R9.la(S,1,0);fan19.uVers.value.set(x-S.x,z-S.z)},
  pas(p,S,X,d){
   const m=p.mise9,x=X-Q.claque,bruit=(k,o)=>S19.bruit(S,k,o);tenir(p,S.geste,X)
   if(m&&S.la&&X<Q.lache+.12){const h=p.hands[1].hand.getWorldPosition(v1),y=S.sol-FICHE+TENUE,dx=S.la.x-h.x,dz=S.la.z-h.z,s=sin(S.h),c=cos(S.h),k=1-etape(Q.lache-.04,Q.lache+.12,X),w=min(1,d*22);S.corr[0]=clamp(S.corr[0]+(dx*c-dz*s)*w,-.3,.3);S.corr[1]=clamp(S.corr[1]+(y-h.y)*w,-.3,.3);S.corr[2]=clamp(S.corr[2]+(dx*s+dz*c)*w,-.3,.3);for(let i=0;i<3;i++)m.b[i]+=S.corr[i]*k}
   if(S.outil){S.outil.visible=X>=Q.tire;S.outil.position.z=S.prise0*(1-.25*etape(5.34,5.62,X))}
   if(m&&X>Q.droit){m.b[1]+=.005*sin(X*2.6);m.py+=.004*sin(X*2.6)}
   S.lent=X<Q.tait?1:x<0?.30:mix(mix(.42,.34,etape(0,.25,x)),1,etape(.42,.85,x))
   if(p.cape){const v=X<Q.leve[0]?.08:X<Q.plante?.22*etape(...Q.leve,X):x<0?.10+.5*Math.exp(-(X-Q.plante)*3):.34+.60*Math.exp(-x*1.4);parade.souffler(p,v,-1);p.cime9=[X<Q.plante?.04:x<0?.30*Math.exp(-(X-Q.plante)*4)*cos((X-Q.plante)*13):.34*Math.exp(-x*1.8)*cos(x*7),.06*sin(X*4)]}
   if(p.eyes)p.eyes.visible=X>1.46;if(p.lids)p.oeil11=X<1.46?0:X<Q.plante?1.25*etape(1.46,1.75,X):1+.6*Math.exp(-max(0,X-4.7)*2.2)*etape(4.5,4.7,X)
   tribunes.chut=X<Q.claque?max(.85-.35*etape(1.1,1.5,X),.9*etape(2.05,2.2,X)*(1-etape(Q.plante,Q.plante+.05,X)),etape(Q.tait-.2,Q.tait,X)):0;clameur(X<Q.plante?.10:X<Q.claque?.35:1.5)
   const u=u19,S9=S.lent;S.heure=(S.heure||0)+d*(x<0?1:mix(.55,1,etape(.4,.9,x)));u.uHeure.value=S.heure
   u.uFil.value=LONG*(1-piste([[Q.devide[0],0],[Q.devide[0]+.22,.16],[Q.devide[1]-.10,.94],[Q.devide[1]+.04,1]],X)[0]);u.uLacs.value=X<Q.delie?-1:X-Q.delie;O19.drap.geometry.setDrawRange(0,X>Q.delie+.40?NAPPE:Infinity)
   u.uChute.value=x<0?piste([[Q.devide[0],1],[3.58,1],[Q.claque-.02,.90]],X)[0]:.90*Math.exp(-x*17)*(1-etape(.18,.30,x));u.uVent.value=x<0?.4:.78+.20*Math.exp(-x*1.2)+.08*sin(X*1.9);u.uGonfle.value=x<0?.4:-.30*Math.exp(-x*5)+.12;u.uClaque.value=x<0?-1:x*mix(.46,1,etape(.35,.9,x))
   {const h=x<0?-.10:mix(-.02,.20,etape(.5,1.6,x));u.uSens.value.set(cos(h),sin(h))}
   fan19.uLeve.value=etape(...Q.fanions,X)*1.15+(X>Q.fanions[1]?X-Q.fanions[1]:0);O19.fanions.visible=X>Q.fanions[0]-.02;O19.mottes.visible=!!S.la;mot19.uChoc.value=S.la?mot19.uChoc.value+d*S9:0;if(S.la)mot19.uPied.value.set(S.la.x,S.sol,S.la.z)
   if(grains.m&&!doux){S.po=(S.po||0)+d*16*S9;while(S.po>1){S.po--;const h=alea(tau),r=alea(.5,2.6);grains.jette(6,S.x+sin(h)*r,S.sol+alea(.05,3),S.z+cos(h)*r,alea(-.1,.1),alea(.02,.18),alea(-.1,.1),alea(.010,.022),alea(1.8,3),0xffe2ae)}}
   const sol=S.la||{x:S.x,z:S.z}
   S.une('cuir',.10,()=>{foley(900,380,.5,.05);grenier.voix?.('grince',{g:.7,v:.72})});S.une('air',.04,()=>foley(300,620,1.6,.05));S.une('serre',.86,()=>{foley(1300,520,.18,.10);grenier.voix?.('grince',{g:.9,v:.9})})
   S.une('leve',Q.leve[0]-.10,()=>{bruit('velours',{g:.8,v:.7});foley(260,520,.7,.14)});[1.50,1.74,1.96].forEach((q,i)=>S.une('t'+i,q,()=>parade.son.tambour(.17+.08*i)));S.une('haut',2.02,()=>{S.son9?.taire(.12)})
   S.une('plante',Q.plante-.01,()=>{S.son9?.rendre();bruit('plante19',{g:2.2,v:.9});boum(46,.55,.9);boum(92,.26,.4);rumeur.jouer?.('bois',{gain:.9,vitesse:.62,plat:true});R9.secoue(1.5);onde(sol.x,sol.z,3.4,.8);jaillir(sol.x,S.sol,sol.z);poussiere(sol.x,sol.z,{n:14,v:3.0,taille:.40,force:.40,haut:.5,rayon:.2});})
   S.une('delie',Q.delie,()=>{bruit('claque19',{g:.45,v:1.9});foley(2600,900,.08,.20)});S.une('devide',Q.devide[0]+.02,()=>bruit('devide19',{g:1.7,v:1.12}));S.une('tait',Q.tait,()=>S.son9?.taire(.18))
   S.une('claque',Q.claque-.01,()=>{S.son9?.rendre();bruit('claque19',{g:3.0,v:.92});boum(58,.52,.7);boum(116,.24,.3);foley(2200,320,.42,.40);R9.secoue(1.2);cheer(1.7);tribunes.ola.prete=0;tribunes.lancerOla?.();if(grains.m&&!doux)for(let i=0;i<46;i++){const w=alea(.1,1.9),[qx,,qz]=R9.la(S,w,alea(-.1,.2));grains.jette(i%3?6:4,sol.x+qx-S.x,S.sol+alea(1.6,2.85),sol.z+qz-S.z,(qx-S.x)/w*alea(.6,3.2),alea(-.3,.9),(qz-S.z)/w*alea(.6,3.2),alea(.010,.026),alea(.5,1.4),0xffe6a8)}});[392,523,659,784].forEach((f,i)=>S.une('or'+i,Q.claque+.10+.07*i,()=>{tone(f,f,1.3,'triangle',.045);tone(f*2,f*2,.9,'sine',.022)}))
   S.une('fanions',Q.fanions[0]+.04,()=>{bruit('fanions19',{g:2.2});cheer(1.2)});S.une('bat1',4.60,()=>bruit('velours',{g:.7,v:.8}));S.une('bat2',5.62,()=>bruit('velours',{g:.55,v:.72}));S.une('bat3',6.30,()=>bruit('velours',{g:.45,v:.78}))
   S.une('tire',Q.tire,()=>{rumeur.jouer?.('acier2',{gain:.55,vitesse:1.18,plat:true});foley(5200,1500,.22,.42);tone(1760,1746,.9,'sine',.07);tone(2637,2620,.6,'sine',.04)});S.une('droit',Q.droit-.02,()=>{foley(520,160,.16,.20);boum(74,.16,.3)})
  },
  vue:(()=>{
   const v=R9.vues(
    [Q.main,(u,X)=>{const [s,f,y,as,af,ay,o]=piste([[0,.10,1.44,1.05,.50,.50,1.10,27],[.50,.12,1.40,1.12,.50,.50,1.17,27],[Q.main,.20,1.36,1.98,.52,.50,2.16,31]],X);return {de:[s,f,y],a:[as,af,ay],large:.25,f:o}}],
    [Q.terre,(u,X)=>{const [s,f,y,as,ay,o]=piste([[Q.main,1.30,4.75,.24,.26,1.42,43],[2.0,.95,4.20,.22,.30,1.92,47],[Q.terre,.86,4.05,.22,.32,2.02,48]],X);return {de:[s,f,y],a:[as,0,ay],large:.32,f:o}}],
    [Q.pres,(u,X)=>({de:[mix(1.86,1.94,u),mix(1.86,1.96,ease(u)),mix(.25,.31,u)],a:[.84,.42,mix(.42,.48,etape(Q.plante,Q.pres,X))],large:.30,f:38})],
    [Q.claque,(u,X)=>{const [s,f,y,as,ay,o]=piste([[Q.pres,1.62,2.62,1.62,1.00,2.44,36],[3.18,1.72,2.92,1.40,1.06,2.16,39],[Q.claque,1.80,3.05,1.30,1.14,1.94,40]],X);return {de:[s,f,y],a:[as,.42,ay],large:.36,f:o}}],
    [Q.T,(u,X)=>{const [s,f,y,as,af,ay,o]=piste([[Q.claque,1.86,2.16,2.20,1.78,.42,2.25,36],[Q.recule[0],1.78,2.36,2.10,1.78,.42,2.25,36],[4.56,1.30,3.86,1.52,1.08,.20,1.92,39],[Q.recule[1],.92,5.42,.98,.70,.10,1.66,41],[Q.T,.70,5.16,.92,.68,.10,1.64,41]],X);return {de:[s,f,y],a:[as,af,ay],large:.30,f:o}}])
   return (p,S,X,U)=>{
    const o=S19.hausser(v(p,S,X,U)),q=R9.cadrer(S,o),x=X-Q.claque;camera.position.set(...q.p);porter(p,S,X)
    const sombre9=X<Q.main?.70:X<Q.plante?mix(.50,.86,etape(...Q.leve,X)):x<0?mix(.52,.86,etape(3.0,Q.tait,X)):0,choc=X<Q.plante?0:Math.exp(-(X-Q.plante)*7);R9.lune(.78*sombre9*(1-choc),x<0?mix(1-.80*sombre9,1.05,choc*.7):mix(1.10,1,etape(.05,.9,x)));u19.uPerce.value=x<0?.95:.70;u19.uLueur.value=x<0?.10*sombre9:.05
    const [ms,mf]=S.la?[.95,-.9]:[.9,-1.3];R9.eclaire(p,S,1,0xffc07a,x<0?mix(5,11,etape(Q.pres-.05,Q.pres+.1,X))*max(.4,sombre9):3*Math.exp(-x*2),X>Q.pres&&x<0?1.9:-.9,X>Q.pres&&x<0?-.9:-1.7,2.7,6.5);R9.eclaire(p,S,0,0xffdcb0,X<Q.main?.16:X<Q.terre?.30:X<Q.pres?.5+1.6*choc*(X>Q.plante?1:0):x<0?.12:.9*etape(.6,1.3,x),X<Q.main?1.30:X<Q.pres&&X>Q.terre?1.6:.6,X<Q.main?.95:X<Q.pres&&X>Q.terre?1.2:1.7,X<Q.main?1.5:X<Q.pres&&X>Q.terre?.7:2.0,X<Q.main?2.4:4.5)
    S.flou19=X<Q.main?1:X<Q.terre?.36:X<Q.pres?1:x<0?.85:mix(.95,.26,etape(.55,1.3,x));S.large19=5.2;const w=O19.mat.position;S.point19=X<Q.main?[w.x,S.sol+mix(1.1,2.1,etape(.4,Q.main,X)),w.z]:X>Q.terre&&X<Q.pres?[w.x,S.sol+.2,w.z]:X>Q.pres&&X<Q.recule[0]?[w.x,S.sol+2.2,w.z]:null;S.rais19=X<Q.main?.8:x<0?.9:1;S.brume19=.14
    return o}
  })(),
  fin(p,S){S19.fermer(p,S);if(S.outil)S.outil.visible=true;if(O19){O19.mat.visible=O19.drap.visible=O19.fanions.visible=O19.mottes.visible=false}}
 },'Tu plantes ta bannière, elle claque au vent, et tes couleurs se lèvent dans les gradins.')
}
//@@ adeux.js
'use strict'
const adeux19={}
if(plateau19.pret){
 const D19=adeux19,S19=plateau19,A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,etape,alea,boum,clameur,poussiere,onde,grains}=A.outils,doux=R9.doux
 const Q=D19.Q={T:6.8,leve:.46,siffle:[.76,.95],large:1.26,voix:2.24,epaule:2.36,tait:3.04,elan:3.12,ciel:3.16,passe:3.48,pose:4.02,front:4.26,touche:4.56,tourne:[5.02,5.44]}
 const GENOU=[-.17,-.32,.17,.44],commun={
  b:[[0,.38,-.05,-.47],[.24,.36,-.125,-.50],[Q.leve,.36,-.12,-.49],[.74,.13,.75,-.51],[1.20,.13,.75,-.51],[1.46,.34,.0,-.40],[2.26,.36,-.10,-.38]],
  a:[[0,-.80,.26,.02],[.62,-.80,.26,.02],[1.20,-.62,.20,-.38],[2.26,-.60,.20,-.38]],
  c:[[0,-.26,.04,-.52,0,.40,0],[Q.leve,-.26,.04,-.50,0,.40,0],[.76,-.06,.0,.02,0,.38,0],[1.20,-.05,0,.06,0,.38,0],[1.42,-.08,0,.04,.10,.39,0],[1.58,-.07,.05,.05,.52,.39,0],[1.72,-.07,.05,.05,.52,.39,0],[1.88,-.07,-.05,.04,-.50,.39,0],[1.98,-.08,-.04,.02,-.42,.39,0],[2.18,-.24,0,-.44,0,.40,0]]}
 const DEUX={noms:['rx','ry','tx','ty','bas','py'],s:[[0,...GENOU]],
  b:[...commun.b,[Q.elan,.38,-.06,-.40],[3.48,.60,.18,-.38],[Q.pose,.68,.20,-.42],[4.32,.40,.24,-.56],[Q.touche,.22,.20,-.64],[Q.tourne[0],.22,.20,-.64],[Q.tourne[1],.17,.20,-.60],[Q.T,.17,.20,-.60]],
  a:[...commun.a,[Q.elan,-.60,.20,-.38],[3.50,-.78,.24,-.16],[Q.pose,-.82,.26,-.12],[Q.touche,-.76,.22,-.06],[Q.tourne[0],-.76,.22,-.06],[Q.tourne[1],-.74,.32,-.26],[Q.T,-.74,.32,-.26]],
  c:[...commun.c,[2.40,-.10,0,.06,0,.38,0],[Q.elan,-.02,0,.10,0,.35,0],[3.32,.04,0,.42,0,.34,0],[3.54,.06,0,.40,0,.34,0],[3.86,.02,0,.04,0,.36,0],[4.06,.07,0,-.12,0,.38,0],[4.36,-.34,-.02,-.22,0,.41,0],[Q.touche+.02,-.42,-.02,-.34,0,.42,0],[Q.tourne[0],-.42,-.02,-.34,0,.42,0],[Q.tourne[1],-.13,.10,-.04,-.16,.38,0],[Q.T,-.12,.10,-.02,-.16,.38,0]]}
 const SEUL={noms:DEUX.noms,s:[[0,...GENOU],[3.70,-.14,-.06,.16,.16],[4.40,-.11,.02,.13,.05]],
  b:[...commun.b,[Q.elan,.38,-.06,-.40],[3.60,.42,-.02,-.40],[4.16,.94,.34,-.18],[4.66,.98,.42,-.10],[5.02,.18,.30,-.54],[5.24,.12,.32,-.52],[Q.T,.12,.34,-.51]],
  a:[...commun.a,[3.60,-.60,.20,-.38],[4.16,-.92,.34,-.16],[4.66,-.95,.40,-.10],[5.04,-.74,.22,-.22],[5.46,-.64,.24,-.40],[Q.T,-.64,.24,-.40]],
  c:[...commun.c,[2.40,-.10,0,.14,.40,.38,0],[2.60,-.08,0,.16,.46,.38,0],[2.82,-.07,0,.18,-.40,.38,0],[3.02,-.05,0,.20,.10,.37,0],[3.34,-.02,0,.44,0,.36,0],[3.60,-.04,0,.36,.10,.34,0],[4.16,.10,.10,.24,.30,.03,.02],[4.40,.12,.02,.26,.06,.01,.03],[4.66,.13,-.10,.24,-.26,.0,.03],[5.06,-.40,-.02,-.34,.0,.09,0],[5.18,-.42,-.02,-.36,.0,.09,0],[5.52,.02,-.05,.02,.05,.02,.01],[Q.T,.03,-.05,.03,.05,.02,.01]]}
 const POING={noms:DEUX.noms,s:DEUX.s,
  b:[...commun.b,[Q.elan,.38,-.06,-.40],[3.44,.32,.06,-.66],[Q.pose-.12,.24,.05,-.90],[Q.pose,.24,.05,-.90],[Q.pose+.09,.24,-.09,-.90],[4.26,.17,.08,-.88],[Q.touche,-.04,.14,-.84],[Q.tourne[0],-.04,.14,-.84],[Q.tourne[1],.50,.24,-.66],[Q.T,.50,.24,-.64]],
  a:[...commun.a,[Q.elan,-.60,.20,-.38],[3.50,-.70,.14,-.26],[Q.pose,-.72,.14,-.22],[Q.touche,-.68,.18,-.20],[Q.tourne[0],-.68,.18,-.20],[Q.tourne[1],-.70,.28,-.28],[Q.T,-.70,.28,-.28]],
  c:[...commun.c,[2.40,-.10,0,.06,0,.38,0],[Q.elan,-.02,0,.10,0,.35,0],[3.32,.04,0,.42,0,.34,0],[3.54,.06,0,.40,0,.34,0],[3.86,.0,0,.08,0,.36,0],[4.06,.05,0,-.06,0,.38,0],[4.30,.0,-.02,-.02,0,.39,0],[Q.touche+.02,-.04,-.04,-.24,.04,.40,0],[Q.tourne[0],-.04,-.04,-.24,.04,.40,0],[Q.tourne[1],-.06,.06,-.02,-.12,.38,0],[Q.T,-.05,.06,.0,-.12,.38,0]]}
 D19.gestes={DEUX,SEUL,POING}
 const perche=S=>S.q?.kind==='hibou'&&!!S.q.bete
 const PISTE=22,TAILLE={chien:.125,chat:.095,renard:.108,hibou:.125},K9=96
 {const bras=(u,v,x,y,l)=>{const L9=x*x+y*y,k=clamp((u*x+v*y)/L9);return hypot(u-x*k,v-y*k)/l},rond=(u,v,x,y,a,b)=>hypot((u-x)/a,(v-y)/b)
  const FORME=[(u,v)=>min(rond(u,v,0,.20,.25,.19),rond(u,v,-.12,.29,.13,.12),rond(u,v,.12,.29,.13,.12),rond(u,v,-.30,-.05,.095,.135),rond(u,v,-.115,-.24,.10,.145),rond(u,v,.115,-.24,.10,.145),rond(u,v,.30,-.05,.095,.135)),
   (u,v)=>min(rond(u,v,0,.06,.10,.10),bras(u,v-.05,-.30,-.30,.060),bras(u,v-.05,.0,-.44,.060),bras(u,v-.05,.30,-.30,.060),bras(u,v-.05,.03,.32,.055)),
   (u,v)=>min(rond(u,v,0,.12,.19,.17),bras(u,v-.10,-.29,-.33,.075),bras(u,v-.10,.0,-.48,.080),bras(u,v-.10,.29,-.33,.075),rond(u,v,0,.37,.055,.085))]
  const carte9=new Uint8Array(K9*3*K9).fill(128),creux=(k,i,j)=>{const u=(i+.5)/K9-.5,v=(j+.5)/K9-.5,e=.10*sin(u*41+k)*sin(v*37),f=FORME[k](u,v)+e;return 1-ease((f-.62)/.42)-.34*ease((f-.95)/.25)*(1-ease((f-1.25)/.55))}
  for(let k=0;k<3;k++)coulisses.file.push(()=>{for(let j=2;j<K9-2;j++)for(let i=2;i<K9-2;i++){const h=creux(k,i,j),gx=creux(k,i+1,j)-creux(k,i-1,j),gy=creux(k,i,j+1)-creux(k,i,j-1);carte9[j*K9*3+k*K9+i]=clamp(.5-.25*max(0,h)+.62*(gx*.55-gy*.83),.05,.95)*255+.5}})
  coulisses.file.push(()=>{
   const c=new T.DataTexture(carte9,K9*3,K9,T.RedFormat);c.magFilter=T.LinearFilter;c.minFilter=T.LinearMipmapLinearFilter;c.generateMipmaps=true;c.anisotropy=8;c.unpackAlignment=1;c.needsUpdate=true
   const u=D19.u={uCarte:{value:c},uQui:{value:0},uForce:{value:1}},g=new T.PlaneGeometry(1,1);g.rotateX(-PI/2)
   const m=new T.InstancedMesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.DstColorFactor,blendDst:T.SrcColorFactor,uniforms:u,
    vertexShader:'uniform float uQui;varying vec2 vOu;void main(){vOu=vec2((uv.x+uQui)/3.,1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
    fragmentShader:'uniform sampler2D uCarte;uniform float uForce;varying vec2 vOu;void main(){float k=mix(.5,texture2D(uCarte,vOu).r,uForce);gl_FragColor=vec4(k<.5?mix(vec3(k),vec3(.5),vec3(.10,.0,-.06)):vec3(k),1.);}'}),PISTE)
   m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.castShadow=m.receiveShadow=false;m.frustumCulled=false;m.renderOrder=1;m.visible=false;world.add(m);D19.objets={piste:m}})}
 const mP=new T.Matrix4(),qP=new T.Quaternion(),eP=new T.Euler(),pP=V(),sP=V()
 const tracer=(p,S)=>{
  const m=D19.objets?.piste,q=S.q;if(!m)return;m.visible=!!q;if(!q)return;const r=dice(190),k=TAILLE[q.kind]||.165,pas=q.kind==='hibou'?.15:.175;D19.u.uQui.value=q.kind==='hibou'?1:TAILLE[q.kind]?0:2;D19.u.uForce.value=1
  for(let i=0;i<PISTE;i++){const n=i*pas,[x,,z]=R9.la(S,.29-.20*n+.05*n*n+(i%2?1:-1)*k*.50+r(-.008,.008),.67+n);qP.setFromEuler(eP.set(0,S.h+PI-.20+.10*n+r(-.12,.12),0));m.setMatrixAt(i,mP.compose(pP.set(x,level(x,z)+.006,z),qP,sP.setScalar(k*r(.94,1.06))))}m.instanceMatrix.needsUpdate=true}
 const COURSE=13.4,ELAN=5.6,TOMBE=1.36,HAUT=.86,LOIN=1.27,FIN9=[.05,1.12],v1=V(),v2=V(),v3=V(),dragon=q=>typeof estDragon10==='function'&&estDragon10(q.kind),ailee=q=>flyers.includes(q.kind)||dragon(q)
 const vole=X=>piste([[Q.elan,0],[3.36,.40],[3.72,.64],[Q.pose,1]],X)[0]
 const chemin=(S,X)=>{
  const q=S.q,L9=ailee(q);if(X<Q.elan){const u=clamp((X-Q.voix)/(Q.elan-Q.voix)),r=1-u;return L9?[2.0*r*cos(X*2.6)+.12,mix(COURSE+1.5,ELAN,u),1.15+2.3*r**1.2+.10*sin(X*7)*r,1]:[1.1*r**1.4+.12,mix(COURSE,ELAN,u),0,0]}
  if(X<Q.pose&&perche(S)){const w=vole(X),n=S.nid;return [mix(.12,n[0],ease(w)),mix(ELAN,n[1],w),mix(1.15,n[2],ease((w-.46)/.54))+.10*sin(PI*w)-.05*sin(PI*clamp((w-.70)/.30)),1]}
  if(X<Q.pose){const w=vole(X),y=L9?mix(1.15,0,ease((w-.50)/.50))+.06*sin(PI*w):4*HAUT*w*(1-w);return [mix(.12,.03,w),mix(ELAN,TOMBE,w),y,y>.10?1:0]}
  if(perche(S))return [...S.nid,0]
  const k=etape(Q.pose,Q.front+.06,X),t9=etape(...Q.tourne,X);return [mix(.03,FIN9[0],t9),mix(mix(TOMBE,S.pres,k),FIN9[1],t9),0,0]}
 const semis=(P,L,M)=>{const L9=new Map(),n=L?L.length:P.count;for(let j=0;j<n;j++){v1.fromBufferAttribute(P,L?L[j]:j);if(M)v1.applyMatrix4(M);const k=Math.round(v1.x/.034)+','+Math.round(v1.y/.034)+','+Math.round(v1.z/.034),r=v1.lengthSq(),q=L9.get(k);if(!q||r>q[3])L9.set(k,[v1.x,v1.y,v1.z,r])}return [...L9.values()]}
 const peaux=(p,S)=>{
  const B=S.q?.bete,h=p.worn?.heaume?.m;S.peau=null;if(!B?.m?.skeleton||!B.b.tete||!h)return;const g=B.m.geometry.attributes,J=g.skinIndex,W=g.skinWeight,K=B.m.skeleton,os=new Map();B.b.tete.traverse(o=>{const i=K.bones.indexOf(o);if(i>=0)os.set(i,[])})
  for(let i=0;i<g.position.count;i++){let w=0,o=-1;for(let k=0;k<4;k++){const v=W.array[i*4+k];if(v>w){w=v;o=J.array[i*4+k]}}os.get(o)?.push(i)}
  S.peau={heaume:semis(h.geometry.attributes.position),m:h,tete:[...os].filter(([,L])=>L.length).map(([i,L])=>[K.bones[i],semis(g.position,L,K.boneInverses[i])])}}
 const CASE=.045,NC=26,GR=new Float32Array(NC*NC),ecart=S=>{
  const c=cos(S.h),s=sin(S.h),case9=()=>{const dx=v1.x-S.x,dz=v1.z-S.z,i=floor((dx*c-dz*s+NC*CASE/2)/CASE),j=floor((v1.y-S.sol-.28)/CASE);f9=-dx*s-dz*c;return i<0||j<0||i>=NC||j>=NC?-1:j*NC+i};let f9=0,e=9,haut=0;GR.fill(-9);S.peau.m.updateWorldMatrix(true,false);S.q.g.updateMatrixWorld(true)
  for(const q of S.peau.heaume){v1.set(q[0],q[1],q[2]).applyMatrix4(S.peau.m.matrixWorld);const n=case9();if(n>=0)GR[n]=max(GR[n],f9)}
  for(const [o,L] of S.peau.tete)for(const q of L){v1.set(q[0],q[1],q[2]).applyMatrix4(o.matrixWorld);const n=case9();if(o===S.q.bete.b.tete)haut=max(haut,v1.y-S.sol);if(n>=0&&GR[n]>-8)e=min(e,f9-GR[n])}S.crane=haut;return e}
 const approcher=(S,X,d)=>{
  if(!S.peau||X<Q.front-.10||X>Q.tourne[0]+.08)return;const e=S.ecart=ecart(S),k=etape(Q.front+.06,Q.touche+.04,X),P=perche(S),pres=P||S.tendre>.70;if(e>=8){if(pres&&X<Q.touche+.1)S.pres=max(P?.5:.8,S.pres-.30*d);return}
  const v=(mix(.16,-.003,k)-e)*min(1,d*13);S.pres=clamp(S.pres+clamp(v,pres?-1.5*d:0,3.2*d),P?.40:.60,1.7)}
 const NID=X=>piste([[Q.passe,.28,.86,.54],[Q.pose-.10,.24,.93,.52],[Q.pose,.24,.93,.52],[Q.pose+.09,.24,.92,.41],[4.26,.20,.90,.52],[Q.touche,.04,.72,.44],[Q.tourne[0],.04,.72,.44],[Q.tourne[1],.50,.62,.60],[Q.T,.50,.60,.61]],X)
 const nid=(p,S)=>{const h=p.hands[1].hand.getWorldPosition(v3),dx=h.x-S.x,dz=h.z-S.z,c=cos(S.h),s=sin(S.h);return [dx*c-dz*s,-dx*s-dz*c,h.y-S.sol+.055]}
 const poser9=(p,S)=>{const q=S.q,h=p.hands[1].hand.getWorldPosition(v3);q.x=h.x;q.z=h.z;q.y=h.y+.055;q.g.position.set(q.x,q.y,q.z)}
 const DRESSE=.78,dresser=(B,C,k)=>{const P=B.F.pattes,Lz=P[2].A.z-P[0].A.z,o=.70*k;C.tangue+=o;C.haut+=Lz*sin(o)*.92;C.avance+=Lz*(1-cos(o));for(const i of [0,1]){C['p'+i]=max(C['p'+i],k);C['x'+i]=-.008;C['y'+i]=-.145;C['z'+i]=-.100;C['r'+i]=-.95}}
 const habiter=S=>{
  const B=S.q?.bete;if(!B)return;const ici=()=>A.en===S?S.X:9
  if(dragon(S.q))B.geler=()=>{const C=B.but,k=S.tendre||0;if(k<=0)return;dresser(B,C,k);C.cou+=.12*k;C.tete-=.52*k;C.cilG=max(C.cilG,k);C.cilD=max(C.cilD,k);C.ouieG=C.ouieD=-.35*k;C.rire=.8*k;C.bat=.4*k;C.ouvreG=C.ouvreD=.24*k;C.leveG=C.leveD=.10*k}
  else{
   if(!B.oiseau&&S.q.kind!=='chien'){const o0=B.oreille;B.oreille=(...q)=>{o0.apply(B,q);const k=S.tendre||0;if(k>0)for(const n of ['oreilleG','oreilleD'])B.b[n]?.rotateX(.95*k)}}
   B.apres=d=>{
   const G=B.G,X=ici(),k=S.tendre||0;if(!G)return;const met=(n,v,w)=>{G[n]+=(v-G[n])*w}
   if(k>0){for(const [n,v] of B.oiseau?[['yG',1],['yD',1],['hp',-.42],['tp',-.20],['e',.7]]:[['yG',1],['yD',1],['cp',.10],['hp',-.56],['m',S.q.kind==='chien'?.20:.04],['oG',S.q.kind==='chien'?-.45:.1],['oD',S.q.kind==='chien'?-.45:.1],['s',.9],['qo',.6]])met(n,v,k)
    if(!B.oiseau){const P=B.F.pattes,Lz=P[2].A.z-P[0].A.z,o=DRESSE*k,y=Lz*sin(o)*.92,z=Lz*(1-cos(o));G.tp=o;G.ty=y;G.tz=z;for(const i of [0,1]){const l=P[i];Object.assign(B.P9[i],{w:k,c:0,h:0,os:null,x:l.D.x*.9,y:mix(l.D.y,l.A.y+y-.055,k),z:mix(l.D.z,l.A.z+z-.165,k),p:-.55*k})}}}
   if(B.oiseau||X<Q.elan-.02||X>Q.pose+.30)return
   const w=vole(X),b=etape(Q.elan-.02,Q.elan+.07,X)*(1-etape(Q.pose-.05,Q.pose+.03,X)),r=etape(.62,.96,w),h=max(0,X-Q.pose);if(b>0)B.saute9=max(B.saute9,b)
   for(const [n,v] of [['oG',1.1-.5*r],['oD',1.1-.5*r],['qp',-.55],['m',.75],['lg',.8],['s',1],['bp',mix(-.20,.24,r)],['cp',mix(.16,.05,r)],['yG',-.3],['yD',-.3]])met(n,v,b)
   for(let i=0;i<4;i++){const l=B.F.pattes[i],av=i<2,L9=l.l1+l.l2,q=B.P9[i],[y,z,p9]=av?[mix(-.20,-.74,r),mix(-.96,-.62,r),mix(-.35,.10,r)]:[mix(-.34,-.72,r),mix(.92,-.18,r),mix(-1.9,-.5,r)];if(b<=0)continue;Object.assign(q,{w:max(q.w,b),c:1,h:0,os:null,x:l.D.x*(av?.85:1),y:l.A.y+y*L9*.96-(l.C.y-l.D.y)*.4,z:l.A.z+z*L9*.96,p:p9})}
   if(h>0){G.ty=-.050*sin(PI*clamp(h/.20))*(h<.20?1:0);G.tp=-.16*sin(PI*clamp(h/.24))*(h<.24?1:0)}}}}
 const quitter=S=>{const B=S.q?.bete;if(B){delete B.geler;delete B.apres;delete B.oreille}}
 const mener=(p,S,X,d)=>{
  const q=S.q,B=q.bete;if(X<Q.voix){q.g.visible=false;return}approcher(S,X,d);const [s,f,y,air]=chemin(S,X),[s1,f1]=chemin(S,X+.02),[x,,z]=R9.la(S,s,f),t9=etape(...Q.tourne,X),neuf=!S.la;S.la=1;S.tendre=etape(Q.pose+.10,Q.touche-.08,X)*(1-etape(Q.tourne[0]-.04,Q.tourne[0]+.22,X))
  const cap=X<Q.pose-.02?S.h-atan2(s1-s,f1-f):S.h-PI*(1-t9)+t9*S.regard;q.h=cap;q.x=x;q.z=z;q.y=(perche(S)&&X>Q.passe?S.sol:level(x,z))+y;q.pace=0;q.still=0;q.joy=0
  const w=X>Q.elan&&X<Q.pose?vole(X):-1,tangue=w<0?0:ailee(q)?.10*sin(PI*w)-.22*etape(.72,.98,w):.34*cos(PI*Math.pow(w,.9))*etape(0,.06,w)*(1-etape(.92,1,w));q.g.visible=true;q.g.position.set(x,q.y,z);q.g.rotation.order='YXZ';q.g.rotation.set(tangue,cap,ailee(q)&&X<Q.elan?.35*sin(X*2.6+.9)*(1-etape(Q.elan-.36,Q.elan,X)):0)
  if(B){if(neuf){B.x=null;B.reprendre();B.vol=air?1:0}const m=B.veut;m.vol=air&&ailee(q)?1:0;m.assis=X>Q.tourne[1]-.10?1:0;m.couche=m.dodo=0;m.joie=X>Q.pose&&X<Q.front?1:0;B.calme=B.sage=false;B.face=X>Q.pose;B.suite=max(B.suite,.5);B.incline=X>Q.tourne[1]?-.06:0
   if(S.air&&!air&&B.pieds)for(const o of B.pieds){o.x=null;o.u=null}S.air=air
   if(X>Q.tourne[0]+.10)B.vise=oeillade9(B,...camera.position);else{p.head.getWorldPosition(v3);B.vise=oeillade9(B,v3.x,mix(v3.y+.10,B.y+.56*(B.s||1.15),S.tendre),v3.z)}
   S.une('fier',Q.tourne[1]+.26,()=>B.dire(dragon(q)?'admire':({chien:'halete',chat:'penche',renard:'oreilles',hibou:'hulule'})[q.kind]||'regard',1))}
  else q.gait.uGait.value.set((q.step=(q.step||0)+d*(X<Q.elan?34:0)),X<Q.elan?.7:0,ailee(q)?air:.4,0)
  if(!ailee(q)&&X<Q.elan&&(S.foulee=(S.foulee||0)-d)<0){S.foulee=.060;if(fumees.grain&&A.outils.riche)for(let i=0;i<3;i++)fumees.grain(0,x+alea(-.12,.12),q.y+.06,z+alea(-.12,.12),alea(.22,.60),alea(.30,.62),alea(.5,1.1),alea(-.6,.6),alea(.25,1.1),alea(-.6,.6),SABLE,.10)}}
 const SABLE=[.80,.58,.35]
 const VOIX={chien:[[0,()=>[[330,170,.10,'triangle',.10],[640,290,.09,.32]]],[.20,()=>[[350,175,.11,'triangle',.11],[680,300,.10,.34]]]],chat:[[0,()=>[[640,820,.16,'triangle',.06]]],[.15,()=>[[820,470,.30,'triangle',.07]]]],renard:[[0,()=>[[980,1420,.09,'triangle',.06]]],[.13,()=>[[1050,1500,.10,'triangle',.06]]],[.27,()=>[[900,1380,.12,'triangle',.05]]]],hibou:[[0,()=>[[392,372,.22,'sine',.12]]],[.30,()=>[[400,344,.42,'sine',.13]]]],
  dragon:[[0,()=>[[240,330,.26,'triangle',.10],[900,240,.30,.26]]],[.24,()=>[[330,196,.40,'triangle',.09],[420,150,.34,.20]]]]}
 const DIT={loin:['A',.50],joie:['B',1],fier:['A',.55]},vraie=q=>({chien:1,chat:1,renard:1,hibou:1})[q.kind]?q.kind:'dragon'
 const crier=(S,nom,x,v)=>{const q=S.q;S.une('dit'+nom,x,()=>{const d=DIT[nom];S['dit'+nom]=typeof bande18==='object'&&!!bande18.vives.gestes&&(!d||bande18.voix(vraie(q)+d[0],d[1]))});if(S['dit'+nom])return;for(const [t9,f] of VOIX[q.kind]||VOIX.dragon)S.une(nom+t9,x+t9,()=>{for(const n of f())n.length===5?tone(n[0],n[1],n[2],n[3],n[4]*v):foley(n[0],n[1],n[2],n[3]*v)})}
 const siffler=(v=1,h=1)=>{tone(1480*h,2380*h,.17,'sine',.17*v);foley(3200*h,3600*h,.16,.07*v)},siffler2=(v=1,h=1)=>{tone(2300*h,1560*h,.30,'sine',.17*v);foley(3600*h,2900*h,.26,.07*v)}
 {const {mouler,souffle,masse,al}=grenier
  mouler('passe19',1.3,.10,2,x=>{souffle(x,0,{a:.34,d:.22,lo:90,hi:900,k:2.6,rude:7});souffle(x,.12,{a:.26,d:.16,lo:500,hi:2600,k:.8,rude:16});masse(x,.22,74,44,.22,.9)})
  mouler('foulee19',.22,.07,5,x=>{for(const [q,k] of [[0,1],[.052,.72],[.118,.9]]){masse(x,q*al(.92,1.08),al(96,122),52,.020,k);souffle(x,q,{a:.002,d:al(.012,.022),lo:180,hi:al(900,1500),k:1.6*k})}})
  mouler('coule19',.8,.04,2,x=>{souffle(x,0,{a:.10,d:.20,lo:1800,hi:6200,k:1});for(let i=0;i<60;i++)souffle(x,al(0,.6),{a:.001,d:al(.002,.006),lo:al(2400,4200),hi:al(5000,9000),k:al(.2,.9)})})
  S19.sons.compagnon=['passe19','foulee19','coule19','velours']}
 const film19=film([0,{a:commun.a[0].slice(1),b:commun.b[0].slice(1),l:[0,.2],c:{rx:-.26,tx:-.50,bas:.40},s:GENOU}],[Q.T,{}])
 if(typeof coiffe13==='object')coiffe13.pour.add('compagnon')
 S19.jouer('compagnon',{T:Q.T,bref:.3,dit:5.10,film:film19,Q,chemin,vole,ecart,
  debut(p,S){
   S19.ouvrir(p,S);const q=p===a?palOf(a,a.look?.compagnon||'seul'):null;S.q=q&&q.kind!=='seul'?q:null;S.pres=perche(S)?.92:LOIN;S.nid=[.24,.92,.52];S.regard=0;S.corr=[0,0,0];S.ecu0=p.ecu;p.armed=false;p.ecu=true
   if(S.q){S.q.joy=0;S.q.g.visible=false;peaux(p,S);habiter(S)}tracer(p,S)},
  pas(p,S,X,d){
   const m=p.mise9,q=S.q,x=X-Q.passe,bruit=(k,o)=>S19.bruit(S,k,o);tenir(p,!q?SEUL:perche(S)?POING:DEUX,X);if(q)mener(p,S,X,d);if(D19.objets)D19.objets.piste.visible=!!q&&X<Q.epaule
   if(m&&q&&S.crane&&!perche(S)){const k=etape(Q.front,Q.touche,X)*(1-etape(...Q.tourne,X)),n=clamp((1.04-S.crane)/.20,-1,1.6);S.bas9=mix(S.bas9??n,n,min(1,d*6));m.rx-=.15*S.bas9*k;m.bas+=.02*S.bas9*k}
   if(m&&perche(S)&&X>Q.passe-.10){const h=p.hands[1].hand.getWorldPosition(v1),n=NID(X),f=mix(n[1],S.pres,etape(4.26,Q.touche,X)*(1-etape(...Q.tourne,X))),[ox,,oz]=R9.la(S,n[0],f),k=etape(Q.passe-.10,Q.passe+.20,X),dx=ox-h.x,dy=S.sol+n[2]-.055-h.y,dz=oz-h.z,s=sin(S.h),c=cos(S.h),w=min(1,d*11)
    S.corr[0]=clamp(S.corr[0]+(dx*c-dz*s)*w,-.30,.30);S.corr[1]=clamp(S.corr[1]+dy*w,-.34,.34);S.corr[2]=clamp(S.corr[2]+(dx*s+dz*c)*w,-.30,.30);for(let i=0;i<3;i++)m.b[i]+=S.corr[i]*k;S.nid=nid(p,S)}
   if(m&&q?.bete?.b.cou&&X>Q.front&&X<Q.T){const k=etape(Q.front,Q.touche,X),h=p.hands[1].hand.getWorldPosition(v1),n=q.bete.b.cou.getWorldPosition(v2),t9=etape(...Q.tourne,X),[ox,,oz]=R9.la(S,mix(.14,.16,t9),mix(.02,-.14,t9)),dx=n.x+ox-S.x-h.x,dy=n.y+mix(.02,.06,t9)-h.y,dz=n.z+oz-S.z-h.z,s=sin(S.h),c=cos(S.h),w=min(1,d*8);S.corr[0]=clamp(S.corr[0]+(dx*c-dz*s)*w,-.26,.26);S.corr[1]=clamp(S.corr[1]+dy*w,-.30,.30);S.corr[2]=clamp(S.corr[2]+(dx*s+dz*c)*w,-.26,.22);for(let i=0;i<3;i++)m.b[i]+=S.corr[i]*k;if(X<Q.tourne[0])m.b[1]+=.018*sin(X*9)*k}
   if(m&&X>Q.tourne[1]){m.rx+=.010*sin(X*2.4);m.b[1]+=.006*sin(X*2.4)}
   S.lent=X<Q.elan?1:X<Q.pose?mix(1,.34,etape(3.26,3.38,X)*(1-etape(3.68,3.84,X))):1
   if(p.cape){parade.souffler(p,X<Q.large?.05:X<Q.passe?.14+.05*sin(X*1.7):.16+.55*Math.exp(-x*2.2),-1);p.cime9=[X<Q.passe?.05+.04*sin(X*1.9):.30*Math.exp(-x*2.4)*cos(x*8),.05*sin(X*2.6)]}
   if(p.eyes)p.eyes.visible=X>.56;if(p.lids)p.oeil11=X<.56?0:piste([[.56,.2],[.74,1.1],[2.02,.95],[2.18,.30],[Q.voix+.06,.30],[2.42,1.5],[3.1,1.2],[3.34,1.7],[3.95,1.3],[Q.touche-.10,q?.9:1.2],[Q.touche,q?.12:1.1],[Q.tourne[0],q?.12:1.1],[Q.tourne[1]-.08,1.7],[5.95,1.05],[Q.T,1]],X)[0]
   tribunes.chut=X<Q.voix?mix(.78,.97,etape(1.1,1.5,X)):X<Q.passe-.16?max(q?.86:mix(.9,.3,etape(Q.voix,Q.tait,X)),etape(Q.tait-.20,Q.tait-.04,X)*(q||X>Q.tait?1:.3)):X>Q.touche-.2&&X<Q.tourne[0]?.80:0;clameur(X<Q.passe?(q?.08:mix(.08,1.1,etape(2.44,Q.tait,X))):X<Q.front?1.5:X<Q.tourne[0]?(q?.5:1.5):1.35)
   if(grains.m&&!doux){S.po=(S.po||0)+d*14*S.lent;while(S.po>1){S.po--;const h=alea(tau),r=alea(.5,2.8);grains.jette(6,S.x+sin(h)*r,S.sol+alea(.05,2.2),S.z+cos(h)*r,alea(-.1,.1),alea(.02,.16),alea(-.1,.1),alea(.010,.020),alea(1.8,3),0xffe2ae)}
    if(X>Q.leve-.02&&X<1.02){S.coule=(S.coule||0)+d*110*(1-etape(.70,1.02,X));const h=p.hands[1].hand.getWorldPosition(v1);while(S.coule>1){S.coule--;grains.jette(6,h.x+alea(-.035,.035),h.y-.06,h.z+alea(-.035,.035),alea(-.05,.05),alea(-.5,-.1),alea(-.05,.05),alea(.006,.013),alea(.35,.6),S.coule%2?0xd9a566:0xf0c88a)}}}
   S.une('sable',.06,()=>{foley(700,240,.4,.05);foley(260,420,1.4,.05)});S.une('touche',.20,()=>foley(1500,600,.12,.07));S.une('main',Q.leve,()=>{foley(1300,500,.22,.08);bruit('coule19',{g:.9})});S.une('s1',Q.siffle[0],()=>siffler());S.une('s2',Q.siffle[1],()=>siffler2())
   S.une('e1',Q.siffle[0]+.60,()=>siffler(.10,.99));S.une('e2',Q.siffle[1]+.60,()=>siffler2(.10,.99));S.une('vent',1.34,()=>foley(230,460,1.2,.11));S.une('soupir',2.0,()=>foley(620,240,.36,.09));S.une('coeur0',1.88,()=>parade.son.coeur(.16))
   if(q){
    crier(S,'loin',Q.voix,.42);crier(S,'pres',2.64,.95);if(!ailee(q))for(let i=0;i<4;i++)S.une('g'+i,2.30+i*.18,()=>bruit('foulee19',{g:.45+.5*i,v:.96+.03*i}));else for(let i=0;i<3;i++)S.une('g'+i,2.38+i*.24,()=>{foley(210,90,.18,.12+.10*i);bruit('velours',{g:.20+.16*i,v:1.5})})
    S.une('tait',Q.tait-.06,()=>S.son9?.taire(.07));S.une('passe',Q.passe-.14,()=>{S.son9?.rendre();bruit('passe19',{g:4.0,v:.86});boum(48,.60,.9);boum(96,.26,.4);tone(98,147,.8,'sine',.16)})
    S.une('grains',Q.passe-.12,()=>{if(!grains.m||doux||ailee(q))return;for(let i=0;i<54;i++)grains.jette(6,q.x+alea(-.26,.26),q.y+alea(.05,.5),q.z+alea(-.34,.34),alea(-.35,.35),alea(-.2,.7),alea(-.35,.35),alea(.008,.020),alea(.7,1.3),i%2?0xe0ae6c:0xffe0a8)})
    S.une('pose',Q.pose,()=>{const [px,,pz]=R9.la(S,.03,TOMBE);if(!perche(S)){poussiere(px,pz,{n:16,v:2.1,taille:.32,force:.5,haut:.4});onde(px,pz,1.6,.5)}boum(66,.56,.5);boum(132,.24,.2);foley(320,90,.24,.60);foley(1500,420,.12,.26);R9.secoue(.6);cheer(1.6);tribunes.ola.prete=0;tribunes.lancerOla?.()});crier(S,'joie',Q.pose+.12,1.15)
    S.une('oh',Q.touche-.06,()=>rumeur.jouer?.('oh',{gain:.22,vitesse:.94,plat:true}));[[0,392],[.10,523],[.22,659],[.40,784]].forEach(([t9,f],i)=>S.une('doux'+i,Q.touche-.02+t9,()=>{tone(f,f,1.5,'triangle',.052);tone(f*2,f*2,1.0,'sine',.018)}));S.une('coeur',Q.touche+.02,()=>parade.son.coeur(.34))
    S.une('lueurs',Q.touche,()=>{if(!grains.m||doux)return;p.head.localToWorld(v1.set(0,.05,-.44));for(let i=0;i<16;i++){const h=alea(tau),k=alea(.05,.45);grains.jette(i%2?4:6,v1.x+.10*sin(h),v1.y+alea(-.1,.1),v1.z+.10*cos(h),sin(h)*k,alea(.10,.55),cos(h)*k,alea(.012,.026),alea(.7,1.5),0xffe3a4)}})
    S.une('regard',Q.tourne[1]-.10,()=>{tone(294,587,.45,'sine',.08);cheer(1.2)});crier(S,'fier',Q.tourne[1]+.14,1.3)}
   else{
    S.une('vague',2.50,()=>{const [fx,,fz]=R9.la(S,3.4,-6.8),h=atan2(fx,fz);roar.from=h;roar.at=t;roar.value=1.2;tribunes.ola.prete=0;tribunes.lancerOla?.();tribunes.ola.sens=1;tribunes.ola.angle=h-.9})
    ;[[Q.voix,.16,.94],[2.48,.20,1.10],[2.64,.22,.86],[2.76,.24,1.18],[2.85,.26,.98],[2.92,.28,1.06],[2.98,.28,.90]].forEach(([t9,v,h],i)=>{S.une('r'+i,t9,()=>siffler(v,h));S.une('rr'+i,t9+.19,()=>siffler2(v,h))})
    S.une('tait',Q.tait+.10,()=>S.son9?.taire(.10));S.une('passe',Q.passe-.02,()=>{S.son9?.rendre();boum(50,.62,.9);boum(100,.28,.4);foley(1500,300,.4,.34);cheer(1.8);rumeur.jouer?.('hourra',{gain:.6,vitesse:.96,plat:true});R9.secoue(.8);tribunes.ola.prete=0;tribunes.lancerOla?.()});for(let i=0;i<6;i++){S.une('f'+i,Q.passe+.06+i*.13,()=>siffler(.18,.9+.06*i));S.une('ff'+i,Q.passe+.22+i*.13,()=>siffler2(.18,.9+.06*i))}
    S.une('leve',3.72,()=>foley(900,300,.4,.14));S.une('leve2',4.30,()=>cheer(1.5));S.une('poing',5.02,()=>{boum(88,.20,.3);foley(1500,500,.10,.24)});S.une('merci',5.30,()=>cheer(1.3))
    petales19.pluie?.(p,S,X>=Q.ciel?3.0+1.25*(X-Q.ciel):undefined)}
  },
  vue:(()=>{
   const haut=(S,f,y,e)=>[f-2*cos(e),y+2*sin(e)]
   const P=[
    [Q.large,(u,X)=>{const [s,f,y,as,af,ay,o]=piste([[0,1.04,1.42,.44,.14,.68,.05,28],[Q.leve,1.00,1.46,.40,.16,.64,.08,28],[.78,.40,1.68,.93,.06,.20,1.02,34],[Q.large,.32,1.62,.98,.04,.20,1.05,34]],X),h=camera.aspect<1?1-etape(Q.leve,.78,X):0;return {de:[s,f,y],a:[as+.17*h,af-.06*h,ay],large:mix(.62,.34,h),f:o}}],
    [Q.epaule,(u,X)=>{const [s,y,ay]=piste([[Q.large,2.5,.40,1.50],[Q.epaule,1.6,.48,1.42]],X);return {de:[s,mix(9.3,8.6,ease(u)),y],a:[-.15,0,ay],large:0,f:33}}],
    [Q.ciel,(u,X,p,S)=>S.q?{de:[mix(1.16,1.04,u),mix(-2.30,-2.10,ease(u)),mix(.98,.86,u)],a:[mix(-.30,-.52,u),9,mix(.92,.74,u)+(ailee(S.q)?mix(.62,.34,u):0)],large:.30,f:mix(26,24,u)}:{de:[mix(-1.30,-.95,ease(u)),mix(-1.45,-1.80,ease(u)),mix(2.50,2.66,u)],a:[mix(3.9,3.35,u),-6.8,mix(3.70,3.82,u)],large:.10,f:mix(34,30,ease(u))}],
    [Q.front,(u,X,p,S)=>{const de=[mix(.16,.30,u),mix(3.56,3.40,u),mix(.27,.33,u)];if(!S.q){const [ay,o]=piste([[Q.ciel,1.10,46],[Q.passe,1.45,50],[4.0,1.62,50],[Q.front,1.58,48]],X);return {de,a:[0,.2,ay],large:.30,f:o}}
     const [e,o,as]=piste([[Q.ciel,.36,48,0],[3.34,1.20,54,.06],[3.46,1.30,56,.07],[3.62,1.16,55,.06],[3.80,.62,52,.03],[Q.pose,.17,46,0],[Q.front,.15,43,0]],X),[f,y]=haut(S,de[1],de[2],e);return {de,a:[as,f,y],large:.30,f:o}}],
    [Q.T,(u,X,p,S)=>{const [s,f,y,as,af,ay,o]=S.q?piste([[Q.front,2.46,1.14,.90,.06,.74,.92,35],[Q.tourne[0],2.38,1.06,.88,.04,.72,.92,34],[Q.tourne[1]+.04,.80,3.36,.84,.30,.40,1.00,41],[Q.T,.60,3.16,.86,.30,.40,.97,39]],X):piste([[Q.front,2.2,4.2,.40,.1,0,1.52,42],[4.9,1.7,4.4,.46,.15,0,1.50,41],[5.44,.95,4.5,.70,.42,0,1.26,38],[Q.T,.70,4.3,.74,.42,0,1.26,38]],X);return {de:[s,f,y],a:[as,af,ay],large:.34,f:o}}]]
   const v=R9.vues(...P)
   return (p,S,X,U)=>{
    if(perche(S)&&X>=Q.pose)poser9(p,S)
    const o=S19.hausser(v(p,S,X,U)),q=R9.cadrer(S,o),x=X-Q.passe;camera.position.set(...q.p);S.regard=clamp(angleDiff(atan2(S.x-q.p[0],S.z-q.p[2]),S.h),-.5,.5)
    const seul=etape(Q.large-.1,Q.large+.3,X)*(1-etape(Q.voix+.10,2.90,X)),tendre=S.q?etape(Q.front-.05,Q.touche,X)*(1-etape(Q.tourne[0]+.05,Q.tourne[1]+.05,X)):0,eclat=x>-.1?Math.exp(-abs(x)*4):0,bas=X<Q.large?.30*(1-seul):0
    const dos9=X>=Q.epaule&&X<Q.ciel;R9.lune(.84*seul+bas+.46*tendre,(1-.66*seul-1.2*bas)*(1-.83*tendre)*(1+.14*eclat)*(dos9?S.q?.74:mix(.62,1.08,etape(2.40,2.95,X)):1))
    if(dos9&&S.q){const [s,f,y]=chemin(S,X);R9.eclaire(p,S,0,0xffe0b0,1.4,s+.5,f-1.2,y+1.5,5)}
    else R9.eclaire(p,S,0,0xffd9a0,X<Q.large?.30:X<Q.front?.25*(1-seul):S.q?mix(.20,.52,tendre):.3,X<Q.front?.8:mix(.9,1.10,tendre),X<Q.front?1.5:mix(2.6,1.85,tendre),X<Q.front?1.4:mix(1.9,.62,tendre),X<Q.front?3:4.5)
    R9.eclaire(p,S,1,0xffb978,X<Q.large?3.4:dos9?.30:1.8+3.6*tendre+2.2*seul,-1.2,-1.5,2.2,6)
    S.flou19=X<Q.large?1:X<Q.epaule?.12:X<Q.ciel?0:X<Q.front?.30:mix(1,.52,S.q?etape(Q.tourne[0],Q.tourne[1]+.2,X):etape(Q.front,Q.front+.4,X));S.large19=5;S.point19=X<Q.leve?R9.la(S,.28,.60,.05):null;S.rais19=X<Q.large?.7:.95;S.brume19=.14
    return o}
  })(),
  fin(p,S){S19.fermer(p,S);p.ecu=S.ecu0;if(D19.objets)D19.objets.piste.visible=false;petales19.pluie?.(p,S);const q=S.q;if(q){quitter(S);q.g.rotation.order='XYZ';q.g.rotation.set(0,q.h,0);if(q.bete){q.bete.incline=0;q.bete.face=false;q.bete.veut.vol=0;q.bete.veut.joie=0}q.y=level(q.x,q.z);q.g.position.y=q.y}}
 },'Tu siffles. Rien. Puis ton compagnon accourt, bondit par-dessus tout, et te retrouve.')
}
//@@ regards-ville.js
'use strict'
const regardsVille17={pas:0.2,x0:-62,z0:17,nx:620,nz:400,ville:'AP8Z4sAA/wJqAgASAQD/AmoBAQEA/wJpAQEBAP8CaQEBAQD/AlUDABMBAQEA/wJUAwD/AfaAAAiAAP8CYoAACIAA/wJigAAIgAD/CaWAAAqAAP8CYIAACoAA/wJggAAKgAD/AmCAAAqAAP8EzJgYAAgYmAD/AmC4GAAIGLgA/wJgmBgACBiYAP8CX4AADIAA/wJegAAMgAD/Al6AAAyAAP8CXoAADIAA/wJegAAMgAAn/wD/AjaAAAyAACT/gAD/Amr/gAD/Amr/gAD/Amr/gAD/Amr/gAD/Amr/gAAU/wD/Ah////+AAA6A////ACD/gAD/Amr/gAD/AlscHBwMAAv/gAD/AlocHDY0fHx4GAAI/4AAHvAA/wI6GBw+On58fHx8HBwABv+AABz4AP8CPBg8fn7+/vz+fj48HAAF/4AAGvAA/wI9EDw8fv7+/Pz2/n42HAAF/4AAGOAA/wIV4AAg4AAIHDx+fvb+//z25n42HAAF/4AA/wIu4AAg4AAIPD4+fv7////+/n48HAAF/4AA/wJYPDQ+fv7+//7+/HwcAP8CYDw8Pn7+/P7+/n48GAAYYwMA/wJGGDw8fHz8/v4AHQEA/wJHGDx8/wAa+IAABAEBAP8CGzg4AB44OAAl8AAIAQD/Ahw4EAAcEDgAI2AACwEBAP8B+QMAIyBwMAAWMHAgAAv//wAkAQEA/wH5BwcAI3AwABYwcAAzAQEA/wH3AwcHBwAk/wBKAQEA/wH3AwMDAwAH+PgAG/8AMPj4AAwMDAwACgEBAP8B9RwAAQEAYwwOHhoeDgAJAQEA/wH1PAABAQBP/wAQDg4eAAQeDgAKAQEA/wHzPDwBAQBP/wAPDA4eAAY+AAoBAQD/AfM0PAEAJ/8AOAwaAAgYAAoDAwD/AfE0Px8BACf/ADgMHgAIHgwACQcDAP8B8RwfDwcDACb/ADgMPgAIHgwA/wH9DwcHAwAm/wA5PAAIHgwA/wH/wwAl4ICAABSAgOAAIz4ABh4eDAD/AiQgcDAAFjBwIAAiDj4ABB4eHgD/AiUgcDAAFjBwIAAiDA4eHg4MDAwA/wIYHABMDA4ODAD/AhoIHAgABAEBAQAmAQD/AjfAgAACCBwIAAUBAQEAJAEBAQEA/wIwMDAwYGDg4GBwODwwAAUBAQEAJQEBAQB7IGBgYGAgAP8BrxAwPzFx8fFxPz84EACoIGBgYEDAwEBgYCAA/wGtEDA/MXHR8XExPzgQAAcPDw4AnCBgYEBAwMDAwMDAQGBgIAD/AasQMDwtYcHhYTExOBAABQMPDw8PDgCaIGBAwMDAgICAgIDAwMBAYGAA/wGqEDA8LWHB4WE9PTgQAAUDDw8PDw4AmmBgwICAgAAFgIDAwMBgIAD/AakQMDwtYcPhYT09OBAABgwODw4MAJkgYEDAgAAJgIDAQAD/AakCHz88LWPD42E9PTgQAAcMDwwAmiBgwIAAC4DAAP8BqQIOHz8/LWPD42E9PTgQAAgHACgQGBgQEBgYAGxgQMCAAP8Bq+AACg4PHz0/L2HD4WExMTgQAAgHACYYEDA4MDAwMDgQGABpIGDAgAD/AazgYGAgIAAGDg8fPz8vYcHhYTExOBAALRA4ODAwICAgMCAwMDgQAGcgYEDAgAAFAx8DAP8BpPhwcCAgAAYGDh8/Py1hweFhPT04EAAsEDAwMCAwMCAhMSMzIDAwADUBAQEBAC4gYMCAAAb//v8A/wGk2HBwICAABwYWNjwtY8HhYT09OBAAKxg4MDAwICAjY2FjYyMxMDgANQEBADFgQMCAAAX//v8A/wGkwGBgICAACBAwPC1jweFhPT04EAAqEDgwICEhIWNjY2NjY2MjMDAABGBgACgBAQA6wIAABQMfAP8BpcBgYCAgAAgQMDwtY8PhYTExOBAAKjgwMTMzI2NjY2NnZ2NjMzAABBD//xAAY8CAgAD/AavwYGAgIAAIEDA/MXPT8XExPzgQACo4MCMjIyNjY2NjZ2djYzMwAAOAwGBgACkBADvAgAD/AavwYGAgIAAIEDA/MXHx8XE/PzgQACowMDEzJydjY2NhZ/9hcDMDg88AA4AAQgIBDw8AIMCAAP8Bq8BgYCAgAAgwMDBgYODgYHAwODAAJwcHBx8/MCM3N2djY2FwczOz0wAGwAAqAQEAFAEAJcCAgIAA/wGpwGBgICAADwMACkBgQAAeBwcPDz8yOTc3MjAwMLD/ADUBADpgwMAA/wGqwGBgICAAGRBw/3AQAB0HBw8PBwIYODAxudoADYoAZCBgYAD/AavYcHAgIAAaQGBAAB4HBwcHBwABAYHR3wAQAQApAQD/AefgYGAgIAA8AwcHgdHfABMBAE8ICAgA/wHAICAAIMDAABuAgMrfABaRAEwEDAgImBgIAP8BwT8gABoBAAHfAALgwAAZgMAAGgEASQQMDEjYmLCYmBgYAP8BwT8gABUBAdEABfj4ABnA4AAaAQBIBAxI2NiwsKCwsLCYEBAA/wG3ICAACD84ABABAdEACMD4ABmA4AAanwBIBEzYsLBgYGBgYLCwkBAA/wG4ICAgAAg/OAAKAwAC3wAM/wAawMAAYQQETNiwYMDAwMDAYOCwEAD/AbogICAACC8/GAAEAwMD3wAP//AAGYDPAGEETNjwYMDAgICAwMBgsBAQAP8BuyAgIAAIOCAgAwPfABPQABreABqAAEUEBEzYsGDAgP//gIDAYLCwEAD/Ab0gICAACP8AMdAAYAQEWPCgwIAB//8BgMBAYLAA/wHAICAgAB7QABnAAGEETNiwYIAAAf//AAGAwMAA/wHEICAgABzwABrwABqLAAhAAAFAQAAlQAACwAAQBAxY8GDAgAACgMAA/wHIICAgADXgABsBAAf/AANAQAAiQP8AA8ABAAIBAAsEDFjw4ODAgIDAAP8ByyAAG/gAGYAAGwEABkAABl9fACBAAAXAAAEBAQEACgQEXPjw4ODAAP8B6fgYABneABqRAAbAAAjfWBAAHEAAB8DdAQEBAwAJBAwYWPAA/wHr+DgAGcQAGwEABEAADF8AAhwcABZAAAr/AQEDAQAIBAQMAP8B7tAAGYAAGwEABMAADkccHAAVQAAM/wEBAP8B+sMAGQHgABqLAANAABFfQQEAAQEBAQEADt8ADf8AAQMA/wH5wwAawAAe3wATX0MDAQEBAQALAV8AD7+zAP8B+sMAGYAAHUAAFltDAwMBAAtfAP8CDMMAGsMAGoABXwAYX0MAAQEBAAhZAP8CDcMAGsMAG0EAG99BAQAHQQD/Ag/DABmAABrAWQAeQAAFAd8A/wIPwwAa4wAWwMAAAUEAJd8A/wIQwQAawwATwMAABFkAH/8ABF8A/wISwAAZgAD/AlHAAP8Ca8AA/wJt4AAYgAD/AlLgAP8Cav/AAP8CasHAAP8CauEA/wJr4QD/AmvBAP8Ca8AAvUDAYEBAYGMAMkDgYEBgY2MA/wFuwAC9QEBgQEBgYwAyQGBgQGBjYwD/AixAQGBAQGBgADJAYGBAQGBgAP8BbcEAGoAAo0BAYEBAYGAAMkBgYEBAYGAA/wFtwQAagwCjQEBgQEBgYAAyQGBgQEBgYAD/AW3AABkY0wB0EP//////ACdgYEBAYEBAYGBATwAuYEBAYGBAQGBgQAD/AWzBQAAXATkAdf//ACtwcHBgYGBgYHBQXwAucFBgYGBgYGBwUAD/AWxgYGBgABUBWQB2/wArEJAwIGCg4CAwEJgALhEQICBgYCAgMBEA/wFsYGBAYAAWgAB2//8ABP//////////AB758fHh4eDh4PDw+QAu8PDg4ODg4ODw8AD/AWvAQEBgYAAWwAB84MDBw8PD48PDw9H4+MDAwPDw4MDAwMDgwIACAgKCggKCgIGBgYGBgYGBgYGBgQEBgYEAAgODgMDg4NjAwPDw8MDA2ODBwcHB4eHBwcHA4MAAAwICAgICAgIAFcDg4MDAwPDw8MDAwODBw8PD4+PDw8PgAP8BTsBAQGBgABbQAHkcAAOAAAgQOBgADwMAA4CAgICAgICAgICAgICAgAADAwMDAwMAAmBwYGBgYGBgYHBgAEAQMAD/AU7wQEBgAJEYAAKAgAAYAwcHBwAVAwICAwACYHBgYGBgYGBgcGAAQTAA/wFN8HBAQGAAFsAAehgAAcDAABkHBwQHABUDAwMDAAIgICAgICAgICAgIAD/AY/wQEBAYAAWwAB6GAABwAAaAwcHBwAWAwAEICAgICAgICAgICAA/wGP8EBAYGAAkR+AABwDAwD/AbbAQEBgYACRj4AA/wHT/+BAQGAAkgcA/wHU8GBgQGAAkh8A/wHU4EBgYGAAFcAAfD8A/wHU4AAZwAB8fAD/AdKAwMAAFIDA4ODggAB8ZAD/AdHAgAAWgMAAgGUA/wHRwIAAFoDAAIB/AP8B0cCAABaAwACAfwD/AdHAgAAWgMAAgGUA/wHRwIAAFoDAAIBkAEFAADZAAP8BWMCAABaAwACAfAAY8PAAJRD//xAANBD//xAA/wFWwIAAFoDAAIA/ABcQ//8QACQQ//8QADQQ//8QAP8BVsCAABaAwACAHwAYYGAACQEBABxAADZAAP8BWMCAABaAwACAODgYACEBAQD/AazAgAAWgMAAgRgYAP8Bz8CAABaAwAD/AlLAgAAWgMAAhUBAQEBgICAgICAwOAD/AcHAgAAWgMAAhUB/YWFhISAvPzAwOAD/AcHAgAAWgMAAhUBhQWFhISEgMCw8OABHYMCAAP8Bd8CAABaAwACFQEFBYWEhISAgLDw4AB0CAgAEBwcABAIAFwEAAQQIGDBgAA0BAQD/AWrAgAAWgMAAgOAABEB/RWEhISEgICAwOAAdAwMDAwMDBwcDAwMDAwAYBgQA/wFwHx84MDA4Hx+PgODg4MCAABaAwODg4ICDAwMBMTEBAQEAc+AABEBNQWEhISEgICAwMAAdAwMAA0BwcAAEAwIABwEPDw8AKwEAAgEA/wFJAQEBAQAKwMAAIMPDAgMDAAgHBAcAbcAABER/RWEhISEgICAwOAAcHh8fHg4efv5+Hh4eHg8fAAYBAQ8HAC0BAQEA/wFJAQEBAAvAwAAgwMMCAwMACAcHBwBtwwAEQEFBYSEhISAgIDA4ABweHxoACR4LHwAGAQABDwcALQcHAQMBAP8BRv8AAQEALwMDAwB54wAEQEFBYSEhISAgIDA4ABwfHwAMHwAGAQABBwAvBwABAwMDAG0IGB8QEDAwICBgYEBw+PDg4AAx4OBwODAALUDfAFxgYAAE/8AAPsAAbcMABEBBQWEhISEgICAwOAAcHwAUAQABBwAvBwACAwMAbQgYHxAQMDAgIGBgQHD48ODgADHg4HAwMAAuAV8AWWDg//8AA//gwAA9wOD//wBrwwAEQH9FYyEhISAgIDA4ADADAzg/AC8HAAIBAwcGBAwICBgYEABkCBgfEBAwMCAgYGBAcPjw4OwAMezgcDgwAC8BWQBXYOT////4///wAD/A4P//7/8AaeMABEBNQWMjISEgICAwOAAwAwM4fwAvh4DAQEdnJiwsOBgYGBAAZAgYHx8fPz8/P39/X3//////ADHs4HA4MAAxQd8AVf///+Dw8MDw8ABBwODg4PgAaOMABEB/RWEhISEgICAwOAAxATA/AC8HAAIDAwMAbAgYGBAQPz8/P39/X3///ubsADHs4HA4MAAyQd8AVf/w8ODAwICAAEPA4ODw8ABmwwAEQGFBQWEhISAwIDA4ADEBAAEHAC8HAAEBAwMAbQgYGBAQMDAgIGBgQHD48ODsADHs4HA4MAArYAABYGAABV8AVP/wwEDAwICAAETA4ODg+P8AZOMABEB/YWFhISEgPzAwMAATAQEAHAEAAQ8HAC0HBwEDAwBuCBgYEBAwMCAgYGBAcPjw4OwAMezgcDgwACtgAANgYABW3//AwMDAwIAASMDg4ODvAGPhAARAf2BgYCAgLz8wPDgAMQEBDwcALQUFAQEAezA4cODsADHs4HA4MAAxYGAAUv/52ICAgICAgABLwODg//8AYcBAYGBgQEFAQGAgICAgODwQADEBAQ8PDwArAQEAfjA4cODsADHs4HA4MAAqfwAI4GoAT/v7+LgAAYCAgABPwPDw4X8AX8hYUHBgAAEBAAcIHAA0Dw8PBwCqMDhw4OAAMeDgcDgwACljAFj/+/uJ09CAAFAICAjg4AACP38AXeBAQGBgAAEBAQAGCBwAQgMGBAgYAA8BAIgDAwMzO3Pg4AAx4OBwODAAKAN7AFb/+/u5gwMB4OAAUQgIDAAEAT8AXOBAQGBgAAocAEYQMGDAAJUDAwIyO3Pg4AAx4OBwODAAKAMAV/u7m4MBAwAB4ODAADYBABsMHx8ABAEAW8BAQGBgAFWAAJQDAwIyO3Pg4AAx4OBwODAAJwNjAFeJgwMABcDAAApAACwBAA1AAA0fHwBg8EBAYGAAJgEAEQEAsQMDAzM7c+DgADHg4HA4MAAnA38AVwMBAQAQEP//EBAQEAAmAQAMEP//EABu8EBAYGAAJgEHABABALQwOHDg4AAx4OBwODAAJ2MAaxD//zAwMDAQEBAQEAAjgAAKEP//EAAIQABl8EBAYGAAJgENAA8EDQCaEREBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQExOXHh4QAx4eFxOTEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBHRx/AGxAAAEwPz8/ODAwMDAQEBAQEAAdQP//wIAACUAACEBAQABk8EBAYGAAJgEZABAZAJkQ//8BAQEBAQEBAQEBAQEBAQEBAQEBAAnh//////////////////////////////Dw8PDw/////////////////////////////+HhcTkxAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAR18AG8wPz8/Pz8/Pz8wMDAwMBAQABgBAQFAf//AwMDAgAAOQH9/YEBAAGLgQEBgYAAmERAAEBEAmRD//wAHAQEBAQEBAQAO4MCAgIKCgoKCn7+/gICAgODg4MCAgICAsLCwgICAgMDw+PiAgICAgIKCgoKCgoKAgMDg4HA4MAAVAwAOAQFnAG4QMDAwNDY/Pz8/Pz8/Pz8wABkBAUFBQV9fX9/AwMCAAAtAYGFnY0FAQABhyFhQcGAAJiEAESEAmhERAAgBAQEBAQEADuDAgAANYGDgwICAAAeAgMDweHgADYDA4OBwODAAFAIHAA4BbwBZQEAAFRAQEBAwMDAwOj8/Pz8/LAgAGAEBQWBAQEFTX19Q0MDAwIAACGBgYUdHeXlAQEAAA0BAAFrIWHBwYAACBwcHACFhABFhQACZAQEBAAYBAQEBAQEBAA7gwIAADWBg4MCAgAAHgIDA4GBgAA2AwODgcDgwABQCBwAOAX8AWUBgcAAYEBAQEBAwMDAwMDwAAQEBABUBAQFBYEBBQUFBQVBQX9/AwMDAAAUgIGFhYUdHW0FBQEAAAXBgQABa4EBg4OAAAQMHBAcDACDAABLAAJkBAQAIAQEBAQEBAB5gYODAgIAAB4CAwOBgYAAnCA8PCAANGQBaYHA/PwAcEBAQEBAwAQAXAQEhYGFBQUFBQUFBQUFfX1/f///AAAIgICAhIWFhY0NDQ0FAf39zQwBa8ODg4OAAAQMHBAcDACCBABEBgQCZAQEALGBg///w4MDAwMDAwMDg8P//YGgICAwfHwAiDw8PDwANfwBaYHAwMAA6AQEhf2FhYWFhQUFBQ0NDQVNff398PAABID8wISEhIWNjQ0NDQXFwd38AWsBAQMDAAAIHBwcAIQEAEgEAmQEBAQArYGD//8DAwMDAwMDAwMDA//9gaAgIDB8fACIPDw8PAGdgYDAwAD0gPzEhISFhYWFjQ0NDQUFAQH8cPDw4PzAgISEhIWNjY0NDX31/b2cAWcFAQMDAADkBAJkBAQEAK2Bg4MCAgAAHgIDAwGBgACcIDw8IAAx/AFogMDAAPSAgICAgISEhIWFjY2NDQUFgf38AAjwwMCAgICAhISEhY2NDQ199f2MAWcNAQMDAAB8BAQCyAQEAZwICAAWAAGFgMDAAPjgwLDwgICAgISEjI2NhYUBgfwADMDAwMCAgICAgISEhY2NjQ2N/cWAAWMNAQMDAAB8BAQCyAQEAZwIPAAQg//8gAARnAFowMAA/MDg8PCAgICAgISEhISFhYWB/AAQwMDAwMCAgICAhISEhY2NjQHAwAFjDQEDAwADTAQEAbSD//yAABGAAWTAwAEM4MDgwICAgICAhISF/fz8ABjAwMDAgICAgISEhIWFgQAABMDAAV/NgYODgANMBAQBugAAFYABaMCAARjg4ODAgICAgMD8/AAgQMDAwMCAgICAhISBgAAIgMABXw0BAwMAA0wEBAHRgAFkwAEoYMDgwKCAgMCAACjAwMDAgIDAwICAgAAQwAFbDQEDAwAAjgICAABMBgIAAlwEBADkDAwA5fwBYMDAATTg4ODA8PDwYAAkQMDAwPCA/PyAABTAwAFXDQEDAwAAkgIDBABKBgACYAQEAOQMDACwCAgAMYH8AVTAwAFEwODw8PAALMDw8PDAgAAcwMABUw0BAwMAAJgEAEQEBAJkBAQEAOAEBACwCAgAOYWEAUjAwAGMwMDAwIAAIMDAAU8VAQMDAANMBAQEAOAEBACwPDwAOAQFgYABPMDAAZjAwAAowMABS9GBg4OAAJgEAEQEAmgEBADkBAQArDx8fDwANAQEAAmB//wBLMDAAWwEAGDAwAFHEQEDAwAAmAQARAQCaAQEAOQEBACsPHx8PAA0BAQAEAWH/AEgwMABbAQEBABgwMABQwEBAwMAAJgEAEQEAmgEBADkBAQAsDw8ADgEBAAYBYX8ARGAwMABdAQEBABgwMGAATsBAQMDAAB8BAQAFAQEAEAEAmgEBADkBAQAsAgIADgEBAAgBYX8AQGZgIDAAXwEBAQAYMDBjYwBM8EBAwMAAHuDAgAAFAQEAEAEAmgEBADkBAQAsAgIADgEBAAtgYAA8QGZvLjgcHAgMDABcAQEAGTMjY2NAAErwQEDAwAAe4MCAAAUBAQAQAQCaAQEBADgBAQA8AQEADWBgADlAQH8/ODgYGBgYHAwAaxwABzh8UDEzM3NgQAACMABG8GBg4OAAJgEAEQEAmgEBAQA4AQEAPAEBAEhAfH8wMBgQEBgYGBwMAGocDAADID4/P39/QDAwf3AAARAwMCEhZ+ffAEHwQEDAwADTEREADAEBACsBAQA8AQEASGN/PzAQEBAQEBAYGBwMAGkcHAABID8/PzExcWBAAAEwPwACGDAhISEn5+MAQfBAQMDAANIQ//8ADAEBAQAqAQEALQMADgEBAEh7ejAQMDAwMDAYGBgYDABpHBw4PyIgICEhYWBAAAUQODkhISNj4/8AQMBAQMDAANIQ//8AOQEBACwCBwAOAQEASHszMDAwMDAwMDAQEBgMAAEHBgBmGHB4PzAgICEjI2BgQAAFGDghISEj49MAQMFAQMDAAP8BDgEBACwCBwAOAQEASHszEDAwMDM/MDAYGBgMCAcOAGYYGDAwMCAhISMjYWBAAAUYODkhISFj4/8AP8BAQMDAAP8BDgEBACsIDw8IAA0BAQBIODAQMDAwMz8wMBAQGAwMDw8BAGYYEDAwICEhISMjYGBAAAUYOCEhIaPj0wA/8ODg4OAA4P8ALQEBACsPDw8PAA0BAQBIODAQMDAwMDAwMBgYGAwAAQcAaBgYMDAwICEhIyNhYEAABRg4ISEgI+PjAD/gQEDAwADg/wAtAQEAKw8PDw8ADQEBAEg4GBAQMDAwMDAQEBgYDAABBwBoGBgQMDAgICAjIyFgQAAGODghISHz+/8APsAADRQA/wEEAQEAKwgPDwgADQEBAEcwMBgYEBAQMDAQEBAYGAgAaxgQMDAwICAhIyNgYEAABRg4ISEgu/v4AD7QAA08PAD/AQMBAQAsAg4ACRAwMDAwEQEARzAAAhgYEBAQEBAYGBwMAGwYGBAwMCAgISMjIWBAAAUYODAhITH56P8APfAADTw8AP8BAwEBACwODwAJEDA/PzARAQBHMAACCBgYEBAQEBgYCABuGBAwMCAhISEjI2BgQAAFGDAwMDCwwP8AAnVgADnwAA08PAD/AQMBAQA3EDA/PzARAQBGMDAABBgYGBgYGABwGBgwMDAhISEjI2FgQAAFGDAwAAOA+Pj/f2AAOfAABGB/fyAgICAgPzw8AP8BAwEBADcQMD8/MBEBAEYwAHsYGBAwMCAgICEhIX9/AAzA8P9/YAA58AAEQH9/Y2MgICA/OTgAHgMADAIA1wEBADcQMD8/MBEBAEYwAHwYEDAwMCAgITEwf29AAAvA4OD/f2AAOPAABEB4fGNjYGBhMDAwAB4DAwAJDwMA2AEBADcQMD8/MBEBAEUwAH0QGDAwMCAgICAgIAAO4PD/f2AAOPAABEBgeEBDYGBhMDA4AB8DDw4ODg4ODg4ODwMA2AEBADcQMD8/MBEBAEQwMAB+GHAwPyAgICAAEMDw+P8AOfAABEB4fEBDQUBgcDAwAB8DAwAHAQMCANgBAQA3EDA/PzARGQBEMAB/GHgwMCABAQAS+P8AOuAABEBofEFBQUFBcDA4AB8CAwMBAAQDAwMA2QEBADcQMD8/MBE5AEMgMAB/EBgQAAIBAQASwAA7+DgAA0B4fUHBQUBBcHAwACACBwcBAQEDBwcCANkBAQA3EDA/PzARPQBCYDAwAJXA4MAAPPs4AANAeHlBwcFAQXBwMAAhBgcHhwMHBwIA2gEBADcQMD8/MBE5AEInMACVwODgAD3DAARAaHxBwcFAQXBwMAAiBgeHBwcAMwEAqAEBADcQMD8/MBEZAEFvPzAAlcCAAD7DAARAeHxAwUFAQHBwMAAjBo8PADQBAQCnAQEANxAwPz8wEQEAQGd/NgAFDBwcHADNwwAEQHh8QUFBQWFwMDgAJMwIADUBAgIApQEBADcQMD8/MBEBAAFxeQAGGQkBAQEBAQERPSUABzU9PQAhQ38/MAADGBw8NDQcCADM4wAEQHh8QUFBQGFwMDAAJEgIADcHBQEAowEBADcQMD8/MBEBAAJpfQAEPRkAAQEBAAEBAQEBOTwlNQADeX09HQkBACIwAAQcPgACfnQcAINAAAkPAD7DAARAYHxBQWFgYTA8PAAMAQAXWBgAOAUPAwCiAQEANxAwPz8wEQEAAxw8NDQ8PAAKODw8PHx4AAUBACUcHAAGfACBEP//EAAHDx8APsMABEB4fGBhYWBhMDw8AAwBAQAWeBgAOQsPHiQAoAEBADcQMD8/MBEBAAMYPDw8HAANGBgQACoYHDwACHgAgBD//xAACD8APsMABEB/f2BgISAgPzE4AAgBAQADAQEAFTAQADscPDgAcf8ALQEBADcQMDAwMBEBAAUICAA7GDw+AAh8PACBQAAJKHgAPcEAA0Bgf38gICAgID8wMAAIAQEAAwEBABUwMAA8OD8QAHD/AC0BAQA8AQEACfDwABTw8AAhHDYACjwYAIpgcAAO4eHh4eHB4fH9/cPAwLCw8ODA4OAAG+AAARD//xAAEwEBAAMBAQAEAQEADjAwAD4QGACdAQEARhD//xAAEhD//xAAIBw+AAo8GACKeHA4ABIQ8P98HQEAB0DgABvAAAEQ//8QABMBAQABAQABAQEAFDAwAD8IDACcAQEAR2BgABRgYAAhGBx+AAg8PBgAiiAAATh/ABJAYAAN8PDw8ODg4ODg4GDgwMDAwMDAwMDB4eCAgICAAANAABUBAQABAQEBABQgIABBBgIAmgEBAIEYfAAINDwQAI0fvwAI8AArUP/wEAAdAQEBAQBZAwEAmQEBAHKAgICAAA14AAY8PBwAjg/z8PDw8PDw8PDwACtAYGAAHgEBAPYBAQBygMDAgAAOfH4AAj48GBgAkICAgICAgICAgIAA/wFEAQEAcsDAwMAADhw8NDYcHAD/AeABAQBywICAwAAPHBwcGAD/AeEBAQBygAACgAD/AfQBAQD/AmoBAQD/AmoBAQD/AmoBAQD/AS+AAP8BOgEBAP8CPAIALQEBAP8BMYAA/wEKAwAtAQEA/wEzgAD/AQgDAC0BAQD/AjwDAC0BAQD/ATSAgAD/AQYDAC0DAwASAQD/Ain/AC0DAwASBwD/ASOAAP8BBf8ALQEBABIHAP8CKQMALQEBABIBAF+AAAKAAP8BBQEBAL8DAC0BAQBywICAwAD/AcYDAC0BAQBywMDAwAD/AcYDAC0BAQBygMDAgACmgICAgICAgICAgAD/ARYCAC0BAQBygICAgAClD/bw8PDw8PDw8PAAK0BgYAD/ARYBAQD/ARsfvwAI8AAB8LAAGcCAgICAgAAJUP/wEAD/ARUBAQBHYGAAFGBgALs4fwAL+HAACmBAAA3AwICAgIAACUFhYAAHQAD/AQ4BAQBGEP//EAASEP//EAC5MDgADPhwAAg4eP//EAAh4AABEP//EAD/AQ0BAQA8AQEACfDwABTw8ACwAQAJMAAO8MDA8PDAwMCA+Pjz84OHx4YGBgIAG+AAARD//xAA/wENAQEAPAEBANABAwAIOHgAPcEAA0AA/wEOAQEAPAEBAAMYHBwcGAAPEBgYGAC0AQEACT8APsMAMQEA4AEBADwBAQACGDw8JTU8GAAFAQADAQACYXx9PTw9PBAAAQEAAQEBACVAAIUBAwEAAgEABg8fAD7DADEBAOABAQA8AQEAARAZPQAEfWEAAQEBAQEBAQEZHXn5AAN/JT0YAQEBAQAeYH8/AAQQ//8QAIMBAwAHP39gAAEPAD7DAAMGBAAsAwDgAQEAPAEBODx9AAb9fAEBAQEBARk9fQAHPRgBAQAeQEBgcDAwAAMQ//8QAIUBAAUwMHBAQEAAPuMAAQICBwYDAgAcAQEADAMBAN8BAQA8ARkAP0BgMDAABEAAjTAwYEAAQMMAAwYEAB4BAQAMBwsA3wEBADkDAwABATkAQGBgMDAAkDAwYGAAQcMAMQcLAN8BAQA5Bx8AAQE9AEFgIDAAkDAgYABCwwAxDg4A3wEBADkHHwABATkAQmAwMACOMDBgAEPDADEPDwCx/wAtAQEAOQcfAAEBGQBDMDAAFoCAgICAAHMwMABE4wAxBAQAsf8ALQEBADkHHwABAQEARDAAFYCAgMDAwICAAHEwAEXjADIGAN8BAQA5Bx8AAQEBAEQwMAATgIDAwEBAwMCAgABvMDAARcAAMgMA3wEBADkHHwABAQEARTAAE4CAwEBAQEBAwICAgICAAGswAEbAADIBAN8BAQA5Bx8AAQEBAEUwMAALgICAgICAgIDwwEBAYHBwQMCAgMCAgABpMDAARvAAMgEA3wEBADkHHwABAQEARjAAC4CAgMDAwPDw8MBAYGBAQMDAwMDAwMCAgABnMABH8AD/ARIBAQA5Bx8AAQEBAEYwMAAJgICAwMBAwMDAwMBAQEBAQMDAwEBAQEDAgABmMDAAR/AA/wESAQEAOQcfAAEBAQBHMAAJgIDAQEBAwEDAgMBAQEBAQMDAwMDAQEDAgABmMABI4ABKAQEDBgQPDwcDAwEBALwBAQA5AwMAAQEBAEcwAAmAgMBAQMDAwMDAwAAE4ODg4MDQcEBAwIAAZCAwAEjAAE8CDwkBAL8BAQA8AQEARzAwAAiAgIDAQMDA4GAACPBgQGBwQEDAgABkMDAASMAA/wESAQEAPAEBAEgwAAiAgIDAwMBgYAAKYEBgcHBAwIAAThAQABQwAEnAAAMQHxgYGBgYGBgYGB8QAP8BAgEBADwBAQBIMDAAB4CAgPDAwGBgAArAQEBgQMCAgABNEDAAFCAwAEngAAQfDw8PDw8PDw8PHwD/AQMBAQA8AQEASCAwAAeAgIDwQMDAAAzAwMDAwICAAEwQMAAVMCAASeAA/wESAQEAPAEBAEhgMDAAB4CAwMDAwAAMgICAwICAAE0QMAAEEAAPIDBgAEnAACMBAQDtAQEAPAEBAEhgITEBAAeAwIDAwAAMwMDAwICAAEwQMAADMDAQAA8wIGAAScAABAMHBwcHBwcHBwcDAP8BAwEBADwBAQBIYmczAQAHgMDAwEAADMBAwPCAgIAAShAwAAMwMBAAEDBgYABJ8AADEB8cHBwcHBwcHB0fEAD/AQIBAQAuAwMAAgMAAgMDAAUBAQBIYmc3MQAGgIDAYEBAQAAK4MBAQHDAgICAAEgQMDAAAjAwEAAQMDBgYABJ/wD/ARIBAQAuAwMDBwcHBwMDAAUBAQAEBAwEAEFAY3MxAAaAgPBwQEDAAApAQEBAQMDAgIAAFgMDABIDAwAbEDAwAAMwEAARMHBgQABJ8AD/ARIBAQAuAwMHBwUHBwMDAAUBAQADDA4OHhwYDAA+QEB/PwAGgIDAcGBgwMAACMBAQEBAQEDAgIAAJQICAgIAHhAwAAMwEAASP39gQABJ8AD/ARIBAQAuAwMHBQQEBwMDAAUBAQACDA4eHj4+Pj4ODAA8QEBgAAeAgMBwQEDAwMDgAATAgMBAQEBAQEDAgIAAJQMDAwMAHRAwAAMwEAAUYEBAAEnwAOT/AC0BAQAuAwMHBAQEBwcDAAUBAQACBB4eP35+fj8eDgwAO0AACYCAwMBAQEDAwMBAQEBAwIDAwMDAwMDAwICAACUHBgYHABwQMAADMDAQABZAAEngAOT/AC0BAQAtAQMHBwQEBAcDAwEABAEBAAIOHj5+f396ex8ODgBFgICAwMDAwMDAwEBAQEBAwMDAwICAgICAgIAAJQcHBwcAGxAwAAM0MBAAYeAA/wESAQEALQEDBwUEBAQHBwMBAAQBAQABDB4ePn5/f356Pg4MAEaAgICAgMDAwEBAYGBAQPDw8ICAgICAgIAARRAABDAQAGL/AP8BEgEBAC0BAwcEBAQEBAcDAQAEAQEAAQweHj9+f39+fj4OAEiAgICAgIDAcHBAQEBA8ICAAAKAgABMMBAAY/AAAw8fANIDAwA5AQEALQEDBwUEBAUHBwMBAAQBAQABDB4ePn5+fn8+HgBOgMDAQEDAwMCAgIAATiAwEABk2BgAAg8FANIBAQA5AQEALQEDBwcEBAcHAwMBAAQBAQACDh4+Pn5+fx4OAE6AgIDAwICAgICAgABsQABI+BgAAg8HAG0BPyAAYgMDADkBAQAuAwMHBwcHBwcDAAUBAQACDA4ePj4+Hh4OADzDABOAgICAgICAgABt4ABI2RgAAg8DAG0BPyAAYgMDADkBAQAuAwMDBwcDAw8LAAUBAQAFEB4eCg4EADzTwwCGwPDwAEfDAAMPBQBtAT84AGIBAQA5AQEALgMDAAIEAAIDGwAFAQEABw4OBAA+48MAAQMDAgCAwPDg/wBHwwADDwcAHgEBAE0BPzgAYgMDADkBAQA8AQEASP/DgwMDAwB4gMDAAASA8PD/v78ARsMAAw8BAGsgAGYDAwA5AQEAPAEBAEn/w4MDAwIAeMDAwAACwP///7+/oABGwwADDwUAH2BgYGBgYGBgYGBgYGBgYGBgYGBgYWFjY2NjYWFgYGBgYGBgYGBgYGBgYGBgYGBgYGAAGQg4fzgIAGQBAQA5AQEAKgEAEQEBAAdAf29AAD/fw4MDAHrAwMCAz/8AAr+gAEfDAAMPBAAf4MDAwMDAwMDAwcHBwcHBwcHA//////7+/v7/////wMHBwcHBwcHBwMDAwMDAwMDA4AAZCDh/OAgAZAEBADkBAQAcAQEBAAsDAwEADwEBAAVAQAADQABA3+DAAGsBAQAOwMDAzwBMwwADDwUAH8CAgAAswcEBAQEBAQEBAQEBAQEADyAAZh8fADkBAQAbAQMDAwAKAwMDAwAPAQEAA0BAAAZAAED/wABpAQEBAQAGAQAIwN8ATcMAAw8fAB+AgI8ALIGBAQEBAQEBAQEBAQEBAHYfHwA5AQEAHAMDAwEACAMDAwMAB4AACAEBAAJA/wAHwABB/8AAaQEBAAgBAAVA4d8ATsMAJIAAAQ8ALYAACwEAdgEZADkDAwAcAwMDAwAHAQMHBwMABiD//yAABgEBQN8ACkAAQf/AAGgBAQAGAQABAQEAA4DD/wBPwAAmgQA5AQB2ARkAOQMDABwDBwcDAQAGAwMDAwMBAAUg//8gAAZBXwAMwABA/+DgwAAYQABcgMPTAFDAACaBADkBAHYBGQBXAwMDAwMABgMHBwMDAAeAAAYBWQAPQAA+oL//4ODAABUQ//8QAFqAw9MAUeAAJgEAOQEABxAQAG0BEQAcgAA6AwMHBwMABQEHBwcDAQAMAVkAEf9AAD2gpL//8ODAABQQ//8QAAIYGABVgOPDAFLgACYBADkBAAQBBwcPHh8fDAQGAwEBAGUBAQAbIP//IAA4AQMHBwcABQ0PDw8DAAxA3wATQAA+oL+/////gAAVQAABODg8PDgYAFOD4/8AUsAAJoEAOQEAAQEBAwIHBw8GHx8AawEBABsg//8gADkHDw8PAAUODw8PAAtAwABVoL//AAH//5gYABQ4OCxsZPz44ABRgMP/AFPhACYBADkBAHYHBwAcgAA7AQ8PDwAFDg4ODgAJQEMAXPv4+AAUODx0AAX8PDAATYDA3wBU4QBgAQB2BwcAWQ4ODg4ABA4ODgAIQEMAX//wABMweHwAB/w8OAAICAgAQcDA3wBVwQAmvQA5AQB2AQEAUAEBAQEBAQEBAQ8PDwUBAQEBBwcBAQEBAAMDQ/8AYcDAwAAQMHh8AAlsPDgABxgYGAgICAA94P8AVsEAJr8AOQEAdgEBAFABAQEBAQEBAQEBBwcHAQEBAQEBAQEBAQADAwBi//0AAf/AwAAOeGwACnQsOAAHGBkZGRgYCAgAOIDAwP0AV+EAJr8AOQEAdgMDAAIfEABmQgBn7+EADXhMAAp0LDgABjA4OzsZGRkYGAA3wMD/AAHA/QBW4QAmsAA5AQB2AwMAAh8QAGfvAGjZwQALeEwACnw8OAAGGB87MzMzOTgANsPj3wADwABXwQAg+PgABLAAOQEAdgEBAAIMAGhDAGn/8cAABPDgAAN4bAAKfDgABxgaGxsbGz84ADTDw9sAXeEAIHj4AASwADkBACIBAFMDAwACCABoAV8AatnBwAAC8PAAAzh4fAAJGAAICAgICBobHxgAJWDwYAAKw8PzAF/hACawADkBACEBAQBTAwMAAggAaQEAbOvA8PAABTh4+AAHOAANCAgIACUQcP9wEAAGONjD3wBhwEBgYGAAIr8AOQEAIAIDAFQBAQACCABoAQNfAG338AAGMPD4AAV8OAADAQEBACQBAQEACmAACPj4/wBiyFhQcGAAIr8AOQEAHwcDAFUDAwEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEDAG7/2MAABsD4/Hx0bDw4AAIBAQEBAQAjAQEBAQAQwP//AGToWFBwYAAfAQEgvQA5AQAeBwcBAFUDAwEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEDQwBv8PDAAAU4OCw8OBgAAwEBAQEBACIBAQEBAQAO8PD/AGbgQEBgYAAgIHBwADkBAB0GDwcAxAEBA18AcPjQAAU4OBgYAAUBAQEAJAEBAQANwPDwAGjAQEBgYAAhMDEAOQEAHR4eAMUBAQABQwBy/8EANAEADMDw/wBq8EBAYGAAIgEAOQEAHD8cEADIAV8AcsHgwAA9gMD/AGzwQEBgYAAiAQA5AQAbGD8IAHAEAFgBQAB04AA8wOD/AG3wQEBgYAAiAQA5AQAaBAwAzUAAc/0APMAAb8BAQGBgABYBAQEBAAgBADkBABoGAGwEAAwEAFMIHAD/ASDgQEBgYAAWAQEBAQAIAQA5AQAZAwC0BAAMBAAMDBxIAHFBAD7AAG7gQEBgYAAWAQEBAQAGgAABDwAtgAALAQAYAQEATwEAfwgAAd8AcAEBAQA8AQBuyFhQcGAAFgEBAQEABoCAjwAsgYEBAQEBAQEBAQEBAQEAZwMDAwMDABgEABIEAAcEAAwEAD5fAG8BAQEBADwBAQBt4EBgYGAAFgEBAQEABsCAgAAswcEBAQEBAQEBAQEBAQEAZwMCAgIDAwBKBAAMBAAGBAASBAAN3wBtwAABAQBAwABs4AAk4MDAwMDAwMDAwMDBwcHBwcHB4eTg4ODg4ODg4ODg4uDBwcHBwcHBwcDAwMDAwMDA4ABzAwMCAgIDAH9YAP8BHcAAJGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGAAcwIDAwMDADAEABIEAD1fALDAAP8BNAIATAQAEgQAJRgAEFlBAFpoGQQAQHmBAP8Bu18ADd9BAQBb+ZudAED94QD/AcffSwEAXf//5wBAn/8A/wIn////AED//wBrHwD/Ams/AP8CXf8ADXwAHUAA/wI///4ADGQAGxBw/3AQAP8CPQH+/gALZQAbEHD/cBAAAwEBAP8CRn8AHUAA/wJNfwD/AmtlAP8Ca2QA/wJrfAD/Ams/AP8Cax8A/wJrODgYADgBAB5AAP8CEhgYAFUQ//8QAP8CaBD//xAA/wIQICAgsOCAgICAgMCAgICAgMCAgICAgMCAgICAgMCAADxAAP8CETAwcAAbAQEBAQEBAQD/AmUBAAMBAQEA/wJD////AFYBBwcBAP8CESAAVwcHAD0BAP8B1DAwICAgAFIBAwMDAwMANgEBAQEBAQEBAQEBAQD/AiQBAwMDAwMA/wJmAQMDAwMDAP8CZgEDAwMCAwAlAQEBAQD/Aj0BAwMDAgMAJAEBAQEBAQD/AjwBAwMDAgMAJAEBAwEBAQD/AjwBAwMDAgMAJAEBAwEBAQD/AjwBAwMDAgMAJAEBAQEBAP8CPQEDAwMCAwAkAQEBAQD/Aj4BAwMDAgMALQEA/wI4AQMDAwIDACwBAQD/AjgDAwMDAgMALAEBAP8COAMDAwMCAwAsAQEA/wI4AwMDAwIDACsBAQEA/wI4AwMDAwIDACsBAQEA/wI4AwMDAwIDAQAqAQEBAP8COAMDAwMCAwEAKgEBAQD/AjgDAwMDAwMBACkBAQEBAP8CaAEBAQEA/wJoAQEBAQD/AmkBAQEA/wJpAQEBAP8CQGAgICAgICAgICAgICA4OCAgICAgICAgICBgAA8BAQEA/wJAYGBgYGBgYHBwYGBgYHh5YWFhYWFhYWFgYGAADwEBAQD/AgUBAYGAgICAgICAgICAgICAgIAADoCAgICAgICAgICAgICAgIAAC+AAGOAAAgEBAQALAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAP8B7wEBgQAsgAALwAAYwAABAQEBAQEACgEBAQEBAQEBAQEBAQEBAQEBAQEBAQEA/wHxAwEBAQAsAQEBAQAHgAAYgAABAQEBAQEBAAsBAQEBAQEBAQEBAQEBAQEABgYA/wHvAwEBAQAsAQEBAQAHgAAYgAABAQEBAQEBAQAHBAQEBAQEAQEBAQEBAAsGFgD/GEI='}
//@@ regards.js
'use strict'
const regards17={on:true,carte:null,pans:null,glisse:null,court:0}
{
 const O=regards17,D=regardsVille17,BAS=.9,ETAGE=.3
 const lettres='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
 const octets=s=>{const T9=new Uint8Array(128);for(let i=0;i<64;i++)T9[lettres.charCodeAt(i)]=i;const n=s.length,fin=s.endsWith('==')?2:s.endsWith('=')?1:0,B=new Uint8Array(n/4*3-fin);for(let i=0,j=0;i<n;i+=4){const v=T9[s.charCodeAt(i)]<<18|T9[s.charCodeAt(i+1)]<<12|T9[s.charCodeAt(i+2)&127]<<6|T9[s.charCodeAt(i+3)&127];if(j<B.length)B[j++]=v>>16;if(j<B.length)B[j++]=v>>8&255;if(j<B.length)B[j++]=v&255}return B}
 O.lire=()=>{
  const {nx,nz}=D,L=octets(D.ville),C=new Uint8Array(nx*nz);for(let i=0,c=0;i<L.length;){if(L[i])C[c++]=L[i++];else if(L[i+1]<255){c+=L[i+1];i+=2}else{c+=L[i+2]<<8|L[i+3];i+=4}}
  const B=new Uint8Array(nx*nz),vu=new Uint8Array(nx*nz),plein=c=>(C[c]&14)===14;for(let c0=0;c0<C.length;c0++){if(vu[c0]||!C[c0]||!plein(c0))continue;const F=[c0];vu[c0]=1;let x0=1e9,x1=-1,z0=1e9,z1=-1
   for(let i=0;i<F.length;i++){const c=F[i],x=c%nx,z=(c-x)/nx;x0=min(x0,x);x1=max(x1,x);z0=min(z0,z);z1=max(z1,z);for(let u=-1;u<2;u++)for(let v=-1;v<2;v++){const X=x+u,Z=z+v,q=Z*nx+X;if(X<0||Z<0||X>=nx||Z>=nz||vu[q]||!plein(q))continue;vu[q]=1;F.push(q)}}
   if(hypot(x1-x0+1,z1-z0+1)*D.pas>=.8)for(const c of F)B[c]=1}
  O.carte=C;O.pans=B}
 const pris=(x,z,y,B)=>{const i=floor((x-D.x0)/D.pas),k=floor((z-D.z0)/D.pas);if(i<0||k<0||i>=D.nx||k>=D.nz)return false;const c=k*D.nx+i;if(!(B?B[c]:O.carte[c]))return false;const h=floor((y-ground(x,z)-BAS)/ETAGE);return h>=0&&h<8&&(O.carte[c]>>h&1)===1}
 const dehors=()=>O.on&&outside&&roam.active&&!roomNow&&!pastime&&!(typeof pecheur==='object'&&pecheur.rentre?.())
 O.panneau=(h,p,want,tx,ty,tz)=>{
  if(!O.carte)O.lire();const u=cos(p),A=toTown(tx,tz),E=toTown(tx+sin(h)*u*want,tz+cos(h)*u*want),y0=a.floor+1.66+.62*high,y1=ty+want*sin(p),n=Math.ceil(want/.13)
  for(let i=4;i<=n;i++){const s=i/n;if(pris(mix(A.x,E.x,s),mix(A.z,E.z,s),mix(y0,y1,s),O.pans))return max(.8,want*s-.24)}
  return 99}
 O.libre=(...q)=>dehors()?O.panneau(...q):99
 {const avant=portee;portee=(h,p,want,tx,ty,tz,n,e)=>{const r=avant(h,p,want,tx,ty,tz,n,e);if(!dehors()){O.pan=false;return r}const q=O.panneau(h,p,want,tx,ty,tz);O.pan=q<r;return min(r,q)}}
 const vises=[[0,1.66,2],[0,2.02,1],[-.34,1.62,1],[.34,1.62,1],[0,1.2,1]]
 O.cache=(h,p,R9)=>{
  if(!O.carte)O.lire();const u=cos(p),ty=a.floor+1.217+.62*high,[X,Z]=cadre(a.x,a.z),E=toTown(X+sin(h)*u*R9,Z+cos(h)*u*R9),P=toTown(a.x,a.z),y1=ty+R9*sin(p),dx=E.x-P.x,dz=E.z-P.z,l=hypot(dx,dz)||1,n=Math.ceil(l/.15);let s9=0
  for(const [c,y,w] of vises){const x=P.x-dz/l*c,z=P.z+dx/l*c;for(let i=5;i<n;i++){const s=i/n;if(pris(mix(x,E.x,s),mix(z,E.z,s),mix(a.floor+y+.62*high,y1,s),null)){s9+=w;break}}}
  return s9}
 let repos=0,X0=0,Z0=0,lacet=0,juge=0,vitesse=0,tenue=false
 const glisser=d=>{
  const bouge=hypot(here.x-X0,here.z-Z0),pousse9=abs(angleDiff(yaw,lacet))>.002;X0=here.x;Z0=here.z
  if(!dehors()||sheet||speech||pastime||veiled||efface9){repos=O.court=0;O.glisse=null;tenue=false;return}
  if(fingers.size||pousse9&&bouge<.2*d&&!versant&&repos>.1){tenue=true;repos=O.court=0;O.glisse=null;return}
  if(bouge>.35*d||versant){repos=O.court=0;O.glisse=null;if(bouge>.35*d)tenue=false;return}
  if(tenue)return;repos+=d;if(repos<.4)return
  if(O.glisse===null){
   if(t<juge)return;juge=t+.35;const want=voulu(),ty=a.floor+1.217+.62*high,[X,Z]=cadre(a.x,a.z)
   if(O.cache(yaw,pitch,min(reach,portee(yaw,pitch,want,X,ty,Z)))<3)return
   let mieux=2.6,cap=null
   for(let k=1;k<=14;k++)for(const s of [1,-1]){const h=yaw+s*k*.1,L=portee(h,pitch,want,X,ty,Z,16,.3);if(L<2.3)continue;const n=O.cache(h,pitch,L);if(n>1)continue;const q=n*.5+max(0,min(want,3.6)-L)*.8+k*.06;if(q<mieux){mieux=q;cap=h;O.court=L<3.6?L:0}}
   if(cap===null)return;O.glisse=cap;vitesse=0}
  const e=angleDiff(O.glisse,yaw);if(abs(e)<.012){O.glisse=null;return}
  vitesse=min(1.05,vitesse+d*2.4);yaw+=Math.sign(e)*min(abs(e),d*min(vitesse,abs(e)*3.2+.05))}
 {const avant=roam.enter;roam.enter=(...x)=>{const r=avant.apply(roam,x);if(!O.carte)O.lire();return r}}
 {const avant=longeMur;longeMur=d=>{if(O.court&&repos>0&&!fingers.size)versant=serre=0;else avant(d);glisser(d);lacet=yaw}}
}
//@@ cabine.js
'use strict'
const cabine19={on:true,s:0,loin:6.6,porte:false,tour:0,tangue:0,oisif:9,libre:null,groupe:null}
{
 const K=cabine19,dom=!R.software&&typeof document.createElement==='function'&&!!document.body
 const plans={armure:{y:1.17,h:2.62,l:1.9,r:1.25},heaume:{y:1.77,h:1.46,l:1.42,r:1.05},cimier:{y:2.02,h:1.52,l:1.42,r:1.05},cape:{y:1.13,h:2.55,l:2.0,r:1.25},blason:{y:1.02,h:2.0,l:1.75,r:1.25},ecu:{y:1.16,h:2.62,l:2.2,r:1.5},lame:{y:1.30,h:2.9,l:2.3,r:1.6},arme:{y:1.34,h:3.0,l:2.3,r:1.7},lance:{y:1.62,h:3.7,l:2.4,r:1.7},corps:{y:1.17,h:2.74,l:2.0,r:1.25},monture:{y:1.36,h:3.1,l:3.05,r:2.7},tete:{y:1.96,h:1.62,l:1.45,r:1.05},compagnon:{y:1.12,h:2.5,l:2.35,r:1.8}},pieces=['lame','arme','ecu']
 const marge={rencontre:2.4}
 const visages26={tete:{y:1.70,h:1.36,l:1.30,r:1.15,tombe:true},traits:{y:1.62,h:.92,l:1.10,r:1.05,serre:true},corps:{y:1.27,h:1.94,l:1.80,r:1.25}},visage26=()=>{const v=typeof psyche==='object'?psyche.vu:'';return v==='corps'?visages26.corps:['yeux','sourcils','nez','bouche','marques'].includes(v)?visages26.traits:visages26.tete}
 const vaut=()=>K.on&&!!sheet&&sheet.turn!==undefined&&!sheet.fixe&&!R.software&&!(typeof reflet13==='object'&&reflet13.on),
  seule=()=>vaut()&&pieces.includes(sheet.tab)&&!K.porte
 const plan=()=>{if(!vaut()||!K.libre||marge[sheet.tab])return null;if(sheet.tab==='visage')return visage26();const p=plans[sheet.tab==='dragon'||sheet.tab==='parure'?'compagnon':sheet.tab==='arme'&&a.weapon==='spear'?'lance':sheet.tab];if(p)return p;if(!sheet.large)return plans.corps;const z=sheet.zoom/(sheet.libre?.k||1);return z<3.7?null:z<4?plans.tete:z>6?plans.monture:plans.corps}
 K.mesurer=()=>{if(!dom)return;const r=$('#boutique')?.getBoundingClientRect?.();if(!r?.width){if(K.libre){K.libre=null;poser()}return}const W=innerWidth,H=innerHeight;const F=r.left>W*.15?[0,0,r.left,H]:r.top>H*.24?[0,0,W,r.top]:null;if(F?.join()!==K.libre?.join()){K.libre=F;poser()}}
 K.devant=(Y,max=1.6)=>{const sx=sin(Y),sz=cos(Y),{x:X,z:Z}=K.marche||a;for(let r=.55;r<max;r+=.12)for(const u of [0,-.42,.42]){const p=toTown(X+sx*r+sz*u,Z+sz*r-sx*u);for(const y of [.55,1.2])if(!clearView(p.x,p.z,a.floor+y,.04))return r
   if(pres(p.x,p.z).some(s=>!s.tall&&horsDe(s,{x:p.x,z:p.z},.04)))return r+.35}
  return max}
 const serrer=()=>{const v=roomNow?9:K.devant(sheet.yaw,2.4);K.garde=v>=2.39?9:clamp(v-.05,.45,.74)}
 K.choisir=()=>{
  const Y0=sheet.yaw;let best=0,mieux=-1e9;for(let i=0;i<24;i++){const e=(i%2?1:-1)*Math.ceil(i/2)*PI/12,v=K.devant(Y0+e)-.24*abs(e);if(v>mieux+.03){mieux=v;best=e}if(!i&&v>=1.59)break}
  sheet.yaw+=best;sheet.turn+=best}
 const abri=(x,z)=>auvents.some(q=>{const X=x-q.x,Z=z-q.z,y=ground(x,z)+2.35;return y>q.y0&&y<q.y1+.6&&abs(X*q.c-Z*q.s)<(q.w||1.72)+.34&&abs(X*q.s+Z*q.c+(q.w?0:.17))<(q.d||1.12)+.34})||stores.some(q=>{const [u,v]=chez(q.phi,x,z);return v<0&&v>-2.6&&abs(u)<(q.w||5.6)/2+.3}),libre9=(x,z)=>!pres(x,z).some(q=>!q.tall&&horsDe(q,{x,z},.40))
 const avancer=()=>{const s=!roomNow&&!sheet.shop?.mine&&shops.find(s=>s.id===sheet.shop?.id),L=s?hypot(here.x-s.x,here.z-s.z):9;if(!(L<3.4)){K.marche=null;return}
  const w=toWorld(s.x,s.z),Y=gateAngle+sheet.shop.facing+PI;let p={x:w.x,z:w.z};for(let d=0;d<1.25;d+=.1){const x=w.x+sin(Y)*d,z=w.z+cos(Y)*d,q=toTown(x,z);if(d&&!libre9(q.x,q.z))break;p={x,z};if(!abri(q.x,q.z))break}
  const q=toTown(p.x,p.z);K.marche=hypot(here.x-q.x,here.z-q.z)>.12?{...p,t:0}:null},marcher=d=>{
  const m=K.marche;if(!m)return;const dx=m.x-a.x,dz=m.z-a.z,L=hypot(dx,dz);if(!sheet||L<.02){K.marche=null;return}if((m.t+=d)>1.2){K.marche=null;aim();return}move(a,atan2(-dx,-dz),min(L,d*max(1.6,L*6)));here=toTown(a.x,a.z);a.floor=ground(here.x,here.z)}
 {const avant=direct;direct=function(d){avant(d);if(vaut())marcher(d)}}
 {const avant=aim;aim=function(...x){avant(...x);if(!vaut())return;if(K.fiche!==sheet){K.fiche=sheet;K.porte=false;K.tour=K.tangue=0;K.oisif=9;K.libre=null;avancer()}if(sheet.tab!=='rencontre'&&!roomNow)K.choisir();serrer();K.mesurer();poser()}}
 let G=null,quoi='',boite=new T.Box3(),milieu=V(),taille=V();const bX=V(),bY=V(),bZ=V(),M=new T.Matrix4(),Q1=new T.Quaternion(),axe=V()
 const source=()=>sheet.tab==='ecu'?a.shield:a.sword.children.find(o=>o.visible&&o.userData.forme)
 const garnir=()=>{
  const S=source();if(!S){if(G)G.visible=false;return false}
  const L=[];S.updateMatrixWorld(true);S.traverse(m=>{if(!m.isMesh||m.isSkinnedMesh||!m.visible)return;let p=m.parent;while(p&&p!==S){if(!p.visible)return;p=p.parent}L.push(m)})
  const cle=L.map(m=>m.geometry.uuid+(m.material.uuid||'')+m.material.version).join();if(!G){G=K.groupe=new T.Group();G.name='cabine';G.userData.vivant=true;G.visible=false;world.add(G)}
  if(cle===quoi)return L.length>0;quoi=cle;G.clear();boite.makeEmpty();const inv=S.matrixWorld.clone().invert()
  for(const m of L){const c=new T.Mesh(m.geometry,m.material);c.matrixAutoUpdate=false;c.matrix.multiplyMatrices(inv,m.matrixWorld);c.castShadow=c.receiveShadow=false;c.frustumCulled=false;m.geometry.boundingBox||m.geometry.computeBoundingBox();boite.union(new T.Box3().copy(m.geometry.boundingBox).applyMatrix4(c.matrix));G.add(c)}
  boite.getCenter(milieu);boite.getSize(taille);return L.length>0}
 const orienter=(cam,C,F)=>{
  bZ.subVectors(cam,C).setY(0).normalize();bX.set(bZ.z,0,-bZ.x);bY.set(0,1,0);const tour=K.tour+.30*sin(t*.55)*K.calme,ecu=sheet.tab==='ecu'
  let h,l
  if(ecu){M.makeBasis(bX.clone().negate(),bY,bZ.clone().negate());G.quaternion.setFromRotationMatrix(M);h=taille.y;l=taille.x}
  else{const D9=clamp(atan2(F[3]-F[1],F[2]-F[0]),.62,1.2),dir=V().addScaledVector(bX,cos(D9)).addScaledVector(bY,sin(D9)),plat=bZ.clone();M.makeBasis(V().crossVectors(dir,plat),plat,dir.clone().negate());G.quaternion.setFromRotationMatrix(M);h=taille.z*sin(D9)+taille.x*cos(D9);l=taille.z*cos(D9)+taille.x*sin(D9)}
  Q1.setFromAxisAngle(axe.set(0,1,0),tour);G.quaternion.premultiply(Q1);Q1.setFromAxisAngle(bX,K.tangue);G.quaternion.premultiply(Q1)
  G.position.copy(milieu).applyQuaternion(G.quaternion).negate().add(C);return [h,l]}
 K.calme=1;K.partis=[];K.anneau=a.shadow?.children?.[2]
 let gaze=null;const tendre=()=>{const c=document.createElement('canvas');c.width=4;c.height=128;const g=c.getContext('2d'),A=g.createImageData(4,128),D=A.data;for(let i=0;i<D.length;i+=4){const v=1-(i/16|0)/127;D[i]=7;D[i+1]=10;D[i+2]=22;D[i+3]=255*(.47*ease(clamp(v/.2))+.10*v)}g.putImageData(A,0,0)
  const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;gaze=new T.Mesh(new T.PlaneGeometry(1,1).translate(0,.5,0),new T.MeshBasicMaterial({map:m,transparent:true,depthWrite:false,fog:false}));gaze.name='gaze19';gaze.frustumCulled=false;gaze.renderOrder=60;gaze.visible=false;world.add(gaze)}
 if(dom)tendre()
 const decor=new T.PerspectiveCamera();let coupe=0,creux=0,etage=0,ami=null
 const gl=typeof R.getContext==='function'?R.getContext():null,entier=!!gl&&typeof gl.depthRange==='function'&&typeof R.renderBufferDirect==='function'
 const lui=o=>{for(let p=o;p;p=p.parent)if(p===a.root||p===G||p===ami)return true;return false}
 if(entier){const direct=R.renderBufferDirect,monter=n=>{if(etage!==n){etage=n;gl.depthRange(n?creux:0,1)}}
  R.renderBufferDirect=function(c,s,g,m,o,gr){if(!coupe&&!etage){direct.call(R,c,s,g,m,o,gr);return}const d=coupe>0&&c===camera&&!lui(o);monter(d?1:0);direct.call(R,d?decor:c,s,g,m,o,gr)}}
 const couper=L=>{
  if(!(L>camera.near*1.05)){coupe=0;if(etage){etage=0;gl.depthRange(0,1)}return}
  const n=camera.near,f=camera.far;coupe=L;creux=(1/n-1/L)/(1/n-1/f);etage=-1;ami=pals.get(a)?.g||null
  const E=decor.projectionMatrix.copy(camera.projectionMatrix).elements;E[10]=-(f+L)/(f-L);E[14]=-2*f*L/(f-L);decor.projectionMatrixInverse.copy(decor.projectionMatrix).invert();decor.matrixWorld.copy(camera.matrixWorld);decor.matrixWorldInverse.copy(camera.matrixWorldInverse);decor.near=L;decor.far=f;decor.fov=camera.fov;decor.aspect=camera.aspect}
 const coin=V(),large=K.large={h:0,l:0,b:9},coiffe=(o,cx,cz)=>{if(!o.visible)return;const g=o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&o.geometry;if(g){if(!g.boundingBox)g.computeBoundingBox();const B=g.boundingBox;if(!B.isEmpty())for(let i=0;i<8;i++){coin.set(i&1?B.max.x:B.min.x,i&2?B.max.y:B.min.y,i&4?B.max.z:B.min.z).applyMatrix4(o.matrixWorld);large.h=max(large.h,coin.y-a.floor);large.b=min(large.b,coin.y-a.floor);large.l=max(large.l,abs((coin.x-a.x)*cx-(coin.z-a.z)*cz))}}for(const c of o.children)coiffe(c,cx,cz)}
 const P0=V(),Q0=V(),P1=V(),C1=V(),ici={x:0,y:1.2,z:0,h:2.7,l:2,pente:.07,r:1.3,cx:0,cy:0,vu:0};let sort=0,quand=0,vue=false,devant9=.075
 K.cadrer=d=>{
  const V9=vaut(),but=V9?1:0;K.s=but?min(1,K.s+d*2.3):max(0,K.s-d*3.2);if(!V9){if(bouton19&&!bouton19.hidden)poser()
   if(G)G.visible=false;if(gaze)gaze.visible=false}if(K.s<=0){if(vue){vue=false;couper(0);camera.near=.075;camera.updateProjectionMatrix()}ici.vu=0;return}
  const e=ease(K.s),W=innerWidth,H=innerHeight,k=ici.vu?1-Math.exp(-d*7.5):1;P0.copy(camera.position)
  if(V9){
   if(!K.libre||(K.age=(K.age||0)+d)>.4){K.age=0;K.mesurer()}
   const p=plan(),solo=seule()&&!!K.libre&&garnir(),F=[...K.libre||[0,0,W,H]],want=voulu(),lift=1.05*clamp(1-want/3.4),tx=a.x+focus.x,tz=a.z+focus.z,ty=a.floor+1.217+focus.y+.62*high
   K.solo=solo;if(G)G.visible=solo
   let y,h,l,pente,r,cx,cy
   if(p){y=solo?1.42:p.y;pente=solo?.02:p.y>1.6?.05:.075;r=solo?.32+.5*taille.z*(abs(sin(K.tour))*.8+abs(sin(K.tangue))):p===plans.compagnon?p.r:min(p.r,K.garde??9);cx=(F[0]+F[2])/2;cy=(F[1]+F[3])/2;h=p.h;l=p.l
    if(!solo&&a.head){if((K.rang=(K.rang|0)+1)%6===1){a.head.updateWorldMatrix(true,true);large.h=large.l=0;large.b=9;coiffe(a.head,cos(yaw),sin(yaw))}if(!p.serre){let bas=p.y-p.h/2;if(p.tombe&&large.b<bas+.06){const b9=max(.30,large.b-.06);h+=bas-b9;bas=b9}const trop=large.h+(p.tombe?.13:.05)-(p.y+p.h/2);if(trop>0&&trop<2)h+=trop;y=bas+h/2;if(large.l<2)l=max(l,2*large.l+.06)}}
    if(solo){C1.set(a.x,a.floor+y,a.z);P1.set(a.x+sin(yaw)*4,a.floor+y,a.z+cos(yaw)*4);[h,l]=orienter(P1,C1,F);h=max(h,.72);l=max(l,.55)}
    else if(fingers.size||ici.lache>0)pente=clamp(pitch,-.02,.5)}
   else{
    y=lift*.5+ty-a.floor;pente=atan2(want*sin(pitch)+lift*.5,want*cos(pitch));r=marge[sheet.tab]||min(sheet.large?1.6:1.5,K.garde??9);h=l=0;const o=camera.view?.enabled?camera.view:null;cx=W/2-(o?.offsetX||0);cy=H/2-(o?.offsetY||0)}
   const plein=p?H/min((F[3]-F[1])*.90/h,(F[2]-F[0])*.92/l):2*want*Math.tan(49*PI/360)
   for(const [q,v] of [['x',p?a.x:tx],['z',p?a.z:tz],['y',y],['h',plein],['pente',pente],['r',r],['cx',cx],['cy',cy]])ici[q]=ici.vu?mix(ici[q],v,k):v;ici.vu=1;ici.yaw=yaw;ici.sol=a.floor}
  const D=K.loin,Y=ici.yaw,cp=cos(ici.pente);C1.set(ici.x,ici.sol+ici.y,ici.z);P1.set(C1.x+sin(Y)*D*cp,C1.y+D*sin(ici.pente),C1.z+cos(Y)*D*cp)
  camera.getWorldDirection(Q0);const L0=max(1.2,P0.distanceTo(C1));Q0.multiplyScalar(L0).add(P0);const t0=L0*Math.tan(49*PI/360),t1=ici.h/2,o=camera.view?.enabled?camera.view:null,ox=o?.offsetX||0,oy=o?.offsetY||0
  P1.lerpVectors(P0,P1,e);Q0.lerp(C1,e);const L=P1.distanceTo(Q0);camera.position.copy(P1);camera.lookAt(Q0);camera.fov=2*atan2(mix(t0,t1,e),L)*180/PI;{const haut9=max(.3,P1.y-ici.sol),u9=Math.atan(Math.tan(camera.fov*PI/360)*max(0,(K.libre?.[3]??H)-mix(H/2-oy,ici.cy,e))*2/H),bas9=atan2(P1.y-Q0.y,hypot(P1.x-Q0.x,P1.z-Q0.z))+u9,pave=bas9>.02?haut9/sin(bas9)*cos(u9)*.985:1e9;devant9=max(.075,min(L-ici.r,pave)*ease(min(1,K.s*2.2)));camera.near=entier?.075:devant9};vue=true
  if(V9||e>.01)camera.setViewOffset(W,H,mix(ox,W/2-ici.cx,e),mix(oy,H/2-ici.cy,e),W,H)
  camera.updateProjectionMatrix();camera.updateMatrixWorld();if(entier)couper(devant9)
  if(gaze){const f=K.solo&&V9?e:0;gaze.visible=f>.02;if(gaze.visible){const h9=max(5,2.6*ici.h);gaze.position.set(C1.x-sin(Y)*1.2,ici.sol+.02,C1.z-cos(Y)*1.2);gaze.rotation.y=Y;gaze.scale.set(h9*max(1.2,camera.aspect*1.3),h9,1);gaze.material.opacity=f}}
  const o9=pals.get(a),g=o9?.g;if(g?.visible&&V9&&(K.cache()||!/^(compagnon|dragon|parure|rencontre)$/.test(sheet.tab)&&(o9.x-a.x)*sin(Y)+(o9.z-a.z)*cos(Y)>ici.r-.62&&K.s>.5)){g.visible=false;K.partis.push(g)}
  if(V9&&K.s>.4&&!roomNow&&K.anneau?.visible){K.anneau.visible=false;K.partis.push(K.anneau)}}
 K.cache=()=>!!K.solo&&vaut()&&K.s>.35
 listeners.push(name=>{if(name==='draw'&&K.partis.length){for(const o of K.partis)o.visible=true;K.partis.length=0}
  if(name==='view'&&roam.active){const n=typeof performance==='object'?performance.now()/1000:t,d=clamp(n-quand,0,.1);quand=n;if(!R.software)K.cadrer(d)}
  else if(name==='town'){K.s=0;K.solo=false;if(G)G.visible=false;if(entier)couper(0)}})
 {const pas=roam.step;let y0=0,p0=0;roam.step=function(d){
   const V9=vaut();if(V9&&fingers.size===1){const dy=angleDiff(yaw,y0),dp=pitch-p0
     if(K.solo){K.tour-=dy*1.25;K.tangue=clamp(K.tangue+dp*1.4,-.9,.9);yaw=y0;pitch=p0;K.oisif=0}
     else if(!/^(rencontre|compagnon|dragon|parure|visage)$/.test(sheet.tab)&&abs(dy)+abs(dp)>1e-4){sheet.yaw=yaw;ici.lache=1;serrer()}}
   else if(V9){K.oisif+=d;if(K.oisif>3.5&&K.solo){const u=min(1,d*1.4);K.tour=angleDiff(K.tour,0)*(1-u);K.tangue*=1-u}}
   K.calme=mix(K.calme,K.oisif>1.2?1:0,min(1,d*2.5));dresser(V9&&pieces.includes(sheet.tab)&&a.armed);pas.call(this,d);y0=yaw;p0=pitch}}
 const brandir=(A,B)=>{const m=a.gaucher?A:B;m.lerp(bX.set((a.gaucher?-1:1)*.66,.24,-.40),.9)},dresser=on=>{if(on){if(!a.pose)a.pose=brandir;if(a.pose===brandir)a.point=[-.10,1.24]}else if(a.pose===brandir)a.pose=a.point=null}
 let bouton19=null
 const poser=()=>{if(!dom)return;const on=vaut()&&pieces.includes(sheet.tab)&&!!K.libre
  if(!bouton19){bouton19=document.createElement('button');bouton19.id='cabine19';bouton19.type='button';bouton19.onpointerdown=e=>e.stopPropagation();bouton19.onclick=()=>{K.porte=!K.porte;K.tour=K.tangue=0;foley(1100,620,.08,.09);poser()};document.body.append(bouton19)}
  bouton19.hidden=!on;if(!on)return;const dit=K.porte?({ecu:'Voir l\u2019écu'}[sheet.tab]||'Voir l\u2019arme'):'Voir sur moi';if(bouton19.textContent!==dit)bouton19.textContent=dit;const F=K.libre;bouton19.style.left=F[2]+'px';bouton19.style.top=F[3]+'px'}
 const ranger26=()=>{const B=dom&&$('#boutique'),C=$('#sheetBody');if(!B?.classList||!C?.classList)return;const L=C.classList,G9=L.contains('grid')?C:C.querySelector?.('.goods,.cintres12a'),n=G9?G9.children.length:0,etabli=L.contains('brodoir12a')||L.contains('teint12a'),plan9=!etabli&&!!C.querySelector?.(':scope>.chart')
  B.classList.toggle('etabli26',etabli);B.classList.toggle('plan26',plan9);B.classList.toggle('fiche26',!etabli&&!plan9);B.classList.toggle('peu26',!etabli&&!plan9&&n>0&&n<4&&!L.contains('nid'));B.style.setProperty('--col26',L.contains('nid')?4:n<3?2:n===3||G9?.classList.contains('cintres12a')?3:4)}
 K.tailler=()=>{const B=dom&&$('#boutique'),C=$('#sheetBody');if(!B?.style||!C?.getBoundingClientRect)return;B.style.height=B.style.bottom='';if(!sheet||B.classList.contains('atelier13a')||C.clientHeight<40)return
  const r=C.getBoundingClientRect(),q=B.getBoundingClientRect();let b=0;for(const e of C.children){const k=e.getBoundingClientRect();if(k.height)b=max(b,k.bottom-r.top+C.scrollTop)}
  const vide=C.clientHeight-b-12;if(vide<90)return;const h=max(190,q.height-vide);B.style.height=h+'px';if(q.left>innerWidth*.15)B.style.bottom='auto';const plus=C.scrollHeight-C.clientHeight;if(plus>0)B.style.height=h+plus+2+'px'}
 {const avant=renderSheet;renderSheet=function(...x){avant(...x);ranger26();if(sheet){K.tailler();K.mesurer()}poser()}}
 {const avant=closeSheet;closeSheet=function(...x){avant(...x);K.fiche=null;K.solo=false;dresser(false);poser()}}
 K.encoche=()=>{const E=dom&&document.documentElement;if(!E?.classList)return;const r=typeof globalThis.orientation==='number'?globalThis.orientation:globalThis.screen?.orientation?.angle;E.classList.toggle('droite31',r===90)}
 K.encoche()
 if(dom&&typeof addEventListener==='function')addEventListener('resize',()=>{K.encoche();setTimeout(()=>{if(sheet){K.tailler();K.mesurer();poser()}},120)})
}
//@@ temoin.js
'use strict'
const temoin18={niveau:0,la:'',et:'',noter(){},ouvrir(){},lever(){},fermer(){}}
if(!R.software&&typeof carnet==='object'&&typeof document.createElement==='function'){
 const W=temoin18,V=+(document.querySelector?.('script[src*="carnet.js"]')?.src?.match?.(/v=(\d+)/)?.[1])||48,cle='temoin18';partie.communs?.add(cle)
 const lire=()=>{const q=keep.get(cle,null);return q&&typeof q==='object'&&!Array.isArray(q)?q:{}},ecrire=q=>keep.set(cle,q),E=lire();let de=0,dernier=0,etapes=[],leve=0,mat=0
 E.p=Array.isArray(E.p)?E.p.slice(-7):[];E.n=[0,1,2].includes(E.n)?E.n:0;E.ok|=0
 if(E.la){
  E.p.push({v:E.v,la:E.la,et:E.et||'',s:E.s||0,j:E.j||0,g:E.g||0,n:E.n,c:E.cache?1:0})
  if(!E.cache||E.s>12){E.n=min(2,E.n+1);E.ok=0}
  E.la='';E.cache=0;ecrire(E)
 }
 if(E.n&&E.v!==V){E.n=0;E.ok=0;ecrire(E)}
 W.niveau=E.n;W.traces=()=>E.p
 if(W.niveau>0){if(typeof plat14==='object')plat14.direct=false;if(typeof rail14==='object')rail14.on=false;if(typeof aisance==='object'){aisance.prudent=true;aisance.lots21=4}}
 if(W.niveau>1&&typeof tas14==='object')tas14.on=false
 W.ouvrir=la=>{de=performance.now();dernier=0;etapes=[];leve=0;mat=R.info.programs?.length||0;W.la=la;E.la=la;E.et='';E.s=0;E.g=0;E.cache=0;E.v=V;E.j=Date.now();ecrire(E);carnet.envoyer?.()}
 W.noter=(et,force)=>{if(!W.la)return;W.et=et;const now=performance.now(),mot=et.split(/[ ,]/)[0];if(etapes.at(-1)?.[0]!==mot&&etapes.length<9)etapes.push([mot,Math.round(now-de),R.info.programs?.length||0]);if(!force&&now-dernier<400)return;dernier=now;E.et=et;E.s=+((now-de)/1000).toFixed(1);E.g=R.info.programs?.length||0;ecrire(E)}
 W.lever=()=>{leve=performance.now()}
 W.fermer=()=>{if(!W.la)return;const s=+(((leve||performance.now())-de)/1000).toFixed(2);E.d=[...(Array.isArray(E.d)?E.d:[]).slice(-13),{v:V,la:W.la,s,g:R.info.programs?.length||0,g0:mat,n:W.niveau,j:Date.now(),e:etapes}];W.la=E.la='';if(++E.ok>=6&&E.n>0){E.n--;E.ok=0}ecrire(E)}
 if(typeof setTimeout==='function'){let fois=0;const noterDepart=()=>{const o=depart.temps;if(!o?.menu){if(++fois<60)setTimeout(noterDepart,2000);return}E.o=[...(Array.isArray(E.o)?E.o:[]).slice(-4),{v:V,j:Date.now(),...o}];ecrire(E);if(!o.pret)setTimeout(noterPret,4000)},noterPret=()=>{const o=depart.temps,q=E.o?.at?.(-1);if(!q)return;if(!o.pret){if(++fois<90)setTimeout(noterPret,4000);return}Object.assign(q,o);ecrire(E)};setTimeout(noterDepart,2000)}
 document.addEventListener('visibilitychange',()=>{if(!W.la)return;E.cache=document.hidden?1:0;W.noter(W.et,true);if(document.hidden)carnet.envoyer?.()})
}
//@@ accrocs.js
'use strict'
const accrocs26={liste:[],texte:()=>'',geste:()=>null}
if(!R.software&&typeof pace==='object'){
 const A=accrocs26,P=pace,cle='accrocs26',{round}=Math,mem=R.info.memory,MAX=36;partie.communs?.add(cle);{const q=keep.get(cle,null);if(Array.isArray(q))A.liste=q.slice(-MAX)}
 const E=Array.from({length:8},()=>({n:'',k:null,t:0})),muets=new Set(['draw','view','step','tick','look','temps','unread']);let e9=0
 listeners.push((n,e)=>{if(muets.has(n))return;const q=E[e9++&7];q.n=n;q.k=e?.k??e?.kind??null;q.t=performance.now()})
 const avant=(n,long)=>{const L=[];for(let i=0;i<8;i++){const q=E[(e9+i)&7];if(q.n&&n-q.t<long)L.push(q.n+(typeof q.k==='string'?':'+q.k:''))}return [...new Set(L)].slice(-4).join(' ')}
 const la=()=>typeof stage!=='undefined'&&stage?'entree':typeof fatal==='object'&&fatal.S?'finale':P.lieu;let lieu='',debut=0,p0=0,t0=0,g0=0,serie=0,der=0,neuf=false
 const f=P.compter;P.compter=d=>{
  const h=P.der||0;f?.(d);const n=performance.now(),l=la(),p=R.info.programs?.length||0,t=mem.textures,g=mem.geometries;if(l!==lieu){lieu=l;debut=n}
  if(d>2.15*max(16.7,P.beat||16.7)&&d<1500&&n-debut>1200&&!veiled&&!paused){
   if(n-der>3000)serie=0;der=n;neuf=true
   if(++serie<=6){A.liste.push([Date.now(),l,round((n-debut)/100)/10,round(d),round(h),p-p0,t-t0,g-g0,avant(n,d+120),P.level,0,P.cause||0,P.pouls?[round(P.pouls.libre),round(P.pouls.vu),round(P.pouls.carte)]:0,n-(P.ramasse??-1e9)<d+60?1:0]);if(A.liste.length>MAX)A.liste.shift()}
   else{const q=A.liste.at(-1);if(q)q[10]=(q[10]||0)+1}}
  p0=p;t0=t;g0=g;grand9.image(d,h,l)}
 A.doigts=0;for(const [n9,v9] of [['pointerdown',1],['pointerup',-1],['pointercancel',-1]])document.addEventListener?.(n9,()=>{A.doigts=max(0,A.doigts+v9)},{capture:true,passive:true})
 const boite9=document.createElement?.('div'),adresses9=Array.from({length:48},(_,i)=>Array.from({length:7},(_,k)=>'div.s'+i+'x'+k+':not(.a'+i%7+') > i.b'+k+':nth-child('+(i%9+1)+'n+'+k+') ~ u.c'+i).join(','))
 A.sonde=()=>{if(!boite9?.querySelector)return -1;const n=performance.now();for(const q of adresses9)boite9.querySelector(q);return round((performance.now()-n)*10)/10}
 A.reste=60
 A.bilan=[0,0,0]
 const sonder31=()=>{const q=A.sonde();if(q>=0){A.bilan[0]++;if(q>1.5)A.bilan[1]++;A.bilan[2]=round(10*(A.bilan[2]+q))/10}return q}
 A.grands=[];A.nb=0
 const grand9=(()=>{
  const D=new Float32Array(64),H=new Float32Array(64);let i=0,tenu=null,der=performance.now(),petits=0,suivi=null,reste=0;const moyenne=(de,k)=>{let s=0;for(let q=de;q<de+k;q++)s+=H[(i-1-q+128)&63];return round(10*s/k)/10}
  const vieillir=()=>{tenu={n:i};A.registre.register(tenu,0)}
  if(typeof FinalizationRegistry==='function'){A.registre=new FinalizationRegistry(()=>{
   const n=performance.now();let m=0;for(let q=0;q<16;q++)m=max(m,D[(i-1-q+64)&63]);suivi=[Date.now(),round((n-der)/100)/10,round(m),moyenne(16,30),0,petits,la(),A.reste-->0?sonder31():-1,A.doigts];reste=36;der=n;petits=0;A.nb++;A.grands.push(suivi);if(A.grands.length>14)A.grands.shift();vieillir()});vieillir()}
  return {image(d,h,l){D[i]=d<1500?d:0;H[i]=h;i=(i+1)&63;if(reste>0&&!--reste)suivi[4]=moyenne(0,30)},passe(){petits++;tenu=null}}})()
 P.balayee=()=>{grand9.passe();const q=A.liste.at(-1);if(q&&performance.now()-der<160&&neuf)q[13]=1}
 const garder=()=>{if(neuf){neuf=false;keep.set(cle,A.liste.slice(-MAX))}};listeners.push(n=>{if(n==='end'||n==='town'||n==='room')garder()});document.addEventListener?.('visibilitychange',()=>{if(document.hidden)garder()})
 const nombre=x=>String(x).replace('.',','),heure=j=>{const d=new Date(j),z=x=>String(x).padStart(2,'0');return z(d.getDate())+'/'+z(d.getMonth()+1)+' '+z(d.getHours())+':'+z(d.getMinutes())},lieux={duel:'En duel',ville:'En ville',salle:'Dans les maisons',entree:'Entrées'}
 const causes=['cause inconnue','notre calcul','la page après nous','la page tenue ailleurs','la carte','l\u2019écran n\u2019a pas appelé','sans mesure']
 A.texte=()=>{
  P.relever?.();const K=P.releves?.()||[],V=document.querySelector?.('script[src*="carnet.js"]')?.src?.match?.(/v=(\d+)/)?.[1]||'?',W=keep.get('temoin18',null)||{},m=keep.get('mesure14',null)||{},L=['LES HEAUMES, mesures du '+heure(Date.now()),
   'version '+V+' · '+(typeof depart==='object'&&depart.temps?.app||'appareil inconnu')+' ×'+nombre(globalThis.devicePixelRatio||1)+(m.q?' · système '+nombre(m.q):'')+' · fluidité : '+(P.choix[P.mode]?.[0]||P.mode)+' · écran '+round(1000/(P.beat||16.7))+' battements par seconde'+(P.frein?' · appareil bridé (batterie ou chaleur)':'')]
  const parts=Q=>{const dire=(k,mot)=>{const T=[0,0,0,0,0,0,0];for(const o of Q)if(Array.isArray(o[k]))o[k].forEach((n,i)=>T[i]+=n||0);const s=T.reduce((x,y)=>x+y,0);return s?' ; '+mot+' : '+T.map((n,i)=>n?causes[i]+' '+n:'').filter(Boolean).join(', '):''},b=Q.reduce((x,o)=>x+(o.B||0),0);return dire('q','retards')+dire('Q','dont accrocs')+(b?' ; ramasse-miettes '+b+' fois':'')}
  for(const l in lieux){const Q=K.filter(o=>o.l===l).slice(-6);if(!Q.length)continue;const s=Q.reduce((x,o)=>x+o.s,0),moy=k=>nombre((Q.reduce((x,o)=>x+(o[k]||0)*o.s,0)/s).toFixed(1));L.push(lieux[l]+' ('+round(s)+' s) : '+moy('i')+' images par seconde, '+moy('r')+' % en retard, pire '+max(...Q.map(o=>o.p))+' ms ; calcul '+moy('c')+', page '+moy('w')+', carte '+moy('u')+' ms ; finesse '+Q.map(o=>o.n+(o.d?'d':'')+(o.a?'a':'')).join(' ')+parts(Q))}
  if(A.liste.length){L.push('Accrocs (quand, où, depuis combien de temps, durée, calcul, ce que la carte apprenait, gestes) :');for(const q of A.liste.slice(-24).reverse())L.push('· '+heure(q[0])+' '+q[1]+' +'+nombre(q[2])+' s : '+q[3]+' ms, calcul '+q[4]+(q[5]>0||q[6]>0||q[7]>0?', neuf '+max(0,q[5])+'p '+max(0,q[6])+'i '+max(0,q[7])+'f':'')+(q[11]?', '+causes[q[11]]+(q[12]?' ('+q[12].join('/')+')':''):'')+(q[13]?', ramasse-miettes':'')+(q[8]?', '+q[8]:'')+(q[10]?' (et '+q[10]+' autres à la suite)':''))}
  else L.push('Aucun accroc relevé.')
  if(typeof textes29==='object'&&textes29.de>1.04)L.push('Textes : agrandis '+nombre(textes29.de.toFixed(2))+' fois par l\u2019appareil, '+(textes29.par?'ramenés ('+textes29.par+', reste '+nombre(textes29.reste.toFixed(2))+')':'laissés ainsi'))
  {const G=A.grands.length?A.grands:m.F||[];if(G.length>1){const S=G.map(g=>g[7]).filter(x=>x>=0);L.push('Grands ramassages : '+G.length+', un toutes les '+nombre((G.slice(1).reduce((x,g)=>x+g[1],0)/(G.length-1)).toFixed(1))+' s, image la plus longue '+round(G.reduce((x,g)=>x+g[2],0)/G.length)+' ms en moyenne'+(S.length?' ; sonde '+S.map(nombre).join(' '):'')+' ; doigts '+G.map(g=>g[8]??'?').join(' '))}}
  {const q=keep.get('finale29',null);if(Array.isArray(q)&&q.length)L.push('Coups finaux : '+q.slice(-6).map(o=>heure(o[0])+' '+o[1]+' '+nombre(o[2])+' images par seconde, pire '+o[3]+' ms, '+o[4]+' % en retard, finesse '+nombre(o[5])+(o[6]?' après '+o[6]+' cran'+(o[6]>1?'s':''):'')).join(' ; '))}
  const s9=x=>nombre((x/1000).toFixed(1));if(W.o?.length)L.push('Ouvertures : '+W.o.slice(-3).map(o=>heure(o.j)+' menu '+s9(o.menu)+' s (reçu '+s9(o.recus||o.recu||0)+', lu '+s9(o.lu||0)+(o.travail?' dont calcul '+s9(o.travail):'')+(o.pauses?.length>2?' et '+o.pauses[0]+' pauses '+s9(o.pauses[1])+', la pire '+s9(o.pauses[2]):'')+(o.forme?', arène '+s9(o.forme):'')+(o.appris?', matières '+s9(o.appris):'')+', bâti '+s9(o.bati||0)+(o.porte?', porte '+s9(o.porte)+', touchée '+s9(o.touche||0):'')+(o.tot?', touchée d\u2019avance '+s9(o.tot):'')+(o.pret?', prêt '+s9(o.pret):'')+(o.coul?', coulisses '+s9(o.coul[0]):'')+(o.cachee?', cachée '+s9(o.cachee):'')+')').join(' ; '))
  if(W.d?.length)L.push('Passages : '+W.d.slice(-8).map(o=>o.la+' '+nombre(o.s)+' s').join(' ; '))
  if(typeof etalon19==='object')L.push(...(etalon19.texte?.()||[]))
  return L.join('\n')}
 let dit='',zone='',banc=''
 A.geste=o=>{const b=o.geste('Copier mes mesures',dit||'À envoyer à qui fait le jeu, quand il ralentit',async()=>{const s=A.texte();try{await navigator.clipboard.writeText(s);dit='Copiées. Colle-les dans ton message.';zone=''}catch{dit='Garde le doigt sur le texte pour le copier';zone=s}o.bruit('reglage');o.peindre()});const E=typeof etalon19==='object'&&etalon19.lancer?etalon19:null,m=E?o.geste('Mesurer cet appareil',banc||'Quinze secondes sans rien toucher, pour savoir ce qui ralentit',async()=>{if(E.force)return;o.bruit('reglage')
   const n=await E.lancer((k,sur)=>{banc='Mesure '+(k+1)+' sur '+sur+'\u2026';const q=m.querySelector?.('small');if(q)q.textContent=banc});banc=n?'C\u2019est fait. Touche « Copier mes mesures » et envoie-les.':'La mesure n\u2019a pas pu se faire. Réessaie depuis le menu.';o.peindre()}):null
  const L=m?[m,b]:[b];if(zone){const t=make('textarea','code11');t.readOnly=true;t.value=zone;t.onclick=()=>t.select();L.push(t)}if(L.length<2)return b;const w=o.el2('div','',...L);if(w.style)w.style.display='contents';return w}
}
//@@ etalon.js
'use strict'
const etalon19={V:62,joue:0,vu:0,occupe:false,stop:false,force:false,borne:900}
if(!R.software&&R.getContext&&typeof MessageChannel==='function'&&typeof performance==='object'&&typeof document.createElement==='function'&&document.body){
 const E=etalon19,g=R.getContext(),{round}=Math,neuf=()=>({v:E.V,e:pace.ecran(),t:[innerWidth,innerHeight],s:[screen.width,screen.height,devicePixelRatio,navigator.hardwareConcurrency||0,g.getParameter(g.MAX_SAMPLES)],r:{}})
 let su=null,garde=true;E.su=()=>{if(!su||su.e!==pace.ecran()){const v=keep.get('etalon19',null);su=v&&v.v===E.V&&v.e===pace.ecran()&&v.r?v:neuf()}return su}
 if(typeof partie==='object'&&partie.communs)partie.communs.add('etalon19')
 for(const q of ['pointerdown','keydown','wheel'])addEventListener(q,()=>{E.vu=performance.now();E.stop=!E.force},{capture:true,passive:true})
 const fini=t0=>new Promise(ok=>{const s=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0),C=new MessageChannel();g.flush();let n=0
  C.port1.onmessage=()=>{const e=performance.now()-t0;if(g.isContextLost()||e>E.borne||++n>4e6){C.port1.close();ok(-1)}else if(g.getSyncParameter(s,g.SYNC_STATUS)===g.SIGNALED){g.deleteSync(s);C.port1.close();ok(e)}else C.port2.postMessage(0)};C.port2.postMessage(0)})
 const salve=async(f,n)=>{await fini(performance.now());const t0=performance.now();for(let i=0;i<n;i++)f();const c=performance.now()-t0;return [await fini(t0),c]}
 const prix=async(f,n=5)=>{await salve(f,2);let u=1e9,v=1e9,c=1e9;for(let i=0;i<2&&!E.stop;i++){const a=await salve(f,1),b=await salve(f,n);if(a[0]<0||b[0]<0)return null;u=min(u,a[0]);v=min(v,b[0]);c=min(c,b[1]/n)}return E.stop||u>1e8?null:[+((v-u)/(n-1)).toFixed(2),+u.toFixed(1),+c.toFixed(1)]}
 const points=k=>k*R.getPixelRatio()/(finesse||1)
 const toile=(k,n)=>{const c=new T.WebGLRenderTarget(max(2,round(innerWidth*points(k))),max(2,round(innerHeight*points(k))),{samples:n,colorSpace:T.SRGBColorSpace,generateMipmaps:false});c.texture.internalFormat='RGBA8';c.isXRRenderTarget=true;return c}
 const dans=(c,cacher)=>()=>{const la=R.getRenderTarget(),L=cacher?cacher().filter(o=>o?.visible):[];for(const o of L)o.visible=false;R.setRenderTarget(c);try{R.render(world,camera)}finally{R.setRenderTarget(la);for(const o of L)o.visible=true}}
 const S=R.shadowMap,F=typeof filtres14==='object'&&filtres14.regler?filtres14:null
 const sans=async(c,couper)=>{const rendre=couper();if(!rendre)return [0,0,0];try{return await prix(dans(c))}finally{rendre()}}
 const facons={entiere:c=>prix(dans(c)),nue:[1,0],demi:[.5,4],
  formes:c=>{c.scissor.set(0,0,1,1);c.scissorTest=true;return prix(dans(c))},
  sansombre:c=>{const f=dans(c);return prix(()=>{const auto=S.autoUpdate;S.autoUpdate=false;try{f()}finally{S.autoUpdate=auto}})},
  rase:async c=>{if(!F)return [0,0,0];const n=F.plafond;F.regler(1);try{return await prix(dans(c))}finally{F.regler(n)}},
  unie:c=>{const m=new T.MeshBasicMaterial({color:0x8a93a6}),L=[],f=dans(c,()=>L);world.traverse(o=>{if(o.visible&&o.material&&(Array.isArray(o.material)?o.material:[o.material]).some(x=>x.transparent))L.push(o)})
   return prix(()=>{world.overrideMaterial=m;try{f()}finally{world.overrideMaterial=null}}).finally(()=>m.dispose())},
  sansable:c=>prix(dans(c,()=>land.children.filter(o=>o.userData.sand))),
  seuls:c=>prix(dans(c,()=>[land])),
  sanseux:c=>prix(dans(c,()=>[a.root,b.root])),
  sansneige:c=>sans(c,()=>{const q=airs.uEtat12?.value;if(!q||!(q.x+q.y+q.z>.004))return null;const la=[q.x,q.y,q.z];q.x=q.y=q.z=0;return ()=>{[q.x,q.y,q.z]=la}}),
  sansgrain:c=>sans(c,()=>{const a9=airs.uPret?.value,b9=airs.uPare?.value;if(a9===undefined||b9===undefined)return null;airs.uPret.value=airs.uPare.value=0;return ()=>{airs.uPret.value=a9;airs.uPare.value=b9}}),
  sansrelief:c=>sans(c,()=>{const v=airs.uRelief.value;airs.uRelief.value=0;return ()=>{airs.uRelief.value=v}}),
  ecran:()=>prix(dans(null),4),
  nette:async()=>{if(!nettete.on)return [0,0,0];const p=R.getPixelRatio();R.setPixelRatio(points(.58));try{return await prix(()=>nettete.livrer(R),8)}finally{R.setPixelRatio(p);dessiner15();finir14()}},
  encore:c=>prix(dans(c))}
 const ordre9=['entiere','unie','nue','sansneige','sansrelief','sanseux','sansombre','sansgrain','formes','seuls','demi','nette','ecran','rase','sansable','encore']
 const chezlui=['entiere','unie','nue','sansombre','formes','sanseux','sansgrain','sansrelief']
 E.reste=()=>{const v=E.su(),L=ordre9,ou=pace.ici();if(ou==='salle'&&!E.force){for(const n of chezlui)if(!(n in (v.s||{})))return ['s',n];return null}if(ou==='ville'&&!E.force)return null;for(const n of L)if(!(n in v.r))return ['r',n];if(E.joue>420)for(const n of L)if(!(n in (v.c||{})))return ['c',n];return null}
 const ranger=()=>{if(garde)return;garde=true;su.j=Date.now();su.n=pace.level;keep.set('etalon19',su)}
 E.essai=async()=>{
  const q=E.reste();if(!q)return true;const [ou,nom]=q,f=facons[nom],v=E.su();E.occupe=true;E.stop=false;let c=null
  try{c=toile(...(Array.isArray(f)?f:[1,4]));const x=await(Array.isArray(f)?prix(dans(c)):f(c));if(!x||E.stop||paused!==true||document.hidden)return false;(v[ou]||(v[ou]={}))[nom]=x;if(ou==='c')v.cj=E.joue;garde=false;return true}
  catch(e){E.erreur=nom+' '+e;return false}
  finally{c?.dispose();E.occupe=false;if(E.reste()?.[0]!==ou)ranger()}}
 E.tout=async()=>{let n=0;while(E.reste()?.[0]==='r'&&n++<30)if(!await E.essai())break;return E.reste()?.[0]!=='r'}
 const calme=()=>paused&&!veiled&&!ended&&document.querySelector('dialog[open]')&&coulisses.pret&&pace.sue&&builtTown&&!aisance.file.length&&!aisance.travaux.length&&!stage&&(!roam?.active||!!roomNow)&&!document.hidden&&performance.now()-E.vu>3e3&&!(typeof manette==='object'&&manette.actif)&&!g.isContextLost()
 const veiller=()=>{
  if(!paused)E.joue+=1.3
  if(!garde&&!E.occupe&&!calme())ranger()
  if(!E.occupe&&(E.rates||0)<6&&E.reste()&&calme()){const un=n=>E.essai().then(ok=>{if(!ok){if(!E.stop)E.rates=(E.rates||0)+1}else if(n>1&&E.reste()&&calme())later(()=>un(n-1),90)});un(2)}
  later(veiller,1300)}
 later(veiller,4000)
 E.lancer=async dire=>{if(E.occupe||E.force)return 0;E.force=true;const v=E.su();v.r={};v.la=pace.ici();let n=0
  try{while(E.reste()?.[0]==='r'&&n++<ordre9.length+8){dire?.(Object.keys(v.r).length,ordre9.length);await new Promise(ok=>setTimeout(ok,70));if(document.hidden)break;await E.essai()}}finally{E.force=false;garde=false;ranger();if(typeof carnet==='object')carnet.envoyer?.()}
  return Object.keys(v.r).length}
 E.texte=()=>{const v=keep.get('etalon19',null);if(!v?.r||!Object.keys(v.r).length)return [];const dire=(nom,q)=>nom+' : '+Object.entries(q).map(([k,x])=>k+' '+x.join('/')).join(' ; ');return [dire('Banc'+(v.la&&v.la!=='duel'?' ('+v.la+')':'')+', cran '+v.n,v.r),...(v.c&&Object.keys(v.c).length?[dire('Banc à chaud',v.c)]:[]),...(v.s&&Object.keys(v.s).length?[dire('Banc, chez lui',v.s)]:[])]}
}
//@@ bande.js
'use strict'
// (orage, corbeaux, roche, étoffe, gradins) et le même orchestre que le film d'arrivée ; partition, outils et sources dans atelier/entrees, licences dans entrees-LICENSE.txt.
const bande18={joue:null,sourd:false,octets:{},vives:{},rates:{},volume:.66,
 fiches:{foudre:[3.80,8.3,3.36],foudreC:[1.50,4.6,1.40],ciel:[2.84,8.3,2.24],cielC:[1.08,4.5,.96],statue:[3.88,8.6,3.60],statueC:[1.92,5.3,1.70],corbeaux:[3.88,7.9,3.34],corbeauxC:[2.28,5.2,2.12],cape:[4.24,8,3.34,3.68],capeC:[2.54,5,1.88,2.00],petales:[3.84,8.2,3.24],petalesC:[2,4.6,1.86],
  banniere:[3.76,8.2,3.48],banniereC:[.92,4.6],foule:[3.94,8,3.48],fouleC:[2.6,4.8],tambour:[3.78,7.9,3.36],tambourC:[2.32,5.2],geant:[3.66,7.7,3.22],geantC:[2.4,4.8],compagnon:[4.02,7.9,3.04,3.30],seul:[3.46,7.9,3.14],compagnonC:[1.22,4.8],base:[1.76,4.2],herse:[2.25,5.6],fer:[0,3.2],gestes:[0,24.1]},
 gestes:{tambour:[.1,1],pouls:[1.22,.42],pouls2:[1.76,.4],coeur:[2.28,.7],pas:[3.1,.55],pied:[3.77,1.2],gant:[5.09,.6],lame:[5.81,1.3],yeux:[7.23,1.7],etoffe:[9.05,.8],camp:[9.97,.8],montee:[10.89,.5],separe:[11.51,.7],plaque:[12.33,.5],garde:[12.95,1.5],
  chienA:[14.57,.75],chienB:[15.44,.8],chatA:[16.36,.85],chatB:[17.33,.9],renardA:[18.35,.7],renardB:[19.17,.75],hibouA:[20.04,1],hibouB:[21.16,.85],dragonA:[22.13,.85],dragonB:[23.1,.95]}}
{
 const B=bande18,A=apparat,F=B.fiches,BLANC=.08,entendu=audioOn
 audioOn=()=>!B.sourd&&entendu()
 let enRoute=null,decode=null,voulus=[],bus=null,reste=null
 const lire=n=>{if(enRoute||B.octets[n]||B.rates[n]>2||typeof fetch!=='function'||typeof location!=='object'||location.protocol==='file:')return;enRoute=n;const rate=()=>{B.rates[n]=(B.rates[n]||0)+1};fetch('e-'+n+'.mp3?v=82',{priority:'low'}).then(r=>r.ok?r.arrayBuffer():null).then(o=>{if(o)B.octets[n]=o;else rate()},rate).finally(()=>{enRoute=null;B.veiller()})}
 B.recevoir=(n,b)=>{const k=min(b.length,floor(b.sampleRate*.1)),x=new Float32Array(k);if(b.copyFromChannel)b.copyFromChannel(x,0);else x.set(b.getChannelData(0).subarray(0,k));let haut=0,i=0;for(let q=0;q<k;q++)haut=max(haut,abs(x[q]));while(i<k&&abs(x[i])<haut*.35)i++;return B.vives[n]={b,de:i/b.sampleRate+BLANC}}
 const decoder=n=>{if(decode||B.vives[n]||!B.octets[n]||!sound||typeof ouverture16==='object'&&ouverture16.calme&&!ouverture16.calme())return;decode=n;new Promise((ok,non)=>{const p=sound.decodeAudioData(B.octets[n].slice(0),ok,non);p?.catch?.(non)}).then(b=>B.recevoir(n,b),()=>{delete B.octets[n];B.rates[n]=(B.rates[n]||0)+1}).finally(()=>{decode=null;B.veiller()})}
 const accompagne=p=>p===a&&(a.look?.compagnon||'seul')!=='seul'
 B.nom=(cle,E,p)=>{const n=E&&E!==entrees9[cle]?cle+'C':cle==='compagnon'&&p&&!accompagne(p)?'seul':cle;return F[n]&&!R.software?n:null}
 B.aVenir=()=>{const L=['gestes','fer'];for(const p of [a,...fighters.filter(p=>p!==a)]){if(p.absent)continue;const cle=A.de(p),n=B.nom(cle,p===a?entrees9[cle]:entrees9[cle]?.court||entrees9[cle],p);if(n&&!L.includes(n))p===a?L.unshift(n):L.push(n)}if(typeof entree==='object'&&!entree.faite)L.push('herse');return L}
 B.vouloir=L=>{voulus=L;B.veiller()}
 B.veiller=()=>{
  const L=[...voulus,...(typeof roam==='object'&&roam.active&&!stage?[]:B.aVenir())];for(const n in B.vives)if(!L.includes(n)&&B.joue?.n!==n&&reste?.n!==n)delete B.vives[n]
  const m=L.find(n=>!B.vives[n]&&B.octets[n]);if(m)decoder(m);const q=L.find(n=>!B.octets[n]&&!(B.rates[n]>2));if(q)lire(q)
 }
 const ici=()=>sound.currentTime,vers=()=>{if(bus?.s!==sound||bus.m!==master){const g=sound.createGain();g.gain.value=B.volume/1.55;g.connect(master);bus={s:sound,m:master,g}}return bus.g}
 const poser=(n,de,fondu)=>{const v=B.vives[n],q=sound.createBufferSource(),g=sound.createGain(),i=ici()+.012;q.buffer=v.b;g.gain.setValueAtTime(fondu?.0001:1,i);if(fondu)g.gain.linearRampToValueAtTime(1,i+fondu);q.connect(g);g.connect(vers());q.start(i,v.de+max(0,de));const o={n,q,g,i,de};q.onended=()=>{try{g.disconnect()}catch{}if(reste===o)reste=null};return o}
 const eteindre=(o,d=.08)=>{if(!o||o.mort)return;o.mort=true;try{const n=ici(),v=o.g.gain.value;o.g.gain.cancelScheduledValues?.(n);o.g.gain.setValueAtTime(v,n);o.g.gain.linearRampToValueAtTime(.0001,n+d);o.q.stop(n+d+.03)}catch{}}
 B.eteindre=(d=.25)=>{eteindre(B.joue?.o,d);eteindre(reste,d);reste=null;if(B.joue)B.joue.o=null}
 const place=(S,n,x)=>{const c=F[n][0];return S.t0<c?c-(c-S.t0)/S.v+x:S.t0+x}
 const suivre=(S,x)=>{
  let J=B.joue;if(J?.S!==S){J=B.joue={S,n:S.n18,o:null,vu:0,cale:-1,sauts:[0,0]}}
  J.vu=performance.now();if(!entendu())return
  const muet=S.X>=F[J.n][2]&&S.X<(F[J.n][3]??F[J.n][0]);fond(muet?.03:.4)
  const p=place(S,J.n,x);if(!J.o){if(B.vives[J.n]&&(J.parti||x<.05||S.X<F[J.n][0]-.25)){eteindre(reste,.5);reste=null;if(!J.parti)rumeur.taire?.(.14);J.o=poser(J.n,p,p>.03||J.parti?.05:0);J.parti=true}return}
  const e=ici()-J.o.i+J.o.de-p;if(abs(e)>(muet?.028:.25)&&J.sauts[+muet]<3+muet&&ici()-J.cale>.12&&p<F[J.n][1]-.1){J.cale=ici();J.sauts[+muet]++;eteindre(J.o,.03);J.o=poser(J.n,p,muet?.012:.04)}
 }
 const fond=k=>{if((rumeur.fond??1)===k)return;rumeur.fond=k;try{rumeur.respirer?.(0)}catch{}}
 const debut=A.debut,pas=A.pas,fin=A.fin
 A.debut=(p,d,cle=A.de(p))=>{
  if(B.joue)quitter();const n=B.nom(cle,A.version(cle,d),p),la=!!n&&!!(B.vives[n]||B.octets[n]||enRoute===n);B.sourd=la;let S;try{S=debut(p,d,cle)}finally{B.sourd=dansPas&&la}
  S.n18=la?n:null;if(la){suivre(S,0);if(!B.vives[n])B.vouloir([n])}return S
 }
 A.pas=(p,x,k)=>{const S=A.en;if(!S?.n18||S.p!==p)return pas(p,x,k);if(!B.vives[S.n18]&&!B.joue?.parti&&x>1.1){S.n18=null;B.joue=null;B.sourd=false;fond(1);return pas(p,x,k)}
  const de=B.sourd;B.sourd=true;try{pas(p,x,k)}finally{B.sourd=de}if(k>0)suivre(S,x)}
 const quitter=()=>{const J=B.joue;B.joue=null;B.sourd=false;fond(1);if(!J?.o)return;if(J.S.X>J.S.E.T-.35){eteindre(reste,.3);reste=J.o}else eteindre(J.o,.22)}
 A.fin=p=>{const S=A.en;fin(p);if(B.joue&&A.en!==B.joue.S)quitter()}
 let dansPas=false,H=null;const image=step;step=d=>{dansPas=true;B.sourd=!!(B.joue||H?.o);try{image(d)}finally{dansPas=B.sourd=false}}
 B.geste=(nom,force=1)=>{
  if(B.joue)return true;if(A.en&&!A.en.n18)return false
  const seul=nom==='fer',v=B.vives[seul?'fer':'gestes'];if(!v||!entendu())return false
  return morceau(v,seul?[0,F.fer[1]]:B.gestes[nom],force)
 }
 const morceau=(v,[de,d],force)=>{try{const q=sound.createBufferSource(),g=sound.createGain();q.buffer=v.b;g.gain.value=force;q.connect(g);g.connect(vers());q.start(ici()+.004,v.de+de,d);q.onended=()=>g.disconnect()}catch{return false}return true}
 B.voix=(nom,force=1)=>{const v=B.vives.gestes,G=B.gestes[nom];return !!v&&!!G&&entendu()&&morceau(v,G,force)}
 const S9=parade.son,vieux={...S9},un=(k,nom,f=v=>v)=>{S9[k]=(...l)=>{if(!B.geste(nom,f(...l)))vieux[k](...l)}}
 un('tambour','tambour',(v=1)=>.85*v);un('coeur','coeur',(v=1)=>v);un('etoffe','etoffe',(v=1)=>v);un('fer','fer');un('montee','montee',(d,v=.13)=>min(1,v*8))
 {const p0=parade.pouls;parade.pouls=(x,b9,s)=>{if(!B.vives.gestes||A.en&&!A.en.n18)return p0(x,b9,s);const n=floor(x/b9+1e-6);if(n===s.pouls)return;s.pouls=n;if(n>0&&!B.joue&&!reste)B.geste(n%2?'pouls2':'pouls')}}
 B.muet=f=>{const de=B.sourd,n=quiEntre();B.sourd=!!n&&!!B.vives[n];try{f()}finally{B.sourd=de}}
 const quiEntre=()=>B.nom(A.de(a),entrees9[A.de(a)],a)
 B.herse=x=>{if(H?.non)return false;if(!H){if(!B.vives.herse||!entendu()||!quiEntre()||x>.3){H={non:true};return false}H={o:poser('herse',x,x>.03?.05:0)}}else if(H.o){const e=ici()-H.o.i+H.o.de-x;if(abs(e)>.13&&x<4){eteindre(H.o,.03);H.o=poser('herse',x,.03)}}H.vu=performance.now();return true}
 B.tient=()=>!!H?.o
 B.herseFinie=()=>{if(H?.o){eteindre(reste,.1);reste=H.o}H=null}
 listeners.push((name,e)=>{
  if(name==='entree'&&e.acte==='passe'){B.eteindre(.25);eteindre(H?.o,.25);H=null}
  if(name==='round'){H=null;if(!stage)B.eteindre(.2)}
  if(name==='round'||name==='end'||name==='town'||name==='ready'||name==='essai'){voulus=[];B.veiller()}
 })
 if(typeof setInterval==='function'&&typeof document==='object'&&typeof performance==='object'){
  setInterval(()=>{const n=performance.now(),J=B.joue;if(J?.o&&n-J.vu>240){eteindre(J.o,.08);J.o=null}if(H?.o&&n-H.vu>240){eteindre(H.o,.08);H.o=null}if(J&&!J.o&&!A.en){B.joue=null;fond(1)}},120)
  setInterval(()=>{if(!document.hidden&&!B.joue)B.veiller()},900)
 }
}
//@@ machinerie.js
'use strict'
const machinerie18={vague:{value:null},pied:{value:null},grandes:{}}
if(!R.software&&layered){
 const M18=machinerie18,A=apparat,L=entrees9,R9=reveils,{etape,alea}=A.outils
 M18.vague.value=new T.Vector4(0,0,.2,1);M18.pied.value=new T.Vector4(9,0,0,0)
 coulisses.file.push(()=>{
  const faits=new Set(),mal=[],change=(s,de,vers)=>{if(!s.includes(de))mal.push(de.slice(0,40));return s.replace(de,vers)}
  for(const q of tribunes.secteurs)for(const m of q.peuple||[]){if(faits.has(m)||!m.onBeforeCompile)continue;faits.add(m);const f0=m.onBeforeCompile,k0=m.customProgramCacheKey;m.customProgramCacheKey=()=>k0.call(m)+'+18';m.needsUpdate=true;m.onBeforeCompile=(s,r)=>{
   f0.call(m,s,r);s.uniforms.uVague18=M18.vague;s.uniforms.uPied18=M18.pied;let v=s.vertexShader
   v=change(v,'vec3 teinte(float c)',`uniform vec4 uVague18,uPied18;
    float loin18(float h){return atan(sin(h-uVague18.x),cos(h-uVague18.x))*(uVague18.w<0.?-1.:1.);}
    float vague18(float h){float e=loin18(h);return uVague18.y*(e>0.?smoothstep(uVague18.z,0.,e):smoothstep(-uVague18.z*abs(uVague18.w),-uVague18.z*.4,e));}
    float crete18(float h){float e=loin18(h)/uVague18.z+.45;return uVague18.y*exp(-e*e*1.3);}
    vec3 teinte(float c)`)
   v=change(v,'vague=uOla.y*smoothstep(.62,.0,ecart(h,uOla.x));','vague=max(uOla.y*smoothstep(.62,.0,ecart(h,uOla.x)),vague18(h)),reflet18=crete18(h-.035*(fract(phase*2.9)-.5));float u18=(uPied18.x-.035*fract(phase*5.3)-.05*ecart(h,uPied18.z))/.27,saut18=uPied18.y*(1.-.8*step(6.5,metier)*step(metier,7.5))*max(0.,4.*u18*(1.-u18))*step(0.,u18)*step(u18,1.);')
   v=change(v,'float debout=max(1.-etat.x,','float debout=max(max(1.-etat.x,uPied18.w*step(fract(phase*3.7),.94)),')
   v=change(v,'q.y+=debout*.2+bond+.06*sursaut;','q.y+=debout*.2+bond+.06*sursaut+saut18+.30*reflet18*(1.-.8*noble);')
   v=change(v,'float o=clarte*etat.w;vA=c*o;','vec3 o=clarte*etat.w*(vec3(1.)+reflet18*vec3(1.7,1.25,.65)+.85*vague18(h));vA=c*o;')
   s.vertexShader=v;if(mal.length&&!M18.mal){M18.mal=mal;console.error('machinerie : le public a changé',mal.join(' | '))}}}
 })
 M18.azimut=(q,o=R9.oeil,r=23)=>{const dx=q.x-o.x,dz=q.z-o.z,a9=dx*dx+dz*dz||1e-6,b9=o.x*dx+o.z*dz,k=(sqrt(max(0,b9*b9-a9*(o.x*o.x+o.z*o.z-r*r)))-b9)/a9;return atan2(o.x+dx*k,o.z+dz*k)}
 M18.calme=()=>{M18.vague.value.set(0,0,.2,1);M18.pied.value.set(9,0,0,0)}
 M18.humeur=(v,chut=0)=>{tribunes.joie[0]=tribunes.joie[1]=v;tribunes.chut=chut}
 {const a0=animate;animate=function(p,d){a0(p,d);const S=A.en;if(S?.p===p&&S.E.apres)S.E.apres(p,S,S.X,d)}}
 {const g0=gait,ha=V(),ch=V(),ge=V(),pl=V(),ax=V();gait=function(p,d,X,Z,height,flop){
   const J=p.jambes18;if(!J){g0(p,d,X,Z,height,flop);return}p.pelvis=mix(p.pelvis,0,.2);p.bond=0;const cs=cos(p.h),sn=sin(p.h)
   for(const l of p.legs){const q=J[l.f<0?0:1],{leg,knee,foot,f}=l,x=cs*(q.x-p.x)-sn*(q.z-p.z),z=sn*(q.x-p.x)+cs*(q.z-p.z);leg.rotation.y=0;leg.position.set(f*.222,0,0);ha.set(p.body.position.x*.66,height+.025,p.body.position.z*.72);ch.set(x-f*.222,.151+q.y+level(q.x,q.z)-p.floor,z)
    ax.copy(ch).sub(ha);const L9=ax.length(),bas=ch.y;let peler=0;if(L9>.655){ch.copy(ha).addScaledVector(ax,.655/L9);ax.copy(ch).sub(ha);if(q.y<.03)peler=Math.asin(clamp((ch.y-bas)/.24,0,.7))}
    pl.set(0,0,-1).projectOnPlane(ge.copy(ax).normalize()).normalize();ge.copy(ha).lerp(ch,.5).addScaledVector(pl,sqrt(max(.002,.34**2-ax.lengthSq()/4)))
    knee.position.copy(ge);l.b.knee.position.copy(ge);foot.position.copy(ch);foot.rotation.set((q.rx||0)-peler,-.08*f,0);jamber13(p,l,ha,ge,ch,pl);if(l.perdu){l.cap.position.copy(ge);l.cap.quaternion.copy(l.thigh.quaternion)}l.px=q.x;l.pz=q.z;l.heading=p.h;l.swing=null}}}
 {const l0=lookAlive;lookAlive=(p,d)=>{l0(p,d);const k=p.regard18;if(k&&p.lids){p.lids.lid.value.set(k[2],k[0],k[1]);p.lids.mood.value.set(k[3],k[4],0,0)}}}
 const qA=new T.Quaternion(),qB=new T.Quaternion(),eA=new T.Euler(),vA=V(),mA=new T.Matrix4(),un9=V(1,1,1)
 const extremes=g=>{const P=g.attributes.position,L=new Set();for(let i=0;i<40;i++){const y=1-2*(i+.5)/40,r=sqrt(1-y*y),h=i*2.39996,d=[r*cos(h),r*sin(h),y];let m=-9,ou=0;for(let k=0;k<P.count;k++){const v=P.getX(k)*d[0]+P.getY(k)*d[1]+P.getZ(k)*d[2];if(v>m){m=v;ou=k}}L.add(ou)}return new Float32Array([...L].flatMap(k=>[P.getX(k),P.getY(k),P.getZ(k)]))}
 const plusBas=(p,m)=>{const B=m.geometry.userData.extremes18??=extremes(m.geometry),E=m.matrixWorld.elements;let bas=9;for(let i=0;i<B.length;i+=3){const x=E[0]*B[i]+E[4]*B[i+1]+E[8]*B[i+2]+E[12],y=E[1]*B[i]+E[5]*B[i+1]+E[9]*B[i+2]+E[13],z=E[2]*B[i]+E[6]*B[i+1]+E[10]*B[i+2]+E[14];bas=min(bas,y-level(x,z))}return bas}
 M18.pointer=(p,cap,haut,{tour=0,sol=0,mord=.015}={})=>{
  const main=p.sword.parent,m=p.weapons?.[p.weapon]?.children[0];if(!main||main===world||!p.sword.visible)return;main.updateWorldMatrix(true,false);main.getWorldQuaternion(qB).invert()
  const poser=h=>{p.sword.quaternion.copy(qB).multiply(qA.setFromEuler(eA.set(h,cap,tour,'YXZ')))};poser(haut)
  if(sol>0&&m){let h=haut;for(let i=0;i<4;i++){p.sword.updateWorldMatrix(false,true);const e=plusBas(p,m)+mord;if(abs(e)<.002)break;h=clamp(h-Math.asin(clamp(e/(allonge9[p.weapon]||1.3),-.6,.6)),-1.5,1.4);poser(h)}poser(mix(haut,h,sol))}
  if(figurines.pret)tenir(p,0)
 }
 const vD=V(),vN=V();M18.relever=(p,marge=.02)=>{const m=p.weapons?.[p.weapon]?.children[0],main=p.sword.parent;if(!m||!p.sword.visible||main===world)return;for(let i=0;i<4;i++){p.sword.updateWorldMatrix(true,true);const e=plusBas(p,m)-marge;if(e>-.002)return;vD.set(0,0,-1).transformDirection(p.sword.matrixWorld);vN.set(-vD.z,0,vD.x);if(vN.lengthSq()<1e-4)return;main.getWorldQuaternion(qB).invert();vN.normalize().applyQuaternion(qB);p.sword.quaternion.premultiply(qA.setFromAxisAngle(vN,Math.asin(clamp(-e/(allonge9[p.weapon]||1.3),0,.6))))}}
 const vB=V();M18.sommet=(m,v)=>{const B=m.geometry.userData.extremes18??=extremes(m.geometry);let h=-99;for(let i=0;i<B.length;i+=3){vB.set(B[i],B[i+1],B[i+2]).applyMatrix4(m.matrixWorld);if(vB.y>h){h=vB.y;v.copy(vB)}}return v}
 M18.ficher=(p,S)=>{p.sword.updateWorldMatrix(true,false);S.fiche18=p.sword.matrixWorld.clone()}
 const tenirLa=(o,M,k)=>{o.parent.updateWorldMatrix(true,false);if(k<1)qB.copy(o.quaternion);mA.copy(o.parent.matrixWorld).invert().multiply(M).decompose(o.position,o.quaternion,vA);if(k<1){o.position.multiplyScalar(k);o.quaternion.slerpQuaternions(qB,qA.copy(o.quaternion),k)}}
 M18.garder=(p,S,k=1)=>{if(!S.fiche18||p.sword.parent===world)return;tenirLa(p.sword,S.fiche18,k)}
 M18.rendreArme=(p,S)=>{if(S)S.fiche18=null;p.sword.position.set(0,0,0);p.sword.scale.copy(un9)}
 const enfonce={hammer:.05,axe:.10,spear:.24}
 M18.planter=(p,S,[x,,z],{cap=0,haut=-1.46,mord}={})=>{
  const m=p.weapons?.[p.weapon]?.children[0],q=new T.Quaternion().setFromEuler(eA.set(haut,S.h+cap,0,'YXZ')),l=V(0,0,-(allonge9[p.weapon]||1.3)).applyQuaternion(q),o=V(x-l.x,S.sol+1.4,z-l.z),M=S.fiche18=new T.Matrix4().compose(o,q,un9);if(!m)return M
  M18.garder(p,S);p.sword.updateWorldMatrix(false,true);o.y-=plusBas(p,m)+(mord??enfonce[p.weapon]??.16);return M.compose(o,q,un9)}
 M18.planterEcu=(p,S,[x,,z],{cap=0,penche=.18,mord=.07}={})=>{
  const m=p.worn?.ecu?.m,q=new T.Quaternion().setFromEuler(eA.set(penche,S.h+cap,0,'YXZ')),o=V(x,S.sol+.6,z),M=S.ecu18=new T.Matrix4().compose(o,q,un9);S.bras18??=p.shield.position.clone();if(!m)return M
  M18.garderEcu(p,S);p.shield.updateWorldMatrix(false,true);o.y-=plusBas(p,m)+mord;return M.compose(o,q,un9)}
 M18.garderEcu=(p,S)=>{if(S.ecu18&&p.shield.parent!==world)tenirLa(p.shield,S.ecu18,1)}
 M18.rendreEcu=(p,S)=>{if(!S?.bras18)return;p.shield.position.copy(S.bras18);p.shield.quaternion.identity();p.shield.scale.copy(un9);S.ecu18=S.bras18=null}
 M18.montrerEcu=(p,k)=>{const o=p.shield;if(k<.01||!o.visible||o.parent!==p.hands[0].hand)return;o.updateWorldMatrix(true,false);vD.set(0,0,-1).transformDirection(o.matrixWorld);vN.setFromMatrixPosition(o.matrixWorld);const e=angleDiff(atan2(R9.oeil.x-vN.x,R9.oeil.z-vN.z),atan2(vD.x,vD.z)),h=clamp(e*.75,-.62,.62)*k;o.parent.getWorldQuaternion(qB).invert();o.quaternion.premultiply(qA.setFromAxisAngle(vN.set(0,1,0).applyQuaternion(qB),h))}
 const vX=V(1,0,0);M18.serrer=(p,qD,qG)=>{if(!figurines.pret||!p.sword.visible)return;for(const [m,o,q,x] of [[p.hands[1],p.sword,qD,0],[p.hands[0],p.shield,qG,-PI/2]]){if(!q||o.parent!==m.hand)continue;m.hand.getWorldQuaternion(qB).invert();o.quaternion.copy(qB).multiply(q);if(x)o.quaternion.multiply(qA.setFromAxisAngle(vX,x))}tenir(p,0)}
 const doigts=new WeakMap(),PH=[{d:[-.038,-.085],f:[-.095,-.012],a:.20},{d:[-.080,-.020],f:[-.075,.070],a:.13},{d:[-.068,.062],f:[.030,.088],a:.22}]
 M18.index=G=>{
  let g=doigts.get(G);if(g)return g;const J=G.attributes.skinIndex,P=G.attributes.position,X=G.index,N=G.attributes.normal,D=G.attributes.dye,T9=[],os=joints.indexOf('fistR');for(let i=0;i<X.count;i+=3)if(J.getX(X.getX(i))===os)T9.push([X.getX(i),X.getX(i+1),X.getX(i+2)])
  const cle=i=>P.getX(i).toFixed(4)+P.getY(i).toFixed(4)+P.getZ(i).toFixed(4),pere=new Map(),tete=k=>{while(pere.get(k)!==k)k=pere.get(k);return k};for(const q of T9){const K=q.map(cle);for(const k of K)if(!pere.has(k))pere.set(k,k);for(const k of K)pere.set(tete(k),tete(K[0]))}
  const boites=new Map();for(const q of T9){const r=tete(cle(q[0])),b=boites.get(r)||boites.set(r,{lo:[9,9,9],hi:[-9,-9,-9]}).get(r);for(const i of q)[P.getX(i),P.getY(i),P.getZ(i)].forEach((v,c)=>{b.lo[c]=min(b.lo[c],v);b.hi[c]=max(b.hi[c],v)})}
  let trouves=0;for(const b of boites.values()){b.ph=b.lo[0]>-.112&&b.hi[0]<-.045&&b.lo[1]>-.125&&b.hi[1]-b.lo[1]<.13?b.hi[2]<.004&&b.lo[2]>-.102&&b.lo[1]<-.09?0:b.lo[2]>.03?2:b.hi[2]>.05&&b.lo[2]<0?1:-1:-1;if(b.ph>=0)trouves|=1<<b.ph}
  const entier=trouves===7,p9=[],n9=[],d9=[],s9=[],chaine=[];{let y=PH[0].d[0],z=PH[0].d[1],cumul=0;for(const h of PH){const l=hypot(h.f[0]-h.d[0],h.f[1]-h.d[1]),a0=atan2(h.f[1]-h.d[1],h.f[0]-h.d[0]);cumul+=h.a;const a1=PI-cumul;chaine.push({y,z,w:a1-a0,dy:h.d[0],dz:h.d[1]});y+=cos(a1)*l;z+=sin(a1)*l}}
  const pose=(i,h,G9=G)=>{const P9=G9.attributes.position,N9=G9.attributes.normal,D9=G9.attributes.dye;let x=P9.getX(i),y=P9.getY(i),z=P9.getZ(i),a=N9.getX(i),b=N9.getY(i),c=N9.getZ(i);if(h>=0){const q=chaine[h],co=cos(q.w),si=sin(q.w),u=y-q.dy,v=z-q.dz;y=q.y+co*u-si*v;z=q.z+si*u+co*v;const e=co*b-si*c;c=si*b+co*c;b=e}p9.push(x,y,z);n9.push(a,b,c);d9.push(D9.getX(i),D9.getY(i),D9.getZ(i));s9.push(os,0,0,0)}
  for(const q of T9){const h=entier?boites.get(tete(cle(q[0]))).ph:-1;for(const i of q)pose(i,h)}
  if(!entier){const F=figurine('suit',0)||G,X2=F.index,J2=F.attributes.skinIndex,P2=F.attributes.position,ton=D.getX(T9[0]?.[0]||0);for(let i=0;i<X2.count;i+=3){const K=[0,1,2].map(k=>X2.getX(i+k));if(J2.getX(K[0])!==os)continue;const c=[0,1,2].map(k=>K.reduce((s,j)=>s+P2.array[j*3+k],0)/3),h=c[0]>-.050||c[0]<-.103||c[1]>.03?-1:c[2]>.045&&c[1]>-.085?2:c[2]>-.012&&c[1]<-.045&&c[2]<.08?1:c[2]>-.098&&c[1]<-.03&&c[2]<-.004?0:-1;if(h<0)continue;const n=d9.length/3;for(const j of K)pose(j,h,F);for(let k=n;k<n+3;k++)d9[k*3]=ton}}
  g=new T.BufferGeometry();for(const [k,x,w] of [['position',p9,3],['normal',n9,3],['dye',d9,3],['skinIndex',s9,4]])g.setAttribute(k,new T.Float32BufferAttribute(x,w));g.userData.entier=entier;doigts.set(G,g);return g
 }
 let main18=null;coulisses.file.push(()=>{main18=M18.main=new T.Mesh(new T.BufferGeometry(),a.cloak);main18.frustumCulled=false;main18.castShadow=true;main18.visible=false})
 const xA=V(),yA=V(),zA=V()
 M18.lever=(p,axe,dos)=>{const m=main18,o=p.hands[1];if(!m||p.outfit!=='armure'||!p.suit?.geometry)return false;if(m.parent!==p.body)p.body.add(m);m.geometry=M18.index(p.suit.geometry);m.material=p.suit.material;m.visible=true;yA.copy(axe).normalize().negate();zA.copy(dos).negate();zA.addScaledVector(yA,-zA.dot(yA)).normalize();xA.crossVectors(yA,zA);m.quaternion.setFromRotationMatrix(mA.makeBasis(xA,yA,zA));m.position.copy(o.hand.position);o.b.fist.scale.set(.001,.001,.001);return true}
 M18.baisser=p=>{if(main18?.parent){main18.parent.remove(main18);main18.visible=false}p.hands[1].b.fist.scale.set(1,1,1)}
 const grande=k=>!!M18.grandes[k]&&A.en?.cle===k&&!!L[k].court&&A.en.E===L[k]
 {const a0=parade.aide;parade.aide=k=>k===undefined?(grande(A.en?.cle)?(A.en.flou18||0)>.02:a0()):grande(k)?false:a0(k)}
 if(typeof coiffe13==='object'){const h0=coiffe13.pour.has.bind(coiffe13.pour);coiffe13.pour.has=k=>h0(k)||grande(k)}
 {const p0=parade.prises;parade.prises=(p,...q)=>{const k=A.de(p);if(!M18.grandes[k])return p0(p,...q);if(A.longue(p))return [];const E=L[k];if(!E?.court)return p0(p,...q);L[k]=E.court;try{return p0(p,...q)}finally{L[k]=E}}}
 {const v0=A.vue;A.vue=(p,x,cote)=>{const r=v0(p,x,cote);if(grande(A.en?.cle)||M18.grandes[A.en?.cle]){const y=level(r.p[0],r.p[2])+.11;if(r.p[1]<y)r.p[1]=y}return r}}
 M18.nettete=S=>{parade.flou=S.flou18||0;if(parade.sujet&&S.flou18>.02)Object.assign(parade.sujet,{d:S.point18||0,r:4.4})}
 M18.sable=(cle,u,{tete='',hauteur='return 0.;',couleur='return vec3(1.);',mouille='',fondu=0})=>{
  const q=piste.sol.material,m=new T.MeshLambertMaterial({color:0xffffff,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),F=`${tete}\nfloat haut18(vec2 P,vec2 q){${hauteur}}`;m.customProgramCacheKey=()=>'sable18'+cle
  m.onBeforeCompile=(s,r)=>{q.onBeforeCompile.call(m,s,r);Object.assign(s.uniforms,u);const mal=[],change=(t9,de,vers)=>{if(!t9.includes(de))mal.push(de);return t9.replace(de,vers)}
   s.vertexShader=change(change(s.vertexShader,'void main() {',`attribute vec2 trait;varying vec2 vTrait;${F}\nvoid main() {`),'#include <begin_vertex>','#include <begin_vertex>\nvTrait=trait;transformed.y+=haut18((modelMatrix*vec4(position,1.)).xz,trait);')
   let f9=change(s.fragmentShader,'void main() {',`varying vec2 vTrait;${F}\nvec3 ton18(vec2 P,vec2 q){${couleur}}${mouille?`\nfloat eau18(vec2 P,vec2 q){${mouille}}`:''}\nvoid main() {`)
   f9=change(f9,'NmS=normalize(vec3(dh.x*dPy.y-dh.y*dPx.y,det,dh.y*dPx.x-dh.x*dPy.x)*sign(det));','NmS=normalize(vec3(dh.x*dPy.y-dh.y*dPx.y,det,dh.y*dPx.x-dh.x*dPy.x)*sign(det));{vec2 tx=dFdx(vTrait),ty=dFdy(vTrait);float dt=dPx.x*dPy.y-dPx.y*dPy.x,h0=haut18(P,vTrait),e9=.006;if(abs(dt)>1e-12){vec2 qx=(tx*dPy.y-ty*dPx.y)/dt,qz=(ty*dPx.x-tx*dPy.x)/dt;vec2 g9=vec2(haut18(P+vec2(e9,0.),vTrait+qx*e9),haut18(P+vec2(0.,e9),vTrait+qz*e9))-h0;NmS=normalize(vec3(NmS.x-NmS.y*g9.x/e9,NmS.y,NmS.z-NmS.y*g9.y/e9));}}');f9=change(f9,'diffuseColor.rgb=mix(sableC,dallage,inc*.93);','diffuseColor.rgb=mix(sableC,dallage,inc*.93)*ton18(P,vTrait);')
   if(fondu)f9=f9.replace('void main() {','void main() {\n{float b18=max(abs(vTrait.x),abs(vTrait.y))+.46*(texture2D(uVoile,vLieu.xz*.55).r-.5)+.14*(texture2D(uVoile,vLieu.xz*3.1).g-.5);if(b18>.90-.16*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;}')
   if(mouille)f9=change(f9,',flaque=smoothstep(.80,.88,mouille);',';mouille=max(mouille,eau18(P,vTrait));float flaque=smoothstep(.80,.88,mouille);')
   if(mouille)f9=f9.replace('-mouille*.35);','-mouille*.35)*(1.-smoothstep(.40,.72,eau18(P,vTrait)));')
   s.fragmentShader=f9;if(mal.length)console.error('machinerie : le sable a changé',mal.join(' | '))}
  return m}
 const uCentre={value:new T.Vector4()},uOnde={value:new T.Vector4(0,0,0,5)};let onde18=null
 coulisses.file.push(()=>{
  const V9=[],P=[],N9=[],I=[],nt=108,L9=[];for(let j=0;j<=13;j++)L9.push([0,j/13]);for(let j=0;j<=26;j++)L9.push([1,j/26]);L9.forEach(([q,v],j)=>{for(let i=0;i<=nt;i++){const h=i*tau/nt;P.push(sin(h),0,cos(h));N9.push(0,1,0);V9.push(q,v);if(j<L9.length-1&&L9[j+1][0]===q&&i<nt){const a=j*(nt+1)+i,b=a+nt+1;I.push(a,b,a+1,a+1,b,b+1)}}})
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N9,3));g.setAttribute('trait',new T.Float32BufferAttribute(V9,2));g.setIndex(I)
  const m=M18.sable('onde',{uCentre,uOnde,uBlanc:fumees.blanc},{tete:`uniform float uBlanc;uniform vec4 uCentre,uOnde;
     float cret18(float d,float l){return d>0.?exp(-d*d/(l*l*.45)):exp(-d*d/(l*l*1.9));}`,
    hauteur:`vec2 v=P-uCentre.xz;float r=length(v),n=textureLod(uVoile,P*.55,0.).r,k=mix(textureLod(uVoile,P*3.7,0.).g,textureLod(uVoile,P*1.3,0.).g,uBlanc),d=r-uOnde.x-(n-.5)*.34;float o=uOnde.y*(cret18(d,.36)*(.62+.76*n)*(.86+.28*k)+.34*cret18(d+1.05,.30)*(.5+n)+.15*cret18(d+1.95,.26));
     float l=smoothstep(.74,1.15,r)*smoothstep(uOnde.w,uOnde.w*.52,r)*smoothstep(-.35,-1.1,d),e=.5+.5*cos((r+(n-.5)*.20)*15.7);return .0035+o+uOnde.z*l*e*e*(.35+1.15*n)*(.8+.4*k);`,
    couleur:'float h=haut18(P,q)-.0035;return mix(vec3(1.),mix(vec3(.88,.82,.78),vec3(1.),uBlanc),clamp(h*7.,0.,.7));'})
  const f0=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{f0(s,r);s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat r18=trait.x<.5?(uOnde.z<.001?0.:mix(.62,uOnde.w,trait.y)):max(.30,uOnde.x+mix(-uCentre.w,.95,trait.y));transformed.xz=uCentre.xz+position.xz*r18;transformed.y=uCentre.y;').replace('haut18((modelMatrix*vec4(position,1.)).xz,trait)','haut18(transformed.xz,trait)')
   s.fragmentShader=s.fragmentShader.replace('void main() {','void main() {\nif(length(vLieu.xz)>20.35)discard;')}
  onde18=M18.nappe=new T.Mesh(g,m);onde18.receiveShadow=true;onde18.userData.sol18=true;onde18.frustumCulled=false;onde18.visible=false;world.add(onde18)})
 M18.rider=(ou,front=0,haut=0,rides=0,{jusque=5.4,traine=2.35}={})=>{if(!onde18)return;ou=haut>.001||rides>.001?ou:null;onde18.visible=!!ou;if(ou){uCentre.value.set(ou[0],ou[1],ou[2],traine);uOnde.value.set(front,haut,rides,jusque)}}
 let feu18=null;coulisses.file.push(()=>{feu18=M18.etoile=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,uniforms:{ou:{value:V()},k:{value:new T.Vector2(1,1)},teinte:{value:new T.Color()}},
  vertexShader:'uniform vec3 ou;uniform vec2 k;varying vec2 q;void main(){q=position.xy;vec4 v=viewMatrix*vec4(ou,1.);v.xyz*=1.-.12/max(.3,-v.z);v.xy+=q*k.x;gl_Position=projectionMatrix*v;}',
  fragmentShader:'uniform vec2 k;uniform vec3 teinte;varying vec2 q;void main(){float r=length(q),c=exp(-r*r*46.)+.30*exp(-r*r*7.)*(1.-r),b=exp(-abs(q.x)*46.)*exp(-abs(q.y)*4.2)+exp(-abs(q.y)*46.)*exp(-abs(q.x)*4.2);float e=(c+b*.9)*smoothstep(1.,.55,r)*k.y;if(e<.004)discard;gl_FragColor=vec4(mix(teinte,vec3(1.),min(1.,c*.9))*e,1.);}'}));feu18.frustumCulled=false;feu18.renderOrder=6;feu18.visible=false;world.add(feu18)})
 M18.eclat=(q,taille,force=1,couleur=0xffd890)=>{if(!feu18)return;feu18.visible=taille>.01&&force>.01;if(!feu18.visible)return;const u=feu18.material.uniforms;u.ou.value.copy(q);u.k.value.set(taille,force);u.teinte.value.setHex(couleur)}
 M18.ici=(S,q)=>{const x=q.x-S.x,z=q.z-S.z,c=cos(S.h),s=sin(S.h);return [x*c-z*s,-x*s-z*c,q.y-S.sol]}
 {const oeil=new T.PerspectiveCamera(),av=V(),ht=V(),dr=V(),ar=V(),v4=new T.Vector4(),m4=new T.Matrix4(),moitie=new T.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),ton=new T.Color();oeil.matrixAutoUpdate=oeil.matrixWorldAutoUpdate=false
  const U9=M18.mire={uMire:{value:null},uMireM:{value:new T.Matrix4()},uMireF:{value:null},uMireD:{value:new T.Matrix4()},uMireO:{value:V()},uMireK:{value:new T.Vector2()}},rts=[null,null]
  const cadrer=(y,bords,marge)=>{const E=camera.matrixWorld.elements;ht.set(E[4],-E[5],E[6]);ar.set(E[8],-E[9],E[10]);dr.crossVectors(ht,ar).normalize();ht.crossVectors(ar,dr);oeil.matrixWorld.makeBasis(dr,ht,ar).setPosition(E[12],2*y-E[13],E[14]);oeil.matrixWorldInverse.copy(oeil.matrixWorld).invert();m4.multiplyMatrices(camera.projectionMatrix,oeil.matrixWorldInverse)
   let x0=9,x1=-9,y0=9,y1=-9;for(const [x,z] of bords){v4.set(x,y,z,1).applyMatrix4(m4);const w=max(.05,v4.w),X=clamp(v4.x/w,-1.1,1.1),Y=clamp(v4.y/w,-1.1,1.1);x0=min(x0,X);x1=max(x1,X);y0=min(y0,Y);y1=max(y1,Y)}
   const mx=(x1-x0)*marge+.02,my=(y1-y0)*marge+.02;x0-=mx;x1+=mx;y0-=my;y1+=my;const sx=2/(x1-x0),sy=2/(y1-y0);oeil.projectionMatrix.set(sx,0,0,-(x0+x1)/(x1-x0),0,sy,0,-(y0+y1)/(y1-y0),0,0,1,0,0,0,0,1).multiply(camera.projectionMatrix);oeil.projectionMatrixInverse.copy(oeil.projectionMatrix).invert()}
  const tirer=(k,W,H,enfants)=>{const rt=rts[k]??=new T.WebGLRenderTarget(W,H,{samples:4,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter}),cible=R.getRenderTarget(),fond=world.background,garde=world.children,lie=world.matrixWorldAutoUpdate,ombres=R.shadowMap.autoUpdate,voile=R.getClearAlpha(),avant=world.onBeforeRender,apres=world.onAfterRender;R.getClearColor(ton)
   const L=[];world.traverseVisible(o=>{if(o.isLight)L.push(o)});world.children=[...L,...enfants];world.background=null;world.matrixWorldAutoUpdate=false;world.onBeforeRender=world.onAfterRender=()=>{};R.setClearColor(0,0);R.shadowMap.autoUpdate=false
   try{R.setRenderTarget(rt);R.clear();R.render(world,oeil)}finally{R.setRenderTarget(cible);world.children=garde;world.background=fond;world.matrixWorldAutoUpdate=lie;world.onBeforeRender=avant;world.onAfterRender=apres;R.setClearColor(ton,voile);R.shadowMap.autoUpdate=ombres}return rt.texture}
  M18.mirer=(S,y,bords,sauf)=>{const p=S.p;if(shadowSun&&!shadowSun.shadow.map)return;p.root.updateMatrixWorld(true)
   if(!U9.uMireF.value){const caches=[...sauf,p.root,p.shadow,skyDome].filter(o=>o?.visible);for(const o of caches)o.visible=false;cadrer(y,bords,.30);try{U9.uMireF.value=tirer(1,512,256,world.children.filter(o=>!o.isLight&&o.visible))}finally{for(const o of caches)o.visible=true}U9.uMireD.value.copy(moitie).multiply(oeil.projectionMatrix).multiply(oeil.matrixWorldInverse);U9.uMireO.value.setFromMatrixPosition(oeil.matrixWorld)}
   cadrer(y,bords,.16);const L=[];p.root.traverseVisible(o=>{if(o.frustumCulled){o.frustumCulled=false;L.push(o)}});try{U9.uMire.value=tirer(0,768,448,[p.root])}finally{for(const o of L)o.frustumCulled=true}U9.uMireM.value.copy(moitie).multiply(oeil.projectionMatrix).multiply(oeil.matrixWorldInverse);U9.uMireK.value.x=1}
  M18.rts18=rts;M18.ternir=()=>{rts.forEach((q,i)=>{q?.dispose();rts[i]=null});U9.uMire.value=U9.uMireF.value=null;U9.uMireK.value.x=0}}
 M18.flouter=(p,oui)=>{const o=oui?land:world;for(const m of [p.root,p.shadow]){if(m.parent!==o)o.add(m);if(oui)m.updateMatrixWorld(true)}}
 M18.bete=(p,cacher)=>{if(p!==a||typeof escorte!=='object'||!escorte.avec)return;const q=pals.get(a);if(q&&cacher)q.g.visible=false}
 {const {mouler,mode,souffle,masse,al}=grenier,va=(k,e=.5)=>k*al(1-e,1+e)
  mouler('clameur18',2.1,0.17,2,x=>{for(const [lo,hi,k,a9,d9,r9] of [[420,820,2.3,.045,.75,9],[760,1300,1.9,.030,.62,12],[1500,2300,.85,.025,.50,15],[2500,3600,.45,.03,.40,19],[180,420,1.5,.06,.70,6]])souffle(x,al(0,.05),{a:a9,d:d9*al(.85,1.1),lo:lo*al(.94,1.06),hi:hi*al(.94,1.06),k,rude:r9*al(.8,1.2)})
   for(let i=0;i<20;i++){const q=.02+.9*al(0,1)**1.6,f=al(190,460),d9=al(.07,.16),k=va(.18);for(let h=1;h<5;h++)mode(x,q,f*h*al(.995,1.005),d9*(h<3?1:.6),k*[1,.9,1.1,.6][h-1])}
   for(let i=0;i<3;i++){const q=.25+.6*al(0,1),f=al(1900,2600);masse(x,q,f,f*al(1.25,1.5),al(.10,.18),.10);masse(x,q+.16,f*1.4,f*.9,.12,.08)}})}
 M18.loger=(L9=[a,b].map(p=>[p,A.de(p)]))=>{for(const [p,k] of L9){const G=M18.grandes[k];if(!G||!A.longue(p))continue;if(G.sons?.some(q=>grenier.garnir?.(q)))return true;if(G.preparer?.(p))return true}return false}
 M18.voile=k=>{if(veiled)while(M18.loger([[a,k]]));}
 M18.bruit=(S,k,o)=>R9.bruit(k,S.son9?{...o,vers:S.son9.g}:o)
 coulisses.file.push(()=>{if(typeof aisance!=='object'||!aisance.loge)return;const l0=aisance.loge;aisance.loge=()=>l0()||!!figurines.pret&&!roam.active&&M18.loger()})
 listeners.push(name=>{if(name==='round'&&coulisses.pret)etaler((function*(){while(M18.loger())yield})(),'machinerie')})
 M18.finir=(p,S)=>{M18.calme();M18.baisser(p);M18.rendreArme(p,S);M18.rendreEcu(p,S);S.flou18=0;p.regard18=p.jambes18=null;M18.eclat(null,0);M18.rider(null);M18.flouter(p,false)}
}
//@@ vivats.js
'use strict'
const vivats18={}
if(machinerie18.pointer){
 const U18=vivats18,M18=machinerie18,A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,canal,etape,alea,secousse,boum,clameur,poussiere,onde,bout,grains}=A.outils,doux=R9.doux
 const lin=c=>{const k=new T.Color(c);return [k.r,k.g,k.b]},mele=(p,q,u)=>p.map((v,i)=>mix(v,q[i],u))
 const capeDe=p=>wares.cape.items[(p===a?myLook():p.look)?.cape]||{main:p.team,second:p.team,hem:gold}
 class Fleur{constructor(){this.P=[];this.N=[];this.K=[];this.I=[]}
  nappe(L9,c){const n0=this.P.length/3,m=L9[0].length;for(const l of L9)for(const q of l){this.P.push(q[0],q[1],q[2]);this.K.push(...q[3]||c)}for(let j=1;j<L9.length;j++)for(let i=1;i<m;i++){const a=n0+(j-1)*m+i-1,b=a+1,d=a+m,e=d+1;this.I.push(a,d,b,b,d,e)}return this}
  petale({tour,ouvre,l,w,roule=.9,creux=.55,y0=0,r0=.004,nu=4,nv=4,cs,cb,ple=0}){
   const X=[sin(tour),0,cos(tour)],Y=[cos(tour),0,-sin(tour)],L9=[];let r=r0,y=y0,av=0;for(let j=0;j<=nv;j++){const v=j/nv,th=ouvre*v**.7+roule*max(0,(v-.62)/.38)**2;if(j){const dv=v-av;r+=sin(th)*l*dv;y+=cos(th)*l*dv}av=v
    const large=w*sin(PI*(.10+.76*v))**.62,rang=[];for(let i=0;i<=nu;i++){const u=i/nu*2-1,e=u*u,bord=v>.99?-.10*l*e+.03*l*(abs(u)<.2?-1:0):0,x=u*large,q=r-creux*e*large+ple*sin(u*5+v*4)*.12*w*v,c=mele(cs,cb,min(1,(.15+.85*v)*(.75+.25*e)));rang.push([X[0]*q+Y[0]*x,y+bord+.10*w*e*v,X[2]*q+Y[2]*x,c])}L9.push(rang)}
   return this.nappe(L9)}
  tige(Q,r,c,n=5){let av=null;const L9=Q.map(([x,y,z],k)=>Array.from({length:n+1},(_,i)=>{const h=i/n*tau,s=typeof r==='function'?r(k/(Q.length-1)):r;return [x+s*cos(h),y,z+s*sin(h),c]}));return this.nappe(L9)}
  feuille(p,h,l,w,c,pen=.7){const X=[sin(h)*cos(pen),sin(pen),cos(h)*cos(pen)],Y=[cos(h),0,-sin(h)],n=5,L9=[];for(let j=0;j<=n;j++){const v=j/n,e=w*sin(PI*min(1,.06+v*.94))**.8*(1-.25*v);L9.push([-1,0,1].map(u=>[p[0]+X[0]*l*v+Y[0]*e*u,p[1]+X[1]*l*v-.35*l*v*v+(u?.22*e:-.05*e),p[2]+X[2]*l*v+Y[2]*e*u,mele(c,[c[0]*1.7,c[1]*1.6,c[2]*1.5],u?.75:0)]))}return this.nappe(L9)}
  geometrie(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.P,3));g.setAttribute('color',new T.Float32BufferAttribute(this.K,3));g.setIndex(this.I);g.computeVertexNormals();return g}
 }
 const rose18=()=>{const F=new Fleur(),r=dice(71),s=lin(0x5c0510),b=lin(0xd0142c),b2=lin(0xee4a52),v=lin(0x2f5a1f),v2=lin(0x1f4417)
  for(let i=0;i<3;i++)F.petale({tour:i*tau/3+.3,ouvre:-.06,l:.078,w:.040,roule:.35,creux:1.1,r0:.006,y0:.010,cs:s,cb:mele(s,b,.65),nu:4,nv:4})
  for(let i=0;i<4;i++)F.petale({tour:i*tau/4+.9+r(-.1,.1),ouvre:.20,l:.092,w:.052,roule:.75,creux:.85,r0:.012,cs:s,cb:b,nu:4,nv:4})
  for(let i=0;i<5;i++)F.petale({tour:i*tau/5+.2+r(-.12,.12),ouvre:.52+r(-.05,.05),l:.104,w:.062,roule:1.15,creux:.60,r0:.012,cs:mele(s,b,.3),cb:mele(b,b2,.55),nu:4,nv:5,ple:.6})
  for(let i=0;i<5;i++)F.petale({tour:i*tau/5+.85+r(-.12,.12),ouvre:1.02+r(-.08,.08),l:.108,w:.066,roule:1.35,creux:.42,r0:.010,cs:mele(s,b,.45),cb:b2,nu:4,nv:5,ple:1})
  for(let i=0;i<5;i++)F.feuille([.008*sin(i*tau/5),.004,.008*cos(i*tau/5)],i*tau/5+.4,.062,.011,v,-.25)
  const T9=Array.from({length:8},(_,i)=>{const u=i/7;return [.050*u*u,-.36*u,.022*sin(u*2.4)]});F.tige([[0,.006,0],...T9.slice(1)],u=>.0125-.0045*u,v2,6)
  for(const [k,h] of [[2,.4],[4,2.9]])F.feuille(T9[k],h,.026,.0055,v2,.5);for(const [k,h,l] of [[3,1.2,.13],[3,2.0,.10],[5,4.2,.12]])F.feuille(T9[k],h,l,.030,v,.35)
  return F.geometrie()}
 const fleur18=()=>{const F=new Fleur(),s=[.30,.30,.30],b=[1,1,1],v=lin(0x2f5a1f);for(let i=0;i<5;i++)F.petale({tour:i*tau/5,ouvre:.95,l:.100,w:.060,roule:.9,creux:.35,cs:s,cb:b,nu:2,nv:3});for(let i=0;i<4;i++)F.petale({tour:i*tau/4+.5,ouvre:.30,l:.080,w:.046,roule:.6,creux:.7,cs:s,cb:[.86,.86,.86],nu:2,nv:2})
  F.tige([[0,.004,0],[.006,-.10,0],[.020,-.21,.004]],.0085,v,3);F.feuille([.008,-.11,0],1.1,.095,.026,v,.4);return F.geometrie()}
 const uX={value:-9},uSol={value:0},VOL=`uniform float uX,uSol;attribute vec4 depart,but,robe;
  float h18(float n){return fract(sin(n*12.9898)*43758.5453);}
  vec3 lieu18(float t,vec4 d,vec4 b){float u=clamp((t-d.w)/b.w,0.,1.),h=1.25*b.w*b.w;vec3 p=mix(d.xyz,b.xyz,u*(1.12-.12*u));p.y=mix(d.y,b.y,u)+h*4.*u*(1.-u)*.62;return p;}
  mat3 tourne18(vec3 a){vec3 c=cos(a),s=sin(a);return mat3(c.y*c.z,c.y*s.z,-s.y,s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y,c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y);}`
 const serie=(g,n)=>{const q=new T.InstancedBufferGeometry();for(const k in g.attributes)q.setAttribute(k,g.attributes[k]);q.setIndex(g.index);for(const k of ['depart','but','robe']){const b=new T.InstancedBufferAttribute(new Float32Array(n*4),4);b.setUsage(T.DynamicDrawUsage);q.setAttribute(k,b)}q.instanceCount=n;return q}
 const translucide='{float d18=max(0.,dot(-normal,normalize(vec3(viewMatrix*vec4(uSoleil18,0.)))));outgoingLight+=diffuseColor.rgb*(.10+.42*d18);}\n#include <opaque_fragment>'
 coulisses.file.push(()=>{
  const O=U18.objets={},cacher=m=>{m.visible=false;m.frustumCulled=false;world.add(m);return m},soleil=s=>{s.uniforms.uSoleil18=airs.uJour;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uSoleil18;').replace('#include <opaque_fragment>',translucide)}
  const mR=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});mR.customProgramCacheKey=()=>'rose18';mR.onBeforeCompile=soleil
  O.rose=cacher(new T.Mesh(rose18(),mR));O.rose.castShadow=true
  const mF=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});mF.customProgramCacheKey=()=>'fleurs18';mF.onBeforeCompile=s=>{Object.assign(s.uniforms,{uX,uSol});soleil(s)
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VOL).replace('#include <beginnormal_vertex>',`float t18=uX-depart.w,g18=robe.w,u18=clamp(t18/but.w,0.,1.),fin18=smoothstep(.90,1.,u18);vec3 a18=vec3(g18*9.+t18*(3.+4.*g18),g18*40.+t18*2.*(g18-.5),t18*(2.+3.*h18(g18*7.)));a18=mix(a18,vec3(1.35+.5*(h18(g18*3.)-.5),g18*40.,.35*(h18(g18*5.)-.5)),fin18);mat3 M18=tourne18(a18);vec3 objectNormal=M18*normal;`)
    .replace('#include <begin_vertex>','vec3 transformed=M18*(position*(.85+.5*h18(g18*11.)))+lieu18(uX,depart,but);transformed.y=max(transformed.y,uSol+.012+.02*h18(g18*13.)*step(.01,position.y));if(t18<0.)transformed=vec3(0.,-60.,0.);').replace('#include <color_vertex>','#include <color_vertex>\nvColor.rgb=color.g>color.r*1.3?color:color*robe.rgb;')}
  O.fleurs=cacher(new T.Mesh(serie(fleur18(),U18.N=170),mF))
  {const n=30,P=[],I=[];for(let i=0;i<=n;i++){P.push(i/n,-1,0,i/n,1,0);if(i<n){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I)
   const m=new T.MeshLambertMaterial({color:0xffffff,side:T.DoubleSide});m.customProgramCacheKey=()=>'serpentins18';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uX,uSol});soleil(s)
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vRobe18;\n'+VOL).replace('#include <beginnormal_vertex>',`float k18=position.x,g18=robe.w,t18=uX-k18*(.34+.22*g18),nait=smoothstep(0.,.10,uX-depart.w-.02);vec3 p18=lieu18(t18,depart,but),q18=lieu18(t18+.03,depart,but),V18=q18-p18;float v18=length(V18);V18=v18>1e-4?V18/v18:vec3(0.,1.,0.);
     vec3 N18=normalize(cross(V18,vec3(.31,.95,.12))),B18=cross(V18,N18);float pose18=smoothstep(.86,1.,(t18-depart.w)/but.w),a18=k18*(17.+9.*h18(g18*3.))+uX*(3.+2.*g18)+g18*40.,r18=(.05+.13*k18)*(1.+.5*h18(g18*9.))*nait;vec3 D18=cos(a18)*N18+sin(a18)*B18,objectNormal=normalize(D18+.35*V18);
     vRobe18=mix(robe.rgb,vec3(1.,.93,.76),step(.5,fract(k18*7.+g18))*step(.45,h18(g18*17.)));`)
     .replace('#include <begin_vertex>',`vec3 transformed=p18+D18*r18+V18*position.y*.023*(1.-.35*k18);transformed.xz+=pose18*.42*k18*vec2(cos(g18*50.+k18*3.),sin(g18*50.+k18*3.));transformed.y=max(transformed.y,uSol+.010+.05*max(0.,sin(a18))*pose18);if(uX<depart.w+.01||uX<depart.w+k18*.02)transformed=lieu18(uX,depart,but)-vec3(0.,60.*step(uX,depart.w),0.);`)
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vRobe18;').replace('#include <color_fragment>','diffuseColor.rgb=vRobe18;')}
   O.serpentins=cacher(new T.Mesh(serie(g,U18.R=70),m))}
  {const n=U18.nS=84,m9=U18.mS=12,P=new Float32Array((n+1)*(m9+1)*3),V9=[],N9=[],I=[];for(let i=0;i<=n;i++)for(let j=0;j<=m9;j++){V9.push(i/n,j/m9*2-1);N9.push(0,1,0);if(i<n&&j<m9){const a=i*(m9+1)+j,b=a+m9+1;I.push(a,a+1,b,a+1,b+1,b)}}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N9,3));g.setAttribute('trait',new T.Float32BufferAttribute(V9,2));g.setIndex(I);const u=O.sillonU={uFront:{value:0}}
   const m=M18.sable('sillon',u,{tete:'uniform float uFront;',
    hauteur:`float a=abs(q.y),n=textureLod(uVoile,P*1.7,0.).r,k=textureLod(uVoile,P*5.3,0.).g+.6*(textureLod(uVoile,P*17.,0.).r-.5),vif=smoothstep(0.,.05,q.x)*smoothstep(0.,.022,uFront-q.x);return .001+vif*(.031*exp(-pow((a-.42+.12*(k-.5))/.20,2.))*(.30+1.25*n)*(.80+.4*k)*smoothstep(1.,.80,a));`,
    couleur:`float a=abs(q.y),vif=smoothstep(0.,.05,q.x)*smoothstep(0.,.022,uFront-q.x);return mix(vec3(1.),vec3(.50,.44,.40),vif*smoothstep(.30,.06,a))*mix(1.,.88,vif*smoothstep(1.,.5,a));`})
   m.side=T.DoubleSide;O.sillon=cacher(new T.Mesh(g,m));O.sillon.receiveShadow=true;O.sillon.userData.sol18=true}
 })
 const {mouler,mode,souffle,masse,al,chance}=grenier,va=(k,e=.5)=>k*al(1-e,1+e)
 mouler('racle18',1.5,0.1,2,x=>{souffle(x,0,{a:.30,d:.42,lo:900,hi:5600,k:1.1,rude:13});souffle(x,.05,{a:.3,d:.4,lo:260,hi:1300,k:1.0,rude:9});souffle(x,0,{a:.2,d:.5,lo:1800,hi:7600,k:1.3,n:520});for(let i=0;i<14;i++){const q=al(.02,1.1);mode(x,q,al(2300,2700),al(.02,.06),va(.10));mode(x,q,al(3900,4700),al(.01,.03),va(.07))}})
 mouler('chut18',.62,0.12,2,x=>{souffle(x,0,{a:.07,d:.13,lo:2300,hi:8200,k:1.7});souffle(x,.02,{a:.09,d:.10,lo:1200,hi:3000,k:.35})})
 mouler('houle18',2.2,.13,2,x=>{for(let i=0;i<3;i++)souffle(x,i*.45,{a:.62,d:.42,lo:260+100*i,hi:820+420*i,k:1.2+.6*i,rude:5+i*2});souffle(x,.5,{a:.9,d:.36,lo:1100,hi:2600,k:.9,rude:9})})
 mouler('pop18',.22,0.13,5,x=>{masse(x,0,al(210,320),90,.018,1.4);souffle(x,0,{a:.0006,d:.007,lo:500,hi:6400,k:2.4});souffle(x,.01,{a:.02,d:.05,lo:1800,hi:7000,k:.5,n:900})})
 mouler('petales18',1.6,0.06,2,x=>{souffle(x,0,{a:.3,d:.32,lo:1500,hi:6800,k:.8,rude:6});souffle(x,.1,{a:.4,d:.3,lo:2600,hi:8000,k:.7,n:240})})
 const Q18=U18.Q={quitte:1.26,plante:3.06,serre:3.22,doigt:[3.12,3.38,3.78,3.90],tait:3.48,coup:3.94,lent:[.15,.07,.20,.70,1.32],pose:5.06,rose:5.78,fin:6.80}
 const GESTE={noms:['rx','ry','rz','tx','ty','bas','py'],
  tour:[[0,2.52],[1.20,2.84],[1.50,3.14],[1.78,3.62],[2.06,4.74],[2.46,5.40],[2.76,5.86],[2.92,6.18],[3.06,tau]],
  cap:[[0,-.40],[1.06,.40],[1.26,.60],[1.50,1.32],[1.78,2.20],[2.04,3.68],[2.44,4.20],[2.74,4.66],[2.88,5.44],[3.00,6.18],[3.06,tau]],
  haut:[[1.20,-.50],[1.42,-.12],[1.62,.34],[1.80,.62],[2.08,.86],[2.46,.62],[2.70,.72],[2.86,1.26],[2.93,.66],[3.0,-1.0],[3.04,-1.42]],
  sol:[[1.08,1],[1.28,0],[2.97,0],[3.05,1]],
  b:[[0,.70,-.06,.20],[1.20,.74,-.02,.20],[1.50,.90,.36,.04],[1.80,.88,.72,-.02],[2.08,.80,.90,-.30],[2.46,.84,.82,-.36],[2.70,.78,.88,-.34],[2.86,.48,1.14,-.28],[2.96,.26,.92,-.50],[3.05,.10,.42,-.58],[3.12,.10,.44,-.57]],
  a:[[0,-.60,.04,-.20],[1.20,-.52,.10,-.34],[1.80,-.66,-.02,.14],[2.50,-.64,-.05,.16],[2.86,-.70,.10,-.08],[3.06,-.58,.04,-.24],[3.12,-.58,.04,-.24]],
  c:[[0,-.14,.10,0,-.18,.12,.06,0],[1.10,-.18,.16,0,-.16,.26,.10,0],[1.32,-.10,.18,0,-.02,.30,.10,0],[1.90,.06,.06,0,.14,.40,.01,.02],[2.60,.14,-.04,0,.18,.16,0,.03],[2.84,.18,0,0,.16,0,0,.04],[3.02,-.24,0,0,-.10,0,.15,-.02],[3.10,-.26,0,0,-.12,0,.17,-.02],[3.32,-.10,.02,0,-.04,0,.06,0]],
  s:[[0,-.04,-.08,.05,.10],[2.84,-.10,-.16,.12,.14]]}
 const LONGUE={cap:[[0,-.30],[1.06,.24],[1.30,.36],[1.48,.62],[1.78,2.20],[2.04,3.68],[2.44,4.20],[2.74,4.66],[2.88,5.44],[2.98,6.18],[3.06,tau]],haut:[[1.20,-.26],[1.32,-.04],[1.50,.98],[1.66,1.12],[1.84,1.06],[2.10,.96],[2.46,.72],[2.70,.78],[2.86,1.26],[2.95,.50],[3.02,-.42],[3.06,-.42]],sol:[[1.08,1],[1.28,0],[2.94,0],[3.00,1]]}
 const partie=(p,k)=>p.armed&&(allonge9[p.weapon]||1.3)>1.7?LONGUE[k]:GESTE[k]
 const FETE={noms:GESTE.noms,
  b:[[3.32,.10,.44,-.57],[3.90,.44,.40,-.50],[4.04,.58,1.18,-.16],[4.80,.60,1.14,-.16],[5.30,.86,.62,-.12],[5.74,.88,.48,-.16],[6.80,.88,.47,-.16]],
  a:[[3.32,-.58,.02,-.24],[3.90,-.62,.10,-.30],[4.06,-.90,.62,.02],[4.80,-.90,.58,.0],[5.36,-.76,.24,-.26],[6.80,-.75,.23,-.27]],
  c:[[3.32,-.10,.02,0,-.02,0,.06,0],[3.90,-.16,0,0,-.06,0,.20,0],[4.04,.20,0,0,.12,0,-.03,.05],[4.80,.17,0,0,.10,0,0,.04],[5.26,.09,0,0,.06,0,.02,.02],[5.66,.07,.02,0,.03,.08,.01,.01],[5.86,.07,.02,0,-.06,.46,.01,.01],[6.22,.07,.02,0,-.06,.46,.01,.01],[6.46,.07,.01,0,.05,.06,0,.01],[6.86,.07,.01,0,.05,.06,0,.01]],
  l:[[3.90,.10,.30],[4.03,.02,1.50],[4.80,.02,1.46],[5.30,-1.05,.62],[5.74,-1.18,.38],[6.80,-1.18,.40]]}
 const PUBLIC=[[0,.97],[2.72,.95],[3.04,.10],[3.16,.10],[3.46,1.13],[3.92,1.13],[3.94,0]],DOIGT=[.03,.575,-.67]
 const YEUX=[[3.12,0,0,1,.2,0],[3.42,0,0,.74,.35,0],[3.50,.085,.004,.70,.35,0],[3.60,.085,.004,.70,.35,0],[3.66,-.085,.004,.70,.35,0],[3.76,-.085,.004,.70,.35,0],[3.82,0,0,.86,.25,0],[3.94,0,0,1,.1,0]]
 const v1=V(),v2=V(),v3=V(),vHaut=V(-.06,1,-.04),vDos=V(.36,.05,-1)
 const doigter=X=>etape(...Q18.doigt.slice(0,2),X)*(1-etape(...Q18.doigt.slice(2),X)),AVANCE=.62
 const saluer={T:Q18.fin,bref:.2,dit:Q18.coup+.42,Q:Q18,gros:false,film:film([0,{a:[-.60,.04,-.20],b:[.74,-.02,.14],l:[0,0]}],[Q18.fin,{}]),
  debut(p,S){
   const O=U18.objets;M18.voile('foule');S.son9=canal();S.feu9={};S.image9=()=>M18.nettete(S);S.suite=0;S.seme=0;S.trace=[];S.flou18=0;S.nez=[-.6,1.3,0];uSol.value=S.sol;uX.value=-9;p.h=S.h+piste(GESTE.tour,S.t0)[0];presente.poser(p,S.x,S.z,p.h);for(const k in O)if(O[k].isMesh)O[k].visible=false
   const c=capeDe(p);S.teintes=[c.main,c.second??c.main,c.hem??0xffcb53,0xfff4e4,0xd8323c];O.sillonU.uFront.value=0},
  pas(p,S,X,d){
   const Q=Q18,u=X-Q.coup,apres=u>=0,bruit=(k,o)=>M18.bruit(S,k,o)
   p.h=S.h+piste(GESTE.tour,X)[0]-(X>=Q.serre?tau:0);tenir(p,X<Q.serre+.10?GESTE:FETE,X);{const k=doigter(X),m=p.mise9;if(m&&k>0)m.b=m.b.map((v,i)=>mix(v,DOIGT[i],k)+(i===1?.07*sin(PI*k)*(X<Q.tait?1:0):0))}
   p.regard18=X>Q.plante&&X<Q.coup?piste(YEUX,X):null
   {const [v,a0,a1,b0,b1]=Q.lent;S.lent=apres?mix(mix(1,v,etape(a0,a1,u)),1,etape(b0,b1,u)):1}if(apres)S.suite+=d*S.lent;uX.value=apres?S.suite+AVANCE:-9
   const tait=etape(Q.doigt[0]+.06,Q.tait,X)*(apres?0:1);M18.humeur(apres?1.5:.2,piste(PUBLIC,X)[0]);if(apres)M18.pied.value.set(S.suite<.5?S.suite*.62+.04:(S.suite-.5)%.62*.55,S.suite<.5?.46:.24*Math.exp(-(S.suite-.5)*.9),S.h,1)
   if(apres)S.une('sonne',Q.coup,()=>{if(typeof cohue==='object')cohue.sonne=t+3})
   const nuit=etape(1.2,1.7,X)*(1-etape(2.80,3.06,X));Object.assign(S.feu9,{hemi:(1-.26*nuit)*mix(1,.62,tait)*(apres?1+.22*Math.exp(-u*3):1),soleil:(1-.36*nuit)*mix(1,.66,tait)*(apres?1+.30*Math.exp(-u*3):1),froid:1,expo:apres?1+.10*Math.exp(-u*4)*(doux?.3:1):1})
   this.sons(p,S,X,bruit);if(p.cape)parade.souffler(p,apres?.95*Math.exp(-S.suite*1.5)+.14:.34*etape(1.4,2.0,X)*(1-etape(2.7,3.0,X)),1);if(apres)p.cime9=[.34*Math.exp(-S.suite*2.4)*cos(S.suite*9),.05*sin(X*3)]
   if(apres)this.fete(p,S,X,d,u)
  },
  sons(p,S,X,bruit){
   const Q=Q18
   S.une('racle',.04,()=>bruit('racle18',{g:.95,v:.86,q:0}));S.une('leve',Q.quitte-.02,()=>{foley(420,1500,1.1,.10);const q=bout(p,1);poussiere(q.x,q.z,{n:4,v:.9,taille:.16,force:.4,haut:.5,rayon:.04})})
   S.une('houle',Q.quitte+.10,()=>bruit('houle18',{g:.95,v:1.1}));for(const [i,x] of [[0,1.62],[1,2.06],[2,2.50]])S.une('oh'+i,x,()=>{const q=bout(p,1);rumeur.jouer?.(i>1?'hourra':'oh',{gain:.20+.10*i,vitesse:.94+.06*i,x:q.x*1.5,z:q.z*1.5})})
   S.une('plante',Q.plante,()=>{const q=bout(p,1);boum(58,.52,.6);foley(1500,240,.16,.34);tone(1180,1160,.9,'sine',.05);tone(1770,1745,.7,'sine',.025);R9.secoue(1.0);poussiere(q.x,q.z,{n:18,v:2.2,taille:.32,force:.5,haut:.5,rayon:.12})})
   S.une('chut',Q.doigt[1]-.04,()=>bruit('chut18',{g:1,v:.92}));S.une('tait',Q.tait,()=>S.son9?.taire(.14));S.une('coeur',Q.tait+.02,()=>parade.son.coeur(.40))
   S.une('coup',Q.coup,()=>{S.son9?.rendre();boum(52,.62,.9);boum(104,.30,.35);foley(2600,420,.6,.40);tone(1320,1290,.8,'sine',.06);bruit('clameur18',{g:1.25});cheer(1.9);rumeur.jouer?.('hourra',{gain:.95,plat:true});rumeur.jouer?.('bravo',{gain:.55,plat:true,attente:.5});rumeur.jouer?.('appel1',{gain:.42,plat:true,attente:.18});R9.secoue(1.3);poussiere(S.x,S.z,{n:22,v:3.4,taille:.46,force:.5,haut:.5,rayon:.4})
    for(let i=0;i<7;i++)bruit('pop18',{g:alea(.35,.8),v:alea(.8,1.25),q:.02+i*.07+alea(.05)})});S.une('petales',Q.coup+.25,()=>bruit('petales18',{g:.9}));S.une('hourra2',Q.coup+1.35,()=>rumeur.jouer?.('hourra',{gain:.5,vitesse:.92,plat:true}));S.une('rose',Q.rose,()=>{tone(1568,1560,.5,'sine',.045);tone(2349,2340,.4,'sine',.02);foley(2600,900,.08,.12)})
  },
  semer(p,S){
   const O=U18.objets,F=O.fleurs.geometry.attributes,G9=O.serpentins.geometry.attributes,lib=S.teintes.map(lin),poser=(B,i,de,vers,t0,vol,c)=>{B.depart.array.set([...de,t0],i*4);B.but.array.set([...vers,vol],i*4);B.robe.array.set([...c,Math.random()],i*4)}
   const gradin=h=>{const r=21.6+alea(3);return [r*sin(h),3.6+(r-21.3)*.66,r*cos(h)]},ombre=(s,f)=>s*.46+f*.89>.2&&abs(s*.89-f*.46)<1.25,la=(s,f,y)=>R9.la(S,s,f,y),derriere=()=>la(alea(-2.2,3.2),alea(-3.4,-.7),.02),dessus=()=>la(alea(-3.6,3.6),alea(4.4,6.4),alea(2.2,4.4))
   const ici=(r0,r1,long)=>{for(let k=0;k<14;k++){const h=alea(tau),r=r0+(r1-r0)*sqrt(alea()),s=r*sin(h),f=r*cos(h)*.85+.35;if(long&&ombre(s,f))continue;const q=la(s,f,0);if(level(q[0],q[2])<S.sol+.05)return [q[0],S.sol+.02,q[2]]}return la(1.6,-1.2,.02)}
   for(let i=0;i<U18.N;i++){const c=lib[[4,3,0,2,1][i%5]];if(i<72)poser(F,i,gradin(S.h+alea(-.85,.85)),ici(.8,3.6),alea(-.14,.42),alea(1.2,1.8),c);else if(i<104)poser(F,i,dessus(),derriere(),alea(-.10,.34),alea(1.1,1.6),c);else poser(F,i,gradin(S.h+alea(-1.1,1.1)),ici(.75,3.4),alea(.65,2.15),alea(1.4,2.1),c)}
   for(let i=0;i<U18.R;i++){const c=lib[i%4];if(i<34)poser(G9,i,gradin(S.h+alea(-.9,.9)),ici(1.0,4.2,1),alea(-.18,.26),alea(1.1,1.7),c);else if(i<48)poser(G9,i,dessus(),derriere(),alea(-.16,.20),alea(1.05,1.5),c);else poser(G9,i,gradin(S.h+alea(-1.1,1.1)),ici(1.1,4.2,1),alea(.7,1.9),alea(1.3,1.9),c)}
   for(const B of [F,G9])for(const k of ['depart','but','robe'])B[k].needsUpdate=true;O.fleurs.visible=O.serpentins.visible=true
   for(let i=0;i<130;i++){const h=alea(tau),r=alea(.5,4.0),c=S.teintes[i%5];grains.jette(5,S.x+sin(h)*r,S.sol+alea(.9,5.0),S.z+cos(h)*r,sin(h)*alea(.1,.9),alea(-.1,.8),cos(h)*alea(.1,.9),alea(.042,.090),alea(2.2,3.6),c)}
   fumees.fleurs?.(S.x,S.z,{n:90,duree:1.3,rayon:3.2})},
  fete(p,S,X,d,u){
   if(!S.seme){S.seme=1;this.semer(p,S)}
   S.pet=(S.pet||0)+d*S.lent*46;while(S.pet>1){S.pet--;const h=alea(tau),r=alea(.4,3.4);grains.jette(5,S.x+sin(h)*r,S.sol+alea(2.2,4.6),S.z+cos(h)*r,alea(-.5,.5),-alea(.1,.7),alea(-.5,.5),alea(.030,.058),alea(1.5,2.5),S.teintes[floor(alea(S.teintes.length))])}
  },
  apres(p,S,X){
   const Q=Q18,O=U18.objets
   if(p.armed){
    if(X<Q.plante){const s=piste(partie(p,'sol'),X)[0];M18.pointer(p,S.h+piste(partie(p,'cap'),X)[0],piste(partie(p,'haut'),X)[0],{sol:s,mord:X>2.5?mix(.02,.16,etape(2.98,3.06,X)):.022})}
    else if(X<Q.coup){if(!S.fiche18){M18.pointer(p,S.h,-1.42,{sol:1,mord:.16});M18.ficher(p,S)}M18.garder(p,S)}
    else if(S.fiche18)M18.rendreArme(p,S)}
   const k=doigter(X);if(X>Q.doigt[0]&&X<Q.doigt[3]+.02&&k>.01)M18.lever(p,vHaut,vDos);else M18.baisser(p)
   const q=p.armed?bout(p,1,v1):p.hands[1].hand.getWorldPosition(v1);if(X<Q.quitte-.04)S.nez=M18.ici(S,q)
   if(X<Q.quitte+.3&&p.armed){const T9=S.trace,l=T9.at(-1);if(X<Q.quitte-.04&&(!l||hypot(q.x-l[0],q.z-l[1])>.012))T9.push([q.x,q.z]);this.creuser(S)}
   if(X>Q.pose)M18.montrerEcu(p,etape(Q.pose,Q.pose+.6,X));if(X>Q.coup+.5)this.tomber(p,S,X)
  },
  creuser(S){const O=U18.objets,T9=S.trace,g=O.sillon.geometry,P=g.attributes.position.array,n=U18.nS,m=U18.mS;if(T9.length<3){O.sillon.visible=false;return}O.sillon.visible=true;O.sillonU.uFront.value=min(1,(T9.length-1)/n)
   for(let i=0;i<=n;i++){const k=min(i,T9.length-1),q=T9[k],e=T9[max(0,k-3)],f=T9[min(T9.length-1,k+3)],l=hypot(f[0]-e[0],f[1]-e[1])||1,nx=-(f[1]-e[1])/l,nz=(f[0]-e[0])/l;for(let j=0;j<=m;j++){const x=(j/m*2-1)*.165,o=(i*(m+1)+j)*3;P[o]=q[0]+nx*x;P[o+1]=S.sol;P[o+2]=q[1]+nz*x}}g.attributes.position.needsUpdate=true},
  tomber(p,S,X){const O=U18.objets,Q=Q18,k=clamp((X-Q.coup-.5)/(Q.rose-Q.coup-.5)),r=O.rose;r.visible=true;const e=p.hands[1].shoulder;e.updateWorldMatrix(true,false);const but=e.localToWorld(v2.set(.10,.235,-.10)),h=1-k,la=R9.la(S,.5+1.5*h*h+.22*sin(k*9)*h,.35+1.1*h,0)
   r.position.set(mix(la[0],but.x,k*k),but.y+3.2*h*h*(1.2-.2*h)+.02*abs(sin((X-Q.rose)*14))*Math.exp(-max(0,X-Q.rose)*7)*(X>Q.rose?1:0),mix(la[2],but.z,k*k));const pose=etape(.82,1,k);r.rotation.set(mix(.5+k*5,-.62,pose),S.h+mix(k*7,.5,pose),mix(.6*sin(k*8),-.95,pose),'YXZ');r.scale.setScalar(1.25)},
  vue:(()=>{
   const Q=Q18
   const LARGE=[[1.02,-.35,3.15,.17,-.75,1.0,.30,35],[1.45,-.60,4.10,.24,-.10,.2,1.10,42],[1.86,-.74,5.05,.32,.50,-.2,1.66,42],[2.45,-.84,5.70,.40,1.02,-.6,1.92,41],[3.06,-.72,5.55,.48,.50,-.2,1.48,38],[3.30,-.70,5.50,.48,.50,-.2,1.46,38]]
   const v=R9.vues(
    [Q.serre,(u,X,p,S)=>{const q=piste(LARGE,X),k=etape(1.02,1.76,X),[s,f,y]=S.nez,x=X/1.2,w=p.armed?0:y;return {de:mele([s+mix(.50,.34,x),f+mix(1.0,1.24,x),mix(.105,.15,x)+w*.8],q.slice(0,3),k),a:mele([s-.09,f-.12,mix(.13,.19,x)+w*.8],q.slice(3,6),k),f:mix(34,q[6],k),large:.55}}],
    [Q.coup,u=>({de:[mix(.44,.30,ease(u)),mix(2.04,1.80,ease(u)),mix(1.26,1.32,u)],a:[.02,.10,mix(1.47,1.51,u)],cote:-.06,large:.3,f:mix(36,34,u)})],
    [Q.pose,(u,X)=>{const x=X-Q.coup;return {phi:mix(.02,.14,u),D:mix(2.75,4.55,ease(x/1.15)),y:mix(.17,.30,u),vise:mix(1.62,1.96,ease(x/1.15)),f:mix(62,56,u),cote:-.2}}],
    [Q.fin,(u,X)=>{const x=X-Q.pose;return {phi:mix(-.62,-.36,etape(0,1.5,x)),D:mix(4.7,4.35,etape(0,1.5,x)),y:mix(.62,.86,etape(0,1.4,x)),vise:mix(1.50,1.40,etape(0,1.2,x)),f:mix(44,41,etape(0,1.4,x))}}])
   return (p,S,X,u)=>{
    const r=v(p,S,X,u);R9.cadrer(S,r);const O=U18.objets,serre=X>=Q.serre&&X<Q.coup,q=p.armed?bout(p,1,v3):p.hands[1].hand.getWorldPosition(v3)
    {const f=etape(Q.quitte+.06,Q.quitte+.40,X)*(1-etape(2.90,3.20,X)),az=M18.azimut(q,p.armed?p.hands[1].hand.getWorldPosition(v2):p.hands[1].shoulder.getWorldPosition(v2),22.5);if(f>0&&X<2.76){S.az0??=az;S.az=az;const e=angleDiff(az,S.az0);if(abs(e)>.03)S.sens18=e<0?-1:1}M18.vague.value.set(S.az??az,f,.15,9*(S.sens18||1))}
    {const x=X-Q.coup,e=x>=0?Math.exp(-x*2.2)*1.3:.62*etape(1.40,1.66,X)*(1-etape(2.74,2.92,X))*(.8+.2*sin(X*31));M18.eclat(q,e>.02&&!serre?.26+.14*e:0,e*.9,0xffd890)}
    S.flou18=serre?.85:X>=Q.pose?.30*etape(0,.5,X-Q.pose):X<1.7?.80*(1-etape(1.05,1.62,X)):0;S.point18=serre?1.55:X<1.7?mix(1.12,3.6,etape(1.0,1.6,X)):0
    if(serre){R9.eclaire(p,S,0,0xffd9a8,.75,.9,1.5,1.45,3.4);R9.eclaire(p,S,1,0xffc27a,5,-1.0,-1.3,2.3,5)}else R9.eteint(p,S)
    M18.bete(p,X<Q.pose);O.sillon.visible&&=X<Q.serre;return r}
  })(),
  fin(p,S){S.son9?.taire(.4);M18.finir(p,S);R9.eteint(p,S);S.feu9=null;const O=U18.objets;for(const k in O)if(O[k].isMesh)O[k].visible=false;uX.value=-9;p.h=S.h;p.cime9=null;if(p.cape)parade.souffler(p,0);tribunes.chut=0;p.oeil11=undefined}}
 machinerie18.grandes.foule={sons:['clameur18','racle18','chut18','houle18','pop18','petales18']}
 L.foule=Object.assign(saluer,{name:L.foule.name,price:L.foule.price,note:'Là où passe ta lame, les gradins se lèvent. Un doigt, et tout se tait. Puis tout explose.',court:L.foule})
}
//@@ tambour.js
'use strict'
const tambour18={}
if(machinerie18.pointer){
 const U18=tambour18,M18=machinerie18,A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,canal,etape,alea,secousse,boum,poussiere,bout,grains}=A.outils,doux=R9.doux
 const capeDe=p=>wares.cape.items[(p===a?myLook():p.look)?.cape]||{main:p.team,second:p.team,hem:gold},hexa=c=>'#'+new T.Color(c).getHexString()
 const LUI=[0,-.90],FER=[1.22,.10],ECU=[-1.16,.04],RAYON=.47,HAUT=.82,PENTE=.115,TETE=.092,MANCHE=.38
 const Q18=U18.Q={un:.92,deux:1.82,roule:[2.44,3.27],leve:3.32,coup:3.78,lent:[.16,.06,.18,.62,1.0],jette:4.26,pose:4.80,pied:4.98,toc:5.62,fin:6.68}
 const COUPS=[[Q18.un,1,1],[Q18.deux,0,1.05],[Q18.deux,1,1.05],...[2.44,2.62,2.78,2.91,3.02,3.11,3.19,3.27].map((x,i)=>[x,1-i%2,.42+.05*i]),[Q18.coup,0,1.5],[Q18.coup,1,1.5]],PIEDS=[2.12,2.36,2.62,2.84,3.02,3.17]
 const uPli={value:V()},uOmbres={value:[new T.Vector4(0,0,.2,0),new T.Vector4(0,0,.2,0)]},uDanse={value:new T.Vector4()},uSauts={value:new T.Vector4(-1,-1,-1,0)}
 const N18=U18.N=1700
 coulisses.file.push(()=>{
  const O=U18.objets={},cacher=m=>{m.visible=false;m.frustumCulled=false;world.add(m);return m}
  {const M=new Mason(),y0=HAUT-.74;M.lathe(0,y0,0,[[.415,0],[.475,.09],[.525,.28],[.525,.44],[.475,.65],[.430,.735]],0x8d2a21,3,26)
   for(let i=0;i<13;i++){const h=i*tau/13,k=h+tau/26,g=h+tau/13;for(const [u,v,s] of [[h,k,1],[k,g,0]]){const haut=y0+.655,bas=y0+.085,yu=s?haut:bas,yv=s?bas:haut;M.strand([[.490*sin(u),yu,.490*cos(u)],[.532*sin(u+(v-u)*.3),yu+(yv-yu)*.3,.532*cos(u+(v-u)*.3)],[.540*sin(u+(v-u)*.55),yu+(yv-yu)*.55,.540*cos(u+(v-u)*.55)],[.490*sin(v),yv,.490*cos(v)]],[.013,.013,.013,.013],0xe9d7ae,9,5)}M.box(.541*sin(k-tau/52),y0+.30,.541*cos(k-tau/52),.050,.075,.022,0x5b3018,0,{ry:k-tau/52})}
   for(const y of [y0+.07,y0+.665]){M.lathe(0,y,0,[[.470,-.045],[.503,-.032],[.507,0],[.503,.032],[.470,.045]],0xd99a34,4,28);for(let i=0;i<20;i++){const h=(i+.5)*tau/20;M.ball(.506*sin(h),y,.506*cos(h),.016,.016,.016,0xf2c766,4,6)}}
   M.lathe(0,HAUT,0,[[.483,-.075],[.492,-.055],[.488,-.020],[.476,-.004],[RAYON-.004,-.003]],0xdcc59a,0,28);for(let i=0;i<26;i++){const h=i*tau/26;M.ball(.492*sin(h),HAUT-.045,.492*cos(h),.012,.012,.012,0x3a2a20,4,5)}
   for(let i=0;i<4;i++){const h=i*tau/4+tau/8,s=sin(h),c=cos(h);M.strand([[.42*s,y0+.16,.42*c],[.56*s,y0+.10,.56*c],[.66*s,.05,.66*c],[.76*s,-.03+.06*-c,.76*c]],[.036,.040,.040,.046],0x5e3a22,3,7)}M.lathe(0,y0-.005,0,[[0,-.01],[.42,0]],0x4a2d1b,3,20)
   const g=cacher(group(world));M.build(g);O.caisse=g;g.rotation.order='YXZ'}
  {const P=[],U=[],K=[],I=[],nr=16,nt=44,B=R=>[-R]
   for(let j=0;j<=nr;j++){const r=j/nr;for(let i=0;i<=nt;i++){const h=i*tau/nt,x=RAYON*r*sin(h),z=RAYON*r*cos(h);P.push(x,HAUT+.012*(1-r*r),z);U.push((.5-x/(2*RAYON)*.985)*.5,.5+z/(2*RAYON)*.985);K.push(r);if(j<nr&&i<nt){const a=j*(nt+1)+i,b=a+nt+1;I.push(a,b,a+1,a+1,b,b+1)}}}
   const n0=P.length/3,na=12,nh=7,y0=HAUT-.74,ventre=v=>{const L9=[[.09,.475],[.28,.525],[.44,.525],[.65,.475]];for(let i=1;i<L9.length;i++)if(v<=L9[i][0]){const u=(v-L9[i-1][0])/(L9[i][0]-L9[i-1][0]);return mix(L9[i-1][1],L9[i][1],clamp(u))}return .475}
   for(let j=0;j<=nh;j++){const v=.115+.52*j/nh,r=ventre(v)+.016;for(let i=0;i<=na;i++){const h=PI+(i/na-.5)*1.12;P.push(r*sin(h),y0+v,r*cos(h));U.push(.5+.5*(.02+.96*i/na),.02+.96*j/nh);K.push(-1);if(j<nh&&i<na){const a=n0+j*(na+1)+i,b=a+na+1;I.push(a,a+1,b,a+1,b+1,b)}}}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('loin',new T.Float32BufferAttribute(K,1));g.setIndex(I);g.computeVertexNormals()
   const c=document.createElement('canvas');c.width=1024;c.height=512;const map=O.image=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;map.minFilter=T.LinearMipmapLinearFilter
   const m=new T.MeshLambertMaterial({map,alphaTest:.5});m.customProgramCacheKey=()=>'peau18';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uPli,uOmbres,uVoile:ciel.commun.uVoile})
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float loin;uniform vec3 uPli;varying vec3 vPeau;').replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nvPeau=vec3(position.x,position.z,loin);if(loin>=0.){float b18=1.-loin*loin,e=11.*loin-uPli.z,dr=-2.*loin*(uPli.x+uPli.y*cos(e))-b18*uPli.y*11.*sin(e);vec2 u18=position.xz/max(.02,length(position.xz));objectNormal=normalize(vec3(-u18.x*dr/.47,1.,-u18.y*dr/.47));}').replace('#include <begin_vertex>','#include <begin_vertex>\nif(loin>=0.)transformed.y+=(1.-loin*loin)*(uPli.x+uPli.y*cos(11.*loin-uPli.z));')
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vPeau;uniform vec4 uOmbres[2];uniform sampler2D uVoile;').replace('#include <map_fragment>',`#include <map_fragment>
     if(vPeau.z>=0.){float n18=texture2D(uVoile,vPeau.xy*3.1).g,m18=texture2D(uVoile,vPeau.xy*13.+.3).r;diffuseColor.rgb*=(.80+.40*n18)*(.90+.20*m18);for(int i=0;i<2;i++){float d=length(vPeau.xy-uOmbres[i].xy);diffuseColor.rgb*=1.-uOmbres[i].w*smoothstep(uOmbres[i].z,uOmbres[i].z*.25,d);}diffuseColor.rgb*=1.-.45*smoothstep(.90,1.,vPeau.z);}`)}
   O.peau=new T.Mesh(g,m);O.peau.receiveShadow=true;O.peau.frustumCulled=false;O.caisse.add(O.peau)}
  {const f=new T.BoxGeometry(1.3,1.0,1.2),q=f.attributes.position;for(let i=0;i<q.count;i++){const x=Math.sign(q.getX(i)),y=Math.sign(q.getY(i)),z=Math.sign(q.getZ(i)),s=1+.30*sin(x*2.1+y*3.7+z*5.3),k=1-.22*(y>0?1:0)*(.5+.5*sin(x*4+z*9));q.setXYZ(i,q.getX(i)*s*k,q.getY(i)*s,q.getZ(i)*(2-s)*k)}f.computeVertexNormals()
   const g=new T.InstancedBufferGeometry();g.setAttribute('position',f.attributes.position);g.setAttribute('normal',f.attributes.normal);g.setIndex(f.index);for(const k of ['lieuxA','lieuxB','grain']){const b=new T.InstancedBufferAttribute(new Float32Array(N18*4),4);g.setAttribute(k,b)}g.instanceCount=N18
   const r=dice(1871),G9=g.attributes.grain.array,PA=g.attributes.lieuxA.array,PB=g.attributes.lieuxB.array,disque=(r0,r1)=>{const h=r(0,tau),d=sqrt(r(r0*r0,r1*r1));return [d*sin(h),d*cos(h)]}
   for(let i=0;i<N18;i++){let a=disque(0,.93);for(let k=0;k<3&&sin(a[0]*9+1)*cos(a[1]*8-.6)+.25<r(0,.9);k++)a=disque(0,.93);const C=[.34,.60,.86][i%3],h=r(0,tau),e=C+r(-1,1)*r(0,1)*.055,b=[e*sin(h),e*cos(h)],k=floor(r(0,8)),ry=r(.12,.92),l=r(-1,1)*r(0,1)*.05,ph=k*tau/8+.2,c=i%4?[ry*sin(ph)+l*cos(ph),ry*cos(ph)-l*sin(ph)]:[(.88+l)*sin(h),(.88+l)*cos(h)]
    PA.set([a[0]*RAYON,a[1]*RAYON,b[0]*RAYON,b[1]*RAYON],i*4);PB.set([c[0]*RAYON,c[1]*RAYON,0,0],i*4);G9.set([r(0,1)**3*.0062+.0030,r(0,1),r(0,1),r(0,1)],i*4)}
   const m=new T.MeshLambertMaterial({color:0xffffff,flatShading:true});m.customProgramCacheKey=()=>'grains18';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uDanse,uSauts,uPli,uOmbres})
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
     attribute vec4 lieuxA,lieuxB,grain;uniform vec4 uDanse,uSauts,uOmbres[2];uniform vec3 uPli;varying vec3 vTon18;
     mat3 tour18(vec3 a){vec3 c=cos(a),s=sin(a);return mat3(c.y*c.z,c.y*s.z,-s.y,s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y,c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y);}
     // Un saut : parti à 0, haut de « h », d'autant plus long qu'il est haut ; puis un petit rebond.
     float saut18(float t,float h){float d=2.*sqrt(2.*h/9.8),u=t/max(.01,d),v=(t-d)/max(.01,d*.42);return t<0.?0.:u<1.?h*4.*u*(1.-u):v<1.?h*.16*4.*v*(1.-v):0.;}`)
     .replace('#include <beginnormal_vertex>',`float e18=uDanse.x,g18=grain.y,p18=clamp(e18*1.35-g18*.35,0.,1.),q18=clamp((e18-1.)*1.35-g18*.35,0.,1.),z18=clamp((e18-2.)*1.5-g18*.5,0.,1.);
      vec2 w18=mix(mix(mix(lieuxA.xy,lieuxA.zw,p18),lieuxB.xy,q18),lieuxB.zw,z18*z18*(3.-2.*z18));float l18=length(w18)/.47,f18=.30+.70*exp(-l18*l18*3.),b18=1.-l18*l18;
      float k18=.4+1.1*grain.z*grain.z,y18=max(saut18(uSauts.x-l18*.02,.200*k18*f18),saut18(uSauts.y-l18*.02,.190*k18*f18));y18=max(y18,saut18(uSauts.z-l18*.02,uSauts.w*k18*f18));
      float r18=uDanse.z*(31.+14.*g18)+grain.w*6.28;y18+=uDanse.y*(.4+k18)*.030*abs(sin(r18));w18+=uDanse.y*.012*vec2(sin(r18*.37+g18*40.),cos(r18*.41+grain.w*40.));
      // Le dernier coup les jette tous dehors, en gerbe ; quelques-uns restent.
      float s18=uDanse.w,reste18=step(g18,.10);vec2 d18=normalize(w18+vec2(sin(g18*60.),cos(g18*60.))*.05);if(s18>0.){float v18=(1.2+3.6*grain.z)*(1.-reste18*.94),u18=(1.8+3.4*grain.w)*(1.-reste18*.72);w18+=d18*v18*s18;float a18=u18*s18-4.9*s18*s18;y18=max(y18,reste18>.5?max(0.,a18):a18);}
      vec3 t18=vec3(g18*40.,grain.z*40.,grain.w*40.)+vec3(3.,5.,4.)*(y18*22.);mat3 R18=tour18(t18);vec3 f19=vec3(.72+.62*fract(g18*7.),.60+.50*fract(g18*13.),.72+.62*fract(g18*23.)),objectNormal=R18*(normal/f19);
      float o18=1.;for(int i=0;i<2;i++)o18*=1.-uOmbres[i].w*smoothstep(uOmbres[i].z,uOmbres[i].z*.25,length(w18-uOmbres[i].xy))*exp(-y18*12.);
      vTon18=(g18<.46?vec3(.90,.60,.24):g18<.76?vec3(.98,.76,.40):g18<.90?vec3(.66,.36,.13):vec3(1.,.90,.70))*(.74+.42*grain.w)*o18;`)
     .replace('#include <begin_vertex>','vec3 transformed=R18*(position*f19*grain.x)+vec3(w18.x,.82+.012*b18+max(0.,b18)*(uPli.x+uPli.y*cos(11.*l18-uPli.z))*step(0.,b18)+y18+grain.x*.62,w18.y);if(s18>0.&&transformed.y<-.1)transformed=vec3(0.,-9.,0.);')
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vTon18;').replace('#include <color_fragment>','diffuseColor.rgb=vTon18;')}
   O.grains=new T.Mesh(g,m);O.grains.frustumCulled=false;O.caisse.add(O.grains);O.places=g.attributes.lieuxB}
  O.mailloches=[0,1].map(()=>{const M=new Mason();M.at(0,0,0,0,()=>{M.lathe(0,-.17,0,[[0,-.012],[.026,-.008],[.030,.012],[.021,.03],[.0195,.24],[.024,.36],[.024,.46]],0x9a6536,3,9);M.lathe(0,-.06,0,[[.0245,-.05],[.0275,-.04],[.0275,.055],[.0245,.065]],0x4b2816,0,9)
    const TOUR=Array.from({length:12},(_,i)=>{const e=(i/11-.5)*PI*.97;return [max(.004,TETE*cos(e)**.86),.100*sin(e)]});M.lathe(0,MANCHE,0,TOUR,0xe3cda2,9,26);M.lathe(0,MANCHE-.086,0,[[.030,-.022],[.051,-.015],[.058,.004],[.054,.016]],0xd99a34,4,16);M.lathe(0,MANCHE+.0935,0,[[.043,-.006],[.041,.002],[.030,.006],[0,.0075]],0x6d3420,0,16);for(let i=0;i<8;i++){const h=i*tau/8;M.ball(.035*sin(h),MANCHE+.0985,.035*cos(h),.0045,.0035,.0045,0xe9d7ae,0,5)}},{rx:-PI/2});const g=cacher(new T.Group());M.build(g);world.add(g);g.traverse(m=>{m.castShadow=false});return g})
 })
 U18.peindre=p=>{
  const O=U18.objets;if(!O?.image)return false;const nom=R9.nomBlason(p),c=capeDe(p),cle=[nom,c.main,c.hem].join();if(O.cle===cle)return false;O.cle=cle;const g=O.image.image.getContext('2d'),r=dice(77),S=512;if(!g)return false
  g.clearRect(0,0,1024,512);g.save();g.beginPath();g.rect(0,0,S,S);g.clip();const f=g.createRadialGradient(256,256,20,256,256,262);f.addColorStop(0,'#8a5c33');f.addColorStop(.30,'#96683b');f.addColorStop(.74,'#875a31');f.addColorStop(1,'#5b381d');g.fillStyle=f;g.fillRect(0,0,S,S)
  for(let i=0;i<60;i++){g.globalAlpha=r(.04,.13);g.fillStyle=i%3?'#4e2e17':'#c08f58';g.beginPath();g.ellipse(r(0,S),r(0,S),r(12,80),r(8,40),r(0,3),0,tau);g.fill()}
  g.lineCap='round';for(let i=0;i<40;i++){let x=r(0,S),y=r(0,S),h=r(0,tau);g.globalAlpha=r(.12,.30);g.strokeStyle='#40230f';g.lineWidth=r(.7,2.1);g.beginPath();g.moveTo(x,y);for(let k=0;k<9;k++){h+=r(-.5,.5);x+=cos(h)*r(8,22);y+=sin(h)*r(8,22);g.lineTo(x,y)}g.stroke()}
  g.globalAlpha=.85;g.strokeStyle=hexa(c.main);g.lineWidth=13;g.beginPath();g.arc(256,256,228,0,tau);g.stroke();g.globalAlpha=.9;g.strokeStyle=hexa(c.hem??0xe0a840);g.lineWidth=3;for(const l of [219,237]){g.beginPath();g.arc(256,256,l,0,tau);g.stroke()}
  g.globalCompositeOperation='source-atop';for(let i=0;i<300;i++){g.globalAlpha=r(.08,.30);g.fillStyle=i%2?'#7b4f2a':'#b98a55';const h=r(0,tau),d=i<180?r(0,1)**.8*110:r(200,250);g.beginPath();g.ellipse(256+d*cos(h),256+d*sin(h),r(2,11),r(1,5),r(0,3),0,tau);g.fill()}g.restore()
  g.save();g.translate(768,256);const ecu=k=>{g.beginPath();g.moveTo(-190*k,-214*k);g.lineTo(190*k,-214*k);g.lineTo(190*k,-10*k);g.bezierCurveTo(190*k,120*k,80*k,190*k,0,226*k);g.bezierCurveTo(-80*k,190*k,-190*k,120*k,-190*k,-10*k);g.closePath()};g.globalAlpha=1;ecu(1);g.fillStyle='#e2a63c';g.fill();ecu(.90);g.fillStyle='#2a1710';g.fill();ecu(.875);g.fillStyle=hexa(c.main);g.fill()
  g.fillStyle=hexa(blasons[nom]?.color??0xffcb53);R9.embleme(g,nom,0,-22,122);g.fill('evenodd');g.globalCompositeOperation='source-atop';for(let i=0;i<70;i++){g.globalAlpha=r(.12,.5);g.fillStyle=i%2?'#3a1d12':'#7a2a1e';g.beginPath();g.ellipse(r(-190,190),r(-214,226),r(1,7),r(1,4),r(0,3),0,tau);g.fill()}g.restore();O.image.needsUpdate=true;R.initTexture?.(O.image)
  try{const n=120,d=U18.brouillon??=Object.assign(document.createElement('canvas'),{width:n,height:n}),q=d.getContext('2d',{willReadFrequently:true});q.clearRect(0,0,n,n);q.fillStyle='#fff';R9.embleme(q,nom,n/2,n/2,n*.355);q.fill('evenodd');const D=q.getImageData(0,0,n,n).data,pleins=[];for(let i=0;i<n*n;i++)if(D[i*4+3]>128)pleins.push(i);const B=O.places.array,e=dice(9)
   for(let i=0;i<N18;i++){let x,z;if(i%5===0||pleins.length<20){const h=e(0,tau),l=.90+e(-1,1)*.022;x=l*sin(h);z=l*cos(h)}else{const k=pleins[floor(e(0,pleins.length))];x=-(((k%n)+e(0,1))/n*2-1);z=-((floor(k/n)+e(0,1))/n*2-1)}B[i*4+2]=x*RAYON;B[i*4+3]=z*RAYON}O.places.needsUpdate=true}catch{}
  return true}
 const {mouler,mode,souffle,masse,al,chance}=grenier,va=(k,e=.5)=>k*al(1-e,1+e)
 mouler('peau18',1.5,0.085,3,x=>{masse(x,0,118,52,.34,3.4);for(const [r,d,k] of [[1,.40,1.5],[1.59,.26,.9],[2.14,.17,.55],[2.30,.14,.4],[2.65,.11,.32],[3.16,.08,.2]])mode(x,.001,58*r*al(.99,1.01),d,va(k,.15));souffle(x,0,{a:.0008,d:.012,lo:240,hi:2600,k:2.0});souffle(x,0,{a:.002,d:.055,lo:70,hi:520,k:2.6});mode(x,.002,al(232,246),.05,.5);mode(x,.002,al(402,420),.03,.3)})
 mouler('gravier18',.8,0.07,3,x=>{for(let i=0;i<150;i++){const q=.05+.62*al(0,1)**.8,k=va(.5,.8)*(1-q);mode(x,q,al(2600,7400),al(.0015,.005),k);if(chance(.3))souffle(x,q,{a:.0003,d:.0015,lo:2500,hi:9000,k})}})
 mouler('pieds18',.7,0.1,3,x=>{for(let i=0;i<34;i++){const q=.004+.085*al(0,1),k=va(.42);masse(x,q,al(86,128),al(46,60),al(.05,.10),k);souffle(x,q,{a:.001,d:.012,lo:160,hi:1200,k:k*.7})}souffle(x,.02,{a:.02,d:.12,lo:50,hi:260,k:1.7})})
 mouler('dune18',2.2,0.1,2,x=>{souffle(x,0,{a:.10,d:.42,lo:180,hi:1500,k:1.6,rude:9});souffle(x,.06,{a:.35,d:.55,lo:900,hi:5200,k:1.1,rude:15});souffle(x,.1,{a:.5,d:.5,lo:2200,hi:8200,k:.7,n:900});souffle(x,0,{a:.02,d:.5,lo:34,hi:120,k:2.2,rude:7})})
 const leve=(X,i)=>{let p=null,n=null;for(const c of COUPS)if(c[1]===i){if(c[0]<=X)p=c;else if(!n)n=c}const un=p&&p[0]===Q18.un,T9=n&&n[0]===Q18.un?.36:n&&n[0]===Q18.deux?.26:.15,monte=p?1-Math.exp(-max(0,X-p[0]-(un?.10:.018))*(un?5.5:n&&n[0]-p[0]<.4?15:8.5)):1,bat=p&&n?min(1,(n[0]-p[0])*2.1+.12):1,chute=n?1-clamp((X-n[0]+T9)/T9)**2.2:1;return max(0,monte)*chute*bat}
 U18.pli=()=>uPli.value.x*.8
 const GESTE={noms:['rx','ry','rz','tx','ty','bas','py'],
  c:[[0,.02,0,0,-.06,0,.05,0],[.60,.06,.05,0,-.04,0,.03,.01],[.92,-.10,.05,0,-.16,0,.09,0],[1.04,-.09,.05,0,-.15,0,.09,0],[1.40,.10,.04,0,.02,.0,.03,.02],[1.72,.16,-.05,0,.06,0,.0,.03],[1.82,-.20,-.05,0,-.14,0,.12,-.02],[2.30,.0,.0,0,.0,0,.06,0],[3.24,-.16,0,0,-.10,0,.12,0],[3.40,.16,0,0,.10,0,.0,.04],[3.62,.20,0,0,.10,0,.0,.05],[3.78,-.30,0,0,-.14,0,.20,-.03],[4.10,-.26,0,0,-.04,0,.18,-.02],[4.44,.02,0,0,.02,0,.06,0],[4.56,.16,0,0,.12,0,-.02,.04],[5.10,.06,0,0,.04,0,.02,.01]]}
 const FINALE={noms:GESTE.noms,
  b:[[4.80,.62,1.10,-.16],[4.94,.66,1.04,-.10],[5.02,.74,.56,-.06],[5.16,.78,.52,-.08],[5.44,.88,.62,-.10],[5.70,.88,.52,-.17],[6.70,.88,.51,-.17]],
  a:[[4.80,-.86,.62,.04],[4.94,-.90,.58,.04],[5.04,-.74,.02,-.22],[5.18,-.74,.0,-.24],[5.50,-.78,.28,-.28],[6.70,-.77,.26,-.29]],
  c:[[4.80,.10,0,0,-.04,0,0,.03],[4.96,.04,0,0,-.10,0,0,.02],[5.04,-.30,0,0,-.10,0,.22,-.05],[5.16,-.30,0,0,-.08,0,.20,-.04],[5.46,.12,0,0,.08,0,.0,.03],[5.74,.06,.02,0,.02,.0,.02,.01],[6.70,.07,.02,0,.03,.0,.01,.01]],
  l:[[4.80,.05,1.30],[4.96,.0,1.36],[5.05,-.90,-.30],[5.18,-1.05,-.34],[5.46,-1.10,.62],[5.74,-1.12,.42],[6.70,-1.12,.45]]}
 const PUBLIC=[[0,1],[1.90,.98],[2.05,.80],[3.20,.72],[3.36,1.13],[3.76,1.13],[3.78,0]]
 const v1=V(),v2=V(),v3=V(),qA=new T.Quaternion(),mA=new T.Matrix4(),eA=new T.Euler()
 const frapper={T:Q18.fin,bref:.2,dit:Q18.coup+.60,Q:Q18,gros:false,film:film([0,{a:[-.42,1.0,-.2],b:[.42,1.0,-.2],l:[0,0]}],[Q18.fin,{}]),
  debut(p,S){
   const O=U18.objets;M18.voile('tambour');S.son9=canal();S.feu9={};S.image9=()=>M18.nettete(S);S.suite=0;S.flou18=0;U18.peindre(p);p.armed=S.arme
   {const q=toTown(S.x,S.z);airs.uSec18?.value.set(q.x,q.z,S.sol+3.4,2.9)}
   S.C=[S.x,S.sol,S.z];const l=R9.la(S,...LUI);presente.poser(p,l[0],l[2],S.h);O.caisse.position.set(S.x,S.sol,S.z);O.caisse.rotation.set(-PENTE,S.h,0);O.caisse.visible=true;O.caisse.updateWorldMatrix(true,true);O.mailloches.forEach(m=>{m.visible=true})
   uPli.value.set(0,0,0);uDanse.value.set(0,0,0,0);uSauts.value.set(-1,-1,-1,0);for(const o of uOmbres.value)o.w=0;S.vol=null},
  pas(p,S,X,d){
   const Q=Q18,O=U18.objets,u=X-Q.coup,apres=u>=0,bruit=(k,o)=>M18.bruit(S,k,o),fin=X>=Q.pose
   {const [v,a0,a1,b0,b1]=Q.lent,w=X-Q.un;S.lent=apres?mix(mix(1,v,etape(a0,a1,u)),1,etape(b0,b1,u)):w>0?1-.62*etape(.02,.07,w)*(1-etape(.24,.46,w)):1}S.suite+=d*S.lent;const T9=S.suite;S.une('t1',Q.un,()=>{S.t1=T9});S.une('t2',Q.deux,()=>{S.t2=T9});S.une('t3',Q.coup,()=>{S.t3=T9});S.une('t4',Q.pied,()=>{S.t4=T9})
   {const l=R9.la(S,...(fin?[0,0]:LUI)),w=max(0,Q.pied-X),y=HAUT+.014+4.9*w*w*1.6;p.x=l[0];p.z=l[2];p.h=S.h;p.floor=S.sol+(fin?y:0);tenir(p,fin?FINALE:GESTE,X);p.jambes18=fin?[-1,1].map(c=>{const q=R9.la(S,c*.235,c*.05),r=min(1,w*8);return {x:q[0],y:y+.16*r*(c>0?1.2:.8),z:q[2],rx:-.35*r}}):null}
   if(!fin&&p.mise9){const k0=leve(X,0),k1=leve(X,1),haut=etape(Q.leve-.06,Q.leve+.10,X)*(1-etape(Q.coup-.13,Q.coup-.03,X)),jet=etape(Q.jette-.10,Q.jette+.03,X),bras=(k,c)=>{const b=X>=Q.coup?.16*k:k,e=[c*(mix(.17,.70,ease(b))),mix(.27,.98,b)+.10*sin(PI*b),mix(-.54,-.20,b)];e[0]=mix(e[0],c*.66,haut);e[1]=mix(e[1],1.17,haut);e[2]=mix(e[2],-.16,haut);return [mix(e[0],c*.80,jet),mix(e[1],1.02,jet),mix(e[2],-.18,jet)]};p.mise9.a=bras(k0,-1);p.mise9.b=bras(k1,1);S.leve=[k0,k1];S.haut=haut;S.jet=jet}
   {let pli=0,ride=0,ph=0;for(const [x,,k] of COUPS){const w=X-x;if(w>=0&&w<.8){const e=k*Math.exp(-w*9);pli-=.040*e*cos(w*62);ride+=.007*k*Math.exp(-w*6);ph=w*60}}if(S.t4!==undefined){const w=T9-S.t4;pli-=.026*Math.exp(-w*9)*cos(w*62)+.008*min(1,w*20);ride+=.004*Math.exp(-w*6);ph=w*60}uPli.value.set(pli,min(.012,ride),ph)
    const roule=etape(Q.roule[0]-.04,Q.roule[0]+.20,X)*(1-etape(Q.roule[1],Q.roule[1]+.05,X)),e=S.t1===undefined?0:min(1,(T9-S.t1)/.30)+(S.t2===undefined?0:min(1,(T9-S.t2)/.30))+etape(Q.roule[0]+.06,Q.roule[1]+.02,X)
    uDanse.value.set(e,roule*(.55+.6*etape(...Q.roule,X)),T9,S.t3===undefined?0:max(1e-4,T9-S.t3));uSauts.value.set(S.t1===undefined?-1:T9-S.t1,S.t2===undefined?-1:T9-S.t2,S.t4===undefined?-1:T9-S.t4,.11)}
   if(apres){const deux=S.t4!==undefined,w=T9-(deux?S.t4:S.t3),r=deux?.45+11*w:.45+11.6*w;S.front=r;M18.rider(S.C,r,(deux?.085:.27)*etape(0,.05,w)/(1+.05*r)*(1-etape(5.5,8.5,r)),fin&&!deux?0:.044*etape(0,.3,w))}
   M18.humeur(apres?1.5:.2,piste(PUBLIC,X)[0]);{const n=PIEDS.find(x=>X<x+.10);if(apres){const w=T9-S.t3-(5.8-.45)/11.6;M18.pied.value.set(w>-.05?w+.05:-1,.50*Math.exp(-max(0,w)*1.2),S.h,1)}else M18.pied.value.set(n?X-n+.27:-1,.15,S.h,etape(1.86,2.04,X))}
   const ombre=.16*etape(Q.un,Q.un+.3,X)+.12*etape(Q.deux,Q.deux+.3,X)+.14*etape(...Q.roule,X);Object.assign(S.feu9,{hemi:(apres?1+.25*Math.exp(-u*4):1-ombre),soleil:(apres?1+.30*Math.exp(-u*4):1-ombre*.9),froid:1,expo:apres?1+.10*Math.exp(-u*5)*(doux?.3:1):1})
   this.sons(p,S,X,bruit);if(p.cape)parade.souffler(p,apres?1.0*Math.exp(-(T9-S.t3)*1.6)+.10:.10,1);if(apres)p.cime9=[.40*Math.exp(-(T9-S.t3)*2.4)*cos((T9-S.t3)*9),.04*sin(X*3)]
   if(apres)this.suites(p,S,X,d,T9-S.t3)
  },
  sons(p,S,X,bruit){
   const Q=Q18,[x,,z]=S.C;COUPS.forEach(([q,i,k],n)=>{if(n&&COUPS[n-1][0]===q)return;S.une('c'+n,q,()=>{const gros=q===Q.un||q===Q.deux,der=q===Q.coup;if(der)S.son9?.rendre();bruit('peau18',{g:der?1.5:gros?1.05:.34+.42*k,v:der?.80:gros?.94:1.06+.03*(n%2)});if(gros){boum(62,.34,.5);R9.secoue(.8);bruit('gravier18',{g:.9,q:.20})}else if(der){boum(44,.62,1.2);boum(88,.40,.6);foley(900,90,.7,.45);bruit('pieds18',{g:1.1,q:.0});bruit('dune18',{g:1.2,q:.04});R9.secoue(1.3)}else R9.secoue(.16+.05*n)})})
   PIEDS.forEach((q,i)=>S.une('p'+i,q,()=>{bruit('pieds18',{g:.95-.07*i,v:.92+.02*i});R9.secoue(.55);if(i<3)for(let k=0;k<9;k++){const h=S.h+alea(-.6,.6);poussiere(20.1*sin(h),20.1*cos(h),{n:1,v:.5,taille:.30,force:.30,haut:2.4,rayon:.3})}}))
   S.une('tait',Q.roule[1]+.06,()=>S.son9?.taire(.10));S.une('coeur',Q.leve+.14,()=>parade.son.coeur(.55))
   S.une('cri',Q.coup+.30,()=>{bruit('clameur18',{g:.95,v:.94});cheer(1.8);rumeur.jouer?.('hourra',{gain:.50,plat:true});rumeur.jouer?.('oh',{gain:.40,plat:true})});S.une('mur',Q.coup+1.02,()=>{bruit('pieds18',{g:.6,v:.8});boum(56,.30,.7)});S.une('bravo',Q.pied+.55,()=>{rumeur.jouer?.('hourra',{gain:.42,vitesse:.94,plat:true});rumeur.jouer?.('bravo',{gain:.40,plat:true,attente:.5})})
   S.une('jette',Q.jette,()=>{foley(700,2200,.18,.20)});S.une('passe',Q.pose-.20,()=>{foley(300,1500,.40,.34);const o=R9.oeil,q=R9.la(S,0,0),l=hypot(o.x-q[0],o.z-q[2])||1;for(let i=0;i<7;i++)poussiere(o.x-(o.x-q[0])/l*(.5+.12*i),o.z-(o.z-q[2])/l*(.5+.12*i),{n:3,v:.9,taille:.62,force:.62,haut:.6,rayon:.5})})
   S.une('pied',Q.pied,()=>{bruit('peau18',{g:1.35,v:.88});boum(54,.44,.9);foley(420,1900,.40,.24);tone(1320,1290,.9,'sine',.05);tone(1980,1950,.7,'sine',.025);R9.secoue(1.1);bruit('gravier18',{g:.8,q:.12});cheer(1.2);poussiere(S.x,S.z,{n:18,v:2.8,taille:.42,force:.5,haut:.5,rayon:.6})})
   S.une('toc',Q.toc,()=>{bruit('sable1',{g:.8});foley(240,120,.10,.20)});S.une('toc2',Q.toc+.30,()=>foley(260,140,.07,.10))
  },
  suites(p,S,X,d,w){
   S.une('gerbe',Q18.coup,()=>{for(let i=0;i<34;i++){const h=alea(tau),v=alea(.6,3.2);grains.jette(7,S.C[0]+.3*sin(h),S.sol+HAUT+.05,S.C[2]+.3*cos(h),sin(h)*v,alea(1.4,3.6),cos(h)*v,alea(.02,.05),alea(.9,1.8),0xf0c987)}poussiere(S.C[0],S.C[2],{n:20,v:4.2,taille:.5,force:.5,haut:.5,rayon:.6})})
   S.pous=(S.pous||0)+d*S.lent*70;while(S.pous>1){S.pous--;if(S.front<16){const h=S.h+PI+alea(-1.5,1.5)+(Math.random()<.5?PI:0),r=S.front-alea(.1,.7),x=S.C[0]+r*sin(h),z=S.C[2]+r*cos(h);if(hypot(x,z)<20)poussiere(x,z,{n:1,v:1.4,taille:.38,force:.34,haut:.7,rayon:.2})}}
   S.une('mur9',Q18.coup+1.0,()=>{for(let i=0;i<15;i++){const h=S.h+(i-7)*.095;poussiere(20.0*sin(h),20.0*cos(h),{n:3,v:2.2,taille:.62,force:.42,haut:1.5,rayon:.3})}})
  },
  apres(p,S,X){
   const Q=Q18,O=U18.objets,fin=X>=Q.pose
   if(!fin){
    if(S.jet<.98||!S.vol)for(const i of [0,1]){const m=O.mailloches[i],c=i?1:-1,k=S.leve?.[i]??1,h=p.hands[i].hand.getWorldPosition(v1),haut=S.haut||0;const ouvre=X>=Q.coup?.16*k:k;let phi=mix(mix(-.30,1.16,clamp(ouvre)**.8),1.20,haut);phi=mix(phi,1.1,S.jet||0);const yaw=S.h+c*mix(mix(.16,-.95,clamp(ouvre)),-1.05,max(haut,S.jet||0))
      for(let j=0;j<5;j++){v2.set(-sin(yaw)*cos(phi),sin(phi),-cos(yaw)*cos(phi)).multiplyScalar(MANCHE).add(h);O.caisse.worldToLocal(v3.copy(v2));const y=HAUT+.012+uPli.value.x*.8+TETE*.96,e=y-v3.y,dessus=hypot(v3.x,v3.z)<RAYON+.06;if(!dessus||e<0&&!(k<.03))break;phi=clamp(phi+clamp(e/MANCHE,-.3,.3),-1.1,1.4)}
      m.quaternion.setFromEuler(eA.set(phi,yaw,0,'YXZ'));m.position.copy(h);m.updateMatrixWorld();O.caisse.worldToLocal(v3.copy(v2));const o=uOmbres.value[i],e=max(0,v3.y-HAUT-TETE);o.set(v3.x-.10*e,v3.z+.16*e,TETE*(1.15+1.5*e),.62*Math.exp(-e*2.6))}
    if(X>=Q.jette&&!S.vol){S.vol=O.mailloches.map((m,i)=>({p:m.position.clone(),v:R9.la({x:0,z:0,sol:0,h:S.h},(i?1:-1)*alea(1.0,1.5),alea(-.4,.3),4.6),r:alea(9,13)*(i?1:-1)}));S.volT=S.suite}
    if(S.vol){const w=S.suite-S.volT;O.mailloches.forEach((m,i)=>{const o=S.vol[i];m.position.set(o.p.x+o.v[0]*w,o.p.y+o.v[1]*w-4.9*w*w,o.p.z+o.v[2]*w);m.rotation.set(o.r*w,S.h,0,'YXZ');uOmbres.value[i].w=0})}
    if(S.vol&&X>Q.pose-.02)O.mailloches.forEach(m=>{m.visible=false});if(p.armed){M18.serrer(p,O.mailloches[1].quaternion,O.mailloches[0].quaternion);S.fer??=M18.planter(p,S,R9.la(S,...FER),{haut:-1.46});S.fiche18=S.fer;M18.garder(p,S);if(!S.ecu18)M18.planterEcu(p,S,R9.la(S,...ECU),{cap:.24,penche:.20});M18.garderEcu(p,S)}
   }else{
    if(S.fiche18)M18.rendreArme(p,S);M18.rendreEcu(p,S);M18.montrerEcu(p,etape(Q.pied+.1,5.6,X))
    const m=O.mailloches[1],w=X-Q.toc,y=w<0?4.9*w*w:w<.30?4.9*w*(.30-w):w<.44?4.9*(w-.30)*(.44-w):0,l=max(0,min(w,.9)),q=R9.la(S,-1.02-.34*ease(l/.9),.72+.10*l,TETE*.98+y);m.position.set(q[0],q[1],q[2]);m.rotation.set(w<0?-.12+w*10:.10*y,S.h+.9+.8*ease(l/.9),0,'YXZ');m.visible=w>-.7;O.mailloches[0].visible=false;for(const o of uOmbres.value)o.w=0
   }
  },
  vue:(()=>{
   const Q=Q18
   const v=R9.vues(
    [1.36,(u,X)=>{const k=etape(0,1.0,X),l=etape(Q.un,1.36,X);return {de:[mix(.20,.03,k),mix(.63,.57,k)+.20*l,mix(.848,.862,k)+.150*l],a:[mix(.03,.0,k),-.05,mix(.850,.858,k)+.030*l],f:mix(30,31,k)+3*l,large:.35}}],
    [2.44,(u,X)=>({de:[mix(.46,.24,u),mix(3.70,3.05,ease(u)),mix(.32,.40,u)],a:[0,-.35,mix(1.38,1.33,u)],f:mix(48,46,u),large:.5})],
    [3.30,(u,X)=>{const k=ease(u);return {de:[mix(.40,.06,k),mix(1.10,.70,k),mix(1.66,2.06,k)],a:[0,mix(-.08,.0,k),mix(.90,.84,k)],f:mix(40,36,k),large:.3}}],
    [Q.coup,u=>({de:[mix(.30,.20,ease(u)),mix(2.50,2.20,ease(u)),mix(1.02,1.10,u)],a:[0,-.85,mix(1.80,1.84,u)],f:mix(43,41,u),large:.45})],
    [Q.pose,(u,X,p,S)=>{const w=X-Q.coup,e=[mix(.46,.60,u),mix(3.55,3.80,ease(w/.9)),mix(.27,.25,u)],r=hypot(e[0],e[1])-(S.front||0);e[2]+=.10*Math.exp(-r*r/.35);return {de:e,a:[mix(.06,.0,u),-.4,mix(1.02,1.16,u)],f:mix(48,46.5,u),large:.5}}],
    [Q.fin,(u,X)=>{const x=X-Q.pose;return {phi:mix(-.54,-.26,etape(0,1.45,x)),D:mix(5.0,4.65,etape(0,1.45,x)),y:mix(.34,.60,etape(0,1.4,x)),vise:mix(1.74,1.72,etape(0,1.2,x)),f:mix(46,43.5,etape(0,1.4,x))}}])
   return (p,S,X,u)=>{
    const r=v(p,S,X,u);R9.cadrer(S,r);const gros=X<1.36,yeux=X>=3.30&&X<Q.coup
    M18.flouter(p,gros);S.flou18=gros?1:X>=2.44&&X<3.30?.40:yeux?.80:X>=Q.pose?.26*etape(0,.5,X-Q.pose):0;S.point18=gros?.62:X<3.30?1.25:yeux?3.2:0
    if(yeux){R9.eclaire(p,S,0,0xffd2a0,.8,.6,1.4,1.3,3.8);R9.eclaire(p,S,1,0xffb870,4,-1.1,-2.2,2.3,5)}else if(gros){R9.eclaire(p,S,0,0xffc98a,.50,-.62,.18,1.06,1.5)}else R9.eteint(p,S)
    M18.bete(p,X<Q.pose);return r}
  })(),
  fin(p,S){S.son9?.taire(.4);M18.finir(p,S);R9.eteint(p,S);S.feu9=null;airs.uSec18?.value.set(0,0,0,0);const O=U18.objets;if(O){O.caisse.visible=false;O.mailloches.forEach(m=>{m.visible=false})}p.h=S.h;p.x=S.x;p.z=S.z;for(const l of p.legs){l.px=null;l.swing=null}p.cime9=null;if(p.cape)parade.souffler(p,0);tribunes.chut=0}}
 machinerie18.grandes.tambour={sons:['clameur18','peau18','gravier18','pieds18','dune18'],preparer:p=>U18.peindre(p)}
 L.tambour=Object.assign(frapper,{name:L.tambour.name,price:L.tambour.price,note:'Le sable saute sur la peau et dessine ton emblème. Au dernier coup, la lice se ride.',court:L.tambour})
}
//@@ colosse.js
'use strict'
const colosse18={}
if(machinerie18.pointer){
 const U18=colosse18,M18=machinerie18,A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,canal,etape,alea,secousse,boum,poussiere,bout,grains}=A.outils,doux=R9.doux
 const capeDe=p=>wares.cape.items[(p===a?myLook():p.look)?.cape]||{main:p.team,second:p.team,hem:gold}
 const Q18=U18.Q={vole:.98,large:1.36,semelle:2.70,tait:3.22,coup:3.66,lent:[.15,.05,.16,.62,1.10],pose:4.46,penche:5.02,revient:5.72,fin:6.56}
 const PAS=[[-1,-1,-.27,-3.68],[-.5,1,.27,-3.46],[.64,1,.27,-2.86],[1.30,-1,-.27,-2.04],[1.96,1,.27,-1.22],[2.60,-1,-.27,-.40],[3.66,1,.25,.42],[4.40,-1,-.27,-.26]]
 const LUI=[[0,-3.70],[.12,-3.66],[.64,-3.24],[.80,-3.18],[1.30,-2.42],[1.46,-2.36],[1.96,-1.60],[2.12,-1.54],[2.60,-.78],[2.80,-.70],[3.26,-.12],[3.54,-.07],[3.66,.02],[4.0,.0],[4.4,0]]
 const EAU=[.10,.66,.46,.31],FORCES=[.42,.68,.86,1,1.7]
 const CHOCS=PAS.slice(2,7).map((p,i)=>[p[0],FORCES[i],p[2],p[3]])
 const uChocs={value:Array.from({length:5},()=>new T.Vector4(-1,0,0,0))},uLui={value:new T.Vector4()},uPieds={value:new T.Vector2()},uCoul={value:[V(),V(),V()]},uAile={value:new T.Vector4()},uRide={value:new T.Vector4()},uChute={value:-1},uCour={value:new T.Vector4()},uNet18={value:0}
 const uLa={value:new T.Matrix4()},uPlace={value:new T.Vector4()}
 coulisses.file.push(()=>{
  const O=U18.objets={},cacher=m=>{m.visible=false;m.frustumCulled=false;world.add(m);return m}
  {const nx=52,nz=46,W=3.3,D=2.9,P=[],N9=[],V9=[],I=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=(i/nx-.5)*W+EAU[0],z=-((j/nz-.5)*D+EAU[1]-.10);P.push(x,0,z);N9.push(0,1,0);V9.push(i/nx*2-1,j/nz*2-1);if(i<nx&&j<nz){const a=j*(nx+1)+i,b=a+nx+1;I.push(a,a+1,b,a+1,b+1,b)}}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N9,3));g.setAttribute('trait',new T.Float32BufferAttribute(V9,2));g.setIndex(I)
   const m=M18.sable('flaque',{uChocs,uLui,uPieds,uCoul,uPlace,uRide,uZen18:skyDome.material.uniforms.zenith,uMil18:skyDome.material.uniforms.milieu,uBas18:skyDome.material.uniforms.bas,...M18.mire,uNet18},{tete:`uniform float uNet18;uniform vec4 uChocs[5],uLui,uPlace,uRide;uniform vec2 uPieds,uMireK;uniform vec3 uCoul[3],uZen18,uMil18,uBas18,uMireO;uniform sampler2D uMire,uMireF;uniform mat4 uMireM,uMireD;
     vec2 chez18(vec2 P){vec2 v=P-uPlace.xy;return vec2(v.x*uPlace.z-v.y*uPlace.w,-v.x*uPlace.w-v.y*uPlace.z);}
     float bord18(vec2 s){vec2 v=(s-vec2(${EAU[0].toFixed(2)},${EAU[1].toFixed(2)}))/vec2(${EAU[2].toFixed(2)},${EAU[3].toFixed(2)});float h=atan(v.y,v.x);return length(v)*(1.+.13*sin(h*2.+.8)+.08*sin(h*3.-1.1)+.05*sin(h*5.+2.));}`,
    hauteur:`vec2 s=chez18(P);float d=bord18(s),n=textureLod(uVoile,P*1.3,0.).r,k=textureLod(uVoile,P*4.9,0.).g,fond=smoothstep(1.,.72,max(abs(q.x),abs(q.y)));
     float h=.030*exp(-pow((d-1.30)/.24,2.))*(.45+1.1*n)*(.8+.4*k)+.016*(n-.32)*smoothstep(1.0,1.7,d);h=max(h,0.)*smoothstep(.98,1.16,d);
     // Le grand pas : un cratère sous la semelle, une crête qui s'en va.
     float r=length((s-uRide.xy)*vec2(1.25,.86)),e=r-uRide.z;h+=uRide.w*(.085*exp(-e*e/(e>0.?.010:.045))*(.6+.8*n))*smoothstep(3.0,.6,uRide.z);
     return .0025+h*fond;`,
    couleur:`vec2 s=chez18(P);float d=bord18(s),fond=smoothstep(1.,.72,max(abs(q.x),abs(q.y)));return mix(vec3(1.),vec3(.52,.46,.42),smoothstep(1.55,1.02,d)*fond);`,
    fondu:1,mouille:`vec2 s=chez18(P);return smoothstep(1.055,.915,bord18(s))*(1.-smoothstep(.2,1.4,uRide.z)*.55*uRide.w);`})
   const f0=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{f0(s,r);const mal=[],change=(t9,de,vers)=>{if(!t9.includes(de))mal.push(de);return t9.replace(de,vers)};let f9=s.fragmentShader
    f9=change(f9,'vec3 ton18(vec2 P,vec2 q){',`vec3 lui18(vec3 P,vec3 r,vec3 fond){
      vec2 s=chez18(P.xz),v=chez18(r.xz+uPlace.xy);float t=(uLui.x-s.y)/min(-.02,v.y);if(v.y>-.02||t<0.||uLui.w<.01)return fond;if(uMireK.x>.5){vec4 k=uMireM*vec4(P+r*t,1.);vec2 u=k.xy/max(.01,k.w);vec4 l=texture2D(uMire,u);l*=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);return mix(fond,l.rgb/max(.05,l.a)*vec3(.86,.90,.97),l.a*uLui.w);}float x=s.x+v.x*t,y=P.y+r.y*t-uLui.y;vec3 c=fond;float e=.012+.004*t;
      float jambe=min(max(abs(x-.24)-.15,abs(y-.32-uPieds.x*.5)-.34),max(abs(x+.24)-.15,abs(y-.32-uPieds.y*.5)-.34)),torse=length(max(abs(vec2(x,y-.98))-vec2(.30,.26),0.))-.14,tete=length(vec2(x*.98,y-1.66))-.49,ecu=length(vec2(x+.66,y-.98))-.45,plume=min(length(vec2(x+.02,y-2.25))-.17,min(length(vec2(x+.17,y-2.40))-.18,min(length(vec2(x+.36,y-2.43))-.135,length(vec2(x+.50,y-2.34))-.085)));
      vec3 fer=mix(vec3(.10,.115,.15),vec3(.30,.33,.40),smoothstep(-.4,1.,x+y-1.1));c=mix(c,uCoul[1]*.55,smoothstep(e,-e,plume));c=mix(c,fer*.75,smoothstep(e,-e,jambe));c=mix(c,fer*.9,smoothstep(e,-e,torse));c=mix(c,vec3(.55,.33,.08),smoothstep(e,-e,ecu));c=mix(c,uCoul[0]*.45,smoothstep(e,-e,ecu+.05));
      c=mix(c,fer+vec3(.42,.27,.12)*smoothstep(.10,.0,abs(tete+.045))*smoothstep(-.05,.4,x)+.20*smoothstep(.030+e,.0,abs(x))*step(1.88,y),smoothstep(e,-e,tete));c=mix(c,vec3(.60,.36,.09),smoothstep(e,-e,max(tete,abs(y-1.86)-.03)));c=mix(c,vec3(.006),smoothstep(e,-e,max(abs(x)-.31,abs(y-1.70)-.075)));
      float yeux=length((vec2(abs(x)-.155,y-1.70))/vec2(.085,.046));c+=uCoul[2]*uLui.z*(smoothstep(1.15,.75,yeux)*2.4+.55*exp(-yeux*yeux*.32));return mix(fond,c,uLui.w);}
     // Des ronds dans l'eau, un par pas, qui partent du bord d'où il vient.
     vec3 ronds18(vec2 P){vec2 s=chez18(P),o=vec2(0.);for(int i=0;i<5;i++){float a=uChocs[i].x;if(a<=0.||a>1.6)continue;vec2 v=s-vec2(${EAU[0].toFixed(2)}+.10,${(EAU[1]-.10).toFixed(2)});float d=length(v),f=smoothstep(a*1.15,a*1.15-.16,d)*exp(-a*2.5)*exp(-d*1.1);o+=v/max(d,.02)*f*uChocs[i].y*sin(d*62.-a*46.);}
      // Après le grand pas, l'eau qui reste clapote dans tous les sens.
      o+=uRide.w*(vec2(textureLod(uVoile,P*2.7+uRide.z*.30,0.).r,textureLod(uVoile,P.yx*2.7-uRide.z*.26,0.).g)+.5*vec2(textureLod(uVoile,P*7.9-uRide.z*.5,0.).g,textureLod(uVoile,P.yx*7.9+uRide.z*.4,0.).r)-.75)*3.2;return vec3(o.x*uPlace.z-o.y*uPlace.w,0.,-o.x*uPlace.w-o.y*uPlace.z);}
     vec3 ton18(vec2 P,vec2 q){`)
    f9=change(f9,'float flaque=smoothstep(.80,.88,mouille);','float flaque=smoothstep(.80,.88,mouille);bool sec18=uNet18>.5&&flaque<.5;');f9=change(f9,'*.011*flaque);','*.004*flaque+ronds18(P)*.20*flaque);');f9=change(f9,'mix(3.6,.6,flaque)).rgb;','mix(3.6,.6,flaque)).rgb;if(flaque>.5){float h9=max(.02,rebond.y);image=mix(uBas18,uMil18,smoothstep(-.03,.2,h9));image=mix(image,uZen18,smoothstep(.1,.72,h9));if(uMireK.x>.5){vec4 k9=uMireD*vec4(uMireO+rebond*24.,1.);vec2 u9=k9.xy/max(.01,k9.w);vec4 l9=texture2D(uMireF,u9);image=mix(image,l9.rgb/max(.05,l9.a)*vec3(.80,.84,.92),l9.a*step(0.,u9.x)*step(u9.x,1.)*step(0.,u9.y)*step(u9.y,1.));}image=lui18(vLieu,rebond,image);image=mix(image,image*vec3(.62,.54,.48),.55*uRide.w);}');f9=change(f9,'image,clamp(brille*(.10+.9*rasant),0.,.92)','image,clamp(brille*(.10+.9*rasant)+.62*flaque,0.,.94)')
    f9=change(f9,'#include <opaque_fragment>','if(sec18)discard;\n#include <opaque_fragment>')
    s.fragmentShader=f9;if(mal.length)console.error('colosse : le sable a changé',mal.join(' | '))}
   O.flaque=cacher(new T.Mesh(g,m));O.flaque.receiveShadow=true;O.flaque.userData.sol18=true;O.flaque.userData.net18=uNet18}
  {const f=new T.OctahedronGeometry(1,1),q=f.attributes.position,nn=f.attributes.normal,v=V();for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),s=1+.15*sin(x*3.1+y*2.3)+.09*sin(z*4.7-x*2.);v.set(x+.16*sin(y*5+z*3),y/.66,z/.88+.16*sin(x*6)).normalize();nn.setXYZ(i,v.x,v.y,v.z);q.setXYZ(i,x*s,y*s*.66,z*s*.88)}
   const n0=U18.np=84,n2=60,n=n0+n2,g=new T.InstancedBufferGeometry();g.setAttribute('position',q);g.setAttribute('normal',f.attributes.normal);const A9=['lieu','sorte','elan'].map(k=>{const b=new T.InstancedBufferAttribute(new Float32Array(n*4),4);g.setAttribute(k,b);return b.array});g.instanceCount=n
   const r=dice(404),pose=(i,L9)=>L9.forEach((v,j)=>A9[j].set(v,i*4)),[ex,ey,ea,eb]=EAU,C=[0xa88a68,0x8a6a4c,0xc3ab86,0x6d5a4a,0xb79a72,0x94836e].map(c=>new T.Color(c))
   const G9=[[-.17,.94,.056],[-.47,.78,.030],[.62,.98,.044],[.50,1.14,.024],[-.12,1.22,.021],[.30,1.26,.030],[-.62,1.16,.036],[.70,.56,.034],[-.40,.41,.028],[.16,1.12,.016]]
   for(let i=0;i<n0;i++){let s,f9,t9;if(i<G9.length)[s,f9,t9]=G9[i];else for(let k=0;k<20;k++){const h=r(0,tau),l=r(1.22,3.1);s=ex+cos(h)*ea*l*.95;f9=ey+sin(h)*eb*l*1.1;t9=.006+.016*r(0,1)**2.2;if(f9>.08&&f9<1.48)break}const c=C[floor(r(0,C.length))],k=r(.75,1.15);pose(i,[[s,t9*.42,-f9,t9],[r(0,1),r(0,1),r(0,1),0],[c.r*k,c.g*k,c.b*k,0]])}
   for(let i=0;i<n2;i++)pose(n0+i,[[PAS[6][2]+r(-.12,.12),.585,-(PAS[6][3]+.16+r(-.24,.24)),r(.0022,.0050)],[r(0,1),r(0,1),r(0,1),2],[.86,.56,.26,0]])
   const m=new T.MeshPhongMaterial({color:0xffffff,shininess:26,specular:0x3a3a3a});m.customProgramCacheKey=()=>'cailloux18';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uChocs,uChute})
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
     attribute vec4 lieu,sorte,elan;uniform vec4 uChocs[5];uniform float uChute;varying vec3 vTon18;
     mat3 tour18(vec3 a){vec3 c=cos(a),s=sin(a);return mat3(c.y*c.z,c.y*s.z,-s.y,s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y,c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y);}
     float saut18(float t,float h){float d=2.*sqrt(2.*h/9.8),u=t/max(.01,d),v=(t-d)/max(.01,d*.45);return t<0.?0.:u<1.?h*4.*u*(1.-u):v<1.?h*.18*4.*v*(1.-v):0.;}`)
     .replace('#include <beginnormal_vertex>',`vec3 p18=lieu.xyz;float t18=lieu.w,y18=0.,tour9=0.;
      for(int i=0;i<4;i++){float d=length(p18.xz-uChocs[i].zw),h=.020*uChocs[i].y*uChocs[i].y*(.35+1.3*sorte.x)*exp(-d*.10)*(.022/(.012+t18));float a=uChocs[i].x-.02*sorte.y;if(uChocs[i].x>0.){y18=max(y18,saut18(a,h));tour9+=smoothstep(0.,.2,a)*h*(9.+14.*sorte.z);}}
      // Le grand pas : ce qui est près s'envole, et retombe plus loin.
      {float a=uChocs[4].x;vec2 v=p18.xz-uChocs[4].zw;float d=max(.05,length(v)),k=exp(-d*.9)*(.45+.9*sorte.y);if(sorte.w>1.5){float b=mod(uChute-sorte.x*.9,.9);y18=uChute>sorte.x*.9&&uChocs[4].x<=0.&&b<.35?-4.9*b*b:-9.;}
       else if(a>0.){float vy=(1.2+2.6*sorte.x)*k*(.030/(.016+t18)),T=2.*vy/9.8,b=min(a,T);p18.xz+=v/d*(.4+1.5*sorte.z)*k*b;y18=vy*b-4.9*b*b;tour9+=b*(8.+14.*sorte.y);}}
      mat3 R18=tour18(vec3(sorte.x*6.28,sorte.y*6.28,sorte.z*6.28)*(1.-sorte.w)+vec3(tour9,tour9*.6,tour9*.8));vec3 objectNormal=R18*normal;vTon18=elan.rgb*(sorte.w>.5?1.:.62+.38*smoothstep(-.8,.5,(R18*position).y));`)
     .replace('#include <begin_vertex>','vec3 transformed=R18*(position*t18)*(sorte.w>.5?.8:1.)+p18+vec3(0.,y18,0.);if(transformed.y<-.2)transformed=vec3(0.,-9.,0.);')
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vTon18;').replace('#include <color_fragment>','diffuseColor.rgb=vTon18;')}
   O.cailloux=cacher(new T.Mesh(g,m));O.cailloux.castShadow=false}
  {const DOIGTS=15,phase=a=>a*DOIGTS+1.1*sin(a*2+.7)+.9*sin(a*3-1),sky=skyDome.material.uniforms,NAPPE=`
      uniform vec4 uCour;
      // x : le doigt (0 au creux, 1 au bout, tout en rondeur) ; y : la nappe, plus haute d'un côté que de l'autre.
      vec2 dent18(float a){float f=.5+.5*cos(a*${DOIGTS}.+1.1*sin(a*2.+.7)+.9*sin(a*3.-1.));return vec2(f*f*(3.-2.*f)*(.62+.38*sin(a*4.+1.3)*cos(a*3.+.4)),.5+.5*sin(a*2.-.6)*cos(a*3.+1.));}
      vec3 nappe18(float a,float v,float w){float vie=sin(3.1416*min(1.,(w+.03)/.52)),s=min(1.,v/.60),t=max(0.,(v-.60)/.40)*4.9;vec2 d=dent18(a);
       float H=vie*(.24+.13*d.y+.27*d.x),r=(.0115+.0215*d.x)*(.40+.60*vie),R=.26+1.05*w+(.13+.70*w)*s+(.07+.06*d.x+.34*w)*s*s*s,y=H*s*(1.36-.36*s*s);
       vec2 q=vec2(R,y)+vec2(.70,.71)*r*sin(t)+vec2(.71,-.70)*r*(1.-cos(t));return vec3(uCour.x+q.x*sin(a)*.94,max(-.05,q.y-.02),uCour.y+q.x*cos(a)*1.05);}`,
    CIEL=`uniform vec3 uZen18,uMil18;vec3 dehors18(vec3 n){return mix(vec3(.50,.30,.15),mix(uMil18,uZen18,smoothstep(.1,.9,n.y)),smoothstep(-.12,.16,n.y));}`
   const nu=240,nv=20,P=[],I=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)P.push(i/nu*tau,j/nv,0);for(const i of Array.from({length:nu},(_,i)=>i).sort((a,b)=>cos((b+.5)/nu*tau)-cos((a+.5)/nu*tau)))for(let j=0;j<nv;j++){const a=j*(nu+1)+i,b=a+nu+1;I.push(a,a+1,b,a+1,b+1,b)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(P.map((_,i)=>i%3===2?1:0),3));g.setIndex(I)
   const m=new T.MeshPhongMaterial({color:0xffffff,side:T.DoubleSide,shininess:140,specular:0xffffff,transparent:true,forceSinglePass:true});m.customProgramCacheKey=()=>'couronne18c';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uCour,uVoile:ciel.commun.uVoile,uZen18:sky.zenith,uMil18:sky.milieu})
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec4 vEau;'+NAPPE)
     .replace('#include <beginnormal_vertex>','float w18=max(0.,uCour.z);vec3 q18=nappe18(position.x,position.y,w18),objectNormal=normalize(cross(nappe18(position.x+.012,position.y,w18)-nappe18(position.x-.012,position.y,w18),nappe18(position.x,position.y+.012,w18)-nappe18(position.x,position.y-.012,w18))+vec3(0.,1e-6,0.));vEau=vec4(position.xy,w18,dent18(position.x).x);').replace('#include <begin_vertex>','vec3 transformed=q18;')
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vEau;uniform sampler2D uVoile;'+CIEL).replace('#include <color_fragment>',`float v18=min(1.,vEau.y/.60),levre18=smoothstep(.56,.70,vEau.y);vec2 c18=vec2(cos(vEau.x),sin(vEau.x));float n18=texture2D(uVoile,c18*.62+vec2(v18*.34-vEau.z*.5,v18*.22)).r,l18=texture2D(uVoile,c18*1.7+vec2(v18*.10-vEau.z*.9,.4)).g;
      // Elle se perce en ronds, tard, d'abord là où elle est mince : jamais en éclats.
      float plein18=(n18-.20)*1.7+.34*(1.-v18)+.22*levre18-1.25*smoothstep(.16,.50,vEau.z)*(.55+.45*v18);if(plein18<0.)discard;float bord18=smoothstep(.10,.02,plein18);
      diffuseColor.rgb=mix(vec3(.30,.56,.66),vec3(.92,.97,1.),clamp(.55*levre18+.8*bord18+.45*smoothstep(.20,.0,v18)+.35*smoothstep(.46,.70,l18),0.,1.));diffuseColor.a=clamp(.24+.26*smoothstep(.36,.68,l18)+.46*smoothstep(.30,.0,v18)+.36*levre18+.55*bord18,0.,1.);`)
     .replace('#include <opaque_fragment>',`vec3 oeil18=normalize(vViewPosition),r18=inverseTransformDirection(reflect(-oeil18,normal),viewMatrix);float ras18=pow(1.-abs(dot(normal,oeil18)),2.2),brille18=min(1.,dot(reflectedLight.directSpecular,vec3(.33))*1.6);
      outgoingLight=mix(outgoingLight,dehors18(r18)*1.25,.18+.62*ras18)+reflectedLight.directSpecular*1.2;diffuseColor.a=min(1.,diffuseColor.a+.55*ras18+brille18);\n#include <opaque_fragment>`)}
   O.couronne=cacher(new T.Mesh(g,m));O.couronne.castShadow=false
   {const r=dice(733),L9=[];for(let k=0;k<DOIGTS;k++){let a=0,b=tau;const but=(Math.ceil(phase(0)/tau)+k)*tau;for(let i=0;i<40;i++){const c=(a+b)/2;phase(c)<but?a=c:b=c}for(let q=0;q<4;q++)L9.push([(a+b)/2+r(-.012,.012),.05+.065*q+r(0,.03),(.026-.0038*q)*r(.75,1.2),0])}
    for(let i=0;i<230;i++)L9.push([r(0,tau),r(0,1),.0065+.020*r(0,1)**2.4,1+r(0,.99)])
    const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setAttribute('normal',new T.Float32BufferAttribute([0,0,1,0,0,1,0,0,1,0,0,1],3));g.setIndex([0,1,2,0,2,3]);g.setAttribute('sorte',new T.InstancedBufferAttribute(new Float32Array(L9.flat()),4));g.instanceCount=L9.length
    const m=new T.MeshPhongMaterial({color:0xffffff,shininess:160,specular:0xffffff,transparent:true});m.customProgramCacheKey=()=>'gouttes18';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uCour,uZen18:sky.zenith,uMil18:sky.milieu})
     s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 sorte;varying vec2 vRond;varying vec4 vAxe;'+NAPPE).replace('#include <project_vertex>',`float w18=uCour.z,de18=0.,k18=fract(sorte.w);vec3 p18,e18;
       if(sorte.w<.5){de18=sorte.y;p18=nappe18(sorte.x,.82,de18);e18=(nappe18(sorte.x,.82,de18+.012)-nappe18(sorte.x,.82,de18-.012))/.024;e18.y=max(e18.y,0.)+.25;}
       else{vec2 d=vec2(sin(sorte.x),cos(sorte.x));float f=sorte.y*sorte.y;p18=vec3(uCour.x,.0,uCour.y)+vec3(d.x*.20,.01,d.y*.23);e18=vec3(d.x,0.,d.y)*(.55+3.1*f+.5*k18);e18.y=1.2+3.9*k18*(1.-.55*f);}
       float a18=w18-de18;vec3 c18=p18+e18*a18-vec3(0.,4.9*a18*a18,0.);e18.y-=9.8*a18;float t18=sorte.z*smoothstep(0.,.03,a18);if(a18<=0.||c18.y<-.03)t18=0.;
       vec4 mvPosition=modelViewMatrix*vec4(c18,1.);vec3 f18=mat3(modelViewMatrix)*e18;float l18=length(f18.xy);vec2 x18=l18>.05?f18.xy/l18:vec2(0.,1.);mvPosition.xy+=x18*position.y*t18*(1.+min(1.5,l18*.26))+vec2(x18.y,-x18.x)*position.x*t18;vRond=position.xy;vAxe=vec4(x18,vec2(x18.y,-x18.x));gl_Position=projectionMatrix*mvPosition;`)
     s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vRond;varying vec4 vAxe;'+CIEL).replace('#include <normal_fragment_begin>','float d18=length(vRond),bout18=fwidth(d18)*1.4;if(d18>1.)discard;vec2 u18=vRond.y*vAxe.xy+vRond.x*vAxe.zw;vec3 normal=normalize(vec3(u18,sqrt(max(.0004,1.-d18*d18)))),nonPerturbedNormal=normal;').replace('#include <normal_fragment_maps>','')
      .replace('#include <opaque_fragment>',`vec3 n18=inverseTransformDirection(normal,viewMatrix);float ras18=pow(1.-normal.z,1.6);vec3 dedans18=dehors18(vec3(-n18.x,-n18.y*1.3-.05,-n18.z));outgoingLight=mix(dedans18*vec3(.80,.93,1.),dehors18(n18)*1.1,ras18*.7)+reflectedLight.directSpecular*2.5;diffuseColor.a=min(1.,.62+.38*ras18+dot(reflectedLight.directSpecular,vec3(.5)))*smoothstep(1.,1.-bout18,d18);\n#include <opaque_fragment>`)}
    O.gouttes=cacher(new T.Mesh(g,m));O.gouttes.castShadow=false}}
  {const M=new Mason(),bord=(h,k=1)=>{const z=-.055-.249*k*cos(h),w=.149*k*(1-.17*Math.exp(-(((z-.045)/.075)**2)));return [w*sin(h),z]},n=30;M.color(0x40281a);const c=M.vert(0,-.1545,-.055,0,-1,0,0,0,0);let av=null;for(let i=0;i<=n;i++){const [x,z]=bord(i*tau/n),q=M.vert(x,-.1535,z,.15*x,-1,.1*z,x,z,0);if(av!==null)M.tri(c,av,q);av=q}
   M.strand(Array.from({length:n+1},(_,i)=>{const [x,z]=bord(i*tau/n,.985);return [x,-.150,z]}),Array(n+1).fill(.0095),0x6b4a2c,0,5);for(let i=0;i<22;i++){const [x,z]=bord((i+.5)*tau/22,.80);if(z<.07)M.lathe(x,-.1535,z,[[0,-.0085],[.008,-.0075],[.0125,-.003],[.0135,.001]],0xb9bcc6,4,9)}
   for(const [x,z] of [[0,-.225],[-.045,-.175],[.045,-.175],[0,-.125],[-.05,-.075],[.05,-.075],[0,-.02]])M.lathe(x,-.1535,z,[[0,-.009],[.009,-.008],[.0135,-.003],[.0145,.001]],0xb9bcc6,4,9);M.strand(Array.from({length:13},(_,i)=>{const [x,z]=bord(PI+(i/12-.5)*2.5,.80);return [x,-.157,z]}),Array(13).fill(.0115),0x9a9da8,4,6)
   const g=cacher(new T.Group());M.build(g);world.add(g);g.traverse(m=>{m.castShadow=false});O.semelle=g}
  {const P=[],N9=[],K=[],B=[],I=[],coque=(cote)=>{const n0=P.length/3,na=16,nb=12;for(let j=0;j<=nb;j++)for(let i=0;i<=na;i++){const h=PI*i/na,e=PI*.5*j/nb,x=cote*sin(h)*cos(e)*.82,z=-cos(h)*cos(e),y=sin(e)*.72;P.push(x,y+.10,z);N9.push(x/.7,y/.55,z);const pts=[[.36,.56,-.40],[.40,.56,.16],[.62,.22,-.10],[.34,.36,.66]],noir=pts.some(([a9,b9,c9])=>hypot(abs(x)-a9,(y-b9)*.8,z-c9)<.125);K.push(...(noir?[.02,.015,.015]:[.95,.035,.018]));B.push(cote);if(i<na&&j<nb){const a=n0+j*(na+1)+i,b=a+na+1;I.push(a,b,a+1,a+1,b,b+1)}}}
   coque(1);coque(-1)
   const boule=(x,y,z,rx,ry,rz,c,part=0)=>{const n0=P.length/3,na=10,nb=6;for(let j=0;j<=nb;j++)for(let i=0;i<=na;i++){const h=tau*i/na,e=PI*(j/nb-.5),X=cos(e)*sin(h),Y=sin(e),Z=cos(e)*cos(h);P.push(x+X*rx,y+Y*ry,z+Z*rz);N9.push(X/rx,Y/ry,Z/rz);K.push(...c);B.push(part);if(i<na&&j<nb){const a=n0+j*(na+1)+i,b=a+na+1;I.push(a,a+1,b,a+1,b+1,b)}}}
   boule(0,.14,.02,.70,.20,.88,[.03,.025,.03]);boule(0,.24,-.94,.42,.30,.30,[.03,.025,.03]);for(const c of [-1,1]){boule(c*.26,.34,-1.12,.10,.11,.07,[.95,.93,.86]);boule(c*.15,.40,-1.32,.028,.028,.20,[.03,.025,.03]);for(let k=0;k<3;k++)boule(c*.78,.05,-.55+.5*k,.38,.05,.055,[.04,.03,.03],c*(3+k))}
   for(const c of [-1,1]){const n0=P.length/3;const tour=[[.95,.08],[.05,-.52],[.35,-.64],[.80,-.62],[1.30,-.42],[1.70,-.05],[1.88,.35],[1.80,.66],[1.50,.80],[1.10,.72],[.65,.42],[.20,-.10]];for(const [x,z] of tour){P.push(c*x,.46,z);N9.push(0,1,0);K.push(x/1.9,(z+.65)/1.45,2);B.push(c*2)}for(let k=1;k<tour.length;k++)I.push(n0,n0+k,n0+(k+1<tour.length?k+1:1))}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N9,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setAttribute('morceau',new T.Float32BufferAttribute(B,1));g.setIndex(I)
   const m=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:60,specular:0x777777});m.customProgramCacheKey=()=>'coccinelle18b';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uAile});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float morceau;uniform vec4 uAile;')
     .replace('#include <begin_vertex>',`vec3 transformed=position;float m18=abs(morceau),c18=sign(morceau);
      if(m18>.5&&m18<1.5){float a=uAile.x*1.25*c18;vec3 v=transformed-vec3(0.,.35,-.85);float co=cos(a),si=sin(a);v.xz=vec2(co*v.x+si*v.z,-si*v.x+co*v.z);v.y+=uAile.x*.45*(v.z*.5+.2);transformed=v+vec3(0.,.35,-.85);}
      else if(m18>1.5&&m18<2.5){float a=uAile.x<.05?0.:sin(uAile.y)*1.05;transformed.y+=abs(position.x)*sin(a);transformed.x*=cos(a)*smoothstep(0.,.35,uAile.x);if(uAile.x<.05)transformed=vec3(0.,.2,0.);}
      else if(m18>2.5){transformed.z+=.12*sin(uAile.z+m18*2.1+c18*1.57);transformed.y-=.02;}`)
    s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      if(vColor.b>1.5){vec2 w=vColor.rg;float v18=smoothstep(.040,.014,min(min(abs(w.y-.12-.30*w.x),abs(w.y-.08-.62*w.x)),abs(w.y-.04-.95*w.x*w.x)));if(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>.30+.55*v18)discard;diffuseColor.rgb=mix(vec3(.66,.55,.44),vec3(.16,.10,.08),v18);}`)}
   O.bete=cacher(new T.Mesh(g,m));O.bete.castShadow=false}
 })
 const {mouler,mode,souffle,masse,al,chance}=grenier,va=(k,e=.5)=>k*al(1-e,1+e)
 mouler('pas18',1.3,0.085,3,x=>{masse(x,0,74,34,.26,3.6);masse(x,.012,128,58,.10,1.5);souffle(x,0,{a:.002,d:.07,lo:40,hi:380,k:3.0});souffle(x,.01,{a:.006,d:.06,lo:500,hi:3000,k:.7,rude:8});for(let i=0;i<7;i++)mode(x,.05+.16*al(0,1),al(700,2600),al(.02,.06),va(.12));souffle(x,.05,{a:.04,d:.20,lo:60,hi:260,k:1.3})})
 mouler('cailloux18',.55,0.06,4,x=>{for(let i=0;i<26;i++){const q=.02+.34*al(0,1)**.8,b=al(1500,4200),k=va(.8,.6)*(1-q);mode(x,q,b,al(.003,.009),k);mode(x,q,b*al(1.7,2.4),al(.002,.005),k*.5);souffle(x,q,{a:.0003,d:.0014,lo:1800,hi:8000,k:k*.7})}})
 mouler('gerbe18',1.1,0.12,2,x=>{souffle(x,0,{a:.003,d:.09,lo:300,hi:5200,k:2.8});souffle(x,.03,{a:.05,d:.22,lo:900,hi:7800,k:1.5,n:1200});masse(x,0,190,70,.05,1.4);for(let i=0;i<34;i++){const q=.12+.7*al(0,1),f=al(700,2300);mode(x,q,f,al(.006,.016),va(.35)*(1-q));mode(x,q+.004,f*1.5,.006,va(.2)*(1-q))}})
 mouler('aile18',.9,0.05,2,x=>{souffle(x,0,{a:.10,d:.30,lo:140,hi:900,k:1.6,rude:118});souffle(x,.02,{a:.12,d:.26,lo:900,hi:3000,k:.5,rude:118})})
 mouler('plaque18',.9,0.07,3,x=>{for(let i=0;i<9;i++){const q=.02+.6*al(0,1),b=al(380,1500);mode(x,q,b,al(.03,.09),va(.4));mode(x,q,b*al(2.1,2.9),al(.015,.05),va(.22));souffle(x,q,{a:.004,d:.03,lo:600,hi:3600,k:va(.25)})}souffle(x,0,{a:.16,d:.24,lo:90,hi:420,k:.9,rude:16})})
 const piedsA=(X,cote)=>{let p=null,n=null;for(const k of PAS)if(k[1]===cote){if(k[0]<=X)p=k;else if(!n)n=k}if(!n)return {s:p[2],f:p[3],y:0,rx:0,u:-1};const grand=n[0]===Q18.coup,petit=n[0]>Q18.coup,de=petit?n[0]-.42:n[0]===PAS[2][0]?.10:(PAS.filter(k=>k[0]<n[0]).at(-1)[0]+(grand?.16:.12)),u=clamp((X-de)/(n[0]-de)),H=petit?.07:grand?.60:.30
  const haut=grand?(u<.42?ease(u/.42):u<.885?1:1-((u-.885)/.115)**2.4):(u<.5?ease(u/.5):u<.68?1:1-((u-.68)/.32)**2.6),av=grand?ease(clamp(u/.60)):ease(clamp((u-.08)/.80));return {s:mix(p[2],n[2],av)+.03*cote*sin(PI*u),f:mix(p[3],n[3]+(grand?.10*(1-ease(clamp((u-.885)/.115))):0),av),y:H*haut,rx:u<=0||u>=1?0:grand?mix(-.5*sin(PI*min(1,u*2.2)),.30,ease(clamp((u-.45)/.25)))*(u>.9?1-(u-.9)/.1:1):(-.55*sin(PI*min(1,u*2.1))+.34*sin(PI*clamp((u-.45)/.55))),u}}
 const CORPS={noms:['rx','ry','rz','tx','ty','bas','py'],
  a:[[0,-.76,.02,-.10],[3.0,-.80,.06,-.08],[3.56,-.86,.22,.02],[3.70,-.84,.06,-.18],[4.46,-.82,.10,-.20],[5.10,-.70,.30,-.44],[6.56,-.70,.31,-.45]],
  b:[[0,.78,.0,-.06],[3.0,.82,.06,-.02],[3.56,.90,.34,.10],[3.70,.92,.10,-.10],[4.46,.88,.30,-.08],[5.00,.86,.62,-.06],[6.56,.86,.63,-.06]],
  c:[[0,.03,0,0,-.06,0,.02,0],[2.7,.05,0,0,-.12,0,.02,0],[3.50,.16,0,0,-.10,0,-.02,.03],[3.66,-.16,.05,0,-.14,0,.17,-.03],[3.90,-.20,.05,0,-.10,0,.19,-.03],[4.46,-.10,.02,0,-.10,0,.10,0],[5.02,-.44,-.05,.03,-.34,.06,.13,0],[5.62,-.45,-.05,.03,-.36,.07,.13,0],[5.82,-.44,-.03,.03,-.42,-.26,.13,0],[6.14,-.44,-.03,.03,-.42,-.26,.13,0],[6.36,-.45,-.04,.03,-.36,.07,.13,0],[6.56,-.45,-.04,.03,-.36,.07,.13,0]],
  l:[[0,-1.15,-.40],[3.0,-1.10,-.30],[3.56,-1.0,.30],[3.72,-1.25,-.35],[4.46,-1.0,.40],[5.02,-.62,1.18],[6.56,-.60,1.20]]}
 const YEUX=[[4.9,0,-.004,1,.35,0],[5.10,0,-.006,1.12,.35,0],[5.70,0,-.006,1.12,.35,0],[5.84,-.085,-.008,1.15,0,0],[6.10,-.085,-.008,1.10,0,.15],[6.30,0,-.004,.95,0,.85],[6.6,0,-.004,.95,0,.85]]
 const PUBLIC=[[0,.97],[1.30,.95],[2.70,.93],[3.24,1.13],[3.64,1.13],[3.66,0]]
 const v1=V(),v2=V(),v3=V()
 const marcher={T:Q18.fin,bref:.2,dit:Q18.coup+.74,Q:Q18,gros:false,film:film([0,{a:[-.76,.02,-.10],b:[.78,.0,-.06],l:[-1.15,-.40]}],[Q18.fin,{}]),
  debut(p,S){
   const O=U18.objets;M18.voile('geant');S.son9=canal();S.feu9={};S.image9=()=>M18.nettete(S);S.suite=0;S.flou18=0;S.sortie=0
   for(const m of [O.flaque,O.cailloux,O.couronne,O.gouttes]){m.position.set(S.x,S.sol,S.z);m.rotation.y=S.h;m.visible=m===O.flaque||m===O.cailloux;m.updateMatrixWorld()}O.bete.visible=true
   uPlace.value.set(S.x,S.z,cos(S.h),sin(S.h));uRide.value.set(PAS[6][2],PAS[6][3]+.08,0,0);for(const c of uChocs.value)c.x=-1;const c=capeDe(p);[new T.Color(c.main),new T.Color(c.second??c.main),p.lids?p.lids.tone.value:new T.Color(0xffc048)].forEach((k,i)=>uCoul.value[i].set(k.r,k.g,k.b))
   const l=R9.la(S,0,piste(LUI,S.t0)[0]);presente.poser(p,l[0],l[2],S.h);p.legs[1].foot.add(O.semelle);O.semelle.position.set(0,0,0);O.semelle.visible=false},
  pas(p,S,X,d){
   const Q=Q18,O=U18.objets,u=X-Q.coup,apres=u>=0,bruit=(k,o)=>M18.bruit(S,k,o)
   {const [v,a0,a1,b0,b1]=Q.lent;S.lent=apres?mix(mix(1,v,etape(a0,a1,u)),1,etape(b0,b1,u)):.80}S.suite+=d*(apres?S.lent:1)
   const l=R9.la(S,0,piste(LUI,X)[0]);p.x=l[0];p.z=l[2];p.h=S.h;tenir(p,CORPS,X)
   const D9=piedsA(X,1),G9=piedsA(X,-1);S.pieds=[G9,D9];p.jambes18=S.pieds.map(q=>{const w=R9.la(S,q.s,q.f,q.y);return {x:w[0],y:q.y,z:w[2],rx:q.rx}})
   if(p.mise9){const k=clamp((D9.y-G9.y)/.3,-1,1),c=CHOCS.reduce((s,[x,f9])=>{const w=X-x;return w>=0&&w<.5?max(s,min(1,f9)*Math.exp(-w*8)*min(1,w/.03)):s},0),m=p.mise9,h=X<Q.pose?1:0;m.bas=(m.bas||0)+.055*CHOCS.reduce((s,[x])=>x<Q.coup?max(s,etape(x-.12,x,X)*(1-etape(x+.10,x+.44,X))):s,0);m.rz=(m.rz||0)+.085*k*h;m.px=(m.px||0)-.05*k*h;m.py=(m.py||0)-.050*c+.02*abs(k)*h;m.rx-=.05*c;m.a[2]+=.10*k*h;m.b[2]-=.10*k*h}
   p.regard18=X>4.9?piste(YEUX,X):null
   CHOCS.forEach(([x,f9,s,f],i)=>{const c=uChocs.value[i];S.une('h'+i,x,()=>{S['s'+i]=S.suite});c.set(S['s'+i]===undefined?-1:max(1e-4,S.suite-S['s'+i]),f9,s,-(f+.08))})
   {const w=S.s4===undefined?0:S.suite-S.s4,r=.52+10.5*w;uRide.value.z=.18+1.9*w;uRide.value.w=w>0?etape(0,.03,w)*Math.exp(-w*.9):0;S.front=w>0?r:0;if(w>0){const q=R9.la(S,PAS[6][2],PAS[6][3]+.08);M18.rider(q,r,.125*etape(0,.05,w)/(1+.08*r)*(1-etape(5.5,8.5,r)),0,{traine:.75})}}
   uLui.value.set(piste(LUI,X)[0],p.mise9?-(p.mise9.bas||0)*.3:0,.9+.25*sin(X*5),1-etape(Q.semelle-.1,Q.semelle+.5,X));uPieds.value.set(D9.y,G9.y)
   M18.humeur(apres?1.4:.2,piste(PUBLIC,X)[0]);{let k=-1,f9=0;for(const [x,q9] of CHOCS)if(X>=x){k=X-x;f9=q9}if(apres)k=S.suite-S.s4;M18.pied.value.set(k,min(.5,.10+.26*f9*f9),S.h,apres?1:.0)}
   const nuit=etape(1.96,3.30,X)*(1-etape(Q.coup,Q.coup+.05,X));Object.assign(S.feu9,{hemi:(1-.40*nuit)*(apres?1+.22*Math.exp(-u*4):1),soleil:(1-.52*nuit)*(apres?1+.26*Math.exp(-u*4):1),froid:1,expo:apres?1+.08*Math.exp(-u*5)*(doux?.3:1):1})
   this.sons(p,S,X,bruit);if(p.cape)parade.souffler(p,apres?.8*Math.exp(-max(0,S.suite-(S.s4||0))*1.8)+.10:.16,1);if(apres)p.cime9=[.34*Math.exp(-(S.suite-S.s4)*2.4)*cos((S.suite-S.s4)*9),.04*sin(X*3)]
   uChute.value=X>3.0?X-3.0:-1;uCour.value.set(PAS[6][2],-(PAS[6][3]+.10),S.s4===undefined?-1:S.suite-S.s4,0)
   this.voler(p,S,X)
  },
  sons(p,S,X,bruit){
   const Q=Q18;CHOCS.forEach(([x,f9,s,f],i)=>S.une('b'+i,x,()=>{const grand=i===4,q=R9.la(S,s,f+.06);if(grand)S.son9?.rendre();bruit('pas18',{g:grand?1.6:.55+.55*f9,v:grand?.78:1.02-.05*i});bruit('cailloux18',{g:.35+.5*f9,q:.10+.02*i,v:alea(.9,1.1)});boum(grand?40:62-4*i,grand?.62:.26+.16*f9,grand?1.3:.6);R9.secoue(grand?1.7:.35+.55*f9)
     poussiere(q[0],q[2],{n:grand?9:8+i*3,v:grand?4.4:1.5+.4*i,taille:grand?.44:.34+.03*i,force:grand?.34:.5,haut:.5,rayon:.22});if(grand){bruit('gerbe18',{g:1.1});foley(1200,140,.5,.4)}}))
   S.une('vole',Q.vole,()=>bruit('aile18',{g:.9,q:0}));S.une('plaque',Q.semelle+.10,()=>bruit('plaque18',{g:.55}));S.une('tait',Q.tait,()=>S.son9?.taire(.12));S.une('coeur',Q.tait+.12,()=>parade.son.coeur(.55))
   S.une('cri',Q.coup+.34,()=>{bruit('clameur18',{g:.85,v:.9});cheer(1.6);rumeur.jouer?.('oh',{gain:.9,plat:true});rumeur.jouer?.('hourra',{gain:.55,plat:true,attente:.7})});S.une('penche',Q.pose+.05,()=>bruit('plaque18',{g:1.0,v:.88}));S.une('souffle',Q.penche,()=>foley(160,70,.9,.16));S.une('vient',Q.revient-.42,()=>bruit('aile18',{g:.8,v:1.06}));S.une('pose',Q.revient+.06,()=>tone(1760,1740,.35,'sine',.035));S.une('sourit',6.30,()=>{tone(1175,1172,.5,'sine',.03);tone(1568,1560,.6,'sine',.03)})
  },
  voler(p,S,X){const O=U18.objets,m=O.bete,Q=Q18,t18=.024;let q,cap,ouvre=0,pique=0,roule=0;const saut=(w,h)=>{const D9=2*sqrt(2*h/9.8);return w<0||w>D9?0:h*4*(w/D9)*(1-w/D9)}
   if(X<Q.vole){const k=.02*sin(X*1.4),h=saut(X-CHOCS[0][0],.016);q=[-.17+.010*sin(X*2.1),.945+.012*X,.056*.72+.012+h];cap=2.1+.6*X+k;pique=-.05}
   else if(X<Q.large){const w=X-Q.vole,k=w/(Q.large-Q.vole);ouvre=min(1,w/.10);q=[-.17+.16*k+.10*k*k+.04*sin(w*22),.96+.16*k,.062+.50*k**1.4+.02*sin(w*31)];cap=2.9+1.2*k;pique=.5*k}
   else if(X<Q.revient-.62){m.visible=false;return}
   else{const w=clamp((X-Q.revient+.62)/.62),e=this.rebord(p);if(!e){m.visible=false;return}const h=1-w,c=R9.la(S,.9*h+.12*sin(w*13)*h,1.0*h,0),b=R9.la(S,0,0,0);ouvre=w<1?1:1-ease(clamp((X-Q.revient-.12)/.16));m.position.set(e.x+(c[0]-b[0]),e.y-.55*h*h+.10*sin(w*9)*h,e.z+(c[2]-b[2]));m.rotation.set(.35*h,S.h+mix(.4,1.5,w)+.10*sin(X*3),0,'YXZ');m.scale.setScalar(t18*1.35);m.visible=true;uAile.value.set(ouvre,X*150,X>Q.revient?X*9:0,0);return}
   const w9=R9.la(S,q[0],q[1],q[2]);m.position.set(w9[0],w9[1],w9[2]);m.rotation.set(pique,S.h+cap,roule,'YXZ');m.scale.setScalar(t18);m.visible=true;uAile.value.set(ouvre,X*150,X<Q.vole?X*14:0,0)},
  rebord(p){const m=p.shield.visible&&p.worn?.ecu?.m;if(!m){p.hands[0].hand.updateWorldMatrix(true,false);return p.hands[0].hand.localToWorld(v1.set(0,.10,-.02))}m.updateWorldMatrix(true,false);return M18.sommet(m,v1)},
  vue:(()=>{
   const Q=Q18
   const v=R9.vues(
    [Q.large,(u,X)=>({de:[mix(.24,.16,u),mix(1.80,1.68,u),mix(.455,.53,u)],a:[mix(.10,.09,u),-.10,mix(.04,.07,u)],f:mix(38,36,u),large:.25})],
    [Q.semelle,(u,X,p,S)=>{const f=piste(LUI,X)[0];return {de:[mix(1.15,.95,u),f+mix(3.05,2.62,u),.17],a:[mix(-.05,.0,u),f-.2,mix(1.18,1.28,u)],f:mix(52,57,u),large:.45}}],
    [Q.coup,(u,X)=>{const k=ease(clamp(u*1.25));return {de:[mix(.44,.31,k),mix(1.36,1.00,k),mix(.17,.115,k)],a:[mix(.10,.255,k),mix(-.10,.38,k),mix(.86,.60,k)],f:mix(56,64,k),large:.3}}],
    [Q.pose,(u,X)=>({de:[mix(1.22,1.50,ease(u)),mix(2.05,2.72,ease(u)),mix(.27,.33,u)],a:[mix(.12,.04,u),.20,mix(.80,1.14,ease(u))],f:mix(57,52,u),large:.45})],
    [Q.fin,(u,X)=>{const k=ease(clamp((X-Q.pose)/.9)),l=clamp((X-Q.pose)/(Q.fin-Q.pose));return {de:[mix(.70,.92,l),mix(2.10,2.36,l),mix(.26,.46,l)],a:[mix(.02,.0,k),.30,mix(1.12,1.33,k)],cote:.24,f:mix(60,55.5,l),large:.35}}])
   return (p,S,X,u)=>{
    const r=v(p,S,X,u);R9.cadrer(S,r);const un=X<Q.large,trois=X>=Q.semelle&&X<Q.coup
    if(un&&!parade.mire){const O=U18.objets,tour=Array.from({length:14},(_,i)=>{const h=i/14*tau,q=R9.la(S,EAU[0]+cos(h)*EAU[2]*1.12,EAU[1]+sin(h)*EAU[3]*1.12);return [q[0],q[2]]});parade.mire=()=>M18.mirer(S,S.sol+.003,tour,[O.flaque,O.cailloux,O.couronne,O.bete])}else if(!un&&parade.mire){parade.mire=null;M18.ternir()}
    S.flou18=un?1:trois?.35:X>=Q.pose?.38*etape(0,.5,X-Q.pose):0;S.point18=un?2.2:trois?2.0:X>=Q.pose?1.9:0
    if(trois){R9.eclaire(p,S,0,0xffb878,1.15*etape(2.95,3.25,X),.62,1.10,.16,1.7);R9.eclaire(p,S,1,0xffb870,2.4,-1.3,-1.4,1.9,4.5)}else if(X>=Q.pose)R9.eclaire(p,S,0,0xffe0b4,1.1*etape(0,.4,X-Q.pose),.9,1.9,.55,3.6);else R9.eteint(p,S)
    {const O=U18.objets;O.flaque.visible=O.cailloux.visible=true;O.semelle.visible=trois&&!p.legs[1].perdu;O.couronne.visible=uCour.value.z>0&&uCour.value.z<.50&&X<Q.pose;O.gouttes.visible=uCour.value.z>0&&uCour.value.z<1.1&&X<Q.pose}M18.flouter(p,un);M18.bete(p,X<Q.pose);return r}
  })(),
  fin(p,S){parade.mire=null;M18.ternir();S.son9?.taire(.4);p.jambes18=null;for(const l of p.legs){l.px=null;l.swing=null}M18.finir(p,S);R9.eteint(p,S);S.feu9=null;const O=U18.objets;if(O){for(const k in O)O[k].visible=false;world.add(O.semelle)}p.h=S.h;p.x=S.x;p.z=S.z;p.cime9=null;if(p.cape)parade.souffler(p,0);tribunes.chut=0}}
 marcher.apres=(p,S,X)=>{if(p.armed&&X<Q18.pose+.4)M18.relever(p);if(X>Q18.pose)M18.montrerEcu(p,etape(Q18.pose+.1,Q18.penche+.2,X));if(X>Q18.revient-.7)marcher.voler(p,S,X)}
 machinerie18.grandes.geant={sons:['clameur18','pas18','cailloux18','gerbe18','aile18','plaque18']}
 L.geant=Object.assign(marcher,{name:L.geant.name,price:L.geant.price,note:'Les cailloux sautent avant qu\u2019on te voie. Puis tu te penches, et tu regardes.',court:L.geant})
}
//@@ fresque.js
'use strict'
const fresque19={but:'',montrer(){},ranger(){}}
{
 const W=fresque19,o=$('#veil'),dom=!R.software&&typeof document.createElement==='function'&&!!document.body&&typeof Image==='function'&&typeof setTimeout==='function'&&typeof o?.append==='function'
 const titres={maison:'Ta maison',histoire:'Ton histoire'},conseils=['Reste un instant au menu : la ville s\u2019y prépare toute seule, et elle s\u2019ouvre bien plus vite.','Devant un marchand, ton doigt fait tourner l\u2019arme ou le bouclier que tu regardes.','La foire t\u2019attend : tir à l\u2019arc, course de chevaux et quilles. Cherche son grand panneau sur la place.',
  'En duel, glisse depuis Frappe : chaque direction donne un autre coup.','Un bon repas te donne de l\u2019entrain : tu marches plus vite.','Les habitants n\u2019oublient pas ce que vous vous êtes dit.','Un ami peut venir se promener dans ta ville : « Avec un ami », au menu.','Dans ta garde-robe, tu changes de visage quand tu veux.']
 const hiver=()=>{try{return saisons12.but().sol>.3}catch{return false}},vues=['place','rue','port'],tour=keep.get('fresque19',0)|0
 const milieux={maison:22,port:26,hiver:44,place:50,rue:44}
 const quelle=()=>['maison','chevalier'].includes(W.but)?'maison':W.but==='histoire'?'rue':hiver()?'hiver':vues[tour%vues.length]
 if(dom){
  const T9=make('div','fresque19'),bas=make('div','bas19'),nom=make('b',''),mot=make('p','');bas.append(nom,mot);const images={};let la='',voulue='',fin=0,n=tour
  const charger=k=>{let i=images[k];if(i)return i;i=images[k]=new Image();i.alt='';i.decoding='async';if(i.style)i.style.objectPosition=milieux[k]+'% 50%';i.onload=()=>{i.prete19=true;if(voulue===k)poser(k)};i.src='voile-'+k+'.webp?v=82';return i}
  const poser=k=>{if(la!==k){for(const q of [...T9.children])if(q!==bas)q.remove();T9.prepend(images[k]);la=k}o.classList.add('peinte19')}
  T9.append(bas);o.append(T9);keep.set('fresque19',(tour+1)%840)
  W.montrer=()=>{if(voulue)return;const k=quelle();voulue=k;clearTimeout(fin);nom.textContent=titres[k==='maison'?'maison':W.but]||'Heaumebourg';mot.textContent=conseils[n++%conseils.length];if(charger(k).prete19)poser(k)}
  W.ranger=()=>{if(!voulue)return;voulue='';clearTimeout(fin);fin=setTimeout(()=>{if(!voulue)o.classList.remove('peinte19')},700)}
  charger(quelle());setTimeout(()=>charger('maison'),9000)
 }
}
//@@ faille.js
'use strict'
const faille={on:true,pret:false,actif:false,reste:0}
if(!R.software&&typeof piste==='object'&&piste?.sol){
 const Z=faille,LONG=6.4,LARGE=.30,W=2048,H=192,FOND=.27,v1=V(),v2=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),m1=new T.Matrix4(),IMPACT=Z.impact=1.15,e9=new T.Euler()
 let graine=7411;const r=(a=0,b=1)=>{graine=(graine*16807)%2147483647;return a+(b-a)*(graine-1)/2147483646}
 const lis=(a,b,x)=>{const k=clamp((x-a)/(b-a));return k*k*(3-2*k)}
 const ampleur=Z.ampleur=l=>lis(0,.55,l)*(1-.78*lis(1.6,LONG,l))*(1-lis(LONG-.7,LONG,l))
 const bords=[0,1].map(()=>{const L=[[0,.4]];let l=0;while(l<LONG){l+=r(.045,.15);L.push([l,r()<.16?r(1.35,1.75):r(.70,1.25)])}return L}),axe=l=>.012*sin(l*2.3+.6)+.006*sin(l*5.9)
 const bord=(k,l)=>{const L=bords[k];let i=0;while(i<L.length-2&&L[i+1][0]<l)i++;const u=clamp((l-L[i][0])/((L[i+1][0]-L[i][0])||1));return (.004+.080*ampleur(l))*mix(L[i][1],L[i+1][1],u)}
 Z.bord=bord;Z.axe=axe
 const PLAQUES=[],FISSURES=[]
 for(const k of [0,1]){let l=.34+k*.07,d=r(.12,.2);const s=k?1:-1;let pente=r(-.35,.35);while(l<LONG-1.0){const a=ampleur(l),n=l+r(.15,.40)*mix(.75,1.15,a),d2=clamp(r(.13,.34)*mix(.62,1.1,a),.10,.40),p2=r(-.45,.45);PLAQUES.push({k,s,l0:l,l1:n,d0:d,d1:d2,p0:pente,p1:p2,haut:a>.14?(r(.35,1)**1.3)*.14*a+.008:.004,tour:r(-.16,.16),ep:r(.045,.075)});FISSURES.push([l,k,pente,d]);l=n;d=d2;pente=p2}FISSURES.push([l,k,pente,d])}
 const texte=new Uint16Array(W*H*4),demi=T.DataUtils.toHalfFloat,tex=new T.DataTexture(texte,W,H,T.RGBAFormat,T.HalfFloatType)
 const dessiner=function*(){
  const n1=Array.from({length:512},()=>r()),val=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v),h=(p,q)=>n1[((p*73+q*179)%512+512)%512];return mix(mix(h(i,j),h(i+1,j),a),mix(h(i,j+1),h(i+1,j+1),a),b)},fbm=(x,y)=>.55*val(x,y)+.3*val(x*2.1+7,y*2.1+3)+.15*val(x*4.3+1,y*4.3+9)
  const E=new Float32Array(W*H).fill(9),px=W/LONG,py=H/(2*LARGE)
  const seg=(ax,ay,bx,by,wa,wb)=>{const m=.05,i0=max(0,Math.floor((min(ax,bx)-m)*px)),i1=min(W-1,Math.ceil((max(ax,bx)+m)*px)),j0=max(0,Math.floor((min(ay,by)-m+LARGE)*py)),j1=min(H-1,Math.ceil((max(ay,by)+m+LARGE)*py)),ux=bx-ax,uy=by-ay,L2=ux*ux+uy*uy||1e-6;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=(i+.5)/px-ax,y=(j+.5)/py-LARGE-ay,t9=clamp((x*ux+y*uy)/L2),d=hypot(x-ux*t9,y-uy*t9)-mix(wa,wb,t9),o=j*W+i;if(d<E[o])E[o]=d}}
  for(const [l,k,p,d] of FISSURES){const s=k?1:-1,b=bord(k,l),n=4;let x=l,y=axe(l)+s*b*.6;for(let i=1;i<=n;i++){const u=i/n,X=l+p*d*u+r(-.012,.012),Y=axe(l)+s*(b+d*u*1.12);seg(x,y,X,Y,.0095*(1-.7*(i-1)/n),.0095*(1-.7*u));if(i===2&&r()<.5){const q=r(-1,1);seg(X,Y,X+q*.09,Y+s*.05,.004,.0012)}x=X;y=Y}}
  yield
  for(let i=0;i<W;i++){const l=(i+.5)/px,c=axe(l),a=ampleur(l),wp=bord(1,l),wm=bord(0,l),wx=(wp+wm)/2,prof=FOND*mix(.10,1,Math.pow(a,.7)),f=Math.floor(l*9.3),j1=.10+.10*n1[f%512],j2=.40+.16*n1[(f*7+3)%512];
   for(let j=0;j<H;j++){const e=(j+.5)/py-LARGE-c,o=(j*W+i)*4,t9=min(wp-e,e+wm),x=clamp(t9/max(.004,wx)),g=fbm(l*38.,e*46.+9),g2=fbm(l*150.,e*150.);let h=0
    if(t9>0){const q=x+.10*(g-.5),d=q<j1?q/j1*.30:q<j1+.10?.30+(q-j1)/.10*.05:q<j2+.12?.35+(q-j1-.10)/(j2+.02-j1)*.36:q<j2+.22?.71+(q-j2-.12)*.5:.76+(q-j2-.22)/(.78-j2)*.24;h=-prof*clamp(d,.004,1)-.006*(g2-.3)}
    const w=-E[j*W+i];if(w>0)h=min(h,-w*3.6-.002);const dehors=max(0,-t9),bout=min(1,a*3),pou=Math.exp(-dehors/.020)*bout*(.45+.75*g)
    texte[o]=demi(h);texte[o+1]=demi(t9>0?Math.exp(h*9.5)*(1-.42*x):w>0?.16:1);texte[o+2]=demi(clamp(pou));texte[o+3]=demi(g*.6+g2*.4)}
   if(i%96===95)yield}
  tex.minFilter=T.LinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true}
 const u=Z.u={tFaille:{value:tex},uDe:{value:new T.Vector2(1,1)},uForce9:{value:1},uSangF:{value:new T.Vector4(0,3,.6,0)},uSoleilF:{value:V(.3,.4,.8)},uRoche:{value:new T.Color(.40,.315,.25)},uRoche2:{value:new T.Color(.235,.185,.155)},uCraie:{value:new T.Color(.80,.76,.74)}}
 const gq=new T.PlaneGeometry(LONG,2*LARGE,48,4).rotateX(-PI/2),
  matiere=Z.matiere=(u,{L=LONG,l2=2*LARGE,fond=FOND,rond=false}={})=>{const matC=new T.MeshPhongMaterial({color:0xffffff,specular:0xffffff,shininess:320,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});matC.customProgramCacheKey=()=>'faille29'+(rond?'r':'')
 matC.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader='attribute vec2 lieu9;varying vec2 vF9;varying vec3 vO9,vX9,vZ9;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vF9=lieu9;{mat3 m9=mat3(modelMatrix);vec3 c9=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;vO9=vec3(dot(c9,m9[0]),dot(c9,m9[2]),c9.y);vX9=mat3(viewMatrix)*m9[0];vZ9=mat3(viewMatrix)*m9[2];}')
  s.fragmentShader=`varying vec2 vF9;varying vec3 vO9,vX9,vZ9;uniform sampler2D tFaille;uniform vec2 uDe;uniform float uForce9;uniform vec4 uSangF;uniform vec3 uSoleilF,uRoche,uRoche2,uCraie;float om9=1.,lu9=0.;vec3 no9=vec3(0.,0.,1.);
   vec4 lf(vec2 p){return texture2D(tFaille,vec2(p.x/${L.toFixed(3)},p.y/${l2.toFixed(3)}+.5));}
   `+s.fragmentShader.replace('#include <map_fragment>',`
   {vec2 p=vF9;float gm=(lf(p).a-.5)*.22;${rond?`if(length(p-vec2(${(L/2).toFixed(3)},0.))>uDe.y+gm)discard;`:'if(p.x<uDe.x+gm||p.x>uDe.y+gm)discard;'}vec4 a=lf(p);float dedans=smoothstep(-.0008,-.0045,a.r),craie=a.b*(1.-dedans);if(max(dedans,craie)<.02)discard;
    vec3 V9=normalize(vO9),d9=-V9/max(V9.z,.16);vec3 q=vec3(p,0.);float pas=${(fond/22).toFixed(5)};
    if(dedans>.0){for(int i=0;i<23;i++){if(q.z<=lf(q.xy).r)break;q+=d9*pas;}float b=pas*.5;q-=d9*b;for(int i=0;i<4;i++){b*=.5;q+=d9*(q.z<=lf(q.xy).r?-b:b);}}
    // le sang, à plat au fond, de plus en plus haut autour du corps
    float ns=uSangF.x*smoothstep(uSangF.z,uSangF.z*.35,abs(p.x-uSangF.y)),zs=mix(-.30,-.050,ns);bool sang9=ns>.01&&q.z<zs&&dedans>.3;if(sang9){q=vec3(p,0.)+d9*(-zs);}
    vec4 t=lf(q.xy);const float e=.0034;vec2 g=vec2(lf(q.xy+vec2(e,0.)).r-lf(q.xy-vec2(e,0.)).r,lf(q.xy+vec2(0.,e)).r-lf(q.xy-vec2(0.,e)).r)/(2.*e);no9=sang9?normalize(vec3(sin(q.x*19.+1.7*sin(q.y*23.)),cos(q.y*27.+1.3*sin(q.x*13.)),22.)):normalize(vec3(-clamp(g,-3.2,3.2),1.));
    // l'ombre du bord sur la paroi d'en face
    {vec3 s9=uSoleilF/max(uSoleilF.z,.15)*(-q.z)/9.;vec3 w=q+vec3(0.,0.,.004);float c=0.;for(int i=0;i<9;i++){w+=s9;c=max(c,(lf(w.xy).r-w.z)*(1.+float(i)*.0));}om9=1.-smoothstep(.0,.010,c);}
    float pr=-q.z,st=fract(pr*21.+t.a*.55+sin(q.x*3.)*.25);vec3 roche=mix(uRoche,uRoche2,smoothstep(.35,.65,st))*(.62+.76*t.a);roche=mix(roche,uCraie*(.75+.4*t.a),smoothstep(.022,.0,pr)*.75*smoothstep(.10,.40,t.b));float ao=mix(1.,lf(q.xy).g,.96)*mix(1.,.55,smoothstep(.10,.27,pr));
    vec3 c=roche*ao;if(sang9){c=vec3(.27,.002,.008);om9=mix(om9,1.,.4);lu9=.5;}
    c=mix(uCraie*(.62+.55*a.a),c,dedans);om9=mix(1.,om9,dedans);float al=max(dedans,craie*smoothstep(.18,.62,craie*.8+a.a*.5)*.9);
    diffuseColor=vec4(c,al*uForce9);if(diffuseColor.a<.012)discard;}`)
  .replace('#include <specularmap_fragment>','float specularStrength=lu9*.9;').replace('#include <normal_fragment_maps>','normal=normalize(normalize(vX9)*no9.x+normalize(vZ9)*no9.y+normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz)*no9.z);')
  .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n reflectedLight.directDiffuse*=om9;reflectedLight.directSpecular*=om9;')};return matC},matC=matiere(u)
 {const P=gq.attributes.position,L9=new Float32Array(P.count*2);for(let i=0;i<P.count;i++){L9[i*2]=P.getX(i)+LONG/2;L9[i*2+1]=P.getZ(i)}gq.setAttribute('lieu9',new T.BufferAttribute(L9,2))}
 const creux=Z.creux=new T.Mesh(gq,matC);creux.receiveShadow=true;creux.frustumCulled=false;creux.renderOrder=-.55;creux.visible=false;creux.name='faille29';creux.matrixAutoUpdate=false;world.add(creux)
 const DESSUS=[],TRANCHE=[];let gd=null,gt=null,dessus=null,tranche=null,eclats=null
 const batirPlaques=()=>{const I=[],J=[],C=[];let n=0,m=0
  for(const q of PLAQUES){const {k,s,l0,l1,d0,d1,p0,p1}=q,P=[],ajout=(l,e)=>P.push([l,e]),jeu=.006;ajout(l0+jeu,axe(l0)+s*(bord(k,l0)+.002));for(const [l] of bords[k])if(l>l0+.02&&l<l1-.02)ajout(l,axe(l)+s*(bord(k,l)+.002));ajout(l1-jeu,axe(l1)+s*(bord(k,l1)+.002));const nb=P.length;ajout(l1-jeu+p1*d1,axe(l1)+s*(bord(k,l1)+d1));if(l1-l0>.24)ajout((l0+l1)/2+(p0*d0+p1*d1)/2,axe((l0+l1)/2)+s*(bord(k,(l0+l1)/2)+(d0+d1)/2+r(-.03,.05)));ajout(l0+jeu+p0*d0,axe(l0)+s*(bord(k,l0)+d0))
   const T9=T.ShapeUtils.triangulateShape(P.map(([x,y])=>new T.Vector2(x,y)),[]);q.P=P;q.n0=n;for(const [i,j,h] of T9){const a=(P[j][0]-P[i][0])*(P[h][1]-P[i][1])-(P[j][1]-P[i][1])*(P[h][0]-P[i][0]);I.push(n+i,n+(a>0?h:j),n+(a>0?j:h))}n+=P.length;
   const A=[l0+p0*d0,axe(l0)+s*(bord(k,l0)+d0)],B=[l1+p1*d1,axe(l1)+s*(bord(k,l1)+d1)];q.A=A;q.B=B;q.loin=(d0+d1)/2+(bord(k,l0)+bord(k,l1))/2*0;q.ang=Math.asin(clamp(q.haut/max(.06,(d0+d1)/2),0,.72));q.m0=m;const c=P.length;q.ec=P.map(()=>[r(-.008,.008),r(.75,1.2),r(.8,1.15)])
   for(let i=0;i<c;i++){const i2=(i+1)%c;for(let y=0;y<3;y++){const a=m+i*4+y,b=m+i2*4+y;J.push(a,a+1,b,b,a+1,b+1)}const g9=q.ec[i][2];C.push(.86,.83,.82, .80*g9,.75*g9,.72*g9, .42*g9,.335*g9,.27*g9, .20*g9,.16*g9,.135*g9)}m+=c*4}
  gd=new T.BufferGeometry();gd.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage));gd.setAttribute('normal',new T.BufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage));gd.setIndex(I)
  gt=new T.BufferGeometry();gt.setAttribute('position',new T.BufferAttribute(new Float32Array(m*3),3).setUsage(T.DynamicDrawUsage));gt.setAttribute('color',new T.Float32BufferAttribute(C,3));gt.setIndex(J);gt.setAttribute('normal',new T.BufferAttribute(new Float32Array(m*3).map((_,i)=>i%3===1?1:0),3))
  dessus=Z.dessus=new T.Mesh(gd,piste.sol.material);tranche=Z.tranche=new T.Mesh(gt,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true}));
  tranche.material.onBeforeCompile=s=>{s.uniforms.uVoile=ciel.commun.uVoile;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vG29;').replace('#include <project_vertex>','#include <project_vertex>\nvG29=transformed;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vG29;uniform sampler2D uVoile;').replace('#include <color_fragment>','#include <color_fragment>\n{vec2 g=vec2(vG29.x+vG29.z*.7,vG29.y*1.6+vG29.x*.4-vG29.z*.5);float n=texture2D(uVoile,g*1.9).r,m=texture2D(uVoile,g*6.3+.3).g,k=texture2D(uVoile,g*17.+.7).r;diffuseColor.rgb*=.30+.55*n+.50*m+.42*k;}')}
  for(const o of [dessus,tranche]){o.castShadow=o.receiveShadow=true;o.frustumCulled=false;o.visible=false;o.matrixAutoUpdate=false;world.add(o)}dessus.name='plaques29';tranche.name='tranches29'
  const g=new T.IcosahedronGeometry(1,1),A=g.attributes.position,vu=new Map();for(let i=0;i<A.count;i++){v1.fromBufferAttribute(A,i);const c=v1.toArray().map(x=>x.toFixed(2)).join();if(!vu.has(c))vu.set(c,r(.72,1.18));v1.multiplyScalar(vu.get(c));A.setXYZ(i,v1.x*1.2,v1.y*.72,v1.z)}g.computeVertexNormals()
  eclats=Z.eclats=new T.InstancedMesh(g,new T.MeshLambertMaterial({color:0xffffff,flatShading:true}),NE);eclats.castShadow=eclats.receiveShadow=true;eclats.frustumCulled=false;eclats.visible=false;eclats.count=0;eclats.name='eclats29';const c=new T.Color();for(let i=0;i<NE;i++)eclats.setColorAt(i,c.setRGB(...(i%4===0?[.74,.70,.68]:i%3?[.40,.325,.265]:[.52,.44,.38])).multiplyScalar(r(.75,1.15)));world.add(eclats)}
 const NE=120,E9=Array.from({length:NE},()=>({p:[0,0,0],v:[0,0,0],q:new T.Quaternion(),w:[0,0,0],t:0,r:0,pose:0}))
 let M=new T.Matrix4(),de=[0,0],age=0,av=[0,0,-1],dr=[1,0,0],O9=[0,0,0]
 const monde=Z.monde=(l,e,y=0,o=v1)=>o.set(O9[0]+av[0]*l+dr[0]*e,O9[1]+y,O9[2]+av[2]*l+dr[2]*e)
 const bouger=()=>{const P=gd.attributes.position,N=gd.attributes.normal,Q=gt.attributes.position
  for(const q of PLAQUES){const x=age-(q.t0??1e9),s=q.s;let k=0;if(x>0){k=1-Math.exp(-x*15)*cos(x*17);k*=Z.force}if(q.pese>0){q.presse=min(1,(q.presse||0)+Z.dt*7);k*=mix(1,q.pese<1?.35:.06,ease(q.presse))}const an=q.ang*k,saut=x>0?.055*Math.exp(-x*9)*sin(min(PI,x*16))*ampleur(q.l0):0,ax=q.B[0]-q.A[0],ay=q.B[1]-q.A[1],al=hypot(ax,ay)||1,ux=ax/al,uy=ay/al,c=cos(an),n=sin(an),ferme=Z.force
   const g9=(q.P[0][0]-q.A[0])*-uy+(q.P[0][1]-q.A[1])*ux<0?-1:1,px=-uy*g9,py=ux*g9,place=(l,e,b)=>{const X=l-q.A[0],Y=e-q.A[1],t9=X*ux+Y*uy,D=X*px+Y*py,h=D*c+b*n;return [q.A[0]+ux*t9+px*h,q.A[1]+uy*t9+py*h,D*n-b*c+saut+.004]}
   q.P.forEach(([l,e],i)=>{const a=place(l,e,0);monde(a[0],a[1],a[2]);v1.y+=level(v1.x,v1.z)-O9[1]+0;P.setXYZ(q.n0+i,v1.x,v1.y,v1.z)
    const [j1,j2]=q.ec[i],cx=(q.l0+q.l1)/2,cy=(q.A[1]+q.B[1])/2,vx=l-cx,vy=e-cy,h=hypot(vx,vy)||1,o=q.m0+i*4;for(let y=0;y<4;y++){const b=[0,.007,q.ep*.45*j2,q.ep*j2][y],w=[0,.006,.003+j1,-.010+j1][y],z=place(l+vx/h*w,e+vy/h*w,b);monde(z[0],z[1],z[2]);v1.y+=level(v1.x,v1.z)-O9[1];Q.setXYZ(o+y,v1.x,v1.y,v1.z)}})
   const a=place(q.A[0],q.A[1],0),b=place(q.B[0],q.B[1],0),d=place(q.P[0][0],q.P[0][1],0),f=place((q.l0+q.l1)/2,axe(q.l0)+s*(bord(q.k,q.l0)),0);const e1=[b[0]-a[0],b[2]-a[2],b[1]-a[1]],e2=[f[0]-a[0],f[2]-a[2],f[1]-a[1]];let nx=e1[1]*e2[2]-e1[2]*e2[1],ny=e1[2]*e2[0]-e1[0]*e2[2],nz=e1[0]*e2[1]-e1[1]*e2[0];const l9=(nz<0?-1:1)/(hypot(nx,ny,nz)||1);nx*=l9;ny*=l9;nz*=l9
   for(let i=0;i<q.P.length;i++)N.setXYZ(q.n0+i,av[0]*nx+dr[0]*ny,nz,av[2]*nx+dr[2]*ny)}
  P.needsUpdate=N.needsUpdate=Q.needsUpdate=true}
 Z.poser=(x,y,z,a,d)=>{if(!Z.on||!Z.pret)return false;av=a;dr=d;O9=[x,y,z];age=0;Z.force=1;for(const q of PLAQUES){q.t0=null;q.pese=q.presse=0}for(const g of E9)g.t=0;m1.makeBasis(v1.set(...a),v2.set(0,1,0),V(...d));monde(LONG/2,0,.014);m1.setPosition(v1);creux.matrix.copy(m1);creux.matrixWorldNeedsUpdate=true;u.uDe.value.set(IMPACT,IMPACT);u.uForce9.value=1;u.uSangF.value.set(0,3,.6,0);Z.actif=true;Z.reste=16;Z.lance=0;for(const o of [creux,dessus,tranche])o.visible=false;eclats.visible=false;eclats.count=0;return true}
 Z.ouvrir=k=>{if(!Z.actif)return;const a=IMPACT*(1-k),b=mix(IMPACT,LONG,k);u.uDe.value.set(a-.02,b);creux.visible=dessus.visible=tranche.visible=k>0
  for(const q of PLAQUES)if(q.t0===null&&(q.l0+q.l1)/2>=a&&(q.l0+q.l1)/2<=b)q.t0=age+(q.k?.0:.018)
  while(Z.lance<NE&&Z.lance<k*NE*1.15){const i=Z.lance++,g=E9[i],pres=i%3!==0,l=pres?clamp(IMPACT+(r()-.5)*2.0*r(.3,1),.2,LONG-.6):r(.3,LONG-1.2),am=max(.15,ampleur(l)),s=i%2?1:-1,e=axe(l)+s*(bord(i%2,l)+.01);monde(l,e,.03).toArray(g.p);const h=r(.5,1.9)*s,f=r(-.5,1.1);g.v=[dr[0]*h+av[0]*f,r(1.8,4.8)*mix(.5,1.1,am),dr[2]*h+av[2]*f];g.r=(.009+.046*r()**2.6)*mix(.7,1.2,am);g.w=[r(-14,14),r(-9,9),r(-14,14)];g.q.setFromEuler(e9.set(r(0,6),r(0,6),r(0,6)));g.t=1;g.pose=0}eclats.visible=Z.lance>0}
 Z.peser=(l0,l1)=>{for(const q of PLAQUES){const m=(q.l0+q.l1)/2;q.pese=m>l0&&m<l1?1:m>l0-.2&&m<l1+.25?.5:0}Z.poids=.5}
 Z.dt=0;Z.poids=0;Z.avancer=d=>{if(!Z.actif)return;age+=d;Z.dt=d;if(age<2.2||Z.force<1||Z.poids>0)bouger();Z.poids-=d;let n=0,vifs=0;for(const g of E9){if(!g.t)continue;if(!g.pose){vifs++;let h=d;while(h>1e-5){const k=min(h,1/90);h-=k;g.v[1]-=9.8*k;for(let c=0;c<3;c++)g.p[c]+=g.v[c]*k;const y=level(g.p[0],g.p[2])+g.r*.55;if(g.p[1]<y){g.p[1]=y;const X=g.p[0]-O9[0],Y=g.p[2]-O9[2],l=X*av[0]+Y*av[2],e=X*dr[0]+Y*dr[2];if(l>0&&l<LONG&&abs(e-axe(l))<bord(e>axe(l)?1:0,l)+.004){g.t=0;break}if(abs(g.v[1])<.55){g.pose=1;break}g.v[1]*=-.30;g.v[0]*=.58;g.v[2]*=.58;for(let c=0;c<3;c++)g.w[c]*=.5}const w=hypot(...g.w)||1e-4;q1.setFromAxisAngle(v2.set(g.w[0]/w,g.w[1]/w,g.w[2]/w),w*k);g.q.premultiply(q1).normalize()}}if(!g.t)continue;m1.compose(v1.set(...g.p),g.q,v2.setScalar(g.r*Z.force));eclats.setMatrixAt(n++,m1)}
  if(eclats.count!==n||vifs){eclats.count=n;eclats.instanceMatrix.needsUpdate=true}}
 Z.vieillir=d=>{if(!Z.actif)return;Z.reste-=d;if(Z.reste<2.2){Z.force=clamp(Z.reste/2.2);u.uForce9.value=clamp(Z.reste/1.4)}Z.avancer(d);if(Z.reste<=0)Z.cacher()}
 Z.sang=(k,l,n)=>{u.uSangF.value.set(k,l,n,0)}
 Z.soleil=(x,y,z)=>{const n=hypot(x,y,z)||1;u.uSoleilF.value.set((x*av[0]+z*av[2])/n,(x*dr[0]+z*dr[2])/n,y/n)}
 Z.cacher=()=>{Z.actif=false;for(const o of [creux,dessus,tranche,eclats])if(o)o.visible=false}
 Z.preparer=function*(){yield* dessiner();batirPlaques();yield;R.initTexture?.(tex);yield;Z.pret=true}
 listeners.push((name,e)=>{if(name==='round'||name==='town')Z.cacher();if(name==='tick'&&Z.actif&&!(typeof fatal==='object'&&fatal.S))Z.vieillir(e.d)})
 {const k=Z.preparer(),pas=()=>{if(!Z.pret&&!k.next().done)coulisses.file.unshift(pas)};coulisses.file.push(pas)}
}
//@@ cratere.js
'use strict'
const cratere29={on:true,pret:false,actif:false,reste:0}
if(!R.software&&typeof faille==='object'&&faille.matiere){
 const acos9=x=>Math.acos(clamp(x,-1,1)),Z=cratere29,S=5.2,M2=S/2,W=896,FOND=.16,NR=12,v1=V(),v2=V(),q1=new T.Quaternion(),m1=new T.Matrix4(),e9=new T.Euler()
 let graine=90210;const r=(a=0,b=1)=>{graine=(graine*16807)%2147483647;return a+(b-a)*(graine-1)/2147483646},pol=(h,d)=>[d*cos(h),d*sin(h)],lis=(a,b,x)=>{const k=clamp((x-a)/(b-a));return k*k*(3-2*k)}
 const FENTES=[],ANNEAUX=[]
 for(let i=0;i<NR;i++){const h=i/NR*tau+r(-.15,.15),long=r(1.65,2.48),P=[];let dh=0;for(const d of [.12,.32,.52,.72,.92,1.12,1.34,1.58,1.84,2.12,2.42]){if(d>long)break;P.push([...pol(h+dh,d),d]);dh+=r(-.070,.070)}FENTES.push({h,long,P})}
 const enD=(f,d)=>{const P=f.P;for(let i=0;i<P.length-1;i++)if(d<=P[i+1][2]){const k=clamp((d-P[i][2])/(P[i+1][2]-P[i][2]));return [mix(P[i][0],P[i+1][0],k),mix(P[i][1],P[i+1][1],k)]}return P[P.length-1].slice(0,2)}
 const D1=FENTES.map(()=>r(.76,.94)),D2=FENTES.map((f,i)=>min(f.long-.06,r(1.26,1.62)))
 for(let i=0;i<NR;i++){const j=(i+1)%NR,A=FENTES[i],B=FENTES[j];for(const [D,ou] of [[D1,1],[D2,2]]){const a=enD(A,D[i]),b=enD(B,D[j]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2],l=hypot(...m)||1,k=(D[i]+D[j])/2*r(.95,1.07)/l,m2=[m[0]*k,m[1]*k],n=[mix(a[0],m2[0],.5)*r(.98,1.05),mix(a[1],m2[1],.5)*r(.98,1.05)];ANNEAUX.push({i,j,ou,P:[a,n,m2,b]})}}
 const DALLES=[],anneau=(i,ou)=>ANNEAUX.find(q=>q.i===i&&q.ou===ou).P,entre=(f,d0,d1)=>f.P.filter(p=>p[2]>d0+.03&&p[2]<d1-.03).map(p=>p.slice(0,2))
 for(let i=0;i<NR;i++){const j=(i+1)%NR,A=FENTES[i],B=FENTES[j],a1=anneau(i,1),a2=anneau(i,2)
  DALLES.push({genre:'petale',P:[a1[0],...entre(A,D1[i],D2[i]),...a2,...entre(B,D1[j],D2[j]).reverse(),a1[3],a1[2],a1[1]],A:a1[0],B:a1[3],haut:r(.50,1)**1.2*.25,ep:r(.065,.105),t0:.02+r(0,.03)})
  if(i%4===1)DALLES.push({genre:'coin',P:[enD(A,.10),...entre(A,.10,D1[i]),...a1,...entre(B,.10,D1[j]).reverse(),enD(B,.10)],A:a1[0],B:a1[3],haut:-r(.05,.085),ep:.05,t0:0})}
 const texte=new Uint16Array(W*W*4),demi=T.DataUtils.toHalfFloat,tex=new T.DataTexture(texte,W,W,T.RGBAFormat,T.HalfFloatType)
 const dessiner=function*(){
  const n1=Array.from({length:512},()=>r()),val=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v),h=(p,q)=>n1[((p*73+q*179)%512+512)%512];return mix(mix(h(i,j),h(i+1,j),a),mix(h(i,j+1),h(i+1,j+1),a),b)},fbm=(x,y)=>.55*val(x,y)+.3*val(x*2.1+7,y*2.1+3)+.15*val(x*4.3+1,y*4.3+9)
  const E=new Float32Array(W*W).fill(9),px=W/S
  const seg=(ax,ay,bx,by,wa,wb)=>{const m=.05,i0=max(0,Math.floor((min(ax,bx)-m+M2)*px)),i1=min(W-1,Math.ceil((max(ax,bx)+m+M2)*px)),j0=max(0,Math.floor((min(ay,by)-m+M2)*px)),j1=min(W-1,Math.ceil((max(ay,by)+m+M2)*px)),ux=bx-ax,uy=by-ay,L2=ux*ux+uy*uy||1e-6;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=(i+.5)/px-M2-ax,y=(j+.5)/px-M2-ay,t9=clamp((x*ux+y*uy)/L2),d=hypot(x-ux*t9,y-uy*t9)-mix(wa,wb,t9),o=j*W+i;if(d<E[o])E[o]=d}}
  for(const f of FENTES)for(let i=0;i<f.P.length-1;i++){const a=f.P[i],b=f.P[i+1],w=d=>.030*(1-.88*clamp(d/f.long))*(d<.14?.6:1);seg(a[0],a[1],b[0],b[1],w(a[2]),i===f.P.length-2?.0006:w(b[2]));if(i>2&&r()<.6){const s=r()<.5?1:-1,h=atan2(b[1]-a[1],b[0]-a[0])+s*r(.5,1.0),l=r(.10,.26);let x=a[0],y=a[1];for(let k=0;k<3;k++){const X=x+cos(h+r(-.3,.3))*l/3,Y=y+sin(h+r(-.3,.3))*l/3;seg(x,y,X,Y,.0060*(1-k/3),.0060*(1-(k+1)/3)+.0004);x=X;y=Y}}}
  for(const q of ANNEAUX)for(let i=0;i<3;i++){const w=q.ou===1?.026:.014;seg(...q.P[i],...q.P[i+1],w*r(.7,1.2),w*r(.7,1.2))}
  yield
  for(let j=0;j<W;j++){const y=(j+.5)/px-M2;for(let i=0;i<W;i++){const x=(i+.5)/px-M2,d=hypot(x,y),o=(j*W+i)*4;if(d>M2-.02){texte[o]=0;texte[o+1]=demi(1);texte[o+2]=0;texte[o+3]=demi(.5);continue}
   const g=fbm(x*34.+40,y*34.+9),g2=fbm(x*140.+70,y*140.+30),w=-E[j*W+i]+.004*(g-.5);let h=0
   const bd=(q=>{const i=Math.floor(q),k=q-i;return mix(D1[i%NR],D1[(i+1)%NR],k)})(((atan2(y,x)-FENTES[0].h)/tau+2)%1*NR),b=lis(bd+.015,bd-.17,d+.05*(g-.5));if(b>0){const c1=val(x*7.1+20,y*7.1+31),c2=val(x*15+60,y*15+11);h=-(.045+.055*lis(.30,.62,c1)+.022*lis(.35,.6,c2))*b-.007*(g2-.3)}
   if(w>0)h=min(h,-min(FOND,w*6.5+.006)-.006*(g2-.3))
   const dehors=max(0,E[j*W+i]),pou=Math.exp(-dehors/.022)*(1-lis(1.7,2.5,d))*(.45+.75*g)
   texte[o]=demi(h);texte[o+1]=demi(w>0?Math.exp(h*11):mix(1,.62,b));texte[o+2]=demi(clamp(max(pou*(1-b),b*.22)));texte[o+3]=demi(g*.6+g2*.4)}
   if(j%64===63)yield}
  tex.minFilter=T.LinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true}
 const u=Z.u={...faille.u,tFaille:{value:tex},uDe:{value:new T.Vector2(0,0)},uForce9:{value:1},uSangF:{value:new T.Vector4(0,3,.6,0)},uSoleilF:{value:V(.3,.4,.8)}}
 const gq=new T.PlaneGeometry(S,S,28,28).rotateX(-PI/2);{const P=gq.attributes.position,L9=new Float32Array(P.count*2);for(let i=0;i<P.count;i++){L9[i*2]=P.getX(i)+M2;L9[i*2+1]=P.getZ(i)}gq.setAttribute('lieu9',new T.BufferAttribute(L9,2))}
 const creux=Z.creux=new T.Mesh(gq,faille.matiere(u,{L:S,l2:S,fond:FOND,rond:true}));creux.receiveShadow=true;creux.frustumCulled=false;creux.renderOrder=-.56;creux.visible=false;creux.name='cratere29';creux.matrixAutoUpdate=false;world.add(creux)
 let gd=null,gt=null,dessus=null,tranche=null,eclats=null;const NE=64,E9=Array.from({length:NE},()=>({p:[0,0,0],v:[0,0,0],q:new T.Quaternion(),w:[0,0,0],t:0,r:0,pose:0}))
 const batir=()=>{const I=[],J=[],C=[];let n=0,m=0
  for(const q of DALLES){let P=q.P;if(T.ShapeUtils.area(P.map(([x,y])=>new T.Vector2(x,y)))<0)P=P.slice().reverse();q.P=P;const T9=T.ShapeUtils.triangulateShape(P.map(([x,y])=>new T.Vector2(x,y)),[]);q.n0=n;for(const [i,j,h] of T9){I.push(n+i,n+h,n+j);if(q.genre==='petale')J.push(m+i*4+3,m+j*4+3,m+h*4+3)}
   n+=P.length;q.m0=m;const c=P.length;q.ec=P.map(()=>[r(-.008,.008),r(.75,1.2),r(.8,1.15)]);q.cx=P.reduce((s,p)=>s+p[0],0)/c;q.cy=P.reduce((s,p)=>s+p[1],0)/c
   const ax=q.B[0]-q.A[0],ay=q.B[1]-q.A[1],al=hypot(ax,ay)||1;q.ux=ax/al;q.uy=ay/al;const g=((q.cx-q.A[0])*-q.uy+(q.cy-q.A[1])*q.ux)<0?-1:1;q.px=-q.uy*g;q.py=q.ux*g;q.loin=max(...P.map(p=>(p[0]-q.A[0])*q.px+(p[1]-q.A[1])*q.py));q.ang=Math.asin(clamp(q.haut/max(.08,q.loin),-.6,.6));q.P=P.map(p=>{const X=p[0]-q.cx,Y=p[1]-q.cy,l=hypot(X,Y)||1,k=1-.007/l;return [q.cx+X*k,q.cy+Y*k]})
   for(let i=0;i<c;i++){const i2=(i+1)%c;for(let y=0;y<3;y++){const a=m+i*4+y,b=m+i2*4+y;J.push(a,a+1,b,b,a+1,b+1)}const g9=q.ec[i][2];C.push(.86,.83,.82, .80*g9,.75*g9,.72*g9, .42*g9,.335*g9,.27*g9, .20*g9,.16*g9,.135*g9)}m+=c*4}
  const neuf=(k,c=3)=>new T.BufferAttribute(new Float32Array(k*c),c).setUsage(T.DynamicDrawUsage);gd=new T.BufferGeometry();gd.setAttribute('position',neuf(n));gd.setAttribute('normal',neuf(n));gd.setAttribute('plat29',neuf(n,2));
  gd.setIndex(I);gt=new T.BufferGeometry();gt.setAttribute('position',neuf(m));gt.setAttribute('color',new T.Float32BufferAttribute(C,3));gt.setIndex(J);gt.setAttribute('normal',new T.BufferAttribute(new Float32Array(m*3).map((_,i)=>i%3===1?1:0),3))
  dessus=new T.Mesh(gd,piste.sol.material);tranche=new T.Mesh(gt,faille.tranche.material);for(const o of [dessus,tranche]){o.castShadow=o.receiveShadow=true;o.frustumCulled=false;o.visible=false;o.matrixAutoUpdate=false;world.add(o)}dessus.name='dalles29';tranche.name='tranches-dalles29'
  eclats=new T.InstancedMesh(faille.eclats.geometry,faille.eclats.material,NE);eclats.castShadow=eclats.receiveShadow=true;eclats.frustumCulled=false;eclats.visible=false;eclats.count=0;eclats.name='eclats-cratere29';const c=new T.Color();for(let i=0;i<NE;i++)eclats.setColorAt(i,c.setRGB(...(i%4===0?[.74,.70,.68]:i%3?[.40,.325,.265]:[.52,.44,.38])).multiplyScalar(r(.75,1.15)));world.add(eclats)}
 let O9=[0,0,0],cc=1,ss=0,age=0,ZT=1
 const monde=(x,y,h=0,o=v1)=>o.set(O9[0]+(cc*x-ss*y)*ZT,O9[1]+h*ZT,O9[2]+(ss*x+cc*y)*ZT)
 const bouger=()=>{const P=gd.attributes.position,N=gd.attributes.normal,Q=gt.attributes.position
  for(const q of DALLES){const x=age-q.t0,k=x>0?(1-Math.exp(-x*14)*cos(x*16))*Z.force*(q.libre??1):0,an=q.ang*k*(q.genre==='petale'?q.cabre||1:1),saut=x>0&&q.genre==='petale'?.07*Math.exp(-x*8)*sin(min(PI,x*14)):0,c=cos(an),s=sin(an)
   const place=(x9,y9,b)=>{const X=x9-q.A[0],Y=y9-q.A[1],t9=X*q.ux+Y*q.uy,D=X*q.px+Y*q.py,h=D*c+b*s;return [q.A[0]+q.ux*t9+q.px*h,q.A[1]+q.uy*t9+q.py*h,D*s-b*c+saut+(q.genre==='coin'?.0045-.03*k*clamp(D/.2+.4):.0045)]}
   q.P.forEach(([x9,y9],i)=>{const a=place(x9,y9,0);monde(a[0],a[1],a[2]);v1.y+=level(v1.x,v1.z)-O9[1];P.setXYZ(q.n0+i,v1.x,v1.y,v1.z);const [j1,j2]=q.ec[i],vx=x9-q.cx,vy=y9-q.cy,h=hypot(vx,vy)||1,o=q.m0+i*4;for(let y=0;y<4;y++){const b=[0,.007,q.ep*.45*j2,q.ep*j2][y],w=[0,.006,.003+j1,-.010+j1][y],z=place(x9+vx/h*w,y9+vy/h*w,b);monde(z[0],z[1],z[2]);v1.y+=level(v1.x,v1.z)-O9[1];Q.setXYZ(o+y,v1.x,v1.y,v1.z)}})
   const nx=-q.px*s,ny=-q.py*s;for(let i=0;i<q.P.length;i++)N.setXYZ(q.n0+i,cc*nx-ss*ny,c,ss*nx+cc*ny)}
  P.needsUpdate=N.needsUpdate=Q.needsUpdate=true}
 Z.poser=(x,y,z,h,taille=1,o={})=>{if(!Z.on||!Z.pret)return false;ZT=taille;O9=[x,y,z];age=0;Z.force=1;const g=r(0,tau);cc=cos(g);ss=sin(g);const ax=-sin(h),az=-cos(h)
  for(const q of DALLES){monde(q.cx,q.cy);const X=v1.x-x,Y=v1.z-z,l=X*ax+Y*az,c=abs(X*az-Y*ax);q.libre=q.genre==='coin'?1:o.droit?1:c<.62&&l>-1.7&&l<2.1?.30:c<1.45&&l>-.35&&l<.75?.5:1;q.cabre=(o.cabre||1)*(o.devant===undefined?1:mix(o.bas??.12,1,ease(clamp((acos9(cos(atan2(X,Y)-o.devant))-.45)/.55))))}
  {const L=gd.attributes.plat29;for(const q of DALLES)q.P.forEach(([x9,y9],i)=>{monde(x9,y9);L.setXY(q.n0+i,v1.x||1e-4,v1.z)});L.needsUpdate=true}
  m1.makeBasis(v1.set(cc*ZT,0,ss*ZT),v2.set(0,ZT,0),V(-ss*ZT,0,cc*ZT));m1.setPosition(x,y+.012,z);creux.matrix.copy(m1);creux.matrixWorldNeedsUpdate=true;u.uDe.value.set(0,0);u.uForce9.value=1;creux.visible=dessus.visible=tranche.visible=true;Z.actif=true;Z.reste=16
  E9.forEach((g9,i)=>{const h9=i/NE*tau+r(-.2,.2),d=r(.7,1.5),v=r(.5,2.8);monde(d*cos(h9),d*sin(h9),.04);v1.toArray(g9.p);g9.v=[(v1.x-x)/d*v,r(1.5,4.4),(v1.z-z)/d*v];g9.r=(.009+.044*r()**2.6)*mix(.6,1,ZT);g9.w=[r(-14,14),r(-9,9),r(-14,14)];g9.q.setFromEuler(e9.set(r(0,6),r(0,6),r(0,6)));g9.t=1;g9.pose=0});eclats.visible=true;bouger();return true}
 Z.avancer=d=>{if(!Z.actif)return;age+=d;u.uDe.value.y=2.62*clamp(age/.13);if(age<2||Z.force<1)bouger();let n=0,vifs=0
  for(const g of E9){if(!g.t)continue;if(!g.pose){vifs++;let h=min(d,.1);while(h>1e-5){const k=min(h,1/90);h-=k;g.v[1]-=9.8*k;for(let c=0;c<3;c++)g.p[c]+=g.v[c]*k;const y=level(g.p[0],g.p[2])+g.r*.55;if(g.p[1]<y){g.p[1]=y;if(abs(g.v[1])<.55){g.pose=1;break}g.v[1]*=-.30;g.v[0]*=.58;g.v[2]*=.58;for(let c=0;c<3;c++)g.w[c]*=.5}const w=hypot(...g.w)||1e-4;q1.setFromAxisAngle(v2.set(g.w[0]/w,g.w[1]/w,g.w[2]/w),w*k);g.q.premultiply(q1).normalize()}}m1.compose(v1.set(...g.p),g.q,v2.setScalar(g.r*Z.force));eclats.setMatrixAt(n++,m1)}
  if(eclats.count!==n||vifs||Z.force<1){eclats.count=n;eclats.instanceMatrix.needsUpdate=true}}
 Z.soleil=(x,y,z)=>{const n=hypot(x,y,z)||1;u.uSoleilF.value.set((x*cc+z*ss)/n,(-x*ss+z*cc)/n,y/n)}
 Z.vieillir=d=>{if(!Z.actif)return;Z.reste-=d;if(Z.reste<2.2){Z.force=clamp(Z.reste/2.2);u.uForce9.value=clamp(Z.reste/1.4)}Z.avancer(d);if(Z.reste<=0)Z.cacher()}
 Z.cacher=()=>{Z.actif=false;for(const o of [creux,dessus,tranche,eclats])if(o)o.visible=false}
 Z.tiedir=()=>{if(Z.tiede||!Z.pret||typeof R.compile!=='function')return;Z.tiede=true;try{for(const o of [creux,dessus,tranche,eclats])R.compile(o,camera,world)}catch{}}
 Z.preparer=function*(){while(!faille.pret)yield;yield* dessiner();batir();yield;R.initTexture?.(tex);yield;Z.pret=true}
 listeners.push((name,e)=>{if(name==='round'||name==='town')Z.cacher();if(name==='tick'&&Z.actif&&!(typeof fatal==='object'&&fatal.S))Z.vieillir(e.d)})
 {const k=Z.preparer(),pas=()=>{if(!Z.pret&&!k.next().done)coulisses.file.push(pas)};coulisses.file.push(pas)}
}
//@@ sang-vif.js
'use strict'
const sangvif={on:true,actif:false,n:0}
if(!R.software){
 const Z=sangvif,PAS=.026,NX=162,NZ=138,X0=-NX*PAS/2,Z0=-1.32,n=NX*NZ,F=new Float32Array(n),v1=V(),v2=V(),q1=new T.Quaternion(),m1=new T.Matrix4(),haut=V(0,1,0),un=V(),T9=new Uint16Array(n),demi=T.DataUtils.toHalfFloat
 const tex=new T.DataTexture(T9,NX,NZ,T.RedFormat,T.HalfFloatType);tex.minFilter=tex.magFilter=T.LinearFilter;T9.fill(demi(1));tex.needsUpdate=true
 Z.soleil={value:V(.4,.7,.5).normalize()};const uTaille={value:new T.Vector2(NX,NZ)},mat=new T.MeshPhongMaterial({color:0xffffff,specular:0xffffff,shininess:75,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5,premultipliedAlpha:true});mat.customProgramCacheKey=()=>'sangvif29b'
 mat.onBeforeCompile=s=>{Object.assign(s.uniforms,{tSang:{value:tex},uTaille,uSoleil9:Z.soleil,uVoile:orages.outils13.voile});s.vertexShader='varying vec2 vS29;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vS29=uv;')
  s.fragmentShader=`uniform mat3 normalMatrix;varying vec2 vS29;uniform sampler2D tSang,uVoile;uniform vec2 uTaille;uniform vec3 uSoleil9;float ha29=0.,pl29=0.;vec2 pe29=vec2(0.);
   float lire29(vec2 p){vec2 q=p*uTaille-.5,f=fract(q),i=floor(q);vec2 w0=f*(f*(f*-1.+3.)-3.)+1.,w1=f*f*(3.*f-6.)+4.,w2=f*(f*(f*-3.+3.)+3.)+1.,w3=f*f*f,g0=w0+w1,g1=w2+w3,a=(i-.5+w1/g0)/uTaille,b=(i+1.5+w3/g1)/uTaille;return (g0.y*(g0.x*texture2D(tSang,a).r+g1.x*texture2D(tSang,vec2(b.x,a.y)).r)+g1.y*(g0.x*texture2D(tSang,vec2(a.x,b.y)).r+g1.x*texture2D(tSang,b).r))/36.;}
   `+s.fragmentShader.replace('#include <color_fragment>',`
   {vec2 e=.7/uTaille;float d=lire29(vS29),dx=lire29(vS29+vec2(e.x,0.))-lire29(vS29-vec2(e.x,0.)),dz=lire29(vS29+vec2(0.,e.y))-lire29(vS29-vec2(0.,e.y));vec2 g=vec2(dx,dz)/(1.4*${PAS});float w=fwidth(d)*.75+.0006;pl29=smoothstep(w,-w,d);
    // le galbe : raide au bord, presque plat au milieu
    float t=clamp(-d/.050,0.,1.);ha29=sqrt(max(0.,1.-(1.-t)*(1.-t)));pe29=g*(1.-t)/max(.30,ha29)*1.15;pe29+=(texture2D(uVoile,vS29*2.6).rg-.5)*.10*t;
    vec3 c=mix(vec3(.70,.014,.022),vec3(.44,.004,.011),smoothstep(.10,.95,t));c=mix(c,vec3(.24,.001,.005),(1.-smoothstep(.0,.20,t))*.85);float om=smoothstep(.020,.0,d)*(1.-pl29)*.30;
    diffuseColor.rgb=mix(vec3(.10,.03,.06),c,pl29);diffuseColor.a=max(pl29,om);if(diffuseColor.a<.01)discard;}`)
   .replace('#include <specularmap_fragment>','float specularStrength=0.;')
   .replace('#include <normal_fragment_maps>','normal=normalize(normal+(normalMatrix*vec3(pe29.x,0.,pe29.y))*pl29);')
   .replace('#include <opaque_fragment>',`{vec3 vu=normalize(vViewPosition),r=reflect(-vu,normal),h=normalize((viewMatrix*vec4(uSoleil9,0.)).xyz);float f=pow(1.-clamp(dot(normal,vu),0.,1.),3.),b=smoothstep(.80,.93,dot(r,h))+.45*smoothstep(.80,.92,dot(r,normalize(h*vec3(-1.,.35,1.)+vec3(0.,0.,.4))));float co=1.-smoothstep(.70,.985,ha29);outgoingLight+=pl29*(vec3(1.,.90,.91)*b*co*.85+vec3(.80,.25,.32)*f*.35*co);}
    #include <opaque_fragment>`)}
 const nappe=Z.nappe=new T.Mesh(new T.PlaneGeometry(NX*PAS,NZ*PAS,8,8).rotateX(PI/2),mat);{const g=nappe.geometry,N=g.attributes.normal,I=g.index.array;for(let i=0;i<N.count;i++)N.setXYZ(i,0,1,0);for(let i=0;i<I.length;i+=3){const x=I[i+1];I[i+1]=I[i+2];I[i+2]=x}const P=g.attributes.position,U=g.attributes.uv;for(let i=0;i<P.count;i++)U.setXY(i,(P.getX(i)+NX*PAS/2)/(NX*PAS),(P.getZ(i)+NZ*PAS/2)/(NZ*PAS))}
 nappe.matrixAutoUpdate=false;nappe.frustumCulled=false;nappe.receiveShadow=true;nappe.renderOrder=-.4;nappe.visible=false;nappe.name='sangvif';world.add(nappe)
 const fondre=(d,e,k)=>{const h=max(0,k-abs(d-e))/k;return min(d,e)-h*h*k*.25}
 const trait=(ax,az,bx,bz,ra,rb,k)=>{const m=max(ra,rb)+k+.05,i0=max(0,Math.floor((min(ax,bx)-m-X0)/PAS)),i1=min(NX-1,Math.ceil((max(ax,bx)+m-X0)/PAS)),j0=max(0,Math.floor((min(az,bz)-m-Z0)/PAS)),j1=min(NZ-1,Math.ceil((max(az,bz)+m-Z0)/PAS)),ux=bx-ax,uz=bz-az,L=ux*ux+uz*uz||1e-9;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=(i+.5)*PAS+X0-ax,z=(j+.5)*PAS+Z0-az,t9=clamp((x*ux+z*uz)/L),d=hypot(x-ux*t9,z-uz*t9)-mix(ra,rb,t9),o=j*NX+i;F[o]=fondre(F[o],d,k)}}
 const coulee=(x,z,a,L,courbe,w0,w1,rb,u,k=.055)=>{if(u<=0)return null;const n9=7,P=[];for(let i=0;i<=n9;i++){const s=i/n9*u,h=a+courbe*s;P.push([s,h])}let X=x,Z9=z,ox=x,oz=z;const pas=L*u/n9;for(let i=1;i<=n9;i++){const h=(P[i-1][1]+P[i][1])/2;X=ox+cos(h)*pas;Z9=oz+sin(h)*pas;const f=s=>{const b=clamp((s-.62)/.38);return mix(w0,w1,Math.pow(s,.55))+(rb-w1)*b*b*(3-2*b)*min(1,u*1.6)};trait(ox,oz,X,Z9,f((i-1)/n9),f(i/n9),k);ox=X;oz=Z9}return [ox,oz,P[n9][1]]}
 const COULEES=[[[.02,1,.75,.62,.5,.120,.046,.074,.02],[.30,1,.30,.52,-.35,.110,.042,.066,.00],[.52,1,-.05,.40,.45,.090,.036,.056,.06],[-.12,1,1.25,.50,-.3,.120,.050,.072,.05],[.88,1,-.30,.30,.3,.070,.030,.046,.10],[.98,1,-.95,.42,.35,.070,.028,.050,.08],[-.16,-1,-1.25,.44,.25,.120,.050,.072,.04],[.10,-1,-.55,.10,.2,.110,.055,.060,.08],[.40,-1,.30,.09,-.3,.100,.050,.056,.02],[.66,-1,.75,.13,.3,.090,.044,.054,.06],[.93,-1,1.15,.36,-.3,.080,.032,.056,.03]],
  [[.04,1,.55,.58,-.4,.120,.046,.076,.03],[.26,1,.10,.46,.4,.110,.040,.062,.00],[.50,1,.0,.50,-.3,.090,.034,.060,.05],[-.14,1,1.15,.56,.3,.120,.050,.074,.02],[.80,1,-.25,.34,-.3,.075,.030,.050,.09],[1.0,1,-.80,.34,.3,.070,.028,.046,.12],[-.14,-1,-1.20,.48,-.2,.120,.050,.076,.03],[.14,-1,-.40,.11,.3,.110,.054,.060,.07],[.36,-1,.25,.08,-.2,.100,.050,.054,.04],[.64,-1,.70,.12,.2,.090,.044,.052,.05],[.90,-1,1.20,.30,.3,.080,.032,.052,.06]]]
 const LARMES=[[[.05,1,.55,1.02,.036,.10],[.22,1,.42,.90,.024,.05],[.45,1,.15,.86,.030,.09],[.95,1,-.55,.74,.026,.07],[1.05,-1,1.45,.62,.028,.09],[-.2,1,1.5,.92,.030,.08],[-.2,-1,-1.45,.80,.024,.05],[.98,1,-1.2,.92,.018,.03],[.60,1,-.1,.98,.018,.03]],[[.08,1,.35,.98,.034,.09],[.30,1,.12,.90,.028,.09],[.55,1,-.05,.98,.036,.12],[.92,1,-.35,.80,.024,.05],[1.05,-1,1.5,.56,.026,.08],[-.2,1,1.3,1.02,.026,.06],[-.15,-1,-1.45,.86,.030,.08],[.16,1,.7,1.12,.018,.03],[.75,1,-.4,1.08,.020,.04]]]
 const dessiner=(corps,v)=>{F.fill(1);for(const [k,[bx,bz,cap,s]] of corps.entries()){const dx=sin(cap),dz=cos(cap),nx=dz*s,nz=-dx*s,L=1.12,at=(t,c,e)=>[bx+dx*L*t+nx*c*e,bz+dz*L*t+nz*c*e],g=ease(clamp(v/.75));const r0=mix(.05,.30,g),de=.07*g;
   {const [ax,az]=at(-.05,1,de),[cx,cz]=at(.42,1,de),[ex,ez]=at(.95,1,de);trait(ax,az,cx,cz,r0*.92,r0*.86,.08);trait(cx,cz,ex,ez,r0*.86,r0*.98,.08)}
   for(const [t,c,da,l,co,w0,w1,rb,re] of COULEES[k]){const u=1-Math.pow(1-clamp((v-.12-re)/.85),3);if(u<=0)continue;const [x,z]=at(t,c,r0*.70+de*c),a=atan2(nz*c,nx*c)-da*s*c;coulee(x,z,a,(l+r0*.38+(c>0?.46:0))*mix(.35,1,g),co*s*c,w0,w1,rb,u)}
   for(const [t,c,da,di,r,e] of LARMES[k]){const q=clamp((v-.42-di*.22)/.16);if(q<=0)continue;const [x,z]=at(t,c,0),a=atan2(nz*c,nx*c)-da*s*c,X=x+cos(a)*(di+(c>0?.46:.05)),Z9=z+sin(a)*(di+(c>0?.46:.05)),k9=ease(q);trait(X,Z9,X-cos(a)*e*1.35*k9,Z9-sin(a)*e*1.35*k9,r*1.35*k9,r*.30*k9,.012)}}
  {const b=[.031,.017,.043];for(let j=0;j<NZ;j++){const z=(j+.5)*PAS+Z0,l=.082+b[0]*sin(z*5.1+.4)*.6+b[1]*sin(z*13.+1.2)*.7+b[2]*sin(z*2.3)*.4;for(let i=0;i<NX;i++){const x=abs((i+.5)*PAS+X0);if(x>.30)continue;const o=j*NX+i,e=l-x,h=max(0,.05-abs(F[o]-e))/.05;F[o]=max(F[o],e)+h*h*.0125}}}
  for(const g of Z.points)trait(g[0],g[1],g[0]-g[2]*.6,g[1]-g[3]*.6,g[4],g[4]*.45,.018)
  for(let i=0;i<n;i++)T9[i]=demi(F[i]);tex.needsUpdate=true}
 Z.points=[]
 const NG=140,G=Array.from({length:NG},()=>({t:0,p:[0,0,0],v:[0,0,0],r:0,f:0})),larme=(()=>{const g=new T.SphereGeometry(1,14,12),P=g.attributes.position;for(let i=0;i<P.count;i++){const y=P.getY(i);if(y<0){const u=-y,k=Math.sqrt(max(0,1-u*u)),c=k>1e-3?(1-Math.pow(u,1.75))/k*.98:0;P.setXYZ(i,P.getX(i)*c,y*2,P.getZ(i)*c)}}g.computeVertexNormals();return g})()
 const matG=new T.MeshPhongMaterial({color:0xb30914,specular:0xfff0f0,shininess:70,emissive:0x3a0004}),nuee=Z.gouttes=new T.InstancedMesh(larme,matG,NG);nuee.frustumCulled=false;nuee.castShadow=true;nuee.visible=false;nuee.count=0;nuee.name='gouttes29';world.add(nuee);let ng=0
 Z.jeter=(p,v,r,filet=0)=>{if(!Z.on||!gore)return;const g=G[ng++%NG];g.t=3;for(let c=0;c<3;c++){g.p[c]=p[c];g.v[c]=v[c]}g.r=r;g.f=filet;nuee.visible=true}
 let M=new T.Matrix4(),inv=new T.Matrix4(),v0=0,vD=-1
 Z.commencer=repere=>{if(!Z.on||!gore)return;M.copy(repere);inv.copy(M).invert();m1.makeTranslation(0,.011,Z0+NZ*PAS/2);nappe.matrix.multiplyMatrices(M,m1);nappe.matrixWorldNeedsUpdate=true;Z.points.length=0;Z.actif=true;v0=0;vD=-1;F.fill(1);T9.fill(demi(1));tex.needsUpdate=true}
 Z.couler=(corps,v)=>{if(!Z.actif)return;nappe.visible=v>0||Z.points.length>0;if(v<2.2||v-vD>.0&&Z.neuf){if(v-vD<.012&&!Z.neuf)return;vD=v;Z.neuf=false;dessiner(v>0?corps:[],v)}}
 Z.verser=(f,v)=>{if(!Z.actif)return;nappe.visible=v>0||Z.points.length>0;if(v<2.8||Z.neuf){if(v-vD<.012&&!Z.neuf)return;vD=v;Z.neuf=false;F.fill(1);if(v>0)f(trait,coulee,v);for(const g of Z.points)trait(g[0],g[1],g[0]-g[2]*.6,g[1]-g[3]*.6,g[4],g[4]*.45,.018);for(let i=0;i<n;i++)T9[i]=demi(F[i]);tex.needsUpdate=true}}
 Z.avancer=d=>{if(!nuee.visible)return;let k9=0
  for(let i=0;i<NG;i++){const g=G[i];if(g.t<=0)continue;g.t-=d;g.v[1]-=9.8*d;const fr=Math.exp(-d*.35);g.v[0]*=fr;g.v[2]*=fr;for(let c=0;c<3;c++)g.p[c]+=g.v[c]*d;const y=level(g.p[0],g.p[2]);if(g.p[1]<y+g.r*.3){g.t=0;if(Z.actif&&Z.points.length<46){v1.set(g.p[0],0,g.p[2]).applyMatrix4(inv);v2.set(g.v[0],0,g.v[2]).transformDirection(inv);const l=hypot(g.v[0],g.v[2])*.03;Z.points.push([v1.x,v1.z,v2.x*l,v2.z*l,g.r*1.5]);Z.neuf=true}continue}
   const l=hypot(...g.v)||1,e=clamp(.55+l*.13,.55,1.25);un.set(g.v[0]/l,g.v[1]/l,g.v[2]/l);q1.setFromUnitVectors(haut,un);m1.compose(v1.set(...g.p),q1,v2.set(g.r*(1-.46*g.f),g.r*(e+3.4*g.f*clamp(l/2.6)),g.r*(1-.46*g.f)));nuee.setMatrixAt(k9++,m1)}
  nuee.count=k9;nuee.instanceMatrix.needsUpdate=true;Z.n=k9}
 Z.finir=()=>{Z.actif=false;nappe.visible=false;nuee.visible=false;nuee.count=0;Z.points.length=0;for(const g of G)g.t=0}
}
//@@ coup-final.js
'use strict'
const fatal={on:true,flou:true,S:null,styles:[],manieres:[],avant:.16,reste:.2,vu:-1,T:{moi:1.24,lui:2.06,lache:2.52,arrive:.72,fendu:1.90,tombe:4.65,ouvre:6.50,jour:1.5,haut:4.4,foule:11.0,rend:99,fin:13.4},sans:{jour:1.9,haut:1.75,foule:2.75,rend:4.1,fin:4.8}}
if(!R.software&&orages.outils13){
 const F=fatal,O=orages,A=apparat,{lin,lisse,pulse,cacher,naitre,jourGrains,PREMUL,voile,uT,doux}=O.outils13,{etape,onde,clameur,poussiere,boum,secousse}=A.outils,P=F.T
 const v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),un9=V(1,1,1),haut9=()=>clamp((1.2-camera.aspect)/.75)
 const K=96,taille=F.taille={m:null,B:null,n:0,u:{uVoile:voile,uT,uForce:{value:0},uUsure:{value:0},uFront:{value:1},uTeinte:{value:lin(0x3d74ff)},uClair:{value:lin(0xdcebff)},uQueue:{value:0}}}
 naitre(()=>{const g=new T.BufferGeometry(),I=[];const B=taille.B={};for(const [k,w] of [['position',3],['bord',3]]){B[k]=new T.BufferAttribute(new Float32Array(K*2*w),w);B[k].setUsage(T.DynamicDrawUsage);g.setAttribute(k,B[k])}for(let i=0;i<K-1;i++){const o=i*2;I.push(o,o+1,o+2,o+1,o+3,o+2)}g.setIndex(I)
  taille.m=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:taille.u,vertexShader:'attribute vec3 bord;varying vec3 q;void main(){q=bord;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec3 q;uniform sampler2D uVoile;uniform float uT,uForce,uUsure,uFront,uQueue;uniform vec3 uTeinte,uClair;
    void main(){float s=q.x,v=q.y,l=q.z;if(s>uFront)discard;float n=texture2D(uVoile,vec2(l*.055,v*.42+.13)).r,m=texture2D(uVoile,vec2(l*.16+.4,v*1.7)).g,fil=texture2D(uVoile,vec2(l*.030,v*3.1)).g;
     float d=(v-.86)/.055,coeur=exp(-d*d*(v>.86?2.6:1.)),dedans=pow(clamp(v/.86,0.,1.),2.6)*step(v,.90),dehors=exp(-max(0.,v-.86)*22.);
     float corps=dedans*(.22+1.10*fil*n*1.7);float usure=smoothstep(uUsure*1.25-.22,uUsure*1.25+.10,n*.65+m*.35+.30*v*v);
     float a=(coeur*1.25+corps*.62+dehors*.10*step(.86,v))*usure*uForce*mix(1.,s*s,uQueue);vec3 c=mix(uTeinte,uClair,clamp(coeur*1.15+corps*.28,0.,1.))*a;c+=vec3(1.)*coeur*coeur*usure*uForce*mix(.8,.8*s*s,uQueue);
     if(max(c.r,c.b)<.0015)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(c,1.)).rgb*min(1.,a*4.),0.);}`})));taille.m.renderOrder=7})
 taille.poser=(L,gonfle,epais,pousse)=>{const B=taille.B;if(!B||L.length<3)return;const P9=B.position.array,Q9=B.bord.array;let l=0,ox=0,oy=0,oz=0
  for(let i=0;i<K;i++){const x=i/(K-1)*(L.length-1),j=min(L.length-2,Math.floor(x)),k=x-j,a=L[j],b=L[j+1],s=i/(K-1),w=sin(PI*clamp(s*.985+.0075))**.62
   v1.set(mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k));v2.set(mix(a[3],b[3],k),mix(a[4],b[4],k),mix(a[5],b[5],k)).normalize();const R1=a[6]*(1.03+gonfle*w),R0=max(.12,R1-epais*w*(1+gonfle*.9))
   v1.x+=pousse[0]*w;v1.y+=pousse[1]*w;v1.z+=pousse[2]*w;for(const [c,r] of [[0,R0],[1,R1]]){const o=(i*2+c)*3;P9[o]=v1.x+v2.x*r;P9[o+1]=v1.y+v2.y*r;P9[o+2]=v1.z+v2.z*r;Q9[o]=s;Q9[o+1]=c;Q9[o+2]=l}
   const o=i*6+3;if(i)l+=hypot(P9[o]-ox,P9[o+1]-oy,P9[o+2]-oz);ox=P9[o];oy=P9[o+1];oz=P9[o+2];Q9[i*6+2]=Q9[i*6+5]=l}
  B.position.needsUpdate=B.bord.needsUpdate=true;taille.m.visible=taille.u.uForce.value>.004}
 const M=64,sillon=F.sillon={m:null,B:null,reste:0,u:{uVoile:voile,uFront:{value:0},uChaud:{value:0},uForce:{value:1},uJour:{value:V(1,1,1)}}}
 naitre(()=>{const g=new T.BufferGeometry(),I=[];const B=sillon.B={};for(const [k,w] of [['position',3],['bord',3]]){B[k]=new T.BufferAttribute(new Float32Array(M*2*w),w);B[k].setUsage(T.DynamicDrawUsage);g.setAttribute(k,B[k])}for(let i=0;i<M-1;i++){const o=i*2;I.push(o,o+1,o+2,o+1,o+3,o+2)}g.setIndex(I)
  sillon.m=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:sillon.u,vertexShader:'attribute vec3 bord;varying vec3 q;void main(){q=bord;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec3 q;uniform sampler2D uVoile;uniform float uFront,uChaud,uForce;uniform vec3 uJour;void main(){float s=q.x,l=q.z;if(s>uFront)discard;float n=texture2D(uVoile,vec2(l*.21,q.y*.06+.2)).r,m=texture2D(uVoile,vec2(l*.9,q.y*.3)).g,w=pow(sin(3.1416*clamp(s,0.,1.)),.45),x=q.y*1.0+(n-.5)*.34+(m-.5)*.10,d=abs(x)/max(.02,w);
     float creux=smoothstep(.40,.26,d),levre=smoothstep(.74,.46,d)*(1.-creux),suie=smoothstep(1.,.35,d+(m-.5)*.55)*.30;float pan=x>0.?1.:.30;vec3 c=mix(vec3(.020,.018,.024),vec3(.74,.70,.76)*pan,levre)*uJour;float a=max(max(creux*.98,levre*.86),suie)*uForce;
     float chaud=uChaud*(.75+.5*n);vec3 feu=mix(vec3(.10,.28,1.),vec3(.86,.94,1.),smoothstep(.35,1.,chaud))*(smoothstep(.20,.02,d)*1.5+exp(-d*d*6.)*.50)*chaud;gl_FragColor=vec4(linearToOutputTexel(vec4(c,1.)).rgb*a+linearToOutputTexel(vec4(feu*uForce,1.)).rgb,a);}`})));sillon.m.renderOrder=1})
 sillon.poser=(S,L)=>{const B=sillon.B;if(!B||L.length<4)return;const Q=[];for(let i=0;i<L.length;i++){const a=L[i],s=i/(L.length-1),k=a[6]*(1.15+.85*sin(PI*min(1,s*1.02))),x=a[0]+a[3]*k,z=a[2]+a[5]*k,p=Q.at(-1);if(!p||hypot(x-p[0],z-p[1])>.05)Q.push([x,z])}
  let i0=0,m0=-1e9;const av=S.av;for(let i=0;i<Q.length;i++){const p=(Q[i][0]-S.x)*av[0]+(Q[i][1]-S.z)*av[2];if(p<-.2&&-p>m0){m0=-p;i0=i}}const D=Q.slice(i0);if(D.length<2)return;let b=D.at(-1),a=D[max(0,D.length-4)],u=b[0]-a[0],v=b[1]-a[1],h=hypot(u,v)||1;const droit=abs(u*av[0]+v*av[2])/h>.8;if(droit){D.length=0;const c0=S.fend&&S.Q?S.Q[1]*S.cote:0,pe=S.fend?0:S.biais;for(let i=0;i<=24;i++){const l=mix(-1.1,S.L+4.6,i/24),e=c0+pe*(l-S.L);D.push([S.x+av[0]*l+S.dr[0]*e,S.z+av[2]*l+S.dr[2]*e])}}else for(let i=1;i<=6;i++){const w=i*.16;D.push([b[0]+u/h*.34*i*cos(w*.0)+0,b[1]+v/h*.34*i])}
  const P9=B.position.array,Q9=B.bord.array;let l=0,ox=0,oz=0;for(let i=0;i<M;i++){const x=i/(M-1)*(D.length-1),j=min(D.length-2,Math.floor(x)),k=x-j,X=mix(D[j][0],D[j+1][0],k),Z=mix(D[j][1],D[j+1][1],k),dx=D[j+1][0]-D[j][0],dz=D[j+1][1]-D[j][1],n=hypot(dx,dz)||1;if(i)l+=hypot(X-ox,Z-oz);ox=X;oz=Z
   for(const c of [0,1]){const e=(c*2-1)*.19,o=(i*2+c)*3,px=X-dz/n*e,pz=Z+dx/n*e;P9[o]=px;P9[o+1]=level(px,pz)+.018;P9[o+2]=pz;Q9[o]=i/(M-1);Q9[o+1]=c*2-1;Q9[o+2]=l}}
  B.position.needsUpdate=B.bord.needsUpdate=true;sillon.m.visible=true;sillon.reste=14;sillon.u.uForce.value=1;sillon.u.uFront.value=0;sillon.u.uChaud.value=0}
 listeners.push((name,e)=>{if(name==='round'||name==='town'){if(sillon.m)sillon.m.visible=false;sillon.reste=0}if(name==='tick'&&sillon.reste>0){sillon.reste-=e.d;sillon.u.uForce.value=clamp(sillon.reste/4);if(!F.S)sillon.u.uChaud.value*=Math.exp(-e.d*2);if(sillon.reste<=0)sillon.m.visible=false}})
 const longue=p=>p.weapon==='hands'?.35:max(.7,(allonge9?.[p.weapon]||1.4))
 const lireLame=(S,p)=>{const o=p.weapon==='hands'?(p.hands[p.gaucher?0:1].hand):p.sword;o.updateWorldMatrix(true,false);const e=o.matrixWorld.elements,k=hypot(e[8],e[9],e[10])||1;return [e[12],e[13],e[14],-e[8]/k,-e[9]/k,-e[10]/k,S.long]}
 F.lire=lireLame
 const suivre=S=>{const L=S.arc,n=lireLame(S,S.p),a=L.at(-1);if(!a){L.push(n);return}const c=clamp(a[3]*n[3]+a[4]*n[4]+a[5]*n[5],-1,1),w=Math.acos(c);if(w<.012)return
  const k=Math.ceil(w/.07);q1.setFromUnitVectors(v1.set(a[3],a[4],a[5]),v2.set(n[3],n[4],n[5]));for(let i=1;i<=k;i++){const u=i/k;q2.identity().slerp(q1,u);v3.copy(v1).applyQuaternion(q2);L.push([mix(a[0],n[0],u),mix(a[1],n[1],u),mix(a[2],n[2],u),v3.x,v3.y,v3.z,S.long])}}
 const prolonger=S=>{const L=S.arc,n=L.length;if(n<4)return L.slice();const b=L[n-1],a=L[max(0,n-9)],D=v1.set(b[3],b[4],b[5]),ax=v2.set(a[3],a[4],a[5]).cross(D);if(ax.lengthSq()<1e-6)ax.set(S.dr[0],0,S.dr[2]);ax.normalize();S.axe=ax.toArray();const M=L.slice(max(0,n-30));for(let i=1;i<=22;i++){const w=i*.075;v3.copy(D).applyAxisAngle(ax,w);M.push([b[0]+S.av[0]*.012*i,b[1]-.006*i,b[2]+S.av[2]*.012*i,v3.x,v3.y,v3.z,S.long])}return M}
 F.degager=(L,r=.80)=>{let n=0;for(let i=0;i<2;i++)for(const [x0,z0,x1,z1] of L){const dx=x1-x0,dz=z1-z0,l=hypot(dx,dz)||1;for(const o of heap){const g=o?.g;if(!g||g.position.y-level(g.position.x,g.position.z)>1.4)continue;const X=g.position.x-x0,Z9=g.position.z-z0,k=clamp((X*dx+Z9*dz)/(l*l),0,1),ex=X-dx*k,ez=Z9-dz*k,d=hypot(ex,ez);if(d>=r)continue
  const nx=d>.02?ex/d:-dz/l,nz=d>.02?ez/d:dx/l,x=x0+dx*k+nx*r,z=z0+dz*k+nz*r;if(hypot(x,z)>19)continue;g.position.y+=level(x,z)-level(g.position.x,g.position.z);g.position.x=x;g.position.z=z;n++}}return n}
 const envoler=F.envoler=(S,elan=null)=>{const p=S.q;if(p.outfit!=='armure'||!p.head.visible||p.nue9)return null;const g=new T.Group(),m1=new T.Matrix4();p.head.updateWorldMatrix(true,true);const inv=p.head.matrixWorld.clone().invert(),h=p.worn?.heaume?.m?.geometry;h?.boundingBox||h?.computeBoundingBox()
  p.head.traverse(o=>{if(!o.isMesh||o===p.eyes)return;for(let q=o;q&&q!==p.head;q=q.parent)if(!q.visible)return;const m=new T.Mesh(o.geometry,o.material);m1.multiplyMatrices(inv,o.matrixWorld).decompose(m.position,m.quaternion,m.scale);m.castShadow=true;g.add(m)})
  const b=h?.boundingBox,half=b?[(b.max.x-b.min.x)/2,(b.max.y-b.min.y)/2,(b.max.z-b.min.z)/2]:[.4,.4,.4];world.add(g);p.head.getWorldPosition(v1);p.head.getWorldQuaternion(q1);if(elan?.tenir){g.position.copy(v1);g.quaternion.copy(q1);teteNue(p,true);p.aPeindre=true;return {g,p0:v1.clone(),q0:q1.clone(),lancer:(vel,w)=>{const o=toss(g,half,g.position.clone(),g.quaternion.clone(),vel,{owner:p,spin:7,quoi:'heaume'});o.w.set(...w);o.frappe10=S.p.act+'/'+S.p.k;o.par10=S.p;S.casque=o;return o}}}v1.y+=.05
  const s=S.cote,[ea,ed]=elan?elan.vers:S.fend?[1.05,-2.55]:[1.15,.50],o=toss(g,half,v1.clone(),q1.clone(),[S.av[0]*ea+S.dr[0]*s*ed,elan?.haut??7.4,S.av[2]*ea+S.dr[2]*s*ed],{owner:p,spin:7,quoi:'heaume'});o.w.set(S.dr[0]*-5.4+S.av[0]*2.2*s,1.6*s,S.dr[2]*-5.4+S.av[2]*2.2*s);o.frappe10=S.p.act+'/'+S.p.k;o.par10=S.p;teteNue(p,true);p.aPeindre=true;S.casque=o;return o}
 const metal9=new T.MeshPhongMaterial({color:0xd3d8df,specular:0xffffff,shininess:90,side:T.DoubleSide}),revers9=new T.MeshPhongMaterial({color:0x2b2825,specular:0x8d857a,shininess:34,side:T.BackSide})
 F.reculer=m=>{m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n{vec4 m9=mvPosition;m9.xyz*=1.+.035/max(.05,length(m9.xyz));vec4 q9=projectionMatrix*m9;gl_Position.z=q9.z/q9.w*gl_Position.w;}')};m.customProgramCacheKey=()=>'recule29';return m};F.reculer(revers9)
 const coquer=function*(S){const p=S.q;if(p.outfit!=='armure'||!p.head.visible||p.nue9)return null;const G=[new T.Group(),new T.Group()],m1=new T.Matrix4(),jeter=[];p.head.updateWorldMatrix(true,true);const inv=p.head.matrixWorld.clone().invert(),L=[],fer=p.worn?.heaume?.m
  p.head.traverse(o=>{if(!o.isMesh||o===p.eyes||o.material.isShaderMaterial)return;for(let q=o;q&&q!==p.head;q=q.parent)if(!q.visible)return;L.push(o)});L.sort((p9,q9)=>(q9===fer)-(p9===fer))
  for(const o of L){const g=o.geometry,A9=g.attributes.position,n=A9.count,M=m1.clone().multiplyMatrices(inv,o.matrixWorld),D=new Float32Array(n);for(let i=0;i<n;i++)D[i]=v1.fromBufferAttribute(A9,i).applyMatrix4(M).x;const q=fendu.trancher(g,D,null);if(!g.boundingSphere)g.computeBoundingSphere()
   for(const k of [0,1])if(q.G[k]){q.G[k].boundingSphere=new T.Sphere(g.boundingSphere.center.clone(),g.boundingSphere.radius*1.25);for(const mt of [o.material,revers9]){let gk=q.G[k];if(mt===revers9&&o!==fer&&g!==fer?.geometry){const I9=gk.index.array.slice();for(let i=0;i<I9.length;i+=3){const z=I9[i+1];I9[i+1]=I9[i+2];I9[i+2]=z}const h=new T.BufferGeometry();for(const nom in gk.attributes)h.setAttribute(nom,gk.attributes[nom]);h.setIndex(new T.BufferAttribute(I9,1));h.boundingSphere=gk.boundingSphere;gk=h;jeter.push(h)}const x=new T.Mesh(gk,gk===q.G[k]?mt:o.material);M.decompose(x.position,x.quaternion,x.scale);x.castShadow=mt!==revers9;x.receiveShadow=true;G[k].add(x)}jeter.push(q.G[k])}
   if(q.S.length&&(o===fer||!fer||g===fer.geometry)){const P9=[],I=[],X=i=>{if(i<n)return v1.fromBufferAttribute(A9,i).applyMatrix4(M).toArray();const [a9,b9,u]=q.plus[i-n];return v1.fromBufferAttribute(A9,a9).lerp(v2.fromBufferAttribute(A9,b9),u).applyMatrix4(M).toArray()};g.boundingBox||g.computeBoundingBox();const c=g.boundingBox.getCenter(v3).applyMatrix4(M).toArray(),NB9=72,loin9=new Float32Array(NB9),ou9=w=>((Math.atan2(w[1]-c[1],w[2]-c[2])/tau+1)*NB9|0)%NB9,L9=[];for(let i=0;i<q.S.length;i+=2){const a9=X(q.S[i]),b9=X(q.S[i+1]);L9.push([a9,b9]);for(let k=0;k<=6;k++){const w=[0,mix(a9[1],b9[1],k/6),mix(a9[2],b9[2],k/6)],j=ou9(w);loin9[j]=max(loin9[j],hypot(w[1]-c[1],w[2]-c[2]))}}
    for(const paire of L9){const m9=[0,mix(paire[0][1],paire[1][1],.5),mix(paire[0][2],paire[1][2],.5)],j=ou9(m9);if(hypot(m9[1]-c[1],m9[2]-c[2])<max(loin9[j],loin9[(j+1)%NB9],loin9[(j+NB9-1)%NB9])-.030)continue;const o9=P9.length/3;for(const w of paire){const y=c[1]-w[1],z=c[2]-w[2],h=hypot(y,z)||1;P9.push(0,w[1]-y/h*.002,w[2]-z/h*.002,0,w[1]+y/h*.024,w[2]+z/h*.024)}I.push(o9,o9+1,o9+2,o9+1,o9+3,o9+2)}
    const h=new T.BufferGeometry();h.setAttribute('position',new T.Float32BufferAttribute(P9,3));h.setIndex(I);h.computeVertexNormals();jeter.push(h);for(const k of [0,1]){const x=new T.Mesh(h,metal9);x.frustumCulled=false;x.position.x=k?.0006:-.0006;G[k].add(x)}}
   yield}
  const b=fer?.geometry?.boundingBox;{const m=fer?new T.Matrix4().multiplyMatrices(inv,fer.matrixWorld):null,B9=b&&m?b.clone().applyMatrix4(m):new T.Box3(V(-.42,-.42,-.42),V(.42,.42,.42)),mil=[B9.max.x/2,(B9.max.y+B9.min.y)/2,(B9.max.z+B9.min.z)/2]
   if(typeof debris==='object'&&debris.prevoir)for(const k of [0,1])yield* debris.prevoir(G[k],'heaume',[(k?1:-1)*mil[0],mil[1],mil[2]])
   return {G,jeter,half:[B9.max.x/2,(B9.max.y-B9.min.y)/2,(B9.max.z-B9.min.z)/2],mil,libre:false}}}
 const porterCoques=(S,tout=false)=>{const C=S.coques;if(!C||C.libre)return;const p=S.q,g=S.maniere?S.maniere.coques(S):part(S),e=.004+.016*etape(.05,.30,g)+.060*etape(.36,.70,g),w=.03*etape(.05,.3,g)+.30*etape(.34,.74,g);p.head.updateWorldMatrix(true,false);const de=p.head.matrixWorld
  for(const k of [0,1]){const s=k?1:-1,o=C.G[k];o.matrixAutoUpdate=false;o.matrix.copy(de).multiply(M0.makeTranslation(s*e,-.30,0)).multiply(new T.Matrix4().makeRotationZ(-s*w)).multiply(M0.makeTranslation(0,.30,0));o.matrixWorldNeedsUpdate=true}
  if(!tout&&S.u<(S.T.coques??S.T.fendu*.86))return;C.libre=true;S.nu29=S.u
  for(const k of [0,1]){const s=k?1:-1,o=C.G[k];o.matrixAutoUpdate=true;o.matrix.decompose(v1,q1,v3);
   v2.set(s*C.mil[0],C.mil[1],C.mil[2]);for(const x of o.children)x.position.sub(v2);v1.add(v2.multiply(v3).applyQuaternion(q1));const d=[-S.dr[0]*s,-S.dr[2]*s];const r9=toss(o,C.half,v1.clone(),q1.clone(),[d[0]*2.75+S.av[0]*(k?3.1:2.8),1.9,d[1]*2.75+S.av[2]*(k?3.1:2.8)],{owner:S.q,spin:3,quoi:'heaume'});if(r9?.w)r9.w.set(S.av[0]*s*-3.4,.7*s,S.av[2]*s*-3.4);if(r9){r9.frappe10=S.p.act+'/'+S.p.k;r9.par10=S.p}}}
 const jeterCoques=S=>{if(!S?.coques||S.coques.libre)return;if(S.u>=0&&S.coques.G[0].parent)porterCoques(S,true);else for(const g of S.coques.G)world.remove(g)}
 const sien29=()=>typeof tenue28==='object'&&!!tenue28.actif?.()
 F.juge=true;const suivreImages=S=>{const n=performance.now(),d=n-(S.im9??n);S.im9=n;if(!F.juge||R.software||paused||d<=0||d>400)return;const M=S.mes9??={n:0,s:0,tot:0,som:0,pire:0,tard:0,crans:0},pas9=max(16.7,typeof pace==='object'&&pace.beat||16.7);M.tot++;M.som+=d;M.fin=(M.fin||0)+finesse*d;if(d>M.pire)M.pire=d;if(d>pas9*1.6)M.tard++;if(sien29())return;M.n++;M.s+=d;if(M.n<18)return;const moy=M.s/M.n,bas=S.finesse0??finesse;M.n=M.s=0;if(moy>pas9*1.25&&finesse>bas+.01){finesse=max(bas,finesse*.84);M.crans++;resize()}}
 const noterImages=S=>{const M=S.mes9;if(!M||M.tot<40)return;try{const q=keep.get('finale29',null),L=Array.isArray(q)?q.slice(-7):[];L.push([Date.now(),S.style?.nom||(S.fend?'fend':'autre'),Math.round(1000/(M.som/M.tot)*10)/10,Math.round(M.pire),Math.round(M.tard/M.tot*100),+(M.fin/M.som).toFixed(2),M.crans,...(S.pret9||[])]);keep.set('finale29',L)}catch{}}
 if(typeof partie==='object')partie.communs?.add('finale29')
 const net29=(S,oui)=>{if(typeof piste==='object'&&piste?.pres)piste.pres.value=oui?1:0;if(oui){S.finesse0=finesse;S.pret9=[typeof coupPret==='object'&&coupPret.etat==='prêt'?1:0,typeof aisance==='object'?aisance.file.length+aisance.travaux.length:0];const v=sien29()?finesse:nettete.on?max(finesse,pace.beat>25?.87:.66):1;if(finesse<v){finesse=v;resize()}}else if(S.finesse0!==undefined&&S.finesse0!==finesse&&!sien29()){finesse=S.finesse0;resize()}}
 {const k0=keepPace;keepPace=n=>{if(F.S){const d=n-pace.last;pace.last=n;if(d>4&&d<420&&sien29())pace.apple(d);return}k0(n)}}
 F.fil=false;F.libre=()=>!wire||F.fil
 F.lancer=(p,q,{reste=.15,contact=false,depuis=0}={})=>{
  if(F.S)return F.S;croise.apres=max(croise.apres,t+3);relier29();const h=angle(p,q),av=[-sin(h),0,-cos(h)],dr=[cos(h),0,-sin(h)]
  const S=F.S={p,q,h,av,dr,t:depuis,differe:depuis>0,u:-1,tc:0,reste,arc:[],long:longue(p),cote:p.second?-1:1,faits:new Set(),feu9:{},x:p.x,z:p.z,sol:p.floor,L:dist(p,q),closing0:0,yaw,nuit:0}
  poudre.u.uLieu.value.set(q.x,q.floor+.09,q.z);if(typeof fumees==='object'&&fumees.leve)fumees.leve.value=.13
  S.T=P;S.fend=F.coupera?.(p,q)||null;S.style=S.fend?null:F.styles.find(x=>x.convient(p,q))||null;S.lent=!!(S.fend||S.style);if(!S.fend)S.T={...P,...(S.style?S.style.T:F.sans)};S.style?.debut?.(S);if(S.fend&&!contact){S.maniere=F.manieres.find(m=>m.convient(S))||null;if(S.maniere){S.T={...P,...S.maniere.T};S.maniere.debut?.(S)}}S.agonie0=agonie.on;S.v=S.lent?.010:.020;S.bas=S.lent?.082:.050;S.c=max(.012,reste-S.bas-S.v*P.lache);if(S.lent&&reste<.13){S.v=min(.010,.25*reste/P.lache);S.bas=min(.082,reste*.65);S.c=max(.004,reste-S.bas-S.v*P.lache)}S.tau=S.c/(1-S.v);S.uneFois=(k,f)=>{if(!S.faits.has(k)){S.faits.add(k);f()}}
  O.temps=O.temps||0;O.rythme=1;voute.u.uOuvre.value=0;voute.u.uPlat.value=13;voute.u.uTour.value=1.25;voute.u.uAge.value=6;const x=S.x-av[0]*25,z=S.z-av[2]*25;voute.u.uAxe.value.set(x,z);S.axe9=[x,z]
  voute.u.uNoir.value.copy(lin(0x0a0e18));voute.u.uGris.value.copy(lin(0x2d3750));voute.u.uClair.value.copy(lin(0x8090b6));voute.u.uLueur.value.copy(lin(0xbcd6ff));if(S.lent){voute.u.uNoir.value.copy(lin(0x37435a));voute.u.uGris.value.copy(lin(0x62708a));voute.u.uClair.value.copy(lin(0xaab7d0))}
  if(eclairs.m)eclairs.m.rotation.y=h;document.body?.classList?.add('scene','breve');for(const w of fighters){const o=w.rond11??=w.shadow.children.find(o=>o.geometry?.type==='RingGeometry')||{};o.visible=false}
  if(S.lent&&gestes[p.geste]){const g=gestes[p.geste];S.trait0=[g,g.trail];g.trail=[9,9]}
  net29(S,true);S.son=poserSon(S,contact?coupDe(S):depuis);fond(.04);signal('fatal',{acte:'debut',p,q});if(contact)F.contact();return S}
 const {voute,eclairs,arcs,poudre,trace,rais}=O
 const fendre=S=>{const q=S.q,O9=fendu,l=lireLame(S,S.p),c=clamp((l[0]-q.x)*S.dr[0]+(l[2]-q.z)*S.dr[2],-.22,.22);q.x+=S.dr[0]*c;q.z+=S.dr[2]*c;q.h=S.h+PI;q.dir=S.h;q.root.position.x+=S.dr[0]*c;q.root.position.z+=S.dr[2]*c;q.root.rotation.y=q.h;q.root.updateMatrixWorld(true);if(S.coques){teteNue(q,true);q.aPeindre=true;for(const g of S.coques.G)world.add(g);porterCoques(S)}O9.poser(S.moities);q.ouvert29=true;S.Qx=[q.x,q.z];{const x=q.x-S.x,z=q.z-S.z;S.Q=[x*S.av[0]+z*S.av[2],(x*S.dr[0]+z*S.dr[2])*S.cote]}S.C=[q.x-S.av[0]*.25,q.floor+1.45,q.z-S.av[2]*.25]}
 const {repere,ici,vers,tourne,bascule,cote9,etatDe}=empoigne.outils
 agonie.poses.fendu29=(p,o,A,d)=>{
  repere(p,p.h);const D=carrure(p),TF=bascule(p)+.02,cp=cos(p.h),sp=sin(p.h);let m=A.mou29
  if(!m){const vu=etatDe(p).vu,loc=v=>{const x=v.x-p.x,z=v.z-p.z;return [cp*x-sp*z,v.y-p.floor,sp*x+cp*z]},b=loc(vu.b);m=A.mou29={w:0,o:.03,v:.35,b0:[0,b[1],b[2]],y:0,vy:0,f:0,vf:-3.6,sol:0,M:[0,1].map(i=>loc(vu.M[i])),VM:[0,1].map(()=>[0,0,0]),P:[0,1].map(i=>loc(vu.P[i])),VP:[0,1].map(()=>[0,0,0]),lx:b[0]}}
  const S29=fatal.S,debout=!!S29?.fend&&S29.u<S29.T.tombe;let reste=min(d,.05);do{const h=min(reste,1/120);reste-=h;m.w+=h;let g=7.4*sin(m.o+.05)*clamp(1.25-m.o*.12)+.35;if(debout){g=0;m.o=.03+.016*sin(m.w*2.3);m.v=.35}m.v+=g*h;if(!debout)m.o+=m.v*h;let choc=0
   if(m.o>TF){m.o=TF;if(m.v>.5){choc=m.v;m.v*=-.17;m.vy=min(1.05,choc*.24);if(!m.sol){m.sol=1e-5;fatal.S?.uneFois('sol',()=>fatal.auSol?.(fatal.S))}}else m.v=0}
   if(m.sol)m.sol+=h;m.vy-=9.8*h;m.y+=m.vy*h;if(m.y<0){m.y=0;if(m.vy<0)m.vy*=-.25}
   m.vf+=(-(m.sol?95:34)*m.f-(m.sol?9:4.2)*m.vf-.55*g+(choc?choc*.95/h:0))*h;m.f+=m.vf*h;const fm=.10;if(m.f>fm){m.f=fm;if(m.vf>0)m.vf*=-.42}if(m.f<-.62){m.f=-.62;m.vf=max(0,m.vf)}
   const s1=sin(m.o),c1=cos(m.o),kf=clamp(s1/sin(TF)),by=mix(D.d+.005,m.b0[1],clamp((c1-cos(TF))/(1-cos(TF))))+m.y,bz=mix(m.b0[2],.30,kf);m.B=[mix(m.lx,0,clamp(kf*2)),by,bz]
   const lie=(q,v,a,mx,mn)=>{let x=q[0]-a[0],y=q[1]-a[1],z=q[2]-a[2],l=hypot(x,y,z)||1e-4;if(l>mx||l<mn){const c=l>mx?mx:mn,k=c/l;q[0]=a[0]+x*k;q[1]=a[1]+y*k;q[2]=a[2]+z*k;x/=l;y/=l;z/=l;const n=(v[0]-a[3])*x+(v[1]-a[4])*y+(v[2]-a[5])*z;if(l>mx?n>0:n<0){v[0]-=n*x;v[1]-=n*y;v[2]-=n*z}}}
   const pose9=ease(clamp((m.sol-.16)/.45))
   for(const i of [0,1]){const s=cote9(i)
    {const q=m.M[i],v=m.VM[i],ax=s*.435,ay=.47,a=[m.B[0]+ax,m.B[1]+ay*c1,m.B[2]+ay*s1],av=m.a9?.[i]?a.map((x,c)=>(x-m.a9[i][c])/h):[0,0,0];(m.a9??=[])[i]=a.slice();const but=[s*1.0,.12,.52],raide9=60*pose9,fr=Math.exp(-h*(1.1+9*pose9+(debout?3.2:0)))
     v[1]-=9.8*h;v[0]+=s*(m.sol?2:debout?5.2:7.5)*h;for(let c=0;c<3;c++){v[c]+=(but[c]-q[c])*raide9*h;v[c]*=fr;q[c]+=v[c]*h}lie(q,v,[...a,...av],.655,mix(.56,.585,clamp(m.o)));if(q[1]<.12){q[1]=.12;if(v[1]<0)v[1]*=-.34;v[0]*=Math.exp(-h*8);v[2]*=Math.exp(-h*8)}}
    {const q=m.P[i],v=m.VP[i],a=[m.B[0]+s*.222,m.B[1]+.036*c1,m.B[2]+.036*s1],but=[s*.33,.151,-.36],tenu=!m.sol&&m.o<1.02;if(choc&&m.sol<2*h){v[1]+=2.15-i*.22;v[2]-=.35;v[0]+=s*.55}
     if(tenu){const k=1-Math.exp(-h*9*clamp(m.o*1.4));q[0]+=(but[0]-q[0])*k;q[2]+=(mix(q[2],but[2],.5)-q[2])*k;q[1]=max(.151,q[1]-h)}else{v[1]-=9.8*h;const k9=48*pose9,fr=Math.exp(-h*(.8+9*pose9));for(let c=0;c<3;c++){v[c]+=(but[c]-q[c])*k9*h*(c===1?.3:1);v[c]*=fr;q[c]+=v[c]*h}}
     lie(q,v,[...a,0,0,0],.71,.34);if(q[1]<.151){q[1]=.151;if(v[1]<0)v[1]*=-.28;v[0]*=Math.exp(-h*7);v[2]*=Math.exp(-h*7)}}}
  }while(reste>1e-6)
  const [bx,by,bz]=m.B,k=clamp(m.o/TF);ici(o.b,bx,by,bz);tourne(o.q,m.o,0,0);tourne(o.k,min(TF,m.o+.16*sin(PI*k)),0,0);o.h.set(sin(m.f/2),0,0,cos(m.f/2))
  for(const i of [0,1]){const s=cote9(i),M9=m.M[i],P9=m.P[i],leve=clamp((P9[1]-.151)/.25);ici(o.M[i],...M9);o.C[i].set(s*.34,-.42,.86).applyQuaternion(o.q);ici(o.P[i],...P9);vers(o.G[i],s*.5,1,mix(-1,-.2,k));tourne(o.F[i],mix(mix(0,.55,k),1.05,leve*k),-s*mix(.2,.55,k),0)}}
 const coucher=S=>{const p=S.q;if(S.couche||p.k!=='fall'||p.air||p.alt>.03)return;S.couche=max(S.u,1e-4);p.agonie={phase:'acharne',quoi:'acharne',pose:'fendu29',i:0,passe:.05,ne:t,t:0,res:0,graine:3,peur:0,patience:0,phi:0,cap:0,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0,L:[],bloc:0,pares:0,pareA:-9};Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,vy:0,done:true,whoosh:true,wobble:0,wobbleSpeed:0,sol:null,air:null})}
 const pose29=S=>S.q.agonie?.mou29
 const vif29=typeof sangvif==='object'?sangvif:null,axe29=(S,l,c=0)=>{const g=(S.Q?S.Q[1]*S.cote:0)+c;return [S.x+S.av[0]*l+S.dr[0]*g,S.z+S.av[2]*l+S.dr[2]*g]}
 F.auSol=S=>{const q=S.Q[0];S.sol0=S.u;secousse?.(.5);for(let i=0;i<34;i++){const h=i/34*tau+Math.random()*.2,v=1.1+1.5*Math.random(),[X,Z]=axe29(S,q+.75+cos(h)*.85,sin(h)*.5);poudre.jette(4,X,S.sol+.10,Z,(S.av[0]*cos(h)+S.dr[0]*sin(h))*v,.25+.7*Math.random(),(S.av[2]*cos(h)+S.dr[2]*sin(h))*v,.34+.22*Math.random(),.9+.6*Math.random(),0xdfe4ee,{w:.4,p:.25})}
  if(!vif29?.on||!gore)return;const h=atan2(S.av[0],S.av[2]),[X,Z]=axe29(S,q+.30);vif29.commencer(m9.makeRotationY(h).setPosition(X,S.sol,Z),{})
  for(let i=0;i<16;i++){const l=q+mix(.2,2.0,Math.random()),s=i%2?1:-1,[a,b]=axe29(S,l,s*.02),e=(.5+1.5*Math.random())*s,f=(Math.random()-.5)*.8;vif29.jeter([a,S.sol+.72,b],[S.dr[0]*e+S.av[0]*f,1.2+2.0*Math.random(),S.dr[2]*e+S.av[2]*f],.010+.014*Math.random()**2)}}
 F.pierre=S=>{const q=S.Q[0];{const [X,Z9]=axe29(S,q-.45);F.onde29?.(S,X,Z9,1.05,{fentes:0,balaie:0,gerbe:false});for(let i=0;i<40;i++){const h=i/40*tau+Math.random()*.15,v=3.2+2.6*Math.random();poudre.jette(4,X+sin(h)*.35,S.sol+.07,Z9+cos(h)*.35,sin(h)*v,.12+.35*Math.random(),cos(h)*v,.30+.26*Math.random(),1.2+.8*Math.random(),0xe3e6ee,{w:.45,p:.22})}}
  for(let i=0;i<46;i++){const l=q-.55+(Math.random()-.5)*2.0*Math.random()**.6,s=i%2?1:-1,[X,Z9]=axe29(S,l,s*.08),v=(.8+2.4*Math.random())*s,f=(Math.random()-.4)*1.2;poudre.jette(4,X,S.sol+.10,Z9,S.dr[0]*v+S.av[0]*f,.6+2.0*Math.random(),S.dr[2]*v+S.av[2]*f,.22+.34*Math.random(),1.1+1.0*Math.random(),i%3?0xd8d2cc:0xb7a898,{w:.45,p:.35})}}
 const m9=new T.Matrix4(),jaillir=(S,n,force)=>{const M9=S.moities;if(!vif29?.on||!M9)return;for(let i=0;i<n;i++){const k=i%2,Y=Math.random()<.35?mix(.62,.80,Math.random()):mix(.12,.50,Math.random());fendu.lieu(M9,k,mix(-.10,.18,Math.random()),Y,.02,v1);const s=k?1:-1,e=(.35+1.1*Math.random())*s*force,f=(Math.random()-.45)*1.1*force;vif29.jeter(v1.toArray(),[S.dr[0]*-e+S.av[0]*f,(1.5+1.9*Math.random())*force,S.dr[2]*-e+S.av[2]*f],.010+.020*Math.random()**2)}}
 const relier29=()=>{if(F.lie||typeof fendu!=='object')return;F.lie=true;fendu.bat=(M9,n)=>{const S=F.S;if(S?.moities===M9){S.pouls=S.u;jaillir(S,Math.round(20*Math.exp(-n*.22)),.95-.05*n)}};if(vif29){const f0=fendu.finir;fendu.finir=()=>{f0();vif29.finir()}}}
 const saigner=(S,d)=>{if(!vif29?.on||!gore)return;const u=S.u,M9=S.moities,T9=S.T
  if(u>(T9.trait??.12)&&u<(S.maniere?T9.fendu:T9.fendu*.93)&&!doux){S.perle=(S.perle||0)+d*95;const g=part(S),y0=mix(S.haut0||1.9,-.02,g);while(S.perle>1){S.perle-=1;const av9=Math.random()<.6,y=y0+.10*Math.random(),l=S.Q[0]+(av9?-.34:.30)-.05*Math.random();if(y<.55)continue;const [a,b]=axe29(S,l,(Math.random()-.5)*.03),e=(Math.random()-.5)*2.2,f=(av9?-1:1)*(.6+1.7*Math.random());vif29.jeter([a,S.sol+y,b],[S.dr[0]*e+S.av[0]*f,.3+1.9*Math.random(),S.dr[2]*e+S.av[2]*f],.006+.014*Math.random()**2)}}
  if(S.sol0&&vif29.actif){const o=M9?.ouvert||0,v=M9?.ouvre?u-T9.ouvre:0;vif29.couler([1,0].map(k=>{const s=k?1:-1;return [s*fendu.loin*o,-.02,s*fendu.cap[k]*o,s]}),v)}
  vif29.avancer(d)}
 const COURSE=[[0,0],[.10,.018],[.24,.075],[.44,.24],[.80,.62],[1.02,.86],[1.18,1]],AVANCE=.16,RECUL=.85
 const part=F.part=(S,u=S.u)=>u<=0?0:S.maniere?S.maniere.part(S,u):A.outils.piste(COURSE,u/S.T.fendu*1.18)[0],inverse=g=>.5-sin(Math.asin(clamp(1-2*g,-1,1))/3)
 const gesteV=S=>{const p=S.p;if(p.weapon==='hands'||!p.armed)return;if(S.maniere){S.maniere.geste(S);return}const u=S.u,T9=S.T,f=T9.fendu,g=S.Q?S.Q[1]*S.cote:.3,m=p.gaucher?-1:1,x=g*m,z=t9=>1+t9-f;S.film9??=A.outils.film([0,{w:0,b:[x,.02,-.56],a:[-.70,.10,.20],l:[0,-.40],c:{rx:.16,pz:.06,tx:-.02,bas:.13},s:[-.06,.32,.04,-.34]}],[1,{w:1}],[z(f+.32),{c:{rx:.15,bas:.14}}],
   [z(f+.72),{b:[mix(x,.40,.5),.20,-.40],a:[-.60,.10,-.02],c:{rx:-.02,pz:0,tx:.08,bas:.12},s:[-.05,.30,.05,-.10]}],[z(f+1.05),{b:[.46,.06,-.40],a:[-.58,.08,-.14],l:[-.10,-.34],c:{rx:-.20,pz:0,tx:.16,bas:.12},s:[-.05,.22,.05,-.16]}],[z(T9.fin-3.0),{c:{rx:-.19,tx:.15,bas:.115}}],
   [z(T9.fin-2.2),{b:[.44,.16,-.44],a:[-.56,.06,-.10],l:[-.15,.10],c:{rx:-.10,pz:0,tx:.10,bas:.04},s:[-.04,.10,.04,-.08]}],[z(T9.fin-1.86),{b:[.70,.10,-.18],l:[-1.05,-.34],c:{rx:0,ry:-.18,tx:.02,ty:.16,bas:.02},v:1}],[z(T9.fin-1.2),{b:[.62,.0,-.20],l:[-.62,-.42],c:{rx:.03,ry:-.05,tx:-.02,ty:.04,bas:0}}],[z(T9.fin+.2),{}])
  S.geste=A.outils.poser(p,S.film9,u<f?inverse(part(S)):z(u));if(p.gaucher&&S.geste){const q=S.geste,a9=q.a;q.a=[-q.b[0],q.b[1],q.b[2]];q.b=[-a9[0],a9[1],a9[2]];if(p.point)p.point[0]*=-1}}
 const Q0=new T.Quaternion(),Q1=new T.Quaternion(),M0=new T.Matrix4(),w9a=V(),w9b=V(),w9c=V()
 const tenirLame=S=>{if(S.maniere)return;const p=S.p,u=S.u,f=S.T.fendu;if(p.weapon==='hands'||!p.armed||!S.Q)return;const k=1-etape(f+.34,f+.86,u);if(k<=0)return;const o=p.sword,g=part(S);o.updateWorldMatrix(true,false);const e=o.matrixWorld.elements,h=[e[12],e[13],e[14]]
  if(!S.lame0){o.getWorldQuaternion(S.lame0=new T.Quaternion());const l=lireLame(S,p),d=(S.q.x-l[0])*S.av[0]+(S.q.z-l[2])*S.av[2],n=max(.2,l[3]*S.av[0]+l[5]*S.av[2]);S.haut0=l[1]+l[4]*d/n-S.sol}
  const y=S.sol+mix(S.haut0,-.02,g),cx=S.Qx[0]+S.av[0]*.10*g,cz=S.Qx[1]+S.av[2]*.10*g,D=w9a.set(cx-h[0],y-h[1],cz-h[2]).normalize();w9c.copy(D).negate();w9b.set(0,1,0).applyQuaternion(S.lame0);{const s=w9b.set(1,0,0).applyQuaternion(S.lame0).y>=0?1:-1;w9b.set(0,s,0).addScaledVector(D,-s*D.y).normalize()}
  M0.makeBasis(w9b,w9a.crossVectors(w9c,w9b).normalize(),w9c);Q1.setFromRotationMatrix(M0);if(g<.22)Q1.copy(Q0.copy(S.lame0).slerp(Q1,ease(g/.22)));o.getWorldQuaternion(Q0);if(k<1)Q1.copy(q2.copy(Q0).slerp(Q1,k));o.parent.getWorldQuaternion(q1);o.quaternion.copy(q1.invert()).multiply(Q1);o.updateMatrixWorld(true)}
 const pendre=S=>{const q=S.q,o=q.sword;if(S.sansFer29??=q.weapon==='hands'||!q.armed||!o?.visible||o.parent===world)return;const k=S.u<0?etape(.35,1.7,S.t):1-etape(S.T.tombe-.02,S.T.tombe+.62,S.u);if(k<=0)return
  o.updateWorldMatrix(true,false);const e=o.matrixWorld.elements,n=hypot(e[8],e[9],e[10])||1,L=longue(q),cote=((e[12]-q.x)*S.dr[0]+(e[14]-q.z)*S.dr[2])>=0?1:-1,B9=[-e[8]/n,-e[9]/n,-e[10]/n],av=-(B9[0]*S.av[0]+B9[2]*S.av[2]),cx=(B9[0]*S.dr[0]+B9[2]*S.dr[2])*cote,a0=atan2(cx,av),w=mix(a0<-1.4?a0+tau:a0,2.50,k),d0=Math.asin(clamp(B9[1],-1,1)),d1=-Math.asin(clamp((e[13]-S.sol-.035)/L,.02,.92)),y=mix(d0,d1,k),h=cos(y)
  w9a.set((-S.av[0]*cos(w)+S.dr[0]*sin(w)*cote)*h,sin(y),(-S.av[2]*cos(w)+S.dr[2]*sin(w)*cote)*h).normalize();w9c.copy(w9a).negate();w9b.set(0,1,0).addScaledVector(w9a,-w9a.y).normalize();M0.makeBasis(w9b,w9a.crossVectors(w9c,w9b).normalize(),w9c);Q1.setFromRotationMatrix(M0);o.getWorldQuaternion(Q0);if(k<.3)Q1.copy(q2.copy(Q0).slerp(Q1,ease(k/.3)));o.parent.getWorldQuaternion(q1);o.quaternion.copy(q1.invert()).multiply(Q1);o.updateMatrixWorld(true)}
 const glisserV=S=>{if(S.maniere){S.maniere.marche(S);return}const p=S.p,f=S.T.fendu,k=AVANCE*ease(clamp(part(S)*1.25))-(AVANCE+RECUL)*ease(clamp((S.u-f-.30)/.62)),e=k-(S.recule||0);if(abs(e)>1e-5&&abs(level(p.x+S.av[0]*e,p.z+S.av[2]*e)-S.sol)<.12){p.x+=S.av[0]*e;p.z+=S.av[2]*e;S.recule=k}
  {const w=ease(clamp((S.u-f-.30)/.62));S.ecart0??=(S.Qx[0]-p.x)*S.dr[0]+(S.Qx[1]-p.z)*S.dr[2];const c=S.ecart0*(w-(S.ecartv||0));S.ecartv=w;p.x+=S.dr[0]*c;p.z+=S.dr[2]*c}}
 const lacherV=S=>{const p=S.p;if(S.geste){p.pose=p.point=null;p.mise9=null}}
 {const a0=fight.acheve;fight.acheve=p=>{const S=F.S;if((S?.fend&&S.moities||S?.style)&&p===S.q){S.clos=true;return true}return !!a0?.(p)}}
 F.coupera=(p,q)=>typeof fendu==='object'&&fendu.on&&fendu.pret&&gore&&saignee.on&&F.libre()&&bot&&p.geste==='plongeant'&&!p.art&&blades.has(p.weapon)&&p.armed&&q.outfit!=='mannequin'&&!q.light?'haut':null
 F.contact=()=>{const S=F.S;if(!S||S.u>=0)return;S.u=0;S.tc=S.t;if(S.t>.05){taireSon(S.son);S.son=poserSon(S,coupDe(S))}S.trait=prolonger(S);S.biais=(S.p.second?-.10:.10);S.C=[S.q.x-S.av[0]*.25,S.q.floor+1.45,S.q.z-S.av[2]*.25];if(S.fend&&S.moities){fendre(S);S.maniere?.contact(S)}else if(S.style)S.style.contact(S);else{S.fend=S.maniere=null;S.T={...P,...F.sans};envoler(S)}{const o=S.fend&&typeof faille==='object'?axe29(S,0):null;S.faille=!!o&&faille.poser(o[0],S.sol,o[1],S.av,S.dr)}if(!S.faille&&!S.style)sillon.poser(S,S.trait);S.closing0=closing;S.bout=(()=>{const n=S.arc.at(-1)||lireLame(S,S.p);return [n[0]+n[3]*S.long,n[1]+n[4]*S.long,n[2]+n[5]*S.long]})()}
 F.finir=(vite=false)=>{const S=F.S;if(!S)return;F.S=null;if(typeof aisance==='object'&&aisance.presses)aisance.presses.length=0;if(typeof fumees==='object'&&fumees.leve)fumees.leve.value=0;noterImages(S);S.style?.fin?.(S);if(S.trait0)S.trait0[0].trail=S.trait0[1];lacherV(S);if(S.panache!==undefined)S.p.plume.visible=S.panache;agonie.on=S.agonie0;jeterCoques(S);if(S.moities)S.moities.cheveu=1;S.moities=null;net29(S,false);if(S.clos)closing=final9.duree;if(S.lent&&S.u>0&&!R.software)F.apres={p:camera.position.clone(),q:camera.quaternion.clone(),f:camera.fov,t:0,d:1.3};fond(1);if(vite)taireSon(S.son,.25);for(const m of [voute.m,eclairs.m,rais.m,taille.m])if(m)m.visible=false;arcs.vide();poudre.vide();document.body?.classList?.remove('scene','breve');for(const p of [S.p,S.q]){parade.souffler?.(p,0);p.cime9=null;p.oeil11=undefined}for(const w of fighters)if(w.rond11)w.rond11.visible=true;for(const m of S.anneaux||[])m.visible=true;tribunes.chut=0;signal('fatal',{acte:'fin',p:S.p,q:S.q})}
 F.passer=()=>{const S=F.S;if(!S||S.saut||S.t<.3)return;S.saut=1e-3;taireSon(S.son,.25);if(S.u<0){S.q.hp=min(S.q.hp,1);S.q.seen=S.p.act;S.q.guarding=false}}
  let doigt9=0;F.toucher=(n=performance.now())=>{const calme=n-doigt9;doigt9=n;if(F.S&&!wire&&F.S.t>2.4&&calme>1400)F.passer()}
 const allure=S=>{const t=S.t,T9=S.T;if(S.saut)return 1;if(S.differe&&S.u<0)return t<P.lache?.008:.03;if(S.u<0)return t<P.lache?S.c/S.tau*Math.exp(-t/S.tau)+S.v:S.lent?mix(S.v,S.bas/P.arrive*1.12,etape(P.lache,P.lache+.12,t)):.42;if(S.style)return S.style.allure(S);if(S.maniere)return S.maniere.allure(S);const u=S.u;return S.fend?mix(mix(mix(.05,.30,etape(T9.fendu-.06,T9.fendu+.03,u)),.85,etape(T9.fendu+.30,T9.fendu+1.0,u)),mix(.80,1,etape(T9.tombe+1.25,T9.tombe+1.9,u)),etape(T9.tombe-.05,T9.tombe+.35,u)):mix(mix(.05,.19,etape(.15,.9,u)),1,etape(T9.haut-.35,T9.haut+.35,u))}
 F.allure=allure;F.trainee=.42;F.poudre=poudre;F.metaux=[metal9,revers9]
 const pt=(S,l,c,y)=>[S.x+S.av[0]*l+S.dr[0]*c,S.sol+y,S.z+S.av[2]*l+S.dr[2]*c]
 const tete=p=>{p.head.updateWorldMatrix(true,false);return v3.setFromMatrixPosition(p.head.matrixWorld).toArray()}
 const vers29=S=>S.fend?-S.cote:S.cote,la=(S,p,s=vers29(S))=>{const H=tete(p),x=H[0]-S.x,z=H[2]-S.z;return [x*S.av[0]+z*S.av[2],(x*S.dr[0]+z*S.dr[2])*s,H[1]-S.sol]}
 const courbe=(K,t)=>{const n=K.length;if(t<=K[0][0])return K[0].slice(1);if(t>=K[n-1][0])return K[n-1].slice(1);let i=0;while(t>=K[i+1][0])i++;const a=K[i],b=K[i+1],z=K[max(0,i-1)],e=K[min(n-1,i+2)],h=b[0]-a[0],u=(t-a[0])/h,u2=u*u,u3=u2*u,O9=[];const c0=K.net!==false&&i&&a[0]-z[0]<.045,c1=K.net!==false&&i+2<n&&e[0]-b[0]<.045
  for(let k=1;k<a.length;k++){const ma=c0?b[k]-a[k]:i?(b[k]-z[k])/(b[0]-z[0])*h:0,mb=c1?b[k]-a[k]:i+2<n?(e[k]-a[k])/(e[0]-a[0])*h:0;O9.push((2*u3-3*u2+1)*a[k]+(u3-2*u2+u)*ma+(3*u2-2*u3)*b[k]+(u3-u2)*mb)}return O9}
 const autour=(w,D,y,c=0)=>[c+cos(w)*D,sin(w)*D,y]
 F.profil=[[-1.30,2.90,1.34,-.66,0,1.64,42,0,0],[-1.26,2.62,1.42,-.55,0,1.62,38,0,0]]
 F.ciels=[()=>voute.m]
 F.vue=S=>{const t=S.t,u=S.u,L=S.L,s=S.style?1:vers29(S),T9=S.T,sortir=(q,o={})=>{const f=clamp(q[8]);return {p:pt(S,q[0],q[1]*s,q[2]),c:pt(S,q[3],q[4]*s,q[5]),f:q[6],r:q[7]*s,flou:f*.85,...o}}
  if(S.style)return S.style.vue(S,{la,courbe,autour,sortir,pt,haut9,D:(w,f)=>w/(2*Math.tan(f*PI/360)*max(camera.aspect,.35))})
  if(u<0){const [l,c,y]=la(S,S.p),[m,e,h]=la(S,S.q),K=[
    [.42,...autour(2.42,3.0,.92,.12),.50,.05,1.45,54,.0,0],[.92,...(S.fend?autour(1.66,2.8,.50,.12):autour(1.52,2.62,.42,.12)),.36,.05,1.66,52,.055,0],
    ...(S.fend?[[T9.moi,l+1.50,c+1.80,y-.08,l,c+.02,y+.02,27,-.03,1],[T9.moi+.50,l+1.26,c+1.68,y-.02,l,c+.03,y+.04,24,-.02,1],[T9.lui,m-1.70,e+1.82,h-.08,m,e,h+.02,27,.03,1],[T9.lache-.10,m-1.42,e+1.74,h-.12,m,e,h+.01,24.5,.02,1],...F.profil.map((o,i)=>[T9.lache+(i?T9.arrive:.30),m+o[0],e+o[1],o[2],m+o[3],e+o[4],o[5],o[6],o[7],o[8]])]:
    [[T9.moi,l+1.66,c+1.12,y-.10,l,c+.02,y+.06,37,-.04,1],[T9.moi+.62,l+1.36,c+.82,y+.0,l,c+.05,y+.08,31.5,-.02,1],
    [T9.lui,m-2.20,e+1.02,h-.12,m,e,h+.04,36,.05,1],[T9.lache-.04,m-1.62,e+.90,h-.21,m,e+.03,h+.02,31.5,.03,1],[T9.lache+.07,m-1.02,e+.86,h-.28,m,e+.04,h+.10,45,.02,1],[T9.lache+.30,m-.94,e+.86,h-.28,m,e+.04,h+.10,47,.02,1]])]
   S.vue0=courbe(K,t);return sortir(S.vue0,{serre:1,k:etape(0,.62,t),de:t<.7,net:t>T9.moi-.42&&(!S.fend||t<T9.lache+.10)?(w9=>({x:w9.x,z:w9.z,y:S.sol,r:1.5}))(t<(T9.moi+.62+T9.lui)/2?S.p:S.q):null})}
  const h=haut9(),D=(w,f)=>w/(2*Math.tan(f*PI/360)*max(camera.aspect,.35)),R9=(w,d,y)=>[L*.55+cos(w)*d,-sin(w)*d,y]
  if(S.fend){const [q,g]=S.Q||[L,0],G=g*S.cote*s,m=q+.60,PI8=62*PI/180,H9=(w,f)=>w/(2*Math.tan(f*PI/360)),oeil=(w,l)=>{const d=max(H9(w*sin(PI8),38),D(l,38));return [d*cos(PI8),d*sin(PI8)]},[a1,b1]=oeil(3.55,3.4),[a2,b2]=oeil(3.05,3.1),V9=T9.tombe,O8=T9.ouvre,pr2=max(1.50,min(D(1.22,45),q-.45)),F1=T9.fendu,
     PR=max(1,D(1.55,42)/1.86),P0=[q+1.0-.72*PR,G,.15+1.80*PR],P1=[q+1.0-.66*PR,G,.15+1.66*PR],
     grue=[0,.17,.33,.5,.67,.83,1].map(x=>{if(S.maniere?.grue)return S.maniere.grue(x,{S,q,G,PR,D,O8});const b=ease(clamp(x*1.35)),w=PI-ease(clamp((x-.06)/.94))*2.78,el=mix(atan2(1.66,.66),.20,b),R1=mix(1.786*PR,max(3.75,D(1.9,42)),ease(x)),M=[mix(q+1.0,q-.60,ease(x)),mix(G,G*.6,ease(x)),mix(.15,.82,b)];return [O8+3.65+x*2.90,M[0]+R1*cos(el)*cos(w),M[1]+R1*cos(el)*sin(w),M[2]+R1*sin(el),...M,mix(41,40,x),0,0]}),
     chute=[
     [V9-.42,q-pr2,G,1.66,q,G,1.60,45,0,0],[V9+.02,q-pr2*.98,G,1.68,q,G,1.60,46,0,0],
     [V9+.55,q-pr2*1.45,G,2.35,q+.06,G,1.18,50,0,0],[V9+.95,m-a1*1.03,G,b1*.80,q+.30,G,.60,46,0,0],[V9+1.32,m-a1*1.02,G,b1*.97,m-.06,G,.16,40,0,0],
     [O8-.30,m-a1,G,b1,m,G,.08,38,0,0],[O8+.80,m-a1,G,b1,m,G,.08,38,0,0],[O8+2.55,...P0,q+1.0,G,.15,42,0,0],[O8+3.60,...P1,q+1.0,G,.15,41,0,0],...grue,[T9.fin,...grue[6].slice(1)]],
     propre=S.maniere?S.maniere.vue(S,{q,G,D,pr2,chute,courbe,s}):null,
     A1=(o=>[q+o[0],G+o[1],o[2],q+o[3],G+o[4],o[5],o[6],o[7],o[8]])(F.profil[1]),K=[
     [0,...A1],[F1*.18,A1[0]+.02,A1[1]-.08,1.44,q-.48,G,1.62,38,0,0],[F1*.46,q-1.16,G+1.62,1.64,q-.20,G,1.66,40,0,0],[F1*.64,q-1.13,G+1.16,1.72,q-.12,G,1.64,41,0,0],
     [F1*.86,q-1.24,G+1.78,1.06,q-.36,G,.92,55,0,0],[F1,q-1.30,G+1.90,.86,q-.42,G,.74,58,0,0],[F1+.40,q-1.34,G+1.76,.94,q-.34,G,.86,57,0,0],
     [F1+.80,q-1.56,G+.86,1.36,q-.08,G,1.32,50,0,0],[F1+1.20,q-pr2*1.12,G,1.58,q,G,1.56,46,0,0],
     ...chute];if(propre)return sortir(propre,{serre:1-etape(V9+.2,V9+1.2,u),dessus:1,biais:0,...(propre.net?{net:propre.net}:{})});const V=courbe(K,u);
    {const w=1-ease(clamp(u/.30));if(w>0&&S.vue0)for(let i=0;i<8;i++)V[i]+=(S.vue0[i]-A1[i])*w}
    return sortir(V,{serre:1-etape(V9+.2,V9+1.2,u),dessus:1,biais:0})}
  {const loin=mix(6.1,8.2,h),K=[[0,...R9(.42,3.35,.42),L*.42,0,1.62,64,-.09,0],[.70,...R9(1.02,3.30,.66),L*.62,0,1.62,57,-.05,0],[1.35,...R9(1.95,3.30,1.35),L*.95,.05,1.80,53,0,0],[2.0,...R9(2.62,3.35,2.5),L*1.1,.05,1.5,50,.03,0],[2.75,L*.55,-.85,5.0,L*1.12+.2,0,.5,48,0,0],[3.4,L*1.05+.35,-.20,loin,L*1.05+.4,0,0,46,0,0],[T9.rend,L*1.05+.35,0,loin*1.10,L*1.05+.4,0,0,45,0,0]]
   return sortir(courbe(K,u),{vers:etape(T9.rend-.05,T9.fin,u),dessus:1,biais:.52})}
 }
 F.ombre=.70
 const contre=S=>{const c=camera.position,x=S.x+S.av[0]*S.L*.5-c.x,z=S.z+S.av[2]*S.L*.5-c.z,m=hypot(x,z)||1,w=(S.u<0?mix(1.95,.62,etape(P.moi-.5,P.moi,S.t)):.62)*S.cote,a=x/m,b=z/m;return [(a*cos(w)-b*sin(w))*24,27,(a*sin(w)+b*cos(w))*24]}
 const eclat=S=>{const u=S.u;let e=0;if(u>=0)for(const [x,f,d] of doux?[[0,.4,.25]]:S.fend?[[.0,1,.18],[.42,.40,.11],[.95,.22,.16]]:[[.0,1,.18],[.42,.50,.11],[.95,.34,.16],[1.7,.16,.2]]){const v=(x?pulse(u,x,.004,d):Math.exp(-max(0,u-.13)/d*1.6))*f;if(v>e)e=v}return e}
 F.lumiere=S=>{const t=S.t,u=S.u,G=S.feu9,s0=sin(S.h),c0=cos(S.h),T9=S.T,J=T9.jour,f9=S.lent,n=(f9?F.ombre*etape(0,1.1,t):etape(0,.55,t))*(u<0?1:1-(f9?etape(J,J+2.2,u):etape(J-.05,J+1.05,u)))*(S.saut?1-ease(S.saut/.28):1),av=S.av,dr=S.dr,s=S.cote,e=f9?0:eclat(S)
  const clair=u<0?0:etape(J,J+(f9?2.2:1.0),u),veille=u<0?etape(.15,.8,t):0,tip=S.bout||S.lame||[S.x,S.sol+2,S.z],U=voute.u
  U.uBouche.value=mix(-.05,1,etape(-.10,.62,t));U.uOuvre.value=clair*1.1;U.uCharge.value=.30*n+.5*veille;U.uAge.value=6+t*1.3;U.uEclair.value[0].set(S.axe9[0]*0+9,-6,.012,.5*pulse(t,.75,.05,.14)*(doux?.4:1));U.uEclair.value[1].set(0,0,.0052,e*1.9);if(voute.m)voute.m.visible=n>.004||clair<.98&&u>=0
  const g1=u<0?etape(P.moi-.42,P.moi-.02,t)*(1-etape(P.moi+.66,P.lui-.12,t)):0,g2=u<0?etape(P.lui-.26,P.lui+.05,t):0,g=max(g1,g2)
  Object.assign(G,{hemi:mix(1,mix(u>=0?.70:.54,.30,g),n)+e*.75,soleil:mix(1,.10,n)+e*2.4+mix(1.25,1.1,g)*veille*(u<0?1:0)+(u>=0?1.25*n*etape(.05,.6,u):0)+1.1*clair*(1-clair)*2,froid:mix(1,.55,n)+e*2.0+.35*veille,teinte:.90*n,teinteS:e>.04?1:max(n,.0),soleilC:0xcfe2ff,cielC:0x7f95d8,solC:0x4c4a66,ciel:.95*n,nuit:.55*n,expo:(1-.10*n+(u>=0?.12*n:0))*(1+.25*e),reflet:mix(1,u>=0?.80:.55,n)+e*1.4,
   de:n>.1?contre(S):null,froidDe:e>.04?[-s0*3+c0*9,9,-c0*3-s0*9]:null})
  if(f9)Object.assign(G,{hemi:mix(1,.80,n),soleil:mix(1,.50,n),froid:mix(1,.95,n),teinte:.62*n,teinteS:.62*n,nuit:.42*n,expo:1-.04*n,reflet:mix(1,.80,n),de:null,froidDe:null})
  const vac=.75+.25*sin(t*61)*sin(t*37),L=[[tip[0],tip[1],tip[2],0x86b6ff,(e*24*(u<0?1:S.style?.lampe??1)+(u<0?5.5*veille*vac:4*Math.exp(-u*1.6)))*n,8]]
  if(g1>.01&&g1>=g2){const H=tete(S.p),k=clamp((t-P.moi+.3)/(P.lui-P.moi));L.push([H[0]+av[0]*.9+dr[0]*mix(-1.4,1.5,k),H[1]+.5,H[2]+av[2]*.9+dr[2]*mix(-1.4,1.5,k),0xbfd8ff,5.2*g1,4])}
  else if(g2>.01){const H=tete(S.q),k=clamp((t-P.lui)/(P.lache-P.lui));L.push([H[0]-av[0]*.95+dr[0]*mix(1.3,-.2,k)*s,H[1]+mix(1.2,.5,k),H[2]-av[2]*.95+dr[2]*mix(1.3,-.2,k)*s,0xcfe4ff,mix(1.5,11,k*k)*g2,4.5])}
  else if(u>=0&&!S.style){const o=S.fend?etape(T9.ouvre-.2,T9.ouvre+.9,u):0,w=S.fend?etape(1.1,1.7,u):0;L.push([S.C[0]+av[0]*mix(mix(-.5,.9,w),.75,o),S.C[1]+mix(.2+.5*w,1.35,o),S.C[2]+av[2]*mix(mix(-.5,.9,w),.75,o),u<.14?0xffffff:o>.5?0xffe9d6:0x8fb8ff,(e*20+9*Math.exp(-u*1.5)*(1-w))*n+o*4.2*mix(1,.6,clair),8])}
  if(S.fend&&u>0&&vif29){const q=shadowSun?.position,c=shadowSun?.target?.position;if(q)vif29.soleil.value.set(q.x-(c?.x||0),q.y-(c?.y||0),q.z-(c?.z||0)).normalize()}
  if(f9){const k=u<0?.16:.22;for(const l of L)l[4]*=k}
  S.maniere?.lumiere?.(S,G,L);G.lampes=L;return G}
 if(typeof saisons12==='object'){const avant=saisons12.appliquer;saisons12.appliquer=()=>{avant();const S=F.S;if(S&&S.u>0)F.deneige=true;if(F.deneige)airs.uEtat12.value.y=0};listeners.push(name=>{if(name==='round'||name==='town')F.deneige=false})}
 const B=typeof bande18==='object'?bande18:null,COUP9=3.45
 if(B){B.fiches.final=B.fiches.tetenue=[COUP9,18.1,1.24];const v0=B.aVenir;B.aVenir=()=>{const L=v0();if(F.on&&bot&&F.libre()&&!roam?.active&&!L.includes('final'))for(const q of F.moi&&b.armed&&blades.has(b.weapon)?[b,a]:[b])for(const n of casque29(q)?['final']:B.vives.tetenue?['tetenue']:['tetenue','final'])if(!L.includes(n))L.push(n);return L}}
 const entendu=audioOn;audioOn=()=>!F.S?.muet&&entendu()
 const casque29=p=>p?.outfit==='armure'&&p.head.visible&&!p.nue9;const sienne=S=>S.style||(S.maniere&&B?.vives[S.maniere.son]?S.maniere:null),coupDe=S=>{const o=sienne(S);return o&&B?.vives[o.son]?o.coup:COUP9};const poserSon=(S,de,fondu=0)=>{const o9=sienne(S),v=o9?B?.vives[o9.son]:casque29(S.q)?B?.vives.final:B?.vives.tetenue||B?.vives.final;if(!v||!entendu())return null;try{const q=sound.createBufferSource(),g=sound.createGain(),i=sound.currentTime+.008,k=(B.volume||.66)/1.55*1.25;q.buffer=v.b;g.gain.setValueAtTime(fondu?.0001:k,i);if(fondu)g.gain.linearRampToValueAtTime(k,i+fondu);q.connect(g);g.connect(master);q.start(i,v.de+de);q.onended=()=>{try{g.disconnect()}catch{}};return {q,g}}catch{return null}}
 const taireSon=(o,d=.012)=>{if(!o)return;try{const n=sound.currentTime,v=o.g.gain.value;o.g.gain.cancelScheduledValues?.(n);o.g.gain.setValueAtTime(v,n);o.g.gain.linearRampToValueAtTime(.0001,n+d);o.q.stop(n+d+.02)}catch{}}
 const fond=k=>{if(typeof rumeur!=='object'||(rumeur.fond??1)===k)return;rumeur.fond=k;try{rumeur.respirer?.(0)}catch{}}
 const porter=S=>{S.q.guarding=false;if(wire&&S.q===b)F.tombe?.(S);else impact(S.q,S.p.dir,weaponStats[S.p.weapon].force,false,'hit');S.p.done=true}
 const jouer=(S,d,pas)=>{
  S.t+=d;if(S.u>=0)S.u+=d;if(S.saut&&(S.saut+=d)>.30){const du=S.differe&&S.u<0;F.finir(true);if(du&&S.q.hp>0){const m=F.moi;F.moi=false;try{porter(S)}finally{F.moi=m}}pas(d);return}lens.tempo=1;hitStop=0;const v=allure(S),W=[S.p,S.q],ds=d*v;{const k=Math.exp(-d*7);for(const p of W)if(p.flash>0)p.flash=p.flash*k<.02?0:p.flash*k}
  O.rythme=max(.12,v);O.temps+=d*O.rythme;uT.value+=d*O.rythme
  if(S.fend&&!S.moities&&S.u<0&&S.t>.25){S.taille??=fendu.batir(S.q);for(const de=performance.now(),ms=S.t<P.lache?2.5:S.t<P.lache+.45?6:1e3;;){const o=S.taille.next();if(o.done){S.moities=o.value;if(typeof aisance==='object')aisance.envoyer?.(...(o.value?.G||[]));break}if(performance.now()-de>ms)break}}else if(S.fend&&S.moities&&S.coques===undefined&&S.u<0){S.coq9??=coquer(S);for(const de=performance.now(),ms=S.t<P.lache+.45?3:1e3;;){const o=S.coq9.next();if(o.done){S.coques=o.value;if(typeof aisance==='object')aisance.envoyer?.(...(Array.isArray(o.value)?o.value:o.value?.G||[]));break}if(performance.now()-de>ms)break}}
  if(S.fend&&S.u<0&&S.t>.5){const q=S.q,k=1-Math.exp(-d*5),l=lireLame(S,S.p),c=clamp((l[0]-q.x)*S.dr[0]+(l[2]-q.z)*S.dr[2],-.22,.22)*k*etape(1.2,2.4,S.t);q.x+=S.dr[0]*c*.5;q.z+=S.dr[2]*c*.5;S.p.x-=S.dr[0]*c*.5;S.p.z-=S.dr[2]*c*.5;q.h+=angleDiff(S.h+PI,q.h)*k
   {const p=S.p,m=(q.x-p.x)*S.av[0]+(q.z-p.z)*S.av[2],e=(min(2.42,1.04+S.long)-m)*(1-Math.exp(-d*4.5))*etape(.5,1.0,S.t);if(e>0&&abs(level(p.x-S.av[0]*e,p.z-S.av[2]*e)-S.sol)<.06){p.x-=S.av[0]*e;p.z-=S.av[2]*e}}}
  
  if(S.style){const p=S.p,q=S.q;if(S.u<0){const k=1-Math.exp(-d*5);q.h+=angleDiff(S.h+PI,q.h)*k;const m=(q.x-p.x)*S.av[0]+(q.z-p.z)*S.av[2],e=((S.style.pres||1.22)-m)*(1-Math.exp(-d*4.5))*etape(.5,1.0,S.t);if(abs(e)>1e-5&&abs(level(p.x-S.av[0]*e,p.z-S.av[2]*e)-S.sol)<.06){p.x-=S.av[0]*e;p.z-=S.av[2]*e}const c=((q.x-p.x)*S.dr[0]+(q.z-p.z)*S.dr[2])*k*etape(1.2,2.4,S.t);p.x+=S.dr[0]*c;p.z+=S.dr[2]*c}S.style.geste(S);S.style.avant(S,ds)}
  if(S.u<0){const q=S.q;q.wait=99;agonie.on=false;q.guarding=false;q.guardUntil=0;q.block*=Math.exp(-d*9);if(S.t>P.lache-.02&&S.q.hp>1)S.q.hp=1}
  {const u=S.u,f=u<0?.10+.10*sin(S.t*5):.16+.95*Math.exp(-u*1.5);for(const p of W){parade.souffler?.(p,f*(p===S.q?.8:1),p===S.p?-1:1);p.cime9=[(u<0?.05:.42*Math.exp(-u*1.7)*cos(u*9))*(p===S.q?-1:1),.06*sin(S.t*6)]}
   if(S.p.lids)S.p.oeil11=u<0?mix(1,1.35,etape(P.moi-.3,P.moi+.3,S.t)):1.1;if(S.q.lids)S.q.oeil11=u<0?mix(1,1.95,etape(P.lui-.1,P.lui+.25,S.t)):.3}
  if(S.u>=0&&S.fend){gesteV(S);glisserV(S)}else if(S.fend&&S.t>.25&&S.p.weapon!=='hands'){const w=etape(.25,1.0,S.t);S.p.pose=(A9,B9)=>{const o=S.p.gaucher?B9:A9;o.lerp(v1.set(S.p.gaucher?.70:-.70,.10,.20),w)}}
  if(ds>0){const n=S.u<0&&S.t>=P.lache?2:1;S.muet=!!S.son&&S.u<S.T.haut;try{for(let i=0;i<n;i++){sansMains(pas,ds/n);if(S.u<0)suivre(S)}}finally{S.muet=false}}
  if(S.fend)pendre(S);else if(S.style&&S.u>=0)S.style.pas(S,d,ds)
  F.onde29?.avancer(S,ds)
  if(S.u>=0&&S.fend&&fendu.S){const q=S.q;q.h=S.h+PI;q.x=S.Qx[0];q.z=S.Qx[1];coucher(S);tenirLame(S);S.maniere?.pas(S,d);porterCoques(S);if(typeof dents29==='object'){if(S.moities.sol9&&S.u>S.T.ouvre+.10)S.uneFois('dents',()=>dents29.jaillir([0,1].map(k=>fendu.lieu(S.moities,k,.36,.80,.04,V())),S.moities.sol9));dents29.avancer(ds)}if(S.coques&&S.moities)S.moities.cheveu=S.coques.libre?mix(.05,1,ease(clamp((S.u-S.nu29-.10)/.36))):0;fendu.avancer(d,{u:S.u,tOuvre:S.T.ouvre,tTombe:S.T.tombe,couche:!!S.couche&&S.u>=S.T.ouvre-.02,lent:.80,trait:part(S),des:S.maniere?.T.trait||0});saigner(S,ds)}
  if(S.u>=0){for(const p of [S.p,S.q])p.flash=(p.flash||0)*Math.exp(-d*13)
   const k=S.lent?0:1.35*Math.exp(-S.u*3.4)*d;if(k&&level(S.q.x+S.av[0]*.5,S.q.z+S.av[2]*.5)<S.q.floor+.3)move(S.q,S.h,k);if(S.faille){const T9=S.T,k=ease(clamp((S.u-T9.fendu+.035)/.42));if(k>0&&S.ouvre29!==1){faille.ouvrir(k);S.ouvre29=k}if(S.sol0)S.uneFois('pese',()=>faille.peser(S.Q[0]-.62,S.Q[0]+1.42));{const p=shadowSun?.position,c=shadowSun?.target?.position;if(p)faille.soleil(p.x-(c?.x||0),p.y-(c?.y||0),p.z-(c?.z||0));if(typeof cratere29==='object')cratere29.soleil?.(p.x-(c?.x||0),p.y-(c?.y||0),p.z-(c?.z||0))}const v=S.u-T9.ouvre-.3;if(v>0&&gore)faille.sang(ease(clamp(v/1.6)),S.Q[0]+.45,mix(.3,1.75,ease(clamp(v/2.4))));faille.avancer(ds)}
   {const f9=S.fend?S.T.fendu-.05:.015;sillon.u.uFront.value=etape(f9,f9+(S.fend?.34:.085),S.u);sillon.u.uChaud.value=S.u<f9?0:(S.fend?.5:1.25)*Math.exp(-(S.u-f9)*1.6)}}
  if(S.u<0){const l=lireLame(S,S.p);S.lame=[l[0]+l[3]*S.long,l[1]+l[4]*S.long,l[2]+l[5]*S.long];if(S.t>(S.differe?3.42:P.lache+(S.lent?P.arrive+.30:.30))&&S.q.hp>0)porter(S);if(S.t>4.3&&S.u<0){F.finir(true);return}}
  if(S.closing0)closing=S.closing0
  const u=S.u;if(u>=-1&&taille.m&&S.fend){if(u>=0&&u<(S.maniere?.5:S.T.fendu+.04))suivre(S);const L=S.arc.slice(-16),k=L.length>3?1:0;taille.u.uQueue.value=1;taille.u.uForce.value=k*F.trainee*(u<0?etape(P.lache+.05,P.lache+.4,S.t):S.maniere?S.maniere.trace(S):1-etape(0,.35,u))*(S.saut?1-ease(S.saut/.28):1);taille.u.uUsure.value=u<0?0:.55*etape(S.T.fendu,S.T.fendu+.5,u);taille.u.uFront.value=1;if(k)taille.poser(L,.42*etape(-.05,.35,u<0?-1:u),.62,[0,0,0])}
  else if(S.style){if(taille.m)taille.m.visible=false}
  else if(u>=0&&taille.m){taille.u.uQueue.value=0;const g=1-Math.exp(-u*3.6),k=S.trait?.length?1:0;taille.u.uForce.value=k*1.15*(1-etape(1.15,1.95,u))*(S.saut?1-ease(S.saut/.28):1);taille.u.uUsure.value=etape(.40,1.85,u);taille.u.uFront.value=1;if(k)taille.poser(S.trait,.10+.80*g+.12*u,.36+.36*g,[S.av[0]*.70*g,.05*g,S.av[2]*.70*g])}
  const m=eclairs.m;if(m){const e=S.lent?0:eclat(S),k=u<.38?0:u<.90?1:2,on=u>=0&&e>.03;m.visible=on;if(on){m.position.set(...S.bout);m.geometry.setDrawRange(...eclairs.morceaux[k]);m.material.uniforms.uForce.value=min(1.6,e*1.8);m.material.uniforms.uFront.value=-1}}
  S.arc9=(S.arc9||0)-d;if(S.arc9<=0){S.arc9=doux?.12:.048;arcs.vide();const k=u<0?.35+.65*etape(.05,P.lui,S.t):.9*Math.exp(-u*2.4);if(k>.08&&S.p.weapon!=='hands'&&!S.style&&!S.maniere){const l=lireLame(S,S.p),b=x=>[l[0]+l[3]*S.long*x,l[1]+l[4]*S.long*x,l[2]+l[5]*S.long*x],o=()=>(Math.random()-.5)*.10
   for(let i=0;i<(u<0?3:5);i++){const s1=Math.random()*.7,s2=min(1.02,s1+.18+Math.random()*.3),A9=b(s1),B9=b(s2);arcs.tirer([A9[0]+o(),A9[1]+o(),A9[2]+o()],[B9[0]+o(),B9[1]+o(),B9[2]+o()],{large:.045,force:.7*k,ecart:.17})}
   const T9=b(1);for(let i=0;i<2;i++){const h=Math.random()*tau,m=.18+.32*Math.random()*k;arcs.fendre([T9,[T9[0]+sin(h)*m,T9[1]+(Math.random()-.2)*m,T9[2]+cos(h)*m]],(q,z)=>z.set(q[0],q[1],q[2]),{large:.034,force:.75*k,ecart:.18,fin:.1,lon:.45,niveaux:3,fourches:1})}if(arcs.m)arcs.m.material.uniforms.uForce.value=1}}
  if(u>=0&&!S.style){if(!S.fend||u>=S.T.fendu-.03)S.uneFois('choc',()=>{if(S.maniere?.pierre)S.maniere.pierre(S);else if(S.fend)F.pierre?.(S);else onde(S.q.x,S.q.z,3.4,.8);secousse?.(S.fend?.85:0);for(let i=0;i<16;i++){const h=i/16*tau+Math.random()*.3,v=1.6+1.8*Math.random();poudre.jette(4,S.q.x+sin(h)*.5,S.sol+.16,S.q.z+cos(h)*.5,sin(h)*v,.15+.4*Math.random(),cos(h)*v,.42+.30*Math.random(),1.0+.7*Math.random(),0xb9c0cf,{w:.42,p:.25})}clameur?.(.4)})
   if(u>S.T.foule)S.uneFois('foule',()=>{cheer(2);clameur?.(1.6)})}
  if(u>S.T.foule-.05)fond(1);else if(u>=0)fond(.12)
  tribunes.chut=u<0?etape(.05,.3,S.t):u<S.T.foule-.05?1:0
  jourGrains(.3,.7);poudre.avance?.();slowUntil=0;lens.tempo=1;hitStop=0;if(u>=S.T.fin)F.finir()}
 const peindre=(S,image)=>{
  suivreImages(S)
  const rend=R.render,foule0=animateCrowd;R.render=(w,c)=>{if(c!==camera)rend.call(R,w,c)};animateCrowd=()=>{};try{image()}finally{R.render=rend;animateCrowd=foule0}
  const jeu={p:camera.position.toArray(),q:camera.quaternion.clone(),f:camera.fov},o=F.vue(S),k=1+.30*haut9();if(!S.jeu0)S.jeu0=jeu
  {const g=level(o.p[0],o.p[2])+.16;if(o.p[1]<g)o.p[1]=g}camera.position.set(...o.p);if(o.dessus){const e9=atan2(o.p[1]-o.c[1],hypot(o.p[0]-o.c[0],o.p[2]-o.c[2])),k9=etape(1.18,1.50,e9),h9=-(o.biais||0)*(1-haut9())*S.cote+(o.tourne||0)*haut9();camera.up.set((S.av[0]*cos(h9)*o.dessus+S.dr[0]*sin(h9))*k9,1-k9,(S.av[2]*cos(h9)*o.dessus+S.dr[2]*sin(h9))*k9).normalize()}camera.lookAt(...o.c);camera.up.set(0,1,0);if(o.r)camera.rotateZ(o.r);const f9=min(86,mix(o.f*k,2*Math.atan(Math.tan(o.f*PI/360)*max(1,.95/camera.aspect)**.8)*180/PI,o.serre||0));camera.fov=f9
  if(o.de){const a=S.jeu0,w=o.k;q1.copy(camera.quaternion);camera.position.lerpVectors(v1.set(...a.p),v2.set(...o.p),w);camera.quaternion.copy(a.q).slerp(q1,w);camera.fov=mix(a.f,f9,w)}
  {const w=max(o.vers||0,S.saut?ease(S.saut/.28):0);if(w>0){camera.position.lerp(v1.set(...jeu.p),w);camera.quaternion.slerp(jeu.q,w);camera.fov=mix(camera.fov,jeu.f,w)}}
  if(S.fend&&S.p.plume){S.panache??=S.p.plume.visible;S.p.plume.visible=S.panache&&(S.u<0||S.u>1.5||!!S.maniere)}
  camera.updateProjectionMatrix();camera.updateMatrixWorld();for(const L of [strays,plinths])for(const q of L)for(const m of q.root.children)if(m!==q.blade&&m.visible){m.visible=false;(S.anneaux??=[]).push(m)}
  for(const w of walls)w.visible=true
  peindre27(()=>{const cercles=typeof terrasses==='object'&&terrasses.cercles,vus=cercles?.visible;if(cercles)cercles.visible=false
  const en=A.en,suj=parade.sujet;A.en={p:S.p,feu9:F.lumiere(S),x:S.x,z:S.z,h:S.h,sol:S.sol,E:{},image9:()=>{if(arcs.n){camera.updateMatrixWorld();arcs.montrer()}}};const flou0=parade.flou;parade.sujet=F.flou&&o.net?o.net:null;parade.flou=o.flou??.8;const rendre=R.render;if(parade.sujet&&voute.m)R.render=(w,c)=>{const L=w===world&&!R.getRenderTarget()?F.ciels.map(f=>f()).filter(m=>m?.visible):[];for(const m of L)m.visible=false;try{rendre.call(R,w,c)}finally{for(const m of L)m.visible=true}};try{A.peindre(1,1)}finally{R.render=rendre;A.en=en;parade.sujet=suj;parade.flou=flou0;if(cercles)cercles.visible=vus}})}
 const premier=(p,q,L)=>{const g=p.geste?gestes[p.geste]:null;for(let u=max(p.u,g?g.at[0]-.016:.26);u<.72;u+=.008)if(fight.touche(p,q,u,L))return u;return 0}
 F.menace=()=>{
  const p=a,q=b;if(!F.on||F.S||!bot||wire||stage||closing>0||ended||paused||melee.actif||fight.melee||typeof school!=='undefined'&&school||p.k!=='hit'||p.done||p.light||!q.hp||q.souffles>0||q.hors||q.absent||p.air||q.air||q.sous||p.sous||/^(fall|lutte|held|hold|croise)$/.test(q.k)||q.guarding&&cos(q.h-angle(p,q))<-.1||evading(q)||q.k==='evade'||abs(p.floor-q.floor)>.4||p.held)return
  if(!F.ancien&&!F.coupera?.(p,q)&&!F.styles.some(x=>x.convient(p,q)))return
  const v=fight.lent?.(p)??1,g=p.geste?gestes[p.geste]:null,vite=((g?g.at[0]-.016:.30)-p.u)*p.d/v;if(vite>F.avant+.12)return
  const L=dist(p,q)-.9*max(0,vite),u=premier(p,q,L);if(!u)return;const reste=(u-p.u)*p.d/v;if(reste>F.avant||reste<(p.geste==='appuye'?.022:.085)||cos(angle(p,q)-p.dir)<(g?g.arc:.66)+.05)return
  if(q.k==='hit'&&!q.done&&t>croise.apres&&q.armed&&p.armed&&q.weapon!=='hands'&&p.weapon!=='hands'){const v=q.u+reste/(q.d||1);if(v>.16&&v<.64)return}
  if(F.vu===p.act)return;F.vu=p.act;const plein=Math.round(weaponStats[p.weapon].damage*(fight.power?.(p)??1)),ou=fight.spot?.(q,p,'hit',angle(p,q)),k=absorbe[p.weapon==='hammer'?'marteau':'hit'];if(q.hp>(souffle.on&&ou?max(1,Math.round(plein*k[+ou.nu])):plein))return
  if(q.k!=='agonie'&&F.reste!==0&&Math.random()<F.reste)return
  F.lancer(p,q,{reste})}
 F.moi=true;F.entree=.86
 F.perdra=(p,q,h,kind)=>{
  if(!F.on||!F.moi||F.S||!bot||!F.libre()||stage||closing>0||ended||paused||roam?.active||melee.actif||fight.melee||typeof school!=='undefined'&&school||kind!=='hit'||p.k!=='hit'||p.light||q.light||!q.hp||q.souffles>0||q.hors||q.absent||p.air||q.air||q.sous||p.sous||/^(fall|lutte|held|hold|croise|agonie)$/.test(q.k)||evading(q)||q.guarding&&cos(q.h-h)<-.22||abs(p.floor-q.floor)>.4||peutCroiser(q,p))return false
  const ou=fight.spot?.(q,p,kind,h),plein=Math.round(weaponStats[p.weapon].damage*(fight.power?.(p)??1));if(q.hp>(fight.soak?.(q,p,kind,ou,plein)??plein))return false
  return !!(F.coupera?.(p,q)||F.styles.some(x=>x.convient(p,q)))}
 {const i0=impact;impact=(p,h,power,object=false,kind=object?'barrel':'hit')=>{if(p===a&&!object&&F.perdra(b,a,h,kind)){b.done=true;F.lancer(b,a,{reste:.10,depuis:F.entree});return false}return i0(p,h,power,object,kind)}}
 const sansMains=F.sansMains=(pas,d)=>{const g=[stick,stickX,stickZ,guard];stick='scene';stickX=stickZ=0;guard=null;try{pas(d)}finally{[stick,stickX,stickZ,guard]=g}}
 {const p0=fight.pas;fight.pas=(p,q,L,h,d)=>{const S=F.S;if(S&&p!==a&&(p===S.p||p===S.q)){p.pas??={v:0,h:0};p.pas.v=0;p.pas.h=p.h;p.wait=max(p.wait||0,.4);return true}return p0?.(p,q,L,h,d)}}
 const MENTON=F.menton={des:.12,frein:.55,hausse:.30};{const an=animate;animate=function(p,d){an(p,d);const S=F.S;if(!S||p!==S.q||p.outfit!=='armure'||p.sanstete11)return;const e=-MENTON.des-p.face.rotation.x;if(!(e>0))return;const k=ease(clamp(S.t/.3)),h=MENTON.hausse*min(e,.4)*k;for(const o of [p.head,p.face]){o.rotation.x+=e*MENTON.frein*k;o.position.y+=h}}}
 {const pas=step,image=draw,touche0=queueAction,arrete0=arreter,garde0=rivalGuards
  step=d=>{const S=F.S;if(!S||roam?.active||stage){if(S)F.finir(true);else{F.menace();if(F.S){jouer(F.S,d,pas);return}}pas(d);return}jouer(S,d,pas)}
  const glisser=()=>{const o=F.apres,k=ease(clamp((o.t+=1/60)/o.d)),rend=R.render;let fait=false;R.render=(w,c)=>{if(w===world&&c===camera&&!fait){fait=true;camera.position.lerpVectors(o.p,v1.copy(camera.position),k);q1.copy(camera.quaternion);camera.quaternion.copy(o.q).slerp(q1,k);camera.fov=mix(o.f,camera.fov,k);camera.updateProjectionMatrix();camera.updateMatrixWorld()}rend.call(R,w,c)};try{image()}finally{R.render=rend}if(k>=1)F.apres=null}
  draw=()=>{const S=F.S;if(!S||roam?.active||stage){if(F.apres&&!stage&&!roam?.active)glisser();else{F.apres=null;image()}return}peindre(S,image)}
  rivalGuards=(p,q,L)=>F.S&&p===F.S.q?false:garde0(p,q,L)
  queueAction=k=>{if(F.S)return;touche0(k)}
  if(typeof document==='object'){document.addEventListener('pointerdown',()=>F.toucher(),{capture:true,passive:true});document.addEventListener('keydown',e=>{if(!e.repeat)F.toucher()},{capture:true})}
  arreter=(p,q)=>{if(F.S&&F.S.p===p){p.libre9=null;if(p.heurt)p.heurt=null;return}arrete0(p,q)}}
 {const d0=drawAccents;drawAccents=(p,d)=>{d0(p,d);const S=F.S;if(p===S?.q)p.accents.stars.visible=false;if(S?.differe&&S.u<0)p.accents.swipe.visible=false}}
 {const vif=lookAlive;F.regard=vif;lookAlive=(p,d)=>{vif(p,d);const S=F.S;if(!S||p!==S.q||S.u>=0||!p.lids)return;const k=etape(P.lui+.02,P.lui+.20,S.t);if(k>0){p.lids.mood.value.x=mix(p.lids.mood.value.x,-.45,k);p.lids.lid.value.x=mix(p.lids.lid.value.x,1.34,k)}}}
 if(vif29){listeners.push((name,e)=>{if(name==='tick'&&!F.S&&vif29.actif)vif29.avancer(min(.034,e.d))})}
 listeners.push((name,e)=>{if(name==='round')F.vu=-1;if((name==='round'||name==='town')&&F.S)F.finir(true);if(name==='round'||name==='hit'&&e.p===b&&!b.souffles)B?.veiller?.();if(name==='hit'&&F.S&&F.S.u<0&&e.p===F.S.q&&!e.p.hp)F.contact()})
}
//@@ dedans.js
'use strict'
const dedans={on:true,pret:false,modele:null}
if(!R.software){
 const D=dedans,v1=V(),v2=V(),m1=new T.Matrix4(),BORD=.047,TOUR=300
 D.ourler=h=>{const {P,N,U,G,I}=h,n=P.length/3,cle=new Map(),id=new Int32Array(n);let m=0;for(let i=0;i<n;i++){const k=Math.round(P[i*3]*2e4)+','+Math.round(P[i*3+1]*2e4)+','+Math.round(P[i*3+2]*2e4);let q=cle.get(k);if(q===undefined)cle.set(k,q=m++);id[i]=q}
  const A=new Map();for(let t9=0;t9<I.length;t9+=3)for(let c=0;c<3;c++){const a=I[t9+c],b=I[t9+(c+1)%3],p=id[a],q=id[b];if(p===q)continue;const k=p<q?p*m+q:q*m+p,e=A.get(k);if(e)e[0]++;else A.set(k,[1,a,b])}
  const R9=[...A.values()].filter(e=>e[0]===1&&(G[e[1]*2]>.5||G[e[2]*2]>.5)),pres=new Map(),mettre=(a,b)=>{let L=pres.get(a);if(!L)pres.set(a,L=[]);L.push(b)};for(const [,a,b] of R9){mettre(id[a],id[b]);mettre(id[b],id[a])}
  let Q=new Float32Array(m*3);for(let i=0;i<n;i++)for(let c=0;c<3;c++)Q[id[i]*3+c]=P[i*3+c];for(let k=0;k<8;k++){const f=k%2?-.36:.50,O=Q.slice();for(const [a,L] of pres){if(L.length!==2)continue;for(let c=0;c<3;c++)O[a*3+c]+=f*((Q[L[0]*3+c]+Q[L[1]*3+c])/2-Q[a*3+c])}Q=O}
  const e=R9.length*2,P2=new Float32Array((n+e)*3),N2=new Float32Array((n+e)*3),U2=new Float32Array((n+e)*2),G2=new Float32Array((n+e)*2),I2=[];for(let i=0;i<n;i++)for(let c=0;c<3;c++)P2[i*3+c]=Q[id[i]*3+c];N2.set(N);U2.set(U);G2.set(G);let o=n
  for(const [,a,b] of R9){const x=P2[b*3]-P2[a*3],y=P2[b*3+1]-P2[a*3+1],l=hypot(x,y)||1;for(const [i,j] of [[a,o],[b,o+1]]){P2[j*3]=P2[i*3]-y/l*.012;P2[j*3+1]=P2[i*3+1]+x/l*.012;P2[j*3+2]=P2[i*3+2]-.15;N2[j*3]=y/l;N2[j*3+1]=-x/l;U2[j*2]=U[i*2];U2[j*2+1]=U[i*2+1];G2[j*2]=G[i*2];G2[j*2+1]=G[i*2+1]*.6}I2.push(o,o+1,b,o,b,a);o+=2}
  const T9=n+e>65535?Uint32Array:Uint16Array,I3=new T9(I.length+I2.length);I3.set(I);I3.set(I2,I.length);return {...h,P:P2,N:N2,U:U2,G:G2,I:I3,plein:I.length,vrais:n}}
 D.epurer=h=>{const {P,G,I}=h,n=P.length/3,vu=new Map(),cle=(a,b)=>a<b?a*n+b:b*n+a,l=(a,b)=>hypot(P[a*3]-P[b*3],P[a*3+1]-P[b*3+1],P[a*3+2]-P[b*3+2]);for(let t9=0;t9<I.length;t9+=3)for(let c=0;c<3;c++){const k=cle(I[t9+c],I[t9+(c+1)%3]);vu.set(k,(vu.get(k)||0)+1)}
  const L=[];h.aiguilles=0;for(let t9=0;t9<I.length;t9+=3){const a=I[t9],b=I[t9+1],c=I[t9+2],E=[[l(a,b),a,b],[l(b,c),b,c],[l(c,a),c,a]].sort((x,y)=>y[0]-x[0]),m=E[0][0];if(G[a*2]>.5&&m>.02&&vu.get(cle(E[0][1],E[0][2]))===1){const s=(E[0][0]+E[1][0]+E[2][0])/2,ht=2*Math.sqrt(max(0,s*(s-E[0][0])*(s-E[1][0])*(s-E[2][0])))/m;if(ht<m*.08){h.aiguilles++;continue}}L.push(a,b,c)}
  return {...h,I:I.constructor.from(L)}}
 D.fins=new Set([3,4,5,6,7,8,9,11])
 D.affiner=h=>{const {P,N,U,G,I,plein,vrais}=h,n=P.length/3,la=new Map(),neufs=[],cle=(a,b)=>a<b?a*n+b:b*n+a,J=[[],[]]
  const milieu=(a,b)=>{const k=cle(a,b);let m=la.get(k);if(!m){m=[a,b,neufs.length];neufs.push(m);la.set(k,m)}return m}
  for(let t9=0;t9<I.length;t9+=3){const a=I[t9],b=I[t9+1],c=I[t9+2],L=J[t9<plein?0:1];if(!D.fins.has(G[a*2])){L.push(a,b,c);continue}
   if(t9>=plein){if(b<vrais&&c<vrais){const x=milieu(b,c);L.push(a,b,x,a,x,c)}else L.push(a,b,c);continue}
   const x=milieu(a,b),y=milieu(b,c),z=milieu(c,a);L.push(a,x,z,x,b,y,z,y,c,x,y,z)}
  const v0=neufs.length,tot=n+v0,P2=new Float32Array(tot*3),N2=new Float32Array(tot*3),U2=new Float32Array(tot*2),G2=new Float32Array(tot*2),rang=i=>typeof i==='number'?i<vrais?i:i+v0:vrais+i[2]
  for(let i=0;i<n;i++){const j=rang(i);for(let c=0;c<3;c++){P2[j*3+c]=P[i*3+c];N2[j*3+c]=N[i*3+c]}for(let c=0;c<2;c++){U2[j*2+c]=U[i*2+c];G2[j*2+c]=G[i*2+c]}}
  for(const m of neufs){const [a,b]=m,j=rang(m);let u=0,v=0,l=0;for(let c=0;c<3;c++){const d=P[b*3+c]-P[a*3+c];u+=d*N[a*3+c];v-=d*N[b*3+c];const q=N[a*3+c]+N[b*3+c];N2[j*3+c]=q;l+=q*q}l=Math.sqrt(l)||1
   for(let c=0;c<3;c++){P2[j*3+c]=(P[a*3+c]+P[b*3+c])/2-(u*N[a*3+c]+v*N[b*3+c])/8;N2[j*3+c]/=l}for(let c=0;c<2;c++){U2[j*2+c]=(U[a*2+c]+U[b*2+c])/2;G2[j*2+c]=c?(G[a*2+1]+G[b*2+1])/2:G[a*2]}}
  const T9=tot>65535?Uint32Array:Uint16Array,I2=T9.from([...J[0],...J[1]].map(rang));return {...h,P:P2,N:N2,U:U2,G:G2,I:I2,plein:J[0].length,vrais:vrais+v0}}
 D.lire=B=>{const n=B[0]|B[1]<<8|B[2]<<16,H=JSON.parse(new TextDecoder().decode(B.subarray(4,4+n)));let o=4+n;const deux=m=>{const A=new Int32Array(m);let x=0;for(let i=0;i<m;i++){x=x+(B[o+i]|B[o+m+i]<<8)&65535;A[i]=x}o+=m*2;return A}
  H.moities=H.moities.map(h=>{const N9=h.v,P=new Float32Array(N9*3),N=new Float32Array(N9*3),U=new Float32Array(N9*2),G=new Float32Array(N9*2);for(let c=0;c<3;c++){const A=deux(N9);for(let i=0;i<N9;i++)P[i*3+c]=(A[i]<<16>>16)*3e-5+(c===1?.6:0)}for(let c=0;c<3;c++){for(let i=0;i<N9;i++)N[i*3+c]=(B[o+i]<<24>>24)/127;o+=N9}for(let c=0;c<2;c++){const A=deux(N9);for(let i=0;i<N9;i++)U[i*2+c]=A[i]/65535}for(let i=0;i<N9;i++)G[i*2]=B[o+i];o+=N9;for(let i=0;i<N9;i++)G[i*2+1]=B[o+i]/255;o+=N9;const I=Uint16Array.from(deux(h.f*3));return D.affiner(D.ourler(D.epurer({...h,P,N,U,G,I})))});return H}
 D.poserModele=o=>{D.modele=D.lire(o);D.modele.rives=D.rives(D.modele.creux)}
 D.charger=async()=>{const r=await fetch('dedans.txt?v=82');if(!r.ok)throw r.status;const s=atob((await r.text()).trim()),o=new Uint8Array(s.length);for(let i=0;i<s.length;i++)o[i]=s.charCodeAt(i);D.poserModele(new Uint8Array(await new Response(new Blob([o]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()))
  const t=await new Promise((ok,non)=>new T.TextureLoader().load('dedans.webp?v=82',ok,undefined,non));t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.minFilter=T.LinearMipmapLinearFilter;R.initTexture?.(t);for(const m of D.matieres){m.map=t;m.needsUpdate=true}D.pret=true}
 const CU=D.cadre={x:-.63,y:-.31,h:.0074,W:172,H:252},{W,H,h,x:x0,y:y0}=CU,n9=W*H
 const loin=function*(M,v){const E=new Float32Array(n9),G=1e9,m=max(W,H),f=new Float32Array(m),q=new Int32Array(m),z=new Float32Array(m+1);for(let i=0;i<n9;i++)E[i]=M[i]===v?0:G
  const ligne=(o,pas,l)=>{let k=0;for(let i=0;i<l;i++)f[i]=E[o+i*pas];q[0]=0;z[0]=-G;z[1]=G;for(let i=1;i<l;i++){let s=((f[i]+i*i)-(f[q[k]]+q[k]*q[k]))/(2*i-2*q[k]);while(s<=z[k]){k--;s=((f[i]+i*i)-(f[q[k]]+q[k]*q[k]))/(2*i-2*q[k])}k++;q[k]=i;z[k]=s;z[k+1]=G}k=0;for(let i=0;i<l;i++){while(z[k+1]<i)k++;const e=i-q[k];E[o+i*pas]=e*e+f[q[k]]}}
  for(let x=0;x<W;x++)ligne(x,W,H);yield;for(let y=0;y<H;y++)ligne(y*W,1,W);yield;for(let i=0;i<n9;i++)E[i]=Math.sqrt(E[i])*h;return E}
 D.contour=function*(formes){const M=new Uint8Array(n9);for(const L of formes){const m=L.length;for(let y=0;y<H;y++){const Y=y0+(y+.5)*h,X=[];for(let i=0;i<m;i++){const a=L[i],b=L[(i+1)%m];if(a[1]>Y!==b[1]>Y)X.push(a[0]+(b[0]-a[0])*(Y-a[1])/(b[1]-a[1]))}X.sort((p,q)=>p-q);for(let i=0;i+1<X.length;i+=2)for(let x=max(2,Math.ceil((X[i]-x0)/h-.5)),e=min(W-3,Math.floor((X[i+1]-x0)/h-.5));x<=e;x++)M[y*W+x]=1}}yield
  {const A=yield* loin(M,1),B=new Uint8Array(n9);for(let i=0;i<n9;i++)B[i]=A[i]<.085?1:0;const C=yield* loin(B,0),haut=Math.floor((.55-y0)/h);for(let y=0;y<haut;y++)for(let x=0;x<W;x++){const o=y*W+x;if(C[o]>.085)M[o]=1}}
  let F=Float32Array.from(M);const flou=(o,pas,l,r,T9)=>{let s=0;for(let i=0;i<l;i++)T9[i]=F[o+i*pas];for(let i=0;i<=r;i++)s+=T9[i];for(let i=0;i<l;i++){F[o+i*pas]=s/(2*r+1);s+=(i+r+1<l?T9[i+r+1]:0)-(i-r>=0?T9[i-r]:0)}},T9=new Float32Array(max(W,H));for(let k=0;k<3;k++){for(let y=0;y<H;y++)flou(y*W,1,W,5,T9);for(let x=0;x<W;x++)flou(x,W,H,5,T9);yield}
  for(let i=0;i<n9;i++)M[i]=F[i]>.47?1:0;const A=yield* loin(M,0),B=yield* loin(M,1);let E=new Float32Array(n9);for(let i=0;i<n9;i++)E[i]=M[i]?A[i]-h*.5:h*.5-B[i];for(let k=0;k<3;k++){const G=E;E=G.slice();for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const o=y*W+x;E[o]=(G[o]*4+(G[o-1]+G[o+1]+G[o-W]+G[o+W])*2+G[o-W-1]+G[o-W+1]+G[o+W-1]+G[o+W+1])/16}}yield
  const C={E};C.d=(X,Y)=>{const u=clamp((X-x0)/h-.5,0,W-1.001),v=clamp((Y-y0)/h-.5,0,H-1.001),i=u|0,j=v|0,a=u-i,b=v-j,o=j*W+i;return (E[o]*(1-a)+E[o+1]*a)*(1-b)+(E[o+W]*(1-a)+E[o+W+1]*a)*b}
  const vers=(P,d,n)=>{for(let k=0;k<n;k++)for(const [i9,p] of P.entries()){const e=.006,gx=C.d(p[0]+e,p[1])-C.d(p[0]-e,p[1]),gy=C.d(p[0],p[1]+e)-C.d(p[0],p[1]-e),l=hypot(gx,gy)||1,s=clamp((d.length?d[i9]:d)-C.d(p[0],p[1]),-.05,.05);p[0]+=gx/l*s;p[1]+=gy/l*s}return P}
  const etale=(P,n)=>{const m=P.length,L=[0];for(let i=0;i<m;i++)L.push(L[i]+hypot(P[(i+1)%m][0]-P[i][0],P[(i+1)%m][1]-P[i][1]));const O=[];let j=0;for(let i=0;i<n;i++){const s=i/n*L[m];while(L[j+1]<s)j++;const k=(s-L[j])/((L[j+1]-L[j])||1),a=P[j],b=P[(j+1)%m];O.push([mix(a[0],b[0],k),mix(a[1],b[1],k)])}return O},rond=(P,n)=>{for(let k=0;k<n;k++){const m=P.length,Q=P.map((p,i)=>{const a=P[(i+m-1)%m],b=P[(i+1)%m];return [(a[0]+2*p[0]+b[0])/4,(a[1]+2*p[1]+b[1])/4]});P=Q}return P}
  let P=etale(vers(D.modele.contour.map(p=>p.slice()),0,14),TOUR);P=rond(etale(vers(P,0,3),TOUR),4);C.bord=P;C.vers=vers;yield
  C.rives=D.rives(vers(P.map(p=>p.slice()),BORD,8));return C}
 const NL=120;D.rives=P=>{let y0=9,y1=-9;for(const p of P){y0=min(y0,p[1]);y1=max(y1,p[1])}const G=new Float32Array(NL).fill(9),E=new Float32Array(NL).fill(-9),m=P.length;for(let i=0;i<m;i++){const a=P[i],b=P[(i+1)%m];for(let k=0;k<4;k++){const X=mix(a[0],b[0],k/4),Y=mix(a[1],b[1],k/4),j=clamp(Math.round((Y-y0)/(y1-y0)*(NL-1)),0,NL-1);if(X<G[j])G[j]=X;if(X>E[j])E[j]=X}}for(let j=1;j<NL;j++){if(G[j]>8){G[j]=G[j-1];E[j]=E[j-1]}}for(let j=NL-2;j>=0;j--)if(G[j]>8){G[j]=G[j+1];E[j]=E[j+1]}
   for(let k=0;k<2;k++){const A=G.slice(),B=E.slice();for(let j=1;j<NL-1;j++){G[j]=(A[j-1]+2*A[j]+A[j+1])/4;E[j]=(B[j-1]+2*B[j]+B[j+1])/4}}return {y0,y1,G,E}}
 const rive=(R9,A,y)=>{const u=clamp((y-R9.y0)/(R9.y1-R9.y0)*(NL-1),0,NL-1.001),i=u|0;return A[i]+(A[i+1]-A[i])*(u-i)}
 const PROFIL=(()=>{const c=(...h)=>h.map(x=>{const q=new T.Color(x);return [q.r,q.g,q.b]}),gras=c(0xf0c4a6,0x3b2a20),chair=c(0xb02a30,0x7a1d22),os=c(0xf3e9d6,0xf3e9d6),fond=c(0x8a1c24,0x8a1c24);return [
  [-.0010,-.0060,-1,.1,0,.80,.02],[-.0006,-.0012,-.85,.5,0,.86,.02],[.0006,.0008,-.35,.94,0,.92,.08],[.0036,.0014,0,1,0,.90,.10],[.0050,.0006,.5,.85,0,.72,.2],[.0052,.0004,-.3,.95,gras,.9,.2],[.0096,.0011,.2,.98,gras,1,.35],[.0099,.0004,-.2,.98,chair,.8,.7],[.0158,.0024,0,1,chair,1.1,1],
  [.0163,.0018,-.7,.7,os,.72,.1],[.0190,.0048,-.35,.94,os,1,.35],[.0262,.0055,0,1,os,.97,.25],[.0318,.0046,.35,.93,os,.90,.3],[.0342,.0014,.8,.6,os,.60,.1],[.0345,.0004,-.5,.85,fond,.8,.6],[.0402,.0030,0,1,fond,1.35,1],[.0455,.0016,.35,.93,fond,1.1,.9],[.0500,-.0080,.9,.4,fond,.6,.4]].map(([o,z,a,b,col,k,g])=>({o,z,n:[a,b],c:col||null,k,g}))})()
 D.reel=(C,segs)=>{const m=C.bord.length,O=new Float32Array(m).fill(NaN),e=.008;for(let i=0;i<m;i++){const [X,Y]=C.bord[i],gx=C.d(X-e,Y)-C.d(X+e,Y),gy=C.d(X,Y-e)-C.d(X,Y+e),l=hypot(gx,gy)||1,nx=gx/l,ny=gy/l,t9=Y>.665?1:0;let s9=-9;for(const q of segs){if(q[0]!==t9)continue;const ax=q[1]-X,ay=q[2]-Y,bx=q[3]-X,by=q[4]-Y,ca=ax*ny-ay*nx,cb=bx*ny-by*nx;if(ca*cb>0||ca===cb)continue;const k=ca/(ca-cb),s=(ax+(bx-ax)*k)*nx+(ay+(by-ay)*k)*ny;if(s>-.045&&s<.075&&s>s9)s9=s}if(s9>-9)O[i]=s9}
  const lit=i=>O[(i+m)%m],B=O.map((x,i)=>{if(x===x)return x;for(let k=1;k<5;k++){const a=lit(i-k),b=lit(i+k);if(a===a&&b===b)return (a+b)/2}return 0}),M=B.map((x,i)=>{const L=[B[(i+m-1)%m],x,B[(i+1)%m]].sort((p,q)=>p-q);return L[1]});return M.map((x,i)=>(M[(i+m-1)%m]+2*x+M[(i+1)%m])/4)}
 D.bordure=function*(C,{peau,metal,segs=null}){const m=TOUR,reel=segs?.length?D.reel(C,segs):null;yield;const K=PROFIL.length,P=new Float32Array(m*K*3),N=new Float32Array(m*K*3),Q=new Float32Array(m*K*3),L=new Float32Array(m*K),I=[],J=[],dehors=[peau,metal].map(q=>[q.r,q.g,q.b]),alea9=(i,k)=>{const w=i/m*tau;return sin(5*w+k*1.7)+.7*sin(11*w+k*2.9+1)+.5*sin(23*w+k*4.1+2)+.4*sin(41*w+k)},lignes=[];for(const [k,p] of PROFIL.entries()){lignes.push(C.vers(C.bord.map(a=>a.slice()),k<3?p.o:C.bord.map((_,i)=>p.o+(k<5?.0004:.0011)*alea9(i,k>13?3:k>8?2:k>6?1:0)),3));if(k%3===2)yield}
  for(let i=0;i<m;i++){const e=.008,[X,Y]=C.bord[i],gx=C.d(X+e,Y)-C.d(X-e,Y),gy=C.d(X,Y+e)-C.d(X,Y-e),l=hypot(gx,gy)||1,a=gx/l,b=gy/l;for(let k=0;k<K;k++){const p=PROFIL[k],o=(i*K+k)*3,h9=clamp((C.bord[i][1]-.67)/.05),j9=p.c||dehors,c=[0,1,2].map(x=>mix(j9[1][x],j9[0][x],h9)*p.k*(p.c?1+.06*sin(i*1.9+k*2.3)+.05*sin(i*4.7+k):1));{const e=reel?reel[i]*(1-ease(clamp((p.o-.0048)/.0105))):0;P[o]=lignes[k][i][0]-a*e;P[o+1]=lignes[k][i][1]-b*e}P[o+2]=p.z;N[o]=a*p.n[0];N[o+1]=b*p.n[0];N[o+2]=p.n[1];Q[o]=c[0];Q[o+1]=c[1];Q[o+2]=c[2];L[i*K+k]=p.g;if(k<K-1){const s=i*K+k,t9=((i+1)%m)*K+k;I.push(s,s+1,t9,s+1,t9+1,t9)}}if(i%75===74)yield}
  {const s=(5*K+3)*3,a=((6%m)*K+3)*3,b=s+3,nz=(P[b]-P[s])*(P[a+1]-P[s+1])-(P[b+1]-P[s+1])*(P[a]-P[s]);
   const C6=[0,3,7,11,13,K-1];for(let i=0;i<m;i+=3)for(let k=0;k<5;k++){const s=i*K,t9=(i+3>=m?0:i+3)*K,u=C6[k],v=C6[k+1];J.push(s+u,s+v,t9+u,s+v,t9+v,t9+u)}
   if(nz<0)for(const L9 of [I,J])for(let i=0;i<L9.length;i+=3){const x=L9[i+1];L9[i+1]=L9[i+2];L9[i+2]=x}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('color',new T.BufferAttribute(Q,3));g.setAttribute('luit',new T.BufferAttribute(L,1));g.setIndex(I);g.userData.court=J;g.boundingSphere=new T.Sphere(V(),9);return g}
 const NO=16,commun=D.commun={uDoux:{value:.62},uAmb:{value:new T.Color(1,1,1)},uMouille:{value:0},uTemps:{value:0},uVie:{value:1}},penche=`
   vTete29=smoothstep(.60,.86,position.y);`
 const matiere=organe=>{const m=new T.MeshPhongMaterial({color:0xffffff,specular:0xffffff,shininess:organe?20:60,vertexColors:!organe}),u=m.userData.u={uTete:{value:new T.Matrix4()},uO:{value:Array.from({length:NO},()=>new T.Vector3())},uE:{value:Array.from({length:NO},()=>new T.Vector4(0,0,1,0))},uC:{value:Array.from({length:NO},()=>new T.Vector3())}};m.customProgramCacheKey=()=>'dedans29'+(organe?'o':'b')
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,commun,u);s.vertexShader=(organe?`attribute vec2 org;uniform vec3 uO[${NO}],uC[${NO}];uniform vec4 uE[${NO}];uniform float uTemps,uVie;varying float vO29;`:'attribute float luit;varying float vL29;')+'uniform mat4 uTete;varying float vTete29;\n'+s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>'+penche+'objectNormal=mix(objectNormal,mat3(uTete)*objectNormal,vTete29);').replace('#include <begin_vertex>','#include <begin_vertex>\n'+(organe?`vO29=org.x;{int i9=int(org.x+.5);vec3 o9=uO[i9],c9=uC[i9];vec4 e9=uE[i9];float w9=org.y;vec3 r9=position-c9;float a9=dot(r9,e9.xyz);transformed+=w9*(o9+e9.xyz*a9*e9.w-(r9-e9.xyz*a9)*e9.w*.5);transformed+=w9*uVie*length(o9)*.35*sin(vec3(position.y*31.,position.x*27.,position.x*19.+position.y*23.)+uTemps*vec3(17.,19.,23.));}`:'vL29=luit;')+'\ntransformed=mix(transformed,(uTete*vec4(transformed,1.)).xyz,vTete29);')
   s.fragmentShader='uniform float uDoux,uMouille;uniform vec3 uAmb;'+(organe?'varying float vO29;':'varying float vL29;')+'\n'+s.fragmentShader.replace('#include <specularmap_fragment>',organe?'float specularStrength=mix(.0,.085,step(.5,vO29))*(.6+.6*uMouille);':'float specularStrength=mix(.10,1.15,vL29);').replace('#include <opaque_fragment>',`{vec3 p9=diffuseColor.rgb*uAmb;outgoingLight=mix(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse,p9,uDoux)+reflectedLight.directSpecular+reflectedLight.indirectSpecular;float nv=clamp(dot(normalize(vViewPosition),normal),0.,1.);outgoingLight+=diffuseColor.rgb*vec3(1.1,.55,.5)*pow(1.-nv,3.)*.30;}
    #include <opaque_fragment>`)};return m}
 D.matiere=matiere;D.profil=PROFIL;D.matieres=[matiere(true),matiere(true)];D.matieresBord=[matiere(false),matiere(false)]
 D.tailler=function*(C,quoi,k){const M=D.modele.moities[quoi],A=D.modele.rives,B=C.rives,n=M.P.length/3,P=new Float32Array(n*3),e=(B.y1-B.y0)/(A.y1-A.y0);for(let i=0;i<n;i++){const x=M.P[i*3],y=M.P[i*3+1],a=rive(A,A.G,y),b=rive(A,A.E,y),Y=B.y0+(y-A.y0)*e,c=rive(B,B.G,Y),d=rive(B,B.E,Y);P[i*3]=c+(x-a)/(b-a)*(d-c);P[i*3+1]=Y;P[i*3+2]=i<(M.vrais??n)?M.P[i*3+2]:max(M.P[i*3+2],D.paroi(C,P[i*3],Y)+.004)}yield
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(M.N,3));g.setAttribute('uv',new T.BufferAttribute(M.U,2));g.setAttribute('org',new T.BufferAttribute(M.G,2))
  {const I=M.I,J=new I.constructor(I.length),L=[];let m=0;for(let i=0;i<I.length;i+=3){let la=M.G[I[i]*2]>=5;for(let q=0;q<3&&!la;q++){const v=I[i+q]*3,x=P[v],y=P[v+1],z=P[v+2];la=x>.13&&y>.68&&y<.92&&z<-.012}if(la)L.push(I[i],I[i+1],I[i+2]);else{J[m]=I[i];J[m+1]=I[i+1];J[m+2]=I[i+2];m+=3}}J.set(L,m);g.setIndex(new T.BufferAttribute(J,1));g.userData.sansBouche=m}
  g.boundingSphere=new T.Sphere(V(),9)
  const S=Array.from({length:NO},()=>[0,0,0,0]);for(let i=0;i<n;i++){const s=S[M.G[i*2]];s[0]+=P[i*3];s[1]+=P[i*3+1];s[2]+=P[i*3+2];s[3]++}const U=D.matieres[k].userData.u;S.forEach((s,i)=>s[3]&&U.uC.value[i].set(s[0]/s[3],s[1]/s[3],s[2]/s[3]));
  {const w9=52,h9=84,Z=new Float32Array(w9*h9),px=1.2/w9,py=1.65/h9;for(let j=0;j<h9;j++)for(let i=0;i<w9;i++)Z[j*w9+i]=D.paroi(C,-.6+(i+.5)*px,-.12+(j+.5)*py);for(let i=0;i<n;i++){const a=Math.round((P[i*3]+.6)/px-.5),b=Math.round((P[i*3+1]+.12)/py-.5),z=P[i*3+2];for(let y=-1;y<2;y++)for(let x=-1;x<2;x++){const q=a+x,s=b+y;if(q<0||s<0||q>=w9||s>=h9)continue;const o=s*w9+q,v=z-.006*(abs(x)+abs(y));if(v>Z[o])Z[o]=v}}(C.relief??=[])[k]={w9,h9,Z,px,py}}yield
  {const w9=300,h9=412,px=1.2/w9,py=1.648/h9,Z=new Float32Array(w9*h9).fill(-9),V9=new Uint16Array(w9*h9),I=M.I;for(let t9=0;t9<(M.plein||I.length);t9+=3){if(t9&&t9%9000===0)yield;const a=I[t9]*3,b=I[t9+1]*3,c=I[t9+2]*3,ax=(P[a]+.6)/px-.5,ay=(P[a+1]+.12)/py-.5,bx=(P[b]+.6)/px-.5,by=(P[b+1]+.12)/py-.5,cx=(P[c]+.6)/px-.5,cy=(P[c+1]+.12)/py-.5,d=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);if(abs(d)<1e-6)continue;const i0=max(0,Math.ceil(min(ax,bx,cx))),i1=min(w9-1,Math.floor(max(ax,bx,cx))),j0=max(0,Math.ceil(min(ay,by,cy))),j1=min(h9-1,Math.floor(max(ay,by,cy)));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const u=((i-ax)*(cy-ay)-(j-ay)*(cx-ax))/d,v=((bx-ax)*(j-ay)-(by-ay)*(i-ax))/d;if(u<-.001||v<-.001||u+v>1.002)continue;const z=P[a+2]+(P[b+2]-P[a+2])*u+(P[c+2]-P[a+2])*v,o=j*w9+i;if(z>Z[o]){Z[o]=z;V9[o]=u>v?(u>.5?I[t9+1]:I[t9]):v>.5?I[t9+2]:I[t9]}}}(C.fin??=[])[k]={w9,h9,Z,px,py,V9,G:M.G}}
  g.userData.milieux=S.map(s=>s[3]?[s[0]/s[3],s[1]/s[3],s[2]/s[3]]:null);return g}
 D.paroi=(C,X,Y)=>{const u=clamp((C.d(X,Y)-BORD)/.105),t9=1/(1+Math.exp(-(Y-.74)/.03));return -(.175+.075*t9)*Math.sqrt(max(0,1-(1-u)**2))}
 D.chair=(C,X,Y,k)=>{const F=C.fin[k],i=Math.round((X+.6)/F.px-.5),j=Math.round((Y+.12)/F.py-.5);return i<0||j<0||i>=F.w9||j>=F.h9?-9:F.Z[j*F.w9+i]}
 D.quel=(C,X,Y,k)=>{const F=C.fin[k],i=clamp(Math.round((X+.6)/F.px-.5),0,F.w9-1),j=clamp(Math.round((Y+.12)/F.py-.5),0,F.h9-1),v=F.V9[j*F.w9+i];return [Math.round(F.G[v*2]),F.G[v*2+1]]}
 D.fond=(C,X,Y,k)=>{const R9=C.relief[k],u=clamp((X+.6)/R9.px-.5,0,R9.w9-1.001),v=clamp((Y+.12)/R9.py-.5,0,R9.h9-1.001),i=u|0,j=v|0,a=u-i,b=v-j,o=j*R9.w9+i,Z=R9.Z;return (Z[o]*(1-a)+Z[o+1]*a)*(1-b)+(Z[o+R9.w9]*(1-a)+Z[o+R9.w9+1]*a)*b}
 const TENUE=D.tenue={1:[95,3.6,.045],3:[150,5,.020],4:[130,4,.020],6:[80,3.4,.040],7:[320,9,.010],8:[85,3.2,.040],9:[62,2.6,.050],10:[70,3,.040],11:[120,3,.040]}
 D.eveiller=S=>{S.calme29=false;commun.uVie.value=1;S.mou=[0,1].map(k=>S.D[k].dedans.geometry.userData.milieux.map((c,i)=>c&&TENUE[i]?{i,c,o:[0,0,0],v:[0,0,0],p:null,w:null}:null).filter(Boolean))}
 D.remuer=(S,d,v=0)=>{if(!S.mou||S.calme29)return;const calme=ease(clamp((v-.45)/.75));commun.uTemps.value+=d;for(const k of [0,1]){const U=D.matieres[k].userData.u,M=S.D[k];for(const q of S.mou[k]){const g=q.c[1]>.73?1:0,E=m1.multiplyMatrices(M.F[g],M.miroir).elements,[K9,C9,J9]=TENUE[q.i],[x,y,z]=q.c,p=[E[0]*x+E[4]*y+E[8]*z+E[12],E[1]*x+E[5]*y+E[9]*z+E[13],E[2]*x+E[6]*y+E[10]*z+E[14]];if(!q.p){q.p=p;q.w=[0,0,0];continue}
    const w=p.map((a,c)=>clamp((a-q.p[c])/max(d,1e-4),-6,6)),a=w.map((a,c)=>clamp((a-q.w[c])/max(d,1e-4),-60,60));q.p=p;q.w=w;a[1]+=9.8;const l=[E[0]*a[0]+E[1]*a[1]+E[2]*a[2],E[4]*a[0]+E[5]*a[1]+E[6]*a[2],E[8]*a[0]+E[9]*a[1]+E[10]*a[2]];let r=d;while(r>1e-5){const h9=min(r,1/120);r-=h9;for(let c=0;c<3;c++){q.v[c]+=(-K9*q.o[c]-(C9+4+46*calme)*q.v[c]-l[c]*.55)*h9;q.o[c]+=q.v[c]*h9}}
    const n=hypot(...q.o);if(n>J9){const s=J9/n;for(let c=0;c<3;c++){q.o[c]*=s;q.v[c]*=.7}}U.uO.value[q.i].fromArray(q.o);const v=hypot(...q.v);U.uE.value[q.i].set(q.v[0]/(v||1),q.v[1]/(v||1),q.v[2]/(v||1)+(v?0:1),min(.16,v*.16)*(1-calme))}}commun.uVie.value=1-calme;if(calme>=1&&v>1.9)S.calme29=true}
}
//@@ corps-ouvert.js
'use strict'
const fendu={on:true,pret:false,S:null,modele:null}
if(!R.software&&typeof fatal==='object'){
 const O=fendu,v1=V(),v2=V(),v3=V(),v8=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),m1=new T.Matrix4(),m2=new T.Matrix4(),m3=new T.Matrix4(),un9=V(1,1,1)
 const uGelee={value:0},uCoeur={value:0}
 O.charger=async()=>{await dedans.charger();O.modele=dedans.modele;O.pret=true}
 const TETE=.943,muet=new T.Layers();muet.mask=0;muet.muet=true
 const porteurs=p=>{const M=new Map([[p.body,[0,0]],[p.head,[1,0]],[p.face,[1,0]]]);p.hands.forEach((o,i)=>{for(const q of [o.hand,o.elbow,o.upper,o.fore,o.b.upper,o.b.elbow,o.b.fore,o.b.fist])if(q)M.set(q,[2,i?1:-1])});p.legs.forEach((o,i)=>M.set(o.leg,[3,i?1:-1]));return M},porteur=(M,o)=>{for(let q=o;q;q=q.parent){const g=M.get(q);if(g)return g}return [0,0]}
 const nu29=(p,m)=>!!p.corps9&&m.skeleton===p.corps9.sq,rangNu=i=>{if(i<1||i>26)return [0,0];const g=i>13,k=g?i-13:i;return k<=8?[2,g?-1:1]:k<=12?[3,g?-1:1]:[0,0]},calerNu=p=>{if(p.corps9&&typeof corpsNu==='object')corpsNu.suivre(p)}
 O.figer=(m,rel)=>{const A=m.geometry.attributes,n=A.position.count,P=new Float32Array(n*3),J=A.skinIndex,W=A.skinWeight,sk=m.skeleton,nul=[],cote=new Int8Array(n),G=new Uint8Array(n),os=new Uint8Array(n),mort=new Uint8Array(n)
  const B=sk.bones.map((b,i)=>{const e=sk.boneInverses[i].elements;nul[i]=!e[0]&&!e[5]&&!e[10];return new T.Matrix4().multiplyMatrices(rel[i].M,sk.boneInverses[i]).multiply(m.bindMatrix).elements})
  for(let i=0;i<n;i++){const x=A.position.getX(i),y=A.position.getY(i),z=A.position.getZ(i);let X=0,Y=0,Z=0,w9=0,j9=0;for(let k=0;k<4;k++){const w=W.getComponent(i,k);if(w<=0)continue;const j=J.getComponent(i,k),e=B[j];if(w>w9){w9=w;j9=j}X+=w*(e[0]*x+e[4]*y+e[8]*z+e[12]);Y+=w*(e[1]*x+e[5]*y+e[9]*z+e[13]);Z+=w*(e[2]*x+e[6]*y+e[10]*z+e[14])}
   if(nul[j9])mort[i]=1;P[i*3]=X;P[i*3+1]=Y;P[i*3+2]=Z;os[i]=j9;G[i]=rel[j9].g;cote[i]=rel[j9].c}
  return {P,mort,cote,G,os}}
 O.trancher=(g,D,mort)=>{const A=g.attributes,n=A.position.count,X=g.index,I=X?X.array:null,d0=g.drawRange?.start||0,m=min(I?I.length:n,d0+(g.drawRange?.count??1e9)),plus=[],cle=new Map(),GR=g.groups?.length>1?g.groups:[null],LL=[0,1].map(()=>GR.map(()=>[])),S=[],entre=(i,j)=>{const k=i<j?i*n+j:j*n+i;let q=cle.get(k);if(q===undefined){q=n+plus.length;plus.push([i,j,D[i]/(D[i]-D[j])]);cle.set(k,q)}return q}
  GR.forEach((gr,ig)=>{const L=[LL[0][ig],LL[1][ig]],t0=gr?max(d0,gr.start):d0,t1=gr?min(m,gr.start+gr.count):m;for(let t9=t0;t9<t1;t9+=3){const i=I?I[t9]:t9,j=I?I[t9+1]:t9+1,k=I?I[t9+2]:t9+2;if(mort&&(mort[i]||mort[j]||mort[k]))continue;const x=D[i]>=0?1:0,y=D[j]>=0?1:0,z=D[k]>=0?1:0,s=x+y+z;if(s===0||s===3){L[s?1:0].push(i,j,k);continue}
   const seul=s===1?1:0,[p,q,r]=x===seul?[i,j,k]:y===seul?[j,k,i]:[k,i,j],u=entre(p,q),v=entre(p,r);L[seul].push(p,u,v);L[1-seul].push(u,q,r,u,r,v);S.push(u,v)}});const L=LL.map(q=>q.length>1?q.flat():q[0])
  const e=plus.length,G=[null,null],T9={};for(const nom in A){const q=A[nom],w=q.itemSize,C=q.isInterleavedBufferAttribute?Float32Array:q.array.constructor,o=new C((n+e)*w);if(q.isInterleavedBufferAttribute){for(let i=0;i<n;i++)for(let c9=0;c9<w;c9++)o[i*w+c9]=q.getComponent(i,c9)}else o.set(q.array.subarray(0,n*w))
   const net=/^(skinIndex|skinWeight|part10|dye|joint)$/.test(nom);for(let i=0;i<e;i++){const [p,r,u]=plus[i];for(let c9=0;c9<w;c9++){const s=o[p*w+c9],t9=o[r*w+c9];o[(n+i)*w+c9]=net?(u<.5?s:t9):s+(t9-s)*u}}T9[nom]=new T.BufferAttribute(o,w,!!q.normalized)}
  for(const c9 of [0,1]){if(!L[c9].length)continue;const h=G[c9]=new T.BufferGeometry();for(const nom in T9)h.setAttribute(nom,T9[nom]);h.setIndex(new T.BufferAttribute(n+e>65535?new Uint32Array(L[c9]):new Uint16Array(L[c9]),1));if(GR[0]){let a=0;LL[c9].forEach((q,i)=>{if(q.length)h.addGroup(a,q.length,GR[i].materialIndex);a+=q.length})}h.boundingSphere=new T.Sphere(V(),9)}
  return {G,S,plus,n,T9}}
 O.bouts=(I,lieu)=>{const pere=new Map(),fond=i=>{let r=i,q;while((q=pere.get(r))!==undefined&&q!==r)r=q;while((q=pere.get(i))!==undefined&&q!==r){pere.set(i,r);i=q}return r},haut=new Map();for(let i=0;i<I.length;i+=3){const a=fond(I[i]);pere.set(a,a);for(const j of [I[i+1],I[i+2]]){const b=fond(j);if(b!==a)pere.set(b,a)}}
  for(const i of pere.keys()){const r=fond(i),[y,z]=lieu(i),h=haut.get(r)||[-9,9];h[0]=max(h[0],y);h[1]=min(h[1],z);haut.set(r,h)}let m=0;for(let i=0;i<I.length;i+=3){const h=haut.get(fond(I[i]));if(h[0]<1.06&&h[1]>.02)continue;I[m]=I[i];I[m+1]=I[i+1];I[m+2]=I[i+2];m+=3}const k=(I.length-m)/3;I.length=m;return k}
 const NR=128,centres={tete:[0,1.05],buste:[0,.28]},cran=(z,y,c)=>{let u=atan2(y-c[1],-z-c[0])/tau;u-=Math.floor(u);return min(NR-1,Math.floor(u*NR))}
 O.fond=(C,X,Y,k)=>dedans.fond(C,X,Y,k);O.dedansDe=(C,X,Y)=>C.d(X,Y)
 const uTrait={value:0},uLong={value:0},uSang={value:0},uTon9={value:new T.Color(0xffd9cc)}
 O.ton=c=>uTon9.value.setHex(c)
 O.matiereTrait=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{uTrait,uLong,uSang,uTon:uTon9},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform float uTrait,uLong,uSang;uniform vec3 uTon;void main(){float d=abs(q.x),t=q.y-uLong,a=step(t,0.)*exp(t*1.1)+exp(-t*t*900.)*2.6;float f=exp(-d*d*42.)*1.2+exp(-d*d*9.)*.16,n=.62+.38*sin(q.y*173.+sin(q.y*61.)*2.),r=smoothstep(.62*n,.20*n,d)*uSang*step(t,.02);vec3 c=(uTon*f+vec3(1.)*exp(-d*d*70.))*a*uTrait;gl_FragColor=vec4(linearToOutputTexel(vec4(vec3(.20,.004,.008),1.)).rgb*r+c,r);}'})
 const envers9=p=>{const u=R.software?null:p.crin?.u,cle=u||envers9,T9=envers9.T??=new WeakMap();let m=T9.get(cle);if(m)return m;m=new T.MeshPhongMaterial({side:T.BackSide,shininess:10,specular:0x181410,color:0xffffff});T9.set(cle,m)
  if(!u){m.color.setHex(p.traits?.cheveux??0x3a2418).multiplyScalar(.55);return m}
  m.customProgramCacheKey=()=>'envers29';m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);const I='#include ';s.vertexShader=s.vertexShader.replace(I+'<common>',I+'<common>\n'+crin9.sommet).replace(I+'<beginnormal_vertex>',crin9.normale).replace(I+'<begin_vertex>',crin9.place)
   s.fragmentShader=s.fragmentShader.replace(I+'<common>',I+'<common>\nvarying vec4 vBrin;varying float vAvance;uniform vec3 uTeint[10];uniform vec4 uEtat;').replace(I+'<color_fragment>','{float c9=floor(vBrin.w+.5),k9=smoothstep(.05,.95,vAvance);bool p9=c9>.5&&c9<1.5||c9>2.5&&c9<3.5;vec3 t9=p9?mix(uTeint[4],uTeint[5],k9):fract(fract(vBrin.y)*97.)<uEtat.x?uTeint[2]*mix(.72,1.,k9):mix(uTeint[0],uTeint[1],k9);diffuseColor.rgb=t9*.55;}')}
  return m};O.envers=envers9
 O.batir=function*(p){
  p.root.updateMatrixWorld(true);calerNu(p);const W0=p.body.matrixWorld.clone(),inv=W0.clone().invert(),qui=porteurs(p),L=[],D=[0,1].map(()=>({G:new T.Group(),D:[0,1,2,3].map(()=>new T.Matrix4()),F:[new T.Matrix4(),new T.Matrix4()],os:[],fixes:[],armes:[],pts:[[],[],[],[]]})),ext={tete:new Float32Array(NR),buste:new Float32Array(NR),cheveu:new Float32Array(NR)},segs=[],crin=p.crin,S={p,D,G:D.map(o=>o.G),muets:[],vifs:[],h:p.h}
  const cadre=o=>{for(let q=o;q;q=q.parent)if(q===p.head||q===p.face)return q;return null},invs=new Map(),relatif=o=>{const c=cadre(o);if(!c)return new T.Matrix4().multiplyMatrices(inv,o.matrixWorld);let i=invs.get(c);if(!i)invs.set(c,i=new T.Matrix4().makeTranslation(0,TETE,0).multiply(c.matrixWorld.clone().invert()));return new T.Matrix4().multiplyMatrices(i,o.matrixWorld)}
  if(crin&&!crin.a.pres&&typeof pasCrin9==='function')yield* pasCrin9(p,true)
  const visiter=(o,arme)=>{if(o===p.head||o===p.cape||o===p.eyes)return;if(o===p.sword||o===p.shield)arme=o;const cheveu=crin&&o===crin.mesh;if(!o.visible&&o!==p.face&&!cheveu)return
   if(o.isMesh&&(o.layers.mask&1)&&!o.layers.muet&&o.material.visible!==false){let g=o.geometry;if(cheveu)g=crin.film||crin.pres||crin.loin;if(g?.attributes?.position?.count>3)L.push([o,g,arme]);if(cheveu){if(g?.voile&&crin.voile)L.push([crin.voile,g.voile,null]);return}}
   for(const q of o.children)visiter(q,arme)}
  visiter(p.root,null)
  const noeud=(k,os,nu)=>{const L9=os.map((b,i)=>{const [g]=nu?rangNu(i):porteur(qui,b),q={matrixWorld:new T.Matrix4()};D[k].os.push([q,b,g]);return q});return L9}
  for(const [m,g,arme] of L){S.muets.push(m)
   if(arme){const c=p.hands.findIndex(o=>{for(let q=arme;q;q=q.parent)if(q===o.hand)return true;return false}),k=c<0?(relatif(m).elements[12]>=0?1:0):c,x=new T.Mesh(g,m.material);x.matrixAutoUpdate=false;x.castShadow=m.castShadow;x.receiveShadow=m.receiveShadow;x.frustumCulled=false;x.userData.quoi='arme';x.userData.garde=true;D[k].G.add(x);D[k].armes.push({x,m,ecu:arme===p.shield});continue}
   const s=m.isSkinnedMesh,visage=!s&&porteur(qui,m)[0]===1;let P,mort=null,cote=null,G9=null,rel=null,os=null;const n=g.attributes.position.count
   if(s){rel=m.skeleton.bones.map((b,i)=>{const [q,c]=nu29(p,m)?rangNu(i):porteur(qui,b);return {g:q,c,M:relatif(b)}});({P,mort,cote,G:G9,os}=O.figer(m,rel))}else{const e=relatif(m).elements,A=g.attributes.position;P=new Float32Array(n*3);for(let i=0;i<n;i++){const x=A.getX(i),y=A.getY(i),z=A.getZ(i);P[i*3]=e[0]*x+e[4]*y+e[8]*z+e[12];P[i*3+1]=e[1]*x+e[5]*y+e[9]*z+e[13];P[i*3+2]=e[2]*x+e[6]*y+e[10]*z+e[14]}}
   const [gm,cm]=s?[0,0]:porteur(qui,m),Q=new Float32Array(n);for(let i=0;i<n;i++){const c=cote?cote[i]:cm;Q[i]=c?c*.5:P[i*3]}
   const q=O.trancher(g,Q,mort),paire=[null,null];for(const k of [0,1])if(q.G[k]){let x;if(s){x=new T.SkinnedMesh(q.G[k],m.material);x.bindMode='detached';x.bind(new T.Skeleton(noeud(k,m.skeleton.bones,nu29(p,m)),m.skeleton.boneInverses),m.bindMatrix);}else{x=new T.Mesh(q.G[k],m.material);x.matrixAutoUpdate=false;D[k].fixes.push([x,m,gm]);if(crin&&(m===crin.mesh||m===crin.voile)){(D[k].poils??=[]).push(x);x.userData.poil=true}}
     paire[k]=x;x.castShadow=m.castShadow;x.receiveShadow=m.receiveShadow;x.renderOrder=m.renderOrder;x.frustumCulled=false;x.userData.quoi=m.name||(visage?'visage':'piece');x.userData.accessoire=!s&&!visage&&porteur(qui,m)[0]===0&&!!m.material.isMeshLambertMaterial;D[k].G.add(x)
     if(crin&&(m===crin.mesh||m===crin.voile)){const I9=q.G[k].index.array,J9=[],pr=i=>{const X=(c)=>i<n?P[i*3+c]:P[q.plus[i-n][0]*3+c];return X(1)<.96&&X(2)>.10&&abs(X(0))<.40};for(let i=0;i<I9.length;i+=3)if(!(pr(I9[i])&&pr(I9[i+1])&&pr(I9[i+2])))J9.push(I9[i],I9[i+1],I9[i+2]);if(J9.length<I9.length){O.bouts(J9,i=>i<n?[P[i*3+1],P[i*3+2]]:[P[q.plus[i-n][0]*3+1],P[q.plus[i-n][0]*3+2]]);const c=new T.BufferGeometry();for(const nom in q.G[k].attributes)c.setAttribute(nom,q.G[k].attributes[nom]);c.setIndex(new T.BufferAttribute(new I9.constructor(J9),1));c.boundingSphere=q.G[k].boundingSphere;x.userData.couche=c}}
     if(m===p.fig?.peau)(S.peaux??=[]).push([q.G[k],P,q.plus,n]);
     if(crin&&m===crin.mesh){const de9=g9=>{
       const I9=g9.index.array,J9=[],la9=i=>i>=n||abs(P[i*3])<.16;for(let i=0;i<I9.length;i+=3)if(la9(I9[i])||la9(I9[i+1])||la9(I9[i+2]))J9.push(I9[i],I9[i+1],I9[i+2]);const c=new T.BufferGeometry();for(const nom in g9.attributes)c.setAttribute(nom,g9.attributes[nom]);c.setIndex(new T.BufferAttribute(new I9.constructor(J9),1));c.boundingSphere=g9.boundingSphere;return c}
      const y=new T.Mesh(de9(q.G[k]),envers9(p));y.matrixAutoUpdate=false;y.frustumCulled=false;y.userData.garde=true;y.userData.quoi='revers';y.userData.couche=x.userData.couche&&de9(x.userData.couche);D[k].fixes.push([y,m,gm]);D[k].poils.push(y);y.userData.poil=true;D[k].G.add(y)}}
   if(!s&&g.attributes.position.usage===T.DynamicDrawUsage)S.vifs.push({m,g,q,v:g.attributes.position.version,paire,e:relatif(m).elements.slice()})
   {const poil=crin&&(m===crin.mesh||m===crin.voile);if(m!==p.fig?.vif&&m!==crin?.voile){const N=n,X=(i,c)=>{if(i<N)return P[i*3+c];const [a9,b9,u]=q.plus[i-N];return P[a9*3+c]+(P[b9*3+c]-P[a9*3+c])*u};if(!poil&&(!visage||m===p.fig?.peau)&&(s||visage||!m.material.isMeshLambertMaterial))for(let i=0;i<q.S.length;i+=2)segs.push([visage?1:0,-X(q.S[i],2),X(q.S[i],1),-X(q.S[i+1],2),X(q.S[i+1],1)]);for(let i=0;i<q.S.length;i+=2)for(const w of [0,.25,.5,.75,1]){const y=mix(X(q.S[i],1),X(q.S[i+1],1),w),z=mix(X(q.S[i],2),X(q.S[i+1],2),w),t9=visage||y>.80,R9=poil?ext.cheveu:t9?ext.tete:ext.buste,c=t9||poil?centres.tete:centres.buste;if(!t9&&!poil&&(y>.52&&abs(z)>.27))continue;const j=cran(z,y,c);R9[j]=max(R9[j],hypot(-z-c[0],y-c[1]))}}}
   {const pas9=max(1,Math.floor(n/520));for(let i=0;i<n;i+=pas9){if(mort?.[i])continue;const k=Q[i]>=0?1:0,gr=s?G9[i]:gm,b=s?m.skeleton.bones[os[i]]:m;v1.fromBufferAttribute(g.attributes.position,i);if(s)v1.applyMatrix4(m.bindMatrix).applyMatrix4(m.skeleton.boneInverses[os[i]]);D[k].pts[gr].push([b,v1.x,v1.y,v1.z])}}
   yield}
  const T8=O.modele.peau,lisser=(R9,n)=>{for(let t9=0;t9<n;t9++){const M9=R9.map((q,i)=>[R9[(i+NR-2)%NR],R9[(i+NR-1)%NR],q,R9[(i+1)%NR],R9[(i+2)%NR]].sort((a9,b9)=>a9-b9)[2]);R9=M9.map((q,i)=>(M9[(i+NR-1)%NR]+2*q+M9[(i+1)%NR])/4)}return R9}
  for(let i=0;i<NR;i++){const w=(i+.5)/NR*tau,s9=sin(w);let a9=ext.tete[i]||T8.tete[i];if(s9<-.2)a9=min(a9,.455/-s9);ext.tete[i]=a9;let b9=ext.buste[i]||T8.buste[i];b9=max(b9,min(T8.buste[i],b9+.02));if(s9<-.05)b9=min(b9,.385/-s9);if(s9>.4)b9=min(b9,.375/s9);ext.buste[i]=min(b9,.47)}
  ext.tete=lisser(ext.tete,1);ext.buste=lisser(ext.buste,7);const forme=(R9,c)=>Array.from(R9,(r9,i)=>{const w=(i+.5)/NR*tau;return [c[0]+r9*cos(w),c[1]+r9*sin(w)]})
  const tolle=p.outfit==='armure'&&(!p.corps||p.corps.fer.torse>0),bas=forme(ext.buste,centres.buste).map(([x,y])=>[x,min(y,.60)]),C=S.C=yield* dedans.contour([forme(T8.tete,centres.tete),bas]);yield;ext.visage=ext.tete.slice();for(let i=0;i<NR;i++)ext.tete[i]=max(ext.tete[i],ext.cheveu[i])
  const fer9=p.cloak?.userData?.palette?.[0],bord=yield* dedans.bordure(C,{segs,peau:p.skinMat.color,metal:tolle&&fer9?new T.Color(fer9.x,fer9.y,fer9.z):p.outfit==='armure'||!p.outfit?p.skinMat.color:new T.Color(0x7a4a2c)});C.jeter=[bord];yield
  for(const k of [0,1]){const d=k?-1:1,mis=(x,q)=>{x.matrixAutoUpdate=false;x.frustumCulled=false;x.castShadow=q==='bord';x.receiveShadow=true;x.userData.quoi=q;x.userData.garde=true;D[k].G.add(x);return x},g=yield* dedans.tailler(C,k?0:1,k);C.jeter.push(g);D[k].dedans=mis(new T.Mesh(g,dedans.matieres[k]),'creux');D[k].bord=mis(new T.Mesh(bord,dedans.matieresBord[k]),'bord');if(bord.userData.court)ombreCourte(D[k].bord,bord.userData.court);D[k].miroir=new T.Matrix4().set(0,0,d,0, 0,1,0,0, -1,0,0,0, 0,0,0,1);yield}
  for(const [gr,nom] of [[1,'tete'],[0,'buste']]){const P9=[],Q9=[],I9=[],c=centres[nom];for(let i=0;i<=NR;i++){const j=i%NR,w=(j+.5)/NR*tau,z=(ext[nom][j]||.02)+.010,y=c[1]+z*sin(w);for(const x of [-1,1]){P9.push(x*.012,y,-(c[0]+z*cos(w)));Q9.push(x,(1.62-y)/1.85)}}for(let i=0;i<NR;i++){const w=(i+.5)/NR*tau,r=ext[nom][i],y=c[1]+r*sin(w),z=r*cos(w);if(nom==='tete'?y<.665&&abs(z)<.30:y>.56)continue;const a9=i*2;I9.push(a9,a9+1,a9+2,a9+1,a9+3,a9+2)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P9,3));g.setAttribute('uv',new T.Float32BufferAttribute(Q9,2));g.setIndex(I9);const x=new T.Mesh(g,O.matiereTrait);x.matrixAutoUpdate=false;x.frustumCulled=false;x.renderOrder=8;x.userData.quoi='trait';x.userData.cadre=gr;D[0].G.add(x)}
  for(const [g,P,plus,n] of S.peaux||[]){const I9=g.index.array,J9=[],D9=i=>{const [a,b,u]=i<n?[i,i,0]:plus[i-n],X=c=>P[a*3+c]+(P[b*3+c]-P[a*3+c])*u,d=C.d(-X(2),X(1));return d>.045&&abs(X(0))<.29*Math.sqrt(max(0,1-(1-min(1,d/.30))**2))?d:0};const X9=(i,c)=>{const [a,b,u]=i<n?[i,i,0]:plus[i-n];return P[a*3+c]+(P[b*3+c]-P[a*3+c])*u};for(let i=0;i<I9.length;i+=3){const [a,b,e]=[I9[i],I9[i+1],I9[i+2]];const da=D9(a),db=D9(b),de9=D9(e),dans9=da&&db&&de9;if(dans9||max(da,db,de9)>.10){
     const ux=X9(b,0)-X9(a,0),uy=X9(b,1)-X9(a,1),uz=X9(b,2)-X9(a,2),vx=X9(e,0)-X9(a,0),vy=X9(e,1)-X9(a,1),vz=X9(e,2)-X9(a,2),nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=hypot(nx,ny,nz)||1;if(abs(nz)<.35*l&&max(da,db,de9)>.10||dans9&&-nx/l*(X9(a,0)>0?1:-1)>-nz/l-.12)continue}J9.push(a,b,e)}g.setIndex(new T.BufferAttribute(new I9.constructor(J9),1))}S.peaux=null
  S.ext=ext;yield* nouer(S);return S}
 O.batirTout=p=>{const k=O.batir(p);let r;while(!(r=k.next()).done);return r.value}
 const NB=2,NA=120,TB=17,NF=26,NFA=64,TF=10,NT=14,liens=O.liens={m:null},rose=new T.Color(0xe88f88),rose2=new T.Color(0xc05a58),rouge9=new T.Color(0x9c0a17),chair9=new T.Color(0xd9787f),c9a=new T.Color()
 {const n=NB*NA*(TB+1)+NF*NFA*(TF+1),g=new T.BufferGeometry(),I=[];for(const [k,nom,w] of [['P','position',3],['N','normal',3],['C','color',3],['R','ray',1]]){const q=liens[k]=new T.BufferAttribute(new Float32Array(n*w),w);q.setUsage(T.DynamicDrawUsage);g.setAttribute(nom,q)}
  let b=0;for(const [m,a,t9] of [[NB,NA,TB],[NF,NFA,TF]])for(let i=0;i<m;i++){for(let j=0;j<a-1;j++)for(let k=0;k<t9;k++){const o=b+j*(t9+1)+k;I.push(o,o+t9+1,o+1,o+1,o+t9+1,o+t9+2)}b+=a*(t9+1)}g.setIndex(I)
  const m=new T.MeshPhongMaterial({vertexColors:true,specular:0xffe9e4,shininess:70}),uEcran=liens.ecran={value:900};m.customProgramCacheKey=()=>'liens29'
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uEcran29:uEcran,uAmb29:dedans.commun.uAmb});s.vertexShader='attribute float ray;uniform float uEcran29;varying float vPx29;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n {float w9=max(.05,-(modelViewMatrix*vec4(position,1.)).z),p9=uEcran29*projectionMatrix[1][1]*.5/w9,r9=max(ray,step(1e-5,ray)*1.25/p9);transformed+=normal*(r9-ray);vPx29=r9*p9;}')
   s.fragmentShader='varying float vPx29;uniform vec3 uAmb29;\n'+s.fragmentShader.replace('#include <lights_phong_fragment>','#include <lights_phong_fragment>\n {float v9=1.6/max(.6,vPx29*vPx29);material.specularShininess=1./(1./shininess+v9);}').replace('#include <opaque_fragment>','{float nv=clamp(dot(normalize(vViewPosition),normal),0.,1.),b9=pow(1.-nv,2.2);outgoingLight=mix(outgoingLight,diffuseColor.rgb*uAmb29+reflectedLight.directSpecular,.38);outgoingLight+=diffuseColor.rgb*vec3(1.15,.30,.28)*b9*.40;}\n#include <opaque_fragment>')}
  liens.m=new T.Mesh(g,m);liens.m.frustumCulled=false;liens.m.castShadow=true;liens.m.receiveShadow=true;liens.m.visible=false;liens.m.name='liens29';ombreCourte(liens.m,null,[0,NB*(NA-1)*TB*6]);world.add(liens.m)}
 const tuyau=(L,b,t9,teinte)=>{const m=L.length,P9=liens.P.array,N9=liens.N.array,C9=liens.C.array,R9=liens.R.array;v3.set(.13,1,.07);for(let j=0;j<m;j++){const a=L[max(0,j-1)],c=L[min(m-1,j+1)],o0=L[j];v1.set(c[0]-a[0],c[1]-a[1],c[2]-a[2]);if(v1.lengthSq()<1e-12)v1.set(1,0,0);v1.normalize();v2.crossVectors(v1,v3);if(v2.lengthSq()<1e-6)v2.set(0,0,1);v2.normalize();v3.crossVectors(v2,v1).normalize();const r=o0[3],pr=(c[3]-a[3])/(hypot(c[0]-a[0],c[1]-a[1],c[2]-a[2])||1),l=1/hypot(1,pr);teinte(j/(m-1),c9a,j)
   for(let k=0;k<=t9;k++){const h=k/t9*tau,u=cos(h),w=sin(h),i=b+j*(t9+1)+k,o=i*3,nx=v2.x*u+v3.x*w,ny=v2.y*u+v3.y*w,nz=v2.z*u+v3.z*w;P9[o]=o0[0]+nx*r;P9[o+1]=o0[1]+ny*r;P9[o+2]=o0[2]+nz*r;N9[o]=(nx-v1.x*pr)*l;N9[o+1]=(ny-v1.y*pr)*l;N9[o+2]=(nz-v1.z*pr)*l;C9[o]=c9a.r;C9[o+1]=c9a.g;C9[o+2]=c9a.b;R9[i]=r}}}
 const lieu=(S,k,X,Y,Z,o=v1)=>{const w=ease(clamp((Y-.60)/.26)),D=S.D[k];o.set((k?-1:1)*Z,Y,-X);if(w<=0)return o.applyMatrix4(D.F[0]);if(w>=1)return o.applyMatrix4(D.F[1]);v8.copy(o).applyMatrix4(D.F[1]);return o.applyMatrix4(D.F[0]).lerp(v8,w)}
 O.lieu=lieu
 const nouer=function*(S){const C=S.C,de=(i,k)=>{const x=sin(i*127.1+k*311.7)*43758.5;return x-Math.floor(x)},pose=(X,Y,k,f)=>[X,Y,dedans.chair(C,X,Y,k)-f,...dedans.quel(C,X,Y,k)],TOURS=Array.from({length:8},(_,i)=>[cos(i*PI/4)*.034,sin(i*PI/4)*.034])
  const dans=(X,Y,m=.075)=>C.d(X,Y)>m&&[0,1].every(k=>{const z=dedans.chair(C,X,Y,k);return z>dedans.paroi(C,X,Y)+.05&&TOURS.every(([a,b])=>dedans.chair(C,X+a,Y+b,k)>z-.034)})
  const fil9=i=>{const tete=i<NT;let X=0,Y=0,U=0,W=0,n=0;do{X=tete?mix(-.24,.20,de(i,1+n*9)):mix(-.18,.20,de(i,1+n*9));Y=tete?mix(.93,1.33,((i+.5)/NT*.8+.2*de(i,2+n*9))):mix(.05,.60,((i-NT+.5)/(NF-NT)*.8+.2*de(i,2+n*9)));n++}while(!dans(X,Y)&&n<90);n=0
   do{const e=de(i,3)<.4?.15:.05;U=X+(de(i,4+n*7)-.5)*2*e;W=Y+(de(i,5+n*7)-.5)*2*e;n++}while(!dans(U,W)&&n<90);if(!dans(U,W)){U=X;W=Y}
   const gros=i%4===0,ra=gros?.036+.012*de(i,6):.017+.014*de(i,6);return {a:pose(X,Y,0,.050),b:pose(U,W,1,.050),r:gros?.0105+.004*de(i,7):.0034+.0044*de(i,7)**1.5,ra,rb:ra*mix(.75,1.2,de(i,13)),perle:de(i,8)<.62?[mix(.30,.70,de(i,9)),.007+.010*de(i,10)]:null,creux:.10+.20*de(i,11),biais:(de(i,12)-.5)*.22,tete}};S.fils=[];for(let i=0;i<NF;i++){S.fils.push(fil9(i));if(i%3===2)yield}
  S.boyaux=[[.06,.10],[-.05,.27]].map(([X,Y],i)=>({a:pose(X,Y,0,.03),b:pose(X+(i?.06:-.05),Y+(i?-.06:.05),1,.03),creux:i?.30:.55,onde:i?.10:.16,biais:i?-.10:.16}))}
 const ancre=(S,k,a,dz,O9)=>{const q=S.mou?.[k]?.find(m=>m.i===a[3]),w=a[4]||0;return lieu(S,k,a[0]+(q?q.o[0]*w:0),a[1]+(q?q.o[1]*w:0),a[2]+(q?q.o[2]*w:0)+dz).toArray(O9)}
 const relier=(S,v)=>{if(v>2.6&&S.noue29&&S.serre===undefined)return;S.noue29=v>2.6;liens.ecran.value=R.domElement.height;const L=[],A9=[0,0,0],B9=[0,0,0],Z9=S.sol9.elements,tendu=ease(clamp(v/.9)),na=[0,0,0],nb=[0,0,0],tour=v<.045||v>.30&&v<2.6||S.serre!==undefined?(S.tour29=(S.tour29||0)+1)&1:-1;let i9=0
  const courbe=(o,n,g9)=>{ancre(S,0,o.a,0,A9);ancre(S,1,o.b,0,B9);ancre(S,0,o.a,.1,na);ancre(S,1,o.b,.1,nb);const D9=hypot(B9[0]-A9[0],B9[1]-A9[1],B9[2]-A9[2]),h=D9*3.4;L.length=0
   for(let j=0;j<n;j++){let u=j/(n-1);if(!o.onde)u-=.125*sin(tau*u);if(g9!==undefined){const x=u-g9,w=x<0?g9:1-g9,y=abs(x)/w;u=g9+(x<0?-1:1)*w*mix(y*y*y,y,.22)}const v9=1-u,c0=v9*v9*v9,c1=3*v9*v9*u,c2=3*v9*u*u,c3=u*u*u,p=4*u*v9,w=o.biais*D9*p*(1+.4*sin(u*7)),q=[0,1,2].map(c=>c0*A9[c]+c1*(A9[c]+(na[c]-A9[c])*h)+c2*(B9[c]+(nb[c]-B9[c])*h)+c3*B9[c]);if(o.onde){const k=sin(PI*u)*o.onde*tendu*sin(u*13.5+o.biais*9);q[0]+=Z9[8]*k;q[2]+=Z9[10]*k}q[0]+=Z9[8]*w;q[2]+=Z9[10]*w;q[1]=max(level(q[0],q[2])+(o.onde?.036:.02),q[1]-o.creux*D9*p*(.55+.45*tendu));L.push([q[0],q[1],q[2],u,u])}return D9}
  let b=0;for(const o of S.boyaux){if(tour>=0&&(i9++&1)!==tour){b+=NA*(TB+1);continue}const D9=courbe(o,NA);for(let j=0;j<NA;j++){const u=j/(NA-1);L[j][3]=D9<.04?0:.031+.0062*abs(sin(u*44))+.012*abs(2*u-1)**5}tuyau(L,b,TB,(u,c)=>{const k=abs(sin(u*44));c.copy(rose2).lerp(rose,clamp(.15+k*1.1))});b+=NA*(TB+1)}
  for(const f of S.fils){if(tour>=0&&(i9++&1)!==tour){b+=NFA*(TF+1);continue}const p9=f.perle,D9=courbe(f,NFA,p9?.[0]),fin=clamp(1.22-D9*.62,.5,1),l0=min(.070,D9*.22);for(let j=0;j<NFA;j++){const u=L[j][3];if(D9<.12){L[j][3]=0;continue}const ea=Math.exp(-((max(0,u*D9-.040)/l0)**1.3)),eb=Math.exp(-((max(0,(1-u)*D9-.040)/l0)**1.3));let q=f.r*fin+(f.ra-f.r)*ea+(f.rb-f.r)*eb;{const e=min(u,1-u)*D9,b9=min(.040,(u<.5?f.ra:f.rb)*.95);q*=1+.45*Math.exp(-(((e-.048)/.017)**2));if(e<b9)q*=Math.sqrt(max(.0004,1-(1-e/b9)**2))}if(p9){const x=(u-p9[0])*D9/(p9[1]*1.35);if(abs(x)<1)q=max(q,mix(q,p9[1]*Math.sqrt(1-x*x),tendu*ease(clamp((1-abs(x))*3))))}L[j][3]=q}
   const V9=L.map(q=>q[4]);tuyau(L,b,TF,(_,c,j)=>{const u=V9[j],e=min(u,1-u)*D9,k=clamp((e-.055)/(f.tete?.13:.10));c.copy(chair9).lerp(rouge9,ease(k))});b+=NFA*(TF+1)}
  for(const k of ['P','N','C','R'])liens[k].needsUpdate=true}
 const J9=44,W9=1.76,JB=60,B0=-1.2,PB=.05
 O.suivre=()=>{const S=O.S;if(!S)return;const p=S.p,b9=!!S.W0;if(!b9){p.root.updateMatrixWorld(true);calerNu(p);S.W=[p.body.matrixWorld,m3.makeTranslation(0,-TETE,0).premultiply(p.face.matrixWorld)]}const [W0,W1]=S.W0?[S.W0,S.W1]:S.W;if(!S.ouvre)serrer(S,W0)
  for(const k of [0,1]){const o=S.D[k];o.F[0].multiplyMatrices(o.D[0],W0);o.F[1].multiplyMatrices(o.D[1],W1);for(const q of o.os)q[0].matrixWorld.multiplyMatrices(o.D[q[2]],q[3]||q[1].matrixWorld)
   const mettre=(x,A,B)=>{x.matrix.multiplyMatrices(A,B);x.matrixWorldNeedsUpdate=true};for(const q of o.fixes){const c9=S.cheveu;if(c9!==undefined&&q[0].userData.poil){q[0].visible=c9>0;if(c9<1){m1.copy(q[3]||q[1].matrixWorld).multiply(m2.makeScale(mix(.72,1,c9),mix(.80,1,c9),mix(.72,1,c9)));mettre(q[0],o.D[q[2]],m1);continue}}mettre(q[0],o.D[q[2]],q[3]||q[1].matrixWorld)}for(const q of o.armes)if(q.libre===undefined)mettre(q.x,o.D[2],q.base||q.m.matrixWorld)
   for(const x of o.G.children)if(x.userData.cadre!==undefined){x.matrix.copy(o.F[x.userData.cadre]);x.matrixWorldNeedsUpdate=true}mettre(o.dedans,o.F[0],o.miroir);mettre(o.bord,o.F[0],o.miroir)
   for(const m of [dedans.matieres[k],dedans.matieresBord[k]])m.userData.u.uTete.value.copy(o.miroir).invert().multiply(m1.copy(o.F[0]).invert()).multiply(o.F[1]).multiply(o.miroir)}
  for(const o of S.vifs){if(o.m.geometry!==o.g){const g=o.m.geometry,A9=g.attributes.position,n9=A9?.count||0,Q=new Float32Array(n9),e=o.e;if(n9<4)continue;for(let i=0;i<n9;i++)Q[i]=e[0]*A9.getX(i)+e[4]*A9.getY(i)+e[8]*A9.getZ(i)+e[12];const q=O.trancher(g,Q,null);for(const k of [0,1])if(o.paire[k]){const vieux=o.paire[k].geometry;o.paire[k].visible=!!q.G[k];if(q.G[k])o.paire[k].geometry=q.G[k];vieux.dispose()}o.g=g;o.q=q;o.v=A9.version;continue}
   const A=o.g.attributes;if(A.position.version===o.v)continue;o.v=A.position.version;for(const nom of ['position','normal']){const a=A[nom].array,T9=o.q.T9[nom],B=T9.array,n=o.q.n;B.set(a.subarray(0,n*3));o.q.plus.forEach(([i,j,u],e)=>{for(let c=0;c<3;c++)B[(n+e)*3+c]=a[i*3+c]+(a[j*3+c]-a[i*3+c])*u});T9.needsUpdate=true}}}
 const serrer=(S,W)=>{const E=W.elements;for(const k of [0,1]){const s=(k?1:-1)*S.fente,v=k?-(S.glisse||0):0;for(const M of S.D[k].D)M.makeTranslation(E[0]*s+E[4]*v,E[1]*s+E[5]*v,E[2]*s+E[6]*v)}}
 O.poser=S=>{if(O.S)O.finir();O.S=S;Object.assign(S,{an:[[0,0],[0,0]],va:[[0,0],[0,0]],ecart:0,fente:.0022,t:0,lent:1,ouvre:false,choc:[0,0],W0:null,calques:S.muets.map(m=>[m,m.layers])});for(const [m] of S.calques)m.layers=muet;for(const g of S.G){g.matrixAutoUpdate=false;world.add(g)}liens.m.visible=false;uGelee.value=uCoeur.value=uSang.value=0;O.suivre();return S}
 const rang9=(A,n,k)=>{let g=0,d=n-1;while(g<d){const x=A[k];let i=g,j=d;do{while(A[i]<x)i++;while(x<A[j])j--;if(i<=j){const w=A[i];A[i]=A[j];A[j]=w;i++;j--}}while(i<=j);if(j<k)g=i;if(k<i)d=j}return A[k]};O.rang9=rang9
 let L9=new Float32Array(1024);const bas9=(P,c,n,k)=>{const l=P.length;if(!l)return 0;if(L9.length<l)L9=new Float32Array(l*2);for(let i=0;i<l;i++){const q=P[i];L9[i]=q[1]*c-q[0]*n}return rang9(L9,l,Math.floor(l*k))}
 O.coucher=S=>{const p=S.p;for(const o of S.D)for(const x of o.poils||[])if(x.userData.couche){(S.debouts??=[]).push(x.geometry);x.geometry=x.userData.couche}p.root.updateMatrixWorld(true);calerNu(p);S.W0=p.body.matrixWorld.clone();S.W1=new T.Matrix4().makeTranslation(0,-TETE,0).premultiply(p.face.matrixWorld);const E=S.W0.elements,h=atan2(E[4],E[6]);S.h9=h;S.sol9=new T.Matrix4().makeRotationY(h).setPosition(E[12],p.floor,E[14]);S.loc9=S.sol9.clone().invert()
  {const m=p.cape.children.find(x=>x.isMesh&&x.visible&&x.geometry.index?.count>600);if(m&&p.cape.visible){const g=m.geometry,A=g.attributes.position,M=new T.Matrix4().multiplyMatrices(S.loc9,m.matrixWorld),Q=new Float32Array(A.count);for(let i=0;i<A.count;i++)Q[i]=v1.fromBufferAttribute(A,i).applyMatrix4(M).x;const q=O.trancher(g,Q,null);S.calques.push([m,m.layers]);m.layers=muet;S.pans=[0,1].map(k=>{if(!q.G[k])return null;const x=new T.Mesh(q.G[k],m.material);x.matrixAutoUpdate=false;x.frustumCulled=false;x.receiveShadow=true;x.userData.quoi='pan';S.D[k].G.add(x);x.matrix.copy(m.matrixWorld);x.matrixWorldNeedsUpdate=true;return {x,M:m.matrixWorld.clone()}})}}
  for(const k of [0,1]){const o=S.D[k],sx=k?1:-1;for(const q of o.os)q[3]=q[1].matrixWorld.clone();for(const q of o.fixes)q[3]=q[1].matrixWorld.clone();for(const q of o.armes)q.base=q.m.matrixWorld.clone()
   const pts=o.pts.map(L=>L.map(([b,x,y,z])=>{v1.set(x,y,z).applyMatrix4(b.matrixWorld).applyMatrix4(S.loc9);return [sx*v1.x,v1.y]}))
   o.T=[0,1].map(g=>{const H=new Float32Array(J9+1),X=new Float32Array(J9+1);for(let j=0;j<=J9;j++){const w=j/J9*W9,c=cos(w),n=sin(w);H[j]=bas9(pts[g],c,n,.05)}const H0=H[0];for(let j=1;j<=J9;j++)X[j]=X[j-1]+(H0-(H[j]+H[j-1])/2)*W9/J9;for(let j=0;j<=J9;j++){const w=j/J9*W9;H[j]=-(H[j]-H0)-H0*ease(clamp(w/.35))}return {H,X}})
   o.L=[null,null,...[2,3].map(g=>{const S0=(g===2?v1.setFromMatrixPosition(p.hands[k].shoulder.matrixWorld):v1.set(sx*.222,.036,0).applyMatrix4(S.W0)).clone().applyMatrix4(S.loc9),B=new Float32Array(JB+1),N9=pts[g].map(([x,y])=>[x-sx*S0.x,y-S0.y]);for(let j=0;j<=JB;j++){const w=B0+j*PB,c=cos(w),n=sin(w);B[j]=bas9(N9,c,n,.02)}return {S0,B,vide:!N9.length}})];o.A=[new T.Matrix4(),new T.Matrix4()]}}
 const lire9=(A,w,p9,w0=0)=>{const j=clamp((w-w0)/p9,0,A.length-1.001),i=Math.floor(j);return A[i]+(A[i+1]-A[i])*(j-i)}
 const placer=S=>{const o9=S.ouvert||0;for(const k of [0,1]){const o=S.D[k],sx=k?1:-1,cap=sx*CAP9[k]*o9,e9=sx*LOIN9*o9;for(const g of [0,1]){const w=S.an[g][k],A=o.A[g].makeRotationY(cap).multiply(m2.makeRotationZ(-sx*w)),x9=sx*(lire9(o.T[g].X,w,W9/J9)*.45+S.fente);A.elements[12]=e9+x9*cos(cap);A.elements[13]=lire9(o.T[g].H,w,W9/J9);A.elements[14]=-x9*sin(cap);o.D[g].multiplyMatrices(S.sol9,A).multiply(S.loc9)}
   {const q=S.pans?.[k];if(q){m1.makeRotationY(cap*.8);m1.elements[12]=e9*1.7;q.x.matrix.multiplyMatrices(S.sol9,m1).multiply(S.loc9).multiply(q.M);q.x.matrixWorldNeedsUpdate=true}}
   for(const g of [2,3]){const q=o.L[g],w=S.an[0][k],tour=cap*(g===3?.35:1)+(g===2?sx*O.bras9*o9:0);v1.copy(q.S0).applyMatrix4(o.A[0]);let b=g===3?w*.55:w*.8;if(!q.vide)while(b>-.9&&v1.y+lire9(q.B,b,PB,B0)<.004)b-=.02;q.b=b;m1.makeRotationY(tour).multiply(m2.makeRotationZ(-sx*b));m1.setPosition(v1);m1.multiply(m2.makeTranslation(-q.S0.x,-q.S0.y,-q.S0.z));o.D[g].multiplyMatrices(S.sol9,m1).multiply(S.loc9)}}}
 O.bras9=-.30;O.centres=centres;O.TETE=TETE
 O.refermer=(S,k)=>{S.serre=k}
 const FIN9=O.roule=[[.20,.15],[.35,.28]],CAP9=O.cap=[.23,.255],LOIN9=O.loin=.105
 O.avancer=(d,{u,tOuvre=3,tTombe=.95,couche=false,lent=1,chaud=1,trait=null,des=0}={})=>{const S=O.S;if(!S)return;S.t+=d;S.lent=lent;{const x=clamp((u-tTombe+.34)/.13),y=clamp((u-tTombe-.35)/.5);S.glisse=.036*(x*x*(3-2*x)+.25*sin(PI*x))*(1-ease(y))}dedans.commun.uMouille.value=ease(clamp((u-tOuvre)/1.2))
  if(couche&&!S.W0)O.coucher(S)
  if(u>=tOuvre&&S.W0&&!S.ouvre){S.ouvre=true;S.u0=u;dedans.eveiller(S);liens.P.array.fill(0);liens.m.visible=true;O.touche?.(S,'ouvre')}
  uLong.value=trait===null?mix(-.05,1.25,ease(clamp((u-.16)/.85))):mix(-.05,1.25,trait);uTrait.value=trait===null?chaud*(u<.14?0:1)*Math.exp(-max(0,u-tTombe)*1.7):trait<=0?0:trait<1?.8*chaud:uTrait.value*Math.exp(-d*5);uSang.value=ease(clamp(des?(u-des-.05)/.22:(u-.55)/.8))*(S.ouvre?clamp(1-(u-S.u0)*3):1);dedans.remuer(S,d,S.ouvre?u-S.u0:0)
  if(S.W0)for(const k of [0,1])for(const q of S.D[k].armes)if(q.ecu){if(!q.libre){q.libre=0;q.de=[V(),new T.Quaternion(),V()];m1.multiplyMatrices(S.loc9,q.base).decompose(...q.de)}q.libre+=d;const x=q.libre,e=ease(clamp(x/.62)),s=k?1:-1,w=.34*Math.exp(-max(0,x-.40)*3.4)*clamp(x*3),f9=x*15+x*x*5;v1.copy(q.de[0]).lerp(v2.set(s*(1.70+(S.large||0)),.118+.46*w,.20-(S.large||0)*1.1),e);v1.y+=.22*sin(PI*clamp(x/.5))*(1-e);q1.copy(q.de[1]).slerp(q2.setFromEuler(new T.Euler(PI/2+w*cos(f9),w*sin(f9),s*.6,'XZY')),e);m1.compose(v1,q1,q.de[2]);q.x.matrix.multiplyMatrices(S.sol9,m1);q.x.matrixWorldNeedsUpdate=true}
  if(des&&!S.bords9){const vu=u>=des+.32;for(const o of S.D)if(o.bord)o.bord.visible=vu;S.bords9=vu}
  {const clos=!S.ouvre||S.serre>.97;if(clos!==S.clos30){S.clos30=clos;for(const o of S.D){o.G.userData.large=!clos;const g=o.dedans?.geometry,n=g?.userData.sansBouche;if(n)g.setDrawRange(0,clos?n:Infinity)}}}
  if(!S.ouvre)S.fente=des&&u<des+.36?-.0012:mix(des?.0034:.0022,.0075,ease(clamp((u-des-(des?.36:.3))/1.6)))
  else if(S.serre!==undefined){const f9=1-S.serre;S.ouvert=f9;S.fente=mix(.0012,.0075,max(0,f9));for(const g of [0,1])for(const k of [0,1]){S.an[g][k]=max(0,FIN9[g][k]*f9);S.va[g][k]=0}if(S.serre!==S.serre0){S.serre0=S.serre;placer(S);if(f9>.001)relier(S,u-S.u0);else liens.m.visible=false}}
  else{const v=u-S.u0;S.ouvert=mix(S.ouvert||0,1,1-Math.exp(-d*3.4*ease(clamp(v/.45))));S.ecart=0;for(const g of [0,1])for(const k of [0,1]){const x=v-(g?0:.13)-k*.05,but=FIN9[g][k]*ease(clamp(x/.80));S.va[g][k]+=((but-S.an[g][k])*78-S.va[g][k]*11.5)*d;S.an[g][k]=max(0,S.an[g][k]+S.va[g][k]*d)}
   for(const k of [0,1])if(!S.choc[k]&&S.an[0][k]>FIN9[0][k]*.96){S.choc[k]=1;uGelee.value=max(uGelee.value,.10);O.touche?.(S,'choc',k)}
   uGelee.value*=Math.exp(-d*1.9);placer(S);relier(S,v);}
  }
 const pulse9=(x,c)=>Math.exp(-(((x-c)/.048)**2))
 O.finir=()=>{const S=O.S;if(!S)return;O.S=null;for(const g of S.G){world.remove(g);g.traverse(m=>{if(!m.isMesh)return;m.skeleton?.dispose?.();if(!m.userData.garde)m.geometry.dispose()})}for(const g of S.C?.jeter||[])g.dispose();for(const g of S.debouts||[])g.dispose();liens.m.visible=false;for(const [m,l] of S.calques)m.layers=l;O.range?.()}
 listeners.push((name,e)=>{if((name==='round'||name==='town')&&O.S)O.finir();if(name==='tick'&&O.S&&!fatal.S)O.avancer(e.d,{u:O.S.t,tOuvre:-1,couche:true});if(name==='draw'&&O.S)O.suivre()})
}
//@@ coupe-plate.js
'use strict'
const coupePlate={on:true,pret:false,modele:null}
if(!R.software&&typeof dedans==='object'&&dedans.matiere&&typeof tronc10==='object'){
 const Z=coupePlate,D=dedans,NT=192,CY=.30,BORD=.047,Y=tronc10.y,dehors=D.matiere(true),bords=D.matiere(false);Z.matieres=[dehors,bords]
 Z.charger=async()=>{const r=await fetch('section.txt?v=82');if(!r.ok)throw r.status;const s=atob((await r.text()).trim()),o=new Uint8Array(s.length);for(let i=0;i<s.length;i++)o[i]=s.charCodeAt(i);const M=D.lire(new Uint8Array(await new Response(new Blob([o]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()))
  const t9=await new Promise((ok,non)=>new T.TextureLoader().load('section.webp?v=82',ok,undefined,non));t9.colorSpace=T.SRGBColorSpace;t9.anisotropy=4;t9.minFilter=T.LinearMipmapLinearFilter;R.initTexture?.(t9);dehors.map=t9;dehors.needsUpdate=true;M.rayons=enRayons(M.contour.map(([x,y])=>[x,y-CY]));Z.modele=M;Z.pret=true}
 const combler=A=>{const n=A.length;let k0=A.findIndex(x=>x>0);if(k0<0)return A.fill(.36);for(let i=1;i<=n;i++){const k=(k0+i)%n;if(A[k]>0)continue;let a=i-1,b=i;while(!(A[(k0+b)%n]>0))b++;const u=A[(k0+a)%n],v=A[(k0+b)%n];for(let q=i;q<b;q++)A[(k0+q)%n]=mix(u,v,(q-a)/(b-a));i=b}return A}
 const lisser=(A,k)=>{const n=A.length;for(;k>0;k--){const B=A.slice();for(let i=0;i<n;i++)A[i]=(B[(i+n-1)%n]+2*B[i]+B[(i+1)%n])/4}return A}
 const enRayons=(P,ferme=true)=>{const A=new Float32Array(NT),m=P.length;for(let i=0;i<m-(ferme?0:1);i++){const a=P[i],b=P[(i+1)%m];for(let k=0;k<12;k++){const x=mix(a[0],b[0],k/12),y=mix(a[1],b[1],k/12),q=Math.round(atan2(x,y)/tau*NT+NT)%NT;A[q]=max(A[q],hypot(x,y))}}return lisser(combler(A),2)}
 const lireR=(A,a)=>{const u=(a/tau*NT+NT*2)%NT,i=u|0;return mix(A[i%NT],A[(i+1)%NT],u-i)}
 const large=(geos,y0=-.03,y1=.03)=>{const A=new Float32Array(NT);for(const g of geos){const P=g.attributes.position,I=g.index;for(let i=0;i<I.count;i++){const a=I.getX(i),y=P.getY(a);if(y-Y<y0||y-Y>y1)continue;const x=P.getX(a),z=-P.getZ(a),r=hypot(x,z),q=Math.round(atan2(x,z)/tau*NT+NT)%NT;if(r<.60)for(const k of [-1,0,1])A[(q+k+NT)%NT]=max(A[(q+k+NT)%NT],r)}}return lisser(combler(A),2)}
 const taille=(geos,sens)=>{const A=new Float32Array(NT);for(const g of geos){const P=g.attributes.position,I=g.index;for(let i=0;i<I.count;i+=3)for(let c=0;c<3;c++){const a=I.getX(i+c),b=I.getX(i+(c+1)%3);if(abs(P.getY(a)-Y)>.0025||abs(P.getY(b)-Y)>.0025)continue;for(let k=0;k<=6;k++){const x=mix(P.getX(a),P.getX(b),k/6),y=-mix(P.getZ(a),P.getZ(b),k/6),r=hypot(x,y),q=Math.round(atan2(x,y)/tau*NT+NT)%NT;if(r<.62)A[q]=max(A[q],r)}}}return lisser(combler(A),3)}
 const face=(k,A,peau,fer,B)=>{
  const M=Z.modele.moities[k],n=M.P.length/3,P=new Float32Array(n*3),N=new Float32Array(n*3),s=k?-1:1,G=new T.Group(),mettre=(o,g,nom,w,C=Float32Array)=>g.setAttribute(nom,new T.BufferAttribute(o instanceof C?o:new C(o),w))
  for(let i=0;i<n;i++){const x=M.P[i*3],y=M.P[i*3+1]-CY,a=atan2(x,y),r0=hypot(x,y),R0=lireR(Z.modele.rayons,a),R1=lireR(A,a*s),d=(R0-r0),r=r0*clamp((R1-BORD)/(R0-BORD),.5,1.5)*(d<BORD?1:1),z=M.P[i*3+2];P[i*3]=s*r*sin(a);P[i*3+1]=Y+s*z;P[i*3+2]=-r*cos(a);N[i*3]=s*M.N[i*3];N[i*3+1]=s*M.N[i*3+2];N[i*3+2]=-M.N[i*3+1]}
  {const g=new T.BufferGeometry();mettre(P,g,'position',3);mettre(N,g,'normal',3);mettre(M.U,g,'uv',2);mettre(M.G,g,'org',2);g.setIndex(new T.BufferAttribute(M.I,1));g.boundingSphere=new T.Sphere(V(0,Y,0),.7);const m=new T.Mesh(g,dehors);m.receiveShadow=true;G.add(m)}
  {const L=[{o:.014,z:-.066,n:[-1,0],c:null,k:.60,g:.05,pan:1},{o:.006,z:-.030,n:[-1,.05],c:null,k:.80,g:.05,pan:2},...D.profil],K=L.length,m9=NT,P9=[],N9=[],C9=[],L9=[],I9=[],alea9=(i,q)=>{const w=i/m9*tau;return sin(5*w+q*1.7)+.7*sin(11*w+q*2.9+1)+.5*sin(23*w+q*4.1+2)}
   for(let i=0;i<m9;i++){const a=i/m9*tau,R1=A[i];for(let q=0;q<K;q++){const p=L[q],r=(p.pan===1?min(R1,B[i]):p.pan?mix(R1,min(R1,B[i]),.55):R1)-p.o-(q>4?.0009*alea9(i,q>15?3:q>10?2:q>8?1:0):0),c=p.c?p.c[1]:[peau.r,peau.g,peau.b],v=p.k*(p.c?1+.06*sin(i*1.9+q*2.3)+.05*sin(i*4.7+q):p.pan&&fer?.86+.14*sin(i*.98):1);P9.push(r*sin(a),Y+s*p.z,-r*cos(a));N9.push(-sin(a)*p.n[0],s*p.n[1],cos(a)*p.n[0]);C9.push(c[0]*v,c[1]*v,c[2]*v);L9.push(p.g);if(q<K-1){const o=i*K+q,t9=((i+1)%m9)*K+q;s>0?I9.push(o,o+1,t9,o+1,t9+1,t9):I9.push(o,t9,o+1,o+1,t9,t9+1)}}}
   const g=new T.BufferGeometry();mettre(P9,g,'position',3);mettre(N9,g,'normal',3);mettre(C9,g,'color',3);mettre(L9,g,'luit',1);g.setIndex(I9);g.boundingSphere=new T.Sphere(V(0,Y,0),.7);const m=new T.Mesh(g,bords);m.receiveShadow=true;G.add(m)}
  G.name='coupe31';return G}
 const faits=new Map()
 Z.faces=(p,o)=>{if(!Z.on||!Z.pret)return null;const fer=!!o.ceintHaut,cle=(o.ceintHaut||o.haut).uuid,peau=fer?new T.Color(0x4c3426):p.skinMat.color;let F=faits.get(cle);if(!F){const A=taille([o.ceintHaut||o.haut]);F=[0,1].map(k=>face(k,A,peau,fer,large([k?o.ceintHaut||o.haut:o.ceintBas||o.bas],k?.03:-.085,k?.085:-.03)));F.rayons=A;F.large=large([o.ceintHaut||o.haut,o.ceintBas||o.bas]);if(faits.size>4)faits.clear();faits.set(cle,F)}return F}
}
//@@ dents.js
'use strict'
const dents29={on:true,L:[],m:null}
if(!R.software){
 const D=dents29,v1=V(),v2=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),m1=new T.Matrix4(),e9=new T.Euler(),TAILLE=.066
 const CHUTES=[[-.185,.80,.02,.60],[.175,1.02,.10,.66],[-.165,1.27,.16,.72],[.20,.62,.24,.58],[.88,1.40,.06,.70],[-.93,1.28,.14,.74],[.36,1.66,.20,.78]]
 const forme=()=>{const P=[],N=[],C=[],I=[],J=[],c=new T.Color(),blanc=new T.Color(0xfffdf4),collet=new T.Color(0xf0dcae),racine=new T.Color(0xe8cb98),rose=new T.Color(0xb9444c)
  const nappe=(nu,nv,f,teinte)=>{const o=P.length/3;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const p=f(i/nu,j/nv);P.push(...p);const e=1e-3,a=f((i/nu+e)%1,j/nv),b=f(i/nu,min(1,j/nv+e)),d=f(i/nu,max(0,j/nv-e));v1.set(a[0]-p[0],a[1]-p[1],a[2]-p[2]);v2.set(b[0]-d[0],b[1]-d[1],b[2]-d[2]);v1.cross(v2);if(v1.lengthSq()<1e-16)v1.set(0,j<nv/2?-1:1,0);v1.normalize();N.push(-v1.x,-v1.y,-v1.z);teinte(p,c);C.push(c.r,c.g,c.b)}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=o+j*(nu+1)+i;I.push(a,a+nu+1,a+1,a+1,a+nu+1,a+nu+2)}for(let j=0;j<nv;j+=4)for(let i=0;i<nu;i+=4){const a=o+j*(nu+1)+i,b=a+4,c=o+min(nv,j+4)*(nu+1)+i,d=c+4;J.push(a,c,b,b,c,d)}}
  const pu=(x,k)=>Math.sign(x)*Math.abs(x)**k
  nappe(28,20,(u,v)=>{const a=u*tau,b=(v-.5)*PI,cb=pu(cos(b),.62),sb=pu(sin(b),.7),x=pu(cos(a),.66)*cb*.50,z=pu(sin(a),.66)*cb*.43,h=sb>0?1:0,bos=h*.10*(cos(x*8.6)*-.5+.5)*(cos(z*9.6)*-.5+.5)*smooth9(sb)-h*.075*smooth9(sb);return [x*(1-.10*(sb<0?-sb:0)),sb*.40+bos,z*(1-.10*(sb<0?-sb:0))]},(p,c)=>c.copy(blanc).lerp(collet,clamp((-.18-p[1])/.22)))
  for(const s of [-1,1])nappe(16,14,(u,v)=>{const a=u*tau,t9=v,x=s*(.20+.13*sin(t9*2.2)-.05*t9),y=-.24-.92*t9,z=.03*sin(t9*3)*s,r=.215*(1-t9)**.62+.012;return [x+cos(a)*r*(t9>=1?0:1),y,z+sin(a)*r*1.15*(t9>=1?0:1)]},(p,c)=>c.copy(collet).lerp(racine,clamp((-.3-p[1])/.3)).lerp(rose,clamp((-.72-p[1])/.42)*.85))
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.userData.court=J;return g}
 const smooth9=x=>{const k=clamp(x*1.4);return k*k*(3-2*k)}
 const monter=()=>{const g=forme();{const P=g.attributes.position,N=g.attributes.normal,I=g.index.array;let s=0;for(let i=0;i<I.length;i+=3){const [a,b,c]=[I[i],I[i+1],I[i+2]].map(k=>V().fromBufferAttribute(P,k));s+=b.sub(a).cross(c.sub(a)).dot(V().fromBufferAttribute(N,I[i]))>0?1:-1}if(s<0)for(const L of [I,g.userData.court])for(let i=0;i<L.length;i+=3){const x=L[i+1];L[i+1]=L[i+2];L[i+2]=x}}
  const m=D.m=new T.InstancedMesh(g,new T.MeshPhongMaterial({vertexColors:true,specular:0xffffff,shininess:110,emissive:0x141210}),CHUTES.length);ombreCourte(m,g.userData.court);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.visible=false;m.count=0;m.name='dents29';world.add(m)}
 D.jaillir=(de,sol,liste=CHUTES,haut=0)=>{if(!D.on||!gore||!D.m)return;D.L=liste.slice(0,CHUTES.length).map(([x,z,t0,T9],i)=>{const p=V(x,.02,z).applyMatrix4(sol);p.y=level(p.x,p.z)+TAILLE*.42;return {de:de[x>0?1:0].clone(),but:p,t:-t0,T:T9,haut,v:null,q:new T.Quaternion().setFromEuler(e9.set(i*1.7,i*2.3,i)),ax:V(sin(i*3.1),cos(i*1.9),sin(i*5.3)).normalize(),repos:new T.Quaternion().setFromEuler(e9.set(0,i*2.17+.6,PI/2+.10*sin(i*4))).multiply(q1.setFromAxisAngle(v1.set(0,1,0),i*1.3)),pose:false,bond:0}});D.m.visible=true;D.m.count=0}
 D.avancer=d=>{const L=D.L;if(!L.length||!D.m.visible)return;let n=0,vifs=false;for(const o of L){if(!o.pose){vifs=true;o.t+=d;if(o.t<=0)continue;const u=o.t/o.T;if(u<1){const w9=o.haut?1-Math.exp(-u*130):0,k9=u+.085*w9*(1-u);o.p=v1.copy(o.de).lerp(o.but,k9).add(v2.set(0,4.9*o.T*o.T*k9*(1-k9),0)).addScaledVector(o.ax,.055*w9*(1-u)).clone()}else{const w=o.t-o.T,d1=.26,d2=.16,h=w<d1?.085*4*(w/d1)*(1-w/d1):w<d1+d2?.028*4*((w-d1)/d2)*(1-(w-d1)/d2):0,k=ease(clamp(w/(d1+d2)));o.p=o.but.clone();o.p.y+=h;v2.copy(o.but).sub(o.de).setY(0).normalize();o.p.addScaledVector(v2,.055*k);if(w>d1+d2)o.pose=true}
     q1.setFromAxisAngle(o.ax,d*13*(1-clamp((u-.8)/.5)));o.q.premultiply(q1);o.q.slerp(o.repos,u<.85?0:1-Math.exp(-d*16))}
    m1.compose(o.p,o.pose?o.repos:o.q,v2.setScalar(TAILLE));D.m.setMatrixAt(n++,m1)}
  if(vifs||D.m.count!==n){D.m.count=n;D.m.instanceMatrix.needsUpdate=true}}
 D.finir=()=>{D.L=[];if(D.m){D.m.visible=false;D.m.count=0}}
 listeners.push((name,e)=>{if(name==='round'||name==='town')D.finir();if(name==='tick'&&D.L.length&&!(typeof fatal==='object'&&fatal.S))D.avancer(e.d)})
 coulisses.file.push(monter)
}
//@@ stupeur.js
'use strict'
const stupeur29={on:true}
if(!R.software&&typeof figure==='object'&&figure.vivre&&typeof fatal==='object'&&typeof mines==='object'){
 const Z=stupeur29,E9=mines.humeur('calme'),h0=mines.humeur;mines.humeur=k=>k==='stupeur29'?E9:h0(k)
 const M=Z.mines={
  colere:{sf:1.0,sh:-.1,pb:.25,pg:-.05,pd:-.05,co:-.35,la:-.05,av:.15},
  vide:{sf:.15,sh:.15,pb:.05,co:-.10,la:-.10,av:.1},
  cherche:{sf:-.10,sh:.70,sa:.30,pg:-.25,pd:-.25,co:-.10,la:-.18,av:.2},
  louche:{sf:-.30,sh:.72,sa:.55,pg:-.35,pd:-.35,m:.010,lh:.002,lb:.003,la:-.40,co:-.15,av:.45},
  oups:{sf:-.60,sh:.80,pg:-.62,pd:-.62,m:.030,lh:.006,lb:.006,la:-.34,co:-.35,av:.35},
  horreur:{sf:-.85,sh:.78,pg:-.70,pd:-.70,m:.058,lh:.012,lb:.013,la:.06,co:-.70,av:.12,lg:.25},
  chute:{sf:-.9,sh:.72,pg:-.60,pd:-.60,m:.062,lh:.014,lb:.012,la:.02,co:-.55,av:.1,lg:.35},
  sonne:{sh:.9,sf:-.75,sa:.35,pg:-.20,pd:.02,m:.022,lh:.004,lb:.005,la:-.16,co:-.35,bi:.3,lg:.45},
  hebete:{sh:1.05,sf:-.80,pg:-.42,pd:-.42,m:.018,lh:.003,lb:.004,la:-.30,co:-.40,av:.2},
  las:{sh:.45,sf:-.90,pg:.20,pd:.34,m:.026,lh:.005,lb:.005,la:-.08,co:-.40,bi:.4,lg:.75},
  fini:{sh:.30,sf:-.80,pg:.46,pd:.62,m:.034,lh:.006,lb:.006,la:-.02,co:-.30,bi:.5,lg:1.0}}
 const partition=T9=>{const t=T9.tombe,o=T9.ouvre,c=T9.fin,f=T9.fendu;return [
  [0,'colere',0,.02,0,.40,0],[f*.52,'vide',0,.01,0,.42,0],[f+.62,'cherche',.17,.02,0,.40,0],[f+.98,'cherche',.02,.17,0,.40,0],[f+1.18,'louche',0,.10,.10,.34,0],[f+1.48,'louche',0,-.03,.165,.30,0],
  [t-.98,'oups',0,-.02,.13,.24,.4],[t-.52,'horreur',0,.03,0,.20,1],[t+.22,'chute',0,.10,0,.20,1],[t+1.28,'sonne',.05,.05,-.02,.34,0],[t+1.62,'hebete',-.02,.02,.05,.38,0],
  [o-.18,'hebete',0,-.03,.15,.30,0],[o+.10,'oups',0,0,.10,.24,.6],[o+.75,'hebete',0,0,.12,.30,.2],[o+1.7,'hebete',0,.04,.02,.36,0],[o+2.6,'las',0,.03,.05,.42,0],[c-2.2,'las',0,-.02,.03,.46,0],[c-1.3,'fini',0,.05,0,.50,0]]}
 const cils=T9=>[[T9.fendu+.26,.09],[T9.fendu+.43,.08],[T9.tombe-1.10,.08],[T9.tombe+1.42,.13],[T9.ouvre+1.35,.11],[T9.ouvre+2.35,.22]]
 const V9=mines.zero,pose={}
 Z.jouer=(S,p)=>{const o=p.fig,u=S.u,K=S.mimes29??=partition(S.T),C=S.cils29??=cils(S.T);let i=0;while(i+1<K.length&&u>=K[i+1][0])i++;const [t0,nom,x,y,l,q,tr]=K[i],A=M[nom],w=u-t0;for(const k in V9)E9[k]=A[k]||0
  if(tr){E9.m*=1+.10*tr*sin(u*53);E9.la+=.04*tr*sin(u*47);E9.sh+=.05*tr*sin(u*39)}
  let ferme=0;for(const [c,d9] of C){const z=(u-c)/d9;if(z>0&&z<2.2)ferme=max(ferme,z<1?ease(z):1-ease((z-1)/1.2))}S.clos29=ferme
  o.but='stupeur29';o.phase=1-t;const r=o.u.uRegard.value,d=min(.1,max(0,u-(S.vuM29??u)));S.vuM29=u;return {x,y,l,q,d,w}}
 const vivre0=figure.vivre;figure.vivre=(p,d)=>{const S=fatal.S;if(!Z.on||!S||p!==S.q||S.u<0||!(S.fend||S.mimes29)||!p.fig?.masque||S.saut){if(p.fig?.louche29){p.fig.louche29=0;p.fig.u.uPupille.value.w=0;if(p.fig.but==='stupeur29')p.fig.but='ko'}return vivre0(p,d)}
  const o=p.fig,g=Z.jouer(S,p),e=o.e,ferme=S.clos29;o.oeil[3]=9;o.oeil[0]=o.oeil[1]=0;if(ferme>0){E9.pg=mix(E9.pg,1,ferme);E9.pd=mix(E9.pd,1,ferme);const k=1-Math.exp(-g.d*60);e.pg=mix(e.pg,E9.pg,k);e.pd=mix(e.pd,E9.pd,k)}
  vivre0(p,g.d);const r=o.u.uRegard.value,k=1-Math.exp(-g.d*34);S.oeil29??=[r.x,r.y,0,r.w];const q=S.oeil29;q[0]+=(g.x-q[0])*k;q[1]+=(g.y-q[1])*k;q[2]+=(g.l-q[2])*k;q[3]+=(g.q-q[3])*(1-Math.exp(-g.d*14));r.x=q[0];r.y=q[1];r.w=q[3];o.u.uPupille.value.w=q[2];o.louche29=1}
}
//@@ coup-passage.js
'use strict'
const passage30={on:true}
if(!R.software&&typeof fatal==='object'&&fatal.manieres&&typeof fendu==='object'&&typeof apparat==='object'&&orages.outils13){
 const F=fatal,A=apparat,O=orages,Z=passage30,{etape,film,poser}=A.outils,{lin,cacher,naitre,PREMUL,voile}=O.outils13,{poudre,voute}=O
 const T9={trait:3.70,fendu:4.04,coques:1.46,tombe:5.80,ouvre:7.62,jour:4.72,haut:5.55,foule:12.10,rend:99,fin:14.5},LOIN=3.15,COTE=1.30,MARCHE=[6.7,11.9]
 let tour=typeof keep==='object'?keep.get('maniere29','classique'):'classique'
 const plat=(S,l,c)=>{const q=S.q,x=q.x+S.av[0]*l+S.dr[0]*c,z=q.z+S.av[2]*l+S.dr[2]*c;return hypot(x,z)<17.3&&abs(level(x,z)-q.floor)<.10},place=S=>{for(let l=.4;l<=LOIN+.6;l+=.35)if(!plat(S,l,COTE*S.camera9*min(1,l/LOIN)))return false;return true}
 const vu=(S,v,f)=>{const s=-S.cote,X=(x,y)=>[S.x+S.av[0]*x+S.dr[0]*y*s,S.z+S.av[2]*x+S.dr[2]*y*s];for(let k=1;k>.36;k-=.04){let bon=true;for(let i=1;i<=6&&bon;i++){const t9=k*i/6,[a9,b9]=X(mix(v[3],v[0],t9),mix(v[4],v[1],t9)),h=mix(v[5],v[2],t9);if(i>5&&hypot(a9,b9)>17.5||i>1&&level(a9,b9)-S.sol>h-.12)bon=false}if(bon)return k}return .36}
 const serrer=(k,[t9,x,y,z,a9,b9,c9,f,...r])=>[t9,mix(a9,x,k),mix(b9,y,k),mix(c9,z,k),a9,b9,c9,min(74,2*Math.atan(Math.tan(f*PI/360)/k)*180/PI),...r],plan=(S,nom,K,courbe,u)=>{const o=S.vus30??={};o[nom]??=K.reduce((m,v)=>min(m,vu(S,v.slice(1))),1);return courbe(o[nom]<1?K.map(v=>serrer(o[nom],v)):K,u)}
 const poignet=(W,E)=>[[2.94,W+3.02,E-1.42,.54,W-1.1,E-.50,1.04,43,.02,0],[3.40,W+2.86,E-1.34,.60,W-1.1,E-.50,1.10,43,.01,0],[3.60,W+2.80,E-1.32,.62,W-1.1,E-.50,1.10,43,0,0]]
 const profil=(S,q,G,d)=>{const vues=w=>[[0,q+.10+d*1.04*sin(w),G+d*1.04*cos(w),.74,q-.10,G,1.10,46,-.02,0],[.42,q+.75+d*1.04*sin(w),G+d*1.04*cos(w),.62,q+1.05,G,1.02,45,0,0],[1.24,q+.85+d*.97*sin(w),G+d*.97*cos(w),.56,q+1.15,G,1.0,44,0,0]];if(S.biais30===undefined){let m=0;for(const w of [0,.35,-.35,.7,-.7,1.0,-1.0,PI,PI-.5,PI+.5]){const k=min(...vues(w).map(v=>vu(S,v.slice(1))));if(k>m+.05){m=k;S.biais30=w}if(m>.93)break}}return vues(S.biais30)}
 const sonnera=()=>typeof bande18!=='object'||!bande18.fiches||!audioOn()||!!bande18.vives.passage
 const entier=p=>![...(p.corps?.perdu||[])].some(k=>/jambe|pied/i.test(k))
 const GESTE=film([0,{w:0}],[.07,{w:1,v:1,b:[.40,.05,-.56],a:[-.56,.02,-.12],l:[-.20,-.30],c:{rx:.34,pz:-.10,tx:-.26,bas:.12},s:[-.10,.40,.10,-.46]}],[.20,{b:[.70,-.20,-.16],a:[-.50,.06,-.26],l:[-1.05,-.52],c:{rx:.46,ry:-.12,pz:-.12,tx:-.34,bas:.22}}],
  [.40,{b:[.80,-.12,.12],a:[-.46,.10,-.34],l:[-2.05,-.16],c:{rx:.40,ry:-.24,pz:-.06,tx:-.30,bas:.33},s:[-.13,-.50,.15,.52]}],[.62,{c:{rx:.34,ry:-.22,pz:-.02,tx:-.24,bas:.30}}],[1.10,{c:{bas:.29}}],[2.86,{b:[.80,-.11,.10],l:[-2.02,-.15],c:{rx:.33,tx:-.22,bas:.285}}],
  [3.28,{b:[.60,.16,-.26],a:[-.52,.06,-.24],l:[-.95,.30],c:{rx:.06,ry:-.05,pz:0,tx:-.06,bas:.05},s:[-.08,-.18,.09,.16]}],[3.46,{b:[.46,.40,-.34],l:[-.30,1.02],c:{rx:-.04,ry:.10,tx:.02,bas:.03}}],
  [3.60,{v:1,b:[.84,-.06,-.10],a:[-.56,.02,-.16],l:[-1.42,-.66],c:{rx:.08,ry:-.20,tx:-.04,bas:.05}}],[3.78,{l:[-1.36,-.60],c:{rx:.05,ry:-.16}}],[5.40,{b:[.82,-.05,-.10]}],
  [MARCHE[0]-.10,{b:[.62,.0,-.18],a:[-.55,.05,-.20],l:[-.85,-.55],c:{rx:.0,ry:0,tx:.02,bas:0},s:null}],[MARCHE[1],{}],[T9.foule+.02,{v:1,b:[.52,.86,-.16],a:[-.62,.02,-.12],l:[-.12,1.34],c:{rx:-.06,tx:.14,bas:0},s:[-.09,.05,.11,-.05]}],[T9.foule+1.5,{}],[T9.fin-.55,{b:[.60,.06,-.24],l:[-.4,.35],c:{rx:0,tx:0}}],[T9.fin+.1,{}])
 const course=(S,u)=>S.long9*(1-(1-clamp(u/.50))**3.4)
 const mines9=t=>[[0,'colere',0,.02,0,.40,0],[.30,'vide',0,.01,0,.42,0],[T9.coques+.06,'oups',0,.06,0,.24,.5],[T9.coques+.42,'vide',.16,.02,0,.40,0],[T9.coques+.74,'cherche',-.17,.0,0,.40,0],[T9.coques+1.02,'cherche',.0,-.16,0,.40,0],[T9.coques+1.34,'ouf',0,.03,0,.44,0],
  [T9.trait+.02,'louche',0,.12,.06,.36,0],[T9.trait+.20,'louche',0,-.02,.165,.30,0],[T9.fendu+.16,'louche',0,-.10,.12,.28,.2],[t.tombe-.92,'oups',0,-.02,.13,.24,.4],[t.tombe-.50,'horreur',0,.03,0,.20,1],[t.tombe+.22,'chute',0,.10,0,.20,1],[t.tombe+1.28,'sonne',.05,.05,-.02,.34,0],[t.tombe+1.60,'hebete',-.02,.02,.05,.38,0],
  [t.ouvre-.18,'hebete',0,-.03,.15,.30,0],[t.ouvre+.10,'oups',0,0,.10,.24,.6],[t.ouvre+.75,'hebete',0,0,.12,.30,.2],[t.ouvre+1.7,'hebete',0,.04,.02,.36,0],[t.ouvre+2.6,'las',0,.03,.05,.42,0],[t.fin-2.2,'las',0,-.02,.03,.46,0],[t.fin-1.3,'fini',0,.05,0,.50,0]]
 const cils9=t=>[[T9.coques+.10,.10],[T9.coques+.30,.08],[T9.coques+.90,.08],[T9.coques+1.44,.20],[t.tombe-1.05,.08],[t.tombe+1.42,.13],[t.ouvre+1.35,.11],[t.ouvre+2.35,.22]]
 if(typeof stupeur29==='object'&&stupeur29.mines)stupeur29.mines.ouf={sf:.18,sh:.42,pb:.10,pg:.12,pd:.12,co:.75,la:.06,av:.05,m:.012,lh:.003,lb:.003}
 const HAUT=26,ciel=Z.ciel={m:null,u:{uVoile:voile,uK:{value:0},uL:{value:0},uJ:{value:0},uF:{value:1},uOr:{value:lin(0xffe0b0)},uBleu:{value:lin(0x8dbaf0)}}}
 naitre(()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,0,-1, 1,0,-1, -1,0,1, 1,0,1, -1,1,0, 1,1,0, -1,1,1, 1,1,1],3));g.setIndex([0,1,2,1,3,2,4,5,6,5,7,6])
  ciel.m=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:ciel.u,
   vertexShader:`varying vec3 q;void main(){vec3 p;if(position.y<.5){q=vec3(position.x*15.,position.z*130.,0.);p=(modelMatrix*vec4(q.x,${HAUT.toFixed(1)},q.y,1.)).xyz;}
    else{vec3 b=(modelMatrix*vec4(0.,0.,0.,1.)).xyz,v=b-cameraPosition;q=vec3(position.x,position.z,1.);p=b+normalize(vec3(-v.z,0.,v.x))*position.x*1.5+vec3(0.,position.z*${HAUT.toFixed(1)},0.);}gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
   fragmentShader:`varying vec3 q;uniform sampler2D uVoile;uniform float uK,uL,uJ,uF;uniform vec3 uOr,uBleu;void main(){
    if(q.z>.5){float x=abs(q.x),n=texture2D(uVoile,vec2(q.x*.35,q.y*.9)).r,a=(exp(-x*x*1700.)*.10+exp(-x*x*80.)*.036+exp(-x*x*7.)*.026*(.4+1.2*n))*smoothstep(0.,.03,q.y)*smoothstep(1.,.80,x)*uJ*uF;gl_FragColor=vec4(linearToOutputTexel(vec4(uOr*a,1.)).rgb,0.);return;}
    float n=texture2D(uVoile,q.xy*vec2(.021,.012)+.2).r-.5,e=texture2D(uVoile,q.xy*vec2(.052,.034)+.6).r-.5,h=texture2D(uVoile,q.xy*vec2(.105,.080)+.3).r-.5,l=abs(q.y),w=uK*6.4*smoothstep(uL,uL*.55,l),d=abs(q.x+n*.5)-w+(e*3.4+h*1.9)*min(1.7,w*.80),s=.10+w*.17;
    float dans=smoothstep(s,-s,d)*smoothstep(.02,.10,w),z=max(d,0.),bord=(exp(-z*z/(.012+w*w*.034))*.60+exp(-z*z/(.06+w*w*.30))*.28)*(1.-dans)*smoothstep(.02,.3,w),loin=exp(-max(0.,l-45.)*.014);
    vec3 c=mix(uOr*1.02,uBleu,smoothstep(.05,1.,-d/max(w*.70,.05)));gl_FragColor=vec4(linearToOutputTexel(vec4(mix(uOr*.70,c,loin)*dans+uOr*bord*max(0.,.62+e*1.5+h*1.0),1.)).rgb*uF,dans*uF);}`})));ciel.m.renderOrder=-6})
 const fendreCiel=S=>{const u=S.u,m=ciel.m;if(!m)return;const k=u<T9.trait-.16?0:1-etape(T9.jour+.5,T9.jour+2.0,u);m.visible=k>.003;if(!m.visible)return;const x=u-(T9.trait-.16),U=ciel.u;U.uK.value=.035*etape(0,.08,x)+.265*etape(.24,.56,x)+.70*ease(clamp((x-.45)/1.5));U.uL.value=14+150*(1-(1-clamp(x/.34))**2);U.uJ.value=(etape(.10,.24,x)*(1+.9*Math.exp(-max(0,x-.40)*5)))*(1-etape(T9.jour-.1,T9.jour+1.2,u));U.uF.value=k
  const l=S.Q[0]+.30;m.position.set(S.x+S.av[0]*l+S.dr[0]*S.Q[1]*S.cote,S.sol,S.z+S.av[2]*l+S.dr[2]*S.Q[1]*S.cote);m.rotation.y=S.h}
 const M=Z.maniere={nom:'passage',son:'passage',coup:3.45,T:T9,arcs:false,
  convient:S=>{const v=F.maniere29||(tour==='passage'?'passage':'classique');S.camera9=-S.cote;if(!Z.on||v!=='passage'||wire||S.p.weapon==='hands'||!entier(S.p)||!sonnera()||!place(S))return false;const q=S.q,x=(q.x-S.x)*S.av[0]+(q.z-S.z)*S.av[2];return poignet(x+LOIN,COTE).every(v=>vu(S,v.slice(1))>.55)},
  debut:S=>{S.mimes29=mines9(S.T);S.cils29=cils9(S.T);const p=S.p,q=S.q,o=(l,c)=>[q.x+S.av[0]*l+S.dr[0]*c*S.camera9,q.z+S.av[2]*l+S.dr[2]*c*S.camera9];F.degager?.([[...o(-1.9,0),...o(.6,.4)],[...o(.6,.4),...o(LOIN+2.4,COTE)]],.95)},
  contact:S=>{const p=S.p,x=p.x-S.x,z=p.z-S.z;S.l0=x*S.av[0]+z*S.av[2];S.c0=x*S.dr[0]+z*S.dr[2];S.long9=S.Q[0]+LOIN-S.l0;S.marche9=0;S.sillage9=0;let l=LOIN;while(l<LOIN+2.5&&plat(S,l+.9,COTE*S.camera9))l+=.25;S.libre9=l-LOIN},
  part:(S,u)=>ease(clamp((u-T9.trait)/(T9.fendu-T9.trait))),
  coques:S=>clamp((S.u-1.20)/.30)*.80,
  trace:S=>2.1*(1-etape(.10,.62,S.u)),
  allure:S=>{const u=S.u;if(u<.52)return mix(.95,.42,etape(.26,.52,u));const v=mix(mix(.42,.80,etape(1.18,1.50,u)),.30,etape(T9.trait-.16,T9.trait+.02,u));return mix(mix(v,.85,etape(T9.fendu+.30,T9.fendu+.90,u)),mix(.80,1,etape(T9.tombe+1.25,T9.tombe+1.9,u)),etape(T9.tombe-.05,T9.tombe+.35,u))},
  marche:(S,d=0)=>{if(S.u<0||S.long9===undefined)return;const p=S.p,u=S.u;if(u>MARCHE[0]&&S.libre9>.3){const o=S.va9??=[p.x,p.z];p.x=o[0];p.z=o[1];const fini=S.marche9>=S.libre9||u>MARCHE[1];p.h=S.h;p.dir=S.h;if(d&&!fini){const v=.62*etape(MARCHE[0],MARCHE[0]+.5,u)*(1-etape(MARCHE[1]-.5,MARCHE[1],u))*d;move(p,S.h,v);S.marche9+=v;o[0]=p.x;o[1]=p.z}p.root.position.x=p.x;p.root.position.z=p.z;return}
   const l=course(S,u),x=l/S.long9,m=(S.Q[0]-S.l0)/S.long9,w=Math.exp(-(((x-m)/.20)**2)),c=mix(S.c0,S.Q[1]*S.cote+COTE*S.camera9,ease(clamp((x-m*.6)/(1-m*.6))))+w*.42*S.camera9;p.x=S.x+S.av[0]*(S.l0+l)+S.dr[0]*c;p.z=S.z+S.av[2]*(S.l0+l)+S.dr[2]*c;p.h=S.h;p.dir=S.h;p.root.position.x=p.x;p.root.position.z=p.z},
  geste:S=>{const p=S.p;S.geste=poser(p,GESTE,S.u);if(p.gaucher&&S.geste){const q=S.geste,a9=q.a;q.a=[-q.b[0],q.b[1],q.b[2]];q.b=[-a9[0],a9[1],a9[2]];if(p.point)p.point[0]*=-1}},
  elan:(S,d)=>{const u=S.u;if(u>.62||!poudre.jette)return;const p=S.p,dense=pace?.leger>1?.5:1,l1=course(S,u);S.sillage9+=dense*(l1-(S.l9||0))*26;S.l9=l1;const v0=max(0,1-u/.5);while(S.sillage9>1){S.sillage9--;const s=Math.random()<.5?-1:1,b=Math.random()*.5,v=1.2+2.4*Math.random();poudre.jette(4,p.x-S.av[0]*b+S.dr[0]*s*.18,S.sol+.07,p.z-S.av[2]*b+S.dr[2]*s*.18,S.av[0]*v*.7*v0+S.dr[0]*s*v,.30+1.1*Math.random(),S.av[2]*v*.7*v0+S.dr[2]*s*v,.22+.34*Math.random(),1.0+1.0*Math.random(),0xe4e7ef,{w:.45,p:.24})}
   if(u>.34)S.uneFois('freine',()=>{for(let i=0;i<26*dense;i++){const h=(Math.random()-.5)*2.2,v=1.4+2.6*Math.random();poudre.jette(4,p.x+S.av[0]*.45,S.sol+.07,p.z+S.av[2]*.45,(S.av[0]*cos(h)+S.dr[0]*sin(h))*v,.4+1.3*Math.random(),(S.av[2]*cos(h)+S.dr[2]*sin(h))*v,.26+.32*Math.random(),1.0+.9*Math.random(),0xe4e7ef,{w:.45,p:.24})}})},
  vue:(S,{q,G,D,pr2,chute,courbe})=>{const O8=T9.ouvre+.80,u=S.u<O8?S.u:O8+min(2.18,S.u-O8)*1.284+max(0,S.u-O8-2.18),V=T9.tombe,W=q+LOIN,E=G+COTE,d=min(8.4,D(7.3,44)),r9=D(1.9,46)
   if(u<1.24)return plan(S,'profil',profil(S,q,G,d),courbe,u)
   if(u<2.94)return plan(S,'face',[[1.24,q-1.95,G+.30,1.50,q,G,1.50,40,0,0],[1.90,q-1.76,G+.24,1.54,q,G,1.54,39,0,0],[2.94,q-1.56,G+.14,1.60,q,G,1.60,37,0,0]],courbe,u)
   if(u<T9.trait-.10)return plan(S,'poignet',poignet(W,E),courbe,u)
   const large=[[T9.trait-.10,q-max(4.0,r9*1.15),G,.98,q,G,1.20,53,0,0],[T9.fendu+.40,q-max(3.8,r9*1.1),G,1.00,q,G,1.20,52,0,0]],k9=S.vu30??=vu(S,large[0].slice(1));
   return courbe([...(k9<1?large.map(v=>serrer(k9,v)):large),[T9.fendu+.98,q-pr2*1.04,G,1.60,q,G,1.58,43,0,0],...chute],u)},
  grue:(x,{S,q,G,PR,D,O8})=>{const b=ease(clamp(x*1.2)),R0=1.786*PR,e0=atan2(1.66,.66),A9=[q+1.0-R0*cos(e0),G,.15+R0*sin(e0)],r=clamp(D(2.9,42)/2.55,1,2.2),k9=S.fin30??=vu(S,[q+1.0-2.95*r,G-1.05*r,.98+.26*r,q+1.0,G,.9]),B9=[q+1.0-2.95*r*k9,G-1.05*r*k9,.98+.26*r],H9=sin(PI*b)*.35;return [O8+3.65+(x<.834?x*1.95:1.63+(x-.834)*12),mix(A9[0],B9[0],b)-(x>.834?(x-.834)*-1.1:0),mix(A9[1],B9[1],b),mix(A9[2],B9[2],b)+H9,mix(q+1.0,q+2.1,b),mix(G,G+.50,b),mix(.15,1.04,b),mix(41,42,x),0,0]},
  goutter:(S,d)=>{const u=S.u,v=typeof sangvif==='object'?sangvif:null;if(!v||!gore||u<3.47||u>3.64||!F.lire){S.fer9=null;return}const l=F.lire(S,S.p),L=l[6]||1,A9=k=>[l[0]+l[3]*L*k,l[1]+l[4]*L*k,l[2]+l[5]*L*k],b=A9(1),a9=S.fer9;S.fer9=b;if(!a9||d<=0)return;const V=b.map((x,i)=>(x-a9[i])/d),m=min(1,7/(hypot(...V)||1));S.goutte9=(S.goutte9||0)+d*190;while(S.goutte9>1){S.goutte9--;const k=.30+.70*Math.random(),e=.45*(.6+.5*Math.random());v.jeter(A9(k),V.map(x=>x*m*k*e+(Math.random()-.5)*.5),.005+.013*Math.random()**2)}},
  pierre:S=>{const q=S.Q[0],g=S.Q[1]*S.cote;F.onde29?.(S,S.x+S.av[0]*(q-.45)+S.dr[0]*g,S.z+S.av[2]*(q-.45)+S.dr[2]*g,1.05,{fentes:0,balaie:0,gerbe:false,nu:true});const n=pace?.leger>1?44:88;for(let i=0;i<n;i++){const l=mix(-2.6,5.4,Math.random()),s=i%2?1:-1,c=g+s*(.10+.12*Math.random()),v=(1.0+2.8*Math.random())*s,f=(Math.random()-.4)*1.0;poudre.jette(4,S.x+S.av[0]*(q+l)+S.dr[0]*c,S.sol+.08,S.z+S.av[2]*(q+l)+S.dr[2]*c,S.dr[0]*v+S.av[0]*f,.5+1.7*Math.random(),S.dr[2]*v+S.av[2]*f,.20+.32*Math.random(),1.1+1.1*Math.random(),i%4?0xe4e6ee:0xc9beb2,{w:.45,p:.30})}},
  lumiere:(S,G,L)=>{const u=S.u,U=voute.u;U.uTour.value=.20;U.uPlat.value=6;if(u<0)return;U.uOuvre.value=0;U.uBouche.value=mix(1,-.06,ease(clamp((u-T9.jour)/2.1)));if(voute.m)voute.m.visible=u<T9.jour+2.1;const k=ciel.u.uJ.value*ciel.u.uF.value;if(k>.01&&ciel.m?.visible){L[0]=[S.q.x+S.av[0]*.80,S.sol+2.9,S.q.z+S.av[2]*.80,0xffe2b8,1.2*k,7];G.soleil=(G.soleil||0)+.35*k}},
  pas:(S,d)=>{M.marche(S,d);M.elan(S,d);M.goutter(S,d);fendreCiel(S)},fin:()=>{if(ciel.m)ciel.m.visible=false}}
 {const vif=lookAlive;lookAlive=(p,d)=>{vif(p,d);const S=F.S;if(!S||S.maniere!==M||p!==S.p||!p.lids||S.u<.1)return;const k=etape(.1,.6,S.u)*(1-etape(T9.fin-1.2,T9.fin-.3,S.u));p.lids.mood.value.x=mix(p.lids.mood.value.x,.38,k);p.lids.lid.value.x=min(p.lids.lid.value.x,mix(1,.70,k))}}
 F.manieres.push(M);F.ciels.push(()=>ciel.m)
 listeners.push((nom,e)=>{if(nom!=='fatal')return;if(e.acte==='debut'&&F.S?.fend)F.dernier29=F.S.maniere?'passage':'classique';if(e.acte==='fin'){M.fin();if(F.dernier29){tour=F.dernier29==='passage'?'classique':'passage';F.dernier29=null;try{keep.set('maniere29',tour)}catch{}}}})
 if(typeof partie==='object')partie.communs?.add('maniere29')
 {const B=typeof bande18==='object'?bande18:null;if(B&&B.fiches){B.fiches.passage=[M.coup,19.2,1.24];const v0=B.aVenir;B.aVenir=()=>{const L=v0();const i=L.indexOf('final');if(i>=0&&(F.maniere29||tour)==='passage'&&!L.includes('passage'))L.splice(i,0,'passage');return L}}}
}
//@@
