// Les Heaumes : 16 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ capes.js
'use strict'
const metier={haut:.94,larg:v=>.32+.168*v,galon:.092,pas:2.4,toiles:new Map(),emblem:{v:.462,demi:.245}}
const pleine=c=>'#'+(c&0xffffff).toString(16).padStart(6,'0'),fondre=(a,b,k)=>{const f=q=>Math.round((a>>q&255)+((b>>q&255)-(a>>q&255))*k);return f(16)<<16|f(8)<<8|f(0)}
const luisance9=c=>((c>>16&255)*.3+(c>>8&255)*.59+(c&255)*.11)/255
const galons={
 entrelacs:{pas:4,trace(g,d){
  const brin=(s,a,b)=>{const chemin=()=>{g.beginPath();for(let i=0;i<=16;i++){const x=a+(b-a)*i/16,y=s*.6*sin(x*PI/2);i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()};g.lineCap='butt';d('ombre',.5);g.lineWidth=.82;chemin();d('fil',.9);g.lineWidth=.52;chemin();d('clair',1);g.lineWidth=.15;chemin()}
  brin(1,-2.02,2.02);brin(-1,-2.02,2.02);brin(1,-2.02,-1.05);brin(1,1.05,2.02);for(const x of [-1,1])perle9(g,d,x,0,.2)}},
 trefles:{pas:3.2,trace(g,d){for(const [x,s] of [[-.8,1],[.8,-1]]){g.save();g.translate(x,0);g.scale(1,s);for(const [enc,k,h,o] of [['ombre',1.22,.52,.05],['fil',1,.95,0]]){d(enc,h);g.beginPath();for(const [u,v,r] of [[0,-.42,.34],[-.36,.12,.3],[.36,.12,.3]]){g.moveTo(u+r*k,v+o);g.arc(u,v+o,r*k,0,tau)}g.fill();g.beginPath();g.moveTo(-.08*k,.1);g.lineTo(-.2*k,.86);g.lineTo(.2*k,.86);g.lineTo(.08*k,.1);g.fill()}d('clair',1);for(const [u,v] of [[-.08,-.5],[-.44,.04],[.28,.04]]){g.beginPath();g.arc(u,v,.11,0,tau);g.fill()}g.restore()}}},
 rinceau:{pas:3.6,trace(g,d){
  const tige=()=>{g.beginPath();for(let i=0;i<=16;i++){const x=-1.82+3.64*i/16,y=.42*sin(x*tau/3.6);i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()};g.lineCap='butt';d('ombre',.5);g.lineWidth=.36;tige();d('fil',.86);g.lineWidth=.2;tige()
  for(const [x,y,r] of [[-1.25,.42,-.9],[-.5,-.5,.75],[.55,-.42,2.3],[1.3,.5,-2.35]])for(const [enc,k,h] of [['ombre',1.25,.52],['fil',1,.95],['clair',.42,1]]){d(enc,h);g.save();g.translate(x,y);g.rotate(r);g.beginPath();g.ellipse(0,0,.46*k,.22*k,0,0,tau);g.fill();g.restore()}
  for(const x of [0,1.8,-1.8])perle9(g,d,x,x?.62:-.7,.15)}},
 flammes:{pas:2.2,trace(g,d){for(const [enc,k,h] of [['ombre',1.16,.52],['fil',1,.92],['clair',.52,1]]){d(enc,h);g.beginPath();g.moveTo(-.95*k,.86);g.bezierCurveTo(-.95*k,.1,-.2*k,.2,-.1,-.88*k);g.bezierCurveTo(.5*k,-.35*k,1*k,.2,.95*k,.86);g.closePath();g.fill()}}},
 grecque:{pas:3.2,trace(g,d){const clef=()=>{g.beginPath();[[-1.62,.72],[-1.2,.72],[-1.2,-.72],[.86,-.72],[.86,.3],[-.28,.3],[-.28,-.18],[.3,-.18]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.moveTo(-1.2,.72);g.lineTo(1.62,.72);g.stroke()};g.lineCap='square';g.lineJoin='miter';d('ombre',.5);g.lineWidth=.5;clef();d('fil',.92);g.lineWidth=.28;clef();d('clair',1);g.lineWidth=.08;clef()}},
 damier:{pas:2,trace(g,d){for(let i=0;i<2;i++)for(let j=0;j<2;j++)if((i+j)%2){d('ombre',.52);g.fillRect(i-1,j-.98,1,.98);d('fil',.93);g.fillRect(i-.94,j-.92,.88,.86);d('clair',1);g.fillRect(i-.84,j-.82,.5,.16)}else perle9(g,d,i-.5,j-.5,.17)}},
 cristaux:{pas:3,trace(g,d){for(const [enc,l,h] of [['ombre',.46,.5],['fil',.24,.9]]){d(enc,h);g.lineWidth=l;g.lineCap='butt';g.lineJoin='miter';g.beginPath();g.moveTo(-1.54,.74);g.lineTo(-.75,-.74);g.lineTo(0,.74);g.lineTo(.75,-.74);g.lineTo(1.54,.74);g.stroke()}for(const [x,y] of [[0,-.44],[-.75,.5],[.75,.5]])for(const [enc,l,h] of [['ombre',.22,.52],['clair',.11,1]]){d(enc,h);g.lineWidth=l;g.lineCap='round';g.beginPath();for(let a=0;a<3;a++){const c=cos(a*PI/3+PI/6)*.36,s=sin(a*PI/3+PI/6)*.36;g.moveTo(x-c,y-s);g.lineTo(x+c,y+s)}g.stroke()}}},
 etoiles:{pas:3.4,trace(g,d){for(const [enc,k,h] of [['ombre',1.2,.52],['fil',1,.94]]){d(enc,h);etoile9(g,-.85,.02,.72*k,.3*k,5);g.fill();g.beginPath();g.arc(.85,0,.6*k,.9,tau-.9);g.arc(1.12,0,.47/k,tau-1.15,1.15,true);g.closePath();g.fill()}d('clair',1);etoile9(g,-.85,.02,.34,.15,5);g.fill()}},
 mouchetures:{pas:2.4,trace(g,d){for(const [x,s] of [[-.6,1],[.6,-1]]){g.save();g.translate(x,0);g.scale(1,s);for(const [enc,k,h] of [['ombre',1.2,.52],['fil',1,.92]]){d(enc,h);g.beginPath();g.moveTo(0,-.62*k);g.quadraticCurveTo(.16*k,.2,.42*k,.8*k);g.lineTo(.14*k,.56);g.lineTo(0,.86*k);g.lineTo(-.14*k,.56);g.lineTo(-.42*k,.8*k);g.quadraticCurveTo(-.16*k,.2,0,-.62*k);g.fill();for(const [u,v] of [[0,-.8],[-.26,-.5],[.26,-.5]]){g.beginPath();g.arc(u,v,.12*k,0,tau);g.fill()}}g.restore()}}},
 soleils:{pas:3,trace(g,d){for(const [enc,k,h] of [['ombre',1.14,.52],['fil',1,.92]]){d(enc,h);g.beginPath();g.arc(0,.84,.62*k,PI,0);g.fill();for(let i=0;i<5;i++){const a=PI+PI*(i+.5)/5;g.beginPath();g.moveTo(cos(a-.17)*.74,.84+sin(a-.17)*.74);g.lineTo(cos(a)*1.5*k,.84+sin(a)*1.5*k);g.lineTo(cos(a+.17)*.74,.84+sin(a+.17)*.74);g.fill()}}d('clair',1);g.beginPath();g.arc(0,.84,.34,PI,0);g.fill();perle9(g,d,-1.5,-.5,.16);perle9(g,d,1.5,-.5,.16)}},
 flocons:{pas:2.9,trace(g,d){const branches=(l,r,barbes)=>{g.lineCap='butt';g.lineJoin='miter';g.lineWidth=l;g.beginPath();for(let a=0;a<6;a++){const h=a*PI/3+PI/2,c=cos(h),s=sin(h);g.moveTo(0,0);g.lineTo(c*r,s*r);for(const [k,q] of barbes)for(const f of [-1,1]){const b=h+f*.86;g.moveTo(c*k,s*k);g.lineTo(c*k+cos(b)*q,s*k+sin(b)*q)}}g.stroke()}
  for(const x of [-1.45,1.45])for(const [enc,k,h] of [[0xa9bddb,1.45,.5],[0x2b5ca3,1,.9],['clair',.42,1]]){d(enc,h);g.beginPath();g.moveTo(x-.20*k,0);g.lineTo(x,-.44*k);g.lineTo(x+.20*k,0);g.lineTo(x,.44*k);g.closePath();g.fill()}
  d(0xa9bddb,.5);branches(.27,.99,[[.55,.43]]);d(0x173c78,.9);branches(.155,.95,[[.55,.39],[.27,.20]]);d(0xf4f8ff,1);g.beginPath();g.arc(0,0,.115,0,tau);g.fill()}},
 losanges:{pas:2.3,trace(g,d){for(const [enc,k,h] of [['ombre',1.18,.52],['fil',1,.92],['joyau',.5,.99]]){d(enc,h);g.beginPath();g.moveTo(-.86*k,0);g.lineTo(0,-.84*k);g.lineTo(.86*k,0);g.lineTo(0,.84*k);g.closePath();g.fill()}for(const [x,y] of [[-1.15,-.62],[1.15,-.62],[-1.15,.62],[1.15,.62]])perle9(g,d,x,y,.15)}}
}
function perle9(g,d,x,y,r){d('ombre',.52);g.beginPath();g.arc(x,y,r*1.5,0,tau);g.fill();d('clair',1);g.beginPath();g.arc(x,y,r,0,tau);g.fill()}
function etoile9(g,x,y,R9,r9,n){g.beginPath();for(let i=0;i<n*2;i++){const a=-PI/2+i*PI/n,q=i%2?r9:R9;i?g.lineTo(x+q*cos(a),y+q*sin(a)):g.moveTo(x+q*cos(a),y+q*sin(a))}g.closePath()}
const bordures={azur:{g:'entrelacs'},pourpre:{g:'trefles'},foret:{g:'rinceau',fil:0xf0d48a},aurore:{g:'flammes',fond:0x7a2416,fil:0xffc65a},tournoi:{g:'grecque',fond:0x7d1a1e},echiquier:{g:'damier',fond:0x2a1c10},givre:{g:'cristaux',fond:0x1d4a80,fil:0xf4fbff},
 nuit:{g:'etoiles',fond:0x0a0d24,fil:0xffdf8c},hermine:{g:'mouchetures',fond:0x8c1420,fil:0xfff3dc},levant:{g:'soleils',fond:0x6d1712,fil:0xffcf5c},losange:{g:'losanges',fond:0x14503a,fil:0xffd873},
 hiver:{g:'flocons',fond:0xeef3fa,fil:0xd3e0f2}}
function toile9(S){return metier.toiles.get(S)?.pop()||[0,1].map(()=>{const c=document.createElement('canvas');c.width=c.height=S;return c.getContext('2d',{willReadFrequently:true})})}
function* tisser(S,q,sortie){
 const [C,H]=toile9(S),{haut,larg,galon:W}=metier,HS=haut*S,B=q.bord||bordures.azur,G=galons[B.g]||galons.entrelacs,pale=luisance9(q.main)>.6
 const fil=B.fil??q.hem,encres={fil,clair:fondre(fil,0xffffff,.5),ombre:fondre(B.fond??q.main,0x120a10,.68),fond:B.fond??fondre(q.main,pale?0x3a2a20:0x080a18,pale?.62:.5),joyau:q.second!==q.main?q.second:fondre(q.main,0xffffff,.3),bord:fondre(fil,0x5a3410,.12)}
 const deux=f=>{f(C,(e,h)=>{C.fillStyle=C.strokeStyle=pleine(encres[e]??e)});f(H,(e,h)=>{const n=Math.round(h*255);H.fillStyle=H.strokeStyle=`rgb(${n},${n},${n})`})}
 const X=(x,v)=>(.5+x/(2*larg(v)))*S,Y=v=>v*HS,droit=g=>g.setTransform(1,0,0,1,0,0)
 deux((g,d)=>{droit(g);g.globalAlpha=1;d(q.main,.3);g.fillRect(0,0,S,S)
  if(q.motif==='parti'){d(q.second,.3);g.fillRect(S/2,0,S/2,HS)}
  else if(q.motif==='raies'){d(q.second,.34);for(let i=0;i<7;i+=2)g.fillRect(S*(i+.5)/7.5,0,S/7.5,HS)}
  else if(q.motif==='damier'){d(q.second,.32);const n=5;for(let i=0;i<n;i++)for(let j=0;j<n+1;j++)if((i+j)%2)g.fillRect(S*i/n,HS*j/n,S/n,HS/n)}
  else if(q.motif==='pointe'){const V9=(a,b)=>{g.beginPath();g.moveTo(0,Y(a));g.lineTo(S/2,Y(a-.3));g.lineTo(S,Y(a));g.lineTo(S,Y(b));g.lineTo(S/2,Y(b-.3));g.lineTo(0,Y(b));g.closePath();g.fill()};d(q.second,.36);V9(.78,1.4);V9(.6,.66);V9(.48,.51)}
  else if(q.motif==='rayons'){for(let i=0;i<9;i++){d(q.second,.36);const a=PI*(1.03+i*.94/8.5),b=a+PI*.052;g.beginPath();g.moveTo(S/2,Y(1.02));g.lineTo(S/2+cos(a)*2*S,Y(1.02)+sin(a)*2*S);g.lineTo(S/2+cos(b)*2*S,Y(1.02)+sin(b)*2*S);g.fill()}d(encres.ombre,.4);g.beginPath();g.ellipse(S/2,Y(1),S*.17,HS*.15,0,0,tau);g.fill();d(q.second,.42);g.beginPath();g.ellipse(S/2,Y(1),S*.15,HS*.132,0,0,tau);g.fill()}
  else if(q.motif==='losange'){d(q.second,.34);const n=5,m=6;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const x=S*i/n,y=HS*j/m;g.beginPath();g.moveTo(x-S/n/2,y);g.lineTo(x,y-HS/m/2);g.lineTo(x+S/n/2,y);g.lineTo(x,y+HS/m/2);g.closePath();g.fill()}d('fil',.5);g.lineWidth=S/320;g.globalAlpha=.55;for(let i=-m-n;i<=m+n;i++)for(const q of [-1,1]){g.beginPath();g.moveTo(S*(i+.5)/n,0);g.lineTo(S*(i+.5+q*m)/n,HS);g.stroke()}g.globalAlpha=1}
 })
 yield
 const repere=(g,x,v,r=0,m=1)=>{const c=cos(r),s=sin(r),ax=S/(2*larg(v)),ay=HS;g.setTransform(ax*c*m,ay*s,-ax*s*m,ay*c,X(x,v),Y(v))}
 deux((g,d)=>{
  const semis=q.motif==='semis',e=semis?.155:.118;let n=0
  for(let j=0,v=.1;v<1-W*.9;v+=e*.86,j++)for(let i=-4;i<=4;i++){const x=(i+(j%2?.5:0))*e;if(abs(x)>larg(v)-W-.03)continue;repere(g,x,v);n++
   if(semis&&B.g==='mouchetures'){g.scale(.036,.036);d(q.second,.42);g.beginPath();g.moveTo(0,-.55);g.quadraticCurveTo(.16,.25,.46,.95);g.lineTo(.15,.66);g.lineTo(0,1.05);g.lineTo(-.15,.66);g.lineTo(-.46,.95);g.quadraticCurveTo(-.16,.25,0,-.55);g.fill();for(const [u,w] of [[0,-.86],[-.32,-.48],[.32,-.48]]){g.beginPath();g.arc(u,w,.15,0,tau);g.fill()}}
   else if(semis){g.scale(.03,.03);d(encres.ombre,.4);etoile9(g,.04,.08,1.16,.5,n%3?5:4);g.fill();d(q.second,.8);etoile9(g,0,0,.96,.4,n%3?5:4);g.fill()}
   else if(q.motif==='uni'||q.motif==='parti'){g.globalAlpha=g===C?.13:1;g.scale(.034,.034);d(0xffffff,.42);for(let a=0;a<4;a++){g.save();g.rotate(a*PI/2);g.beginPath();g.ellipse(0,-.56,.24,.44,0,0,tau);g.fill();g.restore()}g.beginPath();g.arc(0,0,.2,0,tau);g.fill();g.globalAlpha=1}
  }
  if(q.motif==='parti'){droit(g);d(encres.ombre,.45);g.fillRect(S/2-S*.008,0,S*.016,HS);d('fil',.85);g.fillRect(S/2-S*.004,0,S*.008,HS)}
 })
 yield
 const bordU=o=>{const L=[];for(let i=0;i<=20;i++){const v=(1-o)*i/20;L.push([-larg(v)+o,v])}for(let i=20;i>=0;i--){const v=(1-o)*i/20;L.push([larg(v)-o,v])}return L}
 const bande=(g,a,b)=>{droit(g);g.beginPath();bordU(a).forEach(([x,v],i)=>i?g.lineTo(X(x,v),Y(v)):g.moveTo(X(x,v),Y(v)));bordU(b).reverse().forEach(([x,v])=>g.lineTo(X(x,v),Y(v)));g.closePath();g.fill()}
 deux((g,d)=>{d('ombre',.34);bande(g,-.03,W+.006);d('bord',.8);bande(g,-.03,.014);d('ombre',.52);bande(g,.013,.0175);d('fond',.56);bande(g,.0165,W-.0165);d('ombre',.52);bande(g,W-.0185,W-.0135);d('fil',.9);bande(g,W-.0145,W-.004);d('clair',1);bande(g,W-.0108,W-.0078)})
 const mi=W/2+.0005,demi=(W-.037)/2,n1=Math.round((1-W-.05)/(demi*G.pas)),n2=max(3,Math.round((2*larg(1-mi)-2*W)/(demi*G.pas)))
 deux((g,d)=>{for(const s of [-1,1])for(let i=0,n=22;i<n;i++){const v=.03+(1-W-.05)*(i+.5)/n;repere(g,s*(larg(v)-W+.003),v,0,1);d('ombre',.42);g.beginPath();g.arc(-s*.001,0,.0125,0,tau);g.fill();d('fil',.86);g.beginPath();g.arc(0,0,.0092,0,tau);g.fill()}
  const L=larg(1-W)-W,n=Math.round(L*2/.04);for(let i=0;i<n;i++){const x=-L+2*L*(i+.5)/n;repere(g,x,1-W+.003);d('ombre',.42);g.beginPath();g.arc(0,-.001,.0125,0,tau);g.fill();d('fil',.86);g.beginPath();g.arc(0,0,.0092,0,tau);g.fill()}})
 yield
 for(const s of [-1,1]){
  const L=1-W-.03,p=L/n1;for(let i=0;i<n1;i++){const v=.03+p*(i+.5);deux((g,d)=>{repere(g,s*(larg(v)-mi),v,PI/2,s);g.scale(p/G.pas,demi);G.trace(g,d)});if(i%7===6)yield}
  yield
 }
 {const v=1-mi,L=larg(v)-W-.002,p=2*L/n2;for(let i=0;i<n2;i++){deux((g,d)=>{repere(g,-L+p*(i+.5),v);g.scale(p/G.pas,-demi);G.trace(g,d)});if(i%7===6)yield}}
 yield
 for(const s of [-1,1])deux((g,d)=>{const v=1-mi;repere(g,s*(larg(v)-mi),v);const r=W/2-.004;d('ombre',.52);g.fillRect(-r-.004,-r-.004,2*r+.008,2*r+.008);d('fil',.9);g.fillRect(-r,-r,2*r,2*r);d('fond',.56);g.fillRect(-r+.006,-r+.006,2*r-.012,2*r-.012)
  g.scale(r*.78,r*.78);for(const [enc,k,h] of [['ombre',1.12,.52],['fil',1,.93]]){d(enc,h);for(let a=0;a<8;a++){g.save();g.rotate(a*PI/4);g.beginPath();g.ellipse(0,-.62,(a%2?.16:.25)*k,(a%2?.3:.42)*k,0,0,tau);g.fill();g.restore()}}d('ombre',.52);g.beginPath();g.arc(0,0,.44,0,tau);g.fill();d('fil',1);g.beginPath();g.arc(0,0,.37,0,tau);g.fill();d('joyau',1);g.beginPath();g.arc(0,0,.27,0,tau);g.fill();d('clair',1);g.beginPath();g.arc(-.09,-.1,.08,0,tau);g.fill()})
 yield
 if(q.art&&!q.art.dessin){const c=S/22*(q.large||1),h=HS/22,carres=(g,o,dx=0,dy=0)=>{g.beginPath();q.art.forEach((l,y)=>[...l].forEach((k,x)=>{if(k==='#')g.rect(S/2+(x-5)*c-o+dx,(5+y)*h-o+dy,c+2*o,h+2*o)}))},or=q.or??fil,u=S/512
  deux((g,d)=>{droit(g);g.lineJoin='round';d(fondre(q.main,0x0c0810,.72),.36);carres(g,5*u);g.fill();d(fondre(or,0x3a1c08,.55),.6);carres(g,2.4*u);g.fill();d(or,.86);carres(g,.4*u);g.fill()
   g.save();carres(g,.2*u);g.clip();g.lineWidth=1.7*u;for(let i=-S;i<S;i+=5*u){d(fondre(or,0xffffff,.42),.98);g.globalAlpha=g===C?.5:1;g.beginPath();g.moveTo(i,0);g.lineTo(i+S*.8,S);g.stroke();d(fondre(or,0x7a4210,.4),.74);g.globalAlpha=g===C?.34:1;g.beginPath();g.moveTo(i+2.5*u,0);g.lineTo(i+2.5*u+S*.8,S);g.stroke()}g.globalAlpha=1;g.restore()})}
 deux((g,d)=>{droit(g);d('bord',.7);g.fillRect(0,HS,S,S-HS);const y0=S*.956,y1=S,t=S/8;d(fondre(fil,0x6a3a10,.45),.56);g.fillRect(0,y0,t+4,y1-y0);for(let k=-3;k<4;k++){const x=k*t/3;for(const [enc,a,b,h] of [['fil',.06,.9,.86],['clair',.3,.6,1]]){d(enc,h);g.beginPath();g.moveTo(x+a*t/3,y0);g.lineTo(x+b*t/3,y0);g.lineTo(x+b*t/3+t*.66,y1);g.lineTo(x+a*t/3+t*.66,y1);g.fill()}}})
 yield
 const SX=new Float64Array(S),CX=new Float64Array(S),SO=new Float64Array(S),CO=new Float64Array(S);for(let x=0;x<S;x++){SX[x]=sin(x*.071);CX[x]=cos(x*.071);const o=sin(x*.031)*2;SO[x]=sin(o);CO[x]=cos(o)}
 for(let y=0,i=0,A,Z,j=0;y<S;y++){
  const o1=sin(y*.043)*2,c1=cos(o1),s1=sin(o1),s2=sin(y*.057),c2=cos(y*.057)
  if(y%64===0){A=C.getImageData(0,y,S,64).data;Z=H.getImageData(0,y,S,64).data;j=0}
  for(let x=0;x<S;x++,i+=4,j+=4){let h=Z[j],k
   if(h<128){const w=((x+y&3)<2?1:-1)*((x-y&3)<2?1:.4),n=(SX[x]*c1+CX[x]*s1)*(s2*CO[x]+c2*SO[x]);k=1+.035*w+.03*n;h=max(8,min(118,h+7*w+4*n))}else k=1+.05*((x*2+y&7)<4?1:-1)
   sortie[i]=min(255,A[j]*k);sortie[i+1]=min(255,A[j+1]*k);sortie[i+2]=min(255,A[j+2]*k);sortie[i+3]=h}
  if((y&15)===15)yield
 }
 if(!metier.toiles.has(S))metier.toiles.set(S,[]);metier.toiles.get(S).push([C,H])
 if(q.art?.dessin){
  const m=metier.emblem,v0=q.large?10/22:m.v,k=1.12,hx=q.large?5/22*q.large*k*2*larg(v0):m.demi*k,hy=q.large?5/22*k:m.demi*k/.972,j0=max(0,Math.floor((v0-hy)*HS)),j1=min(Math.floor(HS*(1-W)),Math.ceil((v0+hy)*HS)),i0=max(0,Math.floor((.5-hx/(2*larg(v0-hy)))*S)),i1=S-i0,bw=i1-i0,bh=j1-j0,V9={W:bw,H:bh,x0:new Float64Array(bh),dx:new Float64Array(bh),y:new Float64Array(bh)}
  for(let j=0;j<bh;j++){const v=(j0+j+.5)/HS,l=2*larg(v)*k/hx;V9.dx[j]=l/S;V9.x0[j]=((i0+.5)/S-.5)*l;V9.y[j]=(v-v0)*k/hy}
  const B9=yield* brodeur12.coudre(q.art.dessin,V9,{drap:q.main});for(let j=0,o=0;j<bh;j++){let i=((j0+j)*S+i0)*4;for(let x=0;x<bw;x++,i+=4,o+=4){const a=B9.C[o+3];if(!a)continue;if(a===255){sortie[i]=B9.C[o];sortie[i+1]=B9.C[o+1];sortie[i+2]=B9.C[o+2];sortie[i+3]=B9.Z[o>>2]}else{const e=a/255;for(let c=0;c<3;c++)sortie[i+c]=sortie[i+c]*(1-e)+B9.C[o+c]*e}}}
 }
}
function drap9(tex){
 const m=new T.MeshPhongMaterial({map:tex,bumpMap:tex,bumpScale:.9,vertexColors:true,side:T.DoubleSide,specular:0xffffff,shininess:46}),u={uDoublure:{value:new T.Color(0x334477)},uFil:{value:new T.Color(gold)},uLoque:{value:0},uBas:{value:new Float32Array(24)}};m.userData.u=u
 m.alphaToCoverage=true
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u)
  s.vertexShader='attribute vec2 sale;varying vec2 vSale;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vSale=sale;')
  s.fragmentShader='#define HAUT9 '+metier.haut.toFixed(4)+'\nvarying vec2 vSale;uniform vec3 uDoublure,uFil;uniform float uLoque,uBas[24];float or9=0.,alpha9=1.;float hache9(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}\nfloat bruit9(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hache9(i),hache9(i+vec2(1.,0.)),f.x),mix(hache9(i+vec2(0.,1.)),hache9(i+vec2(1.,1.)),f.x),f.y);}\n'+chaleur31+'\n'+s.fragmentShader
   .replace('#include <map_fragment>',`vec4 lu9=texture2D(map,vMapUv);or9=smoothstep(.5,.58,lu9.a);
    if(!gl_FrontFacing&&vMapUv.y<.945){lu9.rgb=uDoublure*(.86+.5*fract(lu9.a*3.));or9=0.;}
    // L'étoffe arrachée : un bord irrégulier, usé, d'où pendent quelques fils. Des triangles coupés aux ciseaux se voyaient de près.
    if(uLoque>.01&&vMapUv.y<HAUT9+.001){float x9=clamp(vMapUv.x,0.,.9999),c9=x9*22.,f9=fract(c9),v9=vMapUv.y/HAUT9*22.;int i9=int(c9);float a9=uBas[i9],g9=uBas[max(i9-1,0)],d9=uBas[min(i9+1,21)],m9=f9<.5?mix(.5*(a9+g9),a9,smoothstep(0.,.42,f9)):mix(a9,.5*(a9+d9),smoothstep(.58,1.,f9));
     float k9=min(1.,m9*.6),e9=22.-m9+k9*((bruit9(vec2(x9*31.,3.7))-.5)*2.3+(bruit9(vec2(x9*97.,9.1))-.5)*1.1+(bruit9(vec2(x9*300.,5.3))-.5)*.35),q9=v9-e9,p9=clamp(fwidth(q9),1e-3,1.6),w9=fwidth(x9*260.); // p9, w9 : ce que couvre un point de l'écran, en carreaux et en fils
     if(m9>.02){float drap9=clamp(.5-q9/p9,0.,1.);
      if(drap9<1.){float n9=x9*260.,t9=hache9(vec2(floor(n9),1.7)),fil9=t9<.70?0.:clamp((.17-abs(fract(n9)-.5+.22*sin(v9*2.6+t9*40.)))/max(w9,.02)+.5,0.,1.)*clamp(((t9-.70)*7.-q9)/p9+.5,0.,1.)*clamp(1.6-w9*.9,0.,1.);
       alpha9=max(drap9,fil9);if(alpha9<.02)discard;lu9.rgb*=mix(.80,1.,drap9);or9*=drap9;}
      float u9=smoothstep(-.80,0.,q9)*drap9;lu9.rgb=mix(lu9.rgb,lu9.rgb*.52+vec3(.03),u9*(.55+.45*bruit9(vec2(x9*140.,v9*9.))));or9*=1.-u9;}}
    diffuseColor.rgb*=lu9.rgb;`)
   .replace('#include <color_fragment>',`#include <color_fragment>
    if(vSale.x+vSale.y>.01){float n9=bruit9(vMapUv*vec2(12.,14.))*.62+bruit9(vMapUv*47.)*.38,b9=.86*smoothstep(0.,.86,vSale.y*1.5-n9*.75),r9=smoothstep(.0,.13,vSale.x-n9*.92);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.085,.038)*(.75+.5*n9),b9);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.006,.012)*(.7+.6*n9),r9*.94);or9*=1.-max(b9,r9*.8);}`)
   .replace('#include <specularmap_fragment>','float specularStrength=or9*mix(.20,.66,smoothstep(.70,.86,lu9.a))+.03;')
   .replace('#include <lights_phong_fragment>','#include <lights_phong_fragment>\n material.specularColor=mix(vec3(1.),mix(uFil,lu9.rgb/max(.18,max(lu9.r,max(lu9.g,lu9.b))),or9),.8);')
   .replace('#include <bumpmap_pars_fragment>',T.ShaderChunk.bumpmap_pars_fragment.replace(/\)\.x/g,').a'))
   .replace('#include <opaque_fragment>','outgoingLight=chaleur31(outgoingLight,lu9.rgb,or9);\n#include <opaque_fragment>\ngl_FragColor.a=alpha9;')}
 m.customProgramCacheKey=()=>'cape31'
 return m
}
function cordon9(nx,ny){
 const L=[];for(let j=0;j<=ny;j++)L.push([0,j,1,j-(j===ny?1:0)]);for(let i=1;i<nx;i++)L.push([i,ny,i,ny-1]);for(let j=ny;j>=0;j--)L.push([nx,j,nx-1,j-(j===ny?1:0)])
 const K=6,N=nx+1,idx=[],uv=[],nb=N*(ny+1);L.forEach((_,r)=>{for(let k=0;k<K;k++)uv.push((r%2)*.125,.958+.04*k/(K-1));if(r<L.length-1)for(let k=0;k<K-1;k++){const a=nb+r*K+k,b=a+K;idx.push(a,b,a+1,a+1,b,b+1)}})
 const carreau=L.slice(1).map((_,r)=>r<ny?r*nx:r<ny+nx?(ny-1)*nx+(r-ny):(ny-1-(r-ny-nx))*nx+nx-1)
 return {K,n:L.length*K,idx,uv,carreau,noeuds:L.map(([i,j,p,q])=>[j*N+i,q*N+p]),rayon:.0135}
}
//@@ game.js
'use strict'
buildArena()
land.traverse(o=>{if(o.isMesh)o.userData.scenery=true})
const a=fighter(blue);let b=fighter(red);const fighters=[a,b]
const barrels=[[-4.2,-1.36],[3.57,2.38],[.5,-5.7],[-2.8,6.8],[8.6,-5.2],[-8.75,5],[-5.65,-9.6],[5.7,9.1],[-13.8,-5.9],[14.5,6.3],[1.53,14.23],[-1.53,-14.23]].map(([x,z])=>{
 let root=group(world),bar=group(root),base=group(root)
 if(R.software){shade(base,.51)
 cyl(bar,0,0,0,.395,.12,0x96471f,16)
 for(let s of [-1,1]){
  cyl(bar,0,s*.24,0,s>0?.343:.395,.42,0xb05d29,16,s>0?.395:.343)
  for(let i=0;i<16;i++){
   let n=group(bar);n.rotation.y=i*PI/8
   box(n,0,s*.24,-.364,.021,.38,.01,0x834326).rotation.x=.12*s
  }
  cyl(bar,0,s*.327,0,.382,.078,0x353048,16)
  cyl(bar,0,s*.437,0,.358,.046,0x61321f,16)
 }
 cyl(bar,0,0,0,.406,.067,0x46344a,16);cyl(bar,0,.463,0,.314,.02,0xd78b46)
 ring(base,0,0,.61,.039,0xffeb84,.037);batch(bar);bar.children[0].castShadow=true}
 return {x,z,root,bar,base,spawn:[x,z]}
})
let yaw=0,pitch=.155,zoom=6.64,stickX=0,stickZ=0,stick=null,guard=null,near=null,selection=null,bot=false,slow=1,paused=false,t=0,msg=0,last=0
let fingers=new Map(),keys=new Set(),buffered=null,free=false,oldPause=false,hitStop=0,ended=false,closing=0
let say=(s,d=1.36)=>{$('output').value=s;msg=d};const dist=(p,q)=>hypot(q.x-p.x,q.z-p.z),angle=(p,q)=>atan2(p.x-q.x,p.z-q.z)
let other=p=>p===a?b:a
const fight={},strays=[]
let rivalRest=.5
const journal15=[],noterFaute15=(ou,e)=>{const l=String(e?.stack||'').split('\n').find(q=>/[a-z0-9]+\.js/.test(q)&&!/three\.min/.test(q))||'',s=(ou+' : '+(e?.message??e)+' '+(l.match(/[a-z0-9.]+\.js[^ )]*/)||[''])[0]).slice(0,170),q=journal15.find(q=>q.s===s);if(q)q.n++;else if(journal15.length<12)journal15.push({s,n:1,j:Date.now()})}
const listeners=[],fautifs=new Set(),faute14=(f,name,e)=>{if(!document.body)throw e;noterFaute15(name,e);if(!fautifs.has(f)){fautifs.add(f);console.error(name,e)}}
if(typeof window==='object'&&window.addEventListener){window.addEventListener('error',e=>noterFaute15('page',e.error||e.message));window.addEventListener('unhandledrejection',e=>noterFaute15('promesse',e.reason))}
const dessiner15=()=>{try{draw()}catch(e){if(!document.body)throw e;noterFaute15('dessin',e);if(!fautifs.has(draw)){fautifs.add(draw);console.error('dessin',e)}}}
const signal=(name,data={})=>{
 const L=name==='tick'||name==='draw'||name==='step'?concernes14(name):listeners,n=listeners.length
 for(let i=0;i<L.length;i++)try{L[i](name,data)}catch(e){faute14(L[i],name,e)}
 if(L!==listeners)for(let i=n;i<listeners.length;i++)try{listeners[i](name,data)}catch(e){faute14(listeners[i],name,e)}
}
const oreilles14=new WeakMap(),files14={tick:null,draw:null,step:null},trace14={n:0,de:null,a:null,lus:0}
function concernes14(name){
 if(!vif14.on||!R.software&&!(typeof coulisses==='object'&&coulisses.pret))return listeners
 const T9=trace14,n=listeners.length;if(T9.n!==n||T9.de!==listeners[0]||T9.a!==listeners[n-1]){T9.n=n;T9.de=listeners[0];T9.a=listeners[n-1];T9.lus=0;files14.tick=files14.draw=files14.step=null}
 for(let k=0;T9.lus<n;T9.lus++){const f=listeners[T9.lus];if(oreilles14.has(f))continue;if(name!=='draw'||++k>12)return listeners;oreilles14.set(f,noms14(String(f)))}
 return files14[name]??=listeners.filter(f=>{const q=oreilles14.get(f);return !q||q.has(name)})
}
const sorte14=new Uint8Array(65536).fill(7);{const s=sorte14;s.fill(1,128);for(let c=0;c<=32;c++)s[c]=5;s[10]=6;for(const [a,b,v] of [[48,57,2],[65,90,1],[97,122,1]])s.fill(v,a,b+1);s[95]=s[36]=1;for(const c of '=!*&|?>+-/%^<.')s[c.charCodeAt(0)]=4;for(const c of '(){}[],;:~#@')s[c.charCodeAt(0)]=3}
function noms14(s){
 try{
  const K=[],suite=/^(?:[(,=:[!&|?{};+*%<>~^-]|=>|return|typeof|case|in|of|else|do)$/;let i=0,nl=false
  while(i<s.length){
   const G9=sorte14[s.charCodeAt(i)];if(G9===5||G9===6){if(G9===6)nl=true;i++;continue}const c=s[i];if(G9===3){K.push(['o',c,nl]);nl=false;i++;continue}
   if(c==='/'&&s[i+1]==='/'){while(i<s.length&&s[i]!=='\n')i++;continue}if(c==='/'&&s[i+1]==='*'){const j=s.indexOf('*/',i);if(s.slice(i,j).includes('\n'))nl=true;i=j+2;continue}
   let j=i+1,g='o';const av=K.length?K[K.length-1]:null
   if(G9<3){while(j<s.length&&(sorte14[s.charCodeAt(j)]<3||G9===2&&s[j]==='.'))j++;g=G9===2?'v':'n'}
   else if(c==='.'&&sorte14[s.charCodeAt(j)]===2){while(j<s.length&&sorte14[s.charCodeAt(j)]<3)j++;g='v'}
   else if(c==="'"||c==='"'){while(s[j]!==c){if(s[j]==='\\')j++;if(++j>s.length)return null}j++;g='c'}
   else if(c==='`'){let p=0;for(;;j++){if(j>=s.length)return null;if(s[j]==='\\'){j++;continue}if(!p&&s[j]==='`')break;if(!p&&s[j]==='$'&&s[j+1]==='{'){p=1;j++}else if(p){if(s[j]==='{')p++;else if(s[j]==='}')p--;else if(s[j]==='`'||s[j]==="'"||s[j]==='"')return null}}j++;g='v'}
   else if(c==='/'&&(!av||av[0]!=='v'&&av[0]!=='c'&&suite.test(av[1]))){let k=false;for(;;j++){if(j>=s.length||s[j]==='\n')return null;if(s[j]==='\\')j++;else if(s[j]==='[')k=true;else if(s[j]===']')k=false;else if(s[j]==='/'&&!k)break}j++;while(/[a-z]/.test(s[j]))j++;g='v'}
   else if(sorte14[s.charCodeAt(i+1)]===4)for(const o of ['===','!==','...','**=','&&=','||=','??=','>>>','=>','==','!=','&&','||','??','?.','++','--','+=','-=','*=','/=','%=','|=','&=','^=','<=','>=','**','<<','>>'])if(s.startsWith(o,i)&&!(o==='?.'&&/\d/.test(s[i+2]||''))){j=i+o.length;break}
   K.push([g,s.slice(i,j),nl]);nl=false;i=j}
  const m9=new Int32Array(K.length),pile=[];for(let k=0;k<K.length;k++){const [g,w]=K[k];if(g!=='o')continue;if(w==='('||w==='['||w==='{')pile.push(k);else if(w===')'||w===']'||w==='}'){const o=pile.pop();if(o===undefined)return null;m9[o]=k;m9[k]=o}}if(pile.length)return null
  const est=(k,w)=>k<K.length&&K[k][0]!=='c'&&K[k][1]===w
  let k=0;if(K[0][1]==='async'||K[0][1]==='function')return null;if(est(0,'('))k=1;const nom=K[k][0]==='n'?K[k][1]:'';if(!nom)return null
  k=est(0,'(')?m9[0]+1:1;if(!est(k,'=>'))return null;k++
  const noms=new Set(),texte=q=>q[1].slice(1,-1),egal=w=>w==='==='||w==='!=='||w==='=='||w==='!='
  for(let q=k;q<K.length;q++){
   if(K[q][0]!=='n'||K[q][1]!==nom||est(q-1,'.')||est(q-1,'?.')||(est(q-1,'{')||est(q-1,','))&&est(q+1,':'))continue
   if(egal(K[q+1]?.[1])&&K[q+2]?.[0]==='c')noms.add(texte(K[q+2]));else if(egal(K[q-1][1])&&K[q-2][0]==='c')noms.add(texte(K[q-2]))
   else if(est(q+1,')')&&est(q-1,'(')&&est(q-2,'includes')&&est(q-3,'.')&&est(q-4,']')){for(let j=m9[q-4]+1;j<q-4;j++)if(K[j][0]==='c')noms.add(texte(K[j]));else if(!est(j,','))return null}
   else return null}
  const coupe=(a,b,w)=>{const L=[];let d=a;for(let q=a;q<b;q++){if(m9[q]>q){q=m9[q];continue}if(est(q,w)){L.push([d,q]);d=q+1}}L.push([d,b]);return L}
  const vaut=(a,b)=>{
   if(a>=b)return null;for(let q=a;q<b;q++){if(m9[q]>q){q=m9[q];continue}if(est(q,'?')||est(q,'??')||est(q,'=>'))return null}
   let L=coupe(a,b,'||');if(L.length>1){let r=0;for(const [x,y] of L){const v=vaut(x,y);if(v===null)return null;if(v===1)return r===2?2:1;if(v===2)r=2}return r}
   L=coupe(a,b,'&&');if(L.length>1){let r=1;for(const [x,y] of L){const v=vaut(x,y);if(v===null)return null;if(v===0)return 0;if(v===2)r=2}return r}
   if(est(a,'!')){const v=vaut(a+1,b);return v===null||v===2?v:1-v}
   if(est(a,'(')&&m9[a]===b-1)return vaut(a+1,b-1)
   if(b-a===3&&egal(K[a+1][1])&&(K[a][1]===nom&&K[a][0]==='n'&&K[a+2][0]==='c'||K[a+2][1]===nom&&K[a+2][0]==='n'&&K[a][0]==='c'))return K[a+1][1][0]==='!'?1:0
   if(est(a,'[')&&est(m9[a]+1,'.')&&est(m9[a]+2,'includes')&&est(m9[a]+4,nom)&&m9[a]+6===b)return 0
   for(let q=a;q<b;q++){const [g,w]=K[q];if(g==='o'&&!/^(?:\.|\?\.|===|!==|==|!=|<|>|<=|>=|\+|-|\*|%|\[|\]|!)$/.test(w)||g==='n'&&(w===nom||/^(?:new|delete|await|yield|function|class|in|void)$/.test(w)))return null}
   return 2}
  const fini=a=>{
   if(est(a,'{'))return m9[a]+1;if(est(a,'if')){let q=fini(m9[a+1]+1);if(est(q,'else'))q=fini(q+1);return q}if(est(a,'for')||est(a,'while')||est(a,'switch'))return fini(m9[a+1]+1)
   if(est(a,'do')||est(a,'try'))throw 0
   for(let q=a;q<K.length;q++){if(est(q,';'))return q+1;if(est(q,'}'))return q;if(q>a&&K[q][2]&&(K[q][0]!=='o'||est(q,'{')||est(q,'!')||est(q,'++')||est(q,'--'))&&(K[q-1][0]!=='o'||est(q-1,')')||est(q-1,']')||est(q-1,'}')))return q;if(m9[q]>q)q=m9[q]}
   return K.length}
  const suivre=(a,b)=>{while(a<b){const r=une(a);if(r!==1)return r;a=fini(a)}return 1}
  const une=a=>{
   if(est(a,';'))return 1;if(est(a,'{'))return suivre(a+1,m9[a])
   if(est(a,'if')){const v=vaut(a+2,m9[a+1]);if(v===null)return 0;const x=m9[a+1]+1,y=fini(x),z=est(y,'else')?y+1:0;if(v===0)return z?une(z):1;if(v===1)return une(x);const p=une(x),q=z?une(z):1;return !p||!q?0:p===2&&q===2?2:1}
   let b=fini(a);if(est(b-1,';'))b--
   if(est(a,'return'))return b===a+1||vaut(a+1,b)!==null?2:0
   if((est(a,'const')||est(a,'let'))&&K[a+1][0]==='n'&&est(a+2,'='))return vaut(a+3,b)===null?0:1
   return vaut(a,b)===null?0:1}
  return (est(k,'{')?suivre(k+1,m9[k]):vaut(k,K.length)===null?0:1)?noms:null
 }catch(e){return null}
}
let rivalPlan=null,skill=1,roam=null,manner=null,wire=null
const autre33=p=>!!p.fil33||!!wire&&!wire.equipe&&p===b
let sunAt=null,stage=null
const lens={x:0,y:0,z:0,fov:0,dusk:0,tempo:1}
const keep={get:(k,d)=>carnet.lire(partie.clef(k))??d,set(k,v){carnet.ecrire(partie.clef(k),v)}}
const niveaux={ecuyer:.4,chevalier:.7,duel:1,maitre:1.08,legende:1.16};let niveau=keep.get('niveau','chevalier');if(!niveaux[niveau])niveau='chevalier'
skill=niveaux[niveau]
const forceDe=c=>min(1.2,c.skill*({ecuyer:.6,chevalier:.84}[niveau]||niveaux[niveau]))
const pages14=new Map(),ici14=sel=>{let e=pages14.get(sel);if(!e||e.isConnected===false)pages14.set(sel,e=$(sel));return e}
const brouillon14={on:false,mots:new Map()},setText=(sel,s)=>{if(brouillon14.on&&(sel==='#hitLabel'||sel==='#gripLabel')){brouillon14.mots.set(sel,s);return}let e=ici14(sel);if(e.textContent!==s)e.textContent=s}
const brouiller15=()=>{const tout=updateHud,B=brouillon14;if(B.pose)return;B.pose=true;updateHud=()=>{B.on=true;try{tout()}finally{B.on=false;for(const [sel,s] of B.mots)setText(sel,s);B.mots.clear();B.relever?.()}}
 const o=$('#releve');if(!o||typeof o.toggleAttribute!=='function'||typeof o.hasAttribute!=='function')return;let voulu=o.hidden;B.relever=()=>{if(o.hasAttribute('hidden')!==voulu){o.toggleAttribute('hidden',voulu);$('output')?.classList?.toggle('tu15',!voulu)}}
 Object.defineProperty(o,'hidden',{configurable:true,get:()=>voulu,set(v){voulu=!!v;if(!B.on)B.relever()}})}
document.addEventListener('DOMContentLoaded',brouiller15)
const cacher14=(sel,oui)=>{const e=ici14(sel);if(e.hidden!==oui)e.hidden=oui}
const styler14=(e,k,v)=>{const o=e.ecrit14??={};if(o[k]!==v){o[k]=v;e.style.setProperty(k,v)}},dire14=(e,k,v)=>{const o=e.ecrit14??={};if(o[k]!==v){o[k]=v;e.setAttribute(k,v)}}
const pointerGuard=()=>guard!==null||keys.has('ShiftLeft')||keys.has('ShiftRight')
const controls=()=>{let x=stickX,z=stickZ
 if(stick===null){
  x=+(keys.has('KeyD')||keys.has('ArrowRight'))- +(keys.has('KeyA')||keys.has('KeyQ')||keys.has('ArrowLeft'))
  z=+(keys.has('KeyS')||keys.has('ArrowDown'))- +(keys.has('KeyW')||keys.has('KeyZ')||keys.has('ArrowUp'))
 }
 let size=hypot(x,z)
 return {strength:clamp((size-.09)/.91),dir:yaw+atan2(-x,-z)}
}
let ended9=null
let elapsed=0,limitSeconds=0,track=typeof Audio==='function'?new Audio('fanfare.mp3'):null
if(track){track.loop=true;track.preload='auto';track.volume=.48;track.preservesPitch=true}
function music(){
 if(!track||paused||muted||document.hidden||!track.paused)return
 track.play().then(audioStatus,()=>{audioStatus();if(!audioOn())say('Touche le haut-parleur pour activer le son')})
}
function scoreStep(d){
 if(!closing)elapsed+=d
 const intensity=max(typeof misere==='function'?max(misere(a),misere(b)):1-min(a.hp,b.hp)/maxHP,limitSeconds?ease((elapsed-limitSeconds+38)/38):0)
 if(track&&abs(track.playbackRate-(.93+.26*intensity))>.01)track.playbackRate=.93+.26*intensity
 roar.value=max(0,roar.value-d*1.14);roar.banner=max(0,roar.banner-d*.5)
 if(!closing&&!juge9&&bot&&limitSeconds&&elapsed>=limitSeconds){closing=typeof souffle==='object'&&souffle.on?1.9:.55;cancelAim()}
}
let sound,master,muted=false,noise=null,confirmSound=true
function audioOn(){return !!sound&&!!master&&!muted&&sound.state==='running'}
function audioStatus(){
 const btn=$('#audio'),active=audioOn()||!!(track&&!track.paused&&!muted)
 const label=active?'Couper le son':'Activer le son'
 btn.classList.toggle('off',!active)
 btn.setAttribute('aria-label',label)
 btn.setAttribute('aria-pressed',String(active))
 btn.title=label
}
function audioReady(){
 audioStatus()
 if(!audioOn()||!confirmSound)return
 confirmSound=false
 tone(493,740,.18,'triangle',.135)
 tone(985,1108,.14,'sine',.045)
}
function limiteur(s){
 if(!s.createDynamicsCompressor)return s.destination
 const c=s.createDynamicsCompressor(),g=s.createGain()
 for(const [k,v] of [['threshold',-4],['knee',3],['ratio',20],['attack',.002],['release',.12]])c[k].value=v
 g.gain.value=limiteur.rend;c.connect(g);g.connect(s.destination);return c
}
limiteur.rend=.79
function enableAudio(explicit=false){
 if(muted)return
 music()
 if(audioOn()){audioReady();return}
 confirmSound=true
 try{
  if(!sound||sound.state==='closed'||!master){
   try{if(window.navigator?.audioSession)window.navigator.audioSession.type='playback'}catch{}
   const Audio=window.AudioContext||window.webkitAudioContext
   sound=typeof depart==='object'&&depart.oreille?.state&&depart.oreille.state!=='closed'?depart.oreille:new Audio()
   noise=null;master=sound.createGain();sound.sortie=limiteur(sound)
   master.gain.value=1.55;master.connect(sound.sortie)
   sound.onstatechange=audioReady
  }
  const resume=sound.state==='running'?null:sound.resume()
  let prime=sound.createBufferSource()
  prime.buffer=sound.createBuffer(1,1,sound.sampleRate);prime.connect(master);prime.start(0)
  audioReady()
  if(resume)resume.then(audioReady,()=>audioStatus())
  if(explicit&&!audioOn())window.setTimeout(()=>{
   if(!muted&&!audioOn())say('Son en pause · touche le haut-parleur',2)
  },850)
 }catch{
  audioStatus()
  if(explicit&&(!track||track.paused))say('Audio indisponible dans ce navigateur',2)
 }
}
function wakeAudio(e){
 if((!audioOn()||track?.paused)&&!muted&&!e.target?.closest?.('#audio'))enableAudio()
}
for(const type of ['pointerdown','pointerup','touchend','click']){
 document.addEventListener(type,wakeAudio,{capture:true,passive:true})
}
function toggleAudio(){
 if(audioOn()||track&&!track.paused){
  muted=true;track?.pause();if(master)master.gain.value=0
 }else{
  muted=false
  if(master)master.gain.value=1.55
  confirmSound=true;enableAudio(true)
 }
 audioStatus()
}
function tone(freq,end,len,type='sine',amp=.1){
 if(!audioOn()||!(amp>2e-4))return
 freq=max(1,freq);end=max(1,end)
 let now=sound.currentTime,o=sound.createOscillator(),gain=sound.createGain(),k=.997+.006*Math.random()
 freq*=k;end*=k;amp*=.9+.2*Math.random();o.type=type;o.frequency.setValueAtTime(freq,now);o.frequency.exponentialRampToValueAtTime(end,now+len)
 gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(amp,now+.006);gain.gain.exponentialRampToValueAtTime(.0001,now+len)
 o.connect(gain);gain.connect(master);o.start();o.stop(now+len+.01)
}
let grains13=null;const souffle13=()=>grains13??=Float32Array.from({length:48000},()=>Math.random()*2-1)
function foley(freq,end,len,amp){
 if(!audioOn()||!(amp>2e-4))return
 freq=max(1,freq);end=max(1,end)
 if(!noise){
  const x=souffle13();noise=sound.createBuffer(1,x.length,48000);noise.getChannelData(0).set(x)
 }
 freq*=.94+.12*Math.random();end*=.94+.12*Math.random();amp*=.88+.24*Math.random()
 let src=sound.createBufferSource(),filter=sound.createBiquadFilter(),gain=sound.createGain(),now=sound.currentTime
 src.loop=true;src.buffer=noise;filter.type='bandpass';filter.Q.value=.95
 filter.frequency.setValueAtTime(freq,now);filter.frequency.exponentialRampToValueAtTime(end,now+len)
 gain.gain.setValueAtTime(.0001,now);gain.gain.linearRampToValueAtTime(amp,now+len*.21);gain.gain.exponentialRampToValueAtTime(.0001,now+len)
 src.connect(filter);filter.connect(gain);gain.connect(master);src.start(now,Math.random()*.99);src.stop(now+len+.01)
}
function stepSound(p){foley(p.floor?490:1160,182,.113,.083);tone(p.floor?180:84,57,.09,'sine',.043)}
function clang(){tone(976,860,.29,'triangle',.086);tone(1653,1608,.39,'sine',.076);foley(3300,480,.14,.24)}
function upgrade(p,pad){
 const previous=p.weapon
 equip(p,pad.type);signal('take',{p,pad,previous})
 pad.root.visible=false;pad.ready=t+1.3
 rackDisplay(pad,previous,p);pad.root.visible=false
 if(!fight.remue?.('reprise',p)){tone(388,1040,.32,'triangle');tone(582,1560,.39);foley(3100,500,.16,.12)}
 say(weaponStats[p.weapon].name+'  ·  '+weaponStats[p.weapon].damage+' dégâts',1.45)
}
const grain9=(make,geometry,material,n)=>{const list=Array.from({length:n},()=>{const m=R.software?make():new T.Object3D();if(!R.software)m.material={opacity:0,color:new T.Color(0x961629)};m.visible=false;return m});if(!R.software){const all=list.all=new T.InstancedMesh(geometry,material,n);all.frustumCulled=false;all.count=0;world.add(all)}return list}
const flecks=grain9(()=>egg(world,0,0,0,1,1,1,0x981323,6),new T.SphereGeometry(1,6,4),new T.MeshPhongMaterial({color:0xffffff,shininess:30}),80)
const stains=grain9(()=>{let m=shade(world,.05,.89);m.material.color.setHex(0x961629);return m},new T.CircleGeometry(1,14),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.8,depthWrite:false}),28)
function drawBits(){
 for(const list of [flecks,stains]){const all=list.all;if(!all)continue;let n=0
  for(const m of list)if(m.visible){m.updateMatrix();all.setMatrixAt(n,m.matrix);all.setColorAt(n++,m.material.color)}
  if(n||all.count){all.count=n;all.instanceMatrix.needsUpdate=true;if(all.instanceColor)all.instanceColor.needsUpdate=true}}
}
listeners.push(name=>{if(name==='draw')drawBits()})
let particleIndex=0,stainIndex=0
function burst(p,h,kind,y=1.26){
 const dirt=kind==='dust',spark=kind==='block',mild=kind==='mild'
 for(let j=0;j<(dirt?8:13);j++){
  const m=flecks[particleIndex++%flecks.length]
  let a=h+(Math.random()-.5)*(dirt?tau:3.3),v=.65+Math.random()*3.43
  m.visible=true;m.position.set(p.x+.36*sin(h),p.floor+(dirt?.13:y),p.z+.36*cos(h))
  m.material=material(spark?(j%2?gold:0xfffce0):mild?(j%2?0xffffff:0xffe08a):dirt?0xf9bd76:j%2?0xa6091b:0xda1524)
  m.userData={vx:-v*sin(a),vz:-v*cos(a),vy:Math.random()*(dirt?1.8:3.55)+.6,life:dirt?.37:.76,size:(dirt?.11:spark?.034:.044)*(.54+Math.random()*.69),blood:!dirt&&!spark&&!mild,stretch:spark?3:1.54}
 }
}
function fx(d){
 for(let m of flecks)if(m.visible){
  let q=m.userData;q.life-=d;q.vy-=17*d
  m.position.x+=q.vx*d;m.position.z+=q.vz*d;m.position.y+=q.vy*d;m.rotation.z+=d*9
  let s=q.size*clamp(q.life*6)*(camera.position.distanceToSquared(m.position)<2?.001:1);m.scale.set(s,q.stretch*s,s)
  let ground=level(m.position.x,m.position.z)
  if(q.life<=0||m.position.y<ground+.023){
   m.visible=false
   if(q.blood&&q.life>0){
    const spot=stains[stainIndex++%stains.length];spot.visible=true;spot.position.copy(m.position);spot.position.y=ground+.03
    spot.rotation.set(-PI/2,0,0);spot.scale.set(s*1.41,s*.96,1);spot.userData.size=s
    if(ground>0&&ground<2)spot.rotateY(-Math.sign(spot.position.x)*Math.atan(.4))
    spot.userData.life=11
   }
  }
 }
 for(let m of stains)if(m.visible){m.userData.life-=d;m.material.opacity=.82*clamp(m.userData.life);if(stains.all){const k=m.userData.size*min(1,m.userData.life*1.5);m.scale.set(k*1.41,k*.96,1)}if(m.userData.life<=0)m.visible=false}
}
function move(p,h,d){p.x-=sin(h)*d;p.z-=cos(h)*d}
function bound(p,limit=radius){let k=max(1,hypot(p.x,p.z)/limit);p.x/=k;p.z/=k}
const maxHP=100
const moveTimes={leap:.62,slam:.61,fall:1.55,evade:.5,hit:.56,rush:1.12,hurt:.345,pickup:.74,loot:.89,throw:.55,grip:.34,held:1.45,hold:1.45,shove:.48,kick:.65}
const rushStart=.44,rushEnd=.814,leapCost=5
let aiming=null,lastCrowd=-10
function cheer(intensity){
 if(t-lastCrowd<.26)return
 lastCrowd=t;roar.value=max(roar.value,intensity);roar.at=t;roar.from=atan2(a.x+b.x,a.z+b.z)
 foley(680,460,.86,.081*intensity);foley(1250,850,.55,.046*intensity)
}
const guardCost=(kind,q)=>kind==='kick'?.62:kind==='rush'?.4:kind==='barrel'?.45:.02+.15*weaponStats[q.weapon].stagger
function guardBreak(p,h){
 p.tenue=fight.reste?.(p)??.4;p.k='';act(p,'hurt')
 Object.assign(p,{d:.82,dir:h,force:3.4,spin:1,landed:false,guarding:false})
 if(p===a)buffered=null
 hitStop=.07;tone(210,58,.4,'triangle',.2);foley(1900,210,.33,.36);cheer(.7)
 say(p===a?'Garde brisée !':'Sa garde cède !',.95);signal('break',{p})
}
function overEdge(p,pad){
 if(p.k!=='evade'||p.u>.9)return false
 const out={x:-sin(p.dir),z:-cos(p.dir)},{axis,cross,side,width,end}=pad
 return abs(p[cross])>width-.45&&out[cross]*Math.sign(p[cross])>.5||!pad.deck&&p[axis]*side>end-.45&&out[axis]*side>.5
}
function terrain(p){
 if(p.air||autre33(p))return
 bound(p,radius)
 let lastY=p.floor,from=platformAt(p.prevX,p.prevZ),on=platformAt(p.x,p.z)
 const forced=!p.bar&&(p.k==='hurt'||p.k==='fall')&&p.force>0&&!p.landed
 if(from&&lastY>0){
  let {axis,cross,side,width,end,start,deck}=from
  if(forced&&lastY>.32&&lastY-level(p.x,p.z)>.24){
   eject(p);return
  }
  const leaving=lastY>.32&&!forced&&overEdge(p,from)
  if(leaving&&lastY-level(p.x,p.z)>.24){leap(p);return}
  if((!(forced||leaving)||lastY<=.32)&&climb(from,p.x,p.z)>.12){
   const rim=(p.bar?.36:.29)*ease((deck?start-p[axis]*side:p[axis]*side-start)/.72)
   p[cross]=clamp(p[cross],-width+rim,width-rim)
   if(!deck&&p[axis]*side>end-rim)p[axis]=(end-rim)*side
  }
 }else{
  const sidewall=on||platformAt(p.x,p.z,.41)
  if(sidewall&&climb(sidewall,p.x,p.z)>.12){
   const {axis,cross,side,width,end,start,deck}=sidewall
   const gap=(p.bar?.35:.398)*ease((deck?start-p[axis]*side:p[axis]*side-start)/.61)
   if(p.prevX!=null&&abs(cross==='x'?p.prevX:p.prevZ)>width){
    const sign=Math.sign(cross==='x'?p.prevX:p.prevZ)
    if((deck||p[axis]*side<end+.26)&&abs(p[cross])<width+gap)p[cross]=sign*(width+gap)
   }else if(!deck&&(axis==='x'?p.prevX:p.prevZ)*side>end&&p[axis]*side<end+gap)p[axis]=(end+gap)*side
  }
 }
 if(level(p.x,p.z)>lastY+.17){
  if(level(p.prevX,p.z)<=lastY+.17)p.x=p.prevX
  else if(level(p.x,p.prevZ)<=lastY+.17)p.z=p.prevZ
  else{p.x=p.prevX;p.z=p.prevZ}
 }
 p.floor=level(p.x,p.z)
}
function contacts(){
 for(let p of fighters)terrain(p)
 if(a.air||b.air||a.k==='hold'||b.k==='hold'||a.monte||b.monte||a.k==='croise')return
 const need=a.k==='fall'||b.k==='fall'?1.39:1.66,deep=need-dist(a,b)>.3
 for(let i=0;i<4;i++){
  const h=angle(a,b),over=min(need-dist(a,b),deep?ecart14():9)
  if(over<.0001||abs(a.floor-b.floor)>1.21)break
  let ratio=wire?0:a.k==='evade'&&b.k!=='rush'?0:b.k==='evade'&&a.k!=='rush'?1:(a.k==='rush'||a.k==='hit'&&!fight.enMarche?.(a)||a.guarding||hypot(a.x,a.z)>radius-.01)?1:
   (b.guarding||b.k==='rush'||b.k==='hit'||hypot(b.x,b.z)>radius-.01||!bot&&b.k!=='hurt')?0:.5
  move(a,h,-over*(1-ratio));move(b,h,over*ratio)
  terrain(a);terrain(b)
  if(a.air||b.air)break
  let left=need-dist(a,b)
  if(!deep&&left>.001){
   move(a,h,-left*ratio);move(b,h,left*(1-ratio));terrain(a);terrain(b)
   if(a.air||b.air)break
  }
 }
}
function drop(p){
 if(!p.carry)return
 Object.assign(p.carry,{state:'air',time:0,vx:0,vz:0,vy:1,owner:p,spent:true});p.carry=null
 if(p===a)cancelAim()
}
function damage(p,points){
 if(!p.hp||autre33(p))return
 p.hp=max(0,p.hp-points);p.flash=.27
 if(!p.hp&&bot&&!closing&&!fight.rise?.(p)&&!fight.hors?.(p)&&!fight.acheve?.(p))closing=typeof souffle==='object'&&souffle.on?final9.duree:1.35
}
function fallState(p,h,power){
 Object.assign(p,{k:'fall',u:0,d:moveTimes.fall,h:h+PI,dir:h,force:power,vy:power>6?3.4:2.85,alt:0,bounces:0,balance:0,wobble:0,wobbleSpeed:0,spin:Math.random()<.5?-1:1,landed:false})
}
function tumble(p,h,power){
 fallState(p,h,power);other(p).score++
 fight.remue?.('arrache',p)||tone(260,62,.44,'triangle',.17);cheer(1)
 if(!(p.sol&&p===a))say(!p.hp?(p.sol?'Il est au tapis !':'K.-O.'):p===b?'À terre !':'Renversé !',.97)
}
function eject(p){
 if(p.air)return
 const h=p.dir,v=clamp(p.force*.65,3.8,6.6)
 if(p.k!=='fall'){fallState(p,h,p.force);other(p).score++}
 p.air={start:p.floor,y:p.floor+p.alt,vy:max(1.2,p.vy*.5),vx:-sin(h)*v,vz:-cos(h)*v,time:0}
 p.alt=0;p.u=min(.245,p.u);drop(p);fight.remue?.('arrache',p)||foley(1100,188,.49,.21)
}
function leap(p){
 signal('leap',{p});p.k='leap';p.u=0;p.d=moveTimes.leap;p.alt=0;p.force=0
 p.air={start:p.floor,y:p.floor,vy:2.7,vx:-sin(p.dir)*5.2,vz:-cos(p.dir)*5.2,time:0,leap:true}
 drop(p);fight.remue?.('lance',p)||foley(1250,240,.4,.17)
}
function touchDown(p,height){
 const loss=Math.round(leapCost*max(0,height))
 p.air=null;p.u=.5;burst(p,p.dir,'dust');hitStop=.03
 if(!fight.remue?.('monte',p)){tone(128,44,.2,'triangle',.2);foley(640,110,.24,.28)}
 signal('land',{p,loss})
 if(loss>0){damage(p,loss);say('Réception  \u2212'+loss+' PV',1.1)}
 if(!p.hp){fallState(p,p.dir,0);Object.assign(p,{u:.265,vy:1.51,bounces:1,landed:true})}
}
function airStep(p,d){
 let r=p.air
 r.time+=d;r.vy-=17.5*d;r.y+=r.vy*d
 p.x+=r.vx*d;p.z+=r.vz*d;bound(p,radius-.32)
 p.u=r.leap?min(.5,p.u+d):min(.31,p.u+d*.7)
 const ground=level(p.x,p.z)
 p.floor=max(ground,r.y)
 if(r.y<=ground&&r.vy<0){
  if(r.leap){touchDown(p,r.start-ground);return}
  let loss=Math.round(9*max(0,r.start-ground))
  p.air=null;p.u=.265;p.floor=ground;p.vy=1.51;p.alt=0;p.bounces=1
  p.wobbleSpeed=10*p.spin;p.landed=true;p.force=0;signal('drop',{p,loss})
  if(loss>0){damage(p,loss);say('Chute  \u2212'+loss+' PV',1.25)}
  burst(p,p.dir,'dust');hitStop=.062;cheer(1.45)
  if(!fight.remue?.('rebond',p,1)){tone(122,38,.26,'triangle',.28);foley(678,94,.31,.38)}
 }
}
function evading(p){return p.k==='evade'&&p.u>.04&&p.u<.8-.34*(fight.mou?.(p)||0)||t<(p.grace||0)}
function releaseHold(p){
 const q=other(p)
 if(p.k==='hold'||p.k==='held'){
  p.k='';q.k='';p.u=q.u=0;p.gripDir=q.gripDir=null
 }
}
function impact(p,h,power,object=false,kind=object?'barrel':'hit'){
 if(autre33(p))return (p.fil33||wire).echo(p,h,kind)
 if(evading(p)||p.k==='fall'||p.air||closing>0||!p.hp)return false
 let q=other(p)
 if(kind==='hit'&&!object&&fight.croise?.(p,q))return false
 if(p.guarding&&cos(p.h-h)<-.22){
  p.recoil=1;fight.eclat?.(p,q,kind,h)||burst(p,h,'block');fight.knock?.(p,q,kind,null)||clang()
  if((fight.juste?.(p,q)??t-p.guardTime<.235)&&!object&&kind!=='onde'&&(p===a||p.sharp)){
   if(!fight.paree?.(p,q,h,kind)){q.k='';act(q,'hurt');q.force=6;q.dir=h+PI;q.spin=1}
   p.tenue=min(1,p.tenue+.35);p.sharp=false
   say(p===a?'Parade parfaite !':'Il a paré !');signal('parry',{p,q})
  }else{
   p.tenue-=guardCost(kind,q)*(fight.guard?.(p,q,kind)??1);p.rest=t+.7;signal('guard',{p,q,h,kind})
   if(p.tenue<=0)guardBreak(p,h)
   else{
    if(p===b&&bot&&kind==='hit'&&Math.random()<.62*skill){p.guardUntil=t+.05;p.wait=0}
    say('Bloqué !');signal('block',{p,q,kind})
   }
  }
  return false
 }
 releaseHold(p);drop(p);p.loot=null
 if(p===a)buffered=null
 const push=kind==='shove',charging=kind==='rush',kicking=kind==='kick'
 const spot=fight.spot?.(p,q,kind,h)||null
 const full=kind==='slam'?11:object?15:push?3:charging?7:kicking?8:kind==='onde'?q.wave:Math.round(weaponStats[q.weapon].damage*(fight.power?.(q)??1)),points=fight.soak?.(p,q,kind,spot,full)??full
 damage(p,points)
 fight.eclat?.(p,q,kind,h,spot)||burst(p,h,push||charging?'dust':spot?spot.fx:'blood',spot?.y)
 if(!fight.knock?.(p,q,kind,spot)){tone(155,43,.23,'triangle',.23);foley(970,190,.183,.42)}
 hitStop=object||charging?.056:.038
 if(t-p.hitAt>2.4)p.pressure=0
 p.pressure++;p.hitAt=t;signal('hit',{p,q,h,kind,points,full,power,spot})
 p.balance=(t-p.comboTime<3.6?p.balance:0)+(kicking?2:kind==='hit'?weaponStats[q.weapon].stagger+(fight.sway?.(q)||0):1);p.comboTime=t
 if(!p.hp||object||charging||kind==='slam'||(fight.chancele?.(p,q,kind,spot,h)??p.balance>=(p.corps?.jambe?4:5))){tumble(p,h,power);return true}
 if(fight.steady?.(p,q,kind)){say(p===a?'Tu tiens bon':fight.faible?.(q,kind)||fight.mou?.(q)>energie.mou?'Coup sans force\u2026':'Il tient bon !',.6);return true}
 p.k='';act(p,'hurt')
 p.dir=h;p.force=power;p.spin=q.second?-1:1;p.landed=false
 if(push||kicking)p.d=push?.46:.39
 if(p.daze){p.d=max(p.d,p.daze);p.daze=0}
 say(fight.recule?.(p,q,kind)||(push?'Poussée':kicking?'Coup de pied':p===a?'Impact reçu':p.balance>=4?'Il vacille !':'Touché !'),.62)
 return true
}
const recharge=2.6
fight.elance=p=>{const c=p.course9;return !(p.rushReady>t)&&(!c||c.t>t||(p.attacks||0)>c.n||t>c.t+6)&&!(fight.lance>t-recharge&&fight.lance<=t)}
function act(p,k){
 if(paused||p.k||closing>0||p.air||!p.hp||fight.able&&!fight.able(p,k,true))return
 if(k==='rush'&&p.rushReady>t||k!=='hit'&&!(moveTimes[k]>0))return
 p.k=k;p.u=0;p.done=false;p.whoosh=false;p.geste=null;p.held=0;p.charge=0;p.act=(p.act||0)+1;p.d=moveTimes[k];p.landed=false
 let h=angle(p,k==='pickup'?p.carry:k==='loot'?p.loot:other(p))
 if(k==='throw')h=p===a?p.aimDir:p.botAim
 if(k==='shove')h=p.gripDir??p.h
 if(k==='hit'){
  p.second=t-p.lastStrike<.875&&!p.second;p.lastStrike=t
  p.d=weaponStats[p.weapon].duration;fight.strike?.(p)
 }
 if(k==='evade'){
  fight.remue?.('esquive',p)||foley(1080,245,.237,.19);let input=controls()
  p.dir=p===a&&input.strength>.08?input.dir:h+PI/2*(p===a?1:p.orbit)
  p.dodgeSide=sin(p.dir-p.h)>0?1:-1;burst(p,p.dir,'dust')
 }else if(k!=='hurt'){p.dir=h;p.initialHeading=p.h}
 if(k==='rush'){
  p.rushReady=t+recharge;p.course9={n:p.attacks||0,t};if(p!==a)fight.lance=t;if(!fight.remue?.('elan',p)){tone(213,547,.44,'triangle',.13);foley(477,1780,.38,.16)}
 }
 signal('act',{p,k})
}
function grab(p,barrel){
 p.carry=barrel
 Object.assign(barrel,{state:'held',startX:barrel.x,startZ:barrel.z,startY:barrel.y})
 act(p,'pickup')
}
function tryGrip(p,q){
 if(q.k==='fall'&&fight.lutte&&dist(p,q)<2.3&&monter(p,q))return
 if(q.k==='fall'||q.air||evading(q)||abs(p.floor-q.floor)>.68||dist(p,q)>2.17||cos(angle(p,q)-p.dir)<.67)return
 if(q.guarding&&t-q.guardTime<.235){
  fight.remue?.('repousse',q)||clang();burst(q,p.dir,'block');say('Saisie repoussée');return
 }
 drop(q);q.loot=null;q.guarding=false
 p.k='hold';q.k='held';p.u=q.u=0;p.d=q.d=moveTimes.hold
 p.gripDir=p.h=angle(p,q);q.h=p.h+PI;p.done=q.done=false
 p.force=q.force=0
 if(q===a)buffered=null
 fight.remue?.('saisit',p)||foley(440,87,.17,.27);say(p===a?'Avance, oriente et pousse':degage.on?'':'Saisi ! Esquive pour te dégager',.93);signal('grip',{p,q})
}
function shove(p){
 const q=other(p),input=controls(),h=p===a&&input.strength>.1?input.dir:p.gripDir
 releaseHold(p);p.gripDir=h;act(p,'shove')
 if(dist(p,q)<2.35)impact(q,h,13.2,false,'shove')
 p.gripDir=null
}
function dragStep(p,q,strength,d){
 const pace=1.45*ease(strength)*d,ahead=1.31+.34+pace,fx=p.x-sin(p.h)*ahead,fz=p.z-cos(p.h)*ahead
 if(hypot(fx,fz)>radius-.05||abs(level(fx,fz)-level(q.x,q.z))>.3||abs(p.floor-q.floor)>.6)return
 move(p,p.h,pace)
}
function rivalHold(p,q,d){
 const pad=q.floor>.6&&platformAt(q.x,q.z)
 if(pad){
  const s=Math.sign(q[pad.cross])||1,want=pad.cross==='x'?atan2(-s,0):atan2(0,-s)
  p.gripDir+=angleDiff(want,p.gripDir)*min(1,d*3.2)
 }
 if(p.u>.43)shove(p)
}
function escapeHold(){
 const p=b;releaseHold(a);act(p,'hurt');Object.assign(p,{dir:angle(a,p),force:3.2,landed:false})
 foley(900,200,.2,.25);say('Dégagé !',.8);signal('escape')
}
function holdStep(p,q,d){
 const input=controls()
 if(p===a){
  if(input.strength>.1)p.gripDir+=angleDiff(input.dir,p.gripDir)*min(1,d*14)
 }else{rivalHold(p,q,d);if(p.k!=='hold')return}
 p.h=p.gripDir;q.h=p.h+PI
 if(p===a&&input.strength>.45&&abs(angleDiff(input.dir,p.h))<.6)dragStep(p,q,input.strength,d)
 const reach=mix(1.66,1.31,ease(p.u/.17))
 let x=p.x-sin(p.h)*reach,z=p.z-cos(p.h)*reach
 if(abs(level(x,z)-p.floor)<.72&&hypot(x,z)<radius){
  q.x=mix(q.x,x,min(1,d*20));q.z=mix(q.z,z,min(1,d*20))
 }
 if(p.u>=1){releaseHold(p);say('Prise relâchée',.6)}
}
function queueAction(key){
 if(roam?.active){if(!paused)roam.key(key);return}
 if(paused||closing>0||ended||wire&&(t<wire.hold||key==='grip'&&!poigne.on||key==='take'&&!selection))return
 if(a.k==='held'){if(key==='evade'||key==='grip')escapeHold();return}
 if(pointerGuard())return
 if(key==='evade'&&fight.press?.cancel())return
 if(key==='evade'&&a.k==='rush'&&a.u<rushStart){
  a.k='';a.u=0;a.rushReady=t+1.3;act(a,'evade');signal('feint');return
 }
 if(a.k==='hold'){
  if(['grip','rush'].includes(key))shove(a)
  else if(key==='hit'){let h=angle(a,b);releaseHold(a);act(a,'slam');impact(b,h,6.6,false,'slam')}
  else if(key==='evade')releaseHold(a)
  else if(key==='kick'){releaseHold(a);act(a,'kick')}
  return
 }
 if(key==='take'||(key==='hit'&&a.carry)){
  if(a.k==='pickup')return
  if(a.k)return
  if(a.carry)throwNow(0)
  else if(selection){a.loot=selection;act(a,'loot')}
  else if(near)grab(a,near)
  return
 }
 if(a.carry||a.k==='fall'||a.air)return
 if(key==='rush'&&a.rushReady>t)return
 if(!a.k)act(a,key)
 else if(['hit','evade','rush','kick','grip'].includes(a.k)&&!buffered)buffered={key,until:t+.74}
}
function rivalGuards(p,q,L){
 if(p.guardUntil>t)return true
 const wise=fight.wary?.(p,q,L);if(wise!==undefined)return wise
 const threat=['hit','kick','rush','grip'].includes(q.k)&&!q.done&&q.act!==p.seen
 if(!threat||L>(q.k==='rush'?6.5:3.1)||q.u<(q.k==='rush'?.24:.02))return false
 p.seen=q.act
 if(t-p.hitAt>2.4)p.pressure=0
 const wary=[.12,.3,.55,.72][min(3,p.pressure)]
 let plan=rivalPlan?.(p,q,'defend')||(Math.random()<skill*(manner?.guard??1)*(q.k==='rush'?.36:q.k==='grip'?.12:wary*(fight.froid?.(p)??1))?(q.k==='hit'?'guard':'evade'):null)
 if(plan==='guard'&&p.tenue<.2&&Math.random()<.8*skill)plan='evade'
 p.orbit=Math.random()<.5?-1:1
 if(plan==='evade'){act(p,'evade');p.wait=.06}
 else if(plan==='guard'||plan==='parry'){
  p.sharp=plan==='parry';p.guardUntil=t+(p.sharp?.3:.42);p.wait=.16;return true
 }
 return false
}
const roads={}
let skirt=null
function clearWay(x0,z0,x1,z1){
 const n=Math.ceil(hypot(x1-x0,z1-z0)/.3);let was=level(x0,z0),on=platformAt(x0,z0),ox=x0,oz=z0
 for(let i=1;i<=n;i++){
  const x=mix(x0,x1,i/n),z=mix(z0,z1,i/n),now=level(x,z),pad=platformAt(x,z)
  if(abs(now-was)>.26)return false
  if(!pad!==!on){
   const o=pad||on,beside=o.axis==='x'?(pad?oz:z):(pad?ox:x)
   if(abs(beside)>o.width&&climb(o,pad?x:ox,pad?z:oz)>.05)return false
  }
  if(!pad&&i<n){const o=platformAt(x,z,.37);if(o&&climb(o,x,z)>.25)return false}
  was=now;on=pad;ox=x;oz=z
 }
 return true
}
function crossings(){
 if(roads[layout])return roads[layout]
 const N=[]
 for(const pad of grounds()){
  const s=pad.side,w=pad.width+.8,foot=pad.deck?pad.start+.85:pad.start-.85
  for(const [u,v] of [[foot,0],[foot,w],[foot,-w],...pad.deck?[]:[[pad.end+.8,w],[pad.end+.8,-w]]])N.push(pad.axis==='x'?{x:u*s,z:v}:{x:v,z:u*s})
 }
 return roads[layout]={N,D:N.map(p=>N.map(q=>p!==q&&clearWay(p.x,p.z,q.x,q.z)?dist(p,q):1e9))}
}
function aside(o){
 const pad=!platformAt(o.x,o.z)&&platformAt(o.x,o.z,.45);if(!pad||climb(pad,o.x,o.z)<.2)return o
 const c={x:o.x,z:o.z},v=o[pad.cross];if(abs(v)>pad.width)c[pad.cross]=Math.sign(v)*(pad.width+.46);else if(!pad.deck)c[pad.axis]=pad.side*(pad.end+.46)
 return c
}
function route(p,q){
 let r=p.road
 if(!r||t<r.at||t-r.at>.15||r.on!==layout||hypot(q.x-r.x,q.z-r.z)>.4||r.to&&dist(p,r.to)<.3){
  r=p.road={at:t,on:layout,x:q.x,z:q.z,to:null}
  const from=aside(p),goal=aside(q)
  if(!clearWay(from.x,from.z,goal.x,goal.z)){
   const {N,D}=crossings(),cost=N.map(o=>clearWay(o.x,o.z,goal.x,goal.z)?dist(o,goal):1e9)
   for(let more=true,k=0;more&&k<N.length;k++){more=false;for(let i=0;i<N.length;i++)if(!(p.carry&&N[i].agres))for(let j=0;j<N.length;j++)if(D[i][j]+cost[j]<cost[i]-.001){cost[i]=D[i][j]+cost[j];more=true}}
   let best=1e8;for(let i=0;i<N.length;i++){const c=cost[i]+dist(p,N[i]);if(c<best&&dist(p,N[i])>.25&&clearWay(from.x,from.z,N[i].x,N[i].z)){best=c;r.to=N[i]}}
  }
 }
 const w=r.to||q
 return skirt?.(p,w)||w
}
const gravity=19.4
const throwGuide=group(world)
const guideDots=Array.from({length:11},()=>egg(throwGuide,0,0,0,.053,.053,.053,0xffeda1,8))
const aimRing=group(throwGuide)
ring(aimRing,0,0,.483,.084,0x52273b,.041);ring(aimRing,0,0,.44,.052,0xffdf78,.052)
throwGuide.visible=false
function cancelAim(){
 if(aiming?.button)aiming.button.classList.remove('active')
 aiming=null;throwGuide.visible=false
}
function aimStrength(){return aiming?clamp((t-aiming.start)/.82):0}
function beginAim(id,button){
 if(aiming||a.k||!a.carry||paused||closing||ended)return
 aiming={id,button,start:t};button?.classList.add('active')
}
function endAim(id,cancel=false){
 if(!aiming||aiming.id!==id)return
 const power=aimStrength()
 cancelAim()
 if(!cancel&&a.carry&&!a.k&&!paused)throwNow(power)
}
function aimHeading(){
 const input=controls()
 return input.strength>.08&&!fight.locked?input.dir:a.h
}
function throwNow(power){
 a.aimDir=aimHeading();a.power=power;act(a,'throw')
}
function launchVector(p,h,strength){
 const speed=mix(8.35,13.4,strength),reach=1.047
 return {x:p.x-reach*sin(h),z:p.z-reach*cos(h),y:p.floor+1.54,
  vx:-sin(h)*speed,vz:-cos(h)*speed,vy:mix(2.18,4.87,strength),dir:h}
}
function guide(){
 throwGuide.visible=!!a.carry&&!a.k&&!ended&&!closing
 if(!throwGuide.visible)return
 let v=launchVector(a,aimHeading(),aimStrength()),u=0,x=v.x,z=v.z,y=v.y
 for(let j=1;j<=90;j++){
  u=j/90;x=v.x+v.vx*u;z=v.z+v.vz*u;y=v.y+v.vy*u-gravity*u*u/2
  if(y<=level(x,z)+.48||hypot(x,z)>radius)break
 }
 for(let i=0;i<guideDots.length;i++){
  const k=u*(i+1)/12
  guideDots[i].position.set(v.x+v.vx*k,v.y+v.vy*k-gravity*k*k/2,v.z+v.vz*k)
  guideDots[i].visible=!!aiming||i%2===0
 }
 const [rx,rz]=groundTilt(x,z)
 aimRing.position.set(x,level(x,z),z);aimRing.rotation.set(rx,0,rz)
 aimRing.scale.setScalar(.91+.065*sin(t*8))
}
function tick(p,q,d){
 p.flash=max(0,p.flash-d)
 if(p.air){airStep(p,d);return}
 let L=dist(p,q),h=angle(p,q),speed=0,dir=h
 const legs=fight.pace?.(p)??1
 let was=p.guarding
 p.guarding=(p===a?pointerGuard():autre33(p)?(p.fil33||wire).guard:bot&&!closing&&!p.k&&rivalGuards(p,q,L))&&!p.carry&&!p.k&&p.hp>0&&fight.able?.(p,'guard')!==false
 if(!fight.reprend?.(p,d)&&!p.guarding&&t>p.rest)p.tenue=min(1,p.tenue+d*.34)
 if(p.guarding&&!was)p.guardTime=t
 p.block=mix(p.block,+p.guarding,min(1,d*16));p.recoil=max(0,p.recoil-d*4)
 if(t-p.comboTime>3.6)p.balance=0
 if(!p.k&&!closing){
  if(p===a){
   let input=controls();speed=aiming?0:input.strength*(p.guarding?allant.on?3.1:2.45:p.carry?3:4.92);dir=input.dir
  }else if(bot&&!wire&&fight.pas?.(p,q,L,h,d)){speed=p.pas.v;dir=p.pas.h
  }else if(bot&&!wire&&q.k!=='fall'&&!p.guarding){
   p.wait-=d
   const far=manner?.far||1.82,reachable=manner?.far||2.42,quest=fight.quest?.(p,q),prey=!quest&&manner?.hunt&&fight.able?.(p,'pickup')!==false&&!p.carry&&t>p.nextThrow&&L>2.6&&barrels.filter(o=>o.state==='ground'&&abs(o.y-.48-p.floor)<.55).sort((x,y)=>dist(x,p)-dist(y,p))[0]
   let dest=route(p,quest||prey||q);dir=angle(p,dest)
   if(quest&&dist(quest,p)<1.2){p.loot=quest;act(p,'loot');p.wait=.25}
   if(prey&&dist(prey,p)<1.5&&L>3){grab(p,prey);p.wait=.3;p.nextThrow=t+9*(manner.barrel||1)}
   if(L>far||dest!==q)speed=2.65*(manner?.speed||1)*(quest?1.35:1)
   else if(manner?.far&&L<far-.75){dir=h+PI;speed=2.1}
   else if(p.wait>.12){dir=h+PI/2*p.orbit;speed=.85}
   if(rivalPlan?.(p,q,'wait'))p.wait=max(p.wait,.05)
   if(p.wait<=0&&dest===q){
    const barrel=fight.able?.(p,'pickup')===false?null:barrels.find(o=>o.state==='ground'&&dist(o,p)<1.56&&abs(o.y-.48-p.floor)<.55)
    if(p.carry){
     p.botAim=h;p.power=.49;act(p,'throw');p.wait=1.32
    }else if(barrel&&L>4.5&&L<9.5&&t>p.nextThrow){
     grab(p,barrel);p.wait=.36;p.nextThrow=t+9*(manner?.barrel||1)
    }else if(L<5.4&&abs(p.floor-q.floor)<.91){
     if(L>reachable&&fight.elance(p)){if(Math.random()<(manner?.rush??1))act(p,'rush');else p.wait=.34}
     else if(L<=reachable){p.attacks++;act(p,rivalPlan?.(p,q,'attack')||manner?.grapple&&L<2.3&&Math.random()<manner.grapple&&(p.attacks%2?'grip':'kick')||(q.guarding&&p.attacks%3===1?'grip':q.guarding&&p.attacks%3===2||p.attacks%4===0?'kick':'hit'))}
     if(p.k)p.wait=(.47+.12*(p.attacks%3))*(manner?.calm||1)*(p.geste?rivalRest:1)
    }
    if(p.k)speed=0
   }
  }
  speed*=legs;const eyes=p===a&&fight.locked
  let want=p.carry?(p===a&&!eyes?(controls().strength>.08?dir:p.h):h):p===a&&!eyes&&L>4.6&&speed&&!p.guarding?dir:h
  if(!p.k)p.h+=angleDiff(want,p.h)*(1-Math.exp(-d*(p.carry?18:13)))
 }
 if(p.k){
  let u=p.u=min(p.k==='fall'&&(p.sous||p.sol)?p.sous?.56:p.sol.stay:p.k==='fall'&&!p.hp&&bot&&(closing>0||fight.gisant?.(p))?.58:p.held||1,p.u+d/p.d*(fight.lent?.(p)??1));dir=p.dir
  if(p.k==='hold'){holdStep(p,q,d);if(p===a&&p.k==='hold'&&buffered&&t<=buffered.until){let next=buffered.key;buffered=null;queueAction(next)}return}
  if(p.k==='held')return
  if(p.k==='lutte'){fight.lutte(p,q,d);return}
  if(p.k==='croise')return
  if(p.k==='fall'){
   speed=p.force*max(0,1-u/.39)
   p.vy-=17*d;p.alt+=p.vy*d
   p.wobbleSpeed-=d*(p.wobble*179+p.wobbleSpeed*8)
   p.wobble+=p.wobbleSpeed*d
   if(p.alt<=0){
    p.alt=0
    if(p.bounces<2){p.vy=-p.vy*.42;p.bounces++;p.wobbleSpeed+=p.spin*(p.bounces===1?10:-5.5);burst(p,h,'dust');if(!fight.remue?.('rebond',p,p.bounces)){tone(109,36,.19,'triangle',.19);foley(648,97,.16,.28)}}
    else p.vy=0
   }
  }
  if(['rush','hit','throw','pickup','loot','grip','shove','kick','slam'].includes(p.k))p.h=p.initialHeading+angleDiff(dir,p.initialHeading)*ease(u/.27)
  if(p.k==='evade')speed=8.7*sin(PI*u)*sqrt(legs)*(1-.36*(fight.mou?.(p)||0))
  if(p.k==='hurt')speed=p.force*(1-u)
  if(p.k==='rush'){
   if(!p.whoosh&&u>=rushStart){p.whoosh=true;burst(p,dir,'dust');fight.remue?.('charge',p)||foley(1450,166,.4,.32)}
   if(u>=rushStart&&u<rushEnd&&!p.done)speed=12.4
  }
  if(p.k==='hit')speed=(p.geste?fight.step(p,u,d):u>.15&&u<.49&&!p.done?fight.fente?.(p)??3.83:0)*sqrt(legs)
  if(p.k==='kick'&&u>.13&&u<.36)speed=1.86
  if(p.k==='grip'&&u<.48&&L>1.73)speed=bondLutte?.(p,q)?9.2:2.12
  if(!p.whoosh&&((p.k==='hit'&&u>(p.geste?gestes[p.geste].at[0]-.12:.265))||(p.k==='throw'&&u>.33)||(p.k==='kick'&&u>.24))){
   p.whoosh=true;if(p.k!=='hit'||!fight.swish?.(p))fight.remue?.(p.k==='kick'?'jambe':'manche',p)||foley(p.k==='hit'?2750:1450,166,.18,.287)
  }
  if(p.k==='grip'&&!p.done&&u>.5){p.done=true;tryGrip(p,q);if(p.k==='hold')return}
  if(p.k==='loot'||p.k==='pickup'){
   const thing=p.k==='loot'?p.loot:p.carry
   if(thing&&u<.34){
    const distance=dist(p,thing),ideal=p.k==='loot'?.91:1.04
    const correction=clamp((distance-ideal)*d*16,-d*3.4,d*3.4)
    move(p,angle(p,thing),correction)
   }
   if(!p.done&&u>=.45){
    p.done=true
    if(p.k==='loot'&&thing){
     if(dist(p,thing)>1.3||abs(p.floor-thing.floor)>.47){p.k='';p.u=0;p.loot=null;return}
     upgrade(p,thing)
    }else if(!fight.remue?.('manche',p)){tone(185,348,.162,'triangle',.115);foley(350,140,.19,.16)}
   }
  }
  const action=p.k,style=action==='hit'&&p.geste?gestes[p.geste]:null
  if(!p.done&&abs(p.floor-q.floor)<.85&&cos(h-dir)>(style?p.geste==='appuye'?masters[p.weapon].arc??style.arc:style.arc:.66)&&!evading(q)&&q.k!=='fall'){
   let landed=(action==='hit'&&(fight.touche?fight.touche(p,q,u,L):style?u>style.at[0]&&u<style.at[1]&&L<fight.reach(p):u>.394&&u<.56&&L<weaponStats[p.weapon].reach))||
    (action==='kick'&&u>.365&&u<.59&&L<(fight.pied?.(q)??2.21))||
    (action==='rush'&&u>=rushStart&&u<rushEnd&&L<1.96)
   if(landed){
    p.done=true
    impact(q,dir,action==='rush'?9.65:action==='kick'?9.47:weaponStats[p.weapon].force*(style?style.push:1),false,action)
    if(action==='rush')speed=0
   }
  }
  if(p.k==='throw'&&u>=.473&&p.carry){
   let o=p.carry
   Object.assign(o,launchVector(p,p.dir,p.power),{state:'air',time:0,owner:p,spent:false});p.carry=null
  }
  if(u===1&&p.k===action){
   if(p.k==='loot')p.loot=null
   if(p.k==='fall'&&!p.hp&&!bot){p.hp=maxHP;say('Entraînement · Vie restaurée',1.14);signal('revive',{p})}
   if(!p.hp&&bot)return
   p.k='';p.u=0;p.force=0
  }
 }
 if(!autre33(p))move(p,dir,speed*d)
 if(p.k)fight.allant?.(p,q,L,d)
}
const dort14=o=>{const P=o.root.position;return vif14.on&&o.state==='ground'&&o.lieu14===layout&&o.x===o.x14&&o.z===o.z14&&!relief&&P.x===o.x14&&P.z===o.z14&&P.y===o.sol14&&o.bar.position.y===o.haut14}
function barrelTick(d){
 near=null;let porte=false;for(const p of fighters)if(p.carry)porte=true
 for(let o of barrels){
  const dort=dort14(o)
  let holder=porte?fighters.find(p=>p.carry===o):null
  if(holder){
   let p=holder,f=p.k==='pickup'?ease((p.u-.45)/.55):1,w=p.k==='throw'?ease(p.u/.32):0
   let reach=.874+.173*w
   o.x=mix(o.startX,p.x-reach*sin(p.h),f);o.z=mix(o.startZ,p.z-reach*cos(p.h),f)
   o.y=mix(o.startY,p.floor+1.173,f)+.367*w
  }
  if(o.state==='air'){
   let oldX=o.x,oldZ=o.z
   o.time+=d;o.x+=o.vx*d;o.z+=o.vz*d;o.y+=o.vy*d-.5*gravity*d*d;o.vy-=gravity*d;o.rot+=d*13.4
   if(o.y<level(o.x,o.z)+.23&&level(oldX,oldZ)+.22<level(o.x,o.z)){
    o.x=oldX;o.z=oldZ;o.vx*=-.23;o.vz*=-.23;o.spent=true
   }
   let p=other(o.owner)
   if(!o.spent&&o.y>level(o.x,o.z)+.48&&dist(o,p)<.79&&o.y<p.floor+2.43&&o.y>p.floor-.04&&!evading(p)&&p.k!=='fall'){
    impact(p,o.dir,8,true);o.spent=true;o.vy=2.06;o.vx*=-.224;o.vz*=-.224;signal('smash',{o,h:o.dir,power:6})
   }
   if(o.y<=level(o.x,o.z)+.48||hypot(o.x,o.z)>radius||o.time>2){
    o.state='ground';bound(o);tone(95,47,.122,'triangle',.17);foley(390,120,.16,.21)
   }
  }
  if(o.state==='ground'){
   o.floor=dort?o.sol14:level(o.x,o.z)
   for(let p of fighters)if(p.x-o.x<1.02&&o.x-p.x<1.02&&p.z-o.z<1.02&&o.z-p.z<1.02&&abs(o.floor-p.floor)<.65&&dist(o,p)<1.02){
    if(p.k==='rush'&&p.u>=rushStart&&p.u<rushEnd){signal('smash',{o,h:p.dir,power:9});if(o.state!=='ground')break}
    o.prevX=o.x;o.prevZ=o.z;move(o,angle(p,o),1.02-dist(o,p));terrain(o)
   }
   o.y=o.floor+.48;o.rot=0
   if(a.x-o.x<1.88&&o.x-a.x<1.88&&abs(o.floor-a.floor)<.65&&dist(o,a)<1.88&&(!near||dist(near,a)>dist(o,a))&&fight.able?.(a,'pickup')!==false)near=o
  }
  o.root.visible=o.state!=='away'&&o.state!=='broken';o.base.visible=o.state==='ground'
  if(dort&&o.x===o.x14&&o.z===o.z14&&o.state==='ground')continue
  const floor=level(o.x,o.z)
  o.root.position.set(o.x,floor,o.z);o.bar.position.y=o.y-floor;o.bar.rotation.x=o.rot
  let [rx,rz]=groundTilt(o.x,o.z);o.base.rotation.set(rx,0,rz)
  if(o.state==='ground'){o.lieu14=layout;o.x14=o.x;o.z14=o.z;o.sol14=floor;o.haut14=o.bar.position.y}else o.lieu14=null
 }
 selection=null;const free9=fight.able?.(a,'loot')!==false
 for(let k=0,n=plinths.length;k<n+strays.length;k++){const pad=k<n?plinths[k]:strays[k-n]
  pad.root.visible=!!pad.model&&t>=pad.ready
  if(free9&&!pad.kept&&pad.root.visible&&dist(pad,a)<1.55&&abs(pad.floor-a.floor)<.48&&pad.type!==a.weapon&&(!selection||dist(pad,a)<dist(selection,a)))selection=pad
 }
 guide()
 cacher14('#take',!!a.k||(!a.carry&&!near&&!selection)||paused||ended)
 setText('#take',a.carry?'Lancer':selection?weaponStats[selection.type].name:'Ramasser')
}
function resetCamera(){
 yaw=-.54*(1-ease((camera.aspect-.5)/.62));pitch=.119;zoom=7.06
}
function reset(){
 clearInput();raiseLayout(staging?.()||wanted)
 selection=near=null;closing=0;ended=juge9=false;hitStop=0
 $('#finish').hidden=true
 for(let pad of plinths){pad.ready=0;rackDisplay(pad,pad.initial)}
 for(let m of [...flecks,...stains])m.visible=false
 for(let p of fighters){
  let f=p===a?1:-1
  Object.assign(p,{x:-2.18*f,z:1.13*f,h:atan2(-2.18*f,1.13*f),k:'',u:0,walk:0,v:0,wait:1.2,block:0,recoil:0,guarding:false,balance:0,comboTime:0,alt:0,spin:0,score:0,carry:null,floor:0,armed:p.gear,upgraded:false,rx:0,rz:0,lastLeg:0,lastStep:-10,pelvis:0,second:false,lastStrike:-10,dodgeSide:1,wobble:0,wobbleSpeed:0,nextThrow:t+3.1,flash:0,air:null,tuck:0,tenue:1,calm:0,salute:0,rest:0,guardTime:-9,guardUntil:0,sharp:false,seen:0,act:0,pressure:0,hitAt:-9,orbit:1,loot:null,landed:false,hp:maxHP,rushReady:0,attacks:0,force:0,gripDir:null,aimDir:0,power:0,dir:0})
  equip(p,p.gear?'sword':'hands');p.cape.reset();p.accents.path.length=0
  p.floor=level(p.x,p.z);p.root.position.set(p.x,p.floor,p.z);p.root.rotation.y=p.h
  for(let m of p.blade.children)m.material=m.userData.base
  for(let l of p.legs){l.px=null;l.swing=null}
 }
 for(let o of barrels)Object.assign(o,{state:'ground',x:o.spawn[0],z:o.spawn[1],y:.48,rot:0})
 fight.place?.();elapsed=0;resetCamera();paused=false;if(sound)music();say(bot?'Duel · 100 points de vie':'',1.8);updateHud();signal('round')
}
function draw(){
 if(roam?.active&&roam.draw())return
 const sx=sin(yaw),sz=cos(yaw),dx=b.x-a.x,dz=b.z-a.z,wide=1-ease((dist(a,b)-7.35)/3.17)
 let focus=.5*wide,tx=a.x+dx*focus,tz=a.z+dz*focus,ty=a.floor+1.217+clamp(b.floor-a.floor,-1,1)*focus
 let fit=abs(dx*sz-dz*sx)*wide
 const down=a.k==='fall'?a:b.k==='fall'?b:null
 let sprawl=down?(ease(down.u/.25)-ease((down.u-.64)/.36)):0
 if(down){
  tx-=.41*sprawl*sin(down.dir)*wide;tz-=.41*sprawl*cos(down.dir)*wide
 }
 const Z=zoom*(fight.pres||1),range=max(Z+.34*sprawl,((fit+2.56+sprawl*1.34*wide)/(.87*max(.25,camera.aspect))+.485*wide*abs(dx*sx+dz*sz))*Z/7.06)
 if(camera.aspect>1.18&&abs(yaw)<.004&&abs(zoom-7.06)<.01){
  let limit=min(.82,max(0,range*.384*camera.aspect-fit*.5-1.25))*(1-sprawl)
  tx-=clamp(tx,-limit,limit);tz-=clamp(tz,-.64,.64)*(1-sprawl)
 }
 let back=range*cos(pitch)
 let cx=tx+sx*back,cz=tz+sz*back,cy=ty+range*sin(pitch)
 for(let i=1;i<=16;i++){
  const u=i/16,g=level(mix(tx,cx,u),mix(tz,cz,u))
  if(g>0)cy=max(cy,ty+min((g+.28-ty)/u,range*1.27))
 }
 let leve=0;{const o=fight.oeil?.(tx,ty,tz,cx,cy,cz);if(o){[cx,cy,cz,leve]=o;back=hypot(cx-tx,cz-tz)}}
 signal('draw');for(const p of fighters)p.cape.flush()
 camera.position.set(cx+lens.x,cy+lens.y,cz+lens.z);camera.lookAt(tx+lens.x*.4,ty+leve,tz+lens.z*.4)
 if(abs(camera.fov-49-lens.fov)>.01){camera.fov=49+lens.fov;camera.updateProjectionMatrix()}
 fight.cadre?.()
 for(let p of walls){
  let x=p.position.x-tx,z=p.position.z-tz,along=x*sx+z*sz
  p.visible=!(along>0&&along<back+2.8&&abs(x*sz-z*sx)<2.52+max(0,back-along)*camera.aspect*.5)
 }
 fight.degage?.(tx,tz)
 if(shadowSun){
  const x=Math.round(tx*16)/16,z=Math.round(tz*16)/16
  shadowSun.position.set(x-10-4*lens.dusk,18-8*lens.dusk,z+8);shadowSun.target.position.set(x,0,z);sunAt?.()
 }
 animateCrowd();rendre27()
}
const page14={h:-1e9,ka:null,kb:null,va:0,vb:0,garde:false,vise:false,passees:1,pas:58,vite:24}
function pageDue14(now){
 const P=page14,garde=pointerGuard(),vise=!!aiming||a.charge>0,vif=vise||a.k==='held'||a.k==='hold'||a.k==='lutte'||a.k==='fall'||!!a.sous
 if(a.k===P.ka&&b.k===P.kb&&a.hp===P.va&&b.hp===P.vb&&garde===P.garde&&vise===P.vise&&now>=P.h&&now-P.h<(vif?P.vite:P.pas)){P.passees++;return false}
 P.ka=a.k;P.kb=b.k;P.va=a.hp;P.vb=b.hp;P.garde=garde;P.vise=vise;P.h=now;return true
}
function updateHud(){
 setText('#aScore',String(a.hp));setText('#bScore',String(b.hp))
 const sec=max(0,Math.ceil(limitSeconds-elapsed))
 setText('#gripLabel',a.k==='hold'?'Pousser':'Saisir')
 setText('#rushLabel',a.k==='hold'?'Pousser':a.rushReady>t?Math.ceil(a.rushReady-t)+' s':'Charge')
 ici14('#rush').classList.toggle('cool',a.k!=='hold'&&a.rushReady>t)
 let elan=false;for(const p of fighters)if(p.k==='rush'&&p.u<rushStart)elan=true
 ici14('#board').classList.toggle('alerted',elan)
 ici14('#hit').classList.toggle('aim',!!aiming||a.charge>0&&a.k==='hit')
 styler14(ici14('#hit'),'--force',(aiming?aimStrength():a.charge||0)*360+'deg')
 for(let i=0;i<2;i++){
  const p=i?b:a,key=i?'b':'a'
  let state=p.hp
  if(p.lastMeter===state)continue
  p.lastMeter=state
  $('#'+key+'Meter').style.setProperty('--energy',state/maxHP)
  $('#'+key+'Meter').setAttribute('aria-valuenow',state)
 }
 setText('#modeName',bot?(limitSeconds?'Duel · '+Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'):'Duel'):'Entraînement')
 setText('#speed','× '+String(slow).replace('.',','))
 ici14('#pause').classList.toggle('on',paused)
 dire14(ici14('#pause'),'aria-label',paused?'Reprendre':'Pause')
 ici14('#guard').classList.toggle('active',pointerGuard())
 cacher14('#pauseLabel',!paused||!!ici14('#menu').open||ended)
 setText('#hitLabel',a.k==='hold'?'Plaquer':a.carry?(aiming?'Lâcher':'Viser'):fight.label?.()||'Frappe')
 if(paused)cacher14('#take',true)
}
let juge9=false
function juger(){
 if(juge9)return;juge9=true;if(!ended)track?.pause()
 const A=fight.tally?.(a)??a.hp,B=fight.tally?.(b)??b.hp;ended9={win:A>B,draw:A===B};setText('#verdict',ended9.draw?'Égalité':ended9.win?'Victoire !':'Défaite');signal('end',ended9)
}
function step(d){
 t+=d;pas14.d=d
 if(roam?.active){
  roam.step(d);if(msg>0&&(msg-=d)<=0)$('output').value=''
  return
 }
 scoreStep(d)
 if(buffered&&(!a.k||t>buffered.until)){
  if(!a.k&&!pointerGuard()&&t<=buffered.until){
   if(!a.carry)act(a,buffered.key)
  }
  buffered=null
 }
 for(let p of fighters){p.prevX=p.x;p.prevZ=p.z}
 if(fight.melee)fight.melee(d);else{tick(a,b,d);tick(b,a,d);contacts()}
 barrelTick(d);fx(d);for(const p of fighters)animate(p,d);signal('tick',{d})
 if(msg>0&&(msg-=d)<=0)$('output').value=''
 if(closing>0&&(closing-=d)<=0){
  if(!juge9)track?.pause();ended=paused=true;clearInput();juger();setText('#result',fight.score?.()||a.hp+'  \u2013  '+b.hp+' PV');$('#finish').hidden=false
  tone(ended9.win?395:237,ended9.win?790:122,.73,'triangle');fight.apres?.()
 }
}
const avance27={on:false,actif:true,prepare:false,image:null,suites:[],vrai:null,tenue:false,vide:false,sali:false,part:false,n:0,oublis:0,d:0,s:0,nb:0,marque:[],oeil:{p:V(),q:new T.Quaternion(),f:0,n:0,l:0,a:0},
 veut(){return this.on&&this.actif&&!paused&&!(typeof veiled!=='undefined'&&veiled)&&typeof coulisses==='object'&&!!coulisses.pret},
 traits(){return [typeof roam==='object'&&!!roam.active,typeof roomNow==='undefined'?null:roomNow,typeof stage==='undefined'?null:stage,typeof fatal==='object'?fatal.S:null,ended,R.domElement?.width,R.domElement?.height]},
 garder(){const c=camera,o=this.oeil;o.p.copy(c.position);o.q.copy(c.quaternion);o.f=c.fov;o.n=c.near;o.l=c.far;o.a=c.aspect;this.nb=world.children.length;this.marque=this.traits()},
 vaut(){const m=this.marque,l=this.traits();return this.oeil.a===camera.aspect&&l.every((v,i)=>v===m[i])},
 oublier(){if(this.image)this.oublis++;this.image=null;this.suites.length=0},
 tirer(){
  const f=this.image,c=camera,o=this.oeil,L=world.children,tard=[];this.image=null
  if(!c.position.equals(o.p)||!c.quaternion.equals(o.q)){c.position.copy(o.p);c.quaternion.copy(o.q)}
  if(c.fov!==o.f||c.near!==o.n||c.far!==o.l){c.fov=o.f;c.near=o.n;c.far=o.l;c.updateProjectionMatrix()}
  for(let i=this.nb;i<L.length;i++)if(L[i].visible){L[i].visible=false;tard.push(L[i])}
  this.part=true;try{f();for(const g of this.suites)g()}catch(e){if(!document.body)throw e;noterFaute15('dessin',e);if(!fautifs.has(rendre27)){fautifs.add(rendre27);console.error('dessin',e)}}
  this.suites.length=0;for(const q of tard)q.visible=true
  finir14();this.part=this.vide=this.sali=false}}
patience28.ici=c=>c===camera&&avance27.part&&!stage&&!(typeof fatal==='object'&&fatal.S)
{const A=avance27,r0=R.render,s0=R.setSize;if(r0)R.render=function(w,c){if(!A.part&&!R.getRenderTarget?.())A.sali=true;return r0.call(this,w,c)};if(s0)R.setSize=function(...x){A.vide=true;return s0.apply(this,x)}}
function rendre27(avant,apres){
 const A=avance27,f=()=>{if(avant)avant();try{R.render(world,camera)}finally{if(apres)apres()}}
 if(A.prepare&&R.render===A.vrai){A.image=f;return}
 if(!A.prepare){A.oublier();A.tenue=true}
 f();A.vide=A.sali=false
}
const peindre27=f=>{const A=avance27;if(A.prepare){A.image=f;return}A.oublier();A.tenue=true;f();A.vide=A.sali=false}
const fin27=f=>{const A=avance27;if(A.prepare&&A.image)A.suites.push(f);else f()}
listeners.push(name=>{if(name==='round'||name==='town'||name==='room'||name==='partie')avance27.oublier()})
const relais31={on:true,pair:true,tache:null,appel:0,heure:0,confiee:0,n:0,rattrapes:0,h:0,X:{},canal:typeof MessageChannel==='function'?new MessageChannel():null,
 veut(){return this.on&&this.pair&&!!this.canal&&nettete.on&&!enPlus14&&!(typeof pace==='object'&&pace.relais?.utile)&&avance27.veut()},
 confier(d,now){
  const q=this.tache;if(!this.veut()){if(q){this.tache=null;q.perdue=true}return false}
  if(q){this.rattrapes++;q.d=min(.09,q.d+d);q.now=now;q.h=this.appel;if(q.deux){this.faire(true);return true}q.deux=true;return true}
  this.tache={d,now,h:this.appel,deux:false};this.canal.port2.postMessage(0);return true},
 faire(vite){
  const q=this.tache,A=avance27;this.tache=null;if(!q||paused)return
  if(A.image)A.oublier();this.heure=q.h;this.n++;const h=debut26=performance.now();if(!vite&&typeof pace==='object')pace.etape?.(1,h-q.h);A.vrai=R.render;avancer31(q.d,q.now);A.part=true
  try{dessiner15();A.suites.length=0;if(vite||!nettete.finir(R))finir14()}finally{A.part=A.vide=A.sali=false;A.tenue=true;this.heure=0}
  R.getContext?.()?.flush?.();this.confiee=performance.now()
  if(typeof aisance==='object'&&aisance.apres){A.part=true;try{aisance.fond()}finally{A.part=false}}
  if(typeof pace==='object')pace.fin(performance.now()-h)},
 compter(d){
  if(!this.on||!this.canal||!avance27.on||!avance27.actif||!nettete.on||typeof veiled!=='undefined'&&veiled)return
  if(this.juge===undefined){const q=keep.get('relais31',null);this.juge=q?.v===1;if(this.juge)this.pair=q.pair!==false}
  const l=pace.lieu[0],q=(this.X[l]??=[[0,0,0],[0,0,0]])[this.pair?1:0];q[0]++;if(d>22.7)q[1]++;if(d>36)q[2]++
  if(this.juge)return;this.h+=min(d,60);const s=this.h/1e3,temoin=s>70&&s<85||s>190&&s<205;if(temoin===this.pair)this.pair=!temoin
  if(s>206){this.juge=true;const T9=[0,1].map(k=>Object.values(this.X).reduce((r,v)=>[r[0]+v[k][0],r[1]+v[k][1]],[0,0])),p=T9.map(v=>v[1]/max(1,v[0]));this.pair=!(T9[0][0]>600&&p[1]>p[0]+.03);keep.set('relais31',{v:1,pair:this.pair,T:T9})}}}
if(relais31.canal)relais31.canal.port1.onmessage=()=>relais31.faire()
listeners.push(name=>{if(name==='round'||name==='town'||name==='room'||name==='partie')nettete.attente=false})
let enPlus14=false,debut26=0
const suivante14=()=>{if(!enPlus14)requestAnimationFrame(frame)}
function avancer31(d,now){
 if(hitStop>0){let s=min(d,hitStop);d-=s;hitStop-=s}
 const pas=d>.00001?max(1,Math.ceil(d*(roam?.active||ended?45:60)-.2)):0;for(let i=0;i<pas&&!paused;i++)step(d/pas)
 if(pageDue14(now)){updateHud();page14.passees=1;page14.ecrite=true}
}
function frame(now){
 if(!pageLue()){suivante14();return}
 const Q31=relais31,saut31=typeof pace==='object'&&pace.passe(now)||fight.saute?.(now);if(!enPlus14)Q31.appel=performance.now()
 if(nettete.attente&&(!saut31||performance.now()-Q31.confiee>12)){const h9=performance.now();nettete.montrer(R);if(typeof pace==='object')pace.etape?.(0,performance.now()-h9)}
 if(saut31){suivante14();return}
 if(typeof rythme==='function')now=rythme(now)
 let d=min(.09,max(0,(now-last)/1000))*slow*lens.tempo;last=now
 if(Q31.confier(d,now)){suivante14();return}
 if(!paused&&!(typeof aisance==='object'&&aisance.noir)){
  const h=debut26=performance.now(),A=avance27;let partie27=false;A.vrai=R.render
  if(A.image){if(A.veut()&&A.vaut()){A.tirer();R.getContext?.()?.flush?.();partie27=true;A.n++;A.d=mix(A.d||1,performance.now()-h,.05)}else A.oublier()}
  avancer31(d,now)
  if(A.veut()){
   A.prepare=true;try{dessiner15()}finally{A.prepare=false}
   if(!A.image){finir14();A.tenue=A.vide=A.sali=false}
   else if((partie27||A.tenue)&&!A.vide&&!A.sali){A.garder();A.tenue=false}
   else{A.garder();A.tirer();A.tenue=true}
  }else{dessiner15();finir14();A.tenue=false}
  if(typeof aisance==='object'&&aisance.apres){A.part=true;try{aisance.fond()}finally{A.part=false}}
  if(typeof pace==='object')pace.fin(performance.now()-h)
 }else if(avance27.image)avance27.oublier()
 suivante14()
}
function steer(e){
 let r=$('#pad').getBoundingClientRect(),x=e.clientX-r.left-r.width/2,z=e.clientY-r.top-r.height/2,d=max(r.width*.294,hypot(x,z))
 stickX=x/d;stickZ=z/d;$('#knob').style.transform='translate('+stickX*r.width*.26+'px,'+stickZ*r.width*.26+'px)'
}
function release(id){
 if(stick===id){stick=null;stickX=stickZ=0;$('#knob').style.transform=''}
 if(guard===id){guard=null;$('#guard').classList.remove('active')}
 fingers.delete(id)
}
function clearInput(){
 cancelAim();fight.press?.clear();buffered=null;keys.clear();release(stick);release(guard);fingers.clear()
 stickX=stickZ=0;$('#guard').classList.remove('active')
}
function togglePause(){
 if($('#menu').open||ended)return
 if(wire)return
 clearInput();paused=!paused;if(paused)track?.pause();else music();updateHud()
}
function blurGame(){
 clearInput()
 if(bot&&!paused&&!ended){track?.pause();paused=true;updateHud()}
}
window.onblur=blurGame
document.addEventListener('visibilitychange',()=>{if(document.hidden){track?.pause();blurGame()}else if(sound&&!muted)enableAudio()})
document.addEventListener('dblclick',e=>{if(!$('#menu').open)e.preventDefault()})
document.addEventListener('gesturestart',e=>{if(!$('#menu').open)e.preventDefault()},{passive:false})
document.addEventListener('pointerdown',e=>{
 if(e.target.closest('.sheet'))return
 let button=e.target.closest('button'),id=e.pointerId
 if(button?.closest('header,dialog,#finish,#triomphe')||$('#menu').open||button?.id==='pauseLabel'||button?.id==='view'||button?.id==='lock'||paused||e.button>0)return
 e.preventDefault()
 if(e.target.closest('#pad')){
  if(stick===null){stick=id;steer(e);$('#pad').setPointerCapture(id)}return
 }
 if(button){
  if(a.carry&&!a.k&&(button.id==='hit'||button.id==='take')){
   beginAim(id,button);button.setPointerCapture(id);return
  }
  if(button.id==='guard'){
   buffered=null
   if(guard===null&&!a.carry){guard=id;button.classList.add('active');button.setPointerCapture(id)}
  }else{
   if(button.id==='hit'){fight.press?.down(id,e.clientX,e.clientY);button.setPointerCapture(id)}
   queueAction(button.id)
  }
  return
 }
 if(fingers.size<2){C.setPointerCapture(id);fingers.set(id,[e.clientX,e.clientY])}
})
document.addEventListener('pointermove',e=>{
 if(e.pointerId===stick){steer(e);return}
 if(fight.press?.move(e.pointerId,e.clientX,e.clientY))return
 let prev=fingers.get(e.pointerId);if(!prev)return
 let x=e.clientX,y=e.clientY
 if(fingers.size===1){yaw-=(x-prev[0])*5.6/innerWidth;pitch=clamp(pitch+(y-prev[1])*1.44/innerHeight,.073,1.27)}
 else{let [u,v]=[...fingers.values()].find(z=>z!==prev);zoom=clamp(zoom*hypot(prev[0]-u,prev[1]-v)/max(1,hypot(x-u,y-v)),3.3,14)}
 fingers.set(e.pointerId,[x,y])
})
for(let name of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(name,e=>{endAim(e.pointerId,name!=='pointerup');fight.press?.up(e.pointerId);release(e.pointerId)})
document.addEventListener('wheel',e=>{
 if(!paused&&!e.target.closest?.('.sheet')){e.preventDefault();zoom=clamp(zoom*Math.exp(e.deltaY*.0012),3.3,14)}
},{passive:false})
document.addEventListener('keydown',e=>{
 if($('#menu').open||ended||['INPUT','SELECT'].includes(e.target?.tagName)||e.altKey||e.ctrlKey||e.metaKey)return
 let k=e.code
 if(e.repeat||e.target?.closest?.('#audio')&&['Space','Enter'].includes(k))return
 if(k==='Escape'||k==='KeyP'){togglePause();return}
 if(paused)return
 if(k==='Space'&&document.activeElement?.tagName==='BUTTON')document.activeElement.blur()
 enableAudio();keys.add(k)
 if(a.carry&&!a.k&&(k==='Space'||k==='KeyE')){e.preventDefault();beginAim(k);return}
 const action={KeyG:'grip',KeyK:'kick',Space:'hit',KeyF:'hit',KeyE:'take',KeyR:'rush',KeyC:'evade',KeyX:'evade',Enter:roam?.active&&'act'}[k]
 const art=!roam?.active&&{KeyI:['plongeant'],KeyJ:['fauche'],KeyU:['revers',-1],KeyO:['revers',1]}[k]
 if(art){e.preventDefault();fight.call?.(...art);return}
 if(action==='hit'&&!roam?.active)fight.press?.down(k)
 if(action){e.preventDefault();queueAction(action)}
 if(k==='KeyT')fight.lock?.()
 if(k==='KeyV')resetCamera()
})
document.addEventListener('keyup',e=>{endAim(e.code);fight.press?.up(e.code);keys.delete(e.code)})
$('#view').onclick=()=>{resetCamera();if(dist(a,b)>7.35)yaw=angle(a,b)+.105;draw();finir14()}
$('#mode').onclick=()=>{bot=!bot;reset()}
$('#speed').onclick=()=>{slow=slow===1?.5:slow===.5?.25:1;updateHud()}
$('#audio').onclick=toggleAudio
audioStatus()
$('#pause').onclick=$('#pauseLabel').onclick=togglePause
$('#reset').onclick=$('#again').onclick=reset
$('#kit').onclick=$('#newMode').onclick=()=>{
 oldPause=paused;paused=true;track?.pause();clearInput();$('#duration').value=String(limitSeconds);$('#layout').value=wanted
 $('#rules').value=free?'libre':'classique';$('#rival').value=bot?niveau:'passif'
 for(let [key,p] of [['blue',a],['red',b]]){
  $('#'+key).value=p.outfit;$('#'+key+'Gear').checked=p.gear
 }
 $('#rules').onchange();$('#menu').showModal();updateHud()
}
$('#rules').onchange=()=>{
 const locked=$('#rules').value==='classique'
 $('#custom').disabled=locked;$('#custom').hidden=locked;$('#classic').hidden=!locked
}
$('#menu').onclose=()=>{paused=oldPause;if(!paused)music();updateHud()}
$('#cancel').onclick=()=>$('#menu').close()
$('#play').onclick=()=>{
 chooseLayout($('#layout').value)
 limitSeconds=Number($('#duration').value)||0;free=$('#rules').value==='libre';{const r=$('#rival').value;bot=r!=='passif';if(niveaux[r]){niveau=r;keep.set('niveau',r)}skill=niveaux[niveau]}
 for(let [key,p] of [['blue',a],['red',b]])wear(p,free?$('#'+key).value:'armure',!free||$('#'+key+'Gear').checked)
 oldPause=false;$('#menu').close();reset()
}
onresize=()=>{resize();draw();finir14()}
reset();step(1/60);requestAnimationFrame(frame)
//@@ rival.js
'use strict'
const readings={
 hit:{share:.46,clue:'Le rival guette tes frappes en série',tip:'Pied, saisie ou charge le surprennent'},
 rush:{share:.2,clue:'Le rival attend ta charge',tip:'Feinte : Esquive pendant l\u2019élan'},
 kick:{share:.2,clue:'Le rival surveille ta jambe',tip:'Frappe ou saisis-le'},
 guard:{share:.2,clue:'Le rival veut briser ta garde',tip:'Bloque au dernier moment, ou esquive'},
 evade:{share:.22,clue:'Le rival attend la fin de tes esquives',tip:'Bloque après avoir esquivé'},
 grip:{share:.2,clue:'Le rival se méfie de ta saisie',tip:'Attaque-le de loin ou au pied'}
}
const freshHabits=()=>({hit:0,rush:0,kick:0,guard:0,evade:0,grip:0})
let habits={...freshHabits(),...keep.get('habits',{})},planned=keep.get('reading',null),reading=null,doubt=0,chain=0,chainAt=-9,gaze=0,learnAt=0
const rivalEyes=new T.Color(),amberEye=new T.Color(0xffc048),readEye=new T.Color(0x5ff5e6)

function readHabits(){
 const total=Object.values(habits).reduce((s,n)=>s+n,0)
 if(total<6)return null
 let best=null,excess=.1
 for(const [k,r] of Object.entries(readings)){const e=(habits[k]||0)/total-r.share;if(e>excess){excess=e;best=k}}
 return best
}
function showReading(){
 const chip=$('#reading');if(!chip)return
 chip.hidden=!bot||!reading
 if(reading)chip.textContent=readings[reading].clue+' · '+readings[reading].tip
}
function loseReading(){
 reading=null;showReading();say('Il ne te lit plus !',1.5);cheer(1.2);signal('unread')
 fight.remue?.('tinte',a,1)||tone(520,1180,.3,'triangle',.12)
}
rivalPlan=(p,q,when)=>{
 if(q!==a)return null
 if(when==='defend'&&reading!=='hit'&&manner?.wit&&q.k==='hit'&&chain>1&&Math.random()<(chain>2?.6:.3)*manner.wit)return 'parry'
 if(!reading)return null
 if(when==='attack')return reading==='guard'&&q.guarding?(p.attacks%2?'kick':'grip'):null
 if(when==='wait')return reading==='evade'&&q.k==='evade'&&q.u<.62
 if(q.k!==reading)return null
 let answer=null
 if(reading==='hit')answer=chain<2?null:Math.random()<(chain>2?.5:.26)?'parry':null
 else if(Math.random()<.85)answer='evade'
 if(answer)gaze=1
 return answer
}
listeners.push((name,e)=>{
 if(name==='act'&&e.p===a&&bot){
  if(e.k in habits)habits[e.k]++
  if(e.k==='hit'){chain=t-chainAt<1.35?chain+1:1;chainAt=t}
 }
 if(name==='hit'&&e.p===b&&bot&&reading&&!closing){
  if(e.kind!==reading&&!(reading==='grip'&&['shove','slam'].includes(e.kind))&&++doubt>=3)loseReading()
 }
 if(name==='end'&&bot){
  planned=readHabits();for(const k in habits)habits[k]*=.45
  keep.set('habits',habits);keep.set('reading',planned)
 }
 if(name==='round'){
  doubt=0;chain=0;gaze=0
  reading=bot&&!wire&&(manner?manner.learns:skill>=.6)&&readings[planned]?planned:null;learnAt=t+7
  showReading()
  if(reading)say(readings[reading].clue,2.8)
 }
 if(name==='tick'){
  if(bot&&a.guarding)habits.guard+=e.d*.9
  if(bot&&manner?.learns&&!closing&&t>learnAt){learnAt=t+7;const k=readHabits();if(k&&k!==reading){reading=k;doubt=0;showReading();say(readings[k].clue,2.4);fight.remue?.('tinte',a)||tone(330,247,.3,'triangle',.08)}}
  gaze=max(0,gaze-e.d*1.7)
  const glow=reading?.45+.55*gaze:0
  b.gaze(rivalEyes.copy(amberEye).lerp(readEye,min(1,glow*1.6)).getHex())
 }
})
//@@ eclat.js
'use strict'
const gentle=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches
const miroir={target:null,probe:null,face:6,hidden:[],complet:false}
if(!R.software){
 miroir.target=new T.WebGLCubeRenderTarget(256,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
 miroir.probe=new T.CubeCamera(.4,640,miroir.target);miroir.probe.position.set(0,1.75,0);miroir.probe.coordinateSystem=R.coordinateSystem;miroir.probe.updateCoordinateSystem();mirrorSky=miroir.target.texture
 for(const m of [armoury.cloak,...fighters.flatMap(p=>[p.cloak,p.hard])]){m.envMap=mirrorSky;m.needsUpdate=true}
 for(const m of mats.values())if(m.userData.metal){
  m.envMap=mirrorSky;m.needsUpdate=true
  m.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <envmap_fragment>',`
    vec3 lit=outgoingLight;
    #include <envmap_fragment>
    float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.4);
    vec3 mirror=textureCube(envMap,vec3(flipEnvMap*reflectVec.x,reflectVec.yz),3.2).rgb;
    outgoingLight=lit*(.86-.2*rim)+mirror*mix(diffuseColor.rgb*1.25,vec3(1.),rim)*(.36+.5*rim);
   `)
  }
 }
}
function reflect(all=false){
 const {target,probe}=miroir;if(!target)return
 const off=world.children.filter(o=>o!==land&&!o.isLight&&!supporters.some(s=>s.g===o)&&o.visible),shown=walls.map(o=>o.visible),auto=R.shadowMap.autoUpdate
 off.forEach(o=>o.visible=false);walls.forEach(o=>o.visible=true);signal('mirror',{on:true});R.shadowMap.autoUpdate=false
 const luit=[];land.traverse(o=>{const m=o.material;if(o.isMesh&&o.layers.mask&&(m.length?m.some(m=>m.envMap===target.texture):m.envMap===target.texture)){luit.push([o,o.layers.mask]);o.layers.mask=0}})
 if(all){probe.update(R,world);miroir.face=6}
 else{
  const i=miroir.face++,keepMips=target.texture.generateMipmaps,before=R.getRenderTarget();target.texture.generateMipmaps=i===5&&keepMips
  R.setRenderTarget(target,i);R.render(world,probe.children[i]);R.setRenderTarget(before);target.texture.generateMipmaps=keepMips
 }
 if(miroir.face>5)miroir.complet=true
 for(const [o,m] of luit)o.layers.mask=m
 R.shadowMap.autoUpdate=auto;off.forEach(o=>o.visible=true);walls.forEach((o,i)=>o.visible=shown[i]);signal('mirror',{on:false})
}
const suns=world.children.filter(o=>o.isDirectionalLight),sunMain=shadowSun||suns[0],hemi=world.children.find(o=>o.isHemisphereLight)
let skyDome=backdrop.children.find(o=>o.material?.side===T.BackSide)
const skies=[],coolSun=suns.find(o=>o!==sunMain),addHour=(target,...c)=>{const [g,p,q,r]=c.map(x=>new T.Color(x));skies.push((o,k,n)=>target.copy(p).lerp(g,o).lerp(q,k).lerp(r,n))}
for(const q of [[sunMain.color,0xffdca4,0xffefd0,0xffb56e,0x9db4f2],[hemi.color,0xf3f4ff,0xfffaff,0xffd3c4,0x6d84cc],[hemi.groundColor,0xdca98c,0xe6bcaf,0xc79ab0,0x544c80],[world.fog.color,0xf4dcb8,0xffe6ca,0xffb887,0x2a3a68]])addHour(...q)
if(skyDome)addHour(skyDome.material.color,0xffffff,0xffffff,0xffc7a4,0x28366c)
lens.night=lens.indoor=0;lens.gold=1;let shownDusk=-1,shownNight=-1,shownIn=0,shownGold=-1
let heures48=0
function daylight(){
 if(R.software||abs(shownDusk-lens.dusk)<.004&&abs(shownNight-lens.night)<.004&&abs(shownGold-lens.gold)<.004&&shownIn===lens.indoor)return
 heures48++;shownDusk=lens.dusk;shownNight=lens.night;shownIn=lens.indoor;shownGold=lens.gold;for(const f of skies)f(shownGold,shownDusk,shownNight)
 hemi.intensity=mix(1.66-.2*shownGold-.24*shownDusk,1.12,shownNight);sunMain.intensity=mix(2.1+.42*shownGold+.1*shownDusk,.86,shownNight);if(coolSun)coolSun.intensity=mix(1.06-.2*shownGold,.62,shownNight)
 if(shownIn){hemi.intensity*=.62;sunMain.intensity*=.46;if(coolSun)coolSun.intensity*=.4}
}
const marks=(()=>{
 if(R.software)return null
 const c=document.createElement('canvas');c.width=384;c.height=128
 const g=c.getContext('2d'),gris=v=>`rgb(${v},${v},${Math.min(255,v+(v<128?5:0))})`,al=(i,k=1)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};g.fillStyle=gris(128);g.fillRect(0,0,384,128)
 const case9=(n,f)=>{g.save();g.beginPath();g.rect(n*128,0,128,128);g.clip();g.translate(n*128,0);f();g.restore()}
 case9(0,()=>{const pied=k=>{g.save();g.translate(64,64);g.scale(k,.03+k*.97);g.translate(-64,-64);g.beginPath();g.moveTo(64,9);g.bezierCurveTo(98,9,105,40,95,63);g.bezierCurveTo(90,74,86,78,86,85);g.bezierCurveTo(91,105,84,120,64,120);g.bezierCurveTo(44,120,37,105,42,85);g.bezierCurveTo(42,78,38,74,33,63);g.bezierCurveTo(23,40,30,9,64,9);g.closePath();g.restore()}
  g.shadowColor=gris(158);g.shadowBlur=9;g.fillStyle=gris(150);pied(.98);g.fill();g.shadowColor=gris(94);g.shadowBlur=4;g.fillStyle=gris(95);pied(.84);g.fill();g.shadowBlur=0;pied(.84);g.clip();g.fillStyle='rgba(120,120,124,.8)';g.fillRect(0,71,128,14)
  g.fillStyle=gris(82);for(const [x,y] of [[50,27],[64,22],[78,27],[45,42],[58,38],[71,38],[84,42],[48,57],[64,54],[80,57],[54,97],[74,97],[64,108]]){g.beginPath();g.arc(x,y,3.6,0,7);g.fill()}})
 case9(1,()=>{g.lineCap='round';for(let i=0;i<34;i++){const x=22+84*al(i),y=10+34*al(i,2),l=46+52*al(i,3),v=i%3?94+20*al(i,4):138+16*al(i,4);g.strokeStyle=gris(Math.round(v));g.globalAlpha=.25+.35*al(i,5);g.lineWidth=3+7*al(i,6);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+5*(al(i,7)-.5),y+l*.5,x+4*(al(i,8)-.5),Math.min(118,y+l));g.stroke()}
  g.globalAlpha=1;for(const [y0,y1] of [[0,34],[128,94]]){const d=g.createLinearGradient(0,y0,0,y1);d.addColorStop(0,'rgba(128,128,128,1)');d.addColorStop(1,'rgba(128,128,128,0)');g.fillStyle=d;g.fillRect(0,Math.min(y0,y1),128,34)}for(const [x0,x1] of [[0,30],[128,98]]){const d=g.createLinearGradient(x0,0,x1,0);d.addColorStop(0,'rgba(128,128,128,1)');d.addColorStop(1,'rgba(128,128,128,0)');g.fillStyle=d;g.fillRect(Math.min(x0,x1),0,30,128)}})
 case9(2,()=>{const tour=(r,k)=>{g.beginPath();for(let i=0;i<=72;i++){const a=i/72*tau,q=r*(1+k*(.5*sin(a*3+1)+.35*sin(a*7+2)+.3*sin(a*11)));g[i?'lineTo':'moveTo'](64+q*cos(a),64+q*sin(a))}g.closePath()}
  g.lineCap='round';for(let i=0;i<30;i++){const a=(i+al(i))/30*tau,r=36+6*al(i,2),l=8+13*al(i,3);g.strokeStyle=gris(i%2?152:104);g.globalAlpha=.55;g.lineWidth=1.5+3*al(i,4);g.beginPath();g.moveTo(64+r*cos(a),64+r*sin(a));g.lineTo(64+(r+l)*cos(a),64+(r+l)*sin(a));g.stroke()}g.globalAlpha=1
  g.shadowColor=gris(158);g.shadowBlur=7;g.fillStyle=gris(154);tour(41,.09);g.fill();g.shadowColor=gris(92);g.shadowBlur=5;g.fillStyle=gris(92);tour(34,.08);g.fill();g.shadowBlur=0;const d=g.createRadialGradient(64,64,4,64,64,30);d.addColorStop(0,'rgba(122,122,124,.9)');d.addColorStop(1,'rgba(122,122,124,0)');g.fillStyle=d;tour(32,.08);g.fill()})
 const tx=new T.CanvasTexture(c);tx.anisotropy=4
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.DstColorFactor,blendDst:T.SrcColorFactor,uniforms:{uT:{value:tx}},
  vertexShader:'attribute float genre;varying vec3 q;void main(){q=vec3(uv,genre);gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D uT;varying vec3 q;void main(){gl_FragColor=vec4(texture2D(uT,vec2((clamp(q.x,.012,.988)+floor(q.z+.5))/3.,q.y)).rgb,1.);}'})
 const forme=new T.PlaneGeometry(1,1).rotateX(-PI/2);forme.setAttribute('genre',new T.InstancedBufferAttribute(new Float32Array(320),1))
 const m=new T.InstancedMesh(forme,mat,320)
 m.frustumCulled=false;m.count=0;m.renderOrder=-1;m.name='traces';world.add(m);return m
})()
const spot=new T.Object3D(),posees9=new Float32Array(960);let markIndex=0
function mark(x,z,h,w,l){
 if(!marks||level(x,z)>0||hypot(x,z)>radius)return
 const n=w>1?2:l>.38?1:0,k=n?1:1.12;spot.position.set(x,.03,z);spot.rotation.set(0,h,0);spot.scale.set(w*k,1,l*k);spot.updateMatrix()
 let i=-1,pres=n>1?.25:n?.05:.024;for(let k9=min(320,markIndex);k9--;){const o=k9*3,X=posees9[o]-x,Z=posees9[o+1]-z,D=posees9[o+2]===n?X*X+Z*Z:9;if(D<pres){pres=D;i=k9}}
 if(i<0)i=markIndex++%320
 const G=marks.geometry.attributes.genre;posees9[i*3]=x;posees9[i*3+1]=z;posees9[i*3+2]=n;marks.setMatrixAt(i,spot.matrix);G.setX(i,n);G.needsUpdate=true
 marks.count=min(320,markIndex);marks.instanceMatrix.needsUpdate=true
}
const kickCam={x:0,z:0,y:0,vx:0,vy:0,vz:0};let slowUntil=0,slowRate=1,clockNow=0
function jolt(h,power){
 if(gentle)return
 kickCam.vx-=sin(h)*power;kickCam.vz-=cos(h)*power;kickCam.vy+=power*.35;lens.fov=-min(3.2,power*1.1)
}
function suspend(seconds,rate){if(wire)return;slowUntil=clockNow+seconds*1000;slowRate=rate}
listeners.push((name,e)=>{
 if(name==='step'&&e.p.floor<.02)mark(e.l.px,e.l.pz,e.l.heading,.2,.34)
 else if(name==='tick'){
  for(const p of fighters)if(!p.air&&p.floor<.02&&(p.k==='hurt'||p.k==='evade'||p.k==='rush'&&p.u>rushStart||p.k==='fall')){
   if(hypot(p.x-(p.markX??99),p.z-(p.markZ??99))>.3){p.markX=p.x;p.markZ=p.z;mark(p.x,p.z,p.dir,p.k==='fall'?.6:.34,.62)}
  }
  const worn=!bot?0:typeof souffle==='object'&&souffle.on?clamp((misere(a)+misere(b))*.72):clamp((2*maxHP-a.hp-b.hp)/170)
  lens.dusk+=(worn-lens.dusk)*min(1,e.d*.8)
  const C=kickCam;for(let d=e.d,fin=coupe14();d>.00001;){const h=min(fin,d);d-=h;C.vx+=(-C.x*210-C.vx*17)*h;C.x+=C.vx*h;C.vy+=(-C.y*210-C.vy*17)*h;C.y+=C.vy*h;C.vz+=(-C.z*210-C.vz*17)*h;C.z+=C.vz*h}
  lens.x=C.x;lens.y=C.y;lens.z=C.z
  lens.fov*=Math.exp(-e.d*9)
 }else if(name==='hit'){
  jolt(e.h,.5+e.points*.13)
  if(!e.p.hp&&bot)suspend(.75,.3)
 }else if(name==='parry'){roar.banner=1;jolt(angle(e.p,e.q),1.1);suspend(.32,.34)}
 else if(name==='break')jolt(e.p.dir,1.5)
 else if(name==='drop'||name==='land'){jolt(e.p.dir,name==='drop'?2.1:.9);mark(e.p.x,e.p.z,0,1.5,1.5)}
 else if(name==='round'){
  Object.assign(kickCam,{x:0,y:0,z:0,vx:0,vy:0,vz:0});slowUntil=0;lens.tempo=1;lens.fov=lens.x=lens.y=lens.z=0;lens.dusk=lens.night=0;shine.value=1;miroir.face=0;if(!miroir.complet&&typeof coulisses==='object'&&coulisses.pret)reflect(true)
 }else if(name==='draw'){
  clockNow=typeof performance==='object'?performance.now():0
  lens.tempo=clockNow<slowUntil?slowRate:min(1,lens.tempo+.06);daylight();if(miroir.face<6&&!(typeof veiled==='boolean'&&veiled)&&!(roam.active&&outside)&&!(typeof stage==='object'&&stage&&(stage.t<.12||(miroir.tour=(miroir.tour||0)+1)%3)))reflect()
 }
})
//@@ broderie.js
'use strict'
const brodeur12=(()=>{
 const {floor,round,ceil}=Math,N=24,B={N,figures:{},genres:{},champs:{},formes:{},prets:new Map()}
 const noeud=s=>{const c=s.endsWith('!'),[x,y]=(c?s.slice(0,-1):s).split(',').map(Number);return {x,y,c}}
 function courbe(P,ferme){
  const n=P.length,out=[],bout=ferme?n:n-1,D=(p,q)=>hypot(q.x-p.x,q.y-p.y)||1e-6
  const pente=i=>{const q=P[i];if(q.c||!ferme&&(i===0||i===n-1))return null;const a=P[(i+n-1)%n],b=P[(i+1)%n],u=D(a,q),v=D(q,b);return [((q.x-a.x)/u*v+(b.x-q.x)/v*u)/(u+v),((q.y-a.y)/u*v+(b.y-q.y)/v*u)/(u+v)]},T9=P.map((_,i)=>pente(i))
  for(let i=0;i<bout;i++){
   const p=P[i],q=P[(i+1)%n],L=D(p,q);let s=T9[i],e=T9[(i+1)%n];const cx=(q.x-p.x)/L,cy=(q.y-p.y)/L
   if(!s&&!e){out.push(p.x,p.y);continue}
   s=s||[1.5*cx-.5*e[0],1.5*cy-.5*e[1]];e=e||[1.5*cx-.5*s[0],1.5*cy-.5*s[1]]
   const m=max(2,min(14,ceil(L/5)));for(let k=0;k<m;k++){const t9=k/m,a=t9*t9*(3-2*t9),h=t9*(1-t9)*(1-t9)*L,g=t9*t9*(1-t9)*L;out.push(p.x+(q.x-p.x)*a+s[0]*h-e[0]*g,p.y+(q.y-p.y)*a+s[1]*h-e[1]*g)}}
  if(!ferme)out.push(P[n-1].x,P[n-1].y);return out}
 function trait(L,w0,w1){
  const n=L.length/2,G=[],Dr=[];for(let i=0;i<n;i++){const a=max(0,i-1),b=min(n-1,i+1),dx=L[b*2]-L[a*2],dy=L[b*2+1]-L[a*2+1],q=hypot(dx,dy)||1,w=(w0+(w1-w0)*i/(n-1))/2,X=L[i*2],Y=L[i*2+1];G.push([X-dy/q*w,Y+dx/q*w]);Dr.push([X+dy/q*w,Y-dx/q*w])
   if(i===0||i===n-1){const s=i?1:-1,R9=[];if(w>1.2)for(let k=1;k<6;k++){const h=k*PI/6;R9.push([X+(-dy/q*cos(h)+s*dx/q*sin(h))*w,Y+(dx/q*cos(h)+s*dy/q*sin(h))*w])}if(i)G.push(...R9);else G.unshift(...R9.reverse())}}
  return [...G,...Dr.reverse()].flat()}
 const jumeau=L=>{const o=L.slice();for(let i=0;i<o.length;i+=2)o[i]=-o[i];return o}
 function lire(texte){
  const C=[];for(let q of texte.split(';')){q=q.trim();if(!q)continue;const jour=q[0]==='-'&&/^-\s*[o|&]/.test(q);if(jour)q=q.slice(1).trim();const m=q[0]==='|',d=q[0]==='&';if(m||d)q=q.slice(1).trim();let L
   if(q[0]==='o'){const [x,y,rx,ry=rx,a=0]=q.slice(1).trim().split(/[\s,]+/).map(Number),c=cos(a*PI/180),s=sin(a*PI/180);L=[];for(let i=0,n=max(12,min(40,ceil((rx+ry)*.7)));i<n;i++){const u=rx*cos(i*tau/n),v=ry*sin(i*tau/n);L.push(x+u*c-v*s,y+u*s+v*c)}}
   else if(q[0]==='~'){const [t9,...P]=q.slice(1).trim().split(/\s+/),[w0,w1=w0]=t9.split('/').map(Number);L=trait(courbe(P.map(noeud),false),w0,w1)}
   else{let P=q.split(/\s+/).map(noeud);if(m){const R9=[...P].reverse().filter((p,i,A)=>!(abs(p.x)<.01&&(i===0||i===A.length-1))).map(p=>({x:-p.x,y:p.y,c:p.c}));P=[...P,...R9]}L=courbe(P,true)}
   for(const l of d?[L,jumeau(L)]:[L]){l.jour=jour;C.push(l)}}
  return C}
 B.lire=lire
 const traces=new Map(),tracesDe=k=>{let L=traces.get(k);if(!L)traces.set(k,L=(B.figures[k]?.t||[]).map(([c,d,o={}])=>({c,C:lire(d),o})));return L}
 B.pieces=tracesDe
 const VIDE='.'.repeat(N*N),fils0=[0xf2b83c,0xe9edf4,0xb82a2a,0x1f3f9a,0x1f7a48,0x6a2a86,0x201a26,0xe8742a],hexa=v=>Number.isInteger(v)&&v>=0&&v<=0xffffff,rang=(v,d=0)=>Number.isInteger(v)&&v>=0&&v<8?v:d,borne=(v,a,b,d)=>Number.isFinite(+v)&&v!==null?clamp(+v,a,b):d
 B.VIDE=VIDE;B.fils0=fils0;B.max=8
 const sait=(O,k)=>typeof k==='string'&&({}).hasOwnProperty.call(O,k)
 B.propre=o=>{
  o=o&&typeof o==='object'?o:{};const F=Array.isArray(o.fils)?o.fils:[],q=o.champ&&typeof o.champ==='object'?o.champ:{},D={fils:fils0.map((c,i)=>hexa(F[i])?F[i]:c),champ:{p:sait(B.champs,q.p)?q.p:'sans',c:[0,1,2].map(i=>rang(q.c?.[i],[2,0,3][i])),bord:q.bord===null||q.bord===undefined?null:rang(q.bord),forme:sait(B.formes,q.forme)?q.forme:'ecu'},cerne:o.cerne===null||o.cerne===undefined?null:rang(o.cerne),figs:[]}
  for(const f of (Array.isArray(o.figs)?o.figs:[]).slice(0,B.max))if(f&&sait(B.figures,f.k))D.figs.push({k:f.k,x:borne(f.x,-1.2,1.2,0),y:borne(f.y,-1.2,1.2,0),s:borne(f.s,.15,2.2,1),r:borne(f.r,-360,360,0)%360,m:f.m?1:0,c:[0,1,2].map(i=>rang(f.c?.[i],[0,1,6][i]))})
  D.cases=typeof o.cases==='string'&&o.cases.length===N*N&&/^[.0-7x]+$/.test(o.cases)?o.cases:VIDE;return D}
 B.vide=D=>D.champ.p==='sans'&&!D.figs.length&&!/[0-7]/.test(D.cases)
 B.formes={ecu:'|0,-96! 86,-96! 87,-30 80,14 56,58 24,86 0,98!',rond:'o 0,0,95',losange:'0,-100! 88,0! 0,100! -88,0!',banniere:'-88,-94! 88,-94! 88,94! 0,72! -88,94!',tournoi:'|0,-88 44,-90 88,-98! 80,-40 86,10 70,58 34,88 0,98!',carre:'-90,-90! 90,-90! 90,90! -90,90!'}
 const contourDe=f=>typeof f==='string'?(contourDe[f]??=lire(B.formes[f]||B.formes.ecu)):[f]
 const rentrer=(L,e)=>{const n=L.length/2,o=[],E=typeof e==='number'?null:e;let s=0;for(let i=0;i<n;i++){const j=(i+1)%n;s+=L[i*2]*L[j*2+1]-L[j*2]*L[i*2+1]}s=s>0?1:-1;for(let i=0;i<n;i++){const a=(i+n-1)%n,b=(i+1)%n,ux=L[i*2]-L[a*2],uy=L[i*2+1]-L[a*2+1],vx=L[b*2]-L[i*2],vy=L[b*2+1]-L[i*2+1],lu=hypot(ux,uy)||1,lv=hypot(vx,vy)||1;let nx=-(uy/lu+vy/lv),ny=ux/lu+vx/lv;const q=hypot(nx,ny)||1,c=max(.45,q/2),w=E?E[i]:e;o.push(L[i*2]+s*nx/q*w/c,L[i*2+1]+s*ny/q*w/c)}return o}
 B.vue=(W,H,x=-1,y=-1,l=2,h=2)=>({W,H,x0:new Float64Array(H).fill(x+l/W/2),dx:new Float64Array(H).fill(l/W),y:Float64Array.from({length:H},(_,j)=>y+h*(j+.5)/H)})
 const poids=new Float32Array(10)
 B.carte=(D,V,{champ=null,sans=false}={})=>{
  const {W,H,x0,dx,y:Y}=V,I=new Uint8Array(W*H),G=[null],X=[],ajoute=o=>{if(G.length<255)G.push(o);return G.length-1}
  const remplir=(C,id)=>{let a=9,b=-9,trous=null;for(const L of C)for(let i=1;i<L.length;i+=2){if(L[i]<a)a=L[i];if(L[i]>b)b=L[i]}
   let j0=0,j1=H-1;while(j0<H&&Y[j0]<a)j0++;while(j1>=0&&Y[j1]>b)j1--;if(j1<j0)return;if(C.some(L=>L.jour))trous=I.slice(j0*W,(j1+1)*W)
   for(const L of [...C].sort((p,q)=>!!p.jour-!!q.jour)){const n=L.length;for(let j=j0;j<=j1;j++){const y=Y[j];X.length=0;for(let i=0,k=n-2;i<n;k=i,i+=2){const p=L[k+1],q=L[i+1];if(p<=y!==q<=y)X.push(L[k]+(y-p)/(q-p)*(L[i]-L[k]))}
    if(!X.length)continue;if(X.length>2)X.sort((u,v)=>u-v);else if(X[0]>X[1]){const t9=X[0];X[0]=X[1];X[1]=t9}const s=x0[j],d=dx[j],o=j*W;for(let i=0;i+1<X.length;i+=2){const u=max(0,ceil((X[i]-s)/d)),v=min(W-1,floor((X[i+1]-s)/d));for(let k=u;k<=v;k++)I[o+k]=L.jour?trous[o+k-j0*W]:id}}}}
  const cent=(L,k=.01)=>L.map(v=>v*k)
  let fond=0;const P=B.champs[D.champ.p];if(P?.f&&!sans){
   const F=champ?[champ]:contourDe(D.champ.forme).map(L=>cent(L)),ids=[];for(let i=0;i<P.n;i++)ids.push(ajoute({c:D.champ.c[i],a:P.a?.[i]??(i%2?-.55:.55),n:1,m:2,k:1}));remplir(F,ids[0]);fond=ids[0]
   if(P.n>1)for(let j=0;j<H;j++)for(let i=0,o=j*W,x=x0[j],y=Y[j];i<W;i++,o++,x+=dx[j])if(I[o])I[o]=ids[P.f(x,y)]
   if(D.champ.bord!==null){const b=ajoute({c:D.champ.bord,a:0,n:1,m:3,k:1}),J=new Uint8Array(I);remplir(F.map(L=>rentrer(L,.13)),255);for(let o=0;o<I.length;o++)I[o]=I[o]===255?J[o]:J[o]?b:0}}
  D.figs.forEach((f,rg)=>{const h=f.r*PI/180,c=cos(h)*f.s*.0092,s=sin(h)*f.s*.0092,m=f.m?-1:1
   for(const {c:t9,C,o} of tracesDe(f.k)){const Q=C.map(L=>{const q=new Float64Array(L.length);for(let i=0;i<L.length;i+=2){const u=L[i]*m,v=L[i+1];q[i]=f.x+u*c-v*s;q[i+1]=f.y+u*s+v*c}q.jour=L.jour;return q}),ang=(o.a??[38,-38,70][t9-1]??38)*PI/180
    remplir(Q,ajoute({c:f.c[t9-1]??0,a:(m<0?PI-ang:ang)+h,r:o.r?[f.x+(o.r[0]*m*c-o.r[1]*s),f.y+(o.r[0]*m*s+o.r[1]*c)]:null,n:2,m:1,k:o.k??1,f:rg,t:t9}))}})
  if(/[^.]/.test(D.cases)){const Q=D.cases,id=new Uint8Array(10),k9=new Int8Array(N*N);for(let i=0;i<N*N;i++)k9[i]=Q[i]==='.'?-1:Q[i]==='x'?8:+Q[i];const de=c=>id[c]||(id[c]=ajoute({c,a:[.7,-.7,1.2,.2,-1.2,.45,-.3,1][c],n:3,m:1,k:1,h:200+c}))
   for(let j=0;j<H;j++){const gy=(Y[j]+1)*N/2,b=floor(gy);if(gy<-.5||gy>N+.5)continue;const v=gy-b-.5,wy=[.5*(.5-v)*(.5-v),.75-v*v,.5*(.5+v)*(.5+v)];let vieux=-99,plein=-2
    for(let i=0,o=j*W,x=x0[j];i<W;i++,o++,x+=dx[j]){const gx=(x+1)*N/2,a=floor(gx);if(a<-1||a>N)continue
     if(a!==vieux){vieux=a;plein=-2;for(let q=-1;q<2&&plein!==-3;q++)for(let p=-1;p<2;p++){const X9=a+p,Y9=b+q,c=X9<0||Y9<0||X9>=N||Y9>=N?-1:k9[Y9*N+X9];if(plein===-2)plein=c;else if(plein!==c){plein=-3;break}}}
     let c=plein;if(plein===-3){poids.fill(0);const u=gx-a-.5,wx=[.5*(.5-u)*(.5-u),.75-u*u,.5*(.5+u)*(.5+u)];let tot=0;for(let q=0;q<3;q++)for(let p=0;p<3;p++){const X9=a+p-1,Y9=b+q-1;if(X9<0||Y9<0||X9>=N||Y9>=N)continue;const z=k9[Y9*N+X9];if(z>=0){const w=wx[p]*wy[q];poids[z]+=w;tot+=w}}
      if(tot<.46)continue;c=0;for(let z=1;z<9;z++)if(poids[z]>poids[c])c=z}
     if(c<0)continue;if(c===8){const n=G[I[o]]?.n;if(n>1)I[o]=fond&&V.champ9?V.champ9[o]:0;continue}I[o]=de(c)}}}
  return {I,G,W,H}}
 B.tracer=(D,V,o={})=>{V.champ9=D.cases.includes('x')&&D.champ.p!=='sans'&&!o.sans?B.carte({...D,figs:[],cases:VIDE},V,o).I:null;return B.carte(D,V,o)}
 function distances(S,W,H,ax,ay){
  const n=W*H,F=new Float32Array(n),c=sqrt(ax*ax+ay*ay)*.98;for(let i=0;i<n;i++)F[i]=S[i]?0:9
  for(let y=0;y<H;y++)for(let x=0,i=y*W;x<W;x++,i++){let v=F[i];if(v===0)continue;if(x){const q=F[i-1]+ax;if(q<v)v=q}if(y){let q=F[i-W]+ay;if(q<v)v=q;if(x){q=F[i-W-1]+c;if(q<v)v=q}if(x<W-1){q=F[i-W+1]+c;if(q<v)v=q}}F[i]=v}
  for(let y=H-1;y>=0;y--)for(let x=W-1,i=y*W+x;x>=0;x--,i--){let v=F[i];if(v===0)continue;if(x<W-1){const q=F[i+1]+ax;if(q<v)v=q}if(y<H-1){let q=F[i+W]+ay;if(q<v)v=q;if(x<W-1){q=F[i+W+1]+c;if(q<v)v=q}if(x){q=F[i+W-1]+c;if(q<v)v=q}}F[i]=v}
  return F}
 const lisieres=(I,W,H)=>{const S=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0,i=y*W;x<W;x++,i++){const a=I[i];if(x<W-1&&I[i+1]!==a)S[i]=S[i+1]=1;if(y<H-1&&I[i+W]!==a)S[i]=S[i+W]=1}return S}
 B.metaux=new Set([0xf2b83c,0xffdf8c,0xe9edf4,0xc9743a,0xe6a07c,0x9fb2cc]);const hache=n=>{n=Math.imul(n^n>>>15,0x2c1b3c6d);n=Math.imul(n^n>>>12,0x297a2d39);return ((n^n>>>15)>>>0)/4294967296}
 B.coudre=function*(D,V,{drap=0x1742bc,champ=null,sans=false,gros=1,ombre=true}={}){
  const K=B.tracer(D,V,{champ,sans}),{I,G,W,H}=K,{x0,dx,y:Y}=V,n=W*H,C=new Uint8ClampedArray(n*4),Z=new Uint8Array(n),ax=dx[H>>1],ay=H>1?abs(Y[1]-Y[0]):ax,px=max(ax,ay);yield
  const E=distances(lisieres(I,W,H),W,H,ax,ay);yield
  const niveau9=new Uint8Array(256);G.forEach((g,i)=>niveau9[i]=g&&g.n>1?1:0);const haut=new Uint8Array(n);let mele=0;for(let i=0;i<n;i++)if(I[i]){if(niveau9[I[i]])haut[i]=1;else mele=1}const E2=mele?distances(lisieres(haut,W,H),W,H,ax,ay):E;yield
  const fil=c=>{const h=D.fils[c];return [h>>16&255,h>>8&255,h&255,B.metaux.has(h)?1:0]},lum=c=>(c[0]*.3+c[1]*.59+c[2]*.11)/255,F=G.map(g=>g&&fil(g.c)),dr=[drap>>16&255,drap>>8&255,drap&255]
  const sombre=dr.map(v=>v*.26+[10,6,12][0]*.4),cerne=D.cerne===null?null:fil(D.cerne),cord=cerne||[...sombre,0],e=.0235*gros,wc=max(.030*gros,px*1.35),rim=.052*gros,wo=.075*gros
  for(let j=0;j<H;j++){const y=Y[j];for(let i=0,o=j*W,x=x0[j];i<W;i++,o++,x+=dx[j]){
    let r=I[o],g=G[r];const d2=E2[o]-px*.5,d1=E[o]-px*.5,q=o*4
    if((!g||g.n===1)&&d2<wc||!g&&d1<wc){
     if(!g&&d2>=wc&&D.champ.bord===null&&cerne===null&&d1>=wc*.8)continue
     const X9=d2<wc?E2:E,d=max(0,d2<wc?d2:d1),nx=X9[i?o-1:o]-X9[i<W-1?o+1:o],ny=X9[j?o-W:o]-X9[j<H-1?o+W:o],l=sqrt(nx*nx+ny*ny)||1,s=(x*ny-y*nx)/l/(e*2.1),v=d/wc,p=1-(2*v-1)*(2*v-1),f=s+v*.9-floor(s+v*.9),t9=(.62+.5*p)*(.82+.30*sin(PI*f))*(.93+.14*hache(floor(s+v*.9)*13+7)),b=cerne?cerne[3]*max(0,p-.55)*70:0
     C[q]=cord[0]*t9+b;C[q+1]=cord[1]*t9+b;C[q+2]=cord[2]*t9+b;C[q+3]=255;Z[o]=cerne?172+(cerne[3]?46:0)+30*p*(.7+.3*sin(PI*f)):84+38*p;continue}
    if(!g){if(ombre){const d=min(d1,d2)-wc;if(d<wo){const a=1-d/wo;C[q]=8;C[q+1]=4;C[q+2]=12;C[q+3]=118*a*a;Z[o]=0}}continue}
    let c=cos(g.a),s=sin(g.a),u,v;if(g.r){const X9=x-g.r[0],Y9=y-g.r[1],l=sqrt(X9*X9+Y9*Y9);v=atan2(Y9,X9)*.42;u=l}else{u=x*c+y*s;v=y*c-x*s}
    const larg=g.m===2?e*1.25:e,k=floor(v/larg),h1=hache(k*7919+(g.h||r)*131);if(d1<.02&&!g.r){const z=(h1-.5)*.026/px,i2=i+round(c*z),j2=j+round(s*z);if(i2>=0&&j2>=0&&i2<W&&j2<H){const r2=I[j2*W+i2];if(r2!==r&&r2&&G[r2].n===g.n){r=r2;g=G[r2]}}}
    const w=F[r],f=v/larg-k-.5,p=1-4*f*f,L=g.m===2?.115*gros:.21*gros,t9=u/L+k*.381966,m=t9-floor(t9),bout=min(1,min(m,1-m)*L/(.016*gros)),b=min(1,max(0,d1)/rim),bo=sqrt(max(0,1-(1-b)*(1-b))),fin=min(1,larg/px*.42)
    if(g.m===2){
     const t2=(1+fin*(.13*p-.09)+fin*.10*(h1-.5))*(1-.12*fin*(1-bout))*(.80+.20*bo)*g.k;C[q]=w[0]*t2;C[q+1]=w[1]*t2;C[q+2]=w[2]*t2;Z[o]=(w[3]?205:150)+fin*13*p*bout+4*bo}
    else if(g.m===3){const s9=(x-y)*9+floor(d1/.04)*.5,t2=(.92+.16*(s9-floor(s9)<.5?1:0))*(.72+.28*bo)*(1+fin*(.14*p-.08));C[q]=w[0]*t2;C[q+1]=w[1]*t2;C[q+2]=w[2]*t2;Z[o]=(w[3]?218:166)+16*bo}
    else{
     const t2=(.76+.24*bo+fin*(.24*p-.15)+fin*.13*(h1-.5))*(1-.17*fin*(1-bout))*g.k,b9=(w[3]?46:20)*max(0,p-.45)*bo*fin;C[q]=w[0]*t2+b9;C[q+1]=w[1]*t2+b9;C[q+2]=w[2]*t2+b9*.86;Z[o]=min(255,(w[3]?218:162)+22*bo+fin*14*p*bout)}
    C[q+3]=255}if(j%48===47)yield}
  return {C,Z,W,H,K}}
 B.fini=g=>{let r=g.next();while(!r.done)r=g.next();return r.value}
 B.eclairer=(q,o)=>B.fini(B.eclaircir(q,o))
 B.eclaircir=function*({C,Z,W,H},{fond=null,force=1}={}){
  const o=new Uint8ClampedArray(W*H*4),f=fond===null?null:[fond>>16&255,fond>>8&255,fond&255],z=(i)=>C[i*4+3]===255?Z[i]:C[i*4+3]?70:78
  for(let y=0,i=0;y<H;y++){if(y%40===39)yield;for(let x=0;x<W;x++,i++){const q=i*4,a=C[q+3]/255;if(!a&&!f)continue;const gx=z(x?i-1:i)-z(x<W-1?i+1:i),gy=z(y?i-W:i)-z(y<H-1?i+W:i),l=1/hypot(gx*.020*force,gy*.020*force,1),n=(-gx*.020*force*-.52-gy*.020*force*-.62+.59)*l,k=C[q+3]===255?.50+.86*max(0,n):1,s=C[q+3]===255&&Z[i]>140?Math.pow(max(0,min(1,(-gx*.020*force*-.27-gy*.020*force*-.33+.905)*l)),26)*(Z[i]>210?74:26):0
   for(let c=0;c<3;c++){const v=C[q+c]*k+s;o[q+c]=f?f[c]*(1-a)+v*a:v}o[q+3]=f?255:C[q+3]}}
  return o}
 function boucles(M,w,h,x0=0,y0=0,x1=w-1,y1=h-1){
  const suite=new Map(),hor=(x,y)=>(y*w+x)*2,ver=(x,y)=>(y*w+x)*2+1,at=(x,y)=>M[y*w+x]
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const a=at(x,y)>.5,b=at(x+1,y)>.5,c=at(x+1,y+1)>.5,d=at(x,y+1)>.5,n=a+b*2+c*4+d*8;if(!n||n===15)continue
   const H9=hor(x,y),B9=hor(x,y+1),G9=ver(x,y),D9=ver(x+1,y),va=(p,q)=>suite.set(p,q),lies=at(x,y)+at(x+1,y)+at(x+1,y+1)+at(x,y+1)>2.2
   if(n===1)va(H9,G9);else if(n===2)va(D9,H9);else if(n===3)va(D9,G9);else if(n===4)va(B9,D9);else if(n===5){if(lies){va(H9,D9);va(B9,G9)}else{va(H9,G9);va(B9,D9)}}else if(n===6)va(B9,H9);else if(n===7)va(B9,G9);else if(n===8)va(G9,B9);else if(n===9)va(H9,B9);else if(n===10){if(lies){va(D9,B9);va(G9,H9)}else{va(D9,H9);va(G9,B9)}}else if(n===11)va(D9,B9);else if(n===12)va(G9,D9);else if(n===13)va(H9,D9);else va(G9,H9)}
  const pt=k=>{const q=k>>1,x=q%w,y=(q-x)/w,a=M[q];if(k&1){const b=M[q+w];return [x,y+(a-.5)/(a-b)]}const b=M[q+1];return [x+(a-.5)/(a-b),y]},L=[];while(suite.size){const k0=suite.keys().next().value,P=[];let k=k0;while(suite.has(k)){P.push(pt(k));const q=suite.get(k);suite.delete(k);k=q}if(P.length>3)L.push(P)}return L}
 const alleger=(P,e)=>{
  const n=P.length,H9=[];for(let i=0;i<n;i++)if(P[i][2]!==P[(i+1)%n][2]||P[i][2]!==P[(i+n-1)%n][2])H9.push(i);if(H9.length){const k=H9[0];if(k)return alleger([...P.slice(k),...P.slice(0,k)],e)}
  let m=0,d=0;for(let i=1;i<n;i++){const q=hypot(P[i][0]-P[0][0],P[i][1]-P[0][1]);if(q>d){d=q;m=i}}const Q=[...P,P[0]],va=(a,b,o)=>{let k=-1,s=e;const [x,y]=Q[a],dx=Q[b][0]-x,dy=Q[b][1]-y,l=hypot(dx,dy)||1e-9;for(let i=a+1;i<b;i++){const t9=clamp(((Q[i][0]-x)*dx+(Q[i][1]-y)*dy)/l/l),q=hypot(Q[i][0]-x-dx*t9,Q[i][1]-y-dy*t9);if(q>s){s=q;k=i}}if(k<0){o.push(Q[a]);return}va(a,k,o);va(k,b,o)},o=[];if(H9.length)H9.forEach((i,j)=>va(i,H9[j+1]??n,o));else{va(0,m,o);va(m,n,o)}return o}
 const recoupe=P=>{const n=P.length;for(let i=0;i<n;i++){const [ax,ay]=P[i],[bx,by]=P[(i+1)%n],x0=min(ax,bx),x1=max(ax,bx),y0=min(ay,by),y1=max(ay,by);for(let j=i+2;j<n;j++){if(!i&&j===n-1)continue;const [cx,cy]=P[j],[dx,dy]=P[(j+1)%n];if(max(cx,dx)<x0||min(cx,dx)>x1||max(cy,dy)<y0||min(cy,dy)>y1)continue
   if(((bx-ax)*(cy-ay)-(by-ay)*(cx-ax))*((bx-ax)*(dy-ay)-(by-ay)*(dx-ax))<0&&((dx-cx)*(ay-cy)-(dy-cy)*(ax-cx))*((dx-cx)*(by-cy)-(dy-cy)*(bx-cx))<0)return true}}return false}
 const adoucir=(P,e)=>{for(let k=e;k>e*.05;k*=.5){const Q=alleger(P,k);if(Q.length<4||!recoupe(Q))return Q}return P}
 const aire=P=>{let s=0;for(let i=0,n=P.length;i<n;i++){const a=P[i],b=P[(i+1)%n];s+=a[0]*b[1]-b[0]*a[1]}return s/2}
 B.plaques=(D,{finesse=130,champ=null,sans=false,ample=1.06,plafond=0}={})=>{
  const L=[],dedans=(p,P)=>{let o=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if(P[i][1]>p[1]!==P[j][1]>p[1]&&p[0]<(P[j][0]-P[i][0])*(p[1]-P[i][1])/(P[j][1]-P[i][1])+P[i][0])o=!o;return o}
  const tailler=(I,W,m,lots)=>{const e=2*m/W,X=W*2,M=new Float32Array(W*W),T9=new Float32Array(W*W),enD=P=>P.map(([x,y])=>[-m+(x+.5)*e,-m+(y+.5)*e]),de=new Int16Array(256).fill(-1),K=lots.map(({ids},k)=>{for(const i of ids)de[i]=k;return {n:0,x0:W,x1:0,y0:W,y1:0}})
   for(let y=0,i=0;y<X;y++)for(let x=0;x<X;x++,i++){const v=I[i];if(!v)continue;const k=de[v];if(k<0)continue;const q=K[k],u=x>>1,w=y>>1;q.n++;if(u<q.x0)q.x0=u;if(u>q.x1)q.x1=u;if(w<q.y0)q.y0=w;if(w>q.y1)q.y1=w}
   lots.forEach(({g,large=0,rang=0},k)=>{const q9=K[k];if(q9.n<12)return;const x0=max(1,q9.x0-3-large),y0=max(1,q9.y0-3-large),x1=min(W-2,q9.x1+3+large),y1=min(W-2,q9.y1+3+large)
    for(let y=max(0,y0-2);y<=min(W-1,y1+2);y++)M.fill(0,y*W+max(0,x0-2),y*W+min(W-1,x1+2)+1);for(let y=q9.y0;y<=q9.y1;y++)for(let x=q9.x0,i=y*W+x,o=(y*X+x)*2;x<=q9.x1;x++,i++,o+=2)M[i]=((de[I[o]]===k)+(de[I[o+1]]===k)+(de[I[o+X]]===k)+(de[I[o+X+1]]===k))*.25
    for(let q=0;q<large;q++){for(let y=y0-1;y<=y1+1;y++)T9.set(M.subarray(y*W+x0-1,y*W+x1+2),y*W+x0-1);for(let y=y0;y<=y1;y++)for(let x=x0,i=y*W+x;x<=x1;x++,i++)M[i]=max(T9[i],T9[i-1],T9[i+1],T9[i-W],T9[i+W])}
    for(let y=y0;y<=y1;y++)for(let x=x0,i=y*W+x;x<=x1;x++,i++)T9[i]=(M[i-1]+2*M[i]+M[i+1])/4;for(let y=y0;y<=y1;y++)for(let x=x0,i=y*W+x;x<=x1;x++,i++)M[i]=((y>y0?T9[i-W]:0)+2*T9[i]+(y<y1?T9[i+W]:0))/4
    for(let i=0;i<W;i++)M[i]=M[(W-1)*W+i]=M[i*W]=M[i*W+W-1]=0
    const R9=boucles(M,W,W,x0-1,y0-1,x1+1,y1+1).map(P=>adoucir(P,W>110?.36:W>70?.28:.22)).filter(P=>P.length>2&&abs(aire(P))>1.2),N9=R9.filter(P=>aire(P)>0).map(P=>({c:g.c,k:g.k||1,a:g.r?null:g.a,n:g.n,m:g.m,rang,dehors:P,trous:[],s:aire(P)*e*e}))
    for(const P of R9)if(aire(P)<0){let vide=g.n===1?9:0;if(!vide){let a0=W,a1=0,b0=W,b1=0;for(const [x,y] of P){if(x<a0)a0=x;if(x>a1)a1=x;if(y<b0)b0=y;if(y>b1)b1=y}for(let y=max(0,floor(b0));y<=b1&&vide<4;y++)for(let x=max(0,floor(a0));x<=a1;x++)if(!I[y*2*X+x*2]&&dedans([x+.5,y+.5],P))vide++}if(vide<4)continue;const q=N9.filter(o=>dedans(P[0],o.dehors)).sort((p,q)=>p.s-q.s)[0];if(q)q.trous.push(P)}
    for(const o of N9){o.dehors=enD(o.dehors);o.trous=o.trous.map(enD);L.push(o)}})}
  const etager=(I,W,m,lots)=>{
   const e=2*m/W,X=W*2,n=X*X,de=new Int16Array(256).fill(-1),J=new Int32Array(n),C=[null],pile=new Int32Array(n);lots.forEach(({ids},k)=>{for(const i of ids)de[i]=k})
   for(let s=0;s<n;s++){const k=de[I[s]];if(k<0||J[s])continue;const c={k,n:0,x0:W,x1:0,y0:W,y1:0,vide:0,bord:new Map(),sur:0},id=C.push(c)-1;let h=0;pile[h++]=s;J[s]=id
    while(h){const i=pile[--h],x=i%X,y=(i-x)/X,u=x>>1,w=y>>1;c.n++;if(u<c.x0)c.x0=u;if(u>c.x1)c.x1=u;if(w<c.y0)c.y0=w;if(w>c.y1)c.y1=w;for(let q=0;q<4;q++){const X9=q===0?x-1:q===1?x+1:x,Y9=q===2?y-1:q===3?y+1:y;if(X9<0||Y9<0||X9>=X||Y9>=X){c.vide++;continue}const o=Y9*X+X9;if(de[I[o]]<0)c.vide++;else if(!J[o]&&de[I[o]]===k){J[o]=id;pile[h++]=o}}}}
   if(C.length<2)return
   for(let y=0,i=0;y<X;y++)for(let x=0;x<X;x++,i++){const a=J[i];if(!a)continue;for(const o of [x<X-1?i+1:-1,y<X-1?i+X:-1]){if(o<0)continue;const b=J[o];if(b&&b!==a){C[a].bord.set(b,(C[a].bord.get(b)||0)+1);C[b].bord.set(a,(C[b].bord.get(a)||0)+1)}}}
   C.forEach((c,i)=>{if(!c)return;let d=0,l=0,tour=c.vide;for(const v of c.bord.values())tour+=v;for(const [j,v] of c.bord)if(v>l&&(C[j].n>c.n||C[j].n===c.n&&j<i)){l=v;d=j}if(d&&(!c.vide||c.n<16||c.vide<=.62*tour&&l>=.28*tour&&c.n<=.34*C[d].n))c.sur=d})
   const etage=i=>C[i].sur?1+etage(C[i].sur):0,porte=C.map(()=>[]);C.forEach((c,i)=>{for(let j=c?.sur;j;j=C[j].sur)porte[j].push(i)})
   const M=new Float32Array(W*W),T9=new Float32Array(W*W),S=new Float32Array(W*W),P9=new Float32Array(C.length)
   const adoucie=(x0,y0,x1,y1)=>{for(let y=y0;y<=y1;y++)for(let x=x0,i=y*W+x;x<=x1;x++,i++)T9[i]=(M[i-1]+2*M[i]+M[i+1])/4;for(let y=y0;y<=y1;y++)for(let x=x0,i=y*W+x;x<=x1;x++,i++)M[i]=((y>y0?T9[i-W]:0)+2*T9[i]+(y<y1?T9[i+W]:0))/4;for(let i=0;i<W;i++)M[i]=M[(W-1)*W+i]=M[i*W]=M[i*W+W-1]=0}
   const peser=(x0,y0,x1,y1)=>{for(let y=y0;y<=y1;y++)for(let x=x0,i=y*W+x,o=(y*X+x)*2;x<=x1;x++,i++,o+=2)M[i]=(P9[J[o]]+P9[J[o+1]]+P9[J[o+X]]+P9[J[o+X+1]])*.25}
   P9.fill(1);P9[0]=0;peser(0,0,W-1,W-1);adoucie(1,1,W-2,W-2);S.set(M)
   const lu=(x,y)=>{const a=min(W-2,floor(x)),b=min(W-2,floor(y)),u=x-a,v=y-b,i=b*W+a;return mix(mix(S[i],S[i+1],u),mix(S[i+W],S[i+W+1],u),v)}
   const ajout=new Map(),part=new Map();for(let y=1;y<W-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x,o=(y*X+x)*2,a=J[o];if(S[i]<.9||J[o-2*X-2]===a&&J[o-2*X+3]===a&&J[o+3*X-2]===a&&J[o+3*X+3]===a&&J[o+X+1]===a)continue
    part.clear();for(let v=-2;v<4;v++)for(let u=-2;u<4;u++){const q=J[o+v*X+u],w=(u<0||u>1?1:2)*(v<0||v>1?1:2);for(let j=q;j;j=C[j].sur)part.set(j,(part.get(j)||0)+w)}let l=0,k=0;for(const [j,v] of part)if(v>l){l=v;k=j}if(k&&l<.38*64){if(!ajout.has(k))ajout.set(k,[]);ajout.get(k).push(i)}}
   C.forEach((c,k)=>{if(!c||c.n<16)return;const g=lots[c.k].g;let {x0,y0,x1,y1}=c;P9.fill(.22);P9[0]=0;P9[k]=1;for(const j of porte[k]){P9[j]=1;x0=min(x0,C[j].x0);y0=min(y0,C[j].y0);x1=max(x1,C[j].x1);y1=max(y1,C[j].y1)}
    x0=max(1,x0-3);y0=max(1,y0-3);x1=min(W-2,x1+3);y1=min(W-2,y1+3);for(let y=max(0,y0-2);y<=min(W-1,y1+2);y++)M.fill(0,y*W+max(0,x0-2),y*W+min(W-1,x1+2)+1);peser(x0,y0,x1,y1);adoucie(x0,y0,x1,y1);for(const i of ajout.get(k)||[])M[i]=.94
    const R9=boucles(M,W,W,x0-1,y0-1,x1+1,y1+1).map(P=>{for(const p of P)p[2]=lu(p[0],p[1])<.77?1:0;return adoucir(P,(W>110?.36:W>70?.28:.22)*clamp(.36+sqrt(abs(aire(P)))/26,.5,1))}).filter(P=>P.length>2&&abs(aire(P))>1.2),t9=etage(k),N9=R9.filter(P=>aire(P)>0).map(P=>({c:g.c,k:g.k||1,a:g.r?null:g.a,n:g.n,m:g.m,etage:t9,rang:k,dehors:P,trous:[],s:aire(P)*e*e}))
    for(const P of R9)if(aire(P)<0){const q=N9.filter(o=>dedans(P[0],o.dehors)).sort((p,q)=>p.s-q.s)[0];if(q)q.trous.push(P)}
    const enD=P=>P.map(([x,y,u])=>[-m+(x+.5)*e,-m+(y+.5)*e,u]);for(const o of N9){o.dehors=enD(o.dehors);o.trous=o.trous.map(enD);L.push(o)}})}
  const lots=(G,ok)=>{const vus=new Map();G.forEach((g,i)=>{if(!g||!ok(g))return;const cle=[g.c,g.n,g.m,round((g.k||1)*20),round(g.a*8)].join();if(!vus.has(cle))vus.set(cle,{g,ids:new Set(),rang:vus.size});vus.get(cle).ids.add(i)});return [...vus.values()]}
  if(D.champ.p!=='sans'&&!sans){const W=round(66*max(1,ample)),K=B.carte({...D,figs:[],cases:VIDE},B.vue(W*2,W*2,-ample,-ample,2*ample,2*ample),{champ}),q=lots(K.G,()=>true);if(q.length>1)tailler(K.I,W,ample,[{g:{c:-1,k:1,a:0,n:0,m:0},ids:new Set(K.G.map((g,i)=>g&&i).filter(Boolean))}]);tailler(K.I,W,ample,q)}
  const m=1.08,vue=B.vue(finesse*2,finesse*2,-m,-m,2*m,2*m),K=B.tracer({...D,champ:{...D.champ,p:'sans'}},vue),q=lots(K.G,g=>g.n>1)
  if(champ){const F=B.carte({...D,champ:{p:'plein',c:[0,0,0],bord:null},figs:[],cases:VIDE},vue,{champ}).I;for(let i=0;i<F.length;i++)if(!F[i])K.I[i]=0}
  if(q.length){const ids=new Set(K.G.map((g,i)=>g&&i).filter(Boolean)),w=.030*finesse/2/m;if(D.cerne!==null)tailler(K.I,finesse,m,[{g:{c:D.cerne,k:1,a:.6,n:1.5,m:0},ids,large:max(1,round(w*1.5))}]);tailler(K.I,finesse,m,[{g:{c:-1,k:1,a:0,n:1.6,m:0},ids,large:D.cerne===null?max(1,round(w)):0}]);etager(K.I,finesse,m,q)}
  if(plafond)for(let e=.0062;e<.06&&L.reduce((s,o)=>s+o.trous.reduce((q,P)=>q+P.length,o.dehors.length),0)*3.1>plafond;e*=1.32){const fin=P=>{const q=adoucir(P,e);return q.length>2&&abs(aire(q))>.3*abs(aire(P))?q:P};for(const o of L){o.dehors=fin(o.dehors);o.trous=o.trous.map(fin)}
   for(let i=L.length;i--;)if(L[i].etage&&L[i].s<e*e*1.4)L.splice(i,1)}
  return L}
 B.silhouette=(D,{finesse=150,trait=.020}={})=>{
  const m=1.06,F=finesse,nu=!D.figs.length&&!/[0-7]/.test(D.cases),K=B.tracer(nu?D:{...D,champ:{...D.champ,p:'sans'}},B.vue(F,F,-m,-m,2*m,2*m)),e=2*m/F,S=distances(lisieres(K.I,F,F),F,F,e,e),M=new Float32Array(F*F),P=B.champs[D.champ.p],creux=g=>g&&(!nu||P.n<2||g.m===3||K.G.indexOf(g)%2===0)
  for(let i=0;i<M.length;i++)if(creux(K.G[K.I[i]]))M[i]=min(1,max(0,(S[i]-trait*.5)/e+.5));for(let i=0;i<F;i++)M[i]=M[(F-1)*F+i]=M[i*F]=M[i*F+F-1]=0
  return boucles(M,F,F).map(L=>adoucir(L,.3)).filter(L=>L.length>2&&abs(aire(L))>3).map(L=>L.map(([x,y])=>[-m+(x+.5)*e,-m+(y+.5)*e]))}
 B.relief=(D,{pose,finesse=130,champ=null,sans=false,biseau=.026,hauts=[.010,.020,.020,.034],pas=9,serre=pas,ample=1.06,plafond=0,rond=0}={})=>{
  const P=[],N=[],U=[],I=[],v2=([x,y])=>new T.Vector2(x,y),normale=(x,y)=>{const e=.01,a=pose(x,y,0),b=pose(x+e,y,0),c=pose(x,y+e,0),u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const h=pose(x,y,.01),s=(h[0]-a[0])*n[0]+(h[1]-a[1])*n[1]+(h[2]-a[2])*n[2]<0?-1:1,l=hypot(...n)||1;return n.map(q=>q*s/l)}
  const tri=(a,b,c,n)=>{const q=i=>[P[i*3],P[i*3+1],P[i*3+2]],[A,B9,C]=[q(a),q(b),q(c)],u=[0,1,2].map(i=>B9[i]-A[i]),v=[0,1,2].map(i=>C[i]-A[i]),s=(u[1]*v[2]-u[2]*v[1])*n[0]+(u[2]*v[0]-u[0]*v[2])*n[1]+(u[0]*v[1]-u[1]*v[0])*n[2];s<0?I.push(a,c,b):I.push(a,b,c)}
  for(const o of B.plaques(D,{finesse,champ,sans,ample,plafond})){
   const fig=o.n>1.6,e9=hauts[3]-hauts[2],h=o.n===0?hauts[0]*.45:hauts[o.n===1?o.m===3?1:0:o.n<2?2:3]*(o.n===1.6?1.1:1)+(fig?e9*(.36*min(4,o.etage)+.03*(o.rang%4)):0),pied=o.n>1.5?hauts[2]*.6:-.012,b=o.n<2?biseau*.45:min(biseau,sqrt(o.s)*.14),fin9=min(b,max(.011,1.34/finesse)),bas9=u=>!fig?pied:u?pied+.2*e9*min(4,o.etage):h-.52*e9,aplat=L=>L.flatMap(p=>[p[0],p[1]]),refaire=L=>{const r=[];for(let i=0;i<L.length;i+=2)r.push([L[i],L[i+1]]);return r}
   let dedans,F;for(let k=1;;k*=.4){dedans=[o.dehors,...o.trous].map((L,i)=>{const P=i?[...L].reverse():L,w=i?-b*.4:b;return refaire(rentrer(aplat(P),fig?P.map(p=>(p[2]?w:i?-fin9:fin9)*k):w*k))});const pts=dedans.flat();try{F=T.ShapeUtils.triangulateShape(dedans[0].map(v2),dedans.slice(1).map(L=>L.map(v2)))}catch{F=[]}
    const A=abs(aire(dedans[0]))-dedans.slice(1).reduce((s,L)=>s+abs(aire(L)),0),t9=F.reduce((s,[a,b,c])=>s+abs((pts[b][0]-pts[a][0])*(pts[c][1]-pts[a][1])-(pts[c][0]-pts[a][0])*(pts[b][1]-pts[a][1]))/2,0);if(abs(t9-A)<.012*abs(A)||k<.03)break}
   let coeur=null;if(fig&&rond)for(let k=1;k>.2&&!coeur;k*=.62){const C=[o.dehors,...o.trous].map((L,i)=>{const P=i?[...L].reverse():L,d=rond*k;return refaire(rentrer(aplat(P),P.map(p=>p[2]?(i?-d:b+d):i?-fin9-d*.7:fin9+d*.7)))}),q9=C.flat();let G=[];try{G=T.ShapeUtils.triangulateShape(C[0].map(v2),C.slice(1).map(L=>L.map(v2)))}catch{}
    const A=abs(aire(C[0]))-C.slice(1).reduce((s,L)=>s+abs(aire(L)),0),t9=G.reduce((s,[a,b,c])=>s+abs((q9[b][0]-q9[a][0])*(q9[c][1]-q9[a][1])-(q9[c][0]-q9[a][0])*(q9[b][1]-q9[a][1]))/2,0);if(G.length&&aire(C[0])*aire(o.dehors)>0&&abs(t9-A)<.012*abs(A)){coeur=C;F=G}}
   const bords=[o.dehors,...o.trous].map((L,i)=>i?[...L].reverse():L),ang=o.a===null?1.05:o.m===3?.8:o.a,met=(x,y,z,n,ton,rel)=>{P.push(...pose(x,y,z));N.push(...n);U.push(o.c,ton*o.k,((ang/PI%1)+1)%1,rel);return P.length/3-1}
   const penche=(q,i,t)=>{const [x,y]=bords[q][i],[u,v]=dedans[q][i],l=hypot(x-u,y-v)||1,A=pose(u,v,0),B9=pose(u+(x-u)/l*.01,v+(y-v)/l*.01,0),n0=normale(u,v),d=[0,1,2].map(k=>(B9[k]-A[k])/.01),dl=hypot(...d)||1;return n0.map((w,k)=>w*(1-.28*t)+d[k]/dl*.70*t)}
   const haut=coeur?h+.10*e9:h,pts=(coeur||dedans).flat(),ids=coeur?coeur.flatMap((J,q)=>J.map(([x,y],i)=>met(x,y,haut,penche(q,i,.24),1,1))):pts.map(([x,y])=>met(x,y,h,normale(x,y),1,1))
   if(coeur){let base=0;coeur.forEach((J,q)=>{const n=J.length,K=dedans[q].map(([x,y],i)=>met(x,y,h-.16*e9,penche(q,i,.72),1,.9));for(let i=0;i<n;i++){const j=(i+1)%n,a=ids[base+i],b=K[i],d=ids[base+j],e=K[j],m=[N[a*3],N[a*3+1],N[a*3+2]];tri(a,b,d,m);tri(b,e,d,m)}base+=n})}
   const milieu=new Map(),long=(a,b)=>hypot(pts[a][0]-pts[b][0],pts[a][1]-pts[b][1]),couper=(a,b)=>{const k=a<b?a+','+b:b+','+a;let m=milieu.get(k);if(m===undefined){const x=(pts[a][0]+pts[b][0])/2,y=(pts[a][1]+pts[b][1])/2;m=pts.push([x,y])-1;ids.push(met(x,y,haut,normale(x,y),1,1));milieu.set(k,m)}return m}
   const pile=F.map(f=>[...f]);while(pile.length){const [a,b,c]=pile.pop(),l=[long(a,b),long(b,c),long(c,a)],m=max(...l);if(m>(fig?serre:pas)){const i=l.indexOf(m),[p,q,r]=[[a,b,c],[b,c,a],[c,a,b]][i],k=couper(p,q);pile.push([p,k,r],[k,q,r]);continue}const n=normale(pts[a][0],pts[a][1]);tri(ids[a],ids[b],ids[c],n)}
   bords.forEach((L,q)=>{const J=dedans[q],n=L.length,rang=[];for(let i=0;i<n;i++){const [x,y,q9]=L[i],[u,v]=J[i],l=hypot(x-u,y-v)||1,ex=(x-u)/l,ey=(y-v)/l,n0=normale(x,y),A=pose(x,y,0),B9=pose(x+ex*.01,y+ey*.01,0),d=[0,1,2].map(k=>(B9[k]-A[k])/.01),dl=hypot(...d)||1,N9=[0,1,2].map(k=>n0[k]*.72+d[k]/dl*.70),t9=1.02-.24*ey;rang.push([met(u,v,coeur?h-.16*e9:h,coeur?penche(q,i,.86):N9,t9,1),met(x,y,bas9(q9),N9.map((w,k)=>w-n0[k]*.40),t9*(fig&&!q9?.58:.66),0)])}
    for(let i=0;i<n;i++){const [a,b]=rang[i],[d,e]=rang[(i+1)%n],m=[N[a*3],N[a*3+1],N[a*3+2]];tri(a,b,d,m);tri(b,e,d,m)}})}
  return {P,N,U,I}}
 return B
})()
//@@ heraldique.js
'use strict'
{
 const B=brodeur12,{floor,round}=Math,n1=v=>Math.round(v*10)/10
 const tr=(t9,{r=0,x=0,y=0,s=1,m=1}={})=>{const c=cos(r*PI/180)*s,q=sin(r*PI/180)*s;return t9.split(';').map(L=>{L=L.trim();const o=/^o\s/.test(L);if(o){let [a,b,rx,ry=rx,h=0]=L.slice(1).trim().split(/[\s,]+/).map(Number);a*=m;return `o ${n1(x+a*c-b*q)},${n1(y+a*q+b*c)},${n1(rx*s)},${n1(ry*s)},${h*m+r}`}
  return L.split(/\s+/).map(w=>{if(w[0]==='~')return '~'+w.slice(1).split('/').map(v=>n1(v*s)).join('/');if(!w.includes(','))return w;const v=w.endsWith('!'),[a0,b]=(v?w.slice(0,-1):w).split(',').map(Number),a=a0*m;return n1(x+a*c-b*q)+','+n1(y+a*q+b*c)+(v?'!':'')}).join(' ')}).join(';')}
 const etoile=(n,R9,r9,{x=0,y=0,h=0,doux=false}={})=>[...Array(n*2)].map((_,i)=>{const a=h*PI/180-PI/2+i*PI/n,q=i%2?r9:R9;return n1(x+q*cos(a))+','+n1(y+q*sin(a))+(doux&&!(i%2)?'':'!')}).join(' ')
 const facettes=(n,R9,r9,{x=0,y=0,h=0}={})=>[...Array(n)].map((_,i)=>{const a=h*PI/180-PI/2+i*tau/n,b=a+PI/n;return `${x},${y}! ${n1(x+R9*cos(a))},${n1(y+R9*sin(a))}! ${n1(x+r9*cos(b))},${n1(y+r9*sin(b))}!`}).join(';')
 const petales=(n,R9,r9,{h=0,creux='!'}={})=>[...Array(n)].map((_,i)=>{const a=h*PI/180-PI/2+i*tau/n,w=PI/n,p=(q,b)=>n1(q*cos(a+b))+','+n1(q*sin(a+b));return p(r9,-w)+creux+' '+p(R9*.93,-w*.55)+' '+p(R9,0)+' '+p(R9*.93,w*.55)}).join(' ')
 const pointes=(n,R9,r9,{h=0}={})=>[...Array(n)].map((_,i)=>{const a=h*PI/180-PI/2+i*tau/n,w=PI/n,p=(q,b)=>n1(q*cos(a+b))+','+n1(q*sin(a+b));return p(r9,-w)+' '+p(R9,.10)+'! '}).join('')
 const G=B.genres;Object.assign(G,{betes:'Bêtes',nature:'Nature',armes:'Armes',objets:'Trésors',formes:'Signes'})
 const F=(k,genre,nom,teintes,...t9)=>{B.figures[k]={nom,genre,teintes,t:t9}},encre=0x201a26,or=0xf2b83c,blanc=0xe9edf4,rouge=0xb82a2a

 const P=(k,nom,n,f,a)=>{B.champs[k]={nom,n,f,a}},pair=v=>floor(v)&1
 B.champs.sans={nom:'Sans fond',n:0,f:null}
 P('plein','Plein',1,()=>0);P('parti','Parti',2,x=>x>0?1:0);P('coupe','Coupé',2,(x,y)=>y>-.04?1:0);P('tranche','Tranché',2,(x,y)=>y*.9>x?1:0);P('taille','Taillé',2,(x,y)=>y*.9>-x?1:0)
 P('ecartele','Écartelé',2,(x,y)=>x>0!==y>-.06?1:0);P('chevron','Chevron',2,(x,y)=>{const v=y-abs(x)*.86;return v>-.30&&v<.22?1:0});P('pal','Pal',2,x=>abs(x)<.29?1:0);P('fasce','Fasce',2,(x,y)=>y>-.34&&y<.24?1:0)
 P('bande','Bande',2,(x,y)=>abs(x-y*.92-.04)<.36?1:0);P('barre','Barre',2,(x,y)=>abs(x+y*.92+.04)<.36?1:0);P('sautoir','Sautoir',2,(x,y)=>abs(abs(x)-abs(y+.04)*.92)<.25?1:0);P('croix','Croix',2,(x,y)=>abs(x)<.21||abs(y+.10)<.21?1:0)
 P('chef','Chef',2,(x,y)=>y<-.40?1:0);P('pointe','Pointe',2,(x,y)=>y>-.62+abs(x)*1.75?1:0);P('chape','Chapé',2,(x,y)=>y<-.98+abs(x)*1.95?1:0)
 P('pale','Palé',2,x=>pair((x+1.2)*2.92));P('fascez','Fascé',2,(x,y)=>pair((y+1.02)*3));P('ondes','Ondé',2,(x,y)=>pair((y+1.10+.085*sin(x*9.4))*2.9));P('bandes','Bandé',2,(x,y)=>pair((x-y*.92+4)*2.4))
 P('echiquete','Échiqueté',2,(x,y)=>pair((x+3)*2.9)^pair((y+3.02)*2.9));P('losange','Losangé',2,(x,y)=>pair((x*1.32+y+5)*2)^pair((x*1.32-y+5)*2));P('gironne','Gironné',2,(x,y)=>pair((atan2(y+.06,x)+PI)/PI*4));P('tierce','Tiercé',3,x=>x<-.29?0:x>.29?2:1)

 F('croix','formes','Croix d\u2019or',[or,or,encre],[1,'|0,-98! 26,-98! 17,-70 15,-47! 48,-51 80,-60! 80,-6! 48,-15 15,-19! 18,40 31,90! 0,98!',{a:32}],[1,'|0,-84! 8,-84! 5,-39! 66,-45! 66,-21! 5,-27! 9,76! 0,80!',{k:.80,a:-40}],[1,'0,-50! 17,-33! 0,-16! -17,-33!',{k:1.08,a:0}])
 F('rempart','objets','Rempart',[0xffe3a0,rouge,encre],[1,'-88,92! -84,-26! -94,-34! -94,-82! -74,-82! -74,-64! -60,-64! -60,-82! -40,-82! -40,-34! -48,-26! -47,-8! -34,-8! -34,-24! -12,-24! -12,-8! 12,-8! 12,-24! 34,-24! 34,-8! 47,-8! 48,-26! 40,-34! 40,-82! 60,-82! 60,-64! 74,-64! 74,-82! 94,-82! 94,-34! 84,-26! 88,92!',{a:0}],[1,'&~4 91,-34 43,-34;&~3.5 85,20 49,20;&~3.5 87,56 50,56;~3.5 -44,16 44,16',{k:.70,a:90}],[3,'|0,34 19,42 24,60 24,92! 0,92!;&o 67,-8,6,12',{a:90}])
 F('renard','betes','Renard',[0xe8742a,blanc,encre],[1,'|0,-46 26,-52! 40,-74 66,-97! 78,-70 80,-34 86,-4 92,22! 66,34 40,58 22,84 0,95',{a:62}],[2,'|0,84 14,76 26,52 50,30 84,20! 66,34 40,58 22,84 0,95',{a:-25}],[2,'|0,6! 12,20 22,46 24,60 14,76 0,84',{a:80}],[3,'&64,-84! 71,-62 70,-40! 58,-46 50,-60',{a:70}],[3,'&14,6! 26,-10 46,-12! 38,4 26,10',{a:20}],[3,'|0,62! 13,62 12,74 0,83',{a:0}])
 F('forge','armes','Marteau de forge',[0xb9c6d6,0x8a5a34,or],[2,'|0,-36! 10,-36! 12,40 15,86 0,96',{a:90}],[2,'~3 -4,-10 -5,80',{k:.7}],[1,'-82,-82! 52,-82! 66,-76 90,-50! 66,-24 52,-18! -82,-18! -90,-32 -90,-68',{a:0}],[1,'-82,-18! 52,-18! 66,-24 78,-36! 44,-32 -90,-32',{k:.74,a:0}],[3,'-22,-88! 22,-88! 22,-12! -22,-12!',{a:90}],[3,'o 0,-50,9',{k:.72}])
 F('soleil','nature','Soleil',[0xffd45a,0xf2973a,encre],[2,pointes(8,99,52,{h:22.5}),{r:[0,0]}],[1,etoile(8,99,50),{r:[0,0]}],[1,'o 0,0,52',{k:1.05,a:20}],[2,'o 0,0,52;-o 0,0,45',{a:0}],[3,'&o 18,-10,5.5,8;~5 -21,14 -12,24 0,28 12,24 21,14',{a:0}],[2,'&o 31,10,8,6',{k:.95}])

 F('lion','betes','Lion',[or,0xc9651f,encre],[2,petales(14,99,76),{r:[0,0]}],[2,petales(14,82,62,{h:12.8}),{k:.80,r:[0,0]}],[1,'&o 50,-54,18',{a:45}],[2,'&o 51,-52,9',{k:.7}],[1,'|0,-60 32,-57 53,-34 55,-4 44,26 32,50 0,64',{a:28}],[1,'|0,-60! 9,-58 11,-20 14,0 0,6',{k:1.12,a:90}],[1,'|0,4 17,4 31,18 30,40 16,54 0,58',{k:1.16,a:0}],[3,'|0,-2! 17,-2 14,11 0,19',{a:0}],[3,'~4.5 0,16 0,30;&~4.5 0,30 10,38 21,32',{a:0}],[3,'&14,-20! 26,-30 41,-26! 34,-13 22,-12',{a:15}],[2,'&~7/3 9,-37 25,-43 44,-34',{a:0}])
 F('loup','betes','Loup',[0x8792a8,blanc,encre],[1,'|0,-46 18,-52! 36,-82 52,-99! 66,-72 70,-38! 88,-6! 70,0! 80,26! 58,30! 48,52! 28,72 14,90 0,96',{a:64}],[1,'|0,-46! 12,-44 14,-14 8,14 0,20',{k:.70,a:90}],[2,'|0,16! 10,14 30,4 62,12! 54,26! 40,46! 24,64 12,84 0,90',{a:-30}],[1,'&49,-84! 59,-62 58,-42! 34,-52!',{k:.52,a:70}],[3,'&14,-2! 28,-18 48,-20! 40,-5 26,3',{a:15}],[3,'|0,54! 14,53 12,66 0,74',{a:0}],[3,'~4 0,72 0,80;&~4 0,80 9,83 18,74',{a:0}],[1,'&~6/3 16,-24 30,-34 50,-32',{k:.6,a:0}])
 F('ours','betes','Ours',[0x8a5a34,0xd9b27c,encre],[1,'&o 56,-54,27',{a:45}],[2,'&o 56,-54,14',{a:0}],[1,'|0,-72 40,-66 72,-34 80,4 66,44 34,68 0,74',{a:35}],[2,'|0,2 24,6 38,26 30,52 0,60',{a:0}],[3,'|0,8! 19,8 16,22 0,31',{a:0}],[3,'~4.5 0,28 0,40;&~4.5 0,40 11,47 22,40;&o 31,-12,8,9',{a:0}],[1,'&~6/3 18,-32 32,-36 44,-28',{k:.6}])
 F('hibou','betes','Hibou',[0xa8743c,0xf3e2bd,encre],[1,'|0,-58 26,-66 48,-97! 60,-62 66,-20 64,30 46,72 0,90',{a:80}],[1,'&40,-20 70,-8 84,34 62,80! 52,48 42,16',{k:.68,a:75}],[2,'|0,-6 28,0 40,30 30,62 0,78',{a:0}],[1,'~5 -22,20 -11,30 0,20;~5 0,20 11,30 22,20;~5 -30,38 -20,48 -9,38;~5 -10,38 0,48 10,38;~5 9,38 20,48 30,38;~5 -20,56 -10,65 0,56;~5 0,56 10,65 20,56',{k:.8,a:90}],[2,'&o 25,-34,27',{r:[25,-34]}],[3,'&o 24,-34,16',{a:0}],[2,'&o 29,-40,5',{a:0}],[1,'|0,-28! 10,-22 0,2!',{k:1.25,a:90}],[1,'&~8/5 14,84 18,95 26,97;&~8/5 14,84 10,96 4,98',{k:1.2}])
 F('cerf','betes','Cerf',[0xa8622c,0xf0d9a8,encre],[2,'&~12/7 13,-34 28,-56 54,-68 66,-94;&~9/3 28,-55 20,-76 26,-97;&~9/3 48,-66 42,-82 47,-99;&~9/3 58,-74 78,-76 92,-92;&~9/3 18,-42 38,-40 58,-50',{a:75}],[1,'&26,-26 54,-38 82,-30! 66,-12 36,-10',{a:0}],[2,'&36,-22 56,-30 72,-26! 58,-16',{k:.86,a:0}],[1,'|0,-40 22,-36 37,-14 32,14 22,46 18,76 0,90',{a:70}],[2,'|0,40 14,46 19,72 0,86',{a:0}],[1,'|0,-38! 8,-34 9,10 6,40 0,42',{k:.78,a:90}],[3,'|0,64! 15,63 13,77 0,84',{a:0}],[3,'&o 23,-3,6.5,9,-14',{a:0}])
 F('aigle','betes','Aigle',[or,rouge,encre],[1,'|0,26! 11,34 14,58 34,84! 20,86 18,96! 8,90 0,100!',{a:90}],[1,'&10,-6 34,-30 58,-22 99,-26! 88,-12 92,2! 78,2 78,20! 62,16 58,36! 44,28 36,46! 24,30 12,26',{k:.80,a:-28}],[1,'&10,-22 26,-50 44,-76 60,-93 66,-80 80,-88! 78,-72 97,-72! 88,-58 99,-48! 84,-40 78,-30 50,-22 30,-6 12,14',{a:-52}],[1,'&~3 40,-52 66,-74;&~3 42,-40 80,-60;&~3 40,-14 80,-12;&~3 32,2 66,12;&~3 24,12 46,28',{k:.62}],[1,'|0,-50! 15,-40 23,-10 17,26 0,48',{k:1.08,a:0}],[1,'~4 -11,-20 0,-12 11,-20;~4 -14,-2 0,6 14,-2;~4 -12,16 0,24 12,16',{k:.70,a:90}],[1,'-13,-34 -10,-56 -22,-66 -22,-82 -8,-95 10,-93 21,-80 30,-74! 21,-66 30,-55! 19,-51 24,-39! 13,-36',{k:1.12,a:75}],[2,'-17,-85! -36,-90 -55,-79 -58,-53! -47,-65 -34,-66 -18,-64!',{a:0}],[3,'o -5,-77,5.5',{}],[1,'~6/3 -20,-86 -6,-88 7,-79',{k:.56,a:0}],[2,'~3 -19,-73 -38,-74',{k:.55}],[2,'&~8/6 11,40 24,52 34,56;&~6/3 34,56 48,50 54,58;&~6/3 34,56 48,62 50,72;&~6/3 34,56 36,68 30,76',{}])

 F('etoile','nature','Étoile',[or,or,encre],[1,etoile(5,99,42,{y:6}),{a:20}],[1,facettes(5,99,42,{y:6}),{k:.74,a:-30}])
 F('lune','nature','Lune',[0xe9edf4,or,encre],[1,'24,-94! -26,-88 -72,-56 -92,-2 -74,54 -28,88 26,92! -10,66 -34,30 -38,-10 -22,-54',{a:60}],[3,'~5 -74,-14 -64,-6 -52,-12;~5 -58,30 -48,36 -40,28',{a:0}],[2,etoile(5,26,11,{x:44,y:-34,h:12}),{}],[2,etoile(5,17,7,{x:66,y:18,h:-10}),{}],[2,etoile(5,12,5,{x:24,y:34}),{}])
 F('flamme','nature','Flamme',[0xe0481f,0xf6a42e,0xfff0b0],[1,'8,-99! 8,-64 44,-36 66,4 62,50 34,84 0,95 -34,85 -62,52 -64,14 -46,-22! -40,2 -28,10 -18,-18 -16,-60',{a:80}],[2,'4,-40! 8,-12 36,14 40,48 24,76 0,86 -26,76 -40,50 -34,18! -24,34 -14,32 -8,4',{a:85}],[3,'0,16! 8,34 20,46 18,66 0,78 -18,66 -18,48 -8,38',{a:90}])
 F('lys','nature','Fleur de lys',[or,or,encre],[1,'|0,-99! 14,-70 28,-36 20,-4 10,18! 0,18!',{a:90}],[1,'~4 0,-76 0,8',{k:.68}],[1,'&10,18! 16,-10 34,-38 62,-48 88,-28 86,4 64,16! 69,-2 58,-14 44,-4 34,18!',{a:55}],[1,'|0,34! 10,34! 15,56 0,96!',{a:90}],[1,'&16,34! 32,34! 36,50 58,58 46,71 24,62',{a:30}],[1,'-42,16! 42,16! 42,36! -42,36!',{k:.82,a:90}])
 F('rose','nature','Rose',[0xc92a3e,or,0x2f8a4e],[3,etoile(5,99,40,{h:36,doux:false}),{r:[0,0]}],[1,petales(5,92,40),{r:[0,0]}],[1,petales(5,58,30,{h:36}),{k:.74,r:[0,0]}],[1,petales(5,40,20),{k:1.12,r:[0,0]}],[2,'o 0,0,17',{a:0}],[2,'o 0,-8,3;&o 7,-2,3;&o 5,7,3',{k:.6}])
 F('chene','nature','Chêne',[0x2f8a4e,0x7a4a2a,or],[2,'|0,16! 10,16! 11,54 18,80 38,96! 0,92',{a:90}],[2,'&~8/5 6,40 22,24 34,14',{a:45}],[1,'|0,-97 22,-92 34,-76 56,-76 66,-56 86,-46 84,-20 94,2 78,22 56,22 40,36 18,28 0,36',{a:25}],[1,'&~5/3 14,-70 26,-58 40,-58;&~5/3 46,-40 58,-28 72,-32;~5/3 -10,-40 2,-28 16,-34;&~5/3 34,-6 46,6 62,0;~5/3 -14,2 0,12 14,2',{k:.66,a:90}],[3,'&o 30,-24,7,10;&o 60,-6,7,10;o 0,-56,7,10;&o 16,14,6,9',{}])

 {const lame='0,-98! 9,-82! 8,34! -8,34! -9,-82!',o=q=>({r:q,y:4});F('epees','armes','Épées croisées',[blanc,or,0x6a2a1c],...[-38,38].flatMap(q=>[[1,tr(lame,o(q)),{a:90+q}],[1,tr('0,-98! 9,-82! 8,34! 0,34!',o(q)),{k:.76,a:90+q}],[2,tr('-27,34! 27,34! 27,43! -27,43!;o -27,38.5,7;o 27,38.5,7',o(q)),{a:q}],[3,tr('-5.5,43! 5.5,43! 5.5,72! -5.5,72!',o(q)),{a:q+40}],[2,tr('o 0,79,10',o(q)),{}]]))}
 F('tour','objets','Tour',[0xe6d3a4,rouge,encre],[2,'~4 0,-60 0,-99',{k:.6}],[2,'2,-99! 40,-88! 2,-74!',{a:0}],[1,'-40,96! -33,-30! 33,-30! 40,96!',{a:0}],[1,'-50,-26! -50,-74! -31,-74! -31,-56! -11,-56! -11,-74! 11,-74! 11,-56! 31,-56! 31,-74! 50,-74! 50,-26! 38,-16! -38,-16!',{k:1.06,a:0}],[1,'~3.5 -50,-34 50,-34;~3 -34,14 -12,14;~3 14,30 36,30;~3 -37,52 -20,52;~3 20,64 38,64;~3 -38,80 -22,80;~3 10,2 34,2',{k:.68,a:90}],[3,'|0,48 14,54 18,68 18,96! 0,96!;|0,-2 7,4 7,24! 0,24!',{a:90}])
 F('clef','objets','Clef',[or,or,encre],[1,'|0,-99 19,-93 26,-77 44,-76 55,-59 45,-41 24,-41 14,-28! 0,-28!;-o 0,-70,11;-&o 34,-58,8',{a:45}],[1,'-8,-30! 8,-30! 8,94! 0,99! -8,94!',{a:90}],[1,'6,46! 44,44! 44,58! 30,58! 30,68! 44,68! 44,86! 6,88!',{k:.92,a:0}],[1,'o 0,-24,16,7;o 0,34,12,5',{k:.76,a:90}])
 F('couronne','objets','Couronne',[or,rouge,0x2f70d2],[2,'|0,-40 40,-34 64,-8 66,40! 0,46!',{k:.8,a:80}],[1,'|0,-72! 13,-30! 34,-2! 52,-58! 60,-2! 92,-46! 78,46! 0,52!',{a:85}],[1,'-80,42! 0,50 80,42! 78,76! 0,84 -78,76!',{k:.86,a:0}],[1,'~5 -80,44 0,52 80,44;~5 -78,75 0,83 78,75',{k:1.1}],[1,'o 0,-80,11;&o 53,-66,10;&o 90,-54,9',{}],[2,'0,55! 13,66! 0,78! -13,66!;',{}],[3,'&o 34,63,8;&o 62,58,7',{}])
 F('coeur','formes','C\u0153ur',[rouge,0xf08a94,encre],[1,'|0,-36! 15,-68 48,-82 80,-60 82,-18 54,30 0,90!',{a:50}],[2,'~10/4 -58,-20 -54,-46 -36,-60',{a:0}],[1,'34,60 66,10 82,-18 80,-46! 72,-10 46,30 0,72 0,90! 20,74',{k:.72,a:-40}])
 F('ancre','objets','Ancre',[0xb9c6d6,or,encre],[1,'o 0,-80,18;-o 0,-80,9',{a:0}],[1,'-7,-64! 7,-64! 8,66! 0,92! -8,66!',{a:90}],[1,'-44,-52! 44,-52! 44,-40! -44,-40!;&o 46,-46,8',{k:.82,a:0}],[1,'|0,72! 30,66 56,42 64,16! 48,20! 78,-14! 94,28! 78,22! 70,56 36,88 0,99!',{a:30}],[2,'~7 -26,-84 -8,-60 22,-52 26,-30 -2,-14 -22,4 -6,24 20,34 22,54',{a:60}])
 F('foudre','nature','Foudre',[0xffd45a,0xfff4c8,encre],[1,'-14,-99! 40,-99! 14,-34! 52,-34! -34,99! -6,8! -44,8!',{a:65}],[2,'-6,-88! 14,-88! -8,-22! 18,-22! -14,46! 4,-6! -26,-6!',{a:65}])
 F('patte','betes','Patte',[0x7a4a2a,0xf0b8b0,encre],[1,'|0,-10 28,2 50,34 50,66 26,80 0,72',{a:0}],[1,'&o 23,-58,18,25,8;&o 62,-22,16,24,28',{a:80}],[2,'|0,8 18,16 32,40 30,58 14,64 0,58;&o 24,-56,9,14,8;&o 62,-21,8,13,28',{a:0}])
 F('dragon','betes','Dragon',[0x2f8a4e,0xf3e2bd,encre],[2,'44,-20! 70,-20! 51,2!;53,12! 78,18! 56,34!;58,44! 84,54! 61,68!',{a:0}],[2,'-12,-60! 12,-70 36,-88 62,-97! 50,-72 28,-52 4,-44!',{a:20}],[2,'6,-42! 28,-42 48,-52 68,-50! 56,-34 36,-24 16,-24!',{k:.84,a:10}],[1,'-92,-26! -84,-44 -66,-46 -42,-58 -18,-68 8,-60 32,-38 48,-4 55,40 62,95! -12,95! -6,60 -14,38 -34,36 -60,39 -86,27! -64,14 -42,8 -26,-4! -50,-5 -74,-7',{a:60}],[1,'2,-34 22,-14 34,16 38,54 44,95! 14,95! 14,60 6,24 -6,-4',{k:.76,a:80}],[2,'-82,-8! -77,7! -70,-7!;-64,-7! -59,7! -52,-6!;-76,26! -71,12! -65,25!;-58,29! -53,16! -47,28!',{k:1.1,a:90}],[1,'-88,-30 -80,-42 -64,-44 -70,-32',{k:1.25,a:0}],[3,'o -77,-32,4,3',{}],[3,'-46,-36! -34,-46 -20,-46! -28,-34 -38,-32',{a:0}],[2,'o -32,-39,3.4,4.4',{k:1.15}],[1,'~6/3 -52,-42 -36,-54 -16,-54',{k:.62,a:0}])
 F('licorne','betes','Licorne',[blanc,or,0x8a4fc4],[3,'2,-86! 30,-80 58,-50 76,-10 80,40 92,92! 52,92! 52,50 44,8 32,-26 12,-54',{a:70}],[1,'0,-97! 10,-76 28,-56 42,-26 50,14 48,54 58,92! -18,92! -12,60 -16,36 -24,24 -40,26 -58,36 -74,31 -82,14 -74,-6 -54,-26 -40,-50 -22,-66 -8,-72',{a:55}],[2,'-34,-54! -20,-68! -72,-99!',{a:-30}],[2,'~3 -34,-66 -28,-72;~3 -46,-76 -41,-81',{k:.62}],[3,'-6,-74 -22,-64 -20,-44! -6,-52 6,-44! 4,-62',{k:1.1,a:70}],[3,'~4 22,-54 44,-18 54,30 58,80;~4 34,-62 58,-22 68,30 74,82',{k:.66}],[1,'~4 -18,-18 -8,2 -18,20',{k:.68}],[3,'o -28,-36,5.5,6.5',{k:.36}],[3,'o -70,10,4,3;~4 -76,22 -62,24 -52,19',{k:.5}])
 F('cheval','betes','Cheval',[0x7a4a2a,0x2a1c18,or],[2,'2,-88! 32,-80 58,-50 74,-10 78,40 86,92! 52,92! 52,50 44,8 32,-26 12,-54',{a:70}],[1,'2,-97! 12,-76 28,-56 42,-26 50,14 48,54 58,92! -18,92! -12,60 -16,36 -24,24 -40,26 -58,36 -74,31 -82,14 -74,-6 -54,-26 -40,-52 -22,-68 -6,-74',{a:55}],[2,'-4,-76 -24,-66 -24,-42! -8,-52 4,-46! 4,-64',{k:1.2,a:70}],[3,'~6 -40,-46 -22,-22 -20,10 -30,26;~6 -74,-4 -58,2 -50,28;~5 -56,2 -24,-14',{a:0}],[3,'o -22,-14,6;o -54,3,5',{k:1.1}],[2,'o -30,-36,5.5,6.5',{}],[2,'o -72,11,4,3;~4 -78,22 -64,24',{}])
 F('sanglier','betes','Sanglier',[0x6b4630,0xd9a58c,encre],[1,'&24,-54 40,-84 68,-94! 74,-66 58,-40',{k:.86,a:60}],[2,'&42,-60 54,-80 66,-84! 66,-66 54,-52',{k:.8,a:60}],[1,'|0,-66 28,-62 56,-42 70,-6 64,28 46,50 30,70 0,78',{a:70}],[1,'|0,-97! 8,-80! 15,-88! 17,-64! 24,-66! 18,-38 8,-14 0,-6!',{k:.58,a:90}],[2,'|0,24 24,26 36,44 30,66 0,74',{a:0}],[3,'&o 12,48,5.5,8.5',{}],[2,'&30,60 44,54 54,26! 62,50 50,72 32,74',{k:1.22,a:60}],[3,'&o 31,-10,6.5,7.5',{}],[1,'&~9/4 14,-22 30,-28 48,-20',{k:.6,a:0}])
 F('chat','betes','Chat',[0x8a7a72,0xf3e2d4,encre],[1,'|0,-46 24,-50! 44,-68 62,-95! 76,-64 77,-30 86,6 76,42 46,68 0,78',{a:65}],[2,'&57,-78! 68,-54 66,-38! 44,-52',{k:.82,a:65}],[1,'~9/3 0,-46 0,-20;&~9/3 13,-46 11,-26;&~8/3 86,6 62,4;&~8/3 82,28 60,24',{k:.56,a:90}],[2,'|0,18 18,13 36,27 30,48 11,55 0,48',{a:0}],[2,'&o 33,-7,15,12.5,-10',{k:1.02,a:0}],[3,'&o 33,-7,4.6,11',{}],[3,'|0,15! 11,15 7,25 0,29',{a:0}],[3,'~3.8 0,28 0,37;&~3.8 0,37 9,43 19,37',{}],[2,'&~3.2/1.6 38,32 64,27 95,30;&~3.2/1.6 37,40 62,43 91,53',{k:1.05}])
 F('lapin','betes','Lapin',[0xe6dcd0,0xf0b8b0,encre],[1,'&10,-30 12,-72 30,-99 46,-86 46,-50 34,-20',{a:80}],[2,'&20,-36 21,-68 31,-86 38,-76 37,-50 31,-32',{a:80}],[1,'|0,-38 34,-34 60,-6 64,30 46,62 20,76 0,78',{a:40}],[2,'&o 42,34,12,8',{k:1.02,a:0}],[3,'&o 26,6,7.5,10',{}],[1,'&o 28.500,2,2.6',{k:1.2}],[2,'|0,24! 11,24 7,34 0,38',{k:.82,a:0}],[3,'~3.8 0,37 0,45;&~3.8 0,45 9,51 18,45',{}],[1,'-9,50! 9,50! 8,64! -8,64!',{k:1.16,a:90}],[3,'~2.6 0,51 0,63',{k:1.4}])
 F('taureau','betes','Taureau',[0x4a2c22,0xf3e2bd,or],[2,'&~19/4 20,-40 62,-42 90,-64 86,-97',{a:30}],[1,'&34,-28 60,-32 82,-16! 62,-6 40,-10',{k:.86,a:0}],[1,'|0,-58 32,-54 46,-28 38,8 30,42 24,70 0,82',{a:70}],[1,'|0,-66 16,-62! 20,-46! 12,-30! 6,-40! 0,-22!',{k:.58,a:90}],[2,'|0,38 24,40 32,60 20,82 0,87',{k:.84,a:0}],[1,'&o 13,60,5,7',{k:.4}],[1,'&o 25,-8,6.5,8,-15',{k:.34}],[2,'&o 27,-11,2.2',{}],[3,'o 0,83,15;-o 0,83,8.500',{a:0}])
 F('corbeau','betes','Corbeau',[0x2c3150,0x9fb2cc,0x8a5a34],[3,'~11/8 -66,84 -10,80 40,86 86,78',{a:0}],[3,'~5/3 52,84 70,66;~5/3 -40,82 -54,68',{}],[1,'-56,-58! -46,-78 -22,-86 -2,-74 8,-48 32,-18 52,16 66,52 88,92! 54,78 30,72 8,66 -14,48 -28,20 -32,-10 -30,-34 -42,-50',{a:55}],[1,'0,-32 28,-4 48,32 60,68! 30,60 6,40 -8,8',{k:.62,a:50}],[1,'~4 10,-8 30,22 46,54;~4 2,6 18,34 32,56',{k:1.35}],[2,'-48,-74! -92,-60! -72,-54 -46,-50!',{a:0}],[2,'o -26,-66,6',{}],[1,'o -26,-66,3',{k:.35}],[2,'~5 0,62 -4,80;~5 18,68 18,82',{k:.8}])
 F('papillon','betes','Papillon',[0xe8742a,0xffd45a,encre],[3,'&2,-14 16,-56 52,-92 92,-86 98,-46 78,-10 34,4;&3,2 40,4 72,28 72,68 46,90 18,68 4,34',{a:40}],[1,'&9,-14 24,-50 54,-80 84,-75 88,-46 70,-18 34,-5',{r:[0,0]}],[1,'&9,8 40,12 63,32 62,62 44,78 24,60 10,34',{k:.86,r:[0,0]}],[2,'&o 62,-52,15,13,-30;&o 44,46,12,14,20;&o 76,-34,6;&o 34,-46,7',{a:0}],[3,'&o 62,-52,6,5;&o 44,46,5',{}],[3,'|0,-38 7,-24 8,12 5,48 0,60',{a:0}],[3,'&~4/2 3,-34 14,-62 32,-78;&o 34,-80,4.500',{}],[2,'~3.500 -6,-10 6,-10;~3.500 -7,6 7,6;~3.500 -6,22 6,22',{k:.9}])
 F('abeille','betes','Abeille',[0xffd45a,0xdbeef6,encre],[2,'&10,-20 40,-54 80,-62 95,-38 70,-10 26,0',{a:-20}],[2,'&10,4 46,6 74,24 66,44 32,34',{k:.88,a:10}],[2,'&~3 16,-16 50,-36 84,-44;&~3 18,10 44,20 66,32',{k:.66}],[1,'|0,-38 24,-30 35,4 29,48 11,82 0,97!',{a:0}],[3,'-33,-10! 0,-3 33,-10! 34,8! 0,15 -34,8!;-32,26! 0,33 32,26! 27,44! 0,51 -27,44!;-20,62! 0,68 20,62! 12,79! 0,82 -12,79!',{a:90}],[3,'o 0,-52,22,18',{a:0}],[1,'&o 11,-54,5,6',{}],[3,'&~4/2.500 8,-66 18,-84 34,-88;&o 36,-88,4.500',{}])
 F('poisson','betes','Poisson',[0x2f8ac0,0xf6a42e,encre],[2,'-14,-40 6,-74 40,-70! 30,-52 34,-30!;-6,40 10,66 34,60! 26,44 24,30!',{a:60}],[2,'52,-6! 74,-34 98,-52! 90,-20 91,20 98,56! 74,36 52,10!',{a:0}],[1,'-92,-4 -66,-36 -18,-48 32,-32 62,0 32,34 -18,50 -66,34',{a:30}],[1,'-92,-4 -66,28 -18,44 32,30 60,4 32,34 -18,50 -66,34',{k:1.3,a:0}],[1,'~4 -8,-34 4,-22 -8,-10 4,2 -8,14 4,26;~4 14,-34 26,-22 14,-10 26,2 14,14 26,26;~4 34,-22 44,-10 34,0 44,10 36,20',{k:.68}],[1,'~5 -42,-40 -30,-4 -42,38',{k:.6}],[2,'o -62,-12,11',{k:1.2}],[3,'o -64,-12,6.500',{}],[3,'~4 -90,4 -78,10 -66,8',{}],[2,'-26,2! -2,-6 8,14! -14,16',{k:.9,a:0}])
 F('serpent','betes','Serpent',[0x2f8a4e,0xd8d44a,rouge],[3,'~4 -52,-62 -72,-56 -88,-64;~3.500 -72,-56 -84,-46',{}],[1,'~26/7 -30,-66 12,-80 50,-60 48,-24 4,-4 -40,14 -50,52 -14,76 34,66 64,82 92,72',{a:55}],[1,'-14,-88 -40,-88 -58,-70 -52,-52 -30,-46 -8,-52',{k:1.08,a:20}],[2,'~8/4 14,-78 42,-58 40,-28 2,-12 -40,10 -50,48;~5/3 -30,66 -8,72 28,64 50,72',{k:.94}],[1,'o 34,-74,5;o 48,-42,5;o 20,-12,5;o -22,2,5;o -49,28,5;o -36,64,4.500;o 6,74,4',{k:.6}],[2,'o -38,-72,6',{k:1.1}],[3,'o -39,-72,3',{k:.3}])

 {const L='0,-4! 30,-30 48,-60 28,-88 0,-70! -28,-88 -48,-60 -30,-30',v='~4/2 0,-8 0,-60'
 F('trefle','nature','Trèfle porte-bonheur',[0x2f9a4e,0x8ad06a,encre],[1,'~10/6 2,4 14,50 44,92',{k:.66,a:60}],...[45,135,225,315].map(r=>[1,tr(L,{r}),{a:r+48}]),...[45,135,225,315].map(r=>[2,tr(v,{r}),{a:r}]))}
 F('feuille','nature','Feuille de chêne',[0x5a9a3a,0xc8d64a,0xa8622c],[1,'|0,-99 17,-88 14,-70! 38,-74 42,-52 20,-42! 50,-38 52,-12 24,-8! 48,2 46,28 18,28! 26,48 0,62',{a:50}],[2,'~6/3 0,99 0,60 0,-84;&~4/2 0,-34 22,-50;&~4/2 0,-2 32,-20;&~4/2 0,30 28,18',{a:0}],[3,'-22,66 -8,70 -4,90 -16,98 -34,94 -38,78',{a:60}],[3,'-14,60 0,66 -2,80 -22,74 -34,72 -30,62',{k:.66,a:10}])
 F('champignon','nature','Champignon',[0xc92a2a,0xfff4e0,encre],[2,'|0,4 22,6 24,48 38,86 20,97 0,98',{k:.96,a:80}],[1,'|0,-92 44,-84 82,-48 94,-6 78,14 0,20',{a:20}],[2,'|0,20 78,14! 60,4 0,8',{k:.76,r:[0,-30]}],[2,'o -36,-50,14,12;o 14,-66,13,11;o 56,-28,12,13;o -2,-28,9;o -72,-10,8,9;o 34,-6,6',{a:0}],[3,'&o 11,44,4.500,6;~4 -9,58 0,65 9,58',{}])
 F('montagne','nature','Montagne',[0x6a7a94,blanc,0x2f8a4e],[1,'-99,64! -44,-46! -18,-6! 18,-92! 99,64!',{a:65}],[1,'18,-92! 99,64! 40,64! 34,0! 22,-30!;-44,-46! -18,-6! -26,64! -40,20!',{k:.70,a:-60}],[2,'18,-92! 50,-31! 36,-40! 26,-22! 14,-40! 2,-28! -7,-32!;-44,-46! -27,-20! -38,-24! -46,-10! -54,-22! -58,-18!',{a:30}],[3,'-99,56! -60,46 -20,58 20,48 62,58 99,50! 92,80 40,94 -40,94 -92,80',{a:0}])
 {const b='~10/7 0,0 0,-94;~8/6 0,-44 24,-66;~8/6 0,-44 -24,-66;~7/5 0,-70 16,-86;~7/5 0,-70 -16,-86;~6/5 0,-20 14,-32;~6/5 0,-20 -14,-32'
 F('flocon','nature','Flocon',[0xdbeef6,0x8fd4ec,encre],...[0,60,120,180,240,300].map(r=>[1,tr(b,{r}),{a:r+90}]),[2,etoile(6,24,14,{h:30}),{a:0}])}

 {const m='-5,-74! 6,-74! 7,98! -6,98!',l='6,-84! 30,-94 58,-99! 68,-62 54,-22! 30,-38 6,-44!',e='58,-99! 68,-62 54,-22! 56,-60!',d='-5,-72! -28,-64! -5,-52!',v='-9,-78! 10,-78! 10,-68! -9,-68!;-9,-50! 10,-50! 10,-40! -9,-40!'
 F('haches','armes','Haches croisées',[0xb9c6d6,or,0x7a4a2a],...[[34,1],[-34,-1]].flatMap(([r,m1])=>{const o={r,m:m1,y:6};return [[3,tr(m,o),{a:90+r}],[1,tr(l,o),{a:r}],[1,tr(e,o),{k:1.18,a:90+r}],[1,tr(d,o),{k:.8,a:r}],[2,tr(v,o),{a:r}]]}))}
 F('heaume','armes','Heaume',[0xa9b8cc,or,rouge],[3,'2,-58! -16,-78 2,-99 34,-94 64,-72 74,-40! 48,-60 24,-64',{a:30}],[3,'~4 6,-66 26,-82 56,-66',{k:.66}],[1,'|0,-66 42,-56 68,-22 72,26 60,68 30,90 0,97',{a:80}],[1,'|0,16! 7,20 6,97! 0,97!',{k:1.12,a:90}],[2,'-71,-18! 0,-28 71,-18! 72,-5! 0,-15 -72,-5!',{a:0}],[3,'-56,2! 0,-7 56,2! 54,21! 0,13 -54,21!',{k:.16,a:0}],[2,'&o 23,8,7.500,5.500',{k:1.15}],[1,'&o 15,48,4,5.500;&o 30,45,4,5.500;&o 45,41,4,5.500;&o 15,66,4,5.500;&o 30,63,4,5.500',{k:.34}],[2,'&o 70,6,9',{k:.95}])
 F('masse','armes','Masse d\u2019armes',[0xb9c6d6,or,0x6a2a1c],[3,'|0,-20! 6.500,-20! 6.500,92! 0,97!',{a:90}],[1,'|0,-99! 9,-86 18,-84! 44,-80! 30,-60! 44,-40! 18,-34! 12,-20 0,-16!',{a:90}],[1,'&10,-84! 44,-80! 26,-60! 10,-60!;-7,-90! 0,-99! 0,-18! -7,-22!',{k:.72,a:0}],[2,'-11,-20! 11,-20! 11,-10! -11,-10!;-10,34! 10,34! 10,42! -10,42!;o 0,92,9',{a:0}],[3,'~3 -6,52 6,60;~3 -6,64 6,72;~3 -6,76 6,84',{k:1.5}])
 F('arc','armes','Arc et flèche',[0x8a5a34,blanc,or],[2,'~3 -10,-94 -58,0! -10,94',{a:90}],[1,'~7/13 -12,-97 34,-58 48,0;~13/7 48,0 34,58 -12,97',{a:70}],[1,'-20,-92 -12,-99 -4,-92 -12,-86;-20,92 -12,99 -4,92 -12,86',{k:1.2}],[2,'~6 -56,0 78,0',{a:0}],[3,'72,-17! 99,0! 72,17! 80,0!',{a:0}],[3,'-56,0! -72,-15! -96,-15! -80,0! -96,15! -72,15!',{a:30}],[1,'40,-12! 56,-12! 56,12! 40,12!',{k:.66,a:0}])
 F('coupe','objets','Coupe',[or,rouge,0x2f70d2],[1,'&~8/7 44,-58 78,-62 82,-24 44,-6 30,-12',{k:.86,a:0}],[1,'|0,-74! 48,-74! 46,-34 30,-4 9,10! 9,44! 17,52 40,74! 40,90! 0,92!',{a:70}],[1,'|0,-66! 14,-66! 12,-30 0,4!',{k:1.14,a:90}],[1,'o 0,-74,49,12',{k:.76,a:0}],[2,'o 0,-73,40,7.500',{a:0}],[1,'o 0,26,15,9;-42,76! 42,76! 42,92! -42,92!',{k:.84,a:0}],[2,'0,-52! 11,-38! 0,-24! -11,-38!',{a:0}],[3,'&o 27,-42,5.500;&o 22,84,4.500',{}])
 F('plume','objets','Plume',[0xdbe6f4,or,encre],[1,'72,-99! 84,-60 72,-14 44,26 12,54! 4,40! -2,46! -6,20 2,4! -8,6! -4,-32 22,-66',{a:-20}],[1,'72,-99! 84,-60 72,-14 44,26 12,54! 30,0 52,-48',{k:.80,a:30}],[2,'~4/6 66,-86 34,-20 -10,50 -34,90',{a:-60}],[3,'-28,80! -20,86! -44,99!',{}],[3,'~4/2 -44,98 -64,94 -84,99',{}])
 F('cloche','objets','Cloche',[or,rouge,encre],[2,'~8 -26,-96 0,-80 26,-96',{a:0}],[1,'o 0,-82,13;-o 0,-82,6',{}],[1,'|0,-74 18,-70 33,-46 39,0 54,40 74,60! 0,68!',{a:80}],[1,'|0,-66! 9,-64 13,0 16,62! 0,64!',{k:1.14,a:90}],[1,'~11 -68,58 0,68 68,58',{k:.78,a:0}],[1,'~4 -34,-34 0,-28 34,-34;~4 -44,14 0,22 44,14',{k:.68}],[3,'o 0,84,14',{k:1.6}],[1,'o 0,84,12',{k:.62}])
 F('coquille','objets','Coquille',[0xf3d2b0,0xd98a5a,encre],[1,'&~14/10 6,78 28,84 36,66',{k:.86,a:0}],[1,petales(9,99,84).split(' ').map((q,i)=>{const [x,y]=q.replace('!','').split(',').map(Number),a=atan2(x,-y),b=clamp(a/PI*1.2,-1,1)*1.35,r=sqrt(x*x+y*y);return n1(r*sin(b)*.98)+','+n1(72-r*cos(b)*1.62)+(q.endsWith('!')?'!':'')}).filter((q,i,A)=>true).join(' '),{r:[0,80]}],[2,[...Array(8)].map((_,i)=>{const b=(i-3.5)*.30;return `~3/6 ${n1(6*sin(b))},${n1(66-8*cos(b))} ${n1(82*sin(b))},${n1(72-132*cos(b))}`}).join(';'),{k:.92}],[2,'|0,70! 20,70 26,84 0,96!',{a:0}])
 F('crane','objets','Crâne',[0xf0e6cc,0xd9c79c,encre],[2,'~13 -84,38 84,88;~13 84,38 -84,88;&o 85,32,9;&o 91,44,9;&o 86,92,8;&o 92,82,8',{a:0}],[1,'|0,-92 46,-84 76,-46 72,-2 52,22 48,48! 32,52! 30,72! 0,76!',{a:70}],[1,'&~7/3 12,-44 32,-50 52,-38',{k:.72,a:0}],[3,'&o 29,-14,18,20,-10',{}],[3,'|0,10! 10,28 5,34 0,28!',{}],[3,'~4 0,50 0,75;&~4 14,51 14,74;~4 -30,51 30,51',{}])
 F('nef','objets','Nef',[0xfff4e0,0x7a4a2a,0x2f70d2],[2,'~6 0,-99 0,40',{a:90}],[3,'0,-99! 34,-90! 0,-80!',{a:0}],[1,'-46,-72! 0,-64 46,-72! 60,-28 48,16! 0,2 -48,16! -60,-28',{a:0}],[3,'-7,-66! 7,-66! 7,-36! 52,-38! 53,-22! 7,-20! 7,4! -7,4! -7,-20! -53,-22! -52,-38! -7,-36!',{k:.94,a:30}],[2,'-94,14! -70,28 0,36 70,28 94,14! 82,50 58,72 -58,72 -82,50',{a:0}],[2,'~4 -84,36 0,48 84,36;~4 -74,54 0,64 74,54',{k:.66}],[3,'-98,70! -76,64 -54,74 -32,64 -10,74 12,64 34,74 56,64 78,74 98,66! 90,92! 0,99 -90,92!',{a:0}])
 F('chateau','objets','Château',[0xe6d3a4,0x9a3a2c,encre],[2,'0,-99! 24,-52! -24,-52!;&66,-72! 90,-26! 42,-26!',{a:90}],[1,'-19,-54! 19,-54! 19,92! -19,92!;&48,-28! 84,-28! 84,92! 48,92!',{a:0}],[1,'-84,30! -84,14! -70,14! -70,24! -56,24! -56,14! -42,14! -42,24! -28,24! -28,14! 28,14! 28,24! 42,24! 42,14! 56,14! 56,24! 70,24! 70,14! 84,14! 84,92! -84,92!',{k:.92,a:0}],[3,'|0,42 16,48 20,62 20,92! 0,92!;|0,-34 6,-28 6,-8! 0,-8!;&o 66,-4,5,9',{a:90}],[1,'~3 -80,44 -58,44;~3 34,56 56,56;~3 -50,70 -30,70;~3 58,78 80,78;~3 -14,14 4,14',{k:.66}])
 F('ailes','objets','Ailes',[0xf6f2ea,or,encre],[1,'&5,58 10,8 28,-40 62,-78 98,-94! 93,-62 99,-40! 84,-34 87,-10! 70,-6 71,16! 54,16 52,38! 36,34 30,54! 18,50',{a:-40}],[1,'&10,40 16,2 34,-38 62,-62 82,-62 66,-32 44,-6 24,20',{k:.80,a:30}],[1,'&~3 34,40 60,-20 90,-54;&~3 22,48 46,2 72,-24',{k:.68}],[2,'|0,-20! 8,-6 9,40 0,76!',{a:90}],[2,'0,-34! 12,-20! 0,-6! -12,-20!',{k:1.1,a:0}])

 F('malte','formes','Croix à huit pointes',[blanc,rouge,encre],[1,[0,90,180,270].map(r=>tr('-7,-7! -38,-96! 0,-70! 38,-96! 7,-7!',{r})).join(';'),{a:45}],[1,[0,90,180,270].map(r=>tr('0,0! 0,-70! 38,-96!',{r})).join(';'),{k:.78,a:-45}],[2,'0,-15! 15,0! 0,15! -15,0!',{a:0}])
 {const s=[...Array(15)].map((_,i)=>{const a=-1.2+i*.52,r=34-i*2.05;return n1(4+r*cos(a)*.95)+','+n1(-50+r*sin(a)*.95)});
 F('triskel','formes','Triskel',[or,or,encre],...[0,120,240].map(r=>[1,tr('~17/8 0,0 '+[...s].join(' '),{r}),{r:[n1(4*cos(r*PI/180)+50*sin(r*PI/180)),n1(4*sin(r*PI/180)-50*cos(r*PI/180))]}]),[1,'o 0,0,13',{k:1.12}])}
 F('besant','formes','Besant',[or,or,encre],[1,'o 0,0,86',{a:25}],[1,'o 0,0,70;-o 0,0,60',{k:.74,a:-45}],[1,etoile(4,46,17),{k:1.12,a:0}],[1,facettes(4,46,17),{k:.72,a:45}])
 F('joyau','formes','Joyau',[0x2f9ad0,0x9fe4f6,encre],[1,'-46,-66! 46,-66! 92,-18! 0,92! -92,-18!',{a:90}],[1,'-46,-66! -28,-18! -92,-18!;0,92! 28,-18! 92,-18!;0,-66! 28,-18! -28,-18!',{k:.76,a:20}],[2,'-46,-66! 0,-66! -28,-18!;-28,-18! 28,-18! 0,92!',{k:.92,a:60}],[2,'0,-66! 46,-66! 28,-18!',{k:1.1,a:-40}])
 F('anneau','formes','Anneau',[or,or,rouge],[1,'o 0,12,76;-o 0,12,50',{r:[0,12]}],[1,'o 0,12,66;-o 0,12,59',{k:.72,r:[0,12]}],[1,'-24,-54! -30,-74 0,-82 30,-74 24,-54! 0,-46',{k:.86,a:0}],[3,'-18,-72! 0,-99! 18,-72! 0,-52!',{a:90}],[3,'0,-99! 18,-72! 0,-72!',{k:1.4,a:0}])
}
//@@ emblemes.js
'use strict'
const armorial12=(()=>{
 const B=brodeur12,A={tiroirs:[null,null,null],tours:[1,1,1],vus:[null,null,null],pret:false},{round}=Math;let L=null
 A.publiques='croix rempart renard forge soleil lion loup ours hibou cerf aigle etoile lune flamme lys rose chene epees tour clef couronne coeur ancre foudre patte dragon licorne cheval sanglier chat lapin taureau corbeau papillon abeille poisson serpent trefle feuille champignon montagne flocon haches heaume masse arc coupe plume cloche coquille crane nef chateau ailes malte triskel besant joyau anneau'.split(' ')
 const cases=D=>{const {I}=B.tracer(D,B.vue(30,30,-1,-1,2,2)),R9=[];for(let y=0;y<10;y++){let s='';for(let x=0;x<10;x++){let n=0;for(let j=0;j<3;j++)for(let i=0;i<3;i++)n+=I[(y*3+j)*30+x*3+i]?1:0;s+=n>4?'#':'.'}R9.push(s)}return R9}
 const seule=k=>{const f=B.figures[k];return B.propre({fils:[f.teintes[0],f.teintes[1],f.teintes[2]],figs:[{k,x:0,y:0,s:1,r:0,c:[0,1,2]}]})}
 const blason=(name,D,clef)=>{const art=cases(D);art.dessin=D;art.clef=clef;return {name,color:D.fils[D.figs[0]?.c[0]??D.champ.c[0]],deeds:{},art}}
 A.seule=seule;A.cases=cases
 const cacher=(k,v)=>Object.defineProperty(L,k,{configurable:true,enumerable:false,...v})
 A.cle=i=>'mien'+(i+1)+'.'+A.tours[i]
 A.sien=k=>{const m=/^mien([123])(\.|$)/.exec(k||'');return m&&A.tiroirs[m[1]-1]?m[1]-1:-1}
 A.juste=k=>{const i=A.sien(k);return i<0?null:A.cle(i)}
 A.liste=()=>A.tiroirs.map((D,i)=>D&&A.cle(i)).filter(Boolean)
 const servies=new Map()
 const inscrire=i=>{const D=A.tiroirs[i];if(L&&D){const s=JSON.stringify(D);while((servies.get(A.cle(i))??s)!==s)A.tours[i]++;servies.set(A.cle(i),s);const k=A.cle(i),v=blason('Ton emblème '+['I','II','III'][i],D,k);v.sien=true;v.note='Ton emblème, brodé de ta main.';cacher(k,{value:v})}}
 A.inscrire=blasons=>{
  L=blasons;for(const k of Object.keys(L)){L[k].art.dessin=seule(k);L[k].art.clef=k}
  for(const k of Object.keys(B.figures)){let v=null;const c='f.'+k;cacher(c,{get:()=>v??=blason(B.figures[k].nom,seule(k),c)})}
  for(const i of [0,1,2])inscrire(i)
  {const F=L.croix.art.dessin.fils;F.forEach((c,i)=>{suitRoles['fil'+i]=[c,gris(c)]})}if(typeof fighters==='object')for(const p of fighters)if(p.cloak?.userData.palette)A.teindre(p,L.croix.art)}
 A.ouvrir=v=>{
  const o=v&&typeof v==='object'?v:{};for(const i of [0,1,2]){if(L&&A.tiroirs[i])delete L[A.cle(i)];const q=Array.isArray(o.t)?o.t[i]:null,D=q&&typeof q==='object'?B.propre(q):null;A.tiroirs[i]=D&&!B.vide(D)?D:null;A.tours[i]=max(1,Math.floor(+o.n?.[i]||1));A.vus[i]=A.publiques.includes(o.vu?.[i])?o.vu[i]:null;inscrire(i)}
  A.pret=true}
 A.tenir=()=>({v:1,t:A.tiroirs,n:A.tours,vu:A.vus})
 A.mettre=(i,D,{garder=true}={})=>{
  const vieille=A.cle(i),porte=typeof book==='object'&&book.worn===vieille;if(L&&A.tiroirs[i])delete L[vieille];A.tiroirs[i]=D&&!B.vide(D)?B.propre(D):null;A.tours[i]++;inscrire(i)
  if(porte)book.worn=A.tiroirs[i]?A.cle(i):'croix';A.perimees.push(vieille);if(garder)A.garder();return A.tiroirs[i]?A.cle(i):null}
 A.garder=()=>{keep.set('emblemes',A.tenir());if(typeof book==='object')keep.set('blasons',book)}
 A.perimees=[]
 A.balayer=()=>{const K=A.perimees.splice(0);if(!K.length)return;const vieux=k=>K.some(v=>k.endsWith('-'+v)||k.includes('-'+v+'~'));for(const M of [typeof forged==='object'?forged:null,typeof figurines==='object'?figurines.formes:null])if(M)for(const [k,g] of [...M])if(vieux(k)){M.delete(k);if(typeof tousLesChevaliers!=='function'||![...tousLesChevaliers()].some(p=>p.worn?.ecu?.m.geometry===g))g.dispose?.()}
  for(const k of [...images.keys()])if(K.some(v=>k.startsWith(v+'|')))images.delete(k)
  if(typeof yard==='object')for(const [k,t9] of [...yard.arts])if(K.includes(k)){yard.arts.delete(k);t9.dispose?.()}}
 const gris=c=>B.metaux.has(c)?1:.24
 A.teindre=(p,art)=>{const F=art?.dessin?.fils||B.fils0,o={};for(let i=0;i<8;i++)o['fil'+i]=[F[i],gris(F[i])];dyeSuit(p,o)}
 const images=new Map(),peintre=typeof document.createElement==='function'&&typeof ImageData==='function'
 A.marge=1.12
 A.image=(art,t9,o)=>B.fini(A.broder(art,t9,o))
 A.broder=function*(art,t9=192,{champ=null,cle='',x=-A.marge,y=-A.marge,l=2*A.marge,h=l,drap=0x20180f}={}){
  if(!peintre||!art?.dessin)return null;const k=[art.clef,t9,cle,drap].join('|');let c=images.get(k);if(c){images.delete(k);images.set(k,c);return c}const H=round(t9*h/l),fil=yield* B.coudre(art.dessin,B.vue(t9,H,x,y,l,h),{champ,drap,gros:t9<150?1.5:t9<260?1.2:1});yield;const e=yield* B.eclaircir(fil);yield
  c=document.createElement('canvas');c.width=t9;c.height=H;const g=c.getContext('2d');if(!g?.putImageData)return null;g.putImageData(new ImageData(e,t9,H),0,0);if(images.size>71)images.delete(images.keys().next().value);images.set(k,c);return c}
 A.finesse=c=>c>150?320:c>60?224:128
 A.coller=(g,art,x,y,c,o)=>{const i=A.image(art,A.finesse(c),o);if(!i||!g.drawImage)return false;const m=(A.marge-1)*c/2;g.drawImage(i,x-m,y-m,c+2*m,c+2*m);return true}
 A.tailler=(M,art,pose,{couche=()=>9,finesse=52,tons=1,...o}={})=>{
  const D=art?.dessin;if(!D)return false;const q=B.relief(D,{pose,finesse,hauts:[.004,.010,.010,.020],biseau:.03,...o}),K=D.fils.map(c=>{M.color(c);return [M.r,M.g,M.b]}),n=M.n,F=D.fils
  for(let i=0,m=q.P.length/3;i<m;i++){const c=q.U[i*4],k=c<0?[.016,.010,.014]:K[c];M.r=k[0];M.g=k[1];M.b=k[2];M.vert(q.P[i*3],q.P[i*3+1],q.P[i*3+2],q.N[i*3],q.N[i*3+1],q.N[i*3+2],q.P[i*3]*3,q.P[i*3+1]*3,c<0?couche(null):couche(F[c]),0,0,(c<0?1:q.U[i*4+1])*tons)}
  for(let i=0;i<q.I.length;i+=3)M.tri(n+q.I[i],n+q.I[i+1],n+q.I[i+2]);return true}
 const creux=new Map();A.creux=art=>{let L=creux.get(art.clef);if(!L){if(creux.size>12)creux.clear();creux.set(art.clef,L=B.silhouette(art.dessin))}return L}
 A.vue=i=>{const D=A.tiroirs[i];if(A.vus[i])return A.vus[i];const f=D&&[...D.figs].filter(q=>A.publiques.includes(q.k)).sort((p,q)=>q.s-p.s)[0];return f?f.k:'croix'}
 A.publique=k=>{const i=A.sien(k);if(i<0)return k;const v=A.vue(i);return Object.keys(L).includes(v)?v:'f.'+v}
 A.montre=look=>{const b=A.publique(look.blason);return b===look.blason?look:{...look,blason:b}}
 const sceau12=s=>digits[(digits.indexOf(checkDigit(s))+11)%32]
 A.code=(k,suite='')=>{const n=/^f\./.test(k||'')?A.publiques.indexOf(k.slice(2)):-1;if(n<0)return suite;const s=digits[n>>5&31]+digits[n&31];for(const m of ['Z','Y']){const c=m+s+sceau12(m+s);if(!lireVisage(c+suite))return c+suite}return suite}
 A.lireCode=s=>{if(!/^[ZY]..../.test(s+'.')||s.length!==4||sceau12(s.slice(0,3))!==s[3])return null;const n=digits.indexOf(s[1])*32+digits.indexOf(s[2]),k=A.publiques[n];return k&&B.figures[k]?Object.keys(L).includes(k)?k:'f.'+k:null}
 return A
})()
armorial12.ouvrir(keep.get('emblemes',null))
//@@ blason.js
'use strict'
const blasons={
 croix:{name:'Croix d\u2019or',color:0xffcb53,deeds:{},art:['....##....','....##....','.########.','.########.','....##....','....##....','....##....','....##....','...####...','..........']},
 rempart:{name:'Le Rempart',color:0xffe3a0,deeds:{parry:'Parade parfaite',grip:'Saisie',throw:'Projection d\u2019une terrasse'},art:['#..#..#..#','##########','##########','.########.','.###..###.','.##....##.','.##....##.','.##....##.','.##....##.','##########']},
 renard:{name:'Le Renard',color:0xff9a4a,deeds:{feint:'Feinte de charge',leap:'Saut d\u2019un rebord',unread:'Déjouer sa lecture'},art:['#........#','##......##','###....###','##########','##.####.##','##########','.########.','..######..','...####...','....##....']},
 forge:{name:'La Forge',color:0xd7e6ff,deeds:{arms:'Toucher avec trois armes',break:'Briser une garde',barrel:'Toucher au tonneau'},art:['.########.','.########.','.########.','....##....','....##....','....##....','....##....','....##....','....##....','....##....']},
 soleil:{name:'Le Soleil levant',color:0xfff0a6,deeds:{win:'Vaincre',calm:'Sans aller au tapis',swift:'En moins d\u2019une minute'},art:['....##....','.#..##..#.','..#....#..','...####...','##.####.##','##.####.##','...####...','..#....#..','.#..##..#.','....##....']}
}
armorial12.inscrire(blasons)
const book={}
function ouvrirBlasons(s){
 Object.assign(book,{worn:'croix',won:['croix'],duels:0,wins:0,...s&&typeof s==='object'?s:{}})
 book.won=(Array.isArray(book.won)?[...book.won]:[]).filter(k=>blasons[k]);if(!book.won.includes('croix'))book.won.unshift('croix')
 if(!book.won.includes(book.worn))book.worn=armorial12.juste(book.worn)||'croix'
}
ouvrirBlasons(keep.get('blasons',null))
let deeds=new Set(),arms=new Set(),since=0,awarded=false
const wearBlason=k=>{book.worn=k;const {art,color}=blasons[k];a.cape.emblem(art,color)}
function award(){
 if(awarded)return []
 awarded=true
 const fresh=Object.keys(blasons).filter(k=>{
  const need=Object.keys(blasons[k].deeds);return need.length&&!book.won.includes(k)&&need.every(d=>deeds.has(d))
 })
 book.won.push(...fresh)
 if(fresh.length&&partie.courante==='histoire'&&armorial12.sien(book.worn)<0){avant13=book.worn;wearBlason(fresh[fresh.length-1])}
 book.duels++;keep.set('blasons',book);return fresh
}
function nearest(){
 return Object.keys(blasons).filter(k=>!book.won.includes(k)).map(k=>({k,done:Object.keys(blasons[k].deeds).filter(d=>deeds.has(d)).length})).sort((x,y)=>y.done-x.done)[0]
}
function showBlasons(fresh){
 const box=$('#blason');if(!box)return
 const target=nearest();box.classList?.remove?.('gagne13a')
 if(fresh.length)annoncer13(box,fresh)
 else if(target)box.textContent=blasons[target.k].name+'\n'+Object.entries(blasons[target.k].deeds).map(([d,label])=>(deeds.has(d)?'\u2713 ':'\u25cb ')+label).join('\n')
 else box.textContent='Tous les blasons sont brodés'
}
let avant13='croix'
function porter13(k){
 if(!book.won.includes(k))return false
 if(book.worn===k)wearBlason(blasons[avant13]?avant13:'croix');else{avant13=book.worn;wearBlason(k)}
 keep.set('blasons',book);redress();fillWardrobe();signal('look',{});return true
}
function annoncer13(box,L){
 box.textContent=(L.length>1?'Nouvelles broderies : ':'Nouvelle broderie : ')+L.map(k=>blasons[k].name).join(', ')
 if(typeof document.createElement!=='function'||typeof box.append!=='function'||typeof make!=='function')return
 box.classList.add('gagne13a');box.replaceChildren(make('small','',L.length>1?'Nouvelles broderies':'Nouvelle broderie'));const suite=make('em',''),B=[]
 const dire=()=>{for(const [k,b,mot] of B){const on=book.worn===k;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));mot.textContent=on?'Portée':'La porter'}suite.textContent=L.includes(book.worn)?'Elle est sur ta cape. Touche encore pour reprendre l\u2019autre.':L.length>1?'Elles t\u2019attendent dans ta garde-robe.':'Elle t\u2019attend dans ta garde-robe.'}
 for(const k of L){const b=make('button','prix13a'),mot=make('b',''),toile=make('i','');b.type='button';const poser=c=>{if(!c)return;const q=make('canvas','');q.width=q.height=128;q.getContext('2d').drawImage(c,0,0);toile.append(q)};if(typeof etaler==='function'&&armorial12.broder)etaler(function*(){poser(yield* armorial12.broder(blasons[k].art,128))}(),'broderie gagnée '+k);else poser(armorial12.image(blasons[k].art,128))
  b.append(toile,make('span','',blasons[k].name),mot);b.onclick=()=>{if(!porter13(k))return;tone(book.worn===k?523:392,book.worn===k?784:330,.14,'triangle',.06);foley(2600,1500,.03,.06);dire()};B.push([k,b,mot]);box.append(b)}
 dire();box.append(suite)
}
function fillWardrobe(){
 const list=$('#emblem');if(!list||typeof Option!=='function')return
 list.replaceChildren(...[...armorial12.liste(),...book.won].map(k=>new Option(blasons[k].name,k)));list.value=book.worn
}
const did=d=>{
 if(!bot||closing&&d!=='win'&&d!=='calm'&&d!=='swift'||deeds.has(d))return
 deeds.add(d);fight.remue?.('tinte',a)||tone(660,1320,.16,'sine',.06)
}
listeners.push((name,e)=>{
 if(name==='round'){deeds=new Set();arms=new Set();since=t;awarded=false}
 else if(name==='parry'&&e.p===a)did('parry')
 else if(name==='grip'&&e.p===a)did('grip')
 else if(name==='drop'&&e.p===b&&e.loss>0)did('throw')
 else if(name==='leap'&&e.p===a)did('leap')
 else if(name==='break'&&e.p===b)did('break')
 else if(name==='feint'||name==='unread')did(name)
 else if(name==='hit'&&e.p===b){
  if(e.kind==='barrel')did('barrel')
  if(e.kind==='hit'){arms.add(a.weapon);if(arms.size>=3)did('arms')}
 }else if(name==='end'&&bot){
  if(e.win){did('win');if(!a.tapis)did('calm');if(t-since<60)did('swift');if(!awarded)book.wins++}
  const fresh=award();showBlasons(fresh);fillWardrobe()
  if(fresh.length)cheer(1.6)
 }
})
wearBlason(book.worn);fillWardrobe()
if($('#emblem'))$('#emblem').onchange=()=>{const k=$('#emblem').value;if(book.won.includes(k)||armorial12.sien(k)>=0){wearBlason(k);keep.set('blasons',book)}}
//@@ montures.js
'use strict'
const steeds={
 pied:{name:'À pied',price:0},
 bai:{name:'Noisette, la jument baie',price:60,coat:0x9c5a30,mane:0x2c1a17,sock:0xf2e4cf,blaze:0xfff4e2,muzzle:0x5a3424},
 blanc:{name:'Flocon, le gris pommelé',price:140,coat:0xf0eadf,mane:0xfffdf6,sock:0xe4dccf,muzzle:0xd9aea6},
 pie:{name:'Domino, le cheval pie',price:160,coat:0xf6f0e4,patch:0x6a3d26,mane:0x33201b,sock:0xf6f0e4,muzzle:0xcf9f94},
 frison:{name:'Minuit, le frison',price:210,coat:0x25212e,mane:0x100e17,sock:0x100e17,feather:true,muzzle:0x3a3442,curl:true},
 destrier:{name:'Destrier à tes couleurs',price:320,coat:0x8b8d98,mane:0xe9e7ee,sock:0x5a5a66,muzzle:0x5a5a66,cloth:true},
 licorne:{name:'Étoile, la licorne',gift:'Rends les sept services des habitants',coat:0xfff3fa,mane:0xf39ac8,mane2:0x8fd6f6,sock:0xffd9ec,muzzle:0xffc0d8,horn:true,curl:true}}
function sculptSteed(M,on,S,o,main,second){
 const c=o.coat,h=0x2a201d,leather=0x6b3b22
 on(0)
 M.ball(0,.99,.03,.33,.35,.62,c,0,S(26),{shade:.18});M.ball(0,1.02,-.42,.3,.36,.31,c,0,S(24));M.ball(0,1.05,.44,.33,.35,.34,c,0,S(24))
 if(o.patch)for(const [x,y,z,a,b,d] of [[.24,1.1,.36,.14,.2,.24],[-.26,1.02,-.1,.11,.2,.2],[.2,1.16,-.42,.14,.16,.16],[-.2,1.2,.46,.17,.16,.18]])M.ball(x,y,z,a,b,d,o.patch,0,S(12))
 for(const [f,b,id] of [[-1,-1,4],[1,-1,5],[-1,1,5],[1,1,4]]){const x=f*.185,z=b>0?.47:-.43;on(id,x,.86,z)
  M.lathe(x,.12,z,[[.062,0],[.054,.12],[.056,.26],[.074,.33],[.068,.4],[.105,.56],[.15,.76],[.12,.9]],c,0,S(11));M.lathe(x,.1,z,[[.07,0],[.06,.09],[.058,.16]],o.sock,0,S(10));if(o.feather)M.ball(x,.15,z+.02,.095,.09,.1,o.mane,0,S(9))
  M.lathe(x,0,z-.012,[[.098,0],[.092,.05],[.07,.115],[0,.118]],h,4,S(11))}
 on(1,0,1.1,-.5)
 M.lathe(0,1.0,-.44,[[.27,-.06],[.25,.12],[.2,.34],[.165,.56],[.15,.7],[.1,.8]],c,0,S(20),{rx:-.6})
 const big=1.17,head=fn=>M.at(0,1.62,-.84,0,()=>M.at(0,-1.62,.84,0,fn),{s:big})
 head(()=>{M.ball(0,1.71,-.92,.165,.18,.2,c,0,S(18))
 M.lathe(0,1.7,-.97,[[.15,0],[.138,.13],[.118,.24]],c,0,S(13),{rx:-PI/2-.5});M.ball(0,1.545,-1.23,.115,.105,.125,o.muzzle,0,S(12));for(const f of [-1,1]){M.ball(f*.055,1.555,-1.34,.02,.026,.014,h,0,6);M.lathe(f*.088,1.84,-.84,[[.052,0],[.045,.08],[0,.18]],c,0,S(8),{sz:.6,rz:-f*.16});M.lathe(f*.09,1.85,-.858,[[.028,0],[0,.12]],o.muzzle,0,6,{sz:.4,rz:-f*.16})}
 if(o.blaze)M.ball(0,1.715,-1.06,.056,.13,.09,o.blaze,0,S(10),{rx:.5})
 M.box(0,1.505,-1.325,.1,.008,.02,h)})
 const lock=(x,y,z,s,len,w,k)=>M.strand([0,.2,.42,.66,.85,1].map(v=>[x+s*(.05+.15*sin(v*1.9)+(o.curl?.035*sin(v*9):0)),y+.05*sin(v*PI)-len*v*v*.5-len*v*.5,z+.05*v+(o.curl?.03*cos(v*8):0)]),v=>w*(.55+.75*sin(PI*min(1,v*.86+.1)))*(1-.55*v*v),k,0,S(8),{flat:.5,shade:.18})
 for(let i=0;i<9;i++){const u=i/8,y=mix(1.36,1.93,u),z=mix(-.3,-.78,u)+.03*sin(u*PI),k=o.mane2&&i%2?o.mane2:o.mane;lock(-.02,y,z,-1,mix(.4,.3,u)*(o.curl?1.25:1),.062,k);lock(.02,y-.02,z+.03,1,mix(.36,.26,u)*(o.curl?1.2:1),.06,o.mane2&&!(i%2)?o.mane2:o.mane)}
 M.strand([[0,1.3,-.22],[0,1.5,-.4],[0,1.74,-.6],[0,1.93,-.78],[0,1.94,-.93]],[.05,.075,.075,.07,.03],o.mane,0,S(8),{flat:.7,shade:.12})
 head(()=>{for(const q of [-1,0,1])M.strand([[q*.03,1.92,-.86],[q*.05,1.93,-1.0],[q*.075,1.84,-1.1],[q*.08,1.72,-1.13]],[.04,.05,.04,.008],q&&o.mane2?o.mane2:o.mane,0,7,{flat:.7})
 if(o.horn){M.lathe(0,1.86,-1.02,[[.036,0],[.026,.16],[0,.4]],0xffe08a,0,9,{rx:-.5});for(let i=0;i<4;i++){const q=.05+.075*i;M.lathe(0,1.86+q*.88,-1.02-q*.48,[[.036-.0055*i,-.01],[.042-.006*i,0],[.036-.0055*i,.01]],0xfff6d0,0,9,{rx:-.5})}}
 on(6,0,1.55,-.8);for(const f of [-1,1]){const v={sway:1.62+big*.115};M.ball(f*.142,1.735,-1.02,.03,.048,.042,0x211714,0,S(10),v);M.ball(f*.162,1.752,-1.04,.011,.014,.013,0xffffff,0,6,v)}on(1,0,1.1,-.5)
 M.lathe(0,1.7,-.97,[[.128,.15],[.146,.17],[.128,.19]],leather,0,S(16),{rx:-PI/2-.5});M.lathe(0,1.7,-.95,[[.166,-.012],[.184,.0],[.166,.014]],leather,0,S(16),{rx:-PI/2-.2});for(const f of [-1,1]){M.ball(f*.145,1.6,-1.115,.022,.026,.026,0xf0b43c,0,7);M.ball(f*.17,1.79,-.95,.022,.028,.028,0xf0b43c,0,7)}})
 on(0);M.strand([[-.17,1.6,-1.16],[-.23,1.5,-.98],[-.235,1.5,-.8],[-.2,1.62,-.62],[-.1,1.76,-.5],[0,1.8,-.47],[.1,1.76,-.5],[.2,1.62,-.62],[.235,1.5,-.8],[.23,1.5,-.98],[.17,1.6,-1.16]],()=>.0125,leather,0,5)
 M.strand([[-.31,1.12,-.36],[-.3,1.03,-.56],[-.2,.96,-.7],[0,.93,-.755],[.2,.96,-.7],[.3,1.03,-.56],[.31,1.12,-.36]],()=>.026,leather,0,6,{flat:.6});for(const f of [-2,-1,0,1,2])M.ball(f*.1,.885+.012*f*f,-.765+.012*f*f,.03,.034,.026,0xf0b43c,0,8)
 on(7,0,1.24,.72);{const n=o.curl?5:3;for(let i=0;i<n;i++){const q=(i-(n-1)/2)*.055,len=o.curl?1.02:.92;M.strand([0,.1,.22,.38,.56,.74,.9,1].map(v=>[q*(1+1.6*sin(v*PI))+(o.curl?.03*sin(v*11+i):0),1.25+.05*sin(v*8)*(v<.3)-len*v**1.25,.7+.26*sin(min(1,v*1.7)*PI/2)+.06*v]),v=>(.045+.06*sin(PI*min(1,v*.95+.08)))*(1-.8*v**5),o.mane2&&i%2?o.mane2:o.mane,0,S(8),{shade:.16})}}
 on(0);const flap=(z0,z1,y,k,wave)=>{for(const f of [-1,1])for(let i=0;i<k;i++){const a=mix(z0,z1,i/k),b=mix(z0,z1,(i+1)/k),w=z=>.352-.1*abs(z)**2.2*1.2,p=[[f*.14,1.35,a],[f*.14,1.35,b],[f*(w(b)-.045),1.24,b],[f*(w(a)-.045),1.24,a]],m=[[f*(w(a)-.045),1.24,a],[f*(w(b)-.045),1.24,b],[f*(w(b)+.03),1.05,b],[f*(w(a)+.03),1.05,a]],q=[[f*(w(a)+.03),1.05,a],[f*(w(b)+.03),1.05,b],[f*(w(b)+.075),y,b,wave],[f*(w((a+b)/2)+.08),y-.07,(a+b)/2,wave],[f*(w(a)+.075),y,a,wave]];for(const e of [p,m])M.sheet(f>0?e:[...e].reverse(),i%2?second:main,9);M.sheet(f>0?q:[...q].reverse(),i%2?second:main,9)}}
 if(o.cloth){flap(-.62,-.24,.52,3,.05);flap(.26,.72,.5,4,.05);flap(-.24,.26,.72,3,.02);for(const f of [-1,1]){M.lathe(0,1.0,-.44,[[.225,.36],[.24,.4],[.2,.62],[.19,.58]],second,9,S(14),{rx:-.6})}M.lathe(0,1.72,-.93,[[.17,.1],[.178,.12],[.12,.2],[0,.235]],main,9,S(12))}
 else flap(-.22,.34,.84,2,0)
 M.ball(0,1.355,.05,.2,.055,.27,leather,0,S(14));M.lathe(0,1.38,-.2,[[.1,0],[.075,.09],[.045,.13],[0,.15]],leather,0,S(10),{sz:.5});M.ball(0,1.43,.3,.19,.1,.055,leather,0,S(12),{rx:.25});M.lathe(0,.985,-.02,[[.33,-.024],[.356,0],[.33,.024]],leather,0,S(20),{rx:PI/2})
 for(const f of [-1,1]){M.box(f*.385,.98,-.02,.02,.5,.045,leather,0,{rz:f*.07});M.lathe(f*.42,.7,-.02,[[.05,-.012],[.066,0],[.05,.012]],0xe9c25a,4,10,{rz:PI/2})}
}
const later=(fn,ms)=>{if(typeof setTimeout==='function')setTimeout(fn,ms)}
const steedShapes=new Map(),saddle=.75
function steedMesh(kind,parent,look={}){
 const s={kind,parent,look,m:null,horse:null,gait:{uGait:{value:new T.Vector4(0,0,.12,0)},uLook:{value:new T.Vector4(0,0,0,0)}}};yard.herd.add(s)
 if(yard.ready&&!R.software)adopt(s);else s.m=plainSteed(kind,parent,look,s.gait);return s
}
function plainSteed(kind,parent,look,gait){
 const o=steeds[kind],cape=wares.cape.items[look.cape]||wares.cape.items.azur,main=cape.main,second=cape.second??cape.hem,key=kind+main+second
 if(!steedShapes.has(key)){if(steedShapes.size>12){for(const g of steedShapes.values())g.dispose();steedShapes.clear()}const M=new Mason(true);sculptSteed(M,(id,x=0,y=0,z=0)=>{M.limb=[x,y,z,id]},n=>max(6,Math.round(n*.85)),o,main,second);steedShapes.set(key,M.geometry())}
 const m=new T.Mesh(steedShapes.get(key),cityMaterial(gait));m.castShadow=!R.software;parent.add(m);return m
}
function mountUp(p,kind,quiet){
 if(!steeds[kind]||kind==='pied')return false
 dismount(p,true);const g=group(p.root);p.ride=Object.assign(steedMesh(kind,g,{...p.look}),{g,step:0,v:0,y:0,lean:0,hop:quiet?0:.5,blink:2,fresh:()=>greetHorse(p)});greetHorse(p);p.shadow.scale.set(1.25,1,1.9)
 if(!quiet){burst(p,p.h,'dust');foley(420,900,.25,.18);whinny()}
 return true
}
function dismount(p,quiet){
 if(!p.ride)return
 p.root.remove(p.ride.g);p.ride.m.material.dispose();p.ride.m.skeleton?.dispose();yard.herd.delete(p.ride);p.ride=null;p.shadow.scale.set(1,1,1);for(const l of p.legs){l.px=null;l.swing=null}
 if(!quiet){burst(p,p.h,'dust');foley(500,240,.18,.14)}
}
function rideStep(p,d,v,turn=0){
 const r=p.ride;if(!r)return
 if(r.horse){rideHorse(p,d,v,turn);return}
 v=abs(v)
 r.v=v;const before=floor(r.step/PI);r.step+=v*d*(v>7?1.32:1.75);if(floor(r.step/PI)!==before&&v>.6&&p===a){const i=floor(r.step/PI);hoofBeat(i&3,v);if(v>6)later(()=>hoofBeat(i+2&3,v),70)}
 r.lean=mix(r.lean,clamp(turn*.045*min(1,v/6),-.16,.16),min(1,d*6));r.hop=max(0,r.hop-d);r.blink-=d;if(r.blink<-.12)r.blink=2+(r.step*3%2);const gallop=clamp((v-5.5)/3)
 r.y=.055*min(1,v/4)*abs(sin(r.step))+gallop*.05*sin(r.step*2)+.3*sin(PI*clamp(r.hop/.45));r.g.position.y=r.y;r.g.rotation.set(gallop*.05*sin(r.step*2+.8)+(r.hop?-.22*sin(PI*r.hop/.45):0),0,r.lean)
 const idle=1-min(1,v);r.gait.uGait.value.set(r.step,min(.62,v*.085),.12+.35*min(1,v/6),r.blink<0?1:0);r.gait.uLook.value.set(-r.lean*2.2+idle*.16*sin(t*.6),idle*.07*sin(t*.9)+gallop*.12*sin(r.step*2),0,0)
}
function sit(p,height){
 if(p.ride.horse){seatHorse(p,height);return}
 const r=p.ride,k=.03*sin(r.step*2)*min(1,r.v/5)
 for(const l of p.legs){const {leg,knee,foot,f}=l;leg.rotation.y=0;leg.position.set(f*.222,0,0)
  const hip=V(p.body.position.x*.66,height+.025,p.body.position.z*.72),ank=V(f*.2,.245+k,-.1),axis=ank.clone().sub(hip),bend=V(f*.62,.1,-1).projectOnPlane(axis.clone().normalize()).normalize(),mid=hip.clone().lerp(ank,.5).addScaledVector(bend,Math.sqrt(max(.002,.34**2-axis.lengthSq()/4)))
  knee.position.copy(mid);l.b.knee.position.copy(mid);foot.position.copy(ank);foot.rotation.set(.12,-.12*f,0);jamber13(p,l,hip,mid,ank,bend);l.px=null;l.swing=null}
}
//@@ cuve.js
'use strict'
const souche12=id=>typeof id==='string'&&id.includes('~')?id.slice(0,id.indexOf('~')):id
const cuve12=(()=>{
 const C={prix:10},{round,floor}=Math,rvb=c=>[c>>16&255,c>>8&255,c&255],lie=v=>round(max(0,min(255,v))),faits=new Map()
 C.canaux={
  armure:{m:['Métal','metal','metal'],l:['Liseré','trim','metal'],t:['Tissus','cloth','drap'],d:['Revers','lining','drap'],c:['Cuirs','cuir','cuir']},
  cape:{m:['Étoffe','main','drap'],s:['Motif','second','drap'],d:['Doublure','doublure','drap'],h:['Ourlet','hem','fil']},
  cimier:{m:['Première teinte','main','plume'],s:['Seconde teinte','second','plume']},
  lame:{e:['Tranchant','edge','lame'],c:['C\u0153ur de lame','core','lame']},
  harnais:{d:['Drap','main','drap'],s:['Second drap','second','drap'],g:['Galon','metal','metal'],c:['Cuirs','cuir','cuir']},
  collier:{d:['Collier','main','drap'],s:['Seconde teinte','second','drap']}}
 C.finis={p:'Poli',s:'Satiné',e:'Émaillé'}
 C.tvc=c=>{const [r,v,b]=rvb(c).map(x=>x/255),M=max(r,v,b),m=min(r,v,b),d=M-m;return [d?(M===r?((v-b)/d+6)%6:M===v?(b-r)/d+2:(r-v)/d+4)/6:0,M?d/M:0,M]}
 C.de=(h,s,v)=>{h=((h%1)+1)%1*6;const i=floor(h)%6,f=h-floor(h),p=v*(1-s),q=v*(1-s*f),t9=v*(1-s*(1-f)),[r,g,b]=[[v,t9,p],[q,v,p],[p,v,t9],[p,q,v],[t9,p,v],[v,p,q]][i];return (lie(r*255)<<16|lie(g*255)<<8|lie(b*255))>>>0}
 C.ecart=(a,b)=>{const p=rvb(a),q=rvb(b),r=p[0]-q[0],v=p[1]-q[1],c=p[2]-q[2],m=(p[0]+q[0])/512;return sqrt((2+m)*r*r+4*v*v+(3-m)*c*c)}
 C.hexa=c=>'#'+(c>>>0).toString(16).padStart(6,'0')
 const bornes={metal:[.17,.92,null],drap:[.075,.94,.90],fil:[.16,.97,.86],cuir:[.10,.78,.78],plume:[.09,.97,.90],lame:[.24,1,.80]},vifs=[.76,.84,.80,.62,.54,.54,.56,.66,.66,.56,.52,.60]
 C.sage=(m,c)=>{
  const [b0,b1,s1]=bornes[m]||bornes.drap;let [h,s,v]=C.tvc(c);const i=floor(h*12)%12,cap=s1??mix(vifs[i],vifs[(i+1)%12],h*12-floor(h*12));v=clamp(v,b0,b1)
  s=min(s,m==='metal'?cap*(1-.36*ease((v-.78)/.14)*(1-ease((.055-abs(h-.11))/.02))):cap)
  const cru=m==='metal'?0:max(0,1-abs(h-.36)/.15,1-abs(h-.84)/.09);s=min(s,mix(1,.80,cru));v=min(v,mix(1,.80,cru*ease((s-.5)/.25)));if(s>.80&&v>.88)v=.88
  return C.de(h,s,v)}
 const forme=/^([a-z]+)~((?:[a-z][0-9a-f]{6}|f[pse])(?:\.(?:[a-z][0-9a-f]{6}|f[pse])){0,7})$/
 const rayonDe=k=>typeof wares==='object'&&wares[k]?wares[k].items:null
 C.lire=(k,id,L=rayonDe(k))=>{
  if(typeof id!=='string'||id.length>90||!C.canaux[k])return null;if(!id.includes('~'))return !L||L[id]?{base:id,c:{}}:null
  const m=forme.exec(id);if(!m||L&&!({}).hasOwnProperty.call(L,m[1]))return null;const c={};for(const s of m[2].split('.')){if(s.length===2){if(k!=='armure')return null;c.f=s[1];continue}if(!C.canaux[k][s[0]])return null;c[s[0]]=parseInt(s.slice(1),16)}return {base:m[1],c}}
 C.ecrire=(k,base,c={},L=rayonDe(k))=>{const o=L?.[base]||{},S=[];for(const l of Object.keys(C.canaux[k])){const v=c[l];if(Number.isInteger(v)&&v>=0&&v<=0xffffff&&v!==o[C.canaux[k][l][1]])S.push(l+v.toString(16).padStart(6,'0'))}if(k==='armure'&&(c.f==='s'||c.f==='e'))S.push('f'+c.f);return S.length?base+'~'+S.join('.'):base}
 const article=(k,id,L)=>{
  const cle=k+':'+id;if(faits.has(cle))return faits.get(cle);const q=C.lire(k,id,L);let v;if(q){v={...L[q.base],base:q.base,teint:q.c};for(const l in q.c)if(l!=='f')v[C.canaux[k][l][1]]=q.c[l];if(q.c.f)v.fini=q.c.f
   if(k==='cape'&&typeof bordures==='object'){const B=bordures[q.base]||bordures.azur;v.bord={g:B.g};if(q.c.m===undefined&&B.fond!==undefined)v.bord.fond=B.fond;if(q.c.h===undefined&&B.fil!==undefined)v.bord.fil=B.fil}}
  else v=undefined;if(k==='cape'&&typeof bordures!=='object')return v;if(faits.size>400)faits.delete(faits.keys().next().value);faits.set(cle,v);return v}
 C.tendre=rayons=>{for(const k of ['armure','cape','cimier','lame']){const L=rayons[k].items;rayons[k].items=new Proxy(L,{get:(o,p)=>typeof p==='string'&&p.includes('~')?article(k,p,o):o[p],has:(o,p)=>p in o||typeof p==='string'&&p.includes('~')&&!!article(k,p,o)})}}
 C.relire=(k,id)=>{const q=C.lire(k,id);if(!q)return null;const c={};for(const l in q.c)c[l]=l==='f'?q.c.f:C.sage(C.canaux[k][l][2],q.c[l]);return C.ecrire(k,q.base,c)}
 const seul=(k,s)=>{if(typeof s!=='string')return '';const q=C.lire(k,s,{x:{}});if(!q)return '';const c={};for(const l in q.c)c[l]=C.sage(C.canaux[k][l][2],q.c[l]);const r=C.ecrire(k,'x',c,{x:{}});return r==='x'?'':r}
 C.seul=seul
 C.ranger=p=>{
  const T9=p.teints&&typeof p.teints==='object'?p.teints:{},N={};for(const k of ['armure','cape','cimier','lame']){N[k]={};for(const [b,id] of Object.entries(T9[k]&&typeof T9[k]==='object'?T9[k]:{})){const r=p.owned[k].includes(b)&&C.relire(k,id);if(r&&souche12(r)===b&&r!==b)N[k][b]=r}
   const w=p.worn[k];if(typeof w==='string'&&w.includes('~')){const r=C.relire(k,w);if(r&&p.owned[k].includes(souche12(r))){p.worn[k]=r;if(r!==souche12(r))N[k][souche12(r)]=r}else p.worn[k]=p.owned[k].includes(souche12(w))?souche12(w):starter[k]}}
  p.teints=N;p.harnais=seul('harnais',p.harnais);p.collier=seul('collier',p.collier);p.flacons=[...new Set((Array.isArray(p.flacons)?p.flacons:[]).filter(c=>Number.isInteger(c)&&c>=0&&c<=0xffffff))].slice(-160)}
 C.bete=()=>typeof sheet==='object'&&sheet?.tab==='teinture'&&C.page?.lot==='collier'
 C.mien=(k,id)=>C.canaux[k]&&typeof id==='string'&&!id.includes('~')&&purse.teints?.[k]?.[id]||id
 C.fils=(k,s)=>{const q=s?C.lire(k,s,{x:{}}):null,o={};if(q)for(const l in q.c)o[C.canaux[k][l][1]]=q.c[l];return o}
 C.proche=(k,id)=>{
  const L=rayonDe(k);if(!L||typeof id!=='string'||!id.includes('~'))return id;const o=L[id];if(!o)return starter[k];const base=o.base;if(o.coupe)return base
  const P={armure:[['metal',1],['trim',.45]],cape:[['main',1],['second',.55],['hem',.25]],cimier:[['main',1],['second',.6]],lame:[['edge',1],['core',.8]]}[k];let mieux=base,d=1e9
  for(const [b,q] of Object.entries(L)){if(q.coupe||k==='cimier'&&(q.kind!==o.kind||q.gift&&!purse.owned.cimier.includes(b)))continue;let e=(q.motif||'')===(o.motif||'')?0:k==='cape'?70:14;for(const [c,w] of P)e+=w*C.ecart(q[c]??q.main,o[c]??o.main);if(b===base)e-=6;if(e<d){d=e;mieux=b}}
  return mieux}
 C.montre=look=>{let o=look;for(const k of ['armure','cape','cimier','lame'])if(typeof look[k]==='string'&&look[k].includes('~')){if(o===look)o={...look};o[k]=C.proche(k,look[k])}return o}
 C.connue=(c,m=null)=>{const meme=f=>f===c||!!m&&C.sage(m,f)===c;if(purse.flacons?.some(meme))return true;for(const k of ['armure','cape','cimier','lame'])for(const id of purse.owned[k]||[]){const o=rayonDe(k)?.[id];if(o)for(const l in C.canaux[k]){const f=o[C.canaux[k][l][1]];if(f!==undefined&&meme(f))return true}}return false}
 C.neuves=(k,id)=>{const q=k==='harnais'||k==='collier'?C.lire(k,id||'x',{x:{}}):C.lire(k,id);return q?Object.entries(q.c).filter(([l,c])=>l!=='f'&&!C.connue(c,C.canaux[k][l][2])).map(([,c])=>c):[]}
 C.metaux=[['Acier poli',0xb9c6da,0x4c5d82,'p'],['Acier bleui',0x44609c,0xd0a24a,'p'],['Acier bruni',0x6b5648,0x2e2522,'s'],['Étain',0x8f98a6,0x565e6c,'s'],['Argent',0xdbe4f0,0x7f8fb0,'p'],['Bronze',0xb8762e,0x6a3f1a,'p'],['Laiton',0xd6a844,0x7a5420,'s'],['Cuivre',0xc9713c,0x7a3a1e,'p'],['Or',0xeab53e,0xa5641c,'p'],['Or rose',0xe2a384,0x9a5446,'p'],['Or pâle',0xe8d39a,0x9a7a3a,'s'],['Noir de forge',0x2f323f,0xb98a3c,'p'],['Fer de nuit',0x2c3658,0x8fa4d0,'s'],['Vert-de-gris',0x64a690,0xa86a34,'s'],['Sanguine',0x8c3a2a,0x3a1a16,'s'],['Blanc émaillé',0xe9e4d8,0xd9a441,'e'],['Émail bleu',0x2c4fa6,0xe0b04c,'e'],['Émail rouge',0xa52a2a,0xe0b04c,'e'],['Émail vert',0x2a6e50,0xe0b04c,'e'],['Émail violet',0x5c3a86,0xd8cfe6,'e'],['Émail noir',0x25242e,0xd9a441,'e']]
 C.saisons=[['Printemps',[0xf0a8b8,0xf0d164,0xa9cf6a,0x7fc4b0,0x9cc7ea,0xb9a0dc,0xf0e6d2,0x7d9c5a]],['Été',[0xd8372e,0xe09629,0xf0d039,0x2f9a56,0x1f9aa8,0x2a62c8,0xf0eade,0xe0608a]],['Automne',[0xa8401e,0xd07a24,0xc9a23a,0x6d7a2e,0x7a2436,0x5c3a2a,0x3f5148,0xdcc7a0]],['Hiver',[0x1a2a5c,0x4f7fb0,0xbfd8e8,0xeef0f0,0x1f4a3a,0x9a1e2e,0x5a5f76,0x4a2f6a]]]
 C.cuirs=[['Cuir fauve',0xa8683a],['Cuir roux',0x8a4526],['Cuir de Cordoue',0x6a2026],['Écorce',0x5a3a28],['Cuir noir',0x2a2224],['Cuir gris',0x6c6460],['Cuir blanc',0xc4b8a2],['Cuir vert',0x34503a],['Cuir bleu',0x2c3c5c]]
 return C
})()
//@@ tenue.js
'use strict'
const wares={
 armure:{label:'Armure',items:{
  acier:{name:'Acier des recrues',price:0,metal:steel,trim:0xe2a23a,cuir:0x7a4727},
  bronze:{name:'Bronze martelé',price:60,metal:0xb8662e,trim:0xf3cf7c,cuir:0x4a2919,motif:1},
  argent:{name:'Argent cannelé',price:110,metal:0xd9e4f2,trim:0x3c62c8,cuir:0x2c3560,motif:2},
  jade:{name:'Écailles des marais',price:140,metal:0x3f9c82,trim:0xe0aa4c,cuir:0x5f4a26,motif:3},
  ebene:{name:'Damas de veille',price:180,metal:0x4a5270,trim:0xd3dcf0,cuir:0x2f2a40,motif:5},
  rose:{name:'Cuivre rose gravé',price:180,metal:0xdc8c80,trim:0xf8e6c4,cuir:0x7c3a46,motif:4},
  or:{name:'Or des vainqueurs',price:320,metal:0xf2b83c,trim:0xf7efdc,cuir:0x8c2226,motif:4},
  email:{name:'Émail de minuit',price:220,metal:0x2a48a8,trim:0xe2a93f,cuir:0xc79a68},
  neige:{name:'Ivoire et or',price:260,metal:0xf6efe0,trim:0xe0a93c,cuir:0x7a4526,motif:2},
  dragon:{name:'Écailles de dragon',price:340,metal:0xb0302c,trim:0x2c2432,cuir:0x2b2126,motif:3},
  gladiateur:{name:'Harnais du gladiateur',price:260,metal:0xcf9440,trim:0x7a4422,coupe:'gladiateur'},
  viking:{name:'Cuir et fourrure du Nord',court:'Fourrure du Nord',price:280,metal:0x9fb0c2,trim:0x4f4440,coupe:'viking'},
  croise:{name:'Tabard du croisé',price:300,metal:0xcdd8e4,trim:0x70809c,coupe:'croise'},
  noir:{name:'Plates du chevalier noir',court:'Chevalier noir',price:340,metal:0x47506a,trim:0x1f2331,cuir:0x35262e,coupe:'noir'},
  samourai:{name:'Lames du levant',price:360,metal:0x2a2f45,trim:0x7d1b1b,cuir:0x3b2b33,coupe:'samourai',note:'Laque rouge et noire, lacée à tes couleurs. Aucun avantage.'},
  general:{name:'Écailles du général',price:380,metal:0x8296ad,trim:0x7a2a1f,coupe:'general',note:'Deux fauves d\u2019or te tiennent les épaules. Aucun avantage.'}}},
 heaume:{label:'Heaume',items:heads},
 ecu:{label:'Écu',items:shields},
 cape:{label:'Couleurs',items:{
  azur:{name:'Azur',price:0,main:blue,hem:gold},
  pourpre:{name:'Pourpre',price:40,main:0x7a2a8c,hem:gold},
  foret:{name:'Vert des bois',price:40,main:0x1f7a48,hem:0xf4e2b0},
  aurore:{name:'Aurore, mi-parti',price:80,main:0xe2572f,second:0xf4b63a,hem:0xfff0c8,motif:'parti'},
  tournoi:{name:'Raies de tournoi',price:90,main:0xf3e6c8,second:0xb82a2a,hem:gold,motif:'raies'},
  echiquier:{name:'Échiquier',price:120,main:0x20253a,second:0xf0ead8,hem:gold,motif:'damier'},
  givre:{name:'Chevron de givre',price:120,main:0x9fdcf0,second:0x2a6fb0,hem:0xffffff,motif:'pointe'},
  nuit:{name:'Nuit semée',price:160,main:0x141a3c,second:0xffe08a,hem:0xc9d3ff,motif:'semis'},
  hermine:{name:'Hermine',price:200,main:0xf7f2e8,second:0x2a2430,hem:0xc52323,motif:'semis'},
  levant:{name:'Soleil levant',price:200,main:0xc93a2b,second:0xffb43a,hem:0xffe9b0,motif:'rayons'},
  losange:{name:'Losanges de fête',price:150,main:0x2f8f6a,second:0xf6c244,hem:0xf6ead0,motif:'losange'}}},
 cimier:{label:'Cimier',items:{
  panache:{name:'Panache d\u2019azur',price:0,kind:'panache',main:0x285ce1,second:blue},
  blanc:{name:'Panache blanc',price:50,kind:'panache',main:0xfffaf0,second:0xd8e2f0},
  eventail:{name:'Éventail',price:90,kind:'eventail',main:0x2f9d78,second:0xf2d27a},
  cornes:{name:'Cornes d\u2019auroch',price:120,kind:'cornes',main:0xf3e3c2,second:0x6d4a34},
  ailes:{name:'Ailes de héraut',price:160,kind:'ailes',main:0xffffff,second:0xf0c85a},
  flamme:{name:'Flamme',price:190,kind:'flamme',main:0xff7a1f,second:0xffd34a},
  couronne:{name:'Couronne',price:260,kind:'couronne',main:0xffc84a,second:0xc52323},
  dragon:{name:'Dragon du tournoi',gift:'Se gagne au Tournoi des Huit Heaumes',kind:'dragon',main:0x2f9d78,second:0xe2572f},
  dore:{name:'Panache d\u2019or',gift:'Réunis les douze plumes d\u2019or de la ville',kind:'panache',main:0xffc83c,second:0xfff0b0,glow:.3}}},
 lame:{label:'Lame',items:{
  claire:{name:'Lame claire',price:0,edge:0xeef8ff,core:0xa9c2de},
  braise:{name:'Braise',price:90,edge:0xff9a4e,core:0x5a4448},
  mer:{name:'Verre de mer',price:90,edge:0xa6f7e6,core:0x2fa39c},
  obsidienne:{name:'Obsidienne',price:150,edge:0xb089ff,core:0x2a2240},
  rosee:{name:'Rosée d\u2019aube',price:120,edge:0xffe4ee,core:0xf09cbc}}},
 arme:{label:'Arme de départ',items:{
  sword:{name:'Épée',price:0},
  spear:{name:'Lance',price:120,note:'De loin la plus longue · dégâts 9 au lieu de 10'},
  axe:{name:'Hache',price:160,note:'Dégâts 13 · plus courte et plus lente que l\u2019épée'},
  hammer:{name:'Marteau',price:200,note:'Dégâts 16 · le plus court et le plus lent'}}},
 compagnon:{label:'Compagnon',items:{
  seul:{name:'Sans compagnon',price:0},
  chien:{name:'Biscuit, le chien',price:120},
  chat:{name:'Réglisse, le chat',price:120},
  renard:{name:'Cannelle, la renarde',price:180},
  hibou:{name:'Minerve, la chouette',price:200},
  dragonnet:{name:'Braisou, dragon de braise',price:360,note:'La braise luit entre ses écailles. Il souffle des anneaux de fumée.'},
  givre:{name:'Grésil, dragon de givre',price:480,note:'Crinière de neige, cornes de glace. Il plane longtemps et sème des flocons.'},
  orage:{name:'Grondin, dragon d\u2019orage',price:620,note:'Des nuages sur la nuque, l\u2019éclair dans les cornes. Le plus vif de tous.'},
  foret:{name:'Mousseron, dragon des bois',price:420,note:'Écorce, mousse et champignons. Des feuilles tombent là où il passe.'},
  cristal:{name:'Géode, dragon de cristal',price:760,note:'Des ailes en vitrail et des gemmes plein le dos. Il tinte quand il parle.'},
  lanterne:{name:'Lampion, dragon de fête',price:900,note:'Laque rouge et or, un lampion à la queue. Son souffle est un feu d\u2019artifice.'},
  ombre:{name:'Minuit, dragon d\u2019ombre',price:1200,note:'La lune entre les cornes, la nuit étoilée dans les ailes. Il vole sans un bruit.'},
  corail:{name:'Récif, dragon de corail',price:540,note:'Branchies de corail, nageoires et bulles. Il nage dans l\u2019air comme dans l\u2019eau.'}}},
 monture:{label:'Monture',items:steeds},
 parure:{label:'Parures',items:{
  collier:{name:'Collier à médaillon',price:0,note:'Aux couleurs de ta cape.'},
  echarpe:{name:'Écharpe de laine',price:60,note:'Deux tours et un n\u0153ud, aux couleurs de ta cape. Elle vole derrière lui.'},
  selle:{name:'Selle de poche',price:110,note:'Couverture roulée, étriers et fanion. Personne n\u2019est assez petit pour y monter.'},
  casque:{name:'Heaume miniature',price:160,note:'Forgé à sa taille, avec un plumet. Les cornes passent, on a vérifié.'}}}
}
for(const [k,v] of [['armure',{name:'Tonneau de Baudouin',price:0,metal:0x6f7d93,trim:0x3d4656,cuir:0xb3875a,coupe:'tonnelier'}],['heaume',{name:'Tonnelet à anses',price:0}],['ecu',{name:'Fond de tonneau',price:0}],['cape',{name:'Toile de Baudouin',price:0,main:0xc0332b,second:0xf3e6c8,hem:gold}],['cimier',{name:'Bouchon et plumes de mouette',price:0,kind:'panache',main:0xfffaf0,second:0xd8b083}]])Object.defineProperty(wares[k].items,'tonnelier',{enumerable:false,value:v})
cuve12.tendre(wares)
const kinds=Object.keys(wares),starter={armure:'acier',heaume:'rond',ecu:'rond',cape:'azur',cimier:'panache',lame:'claire',arme:'sword',compagnon:'seul',monture:'pied',parure:'collier'}
const firstNames=['Aldric','Aubin','Béatrix','Blanche','Clotaire','Diane','Eudes','Flore','Garin','Guilhem','Hermine','Isaure','Joran','Lancelin','Mahaut','Maïa','Nolwenn','Odilon','Oriane','Perrin','Quentin','Renaud','Roxane','Sibylle','Tancrède','Thibault','Ursule','Vaillant','Ysé','Zélie','Moïra','Gautier']
const epithets=['Pied-Léger','Grand-C\u0153ur','Sans-Peur','C\u0153ur-Franc','du Vieux-Pont','des Marais','Brise-Écu','Main-Légère','l\u2019Espiègle','du Matin','Trois-Plumes','Tête-Dure','du Grand-Pré','Belle-Garde','Pas-de-Loup','des Collines','Tient-Bon','Rit-au-Vent','du Clocher','Poing-de-Miel','des Sables','\u0152il-Clair','l\u2019Audace','Vif-Argent','de la Source','Porte-Soleil','du Levant','Sans-Terre','Longue-Lame','Clair-Matin','des Brumes','Cent-Tours']
const purse={},suitesBourse=[]
function ouvrirBourse(s){
 for(const k in purse)delete purse[k];Object.assign(purse,{coins:0,owned:{},worn:{...starter},name:[0,0],wins:0,duels:0,...s&&typeof s==='object'?s:{}});purse.owned={...purse.owned}
 purse.coins=Math.max(0,Math.floor(+purse.coins||0));purse.worn={...starter,...purse.worn}
 for(const k of kinds){
  purse.owned[k]=[...new Set([starter[k],...(Array.isArray(purse.owned[k])?purse.owned[k]:[])])].filter(id=>wares[k].items[id]&&souche12(id)===id)
  if(!purse.owned[k].includes(souche12(purse.worn[k])))purse.worn[k]=starter[k]
 }
 cuve12.ranger(purse)
 if(!s)purse.name=[Math.floor(Math.random()*32),Math.floor(Math.random()*32)]
 purse.name=[0,1].map(i=>clamp(Math.floor(+purse.name[i]||0),0,31));for(const f of suitesBourse)f()
}
ouvrirBourse(keep.get('bourse',null))
const savePurse=()=>keep.set('bourse',purse)
const knightName=n=>firstNames[n[0]]+' '+epithets[n[1]]

const paler=(c,k=.24)=>new T.Color(c).lerp(new T.Color(0xffffff),k).getHex()
function dress(p,look){
 const id=k=>wares[k].items[look[k]]?look[k]:starter[k],item=k=>wares[k].items[id(k)]
 const arm=item('armure'),cape=item('cape'),crest=item('cimier'),blade=item('lame'),head=id('heaume'),ecu=id('ecu'),emblem=blasons[look.blason]||blasons.croix
 const glow=crest.glow||(crest.kind==='flamme'?.6:0)
 dyeSuit(p,{metal:[arm.metal,arm.fini?{s:.56,e:1.5}[arm.fini]:arm.teint?1.05:1],trim:[arm.trim,arm.teint?1.05:1],motif:arm.motif,cloth:arm.cloth??cape.main,lining:arm.lining??cape.second??paler(cape.main),leather:arm.cuir!==undefined?[arm.cuir,.14]:suitRoles.leather,plumeA:[crest.main,-glow],plumeB:[crest.second,-glow],edge:[blade.edge,1],core:[blade.core,1]})
 outfit(p,head,ecu,crest.kind,emblem,look.blason)
 p.cape.dye(cape.main,cape.second??cape.main,cape.hem,cape.motif,cape.bord||(typeof bordures==='object'?bordures[id('cape')]:null),cape.doublure);p.cape.emblem(emblem.art,emblem.color);p.look={...look};tremper(p,souche12(id('lame')));graver(p,emblem.art)
}
function outfit(p,head,ecu,kind,emblem,name){
 don(p,'heaume',p.head,'heaume-'+head,()=>forgeHead(head));p.plume.position.y=.51+crestSeat[head]
 don(p,'cimier',p.plume,'cimier-'+kind,()=>forgeCrest(kind))
 const armoried=ecu==='ecu'||ecu==='targe';armorial12.teindre(p,emblem.art);don(p,'ecu',p.shield,'ecu-'+ecu+(armoried?'-'+name:''),()=>forgeShield(ecu,armoried&&emblem.art))
}
function undress(p){
 if(!p.look)return
 dyeSuit(p,{...birth[p.team],motif:0,edge:[0xe6f6ff,1],core:[0xbad8f5,1]});outfit(p,'rond','rond',p.team===blue?'panache':'eventail',blasons.croix,'croix')
 p.cape.dye(p.team,p.team,gold);p.cape.emblem(blasons.croix.art,blasons.croix.color);p.look=null;tremper(p);graver(p,blasons.croix.art)
}
const myLook=()=>({...purse.worn,blason:book.worn,harnais:purse.harnais,collier:purse.collier})
const redress=()=>dress(a,myLook())

const canBuy=(k,id)=>!purse.owned[k].includes(id)&&!wares[k].items[id].gift&&purse.coins>=wares[k].items[id].price
function buy(k,id){
 if(!wares[k]?.items[id]||!canBuy(k,id))return false
 purse.coins-=wares[k].items[id].price;purse.owned[k].push(id);purse.worn[k]=id;savePurse();return true
}
function put(k,id){
 if(k==='blason'){if(!book.won.includes(id)&&armorial12.sien(id)<0)return false;book.worn=id;keep.set('blasons',book);return true}
 if(!purse.owned[k]?.includes(souche12(id)))return false
 purse.worn[k]=cuve12.mien(k,id);savePurse();return true
}
let paid=false,lastGain=null,bonus=()=>[]
function payday(e){
 if(paid||!bot)return null
 paid=true
 const long=typeof souffle==='object'&&souffle.on?skill<1?1.7:2:1,rate=(skill<.5?.5:1)*long,lines=[[e.win?'Victoire':e.draw?'Égalité':'Vaillance',e.win?40:e.draw?20:12]]
 if(e.win&&a.hp>=10)lines.push(['Vie restante',Math.floor(a.hp/10)*2])
 if(deeds.size)lines.push(['Gestes',deeds.size*3])
 for(const l of lines)l[1]=Math.round(l[1]*rate)
 lines.push(...bonus(e))
 const total=lines.reduce((s,l)=>s+l[1],0)
 purse.coins+=total;purse.duels++;if(e.win)purse.wins++;savePurse()
 return lastGain={total,lines}
}
const coinSound=()=>typeof sonMenu==='function'&&sonMenu('achat')
listeners.push((name,e)=>{
 if(name==='round'){
  paid=false
  if(a.gear&&a.outfit==='armure')equip(a,purse.worn.arme)
 }else if(name==='end'){
  const gain=payday(e),box=$('#gain')
  if(gain&&box){box.textContent='+'+gain.total+' pièces\n'+gain.lines.map(([l,n])=>l+' '+n).join(' · ');coinSound()}
  else if(box)box.textContent=''
 }
})

const digits='23456789ABCDEFGHJKLMNPQRSTUVWXYZ'
const oldFields=[['prenom',32],['surnom',32],['armure',16],['cape',16],['cimier',16],['lame',8],['blason',8],['wins',1024]]
const fields12=[...oldFields,['heaume',8],['ecu',8],['compagnon',16],['monture',8]],fields=[...oldFields,['heaume',16],['ecu',16],['compagnon',16],['monture',8]],large=8,worn=['armure','cape','cimier','lame','blason','heaume','ecu','compagnon','monture']
const ids=k=>k==='blason'?Object.keys(blasons):Object.keys(wares[k].items)
function encodeKnight(k){
 k={...k,look:cuve12.montre(armorial12.montre(k.look))};let n=0
 for(const [f,size] of fields)n=n*size+(f==='prenom'?k.name[0]:f==='surnom'?k.name[1]:f==='wins'?clamp(k.wins,0,1023):max(0,ids(f).indexOf(k.look[f])))
 let s='';for(let i=0;i<11;i++){s=digits[n%32+(i===10?large:0)]+s;n=Math.floor(n/32)}
 const f=armorial12.code(k.look.blason,k.visage&&typeof codeVisage==='function'?codeVisage(k.visage):'');return s.slice(0,4)+'-'+s.slice(4,8)+'-'+s.slice(8)+checkDigit(s)+(f?'-'+f:'')
}
const checkDigit=s=>digits[[...s].reduce((c,x,i)=>(c*7+digits.indexOf(x)*(i+3)+5)%32,11)]
function decodeKnight(code){
 const tout=String(code).toUpperCase().replace(/[^0-9A-Z]/g,''),s=tout.length>12?tout.slice(0,12):tout,old=s.length===9,body=s.slice(0,-1);let suite=tout.slice(12),f=suite?lireVisage(suite):null,figure=null;if(suite&&!f){figure=armorial12.lireCode(suite.slice(0,4));if(!figure)return null;suite=suite.slice(4);if(suite&&!(f=lireVisage(suite)))return null}
 if(!old&&s.length!==12||[...s].some(c=>!digits.includes(c))||checkDigit(body)!==s.at(-1))return null
 const neuf=!old&&digits.indexOf(body[0])>=large;let n=[...body].reduce((v,c,i)=>v*32+digits.indexOf(c)-(neuf&&!i?large:0),0)
 const out={};for(const [f,size] of [...(old?oldFields:neuf?fields:fields12)].reverse()){out[f]=n%size;n=Math.floor(n/size)}
 if(n)return null
 const {parure,...look}=starter
 for(const f of worn)if(f in out){const id=ids(f)[out[f]];if(!id)return null;look[f]=id}
 if(figure)look.blason=figure
 return {name:[out.prenom,out.surnom],look,wins:out.wins,...f?{visage:f}:{}}
}
const myKnight=()=>({name:purse.name,look:myLook(),wins:purse.wins,...typeof visage==='object'?{visage}:{}})
redress()
if($('#emblem'))$('#emblem').addEventListener?.('change',redress)
//@@ decor.js
'use strict'
const gateAngle=gateIndex*tau/40,gC=cos(gateAngle),gS=sin(gateAngle)
const toWorld=(x,z)=>({x:x*gC+z*gS,z:-x*gS+z*gC}),toTown=(X,Z)=>({x:X*gC-Z*gS,z:X*gS+Z*gC})
const square={x:0,z:67,r:16.4},town=group(land);town.rotation.y=gateAngle;town.visible=false
const quayLevel=-1.6,seaLevel=-2.5,pente8={x:20.72,y:s=>s>0?-.14:-.30},
 glide=(a,b,x)=>ease((x-a)/(b-a))
let marches9=null
const ground=(x,z)=>x>17?quayLevel*glide(18,29.2,x):x<-90&&marches9?marches9(x,z):0
const mid=z=>z>35.5&&z<49.5?1.5*sin(PI*(z-35.5)/14)**2:0,slant=z=>(mid(z+.05)-mid(z-.05))/.1
const solids=[],shops=[],doors=[],pools=[],fires=[],works=[]
const meuble=(x,z,w,d,ry,tall=false)=>solids.push({x,z,w:w/2,d:d/2,c:cos(ry),s:sin(ry),tall})
const longeHaie=(x0,z0,x1,z1,e=.8)=>meuble((x0+x1)/2,(z0+z1)/2,hypot(x1-x0,z1-z0),e,atan2(z0-z1,x1-x0))
let quarter='sol'
works.push=function(fn){const q=quarter;return Array.prototype.push.call(this,()=>{const n=town.children.length;fn();for(const o of town.children.slice(n))o.userData.q??=q})}
const troncDe=s=>(s<.76?1.02:s<1.1?.82:.42)*s
const wall=(x,z,w,d,tall=true)=>solids.push({x,z,w:w/2,d:d/2,tall}),post=(x,z,r,tall=false,view)=>solids.push({x,z,r,tall,view})
const chantier=(fn,options={},sec=/quai|mer|large|front|allee/.test(quarter))=>works.push(()=>{const M=new Mason(),from=lamps.length;M.sec=sec;M.dehors=true;fn(M);M.build(town,options);for(const l of lamps.slice(from))pools.push([l[0],l[2],l[1]-ground(l[0],l[2])])})
const gravel=0xd9bd94,cobble=0xd8bf9c,moss=0x86a04e

Object.assign(craft,{
 lampPost(M,x,z,h=2.75){
  const y=ground(x,z);M.at(x,y,z,0,()=>{
   M.lathe(0,0,0,[[.22,0],[.22,.1],[.15,.16],[.12,.3],[.16,.36],[.075,.46],[.05,.6],[.045,h-.5],[.075,h-.46],[.06,h-.38],[.045,h-.3],[.05,h-.21]],iron,0,8)
   for(const f of [-1,1]){M.box(f*.13,h-.52,0,.26,.03,.03,iron);M.menu().ball(f*.27,h-.52,0,.036,.036,.036,brass,0,6)}
   craft.lampBody(M,0,h,0,1.2)
  });post(x,z,.24)
 },
 barrel(M,x,z,s=1,y=ground(x,z)){M.at(x,y,z,x*3,()=>{const F=M.dehors?M.menu():M,n=14,P=[[.27,0],[.34,.2],[.36,.43],[.34,.66],[.28,.86]];for(let i=0;i<n;i++)M.lathe(0,0,0,P,[0xa8703f,0x99613a,0xb67d4a,0xa0693b][(i*7+(i>6?1:0)+Math.abs(Math.round(x*3)))&3],3,1,{from:tau*(i+.025)/n,arc:tau*.95/n});F.lathe(0,0,0,[[.262,.02],[.35,.43],[.272,.85]],0x3d2616,0,n);M.disc(0,.835,0,.272,0x8f5a34,11,n)
  for(const k of [.12,.3,.58,.74]){const b=.36-.42*(k-.43)**2,q=k<.43?.006:-.006;F.lathe(0,k,0,[[b-q-.008,-.032],[b-q+.012,-.03],[b+q+.012,.03],[b+q-.008,.032]],iron,0,n)}},{s})},
 crate(M,x,z,s=.62,y=ground(x,z),turn=x*3){M.at(x,y,z,turn,()=>{M.box(0,s/2,0,s*.94,s*.94,s*.94,0xb98350,11,{fade:.7});for(const a of [-1,1])for(const b of [-1,1]){M.box(a*s*.46,s/2,b*s*.46,s*.12,s,s*.12,0x8a5632,3);M.box(0,s*(.5+a*.44),b*s*.48,s*.8,s*.13,s*.07,0x8a5632,3);M.box(b*s*.48,s*(.5+a*.44),0,s*.07,s*.13,s*.8,0x8a5632,3)}M.box(0,s/2,-s*.485,s*.1,s*.96,s*.05,0x8a5632,3,{rz:.78})})},
 sack(M,x,z,c=0xd9bf8e,s=1,y=ground(x,z)){M.at(x,y,z,x*5,()=>{M.lathe(0,0,0,[[.18,0],[.25,.08],[.26,.25],[.2,.42],[.09,.5],[.07,.54],[.14,.63]],c,9,10,{sx:1.1});M.lathe(0,.52,0,[[.08,-.02],[.1,0],[.08,.02]],0x8a5a34,0,8)},{s})},
 pot(M,x,z,r,s=1,y=ground(x,z),clay=0xb9603c){
  M.at(x,y,z,0,()=>{M.lathe(0,0,0,[[.17,0],[.23,.24],[.27,.34],[.29,.4],[.24,.41]],clay,0,12);M.disc(0,.385,0,.24,0x4a3324,12,10)
   if(layered){const c=pick(palette.fleur,floor(r(6)));for(let i=0;i<9;i++){r();r();r()}futaie.touffe(M,0,.55,0,.30,{graine:floor(abs(x*41+z*23)),fleurs:[c,c,0xffffff],n:8,nf:6});return}
   for(let i=0;i<5;i++){const a=i*1.26;M.ball(sin(a)*.13,.52+.05*(i%2),cos(a)*.13,.17,.17,.17,i%2?0x5f8f3f:0x7dab49,6,8,{bump:.12,sway:.012})}
   const c=pick(palette.fleur,floor(r(6)));for(let i=0;i<9;i++){const a=r(tau),q=.26*sqrt(r());M.ball(sin(a)*q,.56+.15*sqrt(1-q*q*11)+r(.03),cos(a)*q,.05,.05,.05,i%3?c:0xffffff,0,5,{sway:.015})}},{s})
 },
 bench(M,x,z,turn){M.at(x,ground(x,z),z,turn,()=>{for(const s of [-1,1]){M.box(s*.68,.22,0,.12,.44,.44,limestone,2,{fade:.7});M.box(s*.68,.62,.2,.09,.5,.08,iron,0,{rx:.12})}for(const k of [-.13,.05])M.box(0,.47,k,1.72,.06,.16,0xa9713f,3);for(const k of [.64,.82])M.box(0,k,.22,1.72,.13,.05,0xa9713f,3,{rx:.12});const p=M.point(0,0,.04);meuble(p.x,p.z,1.76,.54,atan2(M.m[2],M.m[0]))})},
 tree(M,x,z,s,r,leaf=0x6f9a45,bloom=null,solid=true){
  M.at(x,ground(x,z),z,x*2.1,()=>{
   M.lathe(0,0,0,[[.34,0],[.24,.16],[.17,.5],[.15,1.1],[.17,1.6],[.13,2]],0x7a5236,3,9,{fade:.6})
   for(let i=0;i<3;i++){const a=i*2.1+.4;M.lathe(.02*sin(a),1.45,.02*cos(a),[[.1,0],[.07,.55],[.03,1.1]],0x7a5236,3,6,{rx:.62*cos(a),rz:-.62*sin(a)})}
   const parts=[[0,2.75,0,1.12],[.78,2.42,.2,.82],[-.72,2.5,-.32,.86],[.1,2.4,-.82,.78],[-.2,2.42,.8,.8],[.05,3.5,.05,.78],[.52,3.12,-.4,.62],[-.5,3.15,.35,.62]]
   for(const [X,Y,Z,q] of parts)M.ball(X,Y,Z,q,q*.84,q,mixColor(leaf,Y>3?0xc3d86a:0x35592e,Y>3?.32:.12),6,11,{bump:.1,shade:.38,sway:.03})
   if(bloom)for(let i=0;i<46;i++){const p=parts[i%parts.length],a=r(tau),b=r(.2,2),q=p[3]*.95;M.ball(p[0]+q*sin(b)*sin(a),p[1]+q*.86*cos(b),p[2]+q*sin(b)*cos(a),.075,.06,.075,bloom,0,5,{sway:.03})}
  },{s});if(solid)post(x,z,troncDe(s),true,1.0*s)
 },
 hedge(M,x0,z0,x1,z1,h=.8,r){const n=Math.ceil(hypot(x1-x0,z1-z0)/.62);for(let i=0;i<=n;i++){const u=i/n,x=mix(x0,x1,u),z=mix(z0,z1,u);M.ball(x,ground(x,z)+h*.46,z,.48,h*.56,.46,i%2?0x5f8a3e:0x6d9a48,6,8,{bump:.08,shade:.45})}},
 banner(M,x,y,w,h,c,motif=null,sway=.03){
  const n=5;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,s=v=>[0,.25,.5,.75,1,1.2][Math.round(v*n)]*sway;M.sheet([[x+w/2,y-h*b,0,s(b),1-.1*b],[x-w/2,y-h*b,0,s(b),1-.1*b],[x-w/2,y-h*a,0,s(a),1-.1*a],[x+w/2,y-h*a,0,s(a),1-.1*a]],c,9)}
  M.sheet([[x+w/2,y-h,0,sway],[x,y-h-w*.42,0,sway*1.4],[x-w/2,y-h,0,sway]].reverse(),c,9);M.cyl(x,y+.02,0,.035,.035,w+.2,oak,3,6,{rz:PI/2});for(const f of [-1,1])M.ball(x+f*(w/2+.12),y+.02,0,.055,.055,.055,brass,0,6)
  if(motif)M.at(x,y-h*.48,-.004,0,()=>motif(M))
 },
 sun(M,s,c=gold){M.sheet([...Array(9)].map((_,i)=>{const a=-PI/2+PI*i/8;return [-sin(a)*s*.36,cos(a)*s*.36-s*.1,-.012,.02]}),c,0,{single:true});for(let i=-2;i<=2;i++){const a=i*.56,p=(r,x)=>[-(r*sin(a)+x*cos(a)),r*cos(a)-x*sin(a)-s*.1,-.012,.02];M.sheet([p(s*.48,-s*.06),p(s*.48,s*.06),p(s*.76,s*.12),p(s*.76,-s*.12)],c,0,{single:true})}},
 bunting(M,a,b,sag,r,colors=[0xc52323,0xffc84a,0x1f4d9c,0xf6ead0,0x2f8f6a]){
  const L=hypot(b[0]-a[0],b[2]-a[2]),n=max(6,Math.round(L/.5)),at=u=>[mix(a[0],b[0],u),mix(a[1],b[1],u)-sin(PI*u)*sag,mix(a[2],b[2],u)],dx=(b[0]-a[0])/L,dz=(b[2]-a[2])/L
  for(let i=0;i<n;i++){const p=at(i/n),q=at((i+1)/n),m=at((i+.5)/n);M.box(m[0],m[1],m[2],.018,.018,hypot(q[0]-p[0],q[1]-p[1],q[2]-p[2])+.01,oak,0,{ry:atan2(q[0]-p[0],q[2]-p[2]),rx:-atan2(q[1]-p[1],hypot(q[0]-p[0],q[2]-p[2]))});const c=colors[(i+floor(r(9)))%colors.length];M.sheet([[m[0]-dx*.17,m[1],m[2]-dz*.17,.0],[m[0]+dx*.17,m[1],m[2]+dz*.17,.0],[m[0],m[1]-.42,m[2],.055]],c,9)}
 },
 laundry(M,a,b,r){const L=hypot(b[0]-a[0],b[2]-a[2]),dx=(b[0]-a[0])/L,dz=(b[2]-a[2])/L;M.box((a[0]+b[0])/2,a[1],(a[2]+b[2])/2,L,.016,.016,0x6a5a4a,0,{ry:-atan2(dz,dx)});for(let u=.5;u<L-.6;u+=r(.55,.85)){const w=r(.3,.46),h=r(.4,.72),x=a[0]+dx*u,z=a[2]+dz*u,c=pick([0xffffff,0xf4e6c8,0x9fc4dd,0xe8a08a,0xf0d27a],floor(r(5)));M.sheet([[x,a[1],z,0],[x+dx*w,a[1],z+dz*w,0],[x+dx*w,a[1]-h,z+dz*w,.05,.88],[x,a[1]-h,z,.05,.88]],c,9)}},
 basket(M,x,y,z,r,fill){M.lathe(x,y,z,[[.17,0],[.24,.15],[.25,.17],[.21,.16]],0xb98a4c,9,10);fill&&fill(x,y+.13,z)},
 board(M,x,z,turn,w=2.2,h=1.35,roof=0xb5482f){M.at(x,ground(x,z),z,turn,()=>{const bois=0x85552f,clair=0xc8975c,X=w/2+.03,n=Math.round(w/.31)
  for(const s of [-1,1]){M.lathe(s*X,0,0,[[.17,-.08],[.185,.02],[.170,.090],[.130,.125],[0,.125]],0xb7afa4,0,16);M.cyl(s*X,1.19,0,.100,.088,2.20,bois,3,14);M.ball(s*X,2.29,0,.108,.090,.108,clair,3,12)}
  for(let i=0;i<n;i++)craft.planche(M,mix(-w/2,w/2,(i+.5)/n),1.5,0,w/n-.010,h,.10,i%2?clair:mixColor(clair,bois,.22),3,{r:.022,b:.014})
  M.box(0,1.5,0,w,h,.05,mixColor(bois,0x2a1810,.45),3,{skip:'lrtu'});for(const s of [-1,1])craft.planche(M,0,1.5+s*h/2,0,w+.10,.135,.185,bois,3,{r:.055,b:.026,k:3,dessous:true})
  M.at(0,2.34,0,0,()=>{for(const s of [-1,1])M.at(0,.045,s*.235,0,()=>craft.planche(M,0,0,0,w+.70,.075,.58,roof,11,{r:.085,b:.030,k:4,dessous:true}),{rx:s*.56});M.cyl(0,.215,0,.058,.058,w+.62,mixColor(roof,0x2a1010,.25),11,12,{rz:PI/2});for(const s of [-1,1])M.ball(s*(w/2+.31),.215,0,.050,.074,.074,brass,0,12)})
  if(w<2.4){M.strand([[X+.02,2.02,0],[X+.20,2.06,0],[X+.30,2.03,0],[X+.30,1.98,0]],()=>.016,iron,0,6);craft.lampBody(M,X+.30,1.74,0,.68)}})},
})
for(const [k,q] of [['barrel',.36],['crate',.4],['sack',.3],['pot',.32]]){const put=craft[k];craft[k]=(M,x,z,...o)=>{put(M,x,z,...o);const s=k==='pot'?o[1]??1:k==='crate'?(o[0]??.62)/.62:k==='sack'?o[1]??1:o[0]??1,y=k==='pot'?o[2]:k==='sack'?o[2]:o[1];const p=M.point(x,y??ground(x,z),z);if(abs(p.y-ground(p.x,p.z))<.3)post(p.x,p.z,q*s)}}
const mixColor=(a,b,k)=>new T.Color(a).lerp(new T.Color(b),k).getHex()
function floorPatch(M,fn,nu,nv,c,layer,shadeAt=()=>1,lift=.012){
 M.color(c);const first=M.n
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const [x,z]=fn(i/nu,j/nv),k=shadeAt(i/nu,j/nv,x,z)*(1+.045*sin(x*1.7+z*.6)*cos(z*1.3-x*.4)),d=ground(x+.1,z)-ground(x-.1,z);M.vert(x,ground(x,z)+(typeof lift==='function'?lift(x,z):lift),z,-d*5,1,0,x,z,layer,0,0,k)}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){
  const a=first+j*(nu+1)+i,b=a+nu+1,p=q=>[M.P[q*3],M.P[q*3+2]],[ax,az]=p(a),[bx,bz]=p(b),[cx,cz]=p(a+1),up=(bz-az)*(cx-ax)-(bx-ax)*(cz-az)>0
  up?(M.tri(a,b,a+1),M.tri(a+1,b,b+1)):(M.tri(a,a+1,b),M.tri(a+1,b+1,b))
 }
}
const edgeShade=(k=.72,w=.16)=>(u,v)=>mix(k,1,ease(min(u,1-u)/w))

chantier(M=>{
 const rect=(x0,x1,z0,z1)=>(u,v)=>[mix(x0,x1,u),mix(z0,z1,v)]
 floorPatch(M,(u,v)=>{const a=tau*u,r=v*37;return [r*sin(a)*.86,60+r*cos(a)]},40,6,0xc9a47c,12,()=>.9,x=>x>13?-1.1:-.03)
 floorPatch(M,rect(-12,12,30.2,36.3),24,8,cobble,5,(u,v)=>mix(.78,1,ease(min(u,1-u)/.12))*mix(.76,1,ease(v/.22)),-.004)
 floorPatch(M,(u,v)=>{const z=mix(36,49.6,v);return [mid(z)+mix(-3.3,3.3,u),z]},14,30,cobble,5,edgeShade(.7,.2),.004)
 floorPatch(M,(u,v)=>{const z=mix(36.2,48.78,v);return [mid(z)+mix(-.24,.24,u),z]},2,30,0xb39a7c,10,()=>.92,.012)
 floorPatch(M,(u,v)=>{const a=tau*u,r=mix(3,abs(a-PI/2)<.19?16.2/sin(a):18.2,v);return [square.x+r*sin(a),square.z+r*cos(a)]},72,16,0xdcc39e,5,(u,v)=>mix(1,.7,ease((v-.8)/.2)),.012)
 for(const [r0,r1,c,l] of [[14.9,15.5,0xa9694a,7],[9,9.5,0xf0d9ae,10],[8.55,8.9,0xa9694a,7],[3,3.7,0xa9694a,7]])floorPatch(M,(u,v)=>{const a=tau*u,r=mix(r0,r1,v);return [r*sin(a),square.z+r*cos(a)]},72,1,c,l,()=>1,.021)
 for(let i=0;i<16;i++){const a=i*PI/8,L=i%2?6.4:8.4;for(const s of [-1,1]){M.color(s>0?0xb56a48:0xf2dcb2);const p=(r,x)=>[r*sin(a)+x*cos(a),square.z+r*cos(a)-x*sin(a)],n=M.n;for(const [r,x] of [[3.75,s*.46],[3.75,0],[L,0]]){const [X,Z]=p(r,x);M.vert(X,.022,Z,0,1,0,X,Z,10)}s>0?M.tri(n,n+2,n+1):M.tri(n,n+1,n+2)}}
 floorPatch(M,rect(16,30,64,70),22,12,cobble,5,(u,v)=>mix(.72,1,ease(min(v,1-v)/.2)),.026)
 for(let i=0;i<11;i++){const x=18.4+i*1.02;M.box(x,ground(x,67)+.02,67,.16,.07,5.6,0xc4a988,10)}
 floorPatch(M,rect(28.2,35.4,48.5,88),10,46,0xcdb898,10,(u,v)=>mix(.78,1,ease(u/.14)),.016)
 floorPatch(M,rect(-30,-15.6,64.2,69.8),18,10,gravel,12,(u,v)=>mix(.8,1,ease(min(v,1-v)/.22)),.02)
 floorPatch(M,(u,v)=>{const a=tau*u,r=mix(0,62,v**1.4);return [-52+r*sin(a),68+r*cos(a)]},44,14,0x86a94c,8,()=>1,-.045)
 floorPatch(M,rect(-51,-28.6,55,81),18,20,0x93b355,8,()=>1,.004)
 floorPatch(M,rect(-41.4,-34.6,56,80),8,18,0xcfae7c,12,(u,v)=>mix(.82,1,ease(min(u,1-u)/.24)),.02)
 floorPatch(M,(u,v)=>[mix(-34.8,-28,u),67+(v-.5)*mix(3,5.2,u)],8,5,gravel,12,()=>.98,.03)
},{cast:false})
works.push(()=>{town.children.at(-1).userData.ancien=true})

quarter='arene'
chantier(M=>{
 const stone=0xe9cda2,pale=0xf6e2bf,deep=0x6b4a47,shaft=0xf1d9b0
 const arch=(x,y,w,h,open)=>{const R=w/2,top=y+h-R,pts=[[x+R,y,-.02,0,.7],[x-R,y,-.02,0,.7]];for(let i=0;i<=8;i++){const v=-PI/2+PI*i/8;pts.push([x+sin(v)*R,top+cos(v)*R,-.02,0,.55])}if(!open)M.sheet(pts,deep,2,{single:true})
  M.at(x,top,0,0,()=>arc8(M,R-.02,.38,-.25,-.01,0,{tons:[0xdcb98c,pale],couche:10,clef:.09,avance:.07}));for(const s of [-1,1])M.box(x+s*(R+.14),top-.06,-.12,.4,.16,.34,pale,10)}
 for(let i=-9;i<=9;i++){
  if(abs(i)<2)continue
  const h=i*.128,R=29.7;M.at(R*sin(h),0,R*cos(h),h+PI,()=>{
   const w=3.86,flag=i%4===1||i%4===-3?0x1f4d9c:0xb52a2a
   if(i){M.box(0,4.7,.55,w,9.4,1.1,stone,2,{skip:abs(i)<7?'t':'bt',fade:.86});M.box(0,.36,-.1,w+.014,.72,.34,0xbd9d7c,2,{skip:'b',fade:.6})
    arch(0,.72,1.9,3,false);M.box(0,2.1,-.05,.1,2.6,.05,0x4a3533,3,{skip:'b'});for(const y of [1.3,2.1,2.9])M.box(0,y,-.05,1.8,.09,.05,0x4a3533,3,{skip:'b'})
    M.at(0,3.95,-.34,0,()=>{craft.banner(M,0,.2,.95,1.9,flag,i%2?m=>craft.sun(m,.62):null);for(const f of [-1,1])M.box(f*.42,.225,.17,.05,.05,.36,iron,0)})
    M.at(0,0,0,0,()=>craft.window(M,0,7.05,1.3,2.15,()=>.5,{arch:true,frame:0x5a4038,stone:true,rows:4,lit:i%3!==0}))
   }else{for(const f of [-1,1])M.box(1.68*f,2.35,.35,.62,4.7,1.7,stone,2,{fade:.86});M.box(0,7.05,.55,w,4.7,1.1,stone,2,{skip:'b'});M.box(0,4.55,.5,2.8,.5,1.2,stone,2)}
   for(const s of i?[-1]:[-1,1]){M.box(s*w/2,.42,-.2,.66,.84,.6,pale,10,{fade:.6});M.lathe(s*w/2,.84,-.18,[[.26,0],[.2,.1],[.185,1.7],[.17,3.1],[.24,3.2],[.27,3.4]],shaft,2,12);M.box(s*w/2,4.32,-.2,.62,.16,.6,pale,10);M.box(s*w/2,7.05,-.13,.36,4,.3,shaft,2);M.box(s*w/2,9.02,-.17,.5,.2,.4,pale,10)}
   M.box(0,4.6,-.1,w+.05,.4,.56,pale,10,{skip:'b'});M.box(0,4.88,-.2,w+.05,.17,.8,pale,10,{skip:'b'});for(let k=0;k<7;k++)M.box(-w/2+w*(k+.5)/7,4.74,-.36,.17,.12,.2,0xe0c094,10,{skip:'b'})
   M.box(0,9.25,-.08,w+.05,.34,.6,pale,10,{skip:'b'});M.box(0,9.5,-.2,w+.05,.18,.86,pale,10,{skip:'b'})
   for(let k=0;k<3;k++)M.box(-w/2+w*(k+.5)/3,10.02,.25,.82,.9,.55,stone,2);M.box(0,9.7,.25,w,.3,.6,stone,2,{skip:'t'})
   if(i%3===0){M.cyl(0,11.4,.3,.04,.05,3.6,oak,3,6);M.ball(0,13.25,.3,.09,.09,.09,brass,0,8);for(let k=0;k<4;k++){const a=k/4,b=(k+1)/4,p=(u,e)=>[-1.9*u,12.98-.14*u+(e?-.95*(1-u*.62):0),.3,.12*u];M.sheet([p(a,0),p(b,0),p(b,1),p(a,1)],flag,9)}}
  })
 }
})
wall(-10.6,29,4,6)

quarter='rue'
const flank=(M,x,z,side,o)=>{const m=slant(z);M.at(x+mid(z)*(o.follow===false?0:1),0,z,side>0?atan2(1,-m):atan2(-1,m),()=>{const D=o.d||5,p=M.point(0,0,D/2);meuble(p.x,p.z,o.w+.1,D+.1,atan2(M.m[2],M.m[0]),true);buildHouse(M,o)})}
chantier(M=>{const r=dice(31)
 for(const f of [-1,1]){if(f<0)flank(M,f*10.4,33.6,f,{seed:9,w:5.6,floors:2,follow:false,plan:'pignon',pans:4});craft.tree(M,f>0?10.4:-11.4,f>0?30.2:29.3,f>0?.72:.84,r,0x7aa648,f>0?0xf7c6d8:null);craft.pot(M,f*3.95,31.74,r,1.25);craft.pot(M,f*3.27,31.62,r,.85);craft.lampPost(M,f>0?7.6:-3.7,f>0?34.5:35.5)}
 craft.barrel(M,-7.6,35.7);craft.barrel(M,-7,36,.8);craft.crate(M,8.6,36.3,.7);craft.crate(M,8.5,35.5,.5)
 craft.bunting(M,[-10.2,5,33],[-5.23,6.3,30.41],.8,r);craft.bunting(M,[7.6,5.2,36.2],[5.23,6.3,30.41],.8,r)
})
wall(-10.6,33.6,4.6,7)
chantier(M=>{const r=dice(5);flank(M,3.05,38.9,1,{seed:3,w:5.3,floors:3,turret:1,d:4.6,cotes:[1],dos:true,pans:4});flank(M,3.05,44.1,1,{seed:12,w:4.9,floors:2,d:4.6,ivy:true,pans:4});craft.pot(M,2.6+mid(41.4),41.5,r);craft.barrel(M,2.55+mid(46.6),46.5)})
chantier(M=>{const r=dice(6);flank(M,-3.05,38.7,-1,{seed:6,w:4.9,floors:2,d:4.6,cotes:[-1],haut:'atelier',travees:4,frise:[0xa8322c,0x1f4d8c]});flank(M,-3.05,43.9,-1,{seed:13,w:5.2,floors:3,d:4.6,haut:'gradins',shutter:null});craft.crate(M,-2.28+mid(41.2),41.35,.56);craft.sack(M,-2.45+mid(46.4),46.4);craft.sack(M,-2.3+mid(46.4),46.9,0xc9a878,.85)
 for(let k=0;k<4;k++){const z=37.4+k*2.6;craft.bunting(M,[mid(z)-(k===1?2.79:3),5.4+k%2*.5,z],[mid(z)+(k===2?2.79:3),5.2+(k+1)%2*.6,z+.5],.72,r)}craft.laundry(M,[mid(42)-2.9,4.5,42.1],[mid(42.6)+2.9,4.5,42.7],r)})
quarter='pont'
chantier(M=>craft.pose(M,'maison du Pont',0,0,0,0,()=>{
 const wood=0x5a3626,plaster=0xf6e4c2,r=dice(44)
 for(const s of [-1,1]){M.box(s*4.4,2.2,48.4,3.1,4.4,2.9,0xcbb496,2,{fade:.66});for(const z of [46.98,49.82])for(let j=0;j<7;j++)M.box(s*2.98,.4+j*.62,z,.34+(j%2)*.14,.55,.2,limestone,2)
  M.at(s*4.4,0,46.95,0,()=>craft.window(M,0,1.7,.8,1.1,r,{stone:true,arch:true}));if(s>0||typeof pont11!=='function')M.at(s*4.4,0,49.85,PI,()=>craft.window(M,0,1.7,.8,1.1,r,{stone:true,arch:true}))}
 for(const [z,t] of [[0,0],[96.8,PI]])M.at(0,2.46,z,t,()=>{const Q=2.74,k=.584,e=.44;arc8(M,Q,e,46.80,48.42,46.98,{n:15,haut:k,tons:[0xd9ba90,0xf0dcb8],couche:10,clef:0,avance:.05,jeu:.008})
  const Y=x=>{const u=min(1,x/(Q+e*.6));return (Q*k+e*.6)*sqrt(1-u*u)};for(const s of [-1,1])for(let i=0;i<7;i++){const a=2.90*i/7,b=2.90*(i+1)/7;craft.face(M,[[s*a,Y(a),46.98],[s*b,Y(b),46.98],[s*b,2.12,46.98],[s*a,2.12,46.98]],[0,0,-1],0xcbb496,2)}})
  if(typeof pont11==='function')return pont11(M)
 M.box(0,4.72,48.4,11.9,.42,3.3,wood,3);M.box(0,6,48.4,11.5,2.3,3,plaster,1,{skip:'u'})
 M.at(0,0,46.88,0,()=>craft.frames(M,11.5,4.94,2.28,r,{wood,shutter:0x2f7391,flower:0xe8483f,style:2}));M.at(0,0,49.92,PI,()=>craft.frames(M,11.5,4.94,2.28,r,{wood,shutter:0x2f7391,flower:0xf6c244,style:1}))
 M.at(0,7.15,48.4,PI/2,()=>craft.roof(M,3,11.5,2.5,0xb9502f,r,{trim:wood,front:.4,back:.4}))
 for(const [z,t] of [[46.7,0],[50.1,PI]])M.at(0,4.7,z,t,()=>{M.cyl(0,-.1,0,.5,.5,.12,brass,0,20,{rx:PI/2});M.at(0,-.13,-.056,0,()=>craft.sun(M,.66,0xfff0c0))})
 for(const s of [-1,1]){M.at(s*3.38,3.12,46.95,0,()=>craft.bracketLamp(M,0,0,.4));M.at(s*3.38,3.12,49.85,PI,()=>craft.bracketLamp(M,0,0,.4))}
}))
const around=(M,phi,fn,r=.9)=>M.at((square.r+r)*sin(phi),0,square.z+(square.r+r)*cos(phi),phi,fn)
const spotAt=(phi,r)=>({x:(square.r+r)*sin(phi),z:square.z+(square.r+r)*cos(phi)})
const embrasure=(w,arc)=>({x0:w*.22-.62,x1:w*.22+.62,h:2.45,p:1.75,arc,marge:.34,fond:{mur:0xf0cf9a,layer:1,sol:0xa9713f,sl:11,haut:0x6a4430}})
const entry=(M,id,name,X,facing)=>{const p=M.point(X,0,-1.25);doors.push({id,name,x:p.x,z:p.z,facing,open:()=>enterRoom(id)})}
quarter='hotel'
chantier(M=>{
 const r=dice(71),stone=0xeed6ae,pale=0xfaebcc,slate=0x4a6d94,cream=0xf8e6c4
 M.at(0,0,85.6,0,()=>{
  for(let i=0;i<4;i++)M.box(0,.082+.18*i,i>2?-1.14:-2.15+i*.5,7.4-.5*i,.18,i>2?.5:1.5,0xdcc3a0,10,{fade:.7});M.box(0,.36,-.2,12.4,.72,1.4,0xc9ac88,2,{fade:.6})
  M.box(0,2.6,3,11.8,4.1,6,stone,10,{fade:.86,skip:'u'});M.box(0,6.7,3,11.6,4.1,5.9,cream,1,{fade:.94,skip:'u'})
  for(let i=-2;i<=2;i++){const x=i*2.2,R=.72,top=2.75;const pts=[[x+R,.7,-.03,0,.62],[x-R,.7,-.03,0,.62]];for(let k=0;k<=8;k++){const v=-PI/2+PI*k/8;pts.push([x+sin(v)*R,top+cos(v)*R,-.03,0,.5])}M.sheet(pts,0x6b4a47,2,{single:true})
   M.at(x,top,0,0,()=>arc8(M,R-.02,.35,-.29,-.02,0,{tons:[0xe0c096,pale],couche:10,clef:.09,avance:.07}))
   if(i)craft.window(M,x,2.15,.86,1.7,()=>.5,{arch:true,rows:4,frame:oak});else craft.door(M,0,1.36,2.72,0x28506f,r,{steps:0});M.at(x,0,.045,0,()=>craft.window(M,0,6.65,1.02,2.3,()=>.5,{arch:true,stone:true,rows:5}))}
  for(let i=-3;i<=2;i++){const x=(i+.5)*2.2;M.lathe(x,.7,-.22,[[.27,0],[.2,.12],[.19,1.4],[.18,1.95],[.27,2.1],[.3,2.3]],pale,2,12);M.box(x,6.6,-.08,.4,3.9,.26,pale,10,{skip:'b'})}
  M.box(0,4.35,-.55,11.2,.26,1.7,pale,10);for(const s of [-1,0,1])for(const q of [-.42,.42])M.lathe(s*3.3+q,3.62,-.62,[[.08,0],[.22,.35],[.26,.62]],pale,10,8)
  M.box(0,5.22,-1.3,11.2,.13,.24,pale,10);for(let i=0;i<30;i++)M.lathe(-5.45+i*.376,4.48,-1.3,[[.07,0],[.1,.2],[.05,.42],[.08,.7]],pale,0,6);for(const s of [-1,1]){M.box(s*5.5,4.9,-1.3,.34,1,.34,pale,10);M.ball(s*5.5,5.52,-1.3,.17,.17,.17,pale,0,8)}
  for(const s of [-1,1])M.at(s*1.1,8.2,-.32,0,()=>{craft.banner(M,0,0,.8,2.6,s>0?0xb52a2a:0x1f4d9c,m=>craft.sun(m,.56));for(const f of [-1,1])M.box(f*.34,.02,.19,.05,.05,.4,iron,0)})
  M.box(0,8.72,3,12.1,.36,6.2,pale,10);for(let k=0;k<20;k++)M.box(-5.7+k*.6,8.46,-.14,.22,.2,.28,0xe0c096,10)
  M.at(0,8.9,3,PI/2,()=>{const q=craft.roof(M,6.1,11.9,4.1,slate,r,{trim:0x55617a,front:.3,back:.3,over:.38});craft.gableWall(M,6.1,4.1,q,-5.95+.02,cream,1);craft.gableWall(M,6.1,4.1,q,5.95-.02,cream,1,1)})
  for(const x of [-4.3,-2.6,2.6,4.3])craft.dormer(M,x,9.7,.62,1.05,r,slate,cream,0x55617a,null)
  for(const s of [-1,1])craft.turret(M,s*5.9,4.9,.0,.95,4.8,r,slate,cream,0x8a6a4a)
  const B=1.55,z=2.6;M.box(0,12,z,B*2,7.4,B*2,stone,10,{skip:'ut'});for(const a of [-1,1])for(const b of [-1,1])for(let j=0;j<12;j++)M.box(a*B,8.6+j*.6,z+b*B,.34+(j%2)*.14,.56,.34+(1-j%2)*.14,pale,10)
  for(const y of [10.2,13.9,15.7])M.box(0,y,z,B*2+.5,.24,B*2+.5,pale,10);for(const a of [-1,1])for(const b of [-1,1])M.box(a*(B-.16),17,z+b*(B-.16),.42,2.5,.42,stone,10);M.box(0,18.3,z,B*2+.6,.28,B*2+.6,pale,10)
  M.lathe(0,16.2,z,[[.62,0],[.6,.1],[.42,.36],[.36,.8],[.2,.98],[0,1.02]],brass,0,14);M.ball(0,16.14,z,.12,.12,.12,iron,0,8);M.box(0,17.5,z,.2,.2,B*2,oak,3);for(const f of [-1,1])M.box(0,17.85,z+f*1.1,.12,.66,.12,oak,3);M.box(0,17.31,z,.12,.24,.12,iron);M.cyl(0,16.6,z,.02,.02,.9,iron,0,5)
  M.lathe(0,18.4,z,[[2.3,-.1],[2.1,.12],[1.35,1.3],[.72,3.4],[.3,5.6],[.06,7.2]],slate,4,8,{from:PI/8});M.lathe(0,25.4,z,[[.06,0],[.2,.24],[.08,.5],[.05,1.5]],brass,0,8);M.at(0,26.5,z,0,()=>{craft.sun(M,1.1,brass);M.lathe(0,-.11,-.012,[[.37,-.015],[.56,-.015],[.56,.015],[.37,.015]],brass,0,18,{rx:PI/2})})
  for(const [x,Z,t] of [[0,z-B-.03,0],[-B-.03,z,PI/2],[B+.03,z,-PI/2]])M.at(x,12.1,Z,t,()=>{M.cyl(0,0,-.05,1.16,1.16,.14,brass,0,30,{rx:PI/2});M.cyl(0,0,-.1,1.0,1.0,.14,0xfff3d6,0,30,{rx:PI/2,glow:.5});for(let k=0;k<12;k++){const a=k*PI/6;M.box(.84*sin(a),.84*cos(a),-.19,k%3?.05:.08,k%3?.12:.2,.03,ink,0,{rz:-a})}})
 })
})
wall(0,89,14,7)
quarter='coeur'
function statue(M,x,y,z,s,look,pose,c=0xdcc7a6,turn=PI){
 const p=fighter(blue,2);Object.assign(p,{x:0,z:0,h:0,k:'',u:0,floor:0,walk:0,v:0,block:0,recoil:0,alt:0,spin:0,flash:0,rx:0,rz:0,pelvis:0,lastLeg:0,lastStep:-9,wobble:0,dodgeSide:1,tuck:0,calm:0,salute:0,force:0})
 dress(p,{...starter,...look});pose?.(p);for(let i=0;i<20;i++)animate(p,1/60);p.cape.flush();p.root.updateMatrixWorld(true)
 const v=V(),n=V(),m3=new T.Matrix3(),C=mixColor(c,0xffffff,.0)
 M.at(x,y,z,turn,()=>{p.root.traverseVisible(m=>{
  if(!m.isMesh||m===p.eyes||m.parent===p.eyes)return
  const g=m.geometry,P=g.attributes.position,N=g.attributes.normal,D=g.attributes.dye,bones=m.isSkinnedMesh?m.skeleton.bones:null,first=M.n;if(!P)return
  M.color(C);for(let i=0;i<P.count;i++){const W=bones?bones[g.attributes.skinIndex.getX(i)].matrixWorld:m.matrixWorld;v.fromBufferAttribute(P,i).applyMatrix4(W);if(N)n.fromBufferAttribute(N,i).applyMatrix3(m3.setFromMatrix4(W)).normalize();else n.set(0,0,1);const role=D?Math.round(D.getX(i)):0;M.vert(v.x,v.y,v.z,n.x,n.y,n.z,v.x,v.y,0,0,0,(D?D.getY(i):1)*([1,.86,1.12,1.18,.94,.98,.74,.78,.5][role]??1))}
  const I=g.index;for(let i=0;i<(I?I.count:P.count);i++)M.idx.push(first+(I?I.getX(i):i))
 })},{s})
 for(const o of [p.root,p.shadow,p.accents.stars,p.accents.swipe])world.remove(o)
}
let maisonnee=null
const row=(...list)=>{const pose=M=>{const r=dice(list.length*17+list[0][1].seed);for(const [phi,o,extra] of list)around(M,phi,()=>{const h=o.hotel&&typeof hotel11==='function'?hotel11(M):buildHouse(M,{d:4.8,...o,...o.agrandie?.()});extra?.(M,r,o,h)})};if(list.some(l=>l[1].agrandie))maisonnee=pose;chantier(M=>{pose(M);for(const l of list)if(!l[1].free&&!l[1].creux){const c=spotAt(l[0],3.3);meuble(c.x,c.z,l[1].w+.08,4.9,l[0],true)}});if(maisonnee===pose)works.push(()=>{maisonnee.mesh=town.children.at(-1)})}
quarter='est'
row([.5,{seed:10,w:4.9,floors:3,haut:'gradins',tile:0x62717f,barrel:false}],[.84,{seed:8,w:5.9,floors:3,turret:-1,wall:0xf0c98a,wood:0x5a3626,tile:0x4a6d94,shutter:0xa03c33,side:1,door:0xa03c33,barrel:false,ivy:false,creux:embrasure(5.9,true)},(M,r)=>{
 const X=5.9*.22;entry(M,'taverne','Au Rival Éternel',X,.84);craft.pose(M,'enseigne potence',0,0,0,0,()=>craft.sign(M,X-1.35,3.3,1.55,chopeEnseigne));craft.pose(M,'enseigne',-1.3,3.66,-.47,0,()=>craft.enseigne(M,0,0,0,0x8a2f2f,0xe0b04a,trinque))
 for(const [x,z] of [[-1.6,-1.5],[-2.6,-2.9]])craft.pose(M,'table de terrasse',0,0,0,0,()=>{M.lathe(x,0,z,[[.3,0],[.1,.08],[.08,.66],[.2,.72]],oak,3,8);M.cyl(x,.76,z,.55,.55,.07,0xa9713f,11,16);for(let i=0;i<3;i++){const a=i*2.1+x;M.lathe(x+.85*sin(a),0,z+.85*cos(a),[[.16,0],[.12,.4],[.2,.44],[.2,.5],[0,.5]],0x8a5632,3,9)}for(let i=0;i<3;i++)M.lathe(x+.25*sin(i*2+x),.8,z+.25*cos(i*2+x),[[.06,0],[.065,.13],[.07,.15]],i?0xd9a441:0xb9603c,0,8);for(const [u,v,q] of [[0,0,.55],...[0,1,2].map(i=>[.85*sin(i*2.1+x),.85*cos(i*2.1+x),.2])]){const p=M.point(x+u,0,z+v);post(p.x,p.z,q)}})
 craft.pose(M,'tonneau et tonnelet',0,0,0,0,()=>{craft.barrel(M,2.6,-.56,.95,0);craft.barrel(M,2.6,-.56,.66,.795)})}])
quarter='ouest'
row([-.52,{seed:15,w:4.9,floors:2,haut:'vernisse'}],[-.84,{seed:7,w:5.2,floors:2,wall:0xf8f0e0,tile:0x9a4a3a,wood:0x46505f,shutter:0x28506f,ivy:true,flower:0xf59ab8,side:1,door:0x28506f,creux:embrasure(5.2,false),agrandie:()=>typeof etages==='object'?agrandie9():{}},(M,r)=>{const X=5.2*.22;entry(M,'logis','Ta maison',X,-.84);craft.pot(M,X-1.1,-.68,r,1,0);craft.pot(M,X+1.1,-.68,r,1,0);craft.bench(M,-1.4,-.8,0)}])
quarter='est'
row([1.97,{barrel:false,seed:18,w:4.9,floors:2,haut:'loge',enseigne:[.2,3.62],wall:0xf4e2c0,wood:0x6b3a2a,door:0x6d4b8a,side:-1,creux:embrasure(-4.9,true)}],[2.62,{seed:16,w:4.7,floors:3,hotel:true}])
quarter='ouest'
row([-2.62,{seed:20,w:4.7,floors:3,haut:'oriel',enseigne:[1.2,3.62],x:-1.04,cul:.5,wall:0xe4ead4,shutter:0x2f6f5c,creux:embrasure(-4.7,true)}])
quarter='fond'
chantier(M=>{const r=dice(90);for(let i=0;i<26;i++){const phi=-PI+.2+i*(tau-.4)/25,off=abs(abs(phi)-PI/2);if(off<.3||abs(phi)<.35||abs(phi)>2.75)continue;const R=min(26.5+r(5.5),phi>0?(27.2-3.5*abs(cos(phi)))/max(.3,sin(phi))-2.5:99),w=r(4.6,7),h=r(7,11.5),c=pick(palette.toit,floor(r(6)));M.at(R*sin(phi),0,square.z+R*cos(phi),phi,()=>{M.box(0,h/2,0,w,h,5,pick(palette.mur,i),1);const q=(M.at(0,h,0,0,()=>craft.gableWall(M,w,2.6,craft.roof(M,w,5,2.6,c,r,{n:3,caps:false}),-2.48,pick(palette.mur,i),1)),0);for(const s of [-1,1])M.box(s*w*.22,h-1.2,-2.52,.6,.9,.05,0x6f7d92,0,{glow:.7});if(i%3===0)craft.chimney(M,w*.2,h+1.2,0,1.8,r)})}
 for(const [x,z,h,c] of [[-13,96,19,0x4a6d94],[21,92,16,0xb9502f],[25,44,17,0x4a6d94],[-23,42,15,0xb9502f]])M.at(x,0,z,0,()=>{M.lathe(0,0,0,[[1.9,0],[1.75,h],[2.1,h+.2],[2.1,h+.7]],0xe6cda6,2,12);for(let i=0;i<6;i++)M.box(1.9*sin(i*1.05),h-1.3,1.9*cos(i*1.05),.5,1.2,.4,0x6b4a47,0,{ry:i*1.05,glow:.6});M.lathe(0,h+.7,0,[[2.35,-.1],[1.9,.6],[.9,3.2],[.06,6]],c,4,12);M.lathe(0,h+6.6,0,[[.06,0],[.14,.2],[.04,1]],brass,0,6)})},{cast:false})

const stores=[
 {id:'tailleur',phi:-1.16,name:'Au Fil d\u2019Or',who:'Dame Odile, tailleuse',tabs:['cape','blason'],c:[0x7a2a8c,0xf6ead0],seed:21,say:'Une cape, c\u2019est la dernière chose que voit ton rival.',murs:{haut:'atelier',enseigne:true}},
 {id:'forge',phi:1.16,name:'L\u2019Enclume',who:'Maître Garin, forgeron',tabs:['lame','arme'],c:[0x3b3f55,0xff9a3c],seed:28,say:'Le fer ne ment jamais. Le manche, parfois.',murs:{haut:'croupe',enseigne:true,base:'pierre',shutter:0xa03c33}},
 {id:'heaumier',phi:2.3,name:'Au Heaume d\u2019Argent',who:'S\u0153ur Isaure, heaumière',tabs:['armure','heaume','cimier','ecu'],c:[0x2a6fb0,0xf6ead0],seed:23,say:'On salue le cimier avant de saluer le chevalier.',murs:{haut:'volutes',enseigne:true,shutter:0x2a6fb0,tile:0x9a4a3a}},
 {id:'registre',phi:-2.3,name:'Le Registre',who:'Aubin, héraut',tabs:['registre'],c:[0xb52a2a,0xffd97a],seed:26,say:'Ton nom, tes victoires, et ceux qui passent par ici.',murs:{haut:'gradins',enseigne:true,base:'pierre',mur:0xead6ae,grain:10,marches:4,nu:true,tile:0xa8452d,ecus:[0xa03c33,0x28506f,0x3f7d5a,0xd59a38]}},
 {id:'menagerie',phi:-1.97,name:'La Ménagerie',who:'Basile, oiseleur',tabs:['compagnon','monture'],c:[0x2f8f6a,0xf6ead0],seed:30,w:4.9,say:'Ils te choisissent autant que tu les choisis.',murs:{haut:'colombier',enseigne:true,ecart:.25,wall:0xdfe6cc,wood:0x55603f,shutter:0x2f8f6a}}]
for(const s of stores){
 quarter=s.phi>0?'est':'ouest'
 chantier(M=>{const r=dice(s.seed),W=(s.w||5.6)/2;around(M,s.phi,()=>{
  buildHouse(M,{seed:s.seed,w:s.w||5.6,d:4.8,floors:2,shop:true,ivy:false,barrel:false,creux:baie(W,s.id),...s.murs});devanture(M,s,r,W)
 })})
 const c=spotAt(s.phi,4),f=spotAt(s.phi,-1.55);post(c.x,c.z,3.3,true,5.1);shops.push({...s,x:f.x,z:f.z,facing:s.phi})
}
const signs={
 tailleur:m=>{for(const f of [-1,1]){m.box(f*.07,.06,0,.045,.34,.03,0x8a93a8,0,{rz:f*.32});m.lathe(f*.1,-.17,0,[[.055,-.012],[.075,0],[.055,.012]],0x7a2a8c,0,10,{rx:PI/2})}},
 forge:m=>{m.box(0,.07,0,.4,.1,.05,0x3b3f55);m.box(.02,-.03,0,.16,.12,.05,0x3b3f55);m.box(.02,-.13,0,.28,.08,.05,0x3b3f55);m.cyl(-.24,.07,0,.002,.05,.1,0x3b3f55,0,6,{rz:PI/2})},
 heaumier:m=>{m.ball(0,.06,0,.17,.2,.05,0x9fb2cc,0,12);m.box(0,-.05,0,.3,.17,.06,0x9fb2cc);m.box(0,.0,-.05,.25,.045,.02,ink);m.box(0,.27,0,.06,.12,.04,0x2a6fb0)},
 registre:m=>{for(const f of [-1,1])m.box(f*.1,-.03,0,.19,.27,.04,0xfff3d6,0,{ry:f*.3});m.box(0,-.03,.02,.42,.31,.02,0xb52a2a);m.box(.12,.12,-.028,.02,.32,.02,0x3b3f55,0,{rz:-.5})},
 menagerie:m=>{m.ball(0,-.07,0,.13,.11,.04,0x2f8f6a,0,10);for(const [x,y] of [[-.15,.08],[-.05,.15],[.06,.15],[.16,.08]])m.ball(x,y,0,.048,.06,.03,0x2f8f6a,0,8)}}
quarter='coeur'
const panneau31={x:-4.1,z:54.25,h:-.20,client:{x:-3.90,z:53.25}}
function contrats31(M){const g0=M.gros9;M.gros9??=k=>k>8?Math.ceil(k*.7):k;affiches31(M);M.gros9=g0}
function affiches31(M){const encre=0x7a6a5c,rouge=0xc23a32,or=0xf0b43c,bleu=0x2f5f9a
 const feuille=(x,y,w,h,rz,c,dessin)=>M.at(x,y,-.062,0,()=>{craft.nappe(M,(u,v)=>{const a=2*u-1,b=max(0,v-.72)/.28;return [(u-.5)*w,(.5-v)*h,-.012*(1-a*a)-.030*b*b*abs(a)]},4,5,c,0,{envers:.7,mu:w,mv:h});M.ball(0,h*.43,-.030,.034,.034,.026,rouge,0,12);M.at(0,0,-.018,0,()=>dessin(w,h))},{rz})
 const lignes=(y,n,w)=>{for(let k=0;k<n;k++)M.box(k%2?-.02:0,y-k*.062,-.004,w*(k===n-1?.6:1),.024,.006,encre,0,{soft:.6})}
 const epee=(x,y,l,rz)=>M.at(x,y,0,0,()=>{M.sheet([[.024,-l*.30,-.006],[-.024,-l*.30,-.006],[-.024,l*.42,-.006],[0,l*.56,-.006],[.024,l*.42,-.006]],0x9fb2cc,0,{single:true});M.box(0,-l*.31,-.010,.15,.032,.012,or,0,{soft:.6});M.box(0,-l*.42,-.008,.034,.15,.010,0x7a4a2c,0,{soft:.6});M.ball(0,-l*.52,-.010,.030,.030,.014,or,0,10)},{rz})
 const rond=(x,y,r,c,e=0)=>M.at(x,y,-e,0,()=>M.disc(0,0,0,r,c,0,20),{rx:-PI/2})
 feuille(-.70,1.52,.60,.86,.045,0xfff3d6,(w,h)=>{rond(0,.06,.205,rouge);rond(0,.06,.175,0xfff3d6,.002);epee(-.005,.06,.40,.72);epee(.005,.06,.40,-.72);lignes(-.235,3,.40)})
 feuille(.0,1.49,.62,.92,-.020,0xfffaf0,(w,h)=>{M.at(0,.075,0,0,()=>{craft.galbe(M,[...Array(15)].map((_,i)=>{const a=PI*i/14;return [.17*cos(a),.02+.185*sin(a)]}).concat([[-.17,-.13],[-.10,-.17],[.10,-.17],[.17,-.13]]),[[0,0],[.006,.016]],bleu,0)},{rx:-PI/2});M.box(0,.075,-.020,.25,.036,.008,0x1c1a28,0,{soft:.5});M.box(0,.0,-.020,.030,.19,.008,or,0,{soft:.5});for(const s of [-1,1])for(let k=0;k<2;k++)rond(s*.075,-.015-k*.045,.012,0x1c1a28,.020);M.strand([[0,.27,-.012],[.05,.33,-.012],[.13,.34,-.012]],u=>.030*(1-u*.7),rouge,0,7);lignes(-.255,3,.42)})
 feuille(.70,1.53,.58,.84,-.060,0xf9e6b4,(w,h)=>{for(const [u,v] of [[-.10,.02],[.10,.02],[0,.155]]){rond(u,v,.092,0xb9803a);rond(u,v,.078,or,.002);M.at(u,v,-.004,0,()=>craft.galbe(M,[...Array(10)].map((_,i)=>{const a=PI/2+i*PI/5,r=i%2?.022:.050;return [r*cos(a),r*sin(a)]}),[[0,0]],0xffdc77,0),{rx:-PI/2})}lignes(-.205,3,.38)})
 M.at(1.02,0,-.36,.5,()=>{M.lathe(0,0,0,[[.12,0],[.145,.015],[.170,.16],[.185,.27],[.198,.285],[.186,.300],[.166,.285],[.15,.06],[0,.05]],0xc9964e,8,18);for(let i=0;i<5;i++){const a=i*1.257;M.at(.070*sin(a),.09,-.070*cos(a),0,()=>{M.cyl(0,.17,0,.036,.036,.36,i%2?0xfff3d6:0xf3e2bc,0,12);M.lathe(0,.17,0,[[.037,-.020],[.042,0],[.037,.020]],i%2?rouge:bleu,9,12)},{rx:.16*cos(a),rz:-.16*sin(a)})}})
 M.at(0,0,0,PI,()=>{
  feuille(0,1.50,.92,1.08,.015,0xf9e6b4,()=>{M.box(0,.37,-.004,.76,.13,.010,rouge,0,{soft:.4});epee(0,.02,.74,.74);epee(0,.02,.74,-.74);M.at(0,.045,-.012,0,()=>craft.galbe(M,[[-.17,.17],[.17,.17],[.17,0],[.13,-.13],[0,-.23],[-.13,-.13],[-.17,0]],[[0,0],[.010,.020]],bleu,0),{rx:-PI/2});M.box(0,.02,-.036,.048,.32,.008,or,0,{soft:.4});M.box(0,.07,-.036,.27,.048,.008,or,0,{soft:.4});lignes(-.395,2,.60)})
  feuille(-.80,1.60,.46,.58,-.06,0xfff3d6,()=>lignes(.10,5,.32));feuille(.80,1.50,.46,.54,.05,0xfffaf0,()=>{rond(0,.08,.085,0x5a8a3a);lignes(-.07,3,.30)})})
}
chantier(M=>{const r=dice(8)
 {const {x,z,h}=panneau31;craft.board(M,x,z,h);M.at(x,ground(x,z),z,h,()=>contrats31(M));post(x,z,1.05)}
 for(const [x,z] of [[-5.8,53.6],[5.8,53.6],[-7,79.4],[6.3,81.65],[-13.6,67.4+3.4],[13.6,67-3.4]])craft.lampPost(M,x,z)
 for(const [x,z,t] of [[-6.2,77.2,-.55],[6.2,77.2,.55],[-3.7,55.2,-2.84]])craft.bench(M,x,z,t)
 craft.pot(M,-2.25,54.75,r,1.2);craft.pot(M,2.9,53.2,r,1.2);craft.pot(M,3.9,82.2,r,1.4);craft.pot(M,-3.9,82.2,r,1.4)
})
shops.push({id:'contrats',name:'Tableau des contrats',who:'Défis de la place',tabs:['contrats'],say:'Choisis un défi. Il t\u2019attendra dans l\u2019arène.',x:panneau31.client.x,z:panneau31.client.z,facing:panneau31.h})
chantier(M=>{const r=dice(12)
 tilleul.planter(M);post(tilleul.x,tilleul.z,1.62,true,1.1)
 craft.tree(M,-5.75,81,.92,r,0x86ad4e,0xf7c6d8);craft.tree(M,-13.4,64.2,.82,r,0x6f9a45)
})
quarter='mer'
const tower=(M,x,z,h,R,roof,y0=0)=>M.at(x,y0,z,0,()=>{
 M.lathe(0,0,0,[[R+.22,-2],[R+.2,.6],[R,.9],[R-.03,h-.7],[R+.2,h-.4],[R+.24,h]],0xdcc09a,2,16);for(let i=0;i<9;i++){const a=i*tau/9;M.box((R+.1)*sin(a),h+.3,(R+.1)*cos(a),.5,.6,.3,0xe9d2aa,2,{ry:a})}
 M.lathe(0,h+.5,0,[[R+.42,-.12],[R+.2,.12],[R*.62,R*1.1],[.05,R*2.5]],roof,4,16);M.lathe(0,h+.5+R*2.5,0,[[.05,0],[.12,.16],[.04,.7]],brass,0,6);for(const a of [-.5,.4,1.9,3.6])M.box((R-.02)*sin(a),h*.6,(R-.02)*cos(a),.16,.8,.12,0x4a3a44,0,{ry:a})
})
chantier(M=>{const r=dice(17),stone=0xe3c69e
 const i0=M.idx.length;for(const s of [-1,1])tower(M,17.4,67+s*3.7,6.2,1.25,0x3f6f9a);percerTours8(M,i0)
 for(const t of [PI/2,-PI/2])M.at(17.4,2.5,67,t,()=>{const Q=2.16,k=.741,e=.47;arc8(M,Q,e,-.80,.01,-.70,{n:13,haut:k,tons:[0xd9ba90,0xf2ddb6],couche:10,clef:0,avance:.05,jeu:.008})
  const Y=x=>{const u=min(1,x/(Q+e*.6));return (Q*k+e*.6)*sqrt(1-u*u)};for(const s of [-1,1])for(let i=0;i<7;i++){const a=2.6*i/7,b=2.6*(i+1)/7;craft.face(M,[[s*a,Y(a),-.70],[s*b,Y(b),-.70],[s*b,2.12,-.70],[s*a,2.12,-.70]],[0,0,-1],stone,2)}})
 for(const s of [-1,1])for(const [y,z,l,h,w] of [[2.41,2.50,1.70,.20,.70],[2.23,2.60,1.52,.17,.56],[2.07,2.70,1.32,.16,.42]])M.box(17.4,y,67+s*z,l,h,w,y>2.4?0xf2ddb6:stone,10)
 M.box(17.4,5.1,67,1.5,1.1,5.4,stone,2);for(let i=0;i<5;i++)for(const f of [-1,1])M.box(17.4+f*.62,5.97,64.8+i*1.1,.26,.62,.62,stone,2)
 for(const f of [-1,1])M.at(17.4+f*.8,4.95,67,f>0?-PI/2:PI/2,()=>{M.cyl(0,0,0,.44,.44,.08,0x28506f,0,18,{rx:PI/2});M.box(0,.02,-.07,.06,.46,.03,brass);M.box(0,.12,-.07,.26,.05,.03,brass);M.lathe(0,-.1,-.07,[[.17,-.02],[.2,0],[.17,.02]],brass,0,12,{rx:PI/2,arc:PI,from:PI/2})})
 for(const [x,s,o] of [[pente8.x,-1,{seed:22,w:5,floors:2,wall:0xcfe0e4}],[pente8.x,1,{seed:24,w:5,floors:2,wall:0xf5c9a8}]]){M.at(x,pente8.y(s),67+s*3.215,s>0?0:PI,()=>{M.box(0,-.7,2.4,o.w+.2,1.5,5,0xa99078,2);buildHouse(M,{d:4.6,ivy:false,barrel:false,...o})})}
 for(const s of [-1,1]){craft.lampPost(M,pente8.x+s*.45,67+s*2.75);craft.lampPost(M,27.35,67+s*2.3);craft.pot(M,24.75,67+s*2.1,r,1)}
 craft.bunting(M,[18.2,4.7,64.18],[23.9,3.75,70.16],.9,r,[0x2f7391,0xf6ead0,0x5fa8c4,0xf6c244])
})
wall(pente8.x,61.4,5.24,5);wall(pente8.x,72.6,5.24,5);wall(17.4,71.6,2.6,3.2)
quarter='quai'
const quayside=(...list)=>chantier(M=>{list.forEach(([z,o],i)=>M.at(28-i%2*.03,quayLevel+i%2*.012,z,-PI/2,()=>buildHouse(M,{d:4.8,...o})))})
quayside([62,{seed:36,w:4.5,floors:3,wall:0xf2b89c,shutter:0x2f7391,ivy:false,cotes:[1]}],[57.3,{seed:25,w:4.8,floors:2,wall:0xf4e8cf,wood:0x46505f,haut:'galerie',linge:true}],[52.4,{seed:41,w:4.9,floors:3,haut:'gradins',mur:0xa9553f,tile:0x4a6d94,palan:true,ivy:false}])
quayside([72,{seed:27,w:4.5,floors:2,haut:'planches',mur:0x5b93b5,shutter:0xf6efdd,cotes:[-1]}],[76.8,{seed:38,w:4.9,floors:3,haut:'volutes',mur:0xf2cf8c,shutter:0x3f7d5a,ivy:false}],[81.8,{seed:45,w:5,floors:2,haut:'croupe',mur:0xf3ead8,grain:1,tile:0xb9502f,shutter:0x2f7391}])
const hulls=[]

quarter='allee'
chantier(M=>{const r=dice(29)
 for(const s of [-1,1]){M.box(-17.2,2.5,67+s*3.1,.7,5,.7,0x7a4d2c,3,{fade:.6});M.box(-17.2,2.4,67+s*3.55,.5,4.8,.3,0xe3c69e,2);M.lathe(-17.2,5,67+s*3.1,[[.5,0],[.52,.14],[.3,.3],[.28,.5],[0,.95]],0xb9502f,4,8);M.box(-17.2,3.6,67+s*2.35,.24,.24,1.9,0x7a4d2c,3,{rx:-s*.7});craft.hedge(M,-18.4,67+s*3.6,-27.4,67+s*3.9,.95,r);for(let i=0;i<3;i++)craft.tree(M,-19.8-i*3.5,67+s*4.6,.86,r,i%2?0x86ad4e:0x74a046,i===1?0xf6e7a0:null);craft.lampPost(M,-21.6,67+s*2.75);craft.lampPost(M,-26,67+s*2.75)}
 M.box(-17.2,4.55,67,.54,.55,7.2,0x7a4d2c,3);M.box(-17.2,5.1,67,.9,.12,7.8,0xb9502f,4);for(const t of [PI/2,-PI/2])M.at(-17.2+(t>0?-.32:.32),4.55,67,t,()=>{for(const s of [-1,1])craft.banner(M,s*1.7,.2,.8,1.5,s>0?0xb52a2a:0x1f4d9c,m=>craft.sun(m,.5));M.cyl(0,.1,-.1,.52,.52,.12,brass,0,20,{rx:PI/2});for(const s of [-1,1])M.box(0,.1,-.2,.07,.9,.04,0xfff3d6,0,{rz:s*.7})})
},{});for(const s of [-1,1]){wall(-23,67+s*5.3,10,2.4);longeHaie(-18,67+s*3.585,-27.84,67+s*3.915);wall(-17.2,67+s*3.28,.72,1.08)}
quarter='lices'
craft.pantin=(M,i=0)=>{
 const bois=0x8a5a34,sac=[0xd9bd86,0xcfae78,0xe0c795][i%3],corde=0x8f6d3e,paille=0xe3c264,r=dice(i*13+5),m=M.menu()
 for(const t of [0,PI/2]){M.box(0,.05,0,1.0,.10,.13,oak,3,{ry:t});for(const s of [-1,1])M.at(0,0,0,t,()=>M.box(s*.21,.27,0,.06,.50,.06,oak,3,{rz:s*.72}))}
 M.cyl(0,.36,0,.07,.06,.72,bois,3,10)
 M.lathe(0,0,0,[[.02,.58],[.13,.59],[.205,.65],[.245,.75],[.25,.85],[.213,.965],[.222,1.05],[.272,1.17],[.285,1.29],[.255,1.41],[.175,1.495],[.095,1.54],[.085,1.575]],sac,9,18)
 for(const [y,q] of [[.968,.208],[1.555,.084]])m.lathe(0,y,0,[[q,-.024],[q+.022,-.014],[q+.024,.012],[q,.024]],corde,9,16)
 M.lathe(0,0,0,[[.086,1.57],[.15,1.60],[.205,1.67],[.226,1.77],[.212,1.87],[.158,1.95],[.065,2.0],[0,2.006]],sac,9,18)
 const brins=(x,y,z,n,R,dx,dy)=>{for(let k=0;k<n;k++){const h=tau*k/n+r(.5),l=r(.10,.19);m.strand([[x+R*sin(h)*(1-abs(dx)),y+(dx?R*cos(h):0),z+(dx?R*sin(h):R*cos(h))],[x+(R+.03)*sin(h)*(1-abs(dx))+dx*l*.5,y+(dx?(R+.02)*cos(h):0)+dy*l*.5,z+(dx?(R+.02)*sin(h):(R+.03)*cos(h))],[x+(R+.10)*sin(h)*(1-abs(dx))+dx*l,y+(dx?(R+.06)*cos(h):0)+dy*l,z+(dx?(R+.06)*sin(h):(R+.10)*cos(h))]],[.012,.009,.002],paille,9,4)}}
 brins(0,.63,0,9,.10,0,-1)
 M.cyl(0,1.36,0,.034,.034,1.42,bois,3,8,{rz:PI/2})
 for(const s of [-1,1]){M.ball(s*.42,1.36,0,.215,.105,.105,sac,9,14);m.cyl(s*.60,1.36,0,.062,.062,.032,corde,9,12,{rz:PI/2});brins(s*.60,1.36,0,6,.035,s,0)}
 for(const s of [-1,1])for(const q of [-1,1])m.box(s*.082,1.80,-.211,.066,.015,.012,0x43291c,0,{ry:s*.36,rz:q*.78})
 for(let k=-2;k<=2;k++)m.box(k*.036,1.695+.010*k*k,-.214+.0042*k*k,.011,.034,.012,0x43291c,0,{ry:k*.17,rz:k*.16});m.box(0,1.705,-.216,.13,.009,.008,0x43291c,0)
 ;[[.185,0xf1e6cf],[.142,0xb52a2a],[.096,0xf1e6cf],[.050,0xb52a2a]].forEach(([q,c],k)=>m.cyl(0,1.20,-.282-.006*k,q,q,.03,c,k?0:11,22,{rx:PI/2}))
 if(i!==1){M.lathe(0,1.845,0,[[.215,.030],[.335,-.006],[.350,.004],[.340,.020],[.236,.060],[.229,.105],[.204,.165],[.135,.222],[.035,.246],[0,.247]],0x8f9db4,0,20);for(let k=0;k<10;k++){const h=tau*k/10;m.ball(.236*sin(h),1.925,-.236*cos(h),.011,.011,.011,0xc9a24a,0,5)}}
 else brins(0,1.985,0,10,.05,0,1)
 if(i!==1){const c=i?0xb52a2a:0x1f4d9c;M.cyl(-.62,1.30,-.115,.262,.262,.038,0x6b7486,0,22,{rx:PI/2});m.cyl(-.62,1.30,-.128,.240,.240,.036,c,11,22,{rx:PI/2});m.cyl(-.62,1.30,-.134,.115,.115,.036,0xf1e6cf,11,18,{rx:PI/2});M.ball(-.62,1.30,-.150,.058,.058,.045,0x8f9db4,0,12)
  if(i){M.cyl(.66,1.46,-.07,.020,.024,.62,bois,3,8);M.ball(.66,1.80,-.07,.085,.085,.085,0xa9713f,3,10)}else{M.box(.66,1.60,-.07,.050,.58,.020,0xc99a5c,3);M.box(.66,1.30,-.07,.17,.034,.034,bois,3);M.cyl(.66,1.20,-.07,.017,.017,.17,corde,9,8)}}
}
chantier(M=>{const r=dice(37)
 for(let i=0;i<20;i++){const z=57.4+i*1.1;M.box(-40.6,.62,z,.12,.86,1.06,i%2?0xf6ead0:0xb52a2a,11,{fade:.8});M.box(-40.6,1.09,z,.2,.1,1.1,0xd9a441,3)}for(const z of [56.8,67.8,79])M.box(-40.6,.65,z,.24,1.3,.24,oak,3)
 const fence=(x0,z0,x1,z1,e=0)=>{const L=hypot(x1-x0,z1-z0),n=Math.round(L/1.9);for(let i=0;i<=n;i++)M.box(mix(x0,x1,i/n),.55,mix(z0,z1,i/n),.14+e,1.1+e,.14+e,0x8a5a34,3,{fade:.6});for(const y of [.5,.92])M.box((x0+x1)/2,y,(z0+z1)/2,.07,.1,L,0xa9713f,3,{ry:atan2(x1-x0,z1-z0)})}
 fence(-28.2,54,-28.2,64);fence(-28.2,70,-28.2,82);if(typeof grange11==='function'){fence(-28.2,54,-36.6,54,.02);fence(-46.4,54,-52.4,54,.02)}else fence(-28.2,54,-52.4,54,.02);fence(-28.2,82.2,-52.4,82.2,.02)
 ;[55.2,57.6,60].forEach((z,i)=>{M.at(-31.4,0,z,-PI/2,()=>craft.pantin(M,i));wall(-31.4,z,.5,1.24,false)})
 for(const [x,z] of typeof butte12==='object'?[]:[[-46,56.2],[-43.4,55.8]])M.at(x,0,z,PI,()=>{for(const s of [-1,1])M.box(s*.55,.8,.3,.09,1.7,.09,oak,3,{rx:-.2});M.cyl(0,1.25,.05,.72,.72,.2,0xe0c27a,9,20,{rx:PI/2-.12});[[.6,0xffffff],[.45,0xc52323],[.3,0xffffff],[.15,0xc52323]].forEach(([q,c],i)=>M.cyl(0,1.25,-.07-i*.012,q,q,.02,c,0,18,{rx:PI/2-.12}));for(const [a,b] of [[.1,.2],[-.24,-.1]])M.cyl(a,1.25+b,-.4,.012,.012,.6,0xc79a63,0,4,{rx:PI/2})}),wall(x,z+.05,1.46,.8,false)
 for(const [x,z,t] of [[-29.6,80.6,.2],[-30.9,80.9,0],[-30.2,80.7,.4]])typeof foire12==='object'&&layered?foire12.botte(M,x,t===.4?.60:0,z,t,1.0,{sol:t!==.4,s:1.17}):M.box(x,.35+(t===.4?.68:0),z,1.2,.66,.7,0xe3c264,9,{ry:t});wall(-30.25,80.75,2.6,.95,false)
 M.at(-28.75,0,72.4,PI/2,()=>{for(const s of [-1,1])M.box(s*1,.7,0,.1,1.4,.1,oak,3);for(const y of [.4,1.2])M.box(0,y,0,2.1,.08,.12,oak,3);for(let i=0;i<5;i++)M.cyl(-.8+i*.4,1.15,-.1,.022,.03,2.3,[0xc52323,0xf6ead0,0x1f4d9c,0xf0b43c,0x2f8f6a][i],3,6,{rx:.12})})
 craft.board(M,-28.8,62.2,-PI/2,2.6,1.5,0x4a6d94);M.at(-28.8,0,62.2,-PI/2,()=>{M.at(0,1.5,-.07,0,()=>{M.sheet([[1.1,-.62,0],[-1.1,-.62,0],[-1.1,.62,0],[1.1,.62,0]],0xfff3d6,1,{single:true});for(let k=0;k<4;k++)for(const s of [-1,1]){M.box(s*.86,.45-k*.3,-.02,.26,.05,.01,0x5a4a44);if(k%2)M.box(s*.7,.6-k*.3,-.02,.03,.33,.01,0xb52a2a)}M.box(0,0,-.02,.5,.36,.02,0xd9a441);M.at(0,.02,-.022,0,()=>craft.sun(M,.36,0xfff3d6))})})
 for(const [x,z] of [[-30,56],[-30,79],[-46.4,79.8]])craft.lampPost(M,x,z,3)
})
const tents=[[-33.6,85.6,0xc52323,0xf6ead0],[-38.2,86.2,0x1f4d9c,0xffc84a],[-43,86,0x2f8f6a,0xf6ead0],[-47.8,85.4,0x7a2a8c,0xf0d27a]]
chantier(M=>{
 for(const [x,z,c1,c2] of tents)M.at(x,-.04,z,0,()=>{const n=16,R=1.95;for(let i=0;i<n;i++){const a=i*tau/n,b=(i+1)*tau/n,c=i%2?c1:c2,p=(q,r,y,s=0)=>[r*sin(q),y,r*cos(q),s];if(i!==n/2&&i!==n/2-1)M.sheet([p(b,R*1.04,0,.0),p(a,R*1.04,0,.0),p(a,R,2.24,.012),p(b,R,2.24,.012)].reverse(),c,9);M.sheet([p(b,R+.24,2.02,.015),p(a,R+.24,2.02,.015),p(a,R*.5,2.95),p(b,R*.5,2.95)].reverse(),c,9);M.sheet([p(b,R*.5,2.95),p(a,R*.5,2.95),p(a,.05,4.1)].reverse(),c,9);M.sheet([p(b,R+.24,2.02,.015),p(b,R+.25,1.78,.03),p((a+b)/2,R+.25,1.66,.04),p(a,R+.25,1.78,.03),p(a,R+.24,2.02,.015)],i%2?c2:c1,9)}
  M.disc(0,.08,0,R,0x5a4038,12,16);M.cyl(0,4.5,0,.035,.035,1.1,oak,3,6);M.ball(0,5.05,0,.07,.07,.07,brass,0,6);for(let k=0;k<3;k++){const u=k/3,v=(k+1)/3;M.sheet([[1.1*u,4.98-.06*u,0,.1*u],[1.1*v,4.98-.06*v,0,.1*v],[1.1*v,4.62+.2*v,0,.1*v],[1.1*u,4.62+.2*u,0,.1*u]],c1,9)}})
})
for(const [x,z] of tents)post(x,z,2.2,true)
chantier(M=>{
 for(let k=0;k<3;k++){const y=.7+k*.5,x=-50.6-k*1.1;M.box(x,y/2,68,1.1,y,17,0xb98a58,11,{fade:.7});M.box(x+.47,y+.04,68,.2,.08,17.02,0xd9a441,3)
  M.box(x-.17,y+.315,68,.36,.07,16.5,0x9a6a40,3);for(let i=0;i<9;i++)M.menu().box(x-.17,y+.14,60.2+i*1.95,.28,.28,.08,0x7a5232,3)}
 for(const y of [2.28,2.66])M.box(-53.36,y,68,.07,.11,16.2,0x8a5a34,3);for(let i=0;i<9;i++)M.box(-53.36,2.22,60+i*2,.09,1.04,.09,oak,3)
 for(let i=0;i<5;i++){const z=60+i*4;M.box(-53.4,2.7,z,.18,5.4,.18,oak,3);M.box(-49.9,2,z,.14,4,.14,oak,3)}for(let i=0;i<17;i++){const z=59.75+i*1.03,c=i%2?0xc52323:0xf6ead0;M.sheet([[-53.6,5.2,z,0],[-53.6,5.2,z+1.03,0],[-51.6,4.85,z+1.03,.02],[-51.6,4.85,z,.02]],c,9);M.sheet([[-51.6,4.85,z,.02],[-51.6,4.85,z+1.03,.02],[-49.6,4,z+1.03,.01],[-49.6,4,z,.01]],c,9);M.sheet([[-49.6,4,z,.01],[-49.6,4,z+1.03,.01],[-49.6,3.7,z+1.03,.03],[-49.6,3.55,z+.5,.04],[-49.6,3.7,z,.03]],i%2?0xf6ead0:0xc52323,9)}
 M.at(-49.9,1.3,68,-PI/2,()=>craft.banner(M,0,.1,1.7,.9,0x1f4d9c,m=>craft.sun(m,.7)))
})
wall(-52.05,68,4,17.1)
let quintain=null
const ecuQuintaine=A=>{
 const Y=[.50,.452,.35,.20,.05,-.10,-.24,-.37,-.48,-.56,-.62],large=y=>y>-.10?.42:.42*sqrt(max(0,1-((-.10-y)/.525)**1.75)),U=[-1,-.86,-.52,-.13,.13,.52,.86,1],creux=x=>-.05-.085*(1-(x/.46)**2)
 const N=x=>{const q=.085*2*x/.2116,l=hypot(q,1);return [q/l,0,-1/l]}
 for(const [dos,e] of [[1,0],[-1,.032]])for(let j=0;j<Y.length-1;j++)for(let i=0;i<U.length-1;i++){
  const y0=Y[j],y1=Y[j+1],bord=i===0||i===U.length-2||j===0,croix=i===3||j===3,c=dos<0?0x8a5a34:bord||croix?0xf0c860:0xb52a2a;A.color(c);const n=A.n
  for(const [y,u] of [[y0,U[i]],[y0,U[i+1]],[y1,U[i+1]],[y1,U[i]]]){const x=u*large(y),v=N(x);A.vert(x,y,creux(x)+e,v[0]*dos,0,v[2]*dos,x,y,dos<0?3:0)}
  if(dos>0){A.tri(n,n+1,n+2);A.tri(n,n+2,n+3)}else{A.tri(n,n+2,n+1);A.tri(n,n+3,n+2)}}
 A.color(0xc9a24a);const T9=[];for(const y of Y)T9.push([-large(y),y]);for(const y of [...Y].reverse().slice(1))T9.push([large(y),y]);for(let i=0;i<T9.length;i++){const p=T9[i],q=T9[(i+1)%T9.length],l=hypot(q[0]-p[0],q[1]-p[1]);if(l<.002)continue;const nx=(q[1]-p[1])/l,ny=-(q[0]-p[0])/l,n=A.n;for(const [w,e] of [[p,0],[q,0],[q,.032],[p,.032]])A.vert(w[0],w[1],creux(w[0])+e,nx,ny,0,0,0,0);A.tri(n,n+1,n+2);A.tri(n,n+2,n+3);A.tri(n,n+2,n+1);A.tri(n,n+3,n+2)}
}
works.push(()=>{const M=new Mason();chantierPost(M);M.build(town);const A=new Mason();A.box(.1,0,0,2.7,.14,.14,0x8a5a34,3);A.cyl(0,0,0,.14,.14,.26,iron,0,10);A.at(-1.25,-.15,0,-PI/2,()=>ecuQuintaine(A));A.cyl(1.35,-.34,0,.014,.014,.62,0xb89a64,9,7);A.lathe(1.35,-1.12,0,[[.0,0],[.11,.012],[.19,.075],[.222,.18],[.215,.30],[.165,.41],[.085,.475],[.045,.50],[.085,.565],[.055,.60],[0,.605]],0xc9a765,9,18);A.lathe(1.35,-.62,0,[[.044,-.02],[.064,-.010],[.064,.012],[.044,.022]],0x8f6d3e,9,12);for(let k=0;k<5;k++)A.box(1.35+.217*sin(k*.32-.64),-.86+.012*(k%2),-.217*cos(k*.32-.64),.05,.012,.012,0x6b4a2c,0,{ry:.64-k*.32,rz:.5})
 quintain=group(town,-38.2,1.72,68);A.build(quintain)})
const chantierPost=M=>{M.cyl(-38.2,.85,68,.09,.14,1.7,0x7a4d2c,3,9);M.box(-38.2,.08,68,1.1,.16,.2,oak,3);M.box(-38.2,.08,68,.2,.16,1.1,oak,3)}
const stabled=[]
works.push(()=>{for(const [x,z,h,kind,cape] of [[-32.1,79.2,2.75,'bai','aurore'],[-34.3,79.4,3.45,'blanc','tournoi']]){const g=group(town,x,0,z);g.rotation.y=h;g.userData.q='lices';stabled.push(Object.assign(steedMesh(kind,g,{cape}),{g,x,z,h,next:2+x%2}))}})
chantier(M=>{
 M.box(-33.8,.95,80.6,4.4,.1,.1,oak,3);for(const x of [-35.9,-33.8,-31.7])M.box(x,.5,80.6,.12,1,.12,oak,3);M.box(-33.8,.3,81.2,2.6,.5,.6,0x9a6236,11);M.box(-33.8,.55,81.2,2.4,.08,.44,0xe3c264,9)
})
meuble(-32.1,79.2,.72,2.2,2.75);meuble(-34.3,79.4,.72,2.2,3.45)
let sails=null
works.push(()=>{if(typeof moulin11==='function'){sails=moulin11();return}
 const M=new Mason();M.ball(-66,-1,92,13,4.6,11,0x86a94c,8,18,{shade:.2});M.at(-66,3.2,92,.85,()=>{M.lathe(0,0,0,[[2.3,-1],[2.2,0],[1.75,3.8],[1.55,5.6],[1.75,5.8]],0xf4e6cc,1,16,{fade:.7});M.lathe(0,5.8,0,[[1.95,-.1],[1.6,.5],[.8,1.8],[.05,2.5]],0x9a4a3a,4,14);M.box(0,1,-2.05,.9,1.9,.3,0x28506f,11);for(const y of [3.4,4.8])M.box(0,y,-1.72,.5,.6,.2,0x6f7d92,0,{glow:.8});M.cyl(0,5.7,-1.88,.12,.12,1.26,oak,3,8,{rx:PI/2})});M.build(town,{cast:false})
 const S=new Mason();for(let k=0;k<4;k++)S.at(0,0,0,0,()=>{S.box(0,2.3,0,.13,4.6,.1,oak,3);S.box(.46,2.7,0,.05,3.6,.05,oak,3);S.box(.86,2.7,0,.05,3.6,.05,oak,3);for(let i=0;i<8;i++)S.box(.46,.95+i*.5,0,.86,.05,.05,oak,3);S.sheet([[.08,.95,.03,.0],[.86,.95,.03,.03],[.86,4.45,.03,.03],[.08,4.45,.03,.0]],0xf8efdc,9)},{rz:k*PI/2});const h=group(town,-66,8.9,92);h.rotation.y=.85;const g=group(h,0,0,-2.45);S.build(g,{cast:false});sails=g})
//@@ gens.js
'use strict'
const skins=[0xfbd3b0,0xf0bd8c,0xd9a06c,0xb0704a,0x7d4a2e,0x5c3524],hairs=[0x3a2418,0x7a4a26,0xc98a3c,0xb5482a,0x30272b,0xb9b4ae,0xe8cf8a]
const blush=c=>mixColor(c,0xe8705a,.24)
function person(M,o){
 const s=o.skin??skins[0],hair=o.hair??hairs[0],top=o.top??0x3f7257,low=o.low??0x4a3a33,shoe=o.shoe??0x4a2f22,trim=o.trim??mixColor(top,0xfff0c8,.5),B=o.belly||0,on=(id,x,y,z)=>{M.limb=[x||0,y||0,z||0,id]}
 const cloth=grain.toile,q=o.light?.5:o.fine?1:.84,S=n=>max(5,Math.round(n*q))
 const hip=.5,sit=o.sit
 for(const [id,f] of [[4,-1],[5,1]]){
  on(sit?0:id,f*.1,hip,0)
  if(sit){M.lathe(f*.11,.5,-.02,[[.1,0],[.095,.34]],low,cloth,S(9),{rx:-PI/2});M.lathe(f*.11,.1,-.36,[[.075,0],[.09,.42]],low,cloth,S(9));M.ball(f*.11,.075,-.42,.088,.072,.15,shoe,0,S(9))}
  else{if(o.robe===undefined)M.lathe(f*.1,.07,0,[[.078,0],[.085,.2],[.112,.44]],low,cloth,S(9),{fade:.8});else M.lathe(f*.1,.05,0,[[.07,0],[.07,.3]],shoe,0,S(7));M.ball(f*.1,.066,-.05,.09,.07,.155,shoe,0,S(9));if(o.boots)M.lathe(f*.1,.06,0,[[.095,0],[.1,.2],[.112,.22],[.1,.25]],shoe,0,S(9))}
 }
 on(0)
 if(o.robe!==undefined&&!sit)M.lathe(0,0,0,[[.36+B*.3,.1],[.35+B*.3,.14],[.3+B*.4,.32],[.215+B*.6,.56],[.19+B*.5,.64]],o.robe,cloth,S(16),{sz:.9,fade:.72});if(o.robe!==undefined&&!sit)M.lathe(0,0,0,[[.352+B*.3,.12],[.372+B*.3,.15],[.355+B*.3,.2]],trim,cloth,S(16),{sz:.9})
 M.lathe(0,0,0,[[.2+B*.5,sit?.42:.46],[.225+B,.52],[.2+B*.9,.64],[.222+B*.35,.83],[.2,.95],[.12,1.03],[.075,1.06]],top,cloth,S(16),{sz:.82+B*.6,fade:.84})
 if(o.robe===undefined&&!o.short)M.lathe(0,0,0,[[.262+B*.7,.35],[.27+B*.7,.37],[.225+B,.53]],top,cloth,S(16),{sz:.84,fade:.8})
 M.lathe(0,0,0,[[.2+B*.96,.575],[.224+B*.96,.585],[.224+B*.96,.63],[.2+B*.96,.64]],o.belt??0x5a2f2a,0,S(16),{sz:.84+B*.6});M.box(0,.607,-.19-B*1.3,.075,.07,.03,brass)
 M.lathe(0,0,0,[[.12,.985],[.152,1.0],[.135,1.055],[.085,1.075]],trim,cloth,S(14),{sz:.88})
 if(o.apron){const c=o.apron;for(let i=0;i<3;i++){const e=[[.95,.13,.172],[.83,.17,.196],[.72,.18,.192],[.64,.185,.2]],p=(k,f)=>[f*e[k][1],e[k][0],-e[k][2]-B*mix(.4,1.4,k/3)+.035*0];M.sheet([p(i,-1),p(i,1),p(i+1,1),p(i+1,-1)],c,cloth,{single:true})}const w=o.robe!==undefined?[.24,.35]:[.21,.262];M.sheet([[-.19,.6,-.205-B*1.32],[.19,.6,-.205-B*1.32],[w[0],.2,-w[1]-B*.5],[-w[0],.2,-w[1]-B*.5]],c,cloth,{single:true})}
 if(o.stripes)for(let i=0;i<5;i++){const y=.68+i*.062;M.lathe(0,0,0,[[mix(.206,.226,ease(i/3))+(i===4?-.004:0),y],[mix(.21,.226,ease(i/3)),y+.026]],o.stripes,cloth,S(16),{sz:.835})}
 if(o.cape){M.lathe(0,0,0,[[.34,.3],[.3,.6],[.25,.86],[.16,1.02]],o.cape,cloth,S(12),{arc:PI*1.15,from:PI*.425,sz:.95,fade:.8});M.lathe(0,0,0,[[.338,.3],[.298,.6],[.248,.86],[.158,1.02]].reverse(),mixColor(o.cape,0,.35),cloth,S(12),{arc:PI*1.15,from:PI*.425,sz:.95});M.ball(0,1.0,-.15,.035,.035,.03,gold,0,6)}
 if(o.scarf)M.lathe(0,0,0,[[.11,1.0],[.155,1.02],[.15,1.08],[.1,1.1]],o.scarf,cloth,S(12),{sz:.92})
 if(o.bag){M.box(.27+B,.52,.04,.1,.2,.2,0x8a5632,0,{soft:.2});M.box(.0,.8,-.0,.045,.72,.41,0x6a4027,0,{rz:.62})}
 for(const [id,f] of [[2,-1],[3,1]]){
  on(id,f*.225,.94,0);const u=f*.07;M.at(f*.225,.94,0,0,()=>{M.lathe(0,-.3,0,[[.056,0],[.07,.08],[.086,.24],[.07,.32],[0,.35]],o.sleeves??top,cloth,S(9),{sx:1});M.lathe(0,-.315,0,[[.05,0],[.066,.012],[.062,.04]],trim,cloth,S(9));M.lathe(0,-.4,0,[[.042,0],[.046,.1]],s,0,S(7));M.ball(0,-.42,-.008,.058,.066,.058,s,0,S(8));M.ball(-f*.03,-.4,-.05,.02,.035,.022,s,0,5)},{rz:f*.16})
 }
 if(o.held)props[o.held]?.(M,on)
 on(1,0,1.06,0);const y=1.34,face=mixColor(s,0xffffff,.03)
 M.lathe(0,1.02,0,[[.075,0],[.07,.1]],s,0,S(8));M.ball(0,y,0,.268,.282,.262,face,0,S(18));for(const f of [-1,1]){M.ball(f*.268,y-.015,.01,.04,.062,.045,s,0,S(7));M.ball(f*.152,y-.07,-.203,.052,.032,.02,blush(s),0,S(9))}
 M.ball(0,y-.045,-.268,.036,.036,.045,mixColor(s,0xe0604a,.16),0,S(8))
 for(const f of [-1,1])M.box(f*.1,y+.098,-.243,.084,.02,.026,o.brow??hair,0,{rz:-f*(o.frown??.12),ry:f*.35})
 const mouth=0x8a3a34;if(o.laugh){M.ball(0,y-.128,-.232,.052,.036,.022,mouth,0,S(8));M.ball(0,y-.115,-.248,.038,.012,.012,0xffffff,0,6)}else{M.box(0,y-.132,-.243,.046,.014,.016,mouth);for(const f of [-1,1])M.box(f*.036,y-.124,-.238,.034,.014,.016,mouth,0,{rz:f*.5})}
 coiffure(M,o,hair,y,S);chapeau(M,o,y,S)
 on(6,0,1.06,0);const eye=o.eye??0x2a1d1a;for(const f of [-1,1]){const at={sway:y+.02};M.ball(f*.1,y+.02,-.236,.033,.047,.024,eye,0,S(9),{...at,ry:0});M.ball(f*.1-.01,y+.036,-.258,.0115,.013,.007,0xffffff,0,5,at)}
 on(0);return M
}
function coiffure(M,o,c,y,S){
 const h=o.style??'court',cap=(a=1.55,k=1.055,rx=.16)=>M.ball(0,y+.012,.012,.268*k,.285*k,.264*k,c,0,S(16),{cap:a,rx,shade:.22})
 const lock=(x,Y,z,r,k=1)=>M.ball(x,Y,z,r,r*k,r,c,0,S(8),{shade:.28})
 const hidden=['coiffe','fichu','capuche','toque','casque'].includes(o.hat),under=['beret','paille','bonnet','heraut'].includes(o.hat)
 const fringe=(n,w,Y,r,k)=>{if(!hidden)for(let i=0;i<n;i++){const x=-w+i*2*w/(n-1);lock(x,y+(under?.135:Y)-.35*x*x,-sqrt(max(.01,.0655-x*x*.86))+.012,under?.052:r,k)}}
 if(typeof coupes==='object'&&coupes[h])coupes[h](M,o,c,y)
 else if(h==='chauve'){for(let i=0;i<9;i++){const a=PI*.54+i*PI*.92/8;M.ball(.252*sin(a),y-.03,-.25*cos(a),.05,.075,.05,c,0,7,{shade:.2})}}
 else{
  if(!hidden||h==='long'||h==='carre')cap(h==='boucle'?1.4:1.5)
  if(h==='court')fringe(5,.17,.2,.066,.8)
  if(h==='carre'){for(let i=0;i<9;i++){const a=PI*.36+i*PI*1.28/8;lock(.265*sin(a),y-.085,-.262*cos(a),.09,1.5)}fringe(5,.17,.19,.062,.9)}
  if(h==='chignon'){lock(0,y+.25,.17,.13);fringe(4,.15,.2,.06,.8)}
  if(h==='queue'){for(let i=0;i<6;i++)lock(0,y+.12-i*.09,.27+.07*sin(i*.7),.095-.009*i,1.1);fringe(4,.15,.2,.062,.8)}
  if(h==='boucle')for(let i=0;i<30;i++){const a=i*2.4,b=.25+1.32*sqrt(i/30);if(cos(a)*sin(b)>.66||under&&b<1)continue;lock(.29*sin(b)*sin(a),y+.03+.3*cos(b),-.285*sin(b)*cos(a),.082)}
  if(h==='tresses'){for(const f of [-1,1])for(let i=0;i<6;i++)lock(f*(.255-.012*i),y-.09-i*.075,-.1-.012*i,.052-.003*i,1.05);fringe(5,.17,.19,.062,.8)}
  if(h==='long'){M.ball(0,y-.17,.12,.255,.36,.16,c,0,S(12),{shade:.34});for(const f of [-1,1])for(let i=0;i<4;i++)lock(f*.255,y-.04-i*.085,-.03+.02*i,.062,1.2);fringe(4,.14,.2,.064,.8)}
 }
 const b=o.beard;if(!b)return
 const bc=o.beardColor??c;if(typeof barbes==='object'&&barbes[b]){barbes[b](M,bc,y);return}
 if(b==='moustache'||b==='pleine')for(const f of [-1,1]){M.ball(f*.05,y-.092,-.256,.058,.026,.028,bc,0,S(8),{rz:-f*.25});M.ball(f*.1,y-.096,-.243,.03,.018,.02,bc,0,6,{rz:f*.4})}
 if(b!=='moustache'){for(let i=0;i<9;i++){const a=-1.15+i*2.3/8;M.ball(.235*sin(a),y-.16-.05*cos(a),-.225*cos(a),.066,.072,.05,bc,0,S(8),{shade:.15})}M.ball(0,y-.235,-.19,.1,b==='longue'?.2:.075,.062,bc,0,S(8));if(b==='longue')M.ball(0,y-.36,-.2,.075,.15,.045,bc,0,S(8),{shade:.2})}
}
function chapeau(M,o,y,S){
 const c=o.hatColor??0x7a2a2a,h=o.hat
 if(!h)return
 if(h==='paille'){M.lathe(0,y+.13,0,[[.46,-.025],[.45,.0],[.29,.035],[.27,.12],[.2,.2],[0,.215]],0xe6c36a,9,S(18));M.lathe(0,y+.165,0,[[.303,0],[.298,.055]],c,9,S(18))}
 if(h==='beret'&&peau19){minois19.beret(M,c);return}
 if(h==='beret'){M.ball(.05,y+.225,.02,.31,.1,.29,c,9,S(14),{rz:-.16});M.lathe(0,y+.14,0,[[.279,0],[.284,.05]],mixColor(c,0,.25),9,S(16));M.ball(.05,y+.33,.02,.024,.024,.024,c,0,5)}
 if(h==='toque'){M.lathe(0,y+.14,0,[[.272,0],[.276,.1]],0xffffff,9,S(16));for(let i=0;i<7;i++){const a=i*tau/7;M.ball(.16*sin(a),y+.33,.16*cos(a),.14,.13,.14,0xffffff,9,S(8))}M.ball(0,y+.38,0,.19,.12,.19,0xffffff,9,S(10))}
 if(h==='capuche'){M.ball(0,y+.0,.045,.325,.345,.31,c,9,S(18),{cap:2.24,rx:1.22,shade:.2});M.lathe(0,1.0,.02,[[.3,-.02],[.27,.06],[.17,.12]],c,9,S(14));M.lathe(0,y+.2,.24,[[.1,0],[.06,.12],[0,.2]],c,9,S(8),{rx:1.2})}
 if(h==='coiffe'){M.ball(0,y+.03,.03,.3,.31,.295,0xfdf8ee,9,S(16),{cap:1.62,rx:.6,shade:.15});M.lathe(0,y+.115,.02,[[.28,-.02],[.312,.0],[.285,.03]],0xfdf8ee,9,S(18),{rx:.5})}
 if(h==='fichu'){M.ball(0,y+.03,.02,.3,.312,.295,c,9,S(16),{cap:1.66,rx:.52,shade:.15});for(const f of [-1,1])M.ball(f*.07,y-.12,.3,.06,.09,.03,c,9,6,{rz:f*.5})}
 if(h==='bonnet'&&peau19){minois19.bonnet(M,c,{bord:o.trim??0xf6ead0});return}
 if(h==='bonnet'){M.ball(0,y+.06,.01,.29,.3,.28,c,9,S(16),{cap:1.35,shade:.1});M.lathe(0,y+.1,0,[[.29,0],[.305,.03],[.29,.07]],o.trim??0xf6ead0,9,S(16));M.ball(0,y+.39,.0,.055,.055,.055,o.trim??0xf6ead0,9,7)}
 if(h==='casque'){M.lathe(0,y+.1,0,[[.42,-.02],[.4,.02],[.29,.05],[.275,.15],[.18,.24],[.05,.275],[0,.3]],0xaebbd0,0,S(18));M.lathe(0,y+.15,0,[[.292,-.012],[.3,0],[.29,.012]],brass,0,S(16))}
 if(h==='heraut'){M.ball(0,y+.2,.0,.3,.13,.28,c,9,S(14),{rx:-.1});M.lathe(0,y+.15,0,[[.36,-.012],[.37,0],[.28,.035]],c,9,S(16),{rz:.1});for(let i=0;i<6;i++)M.ball(.22+.05*i,y+.27+.035*i-.014*i*i,.1+.06*i,.07-.006*i,.03,.09,0xffffff,6,6)}
 if(h==='fleurs')for(let i=0;i<13;i++){const a=i*tau/13;M.ball(.27*sin(a),y+.165+.012*(i%2),-.262*cos(a),.052,.045,.052,i%3?pick(palette.fleur,i):0x5f8f3f,0,6)}
}
const props={
 panier(M,on){on(2,-.225,.94,0);M.lathe(-.31,.36,-.02,[[.1,0],[.15,.1],[.155,.13],[.13,.12]],0xb98a4c,9,10);M.lathe(-.31,.4,-.02,[[.13,.0],[.135,.18],[.1,.2]],0xb98a4c,9,8,{arc:.4,from:1.4});for(let i=0;i<5;i++)M.ball(-.31+.07*sin(i*1.3),.49,-.02+.07*cos(i*1.3),.045,.045,.045,i%2?0xd8483c:0xf0b43c,0,6)},
 pain(M,on){on(2,-.225,.94,0);for(let i=0;i<3;i++)M.ball(-.3+i*.05,.56,-.12,.042,.042,.26,0xcf8a3f,0,8,{rx:.5+.1*i})},
 balai(M,on){on(3,.225,.94,0);M.cyl(.3,.62,-.1,.018,.018,1.25,0xa9713f,3,6,{rx:.12});M.lathe(.3,.0,-.02,[[.11,-.05],[.08,.14],[.03,.2]],0xe0b85a,9,8)},
 marteau(M,on){on(3,.225,.94,0);M.cyl(.285,.5,-.16,.018,.018,.34,0x7a4d2c,3,6,{rx:PI/2});M.box(.285,.5,-.34,.08,.14,.08,0x6b7590)},
 luth(M,on){on(0);M.ball(.02,.78,-.25,.17,.21,.1,0xc07a3c,3,12,{rz:-.9});M.cyl(.02,.78,-.335,.055,.055,.01,0x4a2a1c,0,12,{rx:PI/2});M.box(-.27,.99,-.24,.36,.045,.04,0x6a4027,3,{rz:-.72});M.box(-.42,1.12,-.24,.09,.07,.03,0x6a4027,3,{rz:-.72});for(let i=0;i<4;i++)M.box(-.1,.86+.012*i,-.345,.5,.003,.003,0xffffff,0,{rz:-.72})},
 canne(M,on){on(3,.225,.94,0);M.cyl(.33,.98,-.62,.012,.02,2.1,0x9a6a3c,3,6,{rx:-.95});M.box(.33,1.0,-1.66,.004,1.9,.004,0xffffff)},
 livre(M,on){on(2,-.225,.94,0);M.box(-.27,.52,-.1,.05,.2,.16,0x7d2b25);M.box(-.24,.52,-.1,.02,.18,.14,0xfff3d6)},
 hallebarde(M,on){on(3,.225,.94,0);M.cyl(.33,1.05,-.06,.02,.022,2.15,0x7a4d2c,3,6);M.lathe(.33,2.1,-.06,[[.05,0],[.04,.1],[0,.36]],0xd6e2f0,0,4);M.sheet([[.34,2.12,-.08],[.34,2.0,-.36],[.34,1.78,-.34],[.34,1.9,-.08]],0xd6e2f0,0);M.ball(.33,1.94,-.06,.05,.06,.05,0xb52a2a,9,6)},
 seau(M,on){on(2,-.225,.94,0);M.lathe(-.31,.2,-.02,[[.09,0],[.12,.2],[.13,.21]],0x9a6a3c,11,10);M.disc(-.31,.38,-.02,.11,0x5fa8c4,0,10);M.box(-.31,.46,-.02,.012,.12,.2,iron)},
 lanterne(M,on){on(3,.225,.94,0);M.cyl(.3,.46,-.02,.008,.008,.12,iron,0,4);M.lathe(.3,.22,-.02,[[.06,0],[.07,.16]],0xffdf9a,0,6,{glow:1.3});M.lathe(.3,.38,-.02,[[.09,0],[.02,.07]],iron,0,6)},
 fleurs(M,on){on(2,-.225,.94,0);M.lathe(-.27,.44,-.12,[[.02,0],[.075,.16]],0xffffff,9,8,{rx:-.4});for(let i=0;i<9;i++)M.ball(-.27+.07*sin(i*2.4),.63+.02*(i%3),-.2+.07*cos(i*2.4),.042,.042,.042,i%4===3?0x5f8f3f:pick(palette.fleur,i),0,6)},
 fanion(M,on){on(3,.225,.94,0);M.cyl(.32,.98,-.04,.014,.014,1.3,0x7a4d2c,3,5);M.sheet([[.32,1.6,-.04],[.32,1.36,-.04],[.32,1.42,.36]],0xc52323,9)},
 filet(M,on){on(0);for(let i=0;i<7;i++)M.sheet([[-.2+i*.06,1.0,.1],[-.19+i*.06,1.0,.1],[-.25+i*.08,.42,.27],[-.26+i*.08,.42,.27]],0x6f8f8a,9);for(let i=0;i<6;i++)M.box(0,.5+i*.09,.24-i*.025,.42-.02*i,.01,.01,0x6f8f8a)},
 epee(M,on){on(0);M.at(-.24,.55,.05,0,()=>{M.lathe(0,-.5,0,[[0,0],[.028,.06],[.034,.5]],0x5a2f2a,0,8);M.box(0,.03,0,.17,.03,.04,brass);M.cyl(0,.12,0,.02,.02,.14,0x3a2a24,0,6);M.ball(0,.21,0,.032,.032,.032,brass,0,6)},{rx:-.5,rz:-.14})}}
const folk=[]
const at=(phi,r,off=0)=>{const p=spotAt(phi,r);return [p.x+off*cos(phi),p.z-off*sin(phi)]}
const citizens=[
 {id:'odile',name:'Dame Odile',job:'tailleuse',at:at(-1.16,.4,.5),turn:-1.16,do:'attend',spec:{skin:skins[1],hair:hairs[3],style:'chignon',top:0x7a2a8c,robe:0x7a2a8c,trim:0xf6ead0,apron:0xf6ead0,scarf:0xf6c244},lines:['Je brode les blasons moi-même. Trois gestes dans l\u2019arène, une figure sur la cape.','Le velours pardonne tout, sauf la pluie.']},
 {id:'garin',name:'Maître Garin',job:'forgeron',at:at(1.16,.42,-.5),turn:1.16,do:'martele',spec:{skin:skins[2],hair:hairs[4],style:'chauve',beard:'pleine',top:0xb9a184,low:0x3a3a48,apron:0x5a3a2c,belly:.05,held:'marteau',sleeves:0xb9a184,frown:.3},lines:['Le fer ne ment jamais. Le manche, parfois.','Une lame solaire ? Elle choisit son matin, pas son maître.']},
 {id:'isaure',name:'S\u0153ur Isaure',job:'heaumière',at:at(2.3,.4,.4),turn:2.3,do:'attend',spec:{skin:skins[4],hair:hairs[4],style:'tresses',top:0x2a6fb0,robe:0x2a6fb0,trim:0xf6ead0,hat:'coiffe'},lines:['On salue le cimier avant de saluer le chevalier.','Le heaume du loup ? Je l\u2019ai forgé une nuit de pleine lune.']},
 {id:'aubin',name:'Aubin',job:'héraut',at:at(-2.3,.4,.6),turn:-2.3,do:'attend',spec:{skin:skins[0],hair:hairs[2],style:'court',top:0xb52a2a,low:0xf6ead0,trim:0xffd97a,hat:'heraut',hatColor:0xb52a2a,cape:0xffc84a},lines:['Ton nom, tes victoires, et ceux qui passent par ici : tout est au Registre.']},
 {id:'basile',name:'Basile',job:'oiseleur',at:at(-1.97,.4,.35),turn:-1.97,do:'attend',spec:{skin:skins[1],hair:hairs[5],style:'boucle',beard:'moustache',top:0x2f8f6a,low:0x5a4a33,trim:0xf6ead0,scarf:0xf0a03c,belly:.03},lines:['Ils te choisissent autant que tu les choisis.','Le dragonnet ne mord pas. Il réchauffe.']},
 {id:'perrine',name:'Perrine',job:'boulangère',at:at(1.97,-.85,-.2),turn:1.97,do:'balaie',spec:{skin:skins[0],hair:hairs[2],style:'chignon',top:0xf6ead0,robe:0xd98a3c,apron:0xffffff,hat:'toque',held:'balai',belly:.05,laugh:true},lines:['Sors-moi donc cette lame du pain, chevalier !','La brioche du matin, c\u2019est la vraie victoire.']},
 {id:'colas',name:'Colas',job:'maraîcher',at:[9.5,54.0],turn:2.55+PI*0,do:'attend',spec:{skin:skins[2],hair:hairs[0],style:'court',top:0x5f8f3f,low:0x6a4a33,hat:'paille',hatColor:0xc52323,apron:0xd9bf8e},lines:['Mes pommes sont rouges comme le rival, et bien plus douces.','Un tonneau bien lancé vaut trois discours.']},
 {id:'jehanne',name:'Jehanne',job:'potière',at:[13.4,60.7],turn:1.95,do:'attend',spec:{skin:skins[3],hair:hairs[4],style:'queue',top:0xb9603c,robe:0x8a4a33,apron:0xd9b795,sleeves:0xb9603c},lines:['Une cruche se casse, une promesse aussi. Je répare les cruches.']},
 {id:'thibaud',name:'Thibaud',job:'fromager',at:[-7.55,33.3],turn:-PI/2,do:'attend',spec:{skin:skins[0],hair:hairs[1],style:'court',beard:'moustache',top:0x1f4d9c,low:0x4a3a33,apron:0xf6ead0,hat:'beret',hatColor:0x28406f,belly:.07},lines:['Celui-ci a trois ans de cave. Plus que ton rival n\u2019a de patience.']},
 {id:'mahaut',name:'Mahaut',job:'fleuriste',at:[6.3,36.1],turn:0,do:'attend',spec:{skin:skins[1],hair:hairs[3],style:'long',top:0xf6ead0,robe:0xd8587a,hat:'fleurs',held:'fleurs',laugh:true},lines:['Une fleur au cimier, ça n\u2019a jamais fait perdre un duel.','Les tilleuls sentent bon le soir. Reviens à la tombée du jour.']},
 {id:'florimond',name:'Florimond',job:'barde',at:[3.6,62.2],turn:2.5,do:'joue',spec:{skin:skins[3],hair:hairs[4],style:'boucle',top:0x7a2a8c,low:0xf6c244,trim:0xf6c244,hat:'beret',hatColor:0x7a2a8c,held:'luth',cape:0x2f7391,laugh:true},lines:['Je chante tes victoires. Pour tes défaites, je prends un supplément.','Un couplet sur ton panache ? Il se balance en mesure !']},
 {id:'garde1',name:'Hermine',job:'garde',at:[-4.6,83.0],turn:0,do:'garde',spec:{skin:skins[2],hair:hairs[1],style:'tresses',top:0x1f4d9c,low:0x3a3f55,trim:gold,hat:'casque',held:'hallebarde',boots:true,frown:.2},lines:['L\u2019hôtel de ville garde les coupes du Tournoi. On ne touche pas.']},
 {id:'garde2',name:'Eudes',job:'garde',at:[2.25,81.85],turn:0,do:'garde',spec:{skin:skins[0],hair:hairs[0],style:'court',beard:'pleine',top:0xb52a2a,low:0x3a3f55,trim:gold,hat:'casque',held:'hallebarde',boots:true},lines:['Il ne se passe jamais rien, ici. Sauf quand tu arrives.']},
 {id:'anselme',name:'Anselme',job:'ancien champion',at:[-6.2,77.05],turn:.5,do:'assis',spec:{skin:skins[1],hair:0xf0ece4,style:'chauve',beard:'longue',beardColor:0xf0ece4,brow:0xf0ece4,top:0x59627a,low:0x4a4a55,sit:true,cape:0x7a2a2a},lines:['Le petit chevalier de la fontaine ? Il a éteint un incendie. Ne demande pas comment.','Regarde les pieds de ton rival, jamais ses yeux.','Quand le soleil descend dans l\u2019arène, c\u2019est que les deux souffrent.']},
 {id:'nine',name:'Nine',job:'lavandière',path:[[-1.4,38],[.6,45],[-4.4,54.5]],spec:{skin:skins[2],hair:hairs[0],style:'carre',top:0xf6ead0,robe:0x2f7391,hat:'fichu',hatColor:0xe0702f,held:'panier'},lines:['Tu marches comme quelqu\u2019un qui a gagné quelque chose.','Du linge aux fenêtres, c\u2019est le drapeau des braves.']},
 {id:'guilhem',name:'Guilhem',job:'colporteur',path:[[1.6,47],[2.2,54.5],[6.4,58.2],[2.4,56]],spec:{skin:skins[0],hair:hairs[1],style:'court',beard:'pleine',top:0x8a5a2c,low:0x5a4a33,hat:'capuche',hatColor:0x6a4a2c,bag:true,boots:true},lines:['Mon cousin parie toujours sur le rouge. Il est ruiné.','On dit qu\u2019il y a douze plumes d\u2019or cachées dans la ville.']},
 {id:'ysee',name:'Ysée',job:'savante',path:[[4,71.5],[7.6,69],[4.6,64.4],[8.4,66.4]],spec:{skin:skins[4],hair:hairs[4],style:'long',top:0x28506f,robe:0x28506f,trim:0xf6c244,held:'livre',cape:0x5a3a6a},lines:['L\u2019horloge du beffroi donne l\u2019heure de ton monde, pas du nôtre.','Le rival apprend tes habitudes. Change-les.']},
 {id:'bertrande',name:'Bertrande',job:'porteuse d\u2019eau',path:[[-4.6,69.4],[-7.4,66.6],[-3.6,62.4]],spec:{skin:skins[1],hair:hairs[6],style:'tresses',top:0x3f7257,robe:0x3f7257,apron:0xf6ead0,held:'seau'},lines:['Vingt seaux par jour. Et toi, combien de charges ?']},
 {id:'milo',name:'Milo',job:'gamin',size:.72,run:true,path:[[-3.4,71.6],[3.6,71.8],[4.2,63.8],[-3.8,63.2]],spec:{skin:skins[3],hair:hairs[4],style:'boucle',top:0xe0702f,low:0x4a5a6a,held:'fanion',laugh:true},lines:['Quand je serai grand, je serai toi !','Saute par-dessus un tonneau, pour voir !']},
 {id:'lison',name:'Lison',job:'gamine',size:.7,run:true,path:[[-3.8,63.2],[-3.4,71.6],[3.6,71.8],[4.2,63.8]],spec:{skin:skins[0],hair:hairs[2],style:'tresses',top:0xd8587a,robe:0xd8587a,laugh:true},lines:['Milo triche. Il court avec un drapeau.','Tu as vu mon chat ? Il s\u2019appelle Moustique.']},
 {id:'goulven',name:'Goulven',job:'pêcheur',at:[48.2,77.5],turn:PI-.25,do:'peche',spec:{skin:skins[2],hair:0xd9d4cc,style:'court',beard:'pleine',top:0xf6ead0,stripes:0x28506f,low:0x28406f,hat:'bonnet',hatColor:0xc52323,held:'canne',boots:true},lines:['La mer donne à qui sait attendre. Ferre quand le bouchon plonge, pas avant.','Au crépuscule, des poissons que le jour ne voit jamais.']},
 {id:'rozenn',name:'Rozenn',job:'poissonnière',at:[29.0,50.65],turn:-PI/2,do:'attend',spec:{skin:skins[0],hair:hairs[3],style:'carre',top:0x5fa8c4,robe:0x28506f,apron:0xf6ead0,hat:'fichu',hatColor:0xf6c244,belly:.05,laugh:true},lines:['Fraîche, ma sardine ! Plus fraîche que ton armure !']},
 {id:'maelle',name:'Maëlle',job:'capitaine',at:[34.6,65.3],turn:-PI*.75,do:'attend',spec:{skin:skins[4],hair:hairs[4],style:'queue',top:0x28406f,low:0xf6ead0,trim:gold,hat:'heraut',hatColor:0x1f2f55,held:'epee',boots:true,cape:0xc52323},lines:['La Belle Enclume part quand la marée le dit. Et la marée est bavarde.','J\u2019ai vu des arènes sur trois mers. Aucune n\u2019a ces reflets sur les casques.']},
 {id:'yann',name:'Yann',job:'docker',path:[[30.6,57],[31.6,71],[30.4,79]],spec:{skin:skins[3],hair:hairs[0],style:'court',top:0x8a5a2c,low:0x4a4a55,held:'filet',boots:true},lines:['Un tonneau, ça se lance avec les hanches.','La barre de la saline se lève quand on approche. Monte donc : il y a un hamac.']},
 {id:'brune',name:'Dame Brune',job:'maîtresse d\u2019armes',at:[-33.4,70.6],turn:PI/2,do:'garde',spec:{skin:skins[3],hair:hairs[4],style:'queue',top:0x7a2a2a,low:0x3a3f55,trim:0xd6e2f0,held:'epee',boots:true,scarf:0xf6ead0,frown:.28},lines:['La quintaine tourne aussi vite que ta mauvaise foi. Vise le c\u0153ur de l\u2019écu.','Bloquer, c\u2019est bien. Bloquer au dernier moment, c\u2019est mieux.']},
 {id:'martin',name:'Martin',job:'palefrenier',at:[-33.9,77.8],turn:2.6,do:'balaie',spec:{skin:skins[1],hair:hairs[1],style:'court',top:0x6d9a48,low:0x6a4a33,hat:'paille',held:'balai',boots:true},lines:['Lui, c\u2019est Tonnerre. Elle, c\u2019est Farine. Ils parient sur tes duels.']},
 {id:'clarisse',name:'Clarisse',job:'arbitre du Tournoi',at:[-30.6,63.4],turn:-PI/2-.35,do:'attend',spec:{skin:skins[0],hair:hairs[6],style:'chignon',top:0xf6ead0,robe:0x1f4d9c,trim:gold,held:'livre',cape:0xc52323},lines:['Huit heaumes, huit manières de se battre. Un seul dragon au bout.']}]
const lodge=c=>works.push(()=>naitre(c))
quarter='peuple';citizens.forEach(lodge)
const gallery={value:new T.Vector4(0,0,0,0)};quarter='lices'
//@@ compagnons.js
'use strict'
const beasts={
 chien(M,on,S){const c=0xd08a4a,w=0xf6e4c4,d=0x7a4a26
  quadruped(M,on,S,{c,belly:w,paw:w,legs:.3,len:.25,fat:.15});on(1,0,.5,-.22);M.ball(0,.6,-.32,.165,.155,.16,c,0,S(14));M.ball(0,.55,-.46,.085,.07,.1,w,0,S(10));M.ball(0,.585,-.555,.034,.026,.024,0x2a1d1a,0,7);M.box(0,.495,-.5,.05,.014,.06,0xd8587a);for(const f of [-1,1])M.ball(f*.155,.57,-.27,.05,.125,.075,d,0,S(9),{rz:f*.22});M.ball(.075,.655,-.42,.05,.05,.03,d,0,8)
  eyes(M,on,.065,.63,-.455,.024,0x2a1d1a);on(7,0,.42,.24);for(let i=0;i<5;i++)M.ball(0,.44+.055*i,.27+.05*i-.013*i*i,.05-.004*i,.05,.05,i>3?w:c,0,7);on(0);collar(M,.45,-.2,.125,0xc52323)},
 chat(M,on,S){const c=0x2f2b3a,w=0xf6f0e8
  quadruped(M,on,S,{c,belly:c,paw:w,legs:.27,len:.22,fat:.115});on(1,0,.44,-.18);M.ball(0,.54,-.27,.145,.13,.13,c,0,S(14));M.ball(0,.505,-.375,.055,.038,.04,w,0,S(9));M.ball(0,.52,-.412,.016,.012,.012,0xe8909c,0,6);for(const f of [-1,1]){M.lathe(f*.09,.62,-.26,[[.055,0],[.035,.06],[0,.13]],c,0,S(8),{sz:.5,rz:-f*.16});M.lathe(f*.09,.63,-.275,[[.03,0],[0,.08]],0xe8a0a8,0,6,{sz:.4,rz:-f*.16});for(let i=-1;i<2;i++)M.box(f*.11,.505+.014*i,-.385,.11,.003,.003,0xffffff,0,{rz:f*.12*i})}
  eyes(M,on,.058,.558,-.383,.026,0x7fe06a,true);on(7,0,.34,.2);for(let i=0;i<9;i++)M.ball(0,.36+.055*i,.23+.035*i-.004*i*i,.027,.036,.027,i>7?w:c,0,6);on(0);collar(M,.41,-.16,.095,0xf0b43c)},
 renard(M,on,S){const c=0xe0702f,w=0xfff4e4,d=0x3a2420
  quadruped(M,on,S,{c,belly:w,paw:d,legs:.3,len:.24,fat:.125});on(1,0,.48,-.2);M.ball(0,.58,-.3,.15,.13,.14,c,0,S(14));M.lathe(0,.545,-.39,[[.085,0],[.05,.09],[.018,.16],[0,.17]],w,0,S(10),{rx:-PI/2});M.ball(0,.548,-.555,.02,.018,.018,d,0,7);for(const f of [-1,1]){M.lathe(f*.095,.66,-.28,[[.06,0],[.045,.08],[0,.17]],c,0,S(8),{sz:.5,rz:-f*.14});M.lathe(f*.112,.76,-.28,[[.026,0],[0,.075]],d,0,6,{sz:.6,rz:-f*.14});M.ball(f*.1,.54,-.36,.055,.05,.06,w,0,8)}
  eyes(M,on,.062,.598,-.425,.021,0x2a1d1a);on(7,0,.38,.22);for(let i=0;i<7;i++){const q=.055+.06*sin(PI*(i+.6)/8);M.ball(0,.36+.022*i+.006*i*i,.27+.085*i,q,q,q*1.1,i>4?w:c,0,S(9))}on(0);collar(M,.44,-.18,.105,0x2f8f6a)},
 hibou(M,on,S){const c=0xa9835a,w=0xf4e2c0,d=0x6f5236
  on(0);M.ball(0,.24,0,.155,.2,.14,c,0,S(14),{shade:.2});M.ball(0,.22,-.05,.12,.16,.11,w,0,S(12));for(let j=0;j<3;j++)for(let i=-1;i<2;i++)M.ball(i*.055+(j%2)*.027,.3-.065*j,-.148+.008*j,.022,.018,.012,c,0,5);for(const f of [-1,1]){M.ball(f*.06,.03,-.04,.032,.026,.055,0xf0a03c,0,6);on(f<0?8:9,f*.14,.32,0);M.ball(f*.2,.24,.02,.045,.17,.11,d,0,S(10),{rz:f*.28});M.ball(f*.235,.13,.05,.03,.11,.07,c,0,S(8),{rz:f*.3});on(0)}
  on(1,0,.4,0);M.ball(0,.5,-.005,.165,.14,.145,c,0,S(16));for(const f of [-1,1]){M.ball(f*.068,.505,-.1,.075,.075,.045,w,0,S(12));M.lathe(f*.11,.59,-.02,[[.035,0],[0,.1]],d,0,6,{rz:-f*.4})}M.lathe(0,.475,-.145,[[.026,0],[0,.06]],0xf0a03c,0,6,{rx:-2.4});eyes(M,on,.068,.51,-.143,.036,0x1f1a1c,false,0xffc83c);on(7,0,.12,.1);M.box(0,.1,.16,.12,.02,.14,d,0,{rx:.4});on(0)},
 dragonnet(M,on,S,[c,w,d]=[0x2f9d78,0xf4e6b0,0xe2572f]){
  on(0);M.ball(0,.26,.02,.13,.15,.17,c,0,S(14),{shade:.15});M.ball(0,.235,-.03,.1,.125,.14,w,0,S(12));for(let i=0;i<5;i++)M.lathe(0,.4-.045*i,.06+.055*i,[[.028,0],[0,.07]],d,0,5,{rx:.5});for(const f of [-1,1]){M.ball(f*.09,.12,-.03,.04,.06,.055,c,0,7);M.ball(f*.1,.27,-.13,.026,.05,.03,c,0,6)
   on(f<0?8:9,f*.09,.36,.05);const p=[[f*.09,.37,.05],[f*.5,.62,.1],[f*.55,.4,.16],[f*.42,.32,.18],[f*.28,.24,.17],[f*.1,.24,.1]];M.sheet(p,d,0);M.box(f*.3,.5,.075,.46,.024,.024,c,0,{rz:f*.55});on(0)}
  on(1,0,.38,-.06);M.ball(0,.49,-.12,.135,.12,.13,c,0,S(14));M.ball(0,.455,-.24,.085,.06,.08,c,0,S(10));for(const f of [-1,1]){M.ball(f*.035,.475,-.31,.012,.01,.01,0x1f5b52,0,5);M.lathe(f*.075,.58,-.07,[[.024,0],[.015,.06],[0,.12]],w,0,6,{rx:.5,rz:-f*.2});M.ball(f*.125,.47,-.09,.03,.05,.04,d,0,6)}eyes(M,on,.062,.525,-.225,.03,0x2a1d1a);on(7,0,.2,.17);for(let i=0;i<7;i++)M.ball(0,.19-.012*i+.004*i*i,.22+.06*i,.06-.007*i,.056-.007*i,.05,c,0,7);M.lathe(0,.24,.63,[[.0,-.05],[.06,.0],[0,.09]],d,0,4,{rx:PI/2,sz:.4});on(0);collar(M,.375,-.07,.075,0xffc83c)}}
const collar=(M,y,z,r,c)=>{M.lathe(0,y,z,[[r,-.018],[r+.018,0],[r,.018]],c,0,12,{rx:.5});M.ball(0,y-.055,z-r-.012,.024,.026,.014,gold,0,6)}
function eyes(M,on,x,y,z,r,c,slit,iris){on(6,0,y-.16,z+.2);for(const f of [-1,1]){const o={sway:y};if(iris)M.ball(f*x,y,z,r,r,r*.5,iris,0,9,o);M.ball(f*x,y,z-(iris?.008:0),slit?r:iris?r*.62:r,iris?r*.62:r*1.2,r*.6,c,0,8,o);if(slit)M.ball(f*x,y,z-.012,r*.34,r*1.05,r*.4,0x15121a,0,6,o);M.ball(f*x-.007,y+r*.4,z-r*.62-(iris?.004:0),r*.28,r*.3,r*.2,0xffffff,0,5,o)}}
function quadruped(M,on,S,{c,belly,paw,legs,len,fat}){
 on(0);M.ball(0,legs+.07,0,fat,fat*.98,len,c,0,S(14),{shade:.12});M.ball(0,legs+.035,-.02,fat*.82,fat*.86,len*.88,belly,0,S(12));M.ball(0,legs+.12,-len*.62,fat*.86,fat*1.05,fat*.95,c,0,S(12))
 for(const [f,b,id] of [[-1,-1,4],[1,-1,5],[-1,1,5],[1,1,4]]){on(id,f*fat*.62,legs+.02,b*len*.62);M.lathe(f*fat*.62,.04,b*len*.62,[[.034,0],[.036,legs*.4],[.055,legs]],c,0,S(8));M.ball(f*fat*.62,.03,b*len*.62-.018,.044,.032,.058,paw,0,S(8))}on(0)
}
const petShapes=new Map()
function petMesh(kind,parent,look){
 if(!petShapes.has(kind)){const M=new Mason(true);beasts[kind](M,(id,x=0,y=0,z=0)=>{M.limb=[x,y,z,id]},n=>max(5,Math.round(n*.85)));petShapes.set(kind,M.geometry())}
 const gait={uGait:{value:new T.Vector4(0,0,0,0)},uLook:{value:new T.Vector4(0,0,0,0)}},m=new T.Mesh(petShapes.get(kind),cityMaterial(gait));m.castShadow=!R.software;parent.add(m)
 const q={m,gait,kind,parent,look9:look,bete:null};if(menagerie9.actif){menagerie9.vives.add(q);if(menagerie9.formes.has(kind))vetirBete(q);else vouloirBete(kind)}return q
}
const flyers=['hibou','dragonnet'],pals=new Map()
function palOf(p,kind){
 let q=pals.get(p);if(q&&q.kind!==kind){quitterBete(q);pals.delete(p);q=null}
 if(!q&&kind&&kind!=='seul'&&beasts[kind]){const g=group(world);q=Object.assign(petMesh(kind,g,p.look),{g,x:p.x+1,z:p.z+1,y:0,h:p.h,step:0,still:0,next:2,look:0,joy:0,vx:0,vz:0,cape:p.look?.cape});if(R.software)q.m.castShadow=false;g.scale.setScalar(1.15);pals.set(p,q)}
 if(q?.bete&&(q.cape!==p.look?.cape||q.collier!==p.look?.collier)){q.cape=p.look?.cape;q.collier=p.look?.collier;q.bete.habiller(p.look)}
 return q
}
const corps31de=q=>({hibou:.22,chat:.28,renard:.30,chien:.33})[q.kind]||.34
function palStep(p,d,on=true){
 const kind=p.look?.compagnon||'seul',q=palOf(p,kind);if(!q)return
 q.g.visible=on;if(!on){q.x=p.x+1;q.z=p.z+1;return}
 if(p===a&&menerIci(q,d))return
 if(q.bete instanceof Dragon){suivre10(q,p,d);return}
 const fly=flyers.includes(kind),side=p===a?-1:1,back=versCote29(q,p,p.h+PI+side*(p.ride&&p===a&&pastime?.kind==='course'?1.45:.62)),gapTo=(fly?1.3:1.25)+(p.ride?.7:0),r31=corps31de(q),but31=place10(p.x-sin(back)*gapTo,p.z-cos(back)*gapTo,r31),elan31=p.ride?min(11,hypot(p.x-p.prevX,p.z-p.prevZ)/max(d,.004))/3.1*.92:0,goalX=but31.x-sin(p.h)*elan31,goalZ=but31.z-cos(p.h)*elan31,L=hypot(goalX-q.x,goalZ-q.z)
 if(L>9){q.x=goalX;q.z=goalZ}
 const go=L>(q.still>1.2?1.1:.35),v=go?min(p.ride?12:6.4,L*3.1):0;q.pace=mix(q.pace||0,v,min(1,d*7));if(go){const [X,Z]=vers31(q,goalX,goalZ),dx=X-q.x,dz=Z-q.z,U=hypot(dx,dz)||1,m=min(L,q.pace*d);glisse31(q,dx/U*m,dz/U*m,r31);q.h+=angleDiff(atan2(-dx,-dz),q.h)*min(1,d*9);q.still=0}else{q.still+=d;q.h+=angleDiff(q.still>.8?angle(q,p):q.h,q.h)*min(1,d*3)}
 const pose=fly&&q.still>(q.bete?3.2:5);if(!fly||pose||q.y-level(q.x,q.z)<.7){ecarter(q,p,p.ride?.95:.62);if(p!==a)ecarter(q,a,.55)}
 if(roam.active){const p0=toTown(q.x,q.z);if(horsLice9(p0)||p0.z>18&&abs(p0.x)<1.7){const o=settle(p0,r31),w=toWorld(o.x,o.z);q.x=w.x;q.z=w.z}else bound(q,radius)}
 const base=level(q.x,q.z),up=fly?(pose?0:1.28+.09*sin(t*2.3)):0;q.y=mix(q.y,base+up,min(1,d*(fly?2.4:14)))
 q.step+=q.pace*d*5.2;q.joy=max(0,q.joy-d);if(p===a&&t-greeted<.1)q.joy=q.bete?2.2:1.4;q.next-=d;if(q.next<-.12)q.next=1.8+((q.step*7+t*9)%30)/10
 q.look=mix(q.look,q.still>.6?.6*sin(t*.7+q.step):0,min(1,d*4));const G=q.gait.uGait.value;G.set(q.step,min(.75,q.pace*.2),fly?(q.still>5&&q.y-base<.15?0:1):q.joy>0?1:clamp(q.pace*.2,.12,.6),q.next<0?1:0);q.gait.uLook.value.set(q.look,q.still>.6?-.16:0,0,0)
 let saut=q.bete?0:(fly?0:.03*abs(sin(q.step))*min(1,q.pace)+.24*abs(sin(q.joy*PI*2.2))*min(1,q.joy))
 if(q.bete){const w=q.bete.veut;w.vol=fly&&!(pose&&q.y-base<.10)?1:0;w.assis=!w.vol&&q.still>1.8&&q.still<14?1:0;w.couche=!w.vol&&q.still>=14?1:0;w.dodo=q.still>40?1:0;w.joie=q.joy>.2?1:0;q.bete.vise=regarde9(q,p);saut=feter(q,d,base)}
 q.g.position.set(q.x,q.y+saut,q.z);q.g.rotation.set(q.bete?0:fly?-.05*q.pace:0,q.h+(q.tour9||0),0)
}
function ecarter(q,p,r){const x=q.x-p.x,z=q.z-p.z,L=hypot(x,z);if(L<r){const k=L>.01?r/L:0;q.x=p.x+(k?x*k:r);q.z=p.z+(k?z*k:0)}}
//@@ ambiance.js
'use strict'
const moods={auto:'Heure réelle',matin:'Matin',jour:'Plein jour',soir:'Soir doré',nuit:'Nuit'}
let mood=keep.get('heure','auto');if(!moods[mood])mood='auto'
const realHour=()=>{const d=new Date();return d.getHours()+d.getMinutes()/60}
function moodAt(h){
 if(h<5)return [.9,1]
 if(h<8)return [mix(.9,.2,ease((h-5)/3)),1-ease((h-5)/1.6)]
 if(h<16)return [.14,0]
 if(h<19.5)return [mix(.14,.95,ease((h-16)/3)),0]
 return [.95,ease((h-19.5)/1.4)]
}
const moodGoal=()=>roomNow&&!roomNow.dehors?[.5,0]:typeof sheet==='object'&&sheet?.large?[.40,0]:({matin:[.5,0],jour:[.12,0],soir:[.92,0],nuit:[.9,1]})[mood]||moodAt(realHour())
airs.uNight={value:0};airs.uDusk={value:0}
function waterMaterial(calm=false){
 if(R.software)return new T.MeshBasicMaterial({color:0x3f9fc8})
 return new T.ShaderMaterial({uniforms:{...T.UniformsUtils.clone(T.UniformsLib.fog),...ciel.commun,uTime:airs.uTime,uNight:airs.uNight,uDusk:airs.uDusk,calm:{value:calm?1:0}},fog:true,
  vertexShader:`varying vec3 w;varying vec2 q;
   #include <fog_pars_vertex>
   void main(){q=position.xz;vec4 mvPosition=modelViewMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*mvPosition;
   #include <fog_vertex>
   }`,
  fragmentShader:`varying vec3 w;varying vec2 q;uniform float uTime,uNight,uDusk,calm;
   #include <fog_pars_fragment>
   ${ciel.glsl}
   float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
   void main(){
    float k=mix(1.,3.2,calm),far=length(w-cameraPosition);vec2 p=q*k;
    float a=noise(p*vec2(.62,.34)+vec2(uTime*.32,uTime*.11)),b=noise(p*vec2(.9,.52)-vec2(uTime*.21,-uTime*.17)),c=noise(p*2.4+vec2(-uTime*.5,uTime*.3));
    float n=a*.5+b*.35+c*.15;
    vec3 deep=mix(vec3(.05,.30,.47),vec3(.16,.22,.40),uDusk*.6),shallow=mix(vec3(.18,.62,.66),vec3(.42,.46,.56),uDusk*.6),sky=mix(vec3(.62,.83,.95),vec3(1.,.70,.50),uDusk);
    deep=mix(deep,vec3(.018,.05,.13),uNight);shallow=mix(shallow,vec3(.05,.14,.25),uNight);sky=mix(sky,vec3(.16,.23,.45),uNight);
    float shore=calm>.5?.7:clamp(1.-(q.x-35.6)/9.,0.,1.);
    vec3 col=mix(deep,shallow,clamp(shore*.75+.55*(n-.35),0.,1.));
    vec3 v=normalize(cameraPosition-w);float f=pow(1.-clamp(v.y,0.,1.),3.);col=mix(col,sky,clamp(f*.72+(n-.5)*.3,0.,.86));
    // Crêtes dessinées, puis éclats de lumière.
    float line=smoothstep(.028,.0,abs(fract(n*3.+uTime*.05)-.5)-.012)*smoothstep(.5,.72,n)*(1.-smoothstep(14.,46.,far));col=mix(col,mix(vec3(.93,.98,1.),vec3(.45,.55,.78),uNight),line*.55);
    vec2 cell=floor(p*2.6);float s=hash(cell),t=.5+.5*sin(uTime*(2.+3.*s)+s*40.);vec2 e=(fract(p*2.6)-.5)*vec2(1.,1.9);float spark=step(.955,s)*t*t*step(.5,n)*smoothstep(.2,.02,length(e));col+=mix(vec3(1.,.95,.8),vec3(.6,.7,1.),uNight)*spark*.85;
    if(calm<.5){float foam=smoothstep(.42,.0,q.x-35.95-.22*sin(q.y*1.3+uTime*1.2)-.16*sin(q.y*2.9-uTime))*step(48.,q.y)*step(q.y,88.);col=mix(col,mix(vec3(.96,.99,1.),vec3(.5,.6,.8),uNight),foam*.8*(.5+.5*c+.3));}
    // Au large, l'eau fonce puis se fond dans l'air, sans jamais prendre la couleur du sable.
    if(calm<.5)col=lointain(mix(col*nuage(w.xz),deep*1.25+sky*.16,smoothstep(30.,150.,far)*.6),w,.0021);
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
    #ifdef USE_FOG
    if(calm>.5)gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,smoothstep(fogNear,fogFar,vFogDepth));
    #endif
   }`})
}
let basins=[]
quarter='coeur'
works.push(()=>{
 const still=waterMaterial(true);for(const [r,y] of [[2.26,.6],[1.04,1.73]]){const m=new T.Mesh(new T.CircleGeometry(r,30).rotateX(-PI/2),still);m.position.set(0,y,square.z);town.add(m);basins.push(m)}
})
const vista=group(backdrop);vista.visible=false;vista.rotation.y=gateAngle;let vistaSkin=null,cloudSkin=null,starry=null
works.push(()=>{
 if(R.software){
 const ribbon=(R0,low,high,c,seed,open)=>{
  const P=[],K=[],I=[],n=108,col=new T.Color(c),haze=new T.Color(0xcfe2ee)
  for(let i=0;i<=n;i++){const a=i/n*tau,sea=clamp((abs(angleDiff(a,PI/2))-open)/.5),h=(mix(low,high,.5+.28*sin(a*5+seed)+.16*sin(a*11+seed*2.3)+.1*sin(a*23+seed)))*ease(sea)-(sea<=0?3:0);for(const [y,k] of [[-7,.8],[h,0]]){P.push(R0*sin(a),y,R0*cos(a));const q=col.clone().lerp(haze,k);K.push(q.r,q.g,q.b)}if(i<n){const k=i*2;I.push(k,k+1,k+2,k+1,k+3,k+2)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I);return g
 }
 vistaSkin=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false})
 for(const g of [ribbon(74,8,15,0x9db9d6,1,.62),ribbon(70,5,9.5,0x8db0a6,3.1,.74),ribbon(66,2.6,6,0x8fae72,5.2,.86)]){const m=new T.Mesh(g,vistaSkin);m.renderOrder=-2;vista.add(m)}
 const M=new Mason();M.at(-50.4,2.2,50.4,.8,()=>{const w=0xe9d3b0,roof=0x5f7fa8;for(const [x,z,h,r] of [[0,0,11,2.2],[-5,1,8,1.7],[5,1,8.5,1.7],[-8,3,6,1.4],[8.4,3,6,1.4],[2.6,3.4,13,1.2]]){M.lathe(x,0,z,[[r,-4],[r,h],[r+.35,h+.2],[r+.35,h+.8]],w,0,9);M.lathe(x,h+.8,z,[[r+.5,0],[r*.5,r*1.4],[.05,r*3]],roof,0,9)}M.box(0,2.5,2,16,7,1.4,w);M.box(0,4,4,9,9,5,w)})
 const N=M.N;for(let i=0;i<M.n;i++){const j=i*3,k=.72+.3*clamp(-N[j]*.5+N[j+1]*.55-N[j+2]*.6,-.4,1);for(let c=0;c<3;c++)M.K[j+c]=mix(M.K[j+c]*k,[.72,.82,.9][c],.34)}
 const keepMesh=new T.Mesh(M.geometry(),vistaSkin);vista.add(keepMesh)
 const C=new Mason(),r0=dice(61);for(let i=0;i<13;i++){const a=i*tau/13+r0(.3),h=r0(20,34),q=r0(.8,1.5);C.at(64*sin(a),h,64*cos(a),a,()=>{const n=6+floor(r0(4));for(let k=0;k<n;k++){const u=k/(n-1)*2-1;C.ball(u*8.5+r0(-.6,.6),(1-u*u)*2.2+r0(-.3,.3),r0(-1,1),2.1+1.7*(1-u*u),1.7+1.5*(1-u*u),2,0xffffff,0,11)}},{s:q})}
 for(let i=0;i<C.n;i++){const j=i*3,k=clamp(.5+.62*C.N[j+1]);C.K[j]=mix(.60,1,k);C.K[j+1]=mix(.66,1,k);C.K[j+2]=mix(.84,1,k)}
 cloudSkin=new T.MeshBasicMaterial({vertexColors:true,fog:false});const cloudMesh=new T.Mesh(C.geometry(),cloudSkin);cloudMesh.renderOrder=-1;vista.add(cloudMesh)
 return}
 const P=[],S=[];const r=dice(404);for(let i=0;i<340;i++){const a=r(tau),h=Math.asin(r(.06,.98));P.push(73*sin(a)*cos(h),73*sin(h),73*cos(a)*cos(h));S.push(r(1,3.2))}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('big',new T.Float32BufferAttribute(S,1))
 starry=new T.Group();starry.add(new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,userData:{eteint14:()=>airs.uNight.value<=0},uniforms:{uTime:airs.uTime,uNight:airs.uNight,px:{value:R.getPixelRatio()}},vertexShader:'attribute float big;uniform float uTime,px;varying float k;void main(){k=.55+.45*sin(uTime*(1.+big)+big*30.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=big*px;}',fragmentShader:'uniform float uNight;varying float k;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.97,.88,smoothstep(.5,.1,d)*k*uNight);}'})))
 const moon=new T.Mesh(new T.PlaneGeometry(16,16),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uNight:airs.uNight},vertexShader:'varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform float uNight;void main(){float d=length(q),m=smoothstep(.142,.136,d),c=smoothstep(.02,.05,length(q-vec2(.04,.03)))*.5+smoothstep(.015,.03,length(q+vec2(.05,-.02)))*.5;float a=max(m,.42*exp(-d*11.));gl_FragColor=vec4(mix(vec3(.72,.80,1.),vec3(1.,.97,.86)*mix(.88,1.,c),m),a*uNight);}'}))
 moon.position.set(40,34,48);moon.lookAt(0,0,0);starry.add(moon);starry.scale.setScalar(5);starry.renderOrder=-19;for(const o of starry.children)o.renderOrder=-19;vista.add(starry)
})
const specks=[],puff=(kind,x,y,z,n,spread=0)=>{for(let i=0;i<n;i++)specks.push([x+(i*.37%1-.5)*spread,y,z+(i*.61%1-.5)*spread,(i+.5)/n,kind])}
let motes=null;quarter='peuple'
works.push(()=>{
 if(R.software)return
 chimneys.filter(c=>c[1]<16).forEach((c,i)=>{if(i%2===0)puff(0,...c,5)})
 for(const [x,z] of [[-9.2,74.6],[-5.75,81],[-22,71.6],[-26,62.4],[-13.4,64.2]])puff(1,x,1.6,z,9,7)
 for(let i=0;i<5;i++)puff(1,-34-i*4,1.1,59+i*5,6,9)
 puff(2,-9.2,4.6,74.6,12,5);puff(2,-5.75,3.1,81,8,3);puff(2,8.9,3,31.6,5,2.4)
 for(const [p] of fires)puff(3,p.x,p.y+.1,p.z,14,.3)
 const n=specks.length,P=new Float32Array(n*3),S=new Float32Array(n*2);specks.forEach((s,i)=>{P.set(s.slice(0,3),i*3);S[i*2]=s[3];S[i*2+1]=s[4]})
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('kind',new T.BufferAttribute(S,2))
 motes=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uTime:airs.uTime,uNight:airs.uNight,uDusk:airs.uDusk,uEtat12:airs.uEtat12||{value:new T.Vector4()},scale:{value:400}},
  vertexShader:`attribute vec2 kind;uniform float uTime,uNight,uDusk,scale;uniform vec4 uEtat12;varying vec4 c;varying float shape;
  void main(){float k=kind.y,s=kind.x,size=.1;vec3 p=position;float day=1.-uNight*.62;shape=0.;
   if(k<.5){float u=fract(uTime*.085+s+p.x*.13);p+=vec3(.7*u+1.5*u*u+.16*sin(u*9.+s*20.),3.4*u,.5*u*u);size=.34+1.7*u;c=vec4(mix(vec3(.96,.94,.93),vec3(1.,.82,.72),uDusk*.6)*day,.34*smoothstep(0.,.12,u)*pow(1.-u,1.4));}
   else if(k<1.5){float a=uTime*.35+s*41.+p.x;p+=vec3(1.7*sin(a)+.5*sin(a*2.7),.7*sin(a*1.3+s*9.)+.35*sin(a*3.1),1.7*cos(a*.8+s*5.));float b=pow(max(0.,sin(uTime*1.7+s*37.)),2.);size=.17;c=vec4(.86,1.,.42,b*clamp(uNight*1.3+uDusk*.8-.45,0.,1.)*(1.-uEtat12.x));}
   else if(k<2.5){float u=fract(uTime*.07+s*1.7),h=position.y;p.y=h*(1.-u);p.x+=1.3*u+.45*sin(uTime*1.4+s*30.);p.z+=.5*cos(uTime*1.1+s*22.);size=.085;shape=1.;c=vec4(mix(mix(vec3(1.,.92,.55),vec3(1.,.78,.84),step(.5,fract(s*7.))),vec3(.93,.96,1.),uEtat12.x)*day,smoothstep(0.,.06,u)*smoothstep(1.,.93,u));}
   else if(k<3.5){float u=fract(uTime*(.5+.4*fract(s*5.))+s*3.);p+=vec3(.25*sin(s*50.+u*3.),1.5*u,-.5*u*fract(s*9.));size=.07*(1.-.6*u);c=vec4(1.,.62+.3*(1.-u),.24,1.-u);}
   else if(k<4.5){float u=fract(uTime*.78+s),a=position.x;if(position.y<.5){float r=.28+.72*u;p=vec3(sin(a)*r,2.55+1.1*u-1.95*u*u,position.z+cos(a)*r);}else{float r=.8+1.0*u;p=vec3(sin(a)*r,.96+.28*u-.72*u*u,position.z+cos(a)*r);}size=.085;c=vec4(mix(vec3(.86,.96,1.),vec3(.5,.6,.85),uNight*.7),.8*smoothstep(1.,.86,u));}
   else{size=.26*(.6+.4*sin(uTime*3.+s*20.));shape=2.;c=vec4(1.,.86,.4,.9);}
   vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=min(k<.5?230.:k<2.5&&k>1.5?20.:46.,size*scale/max(.1,-mv.z));}`,
  fragmentShader:`varying vec4 c;varying float shape;void main(){vec2 q=gl_PointCoord-.5;float d=length(q),a=smoothstep(.5,.0,d);if(shape>1.5)a=max(0.,1.-abs(q.x)*abs(q.y)*90.-d*2.);else if(shape>.5)a=smoothstep(.36,.3,length(q*vec2(1.,1.8)));if(a*c.a<.01)discard;gl_FragColor=vec4(c.rgb,a*c.a);
   #include <colorspace_fragment>
  }`}))
 motes.frustumCulled=false;motes.renderOrder=4;town.add(motes)
})
const hands=[];let beam=null;quarter='hotel'
works.push(()=>{
 const face=group(town,0,12.1,85.6+2.6-1.55-.31);for(const [l,w,c] of [[.5,.11,ink],[.78,.07,ink]]){const h=group(face);box(h,0,l*.42,0,w,l,.03,c);cyl(h,0,0,-.01,.07,.05,c,10).rotation.x=PI/2;hands.push(h)}
})
quarter='large'
works.push(()=>{
 if(R.software)return
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,0,0, 34,3.4,0, 34,-3.4,0, 0,0,0, 34,0,3.4, 34,0,-3.4],3));g.setAttribute('color',new T.Float32BufferAttribute([1,.93,.7,0,0,0,0,0,0,1,.93,.7,0,0,0,0,0,0],3))
 beam=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,fog:false,opacity:0}));beam.position.set(58,12.1,92);beam.frustumCulled=false;town.add(beam)
})
let tick60=-1,rainOfLight=0
function breathe(d){
 airs.uTime.value=t%3600
 const [dusk,night]=moodGoal();lens.dusk=mix(lens.dusk,dusk,min(1,d*.7));lens.night=mix(lens.night||0,night,min(1,d*.7))
 airs.uDusk.value=lens.dusk;airs.uNight.value=lens.night;airs.uGlow.value=clamp(lens.dusk*1.5-.62)*.8+lens.night*.3;shine.value=1-.5*lens.night
 const now=new Date(),m=now.getMinutes()+now.getSeconds()/60;if(hands.length){hands[1].rotation.z=m/60*tau;hands[0].rotation.z=(now.getHours()%12+m/60)/12*tau}
 for(const h of hulls){h.g.position.y=h.y+.07*sin(t*.9+h.seed);h.g.rotation.set(.012*sin(t*.7+h.seed),h.turn+.01*sin(t*.31+h.seed),.03*sin(t*.8+h.seed*2))}
 if(sails)sails.rotation.z=t*.42
 if(beam){beam.rotation.y=t*.6;const o=beam.material.opacity=.34*max(lens.night,clamp(lens.dusk*2-1.4)*.5);beam.material.visible=o>.001}
 if(motes){motes.material.uniforms.scale.value=R.domElement.height*.5/Math.tan(camera.fov*PI/360)}
 if(vistaSkin)vista.children.at(-1).rotation.y=t*.0016
}
//@@ vitrine.js
'use strict'
const photos=new Map(),wishes=[],heaven=400;let mannequin=null,booth=null,photoUne=0
const gravures13={
 armure:['M36 16Q50 26 64 16L71 20Q74 40 66 53L69 61L76 84Q50 93 24 84L31 61L34 53Q26 40 29 20Z','M50 25V57M33 55Q50 62 67 55M30 66Q50 74 70 66M27 76Q50 84 73 76M29 19Q12 19 10 41Q20 48 30 43M71 19Q88 19 90 41Q80 48 70 43M13 31Q22 36 29 32M87 31Q78 36 71 32M38 60L34 87M62 60L66 87'],
 heaume:['M28 48Q25 15 50 13Q75 15 72 48V70Q66 84 50 89Q34 84 28 70Z','M28 45H72M34 54H47M53 54H66M50 13V45M50 60V88M59 65h.2M65 63h.2M59 73h.2M65 71h.2'],
 cimier:['M45 90Q42 62 31 45Q22 27 38 16Q54 8 67 20Q84 35 77 58Q71 45 61 43Q67 55 63 70Q57 57 51 55Q55 72 53 90Z','M39 18Q51 42 49 88M60 22Q66 32 64 42'],
 cape:['M36 15Q50 24 64 15L71 24Q82 55 87 86Q75 82 66 88Q58 82 50 88Q42 82 34 88Q25 82 13 86Q18 55 29 24Z','M40 27Q38 57 34 85M50 29V85M60 27Q62 57 66 85M29 24Q50 34 71 24'],
 ecu:['M18 18Q50 10 82 18V46Q80 74 50 92Q20 74 18 46Z','M50 14V91M18 43H82'],
 lame:['M80 13L87 13V20L44 63L37 56Z','M28 51L49 72M39 62L22 79M83 17L42 58M19 77A5 5 0 1 0 24 82'],
 arme:['M55 17Q82 7 93 37Q75 36 66 49L52 29Z','M24 91L62 43M18 87L54 32M17 86L25 92M60 22Q74 22 84 35M63 13L58 6'],
 blason:['M18 18Q50 10 82 18V46Q80 74 50 92Q20 74 18 46Z','M50 26V74M32 44H68M44 26H56M44 74H56M32 38V50M68 38V50'],
 monture:['M42 91Q43 72 37 61L25 68Q14 68 14 57L33 32L39 13L48 24Q76 30 82 60Q85 77 81 91Z','M20 58h.2M36 38h4M22 66Q31 60 33 54M48 24Q63 42 62 64Q62 78 59 91M41 16L45 27M57 28Q74 44 74 70Q74 82 71 91'],
 compagnon:['M50 48Q66 48 71 65Q74 82 60 82Q50 77 40 82Q26 82 29 65Q34 48 50 48Z','M28 36a6 8 0 1 0 .1 0M42 22a6.500 9 0 1 0 .1 0M58 22a6.500 9 0 1 0 .1 0M72 36a6 8 0 1 0 .1 0'],
 coiffure:['M27 54Q22 17 52 15Q82 17 74 56Q71 45 62 41Q48 47 36 41Q29 45 27 54Z','M34 46Q34 76 50 82Q66 76 68 46M43 58h.2M58 58h.2M45 69Q50 72 55 69'],
 buste:['M34 42Q32 17 50 15Q68 17 66 42V54Q61 63 50 65Q39 63 34 54Z','M13 90Q15 71 36 66M64 66Q85 71 87 90M34 41H66M50 41V64M39 48H47M53 48H61'],
 meuble:['M31 14Q50 8 69 14V54H31Z','M31 54V90M69 54V90M27 54H73V63H27ZM35 63V88M65 63V88M40 22V46M50 20V46M60 22V46'],
 mets:['M20 48H80Q78 76 60 80H40Q22 76 20 48Z','M34 86H66M38 38Q34 30 39 24M50 38Q46 28 51 20M62 38Q58 30 63 24'],
 plante:['M50 88Q48 60 50 44Q20 48 18 20Q48 16 50 44Q54 22 82 24Q80 52 50 50','M24 25Q40 32 50 44M76 29Q60 36 50 48M36 88H64'],
 carreaux:['M16 18H84V82H16Z','M16 50H84M50 18V50M33 50V82M67 50V82M22 25h12M56 57h6'],
 coffret:['M20 44Q20 26 50 26Q80 26 80 44V82H20Z','M20 48H80M44 48V60H56V48M32 28V82M68 28V82']}
const genre13={champion:'buste',chevalier:'buste',habitant:'coiffure',tenue:'buste',livree:'compagnon',plante12:'plante',plat12:'mets',finition:'carreaux',souvenir12:'coffret',nippe:'cape',vieille:'armure',parure:'compagnon',entree:'buste',penderie:'buste',statue12:'buste',visage:'coiffure',embleme:'blason',teinture:'cape',fleurs12:'plante',matiere12:'carreaux',biens:'meuble'}
function graver13(c,k){
 const g=c.getContext?.('2d');if(!g||typeof Path2D!=='function')return;const [bord,traits]=gravures13[genre13[k]||k]||gravures13.ecu,B=new Path2D(bord),L=new Path2D(traits),u=c.width/100
 g.save();g.setTransform(u,0,0,u,0,0);const f=g.createRadialGradient(50,40,4,50,50,72);f.addColorStop(0,'#7a5c3e');f.addColorStop(1,'#38230f');g.fillStyle=f;g.fillRect(0,0,100,100);g.lineJoin=g.lineCap='round'
 g.strokeStyle='#2b190c55';g.lineWidth=.7;for(let i=0;i<9;i++){const y=6+i*11.5;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(30,y+4*(i%3-1),64,y-5*(i%2),100,y+3);g.stroke()}
 g.fillStyle='#1d10074d';g.fill(B);g.translate(.8,1.1);g.strokeStyle='#e9c58a59';g.lineWidth=2.300;g.stroke(B);g.stroke(L);g.translate(-.8,-1.1);g.strokeStyle='#1a0e06';g.stroke(B);g.stroke(L);g.restore()
}
const vignettes19={c:176,n:10,img:null,va:false,noms:'heaume:rond,droit,barbute,bec,loup,gladiateur,viking,croise,noir,samourai,oni,general,dragon,lion,crane,lune cimier:panache,blanc,eventail,cornes,ailes,flamme,couronne,dragon,dore,etoile armure:acier,bronze,argent,jade,ebene,rose,or,email,neige,dragon,gladiateur,viking,croise,noir,samourai,general ecu:rond,ecu,targe,rayon,rose,gladiateur,viking,croise,noir lame:claire,braise,mer,obsidienne,rosee arme:sword,spear,axe,hammer cape:azur,pourpre,foret,aurore,tournoi,echiquier,givre,nuit,hermine,levant,losange,hiver compagnon:seul,chien,chat,renard,hibou,dragonnet,givre,orage,foret,cristal,lanterne,ombre,corail monture:pied,bai,blanc,pie,frison,destrier,licorne blason:croix,rempart,renard,forge,soleil',rang:new Map(),dernieres:new Map(),
 charger(){if(this.va||R.software||typeof Image!=='function')return;this.va=true;const i=new Image();i.decoding='async';i.onload=()=>{this.img=i;for(const c of photos.values())if(c.sujet13&&!c.dataset?.prete&&!c.avance19)this.poser(c,...c.sujet13)};i.onerror=()=>{this.va=false};i.src='vignettes.webp?v=20'},
 ranger(){if(!this.img)return;this.img.removeAttribute?.('src');this.img=null;this.va=false},
 poser(c,k,id){const g=c.getContext?.('2d');if(!g)return false;const cle=k+':'+id,a9=this.dernieres.get(cle),r=this.rang.get(cle);g.setTransform(1,0,0,1,0,0)
  if(a9&&a9!==c)g.drawImage(a9,0,0,c.width,c.height);else if(r!==undefined&&this.img)g.drawImage(this.img,r%this.n*this.c,floor(r/this.n)*this.c,this.c,this.c,0,0,c.width,c.height);else return false
  return c.avance19=true}}
{let i=0;for(const q of vignettes19.noms.split(' ')){const [k,L]=q.split(':');for(const id of L.split(','))vignettes19.rang.set(k+':'+id,i++)}}
listeners.push((name,e)=>{if(name==='town'){if(e.open)vignettes19.charger();else vignettes19.ranger()}})
const still=(k,id)=>{
 const key=k+':'+id+(k==='heaume'||k==='armure'||k==='cimier'||k==='ecu'||k==='monture'?':'+purse.worn.armure+purse.worn.cape+purse.worn.heaume+book.worn:k==='arme'||k==='lame'?':'+['armure','cape','cimier','lame'].map(q=>purse.worn[q]).join()+book.worn:'');let c=photos.get(key)
 if(!c){if(photos.size>220)ranger13();c=document.createElement('canvas');c.width=c.height=k==='tenue'?320:200;c.className='photo';c.sujet13=[k,id];vignettes19.charger();if(!vignettes19.poser(c,k,id))graver13(c,k);photos.set(key,c);wishes.push([k,id,c])}
 return c
}
function ranger13(){for(const [cle,c] of photos){if(photos.size<=160)break;if(c.isConnected)continue;photos.delete(cle);{const q=c.sujet13?.join(':');if(vignettes19.dernieres.get(q)===c)vignettes19.dernieres.delete(q)}const i=wishes.findIndex(w=>w[2]===c);if(i>=0)wishes.splice(i,1)}}
function prochaine13(){
 if(typeof HTMLCanvasElement!=='function')return wishes.shift();const n=performance.now();let i=-1,reste=-1;const cadres=new Map(),dans=c=>{const z=c.closest?.('#sheetBody,.defile9,.liste9,.rang9');if(!z)return null;if(!cadres.has(z))cadres.set(z,z.getBoundingClientRect());return cadres.get(z)}
 for(let j=0;j<wishes.length;j++){const c=wishes[j][2];if(c.quand13>n)continue;if(reste<0)reste=j;if(!c.isConnected)continue;if(i<0)i=j;const q=c.getBoundingClientRect();if(!q.width)continue;const z=dans(c),t=max(0,z?.top??0),b=min(innerHeight,z?.bottom??innerHeight),l=max(0,z?.left??0),r=min(innerWidth,z?.right??innerWidth);if(q.bottom>t&&q.top<b&&q.right>l&&q.left<r){i=j;break}}
 return i<0&&reste<0?null:wishes.splice(i<0?reste:i,1)[0]}
let temoin13=null
function vide13(){
 const n=16;if(!temoin13){temoin13=document.createElement('canvas');temoin13.width=temoin13.height=n}return (c,x,y,l)=>{const g=temoin13.getContext('2d',{willReadFrequently:true});g.clearRect(0,0,n,n);g.drawImage(c,x,y,l,l,0,0,n,n);const D=g.getImageData(0,0,n,n).data;let k=0;for(let i=0;i<D.length;i+=4)if(abs(D[i]-D[0])+abs(D[i+1]-D[1])+abs(D[i+2]-D[2])>24)k++
  return {noire:D[0]+D[1]+D[2]<20,rien:k<3}}
}
let regarder13=null
const portrait=id=>still('champion',id)
const coins19=[],coinsDe19=(m,bas=-9)=>{const g=m?.geometry;if(!g?.attributes?.position)return;m.updateWorldMatrix(true,false);if(!g.boundingBox)g.computeBoundingBox();const B=g.boundingBox;for(let i=0;i<8;i++){const p=V(i&1?B.max.x:B.min.x,i&2?B.max.y:B.min.y,i&4?B.max.z:B.min.z).applyMatrix4(m.matrixWorld);p.y=max(bas,p.y-heaven);coins19.push(p)}}
const cadrer19=(tour,site,air=1.07)=>{
 const d=V(-sin(tour)*cos(site),sin(site),-cos(tour)*cos(site)),r=V(d.z,0,-d.x).normalize(),h=V().crossVectors(d,r),A=V();for(const p of coins19)A.addScaledVector(p,1/coins19.length);let D=3;const tg=Math.tan(17*PI/180),v=V()
 for(let n=0;n<9;n++){let x0=9,x1=-9,y0=9,y1=-9;for(const p of coins19){v.copy(p).sub(A);const z=max(.2,D-v.dot(d))*tg,x=v.dot(r)/z,y=v.dot(h)/z;x0=min(x0,x);x1=max(x1,x);y0=min(y0,y);y1=max(y1,y)}A.addScaledVector(r,(x0+x1)/2*D*tg).addScaledVector(h,(y0+y1)/2*D*tg);D*=mix(1,max(x1-x0,y1-y0)/2*air,.85)}
 coins19.length=0;return [[A.x+d.x*D,A.y+d.y*D,A.z+d.z*D],[A.x,A.y,A.z]]}
const cadres19={
 heaume(p){const m=p.worn?.heaume?.m;if(!m)return null;coinsDe19(m,1.27);const y=max(...coins19.map(q=>q.y));coins19.push(V(0,min(y+.10,2.3),0));return cadrer19(.50,.07)},
 cimier(p){const m=p.worn?.cimier?.m,H9=p.worn?.heaume?.m;if(!m||!H9)return null;coinsDe19(m);const n=coins19.length;coinsDe19(H9,1.60);for(let i=n;i<coins19.length;i++)coins19[i].multiplyScalar(1).setX(coins19[i].x*.86);return cadrer19(.80,.13,1.03)},
 armure(p){const H9=p.worn?.heaume?.m;if(!H9)return null;coinsDe19(H9,1.3);for(const x of [-.56,.56])for(const z of [-.2,.2])coins19.push(V(x,.02,z));return cadrer19(.42,.06,1.04)}}
const framing={tenue:[1.27,4.7,.46,1.62],armure:[1.12,3.1,.5,1.35],heaume:[1.62,2.05,.55,1.8],cimier:[1.98,2.5,.85,2.2],cape:[.90,3.25,PI-.35,1.30],blason:[.85,1.80,PI,1.0],champion:[1.42,2.5,.42,1.6],chevalier:[1.42,2.5,.42,1.6]}
function habillerMannequin(){
 if(!mannequin){
  mannequin=fighter(blue,true);const p=mannequin;Object.assign(p,{x:0,z:0,h:0,k:'',u:0,floor:heaven,walk:0,v:0,block:0,recoil:0,alt:0,spin:0,flash:0,rx:0,rz:0,pelvis:0,lastLeg:0,lastStep:-9,wobble:0,dodgeSide:1,tuck:0,calm:1,salute:0,force:0,loot:null,carry:null,second:false,air:null,armed:false})
  p.root.traverse(m=>{m.castShadow=false});p.accents.lamp.visible=p.shadow.visible=p.accents.signal.visible=p.accents.stars.visible=p.accents.swipe.visible=false;booth=new T.Group();booth.userData.vivant=true;booth.position.y=heaven;world.add(booth)
 }
 return mannequin
}
function stagePhoto(k,id){
 const p=habillerMannequin();booth.clear();p.root.visible=false;let eye=[0,1.2,-3],aim=[0,1.1,0]
 if(framing[k]){
  dress(p,k==='champion'?{...starter,...champions[id].look}:k==='chevalier'?decodeKnight(id)?.look||myLook():k==='tenue'?JSON.parse(id):{...myLook(),[k]:id});p.root.traverse(m=>{m.castShadow=false});p.armed=k==='tenue';p.calm=1;p.root.visible=true;for(let i=0;i<14;i++)animate(p,1/30);p.cape.flush(true);p.accents.stars.visible=p.accents.swipe.visible=false
  const [y,far,turn,h]=framing[k+':'+id]||framing[k];eye=[-far*sin(turn),h,-far*cos(turn)];aim=[0,y,0];{const q=cadres19[k]?.(p);if(q)[eye,aim]=q}if(k==='tenue'){const u=.13;for(const p of [eye,aim]){p[0]-=u*cos(turn);p[2]+=u*sin(turn)}}
 }else if(k==='ecu'){
  dress(p,{...myLook(),ecu:id});const X=5,g=group(booth,X,0,0),B=new T.Box3(),c=V(),s=V();p.shield.traverse(m=>{if(!m.isMesh)return;const n=new T.Mesh(m.geometry,m.material);m.geometry.boundingBox||m.geometry.computeBoundingBox();B.union(m.geometry.boundingBox);g.add(n)})
  if(B.isEmpty())aim=[0,.3,0];else{B.getCenter(c);B.getSize(s);const far=max(s.x,s.y)*.56/Math.tan(17*PI/180)+s.z/2;aim=[X+c.x,c.y,c.z];eye=[X+c.x-.34*far,c.y+.10*far,c.z-.935*far]}
 }else if(k==='monture'){if(id==='pied')aim=[0,.3,0];else{const g=group(booth);const q=steedMesh(id,g,myLook());q.m.castShadow=false;q.gait.uGait.value.set(.7,.24,.2,0);g.rotation.y=-.12;eye=q.horse?[-3.0,1.95,-3.55]:[-2.75,1.75,-3.05];aim=q.horse?[0,1.13,-.22]:[.02,1.02,-.16]}}
 else if(k==='compagnon'){const o=id!=='seul'&&portrait9(id);if(id==='seul')aim=[0,.3,0];else if(o){eye=o.eye;aim=o.aim}
  else{const g=group(booth),q=petMesh(id,g);q.m.castShadow=false;q.gait.uGait.value.set(.6,.2,flyers.includes(id)?1:.3,0);eye=[-.52,.62,-1.34];aim=[0,.38,-.02]}}
 else{
  const type=k==='lame'?'sword':id,g=group(booth,0,1,0),[z,far]={spear:[-1.55,2.6],axe:[-.66,2.75],hammer:[-.55,2.6]}[type]||[-.54,2.36];dress(p,{...myLook(),...(k==='lame'?{lame:id}:{})})
  const dir=V(.7,.72,.16).normalize(),plat=V(.3,-.14,1);plat.addScaledVector(dir,-plat.dot(dir)).normalize();g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(V().crossVectors(dir,plat),plat,dir.clone().negate()))
  weaponModel(g,type,{plates:[],cloak:p.hard,look:p.look});pendre9(p.hard.userData,g.quaternion,null);g.traverse(m=>{m.castShadow=false});aim=[-dir.x*z,1-dir.y*z,-dir.z*z];eye=[aim[0]-.1,aim[1]+.12,aim[2]+far]
 }
 return [eye,aim]
}
const lens2=new T.PerspectiveCamera(34,1,.05,14)
function studio19(){
 const L=[hemi,sunMain,coolSun].filter(Boolean),avant=L.map(l=>[l.intensity,l.color.getHex(),l.groundColor?.getHex(),l.position.clone()]),nuit=airs.uNight?.value,soir=airs.uDusk?.value,N=typeof neige12==='object'?neige12.etat:null,n0=N&&[N.x,N.y,N.z,N.w]
 if(hemi){hemi.intensity=1.72;hemi.color.setHex(0xf6f5ff);hemi.groundColor.setHex(0xe6bcaf)}if(sunMain){sunMain.intensity=2.55;sunMain.color.setHex(0xfff0d6)}if(coolSun)coolSun.intensity=1.05
 if(airs.uNight)airs.uNight.value=0;if(airs.uDusk)airs.uDusk.value=0;N?.set(0,0,0,0)
 const rendre=()=>{L.forEach((l,i)=>{const [q,c,s,p]=avant[i];l.intensity=q;l.color.setHex(c);if(l.groundColor)l.groundColor.setHex(s);l.position.copy(p);l.updateMatrixWorld()});if(airs.uNight)airs.uNight.value=nuit;if(airs.uDusk)airs.uDusk.value=soir;if(N)N.set(...n0)}
 rendre.viser=(eye,aim)=>{if(!sunMain)return;const x=eye[0]-aim[0],z=eye[2]-aim[2],q=hypot(x,z)||1,c=cos(.62),s=sin(.62);sunMain.position.copy(sunMain.target.position).add(V((x*c+z*s)/q*13,14,(z*c-x*s)/q*13));sunMain.updateMatrixWorld()}
 return rendre}
function venu19(k,id){
 if(k==='compagnon'){if(id==='seul'||typeof menagerie9!=='object'||!menagerie9.actif||modeles9.get(id)?.q.bete)return true;habillerMannequin();const o=portrait9(id);booth.clear();return !!o}
 if(typeof figurines!=='object'||typeof panoplieDe!=='function')return true;const n=k==='armure'?wares.armure.items[id]?.coupe:k==='heaume'||k==='ecu'?panoplieDe(k+'-'+id):null;if(!n||figurines.recettes.has(n))return true;demander(n);return false}
const posee13=()=>paused||roam?.active||ended&&!(typeof aisance==='object'&&aisance.regarde?.())||photoUne%32===1&&!(typeof fatal==='object'&&fatal.S)&&wishes.some(w=>w[2].isConnected&&w[2].getClientRects?.().length)
function develop(){
 if(!wishes.length||R.software||veiled||photoUne++%2||photoUne<0||typeof relance13==='object'&&relance13.perdue||!posee13())return;const voeu=prochaine13();if(!voeu)return;if(voeu[2].avance19&&!venu19(voeu[0],voeu[1])){voeu[2].quand13=performance.now()+500;const n=voeu[2].attentes19=(voeu[2].attentes19||0)+1;if(voeu[2].isConnected||n<30)wishes.push(voeu);return}
 const Z=min(innerWidth,innerHeight,200),pr=R.getPixelRatio(),px=Math.round(Z*pr),H=R.domElement.height,bg=world.background,near=world.fog.near,far=world.fog.far,shadows=R.shadowMap.autoUpdate
 const rendre19=studio19();world.background=new T.Color(0x33456e);world.fog.near=60;world.fog.far=90;R.shadowMap.autoUpdate=false;const tv=town.visible,lv=land.visible,ciel9=world.children.filter(o=>o.visible&&['flocons','averse','arc12'].includes(o.name));town.visible=land.visible=false;for(const o of ciel9)o.visible=false
 {
  const [k,id,c]=voeu,[eye,aim]=stagePhoto(k,id);for(const o of [mannequin?.root,booth])o?.traverse(m=>{m.frustumCulled=false})
  lens2.position.set(eye[0],heaven+eye[1],eye[2]);lens2.lookAt(aim[0],heaven+aim[1],aim[2]);rendre19.viser(eye,aim)
  R.setViewport(0,0,Z,Z);R.setScissor(0,0,Z,Z);R.setScissorTest(true);R.render(world,lens2);const g=c.getContext('2d'),seul=id==='seul'||id==='pied'
  const [p9,x9,y9]=nettete.tirage(px),lu=(regarder13??=vide13())(p9,x9,y9,px),ratee=lu.noire||lu.rien&&!seul;if(ratee){const n=c.essais13=(c.essais13||0)+1;if(lu.noire)photoUne=-31;c.quand13=performance.now()+min(2500,90*n);if(n===3&&mannequin&&!lu.noire){mannequin.root.parent?.remove(mannequin.root);mannequin=null}if(c.isConnected||n<12)wishes.push([k,id,c]);if(n===12)console.warn('vitrine : photo vide',k,id)}
  else{c.essais13=0;g.setTransform(c.width/200,0,0,c.width/200,0,0);g.clearRect(0,0,200,200);g.drawImage(p9,x9,y9,px,px,0,0,200,200);if(c.dataset)c.dataset.prete='1';if(vignettes19.rang.has(k+':'+id))vignettes19.dernieres.set(k+':'+id,c)}
  if(ratee);else if(seul){g.fillStyle='#ffe3a5';for(const [x,y,q] of [[80,128,1],[118,84,-1]]){g.save();g.translate(x,y);g.rotate(.22*q);g.beginPath();g.ellipse(0,-10,13,20,0,0,7);g.fill();g.beginPath();g.ellipse(0,24,10,9,0,0,7);g.fill();g.restore()}}
  if(!ratee){const v=g.createRadialGradient(100,90,60,100,100,150);v.addColorStop(0,'#0000');v.addColorStop(1,'#0b1226cc');g.fillStyle=v;g.fillRect(0,0,200,200)}
 }
 if(mannequin)mannequin.root.visible=false;booth?.clear();R.setScissorTest(false);R.setViewport(0,0,innerWidth,innerHeight);world.background=bg;world.fog.near=near;world.fog.far=far;R.shadowMap.autoUpdate=shadows;town.visible=tv;land.visible=lv;for(const o of ciel9)o.visible=true;rendre19()
}
listeners.push(name=>{if(name==='draw')develop()})
if(!R.software&&typeof C.addEventListener==='function'&&typeof document.createElement==='function')C.addEventListener('webglcontextrestored',()=>setTimeout(()=>{wishes.length=0;photoUne=0;for(const [cle,c] of [...photos]){if(!c.isConnected){photos.delete(cle);continue}const [k,id]=c.sujet13||[];if(!k)continue;delete c.dataset.prete;c.essais13=0;c.avance19=false;vignettes19.dernieres.clear();if(!vignettes19.poser(c,k,id))graver13(c,k);wishes.push([k,id,c])}},500))
//@@
