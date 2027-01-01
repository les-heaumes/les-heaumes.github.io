// Les Heaumes : 19 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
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
 constructor(fin){super();this.fin=fin;this.tissu=null;this.gloss=0;this.aplat=false;this.genre=0;this.tour9=1}
 rond9(part,l){const g=grainSize[l===4?0:l]||1;return max(1,Math.round(part/g))*g/part}
 sets(){return [...super.sets(),['E',4],['D2',3],['D3',3],['G',1]]}
 coupe(c,c2=0xffffff,c3=c2,uv=null,gloss=0){this.tissu=c?{c,uv,a:lin7(c2).map(sqrt),b:lin7(c3).map(sqrt)}:null;this.gloss=c?gloss:0;return this}
 brille(g=0){this.gloss=g;return this}
 vert(x,y,z,nx,ny,nz,u,v,l,sw=0,g=0,k=1){
  const n=super.vert(x,y,z,nx,ny,nz,u*this.tour9,v,l===4?0:l,sw,g,k),q=this.tissu,i=n*4,j=n*3
  if(q){const [U,V]=q.uv?q.uv(x,y,z,u,v):[u,v],[X,Y,W,H]=q.c;this.E[i]=(X+W*clamp(U,.015,.985))/1024;this.E[i+1]=(Y+H*(1-clamp(V,.02,.98)))/1024;for(let e=0;e<3;e++){this.D2[j+e]=q.a[e];this.D3[j+e]=q.b[e]}}else this.E[i]=this.E[i+1]=0
  this.E[i+2]=l===4?max(.5,this.gloss):this.gloss;this.E[i+3]=clamp(k*.5);if((this.G[n]=this.genre)){this.E[i]=this.E[i+1]=.5;this.E[i+2]=0;for(let e=0;e<3;e++)this.D2[j+e]=this.D3[j+e]=0}return n
 }
 geometry(){const g=super.geometry();if(layered){const n=this.n,e=new Uint16Array(n*4),a=new Uint8Array(n*4),b=new Uint8Array(n*4);for(let i=0;i<n*4;i++)e[i]=clamp(this.E[i])*65535+.5;for(let i=0;i<n;i++)for(let k=0;k<3;k++){a[i*4+k]=clamp(this.D2[i*3+k])*255+.5;b[i*4+k]=clamp(this.D3[i*3+k])*255+.5}for(let i=0;i<n;i++)a[i*4+3]=this.G[i];g.setAttribute('et',new T.BufferAttribute(e,4,true));g.setAttribute('d2',new T.BufferAttribute(a,4,true));g.setAttribute('d3',new T.BufferAttribute(b,4,true))}return g}
 tours(n){return this.fin?min(26,Math.round(n<7?n+1:n*1.22)):max(4,Math.round(n*.6))}
 lathe(x,y,z,p,c,l=0,n=14,o={}){if(o.rx||o.ry||o.rz)return super.lathe(x,y,z,p,c,l,n,o);this.tour9=l===9&&!o.arc?this.rond9(tau*max(.12,p[0][0]),l):1;super.lathe(x,y,z,this.fin&&p.length>2&&!o.net?lisse7(p,p.length>5?2:3):p,c,l,this.tours(n),o);this.tour9=1;return this}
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
  this.color(c);this.tour9=tour&&this.rond9?this.rond9(this.tissu?1:mu,l):1;const at=(i,j,k)=>G[(j*w+i)*4+k],faces=double?[1,-1]:[1]
  for(const f of faces){const first=this.n;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
    const i0=i?i-1:tour?nu-1:0,i1=i<nu?i+1:tour?1:nu,j0=max(0,j-1),j1=min(nv,j+1),ux=at(i1,j,0)-at(i0,j,0),uy=at(i1,j,1)-at(i0,j,1),uz=at(i1,j,2)-at(i0,j,2),vx=at(i,j1,0)-at(i,j0,0),vy=at(i,j1,1)-at(i,j0,1),vz=at(i,j1,2)-at(i,j0,2)
    let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;if(nx*nx+ny*ny+nz*nz<1e-14){const q=(j<nv/2?pole:pole2)||pole||[0,1,0];nx=q[0]*sens;ny=q[1]*sens;nz=q[2]*sens}
    if(peint){const q=peint(i/nu,j/nv,at(i,j,0),at(i,j,1),at(i,j,2));this.r=q[0];this.g=q[1];this.b=q[2]}
    this.vert(at(i,j,0),at(i,j,1),at(i,j,2),nx*sens*f,ny*sens*f,nz*sens*f,this.tissu?i/nu:i/nu*mu,this.tissu?j/nv:j/nv*mv,l,sway*(1-j/nv),glow,at(i,j,3)*(f<0?.72:1))}
   for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=first+j*w+i,b=a+w;if(sens*f>0){this.tri(a,a+1,b);this.tri(a+1,b+1,b)}else{this.tri(a,b,a+1);this.tri(a+1,b,b+1)}}}
  this.tour9=1;return this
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
//@@ atours.js
'use strict'
const mises={}, parures={}, coupes={}
const YT=1.34, tube5=(M,pts,r,c,l=0,n=6,o)=>M.strand(pts,typeof r==='number'?()=>r:r,c,l,n,o)
const rond5=(M,x,y,z,r,e,c,n=12,o={})=>{const p=[];n=M.fin?Math.round(n*1.5):n;for(let i=0;i<=n;i++){const v=i/n*tau;p.push([x+r*cos(v),y+r*sin(v)*(o.k||1),z+(o.creux||0)*cos(v)*cos(v)])}M.strand(p,()=>e,c,o.l||0,M.fin?5:3,{brut:true})}
const metal5=(M,y0,y1,g=.55)=>M.coupe(case7('matiere','acier'),0,0,(x,y,z)=>[.04+.92*zig7(atan2(x,-z)/tau*3+.4),(y-y0)/(y1-y0)],g)
const matiere5=(M,nom,k=4,genre='matiere')=>M.coupe(case7(genre,nom),0,0,(x,y,z,u,v)=>[zig7(u*k),zig7(v*k)])
const colle19=(M,x,y,z,e=0)=>{if(z>-.1||M.s!==1||M.m[0]!==1||M.m[3]||M.m[7]||M.m[11])return z;const q=minois19.face(M,x,y);return q===null||abs(q-z)>.16?z:q-e}
const piece5=(M,x,y,z,w,h,c,{ry=0,rx=0,rz=0,b=.012,l=9}={})=>M.at(x,y,colle19(M,x,y,z,.003),ry,()=>M.nappe((u,v)=>{const a=2*u-1,e=1-2*v,q=sqrt(1-.32*e*e),r=sqrt(1-.32*a*a);return [a*q*w*.56,e*r*h*.56,-b*(1-a**4)*(1-e**4)]},M.fin?6:2,M.fin?6:2,c,l),{rx,rz})
const plume5=(M,p,L,rx,rz,c,c2=c,w=.05)=>M.at(p[0],p[1],p[2],0,()=>{M.coupe(case7('petit','plume'),0,0,(x,y,z,u,v)=>[u,v]);const A=lin7(c),B=lin7(c2);M.nappe((u,v)=>{const s=2*u-1,q=w*sin(PI*clamp(.1+v*.88))**.62*(1+.1*sin(v*34)*abs(s)),k=v*L;return [s*q,k-.05*L*(1-s*s)*0-.12*w*abs(s),.24*L*v*v+.35*w*s*s*0-.2*w*(1-s*s),1]},M.fin?4:2,M.fin?10:3,c,0,{sens:-1,double:true,peint:(u,v)=>mel7(A,B,ease((v-.35)/.5))});M.coupe();if(M.fin)M.strand([[0,-.02,0],[0,L*.5,.06*L-.2*w-.006],[0,L*.97,.23*L-.2*w]],u=>.007*(1-.8*u),mixColor(c,0xfff4e0,.5),0,4)},{rx,rz})
const lunettes5=(M,c=brass,r=.068,{y=YT+.018,z=-.27}={})=>{if(peau19){minois19.lunettes(M,c,{r:r*1.04,ep:.0068});return}M.brille(.5);for(const f of [-1,1]){rond5(M,f*.1,y,z,r,.0075,c,12);if(M.fin)M.strand([[f*(.1-r*.5),y+r*.55,z-.004],[f*(.1-r*.1),y+r*.1,z-.004]],()=>.004,0xffffff,0,4);tube5(M,[[f*(.1+r),y+.002,z+.006],[f*.25,y+.012,-.12],[f*.274,y-.008,.0]],.006,c,0,4)}tube5(M,[[-.1+r,y+.004,z-.004],[0,y+.016,z-.016],[.1-r,y+.004,z-.004]],.006,c,0,4);M.brille()}
const son5=(M,c,n=5)=>{if(!M.fin)return;for(const f of [-1,1])for(let i=0;i<n;i++){const x=f*(.085+.03*(i%3)),y=YT-.045-.022*(i>>1)-.006*(i%2);M.ball(x,y,face7(x,y,-.003),.0068,.0068,.0042,c,0,3)}}
const noeud5=(M,x,y,z,s,c)=>{const b=mixColor(c,0x200810,.25);for(const f of [-1,1]){M.nappe((u,v)=>{const a=v*PI,t=u*tau,w=.034*s*sin(a)**.7+.004;return [x+f*(.008+.092*s*v+.0*t),y+w*sin(t)+.022*s*v,z+w*.62*cos(t)*(.6+.4*v)-.008*s,.84+.2*sin(a)]},M.fin?9:5,M.fin?6:3,c,9,{tour:true,sens:-f});M.nappe((u,v)=>{const q=(2*u-1)*.024*s*(1+.5*v);return [x+f*(.01+.055*s*v)+q,y-.15*s*v-(u-.5)**2*.05*s*v,z-.012-.012*sin(v*5),1-.12*sin(v*5)]},M.fin?4:2,M.fin?6:2,b,9,{double:true})}M.ball(x,y,z-.016*s,.026*s,.028*s,.022*s,c,9,6)}
const poche5=(M,x,y,z,w,h,c)=>{piece5(M,x,y,z,w,h,c,{b:.014});piece5(M,x,y+h*.4,z-.008,w*1.06,h*.34,mixColor(c,0x2a1810,.22),{b:.012})}
const bouton5=(M,ys,z,c=brass,x=0)=>{for(const [i,y] of ys.entries()){M.ball(x,y,typeof z==='function'?z(i):z,.0165,.0165,.0105,c,4,6)}}
const bouffe5=(M,os,c,r=.098,liens=null,c2=null)=>{for(const f of [-1,1]){os(f<0?'brasG':'brasD');M.at(f*.225,.94,0,0,()=>{if(c2!==null)M.coupe(case7('manche','creves'),c2,c2,(x,y,z)=>[.5+atan2(x*f,-z)/tau,.45+(y+.1)/.3]);M.nappe((u,v)=>{const h=u*tau,a=PI*mix(.0,.86,v),g=.5+.5*cos(h*10),R=r*sin(a)**.8*(1+(M.fin?.09*(g-.5):0));return [R*sin(h),-.042+r*1.02*cos(a),-R*cos(h),.74+.3*g]},M.fin?30:10,M.fin?7:4,c,9,{tour:true,pole:[0,1,0]});M.coupe();if(liens!==null)M.lathe(0,-.045-r*.93,0,[[.074,-.014],[.09,-.006],[.09,.01],[.074,.016]],liens,9,12)},{rz:f*.16})}}
const manche5=(M,os,f,c,c2)=>{os(f<0?'avantG':'avantD');M.at(f*.225,.94,0,0,()=>{M.nappe((u,v)=>{const h=u*tau,y=mix(-.2,-.375,v),r=mix(.072,.118,ease(v))*(1+.05*v*cos(h*7));return [r*sin(h),y-.05*v*(.5+.5*cos(h)),-r*cos(h),1-.18*v*(.5-.5*cos(h*7))]},M.fin?28:10,M.fin?5:2,c,9,{tour:true});if(M.fin)M.nappe((u,v)=>{const h=u*tau,y=mix(-.24,-.373,v),r=mix(.07,.112,ease(v))*(1+.05*v*cos(h*7));return [r*sin(h),y-.05*v*(.5+.5*cos(h)),-r*cos(h),.6]},21,2,c2??c,9,{tour:true,sens:-1});if(c2!==undefined){const p=[];for(let i=0;i<=(M.fin?28:10);i++){const h=i/(M.fin?28:10)*tau,r=.119*(1+.05*cos(h*7));p.push([r*sin(h),-.375-.05*(.5+.5*cos(h)),-r*cos(h)])}M.strand(p,()=>.0095,c2,9,5,{brut:true})}},{rz:f*.16})}
const retrousse5=(M,os,c,y=-.27)=>{for(const f of [-1,1]){os(f<0?'avantG':'avantD');M.at(f*.225,.94,0,0,()=>M.lathe(0,y,0,[[.062,0],[.084,.008],[.088,.03],[.082,.052],[.064,.058]],c,9,12),{rz:f*.16})}}
const gantelet5=(M,os,f,c)=>{os(f<0?'avantG':'avantD');M.at(f*.225,.94,0,0,()=>{matiere5(M,'cuir',5);M.lathe(0,-.4,0,[[.05,0],[.062,.03],[.072,.12],[.1,.2],[.092,.2]],c,0,12);M.coupe()},{rz:f*.16})}
const genou5=(M,os,f,c)=>{os(f<0?'jambeG':'jambeD');piece5(M,f*.1,.31,-.102,.1,.095,c,{rz:f*.12,b:.01});if(M.fin)for(const s of [-1,1])M.strand([[f*.1+s*.036,.34,-.108],[f*.1+s*.04,.28,-.106]],()=>.004,mixColor(c,0,.45),0,4)}
const cils5=()=>{},rides5=()=>{},paupiere5=(M,c,k=1)=>{if(peau19)return;for(const f of [-1,1])M.ball(f*.1,YT+.05,-.236,.041,.026*k,.027,c,0,10,{rz:f*.1})}
const longs5=M=>{const h=OS.tete,b=OS.buste;M.lie=(x,y)=>{const w=ease((1.2-y)/.24);return [[h,1-w],[b,w]]}}
const ruban5=(M,P,w,c,l=9)=>{const f=chemin7(P);M.nappe((u,v)=>{const p=f(v),q=f(min(1,v+.03)),dx=q[0]-p[0],dy=q[1]-p[1],m=hypot(dx,dy)||1,s=(2*u-1)*w;return [p[0]-dy/m*s,p[1]+dx/m*s,p[2]]},M.fin?2:1,M.fin?P.length*3:P.length+1,c,l,{double:true,sens:-1})}
const collier5=(M,y,r,n,e,cs,{sz=.95,arc=1.5}={})=>{for(let i=0;i<n;i++){const v=-arc+i*2*arc/(n-1);M.ball(r*sin(v),y-.036*cos(v),-r*cos(v)*sz,e,e,e,cs[i%cs.length],4,5)}}
const chapel5=(M,{c=0xb9c3d4,or=0xf0c04a,bord=.41,haut=.27,crete=true,bosse=0}={})=>{metal5(M,-.05,haut);const n=M.fin?34:13,R=courbe7([[0,bord],[.1,bord-.012],[.28,.302],[.36,.287],[.55,.27],[.78,.18],[.93,.07],[1,.0]]),H=courbe7([[0,-.055],[.1,-.05],[.28,.0],[.36,.03],[.55,.13],[.78,haut*.85],[.93,haut*.985],[1,haut]]);M.nappe((u,v)=>{const h=u*tau,t=v,b=bosse*exp7(((h-1.1)/.3)**2+((t-.6)/.12)**2);return [(R(t)-b)*sin(h),H(t)+(t<.12?.012*cos(h*2):0),-(R(t)-b)*cos(h),t<.3?.9:1]},n,M.fin?15:7,c,0,{tour:true,sens:-1,pole2:[0,1,0]});M.nappe((u,v)=>{const h=u*tau,r=mix(bord-.004,.27,v);return [r*sin(h),mix(-.057,-.012,v),-r*cos(h),.42]},n,2,mixColor(c,0x2a3040,.5),0,{tour:true});if(crete)M.nappe((u,v)=>{const a=mix(-1.25,1.25,v),q=(2*u-1)*.026;return [q,.0+(haut+.03)*cos(a)*1.0+.012-.02*abs(2*u-1),(.29+.02)*sin(a)]},4,M.fin?14:6,mixColor(c,0xffffff,.25),0,{sens:-1,double:true});M.coupe();M.brille(.6);M.lathe(0,.012,0,[[.298,-.014],[.309,-.004],[.307,.012],[.29,.016]],or,0,18);if(M.fin)for(let i=0;i<14;i++){const v=i*tau/14;M.ball(.309*sin(v),.0,-.309*cos(v),.0085,.0085,.0085,mixColor(or,0xffffff,.3),0,4)}M.brille()}
const camail5=(M,c=0x8f9bb0)=>{if(peau19){minois19.camail(M,c);return}M.lie=(x,y)=>{const w=ease((1.14-y)/.16);return [[OS.tete,1-w],[OS.buste,w]]};M.coupe(case7('matiere','maille'),0,0,(x,y,z)=>[zig7(atan2(x,-z)/tau*6),zig7(y*3.2)],.3);M.lathe(0,0,.01,[[.262,.93],[.25,.98],[.2,1.04],[.215,1.12],[.262,1.24],[.272,1.33]],c,0,18,{sz:.96});M.coupe()}
const calotte5=(M,c,k=1.05,cap=1.5,rx=.16,n=15)=>coque7(M,c,{k:k+.02,rx:rx+.08}),meche5=(M,pts,r,c)=>meche7(M,pts,r,c)
const pourtour5=(M,c,o={})=>{const ouvre=o.ouvre||62;coque7(M,c,{bas:h=>mix(86,o.bas||120,ease((h-ouvre)/50)),haut:h=>mix(86,o.haut||72,ease((h-ouvre)/40)),masque:h=>ease((h-ouvre)/16),n:15,creux:.1,pointe:12,k:o.k||1.12,rx:0,vrille:.2,...o})}
Object.assign(coupes,{
 chignonHaut(M,o,c,y){coque7(M,c,{bas:bas7(82,94,91),n:20,creux:.05,pointe:3,k:1.075,rx:.5,vrille:.12,c2:mixColor(c,0xffc890,.16)});chignon7(M,c,0,y+.355,.1,.135,{rx:.3,tours:5});M.lathe(0,y+.262,.075,[[.09,-.012],[.104,0],[.09,.012]],o.ruban??mixColor(c,0x200c08,.4),9,12,{rx:.3});for(const f of [-1,1]){meche7(M,[[f*.2,y+.17,-.165],[f*.27,y+.06,-.15],[f*.262,y-.06,-.15],[f*.285,y-.14,-.13],[f*.262,y-.18,-.135]],.026,c);if(M.fin)meche7(M,[[f*.12,y+.03,.262],[f*.1,y-.09,.25],[f*.13,y-.17,.225]],.03,c)}},
 nid(M,o,c,y){const e=mixColor(c,0xffffff,.32);nuage7(M,c,{bas:bas7(56,101,126),k:1.04,gros:.42,relief:.23,n:32,rx:.12,c2:e,pointe:5});const r=dice(17);for(let k=0;k<(M.fin?14:6);k++){const f=k%2?1:-1,h=f*(.95+(k>>1)*.31),b=1.02+r(-.3,.28),s=sin(b)*sin(h),q=-sin(b)*cos(h),Y=cos(b),e1=f*(.05+r(.03)),x=cos(h)*e1,z=sin(h)*e1;meche7(M,[[.255*s,y+.265*Y,.245*q],[.262*s*1.15,y+.3*Y+.018,.25*q*1.15],[.262*s*1.25+x*.55,y+.3*Y+.012,.25*q*1.25+z*.55],[.262*s*1.2+x*1.15,y+.29*Y-.03,.25*q*1.2+z*1.15]],.05,k%3?c:e,{plat:1.15,rond:1,bout:.62})}},
 criniere(M,o,c,y){const e=mixColor(c,0xffb060,.26);chute7(M,c,{y0:y+.08,y1:.6,large:1.3,n:13,creux:.11,pointe:.12,r0:.28,r1:.315,recul:.04,c2:e});M.lie=()=>[[OS.tete,1]];coque7(M,c,{bas:bas7(66,112,130),n:17,creux:.085,pointe:13,k:1.1,rz:.2,c2:e});for(const f of [-1,1]){longs5(M);meche7(M,[[f*.24,y+.05,-.1],[f*.3,y-.1,-.12],[f*.27,y-.28,-.15],[f*.3,y-.42,-.17],[f*.26,y-.52,-.19]],.052,f>0?c:e)}},
 natte(M,o,c,y){coque7(M,c,{bas:bas7(67,103,124),n:18,creux:.055,pointe:7,rz:.36,k:1.08,c2:mixColor(c,0xffffff,.09)});longs5(M);tresse7(M,[[.17,y-.13,.18],[.27,y-.22,.08],[.235,y-.37,-.1],[.17,y-.54,-.2],[.15,y-.66,-.205]],.066,c,{tours:7,c2:mixColor(c,0xffffff,.13)});M.lathe(.15,y-.685,-.205,[[.03,0],[.04,.012],[.03,.026]],o.ruban??0xc52323,9,9);meche7(M,[[.15,y-.68,-.205],[.158,y-.74,-.215],[.14,y-.79,-.2]],.034,c)},
 rase(M,o,c,y){coque7(M,mixColor(c,o.skin??0,.52),{k:1.018,creux:0,pointe:0,n:12,ombre:0});for(let i=0;i<(M.fin?9:5);i++){const u=i/(M.fin?8:4),b=mix(-.95,1.15,u);meche7(M,[[-.05,y+.262*cos(b-.1),.245*sin(b-.1)],[.0,y+.345*cos(b+.1),.325*sin(b+.05)],[.075,y+.3*cos(b+.25),.3*sin(b+.25)]],.075,i%3===1?0xd9d2ca:c,{plat:1.7})}longs5(M);M.lathe(0,y+.12,.3,[[.05,-.02],[.06,0],[.05,.02]],o.ruban??0xc9a040,4,9,{rx:1.0});tresse7(M,[[0,y+.12,.3],[.01,y-.02,.35],[.02,y-.2,.33],[.0,y-.36,.29]],.062,c,{tours:5,c2:0xd9d2ca})},
 epis(M,o,c,y){const e=mixColor(c,0xffd070,.3);coque7(M,c,{bas:bas7(68,97,120),n:13,creux:.11,pointe:24,k:1.1,vrille:1.1,rz:-.3,c2:e});const r=dice(29);for(let i=0;i<(M.fin?9:5);i++){const v=i*2.4,b=.15+.75*sqrt(i/9),X=sin(b)*sin(v),Z=-sin(b)*cos(v),Y=cos(b);const q=i%2?1:-1,x=cos(v)*q*.06,z=sin(v)*q*.06;meche7(M,[[.245*X,y+.262*Y,.24*Z],[.285*X+x*.2,y+.315*Y+.012,.278*Z+z*.2],[.315*X+x*.8,y+.335*Y+.022,.305*Z+z*.8],[.325*X+x*1.6,y+.33*Y+.004,.312*Z+z*1.6]],.052,i%3?c:e,{plat:1.15,rond:1,bout:.72})}},
 bob(M,o,c,y){coque7(M,c,{bas:bas7(67,132,142),n:22,creux:.045,pointe:5,k:1.09,vrille:.1,vol:(h,t)=>.085*ease((t-.45)/.4)*(abs(h)>.8?1:0),c2:mixColor(c,0xc87840,.2)})},
 lisse(M,o,c,y){const e=mixColor(c,0x3a4a7a,.4);chute7(M,c,{y0:y+.08,y1:.52,large:1.2,n:17,creux:.03,pointe:.03,r0:.272,r1:.282,c2:e});M.lie=()=>[[OS.tete,1]];coque7(M,c,{bas:bas7(67,112,128),n:26,creux:.03,pointe:3,k:1.072,vrille:0,c2:e,ombre:.26});longs5(M);for(const f of [-1,1])meche7(M,[[f*.225,y+.08,-.14],[f*.272,y-.08,-.13],[f*.262,y-.28,-.15],[f*.225,y-.46,-.18]],.05,c,{plat:1.7,rond:1,bout:.6})},
 couettes(M,o,c,y){coque7(M,c,{bas:bas7(66,97,116),n:18,creux:.055,pointe:8,k:1.08,c2:mixColor(c,0xffffff,.12)});for(const f of [-1,1]){M.lathe(f*.288,y+.12,.02,[[.036,-.014],[.05,0],[.036,.014]],o.ruban??0xffffff,9,9,{rz:-f*1.2});for(let i=0;i<4;i++){const e=(i-1.5)*.05;meche7(M,[[f*.29,y+.125,.02],[f*.4,y+.19-abs(e)*.4,.02+e],[f*.475,y+.07,.03+e*1.3],[f*.455,y-.08-.03*(i%2),.02+e]],.07,i%2?c:mixColor(c,0xffffff,.12))}}},
 boucles(M,o,c,y){nuage7(M,c,{n:44,gros:.33,relief:.17,k:1.06,c2:mixColor(c,0xa06a3a,.22)})},
 meches(M,o,c,y){coque7(M,c,{bas:bas7(69,100,122),n:15,creux:.08,pointe:17,k:1.09,vrille:.9,rz:-.28,c2:mixColor(c,0xffe0a0,.14)})},
 couronne(M,o,c,y){pourtour5(M,c,{c2:mixColor(c,0xffffff,.16)})},
 ras(M,o,c,y){coque7(M,mixColor(c,o.skin??0,.34),{k:1.022,creux:0,pointe:0,n:14,ombre:0,bas:bas7(69,93,110)})},
 rien(){}
})
const noeud17=(M,s,c,{courbe=0,pans=null,large=.019}={})=>{const b=mixColor(c,0x200810,.22);for(const f of [-1,1]){M.nappe((u,v)=>{const a=v*PI,t=u*tau,w=.036*s*sin(a)**.7+.004,X=f*(.008+.092*s*v);return [X,w*sin(t)+.022*s*v,w*.62*cos(t)*(.6+.4*v)-.008*s+courbe*X*X,.84+.2*sin(a)]},M.fin?9:5,M.fin?6:3,c,9,{tour:true,sens:-f})
 const P=pans?pans(f):[[f*.012*s,-.004*s,-.004*s],[f*.040*s,-.070*s,-.012*s],[f*.062*s,-.150*s,-.006*s]];M.strand(P,u=>.0085*s*(1-.45*max(0,(u-.86)/.14)),b,9,M.fin?6:4,{flat:large/.0085,brut:!M.fin})}
 M.ball(0,0,-.016*s,.028*s,.030*s,.023*s,c,9,6)}
const crane17=(f,az,el,k=1)=>{const a=az*PI/180,e=el*PI/180;return [f*.268*k*sin(e)*sin(a),YT+.282*k*cos(e),-.262*k*sin(e)*cos(a)]}
const natte17=(M,P,r,c,c2,{n=11,fin=.62}={})=>{const f=chemin7(P),m=M.fin?n:Math.round(n*.55);for(let i=m-1;i>=0;i--){const u=i/m,d=1/m,s=i%2?1:-1,k=r*mix(1,fin,u),A=f(max(0,u-.25*d)),B=f(min(1,u+.55*d)),C=u+1.7*d<=1?f(u+1.7*d):[B[0],B[1]-k*1.1,B[2]];M.meche17([[A[0]+s*k*.58,A[1]+k*.30,A[2]-k*.10],[B[0]+s*k*.54,B[1],B[2]+k*.14],[C[0]-s*k*.16,C[1],C[2]+k*.02]],k*.90,c,{e:k*1.10,racine:.66,ventre:.46,file:2.6,bout:.30,n:7,c2,creux:.8,dehors:()=>[s*.45,.10,1]})}}
Object.assign(coupes,{
 sousLin(M,o,c,y){
  const c2=mixColor(c,0xa890cc,.40),ruban=o.ruban??0xf0b13a,G=(f,L)=>L.map(q=>crane17(f,...q));coque7(M,c,{etoffe:()=>M.coupe(),creux:0,pointe:0,ombre:0,k:1.05,rx:.5,n:7,bas:bas7(62,96,124)})
  for(const f of [-1,1]){
   M.meche17(G(f,[[80,95,1.04],[99,112,1.09],[127,126,1.11],[166,133,1.10]]),.060,c,{e:.040,racine:.6,ventre:.5,file:4,bout:.5,c2,n:8})
   M.meche17(G(f,[[78,72,1.03],[101,93,1.08],[129,109,1.12],[168,120,1.12]]),.060,c,{e:.040,racine:.6,ventre:.5,file:4,bout:.5,c2,n:8})
   M.meche17(G(f,[[82,80,1.11],[94,92,1.15],[104,101,1.24],[112,106,1.48]]),.044,c,{e:.030,racine:.6,ventre:.45,file:1.9,c2,n:7})
   M.meche17(G(f,[[5,42,1.07],[34,46,1.10],[62,64,1.12],[79,88,1.13],[90,109,1.18],[98,119,1.50]]),.074,c,{e:.044,racine:.55,ventre:.6,file:2.2,c2,n:8})
   M.meche17(G(f,[[58,78,1.09],[65,100,1.12],[71,120,1.19],[79,134,1.38]]),.040,c,{e:.028,ventre:.5,file:2.3,c2,n:7})
   M.meche17(G(f,[[3,41,1.11],[19,51,1.145],[33,62,1.13],[42,71,1.09]]),.036,c,{e:.027,racine:.65,ventre:.42,file:1.9,c2,n:7})}
  longs5(M);const P=[[0,1.165,.236],[.004,1.080,.306],[-.004,.968,.330],[.004,.850,.322],[0,.745,.304],[0,.672,.296]];natte17(M,P,.068,c,c2);M.meche17([[0,.684,.296],[.006,.612,.304],[-.010,.556,.290],[.012,.500,.306]],.044,c,{e:.044,racine:.75,ventre:.45,file:2.0,c2,n:7,dehors:()=>[0,0,1]})
  M.lathe(0,.648,.309,[[.046,0],[.063,.010],[.063,.038],[.046,.048]],ruban,9,9);M.ball(0,1.146,.262,.068,.047,.060,ruban,9,10);M.at(0,1.150,.322,PI,()=>noeud17(M,1.25,ruban,{large:.017,pans:f=>[[f*.012,-.004,-.012],[f*.078,-.036,-.030],[f*.122,-.098,-.022],[f*.130,-.168,-.004]]}),{rx:.25})}
})
const barbes={
 pleine(M,c){barbe7(M,c,{c2:mixColor(c,0xffffff,.1)});bacchante7(M,c,{w:.125,r:.036,bas:.03})},
 moustache(M,c){bacchante7(M,c,{w:.14,r:.04,bas:.012})},
 crocs(M,c){bacchante7(M,c,{w:.18,r:.034,bas:-.004,leve:.062})},
 bouc(M,c,y){meche7(M,[[0,y-.165,-.222],[0,y-.225,-.262],[.012,y-.31,-.262]],.044,c,{plat:1.3});bacchante7(M,c,{w:.1,r:.02,bas:.012,leve:.02})},
 tresse(M,c,y){barbe7(M,c,{long:.04,vol:.12,c2:mixColor(c,0xffffff,.2)});bacchante7(M,c,{w:.14,r:.036,bas:.03});tresse7(M,[[0,y-.25,-.215],[0,y-.36,-.25],[0,y-.5,-.262]],.062,c,{tours:4,c2:mixColor(c,0xffffff,.25)});M.lathe(0,y-.535,-.262,[[.026,0],[.034,.012],[.026,.026]],brass,4,8);meche7(M,[[0,y-.53,-.262],[0,y-.585,-.262]],.026,c)},
 roussie(M,c){barbe7(M,c,{n:11,long:.08,pointe:.07,vol:.16,c2:mixColor(c,0xb5502a,.55)});bacchante7(M,c,{w:.13,r:.042,bas:.035})},
 fleuve(M,c,y){barbe7(M,c,{n:11,long:.4,pointe:.06,vol:.12,serre:.62,avant:.0,c2:mixColor(c,0xffffff,.3)});bacchante7(M,mixColor(c,0xffffff,.2),{w:.14,r:.036,bas:.07})},
 favoris(M,c,y){for(const f of [-1,1])for(let i=0;i<4;i++)meche7(M,[[f*(.262-.01*i),y+.03-.04*i,-.055-.03*i],[f*(.29-.014*i),y-.04-.045*i,-.085-.035*i],[f*(.275-.016*i),y-.1-.045*i,-.12-.035*i]],.045,c)}}
Object.assign(coupes,{
 chignonBas(M,o,c,y){coque7(M,c,{bas:bas7(80,96,96),n:20,creux:.05,pointe:3,k:1.075,rx:.62,vrille:.1,c2:mixColor(c,0xb07a50,.2)});chignon7(M,c,0,y+.13,.29,.125,{rx:1.1,tours:5})},
 bandeaux(M,o,c,y){coque7(M,c,{bas:bas7(68,114,122),n:22,creux:.045,pointe:4,k:1.085,vrille:0,vol:(h,t)=>.05*ease((t-.4)/.4)*(abs(h)>.7&&abs(h)<2?1:0),c2:mixColor(c,0xffffff,.1)})},
 crin(M,o,c,y){coque7(M,c,{bas:bas7(68,118,132),n:14,creux:.09,pointe:14,k:1.11,vrille:.5,rz:.25,c2:mixColor(c,0xffa050,.25)});for(const f of [-1,1])for(let i=0;i<2;i++)meche7(M,[[f*.25,y+.02,-.06+.1*i],[f*.33,y-.09,-.07+.1*i],[f*.28,y-.18,-.06+.1*i],[f*.335,y-.235,-.05+.09*i]],.06,c)}
})
Object.assign(mises,{
 odile:{taille:[.97,1.05],port:{urx:.05,trx:.05},spec:{style:'chignonHaut',top:0x6f2a86,coupe:'corsage',c2:0xf0b8dc,c3:0xfdf6ea,robe:0x6a2380,basque:'brode',b2:0xf6c244,b3:0xf0a8d4,jupon:0xfdf6ea,plis:13,trim:0xf6c244,col:'fraise',colC:0xfdf8ee,apron:0xf8f0de,bavette:false,a2:0xb98ad0,scarf:undefined,sleeves:0xf6ead0,manche:'galon',m2:0x8a35a0,m3:0xd9a8e0,belt:0x3a1c4a,held:'etoffe',nez:[.03,.034,.05],frown:.02,iris:0x5f8a4a,bouche:{biais:1,w:.042}}},
 aldric:{taille:[.95,1.08],port:{urx:.06,ury:.05},spec:{style:'ras',beard:'crocs',top:0x2b2f5e,coupe:'pourpoint',c2:0x3f4684,c3:0xf0c04a,basque:'plis',b3:0xf0c04a,manche:'creves',m2:0xf0dcb4,m3:0xf0c04a,low:0x7a2f3a,trim:0xf0c04a,hat:null,scarf:undefined,cape:undefined,belt:0xc9a040,iris:0x3a5a8a,vieux:false}},
 garin:{taille:[1.17,1.03],port:{urx:-.07,trx:-.02,sourcil:-.3},spec:{style:'rien',beard:'roussie',beardColor:0x2c2020,top:0x9a8a74,coupe:'lacee',c2:0xc58a62,c3:0x3a2218,brasNus:true,sleeves:0xb9a184,low:0x33343f,apron:0x5a3522,a2:0x2f1c12,tissu7:'cuir',belly:.03,frown:.5,gros:.018,nez:[.05,.044,.05],boots:true,crane:.95,iris:0x5a5a6a,front:.4}},
 jehanne:{taille:[1.03,.95],port:{urx:-.04},spec:{style:'chignonBas',top:0x2f6f7f,coupe:'corsage',c2:0xe0a050,c3:0xf6ead0,robe:0x9a4a30,basque:'bande',b2:0x7a3424,b3:0xe0a050,apron:0xe0b98c,a2:0x8a5a3a,sleeves:0xd98a58,manche:'uni',m3:0xf0c890,trim:0xf0c890,hair:0x2c1f20,belt:0x5a2f22,iris:0x3a7a6a}},
 milo:{taille:[.72,.72],port:{},spec:{style:'boucles',top:0xf0a03c,coupe:'rayeH',c2:0xf6e6b8,c3:0x7a3a20,basque:'rayeH',b2:0xf6e6b8,b3:0xf0a03c,low:0x4a5a6a,held:'glaive',crane:1.08,laugh:false,cape:undefined,rousseur:11,oeil:1.1,iris:0x4a7a3a,bouche:{w:.06,dy:.02}}},
 isaure:{taille:[1,1.03],port:{trx:-.02},spec:{style:'sousLin',hat:null,oreilles:false,hair:0x2a2230,top:0x3565b2,coupe:'sobre',c2:0x3565b2,c3:0xe0a02c,robe:0x3565b2,basque:'plis',b3:0xfbf6ea,plis:9,fronce:[.105,.62],trim:0xfbf6ea,belt:false,col:'rien',brasNus:true,sleeves:0x3565b2,manche:'uni',m3:0x3565b2,held:['heaume','torchon'],iris:0x5b98e0,oeil:1.08,prunelle:1.22,haut7:.018,gros:.0068,fard:.55,bouche:{levres:false,w:.058,dy:.019,y:.010,c:0x8a2f2c}}},
 aubin:{taille:[.88,1.15],port:{urx:.09,trx:.08},spec:{style:'meches',hair:0xd9a244,hat:null,top:0xf6ead0,coupe:'tabard',c2:0xc02a2a,c3:0xffd97a,basque:'devant',b2:0xc02a2a,b3:0xffd97a,sleeves:0xc02a2a,manche:'rayeV',m2:0xf6ead0,m3:0xffd97a,bouffe:.03,lien:0xffd97a,low:0xc02a2a,trim:0xffd97a,col:'montant',cape:undefined,held:'plume',nez:[.028,.03,.06],crane:.96,iris:0x4a8ab0,bouche:{w:.062,dy:.02}}},
 basile:{taille:[1.05,.88],port:{urx:.03,trx:.03,sourcil:.4},spec:{style:'nid',beard:'moustache',top:0x2f8f6a,coupe:'pourpoint',c2:0x57b088,c3:0xf0a03c,basque:'devant',b2:0x57b088,b3:0xf0a03c,manche:'revers',m2:0x57b088,m3:0xf0a03c,low:0x8a6a3e,bouffant:.3,trim:0xf0a03c,col:'rien',scarf:undefined,belly:.06,cape:undefined,crane:1.05,nez:[.045,.04,.045],vieux:true,brow:0xd9d6d0,gros:.017,iris:0x4a90b0}},
 perrine:{taille:[1.05,.94],port:{sourcil:.3},spec:{style:'natte',ruban:0xe2572f,hat:null,top:0xe08a34,coupe:'corsage',c2:0xe2572f,c3:0xfdf4e2,robe:0xe08a34,basque:'etages',b2:0xf0a850,b3:0xe2572f,sleeves:0xfdf4e2,brasNus:true,apron:0xffffff,a2:0xe2572f,bavette:false,trim:0xe2572f,col:'rabat',colC:0xffffff,belly:.05,held:'balai',nez:[.034,.03,.036],fard:.8,iris:0x6a8a3a,bouche:{w:.056,dy:.02}}},
 aubry:{taille:[1.1,.96],port:{urx:-.07,trx:-.1,clin:.4,sourcil:.25},spec:{style:'ras',beard:'moustache',beardColor:0xefe6d6,hat:null,top:0xf6ead0,coupe:'boutons',c2:0xfffaf0,c3:0xc98a48,basque:'plis',b3:0xd9bf8e,low:0xb8a88c,apron:0xffffff,a2:0xd9bf8e,trim:0xd9bf8e,col:'montant',belly:.1,crane:1.02,vieux:true,iris:0x6a5a4a}},
 colas:{taille:[.98,1.0],port:{urx:-.05},spec:{style:'meches',hat:null,top:0xf0d27a,coupe:'rayeV',c2:0xfdf0c8,sleeves:0xf0d27a,manche:'rayeV',m2:0xfdf0c8,m3:0xe2572f,brasNus:true,low:0x3f6f9a,apron:undefined,trim:0xe2572f,short:true,belt:0x5a3a22,nez:[.042,.036,.05],rousseur:5,iris:0x4a7a3a,bouche:{w:.064,dy:.022}}},
 thibaud:{taille:[1.13,.93],port:{urx:.06,trx:.04},spec:{style:'couronne',beard:'crocs',beardColor:0x7a3a1c,hair:0x7a3a1c,hat:null,top:0xf6ead0,coupe:'boutons',c2:0xfffaf0,c3:0x28406f,low:0x28406f,apron:0x28406f,carreaux:0xf6ead0,a2:0x1c2c50,trim:0xf0b43c,belly:.09,nez:[.05,.044,.05],blush:0xd84a3a,fard:.9,iris:0x5a4a2a}},
 martin:{taille:[.86,1.1],port:{urx:-.1,trx:.06,sourcil:.2},spec:{style:'epis',hair:0xd0803a,hat:null,top:0x7a5230,coupe:'boutons',c2:0xf4ead4,c3:0xc9a05a,sleeves:0xf4ead4,manche:'uni',m3:0x6d9a48,low:0x8a6a44,trim:0x6d9a48,boots:true,short:false,basque:'plis',b3:0x5a3a22,crane:1.0,nez:[.036,.034,.05],rousseur:23,iris:0x5a8a4a,bouche:{w:.044,dy:.008}}},
 mahaut:{taille:[.95,1.03],port:{trz:.07,sourcil:.3},spec:{style:'criniere',hat:null,hair:0xd0522a,top:0xfff2e6,coupe:'fleurs',c2:0xe0608a,c3:0xf6c244,robe:0x6fa84c,basque:'plis',b3:0xe0608a,sleeves:0xfff2e6,manche:'galon',m2:0xe0608a,m3:0x7dab49,bouffe:.02,lien:0x7dab49,trim:0x7dab49,col:'rabat',colC:0xffffff,belt:0x5f8f3f,held:'fleurs',rousseur:31,iris:0x3a8a5a}},
 florimond:{taille:[.88,1.05],port:{urx:.05,trz:-.05,sourcil:.25},spec:{style:'boucles',hat:null,beard:'bouc',top:0x6a2f9a,coupe:'losange',c2:0x8a4ac0,c3:0xf6c244,basque:'etages',b2:0xf6c244,b3:0xf6c244,manche:'creves',m2:0xf6c244,m3:0xf6c244,low:0xf6c244,bouffant:.42,trim:0xf6c244,col:'fraise',colC:0xfdf6ea,cape:undefined,held:'luth',cils:true,iris:0x3a8a8a,bouche:{biais:1,w:.05}}},
 ysee:{taille:[.9,1.12],port:{urx:-.03,trx:-.06},spec:{style:'lisse',top:0x1d2a5c,coupe:'etoiles',c2:0xffe08a,c3:0xcfe0ff,robe:0x1d2a5c,basque:'semis',b2:0xffe08a,b3:0xf6d060,trim:0xf6d060,col:'rien',cape:undefined,held:'livre',belt:0xf6d060,iris:0x4a5ab0,bouche:{w:.036,dy:.01}}},
 tibere:{taille:[.92,1.0],port:{urx:-.14,trx:.04},spec:{style:'couronne',hair:0xd9d4cc,beard:'fleuve',beardColor:0xd9d4cc,hat:null,top:0x5a3f5f,coupe:'bure',low:0x3a3040,robe:0x5a3f5f,basque:'bande',b2:0x3f2f4a,b3:0xc9a040,trim:0xc9a040,manchon:.02,brow:0xe8e2da,gros:.017,nez:[.034,.034,.066],vieux:true,fard:.3,iris:0x4a6a8a,bouche:{c:0x8a4a3c}}},
 nine:{taille:[1.0,.93],port:{urx:-.03,ury:.06,sourcil:.45},spec:{style:'bob',hat:null,hair:0x4a2a1a,top:0xfdf8ee,coupe:'rayeH',c2:0x5f9ac0,c3:0xe0702f,robe:0x2f7391,basque:'etages',b2:0x4f93b4,b3:0xfdf8ee,sleeves:0xfdf8ee,manche:'rayeH',m2:0x5f9ac0,m3:0xe0702f,brasNus:true,apron:0xcfe4f0,a2:0xe0702f,bavette:false,trim:0xe0702f,held:'linge',nez:[.03,.03,.052],iris:0x7a5a2a,bouche:{w:.054,dy:.02}}},
 bertrande:{taille:[1.12,1.06],port:{urx:.03},spec:{style:'natteCouronne',hair:0xe8cf8a,top:0x5f8f3f,coupe:'corsage',c2:0x9cc070,c3:0xf6ead0,robe:0x3f7257,basque:'bande',b2:0x2c5641,b3:0xf0c04a,jupon:0xf6ead0,plis:14,apron:undefined,sleeves:0xf6ead0,brasNus:true,bouffe:.03,trim:0xf6ead0,boots:true,held:null,belt:0x7a4a2c,iris:0x4a90b8,fard:.75,bouche:{w:.056,dy:.018}}},
 anselme:{taille:[1.0,.98],port:{urx:-.1},spec:{style:'couronne',beard:'tresse',top:0x6b3a34,coupe:'matelas',c3:0xd9a441,basque:'plis',b3:0xd9a441,manche:'revers',m2:0x8a4a40,m3:0xd9a441,low:0x4a4a55,cape:0x8a2a2a,doublure:0xd9a441,trim:0xd9a441,nez:[.046,.044,.055],held:'miettes',vieux:true,brow:0xf0ebe2,gros:.018,iris:0x4a7aa0}},
 clarisse:{taille:[.92,1.1],port:{urx:.07,trx:.05,sourcil:-.2},spec:{style:'rien',hair:0xe8cf8a,top:0xf8f4ea,coupe:'rayeV',c2:0x23202c,robe:0xf8f4ea,basque:'rayeV',b2:0x23202c,b3:0xc52323,manche:'rayeV',m2:0x23202c,m3:0xc52323,trim:0x23202c,col:'montant',colC:0xc52323,cape:undefined,held:'livre',belt:0xc52323,frown:.35,iris:0x4a90c0,fard:.4,bouche:{w:.036,dy:.006}}},
 lison:{taille:[.7,.7],port:{sourcil:.3},spec:{style:'couettes',ruban:0xf6c244,top:0xf8f4ea,coupe:'corsage',c2:0xd8587a,c3:0xffffff,robe:0xd8587a,basque:'semis',b2:0xffe0ea,b3:0xf6c244,apron:0xfdf6ea,a2:0xf6c244,trim:0xf6c244,col:'rabat',colC:0xffffff,bouffe:.03,crane:1.08,rousseur:7,oeil:1.12,iris:0x4a90c0,bouche:{w:.05,dy:.02}}},
 guilhem:{taille:[1.0,.98],port:{urx:-.2,trx:.16},spec:{style:'meches',beard:'favoris',hat:null,top:0x9a7a3c,coupe:'matelas',c3:0xc9482f,basque:'bande',b2:0x7a5c28,b3:0xc9482f,manche:'revers',m2:0x7a5c28,m3:0xc9482f,low:0x5a4a33,trim:0xc9482f,scarf:0xc9482f,bag:false,boots:true,nez:[.034,.036,.072],iris:0x5a6a3a,bouche:{w:.066,dy:.02,biais:1}}},
 pernelle:{taille:[1.04,1.0],port:{urx:.02},spec:{style:'natte',ruban:0xe0702f,hat:null,top:0xe0702f,coupe:'sobre',c3:0xf6ead0,low:0x5a6a3f,sleeves:0xe0702f,brasNus:true,trim:0xf6ead0,col:'rabat',colC:0xf6ead0,apron:0x8a5a34,a2:0x4a2c1c,tissu7:'cuir',short:false,basque:'plis',b3:0xf6ead0,boots:true,held:'chope',cils:true,levres:true,iris:0x6a7a3a}},
 safiya:{taille:[.98,1.0],port:{urx:.04,sourcil:.3},spec:{style:'rien',hat:null,top:0x9a2a4a,coupe:'galon',c2:0xf6c868,c3:0xe8a83c,robe:0x8a2444,basque:'brode',b2:0xf6c868,b3:0xe8a83c,manche:'galon',m2:0xf6c868,m3:0xe8a83c,plis:14,trim:0xe8a83c,col:'rien',apron:undefined,belt:0xe8a83c,iris:0x7a4a1c,bouche:{w:.05,dy:.018}}},
 goulven:{taille:[1.02,.98],port:{urx:-.05,clin:.25},spec:{style:'couronne',beard:'pleine',hat:null,top:0xf6ead0,coupe:'rayeH',c2:0x28506f,c3:0x28506f,manche:'rayeH',m2:0x28506f,m3:0x28506f,low:0xd9a02c,trim:0x28506f,short:true,boots:true,revers:0xe8b030,held:'canne',nez:[.044,.042,.056],vieux:true,gros:.018,iris:0x4a90a8}},
 rozenn:{taille:[1.13,1.0],port:{urx:.07,trx:.03},spec:{style:'crin',hat:null,hair:0xc8481c,top:0x2f8fb0,coupe:'corsage',c2:0xf6c244,c3:0xf6ead0,robe:0x28506f,basque:'bande',b2:0x1c3a54,b3:0xf6c244,apron:0xf6ead0,a2:0x2f8fb0,bavette:false,sleeves:0xd9f0f4,brasNus:true,trim:0xf6c244,col:'rabat',colC:0xf6ead0,belly:.04,blush:0xe0604a,fard:.85,rousseur:41,iris:0x3a8a7a,bouche:{w:.066,dy:.022}}},
 yann:{taille:[1.12,1.09],port:{urx:.03},spec:{style:'ras',top:0xf6ead0,coupe:'rayeH',c2:0xc52323,c3:0xc52323,brasNus:true,sleeves:'peau',basque:'rayeH',b2:0xc52323,b3:0x3a4a6a,low:0x3a4a6a,trim:0x3a4a6a,held:null,boots:true,crane:.94,iris:0x4a5a3a,bouche:{w:.056,dy:.018}}},
 maelle:{taille:[.98,1.1],port:{urx:.08,trx:.05,brz:.03},spec:{style:'natte',ruban:0xffc84a,hat:null,top:0x1f2f55,coupe:'boutons',c2:0xf6ead0,c3:0xffc84a,manche:'revers',m2:0xc52323,m3:0xf0c04a,basque:'plis',b3:0xf0c04a,low:0xf6ead0,trim:0xf0c04a,col:'montant',cape:undefined,boots:true,held:'epee',belt:0xc52323,cils:true,iris:0x3a8a9a,bouche:{levres:true,c:0xa83a34,biais:1}}},
 brune:{taille:[1.02,1.06],port:{urx:.08,sourcil:-.35},spec:{style:'rase',ruban:0xc9d3e6,top:0x5a1f2a,coupe:'matelas',c3:0xc9d3e6,manche:'uni',m3:0xc9d3e6,basque:'plis',b3:0xc9d3e6,low:0x2f3344,trim:0xc9d3e6,scarf:undefined,boots:true,held:'epee',frown:.5,cils:true,iris:0x6a7a8a,bouche:{levres:true,c:0x9a3a38,w:.042,dy:.004,biais:-1}}},
 garde1:{taille:[.95,1.07],port:{urx:.1,trx:.06},spec:{style:'nattesBasses',hat:null,hair:0x6a3a1c,top:0x1f4d9c,coupe:'tabard',c2:0x2f66c4,c3:0xffd35a,basque:'devant',b2:0x2f66c4,b3:0xffd35a,sleeves:0x8f9bb0,manche:'maille',m3:0xf0c04a,low:0x2f3a5a,trim:0xf0c04a,col:'rien',held:'hallebarde',boots:true,frown:.3,cils:true,iris:0x4a6ab0,bouche:{levres:true,c:0xa84440,w:.036,dy:.006}}},
 garde2:{taille:[1.1,.98],port:{urx:-.1,trx:-.06,clin:.36,brz:.04},spec:{style:'meches',hat:null,beard:'pleine',top:0x9a2222,coupe:'tabard',c2:0xd0403a,c3:0xffd35a,basque:'devant',b2:0xd0403a,b3:0xffd35a,sleeves:0xc9b088,manche:'uni',m3:0xf0c04a,low:0x5a4a3a,trim:0xf0c04a,col:'rien',held:'hallebarde',boots:true,belly:.05,iris:0x6a5a3a,gros:.017,frown:-.2}},
 ondine:{taille:[1.0,1.02],port:{ury:.05,sourcil:.3},spec:{style:'chignonHaut',hair:0x5a2f1c,top:0x2f7a5a,coupe:'corsage',c2:0xf6c244,c3:0xfdf6ea,robe:0x2f7a5a,basque:'brode',b2:0xf6c244,b3:0xa8d8b8,sleeves:0xf6ead0,manche:'uni',m3:0xf6c244,trim:0xf6c244,apron:0xfff6e4,a2:0x2f7a5a,bavette:false,scarf:undefined,belly:.02,col:'rabat',colC:0xfdf6ea,iris:0x7a4a2a,bouche:{w:.058,dy:.022}}},
 groslouis:{taille:[1.28,1.12],port:{urx:-.03},spec:{style:'ras',beard:'pleine',top:0xb52a2a,coupe:'lacee',c2:0xe0a878,c3:0xf6ead0,basque:'plis',b3:0x7a1c1c,manche:'uni',m3:0x7a1c1c,brasNus:true,low:0x3a3f55,trim:0x7a1c1c,belly:.06,boots:true,frown:.3,gros:.02,crane:.88,hat:null,iris:0x5a7a9a}},
 sibylle:{taille:[.9,1.04],port:{urx:-.05,trx:-.05,sourcil:.3},spec:{style:'chignonHaut',hair:0xe4e0da,top:0x2f6f5f,coupe:'galon',c2:0xe6ead8,c3:0xd9c06a,robe:0x24584c,basque:'brode',b2:0xe6ead8,b3:0xd9c06a,manche:'galon',m2:0xe6ead8,m3:0xd9c06a,trim:0xd9c06a,col:'montant',apron:0xe6ead8,a2:0x2f6f5f,bavette:false,scarf:undefined,brow:0xd9d4cc,vieux:true,iris:0x4a8a6a,fard:.45,bouche:{w:.04}}}
})
Object.assign(coupes,{
 natteCouronne(M,o,c,y){const e=mixColor(c,0xffffff,.26);coque7(M,c,{bas:bas7(76,100,96),n:22,creux:.045,pointe:3,k:1.07,rx:.42,vrille:0,c2:e});const P=[];for(let i=0;i<=16;i++){const v=i/16*tau+PI;P.push([.262*sin(v),y+.165+.028*cos(v),-.252*cos(v)+.012])}tresse7(M,P,.07,c,{tours:13,c2:e});for(const f of [-1,1])meche7(M,[[f*.19,y+.13,-.19],[f*.255,y+.04,-.165],[f*.25,y-.05,-.16],[f*.27,y-.1,-.15]],.024,c)},
 nattesBasses(M,o,c,y){coque7(M,c,{bas:bas7(74,104,124),n:18,creux:.05,pointe:5,k:1.05,c2:mixColor(c,0xffffff,.1)});for(const f of [-1,1]){longs5(M);tresse7(M,[[f*.23,y-.08,.08],[f*.285,y-.2,.02],[f*.25,y-.36,-.11],[f*.215,y-.5,-.19]],.052,c,{tours:5,c2:mixColor(c,0xffffff,.14)});M.lathe(f*.212,y-.525,-.195,[[.024,0],[.032,.011],[.024,.022]],0xf0c04a,9,8);meche7(M,[[f*.212,y-.52,-.195],[f*.21,y-.585,-.2]],.026,c)}}
})
const coiffe5=(M,c,o={})=>coque7(M,c,{etoffe:()=>M.coupe(case7('matiere',o.tissu||'feutre'),o.c3||0,0,(x,y,z,u,v)=>[zig7(u*4),1-v]),creux:0,pointe:0,ombre:.12,n:14,vrille:0,...o,k:(o.k||1.13)+(peau19?.035:0)})
const aile5=(M,f,c)=>M.nappe((u,v)=>{const a=v-.5,L=mix(.05,.62,u);return [f*L,YT+.2+.25*sin(u*2.0)-.1*u*u+.05*cos(a*PI)*(1-u*.4),mix(-.235,.2,v)*(1-.5*u)+.05*u,1-.14*abs(a)]},M.fin?14:5,M.fin?8:3,c,9,{double:true,sens:-f})
const seau5=(M,x,y,z)=>M.at(x,y,z,0,()=>{M.lathe(0,0,0,[[.0,.004],[.095,0],[.112,.1],[.134,.22],[.136,.232],[.12,.226]],0x9a6a3c,3,13,{net:true});for(const k of [.05,.17]){M.brille(.3);M.lathe(0,k,0,[[.1+.17*k,-.013],[.113+.17*k,0],[.1+.17*k,.013]],iron,0,13);M.brille()}M.brille(.6);M.disc(0,.2,0,.122,0x7fc4dc,0,13);M.brille();tube5(M,[[-.128,.22,0],[-.09,.3,0],[0,.335,0],[.09,.3,0],[.128,.22,0]],.008,iron,0,5)})
const pigeon5=(M,x,y,z,ry)=>M.at(x,y,z,ry,()=>{M.ball(0,.06,0,.056,.062,.092,0x9aa4b4,0,10);for(const f of [-1,1])M.nappe((u,v)=>[f*(.05+.012*sin(PI*u)),.075-.05*v*(1-u*.5),mix(-.05,.13,u),1-.2*v],8,3,0x76828f,0,{double:true});M.ball(0,.14,-.06,.039,.04,.041,0x7a8a9a,0,9);M.brille(.6);M.ball(0,.105,-.045,.045,.032,.042,0x4f9a8a,0,8);M.brille();M.lathe(0,.136,-.096,[[.011,0],[0,.03]],0xf0a03c,0,6,{rx:-PI/2});M.box(0,.05,.12,.055,.014,.1,0x5a6474,0,{rx:.3});for(const s of [-1,1])M.ball(s*.03,.15,-.082,.0085,.0085,.006,0xff7a3a,0,5)})
const flacons5=(M,p,L)=>{tube5(M,p,.0145,0x5a3a22,9,6,{flat:1.5});const f=chemin7(p);L.forEach(([c,forme],i)=>{const q=f((i+.6)/(L.length+.2)),[x,y,z]=[q[0],q[1]-.05,q[2]-.022];if(forme){M.brille(.7);M.lathe(x,y-.03,z,[[.0,0],[.03,.006],[.036,.035],[.015,.06],[.014,.078]],c,0,9);M.brille();M.lathe(x,y+.046,z,[[.016,0],[.014,.018],[0,.02]],0xb98a58,0,7)}else{M.ball(x,y,z,.037,.042,.032,c,9,9);M.lathe(x,y+.034,z,[[.013,0],[.027,.026]],c,9,8);M.lathe(x,y+.03,z,[[.016,-.004],[.02,0],[.016,.004]],0xf0dcb4,9,7)}})}
Object.assign(parures,{
 odile(M,os){os('tete');for(const [x,z,c] of [[-1,.3,0xf0c04a],[1,-.25,0xd8e2f0]]){tube5(M,[[-x*.2,YT+.47,.1+z*.12],[x*.2,YT+.29,.1-z*.12]],.0085,c,4,5);M.ball(-x*.205,YT+.476,.1+z*.125,.027,.027,.027,c===0xf0c04a?0xe2572f:c,4,8)}minois19.lunettes(M,brass,{r:.070,bas:.004});for(const f of [-1,1]){M.ball(f*.284,YT-.095,.0,.017,.017,.017,0xf0c04a,4,7);M.ball(f*.284,YT-.13,.0,.013,.02,.013,0x8a35a0,4,7)}
  bouffe5(M,os,0x7d3195,.118,0xf6c244,0xf0b8dc);os('buste');for(const f of [-1,1])ruban5(M,[[f*.03,1.05,.13],[f*.14,1.052,.03],[f*.165,1.01,-.1],[f*.13,.86,-.205],[f*.115,.72,-.222],[f*.12,.63,-.222]],.018,0xffe27a);if(M.fin)for(const f of [-1,1])for(let i=0;i<9;i++){const x=f*(.128-.0015*i),y=.9-.033*i,z=minois19.face(M,x,y,-.21);M.box(x,y,z,i%3?.012:.022,.0045,.004,0x3a2a20)}
  os('avantG');M.ball(-.297,.668,-.05,.048,.048,.034,0xc52323,9,11);M.lathe(-.297,.668,-.035,[[.046,-.012],[.052,0],[.046,.012]],0xf0c04a,9,10,{rx:PI/2});for(let i=0;i<6;i++)M.ball(-.297+.026*sin(i*1.05),.668+.026*cos(i*1.05),-.084+.006*(i%2),.0075,.0075,.0075,[0xffffff,0xf0c04a,0x5fb0d0][i%3],4,5)
  os('bassin');M.at(.17,.5,-.262,0,()=>{for(const s of [-1,1]){M.strand([[s*.004,.0,0],[-s*.016,-.08,-.004],[-s*.02,-.15,-.004]],u=>.0085*(1-.75*u),0xd8e2f0,4,5,{flat:.5});rond5(M,s*.027,.034,0,.024,.0075,0xf0c04a,10)}ruban5(M,[[0,.12,.02],[0,.06,.004]],.006,0x3a1c4a)},{rx:.12});poche5(M,-.1,.4,-.335,.12,.1,0xf0e4c8);tube5(M,[[-.13,.44,-.345],[-.145,.5,-.35]],.006,0xd8587a,9,4)},
 aldric(M,os){os('tete');coiffe5(M,0x7a2f3a,{bas:bas7(66,84,92),k:1.12,rx:.1,vol:h=>.05*sin(h)});minois19.tour(M,0xf0c04a,{av:33,co:29,ar:25,k:.052,r:.030,plat:1.5});plume5(M,[.23,YT+.16,-.02],.36,-.2,-.42,0x2f8f6a,0xe2572f,.05);for(const f of [-1,1])M.ball(f*.279,YT-.09,.0,.014,.014,.014,0xf0c04a,4,6)
  os('buste');[[0xb82a2a,.0,.2],[0xe2572f,.045,.185],[0x7a2a4a,.085,.162]].forEach(([c,h,r])=>{matiere5(M,'tricot',6);M.lathe(0,.985+h,0,[[r-.06,-.02],[r,-.008],[r+.004,.016],[r-.012,.042],[r-.06,.05]],c,0,16,{sz:.92});M.coupe()});for(const [x,c,L] of [[-.1,0xb82a2a,.36],[.02,0xe2572f,.44],[-.03,0x7a2a4a,.27]])ruban5(M,[[x,1.0,-.19],[x*1.1,1.0-L*.4,-.222-.004*(x>0)],[x*1.15+.01,1.0-L,-.24-.01*(x>0)]],.036,c)
  os('brasG');M.at(-.33,.76,.02,0,()=>{for(const [dy,c] of [[0,0x2f7391],[.1,0xf6c244]]){M.cyl(0,dy,0,.057,.057,.56,c,9,12,{rx:PI/2});for(const s of [-1,1])for(const q of [.05,.034,.018])M.lathe(0,dy,s*.281,[[q-.004,-.003],[q,.003],[q-.004,.006]],mixColor(c,0xffffff,.3),9,9,{rx:s*PI/2})}},{rx:.1,rz:.1})},
 garin(M,os){os('tete');minois19.tour(M,0x7a3a24,{av:47,co:30,ar:10,k:.010,r:.017,plat:2});{const n=minois19.sur(180,10,.03);M.ball(n[0],n[1],n[2],.032,.028,.022,0x7a3a24,9,8);for(const s of [-1,1])ruban5(M,[[n[0]+.01*s,n[1],n[2]],[.055*s,n[1]-.07,n[2]+.035],[.045*s,n[1]-.17,n[2]+.045]],.020,0x7a3a24)}
  os('buste');piece5(M,0,.75,-.226,.14,.1,0x3a2218,{b:.012,l:0});{const z=minois19.face(M,0,.76,-.24);tube5(M,[[-.03,.77,z+.004],[-.035,.855,z-.002]],.008,iron,4,5);tube5(M,[[.03,.77,z+.004],[.03,.84,z-.002]],.006,0xc98a4a,4,5)}M.lie=(x,y)=>[[0,1]];for(let i=0;i<5;i++){const x=-.14+.07*i,y=.40+.05*(i%2);M.ball(x,y,minois19.face(M,x,y,-.3),.013,.016,.004,0x2a1610,0,6)}os('bassin');M.at(.27,.5,-.02,0,()=>{tube5(M,[[0,.06,0],[0,-.16,0]],.015,0x8a5a34,3,6);M.box(0,.09,0,.055,.065,.14,0x6b7590,4,{soft:.3})});gantelet5(M,os,-1,0x6a3a22);os('avantG')},
 jehanne(M,os){const y=YT;os('tete');tube5(M,[[-.16,y+.3,.27],[.15,y+.06,.33]],.011,0xc98a4a,3,6);meche7(M,[[-.16,y+.3,.27],[-.215,y+.335,.265],[-.25,y+.375,.25]],.026,0x2f8fb0,{plat:1});minois19.tour(M,0xe0a050,{av:35,co:23,ar:12,k:.030,r:.026,plat:1.5});{const q=minois19.sur(30,37,.050);noeud5(M,q[0],q[1],q[2],.95,0xe0a050)};son5(M,0x8a4a30,4);for(const [x,Y] of [[-.178,-.118],[-.148,-.150]])M.ball(x,y+Y,face7(x,y+Y,-.003),.016,.01,.006,0x3fa0b8,0,6)
  os('buste');collier5(M,1.0,.168,15,.021,[0xb9603c,0x3f7f8f,0xf0dcb4]);bouffe5(M,os,0xe59a66,.108,0xb9603c);for(const f of [-1,1]){os(f<0?'avantG':'avantD');M.at(f*.225,.94,0,0,()=>M.lathe(0,-.37,0,[[.05,0],[.057,.02],[.052,.05]],0xb98a70,0,9),{rz:f*.16})}
  os('bassin');for(const [x,Y,z,r,c] of [[-.12,.36,-.355,.036,0x3fa0b8],[.1,.45,-.322,.026,0xf6ead0],[.05,.3,-.37,.022,0xb9603c],[.15,.33,-.35,.018,0x3f7f8f]])M.ball(x,Y,z,r,r*1.25,.008,c,0,8);M.at(.25,.53,-.14,0,()=>{for(let i=0;i<3;i++){tube5(M,[[(i-1)*.022,-.02,0],[(i-1)*.045,.12,0]],.007,[0xc98a4a,0xa9713f,0xe0b070][i],3,5);meche7(M,[[(i-1)*.045,.12,0],[(i-1)*.05,.155,0]],.014,[0x2f8fb0,0xb9603c,0xf0dcb4][i],{plat:1})}M.lathe(0,-.05,0,[[.03,0],[.056,.03],[.05,.075],[.044,.08]],0x7a4a2c,9,9)})},
 milo(M,os){os('tete');metal5(M,-.02,.26);M.at(0,YT+.12,0,0,()=>{M.lathe(0,0,0,[[.288,-.012],[.302,.0],[.3,.1],[.286,.2],[.24,.24],[0,.25]],0xaab6c8,0,20);M.coupe();M.brille(.6);M.lathe(0,0,0,[[.296,-.022],[.314,-.008],[.312,.012],[.296,.02]],0xd3dce8,0,20);M.brille();tube5(M,[[.27,.16,.12],[.4,.19,.19],[.54,.23,.27]],u=>.02+.006*u,0x8a5a34,3,7);M.ball(-.1,.19,-.245,.05,.04,.012,0x7a8698,0,8)},{rx:-.06});piece5(M,-.180,YT-.125,face7(-.180,YT-.125,.004),.070,.030,0xf0dcc0,{rz:.4,ry:.62,b:.004})
  cape7(M,0xd8322a,{long:.32,n:7,carreaux:0xfdf6ea,doublure:0xb02820,agrafe:false});os('buste');noeud5(M,.0,1.02,-.175,.95,0xd8322a);poche5(M,.09,.74,-.196,.1,.09,0x4a5a6a);genou5(M,os,1,0xe0702f);genou5(M,os,-1,0x6d9a48)},
 isaure(M,os){const F=M.fin,lin=0xfffaf0,lin2=0xe8e0d0,cuir=0x94684a,or=0xe0a02c,couture=mixColor(cuir,0xffe6c0,.34);os('tete')
  const cr=cos(.637),sr=sin(.637),bonnet=(h,t,k)=>{const a=t*1.30,S=sin(a),X=S*sin(h),Y=cos(a),Z=-S*cos(h),y=Y*cr-Z*sr,z=Y*sr+Z*cr,b=ease((z*.8+y*.6+.1)/.9)*ease((1-t)/.35),d=ease((.25-cos(h))/1.1),g=(.5-.5*cos(h*(F?11:7)))**(F?2.4:1),R=k+.10*b*(1-d)+(.150-.052*t)*d-.085*g*d*ease(t/.3)*(1-.8*ease((t-.62)/.38));return [.268*X*R,YT+.282*y*R,.262*z*R,1.02-.52*g*d*ease((t-.06)/.42)]}
  M.nappe((u,v)=>bonnet((u-.5)*tau,v,1.15),F?44:14,F?7:3,lin,9,{tour:true,pole:[0,cr,sr],mu:1.6,mv:.5})
  const bord=(a,b,n,k)=>{const L=[];for(let i=0;i<=n;i++)L.push(bonnet(mix(a,b,i/n),1,k).slice(0,3));return L};M.strand(bord(1.62,tau-1.62,F?26:7,1.15),()=>.0170,lin2,9,F?6:4,{brut:true})
  {const p=bonnet(0,0,1.15);M.ball(p[0],p[1],p[2]+.004,.030,.022,.030,lin2,9,6)}
  const K=v=>v<.16?[0,mix(1.716,1.598,v/.16),mix(-.150,-.188,v/.16)]:bonnet(1.40*(v-.16)/.84,1,1.165),H=chemin7([[0,1.716,-.150],[.100,1.764,-.104],[.225,1.826,.008],[.355,1.858,.102],[.490,1.844,.178],[.598,1.794,.232],[.662,1.724,.264]]),e=K(1),B=chemin7([[e[0],e[1],e[2]],[.312,1.512,.004],[.355,1.588,.026],[.422,1.655,.072],[.500,1.702,.135],[.584,1.718,.202],[.662,1.724,.264]]),h0=H(0),b0=B(0)
  for(const f of [-1,1])M.drap17((u,v)=>{const p=H(u),q=B(u),k=K(v),r=(1-u)**2,g=sin(PI*v)*sin(PI*min(1,u*.9+.06)),c=.5-.5*cos(v*PI*6),pl=.024*c*(1-u)**1.1*ease(u/.1);return [f*(mix(p[0],q[0],v)+(k[0]-mix(h0[0],b0[0],v)-.008*(1-ease((v-.10)/.22)))*r),mix(p[1],q[1],v)+(k[1]-mix(h0[1],b0[1],v))*r+.014*g-pl*.3,mix(p[2],q[2],v)+(k[2]-mix(h0[2],b0[2],v))*r-.032*g+pl,1-.24*c*(1-u)**.8*ease(u/.08)]},F?12:7,F?12:3,lin,{ep:.013,jonc:.0140,bords:'v0u1v1',vers:[0,.35,-1],envers:lin,ombre:.86,ourlet:lin,dos:.5,loin:[7,3]})
  M.strand(bord(-1.80,1.80,F?22:7,1.165),u=>.0275*(1-.42*abs(2*u-1)**9),lin,9,F?8:5,{brut:true})
  os('buste');M.lie=(x,y)=>{const w=ease((abs(x)-.15)/.17)*.86;return [[OS.buste,1-w],[x<0?OS.brasG:OS.brasD,w]]};{const X=courbe7([[0,.098],[.25,.210],[.5,.300],[.78,.346],[1,.356]]),Y=courbe7([[0,1.084],[.25,1.062],[.5,1.016],[.78,.940],[1,.888]]),Z=courbe7([[0,.092],[.25,.150],[.5,.198],[.78,.230],[1,.240]])
   M.drap17((u,v)=>{const h=u*tau,q=cos(h)**2;return [X(v)*sin(h),Y(v)-.066*v*v*q+.005*v*cos(h*7),-Z(v)*cos(h)*(1+.025*v*cos(h*7)+.12*v*ease(-cos(h)*1.4)),1-.16*(1-ease(v/.3))]},30,5,lin,{ep:.012,jonc:.0145,bords:'v1',tour:true,ourlet:lin2,sens:1,loin:[14,2]})}
  os('buste');M.brille(.6);M.ball(0,1.012,-.158,.022,.022,.013,or,4,9);M.brille();M.lie=(x,y)=>{const w=ease((y-.5)/.2);return [[0,1-w],[1,w]]};M.lathe(0,0,0,[[.196,.578],[.216,.590],[.216,.624],[.196,.636]],lin2,9,16,{sz:.84})
  M.lie=(x,y,z)=>{const w=ease((.56-y)/.42)*.62*(z<.03?1:.3),l=clamp(.5-x/.22);return [[0,1-w],[OS.cuisseG,w*l],[OS.cuisseD,w*(1-l)]]};const au=y=>clamp((y-.09)/.54),pose=(h,y,e)=>{const [,,r,q,a]=M.drape(.5+h/tau,au(y)),R=r/(1+.105*a*q)*(1+.105*a)+e;return [R*sin(h),y,-R*cos(h)*.91]}
  {const L=[],k=F?54:14;for(let i=0;i<=k;i++){const [h,y,r,q]=M.drape(i/k,0);L.push([r*sin(h),y+.004+.008*q,-r*cos(h)*.91])}L.reverse();M.strand(L,()=>.0175,lin,9,F?5:3,{brut:true})}
  M.drap17((u,v)=>{const s=2*u-1,y=mix(.618,.190,v)+.040*abs(s)**6*v**7;return [...pose(s*mix(.84,.60,ease(v*1.3)),y,.009),1-.22*(1-ease(v/.14))]},8,6,cuir,{ep:.011,jonc:.0105,ourlet:couture,vers:[0,0,-1],dos:0,loin:[4,3]})
  M.drap17((u,v)=>{const s=2*u-1,y=mix(.425,.288,v)+.022*abs(s)**4*v**4;return [...pose(.250+s*mix(.205,.165,v),y,.030+.012*sin(PI*min(1,v*1.2))*(1-s*s)),1-.2*(1-ease(v/.3))]},4,4,mixColor(cuir,0x2a1408,.34),{ep:.010,jonc:.0085,ourlet:mixColor(cuir,0xffe6c0,.10),vers:[0,0,-1],dos:0,loin:[1,1]})
  {const p=pose(.250,.46,.026);M.strand([[p[0],.36,p[2]-.012],[p[0],.505,p[2]+.012]],()=>.0135,0xc08a55,3,6);M.brille(.45);M.at(p[0],.528,p[2]+.016,-.25,()=>{M.box(0,0,0,.096,.046,.050,0x8fa0b8,0,{soft:.35})});M.brille()}
  M.brille(.55);{const h=1.12,a=pose(h,.525,.018);M.at(a[0],a[1],a[2],-h,()=>rond5(M,0,0,0,.040,.0090,or,F?11:8));for(const [d,l] of [[-.10,.150],[.12,.172]]){const q=y=>pose(h+d*(.525-y)/.15,y,.022),A=q(.490),E=q(.525-l),w=.036;M.strand([A,E],()=>.0112,or,4,5);if(F)for(const z of [q(.525-l+.030),q(.525-l+.006)])M.strand([z,[z[0]+w*cos(h),z[1],z[2]+w*sin(h)]],()=>.0096,or,4,4)}}M.brille()
  {const T=(f,y,d,e)=>{const p=pose(PI-f*d,y,e);return [-p[0],p[1]-.607,.194-p[2]]};M.at(0,.607,.194,PI,()=>noeud17(M,1.25,cuir,{courbe:1.9,large:.021,pans:f=>[[f*.012,-.006,-.004],T(f,.555,.16,.020),T(f,.490,.24,.016),T(f,.405,.30,.016)]}))}M.lie=()=>[[0,1]];for(const f of [-1,1]){os(f<0?'avantG':'avantD');M.at(f*.225,.94,0,0,()=>M.lathe(0,-.254,0,[[.064,0],[.088,.008],[.096,.030],[.092,.052],[.080,.064],[.066,.066]],lin,9,11),{rz:f*.16})}},
 aubin(M,os){os('tete');M.at(0,YT+.15,0,0,()=>{matiere5(M,'feutre',4);M.nappe((u,v)=>{const h=u*tau,r=courbe7([[0,.415],[.12,.43],[.4,.3],[.5,.275],[.7,.262],[.88,.17],[1,0]])(v),y=courbe7([[0,.03],[.12,.045],[.4,.005],[.5,.02],[.7,.1],[.88,.175],[1,.19]])(v);return [r*sin(h),y+(v<.3?.05*sin(h)**2:0),-r*cos(h)]},M.fin?44:16,M.fin?14:7,0x8a1c24,0,{tour:true,sens:-1,pole2:[0,1,0]});M.nappe((u,v)=>{const h=u*tau,r=mix(.425,.27,v);return [r*sin(h),mix(.028,-.004,v)+(1-v)*.05*sin(h)**2,-r*cos(h),.5]},M.fin?44:16,2,0x5a1218,0,{tour:true});M.coupe();M.lathe(0,.022,0,[[.272,-.01],[.282,.0],[.279,.034],[.266,.042]],0xffd97a,9,18)},{rz:.13,rx:-.05});[[0xffffff,.54,-.55],[0xffd97a,.48,-.85],[0xe2572f,.4,-1.12]].forEach(([c,L,z],i)=>plume5(M,[.24,YT+.2,.06+.03*i],L,-.35-.1*i,z,c,mixColor(c,0xffffff,.4),.07));M.ball(.262,YT+.2,.03,.036,.036,.03,0xffc84a,4,9);M.ball(.285,YT+.2,.03,.016,.018,.018,0x2f66c4,4,7)
  for(const f of [-1,1]){os(f<0?'brasG':'brasD');M.at(f*.232,.925,0,0,()=>M.nappe((u,v)=>{const h=u*tau,n=9,p=meche1(n,u*.9999)[1],r=mix(.03,.13,v);return [r*sin(h),mix(.075,-.03-.05*p,v**1.3),-r*cos(h),.9+.14*p]},M.fin?54:18,M.fin?6:2,f<0?0xf6ead0:0xc02a2a,9,{tour:true,double:true}),{rz:-f*.35})}
  os('buste');tube5(M,[[-.23,.62,.24],[0,.86,.27],[.24,1.12,.24]],.016,brass,4,7);M.at(.24,1.12,.24,0,()=>{metal5(M,0,.16);M.lathe(0,0,0,[[.018,0],[.03,.05],[.085,.13],[.1,.145]],brass,0,13);M.coupe()},{rz:-.75});M.nappe((u,v)=>[mix(-.05,.16,u)-.0*v,mix(.8,1.0,u)-.25*v,.285+.02*sin(u*6)*v,1-.1*sin(u*6)*v],M.fin?10:3,M.fin?6:2,0x1f4d9c,9,{double:true})},
 basile(M,os){os('tete');M.at(0,YT+.392,.03,0,()=>{const r=dice(5);for(let k=0;k<(M.fin?16:7);k++){const a=r(tau),R=.125+r(.03),y=-.015+.05*(k/16),P=[];for(let i=0;i<5;i++){const h=a+i*.42;P.push([(R+r(-.012,.012))*sin(h),y+r(-.01,.012),(R+r(-.012,.012))*cos(h)])}M.strand(P,()=>.009,k%3?0xa9824c:0x8a6434,0,4)}M.lathe(0,0,0,[[0,-.02],[.09,-.018],[.128,.012],[.118,.03]],0x8a6a3e,9,13);for(const [x,z,c] of [[-.055,.045,0xf6ead0],[.05,.065,0x9fd0d8]])M.ball(x,.03,z,.032,.042,.032,c,0,9);M.ball(.012,.065,-.03,.06,.056,.078,0xf0b43c,0,11);M.ball(.012,.135,-.075,.043,.044,.044,0xf6c244,0,10);M.lathe(.012,.13,-.112,[[.014,0],[.006,.022],[0,.036]],0xe2572f,0,7,{rx:-PI/2});M.nappe((u,v)=>[.012+(2*u-1)*.03*(.5+v),.075+.055*v,.03+.09*v],4,4,0xd08a24,9,{double:true});for(const s of [-1,1]){M.ball(.012+s*.026,.145,-.108,.0085,.01,.006,ink,0,6);M.nappe((u,v)=>[.012+s*(.058+.008*sin(PI*u)),.085-.045*v*(1-.5*u),mix(-.07,.05,u)],6,3,0xd99a2c,9,{double:true})}for(let i=0;i<3;i++)M.strand([[.012,.175,-.075],[.012+(i-1)*.018,.215,-.06]],u=>.008*(1-.7*u),0xe2572f,0,4)});lunettes5(M,0x8a5a2c,.07)
  os('buste');M.at(0,.0,0,0,()=>{cols7.pelerine(M,0x57b088);cols7.pelerine(M,0xf0a03c,{k:.74,e:.012,tourne:.26});cols7.pelerine(M,0xf6ead0,{k:.5,e:.024})});if(M.fin){const C=[0x2f8f6a,0xc9782c,0xd9b98a];for(let k=0;k<3;k++)for(let i=0;i<12;i++){const v=(i+.5)*tau/12+.26*(k%2),r=[.262,.252,.226][k],y=[.862,.905,.95][k];M.strand([[(r-.03)*sin(v),y+.05,-(r-.03)*cos(v)*.88],[(r+.003)*sin(v),y,-(r+.003)*cos(v)*.88]],()=>.0036,C[k],0,3)}}
  os('bassin');M.ball(-.29,.52,-.02,.062,.1,.1,0xa9713f,9,12);M.nappe((u,v)=>{const h=(u-.5)*2.6;return [-.29-.066*cos(h)*1.02,.6-.07*v,-.02+.104*sin(h)]},8,4,0x7a4a2c,9,{double:true});M.ball(-.356,.545,-.02,.012,.012,.012,brass,4,6);for(let i=0;i<6;i++)M.ball(-.3+.024*(i%2),.612+.008*(i%3),-.08+i*.024,.0135,.011,.0135,i%2?0xf0d27a:0x3a2a1c,0,5);os('buste');tube5(M,[[-.28,.62,.02],[-.18,.76,-.19],[-.02,.88,-.235],[.13,.97,-.16]],.0135,0x7a4a2c,9,6,{flat:1.6})},
 perrine(M,os){os('tete');coiffe5(M,0xe2572f,{bas:bas7(64,88,96),k:1.125,rx:.3,tissu:'feutre'});if(M.fin)for(let i=0;i<26;i++){const v=i*2.4,b=.12+1.2*sqrt(i/26);if(cos(v)*sin(b)>.52)continue;const X=sin(b)*sin(v),Y=cos(b),Z=-sin(b)*cos(v),y2=Y*.955-Z*.295,z2=Y*.295+Z*.955;M.ball(.303*X,YT+.319*y2,.296*z2,.0145,.0145,.0145,0xfff2dc,9,4)}{const q=minois19.sur(24,52,.075);noeud5(M,q[0],q[1],q[2],1.15,0xe2572f)}for(const [x,Y,r] of [[-.180,-.118,.026],[-.150,-.150,.017],[.172,-.130,.021]])M.ball(x,YT+Y,face7(x,YT+Y,-.004),r,r*.66,.008,0xffffff,0,8)
  bouffe5(M,os,0xfdf4e2,.118,0xe2572f);os('bassin');M.at(-.27,.52,-.03,0,()=>{M.lathe(0,-.19,0,[[0,0],[.034,.004],[.037,.13],[.034,.26],[0,.264]],0xd9a86a,3,11,{net:true});for(const s of [0,1])M.lathe(0,-.27+s*.342,0,[[0,0],[.016,.008],[.012,.05],[.012,.08]],0xb98350,3,8)},{rz:.12});poche5(M,.1,.42,-.335,.13,.11,0xf6e6c8);for(let i=0;i<4;i++)M.strand([[.07+i*.022,.46,-.345],[.065+i*.026,.55,-.352]],()=>.005,0xd9b24a,0,4)},
 aubry(M,os){os('tete');M.lathe(0,YT+.12,0,[[.268,-.01],[.284,.0],[.288,.07],[.276,.1]],0xffffff,9,18);M.nappe((u,v)=>{const h=u*tau,g=cos(h*13),R=courbe7([[0,.272],[.25,.335],[.5,.35],[.75,.25],[1,0]])(v)*(1+.035*g*sin(PI*v)),y=courbe7([[0,.205],[.25,.24],[.5,.32],[.75,.38],[1,.38]])(v),p=.075*sin(PI*v);return [R*sin(h)-p*1.1,YT+y-.12*sin(PI*v)*max(0,-sin(h))*1.0,-R*cos(h)+p,.82+.2*(.5+.5*g)]},M.fin?52:18,M.fin?11:5,0xffffff,9,{tour:true,sens:-1,pole2:[0,1,0]});paupiere5(M,mixColor(0xd99a72,0xc07860,.4),1);for(const f of [-1,1])M.ball(f*.175,YT-.128,face7(.175,YT-.128,-.003),.024,.015,.007,0xffffff,0,8)
  os('buste');M.nappe((u,v)=>{const a=mix(-2.3,2.3,v),r=.045+.012*sin(v*9);return [mix(.05,.26,u)+.015*sin(v*7),.86+.215*cos(a*.72)*(1-.12*u),-.235*sin(a*.72)*(1+.06*sin(u*6)),1-.16*abs(sin(u*6+v*3))]},M.fin?8:3,M.fin?18:6,0xe6dcc6,9,{double:true,sens:1});M.ball(.155,.84,-.232,.05,.055,.008,0xc98a48,0,9);os('bassin');M.at(.26,.5,-.12,0,()=>{M.lathe(0,-.03,0,[[.045,0],[.058,.05],[.022,.1],[.03,.115]],0xd9b05a,9,9)});for(const [x,y,q] of [[-.1,.42,.045],[.06,.36,.03],[-.02,.5,.026]])M.ball(x,y,-.4+.06*y,q,q*1.3,.006,0xf2ead8,0,8)},
 colas(M,os){os('tete');M.at(0,YT+.13,0,0,()=>{M.coupe(case7('matiere','paille'),0,0,(x,y,z)=>[zig7(atan2(x,-z)/tau*6),zig7(hypot(x,z)*5+y*3)]);const e=[1.3,3.9];M.nappe((u,v)=>{const h=u*tau,br=1-.16*exp7(((h-e[0])/.12)**2)-.12*exp7(((h-e[1])/.09)**2),r=courbe7([[0,.5],[.36,.31],[.45,.29],[.68,.272],[.88,.18],[1,0]])(v)*(v<.2?br:1),y=courbe7([[0,-.055],[.36,.02],[.45,.035],[.68,.12],[.88,.195],[1,.21]])(v);return [r*sin(h),y+(v<.3?.018*sin(h*3):0),-r*cos(h)]},M.fin?52:18,M.fin?14:7,0xe6c36a,0,{tour:true,sens:-1,pole2:[0,1,0]});M.nappe((u,v)=>{const h=u*tau,r=mix(.485,.27,v);return [r*sin(h),mix(-.06,.0,v)+(1-v)*.018*sin(h*3),-r*cos(h),.55]},M.fin?44:16,2,0xc9a04c,0,{tour:true});M.coupe();M.lathe(0,.035,0,[[.292,-.008],[.3,.0],[.292,.048],[.282,.05]],0x5f8f3f,9,19);for(let i=0;i<5;i++)tube5(M,[[.44*sin(i*1.5+.4),-.04,.44*cos(i*1.5+.4)],[.56*sin(i*1.5+.5),-.01+.03*(i%2),.56*cos(i*1.5+.5)]],.005,0xd9ae4a,9,3);M.at(-.26,.075,-.17,0,()=>craft.carrot(M,0,0,0,.6,0xe8762c,.2),{rz:.3})},{rx:.1});tube5(M,[[.03,YT-.135,-.256],[.13,YT-.12,-.33],[.2,YT-.1,-.38]],.005,0xd9c05a,9,4)
  os('buste');for(const f of [-1,1]){ruban5(M,[[f*.1,.63,-.215],[f*.112,.86,-.212],[f*.13,1.0,-.12],[f*.125,1.045,.02],[f*.11,.96,.16],[f*.08,.66,.212]],.02,0x3f6f9a);M.ball(f*.107,.82,-.226,.0165,.0165,.009,brass,4,7)}piece5(M,0,.72,-.216,.27,.2,0x3f6f9a,{b:.014});poche5(M,0,.735,-.236,.12,.09,0x35608a);M.lathe(0,1.02,0,[[.1,-.02],[.155,-.004],[.155,.03],[.1,.05]],0xe2572f,9,14);noeud5(M,0,.985,-.165,.9,0xe2572f)
  M.at(0,.76,.32,0,()=>{M.coupe(case7('petit','osier'),0,0,(x,y,z)=>[zig7(atan2(x,-z)/tau*10),zig7(y*9)]);M.lathe(0,-.26,0,[[.1,0],[.15,.02],[.18,.22],[.205,.46],[.22,.5],[.195,.5]],0xb98a4c,0,16,{sz:.8});M.coupe();for(const k of [-.14,.02,.17,.235])M.lathe(0,k,0,[[.168+.1*(k+.2),-.012],[.182+.1*(k+.2),0],[.168+.1*(k+.2),.012]],0x8a6236,9,16,{sz:.8});for(let i=0;i<5;i++){const x=-.13+i*.065,z=.05*sin(i*2);tube5(M,[[x,.12,z],[x*1.1,.3,z],[x*1.2,.42,z*1.2]],.024,0xf2f0dc,0,8);for(let k=0;k<3;k++)ruban5(M,[[x*1.2,.4,z],[x*1.25+(k-1)*.03,.52,z+.01],[x*1.5+(k-1)*.09,.6+.03*(i%2)-.04*abs(k-1),z+.03]],.017,k===1?0x5f8f3f:0x7dab49)}for(const [x,c] of [[-.08,0xe8762c],[.09,0xd8483c]])M.ball(x,.24,-.09,.075,.062,.065,c,0,10)});genou5(M,os,1,0xe0b040)},
 thibaud(M,os){os('tete');minois19.beret(M,0xc52323,{av:37,co:31,ar:26,k:.034,cote:62,R:.352,tire:.058,bande:0x8a1a1c,mou:.010})
  noeud5(M,0,.985,-.172,1.2,0xf0b43c)
  os('buste');M.lathe(0,1.01,0,[[.1,-.02],[.158,-.004],[.156,.026],[.1,.05]],0xf0b43c,9,14);noeud5(M,0,.985,-.178,1.2,0xf0b43c)
  os('brasG');M.at(-.38,.74,-.02,0,()=>craft.wheel(M,0,-.05,0,.15,.1,0xd99a3a,0xf6d778,{cut:.9,holes:true,turn:2.4}),{rz:-1.35});os('bassin');M.at(.29,.5,-.12,0,()=>{M.strand([[0,.04,0],[0,-.08,0],[0,-.17,0]],u=>.014*(1-.8*u*u),0xdce8f6,4,6,{flat:.4});M.box(0,.07,0,.03,.09,.026,0x5a2f2a,3,{soft:.3});for(const s of [-1,1])M.ball(0,.07+s*.022,-.014,.005,.005,.004,brass,4,4)},{rz:.1})},
 martin(M,os){os('tete');for(const [x,z,r] of [[.14,-.1,.5],[-.1,.1,-.4],[.03,.2,.2]])tube5(M,[[x,YT+.29,z],[x+.08*r,YT+.36,z-.02],[x+.13*r,YT+.44,z-.05]],.0055,0xe6c94a,9,4)
  os('buste');M.lathe(0,1.02,0,[[.1,-.02],[.158,-.004],[.156,.026],[.1,.05]],0x6d9a48,9,14);M.nappe((u,v)=>[mix(-.09,.09,u)*(1-v*.8),mix(1.0,.85,v),-.165-.055*v-.012*(1-(2*u-1)**2)],6,5,0x6d9a48,9,{double:true});noeud5(M,0,.99,-.172,.6,0x6d9a48)
  os('bassin');for(let i=0;i<3;i++)rond5(M,-.285,.44-.01*i,-.05+.03*i,.075+.008*i,.0115,0x9a6a3e,12,{l:9});M.at(.18,.5,-.22,0,()=>{craft.carrot(M,0,.05,-.01,0,0xe8762c,.12)},{rx:-1.3});M.brille(.5);M.at(.275,.47,-.09,PI/2,()=>rond5(M,0,0,0,.048,.0095,iron,10));M.brille();genou5(M,os,-1,0xc9a05a)},
 mahaut(M,os){os('tete');minois19.couronne(M,{});
  os('buste');M.lathe(0,.985,0,[[.1,.06],[.17,.03],[.222,-.02],[.21,-.045]].reverse(),0xffffff,9,16,{sz:.93});M.lie=(x,y)=>{const w=ease((.6-y)/.42)*.62,l=clamp(.5-x/.22);return [[0,1-w],[OS.cuisseG,w*l],[OS.cuisseD,w*(1-l)]]};for(let k=0;k<2;k++)for(let i=0;i<9;i++){const v=(i+.5*k)*tau/9;M.nappe((u,w)=>{const s=(2*u-1),L=k?.42:.32,y=.6-L*w,l=.42*sin(PI*clamp(.2+w*.72))**.8,r=mix(.205,k?.372:.33,ease(w*1.05))+.014*(1-s*s)+(k?0:.02)+.03*w*w*(1-abs(s)*.3);return [r*sin(v+s*l),y-.03*w*(1-s*s),-r*cos(v+s*l)*.92,1-.22*s*s-.1*(1-w)]},M.fin?5:2,M.fin?5:2,k?0xe0608a:0xf59ab8,9,{double:!!M.fin})}},
 florimond(M,os){os('tete');M.at(-.04,YT+.215,.02,0,()=>{matiere5(M,'feutre',4);M.nappe((u,v)=>{const h=u*tau,g=cos(h*9),r=courbe7([[0,.265],[.2,.36],[.42,.355],[.75,.2],[1,0]])(v)*(1+.02*g*sin(PI*v)),y=courbe7([[0,-.06],[.2,-.02],[.42,.05],[.75,.1],[1,.105]])(v);return [r*sin(h),y,-r*cos(h),.9+.1*g]},M.fin?44:16,M.fin?11:6,0x5a2488,0,{tour:true,sens:-1,pole2:[0,1,0]});M.coupe()},{rz:.22});M.lathe(0,YT+.135,0,[[.266,-.014],[.286,-.004],[.288,.034],[.272,.044]],0xf6c244,9,18,{rz:.06});plume5(M,[-.24,YT+.24,-.06],.64,.75,.95,0x3fb0a0,0xf6c244,.068);M.ball(-.255,YT+.215,-.11,.032,.032,.026,0xffc84a,4,8);M.ball(-.268,YT+.215,-.128,.014,.015,.012,0xc52323,4,6);rond5(M,.28,YT-.09,.0,.022,.006,0xffc84a,10)
  cape7(M,0x3fb0a0,{long:.48,arc:1.0,centre:PI*1.3,doublure:0xf6c244,n:6,agrafe:false});os('buste');M.ball(.13,1.0,-.13,.034,.034,.026,0xffc84a,4,9);tube5(M,[[.13,1.0,-.14],[0,.96,-.19],[-.13,.99,-.14]],.007,0xffc84a,4,5)
  for(const f of [-1,1]){os(f<0?'piedG':'piedD');M.strand([[f*.1,.06,-.12],[f*.1,.055,-.22],[f*.1,.085,-.3],[f*.1,.14,-.315]],u=>.056*(1-.86*u),0x6a2f9a,9,9);M.ball(f*.1,.145,-.312,.017,.017,.017,0xffc84a,4,6)}bouffe5(M,os,0x7a3fae,.112,0xf6c244,0xf6c244)},
 ysee(M,os){os('tete');lunettes5(M,0xf0c860,.076);tube5(M,[[.272,YT+.05,-.12],[.294,YT+.075,.1]],.01,0xe8b04a,3,6);const e5=(x,y,z,r,c=0xffe08a)=>M.nappe((u,v)=>{const a=u*tau,q=(meche1(5,u*.9999)[1]*.56+.44)*r*(1-v);return [x+q*sin(a),y+q*cos(a),z-.35*r*v]},20,2,c,0,{tour:true});M.brille(.5);{const pose=(h,e,k,r,c)=>{const q=minois19.sur(h,e,k);M.at(q[0],q[1],q[2],-h*PI/180,()=>e5(0,0,0,r,c),{rx:-.5})};pose(180,30,.120,.080);pose(-52,44,.096,.040);pose(-66,32,.110,.026,0xcfe0ff);pose(50,46,.096,.030)};M.brille()
  os('buste');M.nappe((u,v)=>{const h=mix(.95,tau-.95,u),r=courbe7([[0,.15],[.4,.2],[1,.29]])(v);return [r*sin(h),mix(.98,1.17,v)+.03*cos(h)*v,-r*cos(h)+.02]},M.fin?30:10,M.fin?5:2,0x1d2a5c,9,{double:true,sens:-1});{const p=[];for(let i=0;i<=(M.fin?24:8);i++){const h=mix(.95,tau-.95,i/(M.fin?24:8));p.push([.291*sin(h),1.17+.03*cos(h),-.291*cos(h)+.02])}M.strand(p,()=>.0085,0xf6d060,9,5,{brut:true})}
  M.at(0,.8,.265,0,()=>{[[0x7a2a2a,.3,0],[0x2f6f5a,.26,.06],[0xc98a3c,.28,.125],[0x3f4f8a,.22,.18]].forEach(([c,w,y],i)=>{M.box(.01*(i%2),y-.08,0,w,.052,.17,c,9,{soft:.25});M.box(.01*(i%2),y-.08,.008,w-.02,.036,.17,0xfff3d6)});for(const s of [-1,1])M.box(s*.07,.015,0,.022,.275,.186,0x5a3a22,9)});for(const f of [-1,1])manche5(M,os,f,0x1d2a5c,0xf6d060)},
 tibere(M,os){os('tete');coiffe5(M,0x4a3858,{bas:bas7(60,78,86),k:1.115,rx:.12,tissu:'tricot'});minois19.tour(M,0xc9a040,{av:33,co:27,ar:20,k:.048,r:.024,plat:1.4});matiere5(M,'tricot',5);M.strand([[0,YT+.2,.06],[.04,YT+.27,.2],[.11,YT+.2,.31],[.15,YT+.08,.335],[.15,YT-.02,.325]],u=>.17*(1-.86*u),0x4a3858,0,11);M.coupe();M.ball(.15,YT-.05,.325,.045,.048,.045,0xc9a040,9,9);plume5(M,[.27,YT+.04,-.02],.36,-.9,-.32,0xffffff,0xd9e4f2,.04);lunettes5(M,0x6a5a4a,.054,{y:YT-.015,z:-.284});M.ball(.08,YT-.105,face7(.08,YT-.105,-.002),.016,.01,.006,0x26304f,0,6)
  os('avantG');M.at(-.292,.6,-.09,0,()=>{for(const s of [-1,1])M.lathe(0,s*.12,0,[[0,-.012],[.018,-.01],[.018,.01],[0,.012]],0x7a4a2c,3,8);M.lathe(0,-.11,0,[[.03,0],[.032,.11],[.03,.22]],0xf3e2bd,0,11)},{rz:PI/2});M.lie=(x,y)=>[[0,1]];M.nappe((u,v)=>[-.31-.03*sin(v*5)+(2*u-1)*.09,.585-.52*min(1,v*1.12)+(v>.9?.02*sin((v-.9)*30):0),-.13-.17*v-.035*sin(v*6),1-.1*sin(v*6)],M.fin?3:1,M.fin?16:6,0xf3e2bd,0,{double:true});if(M.fin)for(let i=0;i<9;i++){const v=.08+i*.085;M.box(-.31-.03*sin(v*5),.585-.52*v*1.12,-.138-.17*v-.035*sin(v*6),.11-.03*(i%3),.006,.004,0x4a4058)}M.brille(.5);M.lathe(.24,.5,-.16,[[.028,0],[.044,.025],[.03,.066],[.02,.08]],0x26304f,0,10);M.brille()},
 nine(M,os){os('tete');minois19.tour(M,0xe0702f,{av:39,co:22,ar:8,k:.030,r:.030,plat:1.5});for(const f of [-1,1])ruban5(M,[[f*.01,YT+.23,-.215],[f*.06,YT+.3,-.215],[f*.11,YT+.37,-.18],[f*.13,YT+.42,-.15]],.036,0xe0702f);M.ball(0,YT+.225,-.225,.038,.036,.03,0xe0702f,9,9);if(M.fin)for(let i=0;i<13;i++){const v=i*tau/13;M.ball(.307*sin(v),YT+.1+.058*cos(v),-.3*cos(v),.0125,.0125,.0125,0xfff2dc,9,4)}M.ball(.1,YT-.095,face7(.1,YT-.095),.008,.008,.005,0x5a2a24,0,5);for(const f of [-1,1])rond5(M,f*.29,YT-.1,.0,.026,.006,0xffc84a,10)
  os('buste');const p=[];for(let i=0;i<=8;i++){const v=-1.4+i*2.8/8;p.push([.168*sin(v),1.0-.065*cos(v),-.168*cos(v)-.022])}tube5(M,p,.006,0xb98a58,9,4);for(let i=1;i<8;i++)M.at(p[i][0],p[i][1]-.03,p[i][2]-.01,-(-1.4+i*2.8/8),()=>{for(const s of [-1,1])M.box(s*.0085,0,0,.012,.068,.016,i%2?0xd9a86a:0xf0c890,3,{rz:s*.09});M.box(0,.012,0,.026,.007,.018,0x8a94ab,4)});bouffe5(M,os,0xfdf8ee,.112,0xe0702f);os('bassin');for(let i=0;i<4;i++)M.ball(-.12+i*.08,.3+.03*(i%2),-.372,.024,.024,.008,0xffffff,0,8)},
 bertrande(M,os){const y=YT;os('tete');M.at(...minois19.sur(44,42,.098),-.75,()=>{for(let k=0;k<9;k++){const e=k*tau/9;M.ball(.034*sin(e),.034*cos(e),0,.0125,.024,.007,0xffffff,0,6,{rz:-e})}M.ball(0,0,-.007,.019,.019,.012,0xf6c244,0,8)},{rx:-.2});for(const f of [-1,1])M.ball(f*.284,y-.09,.0,.014,.014,.014,0xf0c04a,4,6)
  os('buste');M.strand([[-.74,.985,.07],[-.5,1.06,.1],[-.22,1.085,.12],[0,1.062,.135],[.22,1.085,.12],[.5,1.06,.1],[.74,.985,.07]],u=>.037-.014*abs(u*2-1),0xb07a48,3,9);for(const f of [-1,1]){M.lathe(f*.26,1.085,.118,[[.036,-.05],[.05,-.03],[.052,.03],[.036,.05]],0xd9bf8e,9,11,{rz:PI/2});tube5(M,[[f*.715,.99,.07],[f*.715,.84,.07],[f*.715,.7,.07]],.0085,0xd9bf8e,9,5);seau5(M,f*.715,.365,.07)}
  os('buste');M.lathe(0,1.0,0,[[.1,.055],[.165,.03],[.215,-.02],[.2,-.04]].reverse(),0xf6ead0,9,16,{sz:.95});},
 anselme(M,os){os('tete');tube5(M,sur7([[-.17,YT+.12],[-.13,YT+.04],[-.14,YT-.03]],-.001),.0055,mixColor(0xe8ae7e,0xb0503c,.5),0,4)
  os('buste');metal5(M,.6,1.0);const bos=(h,y)=>-.02*exp7(((h+.35)/.16)**2+((y-.85)/.035)**2)-.016*exp7(((h-.45)/.14)**2+((y-.72)/.03)**2),R=courbe7([[.62,.212],[.7,.238],[.82,.246],[.92,.226],[.985,.172],[1.0,.158]]);M.nappe((u,v)=>{const h=(u-.5)*PI*1.12,y=mix(.62,.995-.05*cos(h)*0,v),r=R(y)+bos(h,y)+.012*exp7((h/.12)**2);return [r*sin(h),y,-r*cos(h)*.9-.004]},M.fin?36:12,M.fin?14:6,0xb9c4d2,0,{sens:-1,double:true});M.coupe();M.brille(.6);for(const [y,r] of [[.625,.222],[.985,.176]]){const p=[];for(let i=0;i<=(M.fin?20:8);i++){const h=(i/(M.fin?20:8)-.5)*PI*1.12;p.push([r*sin(h),y,-r*cos(h)*.9-.005])}M.strand(p,()=>.0095,brass,0,6,{brut:true})}M.brille();for(const f of [-1,1])ruban5(M,[[f*.14,.97,-.15],[f*.165,1.045,-.02],[f*.14,.98,.14]],.02,0x6a4027)
  for(const [x,c,r] of [[.05,0xffc84a,.031],[.115,0xd8e2f0,.027],[.172,0xc98a4a,.025]]){ruban5(M,[[x,.93,-.222+x*.24],[x,.875,-.236+x*.24]],.017,0xc52323);M.at(x,.855,-.242+x*.24,-x*1.3,()=>{M.lathe(0,0,0,[[0,-.006],[r,-.004],[r,.004],[0,.007]],c,4,12,{rx:-PI/2});M.ball(0,0,-.006,r*.5,r*.5,.005,mixColor(c,0xffffff,.4),4,7)})}pigeon5(M,-.23,1.02,.02,-.4)},
 clarisse(M,os){os('tete');coiffe5(M,0x23202c,{bas:bas7(60,92,118),k:1.09,rx:.3,tissu:'feutre'});M.at(0,YT+.1,.06,0,()=>{const n=M.fin?34:14;for(let i=0;i<7;i++){const a=i/7,b=(i+1)/7;M.nappe((u,v)=>{const h=u*tau,t=mix(a,b,v),r=.272*(1-t)**.92+.012;return [r*sin(h),.03+.62*t,-r*cos(h)]},n,2,i%2?0x23202c:0xfdfaf2,9,{tour:true,sens:-1})}M.lathe(0,.0,0,[[.272,-.012],[.3,.004],[.3,.04],[.27,.052]],0xc52323,9,18);},{rx:.62});os('tete');M.lie=()=>[[OS.tete,.75],[OS.buste,.25]];M.nappe((u,v)=>{const s=2*u-1,w=.012+.20*ease(v*1.15),f=ease(v*2);return [s*w+.012*f*sin(v*6),mix(1.985,1.06,v**.96),.452+.085*sin(PI*min(1,v*1.02))-.10*v+.026*f*sin(s*9)-.045*v*(1-s*s),.92+.10*sin(s*9)]},M.fin?18:7,M.fin?12:5,0xfffdf8,9,{double:true,sway:.012});os('tete')
  os('buste');tube5(M,[[-.1,1.03,-.12],[-.06,.92,-.215],[.0,.86,-.24],[.06,.92,-.215],[.1,1.03,-.12]],.006,0xc52323,9,5);M.at(.0,.835,-.25,0,()=>{M.brille(.6);M.lathe(0,-.03,0,[[0,0],[.02,.002],[.022,.05],[.0,.056]],brass,0,10,{rz:PI/2});M.ball(.03,.004,0,.024,.024,.022,brass,0,10);M.brille();M.box(-.0,.024,0,.012,.006,.018,ink)});for(const f of [-1,1])manche5(M,os,f,0x23202c,0xfdfaf2)},
 lison(M,os){os('tete');for(const f of [-1,1]){const q=minois19.sur(f*106,40,.100);noeud5(M,q[0],q[1],q[2],.85,0xf6c244)};os('bassin');poche5(M,.02,.4,-.345,.17,.12,0xf0e0ee);M.ball(.06,.485,-.362,.036,.032,.04,0x9aa0ac,9,9);for(const s of [-1,1])M.ball(.06+s*.024,.512,-.37,.016,.016,.006,0xd8a0a8,9,7);for(const s of [-1,1])M.ball(.06+s*.012,.488,-.4,.005,.006,.004,ink,0,4);tube5(M,[[-.05,.47,-.35],[-.09,.55,-.36],[-.12,.5,-.365]],.006,0xc52323,9,4)
  for(const f of [-1,1]){os(f<0?'jambeG':'jambeD');for(let i=0;i<5;i++)M.lathe(f*.1,.09+i*.042,0,[[.0725,0],[.077,.01],[.0725,.022]],i%2?0xffffff:0xc52323,9,10)}},
 guilhem(M,os){os('tete');coiffe5(M,0x6a5a2c,{bas:bas7(60,74,84),k:1.12,rx:.12});minois19.tour(M,0x8a7438,{av:34,co:28,ar:21,k:.050,r:.028,plat:1.5});matiere5(M,'feutre',4);M.strand([[0,YT+.27,.0],[-.03,YT+.4,.1],[-.1,YT+.37,.24],[-.14,YT+.24,.3]],u=>.15*(1-.84*u),0x6a5a2c,0,10);M.coupe();M.ball(-.145,YT+.21,.305,.034,.034,.034,0xc9482f,9,9)
  os('buste');M.at(0,.86,.35,0,()=>{M.box(0,.02,0,.42,.6,.24,0xa9713f,9,{soft:.45});M.box(0,.05,.12,.3,.36,.06,0x8a5a34,9,{soft:.4});M.cyl(0,.4,-.01,.1,.1,.56,0x3f7f8f,9,14,{rz:PI/2});for(const s of [-1,1]){for(const q of [.09,.06,.03])M.lathe(s*.284,.4,-.01,[[q-.008,-.004],[q,.004],[q-.008,.007]],0xf0dcae,9,11,{rz:-s*PI/2});M.lathe(s*.14,.4,-.01,[[.1,-.016],[.107,0],[.1,.016]],0x5a3a22,9,13,{rz:PI/2})}for(const s of [-1,1])M.box(s*.12,.02,-.02,.037,.63,.27,0x5a3a22,9,{soft:.3})
   M.at(.27,.12,.02,0,()=>{metal5(M,-.13,.13);M.lathe(0,0,0,[[0,-.022],[.11,-.018],[.13,.0],[.134,.03],[.122,.03],[.11,.0]],0xc9713c,0,15,{rz:-PI/2});M.coupe();tube5(M,[[.02,.12,0],[.02,.29,0]],.011,iron,4,6)});M.at(-.27,.05,.03,0,()=>{metal5(M,-.1,.1);M.lathe(0,0,0,[[0,-.05],[.088,-.05],[.1,-.03],[.102,.05],[.092,.05]],0x7b86a0,0,14,{rz:PI/2});M.coupe();tube5(M,[[-.03,.1,0],[-.03,.25,.0]],.011,iron,4,6)});tube5(M,[[.12,.36,.12],[.17,.62,.12]],.01,0xb98350,3,6);M.ball(.18,.66,.12,.045,.058,.026,0xb98350,3,9);tube5(M,[[-.14,.3,.14],[-.2,.74,.1]],.012,0x7a4d2c,3,6);M.nappe((u,v)=>{const h=u*tau,r=courbe7([[0,.02],[.3,.066],[.75,.045],[1,.014]])(v)*(1+.12*cos(h*6));return [-.17-.04*v+r*sin(h),.44+.3*v,.12-.02*v-r*cos(h),.85+.2*cos(h*6)]},M.fin?24:9,M.fin?7:3,0xc9482f,9,{tour:true,sens:-1});M.at(.18,-.24,.15,0,()=>{M.lathe(0,-.05,0,[[.04,0],[.045,.09]],0xffdf9a,0,8,{glow:1.2});M.lathe(0,.04,0,[[.055,0],[.04,.02],[.012,.055]],iron,4,8);M.lathe(0,-.06,0,[[.05,0],[.05,.012]],iron,4,8)});for(let i=0;i<3;i++)M.at(-.12+i*.05,-.3,.13,0,()=>{tube5(M,[[0,.05,0],[.012*(i-1),-.08,0]],.006,0xd8e2f0,4,5);M.ball(.012*(i-1),-.1,0,.019,.028,.008,0xd8e2f0,4,8)})})
  for(const f of [-1,1])ruban5(M,[[f*.14,1.0,.22],[f*.155,1.062,.02],[f*.16,.95,-.185],[f*.165,.72,-.215],[f*.2,.58,.05]],.024,0x5a3a22);genou5(M,os,-1,0x3f7f8f);genou5(M,os,1,0xc9482f)},
 pernelle(M,os){os('tete');tube5(M,[[.274,YT+.06,-.16],[.302,YT+.1,.1]],.0125,0xc52323,3,7);tube5(M,[[.274,YT+.06,-.16],[.27,YT+.052,-.205]],u=>.012*(1-u),0xf0dcae,3,6);for(let i=0;i<4;i++){const v=[-.9,.5,1.9,3][i],p=[];for(let k=0;k<=9;k++){const q=k*.95;p.push([.225*sin(v)+.030*cos(q),YT+.232+.0095*k,-.175*cos(v)+.030*sin(q)])}M.strand(p,()=>.012,0xf0cf96,0,5,{flat:.3})}minois19.tour(M,0x2f7391,{av:38,co:24,ar:11,k:.030,r:.025,plat:1.5});{const q=minois19.sur(-138,16,.050);noeud5(M,q[0],q[1],q[2],.9,0x2f7391)}
  os('buste');poche5(M,0,.78,-.226,.14,.1,0x7a4a2c);tube5(M,[[-.03,.82,-.244],[-.034,.9,-.24]],.007,0xf0dcae,3,5);M.at(.02,.84,.255,0,()=>{M.box(-.12,0,0,.036,.36,.014,0xd9a86a,3);M.box(.02,-.17,0,.32,.036,.014,0xd9a86a,3)},{rz:.35})
  os('bassin');M.at(-.27,.46,-.02,0,()=>{M.box(0,.02,0,.06,.1,.1,0x8a5a34,9,{soft:.3});tube5(M,[[0,-.16,0],[0,.08,0]],.0145,0xa9713f,3,6);M.box(0,.09,0,.05,.055,.14,0x6b7590,4,{soft:.3})});M.at(.27,.46,-.08,0,()=>{M.box(0,.02,0,.06,.1,.12,0x8a5a34,9,{soft:.3});for(let i=0;i<3;i++){M.box(0,-.05,-.035+i*.035,.018,.13,.012,0xd8e2f0,4);M.box(0,.075,-.035+i*.035,.024,.07,.02,[0xc98a4a,0x8a5a34,0xc52323][i],3,{soft:.3})}})},
 safiya(M,os){const c=0x2f1f1e;os('tete');coque7(M,c,{bas:bas7(66,108,122),n:19,creux:.07,pointe:9,k:1.07,vrille:.6,c2:0x4a3028});for(const f of [-1,1])for(let i=0;i<3;i++){const p=[];for(let k=0;k<=8;k++){const q=k*1.0;p.push([f*(.262+.012*i)+.017*cos(q)*f,YT+.03-.032*k,-.12+.075*i+.017*sin(q)])}M.strand(p,u=>.0165*(1-.45*u),i%2?0x4a3028:c,0,6)}coiffe5(M,0xf0b43c,{bas:bas7(64,84,104),k:1.13,rx:.3});for(let i=0;i<5;i++)M.strand([[-.27+.02*i,YT+.1+.03*i,-.12+.02*i],[-.05,YT+.17+.038*i,-.272+.034*i],[.2,YT+.2+.03*i,-.18+.03*i],[.28,YT+.2+.01*i,-.02+.02*i]],()=>.036,i%2?0xe09a2c:0xf6c04c,9,8,{flat:.8});M.ball(.275,YT+.2,.0,.062,.062,.05,0xe09a2c,9,10);for(const e of [0,1])ruban5(M,[[.275,YT+.18,.0],[.33+.02*e,YT+.05,.03],[.34-.03*e,YT-.1,.07],[.31+.03*e,YT-.22,.08]],.04-.008*e,e?0xe09a2c:0xf6c04c);for(const f of [-1,1])rond5(M,f*.294,YT-.13,-.02,.027,.0065,0xffc84a,12)
  bouffe5(M,os,0x9a2a4a,.12,0xe8a83c,0xf6c868);os('buste');collier5(M,1.015,.15,13,.016,[0xffc84a,0x3f9a8a]);flacons5(M,[[.17,1.02,-.06],[.09,.9,-.2],[-.05,.76,-.235],[-.2,.62,-.15]],[[0xc9482f],[0x5f8f3f],[0xe8c23c],[0x6a3420]])
  for(const f of [-1,1]){os(f<0?'avantG':'avantD');M.at(f*.225,.94,0,0,()=>{M.brille(.6);for(let i=0;i<3;i++)M.lathe(0,-.385+.02*i,0,[[.046,-.006],[.055,0],[.046,.006]],i%2?0xd8e2f0:0xffc84a,0,12);M.brille()},{rz:f*.16})}os('bassin');for(let i=0;i<9;i++){const v=-1.2+i*2.4/8;M.ball(.232*sin(v),.545,-.2*cos(v)-.006,.0135,.018,.009,0xffc84a,4,6)}},
 goulven(M,os){os('tete');M.at(0,YT+.148,.02,0,()=>{M.brille(.32);M.nappe((u,v)=>{const h=u*tau,b=.5-.5*cos(h),r=courbe7([[0,.33],[.3,.302],[.4,.287],[.65,.262],[.86,.17],[1,0]])(v)+(v<.3?(1-v/.3)*.2*b*b:0),y=courbe7([[0,-.04],[.3,.005],[.4,.03],[.65,.15],[.86,.23],[1,.25]])(v)-(v<.3?(1-v/.3)*.13*b*b:0);return [r*sin(h)*(v<.3?1-.1*b:1),y,-r*cos(h)]},M.fin?44:16,M.fin?14:7,0xe8b030,0,{tour:true,sens:-1,pole2:[0,1,0]});M.nappe((u,v)=>{const h=u*tau,b=.5-.5*cos(h),r=mix(.33+.2*b*b,.27,v);return [r*sin(h)*(1-.1*b*(1-v)),mix(-.045-.13*b*b,-.0,v),-r*cos(h),.5]},M.fin?40:16,2,0xa9781c,0,{tour:true});M.brille();for(let k=0;k<4;k++){const a=k*PI/4;M.strand([-1,-.5,0,.5,1].map(q=>[.262*sin(a)*q,.15+.105*(1-q*q),.262*cos(a)*q]),()=>.005,0xc9901c,0,4)}},{rx:.03});tube5(M,[[.278,YT-.08,.0],[.292,YT-.12,.0],[.278,YT-.145,-.005],[.264,YT-.125,-.005]],.005,0xd8e2f0,4,5)
  os('buste');matiere5(M,'tricot',6);M.lathe(0,1.02,0,[[.11,-.035],[.172,-.018],[.18,.02],[.15,.05],[.1,.062]],0xc52323,0,16);M.coupe();for(let i=0;i<4;i++)ruban5(M,[[.09,1.0-.085*i,-.175-.028*min(1,i)],[.093,.915-.085*i,-.205-.02*min(1,i)]],.042,i%2?0xf6ead0:0xc52323);const F=(u,v)=>[mix(-.3,.08,u)+.02*sin(v*5),mix(1.04,.48,v)-.1*u*(1-v),.0+.25*sin(min(1,v*2.2)*PI/2)+.012*sin(u*9)];if(M.fin){for(let i=0;i<=6;i++)M.strand(Array.from({length:8},(_,k)=>F(i/6,k/7)),()=>.0048,0x5f8f8a,9,3,{brut:true});for(let k=1;k<9;k++)M.strand(Array.from({length:7},(_,i)=>F(i/6,k/8.5)),()=>.0048,0x5f8f8a,9,3,{brut:true})}for(let i=0;i<4;i++){const p=F(i/3,1);M.ball(p[0],p[1],p[2]+.01,.032,.04,.032,i%2?0xf6ead0:0xe2572f,0,8)}
  for(const f of [-1,1])ruban5(M,[[f*.12,.63,-.214],[f*.12,.86,-.214],[f*.135,1.02,-.1],[f*.12,1.0,.12]],.021,0xd9a02c);piece5(M,0,.71,-.216,.3,.2,0xe0a832,{b:.014})},
 rozenn(M,os){os('tete');M.at(0,0,0,0,()=>coque7(M,0xf6c244,{etoffe:()=>M.coupe(case7('petit','carreaux'),0xe2572f,0xe2572f,(x,y,z,u,v)=>[zig7(u*9),zig7(v*4)]),bas:bas7(50,72,96),k:1.135,rx:.34,creux:0,pointe:0,ombre:.1,n:14,vrille:0}));noeud5(M,.05,YT+.31,-.16,1.8,0xf6c244);for(const f of [-1,1])rond5(M,f*.294,YT-.12,.0,.042,.0085,0xffc84a,14)
  bouffe5(M,os,0xd9f0f4,.122,0xf6c244);M.lie=(x,y)=>[[0,1]];M.brille(.6);for(let j=0;j<4;j++)for(let i=0;i<7-j%2;i++){const v=(i-(6-j%2)/2)*.24,y=.24+j*.058,r=mix(.375,.325,j/3)+.014;M.ball(r*sin(v),y,-r*cos(v)*.915,.034,.038,.012,[0x9fd0e0,0xcfe8ee,0x7fb8cc][(i+j)%3],0,8,{ry:-v,rx:-.2})}M.brille();for(const f of [-1,1])gantelet5(M,os,f,0xe8b030)},
 yann(M,os){os('tete');M.lathe(0,YT+.115,0,[[.266,-.028],[.285,-.014],[.286,.016],[.268,.03]],0xc52323,9,18);for(const s of [-1,1])ruban5(M,[[.02*s,YT+.12,.28],[.07*s,YT+.04,.32],[.05*s,YT-.05,.335]],.024,0xc52323);tube5(M,sur7([[-.215,YT+.05],[-.225,YT-.02]],-.001),.005,mixColor(0xb27848,0x7a3020,.5),0,4)
  os('buste');for(let i=0;i<4;i++){const p=[];for(let k=0;k<=18;k++){const v=k/18*tau;p.push([.255*sin(v)*.86+.02*i,.79+.285*cos(v),-(.236+.012*i)*cos(v+.85)*.98])}tube5(M,p,.0215,i%2?0xd9bf8e:0xc9a870,9,7)}
  for(const f of [-1,1]){os(f<0?'avantG':'avantD');M.at(f*.225,.94,0,0,()=>{matiere5(M,'cuir',4);M.lathe(0,-.385,0,[[.048,-.02],[.06,-.01],[.062,.03],[.05,.04]],0x5a3a22,0,12);M.coupe()},{rz:f*.16})}os('brasD');M.at(.327,.86,-.02,-PI/2,()=>{const c=0x28406f;M.strand([[0,.03,0],[0,-.034,0]],()=>.0055,c,0,4);M.strand([[-.018,.018,0],[.018,.018,0]],()=>.0045,c,0,4);M.strand([[-.03,-.016,0],[-.016,-.034,0],[0,-.038,0],[.016,-.034,0],[.03,-.016,0]],()=>.0055,c,0,4);rond5(M,0,.038,0,.009,.004,c,7)});os('bassin');rond5(M,-.2,.5,-.2,.052,.0095,0xd9a86a,14,{l:3});M.ball(-.2,.5,-.198,.047,.047,.006,0xfdf6ea,9,10);for(let k=0;k<5;k++)M.ball(-.2+.014*sin(k*1.257),.5+.014*cos(k*1.257),-.206,.0085,.0085,.004,0xe0608a,0,5);M.ball(-.2,.5,-.208,.007,.007,.004,0xf6c244,0,5)},
 maelle(M,os){os('tete');M.at(0,YT+.16,0,0,()=>{matiere5(M,'feutre',4);M.nappe((u,v)=>{const h=u*tau,r=courbe7([[0,.278],[.5,.262],[.8,.16],[1,0]])(v),y=courbe7([[0,-.03],[.5,.1],[.8,.175],[1,.19]])(v);return [r*sin(h),y,-r*cos(h)]},M.fin?28:12,M.fin?8:4,0x16223f,0,{tour:true,sens:-1,pole2:[0,1,0]});for(const z of [-1,1]){const P=(u,v)=>{const a=2*u-1,b=1-a*a;return [a*(.31+.15*v),-.03+(.045*a*a+.24*b)*v,z*((.285*sqrt(b)*.95+.02)*(1-v*.1)+.045*v*b)]};M.nappe(P,M.fin?22:9,M.fin?5:2,0x16223f,0,{double:true,sens:z});const p=[];for(let i=0;i<=(M.fin?22:9);i++)p.push(P(i/(M.fin?22:9),1));M.coupe();M.strand(p,()=>.0115,0xf0c04a,9,6,{brut:true});matiere5(M,'feutre',4)}M.coupe();M.at(.13,.12,-.325,0,()=>{M.ball(0,0,0,.054,.054,.014,0xffffff,9,12);M.ball(0,0,-.01,.036,.036,.012,0xc52323,9,11);M.ball(0,0,-.018,.014,.014,.01,0xffc84a,4,8)})},{rz:-.05});rond5(M,-.29,YT-.09,.0,.028,.007,0xffc84a,12)
  os('buste');M.lathe(0,1.01,0,[[.1,-.04],[.165,-.022],[.168,.02],[.1,.05]],0xc52323,9,15,{sz:.92});for(const f of [-1,1])ruban5(M,[[f*.1,1.03,-.09],[f*.105,.95,-.2],[f*.085,.82,-.228],[f*.06,.7,-.222]],.026,0xf0c04a)
  M.lie=(x,y)=>{const w=ease((.6-y)/.4)*.35,l=clamp(.5-x/.22);return [[0,1-w],[OS.cuisseG,w*l],[OS.cuisseD,w*(1-l)]]};for(const s of [1,-1])M.nappe((u,v)=>{const a=PI+(u-.5)*PI*1.5,q=cos((u-.5)*PI*8),t=1-v,r=courbe7([[0,.352],[.4,.31],[.75,.254],[1,.216]])(v)*(1+.035*t*q)-(s<0?.007:0);return [r*sin(a),mix(.13,.61,v),-r*cos(a)*.95,1-.24*t*(.5-.5*q)]},M.fin?44:14,M.fin?9:4,s>0?0x1f2f55:0xc52323,9,{sens:-s,sway:.005});{const p=[];for(let i=0;i<=(M.fin?30:10);i++){const a=PI+(i/(M.fin?30:10)-.5)*PI*1.5;p.push([.356*sin(a),.135,-.356*cos(a)*.95])}M.strand(p,()=>.01,0xf0c04a,9,5,{brut:true})}
  for(const f of [-1,1]){os(f<0?'brasG':'brasD');M.at(f*.236,.96,0,0,()=>{M.ball(0,0,0,.096,.026,.09,0xf0c04a,9,13);if(M.fin)for(let i=0;i<16;i++){const v=i*tau/16;M.strand([[.09*sin(v),-.006,.084*cos(v)],[.1*sin(v),-.055,.094*cos(v)]],()=>.0085,0xe0ac34,9,4)}},{rz:-f*.2})}
  os('bassin');M.at(.275,.5,-.1,0,()=>{M.lathe(0,-.09,0,[[.026,0],[.03,.09],[.03,.17]],0x7a4a2c,0,11);M.brille(.6);for(const [y,r] of [[-.17,.022],[-.09,.029],[.08,.034]])M.lathe(0,y,0,[[r-.006,0],[r+.003,.006],[r+.003,.03],[r-.006,.036]],brass,0,11);M.lathe(0,-.16,0,[[.021,0],[.021,.08]],0xd9a040,0,10);M.brille()},{rz:.15})},
 brune(M,os){os('tete');tube5(M,sur7([[.145,YT+.15],[.126,YT+.09],[.13,YT-.02],[.142,YT-.05]],-.002),u=>.0062*sin(PI*clamp(u,.08,.95))+.001,mixColor(0xe8ae7e,0xb0403a,.55),0,5)
  os('buste');metal5(M,.62,.99);const R=courbe7([[.62,.206],[.7,.238],[.82,.25],[.92,.226],[.985,.168]]);M.nappe((u,v)=>{const h=(u-.5)*tau,y=mix(.625,.985,v),r=R(y)+.014*exp7((h/.1)**2)*sin(PI*v);return [r*sin(h),y,-r*cos(h)*.88]},M.fin?46:16,M.fin?12:5,0xaeb8ca,0,{tour:true,sens:-1});M.lathe(0,.96,0,[[.166,.0],[.182,.012],[.17,.035],[.14,.06],[.112,.085],[.104,.085]],0x9aa6ba,0,18,{sz:.9});M.coupe();M.brille(.6);for(const [y,r] of [[.632,.216],[.97,.186]])M.lathe(0,y,0,[[r-.006,-.01],[r+.006,0],[r-.006,.01]],0xdfe8f4,0,18,{sz:.89});if(M.fin)for(const f of [-1,1])for(let i=0;i<4;i++)M.ball(f*.14,.69+.07*i,-.186-.008*sin(i),.0105,.0105,.009,brass,0,5);M.brille()
  os('brasG');M.at(-.245,.93,0,0,()=>{for(let i=0;i<4;i++){metal5(M,-.09,.09);M.nappe((u,v)=>{const h=u*tau,r=(.128-.01*i)*sin(PI*.5*min(1,v*1.05))**.7;return [r*sin(h),.075-.055*i-.062*v*v,-r*cos(h)*.96]},M.fin?24:10,M.fin?6:3,i%2?0x9aa6ba:0xc3ccdb,0,{tour:true,pole:[0,1,0]})}M.coupe();M.ball(0,.085,0,.026,.022,.026,brass,4,8)},{rz:.35});for(const f of [-1,1])gantelet5(M,os,f,0x5a2f22)
  os('bassin');for(let i=0;i<7;i++){const v=-1.35+i*2.7/6;M.at(.246*sin(v),.5,-.232*cos(v),-v,()=>{metal5(M,-.1,.1);M.nappe((u,w)=>{const s=2*u-1;return [s*.05*(1-.25*w*w),.075-.16*w-.02*(1-s*s)*w,-.016*(1-s*s)-.02*w]},4,M.fin?6:3,i%2?0xc3ccdb:0x9aa6ba,0,{double:true});M.coupe()})}for(const f of [-1,1]){os(f<0?'jambeG':'jambeD');metal5(M,.24,.38);M.ball(f*.1,.31,-.052,.092,.082,.075,0xaeb8ca,0,12);M.coupe();M.ball(f*.1,.31,-.128,.016,.016,.01,brass,4,6)}},
 garde1(M,os){os('tete');M.at(0,YT+.105,0,0,()=>chapel5(M,{c:0xc3ccdb}));for(const f of [-1,1])tube5(M,[[f*.274,YT+.08,-.05],[f*.268,YT-.08,-.1],[f*.18,YT-.225,-.16],[0,YT-.29,-.19]],.0085,0x5a2f22,0,5);camail5(M);
  for(const f of [-1,1]){os(f<0?'brasG':'brasD');M.at(f*.245,.93,0,0,()=>{for(let i=0;i<2;i++){metal5(M,-.08,.09);M.nappe((u,v)=>{const h=u*tau,r=(.124-.008*i)*sin(PI*.5*min(1,v*1.04))**.7;return [r*sin(h),.08-.055*i-.07*v*v,-r*cos(h)*.96]},M.fin?26:10,M.fin?7:3,0xc3ccdb,0,{tour:true,pole:[0,1,0]});M.coupe();M.brille(.6);M.lathe(0,.012-.055*i,0,[[.116-.008*i,-.006],[.128-.008*i,0],[.116-.008*i,.008]],0xf0c04a,0,14,{sz:.96});M.brille()}},{rz:-f*.35})}
  os('buste');M.at(0,.8,.262,PI,()=>{const L=v=>v<.5?.178:.178*sqrt(max(0,1-((v-.5)/.5)**2.1));M.nappe((u,v)=>{const s=2*u-1;return [s*L(v)*1.12,.22-.5*v,-.05*(1-s*s)]},M.fin?12:4,M.fin?12:6,0xf0c04a,0,{double:true});M.brille(.3);M.nappe((u,v)=>{const s=2*u-1;return [s*L(v)*1.0,.2-.455*v,-.05*(1-s*s)-.009]},M.fin?12:4,M.fin?12:6,0x1f4d9c,0,{});M.brille();M.at(0,.0,-.064,0,()=>craft.sun(M,.26,0xffd35a))})},
 garde2(M,os){os('tete');M.at(0,YT+.140,-.004,0,()=>chapel5(M,{c:0xa3adbd,or:0xc99a3c,bosse:.035,crete:false,haut:.255}),{rz:.17,rx:.02});paupiere5(M,mixColor(0xe8ae7e,0xb06a50,.3),1.05);M.ball(.09,YT-.15,-.29,.012,.009,.007,0xf0d9a8,0,5);M.ball(-.05,YT-.19,-.3,.009,.007,.006,0xf0d9a8,0,5);camail5(M,0x8a93a3);os('buste')
  const p=[];for(let i=0;i<=16;i++){const v=i/16*tau;p.push([.262*sin(v)*.92,.775+.262*cos(v)*.9,-.262*cos(v+.75)])}matiere5(M,'tricot',4);for(let j=0;j<16;j++)tube5(M,p.slice(j,j+2),.05,j%2?0xe4d8ba:0x5f7292,0,11);M.coupe();for(const i of [3,11])M.at(...p[i],0,()=>{M.ball(0,0,0,.064,.064,.064,0x5a3a22,9,10)});for(const i of [6,8,14]){const q=p[i];M.ball(...q,.06,.06,.06,0xc9a05a,9,10)}
  os('bassin');poche5(M,-.21,.47,-.235,.14,.13,0x8a5a34);M.at(-.21,.545,-.215,0,()=>{M.ball(0,0,0,.062,.045,.05,0xc98436,0,11);M.ball(-.005,.045,0,.034,.032,.032,0xd99a48,0,10);M.ball(.048,.018,-.02,.026,.028,.03,0xf6e2b4,0,8)});for(const [x,y] of [[-.16,.42],[-.13,.36]])M.ball(x,y,-.27,.008,.007,.006,0xe0b878,0,4)},
 ondine(M,os){os('tete');minois19.tour(M,0xf6c244,{av:37,co:24,ar:12,k:.030,r:.024,plat:1.5});{const q=minois19.sur(-34,39,.050);noeud5(M,q[0],q[1],q[2],.9,0xf6c244)};for(const f of [-1,1]){M.brille(.6);M.ball(f*.288,YT-.09,.0,.013,.013,.013,0xffc84a,0,7);M.lathe(f*.288,YT-.155,.0,[[.026,0],[.02,.02],[.012,.04],[0,.048]],0xffc84a,0,10);M.brille()}M.ball(.125,YT-.095,face7(.125,YT-.095),.008,.008,.005,0x5a2a24,0,5)
  bouffe5(M,os,0xf6ead0,.124,0x2f7a5a);os('bassin');M.at(-.285,.47,-.08,0,()=>{M.lathe(0,-.06,0,[[0,0],[.046,.002],[.045,.12],[.039,.12]],0xb98350,3,11,{net:true});for(const y of [-.035,.03])M.lathe(0,y,0,[[.045,-.006],[.05,0],[.045,.006]],brass,4,11);tube5(M,[[-.042,.04,0],[-.085,.035,0],[-.09,-.01,0],[-.042,-.035,0]],.009,0xb98350,3,6)});M.nappe((u,v)=>[.17+.09*u+.01*sin(v*8),.6-.26*v-.02*u,-.215-.09*v-.012*sin(u*7)],M.fin?6:2,M.fin?8:3,0xffffff,9,{double:true});for(const k of [.72,.84])M.nappe((u,v)=>[.17+.09*u+.01*sin((k+v*.05)*8),.6-.26*(k+v*.05)-.02*u,-.219-.09*(k+v*.05)-.012*sin(u*7)],4,1,0xc52323,9,{})},
 groslouis(M,os){os('tete');matiere5(M,'tricot',5);M.at(0,YT+.17,.01,0,()=>{M.nappe((u,v)=>{const h=u*tau,r=courbe7([[0,.215],[.4,.2],[.75,.12],[1,.0]])(v),y=courbe7([[0,.02],[.4,.11],[.75,.165],[1,.18]])(v);return [r*sin(h),y,-r*cos(h)]},M.fin?28:12,M.fin?8:4,0x28506f,0,{tour:true,sens:-1,pole2:[0,1,0]});M.lathe(0,.0,0,[[.2,-.024],[.226,-.012],[.23,.02],[.206,.036]],0xf6ead0,0,17)});M.coupe();matiere5(M,'laine',3,'petit');M.ball(0,YT+.375,.01,.052,.052,.052,0xf6ead0,0,11);M.coupe();tube5(M,sur7([[-.15,YT+.05],[-.165,YT-.03]],-.001),.006,0xc87a62,0,4)
  os('buste');matiere5(M,'tricot',6);M.lathe(0,1.0,0,[[.12,-.045],[.2,-.026],[.21,.02],[.18,.05],[.1,.066]],0xf6c244,0,17);for(let i=0;i<5;i++)M.nappe((u,v)=>[-.075+(2*u-1)*.062,.98-.085*(i+v),-.19-.04*min(1,(i+v)/1.6)-.008*(1-(2*u-1)**2)-.02*max(0,i+v-3)],M.fin?5:2,M.fin?3:1,[0xf6c244,0x2f8f6a,0xf6ead0,0xe2572f,0x2f7391][i],0,{double:true});M.coupe();for(let i=0;i<6;i++)M.strand([[-.13+.022*i,.555,-.275],[-.132+.023*i,.515,-.285]],()=>.006,0x2f7391,9,4)
  os('bassin');matiere5(M,'laine',4,'petit');M.ball(.31,.52,-.12,.078,.078,.078,0xe2572f,0,14);M.coupe();for(const s of [-1,1]){tube5(M,[[.31+s*.02,.46,-.14],[.31+s*.09,.7,-.12]],.0065,0xd9bf8e,3,5);M.ball(.31+s*.092,.708,-.12,.014,.014,.014,0x5a3a22,3,6)}},
 sibylle(M,os){os('tete');lunettes5(M,0xd9c06a,.064);for(const f of [-1,1])tube5(M,[[f*.274,YT+.01,.01],[f*.295,YT-.14,.0],[f*.2,YT-.29,-.05]],.0038,0xffd35a,4,4);M.at(0,-.085,.02,0,()=>{for(let i=0;i<5;i++){const v=-1+i*.5,x=.16*sin(v),z=.1+.04*cos(i*2);tube5(M,[[.05*sin(v),YT+.44,.1],[x*.8,YT+.53,z],[x,YT+.6,z]],.005,0x5f8f3f,0,4);for(const s of [-1,1])ruban5(M,[[x*.7,YT+.51,z],[x*.7+s*.04,YT+.54,z]],.012,0x6fa04c,0);for(let k=0;k<4;k++)M.ball(x+.014*sin(k*1.57),YT+.605+.012*(k%2),z+.014*cos(k*1.57),.015,.018,.015,[0x8a5fc9,0xf6ead0,0xe0b43a,0x8a5fc9,0xd8587a][i],0,6)}})
  os('buste');flacons5(M,[[-.17,1.02,-.06],[-.08,.9,-.205],[.06,.76,-.235],[.2,.62,-.15]],[[0x3fae7a,1],[0xd9582c,1],[0x4f8fd0,1],[0xe0b43a,1]]);M.brille(.6);M.ball(0,1.0,-.165,.026,.032,.016,0x3fae7a,0,10);rond5(M,0,1.0,-.168,.03,.006,0xd9c06a,12);M.brille();for(const f of [-1,1])manche5(M,os,f,0x2f6f5f,0xd9c06a);os('bassin');M.at(-.27,.5,-.1,0,()=>{for(let i=0;i<4;i++)M.strand([[(i-1.5)*.012,.05,0],[(i-1.5)*.03,-.06,-.01],[(i-1.5)*.045,-.15,-.01]],u=>.006*(1-.4*u),0x5f8f3f,0,4);M.lathe(0,.02,0,[[.024,-.01],[.03,0],[.024,.01]],0xd9bf8e,9,8);for(let i=0;i<4;i++)M.ball((i-1.5)*.044,-.155,-.01,.017,.02,.017,0x8a5fc9,0,6)})}
})
outils.glaive=(M,on)=>{on(3);const x=HX,y=HY;M.at(x,y,-.03,0,()=>{M.box(0,.36,0,.05,.56,.018,0xd9b27a,3);M.strand([[0,.64,0],[0,.71,0]],u=>.026*(1-u),0xd9b27a,3,4);M.box(0,.07,0,.2,.035,.03,0xa9713f,3);M.cyl(0,-.03,0,.016,.016,.14,0x8a5a34,3,6)},{rx:-.62})}
function parer(c){const m=mises[c.id];if(!m)return c;const spec={...c.spec,...m.spec,id:c.id};for(const k in spec)if(spec[k]===undefined||spec[k]===null)delete spec[k];return {...c,spec,mise:m}}
//@@ paroles.js
'use strict'
const dits={
 odile:{l:['Tourne-toi. Hm. L\u2019ourlet tient, mais il boude.','Je couds à l\u2019envers, je découds à l\u2019endroit. Un métier, quoi.','Un accroc ? Dis plutôt : une occasion de broder.','Trois gestes dans l\u2019arène, une figure sur la cape. Je brode, tu te bats.'],soir:'À cette heure-ci, je couds au toucher. Ne bouge plus.',gagne:'Tu as gagné ? Ça se voit au tombé du dos.',cheval:'Les crins sur du velours. Tu veux ma mort.'},
 garin:{l:['Hm.','Tape sept fois. Écoute la huitième.','Le fer ne ment jamais. Le manche, parfois.','Ta lame sonne creux. Ou c\u2019est ton casque.','Une lame solaire ? Elle choisit son matin, pas son maître.'],nuit:'La nuit, on voit mieux le bon rouge.',gagne:'Pas ébréchée. C\u2019est bien. C\u2019est très bien.',revoir:'Encore toi. Tiens la porte, tu laisses sortir le feu.'},
 isaure:{l:['Un heaume, c\u2019est une petite maison. Range-la.','J\u2019ai vu ton regard à travers la fente. Il dit tout.','Le heaume du loup, je l\u2019ai forgé une nuit de pleine lune. Il a eu froid.','On salue le cimier d\u2019abord. Le chevalier attendra.'],matin:'Le matin, les casques sont pleins de rêves. Je les vide.',nuit:'Chut. Ils dorment, là-haut, sur l\u2019étagère.'},
 aubin:{l:['Oyez ! Enfin\u2026 oyez doucement, j\u2019ai mal à la gorge.','Ton nom prend deux lignes au Registre. J\u2019en ai négocié trois.','J\u2019annonce, donc je suis.','Un héraut sans trompette, c\u2019est un monsieur qui crie.'],gagne:'Victoire ! Je l\u2019ai écrite en rouge, et soulignée.',revoir:'Je t\u2019ai annoncé avant que tu tournes au coin.'},
 basile:{l:['Doucement. Le bleu écoute aux barreaux.','Le dragonnet ne mord pas. Il réchauffe, mais très vite.','La chouette t\u2019a cligné de l\u2019\u0153il. Un seul. C\u2019est énorme.','Ils te choisissent. Moi, je tiens la porte.'],cheval:'Il a mangé, lui ? Et toi ? Dans cet ordre.',nuit:'La nuit, c\u2019est la chouette qui tient la boutique.'},
 perrine:{l:['Goûte. Non, pas celle-là. Celle-là aussi, tiens.','La brioche du matin, c\u2019est la vraie victoire.','J\u2019ai perdu trois balais à chasser ces pigeons. Trois !','Sors-moi donc cette lame du pain, chevalier.'],matin:'Pile à la sortie du four ! Tu as un nez, dis donc.',soir:'Il ne reste que des croûtes. Les meilleures, d\u2019ailleurs.',gagne:'Une victoire, ça creuse. Prends des forces !'},
 colas:{l:['Rouges comme le rival, et bien plus douces.','Je jongle avec trois. Avec quatre, je fais de la compote.','Un tonneau bien lancé vaut trois discours.','Celle-là a un ver ? Alors c\u2019est deux sous de plus, il y a la viande.'],cheval:'Il lorgne mes pommes. Et toi aussi.',soir:'Tout doit partir ! Même moi, j\u2019ai les pieds en feu.'},
 jehanne:{l:['Une cruche se casse, une promesse aussi. Je répare les cruches.','La terre se souvient du pouce. Regarde : c\u2019est ma mère.','Ne touche à rien. Voilà. Tu vois, quand tu veux.','Le plein se vend. Mais c\u2019est le vide qui sert.'],gagne:'On dit que tu casses tout. Reste donc où tu es.'},
 thibaud:{l:['Trois ans de cave. Plus que ton rival n\u2019a de patience.','Ferme les yeux. Tu sens la prairie ? Et la vache ? Pardon.','Celui-ci ne se vend pas. Il se mérite.','Le bleu, c\u2019est la noblesse. Le reste, c\u2019est du lait.'],soir:'Le soir, ils parlent plus fort. Les fromages, je veux dire.'},
 mahaut:{l:['Une fleur au cimier n\u2019a jamais fait perdre un duel.','Rouge, tu l\u2019aimes. Jaune, tu l\u2019embêtes. Violet, tu improvises.','On m\u2019en achète après les disputes. Vive les disputes.','Tu rougis ? Ah non, c\u2019est le reflet des pivoines.'],soir:'Les tilleuls sentent bon le soir. Respire donc.',matin:'La rosée est offerte. Le reste, on discute.'},
 florimond:{l:['Je chante tes victoires. Tes défaites, c\u2019est en supplément.','« Ô casque brillant, ô genou qui grince\u2026 » Je cherche encore.','Rime avec « heaume ». Vite. Non, pas « pomme ».','Un couplet sur ton panache ? Il se balance en mesure !'],nuit:'La nuit, on me lance des chaussures. J\u2019ai presque la paire.',gagne:'Raconte ! Lentement. J\u2019ajoute des dragons au fur et à mesure.'},
 garde1:{l:['Circulez. Enfin, toi, tu peux rester.','On ne touche pas aux coupes du Tournoi. On ne souffle pas dessus non plus.','Huit heures debout. J\u2019ai compté les pavés : mille deux cent six.','Eudes a bougé. Je l\u2019ai vu. Il le sait.'],nuit:'Qui va là ? Ah. Tu brilles de loin, tu sais.'},
 garde2:{l:['Il ne se passe jamais rien, ici. Sauf quand tu arrives.','Tu n\u2019aurais pas vu passer une brioche ?','Hermine compte les pavés. Je la trompe exprès.','Debout, c\u2019est comme assis, mais en moins bien.'],soir:'Bientôt la soupe. Garde la hallebarde deux minutes ?'},
 anselme:{l:['Le Premier Duel ? J\u2019y étais. Enfin, mon grand-père.','Regarde les pieds de ton rival, jamais ses yeux.','J\u2019ai perdu deux dents dans cette arène. L\u2019une est à moi.','La statue, là ? C\u2019est moi. En plus grand. Et en plus digne.','Le petit chevalier a éteint un incendie, jadis. Ne demande pas comment.','Celui-là, le pigeon gris, c\u2019est Gustave. Il triche aux miettes.'],gagne:'Bien frappé. J\u2019aurais fait pareil, en plus lent.',nuit:'Je dors ici ? Non. Je surveille la fontaine les yeux fermés.'},
 nine:{l:['Je ne répète rien. Approche, que je te raconte.','Du linge aux fenêtres, c\u2019est le drapeau des braves.','Le héraut repasse ses chemises lui-même. Tu ne le sais pas par moi.','Tu marches comme quelqu\u2019un qui a gagné quelque chose.'],soir:'Rien ne sèche, le soir. Sauf les secrets.'},
 guilhem:{l:['J\u2019ai de tout. Pour le reste, repasse demain.','Mon cousin parie toujours sur le rouge. Il est ruiné.','Douze plumes d\u2019or dans la ville. J\u2019en ai cherché onze.','Ne marche pas sur la rose des vents. Ça tourne la chance.'],revoir:'Toi ! J\u2019ai pensé à toi. J\u2019ai une cuillère presque droite.'},
 ysee:{l:['Attends\u2026 deux cent trois, deux cent quatre\u2026 Oui ?','Le rival apprend tes habitudes. Change-les, ou change de rival.','L\u2019horloge donne l\u2019heure de ton monde, pas du nôtre. J\u2019ai vérifié.','Je lis en marchant. J\u2019ai rencontré beaucoup de murs.'],nuit:'La lune est en avance. Ou moi en retard. C\u2019est relatif.'},
 bertrande:{l:['Vingt seaux par jour. Et toi, combien de charges ?','L\u2019eau, c\u2019est lourd. Surtout quand on la raconte.','Le petit chevalier de la fontaine ? Il ne m\u2019a jamais aidée.','Pousse-toi, ça déborde. Voilà. Je t\u2019avais prévenu\u2026 le pavé.'],matin:'Premier seau. Ne me parle pas avant le troisième.'},
 milo:{l:['Quand je serai grand, je serai toi !','Saute par-dessus un tonneau, pour voir !','Même pas mal. J\u2019ai fait exprès de tomber.','Lison court vite parce qu\u2019elle a de grands pieds.'],cheval:'Il va plus vite que moi ? Prouve-le !',gagne:'Il a pleuré, le rival ? Un petit peu ?'},
 lison:{l:['Milo triche. Il court avec un drapeau.','Tu as vu mon chat ? Il s\u2019appelle Moustique.','C\u2019est moi qui l\u2019attrape toujours. Lui dira le contraire.','La statue fait pipi. J\u2019ai le droit de le dire, c\u2019est de l\u2019art.'],cheval:'Il s\u2019appelle comment ? Il mord ? Je peux ?'},
 goulven:{l:['Chut. Ça mord. Ah non, c\u2019est toi.','La mer donne à qui sait attendre. Ferre quand le bouchon plonge.','J\u2019en ai pris un grand comme ça. Il a les bras courts, le poisson.'],soir:'Au crépuscule, montent des poissons que le jour ne voit jamais.'},
 rozenn:{l:['Fraîche, ma sardine ! Plus fraîche que ton armure !','Celle-là te regarde. Elle t\u2019a choisi, prends-la.','L\u2019odeur part au bout de trois jours. Pas la mienne : la tienne.']},
 maelle:{l:['La Belle Enclume part quand la marée le dit. Et la marée est bavarde.','J\u2019ai vu des arènes sur trois mers. Aucune n\u2019a ces reflets.','À terre, tout tangue. Comment faites-vous ?']},
 yann:{l:['Un tonneau, ça se lance avec les hanches.','Tu portes ton armure toute la journée ? Chapeau. Enfin, heaume.','Pose ça là. Non, là. Bon. Je le ferai moi-même.']},
 brune:{l:['Bloquer, c\u2019est bien. Bloquer au dernier moment, c\u2019est mieux.','Tes pieds parlent trop. Fais-les taire.','La quintaine tourne aussi vite que ta mauvaise foi.','Encore. Voilà ce que je réponds à tout : encore.'],gagne:'Correct. Venant de moi, c\u2019est une médaille.'},
 martin:{l:['Lui, c\u2019est Tonnerre. Elle, c\u2019est Farine. Ils parient sur tes duels.','Farine boude. J\u2019ai dit du bien de Tonnerre.','Je balaie, ils recommencent. On s\u2019entend bien.'],cheval:'Lâche un peu les rênes. Il connaît la ville mieux que toi.'},
 clarisse:{l:['Huit heaumes, huit manières de se battre. Un seul dragon au bout.','Je note tout. Même quand tu te grattes.','Un arbitre juste n\u2019a pas d\u2019amis. J\u2019ai un très bon livre.']},
 ondine:{l:['Ici, le perdant paie la première tournée de jus de pomme.','Gros-Louis casse un tonneau par mois. Je les achète par douze.','Le rival s\u2019est assis là, un soir. Il a attendu. Le nom est resté.']},
 groslouis:{l:['Douze tonneaux à l\u2019heure. Et toi ?','J\u2019ai le bras fragile. L\u2019autre. Celui-ci, non.','Assieds-toi. On règle ça sur le tonneau.']},
 pernelle:{l:['La charpente de l\u2019arène, c\u2019est moi. Les tonneaux dedans, c\u2019est toi.','J\u2019ai monté un pont au milieu du sable. Pour l\u2019essayer, vois le tableau de la place.','Une bonne table se juge au bruit des chopes.']},
 tibere:{l:['J\u2019écris l\u2019histoire du Tournoi. Il me manque la fin.','Le Loup a perdu son nom aux mérelles. Une partie idiote.','Ne lis pas par-dessus mon épaule. Bon. Lis, alors.']}}
const bribes={
 salut:['Bonjour !','Belle journée !','Chevalier.','Tiens, te voilà !','Salut, toi !','Le bonjour !'],soir:['Bonsoir !','Bonne soirée !','Il fait doux, ce soir.'],nuit:['Bonne nuit !','Encore debout ?','Belle lune, hein ?'],
 dos:['Oui ?','On me suit ?','Hm\u2026 quelqu\u2019un ?','Je te sens respirer.','Tu lis par-dessus ?'],
 heurte:['Oups !','Pardon !','Attention à mes pieds !','Ho ! Doucement.','C\u2019est du métal, ça !'],course:['Hé là !','Y a le feu ?','Moins vite !','Mes \u0153ufs !'],
 cheval:['Quel cheval !','Place, place !','Il est superbe !','Oh ! Recule !'],pigeon:['Allez, ouste !']}
const voix={
 garin:{salut:['Hm.','Ouais.'],heurte:['Hm !']},aubin:{salut:['Oyez, un chevalier !','Noble visite !']},ysee:{salut:['Oh ! Bonjour.','Où en étais-je\u2026'],heurte:['Pardon, un mur ?','Page perdue !']},garde1:{salut:['Repos.','Salut, chevalier.'],dos:['Pas dans mon dos.','Je t\u2019ai entendu.']},garde2:{salut:['Mmh. Salut.','Rien à signaler.']},
 milo:{salut:['Regarde-moi !','T\u2019es pas cap !'],heurte:['Même pas mal !'],cheval:['Emmène-moi !','Plus vite !']},lison:{salut:['Coucou !','Un vrai chevalier !'],cheval:['Un cheval !','Oh, il est beau !']},anselme:{salut:['De mon temps\u2026','Approche donc.']},florimond:{salut:['\u266a Qui va là ? \u266a','\u266a Panache au vent \u266a']},nine:{salut:['Tu connais la nouvelle ?','Approche, approche.']},guilhem:{salut:['Une affaire ?','Psst !'],dos:['Je ne vends rien ici !','Quoi ? Où ?']},
 bertrande:{heurte:['Mon seau !','Ça déborde !'],course:['Mon eau !']},perrine:{salut:['Une brioche ?','Tu as maigri !']},colas:{salut:['Goûte-moi ça !','Une pomme ?']},brune:{salut:['Redresse-toi.','Garde haute !']}}
const causettes={
 'nine+bertrande':[['Tu as su, pour le héraut ?','Encore ?','Il dort avec sa trompette.','Nooon\u2026']],'nine+perrine':[['Et ta s\u0153ur ?','Mariée !','Encore ?'],['Il sent bon, ton pain.','C\u2019est mon tablier.']],'guilhem+colas':[['Trois sous, la botte ?','Quatre.','Deux ?','Tu sais compter ?']],'guilhem+jehanne':[['Elle est fêlée.','Toi aussi.','Je la prends !']],
 'ysee+florimond':[['Tu as sauté un temps.','C\u2019est de l\u2019art.','C\u2019est de l\u2019arithmétique.']],'ysee+anselme':[['C\u2019était quelle année ?','La bonne !','Je note.']],'garde1+garde2':[['Tu as bougé.','Le vent.','Quel vent ?']],'milo+lison':[['C\u2019est toi le loup !','Non, toi !']],'bertrande+garin':[['De l\u2019eau pour le bac ?','Hm.','Hm oui ou hm non ?','Hm.']],'nine+odile':[['Cette tache part ?','Avec du courage.']],'guilhem+isaure':[['Il grince, ce casque.','C\u2019est toi qui grinces.']],
 tous:[['Il va pleuvoir.','Tu dis ça chaque jour.','Un jour j\u2019aurai raison.'],['Tu as l\u2019heure ?','Celle du beffroi.','Elle avance.'],['Quel tapage, hier !','C\u2019était moi.','Ah.'],['On m\u2019a pris mon tabouret.','Tu es assis dessus ?','Oh.'],['Tu paries sur qui ?','Le bleu.','Tout le monde dit ça.'],['Ça sent la brioche.','Ça sent Perrine.'],['Ma belle-mère arrive.','Combien de temps ?','Toute la vie.'],['Tu as vu mon âne ?','Il t\u2019a vu, lui.'],['Beau chapeau.','C\u2019est le tien.','Je savais.']]}
const crieurs={colas:['Mes belles pommes !','Croquez, croquez !','Trois pour deux !'],thibaud:['Goûtez le vieux !','Fromage fermier !'],mahaut:['Fleurissez-vous !','Des pivoines !'],jehanne:['Cruches solides !','Qui casse paie !'],rozenn:['Sardines fraîches !','Du bleu, du frais !'],perrine:['Chaud, le pain !','Brioches !'],odile:['Capes sur mesure !'],isaure:['Heaumes sonnants !'],aubin:['Oyez, oyez !','Avis à tous !'],basile:['Doux, doux\u2026'],garin:[],florimond:['\u266a La la la\u2026 \u266a','\u266a Ô ma ville \u266a'],anselme:['Viens, Gustave.','Pas tous à la fois !']}
//@@ sieges.js
'use strict'
const bancs=[],sieges={haut:.5,bout:.42,avant:.92,ecart:.74}
{
 const batir=craft.bench
 craft.bench=function(M,x,z,turn){batir.call(this,M,x,z,turn);M.at(x,ground(x,z),z,turn,()=>{const p=M.point(0,0,0);bancs.push([p.x,p.z,atan2(M.m[2],M.m[0])])})}
 const S=sieges
 S.places=()=>bancs.flatMap(q=>(q.seul?[0]:[-S.bout,S.bout]).map(u=>[...auBanc(q,u,.02),q[2],null,auBanc(q,u,S.avant),S.haut])).filter(p=>{const k=caseDe(...p[4]);return k>=0&&!!plan.libre[k]})
 S.pris=(p,n)=>folk.some(m=>m!==n&&!m.absent&&(m.assis||m.glisse)&&hypot(m.x-p[0],m.z-p[1])<S.ecart)||a.siege>0&&hypot(here.x-p[0],here.z-p[1])<S.ecart+.06
 S.installe=n=>{const q=bancs.filter(q=>!q.seul).map(q=>[hypot(q[0]-n.x,q[1]-n.z),q]).sort((x,y)=>x[0]-y[0])[0];if(!q||q[0]>1.2){n.assis=false;n.siege=0;return}const [x,z]=auBanc(q[1],-S.bout,.02);Object.assign(n,{x,z,h:q[1][2],turn:q[1][2],siege:S.haut,assis:true})}
}
//@@ moeurs.js
'use strict'
const auHasard=l=>l[floor(rand()*l.length)%l.length],entre2=(x,y)=>x+rand()*(y-x)
const caracteres={
 odile:{tenue:'ventre',salut:'tete',held:['etoffe'],faire:[['coud',10],['range',4],['coud',7],['accoude',5],['hele',2.4]]},
 garin:{tenue:'hanches',salut:'tete',held:['marteau','pinces'],forge:true},
 isaure:{tenue:'berce',salut:'reverence',held:['heaume','torchon'],faire:[['polit',11],['accoude',5],['polit',8],['hele',2.4]]},
 aubin:{tenue:'dos',salut:'reverence',held:['plume'],faire:[['ecrit',10],['hele',2.6],['ecrit',7],['accoude',4]]},
 basile:{tenue:'poche',salut:'chapeau',held:['oiseau'],faire:[['oiseau',10],['range',4],['oiseau',8],['accoude',5]]},
 perrine:{tenue:'hanches',salut:'main',held:['balai'],faire:[['balaie',9],['hele',2.6],['balaie',6],['appuie',5]]},
 colas:{tenue:'hanches',salut:'bras',held:['pomme'],faire:[['jongle',8],['hele',2.6],['range',5],['accoude',4]],haut:.18},
 jehanne:{tenue:'croises',salut:'tete',held:['cruche','chiffon'],faire:[['cruche',11],['accoude',4],['range',4],['hele',2.2]],haut:.18},
 thibaud:{tenue:'ventre',salut:'chapeau',held:['couteau'],faire:[['coupe',8],['range',4],['hele',2.4],['accoude',5]],haut:.18},
 mahaut:{tenue:'hanches',salut:'main',held:['fleurs'],faire:[['bouquet',10],['hele',2.4],['range',4],['accoude',4]],haut:.18},
 rozenn:{tenue:'hanches',salut:'main',held:['poisson'],faire:[['crie',4],['range',5],['accoude',5]],haut:.18},
 florimond:{tenue:'ballants',salut:'reverence',pas:[1.15,.36,1.3],tour:[['fontaine','joue',22],['terrasse','joue',20],['marche','joue',18],['tilleul','joue',16]]},
 garde1:{tenue:'ballants',salut:'tete',faire:[['garde',16],['garde',9],['cherche',3]]},garde2:{tenue:'ballants',salut:'tete',faire:[['garde',11],['etire',3.2],['garde',12],['somnoleDebout',5]]},
 anselme:{salut:'chapeau',held:['miettes'],assis:.5,faire:[['nourrit',13],['assisMains',7],['somnole',12],['raconte',5]]},
 nine:{tenue:'hanches',salut:'main',held:['linge'],pas:[1.28,.32,1.2],tour:[['fontaine','lave',13],['rue','regardeHaut',5],['etals','marchande',7],['fontaine','lave',10],['boutiques','marchande',6]]},
 guilhem:{tenue:'poche',salut:'chapeau',pas:[1.05,.34,1.5],tour:[['etals','marchande',8],['tableau','contemple',6],['auberge','entrer',24],['banc','sasseoir',14],['boutiques','marchande',7],['rue','cherche',5]]},
 ysee:{tenue:'ventre',salut:'tete',pas:[.92,.32,.5],lit:true,tour:[['horloge','contemple',9],['fontaine','lit',12],['tableau','lit',8],['tilleul','lit',12],['boutiques','marchande',7]]},
 bertrande:{tenue:'hanches',salut:'tete',pas:[1.12,.3,1.7],tour:[['fontaine','puise',9],['portesEau','livre',5],['fontaine','puise',9],['boutiques','marchande',5],['portesEau','livre',5]]},
 milo:{tenue:'hanches',salut:'bras',jeu:'lison',pas:[2.5,.44,1.4]},lison:{tenue:'dos',salut:'bras',jeu:'milo',pas:[2.4,.42,1.4]},
 goulven:{tenue:'ballants',salut:'tete',faire:[['peche',40]]},maelle:{tenue:'dos',salut:'reverence',faire:[['armes',8],['contemple',7],['armes',9]]},
 yann:{tenue:'poche',salut:'main',pas:[1.1,.36,1.6],etapes:true},
 brune:{tenue:'croises',salut:'tete',faire:[['armes',14],['etire',3]]},martin:{tenue:'appui',salut:'chapeau',held:['balai'],faire:[['balaie',12],['appuie',6],['balaie',8]]},clarisse:{tenue:'ventre',salut:'reverence',faire:[['lit',12],['regarde2',5],['lit',9]]},
 ondine:{tenue:'hanches',salut:'main',held:['chope','chiffon'],faire:[['essuieChope',9],['accoude',5],['range',5]],haut:.29},groslouis:{salut:'tete',faire:[['bras',99]]},pernelle:{salut:'main',held:['chope'],assis:.475,faire:[['boit',14],['raconte',5],['assisTable',5]]},tibere:{salut:'chapeau',held:['plume'],assis:.475,faire:[['consigne',14],['assisTable',4],['consigne',10]]}}
Object.assign(metiers,{
 hele(Q,n,T){if(['poisson','fleurs','pomme'].some(k=>[].concat(n.spec.held).includes(k)))metiers.crie(Q,n,T);else metiers.appelle(Q,n,T);if(n.spec.held?.includes('heaume')||n.spec.held?.includes('etoffe')||n.spec.held?.includes('cruche'))Q.tientG=0},
 raconte(Q,n,T){parle(Q,n,1.3)},appuie(Q,n,T){mainD(Q,.19,.86,-.2);mainG(Q,.15,.95,-.22);coudes(Q,1,-.5,.3);Q.trx=.04;Q.try=.5*onde(n,.4);Q.urx=-.1;Q.brz=.06;Q.px=.02},
 somnoleDebout(Q,n,T){metiers.garde(Q,n,T);const u=cadence(T,5);Q.trx=u<.85?-.32*ease(u/.8):.1;Q.clin=u<.86?.95:0;Q.urx-=.06*ease(u);Q.sourcil=u>.86?1:0},
 marchande(Q,n,T){repos(Q,n);const u=cadence(T,3.6);if(u<.4){mainD(Q,.12,.84,-.4);Q.urx=-.12;Q.trx=-.12}else if(u<.7){mainD(Q,.1,1.1,-.24);Q.trz=.12;Q.sourcil=.4}},
 regardeHaut(Q,n,T){tenues.hanches(Q);Q.trx=.34;Q.try=.3*sin(T*.7);Q.urx=.08},regarde2(Q,n,T){repos(Q,n);Q.try=.7*sin(T*.7);Q.tientG=1},
 livre(Q,n,T){const u=cadence(T,5),k=ease(clamp(u/.2))-ease(clamp((u-.6)/.2));mainG(Q,mix(-.27,-.16,k),mix(.56,.44,k),mix(-.06,-.34,k));Q.urx=-.36*k;Q.brx=-.1*k;Q.trx=-.05},
 chauffe(Q,n,T){const u=cadence(T,8),f=u<.3?sin(T*15)*.045:0,k=ease(clamp((u-.3)/.06))-ease(clamp((u-.95)/.05));mainG(Q,mix(-.035,-.16,k),.84+f*.3,mix(-.33+f,-.42,k));mainD(Q,mix(.035,.16,k),.84-f*.3,mix(-.33-f,-.42,k));coudes(Q,.9,-.5,.4);Q.urx=-.09;Q.trx=-.14;Q.trz=.06*onde(n,.5);Q.clin=max(Q.clin,.15*k);Q.tientD=Q.tientG=0},
 assisTable(Q,n,T){if([].concat(n.spec.held).includes('canne'))Q.tientD=0;mainG(Q,-.2,.8,-.38);mainD(Q,.18,.8,-.4);coudes(Q,1,-.2,.2);Q.try=.45*onde(n,.33);Q.trz=.05*onde(n,.5)}})
const etalages=[[8.6,55.4,2.55,'colas'],[12,60.2,1.95,'jehanne'],[-6.4,33.5,-PI/2,'thibaud'],[4.99,34.69,.324,'mahaut']],marchands={tailleur:'odile',forge:'garin',heaumier:'isaure',registre:'aubin',menagerie:'basile'}
let lieux=null
function repere(){
 const L={fontaine:[],etals:[],boutiques:[],banc:[],tableau:[[-3.95,52.85,-.20+PI],[-4.95,52.60,-.35+PI]],horloge:[[1.6,75.2,PI],[-2.2,75.6,PI-.2]],rue:[[.4,40.6,1.2],[1.5,45.4,-1.3],[.2,37.8,-1.1]],marche:[[4.4,57.4,.6]],terrasse:[],tilleul:[[-7.0,73.4,-2.6],[-8.6,72.2,-2.2]],auberge:[],portesEau:[]}
 for(let i=0;i<8;i++){const q=i*PI/4+.39;L.fontaine.push([3.3*sin(q),square.z+3.3*cos(q),q])}
 for(const [x,z,c,qui] of etalages)for(const u of [-.75,.7])L.etals.push([x-1.42*sin(c)+u*cos(c),z-1.42*cos(c)-u*sin(c),c+PI,qui])
 for(const s of stores)for(const u of [-.85,.9]){if(s.id==='forge'&&u<0)continue;const p=devant(s.phi,u,-1.92);L.boutiques.push([p.x,p.z,s.phi+PI,marchands[s.id]])}
 L.banc=sieges.places()
 const te=devant(.84,-.6,-2.9);L.terrasse.push([te.x,te.z,.84]);const tv=doors.find(q=>q.id==='taverne'),ma=doors.find(q=>q.id==='logis');L.auberge.push([tv.x,tv.z,.84+PI]);const bo=devant(1.97,.95,-1.75),pf=devant(1.16,-1.05,-1.95);L.portesEau.push([bo.x,bo.z,1.97+PI,'perrine'],[pf.x,pf.z,1.16+PI,'garin'],[tv.x-.9*cos(.84),tv.z+.9*sin(.84),.84+PI],[ma.x,ma.z,-.84+PI])
 return L
}
const libreA=(L,n)=>L.filter(p=>!p.pris||p.pris===n)
const teteNue7=(M,spec)=>{if(!M?.P||!M.W)return !spec?.hat;for(let i=0;i<M.n;i++){if(M.W[i*4]<.9||M.J[i*4]!==OS.tete)continue;const x=M.P[i*3],y=M.P[i*3+1],z=M.P[i*3+2];if(y>1.715||y>1.42&&hypot(x,z)>.335)return false}return true}
function naitre(c){
 c=parer(c);const v=caracteres[c.id]||{tenue:'ballants',salut:'main',faire:[['repos',20]]},spec={...c.spec,...v.held?{held:v.held}:{}};if(c.id==='anselme')Object.assign(spec,{shawl:true});delete spec.sit
 const M=taille7(spec,false),os=new Float32Array(osN*12),u={uOs:{value:os},uFondu:{value:0}},g=(typeof minois19==='object'&&minois19.uniformes(u,M),group(town)),m=M.build(g,{material:matiereHabit7(u),receive:false});if(layered)m.customDepthMaterial=ombreVivante(u);m.geometry.boundingSphere.radius*=1.4
 const at=c.at||c.path[0],n=Object.assign({},c,{spec,g,m,u,os,nue12:teteNue7(M,spec),x:at[0],z:at[1],h:c.turn??0,turn:c.turn??0,r:rayonDe(c),P:poseNeutre(),Q:poseNeutre(),vie:v,graine:folk.length*1.37%7+.3,tenue:v.tenue,haut:c.haut??v.haut??0,fixe:!v.tour&&!v.jeu&&!v.etapes,siege:v.assis||0,assis:!!v.assis,said:0,hop:0,wave:0,close:99,T:rand()*9,action:'repos',fin:0,etape:0,pace:0,phase:rand()*6,clinA:2+rand()*3,look:0,attention:0,cd:{},vx:0,vz:0,size:c.size||1})
 if(c.mise){const [L,H]=c.mise.taille;g.scale.set(L,H,L);n.port=c.mise.port;n.hauteur=c.size?1:H}else if(c.size)g.scale.setScalar(c.size);n.leger=m.geometry;n.frappe=()=>frappeEnclume(n);if(n.siege)n.P.assis=1
 folk.push(n);return n
}
const bulles=[];let silence=0
function dire(n,texte,duree=2.3,fort=false){
 if(!texte||n.close>(fort?13:10)||roomNow&&n.x>-60||sheet||speech||pastime||typeof document.createElement!=='function')return false
 const old=bulles.find(b=>b.n===n);if(!old&&bulles.length>=2&&!fort)return false;if(bulles.length>=3)bulles.sort((x,y)=>x.t-y.t)[0].t=.01
 let b=old;if(!b){const e=document.createElement('div');if(!e)return false;e.className='bulle';$('#tags')?.append?.(e);b={n,e};bulles.push(b)}
 b.e.textContent=texte;b.t=duree;b.neuf=true;n.bavard=duree;return true
}
const mot=(n,k)=>{const l=(rand()<.62&&voix[n.id]?.[k])||bribes[k];let m=auHasard(l);if(m===n.dernierMot)m=auHasard(l);n.dernierMot=m;return m}
function bullesA(d){
 const pris=[];for(const b of [...bulles]){b.t-=d;if(b.t<=0||sheet||speech||pastime||b.n.u.uFondu.value<.3){b.e.remove?.();bulles.splice(bulles.indexOf(b),1);continue}
  const n=b.n,w=toWorld(n.x,n.z);viewer.set(w.x,ground(n.x,n.z)+(n.haut||0)+(n.assis?1.72:1.86)*n.size*(n.hauteur||1),w.z).project(camera);const px=(viewer.x+1)*innerWidth/2,ok=viewer.z<1&&abs(viewer.x)<.96&&viewer.y<1-192/innerHeight&&viewer.y>-.72,large=min(230,30+8*b.e.textContent.length);let py=(1-viewer.y)*innerHeight/2
  if(ok){for(const q of pris)if(abs(px-q[0])<(large+q[2])/2+4&&abs(py-q[1])<40)py=q[1]-42;pris.push([px,py,large])}
  b.e.style.opacity=ok?String(clamp(b.t*4)):'0';b.e.style.transform=`translate(${px.toFixed(1)}px,${py.toFixed(1)}px) translate(-50%,-100%)`}
}
const paires=[]
function bavardage(p,q,dur=0){
 const key=[p.id+'+'+q.id,q.id+'+'+p.id].find(k=>causettes[k]),texte=auHasard(key&&rand()<.75?causettes[key]:causettes.tous),C={a:key===q.id+'+'+p.id?q:p,b:key===q.id+'+'+p.id?p:q,texte,i:-1,t:.7,fin:false};p.cause=q.cause=C;p.cd.cause=q.cd.cause=30+rand()*40;p.vx=p.vz=q.vx=q.vz=0;paires.push(C);return C
}
function finit(C){for(const n of [C.a,C.b])if(n.cause===C){n.cause=null;n.fin=0;n.adieu=1}const i=paires.indexOf(C);if(i>=0)paires.splice(i,1)}
function converse(d){
 for(const C of [...paires]){const {a:p,b:q}=C;if(p.absent||q.absent||hypot(p.x-q.x,p.z-q.z)>3.4){finit(C);continue}
  C.t-=d;if(C.t>0)continue
  C.i++;if(C.i>=C.texte.length){if(C.fin){finit(C);continue}C.fin=true;C.t=1.3;C.rire=rand()<.6;continue}
  const n=C.i%2?q:p,s=C.texte[C.i];C.tour=n;C.t=1.5+s.length*.055;dire(n,s,C.t-.15)}
}
function versLui(n){return angleDiff(atan2(n.x-here.x,n.z-here.z),n.h)}
const pret=(n,k,s)=>{if((n.cd[k]||0)>t)return false;n.cd[k]=t+s;return true}
let allant14=0
function reagit(n,d){
 const L=n.close,ridden=!!a.ride,near=L<(ridden?7:4.4)
 n.attention=mix(n.attention,near&&!n.cause?1:near?.35:0,min(1,d*(near?5:1.6)))
 if(L>9||speech)return
 const V=allant14,off=versLui(n),toward=V>.5?(joueurV[0]*(n.x-here.x)+joueurV[1]*(n.z-here.z))/(V*max(L,.1)):0
 if(t-greeted<.25&&L<7&&!n.repond){n.repond=.15+L*.11+rand()*.35}
 if(n.repond>0&&(n.repond-=d)<=0){n.repond=0;n.wave=1.7;if(rand()<.55)dire(n,mot(n,lens.night>.6?'nuit':lens.dusk>.6&&rand()<.5?'soir':'salut'))}
 if(n.clin2>0)return
 if(V>(ridden?3.6:5.1)&&L<(ridden?3.1:1.75)&&toward>.72&&pret(n,'course',9)){n.sursaut=1;dire(n,mot(n,ridden?'cheval':'course'),1.7,true)}
 else if(ridden&&L<5&&V>1&&n.size<1&&pret(n,'cheval',16)){n.wave=1.8;dire(n,mot(n,'cheval'),2)}
 else if(ridden&&L<4.5&&rand()<d*.35&&pret(n,'cheval',26))dire(n,mot(n,'cheval'),2)
 if(L<2.1&&abs(off)>1.9&&V<1.2)n.dos=(n.dos||0)+d;else n.dos=max(0,(n.dos||0)-d*2);if(n.dos>1.15&&pret(n,'dos',14)){n.volte=2.6;dire(n,mot(n,'dos'),1.9)}
 if(L<3.1&&abs(off)<1.5&&V<4.6&&!n.cause&&!n.sursaut&&pret(n,'salut',38+rand()*46)){if(rand()<.75)n.wave=1.4;if(silence<=0&&rand()<.6&&dire(n,mot(n,lens.night>.6?'nuit':lens.dusk>.6?'soir':'salut')))silence=5}
}
function bouscule(n,v){n.ecart=1;n.attention=1;if(pret(n,'heurte',7)&&v>.8){if(v>3.4)n.sursaut=.7;dire(n,mot(n,'heurte'),1.6,true)}}
const tourneVers=(n,h,d,k=5)=>{const q=angleDiff(h,n.h);n.h+=clamp(q,-d*k,d*k)*min(1,abs(q)*3+.12)}
function changeAction(n){const L=n.vie.faire;if(!L)return;const [k,s]=L[n.etape++%L.length];n.action=k;n.fin=s*entre2(.75,1.3);n.T0=n.T
 if(['hele','crie'].includes(k)&&silence<=0&&n.close<13&&crieurs[n.id]?.length&&dire(n,auHasard(crieurs[n.id]),2.2))silence=4.5
 if(k==='raconte'&&n.id==='anselme'&&silence<=0&&dire(n,auHasard(crieurs.anselme),2.2))silence=4.5}
const forge=[['enclume','martele',6.1],['enclume','regarde',2.2],['enclume','martele',5.1],['enclume','essuie',1.9],['foyer','souffle',4.6],['enclume','martele',7.1],['enclume','regarde',1.8]]
function forgeron(n,d){
 const [ou,k,s]=forge[n.etape%forge.length],foy=ou==='foyer',[X,Z]=foy?n.local(-1.66,-.26):n.local(0,-.33),h=foy?n.phi+PI:n.phi,L=hypot(X-n.x,Z-n.z)
 if(L>.02){const v=min(L,1.0*d);n.x+=(X-n.x)/L*v;n.z+=(Z-n.z)/L*v;n.allure=1;n.reel=1;tourneVers(n,L>.35?atan2(n.x-X,n.z-Z):h,d,6);n.action='porteFer';n.fin=s;n.coup=undefined;n.T0=n.T;return}
 n.reel=n.allure=0;tourneVers(n,h,d,6);if(abs(angleDiff(h,n.h))>.12){n.T0=n.T;return}
 n.action=k;n.fin-=d;if(n.fin<=0){n.etape++;n.fin=forge[n.etape%forge.length][2];n.T0=n.T;n.coup=undefined}
}
metiers.porteFer=(Q,n,T)=>{mainG(Q,-.13,.74,-.3);Q.ogy=-.2;mainD(Q,.28,.6,-.08)}
function choisitBut(n){
 const v=n.vie;if(n.lieu?.pris===n)n.lieu.pris=null
 if(v.etapes){n.etape=(n.etape+1)%n.path.length;n.but={p:[...n.path[n.etape],n.h],faire:auHasard(['etire','repos','cherche','essuie']),dure:entre2(2.5,5)};return}
 for(let k=0;lieux&&k<v.tour.length;k++){const [ou,faire,dure]=v.tour[n.etape++%v.tour.length],L=libreA(lieux[ou],n).filter(p=>hypot(p[0]-n.x,p[1]-n.z)>.8&&!(faire==='entrer'&&(roomNow||lens.night>.9))&&!(faire==='sasseoir'&&sieges.pris(p,n)));if(!L.length)continue
  const p=auHasard(L.sort((x,y)=>hypot(x[0]-n.x,x[1]-n.z)-hypot(y[0]-n.x,y[1]-n.z)).slice(0,3));p.pris=n;n.lieu=p;n.but={p,faire,dure:dure*entre2(.75,1.3),chez:p[3]};return}
 n.but={p:[n.x,n.z,n.h],faire:'repos',dure:3}
}
function flane(n,d){
 const v=n.vie,[speed]=v.pas
 if(!n.but&&(n.phaseBut==='assis'||n.phaseBut==='leve'||n.glisse)){n.phaseBut=null;n.glisse=null;n.assis=false}
 if(n.phaseBut==='assis'){
  n.fin-=d;tourneVers(n,n.but.p[2],d);if(n.fin>0){n.action=n.fin%9<4?'assisMains':'repos';return}
  const q=n.but.p[4];if(placeLibre(q[0],q[1],n.r,n)){n.glisse={x0:n.x,z0:n.z,x1:q[0],z1:q[1],t:0,debout:true};n.phaseBut='leve'}else n.fin=1.2;return}
 if(n.glisse){const g=n.glisse,u=min(1,g.t+d/.75),k=ease(u),X=mix(g.x0,g.x1,k),Z=mix(g.z0,g.z1,k);if(g.debout&&u<.2&&!placeLibre(g.x1,g.z1,n.r,n)){g.t=0;return}
  if((g.attend||0)<4&&folk.some(q=>q!==n&&!q.absent&&!q.dedans&&hypot(q.x-X,q.z-Z)<q.r+n.r-EPS&&hypot(q.x-X,q.z-Z)<hypot(q.x-n.x,q.z-n.z))){g.attend=(g.attend||0)+d;n.reel=0;return}
  g.t=u;n.x=X;n.z=Z;n.assis=g.debout?g.t<.45:g.t>.35;n.siege=n.but.p[5];n.reel=n.assis?0:.5;tourneVers(n,n.but.p[2],d,7);if(g.t>=1){n.glisse=null;if(g.debout){n.assis=false;n.phaseBut=null;n.but=null}else{n.phaseBut='assis';n.fin=n.but.dure}}return}
 if(!n.but||n.bute>1.7){n.bute=0;choisitBut(n);n.phaseBut='route';n.cible=null}
 const {p,faire,dure}=n.but,sit=faire==='sasseoir'
 if(n.phaseBut==='route'){n.action='marche';const [x,z]=sit?p[4]:p;if(marche(n,x,z,speed,d,.16)){n.phaseBut='place';n.fin=dure;n.T0=n.T;n.reel=0
   if(sit&&sieges.pris(p,n)){n.but=null;n.cible=null;return}
   if(sit){n.glisse={x0:n.x,z0:n.z,x1:p[0],z1:p[1],t:0};return}
   if(faire==='entrer'){entreAuberge(n);return}
   const m=n.but.chez&&folk.find(q=>q.id===n.but.chez);if(m&&!m.cause&&!n.cause&&!speech&&(n.cd.cause||0)<=t&&hypot(m.x-n.x,m.z-n.z)<3.3){bavardage(n,m);n.cd.cause=t+24}}
  return}
 n.reel=0;tourneVers(n,p[2],d);n.action=faire;n.fin-=d;if(n.fin<=0){n.but=null;n.cible=null}
}
const auSeuil=n=>typeof portes==='object'&&portes.some(p=>{const o=devant(p.phi,p.u,-1.4);return hypot(o.x-n.x,o.z-n.z)<2.3})
function entreAuberge(n){n.sortie=n.but.dure;n.dedans={t:0,x:n.x,z:n.z};n.phaseBut='dedans'}
function auberge(n,d){
 const e=n.dedans,q=devant(.84,5.9*.22,.62);e.t+=d
 if(!e.retour){const k=ease(clamp(e.t/1.5));n.action='marche';n.reel=k<1?1.1:0;tourneVers(n,.84+PI,d,7);n.x=mix(e.x,q.x,k);n.z=mix(e.z,q.z,k);n.voile=1-clamp((k-.55)/.4);if(k>=1){n.absent=true;n.sortie-=d;if(n.sortie<=0&&!roomNow){const s=devant(.84,5.9*.22,-1.25);if(placeLibre(s.x,s.z,n.r,n)&&!disques.some(o=>hypot(o[0]-q.x,o[1]-q.z)<1.6)){e.retour=true;e.t=0;e.x=q.x;e.z=q.z;e.X=s.x;e.Z=s.z;n.absent=false;n.h=.84}else n.sortie=1}}return}
 if(e.recule||chevauche(mix(e.x,e.X,ease(clamp(e.t/1.5))),mix(e.z,e.Z,ease(clamp(e.t/1.5))),n.r+.05,disques)){
  e.recule=true;e.t-=2.4*d;if(e.t>0){const g=ease(clamp((e.t+d)/1.5));n.x=mix(e.x,e.X,g);n.z=mix(e.z,e.Z,g);n.voile=clamp(g*3);n.action='marche';n.reel=1.1;return}
  e.recule=e.retour=false;e.t=1.5;n.x=q.x;n.z=q.z;n.voile=0;n.absent=true;n.sortie=2.5;return
 }
 const k=ease(clamp(e.t/1.5)),x=mix(e.x,e.X,k),z=mix(e.z,e.Z,k);n.voile=clamp(k*3);if(k>.3&&(chevauche(x,z,n.r,disques)||folk.some(o=>o!==n&&!o.absent&&hypot(o.x-x,o.z-z)<o.r+n.r))){e.t-=d;n.reel=0;return}
 n.action='marche';n.reel=1.1;tourneVers(n,.84,d,7);n.x=x;n.z=z;if(k>=1){n.dedans=null;n.voile=1;n.but=null;n.phaseBut=null}
}
const loup={qui:'milo',pause:2,avance:0,manche:0,rire:0}
function joueAuLoup(n,d){
 const m=folk.find(q=>q.id===n.vie.jeu);if(!m)return
 if(m.absent||m.jour&&m.jour.etat!=='poste'){n.reel=0;n.vx=n.vz=0;n.but=null;n.action=(n.T%9)<5?'cloche':'danse';return}
 if(n.id==='milo'){
  if(loup.pause>0){loup.pause-=d;if(loup.pause<=0)loup.avance=entre2(1.7,2.6)}else if(loup.avance>0)loup.avance-=d
  else{loup.manche+=d;const pris=hypot(n.x-m.x,n.z-m.z)<n.r+m.r+.3
   if(pris||loup.manche>17){loup.pause=entre2(3.2,6.4);loup.manche=0;if(pris){loup.rire=t+1.7;loup.qui=loup.qui==='milo'?'lison':'milo';dire(rand()<.5?n:m,auHasard(['Touché !','Attrapé !','Je t\u2019ai eu !','C\u2019est toi le loup !']),1.6)}else dire(loup.qui==='milo'?n:m,auHasard(['Trop rapide !','Pouce !','J\u2019en peux plus !']),1.6)}}}
 const [v]=n.vie.pas
 if(loup.pause>0){n.reel=0;n.vx=n.vz=0;n.but=null;tourneVers(n,atan2(n.x-m.x,n.z-m.z),d,6);const u=(loup.pause+n.graine)%6;n.action=t<loup.rire?'rire':u<2.4?'souffleEnfant':u<4?'cloche':'danse';return}
 if(loup.qui===n.id){if(loup.avance>0){n.reel=0;n.vx=n.vz=0;n.action='compte';return}n.action='marche';marche(n,m.x,m.z,v*1.09,d,.02);return}
 n.action='marche';n.fuit=(n.fuit||0)-d;if(!n.but||n.fuit<=0||hypot(n.but[0]-n.x,n.but[1]-n.z)<.7||n.bute>.5){n.bute=0;n.fuit=entre2(1.6,3);let best=-1e9;for(let k=0;k<10;k++){const q=rand()*tau,r=entre2(4,11),x=r*sin(q),z=square.z+r*cos(q);if(!plan.libre[caseDe(x,z)])continue;const s=hypot(x-m.x,z-m.z)-.55*hypot(x-n.x,z-n.z)-3*max(0,cos(angleDiff(atan2(n.x-x,n.z-z),atan2(n.x-m.x,n.z-m.z))));if(s>best){best=s;n.but=[x,z]}}if(!n.but)n.but=[n.x,n.z]}
 marche(n,n.but[0],n.but[1],v,d,.1)
}
metiers.compte=(Q,n,T)=>{mainG(Q,-.1,1.24,-.27);mainD(Q,.1,1.24,-.27);coudes(Q,1,-.3,.1);Q.trx=-.12;Q.clin=1;Q.bouche=.2+.3*abs(sin(T*5));Q.brz=.05*sin(T*3)}
let planEnCours=null
const dressePlan=(d=0)=>{if(plan.libre||!builtTown)return false;planEnCours??=dresseur();if(d){const de=performance.now();while(!plan.libre){if(planEnCours.next().done)break;if(performance.now()-de>d)return true}}else while(!planEnCours.next().done);planEnCours=null;lieux=repere();disques=disquesJoueur();for(const n of folk)if(n.vie.assis&&n.x>-60)sieges.installe(n);return false}
function liveFolk(d){
 if(!plan.libre){if(!builtTown)return;dressePlan()}
 if(dernierJoueur&&d>0){const k=min(1,d*12);joueurV[0]=mix(joueurV[0],clamp((here.x-dernierJoueur[0])/d,-12,12),k);joueurV[1]=mix(joueurV[1],clamp((here.z-dernierJoueur[1])/d,-12,12),k)}dernierJoueur=[here.x,here.z];allant14=hypot(...joueurV)
 disques=roomNow?[]:disquesJoueur();silence=max(0,silence-d);if(!roomNow)converse(d);const vie7=typeof journees==='object'&&journees.on;if(vie7){minute7(d);attente7(d);approche7(d)}
 for(const n of folk){
  n.close=n.absent?99:hypot(here.x-n.x,here.z-n.z);if((n.x<-60)!==!!roomNow)continue
  n.T+=d;n.wave=max(0,n.wave-d);n.sursaut=max(0,(n.sursaut||0)-d*1.4);n.ecart=max(0,(n.ecart||0)-d);n.volte=max(0,(n.volte||0)-d);n.adieu=max(0,(n.adieu||0)-d);n.bavard=max(0,(n.bavard||0)-d)
  reagit(n,d);const ecouteJoueur=speech&&speech.who?.startsWith(n.name);n.auJoueur=ecouteJoueur?(n.auJoueur||0)+d:0
  if(vie7&&!ecouteJoueur&&!n.cause&&vieDuJour(n,d))continue
  if(n.dedans){auberge(n,d);continue}
  if(ecouteJoueur||n.volte>1.2&&!n.fixe&&!n.assis){n.vx=n.vz=0;n.reel=0;if(!n.assis&&!(n.fixe&&n.haut)&&n.id!=='garin')tourneVers(n,atan2(n.x-here.x,n.z-here.z),d,4.5);if(ecouteJoueur)continue}
  else if(n.cause){const m=n.cause.a===n?n.cause.b:n.cause.a;n.vx=n.vz=0;n.reel=0;if(!n.assis){const h=atan2(n.x-m.x,n.z-m.z);tourneVers(n,n.fixe?n.turn+clamp(angleDiff(h,n.turn),-.55,.55):h,d,4)}continue}
  else if(n.vie.forge)forgeron(n,d)
  else if(n.vie.jeu)joueAuLoup(n,d)
  else if(n.vie.tour||n.vie.etapes){
   flane(n,d)
   if(n.phaseBut==='route'&&(n.cd.cause||0)<=t&&n.graine&&!auSeuil(n))for(const q of folk)if(q!==n&&q.vie.tour&&q.phaseBut==='route'&&!q.cause&&!q.dedans&&(q.cd.cause||0)<=t&&hypot(q.x-n.x,q.z-n.z)<1.5&&hypot(q.x-n.x,q.z-n.z)>.75){n.cd.cause=q.cd.cause=t+30;if(rand()<.7)bavardage(n,q);break}
  }else{n.fin-=d;if(n.fin<=0)changeAction(n);if(!n.assis)tourneVers(n,n.turn,d,3)}
 }
}
const neutre=poseNeutre()
const allures14=[],allure14=s=>{const k=clamp(Math.round(s*240),0,60);let L=allures14[k];if(!L){L=allures14[k]=new Float32Array(cles.length);for(let i=0;i<cles.length;i++)L[i]=k>59?1:1-Math.exp(-(k/240)*(vif[cles[i]]||9))}return L}
function poser(n,d,vite=allure14(d)){
 const Q=n.Q,P=n.P,v=n.vie;Object.assign(Q,neutre);const T0=n.T-(n.T0||0),k=n.action
 const parlant=n.auJoueur>0?n.auJoueur<4.2:n.cause?.tour===n&&!n.cause.fin,ecoutant=n.auJoueur>0||n.cause
 if(n.assis){Q.assis=1;Q.py=n.siege+.092-gabarit.hanche}
 const move=n.reel>.12,sitting=n.assis
 if(parlant){parle(Q,n,n.size<1?1.4:1)}
 else if(n.cause?.fin&&n.cause.rire)rit(Q,n)
 else if(ecoutant)ecoute(Q,n)
 else if(k==='rire')rit(Q,n,1)
 else if(move){if(v.lit)metiers.lit(Q,n,n.T);else if(v.tenue==='berce')tenues.berce(Q);else{coudes(Q,.4,-.3,1);if(n.size<1){mainG(Q,-.27,.7,-.12);mainD(Q,.27,.7,-.12);Q.urx=-.16;Q.bouche=.35}else Q.urx=-.05}}
 else if(metiers[k]&&k!=='marche')metiers[k](Q,n,T0);else repos(Q,n)
 if(parlant||ecoutant){const m=n.prises??=(L=>[['etoffe','heaume','cruche'].some(q=>L.includes(q)),['couteau','plume','chiffon','pomme'].some(q=>L.includes(q))])([].concat(n.spec.held));if(m[0])Q.tientG=0;if(m[1])Q.tientD=0;if(v.tenue==='berce')garde17(Q)}
 if(n.spec.held?.includes?.('balai')&&!['balaie'].includes(k)||k==='balaie'&&(parlant||ecoutant)){Q.odx=0;Q.odz=0;mainD(Q,.27,.79,-.16)}
 if(sitting){Q.assis=1;Q.py=n.siege+.092-gabarit.hanche;if(n.pieds){Q.pgy+=n.pieds;Q.pdy+=n.pieds}}
 let cible=null,force=0;if(n.auJoueur>0){cible=versLui(n);force=1}else if(n.cause){const m=n.cause.a===n?n.cause.b:n.cause.a;cible=angleDiff(atan2(n.x-m.x,n.z-m.z),n.h);force=.95}else if(n.attention>.05){cible=versLui(n);force=n.attention*(['martele','somnole'].includes(k)?.25:move?.75:.85)}
 if(cible!==null&&force>.02){const back=abs(cible)>2.2&&n.volte<=0?0:1,h=clamp(cible,-1.12,1.12);Q.try=mix(Q.try,h*.82*back,force);Q.ury+=clamp(cible*.3,-.34,.34)*force*back*(k==='martele'?0:1);Q.gx=mix(Q.gx,clamp(cible-h*.82,-1,1),force);const up=n.auJoueur>0||!n.cause?atan2((a.ride?2.35:1.66)-(1.36*n.size+(n.haut||0)),max(.8,n.close)):0;Q.trx=mix(Q.trx,clamp(up,-.3,.5),force*.8);Q.gy=mix(Q.gy,.4,force*.4)}
 if(n.wave>0){const s=ease(clamp(min(n.wave*3.2,(1.9-n.wave)*5)));(saluts[sitting&&v.salut==='reverence'?'main':v.salut]||saluts.main)(Q,n,s)}else if(n.adieu>.25&&!n.fixe)saluts.tete(Q,n,.8)
 if(n.sursaut>0)sursaute(Q,n,ease(n.sursaut*1.6));if(n.ecart>.4&&!n.sursaut){Q.urz+=.1*sin((n.ecart-.4)*5);Q.sourcil=max(Q.sourcil,.7)}
 if(n.bavard>0&&!parlant)Q.bouche=max(Q.bouche,.25+.4*abs(sin(t*9.3+n.graine)))
 n.clinA-=d;if(n.clinA<0)Q.clin=1;if(n.clinA<-.11)n.clinA=1.6+rand()*3.6
 if(n.port)for(const k in n.port)k==='clin'?Q.clin=max(Q.clin,n.port.clin):Q[k]+=n.port[k]
 for(let i=0;i<cles.length;i++){const q=cles[i];P[q]+=(Q[q]-P[q])*vite[i]}
 if(k==='martele'&&!parlant&&!ecoutant&&T0>.35)for(const q of ['mdx','mdy','mdz','odx','ody'])P[q]=mix(P[q],Q[q],.82);if(k==='jongle')P.saut=Q.saut
 n.pace=mix(n.pace,move?1:0,1-Math.exp(-d*9));const [,foulee,roulis]=v.pas||[1,.34,1],s=n.size,V=n.reel||0;if(move)n.phase+=V/s*d/(2*foulee)*tau;if(n.pace>.02){P.brz+=.02*roulis*sin(n.phase)*n.pace*.6}
 charpente(P,n.os,{phase:n.phase,pas:n.pace,foulee,haut:s<1?.11:.07});if(n.u.uVif19)minois19.vivre(n.u,P)
}
function degage29(x,z,demi=.45,haut=1.95){
 if(sheet||speech||pastime||!roam.active)return 1
 const c=camera.position,dx=a.x-c.x,dz=a.z-c.z,D=hypot(dx,dz);if(D<1.2)return 1
 const p=((x-c.x)*dx+(z-c.z)*dz)/D;if(p<0||p>D-.45||c.y+(a.floor+.55-c.y)*p/D>a.floor+haut)return 1
 return max(clamp((abs((x-c.x)*dz-(z-c.z)*dx)/D-demi*.7-.42*p/D)/.40),clamp((p-D+.85)/.40))
}
let apres=0,parite=0
function dessineFolk(){
 const d=clamp(t-apres,0,.1);apres=t;parite++;oeil14.lire();const cx=toTown(camera.position.x,camera.position.z)
 for(const n of folk){
  let but;const seul=(n.x<-60)===!!roomNow,cam=hypot(cx.x-n.x,cx.z-n.z)-.25*n.size,cache=sheet&&n.close<5.5&&!n.keeps&&!n.haut?0:1;but=!seul||n.absent?0:min(clamp((36-n.close)/5),pastime?.kind==='cuisine'?+(cam>1.8||n.action==='commis13'||n.action==='goute13'):+!(n.pres29=cam<(n.pres29?1.62:1.36)),cache,n.hors11?0:n.voile??1);const f=n.u.uFondu,w29=seul&&but>.01&&n.close<9&&toWorld(n.x,n.z);if(w29){n.gene29=degage29(w29.x,w29.z,.42*n.size,(n.haut||0)+1.95*n.size)<(n.gene29?.62:.34);if(n.gene29)but=0}else n.gene29=false
  f.value=!seul||n.close>60?0:f.value+(but-f.value)*(1-Math.exp(-max(d,.016)*9));if(n.avant!==seul){n.avant=seul;f.value=but}
  const on=n.g.visible=f.value>.015;if(!on)continue
  n.m.castShadow=n.close<14&&!R.software&&f.value>.4
  {const w=toWorld(n.x,n.z),vu=oeil14.voit(w.x,(n.haut||0)+ground(n.x,n.z)+.9,w.z,1.25);n.dort14=(n.dort14||0)+d;if(n.sauf===undefined||n.dort14+.003>=oeil14.repos(cam,vu)*(vu&&n.vu14?1:vu?0:1)){const s=n.dort14;n.dort14=0;poser(n,min(s,.1),allure14(n.sauf===undefined||!n.vu14&&vu?.25:s));n.sauf=parite}n.vu14=vu}
  n.g.position.set(n.x,ground(n.x,n.z)+(n.haut||0)+(n.couche?n.couche.y:0),n.z);n.g.rotation.set(n.couche?PI/2:0,n.h,0,'YXZ');if(n.m.parent!==n.g){n.g.add(n.m);n.m.receiveShadow=false}
 }
 bullesA(d)
}
function replique(n){
 const q=dits[n.id];if(!q)return auHasard(n.lines);const h=lens.night>.6?'nuit':lens.dusk>.62?'soir':realHour()<10&&mood==='auto'||mood==='matin'?'matin':'',select=[];if(a.ride&&q.cheval)select.push(q.cheval,q.cheval);if(q[h])select.push(q[h]);if(q.gagne&&purse.wins>(n.vuGagner||0)){n.vuGagner=purse.wins;return n.dernier=q.gagne}if(n.rencontre&&q.revoir)select.push(q.revoir)
 n.rencontre=true;n.sac=n.sac?.length?n.sac:[...q.l].sort(()=>rand()-.5);let s=select.length&&rand()<.4?auHasard(select):n.sac.pop();if(s===n.dernier)s=n.sac.pop()||auHasard(q.l);return n.dernier=s
}
{const avant=talk;talk=n=>{n.lines=[replique(n)];n.said=0;if(n.cause)finit(n.cause);avant(n)}}
//@@ regard.js
'use strict'
function portee(h,p,want,tx,ty,tz,n=20,e=0){
 const u=cos(p),v=sin(p),sx=sin(h)*u,sz=cos(h)*u;let pris=false
 for(let i=1;i<=n;i++){const r=want*i/n,q=toTown(tx+sx*r,tz+sz*r);if(clearView(q.x,q.z,ty+r*v,r>.7?e:0)){pris=false;continue}
  if(i===1){const o=toTown(tx,tz);pris=!clearView(o.x,o.z,ty)}if(pris&&r<1.7)continue;return pris?.8:max(.8,want*(i-1)/n-.12)}
 return want
}
const voulu=()=>max(zoom,2.56/(.87*max(.25,camera.aspect))*zoom/7.06)*(1+.17*high+.3*clamp((.85-camera.aspect)/.4,0,1))
let versant=0,serre=0
let degagee=null
function faceLibre(facing,recul=5.1){
 const r=roomNow,L=typeof nidMeshes==='object'?nidMeshes:[];if(!r||!L.length)return facing
 const P=toTown(a.x,a.z),v=V(),boites=[];for(const g of L){const o=g.userData.nid,G=o&&nidGoods[o.k];if(!G||['tapis','plafond','mur'].includes(G.kind))continue
  const B=g.userData.boite??=(()=>{const B=new T.Box3(),b=new T.Box3();g.traverse(m=>{if(!m.isMesh||!m.geometry)return;m.geometry.boundingBox||m.geometry.computeBoundingBox();b.copy(m.geometry.boundingBox);if(m!==g){m.updateMatrix();if(m.parent===g)b.applyMatrix4(m.matrix)}B.union(b)});return B})();if(!B.isEmpty())boites.push([g.position,cos(o.h),sin(o.h),B])}
 const barre=(x,y,z)=>boites.some(([p,c,s,B])=>{const X=x-p.x,Z=z-p.z;return B.containsPoint(v.set(X*c-Z*s,y-p.y,X*s+Z*c))}),note=f=>{
  const h=f+PI+.3,sx=sin(h),sz=cos(h);let n=0;for(const [cote,y] of [[0,1.95],[0,1.25],[-.45,1.15],[.45,1.15],[0,.45]])for(let R=.5;R<=recul;R+=.14){const k=1-R/recul;if(barre(P.x+sx*R+sz*cote*k,mix(y,1.75,R/recul),P.z+sz*R-sx*cote*k)){n+=y>1?1.4:1;break}}
  const X=P.x+sx*recul,Z=P.z+sz*recul,hors=max(0,abs(X-r.x)-r.w/2,abs(Z-r.z)-r.d/2);return n+min(.9,hors*.3)}
 let best=facing,mieux=note(facing);for(let i=1;i<24&&mieux>.95;i++){const f=facing+(i%2?1:-1)*Math.ceil(i/2)*PI/12,n=note(f)+.02*i;if(n<mieux-.01){mieux=n;best=f}}
 return best
}
function faceOuverte(facing,recul=5.1){
 let best=facing,mieux=0;for(let i=0;i<24;i++){const f=facing+(i%2?1:-1)*Math.ceil(i/2)*PI/12,l=portee(gateAngle+f+PI+.3,.1,recul,a.x,a.floor+1.217,a.z,24,.2);if(l>=recul-.01)return f;if(l>mieux+.25){mieux=l;best=f}}
 return best
}
function vuePiece(){const r=roomNow;if(!sheet||!r||sheet.fixe===r.k)return;sheet.fixe=r.k;sheet.turn=a.h;Object.assign(sheet,{yaw,zoom,pitch})}
function longeMur(d){
 if(roomNow||sheet||speech||pastime||veiled){versant=serre=0;degagee=null;return}
 const want=voulu(),need=min(want,3.6),ty=a.floor+1.217+.62*high,[X,Z]=cadre(a.x,a.z),free=portee(yaw,pitch,want,X,ty,Z,16,.3)
 if(free>=need){versant=0;serre=max(0,serre-d*4);degagee=yaw;return}
 if(degagee!==null&&fingers.size){const D=angleDiff(yaw,degagee),s9=Math.sign(D)*.03,P9=typeof regards17==='object'?regards17.libre:null,ok=u=>{const h=degagee+D*u;return portee(h,pitch,need,X,ty,Z,14,.3)>=need-.01&&(!P9||P9(h+s9,pitch,want,X,ty,Z)>=need-.01)};if(ok(0)){let u=0,v=1;for(let i=0;i<7;i++){const m=(u+v)/2;if(ok(m))u=m;else v=m}yaw=degagee+=D*u;return}}
 serre=min(1,serre+d*5)
 const cote=s=>{for(let k=1;k<=13;k++)if(portee(yaw+s*k*.2,pitch,need,X,ty,Z,10,.3)>=need-.01)return k*.2;return 0}
 let best=null;if(versant){const k=cote(versant)||0;if(k)best=[versant,k]}if(!best){const p=cote(1),q=cote(-1);if(p||q)best=p&&(!q||p<=q)?[1,p]:[-1,q]}
 if(!best){
  for(let p=pitch+.12;p<1.27;p+=.12)for(const k of [0,.4,-.4,.8,-.8,1.2,-1.2,1.7,-1.7,2.3,-2.3,PI])if(portee(yaw+k,p,2.7,X,ty,Z,9,.1)>=2.69){pitch=min(p,pitch+d*2.6);yaw+=Math.sign(k)*min(abs(k),d*4.2);return}
  return}
 versant=best[0];yaw+=best[0]*min(best[1],d*(fingers.size?3.2:4.2)*clamp(.3+(need-free)/1.6,0,1.2))
}
let efface9=false
const tropPres=()=>{if(typeof cabine19==='object'&&cabine19.cache?.())return true;const C=camera.position,D=hypot(C.x-a.x,C.y-a.floor-1.78-.62*high,C.z-a.z);return efface9=!sheet&&!pastime&&(speech?D<(efface9?1.75:1.6):!roomNow&&D<(efface9?1.36:1.2))}
function surPente(tx,ty,tz,cx,cy,cz,range){
 if(hypot(cx,cz)>21&&hypot(tx,tz)>21)return cy
 for(let i=1;i<=12;i++){const u=i/12,g=level(mix(tx,cx,u),mix(tz,cz,u));if(g>0&&g>a.floor-.5)cy=max(cy,ty+min((g+.28-ty)/u,range*1.27))}
 return cy
}
function lointain(){
 const c=toTown(camera.position.x,camera.position.z),inArena=hypot(c.x,c.z)<20.6||hypot(here.x,here.z)<20,baie=!inArena&&c.z>19.4&&c.z<47&&abs(here.x)<4.2
 const bord=R=>{let m=PI;for(const f of [-1.7,1.7]){const dx=f-c.x,dz=19.2-c.z,A=dx*dx+dz*dz,B=c.x*dx+c.z*dz,C=c.x*c.x+c.z*c.z-R*R,k=(-B+sqrt(max(0,B*B-A*C)))/A;m=min(m,abs(atan2(c.x+k*dx,c.z+k*dz)))}return m},pres=baie?bord(21)-.2:9,loin=baie?bord(46)-.34:9
 backdrop.position.set(0,0,0);vista.visible=true;vista.position.set(a.x,0,a.z);if(skyDome)skyDome.position.set(a.x,0,a.z)
 for(const g of backdrop.children){if(g===vista||g===skyDome)continue
  const off=abs(angleDiff(g.userData.sector===undefined?atan2(g.position.x,g.position.z):g.rotation.y,gateAngle));g.visible=off>(g.userData.sector===undefined?.95:.62)&&(inArena||off>loin)}
 for(const p of walls){const off=abs(angleDiff(p.rotation.y,gateAngle));p.visible=inArena||off<.2||here.z<47&&off<.42||off>pres}
 for(const q of supporters)q.g.visible=q.wall.visible
 if(!inArena&&here.z>30)voileArene(here.z<43||gate>0,c);else voileArene(true,null,true)
}
const boites=[]
function morcele(o,clef){
 const g=o.geometry,P=g.attributes.position,I=g.index.array,lots=new Map(),v=V()
 for(let i=0;i<I.length;i+=3){let x=0,z=0;for(let k=0;k<3;k++){x+=P.getX(I[i+k])/3;z+=P.getZ(I[i+k])/3}const k=clef(x,z);if(!lots.has(k))lots.set(k,[]);lots.get(k).push(I[i],I[i+1],I[i+2])}
 if(lots.size<2)return
 for(const L of lots.values()){
  const q=new T.BufferGeometry(),B=new T.Box3();for(const n in g.attributes)q.setAttribute(n,g.attributes[n]);q.setIndex(new T.BufferAttribute(new I.constructor(L),1));for(const i of L)B.expandByPoint(v.fromBufferAttribute(P,i));q.boundingBox=B;q.boundingSphere=B.getBoundingSphere(new T.Sphere())
  const m=new T.Mesh(q,o.material);m.castShadow=o.castShadow;m.receiveShadow=o.receiveShadow;m.renderOrder=o.renderOrder;m.layers.mask=o.layers.mask;Object.assign(m.userData,o.userData);m.position.copy(o.position);m.quaternion.copy(o.quaternion);m.scale.copy(o.scale);o.parent.add(m)
 }
 for(const c of [...o.children]){Object.assign(c.userData,{q:o.userData.q});o.parent.add(c)}
 o.parent.remove(o)
}
function moities(){
 if(!R.software){
  if(!tas14.on||typeof R.renderBufferDirect!=='function')for(const o of [...town.children]){const g=o.isMesh&&!o.isInstancedMesh&&o.geometry.index&&o.geometry;if(!g||g.index.count<18000||o.material!==stoneWork||!['arene','rue','coeur'].includes(o.userData.q))continue;g.computeBoundingBox();const B=g.boundingBox,L=max(B.max.x-B.min.x,B.max.z-B.min.z);if(L>21){morcele(o,(x,z)=>floor(x/17+.5)+','+floor(z/17+.5))}}
  for(const o of [...vista.children])if(o.isMesh&&!o.isInstancedMesh&&o.geometry.index?.count>9000)morcele(o,(x,z)=>floor((atan2(x,z)/tau+1)%1*8))
 }
 const M=new T.Matrix4(),N=new T.Matrix4()
 for(const o of town.children){
  const q=o.userData.q;if(!q||!(o.isMesh||o.isGroup)||o.isInstancedMesh)continue
  const B=new T.Box3();N.identity();const suis=(m,P)=>{m.updateMatrix();const W=new T.Matrix4().multiplyMatrices(P,m.matrix);if(m.isMesh&&m.geometry){m.geometry.boundingBox||m.geometry.computeBoundingBox();B.union(M2.copy(m.geometry.boundingBox).applyMatrix4(W))}for(const c of m.children)suis(c,W)},M2=new T.Box3();suis(o,N);if(B.isEmpty())continue
  const z=(B.min.z+B.max.z)/2;if(q==='est'||q==='ouest')o.userData.part=z>square.z?'nord':'sud';else if(q==='quai'&&B.max.x<29.5)o.userData.part='front'
  if(o.isMesh&&hypot(B.max.x-B.min.x,B.max.z-B.min.z)>4)boites.push([o,B])
 }
}
function enVue(k,x,z){
 if(['passage','cour','portail','parvis','rue'].includes(k))return sight.porte+(k==='rue'?'':' sente')+(z>45.5?' front':'')+(z>40.6?' sud mer allee lices':'')
 if(k==='quai')return (z>60&&z<75.5?sight.tout+' front quai':sight.quai+(x>33&&abs(z-76)<1.6?' sud':''))+' hauts'
 if(k==='ponton'||k==='bout')return sight.ponton+' hauts'
 if(k==='descente')return sight.tout+' front quai hauts'+(x<19.6?' rue':'')
 if(k==='allee'||k==='lices')return sight.tout+' faubourg bourg'+(x<-26?' arene':'')+(x>-22?' rue front':'')
 if(k!=='place'&&sight[k])return sight[k]+(/est/.test(sight[k])?' nord sud front':'')
 return sight.tout+' arene rue front'+(x>7?' quai':'')+(x<-6?' faubourg':'')
}
const cadreVu=new T.Frustum(),cadreM=new T.Matrix4(),ombreB=new T.Box3(),ombreV=new T.Vector3(),ecartes=[]
world.onBeforeRender=(r,s,c)=>{
 if(c!==camera||!roam.active||roomNow||!town.visible)return
 cadreVu.setFromProjectionMatrix(cadreM.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).multiply(town.matrixWorld))
 const bas=18-8*lens.dusk*(1-lens.night),px=(9+3*lens.dusk)/bas,pz=10/bas
 for(const [o,B] of boites)if(o.visible&&o.layers.isEnabled(0)&&!cadreVu.intersectsBox(ombreB.set(B.min,ombreV.set(B.max.x+(B.max.y+1)*px,B.max.y,B.max.z+(B.max.y+1)*pz)))){o.layers.disable(0);ecartes.push(o)}
}
world.onAfterRender=()=>{for(const o of ecartes)o.layers.enable(0);ecartes.length=0}
function tribuneA(){if(!gradins)return;const d=clamp(t-tribuneT,0,.1);tribuneT=t;tribune.value=clamp(tribune.value+(here.x<-9&&!roomNow?d:-d)*1.3);gradins.visible=tribune.value>.02}
const tribune={value:0};let gradins=null,tribuneT=0
for(const [k,x,z] of [['passage',0,24],['cour',0,27],['portail',0,30],['parvis',0,33],['rue',0,44],['place',0,67],['descente',20,67],['allee',-24,67],['lices',-40,67],['bout',49,76]])sight[k]=enVue(k,x,z)
let coulisse=null
const voile=(o,on)=>{if(!!o.userData.voile===!on)return;o.userData.voile=!on;o.traverse(m=>{if(on)m.layers.enable(0);else m.layers.disable(0)})}
function voileArene(on,c,tout){
 if(tout&&!coulisse)return
 coulisse??=[...land.children.filter(o=>o!==town&&o!==backdrop&&!(typeof pays==='object'&&o===pays)&&!walls.includes(o)),...world.children.filter(o=>o.isGroup&&o!==land&&hypot(o.position.x,o.position.z)<19&&!o.userData.vivant&&!supporters.some(q=>q.g===o))]
 for(const o of coulisse){const p=toTown(o.position.x,o.position.z),k=c?(19.2-c.z)/min(-.1,p.z-c.z):0;voile(o,on&&(tout||hypot(p.x,p.z)<1||abs(c.x+(p.x-c.x)*k)<2.1))}
 if(on&&tout)coulisse=null
}
function lointainArene(){voileArene(true,null,true);vista.position.set(0,0,0);if(skyDome)skyDome.position.set(0,0,0)}
let portLoin=0
listeners.push(name=>{if(name!=='draw')return;const salle=!!roomNow&&!roomNow.dehors&&roam.active;if(salle===!!portLoin)return;if(salle){portLoin=camera.far;camera.far=46}else{camera.far=portLoin;portLoin=0}camera.updateProjectionMatrix()})
//@@ bocage.js
'use strict'
const bocage={index:[["chene0",150,246,0.00017093,0],["chene0m",69,96,0.00017266,2238],["chene1",150,246,0.00017354,3216],["chene1m",69,96,0.00017312,5454],["chene2",150,246,0.0001727,6432],["chene2m",69,96,0.00017329,8670],["sapin0",110,200,0.00016367,9648],["sapin0m",52,84,0.00016116,11348],["bouleau0",138,226,0.00018571,12120],["bouleau0m",63,88,0.00018637,14178],["buisson0",55,70,2.839e-05,15072],["sapin1",110,200,0.0002082,15832],["sapin1m",52,84,0.00020471,17532],["bouleau1",138,226,0.00018719,18304],["bouleau1m",63,88,0.00018811,20362],["buisson1",36,60,2.71e-05,21256],["chene_l",16,23,0.000175,21796],["sapin_l",11,9,0.000175,22026],["bouleau_l",16,23,0.00018813,22164],["rocher0",32,60,3.26e-05,22394],["falaise0",77,150,0.00017672,22894],["rocher1",32,60,3.019e-05,24114],["falaise1",77,150,0.00018636,24614],["rocher2",32,60,2.976e-05,25834],["falaise2",77,150,0.00017986,26334],["fougere",56,84,3.188e-05,27554],["roseaux",117,168,4.945e-05,28366],["panneau",96,176,7.031e-05,30040],["palissade",144,260,6.864e-05,31528]],
 data:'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Qz5EQz4/RD9FRD9ARUBGRUBBRkFHRkE8RzxCR0JDSENJSENESURKSURFSkVLSkVGS0ZMS0ZHTEdNTEdCTUJITU49PE4+PU4/Pk5AP05BQE48QU9ISU9JSk9KS09LTE9MTU9NSFBRVlFXVlFSV1JYV1JTWFNZWFNUWVRaWVRVWlVbWlVQW1BWW1ZXXFddXFdYXVheXVhZXllfXllaX1pgX1pbYFthYFtWYVZcYWJRUGJSUWJTUmJUU2JVVGJQVWNcXWNdXmNeX2NfYGNgYWNhXGRlamVramVma2Zsa2ZnbGdtbGdobWhubWhpbmlvbmlkb2Rqb2prcGtxcGtscWxycWxtcm1zcm1uc250c25vdG91dG9qdWpwdXZlZHZmZXZnZnZoZ3ZpaHZkaXdwcXdxcndyc3dzdHd0dXd1cIh5hoyJhYh7eYGHjXqDf4KLgHh5ent8fX5/gIGCg4SFhoeIiYqLjI2Oj3h/fnt6eYF9fICDgn6Lio2CgYyPjoqFhIeOjYaJiIR5eHyIh4p4foyOiYF8h3p9g4KPi3h6f3t9eoGDfYB/g36Ai42PgoyLj4qMhYeJjoaFiYSGeXx7iIqEeA=='}
//@@ ciel.js
'use strict'
const ciel={
 vent:{x:8.4,z:-3.6},
 but:V(0,0,0),
 commun:{uVoile:{value:null},uVent:{value:new T.Vector2()},uOmbre:{value:.36},uSoleil:airs.uJour,uBrume:{value:new T.Color(0xf3d9b8)},uFond:{value:new T.Color(0xa9cbe6)},uOeil:{value:V(0,0,0)}},
 glsl:`uniform sampler2D uVoile;uniform vec2 uVent;uniform float uOmbre;uniform vec3 uSoleil,uBrume,uFond;
  float nuage(vec2 p){if(uOmbre<.01)return 1.;return 1.-uOmbre*smoothstep(.47,.64,texture2D(uVoile,(p-uVent)*.0088).r);}
  vec3 lointain(vec3 c,vec3 lieu,float force){vec3 d=lieu-cameraPosition;float L=length(d),s=max(0.,dot(d/L,uSoleil)),bas=exp(-max(0.,lieu.y+2.)*.045);
   float k=1.-exp(-L*force*(.55+.75*bas));return mix(c,mix(uFond,uBrume,clamp(bas*.75+s*s*.5,0.,1.)),k);}`
}
const coulisses={file:[],pret:false,
 calcul:[0,0],
 avance(ms=14){const de=performance.now(),compte=()=>{const d=performance.now()-de,c=this.calcul;c[0]+=d;if(d>c[1])c[1]=d}
  while(this.file.length){this.file.shift()();if(ms&&(performance.now()-de>ms||this.pause)){this.pause=false;compte();return false}}
  if(!this.pret&&pageLue()){compte();this.pret=true;depart.temps.pret=Math.round(performance.now());depart.temps.coul=this.calcul.map(Math.round);signal('ready')}return this.pret}}
const etaler=(suite,nom)=>{if(typeof aisance==='object'&&aisance.etaler&&coulisses.pret)aisance.etaler(suite,nom);else while(!suite.next().done);}
if(layered){
 airs.uLayers.value??=grains().texture;airs.uLayers.value.image.data.fill(128);airs.uLayers.value.needsUpdate=true
 const pas=grains().steps;for(let i=0,n=pas.length;i<n;i++)coulisses.file.push(()=>pas.shift()?.())
}
ciel.bruit=(()=>{
 const N=256,data=new Uint8Array(N*N*4),h=(i,j,s)=>{let n=Math.imul(i,374761393)+Math.imul(j,668265263)+Math.imul(s,1442695041);n=Math.imul(n^n>>>13,1274126177);return ((n^n>>>16)>>>0)/4294967295}
 const nap=(u,v,a,b,s)=>{const x=u*a,y=v*b,i=Math.floor(x),j=Math.floor(y),p=x-i,q=y-j,P=p*p*(3-2*p),Q=q*q*(3-2*q),i1=(i+1)%a,j1=(j+1)%b;return mix(mix(h(i,j,s),h(i1,j,s),P),mix(h(i,j1,s),h(i1,j1,s),P),Q)}
 const somme=(u,v,a,b,s,n)=>{let t=0,w=0,k=1;for(let i=0;i<n;i++){t+=k*nap(u,v,a<<i,b<<i,s+i);w+=k;k*=.52}return t/w}
 return ()=>{let plein=false
  const t=new T.DataTexture(data,N,N,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true
  t.remplir=()=>{if(plein)return t;plein=true
   for(let j=0,o=0;j<N;j++)for(let i=0;i<N;i++,o+=4){const u=i/N,v=j/N;data[o]=255*clamp(.5+1.35*(somme(u,v,4,4,1,4)-.5));data[o+1]=255*somme(u,v,24,24,9,3);data[o+2]=255*clamp(.5+1.5*(somme(u,v,3,14,17,4)-.5));data[o+3]=255*somme(u,v,11,11,31,3)}
   t.needsUpdate=true;return t};return t}
})()
if(!R.software){
 ciel.commun.uVoile.value=ciel.bruit();coulisses.file.push(()=>ciel.commun.uVoile.value.remplir())
 camera.far=640;camera.updateProjectionMatrix()
 const teintes={zenith:new T.Color(),milieu:new T.Color(),bas:new T.Color(),halo:new T.Color()}
 const dome=new T.Mesh(new T.SphereGeometry(400,24,14),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:false,fog:false,uniforms:{...ciel.commun,uTime:airs.uTime,uNight:airs.uNight,zenith:{value:teintes.zenith},milieu:{value:teintes.milieu},bas:{value:teintes.bas},halo:{value:teintes.halo}},
  vertexShader:'varying vec3 vers;void main(){vers=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 vers;uniform sampler2D uVoile;uniform vec3 uSoleil,zenith,milieu,bas,halo;uniform float uTime,uNight;
   void main(){vec3 d=normalize(vers);float h=d.y,s=max(0.,dot(d,uSoleil)),s2=s*s,s8=s2*s2*s2*s2;
    vec3 c=mix(bas,milieu,smoothstep(-.03,.2,h));c=mix(c,zenith,smoothstep(.1,.72,h));
    c+=halo*(s8*.13+pow(s,60.)*.34)*(1.-uNight);c=mix(c,vec3(1.,.97,.86)*1.6,smoothstep(.9986,.9992,s)*(1.-uNight));
    if(h>.03){vec2 p=d.xz/(h+.2);float n=texture2D(uVoile,p*.085+vec2(-.0074,.0030)*uTime).b*.65+texture2D(uVoile,p*.21+vec2(-.0128,.0052)*uTime).b*.35;
     c=mix(c,mix(vec3(1.,.985,.96),bas,.25)*(1.-.75*uNight),smoothstep(.52,.86,n)*.62*smoothstep(.03,.2,h));}
    c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/190.;gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`}))
 dome.renderOrder=-20;dome.frustumCulled=false;dome.material.color=teintes.zenith;backdrop.add(dome);skyDome=dome
 for(const q of [[teintes.zenith,0x3f86cf,0x3f95e6,0x5b6fae,0x0d1636],[teintes.milieu,0x97c6ea,0xa9d6f7,0xe9a58e,0x1f2c5a],[teintes.bas,0xf6dcb4,0xe9f3f6,0xffb680,0x35457a],[teintes.halo,0xffc983,0xfff0cc,0xff9348,0x7f95d8],
  [ciel.commun.uBrume.value,0xf2d6ae,0xeaf1ee,0xffb98a,0x2c3b69],[ciel.commun.uFond.value,0x9fc2df,0xb4d5ea,0xc99aa6,0x24325f]])addHour(...q)
 const n=19,r=dice(77),P=[],L=[],G=[],I=[],etendue=270
 for(let i=0;i<n;i++){const haut=i%3===2,x=r(-etendue,etendue),z=r(-etendue,etendue),y=haut?r(66,96):r(31,55),q=haut?r(30,46):r(17,29),seed=i*7,v=haut?.72:r(.92,1.12);for(const [u,w] of [[-1,-.42],[1,-.42],[1,1],[-1,1]]){P.push(x,y,z);L.push(u,w,q,seed);G.push(v)}const k=i*4;I.push(k,k+1,k+2,k,k+2,k+3)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('coin',new T.Float32BufferAttribute(L,4));g.setAttribute('allure',new T.Float32BufferAttribute(G,1));g.setIndex(I)
 const nuages=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,uniforms:{...ciel.commun,uTime:airs.uTime,uNight:airs.uNight,uDusk:airs.uDusk,bas:{value:teintes.bas},halo:{value:teintes.halo},portee:{value:etendue}},
  vertexShader:`attribute vec4 coin;attribute float allure;uniform vec2 uVent;uniform vec3 uOeil,uSoleil;uniform float portee;varying vec3 q;varying vec3 clarte;varying float voile;varying float graine;
   void main(){vec2 p=mod(position.xz+uVent*allure-uOeil.xz+portee,2.*portee)-portee;voile=smoothstep(portee,portee*.8,max(abs(p.x),abs(p.y)));
    vec3 c=vec3(p.x+uOeil.x,position.y,p.y+uOeil.z),d=c-cameraPosition;float D=length(d);voile*=smoothstep(30.,70.,D);
    vec3 droite=normalize(vec3(-d.z,0.,d.x)),haut=normalize(cross(droite,d));graine=coin.w;q=vec3(coin.xy,D);
    clarte=vec3(dot(uSoleil,droite),dot(uSoleil,haut),-dot(uSoleil,normalize(d)));
    gl_Position=projectionMatrix*viewMatrix*vec4(c+droite*coin.x*coin.z*1.12+haut*coin.y*coin.z*.62,1.);}`,
  fragmentShader:`varying vec3 q;varying vec3 clarte;varying float voile;varying float graine;uniform sampler2D uVoile;uniform vec3 bas,halo,uFond;uniform float uTime,uNight,uDusk;
   float alea(float n){return fract(sin(floor(n*10.+.5)*1.29898)*437.585453);}
   void main(){vec2 p=q.xy*vec2(1.12,.62);float w1=texture2D(uVoile,p*.31+graine*.37+uTime*.0011).r-.5,w2=texture2D(uVoile,p*.31+.5+graine*.71-uTime*.0009).r-.5,w3=texture2D(uVoile,p*.9+graine*.13).r-.5;p+=vec2(w1,w2)*.2;
    float f=0.;vec2 pente=vec2(0.);
    for(int i=0;i<7;i++){float k=float(i),x=(k-3.)*.25+(alea(graine+k)-.5)*.14,m=1.-x*x*1.15,r=.12+.17*m*(.7+.6*alea(graine+k+31.));vec2 e=p-vec2(x,-.06+.2*m*alea(graine+k+67.));float g=exp(-dot(e,e)/(r*r)*.95);f+=g;pente+=g*e/r;}
    float base=smoothstep(-.21,-.1,p.y+w3*.05),corps=f*(1.+.75*w3+.35*w1),a=smoothstep(.4,.74,corps)*base*voile;if(a<.01)discard;
    vec2 d=pente/max(.35,f)*1.5+vec2(w1,w3)*.9;vec3 n=normalize(vec3(d,sqrt(max(.08,1.-dot(d,d)))));
    float jour=dot(n,normalize(clarte))*.5+.5,mince=1.-smoothstep(.5,1.5,corps);
    vec3 clair=mix(vec3(1.,.985,.955),halo*1.08,uDusk*.42+.12),creux=mix(uFond*.84+vec3(.06,.04,.10),vec3(.62,.48,.60),uDusk*.55);
    vec3 c=mix(creux,clair,smoothstep(.18,.82,jour+.35*(p.y+.04)))+halo*mince*max(0.,-clarte.z)*.35;c=mix(c,vec3(.10,.14,.29)*(.5+.6*jour),uNight);
    c=mix(c,bas,(1.-exp(-q.z*.0021))*.72);gl_FragColor=vec4(c,a*.97);
    #include <colorspace_fragment>
   }`}))
 nuages.renderOrder=-8;nuages.frustumCulled=false;land.add(nuages);ciel.nuages=nuages;ciel.dome=dome
}
const course={demi:0,h:-.96}
function cadreOmbre(demi){
 if(course.demi===demi||!shadowSun)return
 course.demi=demi;Object.assign(shadowSun.shadow.camera,{left:-demi,right:demi,top:demi,bottom:-demi,near:.5,far:demi>15?120:60});shadowSun.shadow.camera.updateProjectionMatrix()
 shadowSun.shadow.normalBias=.032
}
const hauteurSoleil=()=>mix(.70,.47,lens.dusk)
if(shadowSun){
 ombre14.regler(ombre14.taille)
 sunAt=()=>{const e=hauteurSoleil(),c=cos(e),D=58;shadowSun.position.set(D*c*sin(course.h),D*sin(e),D*c*cos(course.h));shadowSun.target.position.set(0,0,0);shadowSun.target.updateMatrixWorld()}
}
listeners.push(name=>{
 if(name!=='draw'||R.software)return
 if(!coulisses.pret)coulisses.avance(40)
 const ville=roam.active&&horsLice9(here),u=ciel.commun;cadreOmbre(ville?10:22.5)
 airs.uTime.value=t%3600;u.uVent.value.set(ciel.vent.x*t,ciel.vent.z*t)
 const e=ville?.72:hauteurSoleil(),h=ville?atan2(-9-3*lens.dusk,-10)+gateAngle:course.h;u.uSoleil.value.set(cos(e)*sin(h),sin(e),cos(e)*cos(h)).normalize()
 u.uOmbre.value=mix(.36,.12,lens.night||0);if(!roam.active){airs.uDusk.value=lens.dusk;airs.uNight.value=0;airs.uGlow.value=.25+.75*lens.dusk}
 ciel.but.set(roam.active?a.x:0,0,roam.active?a.z:0);u.uOeil.value.copy(ciel.but)
 if(!outside){world.fog.near=30;world.fog.far=190}
 lens.gold=roam.active?1-ease((here.z-20)/10):1
})
//@@ futaie.js
'use strict'
const futaie={matieres:new Map(),ombre:null,gene:airs.uGene,large:null}
if(layered&&typeof Image==='function'&&typeof document.createElement==='function')later(essences.lire,120)
{
 const tete='attribute vec3 uvw;attribute vec2 fx;uniform float uTime,uBrise;varying vec2 vCase;',souffle0=`vec3 transformed=position;vCase=uvw.xy;
  if(fx.x<-.5){float g=fract(position.x*7.31+position.z*3.17),k=fract(uTime*(.040+.022*g)+g*5.);transformed.y+=fx.x*k;transformed.xz+=vec2(sin(k*21.+g*9.)*.42+k*1.1,cos(k*17.+g*7.)*.38-k*.5);} // une feuille se détache et descend en se balançant
  else if(fx.x>0.){float w=uTime*1.9+position.x*.7+position.z*.55;transformed+=vec3(sin(w)+.45*sin(w*2.3+position.y),.22*sin(w*1.4),cos(w*.9)+.3*sin(w*2.9))*fx.x*uBrise;}`
 const ouvre=(avant='',suite='',serre='',fixe='')=>`#include <project_vertex>
  if(fx.y>0.){vec2 coin=vec2(mod(uvw.z,2.)*2.-1.,floor(uvw.z*.5)*2.-1.);float a=fract(sin(dot(position,vec3(12.9898,37.719,78.233)))*4375.5453)*6.2832+sin(uTime*1.6+position.x*1.3+position.z*.9)*(fx.x<-.5?1.9:.075);
   coin=mat2(cos(a),sin(a),-sin(a),cos(a))*coin;float t9=1.;${serre}mvPosition.xy+=coin*fx.y*t9;${avant}gl_Position=projectionMatrix*mvPosition;${suite}}${fixe}`
 futaie.matiere=(air=0)=>{
  let m=futaie.matieres.get(air);if(m)return m
  m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});m.alphaToCoverage=true;m.fog=!air;m.customProgramCacheKey=()=>'bouquets';futaie.matieres.set(air,m)
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,airs,ciel.commun,{uAir:{value:air}})
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+tete+'uniform vec4 uGene;varying vec3 vLieu;').replace('#include <begin_vertex>',souffle0+'vLieu=(modelMatrix*vec4(transformed,1.)).xyz;')
    .replace('#include <project_vertex>',ouvre('mvPosition.z-=dot(coin,normalize(vNormal).xy)*fx.y*.6*t9;','vNormal=normalize(vNormal+vec3(coin*.42,.22));transformed+=normal*fx.y*.6;',
     `t9=smoothstep(.75,1.7,length(mvPosition.xyz));if(uGene.w>.01){vec3 K9=uGene.xyz-cameraPosition,p9=vLieu-cameraPosition;float u9=dot(p9,K9)/dot(K9,K9);if(u9>0.&&u9<.96){float r9=uGene.w*(.30+.70*u9)+fx.y*.45;t9*=max(smoothstep(r9,r9+.55,length(p9-K9*u9)),smoothstep(.82,.96,u9));}}if(t9<.05)t9=0.;`,
     `else if(uGene.w>.01){vec3 K9=uGene.xyz-cameraPosition,p9=vLieu-cameraPosition;float u9=dot(p9,K9)/dot(K9,K9);if(u9>0.&&u9<.96){vec3 e9=p9-K9*u9;float l9=length(e9),r9=(uGene.w*(.30+.70*u9)+.25)*(1.-smoothstep(.80,.96,u9));if(l9<r9){vLieu=cameraPosition+K9*u9+e9*(r9/max(l9,1e-3));mvPosition=viewMatrix*vec4(vLieu,1.);gl_Position=projectionMatrix*mvPosition;}}}`))
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
    precision highp sampler2DArray;uniform sampler2DArray uEssences;uniform vec3 uJour;uniform float uAir;varying vec2 vCase;varying vec3 vLieu;float trame=1.;vec4 brin;${ciel.glsl}`)
   .replace('#include <color_fragment>',`#include <color_fragment>
    brin=texture(uEssences,vec3(vCase,6.));{float pas=length(fwidth(vCase))*768.,al=brin.g+.05*clamp(log2(max(pas,1.)),0.,4.);trame=clamp((al-.5)/max(fwidth(al)*1.15,.03)+.5,0.,1.)*smoothstep(.56,.68,length(vViewPosition));}
    if(trame<.08)discard; // une carte fixe, tout contre l'objectif, s'efface d'un coup
    diffuseColor.rgb*=mix(vec3(.80,.95,.68),vec3(1.24,1.10,.82),brin.b)*pow(max(brin.r,.03)/.41,.95)*mix(.58,1.14,brin.a);`)
   .replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);')
   .replace('#include <normal_fragment_maps>',`{float amount=.022*clamp(1.35-length(vViewPosition)/22.,0.,1.);if(amount>.001){vec2 dh=vec2(dFdx(brin.a),dFdy(brin.a))*amount;vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));}}`)
   .replace('#include <opaque_fragment>',`{vec3 vers=normalize(vViewPosition),J=(viewMatrix*vec4(uJour,0.)).xyz,autour=reflectedLight.indirectDiffuse/max(diffuseColor.rgb*.3183,vec3(.0015));
    outgoingLight+=diffuseColor.rgb*vec3(1.35,1.28,.40)*(pow(max(0.,dot(-vers,J)),2.6)*.60+.06)*min(dot(autour,vec3(.3333)),3.)*(1.25-.55*brin.a);}
    if(uAir>0.)outgoingLight=lointain(outgoingLight*nuage(vLieu.xz),vLieu,uAir);
    #include <opaque_fragment>
    gl_FragColor.a=trame;`)
  }
  return m
 }
 listeners.push(name=>{if(name!=='draw')return;const g=futaie.gene.value,on=typeof roam==='object'&&roam.active&&(!roomNow||roomNow.dehors),but=on?futaie.large?.()||.95:0;g.set(a.x,a.floor+1.05,a.z,on?mix(g.w,but,.08):0)})
 const ombre=()=>{if(futaie.ombre)return futaie.ombre;const m=futaie.ombre=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});m.customProgramCacheKey=()=>'bouquets-ombre'
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,airs);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+tete).replace('#include <begin_vertex>',souffle0).replace('#include <project_vertex>',ouvre())
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nprecision highp sampler2DArray;uniform sampler2DArray uEssences;varying vec2 vCase;').replace('#include <alphatest_fragment>','if(texture(uEssences,vec3(vCase,6.)).g<.5)discard;')};return m}
 Mason.prototype.feuilles=function(){const f=this.feuillu??=new Mason();f.m=this.m;f.s=this.s;f.tone=this.tone;return f}
 futaie.accroche=(m,f,{cast,air=0})=>{const g=f.geometry();g.boundingSphere.radius+=1;g.computeBoundingBox();g.boundingBox.expandByScalar(.7);const q=new T.Mesh(g,futaie.matiere(air));q.castShadow=cast;q.receiveShadow=true;q.customDepthMaterial=ombre();q.userData.scenery=true;q.visible=!!airs.uPret.value;q.layers=m.layers
  let boite=null;Object.defineProperty(q.userData,'box',{get:()=>boite||q.parent?.userData.box,set:v=>{boite=v}});if(!q.visible)essences.feuillages.push(q);m.add(q);return q}
 const cases=[[0,0,.5],[.5,0,.5],[0,.5,.5],[.5,.5,.25],[.75,.5,.25],[.5,.75,.25],[.75,.75,.125],[.875,.75,.125],[.75,.875,.125],[.875,.875,.125]],coins=[[0,1],[1,1],[1,0],[0,0]]
 const carte=(M,P,n,cas,c,{taille=0,k=1,sway=.022}={})=>{const f=M.feuilles(),[u,v,d]=cases[cas],e=.003;f.color(c);f.quad(...coins.map(([a,b],i)=>{const p=taille?P:P[i],j=f.vert(p[0],p[1],p[2],n[0],n[1],n[2],0,0,0,sway,0,Array.isArray(k)?k[i]:k);f.U[j*3]=u+e+(d-2*e)*a;f.U[j*3+1]=v+e+(d-2*e)*b;f.U[j*3+2]=a+2*b;f.F[j*2+1]=taille*f.s;return j}))}
 const teint=(a,b,k)=>new T.Color(a).lerp(new T.Color(b),k).getHex(),unit=(x,y,z)=>{const L=hypot(x,y,z)||1;return [x/L,y/L,z/L]}
 const tons=c=>({bas:teint(c,0x24502c,.42),mi:c,haut:teint(c,0xd6e268,.34),coeur:teint(c,0x1d3a20,.62),roux:0xdd8428})
 const fut=(M,pts,rayon,c,couche,n,{racines=0,phase=0,tuiles=1,ombre=.55}={})=>{
  M.color(c);const K=pts.length,first=M.n;let run=0
  for(let i=0;i<K;i++){
   const p=pts[i],q=pts[min(K-1,i+1)],o=pts[max(0,i-1)],[tx,ty,tz]=unit(q[0]-o[0],q[1]-o[1],q[2]-o[2]);if(i)run+=hypot(p[0]-o[0],p[1]-o[1],p[2]-o[2])
   const [sx,sy,sz]=unit(ty,-tx,0),nx=ty*sz-tz*sy,ny=tz*sx-tx*sz,nz=tx*sy-ty*sx,r=rayon(i/(K-1),p[1]),F=racines*Math.exp(-max(0,p[1])*4.6)
   for(let j=0;j<=n;j++){const a=j/n*tau,u=cos(a),v=sin(a),lobe=F*(.5+.5*cos(a*5+phase))**1.2,R=r*(1+lobe);M.vert(p[0]+sx*R*u+nx*R*v,p[1]+sy*R*u+ny*R*v,p[2]+sz*R*u+nz*R*v,sx*u+nx*v,sy*u+ny*v+F*.24,sz*u+nz*v,j/n*1.5*tuiles,run,couche,0,0,i<2?mix(ombre,1,min(1,lobe*.4+i*.5)):1)}
  }
  for(let i=0;i<K-1;i++)for(let j=0;j<n;j++){const a=first+i*(n+1)+j,b=a+n+1;M.tri(a,a+1,b);M.tri(a+1,b+1,b)}
 }
 const tombees=(M,g,l,n,sol,T0)=>{for(let i=0;i<n;i++){const a=g(tau),d=l*g(.22,1.12),x=d*sin(a),z=d*cos(a),b=g(tau),q=g(.26,.42),X=q*cos(b),Z=q*sin(b),P=[[x-X-Z,z-Z+X],[x+X-Z,z+Z+X],[x+X+Z,z+Z-X],[x-X+Z,z-Z-X]].map(([x,z])=>[x,sol(x,z)+.03,z]);carte(M,P,[0,1,0],i%2?3:5,[T0.roux,0xc9a03a,T0.mi,0xb5632a][i%4],{sway:0,k:.92})}}
 const masse=(M,g,P,i,C,T0,{bas,haut,n=11,cas=0,roux=.05,coeur=7,grand=.60,sway=.022})=>{
  const [x,y,z,R]=P[i];M.ball(x,y,z,R*.74,R*.66,R*.74,T0.coeur,grain.feuille,coeur,{bump:.15,shade:.45,sway:sway*.6})
  const a0=g(tau);for(let k=0;k<n;k++){
   const cy=1-2*(k+.5)/n,s=sqrt(1-cy*cy),a=a0+k*2.39996,d=[s*sin(a),cy,s*cos(a)],X=x+d[0]*R*.84,Y=y+d[1]*R*.78,Z=z+d[2]*R*.84;if(P.some((q,j)=>j!==i&&hypot(X-q[0],Y-q[1],Z-q[2])<q[3]*.74))continue
   const o=unit(X-C[0],(Y-C[1])*.9,Z-C[2]),N=unit(d[0]*.7+o[0]*.7,d[1]*.7+o[1]*.7+.16,d[2]*.7+o[2]*.7),h=clamp((Y-bas)/(haut-bas)),jour=.5+.5*N[1],u=clamp(h*.55+jour*.5+g(-.18,.18))
   carte(M,[X,Y,Z],N,cas===2?0:(k+i)%3===2?1-cas:cas,u<.5?teint(T0.bas,T0.mi,u*2):teint(T0.mi,T0.haut,u*2-1),{taille:R*g(.88,1.12)*grand,k:mix(.46,1.10,jour)*mix(.84,1.05,h),sway})
   if(g()<roux)carte(M,[X+d[0]*R*.16+g(-.1,.1),Y+d[1]*R*.12,Z+d[2]*R*.16+g(-.1,.1)],N,k%2?3:5,teint(T0.roux,T0.mi,g(.2,.6)),{taille:R*grand*g(.40,.58),k:mix(.62,1.12,jour),sway})}
 }
 futaie.feuillu=(M,{h=5.5,l=2,r=.23,fourche=.38,ecorce=grain.ecorce,bois=0x9a7a5c,T0,graine=1,cas=0,n=12,fleurs=null,roux=.10,tapis=7,leve=0,couronne=null,sol=()=>0})=>{
  const g=dice(graine+3),P=[],bx=g(-.14,.14),bz=g(-.14,.14),y0=h*fourche
  for(let i=0,a0=g(tau);i<5;i++){const a=couronne?couronne[i]+g(-.05,.05):a0+i*tau/5+g(-.2,.2),d=l*g(.54,.60);P.push([d*sin(a),h*g(.555,.635)+leve,d*cos(a),l*g(.41,.47)])}
  for(let i=0,a0=g(tau);i<3;i++){const a=a0+i*tau/3+g(-.25,.25),d=l*g(.30,.37);P.push([d*sin(a),h*g(.735,.785),d*cos(a),l*g(.385,.44)])}
  P.push([bx,h*.875,bz,h*.075+l*.22])
  const x=u=>bx*u+.05*sin(u*5+graine),z=u=>bz*u+.05*cos(u*4+graine)
  fut(M,[-.045,.0,.03,.075,.16,.27,.38,.60,.80].map(u=>[x(u),h*u,z(u)]),(u,y)=>r*(1.10-.24*clamp(y/y0))*(y>y0?mix(1,.22,clamp((y-y0)/(h*.42))):1)*(1+.05*sin(y*3.1+graine)),bois,ecorce,20,{racines:1.35,phase:g(tau)})
  P.forEach((p,i)=>{if(i>7)return;const u=i<5?fourche*g(.80,1.02):fourche*g(1.10,1.45),A=[x(u),h*u,z(u)],B=[p[0]*.94,p[1]-p[3]*.10,p[2]*.94],m=[mix(A[0],B[0],.55),mix(A[1],B[1],.36),mix(A[2],B[2],.55)],e=r*(i<5?.52:.40);M.strand([A,[mix(A[0],m[0],.5),mix(A[1],m[1],.45),mix(A[2],m[2],.5)],m,B],q=>e*(q<.25?mix(.5,1,q*4):mix(1,.32,q*1.333-.333)),bois,ecorce,6)})
  const C=[0,h*.66,0];P.forEach((_,i)=>masse(M,g,P,i,C,T0,{bas:h*.46,haut:h,n:i>7?n+2:n,cas,roux}))
  if(fleurs!==null)for(let i=0;i<34;i++){const p=P[i%9],d=unit(g(-1,1),g(-.25,1),g(-1,1)),q=p.slice(0,3).map((v,k)=>v+d[k]*p[3]*(k===1?.98:1.05));if(P.some((o,j)=>j!==i%9&&hypot(q[0]-o[0],q[1]-o[1],q[2]-o[2])<o[3]*.8))continue;carte(M,q,unit(d[0],d[1]+.4,d[2]),4,fleurs,{taille:l*g(.075,.12),k:1.2})}
  if(tapis){tombees(M,g,l,tapis,sol,T0);for(let i=0;i<4;i++){const a=g(tau),d=l*g(.35,.95);carte(M,[d*sin(a),h*.62,d*cos(a)],[0,1,0],6+i,[T0.roux,T0.haut,0xd9a93a,T0.mi][i],{taille:.085,k:1.05,sway:-h*.62*M.s})}}
 }
 futaie.sapin=(M,{h=5.3,l=1.5,r=.17,bois=0x8f6a50,c=0x3f7a4c,graine=1})=>{
  const g=dice(graine+5),T0=tons(c),n=8,sombre=teint(c,0x16301f,.62)
  fut(M,[-.05,.0,.035,.10,.22,.60,.93].map(u=>[0,h*u,0]),(u,y)=>r*(1.05-.9*clamp(y/h)),bois,grain.ecaille,10,{racines:1.1,phase:g(tau)})
  for(let i=0;i<n;i++){
   const t=i/(n-1),y=h*mix(.20,.865,t**.94),R=l*((1-t)**.86*.96+.10),dh=h*mix(.185,.13,t),m=Math.round(mix(9,5,t)),a0=g(tau)
   M.lathe(0,y,0,[[R*.70,-dh*.26],[R*.30,dh*.26],[0,dh*.60]],sombre,grain.feuille,8,{sway:.008,fade:.7})
   for(let j=0;j<m;j++){const a=a0+(j+g(-.12,.12))*tau/m,s=sin(a),k=cos(a),q=R*g(.98,1.12),w=(R*tau/m*.80+.10)*g(.95,1.1),y1=y+dh*.40,y2=y-dh*g(.34,.50),v=g(.86,1.1);carte(M,[[-k*w,y1,s*w],[k*w,y1,-s*w],[s*q+k*w,y2,k*q-s*w],[s*q-k*w,y2,k*q+s*w]],unit(s*.62,.80,k*.62),2,teint(T0.bas,T0.haut,clamp(.25+.35*t+g(-.15,.2))),{k:[.52*v,.52*v,1.12*v,1.12*v],sway:.014})}
  }
  for(let j=0;j<3;j++){const a=j*tau/6,s=sin(a)*l*.15,k=cos(a)*l*.15;carte(M,[[-s,h*.885,-k],[s,h*.885,k],[s,h*1.03,k],[-s,h*1.03,-k]],[0,1,0],2,T0.haut,{k:1.05,sway:.012})}
 }
 futaie.buisson=(M,{h=.8,l=.82,c=0x669f45,graine=1,sol=()=>0,fleurs=null})=>{
  const g=dice(graine+9),T0=tons(c),P=[[0,h*.50,0,h*.56]];for(let i=0,a0=g(tau);i<3;i++){const a=a0+i*tau/3+g(-.3,.3),d=l*g(.46,.56),x=d*sin(a),z=d*cos(a),R=h*g(.38,.47);P.push([x,sol(x,z)+R*.72,z,R])}
  P.forEach((_,i)=>masse(M,g,P,i,[0,h*.2,0],T0,{bas:0,haut:h,n:i?7:10,cas:1,roux:.03,coeur:6,grand:.66,sway:.012}))
  if(fleurs!==null)for(let i=0;i<6;i++){const p=P[i%4],d=unit(g(-1,1),g(.1,1),g(-1,1));carte(M,[p[0]+d[0]*p[3],p[1]+d[1]*p[3],p[2]+d[2]*p[3]],unit(d[0],d[1]+.4,d[2]),4,fleurs,{taille:.13,k:1.25,sway:.012})}
 }
 futaie.haie=(M,x0,z0,x1,z1,h)=>{
  const L=hypot(x1-x0,z1-z0)||.01,dx=(x1-x0)/L,dz=(z1-z0)/L,g=dice(floor(abs(x0*31+z0*17+x1*7))+1),T0=tons(0x679446),Q=[[-.34,0],[-.39,.18],[-.385,.62],[-.31,.83],[0,.91],[.31,.83],[.385,.62],[.39,.18],[.34,0]],n=max(2,Math.round((L+.8)/.55)),q0=M.n,U=[0];for(let j=1;j<9;j++)U.push(U[j-1]+hypot(Q[j][0]-Q[j-1][0],(Q[j][1]-Q[j-1][1])*h))
  M.color(T0.mi);const bout=i=>i===0||i===n?.80:1
  for(let i=0;i<=n;i++){const s=-.42+(L+.84)*i/n,x=x0+dx*s,z=z0+dz*s,k=bout(i),y=ground(x,z);Q.forEach(([w,v],j)=>{const e=.018*sin(s*5.1+j*2.3)+.014*sin(s*9.7-j),W=w*k+(w<0?-e:e),q=unit(j===4?0:Math.sign(w)*(v>.8?.7:1),v>.8?1:.12,0),fin=i===0?-.7:i===n?.7:0;M.vert(x-dz*W,y+v*h*(k<1?.95:1)+(j>2&&j<6?e:0),z+dx*W,-dz*q[0]+dx*fin,q[1],dx*q[0]+dz*fin,s,U[j],grain.feuille,.006*v,0,mix(.50,1.08,v))})}
  for(let i=0;i<n;i++)for(let j=0;j<8;j++){const a=q0+i*9+j,b=a+9;M.tri(a,a+1,b);M.tri(a+1,b+1,b)}
  for(const [i,sens] of [[0,1],[n,-1]]){const s=i?L+.44:-.44,x=x0+dx*s,z=z0+dz*s,m=M.vert(x,ground(x,z)+h*.5,z,-dx*sens,.1,-dz*sens,s,h*.6,grain.feuille,0,0,.8);for(let j=0;j<8;j++){const a=q0+i*9+j;sens>0?M.tri(m,a+1,a):M.tri(m,a,a+1)}}
  for(let i=0,m=Math.round((L+.7)*7.5);i<m;i++){const s=-.36+(L+.72)*(i+g(-.4,.4))/m,c=g()<.62,f=i%2?1:-1,w=c?f*g(.25,.36):f*.395,v=c?g(.79,.89):g(.20,.72),x=x0+dx*s-dz*w,z=z0+dz*s+dx*w,N=unit(-dz*w*2,c?.9:.25,dx*w*2);carte(M,[x,ground(x,z)+v*h,z],N,i%3?1:0,g()<.02?T0.roux:c?teint(T0.mi,T0.haut,g(.75)):teint(T0.bas,T0.mi,g()),{taille:g(.17,.23),k:c?1.06:mix(.62,.94,v),sway:.007})}
 }
 const mat=(M,h,r,c)=>{M.color(c);const a=M.n;for(let i=0;i<=4;i++){const s=sin(i*PI/2),k=cos(i*PI/2);M.vert(s*r*1.25,-.3,k*r*1.25,s,0,k,i*.3,0,grain.ecorce,0,0,.7);M.vert(s*r*.6,h,k*r*.6,s,0,k,i*.3,h,grain.ecorce)}for(let i=0;i<4;i++){const q=a+i*2;M.tri(q,q+2,q+1);M.tri(q+1,q+2,q+3)}}
 futaie.lointain=(M,{h,l,c,graine,sapin=false,peu=false})=>{
  const g=dice(graine+7),T0=tons(c)
  if(sapin){mat(M,h*.3,.15,0x7d5c46);const n=peu?3:5;for(let i=0;i<n;i++){const t=i/n,y=h*mix(.15,.78,i/max(1,n-1)),R=l*(1-t*.86),m=peu?5:8,H=h*(peu?.42:.30)*(1-t*.25),a0=g(tau);M.color(teint(T0.bas,T0.haut,.18+.42*t));const s=M.vert(0,y+H,0,0,1,0,0,0,grain.feuille,.01,0,.72);for(let j=0;j<=m;j++){const a=a0+tau*(j%m)/m,q=R*(j%2&&!peu?.84:1.04);M.vert(q*sin(a),y-(j%2&&!peu?0:.10*h*(1-t)),q*cos(a),sin(a)*.8,.62,cos(a)*.8,tau*j/m*R*.6,H,grain.feuille,.01,0,1.08)}for(let j=0;j<m;j++)M.tri(s,s+j+1,s+j+2)}return}
  mat(M,h*.52,peu?.17:.20,c>0xb00000?0xd8cfc0:0x8a6a50);const P=peu?[[0,h*.70,0,l*.86]]:[[l*.38,h*.585,l*.10,l*.62],[-l*.28,h*.61,l*.34,l*.60],[-l*.12,h*.595,-l*.40,l*.60],[g(-.1,.1),h*.775,g(-.1,.1),l*.64]],a=g(tau)
  P.forEach(([x,y,z,R],i)=>{const u=i===3?.62:g(.18,.5),X=x*cos(a)+z*sin(a),Z=-x*sin(a)+z*cos(a),n0=M.n;M.ball(X,y,Z,R,R*(peu?1.05:.92),R,u<.5?teint(T0.bas,T0.mi,u*2):teint(T0.mi,T0.haut,u*2-1),grain.feuille,peu?5:6,{bump:peu?.12:.17,shade:.46,sway:.012});M.grain(n0,.36)})
 }
 futaie.touffe=(M,x,y,z,R,{c=0x6d9f45,graine=1,fleurs=null,n=7,nf=4,plat=1,sway=.010}={})=>{
  const g=dice(graine+13),T0=tons(c);M.ball(x,y,z,R*.80,R*.72*plat,R*.80,T0.coeur,grain.feuille,5,{bump:.1,shade:.4,sway:sway*.6})
  for(let i=0,a0=g(tau);i<n+nf;i++){const f=i>=n,cy=f?g(.05,.95):1-1.5*(i+.5)/n,s=sqrt(1-cy*cy),a=a0+i*2.39996,d=[s*sin(a),cy,s*cos(a)],q=f?1.02:.74;carte(M,[x+d[0]*R*q,y+d[1]*R*q*plat,z+d[2]*R*q],unit(d[0],d[1]+.45,d[2]),f?(4):i%3?1:0,f?(Array.isArray(fleurs)?fleurs[i%fleurs.length]:fleurs):teint(i%2?T0.bas:T0.mi,T0.haut,g(.7)),{taille:R*(f?g(.30,.42):g(.60,.78)),k:f?1.22:mix(.66,1.08,.5+.5*cy),sway})}
 }
 futaie.boule=(M,x,y,z,rx,ry,rz,c,n=6)=>layered?futaie.touffe(M,x,y,z,(rx+rz)/2,{c,n,nf:0,plat:ry/rx,graine:floor(abs(x*97+z*53+y*11))}):M.ball(x,y,z,rx,ry,rz,c,grain.feuille,8,{bump:.12,shade:.3,sway:.012})
 const verts=[0x74a83e,0x82b246,0x63953a],ors=[0xe6a634,0xe08a34]
 futaie.pousse=(M,p,sol)=>{
  const m=/^(chene|bouleau|sapin|buisson)(\d?)(m|_l)?$/.exec(p.nom);if(!m||!layered)return false
  const [,genre,i,loin]=m,c=cos(p.rot),s=sin(p.rot),graine=floor(abs(p.x*37+p.z*91))%9973,k=+i||0,bas=(x,z)=>(sol(p.x+(x*c+z*s)*p.s,p.z+(z*c-x*s)*p.s)-p.y)/p.s,T1=M.tone
  M.tone=(loin?1.18:1.08)*p.teinte
  M.at(p.x,p.y,p.z,p.rot,()=>{
   if(genre==='buisson')futaie.buisson(M,{h:.64,l:.72,graine,sol:bas,c:k?0x6fa646:0x5f9a40,fleurs:k?null:0xf0705c})
   else if(loin)futaie.lointain(M,{h:genre==='sapin'?5.3+k*1.3:genre==='bouleau'?5.9:5.5,l:genre==='sapin'?1.5:genre==='bouleau'?1.6:2.0,c:genre==='sapin'?0x3d7a4b:genre==='bouleau'?ors[graine%2]:verts[graine%3],graine,sapin:genre==='sapin',peu:loin==='_l'})
   else if(genre==='sapin')futaie.sapin(M,{h:5.1+k*1.35,l:1.38,graine,c:k?0x3b7549:0x437f4e})
   else if(genre==='bouleau')futaie.feuillu(M,{h:5.68,l:1.42,r:.15,fourche:.42,ecorce:grain.bouleau,bois:0xf1ebe0,T0:{bas:0xcf7c2a,mi:ors[k],haut:0xecbf45,coeur:0xa5602a,roux:0xcb5426},graine,sol:bas,roux:.16,tapis:9})
   else futaie.feuillu(M,{h:5.18,l:1.80,r:.25,T0:tons(verts[k%3]),graine,sol:bas,cas:1,leve:hypot(p.x-15.4,p.z-31)<3?.42:0})
  },{s:p.s});M.tone=T1;return true
 }
 futaie.ville={}
 {const V=futaie.ville
  V.tree=(M,x,z,s,r,leaf=0x6f9a45,bloom=null,solid=true)=>{
   M.at(x,ground(x,z),z,x*2.1,()=>futaie.feuillu(M,{h:3.88,l:1.40,r:.185,fourche:.40,T0:tons(leaf),graine:floor(abs(x*31+z*17)),cas:0,fleurs:bloom,roux:.05,tapis:5,couronne:[-.245,1.32,3.02,-1.99,-1.1]}),{s})
   if(bloom)for(let i=0;i<92;i++)r();if(solid)post(x,z,troncDe(s),true,1.0*s)
  }
  V.hedge=(M,x0,z0,x1,z1,h=.8)=>futaie.haie(M,x0,z0,x1,z1,h)
  futaie.pin=(M,x,y,z,s,r,wide=1)=>{for(let i=0;i<12;i++)r();M.at(x,y,z,x*7,()=>futaie.sapin(M,{h:4.05,l:.88*wide,r:.13,graine:floor(abs(x*31+z*17)),c:0x4a8146}),{s})}
  V.flowers=(M,x,y,z,w,r,c1,c2)=>{M.box(x,y,z,w,.17,.2,0x7a4a2e,3);const n=max(3,Math.round(w/.2)),g=dice(floor(abs(x*71+y*29+w*13+M.n))%9973);for(let i=0;i<n;i++)r();for(let i=0;i<n*1.7;i++)for(let k=0;k<4;k++)r()
   for(let i=0,m=Math.round(w/.17);i<m;i++){const X=x-w/2+w*(i+.5)/m;carte(M,[X,y+.13+g(-.01,.03),z-g(-.02,.05)],[0,.75,-.65],i%2?1:0,pick([0x5f8f3f,0x78a84a,0x4d7d38],i),{taille:g(.125,.155),k:g(.86,1.05),sway:.008})}
   for(let i=0,m=Math.round(w/.13);i<m;i++)carte(M,[x-w/2+w*(i+g(.1,.9))/m,y+g(.17,.25),z-g(.0,.10)],[0,.8,-.6],4,g()<.62?c1:c2,{taille:g(.075,.105),k:1.2,sway:.012})}
  const lierre=craft.ivy,faux=new Mason()
  V.ivy=(M,x,y,w,h,r,bloom=null)=>{
   const g=dice(floor(abs(x*53+w*17+h*7))+2);faux.n=0;faux.idx=[];lierre(faux,x,y,w,h,r,bloom)
   for(let i=0,n=Math.ceil(w*h*6.5);i<n;i++){const v=(i+g())/n,X=x+(g()-.5)*w*(1.05-.45*v)+.25*sin(v*7+x),Y=y+v*h,q=g(.20,.30),a=g(tau),e=g(.03,.09),P=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a0,b],k)=>[X+q*(a0*cos(a)-b*sin(a)),Y+q*(a0*sin(a)+b*cos(a)),-e-(k%2?.05:0)]);carte(M,P,unit(g(-.3,.3),.35,-1),i%3?1:0,bloom&&g()<.16?bloom:pick([0x5c8a3c,0x7dab49,0x47752f],floor(g(3))),{sway:.006,k:g(.82,1.08)})}
  }
  if(layered)Object.assign(craft,V)
  Object.assign(futaie,{carte,masse,tons,unit,teint})
 }
}
//@@ rochers.js
'use strict'
Object.assign(craft,{
 clotures13:[[[13.6,30.1],[17.2,29.4],[20.6,27.6],[23.6,25.2],[25.7,22.3],[26.6,18.6]],[[17.6,36.6],[21.4,35.6],[25.4,33.4],[29,30],[32.2,26.6],[34.8,22.9]]],
 lieux13:{caisses:[[26.73,20,1.331],[26.44,21.29,1.331],[34.04,22.575,-.484]],bottes:[[24.36,21.54,.9],[24.05,20.72,.35]],barriere:[30.9,20.4,PI-.484],
  moutons:[[27.4,16.6,.6,1,{broute:true}],[24.92,20.11,2.2,.9,{broute:'foin'}],[28.6,9.4,4,1.05,{fin:0}],[33.4,7.6,1.2,.95,{broute:true,fin:0}],[23.1,22.9,3.4,.8,{broute:true,clair:true}],[40.4,10.6,5.2,1,{fin:0}],[39.2,-6,.3,1,{broute:true,fin:0}]]},
 roc13(M,x,y,z,R0,H,graine,{mousse=.55,c=0xaa9d8a,n=18,m=10}={}){
  const r=dice(graine*151+13),q=[r(9),r(9),r(9)],K=[[0,1,0,r(.82,.94)]];for(let i=0;i<10;i++){const a=(i+r(-.35,.35))*tau/7,e=r(-.30,.95);K.push([sin(a)*cos(e),sin(e),cos(a)*cos(e),r(.72,.98)])}
  const douce=(a,b,k=.055)=>{const h=clamp(.5+.5*(b-a)/k);return mix(b,a,h)-k*h*(1-h)},lire=(h,v)=>{const dx=sin(v)*sin(h),dy=cos(v),dz=sin(v)*cos(h);let d=1.10,pan=0,bas=9;K.forEach(([a,b,e,l],i)=>{const k=a*dx+b*dy+e*dz;if(k<.14)return;if(l/k<bas){bas=l/k;pan=i}d=douce(d,l/k)});d*=1+.030*sin(dx*9+q[0])*cos(dz*8-q[1])+.018*sin(dy*19+dx*13+q[2]);return [dx*d*R0,dy*d*H,dz*d*R0,pan]}
  const V9=[],bout=2.02;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const h=tau*i/n,v=max(.001,bout*j/m),p=lire(h,v),a=lire(h+.05,v),b=lire(h,v+.05),u=[a[0]-p[0],a[1]-p[1],a[2]-p[2]],w=[b[0]-p[0],b[1]-p[1],b[2]-p[2]];let N=[w[1]*u[2]-w[2]*u[1],w[2]*u[0]-w[0]*u[2],w[0]*u[1]-w[1]*u[0]];const l=hypot(...N)||1;N=j?N.map(k=>k/l):[0,1,0];V9.push({p,N})}
  const tons=K.map(()=>r(.88,1.09)),w=n+1,E9=V9.map(({p,N})=>mousse<=0?0:clamp((N[1]*1.25+.30*sin(p[0]/R0*3.1+q[1])*cos(p[2]/R0*2.7+q[0])+.10*sin(p[0]/R0*11+p[2]/R0*9)-1.22+mousse*.85)*2.4)*clamp((N[1]-.30)*4)),vert=0x7f9446
  const f=M.n;V9.forEach(({p,N},k)=>{M.color(mixColor(c,vert,min(.80,E9[k]*1.5)));M.vert(x+p[0],y+p[1],z+p[2],...N,p[0]*1.1+p[2]*.7,p[1]*1.2+p[2]*.3,17,0,0,tons[p[3]]*mix(.60,1,ease((p[1]/H+.10)/.42))*(1+.10*N[1]))})
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=f+j*w+i,b=a+w;if(j)M.tri(a,b,a+1);M.tri(a+1,b,b+1)}
  if(mousse>0){const t9=.034*min(1,R0),g=M.n;V9.forEach(({p,N},k)=>{const o=t9*(E9[k]*1.3-.42),e=E9[k];M.color(mixColor(c,vert,min(1,e*1.5+.06)));M.vert(x+p[0]+N[0]*o,y+p[1]+N[1]*o,z+p[2]+N[2]*o,N[0],N[1]+.35*e,N[2],p[0]*1.3,p[2]*1.3,8,0,0,mix(tons[p[3]]*(1+.10*N[1]),1.12,e))});for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*w+i,b=a+w;if(max(E9[a],E9[a+1],E9[b],E9[b+1])<.40)continue;if(j)M.tri(g+a,g+b,g+a+1);M.tri(g+a+1,g+b,g+b+1)}}
 },
 pierre13(M,x,y,z,l,h,p,c,graine,ry=0,o={}){
  const r=dice(graine*37+5),net=o.net||0,j=(a,b)=>mix(r(a,b),1,net),k=.135*min(l,h,p)*r(.8,1.3),A=[],q=[r(9),r(9)],ton=r(.90,1.08);for(let i=0;i<8;i++)A.push([(i&1?1:-1)*l/2*j(.86,1.02),(i&2?1:-1)*h/2*j(.82,1.03),(i&4?1:-1)*p/2*j(.87,1.02)])
  M.at(x,y,z,ry,()=>{M.color(c);const V9={},F9=[[0,1,2],[0,-1,2],[1,1,0],[1,-1,0],[2,1,1],[2,-1,1]],s9=(i,e)=>i&(1<<e)?1:-1
   for(let i=0;i<8;i++)for(let e=0;e<3;e++){const u=A[i].map((v,g)=>g===e?v:v-s9(i,g)*k),N=[0,1,2].map(g=>g===e?s9(i,g):s9(i,g)*.24),a=e===0?[u[2],u[1]]:e===1?[u[0],u[2]]:[u[0],u[1]];V9[i+','+e]=M.vert(...u,...N,a[0]+q[0],a[1]+q[1],17,0,0,ton*(e===1&&s9(i,1)>0?1.07:mix(.72,1,clamp(u[1]/h+.5))))}
   const face=(L,n)=>{const [a,b,d]=L.map(i=>[M.P[i*3],M.P[i*3+1],M.P[i*3+2]]),m=M.m,N=[(b[1]-a[1])*(d[2]-a[2])-(b[2]-a[2])*(d[1]-a[1]),(b[2]-a[2])*(d[0]-a[0])-(b[0]-a[0])*(d[2]-a[2]),(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])],g=[m[0]*n[0]+m[1]*n[1]+m[2]*n[2],m[4]*n[0]+m[5]*n[1]+m[6]*n[2],m[8]*n[0]+m[9]*n[1]+m[10]*n[2]],bon=N[0]*g[0]+N[1]*g[1]+N[2]*g[2]>0;for(let i=1;i<L.length-1;i++)bon?M.tri(L[0],L[i],L[i+1]):M.tri(L[0],L[i+1],L[i])}
   for(let e=0;e<3;e++)for(const s of [-1,1]){const [u,v]=[0,1,2].filter(g=>g!==e),b=s>0?1<<e:0;if(e===1&&s<0)continue;face([b,b|1<<u,b|1<<u|1<<v,b|1<<v].map(i=>V9[i+','+e]),[0,1,2].map(g=>g===e?s:0))}
   for(let e=0;e<3;e++){const [u,v]=[0,1,2].filter(g=>g!==e);for(const a of [0,1])for(const b of [0,1]){const i=a<<u|b<<v,j=i|1<<e;if(!a&&u===1||!b&&v===1)continue;face([V9[i+','+u],V9[j+','+u],V9[j+','+v],V9[i+','+v]],[0,1,2].map(g=>g===e?0:s9(i,g)))}}
   for(let i=0;i<8;i++)if(i&2)face([V9[i+',0'],V9[i+',1'],V9[i+',2']],[0,1,2].map(g=>s9(i,g)))},{rz:r(-.035,.035)*(1-net)+(o.rz||0),rx:r(-.035,.035)*(1-net)+(o.rx||0)})},
 muretSec13(M,x0,x1,z,sol,graine,{h=.60,e=.46}={}){
  const r=dice(graine*19+7),tons=[0xb9aa92,0xa89a84,0xc7b99f,0x9d907c,0xb3a089],ton=()=>tons[floor(r(5))],g=()=>floor(r(9999)),hc=.23,lits=3,hl=(h-hc*.62)/lits,pris=Array.from({length:lits},()=>[])
  {M.color(0x57493c);const n=max(2,Math.round((x1-x0)/.6)),f=M.n;for(let i=0;i<=n;i++){const X=mix(x0+.10,x1-.10,i/n),Z=z(X),y=sol(X,Z);for(const [q,v,nz] of [[-.34,-.15,-1],[-.30,h-hc*.7,-1],[.30,h-hc*.7,1],[.34,-.15,1]])M.vert(X,y+v,Z+q*e,0,v>0?.6:0,nz,X,v,17,0,0,.62)}for(let i=0;i<n;i++)for(let k=0;k<3;k++){const a=f+i*4+k,b=a+4;M.tri(a,a+1,b);M.tri(a+1,b+1,b)}}
  for(let k=0;k<lits;k++){let x=x0+(k%2?-.06:.04);while(x<x1-.10){const b=pris[k].find(q=>q[1]>x+.01),libre=(b?b[0]:x1+.06)-x;if(libre<.10){x=b?b[1]:x1;continue}const grosse=k<lits-1&&libre>.6&&r()<.15;let l=grosse?r(.40,.58):r(.22,.50);if(libre-l<.16)l=libre;const X=x+l/2,Z=z(X)+r(-.018,.018),H9=hl*(grosse?2:1),y=sol(X,Z);craft.pierre13(M,X,y-.075+hl*k+H9/2,Z,l+.022,H9*r(1.08,1.20)+(k?0:.03),e*(1-.06*k)*r(.95,1.07),ton(),g(),r(-.05,.05));if(grosse)pris[k+1].push([x,x+l]);x+=l}}
  for(let x=x0-.02,i=0;x<x1;i++){const l=r(.085,.165),X=x+l/2,Z=z(X)+r(-.015,.015),H9=hc*r(.82,1.16),y=sol(X,Z)+h-hc*.62-.03;craft.pierre13(M,X,y+H9/2,Z,l*1.10,H9,e*r(.90,1.06),ton(),g(),r(-.04,.04),{rz:-.13+r(-.05,.05)});if(r()<.16)M.at(X,y+H9-.012,Z+r(-.10,.10),r(tau),()=>craft.mousse13(M,r(.09,.15),g()));x+=l}},
 mousse13(M,R0,graine){const r=dice(graine*7+1),n=9,q=r(9);M.color(0x86a04a);const c=M.vert(0,R0*.17,0,0,1,0,0,0,8,0,0,1.12),f=M.n;for(const [k,y] of [[.58,.13],[1,-.05]])for(let i=0;i<n;i++){const a=tau*i/n,s=R0*k*(1+.20*sin(a*2+q)+.12*cos(a*3-q));M.vert(s*sin(a),R0*y,s*cos(a),sin(a)*k,1.1,cos(a)*k,s*sin(a),s*cos(a),8,0,0,k<1?1.05:.72)}for(let i=0;i<n;i++){const j=(i+1)%n;M.tri(c,f+i,f+j);M.tri(f+i,f+n+i,f+j);M.tri(f+j,f+n+i,f+n+j)}},
 laine13(M,o,ray,n,q9,graine,c,garde){const r=dice(graine*23+9),ombre=mixColor(c,0x9a8464,.50),axe=ray.indexOf(max(...ray)),L9=ray[axe],m9=(ray[0]+ray[1]+ray[2]-L9)/2,K=48,cumul=[0];for(let i=1;i<=K;i++){const v=(i-.5)*PI/K;cumul.push(cumul[i-1]+sin(v)*hypot(L9*sin(v),m9*cos(v)))}
  for(let i=0,j=1;i<n;i++){const but=(i+.5)/n*cumul[K];while(cumul[j]<but)j++;const v=(j-1+(but-cumul[j-1])/(cumul[j]-cumul[j-1]))*PI/K,a=i*2.39996+r(-.10,.10),p=[sin(v)*sin(a),sin(v)*cos(a)],d=axe===2?[p[0],p[1],cos(v)]:axe===1?[p[0],cos(v),p[1]]:[cos(v),p[0],p[1]];if(garde&&!garde(...d))continue
  let N=d.map((v,e)=>v/ray[e]);const l=hypot(...N);N=N.map(v=>v/l);const P=d.map((v,e)=>o[e]+v*ray[e]),u=abs(N[1])>.9?[1,0,0]:(()=>{const k=hypot(N[0],N[2]);return [N[2]/k,0,-N[0]/k]})(),w=[N[1]*u[2]-N[2]*u[1],N[2]*u[0]-N[0]*u[2],N[0]*u[1]-N[1]*u[0]],R9=q9*r(.86,1.18),b=q9*r(.30,.62),k0=r(.94,1.05),ph=r(tau)
  const pt=(h,q,e)=>P.map((v,g)=>v+(u[g]*cos(h)+w[g]*sin(h))*q+N[g]*e),nn=(h,k)=>N.map((v,g)=>v+(u[g]*cos(h)+w[g]*sin(h))*k);M.color(c);const f=M.vert(...pt(0,0,b),...N,(P[0]+P[1])*3.4,(P[2]+P[1]*.4)*3.4,8,0,0,1.12*k0),n6=5,g1=M.n;for(let j=0;j<n6;j++){const h=ph+j*tau/n6;M.vert(...pt(h,R9*.62,b*.66),...nn(h,.42),(P[0]+P[1]+.06*sin(h))*3.4,(P[2]+P[1]*.4+.06*cos(h))*3.4,8,0,0,1.04*k0)}M.color(ombre);const g2=M.n;for(let j=0;j<n6;j++){const h=ph+j*tau/n6+.31;M.vert(...pt(h,R9*1.12,-b*.42),...nn(h,.62),(P[0]+P[1]+.12*sin(h))*3.4,(P[2]+P[1]*.4+.12*cos(h))*3.4,8,0,0,.92)}
  for(let j=0;j<n6;j++){const e=(j+1)%n6;M.tri(f,g1+j,g1+e);M.tri(g1+j,g2+j,g1+e);M.tri(g1+e,g2+j,g2+e)}}},
 mouton13(M,graine,{broute=false,clair=false,fin=1}={}){
  const r=dice(graine*71+3),peau=clair?0xe6d5bb:0x40342f,corne=0x231b19,laine=mixColor(0xf6eeda,0xe2cda4,r(.55))
  for(const [x,z] of [[-.145,-.27],[.145,-.27],[-.15,.28],[.15,.28]]){const dz=r(-.04,.04),pt=[[.030,.0,corne,-.012],[.033,.022,corne,-.010],[.024,.050,corne,-.004],[.0195,.066,peau,0],[.0185,.150,peau,.002],[.0265,.195,peau,-.006],[.0235,.235,peau,0],[.034,.33,peau,.004],[.062,.44,peau,.012]],n=fin?6:4,f=M.n;pt.forEach(([q,y,c,e],j)=>{M.color(c);for(let i=0;i<=n;i++){const h=i*tau/n;M.vert(x+q*sin(h),y,z+dz*(1-y/.44)+e+q*1.15*cos(h),sin(h),j<2?-.1:.12,cos(h),i*.05,y,0,0,0,mix(.78,1,clamp(y/.2)))}});for(let j=0;j<pt.length-1;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,b=a+n+1;M.tri(a,a+1,b);M.tri(a+1,b+1,b)}}
  M.ball(0,.585,.01,.235,.225,.41,mixColor(laine,0x9a8464,.50),8,10)
  craft.laine13(M,[0,.60,.01],[.262,.245,.445],fin?118:44,fin?.088:.142,graine,laine);craft.laine13(M,[0,.50,.475],[.042,.10,.045],fin?6:4,fin?.054:.066,graine+5,laine)
  const [cy,cz,ty,tz,rx]=broute==='foin'?[.615,-.520,.700,-.690,.72]:broute?[.415,-.555,.262,-.665,1.10]:[.735,-.455,.835,-.60,.42]
  craft.laine13(M,[0,(.62+cy)/2+.02,(-.36+cz)/2],[.170,.180,.155],fin?26:12,fin?.084:.122,graine+9,laine);craft.laine13(M,[0,cy+(broute===true?.01:.03),cz],[.125,.140,.118],fin?20:9,fin?.073:.105,graine+13,laine)
  M.at(0,ty,tz,0,()=>{const n=10,S9=[[.05,.074,.086,.012],[.0,.080,.092,.008],[-.055,.074,.083,.0],[-.105,.058,.062,-.008],[-.150,.047,.049,-.014],[-.182,.040,.041,-.018],[-.200,.022,.024,-.020]],f=M.n;S9.forEach(([z,a,b,dy],j)=>{for(let i=0;i<=n;i++){const h=i*tau/n,pz=j<2?.15:j>4?-1.1:-.28;M.color(j>4?mixColor(peau,clair?0xc98f80:0x15100f,.55):peau);M.vert(a*sin(h),dy+b*cos(h),z,sin(h),cos(h),pz,h*.06,z,0,0,0,.90+.16*cos(h))}});for(let j=0;j<S9.length-1;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,b=a+n+1;M.tri(a,a+1,b);M.tri(a+1,b+1,b)}{M.color(mixColor(peau,0x15100f,.55));const o=M.vert(0,-.021,-.204,0,0,-1,0,0,0),g=f+6*(n+1);for(let i=0;i<n;i++)M.tri(o,g+i,g+i+1)}
   for(const s of [-1,1]){M.ball(s*.017,-.010,-.198,.0062,.0085,.006,0x0f0b0a,0,5);M.ball(s*.0685,.030,-.052,.0125,.0145,.0165,0xd99a3a,0,7);M.ball(s*.0795,.030,-.054,.0035,.0045,.0095,0x120d0c,0,5)
    M.at(s*.070,.045,.015,s*.30,()=>{M.ball(s*.062,0,0,.070,.014,.032,peau,0,9);M.ball(s*.060,.004,-.008,.048,.012,.018,clair?0xd9a08e:0x6d5048,0,7)},{rz:s*-.42})}
   craft.laine13(M,[0,.075,.030],[.062,.042,.060],fin?10:6,fin?.048:.060,graine+17,laine,(x,y)=>y>-.35)},{rx:-rx})},
 pieu13(M,x,y,z,h,R0,graine,c=0x8a6340){const r=dice(graine*61+17),px=r(-.035,.035),pz=r(-.035,.035),n=8,K=Array.from({length:n},()=>r(.84,1.14)),H=[-.22,.10,h*.55,h-.05],B=[1.10,1.02,.96,.92];M.color(mixColor(c,r()<.5?0x5e4430:0xb08c62,r(.05,.40)));const f=M.n,ou=r(3);H.forEach((v,j)=>{for(let i=0;i<=n;i++){const a=tau*i/n,k=R0*K[i%n]*B[j],coupe=j===3?.045*sin(a+graine):0;M.vert(x+px*v+k*sin(a),y+v+coupe,z+pz*v+k*cos(a),sin(a),.05,cos(a),v+ou,a*R0*1.2,3,0,0,mix(.56,1,ease((v+.05)/.40)))}})
  const w=n+1;for(let j=0;j<3;j++)for(let i=0;i<n;i++){const a=f+j*w+i,b=a+w;M.tri(a,a+1,b);M.tri(a+1,b+1,b)}M.color(mixColor(c,0xd9b27c,.55));const o=M.vert(x+px*h,y+h+.012,z+pz*h,0,1,0,0,0,13,0,0,1),g=M.n;for(let i=0;i<=n;i++){const a=tau*i/n,k=R0*K[i%n]*.92;M.vert(x+px*(h-.05)+k*sin(a),y+h-.05+.045*sin(a+graine),z+pz*(h-.05)+k*cos(a),.25*sin(a),1,.25*cos(a),k*sin(a),k*cos(a),13)}for(let i=0;i<n;i++)M.tri(o,g+i,g+i+1)},
 perche13(M,A,B,R0,graine,c=0x9a7048,ploie=.03){const r=dice(graine*43+9),n=6,N9=5,K=Array.from({length:n},()=>r(.80,1.16)),d=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],L=hypot(...d),t9=d.map(v=>v/L),u=[t9[2],0,-t9[0]],lu=hypot(...u)||1;u[0]/=lu;u[2]/=lu;const w=[t9[1]*u[2]-t9[2]*u[1],t9[2]*u[0]-t9[0]*u[2],t9[0]*u[1]-t9[1]*u[0]],s0=w[1]<0?-1:1,ton=mixColor(c,r()<.5?0x6a4a30:0xc49a68,r(.05,.38)),serp=r(-.022,.022),ou=r(3);M.color(ton);const f=M.n
  for(let j=0;j<=N9;j++){const k=j/N9,q=R0*mix(1.06,.90,k)*(1+.05*sin(k*9+graine)),P=A.map((v,e)=>v+d[e]*k-(e===1?ploie*4*k*(1-k):0)+u[e]*serp*sin(k*PI*1.7));for(let i=0;i<=n;i++){const a=tau*i/n,g=q*K[i%n],cu=cos(a)*g,sv=sin(a)*g*.80*s0,nx=u[0]*cos(a)+w[0]*sin(a)*s0,ny=u[1]*cos(a)+w[1]*sin(a)*s0,nz=u[2]*cos(a)+w[2]*sin(a)*s0;M.vert(P[0]+u[0]*cu+w[0]*sv,P[1]+u[1]*cu+w[1]*sv,P[2]+u[2]*cu+w[2]*sv,nx,ny,nz,k*L+ou,a*R0*1.3,3,0,0,.84+.18*ny)}}
  const l=n+1,P9=i=>[M.P[i*3],M.P[i*3+1],M.P[i*3+2]];let sens=1;{const a=f,b=f+1,c9=f+l,[p,q,e]=[P9(a),P9(b),P9(c9)],m=[(q[1]-p[1])*(e[2]-p[2])-(q[2]-p[2])*(e[1]-p[1]),(q[2]-p[2])*(e[0]-p[0])-(q[0]-p[0])*(e[2]-p[2]),(q[0]-p[0])*(e[1]-p[1])-(q[1]-p[1])*(e[0]-p[0])];sens=m[0]*M.N[a*3]+m[1]*M.N[a*3+1]+m[2]*M.N[a*3+2]>0?1:-1}
  for(let j=0;j<N9;j++)for(let i=0;i<n;i++){const a=f+j*l+i,b=a+l;if(sens>0){M.tri(a,a+1,b);M.tri(a+1,b+1,b)}else{M.tri(a,b,a+1);M.tri(a+1,b,b+1)}}
  M.color(mixColor(ton,0xe2bd88,.55));for(const [j,e] of [[0,-1],[N9,1]]){const Q=Array.from({length:n},(_,i)=>f+j*l+i),g=M.n;for(const i of Q){const p=M.point(0,0,0);M.vert(...local13(M,[M.P[i*3],M.P[i*3+1],M.P[i*3+2]]),t9[0]*e,t9[1]*e,t9[2]*e,cos(i)*R0,sin(i)*R0,13)}for(let i=1;i<n-1;i++)(e>0)===(sens>0)?M.tri(g,g+i,g+i+1):M.tri(g,g+i+1,g+i)}},
 auSol13(M,sol,x,z,t,fn,{l=.45,p=.26,dy=0,roule=0}={}){const c=cos(t),s=sin(t),h=(u,v)=>sol(x+u*c+v*s,z-u*s+v*c),gx=(h(l,0)-h(-l,0))/(2*l),gz=(h(0,p)-h(0,-p))/(2*p);M.at(x,(h(l,0)+h(-l,0)+h(0,p)+h(0,-p))/4+dy,z,t,fn,{rz:Math.atan(gx)+roule,rx:-Math.atan(gz)})},
 pris13(x,z,m=.30){const L=craft.lieux13,dans=([X,Z,t],a,b)=>{const p=x-X,q=z-Z;return abs(p*cos(t)-q*sin(t))<a+m&&abs(p*sin(t)+q*cos(t))<b+m},[bx,bz,bt]=L.barriere;return L.caisses.some((o,i)=>dans(o,i===1?.95:.58,.35))||L.bottes.some(o=>dans(o,.53,.27))||L.moutons.some(([X,Z,,s])=>hypot(X-x,Z-z)<.42*s+m*.4)||[-1,1].some(k=>hypot(bx+k*1.9*cos(bt)-x,bz-k*1.9*sin(bt)-z)<.40+m)||craft.clotures13.some(c=>craft.poteaux13(c).some(([X,Z])=>hypot(X-x,Z-z)<.12+m*.6))},
 poteaux13:pts=>{const S=[];for(let i=1;i<pts.length;i++){const [ax,az]=pts[i-1],[bx,bz]=pts[i],k=max(1,Math.round(hypot(bx-ax,bz-az)/2.05));for(let j=0;j<k;j++)S.push([mix(ax,bx,j/k),mix(az,bz,j/k),j])}S.push([...pts.at(-1),0]);return S},
 cloture13(M,pts,sol,graine,{h=1.02,defauts=[]}={}){
  const r=dice(graine*83+3),S=craft.poteaux13(pts).map(([x,z,j])=>[x+(j?r(-.03,.03):0),z+(j?r(-.03,.03):0)])
  S.forEach(([x,z],i)=>craft.pieu13(M,x,sol(x,z),z,h+r(-.05,.07),r(.068,.086),graine*100+i));for(let i=1;i<S.length;i++)for(const [k,y] of [[0,.40],[1,.78]]){const [ax,az]=S[i-1],[bx,bz]=S[i],l=hypot(bx-ax,bz-az)||1,o=.09/l,cote=(i+k)%2?.018:-.018,nx=(bz-az)/l*cote,nz=-(bx-ax)/l*cote,bas=defauts.includes(i)&&k,ya=sol(ax,az)+y+r(-.03,.03),yb=bas?sol(bx,bz)+.10:sol(bx,bz)+y+r(-.03,.03);craft.perche13(M,[ax-(bx-ax)*o+nx,ya,az-(bz-az)*o+nz],[bx+(bx-ax)*(bas?-.10:o)+nx+(bas?nz*14:0),yb,bz+(bz-az)*(bas?-.10:o)+nz-(bas?nx*14:0)],r(.036,.046),graine*300+i*2+k)}},
 decoupe13(M,P,e,c,{debout=false}={}){
  let aire=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length];aire+=p[0]*q[1]-q[0]*p[1]});const sens=aire>0?1:-1
  const n=P.length,mx=P.reduce((q,o)=>q+o[0],0)/n,my=P.reduce((q,o)=>q+o[1],0)/n,b=e9=>[min(...P.map(o=>o[e9])),max(...P.map(o=>o[e9]))],[u0,u1]=b(debout?1:0),[v0,v1]=b(debout?0:1);M.color(c);M.mesure((u1-u0)/2,(v1-v0)/2);const mu=M.depart(.618034)-(u0+u1)/2,mv=M.depart(.414214)-(v0+v1)/2
  ;for(const f of [-1,1]){const pt=(x,y)=>M.vert(x,y,f*e,0,0,f,(debout?y:x)+mu,(debout?x:y)+mv+f*.3,3),o=pt(mx,my),g=M.n;for(const [x,y] of P)pt(x,y);for(let i=0;i<n;i++)f*sens>0?M.tri(o,g+i,g+(i+1)%n):M.tri(o,g+(i+1)%n,g+i)}M.demi=0
  M.color(mixColor(c,0xd9b07c,.35));P.forEach((p,i)=>{const q=P[(i+1)%P.length],nx=(q[1]-p[1])*sens,ny=-(q[0]-p[0])*sens,f=M.n;for(const [o,z,v] of [[p,-e,0],[q,-e,0],[q,e,1],[p,e,1]])M.vert(o[0],o[1],z,nx,ny,0,o[0]+o[1],v*.05,13);sens>0?M.quad(f,f+1,f+2,f+3):M.quad(f,f+3,f+2,f+1)})},
 tete13(M,x,y,z,e,s,q,c=iron){M.color(c);const u=(e+1)%3,v=(e+2)%3,pt=(a,b,h)=>{const p=[x,y,z];p[u]+=a;p[v]+=b;p[e]+=s*h;return p},no=(a,b)=>{const n=[0,0,0];n[u]=a;n[v]=b;n[e]=s*.75;return n},f=M.vert(...pt(0,0,q*.5),...no(0,0),0,0,0),g=M.n;for(let i=0;i<5;i++){const h=i*tau/5;M.vert(...pt(q*sin(h),q*cos(h),0),...no(sin(h),cos(h)),0,0,0,0,0,.72)}for(let i=0;i<5;i++)s<0?M.tri(f,g+i,g+(i+1)%5):M.tri(f,g+(i+1)%5,g+i)},
 clou13(M,x,y,z,q=.012,s=-1){craft.tete13(M,x,y,z,2,s,q)},
 fleche13(M,l,s,c,graine){const r=dice(graine*29+3),e=.030,a=.205
  craft.decoupe13(M,[[-.36,-a],[l-.36-.24,-a*1.02],[l-.36,0],[l-.36-.24,a],[-.36,a*.98],[-.27,.035],[-.33,-.05]].map(([x,y])=>[x*s,y+r(-.004,.004)]),e,c);for(const [x,y] of [[-.05,.10],[.05,-.10]])for(const f of [-1,1])craft.clou13(M,x,y,f*e,.018,f)},
 pilier13(M,x,z,h,graine){
  const r=dice(graine*59+1),tons=[0xcdb898,0xbfa988,0xd8c4a2,0xb9a383],n=6,hl=h/n;M.box(x,h/2-.05,z,.52,h,.52,0x6a5a48,17,{skip:'u'})
  for(let k=0;k<n;k++){const y=hl*(k+.5),t9=()=>tons[floor(r(4))],g=()=>floor(r(9999));if(k%2)for(const s of [-1,1])craft.pierre13(M,x+s*(s>0?.166:.150),y,z,s>0?.325:.355,hl*1.03,.655,t9(),g(),0,{net:.55});else for(const s of [-1,1])craft.pierre13(M,x,y,z+s*.166,.655,hl*1.03,.335,t9(),g(),0,{net:.55})}
  craft.pierre13(M,x,h+.055,z,.84,.15,.84,0xe3d0ae,graine,0,{net:.88})},
 vantail13(M,l,graine){
  const r=dice(graine*47+5),bois=()=>mixColor(0x9a6a42,r()<.5?0x6a4a30:0xc49a68,r(.05,.40)),D=l/2,H=[[.46,.62],[.99,1.12],[1.46,1.62]]
  for(const s of [-1,1])M.box(s*(D-.07),1.03,.012,.14,1.42,.080,bois(),3,{rz:r(-.005,.005)})
  for(const [a,b] of H)M.box(0,(a+b)/2,.004,l-.285,b-a,.056,bois(),3,{rz:r(-.003,.003)})
  {const x0=-D+.16,x1=D-.16,y0=.62,y1=1.46,L=hypot(x1-x0,y1-y0),q=atan2(y1-y0,x1-x0);M.at(0,(y0+y1)/2,.052,0,()=>M.box(0,0,0,L*.985,.11,.036,bois(),3),{rz:q})}
  const n=9,pas=(l-.36)/n;for(let i=0;i<n;i++){const x=-D+.18+pas*(i+.5)+r(-.012,.012),w=.066+r(-.006,.008),y1=1.80+r(-.07,.05),y0=.36+r(-.03,.03),d=r(-.012,.012);M.at(x,0,-.045,0,()=>craft.decoupe13(M,[[-w,y0],[w,y0+r(-.02,.02)],[w,y1-.09],[d,y1],[-w,y1-.08]],.017,bois(),{debout:true}),{rz:r(-.008,.008)});for(const [a,b] of H)craft.clou13(M,x+r(-.012,.012),(a+b)/2+r(-.02,.02),-.062,.012)}
  for(const [a,b] of [H[0],H[2]]){const y=(a+b)/2;M.at(-D,y,-.067,0,()=>{craft.decoupe13(M,[[-.045,-.030],[.705,-.017],[.705,.017],[-.045,.030]],.0042,0x4a4652);craft.decoupe13(M,[[.70,-.017],[.755,-.040],[.84,0],[.755,.040],[.70,.017]],.0042,0x4a4652);for(const x of [.05,.27,.50])craft.clou13(M,x,0,-.0042,.014)});M.box(-D-.060,y,-.052,.050,.085,.050,0x3a3742,0);M.box(-D-.115,y-.034,-.052,.11,.030,.034,0x3a3742,0)}
  const maillon=(x,y,z,ry,rz,q=.030)=>M.at(x,y,z,ry,()=>{const P=[];for(let i=0;i<=10;i++){const h=i*tau/10;P.push([q*1.45*cos(h),q*.86*sin(h),0])}M.strand(P,()=>.0065,0x5a5766,0,5)},{rz}),A=[D-.09,1.29,-.075],B=[D+.10,1.33,-.085],N9=7;for(let i=0;i<N9;i++){const u=i/(N9-1);maillon(mix(A[0],B[0],u),mix(A[1],B[1],u)-.24*u*(1-u)*2.2,mix(A[2],B[2],u)-.012,i%2?PI/2:0,(u-.5)*2.1,.026)}
  for(const [x,y,z] of [A,B]){maillon(x,y-.012,z+.004,0,PI/2,.036);M.ball(x,y+.034,z+.012,.017,.017,.012,0x3a3742,0,7)}
  {const x=mix(A[0],B[0],.5),y=1.31-.24*.55-.115,z=-.104;M.strand([[x-.026,y+.02,z],[x-.026,y+.062,z],[x,y+.088,z],[x+.026,y+.062,z],[x+.026,y+.02,z]],()=>.0075,0x6d6877,0,6);M.box(x,y-.018,z,.092,.082,.034,0xb98a34,0);M.ball(x,y-.012,z-.018,.011,.011,.003,0x1d140c,0,7);M.box(x,y-.030,z-.0175,.007,.022,.003,0x1d140c,0)}},
 barriere13(M,graine){
  for(const f of [-1,1])craft.pilier13(M,f*1.9,0,2.40,graine+f);craft.vantail13(M,3.02,graine)
  for(const f of [-1,1]){for(let i=0;i<5;i++)craft.pieu13(M,f*(2.62+i*.56),0,0,1.46+.05*sin(i*2.3+f),.070,graine*10+i+f*7);for(const y of [.62,1.12])craft.perche13(M,[f*2.24,y,.030],[f*5.06,y+.03*f,.030],.044,graine*20+floor(y*9)+f,0x9a7048,.012)}}
})
function local13(M,[X,Y,Z]){const m=M.m,x=X-m[3],y=Y-m[7],z=Z-m[11],q=1/(M.s*M.s);return [(m[0]*x+m[4]*y+m[8]*z)*q,(m[1]*x+m[5]*y+m[9]*z)*q,(m[2]*x+m[6]*y+m[10]*z)*q]}
{const avant=futaie.pousse;if(avant)futaie.pousse=(M,p,sol)=>{if(!p.proche||!p.nom.startsWith('rocher'))return avant(M,p,sol)
 const q=lande.lire(p.nom),R0=max(.22,q.pied*p.s*.98),H=max(.18,(q.haut-.12)*p.s*1.04),mer=p.x>lande.rive(p.z)-6
 for(const L of craft.clotures13)for(let i=1;i<L.length;i++){const [ax,az]=L[i-1],[bx,bz]=L[i],l=hypot(bx-ax,bz-az),ux=(bx-ax)/l,uz=(bz-az)/l,s=(p.x-ax)*ux+(p.z-az)*uz,d=(p.x-ax)*uz-(p.z-az)*ux,trop=R0*1.45+.16-abs(d);if(s<-R0||s>l+R0||trop<=0)continue;const c=d<0?-1:1;p.x+=uz*c*trop;p.z-=ux*c*trop;p.y=sol(p.x,p.z);for(let k=0;k<6;k++)p.y=min(p.y,sol(p.x+R0*sin(k*PI/3),p.z+R0*cos(k*PI/3)));p.y-=.12*p.s}
 const g=floor(abs(p.x*31+p.z*17))+1,ici=hypot(p.x-24,p.z-25)<13,o={mousse:mer?.10:.40,c:mer?0x9f958a:0xb3a692,...ici?{}:{n:11,m:7}},r=dice(g*7+3);craft.roc13(M,p.x,p.y+.12*p.s,p.z,R0*.92,max(H,R0*.78),g,o)
 for(let i=0,a=r(tau);i<2;i++,a+=r(1.7,3.2)){const q9=R0*r(.24,.40),x=p.x+sin(a)*(R0*1.02+q9*.7),z=p.z+cos(a)*(R0*1.02+q9*.7);if(!craft.clotures13.some(L=>craft.poteaux13(L).some(([X,Z])=>hypot(X-x,Z-z)<q9+.16)))craft.roc13(M,x,sol(x,z)-.02,z,q9,q9*r(.6,.9),g+i*5+2,{...o,n:ici?11:7,m:ici?7:5})}return true}}
//@@ verger.js
'use strict'
{
 const gris=(M,h,r,c,d)=>{M.strand([[0,-.25,0],[.02*d,h*.18,.01*d],[-.03*d,h*.40,.03*d],[.02*d,h*.62,-.02*d]],u=>r*(u<.08?1.45:mix(1.06,.52,u)),c,grain.ecorce,9)}
 futaie.leger=(M,{h=5.4,l=1.95,c=0x74a83e,bois=0x8f7055,graine=1})=>{
  const g=dice(graine+21),a0=g(tau),masse=(x,y,z,R,n,k)=>futaie.touffe(M,x,y,z,R,{c:k,n,nf:0,plat:.90,graine:floor(g(9999)),sway:.016}),ton=u=>new T.Color(c).lerp(new T.Color(u>0?0xcfdc62:0x2a5a2e),abs(u)).getHex()
  gris(M,h,.24,bois,g(-1,1))
  for(let i=0;i<4;i++){const a=a0+i*tau/4+g(-.2,.2),d=l*g(.50,.58),x=d*sin(a),z=d*cos(a),y=h*g(.555,.625);M.strand([[0,h*(.34+.03*i),0],[x*.5,h*.47,z*.5],[x*.92,y-.05*h,z*.92]],u=>.105*mix(1,.45,u),bois,grain.ecorce,5);masse(x,y,z,l*g(.52,.58),10,ton(-g(.05,.20)))}
  for(let i=0;i<2;i++){const a=a0+.4+i*PI+g(-.3,.3),d=l*g(.26,.33);masse(d*sin(a),h*g(.735,.785),d*cos(a),l*g(.48,.54),10,ton(g(-.04,.10)))}
  masse(g(-.10,.10),h*.885,g(-.10,.10),l*.42,10,ton(.16))
 }
 const verts=[0x74a83e,0x82b246,0x63953a],ors=[0xe6a634,0xe08a34],avant=futaie.pousse
 futaie.pousse=(M,p,sol)=>{
  if(!p.leger||!layered)return avant(M,p,sol)
  const m=/^(chene|bouleau|sapin)(\d?)/.exec(p.nom);if(!m)return avant(M,p,sol);const graine=floor(abs(p.x*37+p.z*91))%9973,k=+m[2]||graine%3,T1=M.tone;M.tone=1.10*p.teinte
  M.at(p.x,p.y,p.z,p.rot,()=>m[1]==='sapin'?futaie.sapin(M,{h:5.1+(k%2)*1.35,l:1.42,graine,c:k%2?0x3b7549:0x437f4e}):futaie.leger(M,m[1]==='bouleau'?{h:5.7,l:1.5,c:ors[k%2],bois:0xe4dccf,graine}:{h:5.3,l:1.95,c:verts[k%3],graine}),{s:p.s});M.tone=T1;return true
 }
 futaie.colline=L=>{
  for(const [x,z] of [[-74.2,57.4],[-80,56.9],[-79.9,62.7]]){const i=L.plants.findIndex(p=>hypot(p.x-x,p.z-z)<.9);if(i>=0)L.plants.splice(i,1)}
  for(const [nom,x,z,s,r] of [['chene1m',-103.2,51.6,1.22,.4],['chene0m',-101.0,41.4,1.15,2.2],['sapin1m',-106.4,46.8,1.25,1.1],['chene2m',-104.6,66.2,1.20,3.0],['chene1m',-100.4,79.6,1.10,5.1]])L.planter(nom,x,z,s,r)
  for(const p of L.plants){const dx=-48-p.x,dz=p.z-56.7,d=hypot(dx,dz);if(dx<4||d>92||abs(atan2(dz,dx))>.98||!/^(chene|bouleau|sapin)/.test(p.nom))continue
   const cime=(p.y+p.haut-1.6)/d;let cache=false;for(let i=5;i<40&&!cache;i++){const u=i/41;cache=(L.sol(-48-dx*u,56.7+dz*u)-1.6)/(d*u)>cime}p.leger=!cache}
 }
}
//@@ alentours.js
'use strict'
const coqueRive=(M,L,W,H,c,rim,deck)=>{
 M.color(c);const n=16,m=6,first=M.n;for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const u=i/n*2-1,v=j/m,w=W*sqrt(max(0,1-abs(u)**2.6)),a=v*PI,y=H*(1+.42*u*u)-H*1.32*sin(a)*(1-.25*u*u);M.vert(-cos(a)*w*(.62+.38*abs(cos(a))),y,u*L,-cos(a),-sin(a)*.6,u*.7,u*L,v*3,11,0,0,mix(.66,1,abs(cos(a))))}
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=first+i*(m+1)+j,b=a+m+1;M.tri(a,b,a+1);M.tri(a+1,b,b+1);M.tri(a,a+1,b);M.tri(a+1,b+1,b)}
 for(const s of [-1,1])for(let i=0;i<n;i++){const p=k=>{const u=k/n*2-1;return [s*W*sqrt(max(0,1-abs(u)**2.6)),H*(1+.42*u*u),u*L]},a=p(i),b=p(i+1);M.box((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,.09+i%2*.03,.12+i%2*.03,hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])+.05,rim,3,{ry:atan2(b[0]-a[0],b[2]-a[2]),rx:-atan2(b[1]-a[1],hypot(b[0]-a[0],b[2]-a[2]))})}
 M.color(deck);const d=M.n;for(let i=0;i<=n;i++)for(const s of [1,-1]){const u=i/n*2-1;M.vert(s*W*.94*sqrt(max(0,1-abs(u)**2.6)),H*.52,u*L*.97,0,1,0,u*L,s*W,11,0,0,.9)}for(let i=0;i<n;i++){const a=d+i*2;M.tri(a,a+1,a+2);M.tri(a+1,a+3,a+2)}
}
const lande=(()=>{
 const hasard=(i,j,s)=>{let n=Math.imul(i,374761393)+Math.imul(j,668265263)+Math.imul(s,69069);n=Math.imul(n^n>>>13,1274126177);return ((n^n>>>16)>>>0)/4294967295}
 const nappe=(x,z,k,s)=>{x/=k;z/=k;const i=Math.floor(x),j=Math.floor(z),p=x-i,q=z-j,P=p*p*(3-2*p),Q=q*q*(3-2*q);return 2*mix(mix(hasard(i,j,s),hasard(i+1,j,s),P),mix(hasard(i,j+1,s),hasard(i+1,j+1,s),P),Q)-1}
 const plis=(x,z,k,s,n=3)=>{let t=0,w=0,a=1;for(let i=0;i<n;i++){t+=a*nappe(x+37*i,z-19*i,k/2**i,s+i);w+=a;a*=.5}return t/w}
 const pente=(a,b,x)=>ease((x-a)/(b-a)),ligne=(T,x)=>{if(x<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(x<=T[i][0])return mix(T[i-1][1],T[i][1],pente(T[i-1][0],T[i][0],x));return T.at(-1)[1]}
 const boite=(x,z,X,Z,w,d)=>max(abs(x-X)-w,abs(z-Z)-d)
 const cote=[[-210,262],[-140,188],[-78,118],[-34,74],[-10,53],[14,45],[34,39.4],[44,37],[92,37],[108,47],[128,76],[162,136],[230,222]],rive=z=>ligne(cote,z)+1.3*nappe(z,3,9,41)
 const trace=[[6.2,33.6],[12.6,33.9],[18.4,32.7],[24,29.3],[28.8,24],[33,16],[36,7],[37.6,-3],[41.4,-14],[47,-26],[47.6,-40],[41,-54],[33.6,-68],[32.6,-86],[27.4,-103],[30,-122],[22,-146]]
 const pas=(()=>{const Q=[trace[0],...trace,trace.at(-1)],out=[];for(let k=1;k<Q.length-2;k++)for(let i=0;i<8;i++){const u=i/8,[a,b,c,d]=[0,1,2,3].map(n=>Q[k-1+n]),f=n=>.5*(2*b[n]+(c[n]-a[n])*u+(2*a[n]-5*b[n]+4*c[n]-d[n])*u*u+(3*b[n]-a[n]-3*c[n]+d[n])*u**3);out.push([f(0),f(1)])}out.push(trace.at(-1));return out})()
 const auSentier=(x,z)=>{if(x<-6||x>60||z>46)return [99,0];let best=1e9,at=0;for(let i=1;i<pas.length;i++){const [ax,az]=pas[i-1],[bx,bz]=pas[i],dx=bx-ax,dz=bz-az,u=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)),d=hypot(x-ax-u*dx,z-az-u*dz);if(d<best){best=d;at=i-1+u}}return [best,at]}
 const bati=(x,z,R=29.6)=>min(hypot(x,z)-R,max((hypot(x/.86,z-60)-36)*.9,min(x-9.4,45.4-z,7)),boite(x,z,-40,70,13.6,19.5),boite(x,z,47,69,18.6,21.2))
 const buttes=[[-16,-76,22,21],[-62,-70,26,29],[49,-66,21,21],[60,-37,11,14],[25,-122,13,27],[-6,-128,19,24],[-86,-28,20,26],[-84,24,14,21],[-96,62,14,18],[-36,140,15,26],[20,150,14,26],[66,152,9,20]]
 function nature(x,z){
  const r=hypot(x,z);let h=.7+1.0*plis(x,z,24,3)+.3*nappe(x,z,7,5)
  for(const [X,Z,H,W] of buttes)h+=H*Math.exp(-((x-X)**2+(z-Z)**2)/(W*W))*(1+.2*plis(x,z,17,7,2))
  h+=17*pente(112,172,r)*(1+.4*plis(x,z,38,13))
  const large=x-rive(z),falaise=pente(-6,-34,z)*pente(-96,-60,z);h=mix(h,max(h,5.5+2.2*plis(x,z,14,23)),falaise*pente(-17,-5,large)*(1-pente(-4,0,large)))
  return mix(h,-4.2,mix(pente(-8,7,large),pente(-2.6,1.4,large),falaise))
 }
 function brut(x,z){
  const m=bati(x,z),fond=x>26&&z>44?-4.6:x>12?-3:-.4,quai=ground(x,z);let h=nature(x,z);h*=pente(1,15,m)
  const [d,at]=auSentier(x,z),marche=pente(8,-6,z)
  if(d<9){const doux=mix(quai,h,pente(14,-14,z));h=mix(doux,h,pente(4.6,mix(8.4,8.95,marche),d))}
  h=mix(h,0,(1-pente(.6,3.6,hypot(x,z)-29.6))*(z<31?1:0));if(x>9&&z>30&&z<47&&x<30)h=mix(h,0,pente(36.2,38.4,z))
  if(x>27&&z>40)h=mix(h,-1.68,pente(40,46,z)*(1-pente(35.6,38,x)))
  return mix(fond,h,pente(-.7,.8,bati(x,z,28.4)))
 }
 const anneaux=[28.4,29.4,30.2,31.2,32.4,33.8,35.4,37.2,39.4,42,45,48.6,53,58,64,71,79,88,98,109,122,137,154,174],tours=[]
 for(let a=0;a<tau-1e-6;){tours.push(a);const d=a*180/PI;a+=(d>24&&d<104?1.6:d>104&&d<236?3:3.6)*PI/180}
 tours[tours.length-1]>tau-.02&&tours.pop();const nt=tours.length,nr=anneaux.length,H=new Float32Array(nr*(nt+1))
 for(let j=0;j<nr;j++)for(let i=0;i<=nt;i++){const a=i===nt?0:tours[i];H[j*(nt+1)+i]=brut(anneaux[j]*sin(a),anneaux[j]*cos(a))}
 const angle2=i=>i>=nt?tau:tours[i],coin=(i,j)=>{const a=angle2(i),r=anneaux[j];return [r*sin(a),H[j*(nt+1)+i],r*cos(a)]}
 function sol(x,z){
  const r=hypot(x,z);let a=atan2(x,z);if(a<0)a+=tau;if(r<anneaux[0]||r>anneaux[nr-1]-.01)return brut(x,z)
  let lo=0,hi=nt;while(hi-lo>1){const m=lo+hi>>1;angle2(m)<=a?lo=m:hi=m}
  const a0=angle2(lo),a1=angle2(lo+1),corde=cos((a1-a0)/2)/cos(a-(a0+a1)/2);let j=0;while(j<nr-2&&r>=anneaux[j+1]*corde)j++
  const A=coin(lo,j),B=coin(lo,j+1),C=coin(lo+1,j),D=coin(lo+1,j+1)
  for(const [P,Q,S] of [[A,B,C],[C,B,D]]){const d=(Q[2]-S[2])*(P[0]-S[0])+(S[0]-Q[0])*(P[2]-S[2]),u=((Q[2]-S[2])*(x-S[0])+(S[0]-Q[0])*(z-S[2]))/d,v=((S[2]-P[2])*(x-S[0])+(P[0]-S[0])*(z-S[2]))/d;if(u>=-1e-4&&v>=-1e-4&&u+v<=1.0002)return u*P[1]+v*Q[1]+(1-u-v)*S[1]}
  return brut(x,z)
 }
 const tons=Object.fromEntries(Object.entries({herbe:0xb9e35f,ombre:0x84ba45,sable:0xe6cd98,mouille:0xa88f68,roc:0xa89d8e,terre:0xc9ab74,sousbois:0x6f9f40,pelouse:0x86ac45}).map(([k,c])=>[k,new T.Color(c)]));let futaie=null
 const plage=(x,z)=>x>14?pente(-6.5,-3.2,x-rive(z))*(z>-8?1:pente(-26,-8,z)):0,rocher=raide=>pente(.85,1.25,raide)*.9
 function teinte(x,y,z,raide,tout=true){
  const c=tons.ombre.clone();let abri=0;futaie??=plants.filter(p=>p.haut>3);for(const p of futaie){const d=(p.x-x)**2+(p.z-z)**2;if(d<30)abri+=1-d/30}
  c.lerp(tons.herbe,clamp(.55+.75*plis(x,z,19,101)+.25*nappe(x,z,5,107)));c.lerp(tons.sousbois,min(.75,abri*.3));c.lerp(tons.pelouse,.92*pente(26,3,bati(x,z))*pente(-5,-15,x)*pente(18,32,z))
  if(tout){c.lerp(tons.terre,.55*pente(3.4,1.6,auSentier(x,z)[0]));c.lerp(tons.sable,plage(x,z))}if(y<-2.1&&x>20)c.lerp(tons.mouille,pente(-2.1,-2.5,y));return c.lerp(tons.roc,rocher(raide))
 }
 const pieces={touffe:{nom:'touffe',n:0,f:0,P:[],K:[],S:[],I:[],haut:.5,pied:.24}},lire=nom=>{
  if(pieces[nom])return pieces[nom]
  const [,n,f,u,o]=bocage.index.find(q=>q[0]===nom),b=lire.data??=(typeof atob==='function'?Uint8Array.from(atob(bocage.data),c=>c.charCodeAt(0)):new Uint8Array(require('node:buffer').Buffer.from(bocage.data,'base64')))
  const v=new DataView(b.buffer,b.byteOffset),P=new Float32Array(n*3),K=new Float32Array(n*3),S=new Float32Array(n);for(let i=0;i<n*3;i++)P[i]=v.getInt16(o+i*2,true)*u
  const c=new T.Color();for(let i=0;i<n;i++){const k=o+n*6+i*4;c.setRGB(b[k]/255,b[k+1]/255,b[k+2]/255,T.SRGBColorSpace);K[i*3]=c.r;K[i*3+1]=c.g;K[i*3+2]=c.b;S[i]=b[k+3]/255}
  const I=new Uint16Array(f*3),t=o+n*10;for(let i=0;i<f*3;i++)I[i]=n<256?b[t+i]:v.getUint16(t+i*2,true)
  let haut=0,pied=0;for(let i=0;i<n;i++){haut=max(haut,P[i*3+1]);if(P[i*3+1]<.12)pied=max(pied,hypot(P[i*3],P[i*3+2]))}
  return pieces[nom]={nom,n,f,P,K,S,I,haut,pied}
 }
 const plants=[]
 function planter(nom,x,z,s=1,rot=0,{enfouir=.12,teinte=1,ombre=true,proche=false}={}){
  const q=lire(nom),R=max(.12,q.pied*s);let y=sol(x,z);for(let i=0;i<6;i++){const a=i*PI/3;y=min(y,sol(x+R*sin(a),z+R*cos(a)))}
  const p={nom,x,z,s,rot,y:y-enfouir*s,teinte,ombre,proche,suit:nom.startsWith('buisson'),haut:q.haut*s};plants.push(p);return p
 }
 const libre=(x,z,m)=>{for(const p of plants)if(!p.bas&&(p.x-x)**2+(p.z-z)**2<m*m)return false;return true}
 function semer(){
  const r=dice(1222),raide=(x,z)=>hypot(sol(x+1.2,z)-sol(x-1.2,z),sol(x,z+1.2)-sol(x,z-1.2))/2.4
  for(const [nom,x,z,s] of [['chene0',27,35,1],['chene1',15.6,29.8,.92],['bouleau0',21.2,35.9,.86],['chene2',38.6,30.6,.98],['bouleau1',40.6,18,.94],['sapin0',29.6,10.6,.9],['sapin1',31.4,3,.88],['chene0',42.4,1.6,1.04],['bouleau0',31.8,-6.4,.92],['chene1',46,-7,1],['sapin1',35.4,-15,1],['chene2',29.4,-19,1.05],['bouleau1',-33,16,.95],['chene1',-34,5,1.08],['sapin0',-37,-6,1],['chene0',-29,-19,1.05],['sapin1',-38,20,.96]])planter(nom,x,z,s,r(tau),{proche:true})
  for(let i=0,k=0;i<900&&k<58;i++){const a=r(tau),R=r(32.2,50),x=R*sin(a),z=R*cos(a);if(bati(x,z)<1.4||auSentier(x,z)[0]<3.4||x>rive(z)-5||!libre(x,z,2.6)||raide(x,z)>.7)continue;const u=r();planter(u<.34?'buisson0':u<.62?'buisson1':u<.8?'rocher'+floor(r(3)):'touffe',x,z,u<.62?r(1,1.6):u<.8?r(.3,.75):r(.8,1.3),r(tau),{proche:true,enfouir:u<.62?.2:.12});k++}
  for(let i=0,k=0;i<500&&k<46;i++){const x=r(9,37),z=r(8,38);if(bati(x,z)<1.6||x>rive(z)-6.5||!libre(x,z,1.3)||auSentier(x,z)[0]<2.3||auSentier(x,z)[0]>6.5)continue;planter('touffe',x,z,r(.7,1.25),r(tau),{proche:true,ombre:false});k++}
  for(let i=0;i<13;i++){const z=-8-i*7.2+r(-1.5,1.5),x=rive(z)-1.6;planter('falaise'+i%3,x,z,r(.8,1.18),r(-.4,.4)+PI/2,{enfouir:1.1,ombre:false})}
  for(let i=0;i<16;i++){const z=r(-40,33),x=rive(z)+r(-2.4,2.2);planter('rocher'+i%3,x,z,r(.45,1.2),r(tau),{ombre:false,proche:z>-6})}
  for(let i=0;i<7;i++)planter('roseaux',rive(12+i*3.6)-1.5+r(-.4,.4),12+i*3.6,r(.7,1),r(tau),{ombre:false,proche:true})
  for(const [x,z,s] of [[-30,-60,1],[-26,-57,.8],[48.4,-59,1],[52.4,-55,.8],[-70,-48,1.1],[-66,-46,.85],[-1,-62,.7],[58,-58,1.05]])planter('falaise'+floor(r(3)),x,z,s,atan2(-x,-z)+r(-.4,.4),{enfouir:1})
  const boise=(x,z)=>clamp(.5+1.5*plis(x,z,30,71,3)+.45*pente(6,17,sol(x,z)))
  for(let i=0,k=0;i<9000&&k<330;i++){
   const a=r(tau),R=sqrt(r(47*47,104*104)),x=R*sin(a),z=R*cos(a);if(bati(x,z)<7||x>rive(z)-6||!libre(x,z,3.1)||r()>boise(x,z)||auSentier(x,z)[0]<4.6||raide(x,z)>1.05)continue
   const y=sol(x,z),or=Math.exp(-((x-49)**2+(z+66)**2)/900)+.35*plis(x,z,26,83),froid=.5*plis(x,z,34,91)+(y-9)*.05+(x<-20?.12:0);planter((or>.42?'bouleau'+k%2:froid>.16?'sapin'+k%2:'chene'+k%3)+'m',x,z,r(.86,1.28),r(tau),{teinte:r(.88,1.08)});k++
  }
  for(let i=0,k=0;i<9000&&k<340;i++){const a=r(tau),R=sqrt(r(104*104,171*171)),x=R*sin(a),z=R*cos(a);if(bati(x,z)<9||x>rive(z)-6||!libre(x,z,3.6)||r()>boise(x,z)||auSentier(x,z)[0]<5||raide(x,z)>1.2)continue;const u=plis(x,z,40,91);planter(u>.02?'sapin_l':u<-.42?'bouleau_l':'chene_l',x,z,r(1,1.5),r(tau),{teinte:r(.86,1.06),ombre:false});k++}
 }
 return {hasard,nappe,plis,pente,rive,pas,auSentier,bati,brut,teinte,plage,rocher,sol,anneaux,tours,H,coin,angle2,nt,nr,plants,lire,planter,semer,raide:(x,z,e=1)=>[(sol(x+e,z)-sol(x-e,z))/(2*e),(sol(x,z+e)-sol(x,z-e))/(2*e)]}
})()
lande.semer()
{const L=lande.plants;for(let i=L.length-1;i>=0;i--)if(L[i].haut<2&&[[18.32,35.20],[20.12,34.72],[21.62,34.14],[23.36,33.18],[16.92,35.98],[25.20,32.15]].some(([x,z])=>hypot(L[i].x-x,L[i].z-z)<1.25))L.splice(i,1)}
futaie.colline?.(lande)

const pays=group(land);pays.rotation.y=gateAngle
function matierePays(force=.0026){
 const m=cityMaterial(),base=m.onBeforeCompile;m.fog=false;m.userData.air=force;m.customProgramCacheKey=()=>'pays'+force
 m.onBeforeCompile=s=>{
  base?.(s);Object.assign(s.uniforms,ciel.commun)
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vLieu;varying float vFacette;').replace('#include <project_vertex>','#include <project_vertex>\nvLieu=(modelMatrix*vec4(transformed,1.)).xyz;vFacette=step(length(normal),.75);')
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vLieu;varying float vFacette;'+ciel.glsl)
   .replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nif(vFacette>.5)normal=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));')
   .replace('#include <opaque_fragment>',`outgoingLight=lointain(outgoingLight*nuage(vLieu.xz),vLieu,${force.toFixed(5)});\n#include <opaque_fragment>`)
 }
 return m
}
if(!R.software){
 const L=lande,matiere=matierePays(),{sol,pente,plis,nappe}=L,C=c=>new T.Color(c),pose=(M,p)=>{
  if(futaie.pousse(M,p,sol))return
  const q=L.lire(p.nom),c=cos(p.rot)*p.s,s=sin(p.rot)*p.s,first=M.n,k=p.teinte
  for(let i=0;i<q.n;i++){const u=q.P[i*3],v=q.P[i*3+1],w=q.P[i*3+2];M.r=q.K[i*3]*k*1.22;M.g=q.K[i*3+1]*k*1.22;M.b=q.K[i*3+2]*k*1.16;const X=p.x+u*c+w*s,Z=p.z-u*s+w*c,n=M.vert(X,p.suit?sol(X,Z)+(v-.12)*p.s:p.y+v*p.s,Z,0,1,0,0,0,0,q.S[i]*.17);M.N[n*3+1]=.5}
  for(const i of q.I)M.idx.push(first+i)
 }
 const fleurs=[0xe5473a,0xf7e9d2,0xf2b632,0x8f6fd0,0xf08fb0],touffe=(M,p)=>{const g=dice(floor(p.x*91+p.z*57)),f=pick(fleurs,floor(g(5)));M.at(p.x,p.y+.1*p.s,p.z,p.rot,()=>{for(let i=0;i<8;i++){const a=i*tau/8+g(-.3,.3),h=g(.22,.42),d=g(.1,.22),w=.045;M.sheet([[.05*sin(a)-w*cos(a),0,.05*cos(a)+w*sin(a)],[.05*sin(a)+w*cos(a),0,.05*cos(a)-w*sin(a)],[(.05+d)*sin(a),h,(.05+d)*cos(a)]],i%3?0x79ad3f:0x95c64c,0,{sway:.05,upright:true})}for(let i=0;i<4;i++){const a=i*1.7+g(.6),d=g(.06,.26),h=g(.3,.55),x=d*sin(a),z=d*cos(a);M.box(x,h/2,z,.018,h,.018,0x6f9f3c,0);M.ball(x,h,z,.075,.035,.075,f,0,5);M.ball(x,h+.03,z,.03,.025,.03,0xf6cf4a,0,4)}},{s:p.s})}
 const maille=(M,parent=pays,{cast=false,material=matiere}={})=>{const m=M.build(parent,{cast,receive:false,material});return m}
 const H0=L.H.slice(),dAvant=f=>()=>{const H1=L.H.slice();L.H.set(H0);try{f(H1)}finally{L.H.set(H1)}},morceau=f=>coulisses.file.push(dAvant(f));L.caches=[];L.proches=[]
 morceau(H1=>{const M=new Mason()
  for(let j=0;j<L.nr;j++)for(let i=0;i<=L.nt;i++){
   const [x,y,z]=L.coin(i,j),[sx,sz]=L.raide(x,z,1.4),raide=hypot(sx,sz),large=x-L.rive(z),c=L.teinte(x,y,z,raide)
   M.r=c.r;M.g=c.g;M.b=c.b;M.vert(x,y,z,-sx,1,-sz,x,z,raide>1?grain.uni:large>-3.4&&x>14?grain.sable:grain.herbe)
  }
  for(let i=0;i<H1.length;i++)M.P[i*3+1]=H1[i]
  const w=L.nt+1;for(let j=0;j<L.nr-1;j++)for(let i=0;i<L.nt;i++){const a=j*w+i,b=a+w;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}
  const m=maille(M);m.receiveShadow=true;L.maillage=m})
 morceau(()=>{const M=new Mason(),P=L.pas,E=[[-1,.72,.05],[-.6,1,.07],[0,1.06,.075],[.6,1,.07],[1,.72,.05]],Q=[];for(let i=1;i<P.length;i++){const [ax,az]=P[i-1],[bx,bz]=P[i],n=max(1,Math.round(hypot(bx-ax,bz-az)/1.3));for(let k=0;k<n;k++)Q.push([mix(ax,bx,k/n),mix(az,bz,k/n),bx-ax,bz-az])}
  Q.forEach(([x,z,dx,dz],i)=>{const n=hypot(dx,dz)||1,nx=dz/n,nz=-dx/n,W=1.62-.0022*i;E.forEach(([e,k,h])=>{const f=e*W*(1+.2*nappe(x,z+e*9,1.7,53)),X=x+nx*f,Z=z+nz*f;M.color(abs(e)===1?0xb5a468:0xd8bb88);M.vert(X,max(sol(X,Z),sol(X+.3,Z),sol(X,Z+.3))+h,Z,0,1,0,X,Z,grain.sable,0,0,k)});if(i)for(let k=0;k<4;k++){const a=(i-1)*5+k,b=a+5;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}})
  L.ruban=maille(M);L.ruban.receiveShadow=true})
 const N=9,loin=Array.from({length:N},()=>new Mason()),caches=Array.from({length:N},()=>new Mason()),pres=[new Mason(),new Mason()],secteur=p=>floor((atan2(p.x,p.z)+PI)/tau*N)%N
 const cache=p=>p.y+p.haut<2.6+.142*(hypot(p.x,p.z)+7)
 morceau(()=>{
  const par=new Map();for(const M of [...loin,...caches,...pres])par.set(M,[]);for(const p of L.plants)if(p.nom!=='touffe'||!craft.pris13(p.x,p.z))par.get(p.proche?pres[p.x>12?0:1]:(cache(p)?caches:loin)[secteur(p)]).push(p)
  const planter9=(M,fin)=>dAvant(()=>{for(const p of par.get(M))(p.nom==='touffe'?touffe:pose)(M,p);fin(M)})
  coulisses.file.unshift(...loin.map(M=>planter9(M,()=>{if(M.n)maille(M)})),...caches.map(M=>planter9(M,()=>{if(!M.n)return;const m=maille(M);m.visible=false;L.caches.push(m)})),...pres.map(M=>planter9(M,()=>{const m=maille(M,pays,{cast:true});m.visible=false;L.proches.push(m)})))
 })
 morceau(()=>{const h=course.h+PI-gateAngle,ux=sin(h),uz=cos(h),P=[],U=[],I=[];for(const p of L.plants){if(!p.ombre||p.proche&&p.haut<2)continue;const long=p.haut*1.25,large=p.haut*.3+.3,n=P.length/3;for(const [u,v] of [[-.12,-1],[-.12,1],[.45,-1],[.45,1],[1,-1],[1,1]]){const x=p.x+ux*u*long+uz*v*large,z=p.z+uz*u*long-ux*v*large;P.push(x,sol(x,z)+.09+.03*p.haut*max(0,u),z);U.push((u+.12)/1.12,v*.5+.5)}I.push(n,n+1,n+2,n+1,n+3,n+2,n+2,n+3,n+4,n+3,n+5,n+4)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I)
  const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{...ciel.commun,uNight:airs.uNight},vertexShader:'varying vec2 q;varying float loin;void main(){q=uv;vec4 p=modelViewMatrix*vec4(position,1.);loin=length(p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec2 q;varying float loin;uniform float uNight;void main(){float tronc=smoothstep(.13,.05,abs(q.y-.5))*smoothstep(.62,.5,q.x),tete=smoothstep(1.,.45,length(vec2((q.x-.66)/.34,(q.y-.5)/.5)));gl_FragColor=vec4(.10,.15,.12,max(tronc*.7,tete)*.42*exp(-loin*.006)*(1.-.7*uNight));}'}));m.renderOrder=-2;pays.add(m)})
 {const M=new Mason(),vive=(x,z,k,s)=>1-abs(nappe(x,z,k,s))
  for(const [R0,h0,h1,fin,seed,c1,c2,creux,RG] of [[186,17,34,.0320,5,0x7f9a55,0x6d8a4c,34,7],[222,40,74,.0220,15,0x9b9184,0xb8ab99,48,12],[276,60,104,.0240,25,0x9f97a0,0xb7adb0,60,12]])morceau(()=>{
   const from=1.02,to=5.5,n=Math.round((to-from)/fin),P=new Float32Array((n+1)*RG*3),first=M.n
   for(let i=0;i<=n;i++){const a=from+(to-from)*i/n,x=a*R0,bord=pente(from,from+.62,a)*pente(to,to-.5,a),cime=mix(h0,h1,clamp(.5+.62*plis(a*46,seed,9,seed,3)))*mix(.01,1,bord)*(.90+.17*vive(x,seed*5,9.5,seed+2)+.07*vive(x,seed*9,3.6,seed+4))
    for(let j=0;j<RG;j++){const u=j/(RG-1),bas=1-u,tord=11*nappe(x*.6,bas*30,16,seed+6)*bas,eperon=vive(x+tord,bas*9,17,seed+1),fil=vive(x+tord*1.4,bas*16+40,6.2,seed+3),r=R0-bas*creux+3.6*nappe(x,bas*40,11,seed+5)*sin(PI*u)
     const y=j===0?-8:cime*u**mix(2.05,.92,eperon)*(1+.30*(fil-.62)*sin(PI*min(1,u*1.12))*(j<RG-1?1:.25))-9*(1-bord)**4*bas,k=(i*RG+j)*3;P[k]=r*sin(a);P[k+1]=y;P[k+2]=r*cos(a)}}
   for(let i=0;i<=n;i++)for(let j=0;j<RG;j++){const k=(i*RG+j)*3,g=(max(0,i-1)*RG+j)*3,d=(min(n,i+1)*RG+j)*3,b=(i*RG+max(0,j-1))*3,h=(i*RG+min(RG-1,j+1))*3,ax=P[d]-P[g],ay=P[d+1]-P[g+1],az=P[d+2]-P[g+2],bx=P[h]-P[b],by=P[h+1]-P[b+1],bz=P[h+2]-P[b+2]
    let X=ay*bz-az*by,Y=az*bx-ax*bz,Z=ax*by-ay*bx;const l=(Y<0?-1:1)/(hypot(X,Y,Z)||1);X*=l;Y*=l;Z*=l;const y=P[k+1],a=P[k],c9=P[k+2],q=clamp(.5+.5*sin(y*.62+1.6*nappe(a+c9,y,14,seed))),doux=pente(.30,.62,Y+.10*nappe(a,c9,9,seed+8)),neige=pente(54,68,y+7*nappe(a,c9,16,seed+9))*mix(.35,1,doux)
    const c=C(c1).lerp(C(c2),q);c.multiplyScalar(mix(.80,1.05,doux));if(seed>5)c.lerp(C(0x86a054),.62*pente(36,12,y)*doux);else c.lerp(C(0x9a8f78),.45*(1-doux));c.lerp(C(0xffffff),neige*.94);M.r=c.r;M.g=c.g;M.b=c.b
    const N=hypot(X*1.7,Y+.05,Z*1.7);M.vert(P[k],y,P[k+2],X*1.7/N,(Y+.05)/N,Z*1.7/N,0,0,0,0)}
   for(let i=0;i<n;i++)for(let j=0;j<RG-1;j++){const a=first+i*RG+j,b=a+RG;P[(i*RG+j)*3+1]+P[((i+1)*RG+j+1)*3+1]>P[(i*RG+j+1)*3+1]+P[((i+1)*RG+j)*3+1]?(M.tri(a,a+1,b+1),M.tri(a,b+1,b)):(M.tri(a,a+1,b),M.tri(a+1,b+1,b))}})
  morceau(()=>{L.monts=maille(M,pays,{material:matierePays(.0018)})})}
 morceau(()=>{const M=new Mason(),x0=-7,z0=-126;let bas=1e9;for(const [x,z] of [[-7,0],[7,0],[0,0],[-6,4],[6,4],[0,-4]])bas=min(bas,sol(x0+x,z0+z));M.at(x0,bas-.6,z0,.12+PI,()=>{const w=0xe9d3b0,t=0x4f74a4;for(const [x,z,h,r,c] of [[0,0,15,2.4,t],[-5.4,1,10,1.8,t],[5.4,1,11,1.8,0xb5532f],[-9,3.4,7,1.5,0xb5532f],[9.4,3.2,7.4,1.5,t],[3,3.4,17.5,1.3,t]]){M.lathe(x,0,z,[[r+.25,-3],[r,.6],[r,h],[r+.4,h+.3],[r+.4,h+1]],w,grain.pierre,9);M.lathe(x,h+1,z,[[r+.6,-.1],[r*.55,r*1.6],[.05,r*3.3]],c,grain.tuile,9);M.sheet([[x,h+1+r*3.2,z],[x+1.6,h+.7+r*3.2,z],[x,h+.4+r*3.2,z]],0xc52323,9);for(const a of [-.7,.5])M.box(x+r*sin(a),h*.7,z-r*cos(a),.5,1.3,.2,0x4a3a44,0,{ry:-a})}M.box(0,2.4,2,18,8,1.6,w,grain.pierre);M.box(0,4.4,4,10,11,5,w,grain.pierre);for(let i=-8;i<=8;i++)M.box(i*1.06,6.7,1.8,.6,.8,.7,w,grain.pierre);M.sheet([[1.2,-1,1.1],[-1.2,-1,1.1],[-1.2,1.4,1.1],[0,2.6,1.1],[1.2,1.4,1.1]],0x4a3a44,0)});L.chateau=maille(M)})
 morceau(()=>{const P=[],U=[],I=[];for(const [x,z,w,h] of [[26,-92,30,6],[6,-98,34,7],[-38,-66,26,5],[-34,-104,40,8],[-70,-6,24,5],[-62,-40,22,5],[62,-88,30,7],[30,-136,46,10],[-96,-74,44,9],[-58,112,40,7],[34,128,40,7],[-104,6,40,8]]){const y=sol(x,z)-.6,L0=hypot(x,z),tx=z/L0,tz=-x/L0,n=P.length/3;for(const [u,v] of [[-1,0],[1,0],[1,1],[-1,1]]){P.push(x+tx*w*u,y+h*v,z+tz*w*u);U.push(u,v)}I.push(n,n+1,n+2,n,n+2,n+3)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I)
  const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{...ciel.commun,uTime:airs.uTime},vertexShader:'varying vec2 q;varying vec3 p;void main(){q=uv;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 q;varying vec3 p;uniform sampler2D uVoile;uniform vec3 uBrume;uniform float uTime;void main(){float n=texture2D(uVoile,vec2((p.x+p.z)*.006+uTime*.004,p.y*.02)).r*.6+texture2D(uVoile,vec2((p.x-p.z)*.013-uTime*.006,p.y*.05)).r*.4,a=smoothstep(1.,.25,abs(q.x))*smoothstep(.0,.2,q.y)*smoothstep(1.,.3,q.y)*smoothstep(.28,.72,n);if(a<.01)discard;gl_FragColor=vec4(uBrume*1.04,a*.5);
   #include <colorspace_fragment>
  }`}));m.renderOrder=-1;pays.add(m)})
 let haut=false
 listeners.push(name=>{if(name!=='draw')return
  const dehors=outside&&!roomNow;haut=camera.position.y>(haut?4.4:5);for(const m of L.proches)m.visible=dehors;for(const m of L.caches)m.visible=dehors||haut||!!stage;pays.visible=!roomNow})
}

{
 const sente={sea:true,name:'Sentier des Terres Sauvages'}
 zones.push({...sente,k:'pre',x0:7.2,x1:15,z0:31.3,z1:34.2,m:5})
 for(const [x,z,r] of [[16.6,32.9,2.9],[20.8,31.2,3],[24.8,28.4,3],[28.7,24.7,2.8]])zones.push({...sente,k:'sentier',x,z,r,m:3.4})
 sight.parvis+=' fond large';sight.pre=sight.sentier='arene rue pont hotel est fond large mer quai sente'
 for(let a=.24;a<1.45;a+=.07)post(28.9*sin(a),28.9*cos(a),1.7,true)
 for(const p of lande.plants)if(p.proche&&p.haut>1.2&&hypot(p.x-24,p.z-24)<20)post(p.x,p.z,(p.haut>3?.4:.55)*p.s,p.haut>3,p.haut>3?.9:undefined)
 if(typeof nodes==='object')Object.assign(nodes,{muret13:[5.5,32.2],pre:[11,32.8],greve:[21,31.1],barriere:[28.6,24]}),links.push(['parvis','muret13'],['muret13','pre'],['pre','greve'],['greve','barriere'])
 doors.push({id:'terres',name:'Barrière des Terres Sauvages',x:29.5,z:22.6,facing:0,open(){speak('La barrière est close','Au-delà commencent les Terres Sauvages. Les éclaireurs en dessinent encore la carte.',[['Je reviendrai',hush]])}})
}
if(!R.software){
 const L=lande,{sol,rive,pente,nappe}=L,maille=(M,o={})=>M.build(pays,{cast:false,...o})
 const dehors=[],bois=(M,x,y,z,w,h,d,o)=>M.box(x,y,z,w,h,d,0x8a5a34,grain.bois,o)
 coulisses.file.push(()=>{
  const M=new Mason(),matiere=matierePays(.0026);M.sec=true
  const X=15.4,Z=30.62,y=sol(X,Z);M.at(X,y-.3,Z,-.42,()=>{craft.pieu13(M,0,.18,-.13,2.76,.098,31,0x7d5638);M.lathe(0,2.92,-.13,[[.13,0],[.15,.05],[.10,.10],[0,.22]],0xd9a441,0,9);[[2.45,1,0xa8713f],[1.95,1,0x9a653c],[1.45,-1,0xb27b46]].forEach(([h,s,c],i)=>M.at(0,h,0,0,()=>craft.fleche13(M,(i?1.35:1.85)+.26,s,c,i+1)))})
  for(let k=0;k<6;k++)craft.roc13(M,X+(.27+.05*(k%3))*sin(k*1.13),y,Z+(.27+.05*(k%2))*cos(k*1.13)-.06,.12+.02*(k%3),.10+.025*(k%2),k+40,{mousse:k%2*.5,n:9,m:6})
  {const c=document.createElement('canvas');c.width=512;c.height=192;const q=c.getContext('2d');q.fillStyle='#2f1a12';q.textBaseline='middle';q.textAlign='center';q.font='46px Rocker,Georgia,serif';['Terres Sauvages','La Grève','L\u2019Arène'].forEach((m,i)=>q.fillText(m,256,32+i*64,490))
   const P=[],U=[],I=[];[[2.45,1,1.85],[1.95,1,1.35],[1.45,-1,1.35]].forEach(([h,s,w],i)=>{for(const f of [-1,1]){const cx=s*(w/2-.42),l=w*.8/2*(i?.86:1),n=P.length/3;for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){P.push(cx+(u-.5)*2*l*f,h+(v-.5)*.34,f*.0345);U.push(i?.2+u*.6:u,1-(i+1-v)/3)}I.push(n,n+1,n+2,n,n+2,n+3)}})
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;const m=new T.Mesh(g,new T.MeshLambertMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.position.set(X,y-.3,Z);m.rotation.y=-.42;pays.add(m);dehors.push(m)}
  craft.cloture13(M,craft.clotures13[0],sol,5);craft.cloture13(M,craft.clotures13[1],sol,9,{defauts:[4]})
  craft.muretSec13(M,9.5,25.8,x=>37+.1*nappe((x-9.8)/.62,3,2,5),sol,3)
  {const [x,z,a]=craft.lieux13.barriere,h=sol(x,z);M.at(x,h-.2,z,a,()=>{craft.barriere13(M,4);for(const f of [-1,1])craft.lampBody(M,f*1.9,2.66,0,1.05)})}
  {const x=rive(27)-3.6,z=27,h=sol(x,z),px=33.5,pz=24.75,py=sol(px,pz)+.56;craft.auSol13(M,sol,x,z,.7,()=>buildSmack(M,{L:1.9,W:.72,H:.55,c:0x2f7391,band:0xf6ead0,mast:false,seed:9}),{l:.55,p:1.5,dy:.26,roule:.13})
   craft.rope(M,[px+.06,py,pz+.06],[x-1.16,h+.92,z-1.38],.12,.014,0xb59a66,9);for(const k of [0,.034,.070])M.strand(Array.from({length:11},(_,i)=>[px+.092*sin(i*tau/10),py-.02+k+.004*sin(i),pz+.092*cos(i*tau/10)]),()=>.014,0xb59a66,9,5)}
  for(const [x,z,a,s,o] of craft.lieux13.moutons)M.at(x,sol(x,z)-.012,z,a,()=>craft.mouton13(M,floor(x*7+z*3),o),{s})
  const m=maille(M,{material:matiere,cast:true,receive:true});dehors.push(m)
 })
 coulisses.file.push(()=>{const M=new Mason(),n=30,p0=1.2162,dh=(tau-2*p0)/n,stone=0xe9cda2,pale=0xf6e2bf,deep=0x6b4a47;for(let i=0;i<n;i++){const h=p0+(i+.5)*dh,Q=29.7,w=3.88;M.at(Q*sin(h),0,Q*cos(h),h+PI,()=>{
   M.box(0,4.6,.55,w,9.6,1.1,stone,2,{skip:'bu',fade:.86});M.box(0,.36,-.1,w,.9,.34,0xbd9d7c,2,{skip:'bu',fade:.6});const arc=(y,q,H,z)=>{const r=q/2,t=y+H-r,P=[[r,y,z,0,.7],[-r,y,z,0,.7]];for(let k=0;k<=6;k++){const v=-PI/2+PI*k/6;P.push([r*sin(v),t+r*cos(v),z,0,.55])}M.sheet(P,deep,2,{single:true})};arc(.8,1.9,3,-.02);arc(6,1.3,2.15,-.02);M.at(0,2.85,0,0,()=>arc8(M,.93,.38,-.24,-.01,0,{n:7,tons:[0xdcb98c,pale],couche:10,clef:.09,avance:.06,jeu:0,joues:false}));
   M.box(-w/2,4.6,-.16,.46,9.2,.36,0xf1d9b0,2,{skip:'btu',fade:.7});M.box(0,4.66,-.14,w+.05,.5,.7,pale,10,{skip:'b'});M.box(0,9.3,-.12,w+.05,.44,.72,pale,10,{skip:'b'});for(let k=0;k<3;k++)M.box(-w/2+w*(k+.5)/3,10.0,.25,.82,.9,.55,stone,2,{skip:'u'})
   if(i%3===1)M.at(0,3.95,-.34,0,()=>craft.banner(M,0,.2,.95,1.9,i%2?0x1f4d9c:0xb52a2a,null))})}
  {const n=132,a0=.318,E=[[28.9,.06],[29.9,.07],[30.62,.075],[30.74,-.28]],first=M.n;for(let i=0;i<=n;i++){const a=a0+(tau-2*a0)*i/n;E.forEach(([R,h],j)=>{const x=R*sin(a),z=R*cos(a);M.color(j>1?0xb9a688:0xd9c5a0);M.vert(x,max(sol(x,z)-(j>2?.1:0),j>2?-9:0)+h,z,j>2?sin(a):0,j>2?.3:1,j>2?cos(a):0,a*30,R,grain.dalle,0,0,j===0?.6:1)})}
   for(let i=0;i<n;i++)for(let j=0;j<3;j++){const q=first+i*4+j,w=q+4;M.tri(q,q+1,w);M.tri(w,q+1,w+1)}}
  dehors.push(maille(M,{material:matierePays(.0026)}))})
 coulisses.file.push(()=>{
  const P=[],U=[],I=[];let n=0;for(let z=47.5;z>-44;z-=1.1){let a=rive(z)-9,b=rive(z)+9;for(let k=0;k<14;k++){const m=(a+b)/2;L.sol(m,z)>seaLevel?a=m:b=m}for(const [o,u] of [[-1.5,0],[.5,.5],[3.4,1]]){const x=a+o;P.push(x,max(seaLevel+.035,L.sol(x,z)+.05),z);U.push(u,z)}if(n)for(let k=0;k<2;k++){const q=(n-1)*3+k;I.push(q,q+1,q+3,q+1,q+4,q+3)}n++}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I)
  const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{uVoile:ciel.commun.uVoile,uTime:airs.uTime,uNight:airs.uNight},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 q;uniform sampler2D uVoile;uniform float uTime,uNight;void main(){float a=0.;for(int i=0;i<2;i++){float k=float(i),f=fract(uTime*.09+k*.5),front=mix(.95,.14,1.-pow(1.-f,1.7)),n=texture2D(uVoile,vec2(q.y*.05+k*.37,q.x*.35+uTime*.01)).a,d=q.x-front-(n-.5)*.22;a+=smoothstep(.1,.0,abs(d))*(1.-f*f)*smoothstep(0.,.12,f)*(.5+.9*n)+smoothstep(.34,.0,d)*step(0.,d)*.22*(1.-f);}
    float grain=texture2D(uVoile,vec2(q.y*.31,q.x*1.7)).g;a*=smoothstep(.3,.62,grain+.18)*smoothstep(1.,.8,q.x);gl_FragColor=vec4(mix(vec3(1.),vec3(.55,.63,.82),uNight),clamp(a,0.,.9));
    #include <colorspace_fragment>
   }`}));m.renderOrder=1;pays.add(m);dehors.push(m)
  L.voiles=[[96,12,1],[128,-30,1.25]].map(([x,z,s],i)=>{const M=new Mason();coqueRive(M,3.4,1.1,.9,i?0x7a4d2c:0x2f5f8a,0xf6ead0,0xb98a58);M.cyl(0,3,0,.07,.09,5.4,0x7a5236,3,6);for(let k=0;k<4;k++){const u=k/4,v=(k+1)/4,p=(q,e)=>[(e?-1.7:1.7)*(1-.25*q)+0,5.4-3.7*q,.5*sin(PI*q)+.35];M.sheet([p(u,0),p(u,1),p(v,1),p(v,0)],k%2?(i?0xc52323:0xf0b445):0xf6ead0,9)}const o=group(pays,x,seaLevel,z);o.scale.setScalar(s);M.build(o,{cast:false});o.userData={x,z,i};dehors.push(o);return o})
 })
 coulisses.file.push(()=>{
  const M=new Mason(),r=dice(63),maison=(a,R,w,d,h,mur,toit)=>M.at(R*sin(a),0,R*cos(a),a+r(-.3,.3),()=>{
   const q=3+r(1.6);M.box(0,h/2-.3,0,w,h+.6,d,mur,grain.enduit,{skip:'u'});for(const f of [-1,1]){M.sheet([[w/2+.35,h-.2,f*(d/2+.35)],[-w/2-.35,h-.2,f*(d/2+.35)],[-w/2-.35,h+q,0],[w/2+.35,h+q,0]],toit,grain.tuile,{upright:true});M.sheet([[f*w/2,h,d/2],[f*w/2,h,-d/2],[f*w/2,h+q-.15,0]],mur,grain.enduit)}
   for(const f of [-1,1])for(const y of [h-1.1,h-3])M.box(f*w*.24,y,-d/2-.03,.7,1.1,.08,0x4d5a72,0,{glow:.5});M.box(0,h-2.05,-d/2-.04,w,.16,.1,oak,3);M.box(w*.3,h+q*.72,.6,.55,1.7,.55,0xa55f45,grain.brique)})
  for(let i=0;i<19;i++){const a=-1.02+i*.114+r(-.03,.03);maison(a,r(33.5,41),r(4.4,6),4.6,r(7.6,10.6),pick(palette.mur,floor(r(7))),pick(palette.toit,floor(r(6))))}
  for(const [a,R,h,c] of [[-.78,37,14.5,0x4a6d94],[-.3,39,16.5,0xb9502f],[.42,38,15,0x4a6d94],[.86,36,13.5,0xb9502f]])M.at(R*sin(a),0,R*cos(a),0,()=>{M.lathe(0,0,0,[[2.1,-.6],[1.9,h],[2.3,h+.4],[2.3,h+1]],0xe6cda6,grain.pierre,11);M.lathe(0,h+.9,0,[[2.5,-.1],[1.8,.9],[.8,3.4],[.05,6]],c,grain.tuile,11);M.sheet([[0,h+8,0,0],[1.7,h+7.7,0,.09],[0,h+7.3,0,0]],0xf0b445,9)})
  M.at(0,0,88,0,()=>{M.box(0,9,0,3.2,19.6,3.2,0xeed6ae,grain.dalle);M.box(0,18.6,0,3.8,.4,3.8,0xfaebcc,grain.dalle);M.lathe(0,18.8,0,[[2.3,-.1],[1.4,1.4],[.7,3.6],[.05,7.4]],0x4a6d94,grain.tuile,8);M.cyl(0,13,-1.65,1.1,1.1,.1,0xfff3d6,0,18,{rx:PI/2,glow:.4})})
  L.faubourg=maille(M,{material:matierePays(.0026)})})
 coulisses.file.push(()=>{const mer=new T.Mesh(new T.PlaneGeometry(430,680).rotateX(-PI/2).translate(252,0,10),waterMaterial());mer.position.y=seaLevel;pays.add(mer);L.mer=mer})
 L.dehors=dehors
 listeners.push(name=>{if(name!=='draw')return
  const v=outside&&!roomNow;for(const m of dehors)m.visible=v;for(const o of [L.faubourg,L.mer])if(o)o.visible=!roam.active
  if(v&&L.voiles)for(const o of L.voiles){const u=o.userData;o.position.set(u.x+3*sin(t*.03+u.i),seaLevel+.12*sin(t*.8+u.i*2),u.z+((t*(u.i?.5:-.4)+60)%120-60));o.rotation.set(.03*sin(t*.7),u.i?PI:0,.05*sin(t*.9+u.i))}})
}
if(!R.software)listeners.push(name=>{if(name==='draw'&&outside&&!roomNow&&here.z>47&&abs(here.x)<22)for(const l of [lande.dehors,lande.proches,lande.caches])for(const m of l||[])m.visible=false})
//@@ tribunes.js
'use strict'
const tribunes={
 pas:tau/40,vue:new Float32Array(48).fill(1),secteurs:[],torches:[],fontaines:[],clameurs:{},
 joie:[0,0],chut:0,chutBut:0,ola:{force:0,angle:0,sens:1,reste:0,prete:0},assis:1,but:V(0,0,0),serie:0,serieAt:-9
}
{
 const PAS=tribunes.pas,pale=0xf3dcb4,miel=0xdcb585,miel2=0xc99c6b,sombre=0x4a342c,chene=0x7d5232,chene2=0x9c6b41,azurT=0x2257ad,gueules=0xb3282b,or=0xf0b445
 const g=grain,portail=i=>i%10===2,loge=i=>i>=16&&i<=18,escalier=i=>(i%10===9||i%10===5)&&!loge(i),velum=i=>[4,5,9,0].includes(i%10),camp=i=>floor(((i+38)%40)/10)%2?1:-1
 const garde=(M,n0)=>(M.fixe??=[]).push([n0,M.n])
 const estPassage=i=>i===gateIndex,rang=k=>21.3+.93*k,haut=k=>2.52+.62*k
 const ruban=(M,h0,h1,n,P,c,layer)=>{M.color(c);let run=0;const L0=P.reduce((q,p,k)=>k?q+hypot(p[0]-P[k-1][0],p[1]-P[k-1][1]):0,0),fini=(layer===g.pierre||layer===g.dalle)&&(P.length===2||L0<1.4);if(fini){M.mesure(0,L0/2);run=-L0/2}
  for(let q=0;q<P.length-1;q++){const [r0,y0,k0=1]=P[q],[r1,y1,k1=1]=P[q+1],dr=r1-r0,dy=y1-y0,L=hypot(dr,dy)||1,first=M.n
   for(let i=0;i<=n;i++){const h=h0+(h1-h0)*i/n,s=sin(h),k=cos(h);for(const [r,y,e,v] of [[r0,y0,k0,run],[r1,y1,k1,run+L]])M.vert(r*s,y,r*k,-dy/L*s,dr/L,-dy/L*k,h*21,v,layer,0,0,e)}
   for(let i=0;i<n;i++){const a=first+i*2;M.tri(a,a+1,a+2);M.tri(a+1,a+3,a+2)}run+=L}M.demi=0}
 const arcade=(M,h0,h1,r,y0,fleche,y1,c,e=.32)=>{M.color(c);const n=6,Y=u=>y0+fleche*sqrt(max(0,1-(2*u-1)**2));
  {const f=M.n;for(let i=0;i<=n;i++){const u=i/n,h=mix(h0,h1,u),s=sin(h),k=cos(h);M.vert(r*s,Y(u),r*k,-s,0,-k,h*21,Y(u),g.dalle,0,0,.92);M.vert(r*s,y1,r*k,-s,0,-k,h*21,y1,g.dalle)}for(let i=0;i<n;i++){const a=f+i*2;M.tri(a,a+1,a+2);M.tri(a+1,a+3,a+2)}}
  {const f=M.n;for(let i=0;i<=n;i++){const u=i/n,h=mix(h0,h1,u),s=sin(h),k=cos(h);for(const R of [r+e,r])M.vert(R*s,Y(u),R*k,(u-.5)*cos(h),-1,-(u-.5)*sin(h),h*21,R,g.dalle,0,0,.62)}for(let i=0;i<n;i++){const a=f+i*2;M.tri(a,a+1,a+2);M.tri(a+1,a+3,a+2)}}}
 const astre=(M,s,c=or,o=.02)=>{const q=s*.3,b=-s*.16;M.sheet([...Array(8)].map((_,i)=>{const a=-PI/2+PI*i/7;return [q*sin(a),b+q*cos(a),-.02,o]}),c,0);for(let i=-2;i<=2;i++){const a=i*.62,p=(r,x)=>[r*sin(a)+x*cos(a),b+r*cos(a)-x*sin(a),-.02,o];M.sheet([p(s*.38,-s*.05),p(s*.38,s*.05),p(s*.6,s*.09),p(s*.6,-s*.09)],c,0)}}
 const soleil=(M,x,y,z,s,c=or)=>M.at(x,y,z,0,()=>astre(M,s,c,0))
 const torche=(M,h,r,y)=>{M.at(0,0,0,h,()=>{M.box(0,y-.28,r+.1,.12,.5,.1,iron);M.box(0,y-.16,r-.05,.06,.07,.34,iron);M.lathe(0,y,r-.2,[[.05,-.2],[.09,-.06],[.17,.08],[.19,.13]],iron,0,8);M.disc(0,y+.1,r-.2,.17,0xff9a3c,0,8,1,{glow:-1.1})});tribunes.torches.push([(r-.2)*sin(h),y+.16,(r-.2)*cos(h)])}
 const vasque=(M,h,r,y)=>{const x=r*sin(h),z=r*cos(h);M.lathe(x,y,z,[[.26,0],[.26,.1],[.13,.2],[.1,.5],[.16,.6],[.4,.74],[.46,.92],[.42,.93],[.34,.82]],0xb9803a,0,14);M.lathe(x,y+.86,z,[[.47,-.03],[.5,.03],[.47,.09]],or,0,14);M.disc(x,y+.88,z,.38,0xff8a2c,0,12,1,{glow:-1.1});tribunes.torches.push([x,y+.92,z,1.9])}
 const drap=(M,x,y,z,w,l,c)=>M.at(x,y,z,0,()=>{craft.banner(M,0,0,w,l,c,m=>astre(m,w*.78,or),.012);for(const f of [-1,1])M.sheet([[f*w*.5-f*.05+.025,-l,-.012,.012],[f*w*.5-f*.05-.025,-l,-.012,.012],[f*w*.5-f*.05-.025,0,-.012,0],[f*w*.5-f*.05+.025,0,-.012,0]],or,0,{single:true})})
 function travee(M,i){
  const h=i*PAS,a0=h-PAS/2,a1=h+PAS/2,q=i%10,porte=portail(i),couleur=camp(i)<0?azurT:gueules,r=dice(i*13+5)
  if(!porte){
   ruban(M,a0,a1,2,[[20.5,0,.5],[20.5,.36,.86],[20.7,.46]],miel2,g.dalle)
   ruban(M,a0,a1,2,[[20.72,.44,.66],[20.72,2.16,.96]],loge(i)?0xe6c79a:miel,g.pierre)
   ruban(M,a0,a1,2,[[20.72,2.14,.7],[20.56,2.24,.86],[20.52,2.44],[20.62,2.52],[21.3,2.52,.9]],pale,g.dalle)
   if(!portail(i-1))M.at(0,0,0,a0,()=>{M.box(0,1.3,20.63,.4,1.8,.24,pale,g.dalle,{skip:'btu',fade:.72});M.box(0,.5,20.55,.56,.24,.36,miel2,g.dalle,{skip:'bu',fade:.6});M.box(0,2.1,20.56,.54,.16,.36,pale,g.dalle,{skip:'bu'})})
  }
  M.at(0,0,0,h,()=>{
   if(porte)portique(M,i,couleur)
   else if(i===14||i===26)fontaine(M,h)
   else if(q===1||q===3)drap(M,0,2.12,20.66,1.15,1.3,couleur)
   else if(!loge(i)&&i%2===0){
    const w=.62,t=1.28;M.sheet([[w,.46,20.7],[-w,.46,20.7],...[...Array(7)].map((_,k)=>{const v=-PI/2+PI*k/6;return [w*sin(v),t+w*.86*cos(v),20.7]})],0x33231f,0,{single:true})
    M.at(0,t,0,0,()=>arc8(M,w-.01,.23,20.58,20.7,20.73,{n:7,haut:.86,tons:[miel2,pale],couche:g.dalle,clef:.03,avance:.03,jeu:0,joues:false}));for(const f of [-1,1])M.box(f*(w+.11),.88,20.66,.24,.84,.14,pale,g.dalle,{skip:'bu',fade:.7})
    for(let k=-2;k<=2;k++){const x=k*.22;M.box(x,(.46+t+w*.86*sqrt(1-(x/w)**2))/2,20.64,.045,t+w*.86*sqrt(1-(x/w)**2)-.46,.045,iron,0,{skip:'btu'})}for(const y of [.82,1.3])M.box(0,y,20.63,w*2,.05,.04,iron,0,{skip:'b'})
   }else if(!loge(i)){
    for(const f of [-1,1]){M.box(0,1.3,20.64,.05,1.9,.05,chene2,g.bois,{rz:f*.62,skip:'b'});M.lathe(f*-.6,2.0,20.62,[[.05,0],[.045,.06],[0,.22]],0xb9c6d6,0,5,{rz:f*.62})}
    M.lathe(0,1.28,20.62,[[.54,-.04],[.5,.02],[.26,.09],[0,.12]],couleur,0,14,{rx:-PI/2});M.lathe(0,1.28,20.6,[[.55,0],[.52,.06],[.47,.05]],or,0,14,{rx:-PI/2});soleil(M,0,1.27,20.47,.62)
   }
  })
  if(q===1||q===3)torche(M,h+(q===1?.268:-.268)*PAS,20.72,1.86);if(i===15||i===19)vasque(M,h+(i===15?.44:-.44)*PAS,20.94,2.52)
  if(porte)return
  if(loge(i)){if(i===17)estrade(M,h);return}
  const pr=[];for(let k=0;k<4;k++)pr.push([rang(k),haut(k),k?.6:.8],[rang(k)+.93,haut(k),.36],[rang(k)+.93,haut(k)+.62,.74]);const deg=[pr[0]];for(let k=0;k<4;k++)deg.push(pr[k*3+1],pr[k*3+2]);ruban(M,a0,a1,2,deg,miel2,g.pierre)
  const allee=escalier(i)?.5/23:0;for(let k=0;k<4;k++)for(const [x0,x1] of allee?[[a0,h-allee],[h+allee,a1]]:[[a0,a1]])ruban(M,x0,x1,allee?1:2,[[rang(k)+.56,haut(k)+.2,.42],[rang(k)+.56,haut(k)+.34,.86],[rang(k)+.95,haut(k)+.35,.6]],k%2?chene2:0xb07a48,g.bois)
  if(allee)M.at(0,0,0,h,()=>{for(let k=0;k<4;k++){M.box(0,haut(k)+.155,rang(k)+.7,1.0,.31,.47,pale,g.dalle,{skip:'bu',fade:.8});for(const f of [-1,1])M.box(f*.56,haut(k)+.3,rang(k)+.5,.1,.62,.9,miel,g.dalle,{skip:'bu'})}
   M.sheet([[.55,5,25.3],[-.55,5,25.3],[-.55,6.5,25.3],[0,6.95,25.3],[.55,6.5,25.3]],0x3a2822,0,{single:true})})
  if(velum(i))toile(M,i,h,couleur)
  const n0=M.n
  ruban(M,a0,a1,2,[[25.02,5,.9],[25.22,5.02],[25.22,5.3],[25.7,5.32]],pale,g.dalle)
  for(const [x0,x1] of [[a0,h],[h,a1]]){
   M.lathe(25.42*sin(x0),5.3,25.42*cos(x0),[[.2,0],[.13,.12],[.125,1.3],[.22,1.5]],0xf0d6ab,g.pierre,5,{fade:.8})
   arcade(M,x0,x1,25.24,6.8,.46,7.42,pale,.36)
   M.at(0,0,0,mix(x0,x1,.5),()=>M.box(0,7.86,25.4,.86,.42,.34,miel,g.pierre,{skip:'u'}))
  }
  ruban(M,a0,a1,2,[[25.24,7.4,.74],[25.1,7.48],[25.08,7.62],[25.62,7.66]],pale,g.dalle)
  if(q===7)tour(M,h,couleur)
  if(i%2||q===6)M.at(0,0,0,0,()=>{const x=25.44*sin(a0),z=25.44*cos(a0),y=10.9+.5*r(),v=hypot(ciel.vent.x,ciel.vent.z),dx=ciel.vent.x/v,dz=ciel.vent.z/v,c=i%4===1?or:couleur;M.lathe(x,7.6,z,[[.07,0],[.045,y-7.6]],chene,g.bois,6);M.ball(x,y+.07,z,.1,.12,.1,or,0,5);for(let k=0;k<5;k++){const p=(u,e)=>[x+dx*2.5*u,y-.08-.2*u*u-(e?.62*(1-u*.72):0),z+dz*2.5*u,.02+.2*u*u];M.sheet([p(k/5,0),p((k+1)/5,0),p((k+1)/5,1),p(k/5,1)],c,g.toile)}})
  garde(M,n0)
 }
 function toile(M,i,h,c){
  M.at(0,0,0,h,()=>{const n=6;for(let k=0;k<n;k++){const e=k%2?0xf7ead0:c,X=(u,r)=>r*Math.tan((u/n-.5)*PAS*.985),pt=(u,v)=>{const r=mix(25.05,21.35,v);return [X(u,r),7.5-1.16*v-.2*sin(PI*v),r,.03*sin(PI*v)]}
    for(let j=0;j<2;j++)M.sheet([pt(k+1,j/2),pt(k,j/2),pt(k,(j+1)/2),pt(k+1,(j+1)/2)],e,g.toile);const a=pt(k,1),b=pt(k+1,1),m=(a[0]+b[0])/2;M.sheet([[b[0],b[1],b[2],0],[a[0],a[1],a[2],0],[a[0],a[1]-.26,a[2],.03],[m,a[1]-.44,a[2],.045],[b[0],b[1]-.26,b[2],.03]],e,g.toile)}
   M.box(0,6.36,21.36,3.36,.07,.07,or,0);for(const f of [-1,1]){M.lathe(f*1.5,2.52,21.36,[[.09,0],[.06,.1],[.05,3.9]],chene,g.bois,5);M.ball(f*1.5,6.5,21.36,.09,.11,.09,or,0,4);M.box(f*1.5,6.9,23.2,.03,.03,3.9,0xcaa56a,0,{rx:.3})}})
 }
 function tour(M,h,c){M.at(27.4*sin(h),0,27.4*cos(h),h,()=>{
  M.lathe(0,0,0,[[2.0,0],[1.9,5],[1.85,9.3],[2.2,9.75],[2.22,10.5]],0xe3c596,g.pierre,14);for(let k=0;k<9;k++){const a=k*tau/9;M.box(2.1*sin(a),10.75,2.1*cos(a),.7,.55,.32,pale,g.pierre,{ry:a})}
  M.lathe(0,10.3,0,[[2.02,-.1],[1.62,.6],[.86,2.3],[.05,4.5]],c===azurT?0x3f6fa6:0xb24a30,g.tuile,14);M.lathe(0,14.7,0,[[.05,0],[.13,.16],[.04,.5]],or,0,6)
  for(const a of [-.6,0,.6])M.at(1.86*sin(a),8.1,-1.86*cos(a),-a,()=>craft.window(M,0,0,.42,1.1,()=>.5,{arch:true,stone:true,cols:1,rows:3,sill:false,frame:chene}))
  M.at(0,7,-1.97,0,()=>craft.banner(M,0,0,1.05,1.2,c,m=>astre(m,.8,or)))})}
 function portique(M,i,c){
  const passage=estPassage(i),R=1.36,t=2.72
  for(const f of [-1,1]){
   M.box(f*1.78,2.35,20.62,.72,4.7,.9,miel,g.pierre,{skip:'u',fade:.72});M.box(f*1.78,.3,20.56,.9,.6,1.06,miel2,g.dalle,{skip:'u',fade:.6});M.box(f*1.78,4.32,20.56,.88,.22,1.04,pale,g.dalle)
   M.lathe(f*1.78,.6,20.12,[[.24,0],[.24,.1],[.17,.18],[.15,2.9],[.23,3.06],[.25,3.2],[0,3.22]],pale,g.pierre,9,{fade:.8})
   M.sheet([[f*1.62,2.4,20.8],[f*1.98,2.4,25.2],[f*1.98,5.3,25.2],[f*1.62,5.3,20.8]],miel,g.pierre)
   M.box(f*R+f*.03,t/2,21.0,.1,t,1.5,miel2,g.pierre,{skip:'bu',fade:.7})
  }
  M.at(0,t,0,0,()=>arc8(M,R-.02,.48,19.99,21.75,20.34,{n:11,tons:[miel2,pale],couche:g.dalle,clef:.12,avance:.10,jeu:.012}))
  for(const f of [-1,1]){const P=[];for(let k=0;k<=6;k++){const v=PI/2*k/6;P.push([f*(R+.3)*cos(v),t+(R+.3)*sin(v),20.34])}const Q=[[f*2.1,4.9,20.34],[0,4.9,20.34],...P.reverse(),[f*2.1,t,20.34]];M.sheet(f>0?[Q[0],...Q.slice(1).reverse()]:Q,miel,g.pierre)}
  M.box(0,4.98,20.5,4.3,.24,1.2,pale,g.dalle);M.box(0,5.13,22.95,3.9,.1,4.5,miel2,g.dalle,{skip:'u'});for(let k=-3;k<=3;k++)M.lathe(k*.58,5.1,20.12,[[.07,0],[.1,.16],[.05,.36],[.08,.5]],pale,0,5);M.box(0,5.66,20.12,4.2,.12,.24,pale,g.dalle)
  M.sheet([[.98,5.72,20.04],[-.98,5.72,20.04],[-.72,6.42,20.04],[0,6.82,20.04],[.72,6.42,20.04]],c,0);M.lathe(0,6.18,20.0,[[.46,-.03],[.42,.03],[0,.05]],or,0,16,{rx:-PI/2});soleil(M,0,6.14,19.93,.62,0xfff0c4)
  {const n0=M.n;M.sheet([[1.98,5.2,25.2],[-1.98,5.2,25.2],[-1.98,7.5,25.2],[1.98,7.5,25.2]],miel,g.pierre);M.box(0,7.6,25.2,4.1,.2,.5,pale,g.dalle);garde(M,n0)}
  if(!passage){M.sheet([[R,0,20.86],[-R,0,20.86],...[...Array(9)].map((_,k)=>{const v=-PI/2+PI*k/8;return [R*sin(v),t+R*cos(v),20.86]})],0x2a1c18,0,{single:true});for(const f of [-1,1])vantail(M,f)}
 }
 function vantail(M,f,dos=false){
  const R=1.3,t=2.7;if(dos)M.sheet([[f*.01,0,20.787],[f*1.352,0,20.787],...[...Array(7)].map((_,k)=>{const v=PI/2*(1-k/6);return [f*max(.01,(R+.052)*sin(v)),t+(R+.052)*cos(v),20.787]})],0x4f3220,g.planche)
  const Q=R+.045,H=x=>t+sqrt(max(0,Q*Q-x*x)),n=6,e=Q/n;for(let k=0;k<n;k++){const a=max(.006,k*e+.006),b=(k+1)*e-.006,c=k%2?0x7a4a2c:0x8a5734,F=(P,w,o)=>craft.face(M,P,w,c,g.bois,o);F([[f*a,0,20.69],[f*b,0,20.69],[f*b,H(b),20.69],[f*a,H(a),20.69]],[0,0,-1],[.72,.72,1,1]);for(const [x,s] of [[a,-f],[b,f]])F([[f*x,0,20.69],[f*x,0,20.785],[f*x,H(x),20.785],[f*x,H(x),20.69]],[s,0,0],[.5,.4,.55,.7]);if(dos)F([[f*a,H(a),20.69],[f*b,H(b),20.69],[f*b,H(b),20.785],[f*a,H(a),20.785]],[0,1,0])}
  for(const y of [.55,1.75,2.75]){M.box(f*.64,y,20.66,1.2,.13,.05,iron,0);M.lathe(f*.12,y,20.65,[[.11,-.03],[.13,0],[.11,.03]],iron,0,8,{rx:PI/2});for(const x of [.3,.62,.94,1.16])M.lathe(f*x,y,20.635,[[.046,0],[0,.045]],or,0,5,{rx:-PI/2})}
  M.lathe(f*.24,1.36,20.6,[[.1,-.02],[.13,0],[.1,.02]],or,0,12,{rx:PI/2});M.ball(f*.24,1.48,20.6,.06,.07,.05,or,0,7)
 }
 function fontaine(M,h){
  M.sheet([[.8,.4,20.6],[-.8,.4,20.6],...[...Array(9)].map((_,k)=>{const v=-PI/2+PI*k/8;return [.8*sin(v),1.36+.8*cos(v),20.6]})],0xd9bb8c,g.dalle,{single:true});M.at(0,1.36,0,0,()=>arc8(M,.79,.28,20.43,20.61,20.72,{n:11,tons:[miel2,pale],couche:g.dalle,clef:.06,avance:.08}));for(const f of [-1,1])M.box(f*.92,.7,20.54,.26,1.3,.2,pale,g.dalle,{skip:'b',fade:.7})
  M.ball(0,1.52,20.55,.36,.36,.2,0xd9b07a,g.pierre,12,{bump:.1});M.ball(0,1.44,20.4,.2,.17,.2,0xe6c594,g.pierre,10);M.ball(0,1.55,20.36,.09,.07,.07,0xb98a5a,0,7);for(const f of [-1,1]){M.ball(f*.13,1.62,20.38,.045,.05,.03,0x3a2822,0,6);M.ball(f*.27,1.78,20.52,.1,.12,.07,0xd9b07a,g.pierre,7)}M.ball(0,1.34,20.34,.09,.05,.06,0x3a2822,0,7)
  M.lathe(0,0,20.5,[[.98,0],[1.02,.1],[.92,.18],[.96,.5],[1.06,.6],[1.0,.66],[.88,.6],[.86,.4]],pale,g.dalle,16,{arc:PI,from:-PI/2,sz:.72,fade:.6});{M.color(0x5fa9bd);const f=M.n;M.vert(0,.55,20.5,0,1,0,0,0,0);for(let i=0;i<=12;i++){const v=-PI/2+PI*i/12;M.vert(.9*sin(v),.55,20.5-.65*cos(v),0,1,0,0,0,0,0,0,.8)}for(let i=0;i<12;i++)M.tri(f,f+i+2,f+i+1)}
  tribunes.fontaines.push(h)
 }
 function estrade(M,h){
  const a0=h-PAS*1.5,a1=h+PAS*1.5,V1=0xa3202a,V2=0x7c1520
  ruban(M,a0,a1,6,[[21.3,2.52,.8],[21.3,2.86],[25.02,2.88,.8]],0xb7895c,g.planche);{const n0=M.n;ruban(M,a0,a1,6,[[25.02,2.88,.8],[25.2,2.9],[25.2,7.0,.62]],0xb7895c,g.planche);garde(M,n0)}
  for(const s of [a0,a1]){M.at(0,0,0,s,()=>M.sheet([[0,2.5,21.0],[0,2.5,25.2],[0,7.2,25.2],[0,4.6,21.6],[0,3.6,21.0]],miel,g.pierre))}
  ruban(M,a0,a1,6,[[20.9,3.36,.7],[20.8,3.42],[20.8,3.56],[21.08,3.58]],or,0)
  for(let k=0;k<=24;k++){const a=mix(a0,a1,k/24);M.lathe(20.94*sin(a),2.52,20.94*cos(a),[[.08,0],[.11,.2],[.05,.55],[.09,.86]],pale,0,5)}
  for(const [k,w,c] of [[-1,2.1,azurT],[0,2.5,gueules],[1,2.1,azurT]])M.at(0,0,0,h+k*PAS,()=>{M.at(0,3.5,20.36,0,()=>{craft.banner(M,0,0,w,1.6,c,m=>astre(m,1.35,or),.02);for(const f of [-1,1])M.sheet([[f*w*.5+.04,-1.6,-.02,.02],[f*w*.5-.04,-1.6,-.02,.02],[f*w*.5-.04,0,-.02],[f*w*.5+.04,0,-.02]],or,0)})})
  const pied=[a0+.02,h-PAS*.5,h+PAS*.5,a1-.02];for(const a of pied){const x=21.25*sin(a),z=21.25*cos(a);M.lathe(x,2.86,z,[[.24,0],[.24,.14],[.13,.24]],or,0,10);for(let k=0;k<9;k++)M.lathe(x+.03*sin(k*1.4),3.24+k*.4,z+.03*cos(k*1.4),[[.06,-.21],[.13,0],[.06,.21]],k%2?0xf6e2b8:or,0,8);M.lathe(x,6.74,z,[[.13,0],[.24,.16],[.26,.3]],or,0,10);M.ball(x,7.5,z,.13,.17,.13,or,0,8)}
  const n=15;for(let k=0;k<n;k++){const u=k/n,v=(k+1)/n,c=k%2?V1:V2,p=(u,r,y,s=0)=>{const a=mix(a0,a1,u);return [r*sin(a),y,r*cos(a),s]},faite=u=>8.7-.9*abs(2*u-1)
   M.sheet([p(v,21.1,7.0),p(u,21.1,7.0),p(u,23.2,faite(u)),p(v,23.2,faite(v))],c,g.toile);M.sheet([p(v,23.2,faite(v)),p(u,23.2,faite(u)),p(u,25.3,7.2),p(v,25.3,7.2)],c,g.toile)
   M.sheet([p(v,21.08,7.05),p(u,21.08,7.05),p(u,21.08,6.62,.02),p((u+v)/2,21.08,6.38,.04),p(v,21.08,6.62,.02)],k%2?or:V1,g.toile)}
  ruban(M,a0,a1,9,[[21.06,6.98],[21.0,7.06],[21.06,7.14]],or,0)
  for(const [a,f] of [[a0+.03,1],[a1-.03,-1]])for(let k=0;k<4;k++){const w=.62-.12*k,p=(e,y,s)=>{const b=a+f*e/21;return [21.35*sin(b),y,21.35*cos(b),s]};M.sheet([p(.1+k*.02,6.9,0),p(w+.3,6.9,0),p(.34,4.6,.02),p(.1,4.6,.02)],k%2?V1:V2,g.toile)}
  M.at(0,0,0,h,()=>{M.lathe(0,7.24,20.94,[[.62,-.04],[.58,.05],[0,.07]],or,0,18,{rx:-PI/2});M.lathe(0,7.24,20.9,[[.5,0],[0,.03]],0x8d2430,0,18,{rx:-PI/2});soleil(M,0,7.24,20.84,.78);M.box(0,3.0,24.1,5.2,.26,1.6,0x8d2430,g.toile,{skip:'u'})
   for(const f of [-1,1])M.at(f*.92,3.12,24.25,0,()=>{M.box(0,.3,0,1.0,.14,.8,0x8d2430,0);M.box(0,.95,.36,1.0,1.9,.12,or,0);M.box(0,.95,.29,.8,1.5,.06,0x8d2430,0);M.lathe(0,1.9,.36,[[.42,0],[.3,.2],[0,.34]],or,0,8,{sz:.2});for(const e of [-1,1]){M.box(e*.46,.58,0,.1,.12,.8,or,0);M.box(e*.44,.26,-.34,.1,.52,.1,or,0)}})})
 }
 tribunes.outils={ruban,arcade,torche,vasque,vantail,drap,portail,loge,escalier,velum,camp,rang,haut,estPassage,couleurs:{pale,miel,miel2,chene,chene2,azurT,gueules,or}}
 tribunes.travee=travee
}

{
 const S=tribunes,{outils:{portail,loge,velum}}=S,PAS=S.pas
 const effacer=`if(vVue<.999&&fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>vVue)discard;`
 const vue={uVue:{value:S.vue},uBreche:S.breche={value:-1}}
 S.matiere=(voile=false)=>{
  const m=cityMaterial(),base=m.onBeforeCompile;m.customProgramCacheKey=()=>'tribunes'+(voile?1:0)
  m.onBeforeCompile=s=>{base?.(s);Object.assign(s.uniforms,ciel.commun,vue)
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float sect;uniform float uVue[48],uBreche;varying float vVue;varying vec3 vLieu;').replace('#include <project_vertex>','if(abs(sect-uBreche)<.5&&position.y<2.6){float r9=length(position.xz);if(r9<21.32)transformed.xz*=21.32/r9;}\n#include <project_vertex>\nvLieu=(modelMatrix*vec4(transformed,1.)).xyz;vVue=uVue[int(sect+.5)];if(vVue<.004)gl_Position=vec4(2.,2.,2.,1.);')
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vVue;varying vec3 vLieu;'+ciel.glsl).replace('#include <clipping_planes_fragment>',voile?effacer:'').replace('#include <opaque_fragment>','outgoingLight*=nuage(vLieu.xz);\n#include <opaque_fragment>')}
  return m
 }
 if(!R.software){
  const N=20,mur=[S.matiere(false),S.matiere(true)]
  for(let k=0;k<N;k++)coulisses.file.push(()=>{
   const M=new Mason(),A=[],s={k,ids:[k*2,k*2+1],fin:2};for(const i of s.ids){const n=M.n;S.travee(M,i);A.push([n,M.n,i])}
   const g=M.geometry(),E=new Float32Array(M.n);for(const [n0,n1,i] of A)E.fill(i,n0,n1);for(const [n0,n1] of M.fixe||[])E.fill(40,n0,n1);g.setAttribute('sect',new T.BufferAttribute(E,1));s.mur=new T.Mesh(g,mur[0]);s.mur.receiveShadow=true;land.add(s.mur);s.murs=mur;S.secteurs.push(s)
  })
  coulisses.file.push(()=>{const h=gateIndex*PAS,hung=group(land,21.04*sin(h),0,21.04*cos(h));hung.rotation.y=h;for(const f of [-1,1]){const pivot=group(hung,1.34*f,0,-.3),skin=group(pivot,-1.34*f,0,.3),M=new Mason();M.at(0,0,-21.04,0,()=>S.outils.vantail(M,f,true));const m=M.build(skin,{cast:false});m.material=stoneWork;gateLeaves.push({f,pivot,skin})}})
  coulisses.file.push(()=>{const M=new Mason();for(let i=0;i<40;i++){const h=i*PAS;M.at(0,0,0,h,()=>{const p=portail(i);M.box(0,3.7,25.4,4.1,7.5,.5,0,0,{skip:'btulr'});if(i%2)M.box(0,8,25.4,1,.6,.5,0,0,{skip:'btulr'});if(velum(i))M.box(0,6.9,23.2,3.5,.08,3.9,0,0,{rx:-.3,skip:'fbulr'});if(p)M.box(0,2.6,21,4.2,5.4,1,0,0);if(i%10===7)M.lathe(0,0,27.4,[[2,0],[2,10.6],[.05,14.8]],0,0,8);if(loge(i))M.box(0,7.6,23.2,3.8,1.6,4.2,0,0)})}
   const m=new T.Mesh(M.geometry(),new T.MeshBasicMaterial({colorWrite:false,depthWrite:false,side:T.DoubleSide}));m.castShadow=true;m.renderOrder=-30;land.add(m);S.ombre=m})
 }
 S.lancerOla=()=>{if(t<S.ola.prete)return false;Object.assign(S.ola,{force:1,angle:roar.from,sens:Math.random()<.5?-1:1,reste:3.6,prete:t+14});signal('ola');return true}
 S.beau=(p,force=1)=>{const k=p===a?0:1;S.joie[k]=min(1.5,S.joie[k]+force);S.joie[1-k]*=.4}
 listeners.push((name,e)=>{
  if(name==='round'){S.joie[0]=S.joie[1]=0;S.chut=S.chutBut=0;S.ola.force=0;S.ola.prete=t+5;S.serie=0;return}
  if(name==='hit'){const p=e.q;S.beau(p,.28+.03*e.points);S.chutBut=0;if(t-S.serieAt<2.6&&S.serieDe===p)S.serie++;else S.serie=1;S.serieAt=t;S.serieDe=p;if(S.serie===4||e.kind==='barrel'||e.kind==='slam')S.lancerOla()}
  else if(name==='parry'){S.beau(e.p,.9);S.lancerOla()}
  else if(name==='drop'&&e.loss>0){S.beau(other(e.p),1.1);S.lancerOla()}
  else if(name==='break')S.beau(other(e.p),.6)
  else if(name==='stall')S.beau(a,.4)
  else if(name==='end'){S.joie[0]=e.win?1.5:.2;S.joie[1]=e.win?.1:1.4;roar.value=max(roar.value,1.6);roar.at=t}
  else if(name==='tick'){
   const d=e.d,charge=fighters.some(p=>p.k==='rush'&&p.u<rushStart),vol=fighters.some(p=>p.air&&p.k==='plonge'),mortel=bot&&min(a.hp,b.hp)<=16&&fighters.some(p=>p.k==='hit'&&p.u<.39)
   S.chutBut=charge||vol||mortel?1:0;S.chut=mix(S.chut,S.chutBut,min(1,d*(S.chutBut?9:5)));for(const k of [0,1])S.joie[k]=max(0,S.joie[k]-d*.62)
   if(S.ola.reste>0){S.ola.reste-=d;S.ola.angle+=S.ola.sens*d*3.5;S.ola.force=clamp(S.ola.reste*1.4)}else S.ola.force=0
  }
 })
 S.effacer=(d=.12)=>{if(typeof cohue==='object')camera.getWorldDirection(cohue.axe);for(const s of S.secteurs){
  let total=0,flou=false;for(const i of s.ids){const q=(i>15&&i<19&&!outside?walls[16].visible&&walls[17].visible&&walls[18].visible:walls[i].visible)||outside&&!roomNow&&here.z<48&&abs(here.x)<9&&abs(angleDiff(walls[i].rotation.y,gateAngle+PI))<.5?1:0,v=S.vue[i]=abs(q-S.vue[i])<.03?q:mix(S.vue[i],q,d);total+=v;if(v>.004&&v<.996)flou=true}
  s.mur.visible=total>.01||!roam.active;S.ombre&&(S.ombre.visible=!outside);s.mur.material=s.murs[flou?1:0]
  if(s.gens){s.fin=cohue.finesse(s.centre,s.fin);s.gens.forEach((m,k)=>{m.visible=total>.01&&cohue.actif&&k===min(s.fin,s.gens.length-1);m.material=s.peuple[flou?1:0]})}}}
}
//@@ public.js
'use strict'
const cohue={N:1024,seuils:[7.2,10.6],types:[],moules:[],gens:[],plans:[],saut:{t:-9,f:0,h:0,k:0},peine:[0,0],deuil:[0,0],fanfare:0,sonne:0,fini:false,vainqueur:-1,actif:true}
{
 const C=cohue,S=tribunes,{outils:{portail,loge,escalier,velum,camp,rang,haut,couleurs:{azurT,gueules,or}}}=S,PAS=S.pas
 const cases={yeux:[0,0,2,1],bouche:[0,4,2,1],torse:[0,8,2,2],manche:[0,12,2,1],giron:[0,13,2,1],cheveux:[0,14,2,2],paille:[2,14,2,2],feutre:[4,14,2,2],maille:[6,14,2,2],fanion:[8,14,2,2],osier:[10,14,2,2],uni:[12.5,14.5,1,1],plume:[14,14,2,2]}
 const place=([x,y,w,h],u,v)=>[(x+w*clamp(u,.03,.97))/16,(y+h*(1-clamp(v,.03,.97)))/16]
 function* habits(){
  const N=C.N,H=N/2,toile=()=>{const c=document.createElement('canvas');c.width=N;c.height=H;return c.getContext('2d',{willReadFrequently:true})},F=toile(),O=toile(),D=toile(),E=toile()
  const dans=(g,[x,y,w,h],i,j,fn)=>{g.save();g.beginPath();g.rect((x+i*w)*64,(y+j*h)*64,w*64,h*64);g.clip();g.translate((x+i*w)*64,(y+j*h)*64);fn(g);g.restore()}
  const rond=(g,x,y,r,c,a)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
  const oeuf=(g,x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,tau);g.fill()},trait=(g,w,c,...P)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(P[0],P[1]);if(P.length===6)g.quadraticCurveTo(P[2],P[3],P[4],P[5]);else for(let i=2;i<P.length;i+=2)g.lineTo(P[i],P[i+1]);g.stroke()}
  const encre='#21130f'
  for(let v=0;v<8;v++)for(let e=0;e<4;e++)dans(F,cases.yeux,v,e,g=>{
   for(const f of [-1,1])rond(g,64+f*40,64,19,'222,82,66',[.34,.36,.24,.48,.46,.56,.42,.18][v]);rond(g,64,62,13,'150,58,38',.34);rond(g,61,54,6,'255,236,214',.5)
   for(const f of [-1,1]){const x=64+f*25.6,y=36,k=e===2?1.2:1,a=(v===5?9.6:v>2&&v<5?9:8.6)*k,b=(v===5?13.4:12)*k*(e===3?.8:1)*(v===7?.84:1)
    if(e===1){g.strokeStyle=encre;g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(x,y+8,10,PI*1.14,PI*1.86);g.stroke()}
    else{if(e===2)oeuf(g,x,y,a+3.6,b+3.4,'#fff6ea');oeuf(g,x,y,a,b,encre);oeuf(g,x-3,y-4.4,3.5,4.2,'#ffffff');oeuf(g,x+2.6,y+5,1.9,2.2,'rgba(255,255,255,.45)')}
    if((v===3||v===4)&&e!==1){trait(g,3.4,encre,x-f*a*.7,y-b*.82,x+f*a*.4,y-b*1.18,x+f*a*1.5,y-b*.62)}if(v===4)rond(g,x,y-b,12,'150,70,110',.3)
    if(v===7&&e!==1)trait(g,3.4,encre,x-a,y-b*.7,x,y-b*.95,x+a,y-b*.7)
    const s=y-b-[7,7,7,8,8,7,8,5][v]-(e===2?4:0)+(e===1?6:0),q=e===3?-5:v===7?4:[1,2,-1,-1,-1,-1,-2,3][v];trait(g,[5,7.5,5.5,3.2,3,3.6,5,6][v],v===2?'rgba(232,226,216,.96)':'rgba(48,26,16,.86)',x-f*10,s+q,x,s-3,x+f*11,s-q*.4+1)}
   if(v===5)for(let i=0;i<9;i++)oeuf(g,64+(i-4)*7+(i%2)*3,55+(i*5%9),1.3,1.3,'rgba(150,78,44,.5)');if(v===2)for(const f of [-1,1])for(const k of [0,1])trait(g,1.8,'rgba(120,66,44,.5)',64+f*41,34+k*7,64+f*51,30+k*13);if(v===6)for(const f of [-1,1])trait(g,2,'rgba(120,60,40,.45)',64+f*15,52,64+f*26,56,64+f*37,51)})
  yield
  for(let v=0;v<8;v++)for(let e=0;e<4;e++)dans(F,cases.bouche,v,e,g=>{
   const w=[11,14,9.5,10,9,11,12,16][v],l=['#83342c','#83342c','#b3252c','#ad4a44','#8a3a34','#74332c','#74332c','#83282a'][v],y=16;for(const f of [-1,1])rond(g,64+f*40,0,19,'222,82,66',[.34,.36,.24,.48,.46,.56,.42,.18][v]);rond(g,64,-2,13,'150,58,38',.34)
   if(v===6){for(let i=0;i<150;i++){const a=i*2.4,r=sqrt(i/150);oeuf(g,64+46*r*cos(a),24+26*r*sin(a),1.5,1.5,'rgba(46,34,30,.34)')}rond(g,64,26,40,'60,44,38',.22)}if(v===5)for(const f of [-1,1])trait(g,2,'rgba(120,64,44,.5)',64+f*13,2,64+f*20,10,64+f*18,22);rond(g,64,y+15,12,'150,64,44',.2)
   if(e===0){trait(g,v===2||v===3?5.4:4,l,64-w,y-2,64,y+5,64+w,y-2)}
   else if(e===1||e===2&&v===5){g.fillStyle='#5e1518';g.beginPath();g.moveTo(64-w*1.2,y-4);g.quadraticCurveTo(64,y+1,64+w*1.2,y-4);g.quadraticCurveTo(64,y+w*1.75,64-w*1.2,y-4);g.fill();g.save();g.clip();g.fillStyle='#fffaf0';g.fillRect(40,y-6,48,8);oeuf(g,64,y+w*1.05,w*.62,w*.5,'#d2635a');if(v>3&&v<6)g.fillStyle='#5e1518',g.fillRect(63,y-6,5,10);g.restore();if(v===2||v===3)trait(g,2.4,l,64-w*1.2,y-4,64,y+w*1.7,64+w*1.2,y-4)}
   else if(e===2){oeuf(g,64,y+5,w*1.02+2,w*1.12+2,l);oeuf(g,64,y+5,w*.98,w*1.08,'#4a0f13');g.save();g.beginPath();g.ellipse(64,y+5,w*.98,w*1.08,0,0,tau);g.clip();oeuf(g,64,y+w*.98+5,w*.74,w*.6,'#d2635a');g.fillStyle='#fffaf0';g.fillRect(40,y+5-w*1.1,48,w*.46);g.restore()}
   else trait(g,4.2,l,64-w*.9,y+5,64,y-4,64+w*.9,y+5)})
  yield
  O.fillStyle='#808080';O.fillRect(0,0,N,H);for(const g of [D,E]){g.fillStyle='#000';g.fillRect(0,0,N,H)}
  const bas=k=>{const [x,y,w,h]=cases[k];return [x,y-8,w,h]},noir=a=>`rgba(0,0,0,${a})`,clair=a=>`rgba(255,255,255,${a})`,plein='#fff'
  const pli=(g,w,a,...P)=>{for(let k=3;k>0;k--){trait(g,w*k,noir(a/3),...P)}g.save();g.translate(-w*1.5,0);trait(g,w,clair(a*.45),...P);g.restore()}
  const vert=(g,a)=>{const q=g.createLinearGradient(0,0,0,128);q.addColorStop(0,noir(a));q.addColorStop(.2,noir(0));q.addColorStop(1,noir(a*.7));g.fillStyle=q;g.fillRect(0,0,128,128);const p=g.createLinearGradient(0,0,128,0);p.addColorStop(0,noir(.3));p.addColorStop(.22,noir(0));p.addColorStop(.78,noir(0));p.addColorStop(1,noir(.3));g.fillStyle=p;g.fillRect(0,0,128,128)}
  const ceinture=(o,e,c=.55)=>{o.fillStyle=noir(c);o.fillRect(0,88,128,10);o.fillStyle=clair(.16);o.fillRect(0,88,128,2);if(e){e.fillStyle=plein;e.fillRect(57,86,14,14);o.fillStyle=noir(.6);o.fillRect(61,90,6,6)}}
  const soleil=(g,x,y,s)=>{g.beginPath();g.arc(x,y,s*.42,PI,0);g.fill();for(let i=-2;i<=2;i++){g.save();g.translate(x,y);g.rotate(i*.6);g.fillRect(-s*.075,-s*.95,s*.15,s*.4);g.restore()}}
  const col=(e,o,p=22)=>{e.fillStyle=plein;e.beginPath();e.moveTo(28,0);e.lineTo(64,p+6);e.lineTo(100,0);e.fill();o.fillStyle=noir(.2);o.beginPath();o.moveTo(28,6);o.lineTo(64,p+12);o.lineTo(100,6);o.lineTo(100,2);o.lineTo(64,p+6);o.lineTo(28,2);o.fill()}
  const torses=[
   (o,d,e)=>{ceinture(o,e);d.fillStyle=plein;d.beginPath();d.moveTo(52,0);d.lineTo(64,40);d.lineTo(76,0);d.fill();for(let k=0;k<3;k++){trait(e,2.4,plein,56+k*2,10+k*9,72-k*2,16+k*8);trait(e,2.4,plein,72-k*2,10+k*9,56+k*2,16+k*8)}},
   (o,d,e)=>{d.fillStyle=plein;d.fillRect(64,0,64,128);ceinture(o,e);for(let k=0;k<5;k++)oeuf(e,64,12+k*16,3.6,3.6,plein);trait(o,2,noir(.4),64,0,64,128)},
   (o,d,e)=>{d.fillStyle=plein;for(let k=0;k<6;k++)d.fillRect(6+k*21,0,10,128);ceinture(o,e);col(e,o,10)},
   (o,d,e)=>{d.fillStyle=plein;for(let k=0;k<5;k++)d.fillRect(0,14+k*24,128,12);ceinture(o,e)},
   (o,d,e)=>{d.fillStyle=plein;for(let y=0;y<5;y++)for(let x=-1;x<5;x++){const X=x*32+16+(y%2)*16,Y=y*30+4;d.beginPath();d.moveTo(X,Y-15);d.lineTo(X+16,Y);d.lineTo(X,Y+15);d.lineTo(X-16,Y);d.fill()}ceinture(o,e);for(let k=0;k<4;k++)oeuf(e,64,10+k*20,3.4,3.4,plein)},
   (o,d,e)=>{d.fillStyle=plein;d.fillRect(26,0,76,128);trait(e,3,plein,26,0,26,128);trait(e,3,plein,102,0,102,128);e.fillStyle=plein;soleil(e,64,58,38);ceinture(o)},
   (o,d,e)=>{d.fillStyle=plein;d.beginPath();d.moveTo(40,22);d.lineTo(88,22);d.lineTo(98,128);d.lineTo(30,128);d.fill();d.fillRect(40,0,7,24);d.fillRect(81,0,7,24);trait(o,2,noir(.35),40,22,88,22);trait(o,2,noir(.25),40,22,30,128);trait(o,2,noir(.25),88,22,98,128);ceinture(o,null,.3);e.fillStyle=plein;e.fillRect(54,48,20,3)},
   (o,d,e)=>{for(const f of [-1,1])for(const x of [14,30])pli(o,2,.4,64+f*x,8,64+f*(x*.8),50,64+f*x*.72,88);for(let k=0;k<6;k++)oeuf(e,64,10+k*14,3.4,3.4,plein);ceinture(o,e);d.fillStyle=plein;d.fillRect(0,98,128,30);col(d,o,8)},
   (o,d,e)=>{e.fillStyle=plein;e.beginPath();e.ellipse(64,-10,46,42,0,0,tau);e.fill();d.fillStyle=plein;d.beginPath();d.ellipse(64,-12,36,34,0,0,tau);d.fill();for(let k=0;k<7;k++){const a=.35+k*.41;oeuf(d,64+41*cos(a),-10+37*sin(a),2.6,2.6,plein)}ceinture(o,e,.4)},
   (o,d,e)=>{e.fillStyle=plein;e.beginPath();e.moveTo(16,0);e.lineTo(64,58);e.lineTo(112,0);e.lineTo(88,0);e.lineTo(64,28);e.lineTo(40,0);e.fill();e.fillRect(58,40,12,88);for(const [x,y] of [[30,10],[44,24],[58,38],[98,10],[84,24],[70,38],[64,62],[64,82],[64,104]])oeuf(o,x,y,2.6,4,noir(.75));ceinture(o,null,.35)},
   (o,d,e)=>{for(const x of [22,44,82,106])pli(o,2.6,.5,x,10,x+2,60,x-3,128);e.fillStyle=plein;e.fillRect(0,90,128,6);e.fillRect(74,92,5,36);trait(o,1.4,noir(.4),0,93,128,93);trait(d,4,plein,64,20,64,48);trait(d,4,plein,55,30,73,30);trait(o,1.6,noir(.4),44,0,64,22,84,0)},
   (o,d,e)=>{for(let k=-6;k<12;k++){trait(o,2.4,noir(.34),k*16,0,k*16+128,128);trait(o,2.4,noir(.34),k*16+128,0,k*16,128)}ceinture(o,e);col(d,o,6)},
   (o,d,e)=>{d.fillStyle=plein;for(let y=0;y<6;y++)for(let x=0;x<6;x++)if((x+y)%2)d.fillRect(x*22-2,y*22,22,22);ceinture(o,e)},
   (o,d,e)=>{e.fillStyle=plein;e.beginPath();e.moveTo(30,0);e.lineTo(40,26);e.lineTo(88,26);e.lineTo(98,0);e.fill();d.fillStyle=plein;d.beginPath();d.moveTo(44,26);d.lineTo(84,26);d.lineTo(74,92);d.lineTo(54,92);d.fill();for(let k=0;k<5;k++){trait(e,2.2,plein,56,32+k*12,72,38+k*12);trait(e,2.2,plein,72,32+k*12,56,38+k*12)}trait(o,2,noir(.3),40,27,88,27);ceinture(o,null,.28)},
   (o,d,e)=>{d.fillStyle=plein;d.beginPath();d.moveTo(50,10);d.lineTo(78,10);d.lineTo(94,128);d.lineTo(34,128);d.fill();pli(o,4,.6,48,10,36,128);pli(o,4,.6,82,10,96,128);oeuf(e,64,9,8,7,plein);for(const x of [14,112])pli(o,3,.5,x,14,x,128)},
   (o,d,e)=>{for(const [g,w] of [[o,34],[d,26]]){g.strokeStyle=g===o?noir(.3):plein;g.lineWidth=w;g.lineCap='butt';g.beginPath();g.moveTo(22,-6);g.lineTo(104,104);g.stroke()}for(const f of [-1,1])trait(e,2.4,plein,22+f*11,-6-f*8,104+f*11,104-f*8);ceinture(o,e)}
  ]
  torses.forEach((fn,i)=>{const p=[bas('torse'),i%8,i>>3];let o,d,e;for(const [g,q] of [[O,0],[D,1],[E,2]]){g.save();g.beginPath();const [x,y,w,h]=p[0];g.rect((x+p[1]*w)*64,(y+p[2]*h)*64,128,128);g.clip();g.translate((x+p[1]*w)*64,(y+p[2]*h)*64)}
   vert(O,.42);if(![7,10,14].includes(i))for(const f of [-1,1]){pli(O,2.4,.34,64+f*30,14,64+f*22,50,64+f*24,86);pli(O,2,.3,64+f*12,100,64+f*15,128);pli(O,2,.3,64+f*36,100,64+f*40,128)}fn(O,D,E);for(const g of [O,D,E])g.restore()})
  yield
  const manches=[(o,d,e)=>{},(o,d,e)=>{d.fillStyle=plein;for(let k=0;k<4;k++)d.fillRect(0,6+k*14,128,7)},(o,d,e)=>{d.fillStyle=plein;d.fillRect(0,0,128,64)},(o,d,e)=>{d.fillStyle=plein;for(let k=0;k<6;k++)oeuf(d,11+k*21,12,4,11,plein);o.fillStyle=noir(.35);o.fillRect(0,26,128,3)},(o,d,e)=>{for(let y=0;y<11;y++)for(let x=0;x<22;x++){o.strokeStyle=noir(.42);o.lineWidth=1.5;o.beginPath();o.arc(x*6+(y%2)*3,y*6,2.6,0,PI);o.stroke()}},(o,d,e)=>{d.fillStyle=plein;d.fillRect(0,34,128,30);trait(o,2,noir(.4),0,34,128,34)},(o,d,e)=>{d.fillStyle=plein;for(let k=0;k<6;k++)d.fillRect(k*22,0,11,64)},(o,d,e)=>{e.fillStyle=plein;e.fillRect(0,14,128,8);for(let k=0;k<9;k++)oeuf(d,8+k*14,18,2.6,2.6,plein)}]
  manches.forEach((fn,i)=>dans(O,bas('manche'),i,0,o=>dans(D,bas('manche'),i,0,d=>dans(E,bas('manche'),i,0,e=>{const q=o.createLinearGradient(0,0,0,64);q.addColorStop(0,clair(.12));q.addColorStop(.5,noir(.06));q.addColorStop(1,noir(.22));o.fillStyle=q;o.fillRect(0,0,128,64);for(const x of [20,58,96])pli(o,1.8,.3,x,28,x+12,33,x+22,30);fn(o,d,e);if(i!==4){e.fillStyle=plein;e.fillRect(0,55,128,9);trait(o,1.6,noir(.4),0,55,128,55)}}))))
  const girons=[(o,d,e)=>{for(const x of [22,44,64,86,106])pli(o,2.4,.42,x,8,x+(x-64)*.1,64)},(o,d,e)=>{d.fillStyle=plein;d.fillRect(64,0,64,64);for(const x of [30,64,98])pli(o,2.2,.4,x,6,x,64)},(o,d,e)=>{d.fillStyle=plein;for(let k=0;k<6;k++)d.fillRect(6+k*21,0,10,64);for(const x of [36,90])pli(o,2,.3,x,6,x,64)},(o,d,e)=>{d.fillStyle=plein;d.fillRect(34,0,60,64);trait(o,2,noir(.3),34,0,34,64);trait(o,2,noir(.3),94,0,94,64);for(const x of [20,64,108])pli(o,2.2,.36,x,6,x,64)},
   (o,d,e)=>{d.fillStyle=plein;d.fillRect(0,24,128,40);e.fillStyle=plein;e.fillRect(0,20,128,5);o.fillStyle=noir(.6);o.beginPath();o.moveTo(62,24);o.lineTo(66,24);o.lineTo(70,64);o.lineTo(58,64);o.fill();for(const f of [-1,1])pli(o,2,.4,64+f*30,26,64+f*34,64)},(o,d,e)=>{o.fillStyle=noir(.6);o.beginPath();o.moveTo(62,14);o.lineTo(66,14);o.lineTo(70,64);o.lineTo(58,64);o.fill();for(const f of [-1,1])pli(o,2,.4,64+f*28,8,64+f*34,64)},(o,d,e)=>{for(let k=0;k<4;k++){d.fillStyle=plein;d.fillRect(0,k*18+4,128,8)}for(const x of [32,64,96])pli(o,2.2,.36,x,6,x,64)},(o,d,e)=>{e.fillStyle=plein;e.fillRect(0,44,128,5);for(const x of [18,40,64,88,110])pli(o,2.6,.44,x,4,x+(x-64)*.12,64);for(let k=0;k<9;k++)oeuf(d,8+k*14,36,3,3,plein)}]
  girons.forEach((fn,i)=>dans(O,bas('giron'),i,0,o=>dans(D,bas('giron'),i,0,d=>dans(E,bas('giron'),i,0,e=>{const q=o.createLinearGradient(0,0,0,64);q.addColorStop(0,noir(.3));q.addColorStop(.3,clair(.06));q.addColorStop(1,noir(.3));o.fillStyle=q;o.fillRect(0,0,128,64);fn(o,d,e);if(i!==4&&i!==5){e.fillStyle=plein;e.fillRect(0,57,128,7);trait(o,1.4,noir(.35),0,57,128,57)}}))))
  const r=dice(41),divers=(k,fn)=>dans(O,bas(k),0,0,o=>dans(D,bas(k),0,0,d=>dans(E,bas(k),0,0,e=>fn(o,d,e))))
  divers('cheveux',(o,d)=>{for(let i=0;i<80;i++){const x=r(-6,134),a=r(-9,9);trait(o,r(1.6,4.4),r()<.58?noir(r(.14,.34)):clair(r(.08,.2)),x,-4,x+a,60,x-a*.5,134)}const q=o.createLinearGradient(0,0,0,128);q.addColorStop(0,noir(.1));q.addColorStop(.32,clair(.22));q.addColorStop(.5,noir(0));q.addColorStop(1,noir(.34));o.fillStyle=q;o.fillRect(0,0,128,128)})
  divers('paille',(o,d)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){o.fillStyle=(x+y)%2?noir(.2):clair(.12);o.fillRect(x*8,y*8,7,7)}d.fillStyle=plein;d.fillRect(0,84,128,16);o.fillStyle=noir(.2);o.fillRect(0,100,128,3)})
  divers('feutre',(o,d,e)=>{for(let i=0;i<9;i++)pli(o,3,.3,r(128),r(10,30),r(128),r(50,80),r(128),128);e.fillStyle=plein;e.fillRect(0,112,128,16);o.fillStyle=noir(.3);o.fillRect(0,109,128,4)})
  divers('maille',o=>{for(let y=0;y<22;y++)for(let x=-1;x<22;x++){o.strokeStyle=noir(.5);o.lineWidth=1.7;o.beginPath();o.arc(x*6+(y%2)*3,y*6,2.7,0,PI);o.stroke()}})
  divers('fanion',(o,d,e)=>{e.fillStyle=plein;soleil(e,58,80,52);for(const y of [0,120])d.fillStyle=plein,d.fillRect(0,y,128,8);for(const x of [22,60,98])pli(o,5,.34,x,0,x+8,64,x-4,128)})
  divers('osier',o=>{for(let y=0;y<10;y++)for(let x=0;x<8;x++){o.fillStyle=(x+y)%2?noir(.34):clair(.14);o.beginPath();o.ellipse(x*16+8,y*13+6,7.4,5.4,0,0,tau);o.fill()}})
  divers('plume',o=>{trait(o,3,clair(.5),64,0,64,128);for(let y=-20;y<140;y+=7)for(const f of [-1,1])trait(o,2,noir(.3),64,y+16,64+f*60,y-12)})
  yield
  const sortie=new Uint8Array(N*N*4),lin=new Float32Array(256);for(let i=0;i<256;i++)lin[i]=(i/255)**2.2
  {const a=F.getImageData(0,0,N,H).data;for(let i=0;i<a.length;i+=4){const k=a[i+3];if(!k)continue;sortie[i]=lin[a[i]]*k+.5;sortie[i+1]=lin[a[i+1]]*k+.5;sortie[i+2]=lin[a[i+2]]*k+.5;sortie[i+3]=k}}
  yield
  {const q=N*H*4,a=O.getImageData(0,0,N,H).data,b=D.getImageData(0,0,N,H).data,c=E.getImageData(0,0,N,H).data;for(let i=0;i<a.length;i+=4){sortie[q+i]=a[i];sortie[q+i+1]=b[i];sortie[q+i+2]=c[i];sortie[q+i+3]=255}}
  return sortie
 }
 const G={fixe:0,yeux:1,bouche:2,torse:3,manche:4,giron:5},K={c1:0,c2:1,c3:2,peau:3,cheveux:4,coiffe:5,camp:6,autre:7,or:8,fer:9,bois:10,cuir:11,paille:12,lin:13,noir:14,acier:15,pain:16,rouge:17,hermine:18,feu:19}
 const fixes=[0xe9ab3c,0x54525e,0x7a5233,0x5b3826,0xdcb964,0xf3e8d2,0x2a2228,0xa3b0c2,0xc98a45,0xa62f2c,0xf6efe2,0xd9713a]
 const uni=place(cases.uni,.5,.5)
 class Tailleur extends Mason{
  vide(fin){this.n=0;this.idx=[];this.A??=new Float32Array(16*3000);this.m=[1,0,0,0,0,1,0,0,0,0,1,0];this.s=1;this.fin=fin;this.os=0;this.c=0;this.g=0;this.uv=null;this.ao=null;this.pend=0;return this}
  q(...a){return a[this.fin]}
  coupe(os,c,uv=null,g=0,pend=0){this.os=os;this.c=c;this.uv=uv;this.g=g;this.pend=pend;return this}
  color(){return this}
  lathe(x,y,z,P,c,l,n,o={}){return this.os===1&&this.fin>1&&n>4&&!o.arc?super.lathe(x,y,z,P,c,l,n-1,{...o,arc:PI*1.5,from:-PI*.75}):super.lathe(x,y,z,P,c,l,n,o)}
  vert(x,y,z,nx,ny,nz){
   const m=this.m,X=m[0]*x+m[1]*y+m[2]*z+m[3],Y=m[4]*x+m[5]*y+m[6]*z+m[7],Z=m[8]*x+m[9]*y+m[10]*z+m[11],A=m[0]*nx+m[1]*ny+m[2]*nz,B=m[4]*nx+m[5]*ny+m[6]*nz,D=m[8]*nx+m[9]*ny+m[10]*nz,L=hypot(A,B,D)||1,[U,V]=this.uv?this.uv(x,y,z):uni
   const t=this.A,o=this.n*16;t[o]=X;t[o+1]=Y;t[o+2]=Z;t[o+3]=A/L;t[o+4]=B/L;t[o+5]=D/L;t[o+6]=U;t[o+7]=V;t[o+8]=this.os;t[o+9]=this.g;t[o+10]=this.c;t[o+11]=this.ao?this.ao(X,Y,Z):1;t[o+12]=typeof this.pend==='function'?this.pend(x,y,z):this.pend;return this.n++
  }
  p(i){return this.A.subarray(i*16,i*16+16)}
 }
 const deg=PI/180,autour=(k,y0,y1,x=0,z=0,sz=1,tours=1)=>(X,Y,Z)=>place(cases[k],.5+atan2(X-x,-(Z-z)/sz)/tau*tours,(Y-y0)/(y1-y0)),Y0=.85
 function tete(M,{haut=46,ferme=false,k=1,y=Y0}={}){
  const L=ferme?M.q([-180,-128,-88,-58,-34,-12,12,34,58,88,128,180],[-180,-110,-64,-24,24,64,110,180],[-180,-82,-28,28,82,180]):M.q([-140,-96,-60,-34,-12,12,34,60,96,140],[-128,-66,-24,24,66,128],[-112,-34,34,112]),O=haut<20?M.q([0,24,46,66,85,104.4],[0,36,72,104.4],[0,52,104.4]):M.q([haut,66,85,104.4],[haut,104.4],[haut,104.4]),B=M.q([104.4,124,150,180],[104.4,140,180],[104.4,148])
  for(const [A,g,c,b] of [[O,G.yeux,cases.yeux,-.07],[B,G.bouche,cases.bouche,-.32]]){const n=L.length-1,f=M.n
   for(const o of A)for(const h of L){const a=o*deg,s=sin(a),X=s*sin(h*deg),Y=cos(a),Z=-s*cos(h*deg),[U,V]=place(c,.5+.268*X/.5+(Z>0?X:0),(.282*Y-b)/.25);M.coupe(1,K.peau,()=>[U,V],g);M.vert(.268*k*X,y+.282*k*Y,.262*k*Z,X,Y,Z)}
   for(let j=0;j<A.length-1;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,q=a+n+1;if(A[j]>0)M.tri(a,a+1,q);if(A[j+1]<180)M.tri(a+1,q+1,q)}}
  if(M.fin===0){M.coupe(1,K.peau);M.ball(0,y-.047*k,-.258*k,.038*k,.033*k,.036*k,0,0,6);for(const f of [-1,1])M.ball(f*.266*k,y-.02,.0,.034*k,.056*k,.046*k,0,0,4)}
 }
 function coque(M,c,uv,bas,{k=1.07,haut=0,n,R,bosse=0,y=Y0,z=.006,os=1,large=1,de=-180,a:fin9=180}={}){
  n??=M.q(11,7,4);R??=M.q(3,2,2);if(M.fin&&de===-180){de=M.q(0,-156,-135);fin9=-de}
  if(M.couvert&&c===K.cheveux&&!haut){haut=47;R=max(1,R-1)}M.coupe(os,c);const f=M.n
  for(let j=0;j<=R;j++)for(let i=0;i<=n;i++){const h=de+(fin9-de)*i/n,H=typeof haut==='function'?haut(abs(h)):haut,a=(H+(bas(abs(h))-H)*j/R)*deg,s=sin(a),X=s*sin(h*deg),Y=cos(a),Z=-s*cos(h*deg),b=k*(1+bosse*sin(h*deg*5+j*2.1)*(j?1:0));M.uv=()=>place(cases[uv],i/n*2%1.0001,1-j/R);M.vert(.268*b*X*large,y+.282*b*Y,z+.262*b*Z,X,Y,Z)}
  for(let j=0;j<R;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,q=a+n+1;if(j||haut)M.tri(a,a+1,q);M.tri(a+1,q+1,q)}
 }
 const coupeH=(devant,cote,nuque)=>h=>h<90?mix(devant,cote,ease((h-18)/62)):mix(cote,nuque,ease((h-90)/60))
 const tresse=(M,c,P,r)=>{M.coupe(1,c,(x,y)=>place(cases.cheveux,.5+x*3,y*2.2%1));M.strand(P,u=>r*(1-.45*u)*(M.fin?1:1+.16*sin(u*19)),0,0,M.q(5,3,3))}
 const coiffures={
  chauve(M){coque(M,K.cheveux,'cheveux',h=>h<62?78:118,{haut:78,k:1.05})},
  tonsure(M){coque(M,K.cheveux,'cheveux',coupeH(66,98,116),{haut:44,k:1.075})},
  court(M){coque(M,K.cheveux,'cheveux',coupeH(48,84,122),{k:1.075,bosse:.018})},
  bol(M){coque(M,K.cheveux,'cheveux',coupeH(63,99,112),{k:1.095})},
  boucle(M){coque(M,K.cheveux,'cheveux',coupeH(50,102,126),{k:1.17,bosse:.05,n:M.q(14,9,6)})},
  long(M){coque(M,K.cheveux,'cheveux',coupeH(49,108,150),{k:1.085});M.coupe(1,K.cheveux,(x,y)=>place(cases.cheveux,.5+x*1.6,y))
   if(M.fin>1){M.sheet([[-.27,.9,.05],[-.25,.34,.06],[.25,.34,.06],[.27,.9,.05]],0,0,{single:true});for(const f of [-1,1])M.sheet(f>0?[[.2,.36,-.2],[.27,.36,-.12],[.29,.86,-.02],[.21,.8,-.16]]:[[-.21,.8,-.16],[-.29,.86,-.02],[-.27,.36,-.12],[-.2,.36,-.2]],0,0,{single:true});return}
   M.ball(0,.62,.13,.285,.32,.13,0,0,M.q(9,5));for(const f of [-1,1])tresse(M,K.cheveux,M.q([[f*.262,.84,.0],[f*.272,.68,-.07],[f*.24,.5,-.18],[f*.19,.36,-.225]],[[f*.262,.84,.0],[f*.265,.6,-.12],[f*.19,.36,-.225]]),.074)},
  tresses(M){coque(M,K.cheveux,'cheveux',coupeH(49,104,138),{k:1.08});for(const f of [-1,1])tresse(M,K.cheveux,M.q([[f*.255,.8,-.02],[f*.28,.66,-.1],[f*.255,.5,-.19],[f*.215,.36,-.235]],[[f*.255,.8,-.02],[f*.275,.58,-.15],[f*.215,.36,-.235]],[[f*.262,.78,-.05],[f*.22,.38,-.23]]),.056)},
  chignon(M){coque(M,K.cheveux,'cheveux',coupeH(49,100,132),{k:1.075});M.coupe(1,K.cheveux,autour('cheveux',1.0,1.3,0,.14));M.ball(0,1.14,.12,.125,.115,.125,0,0,M.q(8,5,4))},
  nattes(M){coque(M,K.cheveux,'cheveux',coupeH(49,102,132),{k:1.075});for(const f of [-1,1])tresse(M,K.cheveux,M.q([[f*.25,.98,.03],[f*.36,.99,.05],[f*.43,.86,.05],[f*.41,.72,.02]],[[f*.25,.98,.03],[f*.4,.94,.05],[f*.41,.72,.02]],[[f*.26,.97,.04],[f*.42,.76,.03]]),.062)},
  ronde(M){coque(M,K.cheveux,'cheveux',coupeH(50,100,130),{k:1.07});M.coupe(1,K.cheveux,autour('cheveux',.95,1.13,0,0,1,3));M.lathe(0,1.0,.02,M.q([[.245,-.03],[.3,-.01],[.3,.05],[.235,.075]],[[.25,-.03],[.305,.02],[.235,.075]],[[.27,-.03],[.24,.075]]),0,0,M.q(12,8,6),{rx:.1})},
  rien(){}
 }
 const chute=(M,c,uv,r0,r1,y0,y1,o={})=>{M.coupe(o.os??0,c,autour(uv,y0,y1));M.lathe(0,0,.01,M.q([[r0,y0],[mix(r0,r1,.35)*1.02,mix(y0,y1,.45)],[r1,y1]],[[r0,y0],[r1,y1]],[[r0,y0],[r1,y1]]),0,0,M.q(11,7,5),{sz:.9})}
 const plume=(M,c,P,w)=>{const n=M.q(4,2,1),T=P.length-1,p=u=>{const s=u*T,i=min(T-1,floor(s)),f=s-i;return [0,1,2].map(k=>mix(P[i][k],P[i+1][k],f))};M.coupe(1,c,null);for(let i=0;i<n;i++){const a=p(i/n),b=p((i+1)/n),wa=w*sin(PI*(.16+.8*i/n)),wb=i===n-1?.006:w*sin(PI*(.16+.8*(i+1)/n));const q=[[a[0],a[1]-wa,a[2],0],[a[0],a[1]+wa,a[2],0],[b[0],b[1]+wb,b[2],0],[b[0],b[1]-wb,b[2],0]],V=[[.1,i/n],[.9,i/n],[.9,(i+1)/n],[.1,(i+1)/n]];for(const f of [1,-1]){const o=M.n;q.forEach((e,j)=>{M.uv=()=>place(cases.plume,...V[j]);M.vert(e[0],e[1],e[2],0,.35,-f)});f>0?M.quad(o,o+1,o+2,o+3):M.quad(o,o+3,o+2,o+1)}}}
 const chapeaux={
  paille(M){M.coupe(1,K.paille,autour('paille',.9,1.3,0,0,1,2));M.lathe(0,Y0+.145,.01,M.q([[.47,-.05],[.46,-.02],[.3,.03],[.275,.13],[.18,.21],[0,.23]],[[.47,-.045],[.28,.03],[.23,.19],[0,.22]],[[.46,-.03],[.265,.03],[.2,.2]]),0,0,M.q(14,8,6),{rx:.07});M.coupe(1,K.c2);if(M.fin<2)M.lathe(0,Y0+.145,.01,[[.297,.035],[.284,.09]],0,0,M.q(14,8,6),{rx:.07})},
  beret(M){M.coupe(1,K.coiffe,autour('feutre',.98,1.24));M.lathe(0,Y0+.12,.02,M.q([[.282,-.02],[.292,.04],[.37,.07],[.35,.14],[.2,.19],[0,.2]],[[.285,-.02],[.365,.07],[.26,.18],[0,.2]],[[.29,-.02],[.36,.09],[0,.2]]),0,0,M.q(12,7,5),{rx:.12,rz:.13})},
  plume(M){chapeaux.beret(M);plume(M,K.c2,[[.24,1.12,-.1],[.34,1.32,.02],[.36,1.42,.22],[.3,1.4,.4]],.075)},
  archer(M){M.coupe(1,K.coiffe,autour('feutre',.96,1.3));M.lathe(0,Y0+.12,-.02,M.q([[.3,.0],[.33,.05],[.3,.03],[.25,.13],[.14,.24],[0,.28]],[[.32,.02],[.27,.08],[.16,.24],[0,.28]],[[.33,.02],[.2,.18],[0,.29]]),0,0,M.q(11,6,5),{rx:-.14,sz:1.36});plume(M,K.c3,[[.2,1.06,.04],[.26,1.24,.2],[.27,1.34,.42]],.055)},
  chaperon(M){M.coupe(1,K.coiffe,autour('feutre',.94,1.16,0,0,1,2));M.lathe(0,Y0+.13,.01,M.q([[.262,-.05],[.33,-.045],[.355,.01],[.33,.065],[.24,.085],[.12,.13],[0,.12]],[[.27,-.05],[.35,.0],[.27,.085],[0,.13]],[[.28,-.05],[.345,.03],[0,.13]]),0,0,M.q(12,7,5),{rx:.08});M.coupe(1,K.coiffe,(x,y)=>place(cases.feutre,x*2+.5,y),0);const w=M.q(4,2,1),P=[[.2,1.04,-.06],[.36,1.02,-.04],[.37,.8,-.1],[.33,.52,-.17]];M.strand(M.fin>1?[P[1],P[3]]:P,M.fin>1?[.07,.075]:[.05,.085,.09,.075],0,0,M.q(5,4,3),{flat:.5})},
  bonnet(M){M.coupe(1,K.coiffe,autour('feutre',.92,1.3));M.lathe(0,Y0+.1,.01,M.q([[.295,-.03],[.3,.03],[.26,.14],[.16,.25],[.08,.33],[0,.37]],[[.298,-.03],[.25,.15],[.1,.32],[0,.37]],[[.3,-.03],[.21,.2],[0,.38]]),0,0,M.q(11,6,5),{rx:.2})},
  long(M){M.coupe(1,K.coiffe,autour('feutre',.92,1.24));M.lathe(0,Y0+.1,.01,M.q([[.298,-.03],[.304,.04],[.25,.14],[.17,.21],[0,.23]],[[.3,-.03],[.25,.14],[0,.23]],[[.3,-.03],[0,.23]]),0,0,M.q(11,6,5),{rx:.12});M.coupe(1,K.coiffe,(x,y,z)=>place(cases.feutre,.5+x,z*1.6));M.strand(M.q([[.02,1.14,.06],[.14,1.2,.16],[.27,1.06,.24],[.32,.84,.22]],[[.02,1.14,.06],[.2,1.17,.2],[.32,.84,.22]],[[.02,1.12,.06],[.32,.84,.2]]),M.q([.17,.12,.075,.03],[.17,.1,.03],[.15,.03]),0,0,M.q(7,5,4));M.coupe(1,K.c3);M.ball(.325,.8,.22,.05,.05,.05,0,0,M.q(5,4,3))},
  capuche(M){coque(M,K.coiffe,'feutre',h=>h<34?47:mix(118,160,ease((h-34)/60)),{k:1.17,z:.02,n:M.q(12,7,5)});M.coupe(1,K.coiffe,(x,y,z)=>place(cases.feutre,.5+x,.5+z));M.lathe(0,Y0+.2,.16,M.q([[.2,0],[.1,.13],[0,.24]],[[.19,0],[0,.24]],[[.18,0],[0,.24]]),0,0,M.q(7,5,3),{rx:.95});chute(M,K.coiffe,'feutre',.335,.15,.36,.62)},
  coiffe(M){coque(M,K.lin,'uni',coupeH(55,112,126),{k:1.1});M.coupe(1,K.hermine);if(M.fin<2)M.lathe(0,Y0-.02,-.045,[[.292,.0],[.318,.02],[.29,.045]],0,0,M.q(12,8),{rx:1.02,arc:PI*1.3,from:-PI*.65});if(!M.fin){M.coupe(1,K.lin);for(const f of [-1,1])M.strand([[f*.27,.72,-.03],[f*.19,.6,-.14],[f*.05,.55,-.2]],[.022,.016,.012],0,0,3)}},
  fichu(M){coque(M,K.coiffe,'feutre',coupeH(53,122,140),{k:1.105});M.coupe(1,K.coiffe,(x,y)=>place(cases.feutre,x*3+.5,y*2));for(const f of [-1,1])if(M.fin<2)M.strand([[f*.02,.585,-.2],[f*.09,.5,-.24],[f*.12,.42,-.23]],[.035,.045,.01],0,0,M.q(4,3,3));else if(f>0)M.ball(0,.55,-.2,.1,.06,.05,0,0,4)},
  voile(M){coque(M,K.lin,'feutre',h=>h<40?52:mix(118,158,ease((h-40)/50)),{k:1.12,n:M.q(12,7,5)});chute(M,K.lin,'feutre',.31,.17,.4,.66);M.coupe(1,K.or);if(!M.fin)M.lathe(0,Y0+.17,0,[[.256,-.012],[.262,0],[.256,.012]],0,0,12,{rx:.1})},
  hennin(M){M.coupe(1,K.coiffe,autour('fanion',.98,1.6));M.lathe(0,Y0+.06,.07,M.q([[.268,0],[.2,.2],[.12,.44],[.035,.68]],[[.268,0],[.14,.36],[.03,.68]],[[.268,0],[.03,.68]]),0,0,M.q(11,6,5),{rx:.52});M.coupe(1,K.or);if(M.fin<2)M.lathe(0,Y0+.06,.07,[[.278,-.02],[.284,.02],[.262,.05]],0,0,M.q(11,6,5),{rx:.52});M.coupe(1,K.lin,(x,y)=>place(cases.uni,.5,.5),0,(x,y)=>clamp((1.44-y)*.12));const n=M.q(4,2,1),p=(u,f)=>[f*mix(.02,.17,u),mix(1.5,.66,u**.8),mix(.42,.6,sin(u*2.4))];for(let i=0;i<n;i++)M.sheet([p(i/n,-1),p(i/n,1),p((i+1)/n,1),p((i+1)/n,-1)],0)},
  bourrelet(M){M.coupe(1,K.coiffe,autour('fanion',.98,1.2,0,0,1,4));M.lathe(0,Y0+.13,0,M.q([[.24,-.03],[.33,-.03],[.4,.05],[.36,.15],[.24,.17],[.14,.1],[0,.09]],[[.26,-.03],[.385,.05],[.27,.17],[0,.1]],[[.28,-.03],[.38,.07],[0,.14]]),0,0,M.q(12,7,5),{sz:.92,rx:.06});coque(M,K.cheveux,'cheveux',coupeH(50,112,132),{haut:40,k:1.07,R:M.q(2,1,1)})},
  toque(M){M.coupe(1,K.coiffe,autour('feutre',.98,1.3));M.lathe(0,Y0+.12,.01,M.q([[.3,.05],[.3,.24],[.24,.29],[0,.3]],[[.3,.05],[.29,.26],[0,.3]],[[.3,.03],[.28,.27],[0,.3]]),0,0,M.q(11,6,5),{rx:.08});M.coupe(1,K.hermine,autour('osier',.9,1.05,0,0,1,3));if(M.fin<2)M.lathe(0,Y0+.12,.01,M.q([[.28,-.05],[.335,-.03],[.34,.05],[.29,.08]],[[.285,-.05],[.34,.01],[.29,.08]]),0,0,M.q(11,8),{rx:.08})},
  turban(M){M.coupe(1,K.coiffe,autour('fanion',.9,1.3,0,0,1,3));M.lathe(0,Y0+.13,.01,M.q([[.27,-.06],[.35,-.02],[.34,.05],[.37,.1],[.31,.19],[.18,.26],[0,.28]],[[.275,-.06],[.36,.03],[.33,.15],[0,.28]],[[.28,-.05],[.35,.09],[0,.28]]),0,0,M.q(12,7,5),{rx:.1});M.coupe(1,K.or);if(!M.fin)M.ball(0,Y0+.2,-.33,.035,.045,.02,0,0,5)},
  fer(M){M.coupe(1,K.acier);M.lathe(0,Y0+.15,.02,M.q([[.42,-.045],[.41,-.015],[.29,.03],[.275,.1],[.19,.17],[.06,.21],[0,.225]],[[.42,-.045],[.29,.03],[.22,.15],[0,.225]],[[.42,-.04],[.27,.035],[0,.215]]),0,0,M.q(14,8,6),{rx:.1});M.coupe(1,K.or);if(M.fin<2)M.lathe(0,Y0+.15,.02,[[.296,.02],[.302,.04],[.29,.06]],0,0,M.q(14,9),{rx:.1})},
  camail(M){coque(M,K.acier,'maille',h=>h<42?56:mix(112,160,ease((h-42)/50)),{k:1.085,n:M.q(12,7,5)});chute(M,K.acier,'maille',.29,.16,.42,.64);chapeaux.fer(M)},
  fou(M){for(const [x,z,c] of [[-1,0,K.c1],[1,0,K.c2],[0,1,K.c3]]){M.coupe(1,c,(X,Y)=>place(cases.feutre,.5+X,Y));const P=[[x*.1,1.0,z*.06],[x*.32,1.2,z*.3-.02],[x*.5,1.06,z*.46-.04],[x*.54,.92,z*.48-.05]];M.strand(M.fin>1?[P[0],P[1],P[3]]:P,M.fin>1?[.2,.12,.03]:[.2,.15,.08,.035],0,0,M.q(6,5,4));M.coupe(1,K.or);if(M.fin>1)M.lathe(x*.55,.84,z*.49-.05,[[0,0],[.05,.05],[0,.09]],0,0,3);else M.ball(x*.55,.88,z*.49-.05,.045,.045,.045,0,0,M.q(6,4))}coque(M,K.c1,'feutre',coupeH(52,112,130),{k:1.09})},
  fleurs(M){M.coupe(1,K.coiffe,autour('osier',.98,1.12,0,0,1,2));M.lathe(0,Y0+.13,0,M.q([[.27,-.03],[.32,.0],[.3,.05],[.255,.05]],[[.275,-.03],[.32,.02],[.26,.05]],[[.29,-.03],[.28,.05]]),0,0,M.q(12,7,5),{rx:.1});if(M.fin<2)for(let i=0;i<M.q(9,6);i++){const a=i*tau/M.q(9,6);M.coupe(1,[K.lin,K.rouge,K.or][i%3]);if(M.fin)M.lathe(.3*sin(a),Y0+.13-.03*cos(a),-.3*cos(a),[[.055,0],[0,.07]],0,0,3);else M.ball(.31*sin(a),Y0+.15-.03*cos(a),-.31*cos(a),.05,.05,.05,0,0,4)}},
  serreTete(M){M.coupe(1,K.coiffe);M.lathe(0,Y0+.1,0,[[.3,-.02],[.296,.022]],0,0,M.q(12,7,5),{rx:.12})},
  couronne(M){M.coupe(1,K.or);const n=M.q(16,10,6);M.lathe(0,Y0+.12,0,M.q([[.272,-.02],[.288,.0],[.282,.09],[.29,.11]],[[.28,-.02],[.29,.11]],[[.285,-.02],[.295,.11]]),0,0,n,{rx:.06});for(let i=0;i<8;i+=M.q(1,1,2)){const a=i*tau/8;M.coupe(1,K.or);M.lathe(.285*sin(a),Y0+.21,-.285*cos(a)+.012,M.q([[.055,0],[.03,.07],[0,.15]],[[.055,0],[0,.15]],[[.06,0],[0,.15]]),0,0,M.q(4,3,3));if(!M.fin){M.coupe(1,i%2?K.rouge:K.camp);M.ball(.292*sin(a),Y0+.17,-.292*cos(a),.026,.026,.026,0,0,4)}}},
  mitre(M){for(const f of [-1,1]){M.coupe(1,K.lin);const z=f*.17,P=[[-.25,.98,z*.5],[.25,.98,z*.5],[.25,1.16,z*.9],[0,1.52,z*.2],[-.25,1.16,z*.9]];M.sheet(f>0?P.reverse():P,0);M.coupe(1,K.or);const w=z*1.09+f*.012;M.sheet(f>0?[[-.04,1.5,w*.2],[.04,1.5,w*.2],[.04,1.0,w*.72],[-.04,1.0,w*.72]].reverse():[[-.04,1.0,w*.72],[.04,1.0,w*.72],[.04,1.48,w*.24],[-.04,1.48,w*.24]],0)}M.coupe(1,K.or);M.lathe(0,Y0+.12,0,[[.276,-.03],[.282,.05]],0,0,M.q(12,7,5),{sz:.8})},
  rien(){}
 }
 const barbes={
  courte(M){coque(M,K.cheveux,'cheveux',h=>h<100?mix(164,136,ease((h-20)/70)):mix(136,101,ease((h-100)/16)),{haut:h=>mix(131,100,ease((h-16)/44)),k:1.06,R:M.q(2,1,1),n:M.q(9,6,4),de:-106,a:106})},
  pleine(M){if(M.fin>1){coque(M,K.cheveux,'cheveux',h=>mix(176,136,ease((h-20)/70)),{haut:h=>mix(127,100,ease((h-16)/44)),k:1.13,R:1,n:4,de:-106,a:106});return}barbes.courte(M);M.coupe(1,K.cheveux,(x,y)=>place(cases.cheveux,.5+x*2,.5+y));M.ball(0,.565,-.19,.15,.105,.09,0,0,M.q(7,4));barbes.moustache(M)},
  longue(M){barbes.courte(M);M.coupe(1,K.cheveux,(x,y)=>place(cases.cheveux,.5+x*2,(y-.2)*2));M.strand(M.q([[0,.66,-.2],[0,.52,-.26],[0,.38,-.27],[0,.24,-.25]],[[0,.66,-.2],[0,.46,-.27],[0,.24,-.25]],[[0,.64,-.21],[0,.26,-.25]]),M.q([.15,.13,.085,.01],[.15,.11,.01],[.14,.02]),0,0,M.q(7,5,4));barbes.moustache(M)},
  bouc(M){M.coupe(1,K.cheveux,(x,y)=>place(cases.cheveux,.5+x*3,y));M.lathe(0,.47,-.23,M.q([[0,0],[.045,.06],[.06,.13]],[[0,0],[.06,.12]],[[0,0],[.06,.12]]),0,0,M.q(6,4,3));barbes.moustache(M)},
  moustache(M){M.coupe(1,K.cheveux,(x,y)=>place(cases.cheveux,.5+x*3,y*2));if(!M.fin)for(const f of [-1,1])M.strand([[f*.005,Y0-.088,-.268],[f*.07,Y0-.1,-.262],[f*.14,Y0-.085,-.232]],[.026,.027,.006],0,0,5)
   else M.sheet([[-.12,Y0-.07,-.262],[-.1,Y0-.115,-.262],[.1,Y0-.115,-.262],[.12,Y0-.07,-.262]].reverse(),0,0,{single:true})}
 }
 function corps(M,{l=1,v=0,epaule=1,col=true}={}){
  const arc=PI*1.4,e=l*epaule;M.ao=(x,y,z)=>clamp(.62+y*.95,.5,1);M.coupe(0,K.c1,(x,y,z)=>place(cases.torse,.5+atan2(x,-z/.84)/arc,(y+.04)/.6),G.torse)
  M.lathe(0,0,0,M.q([[.2*l+v*.4,-.04],[.216*l+v,.14],[.226*e+v*.3,.34],[.2*e,.47],[.09,.57]],[[.21*l+v*.6,-.04],[.215*l+v*.9,.18],[.224*e+v*.2,.38],[0,.6]],[[.225*l+v*.7,-.2],[.226*e+v*.4,.36],[0,.6]]),0,0,M.q(8,6,4),{arc,from:-arc/2,sz:.84+v*1.4})
  M.ao=null;if(!M.fin&&col){M.coupe(0,K.c3);M.lathe(0,0,0,[[.13,.515],[.15,.555],[.085,.6]],0,0,8,{sz:.9})}
  for(const f of [-1,1]){const x=f*.235*e,r=1+(l-1)*.5,haut=f<0?2:3,bas=f<0?4:5;M.coupe(haut,K.c1,autour('manche',.02,.52,x),G.manche)
   if(M.fin>1){const o=M.n;M.lathe(x,0,0,[[.06*r,.045],[.098*r,.46]],0,0,3);for(let i=o;i<o+4;i++)M.p(i)[8]=bas;M.coupe(bas,K.peau);M.lathe(x,0,-.008,[[0,-.09],[.06,.03]],0,0,3);continue}
   M.lathe(x,0,0,M.q([[.066*r,.235],[.089*r,.4],[.068*r,.48],[0,.51]],[[.068*r,.225],[.096*r,.455]]),0,0,M.q(6,4));M.coupe(bas,K.c1,autour('manche',.02,.52,x),G.manche)
   M.lathe(x,0,0,M.q([[.06*r,.05],[.072*r,.24],[0,.3]],[[.058*r,.05],[.078*r,.265]]),0,0,M.q(6,4));M.coupe(bas,K.peau)
   M.lathe(x,0,-.008,M.q([[0,-.086],[.044,-.058],[.054,-.005],[.036,.06]],[[0,-.085],[.055,-.005],[0,.075]]),0,0,M.q(6,4),{sx:.72});if(!M.fin)M.lathe(x-f*.02,.0,-.045,[[0,-.05],[.022,-.02],[0,.035]],0,0,3,{rx:.35})}
 }
 function giron(M,{l=1,v=0,jambes=1}={}){
  M.bas=M.idx.length;M.basN=M.n;if(M.fin>1&&M.sans)return
  const X=M.q([-1.22,-1,-.74,-.38,0,.38,.74,1,1.22],[-1.2,-.72,0,.72,1.2],[-1.12,0,1.12]),A=[[.1,-.05-v,.19],[.125,-.24,.215],[.09,-.39,.228],[-.03,-.425,.225],[-.31,-.4,.235]],B=[[.05,-.185-v,.195],[-.08,-.2-v*.6,.225],[-.22,-.205,.245],[-.36,-.21,.258],[-.54,-.215,.268]],J=M.q([0,1,2,3,4],[0,2,4],[0,2,4]),f=M.n
  J.forEach((j,k)=>{for(const c of X){const b=min(1,abs(c)),bord=abs(c)>1,w=Math.sign(c)*min(1,abs(c))*l,[y,z,r]=A[j],[y2,z2,r2]=B[j],s=j<3,n=j<2?[c*.35,1,-.2]:j===2?[c*.35,.75,-.7]:[c*.4,.08,-1],loin=M.fin>1;if(bord)n[0]=Math.sign(c)*(loin?.22:1.5)
    const m=loin||bord?0:jambes*(M.fin?.8:1),g=sin(PI*b),e=1-g,ye=m*([0,.014,.024,.010,0][j]*g-[0,.012,.032,.026,0][j]*e*(b<.9)),ze=m*([0,0,.018,.044,.050][j]*e*(b<.9)-[0,0,.006,.034,.030][j]*g);if(m)n[0]-=m*[0,.28,.5,.62,.5][j]*cos(PI*b)*Math.sign(c)
    M.coupe(6,K.c1,()=>place(cases.giron,.5+c*.4,1-k/(J.length-1)),G.giron);const i=M.vert(r*w*(bord?1.05:1),y+ye-(s?b*b*.05:0)-(bord&&s?loin?.0:.12:0),z+ze+(s?0:b*b*.05)+(bord&&!s?loin?.02:.16:0),...n),p=M.p(i);p[11]=M.fin>1?.74:[.84,.88,.9,.72,.52][j]*(j?1-.30*m*e*(b<.9):1);p[13]=r2*w*(bord?1.04:1);p[14]=y2;p[15]=z2+b*b*.1+(bord?.14:0)+m*(.024*e*(b<.9)-.022*g)}})
  const n=X.length;for(let j=0;j<J.length-1;j++)for(let i=0;i<n-1;i++){const a=f+j*n+i;M.tri(a,a+1,a+n);M.tri(a+1,a+n+1,a+n)}
  if(!M.fin)for(const s of [-1,1]){M.coupe(6,K.cuir);const o=M.n;M.ball(s*.118*l,-.305,-.47,.066,.052,.105,0,0,5);for(let i=o;i<M.n;i++){const p=M.p(i);p[11]=.7;p.set([p[0],p[1]-.23,p[2]+.2],13)}}
 }
 const objets={
  rien(){},
  chope(M,x){M.coupe(8,K.bois,autour('osier',-.1,.1));M.at(x,-.02,-.06,0,()=>{M.lathe(0,0,0,M.q([[.06,-.09],[.058,.07]],[[.06,-.09],[.058,.07]],[[.065,-.09],[.06,.08]]),0,0,M.q(8,5,4));M.coupe(8,K.lin);if(M.fin)M.disc(0,.085,0,.062,0,0,M.q(6,5,4));else M.ball(0,.08,0,.066,.04,.066,0,0,6);M.coupe(8,K.fer);if(!M.fin)M.lathe(0,-.02,0,[[.064,-.012],[.064,.012]],0,0,8)},{rx:-PI/2})},
  fanion(M,x){const d=[.16,-.6,-.78],P=s=>[x+d[0]*s,-.02+d[1]*s,-.03+d[2]*s];M.coupe(8,K.bois);M.strand([P(-.2),P(1.24)],[.014,.012],0,0,3);const n=M.q(4,2,1),e=[.0,.78,-.62];M.coupe(8,K.camp);for(let i=0;i<n;i++){const p=(u,k)=>{const b=P(1.22-(k?.32:0));return [b[0]+.5*u,b[1]+e[1]*.0,b[2],u*.09]},q=[p(i/n,0),p((i+1)/n,0),p((i+1)/n,1),p(i/n,1)],V=[[i/n,1],[(i+1)/n,1],[(i+1)/n,0],[i/n,0]];for(const f of [1,-1]){const o=M.n;q.forEach((a,j)=>{M.uv=()=>place(cases.fanion,...V[j]);M.pend=a[3];M.vert(a[0],a[1],a[2],0,f*.6,-f)});f>0?M.quad(o,o+1,o+2,o+3):M.quad(o,o+3,o+2,o+1)}}M.pend=0;if(!M.fin){M.coupe(8,K.or);M.ball(...P(1.26),.024,.024,.024,0,0,5)}},
  echarpe(M,x){const n=M.q(5,3,2);for(let i=0;i<n;i++){const p=(u,k)=>[x+(k-.5)*.15,-.04-.72*u,-.03-.1*u,u*.13],q=[p(i/n,0),p(i/n,1),p((i+1)/n,1),p((i+1)/n,0)];M.coupe(8,i%2?K.lin:K.camp);for(const f of [1,-1]){const o=M.n;q.forEach(a=>{M.pend=a[3];M.vert(a[0],a[1],a[2],0,0,-f)});f>0?M.quad(o,o+3,o+2,o+1):M.quad(o,o+1,o+2,o+3)}}M.pend=0},
  tambour(M,x){M.at(0,.2,-.36,0,()=>{M.coupe(0,K.camp,autour('fanion',-.12,.12,0,0,1,2));M.lathe(0,0,0,[[.19,-.12],[.19,.1]],0,0,M.q(12,8,6));M.coupe(0,K.hermine);M.disc(0,.1,0,.185,0,0,M.q(12,8,6));M.coupe(0,K.or);if(M.fin<2)for(const y of [-.12,.09])M.lathe(0,y,0,[[.197,-.012],[.2,.012]],0,0,M.q(12,8))},{rx:-.42});for(const f of [-1,1]){M.coupe(f<0?12:8,K.bois);M.strand([[f*abs(x),-.02,.02],[f*abs(x)*.92,-.1,-.24]],[.012,.014],0,0,3);if(!M.fin)M.ball(f*abs(x)*.92,-.1,-.25,.026,.026,.026,0,0,4)}},
  luth(M,x){M.at(-.02,.22,-.29,0,()=>{M.coupe(0,K.bois);M.ball(.06,0,.02,.19,.145,.075,0,0,M.q(9,6,5));M.coupe(0,K.pain);if(M.fin<2)M.ball(.06,0,-.028,.165,.125,.03,0,0,M.q(9,6));M.coupe(0,K.noir);if(!M.fin)M.ball(.03,0,-.055,.045,.045,.012,0,0,7);M.coupe(0,K.cuir);M.box(-.26,.0,-.01,.36,.05,.035,0);M.box(-.45,.03,.0,.09,.07,.03,0,0,{rz:.6})},{rz:.42})},
  plateau(M,x){M.coupe(0,K.bois,(X,Y,Z)=>place(cases.osier,.5+X,.5+Z));M.box(0,.1,-.44,.56,.05,.34,0,0,{});const n=M.q(8,5,3);for(let i=0;i<n;i++){const c=i%4;M.coupe(0,c===3?K.rouge:K.pain);M.ball(-.2+.4*(i+.5)/n,.16,-.44+.08*(i%2?1:-1),.075,.05,.065,0,0,M.q(6,4,4))}M.coupe(0,K.cuir);if(M.fin<2)for(const f of [-1,1])M.sheet([[f*.25,.12,-.3],[f*.21,.12,-.3],[f*.13,.52,-.12],[f*.17,.52,-.12]],0)},
  panier(M){M.coupe(6,K.paille,autour('osier',.1,.3,0,-.28));const o=M.n;M.lathe(.02,.13,-.28,M.q([[.12,0],[.17,.08],[.18,.14]],[[.12,0],[.18,.14]],[[.12,0],[.18,.14]]),0,0,M.q(9,6,5));for(let i=0;i<M.q(6,4,2);i++){const a=i*2.4;M.coupe(6,[K.rouge,K.or,K.feu][i%3]);M.ball(.02+.08*sin(a),.27,-.28+.08*cos(a),.06,.055,.06,0,0,M.q(5,4,4))}for(let i=o;i<M.n;i++){const p=M.p(i);p.set([p[0],p[1]-.1,p[2]-.1],13)}},
  hallebarde(M,x){const X=x*1.25;M.coupe(0,K.bois);M.strand([[X,-.55,-.2],[X,1.55,-.2]],[.02,.018],0,0,M.q(5,4,3));M.coupe(0,K.acier);M.lathe(X,1.52,-.2,[[.035,0],[.05,.08],[0,.4]],0,0,4,{sz:.4});M.sheet([[X+.03,1.44,-.2],[X+.26,1.36,-.2],[X+.3,1.54,-.2],[X+.24,1.68,-.2],[X+.03,1.58,-.2]],0);M.coupe(0,K.camp,null,0,(a,b)=>clamp((1.44-b)*.2));if(M.fin<2)M.sheet([[X,1.42,-.215],[X-.2,1.32,-.215],[X-.03,1.1,-.215]],0)},
  trompette(M){M.coupe(11,K.or);M.lathe(0,.72,-.24,M.q([[.03,0],[.018,.04],[.02,.62],[.032,.86],[.07,1.0],[.12,1.08]],[[.022,0],[.022,.7],[.12,1.08]],[[.026,0],[.026,.7],[.12,1.08]]),0,0,M.q(9,6,5),{rx:-1.42});const n=M.q(3,2,1);for(let i=0;i<n;i++){const p=(u,k)=>[mix(-.17,.17,u),.72+.03-(k?.46:.02),-.24-.46-.0,k?.03+.03*u:0];const q=[p(i/n,0),p((i+1)/n,0),p((i+1)/n,1),p(i/n,1)],V=[[i/n,1],[(i+1)/n,1],[(i+1)/n,0],[i/n,0]];M.coupe(11,K.camp);for(const f of [1,-1]){const o=M.n;q.forEach((a,j)=>{M.uv=()=>place(cases.fanion,...V[j]);M.pend=a[3];M.vert(a[0],a[1],a[2]+(a[0]*.9),-.6*f,0,-f)});f>0?M.quad(o,o+1,o+2,o+3):M.quad(o,o+3,o+2,o+1)}M.pend=0}},
  sceptre(M,x){M.coupe(8,K.or);const P=s=>[x,-.02-.5*s,-.03-.86*s];M.strand([P(-.2),P(.5)],[.016,.014],0,0,M.q(5,4,3));M.ball(...P(.54),.05,.05,.05,0,0,M.q(6,4,4))},
  livre(M){M.coupe(6,K.rouge);const o=M.n;M.box(0,.16,-.3,.3,.045,.22,0);M.coupe(6,K.lin);if(M.fin<2)M.box(0,.175,-.3,.27,.04,.2,0);for(let i=o;i<M.n;i++){const p=M.p(i);p.set([p[0],p[1],p[2]],13)}},
  crosse(M,x){const X=x*1.3;M.coupe(0,K.or);M.strand(M.q([[X,-.5,-.2],[X,1.0,-.2],[X,1.24,-.2],[X-.08,1.38,-.2],[X-.17,1.3,-.2],[X-.12,1.2,-.2]],[[X,-.5,-.2],[X,1.2,-.2],[X-.1,1.37,-.2],[X-.14,1.22,-.2]],[[X,-.5,-.2],[X,1.24,-.2],[X-.15,1.3,-.2]]),()=>.024,0,0,M.q(5,4,3))}
 }
 function califourchon(M){
  M.at(0,.8,.17,0,()=>{const o0=M.n;tete(M,{haut:46,k:.86,y:.6});for(let i=o0;i<M.n;i++)M.p(i)[8]=9
   const o=M.n;coque(M,K.autre,'feutre',coupeH(52,96,118),{k:.94,y:.6});M.coupe(9,K.c2,(x,y,z)=>place(cases.torse,.5+x,(y+.05)/.5),G.torse);M.lathe(0,0,0,M.q([[.17,.0],[.17,.2],[.07,.36]],[[.17,0],[.07,.36]],[[.17,0],[.07,.36]]),0,0,M.q(8,6,4),{sz:.8});for(const f of [-1,1]){M.coupe(10,K.c2,null);M.lathe(f*.16,.12,0,M.q([[.045,.04],[.06,.18]],[[.045,.04],[.06,.18]],[[.05,.04],[.06,.18]]),0,0,M.q(5,4,3));M.coupe(10,K.peau);M.lathe(f*.16,.07,0,[[0,0],[.045,.05],[.03,.1]],0,0,M.q(5,4,3));M.coupe(0,K.c3);M.strand([[f*.11,.06,-.1],[f*.14,-.02,-.33],[f*.13,-.24,-.37]],[.07,.06,.045],0,0,M.q(5,4,3))}
   for(let i=o;i<M.n;i++){const p=M.p(i);if(p[8]===1)p[8]=9}})
 }
 function chien(M){
  M.coupe(0,K.c1,(x,y,z)=>place(cases.cheveux,.5+x,y));M.lathe(0,-.34,.1,M.q([[.17,0],[.19,.1],[.15,.28],[.1,.44]],[[.18,0],[.17,.2],[.1,.44]],[[.19,0],[.1,.44]]),0,0,M.q(9,6,5),{sz:1.1,rx:-.16});for(const f of [-1,1]){M.strand([[f*.08,.02,-.08],[f*.085,-.34,-.13]],[.05,.036],0,0,M.q(5,4,3));if(M.fin<2)M.ball(f*.15,-.27,.1,.07,.09,.13,0,0,M.q(6,4))}M.coupe(0,K.c3);if(M.fin<2)M.ball(0,-.04,-.06,.085,.13,.05,0,0,M.q(6,4))
  M.coupe(1,K.c1,(x,y,z)=>place(cases.cheveux,.5+x,y));const y=.2;M.ball(0,y,-.04,.145,.13,.145,0,0,M.q(9,6,5));M.coupe(1,K.c3);M.ball(0,y-.045,-.19,.066,.056,.1,0,0,M.q(6,4,4));M.coupe(1,K.noir);M.ball(0,y-.02,-.29,.03,.024,.02,0,0,4);if(M.fin<2)for(const f of [-1,1])M.ball(f*.06,y+.04,-.165,.02,.026,.014,0,0,5);M.coupe(1,K.c2);for(const f of [-1,1])M.sheet([[f*.1,y+.11,-.04],[f*.2,y+.05,-.05],[f*.19,y-.11,-.07],[f*.12,y-.03,-.06]],0);M.coupe(7,K.c1,null,0,.0);M.strand([[0,-.3,.26],[0,-.16,.4],[0,.0,.44]],[.034,.03,.012],0,0,M.q(5,4,3));M.bas=M.idx.length;M.basN=M.n
 }
 const T0=(nom,poids,genre,o={})=>C.types.push({nom,poids,genre,l:1,v:0,cheveux:'rien',chapeau:'rien',barbe:null,objet:'rien',metier:0,torses:[0,1,2,3,7,12,15],girons:[0,4,5],manches:[0,1,3,5,7],yeux:[0,1,6],bouches:[0,1,6,7],ferme:false,haut:46,...o})
 const femme={torses:[13,8,6,14,0,3],girons:[0,2,3,6,7],manches:[0,3,5,7],yeux:[3,4],bouches:[2,3]}
 T0('paysan',9,'h',{chapeau:'paille',cheveux:'bol',barbe:null,torses:[0,3,12,6],bouches:[0,6,1]})
 T0('barbu',7,'h',{l:1.12,v:.03,cheveux:'court',barbe:'pleine',torses:[0,2,3,12,15]})
 T0('jeune',8,'h',{l:.92,cheveux:'bol',torses:[1,2,4,7,15],bouches:[0,1]})
 T0('boucles',7,'h',{cheveux:'boucle',torses:[1,2,7,15,0],barbe:null})
 T0('bourgeois',6,'h',{l:1.2,v:.07,chapeau:'chaperon',cheveux:'bol',barbe:'moustache',torses:[7,9,8],girons:[0,4,7]})
 T0('berret',7,'h',{chapeau:'plume',cheveux:'court',barbe:'bouc',torses:[7,4,1,9]})
 T0('bonnet',7,'h',{chapeau:'bonnet',cheveux:'court',torses:[0,3,12,6,15],bouches:[6,0,1]})
 T0('encapuchonne',6,'h',{chapeau:'capuche',torses:[14,0,10],girons:[0,5],haut:40,barbe:null})
 T0('capuchebarbe',3,'h',{chapeau:'capuche',torses:[14,0],haut:40,barbe:'courte'})
 T0('vieux',5,'h',{l:.94,cheveux:'chauve',ferme:true,haut:0,barbe:'longue',torses:[14,0,8],yeux:[2],bouches:[5]})
 T0('chauve',4,'h',{l:1.16,v:.05,cheveux:'chauve',ferme:true,haut:0,barbe:'moustache',torses:[6,3,7,2]})
 T0('moine',4,'h',{l:1.1,v:.06,cheveux:'tonsure',ferme:true,haut:0,torses:[10],girons:[0],manches:[0],bure:true,yeux:[0,6,1],bouches:[0,1,7]})
 T0('soldat',4,'h',{l:1.08,chapeau:'camail',torses:[5],girons:[1,5],manches:[4],haut:40,barbe:null,tabard:true})
 T0('archer',5,'h',{chapeau:'archer',cheveux:'court',torses:[0,11,15],barbe:'courte'})
 T0('chope',5,'h',{l:1.14,v:.05,cheveux:'court',barbe:'courte',objet:'chope',metier:3,torses:[6,3,0,12]})
 T0('chope2',4,'h',{l:1.02,chapeau:'long',cheveux:'court',barbe:'moustache',objet:'chope',metier:3,torses:[2,1,15]})
 T0('fanionh',5,'h',{cheveux:'boucle',objet:'fanion',metier:4,torses:[15,1,2]})
 T0('echarpeh',5,'h',{chapeau:'beret',cheveux:'court',objet:'echarpe',metier:10,torses:[15,3,0]})
 T0('tambour',2,'h',{chapeau:'long',cheveux:'bol',objet:'tambour',metier:1,torses:[1,4]})
 T0('troubadour',2,'h',{l:.94,chapeau:'archer',cheveux:'long',objet:'luth',metier:5,torses:[4,1]})
 T0('pere',4,'h',{l:1.1,cheveux:'court',barbe:'courte',metier:9,enfant:true,torses:[0,3,2]})
 T0('turban',3,'h',{l:1.12,v:.05,chapeau:'turban',barbe:'pleine',haut:40,torses:[9,8,14],girons:[0,7]})
 T0('marchand',0,'h',{l:1.1,v:.05,chapeau:'toque',cheveux:'court',barbe:'moustache',objet:'plateau',metier:6,torses:[6],girons:[3]})
 T0('fou',1,'h',{l:.92,chapeau:'fou',haut:42,torses:[4],girons:[1],manches:[2,6],yeux:[6],bouches:[7]})
 T0('tresses',8,'f',{...femme,l:.92,cheveux:'tresses',chapeau:'serreTete'})
 T0('fleurs',6,'f',{...femme,l:.9,cheveux:'long',chapeau:'fleurs'})
 T0('longs',7,'f',{...femme,l:.92,cheveux:'long'})
 T0('chignon',6,'f',{...femme,l:.96,cheveux:'chignon'})
 T0('ronde',5,'f',{...femme,l:.96,cheveux:'ronde'})
 T0('coiffe',5,'f',{...femme,l:1.04,v:.03,chapeau:'coiffe',haut:44,torses:[6,13,0]})
 T0('fichu',7,'f',{...femme,l:1.06,v:.04,chapeau:'fichu',haut:44,torses:[6,13,3]})
 T0('voile',4,'f',{...femme,l:1.0,chapeau:'voile',haut:42,torses:[14,8],yeux:[3,2],bouches:[3,5]})
 T0('hennin',4,'f',{...femme,l:.9,chapeau:'hennin',cheveux:'court',torses:[8,13,9],girons:[7],metier:7})
 T0('bourrelet',4,'f',{...femme,l:.96,chapeau:'bourrelet',torses:[8,9,13],girons:[7,0]})
 T0('panier',3,'f',{...femme,l:1.02,chapeau:'coiffe',haut:44,objet:'panier',torses:[6]})
 T0('fanionf',5,'f',{...femme,l:.92,cheveux:'nattes',objet:'fanion',metier:4,torses:[13,3,15]})
 T0('echarpef',4,'f',{...femme,l:.94,cheveux:'chignon',objet:'echarpe',metier:10,torses:[15,13]})
 T0('garcon',7,'e',{l:.96,cheveux:'bol',torses:[0,2,3,1],yeux:[5],bouches:[4]})
 T0('garcon2',4,'e',{l:.96,chapeau:'bonnet',cheveux:'court',objet:'fanion',metier:4,torses:[0,2,3],yeux:[5],bouches:[4]})
 T0('fille',7,'e',{...femme,l:.92,cheveux:'nattes',torses:[13,6,3],yeux:[5],bouches:[4]})
 T0('fille2',4,'e',{...femme,l:.92,cheveux:'tresses',chapeau:'fleurs',torses:[13,0],yeux:[5],bouches:[4]})
 T0('roi',0,'h',{l:1.14,v:.05,cheveux:'long',barbe:'longue',chapeau:'couronne',objet:'sceptre',metier:12,torses:[9],girons:[7],manches:[7],yeux:[2],bouches:[0]})
 T0('reine',0,'f',{...femme,l:.96,cheveux:'long',chapeau:'couronne',metier:7,torses:[9],girons:[7],manches:[3],yeux:[4],bouches:[2]})
 T0('eveque',0,'h',{l:1.06,v:.04,cheveux:'court',barbe:'courte',chapeau:'mitre',objet:'crosse',metier:7,torses:[14],girons:[7],manches:[7],yeux:[2],bouches:[5]})
 T0('chancelier',0,'h',{l:1.02,chapeau:'beret',cheveux:'bol',barbe:'bouc',objet:'livre',metier:7,torses:[9],girons:[7],manches:[5],yeux:[7],bouches:[0]})
 T0('princesse',0,'f',{...femme,l:.88,chapeau:'hennin',cheveux:'court',metier:7,torses:[13],girons:[7],manches:[7],yeux:[4],bouches:[2]})
 T0('duchesse',0,'f',{...femme,l:1.08,v:.03,chapeau:'bourrelet',metier:7,torses:[8],girons:[7],manches:[3],yeux:[4],bouches:[3]})
 T0('garde',0,'h',{l:1.12,chapeau:'camail',objet:'hallebarde',metier:8,torses:[5],girons:[1],manches:[4],haut:40,yeux:[7],bouches:[0],tabard:true})
 T0('heraut',0,'h',{l:1.02,chapeau:'plume',cheveux:'bol',objet:'trompette',metier:2,torses:[5],girons:[1],manches:[1],tabard:true})
 T0('chien',0,'b',{metier:11,yeux:[0],bouches:[0]})
 const rangDe=nom=>C.types.findIndex(o=>o.nom===nom)
 function tailler(M,o,fin){
  M.vide(fin);if(o.genre==='b'){chien(M);return M}
  const e=o.genre==='f'?.92:o.genre==='e'?.88:1.04;corps(M,{l:o.l,v:o.v,epaule:e});tete(M,{haut:o.haut,ferme:o.ferme});M.couvert=fin>0&&['paille','beret','plume','archer','chaperon','bonnet','long','toque','turban','hennin'].includes(o.chapeau);coiffures[o.cheveux](M);M.couvert=false;if(o.barbe)barbes[o.barbe](M);chapeaux[o.chapeau](M);if(o.enfant)califourchon(M);objets[o.objet](M,.235*o.l*e);giron(M,{l:o.l,v:o.v,jambes:o.genre==='f'||o.bure?.55:1});return M
 }
 C.tailler=function*(){
  const M=new Tailleur(),V=[];let v0=0;C.moules=[]
  for(const o of C.types){const L=[];for(let fin=0;fin<3;fin++){tailler(M,o,fin);L.push({v0,n:M.n,idx:Uint16Array.from(M.idx),nb:M.basN,ib:M.bas});v0+=M.n;V.push(M.A.slice(0,M.n*16))}C.moules.push(L);yield}
  C.sommets=v0;C.points=new Float32Array(v0*16);let o=0;for(const q of V){C.points.set(q,o);o+=q.length}
 }
 const emballe=C.emballe=V=>{
  const n=V.length/16,H=Math.ceil(n*3/256),d=new Float32Array(256*H*4)
  for(let i=0,o=0,p=0;i<n;i++,o+=12,p+=16){const b=V[p+8]===6
   d[o]=V[p];d[o+1]=V[p+1];d[o+2]=V[p+2];d[o+3]=V[p+8]+32*V[p+9];d[o+4]=V[p+3];d[o+5]=V[p+4];d[o+6]=V[p+5];d[o+7]=floor(V[p+6]*4095+.5)*4096+floor(V[p+7]*4095+.5)
   d[o+8]=b?V[p+13]:V[p+12];d[o+9]=b?V[p+14]:0;d[o+10]=b?V[p+15]:0;d[o+11]=V[p+10]+min(.96,V[p+11]*.96)}
  return [d,H]
 }
 const tenues=[[0xa5483a,0xe3cfa4,0xe0a848],[0x47668f,0xd9c79e,0xc9883f],[0xcf9a3c,0x7a3f33,0x4a3a35],[0x5f7d4a,0xd8c48f,0x8a5a34],[0x8b5a3c,0xc9a06a,0xe5d4ae],[0xe2d2b0,0x9c4a3c,0x5a7396],[0x6a4d7c,0xd5b46a,0xe8d9b8],[0x3f7470,0xe0c98e,0xb2623c],[0xb8693a,0x46627e,0xeddcb6],[0x8a3a48,0xd9b98a,0xe6b04c],[0x7288a6,0xf0e4c8,0x8c3b34],[0x94884e,0x5c3f33,0xe4d3a6],[0x5b6070,0xb24a3c,0xd9b25a],[0xc98a78,0x6f4a58,0xf0dfc0],[0x4f6a42,0xb58a3a,0xe9dcbb],[0x9a6b4a,0x3d5a72,0xe4c98c],[0xd8b987,0x5e7c52,0x8a4a36],[0x7c4238,0x2f5f66,0xe2c27a],[0x3d5276,0xb9863c,0xe9dec4],[0xe8dcc2,0x47705f,0xb04a3a]]
 const auCamp=e=>e<0?[[azurT,0xf1e3c2,or],[0x2f5a9c,0xd9e2ea,0xe0a848],[0xe9dfc8,azurT,or],[0x3a4f7c,azurT,0xe9dec4]]:[[gueules,0xf1e3c2,or],[0xa8433a,0xf0dcb8,0xe0a848],[0xe9dfc8,gueules,or],[0x7a3434,gueules,0xe9dec4]]
 const peaux=[0xf6c9a2,0xf2bd90,0xe8ae7e,0xd2945f,0xb27848,0x8a5836,0x6a4029],poils=[0x3a2418,0x5d3a22,0x86532c,0xb98238,0x9c4a26,0x241c1c,0xd9b878],gris=[0xd8d2c8,0xb9b2a8,0xf0ebe0]
 const total=C.types.reduce((s,o)=>s+o.poids,0),tire=(r,ok)=>{for(let n=0;n<30;n++){let q=r(total);for(let i=0;i<C.types.length;i++)if((q-=C.types[i].poids)<0){if(ok(C.types[i],i))return i;break}}return 0}
 const un=(r,L)=>L[floor(r(L.length))]
 function habiller(r,k,e,o={}){
  const p=C.types[k],c=o.tenue||(p.tabard?[e<0?0x2c3c5c:0x5c2c2c,e<0?azurT:gueules,or]:p.bure?un(r,[[0x6e4a32,0x3a2822,0xd8c39a],[0x5a4438,0x2f2420,0xd8c39a],[0x4a3a34,0x2a201e,0xcdb78e]]):r()<.4?un(r,auCamp(e)):un(r,tenues)),vieux=p.nom==='vieux'||p.nom==='voile'&&r()<.6,cheveux=o.cheveux??(vieux?un(r,gris):r()<.05?gris[1]:un(r,poils))
  return {type:k,peau:o.peau??un(r,peaux),cheveux,c,coiffe:o.coiffe??(r()<.26?(e<0?azurT:gueules):un(r,tenues)[floor(r(2))]),camp:e<0?azurT:gueules,autre:un(r,tenues)[0],yeux:un(r,p.yeux),bouche:un(r,p.bouches),torse:un(r,p.torses),manche:un(r,p.manches),giron:un(r,p.girons),metier:p.metier}
 }
 function placer(i){
  const h=i*PAS,r=dice(i*31+7),e=camp(i),L=[],pose=(k,x,R,y,o={})=>{const q=habiller(r,k,o.e??e,o);L.push({...q,x:R*sin(h+x/R),y,z:R*cos(h+x/R),h:h+x/R+(o.lacet||0),travee:i,phase:r(tau),entrain:o.entrain??r(.25,1),equipe:o.neutre?0:o.e??e,taille:(o.taille||1)*(C.types[k].genre==='e'?.74:1),large:o.large??r(.95,1.06),assis:o.assis??1,rang:o.rang??0,voisin:0,ombre:velum(i)?.76:1});return L.at(-1)}
  if(portail(i)){for(const f of [-1,1])pose(rangDe('heraut'),f*1.42,20.72,5.36+.35,{assis:0,entrain:.35,peau:peaux[(i+f+2)%5]});return L}
  if(loge(i)){if(i===17)cour(pose);return L}
  const allee=escalier(i);let avant=-1,dessous=[]
  for(let k=0;k<4;k++){
   const R=rang(k)+.64,y=haut(k)+.35,w=R*Math.tan(PAS/2)-.24,ici=[];let x=-w+r(-.05,.12),duo=null
   while(x<w+.04){
    if(allee&&abs(x)<.8){x=.82;duo=null;continue}
    if(r()<.03){x+=r(.3,.5);duo=null;continue}
    const ok=(o,q)=>q!==avant&&!dessous.some(d=>d[1]===q&&abs(d[0]-x)<1.2)&&(o.metier!==9||k>0),t=tire(r,ok),o=C.types[t],m=o.genre==='e',hisse=m&&r()<.62,s=pose(t,x,R+r(-.05,.05),y+(hisse?.3:m?.05:0),{e:r()<.84?e:-e,rang:k,taille:r(.94,1.05),assis:hisse?0:r()<.05?0:1,lacet:r(-.1,.1)})
    if(duo&&r()<.6){const f=r(1,7);duo.voisin=f;s.voisin=-f;duo=null}else duo=s
    ici.push([x,t]);avant=t;x+=(m?r(.5,.58):o.l>1.1?r(.7,.8):r(.62,.73))*(k%3?1.14:1)
   }
   dessous=ici
  }
  if(allee&&i%4!==1)pose(rangDe('marchand'),r(-.1,.1),rang(1+i%2)+.45,haut(1+i%2)+.35+.31,{assis:0,entrain:.3,neutre:true,rang:1})
  if(i%7===3||i===24)pose(rangDe('chien'),r(-.6,.6),20.98,2.52+.35,{assis:0,neutre:true,taille:r(.8,1),tenue:un(r,[[0x8a5a34,0x5c3a24,0xe8d8b8],[0xd8b67c,0x9a6b3c,0xf4ead2],[0x3a322f,0x241f1e,0xc98a4a],[0xe9e0cf,0x7a5236,0xffffff]])})
  for(let j=0;j<2;j++)if(r()<.62)pose(tire(r,o=>o.genre!=='e'&&o.metier!==1&&!o.enfant),(j-.5)*1.72+r(-.4,.4),25.9,5.3+.35,{assis:0,entrain:r(.1,.6),rang:4})
  return L
 }
 function cour(pose){
  const P=(nom,x,R,y,o)=>pose(rangDe(nom),x,R,y,{neutre:true,entrain:.55,...o}),trone=3.12+.37+.12,plancher=2.88+.35
  P('reine',-.92,24.05,trone,{peau:0xb27848,cheveux:0x241c1c,tenue:[0x2257ad,0xf1e3c2,or],large:1});P('roi',.92,24.05,trone,{peau:0xf2bd90,cheveux:0xd8d2c8,tenue:[0x9c2430,0x5c1a26,0xf6efe2],large:1.06})
  P('princesse',-2.35,22.7,plancher,{assis:0,peau:0xf6c9a2,cheveux:0x9c4a26,coiffe:0xc98a9a,tenue:[0xc77f8c,0xf4e6cf,or]});P('eveque',2.42,22.8,plancher,{assis:0,peau:0xe8ae7e,cheveux:0xb9b2a8,tenue:[0x6a3f7c,0xf1e3c2,or]});P('duchesse',-3.35,22.45,plancher,{assis:0,peau:0x6a4029,cheveux:0x241c1c,coiffe:0x2f7a62,tenue:[0x2f7a62,0xf0dcb8,or]})
  P('chancelier',3.4,22.5,plancher,{assis:0,peau:0xd2945f,cheveux:0x3a2418,coiffe:0x34304a,tenue:[0x34304a,0x5a5478,0xf6efe2]});P('fou',-.1,21.75,plancher,{assis:0,peau:0xf6c9a2,taille:.86,entrain:1,tenue:[0xb3282b,0xe2ae3c,0x2f7a62]})
  for(const f of [-1,1])P('garde',f*4.42,22.0,plancher,{assis:0,entrain:.05,e:f,peau:f<0?0x8a5836:0xf2bd90,tenue:[0x3b4258,f<0?azurT:gueules,or]})
 }
 const LICES=C.LICES=44,rangees=C.rangees=[0,1,2].map(k=>({x:-50.72-1.1*k,y:.70+.5*k}))
 C.lices=()=>{
  const L=[];if(typeof toWorld!=='function'||typeof gateAngle!=='number')return L;const r=dice(915)
  rangees.forEach(({x,y},k)=>{let z=60.4+r(.7),avant=-1,duo=null,suite=1+floor(r(3))
   while(z<75.7){
    const t=tire(r,(o,q)=>q!==avant&&o.metier!==1&&(o.metier!==9||k>0)),o=C.types[t],m=o.genre==='e',hisse=m&&r()<.5,w=toWorld(x+r(-.03,.03),z)
    L.push({...habiller(r,t,r()<.5?1:-1),x:w.x,y:y+.35+(hisse?.3:m?.05:0),z:w.z,h:gateAngle-PI/2+r(-.12,.12),travee:LICES,phase:r(tau),entrain:r(.45,1),equipe:0,taille:r(.94,1.05)*(m?.74:1),large:r(.95,1.06),assis:hisse||r()<.05?0:1,rang:0,voisin:0,ombre:.86,lot:min(2,floor((z-60)/5.4))})
    const s=L.at(-1);if(duo&&r()<.7){const f=r(1,7);duo.voisin=f;s.voisin=-f;duo=null}else duo=s
    avant=t;z+=m?r(.56,.66):o.l>1.1?r(.76,.86):r(.68,.80);if(--suite<=0){z+=r(.7,2.1);suite=1+floor(r(4.2));duo=null}
   }})
  return L
 }
 const qui=j=>C.gens[j]||C.ailleurs[j-C.gens.length]
 C.ailleurs=[];C.placer=placer;C.dresser=()=>{C.gens=[];C.plans=[];for(let i=0;i<40;i++){const L=placer(i);C.plans.push(L.map((_,j)=>C.gens.length+j));C.gens.push(...L)}C.ailleurs=C.lices();return C.gens}
 const hexa=c=>floor(c>>16&255)+(c>>8&255)*256+(c&255)*65536
 const registre=C.registre=()=>{const L=[...C.gens,...C.ailleurs],H=Math.ceil(L.length*6/256),d=new Float32Array(256*H*4);L.forEach((s,i)=>d.set([s.x,s.y,s.z,s.h,s.phase,s.entrain,s.equipe,s.taille,s.assis,s.large,s.travee,s.ombre,s.yeux+8*s.bouche,s.torse+16*s.manche+128*s.giron,s.metier,s.voisin,...s.c.map(hexa),hexa(s.peau),hexa(s.cheveux),hexa(s.coiffe),hexa(s.camp),hexa(s.autre)],i*24));return [d,H]}
 C.compter=(ids,fin)=>{let n=0,k=0;for(const j of ids){const s=qui(j),m=C.moules[s.type][fin],c=fin===2&&s.rang>0&&s.rang<4;n+=c?m.nb:m.n;k+=c?m.ib:m.idx.length}return [n,k/3]}
 C.maille=(ids,fin)=>{
  const [n,k]=C.compter(ids,fin),P=new Uint16Array(n*2),I=new (n>65535?Uint32Array:Uint16Array)(k*3);let a=0,b=0
  for(const j of ids){const s=qui(j),m=C.moules[s.type][fin],c=fin===2&&s.rang>0&&s.rang<4,q=c?m.nb:m.n,l=c?m.ib:m.idx.length;for(let v=0;v<q;v++){P[(a+v)*2]=m.v0+v;P[(a+v)*2+1]=j}for(let i=0;i<l;i++)I[b++]=m.idx[i]+a;a+=q}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,2));g.setIndex(new T.BufferAttribute(I,1));return g
 }
 C.figer=ids=>{
  const P=[],N=[],K=[],I=[],teinte=new T.Color()
  for(const j of ids){const s=qui(j),m=C.moules[s.type][2],o=P.length/3,c=cos(s.h),n=sin(s.h),L=[...s.c,s.peau,s.cheveux,s.coiffe,s.camp,s.autre],debout=1-s.assis,pose=(x,y,z,a,b,d,q,k)=>{P.push(s.x+(c*x+n*z)*s.taille,s.y+(y+.2*debout)*s.taille,s.z+(c*z-n*x)*s.taille);N.push(c*a+n*d,b,c*d-n*a);teinte.setHex(q);K.push(teinte.r*k,teinte.g*k,teinte.b*k)}
   for(let v=0;v<m.n;v++){const p=C.points.subarray((m.v0+v)*16,(m.v0+v)*16+16),os=p[8],b=debout&&os===6?13:0;let y=p[b+1],z=p[b+2];if(os>1&&os<6||os===8||os===12)for(const [a,h] of os>3?[[s.metier===4?1.2:.74,.255],[s.metier===4?.62:.36,.455]]:[[.36,.455]]){const c=cos(a),n=sin(a),u=y-h;y=c*u-n*z+h;z=n*u+c*z}pose(p[b],y,z,p[3],p[4],p[5],p[10]<8?L[p[10]]:fixes[p[10]-8],p[11]*s.ombre)}
   for(const q of m.idx)I.push(q+o);if(C.types[s.type].genre!=='b')for(const f of [-1,1]){const e=P.length/3;for(const [x,y] of [[-.03,-.04],[-.03,.05],[.03,.05],[.03,-.04]])pose(f*.1+x,Y0+.035+y,-.268,0,0,-1,0x21130f,1);I.push(e,e+1,e+2,e,e+2,e+3)}}
  const g=new T.BufferGeometry();for(const [k,v] of [['position',P],['normal',N],['color',K]])g.setAttribute(k,new T.Float32BufferAttribute(v,3));g.setIndex(I);return g
 }
 const U=C.champs={uTime:airs.uTime,uModeles:{value:null},uGens:{value:null},uHabits:{value:null},uFixe:{value:fixes.map(c=>new T.Color(c))},uCaches11:{value:0},uClameur:{value:new T.Vector4()},uJoie:{value:new T.Vector2()},uPeine:{value:new T.Vector2()},uOla:{value:new T.Vector4()},uSaut:{value:new T.Vector4(9,0,0,0)},uChut:{value:0},uFanfare:{value:0},uLices:{value:0},uBleu:{value:V(0,1,0)},uRouge:{value:V(0,1,0)}}
 const sommet=`
  uniform highp sampler2D uModeles,uGens;uniform float uTime,uChut,uFanfare,uCaches11;uniform vec4 uClameur,uOla,uSaut;uniform vec2 uJoie,uPeine;uniform vec3 uBleu,uRouge,uFixe[${fixes.length}];uniform float uVue[48],uLices;
  varying float vVue;varying vec3 vLieu;varying vec3 vA,vB,vC;varying vec3 vFil;
  mat3 rx3(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
  mat3 ry3(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
  mat3 rz3(float a){float c=cos(a),s=sin(a);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}
  float ecart(float a,float b){return abs(atan(sin(a-b),cos(a-b)));}
  float alea(float n){return fract(sin(n*12.9898)*43758.5453);}
  vec3 teinte(float c){return pow(vec3(mod(c,256.),mod(floor(c/256.),256.),floor(c/65536.))/255.,vec3(2.2));}
  vec4 lire(highp sampler2D t,int i){return texelFetch(t,ivec2(i&255,i>>8),0);}`
 const vie=`
   int iv=int(position.x+.5)*3,ig=int(position.y+.5)*6;
   vec4 p0=lire(uModeles,iv),p1=lire(uModeles,iv+1),p2=lire(uModeles,iv+2),siege=lire(uGens,ig),ame=lire(uGens,ig+1),etat=lire(uGens,ig+2),mine=lire(uGens,ig+3),t1=lire(uGens,ig+4),t2=lire(uGens,ig+5);
   float os=mod(p0.w,32.),genre=floor(p0.w/32.),quoi=floor(p2.w),clarte=fract(p2.w)/.96,h=atan(siege.x,siege.z),phase=ame.x,entrain=ame.y,equipe=ame.z,metier=mine.z,gout=fract(phase*7.31),lieu1=fract(phase*3.77);
   // La clameur part du côté de l'action et court le long des gradins ; chacun y répond à sa mesure et avec son retard.
   float retard=ecart(h,uClameur.z)*.27,elan=uClameur.x*clamp((uClameur.y-retard-.3*gout)*4.,0.,1.),noble=step(6.5,metier)*step(metier,7.5)+step(11.5,metier);
   float parti=equipe<-.5?uJoie.x:equipe>.5?uJoie.y:.5*(uJoie.x+uJoie.y),peine=clamp(equipe<-.5?uPeine.x:equipe>.5?uPeine.y:0.,0.,1.),vague=uOla.y*smoothstep(.62,.0,ecart(h,uOla.x));
   if(etat.z>43.5){elan=1.15*uLices*clamp(1.35-.6*gout,0.,1.);parti=0.;vague=0.;} // ceux des Lices ne suivent pas l'arène : seule la quintaine les lève
   float tranche=uTime*(.09+.04*gout)+phase,nt=floor(tranche),ut=fract(tranche),pose=smoothstep(0.,.07,ut)*smoothstep(1.,.93,ut),sort=alea(nt+phase*3.1);
   float humeur=step(.86,sort)*pose*.5*entrain;
   float e=((elan*(.45+.75*entrain)+parti*(.5+.6*entrain))*(1.-.85*peine)+humeur)*(1.-uChut)*(1.-.34*noble)+vague*1.5;
   float debout=max(1.-etat.x,smoothstep(.36,.74,e+.1*(gout-.5))),battre=smoothstep(.13,.32,e),lever=smoothstep(.5,.88,e)*(1.-noble*.7);
   float petit=step(ame.w,.8),bond=(smoothstep(.45,1.1,e)*(1.-.6*step(.01,vague))+petit*smoothstep(.12,.4,e)*.6)*(1.-noble)*abs(sin(uTime*(5.2+entrain*1.8)+phase))*.17;
   // Un coup porte : on sursaute, les plus proches d'abord.
   float ts=uSaut.x-ecart(h,uSaut.z)*.10-.12*gout,sursaut=uSaut.y*step(0.,ts)*exp(-ts*3.4)*smoothstep(0.,.06,ts);
   // Le mur vient de céder sous eux : ceux d'au-dessus décollent de leur banc.
   float souleve=uSaut.w*smoothstep(.42,.04,ecart(h,uSaut.z))*max(0.,sin(min(max(uSaut.x-.05*gout,0.)*6.4,3.1416)))*(.7+.6*gout);
   // Les bavards : deux voisins partagent la même horloge et se répondent.
   float duo=abs(mine.w),causer=step(.5,duo)*step(.45,alea(floor(uTime*.075+duo)+duo))*(1.-battre)*(1.-uChut)*(1.-sursaut),ouvre=step(.5,fract(uTime*.31+duo+step(0.,mine.w)*.5));
   vec3 but=mix(uBleu,uRouge,step(.5,equipe>.5?.25+.6*lieu1:equipe<-.5?.75-.6*lieu1:lieu1)),v=but-siege.xyz;float lacet=atan(-v.x,-v.z)-siege.w;lacet=clamp(atan(sin(lacet),cos(lacet)),-1.25,1.25);
   float fixer=1.-causer*(.55+.45*ouvre),cou=mix(-sign(mine.w)*(1.05-.2*gout),lacet,fixer)+.10*sin(uTime*.6+phase*3.)*(1.-battre);
   float bete=step(10.5,metier)*step(metier,11.5),coude=step(.62,sort)*step(sort,.80)*pose*(1.-debout)*(1.-battre)*(1.-bete)*step(metier,.5),croise=step(.44,sort)*step(sort,.62)*pose*(1.-battre)*step(metier,.5)*step(.4,gout);
   vec3 q=p0.xyz,n=p1.xyz;float respire=sin(uTime*(1.1+.5*gout)+phase*2.),monte=0.;
   // ---- Les bras : une pose de repos, puis ce que commande l'humeur. x lever, y écarter, z tourner vers l'intérieur, w plier le coude.
   if(os>1.5&&os<5.5||os==8.||os==12.){
    float f=os==2.||os==4.||os==12.?-1.:1.,w=uTime*(12.5+3.*gout)+phase*4.,g=uTime*(6.4+1.6*gout)+phase*2.;
    vec4 b=mix(vec4(.36,.08,.12,.74),vec4(.14,.13,.02,.42),debout);b.x+=.03*respire;
    b=mix(b,vec4(1.0,.0,.36,2.06),coude);b=mix(b,vec4(.62,.05,1.02,1.62),croise);
    if(causer>.5)b=mix(b,vec4(.62+.14*sin(uTime*3.1+phase),.12,.1,1.35+.35*sin(uTime*4.3+phase)),ouvre*step(0.,f*sign(mine.w))*.9);
    b=mix(b,vec4(.86,.0,.50+.25*sin(w),1.24),battre*(1.-lever*step(gout,.72)));
    if(gout<.46)b=mix(b,vec4(2.74+.2*sin(g+f*.5),-.3+.17*sin(g*1.2+f),.0,.42+.26*sin(g+1.+f*.4)),lever);
    else if(gout<.72)b=mix(b,f>0.?vec4(2.35+.42*sin(g*1.25),-.06,.06,.95-.55*sin(g*1.25)):vec4(.7,.1,.5,1.5),lever);
    b=mix(b,f>0.?vec4(1.5,.0,.12-lacet*.7,.08):vec4(.4,.1,.2,.8),step(.80,sort)*step(sort,.86)*pose*(1.-lever)*step(metier,.5));
    b=mix(b,vec4(1.22,.0,.5,2.16),max(clamp(sursaut*1.5,0.,1.)*step(.52,lieu1),uCaches11*step(.42,fract(gout*7.3+phase*1.7))));
    b=mix(b,gout<.5?vec4(2.6,-.36,.04,1.3):vec4(.30,.02,.24,.5),peine*(1.-vague));
    b=mix(b,vec4(2.8,-.26,.0,.3),clamp(vague,0.,1.)*step(metier,7.5));
    if(metier==1.){float d=max(battre,step(.55,sort)*pose*.8);b=vec4(.52,.12,.34,1.02+.34*d*max(0.,sin(uTime*11.+f*1.57)));}
    else if(metier==2.)b=mix(vec4(.5,.05,.3,.9),f>0.?vec4(1.42,.0,.42,1.05):vec4(1.3,.0,.5,.7),uFanfare);
    else if(metier==3.&&f>0.){b=mix(vec4(.5,.1,.06,1.2),vec4(1.12,.0,.36,2.0),step(.4,sort)*step(sort,.6)*pose*(1.-battre));b=mix(b,vec4(2.05+.16*sin(g),-.1,.0,.62),max(lever,battre*.8));}
    else if(metier==4.&&f>0.)b=mix(vec4(.62,.16,.0,1.2+.08*respire),vec4(2.05+.12*sin(g),-.1+.42*sin(g*.62),.0,.62),max(battre,clamp(vague,0.,1.)));
    else if(metier==10.&&f>0.)b=mix(b,vec4(2.72+.3*sin(g*1.3),-.12+.34*cos(g*1.3),.0,.4),max(battre,clamp(vague,0.,1.)));
    else if(metier==5.)b=f>0.?vec4(.42,.04,.62+.10*sin(uTime*13.),1.5):vec4(.62,.34,.1,1.35);
    else if(metier==6.)b=vec4(.34,.2,.22,1.18);
    else if(metier==8.)b=f>0.?vec4(.3,.24,.0,1.1):vec4(.05,.1,.0,.12);
    else if(metier==9.)b=vec4(1.12,-.06,-.12,2.3);
    else if(metier==12.)b=f>0.?mix(vec4(.55,.14,.0,1.15),vec4(2.25+.08*sin(g*.5),-.12,.0,.55),smoothstep(.45,.8,e)):b;
    vec3 E=vec3(f*.235,.255,0.),S=vec3(f*.235,.455,0.);
    if(os>3.5){if(p2.x>0.&&os==8.)q+=vec3(.25,.5,.35)*sin(uTime*(6.+2.*gout)+phase-p2.x*42.)*p2.x*(.5+.9*battre);mat3 r=rx3(b.w);q=r*(q-E)+E;n=r*n;}
    mat3 r=rz3(f*b.y)*ry3(f*b.z)*rx3(b.x);q=r*(q-S)+S;n=r*n;monte=.05*lever+.03*sursaut;q.y+=monte;
   }
   else if(os==1.){ // la tête : elle suit les combattants, acquiesce, se rejette en arrière, tombe quand le camp perd
    mat3 r=ry3(cou*.68)*rx3(.06*sin(uTime*1.3+phase)*(1.-battre)+.24*lever-.10*uChut-.46*peine*step(.3,gout)+.22*sursaut+causer*ouvre*.07*sin(uTime*7.+phase)+coude*.12)*rz3(.07*sin(uTime*.5+phase*2.)+.10*causer);vec3 N=bete>.5?vec3(0.,.12,-.02):vec3(0.,.56,0.);
    if(p2.x>0.)q.xz+=vec2(.6,1.)*sin(uTime*2.6+phase-p2.x*20.)*p2.x;q=r*(q-N)+N;n=r*n;q.y-=.045*peine;
   }
   else if(os==6.){q=mix(q,p2.xyz,debout);n=normalize(mix(n,vec3(n.x,.12,-1.),debout*.85));}
   else if(os==7.){mat3 r=rz3(.6*sin(uTime*(7.+4.*e)+phase));q=r*(q-vec3(0.,-.3,.26))+vec3(0.,-.3,.26);n=r*n;}
   else if(os==9.)q.y+=.03*abs(sin(uTime*4.+phase));
   else if(os==10.){float f=sign(q.x),l=max(battre,step(.5,sort)*.7);mat3 r=rz3(-f*(.35+.2*sin(uTime*8.+phase))*l)*rx3(2.7*l+.4);vec3 S=vec3(f*.16,1.1,.17);q=r*(q-S)+S;n=r*n;q.y+=.03*abs(sin(uTime*4.+phase));}
   else if(os==11.){if(p2.x>0.)q.z+=p2.x*sin(uTime*5.+phase+q.x*9.);mat3 r=rx3(-1.25*(1.-uFanfare)+.03*sin(uTime*9.)*uFanfare);vec3 S=vec3(0.,.72,-.2);q=r*(q-S)+S;n=r*n;q.yz-=vec2(.36,.0)*(1.-uFanfare);}
   else if(p2.x>0.)q.xz+=vec2(.8,1.)*sin(uTime*4.+phase-q.y*8.)*p2.x;
   // Le buste se penche, se tourne un peu, respire ; il recule quand le coup porte.
   if(os!=6.&&bete<.5){mat3 r=ry3((os==1.?.32:.36)*cou)*rx3(-(.05+.38*coude+.13*uChut+.12*peine)*(1.-.5*debout)+.17*sursaut+.05*lever*sin(uTime*5.+phase)+.012*respire)*rz3(.035*sin(uTime*(.8+.4*gout)+phase*3.)+.05*battre*sin(uTime*3.+phase));q=r*q;n=r*n;}
   q.xz*=etat.y;q.y+=debout*.2+bond+.06*sursaut;q.y+=.34*souleve;q.z-=.17*debout*etat.x;q.x+=.03*sin(uTime*(1.1+entrain)+phase)*(1.+1.6*battre)*(1.-noble);
   mat3 poste=ry3(siege.w);vec3 objectNormal=poste*n,transformedLieu=siege.xyz+poste*(q*ame.w);
   // ---- Ce que montre le visage, quelle étoffe, quelles couleurs.
   float cligne=step(.965,sin(uTime*(.8+.4*gout)+phase*9.)),crie=smoothstep(.34,.52,e),parle=causer*ouvre*step(-.1,sin(uTime*10.+phase*5.)+.6*sin(uTime*3.7+phase)),yeux=sursaut>.22?2.:peine>.45?3.:max(cligne,step(.7,crie)*step(.62,gout))>.5?1.:0.;
   float bouche=sursaut>.22?2.:peine>.45?3.:crie>.5?(sin(uTime*(5.+3.*gout)+phase*3.)>-.35?2.:1.):parle>.5?2.:e>.13||gout>.66?1.:0.;
   vec2 fil=vec2(floor(p1.w/4096.),mod(p1.w,4096.))/4095.,pas=vec2(0.);
   if(genre==1.)pas=vec2(mod(mine.x,8.)*2.,yeux);else if(genre==2.)pas=vec2(floor(mine.x/8.)*2.,bouche);
   else if(genre==3.){float m=mod(mine.y,16.);pas=vec2(mod(m,8.)*2.,floor(m/8.)*2.);}else if(genre==4.)pas.x=mod(floor(mine.y/16.),8.)*2.;else if(genre==5.)pas.x=floor(mine.y/128.)*2.;
   vFil=vec3(fil+pas/16.,genre>.5&&genre<2.5?1.:0.);
   vec3 c1=teinte(t1.x),c2=teinte(t1.y),c3=teinte(t1.z),c=quoi<.5?c1:quoi<1.5?c2:quoi<2.5?c3:quoi<3.5?teinte(t1.w):quoi<4.5?teinte(t2.x):quoi<5.5?teinte(t2.y):quoi<6.5?teinte(t2.z):quoi<7.5?teinte(t2.w):uFixe[int(quoi-7.5)];
   float o=clarte*etat.w;vA=c*o;vB=(quoi<.5?c2:quoi==5.?c3:quoi==6.?uFixe[5]:quoi==12.?c2:c*.72)*o;vC=(quoi==6.?uFixe[0]:c3)*o;vVue=uVue[int(etat.z+.5)];`
 C.matiere=(voile=false)=>{
  const m=new T.MeshLambertMaterial();m.customProgramCacheKey=()=>'cohue'+(voile?1:0)
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,ciel.commun,U,{uVue:{value:S.vue}})
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>'+sommet).replace('#include <beginnormal_vertex>',vie).replace('#include <begin_vertex>','vec3 transformed=transformedLieu;').replace('#include <project_vertex>','#include <project_vertex>\nvLieu=transformed;if(vVue<.004)gl_Position=vec4(2.,2.,2.,1.);')
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vVue;varying vec3 vLieu;varying vec3 vA,vB,vC;varying vec3 vFil;uniform sampler2D uHabits;'+ciel.glsl)
    .replace('#include <clipping_planes_fragment>',voile?'if(vVue<.999&&fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>vVue)discard;':'')
    .replace('#include <color_fragment>','{vec4 f=texture2D(uHabits,vFil.xy);diffuseColor.rgb=vFil.z>.5?vA*(1.-f.a)+f.rgb*min(1.,.35+vA.r*1.4):mix(mix(vA,vB,f.g),vC,f.b)*(f.r*2.);}')
    .replace('#include <opaque_fragment>','outgoingLight*=nuage(vLieu.xz);\n#include <opaque_fragment>')}
  return m
 }
 C.axe=V(0,0,-1);const vers=V()
 C.finesse=(centre,avant=2,seuils=C.seuils)=>{const L=vers.copy(centre).sub(camera.position).length(),[A,B]=seuils;return L<A-(avant>0?.5:0)&&vers.dot(C.axe)>.72*L?0:L<B-(avant>1?.7:0)?1:2}
 const nombres=(d,H)=>{const t=new T.DataTexture(d,256,H,T.RGBAFormat,T.FloatType);t.minFilter=t.magFilter=T.NearestFilter;t.generateMipmaps=false;t.needsUpdate=true;return t}
 C.monter=()=>{
  const F=coulisses.file;let suite=null
  let toile=null;const peindre=()=>{toile??=habits();const q=toile.next();if(!q.done){F.unshift(peindre);return}
   const t=new T.DataTexture(q.value,C.N,C.N,T.RGBAFormat);t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=min(4,R.capabilities.getMaxAnisotropy());t.needsUpdate=true;U.uHabits.value=t}
  if(layered)F.push(peindre)
  const taille=()=>{suite??=C.tailler();for(let i=0;i<5;i++)if(suite.next().done){C.dresser();if(layered){U.uModeles.value=nombres(...emballe(C.points));U.uGens.value=nombres(...registre());C.points=null}return}F.unshift(taille)};F.push(taille)
  const fige=layered?null:new T.MeshLambertMaterial({vertexColors:true}),matieres=layered?[C.matiere(false),C.matiere(true)]:[fige,fige]
  for(let k=0;k<20;k++)F.push(()=>{const s=S.secteurs[k],ids=s.ids.flatMap(i=>C.plans[i]),a=(s.ids[0]+.5)*PAS,c=V(23.2*sin(a),4.5,23.2*cos(a));s.centre=c;s.peuple=matieres;s.spectateurs=ids.length;s.gens=(layered?[0,1,2]:[2]).map(fin=>{const g=layered?C.maille(ids,fin):C.figer(ids),m=new T.Mesh(g,matieres[0]);g.boundingSphere=new T.Sphere(c,5.4);m.visible=false;land.add(m);return m})})
  F.push(()=>{if(!C.ailleurs.length||typeof town!=='object')return;const G=new T.Group(),n0=C.gens.length;G.matrixAutoUpdate=false;G.userData.q='gradins';G.visible=false
   G.lots=[0,1,2].map(k=>{const ids=C.ailleurs.flatMap((s,i)=>s.lot===k?[n0+i]:[]),w=toWorld(-51.8,62.7+5.4*k),c=V(w.x,1.9,w.z);return {centre:c,fin:2,gens:(layered?[0,1,2]:[2]).map(fin=>{const g=layered?C.maille(ids,fin):C.figer(ids),m=new T.Mesh(g,matieres[0]);g.boundingSphere=new T.Sphere(c,4.6);g.boundingBox=new T.Box3(V(c.x-4,c.y-2,c.z-4),V(c.x+4,c.y+2.6,c.z+4));m.visible=false;G.add(m);return m})}});G.matieres=matieres
   town.add(G);gradins=G})
 }
 C.suivre=()=>{const G=typeof gradins==='object'?gradins:null;if(!G?.lots||!G.visible)return;if(!G.droit){G.droit=true;G.matrix.copy(town.matrixWorld).invert();G.updateMatrixWorld(true)}
  const q=S.vue[LICES]=tribune.value>.996?1:tribune.value,flou=q<1?1:0;camera.getWorldDirection(C.axe);for(const s of G.lots){s.fin=C.finesse(s.centre,s.fin,[12.5,26]);s.gens.forEach((m,k)=>{m.visible=k===min(s.fin,s.gens.length-1);m.material=G.matieres[flou]})}}
 if(!R.software)C.monter()
 listeners.push((name,e)=>{
  if(name==='round'){C.peine[0]=C.peine[1]=C.deuil[0]=C.deuil[1]=0;C.saut.f=0;C.sonne=t+1.6;C.fini=false}
  else if(name==='hit'){const p=e.q,k=p===a?0:1,f=clamp(.35+.05*(e.points||6),0,1);Object.assign(C.saut,{t,f,h:atan2(a.x+b.x,a.z+b.z),k})}
  else if(name==='parry'||name==='smashed'||name==='smash')Object.assign(C.saut,{t,f:.6,h:atan2(a.x+b.x,a.z+b.z)})
  else if(name==='drop'&&e.loss>0)Object.assign(C.saut,{t,f:.9,h:atan2(e.p.x,e.p.z)})
  else if(name==='entree'&&e?.acte==='fanfare')C.sonne=t+3.4
  else if(name==='tick'){
   if(closing>0&&bot&&!C.fini&&!roam.active){C.fini=true;const A=fight.tally?.(a)??a.hp,B=fight.tally?.(b)??b.hp;if(A!==B){const k=A>B?0:1,v=k?b:a;C.vainqueur=k;C.deuil[1-k]=1;C.sonne=t+3;S.joie[1-k]=.1;roar.value=max(roar.value,1.6);roar.at=t;fumees.fleurs?.(v.x,v.z)}else C.vainqueur=-1}
   if(C.fini&&closing>0&&C.vainqueur>=0)S.joie[C.vainqueur]=max(S.joie[C.vainqueur],1.25)
   for(const k of [0,1])C.peine[k]=mix(C.peine[k],C.deuil[k],min(1,e.d*3.2))
  }
  if(name==='tick'||name==='draw'&&typeof stage==='object'&&stage)C.fanfare=mix(C.fanfare,t<(C.sonne||0)?1:0,min(1,(e?.d||1/60)*7))
  if(name!=='draw'||R.software)return
  U.uLices.value=typeof gallery==='object'?gallery.value.z:0;C.suivre()
  U.uClameur.value.set(roar.value,t-roar.at,roar.from,0);U.uJoie.value.set(...S.joie);U.uPeine.value.set(...C.peine);U.uOla.value.set(S.ola.angle,S.ola.force,0,0);U.uChut.value=S.chut;U.uFanfare.value=C.fanfare;U.uCaches11.value=mix(U.uCaches11.value,typeof acharne==='object'&&acharne.actif?acharne.voile:0,.06)
  U.uSaut.value.set(max(0,t-C.saut.t),t-C.saut.t<2?C.saut.f:0,C.saut.h,t-C.saut.t<2&&C.saut.pres||0);U.uBleu.value.set(a.x,1.2,a.z);if(roam.active)U.uRouge.value.copy(U.uBleu.value);else U.uRouge.value.set(b.x,1.2,b.z)
 })
}
//@@ coursive.js
'use strict'
const coursive={oeil:24.15,monte:.3,fond:25,blocs:[]}
fight.oeil=(tx,ty,tz,cx,cy,cz)=>{
 const R9=coursive.oeil;if(hypot(cx,cz)<=R9)return null
 const dx=cx-tx,dz=cz-tz,A=dx*dx+dz*dz,B=tx*dx+tz*dz,L=sqrt(A),k=clamp((-B+sqrt(max(0,B*B-A*(tx*tx+tz*tz-R9*R9))))/A),perdu=L*(1-k),h=L*k,x=tx+dx*k,y=cy+perdu*coursive.monte,z=tz+dz*k
 let bas=0;for(const p of [a,b])bas=max(bas,atan2(y-p.floor,max(.5,((x-p.x)*dx+(z-p.z)*dz)/L)))
 const vise=atan2(y-ty,h),milieu=max(min(vise,bas+.06-camera.fov*PI/360),vise-.05*perdu);return [x,y,z,y-ty-h*Math.tan(milieu)]
}
fight.degage=(tx,tz)=>{
 const v=typeof final9==='object'&&final9.p;if(v){tx=v.x;tz=v.z}
 const ex=camera.position.x,ez=camera.position.z,L=hypot(ex-tx,ez-tz)||1,sx=(ex-tx)/L,sz=(ez-tz)/L,re=hypot(ex,ez),he=atan2(ex,ez)
 for(let i=0;i<walls.length;i++){const w=walls[i],x=w.position.x-tx,z=w.position.z-tz,le=x*sx+z*sz,gros=i%10===2?.55:0;w.visible=!(le>0&&le<L+2.8&&abs(x*sz-z*sx)<2.52+gros+max(0,L-le)*camera.aspect*.5||re>20.05&&abs(angleDiff(w.rotation.y,he))*re<2.75+gros)}
}
if(!R.software){
 const S=tribunes,{ruban,portail,loge,rang,haut,vantail,drap,couleurs:{pale,miel,miel2,chene,chene2,azurT,gueules,or}}=S.outils,PAS=S.pas,g=grain,Rf=coursive.fond,V0=22.25,V1=24.25,Vm=23.25,pied=1.3,cintre=9
 const avec=(M,i,f)=>{const n=M.n;f();M.lots.push([n,M.n,i])}
 const ras=(M,x0,x1,n)=>ruban(M,x0,x1,n,[[20.515,0,.5],[20.515,.34,.84],[20.55,.385],[21.26,.385,.94],[21.3,.34,.8],[21.3,0,.46]],0xcfb387,g.dalle)
 function reste(M,i){
  const h=i*PAS,a0=h-PAS/2,a1=h+PAS/2,p=portail(i),r=dice(i*17+3)
  if(p)M.at(0,0,0,h,()=>{M.box(0,-.05,21.3,2.84,.2,.9,0xc3a87e,g.dalle,{skip:'u',fade:.7});for(const f of [-1,1])M.box(f*1.76,.19,20.62,.8,.38,1.24,0xcfb387,g.dalle,{skip:'u',fade:.55})})
  else ras(M,a0,a1,2)
  ruban(M,a0,a1,2,[[21.28,.0,.62],[22.2,.0,.8]],0xb2966c,g.dalle);ruban(M,a0,a1,2,[[22.2,.0,.84],[24.3,.0,.84]],0xc6aa7e,g.dalle);ruban(M,a0,a1,2,[[24.3,.0,.7],[Rf,.0,.5]],0xa98d66,g.dalle)
  ruban(M,a0,a1,2,[[Rf,-.06,.7],[29.5,-.06]],0x9a8a5c,g.herbe)
  ruban(M,a0,a1,2,[[24.86,0,.5],[24.86,.46,.82],[Rf,.55,.9]],miel2,g.dalle)
  M.at(0,0,0,a0,()=>{M.box(0,2.5,24.9,.44,5,.3,pale,g.dalle,{skip:'btu',fade:.66});M.box(0,4.72,24.84,.62,.28,.44,pale,g.dalle,{skip:'b'});M.box(0,.4,24.82,.6,.8,.44,miel2,g.dalle,{skip:'bu',fade:.6})})
  ruban(M,a0,a1,2,[[Rf,4.84,.7],[24.8,4.92,.9],[24.8,5.0],[Rf+.03,5.01]],pale,g.dalle)
  if(p){
   ruban(M,a0,a1,2,[[Rf,4.1,.8],[Rf,4.86]],miel,g.pierre);M.at(0,0,0,h,()=>{
    for(const f of [-1,1])M.box(f*1.72,2.1,24.98,.78,4.2,.3,miel,g.pierre,{skip:'bu',fade:.7});M.sheet([[1.4,0,24.99],[-1.4,0,24.99],[-1.4,4.2,24.99],[1.4,4.2,24.99]],0x2a1c18,0,{single:true})
    M.at(0,0,4.12,0,()=>{vantail(M,-1);vantail(M,1)});M.at(0,2.7,0,0,()=>arc8(M,1.31,.42,24.62,24.95,24.86,{n:11,tons:[miel2,pale],couche:g.dalle,clef:.09,avance:.09}))
    M.box(0,3.72,24.94,2.9,.96,.1,miel,g.pierre,{skip:'b'})});return}
  ruban(M,a0,a1,2,[[Rf,.5,.7],[Rf,2.62,.94]],miel,g.pierre);ruban(M,a0,a1,2,[[Rf,2.84,.8],[Rf,4.88,.96]],miel,g.pierre);ruban(M,a0,a1,2,[[Rf,2.6,.66],[24.86,2.68,.9],[24.86,2.8],[Rf,2.88]],pale,g.dalle)
  M.at(0,0,0,h,()=>{const camp=S.outils.camp(i)<0?azurT:gueules,k=(i*7+3)%5
   if(k<2){const n=lamps.length;M.at(0,2.02,Rf-.02,0,()=>craft.bracketLamp(M,0,0,.4));lamps.length=n;drap(M,0,4.62,Rf-.05,1.1,1.3,camp)}
   else if(k===2){
    for(const y of [.95,1.85])M.box(0,y,24.86,1.9,.1,.1,chene,g.bois);for(let q=-2;q<=2;q++){const x=q*.36;M.box(x,1.32,24.76,.05,2.5,.05,q%2?chene2:0xb07a48,g.bois,{rx:.05});M.lathe(x,2.56,24.82,[[.055,0],[.05,.07],[0,.28]],0xb9c6d6,0,5)}drap(M,0,4.6,Rf-.05,1.0,1.2,camp)}
   else if(k===3){
    M.box(0,3.86,Rf-.01,.3,1.1,.04,0x33231f,0,{skip:'b'});for(const f of [-1,1])M.box(f*.24,3.86,Rf-.06,.18,1.3,.14,pale,g.dalle,{skip:'b'});M.box(0,4.56,Rf-.06,.7,.18,.18,pale,g.dalle,{skip:'b'})
    M.box(0,.5,24.62,1.9,.1,.4,0xb07a48,g.bois);for(const f of [-1,1])M.box(f*.72,.23,24.62,.14,.46,.34,chene,g.bois,{skip:'tu'})}
   else{M.lathe(0,3.7,Rf-.06,[[.5,-.04],[.47,.02],[.25,.09],[0,.12]],camp,0,14,{rx:-PI/2});M.lathe(0,3.7,Rf-.08,[[.52,0],[.49,.06],[.44,.05]],or,0,14,{rx:-PI/2});for(const [x,s] of [[-.5,1],[.32,.86]])M.lathe(x,0,24.5,[[.27*s,0],[.35*s,.4*s],[.28*s,.8*s],[.24*s,.8*s],[0,.76*s]],0xa8703e,g.bois,11)}
   for(let q=0;q<4;q++){const x=r(-1.5,1.5),z=r(21.7,24.2),a=r(tau),l=r(.12,.3);M.sheet([[x,.02,z],[x+l*cos(a),.03,z+l*sin(a)],[x+l*cos(a)+.03,.03,z+l*sin(a)+.03],[x+.03,.02,z+.03]],0xd9b75e,0)}})
 }
 function berceau(M,i){
  const h=i*PAS,P=[[V1,0,.34],[V1,pied,.56]];for(let k=1;k<cintre;k++){const v=PI*k/cintre;P.push([Vm+cos(v),pied+sin(v),.56-.14*sin(v)])}P.push([V0,pied,.56],[V0,0,.34]);ruban(M,h-PAS/2,h+PAS/2,2,P,miel2,g.pierre)
  if(i%2)M.at(0,0,0,h,()=>{const n=lamps.length;M.at(0,1.86,V1-.03,0,()=>craft.bracketLamp(M,0,0,.3));lamps.length=n;M.disc(0,1.86,V1-.42,.09,0xffc56a,0,6,1,{glow:-1.3})})
 }
 function tranche(M,i,s,ouverte){
  const lo=loge(i),po=portail(i),dessus=r=>r<21.3?2.52:po?2.5:lo?2.86:haut(min(3,floor((r-21.3)/.93+1e-6))),arche=r=>pied+sqrt(max(0,1-(r-Vm)**2)),L=[20.72,21.3,V0,V1,Rf+.02];if(!po&&!lo)L.push(rang(1),rang(2),rang(3));if(ouverte)for(let k=1;k<cintre;k++)L.push(Vm-cos(PI*k/cintre))
  L.sort((x,y)=>x-y)
  M.at(0,0,0,i*PAS+s*PAS/2,()=>{
   const face=(P,x=0,layer=g.pierre)=>{const f=M.n;for(const [r,y,k=1] of s>0?P:[...P].reverse())M.vert(s*x,y,r,s,0,0,r,y,layer,0,0,k);for(let k=1;k<P.length-1;k++)M.tri(f,f+k,f+k+1)},quad=(ra,rb,ba,bb,ta,tb,x,l,o=y=>mix(.62,1,clamp(y/1.4)))=>face([[rb,bb,o(bb)],[ra,ba,o(ba)],[ra,ta,o(ta)],[rb,tb,o(tb)]],x,l)
   M.color(miel2);for(let k=1;k<L.length;k++){const ra=L[k-1],rb=L[k];if(rb-ra<1e-4)continue;const m=(ra+rb)/2,t=dessus(m),v=ouverte&&m>V0&&m<V1;quad(ra,rb,v?arche(ra):0,v?arche(rb):0,t,t)}
   M.color(pale);quad(20.5,20.72,0,0,.42,.46,0,g.dalle);quad(20.54,20.72,2.16,2.14,2.5,2.52,0,g.dalle)
   if(ouverte){
    for(let k=0;k<cintre;k++){const a0=PI*k/cintre,a1=PI*(k+1)/cintre,q=(v,R0)=>[Vm-cos(v)*R0,pied+sin(v)*R0,.94];M.color(k%2?pale:0xd8b88a);face([q(a1,1),q(a0,1),q(a0,1.25),q(a1,1.25)],.014,g.dalle)}
    M.color(pale);for(const [ra,rb] of [[V0-.25,V0],[V1,V1+.25]])quad(ra,rb,0,0,pied,pied,.014,g.dalle)}
   if(!po&&!lo)for(let k=0;k<4;k++){M.color(k%2?chene2:0xb07a48);quad(rang(k)+.56,rang(k)+.95,haut(k)+.2,haut(k)+.2,haut(k)+.34,haut(k)+.35,0,g.bois,()=>.86)}
  })
 }
 const bouchon=(M,i,s)=>M.at(0,0,0,i*PAS+s*PAS/2,()=>{M.color(miel2);const f=M.n,P=[[V1,0]];for(let k=0;k<=cintre;k++)P.push([Vm+cos(PI*k/cintre),pied+sin(PI*k/cintre)]);P.push([V0,0]);for(const [r,y] of s>0?P.reverse():P)M.vert(-s*.02,y,r,-s,0,0,r,y,g.pierre,0,0,.5);for(let k=1;k<P.length-1;k++)M.tri(f,f+k,f+k+1)})
 for(let k=0;k<8;k++)coulisses.file.push(()=>{
  const M=new Mason();M.lots=[];for(let i=k*5;i<k*5+5;i++){
   reste(M,i);avec(M,i,()=>{if(i!==gateIndex)berceau(M,i);for(const s of [-1,1]){const j=(i+s+40)%40,ouverte=i!==gateIndex&&j!==gateIndex;tranche(M,i,s,ouverte);if(!ouverte&&i!==gateIndex)bouchon(M,i,s)}})}
  const G=M.geometry(),E=new Float32Array(M.n).fill(40);for(const [n0,n1,i] of M.lots)E.fill(i,n0,n1);G.setAttribute('sect',new T.BufferAttribute(E,1));const m=new T.Mesh(G,S.secteurs[0].murs[1]);m.receiveShadow=true;m.visible=false;m.userData.nom='coursive';land.add(m);coursive.blocs.push(m)})
 const eteindre=S.effacer;S.effacer=d=>{
  eteindre(d);let on=false;if(!outside&&!roam.active)for(let i=0;i<40&&!on;i++)on=S.vue[i]<.999
  for(const m of coursive.blocs)m.visible=on
  for(const l of gateLeaves)l.pivot.visible=S.vue[gateIndex]>.5
 }
}
//@@ lice.js
'use strict'
let piste=null
if(!R.software){
 const N=1024,ETENDUE=44,toile=()=>{const c=document.createElement('canvas');c.width=c.height=N;return c.getContext('2d',{willReadFrequently:true})},px=v=>(v/ETENDUE+.5)*N,U=N/ETENDUE
 piste={hauteur:toile(),eau:toile(),terre:toile(),pour:'',texture:null,humide(x,z){const d=this.texture?.image.data;return d&&hypot(x,z)<21?d[(floor(px(z))*N+floor(px(x)))*4+1]/255:0}}
 const gris=(v,a=1)=>`rgba(${v},${v},${v},${a})`,tache=(g,x,z,r,v,a)=>{const q=g.createRadialGradient(px(x),px(z),0,px(x),px(z),r*U);q.addColorStop(0,gris(v,a));q.addColorStop(1,gris(v,0));g.fillStyle=q;g.fillRect(px(x-r),px(z-r),2*r*U,2*r*U)}
 const orniere=(P,force)=>{const g=piste.hauteur;g.lineCap='round';g.lineJoin='round';for(const s of [-1,1])for(const [l,v,a] of [[.34,176,.4*force],[.17,74,.85*force]]){g.strokeStyle=gris(v,a);g.lineWidth=l*U;g.beginPath();P.forEach(([x,z],i)=>{const [x0,z0]=P[max(0,i-1)],[x1,z1]=P[min(P.length-1,i+1)],L=hypot(x1-x0,z1-z0)||1;g.lineTo(px(x+s*.52*(z1-z0)/L),px(z-s*.52*(x1-x0)/L))});g.stroke()}}
 const autre=piste.autre={pour:'',texture:null,faite:false,jeton:0},solsDe=quoi=>{const l0=layout;layout=quoi;try{return grounds()}finally{layout=l0}}
 piste.dessiner=()=>{if(piste.pour===layout)return;const pour=piste.pour;autre.jeton++;piste.pour=layout
  if(autre.faite&&autre.pour===layout){[piste.texture,autre.texture]=[autre.texture,piste.texture];autre.pour=pour;champs.uPiste.value=piste.texture;return}
  autre.pour='';autre.faite=false;etaler(tracerPiste(),'piste')}
 piste.preparer=function*(quoi){
  while(aisance.travaux.some(o=>o.nom==='piste'))yield 'attend';if(quoi===piste.pour||autre.faite&&autre.pour===quoi)return;const n=++autre.jeton;autre.pour=quoi;autre.faite=false
  for(const _ of tracerPiste(quoi,autre)){yield;if(autre.jeton!==n)return}yield;if(autre.jeton===n){R.initTexture(autre.texture);autre.faite=true}}
 function* large14(d){const {data:v,width:n}=(ciel.commun.uVoile.value.remplir?.()||ciel.commun.uVoile.value).image,X=new Float32Array(N);for(let i=0;i<N;i++)X[i]=(((i+.5)/N-.5)*ETENDUE*.043+8)*n-.5
  for(let y=0;y<N;y++){const b=X[y],j=Math.floor(b),q=b-j,A=(j%n)*n,B=((j+1)%n)*n;for(let x=0,o=y*N*4+3;x<N;x++,o+=4){const a=X[x],i=Math.floor(a),p=a-i,i0=i%n,i1=(i+1)%n,h=v[(A+i0)*4]*(1-p)+v[(A+i1)*4]*p;d[o]=h+(v[(B+i0)*4]*(1-p)+v[(B+i1)*4]*p-h)*q+.5}if(y%128===127)yield}}
 function* tracerPiste(quoi=layout,cible=piste){
  const {hauteur:H,eau:E,terre:S}=piste,moi={};piste.tient=moi;for(const g of [H,E,S])if(g.canvas.width!==N)g.canvas.width=g.canvas.height=N
  try{const r=dice(91),sols=solsDe(quoi),pondre=()=>{for(const g of [H,E,S])g.getImageData(0,0,1,1)};for(const [g,v] of [[H,128],[E,0],[S,128]]){g.globalCompositeOperation='source-over';g.fillStyle=gris(v);g.fillRect(0,0,N,N)}
  for(let i=0;i<420;i++){const a=r(tau),R=20*sqrt(r());tache(H,R*sin(a),R*cos(a),r(.2,1.1),r()<.5?100:158,.22);if(i%3===0)tache(S,R*sin(a),R*cos(a),r(.8,3),r()<.5?92:158,.2);if(i%35===34){pondre();yield}}
  let n=0;H.lineWidth=.035*U;for(let R=6.6;R<19.6;R+=.17){const a=r(tau),l=r(1.2,4.2);H.strokeStyle=gris(r()<.5?104:150,.3);H.beginPath();H.arc(N/2,N/2,R*U,a,a+l);H.stroke();if(++n%26===0){pondre();yield}}
  pondre();yield
  orniere([...Array(65)].map((_,i)=>{const a=i*tau/64,R=15.15+.28*sin(a*3);return [R*sin(a),R*cos(a)]}),.75);pondre();yield;orniere([...Array(34)].map((_,i)=>{const a=2.2+i*.1,R=14.2+.5*sin(a*2);return [R*sin(a),R*cos(a)]}),.5);pondre();yield
  for(let k=0;k<4;k++){const g0=gateAngle+k*PI/2,P=[];for(let i=0;i<=14;i++){const u=i/14,a=g0+(k%2?-1:1)*.95*u*u,R=mix(20.6,15.2,ease(u*1.05));P.push([R*sin(a),R*cos(a)])}orniere(P,1);pondre();yield}
  H.fillStyle=gris(80,.6);for(let i=0;i<230;i++){const a=i*.0545,R=17.1+.35*(i%2)+r(-.1,.1);H.beginPath();H.ellipse(px(R*sin(a)),px(R*cos(a)),.1*U,.13*U,-a,0,tau);H.fill()}
  for(const h of tribunes.fontaines){const p=(R,s)=>[R*sin(h)+s*cos(h),R*cos(h)-s*sin(h)];for(const [R,s,q,v,a] of [[19.5,0,3.1,150,.8],[19.4,.3,2.1,215,.9],[19.2,-.3,1.15,255,1],[18.5,.7,.8,250,.9],[18.7,-1.1,.55,240,.8],[17.4,.2,1.3,140,.6]])tache(E,...p(R,s),q,v,a);tache(H,...p(19.1,0),1.5,84,.7);pondre();yield}
  {const q=S.createRadialGradient(N/2,N/2,18.2*U,N/2,N/2,20.9*U);q.addColorStop(0,gris(60,0));q.addColorStop(1,gris(40,.72));S.fillStyle=q;S.fillRect(0,0,N,N)}
  pondre();yield;tache(S,0,0,6.5,172,.5);pondre();yield
  S.save();S.translate(N/2,N/2);S.filter='blur(7px)';for(const pad of sols){const s=pad.side,u0=pad.deck?0:pad.start+.5,u1=pad.deck?pad.start:pad.end,w=pad.width+.18;S.fillStyle=gris(36,.62);S.beginPath();pad.axis==='x'?S.rect(s*u0*U,-w*U,s*(u1-u0)*U,2*w*U):S.rect(-w*U,s*u0*U,2*w*U,s*(u1-u0)*U);S.fill()}S.filter='none';S.restore()
  for(const pad of sols){const u=(pad.deck?pad.start+.7:pad.start-.7)*pad.side;tache(S,...(pad.axis==='x'?[u,0]:[0,u]),2.1,176,.5)}
  pondre();yield
  const t=cible.texture??=new T.DataTexture(new Uint8Array(N*N*4).fill(255),N,N,T.RGBAFormat),d=t.image.data
  for(const [g,c] of [[H,0],[E,1],[S,2]])for(let y=0;y<N;y+=64){const v=g.getImageData(0,y,N,64).data,o=y*N*4+c;for(let i=0;i<v.length;i+=4)d[o+i]=v[i];yield}
  if(!cible.large){cible.large=true;yield* large14(d)}
  t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=min(8,R.capabilities.getMaxAnisotropy());t.needsUpdate=true
  }finally{if(piste.tient===moi)for(const g of [H,E,S])g.canvas.width=g.canvas.height=1}
 }
 const grainSable=new T.TextureLoader().load('sable.webp');grainSable.wrapS=grainSable.wrapT=T.MirroredRepeatWrapping;grainSable.colorSpace=T.SRGBColorSpace;grainSable.anisotropy=min(8,R.capabilities.getMaxAnisotropy())
 const matiere=new T.MeshLambertMaterial({color:0xffffff}),champs={uParois:airs.uParois,uPare:airs.uPare,uMoyP:airs.uMoyP,uPiste:{value:null},uSable:{value:grainSable},uMiroir:{value:mirrorSky},uTime:airs.uTime,uPres:{value:0},uChoc29:airs.uChoc29={value:new T.Vector4(0,0,0,0)},uChocB29:airs.uChocB29={value:new T.Vector4(0,0,0,0)}};piste.pres=champs.uPres
 matiere.onBeforeCompile=s=>{
  Object.assign(s.uniforms,ciel.commun,champs)
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 plat29;varying vec3 vLieu,vNo29;varying float vNue;uniform sampler2D uVoile;uniform vec2 uVent;uniform float uOmbre;').replace('#include <project_vertex>','#include <project_vertex>\nvLieu=(modelMatrix*vec4(transformed,1.)).xyz;if(plat29.x!=0.)vLieu.xz=plat29;vNo29=mat3(modelMatrix)*normal;vNue=uOmbre<.01?1.:1.-uOmbre*smoothstep(.47,.64,textureLod(uVoile,(vLieu.xz-uVent)*.0088,0.).r);')
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
   varying vec3 vLieu,vNo29;varying float vNue;${layered?'precision highp sampler2DArray;uniform sampler2DArray uParois;uniform float uPare,uMoyP[10];':''}uniform sampler2D uPiste,uSable;uniform samplerCube uMiroir;uniform float uTime,uPres;uniform vec4 uChoc29,uChocB29;${ciel.glsl}
   // Incrustations de pierre : couleur, présence et joint, calculés au trait près.
   float dans(float x,float a,float b,float e){return smoothstep(a-e,a+e,x)*smoothstep(b+e,b-e,x);}
   void incruste(vec2 p,float r,float e,out vec3 c,out float m,out float j){
    c=vec3(0.);m=0.;j=0.;const vec3 ivoire=vec3(.86,.70,.45),brique=vec3(.47,.17,.075),ocre=vec3(.62,.30,.11),ardoise=vec3(.13,.17,.25);
    if(r<3.7){float k=atan(p.x,p.y)*24./6.2831853; // le disque, le soleil, l'anneau : chacun dans sa couronne, un seul se calcule
     if(r<1.15){float u=k*.5+.25*step(.62,r),z=floor(u),q=u-z,disque=smoothstep(1.06+e,1.06-e,r);c=(mod(z,2.)<.5?ocre*1.18:ivoire*.92)*disque;m=disque;j=disque*max(smoothstep(e+.012,.004,min(q,1.-q)*6.2831853*r/12.)*step(.2,r),smoothstep(e+.012,.004,abs(r-.62)));}
     else if(r<2.84){float i=floor(k+.5),d=(k-i)*6.2831853*r/24.,bout=mod(i,2.)<.5?2.7:2.18,w=.168*(1.-(r-1.3)/(bout-1.3)),creux=.168*(1.55-r)/.25;
      float rayon=dans(r,1.3,bout,e)*smoothstep(e,-e,abs(d)-w)*smoothstep(-e,e,abs(d)-creux),fond=dans(r,1.24,2.76,e)*(1.-rayon);c=(d>0.?ocre:ivoire)*rayon+ardoise*fond;m=max(rayon,fond);}
     else{float k2=k*2.,z=floor(k2),f=k2-z,b=dans(r,2.92,3.34,e),los=abs((fract(k+.5)-.5)*6.2831853*r/24.)+abs(r-3.13);c=mix((mod(z,2.)<.5?brique:ocre)*b,ivoire*1.08,b*smoothstep(e,-e,los-.13));m=b;j=b*smoothstep(e+.013,.004,min(f,1.-f)*6.2831853*r/48.);}
     float l=smoothstep(.045+e,.045-e,min(abs(r-1.15),min(abs(r-2.84),abs(r-3.42))));c=mix(c,ivoire,l);m=max(m,l);
    }else if(r>5.8&&r<6.2){float l=dans(r,5.9,6.06,e);c=ocre;m=l;}
    else if(r>16.3&&r<18.4){float a=atan(p.x,p.y),k=a*96./6.2831853,f=fract(k),b=dans(r,16.62,17.9,e);c=mod(floor(k),2.)<.5?ocre*.9:ivoire*.78;m=b;j=b*smoothstep(e+.02,.006,min(f,1.-f)*6.2831853*r/96.);float l=max(dans(r,16.46,16.6,e),dans(r,17.92,18.06,e));c=mix(c,ivoire,l);m=max(m,l);j=max(j,smoothstep(e+.016,.004,abs(r-16.61))+smoothstep(e+.016,.004,abs(r-17.91)));}
   }
   // Ce qu'un dernier coup a laissé dans le sol (onde-choc.js). x : la neige et le sable soufflés ; y : le creux d'une longue fente ; z : la neige repoussée au bord. px : la largeur d'un point de l'écran, au sol.
   vec3 choc29(vec2 P,float px){vec2 q=P-uChoc29.xy;float d=length(q);if(d>max(uChocB29.x,uChocB29.y*1.7)||d>uChoc29.z)return vec3(0.);
    float a=atan(q.x,q.y)/6.2831853+uChocB29.z,front=smoothstep(uChoc29.z,uChoc29.z-.7,d),L=max(.001,uChocB29.y)*(.42+1.05*textureLod(uVoile,vec2(a*2.,.37),0.).r),x=d+(textureLod(uVoile,vec2(a*9.,d*.05+.1),0.).g-.5)*L*.8,f=0.;
    if(d<uChocB29.x)for(int k=0;k<2;k++){float g=float(k),N=k==0?9.:14.,s=a*N+g*.5,i=floor(s),j=mod(i,N),h=fract(sin(j*12.9898+g*4.1+uChocB29.z*7.)*43758.5453),l=uChocB29.x*(k==0?.55+.45*fract(h*57.31):.26+.26*fract(h*57.31));if(d<l){
      float w=textureLod(uVoile,vec2(j*.137+h,d*.16),0.).r-.5,c=abs((s-i-.5-(h-.5)*.5)*6.2831853/N*d-w*1.1*smoothstep(.4,2.8,d)),e=(k==0?.036:.019)*(1.-d/l)*(.55+.9*textureLod(uVoile,vec2(d*.9,h),0.).g)+.002,E=max(e,px*.7);f=max(f,smoothstep(E,E*.2,c)*smoothstep(l,l*.9,d)*min(1.,e/E*1.3));}}
    return vec3(smoothstep(L,L*.42,x)*front,f*front,smoothstep(.28,.0,abs(x/L-1.12))*front)*uChoc29.w;}
   // Le relief du sol en un lieu, pour lui-même : les mêmes formes que plus bas, et deux grains plus fins que l'on ne voit que de près.
   // Là où la neige s'arrête, deux points voisins ne suivent pas le même chemin : la finesse de chaque image se donne alors à la main. Sans neige, l'appareil la trouve tout seul, et plus vite.
   #define SOUS9 false
   vec4 lu9(sampler2D t,vec2 u,vec2 X,vec2 Y){if(SOUS9)return textureGrad(t,u,X,Y);return texture2D(t,u);}
   ${layered?'vec4 lus9(highp sampler2DArray t,vec3 u,vec2 X,vec2 Y){if(SOUS9)return textureGrad(t,u,X,Y);return texture(t,u);}':''}
   float relief29(vec2 P){float r=length(P),f=0.;vec2 X=dFdx(P),Y=dFdy(P);vec4 s=texture2D(uPiste,P/44.+.5),b=texture2D(uVoile,P*.31);const vec3 g3=vec3(.32,.54,.14);vec3 choc=uChoc29.w>0.?choc29(P,.002):vec3(0.);/*neige28*/
    ${layered?`if(uPare>.5){f=(lus9(uParois,vec3(P/2.8,8.),X/2.8,Y/2.8).a-.45)*.8+(lus9(uParois,vec3(vec2(P.y*.62-P.x*.78,P.x*.62+P.y*.78)/6.7+.41,8.),X/6.7,Y/6.7).a-.45)*.55+(lus9(uParois,vec3(P/.97+.2,8.),X/.97,Y/.97).a-.45)*.24;}`:''}
    float g=dot(lu9(uSable,P*.159,X*.159,Y*.159).rgb,g3)+dot(lu9(uSable,P*.61+.37,X*.61,Y*.61).rgb,g3)*.6+dot(lu9(uSable,P*2.1+.11,X*2.1,Y*2.1).rgb,g3)*.22,inc,jo;vec3 c;incruste(P,r,.007,c,inc,jo);inc*=1.-.9*(1.-.75*choc.x)*smoothstep(.50,.74,b.r*.55+.1+s.r*.28+(r>16.?.07:-.03));
    float h=(s.r-.5)*.15+f*.034*(1.-inc)+g*.016*(1.-inc)-jo*inc*.012+inc*.008;/*neige29*/return h-.060*choc.y;}`)
  .replace('#include <color_fragment>',`#include <color_fragment>
   vec2 P=vLieu.xz,dPx=dFdx(P),dPy=dFdy(P);float rayon=length(P),pas=.75*length(abs(dPx)+abs(dPy)),loin=length(vViewPosition);vec4 sol=texture2D(uPiste,P/44.+.5),bru=texture2D(uVoile,P*.31);vec2 bru2=vec2(sol.a,.5); // sol.a : le même bruit, très large, déjà dans la piste
   float mouille=clamp(sol.g*1.12+(bru.r-.5)*.5*step(.02,sol.g),0.,1.),flaque=smoothstep(.80,.88,mouille);
   vec3 choc=uChoc29.w>0.?choc29(P,pas):vec3(0.);float foulee=0.,inc=0.,relief=0.;bool nu9=true; // nu9 : du sable ou de la pierre se voit ici. Sous une neige pleine, rien de tout cela ne se lit ni ne se calcule (neige.js)
   /*neige0*/
   if(nu9){float grainS=dot(lu9(uSable,P*.159,dPx*.159,dPy*.159).rgb,vec3(.32,.54,.14)),fin=.452,net=0.;vec3 foule=vec3(1.);vec4 cail=vec4(0.);
   // Le sable foulé (parements.js) : grains, graviers de trois couleurs, pas et griffures, lus à deux échelles pour qu'aucune trace ne revienne.
   ${layered?`if(uPare>.5){net=1.-smoothstep(.006,.030,pas);vec4 f1=lus9(uParois,vec3(P/2.8,8.),dPx/2.8,dPy/2.8),f2=lus9(uParois,vec3(vec2(P.y*.62-P.x*.78,P.x*.62+P.y*.78)/6.7+.41,8.),vec2(dPx.y*.62-dPx.x*.78,dPx.x*.62+dPx.y*.78)/6.7,vec2(dPy.y*.62-dPy.x*.78,dPy.x*.62+dPy.y*.78)/6.7);
    float grains=f1.r/uMoyP[8],loinS=f2.r/uMoyP[8];fin=.452+(grains-1.)*.55;
    foule=(grains*(.70+.30*loinS)*(.86+.26*clamp(bru.a*1.25-.135,0.,1.)))*(vec3(1.05,.98,.90)+vec3(-.10,.02,.18)*(clamp(bru.b*.6-.14,0.,.6)+f2.b*.4));
    cail=vec4((f1.b<.4?vec3(.52,.44,.34):f1.b<.72?vec3(.66,.50,.32):vec3(.40,.21,.12))*(.5+.8*f1.r),smoothstep(.30,.62,f1.g)*net*.8);
    foulee=(f1.a-.45)*net*.8+(f2.a-.45)*.55;}else `:''}fin=dot(lu9(uSable,P*.61+.37,dPx*.61,dPy*.61).rgb,vec3(.32,.54,.14));
   float clarS=clamp(1.65*grainS+.8*fin-.1174,.55,1.42)*(.80+.36*bru2.r)*(.42+.92*sol.b)*(1.-.30*smoothstep(.49,.27,sol.r))*(1.+.13*smoothstep(.53,.68,sol.r)),pasS=1.+.26*foulee;
   vec3 sableC=vec3(.715,.425,.185)*foule*(clarS*pasS);if(cail.a>0.)sableC=mix(sableC,cail.rgb*pasS,cail.a);
   vec3 pierreI,dallage=vec3(0.),c9;float joint,pierreR=0.,inc9,jo9;incruste(P,rayon,pas,pierreI,inc,joint);incruste(P,rayon,max(.012,pas*2.8),c9,inc9,jo9); // inc9, jo9 : les mêmes pierres aux bords plus larges, pour leur relief. Un bord d'un seul point se lisait en petits carrés, comme une corde
   // Le sable a mangé les bords et comble les joints : la pierre affleure par endroits. Ailleurs, elle ne se calcule pas.
   if(inc>.002||inc9>.002){
    float recouvert=1.-.9*(1.-.75*choc.x)*smoothstep(.50,.74,bru.r*.55+bru2.g*.2+sol.r*.28+(rayon>16.?.07:-.03));inc*=recouvert;inc9*=recouvert;
    dallage=pierreI*(.80+.42*lu9(uVoile,P*.9,dPx*.9,dPy*.9).g)*mix(.93,1.1,bru.a);${layered?`if(uPare>.5){vec4 t=lus9(uParois,vec3(P/1.45,0.),dPx/1.45,dPy/1.45);dallage*=pow(t.r/uMoyP[0],1.4);dallage=mix(dallage,sableC*.8,smoothstep(.45,.30,t.a)*.6);pierreR=(t.a-.5)*.010*net;}`:''}} // poli par les bottes, le sable resté dans les creux
   diffuseColor.rgb=mix(sableC,dallage,inc*.93);diffuseColor.rgb*=mix(1.,.46,smoothstep(.0,.62,mouille));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.14,.12),flaque*.55);diffuseColor.rgb*=1.-.86*choc.y;
   relief=(sol.r-.5)*.15+foulee*.034*(1.-inc9)+(grainS+fin*.6)*.016*(1.-inc9)-jo9*inc9*.012+inc9*.008+pierreR*inc;}
   relief=mix(relief,(sol.r-.5)*.01,flaque);relief-=.060*choc.y;`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   // Le sable est plat : son relief penche la normale du monde (NmS), sans passer par la vue ; le miroir des flaques s'en ressert.
   vec3 NmS=vec3(0.,1.,0.);{float force=clamp(1.3-loin/24.,.0,1.);if(uPres>.5){const float e=.0055;float h0=relief29(P);vec2 dh=vec2(relief29(P+vec2(e,0.))-h0,relief29(P+vec2(0.,e))-h0)/e*(1.-.9*flaque);NmS=normalize(vec3(-dh.x,0.,-dh.y)+vNo29);normal=mat3(viewMatrix)*NmS;}else if(force>0.){vec2 dh=vec2(dFdx(relief),dFdy(relief))*force;float det=dPx.y*dPy.x-dPx.x*dPy.y;NmS=normalize(vec3(dh.x*dPy.y-dh.y*dPx.y,det,dh.y*dPx.x-dh.x*dPy.x)*sign(det));NmS=normalize(NmS+vNo29-vec3(0.,1.,0.));normal=mat3(viewMatrix)*NmS;}}`)
  .replace('#include <opaque_fragment>',`
   // Vu de haut, un sable à peine humide ne renvoie rien : ni normale, ni miroir à calculer.
   if(mouille>.12||inc>.1){vec3 regard=normalize(vLieu-cameraPosition);float ras0=1.-abs(regard.y);ras0*=ras0;ras0=min(1.,ras0*ras0*1.6);
   if(flaque>.01||mouille*(.10+.9*ras0)>.12||inc*ras0>.1){vec3 Nm=normalize(mix(NmS,vec3(0.,1.,0.),flaque*.9));if(flaque>.01)Nm=normalize(Nm+vec3(sin(P.x*9.+uTime*2.1)+sin(P.y*13.-uTime*1.7),0.,cos(P.y*10.-uTime*1.9)+sin(P.x*12.+uTime*2.3))*.011*flaque);
    float rasant=pow(1.-clamp(dot(-regard,Nm),0.,1.),4.);vec3 rebond=reflect(regard,Nm);float brille=mouille*mix(.10,.92,flaque);
    if(brille*(.10+.9*rasant)>.012||brille>.12){vec3 image=textureCube(uMiroir,vec3(-rebond.x,rebond.yz),mix(3.6,.6,flaque)).rgb;outgoingLight=mix(outgoingLight,image,clamp(brille*(.10+.9*rasant),0.,.92));outgoingLight+=vec3(1.,.86,.62)*pow(max(0.,dot(rebond,uSoleil)),mix(40.,420.,flaque))*brille*mix(.35,1.6,flaque);}
    outgoingLight+=vec3(1.,.9,.7)*pow(max(0.,dot(rebond,uSoleil)),18.)*rasant*inc*.10;}}
   outgoingLight*=vNue;
   #include <opaque_fragment>`)
 }
 const sable=new T.Mesh(new T.CircleGeometry(21.2,72).rotateX(-PI/2),matiere);sable.receiveShadow=true;sable.userData.sand=true;land.add(sable);piste.sol=sable
 coulisses.file.push(()=>{if(piste.pour===layout){champs.uPiste.value=piste.texture;return}piste.pour=layout;const g=tracerPiste(),pas=()=>{if(g.next().done)champs.uPiste.value=piste.texture;else coulisses.file.unshift(pas)};pas()})
 listeners.push((name,e)=>{if(name==='round'&&coulisses.pret)piste.dessiner();if(name==='mirror')champs.uMiroir.value=e.on?null:mirrorSky})
}

const terrasses={}
if(!R.software){
 const {miel,miel2,pale,chene,chene2,azurT,gueules,or}=tribunes.outils.couleurs,g=grain,noir=0x2c1e1a
 const poteau=(M,x,z,h,w=.24,c=chene)=>{M.box(x,h/2,z,w,h,w,c,g.bois,{skip:'u',fade:.62});M.box(x,h+.03,z,w+.1,.08,w+.1,or,0);M.lathe(x,h+.07,z,[[w*.42,0],[w*.5,.07],[w*.2,.17],[0,.21]],or,0,7)}
 const embleme=(M,x,y,z,ry,w,h,c)=>M.at(x,y,z,ry,()=>{craft.banner(M,0,0,w,h,c,m=>{const s=w*.8,q=s*.3,b=-s*.1;m.sheet([...Array(8)].map((_,i)=>{const a=-PI/2+PI*i/7;return [q*sin(a),b+q*cos(a),-.02,.015]}),or,0);for(let i=-2;i<=2;i++){const a=i*.62,p=(r,x)=>[r*sin(a)+x*cos(a),b+r*cos(a)-x*sin(a),-.02,.015];m.sheet([p(s*.38,-s*.05),p(s*.38,s*.05),p(s*.6,s*.09),p(s*.6,-s*.09)],or,0)}},.015)})
 const joue=(M,a,b,w,h,c,l,k=.62)=>{for(const f of [-1,1])M.sheet([[a,0,f*w,0,k],[b,0,f*w,0,k],[b,h-.06,f*w,0,1],[a+.12,.02,f*w,0,.9]],c,l)}
 terrasses.charpente=(M,pad)=>{
  const {start:a,top:b,end:e,width:w,height:h,side:s}=pad,c=s>0?azurT:gueules,pente=Math.atan(h/(b-a)),L=hypot(b-a,h),m=(b+e)/2,l=e-b
  M.box(m,.14,0,l+.18,.28,2*w+.18,miel2,g.dalle,{skip:'u',fade:.6});M.box(m,h/2-.03,0,l-.02,h-.16,2*w-.2,noir,0,{skip:'u'})
  for(const f of [-1,1]){
   for(const x of [b+.1,m,e-.1])M.box(x,h/2+.1,f*(w-.06),.2,h-.2,.2,chene,g.bois,{skip:'tu',fade:.7})
   for(const x of [(b+m)/2+.05,(m+e)/2-.05])for(const q of [-1,1])M.box(x,h/2+.06,f*(w-.03),.12,hypot(l/2-.2,h-.5),.08,chene2,g.bois,{rz:q*atan2(l/2-.25,h-.5),skip:'tu'})
   M.box(m,h-.2,f*(w-.01),l+.12,.2,.16,chene2,g.bois);M.box(m,.36,f*(w-.02),l+.04,.12,.14,chene2,g.bois)
  }
  for(const z of [-w+.1,-w/2,0,w/2,w-.1])M.box(e-.06,h/2+.1,z,.2,h-.2,.18,chene,g.bois,{skip:'tu',fade:.7});for(let i=0;i<4;i++)for(const q of [-1,1])M.box(e-.02,h/2+.06,-w+.1+(i+.5)*(w-.1)/2,.08,hypot((w-.1)/2-.2,h-.5),.11,chene2,g.bois,{rx:q*atan2((w-.1)/2-.2,h-.5),skip:'tu'})
  M.box(e+.01,h-.2,0,.16,.2,2*w+.1,chene2,g.bois)
  const n=9;for(let i=0;i<n;i++)M.box(b+l*(i+.5)/n,h-.055,0,l/n-.018,.11,2*w-.02,[0xc08a55,0xb27c49,0xcb9660][i*7%3],g.bois,{skip:'u'});for(const f of [-1,1])M.box(m,h+.012,f*(w-.07),l,.03,.09,or,0,{skip:'u'});M.box(e-.06,h+.012,0,.09,.03,2*w,or,0,{skip:'u'})
  const r=13;for(let i=0;i<r;i++){const u=(i+.5)/r,x=mix(a,b,u);M.box(x,h*u-.055*cos(pente),0,L/r-.016,.11,2*w-.16,[0xb98350,0xc28c58,0xad7746][i*5%3],g.bois,{rz:pente,skip:'u'});if(i%2)M.box(x,h*u+.012,0,.07,.045,2*w-.5,chene,g.bois,{rz:pente,skip:'u'})}
  joue(M,a+.05,b,w-.16,h,0x6a452c,g.planche);for(const f of [-1,1]){M.box((a+b)/2,h/2-.02,f*(w-.07),L+.04,.2,.14,chene,g.bois,{rz:pente});M.box((a+b)/2,h/2+.095,f*(w-.07),L,.03,.1,or,0,{rz:pente,skip:'u'});for(const u of [.42,.72])M.box(mix(a,b,u),h*u/2,f*(w-.1),.16,h*u,.16,chene,g.bois,{skip:'tu',fade:.7})}
  for(const f of [-1,1])for(const x of [b+.08,e-.08])poteau(M,x,f*(w+.02),h+.02);for(const f of [-1,1]){embleme(M,m,h-.32,f*(w+.1),f>0?PI:0,1.05,.86,c)}embleme(M,e+.12,h-.32,0,-PI/2,1.25,.92,c)
 }
 terrasses.pierre=(M,pad)=>{
  const {start:a,top:b,end:e,width:w,height:h,side:s}=pad,c=s>0?azurT:gueules,m=(b+e)/2,l=e-b,L=hypot(b-a,h),pente=Math.atan(h/(b-a)),n=15
  M.box(m,.2,0,l+.24,.4,2*w+.24,miel2,g.dalle,{skip:'u',fade:.58});M.box(m,h/2,0,l,h-.12,2*w,miel,g.pierre,{skip:'tu',fade:.72});M.box(m,h-.16,0,l+.2,.2,2*w+.2,pale,g.dalle,{skip:'u'})
  const niche=(x,z,ry,R)=>M.at(x,0,z,ry,()=>{const t=.98;M.sheet([[R,.4,-.02],[-R,.4,-.02],...[...Array(9)].map((_,k)=>{const v=-PI/2+PI*k/8;return [R*sin(v),t+R*cos(v),-.02]})],noir,0,{single:true});M.at(0,t,0,0,()=>arc8(M,R-.01,.28,-.13,-.02,0,{tons:[miel2,pale],couche:g.dalle,clef:.05,avance:.05}));for(const f of [-1,1])M.box(f*(R+.12),.69,-.05,.24,.58,.14,pale,g.dalle,{skip:'bu'});for(let k=-1;k<=1;k++)M.box(k*R*.5,.4+(t-.4+R*sqrt(1-k*k*.25))/2,-.06,.045,t-.4+R*sqrt(1-k*k*.25),.045,iron,0,{skip:'btu'});M.box(0,.95,-.07,2*R,.05,.04,iron,0,{skip:'b'})})
  for(const f of [-1,1])niche(m,f*w,f>0?PI:0,.62);for(const z of [-w*.55,w*.55])niche(e,z,-PI/2,.58);embleme(M,e+.05,h-.34,0,-PI/2,.92,1.12,c)
  for(const f of [-1,1])for(let j=0;j<5;j++)for(const x of [b,e])M.box(x,.5+j*.36,f*w,.3+.14*(j%2),.33,.3+.14*(1-j%2),pale,g.dalle)
  for(let i=0;i<4;i++)for(let j=0;j<8;j++)M.box(b+l*(i+.5)/4,h-.05,-w+2*w*(j+.5)/8,l/4-.014,.1,w/4-.014,[0xe4c79b,0xd6b586,0xeed5ad][(i*3+j*5)%3],g.dalle,{skip:'u',soft:0})
  for(let i=0;i<n;i++){const u=(i+1)/n,x0=mix(a,b,i/n),x1=mix(a,b,u),y=h*(i+.5)/n;M.box((x0+x1)/2,y/2,0,(b-a)/n+.02,y,2*w-.44,i%2?0xe2c496:0xd3b182,g.dalle,{skip:'bu',fade:.9});M.box(x0+.02,y-.017,0,.07,.07,2*w-.4,pale,g.dalle,{skip:'bu'})}
  joue(M,a-.1,b,w-.02,h,miel,g.pierre);for(const f of [-1,1]){M.box((a+b)/2,h/2+.0,f*(w-.11),L+.06,.17,.24,pale,g.dalle,{rz:pente});M.sheet([[a-.1,0,f*(w-.22)],[b,0,f*(w-.22)],[b,h,f*(w-.22)]],miel,g.pierre);M.lathe(a-.12,0,f*(w-.11),[[.22,0],[.22,.1],[.15,.16],[.13,.42],[.2,.5],[.2,.56],[0,.62]],pale,g.dalle,8)}
  for(const f of [-1,1]){M.lathe(e-.12,h,f*(w-.12),[[.17,0],[.17,.06],[.1,.12],[.14,.26],[.05,.36],[0,.4]],pale,g.dalle,8);M.lathe(b+.02,h,f*(w-.12),[[.17,0],[.17,.06],[.1,.12],[.14,.26],[.05,.36],[0,.4]],pale,g.dalle,8)}
 }
 terrasses.matiere=cityMaterial();{const m=terrasses.matiere,base=m.onBeforeCompile;m.customProgramCacheKey=()=>'terrasses';m.onBeforeCompile=s=>{base?.(s);Object.assign(s.uniforms,ciel.commun);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vLieu;').replace('#include <project_vertex>','#include <project_vertex>\nvLieu=(modelMatrix*vec4(transformed,1.)).xyz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vLieu;'+ciel.glsl).replace('#include <opaque_fragment>','outgoingLight*=nuage(vLieu.xz);\n#include <opaque_fragment>')}}
 for(const pad of platforms)coulisses.file.push(()=>{const M=new Mason(),q=group(land);M.at(0,0,0,pad.axis==='x'?(pad.side>0?0:PI):(pad.side>0?-PI/2:PI/2),()=>terrasses[pad.axis==='x'?'charpente':'pierre'](M,pad));M.build(q,{material:terrasses.matiere});pad.structure=q;q.visible=inPlace(pad)&&!(layout in dressing)})
 habiller=m=>{
  const q=m.geometry;if(!layered||q.attributes.uvw)return;const P=q.attributes.position,Q=q.attributes.normal,K=q.attributes.color,n=P.count,U=new Float32Array(n*3),F=new Float32Array(n*2),c=new T.Color(),o={},lit=(A,i)=>[A.getX(i),A.getY(i),A.getZ(i)],fois=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];let num=0
  for(let i=0;i<n;i++){
   if(i+24<=n&&[0,8,16].every(k=>fois(lit(Q,i+k),lit(Q,i+k+4))<-.99)&&abs(fois(lit(Q,i),lit(Q,i+8)))<.01){
    c.setRGB(K.getX(i),K.getY(i),K.getZ(i)).getHSL(o,T.SRGBColorSpace)
    if(o.h>.03&&o.h<.135&&o.l>.16&&!((o.l>.59||o.l>.57&&o.s<.52)&&o.s<.82)&&!(o.s>.8&&o.l>.5)){
     const A=[0,8,16].map(k=>lit(Q,i+k)),m=[0,0,0];for(let k=0;k<24;k++)lit(P,i+k).forEach((v,j)=>m[j]+=v/24)
     const h=A.map((a,k)=>abs(fois(lit(P,i+k*8).map((v,j)=>v-m[j]),a))),L=h.indexOf(max(...h)),scie=h[L]>1.2*min(...h);num=(num+47)%128
     for(let f=0;f<6;f++){const a=f>>1,b=scie&&a===L,x=b||a===L?(a+1)%3:L,y=3-a-x,l=b?g.bout:g.bois;for(let k=0;k<4;k++){const j=i+f*4+k,p=lit(P,j).map((v,e)=>v-m[e]);U[j*3]=(fois(p,A[x])+num*.618034%1*3)/1.5;U[j*3+1]=(fois(p,A[y])+num*.414214%1*3)/1.5;U[j*3+2]=l+(num+128*(o.l>.42?0:2)+.5)/512*.9-.45;F[j*2]=-(min(2047,Math.round(h[x]*64))*4096+min(4095,Math.round(h[y]*512))+1)}}
     i+=23;continue}
    if(o.h>.03&&o.h<.135&&(o.l>.59||o.l>.57&&o.s<.52)&&o.s<.82){
     const A=[0,8,16].map(k=>lit(Q,i+k)),m=[0,0,0];for(let k=0;k<24;k++)lit(P,i+k).forEach((v,j)=>m[j]+=v/24);const h=A.map((a,k)=>abs(fois(lit(P,i+k*8).map((v,j)=>v-m[j]),a)));num=(num+47)%128
     for(let f=0;f<6;f++){const a=f>>1;let x=(a+1)%3,y=(a+2)%3;const X=abs(A[x][1]),Y=abs(A[y][1]);if(X>Y+.01||abs(X-Y)<=.01&&h[y]>h[x])[x,y]=[y,x];const w=A[y][1]<0?-1:1
      for(let k=0;k<4;k++){const j=i+f*4+k,p=lit(P,j).map((v,e)=>v-m[e]);U[j*3]=fois(p,A[x])/3.6;U[j*3+1]=w*fois(p,A[y])/3.6;U[j*3+2]=g.dalle+((num||1)+.5)/512*.9-.45;F[j*2]=-(min(2047,Math.round(h[x]*64))*4096+min(4095,Math.round(h[y]*512))+1)}}
     i+=23;continue}}
   const x=P.getX(i),y=P.getY(i),z=P.getZ(i),a=abs(Q.getX(i)),b=abs(Q.getY(i)),d=abs(Q.getZ(i));c.setRGB(K.getX(i),K.getY(i),K.getZ(i)).getHSL(o,T.SRGBColorSpace)
   const jaune=o.h>.03&&o.h<.135,clair=o.l>.59||o.l>.57&&o.s<.52,l=!jaune?(o.l<.16?0:g.toile):clair&&o.s<.82?g.dalle:o.s>.8&&o.l>.5?0:g.bois,k=1/grainSize[l],[u,v]=b>a&&b>d?[z,x]:a>d?[z,y]:[x,y];U[i*3]=u*k;U[i*3+1]=v*k;U[i*3+2]=l}
  q.setAttribute('uvw',new T.BufferAttribute(U,3));q.setAttribute('fx',new T.BufferAttribute(F,2));m.material=terrasses.matiere
 }
 for(const k in dressing)dressing[k].g?.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh)habiller(o)})
 const M=new Mason(),panse=[[.31,0],[.361,.14],[.391,.3],[.4,.48],[.391,.66],[.361,.82],[.315,.96]],galbe=h=>{const i=max(0,panse.findIndex(q=>q[1]>=h)-1),[r,u]=panse[i],[s,v]=panse[i+1];return mix(r,s,(h-u)/(v-u))}
 for(let i=0;i<15;i++)M.lathe(0,-.48,0,panse,[0xb0733f,0xa1663a,0xbc7e49,0xa86c3c][(i*7+(i>8?1:0))%4],g.bois,2,{from:tau*(i+.03)/15,arc:tau*.94/15,fade:.7})
 M.lathe(0,-.48,0,[[.302,.01],[.381,.3],[.391,.48],[.381,.66],[.306,.95]],0x3d2616,0,15);M.lathe(0,-.48,0,[[.315,.96],[.281,.96],[.281,.9]],0x8a5a34,0,30);M.lathe(0,-.48,0,[[.28,.05],[.28,0],[.31,0]],0x6d4526,0,30)
 M.disc(0,.432,0,.285,0xa06a3b,g.planche,30);M.disc(0,-.44,0,.285,0x7d5030,g.planche,15,-1)
 for(const y of [-.37,-.17,.17,.37]){const b=galbe(y+.446),h=galbe(y+.514);M.lathe(0,y,0,[[b-.008,-.037],[b+.014,-.027],[h+.014,.027],[h-.008,.037]],0x55505a,0,30)}
 const futs=new T.InstancedMesh(M.geometry(),stoneWork??=cityMaterial(),barrels.length);futs.castShadow=futs.receiveShadow=true;futs.frustumCulled=false;world.add(futs)
 const D=new Mason();D.color(0);{const n0=D.n;D.vert(0,0,0,0,1,0,0,0,0);for(let i=0;i<=20;i++){const a=tau*i/20;D.vert(.62*sin(a),0,.62*cos(a),0,1,0,0,0,0)}for(let i=0;i<20;i++)D.tri(n0,n0+i+1,n0+i+2)}
 {const n0=D.n;D.color(0xffeb84);for(let i=0;i<=56;i++){const a=tau*i/56;for(const r of [.572,.612])D.vert(r*sin(a),.012,r*cos(a),0,1,0,0,0,0)}for(let i=0;i<56;i++){const k=n0+i*2;D.tri(k,k+1,k+2);D.tri(k+1,k+3,k+2)}}
 const G=D.geometry(),A=new Float32Array(D.n*4);for(let i=0;i<D.n;i++){A.set([D.K[i*3],D.K[i*3+1],D.K[i*3+2],i===0?.42:i<22?0:1],i*4)}G.setAttribute('color',new T.BufferAttribute(A,4))
 const cercles=new T.InstancedMesh(G,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false}),barrels.length);cercles.frustumCulled=false;cercles.renderOrder=-1;world.add(cercles)
 for(const o of barrels){for(const m of [...o.bar.children,...o.base.children])m.visible=false}
 const pose=new T.Object3D(),absent=new T.Matrix4().makeScale(0,0,0);terrasses.futs=futs;terrasses.cercles=cercles
 listeners.push(name=>{if(name!=='draw')return
  const vue=!outside||here.z<37;piste.sol.visible=futs.visible=cercles.visible=vue;for(const pad of platforms)if(pad.structure)pad.structure.visible=vue&&inPlace(pad)&&!(layout in dressing);if(outside)for(const q of plinths)q.root.visible=vue&&!!q.model;if(!vue)return
  let n=0,k=0;for(const o of barrels){const w=camera.position,contre=hypot(o.root.position.x-w.x,o.root.position.z-w.z)<.86&&abs(w.y-o.y)<.9;if(o.state==='away'||o.state==='broken'||contre){futs.setMatrixAt(n++,absent);continue}
   pose.position.set(o.root.position.x,o.y,o.root.position.z);pose.rotation.set(o.rot||0,0,o.penche||0);pose.updateMatrix();futs.setMatrixAt(n++,pose.matrix);if(o.state==='ground'){pose.position.y=o.root.position.y+.034;pose.rotation.copy(o.base.rotation);pose.updateMatrix();cercles.setMatrixAt(k++,pose.matrix)}}
  futs.count=n;cercles.count=k;futs.instanceMatrix.needsUpdate=cercles.instanceMatrix.needsUpdate=true})
}
//@@ fumees.js
'use strict'
const fumees={max:620,libre:0,n0:0,fin:-1,mots:null,sale:false}
if(!R.software){
 const F=fumees,souffle=new T.Vector2(ciel.vent.x*.1,ciel.vent.z*.1),vues=new Float32Array(16).fill(1),fixes=[]
 const champs={...ciel.commun,uTime:airs.uTime,uNight:airs.uNight,uDusk:airs.uDusk,uSouffle:{value:souffle},vues:{value:vues},uArene:{value:1},uBlanc:{value:0},uLeve:{value:0}};F.leve=champs.uLeve;F.blanc=champs.uBlanc
 const matiere=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,fog:false,side:T.DoubleSide,uniforms:champs,
  vertexShader:`attribute vec4 lieu,elan,genre,teinte;uniform float uTime,uNight,uDusk,uArene,uBlanc,uLeve,vues[16];uniform vec2 uSouffle;varying vec2 q;varying vec4 c;varying vec4 m;varying float bas;
  void main(){
   float k=genre.x,t=genre.y,g=fract(genre.z),force=floor(genre.z)*.01,vie=elan.w,age=genre.w>.5?mod(uTime+lieu.w,vie):uTime-lieu.w;q=position.xy;
   if(age<0.||age>=vie||k>8.5&&k<9.5&&uArene<.5){gl_Position=vec4(2.,2.,2.,1.);return;}
   float u=age/vie,A=force,use=.2,tour=g*6.2832,jour=1.-.72*uNight;vec3 p=lieu.xyz,D=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),H=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vec2 e=vec2(t);vec3 decal=vec3(0.);bas=9.;c=vec4(teinte.rgb,1.);
   if(k<.5){p+=elan.xyz*(1.-exp(-age*3.6))/3.6;p.xz+=uSouffle*age*age*.35;p.y+=.16*age;e*=.36+1.2*sqrt(u);tour+=(g-.5)*1.4*age;A*=smoothstep(0.,.05,u)*pow(1.-u,1.35);use=mix(.10,.62,u);c.rgb=mix(c.rgb,vec3(.84,.89,.97),uBlanc*.92)*jour;}
   else if(k<1.5){A*=vues[int(teinte.x)];e=vec2(t*.6,t);p.y+=t*.86;p.xz+=uSouffle*.05*sin(uTime*3.+g*9.);tour=0.;}
   else if(k<2.5){A*=vues[int(teinte.x)];p+=elan.xyz*age;p.xz+=uSouffle*age*age*.42+vec2(sin(age*2.1+g*20.),cos(age*1.7+g*33.))*.05*age;e*=.3+1.5*u;tour+=(g-.5)*2.*age;A*=smoothstep(0.,.16,u)*pow(1.-u,1.3);use=mix(.16,.5,u);c.rgb=mix(vec3(.30,.24,.21),vec3(.62,.55,.50),smoothstep(0.,.6,u))*jour;}
   else if(k<3.5){A*=vues[int(teinte.x)]*(.34+.5*uDusk+.5*uNight)*(.86+.14*sin(uTime*11.+g*40.)*sin(uTime*7.3+g*17.));tour=0.;c.rgb=vec3(1.,.50,.17);}
   else if(k<4.5){vec3 v=elan.xyz;v.y-=9.8*age;p+=elan.xyz*age;p.y-=4.9*age*age;vec3 w=(viewMatrix*vec4(v,0.)).xyz;float L=length(w.xy);vec2 d=L>.01?w.xy/L:vec2(0.,1.);vec2 z=position.y*d*t*(1.+L*.75)+position.x*vec2(-d.y,d.x)*t*.42;decal=D*z.x+H*z.y;e=vec2(0.);A*=1.-u*u;c.rgb=mix(teinte.rgb,vec3(1.,.36,.08),u*u);}
   else if(k<5.5){p+=elan.xyz*age;p.y-=4.9*age*age;e*=1.-.35*u;A*=smoothstep(1.,.86,u);c.rgb*=mix(1.,.5,uNight);if(teinte.w>13.5)A*=vues[int(teinte.w)];}
   else if(k<6.5){float r=t*(.18+.82*(1.-pow(1.-u,2.4)));decal=vec3(position.x,0.,position.y)*r;e=vec2(0.);A*=pow(1.-u,1.5);use=u;c.rgb=mix(c.rgb,vec3(.84,.89,.97),uBlanc*.92)*jour;}
   else if(k<7.5){p+=elan.xyz*age;p.y=max(lieu.y-teinte.w+.03,p.y-5.2*age*age);tour+=age*(6.+14.*g)*(g>.5?1.:-1.)*step(lieu.y-teinte.w+.031,p.y);e*=vec2(.26,1.)*(.35+.65*abs(cos(age*9.+g*30.)));A*=smoothstep(1.,.8,u);c.rgb*=jour;}
   else if(k<8.5){e*=.5+.7*sqrt(u);tour=g*.8;A*=(1.-u)*(1.-u);}
   else if(k<9.5){vec3 o=vec3(lieu.x+uSouffle.x*.55*uTime+.35*sin(uTime*.31+g*40.),lieu.y+.3*sin(uTime*.23+g*50.),lieu.z+uSouffle.y*.55*uTime+.35*cos(uTime*.27+g*30.));p=mod(o-cameraPosition+7.,14.)-7.;float L=length(p);p+=cameraPosition;A*=smoothstep(7.,4.5,L)*smoothstep(.6,1.6,L)*(.45+.55*sin(uTime*(.7+g)+g*60.))*(1.-uNight);}
   else if(k>11.5){vec3 v=elan.xyz;v.y-=13.*age;p+=elan.xyz*age;p.y-=6.5*age*age;vec3 w=(viewMatrix*vec4(v,0.)).xyz;float L=length(w.xy);vec2 d=L>.01?w.xy/L:vec2(0.,1.),z=position.y*d*t*(1.+min(2.,L*.30))+position.x*vec2(-d.y,d.x)*t;decal=D*z.x+H*z.y;e=vec2(0.);c.rgb*=jour;} // une goutte s'étire dans le sens de sa chute
   else if(k>10.5){float vy=elan.y,vol=(vy+sqrt(vy*vy+19.6*max(.01,lieu.y-teinte.w)))/9.8,s=min(age,vol);p+=elan.xyz*s;p.y-=4.9*s*s;A*=smoothstep(1.,.88,u);if(age<vol){tour+=age*(3.+5.*g);e*=vec2(1.,.45+.55*abs(sin(age*(5.+4.*g)+g*9.)));}else{decal=vec3(position.x*cos(tour)-position.y*sin(tour),0.,position.x*sin(tour)+position.y*cos(tour))*t;e=vec2(0.);}c.rgb*=jour;}
   else{A*=vues[int(teinte.x)]*(1.-u);p.y+=age*(.9+.9*g);p.xz+=vec2(sin(age*7.+g*60.),cos(age*6.+g*47.))*.05+uSouffle*age*.5;c.rgb=mix(vec3(1.,.82,.36),vec3(1.,.28,.05),u);}
   if(e.x>0.){float s=sin(tour),n=cos(tour);vec2 z=vec2(n*position.x*e.x-s*position.y*e.y,s*position.x*e.x+n*position.y*e.y);decal=D*z.x+H*z.y;}
   p+=decal;if(k<.5)bas=(p.y-max(0.,viewMatrix[1][2])*(.05+.5*e.y)-lieu.y+teinte.w+.02-uLeve)/max(.10,.36*e.y);
   vec4 v=viewMatrix*vec4(p,1.);c.a=A*(k>10.5&&k<11.5?smoothstep(1.5,2.6,-v.z):smoothstep(.35,1.3,-v.z));m=vec4(k,use,g,u);gl_Position=projectionMatrix*v;
   if(k<.5){vec4 w=projectionMatrix*(v-vec4(0.,0.,.05+.5*e.y,0.));gl_Position.z=w.z/w.w*gl_Position.w;}}` ,
  fragmentShader:`varying vec2 q;varying vec4 c;varying vec4 m;varying float bas;uniform sampler2D uVoile;uniform vec3 uSoleil,uBrume;uniform float uTime,uNight,uDusk;
  void main(){
   float k=m.x,r=length(q),a=0.,plein=1.;vec3 o=c.rgb;if(c.a<.004||r>1.42)discard;
   if(k<.5||k>1.5&&k<2.5){ // une ouate éclairée par le vrai soleil, rongée par le bruit en vieillissant
    float w=texture2D(uVoile,q*.13+m.z*vec2(7.3,3.1)).r,x=texture2D(uVoile,q*.37+m.z*vec2(2.7,9.1)+uTime*.012).r,corps=(1.-r*r)*(.55+1.0*w)-.34*(1.-x);a=smoothstep(m.y*.5,m.y*.5+.42,corps);if(a<.01)discard;
    vec3 N=normalize(vec3(q+(vec2(w,x)-.5)*1.1,sqrt(max(.12,1.-r*r)))),L=(viewMatrix*vec4(uSoleil,0.)).xyz;float jour=.5+.5*dot(N,L);
    o=o*mix(vec3(.60,.56,.62),vec3(1.16,1.10,1.0),jour)+uBrume*.10*pow(max(0.,-L.z),2.)*(1.-a);a*=c.a*clamp(bas,0.,1.);}
   else if(k<1.5){float y=q.y*.5+.5,n=texture2D(uVoile,vec2(q.x*.10+m.z*3.,y*.12-uTime*.34)).r-.5,n2=texture2D(uVoile,vec2(q.x*.22-m.z,y*.27-uTime*.75)).g-.5,x=q.x+(n*1.7+n2*.8)*y*.8,l=mix(.72,.05,pow(y,.75))*(1.+n2*.8)*smoothstep(-.03,.16,y),d=1.-abs(x)/max(l,.001);
    a=smoothstep(0.,.42,d)*smoothstep(1.,.6,y-n*.5);if(a<.01)discard;o=mix(vec3(1.,.17,.02),vec3(1.,.55,.09),smoothstep(.05,.5,d));o=mix(o,vec3(1.,.90,.55),smoothstep(.42,.95,d)*smoothstep(.9,.1,y))*1.25;a*=c.a;plein=.5;}
   else if(k<3.5){a=pow(max(0.,1.-r),2.2)*c.a;plein=0.;}
   else if(k<4.5){a=smoothstep(1.,.1,abs(q.x))*smoothstep(1.,.0,abs(q.y))*c.a;o=mix(o,vec3(1.,.98,.86),smoothstep(.5,0.,r))*1.5;plein=0.;}
   else if(k<5.5){a=smoothstep(1.,.62,r);float h=smoothstep(.5,.1,length(q-vec2(-.3,.35)));o=mix(o,vec3(1.),h*.85);a*=c.a*(.45+.55*max(h,smoothstep(.45,1.,r)));}
   else if(k<6.5){float n=texture2D(uVoile,normalize(q+1e-4)*.21+m.z).r,l=mix(.10,.34,m.y);a=smoothstep(l,0.,abs(r-.82+(n-.5)*.16))*smoothstep(m.y*.7,m.y*.7+.3,n+.24)*c.a;}
   else if(k<7.5){if(max(abs(q.x),abs(q.y))>.96)discard;a=c.a;o*=.72+.4*fract(m.z*17.)+.1*q.x;}
   else if(k<8.5){float x=abs(q.x),y=abs(q.y);a=max(0.,1.-x*y*46.-r)*1.3+smoothstep(.34,.0,r);a*=c.a;o=mix(vec3(1.,.80,.42),vec3(1.,.99,.92),smoothstep(.5,0.,r))*1.5;plein=0.;}
   else if(k>11.5){float y=q.y,h=y>.35?.58*sqrt(max(0.,1.-(y-.35)*(y-.35)/.4225)):.58*pow(max(0.,(y+1.)/1.35),1.35),x=abs(q.x)/max(h,.001),w=fwidth(q.x)/max(h,.02);a=smoothstep(1.+w,1.-w,x)*step(-1.,y);if(a<.01)discard;o=o*mix(1.25,.42,x*x);o=mix(o,vec3(1.,.86,.84),smoothstep(.30,.10,length((q-vec2(-.20,.46))*vec2(1.,.8))));a*=c.a;}
   else if(k>10.5){float n=atan(q.y,q.x),petale=.62+.34*abs(cos(n*2.5));a=step(r,petale)*c.a;o=mix(o*.62,o,smoothstep(.2,.7,r));o=mix(o,o*1.25,smoothstep(petale-.25,petale,r));o=mix(vec3(1.,.72,.16),o,smoothstep(.2,.27,r));}
   else{a=smoothstep(1.,.0,r);a*=a*c.a;o=k<9.5?mix(vec3(1.,.90,.66),vec3(1.,.72,.42),uDusk):o*1.6;plein=0.;}
   if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(o,1.)).rgb*a,a*plein);}`})
 let A=null,maillage=null
 const fixe=(genre,x,y,z,taille,force,vie,[u,v,w]=[0,0,0],teinte=[1,1,1],sol=0,phase=fixes.length*.618%1)=>fixes.push([x,y,z,phase*vie,u,v,w,vie,genre,taille,floor(force*100)+fixes.length*.377%1*.99,1,...teinte,sol])
 coulisses.file.push(()=>{
  tribunes.torches.slice(0,14).forEach(([x,y,z,s=1],i)=>{const id=[i,0,0];fixe(1,x,y,z,.40*s,1,900,undefined,id);fixe(1,x,y-.03*s,z,.28*s,1,900,undefined,id);for(let k=0;k<3;k++)fixe(10,x,y+.3*s,z,.022*s,.9,1.1+.2*k,undefined,id);for(let k=0;k<5;k++)fixe(2,x,y+.62*s,z,.42*s,.30,2.9,[0,.95,0],id);fixe(3,x,y+.3*s,z,1.5*s,.42,900,undefined,id)})
  tribunes.fontaines.forEach((h,n9)=>{const s=sin(h),c=cos(h),R0=20.24,id=14+n9%2;
   for(let k=0;k<22;k++){const v=.92+.1*(k%3);fixe(5,R0*s+(k%3-1)*.012*c,1.33,R0*c-(k%3-1)*.012*s,.046+.012*(k%2),.85,.40,[-s*v,.12,-c*v],[.72,.88,.94],id)}for(let k=0;k<16;k++){const a=k*2.4,r=.35+.5*(k*.37%1);fixe(5,(R0-.38)*s,.6,(R0-.38)*c,.03,.8,.36,[r*sin(a)*.9,1.3+.5*(k%3)*.5,r*cos(a)*.9],[.86,.95,1],id)}})
  for(let i=0;i<54;i++)fixe(9,i*4.717%14,.2+i*1.913%5.6,i*8.313%14,.016+.012*(i%3),.5+.3*(i%2),900)
  const n=F.n0=fixes.length,N=n+F.max,g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);g.instanceCount=N
  A=['lieu','elan','genre','teinte'].map((nom,j)=>{const d=new Float32Array(N*4);fixes.forEach((f,i)=>d.set(f.slice(j*4,j*4+4),i*4));if(!j)for(let i=n;i<N;i++)d[i*4+3]=1e6;const b=new T.InstancedBufferAttribute(d,4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(nom,b);return b})
  maillage=new T.Mesh(g,matiere);maillage.frustumCulled=false;maillage.renderOrder=3;world.add(maillage);F.maillage=maillage
 })
 const alea=(a=1,b)=>b===undefined?Math.random()*a:a+(b-a)*Math.random()
 function grain1(genre,x,y,z,taille,force,vie,u,v,w,c,sol=0){
  if(!A)return;const i=(F.n0+F.libre)*4;F.libre=(F.libre+1)%F.max;F.sale=true;F.fin=max(F.fin,t+vie)
  A[0].array.set([x,y,z,t%3600],i);A[1].array.set([u,v,w,vie],i);A[2].array.set([genre,taille,floor(force*100)+alea(.99),0],i);A[3].array.set([c[0],c[1],c[2],sol],i)
 }
 const lin=h=>{const c=new T.Color(h);return [c.r,c.g,c.b]},teintes={sable:lin(0xe8c894),bois:lin(0xcdb394),pierre:lin(0xe2d6c0),terre:lin(0xcbb088),pave:lin(0xd6cbb8),herbe:lin(0xb9c78c),paille:lin(0xf0cf6c),planche:lin(0xa9713f),eau:lin(0xcfe9f2),acier:lin(0xfff1c8)}
 const sousPieds=(x,z)=>{const h=level(x,z);if(roam.active&&horsLice9(here))return here.x>9.5&&here.z<37?teintes.terre:teintes.pave;return h<.06?teintes.sable:abs(x)>abs(z)?teintes.bois:teintes.pierre}
 F.teintes=teintes;F.grain=grain1
 F.poussiere=(x,y,z,{n=8,h=null,v=1.7,ouvert=tau,taille=.42,force=.5,vie=.95,haut=.7,rayon=.18,teinte=sousPieds(x,z),sol=taille*.2}={})=>{
  if(piste?.humide(x,z)>.62&&y<.1){for(let i=0;i<n;i++){const a=(h??0)+alea(-.5,.5)*ouvert;grain1(5,x,y+.05,z,alea(.02,.045),.85,alea(.3,.5),-sin(a)*alea(.5,v),alea(1.1,2.4),-cos(a)*alea(.5,v),teintes.eau)}return}
  for(let i=0;i<n;i++){const a=(h??0)+alea(-.5,.5)*ouvert,s=alea(.35,1)*v,l=.82+alea(.3);grain1(0,x-sin(a)*rayon,y+taille*.2,z-cos(a)*rayon,taille*alea(.6,1.25),force*alea(.7,1),vie*alea(.7,1.25),-sin(a)*s,haut*alea(.2,1),-cos(a)*s,teinte.map(q=>q*l),sol)}}
 F.etincelles=(x,y,z,h,{n=12,v=4.2,taille=.02,ouvert=3.4}={})=>{for(let i=0;i<n;i++){const a=h+alea(-.5,.5)*ouvert,s=alea(.35,1)*v;grain1(4,x,y,z,taille*alea(.7,1.5),1,alea(.22,.55),-sin(a)*s,alea(-.6,1)*v*.7,-cos(a)*s,i%3?[1,.78,.32]:[1,.95,.8])}}
 F.eclats=(x,y,z,h,{n=12,v=3,taille=.10,teinte=teintes.planche,ouvert=4,sol=y-level(x,z)}={})=>{for(let i=0;i<n;i++){const a=h+alea(-.5,.5)*ouvert,s=alea(.3,1)*v,l=alea(.6,1.15);grain1(7,x,y,z,taille*alea(.5,1.3),1,alea(.7,1.3),-sin(a)*s,alea(1,3.4),-cos(a)*s,teinte.map(q=>q*l),sol)}}
 F.onde=(x,y,z,taille=1.4,force=.6,vie=.5,teinte=sousPieds(x,z))=>grain1(6,x,y+.035,z,taille,force,vie,0,0,0,teinte.map(q=>q*1.12))
 F.eclair=(x,y,z,taille=.5,vie=.16)=>grain1(8,x,y,z,taille,1,vie,0,0,0,[1,1,1])
 F.chair=(x,y,z,h,{f=.5,tete=false}={})=>{const n=Math.round((tete?7:4)+5*f),k=tete?2:4;for(let i=0;i<n;i++){const a=h+alea(-.5,.5)*2.7,s=alea(.7,2.3)*(.8+.9*f);grain1(5,x+alea(-.05,.05),y+alea(-.05,.07),z+alea(-.05,.05),alea(.010,.021),.9,alea(.32,.58),-sin(a)*s,alea(.5,2.3),-cos(a)*s,[.84,.92,1])}
  for(let i=0;i<k;i++){const a=h+alea(-.5,.5)*4,s=alea(.3,1)*(.7+.8*f);grain1(0,x,y,z,alea(.13,.22)*(1+.4*f),.34,alea(.32,.55),-sin(a)*s,alea(.1,.5),-cos(a)*s,[.90,.86,.78],1)}}
 const peau26=e=>typeof poings26==='object'&&poings26.on&&!poings26.couvert(e.p,e.spot?.z||'torse')
 F.fleurs=(x,z,{n=80,duree=1.1,rayon=2.6}={})=>{if(!A)return;for(let i=0;i<n;i++){const h=alea(tau),R0=21.4+alea(2.4),X=R0*sin(h),Z=R0*cos(h),Y=4+(R0-21.3)*.66,a=alea(tau),d=.5+rayon*Math.sqrt(alea()),cx=x+d*sin(a),cz=z+d*cos(a),sol=level(cx,cz)+.03,vol=alea(.85,1.3),j=F.libre;grain1(11,X,Y,Z,alea(.075,.12),1,vol+alea(5,8),(cx-X)/vol,(sol-Y)/vol+4.9*vol,(cz-Z)/vol,roses[i%roses.length],sol);A[0].array[(F.n0+j)*4+3]=t%3600+alea(duree)}F.fin+=duree}
 const roses=[lin(0xd8323c),lin(0xf6efe4),lin(0xf0b63a),lin(0xe58aa6),lin(0x6d86d8)]
 const eclat0=burst
 burst=(p,h,kind)=>{
  if(!A||kind!=='dust'&&kind!=='block')return eclat0(p,h,kind)
  const x=p.x+.36*sin(h),z=p.z+.36*cos(h),y=p.floor||0
  if(kind==='dust')F.poussiere(x,y,z,{n:9});else{F.eclair(x,y+1.26,z,.46);F.etincelles(x,y+1.26,z,h)}
 }
 let traine=0
 listeners.push((name,e)=>{
  if(name==='draw'){
   if(!A)return;champs.uArene.value=roam.active&&here.z>30||roomNow?0:1;maillage.visible=!roomNow;maillage.geometry.instanceCount=F.n0+(t<F.fin?F.max:0)
   tribunes.torches.forEach((q,i)=>{if(i<14)vues[i]=roam.active&&here.z>30?0:tribunes.vue[((Math.round(atan2(q[0],q[2])/tribunes.pas)%40)+40)%40]});tribunes.fontaines.forEach((h,i)=>{if(i<2)vues[14+i]=tribunes.vue[((Math.round(h/tribunes.pas)%40)+40)%40]})
   if(F.sale){for(const b of A)b.needsUpdate=true;F.sale=false}
   return
  }
  if(!A)return
  if(name==='step'&&e.vel>2.1){const {p,l,vel}=e,y=p.floor;F.poussiere(l.px,y,l.pz,{n:vel>4.4?3:2,v:.7,taille:.17+.03*vel,force:.30,vie:.62,haut:.35,rayon:.04,h:p.h+PI,ouvert:2.4})}
  else if(name==='leap')F.poussiere(e.p.x,e.p.floor,e.p.z,{n:7,taille:.34,force:.45})
  else if(name==='land'||name==='drop'){const {p,loss=0}=e,s=1+min(1,loss/14);F.onde(p.x,p.floor,p.z,1.5*s,.6);F.poussiere(p.x,p.floor,p.z,{n:10+floor(6*s),v:2.6*s,taille:.46*s,force:.55,haut:.5,rayon:.3})}
  else if(name==='parry'){const p=e.p,h=p.h,x=p.x-.6*sin(h),z=p.z-.6*cos(h);if(typeof poings26==='object'&&poings26.on&&!poings26.fer(p)&&!poings26.fer(e.q)){F.chair(x,p.floor+1.3,z,h+PI/2,{f:.6});return}F.eclair(x,p.floor+1.35,z,.95,.24);F.etincelles(x,p.floor+1.3,z,h,{n:20,v:6,taille:.026,ouvert:5})}
  else if(name==='hit'){const {p,q,h,kind}=e;if(kind==='rush'||kind==='slam'||kind==='kick'||kind==='shove'){F.poussiere(p.x,p.floor,p.z,{n:8,h,ouvert:2.2,v:2.8,taille:.42});if(!peau26(e))F.eclair(p.x+.3*sin(h),p.floor+1.1,p.z+.3*cos(h),kind==='slam'?.9:.5,.18)}}
  else if(name==='smashed'){const o=e.o,y=o.floor??0;F.eclats(o.x,y+.5,o.z,o.dir??0,{n:18,v:3.6});F.eclats(o.x,y+.4,o.z,0,{n:5,taille:.13,teinte:[.12,.12,.14],ouvert:tau});F.poussiere(o.x,y,o.z,{n:10,taille:.5,force:.5})}
  else if(name==='stall'){const s=e.s;F.eclats(s.x,.9,s.z,e.p?angle(s,e.p):0,{n:12,v:2.6,ouvert:tau});F.eclats(s.x,1.0,s.z,0,{n:10,v:1.8,taille:.09,teinte:teintes.paille,ouvert:tau});F.poussiere(s.x,0,s.z,{n:9,taille:.5})}
  else if(name==='tick'){
   traine+=e.d;if(traine<.032)return;traine=0
   for(const p of [a,b]){if(p.air)continue;const y=p.floor
    if(p.k==='rush'&&p.u>rushStart&&p.u<rushEnd+.05)F.poussiere(p.x+.2*sin(p.dir),y,p.z+.2*cos(p.dir),{n:3,h:p.dir+PI,ouvert:1.7,v:1.7,taille:.52,force:.72,haut:1.1,vie:1.3})
    else if(p.k==='evade'&&p.u<.6||p.k==='fall'&&p.u>.22&&p.u<.45||p.glisse>0)F.poussiere(p.x,y,p.z,{n:1,h:p.dir+PI,ouvert:1.8,v:1,taille:.34,force:.42,haut:.5})}}
 })
}
//@@ ressorts.js
'use strict'
const ressorts={
 planches:{all:[[11.6,6.3,12,1.55,.8],[-6.3,13.6,-1.95,13.8,.84]],x:[[11.6,6.3,12,1.55,.8],[-11.6,6.3,-11.1,1.5,.8]],z:[[-6.6,11.2,-1.1,13.65,.88],[6.3,14.4,1.9,15.2,.86]],
  marche:[[12.1,7.6,12.1,1,.86],[12.4,-7.6,12.4,-1.7,.8],[-13.6,3.6,-5.4,2.2,.95],[-10.6,-10.2,-6.4,-2.6,.95],[3.4,13.4,1.6,4.6,.95],[-3.2,-13.6,-1.5,-4.8,.95]],pont:[[3.4,7,3.2,.7,.8],[-10.8,8.4,-4.2,4.2,.9]]},
 cables:{all:[[[1.9,5.25,15.4],[13.1,4.72,.95],.22,.045,.898]],x:[[[12.9,5.6,-1.9],[-13.1,4.75,-1.3],.35,.061,.937]],z:[[[-2.2,5.9,15.4],[-.1,5.15,-15.4],.38,.042,.94]],marche:[[[13.05,5.2,2.3],[-12.6,4.4,-6.4],.3,.0625,.8]],pont:[]},
 reglages:{planche:.74,vitesse:10.6,suspendu:2.6,portee:4.8,haut:1,rayon:1.62,enjambe:.95,prise:.88},
 lots:{},pret:0,vus:keep.get('agres',{vol:0,cable:0})
}
{
 const A=ressorts,K=A.reglages,cap=(x,z,X,Z)=>atan2(x-X,z-Z),dir=h=>[-sin(h),-cos(h)],alea=()=>Math.random()
 moves.push('cable','plonge','choc');moveTimes.cable=2.6;moveTimes.plonge=1.4;moveTimes.choc=.42
 A.ici=()=>A.lots[layout]??=(()=>{
  const deux=layout!=='marche',P=[],C=[]
  for(const [x,z,X,Z,T] of A.planches[layout])for(const f of deux?[1,-1]:[1])P.push({x:f*x,z:f*z,X:f*X,Z:f*Z,T,h:cap(f*x,f*z,f*X,f*Z),pret:0,coup:0,i:P.length})
  for(const [a0,b0,creux,u0,u1] of A.cables[layout])for(const f of deux?[1,-1]:[1]){const D=[f*a0[0],a0[1],f*a0[2]],F=[f*b0[0],b0[1],f*b0[2]],L=hypot(F[0]-D[0],F[1]-D[1],F[2]-D[2]),en=u=>({x:mix(D[0],F[0],u),y:mix(D[1],F[1],u)-4*creux*u*(1-u),z:mix(D[2],F[2],u)}),S=en(u0),E=en(u1);C.push({D,F,L,en,u0,u1,x:S.x,z:S.z,X:E.x,Z:E.z,h:cap(D[0],D[2],F[0],F[2]),pret:0,chariot:u0,i:C.length})}
  const pieux=[],borne=(x,z,r,corps,y=level(x,z))=>pieux.push({x,z,r,corps,y});for(const c of C){for(const [x,,z] of [c.D,c.F])borne(x,z,.24,.5);const s=sin(c.h),k=cos(c.h),[x,,z]=c.F;pieux.push({x:x+.32*s,z:z+.32*k,r:.12,corps:.52,y:level(x,z),l:.38,ax:k,az:-s})}
  for(const q of P)for(const f of [-1,1])borne(q.x+f*.8*cos(q.h)+.92*sin(q.h),q.z-f*.8*sin(q.h)+.92*cos(q.h),.13,.36,0)
  const flancs=[];for(const g of grounds()){const en=(u,v,...o)=>g.axis==='x'?borne(u*g.side,v,...o):borne(v,u*g.side,...o),pierre=g.axis==='z',w=g.width-.12
   for(const f of [-1,1]){if(pierre)en(g.start-.12,f*(w+.01),.2,.36,0);for(const u of g.deck?[g.top]:pierre?[g.top+.02,g.end-.12]:[g.top+.08,g.end-.08])en(u,f*(pierre?w:g.width+.02),g.deck?.2:.15,.3,g.height)}
   const u=g.start+(g.top-g.start)/g.height,[u0,u1]=g.deck?[0,u]:[u,g.end].map(v=>v);flancs.push({x:g.axis==='x',u0:min(u0*g.side,u1*g.side),u1:max(u0*g.side,u1*g.side),w:g.width})}
  return {planches:P,cables:C,pieux,flancs}
 })()
 const note=(quoi,texte)=>{if(!bot||wire||A.vus[quoi]>2)return;A.vus[quoi]++;keep.set('agres',A.vus);say(texte,1.6)}
 const ressort=()=>{tone(150,420,.2,'triangle',.16);tone(96,210,.26,'sine',.14);foley(900,240,.3,.2)},sifflet=()=>{tone(1250,420,.36,'sine',.05);foley(2600,700,.34,.16)}
 function bondir(p,q){
  const D=hypot(q.X-p.x,q.Z-p.z),y1=level(q.X,q.Z),[ux,uz]=[(q.X-p.x)/D,(q.Z-p.z)/D];q.pret=t+.8;q.coup=t
  p.k='leap';p.u=0;p.d=moveTimes.leap;p.act=(p.act||0)+1;p.alt=0;p.force=0;p.guarding=false;p.dir=q.h;if(p===a)buffered=null
  p.air={start:0,y:p.floor+.1,vy:(y1-.1-p.floor)/q.T+8.75*q.T,vx:ux*D/q.T,vz:uz*D/q.T,time:0,leap:true,bond:q};drop(p)
  ressort();signal('bond',{p,q});if(p===a)note('vol','Frappe en plein vol : tu plonges')
 }
 function saisir(p,c){
  c.pret=t+1.2;p.k='cable';p.u=.1;p.d=moveTimes.cable;p.act=(p.act||0)+1;p.alt=0;p.force=0;p.guarding=false;p.dir=c.h;if(p===a)buffered=null
  p.air={start:0,y:p.floor,vx:0,vy:0,vz:0,time:0,leap:true,cable:c,u:c.u0,v:2.4,de:{x:p.x,z:p.z,y:p.floor}};drop(p)
  tone(520,760,.18,'triangle',.08);foley(1900,900,.3,.14);signal('cable',{p,c});if(p===a)note('cable','Esquive : tu lâches. Frappe : tu plonges')
 }
 function lacher(p,elan=.55){
  const r=p.air,c=r.cable,[x,z]=dir(c.h);p.k='leap';p.u=.2;p.d=moveTimes.leap;p.act++;p.air={start:0,y:r.y,vx:x*r.v*elan,vz:z*r.v*elan,vy:.6,time:0,leap:true,bond:c}
 }
 function filer(p,d){
  const r=p.air,c=r.cable,v0=r.v;r.time+=d;r.v=min(K.vitesse,r.v+11*d,sqrt(16+38*max(0,(c.u1-r.u)*c.L)));r.u+=r.v*d/c.L;c.chariot=r.u
  {const but=(c.u1-r.u)*c.L/r.v<.36?.5:r.v>v0+.01?-.44:-.08;r.va=(r.va||0)+((but-(r.ang||0))*44-(r.va||0)*6)*d;r.ang=(r.ang||0)+r.va*d}
  const o=c.en(min(r.u,c.u1)),k=ease(r.time/.22),was=r.y;r.y=mix(r.de.y,max(o.y-K.suspendu,level(o.x,o.z)+.02),k);p.x=mix(r.de.x,o.x,k);p.z=mix(r.de.z,o.z,k)
  p.floor=max(level(p.x,p.z),r.y);p.h+=angleDiff(c.h,p.h)*min(1,d*12);p.u=.2
  if(r.u>=c.u1)lacher(p,.9)
 }
 function degage(x0,z0,y0,X,Z,Y){for(let i=1;i<12;i++){const u=i/12;if(level(mix(x0,X,u),mix(z0,Z,u))>mix(y0,Y,u)+.05)return false}return true}
 function plonger(p){
  const q=other(p),r=p.air,y=r?r.y:p.floor;if(p.k==='fall'||r?.but||closing>0||!p.hp||p.carry)return false
  if(y-level(p.x,p.z)<.7&&y-q.floor<K.haut)return false
  const elan=r&&r.vy>0?r.vy*r.vy/35:0,monte=r?max(.22,elan):.95
  const v=q.allure||[0,0],lead=r?.2:.3;let X=q.x+clamp(v[0]*lead,-.9,.9),Z=q.z+clamp(v[1]*lead,-.9,.9),L=hypot(X-p.x,Z-p.z)
  {const DX=X-p.x,DZ=Z-p.z;for(let r9=1.15;L>1.5&&r9>.5;r9-=.15){const k=(L-r9)/L;X=p.x+DX*k;Z=p.z+DZ*k;if(level(X,Z)>q.floor-.4)break}}
  if(q.air||L>K.portee||y+monte-level(X,Z)<.45){if(!r)return false;const [x,z]=dir(p.air.cable?p.air.cable.h:p.dir);X=p.x+x*2.1;Z=p.z+z*2.1;L=2.1}
  {const k=max(1,hypot(X,Z)/(radius-.4));X/=k;Z/=k}
  const h=cap(p.x,p.z,X,Z),part=r?.16+.3*min(1,elan):.24,Y=level(X,Z);if(!degage(mix(p.x,X,part),mix(p.z,Z,part),y+monte,X,Z,Y)){if(!r)return false}
  Object.assign(p,{k:'plonge',u:0,d:moveTimes.plonge,act:(p.act||0)+1,alt:0,done:false,landed:false,dir:h,h,guarding:false,force:+hypot(X-p.x,Z-p.z).toFixed(1)})
  p.air={start:0,y,time:0,but:{x:X,z:Z,y:Y},x0:p.x,z0:p.z,y0:y,monte,part,t0:r?max(.2,sqrt(elan/8.75)):.34,t1:0,vx:0,vz:0,vy:0};p.air.t1=clamp(hypot(X-p.x,Z-p.z,y-Y)/14.5,.17,.36);drop(p);if(p===a)buffered=null
  sifflet();signal('plonge',{p,q,but:p.air.but,dans:p.air.t0+p.air.t1});return true
 }
 function piquer(p,d){
  const r=p.air,o=r.but;r.time+=d;p.u=min(.99,r.time/moveTimes.plonge)
  if(r.time<r.t0){const u=r.time/r.t0,e=sin(u*PI/2);p.x=mix(r.x0,o.x,r.part*e);p.z=mix(r.z0,o.z,r.part*e);r.y=r.y0+r.monte*e}
  else{const u=min(1,(r.time-r.t0)/r.t1),e=u**1.35;p.x=mix(mix(r.x0,o.x,r.part),o.x,e);p.z=mix(mix(r.z0,o.z,r.part),o.z,e);r.y=mix(r.y0+r.monte,o.y,e)}
  const sol=level(p.x,p.z);p.floor=max(sol,r.y);if(r.time>=r.t0&&(r.y<=sol+.001||r.time>=r.t0+r.t1))percuter(p)
 }
 function percuter(p){
  const q=other(p);p.air=null;p.floor=level(p.x,p.z);Object.assign(p,{k:'choc',u:0,d:moveTimes.choc,act:p.act+1,done:true})
  const L=dist(p,q),touche=L<K.rayon&&abs(q.floor-p.floor)<.9&&!q.air&&q.k!=='fall'&&!evading(q);let pris=false
  tone(92,34,.34,'triangle',.3);foley(520,80,.36,.42);hitStop=.05
  if(touche){const h=L>.2?angle(p,q):p.dir;p.dir=p.h=h;pris=impact(q,h,6.6,false,'slam');if(!pris&&q.guarding)q.tenue=max(q.tenue-.22,.02)}
  if(!pris)p.d=.62
  signal('choc',{p,q,touche:pris})
 }
 A.plonger=plonger;A.lacher=lacher;A.bondir=bondir;A.saisir=saisir
 function enjambe(p){
  const o=controls(),court=!p.k&&o.strength>.45&&!aiming&&!p.guarding;if(p.air||p.carry||!(court||p.k==='evade'))return false
  const [ux,uz]=dir(court?o.dir:p.dir),pad=platformAt(p.x,p.z,.46);if(!pad||climb(pad,p.x,p.z)<=0)return false
  const s=Math.sign(p[pad.cross])||1,v=abs(p[pad.cross]),sort=(pad.cross==='x'?ux:uz)*s,dedans=v<=pad.width,but={x:p.x,z:p.z}
  if(dedans?v<pad.width-.42||sort<.5:sort>-.5)return false
  but[pad.cross]=s*(pad.width+(dedans?.62:-.5));const long=pad.axis==='x'?ux:uz;but[pad.axis]+=long*.35
  const y0=p.floor,y1=level(but.x,but.z),h=max(y0,y1);if(h<.2||h>K.enjambe||abs(y1-y0)<.16)return false
  const T0=.27+.1*h,D=hypot(but.x-p.x,but.z-p.z);p.k='leap';p.u=.2;p.d=moveTimes.leap;p.alt=0;p.force=0;p.dir=cap(p.x,p.z,but.x,but.z)
  p.air={start:0,y:y0+.02,vx:(but.x-p.x)/T0,vz:(but.z-p.z)/T0,vy:(y1-y0)/T0+8.75*T0,time:0,leap:true,saut:true};foley(900,300,.14,.12);return true
 }
 const pente=(x,z)=>{const e=.25;return [(level(x+e,z)-level(x-e,z))/(2*e),(level(x,z+e)-level(x,z-e))/(2*e)]}
 const vole=airStep;airStep=(p,d)=>{
  const r=p.air;if(r.cable)return filer(p,d);if(r.but)return piquer(p,d)
  if(!r.saut&&!r.bond)return vole(p,d)
  if(r.saut){
   r.time+=d;r.vy-=17.5*d;r.y+=r.vy*d;p.x+=r.vx*d;p.z+=r.vz*d;bound(p,radius);p.u=min(.5,p.u+d);const sol=level(p.x,p.z);p.floor=max(sol,r.y)
   if(r.y<=sol&&r.vy<0){p.air=null;p.k='';p.u=0;p.floor=sol;if(p===a)stepSound(p)}
   return
  }
  if(r.veut>t&&r.vy<4.4&&plonger(p))return
  vole(p,d);if(p.air)p.h+=angleDiff(r.vy>0?atan2(-r.vx,-r.vz):angle(p,other(p)),p.h)*min(1,d*9);else if(p.k==='leap')p.u=.8
 }
 function ecarter(p,X,Z,R0){
  const dx=p.x-X,dz=p.z-Z;if(dx>R0||dx<-R0||dz>R0||dz<-R0)return;const L=hypot(dx,dz),e=R0-L;if(e<.001)return
  const h=L>.01?atan2(dx,dz):p.h||0,ou=v=>{const x=X+R0*sin(v),z=Z+R0*cos(v);return hypot(x,z)<=radius&&abs(level(x,z)-level(p.x,p.z))<=.2?[x,z]:null};let o
  if(p.bar||p===a)o=ou(h)
  else{let g=p.tour9;if(!g||g.X!==X||g.Z!==Z||t-g.t>.8||t<g.t)g=p.tour9={X,Z,s:(p.x-(p.prevX??p.x))*cos(h)-(p.z-(p.prevZ??p.z))*sin(h)<0?-1:1,x:p.x,z:p.z,a:t};g.t=t
   if(hypot(p.x-g.x,p.z-g.z)>.12){g.x=p.x;g.z=p.z;g.a=t}else if(t-g.a>.3){g.s=-g.s;g.a=t}
   const k=.22*min(1,e/.02);o=ou(h+g.s*k);if(!o){g.s=-g.s;o=ou(h+g.s*k)||ou(h)}}
  if(o){p.x=o[0];p.z=o[1]}else if(p.prevX!=null&&hypot(p.prevX-X,p.prevZ-Z)>L){p.x=p.prevX;p.z=p.prevZ}
  p.floor=level(p.x,p.z)
 }
 function contourner(p){
  const {pieux,flancs}=A.ici();for(const o of pieux){if(abs((p.floor||0)-o.y)>.8)continue;const u=o.l?clamp((p.x-o.x)*o.ax+(p.z-o.z)*o.az,-o.l,o.l):0;ecarter(p,o.x+u*(o.ax||0),o.z+u*(o.az||0),o.r+(p.bar?min(.4,o.corps+.04):o.corps))}
  if(!p.bar&&!platformAt(p.x,p.z))for(const f of flancs){const u=clamp(f.x?p.x:p.z,f.u0,f.u1),v=clamp(f.x?p.z:p.x,-f.w,f.w);ecarter(p,f.x?u:v,f.x?v:u,.5)}
 }
 const bute=terrain;terrain=p=>{if(p===a&&!roam.active&&enjambe(p))return;bute(p);if(!p.air&&!roam.active&&!autre33(p))contourner(p)}
 const agit=act;act=(p,k)=>{
  agit(p,k);if(k!=='evade'||p.k!=='evade'||p.u||roam.active)return
  const [gx,gz]=pente(p.x,p.z),g=hypot(gx,gz);p.glisse=0;if(g<.2||autre33(p))return
  const [x,z]=dir(p.dir);if(-(x*gx+z*gz)/g>.55){p.glisse=1;p.d=.74;foley(700,260,.5,.2);signal('glisse',{p})}
 }
 const pas=tick;tick=(p,q,d)=>{pas(p,q,d);if(p.glisse){if(p.k==='evade'&&!p.air)move(p,p.dir,5.2*sin(PI*p.u)*d);else p.glisse=0}}
 const demande=queueAction;queueAction=key=>{
  if(!roam.active&&!paused&&!closing&&!ended&&!(wire&&t<wire.hold)&&a.hp>0){
   if(a.air&&a.k!=='fall'){if(key==='hit'){if(!plonger(a))a.air.veut=t+.6;return}if(key==='evade'&&a.air?.cable){lacher(a);return}}
   else if(key==='hit'&&!a.k&&!a.carry&&!pointerGuard()&&a.floor-b.floor>=K.haut&&dist(a,b)>1.5&&plonger(a))return
  }
  demande(key)
 }
 const affiche=updateHud;updateHud=()=>{affiche();if(!roam.active&&a.hp>0&&!a.air?.but&&a.k!=='fall'&&(a.air&&!a.air.saut&&a.air.y-level(a.x,a.z)>.7||!a.k&&!a.carry&&a.floor-b.floor>=K.haut&&dist(a,b)>1.5&&dist(a,b)<K.portee))setText('#hitLabel','Plonger')}
 const carte=crossings;crossings=()=>{
  const C=carte();if(C.agres)return C;C.agres=true;const {N,D}=C,n0=N.length,ajoute=o=>{N.push(o);for(const l of D)l.push(1e9);D.push(N.map(()=>1e9));return N.length-1},sens=[]
  const {planches,cables}=A.ici();for(const q of [...planches,...cables]){const i=ajoute({x:q.x,z:q.z,agres:q}),j=ajoute({x:q.X,z:q.Z});sens.push([i,j,q.L?3.4:2.4])}
  for(let i=0;i<N.length;i++)for(let j=0;j<N.length;j++)if(i!==j&&(i>=n0||j>=n0)&&clearWay(N[i].x,N[i].z,N[j].x,N[j].z))D[i][j]=dist(N[i],N[j])
  for(const [i,j,c] of sens)D[i][j]=min(D[i][j],c);return C
 }
 const garde0=rivalGuards;rivalGuards=(p,q,L)=>{
  const r=q.air;if(q.k==='plonge'&&r?.but){
   if(p.guardUntil>t)return true
   if(q.act===p.seen||r.time<.15||hypot(r.but.x-p.x,r.but.z-p.z)>2.2)return false
   p.seen=q.act;const s=skill*(manner?.guard??1),n=alea();if(n<.34*s){p.orbit=alea()<.5?-1:1;agit(p,'evade');p.wait=.3}else if(n<.6*s){p.guardUntil=t+.55;p.wait=.2;return true}
   return false
  }
  return garde0(p,q,L)
 }
 function rivalEnHaut(p,q,d){
  if(p.carry||closing>0||wire||!bot)return
  if(p.air){
   const r=p.air;if(r.but||r.saut||r.choix||r.time<(r.cable?.35:.24))return
   const L=hypot(q.x+0-p.x,q.z-p.z);if(L<K.portee-.4&&!q.air&&q.k!=='fall'&&r.y-q.floor>.9){r.choix=true;if(alea()<.3+.35*skill)plonger(p)}
   return
  }
  if(p.k||p.guarding||t<(p.guet||0)||q.air||q.k==='fall')return
  const L=dist(p,q);if(p.floor-q.floor>=1.2&&L>1.8&&L<K.portee-.3&&alea()<d*(.5+1.3*skill)){p.guet=t+4.5;if(plonger(p))p.wait=.7}
 }
 listeners.push((name,e)=>{
  if(name==='round'){for(const p of fighters)Object.assign(p,{glisse:0,guet:0,allure:[0,0]});for(const l of Object.values(A.lots)){for(const q of l.planches)q.pret=q.coup=0;for(const c of l.cables){c.pret=0;c.chariot=c.u0}}return}
  if(name!=='tick'||roam.active)return
  const d=e.d,{planches,cables}=A.ici();for(const p of fighters){const v=p.allure||=[0,0],k=min(1,d*9);v[0]=mix(v[0],clamp((p.x-p.prevX)/d,-9,9),k);v[1]=mix(v[1],clamp((p.z-p.prevZ)/d,-9,9),k)}
  for(const c of cables)if(!fighters.some(p=>p.air?.cable===c)&&c.chariot>c.u0)c.chariot=max(c.u0,c.chariot-d*.55)
  if(closing>0)return
  for(const p of fighters){
   if(autre33(p)||p.air||p.carry||p.k&&p.k!=='evade'&&p.k!=='rush'||p.k==='rush'&&p.u<rushStart)continue
   const vx=(p.x-p.prevX)/d,vz=(p.z-p.prevZ)/d,V=hypot(vx,vz),route2=p!==a&&p.road?.to?.agres
   for(const q of planches)if(t>q.pret&&p.floor<.12&&hypot(p.x-q.x,p.z-q.z)<K.planche){const [x,z]=dir(q.h);if(V>1.2&&(vx*x+vz*z)/V>.5||route2===q&&hypot(p.x-q.x,p.z-q.z)<.42&&!clearWay(q.x,q.z,a.x,a.z)){bondir(p,q);break}}
   if(p.air||p.k)continue
   for(const c of cables)if(t>c.pret&&c.chariot<=c.u0+.001&&abs(p.floor-level(c.x,c.z))<.1&&hypot(p.x-c.x,p.z-c.z)<K.prise){const [x,z]=dir(c.h),o=p===a?controls():null,veut=p===a?o.strength>.5&&cos(angleDiff(o.dir,c.h))>.62:route2===c;if(veut){saisir(p,c);break}}
  }
  rivalEnHaut(b,a,d)
 })
 const rejoue=mimic;mimic=e=>{
  if(e.k==='cable'){Object.assign(b,{k:'cable',u:0,d:moveTimes.cable,force:0,done:true});return}
  if(e.k!=='plonge'&&e.k!=='choc'){rejoue(e);if(e.k==='leap')for(const q of A.ici().planches)if(hypot(q.x-e.x,q.z-e.z)<1.6)q.coup=t;return}
  const h=finite(e.r,99)?e.r:b.h,L=finite(e.o,9)?abs(e.o):2;if(closing)return
  Object.assign(b,{k:e.k,u:0,d:moveTimes[e.k],done:true,air:null,alt:0,dir:h,act:(b.act||0)+1})
  if(e.k==='plonge'){const x=e.x-sin(h)*L,z=e.z-cos(h)*L;b.vise={x,z,y:level(x,z)};sifflet();signal('plonge',{p:b,q:a,but:b.vise,dans:.55});return}
  tone(92,34,.34,'triangle',.3);foley(520,80,.36,.42);const D=hypot(a.x-e.x,a.z-e.z);let pris=false
  if(D<K.rayon&&abs(a.floor-e.f)<.9&&!a.air&&a.k!=='fall'&&!evading(a)){pris=impact(a,D>.2?atan2(e.x-a.x,e.z-a.z):h,6.6,false,'slam');if(!pris&&a.guarding)a.tenue=max(a.tenue-.22,.02)}
  signal('choc',{p:b,q:a,touche:pris})
 }
 const tenu=p=>{if(p.air)return p.air.cable;let best=null,m=3;for(const c of A.ici().cables){const X=c.F[0]-c.D[0],Z=c.F[2]-c.D[2],u=clamp(((p.x-c.D[0])*X+(p.z-c.D[2])*Z)/(X*X+Z*Z)),L=hypot(p.x-c.D[0]-X*u,p.z-c.D[2]-Z*u);if(L<m){m=L;best=c;c.vu=u}}if(best)best.chariot=best.vu;return best}
 A.etriers=c=>{const o=c.en(min(c.chariot,c.u1)),v=c.penche||0,s=sin(c.h),k=cos(c.h),y=-.62*cos(v),z=-.62*sin(v);return [-1,1].map(f=>V(o.x+f*.6*k+z*s,o.y+y,o.z-f*.6*s+z*k))}
 const milieu9=V()
 function pendre(p){
  const c=tenu(p);if(!c)return;const r=p.air,w=r?ease(r.time/.24):1,ang=r?r.ang||0:-.1;c.penche=ang*.45;const E=A.etriers(c)
  p.body.rotation.x+=.3*p.tuck*w;p.rig.rotation.x=ang*w;p.root.updateMatrixWorld(true)
  milieu9.set(0,0,0);for(const [i,f] of [[0,-1],[1,1]])milieu9.add(p.body.localToWorld(V(f*.6,1.23,-.04)).sub(E[i]).multiplyScalar(.5))
  milieu9.applyQuaternion(p.root.getWorldQuaternion(new T.Quaternion()).invert()).multiplyScalar(w);p.rig.position.sub(milieu9);p.root.updateMatrixWorld(true);const s9=p.pend9={ang:ang*w,x:milieu9.x,y:milieu9.y,z:milieu9.z,t,m:[]}
  p.hands.forEach((m,i)=>{const but=p.body.worldToLocal(E[i].clone());poseArm(m,s9.m[i]=m.hand.position.clone().lerp(but,w),0,p.outfit!=='armure')})
 }
 function detendre(p){
  const q=p.pend9,w=Math.exp((q.t-t)*10);if(w<.02&&p.tuck<.03||p.k==='fall'){p.pend9=null;return}
  p.body.rotation.x+=.3*p.tuck;p.rig.rotation.x+=q.ang*w;p.rig.position.x-=q.x*w;p.rig.position.y-=q.y*w;p.rig.position.z-=q.z*w
  if(w>.02)p.hands.forEach((m,i)=>poseArm(m,m.hand.position.clone().lerp(q.m[i],w),0,p.outfit!=='armure'))
 }
 const anime=animate;animate=(p,d)=>{const k=p.k;if((k==='cable'||k==='plonge'||k==='choc')&&!p.ride){envol14(p,d);return}anime(p,d);if(p.pend9)detendre(p)}
 function envol14(p,d){
  const k=p.k,r=p.air,cable=k==='cable',fond=k==='plonge',choc=k==='choc'
  const pose=p.pose,point=p.point,arme=fond?ease((r?.time??p.u*moveTimes.plonge)/.2):0,pique=fond?ease(((r?.time??p.u*moveTimes.plonge)-(r?.t0??.24))/.14):0,bas=choc?1-ease((p.u-.45)/.55):0
  p.pose=(A2,B2)=>{pose?.(A2,B2)
   if(cable){const w=r?ease(r.time/.22):1;A2.lerp(V(-.6,1.23,-.04),w);B2.lerp(V(.6,1.23,-.04),w)}
   else if(fond){A2.lerp(V(-.5,.95,-.1),arme);B2.lerp(V(.3,1.16,.1),arme);A2.lerp(V(-.42,.22,-.62),pique);B2.lerp(V(.12,.3,-.98),pique)}
   else{A2.lerp(V(-.56,.12,-.5),bas);B2.lerp(V(.12,-.16,-.86),bas)}}
  if(fond)p.point=[.1*(1-pique),mix(mix(.4,2.1,arme),-.62,pique)];else if(choc)p.point=[0,mix(.4,-.55,bas)]
  anime(p,d);p.pose=pose;p.point=point
  if(cable){p.sword.visible=false;pendre(p)}else if(fond){p.rig.rotation.x=mix(.16*arme,-.62,pique);if(p.pend9)detendre(p)}else{p.pend9=null;p.body.rotation.x-=.42*bas;p.body.position.y-=.2*bas}
 }
}
{
 const A=ressorts,decors={},MAX=8,pose=new T.Object3D(),mires=[a,b].map((p,i)=>{
  const P=[],I=[],arc=(r0,r1,h0,h1,n)=>{const f=P.length/3;for(let k=0;k<=n;k++){const h=mix(h0,h1,k/n);P.push(r0*sin(h),0,r0*cos(h),r1*sin(h),0,r1*cos(h))}for(let k=0;k<n;k++){const q=f+k*2;I.push(q,q+1,q+2,q+1,q+3,q+2)}}
  arc(.9,1,0,tau,40);arc(.13,.2,0,tau,16);for(let k=0;k<4;k++)arc(.5,.82,k*PI/2-.09,k*PI/2+.09,3)
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);const m=new T.Mesh(g,new T.MeshBasicMaterial({color:i?0xff4a30:0x4c93ff,transparent:true,depthWrite:false,side:T.DoubleSide,fog:false}));m.visible=false;m.renderOrder=2;world.add(m);return m})
 let dresser,lames=null,boudins=null,chariots=null,roues=null,pour=''
 if(R.software)dresser=()=>{
  const g=group(land),{planches,cables}=A.ici();for(const q of planches){const s=group(g,q.x,0,q.z);s.rotation.y=q.h;box(s,0,.05,0,1.5,.1,1.6,0x7d5232);box(s,0,.12,-.1,1.2,.05,1.3,0xc08a55);box(s,0,.15,-.45,.9,.03,.18,gold);ring(g,q.X,q.Z,.78,.12,0x305da4,level(q.X,q.Z)+.03)}
  for(const c of cables){for(const [o,w] of [[c.D,1.5],[c.F,0]]){const y=level(o[0],o[2]),s=group(g,o[0],0,o[2]);s.rotation.y=c.h;for(const f of w?[-1,1]:[0])box(s,f*w/2,(y+o[1])/2,0,.2,o[1]-y+.2,.2,0x7d5232);if(w)box(s,0,o[1]+.1,0,1.9,.2,.24,0x9c6b41)}
   const m=box(g,(c.D[0]+c.F[0])/2,(c.D[1]+c.F[1])/2-c.L*.012,(c.D[2]+c.F[2])/2,.05,.05,hypot(c.D[0]-c.F[0],c.D[2]-c.F[2]),0xcaa56a);m.rotation.order='YXZ';m.rotation.y=c.h;m.rotation.x=atan2(c.D[1]-c.F[1],hypot(c.D[0]-c.F[0],c.D[2]-c.F[2]))*-1}
  batch(g);return g}
 else{
  const {pale,miel,miel2,chene,chene2,azurT,gueules,or}=tribunes.outils.couleurs,g=grain,noir=0x2c1e1a,acier=0x8d93a3,paille=0xe3bf62,teinte=i=>i%2?gueules:azurT
  const chevron=(M,z,c,w=.44,e=.13,y=0)=>{for(const f of [-1,1])M.sheet([[f*w,y,z+.2],[0,y,z-.1],[0,y,z-.1+e*1.35],[f*w,y,z+.2+e*1.35]],c,0)}
  const anneau=(M,r0,r1,c,n=28)=>{M.color(c);const f=M.n;for(let i=0;i<=n;i++){const v=tau*i/n;for(const r of [r0,r1])M.vert(r*sin(v),0,r*cos(v),0,1,0,r*sin(v),r*cos(v),g.dalle)}for(let i=0;i<n;i++){const k=f+i*2;M.tri(k,k+1,k+2);M.tri(k+1,k+3,k+2)}}
  const socle=(M,q)=>{const c=teinte(q.i);M.at(q.x,0,q.z,q.h,()=>{
    M.box(0,.012,-.02,1.4,.03,1.5,noir,0,{skip:'u'});for(const f of [-1,1]){M.box(f*.78,.06,-.03,.2,.15,1.78,chene,g.bois,{skip:'u',fade:.7});M.box(f*.78,.145,-.03,.1,.025,1.7,or,0,{skip:'u'})
     M.box(f*.8,.16,.92,.34,.34,.3,miel,g.dalle,{skip:'u',fade:.65});M.lathe(f*.8,.32,.92,[[.085,0],[.06,.08],[.045,.86],[.1,.92],[.06,1.04],[0,1.1]],chene2,g.bois,7);M.sheet([[f*.8,1.2,.94,0],[f*1.42,1.02,.98,.07],[f*.8,.82,.94,0]],c,g.toile);for(const z of [-.7,0,.6])M.ball(f*.78,.16,z,.035,.025,.035,acier,0,5)}
    M.box(0,.07,.82,1.42,.16,.2,chene2,g.bois,{skip:'u'});M.box(0,.045,-.9,1.42,.1,.14,chene2,g.bois,{skip:'u'});for(const f of [-1,0,1])M.lathe(f*.42,.13,.7,[[0,-.12],[.05,-.12],[.05,.12],[0,.12]],acier,0,7,{rz:PI/2})
    M.at(0,.022,-1.4,0,()=>{chevron(M,0,c,.36,.1);chevron(M,-.32,c,.3,.09)})})
   M.at(q.X,level(q.X,q.Z)+.022,q.Z,q.h,()=>{anneau(M,.46,.6,c);anneau(M,.38,.42,or);chevron(M,.04,or,.2,.08,.003)})}
  const fut=(M,[x,y,z],h0,avant,c,orne)=>{const s=level(x,z),h=y-s;M.at(x,s,z,h0,()=>{
    if(s>0&&abs(x)>abs(z)&&layout!=='marche'){M.box(0,.06,0,.74,.12,.74,chene2,g.bois,{fade:.8});M.box(0,.15,0,.5,.1,.5,chene,g.bois);for(const f of [-1,1])for(const k of [-1,1])M.ball(f*.29,.125,k*.29,.04,.025,.04,acier,0,6)}
    else M.lathe(0,0,0,[[.4,0],[.4,.13],[.36,.17],[.27,.24],[0,.25]],miel,g.dalle,12,{fade:.7})
    M.lathe(0,.12,0,[[.172,0],[.15,h*.5],[.125,h+.2],[.125,h+.34]],chene,g.bois,10);M.lathe(0,h+.34,0,[[.125,0],[.17,.06],[.15,.12],[.055,.22],[0,.32]],or,0,10)
    for(const u of [.16,.42,.7])M.lathe(0,h*u,0,[[.172-.04*u,0],[.182-.04*u,.015],[.182-.04*u,.075],[.172-.04*u,.09]],u>.6?or:iron,0,10)
    for(let k=0;k<4;k++)M.at(0,0,0,PI/4+k*PI/2,()=>{M.box(0,.8,.235,.1,1.34,.1,chene2,g.bois,{rx:-.2});M.box(0,.16,.365,.15,.08,.15,iron,0);M.box(0,1.42,.11,.13,.1,.09,iron,0)})
    const zp=avant*.3;for(const f of [-1,1])M.box(f*.075,h-.09,avant*.2,.026,.13,.42,iron,0);M.lathe(0,h-.09,zp,[[0,-.05],[.13,-.05],[.13,-.03],[.09,0],[.13,.03],[.13,.05],[0,.05]],acier,0,14,{rz:PI/2})
    M.strand([[0,h+.026,avant*.36],[0,h+.026,zp],[0,h-.012,avant*.222],[0,h-.09,avant*.186],[0,h*.6,avant*.2],[0,1.62,avant*.215]],()=>.026,0xd0ab70,0,6)
    M.box(0,1.5,avant*.2,.07,.3,.08,chene2,g.bois);for(const f of [-1,1])M.box(0,1.5+f*.13,avant*.27,.06,.05,.12,chene2,g.bois);for(let k=0;k<4;k++)M.lathe(0,1.42+k*.045,avant*.245,[[.085-.004*(k%2),-.022],[.105,0],[.085-.004*(k%2),.022]],k%2?0xc19a5f:0xd0ab70,0,10,{sz:.8});orne(h)})}
  const depart=(M,q)=>{const c=teinte(q.i),h0=q.h;fut(M,q.D,h0,-1,c,h=>{
    M.box(0,h+.12,0,1.9,.17,.19,chene2,g.bois);for(const f of [-1,1]){M.box(f*.95,h+.12,0,.07,.23,.25,or,0);M.box(f*.34,h-.2,0,.1,.78,.1,chene,g.bois,{rz:-f*.78});M.at(f*.6,h+.03,.0,0,()=>craft.banner(M,0,0,.5,clamp(h-2.3,.5,.92),c,null))}
    M.at(0,.022,-1.0,0,()=>{chevron(M,.26,c,.3,.1);chevron(M,-.06,or,.3,.1)})})}
  const arrivee=(M,q)=>{const c=teinte(q.i);fut(M,q.F,q.h,1,c,h=>{M.at(0,h-1.42,.32,0,()=>{
     M.lathe(0,0,0,[[0,-.1],[.44,-.1],[.56,-.07],[.59,.015],[.51,.1],[0,.125]],paille,g.herbe,18,{rx:PI/2});for(const [r,k] of [[.42,c],[.26,0xf6e3b8],[.11,c]])M.lathe(0,0,.01,[[r,.09],[r*.98,.122+.012*(.5-r)],[0,.135+.02*(.5-r)]],k,g.toile,18,{rx:PI/2})
     for(let k=0;k<8;k++){const v=(k+.5)*PI/4;M.box(.568*sin(v),.568*cos(v),.01,.05,.09,.23,0x8a3b2a,0,{rz:-v})}
     for(const f of [-1,1])M.box(f*.21,0,-.125,.14,1.02,.05,chene2,g.bois);for(const y of [-.28,.28])M.box(0,y,-.165,.72,.12,.05,chene,g.bois)})
    for(const y of [h-1.7,h-1.14]){M.box(0,y,.145,.2,.1,.08,iron,0);M.lathe(0,y,0,[[.15,-.05],[.165,-.04],[.165,.04],[.15,.05]],iron,0,10)}
    M.sheet([[0,h+.3,-.06,0],[-.0,h+.18,-.98,.09],[0,h-.06,-.06,0]],c,g.toile)})
   }
  const corde=(M,q)=>{const pts=[],e=.3/q.L;for(let i=0;i<=18;i++){const o=q.en(mix(e,1-e,i/18));pts.push([o.x,o.y+.026,o.z])}M.strand(pts,()=>.026,0xd0ab70,0,6);for(const [u,f] of [[q.u0,-1],[q.u1,1]]){const o=q.en(u+f*.2/q.L);M.lathe(o.x,o.y+.026,o.z,[[0,-.075],[.05,-.075],[.078,-.03],[.078,.03],[.05,.075],[0,.075]],teinte(q.i),0,10,{ry:q.h,rx:PI/2})}}
  dresser=()=>{const M=new Mason(),G=group(land),{planches,cables}=A.ici();for(const q of planches)socle(M,q);const S=tribunes,mats=cables.flatMap((q,i)=>[[depart,q.D],[arrivee,q.F]].map(([f,o],j)=>{const N=new Mason(),n=41+i*2+j;f(N,q);const g=N.geometry();g.setAttribute('sect',new T.BufferAttribute(new Float32Array(N.n).fill(n),1));const m=new T.Mesh(g,S.secteurs[0].murs[0]);m.castShadow=m.receiveShadow=true;G.add(m);S.vue[n]=1;return {m,n,x:o[0],z:o[2],bas:level(o[0],o[2]),haut:o[1]+.6}}));for(const q of cables)corde(M,q);M.build(G,{material:terrasses.matiere});G.userData.mats=mats;return G}
  A.preparer=quoi=>{if(R.software||!lames||decors[quoi])return false;const l0=layout;layout=quoi;try{(decors[quoi]=dresser()).visible=false}finally{layout=l0}return true}
  A.degager=()=>{const L=decors[layout]?.userData.mats;if(!L)return;const S=tribunes,ex=camera.position.x,ey=camera.position.y,ez=camera.position.z,tx=(a.x+b.x)/2,tz=(a.z+b.z)/2
   for(const o of L){let gene=hypot(ex-o.x,ez-o.z)<1.5&&ey<o.haut+.6;for(const [X,Z] of [[a.x,a.z],[b.x,b.z],[tx,tz]]){const dx=X-ex,dz=Z-ez,D=hypot(dx,dz)||1,u=((o.x-ex)*dx+(o.z-ez)*dz)/D,e=abs((o.x-ex)*dz-(o.z-ez)*dx)/D;if(u>-.3&&u<D-.55&&u<7&&e<.62)gene=true}
    const v=S.vue[o.n],q=gene?0:1,w=S.vue[o.n]=abs(q-v)<.03?q:mix(v,q,.16);o.m.visible=w>.01;o.m.castShadow=w>.5;o.m.material=S.secteurs[0].murs[w>.99?0:1]}}
  coulisses.file.push(()=>{
   const L=new Mason();for(let i=0;i<5;i++)L.box((i-2)*.262,.03,-.7,.252,.055,1.42,[0xc58f58,0xb67c48,0xd09a62,0xb98350,0xc58f58][i],g.planche);for(const z of [-.13,-1.3])L.box(0,.062,z,1.34,.024,.13,or,0,{skip:'u'});for(let k=0;k<3;k++)chevron(L,-.42-.29*k,[0xf8ecd0,or,0xf8ecd0][k],.44,.12,.062);L.lathe(0,.03,-1.42,[[0,-.68],[.06,-.68],[.06,.68],[0,.68]],acier,0,8,{rz:PI/2});for(const f of [-1,1])for(const z of [-.13,-1.3])L.ball(f*.52,.075,z,.035,.02,.035,acier,0,5)
   const B=new Mason();for(const f of [-1,1]){const P=[];for(let i=0;i<=30;i++){const v=i/30*tau*3.5;P.push([f*.4+.13*sin(v),i/30,.13*cos(v)])}B.strand(P,()=>.022,acier,0,4)}
   const C=new Mason();for(const f of [-1,1])C.box(f*.062,.03,0,.02,.36,.07,iron,0);C.ball(0,.134,0,.085,.028,.028,or,0,7);C.lathe(0,-.13,0,[[0,-.72],[.045,-.72],[.045,.72],[0,.72]],chene2,g.bois,8,{rz:PI/2});for(const f of [-1,1]){C.ball(f*.73,-.13,0,.065,.065,.065,or,0,7);C.box(f*.6,-.38,0,.03,.44,.1,0x8a3b2a,0);C.lathe(f*.6,-.62,0,[[.02,-.13],[.045,-.1],[.045,.1],[.02,.13]],0xb98d52,0,8,{rx:PI/2})}
   const Z=new Mason();Z.lathe(0,0,0,[[0,-.042],[.03,-.042],[.03,-.024],[.112,-.024],[.118,-.03],[.118,-.018],[.082,0],[.118,.018],[.118,.03],[.112,.024],[.03,.024],[.03,.042],[0,.042]],acier,0,14,{rz:PI/2});for(let k=0;k<5;k++){const v=k*tau/5;for(const f of [-1,1])Z.ball(f*.026,.07*sin(v),.07*cos(v),.008,.018,.018,noir,0,5)}
   const fait=(M,n)=>{const m=new T.InstancedMesh(M.geometry(),terrasses.matiere,n);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.count=0;land.add(m);return m};lames=fait(L,MAX);boudins=fait(B,MAX);chariots=fait(C,2);roues=fait(Z,2)})}
 let arene14='';const vu14=[],angle2=q=>{const s=t-q.coup;return !q.coup||s>1.3||s<0?.05:s<.05?mix(.05,1.02,s/.05):.05+.97*Math.exp(-(s-.05)*4.6)*cos((s-.05)*17)}
 listeners.push((name,e)=>{
  if(name==='bond'&&!R.software){fumees.onde?.(e.q.x,0,e.q.z,1.5,.7,.45);fumees.poussiere?.(e.q.x,0,e.q.z,{n:7,v:2.4,taille:.3,force:.45})}
  if(name==='choc'){const p=e.p,y=p.floor;if(!R.software){fumees.onde?.(p.x,y,p.z,2.5,.9,.6);fumees.poussiere?.(p.x,y,p.z,{n:20,v:3.6,taille:.62,force:.7,haut:.9,rayon:.4,vie:1.2});if(e.touche)fumees.eclair?.(e.q.x,y+1.1,e.q.z,1.2,.22)}if(!e.touche)cheer(.5)}
  if(name==='bond'||name==='cable')cheer(.42)
  if(name!=='draw')return
  if(!roam.active)A.degager?.()
  const vue=!roam.active||here.z<37&&!roomNow;if(pour!==layout&&(R.software||lames)){pour=layout;decors[layout]??=dresser()}
  for(const k in decors)decors[k].visible=vue&&k===layout
  mires.forEach((m,i)=>{const p=i?fighters.find(q=>q!==a&&q.k==='plonge')||b:a,o=p.k==='plonge'&&!closing?p.air?.but||p.vise:null;m.visible=!!o&&!roam.active;if(!o)return;const u=clamp((p.air?p.air.time/(p.air.t0+p.air.t1):p.u*2.5)),[rx,rz]=groundTilt(o.x,o.z);m.position.set(o.x,o.y+.06,o.z);m.rotation.set(rx,t*2.4,rz);m.scale.setScalar(mix(2.5,ressorts.reglages.rayon*.8,ease(u)));m.material.opacity=.35+.6*u})
  if(!lames)return;const {planches,cables}=A.ici();lames.visible=boudins.visible=chariots.visible=roues.visible=vue;if(!vue)return
  let n14=0,bouge=arene14!==layout;arene14=layout;for(const q of planches){const o=angle2(q);if(vu14[n14]!==o){vu14[n14]=o;bouge=true}n14++}
  for(const q of cables){let r=null;for(const p of fighters)if(p.air?.cable===q||p.k==='cable'&&!p.air)r??=p;q.tenu14=r;if(!r&&q.penche){q.penche*=.94;if(abs(q.penche)<1e-4)q.penche=0}const v=q.penche||0;if(r||vu14[n14]!==v||vu14[n14+1]!==q.chariot){vu14[n14]=v;vu14[n14+1]=q.chariot;bouge=true}n14+=2}
  if(!bouge)return
  planches.forEach((q,i)=>{const o=angle2(q),s=sin(q.h),c=cos(q.h);pose.rotation.order='YXZ';pose.position.set(q.x+.7*s,.03,q.z+.7*c);pose.rotation.set(o,q.h,0);pose.scale.set(1,1,1);pose.updateMatrix();lames.setMatrixAt(i,pose.matrix);pose.position.set(q.x-.16*s,.0,q.z-.16*c);pose.rotation.set(0,q.h,0);pose.scale.set(1,max(.03,.03+.86*sin(max(0,o))),1);pose.updateMatrix();boudins.setMatrixAt(i,pose.matrix)})
  cables.forEach((q,i)=>{const o=q.en(q.chariot),r=q.tenu14,v=q.penche||0;pose.position.set(o.x,o.y,o.z);pose.rotation.set(v,q.h,0);pose.scale.set(1,1,1);pose.updateMatrix();chariots.setMatrixAt(i,pose.matrix);pose.position.y=o.y+.134;pose.rotation.set(-q.chariot*q.L/.082,q.h,0);pose.updateMatrix();roues.setMatrixAt(i,pose.matrix);if(r&&!paused)fumees.etincelles?.(o.x,o.y+.08,o.z,q.h+PI,{n:1,v:1.8,taille:.014,ouvert:1.2})})
  lames.count=boudins.count=planches.length;chariots.count=roues.count=cables.length;for(const m of [lames,boudins,chariots,roues])m.instanceMatrix.needsUpdate=true
 })
}
//@@ entree.js
'use strict'
if(typeof document==='object')for(const f of ['46px Rocker','40px Germania','700 20px Almendra'])document.fonts?.load?.(f)
const entree={faite:false,ouverte:R.software||typeof document.createElement!=='function',acte:''}
{
 const E=entree,G=gateAngle,dom=typeof document.createElement==='function'&&!!document.body
 const P=(r,s,y)=>[r*sin(G)+s*cos(G),y,r*cos(G)-s*sin(G)],lerp3=(p,q,u)=>p.map((v,i)=>mix(v,q[i],u)),etape=(a0,a1,x)=>ease((x-a0)/(a1-a0))
 const chemin=(K,x)=>{let i=0;while(i<K.length-2&&x>K[i+1][0])i++;const [t0,...k0]=K[i],[t1,...k1]=K[i+1],u=ease((x-t0)/(t1-t0));return {p:lerp3(k0[0],k1[0],u),c:lerp3(k0[1],k1[1],u),f:mix(k0[2],k1[2],u)}}
 let porche=null,herse=null,halo=null,sol0=null
 function batir(){
  if(porche||R.software||!layered)return
  const g=grain,M=new Mason(),nuit=.34,brun=0x8a6d52,pave=0x9a8468;porche=group(land);porche.visible=false
  M.tone=nuit;M.at(0,0,0,G,()=>{
   M.box(0,-.082,25.6,3.2,.12,9,pave,g.dalle,{skip:'u'});for(let i=0;i<9;i++)for(const f of [-1,0,1])M.box(f*1.02,.008,21.7+i*.98,.98,.02,.94,[0x9a8468,0x8c775d,0xa68f72][(i+f+3)%3],g.dalle,{skip:'u'})
   for(const f of [-1,1]){M.sheet([[f*1.5,0,21.3],[f*1.5,0,30],[f*1.5,2.75,30],[f*1.5,2.75,21.3]],brun,g.pierre,{upright:true});for(let i=0;i<5;i++){M.box(f*1.4,1.35,22.1+i*1.75,.24,2.7,.36,0xa88a68,g.dalle,{fade:.7});M.box(f*1.36,2.72,22.1+i*1.75,.34,.16,.46,0xb89a76,g.dalle)}}
   const n=10,arc=(r,k)=>{const v=-PI/2+PI*k/n;return [r*sin(v),2.75+r*cos(v)]};for(let k=0;k<n;k++){const [x0,y0]=arc(1.5,k),[x1,y1]=arc(1.5,k+1);M.sheet([[x0,y0,21.3],[x1,y1,21.3],[x1,y1,30],[x0,y0,30]],k%2?0x8a6d52:0x7d634a,g.pierre);for(let i=0;i<5;i++){const v=-PI/2+PI*(k+.5)/n;M.box(1.42*sin(v),2.75+1.42*cos(v),22.1+i*1.75,.47,.2,.36,k%2?0xa88a68:0x927657,g.dalle,{rz:-v})}}
  });M.tone=1
  M.glaze(0,(x,y,z)=>mix(2.6,.62,ease((hypot(x,z)-21.2)/4.6)));for(const f of [-1,1])M.at(0,0,0,G,()=>craft.lampBody(M,f*1.16,2.35,25.6,.9))
  M.build(porche,{cast:false,receive:false})
  const H=new Mason();H.tone=.5;for(let i=-2;i<=2;i++){H.box(i*.54,2.1,0,.13,3.9,.13,0x7a5236,g.bois);H.lathe(i*.54,.02,0,[[.0,-.16],[.085,.06],[.07,.16]],0x5a5866,0,6);H.box(i*.54,.24,0,.16,.12,.16,0x5a5866,0)}for(let k=0;k<6;k++){H.box(0,.5+k*.62,0,2.6,.13,.1,0x8a5f3d,g.bois);for(let i=-2;i<=2;i++)H.ball(i*.54,.5+k*.62,.08,.04,.04,.03,0x8d93a3,0,5)}
  herse=group(porche);herse.position.set(21.62*sin(G),0,21.62*cos(G));herse.rotation.y=G;H.build(herse,{cast:false,receive:false})
  const Q=[],U=[],I=[],pose=(a0,b0,c0,d0)=>{const n=Q.length/3;for(const [q,u] of [[a0,[0,0]],[b0,[1,0]],[c0,[1,1]],[d0,[0,1]]]){Q.push(...q);U.push(...u)}I.push(n,n+1,n+2,n,n+2,n+3)}
  for(const [y,r1,w] of [[4.0,24.4,1.35],[3.7,26.2,1.4],[2.9,27.6,1.42]])pose(P(21.4,-1.28,y),P(21.4,1.28,y),P(r1,w,0),P(r1,-w,0))
  const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(Q,3));gg.setAttribute('uv',new T.Float32BufferAttribute(U,2));gg.setIndex(I)
  halo=new T.Mesh(gg,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,depthTest:false,blending:T.AdditiveBlending,uniforms:{uVoile:ciel.commun.uVoile,uTime:airs.uTime,force:{value:1}},vertexShader:'varying vec2 q;varying vec3 l;void main(){q=uv;l=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;varying vec3 l;uniform sampler2D uVoile;uniform float uTime,force;void main(){float n=texture2D(uVoile,vec2(l.x*.05+l.z*.04+uTime*.02,l.y*.09-uTime*.014)).r,raie=texture2D(uVoile,vec2(q.x*.42+uTime*.004,.37)).r;float a=pow(1.-q.y,1.25)*smoothstep(0.,.3,q.x)*smoothstep(1.,.7,q.x)*smoothstep(0.,.08,q.y)*(.3+.9*n)*smoothstep(.3,.62,raie);gl_FragColor=vec4(vec3(1.,.80,.50)*a*force*.42,1.);}'}));halo.renderOrder=5;porche.add(halo)
 }
 const cran=()=>{foley(1500,420,.09,.24);tone(186,96,.1,'square',.03);foley(3600,1700,.05,.08)}
 E.prevoir=()=>!bot||foeLook?.lesson?null:gentle?'calme':wire?'abregee':!E.faite&&fighters.filter(p=>!p.absent).length===2?'complete':presente.cle()!==presente.vus?'presente':'abregee'
 const HERSE=2.25,LICE=4.15
 const jouer=kind=>{
  const P9=presente,s={kind,t:0,saut:0,marques:{},plan:null,depart:fighters.map(p=>[p,p.x,p.z,p.h])},complet=kind==='complete',calme=kind==='calme',court=kind==='abregee'||calme
  const une=(k,x,f)=>{if(s.t>=x&&!s.marques[k]){s.marques[k]=1;f()}},salut=(p,x0,x1)=>{const u=etape(x0,x0+.34,s.t)*(1-etape(x1-.3,x1,s.t));p.pose=u>.01?(A,B)=>{B.lerp(V(.30,.94,-.56),u)}:null;p.point=u>.01?[mix(-.3,0,u),mix(.44,1.45,u)]:null}
  const foule=(x,y,c=0)=>{tribunes.joie[0]=max(tribunes.joie[0],x);tribunes.joie[1]=max(tribunes.joie[1],y);tribunes.chut=mix(tribunes.chut,c,part14(.08))},auPortail=r=>{const [x,,z]=P(r,0,0);P9.poser(a,x,z,G)}
  s.large=P9.large();s.plans=court?[]:P9.plans(kind,complet?LICE:0);s.fin=calme?2.4:court?2.15:s.plans.at(-1).a;P9.vus=P9.cle()
  if(court&&!calme&&!wire){s.face=parade.face(s.depart,s.fin,s,{titre:false});s.face?.debut()}
  if(complet){batir();gate=1;swingGate();if(porche)porche.visible=true;auPortail(23.7);b.h=angle(b,a);tribunes.joie[0]=tribunes.joie[1]=0}
  P9.scene(true,court);for(const p of fighters)p.salute=0
  s.step=d=>{
   s.t+=d;const x=s.t;E.acte=kind+x.toFixed(1)
   if(court){une('noms',.05,()=>{P9.bref();signal('entree',{acte:'bref'})});une('tait',calme?2.1:1.6,P9.brefFin);if(s.face)s.face.pas(x,d);else fighters.forEach((p,i)=>salut(p,.15+.1*i,s.fin-.45+.05*i));foule(.9,.9)}
   else if(complet&&x<LICE){
    if(typeof bande18==='object')bande18.herse(x)
    for(let i=0;i<7;i++)une('cran'+i,.42+i*.23,()=>{cran();if(i%2===0&&!R.software)fumees.poussiere?.(...P(21.5,-1+i*.33,3.7),{n:4,v:.35,taille:.24,force:.5,haut:-2.4,vie:1.5,sol:3.7,teinte:fumees.teintes?.pierre})})
    une('herse',.4,()=>signal('entree',{acte:'herse'}));une('lice',HERSE,()=>{auPortail(18.7);if(porche)porche.visible=false;roar.value=1.6;roar.at=t;roar.from=G;foley(620,420,1.6,.2);foley(1200,800,1.2,.12);signal('entree',{acte:'lice'})})
    une('ola',2.9,()=>{tribunes.ola.prete=0;tribunes.lancerOla?.()});une('fanfare',2.5,()=>signal('entree',{acte:'fanfare'}))
    if(x>1.35)move(a,G,(x<HERSE?1.75:3.3)*d*etape(1.35,1.7,x));foule(x>2.2?1.35:.2,x>2.2?1.2:.2)
   }else if(!s.saut){
    const n=s.plans.find(q=>x<q.a)||s.plans.at(-1);if(n!==s.plan){if(!s.plan&&typeof bande18==='object')bande18.herseFinie();s.plan?.fin?.();if(!s.plan&&!complet){const appel=()=>{tribunes.ola.prete=0;tribunes.lancerOla?.();signal('entree',{acte:'appel'})};typeof bande18==='object'?bande18.muet(appel):appel()}s.plan=n;s.plan9=s.plans.indexOf(n);if(porche)porche.visible=false;if(n.quoi==='salut'){n.face=parade.face(s.depart,n.d,s);if(n.face)n.face.debut();else{P9.placer(s.depart);P9.face()}signal('entree',{acte:'salut'})}if(!s.ouvert&&!complet)parade.eclat(1,460,'#120a06');s.ouvert=1;n.debut?.()}
    if(!n.face)parade.pouls(x-s.plans.debut,s.plans.temps,s);n.pas?.(x-n.de,d);if(n.face)n.face.pas(x-n.de,d);else if(n.quoi==='salut'){for(const p of fighters)salut(p,n.de-.1,n.a-.05);foule(.3,.3,1)}else foule(1.15,1.15)
   }
   {const o=tribunes.ola;if(o.reste>0){o.reste-=d;o.angle+=o.sens*d*3.5;o.force=clamp(o.reste*1.4)}else o.force=0;for(const k of [0,1])tribunes.joie[k]=max(0,tribunes.joie[k]-d*.62);roar.value=max(0,roar.value-d*.7)}
   if(s.saut)s.saut+=d;if(s.t>=s.fin||s.saut>.3)s.finir()
   if(!wire){for(const p of fighters){p.prevX=p.x;p.prevZ=p.z;if(p.root.visible&&!p.fige9)animate(p,d*(s.lent??1))}parade.etendard.pas(d);fx(d*(s.lent??1))}
  }
  const ranger=()=>{s.plan?.fin?.();s.plan=null;s.face?.fin();P9.placer(s.depart);if(porche)porche.visible=false;for(const p of fighters){p.pose=null;p.point=null;p.salute=0}}
  s.passer=()=>{if(s.t<.25||s.saut)return;s.saut=.001;s.fige=s.vue;if(!court||s.face)ranger();P9.tait();signal('entree',{acte:'passe'})}
  s.finir=()=>{
   if(stage!==s)return;stage=null;E.acte='';parade.sujet=null;parade.plier();if(!court||s.face)ranger();else for(const p of fighters){p.pose=null;p.point=null;p.salute=0}if(complet){gate=0;swingGate()}P9.scene(false)
   b.nextThrow=t+3.1;tribunes.ola.prete=t+5;tribunes.chut=0;say('En garde !',1.2);parade.geste('garde',1,()=>{tone(147,73,.5,'triangle',.2);foley(300,90,.3,.24)});signal('entree',{acte:'fin'})
  }
  s.draw=()=>{
   const rend=R.render,foule0=animateCrowd;R.render=(w,c)=>{if(c!==camera)rend.call(R,w,c)};animateCrowd=()=>{};image();R.render=rend;animateCrowd=foule0
   const jeu={p:camera.position.toArray(),q:camera.quaternion.clone(),f:camera.fov},x=s.t,haut=clamp((1.2-camera.aspect)/.75),k=1+.42*haut,n=s.plan,A2=[a.x,a.floor,a.z],B2=[b.x,b.floor,b.z],recul=7+.8*max(0,fighters.length-2);let o,fondu=0
   const ensemble=(h,y)=>{const m=[(A2[0]+B2[0])/2,1.15+max(A2[1],B2[1]),(A2[2]+B2[2])/2];return {p:[m[0]+sin(h)*recul*k,m[1]+y,m[2]+cos(h)*recul*k],c:m,f:45+8*haut}}
   if(s.fige)o=s.fige
   else if(calme)o=ensemble(yaw-.12,.1)
   else if(s.face){const r=s.face.vue(x);o=r.o;fondu=r.fondu;parade.flou=r.flou}
   else if(court){o=ensemble(yaw+mix(-.62,-.1,etape(0,1.6,x)),-.3+.4*x);fondu=etape(.85,2.1,x)}
   else if(complet&&x<HERSE)o=chemin([[0,P(29.5,.5,.85),P(20,0,2.05),44+12*haut],[HERSE,P(28.1,.3,1.15),P(18,0,1.9),42+12*haut]],x)
   else if(complet&&x<LICE)o=chemin([[HERSE,P(23.6,.1,1.9),P(13,0,2.0),50+10*haut],[2.9,P(19.4,.5,2.5),P(8,0,2.0),56+8*haut],[3.6,P(18.7,2.3,6.0),P(1,.6,1.5),58+8*haut],[LICE,P(18.6,3.2,7.3),P(-1,.9,1.6),56+8*haut]],x)
   else if(n?.vue)o=n.vue(x-n.de)
   else if(n?.face){const r=n.face.vue(x-n.de);o=r.o;fondu=r.fondu;parade.flou=r.flou}
   else{o=s.large;if(n)fondu=etape(n.de+.55,n.a-.05,x)}
   s.vue=o;if(s.saut)fondu=max(fondu,ease(s.saut/.28))
   camera.position.set(...o.p);camera.lookAt(...o.c);if(o.r)camera.rotateZ(o.r);camera.position.lerp(V(...jeu.p),fondu);camera.quaternion.slerp(jeu.q,fondu);camera.fov=mix(o.f,jeu.f,fondu);camera.updateProjectionMatrix()
   {const g=level(camera.position.x,camera.position.z);if(camera.position.y<g+(g>.1?.5:.16))camera.position.y=g+(g>.1?.5:.16)}
   for(const w of walls)w.visible=fondu<.6||w.visible
   if(n?.p&&typeof cohue==='object'&&cohue.champs){const p=n.p;cohue.champs.uBleu.value.set(p.x,1.2,p.z);cohue.champs.uRouge.value.set(p.x,1.2,p.z)}
   const sombre=complet&&x<2.9&&!s.saut?x<HERSE?.40:mix(1.32,1,etape(HERSE,2.9,x)):1;if(halo){halo.visible=x<HERSE;halo.material.uniforms.force.value=.5+.9*etape(.4,2,x)}if(herse)herse.position.y=3.86*etape(.42,2.05,x)+.05*sin(x*40)*(x>.42&&x<2?1:0)
   const F9=s.face||n?.face;if(!F9)parade.flou=1;parade.sujet=s.saut||s.fige?null:F9?F9.sujet():court||!n?null:n.o?{x:n.o.x,z:n.o.z,r:6.4}:n.p?{x:n.p.x,z:n.p.z,r:4.4}:null
   peindre27(()=>apparat.peindre(sombre,s.saut?0:1));return true
  }
  stage=s;if(complet)E.faite=true;return s
 }
 E.lever=()=>{const kind=!R.software&&E.ouverte?E.prevoir():null;if(kind)jouer(kind)}
 E.jouer=jouer;E.batir=batir
 const pas=step,image=draw,touche=queueAction
 step=d=>{if(!stage||roam.active){pas(d);return}if(wire){stage.step(d);pas(d)}else{t+=d*(stage.lent??1);stage.step(d)}}
 draw=()=>{if(stage&&!roam.active&&!ended)stage.draw();else image()}
 queueAction=k=>{if(stage&&!roam.active&&!wire){stage.passer();return}touche(k)}
 listeners.push((name,e)=>{
  if(name==='round'){stage?.finir();E.manche=t}
  if(name==='town'&&e.open)stage?.finir()
  if(name==='ready'&&!E.ouverte){E.ouverte=true;if(typeof aisance==='object'&&aisance.loge)miroir.face=0;else reflect(true);const r=$('#rideau');if(r&&!depart.encours){r.classList?.add('leve');setTimeout(()=>r.remove?.(),900)}if(bot&&!depart.encours&&!roam.active&&!ended&&!(t-(E.manche??t)>1.2)){const kind=E.prevoir();if(kind)jouer(kind)}}
 })
 if(dom){
  document.addEventListener('pointerdown',()=>{if(stage&&!paused&&!wire)stage.passer()},{capture:true,passive:true})
  document.addEventListener('keydown',e=>{if(stage&&!paused&&!wire&&['Space','Enter','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))stage.passer()},{capture:true})
  if(E.ouverte&&!depart.encours)$('#rideau')?.remove?.()
 }
}
//@@
