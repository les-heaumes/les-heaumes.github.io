// Les Heaumes : 19 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ herboristerie.js
'use strict'
const herbo11={martele:60,ecaille:61,fiole:62,image:63,eau:64,seche:65,losange:66,marbre:67,matiere:null}
{
 const H=herbo11
 interieur.objets=interieur.objets.replace('void objet9(float g){','void objetH0(float g){')+`
  void objetH(float g){
   float G=floor(g+.01),code=floor(fract(g+.01)*512.-9.12),o=floor(code/32.),s=mod(code,8.)+vPiece.z*7.+vPiece.w*13.;vec2 p=vPlan.xy,px=dFdx(p),py=dFdy(p);float P=max(length(px),length(py));vec3 c=vColor,h=al3(vec2(s,7.3)),N=normalize(vNo),O=normalize(uOeilV-vLieu);float nv=clamp(abs(dot(N,O)),0.,1.);
   if(G<60.5){ // cuivre martelé : chaque coup de marteau laisse une petite cuvette, la patine brune dort aux coutures
    const float T=.050;vec2 q=p/T;q.y*=1.1547;float i=floor(q.y);q.x+=.5*mod(i,2.);vec2 k=vec2(floor(q.x),i);vec3 a=al3(k+3.);vec2 z=fract(q)-.5-(a.xy-.5)*.26;z.y*=.866;float r=length(z),net=1.-smoothstep(.0045,.019,P);vec4 n=br(p*.8+h.xy),m=br(p*3.7+h.yz);
    Pe=z*(.42+.30*a.z)*smoothstep(.60,.34,r)*net+(n.rg-.5)*.09;float cr=smoothstep(.38,.60,r)*net,sale=smoothstep(.56,.86,n.b+.25*(m.g-.5));Kc=c*(.88+.24*n.g)*(1.-.20*cr);Kc=mix(Kc,Kc*vec3(.56,.40,.32),sale*.55);Mt=.98-.42*sale;Gl=.84-.26*n.r-.20*sale;}
   else if(G<61.5){ // peau de crocodile : petites écailles bombées sur les flancs, plaques larges sous le ventre (ornement 1)
    bool v=o>.5;vec2 T=v?vec2(.074,.10):vec2(.052,.042),q=p/T;float i=floor(q.y);q.x+=.5*mod(i,2.);vec2 k=vec2(floor(q.x),i),z=fract(q)-.5;vec3 a=al3(k+9.);float R9=v?.12:.24;vec2 w=abs(z)-(.5-R9);float d=length(max(w,0.))+min(max(w.x,w.y),0.)-R9,net=1.-smoothstep(.0055,.022,P);vec4 n=br(p*.9+h.xy);
    float fond=smoothstep(.030,-.075,d);Kc=c*mix(1.,mix(.40,1.10,fond)*(.80+.40*a.x),net)*(.84+.32*n.r);Pe=-z*(v?.40:.95)*smoothstep(.02,-.10,d)*net;Gl=.40*mix(1.,fond,net);}
   else if(G<62.5){ // fiole : verre épais, liqueur au fond, jour qui s'y rassemble. p.y : hauteur, de 0 à 1 ; ornement : jusqu'où elle est pleine, 7 se remplit goutte à goutte
    float niv=o<.5?-.1:o>6.5?mix(.13,.60,fract(uTemps/84.)):o*.115,e=smoothstep(niv+.010,niv-.006,p.y),f=pow(1.-nv,2.4);vec4 n=br(p*vec2(1.3,.7)+h.xy);
    vec3 L=c*c*1.15+c*.10,clair=c*(1.25+.55*n.r);float coeur=smoothstep(.95,.15,abs(p.y-niv*.45)/max(.12,niv*.75))*nv;Em=mix(L*.20,clair*(.26+.62*coeur),nv)*uAmb*1.7*e+c*step(6.5,o)*.55*coeur*e*(.8+.2*sin(uTemps*1.7));
    vec3 vide=mix(uMurA*.34,vec3(.52,.66,.60)*.30,.45);Kc=mix(vide*(1.-.35*nv),c*.10,e);Kc=mix(Kc,vec3(.80,.92,.88),f*.42+.55*smoothstep(.014,.0,abs(p.y-niv))*step(.02,niv)*.5);Gl=1.;Pe=(n.rg-.5)*.05;}
   else if(G<63.5){ // image peinte. 0 papier, 1 faïence, 2 bois peint, 3 tapis, 4 aile, 5 vitrail, 6 parchemin
    bool la=uPretes.x>.5;vec4 t=la?texture2D(uTableaux,p):vec4(.42,.36,.26,1.);vec2 m2=p*2048.;vec4 n=br(p*7.),m=br(p*31.);
    if(o<.5){Kc=t.rgb*c*(.93+.14*n.r);Gl=.05;He=(m.g-.5)*.00001;}
    else if(o<1.5){Kc=t.rgb*c;Gl=.95;Pe=(n.rg-.5)*.07;}
    else if(o<2.5){Kc=t.rgb*c*(.84+.32*n.r);Gl=.34;Pe=(m.rg-.5)*.10;}
    else if(o<3.5){float net=1.-smoothstep(.25,.9,P*2048.*.55);vec2 z=fract(m2*.55)-.5;Kc=t.rgb*c*(.88+.24*n.r)*mix(1.,.74+.40*al(floor(m2*.55)),net)*mix(1.,1.-1.5*z.y*z.y,net);Vl=.55;Pe=(n.rg-.5)*.10;}
    else if(o<4.5){float f=pow(1.-nv,1.5);Kc=t.rgb*c;Kc=mix(Kc,Kc.gbr*1.35+vec3(.02,.04,.10),f*.38*smoothstep(.02,.30,max(t.b,t.g)-t.r*.35));Gl=.30;Vl=.35;}
    else if(o<5.5){float l=max(t.r,max(t.g,t.b)),v=smoothstep(.055,.14,l);Em=pow(t.rgb,vec3(1.28))*c*v*uCielC*(.96+.34*n.g)*(1.+.16*uJourC);Kc=mix(vec3(.055,.055,.065),t.rgb*.06,v);Gl=mix(.30,1.,v);Pe=(n.rb-.5)*.16*v+(m.rg-.5)*.10;}
    else{Kc=t.rgb*c*(.90+.20*n.r);Gl=.10;Pe=(n.rg-.5)*.06;}}
   else if(G>66.5){vec4 n=br(p*.42+h.xy*3.),n2=br(p*1.7+h.yz*2.),m=br(p*5.1);float v=abs(n.r-.5+.30*(n2.r-.5)),veine=(1.-smoothstep(.0,.030,v))*.60+(1.-smoothstep(.0,.010,abs(n2.b-.5)))*.28;Kc=c*(.93+.12*n.b)*(.97+.06*m.g);Kc=mix(Kc,Kc*vec3(.58,.60,.62),veine);Gl=.92;Pe=(n2.rg-.5)*.014;} // marbre poli
  else if(G>65.5)vitrail(p,P); // losanges au plomb, comme aux fenêtres de la maison
  else if(G<64.5){vec4 n=br(p*1.7+vec2(uTemps*.021,-uTemps*.013)),m=br(p*3.9-vec2(uTemps*.031,uTemps*.017));Kc=c*.34;Em=c*c*uAmb*.30;Pe=(n.rg-.5)*.28+(m.gb-.5)*.16;Gl=1.;} // eau
   else{float k=br(p*1.9+h.xy).r,v=smoothstep(.11,.0,abs(p.y));Kc=c*mix(.66,1.30,k)*(1.-.26*v);Em=c*c*uAmb*.10;Pe=(br(p*2.3+h.yz).rg-.5)*.5;Gl=.08;Vl=.30;} // feuille sèche
  }
  void objet9(float g){if(g>59.5)objetH(g);else objetH0(g);}`
 const vide=layered?new T.DataTexture(new Uint8Array([120,100,70,255]),1,1):null;if(vide)vide.needsUpdate=true
 H.reglages={uTableaux:{value:vide},uPretes:{value:new T.Vector3(0,0,0)}}
 H.moi={value:new T.Vector4(0,1.25,0,0)}
 H.lire=()=>{if(H.lue||!layered||typeof Image!=='function'||typeof document.createElement!=='function')return;H.lue=true;const i=new Image();i.onerror=()=>{H.lue=false};i.onload=()=>{const t=H.image11=new T.Texture(i);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=min(4,R.capabilities.getMaxAnisotropy());t.needsUpdate=true;H.reglages.uTableaux.value=t;H.reglages.uPretes.value.x=1};i.src='herbier.webp?v=20'}
 const voit='uniform vec4 uMoiH;float voit9(vec3 p){vec3 D=p-cameraPosition,K=uMoiH.xyz-cameraPosition;float k=dot(D,K)/dot(K,K),v=smoothstep(.50,1.15,length(D));if(uMoiH.w>.5&&k<.93&&k>0.)v=min(v,smoothstep(.62,1.05,length(D-K*k)/(1.32*k))+smoothstep(.86,.93,k));return v;}'
 H.peau=()=>{if(H.matiere)return H.matiere;const m=H.matiere=matiereInterieure({...interieur.u,...H.reglages});if(!layered)return m
  const avant=m.onBeforeCompile;m.customProgramCacheKey=()=>'herbo11';m.onBeforeCompile=S=>{avant(S);S.uniforms.uMoiH=H.moi;S.fragmentShader=S.fragmentShader.replace('#include <common>','#include <common>\n'+voit).replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
   {float v9=voit9(vSol);if(v9<.995&&v9<fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*.98+.01)discard;}`)};return m}
 listeners.push((name,e)=>{
  if(name==='draw'){if(!roomNow?.herbo)return;{const {k,n}=soleil9();H.heure.value.set(k,n)}H.moi.value.set(a.x,a.floor+1.25,a.z,pastime||sheet?0:1);if(H.croco)H.croco.rotation.set(.030*sin(t*.83)+.008*sin(t*2.1),0,.014*sin(t*.61+1))}
  else if(name==='town'){if(e.open)later(H.lire,2500);else if(H.image11){H.image11.dispose();H.image11=null;H.lue=false;H.reglages.uTableaux.value=vide;H.reglages.uPretes.value.x=0}}
  else if(name==='room'&&roomNow?.herbo)H.lire()})
 const metier=()=>metier9(),pose=(M,g,o={})=>M.genreDe?M.build(g,{...o,material:H.peau()}):M.build(g,o)
 const cases11={vitrail:[4,4,580,840],carte:[596,4,720,520],lune:[1324,4,360,360],enseigne:[1692,4,352,150],faience0:[1692,162,352,168],faience1:[1692,334,352,168],faience2:[1692,506,352,168],faience3:[1692,678,352,168],etiquettes:[596,532,720,212],avis:[596,752,720,92],grimoire:[1324,372,360,250],mandragore:[1324,630,360,214],
  sauge:[4,852,262,372],lavande:[272,852,262,372],pavot:[540,852,262,372],camomille:[808,852,262,372],digitale:[1076,852,262,372],tapis:[1352,852,692,460],rinceau:[1352,1320,692,100],dos:[1352,1428,692,104],papillons:[4,1232,1336,300]}
 const ailes11={machaon:[[[0,0],[.06,.30],[.40,.66],[.84,.86],[.94,.80],[.86,.52],[.74,.24],[.62,.02],[.30,-.04]],[[0,.02],[.34,.02],[.60,-.10],[.66,-.32],[.60,-.52],[.64,-.86],[.54,-.90],[.48,-.60],[.30,-.58],[.10,-.38]]],
  morpho:[[[0,0],[.08,.34],[.46,.74],[.90,.84],[.98,.72],[.90,.42],[.84,.14],[.60,-.04],[.28,-.06]],[[0,.02],[.40,.0],[.74,-.12],[.80,-.36],[.66,-.60],[.42,-.72],[.20,-.58],[.06,-.30]]],
  paon:[[[0,0],[.08,.30],[.42,.62],[.80,.74],[.92,.66],[.82,.50],[.86,.30],[.72,.10],[.54,-.02],[.26,-.05]],[[0,.02],[.34,.01],[.64,-.06],[.76,-.26],[.68,-.46],[.56,-.52],[.48,-.62],[.24,-.52],[.08,-.30]]],
  monarque:[[[0,0],[.08,.32],[.46,.70],[.92,.84],[.98,.74],[.84,.46],[.76,.18],[.58,-.01],[.26,-.05]],[[0,.02],[.36,.0],[.66,-.08],[.74,-.30],[.62,-.52],[.40,-.62],[.18,-.50],[.05,-.26]]],
  vulcain:[[[0,0],[.08,.30],[.40,.60],[.76,.74],[.88,.68],[.80,.50],[.80,.28],[.66,.08],[.50,-.03],[.24,-.05]],[[0,.02],[.34,.01],[.60,-.07],[.70,-.26],[.62,-.46],[.42,-.56],[.20,-.46],[.06,-.26]]],
  citron:[[[0,0],[.10,.32],[.44,.62],[.72,.70],[.90,.76],[.84,.56],[.78,.24],[.62,-.02],[.28,-.05]],[[0,.02],[.36,.0],[.64,-.08],[.72,-.26],[.74,-.44],[.56,-.52],[.36,-.60],[.16,-.46],[.05,-.24]]],
  sphinx:[[[0,0],[.10,.24],[.50,.52],[.94,.70],[1.0,.62],[.82,.34],[.60,.08],[.40,-.06],[.18,-.06]],[[0,.0],[.28,-.03],[.50,-.10],[.60,-.26],[.50,-.42],[.32,-.46],[.14,-.36],[.04,-.18]]],
  lune:[[[0,0],[.10,.30],[.44,.60],[.84,.72],[.92,.64],[.78,.40],[.70,.16],[.52,-.01],[.24,-.05]],[[0,.02],[.32,.01],[.54,-.08],[.60,-.26],[.50,-.44],[.46,-.66],[.54,-.92],[.44,-.98],[.32,-.78],[.24,-.50],[.08,-.28]]]}
 const uv11=(nom,a,b)=>{const [x,y,w,h]=cases11[nom];return [(x+.5+(w-1)*a)/2048,1-(y+.5+(h-1)*(1-b))/1536]}
 const cuivre=0xdf8a54,laiton=0xf0b445,fer=teintes19.fer,brique=0xa85a42,brique2=0xc07a58,pierre=0xc9b594,vert=0x44695a,chene=0x6f4529,clair=0x9a6f45
 const lin=c=>{tmpColor.setHex(c);return [tmpColor.r,tmpColor.g,tmpColor.b]},encre=(M,a,b,t)=>{M.r=mix(a[0],b[0],t);M.g=mix(a[1],b[1],t);M.b=mix(a[2],b[2],t)}
 function peau(M,nu,nv,f,l,{uv=(u,v)=>[u,v],k=null,teinte=null,tour=true,centre=null}={}){
  if(teinte)M.color(0xffffff);const G=[],W=nu+1,first=M.n;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)G.push(f(i/nu,j/nv))
  for(let j=0;j<=nv;j++){const o=centre?centre(j/nv):null;for(let i=0;i<=nu;i++){
   const p=G[j*W+i],a=G[j*W+(i<nu?i+1:tour?1:nu)],b=G[j*W+(i?i-1:tour?nu-1:0)],c=G[min(nv,j+1)*W+i],d=G[max(0,j-1)*W+i],x=a[0]-b[0],y=a[1]-b[1],z=a[2]-b[2],X=c[0]-d[0],Y=c[1]-d[1],Z=c[2]-d[2]
   let n=[y*Z-z*Y,z*X-x*Z,x*Y-y*X],L=hypot(...n);if(L<1e-9){n=o?[p[0]-o[0],p[1]-o[1],p[2]-o[2]]:[0,1,0];if(hypot(...n)<1e-6)n=[X,Y,Z]}else if(o&&n[0]*(p[0]-o[0])+n[1]*(p[1]-o[1])+n[2]*(p[2]-o[2])<0)n=n.map(q=>-q)
   teinte?.(i/nu,j/nv);M.vert(...p,...n,...uv(i/nu,j/nv),l,0,0,k?k(i/nu,j/nv):1)}}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=first+j*W+i,b=a+W;M.tri(a,a+1,b+1);M.tri(a,b+1,b)}return M}
 const tube=(M,P,r,c,l=g9.metal,n=8,k=3,o={})=>M.strand(courbe29(P,k),r,c,l,n,o)
 const anneau=(M,x,y,z,r,e,c=laiton,n=22,o={})=>M.lathe(x,y,z,[[r-e*.2,-e],[r+e*1.05,-e*.42],[r+e*1.05,e*.42],[r-e*.2,e]],c,g9.metal,n,o)
 const rivet=(M,x,y,z,r,c=laiton)=>M.ball(x,y,z,r,r,r,c,g9.metal,4)
 const bloc=(M,x,y,z,w,h,d,c,l=g9.brique,o={})=>M.box(x,y,z,w,h,d,c,l,{soft:.10,...o})
 H.fourneau=M=>{
  const W=.68,D=.54,R9=.29,y0=.17,yc=.40,h=.86,n=10,A=i=>{const a=-PI/2+PI*i/n;return [R9*sin(a),yc+R9*cos(a)*.94]}
  bloc(M,0,.045,.02,1.50,.09,1.20,0xa99a86,g9.pierre);for(const s of [-1,1])bloc(M,s*(R9+W)/2,(h+.09)/2,0,W-R9,h-.09,2*D,brique)
  M.color(brique);for(let i=0;i<n;i++){const [x,y]=A(i),[u,v]=A(i+1);facette9(M,[[x,y,-D],[u,v,-D],[u,h,-D],[x,h,-D]],[0,0,-1],[[x,y],[u,v],[u,h],[x,h]],g9.brique);facette9(M,[[x,y,-D],[u,v,-D],[u,v,D*.72],[x,y,D*.72]],[-x,yc-y,0],[[i*.09,0],[i*.09+.09,0],[i*.09+.09,.93],[i*.09,.93]],g9.brique,[.62,.62,.16,.16])}
  for(const s of [-1,1])facette9(M,[[s*R9,.09,-D],[s*R9,yc,-D],[s*R9,yc,D*.72],[s*R9,.09,D*.72]],[-s,0,0],[[0,0],[0,.31],[.93,.31],[.93,0]],g9.brique,[.55,.62,.16,.14]);facette9(M,[[-R9,.09,D*.72],[R9,.09,D*.72],[R9,yc+R9,D*.72],[-R9,yc+R9,D*.72]],[0,0,-1],[[0,0],[.6,0],[.6,.6],[0,.6]],g9.brique,.20)
  bloc(M,0,.12,-.02,2*R9,.10,1.02,0x5a4a44,g9.pierre);for(const s of [-1,1])for(const [y,t] of [[.16,0],[.29,1]])bloc(M,s*(R9+.068-.0*t),y-.005,-D-.020,.158-.012*t,.122,.062,t?0xd8c4a0:0xc9b490,g9.pierre)
  const N9=9,E9=(a,q,z)=>[sin(a)*q,yc+cos(a)*q*.97,z];for(let i=0;i<N9;i++){const a=-PI/2+PI*(i+.03)/N9,b=-PI/2+PI*(i+.97)/N9,k=i===4,R1=R9-.012,R2=R9+(k?.195:.150),z=-D-(k?.066:i%2?.050:.044),h=(a+b)/2;M.color(i%2?0xd8c4a0:0xc9b490);const F=(P,n,q=1)=>facette9(M,P,n,P.map(([x,y,w])=>[x+w,y+i*.3]),g9.pierre,q)
   F([E9(a,R1,z),E9(b,R1,z),E9(b,R2,z),E9(a,R2,z)],[0,0,-1]);F([E9(a,R1,z),E9(b,R1,z),E9(b,R1,.05-D),E9(a,R1,.05-D)],[-sin(h),-cos(h),0],.7);F([E9(a,R2,z),E9(b,R2,z),E9(b,R2,-D),E9(a,R2,-D)],[sin(h),cos(h),0]);for(const [v,s] of [[a,-1],[b,1]])F([E9(v,R1,z),E9(v,R2,z),E9(v,R2,-D),E9(v,R1,-D)],[s*cos(v),-s*sin(v),0],.8)}
  bloc(M,0,h+.035,-.01,1.46,.07,1.16,pierre,g9.pierre,{soft:.2});bloc(M,0,.68,.84,1.36,1.36,.60,brique);bloc(M,0,1.39,.83,1.46,.07,.66,pierre,g9.pierre,{soft:.2})
  M.lathe(0,h+.07,-.03,[[.45,0],[.455,.035],[.42,.055],[.36,.05],[.34,0]],0x6a5a50,g9.pierre,30)
  M.at(R9+.05,0,-D-.055,-2.80,()=>{const f=0x37353d,q=[];for(let i=0;i<=8;i++){const a=-PI/2+PI*i/8;q.push([-R9+R9*sin(a),.40+R9*cos(a)*.94])}const P=[[0,.18],...q.reverse(),[-2*R9,.18]];for(const [z,N] of [[-.018,-1],[.018,1]]){M.color(f);facette9(M,P.map(([x,y])=>[x,y,z]),[0,0,N],P,g9.metal)}
   for(let i=0;i<P.length;i++){const [a,b]=P[i],[c,d]=P[(i+1)%P.length];M.color(0x4c4a54);facette9(M,[[a,b,-.018],[c,d,-.018],[c,d,.018],[a,b,.018]],[b-d>0?1:-1,(c-a)*-1||.01,0],[[0,0],[.1,0],[.1,.03],[0,.03]],g9.metal)}
   for(const y of [.28,.50])for(const z of [-.026,.026])M.box(-R9*.92,y,z,2*R9*.86,.036,.012,0x55525e,g9.metal);for(const y of [.28,.50])for(let i=0;i<4;i++)rivet(M,-.08-i*.14,y,-.034,.011,0x7a7682);for(let i=0;i<5;i++)M.box(-R9+(i-2)*.055,.39,-.021,.020,.10,.006,0xff7a24,g9.lueur,{glow:-.35+.03*(i%2)});M.ball(-2*R9+.06,.40,-.045,.024,.024,.020,laiton,g9.metal,9)
   for(const y of [.25,.55])M.cyl(.012,y,0,.016,.016,.07,0x55525e,g9.metal,8)})
  M.at(-.93,0,-.20,PI/2,()=>{const r=dice(5);for(const x of [-.24,.24]){tube(M,[[x,.02,-.19],[x,.04,.0],[x,.02,.19]],()=>.013,fer);for(const s of [-1,1])tube(M,[[x,.03,s*.18],[x,.24,s*.21],[x,.44,s*.19],[x,.48,s*.23]],()=>.011,fer,g9.metal,6)}for(const [z,y] of [[-.13,.095],[0,.095],[.13,.095],[-.065,.205],[.065,.205],[-.12,.315],[.01,.318],[.125,.31]]){const R=.056+r(.008),L=.60+r(.08);M.at(r(-.02,.02),y,z,0,()=>{M.lathe(0,0,0,[[R,-L/2],[R*.96,0],[R*1.02,L/2]],i9(r),g9.bois,10);for(const s of [-1,1])M.disc(0,s*(L/2+.001),0,R*.99,0xd2a468,g9.bois,10,s)},{rz:PI/2})}})
 }
 const i9=r=>[0x5a4030,0x6a4c36,0x4e382a][Math.floor(r(3))]
 H.alambic=M=>{
  const y=.93,B=[[.33,0],[.42,.030],[.478,.105],[.500,.215],[.478,.325],[.405,.430],[.290,.512],[.222,.552],[.204,.590],[.204,.632]],C=[[.204,0],[.238,.018],[.300,.075],[.334,.155],[.326,.240],[.272,.325],[.188,.392],[.128,.436],[.104,.475]]
  const lisse=(P,k)=>courbe29(P.map(p=>[...p,0]),k).map(p=>[p[0],p[1]]),tourne=(P,y0,l,c,n)=>{const Q=lisse(P,2);let L=0;const run=Q.map((p,i)=>i?L+=hypot(p[0]-Q[i-1][0],p[1]-Q[i-1][1]):0),R=max(...P.map(p=>p[0]));M.color(c);peau(M,n,Q.length-1,(u,v)=>{const p=Q[Math.round(v*(Q.length-1))],a=u*tau;return [p[0]*sin(a),y0+p[1],p[0]*cos(a)]},l,{uv:(u,v)=>[u*tau*R,run[Math.round(v*(Q.length-1))]],centre:v=>[0,y0+Q[Math.round(v*(Q.length-1))][1],0],k:(u,v)=>mix(.80,1.04,v)})}
  M.at(0,0,-.03,0,()=>{
   tourne(B,y,H.martele,cuivre,28);tourne(C,y+.660,H.martele,mixColor(cuivre,0xffa060,.18),24)
   anneau(M,0,y+.215,0,.500,.016,mixColor(cuivre,0x8a3a18,.35),28);for(let i=0;i<18;i++){const a=(i+.5)*tau/18;for(const d of [-.040,.040])rivet(M,sin(a)*.500,y+.215+d,cos(a)*.500,.0125,0xe89a52)}
   anneau(M,0,y+.632,0,.212,.020);anneau(M,0,y+.668,0,.216,.016);for(let i=0;i<4;i++){const a=i*PI/2+PI/4;M.at(sin(a)*.236,y+.65,cos(a)*.236,a,()=>{M.box(0,0,0,.030,.085,.030,laiton,g9.metal);M.ball(0,.052,.0,.020,.014,.020,laiton,g9.metal,7)})}anneau(M,0,y+.995,0,.236,.010,laiton,28)
   for(const s of [-1,1]){tube(M,[[s*.470,y+.36,-.07],[s*.560,y+.40,-.07],[s*.590,y+.40,0],[s*.560,y+.40,.07],[s*.470,y+.36,.07]],()=>.017,laiton,g9.metal,8);for(const z of [-.07,.07])M.ball(s*.458,y+.355,z,.030,.030,.024,laiton,g9.metal,8)}
   M.at(0,y+.12,-.475,0,()=>{M.cyl(0,0,-.03,.026,.026,.09,laiton,g9.metal,10,{rx:PI/2});M.ball(0,0,-.085,.034,.034,.034,laiton,g9.metal,10);M.box(0,.050,-.085,.090,.014,.018,laiton,g9.metal);M.cyl(0,.030,-.085,.010,.010,.05,laiton,g9.metal,7);tube(M,[[0,0,-.10],[0,-.02,-.135],[0,-.065,-.140]],()=>.017,laiton)})
   M.at(0,y+.335,-.470,0,()=>{M.lathe(0,0,0,[[.112,0],[.104,.012],[.088,.010],[0,.012]],laiton,g9.metal,16,{rx:-PI/2,sx:1,sz:.70});for(let i=0;i<5;i++)for(const s of [-1,1])feuillette(M,[s*.002,-.044+i*.017,-.014],[s*.80,.60,-.05],[0,.05,-1],.040-.004*i,.0085,0xdfe8e4);M.cyl(0,-.005,-.014,.0035,.0035,.09,0xdfe8e4,g9.metal,5)},{rx:.62})
   const col=[[0,y+1.10,0],[.010,y+1.21,0],[.070,y+1.325,-.005],[.190,y+1.385,-.012],[.335,y+1.350,-.022],[.490,y+1.205,-.034],[.625,y+.965,-.046],[.732,y+.670,-.054],[.795,y+.400,-.058],[.815,y+.215,-.060]];M.strand(courbe29(col,4),u=>mix(.112,.033,ease(min(1,u*1.12))),mixColor(cuivre,0xffa060,.10),g9.metal,10)
   for(const [p,r] of [[[0,y+1.112,0],.120]])anneau(M,...p,r,.013);M.at(.490,y+1.205,-.034,0,()=>anneau(M,0,0,0,.067,.012,laiton,18),{rz:-2.20});M.at(.732,y+.670,-.054,0,()=>anneau(M,0,0,0,.044,.011,laiton,16),{rz:-2.80})
  })
  M.at(1.02,0,-.09,0,()=>{
   const P=[[.300,0],[.345,.20],[.362,.44],[.350,.70],[.318,.95]];for(let i=0;i<16;i++)M.lathe(0,0,0,P,[0x9a6a40,0x8a5c36,0xa87648,0x92643c][(i*7)%4],g9.bois,1,{from:tau*(i+.02)/16,arc:tau*.96/16});M.lathe(0,0,0,[[.290,.03],[.350,.44],[.306,.94]],0x3a2416,g9.bois,16);M.lathe(0,0,0,[[.318,.95],[.292,.952],[.290,.80]],0x7a5232,g9.bois,24)
   for(const k of [.10,.30,.66,.85]){const b=.362-.30*(k-.44)**2*1.15,q=k<.44?.006:-.006;M.lathe(0,k,0,[[b-q-.004,-.026],[b-q+.012,-.024],[b+q+.012,.024],[b+q-.004,.026]],fer,g9.metal,16);rivet(M,-.03,k,-b-.013,.010,0x7a7682);rivet(M,.03,k,-b-.013,.010,0x7a7682)}
   M.disc(0,.868,0,.294,0x4fa3a8,H.eau,24);const S=[[-.205,1.150,.0],[-.206,1.105,.012]];for(let i=2;i<=46;i++){const v=i/46,a=-PI/2+v*3.25*tau;S.push([.205*sin(a),1.075-.27*v-.012*Math.exp(-i*.6),.205*cos(a)])}M.strand(S,()=>.0215,cuivre,g9.metal,5)
   for(const s of [-1,1]){M.at(s*.235,.96,.0,0,()=>{M.box(0,.035,0,.030,.13,.050,chene,g9.bois);M.ball(0,.10,0,.024,.024,.030,laiton,g9.metal,7)})}M.box(0,1.035,0,.52,.030,.050,chene,g9.bois)
   M.at(.12,.60,-.345,-.33,()=>{M.lathe(0,0,0,[[.046,0],[.050,.010],[.034,.018],[.026,.022]],laiton,g9.metal,14,{rx:-PI/2});M.cyl(0,0,-.075,.019,.019,.12,laiton,g9.metal,10,{rx:PI/2});M.ball(0,0,-.115,.031,.033,.031,laiton,g9.metal,10);M.cyl(0,.045,-.115,.012,.012,.06,laiton,g9.metal,8);M.box(0,.082,-.115,.105,.018,.022,laiton,g9.metal,{soft:.3});for(const s of [-1,1])M.ball(s*.052,.082,-.115,.015,.015,.015,laiton,g9.metal,7);tube(M,[[0,0,-.13],[0,-.006,-.185],[0,-.035,-.208],[0,-.070,-.210]],u=>.018-.004*u,laiton,g9.metal,9)})
  })
  M.at(1.213,0,-.630,0,()=>{M.cyl(0,.150,0,.150,.150,.030,clair,g9.bois,18);for(let i=0;i<3;i++){const a=i*tau/3+.4;tube(M,[[sin(a)*.09,.14,cos(a)*.09],[sin(a)*.125,.07,cos(a)*.125],[sin(a)*.150,.0,cos(a)*.150]],()=>.017,chene,g9.bois,7,2)}M.ornement=7;H.ballon(M,0,.165,0,1,0x4fdc92);M.ornement=0
   M.lathe(0,.462,0,[[.012,-.045],[.014,0],[.052,.045],[.056,.047],[.050,.043]],0xcfe6da,H.fiole,10)})
 }
 H.profil=(M,x,y,z,P,c,l,n=16)=>{const h=P.at(-1)[1]||1,R=max(...P.map(p=>p[0])),Q=courbe29(P.map(p=>[...p,0]),2);M.color(c);peau(M,n,Q.length-1,(u,v)=>{const p=Q[Math.round(v*(Q.length-1))],a=u*tau;return [x+p[0]*sin(a),y+p[1],z+p[0]*cos(a)]},l,{uv:(u,v)=>[u*tau*R,Q[Math.round(v*(Q.length-1))][1]/h],centre:v=>[x,y+Q[Math.round(v*(Q.length-1))][1],z]})}
 {const avant=interieur.regler;interieur.regler=r=>{avant(r);if(r.herbo){teindre9(interieur.u.uSolA,0x7d4230);teindre9(interieur.u.uSolB,0xb07a55)}}}
 const suit=(L,v)=>{let i=1;while(i<L.length-1&&v>L[i][0])i++;const [a,p]=L[i-1],[b,q]=L[i],t=clamp((v-a)/(b-a));return mix(p,q,t*t*(3-2*t)*.5+t*.5)}
 H.crocodile=M=>{
  const dos=lin(0x55703a),flanc=lin(0x7f9450),ventre=lin(0xe6d8a4),sombre=lin(0x3c5230),A=courbe29([[-.95,.050,-.105],[-.72,.038,-.034],[-.50,.012,0],[-.10,-.010,0],[.30,.004,0],[.54,.020,-.004],[.84,.045,-.040],[1.12,.095,-.150],[1.34,.170,-.320],[1.46,.275,-.510]],4),n=A.length-1
  const bout=j=>A[clamp(j,0,n)],cadre9=v=>{const j=Math.round(v*n),p=bout(j),a=bout(j-1),b=bout(j+1),t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=hypot(...t);t.forEach((q,i)=>t[i]=q/L);let S=[-t[2],0,t[0]];const k=hypot(...S);S=S.map(q=>q/k);return {p,t,S,U:[S[1]*t[2]-S[2]*t[1],S[2]*t[0]-S[0]*t[2],S[0]*t[1]-S[1]*t[0]].map((q,i,V9)=>V9[1]<0?-q:q)}}
  const large=v=>suit([[0,.118],[.07,.160],[.12,.170],[.20,.215],[.36,.262],[.50,.205],[.58,.140],[.70,.088],[.84,.050],[1,.006]],v),haut=v=>suit([[0,.090],[.07,.124],[.12,.126],[.20,.150],[.36,.168],[.50,.145],[.58,.128],[.70,.112],[.84,.075],[1,.008]],v),bas=v=>suit([[0,.080],[.07,.118],[.12,.128],[.20,.170],[.36,.205],[.50,.160],[.58,.115],[.70,.090],[.84,.055],[1,.006]],v)
  const sur=(v,a,q=1)=>{const {p,S,U}=cadre9(v),x=Math.sign(sin(a))*abs(sin(a))**.86*large(v)*q,c=cos(a),y=(c>0?haut(v)*c**.78:-bas(v)*(-c)**.92)*q;return [0,1,2].map(i=>p[i]+S[i]*x+U[i]*y)}
  peau(M,16,n,(u,v)=>sur(v,u*tau),H.ecaille,{uv:(u,v)=>[v*3.0,(u-.5)*.95*(1-.45*v)],centre:v=>cadre9(v).p,teinte:(u,v)=>{const c=cos(u*tau),t=.5+.5*sin(v*41+3*sin(u*12.6))*sin(u*18.8+v*9);M.ornement=c<-.52?1:0;if(c<-.40)encre(M,flanc,ventre,ease((-.40-c)/.24));else if(c>.25)encre(M,flanc,t>.62?sombre:dos,ease((c-.25)/.4));else encre(M,flanc,dos,.35*t)}})
  M.ornement=0
  const pointe=(v,a,h,l,e,c)=>{const p=sur(v,a,.97),q=sur(v,a,1+h/haut(v)),{t}=cadre9(v),{S}=cadre9(v),k=(o,m,w)=>[0,1,2].map(i=>p[i]+t[i]*o*l+S[i]*m*e+(w?q[i]-p[i]:0)),P=[k(-.55,0),k(0,-.5),k(.62,0),k(0,.5)],T9=k(.30,0,1);M.color(c);for(let i=0;i<4;i++){const x=P[i],y=P[(i+1)%4],m=[0,1,2].map(j=>(x[j]+y[j])/2-p[j]);facette9(M,[x,y,T9],m.map((q9,j)=>q9*1.6+(q[j]-p[j])*.6),[[0,0],[.03,0],[.015,.03]],g9.corne)}}
  for(let i=0;i<13;i++){const v=.13+i*.032;for(const s of [-1,1]){pointe(v,s*.34,.046-.0008*i,.074,.052,0x6f8248);pointe(v+.016,s*.80,.026,.056,.040,0x5f7640)}}for(let i=0;i<16;i++){const v=.555+i*.0265;if(i<6)for(const s of [-1,1])pointe(v,s*.26*(1-i/7),.058,.066,.026,0x6f8248);else pointe(v,0,.066-.0034*(i-6),.060,.018,0x6f8248)}
  for(const s of [-1,1])for(const [P,r0,r1,d] of [[[[-.50,-.03,s*.155],[-.45,-.13,s*.275],[-.40,-.215,s*.315],[-.455,-.315,s*.325],[-.500,-.375,s*.335]],.074,.036,-1],[[[.27,-.02,s*.145],[.205,-.105,s*.275],[.14,-.180,s*.325],[.215,-.285,s*.345],[.255,-.365,s*.350]],.088,.040,-1]]){
   const Q=courbe29(P,2);M.strand(Q,u=>mix(r0,r1,u)*(1+.16*sin(u*9)),0x6c8246,H.ecaille,8);const [x,y,z]=P[4];M.ball(x-.020,y-.026,z,.058,.026,.060,0x6c8246,H.ecaille,8,{rz:.95});for(let i=0;i<5;i++){const f=(i-2)*.36,l=.100-.011*abs(i-2),q=[x-.030-.42*l,y-.045-l*.42,z+f*.150],w=[q[0]-l*.40,q[1]-l*.62,q[2]+f*.075];M.strand([[x-.012,y-.016,z+f*.060],q,w],u=>.0185-.0050*u,0x7f9450,H.ecaille,5);M.lathe(w[0],w[1],w[2],[[.0095,.004],[0,-.040]],0xefe2c0,g9.corne,5,{rz:-.42})}}
  M.at(-.845,.052,-.070,1.10,()=>{
   const L=z=>suit([[-.735,.030],[-.720,.070],[-.690,.095],[-.62,.108],[-.50,.100],[-.36,.112],[-.24,.142],[-.13,.176],[-.02,.188],[.05,.168],[.10,.105],[.12,.02]],z),T9=z=>suit([[-.735,.030],[-.715,.062],[-.68,.082],[-.62,.080],[-.50,.066],[-.36,.078],[-.24,.112],[-.15,.150],[-.07,.164],[.02,.150],[.09,.090],[.12,.03]],z),ri=z=>suit([[-.735,.020],[-.60,.004],[-.42,-.012],[-.24,-.004],[-.10,.030],[.02,.052],[.12,.05]],z),zz=v=>mix(.12,-.735,v<.86?v*.97:mix(.8342,1,(v-.86)/.14))
   peau(M,16,20,(u,v)=>{const z=zz(v),a=(u-.5)*2*PI,c=cos(a),y=ri(z);return c>-.18?[L(z)*Math.sign(sin(a))*abs(sin(a))**.72,y+T9(z)*max(0,(c+.18)/1.18)**.72,z]:[L(z)*Math.sign(sin(a))*abs(sin(a))**.9*.86,y+.004,z]},H.ecaille,{uv:(u,v)=>[zz(v)*1.05,(u-.5)*.62],centre:v=>[0,ri(zz(v))+.03,zz(v)],teinte:(u,v)=>{const c=cos((u-.5)*tau),z=zz(v);if(c<-.12)encre(M,lin(0xb0525a),lin(0x7a3038),.5);else encre(M,flanc,dos,ease(c*1.2)*(.6+.4*sin(z*40+c*6)))}})
   M.at(0,.030,.02,0,()=>{const yb=z=>suit([[-.735,.018],[-.70,.034],[-.55,.044],[-.30,.060],[-.12,.092],[.02,.096],[.08,.05],[.10,.012]],z);peau(M,14,16,(u,v)=>{const z=zz(v)*.975-.02,a=(u-.5)*2*PI,c=cos(a),y=ri(z)-.046,l=L(z)*.90;return c>.12?[l*Math.sign(sin(a))*abs(sin(a))**.8*.92,y,z]:[l*Math.sign(sin(a))*abs(sin(a))**.72,y-yb(z)*max(0,(.12-c)/1.12)**.75,z]},H.ecaille,{uv:(u,v)=>[zz(v)*1.05,(u-.5)*.62],centre:v=>[0,ri(zz(v)*.975-.02)-.075,zz(v)*.975-.02],teinte:u=>{const c=cos((u-.5)*tau);M.ornement=c<-.3?1:0;if(c>.05)encre(M,lin(0xc4646c),lin(0x8a3840),.35);else encre(M,flanc,ventre,ease((.05-c)*1.9))}});M.ornement=0
    M.ball(0,-.026,-.30,.060,.020,.27,0xd4737c,g9.email,12);for(const s of [-1,1])for(let i=0;i<9;i++){const z=-.655+i*.058,l=L(z)*.84,h=.034+.012*(i%3===1);M.lathe(s*l,ri(z)-.050,z,[[.0110,0],[0,h]],0xfaf3de,g9.corne,5,{rz:-s*.10})}
   },{rx:-.235})
   for(const s of [-1,1])for(let i=0;i<11;i++){const z=-.690+i*.054,l=L(z)*.93,h=.036+.016*(i%4===1)+.006*(i%2);M.lathe(s*l,ri(z)+.008,z-.006,[[0,-h],[.0120,0]],0xfdf6e4,g9.corne,5,{rz:s*.12})}
   for(const s of [-1,1])M.lathe(s*.030,ri(-.70)+.004,-.716,[[0,-.046],[.0095,-.02],[.0125,0]],0xfdf6e4,g9.corne,5)
   for(const s of [-1,1]){M.ball(s*.094,.172,-.128,.060,.056,.068,0x5d7440,H.ecaille,9);M.ball(s*.108,.186,-.142,.049,.047,.051,0xf4b52e,g9.email,11);M.ball(s*.128,.189,-.172,.010,.031,.018,0x140f12,g9.email,6,{ry:-s*.75});M.ball(s*.121,.206,-.182,.0085,.0085,.006,0xffffff,g9.lueur,4,{glow:-.9});M.ball(s*.098,.222,-.120,.058,.022,.062,0x4c6236,H.ecaille,8,{rz:-s*.22,rx:.12});M.ball(s*.036,ri(-.67)+.082,-.672,.024,.018,.026,0x66803f,H.ecaille,7);M.ball(s*.040,ri(-.67)+.092,-.690,.0085,.0065,.010,0x1e2416,g9.mat,4)}
   for(let i=0;i<3;i++)for(const s of [-1,1])M.ball(s*(.032+.018*i),.192-.006*i,-.005+i*.034,.022,.013,.026,0x4c6236,H.ecaille,5)
  },{rx:-.02})
  for(const v of [.215,.505]){const P=[];for(let i=0;i<=22;i++)P.push(sur(v,i/22*tau,1.035));M.strand(P,()=>.013,0x6a3c22,g9.cuir,4,{flat:2.1});const t=sur(v,0,1.04);M.ball(t[0],t[1]+.012,t[2],.022,.014,.030,laiton,g9.metal,8);anneau(M,t[0],t[1]+.044,t[2],.026,.007,laiton,12,{rx:PI/2})}
  return [.215,.505].map(v=>{const t=sur(v,0,1.04);return [t[0],t[1]+.068,t[2]]})
 }
 const chaine=(M,a,b,r=.019,c=0x6f6c78)=>{const D=[0,1,2].map(i=>b[i]-a[i]),L=hypot(...D),n=max(2,Math.round(L/(r*2.6))),y=atan2(D[0],D[2]),p=Math.asin(D[1]/L);for(let i=0;i<n;i++){const t=(i+.5)/n;M.at(a[0]+D[0]*t,a[1]+D[1]*t,a[2]+D[2]*t,y,()=>M.at(0,0,0,0,()=>{const P=[];for(let k=0;k<=6;k++){const h=k*tau/6;P.push([r*.62*sin(h),0,r*1.55*cos(h)])}M.strand(P,()=>r*.27,c,g9.metal,3)},{rz:i%2?PI/2:0}),{rx:-p})}}
 const image=(M,nom,P,N,o=0,[a,b,c,d]=[0,0,1,1],t=0xffffff)=>{const k=1/M.s,q=(u,v)=>uv11(nom,u,v).map(w=>w*k);M.color(t);M.ornement=o;facette9(M,P,N,[q(a,b),q(c,b),q(c,d),q(a,d)],H.image);M.ornement=0}
 const plaque=(M,nom,x,y,z,w,h,o=0,r=undefined,t=undefined)=>image(M,nom,[[x+w/2,y-h/2,z],[x-w/2,y-h/2,z],[x-w/2,y+h/2,z],[x+w/2,y+h/2,z]],[0,0,-1],o,r,t)
 const etiquette=(M,i,x,y,z,w,h)=>plaque(M,'etiquettes',x,y,z,w,h,0,[(i%4)/4+.004,1-((i>>2)%4+1)/4+.02,(i%4+1)/4-.004,1-((i>>2)%4)/4-.02]),avis=(M,i,x,y,z,w,h)=>plaque(M,'avis',x,y,z,w,h,0,[i/4+.004,.01,(i+1)/4-.004,.99])
 const vitre=(M,f)=>{const G=M.vitre;if(!G)return;const m=G.m,s=G.s;G.m=M.m;G.s=M.s;craft.pose(G,'verre',0,0,0,0,()=>f(G));G.m=m;G.s=s}
 const galon=(M,x0,x1,y,z,h,c,o,l=g9.metal)=>{if(!M.genreDe)return;const L=(x1-x0)/2,m=(x0+x1)/2;M.color(c);M.ornement=o;M.mesure(L,h/2);facette9(M,[[x1,y-h/2,z],[x0,y-h/2,z],[x0,y+h/2,z],[x1,y+h/2,z]],[0,0,-1],[[-L,-h/2],[L,-h/2],[L,h/2],[-L,h/2]],l);M.demi=0;M.ornement=0}
 const jus=[0x39b878,0xe0622c,0x4a8fd8,0xc23f84,0xecb93a,0x8464d8,0x2fa8a0,0xd83a3a],liege=(M,x,y,z,r,h=.030)=>M.lathe(x,y,z,[[r,0],[r*.86,h],[0,h]],0xb98a58,g9.mat,6)
 const formes=[[[.045,0],[.082,.012],[.098,.058],[.084,.112],[.036,.150],[.026,.180],[.026,.220],[.034,.226]],[[.060,0],[.090,.014],[.096,.090],[.086,.150],[.040,.190],[.024,.212],[.024,.240],[.033,.246]],[[.056,0],[.062,.010],[.062,.130],[.054,.148],[.024,.166],[.022,.204],[.030,.210]],[[.036,0],[.058,.014],[.050,.080],[.026,.140],[.018,.200],[.018,.262],[.027,.268]],[[.066,0],[.076,.010],[.076,.150],[.062,.172],[.056,.180],[.062,.190]]]
 H.flacon=(M,x,y,z,k,s,c,n=4)=>{const P=formes[k%5].map(p=>p.map(q=>q*s)),h=P.at(-1)[1],r=P.at(-1)[0];M.ornement=n;const Q=courbe29(P.map(p=>[...p,0]),1);M.color(c);const m=k%5===2?4:8;peau(M,m,Q.length-1,(u,v)=>{const p=Q[Math.round(v*(Q.length-1))],a=(u+(m===4?.125:0))*tau,e=m===4?1.25:1;return [x+p[0]*e*sin(a),y+p[1],z+p[0]*e*cos(a)]},H.fiole,{uv:(u,v)=>[u*.4,Q[Math.round(v*(Q.length-1))][1]/h],centre:v=>[x,y+Q[Math.round(v*(Q.length-1))][1],z]});M.ornement=0;liege(M,x,y+h-.008,z,r*.82,.034*s)}
 H.pot=(M,x,y,z,k,s,tour=0)=>{const P=[[.060,0],[.074,.018],[.064,.090],[.067,.175],[.075,.226],[.061,.262]];M.at(x,y,z,tour,()=>{const q=1/M.s;M.color(0xffffff);M.ornement=1;peau(M,9,P.length-1,(u,v)=>{const p=P[Math.round(v*(P.length-1))],a=(u-.5)*tau;return [p[0]*sin(a),p[1],-p[0]*cos(a)]},H.image,{uv:(u,v)=>{const p=P[Math.round(v*(P.length-1))];return uv11('faience'+k%4,1-u,clamp(p[1]/.262)).map(w9=>w9*q)},centre:v=>[0,P[Math.round(v*(P.length-1))][1],0]});M.ornement=0
   M.lathe(0,.262,0,[[.067,0],[.066,.012],[.014,.036],[.019,.056],[0,.070]],0xf8f2e4,g9.email,7)},{s})}
 const feuillette=(M,p,d,n,l,w,c)=>{M.color(c);const t=[d[1]*n[2]-d[2]*n[1],d[2]*n[0]-d[0]*n[2],d[0]*n[1]-d[1]*n[0]],q=(a,b,e)=>[0,1,2].map(i=>p[i]+d[i]*l*a+t[i]*w*b+n[i]*w*e),A=p,B=q(.42,1,-.35),C9=q(1,0,-.15),D=q(.42,-1,-.35);for(const f of [1,-1]){const N=n.map(v=>v*f),m=M.n;[[A,0,0],[B,.42,1],[C9,1,0],[D,.42,-1]].forEach(([P,u,v],i)=>M.vert(P[0],P[1],P[2],N[0]+t[0]*v*.45*f,N[1]+t[1]*v*.45*f,N[2]+t[2]*v*.45*f,u*l,v,H.seche,0,0,i?1:.72));M.tri(m,m+1,m+2);M.tri(m,m+2,m+3)}}
 const epi=(M,x,y,z,l,i=0)=>M.lathe(x,y,z,[[.004,.004],[.0160,-l*.12],[.0085,-l*.36],[.0165,-l*.55],[.0090,-l*.78],[0,-l]],[0x7f5fd0,0x9678dc,0x6f50c0][i%3],H.seche,4,{ry:i*.7})
 const especes11={
  lavande:{n:12,L:.36,R:.095,tige:0x8a9a68,tete:(M,p,d,r,i)=>M.at(...p,0,()=>epi(M,0,.012,0,.135,i),{rx:-d[2]*.9,rz:d[0]*.9}),pied:[7,.10,.008,0xa3b78e]},
  sauge:{n:8,L:.44,R:.12,tige:0x7f8f66,feuille:[5,.115,.028,[0xb9cbb4,0xa2b99e,0xccdac8]]},
  camomille:{n:10,L:.42,R:.125,tige:0x93a468,feuille:[1,.060,.008,[0x93a468]],tete(M,p,d,r){const n=6,e=.034;M.color(0xfaf5e6);const m=M.n;M.vert(...p,0,-1,0,0,0,g9.velours);for(let i=0;i<=n*2;i++){const a=i*PI/n,q=i%2?e:e*.50;M.vert(p[0]+q*sin(a),p[1]+(i%2?.010:0),p[2]+q*cos(a),sin(a)*.5,-1,cos(a)*.5,0,0,g9.velours)}for(let i=0;i<n*2;i++)M.tri(m,m+1+i,m+2+i);M.ball(p[0],p[1]-.006,p[2],.0125,.010,.0125,0xf0b02a,g9.velours,4)}},
  pavot:{n:7,L:.45,R:.105,tige:0xa89a68,tete(M,p){M.lathe(p[0],p[1],p[2],[[.010,.018],[.030,.0],[.026,-.030],[.027,-.040],[0,-.042]],0xb5a878,g9.corne,7)}},
  eucalyptus:{n:8,L:.48,R:.12,tige:0x8a7a60,feuille:[5,.062,.030,[0x9fbcb4,0x86a8a4,0xb4ccc0]]},
  millepertuis:{n:10,L:.42,R:.125,tige:0x7f8a4a,feuille:[2,.044,.013,[0x7f9a50]],tete(M,p,d,r){M.ball(...p,.024,.017,.024,r()<.6?0xf2c22e:0xe8a22a,g9.velours,5)}},
  roses:{n:7,L:.42,R:.105,tige:0x7f7a4a,feuille:[2,.060,.021,[0x7f9058,0x6a7a48]],tete(M,p,d,r){const c=[0xb84a5e,0xd07a86,0x9a3448][r(3)|0];M.ball(p[0],p[1]-.006,p[2],.031,.032,.031,c,g9.velours,6)}},
  menthe:{n:9,L:.40,R:.115,tige:0x5f7a44,feuille:[5,.066,.025,[0x5f9a52,0x4f8646,0x78ae62]]}}
 H.bouquet=(M,x,y,z,nom,s=1,ry=0,g=1)=>M.at(x,y,z,ry,()=>{const r=dice(g*37+nom.length),corde=0xc9a56b;
  if(nom==='ail'){for(const q of [-1,1])M.strand([...Array(5)].map((_,i)=>[.014*q*sin(i*1.9),-.02-i*.112,.012*cos(i*1.9)*q]),()=>.012,0xcdb887,g9.etoffe,4);for(let i=0;i<10;i++){const a=i*2.4,h=-.085-i*.042,q=.048;M.at(q*sin(a),h,q*cos(a),0,()=>M.lathe(0,0,0,[[.007,.044],[.013,.018],[.041,-.010],[.036,-.038],[0,-.050]],i%4?0xfffaf0:0xe2b8cc,g9.corne,6),{rx:-cos(a)*.75,rz:sin(a)*.75})}}
  else if(nom==='piments'){M.strand([[0,0,0],[0,-.48,0]],()=>.005,corde,g9.etoffe,3);for(let i=0;i<16;i++){const a=i*2.4,h=-.075-i*.026,q=.030;M.strand([[q*.3*sin(a),h,q*.3*cos(a)],[q*1.7*sin(a+.1),h-.034,q*1.7*cos(a+.1)],[q*1.8*sin(a+.4),h-.098,q*1.8*cos(a+.4)]],u=>.0130*(1-.80*u),i%4?0xd0281e:0xe85a22,g9.email,4)}}
  else{const E=especes11[nom],T9=-.085;for(let i=0;i<E.n;i++){const a=i*2.4+r(.3),q=E.R*sqrt((i+.6)/E.n),L=E.L*(.80+r(.20)),e=[q*sin(a),-L,q*cos(a)],o=[-.028*sin(a),T9+.055+r(.014),-.028*cos(a)],D=[e[0]-o[0],e[1]-o[1],e[2]-o[2]],l=hypot(...D),d=D.map(v=>v/l);M.strand([o,e],()=>.0036,E.tige,H.seche,3)
    if(E.feuille){const [k,L9,w,C]=E.feuille;for(let j=0;j<k;j++){const u=E.tete?.35+.4*j/k:.26+.74*(j+.4)/k,p=[0,1,2].map(m=>mix(o[m],e[m],u)),b=a+(j%2?1.15:-1.15)+r(-.35,.35),v=[sin(b)*.62+d[0]*.6,-.72,cos(b)*.62+d[2]*.6],m=hypot(...v);feuillette(M,p,v.map(q9=>q9/m),[sin(b)*.72,.62,cos(b)*.72],L9*(.8+r(.35)),w,C[j%C.length])}}
    E.tete?.(M,e,d,r,i)}
   if(E.pied){const [k,l,w,c]=E.pied;for(let i=0;i<k;i++){const a=i*2.4;feuillette(M,[.016*sin(a),T9-.03-.012*i,.016*cos(a)],[sin(a)*.42,-.9,cos(a)*.42],[sin(a),.3,cos(a)],l,w,c)}}
   M.lathe(0,T9,0,[[.020,-.018],[.028,0],[.020,.018]],corde,g9.etoffe,6);M.strand([[0,T9,0],[0,.0,0]],()=>.0034,corde,g9.etoffe,3)}
 },{s})
 H.perche=(M,x0,x1,y,z,L,g=1)=>{M.cyl((x0+x1)/2,y,z,.021,.021,x1-x0,0x7a5434,g9.bois,8,{rz:PI/2});for(const x of [x0+.12,x1-.12])tube(M,[[x,y+.02,-.02],[x,y+.03,z*.6],[x,y-.012,z-.032],[x,y+.030,z-.030]],()=>.010,fer,g9.metal,6,2);L.forEach((k,i)=>{if(k)H.bouquet(M,mix(x0+.24,x1-.24,L.length<2?.5:i/(L.length-1)),y-.012,z,k,1,i*1.7,g+i)})}
 H.cadre=(M,x,y,nom,w,h,style='fin',o=0,penche=.03)=>M.at(x,y,-.012,0,()=>{plaque(M,nom,0,0,-.014,w,h,o);moulure9(M,w/2,h/2,style);M.box(0,0,-.006,w+.03,h+.03,.008,0x5a4030,g9.bois,{skip:'f'})},{rx:-penche})
 const noms11=['machaon','morpho','paon','monarque','vulcain','citron','sphinx','lune']
 H.papillon=(M,x,y,z,nom,s)=>{const i=noms11.indexOf(nom),[X,Y]=cases11.papillons,k=1/M.s;M.color(0xffffff);M.ornement=4;for(const q of [-1,1])ailes11[nom].forEach((A,j)=>{const L=courbe29([...A,A[0]].map(p=>[...p,0]),2).slice(0,-1),leve=j?.26:.36,P=L.map(([a,b])=>[x-q*a*s*cos(leve),y+b*s,z-.010-a*s*sin(leve)-(j?0:.004)]),U=L.map(([a,b])=>[(X+i*166+8+150*a)/2048*k,(1-(Y+142-150*b)/1536)*k]);const c=P.reduce((o,p)=>o.map((v,m)=>v+p[m]/P.length),[0,0,0]),u=U.reduce((o,p)=>o.map((v,m)=>v+p[m]/U.length),[0,0]),n=P.length;{const N=[q*sin(leve),0,-cos(leve)],m=M.n;M.vert(...c,...N,...u,H.image);for(let w=0;w<n;w++)M.vert(...P[w],...N,...U[w],H.image);for(let w=0;w<n;w++)M.tri(m,m+1+w,m+1+(w+1)%n)}});M.ornement=0
  const c=nom==='lune'?0xf2ead6:nom==='citron'?0xc9c08a:0x2a1e1a;M.ball(x,y+.02*s,z-.026,.050*s,.150*s,.045*s,c,g9.velours,5);M.ball(x,y-.26*s,z-.024,.044*s,.230*s,.040*s,mixColor(c,0xffffff,.08),g9.velours,5);M.ball(x,y+.20*s,z-.030,.042*s,.045*s,.040*s,c,g9.velours,5);for(const q of [-1,1])M.strand([[x+q*.02*s,y+.23*s,z-.034],[x+q*.13*s,y+.46*s,z-.046],[x+q*.20*s,y+.66*s,z-.050]],()=>.0055*s,0x2a1e1a,g9.corne,3);M.cyl(x,y+.03*s,z-.052,.0022,.0022,.045,0xc8ccd4,g9.metal,4,{rx:PI/2});M.ball(x,y+.03*s,z-.076,.0055,.0055,.0055,0xe8483f,g9.email,6)}
 H.scarabee=(M,x,y,z,k,s)=>{const c=[0x1f9a6a,0x2a5fc0,0xb8452a,0x3a2a4a,0xc99a2a,0x1a8a92][k%6],n=0x1c1820;for(const q of [-1,1])for(const [v,l] of [[.34,.62],[-.02,.66],[-.40,.74]])M.strand([[x+q*.20*s,y+v*s,z-.012],[x+q*.46*s,y+(v+.10*Math.sign(v+.1))*s,z-.030],[x+q*l*s,y+(v*1.55-.04)*s,z-.006]],()=>.026*s,n,g9.email,3);for(const q of [-1,1])M.ball(x+q*.135*s,y-.20*s,z-.030,.205*s,.50*s,.17*s,c,g9.metal,8,{rz:q*.05});M.ball(x,y+.34*s,z-.032,.27*s,.20*s,.15*s,mixColor(c,0,.22),g9.metal,7);M.ball(x,y+.56*s,z-.028,.16*s,.13*s,.11*s,n,g9.email,5);M.box(x,y-.20*s,z-.030-.165*s,.012*s,.80*s,.012*s,mixColor(c,0,.6),g9.metal)
  if(k%3===0)M.strand([[x,y+.62*s,z-.030],[x,y+.86*s,z-.050],[x,y+1.02*s,z-.080]],u=>.055*s*(1-.7*u),n,g9.email,4);else for(const q of [-1,1])M.strand([[x+q*.06*s,y+.64*s,z-.03],[x+q*(k%3===1?.22:.16)*s,y+.84*s,z-.045],[x+q*(k%3===1?.10:.30)*s,y+1.02*s,z-.05]],u=>(k%3===1?.045:.018)*s*(1-.5*u),n,g9.email,3);M.cyl(x,y+.05*s,z-.060,.002,.002,.05,0xc8ccd4,g9.metal,4,{rx:PI/2});M.ball(x,y+.05*s,z-.086,.005,.005,.005,0xf4c95e,g9.metal,6)}
 H.boite=(M,x,y,w,h,f)=>M.at(x,y,-.012,0,()=>{M.box(0,0,-.010,w,h,.012,0xf2e8d0,g9.mat,{skip:'b'});M.at(0,0,-.052,0,()=>moulure9(M,w/2,h/2,'fin'));for(const s of [-1,1]){M.box(s*(w/2+.006),0,-.034,.014,h+.02,.05,0x5a3a26,g9.bois);M.box(0,s*(h/2+.006),-.034,w+.02,.014,.05,0x5a3a26,g9.bois)}M.at(0,0,-.016,0,()=>f(M));vitre(M,G=>{G.color(0xffffff);facette9(G,[[w/2,-h/2,-.066],[-w/2,-h/2,-.066],[-w/2,h/2,-.066],[w/2,h/2,-.066]],[0,0,-1],[[0,0],[1,0],[1,1],[0,1]],g9.email)})})
 H.meuble=(M,r9)=>{const x0=-2.42,x1=4.30,W=x1-x0,m=(x0+x1)/2,v1=0x5f8a72,v2=0x54795f,dos=0x2e4a3e,r=dice(77);bloc(M,m,.06,-.32,W+.04,.12,.60,0x2f4a40,g9.bois);M.box(m,.79,-.30,W,1.34,.56,vert,g9.planche);bloc(M,m,1.49,-.335,W+.14,.065,.70,0x9a6a40,g9.bois,{soft:.2});galon(M,x0-.05,x1+.05,1.488,-.688,.040,0x8a5a34,orn9.oves,g9.bois)
  const n=11,p=W/n;for(let j=0;j<4;j++)for(let i=0;i<n;i++){const x=x0+(i+.5)*p,y=.275+j*.325;M.box(x,y,-.585,p-.055,.275,.034,(i+j)%2?v1:v2,g9.bois,{soft:.16,skip:'b'});M.box(x,y,-.606,p-.15,.175,.012,mixColor((i+j)%2?v1:v2,0xffffff,.07),g9.bois,{soft:.12,skip:'b'});etiquette(M,(i*5+j*7)%16,x,y+.045,-.6135,.30,.082);M.ball(x,y-.045,-.622,.019,.019,.015,laiton,g9.metal,5)}
  for(let i=0;i<=4;i++){const x=x0+.035+(W-.07)*i/4;M.box(x,2.46,-.215,.07,1.90,.36,vert,g9.bois);M.lathe(x,1.525,-.40,[[.034,0],[.020,.05],[.026,.42],[.020,1.78],[.034,1.84]],0x7fa088,g9.bois,6)}
  M.box(m,2.46,-.168,W,1.90,.03,dos,g9.planche,{skip:'b'});const Y=[1.522,2.02,2.47,2.92];for(const y of Y.slice(1)){M.box(m,y-.018,-.215,W-.06,.036,.36,0x9a6a40,g9.bois);galon(M,x0+.07,x1-.07,y-.018,-.399,.030,0xd9a441,orn9.perles)}
  bloc(M,m,3.38,-.245,W+.06,.08,.44,vert,g9.bois);bloc(M,m,3.46,-.275,W+.22,.085,.54,0x4f7a66,g9.bois,{soft:.3});galon(M,x0-.03,x1+.03,3.375,-.470,.055,0xe0b048,orn9.feuilles)
  Y.forEach((y,k)=>{for(let c=0;c<4;c++){const a=x0+.07+(W-.07)*c/4+.02,b=x0+.07+(W-.07)*(c+1)/4-.11,h=k?.40:.44;let x=a+.085,i=0;const cle=c+k*4,curio={2:'sablier',5:'crane',7:'corail',8:'livres',11:'cristal',13:'hibou',15:'coquille',0:'gros'}[cle];while(x<b){if(curio&&i===2){H.trouvaille(M,curio,x+.09,y,-.285);x+=.36;i++;continue}const s=1.16+r(.22);if((i*7+k*3+c)%5<3)H.pot(M,x,y,-.276+r(-.014,.014),(i+c+k*2)%4,s*1.10,r(-.35,.35));else H.flacon(M,x,y,-.276+r(-.014,.014),floor(r(5)),s*1.24,jus[floor(r(8))],2+floor(r(4)));x+=.190*s+r(.012,.034);i++}}})
  M.at(m-.05,3.80,-.36,0,()=>{plaque(M,'enseigne',0,0,-.026,1.22,.52,2);moulure9(M,.61,.26,'chene');M.box(0,0,.0,1.25,.55,.04,0x3a2a1e,g9.bois,{skip:'f'})},{rx:-.10})
  M.cyl(m,3.22,-.475,.016,.016,W-.1,laiton,g9.metal,8,{rz:PI/2});for(let i=0;i<=4;i++){const x=x0+.1+(W-.2)*i/4;M.box(x,3.22,-.43,.035,.05,.09,laiton,g9.metal);M.ball(x,3.22,-.475,.026,.026,.026,laiton,g9.metal,8)}
  M.at(-1.36,0,0,0,()=>{const A=[0,.05,-1.16],B=[0,3.36,-.54],l=hypot(B[1]-A[1],B[2]-A[2]),t=Math.atan2(B[2]-A[2],B[1]-A[1]);for(const s of [-1,1]){M.at(s*.235,(A[1]+B[1])/2,(A[2]+B[2])/2,0,()=>M.box(0,0,0,.040,l,.070,0x8a5a34,g9.bois),{rx:t});M.at(s*.235,.055,-1.165,0,()=>{M.cyl(0,0,0,.055,.055,.026,laiton,g9.metal,14,{rz:PI/2});M.box(0,.05,.01,.052,.10,.050,fer,g9.metal)});tube(M,[[s*.235,3.30,-.555],[s*.235,3.36,-.50],[s*.235,3.30,-.462],[s*.235,3.22,-.470]],()=>.013,laiton)}for(let i=0;i<10;i++){const u=.075+i*.095;M.box(0,mix(A[1],B[1],u),mix(A[2],B[2],u)-.004,.46,.026,.085,0xa9764a,g9.bois)}})}
 H.trouvaille=(M,k,x,y,z)=>M.at(x,y,z,0,()=>{
  if(k==='sablier'){for(const h of [0,.235])M.cyl(0,h+.010,0,.066,.066,.020,0x6a3a22,g9.bois,12);for(let i=0;i<3;i++){const a=i*tau/3+.5;M.cyl(.052*sin(a),.125,.052*cos(a),.0065,.0065,.215,laiton,g9.metal,6)}M.lathe(0,.020,0,[[.014,0],[.046,.010],[.044,.052],[.010,.082]],0xe8c98a,g9.mat,10);M.lathe(0,.122,0,[[.007,0],[.028,.026],[.036,.050],[0,.046]],0xe8c98a,g9.mat,10);vitre(M,G=>G.lathe(0,.020,0,[[.050,0],[.054,.05],[.012,.105],[.054,.165],[.050,.215]],0xffffff,g9.email,12))}
  else if(k==='crane'){const o=0xeadfc4;M.ball(0,.098,.012,.070,.072,.082,o,g9.corne,9);M.ball(0,.050,-.040,.046,.040,.044,o,g9.corne,7);for(const s of [-1,1]){M.ball(s*.027,.088,-.056,.0185,.020,.018,0x1c120e,g9.mat,6);M.ball(s*.048,.062,-.034,.020,.013,.024,o,g9.corne,5)}M.ball(0,.064,-.082,.008,.013,.008,0x1c120e,g9.mat,6);for(let i=0;i<7;i++)M.box((i-3)*.0105,.024,-.070+abs(i-3)*.004,.0088,.016,.008,0xf6f0e0,g9.corne);}
  else if(k==='corail'){for(let i=0;i<7;i++){const a=i*2.4;M.strand(courbe29([[0,0,0],[.030*sin(a),.07+.012*(i%3),.030*cos(a)],[.065*sin(a+.4),.13+.02*(i%3),.055*cos(a+.4)],[.085*sin(a+.2),.20+.018*(i%4),.070*cos(a+.2)]],1),u=>.0135*(1-.45*u),0xe0563f,g9.corne,4)}M.cyl(0,.010,0,.060,.070,.022,0x2a2024,g9.bois,12)}
  else if(k==='cristal'){for(const [a,q,h,t] of [[0,0,.21,0],[1.1,.040,.14,.35],[2.6,.042,.16,.30],[3.9,.040,.12,.42],[5.2,.044,.15,.36]])M.at(q*sin(a),0,q*cos(a),0,()=>M.lathe(0,0,0,[[.024,0],[.028,h*.72],[0,h]],0x9a6ae0,H.fiole,6),{rx:cos(a)*t,rz:-sin(a)*t});M.ball(0,.0,0,.085,.030,.075,0x6a6270,g9.pierre,10)}
  else if(k==='hibou'){const b=0x7a5434;M.cyl(0,.012,0,.050,.056,.024,0x3a2618,g9.bois,12);M.ball(0,.100,0,.054,.080,.050,b,g9.bois,8);M.ball(0,.185,-.006,.050,.046,.046,b,g9.bois,8);for(const s of [-1,1]){M.ball(s*.021,.190,-.040,.020,.021,.012,0xe8d6ae,g9.bois,7);M.ball(s*.021,.190,-.050,.0105,.0105,.006,0x1c120e,g9.email,5);M.lathe(s*.032,.214,-.006,[[.014,0],[0,.032]],b,g9.bois,5);M.ball(s*.048,.095,.0,.016,.058,.034,0x5a3a22,g9.bois,5)}M.lathe(0,.176,-.052,[[.007,.008],[0,-.012]],0xe0a03c,g9.corne,5)}
  else if(k==='coquille'){const L=[];for(let i=0;i<=18;i++){const v=i/18,a=v*2.3*tau,q=.066*Math.pow(1-v,1.3)+.004;L.push([q*sin(a),.062+.075*v,q*cos(a)])}M.strand(L,u=>.036*(1-u)+.003,0xf0c8a4,g9.email,6);M.cyl(0,.008,0,.060,.066,.018,0x3a2618,g9.bois,12)}
  else if(k==='livres'){for(let i=0;i<4;i++)M.at(.008*(i%2?1:-1),.022+i*.043,0,.22*i-.3,()=>{M.box(0,0,0,.215-.014*i,.040,.165,[0x7a2420,0x1f3f6c,0x2f5a40,0x8a5a24][i],g9.cuir,{soft:.2});M.box(.004,0,-.004,.205-.014*i,.030,.163,0xf0e4c4,g9.mat,{skip:'b'})});M.ball(0,.205,0,.030,.030,.030,0x2f6f94,g9.email,10);M.lathe(0,.176,0,[[.022,0],[.010,.006]],laiton,g9.metal,8)}
  else{H.pot(M,.02,0,0,1,1.62,.1)}})
 H.comptoir=M=>{const W=3.96,D=.70,v1=0x5f8a72;bloc(M,0,.055,.02,W-.06,.11,D-.06,0x2f4a40,g9.bois);M.box(0,.56,.02,W-.10,.92,D-.08,vert,g9.planche);for(let i=0;i<5;i++){const x=-W/2+.08+i*(W-.16)/4;bloc(M,x,.54,-D/2+.035,.13,.90,.075,0x4f7a66,g9.bois);M.ball(x,.985,-D/2+.005,.040,.030,.026,laiton,g9.metal,8);bloc(M,x,.125,-D/2+.030,.16,.09,.095,0x3a5a4c,g9.bois)}
  for(let i=0;i<4;i++){const x=-W/2+.08+(i+.5)*(W-.16)/4,w=(W-.16)/4-.19;M.box(x,.49,-D/2+.055,w,.62,.03,v1,g9.bois,{soft:.12,skip:'b'});M.box(x,.49,-D/2+.036,w-.12,.50,.018,0x4a705c,g9.bois,{soft:.10,skip:'b'});M.at(x,.49,-D/2+.030,0,()=>moulure9(M,(w-.17)/2,.215,'fin'));plaque(M,'rinceau',x,.905,-D/2+.030,w,.125,2,[i%2*.333,.02,i%2*.333+.333,.98]);
   for(const s of [-1,1])for(let j=0;j<4;j++)feuillette(M,[x+s*.004,.36+j*.055,-D/2+.020],[s*.72,.69,-.05],[0,.05,-1],.105-.012*j,.024-.002*j,j%2?0xc3d8cc:0xdcebe2);M.strand([[x,.30,-D/2+.022],[x,.46,-D/2+.018],[x,.64,-D/2+.020]],()=>.006,0x9fb8a8,H.seche,5);for(let j=0;j<4;j++)M.ball(x+(j%2?.010:-.010),.590+j*.020,-D/2+.014,.013,.013,.010,0x8464cc,g9.velours,6)}
  bloc(M,0,1.045,-.035,W+.10,.07,D+.16,0xeee8dc,H.marbre,{soft:.24});bloc(M,0,1.002,-.02,W+.02,.025,D+.06,0x8a5a34,g9.bois)}
 H.mortier=(M,x,y,z,s=1,c=0xb98a4a,t=.5)=>M.at(x,y,z,.3,()=>{M.lathe(0,0,0,[[.086,0],[.092,.012],[.072,.036],[.104,.110],[.126,.180],[.140,.200],[.112,.200],[.090,.110],[0,.070]],c,g9.metal,16);anneau(M,0,.118,0,.106,.007,c,16);for(const q of [-1,1])M.ball(q*.118,.140,0,.024,.020,.020,c,g9.metal,8);M.at(.020,.110,0,0,()=>{M.lathe(0,0,0,[[0,-.030],[.034,.0],[.018,.040],[.015,.190],[.026,.228],[0,.252]],mixColor(c,0xffffff,.14),g9.metal,8)},{rz:-t});for(let i=0;i<7;i++)feuillette(M,[.050*sin(i*2.4),.135,.050*cos(i*2.4)],[sin(i*2.4+1)*.7,.35,cos(i*2.4+1)*.7],[0,1,0],.050,.013,[0x7fa35c,0x9fbf7a,0x6a8f4c][i%3])},{s})
 H.balance=(M,x,y,z,s=1,ry=0,t=.10)=>M.at(x,y,z,ry,()=>{M.box(0,.018,0,.44,.036,.19,0x6a3a22,g9.bois,{soft:.25});M.box(0,.045,-.075,.12,.020,.012,laiton,g9.metal);M.lathe(0,.036,0,[[.056,0],[.050,.012],[.015,.045],[.024,.070],[.012,.095],[.012,.340],[.022,.365],[.012,.385],[0,.430]],laiton,g9.metal,9);
   M.at(0,.390,0,0,()=>{M.strand(courbe29([[-.225,-.004,0],[-.13,.014,0],[0,.004,0],[.13,.014,0],[.225,-.004,0]],2),()=>.0085,laiton,g9.metal,5);M.lathe(0,0,-.010,[[.020,-.006],[.026,0],[.020,.006]],laiton,g9.metal,12,{rx:PI/2});M.box(0,-.055,-.012,.0045,.10,.004,0x4a4652,g9.metal)},{rz:t});for(const q of [-1,1]){const X=q*.222*cos(t),Y=.390+q*.222*sin(t);for(let i=0;i<3;i++){const a=i*tau/3+.5;M.strand([[X,Y,0],[X+.078*sin(a),Y-.205,.078*cos(a)]],()=>.0022,laiton,g9.metal,3)}M.lathe(X,Y-.232,0,[[0,0],[.060,.007],[.086,.030],[.070,.022],[0,.008]],laiton,g9.metal,14);if(q<0)for(let i=0;i<7;i++)M.ball(X+.030*sin(i*2.4),Y-.208,.030*cos(i*2.4),.016,.012,.016,[0x8fae6c,0xa8c284,0x7a9a58][i%3],g9.velours,4);else for(const [a,r,h] of [[-.018,.022,.036],[.030,.015,.026]])M.lathe(X+a,Y-.222,0,[[r,0],[r,h],[r*.45,h+.004],[r*.5,h+.014],[0,h+.016]],laiton,g9.metal,9)}
   for(let i=0;i<4;i++){const r=.019-.003*i;M.lathe(-.15+i*.052,.036,-.060,[[r,0],[r,r*1.5],[r*.5,r*1.8],[0,r*2.2]],laiton,g9.metal,7)}},{s})
 H.grimoire=(M,x,y,z,ry=0)=>M.at(x,y,z,ry,()=>{for(const s of [-1,1])M.box(s*.17,.045,.06,.030,.09,.24,0x6a3a22,g9.bois,{rx:.0});M.at(0,.105,.0,0,()=>{M.box(0,-.022,0,.60,.022,.40,0x7a4a2c,g9.bois,{soft:.2});M.box(0,.004,-.196,.56,.034,.020,0x7a4a2c,g9.bois);M.box(0,-.002,0,.56,.020,.375,0x6a1f24,g9.cuir,{soft:.2});for(const s of [-1,1]){M.box(s*.136,.018,0,.262,.024,.352,0xefe2c4,g9.mat,{soft:.1})}const q=[[.268,.034,-.172],[-.268,.034,-.172],[-.268,.034,.172],[.268,.034,.172]];image(M,'grimoire',q,[0,1,0],0);M.strand([[.0,.040,.17],[.006,.042,0],[.010,.036,-.19],[.012,.041,-.239],[.018,.033,-.314]],()=>.006,0xb8302a,g9.etoffe,4,{flat:2.2})},{rx:-.42})})
 H.bocal=(M,x,y,z,s,k)=>M.at(x,y,z,0,()=>{const C=[[0xf6c8d8,0xfaf4ea,0xc4dcee,0xf6e2a0],[0xf0902c,0xf4a63c,0xe87a1c],[0x2e1c1a,0x3a2622,0x241614],[0xfaf0da,0xf2e2c0,0xe8c890]][k],r=dice(k*7+3),n=k===2?13:20;
   for(let i=0;i<n;i++){const a=i*2.4,h=k===2?.075:.018+.0072*i,q=k===2?.050*sqrt((i+.5)/n):.062*sqrt(((i*7)%n+.5)/n);if(k===2)M.cyl(q*sin(a),h+.018,q*cos(a),.0085,.0085,.150,C[i%3],g9.mat,4,{rx:.10*cos(a),rz:-.10*sin(a)});else if(k===0)M.ball(q*sin(a),h,q*cos(a),.0185,.0150,.0150,C[i%4],g9.email,4,{ry:a});else M.box(q*sin(a),h,q*cos(a),.030,.024,.030,C[i%3],g9.mat,{ry:a,rx:r(-.3,.3),soft:.35})}
   vitre(M,G=>{G.lathe(0,0,0,[[.072,0],[.084,.010],[.086,.150],[.074,.180],[.066,.188]],0xffffff,g9.email,16)});M.lathe(0,.186,0,[[.074,0],[.074,.024],[.014,.032],[.018,.048],[0,.056]],0x9a6a40,g9.bois,12);M.color(0xffffff);{const q=1/M.s,i=[12,14,15,10][k];M.ornement=0;peau(M,5,1,(u,v)=>{const a=(u-.5)*1.15;return [.0880*sin(a),mix(.050,.112,v),-.0880*cos(a)]},H.image,{tour:false,uv:(u,v)=>uv11('etiquettes',(i%4)/4+.004+(1-u)*.242,1-((i>>2)%4+1)/4+.02+v*.21).map(w=>w*q),centre:()=>[0,.08,0]})}},{s})
 H.chandelier=(M,x,y,z,h=.10)=>M.at(x,y,z,0,()=>{M.lathe(0,0,0,[[.070,0],[.072,.006],[.016,.020],[.012,.060],[.034,.078],[.034,.086],[.017,.090]],laiton,g9.metal,11);ring3(M,.070,.030,0,.020,.0045,laiton,g9.metal,7,{rx:PI/2});bougie9(M,0,.086,0,h,.0165)})
 H.sonnette=(M,x,y,z)=>{M.lathe(x,y,z,[[.052,0],[.050,.006],[.030,.012],[.026,.020]],0x6a3a22,g9.bois,12);M.lathe(x,y+.020,z,[[.044,0],[.040,.012],[.030,.034],[.014,.046],[.006,.050],[.010,.058],[0,.064]],laiton,g9.metal,14)}
 H.rainette=(M,x,y,z,s=1)=>M.at(x,y,z,-.35,()=>{const v=0x58b43e,b=0xe8f0b4;M.disc(0,.050,0,.104,0x4fa3a8,H.eau,18);for(let i=0;i<6;i++)M.ball(.070*sin(i*2.4)*sqrt((i+1)/6),.012,.070*cos(i*2.4)*sqrt((i+1)/6),.030,.018,.027,[0x8a8478,0xa89c88,0x6f6a62][i%3],g9.pierre,5);for(const q of [-1,1])M.box(q*.030+.030,.120,.030,.007,.24,.009,0xb98350,g9.bois,{rx:.16});for(let i=0;i<5;i++)M.box(.030,.050+i*.044,.040-i*.0071,.062,.006,.008,0xc99c68,g9.bois);
   M.at(.030,.176,-.004,0,()=>{M.ball(0,0,0,.034,.030,.042,v,g9.email,9,{rx:-.35});M.ball(0,-.010,-.012,.029,.022,.030,b,g9.email,7);M.ball(0,.026,-.030,.030,.021,.026,v,g9.email,9);for(const q of [-1,1]){M.ball(q*.020,.045,-.030,.0130,.0135,.0130,v,g9.email,7);M.ball(q*.0225,.046,-.0385,.0092,.0092,.0068,0xf2c22e,g9.email,6);M.ball(q*.0235,.046,-.0442,.0050,.0030,.0025,0x100c0e,g9.email,4);M.strand(courbe29([[q*.026,-.006,-.016],[q*.050,-.020,-.026],[q*.044,-.040,-.036]],1),u=>.0085-.004*u,v,g9.email,4);M.strand(courbe29([[q*.026,-.010,.022],[q*.060,.006,.012],[q*.052,-.026,.004],[q*.060,-.042,-.012]],1),u=>.0115-.006*u,v,g9.email,4);for(const [u,w] of [[.044,-.044],[.060,-.020]])M.ball(q*u,-.045,w,.0125,.0034,.0060,mixColor(v,0xffffff,.2),g9.email,5)}M.strand(courbe29([[-.021,.018,-.050],[0,.013,-.0575],[.021,.018,-.050]],2),()=>.0016,0x2f6a24,g9.mat,3)});
   vitre(M,G=>G.lathe(0,0,0,[[.106,0],[.114,.012],[.116,.200],[.100,.240],[.086,.252],[.092,.262]],0xffffff,g9.email,20));M.lathe(0,.258,0,[[.094,0],[.096,.006],[.080,.012],[0,.014]],0xe8dcc0,g9.etoffe,14);ring3(M,0,.250,0,.0925,.004,0xb8302a,g9.etoffe,12);M.at(.0,.052,-.150,0,()=>{avis(M,1,0,0,-.006,.150,.088);M.box(0,0,0,.156,.094,.008,0xe8d6ae,g9.mat,{skip:'f'})},{rx:.34})},{s})
 H.mandragore=(M,x,y,z,s=1)=>M.at(x,y,z,.1,()=>{const c=0xcfa670;M.lathe(0,0,0,[[.135,0],[.140,.010],[.140,.022],[.128,.030],[0,.030]],0x5a3a26,g9.bois,22);M.lathe(0,.030,0,[[.060,0],[.078,.070],[.084,.076],[.084,.090],[.072,.090],[.070,.080],[0,.080]],0xb9603c,g9.mat,14);M.ball(0,.112,0,.056,.026,.056,0x3a2820,g9.velours,10);M.ball(0,.150,-.006,.040,.046,.036,c,g9.bois,12);M.ball(0,.196,-.008,.036,.032,.033,c,g9.bois,12);for(const q of [-1,1]){M.strand(courbe29([[q*.034,.150,-.016],[q*.050,.128,-.036],[q*.016,.128,-.046]],2),u=>.0105-.004*u,c,g9.bois,6);M.strand(courbe29([[q*.024,.199,-.037],[q*.015,.195,-.0405],[q*.006,.199,-.041]],2),()=>.0017,0x4a2a16,g9.mat,3);M.ball(q*.022,.187,-.037,.0065,.0045,.003,0xe08a6a,g9.velours,5)}M.strand(courbe29([[-.007,.184,-.0405],[0,.180,-.0415],[.007,.184,-.0405]],2),()=>.0015,0x4a2a16,g9.mat,3);for(let i=0;i<9;i++){const a=i*2.4;feuillette(M,[.010*sin(a),.222,.010*cos(a)-.006],[sin(a)*.72,.62,cos(a)*.72],[-sin(a)*.5,.8,-cos(a)*.5],.105-.006*(i%3),.024,[0x6fa34c,0x5a8f3e,0x86b862][i%3])}M.ball(.012,.232,.004,.012,.012,.012,0x9a7ae0,g9.velours,6)
   vitre(M,G=>G.lathe(0,.030,0,[[.122,0],[.122,.170],[.108,.232],[.070,.276],[.020,.292],[.012,.300],[.020,.312],[0,.324]],0xffffff,g9.email,22))},{s})
 H.etabli=M=>{const L=1.96,D=.70,b=0x8a5a34;for(const x of [-L/2+.09,L/2-.09])for(const z of [-D/2+.08,D/2-.08]){bloc(M,x,.42,z,.10,.84,.10,b,g9.bois);bloc(M,x,.04,z,.13,.08,.13,0x6a4326,g9.bois)}M.box(0,.22,0,L-.12,.035,D-.10,0x7a4f2e,g9.planche);M.box(0,.76,-D/2+.075,L-.22,.12,.035,0x7a4f2e,g9.bois);for(const x of [-.55,.05,.62]){M.box(x,.76,-D/2+.050,.44,.095,.022,0x9a6a40,g9.bois,{soft:.12});M.ball(x,.76,-D/2+.030,.015,.015,.013,laiton,g9.metal,7)}bloc(M,0,.875,0,L,.075,D,0xa9764a,g9.bois,{soft:.18})
  const y=.913;H.mortier(M,.60,y,-.02,1.30,0xb9b0a2,.42);
  M.at(-.02,y,-.10,.10,()=>{M.box(0,.014,0,.52,.028,.34,0xc99c68,g9.bois,{soft:.2});const r=dice(4);for(let i=0;i<22;i++){const x=r(-.16,.10),z=r(-.10,.10);feuillette(M,[x,.034+r(.012),z],[sin(i),.05,cos(i)],[0,1,0],.034,.010,[0x5f9a4a,0x7fb862,0x4f8640][i%3])}M.strand(courbe29([[-.135,.150,.02],[-.120,.050,.02],[.02,.032,.02],[.160,.050,.02],[.175,.150,.02]],2),()=>.0055,0xd8dfe8,g9.metal,4,{flat:3.2});for(const q of [-.135,.175])M.lathe(q,.140,.02,[[.012,0],[.018,.020],[.015,.050],[.019,.066],[0,.074]],0x6a3a22,g9.bois,9)});
  M.at(-.60,y,-.12,-.5,()=>{for(let i=0;i<8;i++){const q=(i-3.5)*.018;M.strand([[-.20,.018+.006*(i%2),q*.6],[.12,.024,q*1.9]],()=>.0032,0x8a9a68,H.seche,3);M.at(.10,.026+.004*(i%3),q*1.75,0,()=>epi(M,0,0,0,.125,i),{rz:-PI/2})}ring3(M,-.05,.021,0,.032,.006,0xc9a56b,g9.etoffe,9,{rz:PI/2})});
  [[-.86,.18,0,1.0],[-.70,.22,3,.95],[-.54,.20,1,1.05],[.18,.24,4,1.0],[.34,.22,2,1.0]].forEach(([x,z,k,s],i)=>H.flacon(M,x,y,z,k,s*1.15,jus[(i*3+1)%8],2+i%4));H.pot(M,-.34,y,.22,3,1.15,.2);H.pot(M,.88,y,.20,1,1.20,-.2);H.chandelier(M,.36,y,-.20,.085)
  M.lathe(.02,y,.22,[[.012,0],[.013,.05],[.056,.110],[.060,.112],[.054,.106]],0xd07a42,g9.metal,14);
  M.at(-.62,.238,0,0,()=>{M.lathe(0,0,0,[[.16,0],[.21,.07],[.23,.17],[.215,.18],[.19,.12]],0xb98a4c,g9.etoffe,16);for(const h of [.05,.11,.17])ring3(M,0,h,0,.175+h*.34,.010,0x8a6236,g9.etoffe,12);for(let i=0;i<7;i++){const a=i*2.4;M.strand(courbe29([[.10*sin(a),.14,.10*cos(a)],[.05*sin(a+1),.20,.06*cos(a+1)],[.13*sin(a+2),.22+.01*(i%3),.12*cos(a+2)]],1),u=>.020-.012*u,[0xc9a070,0xb98a58,0xd8b88a][i%3],g9.bois,5)}});
  M.at(.04,.238,.02,0,()=>{M.lathe(0,0,0,[[.13,0],[.18,.06],[.185,.17],[.14,.26],[.16,.29],[.10,.24]],0xdac8a0,g9.etoffe,11);M.ball(0,.235,0,.125,.050,.125,0xb9b26a,g9.velours,10)});for(const [x,z,n] of [[.52,.06,3],[.80,-.04,2]])for(let i=0;i<n;i++)M.lathe(x,.238+i*.045,z,[[.070,0],[.098,.115],[.106,.118],[.106,.140],[.094,.140]],i%2?0xb9603c:0xc8704a,g9.mat,11)}
 H.serre=M=>{const W=1.10,D=.56,y=.74,h=.52,k=laiton;for(const x of [-W/2+.05,W/2-.05])for(const z of [-D/2+.05,D/2-.05])pied29(M,x,z,.66,0x6a4326,.034);bloc(M,0,.695,0,W+.06,.07,D+.06,0x7a4a2c,g9.bois,{soft:.2});galon(M,-W/2,W/2,.695,-D/2-.032,.045,0xd9a441,orn9.feuilles);M.box(0,.16,0,W-.12,.028,D-.10,0x6a4326,g9.bois);M.box(0,y+.045,0,W-.04,.10,D-.04,0x5a7a68,g9.metal,{skip:'t'});M.ball(0,y+.085,0,W/2-.035,.050,D/2-.035,0x5f8a3a,g9.velours,12)
  const L=(a,b,r=.0095)=>M.strand([a,b],()=>r,k,g9.metal,4),X=W/2-.02,Z=D/2-.02,t=y+h,f=t+.20;for(const s of [-1,1])for(const q of [-1,1]){L([s*X,y,q*Z],[s*X,t,q*Z],.012);L([s*X,t,q*Z],[s*X*.80,f,0])}for(const s of [-1,1]){L([-X,t,s*Z],[X,t,s*Z],.012);L([-X,y+.10,s*Z],[X,y+.10,s*Z]);L([s*X,t,-Z],[s*X,t,Z],.012);L([s*X,y+.10,-Z],[s*X,y+.10,Z]);for(const x of [-X/3,X/3]){L([x,y+.10,s*Z],[x,t,s*Z],.007);L([x,t,s*Z],[x*.80,f,0],.007)}}L([-X*.80,f,0],[X*.80,f,0],.012);for(const s of [-1,1])M.lathe(s*X*.80,f,0,[[.014,0],[.020,.012],[.010,.024],[.013,.036],[0,.052]],k,g9.metal,8)
  vitre(M,G=>{const N=(P,n)=>{G.color(0xffffff);facette9(G,P,n,P.map(()=>[0,0]),g9.email)};for(const s of [-1,1]){N([[-X,y+.10,s*Z],[X,y+.10,s*Z],[X,t,s*Z],[-X,t,s*Z]],[0,0,s]);N([[s*X,y+.10,-Z],[s*X,y+.10,Z],[s*X,t,Z],[s*X,t,-Z]],[s,0,0]);N([[-X,t,s*Z],[X,t,s*Z],[X*.8,f,0],[-X*.8,f,0]],[0,.8,s*.6]);N([[s*X,t,-Z],[s*X,t,Z],[s*X*.8,f,0]],[s*.9,.3,0])}})
  const r=dice(23),fougere=(x,z,n,l,c)=>{for(let i=0;i<n;i++){const a=i*tau/n+r(.5),P=courbe29([[x,y+.10,z],[x+sin(a)*l*.35,y+.10+l*.62,z+cos(a)*l*.30],[x+sin(a)*l*.72,y+.10+l*.74,z+cos(a)*l*.58],[x+sin(a)*l*.95,y+.10+l*.52,z+cos(a)*l*.76]],2);M.strand(P,()=>.0032,0x4f7a34,H.seche,3);for(let j=1;j<P.length;j++){const e=.070*sin(PI*(j+.8)/(P.length+.8));for(const s of [-1,1])feuillette(M,P[j],[cos(a)*s*.9+sin(a)*.3,-.06,-sin(a)*s*.9+cos(a)*.3],[0,1,0],e,.0150,c)}}};fougere(-.30,.03,7,.32,0x6fb84e);fougere(.34,.08,6,.28,0x86c45a);fougere(.05,-.13,5,.19,0x9ad06a)
  M.at(.10,y+.12,.05,0,()=>{for(let i=0;i<4;i++)feuillette(M,[0,0,0],[sin(i*1.7)*.8,.55,cos(i*1.7)*.8],[-sin(i*1.7)*.5,.8,-cos(i*1.7)*.5],.17,.030,0x3f8a48);M.strand(courbe29([[0,0,0],[.02,.17,0],[.07,.30,-.02],[.16,.34,-.05]],3),()=>.0042,0x5f8a3a,H.seche,4);for(let i=0;i<5;i++){const x=.040+i*.031,Y=.225+.028*i-.006*i*i;M.at(x,Y,-.030,.2*i,()=>fleur9(M,0,0,0,.032,i%2?0xf6c4e0:0xe88ac4,0xf4d24a,5))}});for(const [x,z,s] of [[-.06,-.10,1],[-.115,-.075,.7],[-.02,-.165,.6]]){M.cyl(x,y+.115+.022*s,z,.010*s,.012*s,.055*s,0xf4ead2,g9.mat,7);M.lathe(x,y+.135+.022*s,z,[[.036*s,0],[.032*s,.014*s],[.016*s,.027*s],[0,.030*s]],0xd83a2c,g9.email,10);for(let i=0;i<4;i++)M.ball(x+.021*s*sin(i*1.6),y+.151+.022*s,z+.021*s*cos(i*1.6),.0050*s,.0030*s,.0050*s,0xfff4e4,g9.mat,4)}
  for(let i=0;i<7;i++)M.ball(r(-.46,.46),y+.120,r(-.18,.18),.030,.018,.026,[0x8a8478,0xa89c88][i%2],g9.pierre,5)}
 H.bibliotheque=M=>{const W=2.30,H9=3.02,D=.36,v1=vert,r=dice(313);bloc(M,0,.06,-D/2+.02,W+.06,.12,D+.02,0x2f4a40,g9.bois);M.box(0,H9/2,-.172,W,H9,.026,0x2e4a3e,g9.planche,{skip:'b'});for(const s of [-1,0,1]){M.box(s*(W/2-.03),H9/2,-D/2,.06,H9,D,v1,g9.bois);bloc(M,s*(W/2-.03),1.55,-D-.004,.085,2.86,.030,0x4f7a66,g9.bois)}bloc(M,0,H9+.03,-D/2-.03,W+.18,.09,D+.12,0x4f7a66,g9.bois,{soft:.3});galon(M,-W/2,W/2,H9-.045,-D-.022,.055,0xe0b048,orn9.feuilles)
  const Y=[.13,.70,1.21,1.72,2.20,2.63];for(const y of Y){M.box(0,y,-D/2,W-.06,.036,D-.02,0x9a6a40,g9.bois);galon(M,-W/2+.05,W/2-.05,y,-D+.004,.028,0xd9a441,orn9.perles)}
  Y.forEach((y,k)=>{for(const s of [-1,1]){const a=s<0?-W/2+.08:.05,b=s<0?-.05:W/2-.08,h=(Y[k+1]||2.98)-y-.10,objet=(k*2+(s>0?1:0))%5===2;let x=a,i=0;const fin9=objet?b-.34:b;while(x<fin9-.05){const e=r(.045,.078),l=h*r(.72,.98),i9=floor(r(16)),p=i>3&&x>fin9-.18?.14:0;if(x+e+p*l>fin9)break;M.box(x+e/2+p*l*.5,y+.018+l/2,-D/2-.01+r(.015),e*.97,l,.22,[0x5a1c1a,0x1a3050,0x26452f,0x6a4420,0x3a2246,0x4a3020][i9%6],g9.cuir,{rz:p?-p:0,soft:.10,skip:'fb'});const z=-D/2-.122+r(.012);if(p)M.at(x+e/2+p*l*.5,y+.018+l/2,0,0,()=>plaque(M,'dos',0,0,z,e*.95,l,2,[i9/16+.004,.02,(i9+1)/16-.004,.98]),{rz:-p});else plaque(M,'dos',x+e/2,y+.018+l/2,z,e*.95,l,2,[i9/16+.004,.02,(i9+1)/16-.004,.98]);x+=e+(p?p*l:0);i++}
    if(objet)H.trouvaille(M,['crane','sablier','cristal','coquille','hibou','livres'][(k+(s>0?1:0))%6],b-.15,y+.018,-D/2-.085)}})
  H.trouvaille(M,'livres',-.62,H9+.075,-.20);H.trouvaille(M,'gros',.55,H9+.075,-.20);H.flacon(M,.90,H9+.075,-.20,1,1.7,0x39b878,4);H.flacon(M,.26,H9+.075,-.20,0,1.5,0x8464d8,3)}
 H.commode=M=>{const W=1.30,D=.44,v1=0x5f8a72,v2=0x54795f;bloc(M,0,.06,-D/2+.01,W-.04,.12,D-.04,0x2f4a40,g9.bois);M.box(0,.50,-D/2+.01,W-.04,.78,D-.03,vert,g9.planche,{skip:'b'});for(const s of [-1,1])bloc(M,s*(W/2-.035),.50,-D+.03,.075,.80,.060,0x4f7a66,g9.bois);bloc(M,0,.915,-D/2,W+.08,.055,D+.05,0xeee8dc,H.marbre,{soft:.24});galon(M,-W/2+.07,W/2-.07,.868,-D+.004,.034,0xe0b048,orn9.feuilles)
  for(let j=0;j<3;j++)for(let i=0;i<2;i++){const w=(W-.15)/2,x=(i-.5)*(w+.012),y=.245+j*.225;M.box(x,y,-D+.012,w-.03,.195,.034,(i+j)%2?v1:v2,g9.bois,{soft:.16,skip:'b'});etiquette(M,(i*7+j*3+4)%16,x,y+.022,-D-.0065,.30,.082);for(const s of [-1,1])M.ball(x+s*.215,y,-D-.014,.019,.019,.015,laiton,g9.metal,5)}
  H.mandragore(M,.02,.943,-.23,1.10);avis(M,3,.02,.990,-D+.045,.17,.085);H.flacon(M,-.47,.943,-.21,1,2.1,0x39b878,4);H.flacon(M,.46,.943,-.20,0,1.9,0x8464d8,3);H.trouvaille(M,'sablier',-.27,.943,-.27)
  H.rayon(M,0,1.76,1.26,39)}
 H.banc=M=>{const W=1.66,b=0x7a4f2e;for(const x of [-W/2+.10,W/2-.10]){M.box(x,.21,0,.075,.42,.42,b,g9.bois);M.strand(courbe29([[x,.42,.19],[x,.66,.215],[x,.96,.235]],2),u=>.034-.008*u,b,g9.bois,7);M.strand(courbe29([[x,.62,.20],[x,.65,-.02],[x,.60,-.19],[x,.42,-.20]],2),()=>.026,b,g9.bois,7)}M.box(0,.435,0,W,.050,.46,0x8a5c36,g9.planche,{soft:.2});M.box(0,.16,.0,W-.22,.05,.05,b,g9.bois);M.box(0,.90,.235,W-.06,.10,.035,b,g9.bois,{soft:.2});M.box(0,.60,.215,W-.10,.045,.028,b,g9.bois);for(let i=0;i<11;i++)M.lathe(-W/2+.18+i*(W-.36)/10,.62,.224,[[.012,0],[.017,.06],[.010,.12],[.017,.18],[.012,.24]],0x9a6a40,g9.bois,5)
  coussin9(M,-.40,.505,-.01,.74,.42,.105,0x9a2f38);coussin9(M,.40,.505,-.01,.74,.42,.105,0x9a2f38);coussin9(M,-.58,.70,.10,.36,.36,.14,0x2f6f5c,{rx:-1.15,ry:.18});coussin9(M,.60,.69,.11,.34,.34,.13,0xd9a83a,{rx:-1.15,ry:-.22})}
 H.gueridon=M=>{M.lathe(0,0,0,[[.030,.10],[.045,.14],[.030,.20],[.036,.34],[.026,.42],[.050,.47],[.090,.50]],0x7a4a2c,g9.bois,10);for(let i=0;i<3;i++){const a=i*tau/3+.3;M.strand(courbe29([[0,.16,0],[.11*sin(a),.13,.11*cos(a)],[.21*sin(a),.03,.21*cos(a)],[.24*sin(a),.012,.24*cos(a)]],2),u=>.026-.010*u,0x7a4a2c,g9.bois,6)}M.lathe(0,.50,0,[[.05,0],[.300,.004],[.312,.018],[.300,.034],[0,.034]],0x9a6a40,g9.bois,24);
  const y=.534,p=0xe9f0e6,b=0x2f6f94;M.lathe(-.06,y,.05,[[.050,0],[.086,.020],[.098,.062],[.080,.106],[.044,.126]],p,g9.email,14);M.lathe(-.06,y+.128,.05,[[.046,0],[.036,.014],[.010,.020],[.014,.032],[0,.040]],p,g9.email,14);for(const h of [.040,.060])M.lathe(-.06,y+h,.05,[[.0955,-.003],[.0985,0],[.0955,.003]],b,g9.email,12);M.strand(courbe29([[-.150,y+.040,.05],[-.195,y+.064,.05],[-.212,y+.112,.05]],2),u=>.020-.009*u,p,g9.email,8);M.strand(courbe29([[.026,y+.092,.05],[.072,y+.100,.05],[.076,y+.050,.05],[.034,y+.034,.05]],2),()=>.0085,p,g9.email,6);for(const [x,z] of [[.14,-.08],[-.04,-.17]]){M.lathe(x,y,z,[[.030,0],[.062,.006],[.066,.012],[.058,.010]],p,g9.email,14);M.lathe(x,y+.010,z,[[.020,0],[.036,.018],[.042,.050],[.038,.050],[.034,.040]],p,g9.email,12);M.disc(x,y+.050,z,.036,0xc98a2c,H.eau,12);ring3(M,x+.050,y+.036,z,.014,.0035,b,g9.email,8,{rx:PI/2})}M.lathe(.12,y,.13,[[.050,0],[.070,.010],[.074,.016]],b,g9.email,12);for(let i=0;i<5;i++)M.box(.12+.026*sin(i*2.4),y+.018+.008*(i>2),.13+.026*cos(i*2.4),.030,.014,.024,0xf6e2b8,g9.mat,{ry:i,soft:.3})}
 H.chaudron=M=>{const f=0x3f3d47;M.lathe(0,.12,0,[[.10,0],[.22,.030],[.305,.120],[.315,.215],[.270,.300],[.248,.325],[.282,.358],[.245,.350],[.245,.290]],f,g9.metal,20);M.disc(0,.430,0,.248,0x4fc47a,H.eau,22);for(let i=0;i<7;i++){const a=i*2.4,q=.19*sqrt((i+.4)/7);M.ball(q*sin(a),.430,q*cos(a),.026-.002*i,.018,.026-.002*i,0x8fe6a6,H.fiole,6)}for(let i=0;i<3;i++){const a=i*tau/3;tube(M,[[.20*sin(a),.17,.20*cos(a)],[.255*sin(a),.08,.255*cos(a)],[.27*sin(a),.0,.27*cos(a)]],u=>.030-.010*u,f,g9.metal,7,2)}for(const s of [-1,1])ring3(M,s*.300,.40,0,.042,.009,f,g9.metal,10,{ry:PI/2,rx:PI/2});tube(M,[[.05,.40,.02],[.13,.60,.05],[.22,.86,.09],[.24,.92,.10]],()=>.013,0x9a6a40,g9.bois,7);M.ball(.245,.925,.10,.022,.022,.022,0x9a6a40,g9.bois,7)}
 H.laurier=(M,x,z)=>M.at(x,0,z,0,()=>{for(let i=0;i<10;i++)M.lathe(0,0,0,[[.165,0],[.205,.32]],[0x8a5c36,0x7a4f2e][i%2],g9.bois,1,{from:tau*(i+.03)/10,arc:tau*.94/10});for(const h of [.07,.25])ring3(M,0,h,0,.180+h*.10,.010,fer,g9.metal,16);M.disc(0,.29,0,.192,0x3a2a20,g9.velours,14);M.cyl(0,.60,0,.024,.030,.66,0x6a4a30,g9.bois,7);const r=dice(9);M.ball(0,1.10,0,.215,.215,.215,0x35602c,g9.velours,10);for(let i=0;i<110;i++){const a=i*2.4,v=1-2*(i+.5)/110,q=sqrt(1-v*v),n=[q*sin(a),v,q*cos(a)],t=r(tau),d=[cos(t)*cos(a)-sin(t)*v*sin(a)*.6+n[0]*.5,sin(t)*.7+n[1]*.5,-cos(t)*sin(a)+n[2]*.5],l=hypot(...d);feuillette(M,n.map((c,j)=>c*.205+(j===1?1.10:0)),d.map(c=>c/l),n,.095,.022,[0x4f8a3a,0x6aa84c,0x3f7430][i%3])}})
 const haut11=6.5
 const paroisHautes=(M,o,len)=>{const h=o.h+.10,H9=haut11-h;M.box(0,h+H9/2,.14,len+.5,H9,.26,o.wall,1,{dim:.62});const n=Math.round(len/2.6);for(let i=0;i<=n;i++)M.box(mix(-len/2+.1,len/2-.1,i/n),h+H9/2,-.05,.17,H9,.16,oak,3);M.box(0,5.35,-.045,len,.14,.13,oak,3);M.box(0,haut11-.08,-.09,len+.3,.24,.26,oak,3)}
 H.baie=(M,x,y,w,h,vitrail)=>M.at(x,y,0,0,()=>{const R9=w/2,yc=h/2-R9,t=[limestone,0xcdb892],n=14,P=[];for(let i=0;i<=n;i++){const a=-PI/2+PI*i/n;P.push([-sin(a)*R9,yc+cos(a)*R9])}const L=[[R9,-h/2],...P,[-R9,-h/2]];if(vitrail){const k=1/M.s;M.color(0xffffff);M.ornement=5;facette9(M,[[0,0,-.014],...L.map(([u,v])=>[u,v,-.014]),[R9,-h/2,-.014]],[0,0,-1],[[0,0],...L,[R9,-h/2]].map(([u,v])=>uv11('vitrail',.5-u/w*.985,.5+v/h*.985).map(q=>q*k)),H.image);M.ornement=0}
  else{M.color(0xffffff);facette9(M,[[0,0,-.012],...L.map(([u,v])=>[u,v,-.012]),[R9,-h/2,-.012]],[0,0,-1],[[0,0],...L,[R9,-h/2]],H.losange)}
  const N9=11,e=.17,z=-.13;for(let i=0;i<N9;i++){const a=-PI/2+PI*(i+.02)/N9,b=-PI/2+PI*(i+.98)/N9,k=i===5?.05:0,R0=R9-.02,R1=R9+e+k,zz=z-(k?.03:i%2?.012:0),q=(v,r9,w9)=>[-sin(v)*r9,yc+cos(v)*r9,w9],m=(a+b)/2;M.color(t[i%2]);const F=(P9,N,s9=1)=>facette9(M,P9,N,P9.map(([u,v,w9])=>[u+w9,v+i*.37]),g9.pierre,s9);F([q(a,R0,zz),q(b,R0,zz),q(b,R1,zz),q(a,R1,zz)],[0,0,-1]);F([q(a,R0,zz),q(b,R0,zz),q(b,R0-.02,-.012),q(a,R0-.02,-.012)],[sin(m),-cos(m),-.2],.82);F([q(a,R1,zz),q(b,R1,zz),q(b,R1,0),q(a,R1,0)],[-sin(m),cos(m),0],.9)}
  for(const s of [-1,1]){const n9=Math.max(2,Math.round((h-R9)/.27)),l=(h-R9)/n9;for(let i=0;i<n9;i++)bloc(M,s*(R9+(e+(i%2?.05:0))/2-.01),-h/2+(i+.5)*l,z/2-(i%2?.008:0),e+(i%2?.05:0)+.02,l-.010,-z,t[(i+(s>0?1:0))%2],g9.pierre)}
  bloc(M,0,-h/2-.055,-.135,w+2*e+.16,.11,.27,limestone,g9.pierre,{soft:.2});for(const s of [-1,1])bloc(M,s*(R9+.02),-h/2-.18,-.09,.15,.16,.17,0xcdb892,g9.pierre,{taper:-.25})})
 H.murs={
  nord:(M,L,r)=>{H.meuble(M,r);H.perche(M,-2.3,4.2,4.18,-.34,['lavande','sauge','camomille','ail','millepertuis',null,'roses','menthe','pavot','lavande','piments'],3);H.rayon(M,-.35,4.72,2.3,5);H.rayon(M,2.75,4.72,2.3,9)
   const [x]=H.feu;M.at(x,0,0,0,()=>{bloc(M,0,2.75,-.20,.62,2.66,.44,brique);bloc(M,0,4.10,-.215,.74,.10,.50,pierre,g9.pierre);bloc(M,0,5.30,-.17,.54,2.40,.38,brique);H.cadre(M,0,2.62,'mandragore',.50,.297,'fin')});H.bouquet(M,-4.57,3.30,-.235,'ail',1.35,0,4)},
  est:(M,L,r)=>{H.baie(M,0,2.34,1.44,2.08,true)
   H.boite(M,2.50,2.06,1.18,.80,M=>['morpho','machaon','monarque','lune','paon','citron','vulcain','sphinx'].forEach((n,i)=>{const x=.44-(i%4)*.293,y=.185-floor(i/4)*.385;H.papillon(M,x,y,0,n,.150);etiquette(M,(i*3+2)%16,x,y-.158,-.002,.13,.036)}));H.boite(M,2.50,2.80,1.18,.40,M=>{for(let i=0;i<8;i++){const x=.50-i*.143;H.scarabee(M,x,.030,0,i,.098);etiquette(M,(i*5+1)%16,x,-.135,-.002,.105,.030)}})
   H.cadre(M,3.46,2.18,'sauge',.44,.625,'fin');H.cadre(M,1.60,2.18,'lavande',.44,.625,'fin');
   H.cadre(M,-1.95,2.18,'digitale',.44,.625,'fin');H.cadre(M,-2.62,2.18,'pavot',.44,.625,'fin');M.at(-3.28,2.26,-.012,0,()=>{const n=30,k=1/M.s;M.color(0xffffff);M.ornement=0;const P=[],U=[];for(let i=0;i<=n;i++){const a=i*tau/n;P.push([-.255*sin(a),.255*cos(a),-.012]);U.push(uv11('lune',.5+.485*sin(a),.5+.485*cos(a)).map(q=>q*k))}facette9(M,[[0,0,-.012],...P],[0,0,-1],[uv11('lune',.5,.5).map(q=>q*k),...U],H.image);rondeur9(M,.255,'fin',30)});
   H.perche(M,1.45,3.62,3.52,-.24,['roses','sauge','lavande','menthe'],21);H.perche(M,-3.62,-1.48,3.52,-.24,['camomille','piments','lavande'],31);for(const x of [-2.55,2.55])H.fenetre(M,x,4.62,.80,.92);H.rayon(M,0,4.60,2.0,13)},
  ouest:(M,L,r)=>{M.at(1.62,0,0,0,()=>H.bibliotheque(M));M.at(-.55,0,0,0,()=>H.commode(M));H.cadre(M,-2.30,2.16,'carte',1.50,1.083,'chene',6);H.perche(M,-3.40,-1.48,3.52,-.24,['menthe','lavande','ail','sauge'],41);H.perche(M,-1.10,.05,3.52,-.22,['roses','eucalyptus'],51);for(const x of [-2.55,2.55])H.fenetre(M,x,4.62,.80,.92);H.rayon(M,0,4.60,2.0,17)},
  sud:(M,L,r)=>{for(const s of [-1,1]){H.baie(M,s*2.95,2.12,1.12,1.60,false);H.cadre(M,s*1.70,2.05,s>0?'camomille':'lavande',.44,.625,'fin')}H.perche(M,-4.3,-1.1,3.52,-.24,['sauge','lavande','roses'],61);H.perche(M,1.1,4.3,3.52,-.24,['pavot','ail','menthe'],71);for(const x of [-2.95,2.95])H.fenetre(M,x,4.62,.80,.92)}}
 H.fenetre=(M,x,y,w,h)=>{M.at(x,y,0,0,()=>{M.color(0xffffff);facette9(M,[[w/2,-h/2,-.012],[-w/2,-h/2,-.012],[-w/2,h/2,-.012],[w/2,h/2,-.012]],[0,0,-1],[[w/2,-h/2],[-w/2,-h/2],[-w/2,h/2],[w/2,h/2]],H.losange);for(const s of [-1,1]){M.box(s*(w/2+.04),0,-.05,.09,h+.18,.10,0x5a3626,g9.bois);M.box(0,s*(h/2+.04),-.052,w+.18,.09,.104,0x5a3626,g9.bois)}M.box(0,0,-.034,.035,h,.045,0x5a3626,g9.bois)})}
 H.rayon=(M,x,y,w,g)=>M.at(x,y,0,0,()=>{const r=dice(g);M.box(0,0,-.20,w,.045,.38,0x8a5c36,g9.bois);for(const s of [-1,1])M.strand(courbe29([[s*w*.38,-.02,-.34],[s*w*.38,-.10,-.20],[s*w*.38,-.26,-.03]],2),()=>.022,0x6a4326,g9.bois,6);let v=-w/2+.20,i=0;while(v<w/2-.16){const k=floor(r(3));if(k===0){H.flacon(M,v,.022,-.255,1,1.9+r(.5),jus[floor(r(8))],2+floor(r(4)));v+=.36}else if(k===1){H.pot(M,v,.022,-.265,floor(r(4)),1.55+r(.3),r(-.3,.3));v+=.30}else{for(let j=0;j<3;j++){const h=r(.30,.44),e=r(.055,.080);M.box(v,.022+h/2,-.225,e*.96,h,.24,[0x7a2420,0x1f3f6c,0x2f5a40,0x8a5a24,0x4a2c58][(i+j)%5],g9.cuir,{soft:.12});plaque(M,'dos',v,.022+h/2,-.347,e*.94,h,2,[((i*3+j)%16)/16+.004,.02,((i*3+j)%16+1)/16-.004,.98]);v+=e}v+=.12}i++}})
 H.glace=()=>H.glaceM??=layered?new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,fog:false,uniforms:{uAmb:interieur.u.uAmb,uJourC:interieur.u.uJourC,uCielC:interieur.u.uCielC,uMoiH:H.moi},vertexShader:'varying vec3 n9,v9,w9;void main(){vec4 q=modelMatrix*vec4(position,1.);n9=normalize(mat3(modelMatrix)*normal);v9=cameraPosition-q.xyz;w9=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
  fragmentShader:voit+`varying vec3 n9,v9,w9;uniform vec3 uAmb,uJourC,uCielC;void main(){float L=length(v9);vec3 V9=v9/L,N=normalize(n9);if(dot(N,V9)<0.)N=-N;float nv=dot(N,V9),f=pow(1.-nv,2.6);vec3 r=reflect(-V9,N);float a=smoothstep(.16,.10,abs(r.y-.42))*smoothstep(.34,.26,abs(atan(r.x,r.z)-1.9)),b=pow(max(0.,dot(r,normalize(vec3(-.35,.72,.60)))),70.);
   vec3 c=vec3(.62,.80,.76)*uAmb*(f*.62+.020)+uCielC*a*.20+vec3(1.,.80,.52)*b*.50;c*=smoothstep(.8,1.8,L)*voit9(w9);if(max(c.r,max(c.g,c.b))<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(c,1.)).rgb*.72,1.);}`}):null
 H.souffle=(r,L,poudre)=>{if(!layered)return;const P=[],S=[],Q=dice(91);for(const [x,y,z,n,h,t] of L)for(let i=0;i<n;i++){P.push(r.x+x,y,r.z+z);S.push(Q(),h,t,Q())}for(let i=0;i<poudre.n;i++){const [x,y,z,w,q,d]=poudre.boite;P.push(r.x+x+Q(-w,w),y+Q(-q,q),r.z+z+Q(-d,d));S.push(Q(),2,Q(.5,1),Q())}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('sort',new T.Float32BufferAttribute(S,4));const m=new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{uTemps:airs.uTime,uVoile:ciel.commun.uVoile,uAmb:interieur.u.uAmb,uJourC:interieur.u.uJourC},
   vertexShader:`attribute vec4 sort;uniform float uTemps;varying float a9,k9,g9;void main(){vec3 p=position;float t=sort.z,v,s;k9=sort.y;g9=sort.x;
    if(k9<.5){v=fract(uTemps/(3.6+2.*sort.w)+sort.x);p+=vec3(.05*sin(v*5.+sort.x*20.)*v+.05*(sort.w-.5),v*(.55+.35*t),.05*cos(v*4.+sort.w*17.)*v+.05*(sort.x-.5));s=(.10+.30*v)*t;a9=smoothstep(0.,.22,v)*pow(1.-v,1.3)*.15;} // vapeur
    else if(k9<1.5){v=fract(uTemps/1.7+sort.x);float c=max(0.,v-.42)/.58;p.y-=c*c*t;s=mix(.012,.017,min(1.,v/.42))*(1.-.2*step(.42,v));a9=step(v,.985);} // la goutte enfle, se détache, tombe
    else{v=uTemps*.05*t;p+=vec3(.35*sin(v*2.1+sort.x*40.),.25*sin(v*1.7+sort.w*31.),.35*cos(v*1.3+sort.x*23.));s=.0085*(.6+.8*sort.w);a9=(.45+.55*sin(uTemps*(.6+t)+sort.x*50.))*.85;}
    vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;a9*=smoothstep(.7,1.9,-q.z);gl_PointSize=min(180.,s*projectionMatrix[1][1]*__H__/max(.4,-q.z));}`.replace('__H__','uHaut'),
   fragmentShader:`uniform sampler2D uVoile;uniform vec3 uAmb,uJourC;uniform float uTemps;varying float a9,k9,g9;void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q);if(d>1.)discard;vec4 c;
    if(k9<.5){vec2 e=gl_PointCoord*.62+vec2(g9*7.,g9*3.-uTemps*.05);float n=texture2D(uVoile,e+.10*(texture2D(uVoile,e*1.7).rg-.5)).r,a=a9*pow(1.-d,2.4)*smoothstep(.40,.78,n+.06*(1.-d))*1.6;c=vec4(vec3(.92,.94,.90)*uAmb*1.9*a,a);}
    else if(k9<1.5){float h=sqrt(1.-d);c=vec4(mix(vec3(.10,.50,.30),vec3(.78,1.,.88),pow(max(0.,dot(vec3(q.x,-q.y,h),vec3(-.4,.6,.69))),6.))*a9,a9);}
    else{float a=(1.-d)*(1.-d)*a9;c=vec4(uJourC*a*.55,a*.25);}if(c.a+c.r<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(c.rgb,1.)).rgb,c.a);}`})
  m.vertexShader='uniform float uHaut;'+m.vertexShader;m.uniforms.uHaut={value:820};G.boundingSphere=new T.Sphere(V(r.x,1.5,r.z),7);const p=new T.Points(G,m);p.renderOrder=6;p.userData.scenery=true;p.onBeforeRender=(R9,s9,c9)=>{const v=R9.getRenderTarget();m.uniforms.uHaut.value=(v?v.height:R9.domElement.height)*.5;m.uniformsNeedUpdate=true};town.add(p);return p}
 H.lueur=(r,x,y,w,h)=>{if(!layered)return;const d=V(...r.rai).normalize(),P=[],U=[],I=[],n=6,X0=r.w/2-.02;for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const u=i/n,v=j/n,z=(u-.5)*w,Y=y+(v-.5)*h,t=Y/-d.y;P.push(r.x+X0+d.x*t,.013,r.z+x+z+d.z*t);U.push(...uv11('vitrail',.012+.976*u,.012+.976*v))}for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;I.push(a,a+1,b+1,a,b+1,b,a,b+1,a+1,a,b,b+1)}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('uv',new T.Float32BufferAttribute(U,2));G.setIndex(I);const m=new T.Mesh(G,new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,blending:T.AdditiveBlending,uniforms:{carte:H.reglages.uTableaux,pret:H.reglages.uPretes,uJourC:interieur.u.uJourC},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec2 q;uniform sampler2D carte;uniform vec3 pret,uJourC;void main(){if(pret.x<.5)discard;vec3 c=vec3(0.);for(int i=0;i<6;i++){float a=float(i)*1.0472;c+=texture2D(carte,q+vec2(cos(a)*.0036,sin(a)*.0048),2.6).rgb;}c/=6.;float l=dot(c,vec3(.3,.6,.1));c=max(vec3(0.),mix(vec3(l),c,1.9))*uJourC;gl_FragColor=vec4(linearToOutputTexel(vec4(c*.34,1.)).rgb*.70,1.);}'}));m.renderOrder=3;m.userData.scenery=true;m.userData.sand=true;town.add(m)}
 H.dehors=(M,r)=>{const W=r.w/2+.28,D=r.d/2+.28,y=-.335,q=dice(57);M.color(0xb39c78);for(const [x0,z0,x1,z1] of [[-W-1.95,-D-1.95,W+1.95,-D-.75],[-W-1.95,D+.75,W+1.95,D+1.95],[-W-1.95,-D-.75,-W-.75,D+.75],[W+.75,-D-.75,W+1.95,D+.75],[-1.1,-D-.75,1.1,-D]])facette9(M,[[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],[0,1,0],[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],g9.pierre,.66)
  const lit=(x,z,w,d,k)=>{M.box(x,y+.05,z,w,.12,d,0x4a3324,g9.velours);for(const [X,Z,a,b] of [[x,z-d/2,w+.06,.05],[x,z+d/2,w+.06,.05],[x-w/2,z,.05,d+.06],[x+w/2,z,.05,d+.06]])M.box(X,y+.08,Z,a,.20,b,0x7a5a3a,g9.bois);const e=z<-D?.42:.62,nx=max(1,Math.round(w/e)),nz=max(1,Math.round(d/e));for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const X=x-w/2+w*(i+.5)/nx+q(-.05,.05),Z=z-d/2+d*(j+.5)/nz+q(-.05,.05),n=4;for(let t=0;t<n;t++){const a=t*tau/n+q(1),v=[sin(a)*.55,.83,cos(a)*.55];feuillette(M,[X,y+.10,Z],v,[-v[0],.5,-v[2]],k===0?.30:.27,k===1?.060:.040,[0x7f9a68,0x86ac8c,0x5f8f48,0x8fa85a][k])}if(k===0)for(let t=0;t<2;t++)M.lathe(X+q(-.09,.09),y+.24,Z+q(-.09,.09),[[.006,0],[.030,.08],[0,.20]],0x7a5cc4,g9.velours,4);if(k>1)M.ball(X+q(-.05,.05),y+.31+q(.04),Z+q(-.05,.05),.040,.020,.040,k===2?0xf6f0e0:0xf0c23a,g9.velours,5)}}
  for(const s of [-1,1]){lit(s*(W/2+.55),-D-.42,W-1.15,.62,s>0?0:1);lit(s*(W/2+.1),D+.42,W-.3,.62,s>0?2:0);lit(s*(W+.42),-D/2,.62,D-.2,s>0?3:0);lit(s*(W+.42),D/2,.62,D-.2,s>0?1:2)}
  M.box(0,y+.10,-D-.30,1.7,.18,.56,0xb9a88c,g9.pierre)}
 H.heure={value:new T.Vector2(.3,0)}
 H.lointain=r=>{if(!layered)return;const m=new T.Mesh(new T.SphereGeometry(26,28,18),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{uVoile:ciel.commun.uVoile,uTemps:airs.uTime,uHeure:H.heure},vertexShader:'varying vec3 q;void main(){q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec3 q;uniform sampler2D uVoile;uniform float uTemps;uniform vec2 uHeure;float h1(float x){return fract(sin(x*127.1)*43758.5453);}
    void main(){vec3 d=normalize(q);float a=atan(d.x,d.z)/6.2832+.5,e=d.y,soir=uHeure.x,nuit=uHeure.y,n=texture2D(uVoile,vec2(a*3.,e*1.6)+vec2(uTemps*.002,0.)).r;
     vec3 haut=mix(mix(vec3(.115,.255,.40),vec3(.085,.10,.20),soir),vec3(.012,.020,.055),nuit),bas=mix(mix(vec3(.46,.52,.47),vec3(.56,.27,.12),soir),vec3(.050,.066,.13),nuit),c=mix(bas,haut,smoothstep(-.10,.62,e+.10*(n-.5)));c+=bas*.35*smoothstep(.50,.75,n)*smoothstep(.5,.05,abs(e-.16));
     vec2 G=vec2(a*300.,e*52.),j=floor(G);float g=fract(sin(dot(j,vec2(12.99,78.2)))*43758.5);c+=vec3(.9,.92,1.)*step(.955,g)*smoothstep(.10,.02,length((fract(G)-.3-.4*fract(g*vec2(91.,57.)))*vec2(1.,1.)))*nuit*(.25+.6*fract(g*37.))*smoothstep(.08,.30,e);
     // Trois rangées de maisons : murs crépis et colombages, pignons de tuile ou d'ardoise, cheminées, quelques clochers. Les fenêtres s'allument avec le soir.
     vec3 jour=mix(mix(vec3(.62),vec3(.60,.36,.22),soir),vec3(.050,.060,.105),nuit);
     for(int k=0;k<3;k++){float K=float(k),N=k==0?58.:k==1?43.:31.,x=a*N+K*17.3,i=floor(x),f=fract(x)-.5,s=i+K*31.,A=h1(s),B=h1(s*3.1),D=h1(s*5.7),T=step(.90,h1(s*9.1));
      float l=mix(.38+.11*A,.17,T),h=mix(.62+.62*B,1.75,T),p=mix(.52+.42*D,1.25,T),U=k==0?.040:k==1?.054:.074,E=(e+.012+.026*K)/U,m=.0016/U,w=abs(f)/l;
      float mur=smoothstep(.88+.02,.88-.02,w)*step(E,h),toit=smoothstep(m,-m,E-h-p*(1.-w))*step(h-.06,E)*step(w,1.),che=step(abs(f-l*(D>.5?.45:-.45)),.028)*step(E,h+p*.95)*step(h,E)*(1.-T);
      vec3 M=mix(vec3(.80,.70,.52),B<.5?vec3(.74,.56,.40):vec3(.70,.72,.66),step(.55,A)),V=vec3(f/l,E/h,0.);float bois=max(step(abs(abs(V.x)-.84),.045),max(step(abs(V.x),.035),step(abs(V.y-.52),.050)));bois=max(bois,step(abs(abs(V.x)-.42-.42*(V.y-.52)/.48),.040)*step(.52,V.y));M=mix(M,vec3(.20,.13,.09),bois*.85*(1.-T));
      vec2 F=vec2(abs(abs(V.x)-.42)/.13,abs(fract(V.y*2.+.02)-.52)/.20);float fen=step(max(F.x,F.y),1.)*step(.12,V.y),al=step(.52,h1(s*7.3+floor(V.y*2.)*3.+sign(V.x)));M=mix(M,vec3(.10,.12,.15),fen);
      vec3 C=mix(M,(D<.6?vec3(.52,.24,.15):vec3(.27,.31,.38))*(.82+.36*step(.5,fract(E*9.)))*(.8+.4*h1(s*2.3)),toit*(1.-mur*step(E,h-.06)));C=mix(C,vec3(.42,.26,.20),che*(1.-toit));
      C=mix(C*jour,mix(bas,haut,.35),.50-.17*K)+vec3(1.,.47,.10)*fen*mur*al*max(soir*.42,nuit*.80)*(.45+.2*K);c=mix(c,C,max(max(mur,toit),che)*step(-.30,E));}
     // Une haie ferme le pré, devant les maisons.
     float y9=a*170.,b9=abs(sin(y9))*.55+abs(sin(y9*2.37+1.))*.45,H9=-.046+.016*b9+.010*texture2D(uVoile,vec2(a*21.,.4)).r;c=mix(c,mix(mix(vec3(.050,.085,.032),vec3(.062,.058,.028),soir),vec3(.008,.014,.018),nuit)*(.65+1.1*smoothstep(H9-.030,H9,e))*(.7+.6*texture2D(uVoile,vec2(a*60.,e*9.)).g),smoothstep(H9+.0016,H9-.0016,e));gl_FragColor=vec4(linearToOutputTexel(vec4(c*.86,1.)).rgb,1.);}`}));m.position.set(r.x,1.2,r.z);m.renderOrder=3;m.frustumCulled=false;m.userData.scenery=true;m.userData.sand=true;town.add(m)
  const g=new T.Mesh(new T.PlaneGeometry(52,52).rotateX(-PI/2),new T.ShaderMaterial({fog:false,uniforms:{uVoile:ciel.commun.uVoile,uHeure:H.heure,uCote:{value:new T.Vector2(r.w/2+2.23,r.d/2+2.23)}},vertexShader:'varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 p;uniform sampler2D uVoile;uniform vec2 uHeure,uCote;void main(){float n=texture2D(uVoile,p*.045).r,m=texture2D(uVoile,p*.42+.3).g,b=texture2D(uVoile,p*vec2(2.1,1.3)).r;vec3 c=mix(vec3(.060,.118,.030),vec3(.150,.205,.058),n)*(.70+.40*m+.34*b);
    vec2 g=p/.58,i=floor(g),f=fract(g)-.5;float h=fract(sin(dot(i,vec2(127.1,311.7)))*43758.5),k=length(f-(vec2(h,fract(h*57.))-.5)*.62),t=step(.70,fract(h*13.+n));c=mix(c,h<.55?vec3(.74,.73,.66):h<.80?vec3(.78,.56,.10):vec3(.44,.30,.66),t*smoothstep(.075,.055,k));c=mix(c,vec3(.62,.44,.08),t*step(h,.55)*smoothstep(.030,.020,k));
    vec2 q=vec2(p.x+.10*sin(p.y*1.7),fract(p.y/.92)-.5);float e=length(q*vec2(1.5,1.85)+.05*(b-.5));c=mix(c,vec3(.34,.31,.25)*(.75+.5*m),smoothstep(.70,.63,e)*step(p.y,-uCote.y+.30));
    vec2 d=max(abs(p)-uCote,0.);c*=.62+.38*smoothstep(0.,1.6,length(d));c*=mix(mix(vec3(1.),vec3(1.02,.70,.46),uHeure.x),vec3(.085,.115,.20),uHeure.y);c=mix(c,vec3(.10,.125,.060)*mix(1.,.12,uHeure.y),smoothstep(15.,25.,length(p))*.55);gl_FragColor=vec4(linearToOutputTexel(vec4(c,1.)).rgb,1.);}`}));g.position.set(r.x,-.36,r.z);g.renderOrder=2;g.userData.scenery=true;g.userData.sand=true;town.add(g)}
 H.plafond=r=>{const W=r.w/2,D=r.d/2,y=haut11,g=group(town,r.x,0,r.z),M=metier();dessous9(M,[[-W-.2,y,-D-.2],[W+.2,y,-D-.2],[W+.2,y,D+.2],[-W-.2,y,D+.2]],g9.ciel,0x24386e);for(let i=0;i<=9;i++)M.box(mix(-W+.1,W-.1,i/9),y-.10,0,.13,.17,2*D,0x5a3a26,g9.bois,{skip:'t'});M.box(0,y-.28,0,2*W,.24,.26,0x4a2e1e,g9.bois);pose(M,g,{cast:false});g.children[0].userData.sand=true;g.userData={plan:[0,-1,0,-(y-.05)],q:r.k};(r.hauts??=[]).push(g)
  const P=metier(),z=.10,yp=4.36;craft.pose(P,'poutre',r.x,0,r.z,0,()=>{bloc(P,0,yp,z,2*W,.21,.19,0x5a3626,g9.bois);for(const s of [-1,1]){P.strand(courbe29([[s*(W-.30),yp-.62,z],[s*(W-.34),yp-.48,z],[s*(W-.48),yp-.26,z],[s*(W-.74),yp-.10,z]],3),u=>.075-.020*u,0x5a3626,g9.bois,8);P.ball(s*(W-.300),yp-.64,z,.085,.085,.085,0x5a3626,g9.bois,10)}for(const x of [.61,1.49]){P.lathe(x,yp-.10,z,[[.030,-.020],[.052,-.008],[.052,.0]],fer,g9.metal,10);ring3(P,x,yp-.150,z,.030,.008,fer,g9.metal,10,{rx:PI/2})}});pose(P,town,{cast:false})}
 H.feu=[-3.2,2.48]
 H.batir=r=>{
  r.herbo=true;const W=r.w/2,D=r.d/2,verres=[],avecVerre=(M,parent)=>{const G=M.vitre;if(G?.n&&layered){const m=G.build(parent,{cast:false,receive:false,material:H.glace()});m.renderOrder=5}}
  const atelier=()=>{const M=metier();M.vitre=metier();return M}
  works.push(()=>{const F=new Parement();F.at(r.x,0,r.z,0,()=>F.face([[-W-.02,0,-D-.02],[W+.02,0,-D-.02],[W+.02,0,D+.02],[-W-.02,0,D+.02]],[0,1,0],0));F.build(town);const M=metier();M.at(r.x,0,r.z,0,()=>{bloc(M,0,-.172,0,2*W+.56,.33,2*D+.56,0xa99a86,g9.pierre,{skip:'u'});H.dehors(M,r)});const m=pose(M,town,{cast:false});m.userData.sand=true})
  for(const [name,nx,nz,ry,len] of [['nord',0,1,0,r.w],['sud',0,-1,PI,r.w],['ouest',-1,0,-PI/2,r.d],['est',1,0,PI/2,r.d]])works.push(()=>{
   const M=new Mason(),O=atelier(),la=[r.x+nx*W,0,r.z+nz*D,ry];M.at(...la,()=>{parois(M,r,len,name==='sud');paroisHautes(M,r,len)});O.at(...la,()=>H.murs[name](O,len,r));const m=M.build(town,{cast:false});m.userData.face=[nx,nz];r.walls.push(m);pose(O,m,{cast:false});avecVerre(O,m);if(name==='sud')battantDeSalle(r,m,r)})
  works.push(()=>{const M=atelier();M.at(r.x,0,r.z,0,()=>H.meubler(M,r));pose(M,town);avecVerre(M,town)})
  H.pendre(r)
  works.push(()=>{if(R.software)return;const [x,z]=H.feu,F=new Parement(),M=new Mason();F.at(r.x+x,.175,r.z+z,0,()=>M.at(r.x+x,.175,r.z+z,0,()=>lit9(F,M,.46)));F.build(town);M.build(town,{cast:false});flammes9(town,r.x+x,.20,r.z+z,.42,2.3);H.plafond(r);H.lointain(r);rayons9(r);H.lueur(r,0,2.34,1.40,2.04);H.souffle(r,[[x+1.02,1.05,z+.12,7,0,.8],[x,2.05,z+.19,4,0,.7],[-3.96,.50,1.48,9,0,1],[x+1.213,.49,z-.41,3,0,.35],[x+1.208,.525,z-.408,1,1,.085]],{n:110,boite:[2.2,1.5,-.6,2.1,1.2,1.3]})})
 }
 H.pendre=r=>works.push(()=>{const g=group(town,r.x+1.05,4.21,r.z+.10),M=metier();M.at(0,-1.02,0,0,()=>{for(const p of H.crocodile(M))chaine(M,p,[p[0]*.97,1.0,0]);M.at(-.455,-.50,-.36,.35,()=>{avis(M,0,0,0,-.006,.17,.10);M.box(0,0,0,.176,.106,.006,0xe8d6ae,g9.mat,{skip:'f'});M.strand([[0,.05,0],[-.01,.12,.02]],()=>.003,0xc9a56b,g9.etoffe,3)},{rz:.10})});pose(M,g);H.croco=g})
 const frange=(M,X,Z,w,d,c)=>{M.color(c);const n=Math.round(d/.052);for(const s of [-1,1])for(let i=0;i<n;i++){const z=Z-d/2+d*(i+.5)/n,e=.006*sin(i*7);facette9(M,[[X+s*w/2,.010,z-.017],[X+s*w/2,.010,z+.017],[X+s*(w/2+.075),.004,z+.014+e],[X+s*(w/2+.075),.004,z-.014+e]],[0,1,0],[[0,0],[0,.03],[.07,.03],[.07,0]],g9.etoffe)}}
 H.meubler=(M,r)=>{const [x,z]=H.feu,P=(n,x,z,ry,f)=>craft.pose(M,n,x,0,z,ry,()=>f(M)),O=(n,f)=>craft.pose(M,n,0,0,0,0,f)
  P('four et alambic',x,z+.22,0,M=>{H.fourneau(M);H.alambic(M)});P('comptoir',1.2,1.30,0,H.comptoir);O('estrade',()=>craft.estrade(M,1.2,2.35,3.86,1.36,.235,6,0x8a6240,dice(77)));{const y=1.080;O('balance',()=>H.balance(M,.05,y,1.28,1.22,.12,.09));O('mortier',()=>H.mortier(M,.62,y,1.18,1.05));O('grimoire',()=>H.grimoire(M,1.35,y,1.24));for(let i=0;i<4;i++)O('bocal '+i,()=>H.bocal(M,1.98+i*.245,y,1.30,1,i));O('rainette',()=>H.rainette(M,-.52,y,1.24,.92));O('chandelier',()=>H.chandelier(M,3.00,y,1.42));O('sonnette',()=>H.sonnette(M,.98,y,1.06))}
  P('établi',4.23,-2.42,PI/2,H.etabli);P('serre',4.27,0,PI/2,H.serre);P('banc',-4.36,-2.32,-PI/2,H.banc);P('guéridon',-3.45,-2.22,.4,H.gueridon);P('chaudron',-3.96,1.48,PI/2,H.chaudron);for(const q of [-1,1])O('laurier '+q,()=>H.laurier(M,q*1.35,-3.52))
  O('tapis à la sauge',()=>{const w=2.90,d=1.93,X=.75,Z=-1.52;M.box(X,.007,Z,w,.014,d,0x5a1a22,g9.etoffe,{skip:'u'});image(M,'tapis',[[X-w/2,.0150,Z-d/2],[X+w/2,.0150,Z-d/2],[X+w/2,.0150,Z+d/2],[X-w/2,.0150,Z+d/2]],[0,1,0],3);frange(M,X,Z,w,d,0xe8d8b0)})
  P('tapis de laine',-3.52,-2.27,PI/2,M=>{const w=1.90,d=1.30,T9=[[0,0x7a2a30,0],[.05,0xe0b45a,0],[.065,0x7a2a30,0],[.20,0xe0b45a,0],[.215,0x2f5a4c,0]];M.box(0,.007,0,w,.014,d,0x7a2a30,g9.etoffe,{skip:'u'});T9.forEach(([e,c],i)=>bande19(M,-w/2+e,w/2-e,-d/2+e,d/2-e,.0148+i*.0012,c,0));for(const s of [-1,1])bande19(M,-w/2+.08,w/2-.08,s*(d/2-.132)-.050,s*(d/2-.132)+.050,.0215,0xe0b45a,orn9.feuilles);for(let i=0;i<5;i++)for(let j=0;j<3;j++)losange29(M,(i-2)*.30,(j-1)*.26,.055,.075,.0222,(i+j)%2?0xe0b45a:0xc9707c);frange(M,0,0,w,d,0xe8d8b0)})
 }
 H.ballon=(M,x,y,z,s,c)=>H.profil(M,x,y,z,[[.045,0],[.095,.012],[.124,.070],[.118,.130],[.080,.182],[.036,.212],[.027,.245],[.027,.290],[.036,.300]].map(p=>p.map(q=>q*s)),c,H.fiole,14)
}
//@@ gourmandise.js
'use strict'
const foods={
 miche:{name:'Miche de campagne',price:3,at:'pain',pep:1.08,last:50,word:'La croûte chante.',make:M=>craft.loaf(M,0,-.08,0,.3,1.05)},
 bretzel:{name:'Bretzel au sel',price:3,at:'pain',pep:1.08,last:45,word:'Noué trois fois, avalé en trois.',make:M=>craft.pretzel(M,0,0,0,1.25,{ry:.2})},
 brioche:{name:'Brioche à tête',price:4,at:'pain',pep:1.1,last:50,word:'Encore tiède au milieu.',make:M=>craft.brioche(M,0,-.09,0,1.35)},
 tourte:{name:'Tourte aux poireaux',price:6,at:'pain',pep:1.12,last:70,word:'De quoi faire le tour des remparts.',make:M=>craft.pie(M,0,-.04,0,.15,0xd9a45a,0xe9c27a,true)},
 tarte:{name:'Tarte aux pommes',price:5,at:'pain',pep:1.1,last:60,word:'Les pommes viennent de chez Colas.',make:M=>craft.pie(M,0,-.03,0,.15,0xc98a48,0xe9b04a,false)},
 epices:{name:'Pain d\u2019épices',price:4,at:'pain',pep:1.1,last:55,word:'Le miel d\u2019abord, le poivre après.',make:M=>{M.box(0,0,0,.24,.09,.15,0x8a4a26,12,{soft:.5});for(let i=0;i<3;i++)M.sheet([[-.07+i*.07,.05,-.03],[-.045+i*.07,.05,0],[-.07+i*.07,.05,.03],[-.095+i*.07,.05,0]],0xfff0d2,0)}},
 tisane:{name:'Tisane de tilleul',price:3,at:'simples',pep:1.08,last:60,drink:0xd9b84a,word:'Le calme, avec un peu de fumée dessus.',make:M=>craft.cup(M,0xf6ead0,0xd9b84a)},
 sureau:{name:'Sirop de sureau',price:4,at:'simples',pep:1.1,last:60,drink:0x7a2a6a,word:'Violet jusqu\u2019aux gantelets.',make:M=>craft.cup(M,0x9fd0c0,0x7a2a6a)},
 coing:{name:'Pâte de coing',price:4,at:'simples',pep:1.1,last:55,word:'Un cube de soleil.',make:M=>{for(const [x,y,z,t] of [[-.05,-.02,0,.2],[.06,-.02,.03,.9],[.0,.07,0,.5]])M.box(x,y,z,.09,.09,.09,0xe8862c,12,{ry:t,soft:.6})}},
 dragees:{name:'Dragées à l\u2019anis',price:3,at:'simples',pep:1.08,last:45,word:'Croque lentement : elles se vengent.',make:M=>{for(let i=0;i<9;i++)M.ball(.055*sin(i*2.4)*(1-i*.05),-.02+.018*(i>>2),.055*cos(i*2.4)*(1-i*.05),.032,.024,.024,[0xf6d0dc,0xf8f4ea,0xc4dcee][i%3],0,7,{ry:i})}},
 reglisse:{name:'Bâton de réglisse',price:2,at:'simples',pep:1.08,last:40,word:'Parfait pour réfléchir.',make:M=>{for(let i=0;i<3;i++)M.cyl(-.03+i*.03,.02,0,.014,.014,.3,0x3a2420,3,6,{rz:.12*(i-1)});M.lathe(0,0,0,[[.05,-.02],[.056,0],[.05,.02]],0xc52323,9,8)}},
 nougat:{name:'Nougat aux amandes',price:5,at:'simples',pep:1.12,last:65,word:'Il tient au corps, et aux dents.',make:M=>{M.box(0,0,0,.2,.08,.12,0xf6ecd4,12,{soft:.5});for(let i=0;i<8;i++)M.ball(-.08+i*.023,.03*(i%2?1:-.4),i%2?-.061:.061,.016,.012,.01,0xa9682c,0,5)}},
 pomme:{name:'Pomme rouge',price:1,at:'colas',pep:1.06,last:35,word:'Bien plus douce que le rival.',make:M=>craft.fruit(M,0,0,0,.1,0xc9342c,{n:10})},
 tomme:{name:'Part de tomme',price:3,at:'thibaud',pep:1.08,last:50,word:'Trois ans de cave, trois bouchées.',make:M=>craft.wheel(M,0,-.05,0,.17,.1,0xd99a3a,0xf6d778,{cut:tau*.8,turn:.4,holes:true})},
 sardine:{name:'Sardine grillée',price:2,at:'rozenn',pep:1.08,last:45,word:'La mer, avec un peu de braise.',make:M=>{craft.fish(M,0,0,0,.2,.32,0x6a7884,{h:.2});for(let i=0;i<3;i++)M.box(-.06+i*.06,.035,0,.012,.02,.05,0x2a2220,0)}},
 datte:{name:'Dattes au miel',price:3,at:'safiya',pep:1.1,last:50,word:'Tout le soleil d\u2019une autre mer.',make:M=>{for(let i=0;i<5;i++)M.ball(.06*sin(i*1.3),.0+.03*(i%2),.06*cos(i*1.3),.05,.03,.03,0x6a3420,0,8,{ry:i*1.3,shade:.2});M.lathe(0,-.05,0,[[.06,0],[.12,.03],[.125,.05]],0xd9b795,0,12)}}}
Object.assign(craft,{
 galbe(M,P,paliers,c,layer=0,{dessous=false,dessus=true,bombe=0,glow=0,fade=1}={}){
  const n=P.length;let A=0;for(let i=0;i<n;i++){const p=P[i],q=P[(i+1)%n];A+=p[0]*q[1]-q[0]*p[1]}if(A<0)P=P.slice().reverse()
  const N=P.map((p,i)=>{const a=P[(i+n-1)%n],b=P[(i+1)%n],x=b[1]-a[1],z=a[0]-b[0],l=hypot(x,z)||1;return [x/l,z/l]}),J=paliers.length,tour=[0];for(let i=0;i<n;i++){const p=P[i],q=P[(i+1)%n];tour.push(tour[i]+hypot(q[0]-p[0],q[1]-p[1]))}
  const X=max(...P.map(p=>p[0]))-min(...P.map(p=>p[0])),Z=max(...P.map(p=>p[1]))-min(...P.map(p=>p[1])),debout=paliers[J-1][1]-paliers[0][1]>max(X,Z),bois=layer===3||layer===11;M.color(c);const du=bois?M.depart(.618034):0,dv=bois?M.depart(.414214):0,first=M.n;M.demi=0
  for(let j=0;j<J;j++){const [r,y]=paliers[j],a=paliers[max(0,j-1)],b=paliers[min(J-1,j+1)],dr=b[0]-a[0],dy=b[1]-a[1];for(let i=0;i<=n;i++){const k=i%n;M.vert(P[k][0]-N[k][0]*r,y,P[k][1]-N[k][1]*r,N[k][0]*dy,dr,N[k][1]*dy,(debout?y:tour[i])+du,(debout?tour[i]:y)+dv,layer,0,glow,j?1:fade)}}
  for(let j=0;j<J-1;j++)for(let i=0;i<n;i++){const a=first+j*(n+1)+i,b=a+n+1;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}
  let cx=0,cz=0;for(const p of P){cx+=p[0]/n;cz+=p[1]/n}
  for(const h of [dessous&&-1,dessus&&1]){if(!h)continue;const [r,y]=paliers[h>0?J-1:0],pose=(x,z,e)=>M.vert(x,y+e*h,z,0,h,0,(Z>X?z:x)+du,(Z>X?x:z)+dv,bois&&debout?13:layer,0,glow),m=pose(cx,cz,bombe);for(let i=0;i<=n;i++){const k=i%n;pose(P[k][0]-N[k][0]*r,P[k][1]-N[k][1]*r,0)}for(let i=0;i<n;i++)h>0?M.tri(m,m+i+2,m+i+1):M.tri(m,m+i+1,m+i+2)}
  return M
 },
 coins(w,d,r,k=3){const L=[];r=min(r,w/2,d/2);for(const [u,v,a] of [[1,-1,0],[1,1,1],[-1,1,2],[-1,-1,3]])for(let i=0;i<=k;i++){const h=PI/2*(a+i/k);L.push([u*(w/2-r)+sin(h)*r,v*(d/2-r)-cos(h)*r])}return L},
 planche(M,x,y,z,w,h,d,c,layer=3,{r=.03,b=.014,k=r>.04?2:1,...o}={}){return M.at(x,y,z,o.ry||0,()=>craft.galbe(M,craft.coins(w,d,r,k),[[b,-h/2],[0,-h/2+b],[0,h/2-b],[b,h/2]],c,layer,{dessous:!!o.dessous,fade:o.fade??1,glow:o.glow||0}),{rx:o.rx||0,rz:o.rz||0})},
 estrade(M,x,z,w,d,h,n,c,g){craft.decking(M,x,h,z,w,d,n,c,g);const b=mixColor(c,0x3a2414,.38),H=h-.026;M.box(x,H/2,z-d/2+.045,w-.05,H,.05,b,3);for(const s of [-1,1])M.box(x+s*(w/2-.05),H/2,z+.02,.05,H,d-.10,b,3)},
 nappe(M,f,nu,nv,c,layer=9,{mu=1,mv=1,endroit=true,envers=.55,glow=0}={}){
  const e=.006,G=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,p=f(u,v),a=f(min(1,u+e),v),b=f(max(0,u-e),v),g=f(u,min(1,v+e)),h=f(u,max(0,v-e)),U=[a[0]-b[0],a[1]-b[1],a[2]-b[2]],V=[g[0]-h[0],g[1]-h[1],g[2]-h[2]];G.push([p,[U[1]*V[2]-U[2]*V[1],U[2]*V[0]-U[0]*V[2],U[0]*V[1]-U[1]*V[0]],u*mu,v*mv])}
  for(const s of [endroit&&1,envers&&-1]){if(!s)continue;M.color(c);M.demi=0;const q=M.n;for(const [p,n,u,v] of G)M.vert(p[0],p[1],p[2],n[0]*s,n[1]*s,n[2]*s,u,v,layer,0,glow,s>0?1:envers);for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=q+j*(nu+1)+i,b=a+nu+1;if(s>0){M.tri(a,a+1,b);M.tri(a+1,b+1,b)}else{M.tri(a,b,a+1);M.tri(a+1,b,b+1)}}}
  return M
 },
 buche(M,x,y,z,l,r,ry=0,c=0x7a5238){return M.at(x,y,z,ry,()=>M.at(0,0,0,0,()=>{M.lathe(0,0,0,[[r*.86,-l/2+.004],[r*.97,-l/2],[r*1.03,-l/2+.018],[r,-l/6],[r*.98,l/6],[r*1.03,l/2-.018],[r*.97,l/2],[r*.86,l/2-.004]],c,3,12);for(const s of [-1,1])M.disc(0,s*(l/2-.004),0,r*.88,0xe2b67c,3,12,s)},{rz:PI/2}))},
 chataigne(M,x,y,z,s,{ry=0,rx=0,rz=0,n=9,fente=true,talon=true,c=0x7a3a1c}={}){return M.at(x,y,z,ry,()=>{const Q=n>14?[[0,-.60],[.52,-.58],[.80,-.47],[.93,-.30],[1,0],[.95,.30],[.76,.60],[.48,.82],[.20,.95],[.07,1.08],[0,1.12]]:[[0,-.60],[.68,-.55],[.95,-.27],[1,.08],[.86,.46],[.55,.78],[.18,.98],[0,1.14]],k=n>14?3:1
   if(talon)M.lathe(0,0,0,Q.slice(0,k+1),0xe0b981,0,n,{sz:.86});M.lathe(0,0,0,Q.slice(k),c,0,n,{sz:.86})
   if(fente)for(const t of [-.70,.70]){const L=[];for(let i=0;i<=3;i++){const v=(i/3-.5)*1.10,h=.50+v*cos(t)*.62,r=h<.30?.96:mix(.96,.44,(h-.30)/.55);L.push([sin(v*sin(t))*r,h,-cos(v*sin(t))*r*.86])}M.strand(L,u=>.010+.048*sin(PI*u),0xffe6a8,0,6,{flat:2.5})}},{rx,rz,s})},
 cornet(M,x,y,z,s,c=0xf6ead0,c2=0xb5342f,o={}){return M.at(x,y,z,o.ry||0,()=>{M.lathe(0,0,0,[[.006,0],[.030,.075]],c2,0,12);M.lathe(0,0,0,[[.030,.075],[.066,.165]],c,0,12);M.lathe(0,0,0,[[.066,.165],[.082,.205],[.088,.210],[.080,.212],[.070,.190]],c2,0,12);for(let i=0;i<4;i++)craft.chataigne(M,i<3?.036*sin(i*2.1+.5):0,i<3?.205:.245,i<3?.036*cos(i*2.1+.5):0,.038,{ry:i*1.7,rx:i<3?.25:0,n:7,talon:false,fente:i===3})},{s,rx:o.rx||0,rz:o.rz||0})},
 sapinette(M,L,{r=.055,pas=.046,baies=5,c=0x2c6a40,graine=7,cotes=7,rond=6}={}){const g=dice(graine),K=L.length-1;M.strand(L,()=>r*.86,mixColor(c,0x10281c,.35),0,cotes)
  let long=0;for(let i=0;i<K;i++)long+=hypot(L[i+1][0]-L[i][0],L[i+1][1]-L[i][1],L[i+1][2]-L[i][2]);const n=Math.round(long/pas)
  for(let i=0;i<n;i++){const t=(i+.5)/n*K,k=min(K-1,t|0),f=t-k,p=[0,1,2].map(q=>mix(L[k][q],L[k+1][q],f)),dx=L[k+1][0]-L[k][0],dy=L[k+1][1]-L[k][1],cap=atan2(dy,dx),q=i%3
   for(const s of q===1?[-1,1]:[q?1:-1]){const l=r*g(1.7,2.4),w=l*.25,a=cap+s*g(.75,1.15),d=-g(.35,.8);M.at(p[0],p[1]+s*r*.35,p[2]-r*.55,0,()=>{const x=cos(a)*l,y=sin(a)*l,u=-sin(a)*w,v=cos(a)*w,m=mixColor(c,q?0x5a9a5a:0x1f5236,g(.1,.5));M.sheet([[0,0,0],[x*.5+u,y*.5+v,d*l*.42],[x,y,d*l*.30],[x*.5,y*.5,d*l*.70]],m,0,{single:true});M.sheet([[0,0,0],[x*.5,y*.5,d*l*.70],[x,y,d*l*.30],[x*.5-u,y*.5-v,d*l*.42]],mixColor(m,0x10281c,.22),0,{single:true})})}}
  for(let i=0;i<baies;i++){const t=(i+.5)/baies*K,k=min(K-1,t|0),f=t-k,p=[0,1,2].map(q=>mix(L[k][q],L[k+1][q],f));for(let j=0;j<3;j++)M.ball(p[0]+.026*sin(j*2.1),p[1]+.024*cos(j*2.1),p[2]-r*1.15,.022,.022,.022,0xd8322f,0,rond)}return M},
 noeud(M,x,y,z,s,c=0xd8322f,n=8){return M.at(x,y,z,0,()=>{for(const f of [-1,1]){M.ball(f*.062,.012,0,.058,.038,.026,c,9,n,{rz:f*.32});if(n>6)M.ball(f*.068,.012,-.014,.028,.017,.018,mixColor(c,0x3a0a0c,.4),9,5,{rz:f*.32});M.sheet([[f*.006,-.004,-.008],[f*.030,-.135,-.020],[f*.052,-.115,-.022],[f*.078,-.128,-.018],[f*.030,.004,-.006]],c,9)}M.ball(0,.008,-.014,.022,.026,.022,mixColor(c,0xffffff,.14),9,6)},{s})},
 pie(M,x,y,z,r,crust,fill,lid){M.lathe(x,y,z,[[r*.72,0],[r,r*.34],[r*1.06,r*.42],[r*.95,r*.44],[r*.9,r*.34]],crust,12,14);if(lid){M.lathe(x,y+r*.34,z,[[r*.96,0],[r*.6,r*.2],[0,r*.26]],fill,12,14);for(let i=0;i<4;i++)M.box(x+sin(i*PI/2+.4)*r*.42,y+r*.53,z+cos(i*PI/2+.4)*r*.42,r*.06,r*.05,r*.34,0x7a4a26,0,{ry:i*PI/2+.4})}else{M.disc(x,y+r*.36,z,r*.92,fill,12,14);for(let k=0;k<2;k++)for(let i=0;i<9-k*4;i++){const a=i*tau/(9-k*4)+k,q=r*(.66-k*.38);M.ball(x+sin(a)*q,y+r*.38,z+cos(a)*q,r*.2,r*.05,r*.11,i%2?0xf2cf7a:0xe0a040,0,6,{ry:a})}}},
 cup(M,c,liquid){M.lathe(0,-.09,0,[[.05,0],[.065,.01],[.085,.09],[.09,.15],[.078,.15],[.072,.12]],c,0,14);M.disc(0,.035,0,.074,liquid,0,12);const p=[];for(let i=0;i<=6;i++){const a=PI*i/6;p.push([.085+.045*sin(a),.03-.05*(1-cos(a)),0])}M.strand(p,()=>.011,c,0,5)},
 herbs(M,x,y,z,s,c,c2,{ble=false,fil=.3}={}){const n=ble?10:8,epi=[.45,.92,.78,1.05,.84,1.05,.80,.92,.55,.10],feuille=[.006,.021,.029,.019,.002];M.at(x,y,z,x*7+z*3,()=>{
  M.cyl(0,fil/2,0,.007,.007,fil,hemp,9,4);for(let i=0;i<5;i++){const a=i*1.257+.4;M.cyl(.026*sin(a),.052,.026*cos(a),.007,.005,.11,mixColor(c,0xf2dca0,.3),8,4,{rx:.42*cos(a),rz:-.42*sin(a)})}M.lathe(0,0,0,[[.022,-.024],[.036,-.013],[.039,0],[.036,.013],[.022,.024]],hemp,9,9)
  for(let i=0;i<n;i++){const a=i*2.4,q=.34+.66*sqrt((i+.5)/n),X=sin(a)*q,Z=cos(a)*q,v=((i*7)%5)/4-.5,t9=mixColor(c,0x4a3416,.07*((i*3)%4))
   if(ble){const y0=-.17-.05*v,L=(u,k)=>[X*k*u,y0*u,Z*k*u];M.strand([[X*.02,-.004,Z*.02],L(.5,.066),[X*.066,y0,Z*.066]],()=>.0058,t9,8,4);M.strand(epi.map((_,k)=>{const u=k/9;return [X*(.066+.056*u),y0-(.235+.03*v)*u,Z*(.066+.056*u)]}),epi.map(r=>r*.0225),mixColor(c2,0x7a5220,.10*((i*3)%4)),8,7)}
   else{M.strand([[X*.02,-.008,Z*.02],[X*.066,-.10,Z*.066],[X*.098,-.20,Z*.098],[X*.106,-.30-.05*v,Z*.106],[X*.094,-.39-.05*v,Z*.094]],feuille,t9,6,5,{flat:.4,sway:.006});if(i<7)M.ball(X*.080,-.345-.05*v,Z*.080,.027,.034,.027,mixColor(c2,0xffffff,.05*(i%3)),0,7,{sway:.006})}}},{s})},
 lustre(M,x,y,z,R,n,H=.60){const bois=0x7a4a2c,fer=g9.metal,k=n>6?4:3,N=R>.7?32:26;M.at(x,y,z,0,()=>{
  M.lathe(0,0,0,[[R-.05,-.036],[R+.042,-.036],[R+.052,-.024],[R+.052,.024],[R+.042,.036],[R-.05,.036],[R-.05,-.036]],bois,3,N);M.lathe(0,0,0,[[R+.050,-.017],[R+.058,-.012],[R+.058,.012],[R+.050,.017]],iron,fer,N)
  for(let i=0;i<k;i++)M.box(0,0,0,2*R-.07,.048,.056,bois,3,{ry:i*PI/k});M.lathe(0,-.05,0,[[0,-.03],[.04,-.016],[.078,.02],[.082,.05],[.06,.088],[0,.10]],bois,3,14)
  for(let i=0;i<n;i++){const h=i*tau/n,X=R*sin(h),Z=R*cos(h);M.lathe(X,.034,Z,[[.018,0],[.050,.006],[.058,.020],[.048,.018],[0,.010]],iron,fer,10);candle(M,X,.044,Z)}
  for(let i=0;i<3;i++){const h=(i+.5)*tau/3;M.strand([[R*sin(h),.034,R*cos(h)],[.028*sin(h),H,.028*cos(h)]],()=>.0085,iron,fer,5)}M.lathe(0,H,0,[[.020,-.013],[.036,-.004],[.036,.004],[.020,.013]],iron,fer,10);M.cyl(0,H+1.15,0,.0105,.0105,2.3,iron,fer,6)})},
 albarello(M,x,y,z,s,band,body=0xf6efe0){M.lathe(x,y,z,[[.06*s,0],[.075*s,.02*s],[.062*s,.1*s],[.075*s,.19*s],[.055*s,.215*s],[.066*s,.24*s],[.04*s,.262*s],[.012*s,.27*s],[.018*s,.295*s],[0,.305*s]],body,0,9);M.lathe(x,y,z,[[.0655*s,.075*s],[.0635*s,.1*s],[.0655*s,.128*s]],band,0,9)},
 flask(M,x,y,z,s,c,glow=-.18){M.lathe(x,y,z,[[.05*s,0],[.085*s,.03*s],[.08*s,.1*s],[.03*s,.15*s],[.026*s,.21*s],[.036*s,.22*s]],c,0,9,{glow});M.cyl(x,y+.235*s,z,.026*s,.022*s,.04*s,0xb98a58,3,6)}
})
const openings=typeof portes!=='undefined'
const gerbe31=(M,x,y,q=1)=>{M.cyl(x,3.33,-.245,.016,.020,.11,oak,3,7,{rx:PI/2});M.lathe(x,3.33,-.30,[[0,-.012],[.024,-.006],[.024,.006],[0,.012]],oak,3,8,{rx:PI/2});craft.herbs(M,x,y,-.285,q,0xc29a48,0xe2b658,{ble:true,fil:(3.335-y)/q})}
const pain31={
 fente(M,L,r,c=0xf6deb0){M.strand(L,u=>r*(.10+.90*sin(PI*u)),c,12,6,{flat:1.9})},
 miche(M,x,y,z,s,c,k=0){M.at(x,y,z,k*1.7,()=>{M.lathe(0,0,0,[[.105,0],[.148,.018],[.172,.062],[.160,.108],[.120,.142],[.060,.160],[0,.165]],c,12,16);for(const a of [0,PI/2])M.at(0,0,0,a+.4,()=>pain31.fente(M,[[-.115,.142,0],[-.06,.163,0],[0,.170,0],[.06,.163,0],[.115,.142,0]],.017));for(const a of [0,1.57,3.14,4.71])M.ball(.075*sin(a+1.2),.150,.075*cos(a+1.2),.034,.008,.034,0xfff4e2,0,8,{rx:.35*cos(a+1.2),rz:-.35*sin(a+1.2)})},{s})},
 batard(M,x,y,z,s,c){M.at(x,y,z,0,()=>{M.ball(0,.0,0,.190,.066,.080,c,12,14,{shade:.35});for(let i=0;i<3;i++){const u=(i-1)*.100;pain31.fente(M,[[u-.040,.052-.10*u*u*4,-.034],[u-.012,.066-abs(u)*.09,-.010],[u+.016,.066-abs(u)*.09,.014],[u+.044,.052-.10*u*u*4,.036]],.012)}},{s})},
 baguette(M,x,y,z,l,c){const n=8;M.strand([...Array(n+1)].map((_,i)=>[x,y+l*(i/n-.5),z]),u=>.050*sqrt(max(.02,1-(2*u-1)**6)),c,12,10);for(let i=0;i<4;i++){const v=y+l*(-.33+i*.22);pain31.fente(M,[[x-.022,v-.045,z-.043],[x-.006,v-.012,z-.051],[x+.010,v+.020,z-.050],[x+.024,v+.050,z-.041]],.012)}},
 couronne(M,x,y,z,s,c){M.at(x,y+.150*s,z,0,()=>{const L=[...Array(25)].map((_,i)=>[.105*sin(i*tau/24),.105*cos(i*tau/24),0]);M.strand(L,u=>.046+.006*abs(sin(u*PI*8)),c,12,10);for(let i=0;i<8;i++){const a=i*tau/8+.2;M.at(.105*sin(a),.105*cos(a),-.043,0,()=>pain31.fente(M,[[-.026,-.012,.008],[0,0,-.002],[.026,.012,.008]],.011),{rz:-a+.6})}},{s,rx:.10})},
 tresse(M,x,y,z,s,c){M.at(x,y,z,0,()=>{for(let k=0;k<3;k++){const L=[...Array(17)].map((_,i)=>{const u=i/16,q=u*PI*3+k*tau/3,w=sin(PI*(.10+.80*u));return [(u-.5)*.40,.022*sin(2*q)*w,.050*sin(q)*w]});M.strand(L,u=>.040*sin(PI*(.10+.80*u)),mixColor(c,0x8a4a1c,.12*k),12,8)}for(let i=0;i<9;i++)M.ball(-.14+i*.035,.050-.02*((i-4)/4)**2,.028*sin(i*2.1),.008,.005,.008,0xfff4e2,0,5)},{s})},
 brioche(M,x,y,z,s,c=0xdb8f3e){M.at(x,y,z,0,()=>{const n=16,R=[[.052,0],[.092,.066],[.098,.082]];M.color(mixColor(c,0x8a4a1c,.18));M.demi=0;const q=M.n;R.forEach(([r,h],j)=>{for(let i=0;i<=n;i++){const a=tau*i/n,k=r*(1+.055*cos(a*8)*(j?1:.6));M.vert(k*sin(a),h,-k*cos(a),sin(a),.25,-cos(a),i*.1,h,12)}});for(let j=0;j<2;j++)for(let i=0;i<n;i++){const a=q+j*(n+1)+i,b=a+n+1;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}M.lathe(0,.078,0,[[.098,0],[.090,.026],[.058,.046],[.030,.050]],c,12,16);M.ball(0,.138,0,.043,.040,.043,mixColor(c,0xffd890,.18),12,12)},{s})}
}
function farine31(M){const jute=0xeadfc6,sac=(x,z,s,ry,plein)=>M.at(x,0,z,ry,()=>{M.lathe(0,0,0,[[.20,0],[.268,.035],[.298,.15],[.288,.30],[.255,.42],[.272,.445],[.296,.475],[.288,.510],[.250,.515],[.225,.480]],jute,9,18,{sx:1.06});M.ball(0,plein,0,.232,.085,.225,0xfffaf0,0,16,{cap:PI*.5});for(const k of [-1,1])M.at(0,0,0,k*.0,()=>{})},{s})
 sac(-4.32,1.22,1.05,.4,.455);sac(-3.72,.98,.92,1.1,.440);M.at(-3.66,.50,.98,.6,()=>{M.lathe(.03,0,0,[[.050,0],[.062,.012],[.066,.075],[.056,.070]],0xb98450,3,14,{rz:-.5});M.strand([[.07,.05,0],[.17,.13,.01],[.25,.18,.01]],()=>.016,0xb98450,3,8)})
 M.at(-4.36,0,.55,.9,()=>{M.lathe(0,0,0,[[.20,0],[.265,.035],[.290,.15],[.272,.32],[.180,.45],[.085,.505],[.080,.535],[.125,.610],[.140,.660],[.110,.665]],mixColor(jute,0xb9a07a,.18),9,18);M.lathe(0,.520,0,[[.088,-.022],[.104,0],[.088,.022]],0xb5342f,9,14);M.disc(0,.655,0,.112,0xd9c9a6,9,14)})
 M.at(-3.30,.284,.62,.5,()=>{M.lathe(0,0,0,[[.262,-.055],[.274,-.050],[.274,.050],[.262,.055],[.250,.050],[.250,-.050],[.262,-.055]],0xc48f52,3,26);M.disc(0,-.012,0,.250,0xe9dfc8,9,24);M.disc(0,-.014,0,.250,0xcfc4aa,9,24,-1)},{rx:PI/2-.20})
}
function four31(M,g){
 const brique=0xb5684a,pierre=0xcdb491,claire=0xe6cda2,sombre=0xc9a274,rx=.50,ry=.47,cy=1.23,sole=1.036,F9=.10,fond=.98
 const arc=(n,k=0)=>[...Array(n+1)].map((_,i)=>{const a=-PI/2+PI*i/n;return [sin(a)*(rx+k),cy+cos(a)*(ry+k)]}),couchees=(P,L,c,l,o)=>M.at(0,0,F9,0,()=>craft.galbe(M,P,L,c,l,o),{rx:-PI/2})
 M.at(-2.9,0,2.40,0,()=>{
  for(const s of [-1,1])M.box(s*1.16,.46,.72,.70,.92,1.44,pierre,2,{fade:.72});craft.planche(M,0,.83,.10,1.74,.20,.34,claire,10,{r:.045,b:.030,dessous:true});M.box(0,.03,.32,1.64,.06,.66,mixColor(pierre,0x3a2a20,.35),10);M.box(0,.46,.80,1.66,.92,.30,mixColor(pierre,0x1a1210,.62),2);M.box(0,.75,.42,1.64,.04,.64,mixColor(pierre,0x1a1210,.7),0)
  const r=.094,h=r*1.732,rangs=[[8,0,0],[7,.5,1],[7,0,2],[3,.5,3]];for(const [n,q,k] of rangs)for(let i=0;i<n;i++){const X=-.80+r+.012+(i+q)*r*2.06,Y=.062+r+k*h,e=.022*((i*7+k*3)%3-1),c=[0x7a5238,0x6b462f,0x86603f,0x74492e][(i+k)%4],R9=r*(.95+.05*((i*5+k)%2));M.at(X,Y,-.02+e,0,()=>{M.lathe(0,0,0,[[R9*.90,-.02],[R9,-.006],[R9*1.02,.05],[R9*.98,.50]],c,3,11);M.disc(0,-.018,0,R9*.91,i%3?0xe2b67c:0xd6a468,3,11,-1)},{rx:PI/2,rz:0})}
  craft.planche(M,0,.978,.64,3.20,.112,1.62,claire,10,{r:.10,b:.036,k:4,dessous:true})
  const x1=1.0,y0=1.034,y1=2.10,V9=(x,y,k=1)=>M.vert(x,y,F9,0,0,-1,x,y,7,0,0,k),rect=(a,b,c,d)=>{if(b-a>.002&&d-c>.002)M.quad(V9(b,c),V9(a,c),V9(a,d),V9(b,d))};M.color(brique);M.demi=0;rect(-x1,-rx,y0,cy);rect(rx,x1,y0,cy)
  {const A=arc(20);for(let i=0;i<20;i++){const [a,b]=A[i],[c,d]=A[i+1];M.quad(V9(c,d,.8),V9(a,b,.8),V9(a,y1),V9(c,y1))}rect(-x1,-rx,cy,y1);rect(rx,x1,cy,y1)}
  M.box(0,(y0+y1)/2,F9+.30,x1*2,y1-y0,.60,brique,7,{skip:'fu'});M.lathe(0,1.03,.80,[[1.40,0],[1.38,.26],[1.28,.53],[1.08,.78],[.76,.98],[.36,1.08],[0,1.10]],brique,7,20,{sz:.47,from:PI*.25,arc:PI*1.5})
  {const A=[[-rx,sole],...arc(16),[rx,sole]],n=A.length-1,m=5;M.color(0x9a5236);M.demi=0;const q=M.n;for(let j=0;j<=m;j++){const v=j/m,z9=mix(F9,fond,v),k=1-.10*v;A.forEach(([x,y],i)=>{const w=i/n*PI;M.vert(x*k,sole+(y-sole)*k,z9,-sin(w-PI/2),-max(0,sin(w)),0,i*.10,z9,7,0,-(.10+.62*v*v),.62+.38*v)})}
   for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=q+j*(n+1)+i,b=a+n+1;M.tri(a,a+1,b);M.tri(a+1,b+1,b)}
   M.color(0x8a3a20);const c=M.vert(0,1.30,fond,0,0,-1,0,1.3,7,0,-.95),e=M.n;A.forEach(([x,y])=>M.vert(x*.9,sole+(y-sole)*.9,fond,0,0,-1,x,y,7,0,-.55));for(let i=0;i<n;i++)M.tri(c,e+i,e+i+1)
   M.color(0xb98a68);const s=M.n;for(let j=0;j<=4;j++){const v=j/4,z9=mix(-.02,fond,v);for(const x of [-rx,rx])M.vert(x,sole,z9,0,1,0,x,z9,10,0,-(.04+.55*v*v))}for(let j=0;j<4;j++){const a=s+j*2;M.tri(a,a+2,a+1);M.tri(a+1,a+2,a+3)}}
  for(let i=0;i<20;i++){const a=i*2.4,q=.05+.012*i,X=-.06+q*sin(a)*1.25,Z=.70+q*cos(a)*.62,b=i%4;M.ball(X,sole+.016,Z,.046,.026,.040,[0xff7a22,0xffa63a,0x6a2012,0xff5a16][b],0,7,{ry:a,glow:[-1.0,-1.35,-.30,-.9][b]})}
  for(const [x,y,z9,l,ry,e] of [[-.13,.062,.66,.46,.38,0],[.09,.062,.76,.44,-.42,0],[-.02,.142,.72,.48,1.12,.10]])M.at(x,sole+y,z9,ry,()=>M.at(0,0,0,0,()=>{M.lathe(0,0,0,[[.042,-l/2],[.053,-l/2+.012],[.055,0],[.052,l/2-.012],[.042,l/2]],0x3a2016,3,10,{glow:-.18});for(const s of [-1,1])M.disc(0,s*l/2,0,.044,0xb8401a,0,10,s,{glow:-.75})},{rz:PI/2+e}))
  M.at(.30,sole+.064,.30,.35,()=>pain31.batard(M,0,0,0,.92,0xe0a052));pain31.miche(M,-.31,sole+.002,.27,.84,0xd9964a,1)
  for(let i=0;i<9;i++){const k=i===4?.255:.185,a0=-PI/2+PI*i/9+.022,a1=-PI/2+PI*(i+1)/9-.022,I=(a,e)=>[sin(a)*(rx+e),cy+cos(a)*(ry+e)];couchees([I(a0,.004),I(a0,k*.5),I(a0,k),I((a0+a1)/2,k+.006),I(a1,k),I(a1,k*.5),I(a1,.004),I((a0+a1)/2,.002)],[[0,-.02],[0,i===4?.105:.070],[.022,i===4?.140:.100]],i===4?claire:i%2?sombre:claire,10,{bombe:.008})}
  for(const s of [-1,1])couchees([[s*(rx+.004),sole-.002],[s*(rx+.195),sole-.002],[s*(rx+.195),cy-.012],[s*(rx+.004),cy-.012]],[[0,-.02],[0,.074],[.020,.104]],sombre,10,{bombe:.006})
  M.at(0,cy+ry+.13,F9-.150,0,()=>{M.strand([[0,-.085,0],[0,.02,0]],()=>.008,0xb98238,0,5);for(let k=0;k<4;k++)for(const s of k<3?[-1,1]:[0])M.ball(s*.024,-.030+k*.032,0,.014,.024,.012,0xf0b43c,0,7,{rz:-s*.5})})
  craft.planche(M,0,2.155,.36,2.20,.115,.80,claire,10,{r:.07,b:.034,k:4,dessous:true});M.lathe(0,2.21,.62,[[.52,0],[.50,.09],[.43,.15],[.385,.55],[.36,1.32]],pierre,2,16)
  for(const [x,k] of [[1.02,0],[1.24,1]]){M.strand([[x,.80,.0],[x,.80,-.050],[x,.835,-.058]],()=>.012,iron,0,6);M.lathe(x,.775,-.052,[[.026,-.006],[.036,0],[.026,.006]],iron,0,12,{rx:PI/2});M.strand([[x,.745,-.052],[x,.20,-.056]],()=>.0125,iron,0,7);if(k)M.at(x,.135,-.060,0,()=>craft.galbe(M,craft.coins(.15,.18,.05),[[0,0],[0,.012]],0x55505a,0,{dessous:true}),{rx:-PI/2});else M.strand([[x,.20,-.056],[x,.13,-.056],[x+.05,.115,-.056],[x+.07,.15,-.056]],u=>.0125*(1-u*.4),iron,0,7)}
  M.at(1.22,0,-.34,.3,()=>{M.lathe(0,0,0,[[.12,0],[.135,.012],[.170,.24],[.184,.250],[.176,.262],[.158,.250],[.128,.05]],0x6a6674,0,18);M.disc(0,.17,0,.150,0x8a827c,0,16);M.strand([...Array(9)].map((_,i)=>{const a=-PI/2+PI*i/8;return [.178*sin(a),.25+.17*cos(a)*.9,.02]}),()=>.009,iron,0,6)})
 })
 M.at(-1.04,0,3.80,0,()=>{craft.planche(M,0,2.52,0,.72,.105,.06,0x9a6a44,3,{r:.03,b:.016,dessous:true});for(const [x,l,w,c] of [[-.18,1.42,.36,0xd9ac74],[.18,1.24,.30,0xc9975e]]){M.cyl(x,2.52,-.065,.017,.017,.09,brass,0,8,{rx:PI/2});M.strand([[x,2.60,-.060],[x,2.60-l*.5,-.058],[x,2.60-l,-.052]],u=>.021+.004*sin(PI*u),c,3,9);M.ball(x,2.60,-.060,.030,.030,.026,c,3,9);M.at(x,2.60-l-.20,-.050,0,()=>craft.galbe(M,[[-.05,.22],[.05,.22],[w/2-.02,.12],[w/2,.02],[w/2,-.14],[w/2-.05,-.20],[-w/2+.05,-.20],[-w/2,-.14],[-w/2,.02],[-w/2+.02,.12]],[[.010,-.012],[0,0],[.010,.012]],c,3,{dessous:true}),{rx:-PI/2})}})
}
const bakery=salle('boulangerie',{name:'Le Pain Doré',x:-150,z:160,w:9.8,d:7.8,h:3.5,floor:0xb5895c,wall:0xf8e8c8,wood:0x9a6a44,porte:{w:1.24,h:2.4,arc:true,c:0x6d4b8a},zoom:7.6,lights:[[-2.9,1.35,1.9,14,true],[1.6,2.6,-.3,15]]},(M,r)=>{
 const g=dice(301)
 craft.pose(M,'four',0,0,0,0,()=>four31(M,g))
 craft.pose(M,'bâti comptoir',0,0,0,0,()=>{const X=2.3,Z=1.35,W=4.24,b9=0x9c6a3e,c9=0xd9aa6c;for(let i=0;i<12;i++)craft.planche(M,X+mix(-W/2+.18,W/2-.18,i/11),.50,Z-.28,.345,.96,.08,i%2?b9:mixColor(b9,0xf2c890,.20),3,{r:.032,b:.018,fade:.72});M.cyl(X,.06,Z-.35,.066,.066,W-.06,mixColor(b9,0x2a1810,.25),3,10,{rz:PI/2});M.box(X,.50,Z+.05,W-.04,.98,.52,b9,11,{skip:'f',fade:.7});craft.planche(M,X,1.035,Z-.03,W+.26,.10,.98,c9,3,{r:.13,b:.034,k:4,dessous:true})
  const n=13,L=W/2+.05,w=2*L/n;for(let i=0;i<n;i++){const x0=X-L+i*w;craft.nappe(M,(u,v)=>{const q=(1-(2*u-1)**2);return [x0+u*w,mix(.985,.835-.055*sqrt(max(0,q)),v),Z-.485-.022*sqrt(q)*sin(PI*min(1,v*.8+.2))-.012*v]},4,4,i%2?0x7a57a0:0xfff3dc,9,{envers:0,mu:w,mv:.2})}
  M.at(X-.05,.42,Z-.335,0,()=>{M.lathe(0,0,0,[[.25,-.012],[.275,.008],[.262,.038],[.232,.044],[.220,.030],[0,.030]],c9,3,26);M.at(0,.052,-.01,0,()=>{const tour=[[-.062,-.118],[-.020,-.040],[.028,.022],[.082,.078],[.138,.080],[.165,.020],[.140,-.055],[.080,-.108],[0,-.124],[-.080,-.108],[-.140,-.055],[-.165,.020],[-.138,.080],[-.082,.078],[-.028,.022],[.020,-.040],[.062,-.118]];M.strand(tour.map(([u,v],i)=>[u,(i===3||i===2?.012:0),-v]),u=>.021+.010*sin(PI*u),0xb8702e,12,8);for(let i=0;i<9;i++){const q=tour[4+i];M.ball(q[0],.030,-q[1],.006,.005,.006,0xfffaf0,0,5)}})},{rx:-PI/2})})
 craft.pose(M,'panier de baguettes',.72,1.085,1.34,0,()=>{M.lathe(0,0,0,[[.15,0],[.172,.014],[.205,.17],[.222,.182],[.212,.198],[.190,.185],[.16,.03],[0,.02]],0xc08a4a,8,18);for(const k of [.055,.115])M.lathe(0,k,0,[[.176+k*.17,-.010],[.190+k*.17,0],[.176+k*.17,.010]],0xa9743a,8,18);for(let i=0;i<5;i++){const a=i*1.257+.3,q=i?.085:0,h=.66+.05*(i%2);M.at(q*sin(a),.05,q*cos(a),0,()=>pain31.baguette(M,0,h*.5,0,h,i%2?0xdb9a4c:0xc98540),{rx:.13*cos(a),rz:-.13*sin(a)})}})
 craft.pose(M,'présentoir à brioches',1.58,1.085,1.30,0,()=>{M.lathe(0,0,0,[[.15,0],[.155,.012],[.05,.035],[.042,.16],[.10,.185],[.285,.198],[.300,.212],[.285,.224],[0,.222]],0xfaf2e2,0,24);for(let i=0;i<6;i++)pain31.brioche(M,.175*sin(i*1.05),.224,.175*cos(i*1.05),1.02);pain31.brioche(M,0,.345,0,1.06)})
 craft.pie(M,2.33,1.085,1.18,.215,0xc98a48,0xe9b04a,false);craft.pie(M,2.86,1.085,1.42,.205,0xd9a45a,0xe9c27a,true);craft.pose(M,'pain d\u2019épice en tranches',3.42,1.085,1.28,.08,()=>{craft.planche(M,0,.018,0,.60,.036,.34,0x9a6a40,3,{r:.05,b:.012});for(let i=0;i<5;i++)craft.planche(M,-.20+i*.10,.092,0,.082,.11,.25,i%2?0x8a4a26:0x96542c,12,{r:.022,b:.018});for(let i=0;i<5;i++)M.ball(-.20+i*.10,.150,0,.026,.010,.060,0xfff4e2,0,8)});craft.scales(M,4.12,1.085,1.4,.95,.2,.1)
 craft.pose(M,'portique à bretzels',1.28,1.085,1.66,0,()=>{for(const s of [-1,1])M.cyl(s*.36,.34,0,.016,.02,.68,oak,3,5);M.cyl(0,.62,0,.014,.014,.8,oak,3,5,{rz:PI/2});for(let i=0;i<5;i++)craft.pretzel(M,-.28+i*.14,.5,0,.72,{ry:1.2})})
 craft.pose(M,'bâti étagères',0,0,0,0,()=>{for(const [y,rang] of [[1.62,'mcbmtm'],[2.12,'btmcbm'],[2.62,'pmppcp']]){craft.planche(M,2.7,y,3.54,3.98,.080,.50,0xb57f4a,3,{r:.06,b:.024,k:3,dessous:true});for(const x of [.98,2.7,4.42]){M.strand([[x,y-.36,3.77],[x,y-.25,3.70],[x,y-.11,3.52],[x,y-.055,3.36]],u=>.036-.008*u,oak,3,8);M.box(x,y-.20,3.80,.09,.36,.05,oak,3)}
  [...rang].forEach((k,i)=>{const x=1.06+i*.656,Y=y+.041,c=[0xdb9a4c,0xc98540,0xe6ae62][(i+(y*2|0))%3];if(k==='m')pain31.miche(M,x,Y,3.50,1.35,c,i);else if(k==='b')for(let q=0;q<3;q++)M.at(x,Y+(q>1?.150:.062),3.50+(q>1?0:q?.085:-.085),PI/2+.05*q,()=>pain31.batard(M,0,0,0,1.12,q%2?0xc98540:0xdb9a4c));else if(k==='c')pain31.couronne(M,x,Y,3.52,1.25,c);else if(k==='t')pain31.tresse(M,x,Y+.075,3.50,1.25,c);else craft.pie(M,x,Y-.004,3.50,.20,0xe0a85c,i%2?0xf0cc84:0xf0b04c,i%2)})}})
 M.at(.02,0,2.85,0,()=>{M.box(0,.62,0,1.3,.34,.68,0xb98a58,11,{taper:-.08});for(const s of [-1,1])M.box(s*.5,.26,0,.09,.52,.6,oak,3);M.box(0,.8,0,1.24,.03,.6,0xf2e8d2,12);for(const [x,q] of [[-.36,.17],[.02,.2],[.4,.16]])M.ball(x,.84,-.02,q,q*.7,q*.95,0xf4e6c4,0,10,{shade:.2});M.cyl(.1,.95,.24,.035,.035,.62,0xc99c68,3,8,{rz:PI/2-.1})})
 farine31(M)
 M.at(-4.35,0,-1.0,PI/2,()=>{for(const s of [-1,1])for(const z of [-.25,.25]){M.cyl(s*.62,1.0,z,.038,.033,2.0,oak,3,10);M.ball(s*.62,2.01,z,.042,.036,.042,oak,3,9)}for(let k=0;k<4;k++){const y=.36+k*.46;craft.planche(M,0,y,0,1.34,.050,.56,0xb57f4a,3,{r:.05,b:.016,dessous:true});for(let i=0;i<3;i++){const x=-.41+i*.41,c=(i+k)%2?0xdb9a4c:0xc98540;k%2?M.at(x,y+.080,0,PI/2+.08*(i-1),()=>pain31.batard(M,0,0,0,.98,c)):k?pain31.miche(M,x,y+.026,0,.98,c,i+k):pain31.brioche(M,x,y+.026,0,1.15)}}})
 M.at(-1.55,0,-1.55,0,()=>{M.lathe(0,0,0,[[.3,0],[.12,.08],[.09,.64],[.24,.74]],oak,3,9);M.cyl(0,.77,0,.68,.68,.06,0xb98350,11,20);craft.cloth(M,(u,v)=>{const a=u*tau,k=v<.7?v/.7*.7:.7,d=v<.7?0:(v-.7)/.3*.2;return [sin(a)*(k+.012),.808-d,cos(a)*(k+.012+.02*sin(a*9)*d*5)]},{lanes:20,down:4,colors:[0xc9483a,0xfaf0dc],sway:()=>0});M.lathe(-.2,.81,.1,[[.1,0],[.17,.02],[.18,.035]],0xf6ead0,0,14);craft.loaf(M,-.2,.82,.1,.8,.62);M.lathe(.28,.81,-.14,[[.06,0],[.1,.08],[.07,.2],[.08,.25]],0x3f7f8f,0,11);M.at(.1,.9,.3,0,()=>craft.cup(M,0xf6ead0,0xd9b84a),{s:.8});candle(M,.02,.81,-.32)});stool(M,-2.45,-1.75);stool(M,-.72,-1.2)
 craft.basket(M,4.15,0,-2.5,g,(x,y,z)=>{for(let i=0;i<9;i++)craft.fruit(M,x+.13*sin(i*2.4),y+.04*(i%3),z+.13*cos(i*2.4),.07,i%3?0xc9342c:0x9fc04a)});craft.crate(M,4.3,-1.5,.6,0,.1);for(let i=0;i<6;i++){const x=4.12+(i%3)*.18,z=-1.6+floor(i/3)*.2;M.lathe(x,.6,z,[[.065,0],[.075,.03],[.075,.13],[.06,.15]],[0xb82a3a,0xe8862c,0x7a2a5a][i%3],0,9,{glow:-.06});M.lathe(x,.74,z,[[.078,0],[.07,.03],[0,.035]],0xf6ead0,9,9)}
 M.box(.3,3.38,0,9.6,.24,.28,oak,3);M.box(.3,3.38,-2.4,9.6,.24,.28,oak,3);craft.lustre(M,1.6,2.95,-.3,.52,6,.31)
 craft.estrade(M,2.72,2.66,3.86,1.9,.315,8,0xb98a58,g)
},{nord:M=>{for(const [x,y,q] of [[.44,2.98,1.12],[-.38,2.92,1.0],[-3.98,2.95,1.08]])gerbe31(M,x,y,q)},
 est:(M,L)=>{gerbe31(M,.50,2.94,1.05);gerbe31(M,-2.62,2.98,1.0);const r=dice(303);craft.window(M,-.9,2.0,1.3,1.35,r,{lit:true,box:0xf6c244});craft.window(M,1.9,2.0,1.1,1.35,r,{lit:true})},
 ouest:(M,L)=>{gerbe31(M,.62,2.95,1.08);const r=dice(304);craft.window(M,2.4,2.1,1.1,1.2,r,{lit:true});M.at(-2.2,2.3,-.08,0,()=>{M.box(0,0,0,1.1,.8,.05,0x2f3a34,0);M.box(0,0,.01,1.22,.92,.04,oak,3);for(let i=0;i<4;i++){M.box(-.12,.24-i*.16,-.035,.56,.03,.01,0xf0ead8);M.box(.38,.24-i*.16,-.035,.12,.05,.01,0xf0c04a)}})},
 sud:(M,L)=>{if(!openings)craft.door(M,0,1.5,2.35,0x6d4b8a,dice(305),{steps:0,arch:true});const r=dice(306);for(const s of [-1,1])craft.window(M,s*3.1,1.95,1.4,1.4,r,{lit:true,cols:3})}})
flame(bakery,-2.93,1.11,3.06,.86)
for(const [x,z,w,d] of [[-2.9,3.15,3.3,1.9],[2.3,1.35,4.5,1],[2.7,3.6,4,.6],[.02,2.85,1.4,.8],[-4.35,-1,.7,1.4]])wall(bakery.x+x,bakery.z+z,w,d,false);for(const [x,z,q] of [[-4.1,1,.62],[-1.55,-1.55,.72],[-2.45,-1.75,.22],[-.72,-1.2,.22],[4.15,-2.5,.35],[4.3,-1.5,.45]])post(bakery.x+x,bakery.z+z,q)

const herbalist=salle('apothicaire',{name:'À la Sauge d\u2019Argent',x:-150,z:210,w:9.4,d:7.8,h:3.7,chez:true,wall:0xefe6cc,wood:0x44695a,porte:{w:1.24,h:2.4,arc:true,c:0x2f7f6a},zoom:7.6,lights:[[-3.0,1.15,1.75,6.5,true],[.2,2.5,-1.9,14]],decor:{sol:'tomettes',mur:'creme'},foyer:{x:-3.2,y:.30,z:2.10,nz:-1,force:.62},fen:[[4.66,2.34,0,-1,0,.64,.94,.34],[2.95,2.12,-3.86,0,1,.50,.72,.6],[-2.95,2.12,-3.86,0,1,.50,.72,.6]],rai:[-.66,-.60,-.24]},()=>{})
if(typeof herbo11!=='undefined')herbo11.batir(herbalist)
for(const [x,z,w,d] of [[.94,3.5,6.9,.9],[1.2,1.28,4.06,.90],[-3.2,3.0,1.46,1.8],[4.23,-2.42,.74,1.98],[4.27,0,.62,1.14],[-4.50,1.62,.40,2.34],[-4.46,-.55,.48,1.34],[-4.36,-2.32,.52,1.68]])wall(herbalist.x+x,herbalist.z+z,w,d,false);for(const [x,z,q] of [[-2.18,2.62,.38],[-1.99,2.07,.17],[-3.96,1.48,.32],[-3.45,-2.22,.31],[-1.35,-3.52,.21],[1.35,-3.52,.21],[-1.36,2.80,.30]])post(herbalist.x+x,herbalist.z+z,q)

const stepIn=(id,name,phi,X)=>{
 const sx=(square.r+.9)*sin(phi),sz=square.z+(square.r+.9)*cos(phi),r=rooms[id];doors.push({id,name,x:sx+X*cos(phi)-1.25*sin(phi),z:sz-X*sin(phi)-1.25*cos(phi),facing:phi,open:()=>entre(portes.find(p=>p.id===id))})
 if(openings)zones.push({k:id,room:true,seuil:true,x0:r.x-.2,x1:r.x+.2,z0:r.z0-.75,z1:r.z0+.75,m:9,name})
}
stepIn('boulangerie','Le Pain Doré',1.97,-4.9*.22);stepIn('apothicaire','À la Sauge d\u2019Argent',-2.62,-4.7*.22)
Object.assign(nodes,{pain:[14.6,66.4],banc:[8.3,76.2]});links.push(['pain','est'],['pain','portemer'],['banc','ne'])
quarter='est'
chantier(M=>{const r=dice(321);around(M,1.97,()=>{
 const P=(n,x,y,z,ry,fn,o)=>craft.pose(M,n,x,y,z,ry,fn,o),O=(n,fn)=>P(n,0,0,0,0,fn),croute=[0xd0924c,0xe0aa60,0xc07c40]
 O('bâti table',()=>{craft.trestle(M,.3,-.78,.78,.8);craft.trestle(M,1.85,-.78,.78,.8);craft.decking(M,1.08,.82,-.78,2.1,.8,4,0xc98f56,r);M.box(1.08,.93,-.5,1.98,.16,.3,0xc98f56,3)});O('nappe',()=>craft.cloth(M,(u,v)=>[mix(.03,2.13,u),v<.334?.858:mix(.858,.38,(v-.3333)/.6667),v<.334?mix(-.67,-1.2,v*3):-1.2-.018*sin(u*24)*(v-.3)],{lanes:10,down:6,colors:[0xfff6e2,0xe8943c],sway:(u,v)=>v>.6?.018*(v-.6):0}))
 for(let i=0;i<4;i++)P('miche',.3+i*.33,1.036,-.5,PI/2+.12*(i-1.5),()=>craft.loaf(M,0,-.0,0,0,.98,croute[i%3]));P('baguettes',1.76,1.01,-.5,0,()=>{craft.corbeille(M,0,0,0,.15,.2);for(let i=0;i<6;i++){const a=i*1.05;craft.baguette(M,[.05*sin(a),.03,.05*cos(a)],[.12*sin(a),.55+.04*(i%2),.12*cos(a)],croute[i%3])}})
 for(let i=0;i<5;i++)P('brioche',.2+i*.2,.86,-1.0,0,()=>craft.brioche(M,0,0,0,.92));P('tarte aux pommes',1.36,.86,-.98,0,()=>craft.pie(M,0,0,0,.15,0xd0924c,0xf0bc54,false));P('panier de petits pains',1.82,.86,-.96,0,()=>{craft.corbeille(M,0,0,0,.17,.08,0xb98a4c);for(let i=0;i<7;i++){const a=i*2.4,q=i<6?.09:0;M.ball(q*sin(a),.085+(i<6?0:.05),q*cos(a),.056,.045,.056,croute[i%3],12,8,{shade:.25})}})
 const top=(u,v)=>[mix(-.12,2.3,u),mix(2.84,2.36,v)-.08*sin(PI*v),mix(-.04,-1.42,v)];O('bâti toile',()=>{craft.auvent(M,top,{lanes:7,colors:[0xe8943c,0xfff6e2],drop:.20,sway:(u,v)=>.02*sin(PI*v)});for(const x of [-.08,2.26]){M.box(x,2.47,-.72,.045,.045,1.42,oak,3,{rx:-.32});M.box(x,2.06,-.5,.045,1.1,.045,oak,3,{rx:-.95})}M.cyl(1.09,2.27,-1.36,.02,.02,2.36,oak,3,6,{rz:PI/2})})
 for(let i=0;i<4;i++)P('bretzel pendu',.42+i*.45,2.02,-1.36,PI,()=>{ficelle(M,0,-.01,.23,0);craft.pretzel(M,0,0,0,.85)})
 P('enseigne potence',0,0,0,0,()=>craft.sign(M,-1.95,3.25,1.55,m=>craft.pretzel(m,0,0,-.03,1.5)));P('enseigne',.2,3.62,-.47,0,()=>craft.enseigne(M,0,0,0,0x8a4a26,0xe0b04a,m=>{m.at(0,0,-.03,0,()=>craft.pretzel(m,0,0,0,1.75));for(const f of [-1,1]){m.at(f*.48,-.02,-.02,0,()=>{for(let i=0;i<7;i++){const y=-.17+i*.055;for(const q of [-1,1])m.ball(q*.032*(i<6?1:0),y,0,.022,.036,.014,0xf6d278,0,6,{rz:-q*.5})}m.box(0,-.08,.004,.012,.3,.008,0xd9a441)},{rz:-f*.25})}}));O('sac de farine',()=>craft.sack(M,2.6,-.42,0xf6ecd8,.95,0));})})
quarter='ouest'
chantier(M=>{const r=dice(322);around(M,-2.62,()=>{
 const P=(n,x,y,z,ry,fn,o)=>craft.pose(M,n,x,y,z,ry,fn,o),O=(n,fn)=>P(n,0,0,0,0,fn),X=1.15,Z=-.64
 O('bâti gradin',()=>{craft.decking(M,X,.5,Z-.24,1.8,.3,2,0x5a8a74,r);craft.decking(M,X,.78,Z+.06,1.8,.3,2,0x5a8a74,r);for(const s of [-1,1]){M.box(X+s*.8,.24,Z-.24,.07,.47,.26,0x44695a,3,{fade:.6});M.box(X+s*.8,.38,Z+.06,.07,.75,.26,0x44695a,3,{fade:.6})}})
 for(let i=0;i<5;i++)P('simple en pot',X-.68+i*.34,.8075,Z+.06,0,()=>{M.lathe(0,0,0,[[.07,0],[.11,.14],[.118,.17],[.1,.17],[.09,.13],[0,.13]],i%2?0xc2683f:0x9fb8b0,0,11);i%2?craft.bouquet(M,0,.07,0,.78,0x8a5fc9,0xb58ae0,r,2):futaie.boule(M,0,.25,0,.13,.14,.13,[0x7dab49,0x8fb0a0,0x5f8f3f][i>>1],6)})
 ;[[0,0x3fae7a],[1,0xe0b43a],[2,0xb03a7a],[3,0x4f8fd0]].forEach(([i,c])=>P('flacon',X-.7+i*.28,.5275,Z-.25,0,()=>craft.flask(M,0,0,0,1.25,c,-.25)));P('corbeille de tilleul',X+.55,.5275,Z-.25,0,()=>{craft.corbeille(M,0,0,0,.16,.12);for(let i=0;i<9;i++)M.ball(.09*sin(i*2.4),.1+.02*(i%3),.09*cos(i*2.4),.045,.03,.045,i%2?0xc9cc7a:0xa8b05a,6,6)})
 O('herbes pendues',()=>{M.cyl(X,2.52,-.32,.022,.022,1.8,oak,3,6,{rz:PI/2});for(const s of [-1,1])M.box(X+s*.82,2.52,-.16,.04,.04,.32,iron);for(let i=0;i<6;i++)craft.herbs(M,X-.72+i*.29,2.27,-.32,.95,[0x6a8f4c,0x94a562,0x7a9f68][i%3],[0x8a5fc9,0xe0b43a,0xd8587a][i%3])})
 P('enseigne potence',0,0,0,0,()=>craft.sign(M,.28,3.25,1.55,m=>{m.lathe(0,-.17,0,[[.1,0],[.05,.04],[.13,.14],[.15,.22]],0x9fb0b8,0,12,{sz:.4});m.cyl(.06,.1,0,.018,.03,.3,0x9fb0b8,0,6,{rz:-.5});for(const s of [-1,1])m.sheet([[s*.02,.0,-.05],[s*.12,.08,-.05],[s*.17,.2,-.05],[s*.05,.12,-.05]].slice(0,4)[s>0?'slice':'reverse'](),0x3fae7a,0)}))
 P('enseigne',1.2,3.62,-.47,0,()=>craft.enseigne(M,0,0,0,0x2f6f5c,0xe0b04a,m=>{m.lathe(0,-.2,0,[[.12,0],[.06,.05],[.05,.08],[.17,.2],[.19,.3]],0xe6ecee,0,14,{sz:.32});m.lathe(0,.09,0,[[.19,-.012],[.205,0],[.19,.014]],0xe0b04a,0,14,{sz:.32});m.cyl(.09,.16,-.01,.02,.034,.34,0xcfd8dc,0,7,{rz:-.55});for(const f of [-1,1]){m.strand([[f*.3,-.2,0],[f*.42,-.05,-.005],[f*.5,.14,-.005]],()=>.01,0x3f7f4a,0,4);for(let i=0;i<5;i++){const x=.31+.045*i,y=-.17+.075*i;for(const q of [-1,1])m.sheet([[f*x,y,-.012],[f*(x+q*.055),y+.055-.02*q,-.016],[f*(x+q*.075),y+.1-.03*q,-.012],[f*(x+q*.018),y+.055,-.012]],q>0?0x6fc46a:0x4fa45a,0)}}}));O('pot de fleurs',()=>craft.pot(M,-2.16,-.5,r,.86,0));P('lanterne',0,0,0,0,()=>craft.bracketLamp(M,-1.85,2.7,.4))})})
for(const [phi,X,Z,w] of [[1.97,1.08,-.78,.7],[-2.62,1.15,-.68,.52]])for(const s of [-1,0,1]){const sx=(square.r+.9)*sin(phi),sz=square.z+(square.r+.9)*cos(phi),x=X+s*.7;post(sx+x*cos(phi)+Z*sin(phi),sz-x*sin(phi)+Z*cos(phi),w)}
quarter='peuple'
lodge({id:'aubry',name:'Maître Aubry',job:'boulanger',at:[bakery.x+2.7,bakery.z+2.30],haut:.345,turn:0,do:'attend',keeps:true,spec:{skin:skins[1],hair:hairs[1],style:'court',beard:'moustache',top:0xf6ead0,low:0x8a6a4a,apron:0xffffff,hat:'toque',belly:.09,laugh:true},lines:['La pâte se lève à trois heures. Moi aussi, hélas.','Perrine tient l\u2019éventaire, je tiens le four. On se retrouve autour du beurre.']})
lodge({id:'sibylle',name:'Dame Sibylle',job:'apothicaire',at:[herbalist.x+.75,herbalist.z+2.24],haut:.265,turn:0,do:'attend',keeps:true,spec:{skin:skins[4],hair:0xd9d4cc,style:'chignon',top:0x2f7f6a,robe:0x2f7f6a,trim:0xd9e4f2,apron:0xe6ead8,scarf:0xf6ead0,held:'livre'},lines:['Le crocodile ? Il est là depuis avant moi. Il ne mord que les impatients.','Rien ici ne rend plus fort. Tout y rend de meilleure humeur.']})

const bag=keep.get('besace',{})||{},tasted=new Set((keep.get('gouts',[])||[]).filter(k=>foods[k])),bagRoom=8
for(const k of Object.keys(bag))if(!foods[k]||!(bag[k]>0))delete bag[k];else bag[k]=min(bagRoom,floor(bag[k]))
const bagSize=()=>Object.values(bag).reduce((s,n)=>s+n,0),saveBag=()=>{keep.set('besace',bag);showBag()},pep={left:0,k:1}
function payFood(k){const f=foods[k];if(!f||purse.coins<f.price)return false;purse.coins-=f.price;savePurse();coinSound();hudKey='';return true}
function stow(k){if(bagSize()>=bagRoom){say('Ta besace est pleine : mange d\u2019abord !',2.6);return false}bag[k]=(bag[k]||0)+1;saveBag();say(foods[k].name+' dans ta besace · '+bagSize()+' sur '+bagRoom,2.4);return true}
function tableView(z){
 const A=camera.aspect||1.4,k=max(1,2.56/(.87*max(.25,A)*7.06))*(1+.3*clamp((.85-A)/.4,0,1)),r=roomNow
 const open=(y,s)=>{const p=toTown(a.x+s*sin(y),a.z+s*cos(y));return r?p.x>r.x0+.7&&p.x<r.x1-.7&&p.z>r.z0+.5&&p.z<r.z1-1.15:!solids.some(q=>q.r?hypot(p.x-q.x,p.z-q.z)<q.r+.3:abs(p.x-q.x)<q.w+.3&&abs(p.z-q.z)<q.d+.3)}
 let best=null,score=-9;for(const u of [0,.5,-.5,1,-1,1.5,-1.5,2,-2,2.5,-2.5,PI])for(const o of [-.55,.55]){const y=a.h+u+PI+o;let s=.6;while(s<z*k&&open(y,s+.15))s+=.15;const v=min(s,z*k)-.3*abs(u);if(v>score){score=v;best={h:a.h+u,yaw:y,zoom:clamp(s/k,2.5,z)}}}
 return best
}
function eat(k){
 const f=repas9.carte(k);if(!f||meal.k||pastime||!roam.active)return false
 hush();if(a.ride)dismount(a);if(sheet)closeSheet();if(typeof clearInput==='function')clearInput();const view=tableView(2.75);Object.assign(meal,{k,time:0,bites:0,turn:view.h,oeil:angleDiff(view.yaw,view.h+PI)});repas9.servir(k)
 pastime={kind:'repas',label:'Passer',time:0,shot:{yaw:view.yaw,zoom:view.zoom,pitch:.12,x:0,z:0,y:.16,k:4.6},pres:view.zoom,step:dineStep,key(q){if(q==='leave')endMeal(false);else if(q==='act')repas9.passer()},end(){endMeal(false)},pose:dinePose};a.pose=dinePose;hudKey='';return true
}
const dinePose=(A,B)=>repas9.mains(A,B)
function dineStep(d){if(!repas9.carte(meal.k)){endMeal(false);return}meal.time+=d;a.h+=angleDiff(meal.turn,a.h)*min(1,d*6);a.cheerful=max(a.cheerful||0,.2);const s=pastime.shot,h=repas9.enlair()?1:0;s.zoom=pastime.pres*(1+.42*h);s.y=.16+.26*h;if(repas9.suivre(d))endMeal(true)}
function endMeal(done){
 const k=meal.k,f=repas9.carte(k);repas9.desservir();meal.k=null;if(pastime?.kind==='repas')pastime=null;if(a.pose===dinePose)a.pose=null;hudKey=''
 if(!f)return;if(!done){if(meal.bites<1&&foods[k]){bag[k]=min(bagRoom,(bag[k]||0)+1);saveBag()}return}
 pep.left=max(pep.left,f.last);pep.k=max(pep.k,f.pep);roam.pep=pep.k;a.cheerful=3;tone(523,784,.16,'triangle',.05);const fresh=!!foods[k]&&!tasted.has(k);if(foods[k]){tasted.add(k);keep.set('gouts',[...tasted])}say(f.word+' Quel entrain !',2.8);signal('repas',{k})
 if(fresh&&tasted.size===Object.keys(foods).length)later(()=>{gain(40,'toutes les gourmandises goûtées');cheer?.(.8)},900)
}
function digest(d){if(pep.left<=0)return;pep.left-=d;if(pep.left<=0){pep.left=0;pep.k=1;roam.pep=1;if(roam.active)say('Tu reprends ton pas de tous les jours',2)}}
const calmDown=()=>{if(meal.k)endMeal(false);pep.left=0;pep.k=1;roam.pep=1}
const plural=n=>n>1?n+' pièces':n+' pièce'
function serve(k,who,n){
 if(!payFood(k)){speak(who,'Il te manque '+plural(foods[k].price-purse.coins)+'. Un duel, et tu reviens.',[['Entendu',hush]],n);return false}
 speak(who,'Et voilà : '+foods[k].name.toLowerCase()+'. '+(foods[k].drink?'Tu bois ici ?':'Tu manges ici ?'),[[foods[k].drink?'Boire ici':'Manger ici',()=>eat(k)],['Emporter',()=>{if(!stow(k))eat(k)}]],n);return true
}
const shelf=at=>Object.keys(foods).filter(k=>foods[k].at===at)
function tiles(body,list,mark,choose){body.className='grid';body.replaceChildren(...list.map(k=>{const b=make('button','ware'+(k===trying?' on':'')+(tasted.has(k)?' mine':''));b.type='button';b.setAttribute('aria-pressed',String(k===trying));b.append(R.software||typeof HTMLCanvasElement!=='function'?make('i','swatch',foods[k].name[0]):still('mets',k),make('span','',foods[k].name),make('small','',mark(k)));b.onclick=()=>{trying=k;foley(1300,700,.1,.08);const top=body.scrollTop;choose();body.scrollTop=top};return b}))}
panes.gourmandises=(body,cta)=>{
 const list=shelf(sheet.shop.at);if(!list.includes(trying))trying=list[0];tiles(body,list,k=>plural(foods[k].price),renderSheet);const f=foods[trying],short=f.price-purse.coins
 $('#sheetNote').textContent='« '+f.word+' » Un peu d\u2019entrain en ville. Aucun effet en duel. Goûtées : '+tasted.size+' sur '+Object.keys(foods).length+'.'
 cta.hidden=false;cta.disabled=short>0;cta.textContent=short>0?'Il te manque '+plural(short):'Acheter · '+f.price;cta.onclick=()=>{const k=trying,s=sheet?.shop;if(!s)return;closeSheet();serve(k,s.who,folk.find(n=>n.id===s.seller))}
}
panes.besace=(body,cta)=>{
 const list=Object.keys(bag);cta.hidden=!list.length;if(!list.length){body.className='pane';body.replaceChildren(make('span','','Ta besace est vide. La boulangerie et l\u2019apothicaire ouvrent sur la place.'));$('#sheetNote').textContent='';return}
 if(!list.includes(trying))trying=list[0];tiles(body,list,k=>'× '+bag[k],renderSheet);$('#sheetNote').textContent='« '+foods[trying].word+' » '+bagSize()+' sur '+bagRoom+' dans la besace.'
 cta.disabled=false;cta.textContent=foods[trying].drink?'Boire':'Manger';cta.onclick=()=>{const k=trying;closeSheet();if(!eat(k))return;bag[k]--;if(!bag[k])delete bag[k];saveBag()}
}
const openBag=()=>openSheet({id:'besace',name:'Ta besace',who:'Provisions',tabs:['besace'],say:'Un chevalier bien nourri marche plus gaiement.',facing:angleDiff(a.h,gateAngle)})
doors.push({id:'etal-pain',name:'Choisir une gourmandise',...inRoom('boulangerie',2.7,.35),facing:0,inside:true,open(){openSheet({id:'boulangerie',name:'Le Pain Doré',who:'Maître Aubry, boulanger',seller:'aubry',at:'pain',tabs:['gourmandises'],say:'Tout est sorti du four ce matin. Sauf moi.',facing:0})}})
doors.push({id:'etal-simples',name:'Choisir une douceur',...inRoom('apothicaire',1,.3),facing:0,inside:true,open(){openSheet({id:'apothicaire',name:'À la Sauge d\u2019Argent',who:'Dame Sibylle, apothicaire',seller:'sibylle',at:'simples',tabs:['gourmandises'],say:'Rien ici ne rend plus fort. Tout y rend de meilleure humeur.',facing:0})}})
const stageBefore=stagePhoto;stagePhoto=(k,id)=>{
 if(k!=='mets')return stageBefore(k,id);stageBefore('monture','pied');const g=group(booth,0,1,0),M=new Mason();foods[id].make(M);const m=M.build(g,{cast:false});g.rotation.y=.35;const b=m.geometry.boundingSphere,q=max(.12,b.radius);return [[-.35*q*3.3,1+b.center.y+q*2,-q*3.3],[0,1+b.center.y,0]]
}
const overCounter=new Set(['colas','jehanne','thibaud','mahaut','rozenn','aldric','safiya','perrine'])
const findBefore=findAction;findAction=()=>{findBefore();if(talkTo||nearShop||nearDoor||guestNear||pastime||roomNow||typeof passe!=='undefined'&&passe)return;talkTo=folk.filter(n=>overCounter.has(n.id)&&n.close<3.3).sort((p,q)=>p.close-q.close)[0]||null}
const peddle={colas:['pomme','Une pomme pour la route ? Lustrée sur la manche.'],thibaud:['tomme','Goûte-moi cette tomme avant de parler politique.'],rozenn:['sardine','Grillée du jour, avec le sel de ce matin.'],safiya:['datte','Une datte au miel ? Elles ont traversé trois mers pour toi.'],perrine:['brioche','Ma brioche du matin. La vraie victoire.']}
const talkBefore=talk;talk=n=>{
 const p=peddle[n.id],busy=p&&(Object.keys(duty.open).some(k=>stepOf(k)?.talk===n.id)||Object.keys(errands).some(k=>errands[k].from===n.id&&!duty.done.includes(k)&&!duty.open[k]))
 if(!p||busy||n.sold){n.sold=false;talkBefore(n);return}
 n.sold=true;n.hop=.5;n.wave=.7;const who=n.name+', '+n.job;speak(who,p[1],[[foods[p[0]].name+' · '+foods[p[0]].price,()=>serve(p[0],who,n)],['Pas faim',hush]],n)
}
let bagButton=null
function showBag(){if(!bagButton)return;const n=bagSize();bagButton.hidden=!n;bagButton.setAttribute('aria-label','Ouvrir ta besace, '+n+(n>1?' provisions':' provision'))}
el('#cityTools',o=>{if(typeof o.append!=='function'||typeof document.createElement!=='function')return;const b=document.createElement('button');if(!b.setAttribute)return;b.id='bagButton';b.type='button';b.innerHTML='<svg viewBox="0 0 32 32"><path d="M8 12h16l2 15H6zM11 12c0-9 10-9 10 0M8 18h16M16 18v4"/></svg>';b.onclick=()=>{if(sheet||pastime||speech||!roam.active)return;openBag()};o.append(b);bagButton=b;showBag()})
listeners.unshift(name=>{if(name!=='round'||!roomNow)return;const {x,z,h,floor}=a,view=[yaw,pitch,zoom];leaveRoom(true);Object.assign(a,{x,z,h,floor});[yaw,pitch,zoom]=view})
listeners.push((name,e)=>{
 if(name==='town'){if(e.open)showBag();else calmDown()}
 else if(name==='room'&&['boulangerie','apothicaire'].includes(e.k))foley(420,300,.4,.03)
})
const lifeBefore2=townLife;townLife=d=>{lifeBefore2(d);digest(d)}
//@@ etals-arene.js
'use strict'
const etalsArene={on:true,metiers:{},poids:{},attente:[],ombre:f=>f(),paliers:[.007,.030],loin:9.5}
if(typeof dressStall==='function'&&typeof craft==='object'&&craft.auvent&&craft.galbe){
 const A=etalsArene,G=grain,B3=3,fonce=(c,k=.3)=>mixColor(c,0x2a1810,k),pale=(c,k=.3)=>mixColor(c,0xffe6bc,k),OSIER=0xc99a5a,PIERRE=0xb7afa4
 const P=(M,x,y,z,w,h,d,c,o={})=>craft.planche(M,x,y,z,w,h,d,c,B3,{r:min(.05,w*.3,d*.3),b:min(.02,h*.3),k:1,...o})
 const D9=(M,x,y,z,w,h,d,c,o={})=>M.box(x,y,z,w,h,d,c,B3,{soft:.34,...o})
 const toile=(M,top,o)=>{const L=typeof congeres12==='object'?congeres12.toiles:null,n=L?.length;const f=craft.auvent(M,top,{lanes:7,av:4,bas:2,drop:.24,vent:.02,...o});if(L)L.length=n;return f}
 const pied=(M,x,z,h,c,s=.10)=>craft.stud(M,x,z,h,s,c),barre=(M,x,y,z,L,c,r=.042,o={})=>{M.cyl(x,y,z,r,r,L,c,B3,8,{rz:PI/2,...o});if(!o.nu)for(const f of [-1,1])M.ball(x+f*L/2,y,z,.022,r,r,pale(c,.35),B3,7)}
 const perche=(M,a,b,r,c)=>M.strand([a,b],()=>r,c,B3,7)
 const enseigne=(M,y,z,c,fond,fn)=>{const n0=M.n;for(const f of [-1,1])M.cyl(f*.15,y-.30,z+.01,.026,.026,.26,fonce(c,.2),B3,6)
  M.at(0,y,z,0,()=>{M.lathe(0,0,0,[[0,-.045],[.255,-.045],[.300,-.030],[.300,.030],[.285,.046],[.245,.046],[.235,.026],[0,.026]],c,B3,18);M.disc(0,.028,0,.236,fond,0,18);fn()},{rx:-PI/2});M.secs37=[n0,M.n]}
 const cageot=(M,x,y,z,w,d,c,fn)=>M.at(x,y,z,0,()=>{D9(M,0,.030,0,w-.05,.05,d-.05,fonce(c,.35));for(const f of [-1,1]){D9(M,0,f>0?.105:.080,f*(d/2-.02),w,f>0?.20:.15,.045,c);D9(M,f*(w/2-.022),.090,0,.045,.165,d-.06,pale(c,.15))}fn()},{rx:-.20})
 const tas=(M,w,d,q,C,{haut=1,vert=0}={})=>{const n=floor(w/(2*q)),m=floor(d/(2*q)),u=(i,k)=>(i-(k-1)/2)*2*q;for(let j=0;j<m;j++)for(let i=0;i<n;i++)M.ball(u(i,n),.05+q*haut,u(j,m),q,q*haut,q,pick(C,i+j*2),0,7,{shade:.3})
  for(let j=0;j<max(1,m-1);j++)for(let i=0;i<n-1;i++){const X=u(i,n-1),Z=u(j,max(1,m-1)),Y=.05+q*haut*2.34;M.ball(X,Y,Z,q,q*haut,q,pick(C,i+j+1),0,8,{shade:.2});if(vert)M.cyl(X+.006,Y+q*haut*1.02,Z,.008,.011,q*.5,vert,0,5,{rz:.3})}}
 const ECAILLES=[[0x2f7fd0,0xd8eefc,0x1f5aa6],[0xe8562e,0xffe0b8,0xb83a1e],[0xf0b83a,0xfff2cc,0xc88a1e]]
 const bete=(M,x,y,z,cap,L,i)=>{const [c,v,n]=ECAILLES[i];M.at(x,y,z,cap,()=>{M.ball(0,.075,0,.36,.085,.155,c,0,11,{shade:.15});M.ball(.03,.052,-.098,.255,.060,.085,v,0,9);for(const s of [-1,1])M.ball(-.415,.060,s*.085,.125,.026,.062,n,0,6,{ry:s*.62});M.ball(.02,.070,.150,.135,.030,.060,n,0,6,{ry:-.12});M.ball(.235,.122,.028,.046,.024,.046,0xffffff,0,6);M.ball(.245,.140,.026,.024,.012,.024,0x18222e,0,5)},{s:L/.90})}
 const rideau=(M,f,lanes,drop,colors,kind='rond')=>craft.valance(M,f,{lanes,drop,colors,kind,av:4,sway:.015})
 const cruche=(M,x,y,z,s,c,bande,o={})=>{M.at(x,y,z,o.ry||0,()=>{M.lathe(0,0,0,o.L||[[.10,0],[.155,.07],[.175,.17],[.145,.28],[.085,.35],[.078,.39],[.112,.43],[.100,.445],[.060,.42]],c,0,11);if(bande)M.lathe(0,0,0,[[.172,.140],[.181,.155],[.181,.190],[.170,.205]],bande,0,11);if(o.anse)M.strand([[.10,.37,0],[.19,.39,0],[.225,.31,0],[.165,.20,0]],()=>.019,c,0,6)},{s})}
 Object.assign(A.metiers,{
  pommes:{base(M,t){const c=0xa56c3c,K=[0xd8342c,0xc52a26,0xe2503c],V=[0xa9cc4a,0xbfd858],J=[0xf2c03a,0xf6d058]
    for(const [z,y] of [[-.46,.50],[.10,.86]]){P(M,0,y-.04,z,2.44,.08,.60,pale(c,.35),{dessous:true});for(const f of [-1,1])P(M,f*1.10,(y-.08)/2,z,.11,y-.08,.52,c,{fade:.6})}
    for(let i=0;i<6;i++)D9(M,mix(-.90,.90,i/5),.235,-.735,.345,.41,.055,i%2?c:pale(c,.16),{fade:.65});D9(M,0,.655,-.155,2.10,.27,.05,fonce(c,.12))
    for(const [x,C,i] of [[-.78,K,0],[0,V,1],[.78,J,2]])cageot(M,x,.50,-.50,.74,.50,i%2?0xc08a50:0xb47c44,()=>tas(M,.68,.42,.108,C,{vert:0x6b4a2a}))
    for(const [x,C,i] of [[-.78,J,0],[0,K,1],[.78,V,2]])cageot(M,x,.86,.06,.74,.50,i%2?0xb47c44:0xc08a50,()=>tas(M,.68,.42,.108,C,{vert:0x6b4a2a}))},
   toit(M,t){const c=0x8a5630,y=z=>mix(2.48,2.27,(.56-z)/1.30);for(const f of [-1,1]){pied(M,f*1.16,.56,2.49,c);pied(M,f*1.16,-.70,2.27,c)}barre(M,0,2.455,.56,2.62,c);barre(M,0,2.235,-.70,2.62,c)
    toile(M,(u,v)=>{const z=mix(.80,-1.00,v);return [mix(-1.42,1.42,u),y(z)+.035-.05*sin(PI*v)*sin(PI*u),z]},{colors:t});enseigne(M,2.72,-.74,c,0xf6e6c4,()=>{M.ball(0,.050,-.012,.158,.075,.148,0xd8342c,0,14,{shade:.2});M.strand([[0,.07,.11],[.012,.075,.160],[.040,.072,.195]],()=>.015,0x6b4a2a,0,6);M.ball(.085,.066,.165,.070,.020,.034,0x6fb544,0,8,{ry:-.35})})}},
  pains:{base(M,t){const c=0xb27a46,A9=0xe6c493
    P(M,0,.06,-.26,2.34,.12,1.02,PIERRE,{r:.10,k:2,fade:.7});craft.planche(M,0,.46,-.26,2.20,.76,.90,A9,G.enduit,{r:.17,b:.04,k:3,fade:.8});P(M,0,.885,-.28,2.46,.09,1.08,pale(c,.3),{r:.10,k:2,dessous:true})
    M.at(0,.40,-.715,0,()=>{const arc=(r,y)=>[...Array(13)].map((_,i)=>{const a=PI*i/12;return [r*cos(a),r*sin(a)*.98]}).concat([[-r,-.20],[r,-.20]]);craft.galbe(M,arc(.335),[[0,0],[0,.030],[.016,.046]],0xb5603a,0);craft.galbe(M,arc(.235),[[0,.046],[0,.050]],0x1c1210,0);for(const [x,c] of [[-.09,0xc8431c],[.02,0xf07a24],[.11,0xb8381a]])M.ball(x,.044,-.145,.078,.020,.048,c,0,8,{glow:-.55})},{rx:-PI/2})
    const miche=(x,y,z,s,ry,q=0xd9964a)=>M.at(x,y,z,ry,()=>{M.ball(0,.085,0,.185,.100,.135,q,0,12,{shade:.35});for(const k of [-.085,0,.085])M.ball(k,.176-abs(k)*.22,0,.014,.014,.085,0xf6dcae,0,6,{ry:.45})},{s})
    craft.corbeille(M,-.78,.93,-.36,.30,.15,OSIER);for(const [x,z,r] of [[-.90,-.44,.3],[-.66,-.42,-.5],[-.80,-.24,1.2]])miche(x,1.03,z,.86,r);miche(-.78,1.155,-.36,.86,.2,0xe0a458)
    craft.corbeille(M,.80,.93,-.36,.30,.15,OSIER);for(let i=0;i<7;i++){const a=i*tau/6,k=i<6?1:0;M.ball(.80+.165*k*sin(a),1.045+(k?0:.10),-.36+.165*k*cos(a),.088,.074,.088,i%2?0xe0a050:0xcf8c40,0,9,{shade:.3})}
    for(const [i,z] of [[0,-.54],[1,-.32],[2,-.10]])M.at(0,.930,z,.10*(i-1),()=>{M.ball(0,.066,0,.300,.074,.088,i%2?0xe2a654:0xd6934a,0,11,{shade:.3});for(const k of [-.13,0,.13])M.ball(k,.134-abs(k)*.10,0,.013,.012,.058,0xf8e2b6,0,6,{ry:.6})})},
   toit(M,t){const c=0xa56f3e,H=x=>2.20+.42*(1-(x/1.44)**2);for(const f of [-1,1]){pied(M,f*1.16,.50,H(1.16)-.02,c);pied(M,f*1.16,-.72,H(1.16)-.02,c);perche(M,[f*1.16,H(1.16)-.05,.66],[f*1.16,H(1.16)-.05,-.88],.036,c)}
    for(const z of [.50,-.72])M.strand([-1.38,-1.0,-.5,0,.5,1.0,1.38].map(x=>[x,H(x)-.035,z]),()=>.042,c,B3,7)
    toile(M,(u,v)=>{const x=mix(-1.44,1.44,u);return [x,H(x)+.012,mix(.74,-.96,v)]},{lanes:8,colors:t,drop:.20});enseigne(M,2.87,-.78,c,0xfff4dc,()=>{M.ball(0,.050,0,.190,.070,.125,0xd9964a,0,14,{shade:.2});for(const k of [-.085,0,.085])M.ball(k,.112-abs(k)*.12,0,.016,.014,.080,0xfae4b8,0,7,{ry:.5})})}},
  etoffes:{base(M,t){const c=0x7a5234,K=[0x2f62b8,0xc23a30,0xeaae3a,0x36946c,0x8a4ab0],roul=(x,y,z,L,r,q,ry=0)=>M.at(x,y,z,ry,()=>{M.cyl(0,0,0,r,r,L,q,G.toile,11,{rz:PI/2});for(const f of [-1,1]){M.cyl(f*(L/2+.008),0,0,r*.70,r*.66,.020,pale(q,.45),G.toile,11,{rz:PI/2});M.cyl(f*(L/2+.030),0,0,.030,.028,.05,0xd9b98a,B3,7,{rz:PI/2})}})
    P(M,0,.845,-.28,2.44,.07,1.04,pale(c,.2),{r:.10,k:2,dessous:true});for(const x of [-.98,.98])for(const z of [-.64,.10])M.cyl(x,.41,z,.055,.050,.82,c,B3,7)
    {const q=[[1.20,.24],[1.20,-.70],[1.13,-.78],[-1.13,-.78],[-1.20,-.70],[-1.20,.24]],l=[0];for(let i=1;i<q.length;i++)l.push(l[i-1]+hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));const f=u=>{const s=u*l[5];let i=0;while(i<4&&l[i+1]<s)i++;const k=(s-l[i])/(l[i+1]-l[i]);return [-mix(q[i][0],q[i+1][0],k),.872,mix(q[i][1],q[i+1][1],k)]};rideau(M,f,11,.76,t,'droit')}
    craft.planche(M,0,.890,-.28,2.38,.03,1.02,t[1],G.toile,{r:.10,b:.012,k:2})
    for(const [x,z,i] of [[-.66,-.56,0],[-.66,-.30,1],[-.66,-.04,2]])roul(x,1.030,z,.86,.125,K[i]);for(const [x,z,i] of [[-.66,-.43,3],[-.66,-.17,4]])roul(x,1.248,z,.86,.125,K[i])
    for(const [x,i] of [[.28,0],[.86,2]])for(let j=0;j<3;j++)craft.planche(M,x+.012*(j%2?1:-1),.962+j*.115,-.30,.48-.03*j,.108,.58-.03*j,K[(i+j*2)%5],G.toile,{r:.10,b:.045,k:2})},
   toit(M,t){const c=0x7a5234,n=10,R=1.56;M.lathe(0,0,.06,[[.24,0],[.25,.06],[.21,.11],[.07,.13]],PIERRE,0,13);M.cyl(0,1.50,.06,.052,.042,2.80,c,B3,9);M.ball(0,2.955,.06,.075,.085,.075,0xf0b445,0,10);M.lathe(0,2.84,.06,[[.10,0],[.115,.03],[.05,.07]],c,B3,10)
    const rim=u=>{const a=u*tau;return [R*.94*sin(a),2.20,-.04+R*.64*cos(a)]};toile(M,(u,v)=>{const e=rim(u);return [e[0]*v,mix(2.86,e[1],v)+.10*sin(PI*v),mix(.06,e[2],v)]},{lanes:n,colors:t,drop:.20,bas:3})
    for(let i=0;i<5;i++){const e=rim((i*2+1)/n);M.strand([[0,2.32,.06],[e[0]*.70,2.40,mix(.06,e[2],.70)]],()=>.018,c,B3,5)}
    M.at(0,0,-.02,0,()=>enseigne(M,2.60,-.84,c,0xf3e6fa,()=>{M.at(0,.060,0,0,()=>{M.lathe(0,0,0,[[.105,-.150],[.118,-.140],[.118,-.112],[.060,-.100],[.088,-.05],[.094,0],[.088,.05],[.060,.100],[.118,.112],[.118,.140],[.105,.150],[0,.150]],0x8a4ab0,0,13)},{rx:PI/2})}))}},
  poissons:{base(M,t){const c=0x5f8ea6,bac=0x86b0c0
    for(let i=0;i<6;i++)D9(M,mix(-.94,.94,i/5),.42,-.72,.365,.80,.065,i%2?c:pale(c,.18),{fade:.65});for(const f of [-1,1])D9(M,f*1.12,.42,-.26,.065,.80,.90,c,{fade:.65});D9(M,0,.42,.16,2.20,.80,.05,fonce(c,.2),{fade:.65})
    const bac9=fn=>M.at(0,.90,-.28,0,fn,{rx:-.30})
    bac9(()=>{P(M,0,-.02,0,2.42,.08,1.02,pale(c,.3),{r:.09,k:2,dessous:true});for(const f of [-1,1]){P(M,0,.07,f*.48,2.42,.14,.07,bac);P(M,f*1.18,.07,0,.07,.14,.91,bac)}craft.planche(M,0,.045,0,2.28,.09,.88,0xe6f4fa,0,{r:.05,b:.03,k:1})
     for(let i=0;i<11;i++)M.ball(mix(-1.06,1.06,(.5+i*.7549)%1),.092,mix(-.38,.38,(.5+i*.5698)%1),.100,.040,.085,i%3?0xf4fbff:0xcfe8f4,0,5,{ry:i})
     for(const [id,x,z,L,cap] of [[0,-.70,-.20,.72,.16],[1,.06,-.21,.60,-.12],[2,.76,-.20,.70,.10],[1,-.82,.19,.58,-.18],[2,-.10,.18,.70,.08],[0,.68,.20,.74,-.10]])bete(M,x,.095,z,cap,L,id)})
    for(const f of [-1,1])P(M,f*1.12,.66,.10,.065,.46,.24,c)},
   toit(M,t){const c=0x4f7a92,y=z=>mix(2.54,2.31,(.56-z)/1.30);for(const f of [-1,1]){pied(M,f*1.16,.56,2.55,c);pied(M,f*1.16,-.70,2.31,c)}barre(M,0,2.515,.56,2.62,c);barre(M,0,2.275,-.70,2.62,c)
    toile(M,(u,v)=>{const z=mix(.80,-1.02,v);return [mix(-1.42,1.42,u),y(z)+.035-.05*sin(PI*v)*sin(PI*u),z]},{colors:t,kind:'pointe',drop:.30});for(const [x,q,l] of [[-1.00,0xe8622c,.34],[-.78,0xf4efe2,.24],[1.00,0xe8622c,.30]]){M.cyl(x,2.24-l/2,-.74,.008,.008,l,0xd8c49a,0,4);M.ball(x,2.24-l-.06,-.74,.075,.082,.075,q,0,8,{shade:.25});M.lathe(x,2.24-l-.06,-.74,[[.074,-.014],[.080,0],[.074,.014]],q===0xe8622c?0xf4efe2:0xe8622c,0,8)}
    enseigne(M,2.76,-.76,c,0xe4f2fa,()=>{M.ball(.025,.052,0,.165,.060,.090,0x3f86c4,0,13,{shade:.15});M.ball(.02,.060,-.030,.125,.050,.050,0xdff0fa,0,10);for(const s of [-1,1])M.ball(-.165,.050,s*.050,.068,.022,.034,0x2f6ca6,0,7,{ry:s*.75});M.ball(.115,.098,.028,.020,.016,.020,0x14202c,0,7);M.ball(.02,.060,.095,.060,.020,.035,0x2f6ca6,0,7)})}},
  choux:{base(M,t){const c=0x8a9a4c,roue=0xa8723e
    for(const f of [-1,1])M.at(f*1.13,.47,-.26,0,()=>{M.lathe(0,0,0,[[.385,-.045],[.455,-.045],[.470,-.030],[.470,.030],[.455,.045],[.385,.045],[.385,-.045]],roue,B3,16);for(let i=0;i<4;i++)M.at(0,0,0,i*PI/4,()=>M.cyl(0,0,0,.024,.024,.80,pale(roue,.2),B3,5,{rx:PI/2}));M.lathe(0,-.08,0,[[.070,0],[.095,.03],[.095,.13],[.070,.16],[0,.16]],fonce(roue,.15),B3,10)},{rz:PI/2})
    M.cyl(0,.47,-.26,.040,.040,2.20,0x55505a,0,7,{rz:PI/2});P(M,0,.60,-.26,2.02,.08,1.00,fonce(c,.12),{dessous:true});for(const f of [-1,1]){P(M,0,.79,-.26+f*.50,2.06,.34,.06,f<0?c:fonce(c,.1),{rx:f*.14});P(M,f*1.01,.79,-.26,.06,.34,.98,pale(c,.12),{rz:-f*.14})}
    for(const x of [-.62,.62])P(M,x,.79,-.800,.11,.36,.05,pale(c,.3),{rx:-.14});for(const x of [-.80,.80])M.cyl(x,.28,.14,.045,.050,.56,fonce(roue,.1),B3,7)
    const chou=(x,y,z,r,q,n=4)=>{const v=q===0x9a6a9e;M.ball(x,y+r*.80,z,r*.82,r*.78,r*.82,mixColor(q,v?0xe6c4ea:0xeaf6b8,.45),0,10,{shade:.2});for(let i=0;i<n;i++){const a=PI+(i-(n-1)/2)*(n>3?tau/n:1.15)+x*.6;M.ball(x+sin(a)*r*.44,y+r*.60,z+cos(a)*r*.44,r*.70,r*.68,r*.36,mixColor(q,v?0x5f3a6a:0x4f7a34,i%2*.28),0,9,{ry:a,rx:.30,shade:.35})}}
    for(const [x,z,i] of [[-.68,-.46,0],[0,-.50,1],[.68,-.46,2],[-.68,-.04,3],[0,0,4],[.68,-.04,5]])chou(x,.72,z,.262,[0x8fc05a,0x7fb04c,0x9a6a9e][i%3],i>2?0:3);for(const [x,z,i] of [[-.34,-.27,1],[.34,-.27,0]])chou(x,1.02,z,.250,[0x8fc05a,0xa4cc68][i])},
   toit(M,t){const c=0x8a6236;for(const f of [-1,1]){pied(M,f*1.30,.46,2.36,c,.085);pied(M,f*1.30,-.66,2.21,c,.085)}barre(M,0,2.325,.46,2.82,c,.038);barre(M,0,2.175,-.66,2.82,c,.038)
    toile(M,(u,v)=>{const z=mix(.78,-1.00,v);return [mix(-1.48,1.48,u),mix(2.455,2.215,v)+.035-.10*sin(PI*u)*sin(PI*v),z]},{colors:t,lanes:7,drop:.22});enseigne(M,2.67,-.74,c,0xf3ecca,()=>{M.ball(0,.055,0,.135,.065,.130,0xc4e07c,0,12,{shade:.15});for(let i=0;i<5;i++){const a=i*tau/5;M.ball(.095*sin(a),.045,.095*cos(a),.098,.040,.056,i%2?0x6fa544:0x82b850,0,8,{ry:a})}})}},
  pots:{base(M,t){const c=0xa2784a,T9=[0xc2683f,0xd68a5a,0x3f97a6,0xe8c25a,0x5aa878],L1=[[.115,0],[.150,.06],[.158,.15],[.120,.25],[.100,.29],[.135,.32],[.120,.335],[.085,.31]],L2=[[.09,0],[.13,.03],[.185,.12],[.195,.17],[.180,.185],[.150,.15]]
    for(const [y,z,d] of [[.44,-.44,.44],[.80,-.06,.42],[1.16,.30,.40]]){P(M,0,y-.035,z,2.06,.07,d,pale(c,.3),{dessous:true});for(const x of [-.86,.86])P(M,x,(y-.07)/2,z,.10,y-.07,d*.72,c,{fade:.65})}for(const [y,z] of [[.22,-.28],[.60,.12]])D9(M,0,y,z,1.66,.30,.045,fonce(c,.1))
    for(const [x,i,L] of [[-.70,2,L2],[-.24,0,L1],[.24,3,L2],[.70,1,L1]])cruche(M,x,.44,-.46,1,T9[i],L===L1?pick([0xf4e6c8,0x2f6f86],i):null,{L});for(const [x,i] of [[-.66,1],[0,4],[.66,2]])cruche(M,x,.80,-.06,.92,T9[i],0xf4e6c8,{anse:true,ry:-.7});for(const [x,i,L] of [[-.64,3,L1],[0,0,L2],[.64,4,L1]])cruche(M,x,1.16,.30,1.05,T9[i],null,{L})
    for(const f of [-1,1])cruche(M,f*1.16,.0,-.56,1.50,f<0?0xb85f38:0xc9754a,0xf0d9ae)},
   toit(M,t){const c=0x9a7040;for(const f of [-1,1]){pied(M,f*1.20,.58,2.46,c);pied(M,f*1.20,-.16,2.06,c,.085);perche(M,[f*1.20,2.02,-.24],[f*1.20,2.02,.60],.034,c)}barre(M,0,2.44,.58,2.74,c);barre(M,0,2.18,-.92,2.74,c)
    for(const f of [-1,1])M.strand([[f*1.20,1.60,-.17],[f*1.20,1.84,-.42],[f*1.20,2.15,-.90]],()=>.030,c,B3,6)
    toile(M,(u,v)=>{const z=mix(.60,-.94,v);return [mix(-1.30,1.30,u),mix(2.50,2.235,v)-.24*sin(PI*v)*(.55+.45*sin(PI*u)),z]},{colors:t,lanes:6,drop:.16,bas:4});enseigne(M,2.62,-.90,c,0xe6f1ea,()=>M.at(0,.045,-.155,0,()=>{M.lathe(0,0,0,[[.065,0],[.105,.05],[.118,.11],[.095,.19],[.058,.23],[.055,.255],[.080,.285],[0,.285]],0xc2683f,0,13);M.lathe(0,0,0,[[.117,.090],[.124,.10],[.124,.125],[.114,.137]],0xf4e6c8,0,13)},{rx:PI/2}))}},
  epices:{base(M,t){const c=0xb4683a,E9=[0xe8a02c,0xc23a22,0x8a4a26,0xf0d060,0x6f8f3a,0xd8642c],sac=(x,z,r,q,y=0)=>{M.lathe(x,y,z,[[r*.80,0],[r*1.04,r*.22],[r*1.08,r*.75],[r*.96,r*1.22],[r*1.12,r*1.34],[r*1.16,r*1.46],[r*1.00,r*1.52],[r*.90,r*1.40]],0xd8be8c,G.toile,12,{fade:.75});M.lathe(x,y,z,[[r*.94,r*1.36],[r*.80,r*1.52],[r*.40,r*1.90],[r*.10,r*2.14],[0,r*2.16]],q,0,12)}
    craft.planche(M,0,.43,-.10,2.20,.70,.66,c,B3,{r:.10,b:.03,k:2,fade:.7});P(M,0,.825,-.10,2.38,.09,.84,pale(c,.35),{r:.09,k:2,dessous:true});
    for(const [x,i] of [[-.84,0],[-.02,1],[.80,2]])sac(x,-.64,.235,E9[i]);for(const [x,i] of [[-.80,3],[-.27,4],[.27,5],[.80,1]]){M.lathe(x,.87,-.10,[[.10,0],[.12,.03],[.205,.10],[.215,.125],[.190,.125]],i%2?0x3f97a6:0xf0e2c4,0,12);M.lathe(x,.87,-.10,[[.190,.105],[.120,.165],[.030,.245],[0,.25]],E9[i],0,11)}},
   toit(M,t){const c=0xa05a30,X=1.34,Z=.94,z0=-.10;for(const f of [-1,1])for(const z of [.56,-.74])pied(M,f*1.16,z,2.20,c);for(const z of [.56,-.74])barre(M,0,2.17,z,2.62,c,.038);for(const f of [-1,1])perche(M,[f*1.16,2.17,.62],[f*1.16,2.17,-.80],.036,c)
    const rim=u=>{const s=(u%1)*4,i=min(3,floor(s)),k=s-i,q=[[-X,-Z],[X,-Z],[X,Z],[-X,Z]],a=q[i],b=q[(i+1)%4];return [mix(a[0],b[0],k),2.20,z0+mix(a[1],b[1],k)]};toile(M,(u,v)=>{const e=rim(1-u);return [e[0]*v,mix(2.98,e[1],v)-.14*sin(PI*v)**1.0,mix(z0,e[2],v)]},{lanes:12,colors:t,drop:.20,kind:'pointe',bas:3});M.lathe(0,2.94,z0,[[.075,0],[.085,.04],[.045,.08]],c,B3,10);M.ball(0,3.075,z0,.070,.080,.070,0xf0b445,0,10)
    enseigne(M,2.58,-.98,c,0xfbe6bd,()=>{M.strand([[-.10,.050,.100],[-.055,.064,.060],[.010,.068,-.005],[.085,.056,-.060],[.150,.040,-.085]],u=>.056*(1-u)**.55*min(1,.5+u*6)+.004,0xd8301f,0,9);M.ball(-.112,.056,.112,.050,.034,.040,0x6fa544,0,8,{ry:.8});M.strand([[-.125,.060,.125],[-.155,.066,.165],[-.150,.066,.195]],()=>.013,0x5a8a3a,0,6)})}}})
 const matiere=()=>typeof terrasses==='object'&&terrasses.matiere||undefined,pose=(M,n,parent,abri=false)=>{M.glaze?.(n,(x,y)=>mix(.70,1,ease(clamp(y/.55))));const m=M.build(parent,{material:matiere()}),F=m.geometry.attributes.fx,[i0,i1]=abri?[0,F.count]:M.secs37||[0,0];for(let i=i0;i<i1;i++)if(F.getY(i)===0)F.setY(i,.004);return m}
 A.monter=s=>{const k=A.metiers[s.kind],t=trades[s.kind].toile;if(!k)return
  for(const g of [s.base,s.roof])for(const o of [...g.children]){g.remove(o);o.geometry?.dispose()}for(const o of [...s.g.children])if(o!==s.base&&o!==s.roof){s.g.remove(o);o.geometry?.dispose()}
  const B=new Mason();k.base(B,t);pose(B,0,s.base,true);
  const H=new Mason();k.toit(H,t);pose(H,0,s.roof);A.poids[s.kind]=[B.idx.length/3,H.idx.length/3]}
 const ancien=dressStall
 dressStall=function(kind,x,z){
  if(!A.on||R.software||!layered||!A.metiers[kind])return ancien(kind,x,z)
  const h=atan2(x,z),g=group(dressing.marche.g,x,0,z),base=group(g),roof=group(g);g.rotation.y=h
  const s={x,z,h,g,base,roof,kind,c:trades[kind].fruits,hp:2,up:true,shake:0,by:-1,fall:0,feet:[-.58,.58].map(u=>({x:x+u*cos(h),z:z-u*sin(h)}))};if(layout==='marche')A.monter(s);else A.attente.push(s);stalls.push(s);return s}
 A.finir=function*(){while(A.attente.length){A.monter(A.attente.shift());yield}if(!A.taille){A.taille=true;etaler(A.alleger(),'étals de la cour')}}
 listeners.push(name=>{if(name==='round'&&layout==='marche')for(const _ of A.finir());})
 const volumes=function*(){for(const s of stalls)for(const g of [s.base,s.roof])if(g.children[0])yield [g.children[0],s]}
 A.alleger=function*(){const F=typeof fins14==='object'&&fins14.outils,calme=()=>!coulisses.pret||paused||!!stage||!!veiled;if(!F||typeof degrossir14!=='function')return
  for(const [m] of [...volumes()]){const g=m.geometry;if(m.userData.fins37||!g.index||g.index.count<1200)continue;const it=degrossir14(g,A.paliers.map(e=>[60,e]),{traits:F.traitsDe(g)});let r;for(;;){while(!calme())yield 'attend';r=it.next();if(r.done)break;yield}if(m.parent)m.userData.fins37=[g,...r.value.map(I=>F.variante(g,I))];yield}}
 listeners.push(name=>{if(name!=='draw'||layout!=='marche'||roam?.active)return;const {x,z}=camera.position;for(const [m,s] of volumes()){const f=m.userData.fins37;if(!f)continue;const g=f[hypot(s.x-x,s.z-z)>A.loin?1:0];if(m.geometry!==g)m.geometry=g}})
 A.ombre=f=>{if(layout!=='marche')return f();const L=[];for(const [m] of volumes()){const q=m.userData.fins37;if(q){L.push(m,m.geometry);m.geometry=q[2]}}try{return f()}finally{for(let i=0;i<L.length;i+=2)L[i].geometry=L[i+1]}}
 if(!R.software&&layered&&stalls.length)for(const s of stalls)A.monter(s)
}
//@@ maree.js
'use strict'
const eau9={goutte:[.80,.93,.99],or:[1,.82,.36],tic:0,prochain:4,sauteur:null,ombres:null,banc:[]}
const houle9=(x,z)=>{const T9=airs.uTime.value,k=1-ease((hypot(x-44,z-68)-14)/46);return seaLevel+k*(.030*sin(x*.52+T9*.9)+.028*sin(z*.63-T9*.72+x*.21)+.016*sin(x*1.1+z*.9+T9*1.3))}
const goutte9=(x,y,z,n,v,haut,{taille=.022,teinte=eau9.goutte,vie=.55,genre=5}={})=>{const G=fumees.grain;if(!G)return;for(let i=0;i<n;i++){const a=Math.random()*tau,s=v*(.3+.7*Math.random()),w=toWorld(x+.06*sin(a),z+.06*cos(a)),q=toWorld(x+sin(a),z+cos(a)),o=toWorld(x,z);G(genre,w.x,y,w.z,taille*(.6+.9*Math.random()),.9,vie*(.7+.6*Math.random()),(q.x-o.x)*s,haut*(.45+.75*Math.random()),(q.z-o.z)*s,teinte)}}
const cercle9m=(x,z,taille=.9,force=.55,vie=1.1)=>{const w=toWorld(x,z);fumees.grain?.(6,w.x,houle9(x,z)+.03,w.z,taille,force,vie,0,0,0,[.86,.96,1])}
const gerbe9=(x,z,k=1)=>{goutte9(x,houle9(x,z)+.03,z,floor(9*k)+4,.75*sqrt(k),1.9*sqrt(k),{taille:.026});cercle9m(x,z,.75*k+.35);later(()=>cercle9m(x,z,1.25*k+.4,.35,1.4),140)}
const taille9={sardine:.80,maquereau:.94,rouget:.94,dorade:.92,bar:1.10,homard:.90,poulpe:.76,botte:.52,calmar:1.04,raie:1.06,lune:1.02,espadon:1.82},longueur9=id=>especes9[id]?.L||sculpteurs9[id]?.L||.7
const lutte9=id=>mix(1.42,.95,clamp((taille9[id]-.8)/1))
const grandeur9=(id,cm)=>{const f=fishes[id];return taille9[id]*mix(.92,1.16,clamp((cm-f.size[0])/max(1,f.size[1]-f.size[0])))}
const peche9={
 ferre(p){this.lache(p);const g=group(town),b=bete9(p.id);b.scale.setScalar(taille9[p.id]*lutte9(p.id)/longueur9(p.id));g.add(b);p.bete=g;p.chair=b;p.bond=null;p.repit=.5;p.ph9=0;p.cote=1;p.eau9=0;gerbe9(p.x,p.z,1);foley(760,260,.3,.16)},
 lache(p,fuite=false){if(!p.bete)return;if(fuite){const q=p.bete.position;gerbe9(q.x,q.z,.8);foley(620,220,.28,.12);const o=eau9.banc[0];if(o)Object.assign(o,{x:q.x,z:q.z,h:p.bete.rotation.y,v:4.6,peur:2.2,but:null})}town.remove(p.bete);p.bete=p.chair=null},
 suit(p,d,x,y,z,tip){
  if(!p.bete)return [x,y,z];const b=p.bete,u=p.chair.userData,D=taille9[p.id]*lutte9(p.id),F9=p.force,vers=atan2(-(tip.x-x),-(tip.z-z)),T9=p.time;p.repit-=d
  if(!p.bond&&p.repit<0){p.bond={u:0,T:.62+.16*F9,h:.42+.62*F9*(.6+.6*Math.random()),r:(Math.random()<.5?-1:1)*(.5+.7*Math.random())};p.repit=1.0+1.5*Math.random();gerbe9(x,z,.7+.5*F9);foley(980,340,.22,.12)}
  let h=0,tang=0,roul=.42*sin(T9*6.1);if(p.bond){const q=p.bond;q.u+=d/q.T;h=q.h*sin(PI*min(1,q.u));tang=.95*Math.cos(PI*min(1,q.u));roul=q.r*sin(PI*min(1,q.u));if(q.u>=1){p.bond=null;gerbe9(x,z,1+.5*F9);foley(560,180,.3,.17)}}
  const vif=p.bond?1:.72,cap=vers+(.85*sin(T9*(2.2+1.5*F9))+.35*sin(T9*5.3))*(p.bond?.5:1);p.ph9+=d*(15+13*F9)*vif;u.vie.set(p.ph9,.30*vif+.12*p.tension,.55*sin(T9*(5+4*F9))*vif,.55+.45*sin(T9*9))
  b.rotation.order='YXZ';b.rotation.set(tang,cap,roul);b.position.set(x+sin(cap)*D*.42,houle9(x,z)-.035-.05*D+h,z+cos(cap)*D*.42);u.eclat.value=.45+(p.bond?.55:0)
  p.eau9-=d;if(p.eau9<0){p.eau9=p.bond?.035:.10;const e=(Math.random()-.3)*D*.6;goutte9(b.position.x+sin(cap)*e,b.position.y+.04,b.position.z+cos(cap)*e,p.bond?2:3,.55,p.bond?.5:1.35,{taille:.019});if(!p.bond&&Math.random()<.35)cercle9m(x,z,.6+.4*F9,.4)}
  return [x,b.position.y+.05,z]
 },
 prise(p,cm){
  const D=grandeur9(p.id,cm),depart=p.bete?p.bete.position.clone():V(p.x,seaLevel,p.z);this.lache(p);const g=group(town),b=bete9(p.id);b.scale.setScalar(D/longueur9(p.id));g.add(b);g.userData={b,D,depart,rare:!!fishes[p.id].when||p.id==='espadon',goutte:0,ph:0};
  gerbe9(depart.x,depart.z,1.5);later(()=>typeof curieuse9==='function'&&curieuse9(here.x,here.z),900)
  if(g.userData.rare)for(const [i,f] of [659,880,1046,1318].entries())later(()=>tone(f,f*1.004,.34,'triangle',.05),260+i*110);return g
 },
 montre(p,d,g){
  const o=g.userData,u=o.b.userData,T9=p.time,D=o.D,w=toTown(a.x-sin(a.h)*.74,a.z-cos(a.h)*.74),sol=ground(here.x,here.z),k=ease(T9/.52),face=a.h-gateAngle+PI/2,bas={poulpe:.06,botte:-.06,raie:.06}[p.id]||0,penche={raie:-1.05,homard:-.65,calmar:-.12}[p.id]||0
  const tour=ease((T9-1.9)/1.1),q=tour*(.56+.20*sin(max(0,T9-3)*.55)),e=T9<.5?1:Math.exp(-((T9-.5)%2.7)*3)*(T9<9?1:.55);o.ph+=d*(5+25*e);u.vie.set(o.ph,(.055+.27*e)*(['poulpe','calmar'].includes(p.id)?.8:1),.42*e*sin(T9*19),.30+.30*sin(T9*4.6)+.35*e)
  g.rotation.order='YXZ';g.position.set(mix(o.depart.x,w.x,k),mix(o.depart.y,sol+1.00+bas+.03*D+.010*sin(t*3.1),k)+1.15*sin(PI*k)*(1-k*.35)*(k<1?1:0),mix(o.depart.z,w.z,k)-1.25*sin(PI*k)*(k<1?1:0));g.rotation.set(.05*e*sin(T9*23),face-q+(1-k)*4.2,.10*sin(T9*21)*e+penche*k+(1-k)*1.2)
  u.eclat.value=ease(T9/.6)*(lens.night>.4?1.25:.95)
  o.goutte-=d;if(o.goutte<0&&T9<5){o.goutte=T9<.55?.018:.05+.05*T9;const s=(Math.random()-.5)*D*.8,h=g.rotation.y;goutte9(g.position.x+sin(h)*s,g.position.y-.04*D,g.position.z+cos(h)*s,T9<.55?3:1+floor(3*e),.35+.9*e,.25+1.3*e,{taille:.019});if(o.rare&&T9<3.4&&Math.random()<.6)goutte9(g.position.x+sin(h)*s,g.position.y+.05,g.position.z+cos(h)*s,2,.8,.9,{genre:4,taille:.012,teinte:eau9.or,vie:.7})}
 }}
function silhouette9(){
 const P=[],E=[],I=[],put=(x,z,q,r)=>{P.push(x,0,z);E.push(q,r);return P.length/3-1},prof=[[0,.004],[.05,.040],[.14,.074],[.28,.092],[.42,.086],[.58,.062],[.74,.034],[.86,.016],[.90,.020],[.96,.060],[1,.082]];let a=null
 for(const [q,w] of prof){const z=q-.42,r=[put(-w,z+(q>.95?.02:0),q,1),put(0,z-(q>.95?.05:0),q,0),put(w,z+(q>.95?.02:0),q,1)];if(a)for(const [i,j] of [[0,1],[1,2]])I.push(a[i],r[i],a[j],a[j],r[i],r[j]);a=r}
 for(const s of [-1,1]){const o=put(s*.070,-.17,.25,.2),b=put(s*.19,-.02,.33,1),c=put(s*.082,-.06,.36,.5);I.push(o,b,c)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('trait',new T.Float32BufferAttribute(E,2));g.setIndex(I);return g
}
quarter='large'
works.push(()=>{
 for(let i=0;i<13;i++)eau9.banc.push({x:53+i%5*2.1,z:69+i*1.3%15,h:i*1.7,v:.5,s:.42+.09*(i*2.7%5),ph:i,am:.1,co:0,but:null,peur:0,luit:0,vu:1,t:i*.4,leurre:0});if(R.software)return
 const n=eau9.banc.length,g=silhouette9(),m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uTime:airs.uTime,uNight:airs.uNight,uDusk:airs.uDusk},
  vertexShader:`attribute vec2 trait;attribute vec4 vie;varying vec2 q9;varying float e9,v9;uniform float uTime;
  void main(){vec3 p=position;float q=trait.x,u=q-.32;p.x+=vie.y*(.10-.34*q+.98*q*q)*sin(5.6*q-vie.x)+vie.z*u*abs(u)*.95;vec4 w=instanceMatrix*vec4(p,1.);float k=smoothstep(60.,14.,distance(w.xz,vec2(44.,68.)));
   w.y+=.014+k*(.030*sin(w.x*.52+uTime*.9)+.028*sin(w.z*.63-uTime*.72+w.x*.21)+.016*sin(w.x*1.1+w.z*.9+uTime*1.3));w.xz+=vec2(sin(uTime*2.1+w.z*4.),cos(uTime*1.7+w.x*4.))*.016;q9=trait;e9=max(0.,vie.w);v9=vie.w<0.?1.+vie.w:1.;gl_Position=projectionMatrix*viewMatrix*modelMatrix*w;}`,
  fragmentShader:`varying vec2 q9;varying float e9,v9;uniform float uNight,uDusk;
  void main(){float r=q9.y,a=smoothstep(1.,.25,r);vec3 c=mix(mix(vec3(.004,.050,.085),vec3(.03,.04,.10),uDusk*.6),vec3(.05,.34,.46),uNight*.85);a*=mix(.80,.48,uNight);
   float l=e9*smoothstep(.95,.15,r)*smoothstep(.0,.2,q9.x)*smoothstep(.95,.6,q9.x);c=mix(c,mix(vec3(.72,.90,.96),vec3(.35,1.,.95),uNight),l);a=max(a,l*.85)*v9;if(a<.01)discard;gl_FragColor=vec4(c,a);
   #include <colorspace_fragment>
  }`})
 g.setAttribute('vie',new T.InstancedBufferAttribute(new Float32Array(n*4),4));g.attributes.vie.setUsage(T.DynamicDrawUsage);const o=new T.InstancedMesh(g,m,n);o.frustumCulled=false;o.renderOrder=1;o.userData.dry=true;town.add(o);eau9.ombres=o;rangerBanc19()
})
const eauLibre=(x,z)=>x>49.5&&x<67&&z>63&&z<87.5&&!(x<52.2&&z>73.3&&z<78.7)
function nageOmbres(d){
 const p=pastime?.kind==='peche'?pastime:null,leurre=p&&['attente','touche'].includes(p.state)?p:null
 for(const [i,b] of eau9.banc.entries()){
  b.t-=d;b.peur=max(0,b.peur-d);b.luit=max(0,b.luit-d*2.6)
  if(leurre&&b.leurre){const L=hypot(leurre.x-b.x,leurre.z-b.z);b.but=[leurre.x+.42*sin(t*.9+i*2),leurre.z+.42*cos(t*.9+i*2)];if(L<.7&&b.t<0){b.t=.6+Math.random()*1.3;b.v=-.5;b.luit=.5}}
  else if(!b.but||b.t<0||hypot(b.but[0]-b.x,b.but[1]-b.z)<.5){let n=0,x,z;do{const a9=Math.random()*tau,q=1.5+Math.random()*4.5;x=b.x+q*sin(a9);z=b.z+q*cos(a9)}while(!eauLibre(x,z)&&n++<14);b.but=eauLibre(x,z)?[x,z]:[57,71+i%8];b.t=2.5+Math.random()*4;if(Math.random()<.35)b.luit=.9}
  const off=angleDiff(atan2(-(b.but[0]-b.x),-(b.but[1]-b.z)),b.h),va9=b.peur?3.8*min(1,b.peur):leurre&&b.leurre?.75:.42+.25*sin(t*.6+i);b.v=mix(b.v,va9,min(1,d*(b.peur?7:2)));const r=clamp(off,-1,1)*(b.peur?1.2:1.9);b.h+=r*d;b.co=mix(b.co,clamp(r*.42,-.7,.7),min(1,d*4));b.am=mix(b.am,.09+.10*min(2.4,abs(b.v)),min(1,d*5));b.ph+=d*(3.2+6.4*abs(b.v))
  const nx=b.x-sin(b.h)*b.v*d,nz=b.z-cos(b.h)*b.v*d;if(eauLibre(nx,nz)||!eauLibre(b.x,b.z)){b.x=nx;b.z=nz}else{b.h+=2.4*d;b.but=null}
 }
}
function plouf9(x,z){const L=[...eau9.banc].sort((p,q)=>hypot(p.x-x,p.z-z)-hypot(q.x-x,q.z-z));L.forEach((b,i)=>{b.leurre=i<3?1:0;if(hypot(b.x-x,b.z-z)<2.2){b.peur=.7;b.but=[b.x*2-x,b.z*2-z]}});gerbe9(x,z,.45)}
function viePort(d){
 if(!eau9.ombres?.visible||here.x<34||roomNow)return;nageOmbres(d)
 const E=eau9;E.prochain-=d;if(E.prochain<0&&!E.saut){E.prochain=9+Math.random()*15;let n=0,x,z;do{x=53+Math.random()*9;z=66+Math.random()*19}while((hypot(x-(pastime?.x||0),z-(pastime?.z||0))<2.4||abs(z-76)<3&&x<54)&&n++<20);const id=lens.night>.5?'lune':Math.random()<.6?'sardine':'maquereau';if(!E.sauteurs)E.sauteurs={};let g=E.sauteurs[id];if(!g){g=E.sauteurs[id]=vivant9(id==='lune'?'sardine':id,{fin:1});g.scale.setScalar(.62);town.add(g)}g.visible=true;E.saut={g,x,z,h:Math.random()*tau,u:0};gerbe9(x,z,.7);if(nearPlayer(x,z)<14)foley(880,320,.18,.06)}
 if(E.saut){const s=E.saut,k=s.u+=d/.86,L=1.25;s.g.rotation.order='YXZ';s.g.position.set(s.x-sin(s.h)*L*k,seaLevel-.08+.82*sin(PI*min(1,k)),s.z-cos(s.h)*L*k);s.g.rotation.set(1.05*Math.cos(PI*min(1,k)),s.h,.8*sin(PI*k));s.g.userData.vie.set(k*22,.26,.25*sin(k*9),0);s.g.userData.eclat.value=.6;if(Math.random()<d*40)goutte9(s.g.position.x,s.g.position.y,s.g.position.z,1,.3,.2,{taille:.015});if(k>=1){s.g.visible=false;gerbe9(s.x-sin(s.h)*L,s.z-cos(s.h)*L,.8);if(nearPlayer(s.x,s.z)<14)foley(560,190,.22,.07);E.saut=null}}
}
const marque9=new T.Object3D()
function dessineOmbres(){if(eau9.ombres?.visible&&here.x>=34)rangerBanc19()}
function rangerBanc19(){const o=eau9.ombres,A=o.geometry.attributes.vie;eau9.banc.forEach((b,i)=>{marque9.position.set(b.x,seaLevel,b.z);marque9.rotation.set(0,b.h,0);marque9.scale.setScalar(b.s*1.9);marque9.updateMatrix();o.setMatrixAt(i,marque9.matrix);A.setXYZW(i,b.ph%tau,b.am,b.co,b.luit>.02?min(1,b.luit*1.4):0)});o.instanceMatrix.needsUpdate=true;A.needsUpdate=true}
{const avant=liveFolk;liveFolk=d=>{avant(d);if(here.x>-14&&!roomNow)viePort(d)}}
listeners.push(name=>{if(name==='draw'&&roam.active&&!roomNow)dessineOmbres()})
function vivier9(v,list){
 const eau=new T.Mesh(new T.BoxGeometry(1.36,.7,.5),new T.MeshBasicMaterial({color:0x7fd0e6,transparent:true,opacity:.26,depthWrite:false}));eau.renderOrder=2;v.add(eau)
 list.forEach((k,i)=>{const f=vivant9(k,{fin:1}),L={dorade:.34,rouget:.36,bar:.40,lune:.34,raie:.36,poulpe:.30,calmar:.38,sardine:.26,maquereau:.33}[k]||.32;f.scale.setScalar(L/longueur9(k));f.userData.eclat.value=.35;v.add(f);tank.push({f,i,k,L,ph:i*2,x:0,z:0,h:0})})
}
function nage9(){
 for(const o of tank){const {f,i,k,L}=o;if(!f.userData.vie){const h=t*(.5+.12*i)+i*1.7;f.position.set(.46*sin(h),-.16+.13*i,.1*cos(h*1.3));continue}
  if(k==='poulpe'){f.position.set(i%2?.44:-.44,-.335+.10*L,.02);f.rotation.y=(i%2?1:-1)*(1.1+.3*sin(t*.3));f.userData.vie.set(t*2.1,.16+.08*sin(t*.7),0,0);continue}
  const w=({raie:.34,lune:.26,calmar:.42}[k]||.46+.07*i)*(i%2?1:-1),A=.66-L*.62,B=.22-L*.32,h=t*w+i*1.7,y=k==='raie'?-.24:[-.02,.14,-.16,.05][i%4]+.03*sin(t*.8+i*2),x=A*sin(h),z=B*sin(h*2+.6)*.9,vx=A*Math.cos(h)*w,vz=B*Math.cos(h*2+.6)*2*w*.9;
  const cap=atan2(-vx,-vz),q=angleDiff(cap,o.h),lent=min(1,(t-(o.t??t-.016))*3.4);o.t=t;o.h+=q*lent;f.position.set(x,y,z);f.rotation.set(0,o.h,clamp(-q*.25,-.25,.25));f.userData.vie.set(t*(k==='raie'?2.6:5.2)+i,k==='raie'?.16:.12+.10*min(1,abs(q)),clamp(q*.5,-.6,.6),.10+.10*sin(t*2.4+i))}
}
{const especeDe=c=>({0x2f6f8a:'maquereau',0xd9705a:'rouget',0x8a93a0:'bar',0x8fa9bd:'sardine',0x7f9db0:'dorade',0x6a7884:'sardine'})[c],bois=craft.fish
 craft.fish=(M,x,y,z,ry,L=.3,c=0x7f9db0,o={})=>{const id=o.espece||especeDe(c);return id?couche9(M,id,x,y-L*.1,z,ry,L*1.12,{...o,grille:c===0x6a7884}):bois(M,x,y,z,ry,L,c,o)}}
if(!R.software)coulisses.file.push(()=>{if(typeof aisance==='object')aisance.figurants.push(()=>vivant9('sardine',{fin:0}),()=>new T.Mesh(geo9('sardine',0),nacre9()))})
//@@ faubourg.js
'use strict'
{
 const avant=quarter;quarter='faubourg'
 const arriere=(M,w,h,r,{low=2.85,bois=oak,volet=null,fleur=null,style=0,porte=null,X=0,fenetre=null,pierre=0xcbb496,layer=grain.pierre,rez=true}={})=>{
  const n=max(1,Math.round((h-low)/2.6)),up=(h-low)/n
  if(rez){
   M.box(0,low/2,-.03,w+.08,low,.1,pierre,layer,{skip:'bu',fade:.66,dim:.84});M.box(0,.27,-.07,w+.18,.54,.2,0xa99078,grain.pierre,{skip:'bu',fade:.6})
   for(const s of [-1,1])for(let j=0;j<6;j++)M.box(s*(w/2-.1),.55+(low-.6)*(j+.5)/6,-.05,.32+(j%2)*.07,(low-.6)/6-.02,.13,limestone,grain.pierre,{skip:'b'})
   M.box(0,low+.03,-.11,w+.14,.22,.26,bois,grain.bois,{skip:'b'})
   if(porte!==null)M.at(0,0,-.05,0,()=>craft.door(M,X,.98,2.05,porte,r,{arch:style%2===0,lamp:true}))
   if(fenetre!==null)M.at(0,0,-.075,0,()=>craft.window(M,fenetre,1.62,.86,.92,r,{stone:true,shutter:volet,box:fleur}))
  }
  for(let f=1;f<n;f++)M.box(0,low+.07+f*up,-.1,w+.12,.17,.22,bois,grain.bois,{skip:'b'})
  for(let f=0;f<n;f++)M.at(0,0,-.02,0,()=>craft.frames(M,w,low+.14+f*up,up-.14,r,{wood:bois,shutter:volet,flower:f===0?fleur:null,style:style+f}))
 }
 const bucher=(M,x,k=6)=>{for(let i=0;i<4;i++)for(let j=0;j<k-i;j++)M.cyl(x+(j-(k-1-i)/2)*.27,.15+i*.235,-.42,.13,.13,.62,[0xa88462,0x94725a,0xb58c64][(i+j)%3],grain.ecorce,7,{rx:PI/2});for(const s of [-1,1])M.box(x+s*(k*.135+.08),.55,-.42,.08,1.1,.08,oak,grain.bois)}
 const derriere=(phi,R,w,h,mur,tuile,o)=>chantier(M=>{const r=dice(o.seed),D=5
  M.at(R*sin(phi),0,square.z+R*cos(phi),phi,()=>{
   M.at(0,0,D/2+.01,PI,()=>{
    arriere(M,w,h,r,{...o,X:-w*.2,fenetre:o.rez===false?null:w*.24})
    const q=craft.roof(new Mason(),w,D,2.6,tuile,()=>.5,{n:3,caps:false})
    M.at(0,h,0,0,()=>{craft.gableWall(M,w,2.6,q,-.01,mur,1);const Y=q.at(0)-.3,x1=w*.24;M.box(0,.07,-.05,w,.15,.1,o.bois,3,{skip:'b'});M.box(0,Y/2,-.045,.13,Y,.08,o.bois,3,{skip:'b'})
     for(const s of [-1,1]){const y=q.at(x1/q.W)-.1;M.box(s*x1,y/2,-.045,.11,y,.08,o.bois,3,{skip:'b'})}M.box(0,Y*.55,-.05,w*.44,.12,.09,o.bois,3,{skip:'b'});M.cyl(0,Y*.27+.06,-.06,.34,.34,.06,o.bois,3,16,{rx:PI/2});M.cyl(0,Y*.27+.06,-.075,.25,.25,.05,0x6f7d92,0,16,{rx:PI/2,glow:1})})
    if(o.lierre)craft.ivy(M,o.lierre*w*.4,.2,1.3,h*.62,r,0xf3a6c0);if(o.buches)bucher(M,o.buches*w*.27)
   })
   if(o.devant!==false)M.at(0,0,-D/2-.05,0,()=>arriere(M,w,h,r,{...o,porte:null,fenetre:0,fleur:null,style:o.style+2}))
   for(const s of o.cotes||[])M.at(s*(w/2+.01),0,0,-s*PI/2,()=>arriere(M,D,h,r,{...o,porte:null,fenetre:o.rez===false?null:0,fleur:null,style:o.style+1}))
  })
 })
 const mur=palette.mur,toit=palette.toit
 derriere(-2.236,29.9,6.65,8.59,mur[3],toit[3],{seed:302,bois:0x4d3a33,volet:0x2f7391,fleur:0xe8483f,style:2,porte:0x28506f,cotes:[-1,1],lierre:1,buches:-1})
 derriere(-2,27.9,4.88,7.06,mur[4],toit[4],{seed:303,bois:0x6b3a2a,volet:0xa03c33,fleur:0xf6c244,style:0,porte:0xa03c33,cotes:[-1,1],lierre:-1,low:2.7,pierre:0xb56a4c,layer:grain.brique})
 derriere(-1.059,30.92,5.93,8.24,mur[1],toit[5],{seed:304,bois:0x5a3626,volet:0x2f7391,fleur:0xffffff,style:3,porte:0x3f7d5a,cotes:[-1,1],lierre:1,buches:1})
 derriere(-.824,30.66,6.04,10.46,mur[2],toit[1],{seed:305,bois:0x46505f,volet:0xd59a38,fleur:null,style:1,cotes:[-1,1]})
 derriere(-.353,27.06,4.61,10.12,mur[4],toit[0],{seed:307,bois:0x4d3a33,volet:0xa03c33,fleur:null,style:0,cotes:[-1]})
 derriere(-.588,31.07,5.39,8.64,mur[3],toit[4],{seed:306,bois:0x5a3626,volet:0x6d4b8a,fleur:null,style:2,cotes:[-1]})
 quarter='bourg'
 derriere(-2.471,28,6.76,9.66,mur[2],toit[0],{seed:301,bois:0x5a3626,volet:0x3f7d5a,fleur:null,style:1,cotes:[1]})
 derriere(-2.706,29.68,4.62,8.31,mur[1],toit[2],{seed:308,bois:0x5a3626,volet:0x2f7391,fleur:null,style:3,cotes:[-1,1]})
 quarter='sente'
 derriere(2.706,28.13,5.3,9.26,mur[3],toit[4],{seed:324,bois:0x55603f,volet:0x3f7d5a,fleur:0xf6c244,style:2,porte:0x3f7d5a,cotes:[-1,1],lierre:-1,buches:1,devant:false})
 derriere(2.471,31.84,6.5,10.69,mur[2],toit[2],{seed:325,bois:0x5a3626,volet:0xa03c33,fleur:0xffffff,style:3,porte:0x28506f,cotes:[-1,1],lierre:1,buches:-1,devant:false})
 quarter='hauts'
 const haut=(phi,R,w,h,m,t,seed,bois,volet,cotes)=>derriere(phi,R,w,h,mur[m],toit[t],{seed,bois,volet,fleur:null,style:seed%4,rez:false,devant:false,cotes})
 haut(.588,28.51,5.8,9.43,1,0,315,0x5a3626,0x2f7391,[1]);haut(.824,30.47,6.71,10.07,2,3,316,0x6b3a2a,0x3f7d5a,[-1,1]);haut(1.059,26.73,6.32,7,3,2,317,0x46505f,0xa03c33,[-1,1])
 haut(2,25.81,5.66,9.13,0,5,321,0x5a3626,0x6d4b8a,[-1,1]);haut(2.236,29.32,6.26,9.24,1,3,322,0x4d3a33,0x2f7391,[-1,1]);haut(2.471,31.84,6.5,10.69,2,2,323,0x46505f,0xd59a38,[-1,1])
 quarter='faubourg'
 const cour=(phi,w,d,rez,bois,volet,fleur,seed,flanc)=>chantier(M=>{const r=dice(seed),W=w+.17,h=rez+2.7;around(M,phi,()=>{
  M.at(0,0,d+.02,PI,()=>{if(stores.find(s=>s.phi===phi)?.murs?.haut==='gradins')for(const x of [-1,1])craft.window(M,x*w*.22,rez+1.5,.9,1.3,r,{stone:true,shutter:volet,box:x<0?0xf6c244:null});else arriere(M,W,h,r,{low:rez+.1,bois,volet,fleur,style:seed%4,rez:false});craft.window(M,-w*.24,1.7,.8,.9,r,{stone:true,shutter:volet});craft.door(M,w*.2,.98,2.05,volet,r,{arch:false,lamp:true})})
  if(flanc)M.at(flanc*(W/2+.03),0,d/2-.12,-flanc*PI/2,()=>{arriere(M,d+.24,h,r,{low:rez+.1,bois,volet,fleur,style:(seed+1)%4,rez:false});for(const s of [-1,1])craft.window(M,s*d*.24,1.75,.82,1,r,{stone:true,shutter:volet,box:s>0?fleur:null})})
 })})
 cour(-1.16,5.6,4.8,3.25,pick(palette.bois,21),0x6d4b8a,0xf59ab8,21,-1)
 cour(-1.97,4.9,4.8,3.25,pick(palette.bois,30),0x3f7d5a,0xf6c244,30,1)
 cour(-.84,5.2,5,2.95,0x46505f,0x28506f,0xf59ab8,7,0);cour(-2.3,5.6,4.8,3.25,pick(palette.bois,26),0xa03c33,null,26,0)
 chantier(M=>{const r=dice(88)
  for(const [a,b] of [[[-23.4,2.35,60.2],[-23.6,2.35,63]],[[-24.8,2.3,72.9],[-22.2,2.3,76]]]){for(const p of [a,b]){M.box(p[0],p[1]/2,p[2],.1,p[1]+.1,.1,0x7a4d2c,3,{fade:.6});M.box(p[0],p[1]-.02,p[2],.09,.09,.7,0x7a4d2c,3)}craft.laundry(M,a,b,r)}
  for(const [x,z] of [[-25.2,74.4],[-25.2,75.6],[-26.2,59.4],[-26.2,60.6]]){M.box(x,.09,z,1.5,.2,.8,0x7a5a40,grain.terre??0,{fade:.7});for(let i=0;i<5;i++)futaie.boule(M,x-.6+i*.3,.28+.04*(i%2),z+r(-.18,.18),.14,.15,.14,[0x7fae4a,0x5f8f3f,0x93b355][i%3],5)}
  for(const [x,z] of [[-26.9,72.3],[-27,73.3]]){M.box(x,.3,z,.5,.08,.5,0x7a4d2c,3);M.lathe(x,.34,z,[[.24,0],[.27,.16],[.24,.36],[.14,.5],[0,.55]],0xe0bd6a,9,11);M.cyl(x-.24,.46,z,.05,.05,.04,0x2a2430,0,8,{rz:PI/2})}
  craft.tree(M,-22.2,60.3,.74,r,0x86ad4e,0xf7c6d8,false);craft.tree(M,-26.6,76.4,.7,r,0x74a046,0xf6e7a0,false)
 })
 quarter=avant
}
//@@ gestes.js
'use strict'
const gestes={
 plongeant:{name:'Plongeant',d:1.42,at:[.47,.6],dmg:1.4,reach:0,arc:.74,push:1.1,sway:1,guard:1.6,step:[.4,.56,3.3],trail:[.4,.62]},
 fauche:{name:'Fauche',d:1.2,at:[.42,.58],dmg:1.1,reach:.08,arc:.5,push:.8,sway:0,guard:1.1,step:[.3,.54,2.8],trail:[.38,.62]},
 revers:{name:'Revers',d:1.16,at:[.4,.57],dmg:1.1,reach:.1,arc:.36,push:1.25,sway:0,guard:1,step:[.28,.52,3.4],trail:[.36,.6]},
 appuye:{name:'Appuyé',d:1.5,at:[.38,.54],dmg:1.3,reach:0,arc:.7,push:1.2,sway:1,guard:1.7,step:[.3,.46,5.4],trail:[.32,.56],hold:.3},
 tete:{name:'Tête',d:1.35,at:[.42,.58],dmg:1,reach:.05,arc:.6,push:1.7,sway:1,guard:1,step:[.3,.52,3.6],trail:[2,2]}}
const styles=['','plongeant','fauche','revers','appuye','tete']
const masters={
 hands:{name:'Uppercut',pose:'uppercut',reach:.05,step:4.2},
 sword:{name:'Estoc',pose:'estoc',reach:.5,step:5.6},
 sun:{name:'Rai d\u2019or',pose:'estoc',reach:.6,step:6},
 spear:{name:'Percée',pose:'estoc',reach:.45,step:6.2},
 axe:{name:'Tourbillon',pose:'tourbillon',reach:.16,step:2.7,arc:-1.1},
 hammer:{name:'Tonnerre',pose:'tonnerre',reach:-9,step:2.6,dmg:.84}}
const armless=p=>!!p.corps&&p.corps.perdu.has('brasG')&&p.corps.perdu.has('brasD')
fight.reach=p=>{const x=typeof allonge==='object'&&allonge.on&&porteeMax(p.weapon,clef9(p));if(x)return x;const g=gestes[p.geste],m=p.geste==='appuye'?masters[p.weapon]:null;return weaponStats[p.weapon].reach+(m?m.reach*(.55+.45*(p.charge||0)):g?g.reach:0)}
fight.power=q=>q.k!=='hit'||!q.geste?1:q.geste==='appuye'?(gestes.appuye.dmg+.9*(q.charge||0))*(masters[q.weapon].dmg||1):gestes[q.geste].dmg
fight.sway=q=>q.k==='hit'&&q.geste?gestes[q.geste].sway:0
fight.steady=(p,q,kind)=>p.k==='hit'&&p.geste==='appuye'&&kind==='hit'&&!(q.k==='hit'&&q.geste)&&(!p.held||p.weapon==='hammer'||p.weapon==='axe')&&p.balance<4
fight.step=(p,u,d)=>{
 if(p.held){if(p===a){const c=controls();move(p,c.dir,1.55*c.strength*d*(fight.pace?.(p)??1))}else if(bot&&!wire&&dist(p,a)>1.9)return 1.1;return 0}
 const g=gestes[p.geste],s=g.step;return u>s[0]&&u<s[1]&&!p.done?p.geste==='appuye'?masters[p.weapon].step*(.75+.4*(p.charge||0)):s[2]:0
}
function setStyle(p,k,side){
 const g=gestes[k],spent=p.u*p.d;keepPose(p)
 Object.assign(p,{geste:k,cote:side||(k==='fauche'?-(p.swept||1):0),whoosh:false,charge:0,span:0,d:weaponStats[p.weapon].duration*g.d,held:k==='appuye'?g.hold:0})
 if(k==='fauche')p.swept=p.cote
 p.u=min(g.at[0]-.2,.8*spent/p.d);signal('style',{p,k,side:p.cote})
}
fight.strike=p=>{
 const g=armless(p)?{k:'tete'}:p.next||(p===b&&bot&&!wire?rivalStyle(p,other(p)):null);p.next=null;p.cote=0;p.span=0
 if(g){p.u=0;setStyle(p,g.k,g.side)}
 else if(p===a&&touch&&!touch.done)p.held=.25
}
fight.call=(k,side=0)=>{
 if(roam?.active||paused||closing>0||ended||a.carry||a.air||['hold','held','fall'].includes(a.k)||wire&&t<wire.hold||pointerGuard())return
 if(a.k==='hit'&&!a.done&&!armless(a)&&(a.held||(!a.geste||a.art)&&a.u<.27)){setStyle(a,k,side);return}
 a.next={k,side}
 if(!a.k)act(a,'hit');else buffered={key:'hit',until:t+.74}
}
let touch=null
fight.press={
 down(id,x,y){if(!touch)touch={id,x,y,done:false}},
 move(id,x,y){
  if(!touch||touch.id!==id)return false
  const dx=x-touch.x,dy=y-touch.y;if(touch.done||!(hypot(dx,dy)>22))return true
  touch.done=true;if(abs(dy)>abs(dx))fight.call(dy<0?'plongeant':'fauche');else fight.call('revers',dx<0?-1:1)
  return true
 },
 up(id){if(touch?.id===id)touch=null},
 clear(){touch=null;if(a.held)Object.assign(a,{held:0,charge:0})},
 cancel(){if(a.k!=='hit'||!a.held||a.geste!=='appuye')return false;Object.assign(a,{k:'',u:0,held:0,charge:0});act(a,'evade');return true}
}
fight.label=()=>armless(a)?'Tête':a.k==='hit'&&a.geste?a.geste==='appuye'?masters[a.weapon].name:gestes[a.geste].name:''
function holdStrike(p,d){
 p.span=(p.span||0)+(p.u>=p.held-.001?d:0)
 const far=autre33(p),fil=far?p.fil33||wire:null,down=p===a?!!touch&&!touch.done:far?!!fil.held:t<p.letGo
 if(!p.geste){if(!down)p.held=0;else if(p.span>.12)setStyle(p,'appuye',0);return}
 p.dir=angle(p,other(p));if(p.u<p.held-.001)return
 const plein=fight.fonce?.(p)??1;p.charge=min(clamp(p.span/.85),plein);if(down&&p.span<(plein<1?.85*plein+.35:1.5))return
 if(far&&fil.charge>=0)p.charge=fil.charge
 p.held=0;fight.remue?.('lache',p,p.charge)||foley(1700,240,.2,.2+.16*p.charge);signal('release',{p})
}
const rest9={p:[0,0,0],r:[0,0,0],a:[-.544,.165,-.37],b:[.558,.055,-.292],d:[.299,.427,-.853],q:[0],s:[0,0,0,0],o:[0],g:[.156],w:[0]}
const film=(...keys)=>{let was={...rest9};const out=[{u:0,...rest9}];for(const [u,k,fast] of keys){was={...was};for(const n in k)was[n]=Array.isArray(k[n])?k[n]:[k[n]];out.push({u,fast,...was})}out.push({u:1,...rest9,o:was.o});return out}
const films={
 plongeant:film([.18,{p:[0,-.06,.04],r:[.1,-.12,0],a:[-.5,.3,-.45],b:[.62,.7,.02],d:[.15,.93,.33],q:1,s:[0,0,0,.05]}],[.42,{p:[0,.07,.06],r:[.32,-.2,-.04],a:[-.54,.52,-.5],b:[.57,1.07,.12],d:[-.12,.5,.86],s:[0,.1,0,.14]}],
  [.5,{p:[0,-.05,-.16],r:[-.26,.02,0],a:[-.6,.2,-.2],b:[.36,.86,-.55],d:[-.1,.5,-.86],s:[-.02,.2,.04,-.3]},1],[.56,{p:[0,-.17,-.26],r:[-.52,.1,.02],a:[-.62,.05,-.05],b:[.2,.36,-.76],d:[-.05,-.14,-.99],g:.06},1],[.64,{p:[0,-.25,-.28],r:[-.7,.12,.02],b:[.17,.08,-.68],d:[-.03,-.5,-.86],g:.015}],[.8,{p:[0,-.22,-.24],r:[-.6,.1,.02],b:[.19,.1,-.66],d:[-.02,-.46,-.88]}]),
 fauche1:film([.22,{p:[.02,-.14,.02],r:[-.12,-.55,0],a:[-.45,.3,-.5],b:[.72,.02,.02],d:[.8,-.12,.2]}],[.38,{p:[.04,-.25,0],r:[-.2,-.8,-.05],a:[-.4,.35,-.55],b:[.74,-.02,.14],d:[.86,-.2,.46],s:[0,-.05,.05,.1],g:.09}],
  [.49,{p:[0,-.3,-.12],r:[-.28,.1,0],b:[.32,-.1,-.7],d:[.05,-.2,-.98],s:[-.06,.14,.05,-.28]},1],[.58,{p:[-.03,-.28,-.1],r:[-.2,.85,.05],a:[-.6,.12,-.1],b:[-.2,-.02,-.6],d:[-.93,-.16,-.3]},1],[.72,{p:[-.03,-.2,-.05],r:[-.12,.95,.05],b:[-.28,.06,-.5],d:[-.96,-.05,.05]}]),
 fauche2:film([.22,{p:[-.02,-.14,.02],r:[-.12,.5,0],a:[-.6,.25,-.2],b:[-.2,.1,-.5],d:[-.8,-.05,-.3]}],[.38,{p:[-.04,-.25,0],r:[-.2,.85,.05],a:[-.66,.2,0],b:[-.34,.06,-.42],d:[-.92,-.12,.35],s:[-.05,.1,0,-.05],g:.09}],
  [.49,{p:[0,-.3,-.12],r:[-.28,-.05,0],b:[.3,-.1,-.72],d:[0,-.2,-.98],s:[-.05,.2,.06,-.24]},1],[.58,{p:[.03,-.28,-.1],r:[-.2,-.8,-.05],a:[-.46,.3,-.46],b:[.74,-.02,-.3],d:[.93,-.16,-.3]},1],[.72,{p:[.03,-.2,-.05],r:[-.1,-.9,-.05],b:[.78,.04,-.1],d:[.97,-.05,.1]}]),
 revers1:film([.2,{p:[.05,-.03,.04],r:[.1,-.6,-.05],a:[-.42,.35,-.5],b:[.78,.4,0],d:[.75,.45,.3]}],[.36,{p:[.08,-.04,.08],r:[.12,-1,-.08],a:[-.36,.4,-.56],b:[.8,.5,.16],d:[.62,.42,.66],s:[0,0,.08,.16]}],
  [.47,{p:[-.02,-.1,-.16],r:[-.14,.05,.04],b:[.34,.42,-.78],d:[.05,.06,-1],s:[-.04,.12,.02,-.34]},1],[.57,{p:[-.08,-.12,-.16],r:[-.2,1,.1],a:[-.66,.15,.05],b:[-.3,.34,-.56],d:[-.97,-.02,-.22]},1],[.72,{p:[-.08,-.09,-.1],r:[-.12,1.12,.1],b:[-.36,.3,-.42],d:[-.98,-.05,.2]}]),
 revers2:film([.2,{p:[-.05,-.03,.04],r:[.06,.6,.05],a:[-.62,.2,-.1],b:[-.22,.5,-.55],d:[-.75,.4,-.3]}],[.36,{p:[-.08,-.05,.06],r:[.1,.95,.08],a:[-.68,.14,.1],b:[-.36,.56,-.42],d:[-.8,.42,.42],s:[-.06,.14,0,0]}],
  [.47,{p:[.02,-.1,-.16],r:[-.14,-.05,-.04],b:[.3,.46,-.8],d:[0,.06,-1],s:[-.04,.2,.04,-.3]},1],[.57,{p:[.08,-.12,-.14],r:[-.2,-.95,-.1],a:[-.4,.3,-.5],b:[.84,.4,-.2],d:[.97,-.02,-.2]},1],[.72,{p:[.08,-.09,-.08],r:[-.1,-1.08,-.1],b:[.88,.34,0],d:[.96,-.04,.28]}]),
 estoc:film([.14,{p:[0,-.06,.06],r:[.02,-.5,0],a:[-.42,.36,-.62],b:[.66,.28,.06],d:[.06,.1,-.99],q:.6}],[.3,{p:[.02,-.15,.16],r:[.05,-.85,-.04],a:[-.34,.42,-.66],b:[.62,.3,.3],d:[0,.05,-1],q:1,s:[-.02,-.22,.06,.3]}],
  [.4,{p:[0,-.16,-.2],r:[-.22,.1,0],a:[-.6,.25,-.15],b:[.3,.42,-.86],d:[0,.02,-1],s:[0,.32,0,-.42]},1],[.5,{p:[0,-.19,-.34],r:[-.34,.36,.02],a:[-.7,.15,.15],b:[.08,.44,-1.03],d:[0,0,-1]}],[.62,{p:[0,-.18,-.3],r:[-.3,.3,.02],b:[.12,.42,-.98]}],[.82,{p:[0,-.09,-.1],r:[-.1,0,0],a:[-.56,.2,-.3],b:[.42,.18,-.56],d:[.16,.24,-.95],q:.4,s:[0,.1,0,-.12]}]),
 tourbillon:film([.14,{p:[.03,-.06,.05],r:[0,-.7,-.05],a:[-.4,.4,-.58],b:[.76,.3,.05],d:[.8,.2,.4]}],[.3,{p:[.06,-.14,.1],r:[.02,-1.15,-.1],a:[-.34,.42,-.62],b:[.8,.34,.2],d:[.5,.1,.86],s:[0,-.1,.08,.16]}],
  [.42,{p:[0,-.12,-.05],r:[-.12,-.25,.06],a:[-.74,.3,.02],b:[.58,.4,-.62],d:[.24,.02,-.97],s:[-.04,0,.04,0],o:2.4},1],[.53,{p:[0,-.12,-.05],r:[-.12,-.1,.06],b:[.5,.4,-.7],d:[.18,.02,-.98],o:4.9}],[.63,{p:[-.03,-.14,-.08],r:[-.14,.55,.08],a:[-.66,.2,0],b:[-.02,.34,-.72],d:[-.7,-.03,-.7],o:tau}],[.78,{p:[-.03,-.1,-.05],r:[-.08,.7,.06],b:[-.14,.26,-.6],d:[-.86,-.06,-.4]}]),
 tonnerre:film([.16,{p:[0,-.1,.04],r:[.06,-.25,0],a:[-.5,.34,-.5],b:[.64,.55,.04],d:[.2,.86,.4],q:1}],[.3,{p:[0,.05,.1],r:[.42,-.16,0],a:[-.5,.64,-.44],b:[.52,1.13,.16],d:[-.15,.42,.9],s:[-.03,.12,.03,.18]}],
  [.38,{p:[0,.27,-.04],r:[.2,0,0],a:[-.5,.62,-.42],b:[.5,1.14,-.1],d:[-.1,.86,.5]},1],[.46,{p:[0,-.3,-.3],r:[-.76,.08,0],a:[-.28,.1,-.62],b:[.13,.1,-.74],d:[-.02,-.6,-.8],s:[-.05,.24,.05,-.36],g:-.06},1],[.66,{p:[0,-.31,-.3],r:[-.8,.08,0]}],[.84,{p:[0,-.16,-.12],r:[-.3,0,0],a:[-.5,.16,-.4],b:[.3,.1,-.52],d:[.1,-.1,-.99],g:.1,s:[0,.08,0,-.1]}]),
 pique:film([.18,{p:[0,-.04,.05],r:[.08,-.4,0],a:[-.48,.42,-.56],b:[.66,.66,.06],d:[.02,.12,-.99],q:.5}],[.42,{p:[0,.05,.07],r:[.22,-.4,0],a:[-.5,.55,-.6],b:[.62,1,.12],d:[-.06,-.12,-.99],s:[0,.1,0,.18]}],[.53,{p:[0,-.1,-.26],r:[-.4,.2,0],a:[-.62,.2,-.1],b:[.24,.74,-.84],d:[-.03,-.24,-.97],s:[0,.22,.03,-.34]},1],[.64,{p:[0,-.16,-.28],r:[-.5,.24,0],b:[.2,.52,-.86],d:[-.02,-.38,-.92],g:.05}],[.8,{p:[0,-.12,-.18],r:[-.34,.1,0],b:[.3,.4,-.72],d:[.05,-.2,-.98]}]),
 poings:film([.2,{p:[0,-.05,.04],r:[.1,0,0],a:[-.52,.62,-.3],b:[.52,.62,-.3]}],[.42,{p:[0,.08,.05],r:[.32,0,0],a:[-.52,1.02,-.04],b:[.52,1.02,-.04],s:[0,.1,0,.1]}],[.53,{p:[0,-.16,-.26],r:[-.6,0,0],a:[-.15,.36,-.95],b:[.15,.36,-.95],s:[0,.22,0,-.26]},1],[.68,{p:[0,-.22,-.26],r:[-.7,0,0],a:[-.15,.1,-.8],b:[.15,.1,-.8]}]),
 balayage:film([.3,{p:[-.06,-.16,.04],r:[.06,-.6,.08],a:[-.5,.42,-.42],b:[.5,.36,-.36]}],[.44,{p:[-.08,-.3,.12],r:[.28,.05,.2],a:[-.62,.3,-.1],b:[.56,.2,.12],w:1},1],[.58,{p:[-.08,-.3,.1],r:[.26,.7,.2],w:.9}],[.76,{p:[-.04,-.16,.04],r:[.1,.4,.06],w:0}]),
 crochet1:film([.36,{p:[.04,-.06,.06],r:[.05,-.9,0],a:[-.3,.55,-.5],b:[.74,.42,.06],s:[0,0,.05,.12]}],[.47,{p:[-.02,-.08,-.16],r:[-.1,.4,.05],b:[.12,.5,-1],s:[0,.1,0,-.26]},1],[.58,{p:[-.04,-.08,-.14],r:[-.1,.95,.08],b:[-.3,.46,-.74]}]),
 crochet2:film([.36,{p:[-.04,-.06,.06],r:[.05,.9,0],a:[-.74,.42,.06],b:[.3,.55,-.5],s:[-.05,.12,0,0]}],[.47,{p:[.02,-.08,-.16],r:[-.1,-.4,-.05],a:[-.12,.5,-1],s:[0,-.26,0,.1]},1],[.58,{p:[.04,-.08,-.14],r:[-.1,-.95,-.08],a:[.3,.46,-.74]}]),
 uppercut:film([.3,{p:[.04,-.28,.08],r:[-.22,-.75,-.1],a:[-.3,.52,-.5],b:[.56,-.06,.06],s:[0,-.1,.05,.18]}],[.42,{p:[0,.02,-.2],r:[.08,.25,0],b:[.12,.5,-1],s:[0,.1,0,-.24]},1],[.52,{p:[0,.13,-.2],r:[.3,.6,.05],b:[.02,1.02,-.86]}],[.68,{p:[0,.06,-.12],r:[.18,.4,.03],b:[.12,.86,-.7]}]),
 tete:film([.34,{p:[0,.03,.14],r:[.46,0,0],s:[0,.14,0,.14]}],[.48,{p:[0,-.08,-.36],r:[-.66,0,0],s:[0,.14,0,-.2]},1],[.62,{p:[0,-.08,-.3],r:[-.5,0,0]}])}
function filmOf(p){
 const k=p.geste,bare=p.weapon==='hands',one=p.cote>=0?1:2
 return k==='tete'?films.tete:k==='appuye'?films[masters[p.weapon].pose]:k==='plongeant'?bare?films.poings:p.weapon==='spear'?films.pique:films.plongeant:k==='fauche'?bare?films.balayage:films['fauche'+one]:bare?films['crochet'+one]:films['revers'+one]
}
const reel9={pos:V(),rot:V(),A:V(),B:V(),D:V(),E:V(),feet:[0,0,0,0],tour:0,gap:.156,sweep:0,w:1}
const spin9=(v,h)=>{const s=sin(h),c=cos(h),x=v.x;v.x=x*c+v.z*s;v.z=v.z*c-x*s;return v}
function keepPose(p){if(!p.seen9)return;p.from9??={A:V(),B:V(),D:V()};for(const k of 'ABD')p.from9[k].copy(p.seen9[k]);p.melt=1}
function keyPose(p){
 const keys=filmOf(p),o=reel9,u=p.u;let i=1;while(i<keys.length-1&&u>keys[i].u)i++
 const k=keys[i-1],q=keys[i],s=clamp((u-k.u)/(q.u-k.u)),e=q.fast?s*s*(1.6-.6*s):ease(s),m=n=>mix(k[n][0],q[n][0],e),v=(n,out)=>out.set(mix(k[n][0],q[n][0],e),mix(k[n][1],q[n][1],e),mix(k[n][2],q[n][2],e))
 v('p',o.pos);v('r',o.rot);v('a',o.A);v('b',o.B);v('d',o.D).normalize();for(let j=0;j<4;j++)o.feet[j]=mix(k.s[j],q.s[j],e)
 o.tour=m('o');o.gap=m('g');o.sweep=m('w');o.w=min(1,u/.1)*min(1,(1-u)/.12)
 if(p.held&&p.geste==='appuye'){const z=.012*(.4+p.charge);o.B.x+=z*sin(t*61);o.B.y+=z*sin(t*73);o.pos.y-=.03*p.charge;o.rot.y*=1+.12*p.charge}
 p.seen9??={A:V(),B:V(),D:V()}
 if(p.melt>0&&p.from9){const f=ease(p.melt);o.A.lerp(p.from9.A,f);o.B.lerp(p.from9.B,f);o.D.lerp(p.from9.D,f).normalize()}
 for(const n of 'ABD')p.seen9[n].copy(o[n])
 const lie=m('q');o.E.set(-o.D.z*(1-lie),-o.D.z*lie,o.D.x*(1-lie)+o.D.y*lie)
 if(p.gaucher){o.D.x*=-1;o.E.x*=-1;const [x,z,X,Z]=o.feet;o.feet[0]=-X;o.feet[1]=Z;o.feet[2]=-x;o.feet[3]=z;o.tour*=-1}
 spin9(o.D,p.h+o.tour);spin9(o.E,p.h+o.tour);return o
}
let rivalHeat=1.1,rivalWise=.24
const tastes={axe:{appuye:1.6,plongeant:1.3},spear:{appuye:2,revers:.6},hammer:{appuye:3.4,plongeant:1.2},sun:{appuye:1.4},sword:{},hands:{revers:1.3}}
function rivalStyle(p,q){
 const taste={...tastes[p.weapon],...manner?.gout},m=(manner?.wit??(skill<.5?.25:.7)),c=q.corps,w={'':3.6,plongeant:.85*m,fauche:.7*m,revers1:.55*m,revers2:.55*m,appuye:.62*m}
 for(const k in taste)if(k==='revers'){w.revers1*=taste[k];w.revers2*=taste[k]}else w[k]*=taste[k]
 if(q.guarding){w.appuye*=2;w.plongeant*=1.7}
 const hot=q.k==='hit'||t-(q.lastStrike??-9)<rivalHeat;if(hot){w.plongeant*=.22;w.appuye*=.22;w.fauche*=.5;w.revers1*=.5;w.revers2*=.5}else if(q.k==='hurt'){w.plongeant*=1.8;w.appuye*=1.4}
 if(q.k==='rush')w.fauche*=2.4;if(q.k==='evade'){w.revers1*=2;w.revers2*=2}
 if(energie.on)for(const k in w)if(prixDe(p,'hit',k.startsWith('revers')?'revers':k,.4)>p.tenue)w[k]*=1-min(.94,.95*skill)
 if(c){w.revers2*=1+.9*c.coups.brasD;w.revers1*=1+.9*c.coups.brasG;w.fauche*=1+.7*max(c.coups.jambeG,c.coups.jambeD);if(c.fer.tete<=0)w.plongeant*=1.5}
 let r=Math.random()*Object.values(w).reduce((s,x)=>s+x,0);for(const k in w)if((r-=w[k])<0){
  if(!k)return null
  if(k==='appuye')p.letGo=t+weaponStats[p.weapon].duration*gestes.appuye.d*.3+(.18+.55*Math.random())*(manner?.calm||1)
  return k==='revers1'?{k:'revers',side:1}:k==='revers2'?{k:'revers',side:-1}:{k}
 }
 return null
}
fight.wary=(p,q,L)=>{
 const care=fight.tend?.(p,q,L);if(care)return true
 if(q.k!=='hit'||!q.geste)return undefined
 const slam=q.geste==='appuye'&&q.weapon==='hammer'
 if(L>(slam?4.6:fight.reach(q)+1))return false
 if(q.held){
  if(q.geste==='appuye'&&q.span>.2&&p.saw!==q.act){p.saw=q.act;const r=Math.random();if(r<.34*skill)p.wait=0;else if(r<.6*skill){p.orbit=Math.random()<.5?-1:1;act(p,'evade');p.wait=.1}}
  return false
 }
 const left=(gestes[q.geste].at[0]-q.u)*q.d;if(q.done||left>.2||left<0||p.read===q.act)return false
 p.read=q.act;if(t-p.hitAt>2.4)p.pressure=0
 if(!slam&&rivalPlan?.(p,q,'defend')==='parry'){p.sharp=true;p.guardUntil=t+.3;p.wait=.16;return true}
 const sure=([.14,.32,.55,.72][min(3,p.pressure)]+(chain>2&&q.geste==='revers'&&q.cote<0?rivalWise:0))*skill*(manner?.guard??1);if(Math.random()>=sure)return false
 if(slam||armless(p)){p.orbit=Math.random()<.5?-1:1;act(p,'evade');p.wait=.06;return false}
 p.guardUntil=t+.42;p.wait=.16;return true
}
let glint=null
if(!R.software){glint=new T.Sprite(new T.SpriteMaterial({map:softDot(),color:0xfff3c4,transparent:true,depthTest:false,depthWrite:false,blending:T.AdditiveBlending}));glint.visible=false;glint.renderOrder=5;world.add(glint)}
function softDot(){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,1,32,32,31);r.addColorStop(0,'#fff');r.addColorStop(.3,'#fffd');r.addColorStop(.55,'#fff5');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64);return softDot.map??=new T.CanvasTexture(c)}
let lastStyle='',serial=0
listeners.push((name,e)=>{
 if(name==='act'&&e.p===a&&e.k==='hit'){serial=chain;const k=a.geste||'';if(k!==lastStyle)chain=1;if(k)lastStyle=k;else a.plain=true}
 if(name==='style'&&e.p===a&&a.plain){a.plain=false;chain=e.k===lastStyle?serial:1;lastStyle=e.k}
 if(name==='tick'&&a.plain&&a.k!=='hit'){a.plain=false;lastStyle=''}
 if(name==='round'||name==='town'){lastStyle='';touch=null;for(const p of fighters)Object.assign(p,{next:null,held:0,charge:0,geste:null,melt:0,letGo:0,read:0,saw:0,swept:0})}
 if(name==='tick'){
  for(const p of fighters){if(p.melt>0)p.melt=max(0,p.melt-e.d/.1);if(p.k==='hit'&&p.held)holdStrike(p,e.d);else if(p.k!=='hit'){p.held=0;p.charge=0}}
  if(glint){const p=[b,a].find(p=>p.k==='hit'&&(p.geste==='plongeant'&&p.u>.3&&p.u<.46||p.geste==='appuye'&&p.u>.24&&(p.held||p.u<.36))&&p.sword.visible);glint.visible=!!p
   if(p){const s=p.held?.3+.5*p.charge+.05*sin(t*40):.55*sin(PI*clamp((p.u-.3)/.16));p.sword.localToWorld(glint.position.set(0,0,-({spear:2,hammer:1,axe:1.1}[p.weapon]||1.3)));glint.scale.setScalar(max(.01,s));glint.material.color.setHex(p.held&&p.charge>=1?0xffb23c:0xfff3c4)}}
 }
})
tells.push((o,p=a)=>{o.m=p.k==='hit'?styles.indexOf(p.geste||'')*(p.cote<0?-1:1):0;o.i=p.held&&p.geste?-1:Math.round((p.charge||0)*10)})
hears.push((d,w)=>{
 const k=styles[abs(d.m)|0];w.held=d.i===-1;w.charge=finite(d.i,10)&&d.i>=0?d.i/10:-1
 if(d.k!=='hit'||!k||k==='tete')return
 const side=d.m<0?-1:1;if(d.c!==w.c)b.next={k,side};else if(b.k==='hit'&&!b.done&&b.geste!==k)setStyle(b,k,side)
})
const hints=[['geste','Glisse depuis Frappe : d\u2019autres coups']],met9=keep.get('appris',{});let hintIn=0
const learn9=(k,n=2)=>{if((met9[k]||0)<n){met9[k]=n;keep.set('appris',met9)}}
listeners.push((name,e)=>{
 if(name==='style'&&e.p===a)learn9('geste')
 if(name==='round')hintIn=2
 if(name!=='tick'||hintIn<=0||(hintIn-=e.d)>0||roam.active||wire||school||closing>0||ended)return
 if(msg>0||a.k){hintIn=.4;return}
 const seen=h=>met9[h[0]]||0,h=hints.filter(h=>seen(h)<2&&h[2]?.()!==false).sort((x,y)=>seen(x)-seen(y))[0]
 if(h){learn9(h[0],seen(h)+1);say(h[1],2.8);hintIn=12}
})
//@@ blessures.js
'use strict'
const places={tete:{name:'Tête',fer:5,y:1.66},torse:{name:'Torse',fer:6,y:1.2},brasG:{name:'Bras gauche',fer:4.5,y:1.14},brasD:{name:'Bras droit',fer:4.5,y:1.14},jambeG:{name:'Jambe gauche',fer:3,y:.44},jambeD:{name:'Jambe droite',fer:3,y:.44}}
const spots9=Object.keys(places),members=spots9.slice(2)
const toll={hands:.25,sword:1,sun:1.3,spear:.8,axe:1.5,hammer:2.5},blades=new Set(['sword','sun','axe']),blunt={kick:.4,rush:.5,slam:.7,barrel:1.4,onde:1.1,lutte:2.3}
const bleedEvery=7,bandage=3,referme=12
let gore=keep.get('sang',true)!==false
const hasShield=p=>p.ecu??p.armed
const newBody=p=>({fer:Object.fromEntries(spots9.map(z=>[z,p.outfit==='armure'?places[z].fer:0])),coups:Object.fromEntries(spots9.map(z=>[z,0])),perdu:new Set(),jambe:0,sang:0,plaie:'torse',calme:0,gouttes:0,boite:0})
const armsLeft=p=>p.corps?2-p.corps.perdu.has('brasG')-p.corps.perdu.has('brasD'):2,manchot=p=>armsLeft(p)===1,sansbras=p=>armsLeft(p)===0
function mend(p){p.corps=newBody(p);p.ecu=null;p.gaucher=false;p.sonne=0;p.daze=0;p.sure=0;p.hands[1].hand.add(p.sword);signal('mend',{p});showBody(p)}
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
 if(p.k==='hit'&&p.u<.56&&!p.corps?.perdu.has('brasD'))return 'brasD'
 const n=(q.act||0)%6;return n===1?side(turn,'bras'):n===2?'tete':n===4?side(-turn,'bras'):n===5?side(turn,'jambe'):'torse'
}
fight.spot=(p,q,kind,h)=>{
 const c=p.corps;if(!c||kind==='shove')return null
 let z=zoneHit(p,q,kind,h);if(c.perdu.has(z))z=z.startsWith('jambe')?z==='jambeG'?'jambeD':'jambeG':'torse'
 const nu=c.fer[z]<=0,sharp=kind==='hit'&&(blades.has(q.weapon)||q.weapon==='spear')
 return {z,nu,y:places[z].y,fx:kind==='rush'?'dust':!nu?'block':sharp&&gore?'blood':'mild'}
}
fight.guard=(p,q,kind)=>(kind==='hit'&&q.k==='hit'&&q.geste?gestes[q.geste].guard*(q.geste==='appuye'?.75+.55*(q.charge||0):1):1)*(!p.corps||hasShield(p)||p.armed&&manchot(p)?1:p.armed?1.35:1.15)
const mine9=p=>!autre33(p)
function erode(p,z,load,info){
 const c=p.corps,was=c.fer[z];c.fer[z]=max(0,+(was-load).toFixed(2));if(c.fer[z]<.12)c.fer[z]=0
 signal('dent',{p,z,load,was,...info});if(!c.fer[z])signal('bare',{p,z,...info})
}
function gash(p,z,info={}){
 const c=p.corps;if(c.perdu.has(z))return
 const limb=members.includes(z),leg=z.startsWith('jambe'),bras=limb&&!leg,jamais=!limb||leg&&!!c.jambe,spared=jamais||bras&&!info.geste
 c.coups[z]=min(spared?2:3,c.coups[z]+1);if(bras)(c.quand??={})[z]=t;signal('cut',{p,z,n:c.coups[z],...info})
 if(z==='tete')p.daze=max(p.daze||0,.6)
 if(!spared&&c.coups[z]>=3)sever(p,z,info)
 else if(!jamais&&c.coups[z]===2)say(p===a?places[z].name+' : protège-'+(leg?'la':'le'):leg?'Encore un coup sur cette jambe !':'Un coup dirigé sur ce bras !',1.2)
}
function sever(p,z,info={}){
 const c=p.corps;c.perdu.add(z)
 if(z==='jambeG')c.jambe=-1;if(z==='jambeD')c.jambe=1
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
 if(info.geste==='revers'&&z==='brasD'&&p.k==='hit'&&!p.done&&p.u<.42&&!p.gaucher)disarm(p,h)
}
function disarm(p,h){if(!p.armed||t<(p.sure||0)||!mine9(p)||!fight.unhand)return;p.sure=t+18;fight.unhand(p,h,4.2);say(p===a?'Désarmé ! Ramasse ton arme':'Désarmé !',1.5);signal('disarm',{p})}
fight.able=(p,k,ask)=>{
 const c=p.corps;if(!c||!c.perdu.size)return true
 const n=armsLeft(p),ok=k==='kick'?!c.jambe:['pickup','grip','throw'].includes(k)?n===2:['loot','guard'].includes(k)?n>0:true
 if(!ok&&ask&&p===a)say(k==='kick'?'Pas sur une seule jambe':'Il faut deux bras',.9)
 return ok
}
fight.pace=p=>{const c=p.corps;return !c?1:c.jambe?.64:c.boite>t?.74:c.perdu.size&&sansbras(p)?1.15:1}
fight.tend=(p,q,L)=>!!p.corps?.sang&&L>2.9&&q.k!=='rush'&&!p.quest9&&p.tenue>.45&&armsLeft(p)>0
function bleedStep(p,d){
 const c=p.corps;if(!c?.sang)return
 if(p.guarding){c.calme+=d;if(c.calme>=bandage){c.sang=0;c.calme=0;signal('bleed',{p,on:false});say(p===a?'Le sang s\u2019arrête':'Il a pansé sa plaie',1.2);return}}else c.calme=max(0,c.calme-d*.6)
 if(t<c.sang||closing)return
 c.sang=t+bleedEvery;c.gouttes++;if(p.hp>1)p.hp--;signal('drip',{p,z:c.plaie})
}
const vues14={a:new Float64Array(6).fill(-9),b:new Float64Array(6).fill(-9)}
function showBody(p){
 const c=p.corps,k=p===a?'a':p===b?'b':'';if(!c||!k)return
 const V9=vues14[k];for(let i=0;i<6;i++){const z=spots9[i],e14=c.perdu.size&&c.perdu.has(z)?-1:c.fer[z]>0?100+c.fer[z]:c.coups[z];if(V9[i]===e14)continue;V9[i]=e14
  const f=c.fer[z]/places[z].fer,s=c.perdu.has(z)?'gone':f>.67?'full':f>.34?'worn':f>0?'loose':'bare n'+c.coups[z];const key=k+z;if(showBody[key]===s)continue;showBody[key]=s;$('#'+k+z)?.setAttribute('class',s)}
 const s=c.sang?'on':'';if(showBody[k]!==s){showBody[k]=s;$('#'+k+'drop')?.setAttribute('class',s)}
}
listeners.push((name,e)=>{
 if(name==='round'||name==='town'&&e.open)for(const p of fighters)mend(p)
 else if(name==='revive'){mend(e.p);if(e.p.gear&&!e.p.armed)equip(e.p,e.p===a?purse.worn.arme:'sword')}
 else if(name==='tick'){for(const p of fighters)if(p.corps){if(mine9(p)){bleedStep(p,e.d);const c=p.corps;if(c.quand)for(const z in c.quand)if(c.coups[z]&&!c.perdu.has(z)&&t-c.quand[z]>referme){c.coups[z]--;c.quand[z]=t}}showBody(p)}}
 else if(name==='hit'&&e.spot&&mine9(e.p)&&e.p.corps&&e.p.hp>0)takeHit(e.p,e.q,e.kind,e.spot.z,e.h)
 else if(name==='guard'&&mine9(e.p)&&e.p.corps&&(e.kind==='hit'||e.kind==='onde')){
  const {p,q,h}=e,info={q,kind:e.kind,h,weapon:q.weapon,geste:q.geste,cote:q.cote||(q.second?-1:1)}
  if(hasShield(p))signal('dent',{p,z:'ecu',load:toll[q.weapon],...info})
  else if(!p.armed&&e.kind==='hit'){
   const c=p.corps,lead=c.perdu.has('brasG')?'brasD':'brasG',aimed=q.geste==='revers'?zoneHit(p,q,'hit',h):lead,z=c.perdu.has(aimed)?lead:aimed
   if(c.fer[z]>0)erode(p,z,toll[q.weapon]*.8,info);else if(blades.has(q.weapon))gash(p,z,{...info,parade:true})
  }
 }
 else if(name==='tapis'&&mine9(e.p)&&e.p.corps&&e.p.outfit==='armure'){const z=e.n===1?'tete':'torse';if(e.p.corps.fer[z]>0)erode(e.p,z,99,{q:other(e.p),kind:'sol',h:e.p.dir,weapon:'barrel',geste:null,cote:e.p.spin||1})}
 else if(name==='style'){if(e.k==='plongeant'||e.k==='appuye')e.p.heavy=t}
 else if(name==='parry'&&t-(e.q.heavy??-9)<1.9){e.q.heavy=-9;if(mine9(e.q))disarm(e.q,e.p.h)}
 else if(name==='take'){
  const {p}=e,c=p.corps;if(!c)return
  if(c.perdu.has('brasD')){if(hasShield(p)&&p.ecu)signal('shield',{p,h:p.h});p.gaucher=true;p.ecu=false;p.hands[0].hand.add(p.sword)}
  else if(p.ecu)p.ecu=c.perdu.has('brasG')?false:null
 }
})
const bodyCode=(c,p)=>spots9.map(z=>Math.ceil(9*c.fer[z]/places[z].fer)).join('')+spots9.map(z=>c.coups[z]).join('')+members.reduce((n,z,i)=>n|(c.perdu.has(z)?1<<i:0),0).toString(16)+(c.sang?1:0)+(hasShield(p)?1:0)
tells.push((o,p=a)=>{if(p.corps){o.u=bodyCode(p.corps,p);o.v=p.corps.gouttes}})
hears.push((d,w)=>{
 const c=b.corps;if(!c||typeof d.u!=='string'||!/^[0-9]{6}[0-3]{6}[0-9a-f][01]{2}$/.test(d.u))return
 if(finite(d.v,999)&&d.v>c.gouttes){w.bled=d.v-c.gouttes;c.gouttes=d.v;signal('drip',{p:b,z:c.plaie})}
 if(d.u===w.body)return;w.body=d.u
 const info={q:a,kind:'hit',h:finite(d.r,99)?d.r:b.h,weapon:a.weapon,geste:a.geste,cote:a.cote||1},lost=parseInt(d.u[12],16)
 spots9.forEach((z,i)=>{const f=+d.u[i]/9*places[z].fer,was=c.fer[z],n=+d.u[6+i];if(f<was-.01){c.fer[z]=f;c.plaie=z;signal('dent',{p:b,z,load:was-f,was,...info});if(!f)signal('bare',{p:b,z,...info})}else c.fer[z]=f;if(n>c.coups[z]){c.coups[z]=n;signal('cut',{p:b,z,n,...info})}else c.coups[z]=n})
 members.forEach((z,i)=>{if(lost&1<<i&&!c.perdu.has(z)){c.perdu.add(z);if(z==='jambeG')c.jambe=-1;if(z==='jambeD')c.jambe=1;signal('lost',{p:b,z,...info});say(places[z].name+(gore?z.startsWith('jambe')?' perdue !':' perdu !':' hors de combat !'),1.6)}})
 const left=c.perdu.has('brasD')&&d.w!=='hands';if(left!==!!b.gaucher){b.gaucher=left;b.hands[left?0:1].hand.add(b.sword)}b.ecu=d.u[14]==='1'
 const bleeding=d.u[13]==='1';if(bleeding!==!!c.sang){c.sang=bleeding?1e9:0;signal('bleed',{p:b,on:bleeding})}
})
function setGore(on){gore=!!on;keep.set('sang',gore);signal('gore',{on:gore})}
{const o=$('#gore');if(o){o.checked=gore;o.onchange=()=>setGore(o.checked)}}
//@@ ferraille.js
'use strict'
const heap=[],heapMax=15,tq=new T.Quaternion(),tm=new T.Matrix4(),tv=V(),identity=new T.Matrix4()
const sideOf=z=>z.endsWith('G')?'L':'R',signOf=z=>z.endsWith('G')?-1:1
const platesOf=z=>{const S=sideOf(z);return z==='torse'?{hang:'plastron',fall:[['plastron']],gone:[]}:z.startsWith('bras')?{hang:'shoulder'+S,fall:[['shoulder'+S],['fore'+S,'fist'+S]],gone:['upper'+S,'elbow'+S]}:z.startsWith('jambe')?{hang:'knee'+S,fall:[['thigh'+S],['shin'+S,'foot'+S]],gone:['knee'+S]}:{hang:'',fall:[],gone:[]}}
const zoneJoints=z=>{const o=platesOf(z);return z==='tete'?['heaume','cimier']:[...o.fall.flat(),...o.gone]}
function setJoint(p,name,M){
 const i=joints.indexOf(name);if(i>=boned)return
 if(p.suitParts)p.suitParts[i].visible=p.suit.visible&&!!M
 else{const B=p.suit.skeleton.boneInverses[i];if(M)B.copy(M);else B.makeScale(0,0,0)}
}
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
 if(info.kind!=='sol'&&p.touche9&&t-p.toucheA<.12){const P=frame.worldToLocal(tv.copy(p.touche9)),X=g.attributes.position;let d0=.2;for(const i of list){const d=hypot(X.getX(i)-P.x,X.getY(i)-P.y,X.getZ(i)-P.z);if(d<d0){d0=d;best=i}}}
 const at=V().fromBufferAttribute(g.attributes.position,best),n=V().fromBufferAttribute(N,best),w=info.weapon,put9=R0=>{S.i=(S.i??-1)+1;const k=S.i%scarMax;S.at.value[k].set(at.x,at.y,at.z,id);S.way.value[k].set(tv.x,tv.y,tv.z,R0);S.count.value=min(scarMax,S.i+1)}
 const h=info.h||0;info.geste==='plongeant'?tv.set(-.5*sin(h),-1,-.5*cos(h)):tv.set(-info.cote*cos(h),.16*(Math.random()-.4),info.cote*sin(h));tv.applyQuaternion(tq).addScaledVector(n,-tv.dot(n)).normalize()
 if(blades.has(w)){if(w==='axe'||info.geste==='plongeant')put9(-.1-.02*load);put9(info.geste==='appuye'?.035:.075+.035*load+.05*Math.random())}
 else if(w==='spear'){put9(-.055);put9(.028)}
 else put9(-(w==='hammer'?.15+.018*load:w==='barrel'?.17:w==='onde'?.1:w==='hands'?.06:.085))
}
function grime(p){
 const W=p.cloak.userData.scars.wear.value,c=p.corps;for(const z of spots9){const k=places[z].fer?1-c.fer[z]/places[z].fer:0;for(const j of zoneJoints(z))W[joints.indexOf(j)]=p.outfit==='armure'?k*(z==='tete'?.5:.85):0}
 W[0]=W[joints.indexOf('plastron')]*.7
}
const cutPieces=new Map()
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
function toss(g,half,pos,quat,vel,{owner=null,kind='plaque',spin=9,life=1e9,small=false}={}){
 const o={g,half,owner,kind,life,small,v:V(...vel),q:quat.clone(),w:V(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(spin),rest:false,bounce:0,flat:half.indexOf(min(...half))}
 g.position.copy(pos);g.quaternion.copy(o.q);heap.push(o)
 const loose=heap.filter(x=>x.kind!=='arme'&&x.life>.4);while(loose.length>heapMax)loose.shift().life=.4;return o
}
const quoi10={plastron:'plastron',shoulder:'epaule',fore:'bras',thigh:'cuisse',shin:'tibia'}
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
   if(o.kind!=='arme')for(const p of fighters)if(!p.air&&p.v>.25&&hypot(P.x-p.x,P.z-p.z)<.4&&abs(P.y-p.floor)<.5){const h=angle({x:p.x,z:p.z},{x:P.x,z:P.z})+(Math.random()-.5);o.v.set(-sin(h)*2.1,1.5,-cos(h)*2.1);o.w.set(cos(h)*5,2,-sin(h)*5);o.rest=o.down=false;o.bounce=1;fight.clink?.(.5,o.kind);break}
   continue
  }
  o.v.y-=15*d;const X=P.x,Z=P.z;P.addScaledVector(o.v,d);const wall=hypot(P.x,P.z)/(radius-.1);if(wall>1){P.x/=wall;P.z/=wall;o.v.x*=-.3;o.v.z*=-.3}
  if(level(P.x,P.z)>P.y+.45){P.x=X;P.z=Z;o.v.x*=-.3;o.v.z*=-.3}
  const turn=o.w.length();if(turn>.01){tq.setFromAxisAngle(tv.copy(o.w).divideScalar(turn),turn*d);o.q.premultiply(tq)}
  const ground=level(P.x,P.z)+.012;let low=low9(o)
  if(P.y-low<ground||o.down&&P.y-low<ground+.4){
   P.y=ground+low;if(o.down)o.v.y=0
   if(o.v.y<-1.3){fight.clink?.(min(1,-o.v.y/7),o.kind);o.v.y*=-.32;o.bounce++;o.w.multiplyScalar(.6)}else o.v.y=0
   const k=Math.exp(-d*(o.kind==='arme'?7:9));o.v.x*=k;o.v.z*=k;o.w.multiplyScalar(k)
   if(o.bounce>1||abs(o.v.y)<.5){o.down=true
    tv.set(+(o.flat===0),+(o.flat===1),+(o.flat===2)).applyQuaternion(o.q);const s=tv.y<0?-1:1;tq.setFromUnitVectors(tv.multiplyScalar(s),up).multiply(o.q);o.q.slerp(tq,min(1,d*9)).normalize()
    if(o.q.angleTo(tq)<.02&&hypot(o.v.x,o.v.z)<.12){o.q.copy(tq);P.y=ground+low9(o);o.rest=true;if(o.kind!=='arme'&&heap.filter(x=>x.rest).length>8)o.g.traverse(m=>{m.castShadow=false});o.landed?.(o)}
   }
  }
  o.g.quaternion.copy(o.q)
 }
}
function sweepHeap(p){for(let i=heap.length-1;i>=0;i--)if(!p||heap[i].owner===p){world.remove(heap[i].g);heap.splice(i,1)}}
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
const redCut=0xb3202e,softCut=0xd64a55,linen=0xf4efe2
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
function notch(p,z,n){
 if(!members.includes(z))return
 p.notches??={};const list=p.notches[z]??=[],arm=z.startsWith('bras'),o=(arm?p.hands:p.legs)[signOf(z)<0?0:1],on=arm?o.fore:o.shin
 while(list.length<min(2,n)){const k=list.length,m=cyl(on,0,arm?.22-.34*k:.2-.36*k,0,arm?.1335-.004*k:.137+.004*k,.045,redCut,18,arm?.132-.004*k:.139+.004*k);list.push(m)}
 list.forEach((m,i)=>{m.visible=i<n;m.material=material(gore?redCut:linen)})
}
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
function drip(p,z){
 const y=places[z]?.y??1.2,s=z.endsWith('G')?-1:z.endsWith('D')?1:.3
 for(let i=0;i<6;i++){const m=flecks[particleIndex++%flecks.length],h=p.h+(Math.random()-.5)*2;m.visible=true;m.position.set(p.x-.32*sin(p.h)+.3*s*cos(p.h),p.floor+y,p.z-.32*cos(p.h)-.3*s*sin(p.h));m.material=material(gore?i%2?0xa6091b:0xda1524:i%2?0xffffff:0xbfe6ff);m.userData={vx:-(.3+.7*Math.random())*sin(h),vz:-(.3+.7*Math.random())*cos(h),vy:.8+Math.random()*1.2,life:.95,size:.034+Math.random()*.02,blood:gore,stretch:1.7}}
 fight.remue?.('eclat',p)||foley(520,180,.12,.12);p.flash=max(p.flash,.1)
}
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
fight.unhand=(p,h,power=4)=>{
 if(!p.armed||p.weapon==='hands')return null
 const type=p.weapon,W=p.cloak.userData.scars.wear.value,id=joints.indexOf('arme'),shield=hasShield(p)&&!p.corps?.perdu.has('brasG');p.root.updateMatrixWorld(true);const at=p.sword.getWorldPosition(V()),q=p.sword.getWorldQuaternion(new T.Quaternion())
 equip(p,'hands');p.ecu=p.corps?.perdu.has('brasG')||p.gaucher?false:shield
 const pad=strayPad();rackDisplay(pad,type,p);Object.assign(pad,{born:t,ready:t+.75,owner:p,kept:false,wear:W[id]});W[id]=0
 const mid=lying[type][2],a0=h+(Math.random()-.5)*1.1,near=clamp(power/6,.35,1),v=[-sin(a0)*power*.62,3.4+1.4*near,-cos(a0)*power*.62]
 const fly=2*v[1]/15;let x=clamp(at.x+v[0]*fly*1.15,-radius+.8,radius-.8),z=clamp(at.z+v[2]*fly*1.15,-radius+.8,radius-.8);const far=hypot(x,z)/(radius-.8);if(far>1){x/=far;z/=far}
 if(abs(level(x,z)-p.floor)>.5&&p.floor<.3){x=p.x;z=p.z}
 settlePad(pad,x,z,a0+1.1);clangDrop();if(R.software)return pad
 pad.root.children[1].visible=pad.root.children[2].visible=false;pad.model.position.set(0,0,mid);pad.model.rotation.set(0,0,0);const L=pad.model.children[0].geometry;L.computeBoundingBox();const s=L.boundingBox.getSize(V()).multiplyScalar(.5)
 const body=new T.Group();world.add(body);body.add(pad.model);at.addScaledVector(tv.set(0,0,-1).applyQuaternion(q),mid)
 pad.flying=toss(body,[s.x,s.y,s.z],at,q,[(x-at.x)/fly,v[1],(z-at.z)/fly],{owner:p,kind:'arme',spin:8,quoi:type});pad.flying.pad=pad;pad.flying.model=pad.model
 pad.flying.landed=o=>{if(o.f&&!autre33(p)){debris.reposer(pad,o);return}const dir=tv.set(0,0,-1).applyQuaternion(o.q),turn=atan2(-dir.x,-dir.z),P=o.g.position;heap.splice(heap.indexOf(o),1);world.remove(o.g);if(pad.flying!==o)return;pad.blade.add(pad.model);layDown(pad.model,type);if(wire&&p!==a)settlePad(pad,pad.x,pad.z,turn);else settlePad(pad,P.x,P.z,turn)}
 return pad
}
const clangDrop=()=>{fight.clink?.(1,'arme')}
listeners.push((name,e)=>{
 if(name!=='take')return
 const {p,pad}=e,W=p.cloak.userData.scars.wear.value,id=joints.indexOf('arme');if(pad.flying){const i=heap.indexOf(pad.flying);if(i>=0){world.remove(heap[i].g);heap.splice(i,1)}pad.flying=null;pad.blade.add(pad.model)}
 const w=W[id];W[id]=pad.wear||0;pad.wear=w;if(pad.stray){pad.root.children[1].visible=pad.root.children[2].visible=true;pad.owner=null}
})
fight.quest=(p,q)=>{
 p.quest9=null;if(wire||typeof equipe33==='object'&&equipe33.on||p.weapon!=='hands'||!p.gear||p.carry||p.k||fight.able(p,'loot')===false)return null
 let best=null,cost=16;for(const list of [strays,plinths])for(const o of list)if(o.model&&t>=o.ready-1){const c=dist(o,p)+7*abs(o.floor-p.floor)+(dist(o,q)<1.2?3:0);if(c<cost){cost=c;best=o}}
 return p.quest9=best
}
let halo=null,sheen=null
if(!R.software){halo=new T.Mesh(new T.RingGeometry(.9,1,48).rotateX(-PI/2),new T.MeshBasicMaterial({color:0xffe28a,transparent:true,opacity:.9,depthWrite:false}));halo.visible=false;world.add(halo);sheen=new T.Sprite(new T.SpriteMaterial({map:softDot(),color:0xfff6d8,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));sheen.visible=false;world.add(sheen)}
function lureStep(){
 if(!halo)return
 const s=selection;halo.visible=!!s&&!a.k&&!roam.active&&!(typeof fatal==='object'&&fatal.S);if(s){halo.position.set(s.x,s.floor+.04,s.z);halo.scale.setScalar(.98+.07*sin(t*6))}
 const list=[...plinths,...strays].filter(p=>p.root.visible&&!p.flying&&p.model),u=t%1.5,o=list[Math.floor(t/1.5)%(list.length||1)];sheen.visible=!!o&&u<.6&&!roam.active
 if(sheen.visible){const k=sin(PI*u/.6);sheen.position.set(o.x-sin(o.turn||0)*mix(.4,-.7,u/.6),o.floor+.13,o.z-cos(o.turn||0)*mix(.4,-.7,u/.6));sheen.scale.setScalar(.07+.5*k)}
}
listeners.push((name,e)=>{
 if(name==='round'||name==='town'){sweepHeap();stars9.length=0;for(const s of strays){s.flying=null;s.ready=0;if(s.model&&s.model.parent!==s.blade)s.blade.add(s.model);rackDisplay(s,'hands')}for(const p of plinths)p.wear=0}
 if(name==='mend'){
  const p=e.p,S=p.cloak.userData.scars,armed=p.armed;p.hangs={};p.lean9=0;sweepHeap(p);for(const s of strays)if(s.owner===p&&!wire){if(s.model&&s.model.parent!==s.blade)s.blade.add(s.model);rackDisplay(s,'hands');s.owner=null}
  for(let i=0;i<boned;i++)setJoint(p,joints[i],identity);wear(p,p.outfit,p.gear);p.armed=armed
  S.count.value=0;S.i=-1;S.wear.value.fill(0);p.cape.tear?.(0);p.plume.visible=true;p.plume.rotation.z=0;p.worn.heaume.m.rotation.z=0;p.eyes.rotation.z=0
  for(const o of [...p.hands,...p.legs]){o.nu=o.perdu=o.bande=false;o.decouvert=null;if(o.cap)o.cap.visible=false;for(const m of o.skin){m.material=p.skinMat;if(m.entier10){m.geometry=m.entier10;m.entier10=null}}}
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
 if(name==='hit'&&e.p.cape?.visible&&e.kind==='hit'&&(e.q.weapon==='spear'||blades.has(e.q.weapon))&&e.p.cape.tear){const k=Math.round((typeof misere==='function'?misere(e.p):clamp((1-e.p.hp/maxHP)*1.15))*6)/6;if(k>e.p.cape.torn)e.p.cape.tear(k)}
 if(name==='tick'){
  for(const p of fighters)if(p.hangs){hangStep(p,e.d);if(p.lean9)p.plume.rotation.z=mix(p.plume.rotation.z,p.lean9,min(1,e.d*9))}
  heapStep(e.d);starStep(e.d)
 }
 if(name==='draw')lureStep()
})
tells.push((o,p=a)=>{const s=strays.find(s=>s.owner===p&&s.model);o.l=s?[+s.x.toFixed(1),+s.z.toFixed(1),Object.keys(weaponStats).indexOf(s.type)]:0})
hears.push(d=>{
 const mine=strays.find(s=>s.owner===b&&s.model),L=Array.isArray(d.l)&&finite(d.l[0],30)&&finite(d.l[1],30)?d.l:null,type=L&&Object.keys(weaponStats)[L[2]]
 if(L&&type&&type!=='hands'){if(!mine){if(b.weapon===type){fight.unhand(b,b.h+PI,4);const s=strays.find(s=>s.owner===b&&s.model);if(s&&!s.flying)settlePad(s,L[0],L[1],s.turn)}else{const s=strayPad();rackDisplay(s,type,b);Object.assign(s,{born:t,owner:b});settlePad(s,L[0],L[1],b.h)}}
  else if(!mine.flying&&hypot(mine.x-L[0],mine.z-L[1])>.12)settlePad(mine,L[0],L[1],mine.turn);else if(mine.flying){mine.x=L[0];mine.z=L[1]}
  const s=strays.find(s=>s.owner===b&&s.model);if(s)s.kept=true}
 else if(mine){if(mine.flying){const i=heap.indexOf(mine.flying);if(i>=0){world.remove(heap[i].g);heap.splice(i,1)}mine.flying=null;mine.blade.add(mine.model)}rackDisplay(mine,'hands');mine.owner=null}
})
for(const p of fighters)mend(p)
//@@ masse.js
'use strict'
const waves=[],dustMax=90,waveSpeed=10.5,waveReach=c=>2.7+1.7*c
let warnRing=null,shockRing=null,puffs=null,cracks=[],crackNo=0
if(!R.software){
 const paint=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,side:T.DoubleSide})
 warnRing=new T.Group();warnRing.add(new T.Mesh(new T.RingGeometry(.95,1,64).rotateX(-PI/2),paint(0xff9a2e,.95)),new T.Mesh(new T.CircleGeometry(1,64).rotateX(-PI/2),paint(0xffb347,.42)));{const o=warnRing.children[1],n=o.geometry.attributes.position.count,C=new Float32Array(n*4).fill(1);C[3]=.06;o.geometry.setAttribute('color',new T.BufferAttribute(C,4));o.material.vertexColors=true}
 warnRing.visible=false;world.add(warnRing)
 shockRing=new T.Mesh(new T.RingGeometry(.8,1,72,3).rotateX(-PI/2),paint(0xfff0cf,.8));shockRing.visible=false;world.add(shockRing)
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(dustMax*3),3));g.setAttribute('puffy',new T.BufferAttribute(new Float32Array(dustMax*2),2));g.setDrawRange(0,0)
 puffs=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{map:{value:softDot()},tall:{value:800}},
  vertexShader:'attribute vec2 puffy;uniform float tall;varying float vA;void main(){vA=puffy.y;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(tall*.5,puffy.x*tall*projectionMatrix[1][1]/max(.3,-p.z));}',
  fragmentShader:'uniform sampler2D map;varying float vA;void main(){float k=texture2D(map,gl_PointCoord).a;vec2 q=gl_PointCoord-.5;vec3 c=mix(vec3(.93,.74,.5),vec3(.74,.5,.29),smoothstep(-.15,.4,q.y));gl_FragColor=vec4(c,k*vA);\n#include <colorspace_fragment>\n}'}));puffs.frustumCulled=false;puffs.renderOrder=2;world.add(puffs)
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
const voices={hands:{hz:300,ring:.1,weight:.45,edge:0},sword:{hz:1180,ring:.3,weight:.5,edge:1},sun:{hz:1420,ring:.46,weight:.55,edge:1.1},spear:{hz:1690,ring:.2,weight:.4,edge:.7},axe:{hz:760,ring:.26,weight:.8,edge:.9},hammer:{hz:270,ring:.55,weight:1.25,edge:0}}
const shells={tete:{k:.82,ring:1.7,amp:1.1},torse:{k:.6,ring:1.05,amp:1.1},bras:{k:1.12,ring:.7,amp:.9},jambe:{k:.95,ring:.62,amp:.9},ecu:{k:.48,ring:.5,amp:1}}
const chords=[[1,2.76,5.4],[1,2.32,4.25],[1,2.94,4.8],[1,1.98,3.62]]
let lastChord=-1,lastSound=null
const near9=(x,k=.06)=>x*(1+(Math.random()*2-1)*k)
function timbre(weapon,zone,nu,worn=0,kind='hit'){
 const v=voices[kind==='hit'?weapon:'hands']||voices.hands,s=shells[zone==='tete'||zone==='torse'||zone==='ecu'?zone:zone?.startsWith('bras')?'bras':'jambe']
 const n=chords.length,c=lastChord=(lastChord+1+Math.floor(Math.random()*(n-1)))%n
 return nu?{matter:'mat',hz:near9(kind==='kick'?150:205-62*v.weight),ring:.09+.05*v.weight,weight:v.weight,edge:kind==='hit'?v.edge:0,chord:c}:{matter:zone==='ecu'?'bois':'metal',hz:near9(v.hz*s.k*(1-.22*worn)),ring:v.ring*s.ring*(1-.45*worn),weight:v.weight,edge:kind==='hit'?v.edge:0,amp:s.amp,rattle:worn>.4?worn:0,chord:c}
}
function play9(o,vol=1){
 lastSound=o;if(!audioOn())return
 const w=o.weight
 if(o.matter==='mat'){
  const [k,slap,dry]=[[1,1,1],[.86,1.3,.7],[1.17,.78,1.3],[.94,1.55,1.05]][o.chord]
  tone(o.hz*k,62,.13+.09*w,'triangle',.3*vol*(.7+.5*w));foley(near9(520*slap,.1),170,(.09+.05*w)/dry,.5*vol*dry);foley(near9(1500*slap,.15),500,.045,.2*vol*dry);if(o.edge)foley(near9(4300,.14),1500,.1*k,.14*o.edge*vol);return
 }
 const wood=o.matter==='bois';chords[o.chord].forEach((k,i)=>{const f=near9(o.hz*k,.012);if(f<9000)tone(f,f*.985,max(.05,o.ring*(1-.24*i)),i?'sine':'triangle',(wood?.05:.1)*vol*o.amp*(w>1?1.25:1)/(1+i*(w>1?.25:.8)))})
 foley(near9(wood?620:3100,.12),wood?170:700,wood?.13:.07,(wood?.4:.27)*vol);tone(near9(wood?165:125),52,.1+.12*w,'sine',min(.2,.24*w)*vol+.05)
 if(o.edge&&!wood)foley(near9(6200,.1),3600,.09,.07*o.edge*vol)
 if(o.rattle)for(const d of [70,135])later(()=>{const f=near9(1900,.2);tone(f,f*.97,.05,'triangle',.035*o.rattle);foley(4200,2400,.03,.05*o.rattle)},d)
}
fight.knock=(p,q,kind,spot)=>{
 const c=p.corps;if(!c)return false
 if(!spot){
  const bare=!hasShield(p)&&!p.armed;play9(bare?timbre(q.weapon,'brasG',c.fer.brasG<=0||typeof poings26==='object'&&!poings26.couvert(p,'brasG'),0,kind):timbre(q.weapon,'ecu',false,0,kind),bare?.8:1);if(!bare&&kind==='hit'&&voices[q.weapon].edge)clangRing(q.weapon);return true
 }
 const f=c.fer[spot.z]/places[spot.z].fer;play9(timbre(q.weapon,spot.z,spot.nu,1-f,kind));return true
}
const clangRing=w=>{const f=near9(voices[w].hz*1.35);tone(f,f*.97,.24,'triangle',.06);tone(f*1.71,f*1.69,.3,'sine',.045)}
fight.swish=p=>{const v=voices[p.weapon],g=p.geste?gestes[p.geste].d:1;foley(near9(3300-1650*v.weight),near9(260),.15+.1*v.weight*g,.2+.16*v.weight);return true}
fight.clink=(force=1,kind='plaque')=>{if(!audioOn())return;if(kind==='membre'){foley(300,110,.09,.2*force);return}const f=near9(kind==='arme'?1350:940,.16);chords[Math.floor(Math.random()*4)].forEach((k,i)=>tone(f*k,f*k*.98,(kind==='arme'?.26:.15)/(1+i*.5),i?'sine':'triangle',.075*force/(1+i)));foley(2600,700,.05,.1*force)}
fight.boom=c=>{if(!audioOn())return true;tone(near9(96),30,.62+.3*c,'sine',.36);tone(near9(190),52,.3,'triangle',.24);foley(near9(420),80,.5+.2*c,.5);foley(1500,240,.3,.26);later(()=>foley(700,200,.6,.12+.08*c),90);for(const k of [1,2.4,3.9])tone(near9(210*k,.02),200*k,.5/k+.15,'triangle',.05);return true}
//@@ pas.js
'use strict'

const grenier=(()=>{
 const F=32000,{sin,cos,max,min,abs,floor,random,round,ceil,sqrt,exp,PI}=Math,tau=2*PI,moules={},sacs={},al=(a,b)=>a+(b-a)*random(),chance=k=>random()<k,toile=d=>new Float32Array(ceil(d*F))
 const mode=(x,q,f,a,k)=>{const w=tau*f/F,r=exp(-1/(a*F)),c=2*r*cos(w),d=r*r,i0=max(0,round(q*F)),n=min(x.length,i0+ceil(a*F*7));let p=0,s=k*r*sin(w);for(let i=i0;i<n;i++){x[i]+=p;const y=c*s-d*p;p=s;s=y}}
 const souffle=(x,q,{a=.002,d=.03,lo=300,hi=4000,k=1,n=0,rude=0})=>{
  const A=1-exp(-tau*hi/F),B=1-exp(-tau*lo/F),r=exp(-1/(d*F)),m=max(1,round(a*F)),i0=max(0,round(q*F)),fin=min(x.length,i0+m+ceil(d*F*7)),seuil=n/F,fort=n?sqrt(1/max(seuil,.002))*.8:1;let l=0,h=0,b=0,e=1,ph=6*random(),gris=1
  for(let i=i0;i<fin;i++){const u=i-i0,v=u<m?u/m:(e*=r);if(rude){ph+=tau*rude/F*(.7+.6*random());gris=.35+.65*max(0,sin(ph))}const o=n?(random()<seuil?(random()*2-1)*fort:0):random()*2-1;l+=A*(o*v*gris-l);h+=A*(l-h);b+=B*(h-b);x[i]+=k*(h-b)}}
 const glisse=(x,q,f0,f1,a,k,g=.25)=>{const r=exp(-1/(a*F)),v=exp(-1/(a*g*F)),i0=max(0,round(q*F)),n=min(x.length,i0+ceil(a*F*6));let p=0,e=k,d=1;for(let i=i0;i<n;i++){d*=v;e*=r;p+=tau*(f1+(f0-f1)*d)/F;x[i]+=e*sin(p)*min(1,(i-i0)/24)}}
 const masse=(x,q,f0,f1,a,k)=>glisse(x,q,f0,f1,a,k),bulle=(x,q,f,a,k)=>glisse(x,q,f,f*al(1.25,1.7),a,k,1.6)
 const doser=(x,v)=>{const A=1-exp(-tau*420/F);let l=0,e=0,haut=0;for(const s of x){l+=A*(s-l);const y=s-l*.8;e+=y*y}const k=v/sqrt(e/(F*.1)+1e-9),n=x.length,f=min(n>>2,190);for(let i=0;i<n;i++){x[i]*=k*(n-i<f?(n-i)/f:1);haut=max(haut,abs(x[i]))}if(haut>.95)for(let i=0;i<n;i++)x[i]*=.95/haut;return x}
 const forger=k=>{const m=moules[k],x=toile(m.d);m.f(x);return doser(x,m.v)}
 const sac=k=>sacs[k]??={g:[],der:-1,tour:0,vieux:0}
 const choisir=k=>{const s=sac(k),n=moules[k].n;let i=floor(random()*(s.der<0?n:n-1));if(s.der>=0&&i>=s.der)i++;s.der=i;return i}
 const crus={}
 const prendre=(k,i,calme=true)=>{const s=sac(k),m=moules[k];if(calme&&++s.tour>11&&(R.software||crus[k]?.length)){s.tour=0;s.vieux=(s.vieux+1)%m.n;s.g[s.vieux]=null}return s.g[i]??=(()=>{const x=crus[k]?.pop()||forger(k),b=sound.createBuffer(1,x.length,F);b.copyToChannel?b.copyToChannel(x,0):b.getChannelData(0).set(x);return b})()}
 const G={F,moules,al,chance,mode,souffle,masse,bulle,glisse,forger,choisir,vives:0,nees:0,
  mouler(k,d,v,n,f){moules[k]={d,v,n,f}},
  garnir(k){const m=moules[k];if(!m||(crus[k]?.length||0)>=m.n-(sacs[k]?.g.filter(Boolean).length||0)+1)return false;(crus[k]??=[]).push(forger(k));return true},
  voix(k,{i=choisir(k),g=1,v=1,q=0,vers=master,echo=null,calme}={}){
   if(!audioOn()||G.vives>22)return null
   const s=sound.createBufferSource(),n=sound.createGain();s.buffer=prendre(k,i,calme);s.playbackRate.value=v;n.gain.value=g;s.connect(n);n.connect(vers);if(echo)n.connect(echo)
   G.vives++;G.nees+=2;s.onended=()=>{G.vives--;s.disconnect();n.disconnect()};s.start(sound.currentTime+max(0,q));return s}}
 return G
})()

{
 const {mouler,mode,souffle,masse,bulle,al,chance}=grenier,va=(k,e=.5)=>k*al(1-e,1+e)
 const pave=(x,q=0,k=1)=>{const b=al(160,246);mode(x,q,b,al(.015,.024),va(.62*k));mode(x,q,b*al(2,2.8),al(.009,.015),va(.8*k));mode(x,q,al(800,1420),al(.005,.009),va(.7*k,.6));mode(x,q,al(1700,2900),al(.0024,.0044),va(.46*k,.7));souffle(x,q,{a:.0004,d:al(.0018,.0036),lo:1300,hi:al(4200,7000),k:va(1.9*k,.6)});masse(x,q,al(118,140),70,.017,va(.42*k))}
 const arete=(x,q,k)=>{mode(x,q,al(700,1900),al(.004,.008),k);souffle(x,q,{a:.0003,d:.0018,lo:1600,hi:6000,k:k*1.1})}
 mouler('paveT',.15,.07,8,x=>{pave(x);souffle(x,.002,{a:.006,d:al(.01,.032),lo:1700,hi:5600,k:va(1.2,.85),n:900});if(chance(.62))arete(x,al(.008,.03),al(.2,.65))})
 mouler('paveP',.13,.045,8,x=>{const b=al(230,372);mode(x,0,b,al(.008,.013),va(.6));mode(x,0,al(960,1900),al(.004,.007),va(.55,.7));souffle(x,0,{a:.0008,d:al(.002,.004),lo:1200,hi:5200,k:va(.9,.7)});souffle(x,.003,{a:al(.005,.018),d:al(.014,.038),lo:1300,hi:al(3600,5600),k:va(1.5,.7),n:al(1000,2200)});if(chance(.42))arete(x,al(.01,.042),al(.15,.45))})
 mouler('galetT',.16,.07,7,x=>{pave(x,0,al(.7,1));let q=0;for(let i=0,n=2+floor(al(0,2.9));i<n;i++)arete(x,q+=al(.007,.026),al(.25,.9))})
 mouler('galetP',.15,.05,7,x=>{let q=0;mode(x,0,al(220,350),.011,va(.6));for(let i=0,n=2+floor(al(0,2.9));i<n;i++){arete(x,q,al(.25,.8));q+=al(.008,.03)}souffle(x,.004,{a:.01,d:.026,lo:1200,hi:4600,k:va(1,.7),n:1100})})
 mouler('dalleT',.17,.068,8,x=>{const b=al(134,200);mode(x,0,b,al(.018,.032),va(.7));mode(x,0,b*al(2.6,3.3),al(.011,.017),va(.9));mode(x,0,al(560,920),al(.009,.014),va(.8,.6));mode(x,0,al(1250,2150),al(.0035,.006),va(.5,.7));souffle(x,0,{a:.0004,d:al(.0022,.004),lo:1000,hi:al(3600,5600),k:va(1.5,.6)});masse(x,0,al(108,128),62,.02,va(.5))})
 mouler('dalleP',.12,.042,8,x=>{mode(x,0,al(200,320),al(.01,.015),va(.7));mode(x,0,al(700,1250),al(.005,.009),va(.6,.6));souffle(x,0,{a:.0007,d:al(.002,.0036),lo:1100,hi:4600,k:va(.8,.7)});souffle(x,.003,{a:al(.004,.014),d:al(.009,.026),lo:1100,hi:3900,k:va(.6,.8)})})
 const planche=(x,b,k,q=0)=>{mode(x,q,b,al(.03,.06)*k,va(.85,.65));mode(x,q,b*al(1.8,2.55),al(.02,.044)*k,va(.9,.65));mode(x,q,b*al(2.9,4.3),al(.012,.026)*k,va(1,.7));mode(x,q,b*al(4.8,7.6),al(.006,.015)*k,va(.8,.8));mode(x,q,al(1200,2600),al(.002,.005),va(.36,.85))}
 Object.assign(grenier,{planche,arete});mouler('boisT',.24,.07,8,x=>{planche(x,al(98,176),1);souffle(x,0,{a:.0008,d:al(.0022,.006),lo:450,hi:al(1900,4200),k:va(1.3,.75)});masse(x,0,95,58,.028,va(.42))})
 mouler('boisP',.17,.043,8,x=>{planche(x,al(160,255),.62);souffle(x,.002,{a:al(.004,.013),d:al(.01,.03),lo:650,hi:3000,k:va(.6,.8)})})
 mouler('creuxT',.34,.074,8,x=>{const b=al(72,110);planche(x,b,1.6);mode(x,.001,al(200,285),al(.04,.06),va(.6));souffle(x,0,{a:.001,d:.004,lo:400,hi:al(1900,3200),k:va(.95,.6)});if(chance(.42)){const q=al(.012,.04);mode(x,q,al(360,680),.012,al(.2,.5));souffle(x,q,{a:.0006,d:.003,lo:600,hi:3000,k:.4})}})
 mouler('creuxP',.24,.046,8,x=>{planche(x,al(114,186),1.05);souffle(x,.002,{a:al(.004,.011),d:al(.012,.026),lo:600,hi:2800,k:va(.55,.8)})})
 mouler('grince',.24,.02,6,x=>{let q=.01,p=al(.011,.017);const f=al(430,720);while(q<.2){mode(x,q,f*al(.97,1.03),.005,.5);mode(x,q,f*2.7,.0028,.3);q+=p*=al(.93,1.02)}})
 mouler('tapisT',.13,.026,7,x=>{masse(x,0,al(100,118),60,.021,va(.8,.3));souffle(x,0,{a:.003,d:al(.012,.02),lo:100,hi:al(420,640),k:va(3)});souffle(x,.004,{a:.01,d:al(.018,.034),lo:1100,hi:2800,k:va(.2,.7)});mode(x,.001,al(112,150),.026,va(.24))})
 mouler('tapisP',.12,.018,7,x=>{masse(x,0,122,76,.013,va(.4));souffle(x,0,{a:al(.004,.009),d:al(.014,.026),lo:110,hi:al(520,800),k:va(2.4)});souffle(x,.004,{a:.012,d:al(.016,.032),lo:1200,hi:3000,k:va(.24,.7)})})
 mouler('terreT',.17,.044,8,x=>{masse(x,0,al(114,136),62,.024,va(.8,.35));souffle(x,0,{a:.0014,d:al(.01,.022),lo:140,hi:al(760,1200),k:va(2.9)});souffle(x,.004,{a:.005,d:al(.02,.05),lo:700,hi:3000,k:va(1.6,.8),n:al(180,360)})})
 mouler('terreP',.17,.033,8,x=>{masse(x,0,140,86,.013,va(.3));souffle(x,0,{a:al(.005,.014),d:al(.018,.04),lo:240,hi:al(1150,1900),k:va(1.5)});souffle(x,.005,{a:al(.006,.016),d:al(.026,.05),lo:800,hi:3200,k:va(1.6,.75),n:al(240,480)})})
 mouler('herbeT',.24,.034,8,x=>{masse(x,0,al(94,110),60,.02,va(.4));souffle(x,0,{a:.006,d:al(.015,.026),lo:110,hi:al(520,800),k:va(1.3)});souffle(x,.002,{a:al(.01,.026),d:al(.028,.062),lo:al(900,1500),hi:al(3000,4700),k:va(1.7),n:al(900,2100)})})
 mouler('herbeP',.26,.03,8,x=>{souffle(x,0,{a:al(.016,.046),d:al(.03,.066),lo:al(1000,1700),hi:al(3300,5000),k:va(1.8,.35),n:al(700,1700)});for(let i=0,n=floor(al(0,4.9));i<n;i++)souffle(x,al(.01,.1),{a:.0003,d:al(.0009,.0024),lo:1400,hi:5200,k:al(.3,1.1)})})
 mouler('sableT',.19,.042,8,x=>{masse(x,0,al(88,102),56,.02,va(.34));souffle(x,0,{a:.002,d:al(.01,.018),lo:130,hi:al(620,980),k:va(1.2)});souffle(x,.001,{a:al(.004,.013),d:al(.02,.046),lo:al(420,620),hi:al(2900,4300),k:va(1.7,.35),n:al(3600,6400)})})
 mouler('sableP',.24,.034,8,x=>{souffle(x,0,{a:al(.01,.03),d:al(.026,.064),lo:al(560,900),hi:al(2700,4200),k:va(1.7,.35),n:al(2000,5200)})})
 mouler('eauT',.28,.052,7,x=>{masse(x,0,142,74,.018,va(.36));souffle(x,0,{a:al(.002,.005),d:al(.028,.064),lo:480,hi:al(3700,5600),k:va(1.5,.3)});for(let i=0,n=3+floor(al(0,2.9));i<n;i++)bulle(x,al(.02,.13),al(420,1150),al(.008,.018),al(.1,.3))})
 mouler('eauP',.3,.038,7,x=>{souffle(x,0,{a:.012,d:al(.034,.074),lo:1100,hi:6000,k:va(.8),n:2600});for(let i=0,n=4+floor(al(0,3.9));i<n;i++)bulle(x,al(.01,.19),al(520,1700),al(.006,.014),al(.12,.36))})
 mouler('boueT',.2,.042,7,x=>{masse(x,0,118,60,.026,va(.6));souffle(x,0,{a:al(.004,.009),d:al(.02,.044),lo:190,hi:al(1000,1600),k:va(2.4,.3),rude:al(38,64)})})
 mouler('boueP',.22,.03,7,x=>{souffle(x,0,{a:al(.014,.026),d:.036,lo:300,hi:1800,k:va(1.4,.3),rude:al(44,80)});for(let i=0;i<3;i++)bulle(x,al(.02,.12),al(220,520),al(.01,.02),al(.15,.5))})
 mouler('nuT',.12,.034,7,x=>{masse(x,0,142,84,.018,va(.5));souffle(x,0,{a:.001,d:al(.006,.013),lo:260,hi:al(1300,2200),k:va(1.7,.3)})})
 mouler('maille',.17,.02,8,x=>{for(let i=0,n=12+floor(al(0,18));i<n;i++){const q=al(0,1)*al(.02,.11);mode(x,q,al(3000,7600),al(.003,.009),al(.1,.5)*(1-q*6))}souffle(x,0,{a:.014,d:.034,lo:3200,hi:8000,k:.14})})
 mouler('plaque',.26,.02,8,x=>{const un=(q,k)=>{const f=al(1250,2600);[1,al(1.38,1.6),al(2,2.3),al(2.7,3.2)].forEach((r,i)=>mode(x,q,f*r,.046/(1+i*.6)*al(.6,1.4),va(k/(1+i*.7))));mode(x,q,al(400,700),.012,va(.55*k));souffle(x,q,{a:.0004,d:.002,lo:2200,hi:7000,k:.3*k})};un(0,1);if(chance(.55))un(al(.03,.095),al(.25,.7))})
 mouler('cuir',.2,.017,7,x=>{let q=.004,p=al(.006,.011);const f=al(480,900),n=7+floor(al(0,7));for(let i=0;i<n;i++){const k=sin(PI*(i+.6)/n);mode(x,q,f*al(.96,1.05),.0044,k);mode(x,q,f*al(2.2,2.7),.0022,.45*k);q+=p*=al(.9,1.04)}})
 mouler('etoffe',.32,.018,7,x=>{souffle(x,0,{a:al(.03,.055),d:al(.045,.075),lo:260,hi:1700,k:1,rude:al(11,19)})})
 mouler('racle',.3,.03,7,x=>{souffle(x,0,{a:al(.03,.07),d:al(.03,.05),lo:650,hi:3300,k:1.2,rude:al(70,140)});souffle(x,.01,{a:.04,d:.04,lo:1500,hi:5200,k:va(.8),n:700})})
 mouler('sabotT',.13,.07,8,x=>{const b=al(520,800);mode(x,0,b,al(.01,.016),va(1,.35));mode(x,0,b*al(1.8,2.35),al(.007,.011),va(.8));mode(x,0,al(2600,4300),.006,va(.34,.7));masse(x,0,182,92,.016,va(.5));souffle(x,0,{a:.0004,d:.0026,lo:1300,hi:6000,k:va(1,.6)});const q=al(.006,.017);mode(x,q,b*al(1.03,1.34),.009,al(.25,.7));souffle(x,q,{a:.0004,d:.002,lo:1500,hi:6000,k:al(.2,.6)})})
 mouler('sabotM',.2,.052,8,x=>{masse(x,0,al(102,120),58,.034,va(.9,.35));souffle(x,0,{a:.003,d:al(.014,.032),lo:120,hi:al(760,1200),k:va(2.4)});souffle(x,.004,{a:.01,d:al(.024,.046),lo:900,hi:3600,k:va(1.2,.7),n:900})})
}

const sols9={pave:{f:1,h:'pierre'},galet:{f:1,h:'pierre'},dalle:{f:.95,h:'pierre'},brique:{m:'dalle',f:.92,v:1.12,h:'pierre'},bois:{f:.95,h:'bois'},creux:{f:1,h:'bois'},tapis:{f:.75,h:'tapis'},terre:{f:.85,h:'terre'},herbe:{f:1,h:'herbe'},sable:{f:.95,h:'sable'},eau:{f:1,h:'eau'},boue:{f:.9,h:'eau'}}
const semelle={on:true,dernier:null,combat:false,vus:new WeakMap(),habitude:{},marche:0,force:.22,
 salles:{taverne:{tapis:[[-3.4,1.9,1.35]]},logis:{tapis:[[-.2,.6,3.3,2.3]]}}}
{
 const S=semelle,{al,chance,choisir,voix}=grenier,matieres=['pave','dalle','terre','sable','herbe','bois','galet','brique']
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
 const tramer=q=>{const {nu,nv,plan}=q,X=q.X=new Float64Array((nu+1)*(nv+1)),Z=q.Z=new Float64Array(X.length),c=q.c=[1e9,-1e9,1e9,-1e9];let n=0;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const [x,z]=plan(i/nu,j/nv);X[n]=x;Z[n++]=z;if(x<c[0])c[0]=x;if(x>c[1])c[1]=x;if(z<c[2])c[2]=z;if(z>c[3])c[3]=z}return c}
 const preparer=()=>{if(!nappes)S.relever();const l=nappes.filter(q=>!q.c).slice(0,9);for(const q of l)tramer(q);if(l.length)later(preparer,45)}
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
   return {k:k>.55?B:A,k2:k>.78||k<.25?undefined:k>.55?A:B,eau:clamp((e-.13)/.15)}}
  return null
 }
 const surTapis=(L,x,z)=>L?.some(([X,Z,w,d])=>d===undefined?hypot(x-X,z-Z)<w:abs(x-X)<w/2&&abs(z-Z)<d/2)
 S.sol=(X,Z,salle=null)=>{
  if(salle){const o=S.salles[salle.k]||{},x=toTown(X,Z).x-salle.x,z=toTown(X,Z).z-salle.z,chez=salle.k==='logis'&&typeof nid==='object'&&nid.pose.some(q=>nidGoods[q.k]?.kind==='tapis'&&nidOver(q,x,z));return {k:chez||surTapis(o.tapis,x,z)?'tapis':o.sol||'bois',eau:0,echo:'salle'}}
  const p=toTown(X,Z);let r
  if(roam?.active&&horsLice9(p)){
   const q=lieuxPres(p.x,p.z).find(q=>!q.room&&inside(q,p.x,p.z)),mer=q?.k==='ponton'||q?.k==='bout'
   r=q?.seuil?{k:'bois',eau:0}:nappeEn(p.x,p.z)||{k:{passage:'dalle',cour:'dalle',portail:'dalle',descente:'galet',quai:'dalle',mole:'dalle',allee:'sable',lices:'herbe',pre:'terre',sentier:'terre',ponton:'bois',bout:'bois'}[q?.k]||'pave',eau:0};if(mer||r.k==='bois'&&p.x>34)r.k='creux'
   r.echo=q?.roof?'voute':p.z>46.4&&p.z<50.2&&abs(p.x)<3.4||abs(p.x-17.4)<1.3&&abs(p.z-67)<3?'porche':'';return r
  }
  const pad=platformAt(X,Z),L=hypot(X,Z);if(pad)return {k:layout==='pont'?'creux':layout==='marche'||pad.axis==='z'?'dalle':'bois',eau:0,echo:''}
  const h=typeof piste==='object'&&piste?piste.humide(X,Z):0;if(h>.45)return {k:h>.8?'eau':'boue',eau:0,echo:''}
  return L<2.8||L>16.6&&L<17.9?{k:'dalle',k2:'sable',eau:0,echo:''}:{k:'sable',eau:0,echo:''}
 }

 const portes9={gladiateur:[0,.1,.42],viking:[.3,.06,.34],croise:[.62,.06,.12],jade:[.5,.1,.1],dragon:[.5,.12,.1]},tenueDe=p=>{if(p.outfit&&p.outfit!=='armure')return null;const T=portes9[souche12(p.look?.armure)]||[.26,.24,.14],n=p.nippes;return n?[n.plastron?T[0]:0,n.jambes?T[1]:0,T[2]]:T}
 const hachage=(x,z)=>{const n=Math.sin(floor(x*1.7)*12.9898+floor(z*1.7)*78.233)*43758.5453;return n-floor(n)}
 const usure=(h)=>clamp(.68*(S.habitude[h]||0)+.32*S.marche)
 S.vieillir=(h,dt,arret)=>{
  for(const k in S.habitude)S.habitude[k]*=Math.exp(-dt/(arret?3.4:26));if(arret){S.marche*=Math.exp(-dt/3.4);return}
  const q=S.habitude[h]||0;S.habitude[h]=q+(1-q)*(1-Math.exp(-dt/11));S.marche+=(1-S.marche)*(1-Math.exp(-dt/26))
 }
 S.tirer=(p,l,vel,ou=S.sol(l?.px??p.x,l?.pz??p.z,p===a?roomNow:null))=>{
  let v=S.vus.get(p);if(!v)S.vus.set(p,v={t:-9,fort:false,suite:0,phrase:1,vel:0,relance:6,peau:al(.98,1.02)})
  const moi=p===a,dt=t-v.t,connu=k=>sols9[k]?k:'dalle',K=connu(ou.k),o=sols9[K],m=o.m||K,K2=ou.k2&&connu(ou.k2),m2=K2?sols9[K2].m||K2:m
  if(moi){if(dt>.9||dt<0)S.vieillir('',clamp(abs(dt)-.5,0,30),true);else S.vieillir(o.h,dt,false);if(vel>4.4&&v.vel<3&&dt<1.5){for(const k in S.habitude)S.habitude[k]*=.5;S.marche*=.45}}
  const presse=dt>=0&&dt<.17;let fort=!presse||!v.fort;if(presse&&fort&&++v.suite>v.relance){fort=false;v.suite=0;v.relance=floor(al(4,10))}
  v.phrase=clamp(v.phrase+al(-.09,.09)+(1-v.phrase)*.12,.78,1.2)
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

 let R9=null
 const reseau=()=>{if(R9?.sound===sound)return R9;const bus=sound.createGain();bus.gain.value=1;bus.connect(master);const place=()=>{if(!sound.createStereoPanner)return {n:bus,p:0};const n=sound.createStereoPanner();n.connect(bus);return {n,p:0}};return R9={sound,bus,moi:[place(),place()],eux:[place(),place(),place()],tour:0}}
 const poser=(c,v)=>{if(c.n.pan&&abs(c.p-v)>.01){c.n.pan.value=v;c.p=v}return c.n}
 const repond=k=>{const N=reseau();if(!sound.createConvolver)return null;return N[k]??=(()=>{const [d,hi,g]=k==='voute'?[.95,3400,.4]:k==='porche'?[.5,3000,.24]:[.34,2100,.24],F=sound.sampleRate||44100,n=floor(d*F),b=sound.createBuffer(1,n,F),x=b.getChannelData(0),A=1-Math.exp(-tau*hi/F);let l=0,e=0;for(let i=floor(.009*F);i<n;i++){const u=i/n;l+=A*(1-.6*u)*((Math.random()*2-1)*Math.exp(-6.2*u)-l);x[i]=l;e+=l*l}const c=sound.createConvolver(),s=sound.createGain();c.normalize=false;for(let i=0;i<n;i++)x[i]/=Math.sqrt(e);c.buffer=b;s.gain.value=g;s.connect(c);c.connect(N.bus);return s})()}
 const lieu=(x,z)=>{const dx=x-a.x,dz=z-a.z,L=hypot(dx,dz);return [clamp((dx*cos(yaw)-dz*sin(yaw))/6,-.8,.8),L]}
 S.poids=()=>R9?{fixes:1+R9.moi.length+R9.eux.length}:null
 S.jouer=(o,k=1)=>{
  S.dernier=o;if(!audioOn())return 0;const N=reseau(),moi=o.p===a;let sortie,g=k*S.force
  if(moi){sortie=poser(N.moi[o.cote<0?0:1],o.cote*.09);if(S.combat)g*=.55}
  else{
   const [pan,L]=lieu(o.p.x,o.p.z);if(L>13)return 0;const v=S.vus.get(o.p),vient=clamp(((v.loin??L)-L)*5,-.3,1);v.loin=L;const dos=S.combat&&(o.p.x-a.x)*-sin(yaw)+(o.p.z-a.z)*-cos(yaw)<0;g*=(S.combat?1.05+.35*vient:.5)*(dos?1.3:1)/(1+(L/(S.combat?6.5:4.2))**2);sortie=poser(N.eux[N.tour=(N.tour+1)%N.eux.length],pan)
  }
  if(g*o.g<.012)return 0
  const echo=o.echo?repond(o.echo):null;let n=0
  for(const c of o.couches)if(voix(c.k,{i:c.i,g:c.g*g,v:c.v,q:c.q,vers:sortie,echo:c.k==='etoffe'||c.k==='cuir'?null:echo,calme:!S.combat}))n+=2
  return n
 }
 const baisser=(k=.3,d=.3)=>{if(!audioOn()||!R9||R9.sound!==sound)return;const g=R9.bus.gain,q=sound.currentTime;g.cancelScheduledValues?.(q);g.setTargetAtTime(k,q,.008);g.setTargetAtTime(1,q+d,.12)}

 let pose9=null,bouge=0,repos=8,racla=true,vu={x:0,z:0,t:0}
 stepSound=p=>{pose9=p}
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
   if(t>vu.t){if(hypot(a.x-vu.x,a.z-vu.z)>.7*(t-vu.t))bouge=t;vu.x=a.x;vu.z=a.z;vu.t=t}
   if(!racla&&t-bouge>.12){racla=true;repos=al(7,17);if(!a.air&&!a.ride&&!a.k&&chance(.7))racler(.75)}
   if(racla&&t-bouge>repos&&!S.combat&&!a.ride&&!paused){repos+=al(9,24);if(chance(.6)){const k=chance(.5)?'cuir':'maille';if(audioOn())voix(k,{g:.3*al(.6,1),v:al(.85,1.15),vers:poser(reseau().moi[0],0)})}}
  }
  else if(nom==='hit')baisser(.22,.34);else if(nom==='block'||nom==='parry'||nom==='break')baisser(.3,.26)
  else if(nom==='town'&&e.open&&!nappes)later(preparer,900)
 })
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
const bruitage={attente:null,compte:{}}
let sonMenu=()=>false
{
 const {mouler,mode,souffle,masse,glisse,planche,arete,al,chance,voix,choisir}=grenier,B=bruitage,va=(k,e=.5)=>k*al(1-e,1+e)
 const maillon=(x,q,k)=>{const f=al(2100,4600);mode(x,q,f,al(.008,.02),k);mode(x,q,f*al(1.4,1.7),al(.005,.012),.6*k);souffle(x,q,{a:.0003,d:.0012,lo:2500,hi:7000,k:.3*k})}
 mouler('mSurvol',.1,.05,6,x=>{planche(x,al(330,430),.3);souffle(x,0,{a:.0006,d:.002,lo:700,hi:3200,k:.4})})
 mouler('mChoix',.14,.07,6,x=>{planche(x,al(250,340),.46);souffle(x,0,{a:.0004,d:.003,lo:600,hi:3600,k:va(1)});masse(x,0,150,96,.014,.4)})
 mouler('mOuvre',.39,.09,4,x=>{planche(x,al(136,178),.95);souffle(x,0,{a:.0004,d:.004,lo:450,hi:3800,k:1.3});const q=al(.05,.075);planche(x,al(190,240),.6,q);souffle(x,q,{a:.0004,d:.003,lo:700,hi:3600,k:.6});let c=al(.08,.11);for(let i=0,n=5+floor(al(0,3.9));i<n&&c<.33;i++){maillon(x,c,va(.34)*(1-c*1.6));c+=al(.022,.052)}})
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
  if(!audioOn()){B.attente={k,q:Date.now()};return false}
  const q=sound.currentTime;if(dernier9.k===k&&q-dernier9.q<.04&&q>=dernier9.q)return false;dernier9={k,q}
  B.compte[k]=(B.compte[k]||0)+1;return !!voix(m[0],{g:m[1]*al(.88,1.1),v:al(.955,1.05)})
 }
 const prete=audioReady;audioReady=()=>{const q=B.attente;if(q&&audioOn()){B.attente=null;if(Date.now()-q.q<900){confirmSound=false;sonMenu(q.k)}}prete()}

 const ouie={},lasse=(k,plus=.06,repos=30)=>{const q=ouie[k]??={v:0,t};q.v*=Math.exp(-max(0,t-q.t)/repos);q.t=t;q.v+=plus*(1-q.v);return 1-.68*ease(q.v)}
 B.lasse=k=>ouie[k]?.v||0
 const cote=(x,z)=>{const w=toWorld(x,z),dx=w.x-a.x,dz=w.z-a.z;return clamp((dx*cos(yaw)-dz*sin(yaw))/8,-.7,.7)}
 let place9=null;const vers=pan=>{if(!sound.createStereoPanner)return master;if(place9?.s!==sound)place9={s:sound,n:0,l:[0,1,2].map(()=>{const p=sound.createStereoPanner();p.connect(master);return p})};const p=place9.l[place9.n=(place9.n+1)%3];p.pan.value=pan;return p}
 const sansBruit=f=>{const a0=tone,b0=foley;tone=foley=()=>{};try{return f()}finally{tone=a0;foley=b0}}
 mouler('enclume',.75,.07,6,x=>{const f=al(960,1340);[1,al(1.8,1.95),al(2.6,2.9),al(3.7,4.1),5.3].forEach((r,i)=>mode(x,0,f*r,[.19,.15,.1,.065,.04][i]*al(.55,1.25),va([1,.8,.6,.4,.25][i])));souffle(x,0,{a:.0003,d:.0024,lo:1800,hi:7000,k:1});masse(x,0,210,110,.016,.8)})
 mouler('ferChaud',.22,.06,6,x=>{const f=al(560,820);mode(x,0,f,.024,1);mode(x,0,f*al(1.7,2.1),.016,.7);mode(x,0,al(2100,3000),.01,.25);souffle(x,0,{a:.0004,d:.005,lo:700,hi:4200,k:1.4});masse(x,0,190,90,.02,1)})
 {const f0=frappeEnclume;frappeEnclume=n=>{sansBruit(()=>f0(n));const L=n.close;if(!(L<17)||roomNow||!audioOn())return
  const g=.55*clamp(1.12-L/17)**1.6*lasse('forge',.05,34),pan=cote(n.x,n.z),mat=chance(.42);voix(mat?'ferChaud':'enclume',{g:g*al(.7,1.15),v:al(.93,1.07),vers:vers(pan)});if(!mat&&chance(.38)){let q=al(.12,.17);for(let i=0,k=1+floor(al(0,1.9));i<k;i++){voix('enclume',{g:g*al(.12,.3)/(1+i),v:al(1,1.12),q,vers:vers(pan)});q+=al(.08,.12)}}}}
 const cri9=(x,q,d,f0,f1,f2)=>{const F=grenier.F,n=min(x.length-floor(q*F),floor(d*F)),i0=floor(q*F),r=al(58,96);let p=0;for(let i=0;i<n;i++){const u=i/n,f=u<.28?mix(f0,f1,ease(u/.28)):mix(f1,f2,ease((u-.28)/.72));p+=tau*f/F;const e=min(1,u*14)*Math.pow(1-u,.7)*(.72+.28*sin(tau*r*i/F));x[i0+i]+=e*(.55*sin(p)+.8*sin(2*p+.4)+.5*sin(3*p)+.26*sin(4*p+.7)+.12*sin(5*p))}}
 mouler('mouetteA',.36,.05,6,x=>{const f=al(560,680);cri9(x,0,al(.24,.35),f,f*al(1.55,1.8),f*al(1.05,1.25))})
 mouler('mouetteB',.18,.045,6,x=>{const f=al(600,740);cri9(x,0,al(.11,.17),f*1.1,f*al(1.4,1.6),f*al(.95,1.1))})
 const mouettes=()=>{const F=flight,b=F.birds?.reduce((p,q)=>nearPlayer(q.x,q.z)<nearPlayer(p.x,p.z)?q:p,F.birds[0]);if(!b||!audioOn())return;const L=nearPlayer(b.x,b.z);if(L>22||here.x<16)return
  const g=.26*clamp(1.2-L/22)*lasse('mouettes',.16,48),p=vers(cote(b.x,b.z)),v=al(.86,1.16),s=Math.random();let q=0
  if(s<.4){voix('mouetteA',{g,v,vers:p});q=al(.36,.46);for(let i=0,n=2+floor(al(0,3.9));i<n;i++){voix('mouetteB',{g:g*(1-.12*i),v:v*(1-.025*i)*al(.97,1.03),q,vers:p});q+=al(.17,.25)}}
  else if(s<.72)for(let i=0,n=1+floor(al(0,1.8));i<n;i++){voix('mouetteA',{g:g*al(.7,1),v:v*al(.95,1.05),q,vers:p});q+=al(.5,.9)}
  else for(let i=0,n=3+floor(al(0,3.5));i<n;i++){voix('mouetteB',{g:g*.7*al(.7,1),v:v*.74*al(.95,1.05),q,vers:p});q+=al(.11,.16)}}
 if(typeof liveGulls==='function'){const vol=liveGulls;liveGulls=d=>{const q=ambience;ambience=99;vol(d);ambience=q;if(flight.cry<0){flight.cry=al(7,24)*(1+B.lasse('mouettes'));mouettes()}}}
 mouler('ailes',.56,.03,6,x=>{let q=0,e=al(.04,.056);for(let i=0;q<.5;i++){souffle(x,q,{a:.005,d:al(.008,.014),lo:al(380,620),hi:al(1900,3000),k:va(1,.3)*(1-q*1.5)});q+=e;e*=al(1.01,1.09)}})
 if(typeof decolle==='function'){const part=decolle;decolle=(b,...o)=>{sansBruit(()=>part(b,...o));const L=hypot(b.x-here.x,b.z-here.z);if(L<12&&!roomNow&&audioOn()&&grenier.vives<14)voix('ailes',{g:.34*(1-L/13)*lasse('ailes',.03,20)*al(.6,1.1),v:al(.85,1.2),q:al(0,.05),vers:vers(cote(b.x,b.z))})}}
 mouler('goutte',.12,.03,8,x=>{const f=al(620,1700);glisse(x,0,f,f*al(1.3,1.9),al(.008,.018),1,1.6);if(chance(.4))glisse(x,al(.02,.06),f*al(1.1,1.5),f*1.9,.009,.5,1.6)})
 const cloche=(k=1)=>{const f=al(389,395);for(const [r,d,a1] of [[.5,2.4,.4],[1,1.9,1],[1.19,1.2,.4],[1.5,.9,.24],[2,.8,.42]])tone(f*r,f*r*.999,d*al(.85,1.1),'sine',.03*k*a1*al(.7,1.2))}
 mouler('braise',.09,.04,8,x=>{souffle(x,0,{a:.0002,d:al(.0008,.003),lo:al(500,1100),hi:al(2600,6000),k:1});if(chance(.35))mode(x,al(0,.02),al(280,620),.012,.5);if(chance(.3))souffle(x,al(.01,.05),{a:.0002,d:.001,lo:900,hi:4200,k:.6})})
 let cloche9=al(18,50),goutte9=0,braise9=.5,coups9=0
 const vie=townLife;townLife=d=>{
  if(ambience<20)ambience=20;if(typeof clapot==='number')clapot=t+1.9
  vie(d);if(!audioOn()||paused)return
  if(!roomNow&&outside&&typeof puits==='object'){const L=hypot(here.x-puits.x,here.z-puits.z);if((goutte9-=d)<0){goutte9=chance(.3)?al(.05,.18):al(.25,1.7);if(L<9)voix('goutte',{g:.13*al(.3,1)*(1-L/9)*lasse('gouttes',.012,24),v:al(.8,1.25),vers:vers(cote(puits.x,puits.z)*.6)})}}
  if((cloche9-=d)<0){if(!coups9)coups9=2+floor(al(0,3.9));if(outside&&!roomNow&&(lens.night||0)<.6)cloche(al(.75,1.1));cloche9=--coups9?al(1.75,2.05):al(75,170)}
 }
 const cordes=new Map(),pincer=f=>{const k=Math.round(f*10);if(!cordes.has(k)){if(cordes.size>26)cordes.clear();const F=grenier.F,n=floor(F*.95),x=new Float32Array(n),P=Math.round(F/f-.5),r=new Float32Array(P);let l=0;for(let i=0;i<P;i++){l+=.42*((Math.random()*2-1)-l);r[i]=l}let e=0;for(let i=0;i<n;i++){const j=i%P,y=r[j];x[i]=y*(n-i<800?(n-i)/800:1);r[j]=.996*(.5*y+.5*r[(j+1)%P]);e+=y*y}const k9=.05/Math.sqrt(e/(F*.3)),b=sound.createBuffer(1,n,F);for(let i=0;i<n;i++)x[i]*=k9;b.copyToChannel?b.copyToChannel(x,0):b.getChannelData(0).set(x);cordes.set(k,{b,v:f*(P+.5)/F})}return cordes.get(k)}
 const note9=(f,g)=>{if(!audioOn()||grenier.vives>18)return;const s=sound.createBufferSource(),n=sound.createGain();const o=pincer(f);s.buffer=o.b;s.playbackRate.value=o.v*al(.998,1.002);n.gain.value=g;s.connect(n);n.connect(master);grenier.vives++;s.onended=()=>{grenier.vives--;s.disconnect();n.disconnect()};s.start(sound.currentTime+al(0,.014))}
 let couplet=0,pas9=0,air9=0
 minstrel=d=>{
  if(!audioOn())return
  if(roomNow!==rooms.taverne){
   if(roomNow?.flames?.length&&(braise9-=d)<0){const q=lasse('feu',.03,40);voix('braise',{g:.08*al(.15,1)*q,v:al(.7,1.35),vers:vers(al(-.25,.35))});braise9=chance(.45)?al(.04,.2):al(.6,3.4)}return}
  beatAt-=d;if(beatAt>0)return;const i=pas9++;beatAt=.29*al(.97,1.03);if(i===0)air9=Math.random()
  if(i>=32){pas9=0;couplet++;beatAt=couplet%2?al(2.5,5):al(8,17);return}
  const b=couplet%2,q=lasse('luth',.006,60),f=tune[(b&&air9>.5?15-(i>>1):i>>1)%tune.length]*(b&&air9<.3?2:1)
  if(i%2===0?chance(.94):chance(b?.42:.2))note9(i%2?f*(chance(.5)?1.5:1.125):f,.13*al(.7,1.1)*q);if(drone[i%8]&&chance(.8))note9(drone[i%8],.11*al(.7,1)*q)
 }
}
//@@ mire.js
'use strict'
let mireDot=null,mirePing=0,mireRest=0
const mireSide=()=>mix(.8,.2,ease((dist(a,b)-1.9)/4.6))
function setMire(on,quiet){
 fight.locked=!!on;keep.set('vise',!!on);mirePing=on?1:0;mireRest=0
 const o=$('#lock');o?.classList.toggle('on',!!on);o?.setAttribute('aria-pressed',String(!!on))
 if(quiet)return
 if(on)tone(880,1320,.09,'sine',.07);else tone(760,520,.09,'sine',.05)
}
fight.lock=()=>{if(roam.active||ended)return;setMire(!fight.locked);learn9('mire')}
hints.push(['mire','La petite cible libère la vue, et la remet sur ton rival'])
if(R.software){mireDot=egg(world,0,0,0,.05,.05,.05,0xffffff,10);mireDot.material=new T.MeshBasicMaterial({color:0xffffff})}
const mireSpot=()=>{const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d'),r=g.createRadialGradient(48,48,20,48,48,47);r.addColorStop(0,'#ffffff66');r.addColorStop(1,'#ffffff00');g.fillStyle=r;g.fillRect(0,0,96,96);g.beginPath();g.arc(48,48,23,0,7);g.fillStyle='#1a1c34a0';g.fill();g.beginPath();g.arc(48,48,18,0,7);g.fillStyle='#fff';g.fill();return new T.CanvasTexture(c)}
if(!R.software){mireDot=new T.Sprite(new T.SpriteMaterial({map:mireSpot(),color:0xffffff,transparent:true,opacity:.92,depthTest:false,depthWrite:false,sizeAttenuation:false,fog:false}));mireDot.renderOrder=9;world.add(mireDot)}
mireDot.visible=false
listeners.push((name,e)=>{
 if(name==='round'&&fight.locked){mirePing=1;yaw=angle(a,b)+mireSide();pitch=max(pitch,.25)}
 if(name==='tick'&&!fight.locked&&fight.pres!==1)fight.pres=roam.active?1:mix(fight.pres||1,1,min(1,e.d*4))
 if(name==='tick'&&fight.locked&&!roam.active){
  mirePing=max(0,mirePing-e.d*3.4)
  fight.pres=mix(fight.pres||1,dist(a,b)<3.4?.8:.92,min(1,e.d*2.2))
  if(fingers.size)mireRest=.7
  else{mireRest=max(0,mireRest-e.d);if(a.k!=='fall'&&a.k!=='croise'&&dist(a,b)>.5)yaw+=angleDiff(angle(a,b)+mireSide(),yaw)*(1-Math.exp(-e.d*(mireRest>0?1.2:6)));if(pitch<.25)pitch=mix(pitch,.25,min(1,e.d*4))}
 }
 if(name==='draw'){
  const scene=typeof stage==='object'&&stage||typeof fatal==='object'&&fatal.S,on=fight.locked&&!roam.active&&!ended&&!(closing>0)&&!scene&&b.hp>0;mireDot.visible=!!on;if(!on)return
  b.body.updateWorldMatrix(true,false);b.body.localToWorld(mireDot.position.set(0,.4,0))
  if(R.software){const d=V().copy(camera.position).sub(mireDot.position).normalize();mireDot.position.addScaledVector(d,.55);mireDot.scale.setScalar(.05*(1+1.4*mirePing))}
  else{const k=ease(mirePing);mireDot.scale.setScalar(.03*(1+.05*sin(t*3))+.08*k);mireDot.material.opacity=.95-.5*k}
 }
})
{const o=$('#lock');if(o)o.onclick=()=>fight.lock()}
setMire(keep.get('vise',true)!==false,true)
//@@ souffle.js
'use strict'
const souffle={on:true,max:2,vie:[50,36],part:.8,terre:[3.3,3.9],mini:1.25,bonus:14,grace:.8}
const absorbe={hit:[.5,.85],marteau:[.68,.9],kick:[.5,.75],barrel:[.6,.8],slam:[.7,.9]}
fight.soak=(p,q,kind,spot,full)=>{
 const k=absorbe[kind==='hit'&&q.weapon==='hammer'?'marteau':kind];if(!souffle.on||!spot||!k)return full
 return max(1,Math.round(full*k[+spot.nu]))
}
const souffleDe=p=>!souffle.on||!bot?0:p===a||wire?souffle.max:manner?.souffle??(skill<.5?1:souffle.max)
fight.rise=p=>{
 if(!souffle.on||!p.souffles||wire&&wire.j==null)return false
 const n=(p.tapis||0)+1;p.souffles--;p.tapis=n
 const fort=p===a?0:.35+.65*skill;p.sol={n,stay:.6,t:0,effort:p===a?0:Math.random()*4*fort,T:souffle.terre[min(n,2)-1]*(p===a?1:1.06-.2*fort),but:Math.round(souffle.vie[min(n,souffle.vie.length)-1]*(p===a||wire?1:souffle.part))}
 signal('tapis',{p,n});return true
}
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
 signal('releve',{p,n:s.n});fight.remue?.('releve',p)||tone(196,392,.34,'triangle',.13);cheer(.9);say(p===a?(s.n>1?'Encore debout !':'Tu te relèves !'):s.n>1?'Il tient encore !':'Il se relève !',1.3)
}
function solStep(p,d){
 const s=p.sol;if(!s)return
 if(p.k!=='fall'){if(s.stay===1||p.hp>0){p.sol=null;p.grace=t+souffle.grace;p.wait=max(p.wait,.7)}return}
 s.sursaut=max(0,(s.sursaut||0)-d*5);if(p.air||p.u<.6||s.stay===1||autre33(p))return
 s.t+=d;s.part=clamp(s.t/s.T+s.effort*.055);if(s.t>=souffle.mini&&s.part>=1)relever(p)
}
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
tells.push((o,p=a)=>{o.j=(p.souffles||0)*2+(p.sol&&p.sol.stay!==1?1:0)})
hears.push((d,w)=>{
 if(!finite(d.j,20)){w.j=null;return}
 const n=d.j>>1,sol=!!(d.j&1),avant=w.j??n;w.j=n
 if(n<avant){b.souffles=n;b.tapis=(b.tapis||0)+1;b.sol={n:b.tapis,stay:.6,t:0,effort:0}}
 if(w.sol&&!sol&&d.p>w.hp){w.hp=b.hp=Math.round(d.p);if(b.sol){b.sol.stay=1;b.lastMeter=-1;signal('releve',{p:b,n:b.sol.n});say('Il se relève !',1.2)}}
 w.sol=sol
})
for(const p of fighters)p.souffles=p.reserve=souffleDe(p)
//@@ recul.js
'use strict'
const recul={on:true,seuil:2,loin:[3.3,4.5],pas:2.55,reserve:4,rendu:.36}
const maniereDe=p=>p.maniere9===undefined?manner:p.maniere9,forceQui=p=>p.force9??skill
const coeur=p=>maniereDe(p)?.coeur??(forceQui(p)<.5?.35:.6)
const hasard=(m,n)=>m+(n-m)*Math.random()
function issue(p,q,h){
 let best=null,score=-1e9
 for(const e of [0,.5,-.5,1,-1,1.5,-1.5]){
  const w=h+PI+e,x=p.x-1.5*sin(w),z=p.z-1.5*cos(w),R=hypot(x,z);if(R>radius-.55||!clearWay(p.x,p.z,x,z))continue
  const s=hypot(x-q.x,z-q.z)-.35*abs(e)-1.6*max(0,R-radius+2.6)+(Math.sign(e)===p.orbit?.12:0);if(s>score){score=s;best=w}
 }
 return best
}
function rompre(p,k,duree,o={}){p.repli={k,fin:t+duree,cible:hasard(...recul.loin),...o};signal('repli',{p,k})}
function envie(p,poids){
 if(!recul.on||p===a||!bot||wire||closing||p.k==='fall'||p.repli||(p.jambes??recul.reserve)<.9)return
 const las=(p.hp<45?.18:0)+(p.tenue<.45*(p.fond??1)?.18:0)+(p.corps?.sang?.12:0)-(p.souffles||p.hp>30?0:.1)
 if(Math.random()<(poids+las)*(1.25-coeur(p)))p.rompt=t+.9
}
listeners.push((name,e)=>{
 if(name==='round'||name==='town')for(const p of fighters)Object.assign(p,{repli:null,rompt:0,encaisse:0,jambes:recul.reserve,haleine:0})
 if(name==='tick'){for(const p of fighters)if(p!==a&&p.corps)p.jambes=min(recul.reserve,(p.jambes??recul.reserve)+e.d*recul.rendu);return}
 const r=e?.p;if(!r?.root)return
 if(name==='tapis'){r.repli=null;if(bot&&!wire)for(const p of fighters)if(p!==a&&p!==r&&other(p)===r)p.attend=true}
 if(r===a)return
 if(name==='hit'){r.encaisse=t-(r.dernier||-9)<2.6?r.encaisse+1:1;r.dernier=t;if(r.encaisse>=recul.seuil)envie(r,.34+.16*(r.encaisse-recul.seuil));else if(e.points>=9)envie(r,.22)}
 else if(name==='bare')envie(r,.4)
 else if(name==='cut'||name==='bleed')envie(r,.35)
 else if(name==='lost')envie(r,1)
 else if(name==='break')envie(r,.55)
 else if(name==='releve'){r.jambes=recul.reserve;r.rompt=t+2}
 else if(name==='act'&&e.k==='hit'&&r.attacks%4===3&&Math.random()<.5*(1.3-coeur(r)))r.tourne=true
})
fight.pas=(p,q,L,h,d)=>{
 p.pas??={v:0,h:0};if(!recul.on||p.carry)return false
 if(q.k==='fall'){
  if(!q.sol&&!p.attend)return false
  p.repli=null;p.wait=max(p.wait,.25);p.haleine=min(1,p.haleine+d*1.4);if(!energie.on)p.tenue=min(1,p.tenue+d*.2)
  const w=L<3.1?issue(p,q,h):null;p.pas.v=w===null?0:1.9*ease((3.1-L)/.7);p.pas.h=w??h;return true
 }
 p.attend=false
 if(!p.repli&&fight.las?.(p)&&L<3.4&&p.jambes>.9){p.orbit=Math.random()<.5?-1:1;rompre(p,'recule',hasard(.8,1.4),{cible:hasard(3.2,4)})}
 if(p.guarding){p.haleine=max(0,p.haleine-d);return false}
 if(!p.repli){
  if(p.rompt>t&&L<3.2){
   p.rompt=0;p.orbit=Math.random()<.5?-1:1;rompre(p,'recule',hasard(.8,1.5))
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
   if(L>2.5&&(p.tenue<.6*(p.fond??1)||p.hp<55||p.corps?.sang||Math.random()<.35))rompre(p,'souffle',hasard(.9,skill<.5?2.2:1.6));else rompre(p,'tourne',hasard(.6,1.3),{cible:hasard(2.7,3.3)})
   p.pas.v=0;return true
  }
  if(L<1.95&&r.serre===undefined)r.serre=Math.random()<.4
  if(r.serre)return revenir()
  p.pas.v=recul.pas*(L<2.4?1.12:1);p.pas.h=w;return true
 }
 if(r.k==='souffle'){
  p.haleine=min(1,p.haleine+d*2.6);if(!energie.on)p.tenue=min(1,p.tenue+d*.34);p.pas.v=0;p.pas.h=h
  if(L<2.35)return revenir()
  return true
 }
 const biais=clamp((L-r.cible)*1.1,-1,1);r.faux??=Math.random()<.4?t+hasard(.25,.6):0
 if(r.faux&&t>r.faux&&t<r.faux+.42){const u=(t-r.faux)/.42;p.pas.v=2.9*sin(PI*min(1,u*1.2));p.pas.h=u<.5?h:h+PI;return true}
 const w=h+(PI/2+.75*-biais)*p.orbit,x=p.x-1.1*sin(w),z=p.z-1.1*cos(w);if(hypot(x,z)>radius-.5||!clearWay(p.x,p.z,x,z)){p.orbit*=-1;r.bute=(r.bute||0)+1;if(r.bute>2)return revenir()}
 if(L<1.9)return revenir()
 p.pas.v=1.75;p.pas.h=w;return true
}
{
 const pas0=fight.pas,auBord=(p,pad)=>pad&&abs(p[pad.cross])>pad.width-.45,dehors9=(p,q,pad)=>{const s=Math.sign(p[pad.cross]||q[pad.cross]||1);return pad.cross==='x'?atan2(-s,0):atan2(0,-s)}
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
  if(pad&&p.floor-q.floor>.6){
   if(auBord(p,pad)){if(sauter(p,q,pad))return true}
   else{f.h=dehors9(p,q,pad);f.part=1.1;f.bord=true;return true}
  }
  let best=h+PI,score=-9;for(let i=0;i<12;i++){const w=h+i*tau/12;let L9=0;for(let k=1;k<=6;k++){const x=p.x-sin(w)*k*.5,z=p.z-cos(w)*k*.5;if(hypot(x,z)>radius-.6||!clearWay(p.x,p.z,x,z))break;L9=k*.5}
   const v=L9+.5*cos(w-h)*(2.5-f.n)+.6*Math.random();if(v>score){score=v;best=w}}
  f.h=best;f.part=.5+.3*f.n;return true
 }
 listeners.push(name=>{if(name==='round')for(const p of fighters)p.fige9=null})
}
//@@ chocs.js
'use strict'
const chocs={tete:[150,10.5],buste:[135,10],bassin:[210,14],main:[120,9.5]}
const ressort9=()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0})
const corpsNeuf=()=>({tete:ressort9(),buste:ressort9(),bassin:ressort9(),brasG:ressort9(),brasD:ressort9(),las:0,boite:0,cote:0,serre:0,vacille:0})
const pousser=(r,x,y,z)=>{r.vx+=x;r.vy+=y;r.vz+=z}
function osciller(r,C,d,fin=coupe14()){
 const k=C[0],c=C[1];let x=r.x,y=r.y,z=r.z,vx=r.vx,vy=r.vy,vz=r.vz
 while(d>.00001){const h=min(fin,d);d-=h;vx+=(-x*k-vx*c)*h;x=clamp(x+vx*h,-1.2,1.2);vy+=(-y*k-vy*c)*h;y=clamp(y+vy*h,-1.2,1.2);vz+=(-z*k-vz*c)*h;z=clamp(z+vz*h,-1.2,1.2)}
 r.x=x;r.y=y;r.z=z;r.vx=vx;r.vy=vy;r.vz=vz
}
function encaisser(p,z,h,force,cote=1,plie=false){
 const c=p.choc??=corpsNeuf(),bk=-cos(p.h-h),r=sin(p.h-h),F=force,s=z.endsWith('G')?-1:1
 if(z==='tete'){pousser(c.tete,8.5*F*bk,-6.5*F*cote,6*F*(r+.55*cote));pousser(c.buste,2.4*F*bk,-1.6*F*cote,1.6*F*cote)}
 else if(z==='torse'){if(plie){pousser(c.buste,-4.6*F,0,1.2*F*r);pousser(c.tete,-5*F,0,0);pousser(c.bassin,0,-.5*F,.55*F*bk)}else{pousser(c.buste,2.6*F*bk,-5.4*F*cote,2.6*F*cote);pousser(c.tete,-2.6*F*bk,3.6*F*cote,-2*F*cote)}}
 else if(z.startsWith('bras')){pousser(c[z],3.1*F*s,2.4*F,3.4*F*max(.4,bk));pousser(c.buste,1*F*bk,-3.6*F*s,-1.9*F*s);pousser(c.tete,0,2*F*s,1.2*F*s)}
 else{pousser(c.bassin,.55*F*s,-1.5*F,.3*F*bk);pousser(c.buste,-1.7*F,0,-3.4*F*s);pousser(c.tete,1.6*F,0,2.6*F*s);c.boite=1}
}
const fatigue=p=>!p.corps||!bot&&p.hp>=maxHP?0:clamp((68-p.hp)/68)*.75+(p.tapis?.12*p.tapis:0)
const plaieJambe=(p,z)=>p.corps&&!p.corps.perdu.has(z)?min(1,.42*p.corps.coups[z]+.16*(p.bleus?.[z]||0)):0
const pose9={px:0,py:0,pz:0,rx:0,ry:0,rz:0,tx:0,ty:0,tz:0}
fight.corps=(p,d)=>{
 const c=p.choc??=corpsNeuf(),o=pose9;o.px=o.py=o.pz=o.rx=o.ry=o.rz=o.tx=o.ty=o.tz=0
 if(roam?.active&&p===a||p.light)return null
 osciller(c.tete,chocs.tete,d);osciller(c.buste,chocs.buste,d);osciller(c.bassin,chocs.bassin,d);osciller(c.brasG,chocs.main,d);osciller(c.brasD,chocs.main,d)
 const libre=!p.k&&!p.guarding,F=fatigue(p),haleine=p.haleine||0,k=min(1,d*4.5)
 c.las=mix(c.las,libre?clamp(F*.9+haleine*.8):p.k==='hit'?0:F*.25,k);c.vacille=max(0,c.vacille-d*1.1)
 const pas=3.2+2.1*F+1.4*haleine;c.phase=(c.phase||0)+d*pas;const res=sin(c.phase)*(.006+.03*F+.05*haleine)
 o.py=c.bassin.y*.5-.05*c.las-.045*haleine+res*.35;o.px=c.bassin.x*.35;o.pz=c.bassin.z*.35
 o.rx=c.buste.x-.17*c.las-.26*haleine+res*1.5;o.ry=c.buste.y;o.rz=c.buste.z
 o.tx=c.tete.x+.12*c.las+.12*haleine-res*1.1;o.ty=c.tete.y;o.tz=c.tete.z
 const G=plaieJambe(p,'jambeG'),D=plaieJambe(p,'jambeD'),pire=max(G,D),s=G>D?-1:1
 if(pire>0&&!p.corps.jambe){const M=p.legs?.find(l=>l.f===s),N9=p.legs?.find(l=>l.f===-s);c.porte=mix(c.porte||0,N9?.swing&&!M?.swing?1:0,min(1,d*14));const porte=c.porte*p.v;
 o.rz-=s*pire*(.05+.15*porte);o.py-=pire*(.012+.055*porte);o.rx-=.04*pire}
 if(c.vacille>0){const v=ease(c.vacille);o.rz+=.17*v*sin(t*7.3);o.rx+=.1*v*sin(t*5.1+1);o.tz+=.2*v*sin(t*6.2+2);o.tx+=.14*v*sin(t*4.4)}
 return o
}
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
const lutte={on:true,temps:2.9,coups:3,rythme:.36,degats:[3,4],portee:3.3,effort:6.5}
const auSol=p=>p.k==='fall'&&!p.sol&&p.hp>0&&!p.air&&!p.sous&&p.u>.12&&p.u<.6
const peutLutter=(p,q)=>lutte.on&&!wire&&!roam?.active&&!(closing>0)&&p.hp>0&&!p.air&&!p.carry&&armsLeft(p)>0&&abs(p.floor-q.floor)<.35
function monter(p,q){
 if(!peutLutter(p,q)||!auSol(q))return false
 drop(p);p.guarding=false;Object.assign(p,{k:'lutte',u:0,d:lutte.temps,done:true,geste:null,held:0,charge:0,force:0,ceinture:false,act:(p.act||0)+1})
 p.monte={t:0,n:0,prochain:.42,effort:0,coup:0,bras:p.gaucher?-1:1,veut:false,porte:false,cote:sin(yaw-p.h)<0?-1:1};q.sous=p;q.u=max(q.u,.3);q.habitude=(q.habitude||0)+1;p.monte.besoin=max(2.6,lutte.effort*.78**(q.habitude-1))
 if(p===a)buffered=null
 if(!fight.remue?.('pese',p)){foley(520,110,.22,.34);tone(150,62,.2,'triangle',.16)}if(p===a)say('Cogne !',1.1);signal('lutte',{p,q});return true
}
function lacher(p,fuite){
 const q=other(p),m=p.monte;p.monte=null;q.sous=null;signal('delie',{p,q,fuite:!!fuite,cote:m.cote});if(p.k!=='lutte')return
 const w=angle(q,p);p.k='';p.u=0;lutte.repos=t+(fuite?5:7)
 if(fuite){act(p,'hurt');Object.assign(p,{dir:w,force:7.4,spin:m.cote,d:.5,landed:false});q.u=max(q.u,.62);q.grace=t+.9;fight.remue?.('libere',q)||foley(900,180,.24,.34);cheer(.8);say(q===a?'Dégagé !':'Il se dégage !',1);signal('escape',{p:q})}
 else{act(p,'evade');if(p.k==='evade'){p.dir=w;p.dodgeSide=m.cote}q.grace=t+.55}
 p.wait=max(p.wait,.6)
}
function cogner(p,q){
 const m=p.monte,h=p.h,nu=q.corps.fer.tete<=0||q.outfit!=='armure',points=lutte.degats[+nu],peau=nu||typeof poings26==='object'&&!poings26.couvert(q,'tete'),spot={z:'tete',nu,peau,y:.62,fx:peau?gore&&nu?'blood':'mild':'block'}
 m.n++;q.cote=0;p.cote=m.bras;depenser(p,.035);damage(q,points);{const o=empoigne.on&&empoigne.touche(p);burst(o?{x:o.x-.36*sin(h),z:o.z-.36*cos(h),floor:o.y-1.26}:q,h,spot.fx,.7)}hitStop=.05
 if(!fight.remue?.('martele',q,peau)){tone(150,48,.16,'triangle',.24);foley(peau?620:1900,peau?120:420,.12,peau?.22:.36);if(!peau)tone(740,420,.12,'triangle',.07)}
 signal('hit',{p:q,q:p,h,kind:'lutte',points,full:points+7,power:3.4,spot});p.cote=0
 const c=q.choc;if(c)pousser(c.tete,0,-9*m.bras,5*m.bras)
}
fight.lutte=(p,q,d)=>{
 const m=p.monte;if(!m||q.k!=='fall'){lacher(p);return}
 m.t+=d;const bx=sin(q.h),bz=cos(q.h),k=min(1,d*(m.t<.3?11:16)),X=q.x-bx*.3,Z=q.z-bz*.3
 p.x=mix(p.x,X,k);p.z=mix(p.z,Z,k);p.h+=angleDiff(q.h+PI,p.h)*min(1,d*14);p.floor=mix(p.floor,q.floor,k)
 if(q===b)m.effort+=d*(bot?(1.5+2.5*skill)*(manner?.grapple?1.25:1):.4);m.effort=max(0,m.effort-d*.55)
 if(q.sol||!q.hp||closing>0){lacher(p);return}
 if(m.effort>=m.besoin){lacher(p,true);return}
 if(m.coup>0){m.coup-=d/lutte.rythme;if(!m.porte&&m.coup<.52){m.porte=true;cogner(p,q);if(!p.monte)return}if(m.coup<=0){m.coup=0;m.bras*=-1;m.prochain=m.t+(p===a?.04:.16+.3*(1-skill))}}
 else if(m.t>=m.prochain&&q.u>.3&&(p===a?m.veut:true)){m.veut=false;m.coup=1;m.porte=false;fight.remue?.('arme',p)||foley(1500,300,.1,.16)}
 if(m.n>=lutte.coups&&m.coup<=0||m.t>=lutte.temps)lacher(p)
}
{const faire=queueAction;queueAction=key=>{
 if(a.k==='lutte'&&!paused){if(key==='hit'&&a.monte)a.monte.veut=true;else if(['evade','grip','kick','rush'].includes(key))lacher(a);return}
 if(key==='grip'&&a.k==='rush'&&!a.done&&!paused&&peutLutter(a,b)){a.ceinture=true;say('Ceinture !',.7);return}
 faire(key)
}}
{const appel=fight.call;fight.call=(k,side)=>{if(a.k==='lutte'){if(a.monte)a.monte.veut=true;return}appel(k,side)}}
const seDebattre=()=>{const m=a.sous?.monte;if(!m||paused)return false;m.effort++;m.sursaut=1;foley(460,180,.08,.15);return true}
document.addEventListener('pointerdown',e=>{if(a.sous&&!e.target?.closest?.('header,dialog,.sheet'))seDebattre()},{capture:true,passive:true})
document.addEventListener('keydown',e=>{if(a.sous&&!e.repeat&&['Space','Enter','KeyF','KeyC'].includes(e.code))seDebattre()})
listeners.push((name,e)=>{
 if(name==='round'||name==='town'){lutte.repos=0;lutte.zoom=lutte.pente=null;for(const p of fighters)Object.assign(p,{monte:null,sous:null,ceinture:false,suit9:0,habitude:0})}
 else if(name==='act'){if(e.k==='rush')e.p.ceinture=e.p===b&&!wire&&bot&&Math.random()<(manner?.grapple>=.3?manner.grapple*.6:0);if(e.k==='slam')e.p.suit9=t+1.3}
 else if(name==='hit'&&e.kind==='rush'&&e.q.ceinture)e.q.suit9=t+.9
 else if(name==='tick'&&!wire){
  for(const p of fighters){
   const q=other(p);if(p.suit9>t&&auSol(q)&&q.u>.16&&(!p.k||['slam','rush'].includes(p.k)&&p.u>.3)&&dist(p,q)<3.4){p.suit9=0;p.k='';monter(p,q)}
   if(p.sous&&p.sous.monte?.sursaut>0)p.sous.monte.sursaut-=e.d*5
  }
  const p=fighters.find(p=>p.monte&&(p===a||a.sous===p)),cap=p?p.h+p.monte.cote*(1.72+.16*sin(p.monte.t*1.3)):fer9.actif?fer9.h+fer9.cote*1.42:null;if(cap!==null&&!gentle){lutte.zoom??=zoom;if(!fingers.size){const k=1-Math.exp(-e.d*(p?5:7));yaw+=angleDiff(cap,yaw)*k;zoom=mix(zoom,p?5.1-.22*p.monte.t:4.7,k);if(!p){lutte.pente??=pitch;pitch=mix(pitch,.09,k)}}}
  if(lutte.pente!=null&&!fer9.actif){pitch=mix(pitch,lutte.pente,1-Math.exp(-e.d*5));if(abs(pitch-lutte.pente)<.01)lutte.pente=null}
  if(cap===null&&lutte.zoom!=null){zoom=mix(zoom,lutte.zoom,1-Math.exp(-e.d*4));if(abs(zoom-lutte.zoom)<.02){zoom=lutte.zoom;lutte.zoom=null}}
  if(bot&&!b.k&&auSol(a)&&a.u>.2&&b.chute9!==a.act+'/'+a.dir){b.chute9=a.act+'/'+a.dir;if(t>(lutte.repos||0)&&dist(a,b)<3.1&&peutLutter(b,a)&&Math.random()<(manner?.grapple??.2*skill)){b.repli=null;act(b,'grip');b.wait=.4}}
 }
})
const bondLutte=(p,q)=>p.k==='grip'&&auSol(q)&&peutLutter(p,q)&&dist(p,q)<lutte.portee
{const corps0=fight.corps;fight.corps=(p,d)=>{
 const o=corps0?.(p,d);if(!o||p.k!=='lutte'||!p.monte)return o
 const m=p.monte,e=ease(m.t/.22),c=m.coup,leve=c>.52?ease((1-c)/.48):c>0?ease(c/.52)*.35:.35*ease(min(1,m.t*2)),frappe=c>0&&c<=.52?sin(PI*clamp(c/.52)):0
 o.py-=.1*e;o.pz-=.44*e;o.rx-=(.3-.34*leve+.3*frappe)*e;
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
{const affiche=updateHud;updateHud=()=>{
 affiche();const o=$('#releve'),m=a.sous?.monte;if(!o)return
 const texte=m?'Dégage-toi !':'Relève-toi !';if((m||a.sol)&&lutte.texte!==texte){lutte.texte=texte;const b9=o.querySelector?.('b');if(b9)b9.textContent=texte}
 if(m&&!paused){o.hidden=false;o.style.setProperty('--part',(100*clamp(m.effort/m.besoin)).toFixed(1)+'%');o.classList.toggle('tape',m.sursaut>.5)}
 if(a.k==='lutte'){setText('#hitLabel','Cogner');setText('#gripLabel','Lâcher')}else if(!a.k&&auSol(b)&&peutLutter(a,b)&&dist(a,b)<lutte.portee)setText('#gripLabel','Sauter')
 $('#grip').classList.toggle('appel',!a.k&&auSol(b)&&peutLutter(a,b)&&dist(a,b)<lutte.portee);$('#hit').classList.toggle('appel',a.k==='lutte')
}}
//@@ croise.js
'use strict'
const croise={on:true,duree:1.7,repos:5,apres:0,force:.115}
const fer9={actif:false,m:0,t:0,x:0,z:0,h:0,y:0,cri:0}
const peutCroiser=(p,q)=>croise.on&&!wire&&bot&&!(closing>0)&&t>croise.apres&&p.k==='hit'&&!p.done&&p.u>.2&&p.u<.6&&q.k==='hit'&&p.armed&&q.armed&&p.weapon!=='hands'&&q.weapon!=='hands'&&!['fauche','tete'].includes(p.geste)&&!['fauche','tete'].includes(q.geste)&&cos(p.h-q.h)<-.7&&abs(p.floor-q.floor)<.2&&!p.corps?.jambe&&!q.corps?.jambe
fight.croise=(p,q)=>{
 if(!peutCroiser(p,q))return false
 const h=angle(a,b);Object.assign(fer9,{actif:true,m:0,t:0,x:(a.x+b.x)/2,z:(a.z+b.z)/2,h,y:a.floor,cri:0,cote:sin(yaw-h)<0?-1:1,touche:false});croise.apres=t+croise.duree+croise.repos
 for(const f of fighters){Object.assign(f,{k:'croise',u:0,d:croise.duree,done:true,geste:null,held:0,charge:0,force:0});f.h=f===a?h:h+PI}
 buffered=null;hitStop=.09;burst(a,h,'block',1.35);if(!fight.remue?.('verrou',a)){clang();tone(1320,660,.3,'triangle',.1);foley(3200,900,.3,.4)}cheer(1.1);signal('croise',{p:a,q:b});return true
}
function decroiser(gagne){
 fer9.actif=false;for(const p of fighters){p.pose=p.point=null;if(p.k==='croise'){p.k='';p.u=0}}
 if(closing>0||gagne===undefined)return
 if(gagne===null){for(const p of fighters){act(p,'hurt');Object.assign(p,{dir:angle(other(p),p),force:4.2,landed:false})}say('Les lames se séparent',1);return}
 const p=gagne,q=other(p);act(q,'hurt');Object.assign(q,{dir:angle(p,q),force:7.6,landed:false,spin:1});q.d=.62;q.tenue=max(.12,q.tenue-.34);q.balance=min(4,(q.balance||0)+2);q.comboTime=t;q.wait=max(q.wait,.8);p.wait=0
 if(!fight.remue?.(p===a?'gagne':'perdu',p===a?p:a)){clang();foley(900,160,.24,.4);tone(p===a?520:300,p===a?1040:150,.22,'triangle',.12)}hitStop=.05;say(p===a?'Tu l\u2019emportes ! Frappe !':'Il te repousse !',1.2);signal('perce',{p,q})
}
listeners.push((name,e)=>{
 if(name==='round'||name==='town'){fer9.actif=false;croise.apres=t+3;for(const p of fighters)if(p.pose===poseCroise){p.pose=p.point=null}}
 if(name!=='tick'||!fer9.actif)return
 const F=fer9,d=e.d;if(a.k!=='croise'||b.k!=='croise'||closing>0){decroiser(undefined);return}
 F.t+=d;F.m-=d*(.3+.62*skill)*(1+.25*sin(t*5));if(energie.on)F.m+=d*.3*(a.tenue-b.tenue);
 F.m-=F.m*d*.25
 const cx=F.x-sin(F.h)*F.m*.55,cz=F.z-cos(F.h)*F.m*.55,k=min(1,d*22);for(const [p,s] of [[a,1],[b,-1]]){p.x=mix(p.x,cx+sin(F.h)*tenueFer.ecart*s,k);p.z=mix(p.z,cz+cos(F.h)*tenueFer.ecart*s,k);p.h+=angleDiff(F.h+(s>0?0:PI),p.h)*k;p.pose=poseCroise;p.point=[tenueFer.vers,tenueFer.haut+.04*sin(t*31+s)]}
 if((F.cri-=d)<0){F.cri=.13+.1*Math.random();burst({x:cx,z:cz,floor:F.y},F.h+PI*Math.random(),'block',1.42);fight.remue?.('pousse',a)||foley(2600+900*Math.random(),1500,.07,.1)}
 if(F.m>=1)decroiser(a);else if(F.m<=-1)decroiser(b);else if(F.t>=croise.duree)decroiser(abs(F.m)<.12?null:F.m>0?a:b)
})
const tenueFer={x:.16,y:.92,z:-.6,vers:.12,haut:.9,ecart:1.16,bx:-.56,by:.3,bz:-.12}
const poseCroise=(A,B)=>{const s=.018*sin(t*37),f=tenueFer;B.lerp(V(f.x+s,f.y,f.z),.95);A.lerp(V(f.bx,f.by,f.bz),.9)}
{const corps1=fight.corps;fight.corps=(p,d)=>{const o=corps1?.(p,d);if(o&&p.k==='croise'){const s=p===a?1:-1,m=clamp(fer9.m*s,-1,1);o.rx-=.24+.12*m;o.py-=.07;o.pz-=.05;o.tx+=.12;o.rz+=.03*sin(t*29+s)}return o}}
const pousserFer=()=>{if(!fer9.actif||paused)return false;fer9.m+=croise.force;foley(1900,700,.05,.12);return true}
document.addEventListener('pointerdown',e=>{if(fer9.actif&&!e.target?.closest?.('header,dialog,.sheet')&&pousserFer())fer9.touche=true},{capture:true,passive:true})
{const faire=queueAction;queueAction=key=>{if(a.k==='croise'){if(key==='hit'){if(fer9.touche)fer9.touche=false;else pousserFer()}return}faire(key)}}
{const appel=fight.call;fight.call=(k,side)=>{if(a.k==='croise')return;appel(k,side)}}
{const affiche=updateHud;updateHud=()=>{affiche();const o=$('#releve');if(!o)return;if(fer9.actif&&!paused){const b9=o.querySelector?.('b');if(lutte.texte!=='Fer croisé !'){lutte.texte='Fer croisé !';if(b9)b9.textContent='Fer croisé !';o.classList.add('fer')}o.hidden=false;o.style.setProperty('--part',(50+50*clamp(fer9.m,-1,1)).toFixed(1)+'%');setText('#hitLabel','Pousser')}else if(o.classList.contains?.('fer'))o.classList.remove('fer');$('#hit').classList.toggle('appel',fer9.actif||a.k==='lutte')}}
//@@ elan.js
'use strict'
const elan={on:true,vif:{hit:36,hurt:58,fall:30,kick:34,evade:34,rush:26,croise:26}}
const elanDe=p=>p.elan9??={cle:null,t:1,v:30,off:new Float32Array(15),fin:new Float32Array(15),q:new T.Quaternion(),dq:new T.Quaternion(),neuf:true,lx:p.x,lz:p.z,vx:0,vz:0,repos:0,jeu:'',jt:0,n:0}
const elanLibre=p=>elan.on&&!p.light&&!(roam?.active&&p===a)&&!p.ride
{
 const cloche=(u,a,b,c,d)=>ease((u-a)/(b-a))-ease((u-c)/(d-c))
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
  let dx=p.x-e.lx,dz=p.z-e.lz;e.lx=p.x;e.lz=p.z;if(d>1e-4&&hypot(dx,dz)<.4){
   const vx=dx/d,vz=dz/d,ax=vx-e.vx,az=vz-e.vz;e.vx=mix(e.vx,vx,min(1,d*30));e.vz=mix(e.vz,vz,min(1,d*30))
   if(k!=='fall'&&k!=='lutte'){const g=min(1,d*30),af=-(ax*sin(p.h)+az*cos(p.h))*g,al=(ax*cos(p.h)-az*sin(p.h))*g;pousser(c.buste,.42*af,0,-.4*al);pousser(c.tete,.62*af,0,-.55*al)}
  }else e.vx=e.vz=0
  marcher(p,d,o,1)
  if(k==='hit'&&!p.geste){
   const arme=cloche(u,0,.24,.26,.4),fente=cloche(u,.26,.46,.6,.96),s=p.second?-1:1;o.pz+=.07*arme-.1*fente;o.py-=.03*arme+.055*fente;o.rx+=.09*arme-.05*fente;o.ry+=s*(-.12*arme+.16*fente);o.rz+=s*.05*fente;o.tx-=.05*arme-.09*fente
  }else if(k==='kick'){
   const pre=cloche(u,0,.18,.2,.36),ext=cloche(u,.2,.38,.5,.78);o.rx+=.42*ext-.16*pre;o.ry+=.34*ext-.12*pre;o.rz+=.1*ext;o.pz-=.14*ext;o.py+=.035*ext-.06*pre;o.tx-=.3*ext;o.ty-=.22*ext
  }else if(k==='hurt'){
   const n=sin(PI*sqrt(u)),bk=-cos(p.h-p.dir),r=sin(p.h-p.dir),F=clamp((p.force||4)/6,.5,1.4);o.rx+=.2*n*bk*F;o.rz+=.2*n*r*F;o.py-=.05*n;o.pz+=.05*n*bk;o.tx-=.16*n*bk*F
  }else if(k==='rush'){
   const f=cloche(u,.12,.3,.68,.95),b9=sin(t*21);o.rx-=.14*f;o.py+=.06*f*abs(b9)-.03*f;o.ry+=.13*f*b9;o.rz+=.06*f*b9;o.tx+=.16*f
  }else if(k==='evade'){const f=sin(PI*u);o.py-=.06*f;o.rz+=.1*f*p.dodgeSide;o.tz-=.12*f*p.dodgeSide}
  else if(k==='fall'&&p.chute9){const c=p.chute9,w=c.w;o.rx+=c.B[3]*w;o.tx+=c.B[4]*w;o.tz+=c.roule*w;o.ty+=.4*c.roule*w}
  else if(k==='held'){o.ry+=.17*sin(t*6.1);o.rx+=.08+.1*sin(t*4.7);o.rz+=.07*sin(t*5.3+1);o.tz+=.16*sin(t*5.3);o.tx-=.12*sin(t*4.7)}
  else if(k==='hold'){o.ry+=.08*sin(t*6.1+2.6);o.rx-=.06+.05*sin(t*4.7+.5);o.py-=.03;o.rz+=.03*sin(t*5.3)}
  else if(k==='croise'){
   const m=clamp(fer9.m*(p===a?1:-1),-1,1),tremble=sin(t*43+p.h)*.02+sin(t*29)*.012;o.rx-=.16+.12*m;o.py-=.09+.03*m;o.pz-=.09*m;o.rz+=tremble;o.ry+=.06*sin(t*3.1)+tremble;o.tx+=.2+.08*m;o.tz+=.05*sin(t*5.3)
  }else if(!k&&!p.guarding&&p.v<.2){
   const s=sin(t*1.15+(p===a?0:2)),q=sin(t*.63+1);o.px+=.022*s;o.rz+=.022*s;o.ry+=.05*q;o.tz-=.018*s;o.ty-=.07*q
   if(e.jeu){const w=e.jt/e.jd,f=sin(PI*w);if(e.jeu==='epaules'){o.ry+=.22*sin(tau*w);o.py+=.03*f;o.tz+=.16*sin(tau*w);o.tx-=.08*f}else if(e.jeu==='ecu'){o.rx-=.08*f;o.ry-=.2*f;o.tx+=.12*f}else{o.rx+=.05*f;o.ry+=.12*sin(tau*w)}}
  }
  return o
 }
 const bras2=fight.bras;fight.bras=(p,A,B)=>{
  bras2?.(p,A,B)
  if(enVille(p)&&!p.armed&&p.v>.03){const q=(elanDe(p).pas||0)*p.v*(p.calm||0),w=p.v*sin(p.walk)*.36*(p.calm||0);A.z+=-w-.33*q;B.z+=w+.33*q;A.y+=.06*abs(q);B.y+=.06*abs(q)}
  if(!elanLibre(p))return
  const k=p.k,u=p.u,e=elanDe(p)
  if(!k&&p.v>.03&&!p.carry&&p.calm<.5){const w=p.v*sin(p.walk)*.134,v=p.v*(1-.75*(p.block||0)),q=e.pas||0;A.z+=-w*(1-(p.block||0))-.17*v*q;A.y+=.05*v*abs(q)-.02*v;B.z+=w+.15*v*q;B.y+=.06*v*max(0,-q)-.02*v}
  if(k==='kick'){const pre=cloche(u,0,.18,.2,.36),ext=cloche(u,.2,.38,.5,.78);A.x+=.1*ext;A.y+=.2*ext+.05*pre;A.z-=.14*ext;B.x+=.2*ext;B.y+=.1*ext-.03*pre;B.z+=.42*ext-.05*pre}
  else if(k==='fall'&&p.chute9&&!p.sous){
   const c=p.chute9,M=c.M,w=c.w*ease(u/.07)*(1-ease((u-.88)/.12)),g=p.gaucher?-1:1,[X,Y]=g>0?[A,B]:[B,A],m=c.mort,s=.05*sin(t*(p===a?2.3:2.1))*(1-m)
   X.lerp(V(g*mix(M[0],-.8,m),mix(M[1],.16,m)+s,mix(M[2],.2,m)-s),w);Y.lerp(V(g*M[3],M[4],M[5]),w)
  }
  else if(k==='hurt'){const n=sin(PI*sqrt(u));A.x-=.17*n;A.y+=.17*n;A.z+=.12*n;B.x+=.19*n;B.y+=.24*n;B.z+=.16*n}
  else if(k==='hit'&&!p.geste&&p.armed){const f=cloche(u,.26,.46,.6,.96);A.x-=.12*f;A.y+=.05*f;A.z+=.2*f;B.y+=.105*f}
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
 const X=new Float32Array(15),q1=new T.Quaternion(),q2=new T.Quaternion(),repos9=new T.Quaternion()
 fight.fondu=(p,A,B,d)=>{
  if(!elanLibre(p)){if(p.elan9)p.elan9.neuf=true;return}
  const e=elanDe(p),P=p.body.position,R=p.body.rotation,H=p.head.rotation
  X[0]=P.x;X[1]=P.y;X[2]=P.z;X[3]=R.x;X[4]=R.y;X[5]=R.z;X[6]=H.x;X[7]=H.y;X[8]=H.z;X[9]=A.x;X[10]=A.y;X[11]=A.z;X[12]=B.x;X[13]=B.y;X[14]=B.z
  const M14=e.mot14??={k:null,act:0,geste:'',n:0},geste=p.geste||'',n=(p.carry?1:0)+(p.armed?0:2)+(p.gaucher?4:0)+(p.pose?8:0)
  let cle=e.cle;if(cle===null||M14.k!==p.k||M14.act!==p.act||M14.geste!==geste||M14.n!==n){M14.k=p.k;M14.act=p.act;M14.geste=geste;M14.n=n;cle=p.k+'/'+p.act+'/'+geste+(p.carry?'c':'')+(p.armed?'':'n')+(p.gaucher?'g':'')+(p.pose?'p':'')}
  if(e.cle!==cle){if(!e.neuf){for(let i=0;i<15;i++)e.off[i]=e.fin[i]-X[i];e.t=0;e.v=elan.vif[p.k]||28}else e.t=9;e.cle=cle;e.lame=!e.neuf;e.neuf=false}
  e.t+=d;const w=e.t<1?(1+e.v*e.t)*Math.exp(-e.v*e.t):0
  if(w>.002)for(let i=0;i<15;i++)X[i]+=e.off[i]*w
  P.set(X[0],X[1],X[2]);R.set(X[3],X[4],X[5]);H.set(X[6],X[7],X[8]);A.set(X[9],X[10],X[11]);B.set(X[12],X[13],X[14]);p.face.rotation.copy(H);e.fin.set(X);e.w=w
  if(p.choc){const c=p.choc.tete,Q=p.plume.rotation;Q.set(Q.x+clamp(c.vx*.05,-.4,.4),Q.y,clamp(-c.vz*.05-c.z*.3,-.45,.45))}
 }
 fight.lame=(p,d)=>{
  if(!elanLibre(p))return
  const e=elanDe(p),q=p.sword.quaternion;if(e.lame){e.lame=false;e.dq.copy(e.q).multiply(q1.copy(q).invert())}
  if(e.w>.002&&e.t<1)q.premultiply(q2.copy(repos9).slerp(e.dq,min(1,e.w)));e.q.copy(q)
 }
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
  const la=ease((u-.38)/.08)*(1-ease((u-.6)/.07))*(1-c.mort),vif=la*(p.sous?.9:s?.35+.65*(s.part||0)+.5*(s.sursaut||0):.5),B=c.B,J=c.J,k=t+(p===a?0:1.7)
  B[0]+=.05*vif*sin(k*2.1);B[1]+=.012*la*sin(k*3.4)+.03*vif*max(0,sin(k*2.6));B[3]-=.16*vif*max(0,sin(k*2.6));B[4]+=.2*vif*sin(k*2.6)-.1*c.mort
  J[1]-=.07*vif*sin(k*3.1);J[4]+=.12*vif*(.5+.5*sin(k*3.1+2));J[5]+=.25*vif*sin(k*3.1+2)
  if(c.mort>.01){J[0]=mix(J[0],.12,c.mort);J[1]=mix(J[1],-.27,c.mort);J[2]=mix(J[2],1.15,c.mort)}
  c.alt=p.alt||0;c.H=B[1];c.Z=B[2]*(1-c.pris);c.f1=p.spin>0?-1:1;c.X=.252+.07*la+.1*c.mort
  const roule=sin(PI*clamp((u-.6)/.4))
  c.rx=B[0];c.ry=(p.spin||1)*(.16*ease(u/.2)*(1-ease((u-.6)/.3))+.05*c.mort);c.rz=(p.wobble||0)*.3+.09*vif*sin(k*1.9)-.2*roule*(p.gaucher?-1:1)*(1-c.pris)
  c.qi.setFromEuler(angle9.set(c.rx,c.ry,c.rz)).invert();c.roule=.3*vif*sin(k*1.3)+c.mort*.34*(p.spin||1);return c
 }
 fight.bassin=(p,c)=>{const r=p.rig,w=c.w;r.position.y=mix(r.position.y,c.H+c.alt,w);r.position.z=c.Z*w;r.rotation.x=mix(r.rotation.x,c.rx,w);r.rotation.y=mix(r.rotation.y,c.ry,w);r.rotation.z=mix(r.rotation.z,c.rz,w)}
 fight.jambe=(p,c,ank,f,tilt)=>{
  const i=f===c.f1?0:3,bout=1-ease(min(p.u,1-p.u)/.1),v=pied9.set(f*mix(c.X,.252,bout),c.J[i]-c.H,c.J[i+1]+f*.044*bout-c.Z).applyQuaternion(c.qi)
  v.y-=.05;const L=v.length();if(L>.655)v.multiplyScalar(.655/L);v.y+=.73;v.x-=f*.222;ank.lerp(v,c.w);return mix(tilt,c.J[i+2]-c.rx,c.w)
 }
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
//@@
