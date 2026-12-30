// Les Heaumes : 25 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ fournil.js
'use strict'
const fournil13={}
{
 const F13=fournil13,{pow,exp}=Math,mel=mixColor,bruit=(x,y=0)=>{const s=sin(x*127.1+y*311.7)*43758.5453;return s-floor(s)},bosse=(x,l)=>exp(-(x*x)/(l*l))
 const KM=1.36,KL=1.34,KE=1.52,KP=1.62,KT=1.5,KO=1.24,KS=1.28,KC=1.30,KD=1.95
 const H=.78,Z=-.54,PL=[.57,Z+.01],PO=[-.62,Z],CE=[.0,Z-.03],HB=H+.034,R0=.212,N0=.085,RP=R0*KM,NP=H+N0*KM
 Object.assign(F13,{H,Z,PL,PO,CE,HB,RP,NP,KP,KE})
 const q5=new T.Quaternion(),HAUT=V(0,1,0),COTE=V(1,0,0),galette=(parent,teinte,fort=1)=>{
  const nu=40,nv=9,RG=.137,P=[],U=[],K=[],I=[];for(const f of [1,-1])for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const h=i*tau/nu,q=pow(j/nv,.8),r=RG*q*(1+.030*sin(h*3+1)+.018*sin(h*7));P.push(r*sin(h),f*.0044*sqrt(max(0,1-q*q*q)),r*cos(h));U.push(.5+.5*q*sin(h),.5+.5*q*cos(h));K.push(0,f>0?1:0,0)}
  const w=nu+1,o=w*(nv+1);for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*w+i,b=a+w;I.push(a,b,a+1,a+1,b,b+1,o+a,o+a+1,o+b,o+a+1,o+b+1,o+b)}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('uv',new T.Float32BufferAttribute(U,2));G.setAttribute('color',new T.Float32BufferAttribute(K,3));G.setIndex(I);G.computeVertexNormals()
  let carte=null;const c=!R.software&&typeof document==='object'&&document.createElement?.('canvas'),k=c&&c.getContext?.('2d');if(k?.createRadialGradient){c.width=c.height=256;const hex=v=>'#'+v.toString(16).padStart(6,'0'),r=dice(41),F=k.createRadialGradient(128,128,12,128,128,128);for(const [u,v,m] of [[0,0xdb9c42,.46],[.74,0xd08a32,.56],[.91,0xad681f,.72],[1,0x8a4a16,.84]])F.addColorStop(u,hex(mel(teinte,v,m*fort)));k.fillStyle=F;k.fillRect(0,0,256,256)
   for(let i=0;i<34;i++){const h=r(tau),q=104*sqrt(r());k.globalAlpha=r(.08,.22)*fort;k.fillStyle=hex(mel(0xa35a1a,0x74380e,r()));k.beginPath();k.ellipse?.(128+q*cos(h),128+q*sin(h),r(6,20),r(4,12),r(3),0,7);k.fill()}
   for(let i=0;i<520;i++){const h=r(tau),q=121*sqrt(r()),e=r(1.2,1+6.4*r());k.beginPath();k.arc(128+q*cos(h),128+q*sin(h),e,0,7);k.globalAlpha=r(.12,.42);k.fillStyle=hex(mel(teinte,0xf8dc9c,.5));k.fill();k.globalAlpha=r(.28,.80)*fort;k.lineWidth=r(.7,2.1);k.strokeStyle=hex(mel(0xb87028,0x6f380e,r()));k.stroke()}k.globalAlpha=1;carte=new T.CanvasTexture(c);carte.colorSpace=T.SRGBColorSpace;carte.anisotropy=4}
  const cru=new T.Color(mel(teinte,0xfff4d2,.35)),m=new T.MeshPhongMaterial({color:0xffffff,map:carte,vertexColors:true,side:T.DoubleSide,shininess:16,specular:0x2a2418});m.onBeforeCompile=q=>{q.uniforms.uCru={value:cru};q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uCru;').replace('#include <map_fragment>',carte?'diffuseColor.rgb=mix(uCru,texture2D(map,vMapUv).rgb,clamp(vColor.r*1.15,0.,1.));':'diffuseColor.rgb=mix(uCru,uCru*vec3(.86,.62,.34),vColor.r);').replace('#include <color_fragment>','')};m.customProgramCacheKey=()=>'galette27'+(carte?1:0)
  const e=new T.Mesh(G,m),A=G.attributes.position.array,C9=G.attributes.color,vu=[-1,-1];e.castShadow=true;e.receiveShadow=true;e.frustumCulled=false;e.userData.galette=true;parent.add(e)
  e.plier=(flou,T9,onde,cuit)=>{for(let i=0;i<P.length;i+=3){const x=P[i],z=P[i+2],q=(x*x+z*z)/(RG*RG);A[i+1]=P[i+1]+flou*(q-.42)*1.15+onde*q*(sin(atan2(x,z)*2+T9)+.5*sin(atan2(x,z)*3-T9*1.3))}G.attributes.position.needsUpdate=true;G.computeVertexNormals();for(const f of [0,1])if(abs(cuit[f]-vu[f])>.012){vu[f]=cuit[f];for(let i=0;i<o;i++)C9.array[(i+(f?o:0))*3]=cuit[f];C9.needsUpdate=true}}
  return e}
 const vapeur=F13.vapeur=(parent,x,y,z,r,h,graine=0)=>{if(R.software||!layered)return null;const n=5,G=new T.PlaneGeometry(1,1,1,1);G.translate(0,.5,0);const P=[],U=[],Q=[],I=[];for(let i=0;i<n;i++){const a=i*2.39996+graine,k=i?r*.72*sqrt(i/(n-1)):0;for(let j=0;j<4;j++){P.push(G.attributes.position.getX(j),G.attributes.position.getY(j),0);U.push(G.attributes.uv.getX(j),G.attributes.uv.getY(j));Q.push(k*sin(a),k*cos(a),graine*1.7+i*3.13,.80+.42*bruit(i,graine))}for(const j of G.index.array)I.push(i*4+j)}G.dispose();const E=new T.BufferGeometry();E.setAttribute('position',new T.Float32BufferAttribute(P,3));E.setAttribute('uv',new T.Float32BufferAttribute(U,2));E.setAttribute('voile',new T.Float32BufferAttribute(Q,4));E.setIndex(I)
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{uTime:airs.uTime,uT:{value:new T.Vector4(r*2.05,h,graine,0)}},
   vertexShader:'attribute vec4 voile;varying vec2 q;varying float g9;uniform vec4 uT;void main(){q=uv;g9=voile.z;vec3 c=(modelMatrix*vec4(voile.x,0.,voile.y,1.)).xyz,r=normalize(cross(vec3(0.,1.,0.),cameraPosition-c)+vec3(1e-5,0.,0.));gl_Position=projectionMatrix*viewMatrix*vec4(c+r*position.x*uT.x*(.75+.25*voile.w)+vec3(0.,position.y*uT.y*voile.w,0.),1.);}',
   fragmentShader:'varying vec2 q;varying float g9;uniform vec4 uT;uniform float uTime;float a9(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float b9(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(a9(i),a9(i+vec2(1.,0.)),f.x),mix(a9(i+vec2(0.,1.)),a9(i+vec2(1.,1.)),f.x),f.y);}void main(){float t=uTime*.82+g9*5.,y=q.y,x=(q.x-.5)*2.,b=1.-smoothstep(.70,1.,abs(x));x+=((b9(vec2(y*1.5-t*.34,g9))-.5)*1.25+(b9(vec2(y*3.7-t*.70,g9+9.))-.5)*.50)*y;float l=mix(.36,.74,y),m=exp(-x*x/(l*l)),f=b9(vec2(x*1.35+g9,y*1.8-t*.52))*.55+b9(vec2(x*2.9+g9*3.,y*3.9-t*.98))*.30+b9(vec2(x*6.1+g9*7.,y*7.6-t*1.6))*.15,a=m*b*smoothstep(.30,.80,f)*smoothstep(0.,.34,y)*pow(1.-y,1.15)*uT.w*1.02;if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(1.,.955,.89,1.)).rgb,a);}'});const o=new T.Mesh(E,m);o.position.set(x,y,z);o.frustumCulled=false;o.renderOrder=6;o.userData.scenery=true;parent.add(o);return o}
 const arrondi=(u,a,b)=>sqrt(clamp(u*a+.02))*sqrt(clamp((1-u)*b)),L13=F13.legumes={
  carotte:{L:.38,couche:1,r:u=>.045*arrondi(u,10,13)*(1-.60*u),peau:(u,h)=>mel(0xf08420,0xb8500e,.75*bosse((u*13+.3*sin(h*2))%1-.5,.09)+.2*bruit(floor(u*40),floor(h*5))),face:(p,h)=>p>.93?0xd9640e:p>.44?mel(0xf9973a,0xf5861e,.5+.5*sin(h*13)):mel(0xffc266,0xf6a03c,p*1.6),fane:1},
  chou:{L:.27,r:u=>.128*pow(clamp(1-(2*u-1)**2),.46),onde:(u,h)=>.035*sin(h*5+u*9)*sin(u*PI),peau:(u,h)=>mel(mel(0x8fc05c,0xd6eaa0,bosse(sin(h*2.5+u*5),.24)),0x4d8236,.5*bruit(floor(u*18),floor(h*7))),face:(p,h)=>p>.95?0x9cc86a:mel(0xf4f7da,0xa6d070,pow(.5+.5*sin(p*31+2.6*sin(h*2+p*5)),3)*.9)},
  courge:{L:.38,couche:1,r:u=>(.060+.036*sin(clamp((u-.32)/.68)*PI*.84))*arrondi(u,9,9),onde:(u,h)=>.030*cos(h*8),peau:(u,h)=>mel(0xe9a650,0xc77a24,.45*pow(.5-.5*cos(h*8),2)+.35*bruit(floor(u*24),floor(h*4))),face:(p,h,u)=>p>.95?0xe0a24a:u>.5&&p<.42?(bruit(floor(h*4),floor(p*9))>.62?0xfbeec6:0xe07c1a):mel(0xf9a63a,0xf28c1c,p)},
  pomme:{L:.17,r:u=>.088*pow(clamp(1-(2*u-1)**2),.42),onde:(u,h)=>.02*cos(h*5),peau:(u,h)=>mel(mel(0xd22a24,0xa81620,.5+.5*sin(h*2+u*3)),0xf0c04a,clamp(bosse(u-.02,.12)+bosse(u-.98,.12)+(bruit(floor(h*9),floor(u*12))>.8?.25:0))),face:(p,h)=>p>.95?0xd04030:p<.17?(abs(sin(h*2.5))>.80&&p>.06?0x5a2c14:0xe2c98a):0xfef6da,brille:1,tige:1},
  tomme:{L:.23,r:()=>.066,sec:h=>pow(1/max(abs(cos(h)),abs(sin(h))),.80),peau:(u,h)=>mel(0xcf9142,0x8f5c2a,bruit(floor(u*16),floor(h*6))),face:(p,h)=>p>.93?0xc48a3c:bruit(floor(p*4),floor(h*2.2+9))>.80&&p>.2&&p<.8?0xdcae44:mel(0xfdeaa0,0xf6d670,p*.8)},
  miche:{L:.40,couche:1,r:u=>.098*pow(clamp(1-abs(2*u-1)**2.6),.5),sec:h=>cos(h)<-.25?.80:1,peau:(u,h)=>{const f=max(...[.2,.4,.6,.8].map(k=>bosse(u-k-.10*sin(h),.022)))*bosse(sin(h/2),.42);return mel(mel(0xd68c3c,0x8f4e1c,.45*bruit(floor(u*30),floor(h*7))+(cos(h)<-.2?.4:0)),0xfbeac2,f)},face:(p,h)=>p>.92?0xa8641f:bruit(floor(p*7),floor(h*3.1+p*20))>.78?0xe6cc98:0xfdf0d0},
  fraise:{lot:5,L:.42,r:u=>{const v=u*5%1;return .038*pow(clamp(4*v*(1-v)),.5)*(1.12-.46*v)},peau:(u,h)=>bruit(floor(u*34),floor(h*4.6))>.80?0xffdc70:mel(0xe02a22,0xb0121a,.5+.5*sin(h*2)),face:(p,h)=>p>.86?0xd9261f:p>.45?mel(0xf9a49a,0xe8584a,(p-.45)*2.2):mel(0xfff2ec,0xfac4ba,p*2),brille:1,queue:1},
  datte:{lot:5,L:.40,r:u=>.028*pow(clamp(4*(u*5%1)*(1-u*5%1)),.42),peau:(u,h)=>mel(0x8a4420,0x4a200c,.5+.5*sin(h*7+u*30)),face:(p,h)=>p>.86?0x5a2a10:p>.42?0xc07a34:0xf0d6a0,brille:1},
  coing:{L:.24,r:()=>.058,sec:h=>pow(1/max(abs(cos(h)),abs(sin(h))),.86),peau:(u,h)=>mel(0xf08a28,0xffd9a0,bruit(floor(u*30),floor(h*9))>.74?.75:0),face:(p,h)=>mel(0xf9a94c,0xee8424,p),brille:1}}
 for(const q of Object.values(L13)){const r0=q.r;q.L*=KL;q.r=u=>r0(u)*KL}
 const rayon=(q,u,h=0)=>q.r(clamp(u,0,.9999))*(q.sec?q.sec(h):1)*(q.onde?1+q.onde(u,h):1),teinteV=(M,c)=>{tmpColor.setHex(c);M.r=tmpColor.r;M.g=tmpColor.g;M.b=tmpColor.b}
 const ventre=q=>{let b=0;for(let i=0;i<=24;i++)b=max(b,rayon(q,i/24,PI));return b},axeDe=(q,u,b)=>q.couche?rayon(q,u,PI)-b:0,dessusDe=(q,u,b)=>b+axeDe(q,u,b)+rayon(q,u)
 const morceau=(M,q,u0,u1,x0)=>{const nu=26,nv=max(2,Math.ceil((u1-u0)*26)),g=q.brille?g9.email:g9.mat,X=u=>(.5-u)*q.L-x0,o=M.n,vb=q.couche?ventre(q):0,Yx=u=>axeDe(q,u,vb);M.color(0xffffff);M.brillant=!!q.brille
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=mix(u0,u1,j/nv),h=i/nu*tau,p=rayon(q,u,h),e=.004,du=(rayon(q,min(.9999,u+e),h)-rayon(q,max(0,u-e),h))/(2*e*q.L),dh=(rayon(q,u,h+.03)-rayon(q,u,h-.03))/.06/max(.004,p);teinteV(M,q.peau(u,h));const c=cos(h),s=sin(h);M.vert(X(u),p*c+Yx(u),p*s,clamp(du,-2,2),c+dh*s,s-dh*c,u*q.L,h*max(.02,p),g)}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=o+j*(nu+1)+i,b=a+nu+1;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}
  for(const [u,s9] of [[u0,1],[u1,-1]]){if(rayon(q,u)<.007)continue;const K=[0,.10,.2,.34,.44,.6,.76,.88,.94,1],f=M.n;K.forEach(p=>{for(let i=0;i<=nu;i++){const h=i/nu*tau,R9=rayon(q,u,h)*p;teinteV(M,q.face(p,h,u));M.vert(X(u)+s9*.0008*(1-p*p),R9*cos(h)+Yx(u),R9*sin(h),s9,0,0,R9*cos(h),R9*sin(h),q.brille?g9.email:g9.mat)}});for(let j=0;j<K.length-1;j++)for(let i=0;i<nu;i++){const a=f+j*(nu+1)+i,b=a+nu+1;if(j)M.tri(a,b,a+1);M.tri(a+1,b,b+1)}}
  if(q.fane&&u0<.01){const x=X(0),r=dice(7),y0=Yx(.02);M.at(0,y0,0,0,()=>{for(let i=0;i<7;i++){const a=(i-3)*.30,l=r(.10,.16),P=[[x-.004,.004,0],[x+l*.45*cos(a),.030+.010*(i%3),l*.45*sin(a)],[x+l*cos(a),.012+.016*(i%2),l*sin(a)]];M.strand(P,v=>.0034*(1-.6*v),0x5c9436,g9.feuille,5);for(let k=0;k<6;k++){const v=.35+.12*k,X9=x+l*v*cos(a),Z9=l*v*sin(a),Y9=.022+.012*(i%2);M.ball(X9,Y9+.004*(k%2),Z9+.010*(k%2?1:-1),.012,.005,.010,k%2?0x6fae42:0x4f8a30,g9.feuille,6)}}})}
  if(q.tige&&u0<.01){const x=X(0);M.strand([[x-.012,0,0],[x+.014,.003,.002],[x+.030,.010,.004]],()=>.0034,0x5a3a1e,g9.bois,6);M.nappe((u,v)=>[x+.012+.046*v,.008+.012*sin(v*PI),.012+(u-.5)*.030*sin(v*PI)],4,6,0x6fa63e,g9.feuille,{double:true})}
  if(q.queue){const n=5;for(let k=0;k<n;k++){const uq=(k+.02)/n;if(uq<u0-.004||uq>u1)continue;const x=X(k/n);for(let v=0;v<6;v++){const h=v*tau/6;M.strand([[x-.004,.005*cos(h),.005*sin(h)],[x+.002,.022*cos(h),.022*sin(h)],[x-.008,.033*cos(h),.033*sin(h)]],w=>.0052*sin(PI*mix(.16,.99,w)),0x5f9f38,g9.feuille,5,{flat:.4})}M.strand([[x,0,0],[x+.012,.004,.002]],()=>.0026,0x7fae4a,g9.feuille,5)}}
  M.brillant=false}
 F13.morceau=morceau
 const pot=(M,P,c,l)=>{M.brillant=true;M.lathe(0,0,0,P,c,0,22);if(l)M.lathe(0,.030,0,[[P[2][0]+.0012,-.006],[P[2][0]+.003,0],[P[2][0]+.0012,.006]],l,0,22);M.brillant=false},J13=F13.jarres={
  sel:M=>{pot(M,[[0,0],[.034,0],[.047,.016],[.052,.040],[.048,.056],[.053,.062],[.047,.062],[.043,.050],[0,.048]],0xf3ead6,0x2f6f9a);M.ball(0,.050,0,.042,.026,.042,0xffffff,g9.mat,16);for(let i=0;i<14;i++){const h=i*2.4,q=.034*sqrt((i+.5)/14);M.box(q*sin(h),.074-.5*q*q*20,q*cos(h),.0055,.0055,.0055,0xffffff,g9.email,{ry:i,rx:i*.7})}M.at(.020,.078,.006,.7,()=>{M.strand([[0,0,0],[.030,.022,0],[.066,.050,0]],()=>.0044,0xb98350,g9.bois,6);M.ball(-.004,-.002,0,.013,.006,.010,0xb98350,g9.bois,10)})},
  poivre:M=>{M.lathe(0,0,0,[[0,0],[.040,0],[.044,.010],[.034,.020],[.034,.026],[.050,.044],[.056,.074],[.050,.076],[.043,.050],[0,.040]],0x7d7a76,g9.pierre,20);M.disc(0,.056,0,.045,0x2a2220,g9.mat,18);for(let i=0;i<20;i++){const h=i*2.4,q=.040*sqrt((i+.5)/20);M.ball(q*sin(h),.059,q*cos(h),.0050,.0048,.0050,i%3?0x2a201c:0x4a3a30,g9.mat,6)}M.strand([[-.006,.060,.004],[.018,.092,-.004],[.036,.124,-.010]],u=>.0125-.003*sin(u*PI),0x9a9690,g9.pierre,10);M.ball(.038,.128,-.011,.013,.013,.013,0x9a9690,g9.pierre,10)},
  miel:M=>{pot(M,[[0,0],[.036,0],[.054,.018],[.058,.046],[.046,.070],[.050,.078],[.044,.078],[.038,.066],[0,.060]],0xc27a2a,0xf6e0a0);M.disc(0,.069,0,.041,0xf2a41c,g9.email,20);M.strand([[.050,.076,-.008],[.056,.060,-.010],[.058,.040,-.010]],u=>.0060+.003*u,0xf2a41c,g9.email,7);M.at(-.004,.072,0,.4,()=>{M.strand([[0,-.010,0],[.016,.040,0],[.034,.098,0]],()=>.0042,0xb98350,g9.bois,6);for(let i=0;i<4;i++)M.lathe(0,-.016+i*.009,0,[[.006,-.003],[.0135-.0015*abs(i-1.5),0],[.006,.003]],i<3?0xd88f1c:0xb98350,i<3?g9.email:g9.bois,12)},{rz:-.18})},
  herbes:M=>{M.lathe(0,0,0,[[0,0],[.034,0],[.040,.010],[.043,.058],[.047,.064],[.041,.064],[.037,.014],[0,.012]],0xa86a3c,g9.mat,18);const r=dice(9);for(let i=0;i<13;i++){const h=i*2.4,l=r(.075,.12),q=r(.012,.040),P=[[q*.3*sin(h),.04,q*.3*cos(h)],[q*sin(h),.04+l*.6,q*cos(h)],[q*1.7*sin(h),.04+l,q*1.7*cos(h)]];M.strand(P,u=>.0024*(1-.4*u),0x5f8f3a,g9.feuille,4);for(let k=0;k<5;k++){const u=.45+.13*k,s=k%2?1:-1;M.ball(mix(P[1][0],P[2][0],(u-.45)*1.9)+s*.007*cos(h),.04+l*u,mix(P[1][2],P[2][2],(u-.45)*1.9)-s*.007*sin(h),.0085,.0040,.0060,i%3?0x6fa844:0x4a8434,g9.feuille,6,{ry:h})}}M.lathe(0,.046,0,[[.044,-.003],[.046,0],[.044,.003]],0xd9b46a,g9.etoffe,16)},
  creme:M=>{pot(M,[[0,0],[.034,0],[.050,.022],[.052,.044],[.038,.078],[.044,.092],[.038,.092],[.031,.078],[0,.070]],0xe9f0ee,0x3f7f5a);M.disc(0,.080,0,.033,0xfffaf0,g9.email,18);M.strand([[.040,.080,0],[.072,.072,0],[.072,.040,0],[.050,.024,0]],()=>.0062,0xe9f0ee,g9.email,7);M.nappe((u,v)=>[-.036-.022*v,.086+.010*v,(u-.5)*.040*(1-.5*v)],4,3,0xe9f0ee,g9.email,{double:true})}}
 const feuille=(M,x,y,z,h,l,w,c)=>M.nappe((u,v)=>{const a=(u-.5)*w*sin(PI*pow(v,.8)),b=l*v;return [x+b*sin(h)+a*cos(h),y+.35*l*sin(v*2.2)-.4*abs(a),z+b*cos(h)-a*sin(h)]},4,6,c,g9.feuille,{double:true}),T13=F13.touches={
  persil:{un:'Un brin de persil',faire:M=>{for(let i=0;i<5;i++){const h=i*1.3-.4,l=.020+.006*(i%2);M.strand([[0,.002,0],[l*.6*sin(h),.010,l*.6*cos(h)],[l*sin(h),.012,l*cos(h)]],()=>.0016,0x5f9a3a,g9.feuille,4);for(let k=0;k<5;k++){const a=h+(k-2)*.5;M.ball(l*sin(h)+.0085*sin(a),.013+.002*(k%2),l*cos(h)+.0085*cos(a),.0060,.0026,.0060,k%2?0x5fae3a:0x3f8a2c,g9.feuille,6)}}}},
  thym:{un:'Une branche de thym',faire:M=>{const P=[[-.040,.004,.006],[-.012,.012,0],[.016,.010,-.004],[.042,.005,.004]];M.strand(P,u=>.0022*(1-.5*u),0x7a6a3a,g9.bois,5);for(let i=0;i<12;i++){const u=i/11,x=mix(-.036,.042,u),y=.006+.007*sin(u*PI),s=i%2?1:-1;M.ball(x,y+.002,s*.0065,.0052,.0022,.0036,i%3?0x7f9f5a:0x5f8444,g9.feuille,6,{ry:s*.8})}}},
  menthe:{un:'Trois feuilles de menthe',faire:M=>{for(const [h,l,c] of [[.4,.040,0x4fa83f],[2.5,.038,0x63bb4c],[4.4,.034,0x3f9436]])feuille(M,0,.003,0,h,l,.026,c)}},
  creme:{un:'Une cuillerée de crème',faire:M=>{M.brillant=true;M.nappe((u,v)=>{const h=u*tau+v*3.4,r=.030*pow(1-v,.72)*(1+.07*cos(h*5));return [r*sin(h),.026*pow(v,.85)+.002,r*cos(h)]},30,10,0xfffaf0,g9.email,{tour:true,pole:[0,1,0],sens:1});M.brillant=false}},
  beurre:{un:'Une noix de beurre',faire:M=>{M.disc(0,.0016,0,.034,0xffd95a,g9.email,20);M.box(0,.011,0,.030,.018,.026,0xffe58a,g9.email,{ry:.5,soft:.5})}},
  croutons:{un:'Trois croûtons',faire:M=>{for(const [x,z,h,s] of [[-.017,.006,.3,1],[.016,.010,1.1,.92],[.002,-.017,2,.98]]){M.box(x,.010*s,z,.022*s,.019*s,.021*s,0xd9933e,g9.mat,{ry:h,soft:.34});M.box(x,.0205*s,z,.015*s,.002,.014*s,0xb06a24,g9.mat,{ry:h})}}},
  lard:{un:'Du lard grillé',faire:M=>{for(const [x,z,h] of [[-.014,.005,.3],[.013,.009,-.5],[.0,-.014,1.4]])M.at(x,.004,z,h,()=>{for(const [w,c] of [[-.0045,0xc2543a],[.0005,0xf6d6b4],[.0052,0xb0442e]])M.nappe((u,v)=>[(u-.5)*.042,.004+.004*sin(u*9+1),w+(v-.5)*.0050],10,2,c,g9.email,{double:true})})}},
  fleur:{un:'Une fleur bleue',faire:M=>{for(let i=0;i<6;i++){const h=i*tau/6;M.nappe((u,v)=>{const w=(u-.5)*.018*sin(PI*pow(v,.7)),l=.026*v;return [l*sin(h)+w*cos(h),.005+.010*sin(v*1.9),l*cos(h)-w*sin(h)]},3,5,i%2?0x5f7fe0:0x7b98f2,g9.feuille,{double:true})}M.ball(0,.010,0,.0066,.0056,.0066,0xffd24a,g9.mat,9)}},
  lavande:{un:'Un brin de lavande',faire:M=>{M.strand([[-.046,.004,.004],[-.010,.007,0],[.014,.008,0]],()=>.0017,0x7f9a5a,g9.feuille,4);for(let i=0;i<14;i++){const u=i/13,h=i*2.4;M.ball(mix(.004,.046,u),.0085+.0042*cos(h),.0050*sin(h)*(1-.5*u),.0044,.0040,.0040,i%3?0x8a5fd0:0x6b42b0,g9.mat,6)}}},
  miel:{un:'Un filet de miel',faire:M=>{const P=[];for(let i=0;i<=34;i++){const u=i/34,h=u*tau*1.9;P.push([.036*(1-.72*u)*sin(h),.0044+.004*u,.036*(1-.72*u)*cos(h)])}M.strand(P,u=>.0034+.0024*u,0xf5a81e,g9.email,7,{flat:.8});M.ball(0,.009,0,.009,.006,.009,0xf5a81e,g9.email,10)}},
  sucre:{un:'Un nuage de sucre',faire:M=>{const r=dice(5);for(let i=0;i<46;i++){const h=i*2.4,q=.046*sqrt((i+.5)/46);M.box(q*sin(h),.0026+.002*(i%3),q*cos(h),.0042*r(.6,1.3),.0030,.0042*r(.6,1.3),0xffffff,g9.mat,{ry:r(3)})}}},
  fraise:{un:'Une fraise',faire:M=>M.at(0,.016,0,.4,()=>{const q=L13.fraise,f={...q,lot:1,L:.054,r:u=>.023*pow(clamp(4*u*(1-u)),.5)*(1.12-.42*u),peau:(u,h)=>bruit(floor(u*8),floor(h*3.2))>.78?0xffdc70:0xd9241f,queue:0};morceau(M,f,0,1,0);for(let v=0;v<5;v++){const h=v*tau/5;M.strand([[.026,.003*cos(h),.003*sin(h)],[.028,.014*cos(h),.014*sin(h)],[.021,.021*cos(h),.021*sin(h)]],w=>.0036*sin(PI*mix(.16,.99,w)),0x5f9f38,g9.feuille,5,{flat:.4})}},{rz:.2})},
  noix:{un:'Un cerneau de noix',faire:M=>{for(const s of [-1,1])for(let i=0;i<4;i++){const h=.5+i*.62;M.ball(s*(.0075+.005*sin(h)),.0095+.001*(i%2),(i-1.5)*.0092,.0088,.0072,.0062,i%2?0xc9945a:0xb57f44,g9.mat,9)}M.strand([[0,.012,-.016],[0,.015,0],[0,.012,.016]],()=>.0030,0x9a6a38,g9.mat,5)}},
  graines:{un:'Une pincée de graines',faire:M=>{for(let i=0;i<9;i++){const h=i*2.4,q=.026*sqrt((i+.5)/9);M.at(q*sin(h),.005,q*cos(h),h*1.7,()=>{M.ball(0,0,0,.0052,.0032,.0098,0x3a3028,g9.email,8);M.box(0,.0030,0,.0014,.0012,.014,0xf0e6cc,g9.mat)})}}},
  cannelle:{un:'Un bâton de cannelle',faire:M=>{for(const s of [-1,1])M.nappe((u,v)=>{const h=u*5.2,r=.0082*(1-.10*u);return [(v-.5)*.074,.0085+r*cos(h),s*.0064+s*r*sin(h)]},16,3,0xa85e2c,g9.bois,{double:true})}},
  baies:{un:'Trois groseilles',faire:M=>{for(const [x,z,s] of [[-.013,.004,1],[.012,.009,.94],[.002,-.014,1.02]]){M.brillant=true;M.ball(x,.0115*s,z,.0118*s,.0115*s,.0118*s,0xd2201e,g9.email,13);M.brillant=false;M.ball(x,.0232*s,z,.0024,.0018,.0024,0x3a1a10,g9.mat,5)}feuille(M,.010,.004,.016,.7,.026,.017,0x5fae3a)}},
  tomme:{un:'Des copeaux de tomme',faire:M=>{for(const [x,z,h] of [[-.012,.006,.2],[.012,.004,1.3],[0,-.012,2.4]])M.at(x,.004,z,h,()=>M.nappe((u,v)=>{const a=u*3.6;return [.012*sin(a)*(.6+.4*u),.010-.010*cos(a)*(.6+.4*u),(v-.5)*.017]},12,2,0xfbe08a,g9.email,{double:true}))}}}
 F13.fanion=M=>{const c=wares.cape?.items?.[a.look?.cape]?.main??0xa8241e,o=blasons[a.look?.blason];M.strand([[0,0,0],[0,.10,.001],[0,.196,0]],()=>.0034,0xd9b070,g9.bois,7);M.ball(0,.200,0,.0070,.0070,.0070,0xf5ab39,g9.metal,10);M.nappe((u,v)=>{const l=.115*u,e=.5-(u>.72?abs(v-.5)*(u-.72)*1.8:0);return [-.004-l*(1-.0*e),.190-.074*v-.004*u,-.004*sin(u*7)*u-.001]},14,6,typeof c==='number'?c:0xa8241e,g9.etoffe,{double:true});if(o&&typeof embleme9==='function')try{embleme9(M,-.047,.153,-.0066,.052,{art:o},g9.etoffe)}catch{}}
 const pan=(M,x0,x1,y0,y1,z,cx,cy,r,bas,c)=>{const q=g9.brique,som=mel(c,0x1a0f0c,.72),V9=(x,y,k)=>{teinteV(M,k?som:c);return M.vert(x,y,z,0,0,-1,x,y,q)},rect=(p,o,e,d)=>{if(o-p<.002||d-e<.002)return;M.quad(V9(p,e),V9(o,e),V9(o,d),V9(p,d))};M.color(c)
  rect(x0,cx-r,y0,cy);rect(cx+r,x1,y0,cy);rect(cx-r,cx+r,y0,bas);const A=[...Array(21)].map((_,i)=>i*PI/20);A.push(atan2(y1-cy,x1-cx),atan2(y1-cy,x0-cx));A.sort((p,o)=>p-o);let av=null
  for(const h of A){const co=cos(h),si=sin(h),s=min(abs(co)<1e-6?9:(co>0?x1-cx:x0-cx)/co,si<1e-6?9:(y1-cy)/si),I=V9(cx+r*co,cy+r*si,1),N=V9(cx+min(s,r+.07)*co,cy+min(s,r+.07)*si),E=V9(cx+s*co,cy+s*si);if(av){M.quad(av[0],I,N,av[1]);M.quad(av[1],N,E,av[2])}av=[I,N,E]}}
 const AR={cx:PO[0],cy:.300,r:.252,bas:.155,z:Z-.30,fond:.50}
 F13.meuble=(M,o)=>{const {c,graine=5}=o,r=dice(graine),bois=0x9a6236,sombre=0x7a4a2c,brique=0xb5623e,x0=-.975,x1=-.265,av=Z-.30,ar=Z+.30
  for(const [p,q] of [[x0,AR.cx-AR.r],[AR.cx+AR.r,x1]])M.box((p+q)/2,.365,Z+.004,q-p,.73,.592,brique,g9.brique,{skip:'t'});M.box(AR.cx,.45,ar-.05,AR.r*2,.56,.10,brique,g9.brique,{skip:'t'});M.box(AR.cx,AR.bas/2,Z+.004,AR.r*2+.004,AR.bas,.588,brique,g9.brique);M.box(AR.cx,.645,Z,AR.r*2+.01,.17,.58,0x2a1712,g9.mat,{skip:'ft'})
  pan(M,x0,x1,0,.735,av-.001,AR.cx,AR.cy,AR.r,AR.bas,brique);M.nappe((u,v)=>[AR.cx+AR.r*cos(PI*u),AR.cy+AR.r*sin(PI*u),av+AR.fond*v],16,3,0x3a2019,g9.pierre,{double:true});for(const s of [-1,1])M.box(AR.cx+s*(AR.r+.004),(AR.bas+AR.cy)/2,av+AR.fond/2,.012,AR.cy-AR.bas,AR.fond,0x3a2019,g9.pierre)
  M.box(AR.cx,AR.bas-.006,av+AR.fond/2-.03,AR.r*2,.022,AR.fond+.06,0x9a8068,g9.pierre,{soft:.3});for(let k=0;k<11;k++){const h=(k+.5)*PI/11,q=AR.r+.034,cl=k===5;M.at(AR.cx+q*cos(h),AR.cy+q*sin(h),av-.012,0,()=>M.box(0,cl?.006:0,cl?-.008:0,.054,cl?.086:.070,.046,cl?0xe2cda6:mel([0xc9805a,0xbb6f49,0xd09068][k%3],0x40221a,.10*r()),g9.pierre,{taper:-.10,soft:.32}),{rz:h-PI/2})}
  M.at(AR.cx,AR.cy+AR.r+.042,av-.045,0,()=>{for(const s of [-1,1])M.ball(s*.0085,.005,0,.0115,.0125,.007,0xb0342a,g9.email,10);M.lathe(0,0,0,[[0,-.021],[.0195,.003]],0xb0342a,g9.email,12,{sz:.36})})
  M.box(AR.cx,.035,av-.010,x1-x0+.05,.070,.05,0xb9a58c,g9.pierre,{soft:.3});M.box((x0+x1)/2,H-.026,Z,x1-x0+.06,.056,.66,0xc6b294,g9.pierre,{soft:.24});M.lathe(PO[0],H+.001,PO[1],[[RP+.008,-.002],[RP+.012,.010],[RP+.034,.010],[RP+.040,-.002]],0x4a4652,g9.metal,34)
  const X0=x1+.018,X1=1.12,L=X1-X0,xm=(X0+X1)/2;for(let i=-1;i<=1;i++)M.box(xm,H-.029,Z+i*.198,L,.058,.194,[0xb07a45,0xa9713f,0xb98350][i+1],g9.bois,{soft:.22});M.box(xm-.02,H-.092,Z-.215,L-.10,.066,.034,sombre,g9.bois,{soft:.3});M.box(xm-.02,H-.092,Z+.215,L-.10,.066,.034,sombre,g9.bois,{soft:.3});M.box(X1-.085,H-.092,Z,.034,.066,.40,sombre,g9.bois,{soft:.3})
  for(const s of [-1,1]){const x=X1-.085,z=Z+s*.215;M.box(x,.62,z,.078,.15,.078,bois,g9.bois,{soft:.3});M.lathe(x,.10,z,[[.026,0],[.034,.02],[.028,.05],[.040,.13],[.043,.24],[.030,.36],[.038,.40],[.030,.43],[.036,.45]],bois,g9.bois,16);M.lathe(x,0,z,[[.030,0],[.040,.016],[.038,.05],[.026,.10]],sombre,g9.bois,14)}
  M.box(xm-.03,.175,Z,L-.10,.030,.46,0x8f5b34,g9.bois,{soft:.3})
  M.at(.70,.19,Z-.02,.3,()=>{M.nappe((u,v)=>{const h=u*tau,k=v<.80?1+.05*sin(h*3+1)*sin(v*4):mix(1,.42,(v-.80)/.12<1?ease((v-.80)/.12):1)*(v>.92?1+(v-.92)*3.4:1),R9=.125*k*(v<.06?.9+1.6*v:1);return [R9*sin(h)*1.12,.30*v,R9*cos(h)*.92]},26,14,0xe9dcc0,g9.etoffe,{tour:true,sens:-1,double:true});M.lathe(0,.272,0,[[.056,-.005],[.062,0],[.056,.005]],0xa8703a,g9.etoffe,16,{sx:1.1});M.at(0,.13,-.118,0,()=>{M.strand([[-.030,.026,0],[0,.040,-.004],[.030,.026,0]],()=>.0050,0x7a4a2c,g9.mat,5);M.strand([[0,.038,-.004],[0,-.030,-.004]],()=>.0050,0x7a4a2c,g9.mat,5);for(let i=0;i<3;i++)for(const s of [-1,1])M.strand([[0,-.024+i*.018,-.004],[s*.018,-.008+i*.018,-.003]],()=>.0040,0x7a4a2c,g9.mat,4)})})
  M.at(.30,.19,Z-.05,0,()=>{M.brillant=true;for(let i=0;i<4;i++)M.lathe(.002*(i%2),.026*i,0,[[.046,0],[.052,.004],[.096,.050],[.098,.056],[.091,.054],[.046,.010],[0,.008]],[0xd9c9a6,0x9fb8b4,0xe4d8bc,0xc48a5a][i],0,24);M.brillant=false});M.at(.03,.295,Z-.02,.7,()=>M.at(0,0,0,0,()=>morceau(M,L13.chou,0,1,0),{rz:PI/2,s:.80}))
  {const l=0xf4ead4,X=.17,W=.115,dv=Z-.318,pli=(u,v)=>.010*sin(u*13+1)*v;M.nappe((u,v)=>{const x=X+(u-.5)*2*W;return v<.30?[x,H+.0022,mix(Z-.20,dv+.004,v/.30)]:[x+.006*sin(v*5),H+.001-.31*(v-.30)/.70,dv-.008-pli(u,(v-.30)/.70)]},16,14,l,g9.etoffe,{double:true});for(const [k,e] of [[.040,.010],[.066,.004],[.225,.004]])M.nappe((u,v)=>{const x=X+(u-.5)*2*W;return [x+.005,H-.309+k+(v-.5)*2*e,dv-.0112-pli(u,1-k/.31)]},16,1,c,g9.etoffe,{double:true})}
  M.at(-.115,H-.06,Z-.322,0,()=>{for(let i=0;i<7;i++)M.at((i%2?.020:-.020),-.028-i*.034,-.012,i,()=>{M.lathe(0,-.020,0,[[0,0],[.018,.004],[.024,.016],[.018,.030],[.006,.038],[.004,.048]],i%3?0xf6eee0:0xe9d6e0,g9.mat,12);for(let k=0;k<6;k++){const h=k*tau/6;M.strand([[.006*sin(h),-.019,.006*cos(h)],[.0246*sin(h),-.004,.0246*cos(h)],[.006*sin(h),.018,.006*cos(h)]],()=>.0010,0xcdb8a4,g9.mat,3)}},{rz:(i%2?-.5:.5)});M.strand([[0,.02,0],[.004,-.08,-.010],[-.002,-.20,-.012],[0,-.27,-.010]],()=>.0055,0xcbb27a,g9.etoffe,6)})}
 F13.braises=(M,n,R9,sz=1)=>{const r=dice(19);for(let i=0;i<n;i++){const h=i*2.4,q=R9*sqrt((i+.5)/n),v=i%4;M.box(q*sin(h),.014+.020*(1-q/R9),q*cos(h)*sz,r(.030,.054),r(.022,.036),r(.030,.052),v===3?0x33201a:v?0xff6a1e:0xffa23a,v===3?g9.mat:g9.lueur,{ry:r(3),rx:r(-.4,.4),glow:v===3?0:-(v?1.0:1.35),soft:.4})}}
 F13.planche=M=>{M.box(0,.017,0,.62,.034,.42,0xc9955a,g9.bois,{soft:.26});M.box(.342,.017,0,.075,.030,.12,0xc9955a,g9.bois,{soft:.4});M.lathe(.350,.0325,0,[[.019,0],[.021,.0016],[.013,.0018]],0x6a4326,g9.bois,16);const r=dice(3);for(let i=0;i<13;i++){const x=r(-.27,.27),z=r(-.14,.14),l=r(.03,.09);M.box(x,.0342,z,.0016,.0006,l,0x9a6a3a,g9.mat,{ry:r(-.18,.18),skip:'u'})}for(const s of [-1,1])M.box(0,.0343,s*.186,.56,.0010,.007,0xa8733c,g9.mat,{skip:'u'})}
 F13.couteau=M=>{const dos=u=>.072-.006*u-.030*pow(u,3.4),fil=u=>.036*pow(clamp((u-.46)/.54),2.1),Zl=u=>mix(.040,-.250,u),ep=(k,v)=>.0003+.0036*min(1,k/.80)*(1-.60*v),face=(s,k0,k1,c)=>M.nappe((u,v)=>{const k=mix(k0,k1,s>0?u:1-u);return [s*ep(k,v),mix(fil(v),dos(v),k),Zl(v)]},k1<.3?2:6,22,c,g9.metal)
  for(const s of [1,-1]){face(s,.17,1,0xc4d0dc);face(s,0,.17,0xf3f8ff)}M.nappe((u,v)=>[mix(-1,1,u)*ep(1,v),dos(v),Zl(v)],2,18,0xa9b6c4,g9.metal,{double:true});M.nappe((u,v)=>[mix(-1,1,u)*ep(v,0),mix(fil(0),dos(0),v),.040],2,4,0xa9b6c4,g9.metal,{double:true})
  M.lathe(0,.047,.047,[[.0135,-.010],[.0192,-.007],[.0198,.004],[.0166,.010]],0xd9a441,g9.metal,18,{rx:PI/2,sx:.80,sz:1.22})
  M.at(0,.047,.128,0,()=>{M.nappe((u,v)=>{const h=u*tau,k=1+.16*sin(v*PI*1.0+.35)-.10*bosse(v-.62,.16)+.15*bosse(v-.97,.09);return [.0158*k*sin(h),.0212*k*cos(h)-.010*v*v,mix(-.073,.098,v)]},18,18,0x6a3d22,g9.bois,{tour:true,sens:-1,double:true});M.ball(0,-.010,.098,.0176,.0234,.0095,0x6a3d22,g9.bois,12);M.nappe((u,v)=>{const h=(u-.5)*1.1,k=1+.16*sin(v*PI+.35);return [.0161*k*sin(h),.0215*k*cos(h)-.010*v*v,mix(-.068,.090,v)]},4,12,0x8a5632,g9.bois,{double:true});for(const z of [-.040,.012,.064])for(const s of [-1,1])M.ball(s*.0172,.000-.0040*(z>.04),z,.0030,.0050,.0050,0xf0c04a,g9.metal,9)})}
 const tourne=(P,n=3)=>courbe29(P.map(([x,y])=>[x,y,0]),n).map(q=>[max(0,q[0]),q[1]])
 F13.marmite=M=>{const R9=R0;M.lathe(0,0,0,tourne([[0,-.150],[.12,-.146],[.196,-.090],[R9+.012,.000],[R9+.008,.070],[R9-.004,.110],[R9+.004,.128]],3),0xc9703c,g9.metal,44);M.lathe(0,0,0,[[R9+.004,.126],[R9+.017,.130],[R9+.020,.138],[R9+.014,.146],[R9+.002,.146],[R9-.006,.138]],0xe08a52,g9.metal,44);M.lathe(0,0,0,tourne([[R9-.006,.140],[R9-.012,.108],[R9-.004,.066],[R9-.004,.000],[.180,-.085],[.10,-.136],[0,-.140]],3),0x9a5634,g9.metal,40);M.ornement=orn9.corde;M.lathe(0,.092,0,[[R9+.006,-.010],[R9+.013,0],[R9+.005,.010]],0xe08a52,g9.metal,44);M.ornement=0
  for(const s of [-1,1]){M.at(s*(R9+.012),.098,0,s>0?PI/2:-PI/2,()=>{for(const q of [-1,1])M.lathe(q*.036,0,-.004,[[0,-.012],[.012,-.008],[.013,.004],[0,.010]],0x4a4652,g9.metal,10,{rx:-PI/2});M.strand(courbe29([[-.036,.0,-.012],[-.048,-.024,-.026],[0,-.052,-.032],[.048,-.024,-.026],[.036,.0,-.012]],4),()=>.0074,0x4a4652,g9.metal,8)})}}
 F13.cuillere=M=>{M.nappe((u,v)=>{const h=u*tau,r=pow(sin(PI*clamp(v*.96+.02)),.62);return [.0095*r*cos(h)*(cos(h)<0?.6:1)-.004*r,mix(-.052,.052,v),.036*r*sin(h)]},18,12,0xc99a62,g9.bois,{tour:true,sens:-1,double:true});M.strand(courbe29([[-.002,.048,0],[-.004,.13,.002],[.002,.27,0],[0,.425,0]],4),u=>.0094+.0024*sin(u*3)+.003*u,0xc08a52,g9.bois,10);M.ball(0,.430,0,.0136,.0152,.0136,0xb07a42,g9.bois,12);M.lathe(0,.385,0,[[.0122,-.007],[.0148,0],[.0122,.007]],0x8a5a30,g9.bois,14)}
 F13.louche=M=>{M.lathe(0,0,0,[[0,-.058],[.034,-.049],[.057,-.022],[.063,0],[.066,.003],[.062,.004],[.054,-.018],[.031,-.043],[0,-.051]],0xd07a42,g9.metal,26);M.strand(courbe29([[.000,-.004,.062],[0,.05,.092],[0,.15,.112],[0,.262,.120],[0,.296,.104],[0,.288,.084]],4),u=>.0078-.0016*u,0xd07a42,g9.metal,10);M.lathe(0,.000,.064,[[0,-.012],[.011,-.007],[.011,.007],[0,.012]],0xe08a52,g9.metal,10,{rx:PI/2})}
 F13.poele=M=>{M.lathe(0,0,0,[[0,-.014],[.135,-.014],[.150,-.006],[.186,.036],[.194,.040],[.188,.044],[.176,.034],[.144,-.002],[.130,-.006],[0,-.006]],0x3d3f4a,g9.metal,40);M.strand(courbe29([[0,.020,.172],[0,.038,.210],[0,.050,.260],[0,.055,.315]],4),u=>.0135-.003*u,0x3d3f4a,g9.metal,9,{flat:.7});M.strand([[0,.0555,.300],[0,.0575,.375],[0,.0575,.455]],u=>.0185+.0034*sin(u*PI),0x8a5632,g9.bois,12);M.lathe(0,.0575,.461,[[0,-.006],[.015,0],[0,.010]],0xd9a441,g9.metal,12,{rx:PI/2});for(const s of [-1,1])M.ball(s*.030,.020,.166,.0065,.0065,.0050,0x7a7d8a,g9.metal,7)}
 F13.jatte=M=>{M.lathe(0,0,0,tourne([[.070,0],[.090,.006],[.128,.045],[.150,.088],[.156,.098]],3),0xa9713f,g9.bois,36);M.lathe(0,0,0,[[.156,.097],[.153,.103],[.146,.101]],0xb98350,g9.bois,36);M.lathe(0,0,0,tourne([[.146,.101],[.138,.082],[.112,.040],[.060,.016],[0,.014]],3),0xc99a62,g9.bois,32);M.lathe(0,.052,0,[[.1325,-.003],[.1352,0],[.1345,.004]],0x7a4a2c,g9.bois,36)}
 F13.ecuelle=M=>{M.brillant=true;M.lathe(0,0,0,tourne([[.052,0],[.060,.004],[.064,.012],[.108,.040],[.142,.076],[.152,.092]],3),0xe9dcc0,0,44);M.lathe(0,0,0,[[.152,.091],[.155,.097],[.151,.101],[.146,.098]],0x3f7f9a,0,44);M.lathe(0,0,0,tourne([[.146,.098],[.136,.078],[.104,.044],[.060,.022],[0,.018]],3),0xfaf2e0,0,40);for(const [y,r9,c] of [[.062,.1300,0x3f7f9a],[.052,.1202,0xc2543a]])M.lathe(0,y,0,[[r9-.0010,-.0026],[r9+.0022,0],[r9+.0028,.0026]],c,0,44);for(let i=0;i<12;i++){const h=i*tau/12;M.ball(.1395*sin(h),.0742,.1395*cos(h),.0052,.0062,.0052,i%2?0xc2543a:0x3f7f9a,0,8)}M.brillant=false}
 const bolR=y=>{const P=[[.018,0],[.022,.060],[.044,.104],[.078,.136],[.098,.146]];if(y<=P[0][0])return .02;let i=0;while(i<3&&y>P[i+1][0])i++;return mix(P[i][1],P[i+1][1],clamp((y-P[i][0])/(P[i+1][0]-P[i][0])))}
 const long=(P,v)=>{let i=0;while(i<P.length-2&&v>P[i+1][0])i++;return mix(P[i][1],P[i+1][1],clamp((v-P[i][0])/(P[i+1][0]-P[i][0])))}
 const C13=F13.contenants={ecuelle:{e:KE,faire:M=>F13.ecuelle(M),R:bolR,y0:.024,y1:.076,l:.152,h:.058},tasse:{e:1.34,faire:M=>{M.brillant=true;M.at(0,.092,0,.6,()=>mets.F.tasse(M),{s:1.14});M.brillant=false},R:y=>1.14*1.004*long([[-.046,0],[-.030,.066],[.030,.084],[.068,.088]],(y-.092)/1.14),y0:.053,y1:.150,l:.112,h:.085},chope:{e:1.30,faire:M=>{M.brillant=true;M.at(0,.12,0,.6,()=>mets.F.chope(M),{s:1.14});M.brillant=false},R:y=>1.14*1.004*long([[-.080,0],[-.074,.072],[.09,.0725]],(y-.12)/1.14),y0:.030,y1:.190,l:.098,h:.115}}
 F13.plateau=M=>{for(const s of [-1,1])M.box(0,.004,s*.10,.34,.010,.016,0x4a4652,g9.metal);for(let i=-3;i<=3;i++)M.box(i*.052,.006,0,.012,.008,.26,0x4a4652,g9.metal)}
 const liquide=F13.liquide=(R9,A,B)=>{const nu=40,nv=12,P=[],I=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const h=i/nu*tau,q=j/nv;P.push(q*sin(h),0,q*cos(h))}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const p=j*(nu+1)+i,q=p+nu+1;I.push(p,q,p+1,p+1,q,q+1)}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setIndex(I);G.boundingSphere=new T.Sphere(V(),1.2)
  const u={uTime:airs.uTime,uA:{value:new T.Color(A)},uB:{value:new T.Color(B)},uM:{value:0},uTour:{value:0},uFort:{value:0},uR:{value:R9},uSel:{value:new T.Vector4(0,0,0,0)},uJour:{value:1}},m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:u,
   vertexShader:`varying vec2 q;varying vec3 vW;uniform float uFort,uTour,uTime,uR;float haut(vec2 p){float r=length(p),h=atan(p.x,p.y+1e-5);return -.062*uFort*(1.-r*r)+.0042*(1.+uFort)*sin(h*3.+uTour*2.+uTime*2.6)*r*r+.0026*sin(h*5.-uTime*3.4)*r;}
    void main(){q=position.xz;vec4 w=modelMatrix*vec4(position.x*uR,haut(q),position.z*uR,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
   fragmentShader:`varying vec2 q;varying vec3 vW;uniform float uFort,uTour,uTime,uR,uM,uJour;uniform vec3 uA,uB;uniform vec4 uSel;
    float a9(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float b9(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(a9(i),a9(i+vec2(1.,0.)),f.x),mix(a9(i+vec2(0.,1.)),a9(i+vec2(1.,1.)),f.x),f.y);}
    mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
    float haut(vec2 p){float r=length(p),h=atan(p.x,p.y+1e-5);vec2 z=rot(uTour*(1.15-.45*r)+r*2.2*uFort)*p;return -.062*uFort*(1.-r*r)+.0042*(1.+uFort)*sin(h*3.+uTour*2.+uTime*2.6)*r*r+.0026*sin(h*5.-uTime*3.4)*r+.0016*b9(z*7.+uTime*.25)+.0009*b9(z*19.-uTime*.4);}
    void main(){float r=length(q),e=.012;vec2 X=vec2(e,0.);vec3 n=normalize(vec3(-(haut(q+X)-haut(q-X))/(2.*e*uR),1.,-(haut(q+X.yx)-haut(q-X.yx))/(2.*e*uR))),v=normalize(cameraPosition-vW);
     vec2 z=rot(uTour*(1.15-.45*r)+r*(2.2+3.*uFort))*q;float s=b9(vec2(atan(z.x,z.y+1e-5)*1.6+r*5.,r*7.))*.6+b9(z*11.)*.4,m=clamp(uM+(s-.5)*.34*uM*(1.-uM)*4.,0.,1.);vec3 c=mix(uA,uB,m);c*=.86+.30*s;
     // Les yeux du bouillon : de petites perles dorées qui suivent le courant.
     vec2 g=z*8.5,k=floor(g),f=fract(g)-.5;float t=a9(k+3.),R=.16+.26*t,o=length(f-(vec2(a9(k+7.),a9(k+11.))-.5)*.34);float oeil=step(.52,t)*smoothstep(R,R-.05,o),bord=step(.52,t)*smoothstep(.055,.0,abs(o-R));c=mix(c,c*1.16+vec3(.05,.028,.0),oeil*.55*uM);c+=vec3(.26,.18,.07)*bord*.34*uM;
     float ec=smoothstep(.90,1.,r+.05*b9(vec2(atan(q.x,q.y+1e-5)*9.,uTime*.3)));c=mix(c,c*.62,smoothstep(.72,1.,r)*.55);c=mix(c,mix(c,vec3(1.,.94,.82),.42),ec*.5);
     // Ce que l'on sème reste à la surface, puis tourne avec elle.
     vec2 y=z*26.,i=floor(y),d=fract(y)-.5;float w=a9(i+17.);if(uSel.w>0.&&w<uSel.w*.42){float l=length(d-(vec2(a9(i+1.),a9(i+5.))-.5)*.5);c=mix(c,uSel.rgb,smoothstep(.30,.20,l));}
     vec3 L=normalize(vec3(.35,.82,-.42)),h=normalize(L+v);float sp=pow(max(dot(n,h),0.),90.)*.75+pow(max(dot(n,h),0.),14.)*.13,fr=pow(1.-max(dot(n,v),0.),4.);c=c*(.62+.46*max(dot(n,L),0.))*uJour+vec3(1.,.92,.78)*sp*uJour+vec3(.95,.72,.45)*fr*.22*uJour;gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
    }`}),o=new T.Mesh(G,m);o.userData.scenery=true;o.u=u;return o}
 const X9=V(),Y9=V(),Z9=V(),m8=new T.Matrix4(),m9=new T.Matrix4(),q8=new T.Quaternion(),q9=new T.Quaternion(),MA=typeof mains27==='object'?mains27:null
 let scene=null;if(typeof tenir==='function'&&!R.software){const t0=tenir;tenir=(p,d)=>{t0(p,d);if(p===a&&scene)scene.poings(p,d)}}
 if(typeof figure==='object'&&figure.cible){const avant=figure.cible;figure.cible=p=>p===a&&scene&&!repas9.k&&scene.regard()||avant(p)}
 listeners.unshift(name=>{if(name!=='view'||!scene?.f||sheet)return;if(abs(camera.fov-scene.f)>.01){camera.fov=scene.f;camera.updateProjectionMatrix()}camera.updateMatrixWorld()})
 if(typeof mines==='object')Object.assign(mines.humeurs,{applique:{sh:.10,sf:.46,pb:.34,co:.05,bi:.75,la:-.16,av:.30,jo:.18},bee27:{sh:.55,pg:.18,pd:.18,pb:.12,m:.046,lh:.0135,lb:.004,la:-.34,av:.30,jo:.10},avale27:{sh:.40,pg:.62,pd:.62,pb:.40,la:-.36,av:.42,co:.10,jo:.50,m:.007,lh:.0045,lb:.0035},goute:{sh:.55,sf:-.1,sa:.55,pb:.2,la:-.22,av:.55,co:.15,m:.004},souffle13:{sh:.35,sf:-.2,av:1.05,m:.007,la:-.55,jo:.3},regal:{sh:.35,pg:.95,pd:.95,pb:.5,co:1,jo:1,la:.18},grimace:{sf:.5,sh:.2,sa:.6,pg:.5,pd:.9,pb:.7,la:.2,lh:.010,lb:.010,co:-.5,jo:.5}})
 const plans={entree:{c:[-.02,1.02,-.30],l:.98,h:.74,az:.16,el:.27,D:2.7},coupe:{c:[.46,1.07,-.38],l:.44,h:.60,az:-.24,el:.44,D:2.05},petrit:{c:[.42,1.12,-.36],l:.44,h:.66,az:-.08,el:.42,D:2.05},remue:{c:[-.60,1.300,-.34],l:.58,h:.850,az:.10,el:.37,D:2.5},sale:{c:[-.30,1.13,-.40],l:.52,h:.64,az:.08,el:.46,D:2.05},saute:{c:[-.44,1.18,-.36],l:.48,h:.80,az:.20,el:.27,D:2.3},dore:{c:[-.26,.66,-1.08],l:.70,h:.86,az:.76,el:.17,D:2.35},dresse:{c:[-.02,1.10,-.42],l:.42,h:.64,az:.05,el:.50,D:2.05},offre:{c:[0,1.22,-.26],l:.52,h:.64,az:.12,el:.16,D:2.15},carte:{c:[-.40,1.20,-.26],l:.60,h:.68,az:.12,el:.16,D:2.15}}
 F13.plans=plans
 const stations={coupe:[.34,.34],petrit:[.55,.12],remue:[-.66,.13],sale:[-.66,.13],saute:[-.60,.13],dore:[.12,-1.30],dresse:[-.10,.13],offre:[0,.12],entree:[.0,.12]}
 F13.scene=()=>scene
 F13.dresser=(J,{x:ox,z:oz,ry=0,r=roomNow,hote=null,c=0xa8323a}={})=>{
  if(!layered||R.software)return null
  const tenue=a.nippes?{...a.nippes}:null,change=typeof nippes==='object'&&a.outfit==='armure';if(change)nippes.mettre(a,{});MA?.prendre(a)
  const g=group(town,ox,0,oz);g.rotation.y=ry;g.userData.scenery=true;const cy=cos(ry),sy=sin(ry),ville=(x,z)=>[ox+x*cy+z*sy,oz-x*sy+z*cy],v1=V(),v2=V(),v3=V(),bati=(P,fn,o)=>{const M=metier9();fn(M);return M.build(P,{cast:false,...o})}
  const s=scene={g,t:0,d:1/60,station:'entree',f:49,cam:null,saute13:true,main:[0,1].map(()=>({la:false,cle:'',u:1,T:.3,arc:0,P:V(),D:V(0,0,-1),vers:V(),libre:true,paume:false,geste:'souple',coude:null,plie:.75,O:V(),Q:new T.Quaternion(),O0:V(),Q0:new T.Quaternion(),y:V(0,.45,.9).normalize()})),corps:{},regarde:[0,H,Z],choc:0,fumets:[]},H9=hypot
  bati(g,M=>F13.meuble(M,{c}),{cast:true});s.planche=group(g,PL[0],H,PL[1]);s.planche.rotation.y=.24;bati(s.planche,F13.planche,{cast:true})
  s.feu=group(g,AR.cx,AR.bas+.006,AR.z+.350);bati(s.feu,M=>F13.braises(M,44,.205,.50));flammes9(s.feu,0,.010,.02,.40,.8)
  s.marmite=group(g,PO[0],H,PO[1]);s.marmite.scale.setScalar(KM);bati(s.marmite,F13.marmite,{cast:true});s.soupe=liquide(R0-.012,mel(J.o.teinte,0xf3e6c4,.70),J.o.teinte);s.soupe.position.y=N0;s.marmite.add(s.soupe)
  s.flotte=null;s.cuil=group(g);bati(s.cuil,F13.cuillere,{cast:true});s.cuil.scale.setScalar(KO);s.cuil.position.set(PO[0]+.060,NP-.085,PO[1]+.050);s.cuil.quaternion.setFromUnitVectors(V(0,1,0),V(.46,.62,.12).normalize());s.cuilRange=[s.cuil.position.clone(),s.cuil.quaternion.clone()]
  s.lame=group(g);bati(s.lame,F13.couteau,{cast:true});s.lame.scale.setScalar(1.5);s.lame.position.set(PL[0]+.24,HB+.024,PL[1]+.03);s.lame.rotation.set(0,.30,PI/2);s.lameRange=[s.lame.position.clone(),s.lame.quaternion.clone()]
  const rangs={sel:-.185,poivre:-.045,miel:.105,herbes:.96,creme:.80};s.pots={};for(const k in J13){const z9=k==='herbes'||k==='creme'?Z+.262:Z+.236,q=group(g,rangs[k],H,z9);q.scale.setScalar(KO);bati(q,J13[k],{cast:true});s.pots[k]={g:q,x:rangs[k],z:z9,saut:0}}
  s.fumer=vapeur(g,PO[0],NP+.012,PO[1],RP*.80,.62,3);s.fumer2=vapeur(g,CE[0],H+.10,CE[1],.13,.46,8)
  const [lx,lz]=ville(.35,-2.35),[bx,bz]=ville(AR.cx,AR.z-.14);s.lampes=r.lights;r.lights=[...(r.lights||[]).filter(l=>r.k==='logis'&&H9(r.x+l[0]-ox,r.z+l[2]-oz)>1.7),  [lx-r.x,2.20,lz-r.z,r.k==='logis'?5.2:9.8],[bx-r.x,.42,bz-r.z,.70,true]]
  const tient=(i,x,y,z,D=null,{paume=false,doigts=null,geste=paume?'panse':'manche',coude=null,cle=geste,T:T9=.34,arc=.05,plie=.75,biais=0,roule=1.4}={})=>{const q=s.main[i];if(q.cle!==cle){if(q.la){q.O0.copy(q.O);q.Q0.copy(q.Q);q.u=0;q.T=T9;q.arc=arc}q.cle=cle}q.la=true;q.P.set(x,y,z);if(D)q.D.set(...D).normalize();q.paume=paume;q.libre=!doigts;if(doigts)q.vers.set(...doigts);q.geste=geste;q.coude=coude;q.plie=plie;q.biais=biais;q.roule=roule}
  const flanc=(x,z,r,y,h,cle,o={})=>tient(0,x-(r+.004)*cos(h),y,z-(r+.004)*sin(h),[cos(h),.08,sin(h)],{paume:true,geste:'panse',doigts:[sin(h),-.16,-cos(h)],cle,coude:[-.80,-.60,.16],...o}),aPot=(arc=.13)=>flanc(PO[0],PO[1],RP,H+.108*KM,.42,'marmite',{T:.40,arc})
  const repos=(i,x=s.ici+(i?.36:-.36),y=H+.002,z=Z+.205)=>tient(i,x,y,z,[0,-1,0],{paume:true,doigts:[i?-.22:.22,0,-1],geste:'pose',arc:.07})
  const pend=i=>tient(i,s.ici+(i?.53:-.53),.70+.006*sin(s.t*1.7+i),.10,[i?-1:1,-.05,.10],{paume:true,geste:'souple',doigts:[i?-.10:.10,-1,-.16],cle:'pend',coude:[i?.90:-.90,-.10,.42],arc:.02})
  const B9=V(),BD=V(),BH=V(),BN=V(),ou27=q=>{const m=a.fig?.masque,h=a.fig?.vif||a.face||a.head;h.updateWorldMatrix(true,false);{const y=(m?.my??-.14)-.42*(m?.e?.m||0);h.localToWorld(B9.set(0,y,(m?.S?.z?.(0,y)??-.249)-.008))}g.worldToLocal(B9);m8.copy(g.matrixWorld).invert().multiply(h.matrixWorld);BD.set(1,0,0).transformDirection(m8);BH.set(0,1,0).transformDirection(m8);BN.set(0,0,-1).transformDirection(m8);return B9}
  s.rhabiller=()=>{if(change)nippes.mettre(a,tenue)}
  const plan27=(E,W)=>{let m=0;for(const u of [0,.3,.6]){const x=mix(E.x,W.x,u),y=mix(E.y,W.y,u),z=mix(E.z,W.z,u);if(x>-1.02&&x<1.17&&z>Z-.36&&z<Z+.35)m=max(m,H+.064-y)}return m}
  s.poings=(p,d)=>{const L=p.mains27;if(!L)return;p.body.updateWorldMatrix(true,false);g.updateWorldMatrix(true,false);m9.copy(p.body.matrixWorld).invert().multiply(g.matrixWorld);m8.copy(m9).invert();q9.setFromRotationMatrix(m9)
   for(let i=0;i<2;i++){const q=s.main[i],m=p.hands[i],f=m.f;if(!q.la||m.perdu)continue;const A9=X9.copy(m.shoulder.position).applyMatrix4(m8),k9=q.coude,po=Y9.set(k9?k9[0]:f*.90,k9?k9[1]:-.34,k9?k9[2]:.20).transformDirection(m8)
    MA.chercher(A9,po,f,q,m9,plan27)
    if(q.u<1){if(!q.u)q.T=max(q.T,v1.subVectors(q.O,q.O0).length()/2.5);q.u=min(1,q.u+d/q.T);const e=ease(q.u);q.O.lerpVectors(q.O0,v1.copy(q.O),e);q.O.y+=q.arc*sin(PI*e);q8.copy(q.Q);q.Q.copy(q.Q0).slerp(q8,e);if(q.u<1)MA.delier(A9,po,f,q,m9,plan27,min(1,4*q.u,3*(1-q.u)))}
    {let h=0;const O=v2.copy(q.O);for(const [x,y,z,r9] of MA.points){if(y<-.12&&L[i].m.ferme)continue;v1.set(x*f,y,z).applyQuaternion(q.Q).add(O);if(v1.x>-.98&&v1.x<1.13&&v1.z>Z-.35&&v1.z<Z+.33)h=max(h,H+r9*.62-v1.y)}q.haut=lisse(q.haut||0,h>.30?0:h,h>(q.haut||0)?40:12);if(q.haut>.001)q.O.y+=q.haut}
    MA.poser(p,i,v1.copy(q.O).applyMatrix4(m9),q8.copy(q9).multiply(q.Q),q.pole?Y9.copy(q.pole).transformDirection(m9).toArray():q.coude,d);MA.plier(L[i].m,q.u<.52?'ouvre':q.mele||q.geste,1-exp(-d*(q.u<.52?13:19)))}}
  const pose=(A,B)=>{const L=a.mains27;if(L?.[0].V)A.copy(L[0].V);if(L?.[1].V)B.copy(L[1].V)},monde=(x,y,z,o=g)=>o.localToWorld(v1.set(x,y,z)),grain=(x,y,z,c,o={})=>{monde(x,y,z);repas9.miettes.nait({x:v1.x,y:v1.y,z:v1.z,vx:(rand()-.5)*.9,vy:.5+rand()*.6,vz:(rand()-.5)*.9,g:7.5,sol:H+.004,t:.0065+.004*rand(),plat:1,tourne:9,vie:.7,ton:c,...o})},bouffee=(x,y,z,n,o={})=>{for(let i=0;i<n;i++){monde(x+(rand()-.5)*.20,y,z+(rand()-.5)*.16);repas9.volutes.nait({x:v1.x,y:v1.y,z:v1.z,vx:(rand()-.5)*.16,vy:.30+.25*rand(),vz:(rand()-.5)*.16,t:.030,croit:1.2,vie:1,...o})}},jeter=q=>{if(!q)return;q.removeFromParent();q.traverse(m=>m.geometry?.dispose())}
  const rai=new T.Raycaster(),ecran=new T.Vector2();s.sol=(X,Y,h=HB)=>{ecran.set(X/innerWidth*2-1,1-Y/innerHeight*2);camera.updateMatrixWorld();rai.setFromCamera(ecran,camera);const o=rai.ray.origin,w=rai.ray.direction;if(w.y>-.02)return null;const k=(h-o.y)/w.y;v1.copy(o).addScaledVector(w,k);g.worldToLocal(v1);return [v1.x,v1.z]}
  s.ecran=(x,y,z)=>{monde(x,y,z).project(camera);return [(v1.x+1)/2*innerWidth,(1-v1.y)/2*innerHeight]}
  s.aller=k=>{s.station=k;s.t0=s.t;for(const n in s.pots){const q=s.pots[n],p=q.g.position;q.but=null;if(k!=='sale'&&hypot(p.x-q.x,p.z-q.z)>.01){q.but=[q.x,q.z];q.t0=.12;q.de=[p.x,p.z];q.ya=q.yb??H;q.yb=H;q.va=0}}}
  const range=(o,R9)=>{o.visible=true;o.position.copy(R9[0]);o.quaternion.copy(R9[1])},outils=()=>{if(!s.prend?.lame)range(s.lame,s.lameRange);if(!s.prend?.cuil){range(s.cuil,s.cuilRange);s.cuil.visible=s.marmite.visible}}
  const BI=.40,biais27=(x,z)=>[cos(BI)*x-sin(BI)*z,sin(BI)*x+cos(BI)*z],droit27=(x,z)=>[PL[0]+cos(BI)*x+sin(BI)*z,PL[1]-sin(BI)*x+cos(BI)*z]
  s.legume=c=>{s.aller('coupe');s.prend={lame:1};outils();jeter(s.lit);const q=L13[c.k],bas=ventre(q);s.c=c;s.lg=q;s.bas=bas;s.lit=group(g,PL[0],HB+bas,PL[1]);s.lit.rotation.y=BI;s.tr=[];for(let i=0;i<c.B.length-1;i++)couperEn(c.B[i],c.B[i+1])
   s.marques=group(s.lit);c.guides.forEach((o,i)=>{const n=26,P=[];for(let k=0;k<=n;k++){const h=mix(-1.95,1.95,k/n),R9=rayon(q,o.u,h)+.0022;P.push([0,R9*cos(h),R9*sin(h)])}const m=group(s.marques,(.5-o.u)*q.L,axeDe(q,o.u,bas),0);bati(m,M=>M.strand(P,()=>.0021,0xfffdf2,g9.lueur,4,{glow:-.72}));o.m=m})
   s.lit.position.y+=.26;s.chute=.26;s.lit.scale.setScalar(.8)}
  const couperEn=(u0,u1)=>{const q=s.lg,x0=(.5-(u0+u1)/2)*q.L,o=group(s.lit,x0,-s.bas,0),m=bati(o,M=>morceau(M,q,u0,u1,x0),{cast:true});m.position.y=s.bas;let r9=0;for(let i=0;i<=8;i++){const u=mix(u0,u1,i/8);r9=max(r9,rayon(q,u,PI)-axeDe(q,u,s.bas))}const e={g:o,u0,u1,x0,x:0,bx:0,a:0,ba:0,s:0,y:0,by:Math.min(0,r9-s.bas)};s.tr.push(e);s.tr.sort((i,j)=>i.u0-j.u0);return e}
  s.surLegume=(X,Y)=>{if(!s.lit)return null;const p=s.sol(X,Y,HB+s.bas*1.1);if(!p||abs(p[1]-PL[1])>.42)return null;const [x]=biais27(p[0]-PL[0],p[1]-PL[1]);return .5-x/s.lg.L}
  s.tranche=(u,e)=>{const i=s.tr.findIndex(o=>u>o.u0+.012&&u<o.u1-.012);if(i<0)return;const o=s.tr[i],ax=o.x,aa=o.a;s.tr.splice(i,1);jeter(o.g);const p=couperEn(o.u0,u),q=couperEn(u,o.u1);p.x=q.x=ax;p.a=q.a=aa;p.y=q.y=o.y;p.s=q.s=1;ranger();s.choc=1;for(let k=0;k<5;k++)grain(PL[0]+(.5-u)*s.lg.L*cos(BI),HB+.05,PL[1]-(.5-u)*s.lg.L*sin(BI),'#'+tmpColor.setHex(k%2?s.lg.peau(u,k):s.lg.face(.7,k,u)).getHexString(),{sol:HB+.004})}
  const ranger=()=>{const n=s.tr.length,L=s.lg.L,lot=s.lg.lot;let cum=0;const libre=s.tr.map(o=>o.u1-o.u0<(lot?.13:.34));s.tr.forEach((o,i)=>{const fin=libre[i]&&s.tr.slice(0,i).every((_,k)=>libre[k]);o.bx=lot?(o.u0*lot%1<.02?.010:-.010)*(o.u1-o.u0<.19?1:0):-((n-1)/2-i)*-.0+((n-1)/2-i)*.007+(fin?.012*(n-i)/n:0);o.ba=lot?(o.u1-o.u0<.19?(o.u0*lot%1<.02?-.45:.45):0):fin?-(.36+.10*bruit(i,n)):0;cum+=o.bx})}
  s.verse=vers=>{s.vol={t:0,vers,L:s.tr.map((o,i)=>{o.g.getWorldPosition(v1);g.worldToLocal(v1);const p=v1.clone();o.g.updateMatrix();const m=o.g;g.attach(m);const h=i*2.4,R9=(vers==='marmite'?.17:.105)*sqrt((i+.5)/s.tr.length);return {m,p,t0:i*.045,d:[(vers==='marmite'?PO[0]:CE[0]+.02)+R9*sin(h),vers==='marmite'?NP:H+.080+.016*(i%3),(vers==='marmite'?PO[1]:CE[1]+.02)+R9*cos(h)],q:m.quaternion.clone(),h}})};s.tr=[];s.marques?.removeFromParent();if(vers==='jatte')s.poserJatte()}
  s.poserJatte=()=>{if(s.jat)return;s.jat=group(g,CE[0]+.02,H,CE[1]+.02);bati(s.jat,F13.jatte,{cast:true});s.jat.scale.setScalar(.01);s.jat.but=KE}
  const flotter=()=>{if(s.flotte)return;const L=J.o.brins,P=[],M=metier9(),r=dice(31);let n=0;s.fl=[];for(let i=0;i<19;i++){const de=M.n,c=L[i%L.length],z=r(.017,.026);if(i%3===2)M.box(0,0,0,z*1.35,z*.85,z*1.25,c,g9.email,{soft:.5});else if(i%3)for(const [p,k] of [[1,c],[.45,mel(c,0xffe9a8,.6)]])M.lathe(0,p<1?.0062:0,0,p<1?[[z*p,0],[0,.0008]]:[[z*.9,-.0055],[z*1.06,0],[z*.9,.0058],[0,.006]],k,g9.email,12);else M.nappe((u,v)=>[(u-.5)*z*2.6,.003+.005*sin(u*7),(v-.5)*z*.62],7,2,mel(c,0xf4f8d8,.4),g9.email,{double:true});const h=i*2.4;s.fl.push({de,a:M.n,r:.028+.158*sqrt((i+.6)/19),h,s:r(tau),k:r(.6,1.2),b:r(tau)})}s.flotte=M.build(s.marmite,{cast:false});s.flotte.frustumCulled=false;const G=s.flotte.geometry;s.P0=G.attributes.position.array.slice();s.N0=G.attributes.normal.array.slice();s.flotte.visible=false}
  const plouf=(n,v=1.4,c=null,X=PO[0],Zz=PO[1],h0=NP)=>{const c9=c||'#'+tmpColor.copy(s.soupe.u.uA.value).lerp(s.soupe.u.uB.value,s.soupe.u.uM.value).getHexString();for(let i=0;i<n;i++){const h=rand()*tau;grain(X+.14*sin(h),h0+.02,Zz+.14*cos(h),c9,{vx:sin(h)*.5*v*rand(),vy:v*(.6+.7*rand()),vz:cos(h)*.5*v*rand(),g:8.5,sol:h0-.01,t:.010,tourne:4,vie:.8})}}
  s.remuer=()=>{s.aller('remue');s.prend={cuil:1};outils();jeter(s.lit);s.lit=null;flotter();s.flotte.visible=true}
  s.dansMarmite=(X,Y)=>{const p=s.sol(X,Y,NP);return p&&[(p[0]-PO[0])/KM,(p[1]-PO[1])/KM]}
  s.eclabousse=()=>{plouf(10,1.9);s.choc=.6};s.note=k=>{s.soupe.u.uM.but=k;if(rand()<.6)plouf(2,.8)}
  s.goutter=(L,dans)=>{s.aller('sale');s.prend={cuil:1};outils();s.dans=dans;if(dans==='marmite'){flotter();s.flotte.visible=true}else if(dans==='jatte')s.poserJatte();else if(dans==='plat'){poserPlat(CE[0]+.01,H,CE[1]+.02,.95);s.cuire(0)}const D9=s.ou={...lieux27[dans]};D9.moi=D9.gout
   s.depuis=dans==='marmite'?[s.cuil.position.clone(),s.cuil.quaternion.clone()]:null;if(!s.depuis){const [X,Zz,h]=cible(),q=new T.Quaternion().setFromUnitVectors(V(0,1,0),V(.46,1,.10).normalize());s.depuis=[V(X+.03,h-.02,Zz+.02),q]}
   s.sel={L,t:0,k:null,n:0};L.forEach((k,i)=>{const q=s.pots[k];q.but=[D9.x0+.145*i,D9.z];q.t0=.25+i*.13;q.de=[q.g.position.x,q.g.position.z];q.ya=q.yb??H;q.yb=D9.y;q.va=0})
   if(!s.gorgee){s.gorgee=bati(s.cuil,M=>M.ball(.0050,0,0,.0078,.0400,.0275,J.o.teinte,g9.email,18));s.gorgee.visible=false}}
  const lieux27={marmite:{gout:-.66,prend:-.44,seme:-.74,cam:-.46,main:1,x0:-.195,z:Z-.05,y:H,calme:'pot'},poele:{gout:-.50,prend:-.22,seme:-.72,cam:-.34,main:1,x0:-.04,z:Z+.01,y:H,calme:'pend'},pate:{gout:.50,prend:.34,seme:.68,cam:.32,main:0,x0:-.21,z:Z+.02,y:H,calme:'pend'},jatte:{gout:.02,prend:.24,seme:-.16,cam:.16,main:1,x0:.36,z:Z-.02,y:HB,calme:'jatte'},plat:{gout:.02,prend:.24,seme:-.16,cam:.16,main:1,x0:.36,z:Z-.02,y:HB,calme:'pend'}}
  s.surPot=(X,Y)=>{let best=null,e=1;for(const k of s.sel?.L||[]){const q=s.pots[k].g.position,p=s.ecran(q.x,q.y+.05,q.z),o=s.ecran(q.x+.07,q.y+.05,q.z),l=H9(p[0]-X,p[1]-Y)/max(34,H9(o[0]-p[0],o[1]-p[1])*1.25);if(l<e){e=l;best=k}}return best}
  const saveurs={sel:0xffffff,poivre:0x2a2220,miel:0xf2a82a,herbes:0x4f8a3a,creme:0xfff6e2};s.choisir=k=>{s.sel.k=k;s.sel.tk=s.t;for(const o of s.sel.L)if(o!==k){const q=s.pots[o];q.va=0;q.t0=s.t-s.t0+.10;q.de=[q.g.position.x,q.g.position.z];q.but=[q.x,q.z];q.ya=q.yb??H;q.yb=H}s.pots[k].saut=1}
  s.semer=(n,x,v)=>{const q=s.sel;q.n=n;q.x=x;q.v=v;const c=saveurs[q.k];if(v>.05){const gros=q.k==='miel'||q.k==='creme';for(let i=0;i<(gros?1:3);i++)if(rand()<.75){const [X,Zz,h]=cible();grain(X+x*.06+(rand()-.5)*.05,h+.20,Zz+(rand()-.5)*.05,c,{vx:(rand()-.5)*.14,vy:-.1,vz:(rand()-.5)*.14,g:5,sol:h+.002,t:gros?.011:.0056,tourne:3,vie:.6})}}const u=(s.dans==='marmite'?s.soupe:s.jus13)?.u;if(u){tmpColor.setHex(c);u.uSel.value.set(tmpColor.r,tmpColor.g,tmpColor.b,n*.8)}}
  const cible=()=>({marmite:[PO[0],PO[1],NP],poele:[PO[0]+.02,PO[1],H+.105],pate:[PL[0],PL[1],HB+.095],jatte:[CE[0]+.02,CE[1]+.02,H+.075],plat:[CE[0]+.02,CE[1]+.02,H+.085]})[s.dans]||[PO[0],PO[1],NP]
  s.reaction=(k,bon)=>{s.sel.fin=s.t;s.sel.bon=bon;s.depuis=s.ou.calme==='pot'?[s.cuilRange[0].clone(),s.cuilRange[1].clone()]:s.depuis;if(!bon&&k==='poivre'){s.eternue=s.t;bouffee(-.30,1.45,-.34,5,{t:.02})}}
  s.petrir=p=>{s.aller('petrit');s.prend={};outils();jeter(s.lit);s.lit=null;s.pt=p;const M=metier9(),nu=34,nv=20;s.lame.visible=false;M.nappe((u,v)=>{const h=u*tau,k=v*PI/2*1.0;return [sin(h)*cos(k),sin(k),cos(h)*cos(k)]},nu,nv,p.ton,g9.mat,{tour:true,pole2:[0,1,0],sens:1,double:false});s.pate=group(g,PL[0],HB,PL[1]-.01);s.pate.scale.setScalar(KD);s.pate.m=M.build(s.pate,{cast:true});s.pate.m.frustumCulled=false;s.pate.nu=nu;s.pate.nv=nv;s.pate.P0=s.pate.m.geometry.attributes.position.array.slice();s.pate.K0=s.pate.m.geometry.attributes.color.array.slice();s.chute=.22;bati(s.pate,M=>{const r=dice(12);for(let i=0;i<70;i++){const h=i*2.4,q=.23*sqrt((i+.5)/70);M.box(q*sin(h)*1.05,.0008,q*cos(h)*.66,r(.004,.014),.0010,r(.004,.014),0xfffcf2,g9.mat,{ry:r(3),skip:'u'})}});modeler(true)}
  s.surPate=(X,Y)=>{const p=s.sol(X,Y,HB+.045*KD);return p&&[(p[0]-PL[0])/KD,(p[1]-PL[1]+.01)/KD]}
  const modeler=premier=>{const p=s.pt,o=s.pate,G=o.m.geometry,A=G.attributes.position,N=G.attributes.normal,P=A.array,P0=o.P0,w=o.nu+1,R9=.142*p.gros,Hh=.092*p.gros,e=p.e,ex=1+.20*e+.05*p.w,hy=1-.34*e-.07*p.w
   for(let i=0;i<P.length;i+=3){const x=P0[i],y=P0[i+1],z=P0[i+2];let X=x*R9*ex,Y=pow(y,.86)*Hh*hy,Zz=z*R9*ex*(1-.10*e);let b=0;for(const l of p.L){if(l.v<.02)continue;const d=hypot(x-sin(l.h+p.a)*l.r,z-cos(l.h+p.a)*l.r);b+=l.v*exp(-d*d/.050)}Y+=b*.021*(y>.02?1:0);X+=x*b*.010;Zz+=z*b*.010
    for(const c of [-1,1]){const dx=X-(p.x+c*.043),dz=Zz-p.z,q=(dx*dx+dz*dz*1.4)/.0042,k=e*exp(-q);Y=Y*(1-.62*k)+e*.016*exp(-3*(sqrt(q)-1.7)**2)*(y>.08?1:0)}X+=p.tx*y*y;Zz+=p.tz*y*y;P[i]=X;P[i+1]=max(0,Y);P[i+2]=Zz}
   for(let j=0;j<=o.nv;j++)for(let i=0;i<=o.nu;i++){const k=(j*w+i)*3,i0=(j*w+(i?i-1:o.nu-1))*3,i1=(j*w+(i<o.nu?i+1:1))*3,j0=(max(0,j-1)*w+i)*3,j1=(min(o.nv,j+1)*w+i)*3,ux=P[i1]-P[i0],uy=P[i1+1]-P[i0+1],uz=P[i1+2]-P[i0+2],vx=P[j1]-P[j0],vy=P[j1+1]-P[j0+1],vz=P[j1+2]-P[j0+2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=hypot(nx,ny,nz);if(l<1e-9||j===o.nv){nx=0;ny=1;nz=0}else{nx/=l;ny/=l;nz/=l}N.array[k]=nx;N.array[k+1]=ny;N.array[k+2]=nz}
   A.needsUpdate=N.needsUpdate=true}
  s.farine=(n=5)=>{for(let i=0;i<n;i++){monde(PL[0]+(rand()-.5)*.26,HB+.02,PL[1]+(rand()-.5)*.18);repas9.volutes.nait({x:v1.x,y:v1.y,z:v1.z,vx:(rand()-.5)*.5,vy:.16+.2*rand(),vz:(rand()-.5)*.5,t:.026,croit:1.4,vie:.75})}}
  s.paton=()=>{s.pate.part=s.t}
  s.poeler=genre=>{s.aller('saute');s.prend={};outils();jeter(s.lit);s.lit=null;s.marmite.visible=false;s.cuil.visible=false;if(s.fumer)s.fumer.visible=false;s.poe=group(g,PO[0],H+.05,PO[1]);s.poe.scale.setScalar(KS);s.poe.rotation.order='YXZ';bati(s.poe,F13.poele,{cast:true});s.feu2=group(g,PO[0],H-.002,PO[1]);bati(s.feu2,M=>{M.disc(0,.0045,0,RP+.008,0x1c1210,g9.mat,34);F13.braises(M,34,.235)});s.flam2=[];for(let i=0;i<9;i++){const h=i*tau/9+.2,q=.268+.008*sin(i*5);s.flam2.push(flammes9(s.feu2,q*sin(h),.002,q*cos(h),mix(.115,.175,.5+.5*cos(h))+.020*bruit(i,3),1.9+i*.77,0))}s.genre=genre
   if(genre==='galette'){s.saut=group(g);s.saut.scale.setScalar(KS);s.saut.m=galette(s.saut,J.o.teinte,J.k==='omelette'?.45:1);s.saut.cuit=[0,0];s.tourne=0}
   else{s.saut=group(g);s.vifs=[];const n=genre==='graines'?30:4;for(let i=0;i<n;i++){const o=group(s.saut),h=i*2.4+.4,q=(genre==='graines'?.112:.078)*sqrt((i+.5)/n);bati(o,M=>genre==='graines'?(M.ball(0,0,0,.0078,.0048,.0145,0x3a3028,g9.email,9),M.box(0,.0044,0,.0020,.0016,.020,0xf0e6cc,g9.mat)):M.at(0,0,0,0,()=>morceau(M,{...L13.miche,L:.022,r:()=>.050,sec:k=>1/max(abs(cos(k))**.7,abs(sin(k))**.7,.72)},0,1,0),{rz:PI/2}),{cast:genre!=='graines'});o.scale.setScalar(KS);s.vifs.push({g:o,x:q*sin(h)*KS,z:q*cos(h)*KS,h:rand()*6,k:.8+.45*rand(),w:(rand()-.5)*14,v:(rand()-.5)*10})}}}
  s.retombe=force=>{const p=s.poe.position;s.tourne=(s.tourne||0)+(force>.88?3:force>.28?1:0);bouffee(p.x,p.y+.03,p.z,5,{t:.026,vie:.8});s.choc=.7;for(let i=0;i<4;i++)grain(p.x+(rand()-.5)*.2,p.y+.03,p.z+(rand()-.5)*.2,0xffd98a,{vy:.7+rand()*.5,sol:H})}
  s.enfourner=()=>{s.aller('dore');s.prend={};outils();jeter(s.lit);s.lit=null;if(s.jat)s.jat.but=0;jeter(s.pate);s.pate=null;poserPlat(AR.cx,AR.bas+.010,AR.z-.16,.93);s.four={t:0,k:0};s.plat.tole=bati(s.plat,F13.plateau);s.saute13=true}
  const poserPlat=(x,y,z,k=1)=>{if(!s.plat){s.plat=group(g,x,y,z);const M=metier9();J.o.table(M);s.plat.m=M.build(s.plat,{cast:true});s.plat.K0=s.plat.m.geometry.attributes.color.array.slice();s.plat.m.position.y=.012}s.plat.visible=true;s.plat.position.set(x,y,z);s.plat.scale.setScalar(k*KP)}
  s.cuire=n=>{if(!s.plat)return;const G=s.plat.m.geometry.attributes.color,K=s.plat.K0,A=G.array,cru=clamp(1-n/.74),br=clamp((n-.80)/.34);for(let i=0;i<K.length;i+=3){const R9=K[i],V9=K[i+1],B9=K[i+2],chaud=clamp((R9-B9)*3.2);A[i]=mix(mix(R9,.90,cru*chaud*.72),R9*.20,br*chaud);A[i+1]=mix(mix(V9,.76,cru*chaud*.72),V9*.12,br*chaud);A[i+2]=mix(mix(B9,.52,cru*chaud*.72),B9*.10,br*chaud)}G.needsUpdate=true}
  s.defourner=()=>{s.four.sort=s.t;for(let i=0;i<8;i++)bouffee(AR.cx+(rand()-.5)*.3,AR.bas+.20,AR.z-.16,1,{vy:.5+.3*rand(),t:.045})}
  s.garnir=()=>{s.aller('dresse');s.prend={};outils();jeter(s.lit);s.lit=null;if(s.jat)s.jat.but=0;if(s.saut)s.saut.visible=false;jeter(s.pate);s.pate=null;const con=s.con=J.o.bol?C13.ecuelle:J.o.verse?C13[J.o.verse]:null;s.bol=!!con
   if(con){s.ecuelle=group(g,CE[0],H,CE[1]);s.ecuelle.scale.setScalar(con.e);bati(s.ecuelle,con.faire,{cast:true});s.jus=liquide(.05,J.o.teinte,J.o.teinte);s.jus.u.uM.value=1;s.ecuelle.add(s.jus);s.jus.visible=false;s.trait=bati(s.ecuelle,M=>{const y=con.y1,q=con.R(y);M.lathe(0,y,0,[[q-.0004,-.0014],[q-.0026,0],[q-.0004,.0014]],0xffcf5a,g9.lueur,40,{glow:-1.1})});s.louche=group(g);s.louche.scale.setScalar(KC);bati(s.louche,F13.louche,{cast:true});s.plein=liquide(.056,J.o.teinte,J.o.teinte);s.plein.u.uM.value=1;s.plein.position.y=-.006;s.louche.add(s.plein);s.filet=bati(g,M=>M.cyl(0,0,0,.015,.021,1,J.o.teinte,g9.email,10,{open:true}));s.filet.visible=false;s.niveau=0;s.pente=0}
   else{const p=v3.set(CE[0],1.05,CE[1]+.20).clone();
    poserPlat(p.x,p.y,p.z,1);if(s.plat.tole)s.plat.tole.visible=false;s.arrive={de:p,t:s.t};s.cuire(.74)}
   s.touches=group(g,CE[0],0,CE[1]);s.tl=[];if(s.four){s.saute13=true;s.four=null}}
  s.verser=(n,go)=>{s.niveau=n;s.va13=go}
  s.dessus=(x,z)=>{if(s.bol)return H+mix(s.con.y0,s.con.y1,min(1.06,s.niveau))*s.con.e+.002;rai.set(monde(CE[0]+x,H+.6,CE[1]+z).clone(),v2.set(0,-1,0));const o=rai.intersectObject(s.plat.m,false)[0];return o?g.worldToLocal(v1.copy(o.point)).y+.001:H+.02}
  s.surAssiette=(X,Y)=>{const p=s.sol(X,Y,H+(s.bol?s.con.y1*s.con.e:.075*KP));return p&&[p[0]-CE[0],p[1]-CE[1]]};s.bord=()=>s.bol?s.con.R(mix(s.con.y0,s.con.y1,min(1.06,s.niveau)))*s.con.e-.022:.128*KP
  s.enMain=k=>{jeter(s.brin);s.brin=k?group(g):null;if(!k)return;s.brin.k=k;s.brin.scale.setScalar(k==='fanion'?KT*.92:KT);bati(s.brin,k==='fanion'?F13.fanion:T13[k].faire,{cast:true});s.vise=[.02,-.02]}
  s.viser=(x,z)=>{s.vise=[x,z]}
  s.lacher=(x,z)=>{const o=s.brin;if(!o)return;s.brin=null;s.tl.push({g:o,x,z,t:0,y0:o.position.y,k:o.k,h:rand()*6,b:s.dessus(x,z)});o.k==='sucre'&&bouffee(CE[0]+x,H+.13,CE[1]+z,3,{vy:-.05,t:.018})}
  s.presenter=()=>{s.aller('offre');s.prend={};s.planche.visible=true;for(const o of [s.louche,s.filet,s.brin])if(o)o.visible=false;if(s.trait)s.trait.visible=false;s.fier=group(g,CE[0],H,CE[1]);for(const o of [s.ecuelle,s.plat])if(o&&o.visible)s.fier.attach(o);s.fier.attach(s.touches)}
  s.gouterFinal=()=>{s.mange=s.t}
  const pulse13=(u,a9,l)=>ease(clamp((u-a9)/l))*(1-ease(clamp((u-a9-l*1.6)/l))),lisse=(o,but,k)=>o+(but-o)*(1-exp(-k*s.d)),V3=(q,x,y,z)=>q.position.set(x,y,z),dresse=(o,x,y,z,X,Y,Zz)=>{o.position.set(x,y,z);v1.set(X-x,Y-y,Zz-z).normalize();o.quaternion.setFromUnitVectors(v2.set(0,1,0),v1)}
  s.regard=()=>{const q=s.regarde;if(!q)return null;const w=g.localToWorld(X9.set(...q));return [w.x,w.y,w.z]}
  s.pas=d=>{s.d=d;s.t+=d;g.updateWorldMatrix(true,false);const st=s.station,te=s.t-(s.t0||0),[px,pz]=st==='sale'&&s.ou?[s.ou.moi,.13]:st==='dore'&&s.four?.moi?s.four.moi:st==='petrit'&&s.pt?[stations.petrit[0]+clamp(s.pt.x*KD*.7,-.13,.13),.12]:st==='coupe'&&s.c?[stations.coupe[0]-.55*(s.c.u-.5),stations.coupe[1]]:stations[st]||stations.entree,[X,Zz]=ville(px,pz),w=toWorld(X,Zz),dx=w.x-a.x,dz=w.z-a.z,L=hypot(dx,dz),v=min(L,d*(1.1+L*3.4)),net=s.saute13;if(net){s.saute13=false;s.cam=null;a.x=w.x;a.z=w.z;for(const l of a.legs||[]){l.px=null;l.swing=null}a.cape?.reset?.();for(const q of s.main){q.la=false;q.cle=''}}else if(L>.002){a.x+=dx/L*v;a.z+=dz/L*v;v1.set(dx/L*v,0,dz/L*v).applyAxisAngle(HAUT,-(gateAngle+ry));for(const q of s.main)if(q.u<1){q.O0.x+=v1.x;q.O0.z+=v1.z}}a.prevX=a.x;a.prevZ=a.z;a.v=0;here=toTown(a.x,a.z);a.floor=ground(here.x,here.z)
   const biais={coupe:-.36,petrit:.04,remue:-.13,sale:-.10,dresse:0,dore:1.62,offre:-.06}[st]||0;a.h+=angleDiff(gateAngle+ry+biais,a.h)*(net?1:min(1,d*7));a.body.updateWorldMatrix(true,false);s.choc=max(0,s.choc-d*5);s.ici=px;let mine='sourire';s.regarde=null
   const corps={rx:-.12,ry:0,tx:-.10,ty:0,rz:0,py:0,px:0,pz:0,bas:0,tz:0};if(s.chute>0){s.chute=max(0,s.chute-d*1.5);const o=s.lit||s.pate;if(o){const k=s.chute/.26;o.position.y=HB+(s.lit?s.bas:0)+s.chute*s.chute*4;o.scale.setScalar(1-.2*k);if(!s.chute){s.choc=.5;foley(300,140,.05,.12);if(s.pate)s.farine(7)}}}
   for(const k in s.pots){const q=s.pots[k];if(q.but){const u=clamp((te-q.t0)/.42);if(u>0){q.g.position.set(mix(q.de[0],q.but[0],ease(u)),mix(q.ya??H,q.yb??H,ease(u))+.10*sin(PI*u),mix(q.de[1],q.but[1],ease(u)));q.g.rotation.z=.16*sin(u*PI*2);if(u>=1&&q.va<1){q.va=1;tone(330+90*rand(),260,.03,'triangle',.03);q.but=null;q.g.rotation.z=0}}}q.saut=max(0,q.saut-d*2.2);if(q.saut>0)q.g.position.y=(q.yb??H)+.05*sin(PI*(1-q.saut))}
   if(s.jat){const o=s.jat,k=lisse(o.scale.x,o.but||.001,9);o.scale.setScalar(max(.001,k));o.visible=k>.02}
   if(st==='coupe'&&s.c&&s.lit){const c=s.c,q=s.lg,lx=(.5-c.u)*q.L,k=c.p>0?(c.p<.20?-.35*ease(c.p/.20):c.p<.44?mix(-.35,1,pow((c.p-.20)/.24,1.45)):c.p<.62?1:1-ease((c.p-.62)/.38)):0,bas9=max(0,k),haut=dessusDe(q,clamp(c.u),s.bas)+.020,y=HB+mix(haut,.002,bas9)+(k<0?-k*.05:0)+.005*sin(s.t*7)*(k?0:1),lz=.030-.050*bas9+(k<0?-k*.03:0),[x,z9]=droit27(lx,lz);s.lame.visible=true;s.lame.position.set(x,y,z9);s.lame.rotation.set((.04+clamp((haut-.15)*1.6,0,.34))*(1-bas9),BI,0,'YXZ');s.lame.updateMatrix();if(!s.vol){(s.lameP??=new T.Vector3()).copy(s.lame.position);(s.lameQ??=new T.Quaternion()).copy(s.lame.quaternion)}v3.set(0,.044,.142).applyMatrix4(s.lame.matrix);v2.set(0,.02,-1).applyQuaternion(s.lame.quaternion);tient(1,v3.x,v3.y,v3.z,[v2.x,v2.y,v2.z],{cle:'lame',geste:'couteau',doigts:[-cos(BI),0,sin(BI)],biais:.56,roule:.70,coude:[.55,-.70,.35]})
    const libre=c.u<1.02?clamp(c.u+(q.lot?.24:.33),.30,.95):.95;s.recul=lisse(s.recul??libre,libre,9);const [gx,gz]=droit27((.5-s.recul)*q.L-.012,.020),gr=dessusDe(q,s.recul,s.bas);s.vol?repos(0):tient(0,gx,HB+gr+.004,gz,[.30,-1,-.12],{paume:true,geste:'griffe',doigts:[.86,-.34,-.42],cle:'legume',coude:[-.90,-.30,.18]})
    corps.rx=-.10-.03*bas9;corps.tx=-.18;corps.rz=.020;corps.ry=-.03;corps.ty=.10+.05*(x-PL[0])*2;corps.py=-.014*bas9;s.regarde=[x,HB+.02,PL[1]];mine='applique'
    for(const o of s.tr){o.x+=(o.bx-o.x)*min(1,d*11);o.a+=(o.ba-o.a)*min(1,d*9);o.s=max(0,o.s-d*4);o.y+=(o.by-o.y)*min(1,d*14);o.g.position.set(o.x0+o.x,-s.bas+o.y+.010*sin(PI*o.s),0);o.g.rotation.set(0,.5*o.a*.3,o.a)}
    for(const o of c.guides)if(o.m){const e=abs(o.u-c.u)*(c.guides.length+1);o.m.visible=!o.fait;o.m.scale.set(1,1+.10*clamp(1-e)+.02*sin(s.t*5),1+.10*clamp(1-e)+.02*sin(s.t*5))}}
   {const tenu=st==='coupe'&&s.c&&s.lit&&!s.vol,k=s.lameU=clamp((s.lameU??-1)+(tenu?d/.17:-d/.17),-1,1),u=ease(max(0,k));if(s.lameP&&s.lame.visible&&u<1&&(tenu||u>0)){s.lame.position.lerpVectors(s.lameRange[0],s.lameP,u);s.lame.position.y+=.05*sin(PI*u);s.lame.quaternion.copy(s.lameRange[1]).slerp(s.lameQ,u)}else if(!tenu&&s.vol)range(s.lame,s.lameRange)}
   if(s.vol){const o=s.vol;o.t+=d;let n=0;for(const e of o.L){const u=clamp((o.t-e.t0)/.52);if(u<=0){n++;continue}if(u>=1){if(!e.fini){e.fini=true;if(o.vers==='marmite'){e.m.visible=false;plouf(4,1.5);foley(520+200*rand(),300,.07,.08);flotter();s.flotte.visible=true}else{e.m.position.set(...e.d);foley(500,300,.03,.07)}}continue}n++;e.m.position.set(mix(e.p.x,e.d[0],u),mix(e.p.y,e.d[1],u)+(o.vers==='marmite'?.42:.24)*4*u*(1-u),mix(e.p.z,e.d[2],u));e.m.rotation.set(e.h+u*7,u*4,u*9);if(o.vers==='jatte')e.m.scale.setScalar(mix(1,.72,u))}
    if(!n&&!o.fini){o.fini=true;if(o.vers==='jatte'){s.jat.scale.setScalar(1);s.jat.updateWorldMatrix(true,false);for(const e of o.L)s.jat.attach(e.m)}else for(const e of o.L)jeter(e.m)}if(o.fini&&o.t>1.2)s.vol=null;else{
     const u=o.t<.16?1-ease(o.t/.16):ease(clamp((o.t-.22)/.35))*.62;for(const c of [0,1])tient(c,PL[0]+(c?.27:-.27),HB+.004+.16*u,PL[1]+.12,[0,-1,-.05],{paume:true,geste:o.t<.30?'appui':'ouvre',doigts:[c?-.28:.28,.10*u,-1],cle:'tape',T:.12,arc:.03});corps.py=-.02*(1-u);corps.rx=-.10;s.regarde=o.vers==='marmite'?[PO[0],NP+.2,PO[1]]:[CE[0],H+.2,CE[1]];mine='rire'}}
   {const R9=J.r,u=s.soupe.u,fort=st==='remue'&&R9?clamp(R9.w/6.4):0;u.uFort.value=lisse(u.uFort.value,fort,3);u.uTour.value=J.tour||0;u.uM.value=lisse(u.uM.value,u.uM.but??0,1.6);if(s.fumer){s.fumer.material.uniforms.uT.value.w=lisse(s.fumer.material.uniforms.uT.value.w,s.marmite.visible&&(st==='remue'||s.dans==='marmite'||J.pas.includes('remue')&&st!=='coupe')?1:.10,1.5)}
    if(s.flotte?.visible){const A=s.flotte.geometry.attributes,P=A.position.array,N=A.normal.array,f=u.uFort.value;for(const o of s.fl){const h=o.h+(J.tour||0)*(1.10-2.6*o.r)*o.k,q=o.r*(1+.05*sin(s.t*1.3+o.b)),ca=cos(o.s+(J.tour||0)*.9*o.k),sa=sin(o.s+(J.tour||0)*.9*o.k),bx=q*sin(h),bz=q*cos(h),rr=q/RP,y=NP-H-.062*f*(1-rr*rr)+.004*sin(s.t*2.4+o.b),pn=.28*sin(s.t*1.7+o.b);for(let i=o.de;i<o.a;i++){const k=i*3,x=s.P0[k],yy=s.P0[k+1],z=s.P0[k+2],Yy=yy+x*pn*.4,nx=s.N0[k],nz=s.N0[k+2];P[k]=bx+x*ca+z*sa;P[k+1]=y+Yy;P[k+2]=bz-x*sa+z*ca;N[k]=nx*ca+nz*sa;N[k+1]=s.N0[k+1];N[k+2]=-nx*sa+nz*ca}}A.position.needsUpdate=A.normal.needsUpdate=true}
    if(s.marmite.visible&&s.flotte?.visible&&rand()<d*5){const h=rand()*tau,q=rand()*.17;grain(PO[0]+q*sin(h),NP-.004,PO[1]+q*cos(h),'#'+tmpColor.copy(u.uA.value).lerp(u.uB.value,u.uM.value).getHexString(),{vx:0,vy:.34,vz:0,g:3.2,sol:NP-.012,t:.012,tourne:0,vie:.3});if(rand()<.4&&st!=='coupe')tone(300+240*rand(),520+300*rand(),.04,'sine',.012)}}
   const enPot=(h,q)=>[PO[0]+q*sin(h),NP-.050,PO[1]+q*cos(h)]
   if(st==='remue'){
    const R9=J.r||{w:0},h=J.tour||0,fort=clamp((R9.w||0)/6);s.elan=lisse(s.elan||0,fort,3.4);s.q9=lisse(s.q9??.084*KM,mix(.040,.090,clamp(((R9.q9??.118)-.055)/.105))*KM,10);const qx=s.q9*sin(h),qz=s.q9*cos(h),x=PO[0]+qx,y=NP-.062*KM,z=PO[1]+qz
    v3.set(.46-1.35*qx,1,.06-.95*qz).normalize();dresse(s.cuil,x,y,z,x+v3.x,y+v3.y,z+v3.z);const l=.390;tient(1,x+v3.x*l,y+v3.y*l,z+v3.z*l,[v3.x,v3.y,v3.z],{cle:'cuil',coude:[.92,-.36,.10],plie:.95})
    aPot()
    const k=.45+.55*s.elan,hume=te>2.2&&!(R9.trop>0)?pulse13((te*.17)%1,.10,.10):0;corps.rx=-.165+.05*hume;corps.tx=-.19+.24*hume;corps.rz=.050*k*sin(h-.5);corps.ry=.060*k*cos(h-.5);corps.px=.020*k*sin(h);corps.pz=-.012*k*cos(h);corps.py=-.012+.010*k*sin(h*2);corps.ty=.10*sin(h-.9)*k*(1-hume);corps.tz=.05*k*cos(h-.6)
    s.regarde=hume>.3?null:[x,NP,z];mine=R9.trop>0?'surpris':hume>.35?'regal':R9.n>6?'rire':'sourire'}
   if(st==='sale'&&s.sel){const q=s.sel,[X,Zz,h]=cible(),fini=q.fin?s.t-q.fin:-1,D9=s.ou,i9=D9.main,f=i9?1:-1,calme=j=>D9.calme==='pot'&&!j?aPot():D9.calme==='jatte'&&!j?flanc(CE[0]+.02,CE[1],.158*KE,H+.066*KE,.35,'cale'):pend(j);corps.rx=-.12;corps.tx=-.13;s.regarde=[X,h,Zz];s.main[0].mele=s.main[1].mele=null
    if(!q.k||fini>=0){
     const x=fini>=0?clamp((fini-.08)/2.35):clamp((te-.05)/2.55);D9.moi=D9.gout;ou27()
     if(x<1){const w=ease(clamp(x/.20))*(1-ease(clamp((x-.83)/.17))),k=ease(clamp((x-.415)/.100))*(1-ease(clamp((x-.705)/.105))),pq=new T.Quaternion(),P=V().copy(B9).addScaledVector(BN,mix(.135,-.098,k)).addScaledVector(BH,mix(-.045,.010,k)+.004*sin(s.t*9)*(1-k)).addScaledVector(BD,mix(.035,-.040,k)),U=V().addScaledVector(BD,mix(.90,.50,k)).addScaledVector(BH,mix(-.20,-.13,k)).addScaledVector(BN,mix(.38,.86,k)).normalize(),z9=V().copy(BD).addScaledVector(U,-BD.dot(U)).normalize().negate(),[P0,Q0]=x<.5?s.depuis:D9.calme==='pot'?s.cuilRange:[V(X+.10,H+.014,Z+.245),s.couche??=new T.Quaternion().setFromUnitVectors(V(0,1,0),V(1,0,.05).normalize())]
      pq.setFromRotationMatrix(m8.makeBasis(v1.crossVectors(U,z9),U,z9));s.cuil.visible=true;s.cuil.position.lerpVectors(P0,P,w);s.cuil.position.y+=.13*sin(PI*w);s.cuil.quaternion.copy(Q0).slerp(pq,w);s.gorgee.visible=x>.03&&x<.56&&k<.97
      v3.set(0,.350,0).applyQuaternion(s.cuil.quaternion).add(s.cuil.position);v2.set(0,1,0).applyQuaternion(s.cuil.quaternion);tient(1,v3.x,v3.y,v3.z,[v2.x,v2.y,v2.z],{cle:D9.calme==='pot'?'cuil':'gout',coude:[mix(.92,.62,w),mix(-.36,-.78,w),.14],plie:.95});if(w>.30){v3.copy(B9).addScaledVector(BN,.140).addScaledVector(BH,-.200).addScaledVector(BD,-.080);tient(0,v3.x,v3.y,v3.z,[.10,1,.16],{paume:true,geste:'coupe',doigts:[.62,.06,-.70],cle:'sous',coude:[-.86,-.62,.10],T:.40,arc:.08})}else calme(0)
      const souffle=x>.17&&x<.335;if(souffle&&rand()<d*11){v1.copy(B9).addScaledVector(BN,.05);g.localToWorld(v1);v2.copy(BN).transformDirection(g.matrixWorld);const e=.55+.35*rand();repas9.volutes.nait({x:v1.x,y:v1.y,z:v1.z,vx:v2.x*e,vy:v2.y*e+.05,vz:v2.z*e,t:.013,croit:1.6,vie:.42})}
      if(k>.6&&!s.lape){s.lape=true;foley(420,240,.05,.10)}if(k<.1)s.lape=false
      corps.tx=mix(-.13,-.015,w)-.06*k;corps.rx=mix(-.12,-.06,w);corps.ty=-.05*w*(1-k);mine=x<.15?'sourire':souffle?'souffle13':x<.512?'bee27':x<.86?'avale27':fini>=0?(q.bon?'regal':'grimace'):'goute';s.regarde=w>.4&&x<.47?[s.cuil.position.x,s.cuil.position.y,s.cuil.position.z]:w>.4?null:s.regarde}
     else{s.gorgee.visible=false;if(fini>=0){range(s.cuil,s.cuilRange);s.cuil.visible=s.marmite.visible;calme(0);pend(1);mine=q.bon?'regal':'grimace';s.regarde=null;corps.tx=.02+.03*sin(s.t*3)}
      else{const k=ease(clamp((te-2.6)/.3)),b=.010*sin(s.t*4);if(D9.calme==='pot')range(s.cuil,s.cuilRange);v3.copy(B9).addScaledVector(BD,.080).addScaledVector(BH,-.058+b).addScaledVector(BN,.012);tient(1,v3.x,v3.y,v3.z,[-.42,.62,.50],{paume:true,geste:'pense',doigts:[-.55,.62,.05],cle:'pense',coude:[.72,-.72,.05]});calme(0);corps.tz=.10*sin(s.t*1.1)*k;corps.ty=.12*sin(s.t*.8)*k;mine='applique'}}}
    else{const o9=s.pots[q.k].g.position,te2=s.t-q.tk,u=ease(clamp((te2-.44)/.42)),k=(q.x||0)*.060;D9.moi=te2<.42?D9.prend:D9.seme;s.gorgee.visible=false;if(D9.calme==='pot'){const f=1-exp(-d*15),R9=s.cuilRange;s.cuil.position.lerp(R9[0],f);s.cuil.quaternion.slerp(R9[1],f)}const gx=mix(o9.x,X+k,u),gy=mix(o9.y+.082*KO,h+.230,u)+.10*sin(PI*u),gz=mix(o9.z+.01,Zz+.05,u),fr=q.v>.05?.5+.5*sin(s.t*27):0;s.main[i9].mele=te2>.38?MA.meler('pince','frotte',fr):null;tient(i9,gx,gy,gz,[-.25*f,-1,-.10],{paume:true,geste:'pince',doigts:[-.46*f,-.66,-.48],cle:'pincee',coude:[.90*f,-.06,.24],T:.34,arc:.12});calme(1-i9);mine=q.v>.05?'applique':'sourire';corps.ty=.05*(q.x||0);corps.rz=.02*(q.x||0)}
    if(s.eternue!==undefined){const e=s.t-s.eternue-1.10;if(e>1.2&&e<1.75){const k=e<1.45?ease((e-1.2)/.25):1-ease((e-1.45)/.12);corps.tx+=.24*k-(e>1.45?.30*sin(PI*clamp((e-1.45)/.3)):0);mine=e<1.45?'surpris':'aie';if(e>1.45&&!s.at){s.at=1;foley(1900,500,.16,.22);tone(660,220,.12,'triangle',.09);bouffee(X,h+.10,Zz,6,{t:.024})}}}}else s.main[0].mele=s.main[1].mele=null
   if(st==='petrit'&&s.pate&&s.pt){const p=s.pt,m=s.pate;if(m.part!==undefined){const u=clamp((s.t-m.part)/.62);for(const c of [0,1])tient(c,PL[0]+(c?.225:-.225),HB+.10+.09*abs(sin(u*PI*2))*(c===(u<.5?1:0)?1:.12),PL[1]+.02,[c?-1:1,-.35,-.1],{paume:true,geste:'panse',doigts:[c?-.15:.15,-.35,-1],cle:'paton',T:.16,coude:[c?.97:-.97,-.15,.15]});mine='rire';m.scale.set(KD*(1+.04*sin(u*PI*4)),KD*(1-.07*abs(sin(u*PI*2))),KD*(1+.04*sin(u*PI*4)))}
    else{modeler();const e=max(0,p.e),y=HB+(.092*p.gros*(1-.62*e)+.010)*KD,bal=.030*sin(s.t*2.6)*(1-e);for(const c of [0,1])tient(c,PL[0]+p.x*KD+(c?.158:-.158),y+.085*(1-e)*(1-e)+(c?1:-1)*bal+.004*sin(s.t*4+c),PL[1]-.01+p.z*KD+.030-.045*e,[c?-.20:.20,-1,-.06],{paume:true,geste:'appui',doigts:[c?-.16:.16,mix(-.40,.05,e),-1],cle:'pate',coude:[c?.96:-.96,-.05,.28],T:.24});corps.rx=-.155-.115*e;corps.tx=-.055-.03*e;corps.py=-.040*e;corps.pz=-.035*e;corps.ty=.8*p.x;corps.rz=-.6*p.x;mine=e>.35?'dents':'applique'}s.regarde=[PL[0]+p.x*KD,HB+.05,PL[1]]}
   if(s.flam2&&s.flam2[0].visible!==(st==='saute'))for(const f of s.flam2)f.visible=st==='saute'
   if(st==='saute'&&s.poe){const u=J.s,e=u.vol?0:u.c,creuxP=.080*e,pousse=u.vol?.17*sin(PI*clamp(u.vol/.22)):0,T9=.52+.62*(u.force||0),k=u.vol?clamp(u.vol/T9):0,h=u.h||0,x=PO[0]-.01,y=H+.100-creuxP*.55+pousse+.003*sin(s.t*8),z=PO[1]-.005,cap9=1.30;s.poe.position.set(x,y,z);s.poe.rotation.set(-.17*e+.22*clamp(pousse*8),cap9,.02*sin(s.t*5));s.poe.updateMatrix();v3.set(0,.0575,.375).applyMatrix4(s.poe.matrix);v2.set(0,-.05,-1).applyQuaternion(s.poe.quaternion);tient(1,v3.x,v3.y,v3.z,[v2.x,v2.y,v2.z],{cle:'poele',geste:'couteau',coude:[.70,-.60,.30],biais:.50,roule:.9,doigts:[-.35,-.94,0]})
    u.vol?tient(0,s.ici-.40,H+.40+.10*sin(PI*k),Z+.16,[.75,.25,-.75],{paume:true,geste:'ouvre',doigts:[-.10,1,-.10],cle:'hop',coude:[-.92,-.62,.05],T:.16}):repos(0)
    corps.rx=-.11+.08*e;corps.tx=u.vol?.24*sin(PI*k):-.10;corps.bas=.10*e;corps.py=u.vol?.035*sin(PI*k):0;corps.ry=-.05*e;corps.rz=-.03*e;s.regarde=u.vol?[x,y+h,z]:[x,y,z];mine=u.vol?(k<.7?'surpris':'rire'):e>.05?'applique':'sourire'
    if(s.genre==='galette'){const m=s.saut,tours=u.force>.88?3:u.force>.28?1:0,flou=u.vol?.080*sin(k*PI*2.6)*(1-.3*k):-.020*e*sin(s.t*11),air=u.vol?min(1,k*7,(1-k)*7):0,bas9=s.tourne%2?0:1;m.position.set(x,y+.008+h,z)
     m.quaternion.copy(s.poe.quaternion).multiply(q5.setFromAxisAngle(HAUT,-cap9)).slerp(q5.identity(),air).multiply(q5.setFromAxisAngle(COTE,PI*(s.tourne%2)+(u.vol?tours?k*tours*PI:.5*sin(PI*k):0)));if(!u.vol){m.cuit[bas9]=min(1,m.cuit[bas9]+d*.46);m.cuit[1-bas9]=min(.5,m.cuit[1-bas9]+d*.03)}m.m?.plier(flou,k*11+s.t*(u.vol?0:1),u.vol?.018:.002,m.cuit)}
    else for(const o of s.vifs){const hh=h*o.k,air=u.vol>0;if(air&&!o.va){o.va=1;o.rx=0}if(!air)o.va=0;o.rx=air?(o.rx||0)+o.w*d:lisse(o.rx||0,Math.round((o.rx||0)/PI)*PI,14);const e9=air?1+.55*sin(PI*k)*(o.k-1):1;o.g.position.set(x+o.x*e9,y+.010+hh+(s.genre==='graines'?0:.016),z+o.z*e9);o.g.rotation.set(o.rx,o.h+(air?o.v*u.vol:0)*0,0)}
    if(rand()<d*9)bouffee(x,y+.03,z,1,{t:.020,vie:.7})}
   if(st==='dore'&&s.plat&&s.four){const f=J.f||{n:0},q=s.four,so=q.sort?ease(clamp((s.t-q.sort)/.40)):0,joie=q.sort?abs(sin((s.t-q.sort)*7)):0;s.cuit9=(s.cuit9||0)+d;if(s.cuit9>.09){s.cuit9=0;s.cuire(f.n)}const sorti=q.sort?s.t-q.sort:-1,tire=ease(clamp((sorti-.26)/.52));s.plat.position.set(AR.cx+.10*tire,AR.bas+.010+.003*sin(s.t*19)*clamp(f.n)*(1-so)+.05*sin(PI*clamp(tire))+.05*tire,AR.z+.105-.36*tire);s.plat.scale.setScalar(.93*KP)
    const P9=s.plat.position,b=biais,Fx=-sin(b),Fz=-cos(b),Rx=cos(b),Rz=-sin(b);v1.set(a.x,0,a.z);g.worldToLocal(v1);const bx=v1.x,bz=v1.z,hate=clamp((f.n-.45)/.3),monte=ease(clamp((sorti-.78)/.62));s.four.moi=sorti>=0?[-.02,-1.28]:null;s.four.haut=.27*monte
    if(sorti<0){const c4=(s.t-s.t0)%4.4,fr=ease(clamp((c4-2.7)/.35))*(1-ease(clamp((c4-3.95)/.35))),va=sin(s.t*(9+5*hate));for(const c of [0,1]){const e=c?1:-1,r=mix(.185,.040,fr),av=mix(.50,.47,fr)+(fr>.5?e*va*.030:.012*sin(s.t*2.1+c*1.4)),hx=bx+Fx*av+Rx*e*r,hz=bz+Fz*av+Rz*e*r,hy=.80+.018*sin(s.t*1.6+c*2)*(1-fr)+.05*hate*(1-fr);v2.set(AR.cx-hx,.10,AR.z-hz).normalize();tient(c,hx,hy,hz,[mix(v2.x,-e*Rx,fr),mix(.10,0,fr),mix(v2.z,-e*Rz,fr)],{paume:true,geste:fr>.5?'plat':'ouvre',doigts:[mix(Fx*.22,Fx*.86,fr),mix(1,.50,fr),mix(Fz*.22,Fz*.86,fr)],cle:'chauffe',coude:[Rx*e*.30-Fx*.12,-.95,Rz*e*.30-Fz*.12],T:.40})}}
    else{if(monte>0){v2.set(bx+Fx*.52,.985+.010*sin(s.t*3),bz+Fz*.52);P9.lerp(v2,monte)}for(const c of [0,1]){const e=c?1:-1,l=.150*KP*.93;tient(c,P9.x+Rx*e*l-Fx*.02,P9.y+.032*KP*.93,P9.z+Rz*e*l-Fz*.02,[-e*Rx,.38,-e*Rz],{paume:true,geste:'bord',doigts:[Fx-e*Rx*.22,-.10,Fz-e*Rz*.22],cle:'sortir',T:.24,arc:.02,coude:[Rx*e*.42-Fx*.20,-.88,Rz*e*.42-Fz*.20]})}}
    const k=.5+.5*sin(s.t*1.3);corps.bas=mix(.27+.012*k,.02,monte)+(sorti>=0?.05*tire*(1-monte):0);corps.rx=mix(-.11-.05*k-.06*hate,-.02,monte)-(sorti>=0?.24*ease(clamp(sorti/.2))*(1-monte):0);corps.tx=mix(.05-.05*k,-.10,monte);corps.ty=.34*(1-tire*.6)*(1-monte);corps.ry=.04*(1-so);corps.rz=.022*sin(s.t*1.3)*(1-so);corps.tz=.06*sin(s.t*1.1)*(1-monte);s.regarde=[P9.x,P9.y+.08,P9.z];mine=monte>.6?'regal':q.sort?'rire':f.n>.86?'surpris':f.n>.58?'goute':'sourire';if(rand()<d*(2+7*f.n))bouffee(AR.cx,AR.cy+AR.r*.8,AR.z-.03,1,{t:.024,vy:.42});if(sorti>.3&&rand()<d*16)bouffee(P9.x,P9.y+.10,P9.z,1,{t:.028,vy:.40})}
   if(st==='dresse'){corps.rx=-.165;corps.tx=-.055;s.planche.visible=true;s.regarde=[CE[0],H+.10,CE[1]];s.main[1].mele=null
    const e9=s.con?.e||1,cale=()=>flanc(CE[0],CE[1],s.bol?s.con.l*e9:.150*KP*.97,H+(s.bol?s.con.h*e9+.020:.030*KP),.35,'cale',s.bol?{}:{geste:'bord'})
    if(s.arrive){const u=ease(clamp((s.t-s.arrive.t)/.62));s.plat.position.lerpVectors(s.arrive.de,v3.set(CE[0],H+.0,CE[1]),u);s.plat.position.y+=.05*sin(PI*u);if(u<1){const P9=s.plat.position,k=ease(clamp((u-.42)/.40));for(const c of [0,1])tient(c,P9.x+(c?1:-1)*mix(.165,.150*KP*.97,k),P9.y+mix(.016,.034,k)*KP,P9.z+.075,[(c?-1:1)*mix(.30,1,k),mix(1,.34,k),-.12],{paume:true,geste:k<.5?'plat':'bord',doigts:[(c?-1:1)*mix(.42,.26,k),mix(0,-.12,k),-1],cle:'porte',T:.14,coude:[c?.90:-.90,-.46,.12]})}else if(!s.arrive.fini){s.arrive.fini=true;foley(300,160,.05,.12)}}
    if(s.bol){const n=s.niveau,Q9=s.con,y=mix(Q9.y0,Q9.y1,min(1.08,n)),R9=Q9.R(y)-.0015;s.jus.visible=n>.015;s.jus.position.y=y;s.jus.u.uR.value=R9;s.jus.u.uFort.value=lisse(s.jus.u.uFort.value,s.va13?.16:0,4);s.jus.u.uTour.value+=d*(s.va13?2.4:.25);s.trait.visible=n<1.02&&!s.brin&&!s.tl.length;const go=s.va13?1:0,fini=s.brin||s.tl.length||s.finDresse;s.pente=lisse(s.pente,go,9);if(!fini){const x=CE[0]+.120,Y=H+Q9.y1*e9+.092+.008*sin(s.t*3)+.030*(1-s.pente),z=CE[1]-.012;V3(s.louche,x,Y,z);s.louche.rotation.set(0,-.30,.92*s.pente);s.louche.updateMatrix();v3.set(0,.165,.114).applyMatrix4(s.louche.matrix);v2.set(0,1,.12).applyQuaternion(s.louche.quaternion);tient(1,v3.x,v3.y,v3.z,[v2.x,v2.y,v2.z],{cle:'louche',coude:[.80,-.55,.15],biais:.50,roule:1.3,doigts:[-.60,-.79,-.10]});cale();s.plein.visible=s.pente<.82||go;s.filet.visible=!!go;if(go){v3.set(-.064,.002,0).applyMatrix4(s.louche.matrix);const b=H+y*e9,h=max(.02,v3.y-b);s.filet.position.set(v3.x-.008,b+h/2,v3.z);s.filet.scale.set(1+.2*sin(s.t*31),h,1+.2*cos(s.t*27));if(rand()<d*16)grain(v3.x,b+.004,v3.z,J.o.teinte,{vy:.5,vx:(rand()-.5)*.5,vz:(rand()-.5)*.5,sol:b,t:.008,vie:.4})}corps.rz=-.03*s.pente;mine=go?'applique':'sourire'}else{s.louche.visible=false;s.filet.visible=false}}
    if(s.brin){const [vx,vz]=s.vise,b=s.dessus(vx,vz),o=s.brin,f=o.k==='fanion';o.position.set(lisse(o.position.x||CE[0]+vx,CE[0]+vx,12),lisse(o.position.y||b+.24,b+(f?.095:.090)+.006*sin(s.t*4),12),lisse(o.position.z||CE[1]+vz,CE[1]+vz,12));o.rotation.y=f?0:.5;const P9=o.position;f?tient(1,P9.x+.004,P9.y+.175,P9.z+.004,[-.62,-.62,-.30],{paume:true,geste:'pince',doigts:[-.60,-.30,-.74],cle:'fanion',coude:[.96,.05,.05],arc:.08}):tient(1,P9.x+.006,P9.y+.030,P9.z+.006,[-.25,-1,-.10],{paume:true,geste:'pince',doigts:[-.50,-.64,-.52],cle:'brin'+o.k,coude:[.96,.10,.05],arc:.10});cale();mine='applique';s.regarde=[P9.x,b,P9.z]}
    else if(s.tl.length&&!s.arrive?.fini===false){cale();tient(1,CE[0]+.33,H+.10,CE[1]+.10,[-.70,-.60,-.20],{paume:true,geste:'ouvre',doigts:[-.35,.0,-1],cle:'recul',coude:[.95,-.20,.10]})}else if(s.arrive?.fini&&!s.brin){cale();repos(1)}}
   for(const o of s.tl||[]){o.t+=d;if(o.g.parent===g){const u=clamp(o.t/.17),b=o.k==='fanion'?o.b-.030:o.b;o.g.position.set(CE[0]+o.x,mix(o.y0,b,u*u),CE[1]+o.z);if(u>=1){s.touches.attach(o.g);o.pose=o.t;foley(o.k==='fanion'?900:640,320,.03,.08);s.choc=.25}}else{const q=o.t-o.pose,k=.30*exp(-9*q)*cos(26*q);const e9=o.k==='fanion'?KT*.92:KT;o.g.scale.set(e9*(1+k*.6),e9*(1-k),e9*(1+k*.6))}}
   if(st==='offre'&&s.fier){
    const u=ease(clamp(te/.78)),av=pulse13((te*.16)%1,.52,.12),m9=s.con,e9=m9?.e||1,y=mix(H,1.015,u)+.010*sin(s.t*2.2)+.035*av,z=mix(CE[1],-.515,u)-.030*av,P9=s.fier.position;P9.set(mix(CE[0],0,u)+.010*sin(s.t*1.1),y,z);s.fier.rotation.set(-.20*u-.05*av,.05*sin(s.t*1.1),.025*sin(s.t*1.6)*u)
    const k=1-ease(clamp((u-.10)/.45)),l=mix(m9?m9.l*e9*.60:.160,m9?m9.l*e9:.150*KP*.97,k),h9=mix(m9?.026*e9+(m9===C13.ecuelle?.012:.0):.014*KP,m9?m9.h*e9:.034*KP,k);for(const c of [0,1])tient(c,P9.x+(c?l:-l),P9.y+h9,P9.z+(m9?.030:.055),[(c?-1:1)*mix(.34,1,k),mix(1,.22,k),-.12],{paume:true,geste:k>.5?(m9?'panse':'bord'):'plat',doigts:[(c?-1:1)*mix(.46,.24,k),.05-.15*k,-1],cle:'offre',T:.30,arc:.03,coude:[c?.88:-.88,-.60,.10]})
    corps.rx=.02-.04*av;corps.tx=-.03+.03*sin(s.t*2.2);corps.tz=.07*sin(s.t*1.1);corps.rz=.02*sin(s.t*1.6);mine=te%5.5<1.6?'regal':'rire';s.regarde=te%5.5<1.6?null:[0,1.55,-2.4];if(s.fumer2)s.fumer2.position.set(P9.x,y+.10,z)}
   if(s.fumer2)s.fumer2.material.uniforms.uT.value.w=lisse(s.fumer2.material.uniforms.uT.value.w,(st==='offre'||st==='dresse'&&(s.niveau>.5||!s.bol))&&J.o.chaud13!==0?.9:0,2)
   if(st==='entree'){repos(0);repos(1);mine='rire'}
   a.mine9=s.mine9||mine;const me=a.mise9??={};for(const k in corps)me[k]=mix(me[k]||0,corps[k],net?1:min(1,d*7));me.s=null;a.pose=pose
   {const A9=camera.aspect||1.4,p=plans[J.i<0||s.t<.55?'entree':J.carte&&A9>1.15?'carte':st]||plans.entree,debout=clamp((1-A9)/.45),tel=clamp((A9-1.75)/.35),l=p.l,h=p.h*(1+.10*debout)*(1+(p.D<2.1?.06*(1-debout)+.16*tel:.12*tel)),D=p.D*(1+.10*debout),cx=p===plans.sale&&s.ou?s.ou.cam:p.c[0],cyy=p.c[1]-.20*debout*max(1,l/A9/h)-.02+(p.D<2.1?.05+.05*tel:.04*tel)*(1-debout),cz=p.c[2],leve=st==='dore'&&s.four?.haut||0,but=[cx-D*sin(p.az)*cos(p.el),cyy+leve+D*sin(p.el),cz-D*cos(p.az)*cos(p.el),cx,cyy+leve,cz,2*Math.atan(max(h,l/A9)/D)*180/PI];const e=st==='dore'?[stations.dore[0],1.30,stations.dore[1]]:[st==='sale'&&s.ou?s.ou.moi:stations[st][0],1.643,.04],q=hypot(but[0]-e[0],but[1]-e[1],but[2]-e[2]);if(q<1.66){const k=1.66/q;for(let i=0;i<3;i++)but[i]=e[i]+(but[i]-e[i])*k}
    if(!s.cam)s.cam=[...but];else{const k=1-exp(-d*3.8);for(let i=0;i<7;i++)s.cam[i]+=(but[i]-s.cam[i])*k}s.f=clamp(s.cam[6],22,66)}
   repas9.miettes.vit(d);repas9.volutes.vit(d)}
  s.oeil=()=>{if(!s.cam||sheet)return false;const c9=s.cam,[X,Zz]=ville(c9[0],c9[2]),[U,W9]=ville(c9[3],c9[5]),e=toWorld(X,Zz),q=toWorld(U,W9),k=s.choc*.004;camera.position.set(e.x,c9[1]+k*sin(s.t*90),e.z);camera.lookAt(q.x,c9[4]+k*cos(s.t*80),q.z);return true}
  s.fin=()=>{if(scene===s)scene=null;a.pose=null;a.mise9=null;a.mine9=null;MA?.lacher(a);s.rhabiller?.();r.lights=s.lampes;town.remove(g);g.traverse(q=>{if(q.isMesh){q.geometry?.dispose();if(q.material?.isShaderMaterial)q.material.dispose()}});repas9.miettes.vide();repas9.volutes.vide();camera.fov=49;camera.updateProjectionMatrix()}
  return s}
 F13.la=()=>scene
}
//@@ fourneaux.js
'use strict'
const fourneaux12={etat:null,jeu:null}
{
 const K=fourneaux12,C=courrier12,P=typeof potager12==='object'?potager12:null,RC=recettes12,dom=typeof document.createElement==='function'&&!!document.body
 const entier=(v,a,b)=>Number.isFinite(+v)?clamp(floor(+v),a,b):a,neuf=()=>({v:1,m:{},n:{},p:{},r:{},h:{},l:0,a:0})
 K.lire=s=>{const o=neuf(),objet=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};s=objet(s);for(const [z,m] of [['m',3],['n',9999],['p',9],['r',1]])for(const [k,n] of Object.entries(objet(s[z])))if(RC[k]&&entier(n,0,m))o[z][k]=entier(n,0,m);for(const [id,j] of Object.entries(objet(s.h)))if(liens12[id])o.h[id]=entier(j,0,1e6);o.l=entier(s.l,0,1);o.a=entier(s.a,0,1);return o}
 K.etat=K.lire(keep.get('fourneaux',null));partie.volet('fourneaux',v=>{K.etat=K.lire(v)},()=>K.etat);const garder=()=>keep.set('fourneaux',K.etat)
 const premieres=['soupe','crepes','pain_perdu'],nom=id=>typeof personne==='function'&&personne(id)?.name||''
 K.premieres=premieres;K.cuites=()=>Object.keys(K.etat.m).length;K.connue=k=>premieres.includes(k)||!!K.etat.a||(k==='gateau_place'?K.cuites()>=12:coeurs12(RC[k].de)>=2)
 K.indice=k=>k==='gateau_place'?'Fais douze plats : la place viendra':'À deux c\u0153urs, '+nom(RC[k].de)+' te la confie'
 const annoncer=()=>{for(const k in RC)if(!premieres.includes(k)&&!K.etat.r[k]&&K.connue(k)){K.etat.r[k]=1;garder();later(()=>{if(!pastime&&!speech)say(k==='gateau_place'?'Toute la place te confie une recette : '+RC[k].nom.toLowerCase():nom(RC[k].de)+' te confie sa recette : '+RC[k].nom.toLowerCase(),3.6)},2600);return}}
 listeners.push((name,e)=>{if(name==='amitie'&&e.k>=2)annoncer()})
 const autour12={pomme:['une pomme','pommes','chez Colas'],tomme:['une part de tomme','parts de tomme','chez Thibaud'],sardine:['une sardine','sardines','chez Rozenn'],datte:['une poignée de dattes','poignées de dattes','chez Safiya'],miche:['une miche','miches','au Pain Doré'],coing:['un carré de coing','carrés de coing','à la Sauge d\u2019Argent']}
 const duJardin=i=>!!plantes12[i],avoir=i=>duJardin(i)?P?.combien(i)||0:bag[i]||0,dire=(i,n)=>duJardin(i)?n>1?n+' '+plantes12[i].des:plantes12[i].un:n>1?n+' '+autour12[i][1]:autour12[i][0],lieu=i=>duJardin(i)?'au potager':autour12[i][2]
 K.avoir=avoir;K.manque=k=>Object.entries(RC[k].ing).filter(([i,n])=>avoir(i)<n).map(([i,n])=>[i,n-avoir(i)])
 const payer=k=>{for(const [i,n] of Object.entries(RC[k].ing))if(duJardin(i))P?.prendre(i,n);else{bag[i]-=n;if(!(bag[i]>0))delete bag[i]}saveBag()}
 const liste=L=>L.length>1?L.slice(0,-1).join(', ')+' et '+L.at(-1):L[0]||''
 Object.assign(K,{dire,lieu,garder:()=>garder(),nomDe:nom,liste})
 const etoiles=n=>'\u2605\u2605\u2605'.slice(0,n)+'\u2606\u2606\u2606'.slice(0,3-n),photo=K.photo=k=>R.software||typeof HTMLCanvasElement!=='function'?make('i','swatch',RC[k].nom[0]):still('plat12',k)
 let J=null,S=null;const airs12=[[0,0,0,2,4,2,0,4,2,2,0],[0,2,4,0,0,2,4,0,4,5,7],[0,2,4,0,2,2,4,5,5,4,4],[0,0,0,2,2,2,4,5,7,0,7]],ton=k=>392*2**(k/12)
 const coupes12={carotte:6,chou:4,courge:5,pomme:4,tomme:4,miche:5,fraise:5,datte:5,coing:4},LG=fournil13.legumes
 const epices12={sel:['Du sel','Tout de suite, ça parle plus fort.'],poivre:['Du poivre','Réveillé d\u2019un coup. La cuillère aussi.'],miel:['Du miel','Un petit silence. Puis un sourire.'],herbes:['Des herbes','Le voilà habillé pour sortir.'],creme:['De la crème','Plus un seul coin. Que du rond.']}
 const ratages12=['C\u2019est\u2026 original. Personne n\u2019y avait jamais pensé. Il y a peut-être une raison.','Ce n\u2019était pas ça. Mais c\u2019est autre chose. Et ça se mange.','La marmite hausse les épaules. Elle a vu pire.'],lourds12=['La main était un peu lourde. La marmite s\u2019en remettra.','Généreux. Très généreux.'],legers12=['Une pincée timide. Mais elle y est.','On la devine. C\u2019est déjà ça.']
 {const s0=say;say=(...x)=>{if(!J)s0(...x)}}
 const lisse=(o,but,k,d)=>o+(but-o)*(1-Math.exp(-k*d)),moyenne=L=>L.length?L.reduce((s,v)=>s+v,0)/L.length:0
 const G={
  coupe:{nom:'Couper',bouton:'Couper',aide:'Glisse le doigt le long, ou touche les traits',
   debut(){J.file=[...J.o.coupe];this.suivant()},
   suivant(){const k=J.file.shift(),n=coupes12[k],lot=LG[k]?.lot||0;J.c={k,n,guides:Array.from({length:n},(_,i)=>({u:lot?(i+.5)/lot:(i+1)/(n+1),fait:false,pris:false})),B:lot?Array.from({length:lot+1},(_,i)=>i/lot):[0,1],u:-.06,p:0,file:[],e:[],av:null,fin:0,jete:false};S?.legume(J.c)},
   demander(u,tape){const c=J.c,pas=1/(c.n+1);let g=null,e=9;for(const o of c.guides)if(!o.fait&&!o.pris&&abs(o.u-u)<e){e=abs(o.u-u);g=o}if(!g||tape&&e>pas*.6)return false;const du=tape?clamp((u-g.u)*.60,-.32*pas,.32*pas):0;g.pris=true;c.file.push({g,u:g.u+du,e:abs(du)/pas});return true},
   pas(d,D){const c=J.c;if(S?.chute>0)return
    if(!c.p&&c.guides.every(g=>g.fait)){c.fin+=d;if(!c.jete&&c.fin>.42){c.jete=true;S?.verse(J.pas.indexOf('remue')>J.i?'marmite':'jatte')}if(c.fin>(S?1.65:.6)){J.serie.push(clamp(1.08-1.5*moyenne(c.e),.45,1));if(J.file.length)this.suivant();else suivant()}return}
    const u=D.la||D.neuf?S?.surLegume(D.x,D.y)??null:null
    if(D.neuf){c.av=u;if(u===null||!this.demander(u,true)){if(u!==null)foley(700,260,.05,.08)}}else if(D.la&&u!==null){if(c.av!==null){const p=min(c.av,u),q=max(c.av,u);for(const g of u<c.av?[...c.guides].reverse():c.guides)if(!g.fait&&!g.pris&&g.u>p&&g.u<=q)this.demander(g.u,false)}c.av=u}else if(!D.la)c.av=null
    if(D.bouton||J.dort>13&&!c.file.length&&!c.p){const g=c.guides.find(g=>!g.fait&&!g.pris);if(g){this.demander(g.u,false);if(J.dort>13)c.file.at(-1).e=.3}}
    const o=c.file[0],T=c.file.length>1?.15:.27
    if(c.p>0){const p0=c.p;c.p+=d/T;if(p0<.42&&c.p>=.42&&o){o.g.fait=true;c.e.push(o.e);const n=c.e.length;foley(1900,520,.05,.17);tone(210,120,.05,'triangle',.10);if(o.e<.12)tone(784+70*n,1046+70*n,.06,'triangle',.045);S?.tranche(o.u,o.e)}if(c.p>=1){c.p=0;c.file.shift()}}
    else if(o){const v=o.u-c.u;c.u+=Math.sign(v)*min(abs(v),d*(2.2+11*abs(v)));if(abs(o.u-c.u)<.005){c.u=o.u;c.p=1e-6}}
    else{const g=c.guides.find(g=>!g.fait);c.u=lisse(c.u,D.la&&u!==null?clamp(u,-.05,1.05):g?g.u:1,7,d)}},
   jauge(){const c=J.c;return {points:c.guides.map((g,i)=>!g.fait?'':(c.e[i]??1)<.12?'or':'plein')}}},
  petrit:{nom:'Pétrir',bouton:'Appuyer',aide:'Appuie sur les bosses, et pousse la pâte',
   debut(){const r=dice(7+J.k.length*3+(K.etat.n[J.k]||0));J.p={e:0,ve:0,x:0,z:0,tx:0,tz:0,a:0,ba:0,w:0,gros:1,n:0,appui:0,fin:0,seul:0,ton:J.o.pate??mixColor(0xf8ecd0,J.o.teinte,.22),L:Array.from({length:6},(_,i)=>({h:i*tau/6+r(-.3,.3),r:i%2?.62:.36,v:r(.85,1.15)}))};S?.petrir(J.p)},
   lieu(l){return [sin(l.h+J.p.a)*l.r*.142,cos(l.h+J.p.a)*l.r*.142]},
   pas(d,D){const p=J.p;if(S?.chute>0)return;let but=0
    if(p.fin){p.fin+=d;if(p.fin>1.0){J.serie.push(clamp(1-.45*p.seul,.5,1));suivant()}p.e=lisse(p.e,0,9,d);return}
    const q=D.la||D.neuf?S?.surPate(D.x,D.y):null
    if(q&&hypot(...q)<.26){const r=hypot(...q),k=r>.108?.108/r:1,X=q[0]*k,Z=q[1]*k;if(D.neuf&&p.e<.2){p.x=X;p.z=Z}const mx=X-p.x,mz=Z-p.z;p.x=lisse(p.x,X,13,d);p.z=lisse(p.z,Z,13,d);p.tx=lisse(p.tx,clamp(mx*2.6,-.05,.05),10,d);p.tz=lisse(p.tz,clamp(mz*2.6,-.05,.05),10,d);but=1}
    else if(D.tenu&&!D.la||J.dort>13){const l=p.L.reduce((m,o)=>o.v>m.v?o:m),[X,Z]=this.lieu(l);p.x=lisse(p.x,X,14,d);p.z=lisse(p.z,Z,14,d);but=J.dort>13?(sin(J.dort*4)>0?1:0):1;if(J.dort>13)p.seul=min(1,p.seul+d*.2)}
    if(!but){p.tx=lisse(p.tx,0,6,d);p.tz=lisse(p.tz,0,6,d)}
    p.ve+=((but-p.e)*(but?210:120)-p.ve*(but?22:8.5))*d;p.e=clamp(p.e+p.ve*d,-.16,1.08)
    if(but){if(!p.appui){foley(260,130,.09,.11);S?.farine(4)}p.appui+=d;for(const l of p.L){const [X,Z]=this.lieu(l),e=hypot(X-p.x,Z-p.z);if(p.e>.35&&e<.066&&l.v>.02){l.v=max(0,l.v-d*2.5*p.e);if(l.v<=.02){l.v=0;tone(392+65*p.L.filter(o=>!o.v).length,523,.08,'triangle',.05)}}}}
    else if(p.appui>.10){p.appui=0;p.n++;p.ba+=.62;foley(420,220,.06,.06)}else p.appui=0
    p.a=lisse(p.a,p.ba,8,d);p.w=lisse(p.w,p.e>.6?.5:0,3,d);if(p.L.every(l=>l.v<=.02)&&!but){p.fin=1e-3;S?.paton();later(()=>foley(500,200,.05,.13),150);later(()=>foley(520,200,.05,.13),420)}},
   jauge(){return {points:J.p.L.map(l=>l.v>.02?'':'or')}}},
  remue:{nom:'Remuer',bouton:'Remuer',aide:'Tourne avec le doigt, dans la marmite',
   debut(){J.r={w:0,du:0,q:0,n:0,juste:0,sens:1,air:airs12[(K.etat.n[J.k]||0)%airs12.length],trop:0,fin:0,av:null,q9:.118};S?.remuer()},
   pas(d,D){const r=J.r;if(D.la){const p=S?.dansMarmite(D.x,D.y);if(p){const h=atan2(p[0],p[1]),q=hypot(...p);if(r.av!==null){const da=angleDiff(h,r.av);if(abs(da)<2.2){r.du+=abs(da);if(abs(da)>.02)r.sens=Math.sign(da)}}else r.cale=angleDiff(h,J.tour);r.av=h;r.q9=clamp(q,.055,.160)}}else r.av=null
    if(r.cale){const k=r.cale*min(1,d*14);J.tour+=k;r.cale-=k;if(abs(r.cale)<.02)r.cale=0}
    if(D.bouton)r.du+=PI/2;if(J.dort>13)r.du=max(r.du,d*3.4);const dt=min(abs(r.du),max(5.4*d,abs(r.du)*min(1,d*13)));r.du=max(0,abs(r.du)-dt);r.w+=(dt/max(d,1e-4)-r.w)*min(1,d*3.4);J.tour+=dt*r.sens;r.trop=max(0,r.trop-d);if(r.n>=11){if((r.fin+=d)>.7){J.serie.push(clamp(.35+.72*r.juste/11));suivant()}return}
    r.q+=dt;if(r.q<PI/2)return;r.q-=PI/2;if(r.w>10.5){r.trop=.6;S?.eclabousse();foley(1500,500,.12,.10);return}const n=ton(r.air[r.n]);tone(n,n,.26,'triangle',.085);tone(n*2,n*2,.18,'sine',.022);if(J.dort<13&&r.w>1.9&&r.w<8.4)r.juste++;r.n++;S?.note(ease(min(1,r.n/11*1.12)))},
   jauge(){const r=J.r;return {points:Array.from({length:11},(_,i)=>i<r.n?'or':''),mot:r.trop>0?'Doucement ! Ça éclabousse':r.w<1.2&&r.n?'Continue, ça chante':''}}},
  sale:{nom:'Assaisonner',bouton:'Semer',aide:'',
   debut(){const [phrase,bon]=J.o.gout,autres=Object.keys(epices12).filter(k=>k!==bon),i0=floor(rand()*4),i1=(i0+1+floor(rand()*3))%4,L=[autres[i0],autres[i1]];L.splice(floor(rand()*3),0,bon);J.g={t:0,bon,L,phrase,k:null,tk:0,n:0,x:0,v:0,av:null,idle:0,fin:0,mot:''};S?.goutter(L,{remue:'marmite',saute:'poele',petrit:'pate',coupe:'jatte'}[J.pas[J.i-1]]||'plat')},
   choisir(k){const g=J.g;if(g.k||!g.L.includes(k))return;g.k=k;J.dort=0;foley(700,1300,.06,.07);tone(523,659,.10,'triangle',.05);S?.choisir(k)},
   pas(d,D){const g=J.g;g.t+=d;if(g.fin){g.fin+=d;if(g.fin>(S?3.35:1)){J.serie.push(g.note);suivant()}return}
    if(!g.k){if(g.t<(S?2.0:.3))return;if(D.neuf){const k=S?.surPot(D.x,D.y);if(k)this.choisir(k)}else if(D.bouton)this.choisir(g.L[g.vise||0]);if(J.dort>16)this.choisir(g.L[1]);return}
    g.tk+=d;if(g.tk<(S?.72:.05))return;let v=0;if(D.la){if(g.av!==null){const dx=(D.x-g.av)/max(320,innerWidth);v=min(3,abs(dx)/max(d,1e-3));g.x=clamp(g.x+dx*7,-1,1)}g.av=D.x}else g.av=null
    if(D.tenu&&!D.la||J.dort>12){v=1;g.x=sin(g.tk*17)}g.v=lisse(g.v,v,14,d)
    if(g.v>.12){g.n=min(1.15,g.n+d*min(1.3,g.v)*.42);g.idle=0;if((g.bruit=(g.bruit||0)-d)<0){g.bruit=.085;foley(g.k==='miel'||g.k==='creme'?500:3200,g.k==='miel'||g.k==='creme'?320:2100,.03,.035)}}else if(g.n>.16)g.idle+=d
    S?.semer(g.n,g.x,g.v);const seul=J.dort>12&&g.n>.60;if(g.idle<.80&&g.n<1.14&&!seul)return
    const juste=g.k===g.bon,e=abs(g.n-.62),dose=e<.14?1:e<.30?.8:.6;g.note=juste?dose:.45*dose+.1;g.fin=1e-3;g.mot=!juste?ratages12[floor(rand()*ratages12.length)]:dose===1?epices12[g.k][1]:g.n>.62?lourds12[floor(rand()*2)]:legers12[floor(rand()*2)];S?.reaction(g.k,juste&&dose===1);later(()=>tone(juste?659:330,juste?988:294,.16,'triangle',.07),S?1950:500)},
   jauge(){const g=J.g;return g.fin?{dit:!S||g.fin>1.95?g.mot:''}:!g.k?{dit:g.t<(S?1.9:0)?'':g.phrase,pots:g.t<(S?1.9:0)?null:g.L}:{v:g.n/1.15,zone:[.48/1.15,.76/1.15],mot:g.n>.80?'Doucement\u2026':g.tk<.7?'':'Frotte les doigts pour semer, et arrête-toi dans le doré'}}},
  saute:{nom:'Faire sauter',bouton:'Hop !',aide:'Tiens, tire vers le bas, et lâche dans le doré',
   debut(){J.s={c:0,vol:0,n:0,h:0,t:0,fin:0,note:[],y0:0,force:0};S?.poeler(J.k==='crepes'||J.k==='omelette'?'galette':J.k==='graines'?'graines':'tranches')},
   pas(d,D){const s=J.s;s.t+=d;if(s.fin){if((s.fin+=d)>.75){J.serie.push(moyenne(s.note));suivant()}return}if(s.t<(S?.9:.3))return
    if(s.vol){s.vol+=d;const T9=.52+.62*s.force,u=s.vol/T9;s.h=4*(.22+.62*s.force)*clamp(u)*(1-clamp(u));if(u>=1){s.vol=0;s.h=0;s.n++;s.c=0;foley(900,320,.09,.12);tone(294,196,.07,'triangle',.07);S?.retombe(s.force);if(s.n>=3)s.fin=1e-3}return}
    if(D.neuf)s.y0=D.y;const seul=J.dort>10,tenu=D.la||D.tenu;if(tenu||seul){s.c=min(1,max(s.c+d*(D.la?.42:.85),D.la?clamp((D.y-s.y0)/innerHeight*3.4):0));if(!seul||s.c<.58)return}if(s.c>.08){s.force=s.c;const e=abs(s.c-.60);s.note.push(seul?.55:e<.13?1:e<.24?.75:.5);s.vol=1e-3;J.mot=s.c<.30?['Tout petit saut. Elle a fait semblant.',1.6]:s.c>.90?['Elle a embrassé la poutre. Elle en revient changée.',1.8]:e<.13?['Hop !',.8]:null;foley(500,1300,.12,.09)}else s.c=0},
   jauge(){return {v:J.s.c,zone:[.47,.73],points:Array.from({length:3},(_,i)=>i<J.s.n?'or':'')}}},
  dore:{nom:'Dorer',bouton:'Sortir du four',aide:'Attends la belle couleur, puis touche le plat',
   debut(){J.f={n:0,t:0,fin:0};S?.enfourner()},
   pas(d,D){const f=J.f,press=D.neuf||D.bouton;f.t+=d;if(f.fin){if((f.fin+=d)>(S?1.62:1.0))suivant();return}if(f.t<(S?1.1:.4))return;f.n+=d*.150;const seul=f.n>1.12||J.dort>9&&f.n>.72;if(!press&&!seul)return;if(f.n<.40&&!seul){J.mot=['Il est encore tout pâle. Laisse-lui un moment.',1.6];foley(420,300,.06,.06);return}const e=abs(f.n-.74);J.serie.push(seul?.5:e<.10?1:e<.20?.75:.5);f.fin=1e-3;S?.defourner();foley(600,1500,.14,.08);tone(523,784,.14,'triangle',.07)},
   jauge(){return J.f.fin?{dit:''}:{v:J.f.n/1.15,zone:[.64/1.15,.84/1.15],four:true}}},
  dresse:{nom:'Dresser',bouton:'Poser',aide:'',
   debut(){J.v={n:0,verse:false,fin:0,t:0,ph:J.o.bol||J.o.verse?'verse':'pose',i:0,L:[...J.o.touches,'fanion'],mis:[],main:null,tp:J.o.bol||J.o.verse?.2:.75,x:.02,z:-.02,t2:0,touche:false};pastime.label=J.v.ph==='verse'?'Verser':'Poser';S?.garnir()},
   pas(d,D){const v=J.v,tenu=D.la||D.tenu;v.t+=d
    if(v.ph==='verse'){if(v.t<(S?.75:.3))return;const seul=J.dort>10&&v.n<.80;v.verse=(tenu||seul)&&v.n<1.10;if(v.verse){v.fin=0;v.n+=d*.36;if((v.bruit=(v.bruit||0)-d)<0){v.bruit=.11;foley(820+260*v.n,460,.14,.045)}}else if(v.n>.52&&(v.fin+=d)>.5){const e=abs(v.n-.82);J.serie.push(J.dort>10?.55:e<.07?1:e<.16?.75:.5);v.ph='pose';v.fin=0;v.tp=.30;v.verse=false;pastime.label='Poser';hudKey=''}S?.verser(v.n/.82,v.verse);return}
    if(v.tp>0){v.tp-=d;return}
    if(!v.main){if(v.i>=v.L.length){v.fin+=d;if(v.fin>.75){const L=v.mis.slice(0,3),cx=moyenne(L.map(p=>p[0])),cz=moyenne(L.map(p=>p[1])),serre=min(...L.flatMap((p,i)=>L.slice(i+1).map(q=>hypot(p[0]-q[0],p[1]-q[1]))),.09);J.serie.push(clamp(.70+3.4*serre-1.6*max(0,hypot(cx,cz)-.05),.6,1));suivant()}return}v.main=v.L[v.i];v.t2=0;v.touche=false;const h=v.i*2.4+.6,f=v.main==='fanion';v.x=f?.012:.055*sin(h);v.z=f?.010:.055*cos(h);S?.enMain(v.main);S?.viser(v.x,v.z)}
    v.t2+=d;if(D.la||D.neuf){const p=S?.surAssiette(D.x,D.y);if(p){const q=hypot(...p),m=max(.02,S.bord()),k=q>m?m/q:1;if(q<m*2.4){v.x=p[0]*k;v.z=p[1]*k;v.touche=true;S.viser(v.x,v.z)}}}
    if(v.t2<.26)return;if(v.touche&&!D.la||D.bouton||J.dort>9){v.mis.push([v.x,v.z,v.main]);tone(v.main==='fanion'?659:523+60*v.i,v.main==='fanion'?988:659+60*v.i,.12,'triangle',.06);S?.lacher(v.x,v.z);v.main=null;v.i++;v.tp=.34;J.dort=min(J.dort,8)}},
   jauge(){const v=J.v;return v.ph==='verse'?{v:v.n/1.12,zone:[.75/1.12,.89/1.12],mot:v.n>1.0?'Ça déborde de bonne volonté':'Tiens appuyé pour verser, lâche au trait doré'}:{points:v.L.map((_,i)=>i<v.i?'or':''),mot:!v.main?'':v.main==='fanion'?'Ton fanion : plante-le où tu veux':(un=>un+' : pose-'+(/^(Trois|Des) /.test(un)?'les':/^Une /.test(un)?'la':'le')+' où tu veux')(fournil13.touches[v.main].un)}}}}
 K.gestes=G
 const suivant=()=>{J.i++;J.dort=0;J.mot=null;if(J.serie.length){J.notes.push(moyenne(J.serie));J.serie=[]}if(J.i>=J.pas.length){J.i=J.pas.length;J.la=0;pastime.label='';hudKey='';S?.presenter();afficher();tone(523,784,.18,'triangle',.08);tone(784,1046,.3,'triangle',.06);cheer?.(.4);return}const g=G[J.pas[J.i]];pastime.label=g.bouton;hudKey='';g.debut();afficher();J.hote?.pas?.(J.pas[J.i]);tone(440,587,.10,'triangle',.05)}
 let avantTenu=false,doigt=null,presse=0,cap=null;const D={la:false,neuf:false,lache:false,tenu:false,bouton:false,x:0,y:0}
 K.pas=d=>{if(!J)return;const g=G[J.pas[J.i]],tenu=!!held;D.neuf=!!doigt?.neuf;D.la=!!doigt&&!doigt.leve||D.neuf;D.lache=!!doigt?.leve;if(doigt){D.x=doigt.x;D.y=doigt.y;doigt.neuf=false;if(doigt.leve)doigt=null}D.bouton=tenu&&!avantTenu||presse>0;D.tenu=tenu;presse=0;avantTenu=tenu;S?.pas(d);if(J.mot&&(J.mot[1]-=d)<0)J.mot=null
  if(!g){J.la+=d;if(!J.carte&&J.la>(S?1.0:.1))clore();return}if(speech||J.attend)return;J.dort=tenu||D.la||D.bouton?0:J.dort+d
  {const m=manche8(),p=J.pas[J.i];if(p==='remue'){if(m.strength>.45){J.dort=0;if(cap!==null){const da=angleDiff(m.dir,cap);if(abs(da)>.02&&abs(da)<2.2){J.r.du+=min(1.2,abs(da));J.r.sens=Math.sign(da)}}cap=m.dir}else cap=null}else if(p==='dresse'&&J.v.main&&m.strength>.3){const q=J.v,h=m.dir-yaw,b=max(.02,S?.bord()||.12);q.x=clamp(q.x+sin(h)*d*.16*m.strength,-b,b);q.z=clamp(q.z+cos(h)*d*.16*m.strength,-b,b);const l=hypot(q.x,q.z);if(l>b){q.x*=b/l;q.z*=b/l}J.dort=0;S?.viser(q.x,q.z)}else if(p==='sale'&&!J.g.k&&J.g.t>2.0){if(m.strength>.5&&!J.g.pousse){J.g.pousse=1;J.g.vise=((J.g.vise||0)+(sin(m.dir-yaw)>0?-1:1)+3)%3;foley(900,600,.03,.04)}else if(m.strength<.3)J.g.pousse=0}}
  g.pas(d,D);if(J)montrer()}
 K.presser=()=>{presse++}
 K.cuisiner=(k,o={})=>{if(J||!RC[k]||pastime||C.dort()||!o.hote&&(!K.connue(k)||K.manque(k).length))return false;hush();if(a.ride)dismount(a);clearInput();held=false;avantTenu=false;doigt=null;J=K.jeu={k,o:RC[k],pas:[...RC[k].pas],i:-1,notes:[],serie:[],dort:0,tour:0,mot:null,carte:false,hote:o.hote||null,de:{x:a.x,z:a.z,h:a.h,yaw,pitch,ici:here}};S=null
  pastime={kind:'cuisine',label:'',step:K.pas,key(q){if(q==='leave'){K.quitter();return}if(!held&&!avantTenu)presse++},oeil:()=>S?S.oeil():false,end(){K.quitter()}};hudKey='';const lieu=o.lieu||(roomNow===rooms.logis?chezMoi():null);if(lieu)S=fournil13.dresser(J,lieu);if(S&&a.shadow.children[2])a.shadow.children[2].visible=false;suivant();return true}
 const caches=[],otes=[],chezMoi=()=>{const X0=home.x+2.7,Z0=home.z+home.d/2-1.52,gene=(x,z)=>abs(x-X0)<2.1&&z<Z0+.6&&z>Z0-3.6;if(typeof nidMeshes!=='undefined')for(const m of nidMeshes){const q=m.userData.nid,w=m.getWorldPosition(V()),p=toTown(w.x,w.z);if(m.visible&&!['tapis','mur','plafond'].includes(nidGoods[q.k]?.kind??'')&&gene(p.x,p.z)){m.visible=false;caches.push(m)}}for(const w of Object.values(roomNow?.murs||{}))w?.traverse?.(o=>{if(o.userData.pancarte9&&o.visible){o.visible=false;caches.push(o)}});for(let i=solids.length-1;i>=0;i--)if(typeof nidSolid!=='undefined'&&nidSolid.includes(solids[i])&&gene(solids[i].x,solids[i].z))otes.push(...solids.splice(i,1));return {x:X0,z:Z0,ry:0,r:roomNow,c:0xa8323a}}
 const ranger=()=>{S?.fin();S=null;for(const m of caches.splice(0))m.visible=true;solids.push(...otes.splice(0));const j=J,de=j?.de;J=K.jeu=null;a.pose=a.mise9=null;a.mine9=null;doigt=null;ecran12(false);if(a.shadow.children[2])a.shadow.children[2].visible=true;if(pastime?.kind==='cuisine')pastime=null;hudKey='';j?.hote?.fin?.();if(de&&roomNow){a.x=de.x;a.z=de.z;a.h=de.h;yaw=de.yaw;pitch=de.pitch;here=de.ici;for(const l of a.legs||[]){l.px=null;l.swing=null}a.cape?.reset?.()}}
 K.quitter=()=>{if(!J)return;hush();const carte=J.carte,chez=J.hote;ranger();if(!carte)say(chez?'Une autre fois, alors':'Tout est resté au panier. Le feu t\u2019attend',2.4)}
 const mots12=[['Fait avec amour. Ça compte double.','C\u2019est un peu bizarre. On se ressert.'],['Très bon. On lèche la cuillère.','Très bon. La marmite est d\u2019accord.'],['Un chef-d\u2019\u0153uvre. Même le feu s\u2019est tu.','Parfait. On ne dira à personne que c\u2019était facile.']]
 const clore=()=>{const {k,notes,hote}=J,n=moyenne(notes),e=n>.86?3:n>.62?2:1,neuve=!K.etat.m[k];J.carte=true;J.e=e;if(!hote){if(K.manque(k).length){K.quitter();return}payer(k)}K.etat.m[k]=max(K.etat.m[k]||0,e);K.etat.n[k]=min(9999,(K.etat.n[k]||0)+1);K.etat.p[k]=min(9,(K.etat.p[k]||0)+1);K.dernier={k,e,n};garder();a.cheerful=2.2;C.noter('cuisine',k);signal('cuisine',{k,etoiles:e,neuve,chez:hote?.id});annoncer();for(let i=0;i<e;i++)later(()=>tone(659+165*i,988+165*i,.16,'triangle',.07),180+170*i)
  const agir=f=>()=>{ranger();f?.()},L=hote?hote.actes(k,e,agir):[['À table !',agir(()=>K.manger(k))],['Le garder',agir(()=>say(typeof placard27==='object'?'Au chaud, sur ta desserte. Il est aussi dans ta besace':'Au chaud, dans ton livre. À manger ou à offrir',3))],['Sur ma table',agir(()=>K.poser(k))]];K.actes=L;if(dom)carte(k,e,neuve,hote?.mot?.(k,e)||mots12[e-1][floor(rand()*2)],L)}
 const moins=K.moins=k=>{if(!(K.etat.p[k]>0))return;if(!--K.etat.p[k])delete K.etat.p[k];garder()}
 for(const k in RC){const o=RC[k],[base,q={}]=o.manger||['soupe'];repas9.plats['plat_'+k]={...repas9.plats[base],e:(repas9.plats[base].e||1)*(['soupe','tisane'].includes(base)?1.28:1.14),...(base==='soupe'?{liquide:[.124,.044,o.teinte],vapeur:1}:{}),...q,nom:o.nom,word:o.mot};
 if(o.pour){const L=liens12[o.pour[0]];if(L){L.plat='plat:'+k;L.ohplat=o.pour[1]}}}
 {const avant=repas9.servir;repas9.servir=k=>{avant(k);const o=RC[k.slice(5)];if(!o?.garnir||!repas9.nappe||k!=='plat_'+o.k)return;const M=new Mason();o.garnir(M,.003);const m=M.build(repas9.nappe,{cast:false});m.userData.bare=m.userData.repas=true}}
 K.manger=k=>{if(!(K.etat.p[k]>0))return false;if(!eat('plat_'+k))return false;moins(k);return true}
 K.poser=k=>{if(!(K.etat.p[k]>0))return false;if(roomNow!==rooms.logis){say('On met la table chez soi, dans la grande salle',2.6);return false}const id='plat_'+k,deja=nidTous().flat().filter(o=>o.k===id).length+(nid.stock[id]||0);if(deja>=3){say('Déjà trois chez toi : la table fait la fière',2.8);return false}const o=nidRoom(id),table=o&&nidTable(o);if(!table){say('Il faut une place libre sur une table',2.6);return false}nid.stock[id]=(nid.stock[id]||0)+1;if(!nidTake(id))return false;moins(k);say(RC[k].nom+' est sur ta table',2.6);signal('cuisine',{k,pose:true});return true}
 {const avant=C.offrables;C.offrables=()=>[...Object.keys(K.etat.p).map(k=>({k:'plat:'+k,plat:k,nom:RC[k].nom,n:K.etat.p[k],prendre:()=>moins(k)})),...avant()]}
 {const avant=C.offrir;C.offrir=(n,q)=>{const s=avant(n,q);if(q.plat)C.noter('offre',q.plat);return s}}
 C.ligneGout=id=>{const L=liens12[id],k=L.plat?.slice(5);if(!k||!RC[k])return null;const su=!!C.etat.g[id]?.u,e=make('div','gout12');e.append(su?photo(k):make('i','mystere12','?'),make('p','',''));e.lastChild.append(make('strong','',su?RC[k].nom:'Un plat, aussi'),make('span','',su?'Son plat préféré. L\u2019assiette est revenue vide.':'Cuisine, et tends l\u2019assiette. Tu verras bien.'));return e}
 const porte12={id:'fourneaux',name:'Cuisiner',...inRoom('logis',2.7,1.66),facing:PI,inside:true,reach:1.12,open(){K.ouvrir()}};doors.push(porte12);K.porte=porte12
 K.ou=()=>{if(roomNow===rooms.logis)return {name:'La cheminée',x:porte12.x,z:porte12.z,reach:1};const d=doors.find(d=>d.id==='logis');return d?{name:'Ta cheminée, chez toi',x:d.x,z:d.z,reach:1.4}:null}
 let cadre=null,vuJ='';const ecran12=on=>{if(!dom)return;document.body.classList.toggle('cuisine12c',on);if(!on){cadre?.remove();cadre=null;vuJ=''}}
 const afficher=()=>{if(!dom||!J)return;ecran12(true);if(!cadre){cadre=make('div','');cadre.id='cuisine12';const tete=make('div','tete12c'),j=make('div','jauge12c'),bas=make('div','bas13c');cadre.o={tete,pas:make('ol',''),mot:make('p',''),dit:make('blockquote',''),pots:make('div','pots13c'),j,points:make('span','')};tete.append(make('strong','',J.o.nom),cadre.o.pas);j.append(make('i','zone12c'),make('b',''),cadre.o.points);bas.append(cadre.o.dit,cadre.o.pots,cadre.o.mot,j);cadre.append(tete,bas);document.body.append(cadre)}
  cadre.o.pas.replaceChildren(...J.pas.map((p,i)=>{const e=make('li',i<J.i?'fait12c':i===J.i?'la12c':'','');if(K.icone)e.append(K.icone(p));e.append(make('span','',G[p].nom));e.setAttribute('aria-label',G[p].nom);if(i===J.i)e.setAttribute('aria-current','step');return e}));vuJ='';montrer()}
 const montrer=()=>{if(!cadre||!J||J.carte)return;const g=G[J.pas[J.i]],q=g?g.jauge():{},mot=J.mot?.[0]||q.mot||(q.dit!==undefined?'':g?.aide)||'',cle=[mot,q.dit,q.pots?.join(),J.g?.vise,q.v?.toFixed(2),q.points?.join(),speech?1:0].join('|');if(cle===vuJ)return;vuJ=cle;const {mot:p,j:b,points,dit,pots}=cadre.o;p.textContent=speech?'':C.fr(mot);p.hidden=!p.textContent;dit.textContent=q.dit?C.fr('« '+q.dit+' »'):'';dit.hidden=!q.dit||!!speech
  const c9=q.pots?.join()||'';if(pots.c9!==c9){pots.c9=c9;pots.replaceChildren(...(q.pots||[]).map(k=>{const e=button(epices12[k][0],()=>G.sale.choisir(k),'pot13c s-'+k);return e}))}pots.hidden=!c9||!!speech;[...pots.children].forEach((e,i)=>e.classList.toggle('vise13c',J.g?.pousse!==undefined&&i===(J.g.vise||0)))
  b.hidden=!!speech||q.v===undefined&&!q.points;b.className='jauge12c'+(q.four?' four12c':'')+(q.v===undefined?' sans12c':q.points?' deux13c':'')+(q.zone?'':' libre12c');b.style.setProperty('--v',clamp(q.v||0));if(q.zone){b.style.setProperty('--a',q.zone[0]);b.style.setProperty('--b',q.zone[1])}points.replaceChildren(...(q.points||[]).map(c=>make('i',c?c+'12c':'')))}
 const carte=(k,e,neuve,phrase,L)=>{if(!cadre)afficher();cadre.className='fini13c';cadre.o.tete.hidden=true;const f=make('div','carte13c'),b=make('div','actes13c');b.append(...L.map(([l,fn],i)=>button(l,fn,i?'':'gold')));const s=make('span','etoiles13');for(let i=0;i<3;i++){const o=make('i',i<e?'oui13':'');o.style.setProperty('--i',i);s.append(o)}s.setAttribute('role','img');s.setAttribute('aria-label',e+' étoile'+(e>1?'s':'')+' sur 3');f.append(make('small','',neuve?'Une page de plus dans ton livre':e>=(K.etat.m[k]||0)?'Encore meilleur que la dernière fois':'Et un de plus'),make('strong','',RC[k].nom),s,make('p','',C.fr(phrase)),b);cadre.lastChild.replaceChildren(f);b.firstChild?.focus?.({preventScroll:true})}
 if(dom){const toile=()=>R.domElement
  document.addEventListener('pointerdown',e=>{if(!J||pastime?.kind!=='cuisine'||e.target!==toile()||speech||J.carte)return;e.stopImmediatePropagation();e.preventDefault();doigt={id:e.pointerId,x:e.clientX,y:e.clientY,neuf:true}},true)
  document.addEventListener('pointermove',e=>{if(!doigt||doigt.id!==e.pointerId)return;e.stopImmediatePropagation();doigt.x=e.clientX;doigt.y=e.clientY},true)
  for(const n of ['pointerup','pointercancel'])document.addEventListener(n,e=>{if(!doigt||doigt.id!==e.pointerId)return;e.stopImmediatePropagation();doigt.leve=true},true)}
 K.doigt=o=>{doigt=o}
 {const avant=stagePhoto;stagePhoto=(k,id)=>{if(k!=='plat12')return avant(k,id);avant('monture','pied');const g=group(booth,0,1,0),M=metier9();RC[id].table(M);const m=M.build(g,{cast:false}),b=m.geometry.boundingSphere,q=max(.15,b.radius),oeil=[-.30*q*3.2,1+b.center.y+q*2.05,-q*3.0];g.rotation.y=.35;if(M.genreDe&&typeof matiereVitrine9==='function')m.material=matiereVitrine9(oeil);return [oeil,[0,1+b.center.y-.01,0]]}}
 if(typeof depart==='object')depart.quand?.(()=>{if(typeof banc10==='object')banc10.suites.push(()=>{K.etat.a=1;for(const k in RC){K.etat.m[k]??=2;K.etat.p[k]=2}garder()})})
}
//@@ recueil.js
'use strict'
{
 const K=fourneaux12,C=courrier12,RC=recettes12,dom=typeof document.createElement==='function'&&!!document.body
 const encre13={coupe:'<path d="M3.500 14.500 15 3c3.200 2.600 2.400 7.600-1.600 9.900-2.700 1.500-6 1.700-9.900 1.600Z"/><path d="m5.800 14.600-2.300 5.200M16.500 20h-9"/>',petrit:'<path d="M3.500 17.500c0-5 3.700-8 8.500-8s8.500 3 8.500 8c0 1.600-17 1.600-17 0Z"/><path d="M8.300 9.900C7.900 7 8.600 4.800 10 3.400M13.800 9.500c.1-2.700 1-4.700 2.600-5.900M9 14.500c1.700 1.300 4.300 1.300 6 0"/>',remue:'<path d="M3.500 10.500h17c0 5.900-3 9-8.500 9s-8.500-3.100-8.500-9Z"/><path d="M10.800 10.300 17.200 2.500M7.800 6.800c-1.300-1.300.8-2.300-.4-3.900M12 14.800c1.600 1.300 3.500 1 4.600-.5"/>',sale:'<path d="M8.300 9.300c-3 2-4.300 9.700-1.800 10.700h11c2.500-1 1.200-8.700-1.800-10.700Z"/><path d="M8.300 9.300c-.7-2.300.5-3.300 3.700-3.300s4.400 1 3.700 3.300"/><path d="M12 2.500v.1M9 3.300v.1M15 3.300v.1M10.500 14.500h3M12 13v3"/>',saute:'<path d="M2.500 14.500h13.500c-.6 3.200-2.800 4.800-6.700 4.800s-6.200-1.600-6.800-4.800ZM16 15.500l5.500-2.300"/><path d="M4.500 9c2.300-3.600 7.300-4.500 10.500-2.200M15.400 3.700l-.3 3.200-3.200-.2"/>',dore:'<path d="M3.500 20v-8.500C3.500 6.800 7 3.500 12 3.500s8.500 3.300 8.500 8V20Z"/><path d="M7.500 20c-.3-3 1.500-3.800 1.700-6.200 1.500.9 1.900 1.900 1.800 3 .9-.9 1.400-2.200 1.200-3.900 2.700 1.700 4.600 4.300 4.100 7.100"/>',dresse:'<path d="M2.800 16.500c2.500 3.300 15.900 3.300 18.400 0"/><path d="M5.500 14.500c1.200-3 3.500-4.500 6.500-4.500s5.300 1.500 6.500 4.500M12 10V2.800l5 1.700-5 1.900"/>'},icone=k=>{const s=make('i','geste13');s.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+encre13[k]+'</svg>';return s}
 K.icone=icone
 const etoiles=(n,cls='')=>{const e=make('span','etoiles13c '+cls);e.setAttribute('role','img');e.setAttribute('aria-label',n?n+' étoile'+(n>1?'s':'')+' sur 3':'Jamais faite');for(let i=0;i<3;i++)e.append(make('i',i<n?'oui13':''));return e}
 const taches=['beurre','farine','tasse','miettes','confiture','eau'],papier=id=>{const o=typeof plis12==='object'&&Object.values(plis12).find(q=>q.de===id&&q.papier);return o?.papier||'cahier'}
 let ou=null,livre=null,sens=1;const connues=()=>Object.keys(RC).filter(K.connue)
 const ligne=k=>{const o=RC[k],b=button('',()=>aller(k,1),'ligne13'+(K.manque(k).length?' court13':'')),q=make('span','');q.append(make('strong','',o.nom),K.etat.m[k]?etoiles(K.etat.m[k],'mini13c'):make('small','',K.manque(k).length?'Il manque un ingrédient':'À essayer'));b.append(K.photo(k),q);if(K.etat.p[k])b.append(make('em','',K.etat.p[k]+(K.etat.p[k]>1?' prêts':' prêt')));return b}
 const visage13=(k,dit)=>{const o=RC[k],b=button('',()=>{foley(900,600,.05,.05);for(const q of b.parentNode.children)q.classList.toggle('la13',q===b);dit.textContent=C.fr(K.indice(k))+'.'},'gens13');b.append(o.de!=='ville'&&typeof photo7==='function'?photo7(o.de):C.cire('ville'));b.setAttribute('aria-label',K.indice(k));return b}
 const sommaire=()=>{ou=null;const L=Object.keys(RC),S=L.filter(K.connue),V=L.filter(k=>!K.connue(k)),n=S.length,g=make('section','page13 g13'),d=make('section','page13 d13'),A=make('div','liste13'),haut=make('header','tete13c'),coupe=V.length>16||n<8?n:Math.ceil(n/2)
  haut.append(make('h2','','Livre de recettes'),make('p','',V.length?n+' page'+(n>1?'s':'')+' écrite'+(n>1?'s':'')+' sur '+L.length:'Il est plein comme un \u0153uf.'));A.append(...S.slice(0,coupe).map(ligne));g.append(haut,A)
  if(coupe<n){const B=make('div','liste13');B.append(...S.slice(coupe).map(ligne));d.append(B)}
  if(V.length){const dit=make('p','dit13','À deux c\u0153urs, chacun te confie la sienne.'),G=make('div','foule13');G.append(...V.map(k=>visage13(k,dit)));d.append(make('h3','','Les pages blanches'),dit,G)}
  poser(g,d);C.actes([['Refermer',()=>C.fermer()]],false)}
 const fiche=k=>{const o=RC[k],i0=Object.keys(RC).indexOf(k),r=dice(i0*13+5),M=K.manque(k),g=make('section','page13 g13'),d=make('section','page13 d13'),qui=o.de==='ville'?'Toute la place':K.nomDe(o.de)
  const vue=make('figure','plat13');vue.append(K.photo(k));const mot=make('div','note13 p-'+papier(o.de)+' m-'+(o.de==='ville'?'ville':o.de)),tete=make('div','de13');mot.style.setProperty('--tour',r(-1.8,1.8).toFixed(2)+'deg');if(o.de!=='ville'&&typeof photo7==='function')tete.append(photo7(o.de));else tete.append(C.cire('ville'));const qq=make('span','');qq.append(make('small','','De la part de'),make('b','',qui));tete.append(qq);mot.append(tete,make('p','',C.fr(o.note.replace(/\*/g,''))));g.append(vue,mot)
  for(let i=0;i<2;i++){const e=make('i','tache12 t-'+taches[(i0*3+i*2)%taches.length]);e.style.cssText=`left:${r(8,92).toFixed(0)}%;top:${(i?r(62,95):r(4,30)).toFixed(0)}%;--t:17px;--s:${r(.7,1.25).toFixed(2)};--r:${r(360).toFixed(0)}deg;opacity:.8`;(i?d:g).prepend(e)}
  const n=K.etat.n[k]||0,p9=K.etat.p[k]||0,ing=make('ul','ing13');for(const [i,q] of Object.entries(o.ing)){const j=K.avoir(i),ok=j>=q,e=make('li',ok?'ok13':'non13c');e.append(make('b','',K.dire(i,q)),make('span','',ok?'Tu en as '+j:(j?'Tu en as '+j+', ':'')+K.lieu(i)));ing.append(e)}{const e=make('li','ok13');e.append(make('b','','Au placard'),make('span','',C.fr(o.placard)));ing.append(e)}
  const gestes=make('ol','gestes13');for(const q of o.pas){const e=make('li','');e.append(icone(q),make('span','',K.gestes[q].nom));gestes.append(e)}
  const L=o.pour&&liens12[o.pour[0]],su=o.pour&&C.etat.g[o.pour[0]]?.u,aime=o.pour?make('p','aime13',C.fr(su?K.nomDe(o.pour[0])+' en raffole.':'Quelqu\u2019un, en ville, en rêve la nuit.')):null
  d.append(make('h2','',o.nom),etoiles(K.etat.m[k]||0),make('small','fois13',n?'Faite '+n+' fois':'Jamais faite'),make('h3','','Il faut'),ing,make('h3','','Les gestes'),gestes,...(aime?[aime]:[]))
  if(p9){const e=make('div','prets13');e.append(make('span','',p9>1?p9+' sont prêts':'Un est prêt'),button('Manger',()=>{C.fermer();K.manger(k)}),button('Sur ma table',()=>{C.fermer();K.poser(k)}));d.append(e)}
  poser(g,d);C.actes([[M.length?'Il manque quelque chose':'Au travail',()=>{if(M.length)return;C.fermer();K.cuisiner(k)}],['Sommaire',()=>{sens=-1;sommaire()}]]);const go=ouverte()?.querySelector('.actes12 button');if(go&&M.length)go.disabled=true}
 const ouverte=()=>document.querySelector('#pli12')
 const poser=(g,d)=>{const L=connues(),i=L.indexOf(ou),b=livre;b.querySelectorAll('.page13').forEach(e=>e.remove());b.classList.toggle('sommaire13',!ou);b.prepend(g,d);(sens>0?d:g).classList.add('tourne13c');const [av,ap]=b.coins;av.hidden=!ou;ap.hidden=!L.length;av.setAttribute('aria-label',i>0?'Page d\u2019avant':'Sommaire');ap.setAttribute('aria-label',ou&&i===L.length-1?'Sommaire':'Page suivante');b.scrollTop=0}
 const aller=(k,s=1)=>{sens=s;ou=k;foley(1300,700,.10,.08);if(k){K.etat.r[k]=1;K.garder();fiche(k)}else sommaire()},feuilleter=s=>{const L=connues(),i=L.indexOf(ou),j=ou?i+s:s>0?0:L.length-1;aller(L[j]||null,s)}
 K.ouvrir=(k=null)=>{if(K.jeu||!dom)return;const premiere=!K.etat.l;for(const q in RC)if(K.connue(q))K.etat.r[q]=1;K.etat.l=1;K.garder();const v=C.ecran('livre13e','Livre de recettes');livre=make('div','livre13');livre.append(make('i','cuir13'));const av=button('',()=>feuilleter(-1),'coin13 av13c'),ap=button('',()=>feuilleter(1),'coin13 ap13c');livre.coins=[av,ap];livre.append(av,ap);v.append(livre)
  let x0=null;livre.addEventListener?.('pointerdown',e=>{x0=[e.clientX,e.clientY]});livre.addEventListener?.('pointerup',e=>{if(!x0)return;const dx=e.clientX-x0[0],dy=e.clientY-x0[1];x0=null;if(abs(dx)>60&&abs(dx)>abs(dy)*1.8)feuilleter(dx<0?1:-1)})
  k=k&&K.connue(k)?k:ou&&K.connue(ou)?ou:null;if(k)aller(k);else{sens=1;sommaire()}if(premiere)say('Coincé derrière la marmite : un vieux livre de recettes',3)}
 K.sommaire=()=>sommaire();K.feuilleter=feuilleter;K.page=()=>ou
 if(dom)document.addEventListener('keydown',e=>{if(!livre?.isConnected||!['ArrowLeft','ArrowRight'].includes(e.code))return;e.preventDefault();e.stopImmediatePropagation();feuilleter(e.code==='ArrowRight'?1:-1)},true)
}
//@@ commis.js
'use strict'
{
 const K=fourneaux12,C=courrier12,RC=recettes12
 const mots13=K.mots={
  colas:['Tu tombes bien, j\u2019ai une carotte qui s\u2019ennuie.','*Il goûte. Il se tait. Colas, qui se tait !* \u2026 C\u2019est elle. C\u2019est tout à fait elle.'],
  ysee:['Le ciel est couvert. Cuisinons la lune nous-mêmes.','Ronde. Presque. *Elle la regarde à la loupe.* Un cratère. C\u2019est parfait.'],
  garde1:['J\u2019ai onze minutes. Le pain perdu en prend dix. *Elle retrousse ses manches, au garde-à-vous.*','Dix minutes pile. *Elle savoure la onzième.*'],
  sibylle:['Lave tes mains. Le crocodile regarde.','*Trois minutes de silence. Elle compte.* Voilà. Il ne reste plus un souci dans la pièce.'],
  martin:['Tu\u2026 tu veux bien m\u2019aider ? Orage a déjà\u2026 sorti son assiette.','*Il rougit jusqu\u2019aux oreilles.* C\u2019est la première fois qu\u2019on\u2026 cuisine à deux. Enfin, à trois.'],
  goulven:['\u2026 *Il te tend le chou.*','*Il mange. Il hoche la tête. Deux fois.*'],
  bertrande:['Prends la cuillère. Moi, je m\u2019assois. C\u2019est la première fois aujourd\u2019hui.','*Elle n\u2019a pas remué. Elle a regardé.* C\u2019est agréable, quand c\u2019est les autres.'],
  thibaud:['Si Colas passe, on dira que c\u2019est de la soupe.','*Il ferme les yeux.* Je ne sens rien. Mais je t\u2019entends sourire.'],
  aldric:['On va le recoudre ensemble. Passe-moi le fil rouge. \u2026 Celui-là. Oui. Le rouge.','Pas un point qui dépasse. *Le fil est vert. Il est très fier.*'],
  jehanne:['Le plat penche. C\u2019est exprès. Enfin, presque.','*Elle racle le fond.* On a fait une croûte solide. On pourrait bâtir dessus.'],
  basile:['Chut. *La Générale ouvre un \u0153il.* Elle te surveille. C\u2019est bon signe.','*La Générale a compté les graines. Il en manque deux. Elle regarde Basile.*'],
  aubry:['On pétrit, puis la pâte se repose, puis moi je me reZZZ\u2026 Hein ? Oui ! La farine !','*Il a dormi debout pendant la cuisson.* J\u2019ai rêvé de ce pain. Il était moins bon.'],
  clarisse:['Cuisiner à deux : article sept. Autorisé. Encouragé, même.','*Elle tamponne la pomme.* Conforme. *Elle en reprend une, hors procès-verbal.*'],
  nine:['Viens, je ne dirai à personne que tu épluches de travers. *Elle le dit déjà par la fenêtre.*','Ça, tu vois, je vais le répéter à tout le monde.'],
  milo:['Moi, je fais les moitiés ! *Il a déjà de la fraise sur la casserole.*','*Il coupe. La plus grosse moitié est pour toi.* \u2026 C\u2019est la paix.'],
  brune:['Une lame, une planche. Montre-moi ta garde. *Elle te tend une fraise.*','Belle main. *Elle pleure.* C\u2019est le poivre.'],
  lison:['Moustique, PAS sur la planche ! \u2026 Bon. Moustique aide.','Fin du chapitre mille. *Elle te met de la confiture sur le nez.* Chapitre mille un !'],
  perrine:['Un tablier, vite, vite ! On chante en pétrissant, sinon elle boude.','*Elle goûte. Elle te serre très fort. Il y a de la farine partout.* Je t\u2019engage !'],
  garde2:['J\u2019ai rêvé que tu venais m\u2019aider. *Il bat les \u0153ufs, les yeux fermés.* Et te voilà.','C\u2019était exactement comme ça, dans mon rêve. Sauf la fin : il y en avait pour deux.'],
  rozenn:['TU TOMBES BIEN ! TIENS LA SARDINE ! \u2026 *Elle baisse la voix.* Pas si fort, elle écoute.','*Elle goûte. Elle ouvre la bouche pour crier. Rien ne sort.* \u2026 C\u2019est bon.'],
  safiya:['Quatre cent neuvième histoire : un chevalier entra dans une cuisine. Tu coupes, je raconte.','\u2026 Et ils mangèrent l\u2019histoire. *Elle te laisse la dernière datte.*'],
  ondine:['Derrière mon comptoir ? Personne n\u2019y passe. *Elle se pousse.* Allez, viens.','*Elle la pointe sur toi, puis mord dedans.* Touché.'],
  groslouis:['Faut une grande cuillère. *Il te tend la sienne. C\u2019est une rame.*','*La cuillère tient debout. Il applaudit du bout des doigts, pour ne rien casser.*'],
  tibere:['« Ce soir-là, ils écrivirent à quatre mains. » Passe-moi le A.','*Il lit la marmite.* Il y a une faute. *Il la mange.* Il n\u2019y en a plus.'],
  guilhem:['Le caillou est à moi. L\u2019eau aussi. Le feu\u2026 on partage les frais ? *Il rit. Il ne plaisante pas.*','Pour toi, c\u2019est gratuit. *Il a l\u2019air surpris de l\u2019avoir dit.*'],
  aubin:['OYEZ ! ON CUISINE ! *Tout bas :* J\u2019avais envie de l\u2019annoncer à quelqu\u2019un.','*Il se racle la gorge.* MA VOIX EST REVENUE ! *Tout bas :* Merci.'],
  anselme:['De mon temps, on pressait dix tonneaux d\u2019une main. *Il te laisse la pomme.*','Tu vois ce verre ? Demain, ce sera un tonneau. *Il trinque.*'],
  mahaut:['Une pincée, pas plus. La lavande me fait\u2026 me fait\u2026 *Elle attend.* Non. Rien. Continue.','*Elle en croque un.* C\u2019est déliciATCHOUM. \u2026 Il en restait douze.'],
  isaure:['Ils se tiennent droits, ou ils ne sortent pas du four. *Elle parle aux biscuits.*','*Elle les passe en revue.* Celui-ci te ressemble. On ne le mange pas.'],
  maelle:['Pas d\u2019\u0153ufs, pas de beurre, pas de pitié. *Elle te tend la farine.*','*Elle frappe le biscuit contre la table. La table gémit.* Il est prêt à partir.'],
  yann:['C\u2019est\u2026 c\u2019est comme broder. Une boucle, un tour. *Il te montre. Ses mains savent.*','*Il regarde les deux plateaux.* On ne sait plus lesquels sont les tiens. *Il sourit.*'],
  garin:['Hm. *Il te tend un tablier. Il en a deux. Il en a toujours eu deux.*','*Il lit sa gaufre. Il la referme.* C\u2019est bien. \u2026 Reviens.'],
  florimond:['Il faut que ça fonde et que ça\u2026 fonde. Non. Que ça gronde ? Aide-moi.','Ronde, blonde, profonde\u2026 *Il avale la rime.* Elle était très bonne.']}
 const conseils13={coupe:['Doucement. Les doigts repoussent mal.','Tchac, tchac. C\u2019est ça.'],petrit:['Elle est vivante. Parle-lui.','Appuie là où ça résiste.'],remue:['Toujours dans le même sens. Sinon, elle s\u2019embrouille.','Écoute. Elle chante.'],saute:['Tout est dans le poignet.','Vise la poutre !'],dore:['On n\u2019ouvre pas. On regarde.','Ça sent déjà bon, non ?'],dresse:['Fais-lui une beauté.','La dernière touche, c\u2019est la tienne.']}
 const siens=id=>Object.keys(RC).filter(k=>RC[k].de===id),lequel=id=>siens(id).sort((p,q)=>(K.etat.n[p]||0)-(K.etat.n[q]||0))[0]
 K.avec=n=>!!n&&!C.dort()&&!!mots13[n.id]&&!!roomNow&&!roomNow.dehors&&!!C.chezLui?.(n)&&coeurs12(n.id)>=2&&!!lequel(n.id)&&!R.software&&layered&&!!tablee13.place(roomNow,2)
 K.proposer=n=>{const k=lequel(n.id);if(!k)return false;dit7(n,dore7(mots13[n.id][0]),[['Au travail !',()=>{hush();commencer(n,k)}],['Une autre fois',()=>menu7(n,'\u2026')]]);return true}
 {const avant=menu7;menu7=function(n,texte){avant(n,texte);if(!speech?.options?.length||!K.avec(n))return;const o=[...speech.options];o.splice(-1,0,['On cuisine ensemble ?',()=>K.proposer(n)]);dit7(n,texte,o)}}
 metiers.commis13=(Q,n,T9)=>{const s=n.cote13||1,u=cadence(T9,7.5),m=ease(clamp((u-.55)/.08))*(1-ease(clamp((u-.80)/.08))),pose=(i,x,y,z)=>i>0?mainD(Q,x,y,z):mainG(Q,x,y,z);fixes?.(Q,0);pose(s,s*.20,.83,-.36);pose(-s,mix(-s*.30,-s*.02,m),mix(.86,1.10,m),mix(-.02,-.38,m));coudes(Q,.9,-.25,.35);Q.try=s*(.42+.12*sin(T9*.7));Q.trx=-.16+.05*sin(T9*1.1);Q.urx=-.07-.03*m;Q.sourcil=.35+.3*m;Q.bouche=.05+.22*m*abs(sin(T9*8))}
 metiers.goute13=(Q,n,T9)=>{const s=n.cote13||1,k=ease(clamp(T9/.5))*(1-ease(clamp((T9-1.6)/.5)));fixes?.(Q,0);mainD(Q,mix(.24,.05,k),mix(.90,1.14,k),mix(-.30,-.28,k));mainG(Q,-.20,.84,-.34);coudes(Q,1,-.3,.35);Q.try=s*.30*(1-k);Q.trx=.05*k-.1*(1-k);Q.clin=max(Q.clin,T9>.8&&T9<1.8?1:0);Q.bouche=T9>.45&&T9<.8?.45:.08+(T9>.8&&T9<2?.16*abs(sin(T9*9)):0);Q.sourcil=.6*k}
 const garde=['x','z','h','turn','haut','fixe','assis','siege','pieds','action','T0','fin','absent','voile','but','cible','phaseBut','glisse','cause','couche','wave','sourire','prises']
 const commencer=(n,k)=>veil(()=>{const r=roomNow,P=r&&(tablee13.place(r,3)||tablee13.place(r,2));if(!P){hush();say('Il n\u2019y a pas la place de cuisiner ici',2.4);return}
  const avant=Object.fromEntries(garde.map(q=>[q,n[q]])),jour=n.jour&&{dort:n.jour.dort,p:n.jour.p,rang:n.jour.rang,fixe:n.jour.fixe},porte=r.porte?.but;if(n.cause&&typeof finit==='function')finit(n.cause)
  const H={id:n.id,n,t:0,mot:()=>K.nomDe(n.id)+' retrousse ses manches pour la vaisselle.',pas(g){const L=conseils13[g];if(L)later(()=>{if(K.jeu?.hote===H&&K.jeu.pas[K.jeu.i]===g&&K.jeu.g?.t===undefined)K.jeu.mot=['« '+L[floor(rand()*L.length)]+' »',2.4]},900);if(g==='sale'){n.action='goute13';n.T0=n.T||0}else n.action='commis13'},
   actes:(k,e,agir)=>[['On goûte !',agir(()=>ensemble(n,k))],['Je l\u2019emporte',agir(()=>{aimer(n);dit7(n,dore7(mots13[n.id][1]),[['Merci',hush]])})]],
   fin(){H.fini=true;D13=null;Object.assign(n,avant,{wave:0});
    n.P&&(n.P.assis=avant.assis?1:0);if(n.jour&&jour){Object.assign(n.jour,jour);n.jour.pose9=null;n.jour.va=null;if(n.jour.solide){n.jour.solide.x=n.x;n.jour.solide.z=n.z}}if(typeof rangs==='object')rangs.n=-1;if(r.porte&&porte!==undefined)r.porte.but=porte}}
  Object.assign(n,{absent:false,voile:1,haut:0,fixe:true,assis:false,siege:0,pieds:null,but:null,cible:null,phaseBut:null,glisse:null,cause:null,vx:0,vz:0,reel:0,action:'commis13',couche:null,wave:0,prises:[true,true],T0:n.T||0});if(n.P)n.P.assis=0;if(n.jour)Object.assign(n.jour,{pose9:null,va:null,dort:false});D13={n,P,H,x:0}
  const c=foyers[foyerDe(n.id)]?.c??({taverne:0xa03c33,boulangerie:0xd98a2c,apothicaire:0x2f7f6a})[r.k]??0x2f6f8f;if(!K.cuisiner(k,{hote:H,lieu:{x:P.x,z:P.z,ry:PI,r,hote:n,c}})){H.fin();return}suivre(1)})
 let D13=null;const suivre=d=>{const o=D13;if(!o||!K.jeu||o.H.fini)return;const S=fournil13.la(),st=S?.station,moi=st==='sale'&&S.ou?S.ou.moi:null,but=moi!==null?moi>.2?moi-.72:moi+.74:st==='coupe'||st==='petrit'?-.30:st==='remue'||st==='sale'||st==='saute'||st==='dore'?.34:.74,v=clamp((but-o.x),-d*1.1,d*1.1);o.x+=d>=1?but-o.x:v;const n=o.n;n.cote13=but<0?-1:1;n.x=o.P.x-o.x;n.z=o.P.z-.05;n.h=PI-(but<0?-1:1)*.22;n.turn=n.h;n.reel=abs(v)/max(d,1e-3);n.auJoueur=0;if(n.jour?.solide){n.jour.solide.x=n.x;n.jour.solide.z=n.z+9}}
 {const v0=vieDuJour;vieDuJour=function(n,d){if(D13&&D13.n===n){suivre(d);return true}return v0(n,d)}}
 const aimer=n=>{const h=K.etat.h??={};if(h[n.id]===jour7())return;h[n.id]=jour7();K.garder();C.aimer(n.id,3)}
 const ensemble=(n,k)=>{const mot=mots13[n.id][1],fin=()=>{aimer(n);signal('cuisine',{k,ensemble:n.id})};if(RC[k].bol&&tablee13.diner(n,mot,()=>fin(),{plat:k})){K.moins(k);return}C.scene(n,mot,()=>{fin();K.manger(k)},{mot:'Bon appétit !'})}
 K.lignes=mots13
}
//@@ placard.js
'use strict'
const placard27={on:true,jeu:null,pose:[1.46,-.40,1.25],vue:[[.32,2.14,-2.30,.46,1.50,-.20],[1.02,1.66,-2.62,.72,1.24,-.45]],debout:[[.10,2.06,-4.10,.04,1.16,-.20],[1.50,1.62,-3.35,1.46,.80,-.45]]}
{
 const D=placard27,K=fourneaux12,RC=recettes12,G9=desserte27,dom=typeof document==='object'&&!!document.body&&typeof document.body.append==='function'&&typeof document.createElement==='function'&&!!document.createElement('div').append
 if(dom&&typeof depart==='object')depart.quand(()=>{if(typeof manette==='object')manette.plans.unshift(()=>S?.k&&S.but&&S.u>.6?S.cadre:null)})
 const {exp}=Math,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e1=new T.Euler(),MA=typeof mains27==='object'?mains27:null,chezSoi=()=>roomNow===rooms.logis&&!(typeof visite==='object'&&visite.active)
 const meuble=()=>nid.pose.find(o=>o.k==='desserte27'),liste=D.liste=()=>Object.keys(K.etat.p).filter(k=>RC[k]&&K.etat.p[k]>0).reverse()
 const ici=(o,x,z)=>{const c=cos(o.h),s=sin(o.h);return {x:home.x+o.x+x*c+z*s,z:home.z+o.z-x*s+z*c}}
 const bute=(p,e,F)=>F.some(q=>{let u=0,v=1;for(const [x,y,c,r] of [[p.x,e.x,q.x,q.w],[p.z,e.z,q.z,q.d]]){const d=y-x;if(abs(d)<1e-6){if(abs(x-c)>r)return false;continue}const i=(c-r-x)/d,j=(c+r-x)/d;u=max(u,min(i,j));v=min(v,max(i,j))}return u<v})
 const fixes=()=>solids.filter(q=>q.w&&q.w<3&&q.d<3&&abs(q.x-home.x)<home.w/2&&abs(q.z-home.z)<home.d/2&&!nidSolid.includes(q)).map(q=>({x:q.x,z:q.z,w:q.w+.16,d:q.d+.16})),perdu=(o,x,z,c,F,seul)=>{const e=ici(o,x,z);let n=bute(ici(o,c*D.pose[0],D.pose[1]),e,F)?2:0;if(!seul)for(let k=-6;k<=6;k++)if(bute(ici(o,k*.15,-.25),e,F))n+=.4;return n}
 const debout27=()=>clamp((1.15-(camera.aspect||1.6))/.6),vue27=i=>{const k=debout27();return D.vue[i].map((v,j)=>mix(v,D.debout[i][j],k))}
 const pas27=(o,c,v,F,seul)=>{let mieux=[0,0],note=1e9;for(const dz of seul?[0,.35,.7]:[0])for(const dx of [0,.35,-.35,.7,-.7,1.05,-1.05]){const n=perdu(o,(v[0]+dx)*c,v[2]+dz,c,F,seul)+.22*abs(dx)+.30*dz;if(n<note-1e-9){note=n;mieux=[dx,dz]}}return mieux}
 D.installer=()=>{if(meuble()||nid.stock.desserte27>0||!liste().length||!rooms.logis?.cotes||typeof placeMur9!=='function')return false
  const o={k:'desserte27',x:0,z:0,h:0,y:1.4},F=fixes();let mieux=null,note=9;for(const c of ['est','ouest']){if(!cotesDe9(home).includes(c))continue;const m=relever9(home,c),e=m.len/2;for(let u=-e;u<=e;u+=.05){poseMur9(o,home,c,u);o.y=hauteur9(o,home,c,m);if(!tientMur9(o,home,m))continue;const n=hypot(o.x-4.6,o.z-1.7)+abs(o.y-1.40)*3+min(...[1,-1].map(q=>perdu(o,D.vue[0][0]*q,D.vue[0][2],q,F)))*.5;if(n<note){note=n;mieux={...o}}}}
  if(!mieux){const r=nidR;nidR=home;mieux=placeMur9('desserte27',home);nidR=r}if(!mieux){nid.stock.desserte27=1;nidSave();return false}nid.pose.push(mieux);nidSave();return mieux}
 const formes=new Map(),forme=k=>{let m=formes.get(k);if(!m){const M=metier9(),g=new T.Group();RC[k].table(M);m=M.build(g,{cast:true});g.remove(m);m.geometry.computeBoundingSphere?.();formes.set(k,m)}return m}
 let garnie='',pose=[]
 const socle=()=>nidMeshes.find(g=>g.userData.nid?.k==='desserte27'&&g.parent)
 const vetir=D.vetir=()=>{const s=chezSoi()&&socle(),L=s?liste().slice(0,G9.places.length):[],cle=s?s.uuid+L.join():'';if(cle===garnie)return;garnie=cle;for(const p of pose)p.g.removeFromParent();pose=[];if(!s)return
  L.forEach((k,i)=>{const g=group(s,...G9.places[i]);g.add(forme(k));g.scale.setScalar(G9.echelle);g.rotation.y=.35*sin(i*2.1);g.userData.scenery=true;pose.push({k,g,i})})}
 {const f=nidBuild;nidBuild=function(...x){const r=f.apply(this,x),o=nidR===home&&den&&builtTown&&meuble();if(o){const n=solids.length,[w,e]=G9.creux,p=ici(o,0,-e/2),c=abs(sin(o.h))>.5;wall(p.x,p.z,c?e:w,c?w:e,false);nidSolid.push(...solids.slice(n))}garnie='';if(placard27.on)later(vetir,30);return r}}
 const porte={id:'desserte27',name:'Tes plats',get x(){const o=chezSoi()&&!D.jeu&&liste().length&&meuble();return o?ici(o,0,-1.02).x:-999},get z(){const o=meuble();return o?ici(o,0,-1.02).z:-999},facing:0,inside:true,reach:.86,open(){D.ouvrir()}};doors.push(porte);D.porte=porte
 const cadreDe=()=>D.jeu?.cadre,texte=(e,s)=>{e.textContent=s;e.hidden=!s}
 let S=null
 const caches=[],boite=new T.Box3(),trait=new T.Ray(),revenir=()=>{for(const g of caches.splice(0))g.visible=true}
 const degager=()=>{const s=S,o=s.o,W=(x,y,z)=>{const e=ici(o,x,z),q=toWorld(e.x,e.z);return V(q.x,y,q.z)},yeux=[0,1].map(i=>{const v=vue27(i);return W((v[0]+s.dec[i][0])*s.cote,v[1],v[2]+s.dec[i][1])}),buts=[]
  for(const x of [-.9,-.3,.3,.9])for(const y of [1.25,1.7,2.15])buts.push(W(x,y,-.25));for(const y of [.35,.8,1.5,1.9])buts.push(W(s.cote*D.pose[0],y,D.pose[1]))
  const gene=e=>boite.containsPoint(e)||buts.some(p=>{trait.origin.copy(e);const d=trait.direction.subVectors(p,e).length();trait.direction.divideScalar(d);const h=trait.intersectBox(boite,v1);return h&&h.distanceTo(e)<d-.12})
  for(const g of nidMeshes){const q=g.userData.nid;if(!q||q===o||!g.visible||['mur','plafond','tapis'].includes(nidGoods[q.k]?.kind))continue;boite.setFromObject(g);if(yeux.some(gene)){g.visible=false;caches.push(g)}}}
 D.ouvrir=(k=null)=>{const o=meuble();if(S||pastime||sheet||speech||!chezSoi()||!o||!liste().length)return false;hush();if(a.ride)dismount(a);clearInput();held=false
  const place=c=>ici(o,c*D.pose[0],D.pose[1]),libre=p=>abs(p.x-home.x)<home.w/2-.45&&abs(p.z-home.z)<home.d/2-.45&&!solids.some(q=>q.w?abs(p.x-q.x)<q.w+.30&&abs(p.z-q.z)<q.d+.30:hypot(p.x-q.x,p.z-q.z)<(q.r||0)+.30),cote=libre(place(1))?1:libre(place(-1))?-1:1
  S=D.jeu={t:0,k:null,u:0,but:0,o,cote,moi:place(cote),de:{x:a.x,z:a.z,h:a.h,yaw,pitch,ici:here},cam:null,vise:0,pousse:0,plat:null,mains:[0,1].map(()=>({P:V(),D:V(0,1,0),vers:V(0,0,-1),y:V(0,.45,.9),O:V(),Q:new T.Quaternion(),O1:V(),Q1:new T.Quaternion(),geste:'plat',plie:.8,paume:true,libre:false,la:false})),avant:held}
  pastime={kind:'desserte27',label:'',step:suivre,key(q){if(q==='leave')D.fermer();else if(q==='act')S.k?D.manger():D.choisir(liste()[S.vise]||liste()[0])},oeil,end(){D.fermer(true)}};hudKey='';{const F=fixes();S.dec=[pas27(o,S.cote,vue27(0),F),pas27(o,S.cote,vue27(1),F,true)]}degager();vetir();afficher();foley(700,1300,.05,.05);if(k)D.choisir(k);return true}
 D.choisir=k=>{if(!S||S.k||S.but)return false;const p=pose.find(p=>p.k===k);if(!p)return false;S.k=k;S.but=1;S.u=0;S.plat=p;p.g.updateWorldMatrix(true,false);S.o0=p.g.getWorldPosition(V());S.q0=p.g.getWorldQuaternion(new T.Quaternion());MA?.prendre(a);for(const q of S.mains)q.la=false;world.attach?.(p.g);foley(900,1700,.07,.06);tone(523,659,.10,'triangle',.05);afficher();return true}
 D.reposer=()=>{if(!S?.k||!S.but)return false;S.but=0;foley(700,400,.05,.05);afficher();return true}
 const finir=quoi=>{const k=S?.k;if(!k)return;S.garde=true;D.fermer();quoi(k)}
 D.manger=()=>finir(k=>K.manger(k));D.attabler=()=>finir(k=>K.poser(k))
 D.fermer=()=>{if(!S)return;const q=S;S=D.jeu=null;revenir();if(q.plat){q.plat.g.removeFromParent();garnie=''}MA?.lacher(a);a.mise9=null;a.mine9=null;if(pastime?.kind==='desserte27')pastime=null;hudKey='';document.body?.classList?.toggle?.('cuisine12c',false);q.cadre?.remove();vetir();yaw=q.de.yaw;pitch=q.de.pitch;for(const l of a.legs||[]){l.px=null;l.swing=null}a.cape?.reset?.()}
 const lisse=(x,but,k,d)=>x+(but-x)*(1-exp(-k*d))
 const suivre=d=>{if(!S)return;const s=S;s.t+=d;if(!chezSoi()||!liste().length){D.fermer();return}
  const w=toWorld(s.moi.x,s.moi.z),k9=1-exp(-9*d);a.x+=(w.x-a.x)*k9;a.z+=(w.z-a.z)*k9;a.prevX=a.x;a.prevZ=a.z;a.v=0;here=toTown(a.x,a.z);a.floor=ground(here.x,here.z);a.h+=angleDiff(gateAngle+s.o.h+s.cote*(s.k?.10:D.pose[2]),a.h)*k9
  const m=a.mise9??={},u=ease(clamp(s.u)),tend=s.k?sin(PI*clamp(s.u)):0,c=-s.cote;for(const [n,b] of [['rx',-.02-.07*tend],['ry',c*.30*tend],['tx',s.k?-.05*u:.02],['ty',c*(s.k?.34*(1-u):.22)+.04*sin(s.t*.9)],['tz',.05*sin(s.t*1.1)],['py',.004*sin(s.t*2)]])m[n]=lisse(m[n]||0,b,8,d);a.mine9=s.k?s.u>.8?(s.t*.18%1<.35?'regal':'sourire'):'surpris':'sourire'
  if(s.k){s.u=s.but?min(1,s.u+d/.62):max(0,s.u-d/.55);if(!s.but&&s.u<=0){const p=s.plat;p.g.removeFromParent();garnie='';s.k=null;s.plat=null;MA?.lacher(a);foley(520,260,.05,.08);vetir();afficher()}else porter()}
  else{const j=manche8();if(j.strength>.5){if(!s.pousse){s.pousse=1;const r=j.dir-yaw,X=sin(r),Y=cos(r),o0=pose[s.vise]||pose[0];let n=9,b=o0;for(const p of pose){const x=G9.places[p.i][0]-G9.places[o0.i][0],y=(G9.places[p.i][1]-G9.places[o0.i][1])*.9,e=x*X+y*Y,q=e+2.2*abs(x*Y-y*X);if(e>.05&&q<n){n=q;b=p}}s.clavier=true;if(b&&b.i!==s.vise){s.vise=b.i;foley(1100,700,.03,.04)}afficher()}}else if(j.strength<.3)s.pousse=0;for(const p of pose){const on=p.i===s.vise&&(s.clavier||pad27());p.g.position.y=G9.places[p.i][1]+(on?.018+.006*sin(s.t*6):0)}}}
 const pad27=()=>typeof manette==='object'&&manette.actif
 const porter=()=>{const s=S,p=s.plat,u=ease(clamp(s.u));a.body.updateWorldMatrix(true,false);v1.set(.012*sin(s.t*1.1),.335+.012*sin(s.t*2.2),-.535).applyMatrix4(a.body.matrixWorld);p.g.position.lerpVectors(s.o0,v1,u);p.g.position.y+=.13*sin(PI*u);a.body.getWorldQuaternion(q1);p.g.quaternion.copy(s.q0).slerp(q1,u);p.g.scale.setScalar(G9.echelle*mix(1,1.22,u))}
 const tendre=(p,d)=>{const s=S;if(!s?.k||!p.mains27)return;const b=q2.copy(p.body.getWorldQuaternion(q1)).invert(),P=v3.copy(s.plat.g.position);p.body.worldToLocal(P);const m=forme(s.k),r=min(.20,(m.geometry.boundingSphere?.radius||.18)*.82)*s.plat.g.scale.x
  for(let i=0;i<2;i++){const f=p.hands[i].f,q=s.mains[i];if(p.hands[i].perdu)continue;q.P.set(P.x+f*r*.78,P.y+.010,P.z+.030);q.D.set(-f*.34,1,-.12);q.vers.set(-f*.46,.05,-1);MA.chercher(p.hands[i].shoulder.position,v2.set(f*.88,-.60,.10),f,q);if(!q.la){q.la=true;q.O1.copy(p.hands[i].hand.position);q.Q1.copy(p.hands[i].b.fist.quaternion)}const w=1-exp(-d*13);q.O1.lerp(q.O,w);q.Q1.slerp(q.Q,w);MA.poser(p,i,q.O1,q.Q1,q.pole?q.pole.toArray():[f*.88,-.60,.10],d);MA.plier(p.mains27[i].m,s.u<.35?'ouvre':'plat',1-exp(-d*14))}}
 if(typeof tenir==='function'){const t0=tenir;tenir=(p,d)=>{t0(p,d);if(p===a&&S&&MA)tendre(p,d||1/60)}}
 const D9=(s,k,i)=>s.dec?i===0?s.dec[k][0]:i===2?s.dec[k][1]:i===3?s.dec[k][0]*.22*(1-debout27()):0:0
 const oeil=()=>{if(!S||sheet)return false;const s=S,o=s.o,q9=s.k?ease(clamp(s.u)):0,V0=vue27(0),V1=vue27(1),but=V0.map((v,i)=>mix(v+D9(s,0,i),V1[i]+D9(s,1,i),q9)*(i%3?1:s.cote));s.cam=s.cam?s.cam.map((v,i)=>lisse(v,but[i],5,1/60)):but.map((v,i)=>i===2?v-.5:v);const [x,y,z,X,Y,Z]=s.cam,e=ici(o,x,z),q=ici(o,X,Z),E=toWorld(e.x,e.z),Q=toWorld(q.x,q.z);camera.position.set(E.x,y,E.z);camera.lookAt(Q.x,Y,Q.z);return true}
 const sous=(X,Y)=>{let k=null,d=1e9;for(const p of pose){p.g.updateWorldMatrix(true,false);v1.set(0,.05,0).applyMatrix4(p.g.matrixWorld).project(camera);const x=(v1.x+1)/2*innerWidth,y=(1-v1.y)/2*innerHeight,e=hypot(x-X,y-Y);if(e<d){d=e;k=p.k}}return d<max(54,innerHeight*.14)?k:null}
 D.sous=sous;if(dom)document.addEventListener('pointerdown',e=>{if(!S||e.target!==R.domElement||speech)return;e.stopImmediatePropagation();e.preventDefault();if(S.k){if(S.u>.9)D.reposer();return}const k=sous(e.clientX,e.clientY);if(k)D.choisir(k)},true)
 const afficher=()=>{if(!dom||!S)return;const s=S;document.body.classList.toggle('cuisine12c',true);if(!s.cadre){s.cadre=make('div','fini13c placard27');s.cadre.id='cuisine12';document.body.append(s.cadre)}const bas=make('div','bas13c');s.cadre.replaceChildren(bas)
  if(!s.k||!s.but){const n=liste().length,p=make('p','mot27',s.k?'':(s.clavier||pad27())&&pose[s.vise]?RC[pose[s.vise].k].nom:n>1?'Touche le plat qui te fait envie':'Touche ton plat');p.hidden=!p.textContent;bas.append(p);return}
  const k=s.k,n=K.etat.p[k],f=make('div','carte13c'),b=make('div','actes13c'),e=K.etat.m[k]||0;b.append(button('Le manger',D.manger,'gold'),button('Sur ma table',D.attabler),button('Le reposer',D.reposer));b.lastChild.dataset&&(b.lastChild.dataset.retour='1');f.append(make('small','',n>1?'Il t\u2019en reste '+n:'Le dernier'),make('strong','',RC[k].nom),make('p','',C27(RC[k].mot)),b);f.dataset.e=e;bas.append(f)}
 const C27=x=>typeof courrier12==='object'&&courrier12.fr?courrier12.fr(x):x
 listeners.push((name,e)=>{
  if(name==='town'&&e?.open&&!den)D.installer()
  else if(name==='room'&&e?.k==='logis'){if(D.installer()&&den)nidBuild();vetir()}
  else if(name==='draw'&&chezSoi()&&!S&&!K.jeu){const n=K.etat.p;if(!D.essai&&!meuble()&&!pastime&&!sheet&&den&&liste().length){D.essai=true;if(D.installer()){nidBuild();say('Une desserte, près du feu : tes plats t\u2019y attendent',3)}}if(D.vu!==(D.vu=Object.keys(n).join()+(socle()?.uuid||'')))vetir()}})
 {const avant=panes.besace;panes.besace=(body,cta)=>{const P=liste().map(k=>'plat_'+k);if(!P.length)return avant(body,cta);const L=[...P,...Object.keys(bag)],de=k=>k.startsWith('plat_')?RC[k.slice(5)]:null;if(!L.includes(trying))trying=L[0]
   body.className='grid';body.replaceChildren(...L.map(k=>{const o=de(k),b=make('button','ware'+(k===trying?' on':'')+(!o&&tasted.has(k)?' mine':''));b.type='button';b.setAttribute('aria-pressed',String(k===trying));b.append(o?K.photo(o.k):R.software||typeof HTMLCanvasElement!=='function'?make('i','swatch',foods[k].name[0]):still('mets',k),make('span','',o?o.nom:foods[k].name),make('small','','× '+(o?K.etat.p[o.k]:bag[k])));b.onclick=()=>{trying=k;foley(1300,700,.1,.08);const top=body.scrollTop;renderSheet();body.scrollTop=top};return b}))
   const o=de(trying);$('#sheetNote').textContent='« '+(o?o.mot:foods[trying].word)+' » '+(o?'Cuisiné par tes soins.':bagSize()+' sur '+bagRoom+' dans la besace.');cta.hidden=false;cta.disabled=false;cta.textContent=!o&&foods[trying].drink?'Boire':'Manger';cta.onclick=()=>{const k=trying;closeSheet();if(k.startsWith('plat_')){K.manger(k.slice(5));showBag();return}if(!eat(k))return;bag[k]--;if(!bag[k])delete bag[k];saveBag()}}
  const montre=showBag;showBag=function(){montre();if(bagButton&&liste().length)bagButton.hidden=false}}
}
//@@ recit-textes.js
'use strict'
const recit9=(()=>{
 const R9={},tenue=(armure,heaume,cimier,cape,ecu,lame,blason)=>({armure,heaume,cimier,cape,ecu,lame,blason})
 R9.chapitres=[
  {nom:'Les mains vides',ou:'Le parvis',fin:'Une arme rouillée, des gants, et un nom dans le registre.'},
  {nom:'L\u2019école de Dame Brune',ou:'Les Lices',fin:'Un plastron, des jambières, une cape. Et des bleus.'},
  {nom:'Le quai des coups bas',ou:'Le port',fin:'Un casque avec une bosse, un couvercle de baril, et un chien.'},
  {nom:'Une porte à soi',ou:'La rue des Bannières',fin:'Une clef. Elle grince, et c\u2019est la tienne.'},
  {nom:'Le tournoi',ou:'La grande arène',fin:'Une coupe, un secret, et une école à tenir.'}]
 const tout={gants:1,plastron:1,jambes:1,casque:1,ecu:1,cape:1,cimier:1}
 R9.rivaux={
  colin:{nom:'Colin Paille-au-Nez',titre:'Valet de ferme',mot:'Il voulait venir avec une fourche',tenue:tenue('acier','rond','eventail','aurore','rond','claire','forge'),pieces:{},arme:'hands',etat:0,mains:true,hesite:11,force:.24,manner:{speed:.86,calm:1.75,guard:.5,rush:.12,coeur:.4,wit:0},souffle:1,arene:'all',heure:'or',prix:10,conseil:'Ramasse une arme d\u2019abord. Ensuite, touche Frappe trois fois.'},
  perrette:{nom:'Perrette Manche-à-Balai',titre:'Balayeuse des gradins',mot:'Elle vient de finir le sable',tenue:tenue('bronze','rond','eventail','tournoi','rond','claire','forge'),pieces:{gants:1},arme:'spear',etat:0,force:.32,manner:{speed:.9,calm:1.5,guard:.7,rush:.15,far:2.7,coeur:.45,gout:{fauche:2.4}},souffle:1,arene:'all',heure:'midi',prix:15,conseil:'Sa lance est longue. Colle-toi à elle, et elle ne sait plus quoi en faire.'},
  ronce1:{nom:'Ronce',titre:'Vient d\u2019arriver, comme toi',mot:'Même route, mêmes poches vides',tenue:tenue('jade','barbute','eventail','foret','rond','claire','renard'),pieces:{gants:1},arme:'sword',etat:0,force:.4,manner:{speed:1.02,calm:1.35,guard:.75,rush:.35,coeur:.7,gout:{revers:1.6}},souffle:1,arene:'x',heure:'or',prix:15,conseil:'Elle s\u2019emballe. Bloque son premier coup, puis réponds.'},
  josse:{nom:'Josse Trois-Fois',titre:'Élève depuis neuf ans',mot:'Il dit tout trois fois, et le fait aussi',tenue:tenue('bronze','rond','blanc','levant','rond','claire','soleil'),pieces:{gants:1,ecu:1},arme:'sword',etat:1,force:.5,manner:{speed:.98,calm:1.25,guard:.9,rush:.3,coeur:.5},souffle:1,arene:'all',heure:'midi',prix:20,conseil:'Toujours trois coups. Compte, puis frappe.'},
  taloche:{nom:'Mère Taloche',titre:'Paix et ordre à la taverne',mot:'Trente ans de métier, dix doigts',tenue:tenue('rose','rond','eventail','pourpre','rond','claire','forge'),pieces:{gants:1,jambes:1},arme:'hands',etat:1,nue:true,force:.6,manner:{speed:1.06,calm:1.1,guard:1,rush:.3,grapple:.6,ruse:'etreinte',coeur:.95},souffle:2,arene:'all',heure:'soir',prix:20,conseil:'Ne la laisse pas t\u2019attraper. Garde ta distance, et touche Bloquer quand l\u2019anneau s\u2019allume.'},
  adhemar:{nom:'Sire Adhémar de Courte-Bourse',titre:'Noble, à crédit',mot:'Admire le plastron, il n\u2019est pas fini de payer',tenue:tenue('argent','bec','ailes','givre','ecu','mer','croix'),pieces:{gants:1,plastron:1,ecu:1,cape:1},arme:'sword',etat:2,force:.62,manner:{speed:1,calm:1.12,guard:1.2,rush:.3,coeur:.3,ruse:'riposte'},souffle:1,arene:'z',heure:'matin',prix:20,conseil:'Il se cache derrière son écu. Un coup de pied, et il s\u2019ouvre.'},
  ronce2:{nom:'Ronce',titre:'L\u2019autre élève de Dame Brune',mot:'On dirait deux théières',tenue:tenue('jade','barbute','eventail','foret','rond','claire','renard'),pieces:{gants:1,plastron:1,jambes:1},arme:'sword',etat:1,force:.64,manner:{speed:1.08,calm:1.12,guard:.9,rush:.55,coeur:.75,gout:{revers:1.8,plongeant:1.3}},souffle:2,arene:'x',heure:'or',prix:25,conseil:'Elle revient toujours du même côté. Bloque, puis fauche.'},
  loic:{nom:'Loïc Tape-Dur',titre:'Docker du quai',mot:'Il pose les caisses, pas les questions',tenue:tenue('ebene','viking','cornes','foret','viking','claire','forge'),pieces:{gants:1,plastron:1},arme:'hammer',etat:1,force:.78,manner:{speed:.9,calm:1.12,guard:.8,rush:.4,coeur:.85,ruse:'tonnerre',gout:{appuye:1.5}},souffle:2,arene:'marche',heure:'midi',prix:25,conseil:'Son marteau est lent. Écarte-toi, puis frappe pendant qu\u2019il le relève.'},
  riffaud:{nom:'Riffaud',titre:'L\u2019aîné, de trois minutes',mot:'On est deux',tenue:tenue('bronze','rond','cornes','nuit','targe','braise','renard'),pieces:{gants:1,jambes:1},arme:'axe',etat:1,force:.42,manner:{speed:1,calm:1.35,guard:.7,rush:.4,coeur:.6},souffle:0,arene:'marche',heure:'soir',prix:35,camps:['riffaud','raffut'],conseil:'Garde-les tous les deux devant toi. Le premier qui tombe te rend un peu de souffle.'},
  raffut:{nom:'Raffut',titre:'Le cadet, il s\u2019en plaint',mot:'On est plusieurs, même',tenue:tenue('bronze','rond','cornes','nuit','targe','braise','renard'),pieces:{gants:1,jambes:1},arme:'sword',etat:1,force:.38,manner:{speed:1.05,calm:1.45,guard:.6,rush:.5,coeur:.5},souffle:0},
  murene:{nom:'La Murène',titre:'Marchandises sans questions',mot:'Elle n\u2019élève jamais la voix',tenue:tenue('email','loup','flamme','nuit','targe','mer','renard'),pieces:{gants:1,plastron:1,jambes:1,cape:1},arme:'spear',etat:2,force:.8,manner:{speed:1.1,calm:1.02,guard:1,rush:.4,far:2.76,coeur:.4,ruse:'estoc',gout:{appuye:1.4}},souffle:2,arene:'pont',heure:'vepres',prix:30,conseil:'Elle pique de loin. Passe sous la lance, ou pousse-la dans le vide.'},
  ronce3:{nom:'Ronce',titre:'Ta rivale, et elle y tient',mot:'Son casque n\u2019a pas de bosse, lui',tenue:tenue('jade','barbute','eventail','foret','rond','mer','renard'),pieces:{gants:1,plastron:1,jambes:1,casque:1,ecu:1},arme:'sword',etat:2,force:.84,manner:{speed:1.12,calm:1,guard:1,rush:.6,coeur:.8,ruse:'glisse',gout:{revers:1.8,fauche:1.3}},souffle:2,arene:'z',heure:'soir',prix:30,conseil:'Elle frappe, puis recule. Avance dès qu\u2019elle recule.'},
  cornebique:{nom:'Père Cornebique',titre:'Gardien de chèvres et de portes',mot:'Pousse-toi, il arrive',tenue:tenue('viking','viking','cornes','foret','viking','claire','forge'),pieces:{...tout,cape:0},arme:'axe',etat:1,force:.84,manner:{speed:1.1,calm:1,guard:.8,rush:1,coeur:1,ruse:'charges'},souffle:2,arene:'all',heure:'matin',prix:30,conseil:'Il fonce tout droit, comme ses chèvres. Bloque de face, ou écarte-toi.'},
  ysengrine:{nom:'Dame Ysengrine',titre:'Fait peur, sur commande',mot:'Elle fait aussi les anniversaires',tenue:tenue('noir','noir','flamme','nuit','noir','obsidienne','renard'),pieces:tout,arme:'axe',etat:2,force:.94,manner:{speed:1.14,calm:.98,guard:1,rush:.7,coeur:.6,ruse:'tournoie',gout:{appuye:1.5,fauche:1.4}},souffle:2,arene:'x',heure:'vepres',prix:35,conseil:'Elle tourne autour de toi. Reste face à elle, et laisse-la venir.'},
  saisie:{nom:'Maître Saisie',titre:'Huissier, le matin',mot:'Il a un papier pour ça',tenue:tenue('ebene','droit','couronne','echiquier','ecu','claire','rempart'),pieces:{...tout,cimier:0},arme:'hammer',etat:2,force:.84,manner:{speed:1,calm:1.15,guard:1,rush:.4,coeur:.6},souffle:1,arene:'all',heure:'midi',prix:45,camps:['saisie','reprise'],allie:'ronce2v2',conseil:'Laisse Ronce occuper l\u2019un. L\u2019autre est pour toi.'},
  reprise:{nom:'Maître Reprise',titre:'Huissier, l\u2019après-midi',mot:'Il a une copie du papier',tenue:tenue('ebene','droit','couronne','echiquier','ecu','claire','rempart'),pieces:{...tout,cimier:0},arme:'sword',etat:2,force:.84,manner:{speed:1.05,calm:1.15,guard:1,rush:.5,coeur:.6},souffle:1},
  grippesou:{nom:'Enguerrand Grippe-Sou',titre:'Propriétaire de presque tout',mot:'Cette rue est à lui. Ce duel aussi',tenue:tenue('or','droit','dore','hermine','ecu','rosee','croix'),pieces:tout,arme:'sword',etat:2,force:.86,manner:{speed:1.06,calm:1,guard:1.2,rush:.35,coeur:.35,wit:.6,ruse:'patience'},souffle:2,arene:'z',heure:'or',prix:50,conseil:'Il attend ton coup dans le vide. Ne frappe que tout près.'},
  blanchefleur:{nom:'Blanchefleur de Haute-Tour',titre:'Première au tableau',mot:'Elle s\u2019excuse avant chaque coup',tenue:tenue('neige','bec','ailes','hermine','ecu','rosee','croix'),pieces:tout,arme:'sword',etat:2,force:.88,manner:{speed:1.1,calm:.98,guard:1.15,rush:.4,coeur:.45,wit:.7,ruse:'riposte',gout:{plongeant:1.4}},souffle:2,arene:'all',heure:'midi',prix:50,conseil:'Après chaque parade, elle répond. Attends sa réponse, puis frappe.'},
  boniface:{nom:'Frère Boniface',titre:'Moine, main lourde',mot:'Que la paix soit avec ton casque',tenue:tenue('croise','croise','blanc','hermine','croise','rosee','rempart'),pieces:tout,arme:'hammer',etat:2,force:1,manner:{speed:.98,calm:1.02,guard:1.1,rush:.4,coeur:.9,wit:.6,ruse:'enfonce',gout:{appuye:1.6}},souffle:2,arene:'z',heure:'or',prix:55,conseil:'Ne reste pas derrière ton écu, il l\u2019enfonce. Esquive son marteau.'},
  ronce4:{nom:'Ronce',titre:'Ta rivale, depuis le premier jour',mot:'Cette fois, elle est prête',tenue:tenue('jade','barbute','eventail','foret','rayon','mer','renard'),pieces:tout,arme:'sword',etat:2,force:.96,manner:{speed:1.16,calm:.94,guard:1.1,rush:.65,coeur:.85,wit:.7,ruse:'feinte',gout:{revers:1.8,plongeant:1.4},learns:true},souffle:2,arene:'x',heure:'or',prix:60,conseil:'Elle connaît tes habitudes. Change-les.'},
  galeran:{nom:'Messire Galéran',titre:'Quarante-deux combats, zéro défaite',mot:'Il a aussi gagné aux dés',tenue:tenue('or','lion','dragon','levant','rayon','braise','soleil'),pieces:tout,arme:'sword',etat:2,force:.91,manner:{speed:1.14,calm:1.04,guard:1.2,rush:.45,coeur:.7,wit:.85,ruse:'toutes'},souffle:2,arene:'all',heure:'or',prix:120,conseil:'Il change de manière au milieu du combat. Change aussi.'},
  veilleur:{nom:'Le Veilleur',titre:'Personne n\u2019a vu son visage',mot:'La nuit, l\u2019arène est à lui',tenue:tenue('ebene','crane','flamme','nuit','noir','obsidienne','rempart'),pieces:tout,arme:'sword',etat:2,force:.99,manner:{speed:1.16,calm:.93,guard:1.15,rush:.55,coeur:.65,wit:1,ruse:'toutes',learns:true},souffle:2,arene:'all',heure:'vepres',prix:0,conseil:'Bloquer, c\u2019est bien. Bloquer au dernier moment, c\u2019est mieux.'},
  nouveau:{nom:'Quelqu\u2019un',titre:'',mot:'',tenue:tenue('bronze','rond','eventail','tournoi','rond','claire','forge'),pieces:{},arme:'hands',etat:0,force:.24,manner:{},souffle:1},
  ronce2v2:{nom:'Ronce',titre:'De ton côté, pour une fois',mot:'Sans rancune',tenue:tenue('jade','barbute','eventail','foret','rond','mer','renard'),pieces:{...tout,cimier:0},arme:'sword',etat:2,force:.78,manner:{speed:1.1,calm:1.25,guard:1.15,rush:.45,coeur:.75},souffle:1}}
 R9.visages={
  'Colin Paille-au-Nez':{peau:.9,ton:-.3,tete:'ronde',joues:.5,nez:'bouton',oeil:'ecarquilles',iris:0x7ac0e8,sourcil:'courts',bouche:'simple',oreilles:'decollees',taches:'rousseur',cheveux:4,coupe:'bol',barbe:'non',cheveuxC:0xe0bd62,parure:'plume',parureC:0xe8cf7a},
  'Perrette Manche-à-Balai':{peau:1.8,tete:'poire',joues:.4,nez:'patate',nezT:-.2,oeil:'plisses',oeilT:.4,iris:0x8a5420,sourcil:'epais',bouche:'boudeuse',taches:'legeres',cheveux:2,coupe:'vagues',barbe:'non',cheveuxC:0x7a4a2a,parure:'bandeau',parureC:0xd85a90},
  'Ronce':{peau:1.3,ton:.2,tete:'coeur',joues:-.2,menton:.2,nez:'retrousse',oeil:'felins',oeilT:.35,iris:0x3f9a52,sourcil:'releves',bouche:'travers',taches:'rousseur',cils:'longs',cicatrices:[['arcade',1,.7]],cheveux:6,coupe:'criniere',barbe:'non',cheveuxC:0x9a3a1c,pointes:0xc8622a},
  'Josse Trois-Fois':{peau:2,tete:'longue',joues:-.4,nez:'long',oeil:'ronds',iris:0x8f8a2c,sourcil:'arques',bouche:'rieuse',oreilles:'decollees',cheveux:2,coupe:'cote',barbe:'moustache',cheveuxC:0x5a3522},
  'Mère Taloche':{peau:1.5,ton:-.6,tete:'large',joues:.9,machoire:.5,nez:'epate',oeil:'plisses',oeilT:.4,iris:0x2f86d4,sourcil:'broussailleux',bouche:'large',rides:'marquees',fard:'joues',fardC:0xd8443a,cheveux:7,coupe:'boucle',barbe:'non',cheveuxC:0xb9b4ae,parure:'bandeau',parureC:0xa82a2a},
  'Sire Adhémar de Courte-Bourse':{peau:.4,tete:'longue',menton:-.4,nez:'aquilin',nezT:.5,oeil:'endormis',oeilT:.4,iris:0x74869c,sourcil:'fins',bouche:'coeur',grain:'levre',cheveux:4,coupe:'anglaises',barbe:'mouche',cheveuxC:0xd9a648},
  'Loïc Tape-Dur':{peau:2.8,tete:'carree',machoire:.8,nez:'casse',oeil:'petits',oeilT:.5,iris:0x2f86d4,sourcil:'mono',bouche:'large',boucles:'anneau',oreilles:'chou',cheveux:0,coupe:'ras',barbe:'favoris',cheveuxC:0x2c1c14},
  'Quelqu\u2019un':{peau:.9,tete:'ronde',joues:.3,nez:'bouton',oeil:'ecarquilles',iris:0x8a5420,sourcil:'courts',bouche:'simple',oreilles:'decollees',cheveux:1,coupe:'ras',barbe:'non',cheveuxC:0x4a2f1c},
  'Riffaud':{peau:1.2,tete:'anguleuse',nez:'pointu',oeil:'malicieux',oeilT:.5,iris:0xc8882a,sourcil:'flammes',bouche:'travers',cicatrices:[['nez',1,.6]],cheveux:3,coupe:'crete',barbe:'guidon',cheveuxC:0xb5401f},
  'Raffut':{peau:1.2,tete:'anguleuse',nez:'pointu',oeil:'malicieux',oeilT:.5,iris:0xc8882a,sourcil:'tombants',bouche:'boudeuse',cicatrices:[['nez',-1,.6]],cheveux:3,coupe:'crete',barbe:'fourchue',cheveuxC:0xb5401f},
  'La Murène':{peau:3.2,tete:'anguleuse',joues:-.6,nez:'droit',oeil:'percants',oeilT:.45,iris:0x9ad0f0,sourcil:'droits',bouche:'fine',levres:0x3a1a22,fard:'ombre',fardC:0x2f7a8a,cils:'ailes',boucles:'anneaux',cheveux:0,coupe:'mouille',barbe:'non',cheveuxC:0x141a2a,meches:0x2aa8d8,partMeches:-.3},
  'Père Cornebique':{peau:1.6,ton:-.4,tete:'poire',joues:.3,nez:'patate',nezT:.4,oeil:'ecarquilles',iris:0xd8b030,pupille:'losange',sourcil:'broussailleux',bouche:'rieuse',oreilles:'pointues',rides:'marquees',cheveux:8,coupe:'chauve',barbe:'bouc',cheveuxC:0xf4f1ea},
  'Dame Ysengrine':{peau:.7,tete:'anguleuse',machoire:.2,nez:'droit',oeil:'farouches',oeilT:.45,iris:0xd8b030,sourcil:'fendus',bouche:'fine',peinture:'griffes',peintureC:0x1c1a1e,cils:'ailes',cicatrices:[['griffes',1,.5]],cheveux:7,coupe:'crete',barbe:'non',cheveuxC:0xb9b4ae,pointes:0x3a3a44},
  'Maître Saisie':{peau:.8,tete:'longue',joues:-.5,nez:'long',oeil:'fatigues',iris:0x74869c,sourcil:'droits',bouche:'fine',cheveux:0,coupe:'bol',barbe:'carree',cheveuxC:0x16120f},
  'Maître Reprise':{peau:.8,tete:'longue',joues:-.5,nez:'long',oeil:'fatigues',iris:0x74869c,sourcil:'tombants',bouche:'fine',cheveux:0,coupe:'bol',barbe:'pointue',cheveuxC:0x16120f},
  'Enguerrand Grippe-Sou':{peau:.6,ton:.5,tete:'poire',joues:.7,menton:.5,nez:'aquilin',nezT:.3,oeil:'petits',oeilT:.5,iris:0x1f6a5a,sourcil:'fins',bouche:'fine',rides:'legeres',boucles:'perle',cheveux:7,coupe:'tonsure',barbe:'pointue',cheveuxC:0x6e6a68},
  'Blanchefleur de Haute-Tour':{peau:.1,ton:-.5,tete:'ovale',nez:'petit',oeil:'grands',iris:0x8a4fc4,sourcil:'arques',bouche:'coeur',levres:0xd0506a,cils:'longs',grain:'joue',cheveux:8,coupe:'degrade',barbe:'non',cheveuxC:0xf4f1ea,parure:'perles'},
  'Frère Boniface':{peau:1.9,ton:-.5,tete:'large',joues:1,nez:'patate',nezT:.3,oeil:'doux',iris:0x8a5420,sourcil:'naturels',bouche:'rieuse',cheveux:2,coupe:'tonsure',barbe:'pleine',cheveuxC:0x6b3f22},
  'Messire Galéran':{peau:2.2,tete:'carree',menton:.6,machoire:.3,nez:'droit',oeil:'amande',iris:0xd8b030,sourcil:'droits',bouche:'simple',cheveux:4,coupe:'vagues',barbe:'royale',cheveuxC:0xd9a648,parure:'laurier',metalC:0xd9a441},
  'Le Veilleur':{peau:3,tete:'ovale',nez:'droit',oeil:'amande',oeilT:.2,iris:0x3a2418,sourcil:'droits',bouche:'simple',rides:'legeres',cicatrices:[['arcade',-1,.8]],cheveux:0,coupe:'arriere',barbe:'non',cheveuxC:0x241812,meches:0xb9b4ae,partMeches:-.7}}
 R9.porte={z:36.9,eudes:[1.75,35.9],aubin:[-1.75,35.7]}
 const tableau=[['clarisse',-4.7,72.3,-.5]]
 const sentier=[29.6,22.9],camPorte=[.05,2.5,29.9,0,1.5,37],camGarde=[.05,2.2,30.2,0,1.25,36.4]
 R9.pas=[
 {id:'miroir',ch:1,t:'miroir',but:'Choisis ton visage et ton nom'},
 {id:'arrivee',ch:1,t:'film',but:'Arrive à Heaumebourg',place:[...sentier,-2.18],dit:[
  ['','Heaumebourg. On dit qu\u2019ici un nom se gagne en une journée, et se perd en un coup de marteau.',{cam:[33,2.6,17.6,22,1.75,31],marche:[25.4,27]}],
  ['','Toi, tu arrives dans la barque d\u2019un pêcheur, puis à pied. Sans arme, sans casque, et sans une pièce.',{cam:'toi'}],
  ['','Tes affaires sont au fond d\u2019une rivière, avec le cheval du voisin. Le cheval va bien.',{cam:'pieds'}]]},
 {id:'porte',ch:1,t:'va',but:'Suis le sentier jusqu\u2019à la porte de la ville',ou:[.4,34.1,2.6]},
 {id:'garde',ch:1,t:'film',but:'Parle au garde',rival:'colin',poste:[-2.2,31.4],dit:[
  ['garde2','Halte ! \u2026 Ah, tu es en braies.',{cam:camGarde,marche:[.05,33.5]}],
  ['garde2','On me dit : « Eudes, surveille la porte. » On ne me dit jamais quoi faire des gens en braies.',{cam:'lui',choix:[['J\u2019ai tout perdu dans la rivière','Même les chaussettes ? \u2026 Condoléances.'],['C\u2019est la mode, chez moi','Ah. Il doit faire bon, chez toi.']]}],
  ['garde2','Sans arme et sans nom, la ville reste fermée. Vois ça avec Aubin.',{cam:camGarde}],
  ['aubin','Avis à tous : nul n\u2019entre à Heaumebourg sans un combat gagné ! C\u2019est écrit là, sous la tache de miel.',{cam:'lui'}],
  ['aubin','Colin attend un adversaire depuis ce matin. Il n\u2019a pas d\u2019arme non plus, vous allez bien vous entendre.',{cam:[-4.1,1.5,34.4,-2.2,1.0,31.4]}],
  ['aubin','Sur le sable traînent toujours deux ou trois vieilleries. Ce que tu tiens à la fin est à toi.',{cam:'lui'}]]},
 {id:'colin',ch:1,t:'combat',rival:'colin',but:'Rejoins Colin devant l\u2019arène',ou:[-2.2,31.4,2.7],dit:[
  ['rival','C\u2019est toi, mon adversaire ? Oh non\u2026 enfin, oh oui.'],
  ['rival','Je voulais venir avec une fourche. Ma mère en a besoin pour les foins.']],
  perdu:'Pardon, ça va ? On recommence, je ne le dirai à personne.'},
 {id:'arme',ch:1,t:'arme',but:'Garde ta première arme'},
 {id:'ouverte',ch:1,t:'film',but:'Retourne à la porte',place:[.3,33.6,3.14],dit:[
  ['aubin','Avis à tous ! Un nouveau nom au registre : {nom} !',{geste:'joie'}],
  ['garde2','C\u2019est ouvert. Attention à la marche, tout le monde la rate.',{acte:'barriere',cam:camPorte}],
  ['','La ville est à toi. Enfin, la rue, c\u2019est un début.',{cam:[.6,2.6,34,.4,2.3,48,50]}]]},
 {id:'rencontre',ch:1,t:'film',but:'Entre dans la ville',ou:[1.5,41.6,2.8],rival:'ronce1',poste:[.9,44.6],tenue:{pieces:{},arme:'hands'},dit:[
  ['rival','Des braies. Ne dis rien : toi aussi, la rivière ?'],
  ['rival','Moi, c\u2019est Ronce. J\u2019ai fait la même route ce matin, avec les mêmes poches.'],
  ['rival','Le Grand Tournoi arrive, et il n\u2019y a qu\u2019un nom sur la coupe. Ce sera le mien, sans rancune ?',{choix:[['Sans rancune','Parfait, j\u2019ai faim. À plus tard, Braies-au-Vent.'],['On verra bien','Oh, toi, je vais t\u2019aimer. À plus tard, Braies-au-Vent.']]}],
  ['','Elle a faim, et toi aussi. La boulangerie sent très bon.',{acte:'part'}]]},
 {id:'brioche',ch:1,t:'service',quoi:'brioche',a:'perrine',but:'Trouve un coup de main à donner chez Perrine, la boulangère',dit:[
  ['perrine','Des bras libres ! \u2026 Et des jambes, à ce que je vois.'],
  ['perrine','Cette brioche doit être sur le quai avant que la capitaine s\u2019impatiente. Tu la portes, tiède ?']],
  apres:[['maelle','Montre tes mains\u2026 Aïe. Garin vend des gants, sur la place : dis-lui que je t\u2019envoie.']]},
 {id:'gants',ch:1,t:'achat',quoi:'gants',prix:30,a:'garin',but:'Achète des gants à Garin, le forgeron',dit:[
  ['garin','Hm.'],
  ['garin','Des mains nues, ça finit en doigts perdus.'],
  ['garin','Ces gants ont déjà servi. Leur ancien maître a encore tous ses doigts.']],
  apres:[['garin','Ferme le poing. \u2026 Hm.',{cam:'toi',geste:'joie'}],['','De la part de Garin, c\u2019est un discours.',{cam:'toi'}],['garin','Dehors, une dame avec un balai te cherche. Elle n\u2019a pas l\u2019air de rire.']]},
 {id:'perrette',ch:1,t:'combat',rival:'perrette',but:'Perrette te cherche sur la place, balai en main',ou:[8.6,68.7,2.5],dit:[
  ['rival','C\u2019est toi qui m\u2019as laissé toute cette paille sur le sable ?'],
  ['rival','Vingt minutes, j\u2019ai balayé ! On va régler ça à la lance.']],
  perdu:'Et maintenant, tu as des traces de sable partout. Debout, on recommence.',
  gagne:[['rival','Bon. Tu te bats mieux que tu ne ranges.'],['rival','La rousse de la fontaine demande après toi. Elle tient une épée, maintenant.']]},
 {id:'ronce1',ch:1,t:'combat',rival:'ronce1',but:'Ronce t\u2019attend près de la fontaine',ou:[2.4,61.9,2.5],dit:[
  ['rival','Des gants ! On devient chic.'],
  ['rival','Un grand type n\u2019avait plus besoin de son épée, enfin, plus maintenant. On essaie ?']],
  perdu:'Relève-toi. Je ne vais pas raconter que j\u2019ai battu quelqu\u2019un d\u2019assis.',
  gagne:[['rival','Pff, la lumière. J\u2019avais la lumière dans les yeux.'],['rival','Dame Brune prend un élève aux Lices, un seul. Alors moi, j\u2019y vais en courant.',{acte:'part'}]]},
 {id:'brune',ch:2,t:'parle',a:'brune',but:'Va voir Dame Brune, la maîtresse d\u2019armes, aux Lices',dit:[
  ['brune','Des bras en guimauve et des pieds de canard. J\u2019ai vu pire, une fois.'],
  ['brune','Ronce est arrivée avant toi, de trois pas. Je vous prends tous les deux, vous m\u2019userez moins vite.'],
  ['brune','Trois passes à la quintaine. Rapporte-moi trois points, et on parlera d\u2019armes.']]},
 {id:'quintaine',ch:2,t:'jeu',quoi:'quintaine',besoin:3,but:'Marque trois points à la quintaine',ou:[-36.9,78.6,1.6],apres:[
  ['brune','Tu es encore à cheval. C\u2019est déjà mieux que Josse.'],
  ['brune','Justement, le voilà. Il en est à sa neuvième année, sois aimable.']]},
 {id:'josse',ch:2,t:'combat',rival:'josse',but:'Affronte Josse, l\u2019élève le plus ancien',ou:[-31.2,66.4,2.5],dit:[
  ['rival','Bonjour, bonjour, bonjour !'],
  ['rival','Je frappe à droite, à droite, et\u2026 non, je ne dis rien, rien, rien.']],
  perdu:'Encore une fois, deux fois, trois fois ?',
  gagne:[['rival','Bravo, bravo, bra\u2026 aïe.'],['brune','Un noble traîne près du râtelier. Il cherche un combat, et un peu de monnaie.']]},
 {id:'adhemar',ch:2,t:'combat',rival:'adhemar',but:'Un noble te cherche, aux Lices',ou:[-30.6,68.9,2.5],don:'plastron',dit:[
  ['rival','Admire ce plastron. Je n\u2019ai pas fini de le payer.'],
  ['rival','Je le joue contre toi. D\u2019ailleurs, si on me demande, tu ne m\u2019as pas vu.'],
  ['brune','Il parie toujours, il perd toujours. Concentre-toi.']],
  perdu:'Tiens, j\u2019ai gagné ? Il doit y avoir une erreur, recommençons.',
  gagne:[['rival','Prends-le. De toute façon, il n\u2019était à moi qu\u2019à moitié.'],['brune','Bien. Montre-moi ton arme. \u2026 Non, cache-la, et va voir Garin.']]},
 {id:'affute',ch:2,t:'forge',etat:1,prix:40,a:'garin',but:'Fais dérouiller ton arme chez Garin',dit:[
  ['garin','Donne.'],
  ['garin','Hm, elle a dormi dans un étang. Pour quarante pièces, elle coupera autre chose que la conversation.']],
  apres:[['garin','Elle ne sera jamais belle. Elle sera honnête.',{cam:'toi',geste:'joie'}],['garin','Essaie-la à côté, sur Mère Taloche. Elle prête ses joues.']]},
 {id:'taloche',ch:2,t:'combat',rival:'taloche',but:'Mère Taloche t\u2019attend devant la taverne',ou:'taverne',dit:[
  ['rival','Ton arme, tu la gardes. Moi, j\u2019ai mes mains.'],
  ['rival','Trente ans que je mets les gens dehors. Tu verras, on s\u2019y fait.']],
  perdu:'Allez, debout, je te garde une soupe. Après, on recommence.',
  gagne:[['rival','Tu as la joue solide. Passe manger, un de ces soirs.'],['rival','Mais ces genoux tout nus, ça me fait froid. Garin a des jambières, juste à côté.']]},
 {id:'jambes',ch:2,t:'achat',quoi:'jambes',prix:45,a:'garin',but:'Achète des jambières chez Garin',dit:[
  ['garin','Un beau plastron, et des genoux à l\u2019air. Hm.'],
  ['garin','Des jambières. Pas de la même paire, mais de la même famille.']],
  apres:[['garin','Marche, tourne. \u2026 Hm, va.',{cam:'toi',geste:'joie'}],['garin','La rousse est passée. Elle t\u2019attend aux Lices, et elle brille.']]},
 {id:'ronce2',ch:2,t:'combat',rival:'ronce2',but:'Ronce veut sa revanche, aux Lices',ou:[-31.4,66.2,2.5],dit:[
  ['rival','Un plastron, toi aussi ! On dirait deux théières.'],
  ['rival','Dame Brune regarde. Alors si je gagne, tu gémis un peu, d\u2019accord ?']],
  perdu:'Tu n\u2019as pas gémi. Allez, encore une.',
  gagne:[['rival','D\u2019accord, d\u2019accord. Je compte très mal, de toute façon.']]},
 {id:'cape',ch:2,t:'don',quoi:'cape',a:'brune',but:'Retrouve Dame Brune',dit:[
  ['brune','Mes élèves portent une cape. Comme ça, je vous repère de loin quand vous tombez.']],
  apres:[['brune','La nuit, quelqu\u2019un s\u2019entraîne dans l\u2019arène. On l\u2019appelle le Veilleur, et personne ne l\u2019a jamais fait plier.'],
  ['brune','Moi, je dors, la nuit. Comme tout le monde.',{choix:[['Vous avez l\u2019air fatiguée','Au travail.'],['Bonne nuit, alors','\u2026 Au travail.']]}],
  ['brune','Et fais-toi des amis. À la taverne, Gros-Louis cherche un bras à tordre.']]},
 {id:'bras',ch:3,t:'jeu',quoi:'bras',besoin:1,but:'Bats Gros-Louis au bras de fer, à la taverne',ou:'taverne',apres:[
  ['groslouis','Bon. Tu as des bras, sous tes gants.'],
  ['groslouis','La capitaine Maëlle a perdu trois caisses, au port. Va la voir, dis que je t\u2019envoie.']]},
 {id:'maelle',ch:3,t:'parle',a:'maelle',but:'La capitaine Maëlle cherche quelqu\u2019un de solide, au port',dit:[
  ['maelle','Gros-Louis dit que tu tiens bon. Trois caisses ont quitté mon bateau, sans prévenir.'],
  ['maelle','Sur le quai, personne ne parle aux inconnus. Pêche un peu avec Goulven, et tu n\u2019en seras plus un.']]},
 {id:'peche',ch:3,t:'jeu',quoi:'peche',besoin:1,but:'Pêche une prise au bout du ponton',ou:[50.2,76,1.6],apres:[
  ['goulven','Ça a mordu.'],
  ['goulven','Tu pêches comme tu te tiens : de travers. Je t\u2019aime bien.'],
  ['goulven','Les caisses, demande à Loïc. Il les porte, et il n\u2019a pas l\u2019air fier.']]},
 {id:'loic',ch:3,t:'combat',rival:'loic',but:'Trouve Loïc, le docker, sur le quai',ou:[31.4,58.6,2.5],dit:[
  ['rival','Sur mon quai, on pose des caisses. On ne pose pas de questions.'],
  ['rival','Et là, je sens venir une question.']],
  perdu:'Pas de question, c\u2019est mieux. Si tu insistes, je suis là.',
  gagne:[['rival','Les caisses, c\u2019est Riffaud et Raffut. Moi, je les porte, c\u2019est tout.']]},
 {id:'riffaud',ch:3,t:'combat',rival:'riffaud',but:'Coince Riffaud et Raffut, au bout du quai',ou:[31.6,81.4,2.5],dit:[
  ['rival','On est deux.'],
  ['rival','Raffut dit qu\u2019on est plusieurs, même. Il compte mal, mais il tape bien.']],
  perdu:'Deux contre un, c\u2019est un métier. Reviens quand tu veux.',
  gagne:[['rival','C\u2019est la Murène qui paie ! Et elle paie mal, si tu veux savoir.']]},
 {id:'murene',ch:3,t:'combat',rival:'murene',but:'La Murène attend sur le ponton',ou:[41.5,76,2.4],don:'casque',dit:[
  ['rival','Tu as fait fuir mes porteurs, mes clients et mes mouettes.'],
  ['rival','Les mouettes, je peux pardonner. Viens.']],
  perdu:'Voilà. C\u2019est calme, de nouveau.',
  gagne:[['rival','Reprends tes caisses. La troisième sent le hareng, je te préviens.'],['maelle','Sous la paille, il y a un casque, garde-le. Il a une bosse, elle est d\u2019origine.']]},
 {id:'ronce3',ch:3,t:'combat',rival:'ronce3',but:'Ronce boude au bord du quai',ou:[33.2,71.2,2.5],dit:[
  ['rival','Tu règles les affaires des autres, maintenant ? C\u2019est noble, et c\u2019est agaçant.'],
  ['rival','Moi aussi, j\u2019ai un casque, et il n\u2019a pas de bosse. On remédie à ça ?']],
  perdu:'Et voilà une deuxième bosse, elle te va bien. Encore ?',
  gagne:[['rival','Bon, trois. Je commence à croire que ce n\u2019est pas la lumière.'],['rival','Garde de la place, au tournoi. Je veux que ce soit toi.',{acte:'part'}]]},
 {id:'ecu',ch:3,t:'don',quoi:'ecu',a:'maelle',but:'Maëlle a quelque chose pour toi',dit:[
  ['maelle','Un couvercle de baril, cerclé de fer. Mes marins appellent ça un écu, quand je n\u2019écoute pas.']]},
 {id:'chien',ch:3,t:'don',quoi:'chien',but:'Quelqu\u2019un te suit',dit:[
  ['','Un chien mouillé te suit depuis le ponton. Il a l\u2019air d\u2019avoir pris une décision.',{acte:'chien',cam:'toi'}],
  ['','Il s\u2019appelle Biscuit. C\u2019est écrit sur le biscuit qu\u2019il a volé.',{cam:'toi',geste:'joie'}]]},
 {id:'eudes4',ch:4,t:'parle',a:'garde2',but:'Eudes veut te parler, devant l\u2019hôtel de ville',dit:[
  ['garde2','Tu dors encore sur le banc de la place ? Le banc se plaint.'],
  ['garde2','La maison de la place est vide. Elle est à Grippe-Sou, comme tout ce qui grince par ici.']]},
 {id:'cornebique',ch:4,t:'combat',rival:'cornebique',but:'Va voir la maison à louer, sur la place',ou:'logis',dit:[
  ['rival','Pas de visite ! Maître Grippe-Sou a dit : pas de visite, et surtout pas de chien.'],
  ['rival','Mes chèvres gardent mieux que moi. Mais elles sont en pause.']],
  perdu:'Même mes chèvres tapent plus fort. Reviens quand tu les auras battues.',
  gagne:[['rival','Bon, visite. Mais essuie tes pieds, et ceux du chien.']]},
 {id:'ysengrine',ch:4,t:'combat',rival:'ysengrine',but:'Quelqu\u2019un te suit, sous l\u2019arche de la rue des Bannières',ou:[.5,54.2,2.5],dit:[
  ['rival','On m\u2019a payée pour te faire peur. Bouh.'],
  ['rival','Ça n\u2019a pas l\u2019air de marcher. Passons à la formule complète.']],
  perdu:'Satisfaction garantie. On recommence, c\u2019est le même prix.',
  gagne:[['rival','Je le rembourserai. À moitié.'],['rival','Il envoie les huissiers, demain. Ils sont deux, et ils n\u2019ont pas d\u2019humour.']]},
 {id:'huissiers',ch:4,t:'combat',rival:'saisie',but:'Les huissiers t\u2019attendent, devant le tableau de la place',ou:[-2.6,59.4,2.6],dit:[
  ['rival','Maître Saisie, et mon confrère, Maître Reprise. Nous avons un papier.'],
  ['rival','Il dit que tu nous dois une maison que tu n\u2019as pas.'],
  ['','Deux contre toi, ça ne se fait pas, dit Ronce en arrivant. Sauf si elle vient aussi.',{cam:'toi'}]],
  perdu:'Nous repasserons. Nous repassons toujours.',
  gagne:[['rival','Le papier dit aussi que nous pouvons nous tromper. En bas, en petit.']]},
 {id:'grippesou',ch:4,t:'combat',rival:'grippesou',but:'Affronte Grippe-Sou pour la maison',ou:'logis',don:'clef',dit:[
  ['rival','Cette maison est à moi, et cette place aussi. Ce duel, je l\u2019ai payé d\u2019avance.'],
  ['rival','Si tu gagnes, tu as la clef. Si je gagne, tu repeins mes volets.']],
  perdu:'Bleu ciel, les volets. Ou bien on recommence, si tu préfères.',
  gagne:[['rival','Prends la clef. Le toit fuit, l\u2019escalier grince et la voisine chante, bon courage.']]},
 {id:'maison',ch:4,t:'maison',but:'Ouvre la porte de ta maison',ou:'logis',dit:[
  ['','Une table, un lit, une araignée. C\u2019est chez toi.'],
  ['','L\u2019araignée était là avant. On trouvera un arrangement.'],
  ['','Sur la table, un mot de S\u0153ur Isaure : « C\u2019est prêt. Viens vite, il s\u2019impatiente. »']]},
 {id:'cimier',ch:4,t:'don',quoi:'cimier',a:'isaure',but:'S\u0153ur Isaure t\u2019attend, au Heaume d\u2019Argent',dit:[
  ['isaure','Un casque sans cimier, c\u2019est une soupe sans pain.'],
  ['isaure','Je l\u2019ai cousu cette nuit. Il est un peu fier, tu lui apprendras.'],
  ['isaure','Et passe voir Aubin. Il a une idée. Il en a toujours une.']]},
 {id:'entree',ch:4,t:'don',quoi:'entree',a:'aubin',but:'Aubin a une idée pour ton entrée en lice',dit:[
  ['aubin','Avis à tous ! Euh\u2026 avis à toi : on n\u2019entre pas au tournoi en regardant ses pieds.'],
  ['aubin','J\u2019ai prévenu les tambours. Essaie d\u2019arriver en même temps qu\u2019eux.'],
  ['aubin','Et file t\u2019inscrire ! Clarisse a posé son tableau près de l\u2019estrade.']]},
 {id:'clarisse',ch:5,poses:tableau,t:'parle',a:'clarisse',but:'Inscris-toi au Grand Tournoi, auprès de Clarisse',dit:[
  ['clarisse','Les inscriptions sont closes depuis hier. \u2026 Ah, c\u2019est toi, alors elles rouvrent.'],
  ['clarisse','Seize noms au tableau. À la fin il n\u2019en reste qu\u2019un, et moi j\u2019ai mal au poignet.'],
  ['clarisse','Ton arme a vu du pays, dis donc. Garin t\u2019attend avant le premier tour.']]},
 {id:'neuve',ch:5,poses:tableau,t:'forge',etat:2,prix:60,a:'garin',but:'Garin veut revoir ton arme avant le tournoi',dit:[
  ['garin','Ta vieille ferraille. Donne.'],
  ['garin','Soixante pièces. J\u2019y passe la nuit, et tu ne la reconnaîtras pas.']],
  apres:[['garin','Voilà, c\u2019est la même. J\u2019ai seulement enlevé ce qui n\u2019était pas elle.',{cam:'toi',geste:'joie'}],['','C\u2019est le plus long discours de Garin. Il s\u2019assoit.',{cam:'toi'}]]},
 {id:'blanchefleur',ch:5,poses:tableau,t:'combat',rival:'blanchefleur',but:'Premier tour : Blanchefleur',ou:[2.2,71.6,2.5],dit:[
  ['rival','Je te prie de bien vouloir tomber. Merci d\u2019avance.'],
  ['clarisse','Premier tour ! Les excuses se font après.']],
  perdu:'Oh, je suis navrée. Veux-tu réessayer ?',
  gagne:[['rival','C\u2019était très bien frappé. Pardon, bravo.']]},
 {id:'boniface',ch:5,poses:tableau,t:'combat',rival:'boniface',but:'Quart de finale : Frère Boniface',ou:[-2.4,71.8,2.5],dit:[
  ['rival','La paix soit avec toi.'],
  ['rival','Le marteau aussi, dans un petit instant.']],
  perdu:'Je prierai pour ton casque. Relève-toi, mon marteau a encore faim.',
  gagne:[['rival','Amen. Quelqu\u2019un a vu ma sandale ?']]},
 {id:'ronce4',ch:5,poses:tableau,t:'combat',rival:'ronce4',but:'Demi-finale : Ronce',ou:[2.4,61.9,2.5],dit:[
  ['rival','On avait dit : sans rancune.'],
  ['rival','Alors fais de ton mieux. Sinon, là, j\u2019en aurai.']],
  perdu:'Non, pas comme ça. Relève-toi, et recommence pour de vrai.',
  gagne:[['rival','J\u2019étais prête, cette fois. Toi, tu l\u2019étais encore plus.'],['rival','Gagne-la, cette coupe. Que je puisse dire que je n\u2019ai perdu que contre elle.']]},
 {id:'galeran',ch:5,poses:tableau,t:'combat',rival:'galeran',but:'La finale : Messire Galéran',ou:[.2,72.4,2.5],don:'coupe',dit:[
  ['rival','Quarante-deux combats, quarante-deux victoires. J\u2019ai aussi gagné aux dés.'],
  ['clarisse','La finale ! Que les tambours tiennent bon, moi je m\u2019assois.']],
  perdu:'Quarante-trois. Mais je t\u2019en prie, essaie encore.',
  gagne:[['rival','Quarante-deux victoires, et une défaite. Tiens, ça fait du bien.'],['aubin','AVIS À TOUS, la coupe est à {nom} ! À tous, à tous, à tous !',{geste:'joie'}],['','Cette nuit-là, la ville dort. Devant l\u2019arène, une lanterne est allumée.',{acte:'nuit',cam:[0,2.2,40,0,2.6,30,55]}]]},
 {id:'veilleur',ch:5,t:'combat',rival:'veilleur',but:'Une lanterne brille devant l\u2019arène',ou:[-1.1,31.7,2.6],don:'ecole',dit:[
  ['rival','\u2026'],
  ['rival','Quelqu\u2019un avec un nom, enfin. Entre.']],
  perdu:'Bloquer, c\u2019est bien. Bloquer au dernier moment, c\u2019est mieux.',
  gagne:[['','Le Veilleur pose un genou à terre. Puis il ôte son casque.',{cam:'rival',acte:'devoile'}],['rival','Je dors, la nuit. Comme tout le monde.',{qui:'Dame Brune, le Veilleur'}],['rival','Vingt ans que j\u2019attends quelqu\u2019un qui me fasse poser un genou. Tu en as mis, du temps.',{qui:'Dame Brune, le Veilleur'}],['rival','Demain, c\u2019est toi qui tiens l\u2019école. Moi, je vais enfin dormir pour de vrai.',{qui:'Dame Brune, le Veilleur'}]]},
 {id:'fin',ch:5,t:'fin',but:'Ton histoire est écrite. La ville est à toi',dit:[
  ['','Un matin, sur le sentier, quelqu\u2019un arrive à pied. En braies.',{cam:[33,2.6,17.6,22,1.75,31],acte:'nouveau'}],
  ['','Eudes ouvre un \u0153il. « Halte\u2026 oh non, encore. »',{cam:camPorte}],
  ['','Tu poses ton arme, et tu vas lui montrer où l\u2019on ramasse la première.',{cam:'toi',geste:'joie'}]]}]
 R9.armes={
  sword:{nom:['Épée rouillée','Épée dérouillée','Ton épée'],mot:'Ébréchée, un peu tordue, et bandée comme un vieux genou. Mais c\u2019est la tienne.'},
  axe:{nom:['Hache rouillée','Hache dérouillée','Ta hache'],mot:'Elle a surtout coupé du bois. Mal. Avec toi, elle va voir du pays.'},
  spear:{nom:['Lance rouillée','Lance dérouillée','Ta lance'],mot:'Un manche à balai qui a réussi sa vie. Et qui porte loin.'},
  hammer:{nom:['Marteau rouillé','Marteau dérouillé','Ton marteau'],mot:'Il enfonce les clous, les portes et les discussions. Lentement, mais bien.'}}
 R9.dons={
  gants:['Des gants ferrés','Tes mains ne craignent plus grand-chose.'],plastron:['Un beau plastron','À moitié payé. L\u2019autre moitié, c\u2019est le problème d\u2019un autre.'],jambes:['Des jambières','Deux genoux de moins à protéger.'],
  casque:['Un casque, avec sa bosse','La bosse est d\u2019origine.'],ecu:['Un écu','Autrefois, il fermait un baril de harengs.'],cape:['La cape des élèves','Pour qu\u2019on te voie tomber de loin. Ou pas.'],cimier:['Un cimier','Il est un peu fier.'],
  chien:['Biscuit, le chien','Il t\u2019a choisi une bonne fois.'],clef:['La clef de la maison','Elle grince. C\u2019est normal.'],entree:['Une entrée avec tambours','Essaie d\u2019arriver en même temps qu\u2019eux.'],coupe:['La coupe du Grand Tournoi','Ton nom y tient juste. Et une couronne pour ton casque.'],ecole:['L\u2019école d\u2019armes, et le casque du Veilleur','Première leçon demain, à l\u2019aube.']}
 R9.refus={ville:['Eudes, garde','La ville reste fermée tant qu\u2019Aubin n\u2019a pas ton nom. Et ton nom, il se gagne.'],logis:['La maison vide','La porte est fermée. Dans la poussière, une araignée a écrit : À LOUER.'],tournoi:['Clarisse, arbitre du Tournoi','Le tournoi, ce sera ton dernier chapitre. Reviens avec un casque et un toit.'],gala:['Aubin, héraut','Le Grand Tournoi se prépare. Tu y auras ta place, au bon moment.'],monture:['Basile, oiseleur','Un cheval, à toi ? Il lui faudrait une écurie. Commence par une maison.']}
 R9.manque=['Il te manque {n} pièces. Rends un service en ville, ou va pêcher.','Garin tend la main, la regarde, et la referme. Il manque {n} pièces.']
 return R9
})()
Object.assign(figures9,recit9.visages)
Object.assign(roles9,{'Colin Paille-au-Nez':'Valet de ferme|0|1|0','Perrette Manche-à-Balai':'Balayeuse des gradins|3|9|0','Ronce':'Arrivée ce matin|1|1|1','Josse Trois-Fois':'Élève depuis neuf ans|9|27|0','Mère Taloche':'Ordre et paix à la taverne|212|214|40','Sire Adhémar de Courte-Bourse':'Noble, à crédit|2|31|0',
 'Loïc Tape-Dur':'Docker du quai|18|26|2','Riffaud':'Jumeau, l\u2019aîné|14|22|2','Raffut':'Jumeau, le cadet|14|22|2','La Murène':'Ombre du port|33|37|9','Père Cornebique':'Gardien de chèvres|21|33|1','Dame Ysengrine':'Fait peur, sur commande|39|46|5','Maître Saisie':'Huissier, le matin|51|60|6','Maître Reprise':'Huissier, l\u2019après-midi|51|60|6','Enguerrand Grippe-Sou':'Propriétaire|44|48|11',
 'Blanchefleur de Haute-Tour':'Première au tableau|58|64|8','Frère Boniface':'Moine, main lourde|63|70|7','Messire Galéran':'L\u2019Invaincu|42|42|42','Le Veilleur':'Personne n\u2019a vu son visage|300|300|300'})
//@@ recit.js
'use strict'
const recit={duel:null,etat:null}
{
 const J=recit,N=nippes,L9=recit9,PAS=L9.pas,dom=typeof document.createElement==='function'&&!!document.body,rang=id=>PAS.findIndex(p=>p.id===id)
 Object.defineProperty(J,'on',{get:()=>partie.courante==='histoire'})
 const neuf=()=>({v:1,pas:PAS[0].id,pieces:{},armes:{},arme:'',gagnes:{},echecs:{},dits:{},ouvert:0,clef:0,carte:0,fini:0,reflet:0})
 const lire=v=>{
  const o=neuf();if(!v||typeof v!=='object'||Array.isArray(v))return o
  const table=(q,ok)=>Object.fromEntries(Object.entries(q&&typeof q==='object'&&!Array.isArray(q)?q:{}).filter(([k,n])=>ok(k)&&Number.isFinite(+n)).map(([k,n])=>[k,clamp(floor(+n),0,999)]))
  if(rang(v.pas)>=0)o.pas=v.pas;o.pieces=table(v.pieces,k=>k in N.noms);o.armes=table(v.armes,k=>weaponStats[k]&&k!=='hands');for(const k in o.armes)o.armes[k]=min(2,o.armes[k]);if(o.armes[v.arme]!==undefined)o.arme=v.arme
  o.gagnes=table(v.gagnes,k=>rang(k)>=0);o.echecs=table(v.echecs,k=>rang(k)>=0);o.dits=table(v.dits,k=>rang(k)>=0);for(const k of ['ouvert','clef','carte','fini','reflet'])o[k]=clamp(floor(+v[k]||0),0,9);return o
 }
 let E=J.etat=neuf();partie.volet('recit',v=>{E=J.etat=lire(v)},()=>J.on?E:undefined)
 const garder=()=>keep.set('recit',E),P=()=>PAS[max(0,rang(E.pas))],apres=id=>rang(E.pas)>rang(id)
 const ailleurs=()=>{const ici=partie.courante;partie.courante='histoire';const v=keep.get('recit',null);partie.courante=ici;return lire(v)}
 J.etiquette=()=>{if(!partie.commencee('histoire'))return 'Commencer';const e=J.on?E:ailleurs();return e.fini?'La ville est à toi':'Reprendre · chapitre '+PAS[rang(e.pas)].ch}
 const accorder=()=>{if(!J.on)return;const L=Object.keys(E.armes);if(E.arme){purse.owned.arme=[...new Set([...L,...purse.owned.arme.filter(k=>k!=='sword'||L.includes('sword'))])];if(!purse.owned.arme.includes(purse.worn.arme))purse.worn.arme=E.arme}}
 const prixEpee=70,habiller=()=>{
  if(!J.on){if(typeof debut13==='object'&&debut13.actif())return;for(const p of [...fighters,b])if(p.nippes||p.etatArme!=null){p.etatArme=undefined;p.armeVille='';N.mettre(p,null)}if(N.rateliers<2)N.ranger(2);wares.arme.items.sword.price=0;return}
  accorder();wares.arme.items.sword.price=prixEpee;a.armeVille=E.arme;a.etatArme=E.arme?E.armes[E.arme]:undefined;N.mettre(a,E.pieces)}
 let visee9=false;const aLaManette=()=>{if(visee9||typeof manette!=='object')return;visee9=true;manette.plans.unshift(()=>butin||null)}
 let attend13=false
 J.entrer=()=>{aLaManette()
  const neuve=!partie.commencee('histoire');if(neuve)partie.vierge.bourse={coins:0,name:[...purse.name]};
  if(!J.on)partie.entrer('histoire');J.duel=null;foeLook=null;if(!roam.active)roam.enter();mend(a);const p=P();placer(...(p.place||(E.ouvert?[0,33.6,PI]:[.3,32.6,PI])));poser();ciel9(cielA,true);
  if(!neuve&&!E.reflet){E.reflet=1;garder();attend13=true;reflet13.proposer(()=>reflet13.ouvrir({retouche:true,voile:true,fin(){placer(...(p.place||(E.ouvert?[0,33.6,PI]:[.3,32.6,PI])));habiller()}}),hush)}else lancer();return neuve}
 J.sortir=()=>{if(!J.on)return false;fermer();J.duel=null;foeLook=null;ranger9();partie.sortir();habiller();mood=keep.get('heure','auto');if(!moods[mood])mood='auto';marquer();return true}
 J.effacer=()=>{if(J.on)J.sortir();partie.effacer('histoire');E=J.etat=neuf()}
 const marquer=()=>{if(!dom)return;const c=document.body.classList;c.toggle('histoire9',J.on);c.toggle('sansville9',J.on&&!E.ouvert);if(!J.on)ecrire('')}
 listeners.push((name,e)=>{if(name==='partie'){habiller();marquer()}})
 const placer=(x,z,h)=>{const w=toWorld(x,z);dismount(a,true);Object.assign(a,{x:w.x,z:w.z,h:gateAngle+(h??PI)});here={x,z};a.floor=here.z>19.4?ground(x,z):level(w.x,w.z);for(const l of a.legs){l.px=null;l.swing=null}a.root.position.set(a.x,a.floor,a.z);a.cape.reset?.();yaw=a.h;setOutside(z>25);seen=''}
 const chez={garin:'forge',isaure:'heaumier',aubin:'registre',odile:'tailleur',basile:'menagerie'},postes=new Map(),tenus=new Set()
 {const v0=vieDuJour;vieDuJour=function(n,d){return tenus.has(n.id)?false:v0(n,d)}}
 const poster=(id,x,z,h)=>{const n=typeof personne==='function'&&personne(id);if(!n)return null
  if(!postes.has(id))postes.set(id,{x:n.x,z:n.z,h:n.h,turn:n.turn,haut:n.haut,fixe:n.fixe,fixe0:n.fixe0,siege:n.siege,assis:n.assis,poste7:n.poste7&&{...n.poste7}})
  n.poste7={x,z,h,haut:0,siege:0,assis:false};Object.assign(n,{x,z,h,turn:h,haut:0,fixe:true,fixe0:true,siege:0,assis:false,absent:false,voile:1,but:null,cible:null,cause:null,vx:0,vz:0});tenus.add(id);if(n.jour)auPoste7(n);return n}
 const rendre9=id=>{const o=postes.get(id),n=o&&personne(id);if(!n)return;postes.delete(id);tenus.delete(id);const p=o.poste7||{x:o.x,z:o.z,h:o.turn??o.h,haut:o.haut||0,siege:o.siege,assis:o.assis};Object.assign(n,o,{poste7:n.jour?p:undefined,fixe0:n.jour?o.fixe0??o.fixe:undefined,absent:false});if(n.jour)auPoste7(n)}
 const retenir=id=>{const n=typeof personne==='function'&&personne(id);if(!n)return null;tenus.add(id);if(!postes.has(id)&&n.jour&&!n.jour.dedans&&(n.jour.etat!=='poste'||n.absent)){if(n.guet&&typeof veille7==='function')veille7(n,false);auPoste7(n)}return n}
 const lieuDe=k=>{
  if(Array.isArray(k))return [k[0],k[1],k[2]||2.2];const s=chez[k]&&!postes.has(k)&&shops.find(s=>s.id===chez[k]);if(s)return [s.x,s.z,1.9]
  const D=doors.find(d=>d.id===k);if(D)return [D.x,D.z,k==='logis'?1.8:2.2];const n=typeof personne==='function'&&personne(k);return n?[n.x,n.z,2.4]:null}
 let acteur=null,tag=null
 const lever9=(id,[x,z],h,q)=>{if(!L9.rivaux[id])return;const r={...L9.rivaux[id],...q};b.enVille=true;Object.assign(b,{k:'',u:0,air:null,carry:null,loot:null,alt:0,force:0,block:0,flash:0,wobble:0,tuck:0,balance:0,sol:null,calm:1,salute:0,armed:false,pose:null,point:null})
  mend(b);dress(b,{...starter,...r.tenue});if(typeof donnerVisage==='function')donnerVisage(b,visageDe(r.nom));b.armeVille=r.arme;b.etatArme=r.arme==='hands'?undefined:r.etat;N.mettre(b,r.pieces);b.armed=false;equip(b,'sword');b.armed=false
  const w=toWorld(x,z);Object.assign(b,{x:w.x,z:w.z,prevX:w.x,prevZ:w.z,floor:ground(x,z),h:gateAngle+(h??0),v:0,walk:0});for(const l of b.legs){l.px=null;l.swing=null}b.cape.reset?.();b.root.traverse(o=>{if(!o.isLight)o.layers.enable(0)});b.root.visible=true;b.shadow.visible=true
  acteur={id,r,x,z,h:h??null,va:null};b.root.position.set(b.x,b.floor,b.z);if(!film)anneaux(true)}
 const coucher=()=>{if(!acteur)return;acteur=null;if(!film)anneaux(true);b.enVille=false;b.shadow.visible=false;if(roam.active){Object.assign(b,{x:-60*gS,z:-60*gC,floor:0});b.root.position.set(b.x,-40,b.z);b.root.traverse(o=>{if(!o.isLight)o.layers.disable(0)})}if(tag)tag.style.display='none'}
 const jouerActeur=d=>{const o=acteur;if(!o)return;b.prevX=b.x;b.prevZ=b.z;b.salute=max(0,(b.salute||0)-d)
  if(o.va){const [X,Z,v,fin]=o.va,dx=X-o.x,dz=Z-o.z,L=hypot(dx,dz);if(L<.12){o.va=null;fin?.()}else{const s=min(L,v*d);o.x+=dx/L*s;o.z+=dz/L*s;const w=toWorld(o.x,o.z);b.x=w.x;b.z=w.z;b.floor=ground(o.x,o.z);b.h+=angleDiff(gateAngle+atan2(-dx,-dz),b.h)*min(1,d*8)}}
  if(!acteur)return;if(!o.va){const L=dist(a,b),vers=L<9?angle(b,a):o.h!==null?gateAngle+o.h:b.h;b.h+=angleDiff(vers,b.h)*min(1,d*3.4)
   const manque=1.15-L;if(manque>0&&!film){const h=angle(b,a);a.x-=sin(h)*manque*.6;a.z-=cos(h)*manque*.6}}
  animate(b,d);b.root.updateMatrixWorld(true)}
 J.acteur=()=>acteur
 const nommer=()=>{if(!dom)return;const o=acteur,on=o&&!speech&&!sheet&&!pastime&&!roomNow&&dist(a,b)<16;if(!on){if(tag)tag.style.display='none';return}
  if(!tag){tag=make('div','tag recit9');$('#tags').append?.(tag)}if(tag.nom9!==o.r.nom){tag.nom9=o.r.nom;tag.replaceChildren(o.r.nom,make('small','',o.r.titre))}
  vue9.set(b.x,b.floor+(b.nippes?.casque?2.5:2.32),b.z).project(camera);const vu=vue9.z<1&&abs(vue9.x)<1.1&&abs(vue9.y)<1.1;tag.style.display=vu?'block':'none';if(vu)tag.style.transform=`translate(${((vue9.x+1)*innerWidth/2).toFixed(1)}px,${((1-vue9.y)*innerHeight/2).toFixed(1)}px) translate(-50%,-100%)`}
 const vue9=V()
 let barriere=null
 const batirBarriere=()=>{if(barriere||!builtTown)return;const z=L9.porte.z,x0=mid(z),g=group(town,x0,ground(x0,z),z),M=new Mason(),bois=0x7a4a2c,fer=0x3a3f4a
  for(const f of [-1,1]){M.box(f*2.18,.62,0,.17,1.24,.17,bois,11);M.box(f*2.18,1.27,0,.23,.07,.23,fer);M.ball(f*2.18,1.37,0,.075,.075,.075,brass,0,9);M.box(f*2.18,.06,0,.3,.12,.3,0x9a8a72,3)}
  const ax=L9.porte.aubin[0]-x0,az=L9.porte.aubin[1]-z-.62;M.at(ax,0,az,.15,()=>{M.box(0,.42,0,.1,.84,.1,bois,11);M.box(0,.03,0,.42,.06,.36,bois,11);M.at(0,.92,0,0,()=>{M.box(0,0,0,.62,.05,.44,bois,11);M.box(0,-.02,-.2,.62,.09,.03,bois,11);for(const f of [-1,1])M.at(f*.135,.05,0,0,()=>M.box(0,0,0,.26,.05,.34,0xf6ead0,9),{rz:f*.09});M.box(0,.045,0,.03,.04,.36,0x7a1f1c,9)},{rx:.42})})
  post(x0+ax,z+az,.34);M.build(g);const pivot=group(g,-2.18,1.06,-.13),B=new Mason();for(let i=0;i<11;i++)B.cyl(.12+i*.42,0,0,.052,.052,.42,i%2?0xf6ead0:0xb52a2a,0,10,{rz:PI/2});B.box(-.34,0,0,.5,.1,.1,bois,11);B.box(-.58,-.02,0,.26,.34,.3,0x8f8577,3);B.cyl(-.0,0,0,.09,.09,.2,fer,0,10,{rx:PI/2});B.box(2.3,-.24,.0,.62,.34,.035,0xead6a6,9);for(const q of [-.24,.24])B.box(2.3+q,-.05,0,.02,.1,.02,fer)
  B.build(pivot);barriere={g,pivot,ouvre:0,but:0,mur:null,pupitre:{x:x0+ax,z:z+az}};g.traverse(o=>{if(o.isMesh)o.userData.scenery=true})}
 const fermerRue=oui=>{batirBarriere();const o=barriere;if(!o)return;o.but=oui?0:1;if(oui&&!o.mur){wall(mid(L9.porte.z),L9.porte.z,4.9,.26,false);o.mur=solids.at(-1)}else if(!oui&&o.mur){const i=solids.indexOf(o.mur);if(i>=0)solids.splice(i,1);o.mur=null}}
 const bougerBarriere=d=>{const o=barriere;if(!o)return;const v=o.but>o.ouvre?.75:1.6;o.ouvre=clamp(o.ouvre+clamp(o.but-o.ouvre,-v*d,v*d));o.pivot.rotation.z=1.36*ease(o.ouvre);o.g.visible=J.on&&!roomNow}
 const heures9=['','matin','jour','soir','jour','jour'],heureDe=p=>p.id==='veilleur'?'nuit':p.id==='fin'?'matin':p.id==='murene'||p.id==='huissiers'?'soir':heures9[p.ch]
 let heureA=''
 const clairs=new Set(['arrivee','miroir','porte','garde','colin','arme','ouverte','rencontre','veilleur','fin']);let cielA=null
 const ciel9=(k,net)=>{if(typeof saisons12!=='object')return;if(k!==cielA){if(k||saisons12.force===cielA)saisons12.force=k;cielA=k}if(net)saisons12.poser?.()}
 const poser=()=>{
  habiller();marquer();if(!J.on||!roam.active)return;const p=P(),ferme=!E.ouvert,h=E.fini?'':heureDe(p);if(h&&h!==heureA){heureA=h;mood=h;if(typeof journees==='object'){journees.humeur=h;journees.derive=300}}
  ciel9(!E.fini&&clairs.has(p.id)?'soleil':null)
  fermerRue(ferme);if(barriere&&ferme)barriere.ouvre=0
  if(ferme){poster('garde2',...L9.porte.eudes,.25);poster('aubin',...L9.porte.aubin,-.2)}else{if(p.id==='fin'&&!E.fini)poster('garde2',...L9.porte.eudes,.25);else rendre9('garde2');rendre9('aubin')}
  {const L=p.poses||[];for(const id of [...postes.keys()])if(!['garde2','aubin'].includes(id)&&!L.some(q=>q[0]===id))rendre9(id);if(!ferme&&!E.fini)for(const q of L)poster(...q)}
  tenus.clear();for(const id of postes.keys())tenus.add(id);const s=p.t==='service'&&errands[p.quoi]?.steps||[];for(const id of [p.a,PAS[rang(p.id)+1]?.a,...s.map(q=>q.talk),...[p.dit,p.gagne,p.apres].flatMap(L=>(L||[]).map(l=>l[0]))])if(id&&id!=='rival'&&id!=='toi')retenir(id)
  coucher();if(p.rival&&!E.fini){const o=ouRival(p);if(o)lever9(p.rival,o,o[2],p.tenue)}}
 J.poser=poser
 const ouRival=p=>{if(p.poste)return p.poste;if(Array.isArray(p.ou))return [p.ou[0],p.ou[1]];const D=doors.find(d=>d.id===p.ou);if(!D)return null;const h=atan2(-D.x,-(D.z-67)),k=1.5;return [D.x+sin(h)*k+.6*cos(h),D.z+cos(h)*k-.6*sin(h)]}
 let ligne=null,ecrit=''
 const ecrire=s=>{if(s===ecrit)return;ecrit=s;J.objectif=s;if(!dom)return;if(!ligne){ligne=make('button','');ligne.id='objectif9';ligne.type='button';ligne.setAttribute('aria-live','polite');ligne.append(make('i',''),make('span',''));ligne.onclick=()=>{if(!roam.active){billets.lu=t;ligne.classList.toggle('plie26');return}if(J.on)J.toucher?J.toucher():guider(true)};document.body.append(ligne)}
  ligne.hidden=!s;if(J.peindre)J.peindre(ligne,s);else ligne.lastChild.textContent=s;ligne.classList.remove('neuf9');void ligne.offsetWidth;if(s)ligne.classList.add('neuf9')}
 const but=p=>E.fini?'':p.t==='service'&&duty.open[p.quoi]?stepOf(p.quoi).hint:p.but
 const cible=p=>{if(p.t==='combat'&&acteur?.id===p.rival&&!acteur.va)return [acteur.x,acteur.z,2.5];if(p.t==='service'&&duty.open[p.quoi]){const n=stepOf(p.quoi)?.talk&&personne(stepOf(p.quoi).talk),o=n?null:whereIs(p.quoi);return n?[n.x,n.z,2.4]:o&&[o.x,o.z,o.reach||1.6]}return p.ou||p.a?lieuDe(p.ou||p.a):null}
 const guider=dit=>{const p=P(),c=E.fini?null:cible(p);if(!c)return;if(roomNow){if(dit)say(p.t==='jeu'?'C\u2019est ici':'Sors d\u2019abord : la suite est dehors',2);return}goal={name:but(p),x:c[0],z:c[1],reach:max(1.2,c[2]-.2),recit:true,quoi:J.signe?.(p)};if(dit)say('Suis le fil d\u2019or',1.8)}
 J.pas=P;J.cible=()=>E.fini?null:cible(P());J.but=()=>but(P());J.guider=guider;J.rang=rang
 let film=null
 const nomme=s=>s.replace(/\{nom\}/g,knightName(purse.name)).replace(/\{n\}/g,String(film?.n??'')).replace(/ ([!?:;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0')
 const haut9=()=>camera.aspect<.8,deFace=(q,D,y,vise,phi=.32)=>{const h=q.h+phi;return {p:[q.x-sin(h)*D,q.floor+y,q.z-cos(h)*D],c:[q.x,q.floor+vise,q.z],net:true}}
 const dedans9=(o,x,z)=>o.c!==undefined?horsDe(o,{x,z},.12):o.r?hypot(x-o.x,z-o.z)<o.r+.12:abs(x-o.x)<o.w+.12&&abs(z-o.z)<o.d+.12
 const vue3=(x,z,y,X,Z,sauf,large)=>{const p=toTown(x,z),q=toTown(X,Z),dx=q.x-p.x,dz=q.z-p.z,L=dx*dx+dz*dz||1;let n=1;for(let i=0;i<9;i++){const u=i/9,x9=mix(p.x,q.x,u),z9=mix(p.z,q.z,u);if(!clearView(x9,z9,y))return u*.5;if(i<8&&pres(x9,z9).some(o=>!o.tall&&dedans9(o,x9,z9)))n=.7}
  for(const o of [...folk,...(barriere?.g.visible?[barriere.pupitre]:[]),...(acteur&&sauf!==acteur?[acteur]:[])]){if(o===sauf||o.absent)continue;const u=((o.x-p.x)*dx+(o.z-p.z)*dz)/L;const cote=hypot(p.x+dx*u-o.x,p.z+dz*u-o.z);if(u>-.12&&u<.93&&cote<.66)return .3;if(large&&u>-.1&&u<.75&&cote<.6+.62*max(0,u)*sqrt(L))n=min(n,.55)}return n}
 let trait17=null;const libre17=p=>{if(R.software||!T.Raycaster)return true;const r=trait17??=new T.Raycaster(),A=V(...p),B=V(a.x,a.floor+1.42,a.z),H=[],L=A.distanceTo(B);r.set(A,B.sub(A).normalize());r.near=.05;r.far=max(.1,L-.75)
  const voir=m=>{if(!m.visible)return false;if(m.isMesh&&!m.isInstancedMesh&&!m.isSkinnedMesh&&m.geometry?.index&&!m.material.transparent&&m.material.visible!==false){m.raycast(r,H);if(H.length)return true}for(const c of m.children)if(voir(c))return true;return false}
  for(const o of town.children)if(voir(o))return false;return true};J.libre=libre17
 const portrait=(q,D,y,vise,phi,sauf)=>{let best=null,note=-9;for(const f of [phi,-phi]){const o=deFace(q,D,y,vise,f),d=hypot(o.p[0]-a.x,o.p[2]-a.z),n=vue3(o.p[0],o.p[2],o.p[1],q.x,q.z,sauf)*2+min(1.5,d)*.5;if(n>note+.01){note=n;best=o}}return best}
 const duo=()=>{const dx=b.x-a.x,dz=b.z-a.z,L=hypot(dx,dz)||1,ux=dx/L,uz=dz/L,D=3.5+L*.4,mx=a.x+dx*.6,mz=a.z+dz*.6;let best=null,note=-9
  const A0=a.nippes?.casque?.84:.66;for(const A of [A0,A0+.2,A0-.18,A0+.42])for(const f of [1,-1]){const X=-ux*cos(A)+uz*f*sin(A),Z=-uz*cos(A)-ux*f*sin(A),e=[mx+X*D,a.floor+1.5,mz+Z*D],n=min(vue3(e[0],e[2],e[1],mx,mz,acteur),vue3(e[0],e[2],e[1],b.x,b.z,acteur))-abs(A-A0)*.3;if(n>note+.01){note=n;best=e}}
  return {p:best,c:[mx,a.floor+.94,mz],net:true}}
 const plan9=(cam,n)=>{
  if(Array.isArray(cam)){const [x,y,z,X,Y,Z]=cam,p=toWorld(x,z),q=toWorld(X,Z);return {p:[p.x,ground(x,z)+y,p.z],c:[q.x,ground(X,Z)+Y,q.z]}}
  const k=haut9()?1.1:1,P9={toi:[3.95,1.3,.86,.32],dos:[3.95,1.55,.86,PI-.55],pieds:[3.7,.34,.98,-.5],...J.cadres}[cam]
  if(P9){
   const L=[];for(const d of [1,.8,.62]){let note=-9;for(const h of [0,.45,-.45,.9,-.9,1.35,-1.35,1.8,-1.8,2.3,-2.3,2.8,-2.8]){const o=deFace({x:a.x,z:a.z,floor:a.floor,h:a.h+h},P9[0]*k*d,P9[1],P9[2],P9[3]),n=vue3(o.p[0],o.p[2],max(o.p[1],a.floor+1.1),a.x,a.z,undefined,true)-abs(h)*.05-(1-d)*.6;note=max(note,n);L.push({n,o:{...o,fixe:true,cap:a.h+h}})}if(note>.72)break}
   L.sort((p,q)=>q.n-p.n);return (L.slice(0,7).find(q=>libre17(q.o.p))||L[0]).o}
  if(cam==='rival')return portrait(b,2.9*k,1.62,1.32,.62,acteur);if(cam==='duo')return haut9()?portrait(b,3.2,1.62,1.2,.62,acteur):duo()
  if(cam==='lui'&&n){const w=toWorld(n.x,n.z),t9=1.62*(n.size||1)*(n.hauteur||1);return portrait({x:w.x,z:w.z,floor:ground(n.x,n.z)+(n.haut||0),h:gateAngle+n.h},2.5*k,t9*.9,t9*.6,.42,n)}return null}
 const quiParle=k=>k==='rival'?acteur&&{g:{position:V(acteur.x,b.floor,acteur.z),scale:V(1,1,1)},x:acteur.x,z:acteur.z,size:1.06,hauteur:1,haut:0,fixe:false,spec:{},rival:true}:k&&k!=='toi'?personne(k):null
 const jouer=(L,fin,o={})=>{
  if(!L?.length){fin?.();return}clearInput();hush();goal=null;const rode=a.ride?.kind;if(rode)dismount(a,true);a.calm=1
  film={L:[...L],i:-1,fin,t:0,vue:null,...o};pastime={kind:'recit',label:'',step:pasFilm,key:k=>k==='leave'?sauter():appuyer(),oeil:oeilFilm,end(){finFilm(false)}};if(dom){const q=$('#leavePlay');q.textContent='Passer';document.body.classList.add('film9')}anneaux(false)
  if(carteOn>0){const q=L[0][2]?.cam;if(q)film.vue={...plan9(q,quiParle(L[0][0])),t:0,cam:q};if(L[0][2]?.marche)film.marche=L[0][2].marche}else suite()}
 const anneaux=v=>{for(const p of [a,b])for(const o of p.shadow.children)if(o.geometry?.type==='RingGeometry')o.visible=v&&(p===a||!acteur)}
 J.film=()=>film
 const finFilm=fait=>{const f=film;if(!f)return;film=null;pastime=null;hush();a.pose=null;hudKey='';anneaux(true);a.root.visible=a.shadow.visible=true;if(dom){$('#leavePlay').textContent='Quitter';document.body.classList.remove('film9');$('#talk').classList.remove('conteur9')}if(fait)f.fin?.()}
 const actes={
  barriere(){E.ouvert=1;garder();fermerRue(false);marquer();foley(320,140,.9,.2);tone(147,110,.7,'sawtooth',.03);later(()=>tone(523,784,.3,'triangle',.08),900)},
  part(){const o=acteur;if(!o)return;b.salute=.9;o.va=[...(here.z<50?[1.4,50.6]:o.x>20?[31.6,52]:[0,56]),4.6,()=>coucher()]},
  chien(){offrir('chien');if(film)film.chien=1},nouveau(){mood=heureA='matin';lever9('nouveau',[31.2,20.6],-2.2);if(acteur)acteur.va=[24.6,28,1.7,null]},nuit(){mood=heureA='nuit'},matin(){mood=heureA='matin'},
  devoile(){N.mettre(b,{...b.nippes,casque:0,cimier:0});burst(b,b.h,'block',1.7);foley(1300,420,.14,.2)}}
 const gestes9l={joie(){a.cheerful=2.4;a.salute=.7;cheer(.5)},salut(){a.salute=1.1}}
 const suite=()=>{const f=film;if(!f)return;f.i++;f.t=0;const l=f.L[f.i];if(!l){finFilm(true);return}
  const [qui,texte,o={}]=l,n=quiParle(qui);if(o.acte&&!o.fait){actes[o.acte]?.();}if(o.geste)gestes9l[o.geste]?.();f.marche=o.marche||null;f.vers=n?n.rival?acteur:n:f.vers
  const dernier=f.i===f.L.length-1
  const loin=n&&!n.rival&&hypot(here.x-n.x,here.z-n.z)>4.2,cam=o.cam||(n?.rival?dernier||f.i%2===0?'duo':'rival':loin?'lui':null);f.vue=cam?{...(plan9(cam,n)||{}),t:0,cam,n}:null;if(f.vue&&!f.vue.p)f.vue=null;f.cap=f.vue?.cap;if(n&&!n.rival&&n.g){n.g.position.x=n.x;n.g.position.z=n.z}
  const nom=o.qui||(qui==='rival'?acteur?.r.nom||b.nom||'':n?n.name+', '+n.job:qui==='toi'?knightName(purse.name):'')
  const boutons=o.choix?o.choix.map(([r,rep])=>[r,()=>{if(rep&&film===f)f.L.splice(f.i+1,0,[qui,rep,{cam:o.cam}]);suite()}]):dernier&&f.boutons?f.boutons.map(([r,fn])=>[r,()=>{finFilm(false);fn?.()}]):[['Suite',()=>suite()]]
  if(n&&!n.rival){n.hop=.4;n.wave=.5}if(n?.rival)b.salute=max(b.salute,.35);tone(qui?300+floorMod(nom.length*37,160):392,qui?290:523,.1,'triangle',.035)
  speak(nom,nomme(texte),boutons,f.vue?null:n);if(dom){$('#talk').classList.toggle('conteur9',!qui);if(f.vue)speech.shot=undefined}if(n&&typeof babil7==='function'&&!n.rival)babil7(n,texte);hudKey=''}
 const appuyer=()=>{const o=speech?.options?.[0];if(o){speech=null;o[1]?.()}else suite()}
 const sauter=()=>{const f=film;if(!f)return;for(let i=f.i+1;i<f.L.length;i++){const o=f.L[i][2];if(o?.acte)actes[o.acte]?.()}if(f.boutons){f.i=f.L.length-2;suite();return}finFilm(true)}
 {const m0=menerIci;menerIci=(q,d)=>{const f=film;if(!f?.chien)return m0(q,d)
  if(f.chien===1){const h=(f.cap??a.h)+.32;for(const c of [1,-1]){const x=a.x+cos(h)*1.04*c-sin(h)*.42,z=a.z-sin(h)*1.04*c-cos(h)*.42,p=toTown(x,z),bon=clearView(p.x,p.z,a.floor+1)&&!pres(p.x,p.z).some(o=>dedans9(o,p.x,p.z))&&![...folk,...(acteur?[acteur]:[])].some(n=>!n.absent&&hypot(n.x-p.x,n.z-p.z)<.6);if(bon||c===1)f.chien={x,z,h:h+.3*c};if(bon)break}}
  Object.assign(q,f.chien,{y:level(f.chien.x,f.chien.z),pace:0,still:clamp(q.still+d,2,9)});const w=q.bete?.veut;if(w){Object.assign(w,{vol:0,assis:1,couche:0,dodo:0,joie:0});q.bete.vise=regarde9(q,a)}
  q.gait.uGait.value.set(q.step,0,.12,0);q.g.position.set(q.x,q.y,q.z);q.g.rotation.set(0,q.h,0);return true}}
 const pasFilm=d=>{const f=film;if(!f)return;if(carteOn>0){carteOn-=d;if(carteOn<=0){carteOn=0;fermerCarte();suite()}}else f.t+=d;if(f.vue)f.vue.t+=d
  if(f.marche){const w=toWorld(...f.marche),dx=w.x-a.x,dz=w.z-a.z,L=hypot(dx,dz);if(L>.15){const s=min(L,2.3*d);a.x+=dx/L*s;a.z+=dz/L*s;a.h+=angleDiff(atan2(-dx,-dz),a.h)*min(1,d*7);here=toTown(a.x,a.z);a.floor=ground(here.x,here.z);yaw=a.h}else f.marche=null}
  else if(f.cap!==undefined)a.h+=angleDiff(f.cap,a.h)*min(1,d*6)
  else if(f.vers){const w=toWorld(f.vers.x,f.vers.z),dx=w.x-a.x,dz=w.z-a.z;if(hypot(dx,dz)<7)a.h+=angleDiff(atan2(-dx,-dz),a.h)*min(1,d*4)}}
 const oeilFilm=()=>{const v=film?.vue;if(!v||sheet){a.root.visible=a.shadow.visible=true;return false}const o=typeof v.cam==='string'&&!v.fixe?plan9(v.cam,v.n)||v:v,k=ease(min(1,v.t/7))*.07,m=V(...o.p).lerp(V(...o.c),k);const q=toTown(m.x,m.z),g=q.z>19.4?ground(q.x,q.z):level(m.x,m.z);if(m.y<g+.3)m.y=g+.3
  const c=V(...o.c),D=m.distanceTo(c);camera.position.copy(m);camera.lookAt(c.x,c.y-(o.net?0:D*(camera.aspect<.8?.13:innerHeight<=520?0:.10)),c.z);yaw=a.h
  a.root.visible=a.shadow.visible=!((v.cam==='rival'||v.cam==='lui'||v.cam==='duo'&&haut9())&&hypot(m.x-a.x,m.z-a.z)<2.5);return true}
 if(dom)document.addEventListener('pointerdown',e=>{if(!film||carteOn>0||film.t<.3||e.target?.closest?.('button,dialog,.sheet,#butin9,header'))return;const o=film.L[film.i]?.[2];if(o?.choix||film.i===film.L.length-1&&film.boutons)return;e.preventDefault();e.stopImmediatePropagation();suite()},{capture:true})
 const posseder=(k,id)=>{if(!purse.owned[k].includes(id))purse.owned[k].push(id);purse.worn[k]=id;savePurse()}
 const offrir=q=>{
  if(q in N.noms){E.pieces[q]=1;if(q==='ecu')posseder('ecu','viking')}else if(q==='chien')posseder('compagnon','chien');else if(q==='clef')E.clef=1;else if(q==='entree'){if(typeof entrees9==='object'&&entrees9.tambour){purse.entrees=[...new Set([...(purse.entrees||['base']),'tambour'])];purse.entree='tambour';savePurse()}}
  else if(q==='coupe'){posseder('cimier','couronne');laurels.titres=max(1,laurels.titres||0)}else if(q==='ecole')posseder('heaume','crane')
  garder();redress();habiller();if(typeof burst==='function'&&roam.active)burst(a,a.h+PI,'block',1.2);tone(523,784,.16,'triangle',.08);tone(784,1174,.3,'triangle',.06);a.cheerful=2.4;signal('recit',{don:q})}
 J.offrir=offrir
 const annoncer=(q,fin)=>{const [n,s]=L9.dons[q]||['',''];offrir(q);jouer(J.montrer?J.montrer(q,n,s):[['',s,{cam:q==='cape'?'dos':'toi',geste:'joie',qui:n}]],fin)}
 let cours=null
 const finir=()=>{const p=P(),i=rang(p.id);delete E.echecs[p.id];signal('recit',{fini:p.id})
  if(i+1<PAS.length){E.pas=PAS[i+1].id;garder();poser9();lancer()}else{E.fini=1;garder();poser9();lancer()}}
 const poser9=()=>{const o=acteur;if(o?.va){const f=o.va[3];o.va[3]=()=>{f?.();poser()};const q=P();habiller();marquer();if(q.a)retenir(q.a);return}poser()}
 const lancer=()=>{const p=P();cours={p,vu:false,attend:0,fait:false};ecrire(but(p));if(!roam.active)return;if(E.carte<p.ch&&!E.fini){E.carte=p.ch;garder();carte(p.ch)}
  if(E.fini){ecrire('');return}if(p.t==='film'&&!p.ou){if(p.place&&!near(p.place,9))placer(...p.place);jouer(p.dit,finir);return}if(p.t==='combat'&&E.gagnes[p.id]){const c=lieuDe(p.ou);if(c&&!near(c,4))placer(c[0],c[1]+2,0);conclure(p);return}if(p.t==='miroir'){E.reflet=1;garder();reflet13.ouvrir({fin:finir});return}if(p.t==='arme'){if(E.arme)finir();else armer9(finir);return}
  if(p.t==='fin'){jouer(p.dit,finir);return}if(p.t==='don'&&!p.ou&&!p.a){arriver(p);return}guider()}
 J.lancer=lancer
 const near=(o,r)=>hypot(here.x-o[0],here.z-o[1])<r
 const commencerService=p=>{if(duty.done.includes(p.quoi)){finir();return}duty.open[p.quoi]??={s:0,n:0};saveDuty();scatter();ecrire(but(p));guider()}
 const payer=(p,fin)=>{purse.coins-=p.prix;savePurse();coinSound();hudKey='';fin()}
 const manque=(p,n)=>{const e=p.a==='garin'?1:0,qui=personne(p.a),L=Object.keys(errands).filter(k=>!duty.done.includes(k)&&!duty.open[k]),k=L[0];speak(e?'Garin, forgeron':'',L9.manque[e].replace('{n}',n),[...(k?[['Trouver un service',()=>{const o=personne(errands[k].from);if(o)guideTo({name:o.name,reach:2.4,get x(){return o.x},get z(){return o.z}})}]]:[]),['Aller pêcher',()=>{const d=doors.find(d=>d.id==='peche');if(d)guideTo(d)}],['Plus tard',hush]],qui)}
 const arriver=p=>{
  cours.vu=true;if(p.t==='va'){finir();return}if(p.t==='film'){jouer(p.dit,finir);return}
  if(p.t==='parle'){jouer(p.dit,finir);return}if(p.t==='don'){jouer(p.dit,()=>p.quoi==='chien'?finir():annoncer(p.quoi,()=>p.apres?jouer(p.apres,finir):finir()));return}
  if(p.t==='service'){if(!duty.open[p.quoi])jouer(p.dit,()=>commencerService(p));return}
  if(p.t==='achat'||p.t==='forge'){const court=p.prix-purse.coins,deja=E.dits[p.id],L=deja?p.dit.slice(-1):p.dit;E.dits[p.id]=1;garder();jouer(L,null,{boutons:court>0?[['Il me manque '+court+(court>1?' pièces':' pièce'),()=>manque(p,court)]]:[[(p.t==='forge'?'Répare-la':'Je les prends')+' · '+p.prix,()=>payer(p,()=>{if(p.t==='forge'){E.armes[E.arme]=p.etat;garder();habiller();burst(a,a.h+PI,'block',1.4);clangue()}else offrir(p.quoi);jouer(J.remis?J.remis(p.t==='forge'?'arme':p.quoi,p.apres):p.apres,finir)})],['Plus tard',null]]});return}
  if(p.t==='combat'){const deja=E.dits[p.id],L=deja?p.dit.slice(-1):p.dit;E.dits[p.id]=1;garder();jouer(L,null,{boutons:[['En lice !',()=>combattre(p)],['Pas encore',null]]});return}
  if(p.t==='maison'){entrerChezToi(p);return}}
 const clangue=()=>{for(let i=0;i<3;i++)later(()=>{tone(1240,1180,.22,'triangle',.06);foley(3000,900,.08,.12)},i*260)}
 const entrerChezToi=p=>{if(roomNow)return;tone(440,392,.2,'triangle',.05);foley(500,180,.5,.2);const attendre=()=>{if(roomNow===rooms.logis&&!veiled)jouer(p.dit,finir);else later(attendre,120)};enterRoom('logis');if(roomNow===rooms.logis)jouer(p.dit,finir);else later(attendre,300)}
 const vivre=d=>{
  bougerBarriere(d);jouerActeur(d);if(attend13&&J.on){if(speech||reflet13.on||veiled)return;attend13=false;lancer();return}
  if(!J.on||!cours||E.fini)return;const p=cours.p;if(p!==P()){lancer();return}
  if(carteOn>0&&!film){carteOn-=d;if(carteOn<=0){carteOn=0;fermerCarte()}}if(film||pastime||speech||sheet||veiled||typeof passe!=='undefined'&&passe)return
  ecrire(but(p))
  if(p.t==='jeu'){if(p.quoi==='bras'&&strength>=1)cours.fait=true;if(cours.fait&&!cours.suite){cours.suite=1;const n=personne(p.apres?.[0]?.[0]);if(n&&n.jour&&n.x>-60)retenir(n.id);jouer(p.apres,finir);return}}
  if(roomNow)return;const c=cible(p);if(!c)return;if(!goal)guider();else if(goal.recit){goal.x=c[0];goal.z=c[1]}
  const L=hypot(here.x-c[0],here.z-c[1]);if(p.t==='service'&&duty.open[p.quoi]||p.t==='jeu')return
  if(L>c[2]+1.6){cours.vu=false;cours.attend=0}if(!cours.vu&&L<c[2])arriver(p)}
 {const s0=roam.step;roam.step=function(d){s0.call(roam,d);if(J.on||acteur||barriere)vivre(d)}}
 const attendu=()=>{const p=cours?.p;if(!J.on||!p||E.fini||film||roomNow||p.t==='jeu'||p.t==='service'&&duty.open[p.quoi]||p.t==='va')return null;const c=cible(p);return c&&hypot(here.x-c[0],here.z-c[1])<c[2]+.5?p:null}
 {const k0=roam.key;roam.key=function(k){if(!J.on||pastime||sheet||speech){k0.call(roam,k);return}if(k==='arena'){versLArene();return}
  if(['act','take','hit'].includes(k)){const p=attendu();if(p){arriver(p);return}}k0.call(roam,k)}}
 {const h0=townHud;townHud=function(){h0();const p=!sheet&&!speech&&!pastime&&attendu();if(!p)return;const s=p.t==='combat'?'Défier '+L9.rivaux[p.rival].nom.split(' ')[0]:p.t==='maison'?'Ouvrir la porte':p.a&&personne(p.a)?'Parler à '+personne(p.a).name:'';if(!s||nearShop&&chez[p.a]!==nearShop.id&&p.a)return;const o=$('#act');if(o.hidden||o.textContent!==s){o.hidden=false;setText('#act',s)}}}
 const versLArene=()=>{const p=P();if(p.t==='combat'&&!E.fini&&E.dits[p.id]){combattre(p);return}if(p.t==='combat'&&!E.fini){guider(true);say(p.but,2.6);return}if(!E.arme){say('Il te faut d\u2019abord un adversaire',2.2);guider();return}amical()}
 const amical=()=>{const L=passants.filter(r=>r.look),r=L[floor(Math.random()*L.length)],f=clamp((L9.rivaux[P().rival]||prochain()).force-.05,.24,1.05);J.duel={r:{nom:r.nom,mot:r.mot,tenue:r.look,pieces:{...E.pieces},arme:r.arme||'sword',etat:max(1,E.armes[E.arme]||0),force:f,manner:{...r.manner,learns:false},souffle:f<.5?1:2,prix:round9(8+14*f),conseil:'Varie tes coups, et garde un peu de souffle.'},amical:true,essais:0};preparer()}
 const prochain=()=>{for(let i=max(0,rang(E.pas));i<PAS.length;i++)if(PAS[i].rival)return L9.rivaux[PAS[i].rival];return L9.rivaux.veilleur}
 const combattre=p=>{J.duel={p,r:L9.rivaux[p.rival],essais:E.echecs[p.id]||0};preparer()}
 const preparer=()=>{goal=null;bot=true;tour=null;veil(()=>reset())}
 J.combattre=id=>{const p=PAS.find(q=>q.id===id);if(p)combattre(p)}
 const force9=D=>{const k=min(3,max(0,D.essais-1));return D.r.force-.06*k},maniere9=D=>{const k=min(3,max(0,D.essais-1)),m=D.r.manner;return {...m,guard:(m.guard??1)*(1-.15*k),calm:(m.calm??1)*(1+.12*k),souffle:D.r.souffle}}
 const ficheDe=id=>{const r=L9.rivaux[id];return {nom:r.nom,look:r.tenue,arme:r.arme,maniere:{...r.manner,learns:false},force:r.force-.06*min(3,max(0,(J.duel?.essais||0)-1)),souffles:r.souffle,ruse:r.manner?.ruse,pieces:r.pieces,etat:r.etat}}
 compositions.recit=()=>{const r=J.duel.r,c={rivaux:r.camps.map(ficheDe),quota:1,cran:J.duel.p.ch>3?2:1,delai:.7};return r.allie?{...c,allies:[ficheDe(r.allie)],souffle:2,secours:1}:{...c,souffle:2,regain:25}}
 prix9.recit=30;suite9.recit=' et l\u2019autre'
 {const s0=staging;staging=()=>J.duel?.r.arene||s0?.()||''}
 {const r0=reset;reset=(...x)=>{
  const D=J.duel;if(!J.on||wire||!bot||foeLook?.lesson){if(J.duel&&!J.on)J.duel=null;if(!J.on||foeLook?.lesson){depouiller();ranger9()}r0(...x);return}
  if(!D){r0(...x);return}coucher();a.nippes={...E.pieces};if(b)b.nippes=D.r.camps?null:{...D.r.pieces};modeCourant=D.r.camps?'recit':'duel'
  foeLook=D.r.camps?{melee:true,recit:true}:{name:D.r.nom,look:{...starter,...D.r.tenue},recit:true};if(D.r.camps)panoplies.garde=false;if(D.p?.id==='colin'&&!D.essais&&typeof entree==='object')entree.faite=false;r0(...x)}}
 const depouiller=()=>{const moi=typeof debut13==='object'&&debut13.actif();for(const p of fighters)if(!(moi&&p===a)&&(p.nippes||p.etatArme!=null)){p.nippes=null;p.etatArme=undefined;p.enBraies=false;N.teinter(p)}if(N.rateliers<2)N.ranger(2)}
 const places9=[],sable=[['sword',-1.62,-2.1,2.2],['axe',1.62,2.1,-.9],['hammer',-3.5,2.9,.7],['spear',3.4,-3.1,2.6]]
 const semer=D=>{const premier=D.p?.id==='colin'
  if(!places9.length)for(const o of plinths)places9.push([o,o.x,o.z,o.turn])
  for(const [o,x,z,h] of places9)if(o.x!==x||o.z!==z)settlePad(o,x,z,h)
  if(premier)plinths.forEach((o,i)=>{const s=sable[i];if(s){settlePad(o,s[1],s[2],s[3]);rackDisplay(o,s[0])}else rackDisplay(o,'hands')});else for(const o of plinths)if(o.type==='sun'&&(D.p?.ch||1)<5)rackDisplay(o,'hands')}
 const ranger9=()=>{for(const [o,x,z,h] of places9)if(o.x!==x||o.z!==z)settlePad(o,x,z,h)}
 const regler=()=>{
  const D=J.duel;if(!J.on||wire||!bot||foeLook?.lesson)return
  if(!D){a.etatArme=E.arme?E.armes[E.arme]:undefined;if(a.nippes!==E.pieces)N.mettre(a,E.pieces);N.armer(a,E.arme||'hands',a.etatArme??0);ranger9();return}
  const r=D.r,vieux=r.mains||(D.p?.ch||1)<3;N.ranger(vieux?0:(D.p?.ch||5)<5?1:2);semer(D)
  if(!r.camps){skill=force9(D);manner=maniere9(D);N.mettre(b,r.pieces);N.armer(b,r.arme,r.etat);b.souffles=b.reserve=r.souffle;if(typeof donnerVisage==='function')donnerVisage(b,visageDe(r.nom))}
  N.mettre(a,E.pieces);if(r.mains)N.armer(a,'hands');else N.armer(a,E.arme||'hands',E.armes[E.arme]??0);a.souffles=a.reserve=2
  if(typeof variete==='object'){variete.heure=r.heure||'or';variete.poser?.()}D.depuis=0;D.tenu=false;b.lastMeter=a.lastMeter=-1;flammesNeuves()}
 const flammesNeuves=()=>{if(typeof flammes==='function')flammes()}
 {const l0=entree.lever;entree.lever=(...x)=>{regler();l0(...x)}}
 {const q0=melee.equiper;melee.equiper=p=>{q0(p);const c=p.fiche9;if(c?.pieces){N.mettre(p,c.pieces);N.armer(p,c.arme||'sword',c.etat??2)}else if(p.nippes){p.etatArme=undefined;N.mettre(p,null)}}}
 {const q0=fight.quest;fight.quest=(p,q)=>{const D=J.duel;if(D&&p!==a&&(p===b||!D.r.camps)){if(D.r.nue)return p.quest9=null;if(D.r.hesite&&D.depuis<D.r.hesite+(a.weapon==='hands'?6:0))return p.quest9=null}return q0(p,q)}}
 {const q0=presente.qui;presente.qui=p=>{const f=q0(p),D=J.duel;if(!D||!J.on)return f;const r=p===b&&!D.r.camps?D.r:p!==a?Object.values(L9.rivaux).find(o=>o.nom===f.nom):null;if(r){f.mot=r.mot;f.titre=r.titre||f.titre}f.role=D.amical?p===a?'Toi':'De passage':p===a?'Chapitre '+D.p.ch:r&&D.r.allie&&r===L9.rivaux[D.r.allie]?'À tes côtés':'Combat '+numero(D.p)+' sur '+total;return f}}
 presente.titre=()=>{const D=J.on&&J.duel;return !D?'':D.amical?'Pour la main':D.p.id==='colin'?'Premier combat':D.p.id==='galeran'?'La finale':D.p.id==='veilleur'?'Le dernier combat':'Combat '+numero(D.p)}
 const total=PAS.filter(p=>p.t==='combat').length,numero=p=>PAS.filter(q=>q.t==='combat').indexOf(p)+1
 listeners.push((name,e)=>{
  const D=J.duel;if(name==='town'&&e.open){J.duel=null;ranger9();if(J.on){say('',.01);poser()}else depouiller();return}
  if(!J.on)return
  if(name==='round'){if(!D)return;if(D.r.nom)say(D.amical?D.r.nom:D.r.camps?'Deux contre '+(D.r.allie?'deux':'toi'):D.r.nom,2.4);el('#again',o=>o.textContent='Retenter');objectifDuel();return}
  if(name==='tick'&&D&&!roam.active){D.depuis+=e.d;if(a.weapon!=='hands')D.tenu=true;if(!a.k&&a.weapon==='hands'&&!D.dit&&D.r.mains&&D.depuis>7){D.dit=1;say('Les armes par terre sont à qui les ramasse',2.6)}if((D.vuA=(D.vuA||0)-e.d)<0){D.vuA=.4;objectifDuel()}return}
  if(name==='service'&&cours?.p.t==='service'&&cours.p.quoi===e.k){const p=cours.p;if(p.apres)jouer(p.apres,finir);else finir();return}
  if(name==='end'&&D)verdict(D,e)})
 const objectifDuel=()=>{const D=J.duel;if(!D)return;ecrire(ended?'':D.r.mains&&a.weapon==='hands'?'Ramasse une arme sur le sable':D.amical?'Un petit combat, pour la main':'Bats '+(D.r.camps?D.r.allie?'les huissiers, avec Ronce':'Riffaud et Raffut':D.r.nom))}
 {const t0=tally;tally=function(what,n=1,tag){t0(what,n,tag);const p=cours?.p;if(!J.on||p?.t!=='jeu')return;if(p.quoi==='quintaine'&&what==='quintain'){if(n>=p.besoin)cours.fait=true;else say('Dame Brune en veut '+p.besoin,2.4)}if(p.quoi==='peche'&&what==='fish')cours.fait=true}}
 const verdict=(D,e)=>{
  D.fini=true;D.gagne=!!e.win;D.arme=a.weapon;D.etat=a.etatArme;ecrire('')
  if(e.win){if(D.p){E.gagnes[D.p.id]=1;E.echecs[D.p.id]=0;D.sable=armesDuSable();if(D.p.id==='colin')E.pas='arme';garder();setText('#verdict',D.p.id==='colin'?'Ta première victoire !':'Victoire !')}el('#again',o=>o.textContent=D.amical?'Encore un':D.p.id==='colin'?'Ta première arme':'Continuer');el('#toTown',o=>{o.hidden=!D.amical;o.textContent='En ville'})}
  else{if(D.p){E.echecs[D.p.id]=(E.echecs[D.p.id]||0)+1;D.essais=E.echecs[D.p.id];garder();setText('#verdict',e.draw?'Égalité':'Presque !')}el('#again',o=>o.textContent='Retenter');el('#toTown',o=>{o.hidden=false;o.textContent='En ville'})}
  const g=$('#gain');if(g&&!e.win&&D.r.conseil)g.textContent=(g.textContent||'')+'\n'+D.r.conseil;el('#finish',o=>o.classList?.add?.('recit9'))}
 {const s0=fight.score;fight.score=()=>{const D=J.duel;if(D?.fini&&D.p)return D.gagne?D.p.t==='combat'&&D.r.camps?'Ils sont à terre, et tu tiens debout':s0?.()||D.r.nom+' est à terre':'« '+D.p.perdu+' »';return s0?.()}}
 listeners.push(name=>{if(name==='round')el('#finish',o=>o.classList?.remove?.('recit9')),el('#toTown',o=>{if(!J.duel)o.hidden=false})})
 el('#again',o=>{const was=o.onclick;o.onclick=(...x)=>{const D=J.on&&J.duel;if(!D){was?.(...x);return}if(!D.gagne||D.amical){if(D.amical)amical();else combattre(D.p);return}apresVictoire(D)}})
 el('#toTown',o=>{const was=o.onclick;o.onclick=(...x)=>{const D=J.on&&J.duel;if(!D){was?.(...x);if(J.on&&roam.active){placer(0,33.6,PI);poser();lancer()}return}rentrer(D.p)}})
 const rentrer=(p,suite)=>{veil(()=>{J.duel=null;foeLook=null;manner=null;$('#finish').hidden=true;roam.enter();const c=p&&lieuDe(p.ou||p.a);if(c&&c[1]>27){const o=ouRival(p)||c,dx=33.6-c[1],n=[o[0]+(o[0]>8?-1.9:o[0]<-20?1.9:0),o[1]+(abs(o[0])>8?.5:o[1]<34?2.1:-2)];placer(n[0],n[1],atan2(n[0]-o[0],n[1]-o[1]))}else placer(0,33.6,PI);poser();if(suite)suite();else{lancer();if(cours)cours.vu=true}})}
 const apresVictoire=D=>{const p=D.p;if(a.weapon!=='hands'&&weaponStats[a.weapon])D.arme=a.weapon
  if(p.id==='colin'){armer9(()=>rentrer(p,finir),D);return}rentrer(p,()=>conclure(p))}
 const conclure=p=>jouer(p.gagne,()=>p.don?annoncer(p.don,finir):finir())
 {const base=payday;payday=e=>{const D=J.duel;if(paid||!bot||wire||!J.on||!D)return base(e)
  const avant=purse.coins,g=base(e);if(!g)return g;const lignes=[[e.win?'Victoire':e.draw?'Égalité':'Courage',e.win?D.r.prix:e.draw?6:4],...g.lines.filter(l=>/^Contrat/.test(l[0]))].filter(l=>l[1]>0);g.lines=lignes;g.total=lignes.reduce((s,l)=>s+l[1],0);purse.coins=avant+g.total;savePurse();return g}}
 const armesDuSable=()=>{const L=[...new Set([...plinths,...strays].filter(o=>o.model&&o.type!=='sun'&&o.type!=='hands').map(o=>o.type))];return L.length?L:['sword','axe','hammer','spear']}
 let butin=null
 const prendreArme=k=>{E.armes={[k]:0};E.arme=k;purse.owned.arme=[k];purse.worn.arme=k;savePurse();garder();accorder();a.armeVille=k;tone(523,784,.16,'triangle',.09);tone(784,1174,.3,'triangle',.07);foley(1800,700,.2,.2);signal('recit',{arme:k})}
 const armer9=(fin,D)=>{
  const tenue=D?.arme&&D.arme!=='hands'&&D.arme!=='sun'?D.arme:'',L=tenue?[tenue]:D?.sable||['sword','axe','hammer','spear'];let choix=L[0]
  const garde=()=>{butin?.remove?.();butin=null;prendreArme(choix);if(dom)document.body.classList.remove('butin9');fin()}
  if(!dom||typeof $('#finish').append!=='function'){speak('Ta première arme',tenue?L9.armes[choix].nom[0]+'. '+L9.armes[choix].mot:'Tu as gagné à mains nues. Laquelle gardes-tu ?',L.map(k=>[tenue?'La garder':L9.armes[k].nom[0],()=>{choix=k;garde()}]));return}
  butin?.remove();butin=make('div','');butin.id='butin9';butin.setAttribute('role','dialog');const boite=make('div','panel'),photo=make('div','photos9'),nom=make('strong',''),mot=make('p',''),usage=make('small','',typeof quete13t==='object'?quete13t.usage.arme:''),b9=make('button','gold','La garder');b9.type='button';b9.onclick=garde
  const montre=()=>{nom.textContent=L9.armes[choix].nom[0];mot.textContent=L9.armes[choix].mot;for(const e of photo.children)e.classList.toggle('on',e.dataset.k===choix)}
  photo.append(...L.map(k=>{const e=make('button','');e.type='button';e.dataset.k=k;e.setAttribute('aria-label',L9.armes[k].nom[0]);e.append(N.photo(k,0));e.disabled=L.length<2;e.onclick=()=>{choix=k;foley(1300,700,.12,.1);montre()};return e}));photo.classList.toggle('seule9',L.length<2)
  boite.append(make('div','kicker',tenue?'Elle est à toi':'Tu as gagné à mains nues'),make('h2','','Ta première arme'),photo,nom,mot,usage,b9);butin.append(boite);document.body.append(butin);document.body.classList.add('butin9');montre();b9.focus?.({preventScroll:true})
  later(()=>{for(let i=0;i<wishes.length*2+2;i++)develop();if(!roam.active){draw();finir14()}},60)}
 let carteOn=0,carteE=null
 const carte=ch=>{const c=L9.chapitres[ch-1],av=L9.chapitres[ch-2];J.carte=ch;if(!dom)return;carteOn=2.9;document.body.classList.add('carte9');if(!carteE){carteE=make('div','');carteE.id='chapitre9';carteE.setAttribute('role','status');carteE.onclick=()=>{if(carteOn>0)carteOn=.001;else fermerCarte()};document.body.append(carteE)}
  const q=make('div','');q.append(...(av?[make('em','',av.fin)]:[]),make('small','','Chapitre '+ch),make('strong','',c.nom),make('span','',c.ou));carteE.replaceChildren(q);carteE.classList.remove('on');void carteE.offsetWidth;carteE.classList.add('on');tone(392,587,.5,'triangle',.07);later(()=>tone(587,784,.7,'triangle',.05),260);}
 const fermerCarte=()=>{carteE?.classList.remove('on');document.body?.classList?.remove('carte9')}
 const fermer=()=>{if(film)finFilm(false);butin?.remove?.();butin=null;coucher();for(const id of [...postes.keys()])rendre9(id);tenus.clear();if(barriere){fermerRue(false);barriere.ouvre=1;barriere.g.visible=false}cours=null;heureA='';ciel9(null);if(dom){document.body.classList.remove('butin9');fermerCarte()}carteOn=0;goal=null}
 const non=k=>{const [q,s]=L9.refus[k];speak(q,s,[['D\u2019accord',hush]])}
 {const o0=openSheet;openSheet=(shop,...x)=>{
  if(!J.on||E.fini){o0(shop,...x);return}const p=attendu();if(p&&p.a&&chez[p.a]===shop.id){arriver(p);return}
  const T9={forge:apres('neuve')?null:['etabli9'],heaumier:[...(E.pieces.casque?['heaume']:[]),...(E.pieces.cimier?['cimier']:[]),...(E.pieces.ecu?['ecu']:[]),...(E.pieces.plastron&&E.pieces.jambes?['armure']:[])],tailleur:E.pieces.cape?null:[],menagerie:[...(apres('chien')?['compagnon']:[]),...(E.clef?['monture']:[])],registre:null}[shop.id]
  if(Array.isArray(T9)&&!T9.length){const n=personne(Object.keys(chez).find(k=>chez[k]===shop.id));speak(n?n.name+', '+n.job:shop.who,{heaumier:'Reviens avec quelque chose à mettre dessus. Une armure, par exemple.',tailleur:'Une cape, sur des braies ? Non. J\u2019ai une réputation.',menagerie:L9.refus.monture[1]}[shop.id]||shop.say,[['D\u2019accord',hush]],n);return}
  o0(T9?{...shop,tabs:T9}:shop,...x)}}
 panes.etabli9=(body,cta)=>{cta.hidden=true;body.className='pane etabli9';const k=E.arme,e=E.armes[k]??0;$('#sheetNote').textContent='Garin répare et vend au bon moment. L\u2019histoire te dira quand.';const c=make('div','arme9');c.append(k?N.photo(k,e):make('i','meuble','?'),make('strong','',k?L9.armes[k].nom[e]:'Pas encore d\u2019arme'),make('span','',k?L9.armes[k].mot:'Elle se gagne sur le sable.'));body.replaceChildren(c)}
 for(const D of doors)garderPorte(D);Object.defineProperty(doors,'push',{configurable:true,writable:true,value(...L){for(const D of L)garderPorte(D);return Array.prototype.push.apply(doors,L)}})
 function garderPorte(D){if(D.recit9)return;const k={logis:'logis',tournoi:'tournoi',galascene:'gala',galalice:'gala'}[D.id];if(!k)return;D.recit9=1;const o0=D.open;D.open=(...x)=>{if(J.on&&!E.fini){const p=attendu();if(p&&p.ou===D.id){arriver(p);return}if(k==='logis'?!E.clef:true){non(k);return}}o0?.(...x)}}
 {const t0=talk;talk=n=>{if(J.on&&!E.fini){const p=attendu();if(p&&p.a===n.id){arriver(p);return}if(!E.ouvert&&n.id==='garde2'){speak(n.name+', '+n.job,L9.refus.ville[1],[['J\u2019y vais',hush]],n);return}}t0(n)}}
 {const r0=ride;ride=function(){if(J.on&&!E.clef&&!E.fini&&purse.worn.monture==='pied'){say(L9.refus.monture[1],3);return}r0()}}
 listeners.push(name=>{if(name==='look'&&J.on&&E.arme){const k=purse.worn.arme;if(weaponStats[k]&&k!==E.arme){E.armes[k]??=2;E.arme=k;garder()}habiller()}if(name==='draw'&&roam.active)nommer()})
 {const l0=lancerMode;lancerMode=function(...x){J.sortir();return l0(...x)}}
 el('#play',o=>{const was=o.onclick;o.onclick=(...x)=>{J.sortir();return was?.(...x)}})
 let sur9=0
 accueil.rayons?.push(o=>{if(!partie.commencee('histoire'))return null
  const g=o.geste(sur9?'Appuie encore pour effacer':'Recommencer l\u2019histoire',sur9?'Ton arme, ton armure et ta maison de l\u2019histoire':'Depuis le premier pas, en braies et sans une pièce',()=>{
   if(!sur9){sur9=setTimeout(()=>{sur9=0;if(accueil.ouvert)o.peindre()},4000);o.bruit('choix');o.peindre();return}clearTimeout(sur9);sur9=0;J.effacer();o.peindre();o.mot('Une nouvelle histoire t\u2019attend.');o.bruit('destination')})
  if(sur9)g.classList.add('sur10');return o.rayon('Histoire','confort',g)})
}
//@@ neige.js
'use strict'
const horloge12=()=>(typeof performance==='object'?performance.now():Date.now())/1000
const neige12={
 etat:new T.Vector4(0,0,0,0),
 cadre:contact.cadre,
 abri:null,lueur:null,fait:'',besoin:()=>roam.active||saisons12.air.sol>.02||saisons12.air.pluie>.02,
 grains:{k:12,rayon:.26,lueur:2.5},
 secs:{},
 glsl:{}
}
Object.assign(airs,{uEtat12:{value:neige12.etat},uCadre12:{value:new T.Vector4(0,0,0,0)},uAbri12:{value:null},uLueur12:{value:null},uVoile12:ciel.commun.uVoile,uTrace12:{value:null},uFoulee12:{value:new T.Vector4(0,0,0,0)},uGel12:{value:0},uSec18:{value:new T.Vector4()}})
neige12.glsl.outils=`uniform sampler2D uAbri12,uLueur12;uniform vec4 uSec18;uniform vec4 uCadre12,uEtat12;float neigeux=0.;
 // 1 à ciel ouvert, 0 sous un toit. P : lieu de la ville ; y : hauteur du point.
 // uSec18 : un rond sec [lieu de la ville, hauteur, rayon au carré]. Ce que l'on vient d'apporter pour une présentation n'a pas eu le temps de blanchir (tambour.js).
 float libre12(vec2 P,float y){if(uSec18.w>0.){vec2 z18=P-uSec18.xy;if(y<uSec18.z&&dot(z18,z18)<uSec18.w)return 0.;}if(uCadre12.z<=0.)return 1.;vec2 q=(P-uCadre12.xy)*uCadre12.zw;if(q.x<=0.||q.x>=1.||q.y<=0.||q.y>=1.)return 1.;float h=textureLod(uAbri12,vec2(q.x,1.-q.y),0.).r;return mix(1.,smoothstep(-.46,-.13,y-h),smoothstep(.01,.22,abs(h)));} // zéro : rien au-dessus. Le quai est plus bas que zéro, il n'est pas couvert pour autant
 // L'or des fenêtres et des lampes : fort au ras de la rue, nul au-dessus des toits.
 vec3 lueur12(vec2 P,float y){if(uCadre12.z<=0.)return vec3(0.);vec2 q=(P-uCadre12.xy)*uCadre12.zw;if(q.x<=0.||q.x>=1.||q.y<=0.||q.y>=1.)return vec3(0.);float l=textureLod(uLueur12,vec2(q.x,1.-q.y),0.).r;l*=l;return mix(vec3(1.,.47,.15),vec3(1.,.70,.36),min(1.,l*1.4))*l*(1.-smoothstep(2.6,7.5,y));}
`
neige12.glsl.avant=`
 #ifndef GENS
 vec3 dPx9=dFdx(vSol),dPy9=dFdy(vSol);vec2 P9=vec2(vSol.x*uPlan.x-vSol.z*uPlan.y,vSol.x*uPlan.y+vSol.z*uPlan.x);float ville9=smoothstep(38.,44.,P9.y),y9=ville9>0.?vSol.y+1.6*smoothstep(18.,29.2,P9.x)*ville9:vSol.y,up9=0.,L9=1.,e9=0.,loin9=0.;vec3 s9=nMonde;bool vif9=false;
 if(uAbri<.5&&uEtat12.x+uEtat12.z>.004&&(abs(nMonde.y)>.1||y9<.34||uEtat12.z>.004||vCode.x==6.)){
  vec3 g9=cross(dPx9,dPy9),v9=cameraPosition+vec3(0.,uHausse,0.)-vSol;if(dot(g9,v9)<0.)g9=-g9;g9*=inversesqrt(dot(g9,g9)+1e-18); // la facette telle qu'on la voit, quel que soit son sens. Sur les montagnes (loin9), seul le relief lissé compte, sinon on verrait leurs triangles
  if(dot(nMonde,g9)<0.)s9=-nMonde;loin9=step(19600.,dot(vSol.xz,vSol.xz));up9=mix((g9.y+s9.y)*.5,s9.y*1.12,loin9);vif9=up9>.155||y9<.34||uEtat12.z>.004||vCode.x==6.;
  if(vif9){L9=libre12(P9+vec2(s9.x*uPlan.x-s9.z*uPlan.y,s9.x*uPlan.y+s9.z*uPlan.x)*.24,vSol.y+.03);e9=uEtat12.x*L9*smoothstep(.16,.62,up9);couvert=e9>.615&&vCode.x!=6.&&vCode.y!=3.&&vGlow==0.;}}
 #endif
`
neige12.glsl.murs=`
 #ifdef GENS
 if(uAbri<.5&&uEtat12.x+uEtat12.y+uEtat12.z>.004){
  vec2 P9=vec2(vSol.x*uPlan.x-vSol.z*uPlan.y,vSol.x*uPlan.y+vSol.z*uPlan.x);
  float L9=libre12(P9,vSol.y+.12),n9=texture2D(uVoile12,vec2(P9.x+vSol.y*.4,P9.y)*1.9+vUvw.xy*.7).g,k9=uEtat12.y*L9*smoothstep(.40,.86,nMonde.y)*1.35-.52*n9;k9=smoothstep(0.,.18,k9);
  diffuseColor.rgb*=1.-.26*uEtat12.z*L9*smoothstep(-.3,.6,nMonde.y);
  if(vCode.x!=9.)k9=0.; // la poudre tient sur les habits et les chapeaux ; sur une joue, un nez, une paupière, elle fond : le boulanger avait la figure blanche (29 décembre 2026)
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.60,.66,.74),k9);weave.a=mix(weave.a,.5+.6*k9,k9);neigeux=k9;lustre*=1.-k9;}
 #else
 if(vif9||uEtat12.x>.004&&uAbri<.5&&weave.a<.28){ // sur un mur droit, un peu de givre se prend quand même dans les creux
  // Sur un mur, le grain suit le mur ; à plat, il suit le sol.
  bool plat9=abs(s9.y)>.72;vec2 h9=plat9?P9:vec2(abs(s9.x)>abs(s9.z)?vSol.z:vSol.x,vSol.y*1.2),hx9=plat9?vec2(dPx9.x*uPlan.x-dPx9.z*uPlan.y,dPx9.x*uPlan.y+dPx9.z*uPlan.x):vec2(abs(s9.x)>abs(s9.z)?dPx9.z:dPx9.x,dPx9.y*1.2),hy9=plat9?vec2(dPy9.x*uPlan.x-dPy9.z*uPlan.y,dPy9.x*uPlan.y+dPy9.z*uPlan.x):vec2(abs(s9.x)>abs(s9.z)?dPy9.z:dPy9.x,dPy9.y*1.2);
  float g9n=mix(1.,.085,loin9);vec4 n9=textureGrad(uVoile12,h9*g9n/3.1,hx9*g9n/3.1,hy9*g9n/3.1),m9=textureGrad(uVoile12,h9*g9n/.71+.4,hx9*g9n/.71,hy9*g9n/.71);float D9=uEtat12.x; // sur les montagnes, à plus de cent quarante mètres, de grandes plaques au lieu d'un grain
  // Mouillé : la pierre fonce, les coulures brillent.
  if(uEtat12.z>.004){float eau9=uEtat12.z*L9*(.34+.66*smoothstep(-.1,.7,up9))*mix(.6,1.,m9.b);diffuseColor.rgb*=1.-vec3(.36,.33,.29)*eau9;lustre=max(lustre,.85*eau9*smoothstep(.05,.8,up9));}
  // Les feuilles d'été s'en vont : sous le givre, le c\u0153ur des arbres redevient brindilles.
  if(vCode.x==6.&&vColor.b<vColor.r*1.05)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.115,.085,.066)*(.6+1.1*dot(diffuseColor.rgb,vec3(1.8))),D9*.85);
  // Épaisseur : pleine à plat, encore bonne sur un toit raide, nulle sur un mur ; un bourrelet au pied des façades.
  // Le bourrelet lit son irrégularité dans le plan du sol : par le mur, elle changeait d'un coup à quarante-cinq degrés, et le pied des bornes, des pots et des poteaux montait en marche d'escalier.
  float pied9=0.;if(y9<.33&&y9>-.3){vec2 qx9=vec2(dPx9.x*uPlan.x-dPx9.z*uPlan.y,dPx9.x*uPlan.y+dPx9.z*uPlan.x),qy9=vec2(dPy9.x*uPlan.x-dPy9.z*uPlan.y,dPy9.x*uPlan.y+dPy9.z*uPlan.x);float q9=textureGrad(uVoile12,P9/2.3+.37,qx9/2.3,qy9/2.3).r;pied9=D9*L9*(1.-smoothstep(.02,.16+.26*q9+.05*(m9.g-.5),y9+.1))*(1.-smoothstep(.2,.5,abs(up9)));}
  float a9=e9*1.30-.50*(n9.r*.55+m9.g*.45)-(weave.a-.45)*.42*(1.-e9),k9=max(smoothstep(0.,.20,a9),smoothstep(.10,.60,pied9));
  if(k9>.002&&D9>.004){diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.585,.66,.79),vec3(.735,.785,.85),clamp(n9.g*.5+m9.r*.6,0.,1.)),k9);
   weave.a=mix(weave.a,.34+(m9.a-.5)*.50+(n9.r-.5)*1.3+k9*.66,k9);moule*=1.-k9;lustre*=1.-k9;poli*=1.-k9;filtre*=1.-k9;mince*=1.-k9;vitre*=1.-k9*.85;neigeux=k9;}
 }
 #endif
 `
neige12.glsl.eclat=`{
  #ifdef GENS
  vec2 P9=vec2(vSol.x*uPlan.x-vSol.z*uPlan.y,vSol.x*uPlan.y+vSol.z*uPlan.x);float y9=vSol.y+1.6*smoothstep(18.,29.2,P9.x)*smoothstep(38.,44.,P9.y);
  #endif
  if(uAbri<.5&&uGlow>.01)outgoingLight+=diffuseColor.rgb*lueur12(P9,y9)*uGlow*3.2;
  #ifndef GENS
  if(neigeux>.5){float d9=length(vViewPosition);if(d9<11.){vec3 c9=floor(vSol*130.);float h9=al(dot(c9,vec3(1.,37.,71.)));h9=fract(h9*9.+dot(normalize(vViewPosition),vec3(5.,3.,4.)));outgoingLight+=reflectedLight.directDiffuse*step(.990,h9)*2.4*(1.-smoothstep(4.,11.,d9))*neigeux;}}
  #endif
  }
 `
neige12.glsl.trace=`
 float trace12(vec2 P,float loin){
  float s12=loin>8.?textureLod(uTrace12,P,0.).r:0.;if(loin>10.)return s12;
  vec2 q=P*COTE12-.5,i=floor(q),f=q-i,f2=f*f,f3=f2*f,g=1.-f,w0=g*g*g/6.,w1=(4.-6.*f2+3.*f3)/6.,w3=f3/6.,w2=1.-w0-w1-w3,g0=w0+w1,g1=w2+w3,a=(i-.5+w1/g0)/COTE12,b=(i+1.5+w3/g1)/COTE12;
  float l12=g0.y*(g0.x*textureLod(uTrace12,a,0.).r+g1.x*textureLod(uTrace12,vec2(b.x,a.y),0.).r)+g1.y*(g0.x*textureLod(uTrace12,vec2(a.x,b.y),0.).r+g1.x*textureLod(uTrace12,b,0.).r);
  return mix(l12,s12,smoothstep(8.,10.,loin));}
 `.replaceAll('COTE12','1280.')
neige12.glsl.sol={
 debut:`float L12=uEtat12.x+uEtat12.z>.004?libre12(vPlan,vSol.y+.06):1.,eau12=uEtat12.z*L12*.40,patin12=0.;
 `,
 avant:`
  float passe12=0.,p12=0.,pas12=0.,anneau12=9.;vec4 a12=vec4(0.),b12=vec4(0.);
  if(uEtat12.x>.004){a12=texture2D(uVoile,vPlan/2.7);b12=texture2D(uVoile,vPlan/.62+.3);
   if(uFoulee12.w>.0){vec2 u12=abs(vPlan-uFoulee12.xy)*uFoulee12.z;float in12=smoothstep(.5,.45,max(u12.x,u12.y));if(in12>.0)pas12=(trace12(vPlan*uFoulee12.z,loin)*255.-128.)/127.*in12*(1.-smoothstep(9.,24.,loin)*.75);}
   // Là où l'on marche, la neige se tasse ; contre les murs, elle s'amoncelle.
   passe12=smoothstep(.40,.66,n1.b*.6+n2.r*.4)*(1.-vRim)*.55;p12=uEtat12.x*L12*1.46-.36*a12.r-passe12*.34+vRim*.30;if(uGel12>.003)anneau12=abs(length(vPlan-vec2(0.,67.))-6.2);
   couvert=anneau12>2.7&&p12-.87*(.44+.70*passe12)-max(0.,pas12)*.34>.27;}
 `,
 neige:`
  float k12=0.;
  if(uEtat12.x>.004){
   k12=couvert?1.:smoothstep(.02,.26,p12-(1.-turf*.5)*(ground0.h-.30)*(.44+.70*passe12)-max(0.,pas12)*.34*(1.-turf));
   float haut12=.110*a12.r+.030*b12.r-.055*pas12+.016*k12,f12=1.-.16*vRim;vec2 d12=vec2(dFdx(haut12),dFdy(haut12)); // la pente se lit d'un point à son voisin : aucune image de plus
   if(pas12!=0.)f12*=(1.-.40*smoothstep(.05,.9,pas12))*(1.+.20*max(0.,-pas12));
   vec3 c12=mix(mix(vec3(.555,.635,.775),vec3(.735,.785,.85),clamp(.15+a12.r*.55+b12.g*.40,0.,1.)),vec3(.50,.56,.665),passe12*.5)*f12;
   // Autour de la fontaine, l'eau a débordé et tout a pris : un anneau de glace, lisse sous un peu de poudre, rayé par les lames.
   if(anneau12<2.7){vec2 g12=vPlan-vec2(0.,67.);float r12=length(g12),o12=.16*(a12.r-.5)+.05*(b12.r-.5);patin12=uGel12*smoothstep(4.02,4.16,r12+o12*.6)*(1.-smoothstep(8.20,8.38,r12+o12));
    if(patin12>.003){float v12=atan(g12.x,g12.y),n12=texture2D(uVoile,vec2(v12*1.9,r12*.92)).b,m12=texture2D(uVoile,vec2(v12*3.1+.4,r12*1.7+v12*.35)).b,l12=1.-smoothstep(10.,20.,loin);
     float raie12=(smoothstep(.040,.0,abs(fract(n12*7.)-.5))+smoothstep(.034,.0,abs(fract(m12*6.)-.5)))*.5*l12,fis12=smoothstep(.022,.0,abs(texture2D(uVoile,vPlan/4.3).b-.5))*l12,poudre12=smoothstep(.53,.76,a12.r*.62+b12.g*.38);
     vec3 i12=mix(diffuseColor.rgb*vec3(.66,.92,1.10),vec3(.52,.73,.86),.76)*mix(.88,1.14,a12.g);i12=mix(i12,vec3(.74,.84,.91),clamp(raie12*.55+fis12*.75,0.,.9));i12=mix(i12,vec3(.66,.79,.88),smoothstep(.52,.72,b12.r)*.45);
     k12=mix(k12,poudre12*.70,patin12);diffuseColor.rgb=mix(diffuseColor.rgb,i12,patin12);ground0.d*=1.-patin12;ground0.h=mix(ground0.h,.55,patin12);d12*=1.-patin12*.7;pool=max(pool*(1.-patin12),patin12*.93);calme=patin12;}}
   diffuseColor.rgb=mix(diffuseColor.rgb,c12,k12);
   ground0.d=mix(ground0.d,d12,k12);ground0.h=mix(ground0.h,.55,k12);pool*=1.-k12;damp*=1.-k12;sec=1.-k12;}`,
 air:`if(uGlow>.003)outgoingLight+=diffuseColor.rgb*lueur12(vPlan,vSol.y+1.6*smoothstep(18.,29.2,vPlan.x)*smoothstep(38.,44.,vPlan.y))*uGlow*3.2;
`,
 ronds:`
   rip*=1.-calme;
   // La pluie : des ronds qui s'ouvrent dans les flaques, une goutte par case et par instant.
   if(uEtat12.w>.01&&pool>.05&&loin<17.){for(int i=0;i<2;i++){vec2 r12=vPlan*(i==0?3.1:4.7)+float(i)*7.3,c12=floor(r12),f12=fract(r12)-.5;vec3 h12=fract(sin(vec3(dot(c12,vec2(12.9,78.2)),dot(c12,vec2(39.3,11.1)),dot(c12,vec2(73.1,52.2))))*4375.5);float u12=fract(uTime*(.8+.5*h12.z)+h12.x);if(fract(h12.z*7.+floor(uTime*(.8+.5*h12.z)+h12.x)*.37)<uEtat12.w){vec2 v12=f12-(h12.xy-.5)*.4;float R12=length(v12)+1e-4,o12=(R12-u12*.46)*30.;rip+=v12/R12*sin(o12)*exp(-o12*o12*.10)*(1.-u12)*.16*(1.-smoothstep(9.,17.,loin));}}}
  `
}
neige12.glsl.feuilles=`if(uAbri<.5&&uEtat12.x>.004){vec3 n12=(vec4(normalize(vNormal),0.)*viewMatrix).xyz;vec2 P12=vec2(vLieu.x*uPlan.x-vLieu.z*uPlan.y,vLieu.x*uPlan.y+vLieu.z*uPlan.x);float sapin12=step(vCase.x,.5)*step(.5,vCase.y),q12=texture2D(uVoile,P12/1.3+vLieu.y*.6).g,D12=uEtat12.x;
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.105,.078,.062),vec3(.21,.165,.135),brin.a)*(.7+.6*q12),D12*.94*(1.-sapin12));
    float des12=smoothstep(-.68,-.20,(vec4(normalize(vViewPosition),0.)*viewMatrix).y); // sous l'arbre, on voit le dessous des feuilles : la neige est de l'autre côté. Elle y faisait de grandes plaques blanches au-dessus de la tête
    float k12=smoothstep(.02,.40,D12*(.30+1.05*smoothstep(-.75,.70,n12.y))*mix(.16,1.,des12)-.62*q12-(.55-brin.a)*.62-sapin12*(1.06-.52*brin.a));givre12=max(k12,D12*.94*(1.-sapin12));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.50,.585,.74),vec3(.735,.785,.85),clamp(brin.a*1.2,0.,1.)),k12*mix(1.,.90,sapin12));}
    if(uAbri<.5)diffuseColor.rgb*=1.-.22*uEtat12.z;
    `
neige12.glsl.bord=`float bord12(vec2 P,float pas){return (textureLod(uVoile,P*1.7+.3,clamp(log2(pas*435.),0.,8.)).g-.5)*.20+(pas<.011?(textureLod(uVoile,P*6.1+.7,clamp(log2(pas*1560.),0.,8.)).r-.5)*.055*smoothstep(.011,.006,pas):0.);}
`
neige12.glsl.sable=`
   if(uEtat12.x>.004){float e12=uEtat12.x*(.70+.62*smoothstep(8.,19.,rayon))*(1.-1.15*choc.x)+.55*choc.z*uEtat12.x-inc*.12,b12=bord12(P,pas),s12=e12-.74*bru.r-.36*bru2.r-(.5-sol.r)*1.5-max(0.,-foulee)*.30-mouille*.35+b12,k12=smoothstep(.055,.055+max(.105,pas*3.),s12)*(1.-choc.y),h12=smoothstep(.06,.42,s12);
    vec3 n12=mix(vec3(.47,.55,.70),vec3(.735,.785,.85),clamp(fin*.9+bru.g*.55+foulee*.5+b12*1.1,0.,1.))*mix(.86,1.,h12);
    if(pas<.0042){vec2 g12=floor(P*150.);float t12=fract(sin(dot(g12,vec2(12.9898,78.233)))*43758.5453);n12+=vec3(.55)*step(.985,fract(t12*7.+dot(vViewPosition,vec3(1.3,.7,.9))*.6))*smoothstep(.0042,.0022,pas)*h12;}
    diffuseColor.rgb=mix(diffuseColor.rgb*(1.+.70*smoothstep(.0,.62,mouille)*smoothstep(-.20,.06,s12)),n12,k12*.95);s12-=b12;h12=smoothstep(.0,.30,s12);relief=mix(relief,((sol.r-.5)*.15+foulee*.034)*.8+bru.r*.16+bru2.r*.30-.060*choc.y,h12)+h12*.022;mouille*=1.-k12;flaque*=1.-k12;inc*=1.-k12;}`
neige12.glsl.pres=`if(uEtat12.x>.004){float e12=uEtat12.x*(.70+.62*smoothstep(8.,19.,r))*(1.-1.15*choc.x)+.55*choc.z*uEtat12.x-inc*.12,b12=bord12(P,.002),s12=e12-.74*b.r-.36*s.a-(.5-s.r)*1.5-max(0.,-f)*.30+b12,k12=smoothstep(.055,.160,s12)*(1.-choc.y);h=mix(h,((s.r-.5)*.15+f*.034)*.8+(g-.8)*.006+b.r*.16+s.a*.30,k12)+k12*.018+smoothstep(.06,.42,s12)*.022;}`
neige12.glsl.cour=`if(uAbri<.5&&uEtat12.x+uEtat12.z>.004){vec3 n12=normalize(vNo);vec4 q12=texture2D(uVoile,vLieu.xz/2.7),r12=texture2D(uVoile,vec2(vLieu.x+vLieu.z*.4,vLieu.y+vLieu.z)/.71);float h12=smoothstep(.30,.75,n12.y),k12=smoothstep(.02,.30,uEtat12.x*h12*1.35-.50*q12.r-.22*r12.g);vec3 l12=outgoingLight/max(diffuseColor.rgb,vec3(.03));
    outgoingLight*=1.-uEtat12.z*(.16+.22*h12)*(1.-k12);outgoingLight=mix(outgoingLight,min(l12,vec3(2.2))*mix(vec3(.555,.635,.775),vec3(.735,.785,.85),clamp(q12.g*.6+r12.r*.5,0.,1.)),k12);}
   `
neige12.glsl.fer=`if(uEtat12.y>.004&&uAbri<.5){float haut12=dot(normalize(vNormal),viewMatrix[1].xyz);if(haut12>.52){float k12=smoothstep(.02,.24,uEtat12.y*smoothstep(.52,.95,haut12)*1.1-.48*grit(vRest*21.));if(k12>.004){diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.60,.66,.74),k12);gloss*=1.-k12;}}} // rien ne tient sur ce qui penche : le grain ne se calcule que là-haut
 `
if(layered){
 const G=neige12,avant=parements.assembler,partages=()=>{const u={};for(const k of ['uEtat12','uCadre12','uAbri12','uLueur12','uSec18','uPlan','uAbri'])u[k]=airs[k];return u}
 const reprises=new WeakSet(),blanchir=(m,fn)=>{if(!m||reprises.has(m))return m;reprises.add(m);const base=m.onBeforeCompile,cle=m.customProgramCacheKey();m.onBeforeCompile=function(s,r){base?.call(this,s,r);Object.assign(s.uniforms,partages());fn(s)};m.customProgramCacheKey=()=>cle+'-12';return m}
 G.blanchir=blanchir
 {const F=s=>{const dit=/uniform[^;]*\buAbri\b/.test(s.fragmentShader);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec2 uPlan;uniform vec4 uEtat12;float givre12=0.;'+(dit?'':'uniform float uAbri;')).replace('#include <normal_fragment_begin>',G.glsl.feuilles+'#include <normal_fragment_begin>').replace('vec3(1.35,1.28,.40)','mix(vec3(1.35,1.28,.40),vec3(.50,.55,.64),givre12)')},faire=futaie.matiere;for(const m of futaie.matieres.values())blanchir(m,F);futaie.matiere=(...q)=>blanchir(faire(...q),F)}
 if(piste.sol)blanchir(piste.sol.material,s=>{s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec4 uEtat12;').replace('   float relief29(vec2 P){','   '+G.glsl.bord+'   float relief29(vec2 P){').replace('/*neige29*/',G.glsl.pres).replace('float mouille=clamp(','float mouille=clamp(uEtat12.z*(.36+.62*bru2.r)+').replace('relief=mix(relief,(sol.r-.5)*.01,flaque);','relief=mix(relief,(sol.r-.5)*.01,flaque);'+G.glsl.sable)})
 {const F=s=>{s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec4 uEtat12;uniform float uAbri;').replace('#include <specularmap_fragment>',G.glsl.fer+'#include <specularmap_fragment>')},tailler9=suitMaterial;suitMaterial=function(...q){return blanchir(tailler9(...q),F)};for(const p of [a,b])for(const m of [p?.cloak,p?.hard])if(m)blanchir(m,F)}
 if(typeof matiereInterieure==='function'){const F=s=>{const dit=/uniform[^;]*\buAbri\b/.test(s.fragmentShader);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec4 uEtat12;'+(dit?'':'uniform float uAbri;')).replace('#include <opaque_fragment>',G.glsl.cour+'#include <opaque_fragment>')},faire=matiereInterieure;matiereInterieure=function(...q){return blanchir(faire(...q),F)};if(typeof interieur==='object'&&interieur.matiere)blanchir(interieur.matiere,F)}
 parements.assembler=()=>{const a=avant();if(!a.teinte.includes('//avant'))console.warn('neige : la pierre a changé de recette')
  return {tete:a.tete+G.glsl.outils+'uniform sampler2D uVoile12;',teinte:a.teinte.replace('//avant',G.glsl.avant)+G.glsl.murs,eclat:G.glsl.eclat+a.eclat}}
 soilGLSL.head+=G.glsl.outils+'uniform sampler2D uTrace12;uniform vec4 uFoulee12;uniform float uGel12,uGlow;'+G.glsl.trace
 soilGLSL.color=G.glsl.sol.debut+soilGLSL.color.replace('nn.z-.67+vMat.w+','nn.z-.67+vMat.w+eau12+').replace('//avant',G.glsl.sol.avant)+'\n'+G.glsl.sol.neige
 soilGLSL.normal=soilGLSL.normal.replace('vec3 wave=',G.glsl.sol.ronds+'vec3 wave=')
 soilGLSL.air=G.glsl.sol.air+soilGLSL.air
 const miens=()=>{const u={};for(const k of ['uEtat12','uCadre12','uAbri12','uLueur12','uTrace12','uFoulee12','uGel12','uGlow'])u[k]=airs[k];return u},peauAvant=soilMaterial
 soilMaterial=function(...a){const m=peauAvant(...a);Object.assign(soils.uniforms,miens());return m};if(soils.uniforms)Object.assign(soils.uniforms,miens())
}
function* vitrer29(o){
 const g=o.geometry,F=g.attributes.fx,P=g.attributes.position,I=g.index?.array,su=o.userData.vitres29;if(!F||!P)return null
 if(su&&su.g===g&&(F.isGLBufferAttribute||su.v===F.version))return su.L
 if(!I||!F.array||!P.array||o.material.alphaToCoverage)return null
 const e=F.array,p=P.array,pas=F.itemSize,L=[],v=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),n=new T.Vector3()
 for(let i=0;i<I.length;i+=3){if(i&&i%27000===0)yield;const q=e[I[i]*pas+1];if(q<.35)continue
  v.fromArray(p,I[i]*3);a.fromArray(p,I[i+1]*3);b.fromArray(p,I[i+2]*3);const X=(v.x+a.x+b.x)/3,Y=(v.y+a.y+b.y)/3,Z=(v.z+a.z+b.z)/3;if(Y>8.5)continue
  a.sub(v);b.sub(v);n.crossVectors(a,b);const s=n.length()/2;if(s<1e-5)continue;n.multiplyScalar(.5/(s||1))
  L.push(X+n.x*.55,Y,Z+n.z*.55,min(s,.5)*q*(Y<4.6?1:.45))}
 const R9=Float32Array.from(L);o.userData.vitres29={g,v:F.version,L:R9};return R9}
if(!R.software&&R.capabilities.isWebGL2&&(R.extensions.has('EXT_color_buffer_float')||R.extensions.has('EXT_color_buffer_half_float'))){
 const G=neige12,plein=new T.Mesh(new T.PlaneGeometry(2,2),null),toile=new T.Scene(),oeil=new T.OrthographicCamera(-1,1,1,-1,0,1);plein.frustumCulled=false;toile.add(plein)
 const haut=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:'varying float vY;void main(){vec4 p=modelMatrix*vec4(position,1.);vY=p.y;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'varying float vY;void main(){gl_FragColor=vec4(vY,0.,0.,1.);}'})
 const creuse=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{src:{value:null},pas:{value:new T.Vector2()},sens:{value:1}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'uniform sampler2D src;uniform vec2 pas;uniform float sens;varying vec2 vUv;void main(){float h=texture2D(src,vUv).r*sens;for(int i=1;i<=3;i++){float k=float(i)/3.;h=max(h,max(texture2D(src,vUv+pas*k).r*sens,texture2D(src,vUv-pas*k).r*sens));}gl_FragColor=vec4(h*sens,0.,0.,1.);}'})
 const toileDe=(w,h,fond)=>new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,format:T.RedFormat,depthBuffer:!!fond,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter})
 coulisses.file.push(()=>{if(typeof R.compile!=='function')return;const q=toileDe(4,4,true),s=new T.Scene();s.add(new T.Mesh(plein.geometry,haut));plein.material=creuse;R.setRenderTarget(q);try{R.compile(s,oeil);R.compile(toile,oeil)}finally{R.setRenderTarget(null);q.dispose()}})
 const matte=o=>o.isMesh&&!o.isInstancedMesh&&o.geometry?.attributes.normal&&!o.geometry.attributes.joint&&!o.geometry.attributes.mat&&(o.material?.isMeshLambertMaterial||o.material?.isMeshPhongMaterial)&&!o.userData.sand&&!o.userData.sansAbri&&(!o.userData.fete||o.userData.la&&o.userData.abrite)
 function fixes(){
  const L=[];town.updateWorldMatrix(true,true)
  if(builtTown)for(const o of town.children)if(matte(o)&&o.userData.q&&o.userData.q!=='sol'&&!rooms[o.userData.q])L.push(o)
  const arene=o=>{if(o===town||o===backdrop||!o.visible)return;if(matte(o)&&o.receiveShadow){const g=o.geometry;g.boundingSphere||g.computeBoundingSphere();const s=g.boundingSphere;if(s.radius<34&&hypot(s.center.x,s.center.z)<44)L.push(o)}for(const c of o.children)arene(c)};for(const o of land.children)arene(o)
  return L
 }
 G.fixes=fixes;const feteOn=()=>typeof fete12==='object'&&fete12.on&&fete12.posee
 G.lueurAFaire=()=>{if(G.abri)etaler(poserLueur(vitres(fixes())),'lueur')}
 const vitres=objets=>{if(typeof tas14!=='object'||!tas14.pret)return objets;const L=objets.filter(o=>o.userData.q!=='bourg14');for(const o of town.children)if(tas14.commun(o)&&o.userData.q&&o.userData.q!=='sol'&&!rooms[o.userData.q])L.push(o);return L}
 const secRond=new T.CircleGeometry(.5,20),secPlan=new T.PlaneGeometry(1,1)
 function* poserAbri(vite){
  if(!vite)for(const de=t;typeof tas14==='object'&&tas14.vient()&&t-de<40;)yield 'attend'
  const [x0,z0,w,d]=G.cadre,W=Math.round(w*G.grains.k),H=Math.round(d*G.grains.k),objets=fixes(),scene=new T.Scene();scene.matrixWorldAutoUpdate=false
  for(const o of objets){const m=new T.Mesh(o.geometry,haut);m.matrixAutoUpdate=false;m.matrixWorld.copy(o.matrixWorld);m.frustumCulled=false;scene.add(m)}
  for(const [x,z,l,p,tour,h,rond] of Object.values(G.secs)){const m=new T.Mesh(rond?secRond:secPlan,haut);m.matrixAutoUpdate=false;m.matrixWorld.multiplyMatrices(town.matrixWorld,new T.Matrix4().compose(V(x,h,z),new T.Quaternion().setFromEuler(new T.Euler(-PI/2,tour,0,'YXZ')),V(l,p,1)));m.frustumCulled=false;scene.add(m)}
  const mailles=scene.children,cam=new T.OrthographicCamera(-w/2,w/2,d/2,-d/2,1,120),m=toWorld(x0+w/2,z0+d/2),h=toWorld(0,-1);cam.position.set(m.x,60,m.z);cam.up.set(h.x,0,h.z);cam.lookAt(m.x,0,m.z);cam.updateMatrixWorld();cam.updateProjectionMatrix()
  const D9=toileDe(W,H,true),A=toileDe(W,H),B=toileDe(W,H);let fait=false
  const tient=(vers,efface,dessin)=>{const la=R.getRenderTarget(),fond=R.getClearColor(new T.Color()),voile=R.getClearAlpha(),auto=R.autoClear,ombres=R.shadowMap.autoUpdate;R.autoClear=efface;R.shadowMap.autoUpdate=false;R.setClearColor(0,0);R.setRenderTarget(vers);dessin();R.setRenderTarget(la);R.setClearColor(fond,voile);R.autoClear=auto;R.shadowMap.autoUpdate=ombres}
  try{
   for(let i=0;i<mailles.length||!i;i+=48){tient(D9,!i,()=>{scene.children=mailles.slice(i,i+48);R.render(scene,cam)});yield}
   const passe=(de,vers,x,y,sens)=>{creuse.uniforms.src.value=de.texture;creuse.uniforms.pas.value.set(x*G.grains.rayon/w,y*G.grains.rayon/d);creuse.uniforms.sens.value=sens;plein.material=creuse;tient(vers,true,()=>R.render(toile,oeil))}
   passe(D9,B,1,0,-1);D9.dispose();yield;passe(B,A,0,1,-1);yield;passe(A,B,1,0,1);yield;passe(B,A,0,1,1);fait=true
  }finally{D9.dispose();B.dispose();if(!fait)A.dispose()}
  G.abri?.dispose();G.abri=A;airs.uAbri12.value=A.texture;airs.uCadre12.value.set(x0,z0,1/w,1/d)
  const L=vitres(objets);if(!G.lueur||G.lueur.objets!==L.length||G.lueur.fete!==feteOn())yield* poserLueur(L)
 }
 function* poserLueur(objets){
  const [x0,z0,w,d]=G.cadre,k=G.grains.lueur,W=Math.round(w*k),H=Math.round(d*k),S=new Float32Array(W*H),v=new T.Vector3()
  const verse=(X,Z,q)=>{const p=toTown(X,Z),i=(p.x-x0)*k-.5,j=(p.z-z0)*k-.5,I=Math.floor(i),J=Math.floor(j),u=i-I,t9=j-J;if(I<0||J<0||I>=W-1||J>=H-1)return;const o=J*W+I;S[o]+=q*(1-u)*(1-t9);S[o+1]+=q*u*(1-t9);S[o+W]+=q*(1-u)*t9;S[o+W+1]+=q*u*t9}
  let vus=0
  for(const o of objets){const L=yield* vitrer29(o);if(!L)continue
   for(let i=0;i<L.length;i+=4){v.set(L[i],L[i+1],L[i+2]).applyMatrix4(o.matrixWorld);verse(v.x,v.z,L[i+3])}
   if(++vus%6===0)yield}
  const lanternes=lamps.map(l=>{const p=l?.p||l;return p&&Number.isFinite(p.x??p[0])?[p.x??p[0],p.z??p[2]]:null}).filter(Boolean);lanternes.forEach(([x,z],i)=>{const q=toWorld(x,z);verse(q.x,q.z,.55*seule29(lanternes,x,z,i))})
  if(feteOn())for(const [x,y,z,q] of fete12.feux){const p=toWorld(x,z);verse(p.x,p.z,q*(y<4.6?1:.7))}
  yield
  const flou=(A,r)=>{const n=Math.ceil(r*k*2.6),N=Array.from({length:n+1},(_,i)=>Math.exp(-i*i/(2*r*r*k*k)));const B=new Float32Array(W*H),C=new Float32Array(W*H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const q=A[j*W+i];if(!q)continue;for(let t9=-n;t9<=n;t9++){const x=i+t9;if(x>=0&&x<W)B[j*W+x]+=q*N[abs(t9)]}}for(let j=0;j<H;j++)for(let i=0;i<W;i++){const q=B[j*W+i];if(q<1e-6)continue;for(let t9=-n;t9<=n;t9++){const y=j+t9;if(y>=0&&y<H)C[y*W+i]+=q*N[abs(t9)]}}return C}
  const F1=flou(S,.62);yield;const F2=flou(S,2.1);yield
  const D=new Uint8Array(W*H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const q=F1[j*W+i]*.105+F2[j*W+i]*.034;D[(H-1-j)*W+i]=255*Math.sqrt(1-Math.exp(-q))}
  const t9=new T.DataTexture(D,W,H,T.RedFormat,T.UnsignedByteType);t9.minFilter=t9.magFilter=T.LinearFilter;t9.unpackAlignment=1;t9.needsUpdate=true;G.lueur?.texture.dispose();G.lueur={texture:t9,objets:objets.length,fete:feteOn()};airs.uLueur12.value=t9
 }
 G.reprendre=()=>{G.fait='';airs.uCadre12.value.set(0,0,0,0)}
 if(typeof C.addEventListener==='function')C.addEventListener('webglcontextrestored',G.reprendre)
 let attente=0
 G.tenir=()=>{
  const etat='m'+(typeof fete12==='object'&&fete12.on&&fete12.posee?'f':'')+wanted+(builtTown&&soils.laid&&!(typeof aisance==='object'&&aisance.file.length)?1:0);if(etat===G.fait||roomNow||!coulisses.pret||!G.besoin())return false
  if(++attente<4)return false;attente=0;G.fait=etat;const vite=!G.abri;etaler(poserAbri(vite),'abri');if(vite&&typeof aisance==='object'&&aisance.travaux?.at(-1)?.nom==='abri')aisance.travaux.unshift(aisance.travaux.pop());return true
 }
 listeners.push(name=>{if(name==='draw')G.tenir();if(name==='meuble')G.fait=''})
}
listeners.push(name=>{if(name==='draw'&&fumees.blanc)fumees.blanc.value=roomNow?0:clamp((neige12.etat.x-.25)/.4)})
//@@ saisons.js
'use strict'
const saisons12={
 temps:{jour:['Selon le jour','Il suit la saison'],soleil:['Grand soleil','Un ciel tout bleu'],nuages:['Nuages','Leurs ombres traversent la place'],pluie:['Pluie','Flaques et parapluies'],brume:['Brume','La mer disparaît'],vent:['Grand vent','Feuilles et bannières'],neige:['Neige','Elle recouvre tout']},
 fetes:{date:['À sa date','De la mi-décembre à la mi-janvier'],oui:['Toute l\u2019année','Quand tu veux'],non:['Jamais','La ville reste comme avant']},
 etats:{soleil:[0,      0,      0,      0,       0,        0,        .25],
        nuages:[.42,    0,      0,      0,       0,        0,        .45],
        pluie: [1,      0,      0,      1,       1,        .16,      .5],
        brume: [.5,     0,      0,      0,       .22,      1,        .06],
        vent:  [.26,    0,      0,      0,       0,        0,        1],
        neige: [.78,    1,      1,      0,       0,        .14,      .22],
        gel:   [.10,    0,      .94,    0,       0,        .05,      .12]},
 noms:['voile','neige','sol','pluie','mouille','brume','vent'],
 pas:{voile:[.055,.045],neige:[.07,.06],sol:[.022,.013],pluie:[.07,.09],mouille:[.05,.012],brume:[.035,.03],vent:[.09,.07]},
 air:{voile:0,neige:0,sol:0,pluie:0,mouille:0,brume:0,vent:.25,arc:0},
 choix:'jour',fete:'date',quel:'soleil',presse:0,force:null,suivants:[]
}
{
 const S=saisons12,A=S.air
 const sort9=n=>{n=Math.imul(n^61^n>>>16,9);n^=n>>>4;n=Math.imul(n,668265261);return ((n^n>>>15)>>>0)/4294967296}
 const ciels={hiver:{neige:.30,gel:.18,nuages:.22,pluie:.12,brume:.10,soleil:.08},printemps:{soleil:.34,nuages:.26,pluie:.20,vent:.12,brume:.08},ete:{soleil:.58,nuages:.27,pluie:.08,vent:.07},automne:{soleil:.22,nuages:.22,pluie:.20,brume:.17,vent:.19},fete:{neige:.62,gel:.38}}
 const tirage=(table,x)=>{for(const k in table){if((x-=table[k])<0)return k}return Object.keys(table)[0]}
 S.dateFete=d=>{const m=d.getMonth(),j=d.getDate();return m===11&&j>=15||m===0&&j<=15}
 S.enHistoire=()=>typeof partie==='object'&&partie.courante==='histoire'
 S.enFete=(d=S.maintenant())=>!S.enHistoire()&&(S.fete==='oui'||S.fete!=='non'&&S.dateFete(d))
 S.maintenant=()=>new Date()
 S.duJour=(d=S.maintenant())=>{const m=d.getMonth(),jour=d.getFullYear()*372+m*31+d.getDate(),h=d.getHours()+d.getMinutes()/60,tr=Math.floor(h*2),table=S.enFete(d)?ciels.fete:ciels[m<2||m===11?'hiver':m<5?'printemps':m<8?'ete':'automne'];let k=tirage(table,sort9(jour*97));if(sort9(jour*97+tr*13+5)>.58)k=tirage(table,sort9(jour*31+tr*7+1));if(k==='brume'&&(h<5||h>11))k='nuages';return k}
 S.voulu=(d=S.maintenant())=>S.force||(S.enHistoire()?'soleil':S.choix==='jour'?S.duJour(d):S.choix)
 S.but=(k=S.voulu(),fete=S.enFete())=>{const o={},v=S.etats[k]||S.etats.soleil;S.noms.forEach((n,i)=>o[n]=v[i]);if(fete&&k!=='neige')o.sol=k==='pluie'?.5:max(o.sol,.9);return o}
 S.poser=(k=S.voulu())=>{Object.assign(A,S.but(k),{arc:0});S.quel=k;S.appliquer?.();return A}
 let vu=0,avant=0
 S.montrer=(m,zone,v)=>{if(!m||m.userData.la===v)return;m.userData.la=v;m.traverse(o=>{o.userData.q=v?zone:'sans12'});m.visible=false;seen=''}
 S.obstacles=(L,v)=>{if(!!L.la===v)return;L.la=v;const T9=[[solids,L.filter(s=>!s.toile)],[auvents,L.filter(s=>s.toile)]];for(const [tas,l] of T9)if(v)tas.push(...l);else for(const s of l){const i=tas.indexOf(s);if(i>=0)tas.splice(i,1)}
  rangs.n=-1;if(plan.libre)etaler(dresseur(),'plan12')}
 S.avancer=d=>{
  if((vu-=d)<=0){vu=1;const k=S.voulu();if(k!==S.quel){const de=S.quel;S.quel=k;if(de==='pluie'&&k!=='pluie')S.apres=t+14;signal('temps',{de,vers:k})}}
  const B=S.but(S.quel),v=S.presse>0?3.2:1;S.presse=max(0,S.presse-d)
  for(const n of S.noms){const [m,b]=S.pas[n],e=B[n]-A[n];A[n]+=clamp(e,-b*v*d,m*v*d)}
  const arc=S.apres&&t>S.apres&&t<S.apres+150&&A.pluie<.35?1:0;A.arc+=clamp(arc*(1-(lens.night||0))-A.arc,-.05*d,.08*d);S.appliquer()
 }
 S.appliquer=()=>{airs.uEtat12.value.set(A.sol,A.sol*(.35+.65*A.neige),A.mouille,A.pluie)}
 if(!R.software&&skyDome?.material?.uniforms?.zenith){
  const U=skyDome.material.uniforms,C=(...h)=>h.map(x=>new T.Color(x)),gris={zenith:C(0x8296b4,0x3f5690,0x111b44),milieu:C(0xaebdd2,0x7088ba,0x1c2f66),bas:C(0xdbe3ec,0xb3b6d2,0x33498a),halo:C(0xd8dce4,0xd0b4c0,0x6f86cc),brume:C(0xdfe7ee,0xaab2d4,0x2a3d74),fond:C(0xb9c9da,0x8595c4,0x22346a)}
  const bleu={zenith:0x2f4d97,milieu:0x5f82c6,bas:0xc7b3d0,halo:0xf0b69c,brume:0x9fb0dc,fond:0x7a92cc},c9=new T.Color(),heure=(L,o)=>o.copy(L[0]).lerp(L[1],shownDusk).lerp(L[2],shownNight),vers=(but,L,k)=>but.lerp(heure(L,c9),k),cible=k=>k==='brume'?ciel.commun.uBrume.value:k==='fond'?ciel.commun.uFond.value:U[k].value
  const sousNeige=C(0xb9c6e6,0x8d9cd8,0x4a5ea8),jourAvant=daylight;let cle='',saut=1e-6
  daylight=function(){
   const q=[A.voile,A.sol,A.brume].map(v=>Math.round(v*160)).join();if(q!==cle){cle=q;shownDusk=-1;lens.dusk+=saut=-saut}
   const h48=heures48;jourAvant();if(heures48===h48)return
   if(!shownIn){const v=max(A.voile,A.brume*.8),s=A.sol,u=s*ease((shownDusk-.35)/.55)*(1-.55*shownNight)
    sunMain.intensity*=mix(1,.40,v)*mix(1,.62,u);hemi.intensity*=mix(1,1.20,v)*mix(1,1.10,s)*mix(1,.80,u);if(coolSun)coolSun.intensity*=mix(1,.8,v)
    vers(hemi.groundColor,sousNeige,s*.78);vers(hemi.color,gris.milieu,v*.45);hemi.color.lerp(c9.setHex(0x6f8ee6),u*.62);sunMain.color.lerp(c9.setHex(0x93a9f0),u*.80)
    const b=A.brume;for(const k in gris){cible(k).lerp(c9.setHex(bleu[k]),u*.85);vers(cible(k),gris[k],clamp(v*.86+b*.2))}vers(world.fog.color,gris.brume,clamp(v*.8+s*.35))
   }
  }
 }
 S.heureBleue=()=>{if(roomNow&&!roomNow.dehors||typeof sheet==='object'&&sheet?.large)return null;const n=max(S.air.sol,S.enFete()?1:0);if(n<.05)return null;const [d,k]=moodGoal();let D=d,N=k;if(mood==='soir')N=.56;else if(mood==='auto'){const h=S.maintenant().getHours()+S.maintenant().getMinutes()/60;if(h>=15.5&&h<21){const u=ease((h-15.5)/1.7);D=max(d,mix(d,.95,u));N=max(k,.60*ease((h-16.2)/1.6))}else if(h>=6&&h<9.2){N=max(k,.5*(1-ease((h-7.4)/1.6)));D=max(d,mix(.92,d,ease((h-7.4)/1.8)))}}return [mix(d,D,n),mix(k,N,n)]}
 if(typeof breathe==='function'){const souffle=breathe;breathe=function(d){const D=lens.dusk,N=lens.night||0;souffle(d);const q=S.heureBleue();if(!q)return;const k=min(1,d*.7);lens.dusk=mix(D,q[0],k);lens.night=mix(N,q[1],k);airs.uDusk.value=lens.dusk;airs.uNight.value=lens.night;airs.uGlow.value=(clamp(lens.dusk*1.5-.62)*.8+lens.night*.3)*(1+.22*S.air.sol);shine.value=1-.5*lens.night}}
 if(!R.software){
  const n=1700,P=new Float32Array(n*3),G=new Float32Array(n*2),r=dice(1212);for(let i=0;i<n;i++){P.set([r(1),r(1),r(1)],i*3);G[i*2]=r(1);G[i*2+1]=(i+.5)/n}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('sort',new T.BufferAttribute(G,2))
  const u={uTime:airs.uTime,uNight:airs.uNight,uDusk:airs.uDusk,uPlan:airs.uPlan,uCadre12:airs.uCadre12,uAbri12:airs.uAbri12,uGlow:airs.uGlow,uLueur12:airs.uLueur12,echelle:{value:400},force:{value:0},boite:{value:new T.Vector3(24,11,24)},vent:{value:new T.Vector2()},devant:{value:0}}
  const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,uniforms:u,
   vertexShader:`attribute vec2 sort;uniform sampler2D uAbri12,uLueur12;uniform vec4 uCadre12;uniform vec2 uPlan,vent;uniform vec3 boite;uniform float uTime,uNight,uDusk,uGlow,echelle,force,devant;varying vec4 teinte;
   void main(){float s=sort.x,v=.62+.75*s;vec3 p=position*boite;p.y-=uTime*v;p.xz+=vent*uTime*(.8+.4*s)+vec2(sin(uTime*(.7+s)+position.z*40.),cos(uTime*(.55+.8*s)+position.x*37.))*(.16+.22*s);
    vec3 o=cameraPosition-boite*vec3(.5,.42,.5);p=o+mod(p-o,boite);teinte=vec4(0.);gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;
    if(sort.y>force)return;vec2 q=vec2(p.x*uPlan.x-p.z*uPlan.y,p.x*uPlan.y+p.z*uPlan.x),c=(q-uCadre12.xy)*uCadre12.zw;float or=0.;
    if(uCadre12.z>0.&&c.x>0.&&c.x<1.&&c.y>0.&&c.y<1.){c.y=1.-c.y;if(p.y<textureLod(uAbri12,c,0.).r-.05)return;or=textureLod(uLueur12,c,0.).r;or*=or*(1.-smoothstep(2.5,6.5,p.y))*uGlow;}
    vec4 w=viewMatrix*vec4(p,1.);if(w.z>-.5||-w.z<devant)return;gl_Position=projectionMatrix*w;float d=-w.z,t=(.026+.034*s*s)*echelle/d;gl_PointSize=clamp(t,1.6,devant>0.?7.:20.);
    vec3 j=mix(mix(vec3(.96,.98,1.),vec3(.98,.86,.84),uDusk*.7),vec3(.50,.60,.90),uNight);teinte=vec4(j+vec3(1.,.56,.20)*or*1.3,min(1.,t/1.6)*smoothstep(.5,1.6,d)*(1.-smoothstep(boite.x*.34,boite.x*.5,length(p.xz-cameraPosition.xz)))*mix(.92,.70,uNight));}`,
   fragmentShader:`varying vec4 teinte;void main(){vec2 q=gl_PointCoord-.5;float a=smoothstep(.5,.12,length(q))*teinte.a;if(a<.01)discard;gl_FragColor=vec4(teinte.rgb,a);
    #include <colorspace_fragment>
   }`}));m.frustumCulled=false;m.renderOrder=6;m.visible=false;m.name='flocons';world.add(m);S.flocons=m
  S.tomber=()=>{const duel=!roam.active,k=A.neige*(duel?.42:1);m.visible=k>.01&&!(roomNow&&!roomNow.dehors);if(!m.visible)return;u.force.value=k;u.echelle.value=R.domElement.height*.5/Math.tan(camera.fov*PI/360);const w=.25+A.vent*1.2;u.vent.value.set(ciel.vent.x*.05*w,ciel.vent.z*.05*w);u.devant.value=duel?1.4+max(...[a,b].filter(p=>p?.root?.visible!==false).map(p=>hypot(p.x-camera.position.x,p.z-camera.position.z))):0}
 }else S.tomber=()=>{}
 listeners.push(name=>{
  if(name==='ready')S.poser()
  if(name==='partie'){S.lire();vu=0;S.poser()}
  if(name!=='draw')return
  const n=horloge12(),d=clamp(n-avant,0,.25);avant=n;S.avancer(d);S.tomber()
 })
 S.lire=()=>{const c=keep.get('temps','jour'),f=keep.get('fete','date');S.choix=Object.hasOwn(S.temps,c)?c:'jour';S.fete=Object.hasOwn(S.fetes,f)?f:'date'}
 S.lire();S.poser()
 S.choisir=(quoi,k)=>{if(quoi==='temps')S.choix=k;else S.fete=k;keep.set(quoi,k);vu=0;S.presse=45;signal('temps',{choisi:quoi})}
 if(typeof partie==='object'&&partie.communs){partie.communs.add('temps');partie.communs.add('fete')}
 if(typeof accueil==='object'&&accueil.rayons)accueil.rayons.push(o=>{
  const {rayon,bouton,coche,bruit,peindre}=o,carte=(quoi,k,[n,d],on)=>coche(bouton('carte',()=>{S.choisir(quoi,k);bruit('choix');peindre()},make('strong','',n),make('small','',d)),on)
  return o.el2('div','saisons12',rayon('Le temps','qui',...Object.entries(S.temps).map(([k,v])=>carte('temps',k,v,S.choix===k))),rayon('Fête de l\u2019hiver','qui',...Object.entries(S.fetes).map(([k,v])=>carte('fete',k,v,S.fete===k))),...S.enHistoire()?[make('p','note12','Dans l\u2019Histoire, le ciel suit le récit.')]:[])
 })
}
//@@ foulees.js
'use strict'
const foulees12={cote:40,k:32,case:4,octets:null,carte:null,centre:null,passants:[],sales:new Set(),neuves:new Set()}
if(layered){
 const F=foulees12,N=F.cote*F.k,C=F.case*F.k,Q9=32,nc=F.cote/F.case,nq=N/Q9,D=F.octets=new Uint8Array(N*N).fill(128)
 const carte=F.carte=new T.DataTexture(D,N,N,T.RedFormat,T.UnsignedByteType);carte.wrapS=carte.wrapT=T.RepeatWrapping;carte.minFilter=carte.magFilter=T.LinearFilter;carte.unpackAlignment=1;carte.needsUpdate=true
 airs.uTrace12.value=carte
 const grande=new T.DataTexture(new Uint8Array(C*C),C,C,T.RedFormat,T.UnsignedByteType),petite=new T.DataTexture(new Uint8Array(Q9*Q9),Q9,Q9,T.RedFormat,T.UnsignedByteType),coin=new T.Vector2();for(const q of [grande,petite])q.unpackAlignment=1
 const envoie=(x,y,n,q)=>{const d=q.image.data;for(let j=0;j<n;j++)d.set(D.subarray((y+j)*N+x,(y+j)*N+x+n),j*n);R.copyTextureToTexture?.(coin.set(x,y),q,carte)},mod=(i,n)=>((i%n)+n)%n
 const formes={
  pied:{L:.150,W:.078,d:(u,v)=>min(hypot((u-.22)/.74,v/(1-.10*u)),hypot((u+.66)/.36,v/.80))},
  sabot:{L:.075,W:.070,d:(u,v)=>{const r=hypot(u,v);return abs(r-.68)/.34+(u<-.55?(-.55-u)*3:0)}},
  patte:{L:.045,W:.040,d:(u,v)=>min(hypot((u+.35)/.55,v/.62),hypot((u-.55)/.32,(v-.5)/.30),hypot((u-.70)/.32,v/.28),hypot((u-.55)/.32,(v+.5)/.30))},
  boule:{L:.17,W:.17,d:(u,v)=>hypot(u,v)*(1+.16*sin(atan2(u,v)*7))}
 }
 F.marque=(x,z,h,forme='pied',force=1,ecran=true)=>{
  const f=formes[forme],k=F.k,R9=max(f.L,f.W)*1.75,s=sin(h),c=cos(h),x0=Math.floor((x-R9)*k),x1=Math.ceil((x+R9)*k),z0=Math.floor((z-R9)*k),z1=Math.ceil((z+R9)*k)
  if(F.centre&&(abs(x-F.centre.x)>F.cote/2-.5||abs(z-F.centre.z)>F.cote/2-.5))return
  for(let j=z0;j<=z1;j++){const J=mod(j,N);for(let i=x0;i<=x1;i++){const dx=(i+.5)/k-x,dz=(j+.5)/k-z,d=f.d((dx*s+dz*c)/f.L,(dx*c-dz*s)/f.W);if(d>1.7)continue
   const o=J*N+mod(i,N),creux=1-ease((d-.70)/.44),bord=ease((d-1)/.22)*(1-ease((d-1.22)/.46));D[o]=creux>.02?max(D[o],128+127*force*creux):D[o]<=130?min(D[o],128-64*force*bord):D[o]}}
  if(ecran)for(let j=Math.floor(z0/Q9);j<=Math.floor(z1/Q9);j++)for(let i=Math.floor(x0/Q9);i<=Math.floor(x1/Q9);i++)F.sales.add(mod(j,nq)*nq+mod(i,nq))
 }
 let anciens=null;const bande=[]
 function preparer(){
  anciens=new Map();const r=dice(2412),buts=[...doors.map(d=>[d.x??d[0],d.z??d[1]]),[0,63],[3.4,69],[-3.4,65.6],[-5,60.4],[1.2,71.6],[-8,72],[6,72.4],[0,52],[0,45],[0,38],[15,67],[-16,67],[-22,67]].filter(p=>Number.isFinite(p[0])&&Number.isFinite(p[1])&&p[1]>31&&p[1]<92&&abs(p[0])<30)
  const pose=(x,z,h,forme,f)=>{const k=Math.floor(x/F.case)+','+Math.floor(z/F.case);let L=anciens.get(k);if(!L)anciens.set(k,L=[]);L.push([x,z,h,forme,f])}
  for(let n=0;n<96;n++){const A9=buts[r()*buts.length|0],B9=buts[r()*buts.length|0],L=hypot(B9[0]-A9[0],B9[1]-A9[1]);if(L<4||L>34)continue
   const w=r(-1.6,1.6),bete=n%11===7,pas=bete?.62:r(.34,.42),h0=atan2(B9[0]-A9[0],B9[1]-A9[1]),f=r(.45,.95),m=Math.floor(L/pas);let x=A9[0],z=A9[1]
   for(let i=0;i<m;i++){const u=i/m,v=u+.02,P=u=>{const X=mix(A9[0],B9[0],u)+cos(h0)*w*sin(PI*u),Z=mix(A9[1],B9[1],u)-sin(h0)*w*sin(PI*u),q=hypot(X,Z-67),e=q<4.3?4.3/max(q,.1):1;return [X*e,67+(Z-67)*e]},[X,Z]=P(u),[X1,Z1]=P(v),h=atan2(X1-X,Z1-Z),c=(i&1?1:-1)*(bete?.10:.085);x=X+cos(h)*c;z=Z-sin(h)*c;pose(x,z,h+(i&1?.12:-.12)+r(-.08,.08),bete?'sabot':'pied',f*r(.75,1))
    if(bete)pose(x-sin(h)*.34,z-cos(h)*.34,h,'sabot',f)}}
  for(let n=0;n<26;n++){let x=r(-13,13),z=r(55,80),h=r(tau);for(let i=0,m=r(9,30);i<m;i++){h+=r(-.22,.22);x+=sin(h)*.13;z+=cos(h)*.13;if(hypot(x,z-67)>4)pose(x+cos(h)*(i&1?.04:-.04),z-sin(h)*(i&1?.04:-.04),h,'patte',.8)}}
 }
 F.suivre=(x,z)=>{
  const X=Math.round(x/F.case)*F.case,Z=Math.round(z/F.case)*F.case,c=F.centre;if(c&&c.x===X&&c.z===Z)return;if(!anciens)preparer()
  const avant=c;F.centre={x:X,z:Z};airs.uFoulee12.value.set(X,Z,1/F.cote,1);const i0=X/F.case-nc/2,j0=Z/F.case-nc/2
  for(let j=j0;j<j0+nc;j++)for(let i=i0;i<i0+nc;i++){if(avant){const a0=avant.x/F.case-nc/2,b0=avant.z/F.case-nc/2;if(i>=a0&&i<a0+nc&&j>=b0&&j<b0+nc)continue}
   const x0=mod(i,nc)*C,y0=mod(j,nc)*C;for(let y=0;y<C;y++)D.fill(128,(y0+y)*N+x0,(y0+y)*N+x0+C);F.neuves.add(mod(j,nc)*nc+mod(i,nc))}
  for(let j=j0;j<j0+nc;j++)for(let i=i0;i<i0+nc;i++){if(avant){const a0=avant.x/F.case-nc/2,b0=avant.z/F.case-nc/2;if(i>=a0&&i<a0+nc&&j>=b0&&j<b0+nc)continue}for(const L of [anciens.get(i+','+j)||[]])if(L.length){if(avant&&!F.presse)bande.push([i,j,L]);else for(const q of L)F.marque(...q,false)}}
  if(!avant||F.neuves.size>nc*4){carte.needsUpdate=true;F.neuves.clear();F.sales.clear()}
 }
 const suivi=new WeakMap(),chemine=(o,x,z,pas,ecart,forme,force)=>{let s=suivi.get(o);if(!s){suivi.set(o,s={x,z,g:1});return}const dx=x-s.x,dz=z-s.z,L=hypot(dx,dz);if(L>1.4){s.x=x;s.z=z;return}if(L<pas)return;const h=atan2(dx,dz);s.g=-s.g;s.x=x;s.z=z;F.marque(x+cos(h)*ecart*s.g,z-sin(h)*ecart*s.g,h+.12*s.g,forme,force)}
 let tour=0,reste=0
 F.avancer=d=>{
  const neige=saisons12.air;if(!roam.active||roomNow||neige.sol<.03){if(neige.sol<.03&&F.centre){F.centre=null;D.fill(128);carte.needsUpdate=true;airs.uFoulee12.value.w=0}return}
  F.suivre(here.x,here.z)
  for(const n of folk){if(n.absent||n.x<-60||abs(n.x-here.x)>19||abs(n.z-here.z)>19||n.haut>.1)continue;chemine(n,n.x,n.z,.36,.085,'pied',.85)}
  if(neige.neige>.1&&(reste-=d)<0){reste=.22;const i=tour%nc,j=(tour/nc|0)%nc;tour++;const x0=i*C,y0=j*C,k=.90;let vu=false;for(let y=y0;y<y0+C;y++)for(let o=y*N+x0,e=o+C;o<e;o++){const v=D[o];if(v!==128){D[o]=128+((v-128)*k|0);vu=true}}if(vu)F.neuves.add(j*nc+i)}
  for(let k=0;k<1&&bande.length;k++){const [i,j,L]=bande.shift(),c=F.centre,i0=c.x/F.case-nc/2,j0=c.z/F.case-nc/2;if(i<i0||i>=i0+nc||j<j0||j>=j0+nc)continue;for(const q of L)F.marque(...q,false);F.neuves.add(mod(j,nc)*nc+mod(i,nc))}
  let g=2;for(const c of F.neuves){envoie(c%nc*C,(c/nc|0)*C,C,grande);F.neuves.delete(c);if(!--g)break}
  g=8;for(const c of F.sales){envoie(c%nq*Q9,(c/nq|0)*Q9,Q9,petite);F.sales.delete(c);if(!--g)break}
 }
 if(typeof hoofBeat==='function'){const h0=hoofBeat;hoofBeat=function(i,s){h0(i,s);const f=a.ride?.horse?.feet?.[i];if(f&&F.centre&&roam.active&&!roomNow&&saisons12.air.sol>.05){const q=toTown(f.x,f.z);F.marque(q.x,q.z,a.h-gateAngle,'sabot',1)}}}
 let avant=0
 listeners.push((name,e)=>{
  if(name==='step'&&roam.active&&!roomNow&&F.centre&&saisons12.air.sol>.05&&e?.p&&e.l){const p=e.p,l=e.l;if(!p.ride&&(p.y||0)<.1&&l.px!=null){const q=toTown(l.px,l.pz);F.marque(q.x,q.z,l.heading-gateAngle,'pied',1)}}
  if(name==='draw'){const n=horloge12(),d=clamp(n-avant,0,.1);avant=n;F.avancer(d)}
 })
}
{
 const {mouler,souffle,masse,al,choisir}=grenier,va=(k,e=.5)=>k*al(1-e,1+e)
 mouler('neigeT',.30,.040,8,x=>{masse(x,0,al(86,100),56,.022,va(.3));souffle(x,0,{a:al(.018,.040),d:al(.030,.055),lo:al(480,820),hi:al(2500,3900),k:va(2,.35),n:al(3400,6500)});souffle(x,al(.010,.032),{a:al(.028,.055),d:al(.020,.040),lo:al(300,480),hi:al(1150,1950),k:va(1.3,.5),rude:al(56,98)})})
 mouler('neigeP',.32,.034,8,x=>{souffle(x,0,{a:al(.016,.044),d:al(.032,.066),lo:al(700,1150),hi:al(2900,4700),k:va(1.7,.4),n:al(2400,5200)});souffle(x,al(.018,.05),{a:al(.02,.042),d:al(.018,.034),lo:al(420,660),hi:al(1450,2350),k:va(.9,.6),rude:al(68,122)})})
 sols9.neige={f:1.05,h:'neige'};sols9.glace={m:'dalle',f:.7,v:1.2,h:'glace'}
 const sol=semelle.sol,sabot=semelle.sabot,tient=()=>saisons12.air.sol>.3&&roam?.active&&!roomNow
 semelle.sol=function(X,Z,salle=null){const r=sol.call(this,X,Z,salle);if(salle||!tient()||r.k==='creux'||r.echo)return r;const p=toTown(X,Z);if(!horsLice9(p))return r;const q=hypot(p.x-square.x,p.z-square.z),F=typeof fete12==='object'?fete12:null;return {...r,k:F?.on&&F.glace&&q>F.glace.r0&&q<F.glace.r1?'glace':'neige',k2:undefined,eau:0}}
 semelle.sabot=function(i,s){const o=sabot.call(this,i,s);if(o.sol==='neige'){const c=o.couches[0];o.mou=true;o.couches=[{...c,k:'sabotM',i:choisir('sabotM')},{k:'neigeP',i:choisir('neigeP'),g:c.g*.8,v:al(.86,1.05),q:.006}]}return o}
 if(typeof fumees==='object'&&fumees.poussiere){const leve=fumees.poussiere;fumees.poussiere=(x,y,z,o={})=>leve(x,y,z,o.teinte||!tient()?o:{...o,teinte:[.80,.86,.97]})
  const haleine=(x,y,z,h,k=1)=>{for(let i=0;i<2;i++)fumees.grain?.(0,x-sin(h)*.40*k,y,z-cos(h)*.40*k,al(.10,.17)*k,al(.13,.22),al(.9,1.5),-sin(h)*al(.18,.42),al(.05,.20),-cos(h)*al(.18,.42),[.88,.93,1],0)};let quand=0,rang=0
  listeners.push(name=>{if(name!=='draw'||t<quand&&t>quand-4||!tient()||R.software)return;quand=t+al(.45,.8);const L=folk.filter(n=>n.id&&!n.absent&&!n.dedans&&n.close<8&&n.x>-60);const k=rang++%(L.length+2);if(k>=L.length){if(k===L.length)haleine(a.x,a.floor+1.42,a.z,a.h);return}const n=L[k],w=toWorld(n.x,n.z);haleine(w.x,ground(n.x,n.z)+(n.haut||0)+1.28*n.size,w.z,n.h+gateAngle,n.size)})}
}
//@@ pluie.js
'use strict'
const pluie12={gouttes:null,arc:null,coiffes:null,etoffes:null,tenue:''}
{
 const W=pluie12,A=saisons12.air
 airs.uNue12={value:0};airs.uVent12={value:ciel.commun.uVent.value}
 if(layered){
  const nue='if(uNue12>.004){float n12=uNue12*smoothstep(.46,.60,texture2D(VOILE,(vSol.xz-uVent12)*.0125).r);outgoingLight-=reflectedLight.directDiffuse*n12*.86;}\n',G=neige12.glsl
  G.nue=nue;G.outils+=' uniform vec2 uVent12;uniform float uNue12;\n';const p0=parements.assembler;parements.assembler=()=>{const o=p0();return {...o,eclat:nue.replace('VOILE','uVoile12')+o.eclat}}
  soilGLSL.head=soilGLSL.head.replace('uniform vec4 uCadre12,uEtat12;float neigeux=0.;','uniform vec4 uCadre12,uEtat12;uniform vec2 uVent12;uniform float uNue12;float neigeux=0.;');soilGLSL.air=nue.replace('VOILE','uVoile')+soilGLSL.air
  const s0=soilMaterial,mes=()=>Object.assign(soils.uniforms,{uNue12:airs.uNue12,uVent12:airs.uVent12});soilMaterial=function(...q){const m=s0(...q);mes();return m};if(soils.uniforms)mes()
 }
 if(!R.software){
  const nG=950,nE=420,nF=90,n=nG+nE+nF,r=dice(3131),P=[],K9=[],I=[];for(let i=0;i<n;i++){const s=i<nG?0:i<nG+nE?1:2,q=[r(1),r(1),r(1)],o=s===0?i/nG:s===1?(i-nG)/nE:(i-nG-nE)/nF,g=r(1);for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){P.push(...q);K9.push(u,v,s+o*.98,g)}const k=i*4;I.push(k,k+1,k+2,k,k+2,k+3)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('carte',new T.Float32BufferAttribute(K9,4));g.setIndex(I)
  const u={uTime:airs.uTime,uNight:airs.uNight,uDusk:airs.uDusk,uGlow:airs.uGlow,uPlan:airs.uPlan,uCadre12:airs.uCadre12,uAbri12:airs.uAbri12,uLueur12:airs.uLueur12,force:{value:new T.Vector3()},boite:{value:new T.Vector3(20,9,20)},vent:{value:new T.Vector2()},devant:{value:0},roux:{value:1}}
  const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:u,
   vertexShader:`attribute vec4 carte;uniform sampler2D uAbri12,uLueur12;uniform vec4 uCadre12;uniform vec2 uPlan,vent;uniform vec3 force,boite;uniform float uTime,uNight,uDusk,uGlow,devant,roux;varying vec4 c;varying vec3 q;
   float abri(vec2 X,out float or){vec2 p=vec2(X.x*uPlan.x-X.y*uPlan.y,X.x*uPlan.y+X.y*uPlan.x),k=(p-uCadre12.xy)*uCadre12.zw;or=0.;if(uCadre12.z<=0.||k.x<0.||k.x>1.||k.y<0.||k.y>1.)return 0.;k.y=1.-k.y;or=textureLod(uLueur12,k,0.).r;or*=or*uGlow;float h=textureLod(uAbri12,k,0.).r;return h<-3.?(p.x>17.?-1.6*smoothstep(18.,29.2,p.x):0.):h;}
   void main(){float s=floor(carte.z),o=fract(carte.z)/.98,g=carte.w;gl_Position=vec4(2.,2.,2.,1.);c=vec4(0.);q=vec3(carte.xy,s);float or;vec3 coin=cameraPosition-boite*vec3(.5,.40,.5);
    if(s<.5){if(o>=force.x)return;vec3 v=vec3(vent.x,-8.6-2.*g,vent.y),p=position*boite+v*uTime;p=coin+mod(p-coin,boite);if(p.y<abri(p.xz,or))return;vec4 w=viewMatrix*vec4(p,1.),w2=viewMatrix*vec4(p-v*(.030+.012*g),1.);if(w.z>-.6||-w.z<devant)return;vec2 d=normalize(w2.xy-w.xy+1e-5),e=vec2(-d.y,d.x)*max(.0042,-w.z*.00055);vec4 f=mix(w,w2,carte.y*.5+.5);f.xy+=e*carte.x;gl_Position=projectionMatrix*f;
     vec3 j=mix(mix(vec3(.84,.90,.96),vec3(.86,.78,.82),uDusk*.6),vec3(.42,.52,.80),uNight);c=vec4(j+vec3(1.,.6,.25)*or*1.2,(.34+.22*g)*smoothstep(.6,2.2,-w.z)*(1.-smoothstep(boite.x*.32,boite.x*.5,length(p.xz-cameraPosition.xz))));}
    else if(s<1.5){if(o>=force.x)return;float T=.34+.16*g,k=floor(uTime/T+g*17.),a=fract(uTime/T+g*17.);vec2 X=fract(position.xz+vec2(k*.381,k*.617)+g*3.)*boite.xz;X=coin.xz+mod(X-coin.xz,boite.xz);float h=abri(X,or);vec3 p=vec3(X.x,h+.012+.05*a,X.y);vec4 w=viewMatrix*vec4(p,1.);if(w.z>-.8||-w.z<devant||p.y>cameraPosition.y+3.)return;float t=(.020+.050*a)*(.7+.6*g);w.xy+=carte.xy*vec2(t,t*.62);gl_Position=projectionMatrix*w;q.z=1.+a*.9;
     c=vec4(mix(vec3(.88,.93,.98),vec3(.46,.56,.84),uNight)+vec3(1.,.6,.25)*or,(1.-a)*.62*(1.-smoothstep(9.,16.,-w.z)));}
    else{if(o>=force.y)return;float v=1.6+1.8*g;vec3 p=position*boite*vec3(1.5,.62,1.5)+vec3(vent.x*v*uTime+sin(uTime*(1.1+g)+g*40.)*.7,sin(uTime*(1.7+g*1.3)+g*60.)*.55-uTime*.35,vent.y*v*uTime+cos(uTime*(1.3+g)+g*23.)*.7),L=boite*vec3(1.5,.62,1.5);vec3 b=cameraPosition-L*vec3(.5,.45,.5);p=b+mod(p-b,L);float h=abri(p.xz,or);if(p.y<h+.02){if(h>1.)return;p.y=h+.03+.05*g;}
     vec4 w=viewMatrix*vec4(p,1.);if(w.z>-.9||-w.z<devant)return;float a=uTime*(3.+4.*g)+g*50.,k=cos(a*1.3+g*9.);vec2 e=mat2(cos(a),sin(a),-sin(a),cos(a))*(carte.xy*vec2(.052,.034*max(.22,abs(k))));w.xy+=e*(.8+.6*g);gl_Position=projectionMatrix*w;vec3 t=g<.3?vec3(.78,.34,.10):g<.6?vec3(.88,.62,.16):g<.82?vec3(.55,.24,.10):vec3(.42,.52,.18);t=mix(vec3(.36,.52,.16),t,roux);c=vec4(t*(.62+.5*abs(k))*mix(1.,.34,uNight)*mix(vec3(1.),vec3(1.1,.86,.80),uDusk),smoothstep(.9,2.4,-w.z));}}`,
   fragmentShader:`varying vec4 c;varying vec3 q;void main(){float a;if(q.z<.5)a=(1.-q.x*q.x)*smoothstep(-1.,-.2,q.y)*smoothstep(1.,.5,q.y);else if(q.z<1.95){float d=length(q.xy),k=q.z-1.;a=smoothstep(.30,.10,abs(d-.62))*step(-.35,q.y)+.5*smoothstep(.35,.0,d)*(1.-k);}else{float d=abs(q.y)+q.x*q.x*.95;a=smoothstep(1.,.86,d);}a*=c.a;if(a<.012)discard;gl_FragColor=vec4(c.rgb,a);
    #include <colorspace_fragment>
   }`}));m.frustumCulled=false;m.renderOrder=6;m.visible=false;m.name='averse';world.add(m);W.gouttes=m
  W.tomber=()=>{const duel=!roam.active,dehors=!roomNow||roomNow.dehors,k=A.pluie*(duel?.5:1),mois=saisons12.maintenant().getMonth(),f=(duel?.25:1)*clamp((A.vent-.55)*2.4)*(1-A.sol);m.visible=dehors&&(k>.01||f>.02);if(!m.visible)return;u.force.value.set(k,f,0);u.roux.value=mois>7&&mois<11?1:.28;const w=.3+A.vent;u.vent.value.set(ciel.vent.x*.16*w,ciel.vent.z*.16*w);u.devant.value=duel?1.4+max(...[a,b].filter(p=>p?.root?.visible!==false).map(p=>hypot(p.x-camera.position.x,p.z-camera.position.z))):0}
  const ga=new T.RingGeometry(.86,1,72,1,-.05,PI+.1),arc=new T.Mesh(ga,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{force:{value:0}},vertexShader:'varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec2 q;uniform float force;void main(){float r=(length(q)-.86)/.14,x=1.-r;vec3 c=clamp(abs(fract(vec3(0.,.667,.333)+x*.80)*6.-3.)-1.,0.,1.);c=mix(c,vec3(1.),.24);float a=smoothstep(0.,.22,r)*smoothstep(1.,.80,r)*force*(.55+.45*smoothstep(0.,.5,q.y));gl_FragColor=vec4(c*a*.62,a);}'}))
  arc.name='arc12';arc.visible=false;arc.renderOrder=-7;arc.frustumCulled=false;world.add(arc);W.arc=arc
  W.courber=()=>{const f=A.arc*(1-(lens.night||0))*(1-.5*A.brume);arc.visible=f>.01&&!roomNow;if(!arc.visible)return;arc.material.uniforms.force.value=f;const s=ciel.commun.uSoleil.value,h=atan2(-s.x,-s.z),D=250;arc.position.set(camera.position.x+sin(h)*D,-46,camera.position.z+cos(h)*D);arc.rotation.y=h+PI;arc.scale.setScalar(150)}
 }else{W.tomber=()=>{};W.courber=()=>{}}
 const teintes=[0xc22a2f,0x2f6fb4,0x2f8f6a,0xe0a03a,0x7a3f8c,0xd0563c,0x3f7f8c,0xb5486a],place=new T.Matrix4(),local=new T.Matrix4(),couleur=new T.Color()
 const formes={
  bonnet:M=>{const c=0xffffff,b=0xf2e6d2,y=1.34;M.lathe(0,y+.045,.012,[[.262,0],[.296,.012],[.300,.062],[.286,.082],[.272,.100],[.262,.155],[.205,.232],[.110,.285],[.030,.302],[0,.303]],c,9,15,{sz:.98});M.lathe(0,y+.045,.012,[[.290,.006],[.306,.018],[.309,.062],[.290,.084]],b,9,15,{sz:.98});M.ball(0,y+.385,.012,.066,.060,.066,b,9,8,{bump:.22})},
  capuche:M=>{const y=1.34;M.lathe(0,y-.17,.02,[[.215,-.10],[.265,-.02],[.318,.10],[.325,.21],[.290,.33],[.190,.43],[.075,.485],[.02,.50]],0xffffff,9,16,{arc:PI*1.42,from:PI*.29,sz:1.05});M.lathe(0,y-.17,.02,[[.205,-.10],[.255,-.02],[.308,.10],[.315,.21],[.280,.33],[.180,.42]].reverse(),0x8a8078,9,16,{arc:PI*1.42,from:PI*.29,sz:1.05})},
  echarpe:M=>{M.lathe(0,1.0,0,[[.115,-.02],[.182,-.010],[.200,.028],[.186,.074],[.120,.092]],0xffffff,9,15,{sz:.94});for(const [k,x] of [[0,.055],[1,.105]]){M.strand([[x-.02,1.02,-.175],[x,.90,-.225],[x+.012,.76,-.243],[x+.006,.66,-.240]],()=>.040,k?0xf2e6d2:0xffffff,9,5,{flat:.32});for(let i=0;i<3;i++)M.box(x-.018+i*.018,.622,-.240,.009,.040,.010,0xf2e6d2,9)}},
  parapluie:M=>{
   const n=8,R9=.66;M.at(.30,.50,-.10,0,()=>{M.cyl(0,.62,0,.013,.013,1.52,0x8a5a34,3,6);M.ball(0,-.15,0,.026,.026,.026,0xb9803a,0,7);M.cyl(0,1.43,0,.006,.012,.10,0xb9803a,0,5);const P=[[.02,1.385],[R9*.40,1.335],[R9*.76,1.205],[R9,1.030]];for(const f of [1,-1])for(let i=0;i<n;i++){const a9=i*tau/n,b9=(i+1)*tau/n;M.color(f>0?(i%2?0xffffff:0xe6dcc8):0x9a8f84);const o=M.n;P.forEach(([r,y],j)=>{for(const u of [0,.5,1]){const h=mix(a9,b9,u),k=u===.5?.955:1,yy=y-(u===.5?.012*j:0);M.vert(sin(h)*r*k,yy-(f<0?.006:0),-cos(h)*r*k,f*sin(h)*.5,f,-f*cos(h)*.5,h*r,r,9,0,0,1)}});for(let j=0;j<3;j++)for(let u=0;u<2;u++){const q=o+j*3+u,p=q+3;f>0?(M.tri(q,p,q+1),M.tri(q+1,p,p+1)):(M.tri(q,q+1,p),M.tri(q+1,p+1,p))}}for(let i=0;i<n;i++){const h=i*tau/n;M.ball(sin(h)*R9,1.026,-cos(h)*R9,.012,.012,.012,0xb9803a,0,4)}})}}
 const maille={},prendre=k=>maille[k]??=(()=>{const M=new Mason();formes[k](M);return M.geometry()})()
 let tissu=null
 const instances=k=>{const m=new T.InstancedMesh(prendre(k),tissu??=cityMaterial(),24);m.frustumCulled=false;m.castShadow=false;m.receiveShadow=true;m.count=0;m.setColorAt(0,couleur.setHex(0xffffff));town.add(m);m.userData.q='peuple';m.userData.sansAbri=true;return m}
 const os=(n,k,s)=>{const o=n.os,i=k*12;local.set(o[i],o[i+1],o[i+2],o[i+3],o[i+4],o[i+5],o[i+6],o[i+7],o[i+8],o[i+9],o[i+10],o[i+11],0,0,0,1);place.multiplyMatrices(n.g.matrix,local);if(s!==1){local.makeScale(s,s,s);place.multiply(local)}return place}
 W.habiller=()=>{
  if(R.software||!builtTown||!roam.active||roomNow){if(W.coiffes)W.coiffes.count=W.etoffes.count=0;return}
  const hiver=saisons12.enFete()||A.sol>.5,mouille=A.pluie>.25,tenue=mouille?'averse':hiver?'hiver':'';if(tenue!==W.tenue){W.tenue=tenue;if(tenue){W.coiffes??=instances('bonnet');W.etoffes??=instances('echarpe');W.coiffes.geometry=prendre(mouille?'capuche':'bonnet');W.etoffes.geometry=prendre(mouille?'parapluie':'echarpe')}for(const n of folk)delete n.pluie12}
  if(!tenue){if(W.coiffes)W.coiffes.count=W.etoffes.count=0;return}
  let i=0,j=0,ci=mouille?1:0,cj=ci;const C9=W.coiffes.instanceColor,E9=W.etoffes.instanceColor;for(const n of folk){if(n.absent||!n.g?.visible||n.x<-60||n.close>30||!n.os)continue;const k=Math.floor((n.graine??n.name.length)*3.7)%teintes.length;n.g.updateMatrix()
   if(mouille){const tient=[].concat(n.spec?.held||[]).length>0,assis=n.assis||n.fixe&&n.haut,para=n.size>=1&&!tient&&!assis&&k%4!==0;n.pluie12=para&&libre12js(n);if(n.pluie12){W.etoffes.setMatrixAt(j,os(n,OS.objetD,1));cj=(cj*9+k+1)%1e9;W.etoffes.setColorAt(j++,couleur.setHex(teintes[k]))}else if(tete12(n)&&libre12js(n)){W.coiffes.setMatrixAt(i,os(n,OS.tete,1));ci=(ci*9+k+1)%1e9;W.coiffes.setColorAt(i++,couleur.setHex(mixColor(teintes[k],0x4a3a33,.45)))}}
   else{if(tete12(n)){W.coiffes.setMatrixAt(i,os(n,OS.tete,1));ci=(ci*9+k+1)%1e9;W.coiffes.setColorAt(i++,couleur.setHex(teintes[k]))}if(!n.spec?.scarf){W.etoffes.setMatrixAt(j,os(n,OS.buste,1));cj=(cj*9+k+1)%1e9;W.etoffes.setColorAt(j++,couleur.setHex(teintes[(k+3)%teintes.length]))}}
   if(i>23||j>23)break}
  for(const [m,q,c,C] of [[W.coiffes,i,ci,C9],[W.etoffes,j,cj,E9]]){m.count=q;m.visible=q>0;if(q){m.instanceMatrix.needsUpdate=true;if(C&&m.suite14!==c){m.suite14=c;C.needsUpdate=true}}}
 }
 const tete12=n=>n.nue12??=!n.spec?.hat
 const libre12js=n=>clearView(n.x,n.z,3.4)
 if(typeof poser==='function'){const p0=poser;poser=function(n,d,v){const P9=n.port;if(n.pluie12)n.port={...P9,mdx:(P9?.mdx||0)-.06,mdy:(P9?.mdy||0)+.40,mdz:(P9?.mdz||0)-.18,cdx:.4};p0(n,d,v);n.port=P9}}
 ciel.commun.uEpais12={value:0};ciel.glsl=ciel.glsl.replace('uniform vec3 uSoleil,uBrume,uFond;','uniform vec3 uSoleil,uBrume,uFond;uniform float uEpais12;').replace('exp(-L*force*(.55+.75*bas))','exp(-L*(force*(.55+.75*bas)+uEpais12*exp(-max(0.,lieu.y)*.055)))')
 W.air=()=>{
  airs.uNue12.value=clamp((A.voile-.12)/.2)*(1-ease((A.voile-.55)/.3))*(1-(lens.night||0))*(1-A.brume);airs.uBrise.value=.55+A.vent*1.15
  ciel.commun.uEpais12.value=A.brume*.021+A.neige*.0035+A.pluie*.002
  if(!world.fog)return;const B=A.brume;if(roam.active&&!roomNow){if(!outside)return;const port=glide(12,30,here.x);world.fog.near=mix(30,mix(9,1,port),B)-6*A.neige;world.fog.far=mix(104,mix(58,30,port),B)*(1-.22*A.neige-.16*A.pluie)}
  else if(!roam.active&&(B>.02||A.neige>.02||A.pluie>.02)){world.fog.near=30-14*B-5*A.neige;world.fog.far=190-75*B-40*A.neige-28*A.pluie}
 }
 let son=null
 W.bruire=()=>{
  if(typeof audioOn!=='function'||!audioOn()||!sound?.createBufferSource){return}
  const dehors=roam.active?(roomNow&&!roomNow.dehors?.22:1):.5,pl=A.pluie*dehors*.060,ve=clamp((A.vent-.4)/.6)*dehors*.050;if(!son&&pl+ve<.002)return
  if(!son){const F=sound.sampleRate,b=sound.createBuffer(1,F*3,F),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){const v=Math.random()*2-1;l=.72*l+.28*v;d[i]=v*.55+l*.9}for(let i=0;i<2000;i++){const k=i/2000;d[i]=d[i]*k+d[d.length-2000+i]*(1-k)}const s=sound.createBufferSource();s.buffer=b;s.loop=true;s.loopEnd=3-2000/F
   const voie=(type,f,q)=>{const x=sound.createBiquadFilter(),g=sound.createGain();x.type=type;x.frequency.value=f;x.Q.value=q;g.gain.value=0;s.connect(x);x.connect(g);g.connect(master);return {x,g}};son={s,pluie:voie('bandpass',2600,.45),vent:voie('bandpass',420,1.1)};s.start()}
  const n=sound.currentTime,raf=.62+.38*sin(t*.41)*sin(t*.173+1);son.pluie.g.gain.setTargetAtTime(pl,n,.5);son.vent.g.gain.setTargetAtTime(ve*raf,n,.4);son.vent.x.frequency.setTargetAtTime(330+260*raf,n,.5)
 }
 listeners.push(name=>{if(name==='draw'){W.air();W.tomber();W.courber();W.bruire()}else if(name==='view')W.habiller()})
}
//@@ fete.js
'use strict'
const fete12={morceaux:[],posee:false,feux:[],halos:[],sapin:{x:9.95,z:71.6,h:8.6},glace:{r0:4.05,r1:8.35},etals:[],bonshommes:[],solides:[],portes:[]}
Object.assign(craft,{
 lampion12(M,x,y,z,s,c,forme=0){M.at(x,y,z,x*7+z*3,()=>{
  const n=6,P=forme===1?[[.045,-.165],[.098,-.10],[.086,-.04],[.104,.03],[.090,.09],[.050,.150]]:forme===2?[[.045,-.12],[.132,-.04],[.146,.015],[.106,.07],[.050,.125]]:[[.045,-.125],[.112,-.085],[.146,-.01],[.114,.07],[.050,.125]],K=P.length;M.color(c);const a=M.n
  P.forEach(([r,h],j)=>{const u=j/(K-1),v=sin(PI*u),q=.52+.62*v+(j%2?.10:-.06);for(let i=0;i<=n;i++){const t9=tau*i/n,o=sin(t9),k=-cos(t9);M.vert(o*r,h,k*r,o,.2-u*.4,k,i*.1,h,0,0,-(1.02+.55*v+(j%2?.12:0)),q)}})
  for(let j=0;j<K-1;j++)for(let i=0;i<n;i++){const q=a+j*(n+1)+i,b=q+n+1;M.tri(q,b,q+1);M.tri(q+1,b,b+1)}
  const h1=P[K-1][1],h0=P[0][1];M.lathe(0,h1,0,[[.058,-.010],[.012,.022]],0x7a5228,0,6);M.lathe(0,h0-.125,0,[[.024,0],[.012,.125]],0xf0c04a,9,3)},{s})},
 guirlande12(M,a,b,{creux=.9,n=9,s=1,tons=[0xe8483f,0xf6b944,0x2f9a6a,0xf08a3c,0x3f7fc4,0xd8569a],decale=0}={}){
  const P=u=>[mix(a[0],b[0],u),mix(a[1],b[1],u)-creux*4*u*(1-u),mix(a[2],b[2],u)],K=max(8,n*2);M.strand(Array.from({length:K+1},(_,i)=>P(i/K)),()=>.011,0x3a2a22,0,4)
  for(let i=0;i<n;i++){const [x,y,z]=P((i+.5)/n);craft.lampion12(M,x,y-.24*s,z,s,tons[(i+decale)%tons.length],(i+decale)%3);const p=M.point(x,y-.24*s,z);fete12.feux.push([p.x,p.y,p.z,.34*s]);fete12.halos.push([p.x,p.y,p.z,.95*s,tons[(i+decale)%tons.length]])}},
 houx12(M,x,y,z,s,rz=0,n=3,baies=3){M.at(x,y,z,0,()=>{for(let i=0;i<n;i++){const h=(i-(n-1)/2)*.95,L=.17,c=i%2?0x2f6b3a:0x245a34;M.at(0,0,0,0,()=>{const B=baies<3?[[0,0],[.044,.04],[.026,.07],[.050,.10],[0,L]]:[[0,0],[.042,.03],[.026,.055],[.052,.085],[.028,.108],[.034,.14],[0,L]];M.sheet([...B.map(([u,v])=>[u,v,-.012-.10*u]),...B.slice(1,-1).reverse().map(([u,v])=>[-u,v,-.012-.10*u])].reverse(),c,0,{single:true})},{rz:-h})}for(const [u,v] of [[-.022,.012],[.022,.008],[0,-.024]].slice(0,baies))M.ball(u,v,-.03,.021,.021,.021,0xd42a2a,0,baies<3?4:6)},{s,rz})},
 couronne12(M,x,y,z,s=1){M.at(x,y,z,0,()=>{
  const n=12,R=.205,P=[];for(let i=0;i<=n;i++){const a9=tau*i/n;P.push([sin(a9)*R,cos(a9)*R,-.035-.012*(i%2)])}M.strand(P,u=>.066+.018*sin(u*n*PI*2.7)+.010*sin(u*n*PI*5.1),0x2f6a3c,6,5,{shade:.35})
  for(let i=0;i<5;i++){const a9=i*tau/5+.35,X=sin(a9)*R,Y=cos(a9)*R;for(const f of [-1,1]){const h=a9+f*1.05,o=(u,v)=>[X+u*cos(h)+v*sin(h),Y-u*sin(h)+v*cos(h),-.092-.35*abs(u)];M.sheet([o(0,-.01),o(-.036,.035),o(-.030,.080),o(0,.125),o(.030,.080),o(.036,.035)],f>0?0x3f7d48:0x2a6038,0,{single:true})}for(const [u,v] of [[-.018,.010],[.020,-.006]])M.lathe(X+u,Y+v,-.112,[[0,-.020],[.021,0],[0,.020]],0xd42a2a,0,5)}
  for(const f of [-1,1]){const tour9=L=>f>0?L:L.reverse();M.sheet(tour9([[0,-R+.012,-.115],[f*.075,-R+.062,-.118],[f*.125,-R+.012,-.104],[f*.070,-R-.036,-.112]]),0xc22a2f,9,{single:true});M.sheet(tour9([[0,-R,-.112],[f*.085,-R-.19,-.075],[f*.052,-R-.21,-.080],[f*.030,-R-.10,-.098]]),0xa82026,9,{single:true})}M.ball(0,-R,-.116,.03,.026,.020,0xd8383a,9,5)},{s})},
 bonhomme12(M,x,z,ry,s,{coiffe='heaume',c=0xc22a2f,c2=0xf6ead0}={}){M.at(x,ground(x,z),z,ry,()=>{const B=0xe9eef6;
  M.ball(0,.33,0,.46,.40,.45,B,0,13,{bump:.022});M.ball(0,.90,0,.335,.31,.33,B,0,11,{bump:.02});M.ball(0,1.38,0,.255,.25,.25,B,0,11,{bump:.016});M.lathe(0,-.03,0,[[.64,0],[.60,.06],[.50,.11],[.40,.15]],B,0,12)
  for(const f of [-1,1])M.ball(f*.085,1.435,-.225,.028,.034,.022,0x1f1a1e,0,5);for(let i=0;i<5;i++){const a=(i-2)*.34;M.ball(sin(a)*.115,1.315-.028*cos(a)+.02*a*a,-.238+.012*a*a,.0145,.0145,.012,0x1f1a1e,0,4)}
  M.lathe(0,1.385,-.235,[[.036,0],[.034,.05],[.020,.16],[0,.26]],0xe8842c,0,6,{rx:-PI/2-.06});for(const [y,q] of [[1.03,.326],[.90,.336],[.77,.325]])M.ball(0,y,-q,.024,.024,.018,0x2a2226,0,5)
  for(const f of [-1,1]){M.strand([[f*.29,.98,0],[f*.52,1.10,-.05],[f*.70,1.30,-.08]],u=>.021-.009*u,0x5a3f2c,3,5);for(const [u,v] of [[.62,1.36],[.78,1.32]])M.strand([[f*.62,1.21,-.07],[f*u,v,-.10-(u-.6)*.2]],()=>.009,0x5a3f2c,3,4)}
  M.lathe(0,1.135,0,[[.205,-.02],[.262,-.005],[.275,.035],[.262,.075],[.20,.09]],c,9,13);for(const [k,X] of [[0,.10],[1,.155]])M.strand([[X-.03,1.14,-.255],[X,1.0,-.31],[X+.03,.84,-.335],[X+.02,.72,-.33]],()=>.052,k?mixColor(c,c2,.75):c,9,6,{flat:.3})
  if(coiffe==='heaume'){const f=0x9fb2cc;M.lathe(0,1.47,0,[[.272,0],[.285,.02],[.272,.05],[.255,.13],[.19,.235],[.08,.29],[0,.30]],f,0,13);M.lathe(0,1.49,0,[[.282,-.012],[.296,.004],[.282,.02]],0xf5ab39,0,13);M.box(0,1.45,-.283,.035,.17,.02,f);for(let i=0;i<7;i++){const a=-.9+i*.3;M.strand([[0,1.77+.03*cos(a),.02+a*.10],[0,1.93+.05*cos(a),.07+a*.17]],u=>.03*(1-.5*u),i%2?c:c2,9,4,{flat:.5})}}
  else if(coiffe==='seau')M.at(0,1.585,0,.2,()=>{M.lathe(0,0,0,[[.215,0],[.17,.27],[0,.275]],0xb06a3a,3,14);for(const y of [.04,.22])M.lathe(0,y,0,[[.21-.165*y/.27*.27,-.012],[.219-.165*y/.27*.27,0],[.21-.165*y/.27*.27,.012]],iron,0,14)},{rz:.16})
  else{M.lathe(0,1.50,0,[[.258,0],[.283,.02],[.283,.075],[.255,.09],[.235,.17],[.15,.27],[.06,.315],[0,.32]],c,9,12);M.lathe(0,1.50,0,[[.27,-.004],[.292,.02],[.292,.07],[.268,.092]],c2,9,12);M.ball(0,1.85,0,.062,.058,.062,c2,9,7,{bump:.2})}
 },{s});fete12.bonshommes.push({x,z,h:ry,s});fete12.solides.push({x,z,r:.42*s,tall:false})}
})
Object.assign(craft,{
 grandSapin12(M,x,z,h,{l=2.32,graine=24}={}){M.at(x,ground(x,z),z,.6,()=>{
  const g=dice(graine),bois=0x7a5a42,n=13,vert=0x35704a,sombre=0x18331f,haut=0x6fa35c,R=t=>l*((1-t)**.90*.95+.05),Y=t=>h*mix(.125,.90,t**.96)
  M.lathe(0,0,0,[[.36,-.05],[.25,.10],[.21,.34],[.19,.95],[.12,h*.55],[.05,h*.93]],bois,grain.ecaille,11,{fade:.7})
  M.lathe(0,0,0,[[.60,0],[.68,.30],[.70,.52],[.64,.53]],0x8a5632,3,16);for(const y of [.10,.42])M.lathe(0,y,0,[[.615+.12*y,-.03],[.640+.12*y,0],[.625+.12*y,.03]],iron,0,16);M.disc(0,.50,0,.65,0xe9eef6,0,14)
  for(let i=0;i<n;i++){
   const t9=i/(n-1),y=Y(t9),r=R(t9),dh=h*mix(.105,.075,t9),m=Math.round(mix(15,5,t9)),a0=g(tau)
   M.lathe(0,y,0,[[r*.74,-dh*.42],[r*.34,dh*.20],[0,dh*.70]],sombre,grain.feuille,10,{sway:.006,fade:.7})
   if(layered)for(let j=0;j<m;j++){const a9=a0+(j+g(-.16,.16))*tau/m,s=sin(a9),k=cos(a9),q=r*g(.94,1.12),w=(r*tau/m*.86+.13)*g(.95,1.12),y1=y+dh*.52,y2=y-dh*g(.40,.72),v=g(.86,1.12),c=futaie.teint(futaie.teint(vert,sombre,.18),haut,clamp(.18+.30*t9+g(-.16,.22)));futaie.carte(M,[[-k*w,y1,s*w],[k*w,y1,-s*w],[s*q+k*w,y2,k*q-s*w],[s*q-k*w,y2,k*q+s*w]],futaie.unit(s*.62,.80,k*.62),2,c,{k:[.50*v,.50*v,1.10*v,1.10*v],sway:.010})}}
  if(layered)for(let j=0;j<4;j++){const a9=j*tau/8,s=sin(a9)*l*.12,k=cos(a9)*l*.12;futaie.carte(M,[[-s,h*.90,-k],[s,h*.90,k],[s,h*1.0,k],[-s,h*1.0,-k]],[0,1,0],2,haut,{k:1.05,sway:.008})}
  const peau=(u,a9,e=0)=>{const r=R(u)*1.03+e;return [sin(a9)*r,Y(u)-h*.030,cos(a9)*r]}
  const L=[];for(let i=0;i<=74;i++){const u=.015+.93*i/74,a9=i/74*tau*6.2,[X,V9,Z]=peau(u,a9,.03);L.push([X,V9-.05*abs(sin(i*.65)),Z])}M.strand(L,()=>.021,0xe9b23a,0,3)
  for(let i=0;i<116;i++){const u=.01+.95*(i/116)**.94,a9=i/116*tau*6.2+g(-.14,.14)+.32,[X,V9,Z]=peau(u,a9,g(.0,.10)),q=.030+g(.012);M.lathe(X,V9,Z,[[0,-q*1.3],[q,0],[0,q*1.3]],[0xffe2a0,0xffd27a,0xffc46a,0xff9a5a,0xffe9c0][i%5],0,4,{glow:-1.75});if(i%2){const p=M.point(X,V9,Z);fete12.halos.push([p.x,p.y,p.z,.34,0xffc36a])}}
  const tons=[0xc5262c,0xe8b23a,0x2f6fb4,0xc5262c,0x7a2f8c,0xe8b23a,0x2f8f6a];for(let i=0;i<52;i++){const u=.02+.86*((i+.5)/52)**.92,a9=i*2.39996,[X,V9,Z]=peau(u,a9,.02),q=mix(.150,.075,u)*g(.85,1.12);M.ball(X,V9-q*.9,Z,q,q,q,tons[i%7],0,6);M.lathe(X,V9+q*.12,Z,[[.020,-.022],[.016,.024]],brass,0,4)}
  M.cyl(0,h*.985,0,.028,.03,.42,brass,0,6);M.at(0,h+.30,0,.5,()=>{const P=[...Array(10)].map((_,i)=>{const a9=i*PI/5,r=i%2?.155:.37;return [sin(a9)*r,cos(a9)*r,0]});for(const f of [-1,1])for(let i=0;i<10;i++){const p=P[i],q=P[(i+1)%10],T9=[[0,0,f*.085],p,q];M.sheet(f<0?T9:T9.reverse(),i%2?0xffd978:0xffc04a,0,{single:true,glow:-1.6})}})
  for(let i=0;i<7;i++){const u=.06+i*.14,q=peau(u,i*2.6);const p=M.point(...q);fete12.feux.push([p.x,p.y,p.z,.55*(1-u*.5)])}const p=M.point(0,h+.3,0);fete12.feux.push([p.x,4,p.z,.8]);fete12.halos.push([p.x,p.y,p.z,1.9,0xffc85a])
 });fete12.solides.push({x,z,r:1.5,tall:true,view:2.05})},
 orge12(M,x,y,z,s,rz=0,c=0xd42f35){M.at(x,y,z,0,()=>{const P=[];for(let i=0;i<=4;i++)P.push([0,.15*i/4,0]);for(let i=1;i<=4;i++){const a9=PI*i/4;P.push([.042-.042*cos(a9),.15+.042*sin(a9),0])}for(let i=0;i<P.length-1;i++)M.strand([P[i],P[i+1]],()=>.013,i%2?c:0xfaf3e8,0,4)},{s,rz})},
 epice12(M,x,y,z,s,rz=0,forme='bonhomme'){M.at(x,y,z,0,()=>{const c=0xa9652f,b=0xfff6e6
  if(forme==='coeur'||forme==='simple'){const P=[],k9=12;for(let i=0;i<k9;i++){const a9=tau*i/k9;P.push([.056*1.18*sin(a9)**3,.05*(.8125*cos(a9)-.3125*cos(2*a9)-.125*cos(3*a9)-.0625*cos(4*a9))*1.35,0])}for(const [k,q,d] of [[1,c,0],[.80,0xc9803f,-.004]])M.sheet(P.map(([u,v])=>[u*k,v*k,-.012+d]),q,0,{single:true});if(forme==='coeur')M.sheet(P.map(([u,v])=>[u,v,.006]).reverse(),0x7a4520,0,{single:true});for(let i=0;i<k9;i++){const [u,v]=P[i],[u1,v1]=P[(i+1)%k9];M.sheet([[u,v,-.012],[u1,v1,-.012],[u1,v1,.006],[u,v,.006]],c,0,{single:true});if(i%2===0)M.lathe(u*.88,v*.88,-.014,[[0,-.0055],[.0060,0],[0,.0055]],b,0,3)}}
  else{M.ball(0,.105,0,.034,.034,.012,c,0,8);M.ball(0,.045,0,.032,.042,.012,c,0,7);for(const f of [-1,1]){M.ball(f*.040,.062,0,.030,.015,.011,c,0,5,{rz:-f*.35});M.ball(f*.021,-.002,0,.016,.034,.011,c,0,5,{rz:f*.22});M.ball(f*.012,.112,-.012,.004,.004,.003,b,0,4)}for(const v of [.062,.044,.026])M.ball(0,v,-.013,.0045,.0045,.003,[0xd42f35,b,0x2f8f6a][v*100%3|0],0,4);M.strand([[-.014,.095,-.0125],[0,.090,-.014],[.014,.095,-.0125]],()=>.0025,b,0,3)}
 },{s,rz})}
})
function etal12(M,x,z,phi,genre){
 const W=2.7,D=1.35,bois=0x7a4c2c,clair=0xa9713f,[c1,c2]={epices:[0xb52a2a,0xf6ead0],marrons:[0x2f6b4a,0xf6ead0],chaud:[0x7a2a4c,0xf4d9a0]}[genre],r=dice(genre.length*31)
 M.at(x,ground(x,z),z,phi,()=>{
  for(const s of [-1,1])for(const [d,h] of [[-D/2,2.12],[D/2,2.46]])M.box(s*(W/2-.05),h/2,d,.10,h,.10,bois,3,{fade:.7})
  for(const s of [-1,1])M.box(s*(W/2-.05),2.29,0,.09,.09,D+.24,bois,3,{rx:-.25});M.box(0,2.10,-D/2,W+.1,.10,.09,bois,3);M.box(0,2.46,D/2,W+.1,.10,.09,bois,3)
  M.at(0,2.40,-.02,0,()=>{const n=8;for(let i=0;i<n;i++){const u=(i+.5)/n;M.box(0,.012*(i%2),mix(-D/2-.34,D/2+.26,u),W+.46,.035,(D+.66)/n+.05,i%2?0x8a5a36:0x7d5030,3,{ry:0,rx:.0,soft:.2})}},{rx:-.25})
  const n=9,y0=2.235,zb=-D/2-.40;for(let i=0;i<n;i++){const a9=-W/2-.20+(W+.40)*i/n,b9=-W/2-.20+(W+.40)*(i+1)/n,m=(a9+b9)/2;M.sheet([[b9,y0,zb,0],[a9,y0,zb,0],[a9,y0-.20,zb-.02,.010],[mix(a9,m,.4),y0-.265,zb-.03,.014],[m,y0-.285,zb-.03,.014],[mix(b9,m,.4),y0-.265,zb-.03,.014],[b9,y0-.20,zb-.02,.010]],i%2?c1:c2,9)}
  for(let i=0;i<10;i++)M.box(mix(-W/2+.13,W/2-.13,i/9),.43,-D/2+.02,.268,.86,.045,i%2?0x9a6438:0x8d5a32,3,{fade:.72,soft:.2});for(const s of [-1,1])M.box(s*(W/2-.10),.43,-.12,.05,.86,D*.62,0x8d5a32,11,{fade:.72});M.box(0,.885,-D/2+.18,W+.10,.06,.62,clair,3);M.box(0,.50,.42,W-.24,.05,.36,clair,3)
  for(let i=0;i<18;i++){const u=(i+.5)/18,X=mix(-W/2,W/2,u),V9=.80-.11*sin(PI*((u*3)%1));M.ball(X,V9,-D/2-.05,.100,.047,.05,i%2?0x2c5e38:0x3a7446,6,5,{rz:(i%3-1)*.4,bump:.12})}for(let i=0;i<4;i++){const X=mix(-W/2,W/2,i/3);for(const f of [-1,1])M.ball(X+f*.045,.80,-D/2-.095,.045,.03,.018,0xc22a2f,9,4,{rz:f*.5});M.ball(X,.80,-D/2-.105,.02,.02,.016,0xd8383a,9,4)}
  for(let i=0;i<13;i++){const u=i/12,X=mix(-W/2-.12,W/2+.12,u),V9=1.985-.055*sin(PI*((u*4)%1));M.lathe(X,V9,-D/2-.34,[[0,-.038],[.028,0],[0,.038]],[0xffe2a0,0xffc46a,0xffd890][i%3],0,5,{glow:-1.8});if(i%2===0){const p=M.point(X,V9,-D/2-.34);fete12.halos.push([p.x,p.y,p.z,.40,0xffc36a])}}M.strand([...Array(25)].map((_,i)=>{const u=i/24;return [mix(-W/2-.12,W/2+.12,u),2.02-.055*sin(PI*((u*4)%1)),-D/2-.34]}),()=>.006,0x3a2a22,0,3)
  craft.lampBody(M,-W/2+.30,1.86,-.30,.8)
  const T9=.915,Zc=-D/2+.12
  if(genre==='epices'){
   for(let i=0;i<5;i++)for(let k=0;k<2;k++)M.at(-1.10+i*.17,T9+.016+k*.017,Zc+(k?.02:-.02)+(i%2)*.12,i*.7+k,()=>craft.epice12(M,0,0,0,1,0,'simple'),{rx:PI/2})
   for(let i=0;i<7;i++)craft.epice12(M,-1.05+i*.35,1.62+.025*(i%2),-D/2+.02,1.35,(i%3-1)*.10,i%2?'coeur':'bonhomme');M.strand([[-W/2+.1,1.86,-D/2+.02],[0,1.80,-D/2+.02],[W/2-.1,1.86,-D/2+.02]],()=>.007,0xc22a2f,9,3)
   for(let k=0;k<3;k++)M.at(.05+(k%2)*.02,T9+.045+k*.082,Zc+.04,.12*k,()=>{const c=[0x8a4c22,0x9a5628,0x7d431e][k];M.lathe(-.155+.012*k,0,0,[[.045,0],[.050,.02],[.050,.29-.024*k],[.045,.31-.024*k]],c,0,9,{rz:-PI/2,sz:1.75});for(let i=0;i<4;i++)M.strand([[-.11+i*.07,.047,-.05],[-.10+i*.07,.052,0],[-.11+i*.07,.044,.05]],()=>.005,0xfff6e6,0,4)});M.at(.52,T9,Zc+.02,0,()=>{M.lathe(0,0,0,[[.085,0],[.10,.02],[.10,.16],[.075,.19]],0xcfe3ea,0,10);for(let i=0;i<6;i++)craft.orge12(M,.05*sin(i*2.4),.10,.05*cos(i*2.4),1.05,(i-2.5)*.15,[0xd42f35,0x2f8f6a,0xd42f35][i%3])})
   for(let i=0;i<9;i++)M.ball(.86+(i%3)*.085,T9+.035+(i>5?.05:0),Zc-.06+(i/3|0)%2*.09,.040,.032,.040,[0xf0dcc0,0xc98a4a,0xe8c890][i%3],0,5);M.box(1.05,T9+.012,Zc,.34,.02,.28,0x8a5632,3)
  }else if(genre==='marrons'){
   if(typeof neige12==='object'){const lx=-.62,lz=-D/2-.62,c=cos(phi),s=sin(phi);neige12.secs.marrons=[x+lx*c+lz*s,z-lx*s+lz*c,1.5,1.5,0,1.75,1]}
   M.at(-.62,0,-D/2-.62,0,()=>{for(let i=0;i<3;i++){const a9=i*tau/3;M.box(.24*sin(a9),.16,.24*cos(a9),.05,.34,.05,iron,0)}M.lathe(0,.28,0,[[.20,0],[.31,.10],[.33,.34],[.36,.40],[.33,.42]],0x3b3844,0,14);for(let i=0;i<9;i++){const a9=i*tau/9;M.lathe(.325*sin(a9),.50,.325*cos(a9),[[0,-.03],[.03,0],[0,.03]],0xff7a2a,0,4,{glow:-1.7})}M.disc(0,.655,0,.32,0x2a1c1a,0,14);for(let i=0;i<16;i++){const a9=r(tau),q=.27*sqrt(r());M.ball(q*sin(a9),.64,q*cos(a9),.056,.03,.056,[0xff6a1e,0xff9a3c,0x8a2a12][i%3],0,4,{glow:i%3===2?0:-1.5})}M.lathe(0,.70,0,[[.30,0],[.35,.01],[.36,.05]],0x2a2430,0,14);for(let i=0;i<22;i++){const a9=r(tau),q=.27*sqrt(r());M.ball(q*sin(a9),.735+r(.02),q*cos(a9),.036,.027,.032,i%4?0x5a2c18:0x7a3c1e,0,5,{ry:r(3)});if(i%2)M.box(q*sin(a9),.762,q*cos(a9),.030,.004,.006,0xe8c890,0,{ry:r(3),skip:'ulrb'})}M.strand([[.34,.72,0],[.50,.75,.02],[.70,.80,.03]],()=>.018,iron,0,5)});{const p=M.point(-.62,0,-D/2-.62);fete12.solides.push({x:p.x,z:p.z,r:.42,tall:false})};{const p=M.point(-.62,.7,-D/2-.62);fete12.feux.push([p.x,p.y,p.z,.9]);fete12.brasero=p}
   for(let i=0;i<6;i++)M.lathe(.15+i*.15,T9+.09,Zc+(i%2)*.10,[[0,-.09],[.055,.07]],[0xf2e3c2,0xe9d2a4,0xf6ead0][i%3],0,8,{rx:.0}),M.ball(.15+i*.15,T9+.155,Zc+(i%2)*.10,.045,.028,.045,0x5a2c18,0,5)
   craft.sack(M,1.02,.45,0xc9ae7c,.9,0);for(let i=0;i<11;i++)M.ball(1.02+r(-.14,.14),.50+r(.04),.45+r(-.14,.14),.038,.028,.036,0x5a2c18,0,4)
  }else{
   M.at(-.50,T9,Zc+.06,0,()=>{M.lathe(0,0,0,[[.13,0],[.23,.05],[.275,.16],[.265,.29],[.29,.315],[.275,.33]],0xb9803a,0,15);M.disc(0,.285,0,.262,0x7a1f2c,0,16);for(let i=0;i<5;i++){const a9=i*1.3;M.lathe(.15*sin(a9),.292,.15*cos(a9),[[.045,0],[.043,.010],[0,.011]],0xf08a2a,0,9)}for(const f of [-1,1])M.lathe(f*.285,.24,0,[[.045,-.009],[.062,0],[.045,.009]],0xb9803a,0,10,{rz:PI/2});M.strand([[.10,.30,.02],[.17,.46,.04],[.23,.60,.05]],()=>.012,0x8a5632,3,5)});fete12.vapeur=M.point(-.50,T9+.34,Zc+.06)
   for(let i=0;i<8;i++)M.at(.08+(i%4)*.155,T9,Zc-.06+(i>3?.17:0),0,()=>{M.lathe(0,0,0,[[.044,0],[.056,.02],[.054,.10],[.046,.10]],i%2?0x9a4a34:0x6d7f8a,0,8);M.lathe(.066,.052,0,[[.020,-.006],[.031,0],[.020,.006]],i%2?0x9a4a34:0x6d7f8a,0,6,{rx:PI/2});if(i>3)M.disc(0,.085,0,.045,0x7a1f2c,0,8)})
   for(let i=0;i<9;i++)M.ball(.86+(i%3)*.12,T9+.05+(i>5?.085:0),Zc+(i/3|0)%2*.11,.055,.053,.055,0xf08a2a,0,7);for(let i=0;i<5;i++)M.strand([[.80,T9+.02+i*.016,Zc-.13],[1.12,T9+.02+i*.016,Zc-.12+i*.006]],()=>.011,0x8a4a22,3,5)
   for(let i=0;i<6;i++)M.at(-1.05+i*.42,1.84,.30,0,()=>{M.lathe(0,-.12,0,[[.044,0],[.056,.02],[.054,.10],[.046,.10]],i%2?0x9a4a34:0x6d7f8a,0,7)})
  }
  M.at(0,2.62,-D/2-.20,0,()=>{for(const s of [-1,1])M.box(s*.34,-.10,.02,.045,.34,.045,bois,3);M.box(0,.14,0,1.0,.40,.05,0x5f3a24,3,{soft:.4});M.box(0,.14,-.03,.90,.31,.02,0xf4e2ba,1,{soft:.2});if(genre==='epices'){craft.epice12(M,-.22,.055,-.05,1.5);craft.epice12(M,.04,.13,-.05,1.7,0,'coeur');craft.orge12(M,.28,.03,-.05,1.15)}else if(genre==='marrons')for(let i=0;i<5;i++){M.ball(-.26+i*.13,.12+.045*(i%2),-.055,.062,.054,.03,0x6a341c,0,7);M.ball(-.26+i*.13,.085+.045*(i%2),-.062,.034,.016,.024,0xc99a62,0,5)}else{for(const f of [-1,1])M.at(f*.20,.02,-.055,0,()=>{M.lathe(0,0,0,[[.055,0],[.070,.02],[.066,.13],[.056,.13]],0x9a4a34,0,10,{sz:.4});M.strand([[-.02,.16,0],[.012,.20,0],[-.012,.24,0],[.016,.28,0]],()=>.008,0x8aa0b4,0,4)})}})
  const p=M.point(0,0,-.10),s9=M.point(0,0,.42),v9=M.point(0,0,-1.35);fete12.solides.push({x:p.x,z:p.z,w:W/2+.04,d:.60,c:cos(phi),s:sin(phi),tall:false},{x:p.x,z:p.z,w:1.62,d:1.22,c:cos(phi),s:sin(phi),y0:1.72,y1:3.1,toile:true});fete12.etals.push({genre,x,z,phi,marchand:s9,client:v9});const q=M.point(0,1.9,-D/2-.3);fete12.feux.push([q.x,q.y,q.z,1.0])
 })}

const glacon12=(M,x,y,z,l,r)=>{M.lathe(x,y-l,z,[[0,0],[r*.52,l*.46],[r*1.15,l]],0xffffff,0,4)}
function glaces12(M){
 const J=puits.jet,r=dice(1224),Z=square.z,vole=u=>{const t9=u*J.T1;return [square.x,J.y0+J.vy*t9-J.g/2*t9*t9,Z+J.z0-J.vh*t9]},L=[];for(let i=0;i<=22;i++){const p=vole(i/22);p[0]+=.010*sin(i*1.9);L.push(p)}M.strand(L,u=>.034+.014*sin(u*31)+.010*sin(u*13+1)+.030*ease((u-.72)/.28),0xffffff,0,8)
 for(let i=2;i<20;i++){const p=vole(i/22);glacon12(M,p[0]+r(-.02,.02),p[1]+.01,p[2],r(.08,.30)*(1-abs(i-9)/16),r(.014,.026))}
 const c=vole(1);for(let i=0;i<13;i++){const a=i*2.4,q=.05+.018*i,h=r(.10,.34)*(1-i/18);M.lathe(c[0]+sin(a)*q,puits.eau,c[2]+cos(a)*q,[[.045,0],[.026,h*.55],[0,h]],0xffffff,0,5,{rx:cos(a)*.3,rz:-sin(a)*.3})}
 for(let i=0;i<58;i++){const a=tau*i/58+r(-.03,.03);glacon12(M,square.x+sin(a)*2.86,.545,Z+cos(a)*2.86,r(.06,.26)*(.55+.45*sin(i*1.7)**2),r(.016,.030))}
 for(let i=0;i<20;i++){const a=tau*i/20+r(-.05,.05);glacon12(M,square.x+sin(a)*.70,1.245,Z+cos(a)*.70,r(.05,.20),r(.012,.022))}
 for(const e of fete12.etals)M.at(e.x,0,e.z,e.phi,()=>{for(let i=0;i<17;i++)if(r()<.72)glacon12(M,mix(-1.5,1.5,i/16)+r(-.04,.04),2.21,-1.02,r(.05,.17),r(.010,.018))})
}
{
 const F=fete12
 const porte=craft.door;craft.door=function(M,x,w,h,...q){if(M.s===1&&abs(M.m[5]-1)<.01)F.portes.push({m:[...M.m],x,w,h});return porte.call(this,M,x,w,h,...q)}
 const haut=(phi,y,e=-.15)=>{const p=spotAt(phi,.9+e);return [p.x,y,p.z]}
 F.plan=[
  ['sapin',function*(M){craft.grandSapin12(M,F.sapin.x,F.sapin.z,F.sapin.h);yield;const S=[F.sapin.x,F.sapin.h-.35,F.sapin.z]
   for(const [phi,y,n,c] of [[.50,5.7,6,.8],[1.16,5.0,4,.5],[1.97,5.1,8,1.3],[2.62,5.5,11,2.1],[-.17,6.2,7,1.2]])craft.guirlande12(M,S,haut(phi,y),{n,creux:c,decale:n});yield
   for(const [a9,b9,y,n,c] of [[2.62,-2.62,5.3,9,1.1],[-2.62,-1.97,5.0,5,.7],[-1.97,-1.16,5.0,7,1.0]])craft.guirlande12(M,haut(a9,y),haut(b9,y),{n,creux:c,decale:n+2})
   for(const [z,y] of [[39.2,4.5],[42.6,4.7],[45.9,4.4]]){const x=mid(z);craft.guirlande12(M,[x-3.35,y,z-.4],[x+3.35,y+.2,z+.4],{n:5,creux:.55,s:.95,decale:z|0})}yield
   const vu=new Set(),m0=M.m;for(const p of F.portes){M.m=p.m;const q=M.point(p.x,1,-.2),c=Math.round(q.x*2)+','+Math.round(q.z*2);if(vu.has(c)||q.x>18||q.x<-18||q.z<36||q.z>92)continue;vu.add(c);craft.couronne12(M,p.x,min(1.95,p.h*.70),-.135,p.w>1.4?1.15:.95)}M.m=m0}],
  ['etals',function*(M){etal12(M,10.35,60.6,2.13,'epices');yield;etal12(M,-7.6,56.3,-2.52,'chaud');yield;etal12(M,5.55,56.3,2.665,'marrons');yield
   craft.bonhomme12(M,-8.3,71.0,-1.12,1.05,{coiffe:'heaume',c:0xc22a2f});craft.bonhomme12(M,10.5,76.0,.42,.82,{coiffe:'bonnet',c:0x2f6fb4,c2:0xf6ead0});craft.bonhomme12(M,-3.3,51.9,2.7,.92,{coiffe:'seau',c:0x2f8f6a,c2:0xf0c04a});yield
   if(typeof calendrier12==='object')calendrier12.bois?.(M)}]
 ]
 const glace=()=>new T.MeshPhongMaterial({color:0xb4d4e8,specular:0xffffff,shininess:110,emissive:0x1d3d56,emissiveIntensity:.55,transparent:true,opacity:.80})
 works.push(()=>{for(const m of basins){const q=m.material;if(!q?.uniforms?.uChute||q.uniforms.uGel12)continue;q.uniforms.uGel12=airs.uGel12;q.fragmentShader=q.fragmentShader.replace('uniform float uNight,uDusk;','uniform float uNight,uDusk,uGel12;').replace('col=mix(col,col*vec3(.20,.27,.46)',`if(uGel12>.003){float a9=bruit(q*1.7)*.6+bruit(q*4.3)*.4,f9=smoothstep(.030,.0,abs(bruit(q*2.3+3.)-.5))+.7*smoothstep(.024,.0,abs(bruit(q*3.7-1.)-.5));vec3 z9=reflect(-v,normalize(R*vec3(0.,1.,0.)+vec3(bruit(q*9.)-.5,0.,bruit(q*9.+4.)-.5)*.05)),c9=mix(vec3(.80,.90,.97),vec3(.48,.70,.92),clamp(z9.y*1.3,0.,1.));c9=mix(c9,mix(vec3(.78,.70,.86),vec3(.40,.50,.82),clamp(z9.y*1.3,0.,1.)),uDusk);
     vec3 g9=mix(vec3(.40,.60,.72),vec3(.66,.80,.88),a9);g9=mix(g9,vec3(.86,.93,.97),clamp(f9*.55,0.,.8));g9=mix(g9,vec3(.80,.86,.92),smoothstep(.56,.78,a9)*.55);g9=mix(g9,c9,.10+.62*pow(1.-clamp(v.y,0.,1.),3.));g9=mix(g9,g9*vec3(.72,.74,.92),uDusk*.6);col=mix(col,g9,uGel12);}
    col=mix(col,col*vec3(.20,.27,.46)`)}})
 F.batir=function*(){
  F.feux.length=F.halos.length=F.bonshommes.length=F.etals.length=F.solides.length=0;F.solides.la=false
  for(const [nom,pose] of F.plan){const M=new Mason();yield* pose(M);yield;const m=M.build(town);m.name='fete-'+nom;m.userData.q='sans12';m.userData.fete=true;m.userData.abrite=true;m.visible=false;for(const c of m.children)c.userData.q='sans12';F.morceaux.push(m);yield}
  {const M=new Mason();glaces12(M);const m=new T.Mesh(M.geometry(),F.glaceM??=glace());m.name='fete-glace';m.renderOrder=3;m.castShadow=false;m.receiveShadow=false;Object.assign(m.userData,{q:'sans12',fete:true});m.visible=false;town.add(m);F.morceaux.push(m);yield}
  halos();yield
  F.posee=true;F.montrer();neige12.lueurAFaire?.()
 }
 const halos=()=>{if(R.software)return;const L=F.halos,n=L.length,P=new Float32Array(n*3),K9=new Float32Array(n*4),c=new T.Color();L.forEach(([x,y,z,q,h],i)=>{P.set([x,y,z],i*3);c.setHex(h);K9.set([c.r,c.g,c.b,q],i*4)})
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('teinte',new T.BufferAttribute(K9,4));const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,userData:{eteint14:()=>airs.uGlow.value<=.12},blending:T.AdditiveBlending,uniforms:{uTime:airs.uTime,uGlow:airs.uGlow,echelle:{value:400}},
   vertexShader:'attribute vec4 teinte;uniform float uTime,uGlow,echelle;varying vec4 c;void main(){vec4 w=modelViewMatrix*vec4(position,1.);w.z+=.12;gl_Position=projectionMatrix*w;float t=.92+.08*sin(uTime*(2.3+fract(position.x*7.))+position.z*9.);gl_PointSize=clamp(teinte.a*echelle/max(.3,-w.z),2.,150.);c=vec4(teinte.rgb,smoothstep(.12,.7,uGlow)*.55*t*(1.-smoothstep(38.,60.,-w.z)));}',
   fragmentShader:'varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.,a=exp(-d*d*5.5)-.004;if(a*c.a<.004)discard;gl_FragColor=vec4(c.rgb*a*c.a,a*c.a);\n#include <colorspace_fragment>\n}'}));m.name='fete-halos';m.renderOrder=5;m.visible=false;m.frustumCulled=false;Object.assign(m.userData,{q:'sans12',fete:true});town.add(m);F.lueurs=m;F.morceaux.push(m)}
 F.montrer=()=>{const on=F.on;saisons12.obstacles(F.solides,on&&F.posee);for(const m of F.morceaux)saisons12.montrer(m,'coeur',on);airs.uGel12.value=on?1:0}
 F.on=false
 F.tenir=()=>{if(R.software)return;const v=saisons12.enFete();if(v&&!F.posee&&!F.enCours&&builtTown&&coulisses.pret){F.enCours=true;F.on=true;etaler(F.batir(),'fete')}if(v!==F.on){F.on=v;F.montrer();neige12.lueurAFaire?.();signal('fete',{on:v})}}
 F.annoncer=()=>{const d=saisons12.maintenant(),an=d.getFullYear()-(d.getMonth()<6?1:0);if(!F.on||partie.courante!=='libre'||keep.get('feteVue',0)===an)return false;keep.set('feteVue',an);say('Fête de l\u2019hiver : trouve la maison aux 24 portes',5.5);return true}
 listeners.push((name,e)=>{if(name==='town'&&e?.open&&F.on)later?.(()=>{if(roam.active&&!roomNow&&!speech&&!sheet&&!pastime)F.annoncer()},4200)
  if(name!=='draw')return;F.tenir()
  if(!F.on||!F.posee)return;if(F.lueurs)F.lueurs.material.uniforms.echelle.value=R.domElement.height*.5/Math.tan(camera.fov*PI/360)
  if(typeof jetVu!=='undefined'&&jetVu){jetVu.visible=perles.visible=mirage.visible=false;clapot=t+1}
 })
}
//@@ congeres.js
'use strict'
const congeres12={toits:[],cones:[],plats:[],mailles:[],etat:'',pas:null}
if(layered){
 const C=congeres12,loin=q=>/fond|large|bourg|lices|allee/.test(q),droit=M=>abs(M.m[5]-M.s)<.02*M.s
 {const f=craft.roof;craft.roof=function(M,w,d,h,c,r,o={}){const q=f.call(this,M,w,d,h,c,r,o);if(!builtTown&&!loin(quarter)&&droit(M)){const {front=.42,back=.3,k=.36}=o;C.toits.push({m:M.m,s:M.s,W:q.W,L:d+front+back,z0:-front-d/2,h,k,at:q.at,q:quarter})}return q}}
 {const f=Mason.prototype.lathe;Mason.prototype.lathe=function(x,y,z,P,c,layer=0,n=14,o={}){if(layer===4&&!builtTown&&!o.rx&&!o.rz&&!o.arc&&P[0][0]>.32&&P.length>2&&droit(this)&&!loin(quarter)&&this.constructor===Mason)C.cones.push({m:this.m,s:this.s,x,y,z,P:P.map(p=>[...p]),q:quarter});return f.call(this,x,y,z,P,c,layer,n,o)}}
 {const f=Mason.prototype.box;Mason.prototype.box=function(x,y,z,w,h,d,c,layer=0,o={}){if(!builtTown&&!o.rx&&!o.rz&&!o.glow&&this.constructor===Mason&&!this.joints&&w>.16&&d>.10&&w*d*this.s*this.s>.045&&w*d*this.s*this.s<7&&!(o.skip||'').includes('t')&&layer!==4&&layer!==9&&droit(this)&&!loin(quarter))C.plats.push({m:this.m,s:this.s,x,y:y+h/2,z,w,d,ry:o.ry||0,q:quarter});return f.call(this,x,y,z,w,h,d,c,layer,o)}}
 const X0=-34,Z0=26,LX=68,LZ=72,K=6,GX=LX*K,GZ=LZ*K;let haut=null
 const place=(m,x,y,z)=>[m[0]*x+m[1]*y+m[2]*z+m[3],m[4]*x+m[5]*y+m[6]*z+m[7],m[8]*x+m[9]*y+m[10]*z+m[11]]
 const triangle=(a,b,c)=>{const i0=max(0,Math.floor((min(a[0],b[0],c[0])-X0)*K)),i1=min(GX-1,Math.ceil((max(a[0],b[0],c[0])-X0)*K)),j0=max(0,Math.floor((min(a[2],b[2],c[2])-Z0)*K)),j1=min(GZ-1,Math.ceil((max(a[2],b[2],c[2])-Z0)*K)),D=(b[0]-a[0])*(c[2]-a[2])-(c[0]-a[0])*(b[2]-a[2]);if(abs(D)<1e-6)return
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=X0+(i+.5)/K,z=Z0+(j+.5)/K,u=((x-a[0])*(c[2]-a[2])-(c[0]-a[0])*(z-a[2]))/D,v=((b[0]-a[0])*(z-a[2])-(x-a[0])*(b[2]-a[2]))/D;if(u<-.02||v<-.02||u+v>1.02)continue;const y=a[1]+u*(b[1]-a[1])+v*(c[1]-a[1]),o=j*GX+i;if(y>haut[o])haut[o]=y}}
 const lire=(x,z)=>{const i=Math.floor((x-X0)*K),j=Math.floor((z-Z0)*K);return i<0||j<0||i>=GX||j>=GZ?-9:haut[j*GX+i]}
 const bruit=(x,z)=>.5+.25*sin(x*2.1+z*1.3)+.25*sin(x*.9-z*2.7+1.4)
 class Couche{
  constructor(){this.P=[];this.N=[];this.F=[];this.I=[]}
  nappe(L,m,sens){
   const r=L.length,c=L[0].length,o=this.P.length/3,W=L.map(q=>q.map(([p,f])=>[place(m,...p),[m[0]*f[0]+m[1]*f[1]+m[2]*f[2],m[4]*f[0]+m[5]*f[1]+m[6]*f[2],m[8]*f[0]+m[9]*f[1]+m[10]*f[2]]]))
   for(let j=0;j<r;j++)for(let i=0;i<c;i++){const p=W[j][i][0],a=W[j][max(0,i-1)][0],b=W[j][min(c-1,i+1)][0],d=W[max(0,j-1)][i][0],e=W[min(r-1,j+1)][i][0],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[e[0]-d[0],e[1]-d[1],e[2]-d[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=(hypot(...n)||1)*sens;this.P.push(...p);this.N.push(n[0]/l,n[1]/l,n[2]/l);this.F.push(...W[j][i][1])}
   for(let j=0;j<r-1;j++)for(let i=0;i<c-1;i++){const a=o+j*c+i,b=a+c;sens>0?this.I.push(a,a+1,b,a+1,b+1,b):this.I.push(a,b,a+1,a+1,b,b+1)}
  }
 }
 const toit=(M,T9)=>{const {W,L,z0,h,k,at,m}=T9,n=3,c=max(2,Math.round(L/1.7));for(const s of [-1,1]){const R9=[]
  for(let j=0;j<=n+2;j++){const t9=min(1,j/n),lip=j>n?(j-n)/2:0,sl=h*(-1-k+2*k*t9),q=hypot(sl,W),nx=-sl*s/q,ny=W/q,dx=ny*s,dy=-abs(nx),Q=[]
   for(let i=-2;i<=c+2;i++){const u=clamp(i/c),bord=i<0?-i:i>c?i-c:0,z=z0+L*u+(i<0?-1:1)*(bord?.045+.012*(bord-1):0),e0=.105*(.70+.55*bruit(m[3]+s*W*t9*2,m[11]+z*1.3))*(1+.40*t9*t9)*(j===0?1.12:1),e=bord===2?-.05:bord===1?e0*.55:e0,A9=lip*PI*.80,a9=e*cos(A9),b9=max(0,e)*sin(A9)*1.05
    Q.push([[s*W*t9+nx*a9+dx*b9,at(t9,u)+ny*a9+dy*b9-(lip===1?.02:0),z],[-nx*(e0+.03),-ny*(e0+.03)-lip*.05,0]])}
   R9.push(Q)}
  M.nappe(R9,m,s)}}
 const cone=(M,T9)=>{const {P,x,y,z,m}=T9,n=12,R9=[],K9=P.length,plein=i=>1-.92*i/(K9-1)
  const Q=[[P[0][0]+.005,P[0][1]-.055,.08],[P[0][0]+.050,P[0][1]-.030,.09],[P[0][0]+.075,P[0][1]+.030,.10]];for(let i=0;i<K9-1;i++){const a=P[i],b=P[i+1],d=hypot(b[0]-a[0],b[1]-a[1])||1,e=.10*plein(i)+.012,nx=(b[1]-a[1])/d,ny=(a[0]-b[0])/d;if(i===0)Q.push([a[0]+nx*e*.8,a[1]+ny*e+.02,e]);else Q.push([a[0]+nx*e,a[1]+ny*e,e]);if(i===K9-2)Q.push([mix(a[0],b[0],.55)+nx*.02,mix(a[1],b[1],.55)+ny*.02,.03])}
  for(const [r,h,e] of Q){const q=[];for(let i=0;i<=n;i++){const a=tau*i/n,g=1+(e>.07?.10*(bruit(sin(a)*3+m[3],cos(a)*3)-.5):0);q.push([[x+sin(a)*r*g,y+h,z-cos(a)*r*g],[-sin(a)*e*.8,-e*.9,cos(a)*e*.8]])}R9.push(q)}M.nappe(R9,m,-1)}
 const coussin=(M,T9,e)=>{const {x,y,z,w,d,ry,m}=T9,s=1/T9.s,c=cos(ry),o=sin(ry),X=w/2,Z=d/2,R9=[];e*=s;e=min(e,min(w,d)*.55);for(const [g,h] of [[.018*s,-.012*s],[.020*s,e*.52],[-e*.42,e*.95]]){const q=[],A=X+g,B=Z+g,r=min(A,B)*.34;for(const [u,v] of [[-A+r,-B],[A-r,-B],[A,-B+r],[A,B-r],[A-r,B],[-A+r,B],[-A,B-r],[-A,-B+r],[-A+r,-B]])q.push([[x+u*c+v*o,y+h*(1+.22*(bruit(m[3]+u*3,m[11]+v*3)-.5)),z-u*o+v*c],[0,-e*1.1-.012*s,0]]);R9.push(q)}
  R9.push(R9[2].map(()=>[[x,y+e*1.05,z],[0,-e*1.1,0]]));M.nappe(R9,m,1)}
 const peau=()=>{const m=cityMaterial(),b=m.onBeforeCompile;m.customProgramCacheKey=()=>'congeres12';m.onBeforeCompile=s=>{b(s);s.vertexShader=s.vertexShader.replace('attribute vec3 uvw;','attribute vec3 uvw;attribute vec3 fonte;uniform vec4 uEtat12;').replace('#include <project_vertex>','transformed+=fonte*(1.-smoothstep(.30,.92,uEtat12.x));\n#include <project_vertex>')};return m}
 function* batir(){
  haut=new Float32Array(GX*GZ).fill(-9);const zone=(x,z)=>z<51?'rue':x>18.5?'mer':x<0?'O':'E',S={},dans=k=>S[k]??=new Couche();let pas9=0
  for(const T9 of C.toits){const {W,L,z0,at,m}=T9;for(const s of [-1,1])for(let j=0;j<3;j++){const p=(t9,u)=>place(m,s*W*t9,at(t9,u),z0+L*u);const a=p(j/3,0),b=p(j/3,1),c=p((j+1)/3,1),d=p((j+1)/3,0);triangle(a,b,c);triangle(a,c,d)}if(++pas9%4===0)yield}yield
  for(const T9 of C.cones){const p=place(T9.m,T9.x,T9.y,T9.z),r=T9.P[0][0]*T9.s;if(++pas9%12===0)yield;for(let i=0;i<8;i++){const a=i*tau/8,b=a+tau/8;triangle([p[0],p[1]+T9.P.at(-1)[1],p[2]],[p[0]+r*sin(a),p[1],p[2]+r*cos(a)],[p[0]+r*sin(b),p[1],p[2]+r*cos(b)])}}yield
  const coins=q=>{const c=cos(q.ry),o=sin(q.ry);return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>place(q.m,q.x+u*q.w/2*c+v*q.d/2*o,q.y,q.z-u*q.w/2*o+v*q.d/2*c))}
  for(const q of C.plats){const [a,b,c,d]=q.P4=coins(q);triangle(a,b,c);triangle(a,c,d);if(++pas9%90===0)yield}yield
  let n=0;for(const T9 of C.toits){const p=place(T9.m,0,0,0);if(p[2]<33||p[2]>96||abs(p[0])>34)continue;toit(dans(zone(p[0],p[2])),T9);if(++n%3===0)yield}
  for(const T9 of C.cones){const p=place(T9.m,T9.x,T9.y,T9.z);if(p[2]<33||p[2]>96||abs(p[0])>34)continue;cone(dans(zone(p[0],p[2])),T9);if(++n%6===0)yield}yield
  const L=[];for(const q of C.plats){if(++pas9%220===0)yield;const y=q.P4[0][1],cx=(q.P4[0][0]+q.P4[2][0])/2,cz=(q.P4[0][2]+q.P4[2][2])/2;if(y<.12||y>13||cz<36||cz>92||abs(cx)>30)continue
   if(lire(cx,cz)>y+.03&&lire(cx,cz)<y+.5)continue
   let libre=0;for(const [u,v] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const c=cos(q.ry),o=sin(q.ry),p=place(q.m,q.x+u*(q.w/2+.14/q.s)*c+v*(q.d/2+.14/q.s)*o,q.y,q.z-u*(q.w/2+.14/q.s)*o+v*(q.d/2+.14/q.s)*c);if(lire(p[0],p[2])<y+.12)libre++}
   if(!libre)continue;const A9=q.w*q.d*q.s*q.s;L.push([min(A9,1.2)*(libre/5)/(1+max(0,hypot(cx,cz-67)-14)*.12),q,libre])}
  L.sort((a,b)=>b[0]-a[0]);C.compte=[C.toits.length,C.cones.length,C.plats.length,L.length];let k=0;for(const [,q,libre] of L.slice(0,C.max||230)){coussin(dans(zone(q.P4[0][0],q.P4[0][2])),q,libre<3?.045:.075);if(++k%24===0)yield}
  const mat=peau(),blanc=new T.Color(0xe9eef6);for(const z in S){const q=S[z],v=q.P.length/3,g=new T.BufferGeometry(),K9=new Float32Array(v*3),U=new Float32Array(v*3);for(let i=0,j=0;i<v;i++){K9[j++]=blanc.r;K9[j++]=blanc.g;K9[j++]=blanc.b}for(let i=0;i<v*3;i+=3)if(abs(q.N[i])+abs(q.N[i+1])+abs(q.N[i+2])<1e-5)q.N[i+1]=1e-3
   g.setAttribute('position',new T.Float32BufferAttribute(q.P,3));g.setAttribute('normal',new T.Float32BufferAttribute(q.N,3));g.setAttribute('color',new T.BufferAttribute(K9,3));g.setAttribute('uvw',new T.BufferAttribute(U,3));g.setAttribute('fx',new T.BufferAttribute(new Float32Array(v*2),2));g.setAttribute('fonte',new T.Float32BufferAttribute(q.F,3));g.setIndex(new T.BufferAttribute(v>65535?new Uint32Array(q.I):new Uint16Array(q.I),1));g.computeBoundingSphere()
   const m=new T.Mesh(g,mat);m.castShadow=false;m.receiveShadow=true;m.name='congere-'+z;Object.assign(m.userData,{scenery:true,q:'sans12',zone:z==='rue'?'rue':z==='mer'?'mer':'coeur',sansAbri:true});m.visible=false;town.add(m);C.mailles.push(m);yield}
  haut=null;C.plats.length=C.toits.length=C.cones.length=0;C.etat='pret';C.montrer()
 }
 C.montrer=()=>{const v=saisons12.air.sol>.28;for(const m of C.mailles){const k=m.userData.zone;saisons12.montrer(m,k,v&&(k==='rue'?here.z<54:k==='mer'?here.x>11.5:here.z>44&&here.x<24))}}
 C.commencer=()=>{if(C.etat||!builtTown||!coulisses.pret||!(saisons12.but().sol>.3))return false;C.etat='chantier';etaler(batir(),'congeres');return true}
 listeners.push(name=>{if(name!=='draw')return;if(roam.active)C.commencer();if(C.etat==='pret')C.montrer()})
}
//@@ boules.js
'use strict'
const boules12={on:false,lieu:{x:-10.0,z:64.3},balles:[],joueurs:[],touches:0,recues:0,mains:3,t:0,vise:0,geste:0,ramasse:0,record:0,max:26,prete:false}
{
 const B=boules12,G9=8.6,V0=8.4
 B.record=(n=>Number.isFinite(n)&&n>0?min(999,Math.floor(n)):0)(keep.get('boules',0))
 const batir=()=>{
  const M=new Mason(),B9=0xe9eef6,r=dice(515),{x,z}=B.lieu;M.at(x,0,z,-1.27,()=>{
   for(const s of [-1,1])M.at(s*1.25,0,-.1,s*.42,()=>{const n=5;for(let j=0;j<3;j++)for(let i=0;i<n-(j===2?0:j%2);i++){if(j===2&&i%2)continue;const X=(i-(n-1-(j%2&&j<2?1:0))/2)*.33;M.ball(X+r(-.02,.02),.13+j*.235,r(-.02,.02),.195,.155,.20,B9,0,7,{bump:.10})}M.lathe(0,-.03,0,[[1.0,0],[.95,.06],[.74,.105],[.5,.14]],B9,0,12,{sz:.36})})
   for(let j=0,k=3;k>0;j++,k--)for(let a9=0;a9<k;a9++)for(let b9=0;b9<k;b9++)M.ball((a9-(k-1)/2)*.17,.085+j*.128,-.42+(b9-(k-1)/2)*.17,.088,.088,.088,B9,0,7)
   M.lathe(0,-.03,-.42,[[.42,0],[.385,.06],[.30,.08],[.16,.10]],B9,0,10)
  });const m=M.build(town,{cast:true});m.name='fort12';m.userData.q='sans12';m.userData.fete=true;m.visible=false;B.fort=m
  if(!R.software){const g=new T.IcosahedronGeometry(1,2);B.vue=new T.InstancedMesh(g,new T.MeshLambertMaterial({color:0xe6ecf6,emissive:0x2a3450,emissiveIntensity:.35}),B.max);B.vue.frustumCulled=false;B.vue.count=0;B.vue.castShadow=false;world.add(B.vue)
   B.tenue=new T.Mesh(g,B.vue.material);B.tenue.scale.setScalar(.070);B.tenue.castShadow=!R.software;B.tenue.visible=false;world.add(B.tenue);paumes27.apres.push(()=>{if(B.tenue.visible)paumes27.tient(a,1,B.tenue,'boule',.062)})
   const c=new T.BufferGeometry();c.setAttribute('position',new T.BufferAttribute(new Float32Array(26*3),3));B.courbe=new T.Points(c,new T.PointsMaterial({color:0xffffff,size:.085,transparent:true,opacity:.85,depthWrite:false,fog:false}));B.courbe.frustumCulled=false;B.courbe.visible=false;B.courbe.renderOrder=5;world.add(B.courbe)}
  B.solides=[-1.25,0,1.25].map(u=>({x:x+u*cos(-1.27)-.42*sin(-1.27)*(u?0:1),z:z-u*sin(-1.27)-.42*cos(-1.27)*(u?0:1),r:u?.62:.40,tall:false}))
  doors.push({id:'boules',name:'Bataille de boules de neige',get x(){return B.fort?.userData.la&&!B.on?B.lieu.x+1.15:-999},z:B.lieu.z+.35,facing:-1.27,reach:1.9,open:()=>B.commencer()});B.prete=true
 }
 const vers=(x,y,z,X,Y,Z,v=V0)=>{const L=hypot(X-x,Z-z)||.01,T9=max(.22,L/v);return [(X-x)/T9,(Y-y)/T9+G9*T9/2,(Z-z)/T9,T9]}
 B.lance=(de,X,Y,Z,v=V0)=>{const q=toWorld(X,Z),m=de===a?[a.x-sin(a.h)*.42+cos(a.h)*.24,a.floor+1.28,a.z-cos(a.h)*.42-sin(a.h)*.24]:(()=>{const p=toWorld(de.x-sin(de.h)*.3,de.z-cos(de.h)*.3);return [p.x,ground(de.x,de.z)+1.22*de.size,p.z]})();const [vx,vy,vz]=vers(...m,q.x,Y,q.z,v);B.balles.push({de,x:m[0],y:m[1],z:m[2],vx,vy,vz,t:0,vu:new Set()});if(B.balles.length>B.max)B.balles.shift();foley(900,260,.10,de===a?.16:.07)}
 const eclate=(q,h=0)=>{fumees.eclats?.(q.x,q.y,q.z,h,{n:9,v:1.8,taille:.055,teinte:[.80,.86,.96],ouvert:tau});fumees.poussiere?.(q.x,q.y-.1,q.z,{n:3,v:.7,taille:.26,force:.42,vie:.6,haut:.4,rayon:.08,teinte:[.86,.91,1.]});foley(480,120,.14,.13);tone(150,90,.07,'sine',.03)}
 const rires=n=>{const f=n.size<1?520:300;for(let i=0;i<4;i++)later?.(()=>tone(f*(1.08-.05*i),f*(.9-.04*i),.075,'triangle',.028),i*95)}
 metiers.ramasse12=(Q,n,T9)=>{const k=sin(PI*clamp(T9/.75));Q.urx=-.95*k;Q.py=-.10*k;Q.trx=.25*k;mainD(Q,.12,.20+.4*(1-k),-.30);mainG(Q,-.10,.22+.4*(1-k),-.30);coudes(Q,.5,-.4,.5)}
 metiers.arme12=(Q,n,T9)=>{const k=ease(clamp(T9/.35));mainD(Q,.34,mix(.7,1.28,k),mix(0,.20,k));mainG(Q,-.26,.92,-.34*k);coudes(Q,.7,-.1,.6);Q.ury=.35*k;Q.sourcil=.5;Q.bouche=.3}
 metiers.jette12=(Q,n,T9)=>{const k=ease(clamp(T9/.16));mainD(Q,mix(.34,.06,k),mix(1.28,.86,k),mix(.20,-.42,k));mainG(Q,-.30,.66,.06);coudes(Q,.7,-.1,.6);Q.ury=mix(.35,-.40,k);Q.urx=-.16*k;Q.bouche=.7}
 metiers.touche12=(Q,n,T9)=>{const k=clamp(1-T9/.35);sursaute?.(Q,n,k);if(T9>.3)rit(Q,n,clamp((T9-.3)*4))}
 const change=(j,e,t9)=>{j.etat=e;j.reste=t9;const n=j.n,k={ramasse:'ramasse12',arme:'arme12',jette:'jette12',touche:'touche12'}[e];n.action=k||'marche';n.T0=n.T;if(k)n.vx=n.vz=0}
 const but=j=>{const n=j.n;let best=null,s=-1e9;for(let k=0;k<8;k++){const h=rand()*tau,r=5+rand()*4,x=here.x+r*sin(h),z=here.z+r*cos(h);if(hypot(x,z-67)>13.6||hypot(x,z-67)<3.3||!clearView(x,z,.5))continue;const q=-hypot(x-n.x,z-n.z)*.6-B.joueurs.reduce((u,o)=>o===j?u:u+3/(1+hypot(o.n.x-x,o.n.z-z)),0)+rand()*2;if(q>s){s=q;best=[x,z]}}j.but=best||[n.x,n.z];j.presse=1.4+rand()*1.6}
 function joue(j,d){
  const n=j.n;j.reste-=d;n.haut=0;n.assis=false;n.sursaut=max(0,(n.sursaut||0)-d*2);j.alerte=max(0,(j.alerte||0)-d)
  if(j.etat!=='touche')for(const q of B.balles)if(q.de!==n&&!q.vu.has(n)){const p=toTown(q.x,q.z),L=hypot(p.x-n.x,p.z-n.z);if(L>4.2)continue;const w=toWorld(n.x,n.z),vx=q.vx,vz=q.vz,V9=hypot(vx,vz)||1,e=abs((w.x-q.x)*vz-(w.z-q.z)*vx)/V9;if((w.x-q.x)*vx+(w.z-q.z)*vz<0||e>.8)continue;q.vu.add(n);if(rand()<j.vif){const s=rand()<.5?-1:1,o=toTown(vz/V9*s,-vx/V9*s);j.pas=[o.x,o.z];j.alerte=.34;j.etat='esquive';j.reste=.34;n.action='marche';if(rand()<.4)rires(n)}}
  if(j.etat==='esquive'){const v=3.6*d;avance(n,j.pas[0]*v,j.pas[1]*v);n.reel=2.4;tourneVers(n,atan2(n.x-here.x,n.z-here.z),d,6);if(j.reste<=0)change(j,'cherche',0);return}
  if(j.etat==='cherche'){
   if(!j.but)but(j);j.presse-=d;const fini=marche(n,j.but[0],j.but[1],n.size<1?3.5:2.9,d,.35),L=hypot(n.x-here.x,n.z-here.z);if(fini||j.presse<=0||n.bute>.5){j.but=null;n.bute=0;if(!j.boule){change(j,'ramasse',.75);foley(700,300,.12,.06)}else if(L<11)change(j,'arme',.42+rand()*.35)}
   if(n.id&&rand()<d*.12)n.bavard=.8;return}
  n.vx=n.vz=0;n.reel=0;const cible=j.cible||(j.cible=rand()<.62||B.joueurs.length<2?a:(o=>o===j?a:o.n)(B.joueurs[rand()*B.joueurs.length|0])),C=cible===a?here:cible;tourneVers(n,atan2(n.x-C.x,n.z-C.z),d,j.etat==='touche'?2:9)
  if(j.reste>0)return
  if(j.etat==='ramasse'){j.boule=true;j.cible=null;change(j,'cherche',0)}
  else if(j.etat==='arme'){change(j,'jette',.34);j.boule=false;const T9=hypot(C.x-n.x,C.z-n.z)/V0,e=.55,vx=cible===a?joueurV[0]:C.vx||0,vz=cible===a?joueurV[1]:C.vz||0;B.lance(n,C.x+vx*T9*.7+(rand()-.5)*e*2,(cible===a?a.floor+1.0:ground(C.x,C.z)+.95*C.size)+(rand()-.5)*.35,C.z+vz*T9*.7+(rand()-.5)*e*2)}
  else{j.cible=null;change(j,'cherche',0)}
 }
 {const v0=vieDuJour;vieDuJour=function(n,d){const j=n.jeu12;if(!j)return v0(n,d);if(B.on)joue(j,d);return true}}
 B.commencer=()=>{
  if(B.on||pastime||roomNow||!roam.active)return;if(a.ride)dismount(a,true);closeSheet();hush();goal=null
  const veut=n=>n.x>-60&&!n.assis&&!n.keeps&&!['garin'].includes(n.id)&&!(n.vie?.forge)&&!(n.spec?.held?.length),L=[...folk.filter(n=>n.size<1),...folk.filter(n=>n.size>=1&&veut(n)&&!n.absent&&n.close<26).sort((p,q)=>p.close-q.close)].slice(0,5)
  B.joueurs=L.map((n,i)=>{const h=(i-(L.length-1)/2)*.55+atan2(-here.x,67-here.z),x=here.x+7*sin(h),z=here.z+7*cos(h),q=hypot(x,z-67),e=q<4?4/max(q,.1):1;if(n.cause)finit?.(n.cause);if(n.absent||n.close>17||n.dedans){n.x=x*e;n.z=67+(z-67)*e;n.absent=false;n.voile=1;n.dedans=null}const j={n,etat:'cherche',reste:0,but:null,boule:i%2===0,vif:n.size<1?.58:.40,avant:{jour:n.jour&&{...n.jour}}};n.jeu12=j;n.assis=false;n.bute=0;n.pense=0;return j})
  B.on=true;B.touches=B.recues=0;B.mains=3;B.t=0;B.balles.length=0;hudKey='';montrerHud(true);say(B.joueurs.length?'Lance ! Garde le doigt pour viser toi-même.':'Personne dehors. Vise le bonhomme de neige !',3.2);tone(523,784,.16,'triangle',.06);tone(784,1046,.2,'triangle',.05);signal('boules',{debut:true})
 }
 B.finir=(dit=true)=>{
  if(!B.on)return;B.on=false;B.vise=0;for(const j of B.joueurs){const n=j.n;delete n.jeu12;n.action='marche';n.T0=n.T;n.reel=0;n.wave=1.4;if(n.jour){n.jour.saute=false}}
  B.joueurs=[];B.balles.length=0;montrerHud(false);if(B.courbe)B.courbe.visible=false;if(a.pose===poseBoule)a.pose=null;hudKey=''
  if(B.touches>B.record){B.record=B.touches;keep.set('boules',B.record)}if(dit&&roam.active){a.cheerful=2;const n=B.touches;speak('Belle bataille !',(n?n+(n>1?' touches':' touche'):'Tout le monde a esquivé')+(B.recues?' · '+B.recues+' reçue'+(B.recues>1?'s':''):' · pas une reçue')+(n&&n===B.record?'\nTon plus beau score !':B.record?'\nTon record : '+B.record:'')+'\nTout le monde rit, et personne n\u2019a mal.',[['Encore !',()=>B.commencer()],['J\u2019ai froid aux doigts',hush]])}signal('boules',{fin:true,touches:B.touches})
 }
 const pRam=V(.10,.22,-.42),pArme=V(.80,.86,.20),pJet=V(.14,.56,-.82),pVise=V(-.32,.50,-.66)
 function poseBoule(A9,B9){const g=B.geste,r=B.ramasse;if(r>0){const k=sin(PI*clamp(1-r/.55));B9.lerp(pRam,k);A9.lerp(pRam,k*.8)}else if(B.vise>0){const k=ease(clamp(B.vise*6));pArme.x=a.outfit==='armure'&&!a.nippes?.apparence?.94:.80;B9.lerp(pArme,k);A9.lerp(pVise,k)}else if(g>0){const k=1-g/.30;B9.lerp(pArme,clamp(1-k*4));B9.lerp(pJet,sin(PI*clamp(k*.9+.1)))}}
 B.cible=()=>{const v=camera.getWorldDirection(new T.Vector3()),h=atan2(v.x,v.z)-gateAngle;let best=null,s=1e9;for(const j of B.joueurs){const n=j.n,L=hypot(n.x-here.x,n.z-here.z),e=abs(angleDiff(atan2(n.x-here.x,n.z-here.z),h));if(L>14||e>1.15)continue;const q=L+e*7;if(q<s){s=q;best=n}}return best}
 const bonhommes=()=>typeof fete12==='object'&&fete12.on?fete12.bonshommes:[]
 B.tirer=(fort=0)=>{
  if(!B.on||B.ramasse>0||B.geste>.12)return;if(!B.mains){B.ramasser();return}
  B.mains--;B.geste=.30;let X,Y9,Z;const c=fort?null:B.cible();if(c){const L=hypot(c.x-here.x,c.z-here.z),T9=L/V0;X=c.x+(c.vx||0)*T9*.8;Z=c.z+(c.vz||0)*T9*.8;Y9=ground(X,Z)+.95*c.size}
  else{const v=camera.getWorldDirection(new T.Vector3()),h=atan2(v.x,v.z)-gateAngle,L=fort||7.5;X=here.x+sin(h)*L;Z=here.z+cos(h)*L;Y9=ground(X,Z)+.5}
  const w=toWorld(X,Z);a.h=atan2(a.x-w.x,a.z-w.z);B.lance(a,X,Y9,Z);hud()
 }
 B.ramasser=()=>{if(B.ramasse>0||B.mains>=3)return;B.ramasse=.55;foley(620,240,.22,.12);hud()}
 B.portee=()=>4+9*(.5-.5*cos(min(1,B.vise/1.1)*PI))
 let boite=null,bouton,compte,points
 function monter(){
  if(boite||typeof document.createElement!=='function'||!document.body?.append)return;const o=make('div');if(!o.append)return;o.id='boules12';o.hidden=true
  compte=make('div','score12');compte.setAttribute?.('role','status');bouton=make('button','jet12');bouton.type='button';points=make('span','mains12');bouton.append(make('strong','','Lancer'),points)
  el('#leavePlay',o=>o.addEventListener?.('click',()=>{if(B.on)B.finir()}))
  const appuie=e=>{e.preventDefault?.();if(!B.on)return;if(!B.mains){B.ramasser();return}B.vise=.001;bouton.setPointerCapture?.(e.pointerId)},lache=e=>{e.preventDefault?.();if(!B.vise)return;const v=B.vise;B.vise=0;B.tirer(v>.26?B.porteeDe(v):0)}
  B.porteeDe=v=>{const q=B.vise;B.vise=v;const p=B.portee();B.vise=q;return p}
  bouton.addEventListener('pointerdown',appuie);bouton.addEventListener('pointerup',lache);bouton.addEventListener('pointercancel',()=>B.vise=0);bouton.addEventListener('click',e=>{if(e.detail===0)B.tirer()})
  o.append(compte,bouton);document.body.append(o);boite=o
 }
 const hud=()=>{if(!boite)return;compte.textContent=B.touches+(B.touches>1?' touches':' touche')+(B.recues?' · '+B.recues+' reçue'+(B.recues>1?'s':''):'');bouton.firstChild.textContent=B.mains?'Lancer':'Ramasser';bouton.setAttribute('aria-label',B.mains?'Lancer une boule de neige, il en reste '+B.mains:'Ramasser de la neige');points.textContent='\u25cf'.repeat(B.mains)+'\u25cb'.repeat(3-B.mains)}
 const montrerHud=v=>{monter();if(boite)boite.hidden=!v;document.body?.classList?.toggle('bataille12',v);if(v)hud()}
 const place=new T.Object3D()
 B.avancer=d=>{
  if(!B.prete)return;const haute=saisons12.air.sol>.45;if(!B.on){saisons12.montrer(B.fort,'coeur',haute);saisons12.obstacles(B.solides,haute)}
  if(B.on&&(!roam.active||roomNow||saisons12.air.sol<.2||sheet||hypot(here.x,here.z-67)>24)){B.finir(roam.active&&!roomNow&&!sheet);}
  if(B.on){el('#leavePlay',o=>{if(o.hidden)o.hidden=false});B.t+=d;if(B.vise>0)B.vise+=d;if(B.geste>0)B.geste=max(0,B.geste-d);if(B.ramasse>0&&(B.ramasse-=d)<=0){B.ramasse=0;B.mains=3;hud()}if(a.pose!==poseBoule&&!a.pose)a.pose=poseBoule
   if(B.vise>.26){const v=camera.getWorldDirection(new T.Vector3());a.h+=angleDiff(atan2(-v.x,-v.z),a.h)*min(1,d*12)}}
  if(B.tenue){const v=B.on&&B.mains>0&&!(B.ramasse>0)&&!(B.geste>0);if(v&&!B.tenue.visible)paumes27.place(a,1,B.tenue.position);B.tenue.visible=v&&a.root.visible}
  for(let i=B.balles.length-1;i>=0;i--){const q=B.balles[i];q.t+=d;let mort=false
   for(let k=0;k<3&&!mort;k++){const e=d/3;q.x+=q.vx*e;q.y+=q.vy*e-G9*e*e/2;q.z+=q.vz*e;q.vy-=G9*e;const p=toTown(q.x,q.z),sol=ground(p.x,p.z)
    if(q.y<sol+.05){q.y=sol+.06;eclate(q);if(typeof foulees12==='object'&&foulees12.marque)foulees12.marque(p.x,p.z,q.t*9,'boule',.7);mort=true;break}
    if(q.de!==a&&q.t>.12){const y=q.y-a.floor;if(hypot(q.x-a.x,q.z-a.z)<.44&&y>.05&&y<1.75){eclate(q,atan2(-q.vx,-q.vz));B.recues++;hud();a.cheerful=max(a.cheerful||0,.9);if(typeof jolt==='function')jolt(.10);if(q.de.wave!==undefined)rires(q.de);mort=true;break}}
    for(const j of B.joueurs){const n=j.n;if(n===q.de)continue;const y=q.y-ground(n.x,n.z);if(hypot(p.x-n.x,p.z-n.z)<.40*max(.85,n.size)&&y>.05&&y<1.62*n.size){eclate(q,atan2(-q.vx,-q.vz));rires(n);if(q.de===a){B.touches++;hud();tone(880,1174,.09,'triangle',.05)}n.sursaut=.6;j.boule=false;j.but=null;change(j,'touche',1.25);mort=true;break}}
    if(!mort)for(const s of bonhommes())if(hypot(p.x-s.x,p.z-s.z)<.46*s.s&&q.y<1.7*s.s){eclate(q);mort=true;break}
    if(!mort&&q.y<4.5&&!clearView(p.x,p.z,q.y)){eclate(q);mort=true}
    if(q.t>4)mort=true}
   if(mort)B.balles.splice(i,1)}
  if(B.vue){let i=0;for(const q of B.balles){place.position.set(q.x,q.y,q.z);place.rotation.set(q.t*9,q.t*5,0);place.scale.setScalar(.078);place.updateMatrix();B.vue.setMatrixAt(i++,place.matrix)}if(i||B.vue.count){B.vue.count=i;B.vue.instanceMatrix.needsUpdate=true}B.vue.visible=i>0
   const montre=B.on&&B.vise>.26;B.courbe.visible=montre;if(montre){const v=camera.getWorldDirection(new T.Vector3()),h=atan2(v.x,v.z),L=B.portee(),X=a.x+sin(h)*L,Z=a.z+cos(h)*L,x=a.x-sin(a.h)*.42+cos(a.h)*.24,y=a.floor+1.28,z=a.z-cos(a.h)*.42-sin(a.h)*.24,[vx,vy,vz,T9]=vers(x,y,z,X,a.floor+.5,Z),P=B.courbe.geometry.attributes.position;for(let i=0;i<26;i++){const u=T9*(i+1)/26*1.08;P.setXYZ(i,x+vx*u,max(a.floor+.05,y+vy*u-G9*u*u/2),z+vz*u)}P.needsUpdate=true}}
 }
 {const f=findAction;findAction=()=>{if(B.on){nearShop=nearDoor=talkTo=guestNear=null;return}f()}}
 if(typeof roam==='object'&&roam.key){const cle=roam.key;roam.key=function(k,...q){if(B.on&&!sheet&&!speech){if(['act','take','hit'].includes(k)){B.tirer();return}if(k==='leave'||k==='menu'&&false){B.finir();return}}return cle.call(this,k,...q)}}
 {const q=quarter;quarter='coeur';works.push(batir);quarter=q}
 let avant=0;listeners.push(name=>{if(name!=='draw')return;const n=horloge12(),d=clamp(n-avant,0,.05);avant=n;if(roam.active||B.on)B.avancer(paused?0:d)})
}
//@@ patinage.js
'use strict'
const patinage12={on:false,x:0,z:0,vx:0,vz:0,phase:0,sorte:'',u:0,tenu:0,faites:0,tour:0,public:[],figures:{pirouette:['Pirouette',1],saut:['Saut tourné',2],double:['Double saut',4],arabesque:['Arabesque',8],boucle:['Le grand tour',16]}}
{
 const P=patinage12,O={x:square.x,z:square.z},R0=4.45,R1=8.0,ouvert=()=>typeof fete12==='object'&&fete12.on&&fete12.posee&&!P.on
 P.lire=()=>{const n=keep.get('patins',0);P.vues=Number.isInteger(n)?n&31:0};P.lire()
 {const q=quarter;quarter='coeur';works.push(()=>{doors.push({id:'patins',name:'Chausser les patins',get x(){return ouvert()?-2.5:-999},z:58.05,facing:PI,reach:1.5,open:()=>P.commencer()})});quarter=q}
 const marche9=gait,anime9=animate
 gait=function(p,d,X,Z,height,flop){
  if(!p.patine){marche9(p,d,X,Z,height,flop);return}
  const s=P.sorte,u=P.u,v=min(1,hypot(P.vx,P.vz)/4),cy=sin(P.phase);p.pelvis=mix(p.pelvis,0,.2)
  for(const l of p.legs){const {leg,thigh,shin,knee,foot,f}=l,pousse=max(0,cy*f)*v;leg.rotation.y=0;leg.position.set(f*.18,0,0);let ax=f*(.02+.20*pousse),ay=.151+.09*pousse*pousse,az=.02+.30*pousse,rx=.35*pousse
   if(s==='arabesque'&&f<0){ax=f*.02;ay=.151+.52*u;az=.02+.62*u;rx=1.15*u}
   else if(s==='pirouette'&&f<0){ax=f*(-.10)*u;ay=.151+.22*u;az=-.10*u;rx=-.2*u}
   else if((s==='saut'||s==='double')){ax=f*mix(.03,-.055,u);ay=.151+.05*u;az=.03*u;rx=.45*u}
   const hip=V(p.body.position.x*.66,height+.025,p.body.position.z*.72),ank=V(ax,ay,az),axis=ank.clone().sub(hip),bend=V(0,.25,-1).projectOnPlane(axis.clone().normalize()).normalize(),mid=hip.clone().lerp(ank,.5).addScaledVector(bend,Math.sqrt(max(.002,.34**2-axis.lengthSq()/4)))
   knee.position.copy(mid);l.b.knee.position.copy(mid);foot.position.copy(ank);foot.rotation.set(rx,-.12*f*(1+pousse*3),0)
   jamber13(p,l,hip,mid,ank,bend)
   l.px=null;l.swing=null}
 }
 animate=function(p,d){anime9(p,d);if(!p.patine)return;const s=P.sorte,u=P.u,v=min(1,hypot(P.vx,P.vz)/4);p.rig.position.y+=(P.haut||0)-.030*v*(s?0:1);p.body.rotation.x+=s==='arabesque'?.62*u:s?0:.16*v;p.body.rotation.z+=(P.penche||0)}
 const hD=V(),hG=V();function bras12(A9,B9){const s=P.sorte,u=P.u,v=min(1,hypot(P.vx,P.vz)/4),b=sin(P.phase)*.16*v,e=s&&s!=='arabesque'?u:0,h=s==='arabesque'?mix(.62,.84,u):.62
  hG.set(mix(-.86,-.13,e),mix(h,.23,e),mix(-.10-b,-.40,e));hD.set(mix(.86,.13,e),mix(h,.36,e),mix(-.10+b,-.42,e));A9.lerp(hG,.92);B9.lerp(hD,.92)}
 metiers.bravo12=(Q,n,T9)=>{const k=abs(sin(T9*9+(n.graine||0)));mainD(Q,.03+.16*k,1.02,-.30);mainG(Q,-.03-.16*k,1.02,-.30);coudes(Q,.9,-.2,.2);Q.bouche=.45+.3*k;Q.sourcil=.7;Q.py=.014*k;Q.trx=.06}
 {const v0=vieDuJour;vieDuJour=function(n,d){const j=n.public12;if(!j)return v0(n,d)
  if(j.reste>0){j.reste-=d;n.vx=n.vz=0;n.reel=0;if(n.action!=='bravo12'){n.action='bravo12';n.T0=n.T}tourneVers(n,atan2(n.x-here.x,n.z-here.z),d,6);if(j.reste<=0)n.action='marche';return true}
  if(hypot(n.x-j.x,n.z-j.z)>.35&&!(n.bute>.8)){marche(n,j.x,j.z,2.1,d,.3);return true}
  n.vx=n.vz=0;n.reel=0;n.bute=0;tourneVers(n,atan2(n.x-here.x,n.z-here.z),d,4);return true}}
 const reunir=()=>{const L=folk.filter(n=>!n.absent&&n.x>-60&&!n.assis&&!n.keeps&&!n.jeu12&&!n.dedans&&!n.vie?.forge&&!(n.haut>.1)&&n.close<24).sort((p,q)=>p.close-q.close).slice(0,6);P.public=L;L.forEach((n,i)=>{const h=atan2(n.x-O.x,n.z-O.z)+(rand()-.5)*.3;if(n.cause)finit(n.cause);n.public12={x:O.x+sin(h)*(R1+1.15+.3*(i%2)),z:O.z+cos(h)*(R1+1.15+.3*(i%2)),reste:0};n.bute=0})}
 const applaudir=k=>{for(const n of P.public)if(n.public12)n.public12.reste=1.6+rand()*.9+k*.4;for(let i=0;i<10+8*k;i++)later?.(()=>foley(1500+900*rand(),900,.03,.035+.02*k),i*70+rand()*50);if(k>1)cheer(.45)}
 P.commencer=()=>{
  if(P.on||pastime||roomNow||!roam.active)return;if(a.ride)dismount(a,true);hush();closeSheet();goal=null;P.on=true;Object.assign(P,{x:here.x,z:here.z,vx:0,vz:0,phase:0,sorte:'',u:0,tenu:0,faites:0,tour:0,entre:0,de:[here.x,here.z],angle:atan2(here.x-O.x,here.z-O.z),haut:0,penche:0,fil:0,clic:false,muet:false,dite:false,serie:new Set()});a.patine=1;a.pose=bras12
  pastime={kind:'patin',label:'Pirouette',time:0,shot:{yaw,zoom:6.2,pitch:.20,k:3,x:0,y:.1,z:0},step:pas,key(k){if(k==='leave')P.finir();else if(k==='act')P.clic=true},end:()=>P.finir()};reunir();say('Touche : une figure. Garde le doigt : une jambe.',4);foley(1900,600,.16,.10);hudKey=''
 }
 P.finir=()=>{if(!P.on)return;P.on=false;a.patine=0;if(a.pose===bras12)a.pose=null;pastime=null;hudKey='';a.v=0;for(const l of a.legs){l.px=null;l.swing=null}
  const h=atan2(here.x-O.x,here.z-O.z),x=O.x+sin(h)*(R1+.75),z=O.z+cos(h)*(R1+.75),w=toWorld(x,z);a.x=w.x;a.z=w.z;here={x,z};a.floor=ground(x,z);for(const n of P.public)delete n.public12;P.public=[];if(roam.active&&P.serie.size){a.cheerful=1.6;say(P.serie.size>1?'Belle glisse : '+P.serie.size+' figures':'Belle glisse',2.6)}}
 P.figure=k=>{if(P.sorte&&P.sorte!=='arabesque')return;const V9=hypot(P.vx,P.vz);k??=V9<2.1?'pirouette':V9>4.3?'double':'saut';P.sorte=k;P.fil=0;P.u=0;P.h0=a.h;if(k==='pirouette')foley(1400,900,.5,.07);else foley(900,1700,.12,.14);tone(k==='pirouette'?660:523,880,.22,'triangle',.05)}
 const reussie=k=>{const [nom,bit]=P.figures[k];P.serie.add(k);const neuve=!(P.vues&bit);P.vues|=bit;if(neuve)keep.set('patins',P.vues);P.faites++;const tout=P.vues===31&&neuve;say(nom+(tout?' ! Tu connais toutes les figures':neuve?' ! Première fois':' !'),2.2);applaudir(tout?2:P.serie.size>2?1:0)}
 function pas(d){
  const p=pastime;p.time+=d;const c=controls(),dir=c.dir-gateAngle
  if(P.clic&&!held){P.clic=false;if(!P.muet&&P.entre===1)P.figure();P.muet=false}
  if(P.entre<1){P.entre=min(1,P.entre+d/.75);const k=ease(P.entre),r=mix(hypot(P.de[0]-O.x,P.de[1]-O.z),6.6,k);P.x=O.x+sin(P.angle)*r;P.z=O.z+cos(P.angle)*r;if(P.entre===1){P.vx=-sin(P.angle)*.2+cos(P.angle)*1.4;P.vz=-cos(P.angle)*.2-sin(P.angle)*1.4}}
  else{
   const vol=P.sorte==='saut'||P.sorte==='double',f=vol?0:c.strength*5.4*(P.sorte==='pirouette'?.15:P.sorte==='arabesque'?.45:1);P.vx+=-sin(dir)*f*d;P.vz+=-cos(dir)*f*d;const g=Math.exp(-d*(P.sorte==='pirouette'?1.6:P.sorte==='arabesque'?.16:.42));P.vx*=g;P.vz*=g;const v=hypot(P.vx,P.vz);if(v>5.6){P.vx*=5.6/v;P.vz*=5.6/v}
   P.x+=P.vx*d;P.z+=P.vz*d;const dx=P.x-O.x,dz=P.z-O.z,r=hypot(dx,dz)||1,n=[dx/r,dz/r],s=P.vx*n[0]+P.vz*n[1]
   for(const [lim,sens] of [[R1,1],[R0,-1]]){const e=(r-lim)*sens;if(e>-.55&&s*sens>0){const k=min(1,(e+.55)/.55)*min(1,d*14);P.vx-=n[0]*s*k*1.05;P.vz-=n[1]*s*k*1.05}if(e>0){P.x=O.x+n[0]*lim;P.z=O.z+n[1]*lim}}
   const q9=settle({x:P.x,z:P.z},.40),mx=q9.x-P.x,mz=q9.z-P.z,ml=hypot(mx,mz);if(ml>.001&&ml<1.5){P.x=q9.x;P.z=q9.z;const u=mx/ml,w9=mz/ml,s9=P.vx*u+P.vz*w9;if(s9<0){P.vx-=u*s9*1.05;P.vz-=w9*s9*1.05}}
   const a9=atan2(P.x-O.x,P.z-O.z),q=angleDiff(a9,P.angle);P.angle=a9;P.tour=v>1.2?P.tour+q:0;if(abs(P.tour)>tau){P.tour=0;if(!P.sorte)reussie('boucle')}
  }
  const v=hypot(P.vx,P.vz),w=toWorld(P.x,P.z);a.x=w.x;a.z=w.z;here={x:P.x,z:P.z};a.floor=ground(P.x,P.z);a.v=0;const cap9=atan2(-P.vx,-P.vz)+gateAngle,vire=angleDiff(cap9,a.h);P.haut=0
  if(!P.sorte||P.sorte==='arabesque'){if(v>.35)a.h+=vire*min(1,d*6);P.phase+=d*(2.2+v*1.15)*(c.strength>.1&&!P.sorte?1:.25);P.penche=mix(P.penche,clamp(-vire*.5,-.24,.24)*min(1,v/2.5),min(1,d*6));if(abs(vire)>.28&&v>2.6&&rand()<d*16)fumees.poussiere?.(a.x,a.floor+.03,a.z,{n:1,v:.7,taille:.16,force:.4,vie:.4,haut:.35,rayon:.10,teinte:[.86,.93,1.]});if(v>1.4&&(P.son=(P.son||0)-d)<0){P.son=.34-.02*v;foley(2600+500*rand(),1500,.20,.012+.006*v)}}
  P.tenu=held&&P.entre===1&&(!P.sorte||P.sorte==='arabesque')?P.tenu+d:0
  if(P.tenu>.30&&v>.9&&!P.sorte){P.sorte='arabesque';P.u=0;P.fil=0}
  if(P.sorte==='arabesque'){P.muet=held;const tient=held&&v>.7;P.u=clamp(P.u+(tient?d*3.2:-d*3.6));P.fil+=tient?d:0;if(tient&&P.fil>1.25&&!P.dite){P.dite=true;reussie('arabesque')}if(!tient&&P.u<=0){P.sorte='';P.dite=false}}
  else if(P.sorte){P.fil+=d;const k=P.sorte,T9=k==='pirouette'?1.65:k==='double'?.86:.66,x=min(1,P.fil/T9),tours=k==='pirouette'?3:k==='double'?2:1;P.u=ease(min(1,x*5))*ease(min(1,(1-x)*4.5));a.h=P.h0+tours*tau*(x*x*(3-2*x))+(k==='pirouette'?0:angleDiff(cap9,P.h0)*x);if(k!=='pirouette')P.haut=(k==='double'?.92:.62)*4*x*(1-x);if(x===1){a.h=P.h0+(k==='pirouette'?0:angleDiff(cap9,P.h0));P.sorte='';P.haut=0;if(k!=='pirouette'){foley(1300,420,.14,.18);fumees.poussiere?.(a.x,a.floor+.03,a.z,{n:4,v:1.1,taille:.22,force:.45,vie:.5,haut:.4,rayon:.14,teinte:[.86,.93,1.]})}reussie(k)}}
  const nom=v<2.1?'Pirouette':v>4.3?'Double saut':'Saut';if(p.label!==nom){p.label=nom;hudKey=''}
  if(v>1.1&&!fingers.size&&(!P.sorte||P.sorte==='arabesque')){const off=angleDiff(a.h,yaw);yaw+=sin(clamp(off,-PI/2,PI/2))*(abs(off)>2.6?0:1)*d*1.25}
  p.shot.yaw=yaw;p.shot.zoom=mix(p.shot.zoom,6.0+v*.22,.05)
 }
 listeners.push(name=>{if((name==='round'||name==='room'||name==='town')&&P.on)P.finir();if(name==='partie')P.lire()})
}
//@@ cadeaux.js
'use strict'
const cadeaux12={porte:{echarpe:false,bonnet:false}}
{
 const K=cadeaux12,rouge=0xc22a2f,ivoire=0xf6ead0
 wares.cape.items.hiver={name:'Cape d\u2019hiver',gift:'Derrière la douzième porte du calendrier',main:0x1f4a86,second:0xf2f6ff,hem:0xffffff,motif:'semis'}
 wares.cimier.items.etoile={name:'Étoile de l\u2019hiver',gift:'Derrière la dernière porte du calendrier',kind:'etoile',main:0xffc84a,second:0xf4f8ff,glow:.35}
 {const forge0=forgeCrest;forgeCrest=k=>{if(k!=='etoile')return forge0(k);const M=new Smith().on('cimier'),{plumeA:A,plumeB:B,brass:G,gold:O}=hue
  M.at(0,.46,0,0,()=>{const n=16,P=[...Array(n)].map((_,i)=>{const a9=i*tau/n,r=i%2?.085:i%4?.205:i%8?.30:.37;return [sin(a9)*r,cos(a9)*r]});for(const f of [-1,1])for(let i=0;i<n;i++){const p=P[i],q=P[(i+1)%n];M.patch((u,v)=>{const x=mix(p[0],q[0],u)*v,y=mix(p[1],q[1],u)*v;return [x,y,f*.070*(1-v),i%2?1:.80]},1,1,f*(i%2?1:-1)>0?A:O,{out:[0,0,-f]})}M.ball(0,0,0,.055,.055,.085,B,0,seg(12))})
  M.lathe(0,-.03,0,[[.10,0],[.115,.04],[.055,.09],[.034,.14],[.045,.17],[.030,.20]],G,0,seg(14));for(let i=0;i<9;i++){const a9=i*tau/9;M.ball(.075*sin(a9),.035+.012*(i%2),.075*cos(a9),.040,.032,.040,B,0,seg(7))}return M}}
 K.donner=(k,vrai=true)=>{K.porte[k]=vrai;K.habiller()}
 const echarpe=()=>{const M=new Mason(),n=22,tour=(r,y,q,c,k)=>M.strand([...Array(n+1)].map((_,i)=>{const h=tau*i/n;return [sin(h)*r*1.12,y+.014*sin(h*3+k)-.030*cos(h),-cos(h)*r]}),u=>q*(1+.07*sin(u*tau*7+k)),c,9,7,{flat:1.2});tour(.262,.535,.070,rouge,0);tour(.250,.605,.056,0xd8453f,2)
  const pan=(L,l,ry)=>{M.strand(L,u=>l*(.86+.18*u),rouge,9,7,{flat:.26});const a9=L.at(-1),b9=L.at(-2),dy=a9[1]-b9[1],dz=a9[2]-b9[2],dx=a9[0]-b9[0];for(const k of [-.55,-.15]){const X=a9[0]+dx*k,Y=a9[1]+dy*k,Z=a9[2]+dz*k;M.box(X,Y,Z,l*2.06,.030,l*.62,ivoire,9,{ry})}for(let i=0;i<6;i++)M.box(a9[0]+(i-2.5)*l*.34*cos(ry),a9[1]-.030,a9[2]-(i-2.5)*l*.34*sin(ry),.014,.066,.014,ivoire,9)}
  pan([[-.115,.545,-.300],[-.135,.44,-.365],[-.150,.32,-.392],[-.160,.19,-.392]],.080,0)
  return M.geometry()}
 const bonnet=F=>{if(F.bonnet12)return F.bonnet12;const g=F.g,P=g.attributes.position.array,I=g.attributes.skinIndex,W=g.attributes.skinWeight,e=I?.itemSize||4,n9=W?.normalized?255:1,k=F.id.tete,o=F.os[k].rest,L=[];let y=-9,z=0,r=0
  for(let i=0;i<P.length/3;i++){let v=0;for(let j=0;j<e;j++)if(I.array[i*e+j]===k)v+=W.array[i*e+j]/n9;if(v<.6)continue;const q=[P[i*3],P[i*3+1],P[i*3+2]];L.push(q);if(abs(q[0])<.03&&q[1]>y){y=q[1];z=q[2]}}
  for(const q of L)if(q[1]<y-.030&&q[1]>y-.075&&abs(q[2]-z)<.08)r=max(r,abs(q[0]));r=clamp(r||.08,.055,.13);if(y<-8)return F.bonnet12=null
  const M=new Mason(),n=12;M.at(0,y-o.y-.038,z-o.z+.008,0,()=>{M.lathe(0,0,0,[[r*1.02,.012],[r*1.06,.05],[r*.92,.098],[r*.50,.138],[0,.150]],rouge,9,n);M.lathe(0,0,0,[[r*1.03,-.014],[r*1.15,.004],[r*1.15,.032],[r*1.03,.046]],ivoire,9,n);M.ball(.004,.170,0,.034,.032,.034,ivoire,9,7,{bump:.2})},{rz:-.12,rx:.10});return F.bonnet12=M.geometry()}
 K.habiller=()=>{
  if(R.software||typeof a!=='object'||!a?.body)return
  if(K.porte.echarpe&&!K.echarpe){const m=K.echarpe=new T.Mesh(echarpe(),archerie12.matiere());m.castShadow=false;m.name='echarpe12';a.body.add(m)}
  if(K.echarpe)K.echarpe.visible=!!K.porte.echarpe
  const B=typeof pals==='object'?pals.get(a)?.bete:null;if(K.bete!==B){K.bonnet?.removeFromParent();K.bonnet=null;K.bete=B}
  if(K.porte.bonnet&&B?.b?.tete&&!K.bonnet){const g=bonnet(B.F);if(g){const m=K.bonnet=new T.Mesh(g,archerie12.matiere());m.castShadow=false;m.name='bonnet12';B.b.tete.add(m)}}
  if(K.bonnet)K.bonnet.visible=!!K.porte.bonnet
 }
 let vu9=0;listeners.push(name=>{if(name==='draw'&&(K.porte.echarpe||K.porte.bonnet)&&(t-vu9>.5||t<vu9)){vu9=t;K.habiller()}})
}
//@@ calendrier.js
'use strict'
const calendrier12={clefs:0,ouvertes:0,lieu:{phi:.5,u:0,y:3.34,z:-.80},mots:[
 'La première fournée de l\u2019hiver est pour toi. Souffle dessus : elle sort du four. Perrine',
 'On m\u2019a dit que tu te battais dans la neige. Mets une écharpe, et passe te réchauffer au fournil. Perrine',
 'Ce matin, il y avait des pas de renard jusqu\u2019à ma porte. Je lui ai laissé une miche. Ne le dis à personne. Perrine',
 'La ville est plus gaie depuis que tu y marches. Voilà, c\u2019est dit. Joyeux hiver, chevalier. Perrine'],
 portes:[['mot','Un mot de Perrine',0],['pieces','20 pièces',20],['objet','Une couronne de houx','couronne12'],['echarpe','Une écharpe de laine'],['pieces','25 pièces',25],['objet','Une guirlande de lampions','guirlande12'],
  ['mot','Un mot de Perrine',1],['bonnet','Un bonnet pour ton compagnon'],['objet','Une grande chaussette','bas12'],['pieces','30 pièces',30],['objet','Des pains d\u2019épices','epices12'],['cape','La cape d\u2019hiver','hiver'],
  ['mot','Un mot de Perrine',2],['objet','Une étoile de paille','paille12'],['pieces','35 pièces',35],['objet','Quatre bougies','bougies12'],['objet','Un traîneau de bois','traineau12'],['pieces','40 pièces',40],
  ['objet','Une boule à neige','boule12'],['mot','Un mot de Perrine',3],['objet','Un bonhomme qui ne fond pas','neige12'],['pieces','60 pièces',60],['objet','Un sapin de fête','sapin12'],['cimier','L\u2019étoile de l\u2019hiver','etoile']]}
{
 const C=calendrier12,N=C.portes.length,entier=(n,m)=>Number.isInteger(n)?clamp(n,0,m):0
 C.lire=()=>{const s=keep.get('calendrier',null)||{},g=typeof cadeaux12==='object'?cadeaux12.porte:{};C.ouvertes=entier(s.o,N);C.clefs=entier(s.c,N-C.ouvertes);g.echarpe=!!s.e&&C.ouvertes>3;g.bonnet=!!s.b&&C.ouvertes>7;if(typeof cadeaux12==='object')cadeaux12.habiller()
  if(C.ouvertes>11&&!purse.owned.cape.includes('hiver'))purse.owned.cape.push('hiver');if(C.ouvertes>23&&!purse.owned.cimier.includes('etoile'))purse.owned.cimier.push('etoile');C.peindre3D?.()}
 C.tenir=()=>{const g=typeof cadeaux12==='object'?cadeaux12.porte:{};keep.set('calendrier',{c:C.clefs,o:C.ouvertes,e:g.echarpe?1:0,b:g.bonnet?1:0})}
 C.reste=()=>N-C.ouvertes;C.prete=()=>C.clefs>0&&C.reste()>0
 C.gagner=pourquoi=>{if(partie.courante==='visite'||!saisons12.enFete()||C.clefs>=C.reste())return false;C.clefs++;C.tenir();later?.(()=>{if(C.prete())say('Une clé du calendrier de l\u2019hiver est à toi',3.2)},2600);signal('calendrier',{clef:true,pourquoi});C.rafraichir?.();return true}
 listeners.push((name,e)=>{
  if(name==='end'&&e?.win&&!e.draw&&!e.essai)C.gagner('duel')
  if(name==='service')C.gagner('service')
  if(name==='partie'||name==='ready')C.lire()
 })
 C.ouvrir=()=>{
  if(!C.prete()||partie.courante==='visite')return null;const i=C.ouvertes,[g,nom,v]=C.portes[i];C.ouvertes++;C.clefs--
  if(g==='pieces'){purse.coins+=v;savePurse()}
  else if(g==='objet'){nid.stock[v]=(nid.stock[v]||0)+1;nidSave()}
  else if(g==='cape'||g==='cimier'){if(!purse.owned[g].includes(v))purse.owned[g].push(v);savePurse()}
  C.tenir();foley(1500,520,.10,.16);foley(420,200,.16,.10);for(const [k,f] of [523,659,784,1046].entries())later?.(()=>tone(f,f*1.004,.32,'triangle',.05),90+k*85);if(typeof hudKey!=='undefined')hudKey='';C.peindre3D?.(i);signal('calendrier',{porte:i+1});return i
 }
 C.suite=i=>{const [g,nom,v]=C.portes[i];return g==='pieces'?'Dans ta bourse.':g==='objet'?'Dans ta maison, prêt à poser.':g==='cape'?'Dans ta garde-robe, au Fil d\u2019Or et au miroir.':g==='cimier'?'À poser sur ton heaume, chez la heaumière et au miroir.':g==='echarpe'||g==='bonnet'?(p=>g==='echarpe'?p?'Autour de ton cou.':'Bien chaude. Touche « Porter » pour la nouer.':p?'Sur la tête de ton compagnon.':'À la taille de ton compagnon. Touche « Porter » pour le lui mettre.')(typeof cadeaux12==='object'&&cadeaux12.porte[g]):C.mots[v]}
 const S=(d,o='')=>`<path d="${d}" ${o}/>`,rond=(x,y,r,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" ${o}/>`,R9='fill="#c5282d"',V9='fill="#2f6b41"',O9='fill="#f0b43c"',B9='fill="#fbf4e4"',M9='fill="#8a5632"'
 C.dessins={
  mot:S('M7 12h34v25H7z',B9)+S('M7 12l17 14 17-14','fill="none" stroke="#b99a62" stroke-width="2"')+rond(24,29,5.5,R9)+S('M24 26.4l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z',B9),
  pieces:[[17,31,O9],[31,31,'fill="#e0982a"'],[24,20,'fill="#ffd267"']].map(([x,y,f])=>rond(x,y,10,f)+rond(x,y,7,'fill="none" stroke="#a86a16" stroke-width="1.5"')+S(`M${x-3} ${y+3}v-5l3 2 3-2v5z`,'fill="#a86a16"')).join(''),
  couronne12:rond(24,22,13,'fill="none" stroke="#2f6b41" stroke-width="8"')+rond(24,22,13,'fill="none" stroke="#4f9a5a" stroke-width="3" stroke-dasharray="3 4"')+[[13,15],[35,15],[12,27],[36,27],[24,9]].map(([x,y])=>rond(x,y,2.4,R9)).join('')+S('M24 35l-9-5v10zM24 35l9-5v10zM22 36l-4 9h4l3-8zM26 36l4 9h-4l-3-8z',R9),
  echarpe:S('M10 13c8 6 20 6 28 0l2 8c-9 7-23 7-32 0z',R9)+S('M27 22l9-3 3 22-9 2z','fill="#a81f26"')+S('M29 33l8.6-1.6.5 3-8.6 1.6z',B9)+S('M30 43v4M33 42.5v4M36 42v4','stroke="#fbf4e4" stroke-width="1.6"'),
  guirlande12:S('M3 9q21 16 42 0','fill="none" stroke="#6b4a30" stroke-width="1.8"')+[[10,16,'#e8483f'],[24,20,'#f6b944'],[38,16,'#2f9a6a']].map(([x,y,c])=>S(`M${x-2} ${y-3}h4v2h-4z`,M9)+`<ellipse cx="${x}" cy="${y+7}" rx="6.5" ry="8" fill="${c}"/>`+`<ellipse cx="${x}" cy="${y+7}" rx="2.6" ry="8" fill="#ffffff55"/>`+S(`M${x} ${y+15}v5`,'stroke="#f0b43c" stroke-width="2"')).join(''),
  bonnet:S('M10 33c0-22 28-22 28 0z','fill="#2f6fb4"')+S('M7 31h34v8H7z',B9)+rond(24,11,5,B9)+S('M13 33v4M19 33v4M25 33v4M31 33v4M36 33v4','stroke="#d9cbb0" stroke-width="1.5"'),
  bas12:S('M17 6h15v20c0 4 3 5 6 7 5 3 3 10-3 10H23c-6 0-8-4-7-9z',R9)+S('M15 5h19v8H15z',B9)+S('M17 18h15M17 22h15','stroke="#2f6b41" stroke-width="2.4"')+S('M34 43c5 0 7-7 4-9l-4 3z',B9),
  epices12:S('M24 4a7 7 0 0 1 5 12c2 1 8 2 11 2a4 4 0 0 1 0 8c-3 0-6-.5-8-1 0 5 3 10 6 14a4 4 0 0 1-7 4c-3-4-5-7-7-7s-4 3-7 7a4 4 0 0 1-7-4c3-4 6-9 6-14-2 .5-5 1-8 1a4 4 0 0 1 0-8c3 0 9-1 11-2A7 7 0 0 1 24 4z','fill="#b06a33"')+rond(21,10,1.2,B9)+rond(27,10,1.2,B9)+S('M20.5 13q3.5 2.6 7 0','fill="none" stroke="#fbf4e4" stroke-width="1.3"')+[21,26,31].map(y=>rond(24,y,1.5,R9)).join('')+S('M11 22h4M33 22h4M15 40l3 2M33 40l-3 2','stroke="#fbf4e4" stroke-width="1.5"'),
  hiver:S('M16 6h16l9 34c-11 5-23 5-34 0z','fill="#1f4a86"')+S('M16 6h16l1 5H15z',B9)+S('M7 40c11 5 23 5 34 0l1 4c-12 5-24 5-36 0z',B9)+[[17,20],[27,17],[22,28],[32,27],[14,33],[27,36]].map(([x,y])=>S(`M${x} ${y-3}l1 2 2 1-2 1-1 2-1-2-2-1 2-1z`,B9)).join(''),
  paille12:[0,45,90,135].map(r=>`<g transform="rotate(${r} 24 24)">`+S('M22 4h1.3v40H22zM24.7 4H26v40h-1.3z','fill="#e3b94e"')+'</g>').join('')+rond(24,24,4,R9),
  bougies12:S('M6 36q18 12 36 0v6q-18 8-36 0z',V9)+[[12,18],[20,15],[28,15],[36,18]].map(([x,y],i)=>S(`M${x-2.5} ${y}h5v20h-5z`,i%2?B9:R9)+S(`M${x} ${y-9}q4 5 0 8q-4-3 0-8z`,'fill="#ffb43a"')).join(''),
  traineau12:S('M8 24h30v5H8zM8 31h30v4H8z',M9)+S('M4 12q-3 28 6 28h28q6 0 6-5','fill="none" stroke="#c5282d" stroke-width="3.2"')+S('M14 26v14M32 26v14','stroke="#8a5632" stroke-width="3"')+S('M18 12h12v12H18z',V9)+S('M23 12h2v12h-2zM18 17h12v2H18z',O9),
  boule12:rond(24,21,16,'fill="#cfe6f5"')+S('M9.5 27q14.5-6 29 0a16 16 0 0 1-29 0z',B9)+S('M19 26v-7l5-5 5 5v7z','fill="#e0a86a"')+S('M17 20l7-8 7 8z',R9)+[[15,14],[33,13],[30,8],[18,8],[13,20],[35,20]].map(([x,y])=>rond(x,y,1.3,'fill="#fff"')).join('')+S('M12 37h24l3 7H9z',M9)+S('M13 12q4-6 9-7','fill="none" stroke="#fff" stroke-width="2"'),
  neige12:rond(24,34,11,B9)+rond(24,18,8,B9)+S('M15 13c0-12 18-12 18 0z',R9)+S('M14 11h20v4H14z','fill="#efe0c2"')+rond(24,4,2.6,'fill="#efe0c2"')+rond(21,18,1.1,'fill="#33261d"')+rond(27,18,1.1,'fill="#33261d"')+S('M24 20l6 2-6 1z','fill="#f0842c"')+S('M16 24h16v4H16z',R9)+S('M12 32L4 26M36 32l8-6','stroke="#6b4a30" stroke-width="1.8"'),
  sapin12:S('M24 5l10 13h-5l8 10h-6l8 11H9l8-11h-6l8-10h-5z',V9)+S('M21 39h6v6h-6z',M9)+[[20,17,'#f0b43c'],[27,22,'#c5282d'],[19,28,'#c5282d'],[29,33,'#f0b43c'],[17,36,'#3f7fc4']].map(([x,y,c])=>rond(x,y,2.2,`fill="${c}"`)).join('')+S('M24 1l1.5 3 3.3.4-2.4 2.2.6 3.3-3-1.6-3 1.6.6-3.3-2.4-2.2 3.3-.4z',O9),
  etoile:S('M24 3l4 14 14-6-8 13 12 8-15 1 1 13-8-10-8 10 1-13-15-1 12-8-8-13 14 6z',O9)+S('M24 3l4 14 14-6-8 13 12 8-15 1 1 13-8-10z','fill="#ffd97a"')+rond(24,24,4,B9)}
 C.dessin=i=>{const [g,,v]=C.portes[i];return `<svg viewBox="0 0 48 48" aria-hidden="true">${C.dessins[typeof v==='string'?v:g]||''}</svg>`}
 C.page=()=>{
  if(typeof document.createElement!=='function')return null;const boite=make('div','calendrier12'),mur=make('div','mur12'),dit=make('p','dit12'),pied=make('div','pied12');let vue=min(C.ouvertes,N-1),vient=-1;dit.setAttribute?.('role','status')
  const peindre=()=>{
   const n=C.clefs;mur.replaceChildren(...C.portes.map(([g,nom],i)=>{const o=i<C.ouvertes,ici=i===C.ouvertes&&n>0,b=make('button','porte12 ton12-'+(i+Math.floor(i/8))%4+(o?' ouverte12':'')+(ici?' prete12':'')+(i===vue?' vue12':'')+(i===vient?' vient12':''));b.type='button';b.setAttribute('aria-label',`Porte ${i+1}, ${nom}. ${o?'Ouverte':ici?'Prête à s\u2019ouvrir':'Fermée'}`);b.innerHTML=`<span class="niche12">${C.dessin(i)}</span><span class="vantail12"><b>${i+1}</b><i>${C.dessin(i)}</i></span>`
    b.onclick=()=>{vue=i;vient=-1;if(ici){vient=C.ouvrir();if(typeof vient!=='number')vient=-1}else foley(700,420,.05,.06);peindre()};return b}))
   const [g,nom]=C.portes[vue],o=vue<C.ouvertes,avant=vue-C.ouvertes;dit.replaceChildren(make('strong','',`${vue+1} · ${nom}`),make('span','',o?C.suite(vue):avant===0&&n>0?'Cette porte est prête : touche-la.':avant<n?'Ta clé l\u2019ouvrira juste après.':`Encore ${avant-n+1} ${avant-n?'victoires ou services':'victoire ou service'} pendant la fête.`))
   pied.replaceChildren(make('span','clefs12',C.reste()?`${n} clé${n>1?'s':''} · ${C.ouvertes} porte${C.ouvertes>1?'s':''} sur ${N}`:'Les vingt-quatre portes sont ouvertes'))
   if(o&&(g==='echarpe'||g==='bonnet')&&typeof cadeaux12==='object'){const p=cadeaux12.porte,b=make('button','porter12',p[g]?'Ranger':'Porter');b.type='button';b.onclick=()=>{cadeaux12.donner(g,!p[g]);C.tenir();foley(800,500,.06,.08);peindre()};pied.append(b)}
   else if(o&&g==='mot'&&typeof courrier12==='object'&&roam.active&&!$('#menu').open&&courrier12.etat.l['hiver'+(C.portes[vue][2]+1)]){const b=make('button','porter12','Lire la lettre');b.type='button';b.onclick=()=>courrier12.ouvrir('hiver'+(C.portes[vue][2]+1),{relire:true,retour:()=>C.regarder()});pied.append(b)}
   else if(C.prete()){const b=make('button','porter12 or12',`Ouvrir la porte ${C.ouvertes+1}`);b.type='button';b.onclick=()=>{vue=C.ouvertes;vient=C.ouvrir()??-1;peindre()};pied.append(b)}
  }
  peindre();const regle=make('p','regle12',saisons12.enFete()?'Chaque duel gagné et chaque service rendu donnent une clé. Rien ne presse : tout reste là.':'Les clés se gagnent pendant la fête de l\u2019hiver. Tu peux la garder toute l\u2019année dans les Réglages.');boite.append(regle,dit,pied,mur);C.rafraichir=()=>{if(boite.isConnected)peindre()};return boite
 }

 const L12=4.24,H12=1.74,NX=8,NY=3,PX=L12/NX,PY=H12/NY,cx=i=>L12/2-PX*(i%NX+.5),cy=i=>H12-PY*(Math.floor(i/NX)+.5)
 const tracer=(g,texte,x,y,k)=>{g.save();g.translate(x,y);g.scale(k,k);const lire=(q,n)=>q.match(new RegExp('(?:^|\\s)'+n+'="([^"]*)"'))?.[1];for(const [,fin,nom,q] of texte.matchAll(/<(\/?)(path|circle|ellipse|g)([^>]*)>/g)){if(nom==='g'){if(fin)g.restore();else{g.save();const r=lire(q,'transform')?.match(/rotate\(([\d.]+) ([\d.]+) ([\d.]+)\)/);if(r){g.translate(+r[2],+r[3]);g.rotate(r[1]*PI/180);g.translate(-r[2],-r[3])}}continue}
   const f=lire(q,'fill')??'#000',t9=lire(q,'stroke');let c;if(nom==='path')c=new Path2D(lire(q,'d'));else{c=new Path2D();const X=+lire(q,'cx'),Y=+lire(q,'cy');nom==='circle'?c.arc(X,Y,+lire(q,'r'),0,tau):c.ellipse(X,Y,+lire(q,'rx'),+lire(q,'ry'),0,0,tau)}
   if(f!=='none'){g.fillStyle=f;g.fill(c)}if(t9){g.strokeStyle=t9;g.lineWidth=+(lire(q,'stroke-width')||1);const p=lire(q,'stroke-dasharray');g.setLineDash?.(p?p.split(' ').map(Number):[]);g.stroke(c)}}g.restore()}
 const peindre=()=>{const c=document.createElement('canvas'),w=128,h=140;c.width=w*NX*2;c.height=h*NY;const g=c.getContext('2d');if(!g||typeof Path2D!=='function')return null;const fonds=[['#2f6b4a','#1d4730'],['#b5342f','#771e1d'],['#2b5a93','#1b3a62'],['#c98f33','#8b5e20']]
  for(let i=0;i<N;i++){const x=i%NX*w,y=Math.floor(i/NX)*h,[a9,b9]=fonds[(i+Math.floor(i/NX))%4],G=g.createLinearGradient(x,y,x+w,y+h);G.addColorStop(0,a9);G.addColorStop(1,b9);g.fillStyle=G;g.fillRect(x,y,w,h);g.strokeStyle='#f0d9a0';g.lineWidth=4;g.strokeRect(x+7,y+7,w-14,h-14);g.fillStyle='#00000030';for(let k=1;k<4;k++)g.fillRect(x+k*w/4-1,y+9,2,h-18)
   const r=g.createRadialGradient(x+w/2,y+46,4,x+w/2,y+48,34);r.addColorStop(0,'#ffe6ac');r.addColorStop(1,'#c77a32');g.fillStyle=r;g.beginPath();g.arc(x+w/2,y+48,33,0,tau);g.fill();g.strokeStyle='#f6e3b4';g.lineWidth=5;g.stroke();tracer(g,C.dessin(i),x+w/2-24,y+24,1)
   g.fillStyle='#fdf3da';g.font='bold 42px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText(String(i+1),x+w/2,y+h-31)
   const X=x+w*NX,q=g.createRadialGradient(X+w/2,y+h*.42,8,X+w/2,y+h*.46,h*.62);q.addColorStop(0,'#ffe9b4');q.addColorStop(.6,'#e8a145');q.addColorStop(1,'#6e3614');g.fillStyle=q;g.fillRect(X,y,w,h);tracer(g,C.dessin(i),X+w/2-46,y+h/2-46,1.92)}
  const t9=new T.CanvasTexture(c);t9.colorSpace=T.SRGBColorSpace;t9.anisotropy=min(8,R.capabilities.getMaxAnisotropy?.()||1);return t9}
 let cartes=null;const vole=new Float32Array(N)
 C.peindre3D=()=>{
  if(!cartes)return;const P=cartes.geometry.attributes.position,Q=cartes.geometry.attributes.normal;for(let i=0;i<N;i++){const X=cx(i),Y=cy(i),w=PX*.43,h=PY*.43,a9=vole[i]*1.92,c=cos(a9),s=sin(a9),k=i*4
   for(let j=0;j<4;j++){const u=j===0||j===3?0:1,v=j<2?-1:1;P.setXYZ(k+j,X+w-u*2*w*c,Y+v*h,-.052-u*2*w*s);Q.setXYZ(k+j,s,0,-c);const n=(N+i)*4+j;P.setXYZ(n,X+w-u*2*w,Y+v*h,-.018);Q.setXYZ(n,0,0,-1)}}
  P.needsUpdate=Q.needsUpdate=true}
 const bois12=M=>{const c=0x6d4226,d=0x7b4c2c,mur=.56,X=L12/2+.09,H9=H12+.10,F9=.60
  M.box(0,H12/2,mur/2-.01,L12+.12,H12+.12,mur,c,11,{skip:'b'});for(const s of [-1,1]){M.box(s*X,H12/2,-.035,.13,H12+.30,.13,d,3);M.lathe(s*X,H12+.15,-.035,[[.05,0],[.075,.04],[.045,.10],[0,.17]],brass,0,7)}for(const y of [-.09,H12+.07])M.box(0,y,-.035,L12+.18,.13,.13,d,3)
  M.at(0,0,mur,0,()=>{for(const x of [-1,-.34,.34,1])craft.corbeau(M,x*(L12/2-.08),-.14,mur+.02,.50,.13,d)})
  for(let i=1;i<NX;i++)M.box(L12/2-PX*i,H12/2,-.024,.035,H12,.05,d,3,{skip:'btu'});for(let j=1;j<NY;j++)M.box(0,PY*j,-.024,L12,.035,.05,d,3,{skip:'blr'})
  craft.face(M,[[-X,H9,-.02],[X,H9,-.02],[0,H9+F9-.03,-.02]],[0,0,-1],c,11);M.at(0,H9+.25,-.035,0,()=>{const P=[...Array(10)].map((_,i)=>{const a9=i*PI/5,r=i%2?.075:.18;return [sin(a9)*r,cos(a9)*r,0]});for(let i=0;i<10;i++)M.sheet([[0,0,-.05],P[i],P[(i+1)%10]],i%2?0xffd978:0xf0b440,0,{single:true,glow:.5})})
  const q9=atan2(F9,X+.22),l9=hypot(X+.22,F9);for(const s of [-1,1]){M.box(s*(X+.22)/2,H9+F9/2,mur/2-.18,l9+.03,.055,mur+.36,0x8a5a36,3,{rz:-s*q9});const pts=[];for(let i=0;i<=7;i++){const u=i/7;pts.push([s*mix(-.02,X+.25,u),H9+mix(F9,0,u)+.075+.010*sin(i*2.1+s),mur/2-.19])}M.strand(pts,u=>u>.99?.20:.47+.02*sin(u*9+s),0xe9eef6,0,8,{flat:.19})}
  for(let i=0;i<17;i++){const u=(i+.5)/17,x=mix(-L12/2,L12/2,u);M.ball(x,H12+.075-.10*sin(PI*((u*4)%1)),-.115,.14,.052,.055,i%2?0x2f6a3c:0x3a7446,6,5,{bump:.14,rz:(i%3-1)*.3})}for(let i=0;i<5;i++){const x=mix(-L12/2,L12/2,i/4);for(const f of [-1,1])M.ball(x+f*.055,H12+.085,-.165,.056,.036,.02,0xc22a2f,9,4,{rz:f*.5});M.ball(x,H12+.085,-.18,.024,.024,.018,0xd8383a,9,4)}
  for(const s of [-1,1]){M.box(s*X,H12+.02,-.20,.035,.035,.24,iron,0);craft.lampBody(M,s*X,H12-.24,-.31,.72);const p=M.point(s*X*.6,H12-.2,-.5);fete12.feux.push([p.x,p.y,p.z,.8]);const q=M.point(s*X,H12-.26,-.31);fete12.halos.push([q.x,q.y,q.z,.8,0xffc36a])}}
 C.bois=M=>{const {phi,u,y,z=0}=C.lieu,n=lamps.length;M.at((square.r+.9+z)*sin(phi)+u*cos(phi),y,square.z+(square.r+.9+z)*cos(phi)-u*sin(phi),phi,()=>bois12(M));lamps.length=n}
 C.batir=()=>{
  const {phi,u,y,z=0}=C.lieu;C.pret=true
  if(!R.software&&typeof document.createElement==='function'){const t9=peindre();if(t9){const g=new T.BufferGeometry(),U=new Float32Array(N*16),I=[];for(let i=0;i<N*2;i++){const f=i<N?0:1,k=i%N,x=(k%NX+f*NX)/(NX*2),y9=1-(Math.floor(k/NX)+1)/NY,e=.0012;U.set([x+e,y9+e*2,x+1/(NX*2)-e,y9+e*2,x+1/(NX*2)-e,y9+1/NY-e*2,x+e,y9+1/NY-e*2],i*8);const o=i*4;I.push(o,o+1,o+2,o,o+2,o+3)}
   g.setAttribute('position',new T.BufferAttribute(new Float32Array(N*24),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(N*24),3));g.setAttribute('uv',new T.BufferAttribute(U,2));g.setIndex(I);cartes=new T.Mesh(g,new T.MeshLambertMaterial({map:t9,emissiveMap:t9,emissive:0xffffff,emissiveIntensity:.12,side:T.DoubleSide}));cartes.frustumCulled=false;cartes.name='portes12';cartes.userData.q='sans12';cartes.visible=false;const w=[(square.r+.9+z)*sin(phi)+u*cos(phi),y,square.z+(square.r+.9+z)*cos(phi)-u*sin(phi)];cartes.position.set(...w);cartes.rotation.y=phi;town.add(cartes);C.cartes=cartes;for(let i=0;i<C.ouvertes;i++)vole[i]=1;C.peindre3D()}}
  const p={x:(square.r-1.35)*sin(phi)+u*cos(phi),z:square.z+(square.r-1.35)*cos(phi)-u*sin(phi)};doors.push({id:'calendrier',name:'Le calendrier de l\u2019hiver',get x(){return C.la?p.x:-999},z:p.z,facing:phi,reach:1.9,open(){C.regarder()}});C.place=p}
 C.regarder=()=>openSheet({id:'calendrier',name:'Le calendrier de l\u2019hiver',who:'Perrine l\u2019a peint cet automne',tabs:['calendrier'],say:C.prete()?'Tu as une clé. À toi d\u2019ouvrir !':'Chaque porte attendra le temps qu\u2019il faudra.',facing:C.lieu.phi})
 {const q=quarter;quarter='coeur';works.push(()=>C.batir());quarter=q}
 listeners.push(name=>{if(name!=='draw'||!C.pret)return;const v=C.la=typeof fete12==='object'&&fete12.on&&fete12.posee;saisons12.montrer(cartes,'coeur',v);if(!v||!cartes||!roam.active)return
  cartes.material.emissiveIntensity=.10+.62*airs.uGlow.value;let bouge=false;for(let i=0;i<N;i++){const b=i<C.ouvertes?1:0;if(abs(vole[i]-b)>.002){vole[i]=mix(vole[i],b,.09);bouge=true}else vole[i]=b}if(bouge)C.peindre3D()})
 if(typeof accueil==='object'){accueil.vues.calendrier={titre:'Le calendrier de l\u2019hiver',corps(){return C.page()||make('div')}};accueil.medailles.push(['calendrier','Calendrier'])}
 if(typeof panes==='object')panes.calendrier=body=>{body.className='pane calendrier';const p=C.page();if(p)body.replaceChildren?.(p)}
 if(typeof partie==='object'&&partie.volet)partie.volet('calendrier',()=>C.lire(),()=>C.tenir())
 if(typeof visite==='object'&&visite.sujets){visite.sujets.add('calendrier');visite.etapes?.push(()=>typeof fete12==='object'&&fete12.on?[{titre:'La fête de l\u2019hiver',sous:C.ouvertes?C.ouvertes+(C.ouvertes>1?' portes ouvertes au calendrier':' porte ouverte au calendrier'):'Le grand sapin de la place',t:5.4,lieu:{x:5.4,z:63.4,h:-.5},geste:'salut',oeil:u=>[mix(-2.5,.8,u),mix(1.9,3.2,u),mix(58.5,60.5,u)],but:u=>[mix(6.5,9.1,u),mix(1.6,4.2,u),mix(68,72.5,u)]}]:[])}
 if(typeof depart==='object'&&depart.quand)depart.quand(()=>{if(typeof banc10==='object')banc10.suites.push(()=>{C.clefs=C.reste();C.tenir()})})
 C.lire()
}
//@@ regals.js
'use strict'
const regals12={marchands:['nanon','gaspard','oriane'],choeur:[],chant:null,attente:6}
{
 const G=regals12,A=saisons12.air,fete=()=>typeof fete12==='object'&&fete12.on&&fete12.posee
 Object.assign(foods,{
  bonhomme12:{name:'Bonhomme d\u2019épices',price:4,at:'epices12',pep:1.1,last:55,word:'On commence toujours par les pieds. Ou par la tête. Jamais par le milieu.',make:M=>craft.epice12(M,0,-.09,0,1.5)},
  coeur12:{name:'C\u0153ur au miel',price:4,at:'epices12',pep:1.1,last:55,word:'À offrir. Ou pas.',make:M=>craft.epice12(M,0,0,0,1.7,0,'coeur')},
  orge12:{name:'Sucre d\u2019orge',price:2,at:'epices12',pep:1.08,last:45,word:'Il dure trois tours de fontaine.',make:M=>craft.orge12(M,0,-.13,0,1.35)},
  marrons12:{name:'Cornet de châtaignes',price:3,at:'marrons12',pep:1.1,last:60,word:'Ça réchauffe d\u2019abord les mains.',make:M=>{M.lathe(0,-.13,0,[[0,0],[.075,.17]],0xf2e3c2,0,9);for(let i=0;i<7;i++)M.ball(.036*sin(i*2.4),.045+.014*(i%3),.036*cos(i*2.4),.030,.024,.028,i%2?0x6a341c:0x55280f,0,7,{ry:i})}},
  chaud12:{name:'Chaud d\u2019épices',price:4,at:'chaud12',pep:1.1,last:60,drink:0x7a1f2c,word:'Raisin, orange, cannelle et girofle. Sans alcool, avec des moustaches.',make:M=>{craft.cup(M,0x9a4a34,0x7a1f2c);M.lathe(.02,.037,.01,[[.030,0],[.029,.006],[0,.007]],0xf08a2a,0,9);M.strand([[-.03,.02,-.02],[-.06,.13,-.05]],()=>.007,0x8a4a22,3,5)}},
  lait12:{name:'Lait chaud au miel',price:3,at:'chaud12',pep:1.08,last:60,drink:0xf6ecd8,word:'Pour les gorges qui ont trop chanté.',make:M=>craft.cup(M,0x6d7f8a,0xf6ecd8)}
 })
 const etals={epices:{id:'fete-epices',name:'Pains d\u2019épices de Nanon',who:'Nanon, pain d\u2019épices',seller:'nanon',at:'epices12',say:'Celui-là a un sourire de travers. Il est meilleur, tu verras.'},
  marrons:{id:'fete-marrons',name:'Châtaignes grillées',who:'Gaspard, marron chaud',seller:'gaspard',at:'marrons12',say:'Chaud, chaud ! Souffle avant, chevalier.'},
  chaud:{id:'fete-chaud',name:'Au Chaudron d\u2019épices',who:'Oriane, chaud d\u2019épices',seller:'oriane',at:'chaud12',say:'Une louche contre le froid, une louche pour la chance.'}}
 for(const [k,o] of Object.entries(etals)){const E=()=>fete()?fete12.etals.find(e=>e.genre===k):null;doors.push({id:o.id,name:o.name,get x(){return E()?.client.x??-999},get z(){return E()?.client.z??0},facing:0,reach:1.7,open(){const e=E();if(e)openSheet({...o,tabs:['gourmandises'],facing:e.phi})}})}
 if(!R.software&&layered){
  const [s0,s1,s2]=[skins[1],skins[3],skins[0]];const neufs=[
   {id:'nanon',name:'Nanon',job:'pain d\u2019épices',at:[-300,-300],turn:0,do:'attend',spec:{skin:s0,hair:hairs[3],style:'chignon',top:0xb5342f,robe:0x8a2a2c,apron:0xfdf4e2,trim:0xf6ead0,hat:'fichu',hatColor:0xf6ead0,laugh:true},lines:['Un c\u0153ur pour quelqu\u2019un, un bonhomme pour toi.','Le miel vient des ruches du moulin. Les abeilles dorment, chut.']},
   {id:'gaspard',name:'Gaspard',job:'marron chaud',at:[-300,-300],turn:0,do:'attend',spec:{skin:s1,hair:hairs[4],style:'court',beard:'pleine',top:0x2f6b4a,low:0x4a3a33,apron:0x5a3a2c,hat:'bonnet',hatColor:0xc22a2f,scarf:0xf0b43c,belly:.06},lines:['Écoute-les craquer. C\u2019est leur façon de dire oui.','Le secret, c\u2019est la fente. Sinon : boum.']},
   {id:'oriane',name:'Oriane',job:'chaud d\u2019épices',at:[-300,-300],turn:0,do:'attend',spec:{skin:s2,hair:hairs[6],style:'tresses',top:0x7a2a4c,robe:0x4a2a5a,apron:0xf4d9a0,trim:0xf4d9a0,shawl:true,cape:0xe0a03a,laugh:true},lines:['Il n\u2019y a pas une goutte d\u2019alcool là-dedans. Rien que du raisin et du courage.','Regarde la vapeur : elle fait des dragons.']}]
  Object.assign(mises,{
   nanon:{taille:[1.12,.93],port:{urx:.02,trx:.03,sourcil:.3},spec:{style:'rien',hat:null,hair:0xb5482a,top:0xb5342f,coupe:'corsage',c2:0xf6d070,c3:0xfdf8ee,robe:0x8a2a2c,basque:'semis',b2:0xfdf4e2,b3:0xf6d070,jupon:0xfdf8ee,sleeves:0xfdf8ee,brasNus:true,trim:0xf6d070,col:'rabat',colC:0xffffff,apron:0xfdf4e2,a2:0xb5342f,bavette:false,belly:.05,belt:0x5a1c1e,fard:1,iris:0x5a7a3a,laugh:undefined}},
   gaspard:{taille:[1.16,.98],port:{urx:-.03,sourcil:.2},spec:{style:'rien',top:0x2f6b4a,coupe:'matelas',c2:0x3f8560,c3:0xf0c04a,basque:'plis',b3:0xf0c04a,manche:'revers',m2:0xf0c04a,m3:0x24523a,low:0x4a3a33,apron:0x6a4028,a2:0x3a2218,tissu7:'cuir',trim:0xf6ead0,scarf:0xf0b43c,belly:.08,boots:true,belt:0x3a2218,iris:0x5a3a22}},
   oriane:{taille:[.96,1.03],port:{urx:.04,trz:.04,sourcil:.3},spec:{style:'rien',hair:0xe8cf8a,top:0x7a2a4c,coupe:'corsage',c2:0xf0c04a,c3:0xfdf6ea,robe:0x4a2a5a,basque:'brode',b2:0xf0c04a,b3:0xe8a0c0,plis:13,sleeves:0xfdf6ea,manche:'galon',m2:0x7a2a4c,m3:0xf0c04a,trim:0xf0c04a,col:'rabat',colC:0xfdf6ea,apron:0xf4d9a0,a2:0x7a2a4c,bavette:false,shawl:undefined,cape:undefined,belt:0x3a1c4a,iris:0x4a7ab0,laugh:undefined}}})
  Object.assign(parures,{
   nanon(M,os){os('tete');minois19.charlotte(M,0xfffaf0,{ruban:0xb5342f});os('buste');bouffe5(M,os,0xfdf8ee,.118,0xb5342f);os('bassin');poche5(M,.12,.44,-.33,.15,.13,0xb5342f);M.at(.12,.53,-.345,0,()=>{const b=0xb8722e,g=0xfff2dc;M.ball(0,.04,0,.036,.036,.014,b,0,10);M.ball(0,-.012,0,.034,.036,.013,b,0,10);for(const f of [-1,1]){M.ball(f*.036,.0,0,.022,.013,.011,b,0,8,{rz:f*.5});M.ball(f*.013,.048,-.013,.0045,.0045,.003,g,0,5)}M.ball(0,-.006,-.013,.0045,.0045,.003,g,0,5);M.strand([[-.016,.030,-.0145],[0,.024,-.0155],[.016,.030,-.0145]],()=>.0028,g,0,4)},{rz:.12})},
   gaspard(M,os){os('bassin');M.at(-.25,.47,-.17,0,()=>{M.lathe(0,-.10,0,[[.006,0],[.050,.12],[.054,.13],[.046,.128]],0xf2e6c8,3,12);for(let i=0;i<7;i++){const v=i*2.1,r=i?.024:0;M.ball(r*sin(v),.045+.012*(i%2),r*cos(v),.019,.017,.019,i%3?0x5a2a16:0x7a3f20,0,7)}},{rz:.18});gantelet5(M,os,-1,0x5a3a22)},
   oriane(M,os){os('tete');minois19.houx(M);os('buste');bouffe5(M,os,0xfdf6ea,.116,0x7a2a4c,0xf0c04a);cape7(M,0xe0a03a,{long:.62,arc:1.0,n:7,doublure:0x7a2a4c});os('bassin');M.at(.27,.50,-.05,0,()=>{M.lathe(0,-.05,0,[[0,0],[.042,.004],[.050,.04],[.040,.075],[.034,.072]],0xb8763a,0,12);M.strand([[.03,.0,-.02],[.075,.0,-.045],[.07,-.03,-.04],[.034,-.035,-.02]],()=>.007,0xb8763a,0,5)})}})
  const q=quarter;quarter='peuple';for(const c of neufs){citizens.push(c);works.push(()=>{const n=naitre(c);n.fete12=true;n.absent=true})}quarter=q
  metiers.froid12=(Q,n,T9)=>{const k=sin(T9*7);mainG(Q,-.05,.92+.02*k,-.28);mainD(Q,.05,.92-.02*k,-.28);coudes(Q,.8,-.3,.3);Q.py=.010*abs(k);Q.pgy=max(0,sin(T9*5))*.045;Q.pdy=max(0,-sin(T9*5))*.045;Q.sourcil=.5}
  metiers.hele12=(Q,n,T9)=>{mainD(Q,.42,1.42+.07*sin(T9*8),-.12);coudes(Q,.8,-.1,.4);mainG(Q,-.16,1.10,-.26);Q.bouche=.5+.35*abs(sin(T9*6));Q.trx=.06}
  const v0=vieDuJour;vieDuJour=function(n,d){if(!n.fete12)return v0(n,d);const genre=['epices','marrons','chaud'][G.marchands.indexOf(n.id)],e=fete()?fete12.etals.find(o=>o.genre===genre):null
   n.absent=!e;if(!e){n.x=-300;n.z=-300;return true}if(abs(n.x-e.marchand.x)>.01||abs(n.z-e.marchand.z)>.01){n.x=e.marchand.x;n.z=e.marchand.z;n.h=e.phi;n.voile=1}
   n.vx=n.vz=0;n.reel=0;n.fixe=true;n.turn=e.phi;n.fin-=d;if(n.fin<=0){const k=n.action==='froid12'||n.action==='hele12'?'repos':n.close<11&&rand()<.5?'hele12':'froid12';n.action=k;n.T0=n.T;n.fin=k==='repos'?3+rand()*4:1.8+rand()*1.6}
   if(n.close<4&&n.wave<=0&&!n.vuJ){n.vuJ=t;n.wave=1.5}if(n.close>9)n.vuJ=0;tourneVers(n,n.close<5?n.turn+clamp(angleDiff(atan2(n.x-here.x,n.z-here.z),n.turn),-.6,.6):n.turn,d,4);return true}
  overCounter.add('nanon');overCounter.add('gaspard');overCounter.add('oriane')
 }
 const air=[[62,1],[67,1],[69,1],[71,2],[69,1],[67,2],[64,1],[62,3],[62,1],[67,1],[69,1],[71,2],[74,1],[69,3],[0,1],[71,1],[72,1],[74,1],[76,2],[74,1],[71,2],[67,1],[69,3],[62,1],[67,1],[69,1],[71,2],[69,1],[66,1],[67,1],[64,1],[67,4]]
 const tierce=m=>{const g=[62,64,66,67,69,71,72,74,76],i=g.indexOf(m);return i<2?m-5:g[i-2]},basse=[43,43,48,50,43,43,50,43,48,43,50,43,50,43]
 metiers.chante12=(Q,n,T9)=>{const k=sin(T9*2.6+(n.graine||0));mainG(Q,-.09,.93,-.31);mainD(Q,.09,.93,-.31);coudes(Q,.8,-.35,.35);Q.trx=.10+.06*k;Q.bouche=G.chant?.35+.45*abs(sin(T9*4.1+(n.graine||0))):.05;Q.sourcil=.6;Q.urz=.05*k}
 G.rassembler=()=>{const S=fete12.sapin,L=folk.filter(n=>!n.absent&&n.x>-60&&!n.assis&&!n.keeps&&!n.fete12&&!n.jeu12&&!n.public12&&!n.dedans&&!n.vie?.forge&&!n.vie?.jeu&&!(n.haut>.1)&&!n.fixe&&hypot(n.x-S.x,n.z-S.z)<26).sort((p,q)=>hypot(p.x-S.x,p.z-S.z)-hypot(q.x-S.x,q.z-S.z)).slice(0,3);G.choeur=L;L.forEach((n,i)=>{if(n.cause)finit(n.cause);const h=atan2(square.x-S.x,square.z-S.z)+(i-1)*.36;n.chante12={x:S.x+sin(h)*2.75,z:S.z+cos(h)*2.75,h};n.bute=0})}
 G.disperser=()=>{for(const n of G.choeur){delete n.chante12;n.action='marche';n.bute=0}G.choeur=[]}
 {const v0=vieDuJour;vieDuJour=function(n,d){const c=n.chante12;if(!c)return v0(n,d);if(hypot(n.x-c.x,n.z-c.z)>.3&&!(n.bute>1.2)){marche(n,c.x,c.z,1.7,d,.25);return true}n.vx=n.vz=0;n.reel=0;n.bute=0;if(n.action!=='chante12'){n.action='chante12';n.T0=n.T}tourneVers(n,c.h+PI,d,4);return true}}
 G.chanter=()=>{
  if(!audioOn()||!sound?.createOscillator)return false;const n0=sound.currentTime+.15,b=.46,sortie=sound.createGain();sortie.gain.value=0;sortie.connect(master);let duree=0;for(const [,l] of air)duree+=l*b
  const voix=[[m=>m,.030,1],[m=>tierce(m),.022,1.003],[null,.026,.998]].map(([f,force,faux])=>{const o=sound.createOscillator(),v=sound.createOscillator(),vg=sound.createGain(),g=sound.createGain(),F1=sound.createBiquadFilter(),F2=sound.createBiquadFilter(),g2=sound.createGain();o.type='sawtooth';v.frequency.value=5.1+faux*.2;vg.gain.value=2.4;v.connect(vg);vg.connect(o.detune);F1.type=F2.type='bandpass';F1.frequency.value=520;F1.Q.value=3.2;F2.frequency.value=960;F2.Q.value=4.5;g2.gain.value=.55;g.gain.value=0;o.connect(F1);o.connect(F2);F1.connect(g);F2.connect(g2);g2.connect(g);g.connect(sortie);let T9=n0,mes=0
   const note=(m,l)=>{const q=440*2**((m-69)/12)*faux;o.frequency.setTargetAtTime(q,T9,.018);g.gain.setTargetAtTime(force,T9,.045);g.gain.setTargetAtTime(force*.62,T9+l*b*.45,.12);g.gain.setTargetAtTime(0,T9+l*b-.07,.035);F1.frequency.setTargetAtTime(mes++%3?600:440,T9,.06)}
   if(f)for(const [m,l] of air){if(m)note(f(m),l);T9+=l*b}else{let i=0,r=duree/b;while(r>0){const l=min(3,r);note(basse[i++%basse.length]+12,l);T9+=l*b;r-=l}}
   o.start(n0);v.start(n0);o.stop(n0+duree+.6);v.stop(n0+duree+.6);return o});G.chant={sortie,fin:sound.currentTime+duree+.6};voix[0].onended=()=>{sortie.disconnect();G.chant=null};return true
 }
 G.avancer=d=>{
  const soir=fete()&&roam.active&&!roomNow&&(lens.dusk>.55||(lens.night||0)>.3),S=fete12.sapin,L=hypot(here.x-S.x,here.z-S.z);if(G.chant)G.chant.sortie.gain.setTargetAtTime(roomNow?.12:clamp(1.25-L/24)*1.0,sound.currentTime,.25)
  if(!soir||L>34){if(G.choeur.length)G.disperser();G.attente=min(G.attente,8);return}
  if(!G.choeur.length&&(G.regroupe=(G.regroupe??0)-d)<0){G.regroupe=6;G.rassembler()}
  const la=G.choeur.filter(n=>n.chante12&&hypot(n.x-n.chante12.x,n.z-n.chante12.z)<.5).length;if(G.chant)return;if(la>=2&&L<26&&(G.attente-=d)<0){G.attente=26+rand()*18;G.chanter()}
 }
 const dits12={neige:['Regarde tes traces : on sait toujours où tu vas.','Tire la langue. Allez, personne ne regarde.','La ville a mis sa cape blanche.','Milo dit qu\u2019il y a un flocon pareil à un autre. Il cherche depuis ce matin.'],
  gel:['La fontaine a gelé d\u2019un coup. Le petit chevalier en a l\u2019air vexé.','Les patins sont au bord de la glace. Vas-y, elle porte !','Ça pique le nez, ce froid. Ça réveille les oreilles.'],
  fete:['Tu as vu le sapin ? On a mis deux jours à le planter droit.','Le ch\u0153ur chante mieux quand on l\u2019écoute de près.','Garde une châtaigne dans chaque gant. Vieux truc de garde.','Au calendrier, chaque porte attend. Même en retard, même l\u2019an prochain.','La bataille de boules, c\u2019est près du petit fort. Je ne t\u2019ai rien dit.'],
  pluie:['Une armure sous la pluie, ça chante. Écoute !','Mets ta capuche, chevalier. Enfin\u2026 ton heaume.','Après la pluie, regarde au-dessus de l\u2019hôtel de ville.'],
  brume:['Ce matin, le port a disparu. Il revient toujours.','Dans la brume, on se dit bonjour deux fois.'],vent:['Tiens ton panache, il a des envies de voyage !','Le vent a encore volé une page à Ysée.'],nuages:['Celui-là, là-haut, on dirait un cheval. Ou une tarte.'],soleil:['Quelle lumière ! Même les pierres sourient.']}
 if(typeof replique==='function'){const r0=replique;replique=function(n){const L=[...(fete()?dits12.fete:[]),...(A.neige>.5?dits12.neige:A.sol>.6?[...dits12.gel.slice(fete()?0:2),dits12.neige[0]]:dits12[saisons12.quel]||[])];if(L.length&&!n.fete12&&rand()<.36){let s=L[rand()*L.length|0];if(s===G.dernier)s=L[(L.indexOf(s)+1)%L.length];G.dernier=s;return n.dernier=s}return r0(n)}}
 const doux12=typeof bribes==='object'?bribes.soir.indexOf('Il fait doux, ce soir.'):-1;G.parler=()=>{if(doux12>=0)bribes.soir[doux12]=A.sol>.3||A.neige>.3?'Ça pince, ce soir.':A.pluie>.3?'Quel temps, ce soir !':'Il fait doux, ce soir.'}
 let avant=0;listeners.push(name=>{if(name==='temps'||name==='town')G.parler();if(name!=='draw')return;const n=horloge12(),d=clamp(n-avant,0,.1);avant=n;if(roam.active&&!paused)G.avancer(d)})
}
//@@ foire.js
'use strict'
if(typeof auComptoir==='object')for(const id of ['tancrede12','josselin12','eglantine12','griotte12','cornebut12','toussaint12','pivoine12','ferreol12','ondine12'])auComptoir[id]='taverne'
const foire12={jeux:{},ordre:['arc','course','quilles'],lots:{},primes:[40,60,90],etat:null}
{
 const F=foire12,dom=typeof document==='object'&&typeof document.createElement==='function'&&typeof document.body?.append==='function'
 const neuf=()=>({v:1,niv:{},rec:{},paye:{},lots:[],porte:{},choix:{},faits:{},fantome:null}),E=F.etat=neuf()
 const objet=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},nombre=v=>typeof v==='number'&&isFinite(v)
 F.sain=v=>{
  v=objet(v);const o=neuf()
  for(const j of F.ordre){const n=objet(v.niv)[j];if(nombre(n)&&n>=0&&n<=2)o.niv[j]=floor(n);for(let i=0;i<3;i++){const k=j+i,L=objet(v.rec)[k],p=objet(v.paye)[k];if(Array.isArray(L))o.rec[k]=L.filter(x=>nombre(x)&&x>=0&&x<1e6).slice(0,10);if(typeof p==='string'&&p.length<12)o.paye[k]=p}}
  if(Array.isArray(v.lots))o.lots=[...new Set(v.lots.filter(k=>typeof k==='string'&&F.lots[k]))]
  for(const [k,x] of Object.entries(objet(v.porte)))if(o.lots.includes(x)&&F.lots[x].ou===k)o.porte[k]=x
  for(const [k,x] of Object.entries(objet(v.choix)))if(typeof x==='string'&&x.length<20&&Object.keys(o.choix).length<12)o.choix[k]=x
  for(const [k,x] of Object.entries(objet(v.faits)))if(nombre(x)&&k.length<20&&Object.keys(o.faits).length<24)o.faits[k]=x
  o.fantome=F.fantomeSain?.(v.fantome)??null;return o
 }
 F.garder=()=>keep.set('foire',E)
 F.relire=v=>{const o=F.sain(v);for(const k in E)delete E[k];Object.assign(E,o);F.habille?.()}
 if(typeof partie==='object'&&partie.volet)partie.volet('foire',v=>F.relire(v),()=>E)
 const jour=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
 F.jour=jour
 const tri=(j,L)=>L.sort((p,q)=>(F.jeux[j].bas?1:-1)*(p.score-q.score))
 F.tableau=(j,n)=>tri(j,[...(F.jeux[j].gens?.[n]||[]).map(([nom,score])=>({nom,score})),...(E.rec[j+n]||[]).slice(0,3).map(score=>({nom:'Toi',score,moi:true}))])
 F.meilleur=(j,n)=>{const L=E.rec[j+n];return L?.length?(F.jeux[j].bas?min(...L):max(...L)):null}
 F.don=k=>{if(!F.lots[k]||E.lots.includes(k))return false;E.lots.push(k);const L=F.lots[k];if(L.ou&&!E.porte[L.ou])E.porte[L.ou]=k;return true}
 F.fini=(j,n,score,{place=9,faits=[],garde=true}={})=>{
  const J=F.jeux[j],k=j+n,avant=F.meilleur(j,n),record=garde&&(avant===null||(J.bas?score<avant:score>avant)),lots=[];let prime=0
  if(garde){E.rec[k]=tri(j,[...(E.rec[k]||[]),score].map(score=>({score}))).map(o=>o.score).slice(0,10)}
  if(place===1&&E.paye[k]!==jour()){E.paye[k]=jour();prime=F.primes[n]}
  if(place===1)faits=[...faits,'premier'+n];for(const f of faits){E.faits[j+'-'+f]=(E.faits[j+'-'+f]||0)+1;for(const [l,o] of Object.entries(F.lots))if(o.jeu===j&&o.fait===f&&F.don(l))lots.push(l)}
  if(prime){purse.coins+=prime;savePurse();hudKey=''}F.garder();F.habille?.();F.affiche?.();signal('foire',{jeu:j,niveau:n,score,place,faits,lots});return {record,prime,lots,avant}
 }
 F.solder=(r,place)=>{const L=[place===1?'Première place':'',r.record?'Ton meilleur résultat':'',r.prime?'+'+r.prime+' pièces':'',...r.lots.map(k=>F.lots[k].nom)].filter(Boolean);if(L.length)later(()=>say(L.join(' · '),3.4),300)}
 F.tout=()=>{for(const k in F.lots)F.don(k);F.garder();F.habille?.();F.affiche?.()}
 if(typeof depart==='object')depart.quand?.(()=>{if(typeof banc10==='object')banc10.suites.push(F.tout);if(typeof manette==='object')manette.plans?.unshift(()=>document.querySelector('.pan12f'))})
 F.ms=()=>typeof performance==='object'?performance.now():t*1000
 F.presents=()=>{for(const n of folk)if(n.u?.uFondu&&!n.absent&&!n.hors11&&(n.x<-60)===!!roomNow&&hypot(n.x-here.x,n.z-here.z)<16)n.u.uFondu.value=1}
 let trame9;const trame=()=>{
  if(trame9!==undefined)return trame9;const c0=dom&&layered?document.createElement('canvas'):null;if(!c0?.getContext)return trame9=null
  const n=512,faire=c=>{c.width=2*n;c.height=n;return c.getContext('2d',{willReadFrequently:true})},g=faire(c0),H=faire(document.createElement('canvas')),r=dice(1207),gris=v=>`rgb(${v|0},${v|0},${v|0})`,ton=(v,k=1)=>`rgb(${min(255,v*k*268)|0},${min(255,v*k*250)|0},${min(255,v*k*(150+72*v))|0})`
  g.fillStyle=ton(.21);g.fillRect(0,0,2*n,n);H.fillStyle=gris(16);H.fillRect(0,0,2*n,n);g.lineCap=H.lineCap='round'
  const trait=(q,x,y,l,a,w,arc,s,dy=0)=>{const c=cos(a)*l/2,k=sin(a)*l/2;q.strokeStyle=s;q.lineWidth=w;q.beginPath();q.moveTo(x-c,y-k+dy);q.quadraticCurveTo(x,y+arc+dy,x+c,y+k+dy);q.stroke()}
  const brin=(x,y,l,a,w,v,z,arc)=>{for(const d of y<60?[0,n]:y>n-60?[0,-n]:[0]){const Y=y+d;trait(g,x,Y,l,a,w+1.8,arc,ton(v,.46));trait(g,x,Y,l,a,w,arc,ton(v));trait(g,x,Y,l*.96,a,w*.30,arc,ton(v,1.26),-w*.20);trait(H,x,Y,l,a,w+1,arc,gris(z*120));trait(H,x,Y,l,a,w*.62,arc,gris(z*195));trait(H,x,Y,l,a,w*.26,arc,gris(z*250))}}
  for(const q of [g,H]){q.save();q.beginPath();q.rect(0,0,n,n);q.clip()}
  for(let i=0;i<1050;i++){const u=i/1050,l=r(70,250);brin(r(-20,n+20),r(n),l,r(-.055,.055)+(r()<.10?r(-.42,.42):0),r(3.4,8.8)*(1-.15*u),(.36+.42*u)*r(.80,1.16),.30+.70*u,r(-7,7))}
  for(let i=0;i<34;i++){const x=r(n),y=r(n),R=r(60,170),k=r(7,17);for(const d of [-n,0,n]){g.save();g.translate(x,y+d);g.scale(R,k);const q=g.createRadialGradient(0,0,0,0,0,1),s=i%2?'70,38,8':'255,240,180';q.addColorStop(0,`rgba(${s},${i%2?.34:.26})`);q.addColorStop(1,`rgba(${s},0)`);g.fillStyle=q;g.beginPath();g.arc(0,0,1,0,tau);g.fill();g.restore()}}
  for(const x of [n*.25,n*.75])for(const [q,s,f] of [[g,'44,22,6',.80],[H,'0,0,0',.85]]){const d=q.createLinearGradient(x-30,0,x+30,0);d.addColorStop(0,`rgba(${s},0)`);d.addColorStop(.36,`rgba(${s},${f*.34})`);d.addColorStop(.5,`rgba(${s},${f})`);d.addColorStop(.64,`rgba(${s},${f*.34})`);d.addColorStop(1,`rgba(${s},0)`);q.fillStyle=d;q.fillRect(x-30,0,60,n)}
  for(const q of [g,H])q.restore()
  for(const q of [g,H]){q.save();q.beginPath();q.rect(n,0,n,n);q.clip()}
  const rond=(q,x,y,R,e,a,s)=>{q.fillStyle=s;q.beginPath();q.ellipse(x,y,R,R*e,a,0,tau);q.fill()}
  for(let i=0;i<1500;i++){const u=i/1500,x=n+r(n),y=r(n),v=(.40+.42*u)*r(.82,1.14),z=.35+.65*u
   if(r()<.16)brin(x,y,r(24,74),r(tau),r(4,7),v,z,r(-8,8));else{const R=r(5,9.4),e=r(.62,1),a=r(tau);rond(g,x,y,R+1.6,e,a,ton(v,.42));rond(g,x,y,R,e,a,ton(v,1.10));rond(g,x,y,R*.52,e,a,ton(.17));rond(H,x,y,R+1,e,a,gris(z*120));rond(H,x,y,R*.86,e,a,gris(z*250));rond(H,x,y,R*.50,e,a,gris(z*46))}}
  for(const q of [g,H])q.restore()
  const A9=g.getImageData(0,0,2*n,n).data,B9=H.getImageData(0,0,2*n,n).data,data=new Uint8Array(2*n*n*4);for(let i=0;i<data.length;i+=4){data[i]=A9[i];data[i+1]=A9[i+1];data[i+2]=A9[i+2];data[i+3]=128+(B9[i]-128)*.46}
  const m=new T.DataTexture(data,2*n,n,T.RGBAFormat);m.wrapS=T.ClampToEdgeWrapping;m.wrapT=T.RepeatWrapping;m.minFilter=T.LinearMipmapLinearFilter;m.magFilter=T.LinearFilter;m.generateMipmaps=true;m.anisotropy=min(6,R.capabilities.getMaxAnisotropy());m.needsUpdate=true;return trame9=m}
 let paille9=null;const GRAIN=F.GRAIN='weave=texture(uLayers,vec3(vUvw.xy,vCode.x>16.5?1.:vCode.x>12.5?3.:vCode.x));'
 F.pailleux=()=>{if(paille9)return paille9;const m=paille9=cityMaterial(),im=trame();if(im){const avant=m.onBeforeCompile;m.customProgramCacheKey=()=>'paille12';m.onBeforeCompile=s=>{avant(s);s.uniforms.uPaille12={value:im};s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D uPaille12;').replace(GRAIN,'if(vCode.x>7.5&&vCode.x<8.5)weave=texture2D(uPaille12,vUvw.xy);else '+GRAIN)}}return m}
 F.formeBotte=M=>{
  const W=.51,n=18,G8=layered?grainSize[8]:1,g=dice(46),X=[-1,-.985,-.945,-.86,-.60,-.535,-.50,-.465,-.40,0,.40,.465,.50,.535,.60,.86,.945,.985,1],E=[.80,.90,.965,1,1.02,.965,.885,.965,1.03,1.045,1.03,.965,.885,.965,1.02,1,.965,.90,.80],K=X.length
  const houle=(u,q)=>1+.020*sin(u*4.1+q*2+1)+.016*sin(u*7.3-q*3)+.012*sin(q*5+u*2.2),pt=(i,j,e=E[i])=>{const q=j/n*tau+PI/n,c=cos(q),s=sin(q),k=e*houle(X[i],q);return [Math.sign(s)*abs(s)**.50*.258*k,Math.sign(c)*abs(c)**.50*.298*k,Math.sign(s)*abs(s)**1.5,Math.sign(c)*abs(c)**1.5]}
  M.color(0xecca78);const f0=M.n,B=[-1,-.92,-.60,-.18,0,.55,0,-.55,-.10,0,.10,.55,0,-.55,0,.18,.60,.92,1];X.forEach((u,i)=>{for(let j=0;j<=n;j++){const [Y,Z,ny,nz]=pt(i,j),b=B[i],k=sqrt(max(.05,1-b*b));M.vert(u*W,Y,Z,b,ny*k,nz*k,(.005+(u+1)/2*.488)*G8,j/n*2*G8,8,0,0,Y<-.19?.62:Y<-.05?.86:1)}})
  for(let i=0;i<K-1;i++)for(let j=0;j<n;j++){const a=f0+i*(n+1)+j,b=a+n+1;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}
  for(const s of [-1,1]){const i=s<0?0:K-1,r0=M.n;M.color(0xf4dc9c);for(const [e,dx] of [[E[0],0],[.50,.012]])for(let j=0;j<=n;j++){const [Y,Z]=pt(i,j,e);M.vert(s*(W+dx),Y,Z,s,Y*.5,Z*.5,(.75+Z*.72)*G8,(.5+Y*1.44)*G8,8,0,0,Y<-.17?.72:1)}const m=M.vert(s*(W+.016),0,0,s,0,0,.75*G8,.5*G8,8,0,0,1);for(let j=0;j<n;j++){const a=r0+j,b=a+n+1;s>0?(M.tri(a,b,a+1),M.tri(a+1,b,b+1),M.tri(m,b+1,b)):(M.tri(a,a+1,b),M.tri(a+1,b+1,b),M.tri(m,b,b+1))}}
  for(const [i,s] of [[6,-1],[12,1]]){M.strand(Array.from({length:n+1},(_,j)=>{const [Y,Z]=pt(i,j,.905);return [s*.50*W,Y,Z]}),()=>.0110,0xb07a3e,9,3);const y0=.258*.905+.010;for(const f of [-1,1])M.strand([[s*.50*W,y0+.004,.05*s],[s*.50*W+f*.026,y0+.020,.05*s+.024],[s*.50*W+f*.050,y0-.004,.05*s+.058]],[.0085,.0070,.0050],0xc08a4a,9,3)}
  for(let i=0;i<27;i++){const bout=i<10,s=i%2?1:-1,q=g(-.15,PI+.15),c=cos(q),z9=sin(q),k=g(.05,.15),v=g(-.13,.13),Y=Math.sign(z9)*abs(z9)**.5*.252,Z=Math.sign(c)*abs(c)**.5*.292,t9=[0xecca78,0xf4dfa0,0xc79a48,0xe0b860][i%4];if(bout){const y=g(-.19,.21),z=g(-.24,.24);M.strand([[s*(W-.01),y,z],[s*(W+k*.6),y+g(-.012,.020),z+g(-.02,.02)],[s*(W+k),y+g(-.045,.030),z+g(-.04,.04)]],[.0062,.0055,.0030],t9,0,3)}else{const u=g(-.95,.95)*W;M.strand([[u,Y,Z],[u+v*.6,Y+k*.55*z9+.008,Z+k*.55*c],[u+v,Y+k*z9*.8-.012,Z+k*c]],[.0062,.0054,.0028],t9,0,3)}}
 }
 let moule9=null;F.bottes=(parent,nb,ombre=true)=>{const forme=moule9??=(()=>{const M=new Mason();F.formeBotte(M);return M.geometry()})(),o=new T.InstancedMesh(forme,F.pailleux(),nb),M4=new T.Matrix4(),Q4=new T.Quaternion(),E4=new T.Euler(0,0,0,'YXZ'),S4=V(),P4=V();o.count=0;o.castShadow=ombre&&!R.software;o.receiveShadow=true;o.userData.solide=true;parent.add(o)
  o.placer=(i,x,y,z,ry,rx=0,l=1,s=1,k=i)=>o.setMatrixAt(i,M4.compose(P4.set(x,y,z),Q4.setFromEuler(E4.set(k%3===1?-rx:rx,ry+(k%3===1?PI:0),0)),S4.set(l*s,s,s)));return o}
 const tas9=new WeakMap();F.botte=(M,x,y,z,h,l=1.02,{sol=false,s:k9=1}={})=>{
  const m=M.m,X=m[0]*x+m[1]*y+m[2]*z+m[3],Y=m[4]*x+m[5]*y+m[6]*z+m[7],Z=m[8]*x+m[9]*y+m[10]*z+m[11],h9=atan2(m[2],m[10])+h;let o=tas9.get(M);if(!o)tas9.set(M,o=F.bottes(town,8))
  o.placer(o.count,X,Y+.262*k9,Z,h9,0,l/1.02,k9);o.count++;o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere?.();if(sol)F.brins(M,x,y,z,h,l*.5,k9)}
 F.brins=(M,x,y,z,h,W,k9=1,n=17,g=dice(floor(abs(x*31+z*17)*5)+3))=>M.at(x,y,z,h,()=>{for(let i=0;i<n;i++){const s=g()<.5?-1:1,cote=g()<.72,u=cote?g(-1.05,1.05)*W:s*(W+g(.03,.24)),v=cote?s*(.30+g(.02,.22)):g(-.34,.34),a=g(tau),k=g(.05,.13);M.strand([[u-k*cos(a),.010,v-k*sin(a)],[u,.013+g(.006),v],[u+k*cos(a),.010,v+k*sin(a)]],()=>.0056,[0xecca78,0xc79a48,0xe0b860][i%3],0,3)}},{s:k9})
 F.ombres=(parent,nb,force=.42)=>{const g=new T.BufferGeometry(),P=[],K=[],I=[],n=4;for(let r=0;r<3;r++)for(let c=0;c<4;c++)for(let i=0;i<n;i++){const a=c*PI/2+PI/2*i/(n-1),e=[0,.16,.34][r],x=(c===0||c===3?1:-1),z=(c<2?1:-1);P.push(x*.80+cos(a)*e*(r?1:0),0,z*.74+sin(a)*e*(r?1:0));K.push(1,1,1,[1,.62,0][r])}
  const m=n*4;for(let r=0;r<2;r++)for(let i=0;i<m;i++){const a=r*m+i,b=r*m+(i+1)%m;I.push(a,b,a+m,b,b+m,a+m)}I.push(0,n,2*n,0,2*n,3*n);g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,4));g.setIndex(I)
  const o=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:0x2a1a24,vertexColors:true,transparent:true,opacity:force,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),nb);o.count=0;o.frustumCulled=false;o.renderOrder=1;parent.add(o);const M4=new T.Matrix4(),Q4=new T.Quaternion(),S4=V(),P4=V(),H4=V(0,1,0);o.poser=(i,x,y,z,h,w,d)=>{o.setMatrixAt(i,M4.compose(P4.set(x,y,z),Q4.setFromAxisAngle(H4,h),S4.set(w,1,d)))};return o}
 F.matiere=(abri=false)=>{const m=cityMaterial();if(layered&&abri){const avant=m.onBeforeCompile;m.onBeforeCompile=s=>{avant(s);s.uniforms.uAbri={value:1}}}return m}
 F.anneau=(p,on,fin=false)=>{const o=p?.shadow?.children?.find(o=>o.geometry?.type==='RingGeometry');if(!o)return;o.visible=on;if(fin&&!o.plein12){const g=o.geometry.parameters;o.plein12=o.geometry;o.geometry=new T.RingGeometry(g.outerRadius-(g.outerRadius-g.innerRadius)*.38,g.outerRadius,72)}else if(!fin&&o.plein12){o.geometry.dispose();o.geometry=o.plein12;delete o.plein12}}
 F.fondu=racine=>{const f={v:1,L:[],vers(but,d,vite=.16){f.v+=clamp(but-f.v,-d/vite,d/(vite*1.5));racine.visible=f.v>.12;return f.v},finit(){for(const [m,av,ap] of f.L){m.onBeforeRender=av;m.onAfterRender=ap}f.L.length=0;racine.visible=true}};if(R.software)return f
  const gl=R.getContext();racine.traverse(m=>{if(!m.isMesh)return;const av=m.onBeforeRender,ap=m.onAfterRender;f.L.push([m,av,ap]);m.onBeforeRender=function(...x){av.apply(this,x);if(f.v<.98){gl.enable(gl.SAMPLE_COVERAGE);gl.sampleCoverage(max(.20,f.v),false)}};m.onAfterRender=function(...x){if(f.v<.98)gl.disable(gl.SAMPLE_COVERAGE);ap.apply(this,x)}});return f}
 F.res=x=>({x,v:0})
 F.glisse=(s,but,w,d)=>{const e=Math.exp(-w*d),x=s.x-but,q=(s.v+w*x)*d;s.v=(s.v-w*q)*e;return s.x=but+(x+q)*e}
 if(typeof document==='object'&&document.addEventListener)for(const type of ['pointerdown','pointermove','pointerup','pointercancel'])document.addEventListener(type,e=>{
  const p=pastime;if(!p?.doigt||typeof paused!=='undefined'&&paused||sheet)return
  if(type==='pointerdown'){const b=e.target?.closest?.('button,a,input,dialog,#talk,#menu,.pan12f');if(b&&b.id!=='act'||e.button>0)return}
  if(p.doigt(type.slice(7),e)){e.stopImmediatePropagation();e.preventDefault()}},{capture:true,passive:false})
 let boite=null;const el9=(tag,cls,...L)=>{const e=document.createElement(tag);if(cls)e.className=cls;for(const x of L)if(x!==null&&x!==undefined)e.append(x);return e}
 F.el=el9
 F.dom=dom
 F.scene=()=>{if(!dom)return null;if(!boite){boite=el9('div');boite.id='foire12';document.body.append(boite)}return boite}
 F.ouvre=nom=>{const b=F.scene();if(!b)return null;b.replaceChildren();document.body.classList.add('foire12','jeu12-'+(F.nom=nom));return b}
 F.ferme=()=>{F.leve();boite?.replaceChildren();boite?.classList.remove('cliche12');if(dom)document.body.classList.remove('foire12','photo12','jeu12-'+F.nom)}
 const couleur=c=>'#'+c.toString(16).padStart(6,'0')
 F.couleur=couleur
 F.fanions=L=>{
  const b=F.scene();if(!b)return {maj(){},tour(){}};const o=el9('div','fanions12'),P=L.map(q=>{const n=el9('b','','0'),f=el9('div','fanion12'+(q.moi?' moi':''),el9('i'),el9('span','',q.nom),n);f.style.setProperty('--a',couleur(q.a));f.style.setProperty('--b',couleur(q.b));o.append(f);return {f,n,v:0}});b.append(o)
  return {o,maj(V){const m=max(...V);P.forEach((p,i)=>{if(p.v!==V[i]){p.v=V[i];p.n.textContent=F.nombre?F.nombre(V[i]):String(V[i]);p.f.classList.remove('saute');void p.f.offsetWidth;p.f.classList.add('saute')}p.f.classList.toggle('tete',V[i]===m&&m>0)})},tour(i){P.forEach((p,k)=>p.f.classList.toggle('tour',k===i))}}
 }
 let ligne=null,fin=0
 F.dit=(texte,qui='',dur=2.4)=>{const b=F.scene();if(!b){return}if(!ligne||!ligne.isConnected){ligne=el9('p','ligne12f');b.append(ligne)}ligne.replaceChildren(...(qui?[el9('b','',qui)]:[]),qui?' « '+texte+' »':texte);ligne.classList.remove('la');void ligne.offsetWidth;ligne.classList.add('la');fin=t+dur}
 F.tait=()=>{fin=0;ligne?.classList.remove('la')}
 let outil='doigt';F.outil=()=>typeof manette==='object'&&manette.actif?'manette':outil
 if(typeof document==='object'&&document.addEventListener){document.addEventListener('pointerdown',e=>{outil=e.pointerType==='mouse'?'souris':'doigt'},{capture:true,passive:true});document.addEventListener('keydown',e=>{if(e.isTrusted&&/^(Arrow|Key|Enter|Space)/.test(e.code||''))outil='touches'},{capture:true,passive:true})}
 F.consigne=(o,dur=2.4)=>{const s=o[F.outil()]??o.doigt;F.dit(s.replace('{A}',typeof manette==='object'?manette.bouton(0):'A'),'',dur)}
 listeners.push(name=>{if(name==='draw'&&ligne&&fin&&t>fin)F.tait()})
 F.titre=(grand,petit='',dur=2.2)=>{const b=F.scene();if(!b)return;const o=el9('div','titre12f',el9('strong','',grand),petit?el9('span','',petit):null);b.append(o);if(typeof later==='function')later(()=>o.remove(),dur*1000);return o}
 F.points=(texte,x,y,cls='')=>{const b=F.scene();if(!b)return;const o=el9('b','points12 '+cls,texte);o.style.left=clamp(x,50,innerWidth-50)+'px';o.style.top=clamp(y,90,innerHeight-60)+'px';b.append(o);if(typeof later==='function')later(()=>o.remove(),1500)}
 let pan=null
 F.leve=()=>{pan?.remove();pan=null}
 F.panneau=({titre,sous='',lignes=[],note='',lots=[],boutons=[],ecrit=String})=>{
  F.leve();const b=F.scene();if(!b)return null;for(const o of b.querySelectorAll('.titre12f'))o.remove();const L=el9('ol','rang12');lignes.forEach((q,i)=>{const r=el9('li',(q.moi?'moi':'')+(i<3?' p'+(i+1):''),el9('i','',String(i+1)),el9('span','',q.nom),el9('b','',ecrit(q.score)));r.style.setProperty('--i',i);if(q.a!==undefined)r.style.setProperty('--a',couleur(q.a));L.append(r)})
  pan=el9('div','pan12f',el9('strong','',titre),sous?el9('em','',sous):null,L);if(note)pan.append(el9('p','',note))
  for(const k of lots){const o=F.lots[k],c=document.createElement('canvas');const q=el9('div','lot12',c,el9('span','',el9('small','','Tu gagnes'),el9('b','',o.nom),o.dit));pan.append(q);if(o.forme)F.portrait(c,o.forme,o.vue)}
  const r=el9('div','boutons12');boutons.forEach(([texte,fn,cls],i)=>r.append(button(texte,fn,cls||(i?'':'gold'))));pan.append(r);b.append(pan);const p=pan;requestAnimationFrame?.(()=>p.classList.add('la'));if(typeof manette==='object'&&document.body.classList.contains('manette10'))r.firstChild?.focus?.({preventScroll:true});return pan
 }
 F.badaud=(M,x,y,z,h,o,s=1)=>M.at(x,y,z,h,()=>{const de=M.n,dos=sin(h)>.5;person(M,o);for(let v=de;v<M.n;v++){const j=v*4,p=M.point(M.J[j],M.J[j+1],M.J[j+2]),b=M.J[j+3];M.J[j]=p.x;M.J[j+1]=p.y;M.J[j+2]=p.z;M.J[j+3]=b===3?dos?9:3:b===2?2:0}},{s})
 F.portrait=(toile,forme,{rx=0,ry=.6,rz=0,zoom=.92,large=150,haut=150}={})=>{
  const g=toile?.getContext?.('2d');if(!g)return;const e=min(2,globalThis.devicePixelRatio||1),W=toile.width=large*e,H=toile.height=haut*e,M=new Mason();M.at(0,0,0,ry,()=>forme(M),{rx,rz})
  const P=M.P,K=M.K,N9=M.N;let x0=9e9,x1=-9e9,y0=9e9,y1=-9e9;for(let i=0;i<M.n;i++){x0=min(x0,P[i*3]);x1=max(x1,P[i*3]);y0=min(y0,P[i*3+1]);y1=max(y1,P[i*3+1])}
  const s=min(W/(x1-x0||1),H/(y1-y0||1))*zoom,X=i=>W/2-(P[i*3]-(x0+x1)/2)*s,Y=i=>H/2-(P[i*3+1]-(y0+y1)/2)*s,F9=[]
  for(let i=0;i<M.idx.length;i+=3){const [a,b,c]=[M.idx[i],M.idx[i+1],M.idx[i+2]],ax=X(a),ay=Y(a),q=(X(b)-ax)*(Y(c)-ay)-(X(c)-ax)*(Y(b)-ay);if(abs(q)<.05)continue;const nx=(N9[a*3]+N9[b*3]+N9[c*3])/3,ny=(N9[a*3+1]+N9[b*3+1]+N9[c*3+1])/3,nz=(N9[a*3+2]+N9[b*3+2]+N9[c*3+2])/3;if(nz>.35)continue;F9.push([(P[a*3+2]+P[b*3+2]+P[c*3+2])/3,a,b,c,clamp(.50+.34*ny-.30*nz+.24*nx,.30,1.16)])}
  F9.sort((p,q)=>q[0]-p[0]);g.clearRect(0,0,W,H);g.lineJoin='round';for(const [,a,b,c,l] of F9){const v=k=>{const x=clamp((K[a*3+k]+K[b*3+k]+K[c*3+k])/3*l);return Math.round(255*clamp(x<=.0031308?x*12.92:1.055*x**(1/2.4)-.055))},q=`rgb(${v(0)},${v(1)},${v(2)})`;g.fillStyle=g.strokeStyle=q;g.lineWidth=.8*e;g.beginPath();g.moveTo(X(a),Y(a));g.lineTo(X(b),Y(b));g.lineTo(X(c),Y(c));g.closePath();g.fill();g.stroke()}
 }
 if(typeof panes==='object')F.fiche=(body,cta,j,{options=()=>[],bouton='Commencer',lance,essai})=>{
  const J=F.jeux[j],n=E.niv[j]||0,refaire=()=>{const h=body.scrollTop;renderSheet();body.scrollTop=h},rang=el9('div','niv12');body.classList.add('fiche12f')
  J.niveaux.forEach((q,i)=>{const m=F.meilleur(j,i),b=button('',()=>{E.niv[j]=i;F.garder();tone(440+i*110,660+i*110,.12,'triangle',.06);refaire()},'niveau12'+(i===n?' on':''));b.setAttribute('aria-pressed',String(i===n));b.append(el9('i','',...Array.from({length:i+1},()=>el9('u'))),el9('strong','',q.nom),el9('span','',q.dit),el9('small','',m===null?'Pas encore essayé':'Ton record : '+J.ecrit(m)));rang.append(b)})
  const L=F.tableau(j,n).slice(0,7),ol=el9('ol','rang12');L.forEach((q,i)=>ol.append(el9('li',(q.moi?'moi':'')+(i<3?' p'+(i+1):''),el9('i','',String(i+1)),el9('span','',q.nom),el9('b','',J.ecrit(q.score)))))
  const R=Object.entries(F.lots).filter(([,o])=>o.jeu===j),gains=el9('div','gains12');for(const [k,o] of R){const eu=E.lots.includes(k),c=document.createElement('canvas'),mis=o.ou&&E.porte[o.ou]===k,b=button('',()=>{if(!eu)return;if(o.ou){E.porte[o.ou]=mis?null:k;F.garder();F.habille?.();refaire()}},'gain12'+(eu?' eu':'')+(mis?' mis':''));b.disabled=!eu||!o.ou;b.append(c,el9('strong','',o.nom),el9('small','',eu?o.ou?mis?'Porté':'À toi':'À toi':o.comment));gains.append(b);if(o.forme)F.portrait(c,o.forme,{large:96,haut:96,...o.vue})}
  body.replaceChildren(rang,...options(refaire),el9('h3','','Les meilleurs de la ville'),ol,...(R.length?[el9('h3','','À gagner'),gains]:[]))
  $('#sheetNote').textContent=E.paye[j+n]===jour()?'La prime du jour est déjà gagnée. Le plaisir, lui, reste entier.':'Première place du jour : '+F.primes[n]+' pièces.'
  cta.hidden=false;cta.disabled=false;cta.textContent=bouton;cta.onclick=()=>{closeSheet();lance(n)}
  if(essai){const b=button('S\u2019entraîner',()=>{closeSheet();essai(n)},'essai12');rang.after(b)}
 }
}
//@@ archerie.js
'use strict'
const archerie12={dessins:{},plumes:{},ordre:[],fleches:[],main:-.095,LONG:.98,max:84}
{
 const A=archerie12,N=26,C0=-.045
 const OR=0xf0b445,CORNE=0xf2e2bd,ENCRE=0x2a1d1c
 const courbe=(D,b)=>{const Y=new Float32Array(N+1),Z=new Float32Array(N+1),F=new Float32Array(N+1);let y=0,z=0;for(let i=0;i<=N;i++){const u=i/N,f=F[i]=D.repos(u)+b*u*(1.75-.75*u);if(i){const m=(f+F[i-1])/2;y+=cos(m)*D.S/N;z+=sin(m)*D.S/N}Y[i]=y;Z[i]=z}return {Y,Z,F}}
 const lis=(L,u)=>{const x=clamp(u)*N,i=min(N-1,floor(x));return mix(L[i],L[i+1],x-i)}
 const regler=D=>{const r=courbe(D,0),h=lis(r.Y,D.coche),z0=lis(r.Z,D.coche);D.vide=z0;D.fond=D.vide+D.allonge;D.table=Array.from({length:33},(_,i)=>{const zn=z0+D.allonge*i/32;let a=0,b=2.6;for(let k=0;k<22;k++){const m=(a+b)/2,q=courbe(D,m);hypot(lis(q.Y,D.coche),zn-lis(q.Z,D.coche))>h?a=m:b=m}return (a+b)/2})}
 const ploie=(D,e)=>courbe(D,e<=0?D.table[0]:lis2(D.table,e)),lis2=(L,e)=>{const x=clamp(e)*(L.length-1),i=min(L.length-2,floor(x));return mix(L[i],L[i+1],x-i)}
 const pose=(D,q,x,y,z,nx,ny,nz,o)=>{const s=y-C0,g=s<0?-1:1,u=abs(s)/D.S,k=min(1,u),f=lis(q.F,k),plus=(u-k)*D.S,c=cos(f),i=sin(f),Y=lis(q.Y,k)+plus*c-z*i,Z=lis(q.Z,k)+plus*i+z*c;o[0]=x;o[1]=C0+g*Y;o[2]=Z;o[3]=nx;o[4]=ny*c-g*nz*i;o[5]=g*ny*i+nz*c;return o}
 const sorti=[0,0,0,0,0,0]
 let fin=1;const pans=n=>max(6,Math.round(n*fin))
 const serre9=L=>{if(fin<1)return L;const O=[];for(let i=0;i<L.length-1;i++){const p=L[max(0,i-1)],q=L[i],r=L[i+1],s=L[min(L.length-1,i+2)];for(let k=0;k<4;k++){const x=k/4,m0=(r[0]-p[0])/2,m1=(s[0]-q[0])/2;O.push([(2*x**3-3*x*x+1)*q[0]+(x**3-2*x*x+x)*m0+(3*x*x-2*x**3)*r[0]+(x**3-x*x)*m1,mix(q[1],r[1],x)])}}O.push(L.at(-1));return O}
 const branches=(M,D,prof0,c,{n=12,sz=.60,couche=3}={},prof=serre9(prof0))=>M.lathe(0,C0,0,[...prof.slice().reverse().map(([r,u])=>[r,-u*D.S]),...prof.map(([r,u])=>[r,u*D.S])],c,couche,pans(n),{sz})
 const peins=(M,de,fn)=>{const k=new T.Color();for(let i=de;i<M.n;i++){const j=i*3,c=fn((M.P[j+1]-C0),M.P[j],M.P[j+2],M.N[j+2],M.N[j]);if(c!==null&&c!==undefined){k.setHex(c);M.K[j]=k.r;M.K[j+1]=k.g;M.K[j+2]=k.b}}}
 const bague=(M,s,r,c=OR,e=.012,n=12,sz=.74)=>M.lathe(0,C0+s,0,[[r*.92,-e],[r,-e*.55],[r*1.03,0],[r,e*.55],[r*.92,e]].filter((_,i)=>fin===1||i%2===0),c,0,pans(n),{sz})
 const poignee=(M,c,r=.029,tours=9)=>{
  tours=Math.round(tours*fin);const a=-.172,b=.012,L=[];for(let i=0;i<=tours*2;i++)L.push([r*(i%2?1.05:.97),a+(b-a)*i/(tours*2)-C0]);M.lathe(0,C0,0,L,c,9,pans(14),{sz:.80});for(const y of [a,b])bague(M,y-C0,r*1.18);M.box(-.020,.004,-.004,.034,.014,.036,CORNE,0)}
 const cornes=(M,D,c=CORNE,l=.052)=>{for(const g of [-1,1])M.at(0,C0+g*D.S*.985,0,0,()=>{M.lathe(0,0,0,[[.0125,-.030],[.0150,-.022],[.0135,.004],[.0105,.018],[0,l]],c,0,pans(9));M.lathe(0,-.014,0,[[.0150,-.005],[.0185,0],[.0150,.005]],OR,0,pans(9))},g<0?{rz:PI}:{})}
 const D9=(k,o)=>{A.dessins[k]={k,S:.78,coche:.985,allonge:.745,repos:u=>.37*u,...o};A.ordre.push(k);regler(A.dessins[k])}
 D9('if',{nom:'L\u2019Arc d\u2019if',dit:'Le bois d\u2019une vieille haie. Deux teintes, aucune dorure.',S:.82,bati(M,D){
  branches(M,D,[[.026,.10],[.0255,.26],[.0225,.48],[.0185,.70],[.0135,.90],[.0095,.985]],0x9a4f24,{n:14,sz:.80});peins(M,0,(s,x,z,nz)=>nz<-.18?0xefd49a:nz<.05?0xc98d50:0x9a4f24);poignee(M,0x2f6b46);cornes(M,D);for(const s of [-1,1])for(const u of [.30,.335,.37])bague(M,s*u*D.S,.0265-.004*(u-.3)*10,0x6a3318,.005)}})
 D9('corne',{nom:'La Corne de bélier',dit:'Court et nerveux. Ses bouts se recourbent comme deux cornes.',S:.70,allonge:.735,repos:u=>1.30*u-2.15*ease((u-.60)/.42),bati(M,D){
  branches(M,D,[[.030,.10],[.034,.22],[.035,.40],[.030,.58],[.021,.74],[.0155,.88],[.0125,.985]],0xb5302a,{n:14,sz:.46});peins(M,0,(s,x,z,nz)=>{const u=abs(s)/D.S;return u>.62?(floor(u*38)%2?0x4a3226:CORNE):nz>.62?0x3a2620:abs(x)<.0055&&nz<0?0xf4c65a:0xb5302a});poignee(M,0x3b2a26,.031);cornes(M,D,0x4a3226,.040);for(const s of [-1,1]){bague(M,s*.60*D.S,.032,OR,.012,14,.52);bague(M,s*.215*D.S,.037,OR,.010,14,.50)}}})
 D9('lierre',{nom:'Le Lierre',dit:'Une tige a grimpé dessus. Personne n\u2019a eu le c\u0153ur de l\u2019ôter.',S:.80,bati(M,D){
  branches(M,D,[[.0245,.10],[.024,.28],[.0215,.50],[.0175,.72],[.013,.90],[.009,.985]],0x8a6a3e,{n:12,sz:.84});poignee(M,0x6a4426);cornes(M,D,0xd9c08a);const g=dice(77)
  for(const s of [-1,1]){const P=[],de=fin<1?6:3;for(let i=0;i<=40;i++){const u=.21+.72*i/40,a=i*.52+(s<0?1.4:0),r=mix(.031,.016,(u-.2)/.75);P.push([r*sin(a),C0+s*u*D.S,r*.9*cos(a)])}M.strand(fin<1?P.filter((_,i)=>i%2===0):P,u=>.0062*(1-.45*u),0x5a7a34,0,fin<1?3:5)
   for(let i=2;i<40;i+=de){const [x,y,z]=P[i],a=i*.52+(s<0?1.4:0),q=.034*(1-.35*i/40)*g(.85,1.2),c=[0x3f8a3a,0x5aa646,0x2f7238][floor(g(3))];M.at(x*1.15,y,z*1.15,a,()=>{const L=[[0,-.35],[.62,-.55],[.95,-.05],[.50,.18],[.42,.62],[0,1.05],[-.42,.62],[-.50,.18],[-.95,-.05],[-.62,-.55]].map(([u,v])=>[u*q,v*q,.006+.18*q*abs(u)]);M.sheet(L,c,0)},{rz:s*(.5+g(-.4,.4)),rx:-.25});if(i%9===2)for(const k of [0,1,2])M.ball(x*1.5+.008*k,y+.012*k,z*1.5,.0082,.0082,.0082,0xf0b445,0,6)}}}})
 D9('lune',{nom:'La Lune claire',dit:'On l\u2019a peint une nuit sans dormir. Un croissant à chaque bout.',S:.76,repos:u=>.72*u-.72*ease((u-.64)/.40),bati(M,D){
  branches(M,D,[[.027,.10],[.029,.24],[.0285,.44],[.024,.64],[.0175,.82],[.0125,.985]],0x24357c,{n:14,sz:.52});peins(M,0,(s,x,z,nz)=>nz>.2?0x18224f:abs(s)/D.S>.86?0x3f57ad:null);poignee(M,0xdfe6f2,.030);const g=dice(31)
  for(const s of [-1,1]){M.at(0,C0+s*D.S*.985,0,0,()=>{const L=[];for(let i=0;i<=12;i++){const a=-2.2+4.4*i/12;L.push([.050*sin(a),.050-.050*cos(a)])}for(let i=0;i<12;i++){const [a,b]=[L[i],L[i+1]],w=x=>.0032+.017*sin(PI*clamp(x/12)),k=(q,x)=>{const r=hypot(q[0],q[1]-.050)||1;return [q[0]*(1-w(x)/r),.050+(q[1]-.050)*(1-w(x)/r)]},A1=k(a,i),B1=k(b,i+1);for(const f of [-.007,.007])M.sheet([[a[0],a[1],f],[b[0],b[1],f],[B1[0],B1[1],f],[A1[0],A1[1],f]],0xe9eef8,0,{glow:.18})}M.lathe(0,-.012,0,[[.0135,-.012],[.0175,0],[.0135,.010]],0xe9eef8,0,10)},s<0?{rz:PI}:{})
   for(let i=0;i<9;i++){const u=.24+.066*i,x=(i%2?1:-1)*g(.004,.013),q=g(.0055,.0095),y=C0+s*u*D.S;for(const k of [0,1])M.sheet([[x-q*(k?.28:1),y,-.0175],[x,y+q*(k?1:.28),-.0178],[x+q*(k?.28:1),y,-.0175],[x,y-q*(k?1:.28),-.0178]],0xf4f7ff,0,{glow:.45})}}}})
 D9('paon',{nom:'La Roue du paon',dit:'Trois plumes à chaque bout. Il ne passe pas inaperçu.',S:.78,bati(M,D){
  branches(M,D,[[.0255,.10],[.025,.28],[.0225,.50],[.018,.72],[.0135,.90],[.0095,.985]],0x11807e,{n:12,sz:.74});peins(M,0,(s,x,z,nz)=>{const u=abs(s)/D.S;return floor(u*24)%4===0&&u>.2?OR:nz<-.3?0x1fa39a:null});poignee(M,0x2b3f9c);cornes(M,D,OR,.030)
  for(const s of [-1,1])for(const k of [-1,0,1])M.at(k*.012,C0+s*D.S*.99,.004,0,()=>{const l=k?.150:.185,w=.026,P=(u,c)=>[c*w*sin(PI*clamp(.06+u*.90))**.7*(.45+.75*u),u*l,.012*sin(u*2.4)];for(const q of [-1,1])for(let i=0;i<6;i++)M.sheet([P(i/6,0),P(i/6,q),P((i+1)/6,q),P((i+1)/6,0)],i%2?0x1c9a72:0x2fb88a,0);for(const [r,c,z] of [[.0165,OR,.004],[.0115,0x19b5c2,.007],[.0066,0x233a9a,.010]])for(const f of [-1,1])M.lathe(0,l*.76,f*z+.012*sin(1.8),[[r,0],[0,.0006]],c,0,12,{rx:f*PI/2,sz:1.25});M.strand([[0,-.02,0],[0,l*.72,.012]],()=>.0032,0xf0e2b0,0,4)},{rz:(s<0?PI:0)+s*k*-.42})}})
 D9('soleil',{nom:'Le Grand soleil',dit:'Le plus bel arc de la ville. Il ne se vend pas : il se gagne.',S:.77,repos:u=>.95*u-1.25*ease((u-.62)/.42),bati(M,D){
  branches(M,D,[[.029,.12],[.032,.26],[.0315,.44],[.026,.62],[.0185,.80],[.0135,.985]],0xf5ab39,{n:14,sz:.50,couche:0});peins(M,0,(s,x,z,nz)=>{const u=abs(s)/D.S;return u>.30&&u<.80&&abs(x)<.010*(1-(u-.3))&&nz<-.2?0xc8342a:null});poignee(M,0xb02a26,.031)
  M.at(0,C0+.118,0,0,()=>{for(const f of [-1,1]){M.lathe(0,0,f*.020,[[.034,0],[.030,.007],[0,.011]],0xffd05c,0,18,{rx:f*PI/2});for(let i=0;i<12;i++){const a=i*tau/12,l=i%2?.066:.082,w=.010;M.sheet([[.034*sin(a)-w*cos(a),.034*cos(a)+w*sin(a),f*.020],[l*sin(a),l*cos(a),f*.022],[.034*sin(a)+w*cos(a),.034*cos(a)-w*sin(a),f*.020]],i%2?0xe8892a:0xf5ab39,0)}}})
  for(const s of [-1,1])M.at(0,C0+s*D.S*.98,0,0,()=>{for(const [k,l,c] of [[-1,.062,0xe8892a],[1,.062,0xe8892a],[0,.092,0xffd05c]])M.sheet([[-.013+k*.006,-.01,0],[k*.026-.004,l*.5,.004],[k*.030,l,0],[k*.012+.010,l*.42,-.004],[.013+k*.006,-.01,0]],c,0);M.lathe(0,-.012,0,[[.0145,-.012],[.0195,0],[.0145,.010]],0xf5ab39,0,10)},s<0?{rz:PI}:{});for(const s of [-1,1]){bague(M,s*.275*D.S,.034,0xb02a26,.007,14,.52);bague(M,s*.82*D.S,.0205,0xb02a26,.007,12,.60)}}})
 const droit=(D,leger)=>{const k=leger?'esquisse':'masse';if(!D[k]){const M=new Mason();fin=leger?.55:1;D.bati(M,D);fin=1;D[k]=M}return D[k]}
 for(const k of A.ordre)A.dessins[k].forme=(M,e=0,leger=false)=>{
  const D=A.dessins[k],G=droit(D,leger),q=ploie(D,e),n0=M.n,m=M.m,r=1/M.s;while(M.n+G.n+40>=M.cap)M.grow()
  for(let i=0;i<G.n;i++){const j=i*3,n=M.n++*3,[x,y,z,a,b,c]=pose(D,q,G.P[j],G.P[j+1],G.P[j+2],G.N[j],G.N[j+1],G.N[j+2],sorti);M.P[n]=m[0]*x+m[1]*y+m[2]*z+m[3];M.P[n+1]=m[4]*x+m[5]*y+m[6]*z+m[7];M.P[n+2]=m[8]*x+m[9]*y+m[10]*z+m[11];M.N[n]=(m[0]*a+m[1]*b+m[2]*c)*r;M.N[n+1]=(m[4]*a+m[5]*b+m[6]*c)*r;M.N[n+2]=(m[8]*a+m[9]*b+m[10]*c)*r;for(let l=0;l<3;l++){M.K[n+l]=G.K[j+l];M.U[n+l]=G.U[j+l]}M.F[n/3*2]=G.F[i*2];M.F[n/3*2+1]=G.F[i*2+1]}
  for(const i of G.idx)M.idx.push(i+n0);const h=lis(q.Y,D.coche),z=lis(q.Z,D.coche);M.strand([[0,C0+h,z],[0,C0-h,z]],()=>.0052,0xf6ead0,0,4)}
 const colle=s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n if(gl_Position.w>.02&&gl_Position.z<-gl_Position.w)gl_Position.z=-gl_Position.w*.99999;')}
 let tenue9=null,trait9=null;A.matiere=(trait=false)=>{if(!layered)return stoneWork??=cityMaterial();if(trait?trait9:tenue9)return trait?trait9:tenue9;const m=cityMaterial(),avant=m.onBeforeCompile;m.onBeforeCompile=s=>{avant(s);s.uniforms.uAbri={value:1};if(trait)colle(s)};if(trait)m.customProgramCacheKey=()=>'heaumebourg-trait';return trait?trait9=m:tenue9=m}
 const SC=A.fils=7,GARNI=[0,0,1,1,1,0,0],ZB=V(),XB=V(),YB=V(),Mb=new T.Matrix4()
 A.Arc=class{
  constructor(k,taille=1){
   const D=this.D=A.dessins[k]||A.dessins.if,G=droit(D,taille<1),M=new Mason();this.k=D.k;this.taille=taille;this.e=-1;this.choc=0;this.temps=9
   while(M.cap<=G.n+SC*5+4)M.grow();for(const c of 'PNKUF'){M[c].set(G[c].subarray(0,G.n*(c==='F'?2:3)))}M.n=G.n;M.idx=[...G.idx];this.n=G.n
   this.fil=M.n;for(let i=0;i<SC;i++){M.color(GARNI[i]?0xb8402f:0xf6ead0);for(let j=0;j<=4;j++)M.vert(0,0,0,0,0,1,j/4,i,0)}for(let i=0;i<SC-1;i++)for(let j=0;j<4;j++){const a=this.fil+i*5+j,b=a+5;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}
   this.P0=M.P.slice(0,G.n*3);this.N0=M.N.slice(0,G.n*3);this.g=new T.Group();this.m=M.build(this.g,{receive:false,material:A.matiere()});this.m.frustumCulled=false;this.m.geometry.attributes.position.setUsage?.(T.DynamicDrawUsage);this.m.geometry.attributes.normal.setUsage?.(T.DynamicDrawUsage)
   this.g.matrixAutoUpdate=false;this.g.userData.q='tir';town.add(this.g);this.coche=V();this.tire(0)
  }
  tire(e,d=0){
   this.temps+=d;const v=this.temps<.5?.030*this.choc*sin(this.temps*88)*Math.exp(-this.temps*9):0;if(abs(e-this.e)<.0015&&!v&&!this.v)return;this.e=e;this.v=v
   const D=this.D,q=ploie(D,e),P=this.m.geometry.attributes.position.array,N9=this.m.geometry.attributes.normal.array,P0=this.P0,N0=this.N0
   for(let i=0;i<this.n;i++){const j=i*3,o=pose(D,q,P0[j],P0[j+1],P0[j+2],N0[j],N0[j+1],N0[j+2],sorti);P[j]=o[0];P[j+1]=o[1];P[j+2]=o[2];N9[j]=o[3];N9[j+1]=o[4];N9[j+2]=o[5]}
   const h=lis(q.Y,D.coche),zt=lis(q.Z,D.coche),zn=(e>.004?D.vide+D.allonge*e:zt)+v;this.coche.set(0,0,zn);const L=[[C0+h,zt],[.092,mix(zn,zt,.092/(C0+h))],[.084,mix(zn,zt,.084/(C0+h))],[0,zn],[-.084,mix(zn,zt,.084/(h-C0))],[-.092,mix(zn,zt,.092/(h-C0))],[C0-h,zt]]
   for(let i=0;i<SC;i++)for(let j=0;j<=4;j++){const a=j*PI/2,r=GARNI[i]?.0068:.0046,o=(this.fil+i*5+j)*3;P[o]=r*sin(a);P[o+1]=L[i][0];P[o+2]=L[i][1]+r*cos(a);N9[o]=sin(a);N9[o+1]=0;N9[o+2]=cos(a)}
   this.m.geometry.attributes.position.needsUpdate=this.m.geometry.attributes.normal.needsUpdate=true
  }
  lache(){this.choc=clamp(this.e,.2,1);this.temps=0}
  vise(x,y,z,dx,dy,dz,penche=0){
   ZB.set(-dx,-dy,-dz).normalize();XB.set(ZB.z,0,-ZB.x).normalize();YB.crossVectors(ZB,XB);if(penche){const c=cos(penche),s=sin(penche),a=XB.x,b=XB.y,e=XB.z;XB.set(a*c+YB.x*s,b*c+YB.y*s,e*c+YB.z*s);YB.set(YB.x*c-a*s,YB.y*c-b*s,YB.z*c-e*s)}
   Mb.makeBasis(XB,YB,ZB);Mb.scale(ZB.setScalar(this.taille));Mb.setPosition(x,y,z);this.g.matrix.copy(Mb);this.g.matrixWorldNeedsUpdate=true
  }
  point(o,y,z){return o.set(0,y,z).applyMatrix4(this.g.matrix)}
  finit(){town.remove(this.g);this.m.geometry.dispose()}
 }
 const long3=(x,y,z)=>hypot(x,y,z)||1,uni3=v=>{const l=long3(...v);return v.map(x=>x/l)},vec3=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]]
 const lame9=(M,P,N,ra,rb,c,{a0=0,a1=tau,nu=9,nv=14,plein=true}={})=>{const U=plein?[0,.05,.13,.26,.5,.74,.87,.95,1]:[0,.07,.2,.4,.6,.8,.93,1],E=plein?[0,.70,.95,1.02,1,1.02,.99,.74,0]:[.93,1,1,1,1,1,1.03,.95],K=plein?[.5,.62,.9,1,1,1,.96,.7,.5]:[.55,.95,1,1,1,1,1,.6]
  M.patch((x,v,i,j)=>{const u=U[i],p=P(u),q0=P(max(0,u-.03)),q1=P(min(1,u+.03)),t9=uni3(q1.map((w,k)=>w-q0[k])),n0=N(u),d=n0[0]*t9[0]+n0[1]*t9[1]+n0[2]*t9[2],n=uni3(n0.map((w,k)=>w-d*t9[k])),b=vec3(t9,n),w=a0+(a1-a0)*v,bord=!plein&&(j===0||j===nv)?.94:1,A9=ra(u)*E[i]*cos(w)*bord,B9=rb(u)*E[i]*sin(w)*bord;return [p[0]+n[0]*A9+b[0]*B9,p[1]+n[1]*A9+b[1]*B9,p[2]+n[2]*A9+b[2]*B9,K[i]*(bord<1?.6:1)]},U.length-1,nv,c,{out:P(.5)})}
 const ligne3=(...L)=>u=>{const x=clamp(u)*(L.length-1),i=min(L.length-2,floor(x)),k=x-i,a=L[max(0,i-1)],b=L[i],c=L[i+1],d=L[min(L.length-1,i+2)];return b.map((_,m)=>.5*(2*b[m]+(c[m]-a[m])*k+(2*a[m]-5*b[m]+4*c[m]-d[m])*k*k+(3*b[m]-a[m]-3*c[m]+d[m])*k*k*k))}
 const versY=d=>{const [x,y,z]=uni3(d);return [atan2(x,z),Math.acos(clamp(y,-1,1))]}
 const manche9=(M,W,d,k)=>{const h=hue,[ry,rx]=versY(d);M.at(...W,ry,()=>{M.tube([[.050,-.030,.5],[.060,-.012],[.067,.010],[.070,.034],[.062,.040,.6]],h.metal,{n:26});M.tube([[.058,.026,.6],[.068,.044],[.082,.080],[.102,.128],[.113,.150],[.106,.153,.6],[.080,.100,.45]],h.trim,{n:28}).hoop(.112,.151,.0085,h.brass,{n:28});M.hoop(.071,.030,.0055,h.brass,{n:26});for(let i=0;i<7;i++){const a=i/7*tau+.3;M.stud(.079*sin(a),.074,-.079*cos(a),.0070,h.gold,.7,8)}
   M.tube([[.060,.095,.4],[.072,.112],[.080,.200],[.084,.330],[.083,.560],[.082,1.05]],h.metal,{n:26,ridge:.010,rw:.3});M.tube([[.084,.205,.7],[.091,.213],[.092,.244],[.085,.252,.7]],h.trim,{n:26})},{rx,s:k})}
 const tient9=M=>{const h=hue,tour=(y,R)=>f=>[-R*sin(f),y,R*cos(f)],arc=(y,R,f0,f1)=>u=>tour(y,R)(mix(f0,f1,u)),dehors=(f0,f1)=>u=>{const f=mix(f0,f1,u);return [-sin(f),0,cos(f)]};M.on('fistL')
  for(let i=0;i<4;i++){const y=.053-i*.0372,g=[1,1.05,1.02,.92][i],R=.0465,L=[[1.18,2.36,h.metal],[2.24,3.42,h.trim],[3.30,4.40*(i===3?.97:1),h.metal]];for(const [f0,f1,c] of L)lame9(M,arc(y,R,f0,f1),dehors(f0,f1),()=>.0172*g,()=>.0186*g,c,{nv:12});const q=tour(y,.0665)(1.20);M.stud(...q,.0088,h.gold,.9,8)}
  const W=[-.082,-.014,.146],P=ligne3([.006,-.003,.052],[-.034,-.006,.094],W),N=()=>[-.80,.34,-.22];lame9(M,P,N,u=>mix(.040,.050,u),u=>mix(.074,.056,u),h.leather,{nv:16})
  const dos=ligne3([-.048,-.002,.006],[-.054,-.004,.052],[-.068,-.010,.100],[-.086,-.014,.142]);lame9(M,u=>dos(.02+.55*u),N,()=>.030,()=>.076,h.metal,{a0:-1.45,a1:1.45,plein:false,nv:14});lame9(M,u=>dos(.42+.56*u),N,()=>.036,u=>mix(.074,.062,u),h.trim,{a0:-1.55,a1:1.55,plein:false,nv:14})
  lame9(M,ligne3([-.006,.050,.100],[.026,.052,.080],[.047,.050,.046]),()=>[.72,.60,.34],u=>mix(.021,.018,u),()=>.021,h.trim,{nv:12});lame9(M,ligne3([.044,.050,.054],[.056,.044,.022],[.054,.034,-.012]),()=>[.92,.36,.10],u=>mix(.0180,.0155,u),()=>.0195,h.metal,{nv:12})
  manche9(M,W,[-.56,-.10,.82],1)}
 const tire9=M=>{const h=hue;M.on('fistR');for(const [i,y] of [[0,.0345],[1,-.0345],[2,-.0705],[3,-.1040]]){const petit=i===3,k=petit?.90:1,C9=petit?ligne3([.086,y*.88,.078],[.084,y*.95,.034],[.062,y,.004],[.036,y,.014],[.026,y+.002,.048],[.040,y+.004,.070]):ligne3([.086,y*.84,.080],[.086,y*.92,.030],[.058,y,-.014],[.022,y,-.0300],[-.0140,y,-.0230],[-.0290,y,.0040],[-.0240,y,.0260]),dehors=u=>{const p=C9(u);return [p[0]-.018,0,p[2]-.034]}
   for(const [de,a9,c,r] of [[0,.42,h.trim,.0182],[.35,.70,h.metal,.0174],[.63,1,h.trim,.0162]])lame9(M,u=>C9(mix(de,a9,u)),u=>dehors(mix(de,a9,u)),()=>r*k,()=>(r+.0010)*k,c,{nv:12});const K=C9(.02);M.stud(K[0]+.017,K[1],K[2]-.012,.0088,h.gold,.9,8)}
  const W=[.092,-.046,.206],P=ligne3([.070,-.030,.070],[.082,-.036,.130],W),N=()=>[.92,.14,-.10];lame9(M,P,N,u=>mix(.034,.046,u),u=>mix(.078,.055,u),h.leather,{nv:16});const dos=ligne3([.092,-.028,.062],[.104,-.032,.108],[.112,-.038,.152],[.108,-.044,.196]);lame9(M,u=>dos(.02+.55*u),N,()=>.022,()=>.082,h.metal,{a0:-1.5,a1:1.5,plein:false,nv:14});lame9(M,u=>dos(.42+.56*u),N,()=>.029,u=>mix(.078,.062,u),h.trim,{a0:-1.55,a1:1.55,plein:false,nv:14})
  {const P9=ligne3([.074,.034,.150],[.058,.040,.112],[.040,.032,.086],[.016,.014,.074],[-.002,.000,.070]);for(const [de,a9,c,r] of [[0,.60,h.trim,.0195],[.50,1,h.metal,.0176]])lame9(M,u=>P9(mix(de,a9,u)),()=>[-.25,.90,.34],()=>r,()=>r+.0012,c,{nv:12})}
  manche9(M,W,[.05,-.30,.95],1)}
 A.gantelets=k=>{const M=new Smith();(k==='tient'?tient9:tire9)(M);return M.suitGeometry()}
 const NUES={tient:{gauche:true,geste:'manche',paume:[.87,0,.50],bras:[-.50,-.17,.85]},tire:{gauche:false,geste:'crochet',paume:[-1,0,-.10],bras:[.12,-.27,.955]}};let nu9=null
 const avantBras=()=>{if(nu9)return nu9;const g=new T.LatheGeometry([[.001,-.046],[.034,-.042],[.054,-.028],[.0655,-.006],[.0690,.020],[.0740,.070],[.0830,.150],[.0905,.250],[.0935,.360],[.0915,.500],[.0880,.700],[.0880,1.10]].map(([r,y])=>new T.Vector2(r,y)),28);g.setAttribute('color',new T.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));return nu9=g}
 A.nues=(p,nom,peau,cuir)=>{const H=typeof mains27==='object'?mains27:null,fin=typeof paumes27==='object'?paumes27.fin:0;if(!H?.faire||!H.empoigner||!p?.nippes||p.nippes.gants||!H.pret(fin))return null
  const q9=NUES[nom],f=q9.gauche?-1:1,g=new T.Group(),m=H.faire(q9.gauche,peau,fin),c=H.creux[q9.geste],Q=new T.Quaternion(),b=new T.Group(),b9=new T.Mesh(avantBras(),peau),lien=typeof gantelet27==='object'?gantelet27.bracelet(p):null
  H.empoigner(f,V(0,1,0),V(...q9.paume).normalize(),0,Q);m.quaternion.copy(Q);m.position.set(-c[0]*f,-c[1],-c[2]).applyQuaternion(Q);H.plier(m,q9.geste);b.position.set(0,.138,-.002).applyQuaternion(Q).add(m.position);b.quaternion.setFromUnitVectors(V(0,1,0),V(...q9.bras).normalize());b.add(b9);if(lien){lien.material=cuir;b.add(lien)}g.add(m,b);g.main=m;return g}
 const loupe9={value:1},contre=m=>{const avant=m.onBeforeCompile,k0=m.customProgramCacheKey;m.customProgramCacheKey=()=>(k0?.call(m)||'')+'-vue12';m.onBeforeCompile=s=>{avant?.(s);s.uniforms.uLoupe12=loupe9;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uLoupe12;').replace('#include <project_vertex>','#include <project_vertex>\n gl_Position.xy*=uLoupe12;gl_Position.z=-gl_Position.w+(gl_Position.z+gl_Position.w)*.05;')};return m}
 const mains9=new Map();let bois9=null;A.loupe=loupe9
 A.Vue=class{
  constructor(k,plume,corps){
   this.g=new T.Group();this.g.userData.q='tir';this.g.userData.vivant=true;this.g.matrixAutoUpdate=false;this.g.visible=false;world.add(this.g)
   const arc=this.arc=new A.Arc(k);town.remove(arc.g);this.g.add(arc.g);bois9??=contre(layered?(()=>{const m=cityMaterial(),av=m.onBeforeCompile;m.onBeforeCompile=s=>{av(s);s.uniforms.uAbri={value:1}};return m})():cityMaterial());arc.m.material=bois9;arc.m.castShadow=false;for(let i=0;i<arc.n;i++)arc.P0[i*3]*=1.22
   const p9=A.plumes[plume]||A.plumes.ecarlate;this.f=new T.Group();this.g.add(this.f);const pl=c=>contre(new T.MeshLambertMaterial({vertexColors:true,color:c}));this.pl=[pl(p9.a),pl(p9.b)]
   for(const [g,m] of [[futBois(),bois9],[vane([0,tau/3]),this.pl[0]],[vane([-tau/3]),this.pl[1]]])this.f.add(new T.Mesh(g,m))
   let u=null;corps?.root.traverse(m=>{if(!u&&m.isMesh&&m.material?.userData?.suit)u=m.material.userData});this.peau=typeof suitMaterial==='function'&&!R.software?contre(suitMaterial(u?{palette:u.palette,motif:u.motif}:undefined)):new T.MeshLambertMaterial({color:0x8fa6c8})
   this.chair=corps?.nippes&&corps.skinMat&&!R.software?(()=>{const m=new T.MeshPhongMaterial({color:corps.skinMat.color.getHex(),vertexColors:true,specular:0});m.customProgramCacheKey=()=>'peau';m.onBeforeCompile=s=>teint.eclairer(s);return contre(m)})():null
   for(const n of ['tient','tire']){let v=this.chair&&A.nues(corps,n,this.chair,this.peau);if(!v){let g=mains9.get(n);if(!g)mains9.set(n,g=A.gantelets(n));v=new T.Mesh(g,this.peau)}this[n]=v;this.g.add(v)}
   this.g.traverse(m=>{if(m.isMesh){m.frustumCulled=false;m.castShadow=false;m.receiveShadow=false;m.renderOrder=20}});this.k=0;this.x={T:null}}
  pose({k,e,d,fov,aspect,mx=0,my=0,fleche=true,prend=1}){
   const o=ease(clamp(k));this.g.visible=k>.004;if(!this.g.visible)return;const s9=clamp((aspect-.5)/.8),V9=mix(74,52,s9);loupe9.value=Math.tan(fov*PI/360)/Math.tan(V9*PI/360)
   const S9=mix(.88,1.0,s9),D9=this.arc.D,penche=mix(.34,.62,s9),zN=-mix(.64,.60,s9),x0=mix(-.034,-.078,s9)+mx,y0=mix(-.275,-.256,s9)+my-.70*(1-o)-.020*(1-e);this.arc.tire(e,d)
   const L=D9.vide+D9.allonge,z0=zN-L*S9
   this.arc.taille=S9;const M4=this.M4??=new T.Matrix4(),E4=this.E4??=new T.Euler(),Q4=this.Q4??=new T.Quaternion(),v=this.v??=V(),q=this.q??=V();E4.set(-.62*(1-o),.10*(1-o),penche+.35*(1-o));Q4.setFromEuler(E4);M4.compose(v.set(x0,y0,z0),Q4,q.setScalar(S9));this.arc.g.matrix.copy(M4);this.arc.g.matrixWorldNeedsUpdate=true
   const zc=this.arc.coche.z;if(prend>=.98)this.recul=zc
   for(const [m,y,z] of [[this.tient,A.main,0],[this.tire,0,prend<.98?mix((this.recul??zc)+.10,zc,prend):zc]]){m.matrixAutoUpdate=false;m.matrix.copy(M4).multiply((this.M6??=new T.Matrix4()).makeTranslation(prend<1&&m===this.tire?.10*(1-prend):0,y+(prend<1&&m===this.tire?-.12*(1-prend):0),z));m.matrixWorldNeedsUpdate=true}
   if(this.tire.main)mains27.plier(this.tire.main,prend>.5?'crochet':'ouvre',1-Math.exp(-d*22))
   this.f.visible=fleche;this.f.matrixAutoUpdate=false;this.f.matrix.copy(M4).multiply(this.M6.makeTranslation(0,0,zc-L9));this.f.matrixWorldNeedsUpdate=true}
  suis(cam){cam.updateMatrixWorld();this.g.matrix.copy(cam.matrixWorld);this.g.matrixWorldNeedsUpdate=true}
  finit(){world.remove(this.g);this.arc.m.geometry.dispose();for(const v of [this.tient,this.tire])v.main?.skeleton.dispose();for(const m of [...this.pl,this.peau,this.chair])m?.dispose();for(const m of this.f.children)m.geometry.dispose()}
 }
 const PL=(k,nom,a,b)=>A.plumes[k]={k,nom,a,b}
 PL('ecarlate','Écarlate',0xe0342c,0xfff0d2);PL('azur','Azur',0x2f6fd6,0xf6f0e2);PL('safran','Safran',0xf5b52e,0x7a3a1c);PL('menthe','Menthe',0x35b58a,0xfdf4dc);PL('prune','Prune',0x8a3fa8,0xf3d9f0);PL('neige','Neige',0xf7f4ec,0xc8342a)
 let bois=null,plume=null,coq=null,eclats=null;const L9=A.LONG,I4=new T.Matrix4(),nul=new T.Matrix4().makeScale(0,0,0),kc=new T.Color(),DB=V(),PB=V(),QB=new T.Quaternion()
 const futBois=()=>{const M=new Mason();M.lathe(0,0,L9*.5,[[.0140,-L9*.5+.055],[.0152,-L9*.2],[.0152,L9*.2],[.0130,L9*.5]],0xd9ab6c,3,10,{rx:PI/2});M.lathe(0,0,.058,[[0,-.058],[.0085,-.040],[.0205,-.006],[.0150,.006],[.0165,.026]],0x9aa9bd,0,8,{rx:PI/2});M.lathe(0,0,L9-.006,[[.0118,-.020],[.0165,-.014],[.0160,.010],[.0085,.016]],0xfff1d0,0,7,{rx:PI/2});for(const z of [.090,L9-.235,L9-.045])M.lathe(0,0,z,[[.0132,-.012],[.0165,0],[.0132,.012]],0xb8402f,9,7,{rx:PI/2});return M.geometry()}
 const vane=liste=>{const g=new T.BufferGeometry(),P=[],N9=[],K=[],I=[],n=10;for(const a of liste){const s=sin(a),c=cos(a);for(const f of [1,-1]){const o=P.length/3;for(let i=0;i<=n;i++){const u=i/n,h=.073*(u<.70?sin(PI/2*u/.70)**.75:1-.12*(u-.70)/.30)*(i===4?.86:1),z=L9-.238+.182*u;for(const [v,k] of [[0,.58],[.45,.90],[1,1.05]]){const r=.0105+h*v;P.push(s*r,c*r,z+.036*v*(1-.30*u));N9.push(c*f,-s*f,.12);const e=k*(i%2?1:.80);K.push(e,e,e)}}for(let i=0;i<n;i++)for(const j of [0,1]){const q=o+i*3+j,r=q+3;f>0?I.push(q,q+1,r,q+1,r+1,r):I.push(q,r,q+1,q+1,r,r+1)}}}g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N9,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I);return g}
 const fendu=()=>{const M=new Mason();for(let i=0;i<4;i++){const a=i*PI/2+.4,s=sin(a),c=cos(a);M.strand(Array.from({length:8},(_,j)=>{const u=j/7,r=.010+.105*u*u*(i%2?1:.78);return [s*r,c*r,L9*.42+L9*.50*u*(1-.10*u*(i%2))]}),u=>.0095*(1-.55*u),i%2?0xe6bd80:0xc58f50,0,5)}M.lathe(0,0,L9*.41,[[.014,-.012],[.019,0],[.014,.012]],0xb8402f,9,7,{rx:PI/2});return M.geometry()}
 A.poser=()=>{
  if(bois)return;const m=(g,mt,n)=>{const o=new T.InstancedMesh(g,mt,n);o.count=0;o.frustumCulled=false;o.castShadow=false;o.userData.q='tir';town.add(o);return o};bois=m(futBois(),A.matiere(true),A.max);const mt=new T.MeshLambertMaterial({vertexColors:true});if(layered){mt.onBeforeCompile=colle;mt.customProgramCacheKey=()=>'plume12'}
  plume=m(vane([0,tau/3]),mt,A.max);coq=m(vane([-tau/3]),mt,A.max);eclats=m(fendu(),A.matiere(),6);for(const o of [plume,coq])o.setColorAt(0,kc.setHex(0xffffff));A.m={bois,plume,coq,eclats}
 }
 A.neuve=(k='ecarlate',e=1)=>{A.poser();const L=A.fleches;if(L.length>=A.max-1){const i=L.findIndex(f=>f.etat==='plantee');L.splice(max(0,i),1)}const f={k,e,x:0,y:-50,z:0,dx:-1,dy:0,dz:0,t:9,amp:0,o:null,etat:'corde',roule:Math.random()*tau,fendue:false};L.push(f);return f}
 A.ote=f=>{const i=A.fleches.indexOf(f);if(i>=0)A.fleches.splice(i,1)}
 A.vide=()=>{A.fleches.length=0;if(bois){bois.count=plume.count=coq.count=eclats.count=0}}
 A.lieu=(f,p,q)=>{p.set(f.x,f.y,f.z);q.set(f.dx,f.dy,f.dz);if(f.o){f.o.updateWorldMatrix(true,false);I4.copy(town.matrixWorld).invert().multiply(f.o.matrixWorld);p.applyMatrix4(I4);q.transformDirection(I4)}return f}
 A.trace=d=>{
  if(!bois)return;let n=0,e=0
  for(const f of A.fleches){
   f.t+=d;A.lieu(f,PB,DB);ZB.copy(DB).negate();XB.set(ZB.z,0,-ZB.x);if(XB.lengthSq()<1e-6)XB.set(1,0,0);XB.normalize();YB.crossVectors(ZB,XB)
   if(f.amp&&f.t<1.1){const w=f.amp*sin(f.t*74)*Math.exp(-f.t*6.5);ZB.addScaledVector(YB,w).addScaledVector(XB,w*.35).normalize();XB.crossVectors(YB,ZB).normalize();YB.crossVectors(ZB,XB)}
   if(f.etat==='vol')f.roule+=d*16;I4.makeBasis(XB,YB,ZB);I4.multiply(Mb.makeRotationZ(f.roule));I4.scale(ZB.setScalar(f.e));I4.setPosition(PB)
   if(f.fendue){if(e<6){eclats.setMatrixAt(e++,I4)}bois.setMatrixAt(n,nul);plume.setMatrixAt(n,nul);coq.setMatrixAt(n,nul)}else{bois.setMatrixAt(n,I4);plume.setMatrixAt(n,I4);coq.setMatrixAt(n,I4)}
   const p=A.plumes[f.k]||A.plumes.ecarlate;plume.setColorAt(n,kc.setHex(p.a));coq.setColorAt(n,kc.setHex(p.b));n++
  }
  bois.count=plume.count=coq.count=n;eclats.count=e;for(const o of [bois,plume,coq,eclats])o.instanceMatrix.needsUpdate=true;if(plume.instanceColor)plume.instanceColor.needsUpdate=coq.instanceColor.needsUpdate=true
 }
}
//@@ butte.js
'use strict'
const butte12={
 pas:{x:-51.15,z:57.7},
 paillons:[{x:-62.6,z:54.5,r:.80,pas:12,h:1.16},{x:-70.2,z:61.3,r:.74,pas:20,h:1.12},{x:-79.4,z:54.7,r:.72,pas:30,h:1.14},{x:-89.6,z:60.3,r:.72,pas:40,h:1.14}],
 anneaux:[[.24,10],[.44,8],[.63,6],[.82,4],[1.02,2]],
 roue:{x:-66.3,z:57.9,h:2.12,R:1.08,r:.33,a:0,w:.9},
 rail:{x:-74.4,z0:49.9,z1:64.9,h:.30,s:1.3},
 lanceur:{x:-64.2,z:61.4},
 cloche:{x:-93.6,z:55.1,h:2.62,r:.62,a:0,va:0},
 mats:[[-57.6,60.35,3.5,1.55,.46,0x2f8f6a,0xf6ead0],[-59.4,52.7,3.7,1.55,.46,0xc8342a,0xf6ead0]],
 vent:{h:0,f:.4,vu:.4},
 bati:false,mobiles:[],drapeaux:[]
}
{
 const B=butte12,sol=(x,z)=>lande.sol(x,z),PAILLE=0xe2c57c,PAILLE2=0xc99f4e,CREME=0xf8efdb,ROUGE=0xc8342a,BLEU=0x2b5cad,OR=0xf4c234,LAITON=0xf0b445,BRONZE=0xb9803a,VERT=0x2f7d52,CHENE=0x6b4529
 const face=(x,z)=>atan2(B.pas.x-x,B.pas.z-z)+PI
 B.face=face
 const galette=(M,r,e=.20)=>{
  const n=36,rangs=6;M.lathe(0,0,0,[[0,-e*.5],[r*.985,-e*.5],[r*1.02,-e*.32],[r*1.035,0],[r*1.02,e*.32],[r*.97,e*.5],[0,e*.5]],PAILLE,9,n,{rx:PI/2})
  for(let i=0;i<2;i++){const q=r*(1-i/rangs)-.02;if(q>.05)M.lathe(0,0,e*.5+.004,[[q-.052,-.012],[q-.026,.020],[q,-.012]],i%2?PAILLE:PAILLE2,9,max(12,n-i*3),{rx:PI/2})}
  for(const v of [-.62,0,.62])M.lathe(0,0,v*e*.52,[[r*1.028,-.013],[r*1.052,0],[r*1.028,.013]],PAILLE2,9,n,{rx:PI/2})
  for(let i=0;i<14;i++){const a=i*tau/14+.2;M.box(r*1.045*sin(a),r*1.045*cos(a),0,.030,.022,e*.98,0x9a6a34,9,{rz:-a})}
 }
 const toile=(M,r,L=B.anneaux,C=[OR,BLEU,CREME,ROUGE,CREME],z=-.105,n=42,g=null)=>{
  const de=M.n,Z=z-.0035*L.length;for(let i=L.length-1;i>=0;i--){const q=min(1,L[i][0])*r,o=i?L[i-1][0]*r-.004:0;M.at(0,0,Z,0,()=>M.lathe(0,0,0,o?[[q,0],[mix(q,o,.5),.0005],[o,.001]]:[[q,0],[q*.45,.0005],[0,.001]],C[i],9,n,{rx:-PI/2}))}
  for(let i=0;i<L.length-1;i++){const q=L[i][0]*r;M.at(0,0,Z-.0015,0,()=>M.lathe(0,0,0,[[q-.0065,0],[q+.0065,.0008]],0x3b2417,0,n,{rx:-PI/2}))}
  M.glaze(de,(x,y,w)=>1-.13*(.5+.5*sin(x*7.3+y*9.1+w*6.7))*(.5+.5*sin(y*17.3-w*13.9+x*11.1)))
  if(!g)return;const trou=(x,y,e)=>M.at(x,y,Z-.0026,0,()=>M.lathe(0,0,0,[[e,0],[0,.0005]],0x24160e,0,7,{rx:-PI/2}))
  for(let i=0;i<20;i++){const a=g(tau),d=r*.60*sqrt(g())*g(.35,1);trou(d*sin(a),d*cos(a),g(.0055,.0095))}
  {const a=g(tau),d=r*g(.66,.74),X=d*sin(a),Y=d*cos(a),e=r*.115,k=g(-.5,.5);M.at(X,Y,Z-.0030,0,()=>{M.sheet([[e,-e*.86,0],[-e*.94,-e,0],[-e,e*.90,0],[e*.92,e,0]],0xd9c39a,9,{single:true});for(let j=0;j<4;j++)for(let i=0;i<4;i++){const u=(i-1.5)*e*.52,[x,y]=[[u,e],[e,u],[u,-e],[-e,u]][j];M.box(x,y,-.002,j%2?e*.34:.0055,j%2?.0055:e*.34,.003,0x6a4426,0,{skip:'b'})}},{rz:k})}
 }
 const brins=(M,r,g,n=16)=>{for(let i=0;i<n;i++){const a=g(tau),q=r*1.03,l=g(.05,.13),s=sin(a),c=cos(a),t=g(-.5,.5);M.strand([[q*s,q*c,g(-.06,.06)],[(q+l)*s+t*.05*c,(q+l)*c-t*.05*s,g(-.10,.08)]],u=>.007*(1-.6*u),i%3?PAILLE:0xf0dda0,0,3)}}
 const chevalet=(M,h,r,pied)=>{
  for(const s of [-1,1]){const x=s*(r*.62+.10),y0=pied(x*1.22,-.02);M.strand([[x*.34,r*.98,.20],[x*1.22,y0-.08,-.02]],()=>.050,CHENE,3,7)}
  {const y0=pied(0,1.02);M.strand([[0,r*.92,.22],[0,y0-.08,1.02]],()=>.046,CHENE,3,7)}
  M.box(0,-r-.055,.04,r*1.72,.085,.30,0x7d5230,3);for(const s of [-1,1])M.cyl(s*r*.76,-r-.03,-.12,.022,.022,.10,iron,0,6,{rx:PI/2});M.lathe(0,r*.98+.03,.20,[[.075,-.05],[.085,0],[.075,.05]],iron,0,9,{rz:PI/2})
 }
 const romain=n=>'X'.repeat(floor(n/10))+(n%10?'I'.repeat(n%10):''),planchette=(M,x,y,z,n)=>M.at(x,y,z,.18,()=>{M.box(0,-.10,.02,.055,.62,.05,CHENE,3);M.box(0,.22,0,.62,.27,.045,0xb98a52,11);const T9=romain(n),w=.088,x0=(T9.length-1)*w/2;[...T9].forEach((c,i)=>{const X=x0-i*w;if(c==='X')for(const s of [-1,1])M.box(X,.22,-.026,.018,.17,.008,0x3b2417,0,{rz:s*.42,skip:'b'});else M.box(X,.22,-.026,.018,.165,.008,0x3b2417,0,{skip:'b'})})})
 const pantin=(M,c,k)=>{
  M.box(0,.10,0,.80,.09,.42,0x8a5a34,3);for(const s of [-1,1])for(const f of [-1,1])M.cyl(s*.28,.07,f*.20,.095,.095,.05,CHENE,3,11,{rx:PI/2});M.cyl(0,.62,0,.036,.042,1.02,CHENE,3,7)
  M.box(0,1.16,.01,1.02,.062,.062,CHENE,3);for(const s of [-1,1]){M.strand([[s*.16,1.17,0],[s*.34,1.16,.0],[s*.49,1.12,-.02]],[.115,.100,.082],c,9,9);for(let i=0;i<5;i++)M.strand([[s*.49,1.12,-.02],[s*(.60+.02*(i%2)),1.05+.045*i-.05,-.05+.03*(i%3)]],()=>.012,PAILLE,0,3)}
  M.lathe(0,.62,0,[[.16,0],[.255,.05],[.285,.20],[.250,.40],[.235,.52],[.16,.62]],c,9,16,{sz:.82,fade:.8});M.lathe(0,.77,0,[[.268,-.022],[.285,0],[.268,.022]],0x5a3320,9,16,{sz:.84});for(let i=0;i<9;i++){const a=i*tau/9;M.strand([[.20*sin(a),.65,.17*cos(a)],[.255*sin(a),.50+.03*(i%2),.215*cos(a)]],()=>.014,PAILLE,0,3)}
  M.at(0,.96,-.236,0,()=>{M.lathe(0,0,0,[[.215,0],[0,.004]],CREME,9,32,{rx:-PI/2});M.lathe(0,0,-.004,[[.144,0],[0,.003]],ROUGE,9,28,{rx:-PI/2});M.lathe(0,0,-.008,[[.073,0],[0,.003]],OR,9,20,{rx:-PI/2})})
  M.ball(0,1.46,0,.212,.222,.205,0xe6cfa0,9,14);for(const s of [-1,1]){M.lathe(s*.080,1.490,-.192,[[.034,0],[.030,.010],[0,.012]],0x2a1a14,0,9,{rx:-PI/2});for(const q of [-1,1])M.box(s*.080+q*.008,1.490,-.207,.004,.024,.002,0xe6cfa0,0)}
  for(let i=0;i<5;i++){const u=(i-2)*.032;M.box(u,1.392+u*u*9,-.199+u*u*1.3,.006,.030,.008,0x6a2f22,0)}M.strand([[-.078,1.440,-.196],[-.040,1.396,-.203],[0,1.388,-.204],[.040,1.396,-.203],[.078,1.440,-.196]],()=>.0065,0x6a2f22,0,4)
  if(k%2)M.at(0,1.64,.0,0,()=>{M.lathe(0,0,0,[[.225,-.10],[.200,.10],[.195,.13],[.0,.135]],0x8f9db4,0,16);for(const y of [-.07,.07])M.lathe(0,y,0,[[.226-y*.16,-.013],[.236-y*.16,0],[.226-y*.16,.013]],iron,0,16);M.strand([[-.215,.0,0],[-.20,.17,-.06],[0,.235,-.09],[.20,.17,-.06],[.215,0,0]],()=>.010,iron,0,4)},{rz:.13,rx:-.08})
  else M.at(0,1.62,0,0,()=>{M.lathe(0,0,0,[[.40,-.030],[.39,-.006],[.235,.028],[.215,.13],[.145,.205],[0,.22]],0xd9b25a,9,16);M.lathe(0,.034,0,[[.240,0],[.232,.045]],ROUGE,9,16)},{rz:-.10})
 }
 const potence=M=>{const {x,z,h}=B.cloche,y=sol(x,z);M.at(x,y,z,face(x,z),()=>{for(const s of [-1,1]){M.box(s*1.02,1.55,0,.20,3.5,.20,CHENE,3,{fade:.7});M.box(s*1.02,.10,0,.44,.38,.44,limestone,2);M.box(s*.70,2.86,0,.12,.92,.12,CHENE,3,{rz:s*.78});M.box(s*1.02,.9,.42,.12,1.9,.12,CHENE,3,{rx:-.42})}M.box(0,3.26,0,2.62,.24,.24,CHENE,3);for(const s of [-1,1])M.lathe(s*1.31,3.26,0,[[.150,-.06],[.172,-.045],[.172,.0],[.150,.018],[.142,.040],[.118,.066],[.066,.086],[0,.092]],LAITON,0,22,{rz:-s*PI/2})
   for(const s of [-1,1]){M.at(0,3.44,0,s>0?0:PI,()=>craft.pan9(M,2.9,.62,.40,0xa8452d));M.box(s*1.02,3.56,0,.15,.56,.15,CHENE,3)}M.box(0,3.86,0,2.94,.10,.13,0x8a3a26,4)})}
 const cloche=M=>{const n=40;M.lathe(0,0,0,[[.548,-.672],[.572,-.655],[.585,-.620],[.578,-.585],[.548,-.545],[.505,-.480],[.462,-.415],[.424,-.350],[.392,-.270],[.368,-.190],[.350,-.110],[.334,-.040],[.312,.010],[.276,.056],[.222,.092],[.150,.118],[.070,.130],[0,.133]],BRONZE,0,n)
  M.lathe(0,0,0,[[.544,-.668],[.512,-.560],[.442,-.420],[.372,-.270],[.330,-.080],[.250,.020],[0,.050]].reverse(),0x4a2f1a,0,28)
  for(const [y,r,e] of [[-.552,.556,.013],[-.520,.534,.008],[-.402,.458,.009],[-.180,.369,.009],[-.150,.362,.013],[-.022,.331,.010]])M.lathe(0,y,0,[[r-.006,-e],[r+e*.9,-e*.35],[r+e*.9,e*.35],[r-.006,e]],LAITON,0,n)
  for(let i=0;i<8;i++){const a=i*PI/4,y=-.292,r=.400;M.at((r+.004)*sin(a),y,-(r+.004)*cos(a),-a,()=>{M.lathe(0,0,0,[[.036,0],[.032,.008],[.016,.012],[0,.013]],LAITON,0,14,{rx:-PI/2});for(let k=0;k<10;k++){const b=k*tau/10,l=k%2?.060:.074;M.sheet([[.037*sin(b-.20),.037*cos(b-.20),-.002],[l*sin(b),l*cos(b),-.001],[.037*sin(b+.20),.037*cos(b+.20),-.002]],LAITON,0)}},{rx:-.13})}
  for(const s of [-1,1])M.strand([[s*.055,.10,0],[s*.085,.17,0],[s*.05,.235,0],[0,.255,0]],()=>.026,BRONZE,0,9);M.lathe(0,.20,0,[[.05,-.07],[.085,-.03],[.085,.03],[.05,.07]],iron,0,14,{rz:PI/2})
  M.cyl(0,-.34,0,.024,.020,.60,iron,0,10);M.lathe(0,-.70,0,[[0,-.150],[.030,-.146],[.036,-.112],[.078,-.090],[.108,-.050],[.118,0],[.108,.050],[.078,.090],[.030,.112]],iron,0,18)
 }
 const roue=M=>{const {R,r}=B.roue;M.lathe(0,0,0,[[R-.055,-.045],[R+.050,-.045],[R+.050,.045],[R-.055,.045],[R-.055,-.045]],0x8a5a34,3,34,{rx:PI/2});for(let i=0;i<4;i++)M.box(0,0,.012+.004*(i%2),.095,2*R-.06,.060,i%2?VERT:CREME,11,{rz:i*PI/4+PI/8});M.lathe(0,0,0,[[0,-.13],[.06,-.128],[.12,-.112],[.155,-.08],[.17,-.04],[.17,.09],[0,.11]],LAITON,0,24,{rx:PI/2})
  for(let i=0;i<4;i++){const a=i*PI/2;M.at(R*sin(a),R*cos(a),-.045,0,()=>{M.lathe(0,0,0,[[0,-.05],[r*.97,-.05],[r*1.03,0],[r*.97,.05],[0,.05]],PAILLE,9,32,{rx:PI/2});toile(M,r,[[.34,10],[.68,8],[1,6]],[OR,ROUGE,CREME],-.052,34);M.lathe(0,0,0,[[r*1.02,-.014],[r*1.05,0],[r*1.02,.014]],0x9a6a34,9,32,{rx:PI/2})})}
  for(let i=0;i<8;i++){const a=i*PI/4+PI/8,c=[ROUGE,OR,BLEU,CREME][i%4];M.sheet([[(R+.04)*sin(a),(R+.04)*cos(a),.0,.004],[(R+.30)*sin(a+.10),(R+.30)*cos(a+.10),.0,.03],[(R+.04)*sin(a+.15),(R+.04)*cos(a+.15),.0,.004]],c,9)}}
 const pied=M=>{const {x,z,h}=B.roue,y=sol(x,z);M.at(x,y,z,face(x,z),()=>{for(const s of [-1,1])M.strand([[s*.10,h+.08,.26],[s*.86,-.10,.34]],()=>.072,CHENE,3,8);M.strand([[0,h+.02,.30],[0,-.05,1.36]],()=>.066,CHENE,3,8);M.box(0,.62,.33,1.16,.11,.09,0x7d5230,3);M.cyl(0,h,.20,.052,.052,.42,iron,0,10,{rx:PI/2})})}
 const claies=M=>{
  {const {x,z}=B.lanceur,h=face(x,z);M.at(x,sol(x,z)-.06,z,h,()=>{for(let i=-3;i<=3;i++)M.cyl(i*.27,.42,-.46,.026,.030,.92,0x7d5230,3,6);for(let j=0;j<7;j++)M.strand(Array.from({length:13},(_,i)=>[(i-6)*.150,.10+j*.115,-.46+.040*((i+j)%2?1:-1)]),()=>.030,j%2?0xb98a52:0xa97a44,9,5);M.lathe(1.06,.0,-.30,[[.15,0],[.20,.17],[.21,.20],[.18,.19]],0xb98a4c,9,11);for(let i=0;i<7;i++)M.ball(1.06+.09*sin(i*2.4),.22+.03*(i%3),-.30+.09*cos(i*2.4),.066,.062,.066,i%3?0xd23a2c:0xe8b23a,0,8)})}
  const {x,z0,z1,h}=B.rail;for(const [z,s] of [[z0,-1],[z1,1]]){const y=sol(x+.35,z);M.at(x+.42,y-.12,z+s*.1,face(x,z),()=>{for(let i=0;i<8;i++){const X=(i-3.5)*.285;M.box(X,1.18+.06*(i%2),0,.265,2.52+.12*(i%2),.075,mixColor(i%2?VERT:CREME,0x3a2a1a,.12),11,{fade:.8});M.lathe(X,2.44+.12*(i%2),0,[[.16,0],[0,.17]],OR,0,4,{from:PI/4,sz:.34})}for(const Y of [.55,1.95])M.box(0,Y,.075,2.3,.11,.07,CHENE,3);for(const q of [-1,1])M.box(q*.9,.95,.40,.10,2.0,.10,CHENE,3,{rx:-.36})})}
  const n=18;for(let i=0;i<n;i++){const a=mix(z0,z1,i/n),b=mix(z0,z1,(i+1)/n),m=(a+b)/2,ya=B.voie(a),yb=B.voie(b),rx=-atan2(yb-ya,b-a);for(const s of [-1,1])M.box(x+s*.20,(ya+yb)/2-.045,m,.075,.075,hypot(b-a,yb-ya)+.02,0x8a5a34,3,{rx});if(i%2===0){const u=sol(x,m);M.box(x,(u+B.voie(m))/2-.10,m,.09,max(.1,B.voie(m)-u+.12),.09,CHENE,3);M.box(x,B.voie(m)-.10,m,.62,.06,.11,CHENE,3)}}
 }
 {const {x,z0,z1,h}=B.rail;const a=sol(x,z0)+h,b=sol(x,z1)+h;let d=0;for(let i=0;i<=24;i++){const u=i/24;d=max(d,sol(x,mix(z0,z1,u))+h-mix(a,b,u))}B.voie=z=>mix(a,b,(z-z0)/(z1-z0))+d}
 const portique=M=>{
  const x=-52.42,z0=54.20,z1=59.18,m=(z0+z1)/2,L=z1-z0,H=4.62
  for(const [z,s] of [[z0,-1],[z1,1]]){M.box(x,.17,z,.52,.40,.52,limestone,2);M.box(x,H/2+.2,z,.27,H,.27,CHENE,3,{fade:.75});M.lathe(x,H*.5,z,[[.185,-.05],[.215,0],[.185,.05]],iron,0,12);M.box(x,H+.06,z,.40,.16,.40,0x7d5230,3);M.box(x,H-.52,z-s*.44,.14,1.18,.14,CHENE,3,{rx:s*.78});M.ball(x,H+.78,z,.15,.15,.15,LAITON,0,18);M.cyl(x,H+.42,z,.045,.055,.62,CHENE,3,8)}
  M.box(x,H-.06,m,.26,.30,L+.9,CHENE,3);for(const s of [-1,1])M.at(x,H+.20,m,s>0?-PI/2:PI/2,()=>craft.pan9(M,L+1.2,.62,.38,0x4a6d94));M.box(x,H+.60,m,.13,.11,L+1.26,0x3b5a7c,4)
  for(const s of [-1,1])M.at(x+s*.16,H-.10,m,s>0?-PI/2:PI/2,()=>{const E=(q,c,z)=>M.sheet([[.44*q,.40*q,z],[-.44*q,.40*q,z],[-.44*q,-.06*q,z],[-.25*q,-.36*q,z],[0,-.54*q,z],[.25*q,-.36*q,z],[.44*q,-.06*q,z]],c,0,{single:true});E(1.12,OR,-.02);E(1,VERT,-.035);M.box(0,-.02,-.055,.74,.045,.03,0xf6e6c0,0,{rz:.5});M.sheet([[-.40,-.30,-.066],[-.25,-.10,-.066],[-.16,-.26,-.066]],0xdfe8f2,0);for(const k of [0,1,2])M.box(.235+k*.05,.145+k*.028,-.066,.035,.17,.02,ROUGE,0,{rz:-.2})
   M.strand([[-.05,.36,-.06],[.19,.20,-.07],[.25,-.05,-.07],[.10,-.31,-.06]],[.012,.026,.026,.012],0x8a4a22,3,6);M.strand([[-.05,.36,-.06],[.10,-.31,-.06]],()=>.006,0xfff4dc,0,3)})
  for(let i=0;i<9;i++){const z=z0+.55+i*(L-1.1)/8,c=[VERT,CREME,OR,ROUGE][i%4];M.sheet([[x-.02,H-.22,z-.24,0],[x-.02,H-.22,z+.24,0],[x-.02,H-.70,z,.035]],c,9)}
  const n=12;for(let i=0;i<n;i++){const z=z0+.16+(L-.32)*(i+.5)/n;M.box(x,.47,z,.075,.86,(L-.32)/n-.018,i%2?CREME:VERT,11,{fade:.78})}M.box(x+.01,.955,m,.24,.085,L-.24,0x7d5230,3);M.box(x+.01,1.005,m,.18,.020,L-.40,0x5a2f22,9);for(let i=0;i<11;i++)for(const s of [-1,1])M.ball(x+.01+s*.082,1.016,z0+.42+i*(L-.84)/10,.012,.009,.012,LAITON,0,8)
  for(const [z,c] of [[54.72,0x35b58a],[55.46,0xf5b52e],[57.16,0xe0342c],[58.66,0x8a3fa8]])carquois(M,x+.22,.50,z,c)
  for(let i=0;i<9;i++)M.box(x+1.36,.012,z0+.30+(L-.6)*(i+.5)/9,2.36,.034,(L-.6)/9-.020,i%3===1?0xb98a56:0xa97847,11,{skip:'u'})
  ratelier(M,-47.5,54.42,.0);M.at(-49.55,0,59.05,0,()=>{craft.barrel(M,0,0,.80,0);for(let i=0;i<9;i++){const a=i*2.4,q=.035+.085*sqrt(i/9);M.at(q*sin(a)*1.4,.52,q*cos(a)*1.4,a,()=>trait(M,i%2?ROUGE:CREME),{rx:-.10-.10*(i%3)})}})
  foire12.botte(M,-50.12,0,54.60,.07,1.04,{sol:true});foire12.botte(M,-50.04,.514,54.58,-.20,1.0)
 }
 const trait=(M,c)=>{M.cyl(0,.18,0,.0105,.0105,.86,0xd0a56a,3,5);for(let i=0;i<3;i++){const a=i*tau/3;M.sheet([[.010*sin(a),.40,.010*cos(a)],[.056*sin(a),.425,.056*cos(a)],[.056*sin(a),.535,.056*cos(a)],[.010*sin(a),.585,.010*cos(a)]],c,9)}M.cyl(0,.605,0,.012,.013,.035,0xfff4dc,0,5)}
 const carquois=(M,x,y,z,c)=>M.at(x,y,z,0,()=>{M.lathe(0,0,0,[[.070,-.24],[.088,-.21],[.082,.02],[.094,.20],[.108,.22],[.086,.215]],0x7a4a2c,9,12);for(const v of [-.19,.18])M.lathe(0,v,0,[[.090,-.012],[.106,0],[.090,.012]],LAITON,0,16);M.box(-.10,.02,0,.05,.26,.10,CHENE,3);for(let i=0;i<5;i++){const a=i*2.5;M.at(.034*sin(a),.10+.02*(i%2),.034*cos(a),a,()=>trait(M,i===4?CREME:c),{rx:.05*(i%2?1:-1),s:.92})}},{})
 const ratelier=(M,x,z,h)=>M.at(x,0,z,h,()=>{for(const s of [-1,1]){M.box(s*.78,.72,.05,.09,1.48,.09,CHENE,3,{fade:.7});M.box(s*.78,.05,0,.12,.10,.62,CHENE,3)}for(const [y,q] of [[1.36,-.02],[.30,-.12]])M.box(0,y,q,1.70,.085,.10,0x7d5230,3);[['if',-.42],['corne',.06],['if',.50]].forEach(([k,X],i)=>M.at(X,.86,-.17,PI/2+.0,()=>archerie12.dessins[k]?.forme(M,0,true),{rz:.0,s:.92}));for(let i=0;i<6;i++)M.cyl(-.62+i*.25,1.36,-.09,.014,.014,.10,iron,0,5,{rx:PI/2})})
 Object.assign(B,{galette,toile,brins,trait,carquois})
 const colline=M=>{
  const g=dice(508),L=[[-52.4,57.1],[-54.6,57.3],...B.paillons.map(q=>{const h=face(q.x,q.z);return [q.x-1.05*sin(h),q.z-1.05*cos(h)]}).sort((p,q)=>q[0]-p[0])],P=[];for(let i=0;i<L.length-1;i++){const a=L[max(0,i-1)],b=L[i],c=L[i+1],d=L[min(L.length-1,i+2)],n=max(3,Math.round(hypot(c[0]-b[0],c[1]-b[1])/.42));for(let k=0;k<n;k++){const u=k/n;P.push([0,1].map(m=>.5*(2*b[m]+(c[m]-a[m])*u+(2*a[m]-5*b[m]+4*c[m]-d[m])*u*u+(3*b[m]-a[m]-3*c[m]+d[m])*u*u*u)))}}P.push(L.at(-1))
  const f0=M.n,C9=[[-1,0x86a04c,.010],[-.62,0xa99a5e,.022],[0,0xc0a26c,.026],[.62,0xad9c60,.022],[1,0x86a04c,.010]],bord=P.map((_,i)=>.36+.07*sin(i*1.7)+.05*sin(i*3.1+1)),N9=P.map((p,i)=>{const a=P[max(0,i-1)],b=P[min(P.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1;return [-(b[1]-a[1])/l,(b[0]-a[0])/l]})
  P.forEach(([x,z],i)=>{const fin=min(1,i/3,(P.length-1-i)/2);for(const [u,c,h] of C9){const w=u*bord[i]*(.25+.75*fin),X=x+N9[i][0]*w,Z=z+N9[i][1]*w;M.color(c);M.vert(X,sol(X,Z)+h,Z,0,1,0,X,Z,12,0,0,g(.92,1.06))}});for(let i=0;i<P.length-1;i++)for(let j=0;j<4;j++){const a=f0+i*5+j,b=a+5,[ax,az]=[M.P[a*3],M.P[a*3+2]],[bx,bz]=[M.P[b*3],M.P[b*3+2]],[cx,cz]=[M.P[a*3+3],M.P[a*3+5]],haut=(bz-az)*(cx-ax)-(bx-ax)*(cz-az)>0;haut?(M.tri(a,b,a+1),M.tri(a+1,b,b+1)):(M.tri(a,a+1,b),M.tri(a+1,b+1,b))}
  const touffe=(X,Z,k)=>{const Y=sol(X,Z);for(let j=0;j<6;j++){const b=j*1.05+k,l=g(.12,.26);M.sheet([[X-.018*cos(b),Y-.02,Z+.018*sin(b)],[X+.018*cos(b),Y-.02,Z-.018*sin(b)],[X+l*.42*sin(b),Y+l,Z+l*.42*cos(b)]],[0x7fae4a,0x95c25a,0x6d9c40][j%3],0,{sway:.02,upright:true})}}
  P.forEach(([x,z],i)=>{for(const s of [-1,1])if(g()<.42){const w=s*(bord[i]+g(.02,.30));touffe(x+N9[i][0]*w,z+N9[i][1]*w,i)}});for(let i=0;i<46;i++){const q=P[floor(g(P.length))],s=g()<.5?-1:1,X=q[0]+g(-1.2,1.2),Z=q[1]+s*g(.9,5.2);if(X>-53)continue;touffe(X,Z,i);if(i%2){const Y=sol(X,Z);for(let k=0;k<3;k++){const x=X+g(-.35,.35),z=Z+g(-.35,.35),h=g(.08,.15);M.strand([[x,sol(x,z)-.01,z],[x+.01,sol(x,z)+h,z]],()=>.005,0x6d9c40,0,3);M.lathe(x+.01,sol(x,z)+h,z,[[.040,.002],[.030,.012],[0,.010]],k%3?0xfffaf0:0xf6c244,0,7);M.ball(x+.01,sol(x,z)+h+.012,z,.013,.008,.013,0xf0b445,0,6,4)}}}
  for(const [i,dx,dz,c,r] of [[0,-1.9,1.3,ROUGE,.75],[1,-1.6,-1.5,0xf5b52e,.95],[1,-2.9,.7,0x35b58a,.62],[2,-1.8,1.1,0x8a3fa8,.85],[3,-1.5,-1.2,ROUGE,.7],[3,-2.6,.9,CREME,1.0]]){const q=B.paillons[i],X=q.x+dx,Z=q.z+dz;M.at(X,sol(X,Z)+.13,Z,0,()=>trait(M,c),{rz:-r,rx:g(-.12,.12)})}
 }
 B.batir=()=>{
  if(B.bati)return;B.bati=true
  const M=new Mason(),g=dice(1212)
  for(const [i,q] of B.paillons.entries()){
   const y=sol(q.x,q.z),h=face(q.x,q.z),k=.13;q.y=y+q.h;q.ry=h;q.rx=k;q.g=new T.Object3D();q.g.rotation.order='YXZ';q.g.position.set(q.x,q.y,q.z);q.g.rotation.set(k,h,0);q.g.updateMatrix();q.inv=q.g.matrix.clone().invert();town.add(q.g);q.g.userData.q='tir'
   M.at(q.x,q.y,q.z,h,()=>{galette(M,q.r);toile(M,q.r,undefined,undefined,undefined,undefined,dice(40+i*7));brins(M,q.r,g)},{rx:k});M.at(q.x,q.y,q.z,h,()=>chevalet(M,q.h,q.r,(u,v)=>{const c=cos(h),s=sin(h);return sol(q.x+u*c+v*s,q.z-u*s+v*c)-q.y}))
   {const u=(i%2?-1:1)*(q.r+.62),v=-.20,c=cos(h),s=sin(h),X=q.x+u*c+v*s,Z=q.z-u*s+v*c;M.at(X,sol(X,Z)+.10,Z,h,()=>planchette(M,0,.16,0,q.pas))}
   {const c=cos(h),s=sin(h),X=q.x+.02*s,Z=q.z+.02*c;M.cyl(X+.10*s,q.y+q.r+.40,Z+.10*c,.013,.016,.78,CHENE,3,5);B.drapeaux.push({x:X+.10*s,y:q.y+q.r+.76,z:Z+.10*c,L:.52+.03*i,H:.22,a:OR,b:i%2?BLEU:ROUGE,p:i*1.7})}
   for(let k=0;k<5;k++){const a=g(tau),d=g(.5,1.2),X=q.x+d*sin(a),Z=q.z+d*cos(a),Y=sol(X,Z);if(k<3)M.ball(X,Y+.02,Z,g(.05,.11),g(.04,.07),g(.05,.10),0xa99a84,2,6);else for(let j=0;j<5;j++){const b=j*1.3+k,l=g(.16,.30);M.sheet([[X-.02*cos(b),Y-.02,Z+.02*sin(b)],[X+.02*cos(b),Y-.02,Z-.02*sin(b)],[X+l*.4*sin(b),Y+l,Z+l*.4*cos(b)]],j%2?0x7fae4a:0x95c25a,0,{sway:.02,upright:true})}}
  }
  pied(M);claies(M);potence(M);portique(M);{const g=new T.Object3D();g.position.set(B.rail.x+.42,0,57);g.rotation.y=face(B.rail.x,57);g.updateMatrix();B.ecrans={inv:g.matrix.clone().invert()}}
  for(const [x,z,h,L,H,a,b] of B.mats){const y=sol(x,z);M.cyl(x,y+h/2-.1,z,.045,.060,h+.2,CHENE,3,8);M.ball(x,y+h+.05,z,.075,.075,.075,LAITON,0,14);M.lathe(x,y+.02,z,[[.24,-.06],[.20,.06],[.08,.10]],limestone,2,9);B.drapeaux.push({x,y:y+h-.10,z,L,H,a,b,p:x,flamme:true})}
  colline(M);B.maille=M.build(town);const quartier=o=>{o.userData.q='tir';return o};quartier(B.maille)
  const mobile=(f,x,y,z,ry)=>{const N=new Mason(),o=new T.Group();f(N);o.rotation.order='YXZ';o.position.set(x,y,z);o.rotation.set(0,ry,0);town.add(quartier(o));if(N.n)o.userData.m=N.build(o);o.updateMatrix();return o}
  {const q=B.roue,h=face(q.x,q.z);q.g=mobile(()=>{},q.x,sol(q.x,q.z)+q.h,q.z,h);q.tour=new T.Group();q.g.add(q.tour);const N=new Mason();roue(N);N.build(q.tour,{cast:false});q.inv=q.g.matrix.clone().invert()}
  {const q=B.cloche;q.y=sol(q.x,q.z)+3.10;q.g=mobile(()=>{},q.x,q.y,q.z,face(q.x,q.z));q.bat=new T.Group();q.g.add(q.bat);const N=new Mason();N.at(0,-.18,0,0,()=>cloche(N));N.build(q.bat,{cast:false});q.inv=q.g.matrix.clone().invert()}
  B.pantins=[[0xb5552f,0],[0x3f6fa8,1]].map(([c,k])=>{const q={g:mobile(N=>pantin(N,c,k),B.rail.x,B.voie(B.rail.z0),B.rail.z0,face(B.rail.x,57)),z:B.rail.z0-1.2,v:0,sens:1,attend:0,a:0,va:0,k,la:false};q.g.scale.setScalar(B.rail.s);q.m=q.g.userData.m;q.m.visible=false;return q})
  {const foule=(N,n)=>{const o=new T.InstancedMesh(N.geometry(),new T.MeshLambertMaterial({vertexColors:true}),n);o.count=0;o.frustumCulled=false;o.castShadow=false;town.add(quartier(o));o.setColorAt(0,new T.Color(1,1,1));return o},N=new Mason(),D=new Mason()
   N.lathe(0,0,0,[[0,-.150],[.050,-.165],[.120,-.120],[.168,-.030],[.172,.050],[.128,.128],[.060,.142],[0,.112]],0xffffff,0,16);N.cyl(.012,.185,0,.011,.014,.13,0x8a6a4a,0,5,{rz:-.2});N.sheet([[.02,.20,0],[.080,.265,.03],[.160,.250,.0],[.090,.205,-.03]],0xa8d060,0);B.pomme=foule(N,8)
   D.lathe(0,0,0,[[0,-.150],[.050,-.165],[.120,-.120],[.168,-.030],[.172,.050],[.128,.128],[.060,.142],[0,.112]],0xffffff,0,9,{arc:PI,from:-PI/2});D.sheet([[0,-.155,0],[-.165,-.03,0],[-.170,.05,0],[-.125,.125,0],[0,.115,0],[.125,.125,0],[.170,.05,0],[.165,-.03,0]],0xfff6cf,0);for(const u of [-1,1])D.ball(u*.030,-.005,-.004,.012,.022,.008,0x5a3020,0,5);B.quart=foule(D,44);B.pommes=[];B.moities=[];const N9=new Mason();N9.strand([[0,-.5,0],[.05,-.12,.03],[.02,.5,-.02]],[.055,.050,.040],0xffffff,0,3);B.brins=foule(N9,72);B.fetus=[]}
  tisser()
 }
 let toileF=null;const NS=9
 function tisser(){
  const n=B.drapeaux.length,g=new T.BufferGeometry(),P=new Float32Array(n*(NS+1)*2*3),K=new Float32Array(n*(NS+1)*2*3),N=new Float32Array(n*(NS+1)*2*3),I=[],c=new T.Color()
  B.drapeaux.forEach((f,k)=>{for(let i=0;i<=NS;i++)for(let j=0;j<2;j++){const v=(k*(NS+1)+i)*2+j;c.setHex(f.flamme?(j?f.b:f.a):floor(i/3)%2?f.b:f.a);K.set([c.r,c.g,c.b],v*3);if(i<NS&&!j)I.push(v,v+1,v+2,v+1,v+3,v+2)}})
  g.setAttribute('position',new T.BufferAttribute(P,3).setUsage(T.DynamicDrawUsage));g.setAttribute('normal',new T.BufferAttribute(N,3).setUsage(T.DynamicDrawUsage));g.setAttribute('color',new T.BufferAttribute(K,3));g.setIndex(I)
  toileF=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));toileF.frustumCulled=false;toileF.castShadow=false;toileF.userData.q='tir';town.add(toileF);B.etoffe=toileF;B.flotter(0)
 }
 B.flotter=d=>{
  if(!toileF)return;const V=B.vent;V.vu=mix(V.vu,V.f,d?min(1,d*1.6):1);V.hv??=V.h;V.hv+=angleDiff(V.h,V.hv)*(d?min(1,d*1.4):1)
  const P=toileF.geometry.attributes.position.array,N=toileF.geometry.attributes.normal.array;let q=0
  for(const f of B.drapeaux){
   const raf=V.vu*(1+.16*sin(t*.9+f.p)+.10*sin(t*2.3+f.p*2)),k=clamp(raf*1.25),chute=mix(1.45,.05,ease(clamp(k*1.15))),h=V.hv+.14*sin(t*.7+f.p)*(1-.5*k),ux=sin(h),uz=cos(h),sx=uz,sz=-ux
   let x=f.x,y=f.y,z=f.z;const l=f.L/NS
   for(let i=0;i<=NS;i++){const u=i/NS,onde=(.05+.09*k)*sin(t*(3.2+5.5*k)-u*(4.5+2*k)+f.p)*u*(f.flamme?1.2:.7),a=chute*(1-.25*u)+.16*sin(t*(2.6+4*k)-u*5+f.p)*u*k,H=f.H*(f.flamme?1-.62*u:1-.28*u)/2,X=x+sx*onde,Z=z+sz*onde
    P[q]=X;P[q+1]=y+H;P[q+2]=Z;P[q+3]=X;P[q+4]=y-H;P[q+5]=Z;const nx=sx-ux*onde*2,nz=sz-uz*onde*2,L=hypot(nx,nz)||1;for(const o of [0,3]){N[q+o]=nx/L;N[q+o+1]=.25;N[q+o+2]=nz/L}q+=6
    x+=ux*cos(a)*l;y-=sin(a)*l;z+=uz*cos(a)*l}
  }
  toileF.geometry.attributes.position.needsUpdate=toileF.geometry.attributes.normal.needsUpdate=true
 }

 const GP=4.5,M4=new T.Matrix4(),VA=V(),VB=V(),VC=V(),KC=new T.Color(),QU=new T.Quaternion(),EU=new T.Euler()
 B.etat={roue:.35,pantins:false,vite:1.6}
 const angle9=tau9=>B.roue.a+B.roue.w*tau9,zPantin=(q,x)=>clamp(q.z+q.v*x,B.rail.z0-1.2,B.rail.z1+1.2)
 B.pommeA=(q,x)=>[q.x+q.vx*x,q.y+q.vy*x-GP*x*x/2,q.z+q.vz*x]
 B.milieu=(sorte,i=0,x=0)=>{
  if(sorte==='paillon'){VA.set(0,0,-.125).applyMatrix4(B.paillons[i].g.matrix);return [VA.x,VA.y,VA.z]}
  if(sorte==='roue'){const w=i*PI/2-angle9(x);VA.set(B.roue.R*sin(w),B.roue.R*cos(w),-.10).applyMatrix4(B.roue.g.matrix);return [VA.x,VA.y,VA.z]}
  if(sorte==='pantin'){const q=B.pantins[i],z=zPantin(q,x),h=q.g.rotation.y,s=B.rail.s;return [B.rail.x-sin(h)*.236*s,B.voie(z)+.96*s,z-cos(h)*.236*s]}
  if(sorte==='pomme'){const q=B.pommes[i];return q?B.pommeA(q,x):[B.lanceur.x,sol(B.lanceur.x,B.lanceur.z)+3,B.lanceur.z]}
  VA.set(0,-.55,-.4).applyMatrix4(B.cloche.g.matrix);return [VA.x,VA.y,VA.z]
 }
 const plan=(inv,p,q,z0)=>{VA.set(p[0],p[1],p[2]).applyMatrix4(inv);VB.set(q[0],q[1],q[2]).applyMatrix4(inv);if(VA.z>z0||VB.z<=z0)return null;const s=(z0-VA.z)/(VB.z-VA.z);return [s,mix(VA.x,VB.x,s),mix(VA.y,VB.y,s)]}
 let troncs=null
 B.touche=(p,q,x,{large=0,moi=0}={})=>{
  let b=null;const garde=(s,o)=>{if(!b||s<b.s){b=o;o.s=s}}
  B.paillons.forEach((k,i)=>{const r=plan(k.inv,p,q,-.125);if(r){const d=hypot(r[1],r[2])/k.r;if(d<1.045)garde(r[0],{sorte:'paillon',i,d,x:r[1],y:r[2],z:-.125,o:k.g})}})
  {const k=B.roue,r=plan(k.inv,p,q,-.10);if(r){const w=angle9(x),c=cos(w),s=sin(w),X=r[1]*c+r[2]*s,Y=-r[1]*s+r[2]*c;for(let j=0;j<4;j++){const a=j*PI/2,d=hypot(X-k.R*sin(a),Y-k.R*cos(a))/k.r;if(d<1.05+large)garde(r[0],{sorte:'roue',i:j,d:min(1,d),x:X,y:Y,z:-.10,o:k.tour})}const D=hypot(X,Y);if(!b&&(abs(D-k.R)<.065||D<.17))garde(r[0],{sorte:'bois',d:9,x:X,y:Y,z:-.05,o:k.tour})}}
  for(const k of B.pantins){if(!k.la)continue;const z=zPantin(k,x),h=k.g.rotation.y,c=cos(h),s=sin(h),e=B.rail.s,y=B.voie(z),L=w=>{const X=w[0]-B.rail.x,Z=w[2]-z;return [(X*c-Z*s)/e,(w[1]-y)/e,(X*s+Z*c)/e]},P=L(p),Q9=L(q);if(P[2]>-.236||Q9[2]<=-.236)continue
   const u=(-.236-P[2])/(Q9[2]-P[2]),X=mix(P[0],Q9[0],u),Y=mix(P[1],Q9[1],u),d=hypot(X,Y-.96)/.215,ou=d<1.03+large?'ventre':hypot(X,Y-1.46)<.245?'tete':(X/.29)**2+((Y-.90)/.41)**2<1?'corps':abs(X)<.62&&abs(Y-1.13)<.09?'bras':abs(X)<.40&&Y<.20&&Y>-.04?'bois':null
   if(ou)garde(u,{sorte:ou==='bois'?'bois':'pantin',ou,d:min(1,d),k,x:X,y:Y,z:-.236+(ou==='tete'?.05:0),o:k.g})}
  for(const k of B.pommes){if(!k.vif)continue;const c=B.pommeA(k,x),D=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],L=D[0]**2+D[1]**2+D[2]**2,u=clamp(((c[0]-p[0])*D[0]+(c[1]-p[1])*D[1]+(c[2]-p[2])*D[2])/L),d=hypot(p[0]+D[0]*u-c[0],p[1]+D[1]*u-c[1],p[2]+D[2]*u-c[2]);if(d<.172+(k.qui===moi?large*.20:0))garde(u,{sorte:'pomme',k,d:d/.18})}
  {const k=B.cloche,r=plan(k.inv,p,q,-.30);if(r){const d=hypot(r[1],r[2]+.46)/k.r;if(d<1+large*.4&&r[2]<.02&&r[2]>-1.02)garde(r[0],{sorte:'cloche',d,x:r[1],y:r[2],z:-.30})}}
  {const r=plan(B.ecrans.inv,p,q,0);if(r)for(const Z of [B.rail.z0,B.rail.z1]){const X=Z-57;if(abs(r[1]-X)<1.2&&r[2]<B.voie(Z)+2.4)garde(r[0],{sorte:'bois',d:9})}}
  troncs??=lande.plants.filter(k=>k.haut>3&&k.x<-53&&k.x>-101&&k.z>44&&k.z<73).map(k=>[k.x,k.z,k.y,k.haut])
  for(const [X,Z,y,h] of troncs){if(min(p[0],q[0])>X+.3||max(p[0],q[0])<X-.3)continue;const u=clamp((p[0]-X)/(p[0]-q[0]||1)),z=mix(p[2],q[2],u),Y=mix(p[1],q[1],u);if(abs(z-Z)<.17&&Y<y+h*.42)garde(u,{sorte:'bois',d:9})}
  {const h=sol(q[0],q[2]);if(q[1]<h){const h0=p[1]-sol(p[0],p[2]);garde(clamp(h0/(h0-q[1]+h||1)),{sorte:'sol',d:9})}}
  return b
 }
 B.plafond=[6,8,10,12]
 B.valeur=(h,finale=false,moi=0)=>{
  if(h.sorte==='paillon'){const n=(B.anneaux.find(([r])=>h.d<=r)||[0,2])[1];return finale?max(1,Math.round(n*B.plafond[h.i]/10)):n}
  if(h.sorte==='roue')return h.d<=.34?10:h.d<=.68?8:6
  if(h.sorte==='pantin')return h.ou==='ventre'?h.d<=.34?10:h.d<=.67?8:6:h.ou==='tete'?8:h.ou==='corps'?4:3
  if(h.sorte==='pomme')return h.k.qui===moi?10:2
  return h.sorte==='cloche'?15:0
 }
 B.lancer=(L,haut=1)=>{const {x,z}=B.lanceur,y=sol(x,z)+.9;B.pommes=L.map(([qui,c],i)=>{const u=L.length>1?i/(L.length-1)-.5:0;return {qui,c,vif:true,x:x-.1,y,z:z-.2+u*.5,vx:-.35+u*.5,vy:(6.7+.55*((i*7)%3-1)*.6)*haut,vz:-1.05+u*2.2,r:i*1.9,w:2.2+i*.4,y0:y}})}
 B.fendre=(k,d)=>{if(!k.vif)return;k.vif=false;for(const s of [-1,1])B.moities.push({x:k.x,y:k.y,z:k.z,vx:d[0]*1.6+s*.4,vy:1.5+Math.random(),vz:d[2]*1.6+s*(1.1+Math.random()*.6),r:Math.random()*6,w:s*(6+Math.random()*4),c:k.c,t:0,e:1});for(let i=0;i<5;i++)B.moities.push({x:k.x,y:k.y,z:k.z,vx:d[0]*3*Math.random()+Math.random()*2-1,vy:1+Math.random()*2.4,vz:Math.random()*3-1.5,r:i,w:9,c:0xfff2c2,t:0,e:.22+.12*Math.random()});while(B.moities.length>44)B.moities.shift()}
 B.miettes=(p,d,c,n)=>{if(c===undefined)return;const paille=c===0xf0dc9a;for(let i=0;i<n*2;i++){const l=Math.random();B.fetus.push({x:p[0]-d[0]*.05,y:p[1],z:p[2],vx:-d[0]*(.8+2.6*l)+Math.random()*1.2-.6,vy:.3+2.0*Math.random(),vz:-d[2]*2+Math.random()*2.6-1.3,r:Math.random()*6,w:(4+Math.random()*9)*(i%2?1:-1),c:paille?[0xecca78,0xf4dfa0,0xc79a48][i%3]:c,t:3.2+Math.random()*1.2,e:.07+.10*Math.random()})}while(B.fetus.length>72)B.fetus.shift()}
 B.sonner=f=>{B.cloche.va+=2.6*f}
 B.pousser=(k,f=1)=>{k.va+=2.4*f}
 B.anime=d=>{
  if(!B.bati)return;const R9=B.roue,C=B.cloche,S=B.etat;R9.w+=(S.roue-R9.w)*min(1,d*1.8);R9.a=(R9.a+R9.w*d)%tau;R9.tour.rotation.z=R9.a
  C.va+=(-16*C.a-.55*C.va)*d;C.a+=C.va*d;C.bat.rotation.x=C.a
  for(const k of B.pantins){
   const actif=S.pantins&&(k.k===0||S.pantins==='deux');if(!k.la&&actif){k.la=true;k.z=B.rail.z0-1.2;k.sens=1;k.attend=k.k*2.4}if(k.la&&!actif&&(k.z<=B.rail.z0-1.15||k.z>=B.rail.z1+1.15))k.la=false
   k.m.visible=k.la;if(!k.la)continue;if(k.attend>0){k.attend-=d;k.v=0}else k.v=k.sens*S.vite;k.z+=k.v*d;if(k.z>B.rail.z1+1.2&&k.sens>0||k.z<B.rail.z0-1.2&&k.sens<0){k.z=clamp(k.z,B.rail.z0-1.2,B.rail.z1+1.2);k.sens*=-1;k.attend=.7;k.v=0}
   k.va+=(-60*k.a-5.5*k.va)*d;k.a+=k.va*d;k.g.position.set(B.rail.x,B.voie(k.z),k.z);k.g.rotation.set(k.a,k.g.rotation.y,.035*sin(k.z*4.2)*(k.v?1:0));k.g.updateMatrix()
  }
  let n=0;for(const k of B.pommes){if(!k.vif)continue;k.x+=k.vx*d;k.y+=k.vy*d-GP*d*d/2;k.z+=k.vz*d;k.vy-=GP*d;k.r+=k.w*d;if(k.y<sol(k.x,k.z)+.12){k.vif=false;continue}M4.compose(VA.set(k.x,k.y,k.z),QU.setFromEuler(EU.set(k.r*.7,k.r,.3)),VC.set(1,1,1));B.pomme.setMatrixAt(n,M4);B.pomme.setColorAt(n++,KC.setHex(k.c))}
  B.pomme.count=n;if(n){B.pomme.instanceMatrix.needsUpdate=true;B.pomme.instanceColor.needsUpdate=true}
  n=0;for(let i=B.moities.length-1;i>=0;i--){const k=B.moities[i],h=sol(k.x,k.z)+.05;k.t+=d;if(k.y>h||k.vy>0){k.x+=k.vx*d;k.y=max(h,k.y+k.vy*d);k.z+=k.vz*d;k.vy-=9*d;k.r+=k.w*d}if(k.t>5){B.moities.splice(i,1);continue}const e=k.e*clamp((5-k.t)*2);M4.compose(VA.set(k.x,k.y,k.z),QU.setFromEuler(EU.set(k.r,k.r*.6,0)),VC.set(e,e,e));B.quart.setMatrixAt(n,M4);B.quart.setColorAt(n++,KC.setHex(k.c))}
  {let m=0;for(let i=B.fetus.length-1;i>=0;i--){const k=B.fetus[i],h=sol(k.x,k.z)+.02;k.t+=d;if(k.y>h||k.vy>0){const f=Math.exp(-d*1.6);k.vx*=f;k.vz*=f;k.x+=k.vx*d;k.y=max(h,k.y+k.vy*d);k.z+=k.vz*d;k.vy=max(-2.6,k.vy-7*d);k.r+=k.w*d;if(k.y<=h)k.pose=1}if(k.t>5.2){B.fetus.splice(i,1);continue}const e=k.e*clamp((5.2-k.t)*2);M4.compose(VA.set(k.x,k.y,k.z),QU.setFromEuler(k.pose?EU.set(PI/2,k.r,0):EU.set(k.r,k.r*.6,k.r*.3)),VC.set(e,e,e));B.brins.setMatrixAt(m,M4);B.brins.setColorAt(m++,KC.setHex(k.c))}B.brins.count=m;B.brins.instanceMatrix.needsUpdate=true;if(B.brins.instanceColor)B.brins.instanceColor.needsUpdate=true}
  B.quart.count=n;if(n){B.quart.instanceMatrix.needsUpdate=true;B.quart.instanceColor.needsUpdate=true}
  B.flotter(d)
 }
}
quarter='tir'
works.push(()=>butte12.batir())
//@@ tiralarc.js
'use strict'
const tir12={V:38,G:5.5,air:1.15,vue:49}
{
 const TI=tir12,B=butte12,A=archerie12,F=foire12,{res,glisse}=F,deg=PI/180,P0=B.pas,W0=PI/2,Va=V(),Vb=V(),Vc=V()
 const cap=h=>[-sin(h),-cos(h)],droite=h=>[cos(h),-sin(h)],gauss=()=>sqrt(-2*Math.log(1-Math.random()*.9999))*cos(tau*Math.random())
 TI.niveaux=[
  {nom:'Petite brise',dit:'L\u2019arc trouve la hauteur tout seul. Le vent est doux.',vent:[.10,.50],aide:2,souffle:.0020,large:.34,adresse:2.5,vite:1.5,haut:1},
  {nom:'Bon vent',dit:'À toi de lever l\u2019arc : des encoches t\u2019aident.',vent:[.35,.95],aide:1,souffle:.0030,large:.18,adresse:1.75,vite:2.1,haut:1.02},
  {nom:'Grand vent',dit:'Plus d\u2019encoches. Tout se lit au fanion.',vent:[.70,1.65],aide:0,souffle:.0040,large:.06,adresse:1.22,vite:2.8,haut:1.06}]
 TI.manches=[
  {nom:'Les quatre distances',dit:'Une flèche à chaque paillon, du plus proche au plus loin',tirs:[['paillon',0],['paillon',1],['paillon',2],['paillon',3]]},
  {nom:'Ce qui bouge',dit:'La roue, les pantins, les pommes',tirs:[['roue'],['roue'],['pantin'],['pomme'],['pomme']]},
  {nom:'La finale',dit:'Trois flèches où tu veux. La cloche vaut quinze',tirs:[['libre'],['libre'],['libre']]}]
 F.jeux.arc={nom:'Le concours d\u2019arc',lieu:'Les Lices',niveaux:TI.niveaux,ecrit:n=>n+(n>1?' points':' point'),gens:[[['Dame Églantine',88],['Josselin',79],['Mère Griotte',74],['Aubin',61],['Garin',47]],[['Dame Églantine',99],['Mère Griotte',88],['Josselin',85],['Isaure',70],['Garin',52]],[['Dame Églantine',110],['Josselin',97],['Mère Griotte',96],['Isaure',78],['Aubin',66]]]}
 const RIV=[
  {id:'josselin12',nom:'Josselin',long:'Josselin Vif-Argent',k:'safran',arc:'corne',at:[-51.32,55.44],err:.0074,pomme:1,tot:[.75,1.25],finale:['cloche'],
   bon:['Et de une ! Ou de cent.','Je n\u2019ai même pas visé.','Tu as vu ? Moi non plus, trop rapide.'],rate:['Le vent ! Le vent m\u2019en veut.','Je saluais un ami.','Celle-là ne comptait pas.']},
  {id:'eglantine12',nom:'Églantine',long:'Dame Églantine',k:'menthe',arc:'if',at:[-51.30,54.66],err:.0047,pomme:1.1,tot:[1.9,3.1],finale:['paillon',3],
   bon:['Une seule suffit.','Le bois pousse droit, la flèche aussi.','Bien.'],rate:['Une feuille a bougé.','Je l\u2019avais vue partir.']},
  {id:'griotte12',nom:'Griotte',long:'Mère Griotte',k:'prune',arc:'lierre',at:[-51.24,58.74],err:.0066,pomme:.40,tot:[5.5,7],finale:['paillon',2],
   bon:['Hé hé. Pas mal, pour une vieille chouette.','Mes lunettes ont fait tout le travail.','Celle-là, je l\u2019ai tricotée.'],rate:['Il y a deux cibles, ou c\u2019est moi ?','Attends, je nettoie mes verres.']}]
 TI.rivaux=RIV
 const vent=()=>{const v=B.vent;return [TI.air*v.f*sin(v.h),-TI.G,TI.air*v.f*cos(v.h)]}
 TI.lance=(O,X,ac,v)=>{let T9=.5,u=null;for(let i=0;i<9;i++){const q=X(T9);u=[0,1,2].map(j=>(q[j]-O[j])/T9-.5*ac[j]*T9);T9=clamp(T9*hypot(...u)/v,.05,3)}return {u,T:T9}}
 TI.vole=(O,u,ac,o={})=>{
  const pas=.010,at=x=>[O[0]+u[0]*x+ac[0]*x*x/2,O[1]+u[1]*x+ac[1]*x*x/2,O[2]+u[2]*x+ac[2]*x*x/2];let p=at(0),pomme=null
  for(let x=0;x<3;x+=pas){const q=at(x+pas),h=B.touche(p,q,x+pas/2,o);if(h){const T9=x+pas*h.s;if(h.sorte==='pomme'){if(!pomme)pomme={...h,T:T9}}else return {T:T9,h,pomme,at}}p=q}
  return {T:3,h:{sorte:'loin',d:9},pomme,at}
 }
 const vitesse=(u,ac,x)=>[u[0]+ac[0]*x,u[1]+ac[1]*x,u[2]+ac[2]*x],norme=v=>{const L=hypot(...v)||1;return v.map(x=>x/L)}
 TI.vols=[]
 const part=(f,O,u,ac,o,fin)=>{const r=TI.vole(O,u,ac,o),v={f,O,u,ac,...r,t:0,fin,moi:o?.moi||0};f.etat='vol';f.o=null;v.fendue=r.h.o&&fendra(f,r)||null;TI.vols.push(v);return v}
 TI.essaie=(f,O,u,ac,o={})=>part(f,O,u,ac,o,null)
 const fendra=(f,r)=>{if(!['paillon','roue'].includes(r.h.sorte))return null;let m=.062,g=null;for(const q of A.fleches)if(q!==f&&q.o===r.h.o&&q.etat==='plantee'&&!q.fendue&&!q.dedans){const d=hypot(q.x-r.h.x,q.y-r.h.y);if(d<m){m=d;g=q}}return g}
 const plante=v=>{
  const {f,h}=v,d=norme(vitesse(v.u,v.ac,v.T)),p=v.at(v.T);f.t=0;f.etat='plantee';d[1]-=.13+.05*Math.random();d[2]+=(Math.random()-.5)*.16;{const L=hypot(...d);for(let i=0;i<3;i++)d[i]/=L}
  if(h.sorte==='loin'){A.ote(f);return}
  if(h.sorte==='cloche'){f.etat='chute';f.vx=-d[0]*3.2;f.vy=1.2;f.vz=(Math.random()-.5)*2;f.x=p[0]-d[0]*.1;f.y=p[1];f.z=p[2];[f.dx,f.dy,f.dz]=d;f.tourne=5+Math.random()*4;return}
  f.amp=h.sorte==='sol'?.030:h.sorte==='bois'?.055:.075;const e=h.sorte==='sol'?.13:h.sorte==='bois'?.05:.15
  B.miettes(p,d,{paillon:0xf0dc9a,roue:0xf0dc9a,pantin:0xf0dc9a,sol:typeof saisons12==='object'&&saisons12.air.sol>.4?0xf4f8ff:0x7fae4a,bois:0x9a6a3c}[h.sorte],h.sorte==='sol'?5:9)
  if(h.o){Vb.set(...d);h.o.updateWorldMatrix(true,false);Vb.transformDirection(town.matrixWorld);Vb.transformDirection(Va4.copy(h.o.matrixWorld).invert());f.o=h.o;f.dx=Vb.x;f.dy=Vb.y;f.dz=Vb.z;f.x=h.x+Vb.x*e;f.y=h.y+Vb.y*e;f.z=h.z+Vb.z*e
   const g=v.fendue;if(g&&!g.fendue){g.fendue=true;f.dedans=true;f.dx=g.dx;f.dy=g.dy;f.dz=g.dz;const l=A.LONG*g.e*.42;f.x=g.x-g.dx*l;f.y=g.y-g.dy*l;f.z=g.z-g.dz*l;f.amp=.02}}
  else{f.x=p[0]+d[0]*e;f.y=p[1]+d[1]*e;f.z=p[2]+d[2]*e;[f.dx,f.dy,f.dz]=d}
 }
 const Va4=new T.Matrix4()
 const bruits={
  corde(e){tone(205+60*e,84,.16,'triangle',.20);foley(1500,320,.07,.26);foley(2800,900,.26,.05*e)},paillon(){foley(230,70,.13,.42);tone(120,62,.12,'sine',.20)},roue(){bruits.paillon();foley(420,160,.09,.2)},pantin(){foley(180,60,.16,.40);tone(150,70,.14,'sine',.15)},
  sol(){foley(160,60,.10,.20)},bois(){foley(620,150,.09,.34);tone(240,170,.10,'triangle',.12)},pomme(){foley(1100,220,.10,.36);foley(500,120,.16,.2)},fend(){foley(2600,300,.16,.5);tone(880,300,.14,'square',.05);foley(900,200,.22,.3)},
  cloche(){for(const [f,l,g] of [[392,3.2,.20],[784,2.4,.11],[1178,1.7,.07],[1650,1.1,.045]])tone(f,f*.997,l,'sine',g);foley(2400,700,.05,.3)},loin(){}}
 TI.bruits=bruits
 TI.avance=d=>{
  for(let i=TI.vols.length-1;i>=0;i--){
   const v=TI.vols[i],f=v.f;v.t+=d;if(v.pomme&&!v.pomme.fait&&v.t>=v.pomme.T){v.pomme.fait=true;B.fendre(v.pomme.k,norme(v.u));bruits.pomme();v.perce?.()}
   if(v.t>=v.T){TI.vols.splice(i,1);plante(v);bruits[v.fendue?'fend':v.h.sorte]?.();if(v.h.sorte==='pantin')B.pousser(v.h.k,v.h.ou==='tete'?1.3:1);if(v.h.sorte==='cloche')B.sonner(1);v.fin?.(v);continue}
   const p=v.at(v.t),q=norme(vitesse(v.u,v.ac,v.t));f.x=p[0];f.y=p[1];f.z=p[2];[f.dx,f.dy,f.dz]=q;if(f.e<.92)f.e=min(.92,f.e+d*1.2)
  }
  for(const f of A.fleches)if(f.etat==='chute'){f.vy-=9*d;f.x+=f.vx*d;f.y+=f.vy*d;f.z+=f.vz*d;const a=f.tourne*d,c=cos(a),s=sin(a);[f.dx,f.dy]=[f.dx*c-f.dy*s,f.dx*s+f.dy*c];const h=lande.sol(f.x,f.z);if(f.y<h+.03){f.y=h+.03;f.etat='plantee';f.t=9;const L=hypot(f.dx,f.dz)||1;f.dx/=L;f.dz/=L;f.dy=-.02}}
  B.anime(d);A.trace(d)
 }
 const main={G:V(),D:V()}
 const tenir=(p,d)=>{
  const k=ease(p.leve.x),e=p.e.x*k*k,h=p.hv,F9=cap(h),R9=droite(h),dir=p.dir,ouvre=ease(clamp(.25+e)),lat=mix(.26,.40,ouvre),tourne=angleDiff(gateAngle+h,a.h),bras9=.43*sin(tourne)+sqrt(max(.02,.430-(lat+.43*cos(tourne))**2)),loin=min(bras9,mix(.66,.94,ease(min(1,e*1.25))))-.22*max(0,dir[1])
  const J=[P0.x+R9[0]*lat+dir[0]*loin,1.205+dir[1]*loin,P0.z+R9[1]*lat+dir[2]*loin],r0=cap(h+.38),O0=[P0.x+F9[0]*.54-R9[0]*.03,.95+.010*sin(t*1.7),P0.z+F9[1]*.54-R9[1]*.03],d0=norme([r0[0]*.80,-.55,r0[1]*.80]),D9=norme([0,1,2].map(i=>mix(d0[i],dir[i],k))),O=[0,1,2].map(i=>mix(O0[i],J[i],k))
  p.O=O;p.D=D9;p.psi=mix(.30,mix(.95,1.42,ease(clamp(.25+p.e.x))),ease(clamp(p.leve.x*1.6)));p.arc.vise(...O,...D9,mix(.52,.10,k));p.arc.tire(e,d)
  p.arc.point(main.G,A.main,.005);const n=p.arc.point(main.D,-.004,p.arc.coche.z+.02),q=p.prend
  if(q<1){const c=[P0.x-R9[0]*-.34-F9[0]*.12,.86,P0.z-R9[1]*-.34-F9[1]*.12],u=q<.5?ease(q*2):1-ease(q*2-1);if(p.suit>0){const s=ease(clamp(p.suit*3));n.x-=D9[0]*.16*s;n.y-=D9[1]*.16*s-.03*s;n.z-=D9[2]*.16*s}n.lerp(Va.set(...c),u*(p.suit>0?0:1))}
  const f=p.fleche;if(f){const c=p.arc.point(Va,0,p.arc.coche.z),L=A.LONG;if(q>=.62){f.x=c.x+D9[0]*L;f.y=c.y+D9[1]*L;f.z=c.z+D9[2]*L;[f.dx,f.dy,f.dz]=D9}else f.y=-60}
 }
 TI.pose=(G,D)=>{if(pastime?.kind!=='arc'||!pastime.O)return;a.body.updateWorldMatrix(true,false);const k=pastime.arrive;for(const [o,m] of [[G,main.G],[D,main.D]]){Vb.copy(m).applyMatrix4(town.matrixWorld);a.body.worldToLocal(Vb);o.lerp(Vb,k)}}
 const C12={px:0,py:0,pz:0,rx:0,ry:0,rz:0,tx:0,ty:0,tz:0}
 {const avant=fight.corps;fight.corps=(q,d)=>{const o=avant?.(q,d),p=pastime;if(q!==a||p?.kind!=='arc'||q.light||!p.O)return o;const r=o||C12;if(!o)for(const k in r)r[k]=0;const k=ease(p.leve.x)*p.arrive,s=sin(t*1.7);r.rz-=.62*Math.asin(clamp(p.dir[1],-.3,.5))*k;r.ty+=clamp(p.psi,0,1.22)*p.arrive;r.tx+=.62*Math.asin(clamp(p.dir[1],-.3,.5))*k+.015*s;r.tz+=.10*k*p.e.x;r.px+=.03*k*p.e.x;r.pz+=.02*s*(1-k);r.py-=.02*k*p.e.x;return r}}
 const regard=(h,p9)=>[-sin(h)*cos(p9),sin(p9),-cos(h)*cos(p9)]
 const sous=(p,E,d)=>{
  const vers=x=>{const s=(x-E[0])/d[0];return [E[0]+d[0]*s,E[1]+d[1]*s,E[2]+d[2]*s]},mur=p.sorte==='pantin'?B.rail.x:p.sorte==='pomme'?B.lanceur.x-.6:p.sorte==='roue'?B.roue.x:null;if(d[0]>-.2)return [E[0]+d[0]*46,E[1]+d[1]*46,E[2]+d[2]*46];if(mur!==null)return vers(mur)
  let borne=-1e3;const w=vers(B.roue.x),v9=vers(B.rail.x);if(B.etat.pantins&&v9[2]>B.rail.z0-.3&&v9[2]<B.rail.z1+.3&&v9[1]>B.voie(v9[2])&&v9[1]<B.voie(v9[2])+2.3)borne=B.rail.x;if(hypot(w[1]-B.roue.g.position.y,w[2]-B.roue.z)<B.roue.R+B.roue.r+.12)borne=B.roue.x
  let q=E;for(let s=1.6;s<62;s+=.6){const n=[E[0]+d[0]*s,E[1]+d[1]*s,E[2]+d[2]*s],r=B.touche(q,n,0,p.mode==='essai'?{moi:0,large:1}:{moi:-1});if(r&&(r.sorte!=='pomme'||p.mode==='essai')&&r.sorte!=='bois'){return [0,1,2].map(i=>mix(q[i],n[i],r.s))}if(n[0]<borne)return vers(borne);q=n}
  return [E[0]+d[0]*46,E[1]+d[1]*46,E[2]+d[2]*46]
 }
 const force=e=>TI.V*(.55+.45*clamp(e))
 const regler=p=>{const N=TI.niveaux[p.niv],v=force(max(.35,p.e.x));if(N.aide===2){const {u}=TI.lance(p.tete||p.O,()=>p.X,[0,-TI.G,0],v);return norme(u)}const O=p.tete||p.O;return norme([0,1,2].map(i=>p.X[i]-O[i]))}
 const tremble=p=>{const N=TI.niveaux[p.niv],s=N.souffle*(1+2.6*Math.exp(-p.tenu*2.4)+2.4*ease((p.tenu-4.2)/4)),x=p.phase;return [s*(sin(x*1.31)+.45*sin(x*2.77+1.3)),s*(.8*sin(x*1.73+.6)+.4*sin(x*3.19))]}
 const bornes=p=>{p.h=clamp(p.h,W0-.43,W0+.43);p.p=clamp(p.p,-.12,.46)}
 const pousse=(p,dx,dy,v)=>{
  const k=2*Math.tan(TI.fov*deg/2)/innerHeight*mix(.72,1.45,ease((v-40)/900))*p.frein;p.bh-=dx*k;p.bp-=dy*k;p.bh=clamp(p.bh,W0-.43,W0+.43);p.bp=clamp(p.bp,-.12,.46)}
 const bande=(p,qui)=>{if(p.etat!=='pret'||p.main)return false;p.main=qui;p.veut=1;p.tenu=0;p.phase=Math.random()*9;p.trace.length=0;foley(420,240,.16,.07);return true}
 const doigt=(p,quoi,e)=>{
  if(quoi==='down'){
   if(p.passe()){p.attend={id:e.pointerId,x:e.clientX,y:e.clientY};return true}
   if(p.main&&p.main!=='clef'){p.second={id:e.pointerId,t:F.ms()};return true}
   if(!bande(p,e.pointerId))p.attend={id:e.pointerId,x:e.clientX,y:e.clientY};p.der=[e.clientX,e.clientY,F.ms()];return true}
  if(quoi==='move'){if(p.attend?.id===e.pointerId){p.attend.x=e.clientX;p.attend.y=e.clientY;return true}if(p.main!==e.pointerId)return false;const m=F.ms(),[x,y,q]=p.der,dx=e.clientX-x,dy=e.clientY-y,v=hypot(dx,dy)/max(.004,(m-q)/1000);p.viv=mix(p.viv||0,v,.4);pousse(p,dx,dy,p.viv);p.der=[e.clientX,e.clientY,m];return true}
  if(p.attend?.id===e.pointerId)p.attend=null
  if(p.second?.id===e.pointerId){if(F.ms()-p.second.t<260)repose(p,true);p.second=null;return true}
  if(p.main===e.pointerId){quoi==='cancel'?repose(p):lache(p,.075);return true}return false
 }
 const repose=(p,dit)=>{p.main=null;p.veut=0;p.tenu=0;if(dit)foley(300,200,.12,.06)}
 const lache=(p,recul=0)=>{
  if(p.etat!=='pret'||!p.main)return;p.main=null;const e=p.e.x;if(e<.28){repose(p);return}
  if(recul){const L=p.trace;let i=L.length-1;while(i>0&&t-L[i][2]<recul)i--;if(L[i]&&p.viv>60){p.hv=L[i][0];p.pv=L[i][1];p.X=sous(p,p.E,regard(p.hv,p.pv));p.dir=regler(p)}}
  const N=TI.niveaux[p.niv],O=p.tete,u=p.dir.map(x=>x*force(e)),f=p.fleche;p.arc.lache();p.e.x=p.e.v=0;p.veut=0;p.fleche=null;p.suit=.42;p.prend=0;bruits.corde(e);F.tait();if(typeof manette==='object')manette.secouer?.(.25,.5,90)
  const v=part(f,O,u,vent(),{moi:0,large:N.large},q=>arrive(p,q));v.perce=()=>{p.touche=v.pomme};p.vol=v;p.etat='vol';p.T=0;p.fin=v.at(v.pomme&&!(v.h.o||v.h.sorte==='cloche')?v.pomme.T:v.T);p.perdue=null;if(!v.h.o&&!v.pomme&&v.h.sorte!=='cloche'){let cache=v.h.sorte==='loin';for(let i=2;i<19&&!cache;i++){const u=i/20,x=mix(P0.x,p.fin[0],u),z=mix(P0.z,p.fin[2],u);cache=mix(1.6,p.fin[1],u)<lande.sol(x,z)+.05}const q=manquee(p,v.T),e=cache?0:hypot(p.fin[1]-q[1],p.fin[2]-q[2])/2;if(cache)p.fin=[...q];p.perdue={C:p.fin.map((x,i)=>(x+q[i])/2),e:min(7,e)+1.25}}
  const pts=v.pomme?B.valeur(v.pomme,false,0):B.valeur(v.h,p.manche===2),beau=v.fendue||v.h.sorte==='cloche'||p.dernier&&pts>=8||pts>=10&&hypot(p.fin[0]-O[0],p.fin[2]-O[2])>27;p.suivie=beau&&v.T>.4&&p.mode!=='essai'||!!v.fendue;p.libre=p.mode==='essai';if(p.suivie)suspend(1.7,clamp(v.T/1.75,.2,.55))
 }
 const manquee=(p,T9)=>{if(p.sorte==='roue')return [B.roue.x,B.roue.g.position.y,B.roue.z];if(p.sorte==='pantin')return B.milieu('pantin',0,T9);if(p.sorte==='pomme')return [B.lanceur.x,lande.sol(B.lanceur.x,B.lanceur.z)+1.7,B.lanceur.z];if(p.sorte==='paillon')return B.milieu('paillon',p.i);let m=9,k=0;for(const [i,q] of B.paillons.entries()){const f=abs(angleDiff(atan2(p.E[0]-q.x,p.E[2]-q.z),p.hv));if(f<m){m=f;k=i}}return B.milieu('paillon',k)}
 const ecran=(q)=>{Va.set(...q).applyMatrix4(town.matrixWorld).project(camera);return [(Va.x*.5+.5)*innerWidth,(.5-Va.y*.5)*innerHeight]}
 const mots={10:['En plein c\u0153ur !','Dans l\u2019or !'],15:['La cloche !'],0:['À côté','Pas loin','Dans l\u2019herbe']}
 const arrive=(p,v)=>{
  if(pastime!==p)return;const h=v.pomme||v.h,finale=p.manche===2;let n=B.valeur(h,finale,0),texte='+'+n;const plus=v.fendue?5:0;n+=plus;p.pts[0]+=n;p.serie.push(n);p.bilan.push({sorte:h.sorte,n,fendue:!!v.fendue});p.etat='voir';p.T=0;p.hud?.maj(p.pts)
  if(v.fendue){p.faits.add('fendue');texte='+'+n;F.titre('Flèche fendue !','Cinq points de mieux',2.4);suspend(.5,.3);cheer(1)}else if(h.sorte==='cloche'){p.faits.add('cloche');F.titre('La cloche !','Toute la colline l\u2019a entendue',2.2);cheer(1)}
  else if(n>=10){cheer(.75);tone(784,1174,.18,'triangle',.07);tone(1174,1568,.2,'triangle',.05)}else if(n>=6)cheer(.3)
  const [x,y]=ecran(p.fin);F.points(n?texte:mots[0][floor(Math.random()*3)],x,y,n>=10?'or':n>=6?'bleu':n?'':'rien');if(typeof manette==='object'&&n)manette.secouer?.(.5,.2,70)
  if(p.mode==='essai')p.essais=(p.essais||0)+1
 }
 const marche9={leve:.40,bande:.62,tient:.35,lache:.45}
 const ordonne=(r,sorte,i,dans)=>{r.but={sorte,i};r.dans=dans;r.etat='attend'}
 const cible9=(r)=>{const b=r.but;return x=>B.milieu(b.sorte,b.i,x)}
 const rival=(r,d)=>{
  const n=r.n;if(!n||!r.arc)return;const g=n.os&&n.g.visible;r.arc.m.visible=!!g;r.T=(r.T||0)+d
  if(r.etat==='attend'){r.dans-=d;if(r.dans<=0){r.etat='leve';r.T=0}}
  else if(r.etat==='leve'&&r.T>marche9.leve){r.etat='bande';r.T=0}
  else if(r.etat==='bande'&&r.T>marche9.bande){r.etat='tient';r.T=0}
  else if(r.etat==='tient'&&r.T>marche9.tient*(r===RIV[2]?2.6:r===RIV[1]?1.6:.5)*(pastime?.etat==='voir'?.45:1)&&!(r.but.sorte==='pomme'&&!B.pommes.some(q=>q.qui===r.num&&q.vif&&q.vy<1.2)))decocheRival(r)
  else if(r.etat==='lache'&&r.T>marche9.lache){r.etat='repos';r.T=0;r.fleche=null}
  const k=r.etat==='leve'?ease(r.T/marche9.leve):['bande','tient'].includes(r.etat)?1:r.etat==='lache'?1-ease(r.T/marche9.lache):0;r.k=k;r.tire=r.etat==='bande'?ease(r.T/marche9.bande):r.etat==='tient'?1:0
  if(r.but&&k>0&&r.etat!=='lache'){const X=cible9(r)(.6);r.cap=atan2(n.x-X[0],n.z-X[2]);r.haut=atan2(X[1]-1.1,hypot(X[0]-n.x,X[2]-n.z))+.05}
  if(!g){if(r.fleche&&r.fleche.etat==='corde')r.fleche.y=-60;return}
  const ps=angleDiff(r.cap??W0,n.h),cp=cos(r.haut||0),H=(i,f)=>{const o=n.os,b=OS[i]*12,h=handRest(f);return [0,4,8].map(j=>o[b+j]*h[0]+o[b+j+1]*h[1]+o[b+j+2]*h[2]+o[b+j+3])},L=H('avantG',-1),D9=H('avantD',1),c=cos(n.h),s=sin(n.h),z=n.g.scale,V9=q=>[n.x+(q[0]*c+q[2]*s)*z.x,ground(n.x,n.z)+(n.haut||0)+q[1]*z.y,n.z+(-q[0]*s+q[2]*c)*z.x],G9=V9(L),N9=V9(D9)
  const w=cap(r.cap??W0),dj=[w[0]*cp,sin(r.haut||0),w[1]*cp],dr=norme([w[0]*.62,-.78,w[1]*.62]),q=norme([0,1,2].map(i=>mix(dr[i],dj[i],k))),e=r.tire>0?clamp((((G9[0]-N9[0])*q[0]+(G9[1]-A.main*.58-N9[1])*q[1]+(G9[2]-N9[2])*q[2])/.58-r.arc.D.vide)/r.arc.D.allonge):0
  r.arc.vise(G9[0],G9[1]-A.main*.58,G9[2],...q,.12);r.arc.tire(e,d);if(k>.05&&!r.fleche&&r.etat!=='lache')r.fleche=A.neuve(r.k9,.60)
  if(r.fleche&&r.fleche.etat==='corde'){const f=r.fleche,m=r.arc.point(Va,0,r.arc.coche.z);f.x=m.x+q[0]*A.LONG*.6;f.y=m.y+q[1]*A.LONG*.6;f.z=m.z+q[2]*A.LONG*.6;[f.dx,f.dy,f.dz]=q}
 }
 const decocheRival=r=>{
  const p=pastime?.kind==='arc'?pastime:null,N=TI.niveaux[p?p.niv:0],f=r.fleche||A.neuve(r.k9,.6),O=f.y>-20?[f.x,f.y,f.z]:[r.n.x-.5,1.1,r.n.z],X=cible9(r),L=hypot(X(0)[0]-O[0],X(0)[2]-O[2]),s=r.err*(p?N.adresse:1.6)*(r.but.sorte==='pomme'?r.pomme*1.1:r.but.sorte==='cloche'?1.6:['roue','pantin'].includes(r.but.sorte)?1.15:1)*L,ex=gauss()*s,ey=gauss()*s*.85,ac=vent()
  const {u}=TI.lance(O,x=>{const q=X(x);return [q[0],q[1]+ey,q[2]+ex]},ac,TI.V);r.arc.lache();r.etat='lache';r.T=0;r.fleche=null;if(r.n.close<14)bruits.corde(.35)
  const v=part(f,O,u,ac,{moi:r.num,large:.06},q=>{if(!p||pastime!==p)return;const h=q.pomme||q.h,k=B.valeur(h,p.manche===2,r.num)+(q.fendue?5:0);p.pts[r.num]+=k;p.tirs[r.num]++;p.hud?.maj(p.pts);r.fait=true;if((p.T>.25||p.etat==='pret')&&Math.random()<(k>=10||!k?.55:.12)&&!p.main){F.dit((k>=8?r.bon:r.rate)[floor(Math.random()*(k>=8?r.bon:r.rate).length)],r.nom,2.6)}if(h.sorte==='cloche')cheer(.7)});return v
 }
 metiers.tire12=(Q,n,T9)=>{
  const r=n.rival12;coudes(Q,.5,-.5,.5);if(!r||!(r.k>.01)){Q.px=.02*sin(t*.4+n.graine);mainG(Q,-.27,.66,-.20);mainD(Q,-.02,.66,-.27);if(n.id==='josselin12'){mainD(Q,.22,.66,-.05);Q.cdx=1;Q.cdy=-.1;Q.trz=.05*sin(t*1.1)}Q.urx=.012*sin(t*2+n.graine);Q.sourcil=.2;return}
  const k=ease(r.k),e=r.tire,ps=clamp(angleDiff(r.cap,n.h),-.4,1.9),pi=r.haut||0,u=[-sin(ps)*cos(pi),sin(pi),-cos(ps)*cos(pi)],L0=[.02,1.055,-.175],g=mix(.30,.455,e),q=g-(r.arc.D.vide+r.arc.D.allonge*e)*.58
  Q.mgx=mix(-.27,L0[0]+u[0]*g,k);Q.mgy=mix(.66,L0[1]+u[1]*g+A.main*.58,k);Q.mgz=mix(-.20,L0[2]+u[2]*g,k);Q.mdx=mix(-.02,L0[0]+u[0]*q,k);Q.mdy=mix(.66,L0[1]+u[1]*q,k);Q.mdz=mix(-.27,L0[2]+u[2]*q,k);if(r.etat==='lache')Q.mdx+=.12*k;Q.cgx=-.35;Q.cgy=-.9;Q.cgz=.1;Q.cdx=1;Q.cdy=.22;Q.cdz=.8
  Q.try=clamp(ps,-.6,1.1)*k;Q.trx=.35*pi*k;Q.ury=(ps-1.05)*.5*k;Q.urz=-.35*pi*k;Q.sourcil=-.25*k;if(n.id==='griotte12'&&r.etat==='tient'){Q.clin=.6;Q.trz=.12*sin(t*3)}
 }
 TI.vie=d=>{
  const p=pastime?.kind==='arc'?pastime:null
  for(const [i,r] of RIV.entries()){r.num=i+1;r.k9=r.k;}
  for(const r of RIV){if(!r.n)continue;r.k9=r.plume;if(!p&&(!r.etat||r.etat==='repos')){r.pause=(r.pause??2+Math.random()*6)-d;if(r.pause<0&&!r.n.auJoueur&&r.n.close<34){r.pause=7+Math.random()*9;const u=Math.random();ordonne(r,u<.75?'paillon':'roue',u<.75?floor(Math.random()*4):floor(Math.random()*4),.1)}}rival(r,d)}
  if(!p){let k=0;for(let i=A.fleches.length-1;i>=0;i--)if(A.fleches[i].etat==='plantee'&&++k>14){A.fleches.splice(i,1);break}}
 }
 TI.cadre={b:[.28,.28],c:[.47,.57],y:1.36}
 const NEAR=camera.near,enJoue=(p,d)=>{
  const F9=cap(p.hc.x),b=(P0.x-p.E[0])*F9[0]+(P0.z-p.E[2])*F9[1],l=abs((p.E[0]-P0.x)*F9[1]-(p.E[2]-P0.z)*F9[0]),contre=p.etat!=='intro'&&l<1.3&&b<1.55&&b>-1.6,monte=p.etat==='pret'&&!!p.main&&contre||p.etat==='vol'&&!p.suivie&&p.T<.24&&contre
  p.corps??=F.fondu(a.root);p.corps.vers(contre?0:1,d,.13);a.shadow.visible=p.corps.v>.5;p.arc.m.visible=p.corps.v>.5;if(contre&&p.fleche?.etat==='corde')p.fleche.y=-60
  p.monte=clamp((p.monte||0)+(monte?d/.30:-d/.20));if(p.suivie&&p.etat!=='pret')p.monte=0;const k=.0022*sin(t*1.7),q=p.etat==='pret'
  p.vue.pose({k:p.monte,e:p.e.x,d,fov:p.o.f.x,aspect:camera.aspect||1.4,mx:clamp((p.hv-p.hc.x)*-.55,-.05,.05)+k,my:clamp((p.pv-p.pc.x)*.55,-.05,.05)+k*.7,fleche:q&&p.prend>=.62,prend:q?clamp((p.prend-.5)*2):0})}
 const large=(v,mini)=>max(v,2*Math.atan(Math.tan(mini*deg/2)/(camera.aspect||1.4))/deg)
 const plan=p=>{
  const h=p.hc.x,pi=p.pc.x,F9=cap(h),R9=droite(h),A9=camera.aspect||1.4,s=clamp((A9-.5)/.8),k=ease(p.leve.x)*ease(clamp(p.e.x*1.3)),E=(b,c,y)=>[P0.x-F9[0]*b+R9[0]*c,y,P0.z-F9[1]*b+R9[1]*c]
  if(p.etat==='intro'){let q=p.T,i=0;const L=p.plans;while(i<L.length-1&&q>L[i][0])q-=L[i++][0];const [d,E,E2,C,C2,f=44]=L[i],u=clamp(q/d),z=mix(u,ease(u),.45),saut=p.scene!==i;p.scene=i;return {E:E.map((x,j)=>mix(x,E2[j],z)),C:C.map((x,j)=>mix(x,C2[j],z)),fov:large(f,30),w:60,colle:true,saut}}
  if(p.etat==='vol'&&p.suivie){const v=p.vol,q=v.at(min(v.t,v.T)),d=norme(vitesse(v.u,v.ac,min(v.t,v.T))),l=mix(1.0,1.2,s),z=clamp(v.t*7);return {E:[q[0]-d[0]*l,q[1]-d[1]*l+.30,q[2]-d[2]*l-mix(.34,.58,s)],C:[q[0]+d[0]*1.1,q[1]+d[1]*1.1-.02,q[2]+d[2]*1.1],fov:large(40,24),w:z<1?22:60,colle:v.t>.16}}
  if(p.etat==='voir'&&p.suivie){const f=p.fin,L=hypot(f[0]-P0.x,f[2]-P0.z),u=[(P0.x-f[0])/L,(P0.z-f[2])/L],a9=.32+.20*min(1.6,p.T),haute=p.vol?.h?.sorte==='cloche',r=haute?3.9:2.2,c=cos(a9),q=sin(a9);return {E:[f[0]+(u[0]*c+u[1]*q)*r,f[1]+(haute?-1.15:.35),f[2]+(u[1]*c-u[0]*q)*r],C:f,fov:large(38,26),w:5}}
  if((p.etat==='vol'||p.etat==='voir')&&p.perdue){const q=p.perdue,O=E(mix(...TI.cadre.b,s)+.05,mix(...TI.cadre.c,s)+.07,TI.cadre.y+.14),a=clamp(2*Math.atan(q.e/hypot(q.C[0]-O[0],q.C[2]-O[2]))/deg,5,30),u=p.etat==='voir'?1:ease(p.vol.t/max(.2,min(1.4,p.vol.T))*1.1);return {E:O,C:[0,1,2].map(i=>mix(p.X[i],q.C[i],u)),fov:large(a,a),w:p.etat==='voir'?9:7}}
  if(p.etat==='vol'||p.etat==='voir'){const f=p.fin,L=hypot(f[0]-P0.x,f[1]-1.6,f[2]-P0.z),v=p.vol,u=p.etat==='voir'?1:ease(v.t/max(.2,v.T)*1.1);return {E:E(mix(...TI.cadre.b,s)+.05,mix(...TI.cadre.c,s)+.07,TI.cadre.y+.14),C:[0,1,2].map(i=>mix(p.X[i],f[i],u)),fov:large(clamp(2*Math.atan(1.12/L)/deg,5,24),clamp(2*Math.atan(.75/L)/deg,3.6,18)),w:p.etat==='voir'?10:8}}
  const e=1-k,K=TI.cadre,b=mix(mix(...K.b,s),mix(3.3,2.95,s),e),c=mix(mix(...K.c,s),mix(.55,.98,s),e),y=mix(K.y,mix(2.35,2.12,s),e),O=E(b,c,y),d=regard(h,pi-mix(0,.02,e));return {E:O,C:[O[0]+d[0]*20,O[1]+d[1]*20,O[2]+d[2]*20],fov:mix(large(27,21),large(47,36),e),w:p.main?9:5.5}
 }
 const suis=(p,d)=>{
  const q=plan(p),o=p.o;if(q.saut)coupe(p,q);else if(q.colle){for(let i=0;i<3;i++){o.E[i].x=mix(o.E[i].x,q.E[i],1-Math.exp(-d*26));o.E[i].v=0;o.C[i].x=mix(o.C[i].x,q.C[i],1-Math.exp(-d*30));o.C[i].v=0}}else for(let i=0;i<3;i++){glisse(o.E[i],q.E[i],q.w,d);glisse(o.C[i],q.C[i],q.w*1.1,d)}
  glisse(o.f,q.fov,q.w*1.05,d);TI.fov=o.f.x;p.E=o.E.map(x=>x.x);p.C=o.C.map(x=>x.x)
 }
 const coupe=(p,q=plan(p))=>{for(let i=0;i<3;i++){p.o.E[i].x=q.E[i];p.o.C[i].x=q.C[i];p.o.E[i].v=p.o.C[i].v=0}p.o.f.x=q.fov;p.o.f.v=0;TI.fov=q.fov;p.E=[...q.E];p.C=[...q.C]}
 const oeil=()=>{const p=pastime;if(p?.kind!=='arc'||!p.E||sheet)return false;const e=toWorld(p.E[0],p.E[2]),c=toWorld(p.C[0],p.C[2]);camera.position.set(e.x,p.E[1],e.z);camera.lookAt(c.x,p.C[1],c.z);if(p.monte>0)p.vue.suis(camera);return true}
 let mire=null
 const faitMire=b=>{if(!F.dom)return;const S=svg;mire={o:F.el('div','mire12')};mire.bord=S('circle',{r:26,class:'bord'});mire.anneau=S('circle',{r:26,class:'anneau'});mire.point=S('circle',{r:3,class:'point'});mire.crans=[...'12345'].map((_,i)=>{const g=S('g',{class:'cran'});g.append(S('path',{d:'M-9 0h18',class:'bord'}),S('path',{d:'M-9 0h18'}),S('text',{x:17,y:6}));g.lastChild.textContent=i<4?B.paillons[i].pas:'cloche';return g});mire.devant=S('path',{d:'M-7 0h14M0-7v14',class:'devant'});mire.s=S('svg',{viewBox:'-60 -60 120 300'},...mire.crans,mire.bord,mire.anneau,mire.point);mire.o.append(mire.s);mire.d=F.el('div','devant12');mire.d.append(S('svg',{viewBox:'-10 -10 20 20'},mire.devant));b.append(mire.o,mire.d)}
 const montreMire=p=>{
  if(!mire)return;const on=p.etat==='pret'&&p.leve.x>.25&&p.X;mire.o.classList.toggle('la',!!on);const N=TI.niveaux[p.niv];let dv=false
  if(on){
   const d=regard(p.hv,p.pv);Va.set(p.E[0]+d[0]*20,p.E[1]+d[1]*20,p.E[2]+d[2]*20).applyMatrix4(town.matrixWorld).project(camera);const x=(Va.x*.5+.5)*innerWidth,y=(.5-Va.y*.5)*innerHeight,e=p.e.x;mire.o.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`
   {const R9=(mix(42,17,ease(e))+(p.tenu>4.2?1.6*sin(t*30):0)).toFixed(1);mire.anneau.setAttribute('r',R9);mire.bord.setAttribute('r',R9)}{let k=p.sorte==='paillon'?p.i:-1,m=9;if(k<0)for(const [i,q] of [...B.paillons,...p.sorte==='libre'?[B.cloche]:[]].entries()){const f=abs(angleDiff(atan2(p.E[0]-q.x,p.E[2]-q.z),p.hv));if(f<m){m=f;k=i}}mire.k=k}mire.o.classList.toggle('plein',e>.97);mire.o.classList.toggle('las',p.tenu>4.2)
   for(const [i,c] of mire.crans.entries()){const v=N.aide===1&&(i<2||['paillon','libre'].includes(p.sorte)&&(i<4||p.sorte==='libre')),q=i<4?B.paillons[i]:B.cloche;c.style.display=v?'':'none';if(v){const L=hypot(q.x-P0.x,q.z-P0.z),T9=L/force(max(.35,e)),ang=Math.atan(.5*TI.G*T9*T9/L),px=Math.tan(ang)/Math.tan(TI.fov*deg/2)*innerHeight/2;c.setAttribute('transform',`translate(0 ${px.toFixed(1)})`);c.classList.toggle('la',i===mire.k)}}
   if(N.aide===2&&['pantin','roue','pomme'].includes(p.sorte)&&e>.5){const i=p.sorte==='roue'?p.roue():0,q=p.sorte==='pomme'?B.pommes.find(q=>q.qui===0&&q.vif):true;if(q){const O=p.O,j=p.sorte==='pomme'?B.pommes.indexOf(q):i,M9=B.milieu(p.sorte,j,0),T9=hypot(M9[0]-O[0],M9[1]-O[1],M9[2]-O[2])/force(e),X=B.milieu(p.sorte,j,T9+.05),[u,v]=ecran(X);mire.d.style.transform=`translate(${u.toFixed(1)}px,${v.toFixed(1)}px)`;dv=true}}
  }mire.d.classList.toggle('la',dv)
 }
 let brise=null
 const faitVent=(b,p)=>{if(!F.dom)return;brise=null;if(TI.niveaux[p.niv].aide===0)return;const o=F.el('div','vent12');const f=svg('path',{class:'flamme'}),m=svg('path',{d:'M0 26V-24',class:'mat'}),r=svg('circle',{cx:0,cy:-26,r:2.6,class:'pomme'});o.append(svg('svg',{viewBox:'-44 -32 88 62'},f,m,r),F.el('span','',''));b.append(o);brise={o,f}}
 const montreVent=p=>{if(!brise)return;const v=B.vent,R9=droite(p.hv||W0),c=sin(v.hv??v.h)*R9[0]+cos(v.hv??v.h)*R9[1],k=clamp(v.vu*1.1),L=38*clamp(.35+k),s=c<0?-1:1,o=t*(3+5*k);let d='M0-22';const P9=[],Q9=[];for(let i=0;i<=6;i++){const u=i/6,x=s*L*u*mix(.35,1,clamp(abs(c)*1.6))*mix(.45,1,k),y=-14+u*(1-k)*24+3.4*k*sin(o-u*5)*u,h=8*(1-.7*u);P9.push(`${x.toFixed(1)} ${(y-h).toFixed(1)}`);Q9.unshift(`${x.toFixed(1)} ${(y+h).toFixed(1)}`)}brise.f.setAttribute('d','M'+[...P9,...Q9].join('L')+'Z');brise.o.lastChild.textContent=abs(c)*v.f<.12?'Calme':v.f<.45?'Doux':v.f<.95?'Franc':'Fort'}
 const tireVent=(p,doux)=>{const [m,M]=TI.niveaux[p.niv].vent,f=doux?.14:m+(M-m)*Math.random(),s=Math.random()<.5?0:PI;Object.assign(B.vent,{h:s+(Math.random()-.5)*1.3,f})}
 const vise0=(p,q,dh=.075,dp=-.045)=>{const E=[P0.x+1.1,1.7,P0.z-.85],L=hypot(q[0]-E[0],q[2]-E[2]);p.bh=atan2(E[0]-q[0],E[2]-q[2])+(Math.random()<.5?-1:1)*dh*(.5+Math.random()*.5);p.bp=atan2(q[1]-E[1],L)+dp}
 const annonce=p=>{
  const M=TI.manches[p.manche],[sorte,i]=M.tirs[p.tir],N=TI.niveaux[p.niv],S=B.etat;p.sorte=sorte;p.i=i;p.dernier=p.tir===M.tirs.length-1;p.etat='pret';p.T=0;p.touche=null;p.lance=0;tireVent(p,p.manche===0&&p.tir===0&&p.niv===0)
  S.roue=sorte==='roue'?[.75,1.0,1.3][p.niv]*(p.tir?-1:1):.30;S.pantins=sorte==='pantin';S.vite=N.vite;for(const r of RIV)r.fait=false
  if(sorte==='paillon'){vise0(p,B.milieu('paillon',i));F.dit(['Le paillon des douze pas','Le paillon des vingt pas','Le paillon des trente pas','Le paillon des quarante pas'][i],'',2)}
  else if(sorte==='roue'){vise0(p,[B.roue.x,B.roue.g.position.y,B.roue.z],.05,-.02);F.dit(p.tir?'La roue repart dans l\u2019autre sens':'Vise une cible de la roue, là où elle sera','',2.4)}
  else if(sorte==='pantin'){vise0(p,[B.rail.x,B.voie(57)+1.2,57],.02,-.03);F.dit('Un pantin traverse : vise devant lui','',2.4)}
  else if(sorte==='pomme'){vise0(p,[B.lanceur.x,lande.sol(B.lanceur.x,B.lanceur.z)+3.0,B.lanceur.z-.6],.02,-.02);F.dit('Bande l\u2019arc : les pommes partent quand tu es en joue','',2.8)}
  else{vise0(p,[-86,12,57.4],.03,-.03);if(!p.tir)F.dit('Le plus loin rapporte le plus. La cloche vaut quinze','',3)}
  RIV.forEach((r,k)=>{const b=sorte==='paillon'?['paillon',i]:sorte==='roue'?['roue',(k+floor(Math.random()*2))%4]:sorte==='pantin'?['pantin',0]:sorte==='pomme'?['pomme',k+1]:r.finale;ordonne(r,b[0],b[1]||0,sorte==='pomme'?99:r.tot[0]+(r.tot[1]-r.tot[0])*Math.random()+(p.tir===0?.5:0))})
  p.reste=M.tirs.length-p.tir;dessineReste(p)
 }
 const dessineReste=p=>{if(!p.cadre)return;p.cadre.replaceChildren(...Array.from({length:TI.manches[p.manche].tirs.length},(_,i)=>F.el('i',i<p.tir?'tiree':i===p.tir?'la':'')))}
 const intro=p=>{
  const M=TI.manches[p.manche];p.etat='intro';p.T=0;p.tir=-1;if(p.cadre)p.cadre.replaceChildren();F.titre(M.nom,M.dit,2.7);tone(392,523,.22,'triangle',.07);later?.(()=>tone(523,784,.3,'triangle',.07),190);B.etat.pantins=p.manche===1;B.etat.vite=1.6;B.etat.roue=p.manche===1?.9:.3
  const c=B.milieu('cloche');p.scene=-1;p.plans=[
   [[1.5,[-55.9,1.80,59.2],[-55.5,1.72,55.4],[-51.2,1.30,57.2],[-51.2,1.24,56.3],40],[1.5,[-57.0,2.5,55.2],[-61.0,3.7,54.0],[-68.5,2.7,57.4],[-77,5.4,57],44]],
   [[2.9,[-61.4,2.9,60.6],[-64.4,4.6,53.4],[-66.4,2.9,57.9],[-74,5.2,57.6],44]],
   [[2.9,[c[0]+6.2,c[1]-1.3,c[2]+3.0],[c[0]+9.5,c[1]-1.6,c[2]+1.2],[c[0],c[1]+.2,c[2]],[c[0]-1,c[1]-.6,c[2]],42]]][p.manche];p.dure=p.plans.reduce((n,q)=>n+q[0],0)
 }
 const classe=p=>[0,1,2,3].map(i=>({i,score:p.pts[i]})).sort((x,y)=>y.score-x.score||x.i-y.i),qui=i=>i?RIV[i-1].nom:'Toi',plumeDe=i=>A.plumes[i?RIV[i-1].plume:TI.plume()]
 const lignes=p=>classe(p).map(q=>({nom:i9(q.i),score:q.score,moi:!q.i,a:plumeDe(q.i).a})),i9=i=>i?RIV[i-1].long:'Toi'
 const entre=p=>{p.etat='entre';p.T=0;const n=p.manche+1;F.panneau({titre:['Première manche','Deuxième manche'][p.manche],sous:'Ensuite : '+TI.manches[n].nom.toLowerCase(),lignes:lignes(p),ecrit:F.jeux.arc.ecrit,boutons:[['Continuer',p.valide=()=>{if(p.etat==='entre'){F.leve();p.manche++;intro(p)}}]]})}
 const resultat=p=>{if(p.resultat)return p.resultat;const C=classe(p),place=C.findIndex(q=>!q.i)+1,premier=TI.manches[0].tirs.length;if(p.serie.slice(0,premier).every(n=>n>=10))p.faits.add('sansfaute');return p.resultat={place,...F.fini('arc',p.niv,p.pts[0],{place,faits:[...p.faits]})}}
 const bilan=p=>{
  p.etat='bilan';p.T=0;const r=resultat(p),place=r.place
  F.panneau({titre:['Le prix est à toi !','Deuxième place','Troisième place','Quatrième place'][place-1],sous:r.record?'Ton meilleur concours':'Ton record : '+F.jeux.arc.ecrit(F.meilleur('arc',p.niv)),lignes:lignes(p),ecrit:F.jeux.arc.ecrit,note:r.prime?'Prime du jour : +'+r.prime+' pièces':place===1?'La prime du jour est déjà dans ta bourse.':'',lots:r.lots,boutons:[['Encore',p.valide=()=>{const n=p.niv,m=p.mode;p.end();TI.commence(m,n)}],['Ranger l\u2019arc',()=>p.end()]]})
  if(place===1){cheer(1);for(const [i,f] of [523,659,784,1046].entries())later?.(()=>tone(f,f,.30,'triangle',.08),i*140);if(r.prime)later?.(coinSound,700)}else cheer(.4)
 }
 const solde=p=>{for(const r of RIV){if(r.fait||r.dans>90||!['attend','leve','bande','tient'].includes(r.etat))continue;if(r.but.sorte==='pomme'&&!B.pommes.some(q=>q.qui===r.num&&q.vif)){r.etat='repos';r.fait=true;continue}decocheRival(r)}for(const v of [...TI.vols])if(v.moi&&v.fin){const f=v.fin;v.fin=null;f(v)}}
 const suite=p=>{if(p.mode!=='essai'&&p.tir>=0)solde(p);if(p.mode==='essai'){p.etat='pret';p.T=0;p.sorte='libre';if(p.essais%4===0&&p.essais!==p.ventA){p.ventA=p.essais;tireVent(p)}return}p.tir++;if(p.tir<TI.manches[p.manche].tirs.length)annonce(p);else if(p.manche<2)entre(p);else bilan(p)}
 const pas=d=>{
  const p=pastime;p.T+=d;p.arrive=min(1,p.arrive+d*2.2);{const k=ease(p.arrive),w=toWorld(mix(p.de[0],P0.x,k),mix(p.de[1],P0.z,k));a.x=w.x;a.z=w.z;here=toTown(a.x,a.z);a.floor=ground(here.x,here.z)}
  if(held&&!p.main&&!p.cle){p.cle=true;if(['entre','bilan'].includes(p.etat)){if(p.T>.5){p.valide?.();return}}else if(p.passe()){}else if(!bande(p,'clef'))p.cleAttend=true}else if(held&&p.cleAttend&&p.etat==='pret'&&bande(p,'clef'))p.cleAttend=false
  if(!held&&p.cle){p.cle=p.cleAttend=false;if(p.main==='clef')lache(p)}
  if(p.attend&&p.etat==='pret'&&p.T>.12&&bande(p,p.attend.id)){p.der=[p.attend.x,p.attend.y,F.ms()];p.attend=null}
  {const c=controls(),x=c.strength?1:0;if(x||keys.size){let u=stickX,v=stickZ;u+=+(keys.has('KeyD')||keys.has('ArrowRight'))- +(keys.has('KeyA')||keys.has('KeyQ')||keys.has('ArrowLeft'));v+=+(keys.has('KeyS')||keys.has('ArrowDown'))- +(keys.has('KeyW')||keys.has('KeyZ')||keys.has('ArrowUp'));const L=hypot(u,v);if(L>.05){p.elan=min(1,(p.elan||0)+d*1.6);const s=(60+330*p.elan*min(1,L))*d*innerHeight/820;pousse(p,u/L*s*min(1,L),v/L*s*min(1,L),200)}else p.elan=0}}
  {const dy=angleDiff(yaw,p.yaw),dq=pitch-p.pitch;if(abs(dy)+abs(dq)>1e-5&&p.arrive>=1){p.bh+=dy*.42;p.bp-=dq*.42}p.yaw=yaw=p.yaw0;p.pitch=pitch=.16;p.bh=clamp(p.bh,W0-.43,W0+.43);p.bp=clamp(p.bp,-.12,.46)}
  const N=TI.niveaux[p.niv],plein=p.e.x>.97;glisse(p.leve,p.main||p.etat==='vol'||p.suit>0?1:0,p.main?11:5.5,d);p.suit=max(0,p.suit-d);if(p.etat!=='intro'&&p.etat!=='bilan')p.prend=min(1,p.prend+d*(p.suit>0?0:1.9));if(p.prend>=.62&&!p.fleche&&p.etat!=='vol'){p.fleche=A.neuve(TI.plume());foley(900,600,.05,.08)}
  if(p.main&&p.prend>=.95){p.e.x=min(1,p.e.x+d/.72*(1.15-.35*p.e.x));p.tenu=plein?p.tenu+d:0;if(!plein&&(p.gri=(p.gri||0)-d)<0){p.gri=.085;foley(150+170*p.e.x,110+120*p.e.x,.055,.028+.02*p.e.x)}if(!plein&&p.e.x>=.97)tone(660,680,.05,'triangle',.05)}else if(!p.main)p.e.x=max(0,p.e.x-d*3.2)
  p.phase+=d;glisse(p.vh,p.bh,p.main?26:9,d);glisse(p.vp,p.bp,p.main?26:9,d);p.h=p.vh.x;p.p=p.vp.x;bornes(p);const s=p.e.x>.2?tremble(p):[0,0];p.hv=p.h+s[0]*p.e.x;p.pv=p.p+s[1]*p.e.x;p.trace.push([p.hv,p.pv,t]);if(p.trace.length>30)p.trace.shift();glisse(p.hc,p.h,p.main?17:7,d);glisse(p.pc,p.p,p.main?17:7,d)
  if(p.E){if(p.etat==='pret'){const r=regard(p.hv,p.pv);p.X=sous(p,p.E,r);let f=1;const L=p.sorte==='paillon'?[p.i]:p.sorte==='libre'?[0,1,2,3]:[];for(const i of L){const q=B.milieu('paillon',i),D=hypot(q[0]-p.E[0],q[1]-p.E[1],q[2]-p.E[2]),c=((q[0]-p.E[0])*r[0]+(q[1]-p.E[1])*r[1]+(q[2]-p.E[2])*r[2])/D,m=Math.acos(clamp(c,-1,1))*D/B.paillons[i].r;f=min(f,mix(.52,1,ease((m-.5)/1.1)))}p.frein=N.aide===1?mix(1,f,.4):f}else p.frein=1
   p.dir=p.X&&p.O?regler(p):regard(p.hv,p.pv)}
  a.h+=angleDiff(gateAngle+p.hv-p.psi,a.h)*min(1,d*(p.main?13:8));tenir(p,d);{const D9=p.D,c=p.arc.point(Vc,0,p.arc.coche.z);p.tete=[c.x+D9[0]*A.LONG,c.y+D9[1]*A.LONG,c.z+D9[2]*A.LONG]}
  if(p.etat==='intro'){if(p.T>p.dure||p.saute){p.saute=false;p.suivie=false;suite(p);const q=plan(p);q.E[0]+=.9;q.E[1]+=.25;coupe(p,q)}}
  else if(p.etat==='pret'){
   if(p.mode==='essai'&&t>(p.hop??t+4)){p.hop=t+6.5;B.lancer([[0,A.plumes[TI.plume()].a]],N.haut);foley(600,240,.12,.2)}else if(p.mode==='essai')p.hop??=t+4
   if(p.sorte==='pomme'&&!p.lance&&p.tenu>.25){p.lance=t;B.lancer([[0,A.plumes[TI.plume()].a],...RIV.map((r,i)=>[i+1,A.plumes[r.plume].a])],N.haut);foley(600,240,.12,.2);tone(392,880,.16,'triangle',.06);RIV.forEach((r,i)=>r.dans=[.0,.12,.3][i])}
   if(p.sorte==='pomme'&&p.lance&&!B.pommes.some(q=>q.qui===0&&q.vif)&&t-p.lance>.4&&p.main){p.lance=0;p.tenu=0;for(const r of RIV)if(r.etat==='attend')r.dans=99;F.dit('Raté ? On relance, garde l\u2019arc bandé','',1.8)}
   if(!p.lecon&&p.mode!=='essai'&&p.manche===0){const n=!p.main?0:p.e.x<.97?1:2;if(n!==p.dit9){p.dit9=n;F.consigne([{doigt:'Pose le doigt et garde-le',souris:'Appuie et garde appuyé',touches:'Tiens la touche Entrée',manette:'Tiens {A}'},{doigt:'Glisse pour viser',touches:'Vise avec les flèches',manette:'Vise avec un manche'},{doigt:'Lâche !'}][n],9)}}}
  else if(p.etat==='vol'){p.lecon=true;if(p.vol?.h.sorte==='loin'&&p.vol.t>1.5)p.vol.t=max(p.vol.t,p.vol.T-.02);if(!F.etat.faits.tir){F.etat.faits.tir=1;F.garder()}if(p.vol.fini)p.vol=null}
  else if(p.etat==='voir'){
   for(const r of RIV)if(!r.fait&&r.etat==='attend'&&p.mode!=='essai'&&r.dans<90)r.dans=min(r.dans,.12+.4*RIV.indexOf(r)*.5)
   const tous=p.mode==='essai'||p.sorte==='libre'&&!p.dernier||RIV.every(r=>r.fait||r.dans>90),D9=p.suivie?1.9:p.mode==='essai'?.75:1.05;if(p.T>D9&&(tous||p.T>(p.dernier?6:3.4))||p.saute&&p.T>.35){p.saute=false;const s=p.suivie;p.suivie=false;suite(p);if(s&&p.etat==='pret'){p.hc.x=p.bh;p.pc.x=p.bp;p.vh.x=p.bh;p.vp.x=p.bp;p.leve.x=0;coupe(p)}}}
  suis(p,d);TI.fov=p.o.f.x;enJoue(p,d)
 }
 TI.plume=()=>A.plumes[F.etat.choix.plume]?F.etat.choix.plume:'ecarlate';TI.arc=()=>{const k=F.etat.choix.arc,D=A.dessins[k];return D&&(!D.lot||F.etat.lots.includes(D.lot))?k:'if'}
 const touche=k=>{const p=pastime;if(k==='leave'){p.end();return}}
 TI.commence=(mode='concours',niv=0)=>{
  hush();closeSheet?.();goal=null;const rode=a.ride?.kind;if(a.ride)dismount(a,true);B.batir();A.poser();A.vide();TI.vols.length=0;B.pommes=[];for(const r of RIV){r.etat='repos';r.fleche=null}
  const de=toTown(a.x,a.z),v=camera.getWorldDirection(V()),e=toTown(camera.position.x,camera.position.z),c=toTown(camera.position.x+v.x*9,camera.position.z+v.z*9),b=F.ouvre('arc'),p={kind:'arc',mode,niv,label:'Bander',etat:'pret',sorte:'libre',T:0,manche:0,tir:-1,pts:[0,0,0,0],tirs:[0,0,0,0],serie:[],bilan:[],faits:new Set(),arrive:0,de:[de.x,de.z],trace:[],lecon:!!F.etat.faits.tir,essais:0,
   h:W0,p:.05,bh:W0,bp:.05,hv:W0,pv:.05,vh:res(W0),vp:res(.05),hc:res(W0),pc:res(.05),dir:[-1,0,0],e:res(0),leve:res(0),veut:0,main:null,tenu:0,phase:0,suit:0,prend:0,frein:1,psi:.3,fleche:null,arc:new A.Arc(TI.arc()),vue:new A.Vue(TI.arc(),TI.plume(),a),yaw,yaw0:yaw,pitch:.16,
   o:{E:[res(e.x),res(camera.position.y),res(e.z)],C:[res(c.x),res(camera.position.y+v.y*9),res(c.z)],f:res(49)},step:pas,key:touche,oeil,roue(){let m=9,k=0;for(let i=0;i<4;i++){const q=B.milieu('roue',i,0),d=hypot(q[1]-p.X[1],q[2]-p.X[2]);if(d<m){m=d;k=i}}return k},doigt:(q,x)=>doigt(p,q,x),passe(){if(['intro','voir'].includes(p.etat)&&p.T>.3){p.saute=true;return true}return false},
   end(){
    if(pastime!==p)return;if(p.etat==='vol'&&p.vol?.fin){const f=p.vol.fin;p.vol.fin=null;f(p.vol)}if(mode!=='essai'&&!p.resultat&&p.manche===2&&p.serie.length===12){solde(p);F.solder(resultat(p),p.resultat.place)}p.arc.finit();p.vue.finit();p.corps?.finit();a.shadow.visible=true;if(p.fleche)A.ote(p.fleche);p.sac?.removeFromParent();a.pose=null;B.etat.pantins=false;B.etat.roue=.3;B.vent.f=.4;pastime=null;F.ferme();hush();hudKey='';mire=brise=null;camera.near=NEAR;camera.updateProjectionMatrix();for(const l of a.legs||[]){l.px=null;l.swing=null}
    if(p.E&&roam.active){a.h=gateAngle+W0;yaw=a.h+.35;pitch=.16;zoom=7.06;kept=null;TI.sortie=TI.fov;focus.x=focus.y=focus.z=0}for(const r of RIV)if(r.etat==='attend')r.etat='repos';if(rode&&roam.active&&!roomNow)mountUp(a,rode,true)}}
  pastime=p;a.calm=1;a.armed=false;a.pose=TI.pose;F.presents();p.sac=group(a.body,.30,-.16,.10);{const M=new Mason();carquois9(M,A.plumes[TI.plume()].a,F.etat.lots.includes('carquois'));M.build(p.sac,{material:A.matiere()})}p.sac.rotation.set(-.22,.3,-.20)
  if(b){if(mode!=='essai'){p.hud=F.fanions([0,1,2,3].map(i=>({...plumeDe(i),nom:qui(i),moi:!i})));p.cadre=F.el('div','reste12');b.append(p.cadre)}faitVent(b,p);faitMire(b)}
  if(mode==='essai'){tireVent(p);Object.assign(B.etat,{roue:.6,pantins:true,vite:TI.niveaux[niv].vite});vise0(p,B.milieu('paillon',0),.02,-.02);p.etat='pret';F.dit('Tire où tu veux, aussi longtemps que tu veux','',3)}else intro(p)
  hudKey='';return p
 }
 const carquois9=(M,plume,or=true)=>{B.carquois(M,0,0,0,plume);if(or)for(const v of [-.10,.03,.13])M.lathe(0,v,0,[[.092,-.007],[.0985,-.003],[.0985,.003],[.092,.007]],0xf0c050,0,14)}
 const LOTS={carquois:{jeu:'arc',fait:'premier0',nom:'Le carquois des Lices',dit:'Cerclé d\u2019or. Tu le portes au pas de tir.',comment:'Première place par petite brise',forme:M=>carquois9(M,0xe0342c),vue:{ry:.5,rz:.35}},
  arclune:{jeu:'arc',fait:'premier1',nom:'La Lune claire',dit:'Un arc bleu de nuit, un croissant à chaque bout.',comment:'Première place par bon vent',forme:M=>A.dessins.lune.forme(M,.25),vue:{ry:PI/2-.35}},
  laurier:{jeu:'arc',fait:'premier2',nom:'La couronne de laurier',dit:'Elle se pose sur le heaume.',comment:'Première place par grand vent',ou:'tete'},
  arcsoleil:{jeu:'arc',fait:'premier2',nom:'Le Grand soleil',dit:'Le plus bel arc de la ville.',comment:'Première place par grand vent',forme:M=>A.dessins.soleil.forme(M,.25),vue:{ry:PI/2-.35}},
  arcpaon:{jeu:'arc',fait:'fendue',nom:'La Roue du paon',dit:'Trois plumes à chaque bout.',comment:'Fendre une flèche',forme:M=>A.dessins.paon.forme(M,.25),vue:{ry:PI/2-.35}}}
 Object.assign(F.lots,LOTS);A.dessins.lune.lot='arclune';A.dessins.soleil.lot='arcsoleil';A.dessins.paon.lot='arcpaon'
 if(typeof panes==='object'){wares.arc12={label:'Le tir',items:{}};panes.arc12=(body,cta)=>F.fiche(body,cta,'arc',{bouton:'Entrer au concours',lance:n=>TI.commence('concours',n),essai:n=>TI.commence('essai',n),options:refaire=>{
  const L=F.el('div','arcs12'),P9=F.el('div','plumes12');for(const k of A.ordre){const D=A.dessins[k],eu=!D.lot||F.etat.lots.includes(D.lot),b=button('',()=>{if(!eu)return;F.etat.choix.arc=k;F.garder();foley(420,240,.16,.1);refaire()},'arc12'+(k===TI.arc()?' on':'')+(eu?'':' clos')),c=document.createElement('canvas');b.disabled=!eu;b.setAttribute('aria-pressed',String(k===TI.arc()));b.append(c,F.el('strong','',D.nom),F.el('small','',eu?D.dit:F.lots[D.lot].comment));L.append(b);F.portrait(c,M=>D.forme(M,.22),{ry:PI/2-.30,rz:.18,large:110,haut:128})}
  for(const [k,q] of Object.entries(A.plumes)){const b=button('',()=>{F.etat.choix.plume=k;F.garder();foley(900,600,.06,.1);refaire()},'plume12'+(k===TI.plume()?' on':''));b.style.setProperty('--a',F.couleur(q.a));b.style.setProperty('--b',F.couleur(q.b));b.setAttribute('aria-label','Plumes '+q.nom.toLowerCase());b.setAttribute('aria-pressed',String(k===TI.plume()));b.append(F.el('i'),F.el('span','',q.nom));P9.append(b)}
  return [F.el('h3','','Ton arc'),L,F.el('h3','','Tes plumes'),P9]}})}
 TI.accueille=()=>openSheet({id:'tiralarc',name:'Le concours d\u2019arc',who:'Cornebut',tabs:['arc12'],say:'Tiens pour bander, glisse pour viser, et lâche quand ton c\u0153ur est d\u2019accord.',facing:-W0})
 doors.push({id:'tiralarc',name:'Tirer à l\u2019arc',x:-49.45,z:57.2,facing:W0,open:TI.accueille})
 listeners.push(name=>{
  if(!roam.active||!B.bati)return
  if(name==='draw'){for(const g of [B.roue.g,B.cloche.g])if(g){const v=hypot(here.x-B.pas.x,here.z-B.pas.z)<27;if(g.userData.sombre!==v){g.userData.sombre=v;g.traverse(o=>{if(o.isMesh)o.castShadow=v&&!R.software})}}
   const d=clamp(t-(TI.avant??t),0,.1);TI.avant=t;if(!d||roomNow||!B.maille.visible&&pastime?.kind!=='arc')return;TI.vie(d);TI.avance(d)}
  else if(name==='view'){const p=pastime?.kind==='arc'&&!sheet?pastime:null;if(p){camera.fov=TI.fov;camera.updateProjectionMatrix();montreMire(p);montreVent(p)}else if(TI.sortie){camera.near=NEAR;TI.sortie=mix(TI.sortie,49,.14);if(abs(TI.sortie-49)<.2)TI.sortie=0;else{camera.fov=TI.sortie;camera.updateProjectionMatrix()}}}
 })
 {const avant=enVue;enVue=function(k,x,z){const L=avant(k,x,z);return k==='lices'||k==='allee'&&x<-21?L+' tir':L}}
 const c12=(k,o)=>caracteres[k]={salut:'main',faire:[['tire12',40]],...o};c12('josselin12',{tenue:'hanches'});c12('eglantine12',{tenue:'ballants',salut:'tete'});c12('griotte12',{tenue:'ventre',salut:'main'});caracteres.cornebut12={tenue:'croises',salut:'chapeau',faire:[['hele',2.4],['appuie',6],['hele',2.4]]}
 const plumet=(M,on,c,x=.17,y=1.60,z=-.02,l=.30)=>{on('tete');for(const s of [-1,1])for(let i=0;i<6;i++){const u=i/6,v=(i+1)/6,w=q=>.045*sin(PI*clamp(.1+q*.85))**.7,p=(q,f)=>[x+f*w(q)+.02*sin(q*3),y+l*q*.75,z+.10+l*q*.85];M.sheet([p(u,0),p(u,s),p(v,s),p(v,0)],i%2?c:mixColor(c,0xffffff,.22),0)}}
 Object.assign(mises,{
  josselin12:{taille:[.93,1.05],port:{urx:-.05,trx:.04,sourcil:.25},spec:{style:'boucles',hair:0xb5482a,skin:skins[1],hat:'beret',hatColor:0xb52a2a,beard:'bouc',top:0xd98a1c,coupe:'losange',c2:0xb5401f,c3:0xfff0c8,basque:'etages',b2:0xfff0c8,b3:0xb5401f,manche:'creves',m2:0xfff0c8,m3:0xb5401f,low:0x6a2f24,bouffant:.3,trim:0xfff0c8,col:'rabat',colC:0xfff6e2,belt:0x5a2a1c,boots:true,iris:0x4a7a3a,bouche:{biais:1,w:.056}}},
  eglantine12:{taille:[.95,1.08],port:{urx:.03},spec:{style:'natte',ruban:0x9fcf6a,hair:0x1f1a1c,skin:skins[4],top:0x3f6b45,coupe:'lacee',c2:0x6fa05a,c3:0xe8d9a8,basque:'devant',b2:0x2f5238,b3:0xcfe0a8,sleeves:0xe9dfc0,manche:'galon',m2:0x3f6b45,m3:0xcfe0a8,low:0x4a3a2a,trim:0xcfe0a8,col:'montant',cape:0x2f5238,belt:0x5a3a22,boots:true,iris:0x5a7a3a,bouche:{w:.042}}},
  griotte12:{taille:[1.04,.90],port:{urx:-.08,trx:-.04,sourcil:.3},spec:{style:'chignonHaut',hair:0xd9d4cc,skin:skins[0],vieux:true,top:0x7a4a9a,coupe:'fleurs',c2:0xf0c0d8,c3:0xf6c244,robe:0x8a5aa8,basque:'etages',b2:0x6a3f88,b3:0xf3d9f0,apron:0xfff4e0,a2:0xb06a8a,bavette:false,sleeves:0xf3e6f0,manche:'uni',m3:0xb06a8a,trim:0xf3d9f0,col:'rabat',colC:0xffffff,belly:.04,belt:0x5a3a6a,nez:[.042,.036,.046],fard:.7,iris:0x5a6a9a,bouche:{w:.052,dy:.016}}},
  cornebut12:{taille:[1.14,.99],port:{urx:.04},spec:{style:'couronne',hair:0x8a7a68,beard:'fleuve',skin:skins[2],hat:'beret',hatColor:0x2f6b46,top:0x8a3226,coupe:'pourpoint',c2:0xa84a34,c3:0xf0c96a,basque:'plis',b3:0xf0c96a,manche:'revers',m2:0xf0c96a,m3:0x5a2018,low:0x3f3226,trim:0xf0c96a,col:'montant',belly:.08,belt:0x3a2218,boots:true,vieux:true,iris:0x5a4a2a}}})
 Object.assign(parures,{
  josselin12(M,on){plumet(M,on,0xf5b52e);gantelet5(M,on,-1,0x6a3a22);on('buste');M.strand([[-.17,1.0,-.12],[.0,.84,-.225],[.19,.65,-.2]],()=>.020,0x5a2a1c,9,5,{flat:1.6})},
  eglantine12(M,on){gantelet5(M,on,-1,0x4a3420);on('tete');minois19.houx(M,{av:34,co:26,ar:18,k:.040,vert:[0x4f8f3a,0x7fbe50],baies:[0xf3a0c0,0xf6d0e0,0xe06a9a],pique:0,L:.095,taille:.021})},
  griotte12(M,on){on('tete');lunettes5(M,0xd9a441,.074);gantelet5(M,on,-1,0x7a5a8a);on('tete');for(const [x,y,z] of [[.16,1.63,.05],[.20,1.58,.09]]){M.ball(x,y,z,.032,.032,.032,0xc01f3a,0,8);M.strand([[x,y+.03,z],[x-.02,y+.08,z-.01]],()=>.005,0x4f7a30,0,4)}},
  cornebut12(M,on){plumet(M,on,0xe0342c,-.17,1.58,.0,.36);on('buste');M.lathe(.23,.66,-.24,[[.010,-.11],[.026,-.02],[.050,.10],[.058,.13],[.050,.128]],0xf2e2bd,0,10,{rz:1.0,rx:.2});M.lathe(.23,.66,-.24,[[.050,.085],[.058,.098],[.054,.112]],0xf0b445,0,10,{rz:1.0,rx:.2});M.strand([[-.17,1.0,-.12],[.02,.82,-.245],[.21,.68,-.25]],()=>.013,0x2f6b46,9,5)}})
 const GENS=[
  {id:'josselin12',name:'Josselin Vif-Argent',job:'Tire plus vite que son ombre',at:RIV[0].at,turn:W0-1.05,do:'tire12',spec:{},lines:['Tu veux un conseil ? Tire avant de réfléchir. Moi, ça me réussit presque.','Une fois, ma flèche est arrivée avant que je la lâche. Demande à n\u2019importe qui.','La cloche ? Je la fais sonner pour réveiller les paresseux.','Églantine gagne souvent. C\u2019est parce que je la laisse finir.']},
  {id:'eglantine12',name:'Dame Églantine',job:'Garde les bois du couchant',at:RIV[1].at,turn:W0-1.05,do:'tire12',spec:{},lines:['Regarde le fanion, puis la cible. Jamais l\u2019inverse.','Quand le vent tourne, attends. Il finit toujours par se raviser.','Je compte trois battements de c\u0153ur, et je lâche au silence.','Les quarante pas ? C\u2019est la distance d\u2019un chevreuil poli.']},
  {id:'griotte12',name:'Mère Griotte',job:'Doyenne des archers',at:RIV[2].at,turn:W0-1.05,do:'tire12',spec:{},lines:['À mon âge, on ne vise plus la cible : on lui demande gentiment.','Les pommes, je les connais. J\u2019en ai épluché dix mille.','Prends ton temps, mon petit c\u0153ur. La cible, elle, n\u2019a rien d\u2019autre à faire.','Celui qui rit de mes lunettes finit derrière moi au classement.']},
  {id:'cornebut12',name:'Maître Cornebut',job:'Tient la butte',at:[-48.95,58.95],turn:-1.15,do:'hele',spec:{},lines:['Trois manches, douze flèches, et la colline pour juge.','L\u2019arc se choisit au plaisir de l\u2019\u0153il. Ils tirent tous aussi droit que toi.','On m\u2019a rendu des flèches plantées dans des choses que je ne nommerai pas.','Fendre une flèche ? J\u2019ai vu ça quatre fois. Trois fois, c\u2019était Griotte.']}]
 TI.peuple=()=>{for(const g of GENS){const n=naitre({...g,keeps:false});if(typeof dits==='object')dits[g.id]={l:g.lines};const r=RIV.find(r=>r.id===g.id);if(r){r.n=n;n.rival12=r;r.plume=r.k;r.k=0;r.etat='repos';r.arc=new A.Arc(r.arc,.58)}}}
 quarter='peuple';works.push(()=>TI.peuple())
 quarter='tir';works.push(()=>{post(-49.55,59.05,.40);meuble(-47.5,54.42,1.8,.5,0,true);meuble(-50.12,54.60,1.08,.66,0)})
}
//@@ cavalcade.js
'use strict'
const cavalcade12={vue:49,on:false}
{
 const C=cavalcade12,F=foire12,{res,glisse}=F,deg=PI/180,Va=V(),Vb=V()
 const ENTREE=[[0,23.5],[0,27],[0,31.5],[0,34.5],[.35,38],[.7,41.5],[.6,45],[.1,48.4],[0,52],[.6,56],[2.6,59.8],[6.5,62.6]]
 const BOUCLE=[[10,64.0],[13.8,65.8],[17.4,66.05],[21,66.1],[24.8,66.15],[28.8,66.3],[32.2,67.9],[34.5,71.3],[34.6,75.05],[34.8,77.5],[33.8,79.25],[33.2,79.85],[33.0,79.95],[30.8,79.4],[30.3,77.7],[30.9,76.15],[32.5,76.0],[32.7,74.3],[32.4,71.85],[31.0,69.5],[27.1,67.4],[26.6,67.95],[24.8,67.9],[21,67.95],[17.4,67.95],[14.0,66.96],[11.4,66.55],[8.4,67.5],[5.7,69.3],[2.7,71.05],[-.5,71.6],[-3.8,70.65],[-7.7,68.95],[-11.2,68.4],[-15.5,68.4],[-21,68.3],[-27,68.4],[-31.4,69.8],[-35.0,74],[-36.9,78.2],[-39.0,80.55],[-42.0,80.55],[-44.6,78.0],[-45.7,74],[-45.9,66],[-45.6,60.5],[-44.4,57.4],[-42.2,56.05],[-39.6,55.98],[-37.2,57.0],[-34.6,60.4],[-31.4,63.8],[-27,65.5],[-21,65.75],[-15.5,65.85],[-12.6,65.6],[-9,64.0],[-5,62.4],[0,61.9],[5,62.3]]
 const ARRIVEE=[-45.85,67.4],PAS=.5
 const HAIES=[{x:.68,z:42.6},{x:12.3,z:65.1,o:1},{x:28.2,z:66.3},{x:20.4,z:67.95,o:1},{x:0,z:71.6},{x:-19.2,z:68.35,o:1},{x:-45.75,z:74.4,un:1},{x:-34.2,z:60.9,o:1},{x:-19.2,z:65.8},{x:-5.17,z:62.52,o:1}]
 const BOTTES=[{x:5.4,z:62.5,cote:1},{x:7.0,z:68.35,cote:-1},{x:-45.9,z:63.6,cote:1},{x:-31.8,z:70.0,cote:-1,o:1},{x:-9.9,z:68.6,cote:1,o:1}]
 const courbe=P=>{const O=[],n=P.length,L=(a,b)=>sqrt(max(1e-3,hypot(b[0]-a[0],b[1]-a[1])));for(let i=0;i<n-1;i++){const a=P[max(0,i-1)],b=P[i],c=P[i+1],e=P[min(n-1,i+2)],t1=L(a,b),t2=t1+L(b,c),t3=t2+L(c,e),m=max(2,Math.round(hypot(c[0]-b[0],c[1]-b[1])/.2));for(let k=0;k<m;k++){const q=t1+(t2-t1)*k/m,O2=[];for(const j of [0,1]){const A1=(t1-q)/t1*a[j]+q/t1*b[j],A2=(t2-q)/(t2-t1)*b[j]+(q-t1)/(t2-t1)*c[j],A3=(t3-q)/(t3-t2)*c[j]+(q-t2)/(t3-t2)*e[j],B1=(t2-q)/t2*A1+q/t2*A2,B2=(t3-q)/(t3-t1)*A2+(q-t1)/(t3-t1)*A3;O2.push((t2-q)/(t2-t1)*B1+(q-t1)/(t2-t1)*B2)}O.push(O2)}}O.push([...P[n-1]]);return O}
 const lisser=(P,k)=>{for(;k--;){const Q=P.map(p=>[...p]);for(let i=1;i<P.length-1;i++)for(const j of [0,1])P[i][j]=Q[i-1][j]*.25+Q[i][j]*.5+Q[i+1][j]*.25}return P}
 const egal=P=>{const O=[[...P[0]]];let r=PAS;for(let i=1;i<P.length;i++){const [x0,z0]=P[i-1],[x1,z1]=P[i],L=hypot(x1-x0,z1-z0);let u=r;while(u<=L){O.push([mix(x0,x1,u/L),mix(z0,z1,u/L)]);u+=PAS}r=u-L}return O}
 const libre9=(x,z,S)=>{let m=9;for(const s of S){const dx=x-s.x,dz=z-s.z;let q;if(s.r)q=hypot(dx,dz)-s.r;else{let u=dx,v=dz;if(s.c!==undefined){u=dx*s.c-dz*s.s;v=dx*s.s+dz*s.c}q=hypot(max(0,abs(u)-s.w),max(0,abs(v)-s.d));if(!q)q=-.01}if(q<m)m=q}return m}
 const aise=(P,S)=>{const n=P.length,N=P.map((p,i)=>{const a=P[max(0,i-1)],b=P[min(n-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1;return [-(b[1]-a[1])/l,(b[0]-a[0])/l]}),pres=P.map(([x,z])=>S.filter(s=>{const r=s.r||hypot(s.w,s.d);return abs(s.x-x)<r+3.4&&abs(s.z-z)<r+3.4})),D=new Float32Array(n),fixe=i=>i*PAS<11,courbe9=P.map((p,i)=>{const a=P[max(0,i-3)],b=P[min(n-1,i+3)];return ((a[0]+b[0]-2*p[0])*N[i][0]+(a[1]+b[1]-2*p[1])*N[i][1])/(9*PAS*PAS)}),plie=P.map((_,i)=>{let m=0;for(let j=max(0,i-7);j<=min(n-1,i+7);j++)if(abs(courbe9[j])>abs(m))m=courbe9[j];return m})
  const place=(i,o)=>min(1.72,libre9(P[i][0]+N[i][0]*o,P[i][1]+N[i][1]*o,pres[i]));for(let tour=0;tour<5;tour++){for(let i=0;i<n;i++){if(fixe(i)||!pres[i].length)continue;let o9=D[i],m=place(i,D[i])+.012;for(let k=-9;k<=9;k++){const o=k*.125;if(o*plie[i]>.10)continue;const g=place(i,o)-.05*abs(o)-.03*abs(o-D[i]);if(g>m){m=g;o9=o}}D[i]=mix(D[i],o9,.8)}for(let k=0;k<9;k++){let av=D[0];for(let i=1;i<n-1;i++){const c=D[i];D[i]=av*.25+c*.5+D[i+1]*.25;av=c}}}
  return egal(lisser(P.map(([x,z],i)=>[x+N[i][0]*D[i],z+N[i][1]*D[i]]),5))}
 C.tracer=()=>{
  if(C.X)return C;const fin=BOUCLE.findIndex(p=>p[0]===-45.9),S=solids.filter(s=>s.x>-62&&s.x<40&&s.z>26&&s.z<88&&!s.toile&&!(typeof s.view==='number'&&s.view===3)),P=aise(egal(lisser(egal(courbe([...ENTREE,...BOUCLE,...BOUCLE.slice(0,fin+7)])),14)),S),n=P.length,X=C.X=new Float32Array(n),Z=C.Z=new Float32Array(n),H=C.H=new Float32Array(n),K=C.K=new Float32Array(n),W=C.W=new Float32Array(n);C.n=n
  P.forEach(([x,z],i)=>{X[i]=x;Z[i]=z});for(let i=0;i<n;i++){const a=max(0,i-1),b=min(n-1,i+1),h=atan2(X[a]-X[b],Z[a]-Z[b]);H[i]=i?H[i-1]+angleDiff(h,H[i-1]):h}
  for(let i=0;i<n;i++){const a=max(0,i-3),b=min(n-1,i+3);K[i]=-(H[b]-H[a])/((b-a)*PAS)}
  const brut=new Float32Array(n);for(let i=0;i<n;i++)brut[i]=libre9(X[i],Z[i],S)-.45
  const voie=(x,z)=>x>14&&x<30||x<-13.5&&x>-29?1.08:x>=30?1.25:x<-40&&z>58&&z<77?2.6:z<36?1.7:z<52?1.35:2.2;for(let i=0;i<n;i++){let m=9;for(let j=max(0,i-2);j<=min(n-1,i+2);j++)m=min(m,brut[j]);W[i]=clamp(min(m,voie(X[i],Z[i])),.30,3)}for(let k=0;k<4;k++)for(let i=1;i<n-1;i++)W[i]=min(W[i],(W[i-1]+W[i]+W[i+1])/3+.02)
  const pres=(x,z,r=1.1)=>{const L=[];for(let i=1;i<n-1;i++){const q=hypot(X[i]-x,Z[i]-z);if(q<r&&q<=hypot(X[i-1]-x,Z[i-1]-z)&&q<hypot(X[i+1]-x,Z[i+1]-z)&&(!L.length||i*PAS-L.at(-1)>6))L.push(i*PAS)}return L}
  C.passages=pres(...ARRIVEE,2.4);C.fin=C.passages.at(-1);C.depart=9.5;C.haies=[];C.bottes=[];HAIES.forEach((o,i)=>{for(const s of pres(o.x,o.z).slice(0,o.un?1:9))C.haies.push({...o,i,s})});BOTTES.forEach((o,i)=>{for(const s of pres(o.x,o.z))C.bottes.push({...o,i,s})});C.haies.sort((p,q)=>p.s-q.s);C.bottes.sort((p,q)=>p.s-q.s)
  C.virages=[];for(let i=floor(C.depart/PAS);i<n;i++){const k=abs(K[i]),v=C.virages.at(-1),q=i*PAS;if(k<.19)continue;if(v&&q-v.b<3.2){v.b=q;v.k=max(v.k,k)}else C.virages.push({a:q,b:q,k,g:Math.sign(K[i])})}C.virages=C.virages.filter(v=>v.b-v.a>1.4&&v.a<C.fin);for(const v of C.virages)v.v=clamp(sqrt(21/v.k),6.3,9.5)
  C.tr=new Float32Array(n);for(let i=1;i<n;i++)C.tr[i]=C.tr[i-1]+(i*PAS<C.depart?0:PAS/min(10.6,sqrt(21/max(.05,abs(K[i])))));return C
 }
 const lit=(A,s)=>{const x=clamp(s/PAS,0,C.n-1.001),i=floor(x);return mix(A[i],A[i+1],x-i)}
 C.en=(s,u=0,o={})=>{const h=lit(C.H,s);o.x=lit(C.X,s)+cos(h)*u;o.z=lit(C.Z,s)-sin(h)*u;o.h=h;return o}
 C.niveaux=[{nom:'Au trot',dit:'Le cheval tient sa voie et saute presque seul.',v:.955,aide:1,mou:1.3,adv:[42.4,43.6,45.0]},{nom:'Au galop',dit:'À toi de prendre les virages et de lancer les sauts.',v:1,aide:.35,mou:.9,adv:[39.0,40.8,42.6]},{nom:'Ventre à terre',dit:'Tout va plus vite. Les autres aussi.',v:1.05,aide:0,mou:.5,adv:[38.6,39.7,40.9]}]
 const temps=s=>{const m=floor(s/60),r=s-m*60;return (m?m+' min ':'')+(m&&r<10?'0':'')+r.toFixed(2).replace('.',',')+' s'}
 C.temps=temps
 const gens=L=>L.map(M=>M.map(([n,s])=>[n,s]))
 const commun={niveaux:C.niveaux,ecrit:temps,bas:true}
 F.ordre.splice(2,0,'montre','haies')
 F.jeux.course={nom:'Contre trois cavaliers',court:'Trois cavaliers',lieu:'La porte',...commun,gens:gens([[['Rosemonde',40.4],['Ysolde',41.5],['Gaspard',42.6],['Garin',51.2]],[['Rosemonde',38.6],['Ysolde',40.2],['Gaspard',41.7],['Isaure',47.0]],[['Rosemonde',36.6],['Ysolde',37.7],['Gaspard',38.8],['Isaure',44.6]]])}
 F.jeux.montre={nom:'Contre la montre',court:'La montre',...commun,gens:gens([[['Rosemonde',38.4],['Ysolde',39.9],['Aubin',44.0]],[['Rosemonde',37.4],['Ysolde',38.9],['Aubin',43.0]],[['Rosemonde',36.2],['Ysolde',37.6],['Aubin',41.5]]])}
 F.jeux.haies={nom:'Course d\u2019obstacles',court:'Les obstacles',...commun,gens:gens([[['Ysolde',39.0],['Rosemonde',40.4],['Garin',47.0]],[['Ysolde',38.4],['Rosemonde',39.9],['Garin',46.0]],[['Ysolde',37.4],['Rosemonde',39.0],['Garin',44.5]]])}
 const RIV=[
  {nom:'Rosemonde',long:'Rosemonde Cours-Vite',monture:'blanc',look:{armure:'argent',cape:'pourpre',cimier:'blanc',lame:'claire',blason:'soleil'},a:0xb04fc0,b:0xffffff,style:{elan:1,garde:.2,virage:.97,saut:.05},mot:'Essaie de voir autre chose que ma cape.'},
  {nom:'Gaspard',long:'Gaspard Tête-au-Vent',monture:'pie',look:{armure:'bronze',cape:'tournoi',cimier:'cornes',lame:'mer',blason:'renard'},a:0xf0a03c,b:0x7a3a1c,style:{elan:1.35,garde:.0,virage:.88,saut:.22},mot:'Premier au premier virage, c\u2019est tout ce qui compte.'},
  {nom:'Ysolde',long:'Ysolde la Patiente',monture:'frison',look:{armure:'jade',cape:'foret',cimier:'eventail',lame:'claire',blason:'forge'},a:0x2f9a66,b:0xf6ead0,style:{elan:.55,garde:1,virage:1.02,saut:.03},mot:'La course se gagne à la fin. Comme la soupe.'}]
 C.rivaux=RIV
 const GS=11.5,VS=4.75
 const cavalier=(o={})=>({s:9.5,u:0,v:0,du:0,y:0,vy:0,end:1,h:0,saute:0,coup:0,fini:null,penal:0,haie:0,mainx:0,elan:0,pousse:0,...o})
 C.avance=(r,c,d,E)=>{
  const w=lit(C.W,r.s),k=lit(C.K,r.s),N=E.N,sol=r.y<=0&&r.vy<=0
  const veut=c.y<-.35?6.4:c.y>.35&&r.end>.02?13.0:10.6;r.pousse=mix(r.pousse,c.y>.35&&r.end>.02?1:0,min(1,d*4));r.end=clamp(r.end+d*(c.y>.35?-.17:c.y<-.35?.20:.055)*(sol?1:.3));let but=veut*N.v*(r.k||1)+r.elan
  if(r.arret!==undefined)but=max(0,(r.arret-r.s)*1.4);r.elan=max(0,r.elan-d*1.35);r.coup=max(0,r.coup-d);if(r.coup>0)but*=.62
  const q9=C.virages[r.vi||0];if(q9){if(r.s<q9.a){if(c.y<-.35&&!c.aide&&r.s>q9.a-14)r.retenu=1}else if(r.s<q9.b){if(!r.vire){r.choc9=0;r.vire=r.v>q9.v*1.13?2:1;if(r.vire===2)E.large?.(r,q9)}but=min(but,q9.v*(r.vire===2?.70:1.06))}
   else{r.vi=(r.vi||0)+1;if(r.vire===2)r.coup=max(r.coup,.3);else if(r.retenu&&!r.choc9){r.elan=min(4,r.elan+2.2+2*clamp((q9.k-.22)/.3));r.end=min(1,r.end+.10);r.virages=(r.virages||0)+1;E.virage?.(r,q9)}r.retenu=r.vire=0}}
  const tenue=12.5*(r.adresse||1),fuite=k*r.v*r.v;if(sol){r.v+=clamp(but-r.v,(r.fini===null?-9:-15)*d,(r.v<5?9:3.6+2.4*r.elan)*d);if(abs(fuite)>tenue)r.v-=min(r.v*.9,(abs(fuite)-tenue)*.17*d)}
  const pousseE=clamp(-(fuite-Math.sign(fuite)*tenue*.55)*(abs(fuite)>tenue*.55?1:0)*(r.vire===2?.26:r.vire===1?.08:.16),-3.6,3.6),vx=sol?c.x*(2.5+.20*r.v)+pousseE:r.du;r.du+=(vx-r.du)*min(1,d*(sol?8.5:.8))
  const cosp=r.v/hypot(r.v,r.du||0)||1;r.s+=r.v*cosp*d/max(.45,1-k*r.u);r.u+=r.du*d
  if(abs(r.u)>w){const g=Math.sign(r.u),f=max(0,r.du*g);r.u=g*w;if(f>.7&&r.v>4){const large=abs(fuite)>tenue*1.5;r.v*=1-min(large?.40:.30,f*(large?.12:.055));if(large)r.coup=max(r.coup,.42);r.choc=min(1,f/4);if(f>1.7)r.choc9=1;r.du=-g*f*.42;E.frotte?.(r,g,f)}else r.du=min(0,r.du*g)*g}
  if(c.saut&&sol&&r.v>3.5){r.vy=VS;r.y=.001;r.saute=1;r.appel=r.s;E.saute?.(r)}
  if(!sol||r.y>0){r.vy-=GS*d;r.y+=r.vy*d;if(r.y<=0){r.y=0;r.vy=0;r.saute=0;E.pose?.(r)}}
  const bond=()=>{r.vy=2.3;r.y=max(r.y,.02);r.saute=1};for(const o of E.haies){if(o.s<r.der||o.s>r.s+1.05||r.vues.has(o))continue;const nez=o.s>r.s;if(nez&&r.y>=.20)continue;r.vues.add(o);const bas=nez||r.y<.50;if(bas){if(o.bas>t){if(r.y<.2)bond();continue}r.v*=N.aide===1?.70:.46;r.coup=N.aide===1?.5:.95;r.elan=0;r.touches=(r.touches||0)+1;bond();E.renverse?.(r,o)}else{r.nettes=(r.nettes||0)+1;const a=o.s-r.appel,b=r.v*.40,q=abs(a-b)/max(1,b);if(q<.42){r.elan=min(3.2,r.elan+(q<.2?2.3:1.3));r.end=min(1,r.end+(q<.2?.20:.10));E.beau?.(r,o,q<.2)}if(r.vy<0&&r.y<.80)E.frole?.(r,o)}}
  for(const o of E.bottes){if(o.s-r.s>1.35||o.s-r.s<-1.0||r.vues.has(o))continue;const g=o.cote,u0=g>0?.10*w:-w-.5,u1=g>0?w+.5:-.10*w;if(r.y<.62&&r.u>u0-.22&&r.u<u1+.22){r.vues.add(o);r.v*=.60;r.coup=.4;r.paille=(r.paille||0)+1;r.du=-g*2.6;E.botte?.(r,o)}}
  r.der=r.s;r.h=lit(C.H,r.s)-atan2(r.du,max(3,r.v))*.8;if(r.fini===null&&r.s>=C.fin){const trop=(r.s-C.fin)/max(1,r.v);r.fini=E.temps-trop+r.penal;E.arrive?.(r)}return r
 }
 const voie9=(r,E,but,w)=>{
  const b=E.bottes.find(o=>o.s>r.s&&o.s-r.s<14),V9=[but];if(b)V9.push(but=-b.cote*w*.72);if(r.voie!==undefined)V9.push(r.voie);const autour=[];for(const q of E.tous){if(q===r||q.fantome)continue;const e=q.s-r.s,devant=e>-3.1&&e<7.5,vue=q===E.moi&&e>=2.8&&e<9;if(!devant&&!vue)continue;autour.push([q.u,devant?6-.35*max(0,e):3]);V9.push(q.u+1.64,q.u-1.64)}
  if(autour.length){const but0=but;let m=1e9;for(const v of V9){const u=clamp(v,-w*.95,w*.95);let k=abs(u-but0)*.6+abs(u-r.u)*.25-(v===r.voie?.35:0);for(const [u9,f9] of autour)k+=f9*max(0,1.58-abs(u-u9));if(b&&(b.cote>0?u>.10*w-.34:u<-.10*w+.34))k+=30;if(k<m){m=k;but=u}}}return r.voie=but}
 C.pense=(r,E,d)=>{
  const c=r.c??={x:0,y:0,saut:false},A9=r.A;c.saut=false;const loin=r.s+r.v*.62,k=lit(C.K,loin),w=lit(C.W,r.s+2),reste=(C.fin-r.s)/C.fin
  let but=clamp(k*9,-1,1)*w*.62*A9.virage+r.biais*w*.35;const h=E.haies.find(o=>o.s>r.s);if(h){const D=h.s-r.s,q=r.v*(.40+r.faute);if(D<q&&D>q-r.v*.05-.35&&r.y<=0&&!r.vues.has(h)&&r.prevu!==h){r.prevu=h;c.saut=true;r.faute=(Math.random()-.5)*2*(.10+A9.saut)}}
  but=voie9(r,E,but,w)
  c.x=clamp((clamp(but,-w*.92,w*.92)-r.u)*1.5-r.du*.22,-1,1);const kv=abs(lit(C.K,r.s+r.v*.45)),vi=C.virages[r.vi||0];if(r.vj!==(r.vi||0)){r.vj=r.vi||0;r.tard=Math.random()<(1-A9.virage)*3?2.4:0}c.y=vi&&r.s<vi.a&&r.v>vi.v*1.05&&vi.a-r.s<(r.v*r.v-vi.v*vi.v)/18+.7-r.tard?-1:0
  const plan=reste>.55?A9.elan:1-.4*A9.garde+(reste<.34?A9.garde*1.2:0);if(c.y===0&&r.end>.18&&plan>.8&&kv<.12&&sin(r.s*.21+r.biais*5)>-.2*plan)c.y=1;return c
 }
 const LARGE9=1.5,LONG9=2.85,etroit=s=>{for(let x=0;x<=14;x++)if(lit(C.W,s+x)*2<LARGE9+.06)return x;return 99}
 const epaule=(L,E,d=1/60)=>{
  const F9=E.file??=new Map(),r0=E.moi
  for(let tour=0;tour<2;tour++)for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
   const p=L[i],q=L[j],e=q.s-p.s,cle=i*8+j;if(abs(e)>LONG9+1.2){F9.delete(cle);continue}
   let tete=F9.get(cle);if(tete===undefined||abs(e)>1.3)F9.set(cle,tete=e>0);if(E.N.aide===1&&abs(e)<=1.3&&(p===r0||q===r0))F9.set(cle,tete=q===r0)
   const A9=tete?q:p,R9=tete?p:q,eg=A9.s-R9.s,f=q.u-p.u,m=LARGE9-abs(f),manque=LONG9-eg
   if(manque<=0){if(m>.25&&manque>-.6)R9.v=min(R9.v,A9.v+.4);continue}
   const ou=etroit(A9.s-1),file=ou<=1||m>.62&&eg>2.0;if(file||ou<99&&manque/2.5>ou/max(4,R9.v)-.12){R9.v=min(R9.v,max(3.6,A9.v-.4-min(2.6,manque*3)));if(file&&m>0){const mord=max(0,min(1.34-abs(f),2.55-eg));R9.s-=min(manque,((ou<=1?1.2:.5)+7*mord)*d);R9.der=min(R9.der,R9.s)}}
   if(m<=0)continue;const g=f?Math.sign(f):(i+j)%2?1:-1,k=min(m,1.7*d+m*.09),pp=max(0,lit(C.W,p.s)+g*p.u),pq=max(0,lit(C.W,q.s)-g*q.u),y=min(k-min(k/2,pp),pq),x=min(k-y,pp);p.u-=g*x;q.u+=g*y
   if((q.du-p.du)*g<0){const n=(p.du+q.du)/2;p.du=n-g*.3;q.du=n+g*.3}if(m>.08&&abs(e)<2.2)E.serre?.(p,q);if(m-x-y>.3&&!file&&eg>.5)R9.v=min(R9.v,A9.v-1.6)}
  for(const p of L){const w=lit(C.W,p.s);p.u=clamp(p.u,-w,w)}}
 C.ecarts={LARGE9,LONG9}
 C.large=s=>lit(C.W,s)
 const BOIS=0x7a4d2c
 const metreHaie=M=>{M.box(0,.105,0,1,.17,.30,0x8a5a34,3);M.box(0,.195,0,1,.022,.33,0xa9713f,3);for(const s of [-1,1])M.box(s*.30,.10,-.158,.05,.13,.02,0xf6ead0,3)
  if(layered)for(let i=0;i<5;i++){futaie.touffe(M,-.40+i*.20,.33,.012*(i%2?1:-1),.165,{graine:40+i,n:7,nf:0,plat:.95,c:i%2?0x5d8f3a:0x548636,sway:.003});futaie.touffe(M,-.40+i*.20,.475,0,.135,{graine:60+i*3,n:6,nf:i%2?2:1,plat:.70,c:i%2?0x6a9c42:0x76a94a,fleurs:[0xffffff,0xf6c244,0xe0608a],sway:.003})}
  else for(let i=0;i<6;i++)M.ball(-.42+i*.168,.36,0,.155,.20,.17,i%2?0x5fa646:0x4f8f3a,6,7,{bump:.10})
  M.box(0,.625,0,1.012,.052,.062,0xfff6e4,3)}
 const poteauHaie=M=>{M.cyl(0,.44,0,.066,.072,.88,0xfff6e4,3,12);for(const y of [.24,.60])M.lathe(0,y,0,[[.070,-.075],[.0755,-.066],[.0745,.066],[.069,.075]],0xc8342a,3,12);M.lathe(0,.88,0,[[.066,0],[.092,.012],[.092,.030],[.050,.046],[.076,.088],[.090,.128],[.076,.170],[.040,.196],[0,.204]],0xf0b445,0,14);M.box(0,.04,0,.17,.08,.66,BOIS,3)}
 const APPEL=4.3,chevrons=M=>{for(let i=0;i<3;i++){const z=.62-i*.62;for(const s of [-1,1])for(const [e,y,c] of [[.040,0,0x4a2412],[0,.005,0xffc22e]]){const P=[[0,y,z-.34-e*1.4],[s*(.88+e),y,z-e*.9],[s*(.88+e),y,z+.21+e*.6],[0,y,z-.13+e]];if(s>0)P.reverse();M.sheet(P,c,0,{single:true,glow:e?0:.55})}}}
 C.formes={metreHaie,poteauHaie,chevrons};C.appel=APPEL
 C.batir=()=>{
  if(C.g)return;C.tracer();const g=C.g=group(town);g.userData.q='course12';C.bord=[];const M=new Mason(),r=dice(77),n=C.n,U=[],G=group(g),fixes=[];let foule=[]
  const loinDe=(x,z,s,m)=>{for(let i=0;i<n;i+=2)if(abs(i*PAS-s)>7&&hypot(C.X[i]-x,C.Z[i]-z)<m)return false;return true},S=solids.filter(s=>s.x>-62&&s.x<40&&s.z>26&&s.z<88)
  const fin=min(C.passages.length>1?C.passages[1]:C.fin,C.fin)+6
  for(const c of [-1,1]){let prec=null;for(let s=C.depart+1;s<fin;s+=1.9){
   const w=lit(C.W,s),q=C.en(s,c*(w+.78)),y=ground(q.x,q.z),juge=c>0&&abs(s-C.passages[0]-1.4)<4.4,tas=C.bottes.some(o=>o.cote===c&&abs(o.s-s)<2.5),ok=!juge&&!tas&&libre9(q.x,q.z,S)>.22&&loinDe(q.x,q.z,s,1.35)&&!U.some(p=>hypot(p[0]-q.x,p[1]-q.z)<1.1);if(!ok){prec=null;continue}U.push([q.x,q.z])
   M.cyl(q.x,y+.46,q.z,.035,.045,.92,0xf6ead0,3,6);M.ball(q.x,y+.95,q.z,.058,.058,.058,0xf0b445,0,7);M.cyl(q.x,y+.02,q.z,.13,.10,.05,BOIS,3,7)
   if(prec){const [X,Y,Z]=prec,P=Array.from({length:6},(_,i)=>{const u=i/5;return [mix(X,q.x,u),mix(Y,y,u)+.80-.16*sin(PI*u),mix(Z,q.z,u)]});M.strand(P,()=>.018,0xc8342a,9,5);const m=P[2];M.sheet([[m[0],m[1],m[2],0],[mix(X,q.x,.55),m[1]-.0,mix(Z,q.z,.55),0],[mix(X,q.x,.48),m[1]-.24,mix(Z,q.z,.48),.03]],[0x2f6fd6,0xf5b52e,0x2f8f6a,0xf6ead0][U.length%4],9)}prec=[q.x,y,q.z]
   if(r()<.62&&!C.bottes.some(o=>o.cote===c&&abs(o.s-s)<3.2)){const b=C.en(s+r(-.5,.5),c*(w+1.62+r(0,.35)));if(libre9(b.x,b.z,S)>.24&&loinDe(b.x,b.z,s,2.0)&&!foule.some(p=>hypot(p.x-b.x,p.z-b.z)<.62))foule.push({x:b.x,z:b.z,h:b.h+c*PI/2+r(-.25,.25)})}}}
  for(let s=C.depart;s<fin;s+=1.25){const k=lit(C.K,s+.6);if(abs(k)<.20)continue;const c=k>0?-1:1,w=lit(C.W,s),q=C.en(s,c*(w+.95));if(libre9(q.x,q.z,S)<.18||!loinDe(q.x,q.z,s,1.5))continue;{const y=ground(q.x,q.z),h=q.h+PI/2+r(-.06,.06);fixes.push([q.x,y,q.z,h]);C.bord.push([q.x,y+.262,q.z,h,1.04]);F.brins(M,q.x,y,q.z,h,.53,1,9);if(r()<.34)C.bord.push([q.x,y+.772,q.z,h+.16,.98])}}
  const pavois=(x,y,z,h,g)=>M.at(x,y,z,h,()=>{for(const s of [-1,1])M.cyl(s*.34,.62,.05,.032,.038,1.24,BOIS,3,6);M.box(0,.98,0,.96,.62,.05,0xfff6e4,3);M.box(0,1.305,0,1.02,.05,.075,0xf0b445,3);M.box(0,.655,0,1.02,.05,.075,0xf0b445,3);for(let i=0;i<3;i++){const a=g*(-.33+i*.27);for(const e of [-1,1]){const P=[[a-g*.10,.98+e*.25],[a+g*.05,.98+e*.25],[a+g*.19,.98],[a+g*.04,.98]];if(e*g<0)P.reverse();for(const f of [1,-1])M.sheet((f>0?P:[...P].reverse()).map(q=>[q[0],q[1],f*.032,.004]),0xc8342a,9,{single:true})}}})
  C.pavois=[];for(const v of C.virages){if(v.a>fin)continue;const g=Math.sign(lit(C.K,(v.a+v.b)/2+.01)*(v.b-v.a>7?0:1)+lit(C.K,v.a+2)*.5)||v.g;for(const [s,e] of [[v.a-.6,1.25],[v.a+1.6,1.15],[v.a+3.6,1.15],[v.a+5.8,1.15]]){if(s>v.b+.5)continue;let pose=null;for(const x of [e,e+.35,e+.7,e+1.1]){const q=C.en(s,-g*(lit(C.W,s)+x));if(libre9(q.x,q.z,S)>.30&&loinDe(q.x,q.z,s,1.45)){pose=q;break}}if(!pose||C.pavois.some(p=>hypot(p.x-pose.x,p.z-pose.z)<1.25))continue;const o=C.en(max(C.depart,s-6.5));C.pavois.push({x:pose.x,z:pose.z});pavois(pose.x,ground(pose.x,pose.z),pose.z,atan2(o.x-pose.x,o.z-pose.z),g)}}
  for(const [x0,x1] of [[-27.6,-15.4],[18.9,23.6]])for(let x=x0;x<=x1;x+=2.05){const y=ground(x,67);M.cyl(x,y+.31,67,.030,.038,.62,0xf6ead0,3,6);M.ball(x,y+.64,67,.046,.046,.046,0xf0b445,0,6);if(x+2.05<=x1){const Y=ground(x+2.05,67);M.strand(Array.from({length:5},(_,i)=>{const u=i/4;return [x+2.05*u,mix(y,Y,u)+.54-.10*sin(PI*u),67]}),()=>.015,0x2f6fd6,9,4)}}
  {const q=C.en(C.passages[0]),w=2.95;M.at(q.x,0,q.z,q.h,()=>{for(const s of [-1,1]){M.cyl(s*w,2.45,0,.075,.10,4.9,0xf6ead0,3,9);for(let i=0;i<6;i++)M.lathe(s*w,.5+i*.72,0,[[.094,-.17],[.092,.17]],i%2?0xc8342a:0x2f6fd6,3,9);M.ball(s*w,5.02,0,.14,.14,.14,0xf0b445,0,10);M.lathe(s*w,0,0,[[.30,0],[.26,.16],[.12,.22]],limestone,2,9)}
   const X=14,Y=3;for(let i=0;i<X;i++)for(let j=0;j<Y;j++){const a=-w+2*w*i/X,b=-w+2*w*(i+1)/X,s=u=>.16*(1-(u/w)**2),y0=4.72-j*.27,y1=y0-.27;for(const f of [-1,1])M.sheet(f>0?[[a,y0-s(a),.02,.004],[b,y0-s(b),.02,.004],[b,y1-s(b),.02,.012],[a,y1-s(a),.02,.012]]:[[b,y0-s(b),.0,.004],[a,y0-s(a),.0,.004],[a,y1-s(a),.0,.012],[b,y1-s(b),.0,.012]],(i+j)%2?0x2a1d1c:0xfff6e4,9,{single:true})}
   for(let i=0;i<12;i++)for(let j=0;j<2;j++)if((i+j)%2)M.box(-2.75+i*.5,.022,-.25+j*.5,.5,.012,.5,0x3a2a22,0,{skip:'u'});else M.box(-2.75+i*.5,.022,-.25+j*.5,.5,.012,.5,0xfff6e4,0,{skip:'u'})})}
  {const q=C.en(C.depart+2.3),w=2.35;M.at(q.x,0,q.z,q.h,()=>{for(const s of [-1,1]){M.cyl(s*w,2.45,0,.07,.10,4.9,0xf6ead0,3,9);M.ball(s*w,5.0,0,.14,.14,.14,0xf0b445,0,9);M.lathe(s*w,0,0,[[.28,0],[.24,.15],[.11,.2]],limestone,2,9)}M.strand(Array.from({length:9},(_,i)=>{const u=i/8*2-1;return [u*w,4.74-.30*(1-u*u),0]}),()=>.02,0xc8342a,9,5);for(let i=0;i<13;i++){const u=(i-6)/6.4,y=4.72-.30*(1-u*u);M.sheet([[u*w-.17,y,0,0],[u*w+.17,y,0,0],[u*w,y-.42,0,.035]],[0x2f6fd6,0xf6ead0,0xc8342a,0xf5b52e][i%4],9)}});for(const [s,u] of C.grille)M.at(0,0,0,0,()=>{const p=C.en(s+1.15,u);M.box(p.x,.021,p.z,.92,.012,.10,0xfff6e4,0,{ry:p.h,skip:'u'})})}
  for(const o of BOTTES){const h=C.bottes.find(k=>k.x===o.x&&k.z===o.z);if(!h)continue;const w=lit(C.W,h.s),u0=o.cote>0?.10*w:-w-.5,u1=o.cote>0?w+.5:-.10*w;for(let i=0;i<34;i++){const q=C.en(h.s+r(-.62,.62),r(u0-.2,u1+.2)),y=ground(q.x,q.z),a=r(tau),k=r(.06,.15);M.strand([[q.x-k*sin(a),y+.010,q.z-k*cos(a)],[q.x,y+.014+r(.010),q.z],[q.x+k*sin(a),y+.010,q.z+k*cos(a)]],()=>.0058,i%3?0xe6c676:0xc79a48,0,3)}}
  {const m=M.build(G,{receive:true,cast:false});if(!R.software&&m.geometry.index)morcele(m,(x,z)=>Math.floor(x/14+.5)+','+Math.floor(z/14+.5))}
  {const nombre=(f,n,mt=C.mat??=F.matiere())=>{const N=new Mason();f(N);const o=new T.InstancedMesh(N.geometry(),mt,n);o.count=0;o.frustumCulled=false;o.castShadow=!R.software;o.receiveShadow=true;G.add(o);o.userData.feuillu=N.feuillu;return o},l=HAIES.length
   C.mh=nombre(metreHaie,48);C.mp=nombre(poteauHaie,l*2);C.ma=nombre(chevrons,l,C.mat2??=F.matiere(true));C.ma.castShadow=false;C.ma.setColorAt(0,K8.setHex(0xffffff));C.mb=F.bottes(G,BOTTES.length*5+C.bord.length,false);C.mb.frustumCulled=false;for(const o of [C.mh,C.mp])o.castShadow=false;C.mp.setColorAt(0,K8.setHex(0xffffff));C.ms=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}),BOTTES.length*5+C.bord.length+l);C.ms.castShadow=!R.software;C.ms.frustumCulled=false;G.add(C.ms);C.eh=HAIES.map(()=>({bas:0,a:0,va:0,tr:-9}));C.tb=BOTTES.map((_,i)=>tas(i));C.mo=F.ombres(G,fixes.length+l+BOTTES.length*5);C.fixes=fixes.length;fixes.forEach(([x,y,z,h],i)=>C.mo.poser(i,x,y+.017,z,h,.58,.37))
   const f=C.mh.userData.feuillu;if(f?.n){const m0=futaie.matiere(0),m=C.mat3??=Object.assign(m0.clone(),{onBeforeCompile:m0.onBeforeCompile,customProgramCacheKey:m0.customProgramCacheKey});C.mv=new T.InstancedMesh(f.geometry(),m,48);C.mv.count=0;C.mv.frustumCulled=false;C.mv.receiveShadow=true;C.mv.visible=!!airs.uPret.value;if(!C.mv.visible)essences.feuillages.push(C.mv);G.add(C.mv)}else C.mv=null}
  C.foules=[];const lots=[p=>p.z<53,p=>abs(p.x)<15.5,p=>p.x>=15.5,p=>p.x<=-15.5];for(const f of lots){const L=foule.filter(p=>f(p)&&!p.pris).slice(0,15);if(!L.length)continue;const N=new Mason(true),e={value:new T.Vector4(0,0,0,0)};for(const p of L){p.pris=true;const o={light:true,skin:pick(skins,floor(r(6))),hair:pick(hairs,floor(r(7))),top:pick([0x3f7257,0xb5552f,0x3f6fa8,0xc9a03a,0x7a4a9a,0xd98a58,0x2f8f6a,0xa03c33],floor(r(8))),low:pick([0x4a3a33,0x6a4a2a,0x33405a,0x5a2a24],floor(r(4))),laugh:r()<.7,style:pick(['court','carre','queue','long','boucle'],floor(r(5))),robe:r()<.4?pick([0x8a5aa8,0x6fa84c,0x9a4a30,0x3f7d8a],floor(r(4))):undefined,hat:r()<.34?pick(['beret','paille','bonnet','fichu'],floor(r(4))):undefined,hatColor:pick([0xb52a2a,0x2f6b46,0x2b5cad,0xf0b43c],floor(r(4)))};F.badaud(N,p.x,ground(p.x,p.z),p.z,p.h,o,r()<.22?.74:r(.94,1.08))}
   const m=N.build(G,{material:cityMaterial({uGait:e,uLook:{value:new T.Vector4(0,0,0,0)}}),receive:false,cast:false}),c=L.reduce((q,p)=>[q[0]+p.x/L.length,q[1]+p.z/L.length],[0,0]);C.foules.push({m,e,c,v:0,L})}
  {const D=group(G),q=C.en(C.passages[0],-(lit(C.W,C.passages[0])+.75));D.position.set(q.x,1.0,q.z);D.rotation.y=q.h;const N=new Mason();N.cyl(0,.75,0,.018,.022,1.6,BOIS,3,6);for(let i=0;i<6;i++)for(let j=0;j<4;j++){const s=(i+.0)/6,x0=i*.17,y0=1.50-j*.17;for(const f of [-1,1])N.sheet(f>0?[[x0,y0,0,.01*i],[x0+.17,y0,0,.01*(i+1)],[x0+.17,y0-.17,0,.01*(i+1)],[x0,y0-.17,0,.01*i]]:[[x0+.17,y0,-.004,.01*(i+1)],[x0,y0,-.004,.01*i],[x0,y0-.17,-.004,.01*i],[x0+.17,y0-.17,-.004,.01*(i+1)]],(i+j)%2?0x2a1d1c:0xfff6e4,9,{single:true})}N.build(D,{receive:false});C.drapeau=D}
  C.montre(false)
 }
 C.grille=[[9.6,-.78],[9.6,.78],[6.4,-.78],[6.4,.78]];C.montre=on=>{if(!C.g)return;C.on=on;C.g.visible=on;seen=''}
 {const avant=enVue;enVue=function(k,x,z){return avant(k,x,z)+(C.on?' course12':'')}}
 const M8=new T.Matrix4(),Q8=new T.Quaternion(),E8=new T.Euler(0,0,0,'YXZ'),S8=V(),P8=V(),K8=new T.Color(),met=(m,n,x,y,z,rx,ry,sx=1)=>{m.setMatrixAt(n,M8.compose(P8.set(x,y,z),Q8.setFromEuler(E8.set(rx,ry,0)),S8.set(sx,1,1)))}
 const tas=i=>{const o=BOTTES[i],h=C.bottes.find(k=>k.i===i);if(!h)return [];const w=lit(C.W,h.s),g=o.cote,u0=g>0?.10*w:-w-.5,u1=g>0?w+.5:-.10*w,n=max(2,Math.round((u1-u0)/1.0)),l=(u1-u0)/n,L=[];L.s=h.s;L.w=w;L.g=g
  for(let e=0;e<2;e++)for(let k=0;k<n-e;k++){const u=u0+(k+.5+e*.5)*l,q=C.en(h.s+.06*sin(k*7+e*3+i),u);L.push({n:L.length,u,e,l:l*.985,x0:q.x,z0:q.z,y0:ground(q.x,q.z)+.262+e*.512,h0:q.h+.09*sin(k*5+i*3+e*2)})}remonte(L);return L}
 const remonte=L=>{L.epars=false;for(const b of L)Object.assign(b,{x:b.x0,y:b.y0,z:b.z0,ry:b.h0,rx:0,vx:0,vy:0,vz:0,wx:0,wy:0,vif:false})}
 const eparpille=(L,r)=>{const f=[-sin(r.h),-cos(r.h)],d=[cos(r.h),-sin(r.h)];L.epars=true;for(const b of L){const pres=abs(b.u-r.u)<1.05,k=pres?1:b.e?.7:.35,l9=L.g*clamp((L.w+.85-L.g*b.u)*1.7,.5,4.6)*k,v9=(r.v*1.06+.6*Math.random())*k;Object.assign(b,{vif:true,vx:f[0]*v9+d[0]*l9,vz:f[1]*v9+d[1]*l9,vy:(1.5+1.1*Math.random()+.6*b.e)*k,wx:-(3+4*Math.random())*k,wy:L.g*(1+3*Math.random())*k*-1})}}
 const roule=(b,d)=>{b.vy-=9.8*d;b.x+=b.vx*d;b.y+=b.vy*d;b.z+=b.vz*d;b.ry+=b.wy*d;b.rx+=b.wx*d;const s=ground(b.x,b.z)+abs(cos(b.rx))*.262+abs(sin(b.rx))*.298;if(b.y<=s){b.y=s;if(b.vy<0)b.vy*=-.24;const k=Math.exp(-d*5.2),but=Math.round(b.rx/(PI/2))*PI/2;b.vx*=k;b.vz*=k;b.wy*=k;b.wx=(but-b.rx)*10;if(hypot(b.vx,b.vz)<.06&&abs(but-b.rx)<.012&&abs(b.vy)<.12)b.vif=false}}
 const ombre9=(n,x,y,z,ry,rx,a9,b9,c9)=>C.ms.setMatrixAt(n,M8.compose(P8.set(x,y,z),Q8.setFromEuler(E8.set(rx,ry,0)),S8.set(a9,b9,c9)))
 const voit9=(x,z,r)=>{if(R.software||typeof oeil14==='undefined')return true;const w=toWorld(x,z);return oeil14.voit(w.x,.8,w.z,r)}
 const poseHaies=(E,d)=>{let n=0,k=0,l=0,q9=0,o9=C.fixes,s9=0;const r=E.moi,ici9=C.en(r.s,r.u);let juste=false
  HAIES.forEach((o,i)=>{const h=C.haies.find(k=>k.i===i),st=C.eh[i];if(!h||!E.haies.some(k=>k.i===i)||o.un&&r.s>h.s+26)return
   if(st.bas>0){st.va+=(st.a<1.5?16:0)*d;st.a=min(1.5,st.a+st.va*d);if(t>st.bas){st.a=max(0,st.a-d*3);if(!st.a){st.bas=0;st.va=0}}}
   const w=lit(C.W,h.s)+.42,c=C.en(h.s);if(!voit9(c.x,c.z,w+2.5))return;const y=ground(c.x,c.z)+.01,u9=t-st.tr,a9=-st.a-(u9<1.2&&u9>=0?.17*Math.exp(-u9*4)*sin(u9*15):0),m=max(2,Math.round(2*w/1.02)),sx=2*w/m,rx=cos(c.h),rz=-sin(c.h)
   for(let j=0;j<m&&n<48;j++){const u=(j+.5)*sx-w;met(C.mh,n,c.x+rx*u,y,c.z+rz*u,a9,c.h,sx);C.mv?.setMatrixAt(n,M8);n++}const v=E.haies.find(q=>q.i===i&&q.s>r.s),D=v?v.s-r.s:99,b=r.v*.40,oui=r.fini===null&&r.y<=0&&r.v>3.5&&D<b*1.30&&D>b*.70;if(oui&&v===E.haies.find(q=>q.s>r.s))juste=true
   for(const s of [-1,1]){C.mp.setColorAt(k,oui?K8.setRGB(1.55,1.28,.72):K8.setRGB(1,1,1));met(C.mp,k++,c.x+rx*w*s,y,c.z+rz*w*s,a9,c.h)}C.mo.poser(o9++,c.x,y+.008,c.z,c.h,w,.24);ombre9(s9++,c.x-.33*sin(-a9)*sin(c.h),y+.33*cos(a9),c.z-.33*sin(-a9)*cos(c.h),c.h,a9,2*w,.64,.26)
   const p=C.en(h.s-APPEL),e=C.en(h.s-APPEL+.8),f=C.en(h.s-APPEL-.8);met(C.ma,l,p.x,ground(p.x,p.z)+.020,p.z,atan2(ground(e.x,e.z)-ground(f.x,f.z),1.6),p.h,lit(C.W,h.s-APPEL));C.ma.setColorAt(l++,oui?K8.setRGB(1.9,1.7,1.25):K8.setRGB(.95,.95,.95))})
  C.tb.forEach((L,i)=>{if(!E.bottes.some(k=>k.i===i))return;if(L.epars&&r.s>L.s+34&&!E.tous.some(q=>!q.fantome&&abs(q.s-L.s)<12))remonte(L);for(const b of L){if(b.vif&&d)roule(b,d);C.mb.placer(q9++,b.x,b.y,b.z,b.ry,b.rx,b.l/1.02,1,i*5+b.n);ombre9(s9++,b.x,b.y,b.z,b.ry,b.rx,b.l,.50,.56);if(!b.e||L.epars){const y=ground(b.x,b.z),e=1-.35*clamp((b.y-y-.27)*1.4);C.mo.poser(o9++,b.x,y+.017,b.z,b.ry,.58*b.l*e,.37*e)}}})
  C.bord.forEach(([x,y,z,h,l9],i)=>{if(hypot(x-ici9.x,z-ici9.z)>44||!voit9(x,z,2.2))return;C.mb.placer(q9++,x,y,z,h,0,l9/1.02,1,i);ombre9(s9++,x,y,z,h,0,l9,.50,.56)})
  for(const [m,c] of [[C.mh,n],[C.mv,n],[C.mp,k],[C.ma,l],[C.mb,q9],[C.mo,o9],[C.ms,s9]])if(m){m.count=c;m.instanceMatrix.needsUpdate=true}for(const m of [C.ma,C.mp])if(m.instanceColor)m.instanceColor.needsUpdate=true
  if(F.dom&&C.juste!==juste){C.juste=juste;document.body.classList.toggle('juste12',juste)}}
 {const avant=rideStep;rideStep=function(p,d,v,turn){avant(p,d,v,turn);const q=p.saut12,s=p.ride?.horse;if(!q||!s){if(q===null&&s){s.stand();p.saut12=undefined}return}
  const u=q.u,plie=sin(PI*clamp(u))**.7,b=.24*cos(PI*clamp(u*1.05));s.feet.forEach((f,i)=>{const av=i<2,[x,z]=s.spot(i,(av?-.30+.42*plie:.34-.30*plie*u));f.x=x;f.z=z;f.u=.5;f.from=0;f.lift=0;f.y=s.at.y+(av?.06+.46*plie*(1-.35*u)+b:.04+.40*plie*(.45+.55*u)-b)});p.ride.lean*=.5}}
 const place9=(p,r)=>{const q=C.en(r.s,r.u),w=toWorld(q.x,q.z),H=p.h;p.x=w.x;p.z=w.z;p.h=gateAngle+r.h;p.floor=ground(q.x,q.z)+r.y;if(p.ride)p.ride.v=r.v;if(r.saute)p.saut12={u:clamp(.5-r.vy/(2*VS))};else if(p.saut12)p.saut12=null;return H}
 const champ9=(v,mini)=>max(v,2*Math.atan(Math.tan(mini*deg/2)/(camera.aspect||1.4))/deg)
 C.cadre={haut:1.35,pres:.7}
 const coin9=r=>{const S=solids.filter(s=>s.x>-62&&s.x<-20&&s.z>40&&s.z<90),s9=max(r.s,r.arret||0),b=C.en(s9,r.range||0),h0=lit(C.H,s9),A9=camera.aspect||1.4,couche=A9>1?1:0,tv=Math.tan(champ9(52,40)*deg/2)*A9,cw=min(430,.46*innerWidth)/innerWidth+.032,monde=[...(C.foules||[]).flatMap(q=>q.L),...folk.filter(n=>!n.absent&&!n.hors11&&n.x>-60)].map(p=>[p.x,p.z,.42]).concat((C.pavois||[]).map(p=>[p.x,p.z,.55]));let mieux=null
  for(const D of [5.2,4.7,4.2])for(const a9 of [.62,-.62,.9,-.9,.35,-.35,1.2,-1.2,1.5,-1.5]){const h=h0+PI+a9,f0=-sin(h),f1=-cos(h),ex=b.x-f0*D,ez=b.z-f1*D,k9=cw*D*tv*couche,L=hypot(D,k9),g0=(f0*D-f1*k9)/L,g1=(f1*D+f0*k9)/L,moi=-k9/D/tv;let c=(5.2-D)*.3+(libre9(ex,ez,S)<.4?8:0);for(const u of [.2,.4,.6])if(libre9(ex+f0*D*u,ez+f1*D*u,S)<.10)c+=3
   for(const [x9,z9,q] of monde){const X=x9-ex,Z=z9-ez,z=X*g0+Z*g1;if(z>D-.8)continue;if(z<.3){if(hypot(X,Z)<.7)c+=6;continue}const n=(Z*g0-X*g1)/(z*tv),w=q/(z*tv);if(abs(n)-w>1)continue;c+=couche&&n-w>1-2*cw?.1:abs(n-moi)<.36+w?5+w*4:w*3}
   if(!mieux||c<mieux.c)mieux={a:a9,D,c}}return mieux}
 const plan=(p,d)=>{
  const r=p.moi,serre=(a,b)=>{let m=0;for(let q=a;q<=b;q++)m=max(m,abs(lit(C.K,r.s+q)));return ease(clamp((m-.24)/.16))},vire=serre(-4,4),monte=serre(-9,4)
  const A9=camera.aspect||1.4,s9=clamp((A9-.5)/.8),e=clamp((r.v-6)/8),D=mix(5.4,4.6,s9)+.5*e-C.cadre.pres*monte,H9=mix(mix(3.05,2.28,s9),2.28,ease(clamp((39-r.s)/5)))+C.cadre.haut*monte,o=p.o
  if(p.etat==='avant'&&p.T<1.8){const u=ease(p.T/1.8),c=C.en(C.depart+5.3,mix(-1.55,1.25,u)),b=C.en(C.depart-1.4,mix(.25,-.1,u));return {E:[c.x,ground(c.x,c.z)+mix(1.05,1.45,u),c.z],C:[b.x,1.46,b.z],fov:champ9(48,42),w:20,colle:true}}
  const net=p.etat==='avant'&&p.T<1.9;if(p.etat==='photo'){const c=C.en(C.fin+2.9,mix(4.35,4.05,min(1,p.T*.4))),b=C.en(C.fin+.3,-.3);return {E:[c.x,1.12,c.z],C:[b.x,1.52,b.z],fov:champ9(51,48),w:60,colle:true}}
  if(p.etat==='apres'){
   const b=C.en(r.s,r.u),couche=A9>1?1:0,q=p.coin??=coin9(r),D9=q.D+mix(.5,0,s9),h9=r.h+PI+q.a+.05*sin(t*.3),ex=b.x+D9*sin(h9),ez=b.z+D9*cos(h9),fx=(b.x-ex)/D9,fz=(b.z-ez)/D9,fv=champ9(52,40),k9=(min(430,.46*innerWidth)/innerWidth+.032)*D9*Math.tan(fv*deg/2)*A9*couche,y=ground(b.x,b.z);return {E:[ex,y+1.55,ez],C:[b.x-fz*k9,y+(couche?1.62:mix(.62,.55,clamp((A9-.5)/.2))),b.z+fx*k9],fov:fv,w:6,colle:p.T<.05}}
  {const k=lit(C.K,r.s+8);if(abs(k)>.05)p.flanc=Math.sign(k)}const cote9=glisse(p.fl??=res(0),(p.flanc||1)*mix(.36,.66,s9)*clamp((min(lit(C.W,r.s-D),lit(C.W,r.s-D*.5))-.45)/.6),1.7,d||0)
  const me=C.en(r.s,r.u),c=C.en(r.s-D,r.u*.72+cote9),b=C.en(r.s+5.4+2*e,r.u*.55+cote9),h=glisse(p.hs??=res(lit(C.H,r.s)),lit(C.H,r.s),6,d||0),fx=-sin(h),fz=-cos(h);if(vire){c.x=mix(c.x,me.x-fx*D,vire);c.z=mix(c.z,me.z-fz*D,vire);b.x=mix(b.x,me.x+fx*3.4,vire);b.z=mix(b.z,me.z+fz*3.4,vire)}
  {const u=atan2(b.x-c.x,b.z-c.z),v=atan2(me.x-c.x,me.z-c.z),k=angleDiff(u,v),lim=mix(.14,.27,s9);if(abs(k)>lim){const q=v+Math.sign(k)*lim,L=hypot(b.x-c.x,b.z-c.z);b.x=c.x+sin(q)*L;b.z=c.z+cos(q)*L}}
  const y=max(ground(c.x,c.z),ground(me.x,me.z)-.5),y1=ground(b.x,b.z);return {E:[c.x,y+H9+r.y*.30,c.z],C:[b.x,mix(y1,ground(lit(C.X,r.s),lit(C.Z,r.s)),.5)+1.22+r.y*.35,b.z],fov:champ9(56+9*e+4*r.pousse+3*min(1,r.elan/2),44+6*e),w:9,colle:net}
 }
 const Oq2={},refaire=q=>{q.fondu?.finit();q.fondu=null}
 const eclaircir=(p,d=0)=>{const E=p.E,r=p.moi;if(!E)return;const M9=C.en(r.s,r.u,Oq),mx=M9.x-E[0],mz=M9.z-E[2],L=hypot(mx,mz)||1,fx=mx/L,fz=mz/L,joue=p.etat!=='avant'||p.T>1.85
  for(const q of p.tous){if(!q.p)continue;const c=C.en(q.s,q.u,Oq2),hx=-sin(q.h),hz=-cos(q.h),f=q.fondu??=F.fondu(q.p.root);let gene=false;if(joue)for(let k=-1.1;k<=1.4;k+=.5){const x=c.x+hx*k-E[0],z=c.z+hz*k-E[2],a9=x*fx+z*fz,l=abs(x*fz-z*fx);if(a9>-.4&&a9<L-.9&&l<.74+.62*clamp(a9/L)||hypot(x,z)<1.55){gene=true;break}}
   let but=gene?0:1;if(q.fantome&&but&&abs(q.s-r.s)<2.6&&abs(q.u-r.u)<1.3)but=.34;f.vers(but,d);q.gene=gene;if(q.fantome&&p.spectre)p.spectre.m.opacity=.52*f.v;q.p.shadow.visible=f.v>.5&&!q.fantome}}
 const talons=p=>{const L=p.h9?.talons;if(!L)return;const V9=[];for(const [q,o] of L){const e=p.moi.s-q.s,on=p.etat==='court'&&p.moi.fini===null&&e>.95&&e<12&&(q.gene||e>4);if(on)V9.push({o,e,x:clamp((q.u-p.moi.u)*.11,-.28,.28)*innerWidth});else o.classList.remove('la')}
  V9.sort((x,y)=>x.e-y.e);V9.splice(2).forEach(q=>q.o.classList.remove('la'));if(V9.length===2){const [x,y]=V9[0].x<=V9[1].x?V9:[V9[1],V9[0]],m=max(0,112-(y.x-x.x))/2;x.x-=m;y.x+=m}
  for(const q of V9){q.o.classList.add('la');q.o.style.transform=`translateX(${q.x.toFixed(1)}px) translateX(-50%) scale(${(.80+.35*(1-clamp((q.e-1)/11))).toFixed(3)})`}}
 const NF=30,filet9=()=>{const g=new T.BufferGeometry(),P=[],K=[],I=[],n=8;for(let i=0;i<=n;i++){const u=i/n,w=.5*sin(PI*u)**.7,y=.020*sin(u*7),a9=sin(PI*u)**1.4;for(const s of [-1,1]){P.push(s*w,y,.5-u);K.push(1,1,1,a9)}}for(let i=0;i<n;i++){const a9=i*2;I.push(a9,a9+1,a9+2,a9+1,a9+3,a9+2)}g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,4));g.setIndex(I);return g}
 const souffler=(p,d)=>{
  if(!C.mf){C.mf=new T.InstancedMesh(filet9(),new T.MeshBasicMaterial({color:0xffffff,vertexColors:true,transparent:true,opacity:.62,depthWrite:false,side:T.DoubleSide}),NF);C.mf.frustumCulled=false;C.mf.renderOrder=3;C.g.add(C.mf);C.filets=[]}
  const L=C.filets;for(const f of L)f.t+=d;while(L.length&&L[0].t>L[0].vie)L.shift()
  if(d&&p.etat!=='avant')for(const q of p.tous){if(q.fantome||q.p&&!q.p.root.visible||q.v<7||q.s-p.moi.s>24)continue;const moi=q===p.moi,loin=abs(q.s-p.moi.s)
   q.vent=(q.vent||0)+d*(moi?15:7)*clamp((q.v-8.2)/3)*(q.elan>.6?1.6:1);if(q.vent>1&&L.length<NF){q.vent-=1;const s=Math.random()<.5?-1:1,o=C.en(q.s-.5-1.5*Math.random(),q.u+s*(.50+.55*Math.random()));L.push({x:o.x,z:o.z,h:o.h,y:ground(o.x,o.z)+q.y*.8+.05+.34*Math.random()**2,l:1.1+1.5*Math.random(),t:0,vie:.30+.16*Math.random()})}
   if(q.y<=0&&(q.pous=(q.pous||0)-d)<=0&&loin<20&&typeof fumees==='object'){q.pous=moi?.13:.20;const o=C.en(q.s-.95,q.u+(Math.random()-.5)*.36),w=toWorld(o.x,o.z),terre=o.x<-30||o.z>57&&o.x<-24;fumees.poussiere?.(w.x,ground(o.x,o.z)+.02,w.z,{n:terre?2:1,h:gateAngle+q.h+PI,v:1.1,ouvert:1.3,taille:terre?.28:.24,force:terre?.30:.22,vie:.55,haut:.32,rayon:.16,teinte:terre?fumees.teintes?.terre:undefined})}}
  L.forEach((f,i)=>{const u=f.t/f.vie,g=ease(clamp(u*4)),l=f.l*g*(1-.35*u),w=.034*(1-u*u);met(C.mf,i,f.x,f.y,f.z,0,f.h);C.mf.setMatrixAt(i,M8.scale(S8.set(w,1,l)))});C.mf.count=L.length;C.mf.instanceMatrix.needsUpdate=true}
 const suis=(p,d)=>{const q=plan(p,d),o=p.o;for(let i=0;i<3;i++)if(q.colle){o.E[i].x=q.E[i];o.C[i].x=q.C[i];o.E[i].v=o.C[i].v=0}else{glisse(o.E[i],q.E[i],q.w*1.15,d);glisse(o.C[i],q.C[i],q.w*.95,d)}q.colle?(o.f.x=q.fov,o.f.v=0):glisse(o.f,q.fov,min(q.w,6),d);C.vue=o.f.x;const k=p.secousse;p.secousse=max(0,k-d*2.4);p.E=o.E.map((x,i)=>x.x+(k?.05*k*k*sin(t*(61+i*13)):0));p.C=o.C.map(x=>x.x)}
 const oeil=()=>{const p=pastime;if(p?.kind!=='course'||!p.E||sheet)return false;const e=toWorld(p.E[0],p.E[2]),c=toWorld(p.C[0],p.C[2]);camera.position.set(e.x,p.E[1],e.z);camera.lookAt(c.x,p.C[1],c.z);return true}
 const doigt=(p,quoi,e)=>{
  const n=F.ms();if(quoi==='down'){if(['photo','avant'].includes(p.etat)&&p.T>.4)p.presse=true;const or=e.target?.closest?.('#act');if(or||p.pouce){p.cmd.saut=true;return true}p.pouce={id:e.pointerId,x:e.clientX,y:e.clientY,ax:e.clientX,ay:e.clientY,t:n,vy:0};return true}
  const q=p.pouce;if(!q||q.id!==e.pointerId)return quoi!=='move';if(quoi==='move'){const m=max(.004,(n-q.t)/1000),vy=(q.ay-e.clientY)/m;q.vy=mix(q.vy,vy,.5);if(q.vy>1500&&q.y-e.clientY>38&&!q.fait){q.fait=true;p.cmd.saut=true}if(q.vy<300)q.fait=false;q.ax=e.clientX;q.ay=e.clientY;q.t=n;const L=min(innerWidth,innerHeight)*.105;p.mx=clamp((e.clientX-q.x)/L,-1,1);p.my=clamp((q.y-e.clientY)/L,-1,1);if(abs(e.clientX-q.x)>L*1.25)q.x=e.clientX-Math.sign(e.clientX-q.x)*L*1.25;if(abs(e.clientY-q.y)>L*1.3)q.y=e.clientY+Math.sign(q.y-e.clientY)*L*1.3;montrePouce(p);return true}
  p.pouce=null;p.mx=p.my=0;montrePouce(p);return true}
 let rond=null;const montrePouce=p=>{if(!F.dom)return;const b=F.scene();if(!rond||!rond.isConnected){rond=F.el('div','pouce12',F.el('i'));b.append(rond)}const q=p.pouce;rond.classList.toggle('la',!!q);if(q){rond.style.transform=`translate(${q.x}px,${q.y}px)`;const L=min(innerWidth,innerHeight)*.075;rond.firstChild.style.transform=`translate(${p.mx*L}px,${-p.my*L}px)`}}
 const ecran=p=>{const b=F.scene();if(!b)return;p.h9={rang:F.el('strong','rang9'),temps:F.el('span','temps9'),tour:F.el('em','tour9'),souffle:F.el('i'),fil:F.el('div','fil12')};const g=F.el('div','selle12',p.h9.rang,F.el('div','',p.h9.temps,p.h9.tour),F.el('div','souffle12',p.h9.souffle));p.h9.pts=p.tous.map(r=>{const o=F.el('i',r===p.moi?'moi':'');o.style.setProperty('--a',F.couleur(r.a));p.h9.fil.append(o);return o});b.append(g,p.h9.fil);if(p.forme==='course'){const L=F.el('div','talons12');p.h9.talons=p.tous.slice(1).map((q,i)=>{const o=F.el('div','talon12',F.el('i'),F.el('span','',RIV[i].nom));o.style.setProperty('--a',F.couleur(q.a));L.append(o);return [q,o]});b.append(L)}}
 const peint=p=>{const h=p.h9;if(!h)return;const r=p.moi,L=C.fin-C.depart,rang=p.tous.filter(q=>q!==r&&!q.fantome&&(q.fini!==null?r.fini===null||q.fini<r.fini:r.fini===null&&q.s>r.s)).length+1;p.rang=rang;const c=p.forme==='course'?rang+(rang===1?'er':'e'):'';if(h.r!==c){h.r=c;h.rang.textContent=c;h.rang.classList.remove('saute');void h.rang.offsetWidth;h.rang.classList.add('saute')}h.temps.textContent=temps(p.temps+(r.penal||0));const tour=r.s<C.passages[0]?'Premier passage':'Dernier passage';if(h.t!==tour){h.t=tour;h.tour.textContent=tour;if(r.s>C.passages[0])F.titre('Dernier passage !','',1.6)}h.souffle.style.transform=`scaleX(${r.end.toFixed(3)})`;h.souffle.classList.toggle('bas',r.end<.2);p.tous.forEach((q,i)=>h.pts[i].style.left=(clamp((q.s-C.depart)/L)*100).toFixed(1)+'%')}
 const b36=(n,l)=>max(0,Math.round(n)).toString(36).padStart(l,'0').slice(-l)
 C.ecris=L=>L.map(([s,u])=>b36(s*20,3)+b36((u+3.2)*30,2)).join('');C.lis=q=>{const L=[];for(let i=0;i+5<=q.length;i+=5){const s=parseInt(q.slice(i,i+3),36)/20,u=parseInt(q.slice(i+3,i+5),36)/30-3.2;if(!isFinite(s)||!isFinite(u))return null;L.push([s,u])}return L.length>20?L:null}
 F.fantomeSain=v=>{const o={};if(v&&typeof v==='object')for(const k of ['0','1','2'])if(typeof v[k]==='string'&&v[k].length<4000&&/^[0-9a-z]*$/.test(v[k])&&C.lis(v[k]))o[k]=v[k];return o}
 F.etat.fantome??={}
 const SPECTRE=0x8fd0ff,lune9=()=>{const m=new T.MeshLambertMaterial({color:0xb4dcff,emissive:0x2f66a8,emissiveIntensity:.5,opacity:.52});if(R.software)m.transparent=true;else{m.blending=T.CustomBlending;m.blendSrc=T.SrcAlphaFactor;m.blendDst=T.OneMinusSrcAlphaFactor}return m}
 C.partants=(forme,niv)=>{const N=C.niveaux[niv],rang=forme==='course'?C.grille[2]:[9.5,0],moi=cavalier({a:0xe0342c,s:rang[0],u:rang[1],vues:new Set(),der:0,nom:'Toi',h:lit(C.H,rang[0])}),tous=[moi];if(forme==='course')RIV.forEach((R9,i)=>{const [s,u]=C.grille[[0,1,3][i]];tous.push(cavalier({s,u,a:R9.a,nom:R9.long,A:R9.style,vues:new Set(),der:0,biais:[-.5,.6,.1][i],faute:0,but:N.adv[[0,2,1][i]]+(Math.random()-.5)*.9,k:1,h:lit(C.H,s)}))});return {forme,niv,N,moi,tous,temps:0,trace:[],cmd:{x:0,y:0,saut:false},haies:C.haies.filter(o=>forme==='haies'||!o.o),bottes:forme==='montre'?[]:C.bottes.filter(o=>forme==='haies'||!o.o)}}
 C.lache=p=>{for(const q of p.tous){q.v=2;q.elan=q.fantome?0:1.2}if(p.cmd.y>.5)p.moi.elan=3}
 C.court=(p,d)=>{
  const r=p.moi,N=p.N;p.temps+=d;const c={...p.cmd};p.cmd.saut=false
  if(r.fini===null){
   const h=p.haies.find(o=>o.s>r.s),D=h?h.s-r.s:99;if(N.aide===1&&!c.saut&&D<r.v*.25&&D>r.v*.14&&r.y<=0&&!r.vues.has(h))c.saut=true
   if(N.aide){const w=lit(C.W,r.s),k=lit(C.K,r.s+r.v*.3),but=voie9(r,{...p,bottes:N.aide===1?p.bottes:[]},clamp(k*8,-1,1)*w*.15,w);c.x=clamp(c.x+(abs(c.x)<.25?clamp((but-r.u)*1.1-r.du*.2,-1,1)*N.aide*.8:0),-1,1);const vi=C.virages[r.vi||0];if(N.aide===1&&c.y>-.35&&vi&&r.s<vi.a&&r.v>vi.v*1.08&&vi.a-r.s<(r.v*r.v-vi.v*vi.v)/18+.5){c.y=-1;c.aide=true}}
  }else{c.x=clamp(((r.range||0)-r.u)*1.4-r.du*.3,-1,1);c.y=-1;c.saut=false}
  const tf=lit(C.tr,C.fin);for(const q of p.tous){if(q.fantome){const i=min(q.L.length-1.001,p.temps*5),j=floor(i),s=q.s;q.s=mix(q.L[j][0],q.L[j+1][0],i-j);q.u=mix(q.L[j][1],q.L[j+1][1],i-j);q.v=clamp((q.s-s)/max(d,.004),0,16);q.h=lit(C.H,q.s);continue}
   if(q===r){C.avance(r,c,d,p);continue}const e=C.pense(q,p,d);if(q.fini!==null){e.y=-1;e.saut=false;e.x=clamp(((q.range||0)-q.u)*1.4-q.du*.3,-1,1)}else if(C.fin-q.s>14){
     const but=q.but+N.mou*clamp((q.s-r.s)/14,-1,1),part=1-lit(C.tr,q.s)/tf,il=max(.8,but-p.temps);q.k=mix(q.k,clamp(tf/but*C.regle*(part*but/il)**1.6,.70,1.16),min(1,d*2))}C.avance(q,e,d,p)}
  epaule(p.tous.filter(q=>!q.fantome),p,d);if(r.fini===null){const n=floor(p.temps*5);while(p.trace.length<=n)p.trace.push([r.s,r.u])}
 }
 C.regle=1.03
 const annonces=['À vos selles\u2026','Prêts\u2026','Au galop !']
 C.commence=(forme='course',niv=0)=>{
  hush();closeSheet?.();goal=null;const avant=a.ride?.kind||null,mien=avant||(steeds[purse.worn?.monture]&&purse.worn.monture!=='pied'?purse.worn.monture:null);{const h=typeof fete12==='object'&&!!fete12.on;if(C.g&&C.hiver!==h){C.montre(false);C.g.traverse(o=>o.geometry?.dispose());C.g.removeFromParent();C.g=C.X=C.mf=null}C.hiver=h}
  C.batir();C.montre(true)
  if(a.ride?.kind!==(mien||'bai'))mountUp(a,mien||'bai',true)
  const depart=C.partants(forme,niv),{moi,tous}=depart
  const de=camera.position,v=camera.getWorldDirection(V()),e=toTown(de.x,de.z),c=toTown(de.x+v.x*8,de.z+v.z*8)
  const p={...depart,kind:'course',label:'Sauter',etat:'avant',T:0,mx:0,my:0,prete:!mien,avant,secousse:0,compte:-1,o:{E:[res(e.x),res(de.y),res(e.z)],C:[res(c.x),res(de.y+v.y*8),res(c.z)],f:res(49)},oeil,step:pas,doigt:(q,x)=>doigt(p,q,x),key(k){if(k==='leave')p.end();else if(k==='act')p.cmd.saut=true},
   frotte(r,g,f){if(r===moi){p.secousse=min(1,.35+f*.12);foley(700,180,.14,.22);manette?.secouer?.(.4,.2,80)}burst(corps(r),corps(r).h+g*PI/2,'dust')},
   saute(r){if(r===moi){foley(300,700,.22,.16);snort9()}},pose(r){const q=corps(r);burst(q,q.h+PI,'dust');if(r===moi){foley(170,60,.14,.36);tone(86,52,.10,'sine',.16);p.secousse=max(p.secousse,.25);manette?.secouer?.(.35,.1,60)}},
   frole(r,o){C.eh[o.i].tr=t;if(r===moi)foley(1300,420,.05,.16)},
    renverse(r,o){const st=C.eh[o.i];st.bas=t+3.4;st.va=max(4,r.v*1.9);st.a=max(st.a,.05);o.bas=t+3.4;const q=corps(r);burst(q,q.h,'block');foley(520,110,.18,.36);if(r===moi){p.secousse=.9;if(forme==='haies'){r.penal+=2;F.dit('Une haie à terre : deux secondes de plus','',1.6)}else F.dit('La haie ! Saute sur les flèches dorées','',1.8)}},
   botte(r,o){const q=corps(r),L=C.tb[o.i],y=(q.floor||0)+.55;if(L){eparpille(L,r);if(typeof fumees==='object')fumees.eclats?.(q.x-.9*sin(q.h),y,q.z-.9*cos(q.h),q.h,{n:18,v:3.4,taille:.10,teinte:fumees.teintes?.paille,ouvert:3.4,sol:.55})}burst(q,q.h,'dust');foley(260,80,.18,.34);foley(1500,500,.16,.12);if(r===moi){p.secousse=.8;F.dit('Contourne les bottes','',1.4)}},
   beau(r,o,tres){if(r!==moi)return;if(tres){F.points('Parfait !',innerWidth/2,innerHeight*.42,'or petit');tone(784,1174,.14,'triangle',.07)}else F.points('Bien !',innerWidth/2,innerHeight*.42,'bleu petit');cheer(tres?.5:.25)},
   virage(r){if(r!==moi)return;F.etat.faits.virage=1;F.points('Beau virage !',innerWidth/2,innerHeight*.42,'or petit');tone(587,1174,.18,'triangle',.08);foley(420,1500,.2,.16);cheer(.4);manette?.secouer?.(.15,.35,90)},
   large(r){if(r!==moi)return;p.secousse=max(p.secousse,.7);foley(900,160,.34,.30);burst(a,a.h,'dust');F.dit('Trop vite ! Retiens ton cheval avant le virage','',1.7)},
   serre(q,r){if((q===moi||r===moi)&&(p.dern||0)<t){p.dern=t+.5;foley(260,120,.10,.2);p.secousse=max(p.secousse,.2)}},
   arrive(r){r.elan=0;{const k=tous.filter(q=>q.fini!==null&&!q.fantome).length-1,L=p.couloirs??=[-2.2,-.72,.76,2.24];r.range=L.splice(L.reduce((m,u,i)=>abs(u-r.u)<abs(L[m]-r.u)?i:m,0),1)[0]??0;r.arret=C.fin+5.5-.4*k}
    if(r===moi)arrivee(p);else cheer(.3)},
   end(){if(pastime!==p)return;if(F.dom){C.juste=false;document.body.classList.remove('juste12')}if(moi.fini!==null&&!p.resultat)F.solder(resultat(p),p.resultat.place);pastime=null;for(const q of [a,...tous.map(corps)])F.anneau(q,true);C.montre(false);F.ferme();rond=null;hush();hudKey='';rends(p);const q=C.en(clamp(moi.s,0,C.fin+6),moi.u);a.saut12=undefined;if(p.prete||!avant)dismount(a,true);else if(a.ride)a.ride.v=0;const k=moi.fini!==null?[-43.2,65.2,PI]:[q.x,q.z,q.h],w=toWorld(k[0],k[1]);a.x=w.x;a.z=w.z;a.h=gateAngle+k[2];a.floor=ground(k[0],k[1]);here=toTown(a.x,a.z);for(const l of a.legs){l.px=null;l.swing=null}a.ride?.horse?.stand();yaw=a.h;pitch=.16;zoom=7.06;kept=null;C.sortie=C.vue;for(const n of folk)if(n.piste12){delete n.piste12;delete n.hors11}}}
  const corps=r=>r===moi?a:r.p;p.corps=corps
  if(forme==='course')recrute(p);else if(forme==='montre'){const L=F.etat.fantome?.[niv]&&C.lis(F.etat.fantome[niv]);if(L)revenant(p,L)}
  pastime=p;a.pose=null;const b=F.ouvre('course');if(b)ecran(p);for(const st of C.eh)Object.assign(st,{bas:0,a:0,va:0,tr:-9});C.tb.forEach(remonte);F.presents();for(const q of tous)F.anneau(corps(q),q===moi,q===moi);for(const h of C.haies)h.bas=0;hudKey='';poseHaies(p,0);place9(a,moi);a.ride?.horse?.stand();return p
 }
 const snort9=()=>{if(typeof snort==='function')snort()}
 const recrute=p=>{const corps9=[];C.gardes=crew.splice(0);for(const q of C.gardes)q.root.visible=q.shadow.visible=false;RIV.forEach((R9,i)=>{let q=C.gardes[i];if(q)crew.push(q);else q=newcomer();q.id='c12'+i;q.code='';q.live=null;q.home=[0,0,0];if(q.tag)q.tag.style.display='none';dress(q,R9.look);q.root.traverse(m=>{m.castShadow=false});mountUp(q,R9.monture,true);q.root.visible=q.shadow.visible=true;corps9.push(q);const r=p.tous[i+1];r.p=q;place9(q,r);q.ride?.horse?.stand()});p.corps9=corps9;C.garde9=true}
 const revenant=(p,L)=>{const q=(C.gardes=crew.splice(0),C.gardes[0]);for(const g of C.gardes)g.root.visible=g.shadow.visible=false;const f=q?(crew.push(q),q):newcomer();f.id='c12f';f.code='';f.live=null;f.home=[0,0,0];if(f.tag)f.tag.style.display='none';dress(f,myLook());mountUp(f,a.ride?.kind||'bai',true);f.root.visible=true;f.shadow.visible=false;const m9=lune9(),mis=[];f.root.traverse(m=>{if(m.isMesh){mis.push([m,m.material,m.renderOrder]);m.material=m9;m.renderOrder=40;m.castShadow=false}});const r=cavalier({p:f,a:SPECTRE,nom:'Ton fantôme',L,fantome:true,vues:new Set(),der:0,s:L[0][0],u:L[0][1]});p.tous.push(r);p.spectre={f,mis,m:m9};C.garde9=true}
 const rends=p=>{if(!C.garde9)return;C.garde9=false;for(const q of p.tous)refaire(q);if(p.spectre){for(const [m,x,o] of p.spectre.mis){m.material=x;m.renderOrder=o}p.spectre.m.dispose()}const mes=crew.splice(0);for(const q of mes){dismount(q,true);q.saut12=undefined;q.id=null;q.code='';q.root.visible=q.shadow.visible=false}crew.push(...C.gardes,...mes.filter(q=>!C.gardes.includes(q)));C.gardes=null}
 {const avant=tribuneA;tribuneA=function(){if(pastime?.kind!=='course'||!gradins)return avant();tribuneT=t;tribune.value=1;gradins.visible=true}}
 {const avant=roam.guests;roam.guests=d=>{if(pastime?.kind==='course')return;avant?.(d)}}
 const pas=d=>{
  const p=pastime,r=p.moi,N=p.N;p.T+=d
  {let x=p.mx,y=p.my;if(!p.pouce){x=stickX;y=-stickZ;x+=+(keys.has('KeyD')||keys.has('ArrowRight'))- +(keys.has('KeyA')||keys.has('KeyQ')||keys.has('ArrowLeft'));y+=+(keys.has('KeyW')||keys.has('KeyZ')||keys.has('ArrowUp'))- +(keys.has('KeyS')||keys.has('ArrowDown'))}p.cmd.x=clamp(x,-1,1);p.cmd.y=clamp(y,-1,1);if(held&&!p.tenait)p.cmd.saut=true;p.tenait=held}
  if(p.etat==='avant'){const n=p.T<1.0?-1:p.T<1.9?0:p.T<2.8?1:2;if(n!==p.compte){p.compte=n;if(n>=0){F.titre(annonces[n],'',n===2?1.1:.85);n===2?(tone(784,1174,.4,'triangle',.12),cheer(.9)):tone(392,392,.16,'triangle',.09)}}if(p.presse&&p.T<.9)p.T=.95;p.presse=false;p.cmd.saut=false;if(p.T>3.0){p.etat='court';p.T=0;C.lache(p);typeof whinny==='function'&&whinny()}}
  else if(p.etat==='court'||p.etat==='photo'||p.etat==='apres'){
   C.court(p,d)
   if(p.etat==='photo'){if(p.T>(p.serree?3.2:2.0)||p.presse&&p.T>.7){p.presse=false;p.etat='apres';p.T=0;F.scene()?.classList.remove('cliche12');if(F.dom)document.body.classList.remove('photo12')}}
   else if(p.etat==='apres'&&!p.bilan&&(p.T>.6)){const reste=p.tous.filter(q=>q.fini===null&&!q.fantome);if(!reste.length||p.T>4)bilan(p)}
  }
  p.presse=false;poseHaies(p,d);const H=a.h;place9(a,r);here=toTown(a.x,a.z);a.calm=1
  for(const q of p.tous)if(q.p){const f=q.p,L=hypot(f.x-a.x,f.z-a.z),H0=place9(f,q),vu=L<46;f.root.visible=vu;f.shadow.visible=vu&&!q.fantome;if(vu){rideStep(f,d,q.v,angleDiff(f.h,H0)/max(d,.004));animate(f,d);f.cape.flush()}f.accents.signal.visible=false}
  if((p.tri=(p.tri||0)-d)<0){p.tri=.4;for(const n of folk){let m=9;for(let i=0;i<C.n;i+=2)m=min(m,hypot(C.X[i]-n.x,C.Z[i]-n.z)-C.W[i]);if(m<1.0&&n.x>-60){if(!n.hors11){n.hors11=1;n.piste12=1}}else if(n.piste12&&m>1.3){delete n.piste12;delete n.hors11}}}
  for(const f of C.foules){const L=min(...p.tous.map(q=>{const o=C.en(q.s,0,Oq);return hypot(o.x-f.c[0],o.z-f.c[1])}));f.v=mix(f.v,L<17?1:L<30?.45:.12,min(1,d*3));f.e.value.z=f.v*(.55+.45*sin(t*7.5+f.c[0]));f.e.value.x=t*9;f.e.value.y=.10*f.v}
  if(C.drapeau){const on=r.s>C.fin-34||p.etat!=='court';C.drapeau.rotation.z=(on?.85*sin(t*6.5):.25*sin(t*1.4))-.2;C.drapeau.rotation.x=on?.25*cos(t*6.5):0}
  suis(p,d);eclaircir(p,d);talons(p);souffler(p,d);lecon(p);peint(p)
 },Oq={}
 const lecon=p=>{const r=p.moi,f=F.etat.faits;if(r.fini!==null)return
  if(!f.course&&p.etat==='avant'&&p.T>1.0&&!p.dit1){p.dit1=1;F.consigne({doigt:'Pose le pouce : vers le haut il galope, vers le bas il se retient',souris:'Appuie et glisse : vers le haut il galope, vers le bas il se retient',touches:'Flèche du haut : il galope. Flèche du bas : il se retient',manette:'Manche vers le haut : il galope. Vers le bas : il se retient'},3.2)}
  if(p.etat!=='court')return;const h=p.haies.find(o=>o.s>r.s),D=h?h.s-r.s:99;if(!f.course&&D<17&&D>7&&(r.nettes||0)<2&&p.dit2!==h){p.dit2=h;F.consigne({doigt:'Une haie ! Touche « Sauter » sur les flèches dorées',souris:'Une haie ! Clique « Sauter » sur les flèches dorées',touches:'Une haie ! Entrée sur les flèches dorées',manette:'Une haie ! {A} sur les flèches dorées'},1.9)}
  const v=C.virages[r.vi||0],V=v?v.a-r.s:99;if(!f.virage&&V<20&&V>8&&p.avis!==v){p.avis=v;F.consigne({doigt:'Virage serré : pouce vers le bas, puis vers le haut',souris:'Virage serré : glisse vers le bas, puis vers le haut',touches:'Virage serré : flèche du bas, puis flèche du haut',manette:'Virage serré : manche vers le bas, puis vers le haut'},1.9)}}
 const arrivee=p=>{F.anneau(a,false);const r=p.moi,autres=p.tous.filter(q=>q!==r&&!q.fantome),serree=autres.some(q=>abs(q.s-r.s)<3.2);p.serree=serree;p.etat='photo';p.T=0;F.tait();if(!F.etat.faits.course){F.etat.faits.course=1;F.garder()}suspend(serree?1.7:1.1,serree?.12:.22);foley(3200,900,.12,.4);cheer(1);const b=F.scene();if(b){b.classList.add('cliche12');document.body.classList.add('photo12');const o=F.el('div','eclair12');b.append(o);later(()=>o.remove(),700);F.titre(serree?'Au ras du museau !':p.rang===1&&p.forme==='course'?'Première place !':'Arrivée !',temps(r.fini),1.9)}}
 const resultat=p=>{
  if(p.resultat)return p.resultat;for(const q of p.tous)if(q.fini===null&&!q.fantome)q.fini=p.temps+(C.fin-q.s)/9.5
  const r=p.moi,j=p.forme,score=Math.round(r.fini*100)/100,T9=F.jeux[j],L=j==='course'?p.tous.map(q=>({nom:q===r?'Toi':q.nom,score:q===r?score:q.fini,moi:q===r,a:q.a})).sort((x,y)=>x.score-y.score):F.tableau(j,p.niv).concat({nom:'Toi',score,moi:true}).sort((x,y)=>x.score-y.score).filter((q,i,M)=>!q.moi||M.findIndex(o=>o.moi)===i).slice(0,6)
  const place=j==='course'?L.findIndex(q=>q.moi)+1:(T9.gens[p.niv].filter(q=>q[1]<score).length+1),faits=[];if(!r.touches&&j==='haies')faits.push('sansfaute');const avant=F.meilleur(j,p.niv);if(j==='montre'&&(avant===null||score<avant))F.etat.fantome={...F.etat.fantome,[p.niv]:C.ecris(p.trace)}
  return p.resultat={L,score,place,...F.fini(j,p.niv,score,{place,faits})}}
 const bilan=p=>{
  p.bilan=true;const r=p.moi,j=p.forme,q=resultat(p),{L,score,place}=q
  F.panneau({titre:j==='course'?['Tu gagnes la course !','Deuxième place','Troisième place','Quatrième place'][place-1]:q.record?'Ton meilleur temps !':temps(score),sous:q.record?(q.avant===null?'Premier temps inscrit au tableau':'Tu gagnes '+temps(q.avant-score)):'Ton record : '+temps(F.meilleur(j,p.niv)),lignes:L,ecrit:temps,note:[r.penal?'Haies à terre : +'+r.penal+' secondes':r.touches?'':'Pas une haie touchée',r.virages?'Beaux virages : '+r.virages+' sur '+C.virages.length:'',q.prime?'Prime du jour : +'+q.prime+' pièces':''].filter(Boolean).join(' · '),lots:q.lots,boutons:[['Encore',p.valide=()=>{const f=p.forme,n=p.niv;p.end();C.commence(f,n)}],['Descendre',()=>p.end()]]})
  if(place===1){for(const [i,f] of [523,659,784,1046].entries())later(()=>tone(f,f,.30,'triangle',.08),i*140);if(q.prime)later(coinSound,700)}
 }
 const ruban=(c,d)=>M=>{for(const f of [-1,1]){M.nappe9;const P=[[0,0],[f*.34,.16],[f*.40,-.02],[f*.30,-.17]];for(const z of [-.05,.05])M.sheet([[P[0][0],P[0][1],0],[P[1][0],P[1][1],z],[P[2][0],P[2][1],z*1.6],[P[3][0],P[3][1],z]],z>0?c:d,9);M.sheet([[f*.02,-.05,0],[f*.12,-.05,.02],[f*.26,-.62,.05],[f*.16,-.56,.04],[f*.10,-.64,.03]],c,9)}M.ball(0,0,-.05,.10,.12,.09,d,9,10);M.lathe(0,0,-.14,[[.055,0],[.05,.012],[0,.02]],0xf0b445,0,12,{rx:-PI/2})}
 Object.assign(F.lots,{
  ruban0:{jeu:'course',fait:'premier0',nom:'Le ruban rouge',dit:'Il se noue à la selle de ta monture.',comment:'Gagner au trot',ou:'selle',forme:ruban(0xc8342a,0xf6ead0)},
  ruban1:{jeu:'course',fait:'premier1',nom:'Le ruban bleu',dit:'Il se noue à la selle de ta monture.',comment:'Gagner au galop',ou:'selle',forme:ruban(0x2f6fd6,0xf6ead0)},
  ruban2:{jeu:'course',fait:'premier2',nom:'Le grand ruban d\u2019or',dit:'Il se noue à la selle de ta monture.',comment:'Gagner ventre à terre',ou:'selle',forme:ruban(0xf0b445,0xc8342a)},
  rosette:{jeu:'haies',fait:'sansfaute',nom:'La rosette sans faute',dit:'Pas une haie touchée. Elle se noue à la selle.',comment:'Finir sans toucher une haie',ou:'selle',forme:ruban(0x2f9a66,0xffffff)}})
 const formes=[['course','Trois cavaliers'],['montre','La montre'],['haies','Les obstacles']];C.forme=()=>formes.some(([k])=>k===F.etat.choix.course)?F.etat.choix.course:'course'
 if(typeof panes==='object'){wares.course12={label:'La course',items:{}};panes.course12=(body,cta)=>{const k=C.forme(),J=F.jeux[k];F.fiche(body,cta,k,{bouton:'En selle !',lance:n=>C.commence(k,n),options:()=>[F.el('p','note12f',k==='course'?(steeds[purse.worn?.monture]&&purse.worn.monture!=='pied'?'':'Pas de monture ? Tancrède te prête Noisette. ')+'Les haies se sautent sur les flèches dorées ; retiens ton cheval avant un virage serré.':k==='montre'?'Seul contre le temps, avec ton propre fantôme pour te tenir compagnie.':'Deux fois plus de haies. Chacune à terre coûte deux secondes.')]});const L=F.el('div','formes12');for(const [q,n] of formes){const b=button(n,()=>{F.etat.choix.course=q;F.garder();foley(520,320,.10,.1);renderSheet()},q===k?'on':'');b.setAttribute('aria-pressed',String(q===k));L.append(b)}body.prepend(L)}}
 C.accueille=()=>openSheet({id:'course12',name:'La cavalcade',who:'Tancrède',tabs:['course12'],say:'Deux passages devant la tribune, et le premier museau sur la ligne l\u2019emporte.',facing:-.9})
 doors.push({id:'course12',name:'Courir à cheval',x:-2.35,z:32.9,facing:.9,open:C.accueille})
 listeners.push(name=>{if(name!=='view'||!roam.active)return;const p=pastime?.kind==='course'&&!sheet;if(p){camera.fov=C.vue;camera.updateProjectionMatrix()}else if(C.sortie){C.sortie=mix(C.sortie,49,.12);if(abs(C.sortie-49)<.2)C.sortie=0;else{camera.fov=C.sortie;camera.updateProjectionMatrix()}}})
 caracteres.tancrede12={tenue:'hanches',salut:'main',held:['drapeau12'],faire:[['hele',2.4],['appuie',7],['hele',2.4],['appuie',5]]}
 outils.drapeau12=(M,on)=>{on(3);M.cyl(HX,HY+.22,-.03,.016,.018,1.5,BOIS,3,6);M.ball(HX,HY+.99,-.03,.032,.032,.032,0xf0b445,0,7);for(let i=0;i<5;i++)for(let j=0;j<3;j++){const x=HX+.02+i*.13,y=HY+.93-j*.14;M.sheet([[x,y,-.03,.008*i],[x+.13,y,-.03,.008*(i+1)],[x+.13,y-.14,-.03,.008*(i+1)],[x,y-.14,-.03,.008*i]],(i+j)%2?0x2a1d1c:0xfff6e4,9)}}
 Object.assign(mises,{tancrede12:{taille:[.94,1.08],port:{urx:-.04,sourcil:.2},spec:{style:'crin',hair:0x6a3a20,skin:skins[3],beard:'moustache',top:0x2b5cad,coupe:'rayeV',c2:0xf6ead0,c3:0xf0b445,basque:'etages',b2:0xf6ead0,b3:0xf0b445,manche:'creves',m2:0xf6ead0,m3:0xf0b445,low:0x7a2f24,bouffant:.25,trim:0xf0b445,col:'rabat',colC:0xffffff,belt:0x3a2218,boots:true,hat:'beret',hatColor:0xc8342a,iris:0x3a6a9a,bouche:{w:.058,dy:.018}}}})
 const TAN={id:'tancrede12',name:'Tancrède Lève-Fanion',job:'Donne le départ',at:[-3.52,32.62],turn:-1.5,do:'hele',spec:{},lines:['Le cheval connaît le chemin. Toi, tu connais le moment.','Avant l\u2019épingle du quai, retiens. Tout le monde l\u2019oublie, et la mer rigole.','Une haie se saute à quatre foulées, pas à deux. À deux, on la mange.','Ysolde a l\u2019air de dormir. Méfie-toi, elle compte.']}
 C.peuple=()=>{naitre(TAN);if(typeof dits==='object')dits.tancrede12={l:TAN.lines}}
 quarter='peuple';works.push(()=>C.peuple())
}
//@@ quilles.js
'use strict'
const quilles12={L:.60,RB:.17,LARGE:.95,LIGNE:-3.4,TETE:4.2,BORD:5.86,FOND:6.62,RIGOLE:.185,CREUX:.165,FOSSE:.176}
{
 const Q9=quilles12,{L,RB,LARGE,LIGNE,TETE,BORD,FOND,RIGOLE,CREUX,FOSSE}=Q9,MB=7,MP=.8,IP=MP*L*L/3,H9=1/240,BASC=.14,MINI=.13,ECLAT=1.8
 const PLAN=Q9.plan=[[0,0],[-.3,.3],[.3,.3],[-.6,.6],[0,.6],[.6,.6],[-.3,.9],[.3,.9],[0,1.2]]
 const corps9=s=>s<.33?.094:s<.45?.050:.062
 Q9.Table=class{
  constructor(){this.q=PLAN.map(([x,z],i)=>({i,x,z:TETE+z,vx:0,vz:0,y:0,A:[0,1,0],O:[0,0,0],la:true,bas:false,fosse:0}));this.b=null;this.t=0;this.reste=0;this.bruits=[];this.impact=0;this.bandes=false}
  tient(q){return q.la&&q.A[1]>.90&&!q.fosse}
  debout(){return this.q.filter(q=>this.tient(q)).length}
  tombees(){return this.q.filter(q=>q.la&&!this.tient(q)).map(q=>q.i)}
  lance(x,v,an,ef=0){this.b={x,z:LIGNE,y:RB,vx:v*sin(an),vz:v*cos(an),ef,r:0,dans:true,fini:false,rigole:0};this.t=0;this.impact=0;this.bruits.length=0}
  avance(d){this.reste+=min(d,.1);let n=0;while(this.reste>=H9&&n++<40){this.pas(H9);this.reste-=H9}}
  calme(){return (!this.b||this.b.fini)&&this.q.every(q=>!q.la||hypot(q.vx,q.vz)<.06&&hypot(...q.O)<.14)}
  pas(d){
   this.t+=d;const b=this.b,Q=this.q
   if(b&&!b.fini){
    const v=hypot(b.vx,b.vz);if(!b.rigole){b.vx+=b.ef*1.55*clamp((b.z-LIGNE)/5)*d;b.vx*=1-.05*d;b.vz-=.22*d;if(abs(b.x)>LARGE-.04){if(this.bandes&&b.z<TETE-.3){b.x=Math.sign(b.x)*(LARGE-.04);b.vx*=-.62;this.bruit('bande',v)}else if(abs(b.x)>LARGE+.06){b.rigole=Math.sign(b.x);this.bruit('rigole',v)}}}
    else{b.x+=(b.rigole*(LARGE+RIGOLE)-b.x)*min(1,d*12);b.y=max(RB-CREUX,b.y-1.6*d);b.vx=0;b.vz-=.5*d}
    b.x+=b.vx*d;b.z+=b.vz*d;b.r+=v*d/RB;if(b.z>BORD){b.vy=(b.vy||0)-9.8*d;b.y=max(RB-FOSSE,b.y+b.vy*d)}if(b.z>FOND-.07){b.z=FOND-.07;b.fini=true;this.bruit('fond',v)}
    if(!b.rigole&&!b.fini)for(const q of Q)if(q.la){
     const s=clamp((b.x-q.x)*q.A[0]+RB*q.A[1]+(b.z-q.z)*q.A[2],.02,L),x=b.x-q.x-s*q.A[0],y=RB-s*q.A[1],z=b.z-q.z-s*q.A[2],D=hypot(x,y,z),r=RB+corps9(s);if(D>=r||D<1e-5||q.fosse>.2!==b.z>BORD+.05)continue
     const n=[x/D,y/D,z/D],nh=hypot(n[0],n[2])||1e-6;q.x-=n[0]*(r-D)*.9;q.z-=n[2]*(r-D)*.9;const A=q.A,vp=[q.vx+s*(q.O[1]*A[2]-q.O[2]*A[1]),s*(q.O[2]*A[0]-q.O[0]*A[2]),q.vz+s*(q.O[0]*A[1]-q.O[1]*A[0])],vn=(b.vx-vp[0])*n[0]+(0-vp[1])*n[1]+(b.vz-vp[2])*n[2];if(vn>=0)continue
     const T9=[s*(A[1]*n[2]-A[2]*n[1]),s*(A[2]*n[0]-A[0]*n[2]),s*(A[0]*n[1]-A[1]*n[0])],k=nh*nh/MB+nh*nh/MP+(T9[0]**2+T9[1]**2+T9[2]**2)/IP,J=-1.4*vn/k;b.vx+=J*n[0]/MB;b.vz+=J*n[2]/MB;this.pousse(q,[n[0]*ECLAT,n[1],n[2]],-J,T9);if(!this.impact)this.impact=this.t;this.bruit('choc',-vn)}
   }
   for(let i=0;i<9;i++){const p=Q[i];if(!p.la)continue;for(let j=i+1;j<9;j++){const q=Q[j];if(!q.la||p.fosse>.2!==q.fosse>.2||(p.x-q.x)**2+(p.z-q.z)**2>1.6)continue;this.heurt(p,q)}}
   for(const q of Q)if(q.la)this.pivote(q,d)
   this.separe()
  }
  separe(){
   const Q=this.q.filter(q=>q.la&&q.A[1]<.45),D9=this.q.filter(q=>q.la&&q.A[1]>.9);if(!Q.length||Q.length+D9.length<2)return;const dedans=q=>{const x0=min(q.x,q.x+q.A[0]*L),x1=max(q.x,q.x+q.A[0]*L),z1=max(q.z,q.z+q.A[2]*L),g=LARGE+RIGOLE*2-.075;if(x1>g)q.x-=x1-g;if(x0<-g)q.x-=x0+g;if(z1>FOND-.075)q.z-=z1-(FOND-.075)}
   for(let n=0;n<5;n++){let mal=false;for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){const p=Q[i],q=Q[j],X9=p.x+p.A[0]*L/2-q.x-q.A[0]*L/2,Z9=p.z+p.A[2]*L/2-q.z-q.A[2]*L/2;if(X9*X9+Z9*Z9>.62)continue
     if((p.goutte||0)>.3&&(q.goutte||0)>.3&&p.x*q.x>0){const e=L+.012-abs(Z9);if(e>0){const g=Z9<0?-1:1;p.z+=g*e*.5;q.z-=g*e*.5;mal=true}continue}
     let m=0,nx=0,nz=0;for(let a=0;a<=6;a++){const s=a/6*L,px=p.x+p.A[0]*s-q.x,pz=p.z+p.A[2]*s-q.z,py=p.y+p.A[1]*s-q.y,u=clamp(px*q.A[0]+py*q.A[1]+pz*q.A[2],0,L),x=px-u*q.A[0],y=py-u*q.A[1],z=pz-u*q.A[2],h=hypot(x,z),r=corps9(s)+corps9(u)+.004,e=sqrt(max(0,r*r-y*y))-h;if(e>m){m=e;if(h>.02){nx=x/h;nz=z/h}else{const l=hypot(X9,Z9)||1,c=X9*q.A[2]-Z9*q.A[0];nx=q.A[2]*(c<0?-1:1);nz=-q.A[0]*(c<0?-1:1);if(l<.02){nx=1;nz=0}}}}
     if(m>.002){const e=min(m,.045)*.5;p.x+=nx*e;p.z+=nz*e;q.x-=nx*e;q.z-=nz*e;mal=true}}
    for(const q of Q)for(const p of D9){const X=p.x-q.x,Z=p.z-q.z,u=clamp(X*q.A[0]+Z*q.A[2],0,L),x=q.x+u*q.A[0]-p.x,z=q.z+u*q.A[2]-p.z,h=hypot(x,z)||1,m=corps9(u)+corps9(clamp(q.y+u*q.A[1]+.09,0,L))+.003-h;if(m>.002){q.x+=x/h*min(m,.045);q.z+=z/h*min(m,.045);mal=true}}
    for(const q of Q)dedans(q);if(!mal)break}
  }
  pousse(q,n,J,T9){q.vx+=J*n[0]/MP;q.vz+=J*n[2]/MP;for(const i of [0,1,2])q.O[i]+=J*T9[i]/IP}
  heurt(p,q){
   const A=p.A,B=q.A,x=p.x-q.x,z=p.z-q.z,b=A[0]*B[0]+A[1]*B[1]+A[2]*B[2],c=A[0]*x+A[2]*z,f=B[0]*x+B[2]*z,den=1-b*b;let s=den>1e-5?clamp((b*f-c)/den,0,L):L*.3,u=clamp(b*s+f,0,L);s=clamp(b*u-c,0,L)
   const X=x+s*A[0]-u*B[0],Y=s*A[1]-u*B[1],Z=z+s*A[2]-u*B[2],D=hypot(X,Y,Z),r=corps9(s)+corps9(u);if(D>=r||D<1e-6)return
   const n=[X/D,Y/D,Z/D],e=(r-D)*.45;p.x+=n[0]*e;p.z+=n[2]*e;q.x-=n[0]*e;q.z-=n[2]*e
   const vit=(k,s9)=>[k.vx+s9*(k.O[1]*k.A[2]-k.O[2]*k.A[1]),s9*(k.O[2]*k.A[0]-k.O[0]*k.A[2]),k.vz+s9*(k.O[0]*k.A[1]-k.O[1]*k.A[0])],vp=vit(p,s),vq=vit(q,u),vn=(vp[0]-vq[0])*n[0]+(vp[1]-vq[1])*n[1]+(vp[2]-vq[2])*n[2];if(vn>=0)return
   const Tp=[s*(A[1]*n[2]-A[2]*n[1]),s*(A[2]*n[0]-A[0]*n[2]),s*(A[0]*n[1]-A[1]*n[0])],Tq=[u*(B[1]*n[2]-B[2]*n[1]),u*(B[2]*n[0]-B[0]*n[2]),u*(B[0]*n[1]-B[1]*n[0])],nh=n[0]**2+n[2]**2,k=2*nh/MP+(Tp[0]**2+Tp[1]**2+Tp[2]**2+Tq[0]**2+Tq[1]**2+Tq[2]**2)/IP,J=-(vn<-.25?1.6:1)*vn/max(k,.05)
   this.pousse(p,n,J,Tp);this.pousse(q,n,-J,Tq);if(vn<-.4)this.bruit('bois',-vn)
  }
  pivote(q,d){
   const A=q.A,O=q.O,h=hypot(A[0],A[2]),couche=A[1]<=MINI+.02;let f=couche?3.2:q.vx*q.vx+q.vz*q.vz>.0004?5.2:9;const v=hypot(q.vx,q.vz);if(v>0){const k=max(0,v-f*d)/v;if(!couche){const g=1.5/L*v*(1-k)*A[1];O[0]+=q.vz/v*g;O[2]-=q.vx/v*g}q.vx*=k;q.vz*=k}
   if(!couche){const a=Math.acos(clamp(A[1],-1,1)),g=1.5*9.81/L*(sin(a)-BASC*min(1,a/.02)*cos(a));if(h>1e-6){O[0]+=A[2]/h*g*d;O[2]-=A[0]/h*g*d}const k=a<BASC?1-3.4*d:1-.5*d;O[0]*=k;O[1]*=1-3*d;O[2]*=k}else{const k=1-6*d;O[0]*=k;O[1]*=1-2.6*d;O[2]*=k}
   const X=O[1]*A[2]-O[2]*A[1],Y=O[2]*A[0]-O[0]*A[2],Z=O[0]*A[1]-O[1]*A[0];A[0]+=X*d;A[1]+=Y*d;A[2]+=Z*d
   if(A[1]<MINI){const e=(MINI-A[1]);A[1]=MINI;if(!q.bas){q.bas=true;this.bruit('sol',hypot(O[0],O[2])*.3)}const r=hypot(A[0],A[2])||1,m=O[0]*A[2]/r-O[2]*A[0]/r;if(m>0){O[0]-=1.22*m*A[2]/r;O[2]+=1.22*m*A[0]/r}void e}
   const n=hypot(A[0],A[1],A[2]);A[0]/=n;A[1]/=n;A[2]/=n;q.x+=q.vx*d;q.z+=q.vz*d
   if(q.z>BORD){q.fosse+=d;q.y=-min(FOSSE,4.6*q.fosse*q.fosse);if(A[1]>MINI+.05&&q.fosse<.5)O[0]+=26*d}
   if(q.x>1.22||q.x<-1.22){q.x=Math.sign(q.x)*1.22;q.vx*=-.45}if(q.z>FOND-.06){q.z=FOND-.06;q.vz*=-.28}
   const tx=q.x+A[0]*L,tz=q.z+A[2]*L;if(abs(tx)>1.25){const g=Math.sign(tx);O[2]+=g*.6*A[1]*d*60*.2;q.vx-=g*.8*d*8;A[0]-=g*(abs(tx)-1.25)*.4}
   if(couche&&!q.fosse&&abs(q.x+A[0]*.24)>LARGE+.01){const g=Math.sign(q.x+A[0]*.24),k=min(1,d*9),s=A[2]<0?-1:1;q.goutte=min(1,(q.goutte||0)+d*4.6);A[0]-=A[0]*k;A[2]+=(s*sqrt(max(0,1-A[1]*A[1]-A[0]*A[0]))-A[2])*k;q.x+=(g*(LARGE+RIGOLE)-A[0]*.24-q.x)*k;q.vx*=1-k;q.y=-(CREUX-.012)*q.goutte*q.goutte*(3-2*q.goutte)}if(tz>FOND+.02){q.z-=(tz-FOND-.02)*.5;q.vz=min(q.vz,0)}
  }
  bruit(k,v){if(this.bruits.length<24)this.bruits.push([k,v])}
  range(tout,comptees=null){for(const q of this.q){if(tout||(comptees?q.la&&!comptees[q.i]:this.tient(q))){const [x,z]=PLAN[q.i];if(tout){q.x=x;q.z=TETE+z;q.la=true;q.fosse=q.goutte=0;q.y=0}q.vx=q.vz=0;q.A=[0,1,0];q.O=[0,0,0];q.bas=false}else q.la=false}this.b=null}
 }
}
{
 const Q9=quilles12,F=foire12,{res,glisse}=F,{L,RB,LARGE,LIGNE,TETE,BORD,FOND,RIGOLE,CREUX,FOSSE}=Q9,X0=-280,Z0=120,LX=.55,SOL=.20,deg=PI/180,Va=V(),Vb=V(),CREME=0xf3e2c0,ROUGE=0xc8342a,BOIS=0x7a4a2c
 Q9.niveaux=[
  {nom:'Pour rire',dit:'Des bandes de cuir gardent la boule sur la piste.',bandes:true,guide:7.4,aide:.55,derive:0,adv:0},
  {nom:'Pour de bon',dit:'Plus de bandes : gare à la rigole.',bandes:false,guide:2.6,aide:.8,derive:0,adv:1},
  {nom:'Pour la gloire',dit:'La piste penche un peu, et personne ne te montre la ligne.',bandes:false,guide:0,aide:1,derive:.10,adv:2}]
 F.jeux.quilles={nom:'Les quilles de la taverne',lieu:'Au Rival Éternel',niveaux:Q9.niveaux,ecrit:n=>n+(n>1?' points':' point'),gens:[[['Ferréol',52],['Pivoine',46],['Toussaint',37],['Gros-Louis',33]],[['Ferréol',57],['Pivoine',49],['Ondine',44],['Toussaint',38]],[['Ferréol',61],['Ondine',52],['Pivoine',50],['Tibère',41]]]}
 const ADV=[
  {id:'toussaint12',nom:'Toussaint',a:0x2f9a66,b:0xf6ead0,x:.23,an:.046,v:5.9,dv:1.1,ef:0,vise:.05,bon:['Tu as vu ça ? Moi non plus, j\u2019ai fermé les yeux !','Elles sont tombées toutes seules !'],rate:['Elle a glissé. C\u2019est la boule.','Je visais le mur du fond. Presque.']},
  {id:'pivoine12',nom:'Pivoine',a:0xd0508a,b:0xfff0f4,x:.12,an:.024,v:6.8,dv:.7,ef:0,vise:.12,bon:['Voilà. On range.','C\u2019est comme les mauvaises herbes : à la racine.'],rate:['Je m\u2019échauffe.','La prochaine sera la bonne, je lui ai parlé.']},
  {id:'ferreol12',nom:'Ferréol',a:0x2b5cad,b:0xf0b445,x:.038,an:.006,v:7.8,dv:.3,ef:.22,vise:.12,bon:['En mer, on joue sur un pont qui bouge. Ici, c\u2019est reposant.','Le roi salue. Je salue le roi.'],rate:['Une vague. Si, si. J\u2019ai senti une vague.','Hum. Le sel, dans les doigts.']}]
 Q9.adversaires=ADV
 const ONDINE={neuf:['Tout par terre ! C\u2019est moi qui paie le jus de pomme !','Neuf ! Même le roi s\u2019est couché !'],reste:['Et voilà, table rase.','Du beau ménage. Je t\u2019embauche.'],roi:['Le roi tient bon. Il est têtu, comme ses clients.','Le roi reste debout, tout seul. Quelle dignité.'],bien:['Joli paquet.','Ça, c\u2019est du bruit que j\u2019aime.'],peu:['Une petite chute. On ne juge pas.','Elles t\u2019ont vu venir.'],rien:['Le mur du fond te dit bonjour.','La rigole a toujours soif.']}
 const GALBE=(P=>{const Q=[],n=P.length;for(let i=0;i<n-1;i++){const [p0,p1,p2,p3]=[P[max(0,i-1)],P[i],P[i+1],P[min(n-1,i+2)]];for(const u of [0,.5])Q.push([0,1].map(k=>.5*(2*p1[k]+(p2[k]-p0[k])*u+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*u*u+(3*p1[k]-p0[k]-3*p2[k]+p3[k])*u*u*u)))}Q.push(P[n-1]);return Q.map(([r,y])=>[max(0,r),y])})([[.057,.006],[.066,.024],[.078,.075],[.093,.165],[.088,.245],[.062,.330],[.046,.390],[.050,.430],[.066,.480],[.063,.535],[.040,.578],[0,.592]])
 const quille=(M,roi)=>{const c=roi?0xf0d8a0:CREME,f0=M.n;M.lathe(0,0,0,GALBE,c,3,24);for(let j=0;j<GALBE.length;j++)for(let i=0;i<=24;i++)M.U[(f0+j*25+i)*3+1]=(i/24*tau*.072+.31)/grainSize[3]
  M.lathe(0,0,0,[[0,0],[.018,.0005],[.034,.0018],[.0465,.0035]],0xb07c48,0,20);for(const r of [.013,.024,.036])M.lathe(0,-.0004+r*r*1.5,0,[[r,0],[r+.0022,.0001]],0x7d5230,0,20);M.lathe(0,0,0,[[.0465,.0035],[.053,.0046],[.057,.006],[.0585,.009]],0x4a2a16,0,24)
  for(const [y,r,k] of [[.348,.060,ROUGE],[.382,.050,ROUGE],[.075,.080,roi?0xd9a441:0x2f6b46]])M.lathe(0,y,0,[[r-.004,-.011],[r+.0035,-.005],[r+.0035,.005],[r-.004,.011]],k,0,22)
  if(roi){M.lathe(0,.545,0,[[.060,0],[.066,.012],[.066,.030],[.058,.032]],0xf0b445,0,14);for(let i=0;i<7;i++){const a=i*tau/7;M.sheet([[.064*sin(a-.36),.574,-.064*cos(a-.36)],[.072*sin(a),.640,-.072*cos(a)],[.064*sin(a+.36),.574,-.064*cos(a+.36)]],0xf5bb3c,0);M.ball(.072*sin(a),.645,-.072*cos(a),.012,.012,.012,i%2?0xc8342a:0x2f6fd6,0,6)}}}
 const boule=M=>{M.ball(0,0,0,RB,RB,RB,0x8a4a22,3,28);for(const y of [-.052,.052]){const r=sqrt(RB*RB-y*y);M.lathe(0,y,0,[[r-.001,-.008],[r+.0035,0],[r-.001,.008]],0xf0b445,0,30)}for(const [a,b] of [[.0,.0],[.30,.0],[.15,.27]])M.at(0,0,0,a,()=>M.lathe(0,0,-RB+.004,[[.026,0],[0,.003]],0x2a1510,0,10,{rx:-PI/2}),{rx:b})}
 const bandes9=M=>{const de=LIGNE+.35,a=TETE-.42,n=9;for(const s of [-1,1]){const x=s*(LARGE-.04+RB+.10);for(let i=0;i<n;i++){const z0=mix(de,a,i/n),z1=mix(de,a,(i+1)/n),l=z1-z0;M.lathe(x,.085,(z0+z1)/2,[[.040,-l/2+.004],[.086,-l/2+.030],[.100,-l/2+.085],[.103,0],[.100,l/2-.085],[.086,l/2-.030],[.040,l/2-.004]],i%2?0xb5402f:0xa03428,9,16,{rx:PI/2});M.lathe(x,.085,z1,[[.060,-.022],[.092,-.014],[.092,.014],[.060,.022]],0xf0b445,0,16,{rx:PI/2});M.box(x,-.045,(z0+z1)/2,.12,.12,.10,0x5a3626,3)}}}
 const rideau9=M=>{const n=78,H=[2.50,2.30,1.70,.95,.36,.25,.07],pli=(x,y)=>{const u=(x-LX)/1.32,k=mix(.026,.048,clamp((2.5-y)/2.4)),a9=u*30+.55*sin(u*7+1)+.10*(2.5-y)*sin(u*5);return [x+.012*sin(a9*2),FOND+.150+k*sin(a9)+.012*sin(u*4+y),cos(a9)*k*22]}
  for(let j=0;j<H.length-1;j++){const or=j===4,f0=M.n;M.color(or?0xd9a441:0x9a2f28);for(const y of [H[j],H[j+1]])for(let i=0;i<=n;i++){const x0=LX-1.32+2.64*i/n,[x,z,p]=pli(x0,y),creux=clamp((z-FOND-.105)/.09);M.vert(x,y+(j===H.length-2&&y<.1?.012*sin(x*19):0),z-(or?.004:0),p,.02,-1,x*3,y*3,or?0:9,y>.4?.004:.010,0,mix(1.16,.50,creux))}for(let i=0;i<n;i++){const a9=f0+i,b=a9+n+1;M.tri(a9,a9+1,b);M.tri(a9+1,b+1,b)}}
  M.cyl(LX,2.545,FOND+.150,.022,.022,2.76,0xb9803a,0,10,{rz:PI/2});for(let i=0;i<14;i++)M.lathe(LX-1.24+i*.19,2.545,FOND+.150,[[.034,-.005],[.040,0],[.034,.005]],0xd9a441,0,12,{rz:PI/2})}
 const salle12=()=>{const avant=quarter;Q9.salle=salle('quilles12',{name:'Les quilles du Rival',x:X0,z:Z0,w:7.6,d:15.4,h:3.9,floor:0x8a5a34,wall:0xefd9ae,wood:0x6a3f26,porte:{w:1.24,h:2.4,arc:true,c:0xa03c33},zoom:7.2,lights:[[-1.7,2.5,-2.6,13,true],[.55,2.10,4.05,15]],enter(){if(typeof later==='function')later(()=>{if(roomNow===Q9.salle&&!veiled&&!passe&&!pastime&&!sheet&&!speech)Q9.accueille()},vraiJeu?1250:0)}},(M,r)=>{
   const z0=LIGNE,z1=BORD,l=z1-z0,m=(z0+z1)/2;for(let i=0;i<9;i++)M.box(LX+(i-4)*.2115,SOL-.03,m,.208,.06,l,[0xe3bd84,0xd9b078,0xe8c690][i*7%3],11,{skip:'u'});M.box(LX,(SOL-.06)/2,m,1.89,SOL-.06,l-.03,0x6a4028,11,{skip:'ut'});
    for(const s of [-1,1]){const c=LX+s*(LARGE+RIGOLE),pr=u=>SOL-CREUX+CREUX*.80*abs(u)**2.6;for(let i=0;i<8;i++){const a=-1+i/4,b=a+.25,xa=c+a*RIGOLE,xb=c+b*RIGOLE;M.sheet([[xa,pr(a),z1],[xb,pr(b),z1],[xb,pr(b),z0-.05],[xa,pr(a),z0-.05]],mixColor(0x4a2c1a,0x7a4c2c,abs(i-3.5)/3.5),3,{single:true})}M.box(c,(SOL-CREUX)/2-.005,z0-.03,RIGOLE*2,SOL-CREUX+.02,.05,0x5a3626,3);M.box(LX+s*(LARGE+RIGOLE*2+.045),.165,m,.09,.33,l+.1,BOIS,3);M.box(LX+s*(LARGE+RIGOLE*2+.045),.340,m,.13,.030,l+.1,0xd9a441,3)}
   M.box(LX,SOL+.001,z0-.03,1.92,.012,.07,0x2a1510,0,{skip:'u'});for(let i=-3;i<=3;i++)M.sheet([[LX+i*.24-.045,SOL+.004,z0+2.6-abs(i)*.22],[LX+i*.24,SOL+.004,z0+2.85-abs(i)*.22],[LX+i*.24+.045,SOL+.004,z0+2.6-abs(i)*.22]],0xc98a2c,0);for(const [x,z] of Q9.plan){M.lathe(LX+x,SOL,TETE+z,[[.075,.001],[0,.002]],0xb98a50,0,12)}
   for(const s of [-1,1])for(let i=0;i<4;i++)M.lathe(LX+s*.55,SOL+.001,z0+.7+i*.35,[[.022,.001],[0,.002]],0x6a3f26,0,8)
   M.box(LX,.012,(BORD+FOND)/2+.09,2.80,.024,FOND-BORD+.20,0x5a2f22,9,{skip:'u'});M.box(LX,SOL/2-.005,BORD+.012,1.90,SOL-.01,.024,0x4a2c1a,3);rideau9(M)
   M.box(LX,2.42,TETE-.62,3.0,1.10,.07,0x2f5f4a,11);M.box(LX,2.99,TETE-.62,3.14,.10,.14,0xd9a441,3);for(let i=0;i<10;i++){const x=LX-1.5+i*.3;M.sheet([[x,1.88,TETE-.665],[x+.3,1.88,TETE-.665],[x+.15,1.70,TETE-.665]],i%2?CREME:ROUGE,9)}M.at(LX,2.44,TETE-.67,0,()=>{for(const [i,[x,z]] of Q9.plan.entries())M.at(x*.52,(z-.6)*.52,0,0,()=>M.lathe(0,0,0,[[.085,0],[0,.012]],i===4?0xf0b445:CREME,0,14,{rx:-PI/2}));for(const s of [-1,1])M.at(s*1.02,0,0,0,()=>craft.sun(M,.34,0xf0c96a))})
   for(const s of [-1,1]){M.box(LX+s*1.5,1.5,TETE-.62,.16,3.0,.16,oak,3);M.box(LX+s*1.42,1.1,(TETE+FOND)/2,.07,2.2,FOND-TETE+1.1,0x5a3626,11)}
   const gx=LX-LARGE-.72;for(const s of [-1,1])M.box(gx+s*.13,.46,1.2,.05,.13,8.2,BOIS,3,{rx:.018});M.box(gx,.405,1.2,.24,.04,8.2,0x9a6a3c,11,{rx:.018});for(const z of [-2.6,-.2,2.2,4.6])for(const s of [-1,1])M.box(gx+s*.12,.20,z,.07,.42,.07,oak,3,{rz:s*-.12});M.box(gx,.50,-3.15,.56,.10,.72,BOIS,3);for(const s of [-1,1])M.box(gx+s*.27,.58,-3.15,.05,.14,.72,0xd9a441,3);for(const [x,z,c] of [[-.12,-3.0,0],[.13,-3.32,1]])M.ball(gx+x,.70,z,.15,.15,.15,c?0x5a3a7a:0x2f6b46,3,14)
   for(const z of [-.6,2.6])M.at(-2.55,0,z,PI/2,()=>{M.box(0,.44,0,2.3,.08,.38,0xb07a45,11);for(const s of [-1,1])M.box(s*.95,.21,0,.09,.42,.32,oak,3)});trestle(M,-2.72,-4.6,1.5,PI/2);for(const [x,z] of [[-2.6,-4.9],[-2.85,-4.2],[-2.55,-4.45]])mug(M,x,.8,z);candle(M,-2.75,.8,-4.62);craft.barrel(M,-3.1,5.0,1.05,0);craft.barrel(M,-3.05,6.0,.95,0);craft.barrel(M,-2.35,5.9,.9,.4);craft.sack(M,3.1,-6.6,0xd9bf8e,1,0)
   const g=dice(44);for(const [x,z,h] of [[-2.60,-1.35,-PI/2],[-2.58,-.55,-PI/2],[-2.60,.20,-PI/2],[-2.60,1.85,-PI/2],[-2.58,2.62,-PI/2],[-2.60,3.35,-PI/2]])Q9.assis.push([x,z,h])
   for(const z of [-1.2,2.0]){M.cyl(LX,3.55,z,.012,.012,.7,iron,0,5);M.lathe(LX,3.02,z,[[.05,0],[.13,.03],[.13,.05],[.02,.20]],0xb07c2a,0,8);M.lathe(LX,2.80,z,[[.11,0],[.12,.02],[.12,.20],[.11,.22]],0xffd88a,0,8,{glow:.95});M.lathe(LX,2.78,z,[[.05,0],[.13,.012],[.13,.03]],0xb07c2a,0,8)}
   for(let i=0;i<16;i++){const u=i/15,x=-3.6+7.2*u,y=3.30-.42*sin(PI*((u*2)%1));M.sheet([[x-.12,y,-3.9,0],[x+.12,y,-3.9,0],[x,y-.30,-3.9,.03]],[ROUGE,CREME,0x2f6b46,0xf0b445][i%4],9)}
   M.box(.2,3.62,-5.6,7.4,.24,.26,oak,3);M.box(.2,3.62,.4,7.4,.24,.26,oak,3)
  },{ouest:(M,len)=>{
    M.box(2.6,1.62,-.02,1.9,1.35,.10,0x2a1810,0,{skip:'b'});for(const s of [-1,1])M.box(2.6+s*1.02,1.62,-.09,.14,1.5,.16,oak,3);M.box(2.6,2.40,-.09,2.2,.14,.18,oak,3);M.box(2.6,.93,-.36,2.24,.08,.36,0xb07a45,11);M.box(2.6,.45,-.47,2.1,.90,.06,BOIS,11);for(const s of [-1,1])M.box(2.6+s*1.04,.45,-.26,.08,.90,.46,oak,3);for(const x of [1.85,3.42])mug(M,x,.97,-.38)
    M.box(-.6,2.05,-.08,1.7,1.05,.05,0x26302c,0);for(const s of [-1,1]){M.box(-.6+s*.88,2.05,-.10,.08,1.2,.09,BOIS,3);M.box(-.6,2.05+s*.56,-.10,1.84,.08,.09,BOIS,3)}for(let i=0;i<5;i++)for(let j=0;j<2;j++)M.box(-1.18+j*.62,2.36-i*.16,-.112,j?.24:.42,.022,.004,0xe9efe8,0);for(let k=0;k<4;k++)M.box(.02+k*.045,2.36-floor(k/2)*.16,-.112,.012,.09,.004,0xe9efe8,0,{rz:.1})
    M.box(-3.4,1.95,-.17,1.7,.06,.30,0x9a6a3c,11);for(const s of [-1,1])M.box(-3.4+s*.62,1.80,-.12,.05,.26,.20,oak,3)},
   est:(M,len)=>{const r=dice(5);for(const x of [-4.4,.4])craft.window(M,x,2.1,1.15,1.35,r,{lit:true});for(const [x,c,k] of [[-2.0,0x1f4d9c,0xf0b445],[2.8,0xa03c33,CREME]])craft.banner(M,x,2.95,.8,1.15,c,m=>craft.sun(m,.42))},
   sud:(M,len)=>{const r=dice(6);for(const s of [-1,1])craft.window(M,s*2.6,2.1,1.0,1.25,r,{lit:true})}})
  solids.push({x:X0+LX,z:Z0+(LIGNE+FOND)/2+.12,w:1.42,d:(FOND-LIGNE)/2,tall:false},{x:X0+LX-LARGE-.72,z:Z0+.9,w:.30,d:4.4,tall:false},{x:X0-2.6,z:Z0-4.6,w:.55,d:.9,tall:false},{x:X0-2.6,z:Z0-.6,w:.35,d:1.2,tall:false},{x:X0-2.6,z:Z0+2.6,w:.35,d:1.2,tall:false},{x:X0-2.7,z:Z0+5.6,r:.9,tall:false},{x:X0+3.1,z:Z0-6.6,r:.5,tall:false})
  {const r0=ressort;ressort=function(r){if(r!==Q9.salle)return r0(r);const h=.84,q={x:12.75,z:74.35};muette=t+1.1;const k=r.monte||null;r.monte=null;if(k&&vraiJeu)later(()=>{if(roam.active&&!roomNow&&!a.ride)mountUp(a,k)},120);return {...q,h:h+PI,vue:h+PI+.2}}}
  doors.push({id:'jouer12',name:'Jouer aux quilles',x:X0+LX-.1,z:Z0+LIGNE-1.15,facing:PI,inside:true,open:()=>Q9.accueille()});quarter=avant}
 Q9.assis=[];if(typeof salle==='function')salle12()
 const QP='quilles12'
 let mq=null,mr=null,mf=null,mb=null,mg=null,mc=null,mo=null,G=null;const M4=new T.Matrix4(),QT=new T.Quaternion(),QU=new T.Quaternion(),UP=V(0,1,0),UN=V(1,1,1)
 const plafond12=M=>{const x=-LX,y=3.86-SOL;for(let i=0;i<13;i++)M.box(x-3.6+i*.6,y+.05,0,.594,.03,15.4,[0x6e4a30,0x64422a,0x785236][i*7%3],3,{skip:'u'});for(let i=0;i<18;i++)M.box(x,y-.03,-7.45+i*.876,7.6,.13,.10,0x523420,3,{skip:'u'})}
 Q9.monter=()=>{if(G)return;G=Q9.g=group(town,X0+LX,SOL,Z0);G.userData.q=QP;const N=new Mason(),K=new Mason(),C=new Mason(),B=new Mason(),A9=new Mason();quille(N,false);quille(K,true);C.cyl(0,.5,0,.006,.006,1,0xe9dcc0,9,4,{open:true});boule(B)
  for(let i=0;i<26;i++){const z=.35+i*.27;A9.box(0,.004,z,.045,.006,.15,0xffc83c,0,{glow:.5,skip:'u'})}A9.sheet([[-.10,.008,7.35],[0,.008,7.65],[.10,.008,7.35]],0xffc83c,0,{glow:.5})
  const im=(m,n)=>{const o=new T.InstancedMesh(m.geometry(),Q9.mat??=F.matiere(true),n);o.frustumCulled=false;o.castShadow=!R.software;o.receiveShadow=true;G.add(o);return o};mq=im(N,8);mr=im(K,1);mf=im(C,9);mf.castShadow=false;mb=B.build(G);mg=A9.build(G,{cast:false,receive:false});mg.visible=false;mb.visible=false;mo=F.ombres(G,10,.50);mo.count=10;for(let i=0;i<10;i++)mo.poser(i,0,-9,0,0,1e-4,1e-4);{const N9=new Mason();bandes9(N9);mc=N9.build(G);mc.visible=false}{const N9=new Mason();plafond12(N9);N9.build(G,{cast:false,receive:false})}Q9.table=new Q9.Table();Q9.poseQ(Q9.table,0)
 }
 const TOUR=[[0,.052],[.012,.062],[.075,.078],[.120,.087],[.165,.093],[.205,.0915],[.245,.088],[.330,.062],[.430,.050],[.480,.066],[.535,.063],[.578,.040]],appui=y=>{const c=sqrt(max(0,1-y*y));let m=0;for(const [s,r] of TOUR){const v=r*c-s*y;if(v>m)m=v}return m}
 Q9.appui=appui
 Q9.leve=new Float32Array(9);Q9.poseQ=(T9,d)=>{if(!mq)return;let n=0;for(const q of T9.q){const y=Q9.leve[q.i],s=y>0?.05*sin(t*5+q.i*1.7)*clamp(y*2):0,la=q.la||y>0,A1=q.A[1],k=ease(clamp((.36-A1)/.22)),v=mix(A1,-.086,k),h9=hypot(q.A[0],q.A[2])||1,f=sqrt(max(0,1-v*v))/h9;Va.set(A1>.9999?s:q.A[0]*f+s,v,A1>.9999?s*.6:q.A[2]*f+s*.6).normalize();QT.setFromUnitVectors(UP,Va);M4.compose(Vb.set(q.x,(q.y||0)+y+appui(v),q.z),QT,la?UN:Va.setScalar(1e-4));if(q.i===4)mr.setMatrixAt(0,M4);else mq.setMatrixAt(n++,M4);const h=3.6-y-L;M4.compose(Vb.set(q.x,y+L-.02,q.z),QU,Va.set(y>.02?1:1e-4,max(.01,h),y>.02?1:1e-4));mf.setMatrixAt(q.i,M4)
  {const X9=q.A[0],Z9=q.A[2],l=hypot(X9,Z9),e=la?clamp(1-y/.8):0,m=L*.5*l;mo.poser(q.i,q.x+(l>.02?X9*L*.5:0),(q.y||0)+.005,q.z+(l>.02?Z9*L*.5:0),atan2(X9,Z9),max(1e-4,(.088-.012*l)*e),max(1e-4,(.088+m*.86)*e))}}for(const o of [mq,mr,mf,mo])o.instanceMatrix.needsUpdate=true}
 const roule=(b,sol)=>{mb.visible=!!b;if(b){mb.position.set(b.x,b.y,b.z);mb.rotation.set(b.r,0,-(b.vx||0)*.05)}const e=b&&sol?.135:1e-4;mo.poser(9,b?b.x:0,b&&sol?b.y-RB+.005:-9,b?b.z:0,0,e,e);mo.instanceMatrix.needsUpdate=true}
 Q9.suivre=()=>{const p=pastime;if(p?.kind!=='quilles'||!(p.tient||p.etat==='jette'))return;paumes27.place(a,1,Va);const q=toTown(Va.x,Va.z),l=p.arme.x<.15&&!p.jet?1:0;roule({x:q.x-X0-LX-.10*l,y:Va.y-SOL-.10,z:q.z-Z0+.05*l,r:p.arme.x*-1.2})};Q9.main=v=>{const p=pastime;if(!mb?.visible||!(p?.tient||p?.etat==='jette'))return false;mb.getWorldPosition(v);return true}
 const C12={px:0,py:0,pz:0,rx:0,ry:0,rz:0,tx:0,ty:0,tz:0},mD=V(),mG=V()
 const bras=(p)=>{const u=p.arme.x,w=p.jet;if(w>0){const k=clamp(w/.22),s=ease(clamp((w-.18)/.35));mD.set(mix(mix(.46,.40,k),.26,s),mix(mix(.02,-.36,sin(PI*min(1,k*.9)))*1,.40,s),mix(mix(.44,-.42,k),-.62,s));mG.set(-.52,.18,-.12);return}
  mD.set(mix(.14,.47,ease(u*1.3)),mix(.10,.0,ease(u))-.22*sin(PI*clamp(u))*.6,mix(-.50,.46,ease(u)));mG.set(mix(-.14,-.52,ease(u*1.5)),mix(.10,.20,u),mix(-.50,-.16,ease(u)))}
 Q9.pose=(A9,B9)=>{const p=pastime;if(p?.kind!=='quilles')return;const k=p.tour9===0&&p.tient?1:p.jet>0?1:0;p.kb=mix(p.kb??0,k,.2);if(p.kb<.01)return;bras(p);A9.lerp(mG,p.kb);B9.lerp(mD,p.kb)}
 {const avant=fight.corps;fight.corps=(q,d)=>{const o=avant?.(q,d),p=pastime;if(q!==a||p?.kind!=='quilles'||q.light)return o;const r=o||C12;if(!o)for(const k in r)r[k]=0;const u=ease(p.arme.x)*(p.tient?1:0),w=p.jet>0?sin(PI*clamp(p.jet/.7)):0;r.rx-=.34*u+.52*w;r.py-=.10*u+.16*w;r.pz-=.06*w;r.ry+=.22*u-.16*w;r.tx+=.30*u+.44*w;r.ty+=clamp(-p.an.x*1.2,-.4,.4)*u;return r}}
 metiers.quille12=(Q,n,T9)=>{const s=n.lance12;coudes(Q,.5,-.5,.5);if(!s){repos(Q,n);return}const u=s.u,w=s.w;Q.urx=-.30*u-.34*sin(PI*clamp(w));Q.py=-.03*u-.06*sin(PI*clamp(w));Q.trx=.24*u;if(w>0){const k=ease(clamp(w*3)),q=ease(clamp((w-.35)*2));mainD(Q,.26,mix(mix(.62,.34,sin(PI*k)),1.12,q),mix(mix(.34,-.34,k),-.32,q));mainG(Q,-.40,.70,-.05)}else{mainD(Q,mix(.08,.34,u),mix(.80,.62,u),mix(-.34,.32,ease(u)));mainG(Q,mix(-.08,-.40,u),mix(.80,.72,u),mix(-.34,-.05,u))}}
 const HP=SOL-.055,TOURS=5,champ9=(v,mini)=>max(v,2*Math.atan(Math.tan(mini*deg/2)/(camera.aspect||1.4))/deg),auHasard9=L9=>L9[floor(Math.random()*L9.length)],W=(x,z)=>toWorld(X0+x,Z0+z)
 const plan=p=>{const A9=camera.aspect||1.4,s=clamp((A9-.5)/.8),b=Q9.table.b
  if(p.etat==='intro'){const k=ease(clamp(p.T/2.2));return {E:[LX+mix(-.9,.55,k),mix(.75,1.75,k)+HP,mix(TETE-2.6,LIGNE-2.5,k)],C:[LX+mix(.1,0,k),mix(.45,.55,k)+HP,mix(TETE+.6,TETE-1.6,k)],fov:champ9(46,34),w:16}}
  if(['roule','compte'].includes(p.etat)&&(b||p.etat==='compte')){
   const z=min(b?b.z:TETE,TETE-.2),k=ease(clamp((z-LIGNE)/5.2)),u=ease(clamp((p.o.E[2].x-Z0-LIGNE+.35)/4.4));return {E:[LX+mix(max(1.14,(p.xj??0)+1.10),.86,u),mix(2.12,.74,u)+HP,mix(LIGNE-1.2,TETE-1.95,k)],C:[LX+(b?b.x*.35*(1-k):0)+.04*k,mix(.45,.27,k)+HP,mix(TETE-1.5,TETE+.66,k)],fov:champ9(mix(47,45,k),34),w:p.etat==='compte'?3.4:7}}
  const x=p.tour9===0?p.xs.x:.15;return {E:[LX+x*.75+mix(.46,1.14,s),mix(2.25,2.10,s),LIGNE-mix(3.3,3.35,s)-.25*p.arme.x],C:[LX+x*.35+p.an.x*3.2+.78*s,mix(.30,.42,s)+HP,TETE-2.2],fov:champ9(45,34),w:4.6}}
 const suis=(p,d)=>{const q=plan(p),o=p.o;for(let i=0;i<3;i++){glisse(o.E[i],q.E[i]+(i===0?X0:i===2?Z0:0),q.w,d);glisse(o.C[i],q.C[i]+(i===0?X0:i===2?Z0:0),q.w*1.1,d)}glisse(o.f,q.fov,q.w,d);Q9.vue=o.f.x;p.E=o.E.map(x=>x.x);p.C=o.C.map(x=>x.x)}
 const oeil=()=>{const p=pastime;if(p?.kind!=='quilles'||!p.E||sheet)return false;const e=toWorld(p.E[0],p.E[2]),c=toWorld(p.C[0],p.C[2]);camera.position.set(e.x,p.E[1],e.z);camera.lookAt(c.x,p.C[1],c.z);return true}
 const doigt=(p,quoi,e)=>{const n=F.ms();if(quoi==='down'){if(p.etat==='intro'||p.etat==='compte'&&p.T>.5||p.tour9===1){p.presse=true;return true}if(p.etat!=='pret'||p.main)return true;p.main={id:e.pointerId,x:e.clientX,y:e.clientY,ax:e.clientX,ay:e.clientY,x0:p.xb,t:n,vx:0,vy:0,bas:0};return true}
  const m=p.main;if(!m||m.id!==e.pointerId)return quoi!=='move';const H=innerHeight,dt=max(.004,(n-m.t)/1000)
  if(quoi==='move'){m.vx=mix(m.vx,(e.clientX-m.ax)/dt,.45);m.vy=mix(m.vy,(m.ay-e.clientY)/dt,.45);m.ax=e.clientX;m.ay=e.clientY;m.t=n;const dy=(e.clientY-m.y)/(H*.24),dx=e.clientX-m.x;m.bas=max(m.bas,dy)
   if(m.bas<.12){p.xb=clamp(m.x0+dx/innerWidth*2.6*(innerWidth<600?.6:1),-.66,.66);m.xa=e.clientX}else{p.veut=clamp(dy);p.ab=clamp((e.clientX-(m.xa??m.x))/(H*.42),-1,1)*.115;p.arrive9=max(p.arrive9||0,p.veut)}
   if(m.vy>900&&m.bas>.14&&dy<m.bas-.10)jette(p,clamp(m.vy/3000),m);return true}
  if(quoi==='up'&&m.bas>.16&&p.main)jette(p,clamp(m.vy/3000),m);else{p.main=null;p.veut=0}return true}
 const jette=(p,vif,m)=>{if(p.etat!=='pret'||!p.tient)return;const N=p.N,f=clamp(max(p.arrive9||0,.25)*.62+vif*.55),v=mix(5.0,9.4,f),h=clamp(((m?.vx||0)/max(500,abs(m?.vy||0)+400)),-1,1);p.main=null;p.veut=0;p.arrive9=0;p.jet=.001;p.tient=false;p.etat='jette';p.T=0;F.tait();p.coup={x:clamp(p.xs.x+.02,-.72,.72),v,an:p.an.x*N.aide*1.0+h*.018*N.aide,ef:clamp(h*.9*N.aide,-1,1)+N.derive};foley(420,180,.18,.12)}
 const lance9=(p,c)=>{const T9=Q9.table;p.xj=c.x;T9.bandes=p.N.bandes;T9.lance(c.x,c.v,c.an,c.ef);p.etat='roule';p.T=0;p.avant=T9.debout();foley(170,90,.16,.40);tone(96,58,.14,'sine',.18)}
 const compte=p=>{
  const T9=Q9.table,reste=T9.debout(),n=p.avant-reste,j=p.tour9,plus=!reste?(p.boule===0?6:3):0,roi=reste===1&&T9.tient(T9.q[4]);p.etat='compte';p.T=0;p.chute=n;p.tombe=T9.q.map(q=>!T9.tient(q));p.pts[j]+=n+plus;p.cases[j].push(n);p.hud?.maj(p.pts);peintDalle(p)
  const k=!n?'rien':!reste?(p.boule===0?'neuf':'reste'):roi?'roi':n>=6?'bien':n<=2?'peu':'';F.points(n?'+'+(n+plus):'0',innerWidth/2,innerHeight*.36,!reste?'or':n>=6?'bleu':n?'':'rien');if(!reste){if(!j)p.faits.add(p.boule===0?'neuf':'reste');F.titre(p.boule===0?'Tout par terre !':'Table rase !',p.boule===0?'Six points de mieux':'Trois points de mieux',1.9);cheer(p.boule===0?1:.7);tone(784,1174,.2,'triangle',.08)}else if(n>=6)cheer(.45)
  if(j===1&&Math.random()<.6)F.dit(auHasard9(n>=6||!reste?p.adv.bon:p.adv.rate),p.adv.nom,2.4);else if(k&&(k!=='bien'||Math.random()<.6))F.dit(auHasard9(ONDINE[k]),'Ondine',2.4)
 }
 const suite=p=>{
  const vide=p.tombe.every(x=>x);if(p.boule===0&&!vide){p.boule=1;releve(p,false);return}
  p.boule=0;if(p.tour9===1)p.tour++;p.tour9=1-p.tour9;if(p.tour>=TOURS){fin(p);return}releve(p,true)
 }
 const releve=(p,tout)=>{p.etat='releve';p.T=0;p.tout=tout;const T9=Q9.table;p.de=T9.q.map(q=>({x:q.x,z:q.z,y:max(-.3,q.y||0),A:[...q.A],la:q.la,tient:q.la&&!p.tombe[q.i]}));foley(300,520,.5,.05)}
 const pret=p=>{p.etat='pret';p.T=0;p.jet=0;p.tient=p.tour9===0;p.arrive9=0;p.veut=0;p.ab=0;p.main=null;peintDalle(p);if(p.tour9===1){p.etat='autre';p.T=0}else if(p.tour===0&&p.boule===0&&!F.etat.faits.quille)F.consigne({doigt:'Tire vers toi, vise, puis lance vers les quilles',souris:'Appuie, tire vers toi, vise, puis lance vers les quilles',touches:'Flèches : vise. Tiens Entrée pour armer, lâche pour lancer',manette:'Manche : vise. Tiens {A} pour armer, lâche pour lancer'},5)}
 const vise9=(p)=>{const T9=Q9.table,A9=p.adv,L9=T9.q.filter(q=>T9.tient(q)),g=()=>sqrt(-2*Math.log(1-Math.random()*.999))*cos(tau*Math.random());let x=(Math.random()<.5?-1:1)*A9.vise;if(L9.length<9){let m=-1;for(const q of L9){const n=L9.reduce((s,k)=>s+(abs(k.x-q.x)<.34?1:0)-(k.z<q.z&&abs(k.x-q.x)<.1?.2:0),0);if(n>m){m=n;x=q.x+(q.x>.05?-.07:.07)}}}return {x:clamp(x+g()*A9.x-A9.ef*.55,-.78,.78),v:A9.v+g()*A9.dv,an:g()*A9.an,ef:A9.ef+p.N.derive*.4}}
 const resultat=p=>{if(!p.resultat){const gagne=p.pts[0]>=p.pts[1];p.resultat={gagne,...F.fini('quilles',p.niv,p.pts[0],{place:gagne?1:2,faits:[...p.faits]})}}return p.resultat}
 const fin=p=>{p.etat='bilan';p.T=0;const r=resultat(p),gagne=r.gagne;F.panneau({titre:gagne?'Tu gagnes la partie !':p.adv.nom+' gagne la partie',sous:r.record?'Ta meilleure partie':'Ton record : '+F.jeux.quilles.ecrit(F.meilleur('quilles',p.niv)),ecrit:F.jeux.quilles.ecrit,lignes:[{nom:'Toi',score:p.pts[0],moi:true,a:0xe0342c},{nom:p.adv.nom,score:p.pts[1],a:p.adv.a}].sort((x,y)=>y.score-x.score||(x.moi?-1:1)),note:r.prime?'Prime du jour : +'+r.prime+' pièces':'',lots:r.lots,boutons:[['Encore',p.valide=()=>{const n=p.niv;p.end();Q9.commence(n)}],['Reposer la boule',()=>p.end()]]});if(gagne){cheer(1);for(const [i,f] of [523,659,784,1046].entries())later(()=>tone(f,f,.30,'triangle',.08),i*140);if(r.prime)later(coinSound,700)}}
 const faitDalle=(b,p)=>{const S=(k,o)=>svg(k,o),s=S('svg',{viewBox:'-46 -8 92 92'});p.ronds=Q9.plan.map(([x,z],i)=>{const c=S('circle',{cx:-x*62,cy:74-z*58,r:i===4?9.5:8,class:i===4?'roi':''});s.append(c);return c});p.dalle=F.el('div','dalle12',s,p.txt=F.el('span','',''));b.append(p.dalle)}
 const peintDalle=p=>{if(!p.ronds)return;const T9=Q9.table;p.ronds.forEach((c,i)=>c.classList.toggle('bas',!T9.tient(T9.q[i])));p.txt.textContent='Tour '+min(TOURS,p.tour+1)+' sur '+TOURS+' · '+(p.boule?'seconde boule':'première boule')}
 const pas=d=>{
  const p=pastime,T9=Q9.table;p.T+=d;p.dedans=min(1,(p.dedans||0)+d*2);if(held&&!p.cle){p.cle=true;if(p.etat==='bilan'){if(p.T>.5){p.valide?.();return}}else if(p.etat!=='pret')p.presse=true}
  {let u=stickX+ +(keys.has('KeyD')||keys.has('ArrowRight'))- +(keys.has('KeyA')||keys.has('KeyQ')||keys.has('ArrowLeft'));if(p.etat==='pret'&&abs(u)>.1){if(held)p.ab=clamp(p.ab+u*d*.11,-.115,.115);else p.xb=clamp(p.xb+u*d*.75,-.66,.66)}if(p.etat==='pret'&&!p.main){if(held&&p.cle&&p.T>.25){p.veut=min(1,p.veut+d*.8);p.arrive9=p.veut;p.clef=true}else if(!held&&p.clef){p.clef=false;jette(p,.35,null)}}}if(!held)p.cle=false
  glisse(p.xs,p.xb,11,d);glisse(p.an,p.ab,13,d);glisse(p.arme,p.veut,p.veut?15:10,d)
  {const moi=p.tour9===0||p.etat==='intro'&&p.tour===0,x=moi?LX+p.xs.x-.30:-1.35,z=moi?LIGNE-.62+(p.jet>0?.34*ease(p.jet/.3):-.16*p.arme.x):LIGNE-1.35,w=W(x,z),k=1-Math.exp(-d*(moi&&!p.jet?6:9)),L9=hypot(w.x-a.x,w.z-a.z);if(L9>2.5){a.x=w.x;a.z=w.z}else{const m=min(L9,3.6*d+L9*k*.6);if(L9>.002){a.x+=(w.x-a.x)/L9*m;a.z+=(w.z-a.z)/L9*m}}a.h+=angleDiff(gateAngle+PI-(moi?p.an.x*.8:-.35),a.h)*min(1,d*7);a.floor=0;here=toTown(a.x,a.z)}
  if(p.jet>0)p.jet+=d
  const n=p.n;if(n){const ici=p.tour9===1&&!['bilan'].includes(p.etat),c=p.lan,x=X0+(ici?LX+(c?c.x:0)-.24:n.at12[0]),z=Z0+(ici?LIGNE-.60+(n.lance12?.w>0?.25:0):n.at12[1]),dx=x-n.x,dz=z-n.z,L9=hypot(dx,dz),v=min(L9,1.9*d);if(L9>.01){n.x+=dx/L9*v;n.z+=dz/L9*v;n.reel=L9>.12?1.9:0;n.h+=angleDiff(L9>.3?atan2(-dx,-dz):ici?PI:n.turn12,n.h)*min(1,d*8)}else{n.reel=0;n.h+=angleDiff(ici?PI:n.turn12,n.h)*min(1,d*8)}n.turn=n.h}
  if(p.etat==='intro'){if(p.T>2.3||p.presse&&p.T>.3)pret(p)}
  else if(p.etat==='jette'){if(p.jet>.17){if(!F.etat.faits.quille){F.etat.faits.quille=1;F.garder()}lance9(p,p.coup)}}
  else if(p.etat==='autre'){const s=n?n.lance12??={u:0,w:0}:{u:0,w:0};p.lan??=vise9(p);const q=p.presse?3:1;s.u=ease(clamp((p.T-.75)/.55));if(p.T*q>1.5||p.T>1.5){s.w+=d*2.6;if(s.w>.34&&!p.lachee){p.lachee=true;lance9(p,p.lan)}}}
  else if(p.etat==='roule'){
   T9.avance(d);let bois=0;for(const [k,v] of T9.bruits){if(k==='choc'){foley(1500+300*Math.random(),320,.08,min(.5,.10*v));tone(420,210,.07,'triangle',.05*min(3,v));if(!p.boum){p.boum=true;const fort=v>3.5;if(fort){suspend(.75,.34);p.sec=1}manette?.secouer?.(.6,.4,110)}}else if(k==='bois'&&bois++<3){foley(1900+500*Math.random(),500,.05,min(.24,.07*v));tone(640+160*Math.random(),380,.05,'triangle',.025*min(3,v))}else if(k==='sol')foley(900,260,.05,.06);else if(k==='bande')foley(300,140,.08,.2);else if(k==='rigole')foley(200,90,.35,.28);else if(k==='fond')foley(150,60,.18,.35)}T9.bruits.length=0
   const b=T9.b;if(b&&!b.fini&&b.y>=RB-.01&&(p.gro=(p.gro||0)-d)<0){p.gro=.085;foley(120+12*hypot(b.vx,b.vz),78,.10,.055)}
   if(T9.calme()&&p.T>.8||T9.impact&&T9.t-T9.impact>3.3||p.T>7)compte(p)}
  else if(p.etat==='compte'){T9.avance(d);if(p.T>(p.tour9===1?1.15:1.5)||p.presse&&p.T>.35){if(n?.lance12)n.lance12=null;p.lan=null;p.lachee=false;p.boum=false;suite(p)}}
  else if(p.etat==='releve'){
   const k=ease(clamp(p.T/.55)),r=ease(clamp((p.T-.62)/.55));T9.q.forEach((q,i)=>{const o=p.de[i],[x,z]=Q9.plan[i];if(!p.tout&&o.tient)return;const y0=o.la?max(0,o.y):2.1;if(p.tout){q.x=mix(o.la?o.x:x,x,k);q.z=mix(o.la?o.z:TETE+z,TETE+z,k);Q9.leve[i]=o.tient&&p.tout?.35*sin(PI*clamp(p.T/1.1)):mix(mix(y0,2.1,k),0,r)}else if(o.la){q.x=mix(o.x,x,k);q.z=mix(o.z,TETE+z,k);Q9.leve[i]=mix(y0,2.1,k)}q.y=mix(min(0,o.y),0,k);const A9=o.la?o.A:[0,1,0];q.A=[mix(A9[0],0,k),mix(A9[1],1,k),mix(A9[2],0,k)];const m=hypot(...q.A)||1;q.A=q.A.map(v=>v/m)});p.ret=clamp(p.T/1.0)
   if(p.T>(p.tout?1.22:.62)||p.presse&&p.T>.62){T9.range(p.tout,p.tombe);for(let i=0;i<9;i++)Q9.leve[i]=T9.q[i].la?0:2.1;if(p.tout)for(let i=0;i<9;i++)foley(1300+80*i,500,.03,.03);pret(p)}}
  p.presse=false;Q9.poseQ(T9,d)
  const b=T9.b;if(p.tient||p.etat==='jette')Q9.suivre();else if(p.etat==='autre'&&n&&!p.lachee){const o=n.os,k=OS.avantD*12,h=handRest(1),g=j=>o[k+j]*h[0]+o[k+j+1]*h[1]+o[k+j+2]*h[2]+o[k+j+3],x=g(0),y=g(4),z=g(8),c=cos(n.h),s=sin(n.h),e=n.g.scale;roule({x:n.x+(x*c+z*s)*e.x-X0-LX,y:max(.17,y*e.y-SOL-.09),z:n.z+(-x*s+z*c)*e.z-Z0,r:0})}else if(b&&p.etat!=='releve')roule(b,true);else if(p.etat==='releve'){const u=p.ret||0;roule({x:-LARGE-.72,y:.60-SOL,z:mix(5.2,-2.8,u),r:-u*40})}else roule(null)
  if(mg){const N=p.N,on=p.etat==='pret'&&p.tient&&N.guide&&p.arme.x>.12;mg.visible=!!on;if(on){mg.position.set(p.xs.x+.02,.004,LIGNE+.1);mg.rotation.y=-p.an.x*N.aide*-1;mg.scale.set(1,1,N.guide/7.6*mix(.35,1,ease(p.arme.x)))}}
  Q9.gradin.v=mix(Q9.gradin.v||0,p.etat==='compte'?(p.chute>=7?1:p.chute>=4?.55:.1):.04,min(1,d*5));Q9.gradin.value.z=Q9.gradin.v*(.55+.45*sin(t*8));suis(p,d)
 }
 Q9.gradin={value:new T.Vector4(0,0,0,0),v:0}
 Q9.commence=(niv=0)=>{
  hush();closeSheet?.();goal=null;Q9.monter();const N=Q9.niveaux[niv],adv=ADV[N.adv],n=folk.find(q=>q.id===adv.id),de=camera.position,v=camera.getWorldDirection(V()),e=toTown(de.x,de.z),c=toTown(de.x+v.x*7,de.z+v.z*7);Q9.table.range(true);Q9.leve.fill(0)
  const p={kind:'quilles',niv,N,adv,n,label:'Lancer',etat:'intro',T:0,tour:0,tour9:0,boule:0,pts:[0,0],cases:[[],[]],faits:new Set(),xs:res(0),xb:0,an:res(0),ab:0,arme:res(0),veut:0,jet:0,tient:false,main:null,o:{E:[res(e.x),res(de.y),res(e.z)],C:[res(c.x),res(de.y+v.y*7),res(c.z)],f:res(49)},oeil,step:pas,doigt:(q,x)=>doigt(p,q,x),key(k){if(k==='leave')p.end()},
   end(){if(pastime!==p)return;if(!p.resultat&&p.etat==='compte'&&p.tour9===1&&p.tour===TOURS-1&&(p.boule===1||p.tombe.every(x=>x)))F.solder(resultat(p),p.resultat.gagne?1:2);pastime=null;a.pose=null;F.ferme();hush();hudKey='';if(mb)roule(null);if(mg)mg.visible=false;if(mc)mc.visible=false;F.anneau(a,true);Q9.table.range(true);Q9.leve.fill(0);Q9.poseQ(Q9.table,0);Q9.gradin.value.z=0;if(n){n.lance12=null;n.reel=0;[n.x,n.z]=[X0+n.at12[0],Z0+n.at12[1]];n.turn=n.h=n.turn12}for(const l of a.legs){l.px=null;l.swing=null}yaw=gateAngle+PI;pitch=.34;zoom=7.2;kept=null;Q9.sortie=Q9.vue}}
  pastime=p;a.calm=1;a.armed=false;a.pose=Q9.pose;mc.visible=!!N.bandes;F.anneau(a,false);F.presents();const b=F.ouvre('quilles');if(b){p.hud=F.fanions([{nom:'Toi',moi:true,a:0xe0342c,b:0xfff0d2},{nom:adv.nom,a:adv.a,b:adv.b}]);faitDalle(b,p)}peintDalle(p);F.titre('Les quilles du Rival','Contre '+adv.nom+', en cinq tours',2.2);hudKey='';return p
 }
 const coupe=(c,d)=>M=>{M.lathe(0,0,0,[[.115,0],[.120,.014],[.060,.034],[.026,.060],[.030,.110],[.022,.130],[.070,.165],[.120,.235],[.135,.310],[.128,.312],[.110,.240],[.055,.180],[0,.170]],c,0,22);for(const s of [-1,1])M.strand([[s*.125,.290,0],[s*.190,.285,0],[s*.195,.225,0],[s*.110,.200,0]],()=>.011,c,0,6);M.lathe(0,.262,0,[[.128,-.010],[.137,0],[.133,.010]],d,0,22);M.ball(0,.075,0,.034,.026,.034,d,0,10)}
 Object.assign(F.lots,{coupe0:{jeu:'quilles',fait:'premier0',nom:'La coupe d\u2019étain',dit:'Elle t\u2019attend sur l\u2019étagère d\u2019Ondine.',comment:'Gagner pour rire',forme:coupe(0xa9b2bd,0x6f7a88)},coupe1:{jeu:'quilles',fait:'premier1',nom:'La coupe d\u2019argent',dit:'Elle t\u2019attend sur l\u2019étagère d\u2019Ondine.',comment:'Gagner pour de bon',forme:coupe(0xe4eaf2,0xf0b445)},coupe2:{jeu:'quilles',fait:'premier2',nom:'La coupe d\u2019or',dit:'Elle t\u2019attend sur l\u2019étagère d\u2019Ondine.',comment:'Gagner pour la gloire',forme:coupe(0xf5b93a,0xc8342a)}})
 Q9.etagere=()=>{Q9.ge?.removeFromParent();Q9.ge=null;const L9=['coupe0','coupe1','coupe2'].filter(k=>F.etat.lots.includes(k));if(!L9.length||!builtTown)return;const g=Q9.ge=group(town,X0-3.8,0,Z0);g.rotation.y=-PI/2;g.userData={q:QP,face:[-1,0]};const M=new Mason();L9.forEach((k,i)=>M.at(-3.4+(i-1)*.48,1.98,-.18,.2*(i-1),()=>F.lots[k].forme(M),{s:1.1}));M.build(g,{cast:false});(Q9.salle.hung??=[]).splice(0);Q9.salle.hung.push(g);g.visible=roomNow===Q9.salle}
 {const avant=F.affiche;F.affiche=()=>{avant?.();Q9.etagere()}}
 if(typeof panes==='object'){wares.quilles12={label:'Les quilles',items:{}};panes.quilles12=(body,cta)=>F.fiche(body,cta,'quilles',{bouton:'Prendre la boule',lance:n=>Q9.commence(n),options:()=>[F.el('p','note12f','Cinq tours, deux boules par tour. Neuf d\u2019un coup : six points de plus. Contre '+['Toussaint','Pivoine','Ferréol'][F.etat.niv.quilles||0]+'.')]})}
 Q9.accueille=()=>openSheet({id:'quilles12',name:'Les quilles du Rival',who:'Ondine',tabs:['quilles12'],say:'Tire la boule vers toi, vise entre deux quilles, et laisse le bruit faire le reste.',facing:0})
 doors.push({id:'quilles12',name:'Jouer aux quilles',x:13.5,z:75.0,facing:.84,open(){if(vraiJeu&&(passe||veiled||roomNow))return;const r=Q9.salle;r.monte=a.ride?.kind||null;if(a.ride)dismount(a,true);enterRoom('quilles12')}})
 listeners.push(name=>{if(name!=='view'||!roam.active)return;const p=pastime?.kind==='quilles'&&!sheet;if(p){camera.fov=Q9.vue;camera.updateProjectionMatrix()}else if(Q9.sortie){Q9.sortie=mix(Q9.sortie,49,.14);if(abs(Q9.sortie-49)<.2)Q9.sortie=0;else{camera.fov=Q9.sortie;camera.updateProjectionMatrix()}}})
 for(const k of ADV)caracteres[k.id]={tenue:k.id==='pivoine12'?'hanches':k.id==='ferreol12'?'croises':'ballants',salut:'main',faire:[['quille12',40]]};caracteres.ondine12={...caracteres.ondine};if(mises.ondine)mises.ondine12=mises.ondine;if(parures.ondine)parures.ondine12=parures.ondine
 Object.assign(mises,{
  toussaint12:{taille:[.92,.92],port:{sourcil:.35},spec:{style:'epis',hair:0xc9772e,skin:skins[1],top:0x2f7a5a,coupe:'rayeH',c2:0xf6ead0,c3:0x7a3a20,basque:'rayeH',b2:0xf6ead0,b3:0x2f7a5a,manche:'uni',m3:0xf6ead0,low:0x6a4a30,trim:0xf6ead0,belt:0x4a2a1c,boots:true,rousseur:19,oeil:1.08,iris:0x4a7a9a,bouche:{w:.060,dy:.022}}},
  pivoine12:{taille:[1.0,1.0],port:{urx:.02,sourcil:.2},spec:{style:'bandeaux',hair:0x2c1a16,skin:skins[3],top:0xd0508a,coupe:'fleurs',c2:0xfff0f4,c3:0xf6c244,robe:0x7a2f5a,basque:'plis',b3:0xfff0f4,sleeves:0xfff0f4,manche:'galon',m2:0xd0508a,m3:0xf6c244,bouffe:.02,lien:0xd0508a,trim:0xf6c244,apron:0xf6e6ee,a2:0xd0508a,bavette:false,col:'rabat',colC:0xffffff,belt:0x4a1c3a,fard:.6,iris:0x5a3a2a,bouche:{w:.052,dy:.016}}},
  ferreol12:{taille:[1.10,1.02],port:{urx:.05},spec:{style:'couronne',hair:0xe6e2da,beard:'fleuve',beardColor:0xf0ece4,skin:skins[2],top:0x23457c,coupe:'boutons',c2:0xf0b445,c3:0xf0b445,basque:'devant',b2:0x1c3560,b3:0xf0b445,manche:'revers',m2:0xf0b445,m3:0x1c3560,low:0xe9dfc8,bouffant:.2,trim:0xf0b445,col:'montant',belly:.05,belt:0x3a2218,boots:true,vieux:true,hat:'bonnet',hatColor:0xa8322a,iris:0x3a7a9a}}})
 const GENS=[{id:'toussaint12',name:'Toussaint',job:'Apprenti tonnelier',at12:[-1.75,-3.1],turn:PI+.9,lines:['Je m\u2019entraîne avec des bouteilles vides. Ma mère dit que je les vide exprès.','Pour rire, je suis le meilleur. Pour de bon, on verra.']},{id:'pivoine12',name:'Pivoine',job:'Tient le jardin des simples',at12:[-1.55,-5.2],turn:PI+.6,lines:['Une quille, c\u2019est une fleur qui n\u2019a pas encore compris.','Je joue le jeudi. Aujourd\u2019hui, c\u2019est jeudi. C\u2019est toujours jeudi.']},{id:'ferreol12',name:'Ferréol',job:'Vieux timonier',at12:[2.95,-.9],turn:PI*.5+.15,lines:['J\u2019ai joué aux quilles sur un pont, en pleine tempête. J\u2019ai perdu la boule.','L\u2019effet, c\u2019est dans le poignet. Et dans le mensonge.']}]
 Q9.peuple=()=>{for(const g of GENS){const n=naitre({...g,at:[X0+g.at12[0],Z0+g.at12[1]],do:'quille12',spec:{}});n.turn12=g.turn;if(typeof dits==='object')dits[g.id]={l:g.lines}}naitre({id:'ondine12',name:'Ondine',job:'tavernière',at:[X0-3.62,Z0+2.6],turn:-PI/2,do:'attend',spec:{skin:skins[3]},lines:['Je vous sers à travers le mur. C\u2019est plus sûr, avec les boules.','Le roi, au milieu, c\u2019est mon grand-père qui l\u2019a tourné.']})
  const M=new Mason(true),g=dice(91);Q9.assis.forEach(([x,z,h],i)=>F.badaud(M,X0+x,-.02,Z0+z,h,{light:i%2===0,sit:true,skin:pick(skins,(i*5+1)%6),hair:pick(hairs,(i*3+2)%7),top:[0xb5552f,0x3f6fa8,0x7a4a9a,0xc9a03a,0x2f8f6a,0xa03c33][i%6],low:[0x4a3a33,0x33405a,0x5a2a24][i%3],style:['court','carre','queue','boucle','long','tresses'][i%6],hat:[null,'beret',null,'paille',null,'bonnet'][i%6],hatColor:0x2f6b46,beard:i===3?'pleine':undefined,laugh:i%3!==1}));const m=M.build(town,{material:cityMaterial({uGait:Q9.gradin,uLook:{value:new T.Vector4(0,0,0,0)}}),receive:false,cast:false});m.userData.q=QP}
 quarter=QP;works.push(()=>{Q9.monter();Q9.peuple();Q9.etagere()})
 quarter='est';chantier(M=>{for(const [x,z,s,k] of [[14.22,75.10,1.15,0],[14.62,75.30,1.35,1],[14.30,75.57,1.0,0]])craft.pose(M,k?'quille du roi':'quille',x,0,z,.4,()=>quille(M,!!k),{s});craft.pose(M,'boule de quilles',13.92,.17,75.40,.7,()=>boule(M))})
 post(14.40,75.32,.38);post(13.92,75.40,.17)
}
//@@ champfoire.js
'use strict'
const champ12={lieu:[8.6,75.35,.89],taille:.76}
{
 const P9=champ12,F=foire12,E=F.etat,[X,Z,H]=P9.lieu,S9=P9.taille,OR=0xf0b445,CREME=0xf8efdb,ROUGE=0xc8342a,BOIS=0x6b4529
 const medaillon=(M,x,y,r,c,fn)=>M.at(x,y,-.075,0,()=>{M.lathe(0,0,0,[[r,0],[0,.004]],c,9,30,{rx:-PI/2});M.lathe(0,0,-.004,[[r*.98,0],[r*1.08,.012],[r*1.08,.030],[r*.99,.034]],OR,0,30,{rx:-PI/2});M.at(0,0,-.012,0,()=>fn(M),{s:r/.40})})
 const cible=M=>{for(const [q,c,i] of [[.30,CREME,0],[.235,ROUGE,1],[.17,CREME,2],[.105,OR,3]])M.lathe(0,0,-.004*i,[[q,0],[0,.003]],c,9,26,{rx:-PI/2});M.at(.02,.01,-.05,0,()=>{M.box(.16,.105,0,.40,.024,.02,0x6a3318,0,{rz:.58});for(const s of [-1,1])M.sheet([[.29+s*.018,.190-s*.027,-.004],[.375+s*.030,.245-s*.045,-.004],[.405+s*.030,.265-s*.045,-.004],[.345+s*.018,.227-s*.027,-.004]],0x2f6fd6,0)})}
 const cheval=M=>{
  const L=[[-.30,-.30],[-.285,-.10],[-.205,.075],[-.105,.195],[-.050,.240],[-.018,.345],[.030,.250],[.090,.200],[.170,.100],[.242,-.004],[.286,-.066],[.284,-.124],[.238,-.156],[.194,-.136],[.122,-.088],[.048,-.078],[.052,-.170],[.090,-.300]],n=L.length,rond=(K,z,c,m,k=3)=>{const P=[],n=K.length;for(let i=0;i<n;i++){const [a,b,d,e]=[K[(i+n-1)%n],K[i],K[(i+1)%n],K[(i+2)%n]];for(let q=0;q<k;q++){const u=q/k;P.push([0,1].map(w=>.5*(2*b[w]+(d[w]-a[w])*u+(2*a[w]-5*b[w]+4*d[w]-e[w])*u*u+(3*b[w]-a[w]-3*d[w]+e[w])*u*u*u)))}}for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];M.sheet([[m[0],m[1],z],[a[0],a[1],z],[b[0],b[1],z]],c,0)}},ovale=(x,y,a,b,r,z,c)=>rond(Array.from({length:9},(_,i)=>{const h=i/9*tau,p=a*cos(h),q=b*sin(h);return [x+p*cos(r)-q*sin(r),y+p*sin(r)+q*cos(r)]}),z,c,[x,y],2)
  rond(L.map(([x,y])=>[x*1.045-.002,y*1.045]),-.003,0x2a160d,[-.01,.02]);rond(L,-.006,0x8f5330,[-.01,.02]);ovale(.045,.045,.105,.075,-.75,-.0085,0xab6c40);ovale(-.125,-.075,.080,.150,-.45,-.0085,0x9c5d36);ovale(.236,-.082,.062,.052,-.75,-.0085,0x6a3c24);rond([[.060,.205],[.092,.190],[.160,.098],[.214,.022],[.196,.018],[.130,.092],[.072,.170]],-.0095,0xf6ead0,[.13,.105],2);ovale(.262,-.080,.012,.009,.6,-.0115,0x24120b)
  M.strand([[.284,-.118,-.0115],[.236,-.112,-.0125],[.205,-.122,-.0115]],()=>.0050,0x2a160d,0,4,{flat:.4});rond([[-.040,.246],[-.018,.322],[.012,.252]],-.0095,0x5a3320,[-.015,.27],2);ovale(.098,.112,.029,.024,-.5,-.0105,0x1a0f0a);ovale(.105,.120,.008,.008,0,-.0125,0xfff8e8)
  for(let i=0;i<9;i++){const u=i/8,x=mix(-.030,-.292,u),y=mix(.262,-.170,u)+.095*sin(u*PI),l=.105+.035*sin(i*2.1);M.strand([[x+.022,y-.006,-.013],[x-.035,y+.018,-.018],[x-.080,y-.035,-.019],[x-.075-.03*(i%2),y-.040-l,-.016]],q=>.030*(1-q)**.7+.003,i%2?0x3a1f14:0x5c3420,0,6,{flat:.35})}M.strand([[-.005,.268,-.013],[.040,.245,-.018],[.062,.190,-.017],[.050,.140,-.014]],q=>.020*(1-q)**.7+.002,0x3a1f14,0,6,{flat:.35})
  for(const P of [[[.222,.016,-.012],[.196,-.052,-.0145],[.172,-.116,-.012]],[[.205,-.030,-.0145],[.130,.030,-.0145],[.040,.095,-.0145],[-.055,.192,-.012]],[[.040,.095,-.0145],[.030,.010,-.0145],[.048,-.070,-.012]],[[.040,.095,-.0145],[.066,.150,-.0145],[.098,.186,-.012]]])M.strand(P,()=>.0095,ROUGE,0,5,{flat:.5});for(const [x,y] of [[.198,-.040],[.040,.095]])M.lathe(x,y,-.020,[[.019,0],[.012,.006],[0,.008]],OR,0,12,{rx:-PI/2})}
 const quilles=M=>{for(const [x,s] of [[-.17,.92],[.0,1.12],[.17,.92]])M.at(x,-.26,-.03,0,()=>{M.lathe(0,0,0,[[.040,0],[.062,.07],[.066,.13],[.048,.22],[.034,.28],[.047,.345],[.040,.395],[0,.42]],CREME,0,14,{sz:.3});for(const y of [.245,.275])M.lathe(0,y,0,[[.038,-.008],[.044,0],[.038,.008]],ROUGE,0,14,{sz:.32})},{s});M.lathe(.12,-.20,-.06,[[.095,0],[.07,.03],[0,.045]],0x7a4522,0,18,{rx:-PI/2})}
 P9.batir=M=>M.at(X,0,Z,H,()=>{
  for(const s of [-1,1]){M.box(s*1.72,.16,0,.42,.34,.42,limestone,2);M.box(s*1.72,1.75,0,.19,3.3,.19,BOIS,3,{fade:.72});M.lathe(s*1.72,3.50,0,[[.05,-.10],[.13,-.02],[.13,.03],[.06,.10],[0,.26]],OR,0,12);M.box(s*1.38,2.98,.0,.11,.86,.11,BOIS,3,{rz:s*.80})}
  M.box(0,1.86,0,3.25,1.78,.10,0x7d5230,11);
  for(const dos of [0,PI])M.at(0,0,0,dos,()=>{M.box(0,2.02,-.055,3.02,1.34,.02,0x86bfe0,9,{skip:'b'});M.sheet([[1.51,1.36,-.068],[-1.51,1.36,-.068],[-1.51,1.66,-.068],[-.7,1.76,-.068],[.1,1.67,-.068],[.9,1.77,-.068],[1.51,1.68,-.068]],0x7fae4a,9,{single:true})
   for(const y of [1.32,2.72])M.box(0,y,-.06,3.2,.09,.07,OR,3);for(const s of [-1,1])M.box(s*1.56,2.02,-.06,.09,1.46,.07,OR,3)
   medaillon(M,1.0,2.03,.43,0x2f7d52,cible);medaillon(M,0,2.07,.47,0x2b5cad,cheval);medaillon(M,-1.0,2.03,.43,0x9a3a2a,quilles)})
  for(const s of [-1,1])M.at(0,3.02,0,s>0?0:PI,()=>craft.pan9(M,3.9,.62,.42,0xa8452d));M.box(0,3.45,0,3.94,.10,.13,0x8a3a26,4);M.box(0,2.98,0,3.7,.13,.17,BOIS,3)
  for(let i=0;i<11;i++){const u=(i-5)/5.4,y=2.94-.0*(1-u*u);M.sheet([[u*1.62-.11,y,-.10,0],[u*1.62+.11,y,-.10,0],[u*1.62,y-.23,-.11,.03]],[ROUGE,CREME,0x2f7d52,OR][i%4],9)}
  F.botte(M,1.08,0,-.62,.18,1.0,{sol:true});M.at(1.05,.534,-.62,.4,()=>{M.lathe(0,0,0,[[.10,0],[.105,.012],[.05,.03],[.024,.055],[.028,.10],[.06,.14],[.105,.20],[.118,.27],[.11,.27],[.05,.16],[0,.15]],OR,0,18);for(const s of [-1,1])M.strand([[s*.11,.25,0],[s*.165,.245,0],[s*.17,.195,0],[s*.095,.175,0]],()=>.010,OR,0,5)});craft.barrel(M,-1.15,-.60,.86,0);M.at(-1.15,.74,-.60,0,()=>{for(let i=0;i<7;i++)M.ball(.15*sin(i*.9),.02+.03*(i%2),.15*cos(i*.9),.075,.07,.075,i%3?0xd23a2c:0xe8b23a,0,8)})
 },{s:S9})
 quarter='coeur';chantier(M=>P9.batir(M));works.push(()=>{for(const s of [-1,1]){const c=cos(H),q=sin(H);post(X+s*1.72*S9*c,Z-s*1.72*S9*q,.24,true)}meuble(X-.6*S9*sin(H),Z-.6*S9*cos(H),3.2*S9,.62*S9,H);meuble(X,Z,3.3*S9,.24,H,true)})
 works.push(()=>{
  if(!layered||R.software||!F.dom)return;const c=document.createElement('canvas');c.width=768;c.height=150;const g=c.getContext?.('2d');if(!g)return;g.fillStyle='#7d5230';g.fillRect(0,0,768,150);g.fillStyle='#5f3c20';for(let i=0;i<9;i++)g.fillRect(0,i*17+Math.random()*5,768,1.5);g.font='400 118px Rocker,Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=9;g.strokeStyle='#2a160b';g.strokeText('La Foire',384,78);const d=g.createLinearGradient(0,20,0,130);d.addColorStop(0,'#fff0b8');d.addColorStop(1,'#f0ae35');g.fillStyle=d;g.fillText('La Foire',384,78)
  const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.anisotropy=4;const o=new T.Mesh(new T.PlaneGeometry(1.62*S9,.316*S9),new T.MeshLambertMaterial({map:m}));o.position.set(X-.075*S9*sin(H),1.115*S9,Z-.075*S9*cos(H));o.rotation.y=H+PI;o.receiveShadow=true;town.add(o);const v=o.clone();v.position.set(X+.075*S9*sin(H),1.115*S9,Z+.075*S9*cos(H));v.rotation.y=H;town.add(v)
 })
 const jeux=[['arc','tiralarc','Le concours d\u2019arc','Aux Lices : quatre distances, ce qui bouge, puis la finale.'],['course','course12','La cavalcade','À la porte : contre trois cavaliers, la montre ou les haies.'],['quilles','quilles12','Les quilles du Rival','À la taverne : cinq tours, neuf quilles, un roi.']]
 if(typeof panes==='object'){wares.foire12={label:'La foire',items:{}};panes.foire12=(body,cta)=>{cta.hidden=true;$('#sheetNote').textContent='Chaque première place du jour rapporte sa prime. Rien ne presse : la foire ne ferme pas.'
  const L=jeux.map(([k,d,nom,dit])=>{const J=F.jeux[k],n=E.niv[k]||0,m=F.meilleur(k,n),o=doors.find(q=>q.id===d),eu=Object.values(F.lots).filter(q=>q.jeu===k||k==='course'&&q.jeu==='haies'),mien=Object.entries(F.lots).filter(([l,q])=>eu.includes(q)&&E.lots.includes(l)).length,b=button('',()=>o&&guideTo({name:o.name,x:o.x,z:o.z}),'task');b.append(make('strong','',nom),make('span','',dit),make('small','',(m===null?'Pas encore essayé':'Ton record : '+J.ecrit(m))+' · '+mien+' prix sur '+eu.length+' · M\u2019y conduire'));return b})
  const portes12=Object.entries(F.lots).filter(([k,q])=>q.ou&&E.lots.includes(k)),V9=F.el('div','gains12');for(const [k,q] of portes12){const c=document.createElement('canvas'),on=E.porte[q.ou]===k,b=button('',()=>{E.porte[q.ou]=on?null:k;F.garder();F.habille();foley(520,320,.10,.1);renderSheet()},'gain12 eu'+(on?' mis':''));b.setAttribute('aria-pressed',String(on));b.append(c,F.el('strong','',q.nom),F.el('small','',on?'Porté en ville':'Au vestiaire'));V9.append(b);if(q.forme)F.portrait(c,q.forme,{large:96,haut:96,...q.vue})}
  body.replaceChildren(...L,...(portes12.length?[F.el('h3','','Ce que tu portes en ville'),V9]:[]));body.classList.add('fiche12f')}}
 {const ax=-sin(H),az=-cos(H);doors.push({id:'foire12',name:'La Foire',x:X+ax*1.55,z:Z+az*1.55,facing:H+PI,open:()=>openSheet({id:'foire12',name:'La Foire',who:'Cornebut',tabs:['foire12'],say:'L\u2019arc aux Lices, les chevaux à la porte, les quilles à la taverne. Choisis ton plaisir.',facing:H})})}
 const relief9=(g,{y0,y1,ny=8,na=40,os=null,defaut=.49}={})=>{const P=g?.attributes?.position,I=g?.index,B=g?.attributes?.skinIndex,T9=new Float32Array((ny+1)*na);if(!P||!I)return ()=>defaut
  const met=(x,y,z)=>{const r=hypot(x,z),j=Math.round((y-y0)/(y1-y0)*ny);if(r>.80||j<0||j>ny)return;const k=((Math.round(atan2(x,-z)/tau*na)%na)+na)%na;T9[j*na+k]=max(T9[j*na+k],r)}
  for(let i=0;i<I.count;i+=3){const [a9,b,c]=[I.getX(i),I.getX(i+1),I.getX(i+2)];if(os&&!os.includes(Math.round(B?.getX(a9)??0)))continue;const ya=P.getY(a9),yb=P.getY(b),yc=P.getY(c);if(max(ya,yb,yc)<y0-.05||min(ya,yb,yc)>y1+.05)continue;for(let u=0;u<=4;u++)for(let v=0;v<=4-u;v++){const p=u/4,q=v/4,w=1-p-q;met(P.getX(a9)*p+P.getX(b)*q+P.getX(c)*w,ya*p+yb*q+yc*w,P.getZ(a9)*p+P.getZ(b)*q+P.getZ(c)*w)}}
  let bon=null;for(let j=0;j<=ny;j++){const L=T9.subarray(j*na,j*na+na),S=[...L].filter(v=>v>0).sort((p,q)=>p-q),m=S.length>na*.4?S[S.length>>1]:0;if(!m){if(bon)L.set(bon);continue}for(let k=0;k<na;k++)if(!(L[k]>m*.80&&L[k]<m*1.22))L[k]=m;const C=[...L];for(let k=0;k<na;k++)L[k]=max(C[k],(C[(k+1)%na]+C[k]+C[(k+na-1)%na])/3);if(!bon)for(let i=0;i<j;i++)T9.set(L,i*na);bon=[...L]}if(!bon)return ()=>defaut
  return (a9,y)=>{const u=((a9/tau+2)%1)*na,k=floor(u),v=clamp((y-y0)/(y1-y0))*ny,j=min(ny-1,floor(v)),at=(j,k)=>T9[j*na+k%na];return mix(mix(at(j,k),at(j,k+1),u-k),mix(at(j+1,k),at(j+1,k+1),u-k),v-j)}}
 const nappe9=(M,P,U,V9,c,K=()=>1,dehors=null)=>{const e=.004,nu=U.length,nv=V9.length,pts=[],nor=[];for(const u of U)for(const v of V9){const p=P(u,v),a9=P(min(1,u+e),v),b=P(max(0,u-e),v),q=P(u,v+e),r=P(u,v-e),x=[a9[0]-b[0],a9[1]-b[1],a9[2]-b[2]],y=[q[0]-r[0],q[1]-r[1],q[2]-r[2]];let n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];const l=hypot(...n)||1,o=dehors?dehors(p):[p[0],0,p[2]],s=n[0]*o[0]+n[1]*o[1]+n[2]*o[2]<0?-1:1;nor.push(n.map(w=>w*s/l));pts.push([p,s])}
  M.color(c);for(const f of [1,-1]){const n0=M.n;pts.forEach(([p],i)=>{const n=nor[i];M.vert(p[0]+(f<0?-n[0]*.0022:0),p[1]+(f<0?-n[1]*.0022:0),p[2]+(f<0?-n[2]*.0022:0),n[0]*f,n[1]*f,n[2]*f,0,0,0,0,0,K(U[floor(i/nv)],V9[i%nv])*(f<0?.72:1))});const s=pts[floor(nu/2)*nv+floor(nv/2)][1]*f;for(let i=0;i<nu-1;i++)for(let j=0;j<nv-1;j++){const a9=n0+i*nv+j,b=a9+nv;s>0?(M.tri(a9,b,a9+1),M.tri(a9+1,b,b+1)):(M.tri(a9,a9+1,b),M.tri(a9+1,b+1,b))}}}
 const laurier=(M,R9=()=>.485)=>{
  const VERT=[0x5fa646,0x4f8f3a,0x74b552,0x458237],pt=(a9,y,o)=>{const r=R9(a9,y)+o;return [r*sin(a9),y,-r*cos(a9)]}
  const feuille=(a0,y0,s,th,L,w,c,leve)=>{const r0=R9(a0,y0),ct=cos(th),st=sin(th),large=u=>w*sin(PI*clamp(u*.95+.05))**.80*(1-.34*u*u),P=(u,v)=>{const l=L*(u+.02*v*v),q=large(u)*v;return pt(a0+s*(l*ct-q*st)/r0,y0+l*st+q*ct,.007+.016*sin(PI*u*.92)+leve*u*u*u+.011*abs(v)**1.5)};nappe9(M,P,[0,.14,.34,.58,.82,1],[-1,-.5,0,.5,1],c,(u,v)=>abs(v)<.2?1.26:(1.04-.20*abs(v))*(floor(u*9+abs(v)*3)%2?.94:1.05));M.strand([.02,.3,.6,.92].map(u=>{const p=P(u,0),k=1+.0030/hypot(p[0],p[2]);return [p[0]*k,p[1],p[2]*k]}),u=>.0030*(1-.6*u),0xb4dc7c,0,3)}
  for(const s of [-1,1]){const A9=u=>s*mix(2.86,.27,u),Y9=u=>.045*sin(u*PI)+.050*u,n=13
   M.strand(Array.from({length:22},(_,i)=>{const u=i/21;return pt(A9(u),Y9(u),.009)}),u=>.0085*(1-.5*u),0x6b6a2e,3,5)
   for(let i=0;i<n;i++){const u=i/(n-1),g=dice(i*7+(s>0?3:11));for(const f of [-1,1])feuille(A9(u)+s*f*.030,Y9(u)+f*.006,-s,f*mix(.66,.52,u)+g(-.06,.06),mix(.152,.122,u)*g(.94,1.07),.031,VERT[(i*2+(f>0?1:0)+(s>0?1:0))%4],.010+.008*g());if(i%3===1)for(const [d,y,o] of [[.012,.014,.026],[-.030,-.010,.028]]){const b=pt(A9(u)-s*d,Y9(u)+y,o);M.ball(...b,.0165,.0165,.0165,OR,0,10,8)}}
   feuille(A9(1),Y9(1),-s,.10,.118,.028,VERT[2],.010)}
  const RUBAN=0xc8342a,ourle=(P,U)=>{for(const [v0,v1,c] of [[-1,-.74,OR],[-.74,.74,RUBAN],[.74,1,OR]])nappe9(M,(u,v)=>P(u,mix(v0,v1,clamp((v+1)/2,-.01,1.01))),U,[-1,0,1],c)},U9=[0,.12,.28,.45,.62,.80,.92,1]
  for(const s of [-1,1]){ourle((u,v)=>{const q=sin(PI*u);return pt(PI+s*(.02+.30*q*(1-.25*u)),.004+.050*sin(tau*u)*.9+v*.026*(.45+.55*q),.018+.040*q+(u>.5?.016:0))},U9);ourle((u,v)=>pt(PI+s*(.03+.17*u+.02*sin(u*6))+v*.050*(.55+.45*u)/R9(PI,0),-.010-.27*u-(u>.9?.030*(1-abs(v)):0),.016+.014*sin(u*5+s)+.012*u),U9)}
  {const p=pt(PI,.002,.034);M.ball(...p,.036,.031,.022,RUBAN,9,12,8);M.ball(p[0],p[1],p[2]+.004,.014,.031,.022,OR,0,10,8)}}
 P9.laurier=laurier;if(F.lots.laurier)Object.assign(F.lots.laurier,{forme:laurier,vue:{rx:-.5,ry:.2}})
 let mis={},casque=null;const oter=k=>{const g=mis[k];if(!g)return;g.removeFromParent();g.traverse(o=>o.geometry?.dispose());delete mis[k]}
 const poser=(k,parent,fn,x,y,z,r,s=1)=>{const g=group(parent,x,y,z),M=new Mason();g.rotation.set(...r);g.scale.setScalar(s);fn(M);const m=M.build(g,{receive:false,material:archerie12.matiere()});m.frustumCulled=false;g.userData.foire12=k;g.visible=roam.active;mis[k]=g;return g}
 F.habille=()=>{
  if(typeof a!=='object'||!a?.body)return;for(const k of Object.keys(mis))oter(k);const p=E.porte
  casque=a.worn?.heaume?.m?.geometry;if(p.tete==='laurier'&&a.head){const R9=relief9(casque,{y0:-.12,y1:.36});poser('tete',a.head,M=>laurier(M,(b,y)=>R9(b,y+.185)),0,.185,0,[0,0,0])}
  F.selle()
 }
 F.selle=()=>{oter('selle');const k=E.porte.selle,r=a.ride,L=k&&F.lots[k];if(!L?.forme||!r)return;const os=r.horse?.b?.tronc||r.g;poser('selle',os,M=>{for(const s of [-1,1])M.at(s*.345,0,0,s*PI/2,()=>L.forme(M),{s:.62})},0,r.horse?.10:1.12,-.36,[0,0,0])}
 {const m0=mountUp;mountUp=function(p,k,q){const r=m0(p,k,q);if(r&&p===a)later(()=>F.selle(),0);return r};const d0=dismount;dismount=function(p,q){if(p===a)oter('selle');return d0(p,q)}}
 listeners.push(name=>{if(name==='town'||name==='round')for(const k in mis)mis[k].visible=roam.active;if(name==='draw'&&roam.active){if(mis.tete&&casque!==a.worn?.heaume?.m?.geometry)F.habille();for(const k in mis)mis[k].visible=true}})
 if(typeof depart==='object'&&depart.quand)depart.quand(()=>F.habille());else F.habille()
}
//@@
