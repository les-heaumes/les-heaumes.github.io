// Les Heaumes : 29 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l’ordre.
//@@ nettete.js
'use strict'
const nettete={on:false,L:0,H:0,l:0,h:0,force:2.6,plafond:1.25,livrees:0,refus:'',brut:false}
nettete.veut=()=>{try{const q=new URLSearchParams(location.search).get('net');if(q==='0'||q==='1')return q==='1'}catch{}return !/Android/.test(globalThis.navigator?.userAgent||'')}
nettete.sommet=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`
nettete.image=`#version 300 es
precision highp float;precision highp int;
uniform mediump sampler2D uImage;uniform vec4 uPas;uniform ivec2 uBord;uniform float uForce;out mediump vec4 sortie;
#define P(x,y) texelFetch(uImage,clamp(o+ivec2(x,y),ivec2(0),uBord),0).rgb
float lum(mediump vec3 c){return c.g+.5*(c.r+c.b);}
// Une croix de cinq points : d'où vient la pente, et combien elle est franche.
//    a
//  b c e
//    f
void croix(inout vec2 d,inout float n,float p,float a,float b,float c,float e,float f){
 float x=e-b,y=f-a,lx=max(abs(e-c),abs(c-b)),ly=max(abs(f-c),abs(c-a));d+=vec2(x,y)*p;
 lx=min(1.,abs(x)/max(lx,1e-5));ly=min(1.,abs(y)/max(ly,1e-5));n+=(lx*lx+ly*ly)*p;}
void touche(inout mediump vec3 s,inout float w,vec2 q,vec2 d,vec2 e,float l,float k,mediump vec3 c){
 vec2 v=vec2(dot(q,d),dot(q,vec2(-d.y,d.x)))*e;float r=min(dot(v,v),k),a=.4*r-1.,b=l*r-1.;a=1.5625*a*a-.5625;a*=b*b;s+=c*a;w+=a;}
void main(){
 vec2 z=gl_FragCoord.xy*uPas.xy-.5,u=fract(z);ivec2 o=ivec2(floor(z));
 mediump vec3 f=P(0,0),g=P(1,0),j=P(0,1),k=P(1,1),bas=min(min(f,g),min(j,k)),haut=max(max(f,g),max(j,k)),ecart=haut-bas,fondu=mix(mix(f,g,u.x),mix(j,k,u.x),u.y);
 if(uForce<0.||max(ecart.r,max(ecart.g,ecart.b))<.0125){sortie=vec4(fondu,1.);return;} // un aplat : le fondu suffit, au point près
 mediump vec3 b=P(0,-1),c=P(1,-1),e=P(-1,0),h=P(2,0),i=P(-1,1),l=P(2,1),n=P(0,2),m=P(1,2);
 float B=lum(b),C=lum(c),E=lum(e),F=lum(f),G=lum(g),H=lum(h),I=lum(i),J=lum(j),K=lum(k),L=lum(l),N=lum(n),M=lum(m),s=0.;vec2 d=vec2(0.);
 croix(d,s,(1.-u.x)*(1.-u.y),B,E,F,G,J);croix(d,s,u.x*(1.-u.y),C,F,G,H,K);croix(d,s,(1.-u.x)*u.y,F,I,J,K,N);croix(d,s,u.x*u.y,G,J,K,L,M);
 float r=dot(d,d);d=r<3e-5?vec2(1.,0.):d*inversesqrt(r);s*=.5;s*=s;
 vec2 A=abs(d),t=vec2(1.+(1./max(A.x,A.y)-1.)*s,1.-.5*s);float lobe=.5-.29*s,fin=1./lobe,w=0.;mediump vec3 q=vec3(0.);
 touche(q,w,vec2(0.,-1.)-u,d,t,lobe,fin,b);touche(q,w,vec2(1.,-1.)-u,d,t,lobe,fin,c);touche(q,w,vec2(-1.,1.)-u,d,t,lobe,fin,i);touche(q,w,vec2(0.,1.)-u,d,t,lobe,fin,j);
 touche(q,w,-u,d,t,lobe,fin,f);touche(q,w,vec2(-1.,0.)-u,d,t,lobe,fin,e);touche(q,w,vec2(1.,1.)-u,d,t,lobe,fin,k);touche(q,w,vec2(2.,1.)-u,d,t,lobe,fin,l);
 touche(q,w,vec2(2.,0.)-u,d,t,lobe,fin,h);touche(q,w,vec2(1.,0.)-u,d,t,lobe,fin,g);touche(q,w,vec2(1.,2.)-u,d,t,lobe,fin,m);touche(q,w,vec2(0.,2.)-u,d,t,lobe,fin,n);
 q=clamp(q/w,bas,haut);q=clamp(q+(q-fondu)*uForce,bas-ecart*.22,haut+ecart*.22);sortie=vec4(q,1.);
}`
nettete.simple=`#version 300 es
precision highp float;uniform mediump sampler2D uImage;out mediump vec4 sortie;void main(){sortie=vec4(texelFetch(uImage,ivec2(gl_FragCoord.xy),0).rgb,1.);}`
nettete.tiroir=`layout(std140) uniform Net29{highp vec4 net29v;};
highp vec4 net29(highp sampler2D s,highp vec2 u){return texture(s,u,net29v.x);}
highp vec4 net29(highp sampler2D s,highp vec2 u,highp float b){return texture(s,u,b+net29v.x);}
highp vec4 net29(highp sampler2DArray s,highp vec3 u){return texture(s,u,net29v.x);}
highp vec4 net29(highp samplerCube s,highp vec3 u){return texture(s,u);}
highp float net29(highp sampler2DShadow s,highp vec3 u){return texture(s,u);}
highp vec4 net29g(highp sampler2D s,highp vec2 u,highp vec2 x,highp vec2 y){return textureGrad(s,u,x*net29v.y,y*net29v.y);}
highp vec4 net29g(highp sampler2DArray s,highp vec3 u,highp vec2 x,highp vec2 y){return textureGrad(s,u,x*net29v.y,y*net29v.y);}
`
nettete.grain=.6
nettete.matiere=s=>{const m='#define textureCubeGradEXT textureGrad\n',i=s.indexOf(m);if(i<0||!/\btexture(2D|Grad)?\(/.test(s))return s;const j=i+m.length;return s.slice(0,j)+nettete.tiroir+s.slice(j).replace(/\btexture(2D)?\(/g,'net29(').replace(/\btextureGrad\(/g,'net29g(')}
nettete.poser=(c,g)=>{
 const N=nettete,Q=typeof WebGL2RenderingContext==='undefined'?null:WebGL2RenderingContext.prototype,D=k=>{for(let o=c;o;o=Object.getPrototypeOf(o)){const d=Object.getOwnPropertyDescriptor(o,k);if(d?.set)return d}return null},dl=D('width'),dh=D('height')
 if(!Q||!(g instanceof WebGL2RenderingContext)||!dl||!dh){N.refus='carte';return false}
 const lier=Q.bindFramebuffer,tas=Q.bindVertexArray,traits=Q.drawBuffers,prise=31;let grand=null,lisse=null,couleur=null,fond=null,image=null,coin=null,deux=null,un=null,casier=null,la=0,ha=0
 const programme=src=>{const p=g.createProgram();for(const [k,s] of [[g.VERTEX_SHADER,N.sommet],[g.FRAGMENT_SHADER,src]]){const q=g.createShader(k);g.shaderSource(q,s);g.compileShader(q);g.attachShader(p,q);g.deleteShader(q)}g.bindAttribLocation(p,0,'p');g.linkProgram(p);return p}
 const batir=()=>{
  grand=g.createFramebuffer();lisse=g.createFramebuffer();couleur=g.createRenderbuffer();fond=g.createRenderbuffer();image=g.createTexture();la=ha=0;r9=-1
  deux={p:programme(N.image)};un={p:programme(N.simple)};coin=g.createVertexArray()
  const b=g.createBuffer();tas.call(g,coin);g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);tas.call(g,null);g.bindBuffer(g.ARRAY_BUFFER,null)
  casier=g.createBuffer();g.bindBufferBase(g.UNIFORM_BUFFER,0,casier);g.bufferData(g.UNIFORM_BUFFER,new Float32Array([0,1,0,0]),g.DYNAMIC_DRAW)
  if(!N.l){N.l=dl.get.call(c);N.h=dh.get.call(c)}reserver()
  lier.call(g,g.FRAMEBUFFER,lisse);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,image,0);const bon=g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE
  lier.call(g,g.FRAMEBUFFER,grand);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.RENDERBUFFER,couleur);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,fond)
  return bon&&g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE}
 const reserver=()=>{const l=max29(1,N.l),h=max29(1,N.h);if(l===la&&h===ha||!grand)return;la=l;ha=h;const n=Math.min(4,g.getParameter(g.MAX_SAMPLES)||0),avant=g.getParameter(g.ACTIVE_TEXTURE)
  for(const [q,f] of [[couleur,g.RGBA8],[fond,g.DEPTH_COMPONENT24]]){g.bindRenderbuffer(g.RENDERBUFFER,q);g.renderbufferStorageMultisample(g.RENDERBUFFER,n,f,l,h)}g.bindRenderbuffer(g.RENDERBUFFER,null)
  g.activeTexture(g.TEXTURE0+prise);g.bindTexture(g.TEXTURE_2D,image);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,l,h,0,g.RGBA,g.UNSIGNED_BYTE,null)
  for(const [k,v] of [['MIN_FILTER',g.NEAREST],['MAG_FILTER',g.NEAREST],['WRAP_S',g.CLAMP_TO_EDGE],['WRAP_T',g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,g['TEXTURE_'+k],v)
  g.activeTexture(avant);piquer()}
 const quatre=new Float32Array(4);let r9=-1;const piquer=()=>{const r=N.L?Math.min(1,N.l/N.L):1;if(!casier||r===r9)return;r9=r;quatre[0]=Math.log2(r)*N.grain;quatre[1]=Math.pow(r,N.grain);g.bindBuffer(g.UNIFORM_BUFFER,casier);g.bufferSubData(g.UNIFORM_BUFFER,0,quatre)}
 N.piquer=()=>{r9=-1;piquer()}
 const max29=Math.max
 let pret=false;try{for(let i=0;i<9&&g.getError();i++);pret=batir()&&!g.getError()}catch(e){N.refus=String(e)}
 if(!pret){N.refus||='cadre';lier.call(g,g.FRAMEBUFFER,null);return false}
 const source=Q.shaderSource;g.shaderSource=(q,s)=>source.call(g,q,N.matiere(s));g.bindFramebuffer=(t,f)=>lier.call(g,t,f||grand);g.drawBuffers=L=>traits.call(g,L.length===1&&L[0]===g.BACK?[g.COLOR_ATTACHMENT0]:L)
 Object.defineProperty(c,'width',{configurable:true,get:()=>N.l,set:v=>{N.l=Math.max(1,v|0)}});Object.defineProperty(c,'height',{configurable:true,get:()=>N.h,set:v=>{N.h=Math.max(1,v|0);reserver()}})
 c.addEventListener?.('webglcontextrestored',()=>{try{N.on=batir()}catch{N.on=false}})
 N.toile=(L,H)=>{L=Math.max(1,Math.floor(L));H=Math.max(1,Math.floor(H));if(N.L===L&&N.H===H)return;N.L=L;N.H=H;dl.set.call(c,L);dh.set.call(c,H);piquer()}
 const resoudre=(x,y,l,h)=>{lier.call(g,g.READ_FRAMEBUFFER,grand);lier.call(g,g.DRAW_FRAMEBUFFER,lisse);g.blitFramebuffer(x,y,x+l,y+h,x,y,x+l,y+h,g.COLOR_BUFFER_BIT,g.NEAREST)}
 const vue=new T.Vector4(),avant=new T.Vector4(),plein=[g.DEPTH_ATTACHMENT],page=[g.DEPTH]
 const fiche=q=>{if(q.u)return q;const u=k=>g.getUniformLocation(q.p,k);q.u={pas:u('uPas'),bord:u('uBord'),force:u('uForce')};g.uniform1i(u('uImage'),prise);return q}
 N.livrer=R=>{
  if(!N.on||!N.L||g.isContextLost())return;const S=R.state,meme=N.l===N.L&&N.h===N.H,q=meme?un:deux,f0=g.getParameter(g.DRAW_FRAMEBUFFER_BINDING)
  S.setScissorTest(false);S.setBlending(0);S.disable(g.CULL_FACE);S.buffers.color.setMask(true)
  lier.call(g,g.READ_FRAMEBUFFER,grand);g.invalidateFramebuffer(g.READ_FRAMEBUFFER,plein);resoudre(0,0,N.l,N.h)
  lier.call(g,g.FRAMEBUFFER,null);const p0=g.getParameter(g.CURRENT_PROGRAM),v0=g.getParameter(g.VERTEX_ARRAY_BINDING)
  S.viewport(vue.set(0,0,N.L,N.H));g.useProgram(q.p);fiche(q)
  if(!meme){const r=N.l/N.L,k=N.brut?-1:Math.min(N.plafond,Math.max(0,(1-r)*N.force));if(q.l!==N.l||q.h!==N.h||q.L!==N.L||q.H!==N.H||q.k!==k){Object.assign(q,{l:N.l,h:N.h,L:N.L,H:N.H,k});g.uniform4f(q.u.pas,r,N.h/N.H,0,0);g.uniform2i(q.u.bord,N.l-1,N.h-1);g.uniform1f(q.u.force,k)}}
  tas.call(g,coin);g.drawArrays(g.TRIANGLES,0,3);tas.call(g,v0);g.useProgram(p0);g.invalidateFramebuffer(g.FRAMEBUFFER,page);lier.call(g,g.FRAMEBUFFER,f0);S.viewport(R.getCurrentViewport(avant));N.livrees++}
 let papier=null,encre=null;N.copier=(x,y,l,h,faire)=>{const f0=g.getParameter(g.DRAW_FRAMEBUFFER_BINDING);N.R?.state.setScissorTest(false);resoudre(x,y,l,h);lier.call(g,g.READ_FRAMEBUFFER,lisse);lier.call(g,g.DRAW_FRAMEBUFFER,f0);try{return faire()}finally{lier.call(g,g.FRAMEBUFFER,f0)}}
 N.lire=(x,y,l,h,B)=>{N.copier(x,y,l,h,()=>g.readPixels(x,y,l,h,g.RGBA,g.UNSIGNED_BYTE,B));return B}
 N.tirage=(l,h=l)=>{l=Math.min(N.l,Math.round(l));h=Math.min(N.h,Math.round(h));papier??=document.createElement('canvas');if(papier.width!==l||papier.height!==h){papier.width=l;papier.height=h;encre=null}
  const x=encre??=papier.getContext('2d',{willReadFrequently:true}),B=N.lire(0,0,l,h,new Uint8Array(l*h*4)),I=x.createImageData(l,h),d=I.data,n=l*4;for(let y=0;y<h;y++)d.set(B.subarray((h-1-y)*n,(h-y)*n),y*n);for(let i=3;i<d.length;i+=4)d[i]=255;x.putImageData(I,0,0);return [papier,0,0]}
 return N.on=true}
nettete.livrer=nettete.toile=()=>{};nettete.tirage=(l,h=l)=>[R.domElement,0,R.domElement.height-Math.round(h)];nettete.lire=(x,y,l,h,B)=>{R.getContext().readPixels(x,y,l,h,6408,5121,B);return B};nettete.copier=(x,y,l,h,faire)=>faire()
//@@ render.js
'use strict'
const $=s=>document.querySelector(s),T=THREE,C=$('canvas')
const {PI,sin,cos,min,max,hypot,atan2,abs,sqrt}=Math,tau=2*PI
const clamp=(v,l=0,h=1)=>max(l,min(h,v)),mix=(a,b,t)=>a+(b-a)*t,ease=x=>{x=clamp(x);return x*x*(3-2*x)}
const angleDiff=(a,b)=>atan2(sin(a-b),cos(a-b)),V=(x,y,z)=>new T.Vector3(x,y,z),up=V(0,1,0)
const world=new T.Scene(),camera=new T.PerspectiveCamera(49,1,.075,100),land=new T.Group()
world.add(land)
const R=renderer(C)
if(!R.software&&R.info?.render&&T.Skeleton&&R.initTexture){
 let image14=0,dedans=false;const rendre=R.render,poser=T.Skeleton.prototype.update
 R.render=function(s,c){image14++;R.info.render.frame++;const avant=dedans;dedans=true;try{return rendre.call(R,s,c)}finally{dedans=avant}}
 T.Skeleton.prototype.update=function(){if(dedans&&this.image14===image14)return;this.image14=image14;poser.call(this);if(dedans&&this.boneTexture)R.initTexture(this.boneTexture)}
}
if(!R.software){
 T.ShaderChunk.tonemapping_pars_fragment=T.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',`bool code14=false; // la couleur sort déjà prête pour l'écran : la conversion qui suit la laisse passer
 // Sous un toit, l'exposition passe au-dessus de 4 (lumiere.js). Une flamme n'a presque qu'une couleur : le rouge butait, puis le vert, jamais le bleu, et l'acier virait au jaune citron.
 // Ici, plus une lumière est forte, plus elle déborde sur les trois couleurs : orange, or pâle, blanc chaud. Les clairs ont plus de place pour garder leur grain, et le plus sombre reste un brun de prune, jamais du noir.
 vec3 abrite13(vec3 c){
  c=max(c,0.);float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,1.08),0.)*mix(vec3(.96,.99,1.07),vec3(1.02,1.,.965),smoothstep(.02,.6,l));
  c=pow(c/.2,vec3(1.08))*.2;l=dot(c,vec3(.2126,.7152,.0722));float m=max(c.r,max(c.g,c.b));
  c=mix(c,m*vec3(1.,.965,.90),.5*(1.-exp(-max(l*1.8-.80,0.)*.24)));
  return min(c,vec3(.64))+vec3(.36,.35,.32)*(1.-exp(-max(c-.64,0.)/.46))+vec3(.0058,.0040,.0058)*(1.-min(1.,m*9.));
 }
 vec3 CustomToneMapping( vec3 color ){
  if(toneMappingExposure>3.)return abrite13(color*(toneMappingExposure-4.));
  vec3 c=color*toneMappingExposure;float l=dot(c,vec3(.2126,.7152,.0722)),k=clamp((l-.02)/.58,0.,1.);c=max(c*1.09-l*.09,0.); // un peu plus de couleur
  vec3 g=vec3(.93,.985,1.10)+vec3(.105,.015,-.15)*(k*k*(3.-2.*k));if(l>.62)g=mix(g,vec3(1.1),smoothstep(.62,1.,l));c*=g;
  // Au-dessous de l'épaule (presque toute l'image), la courbe et la conversion pour l'écran ne font qu'une seule puissance : le même résultat, trois fois moins de calculs.
  if(max(c.r,max(c.g,c.b))<.5016){code14=true;return mix(1.12825*pow(c,vec3(.458326))-.055,c*8.6,vec3(lessThan(c,vec3(.0046))));}
  c=pow(c/.2,vec3(1.10))*.2;
  // L'épaule agit surtout sur la composante la plus forte : un feu reste orange, un éclat de casque reste blanc.
  vec3 h=max(c-.74,0.),d=min(c,vec3(.74))+.26*(1.-exp(-h/.26));float m=max(c.r,max(c.g,c.b)),n=min(m,.74)+.26*(1.-exp(-max(m-.74,0.)/.26));
  c=mix(d,c*(n/max(m,1e-4)),.55*(1.-smoothstep(1.,1.7,m)))*mix(1.,1.06,smoothstep(.55,1.05,m));
  return c;}`)
 R.toneMapping=T.CustomToneMapping;R.toneMappingExposure=1
 T.ShaderChunk.lights_pars_begin=T.ShaderChunk.lights_pars_begin.replace(/(float getDistanceAttenuation\([^)]*\)\s*{)/,'$1\n if(decayExponent>2.5)return 1.1/(lightDistance*lightDistance+.80)*pow2(saturate(1.-pow4(lightDistance/cutoffDistance)));')
 const K=T.ShaderChunk,oetf='vec4 sRGBTransferOETF( in vec4 value ) {'
 if(K.colorspace_pars_fragment.includes(oetf)){
  K.tonemapping_fragment='#ifdef TONE_MAPPING\n if(toneMappingExposure>0.)gl_FragColor.rgb=toneMapping(gl_FragColor.rgb);\n#endif'
  K.colorspace_pars_fragment='#ifndef TONE_MAPPING\n uniform float toneMappingExposure;\n#endif\n'+K.colorspace_pars_fragment.replace(oetf,oetf+'\n if(toneMappingExposure<0.)return value;\n#ifdef TONE_MAPPING\n if(code14)return value;\n#endif\n')
  const vise=R.setRenderTarget;let plein=1
  R.setRenderTarget=(c,...r)=>{
   if(R.toneMappingExposure>0)plein=R.toneMappingExposure
   const neuve=c&&R.properties.get(c).__webglFramebuffer===undefined;if(neuve)c.isXRRenderTarget=false
   vise.call(R,c,...r);R.toneMappingExposure=c?-1:plein
   if(neuve&&!c.depthTexture&&!/shadowMap$/.test(c.texture.name)){c.isXRRenderTarget=true;c.texture.colorSpace=R.outputColorSpace}
  }
 }
 if(R.debug)R.debug.checkShaderErrors=globalThis.location?.hash==='#debug'
}
let shadowSun=null
if(!R.software){
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
 if(R.shadowMap.render){const S=R.shadowMap;let elle=S,vraie=S.render;S.render=function(...x){return vraie.apply(elle,x)}
  C.addEventListener?.('webglcontextrestored',()=>{const n=R.shadowMap;if(n===elle||n===S)return;elle=n;vraie=n.render;n.render=(...x)=>S.render(...x);for(const k of ['enabled','autoUpdate','needsUpdate','type'])Object.defineProperty(S,k,{configurable:true,get:()=>n[k],set:v=>{n[k]=v}})})}
}
world.background=new T.Color(0x75caff);world.fog=new T.Fog(0xffe6ca,20,78)
world.add(new T.HemisphereLight(0xfffaff,0xe6bcaf,1.66))
for(const [x,y,z,c,i] of [[-5,9,4,0xffefd0,2.1],[4,2,-6,0xc0e0ff,1.06]]){
 const sun=new T.DirectionalLight(c,i);sun.position.set(x,y,z);world.add(sun)
 if(!R.software&&x<0){
  shadowSun=sun;sun.castShadow=true;world.add(sun.target)
  sun.shadow.mapSize.set(1024,1024)
  Object.assign(sun.shadow.camera,{left:-10,right:10,bottom:-10,top:10,near:.5,far:48})
  sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.015;sun.shadow.bias=-.0002
 }
}
if(!R.software){
 {const K=T.ShaderChunk,a9='vec3 lVector = pointLight.position - geometryPosition;';K.lights_pars_begin=K.lights_pars_begin.replace(a9,a9+' if(pointLight.distance>0.&&dot(lVector,lVector)>pointLight.distance*pointLight.distance){light.direction=vec3(0.,1.,0.);light.color=vec3(0.);light.visible=false;return;}')}
 const K=T.ShaderChunk,a9='getPointLightInfo( pointLight, geometryPosition, directLight );',i=K.lights_fragment_begin.indexOf(a9),j=K.lights_fragment_begin.indexOf('RE_Direct( directLight,',i),k=K.lights_fragment_begin.indexOf(';',j)
 if(i>0&&j>i&&k>j&&K.lights_fragment_begin.indexOf('#pragma unroll_loop_end',i)>k){const s=K.lights_fragment_begin;K.lights_fragment_begin=s.slice(0,i)+'if(pointLight.color.r+pointLight.color.g+pointLight.color.b>0.){ '+s.slice(i,j)+'if(directLight.visible){ '+s.slice(j,k+1)+' } }'+s.slice(k+1)}
}
if(!R.software){
 const K=T.ShaderChunk,avant='directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]'
 if(K.lights_fragment_begin.includes(avant)){
  K.lights_fragment_begin='#ifndef FACE14\n#define FACE14\n#endif\n'+K.lights_fragment_begin.replace(avant,'directLight.color *= ( directLight.visible && receiveShadow FACE14 ) ? getShadow( directionalShadowMap[ i ]')
  for(const k of ['lights_lambert_pars_fragment','lights_phong_pars_fragment'])K[k]+='\n#define FACE14 && dot(geometryNormal,directLight.direction)>0.\n'}
}
if(!R.software){
 const K=T.ShaderChunk,s=K.lights_fragment_begin,i=s.indexOf('IncidentLight directLight;')
 if(i>0&&K.lights_lambert_pars_fragment.includes('RE_IndirectDiffuse_Lambert')){
  K.lights_lambert_pars_fragment+='\n#define LAMPE14\n'
  K.lights_fragment_begin=s.slice(0,i)+`#if defined( LAMPE14 ) && NUM_SPOT_LIGHTS == 0 && NUM_RECT_AREA_LIGHTS == 0 && NUM_POINT_LIGHT_SHADOWS == 0 && ! defined( USE_LIGHT_PROBES )
 vec3 irradiance = getAmbientLightIrradiance( ambientLightColor ), recue14 = vec3( 0.0 ); float face14;
 #if NUM_POINT_LIGHTS > 0
 IncidentLight lampe14;
 #pragma unroll_loop_start
 for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
  if( pointLights[ i ].color.r + pointLights[ i ].color.g + pointLights[ i ].color.b > 0. ){ getPointLightInfo( pointLights[ i ], geometryPosition, lampe14 ); if( lampe14.visible ) recue14 += lampe14.color * max( 0., dot( normal, lampe14.direction ) ); }
 }
 #pragma unroll_loop_end
 #endif
 #if NUM_DIR_LIGHTS > 0
 #pragma unroll_loop_start
 for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
  face14 = dot( normal, directionalLights[ i ].direction );
  if( face14 > 0. ){
   #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
   if( receiveShadow ) face14 *= getShadow( directionalShadowMap[ i ], directionalLightShadows[ i ].shadowMapSize, directionalLightShadows[ i ].shadowBias, directionalLightShadows[ i ].shadowRadius, vDirectionalShadowCoord[ i ] );
   #endif
   recue14 += directionalLights[ i ].color * face14; }
 }
 #pragma unroll_loop_end
 #endif
 #if NUM_HEMI_LIGHTS > 0
 #pragma unroll_loop_start
 for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
  irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], normal );
 }
 #pragma unroll_loop_end
 #endif
 reflectedLight.directDiffuse += recue14 * BRDF_Lambert( material.diffuseColor );
#else
`+s.slice(i)+'\n#endif\n'}
}
const ombre14={on:false,rt:null,vue:null,dedans:false,taille:2048}
if(shadowSun&&R.capabilities.isWebGL2&&R.getContext){
 const O=ombre14,g=R.getContext(),K=T.ShaderChunk,declare='uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];',filtre='float getShadow( sampler2D shadowMap'
 O.sait=()=>{
  const objets=[],tenir=(q,f)=>{objets.push([q,f]);return q};let ok=false
  try{
   while(g.getError());const N=2,d=tenir(g.createTexture(),'deleteTexture'),c=tenir(g.createTexture(),'deleteTexture'),e=tenir(g.createTexture(),'deleteTexture'),f=tenir(g.createFramebuffer(),'deleteFramebuffer'),h=tenir(g.createFramebuffer(),'deleteFramebuffer')
   g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,d);g.texStorage2D(g.TEXTURE_2D,1,g.DEPTH_COMPONENT16,N,N)
   for(const [k,v] of [['MIN_FILTER',g.LINEAR],['MAG_FILTER',g.LINEAR],['WRAP_S',g.CLAMP_TO_EDGE],['WRAP_T',g.CLAMP_TO_EDGE],['COMPARE_MODE',g.COMPARE_REF_TO_TEXTURE],['COMPARE_FUNC',g.LEQUAL]])g.texParameteri(g.TEXTURE_2D,g['TEXTURE_'+k],v)
   for(const q of [c,e]){g.bindTexture(g.TEXTURE_2D,q);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA8,N,N)}
   g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,c,0);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,d,0)
   if(g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE){
    g.disable(g.SCISSOR_TEST);g.disable(g.BLEND);g.disable(g.CULL_FACE);g.disable(g.DEPTH_TEST);g.colorMask(true,true,true,true);g.depthMask(true);g.viewport(0,0,N,N);g.clearDepth(.5);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT)
    g.enable(g.SCISSOR_TEST);g.scissor(0,0,1,2);g.clearDepth(.2);g.clear(g.DEPTH_BUFFER_BIT);g.disable(g.SCISSOR_TEST);g.clearDepth(1)
    g.bindFramebuffer(g.FRAMEBUFFER,h);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,e,0)
    const p=tenir(g.createProgram(),'deleteProgram');for(const [k,src] of [[g.VERTEX_SHADER,'#version 300 es\nvoid main(){gl_Position=vec4(vec2(gl_VertexID%2,gl_VertexID/2)*4.-1.,0.,1.);}'],[g.FRAGMENT_SHADER,'#version 300 es\nprecision highp float;uniform highp sampler2DShadow o;out vec4 c;void main(){c=vec4(texture(o,vec3(.9,.5,.4)),texture(o,vec3(.9,.5,.6)),texture(o,vec3(.5,.5,.4)),1.);}']]){const q=tenir(g.createShader(k),'deleteShader');g.shaderSource(q,src);g.compileShader(q);g.attachShader(p,q)}
    g.linkProgram(p)
    if(g.getProgramParameter(p,g.LINK_STATUS)){const v=tenir(g.createVertexArray(),'deleteVertexArray');g.bindVertexArray(v);g.useProgram(p);g.uniform1i(g.getUniformLocation(p,'o'),0);g.bindTexture(g.TEXTURE_2D,d);g.drawArrays(g.TRIANGLES,0,3)
     const x=new Uint8Array(4);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,x);O.lu=[...x];ok=x[0]>240&&x[1]<15&&x[2]>70&&x[2]<185&&!g.getError();g.bindVertexArray(null);g.useProgram(null)}}
  }catch(e){O.erreur=String(e)}
  g.bindTexture(g.TEXTURE_2D,null);g.bindFramebuffer(g.FRAMEBUFFER,null);for(const [q,f] of objets.reverse())g[f](q);R.resetState();return ok}
 if(K.shadowmap_pars_fragment.includes(declare)&&K.shadowmap_pars_fragment.includes(filtre)&&O.sait()){
  O.on=true
  K.shadowmap_pars_fragment=K.shadowmap_pars_fragment.replace(declare,'uniform highp sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];').replace(filtre,`float getShadow(highp sampler2DShadow o,vec2 n,float biais,float r,vec4 c){ // le soleil éclaire droit : c.w vaut toujours 1
   float z=c.z+biais;vec2 uv=c.xy*n,f=fwidth(uv),h=abs(c.xy-.5);if(max(h.x,h.y)>.5||z>1.)return 1.;
   if(max(f.x,f.y)>1.1)return texture(o,vec3(c.xy,z));
   // Un filtre en tente de trois points sur trois, en quatre lectures : sur chaque axe, deux poids (w et k, qui font quatre) et deux places (p et s).
   vec2 b=floor(uv+.5),q=uv+.5-b,w=3.-2.*q,k=4.-w,p=(b-1.5+(2.-q)/w)/n,s=(b+.5+q/k)/n;
   return (w.y*(w.x*texture(o,vec3(p,z))+k.x*texture(o,vec3(s.x,p.y,z)))+k.y*(w.x*texture(o,vec3(p.x,s.y,z))+k.x*texture(o,vec3(s,z))))*.0625;}
  `+filtre)
  const S=shadowSun.shadow
  O.faire=()=>{const n=O.taille,la=O.rt,d=new T.DepthTexture(n,n,T.UnsignedShortType);d.magFilter=d.minFilter=T.LinearFilter;d.compareFunction=T.LessEqualCompare;O.rt=new T.WebGLRenderTarget(n,n,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthTexture:d});O.rt.texture.name='soleil.shadowMap';O.vue={texture:d,dispose(){}};S.mapSize.set(n,n);if(la){la.depthTexture.dispose();la.dispose()}
   const c=R.getRenderTarget();R.setRenderTarget(O.rt);R.state.buffers.depth.setMask(true);R.clearDepth();R.setRenderTarget(c)}
  Object.defineProperty(S,'map',{configurable:true,get:()=>{if(O.dedans){if(!O.rt)O.faire();return O.rt}return O.vue},set(){}})
  const passe=R.shadowMap.render;R.shadowMap.render=function(...x){O.dedans=true;try{return passe.apply(this,x)}finally{O.dedans=false}}
  const vise=R.setRenderTarget;R.setRenderTarget=(c,...r)=>{if(O.dedans&&c!==O.rt&&R.getRenderTarget()===O.rt)g.invalidateFramebuffer(g.FRAMEBUFFER,[g.COLOR_ATTACHMENT0]);return vise.call(R,c,...r)}
 }
}
ombre14.regler=n=>{if(!shadowSun||ombre14.taille===n&&ombre14.rt)return;ombre14.taille=n;if(ombre14.on)ombre14.faire();else{const S=shadowSun.shadow;S.mapSize.set(n,n);S.map?.dispose();S.map=null}}
const finir14=nettete.on?()=>nettete.livrer(R):(()=>{const g=R.software?null:R.getContext?.();if(!g?.invalidateFramebuffer)return ()=>{};const L=[g.DEPTH,g.STENCIL];return ()=>{if(!R.getRenderTarget())g.invalidateFramebuffer(g.FRAMEBUFFER,L)}})()
let finesse=1,vueTaille=''
function resize(){
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
 const net=min(devicePixelRatio,2496/innerWidth,max(min(2.25,Math.sqrt(4100000/(innerWidth*innerHeight))),min(3,Math.sqrt(2700000/(innerWidth*innerHeight)))));nettete.toile(innerWidth*net,innerHeight*net);R.setPixelRatio(net*finesse);const z=innerWidth+'×'+innerHeight;if(R.software||z!==vueTaille){vueTaille=z;R.setSize(innerWidth,innerHeight,false)}
}
onresize=resize;resize()
const geo=new Map(),mats=new Map(),brass=0xf5ab39,gold=0xffdc77,ink=0x211c31,blue=0x1742bc,red=0xc52323,steel=0x8ca3c4,bronze=0xb95d26
const metals=new Set([steel,bronze,brass,gold,0xe6f6ff,0x4c5d82,0x844025,0x687ea0,0x773919,0xbad8f5])
function obj(parent,m,x,y,z){parent.add(m);m.position.set(x,y,z);return m}
function group(p,x=0,y=0,z=0){return obj(p,new T.Group(),x,y,z)}
function material(color){
 if(!mats.has(color)){
  let metal=metals.has(color),m=new T.MeshPhongMaterial({color,specular:metal?0xfef5e6:0x171628,shininess:metal?34:16})
  m.userData.metal=metal;mats.set(color,m)
 }
 return mats.get(color)
}
function mesh(p,key,make,color,x,y,z){
 if(!geo.has(key))geo.set(key,make())
 return obj(p,new T.Mesh(geo.get(key),material(color)),x,y,z)
}
function box(p,x,y,z,w,h,d,c){let m=mesh(p,'cube',()=>new T.BoxGeometry(),c,x,y,z);m.scale.set(w,h,d);return m}
function cyl(p,x,y,z,r,h,c,n=16,b=r){return mesh(p,[r,h,n,b].join(),()=>new T.CylinderGeometry(r,b,h,n),c,x,y,z)}
function egg(p,x,y,z,w,h,d,c,n=16){let m=mesh(p,'egg'+n,()=>new T.SphereGeometry(1,n,Math.ceil(n*.625)),c,x,y,z);m.scale.set(w,h,d);return m}
function ring(p,x,z,r,w,c,y=.016){let m=mesh(p,'r'+r+','+w,()=>new T.RingGeometry(r-w,r,r>2?128:48),c,x,y,z);m.rotation.x=-PI/2;return m}
function shade(p,r,opacity=.3){
 let m=mesh(p,'shadow',()=>R.software?new T.CircleGeometry(1,32):rond18(),0x381a32,0,.026,0)
 m.rotation.x=-PI/2;m.scale.set(r,r*.8,1);m.material=m.material.clone();m.material.transparent=true;m.material.opacity=opacity;m.material.depthWrite=false;m.material.vertexColors=!R.software
 return m
}
function rond18(){
 const P=[0,0,0],N=[0,0,1],K=[1,1,1,1],I=[],n=40,L=[[.30,.98],[.52,.84],[.70,.56],[.86,.24],[1,0]]
 L.forEach(([r,a],j)=>{for(let i=0;i<n;i++){const h=i/n*PI*2;P.push(r*Math.cos(h),r*Math.sin(h),0);N.push(0,0,1);K.push(1,1,1,a);const u=1+j*n+i,v=1+j*n+(i+1)%n;if(j)I.push(u-n,u,v,u-n,v,v-n);else I.push(0,u,v)}})
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(K,4));g.setIndex(I);return g
}
function panel(p,points,color){
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3))
 let idx=[];for(let i=1;i<points.length-1;i++)idx.push(0,i,i+1)
 g.setIndex(idx);g.computeVertexNormals();let m=new T.Mesh(g,material(color));p.add(m);return m
}
function batch(p){
 let vertices=[],colors=[],normals=[],indices=[];p.updateWorldMatrix(true,true);let inv=p.matrixWorld.clone().invert()
 p.traverse(o=>{if(!o.isMesh)return
  const g=o.geometry.clone().applyMatrix4(inv.clone().multiply(o.matrixWorld)),off=vertices.length/3
  const c=o.material.color
  for(let i=0;i<g.attributes.position.count;i++)colors.push(c.r,c.g,c.b)
  for(const n of g.attributes.position.array)vertices.push(n)
  for(const n of g.attributes.normal.array)normals.push(n)
  if(g.index)for(const i of g.index.array)indices.push(i+off)
  else for(let i=0;i<g.attributes.position.count;i++)indices.push(i+off)
  g.dispose()
 })
 p.clear();let g=new T.BufferGeometry()
 for(let [k,v] of [['position',vertices],['normal',normals],['color',colors]])g.setAttribute(k,new T.Float32BufferAttribute(v,3))
 g.setIndex(indices);g.computeBoundingSphere()
 let combined=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true}))
 combined.receiveShadow=true;p.add(combined)
}
function premierSommet18(g){try{const e=g.getExtension?.('WEBGL_provoking_vertex');if(!e)return false;e.provokingVertexWEBGL(e.FIRST_VERTEX_CONVENTION_WEBGL);return true}catch{return false}}
function renderer(canvas){
 try{
  const params={antialias:true,alpha:false,powerPreference:'high-performance'},net=nettete.veut()
  const context=canvas.getContext('webgl2',net?{...params,antialias:false}:params)||canvas.getContext('webgl',params)
  if(context){const premier=premierSommet18(context);canvas.addEventListener?.('webglcontextrestored',()=>premierSommet18(context));if(net)nettete.poser(canvas,context)
   const r=nettete.R=new T.WebGLRenderer({canvas,context,...params});r.plat18=premier||!/Apple/.test(globalThis.navigator?.vendor||'')?'flat ':'';return r}
 }catch{}
 const ctx=canvas.getContext('2d',{alpha:false}),mat=new T.Matrix4(),vp=new T.Matrix4(),normal=new T.Matrix3(),frustum=new T.Frustum()
 const bgMatrix=new T.Matrix4(),v=V(),rgb=new T.Color(),light=V(-5,9,4).normalize(),side=V(4,2,-6).normalize()
 let w,h,pix,depth,image,bg,bgDepth,refresh=true,cache=new WeakMap()
 let sandData=null
 function setSand(img){
  const tile=document.createElement('canvas');tile.width=tile.height=512
  const c=tile.getContext('2d',{willReadFrequently:true});c.drawImage(img,0,0,512,512)
  const data=c.getImageData(0,0,512,512).data
  sandData=new Float32Array(512*512)
  for(let i=0;i<sandData.length;i++)sandData[i]=clamp((data[4*i]*.32+data[4*i+1]*.54+data[4*i+2]*.14-170)/168+1,.75,1.2)
  refresh=true
 }
 function setSize(W,H){
  let s=min(1.45,1350/W,1100/H,Math.sqrt(1130000/(W*H)));w=canvas.width=Math.floor(W*s);h=canvas.height=Math.floor(H*s)
  image=ctx.createImageData(w,h);pix=new Uint32Array(image.data.buffer);depth=new Float32Array(w*h)
  bg=new Uint32Array(w*h);bgDepth=new Float32Array(w*h);refresh=true
 }
 function paint(o){
  if(!o.isMesh||(o.frustumCulled&&!frustum.intersectsObject(o)))return
  const geo=o.geometry,idx=geo.index?.array,{position:P,color:K,normal:N}=geo.attributes,arr=P.array,M=mat.elements,mt=o.material
  mat.multiplyMatrices(vp,o.matrixWorld);normal.getNormalMatrix(o.matrixWorld)
  const isSand=!!(sandData&&o.userData.sand)
  let data=cache.get(o)
  if(!data){data={xy:new Float32Array(arr.length),c:new Float32Array(arr.length)};cache.set(o,data)}
  const uv=isSand?(data.uv??=new Float32Array(arr.length)):null
  const coords=data.xy,cols=data.c,baked=data.lit,metal=mt.userData.metal,alpha=mt.transparent?mt.opacity:1,flat=mt.isMeshBasicMaterial
  const E=o.matrixWorld.elements,sky=mt.userData.sky
  const L=light,S=side,B=normal.elements
  let vx=camera.position.x-E[12],vy=camera.position.y-E[13],vz=camera.position.z-E[14],iv=1/sqrt(vx*vx+vy*vy+vz*vz+.0001)
  vx*=iv;vy*=iv;vz*=iv
  const hx=L.x+vx,hy=L.y+vy,hz=L.z+vz,il=1/sqrt(hx*hx+hy*hy+hz*hz+.001)
  for(let j=0;j<arr.length;j+=3){
   let x=arr[j],y=arr[j+1],z=arr[j+2],q=M[3]*x+M[7]*y+M[11]*z+M[15]
   if(q<.064){coords[j+2]=2;continue}
   coords[j]=(1+(M[0]*x+M[4]*y+M[8]*z+M[12])/q)*w*.5
   coords[j+1]=(1-(M[1]*x+M[5]*y+M[9]*z+M[13])/q)*h*.5
   coords[j+2]=(M[2]*x+M[6]*y+M[10]*z+M[14])/q
   if(isSand){uv[j]=(x+22)*(512*7/44)/q;uv[j+1]=(z+22)*(512*7/44)/q;uv[j+2]=1/q}
   if(baked)continue
   let f=1,shine=0
   if(!flat){
    let A=N.array,nx=B[0]*A[j]+B[3]*A[j+1]+B[6]*A[j+2],ny=B[1]*A[j]+B[4]*A[j+1]+B[7]*A[j+2],nz=B[2]*A[j]+B[5]*A[j+1]+B[8]*A[j+2]
    let r=1/sqrt(nx*nx+ny*ny+nz*nz+.000001);nx*=r;ny*=r;nz*=r
    let l=max(0,nx*L.x+ny*L.y+nz*L.z),s=max(0,nx*S.x+ny*S.y+nz*S.z)
    f=.42+.14*ny+.72*l+.29*s
    if(metal){
     let spec=max(0,(nx*hx+ny*hy+nz*hz)*il),rim=1-clamp(nx*vx+ny*vy+nz*vz)
     f=f*.84+.12+.15*sin(ny*9)
     shine=.95*Math.pow(spec,31)+.45*rim*rim*rim+.35*Math.pow(s,6)
    }
   }
   if(K)rgb.fromBufferAttribute(K,j/3);else rgb.copy(mt.color)
   if(sky)f=.689+.31*f
   let fog=sky?0:clamp((q-18)*.013,0,.89)
   cols[j]=min(255,sqrt(max(0,(rgb.r*f+shine)*(1-fog)+fog))*260)
   cols[j+1]=min(255,sqrt(max(0,(rgb.g*f+shine)*(1-fog)+fog*.83))*258)
   cols[j+2]=min(255,sqrt(max(0,(rgb.b*f+shine)*(1-fog)+fog*.7))*257)
  }
  if(!baked&&o.userData.scenery){
   let lit=true;for(let j=2;j<coords.length;j+=3)if(coords[j]>1){lit=false;break}
   data.lit=lit
  }
  for(let i=0,len=min(geo.drawRange.count,idx?idx.length:P.count);i<len;i+=3){
   let a=3*(idx?idx[i]:i),b=3*(idx?idx[i+1]:i+1),c=3*(idx?idx[i+2]:i+2)
   let ax=coords[a],ay=coords[a+1],az=coords[a+2],bx=coords[b],by=coords[b+1],bz=coords[b+2],cx=coords[c],cy=coords[c+1],cz=coords[c+2]
   if(az>1||bz>1||cz>1)continue
   let ux=bx-ax,uy=by-ay,xx=cx-ax,yy=cy-ay,area=ux*yy-uy*xx
   if(area>=-.001&&(mt.side!==T.DoubleSide||area<=.001))continue
   let x0=max(0,Math.ceil(min(ax,bx,cx))),x1=min(w-1,Math.floor(max(ax,bx,cx))),y0=max(0,Math.ceil(min(ay,by,cy))),y1=min(h-1,Math.floor(max(ay,by,cy)))
   if(x0>x1||y0>y1)continue
   let mX=yy/area,nX=-uy/area,mY=-xx/area,nY=ux/area
   let ar=cols[a],ag=cols[a+1],ab=cols[a+2],dr=cols[b]-ar,dg=cols[b+1]-ag,db=cols[b+2]-ab,er=cols[c]-ar,eg=cols[c+1]-ag,eb=cols[c+2]-ab
   for(let y=y0;y<=y1;y++){
    let m=(x0-ax)*mX+(y-ay)*mY,n=(y-ay)*nY+(x0-ax)*nX
    for(let j=y*w+x0,end=y*w+x1;j<=end;j++,m+=mX,n+=nX){
     if(m<-.00001||n<-.00001||m+n>1.00001)continue
     let z=az+m*(bz-az)+n*(cz-az)
     if(depth[j]<=z)continue
     let r=ar+m*dr+n*er,g=ag+m*dg+n*eg,bl=ab+m*db+n*eb
     if(isSand){
      const f=1-m-n,den=1/(uv[a+2]*f+uv[b+2]*m+uv[c+2]*n)
      let U=((uv[a]*f+uv[b]*m+uv[c]*n)*den)&1023,V=((uv[a+1]*f+uv[b+1]*m+uv[c+1]*n)*den)&1023
      if(U>511)U=1023-U
      if(V>511)V=1023-V
      const light=sandData[V*512+U]
      r=min(255,r*light);g=min(255,g*light);bl=min(255,bl*light)
     }
     if(alpha<1){
      let dst=pix[j];r=r*alpha+(dst&255)*(1-alpha);g=g*alpha+((dst>>8)&255)*(1-alpha);bl=bl*alpha+((dst>>16)&255)*(1-alpha)
     }
     if(mt.depthWrite)depth[j]=z
     pix[j]=0xff000000|(bl<<16)|(g<<8)|r
    }
   }
  }
 }
 function render(scene,cam){
  scene.updateMatrixWorld();cam.updateMatrixWorld();vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
  frustum.setFromProjectionMatrix(vp)
  if(refresh||!bgMatrix.equals(vp)){
   for(let y=0;y<h;y++){let f=min(1,y/h*3.1);pix.fill(0xffff0000|((172+61*f)<<8)|(63+144*f),y*w,(y+1)*w)}
   depth.fill(1);land.traverseVisible(paint);bg.set(pix);bgDepth.set(depth);bgMatrix.copy(vp);refresh=false
  }else{pix.set(bg);depth.set(bgDepth)}
  for(const o of scene.children)if(o!==land)o.traverseVisible(paint)
  ctx.putImageData(image,0,0)
 }
 return {setSize,setSand,render,invalidate(){refresh=true},setPixelRatio(){},software:true}
}
//@@ programmes.js
'use strict'
const programmes14={on:true,eteints:0}
if(!R.software&&R.shadowMap?.render&&typeof R.setOpaqueSort==='function'&&R.properties&&R.info?.render){
 const P=programmes14
 {
  const S=R.shadowMap,passe=S.render,neuve=()=>new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking}),os=neuve(),serie=neuve(),teinte=neuve();let dedans=false
  const simple=m=>!!m&&!Array.isArray(m)&&!(m.alphaTest>0)&&!m.displacementMap
  const poser=(sorte,choix)=>Object.defineProperty(sorte.prototype,'customDepthMaterial',{configurable:true,get(){return dedans&&simple(this.material)?choix(this):undefined},set(v){Object.defineProperty(this,'customDepthMaterial',{value:v,writable:true,configurable:true,enumerable:true})}})
  poser(T.SkinnedMesh,()=>os);poser(T.InstancedMesh,o=>o.instanceColor?teinte:serie)
  S.render=function(...x){dedans=P.on;try{return passe.apply(this,x)}finally{dedans=false}}
 }
 const rang=m=>{const n=R.info.render.frame;if(m.vu14!==n){m.vu14=n;const p=R.properties.get(m).currentProgram;m.rang14=p?p.id:0}return m.rang14}
 const ranger=(x,y)=>x.groupOrder-y.groupOrder||x.renderOrder-y.renderOrder||(x.material===y.material?x.z-y.z||x.id-y.id:rang(x.material)-rang(y.material)||x.material.id-y.material.id)
 const nul=m=>m.transparent&&(m.userData.eteint14?m.userData.eteint14():m.isMeshBasicMaterial&&m.opacity===0&&!m.depthWrite&&(m.blending===T.NormalBlending||m.blending===T.AdditiveBlending)),direct=R.renderBufferDirect
 R.renderBufferDirect=function(c,s,g,m,o,gr){if(P.on&&c===camera&&nul(m)){P.eteints++;return}direct.call(R,c,s,g,m,o,gr)}
 P.nul=m=>P.on&&nul(m)
 P.regler=oui=>{P.on=oui;R.setOpaqueSort(oui?ranger:null)};P.regler(true)
}
//@@ batisse.js
'use strict'
const {floor}=Math
const grain={uni:0,enduit:1,pierre:2,bois:3,tuile:4,pave:5,feuille:6,brique:7,herbe:8,toile:9,dalle:10,planche:11,sable:12,bout:13,ecorce:14,ecaille:15,bouleau:16,statue:17}
const couches=13,grainSize=[1,3,2.3,1.5,1.9,3,1.25,1.5,2,.55,3.6,2.2,2.4,1.5,1,1,1,3],layerPx=R.software?1:256
function dice(seed){let s=(seed*7919+13)%2147483647||1;return (a=1,b)=>{s=s*16807%2147483647;const u=s/2147483647;return b===undefined?u*a:a+u*(b-a)}}

function paintLayers(){
 const n=layerPx,N=n*2,data=new Uint8Array(n*n*4*couches),c=document.createElement('canvas');c.width=c.height=N
 const g=c.getContext('2d',{willReadFrequently:true}),h=document.createElement('canvas');h.width=h.height=N;const H=h.getContext('2d',{willReadFrequently:true})
 const gray=v=>`rgb(${v},${v},${v})`,wrap=(fn)=>{for(const dx of [-N,0,N])for(const dy of [-N,0,N])fn(dx,dy)}
 const blob=(ctx,x,y,r,color)=>wrap((dx,dy)=>{if(x+dx+r<0||x+dx-r>N||y+dy+r<0||y+dy-r>N)return;const q=ctx.createRadialGradient(x+dx,y+dy,0,x+dx,y+dy,r);q.addColorStop(0,color);q.addColorStop(1,color.replace(/[\d.]+\)$/,'0)'));ctx.fillStyle=q;ctx.fillRect(x+dx-r,y+dy-r,2*r,2*r)})
 const speck=(ctx,n,r,a,b,al)=>{for(let i=0;i<n;i++){const v=r(a,b)|0;ctx.fillStyle=`rgba(${v},${v},${v},${al})`;ctx.fillRect(r(N),r(N),r(1,3),r(1,3))}}
 const courses=(r,rows,wide,joint,{tone=[106,150],jitter=.25,radius=6,mortar=92,tint=0,offset=.5,high=205}={})=>{
  g.fillStyle=gray(mortar);g.fillRect(0,0,N,N);H.fillStyle=gray(40);H.fillRect(0,0,N,N)
  let y=0;const heights=Array.from({length:rows},()=>1+r(-jitter,jitter)*.6),sum=heights.reduce((a,b)=>a+b)
  heights.forEach((hh,k)=>{
   const H0=hh/sum*N,widths=Array.from({length:wide},()=>1+r(-jitter,jitter)*1.4),W=widths.reduce((a,b)=>a+b);let x=(k%2)*offset*N/wide+r(-4,4)
   for(const ww of widths){
    const w=ww/W*N,v=r(tone[0],tone[1]),t=r(-tint,tint),j=joint/2,rad=min(radius,(w-joint)/2,(H0-joint)/2)
    wrap((dx,dy)=>{if(dy)return;const X=x+dx+j,Y=y+j,ww=w-joint,h=H0-joint
     if(X>N||X+ww<0)return
     g.fillStyle=`rgb(${v+t|0},${v|0},${v-t|0})`;g.beginPath();g.roundRect(X,Y,ww,h,rad);g.fill()
     const q=g.createLinearGradient(0,Y,0,Y+h);q.addColorStop(0,'rgba(255,255,255,.17)');q.addColorStop(.35,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(0,0,0,.2)');g.fillStyle=q;g.fill()
     const f=H.createLinearGradient(0,Y,0,Y+h);f.addColorStop(0,gray(high-26));f.addColorStop(.3,gray(high));f.addColorStop(1,gray(high-60));H.fillStyle=f;H.beginPath();H.roundRect(X,Y,ww,h,rad);H.fill()})
    x+=w
   }
   y+=H0
  })
 }
 const layers=[
  ()=>{g.fillStyle=gray(128);g.fillRect(0,0,N,N);H.fillStyle=gray(128);H.fillRect(0,0,N,N)},
  r=>{
   g.fillStyle=gray(129);g.fillRect(0,0,N,N);H.fillStyle=gray(128);H.fillRect(0,0,N,N)
   for(let i=0;i<70;i++){const v=r()<.5?0:255;blob(g,r(N),r(N),r(20,110),`rgba(${v},${v},${v},${r(.02,.075)})`)}
   for(let i=0;i<260;i++){const x=r(N),y=r(N),R0=r(4,22),v=r()<.5?80:190;blob(H,x,y,R0,`rgba(${v},${v},${v},.22)`)}
   speck(g,1500,r,90,170,.12)
   g.lineWidth=1.3;for(let i=0;i<5;i++){let x=r(N),y=r(N);g.strokeStyle='rgba(60,45,35,.28)';g.beginPath();g.moveTo(x,y);for(let k=0;k<7;k++){x+=r(-20,20);y+=r(4,22);g.lineTo(x,y)}g.stroke()}
  },
  r=>{courses(r,9,5,7,{tone:[104,152],jitter:.42,radius:15,mortar:88,tint:5});speck(g,2400,r,70,190,.12);speck(H,900,r,60,200,.2)},
  r=>{
   g.fillStyle=gray(124);g.fillRect(0,0,N,N);H.fillStyle=gray(130);H.fillRect(0,0,N,N)
   for(let i=0;i<150;i++){const y=r(N),a=r(1,6),f=1+(r(3)|0),ph=r(6.3),v=r()<.55?r(66,104):r(146,178);for(const [q,al] of [[g,.34],[H,.4]])for(const dy of [-N,0,N]){q.strokeStyle=`rgba(${v|0},${v|0},${v|0},${al})`;q.lineWidth=r(.8,2.8);q.beginPath();for(let x=0;x<=N;x+=16)q.lineTo(x,y+dy+a*sin(tau*f*x/N+ph));q.stroke()}}
   for(let i=0;i<5;i++){const x=r(40,N-40),y=r(40,N-40);for(let k=5;k>0;k--){g.strokeStyle=`rgba(58,40,30,${.13+.05*k})`;g.lineWidth=1.8;g.beginPath();g.ellipse(x,y,k*5.4,k*2.5,0,0,tau);g.stroke()}}
  },
  r=>{
   g.fillStyle=gray(74);g.fillRect(0,0,N,N);H.fillStyle=gray(30);H.fillRect(0,0,N,N)
   const n=8,w=N/n,rh=N/8
   for(let k=-1;k<9;k++)for(let i=-1;i<=n;i++){
    const rr=dice((((k+8)%8)*31+((i+n)%n)*7)+5),v=rr(96,156),t=rr(-9,12),x=i*w+(((k+8)%2)?w/2:0),y=k*rh
    const path=q=>{q.beginPath();q.moveTo(x+2,y-rh*.2);q.lineTo(x+w-2,y-rh*.2);q.lineTo(x+w-2,y+rh*.72);q.quadraticCurveTo(x+w-3,y+rh*1.13,x+w/2,y+rh*1.16);q.quadraticCurveTo(x+3,y+rh*1.13,x+2,y+rh*.72);q.closePath()}
    path(g);g.fillStyle=`rgb(${v+t|0},${v|0},${v-t*.6|0})`;g.fill();const q=g.createLinearGradient(0,y,0,y+rh*1.16);q.addColorStop(.1,'rgba(20,8,10,.5)');q.addColorStop(.42,'rgba(20,8,10,0)');q.addColorStop(.93,'rgba(255,255,255,.12)');q.addColorStop(1,'rgba(0,0,0,.25)');g.fillStyle=q;g.fill()
    path(H);const f=H.createLinearGradient(0,y,0,y+rh*1.16);f.addColorStop(.1,gray(50));f.addColorStop(.9,gray(225));f.addColorStop(1,gray(120));H.fillStyle=f;H.fill()
   }
  },
  r=>{courses(r,9,7,8,{tone:[104,150],jitter:.22,radius:17,mortar:78,tint:7,high:220});for(let i=0;i<26;i++)blob(g,r(N),r(N),r(8,30),`rgba(84,104,52,${r(.05,.16)})`);speck(g,2200,r,70,190,.1)},
  r=>{
   g.fillStyle=gray(92);g.fillRect(0,0,N,N);H.fillStyle=gray(60);H.fillRect(0,0,N,N)
   for(let i=0;i<950;i++){const x=r(N),y=r(N),a=r(tau),L=r(9,19),v=r(86,176)*(.75+.25*i/950),k=i/950*200+50;wrap((dx,dy)=>{if(x+dx<-20||x+dx>N+20||y+dy<-20||y+dy>N+20)return;for(const [q,cc] of [[g,`rgb(${v|0},${v+5|0},${v-12|0})`],[H,gray(k|0)]]){q.fillStyle=cc;q.beginPath();q.ellipse(x+dx,y+dy,L,L*.48,a,0,tau);q.fill()}g.strokeStyle='rgba(255,255,220,.14)';g.lineWidth=1;g.beginPath();g.moveTo(x+dx-cos(a)*L*.8,y+dy-sin(a)*L*.8);g.lineTo(x+dx+cos(a)*L*.8,y+dy+sin(a)*L*.8);g.stroke()})}
  },
  r=>{courses(r,14,6,6,{tone:[100,146],jitter:.1,radius:3,mortar:150,tint:10});speck(g,2200,r,70,190,.12)},
  r=>{
   g.fillStyle=gray(110);g.fillRect(0,0,N,N);H.fillStyle=gray(100);H.fillRect(0,0,N,N)
   for(let i=0;i<34;i++)blob(g,r(N),r(N),r(30,110),`rgba(${r()<.5?170:60},${r()<.5?160:80},60,.13)`)
   for(let i=0;i<3600;i++){const x=r(N),y=r(N),L=r(7,18),a=r(-.6,.6),v=r(84,168);g.strokeStyle=`rgba(${v|0},${v+6|0},${v-18|0},.62)`;g.lineWidth=r(1,2.2);g.beginPath();g.moveTo(x,y);g.lineTo(x+sin(a)*L,y-cos(a)*L);g.stroke()}
  },
  r=>{
   g.fillStyle=gray(128);g.fillRect(0,0,N,N);H.fillStyle=gray(128);H.fillRect(0,0,N,N)
   for(let i=0;i<N;i+=4){g.fillStyle=`rgba(0,0,0,${.05+.05*((i/4)%2)})`;g.fillRect(0,i,N,2);g.fillStyle=`rgba(255,255,255,${.05+.04*((i/4)%2)})`;g.fillRect(i,0,2,N)}
  },
  r=>{courses(r,5,4,6,{tone:[112,144],jitter:.34,radius:7,mortar:84,tint:5,high:190});for(let i=0;i<40;i++)blob(g,r(N),r(N),r(10,50),`rgba(${r()<.5?0:255},${r()<.5?0:250},${r()<.5?0:240},.05)`);speck(g,3000,r,70,190,.12)},
  r=>{
   g.fillStyle=gray(120);g.fillRect(0,0,N,N);H.fillStyle=gray(150);H.fillRect(0,0,N,N)
   const n=7,w=N/n;for(let i=0;i<n;i++){const v=r(104,142);g.fillStyle=`rgb(${v+4|0},${v|0},${v-4|0})`;g.fillRect(0,i*w,N,w);for(let k=0;k<20;k++){const y=i*w+r(3,w-3),s=r()<.6?70:170;g.strokeStyle=`rgba(${s},${s},${s},.24)`;g.lineWidth=r(.7,2);g.beginPath();g.moveTo(0,y);g.bezierCurveTo(N*.3,y+r(-3,3),N*.7,y+r(-3,3),N,y);g.stroke()}
    g.fillStyle='rgba(20,10,8,.62)';g.fillRect(0,i*w,N,3.4);H.fillStyle=gray(20);H.fillRect(0,i*w,N,4);const x=r(N);g.fillRect(x,i*w,3,w);H.fillRect(x,i*w,3,w);for(const s of [8,-8]){g.beginPath();g.arc(x+s,i*w+w*.3,2,0,tau);g.arc(x+s,i*w+w*.72,2,0,tau);g.fill()}}
  },
  r=>{g.fillStyle=gray(126);g.fillRect(0,0,N,N);H.fillStyle=gray(120);H.fillRect(0,0,N,N);for(let i=0;i<40;i++)blob(g,r(N),r(N),r(20,90),`rgba(${r()<.5?0:255},${r()<.5?0:240},${r()<.5?0:210},.06)`);speck(g,9000,r,70,196,.22);speck(H,6000,r,40,220,.35)}
 ]
 const t=new T.DataArrayTexture(data,n,n,couches)
 t.format=T.RGBAFormat;t.type=T.UnsignedByteType;t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true
 t.anisotropy=min(6,R.capabilities.getMaxAnisotropy())
 return {texture:t,steps:[...layers.map((fn,k)=>()=>{
  g.globalAlpha=H.globalAlpha=1;fn(dice(k*97+11));const a=g.getImageData(0,0,N,N).data,b=H.getImageData(0,0,N,N).data,o=k*n*n*4,L=N*4
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const q=o+(y*n+x)*4,i=y*2*L+x*8,m=(A,c)=>A[i+c]+A[i+4+c]+A[i+L+c]+A[i+L+4+c]+2>>2;data[q]=m(a,0);data[q+1]=m(a,1);data[q+2]=m(a,2);data[q+3]=m(b,0)}
 }),()=>{t.needsUpdate=true}]}
}
const airs={uGene:{value:new T.Vector4()},uTime:{value:0},uBrise:{value:1},uGlow:{value:0},uLayers:{value:null},uRelief:{value:1},uContact:{value:null},uPlan:{value:new T.Vector2(1,0)},uCadre:{value:new T.Vector4(0,0,0,0)},uHausse:{value:0}}
const assise={
 vertex:s=>s.replace('#include <common>','#include <common>\nvarying vec3 vSol;uniform float uHausse;').replace('#include <project_vertex>',`#include <project_vertex>
  {vec4 lieu=vec4(transformed,1.);
  #ifdef USE_INSTANCING
  lieu=instanceMatrix*lieu;
  #endif
  vSol=(modelMatrix*lieu).xyz;vSol.y+=uHausse;}`),
 fragment:s=>s.replace('#include <common>','#include <common>\nvarying vec3 vSol;uniform float uHausse;uniform sampler2D uContact;uniform vec2 uPlan;uniform vec4 uCadre;').replace('#include <aomap_fragment>',`
  {vec2 q=(vec2(vSol.x*uPlan.x-vSol.z*uPlan.y,vSol.x*uPlan.y+vSol.z*uPlan.x)-uCadre.xy)*uCadre.zw;
  if(uCadre.z>0.&&vSol.y<7.&&q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec3 o=texture2D(uContact,vec2(q.x,1.-q.y)).rgb;if(o.r+o.g+o.b>.006){float y=max(0.,vSol.y),plat=smoothstep(.55,.9,dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz));
  float k=o.r*.62*mix(1.-smoothstep(.0,.95,y),1.-smoothstep(.08,.26,y),plat)+o.g*mix(.44,.58,plat)*mix(1.-smoothstep(.0,2.6,y),1.-smoothstep(.5,1.3,y),plat)+o.b*mix(.22,.36,plat)*(1.-smoothstep(1.,7.,y)),jour=1.-min(k,.68);
  reflectedLight.indirectDiffuse*=jour;reflectedLight.directDiffuse*=mix(1.,jour,.42);}}}`),
 sol:s=>s.replace('#include <common>','#include <common>\nvarying vec3 vSol;uniform float uHausse;uniform sampler2D uContact;uniform vec2 uPlan;uniform vec4 uCadre;').replace('#include <aomap_fragment>',`
  {vec3 teinte=RECIPROCAL_PI*diffuseColor.rgb;reflectedLight.directDiffuse*=teinte;reflectedLight.indirectDiffuse*=teinte;
  vec2 q=(vec2(vSol.x*uPlan.x-vSol.z*uPlan.y,vSol.x*uPlan.y+vSol.z*uPlan.x)-uCadre.xy)*uCadre.zw;
  if(uCadre.z>0.&&vSol.y<7.&&q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec3 o=texture2D(uContact,vec2(q.x,1.-q.y)).rgb;if(o.r+o.g+o.b>.006){float y=max(0.,vSol.y);
  vec3 s=clamp((vec3(y)-vec3(.08,.5,1.))/vec3(.18,.8,6.),0.,1.);s=1.-s*s*(3.-2.*s);float jour=1.-min(dot(o*s,vec3(.62,.58,.36)),.68);
  reflectedLight.indirectDiffuse*=jour;reflectedLight.directDiffuse*=mix(1.,jour,.42);}}}`)
}
const layered=!R.software&&R.capabilities.isWebGL2
let grainWork=null
const grains=()=>grainWork??=paintLayers()
function cityMaterial(people=null){
 const m=new T.MeshLambertMaterial({vertexColors:true})
 if(!layered)return m
 airs.uLayers.value??=grains().texture
 m.customProgramCacheKey=()=>'heaumebourg'+(people?1:0);if(people)m.defines={...m.defines,GENS:1}
 m.onBeforeCompile=shader=>{const G=parements.assembler()
  Object.assign(shader.uniforms,airs,people||{})
  shader.vertexShader=assise.vertex(shader.vertexShader)
  shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>
   attribute vec3 uvw;attribute vec2 fx;varying vec3 vUvw;varying float vGlow;uniform float uTime,uBrise;${essences.glsl.sommet}
   ${people?`attribute vec4 joint;uniform vec4 uGait,uLook;
   mat3 rotX(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
   mat3 rotY(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
   mat3 rotZ(float a){float c=cos(a),s=sin(a);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}`:''}`)
  if(people)shader.vertexShader=shader.vertexShader.replace('#include <beginnormal_vertex>',`
   mat3 turn=mat3(1.);float limb=floor(joint.w+.5),stride=sin(uGait.x)*uGait.y;
   if(limb==1.||limb==6.)turn=rotY(uLook.x)*rotX(uLook.y);
   else if(limb==2.)turn=rotX(-stride*.9+uLook.z*(.75+.18*sin(uTime*7.)))*rotZ(uLook.z*.12);
   else if(limb==3.)turn=rotZ(uGait.z*(2.35+.3*sin(uTime*11.)))*rotX(stride*.9+uLook.w);
   else if(limb==4.)turn=rotX(stride);
   else if(limb==5.)turn=rotX(-stride);
   else if(limb==7.)turn=rotY(sin(uTime*(3.+8.*uGait.z))*(.25+.4*uGait.z));
   else if(limb==8.)turn=rotZ(uGait.z*(.2+.9*sin(uTime*13.)));
   else if(limb==9.)turn=rotZ(-uGait.z*(.2+.9*sin(uTime*13.)));
   vec3 objectNormal=turn*vec3(normal);`)
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',people?`
   vec3 transformed=position;vUvw=uvw;vGlow=fx.y;piece();
   if(limb==6.)transformed.y=mix(transformed.y,fx.x,uGait.w);
   transformed=turn*(transformed-joint.xyz)+joint.xyz;`:`
   vec3 transformed=position;vUvw=uvw;vGlow=fx.y;piece();
   if(fx.x>0.){float w=uTime*1.9+position.x*.7+position.z*.55;transformed+=vec3(sin(w)+.45*sin(w*2.3+position.y),.22*sin(w*1.4),cos(w*.9)+.3*sin(w*2.9))*fx.x*uBrise;}`)
  if(!people)shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nuniform vec4 uGene;').replace('vSol=(modelMatrix*lieu).xyz;vSol.y+=uHausse;}',`vSol=(modelMatrix*lieu).xyz;vSol.y+=uHausse;
  if(uGene.w>.01&&vCode.x==6.){vec3 K9=uGene.xyz-cameraPosition,p9=vSol-cameraPosition;float t9=dot(p9,K9)/dot(K9,K9);
   if(t9>0.&&t9<.96){vec3 e9=p9-K9*t9;float l9=length(e9),r9=(uGene.w*(.30+.70*t9)+.45)*(1.-smoothstep(.80,.96,t9));
    if(l9<r9){mvPosition=viewMatrix*vec4(cameraPosition+K9*t9+e9*(r9/max(l9,1e-3)),1.);gl_Position=projectionMatrix*mvPosition;}}}}`)
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
   precision highp sampler2DArray;uniform sampler2DArray uLayers;uniform float uGlow,uRelief;uniform vec4 uGene;varying vec3 vUvw;varying float vGlow;${G.tete}`)
  .replace('#include <color_fragment>',`#include <color_fragment>
   ${G.teinte}`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   if(moule>0.)normal=normalize(mix(normal,(viewMatrix*vec4(nMoule,0.)).xyz,moule)); // pierre sculptée : la normale vient de l'image
   {float far=length(vViewPosition),amount=.028*uRelief*clamp(1.35-far/26.,0.,1.);
   if(amount>.001){vec2 dh=vec2(dFdx(weave.a),dFdy(weave.a))*amount;vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);
   normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));}}`)
  .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
   // Positif : lampe ou vitre, qui suit la tombée du jour. Négatif : feu ou vitrail, toujours vif.
   // Une paroi éclairée par sa lampe (au-dessus de -1) garde son grain ; une flamme n'en a pas.
   totalEmissiveRadiance+=vGlow>=0.?vec3(1.,.7,.32)*vGlow*uGlow*vitre:(vGlow>-1.?diffuseColor.rgb:vColor)*-vGlow;`)
  .replace('#include <opaque_fragment>',G.eclat)
  shader.fragmentShader=assise.fragment(shader.fragmentShader)
 }
 return m
}

const metaux=[[0x34313f,0x3b3f55,0x3b3844,0x2a2430,0x55505a,0x4a4652,0x9fb2cc,0x8a93a8,0xb9c6d6,0x8f9db4],[0xf5ab39,0xffdc77,0xf0b445,0xd9a441,0xb9803a,0xb95d26,0xffd97a],[],[0x6f7d92,0x4e6388]],natures=new Map(),tmpColor=new T.Color()
const nature=c=>{let f=natures.get(c);if(f===undefined){const o={},k=metaux.findIndex(L=>L.includes(c));tmpColor.setHex(c).getHSL(o,T.SRGBColorSpace);natures.set(c,f=(k<0?2:k)+(o.h>.45&&o.h<.75||o.s<.14?4:0))}return f}
const murs=new Set([0,1,2,4,7,9,10,17])
class Mason{
 constructor(joints=false){
  this.n=0;this.cap=2048;this.m=[1,0,0,0,0,1,0,0,0,0,1,0];this.s=1;this.tone=1;this.joints=joints;this.limb=[0,0,0,0];this.idx=[];this.turn=0;this.num=0;this.sceau=0;this.nat=2;this.natR=0;this.moule=0;this.demi=0;this.sec=false
  for(const [k,w] of this.sets())this[k]=new Float32Array(this.cap*w)
 }
 sets(){return [['P',3],['N',3],['K',3],['U',3],['F',2],...(this.joints?[['J',4]]:[])]}
 grow(){this.cap*=2;for(const [k,w] of this.sets()){const a=new Float32Array(this.cap*w);a.set(this[k]);this[k]=a}}
 color(c){this.nat=nature(c);tmpColor.setHex(c);this.r=tmpColor.r*this.tone;this.g=tmpColor.g*this.tone;this.b=tmpColor.b*this.tone;this.natR=this.r;const f=finiDe(c);this.num=(this.num+47)%128;this.sceau=(this.num+128*(this.sec&&f!==1?3:f)+.5)/512*.9-.45;return this}
 mesure(a,b,nu=0){this.demi=this.joints?0:-((min(2047,Math.round(a*this.s*64))+2048*nu)*4096+min(4095,Math.round(b*this.s*512))+1);return this}
 depart(k){return (this.num*k%1)*3/this.s}
 at(x,y,z,ry,fn,{rx=0,rz=0,s=1}={}){
  const old=this.m,olds=this.s,cy=cos(ry||0),sy=sin(ry||0),cx=cos(rx),sx=sin(rx),cz=cos(rz),sz=sin(rz)
  const a=[cy*cz+sy*sx*sz,-cy*sz+sy*sx*cz,sy*cx, cx*sz,cx*cz,-sx, -sy*cz+cy*sx*sz,sy*sz+cy*sx*cz,cy*cx],m=new Array(12)
  for(let i=0;i<3;i++){const p=old[i*4],q=old[i*4+1],r=old[i*4+2];for(let j=0;j<3;j++)m[i*4+j]=(p*a[j]+q*a[3+j]+r*a[6+j])*s;m[i*4+3]=p*x+q*y+r*z+old[i*4+3]}
  this.m=m;this.s=olds*s;fn(this);this.m=old;this.s=olds;return this
 }
 point(x,y,z){const m=this.m;return {x:m[0]*x+m[1]*y+m[2]*z+m[3],y:m[4]*x+m[5]*y+m[6]*z+m[7],z:m[8]*x+m[9]*y+m[10]*z+m[11]}}
 vert(x,y,z,nx,ny,nz,u,v,layer,sway=0,glow=0,k=1){
  if(this.n>=this.cap)this.grow()
  const n=this.n++,m=this.m,i=n*3,q=1/this.s
  this.P[i]=m[0]*x+m[1]*y+m[2]*z+m[3];this.P[i+1]=m[4]*x+m[5]*y+m[6]*z+m[7];this.P[i+2]=m[8]*x+m[9]*y+m[10]*z+m[11]
  const L=q/(sqrt(nx*nx+ny*ny+nz*nz)||1)
  this.N[i]=(m[0]*nx+m[1]*ny+m[2]*nz)*L;this.N[i+1]=(m[4]*nx+m[5]*ny+m[6]*nz)*L;this.N[i+2]=(m[8]*nx+m[9]*ny+m[10]*nz)*L
  this.K[i]=this.r*k;this.K[i+1]=this.g*k;this.K[i+2]=this.b*k
  const w=this.s/grainSize[layer];this.U[i]=u*w;this.U[i+1]=v*w;const bois=layer===3||layer===11||layer>12&&layer<17;this.U[i+2]=bois?layer+this.sceau:this.joints||!murs.has(layer)?layer:layer+((this.num||1)+128*(layer===17?this.moule:this.r!==this.natR?layer===0?2:0:layer===0?this.nat&3:layer===4?this.nat>>2:0)+.5)/512*.9-.45
  this.F[n*2]=sway||(bois||murs.has(layer)?this.demi:0);this.F[n*2+1]=glow
  if(this.joints)this.J.set(this.limb,n*4)
  return n
 }
 tri(a,b,c){this.idx.push(a,b,c)}
 quad(a,b,c,d){this.idx.push(a,b,c,a,c,d)}
 box(x,y,z,w,h,d,c,layer=0,o={}){
  if(o.rx||o.ry||o.rz)return this.at(x,y,z,o.ry||0,()=>this.box(0,0,0,w,h,d,c,layer,{...o,rx:0,ry:0,rz:0}),{rx:o.rx||0,rz:o.rz||0})
  this.color(c);const X=w/2,Y=h/2,Z=d/2,soft=o.soft??min(.34,.13/max(w,h,d)),j=++this.turn,free=layer===6,wood=layer===3||layer===11,mur=!this.joints&&(layer===1||layer===2||layer===7||layer===10||layer===0&&(this.nat&3)!==2),ou=wood?this.depart(.618034):free?j*.618%1*3:0,ov=wood?this.depart(.414214):free?j*.414%1*3:0,L=max(w,h,d),fibre=layer!==3||L<1.2*min(w,h,d)?-1:L===w?0:L===h?1:2,sway=o.sway||0,glow=o.glow||0,skip=o.skip||'',tp=o.taper||0
  const face=(n,A,B,wA,wB)=>{
   const axe=n[0]?0:n[1]?1:2,sciee=axe===fibre,long=layer===3?(fibre<0?wB>wA:B[fibre]!==0):layer===11&&wB>wA*1.15,first=this.n,couche=sciee?13:layer;if(wood||mur)this.mesure(long?wB:wA,long?wA:wB)
   for(const [sa,sb] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
    let px=n[0]*X+A[0]*sa+B[0]*sb,py=n[1]*Y+A[1]*sa+B[1]*sb,pz=n[2]*Z+A[2]*sa+B[2]*sb
    if(tp&&py>0){px*=1-tp;pz*=1-tp}
    const u=sa*wA,v=sb*wB;this.vert(x+px,y+py,z+pz,n[0]+soft*Math.sign(px),n[1]+soft*Math.sign(py),n[2]+soft*Math.sign(pz),(long?v:u)+ou,(long?u:v)+ov,couche,sway,glow,py<0?o.fade??1:o.dim??1)
   }
   this.demi=0
   this.quad(first,first+1,first+2,first+3)
  }
  if(!skip.includes('f'))face([0,0,-1],[-X,0,0],[0,Y,0],X,Y)
  if(!skip.includes('b'))face([0,0,1],[X,0,0],[0,Y,0],X,Y)
  if(!skip.includes('l'))face([-1,0,0],[0,0,Z],[0,Y,0],Z,Y)
  if(!skip.includes('r'))face([1,0,0],[0,0,-Z],[0,Y,0],Z,Y)
  if(!skip.includes('t'))face([0,1,0],[X,0,0],[0,0,-Z],X,Z)
  if(!skip.includes('u'))face([0,-1,0],[X,0,0],[0,0,Z],X,Z)
  return this
 }
 lathe(x,y,z,profile,c,layer=0,n=14,o={}){
  if(o.rx||o.ry||o.rz)return this.at(x,y,z,o.ry||0,()=>this.lathe(0,0,0,profile,c,layer,n,{...o,rx:0,ry:0,rz:0}),{rx:o.rx||0,rz:o.rz||0})
  this.color(c);const {sx=1,sz=1,arc=tau,from=(layer===2||layer===10)&&n%2===0?PI:0,sway=0,glow=0,fade}=o,first=this.n,rows=profile.length,douelle=layer===3&&arc<tau-.001,rond=(layer===2||layer===10)&&!this.joints&&arc>tau-.001,longs=profile.map((p,j)=>j?hypot(p[0]-profile[j-1][0],p[1]-profile[j-1][1]):0),total=douelle||rond?longs.reduce((q,l)=>q+l,0):0,moyen=rond?max(.05,longs.reduce((q,l,j)=>j?q+l*(profile[j][0]+profile[j-1][0])/2:0,0)/(total||1)):0,tour4=layer===4?max(1,Math.round(tau*max(.12,profile[0][0])/1.02))*1.02/tau:0;let run=0,off=layer===3||layer===1?(++this.turn*.618%1)*3:0
  for(let j=0;j<rows;j++){
   const [r0,y0]=profile[j],a=profile[max(0,j-1)],b=profile[min(rows-1,j+1)],dr=b[0]-a[0],dy=b[1]-a[1]
   if(j)run+=hypot(r0-profile[j-1][0],y0-profile[j-1][1])
   if(douelle)this.mesure(total/2,arc*r0/2,1);else if(rond)this.mesure(arc*moyen/2,total/2)
   for(let i=0;i<=n;i++){const h=from+arc*i/n,s=sin(h),k=-cos(h),r=r0;if(douelle)this.vert(x+s*r*sx,y+y0,z+k*r*sz,s*dy/sx,-dr,k*dy/sz,run-total/2+this.depart(.618034),(i/n-.5)*arc*r0+this.depart(.414214),layer,sway*(o.free?j/(rows-1):1),glow,fade&&j===0?fade:1);else this.vert(x+s*r*sx,y+y0,z+k*r*sz,s*dy/sx,-dr,k*dy/sz,layer===3?run+off:rond?(h-from-arc/2)*moyen:layer===4?h*tour4:h*max(.12,profile[0][0])+off,layer===3?h*r0+off:rond?run-total/2:layer===4?-run:run,layer,sway*(o.free?j/(rows-1):1),glow,fade&&j===0?fade:1)}
  }
  this.demi=0
  for(let j=0;j<rows-1;j++)for(let i=0;i<n;i++){const a=first+j*(n+1)+i,b=a+n+1;if(profile[j][0]>1e-4)this.tri(a,b,a+1);if(profile[j+1][0]>1e-4)this.tri(a+1,b,b+1)}
  return this
 }
 strand(pts,rad,c,layer=0,n=8,{flat=1,sway=0,glow=0,shade=0}={}){
  this.color(c);const first=this.n,K=pts.length;let run=0,sx=1,sy=0,sz=0
  for(let i=0;i<K;i++){
   const p=pts[i],q=pts[min(K-1,i+1)],o=pts[max(0,i-1)];let tx=q[0]-o[0],ty=q[1]-o[1],tz=q[2]-o[2];const L=hypot(tx,ty,tz)||1;tx/=L;ty/=L;tz/=L
   const dot=sx*tx+sy*ty+sz*tz;sx-=dot*tx;sy-=dot*ty;sz-=dot*tz;const S=hypot(sx,sy,sz)||1;sx/=S;sy/=S;sz/=S;const nx=ty*sz-tz*sy,ny=tz*sx-tx*sz,nz=tx*sy-ty*sx;if(i)run+=hypot(p[0]-o[0],p[1]-o[1],p[2]-o[2])
   const r=typeof rad==='function'?rad(i/(K-1)):rad[i]
   for(let j=0;j<=n;j++){const a=j/n*tau,u=cos(a),v=sin(a),A=r*flat*u,B=r*v;this.vert(p[0]+sx*A+nx*B,p[1]+sy*A+ny*B,p[2]+sz*A+nz*B,sx*u/flat+nx*v,sy*u/flat+ny*v,sz*u/flat+nz*v,layer===3?run:a*r,layer===3?a*r:run,layer,sway*i/(K-1),glow,1-shade*(.5-.5*cos(a*3))*(i?1:.6))}
  }
  for(let i=0;i<K-1;i++)for(let j=0;j<n;j++){const a=first+i*(n+1)+j,b=a+n+1;this.tri(a,a+1,b);this.tri(a+1,b+1,b)}
  return this
 }
 cyl(x,y,z,r,top,h,c,layer=0,n=12,o={}){
  const e=.0001,p=o.open?[[r,-h/2],[top,h/2]]:null
  if(p)return this.lathe(x,y,z,p,c,layer,n,o)
  if(o.rx||o.ry||o.rz)return this.at(x,y,z,o.ry||0,()=>this.cyl(0,0,0,r,top,h,c,layer,n,{...o,rx:0,ry:0,rz:0}),{rx:o.rx||0,rz:o.rz||0})
  this.lathe(x,y,z,[[r,-h/2],[top,h/2]],c,layer,n,o);if(top>.02)this.disc(x,y+h/2,z,top,c,layer,n,1,o);if(r>.02&&!o.flat)this.disc(x,y-h/2,z,r,c,layer,n,-1,o);return this
 }
 disc(x,y,z,r,c,layer=0,n=16,up=1,o={}){
  this.color(c);const {sx=1,sz=1,glow=0,sway=0}=o,wood=layer===3||layer===11||layer>13,l=layer===3||layer>13?13:layer,taillee=!this.joints&&(layer===2||layer===10)&&r<.6,X=wood?this.depart(.618034):taillee?0:x,Z=wood?this.depart(.414214):taillee?0:z;if(wood||taillee)this.mesure(r,r);const m=this.vert(x,y,z,0,up,0,X,Z,l,sway,glow)
  for(let i=0;i<=n;i++){const h=tau*i/n;this.vert(x+sin(h)*r*sx,y,z-cos(h)*r*sz,0,up,0,X+sin(h)*r,Z-cos(h)*r,l,sway,glow)}this.demi=0
  for(let i=0;i<n;i++)up>0?this.tri(m,m+i+2,m+i+1):this.tri(m,m+i+1,m+i+2);return this
 }
 ball(x,y,z,rx,ry,rz,c,layer=0,n=12,o={}){
  if(o.rx||o.ry||o.rz)return this.at(x,y,z,o.ry||0,()=>this.ball(0,0,0,rx,ry,rz,c,layer,n,{...o,rx:0,ry:0,rz:0}),{rx:o.rx||0,rz:o.rz||0})
  if(layered&&(layer===2||layer===10))layer=17;this.color(c);const rows=max(3,Math.round(n*.62*(o.cap?o.cap/PI:1))),end=o.cap||PI,first=this.n,{sway=0,glow=0,bump=0,shade=0}=o,q=x*1.7+z*2.3+y
  for(let j=0;j<=rows;j++){const v=end*j/rows,sv=sin(v),cv=cos(v)
   for(let i=0;i<=n;i++){const h=tau*i/n,sh=sin(h),ch=cos(h),k=1+(bump?bump*(sin(sh*sv*3.1+q)*cos(ch*sv*2.7-q)+.5*sin(cv*5+q+sh*2)):0)
    this.vert(x+sh*sv*rx*k,y+cv*ry*k,z-ch*sv*rz*k,sh*sv/rx,cv/ry,-ch*sv/rz,h*rx,v*ry,layer,sway,glow,1-shade*(.5-.5*cv))}}
  for(let j=0;j<rows;j++)for(let i=0;i<n;i++){const a=first+j*(n+1)+i,b=a+n+1;if(j)this.tri(a,a+1,b);if(j<rows-1||end<PI)this.tri(a+1,b+1,b)}
  return this
 }
 sheet(points,c,layer=0,o={}){
  const [a,b,d]=points,ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2]
  let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const L=hypot(ux,uy,uz)||1
  this.color(c);const S=points.map(p=>{const du=((p[0]-a[0])*ux+(p[1]-a[1])*uy+(p[2]-a[2])*uz)/L;return o.upright?[p[1],p[0]]:[du,p[1]]});let mu=0,mv=0
  if(layer===3||layer===11){const [u0,u1,v0,v1]=[min(...S.map(q=>q[0])),max(...S.map(q=>q[0])),min(...S.map(q=>q[1])),max(...S.map(q=>q[1]))];if(v1-v0>.02){this.mesure((u1-u0)/2,(v1-v0)/2);mu=this.depart(.618034)-(u0+u1)/2;mv=this.depart(.414214)-(v0+v1)/2}}
  for(const f of o.single?[1]:[1,-1]){
   const first=this.n;points.forEach((p,i)=>{const s=p[3]??o.sway??0;this.vert(p[0],p[1],p[2],nx*f,ny*f,nz*f,S[i][0]+mu,S[i][1]+mv,layer,s,o.glow||0,p[4]??1)})
   for(let i=1;i<points.length-1;i++)f>0?this.tri(first,first+i,first+i+1):this.tri(first,first+i+1,first+i)
  }
  this.demi=0;return this
 }
 grain(from,k){for(let i=from*3;i<this.n*3;i+=3){this.U[i]*=k;this.U[i+1]*=k}return this}
 glaze(from,fn){for(let i=from;i<this.n;i++){const j=i*3,k=fn(this.P[j],this.P[j+1],this.P[j+2],this.N[j],this.N[j+1],this.N[j+2]);this.K[j]*=k;this.K[j+1]*=k;this.K[j+2]*=k}return this}
 geometry(){
  const g=new T.BufferGeometry(),n=this.n
  g.setAttribute('position',new T.BufferAttribute(this.P.slice(0,n*3),3));g.setAttribute('normal',new T.BufferAttribute(this.N.slice(0,n*3),3));g.setAttribute('color',new T.BufferAttribute(this.K.slice(0,n*3),3))
  if(layered){g.setAttribute('uvw',new T.BufferAttribute(this.U.slice(0,n*3),3));g.setAttribute('fx',new T.BufferAttribute(this.F.slice(0,n*2),2));if(this.joints)g.setAttribute('joint',new T.BufferAttribute(this.J.slice(0,n*4),4))}
  g.setIndex(new T.BufferAttribute(n>65535?new Uint32Array(this.idx):new Uint16Array(this.idx),1));g.computeBoundingSphere();return g
 }
 build(parent,{cast=true,receive=true,material}={}){
  const m=new T.Mesh(this.geometry(),material||(stoneWork??=cityMaterial()));m.castShadow=cast&&!R.software;m.receiveShadow=receive;m.userData.scenery=true;if(this.feuillu?.n)futaie.accroche(m,this.feuillu,{cast:m.castShadow,air:material?.userData.air});parent.add(m);return m
 }
}
let stoneWork=null
const oak=0x5a3626,iron=0x34313f,limestone=0xd9c3a2,chimneys=[],lamps=[]
const palette={
 mur:[0xf4e2c0,0xf0c98a,0xeebfa6,0xdbe0c6,0xcfdce2,0xf8f0e0,0xf2d3a0],
 bois:[0x5a3626,0x6b3a2a,0x46505f,0x4d3a33,0x55603f],
 toit:[0xb9502f,0xa8452d,0xc9703c,0x4a6d94,0x62717f,0x9a4a3a],
 volet:[0x2f7391,0xa03c33,0x3f7d5a,0xd59a38,0x6d4b8a,0x28506f],
 fleur:[0xe8483f,0xf6c244,0xf59ab8,0xffffff,0xb565c9,0xff8a3d]}
const pick=(list,n)=>list[((n%list.length)+list.length)%list.length]
const craft={
 flowers(M,x,y,z,w,r,c1,c2){
  if(R.software){M.box(x,y+.1,z,w,.3,.2,0x5f8f3f,6);return}
  M.box(x,y,z,w,.17,.2,0x7a4a2e,3)
  const n=max(3,Math.round(w/.2))
  for(let i=0;i<n;i++){const X=x-w/2+w*(i+.5)/n;M.ball(X,y+.13,z-.01,.12,.11,.12,r()<.5?0x5f8f3f:0x78a84a,6,6,{sway:.012})}
  for(let i=0;i<n*1.7;i++)M.ball(x-w/2+w*r(.06,.94),y+r(.16,.245),z-r(-.05,.1),.05,.05,.05,r()<.6?c1:c2,0,4,{sway:.016})
 },
 window(M,x,y,w,h,r,{shutter=null,box=null,arch=false,lit=true,frame=oak,stone=false,cols=2,rows=3,sill=true,rond=false}={}){
  const f=stone?.13:.085,edge=stone?limestone:frame,L=stone?2:3,glass=lit?0x6f7d92:0x4e6388,g=lit?.86:0
  if(arch){
   const R=w/2,top=y+h/2-R
   M.box(x,(y-h/2+top)/2,-.012,w,top-y+h/2,.02,glass,0,{glow:g,skip:'blrtu',soft:0})
   const pts=[];for(let i=0;i<=8;i++){const v=-PI/2+PI*i/8;pts.push([x+sin(v)*R,top+cos(v)*R,-.022])}
   M.sheet(pts,glass,0,{single:true,glow:g})
   M.at(x,top,0,0,()=>arc8(M,R,f*1.25,-.13,-.02,0,{n:7,tons:[edge,mixColor(edge,stone?0xa07c50:0x1c1210,.16)],couche:L,clef:stone?.035:0,avance:stone?.02:0,jeu:0,joues:false}))
   for(const s of [-1,1])M.box(x+s*(R+f/2),(y-h/2+top)/2,-.05,f,top-y+h/2,.12,edge,L,{skip:'b'})
   M.box(x,(y-h/2+top+R)/2,-.035,.035,h-.02,.05,frame,3,{skip:'b'});for(let j=1;j<rows;j++)M.box(x,y-h/2+j*h/rows,-.035,w-.02,.035,.03,frame,3,{skip:'b'})
  }else{
   M.box(x,y,-.012,w,h,.02,glass,0,{glow:g,skip:'blrtu',soft:0})
   if(!layered)M.sheet([[x+w*.42,y+h*.46,-.032],[x+w*.12,y+h*.46,-.032],[x-w*.4,y-h*.3,-.032],[x-w*.4,y-h*.02,-.032]].reverse(),lit?0x9aa6b6:0x8fa9cc,0,{single:true,glow:g})
   for(const s of [-1,1]){M.box(x+s*(w/2+f/2),y,-.045,f,h+f*2,.11,edge,L,{skip:rond?'':'b'});M.box(x,y+s*(h/2+f/2),-.045,w,f,.11,edge,L,{skip:rond?'':'b'})}
   for(let i=1;i<cols;i++)M.box(x-w/2+i*w/cols,y,-.036,.034,h,.045,frame,3,{skip:'btu'})
   for(let j=1;j<rows;j++)M.box(x,y-h/2+j*h/rows,-.036,w,.034,.027,frame,3,{skip:'blr'})
  }
  if(sill)M.box(x,y-h/2-f-.03,-.1,w+f*2+.14,.075,.26,edge,L,{skip:'b'})
  if(shutter!==null)for(const s of [-1,1]){
   const W=w*.5,X=x+s*(w/2+f+W/2+.015);M.box(X,y,-.05,W,h+.06,.05,shutter,11)
   for(const v of [-.32,.32])M.box(X,y+h*v,-.085,W*.9,.075,.03,shutter,3,{skip:'b'})
   M.box(X,y+h*.02,-.079,.1,.1,.02,0x2a2430,0,{rz:PI/4,skip:'b'})
  }
  if(box!==null)craft.flowers(M,x,y-h/2-f+.05,-.2,w+.12,r,box,pick(palette.fleur,box%5+1))
 },
 door(M,x,w,h,c,r,{arch=true,steps=1,lamp=false,stone=limestone,canopy=null}={}){
  const R=w/2,top=arch?h-R:h,q=R+.03,z=-.095,deux=w>1.4,sombre=mixColor(stone,0xa07c50,.24)
  if(arch){const pts=[[x+q,0,z,0,.62],[x-q,0,z,0,.62]];for(let i=0;i<=12;i++){const v=-PI/2+PI*i/12;pts.push([x+sin(v)*q,top+cos(v)*q,z,0,1])}M.sheet(pts,c,11,{single:true,upright:true})}
  else M.sheet([[x+q,0,z,0,.62],[x-q,0,z,0,.62],[x-q,h+.03,z,0,1],[x+q,h+.03,z,0,1]],c,11,{single:true,upright:true})
  if(!deux){for(const v of [.22,.72])M.box(x-w*.06,h*v,-.111,w*.8,.075,.03,iron,0,{skip:'b'});M.ball(x+w*.3,h*.46,-.14,.045,.045,.045,brass,0,8);M.lathe(x+w*.3,h*.4,-.107,[[.034,-.008],[.05,0],[.034,.008]],brass,0,10,{rx:PI/2})}
  else{
   const H=top+R;M.box(x,(arch?H:h)/2,z-.018,.075,arch?H:h,.05,mixColor(c,0x1c1210,.35),3,{skip:'b'});for(const s of [-1,1]){for(const v of [.2,.62]){M.box(x+s*(R*.54),h*v,-.111,R*.84,.085,.03,iron,0,{skip:'b'});M.ball(x+s*R*.13,h*v,-.115,.055,.055,.02,iron,0,7)}M.lathe(x+s*.17,h*.41,-.112,[[.052,-.011],[.072,0],[.052,.011]],brass,0,12,{rx:PI/2});M.ball(x+s*.17,h*.41+.075,-.12,.035,.035,.03,brass,0,7)}}
  if(arch)M.at(x,top,0,0,()=>arc8(M,R,.27,-.18,z+.04,0,{n:w>1.4?11:9,tons:[stone,sombre],clef:.07}));else M.box(x,h+.12,-.07,w+.5,.24,.22,stone,2,{skip:'b'})
  M.at(x,0,0,0,()=>montants8(M,R,0,top,-.17,.03,{tons:[stone,sombre]}))
  for(let i=0;i<steps;i++)M.box(x,.08+.16*(steps-1-i)-.0,-.22-.3*i,w+.7+.2*i,.16,.46,limestone,10,{skip:'b',fade:.7})
  if(canopy!==null){for(const s of [-1,1])M.box(x+s*(R+.3),h+.12,-.42,.08,.09,.95,oak,3,{rx:.62});M.at(x,h+.62,-.42,0,()=>craft.slope(M,w+1.05,1.05,.42,canopy))}
  if(lamp)craft.bracketLamp(M,x+R+.62,h*1.06)
 },
 corbeau(M,x,y,out,h,l,c){
  const n=5,P=[[0,0],[-out,0],[-out,-.055]];for(let i=1;i<=n;i++){const v=PI/2*i/n;P.push([-out+(out-.035)*sin(v),-.055-(h-.10)*(1-cos(v))])}P.push([-.035,-h],[0,-h-.03])
  for(const s of [-1,1])craft.face(M,P.map(([z,u])=>[x+s*l/2,y+u,z]),[s,0,0],c,3,P.map(([z,u])=>mix(.70,1,clamp(1+u/h))))
  for(let i=1;i<P.length-1;i++){const [z0,u0]=P[i],[z1,u1]=P[i+1],L=hypot(z1-z0,u1-u0)||1;craft.face(M,[[x-l/2,y+u0,z0],[x+l/2,y+u0,z0],[x+l/2,y+u1,z1],[x-l/2,y+u1,z1]],[0,-(z1-z0)/L,(u1-u0)/L],mixColor(c,0xffffff,.05),3,[.94,.94,.86,.86])}
 },
 slope(M,w,d,h,c){
  const n=3;M.color(c);const first=M.n
  for(let j=0;j<=n;j++)for(let i=0;i<=1;i++){const t=j/n;M.vert(w/2-w*i,h*(1-t)*(1-.2*t)-h*.5,d*.42-d*t,0,d,-h,w*i,d*t*1.1,4,0,0,1-.12*(1-t))}
  for(let j=0;j<n;j++){const a=first+j*2;M.tri(a,a+2,a+1);M.tri(a+1,a+2,a+3)}
  M.box(0,-h*.54,-d*.56,w+.04,.09,.07,oak,3);for(const s of [-1,1])M.box(s*w/2,-.085,-.08,.06,.1,d*1.04,oak,3,{rx:-atan2(h,d)*.92})
 },
 lampBody(M,x,y,z,s=1){
  M.at(x,y,z,0,()=>{
   M.lathe(0,0,0,[[.055,-.2],[.12,-.17],[.13,-.14]],iron,0,6);M.lathe(0,0,0,[[.105,-.14],[.145,.12]],0xffdf9a,0,6,{glow:1.25})
   for(let i=0;i<6;i++){const h=tau*i/6;M.box(sin(h)*.127,-.01,-cos(h)*.127,.02,.27,.02,iron,0,{rz:-sin(h)*.13,rx:-cos(h)*.13})}
   M.lathe(0,0,0,[[.18,.12],[.17,.15],[.05,.26],[.028,.31],[0,.36]],iron,0,6)
  },{s});const p=M.point(x,y,z);lamps.push([p.x,p.y,p.z])
 },
 bracketLamp(M,x,y,out=.42){
  M.box(x,y+.02,-.03,.09,.3,.06,iron,0,{skip:'b'});M.box(x,y+.13,-out/2,.035,.035,out,iron,0,{skip:'b'});M.box(x,y-.02,-out*.38,.026,.026,out*.7,iron,0,{rx:-.62})
  M.cyl(x,y+.06,-out,.01,.01,.14,iron,0,5);craft.lampBody(M,x,y-.27,-out,.9)
 },
 sign(M,x,y,out,draw){
  M.box(x,y+.42,-out*.55,.05,.05,out*1.1,iron,0);M.box(x,y+.24,-out*.3,.03,.03,out*.68,iron,0,{rx:-.66});M.ball(x,y+.42,-out*1.12,.05,.05,.05,brass,0,6)
  for(const s of [-1,1])M.cyl(x,y+.3,-out*.62+s*.24,.012,.012,.22,iron,0,4)
  M.at(x,y-.14,-out*.62,PI/2,()=>{M.cyl(0,0,0,.42,.42,.075,oak,3,18,{rx:PI/2});for(const s of [-1,1])M.at(0,0,0,s>0?0:PI,()=>{M.cyl(0,0,-.045,.36,.36,.02,0xf6e6c4,1,18,{rx:PI/2});M.at(0,0,-.062,0,()=>draw(M))})})
 },
 roofHeight:(t,h,k)=>h*(1-t)*(1-k*t),
 roof(M,w,d,h,c,r,{over=.42,front=.42,back=.3,k=.36,sag=.07,n=6,trim=oak,caps=true}={}){
  const W=w/2+over,t0=(w/2)/W,drop=craft.roofHeight(t0,h,k)-.07,L=d+front+back,m=4,Y=(t,q)=>craft.roofHeight(t,h,k)-drop-sag*sin(PI*q)*(1-t)
  for(const s of [-1,1]){
   for(const under of [0,1]){
    M.color(under?0x4a3026:c);const first=M.n;let run=0
    for(let j=0;j<=n;j++){
     const t=j/n;if(j)run+=hypot(W/n,craft.roofHeight(t,h,k)-craft.roofHeight((j-1)/n,h,k))
     const slope=h*(-1-k+2*k*t),nx=-slope*s,ny=W
     for(let i=0;i<=m;i++){const q=i/m;M.vert(s*W*t,Y(t,q)-(under?.1:0),-front+L*q-d/2+0*d,under?-nx:nx,under?-ny:ny,(q-.5)*.12*(under?0:1),-front+L*q,run,under?3:4,0,0,under?.8:r(.9,1.06)*(j===0?.9:1))}
    }
    for(let j=0;j<n;j++)for(let i=0;i<m;i++){const a=first+j*(m+1)+i,b=a+m+1;(s>0)!==!!under?(M.tri(a,a+1,b),M.tri(a+1,b+1,b)):(M.tri(a,b,a+1),M.tri(a+1,b,b+1))}
   }
   M.box(s*(W+.0),Y(1,0)-.05,(back-front)/2,.05,.1,L,c,4)
   for(const z of [-front-d/2,d/2+back])for(let j=0;j<n;j++){const a=j/n,b=(j+1)/n,x0=s*W*a,x1=s*W*b,y0=Y(a,0),y1=Y(b,0);M.box((x0+x1)/2,(y0+y1)/2-.055,z,hypot(x1-x0,y1-y0)+.03,.2,s<0?.082:.07,trim,3,{rz:atan2(y1-y0,x1-x0)+(s<0?PI:0)})}
  }
  const top=Y(0,0);if(caps){const count=Math.round(L/.42);for(let i=0;i<count;i++){const q=(i+.5)/count;M.cyl(0,Y(0,q)+.015,-front-d/2+L*q,.135,.115,L/count*1.12,c,0,7,{rx:PI/2,open:true})}}
  M.lathe(0,top,-front-d/2-.01,[[.05,-.12],[.09,.05],[.05,.16],[.075,.24],[0,.42]],trim,3,7)
  return {top,drop,W,at:(t,q=0)=>Y(t,q)}
 },
 gableWall(M,w,h,roof,z,c,layer,face=-1){
  M.color(c);const n=10,first=M.n
  for(let i=0;i<=n;i++){const x=-w/2+w*i/n,y=max(0,roof.at(abs(x)/roof.W)-.06);for(const v of [0,1])M.vert(x,v*y,z,0,0,face,x,v*y,layer,0,0,v?.8:1)}
  for(let i=0;i<n;i++){const a=first+i*2;face<0?(M.tri(a,a+1,a+2),M.tri(a+2,a+1,a+3)):(M.tri(a,a+2,a+1),M.tri(a+2,a+3,a+1))}
 },
 chimney(M,x,y,z,h,r,c=0xa55f45){
  M.box(x,y+h/2,z,.56,h,.5,c,7);M.box(x,y+h-.12,z,.7,.12,.64,0xc9a888,2);M.box(x,y+h+.02,z,.64,.1,.58,0x8a5140,7)
  for(const s of [-1,1])M.lathe(x+s*.13,y+h+.06,z,[[.1,0],[.085,.2],[.11,.24],[.1,.27]],0xb9603c,0,8)
  const p=M.point(x,y+h+.3,z);chimneys.push([p.x,p.y,p.z])
 },
 dormer(M,x,y,z,w,r,c,wall,frame,box){
  M.at(x,y,z,0,()=>{
   M.box(0,.55,.6,w,1.1,1.5,wall,1,{skip:'b'});for(const s of [-1,1])M.box(s*(w/2-.05),.55,-.16,.11,1.12,.05,frame,3,{skip:'b'})
   M.at(0,0,-.15,0,()=>craft.window(M,0,.6,w*.5,.68,r,{frame,box,cols:2,rows:2}));M.at(0,1.1,.5,0,()=>{const q=craft.roof(M,w,1.5,.72,c,r,{over:.2,front:.24,back:.0,n:4,trim:frame,sag:0,caps:true});craft.gableWall(M,w,.7,q,-.76,wall,1)})
  })
 },
 turret(M,x,y,z,R,h,r,c,wall,frame){
  M.at(x,0,z,0,()=>{
   M.lathe(0,y,0,[[.06,-1.15],[.2,-1.05],[R*.62,-.5],[R*.9,-.12],[R+.07,-.05],[R+.07,.04]],limestone,2,14)
   M.lathe(0,y,0,[[R,0],[R,h]],wall,1,14,{fade:.95});for(let i=0;i<7;i++){const a=PI*2*i/7+.2;M.box(sin(a)*R,y+h/2,-cos(a)*R,.1,h,.08,frame,3,{ry:-a})}
   for(const v of [.03,h*.42,h-.05])M.lathe(0,y+v,0,[[R+.035,-.05],[R+.05,0],[R+.035,.05]],frame,3,14)
   for(const a of [-.62,.28,1.2])M.at(sin(a)*(R+.01),y+h*.68,-cos(a)*(R+.01),-a,()=>craft.window(M,0,0,.3,.62,r,{frame,cols:1,rows:3,sill:false}))
   const H=R*2.9;M.lathe(0,y+h,0,[[R+.34,-.1],[R+.2,.05],[R*.86,H*.2],[R*.55,H*.46],[R*.24,H*.76],[.05,H]],c,4,16);M.lathe(0,y+h,0,[[R,-.02],[R+.33,-.11]],0x4a3026,3,16)
   M.lathe(0,y+h+H,0,[[.05,-.08],[.09,.05],[.04,.14],[.06,.24],[0,.5]],brass,0,7);M.cyl(0,y+h+H+.7,0,.014,.014,.6,iron,0,5)
   M.sheet([[0,y+h+H+.98,0,0],[.72,y+h+H+.86,0,.07],[.72,y+h+H+.7,0,.07],[0,y+h+H+.66,0,0]],pick(palette.volet,x*7|0),9)
  })
 },
 ivy(M,x,y,w,h,r,bloom=null){
  if(R.software)return
  for(let i=0;i<w*h*15;i++){
   const v=r(),X=x+(r()-.5)*w*(1-.45*v)+.25*sin(v*7+x),Y=y+v*h,s=r(.09,.17),a=r(tau),b=r(-.5,.5),q=[]
   for(let k=0;k<4;k++){const t=a+k*PI/2,L=k%2?s*.52:s;q.push([X+cos(t)*L,Y+sin(t)*L,-.05-r(.02,.1)-(k===0?s*.4:0),.008,k===2?.72:1])}
   M.sheet(q,bloom&&r()<.13?bloom:r()<.5?0x5c8a3c:r()<.6?0x7dab49:0x466f35,6,{single:true})
  }
 },
 frames(M,W,y,H,r,{wood,shutter,flower,style=0,open=null}){
  const bays=max(3,Math.round(W/1.32)),b=W/bays,mid=y+.88,Z=-.035
  const wins=open||({3:style%2?[1]:[0,2],4:style%2?[1,2]:[0,3],5:[0,2,4],6:[0,2,3,5]})[bays]||[1]
  for(let i=0;i<=bays;i++)M.box(-W/2+i*b+(i===0?.08:i===bays?-.08:0),y+H/2,Z,i%bays?.13:.18,H,.09,wood,3,{skip:'btu',dim:.8})
  for(const [Y,t] of [[y+.07,.15],[mid,.11],[y+H-.07,.15]])M.box(0,Y,Z-.006,W+.03,t,.1,wood,3,{skip:'b'})
  const brace=(x0,y0,x1,y1,t=.1)=>M.box((x0+x1)/2,(y0+y1)/2,Z+(x1<x0?.016:.006),t,hypot(x1-x0,y1-y0),.08,wood,3,{rz:-atan2(x1-x0,y1-y0),skip:'btu'})
  for(let i=0;i<bays;i++){
   const x0=-W/2+i*b+.07,x1=x0+b-.14,cx=(x0+x1)/2,lo=y+.14,hi=mid-.05,top=y+H-.14
   if(wins.includes(i)){
    if((style+i)%3===0){brace(x0,lo,x1,hi,.085);brace(x1,lo,x0,hi,.085)}else if((style+i)%3===1)for(let k=1;k<4;k++)M.box(x0+(x1-x0)*k/4,(lo+hi)/2,Z+.006,.07,hi-lo,.08,wood,3,{skip:'btu'});else{brace(cx,lo,x0,hi,.085);brace(cx,lo,x1,hi,.085)}
    craft.window(M,cx,(mid+top)/2+.05,min(.86,b*.62),top-mid-.34,r,{frame:wood,shutter:b>1.5?shutter:null,box:flower!==null&&r()<.8?flower:null,lit:r()<.72})
   }else{
    const flip=i<bays/2?1:-1
    if(style%4===0){brace(flip>0?x0:x1,mid+.06,flip>0?x1:x0,top);brace(flip>0?x1:x0,lo,flip>0?x0:x1,hi)}
    else if(style%4===1){brace(x0,mid+.06,x1,top);brace(x1,mid+.06,x0,top);brace(cx,lo,cx,hi)}
    else if(style%4===2){brace(cx,mid+.06,x0,top);brace(cx,mid+.06,x1,top);brace(cx,hi,x0,lo);brace(cx,hi,x1,lo)}
    else{for(const u of [.33,.66])brace(x0+(x1-x0)*u,mid+.05,x0+(x1-x0)*u,top,.08);brace(flip>0?x0:x1,hi,flip>0?x1:x0,lo)}
   }
  }
 }
}
function buildHouse(M,o={}){
 const {seed=1,w=5,d=5,floors=2,plan='pignon',shop=false}=o,r=dice(seed),wall=o.wall??pick(palette.mur,seed*3+1),wood=o.wood??pick(palette.bois,seed),tile=o.tile??pick(palette.toit,seed*5+2)
 const shutter=o.shutter===undefined?pick(palette.volet,seed*2+1):o.shutter,flower=o.flower===undefined?(r()<.75?pick(palette.fleur,seed):null):o.flower,base=o.base??['pierre','enduit','brique'][seed%3],low=shop?3.25:2.95,up=2.5,jut=.24
 const sec=M.sec;M.sec=false
 const from=M.n,stone=base==='brique'?0xb56a4c:base==='pierre'?0xcbb496:0xe6cfa8,layer=grain[base]
 const pris=.05,mur0=floors>1?low+pris:low;if(o.creux)craft.ouvroir(M,w,d,mur0,stone,layer,floors>1?.62:.8,o.creux)
 else{const S=.5+(seed%7)*.006;M.box(0,S/2,d/2,w+.16,S,d+.16,0xa99078,2,{fade:.62});M.box(0,mur0/2,d/2,w,mur0,d,stone,layer,{fade:.86,dim:floors>1?.62:.8,skip:floors>1?'ut':'u'})}
 for(const s of [-1,1])for(let j=0;j<7;j++)M.box(s*(w/2-.13+(j%2)*.03),.5+(low-.55)*(j+.5)/7+seed*7%5*.016,-.005,.3+(j%2)*.14,(low-.55)/7-.02,.1,limestone,2)
 if(!shop){
  const side=o.side??(seed%2?1:-1),dw=1.02,X=side*w*.22
  if(o.creux)craft.seuil(M,X,1.24,2.45,o);else craft.door(M,X,dw,2.16,o.door??pick(palette.volet,seed*3),r,{arch:seed%3!==1,lamp:seed%2===0,canopy:seed%4===1&&o.haut!=='galerie'?tile:null})
  const wx=-side*w*.23,ww=min(1.25,w*.27);craft.window(M,wx,1.62,ww,1.06,r,{stone:true,cols:3,rows:3,shutter:w>4.7?shutter:null,box:flower,lit:seed%4!==2,arch:seed%5===0})
  if(o.barrel??seed%3===0){M.lathe(-side*(w/2-.42),0,-.42,[[.26,0],[.33,.2],[.35,.42],[.33,.64],[.27,.82]],0xa2683c,3,12);M.disc(-side*(w/2-.42),.81,-.42,.27,0x8a5530,11,12);for(const y of [.14,.66])M.lathe(-side*(w/2-.42),y,-.42,[[.335,-.035],[.345,0],[.335,.035]],iron,0,12)}
  else if(seed%3===1){for(const q of [0,.42]){M.lathe(-side*(w/2-.36-q),0,-.34,[[.13,0],[.18,.26],[.2,.3]],0xb5623f,0,10);futaie.boule(M,-side*(w/2-.36-q),.43,-.34,.24,.26,.24,q?0x7aa648:0x5b8a40,8);for(let i=0;i<6;i++)M.ball(-side*(w/2-.36-q)+r(-.13,.13),.52+r(.04,.14),-.34-r(.02,.15),.045,.045,.045,pick(palette.fleur,seed+i%2),0,5)}}
 }
 for(const s of o.cotes||[])M.at(s*(w/2+.005),0,d/2,-s*PI/2,()=>{for(const k of [-1,1])craft.window(M,k*d*.23,1.68,.86,1,dice(seed+k),{stone:true,shutter,box:k===s?flower:null})})
 if(o.dos)M.at(0,0,d+.005,PI,()=>{for(const k of [-1,1])craft.window(M,k*w*.23,1.68,.86,1,dice(seed+k),{stone:true,shutter})})
 if(o.haut&&typeof hauts11==='object'){const q=elever11(M,o,{w,d,low,floors,r,seed,wall,wood,tile,shutter,flower});if(o.ivy??seed%4===3)M.at(0,0,-.02,0,()=>craft.ivy(M,(seed%2?1:-1)*w*.41,.2,1.1,low-.3,r,seed%2?0xf3a6c0:null));M.glaze(from,(X,Y)=>mix(.68,1,ease(Y/1.1)));M.sec=sec;return q}
 let y=low,out=0
 for(let f=1;f<floors;f++){
  const before=out;out+=jut;const W=w+out*.7
  M.at(0,0,-before,0,()=>{const n=max(3,Math.round(W/1.3));for(let i=0;i<=n;i++){const X=-w/2+.12+i*(w-.24)/n;M.box(X,y-.1,-jut*.55,.14,.2,jut+.22,wood,3,{skip:'t'});craft.corbeau(M,X,y-.19,jut+.05,.42,.105,wood)}})
  {const H=.212+(seed%5)*.006,Y=y-.012+H/2;M.box(0,Y,.12-out,W+.1,H,.30,wood,3);M.box(0,Y,d-.08,W+.1,H,.22,wood,3,{skip:'f'});for(const s of [-1,1])M.box(s*(W/2-.06),Y,(d-out)/2+.05,.22,H,d+out-.4,wood,3,{skip:'fbt'})}
  M.box(0,y+.10,(d-out)/2,W-.03,.16,d+out-.03,wood,3,{skip:'fblru'})
  M.box(0,y+.18+(up+pris)/2,d/2-out/2,W,up+pris,d+out,wall,1,{fade:.96,dim:f===floors-1?.74:.64,skip:'ut'})
  M.at(0,0,-out,0,()=>craft.frames(M,W,y+.2,up-.02,r,{wood,shutter,flower,style:seed+f}))
  for(const s of [-1,1])if(o.cotes?.includes(s))M.at(s*(W/2+.01),0,(d-out)/2,-s*PI/2,()=>craft.frames(M,d+out,y+.2,up-.02,dice(seed*31+f*7+s),{wood,shutter,flower:f===1?flower:null,style:seed+f+1}));else{for(const z of [.1,(d-out)/2,d-.15])M.box(s*(W/2+.02),y+up/2+.18,z,.08,up,.14,wood,3,{skip:s>0?'lt':'rt'});M.box(s*(W/2+.02),y+1.1,d/2-out/2,.1,.12,d+out,wood,3,{skip:s>0?'l':'r'})}
  if(o.dos)M.at(0,0,d+.01,PI,()=>craft.frames(M,W,y+.2,up-.02,dice(seed*37+f),{wood,shutter,flower:null,style:seed+f+2}))
  y+=up+.2
 }
 const W=w+out*.7,D=d+out
 let ridge
 if(plan==='pignon'){
  const h=o.rise??(2.1+w*.3)
  M.at(0,y,D/2-out,0,()=>{
   const q=craft.roof(M,W,D,h,tile,r,{trim:wood,n:o.pans??6});ridge=y+q.top
   craft.gableWall(M,W,h,q,-D/2+.02,wall,1);craft.gableWall(M,W,h,q,D/2-.02,wall,1,1)
   M.at(0,0,-D/2+.02,0,()=>{
    const Y=q.at(0)-.3,x1=W*.24;M.box(0,.07,-.035,W,.14,.09,wood,3,{skip:'b'});M.box(0,Y/2,-.035,.13,Y,.08,wood,3,{skip:'b'})
    for(const s of [-1,1]){const yy=q.at(x1/q.W)-.1;M.box(s*x1,yy/2,-.035,.11,yy,.08,wood,3,{skip:'b'});M.box(s*x1*.5,Y*.3,-.03,.09,hypot(x1,Y*.5),.07,wood,3,{rz:s*atan2(x1,Y*.5),skip:'b'})}
    M.box(0,Y*.52,-.04,W*.46,.12,.09,wood,3,{skip:'b'})
    if(seed%3===0)craft.window(M,0,Y*.27+.05,.62,.66,r,{frame:wood,arch:true,rows:2,box:null});else{M.cyl(0,Y*.27+.05,-.055,.36,.36,.06,wood,3,16,{rx:PI/2});M.cyl(0,Y*.27+.05,-.07,.27,.27,.05,0x6f7d92,0,16,{rx:PI/2,glow:1});M.box(0,Y*.27+.05,-.095,.035,.54,.03,wood,3);M.box(0,Y*.27+.05,-.095,.54,.035,.03,wood,3)}
   })
   if(o.hoist??seed%5===0){M.box(0,q.at(0)-.42,-D/2-.65,.14,.16,1.1,wood,3);M.cyl(0,q.at(0)-.6,-D/2-1.1,.09,.09,.06,iron,0,8,{rz:PI/2});M.cyl(0,q.at(0)-1.3,-D/2-1.1,.012,.012,1.4,0xc9a56b,0,4)}
   craft.chimney(M,W*.23*(seed%2?1:-1),q.at(.42)-.3,D*.16,1.75,r)
  })
 }else{
  const h=o.rise??(1.9+D*.3)
  M.at(0,y,D/2-out,PI/2,()=>{const q=craft.roof(M,D,W,h,tile,r,{trim:wood,front:.34,back:.34});ridge=y+q.top;craft.gableWall(M,D,h,q,-W/2+.02,wall,1);craft.gableWall(M,D,h,q,W/2-.02,wall,1,1);o.q=q})
  const q=o.q,n=w>5.6?2:1,t=.58,zz=-out+D/2-q.W*t,yy=y+q.at(t)-.08
  for(let i=0;i<n;i++)craft.dormer(M,n===1?0:(i?1:-1)*w*.24,yy,zz-.32,1.12,r,tile,wall,wood,flower)
  craft.chimney(M,W*.36*(seed%2?1:-1),y+q.at(.2)-.35,D*.5-out+.5,1.6,r)
 }
 if(o.turret){const s=o.turret;craft.turret(M,s*(w/2-.1),low+1.05,-.05,.74,(floors-1)*(up+.2)-.35,r,tile,wall,wood)}
 if(o.ivy??seed%4===3)M.at(0,0,-.02,0,()=>craft.ivy(M,(seed%2?1:-1)*w*.41,.2,1.1,low+(floors>1?1.9:.4),r,seed%2?0xf3a6c0:null))
 M.glaze(from,(X,Y)=>mix(.68,1,ease(Y/1.1)));M.sec=sec
 return {ridge,eave:y,W,out}
}
//@@ planches.js
'use strict'
const planches={fil:null,n:0,attente:new Map(),dehors:0,ici:0}
{
 const P=planches
 const quitter=()=>{P.fil?.terminate?.();P.fil=false;const L=[...P.attente.values()];P.attente.clear();for(const ok of L)ok(null)}
 const ouvrir=()=>{
  if(P.fil!==null)return P.fil;P.fil=false
  if(typeof Worker==='function'&&typeof OffscreenCanvas==='function'&&typeof URL==='function'&&document.baseURI)try{
   const f=new Worker('lecteur.js?v=65');f.onmessage=e=>{const {k,data,clarte}=e.data,ok=P.attente.get(k);P.attente.delete(k);ok?.(data?{data,clarte}:null)}
   f.onerror=quitter;P.fil=f
  }catch{}
  return P.fil
 }
 const ailleurs=(src,N)=>new Promise(ok=>{const f=ouvrir();if(!f){ok(null);return}const k=++P.n;P.attente.set(k,ok);f.postMessage({k,src:new URL(src,document.baseURI).href,N});later(()=>{if(P.attente.has(k))quitter()},12e3)})
 let toile=null,tour=Promise.resolve(),lues=0
 const ici=(src,N)=>{lues++;const r=tour.then(()=>lire(src,N));tour=r.then(()=>{lues--},()=>{lues--});return r}
 const lire=(src,N)=>new Promise((ok,non)=>{const img=new Image();img.onerror=non;img.onload=()=>{
  const W=N+32,data=new Uint8Array(N*N*4);let q=0,s=0,g;try{if(!toile){toile=document.createElement('canvas').getContext('2d',{willReadFrequently:true});toile.canvas.width=toile.canvas.height=2*N+64}g=toile;g.drawImage(img,0,0)}catch(e){non(e);return}
  const quart=()=>{const px=g.getImageData(16+(q%2)*W,16+(q>>1)*W,N,N).data;for(let i=0;i<N*N;i++){const v=px[i*4];data[i*4+q]=v;if(!q)s+=v}if(++q<4)later(quart,12);else ok({data,clarte:s/N/N/255})};quart()};img.src=src})
 const verser=({t,fichiers,o:{vue,fini,repos=8}},neuf)=>{
  const I=t.image,N=I.width;let main=true,suite=new Promise(ok=>{const pret=()=>typeof aisance==='object'||pageLue()?ok():later(pret,40);pret()})
  fichiers.forEach((src,k)=>{suite=suite.then(()=>ailleurs(src,N)).then(r=>{if(r)P.dehors++;else P.ici++;return r||ici(src,N)}).then(({data,clarte})=>new Promise(ok=>later(()=>{
   if(typeof aisance!=='object'||!aisance.verser?.(t,k,data,!neuf&&!k)){main=false;(I.data??=new Uint8Array(N*N*4*I.depth)).set(data,k*N*N*4)}
   if(P.fil&&data.byteLength===data.buffer.byteLength)P.fil.postMessage({rendu:data.buffer},[data.buffer])
   if(neuf)vue?.(k,clarte);if(k===fichiers.length-1){if(!main)t.needsUpdate=true;fini?.()}ok()},repos)))})
  return suite.then(()=>{if(toile&&!lues&&!P.attente.size)toile.canvas.width=toile.canvas.height=1,toile=null},()=>{})
 }
 P.piles=[];P.enRoute=0
 P.pile=(t,fichiers,o)=>{const q={t,fichiers,o};P.piles.push(q);return q.suite=verser(q,true)}
 P.relire=()=>Promise.all(P.piles.map(q=>{q.o.avant?.();P.enRoute++;return q.suite=q.suite.then(()=>verser(q,false)).then(()=>{P.enRoute--})}))
 P.image=(N,n,finesse)=>{const t=new T.DataArrayTexture(null,N,N,n);t.format=T.RGBAFormat;t.type=T.UnsignedByteType;t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=min(finesse,R.capabilities.getMaxAnisotropy());return t}
}
//@@ essences.js
'use strict'
const essences={noms:['chene','pin','bout','ecorce','ecaille','masse','rameau'],px:768,image:null,reste:7,feuillages:[],glsl:{}}
Object.assign(airs,{uEssences:{value:null},uPret:{value:0},uMoyB:{value:[.5,.5,.5,.4,.4,.4,.4]},uJour:{value:V(-.6,.6,.5).normalize()}})
const finis=new Map(),finiDe=c=>{let f=finis.get(c);if(f===undefined){const o={};tmpTeinte.setHex(c).getHSL(o,T.SRGBColorSpace);f=o.h>.02&&o.h<.135&&o.s>.1&&o.s<.72&&o.l<.8&&!(o.s>.6&&o.l>.45)?(o.l>.42?0:2):1;finis.set(c,f)}return f},tmpTeinte=new T.Color()
essences.plat=R.plat18??'flat ';essences.lire=q=>essences.plat?q:`floor(${q}+.5)`
essences.glsl.sommet=`${essences.plat}varying vec3 vCodeL;varying vec4 vPiece;
 #define vCode vCodeL
 void piece(){float k=floor(uvw.z+.5),code=floor((uvw.z-k+.45)/.9*512.),n=mod(code,128.);vCode=vec3(k,floor(code/128.),n);vPiece=vec4(uvw.xy*(k==11.?2.2:k==6.?1.25:k==3.||k==13.||k==7.?1.5:k==1.||k==17.?3.:k==2.?2.3:k==4.?1.9:k==9.?.55:k==10.?3.6:1.),0.,0.);
  if(fx.x<0.){float q=-fx.x-1.;float a=floor(q/4096.);if(a>=2048.){a-=2048.;vCode.z+=128.;}vPiece.zw=vec2(a/64.,mod(q,4096.)/512.);if(k==3.||k==11.||k>12.5)vPiece.xy-=vec2(fract(n*.618034),fract(n*.414214))*3.;}
  #ifdef USE_INSTANCING
  float seul=step(127.5,vCode.z);vCode.z=mod(vCode.z-128.*seul+float(gl_InstanceID)*37.,128.)+128.*seul; // douze tonneaux d'un même moule, douze bois différents
  #endif
 }`
essences.glsl.tete=`uniform sampler2DArray uEssences;uniform float uPret,uMoyB[7];uniform vec3 uJour;${essences.plat}varying vec3 vCodeL;varying vec4 vPiece;float lustre=0.,mince=0.;
 #define vCode ${essences.lire('vCodeL')}
 vec3 alea3(float n){return fract(sin(vec3(n*12.9898+1.7,n*78.233+4.1,n*39.425+2.3))*vec3(4375.5453,2463.6345,1573.7431));}
 // p : place depuis le milieu de la pièce, en mètres ; d : ses demi-dimensions (0 : inconnues) ; g : trois hasards ; f : 0 pin, 1 peint, 2 chêne, 3 gris.
 vec4 ligneux(vec2 p,vec2 d,vec2 px,vec2 py,vec3 g,float f,vec3 teinte,float joint,bool cloue){
  const vec2 M=vec2(2.2,.62);float n=f<.5?1.:0.,pas=max(length(px),length(py)),s=g.z>.5?-1.:1.;vec2 uv=p/M+g.xy*vec2(3.1,5.7);uv.y=s*uv.y+.075*sin(uv.x*2.9+g.z*6.3);
  vec4 q=textureGrad(uEssences,vec3(uv,n),px/M,py/M);float lum=q.r/uMoyB[int(n)],net=1.-smoothstep(.006,.024,pas),net2=1.-smoothstep(.0016,.0046,pas),bord=9.; // net2 : sous trois points de large, un creux hacherait l’arête
  if(d.y>0.){vec2 e=d-abs(p);bord=min(e.x,e.y);}
  vec3 c=teinte*mix(.80,1.17,g.x)*mix(vec3(1.08,.99,.88),vec3(.95,1.,1.08),g.y);float h=q.a*.40*(1.-.7*smoothstep(.004,.016,pas)),use=(1.-smoothstep(.001,.018,bord+(q.a-.62)*.045))*net;
  if(f==1.){ // peint : la couleur couvre le fil, s'écaille aux arêtes et le long des fentes
   float ecaille=smoothstep(.60,.72,use*.55+q.b*.52+(lum-1.)*.35-.06+q.g*.4);c=teinte*mix(.90,1.09,g.x)*(1.+.30*(lum-1.));c=mix(c,vec3(.30,.19,.105)*lum*mix(.8,1.2,g.y),ecaille*.86);h=h*.6-ecaille*.10;lustre=.42*(1.-ecaille);
  }else{
   c*=pow(lum,f==3.?1.25:f<.5?1.05:1.4)*mix(vec3(1.06,1.03,.97),vec3(.90,.83,.76),q.b*q.b);if(f<.5)c=mix(c,c*vec3(1.05,.78,.58),smoothstep(.55,.95,q.b)*.7);
   if(f==3.){float l=dot(c,vec3(.30,.56,.14));c=mix(c,l*vec3(1.30,1.27,1.21)+.012,.50+.28*g.y);c*=1.-.55*q.g;h-=q.g*.22;c=mix(c,vec3(.33,.36,.20)*lum,smoothstep(.62,.86,q.b+.25*g.z)*.35);}
   lustre=f==3.?.04:.34;c=mix(c,c*1.42+.018,use*(f==3.?.75:.62));
  }
  h-=(1.-smoothstep(0.,.011,bord))*.50*net2;
  // clous à deux par bout de planche, cheville au bout des chevrons
  if(cloue&&d.x>.24&&d.y>.036&&d.y<.26&&pas<.014){vec2 e=vec2(d.x-min(.06,d.x*.2)-abs(p.x),d.y>.066?abs(p.y)-d.y*.54:p.y);float r=length(e),k=1.-smoothstep(.006,.013,pas);
   if(f>1.5&&d.y<.1){float t=smoothstep(.0175,.014,r)*k,o=smoothstep(.0045,.0015,abs(r-.0165))*k;c=mix(c,c*1.28+.01,t);c*=1.-.62*o;h+=t*.10-o*.3;}
   else{float t=smoothstep(.0112,.0082,r)*k;c*=1.-.34*k*exp(-r*r*2300.);c=mix(c,vec3(.052,.048,.056),t*.94);h+=t*.35*(1.-r*r*6000.);lustre=mix(lustre,.55,t);}}
  if(joint>0.){float w=max(.0058,pas*.85),j=(1.-smoothstep(w*.18,w,d.y-abs(p.y)))*min(1.,.0085/w+.12);j=max(j,(1.-smoothstep(w*.18,w,d.x-abs(p.x)))*min(1.,.0085/w+.12)*step(.01,joint));c*=1.-.80*j;h-=j*.75*net2;lustre*=1.-j;}
  return vec4(c,h);}
 // Le bout scié : cernes autour du cœur, fentes qui rayonnent.
 vec4 enBout(vec2 p,vec2 d,vec3 g,float f,vec3 teinte){
  float R=max(max(d.x,d.y),.02),rond=1.-smoothstep(.0,.25,abs(d.x-d.y)/R),k=mix(1./.70,1./(2.25*R),rond);vec2 gx=dFdx(p)*k,gy=dFdy(p)*k,uv=p*k+.5+(g.xy-.5)*mix(.62,.12,rond);uv=abs(fract(uv*.5)*2.-1.);vec4 q=textureGrad(uEssences,vec3(uv,2.),gx,gy);
  float lum=q.r/uMoyB[2],pas=length(gx)/k,b=min(d.x-abs(p.x),d.y-abs(p.y));vec3 c=teinte*mix(.84,1.1,g.x)*pow(lum,1.3)*mix(vec3(.92,.86,.80),vec3(1.10,1.05,.96),q.b);if(f==3.)c=mix(c,vec3(dot(c,vec3(.33)))*1.22,.55);if(f==1.)c=mix(c,vec3(.36,.24,.14)*lum,.6);
  c*=1.+.35*(1.-smoothstep(.0,.014,b))*(1.-smoothstep(.006,.024,pas));lustre=.05;return vec4(c*.90,q.a*.5);}
 // Tout ce qui est de bois, d'écorce ou de feuilles : change la teinte, rend le relief. nM : normale dans le monde ; y : hauteur.
 float essence(inout vec3 teinte,vec3 nM,float y){
  float k=vCode.x,f=vCode.y;vec2 L=vPiece.xy,D=vPiece.zw,px=dFdx(L),py=dFdy(L);vec3 c=teinte;vec4 r;
  bool cloue=vCode.z<127.5;
  if(k==3.&&D.y<.19){vec3 g=alea3(vCode.z+3.);r=ligneux(L,D,px,py,g,f,c,0.,cloue);}
  else if(k==3.||k==11.){ // un panneau se divise en planches entières, chacune sa teinte et ses bouts
   float n=D.y>0.?max(1.,floor(D.y*2./.24+.5)):0.,l=n>0.?D.y*2./n:.262,q=L.y+D.y,i=floor(q/l);vec3 g=alea3(i*7.+vCode.z*3.+11.);vec2 p=vec2(L.x,q-(i+.5)*l),d=vec2(D.x,l*.5);
   if(D.x<=0.||D.x>1.05&&k==11.){float lon=mix(1.6,2.8,g.x),x=L.x+g.y*lon+40.*lon,m=floor(x/lon);p.x=x-(m+.5)*lon;d.x=lon*.5;g=alea3(i*7.+m*31.+vCode.z*3.+17.);}
   r=ligneux(p,d,px,py,g,f,c,1.,cloue);}
  else if(k==13.){vec3 g=alea3(vCode.z+3.);r=enBout(L,D,g,f,c);}
  else if(k==6.){ // feuilles serrées : chacune son vert, le creux sombre, le dessus clair
   vec4 q=texture(uEssences,vec3(L/1.15,5.));float creux=smoothstep(.10,.80,q.a);r.rgb=c*mix(vec3(.84,.95,.70),vec3(1.20,1.10,.84),q.b)*mix(.40,1.22,creux)*pow(q.r/uMoyB[5],.62);r.a=q.a*1.25;mince=.55*creux;}
  else{ // écorces : mousse au nord, au pied et aux fourches
   vec4 q;if(k==16.){q=texture(uEssences,vec3(L/vec2(1.05,.5),0.));vec4 e=texture(uEssences,vec3(L/vec2(1.5,2.2),3.));float raye=smoothstep(.95,.62,q.r/uMoyB[0]),pied=exp(-L.y*2.2);r.rgb=c*mix(.90,1.08,e.b);r.rgb=mix(r.rgb,vec3(.060,.052,.050),clamp(raye*.85+smoothstep(.55,.2,e.a)*(pied*1.4+smoothstep(.6,.9,e.g)*.8),0.,.92));q=vec4(q.r,e.g,q.b,q.a*.35+e.a*pied);}
   else{q=texture(uEssences,vec3(L/vec2(1.5,2.2),k-11.));r.rgb=c*pow(q.r/uMoyB[int(k)-11],1.35)*mix(vec3(1.06,.98,.90),vec3(.93,1.,1.06),q.b);}
   vec2 nord=-normalize(uJour.xz);float m=smoothstep(.42,.80,dot(nM.xz,nord)*.42+q.g*.34+exp(-max(L.y,0.)*1.5)*.30+max(0.,nM.y)*.30);r.rgb=mix(r.rgb,vec3(.150,.225,.045)*(.45+q.r*1.5)*min(1.,dot(c,vec3(3.2))),m*(k==16.?.45:.80));r.a=q.a*(k==16.?.7:1.5)+m*.25;lustre=.03;}
  if(k==6.||k>13.5)r.a*=1.-.8*smoothstep(.0032,.012,max(length(px),length(py))); // de loin, un relief plus fin que l'image la hacherait
  // Le dessous boit l'humidité, le pied des pièces dressées aussi.
  if(k<6.5&&k!=6.||k==11.||k==13.){float bas=smoothstep(-.35,-.95,nM.y),pied=smoothstep(.46,.0,y)*step(-.1,y)*(1.-smoothstep(.3,.8,nM.y));r.rgb*=(1.-.34*bas)*mix(vec3(1.),vec3(.56,.54,.52),pied*.75);lustre*=1.-.7*pied;}
  teinte=r.rgb;return r.a;}`
essences.glsl.teinte=`vec4 weave;bool ess=uPret>.5&&(vCode.x==3.||vCode.x==6.||vCode.x==11.||vCode.x>12.5);
 if(ess){weave=vec4(.5,.5,.5,essence(diffuseColor.rgb,(vec4(normalize(vNormal),0.)*viewMatrix).xyz,vSol.y));}else{weave=texture(uLayers,vec3(vUvw.xy,vCode.x>12.5?3.:vCode.x));diffuseColor.rgb*=weave.rgb*2.;}`
essences.glsl.eclat=`if(lustre>.045||mince>.03){vec3 vers=normalize(vViewPosition),J=(viewMatrix*vec4(uJour,0.)).xyz;float teint=max(dot(diffuseColor.rgb,vec3(.3333))*.3183,.0015),direct=min(dot(reflectedLight.directDiffuse,vec3(.3333))/teint,6.);vec3 autour=reflectedLight.indirectDiffuse/max(diffuseColor.rgb*.3183,vec3(.0015));
  if(lustre>.045){float F=pow(1.-clamp(dot(normal,vers),0.,1.),4.);outgoingLight+=vec3(1.,.93,.80)*direct*lustre*(.030*pow(max(0.,dot(normal,normalize(vers+J))),26.)*3.+.02*F)+min(autour,vec3(4.))*lustre*.20*F;}
  if(mince>.03)outgoingLight+=diffuseColor.rgb*vec3(1.30,1.26,.42)*pow(max(0.,dot(-vers,J)),3.)*mince*min(dot(autour,vec3(.3333)),3.)*.62;}
 #include <opaque_fragment>`
essences.lire=()=>{
 const E=essences,t=E.image=planches.image(E.px,E.noms.length,8)
 return planches.pile(t,E.noms.map(nom=>'bois-'+nom+'.webp?v=65'),{avant(){airs.uPret.value=0},vue:(k,clarte)=>{airs.uMoyB.value[k]=max(.05,clarte);E.reste--},fini:()=>{airs.uEssences.value=t;airs.uPret.value=1;for(const m of E.feuillages)m.visible=true}})
}
//@@ parements.js
'use strict'
const parements={noms:['taille','brute','chaux','cuite','ardoise','toile','fer','souillure','foule','statue'],px:768,image:null,reste:10,glsl:{}}
Object.assign(airs,{uParois:{value:null},uPare:{value:0},uAbri:{get value(){return typeof lens==='object'&&lens.indoor?1:0}},uMoyP:{value:new Array(10).fill(.5)}})
parements.glsl.tete=`uniform sampler2DArray uParois;uniform float uPare,uAbri,uMoyP[10],uDusk,uNight;float poli=0.,vitre=1.,filtre=0.,creuxM=0.,moule=0.;vec3 reflet=vec3(1.),nMoule=vec3(0.,1.,0.);
 // Tirages au sort sans sinus : moins de calcul, et le même hasard sur toutes les cartes graphiques.
 float al(float n){n=fract(n*.1031+.137);n*=n+33.33;n*=n+n;return fract(n);}
 vec3 al3(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973)+vec3(.21,.37,.71));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
 vec4 grainde(int c,vec2 uv,float t,vec2 px,vec2 py){return textureGrad(uParois,vec3(uv,float(c)),px/t,py/t);}
 #ifndef GENS // les habitants et les bêtes n'ont ni mur ni toit : leur matière se compile sans
 // ---- L'appareil : un parement se partage en assises, chaque assise en blocs --------------------
 struct Bloc{vec2 p,d;vec3 g;float e,o;}; // place depuis le milieu du bloc, demi-dimensions, trois hasards, distance au joint, distance à l'arête de la pièce
 float lim(float i,float n,float s,float jeu){return i+(n<1e5&&(i<.5||i>n-.5)?0.:(al(i*1.7+s)-.5)*jeu);}
 float bout(float k,float m,float o,float t,float jeu){return m<1e5&&k<.5?o:m<1e5&&k>m+2.*o-.5?m+o:k+(al(k*2.3+t)-.5)*jeu;}
 // d : demi-dimensions du mur (0 : inconnues, l'appareil file) ; v : longueur et hauteur voulues d'un bloc ; jeu : inégalité ; r0 : arrondi des coins.
 Bloc partage(vec2 p,vec2 d,float s,vec2 v,vec2 jeu,float r0){
  Bloc b;float n=d.y>0.?max(1.,floor(d.y*2./v.y+.5)):1e6,h=d.y>0.?d.y*2./n:v.y,q=(p.y+d.y)/h,i=floor(q),a=lim(i,n,s,jeu.y),c=lim(i+1.,n,s,jeu.y);
  if(q<a){c=a;i-=1.;a=lim(i,n,s,jeu.y);}else if(q>c){a=c;i+=1.;c=lim(i+1.,n,s,jeu.y);}
  float l=v.x*mix(.80,1.28,al(i*3.1+s+7.)),m=d.x>0.?max(1.,floor(d.x*2./l+.5)):1e6,w=d.x>0.?d.x*2./m:l,o=d.x>0.?(m>1.5?.5*mod(i,2.):0.):al(i*5.3+s)*9.,x=(p.x+d.x)/w+o,k=floor(x),t=s+i*13.7,e=bout(k,m,o,t,jeu.x),f=bout(k+1.,m,o,t,jeu.x);
  if(x<e){f=e;k-=1.;e=bout(k,m,o,t,jeu.x);}else if(x>f){e=f;k+=1.;f=bout(k+1.,m,o,t,jeu.x);}
  b.d=.5*vec2((f-e)*w,(c-a)*h);b.p=vec2((x-e)*w,(q-a)*h)-b.d;b.g=al3(vec2(k+t*.37,i*1.9+s));// Pas de mortier sur les bords de la pièce : là, c'est une arête.
  bool B1=d.y>0.,B2=d.x>0.;vec2 g=vec2(min(B2&&k<.5?9.:b.d.x+b.p.x,B2&&k>m+2.*o-1.5?9.:b.d.x-b.p.x),min(B1&&i<.5?9.:b.d.y+b.p.y,B1&&i>n-1.5?9.:b.d.y-b.p.y));float r=min(r0,min(b.d.x,b.d.y)*.6);b.e=g.x<r&&g.y<r?r-length(r-g):min(g.x,g.y);b.o=B1&&B2?min(d.x-abs(p.x),d.y-abs(p.y)):9.;return b;}
 // f : 0 moellon à face éclatée, 1 pierre dressée au ciseau.
 vec4 pierre(vec2 L,vec2 D,vec2 px,vec2 py,float pas,float s,float f,vec3 teinte){
  bool dr=f>.5;float net=1.-smoothstep(.005,.020,pas),loin=1.-smoothstep(.10,.30,pas);vec2 v=dr?vec2(1.02,.465):vec2(.54,.31);if(D.x>0.&&D.x<.40&&D.y<.34)v=D*2.;
  Bloc b=partage(L,D,s,v,dr?vec2(.30,0.):vec2(.42,.34),dr?.012:.045);b.g=mix(vec3(.5),b.g,loin);
  vec2 sens=vec2(b.g.x>.5?1.:-1.,b.g.y>.5?1.:-1.);float moy=uMoyP[dr?0:1];vec4 q=vec4(moy,0.,.5,.5);if(pas<.040)q=grainde(dr?0:1,b.p*sens/1.3+b.g.xy*vec2(5.3,7.7),1.3,px,py); // au loin, la surface d'un bloc n'a plus qu'une teinte : inutile de la lire
  float lum=q.r/moy,j=dr?.0030:.0085,e=b.e-j+(dr?.010:.024)*(q.a-.50)-(dr?.012:.018)*smoothstep(.64,.84,q.b)*net,o=b.o+(dr?.016:.022)*(q.a-.5)-.012*smoothstep(.62,.86,q.b),dedans=smoothstep(-pas*.4,max(dr?.0035:.007,pas*.9),e),creux=(1.-dedans)*min(1.,(dr?.011:.026)/max(pas*1.3,.0001)),t=clamp(e/(dr?.015:.050),0.,1.),bombe=1.-(1.-t)*(1.-t);
  vec3 c=teinte*mix(.80,1.17,b.g.x)*mix(vec3(1.05,1.,.90),vec3(.94,1.,1.08),b.g.y)*pow(lum,dr?1.2:1.4);if(b.g.z>.90)c*=vec3(1.12,.92,.78);else if(b.g.z<.09)c*=vec3(.78,.80,.84);
  c*=1.05;c=mix(c,c*1.30+.012,(1.-smoothstep(.001,max(dr?.014:.022,pas*2.),min(e,o)))*dedans*net*.58);float lb=max(.0045,pas*1.4);c*=1.-.42*(1.-smoothstep(.0,lb,b.o))*.0045/lb; // l'arête s'use la première, et s'éclaircit
  c=mix(c,(b.g.x>.55?vec3(.52,.50,.40):vec3(.50,.33,.075))*(.55+.8*q.r),q.g*smoothstep(.42,.62,b.g.z)*net*.62);
  c=mix(c,teinte*vec3(.58,.53,.47)*(.70+.6*q.r),creux);creuxM=creux;
  float kj=1.-smoothstep(dr?.0022:.005,dr?.0075:.018,pas); // de loin, un joint plus fin qu'un point ne creuse plus : il scintillerait
  return vec4(c,mix(dr?.42:.55,(1.-creux)*(dr?.30+.20*bombe:.20+.58*bombe)-.20*(1.-smoothstep(.0,.012,o)),kj)+(b.g.z-.5)*(dr?.07:.22)*kj+(q.a-.5)*(dr?.36:.74)*net*(1.-creux));}
 vec4 brique(vec2 L,vec2 D,vec2 px,vec2 py,float pas,float s,vec3 teinte){
  float n=D.y>0.?max(1.,floor(D.y*2./.080+.5)):1e6,h=D.y>0.?D.y*2./n:.080,q=(L.y+D.y)/h,i=floor(q),x=(L.x+D.x)/.236+.5*mod(i,2.)+.07*(al(i+s)-.5),k=floor(x),net=1.-smoothstep(.003,.012,pas);vec2 p=vec2((x-k-.5)*.236,(q-i-.5)*h),g2=vec2(.118,h*.5)-abs(p);
  vec3 g=mix(vec3(.5),al3(vec2(k,i*1.7+s)),1.-smoothstep(.035,.11,pas));vec4 t=vec4(uMoyP[3],0.,.5,.5);if(pas<.022)t=grainde(3,p/.9+g.xy*vec2(3.7,5.1),.9,px,py);
  float e=min(g2.x,g2.y)-.0048+(t.a-.55)*.009,dedans=smoothstep(-pas*.4,max(.003,pas*.9),e),creux=(1.-dedans)*min(1.,.013/max(pas*1.3,.0001)),lum=t.r/uMoyP[3];
  vec3 c=teinte*mix(.92,1.62,g.x)*mix(vec3(1.10,.97,.86),vec3(.98,.98,1.06),g.y)*pow(lum,1.25);if(g.z>.93)c*=vec3(.56,.52,.58);c=mix(c,vec3(.62,.58,.52),t.g*.30*net);
  c=mix(c,c*1.25,(1.-smoothstep(.001,.009,e))*dedans*net*.5);c=mix(c,vec3(.44,.385,.30)*(.6+.8*t.r),creux*.84);creuxM=creux;
  return vec4(c,mix(.28,(1.-creux)*(.34+(g.z-.5)*.18),1.-smoothstep(.0025,.008,pas))+(t.a-.5)*.42*net);}
 // La chaux : gestes de la taloche, fissures ; au pied et aux angles, elle tombe et montre ce qu'elle couvrait.
 vec4 crepi(vec2 L,vec2 D,vec2 px,vec2 py,float pas,float s,vec3 teinte,float y,vec3 nM,vec4 z){
  vec3 g=al3(vec2(s,3.7));float net=1.-smoothstep(.006,.026,pas);vec2 o=g.xy*7.;vec4 q=grainde(2,L/2.6+o,2.6,px,py),r=vec4(uMoyP[2],0.,.5,.5);if(pas<.014)r=mix(grainde(2,L/1.07+o.yx,1.07,px,py),r,smoothstep(.008,.014,pas));q.g*=smoothstep(.30,.62,g.z);
  float lum=q.r/uMoyP[2]*mix(1.,r.r/uMoyP[2],.6);vec3 c=teinte*pow(lum,1.25)*mix(.94,1.05,g.z);float h=(q.a-.5)*.56*net+(r.a-.5)*.34*net-q.g*.34*net;c*=1.-.30*q.g*net;
  float mur=1.-smoothstep(.2,.6,abs(nM.y)),coin=D.x>0.?exp(-max(0.,D.x-abs(L.x))*4.)*.07+exp(-(L.y+D.y)*5.)*.05:0.,champ=z.a*.60+q.b*.28+r.b*.12+coin+exp(-max(y,0.)*1.6)*.17*step(-.2,y)-(.800-.05*g.x),tombe=smoothstep(-.003,max(.007,pas*1.2),champ)*mur;
  c=mix(c,c*1.10+.012,smoothstep(-.05,-.004,champ)*(1.-tombe)*.8*mur);
  if(tombe>.003){vec4 m=g.y>.45?brique(L,vec2(0.),px,py,pas,s,vec3(.58,.21,.10)):pierre(L,vec2(0.),px,py,pas,s,0.,vec3(.50,.39,.27));m.rgb*=1.-.50*(1.-smoothstep(.0,.045,champ))*net;c=mix(c,m.rgb*.92,tombe);h=mix(h,m.a*.55-.90,tombe);}
  creuxM=tombe*.3;return vec4(c,h);}
 // Une tuile de la rangée R en ce point : milieu, bout arrondi (ou coin rogné), hasards. Quelques-unes ont glissé.
 void piece1(vec2 q,float R,float s,bool ar,out float fx,out float fin,out vec3 g){float x=q.x+.5*mod(R,2.)+(al(R*1.3+s)-.5)*.12,k=floor(x);fx=x-k-.5;g=al3(vec2(k*1.3+s,R*2.1));float f=abs(fx)*2.;fin=1.+(ar?.10-.14*smoothstep(.58,1.,f)*step(.35,g.y):.22*sqrt(max(0.,1.-f*f*.94))-.03)+(g.x-.5)*.09+(g.z>.965?.26:0.);}
 vec4 tuiles(vec2 L,vec2 px,vec2 py,float pas,float s,vec3 teinte,bool ar,vec3 nM,vec4 n){
  vec2 M=ar?vec2(.17,.150):vec2(.204,.205),q=L/M;float net=1.-smoothstep(.006,.030,pas),r=floor(q.y),fx,fin,ombre=0.,t=q.y-r+1.;vec3 g;
  piece1(q,r-1.,s,ar,fx,fin,g);if(t>fin){ombre=exp(-(t-fin)*M.y/.017);t-=1.;piece1(q,r,s,ar,fx,fin,g);} // la rangée du dessus recouvre celle du dessous
  float vari=1.-smoothstep(.07,.20,pas);vec3 G=g;g=mix(vec3(.5),g,vari);vec4 k=vec4(uMoyP[ar?4:3],0.,.5,.5);if(pas<.034)k=grainde(ar?4:3,vec2(fx*M.x,t*M.y)/.85+g.xy*vec2(5.1,3.3),.85,px,py);
  float lum=k.r/uMoyP[ar?4:3],ex=(.5-abs(fx))*M.x-.0016,jx=(1.-smoothstep(0.,max(.0032,pas),ex))*min(1.,.008/max(pas,.0005)),rebord=(1.-smoothstep(.002,.013,(fin-t)*M.y))*net,la=min(t/fin,1.);
  vec3 c=teinte*pow(lum,1.35)*(ar?mix(.80,1.22,g.x)*mix(vec3(.92,1.,1.03),vec3(1.09,.98,1.09),g.y):mix(.80,1.22,g.x)*mix(vec3(1.08,.98,.88),vec3(.93,.96,1.06),g.y));
  if(!ar){if(G.z>.94)c=mix(c,vec3(.66,.29,.13)*lum,.42*vari);if(G.z<.05)c*=mix(1.,.62,vari);}else{if(G.z>.94)c*=mix(1.,1.30,vari);lustre=.42;}
  c*=mix(.84,1.07,la)*(1.-.60*ombre*(.35+.65*net))*(1.-.62*jx);c=mix(c,c*1.34+.008,rebord*.6);c=mix(c,(ar?vec3(.40,.42,.36):vec3(.50,.46,.34))*(.6+.7*k.r),k.g*.45*net);
  float mousse=smoothstep(.62,1.02,n.g*.62+ombre*.22+jx*.25+.34*smoothstep(-.3,.8,dot(nM.xz,-normalize(uJour.xz)))+(n.a-.5)*.5);c=mix(c,vec3(.105,.150,.030)*(.55+.9*k.r),mousse*.60);lustre*=1.-mousse;c*=mix(.86,1.12,n.a);
  return vec4(c,.10+.62*la-jx*.5-ombre*.12+(k.a-.5)*.34*net+(g.y-.5)*.16+mousse*.10);}
 #endif
 vec4 etoffe(vec2 L,vec2 px,vec2 py,float s,vec3 teinte){
  #ifdef GENS
  L*=2.1;px*=2.1;py*=2.1; // les habits : une trame plus fine
  #endif
  vec2 o=al3(vec2(s,1.3)).xy*5.;float pas=max(length(px),length(py)),net=1.-smoothstep(.003,.012,pas);vec4 q=vec4(uMoyP[5],0.,.5,.5);if(net>.0)q=grainde(5,L/.8+o,.8,px,py);vec4 w=texture(uParois,vec3(L/3.1+o.yx,5.));float pli=smoothstep(.15,.85,w.b);
  vec3 c=teinte*pow(mix(1.,q.r/uMoyP[5],net),1.5)*mix(.84,1.10,pli)*mix(1.,.86,w.g);filtre=.55;return vec4(c,(q.a-.5)*.34*net+pli*1.1);}
 #ifndef GENS
 // Fer battu et rouillé, laiton qui verdit dans les creux.
 vec4 ferrure(vec2 L,vec2 D,vec2 px,vec2 py,float pas,float s,vec3 teinte,bool jaune,vec3 nM){
  float net=1.-smoothstep(.003,.014,pas);vec4 q=grainde(6,L/.62+al3(vec2(s,8.1)).xy*3.,.62,px,py);float lum=q.r/uMoyP[6],bord=D.y>0.?1.-smoothstep(.002,.012,min(D.x-abs(L.x),D.y-abs(L.y))):0.,sale=clamp(q.g*.8+.30*max(0.,-nM.y)+(.5-q.b)*.5,0.,1.);vec3 c;
  if(jaune){float vert=smoothstep(.56,.98,sale);c=mix(teinte*.80*pow(lum,.55),vec3(.13,.30,.23)*(.6+.8*q.r),vert*.72);poli=.62*(1.-vert);reflet=teinte*1.35+.06;c=mix(c,teinte*1.15,bord*.4*net);}
  else{float rou=smoothstep(.34,.80,sale);c=mix((teinte*.75+.022)*pow(lum,1.5),vec3(.17,.070,.030)*(.5+1.*q.r),rou*.78);poli=.34*(1.-rou*.85);reflet=vec3(.72,.76,.84);c=mix(c,c*1.9+.03,bord*.55*net);}
  return vec4(c,(q.a-.5)*(jaune?.20:.34)*net);}
 #endif
 // Ce qu'un métal ou une vitre renvoie : le ciel de l'heure, la ligne des toits, la rue.
 vec3 dehors(vec3 r){float y=clamp(r.y,0.,1.),a=atan(r.x,r.z),t=.17+.09*sin(a*7.)+.05*sin(a*17.+1.);vec3 d=mix(vec3(.80,.88,.93),vec3(.24,.52,.90),pow(y,.55)),e=mix(vec3(1.,.58,.33),vec3(.42,.40,.66),pow(y,.6)),n=mix(vec3(.10,.14,.28),vec3(.02,.03,.09),y),c=mix(mix(d,e,uDusk),n,uNight),m=mix(mix(vec3(.50,.45,.38),vec3(.50,.29,.20),uDusk),vec3(.028,.033,.06),uNight)*(.7+.4*step(.5,fract(a*4.7)));
  return mix(m*.62,mix(m,c,smoothstep(t-.03,t+.05,r.y)),smoothstep(-.10,.02,r.y));}
 #ifndef GENS
 // Vitraux de losanges sertis de plomb : chacun penche à peine, donc renvoie un autre morceau de ciel. Le soir, la lampe est derrière.
 vec4 verre(vec2 L,vec2 D,vec3 teinte,vec3 nM){
  vec2 p=vec2(dot(vSol.xz,normalize(vec2(-nM.z,nM.x)+1e-5)),vSol.y)/vec2(.150,.200),q=vec2(p.x+p.y,p.x-p.y),i=floor(q),f=abs(fract(q)-.5);float pas=max(length(fwidth(p)),1e-4),fin=1.-smoothstep(.22,.60,pas),plomb=smoothstep(.462-pas*1.2,.462+pas*.3,max(f.x,f.y))*fin*min(1.,.05/max(pas,.02)+.25);vec3 g=mix(vec3(.5),al3(i),fin);
  vec3 v=normalize(cameraPosition-vSol+vec3(0.,uHausse,0.)),n=normalize(nM+(g-.5)*vec3(.16,.13,.16)),r=reflect(-v,n);float F=.20+.72*pow(1.-clamp(dot(v,n),0.,1.),2.6),b=D.y>0.?smoothstep(0.,.20,min(D.x-abs(L.x),D.y-abs(L.y))):1.;
  poli=-F*(1.-plomb);reflet=dehors(r);vitre=(1.-.90*plomb)*mix(.58,1.10,g.y)*mix(.45,1.,b);return vec4(mix(teinte*vec3(.50,.66,.80)*mix(.70,1.25,g.x)*mix(.62,1.,b),vec3(.040,.042,.050),plomb),plomb*.55);}
 // La pierre sculptée : le grain vient de trois côtés à la fois, sans joint ni couture.
 vec4 sculptee(vec3 teinte,vec3 nM){
  vec2 T=vec2(vSol.x*uPlan.x-vSol.z*uPlan.y,vSol.x*uPlan.y+vSol.z*uPlan.x-67.);float doux=smoothstep(.36,.24,length(vec3(T.x,vSol.y-2.56,T.y+.24))),pas=length(fwidth(vSol)),net=(1.-smoothstep(.004,.016,pas))*(1.-.72*doux); // le visage de la statue reste poli
  float creuxS=0.,arete=0.;if(vCode.y>.5&&vCode.y<2.5){ // 1 : relief tel quel, 2 : en miroir. Là où l'image montre autre chose que ce côté de la pierre, la forme garde la main.
   vec4 m=texture(uParois,vec3(vPiece.xy,9.));vec3 o=normalize(m.xyz*2.-1.+vec3(0.,1e-4,0.));if(vCode.y>1.5)o.x=-o.x;nMoule=vec3(o.x*uPlan.x+o.z*uPlan.y,o.y,o.z*uPlan.x-o.x*uPlan.y);moule=smoothstep(.30,.64,dot(nM,nMoule));nM=normalize(mix(nM,nMoule,moule));creuxS=smoothstep(.46,.10,m.a)*moule;arete=smoothstep(.56,.86,m.a)*moule;}
  vec3 w=pow(abs(nM),vec3(5.));w/=w.x+w.y+w.z;vec3 P=vSol/.95;vec4 q=texture(uParois,vec3(P.zy,0.))*w.x+texture(uParois,vec3(P.xz+.31,0.))*w.y+texture(uParois,vec3(P.xy+.57,0.))*w.z,b=texture(uParois,vec3(vec2(vSol.x+vSol.z*.8,vSol.y)/2.7+.2,1.)),n=texture(uParois,vec3(vec2(vSol.x+vSol.z*.7,vSol.y)/2.3,7.));
  float lum=mix(1.,q.r/uMoyP[0],.62*(1.-.6*doux))*mix(1.,b.r/uMoyP[1],.5*(1.-.7*doux)),veine=smoothstep(.030,.0,abs(b.b-.5))*(1.-doux)*.16;vec3 c=teinte*lum*mix(.93,1.08,n.a)*mix(vec3(1.03,1.,.94),vec3(.98,1.,1.03),b.b);c*=1.-veine;c=mix(c,vec3(.50,.49,.40)*(.5+.8*q.r),q.g*.34*net*smoothstep(-.2,.6,nM.y+.3));
  c*=1.-.26*n.r*(1.-smoothstep(.3,.8,abs(nM.y)));c=mix(c,c*1.14+.012,smoothstep(.45,.95,nM.y)*.6);c*=mix(vec3(1.),vec3(.50,.47,.40),creuxS*.85);c=mix(c,c*1.24+.014,arete*.7); // la crasse dort dans les creux, les arêtes blanchissent
  // Le jet goutte sur la pierre, sous le mufle du lion : une traînée sombre et luisante.
  float g=smoothstep(.085,.015,abs(T.x+.018*sin(vSol.y*11.)))*smoothstep(1.73,1.62,vSol.y)*smoothstep(.10,-.16,T.y)*step(length(T),1.);c*=1.-.40*g;lustre=max(lustre,.55*g);
  return vec4(c,(q.a-.5)*.30*net+(b.a-.5)*.16*(1.-doux));}
 // Le temps : coulures sous les corniches, éclaboussures au pied, mousse à l'ombre et dans les joints, algues au ras de l'eau, grande nuance d'un bout à l'autre du mur.
 void patine(inout vec4 r,vec2 L,vec2 D,vec3 nM,float y,float ville,vec4 q){
  if(uAbri>.5)return; // ni pluie, ni mousse, ni éclaboussures à l'intérieur
  float mur=1.-smoothstep(.35,.75,abs(nM.y));r.rgb*=mix(.84,1.13,q.a);
  if(mur>0.){ // à plat, rien ne coule et rien ne pousse
   float haut=D.y>0.?max(0.,D.y-L.y):1.1,sol=step(-.35,y)*mur,coul=q.r*mur*(D.y>.30?exp(-haut*1.05)*1.35+.12:.40)*smoothstep(.0,.09,haut+.03);
   r.rgb*=1.-vec3(.40,.45,.50)*min(coul,1.);float pied=smoothstep(.95,.0,y+(q.a-.5)*.7)*sol;r.rgb*=1.-vec3(.40,.47,.55)*(pied*.72);
   float nord=smoothstep(-.1,.9,dot(nM.xz,-normalize(uJour.xz))),m=q.g*(.16+.80*smoothstep(1.05,.0,y)*sol+.26*nord*mur)+creuxM*.34*smoothstep(1.7,.1,y)*step(-.35,y)+(q.b-.35)*.22+(r.a-.4)*.30;m=smoothstep(.50,.80,m*(ville*.35+.65))*mur;
   if(m>0.){r.rgb=mix(r.rgb,mix(vec3(.085,.118,.030),vec3(.205,.215,.062),clamp(r.a*1.1,0.,1.))*(.55+.9*q.a),m*.70);r.a+=m*.10;}}
  if(ville>0.){float algue=smoothstep(-1.62,-2.15,vSol.y)*ville,mouille=max(algue,smoothstep(3.3,2.6,length(vec2(vSol.x*uPlan.x-vSol.z*uPlan.y,vSol.x*uPlan.y+vSol.z*uPlan.x-67.)))*smoothstep(.62,.47,vSol.y)*.55*ville);
   if(mouille>.01){r.rgb*=1.-.45*mouille;r.rgb=mix(r.rgb,vec3(.055,.095,.028)*(.5+q.a),algue*(.35+.6*q.g));lustre=max(lustre,.5*mouille);}}}
 #endif
 // Rend le relief ; change la teinte. nM : normale dans le monde.
 float parement(inout vec3 c,vec3 nM){
  #ifdef GENS
  vec4 r=etoffe(vPiece.xy,dFdx(vPiece.xy),dFdy(vPiece.xy),1.,c);filtre=0.;
  #else
  float k=vCode.x,f=vCode.y,s=k==17.?1.:mod(vCode.z,128.)*1.37+1.;vec2 L=vPiece.xy,D=vPiece.zw,px=dFdx(L),py=dFdy(L),P=vec2(vSol.x*uPlan.x-vSol.z*uPlan.y,vSol.x*uPlan.y+vSol.z*uPlan.x);float ville=smoothstep(38.,44.,P.y),y=vSol.y+1.6*smoothstep(18.,29.2,P.x)*ville;vec4 r;
  float pas=max(length(px),length(py));vec4 ten=vec4(0.);if(k!=0.&&k!=9.&&uAbri<.5)ten=texture(uParois,vec3((k==17.?vec2(P.x+P.y,vSol.y):L)/5.6+al3(vec2(s,5.9)).xy*7.,7.)); // le temps qui passe : une seule lecture pour toute la pièce, et rien de tel dans une salle fermée
  if(k==2.||k==10.){r=pierre(L,D,px,py,pas,s,k==10.?1.:0.,c);patine(r,L,D,nM,y,ville,ten);}
  else if(k==1.){r=crepi(L,D,px,py,pas,s,c,y,nM,ten);patine(r,L,D,nM,y,ville,ten);}
  else if(k==7.){r=brique(L,D,px,py,pas,s,c);patine(r,L,D,nM,y,ville,ten);}
  else if(k==4.)r=tuiles(L,px,py,pas,s,c,f==1.,nM,ten);
  else if(k==9.)r=etoffe(L,px,py,s,c);
  else if(k==17.){r=sculptee(c,nM);patine(r,vec2(P.x+P.y,vSol.y),vec2(0.),nM,y,ville,ten);}
  else if(f==3.)r=verre(L,D,c,nM);
  else r=ferrure(L,D,px,py,pas,s,c,f==1.,nM);
  #endif
  c=r.rgb;return r.a;}`
parements.glsl.teinte=`vec4 weave=vec4(.5);vec3 nMonde=normalize(vNormal)*mat3(viewMatrix);bool couvert=false,ess=uPret>.5&&(vCode.x==3.||vCode.x==6.||vCode.x==11.||vCode.x>12.5&&vCode.x<16.5),par=uPare>.5&&(
 #ifdef GENS
 vCode.x==9.);
 #else
 vCode.x==0.?vCode.y!=2.:vCode.x==1.||vCode.x==2.||vCode.x==4.||vCode.x==7.||vCode.x==9.||vCode.x==10.||vCode.x==17.);
 #endif
 //avant
 if(couvert){} // sous une neige épaisse (neige.js), rien ne se voit : rien ne se calcule
 else if(ess){weave=vec4(.5,.5,.5,essence(diffuseColor.rgb,nMonde,vSol.y));}
 else if(par){weave=vec4(.5,.5,.5,parement(diffuseColor.rgb,nMonde));}
 else{weave=texture(uLayers,vec3(vUvw.xy,vCode.x>16.5?1.:vCode.x>12.5?3.:vCode.x));diffuseColor.rgb*=weave.rgb*2.;}`
parements.glsl.eclat=`if(poli!=0.||filtre>0.){vec3 vers=normalize(vViewPosition),J=(viewMatrix*vec4(uJour,0.)).xyz;float teint=max(dot(diffuseColor.rgb,vec3(.3333))*.3183,.0015),direct=min(dot(reflectedLight.directDiffuse,vec3(.3333))/teint,6.),autour=min(dot(reflectedLight.indirectDiffuse,vec3(.3333))/teint,4.);
  if(poli<0.){outgoingLight=mix(outgoingLight,reflet,-poli)+vec3(1.,.93,.80)*direct*.05*pow(max(0.,dot(normal,normalize(vers+J))),90.);}
  else if(poli>0.){float nv=clamp(dot(normal,vers),0.,1.),F=mix(.42,1.,pow(1.-nv,3.));vec3 r=(vec4(reflect(-vers,normal),0.)*viewMatrix).xyz;outgoingLight=outgoingLight*(1.-.45*poli)+dehors(r)*reflet*poli*F*min(1.,autour*.42)+mix(vec3(1.,.95,.85),reflet,.5)*direct*poli*(.34*pow(max(0.,dot(normal,normalize(vers+J))),38.));}
  if(filtre>0.)outgoingLight+=diffuseColor.rgb*pow(max(0.,dot(-vers,J)),2.)*filtre*autour*.30;}
 `
parements.assembler=()=>layered?{tete:essences.glsl.tete+parements.glsl.tete,teinte:parements.glsl.teinte,eclat:parements.glsl.eclat+essences.glsl.eclat}:essences.glsl
parements.lire=()=>{
 const E=parements,t=E.image=planches.image(E.px,E.noms.length,4)
 return planches.pile(t,E.noms.map(nom=>'mur-'+nom+'.webp?v=65'),{avant(){airs.uPare.value=0},vue:(k,clarte)=>{airs.uMoyP.value[k]=max(.05,clarte);E.reste--},fini:()=>{airs.uParois.value=t;airs.uPare.value=1}})
}
if(layered&&typeof Image==='function'&&typeof setTimeout==='function'&&typeof document.createElement==='function'){const demarre=()=>!pageLue()?setTimeout(demarre,80):parements.lire();setTimeout(demarre,260)}
//@@ armure.js
'use strict'
const hue={metal:0,trim:1,brass:2,gold:3,cloth:4,lining:5,leather:6,mail:7,ink:8,bright:9,plumeA:10,plumeB:11,ivory:12,wood:13,edge:14,core:15,peau:16,camp:17,lin:18,laque:19,noire:20,crin:21,os:22,blanche:23,ecaille:24,cuir:25,iris:26,fil0:27,fil1:28,fil2:29,fil3:30,fil4:31,fil5:32,fil6:33,fil7:34}
const joints=['body','shoulderL','shoulderR','upperL','upperR','elbowL','elbowR','foreL','foreR','fistL','fistR','thighL','thighR','kneeL','kneeR','shinL','shinR','footL','footR','plastron','heaume','ecu','arme','cimier']
const boned=20
let fineness=R.software?.5:.8;const seg=n=>max(3,Math.round(n*fineness))
class Smith extends Mason{
 constructor(){super(true);this.role=0}
 color(c){this.role=c;return this}
 on(name){this.limb=[joints.indexOf(name),0,0,0];return this}
 vert(x,y,z,nx,ny,nz,u,v,layer,sway,glow,k=1){const n=super.vert(x,y,z,nx,ny,nz,0,0,0,0,0,1),i=n*3;this.K[i]=this.role;this.K[i+1]=k*this.tone;this.K[i+2]=0;return n}
 patch(fn,nu,nv,c,{out=[0,0,0],both=false}={}){
  this.color(c);const first=this.n,t0=this.idx.length,o=this.point(...out)
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const p=fn(i/nu,j/nv,i,j),q=this.vert(p[0],p[1],p[2],0,1,0,0,0,0,0,0,p[3]??1);if(p[4])this.K[q*3+2]=p[4]}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=first+j*(nu+1)+i,b=a+nu+1;this.tri(a,b,a+1);this.tri(a+1,b,b+1)}
  let sum=0;const P=this.P,I=this.idx
  for(let k=t0;k<I.length;k+=3){const [a,b,d]=[I[k]*3,I[k+1]*3,I[k+2]*3],ax=P[a]-o.x,ay=P[a+1]-o.y,az=P[a+2]-o.z,bx=P[b]-o.x,by=P[b+1]-o.y,bz=P[b+2]-o.z,cx=P[d]-o.x,cy=P[d+1]-o.y,cz=P[d+2]-o.z;sum+=ax*(by*cz-bz*cy)+ay*(bz*cx-bx*cz)+az*(bx*cy-by*cx)}
  if(sum<0)for(let k=t0;k<I.length;k+=3){const q=I[k+1];I[k+1]=I[k+2];I[k+2]=q}
  this.smooth(first,t0)
  if(both){const n=this.n-first,t1=I.length;for(let i=0;i<n;i++){const s=first+i,j=s*3;this.vert(0,0,0,0,1,0);const d=(this.n-1)*3;for(let k=0;k<3;k++){this.P[d+k]=this.P[j+k];this.N[d+k]=-this.N[j+k];this.K[d+k]=this.K[j+k]}this.K[d+1]*=.82}for(let k=t0;k<t1;k+=3)this.tri(I[k]+n,I[k+2]+n,I[k+1]+n)}
  return this
 }
 smooth(first,t0){
  const P=this.P,N=this.N,I=this.idx,sum=new Map(),keys=[]
  for(let i=first;i<this.n;i++){const j=i*3,k=Math.round(P[j]*1500)+','+Math.round(P[j+1]*1500)+','+Math.round(P[j+2]*1500);keys.push(k);if(!sum.has(k))sum.set(k,[0,0,0])}
  for(let k=t0;k<I.length;k+=3){
   const a=I[k]*3,b=I[k+1]*3,c=I[k+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2]
   const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx
   for(const i of [I[k],I[k+1],I[k+2]]){const s=sum.get(keys[i-first]);s[0]+=nx;s[1]+=ny;s[2]+=nz}
  }
  for(let i=first;i<this.n;i++){const s=sum.get(keys[i-first]),L=hypot(...s)||1;for(let k=0;k<3;k++)N[i*3+k]=s[k]/L}
  return this
 }
 tube(profile,c,{sz=1,ridge=0,rw=.17,n=28,a0=0,a1=tau,cx=0,cz=0,wave=0,waves=9,y=0}={}){
  const rows=profile.length-1
  return this.patch((u,v,i,j)=>{const [r,h,k=1]=profile[j],a=a0+(a1-a0)*u,off=abs(angleDiff(a,0)),b=ridge*Math.exp(-off*off/(2*rw*rw)),w=wave?wave*(j/rows)*cos(a*waves):0;return [cx+r*sin(a),y+h+w,cz-(r*sz+b)*cos(a),k]},seg(n),rows,c,{out:[cx,y+(profile[0][1]+profile[rows][1])/2,cz]})
 }
 shell(rx,ry,rz,b0,b1,c,{a0=0,a1=tau,n=22,m=5,lip=.013,ridge=0,rw=.2,x=0,y=0,z=0}={}){
  const M=seg(m)+2
  return this.patch((u,v,i,j)=>{
   const a=a0+(a1-a0)*u,t=clamp((j-(b0>0?1:0))/(M-1-(b0>0?1:0))),b=b0+(b1-b0)*t,off=abs(angleDiff(a,0)),s=1+(j===M?-lip*1.9/rx:j===M-1?lip*.6/rx:b0>0&&j===0?-lip*1.6/rx:0)+ridge/rx*Math.exp(-off*off/(2*rw*rw))*sin(b)
   return [x+rx*s*sin(b)*sin(a),y+ry*s*cos(b)-(j===M?.004:0),z-rz*s*sin(b)*cos(a),j===M?.6:b0>0&&j===0?.55:1]
  },seg(n),M,c,{out:[x,y,z]})
 }
 stud(x,y,z,r,c,flat=.6,n=8){return this.ball(x,y,z,r,r,r*flat,c,0,seg(n))}
 suitGeometry(){
  const g=new T.BufferGeometry(),n=this.n,dye=new Float32Array(n*3),bone=new Uint16Array(n*4),w=new Float32Array(n*4)
  for(let i=0;i<n;i++){dye[i*3]=this.K[i*3];dye[i*3+1]=this.K[i*3+1];dye[i*3+2]=this.K[i*3+2];bone[i*4]=this.J[i*4];w[i*4]=1}
  g.setAttribute('position',new T.BufferAttribute(this.P.slice(0,n*3),3));g.setAttribute('normal',new T.BufferAttribute(this.N.slice(0,n*3),3));g.setAttribute('dye',new T.BufferAttribute(dye,3))
  g.setAttribute('skinIndex',new T.BufferAttribute(bone,4));g.setAttribute('skinWeight',new T.BufferAttribute(w,4));g.setIndex(n>65535?new T.BufferAttribute(new Uint32Array(this.idx),1):new T.BufferAttribute(new Uint16Array(this.idx),1))
  g.computeBoundingSphere();return g
 }
}
Smith.prototype.hoop=function(r,y,t,c,{sz=1,n=20,x=0,z=0,a0=0,a1=tau,m=4}={}){
 this.color(c);const N=seg(n),K=max(4,seg(m)),first=this.n
 for(let i=0;i<=N;i++)for(let j=0;j<=K;j++){const a=a0+(a1-a0)*i/N,h=tau*j/K,s=sin(a),k=cos(a),q=t*cos(h);this.vert(x+(r+q)*s,y+t*sin(h),z-(r*sz+q)*k,s*cos(h),sin(h),-k*cos(h))}
 for(let i=0;i<N;i++)for(let j=0;j<K;j++){const a=first+i*(K+1)+j,b=a+K+1;this.tri(a,a+1,b);this.tri(a+1,b+1,b)}
 return this
}

const suitRoles={brass:[0xf5ab39,1],gold:[0xffdc77,1],leather:[0x5a2f2a,.12],mail:[0x3a3f55,.34],ink:[0x211c31,.06],bright:[0xd6e6f8,1],ivory:[0xf4e6cc,.2],wood:[0x613326,.08],edge:[0xe6f6ff,1],core:[0xbad8f5,1],camp:blue,lin:0xf1ece0,laque:[0x97131a,.6],noire:[0x16151c,.6],crin:[0xeee7d8,.1],os:[0xe4d6b6,.16],blanche:[0xf1ede4,.6],ecaille:[0x3f9c82,1],cuir:[0x3f9c82,1],iris:[0xffae24,-.5]}
const shine={value:1};let mirrorSky=null
const scarMax=14,bosseMax=10,noScars=()=>({count:{value:0},at:{value:Array.from({length:scarMax},()=>new T.Vector4(0,0,0,-1))},way:{value:Array.from({length:scarMax},()=>new T.Vector4())},wear:{value:new Float32Array(joints.length)},sali:{value:new T.Vector2()},bosses:{value:0},bosseAt:{value:Array.from({length:bosseMax},()=>new T.Vector4(0,0,0,-1))},bosseVers:{value:Array.from({length:bosseMax},()=>new T.Vector4(0,0,0,1))},bosseLong:{value:Array.from({length:bosseMax},()=>new T.Vector4(1,0,0,1))}})
const nbTeintes9=Object.keys(hue).length
function suitMaterial(data){
 const palette=data?.palette||Array.from({length:nbTeintes9},()=>new T.Vector4(.5,.5,.5,0)),motif=data?.motif||{value:0},scars=data?.scars||noScars(),plis=data?.plis||{value:Array.from({length:7},()=>new T.Vector4())}
 const m=new T.MeshPhongMaterial({color:0xffffff,specular:0xfef5e6,shininess:54});m.userData={palette,motif,scars,plis,suit:true};if(mirrorSky)m.envMap=mirrorSky
 m.customProgramCacheKey=()=>'armure'
 m.onBeforeCompile=shader=>{
  shader.uniforms.palette={value:palette};shader.uniforms.motif=motif;shader.uniforms.shine=shine;shader.uniforms.plis=plis;Object.assign(shader.uniforms,{scars:scars.count,scarAt:scars.at,scarWay:scars.way,wear:scars.wear,sali:scars.sali,bosses:scars.bosses,bosseAt:scars.bosseAt,bosseVers:scars.bosseVers,bosseLong:scars.bosseLong})
  shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>
   attribute vec3 dye;uniform vec4 palette[${nbTeintes9}];uniform float wear[${joints.length}];varying vec4 vDye;varying float vPlate,vTon;varying vec3 vRest;varying vec2 vScar;
   uniform int bosses;uniform vec4 bosseAt[${bosseMax}],bosseVers[${bosseMax}],bosseLong[${bosseMax}];
   #ifndef USE_SKINNING
   attribute vec4 skinIndex;
   #elif __VERSION__>=300
   // La jupe tourne vers le dehors autour du bas de la ceinture, volet par volet (même calcul que plier, ajustage.js).
   uniform vec4 plis[7];float volet(int i){return plis[i/4][i%4];}
   void plier(inout vec3 p,inout vec3 n,float w){
    if(w<.7){vec2 o=vec2(-.97,.243);float R0=plis[6].y/length(vec2(o.x,o.y/max(plis[6].z,.1))),a=dot(p.xz,o)-R0,b=p.y-plis[6].x,c=cos(plis[6].w),s=sin(plis[6].w),u=dot(n.xz,o);p=vec3(p.x+o.x*(a*c-b*s-a),plis[6].x+b*c+a*s,p.z+o.y*(a*c-b*s-a));n.xz+=o*(u*(c-1.)-n.y*s);n.y=n.y*c+u*s;return;} // le fourreau, d'un bloc
    float r=max(length(p.xz),1e-4);vec2 e=p.xz/r;float b=p.y-plis[6].x,k=mod(atan(e.x,-e.y)*3.8197186+24.,24.);int i=min(23,int(k)),j=i==23?0:i+1;
    float R0=plis[6].y/length(vec2(e.x,e.y/max(plis[6].z,.1))),a=r-R0,q=mix(volet(i),volet(j),k-float(i))*w*clamp(-b/.012,0.,1.)*(1.-.4*smoothstep(.27,.43,length(vec2(a,b)))),c=cos(q),s=sin(q),R1=R0+a*c-b*s,u=dot(n.xz,e);p=vec3(e.x*R1,plis[6].x+b*c+a*s,e.y*R1);n.xz+=e*(u*(c-1.)-n.y*s);n.y=n.y*c+u*s;}
   #endif`)
   .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
   #if defined(USE_SKINNING)&&__VERSION__>=300
   vec3 plie=position;if(dye.z>.02&&dye.z<.5&&skinIndex.x<.5)plier(plie,objectNormal,min(1.,dye.z/.48));
   #endif`)
   .replace('#include <begin_vertex>',`#include <begin_vertex>
   #if defined(USE_SKINNING)&&__VERSION__>=300
   transformed=plie;
   #endif
   int role=int(dye.x+.5);vDye=palette[role];vDye.rgb*=dye.x>22.5&&dye.x<26.5?dye.y*1.32:dye.y;vPlate=dye.x>26.5?.05+dye.z*.2:dye.x<.5?1.:dye.x>6.5&&dye.x<7.5?-1.:dye.x>15.5&&dye.x<16.5?.25:dye.x>18.5&&dye.x<20.5||dye.x>22.5?2.+clamp(dye.y-1.,0.,.9):dye.x>21.5?4.:0.; // 2 et plus : laque, avec ce que l’arête a de vif ; 4 : os ; .25 : peau
   // Le dragon (atelier/gueule.py) : la teinte sombre au creux, la claire au dos, un ourlet d'or pâle au-delà de 1,2. .40 : écaille taillée ; .41 à .47 : cuir, lisse puis écaillé ; .35 : l'œil.
   if(dye.x>23.5&&dye.x<26.5){if(dye.x>25.5)vPlate=.35;else{vDye.rgb=mix(palette[1].rgb*.8,palette[0].rgb,smoothstep(.30,.88,dye.y))*clamp(dye.y*1.08,.22,1.12);vDye.rgb=mix(vDye.rgb,vec3(1.,.70,.25),.80*smoothstep(1.14,1.34,dye.y));vDye.a=.9;vPlate=dye.x<24.5?.40:dye.z>.4?.41:.47;}}
  vTon=min(dye.y,1.);vRest=position;int piece=int(skinIndex.x+.5);vScar=vec2(skinIndex.x,wear[piece]);
   // La tôle s'enfonce au point frappé et se relève en bourrelet tout autour ; ce qui est dessous s'enfonce avec elle.
   for(int i=0;i<${bosseMax};i++){if(i>=bosses)break;float w=bosseAt[i].w;if(abs(w-skinIndex.x)>.5&&!(w>18.5&&w<19.5&&skinIndex.x<.5))continue;
    vec3 d=position-bosseAt[i].xyz,l=bosseLong[i].xyz,g=normalize(bosseVers[i].xyz);float h=dot(d,g);if(h>.24)continue;d-=g*h*(h>0.?1.:.6);d-=l*dot(d,l)*(1.-1./bosseLong[i].w);float q=length(d)/bosseVers[i].w;if(q<1.7){float k=max(0.,1.-q*q);float c=k*k;transformed+=bosseVers[i].xyz*(c-(abs(dye.x-8.)<.5?0.:.24)*exp(-22.*(q-1.14)*(q-1.14)));if(abs(dye.x-8.)<.5)transformed+=g*.05*smoothstep(0.,.5,k);}}
   // Le fil d'une lame usée se creuse de petites brèches.
   if(dye.z>.5&&vScar.y>.02){float nick=fract(sin(floor(position.z*31.)*12.9+sign(position.x)*4.1)*43.7);transformed.x-=sign(position.x)*.026*smoothstep(.62-.3*vScar.y,1.,nick)*min(1.,vScar.y*1.6);}`)
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
   uniform float motif,shine;varying vec4 vDye;varying float vPlate,vTon;varying vec3 vRest;varying vec2 vScar;
   uniform vec2 sali;uniform int scars;uniform vec4 scarAt[${scarMax}],scarWay[${scarMax}];uniform int bosses;uniform vec4 bosseAt[${bosseMax}],bosseVers[${bosseMax}],bosseLong[${bosseMax}];
   float grit(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float n=mod(dot(i,vec3(1.,57.,113.)),4096.);vec4 a=fract(sin(vec4(n,n+1.,n+57.,n+58.))*4375.5),b=fract(sin(vec4(n+113.,n+114.,n+170.,n+171.))*4375.5),c=mix(a,b,f.z);vec2 e=mix(c.xz,c.yw,f.x);return mix(e.x,e.y,f.y);}
   // Le même grain avec sa pente exacte : dérivé pixel par pixel, il ne se voit plus par carrés de quatre.
   vec4 pentu(vec3 p){vec3 i=floor(p),f=fract(p),u=f*f*(3.-2.*f),v=6.*f*(1.-f);float n=mod(dot(i,vec3(1.,57.,113.)),4096.);vec4 a=fract(sin(vec4(n,n+1.,n+57.,n+58.))*4375.5),b=fract(sin(vec4(n+113.,n+114.,n+170.,n+171.))*4375.5),c=mix(a,b,u.z),w=b-a;vec2 e=mix(c.xz,c.yw,u.x),z=mix(w.xz,w.yw,u.x);return vec4(v*vec3(mix(c.y-c.x,c.w-c.z,u.y),e.y-e.x,mix(z.x,z.y,u.y)),mix(e.x,e.y,u.y));}
   // Le motif ciselé dans la tôle : sa hauteur, et dans cisele sa pente exacte. Tirée des pixels voisins, elle jetait un éclair blanc au bord de chaque écaille.
   vec3 cisele;
   float relief(vec3 p){ // 1 martelé, 2 cannelé, 3 écailles, 4 gravé, 5 damas
    if(motif<.5)return 0.;
    if(motif<1.5){vec3 q=p*19.,c=floor(q)+.5,v=vec3(1.);float d=1.;for(int i=0;i<8;i++){vec3 o=vec3(mod(float(i),2.),mod(floor(float(i)/2.),2.),floor(float(i)/4.));vec3 k=floor(q-.5+o)+.5;vec3 r=fract(sin(vec3(dot(k,vec3(12.9,78.2,37.7)),dot(k,vec3(39.3,11.1,83.1)),dot(k,vec3(73.1,52.2,9.7))))*4375.5)-.5,w=q-k-r*.7;float l=length(w);if(l<d){d=l;v=w;}}cisele=v*(10.45/max(d,.03));return d*.55;}
    float a=atan(p.x,-p.z);vec3 da=vec3(-p.z,0.,p.x)/max(dot(p.xz,p.xz),.0009);
    if(motif<2.5){float s=sin(a*9.);cisele=da*(5.58*cos(a*9.)*sign(s));return abs(s)*.62;}
    if(motif<3.5){float y=p.y*13.,x=a*4.7746,k=floor(y);for(int i=1;i>=0;i--){float r=k+float(i),dx=fract(x+mod(r,2.)*.5)-.5,dy=(y-r)*.62;if(dx*dx+dy*dy<.25||i==0){cisele=da*(-8.594*dx)-vec3(0.,8.866,0.);return clamp(.35-1.1*dy-.9*dx*dx,0.,1.);}}} // chaque écaille bombe et se relève vers sa pointe
    if(motif<4.5){float x=a*3.,y=p.y*13.,u=x*3.+2.2*sin(y),w=y*1.5-1.7*cos(x*2.),s=sin(u)*cos(w),t=clamp((abs(s)-.16)/.14,0.,1.);cisele=(da*(3.*(3.*cos(u)*cos(w)-3.4*sin(x*2.)*sin(u)*sin(w)))+vec3(0.,13.*(2.2*cos(y)*cos(u)*cos(w)-1.5*sin(u)*sin(w)),0.))*(21.43*t*(1.-t)*sign(s));return t*t*(3.-2.*t)*.5;}
    float s=sin(p.y*46.+5.*sin(p.x*13.+p.z*9.)+3.*sin(p.z*21.));return smoothstep(-.3,.3,s)*.22;
   }
   // Cotte de mailles : des rangs d'anneaux décalés, qui se fondent en gris de loin. x : anneau, y : fondu.
   float couche9=0.;
   float anneau9(vec3 p,float tour){vec2 q=couche9>.5?p.xz*54.:vec2(atan(p.x,-p.z)*.15915*tour,p.y*54.);q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q)-.5;f.y*=.82;return smoothstep(.17,.05,abs(length(f)-.35))*(.75+.5*f.y);}
   vec2 mailles(vec3 p,float tour){return vec2(anneau9(p,tour),clamp(1.75-length(fwidth(p))*85.,0.,1.));}`)
   .replace('#include <color_fragment>',`#include <color_fragment>
   // L'éclat dépasse 1 pour un métal teint à la cuve (cuve.js) : il garde un reflet, même tout noir. Au-delà de 1,3 : un émail, sous son verre.
   diffuseColor.rgb=vDye.rgb;vec3 dX9=dFdx(vRest),dY9=dFdy(vRest);vec2 trait9=vec2(0.); // trait9 : la pente d'un motif d'un pixel au suivant, calculée au pixel même ; tirée du voisin par la carte, elle se voyait par carrés de quatre
   bool email12=vDye.a>1.3;float gloss=email12?.62:clamp(vDye.a,0.,1.),noir12=vDye.a>1.02&&!email12?.075:0.;float carved=0.;cisele=vec3(0.);if(vPlate>.5&&vPlate<1.5&&motif>.5){float net=clamp(1.5-length(fwidth(vRest))*105.,0.,1.);carved=mix(.5,relief(vRest),net);cisele*=.021*net;diffuseColor.rgb*=motif>4.5?mix(.62,1.14,carved*4.5):motif>3.5?mix(.6,1.08,carved*2.):mix(.8,1.1,carved);}
   if(vPlate<-.5){float T9=vScar.x<.5||vScar.x>18.5?116.:34.;vec3 n9=cross(dX9,dY9);couche9=n9.y*n9.y>.55*dot(n9,n9)?1.:0.;vec2 m=mailles(vRest,T9);trait9=vec2(anneau9(vRest+dX9,T9)-m.x,anneau9(vRest+dY9,T9)-m.x)*(.01155*m.y);diffuseColor.rgb*=mix(1.05,.42+2.1*m.x,m.y);gloss=mix(gloss,.12+.95*m.x,m.y);}
   // Le fil d'un emblème brodé : des points couchés côte à côte, dans le sens que dit la plaque. De loin, une couleur franche.
   if(vPlate>.04&&vPlate<.16){float a9=(vPlate-.05)*31.4159,net=clamp(1.9-length(fwidth(vRest))*430.,0.,1.);vec2 q=vRest.xy,d9=vec2(cos(a9),sin(a9));float s=dot(q,vec2(-d9.y,d9.x))*122.,k=floor(s),f=fract(s)-.5,p=1.-4.*f*f,h=fract(sin(k*12.9898+vPlate*91.)*43758.5),u=fract(dot(q,d9)*15.+k*.381966),b=smoothstep(0.,.10,min(u,1.-u));trait9=vec2(dot(dX9.xy,vec2(-d9.y,d9.x)),dot(dY9.xy,vec2(-d9.y,d9.x)))*(-6.558*f*net);
    diffuseColor.rgb*=mix(1.,(.76+.34*p)*(.90+.10*b)*(.92+.14*h),net);gloss*=mix(.80,.42+.46*p,net);}
   // Les petites écailles du cuir de dragon : mêmes repères que les grandes, taillées une à une (reperes, atelier/gueule.py). Elles naissent au mufle et grandissent vers la nuque.
   bool dragon9=vPlate>.38&&vPlate<.48,vernis9=vPlate>.3&&vPlate<.37;
   if(vPlate>.42&&vPlate<.48){vec3 q=vRest-vec3(0.,.47,-.8);float n9=q.y*.6+q.z*.8,w9=q.x*q.x+n9*n9,L9=sqrt(w9)*0.18850,Y=vRest.y+.45,Z=-vRest.z-.35,al=atan(Y,Z)*57.29578,x=max(al-64.,.5)/50.,e=exp(-2.*x),u=atan(abs(q.x),n9)*5.3052,y=-(x+log(1.-e))*9.734,k=floor(y),fort=smoothstep(.42,.46,vPlate)*smoothstep(65.,71.,al)*clamp(1.7-length(fwidth(vRest))/L9*5.,0.,1.),bord=0.,ombre=0.,h=0.;vec2 g=vec2(0.);
    for(int i=1;i>=0;i--){float r=k+float(i);vec2 d=vec2(fract(u+.5*mod(r,2.))-.5,(y-r)*.62);float c=dot(d,d);if(c<.25||i==0){h=clamp(.35-1.1*d.y-.9*d.x*d.x,0.,1.);g=vec2(-1.8*d.x,-.682);bord=smoothstep(.150,.215,c)*step(d.y,0.)*step(c,.25);break;}ombre=1.-smoothstep(.25,.40,c);}
    vec3 gu=vec3(n9*sign(q.x),-q.x*sign(q.x)*.6,-q.x*sign(q.x)*.8)*(5.3052/w9),gv=vec3(0.,Z,Y)*(-9.734*1.14592*(1.+e)/((1.-e)*(Y*Y+Z*Z)));cisele=(gu*g.x+gv*g.y)*(.26*L9*fort);
    diffuseColor.rgb*=mix(1.,mix(.62,1.16,h)*(1.-.5*ombre),fort);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.98,.84,.52)*vTon,.42*bord*fort);}
   // Laque : un vernis posé sur un fond (noir sous le rouge, bronze sous le noir), qui part d'abord sur les arêtes, puis par éclats là où l'on frappe. fer9 : le métal mis à nu.
   bool laque=vPlate>1.5&&vPlate<3.5;float fer9=0.;vec3 fond9=vDye.r>vDye.g*4.?vec3(.022,.013,.015):vDye.g>.3?vec3(.47,.37,.25):vec3(.36,.225,.105); // sous le blanc, un bois clair
  
   if(laque){float n=grit(vRest*26.)*.6+grit(vRest*67.)*.4,u=max(smoothstep(.06,.24,vPlate-2.)*smoothstep(.43,.60,n),smoothstep(.86-.32*vScar.y,.90-.30*vScar.y,n)*step(.05,vScar.y));diffuseColor.rgb=mix(diffuseColor.rgb,fond9,u*.9);gloss*=1.-.5*u;}
   if(vPlate>3.5){vec3 q9=vRest+.055*vec3(grit(vRest*13.),grit(vRest*13.+7.3),grit(vRest*13.+3.1));float n=grit(q9*8.)*.62+grit(q9.zxy*27.)*.38,c=abs(grit(q9*5.3+2.)-.5);diffuseColor.rgb*=mix(vec3(.72,.66,.56),vec3(1.05),smoothstep(.2,.7,n));diffuseColor.rgb*=1.-.55*smoothstep(.014,.003,c)*smoothstep(.45,.6,n);} // os : taches et fêlures
   // Coups reçus : une entaille est un sillon sombre aux lèvres claires, une bosse est une cuvette lisse.
   vec3 pente=vec3(0.); // la pente de tous les creux
   float painted=step(20.5,vScar.x)*step(vScar.x,21.5); // l'écu peint montre son bois
   if(scars>0&&(gloss>.2||painted>.5||vPlate>3.5)){float cut=0.,lip=0.,hollow=0.;
    for(int i=0;i<${scarMax};i++){if(i>=scars)break;if(abs(scarAt[i].w-vScar.x)>.5)continue;
     vec3 d=vRest-scarAt[i].xyz;float R=scarWay[i].w;
     if(R<0.){float q=dot(d,d)/(R*R);if(q<1.){float k=(1.-q)*(1.-q);pente-=d*(1.68*(1.-q)/R);hollow=max(hollow,k);}}
     else{vec3 w=scarWay[i].xyz;float s=clamp(dot(d,w),-R,R),l9=1.16-abs(s)/R;vec3 e9=d-w*s;float n9=length(e9),q=n9/(.0125*l9);if(q<3.4){float k=smoothstep(1.1,.3,q),t9=clamp((1.1-q)*1.25,0.,1.);cut=max(cut,k);lip=max(lip,smoothstep(3.2,1.8,q)*smoothstep(.7,1.5,q));pente+=e9*(5.4*t9*(1.-t9)/(l9*max(n9,.0002)));}}}
    diffuseColor.rgb*=(1.-.8*cut)*(1.-.24*hollow);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.97,1.),lip*.75*gloss);if(gloss<.2)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.27,.11),max(cut*.55,lip*.8));if(laque)diffuseColor.rgb=mix(diffuseColor.rgb,fond9*1.4,lip*.8);if(vPlate>3.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.82,.68),lip*.6);gloss*=1.-.8*cut;}
   // Bosses : la normale suit le creux et son bourrelet, le métal froissé fait des plis autour, le fond garde l'éclat du fer frotté.
   float pas9=length(fwidth(vRest)),net9=1.-smoothstep(.0045,.0105,pas9),net8=1.-smoothstep(.011,.026,pas9); // de loin, le grain du métal froissé s'efface avant de fourmiller
   if(bosses>0&&(gloss>.2||painted>.5||vPlate>3.5)){for(int i=0;i<${bosseMax};i++){if(i>=bosses)break;if(abs(bosseAt[i].w-vScar.x)>.5)continue;
     vec3 b=vRest-bosseAt[i].xyz,l=bosseLong[i].xyz,g=normalize(bosseVers[i].xyz);float h=dot(b,g);if(h>.24)continue;float c9=h>0.?1.:.6;b-=g*h*c9;float e=bosseLong[i].w,s=dot(b,l),R9=bosseVers[i].w;vec3 d=b-l*s*(1.-1./e);float q=length(d)/R9;if(q>1.75)continue;
     float f=length(bosseVers[i].xyz),k=max(0.,1.-q*q),r=exp(-22.*(q-1.14)*(q-1.14));vec4 m1=pentu(b*46.+float(i)*7.),m2=pentu(b*19.+float(i)*3.);float n=m1.w-.5;
     vec3 v=(d-l*dot(d,l)*(1.-1./e))*((-4.*q*k+10.56*(q-1.14)*r)/(max(q,.02)*R9*R9))+(m2.xyz*7.98*net8+m1.xyz*7.36*net9)*(smoothstep(.15,.8,q)*smoothstep(1.7,1.05,q)*(vPlate>3.5?.2:1.));pente-=f*(v-g*dot(v,g)*c9);
     float ray=smoothstep(.62,.9,grit(vec3(s*9.,length(b-l*s)*210.,float(i)*5.)))*smoothstep(1.25,.2,q)*step(1.3,e);
     float pli=smoothstep(.5,.95,q)*smoothstep(1.3,1.,q),fond=smoothstep(.75,.0,q);
     if(laque){float e9=q+(grit(vRest*38.+float(i))-.5)*.95,p9=min(1.,f*60.);diffuseColor.rgb=mix(diffuseColor.rgb,fond9,smoothstep(1.16,1.02,e9)*p9);float o9=smoothstep(.92,.76,e9)*p9;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.47,.54)*(.75+.5*m2.w),o9);fer9=max(fer9,o9);gloss=mix(gloss,1.,o9);}
     else if(vPlate>3.5){ // l'os ne plie pas : il s'ébrèche en clair, et sept fêlures partent du point frappé
      float a9=atan(dot(b,cross(g,l)),s)*1.1141+.8*grit(vRest*9.+float(i)*5.),h9=fract(sin(mod(floor(a9)+14.,7.)*12.9+float(i)*7.3)*43.7),L9=.8+.95*h9,w9=abs(fract(a9)-.5-.3*(h9-.5))*q*R9*5.64,z9=smoothstep(.0056,.0018,w9-.0034*max(0.,1.-q/L9))*smoothstep(L9,L9-.35,q)*step(.1,q),o9=smoothstep(.66,.42,q+n*.55);
      diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.3*pli),vec3(.86,.79,.63)*(.62+.7*m2.w),o9*.8);diffuseColor.rgb*=1.-.86*z9*min(1.,f*60.);}
     else if(painted>.5&&gloss<.2){diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.23,.10)*(.8+.6*n),smoothstep(.95,.35,q+n*.5)*min(1.,f*26.));}
     else{diffuseColor.rgb*=1.-.34*pli-.16*k;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.90,.96),max(fond*.42,ray*.7)*min(1.,f*40.));gloss=mix(gloss,1.,fond*.5);}}}
   if(vScar.y>.015){float w=vScar.y,g=grit(vRest*15.)*.62+grit(vRest*43.)*.38,soil=smoothstep(.7-.26*w,.92-.2*w,g)*w*(abs(vScar.x-22.)<.5?.3:1.),hair=0.;
    // Rayures droites et courtes, une par cellule, dans un sens tiré au sort.
    for(int i=0;i<2;i++){vec3 c=vRest*(i==0?7.:13.)+float(i)*3.7,k=floor(c),r=fract(sin(vec3(dot(k,vec3(12.9,78.2,37.7)),dot(k,vec3(39.3,11.1,83.1)),dot(k,vec3(73.1,52.2,9.7))))*4375.5),q=c-k-.5-(r.yzx-.5)*.3;hair=max(hair,(1.-smoothstep(.008,.03,abs(dot(q,normalize(r-.5)))))*(1.-smoothstep(.22,.42,length(q)))*step(r.z,w*.8));}

    diffuseColor.rgb*=1.-.4*soil;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.93,1.),hair*.6*gloss*step(.08,vDye.a));gloss*=1.-.5*soil;}
   if(painted>.5&&gloss<.05)gloss=.2; // vernis de la peinture
   // La terre des chutes ternit par plaques, le sang éclabousse par gouttes nettes et reste un peu luisant.
   if(sali.x+sali.y>.01){float n1=grit(vRest*7.+3.),n2=grit(vRest*22.+9.),n3=grit(vRest*58.),
     k=smoothstep(.72-.4*sali.y,.98-.34*sali.y,n1*.62+n2*.38)*min(1.,sali.y*3.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.125,.055)*(.72+.55*n2),k*.8);gloss*=1.-.86*k;
     if(sali.x>.01){float g=(1.-n1)*.46+n2*.34+n3*.2,l=.79-.215*sali.x;k=smoothstep(l,l+.022,g);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.3,.004,.012),vec3(.13,.002,.006),smoothstep(l+.02,l+.14,g)),k*.95);gloss=mix(gloss,.32,k);}}`)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    if(vPlate>.5&&vPlate<1.5&&motif>.5&&motif<4.5||vPlate<-.5||vPlate>.42&&vPlate<.48||vPlate>.04&&vPlate<.16){vec2 dh=vPlate>.3?vec2(dot(cisele,dX9),dot(cisele,dY9)):trait9;vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));}
    if(scars>0||bosses>0){vec2 dh=vec2(dot(pente,dX9),dot(pente,dY9));vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));}`)
   .replace('#include <specularmap_fragment>','#include <specularmap_fragment>\nspecularStrength*=mix(.06,1.,gloss)*vTon;')
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nif(vDye.a<0.)totalEmissiveRadiance+=vDye.rgb*-vDye.a;')
   .replace('#include <envmap_fragment>',`
    vec3 lit=outgoingLight;
    #ifdef USE_ENVMAP
     vec3 bounce=reflect(-geometryViewDir,normal)*mat3(viewMatrix); // le reflet, tourné dans le monde
     float face14=1.-clamp(dot(normal,geometryViewDir),0.,1.),rim=pow(face14,2.4);
     vec3 mirror=textureCube(envMap,vec3(flipEnvMap*bounce.x,bounce.yz),3.2).rgb;
     outgoingLight=mix(lit,lit*(.86-.2*rim)+mirror*mix(max(diffuseColor.rgb*1.25,vec3(noir12)),vec3(vTon*vTon),rim)*(.36+.5*rim)*shine,gloss);
     // Un métal poli teint à la cuve se lit comme un miroir bombé : le même reflet, plus net, avec le ciel clair au ras de l'horizon, un trait sombre dessous et le sol qui remonte ; en haut des pièces, une arête prend le jour.
     if(noir12>0.){float y13=bounce.y+.05*normal.x,p13=mix(mix(.46,1.12,1.-smoothstep(-.75,-.04,y13)),mix(1.62,.88,smoothstep(.02,.75,y13)),smoothstep(-.05,.07,y13)),a13=pow(face14,3.)*smoothstep(-.1,.6,dot(normal,viewMatrix[1].xyz))*.22*vTon;
      vec3 m13=mix(mirror,textureCube(envMap,vec3(flipEnvMap*bounce.x,bounce.yz),2.6).rgb,.5)*p13;
      outgoingLight=mix(lit,lit*(.80-.2*rim)+(m13*mix(max(diffuseColor.rgb*1.3,vec3(noir12)),vec3(vTon*vTon),rim)*(.44+.42*rim)+a13*m13)*shine,gloss);}
     if(email12){float f9=.05+.62*pow(face14,3.6);outgoingLight=lit*(1.-.45*f9)*.97+mirror*(f9*1.15*vTon*vTon*shine);} // l'émail : une couleur franche sous un verre qui ne reflète que le ciel
     if(dragon9){float nv=1.-face14;vec3 nacre=.5+.5*cos(6.2832*(vec3(.0,.33,.62)+.95*nv+.55*vRest.y+.35*abs(vRest.x)));outgoingLight+=mirror*(nacre-.42)*(.10+.34*rim)*vTon*shine;} // la nacre : le reflet change de couleur avec l’angle
     if(vernis9){float f9=.06+.7*pow(face14,4.);outgoingLight=lit*(1.-.5*f9)+mirror*f9*1.3*vTon*shine;}
     if(laque){float f9=.045+.70*pow(face14,4.);outgoingLight=mix(lit*(1.-.5*f9)+mirror*(f9*1.25*vTon*vTon*shine),outgoingLight,fer9);} // la laque reflète en blanc, comme un vernis
    #endif`)
   if(typeof teint==='object')teint.eclairer(shader,{quand:'vPlate>.2&&vPlate<.3',creux:'clamp((vTon-.4)*2.,0.,1.)'})
 }
 return m
}
function dyeSuit(p,colors){
 const c=new T.Color()
 for(const [k,v] of Object.entries(colors)){
  if(k==='motif'){p.cloak.userData.motif.value=v||0;continue}
  const [hex,gloss=k==='metal'||k==='trim'?1:0]=Array.isArray(v)?v:[v];c.setHex(hex);p.cloak.userData.palette[hue[k]].set(c.r,c.g,c.b,gloss)
 }
 if(R.software)for(const m of p.plates)bakeDye(m,p.cloak.userData.palette)
}
function bakeDye(m,palette){
 const dye=m.geometry.attributes.dye;let c=m.geometry.attributes.color
 if(!m.userData.own){m.geometry=m.geometry.clone();m.userData.own=true;c=null}
 if(!c){c=new T.BufferAttribute(new Float32Array(dye.count*3),3);m.geometry.setAttribute('color',c)}
 for(let i=0;i<dye.count;i++){const q=palette[Math.round(dye.getX(i))],k=dye.getY(i);c.setXYZ(i,q.x*k,q.y*k,q.z*k)}
}

const facing={rx:-PI/2}
function forgeSuit(){
 const M=new Smith(),h=hue
 M.on('plastron')
 M.tube([[.29,.1],[.322,.15],[.352,.2],[.4,.29],[.431,.39],[.43,.47],[.398,.55],[.335,.615],[.268,.65],[.24,.66]],h.metal,{sz:.82,ridge:.032,rw:.2,n:36})
 M.hoop(.262,.655,.018,h.brass,{sz:.84,n:30})
 for(const f of [-1,1]){
  const chest=(a,y)=>{const r=mix(.352,.431,ease((y-.2)/.2))*(y>.47?mix(1,.72,ease((y-.47)/.18)):1)+.008,b=.032*Math.exp(-a*a/.08);return [r*sin(a),y,-(r*.82+b)*cos(a)]}
  M.patch((u,v)=>{const y=mix(.615,.215,u),a=f*(.98*(1-u)**1.25+.05)+f*(v-.5)*.075,p=chest(a,y);return p},seg(14),1,h.brass,{out:[0,.4,.2]})
 }
 M.stud(0,.235,-.345,.036,h.gold,.7,10)
 M.on('body')
 for(let j=0;j<3;j++){const y=.112-j*.057,r=.35+j*.03;M.tube([[r-.02,y+.018,.5],[r,y+.004],[r+.016,y-.036],[r+.029,y-.062],[r+.022,y-.072],[r,y-.07,.5]],j%2?h.metal:h.trim,{sz:.85,n:34,ridge:.012,rw:.14})}
 M.tube([[.392,-.05,.6],[.41,-.09,.9],[.424,-.13]],h.mail,{sz:.85,n:42,wave:.017,waves:14})
 M.tube([[.335,.158,.7],[.366,.154],[.371,.128],[.366,.1],[.335,.097,.7]],h.leather,{sz:.88,n:34})
 for(const [x,y,w,t] of [[0,.171,.165,.024],[0,.085,.165,.024],[-.076,.128,.024,.11],[.076,.128,.024,.11]])M.box(x,y,-.342,w,t,.04,h.brass)
 M.box(.012,.128,-.35,.12,.018,.03,h.gold);M.box(-.115,.128,-.334,.036,.075,.03,h.brass)
 M.box(.115,.028,-.386,.056,.19,.016,h.leather,0,{rz:.1,rx:-.17});M.box(.124,-.075,-.408,.062,.044,.022,h.brass,0,{rz:.1,rx:-.17})
 M.ball(.392,.03,.07,.062,.082,.085,h.leather,0,seg(12));M.ball(.402,.066,.07,.064,.05,.09,h.wood,0,seg(12));M.stud(.462,.045,.07,.02,h.gold,1,6)
 for(const [y,r,t,k] of [[.585,.375,.072,0],[.665,.352,.07,1.4]])M.patch((u,v)=>{const a=tau*u,q=tau*v,w=t*(1+.16*sin(a*7+k+q)),R0=r+.016*sin(a*3+k);return [(R0+w*cos(q)*1.1)*sin(a),y+w*.82*sin(q)+.014*cos(a*2),-(R0*.9+w*cos(q))*cos(a),.82+.18*cos(q-.9)]},seg(38),seg(9),k?h.lining:h.cloth,{out:[0,y,0]})
 for(const f of [-1,1]){M.cyl(.278*f,.545,-.292,.071,.071,.05,h.brass,0,seg(18),{rx:PI/2+.24,ry:-f*.62});M.stud(.297*f,.548,-.318,.037,h.gold,.8,10);for(let i=0;i<8;i++){const a=tau*i/8;M.stud(.285*f+.05*sin(a)*.8,.545+.052*cos(a),-.31+f*.05*sin(a)*.55,.011,h.gold,1,5)}}
 M.on('plastron');for(let i=0;i<11;i++){const u=i/10*2-1;M.ball(.235*u,.492+.062*u*u,-.402+.075*u*u,.0165,.0165,.0165,h.gold,0,seg(6))}
 M.on('body').at(-.4,.045,.1,0,()=>{M.lathe(0,0,0,[[.0,-.66],[.022,-.63],[.036,-.5],[.046,-.05],[.05,0]],h.leather,0,seg(10),{sz:.55});for(const y of [-.03,-.3])M.hoop(.047,y,.012,h.brass,{sz:.6,n:12});M.lathe(0,-.6,0,[[0,-.1],[.024,-.07],[.041,.02],[.036,.06]],h.brass,0,seg(10),{sz:.62})},{rx:-.62,rz:-.2})
 for(const [f,S] of [[-1,'L'],[1,'R']]){
  M.on('shoulder'+S).at(f*.012,.012,0,0,()=>{
   M.shell(.196,.178,.206,1.25,1.86,h.trim,{m:3});M.shell(.21,.192,.219,.82,1.38,h.metal,{m:3});M.shell(.224,.206,.232,0,.96,h.metal,{m:5,ridge:.01,rw:.5})
   M.hoop(.224*sin(.96),.206*cos(.96),.0135,h.brass,{sz:1.036});M.hoop(.196*sin(1.84),.178*cos(1.84),.011,h.brass,{sz:1.05})
   M.cyl(0,.205,0,.05,.042,.022,h.brass,0,seg(14));M.stud(0,.218,0,.03,h.gold,1,8)
   for(const a of [-.7,.7,2.44,3.84])M.stud(.219*sin(1.12)*sin(a),.2*cos(1.12),-.228*sin(1.12)*cos(a),.014,h.gold,1,5)
  },{rz:-f*.52})
  M.on('upper'+S).cyl(0,0,0,.107,.112,.36,h.mail,0,seg(14),{open:true}).tube([[.11,-.1,.6],[.124,-.09],[.13,-.01],[.124,.06],[.11,.07,.6]],h.trim,{n:20})
  M.on('elbow'+S).ball(0,0,0,.115,.115,.115,h.mail,0,seg(12)).at(0,0,0,0,()=>{M.shell(.128,.146,.138,0,1.42,h.metal,{m:5,n:18});M.hoop(.128*sin(1.42)*1.01,.146*cos(1.42),.011,h.brass,{sz:1.07,n:18});M.stud(0,.146,0,.028,h.gold,1,8)},facing)
  M.on('fore'+S).tube([[.092,-.17,.7],[.101,-.13],[.112,-.02],[.124,.075],[.124,.115],[.108,.13,.6]],h.metal,{n:22,ridge:.012,rw:.3}).hoop(.124,.106,.012,h.brass,{n:18}).tube([[.106,-.075,.8],[.115,-.066],[.118,-.03],[.111,-.02,.8]],h.trim,{n:18})
  M.on('fist'+S).tube([[.09,.03,.6],[.103,.055],[.12,.1],[.146,.165],[.16,.195],[.151,.198,.6],[.12,.13,.5]],h.trim,{n:22}).hoop(.158,.196,.012,h.brass,{n:20})
  M.ball(0,-.012,0,.112,.108,.116,h.leather,0,seg(12))
  M.at(0,-.008,0,0,()=>{M.shell(.128,.134,.138,0,.78,h.metal,{m:3,n:16});M.shell(.122,.125,.13,.66,1.3,h.metal,{m:3,n:16});M.stud(0,.138,0,.023,h.gold,1,6)},facing)
  for(let i=0;i<4;i++){const x=-.079+i*.0525,q=.006*(i===0||i===3?1:0);M.ball(x,-.102+q,-.052,.0285,.036,.05,h.trim,0,seg(8));M.ball(x,-.119+q,.022,.028,.032,.044,h.metal,0,seg(8));M.ball(x,-.083+q,.083,.026,.038,.03,h.trim,0,seg(8))}
  M.ball(-f*.108,-.052,.052,.035,.06,.038,h.trim,0,seg(8),{rz:f*.5})
  M.on('thigh'+S).cyl(0,0,0,.115,.128,.37,h.mail,0,seg(14),{open:true})
  M.tube([[.13,-.15,.6],[.143,-.14],[.153,-.06],[.156,.03],[.148,.1]],h.metal,{n:22,a0:-2.05,a1:2.05,ridge:.011,rw:.3})
  M.tube([[.152,.215,.6],[.174,.19],[.186,.115],[.194,.05],[.186,.036],[.17,.04,.5]],h.trim,{n:18,a0:-1.28+f*.34,a1:1.28+f*.34,ridge:.012});M.hoop(.19,.043,.0115,h.brass,{n:16,a0:-1.28+f*.34,a1:1.28+f*.34})
  M.on('knee'+S).ball(0,0,0,.117,.12,.117,h.mail,0,seg(12))
  for(const s of [-1,1])M.tube([[.128,s*.085-.03,.7],[.141,s*.085-.022],[.144,s*.085+.018],[.13,s*.085+.028,.7]],h.trim,{n:14,a0:-1.35,a1:1.35})
  M.at(0,0,0,0,()=>{M.shell(.129,.154,.143,0,1.3,h.metal,{m:5,n:20,ridge:.004});M.hoop(.129*sin(1.3),.154*cos(1.3),.011,h.brass,{sz:1.1,n:20})},facing)
  M.cyl(f*.128,0,.012,.066,.06,.03,h.metal,0,seg(14),{rz:PI/2});M.stud(f*.146,0,.012,.026,h.gold,1,6);M.stud(0,.004,-.156,.024,h.gold,1,6)
  M.on('shin'+S).tube([[.101,-.175,.7],[.111,-.15],[.106,-.09],[.119,.005],[.13,.075],[.126,.135],[.108,.16,.6]],h.metal,{n:24,ridge:.017,rw:.24}).hoop(.113,-.146,.0125,h.brass,{n:18}).tube([[.121,.09,.7],[.134,.098],[.135,.128],[.123,.136,.7]],h.trim,{n:20})
  M.on('foot'+S).patch((u,v)=>{const a=tau*u,b=PI*v,s=sin(b),x=.15*s*sin(a),z=-.055-.232*s*cos(a),y=-.03+.108*cos(b);return [x*(z<-.12?mix(1,.74,ease((-.12-z)/.17)):1),max(y,-.108),z]},seg(20),seg(10),h.metal,{out:[0,-.04,-.055]})
  for(let j=0;j<4;j++){const z0=-.035-j*.052,q=z=>sqrt(max(.05,1-((z+.055)/.236)**2))*(z<-.12?mix(1,.8,ease((-.12-z)/.17)):1);M.patch((u,v,i,k)=>{const a=(u-.5)*2.7,z=z0-.058*[0,.15,.9,1][k],s=q(z),e=[0,.012,.016,.001][k];return [(.15*s+e)*sin(a),-.03+(.108*(z<-.12?s*1.02:s)+e)*cos(a),z,k===0||k===3?.55:1]},seg(14),3,j%2?h.metal:h.trim,{out:[0,-.05,z0]})}
  M.patch((u,v,i,j)=>{const a=tau*u,c=cos(a),q=[.9,1.02,1.05,1.03,0][j],y=[-.045,-.066,-.1,-.13,-.13][j];return [.15*q*sin(a)*mix(1,.78,ease((c-.3)/.7)),y,-.055-.232*q*c,j===0?.6:1]},seg(22),4,h.ink,{out:[0,-.09,-.05]})
  M.hoop(.124,.062,.02,h.brass,{n:18});M.cyl(0,.0,.178,.011,.014,.07,h.brass,0,6,{rx:PI/2});M.cyl(0,0,.226,.03,.03,.012,h.gold,0,6,{rz:PI/2})
 }
 return M
}
const heads={
 rond:{name:'Heaume rond',price:0},
 droit:{name:'Heaume de croisade',price:90},
 barbute:{name:'Barbute',price:120},
 bec:{name:'Bassinet à bec',price:150},
 loup:{name:'Heaume du loup',price:240},
 gladiateur:{name:'Casque à grille',price:180},
 viking:{name:'Casque à lunettes',price:170},
 croise:{name:'Grand heaume ajouré',price:200},
 noir:{name:'Heaume du corbeau cornu',price:240},
 samourai:{name:'Kabuto du rictus',price:280,note:'Ses dents et ses lames d’or sautent sous les gros coups. Aucun avantage.'},
 oni:{name:'Masque de démon',price:300,note:'Une corne peut y rester. Aucun avantage.'},
 general:{name:'Casque du général',price:260,note:'Le panache s’y change en gerbe de crins. Aucun avantage.'},
 dragon:{name:'Gueule du dragon',price:360,note:'Tes yeux au fond de sa gorge. Aucun avantage.'},
 lion:{name:'Lion gardien',price:320,note:'Un grelot sous la barbe. Aucun avantage.'},
 crane:{name:'Crâne du vieux roi',price:290,note:'Couronne comprise. Aucun avantage.'},
 lune:{name:'Renard de lune',price:340,note:'Le plus grand croissant d’Heaumebourg. Aucun avantage.'}}
const cousine={heaume:{gladiateur:'rond',viking:'bec',croise:'droit',noir:'bec',samourai:'barbute',oni:'loup',general:'bec',dragon:'loup',lion:'loup',crane:'droit',lune:'bec',tonnelier:'droit'},ecu:{gladiateur:'targe',viking:'rond',croise:'ecu',noir:'targe',tonnelier:'rond'}}
function forgeHead(kind){
 kind=cousine.heaume[kind]||kind
 const M=new Smith().on('heaume'),h=hue
 const slit=(o,y0=-.058,y1=.08)=>M.patch((u,v)=>{const a=mix(-o,o,u),y=mix(y0,y1,v),r=mix(.503,.509,v);return [r*sin(a),y,-r*cos(a),.9]},seg(26),1,h.ink)
 const pivot=()=>{for(const f of [-1,1]){M.cyl(.505*f,.012,0,.118,.112,.05,h.trim,0,seg(22),{rz:PI/2});M.cyl(.53*f,.012,0,.09,.082,.03,h.brass,0,seg(20),{rz:PI/2});for(let i=0;i<8;i++){const a=tau*i/8;M.ball(.546*f,.012+.056*cos(a),.056*sin(a),.012,.02,.02,h.gold,0,seg(6))}M.stud(.55*f,.012,0,.03,h.gold,1,8)}}
 const band=(y,r)=>{M.tube([[r-.004,y-.03,.7],[r+.013,y-.026],[r+.016,y],[r+.013,y+.026],[r-.004,y+.03,.7]],h.brass,{n:44});for(let i=0;i<16;i++){const a=(i+.5)*PI/8;M.stud((r+.017)*sin(a),y,-(r+.017)*cos(a),.0155,h.gold,1,6)}}
 const nape=()=>{for(let j=0;j<2;j++)M.tube([[.4+.02*j,-.245-.034*j,.6],[.45+.022*j,-.25-.034*j],[.47+.024*j,-.29-.036*j],[.455+.024*j,-.298-.036*j,.6]],j?h.trim:h.metal,{a0:.95,a1:tau-.95,n:30})}
 const skull=[[.0,.598],[.067,.594],[.157,.579],[.253,.547],[.34,.492],[.409,.421],[.444,.358],[.477,.293],[.495,.223],[.503,.15],[.505,.09]]
 const comb=(w,k,c=h.metal)=>M.patch((u,v)=>{const s=u*2-1,f=clamp(abs(s))*(skull.length-1),i=min(skull.length-2,floor(f)),q=f-i,r=mix(skull[i][0],skull[i+1][0],q),y=mix(skull[i][1],skull[i+1][1],q),x=(v-.5)*2,e=k*(1-x*x)*min(1,(1-abs(s))*7)+.002,n=hypot(r,(y-.09))||1;return [x*w,y+(y-.09)/n*e,-Math.sign(s||1)*(r+r/n*e)]},seg(38),6,c,{out:[0,.1,0]})
 const wrap=(o,y0=-.062,y1=.092)=>M.tube([[.506,y0],[.508,(y0+y1)/2],[.505,y1]],h.metal,{a0:o-.04,a1:tau-o+.04,n:32})
 const holes=(y0,rows,r0)=>{for(const f of [-1,1])for(let j=0;j<3;j++)for(let k=0;k<rows;k++){const a=f*(.25+.155*j),r=r0-.02*k;M.ball(r*sin(a),y0-k*.072,-r*cos(a),.019,.026,.012,h.ink,0,seg(8),{ry:-a})}}
 if(kind==='droit'){
  M.tube([[.0,.47],[.3,.468],[.43,.44],[.468,.4],[.484,.33],[.497,.2],[.505,.09]],h.metal,{n:44});slit(1.02);wrap(1.02)
  M.tube([[.504,-.05],[.506,-.12],[.492,-.2],[.468,-.285],[.452,-.3],[.43,-.29,.6]],h.metal,{n:44,ridge:.02,rw:.12})
  M.hoop(.47,.405,.016,h.brass,{n:40});M.hoop(.466,-.288,.018,h.brass,{n:40})
  M.patch((u,v,i,j)=>{const y=mix(.41,-.275,u),r=(y>.2?mix(.497,.47,ease((y-.2)/.21)):y<-.12?mix(.506,.47,ease((-.12-y)/.17)):.505)+(j%2?.03:.012)+(abs(y)<.07?.012:0),a=(v-.5)*.15;return [r*sin(a),y,-r*cos(a)]},seg(16),2,h.brass,{out:[0,.05,0]})
  for(const y of [.106,-.074])M.tube([[.5,y-.022,.7],[.522,y-.018],[.524,y+.018],[.5,y+.022,.7]],h.brass,{n:40})
  for(let i=0;i<12;i++){const a=(i+.5)*tau/12;if(abs(angleDiff(a,0))>.2)M.stud(.525*sin(a),.106,-.525*cos(a),.015,h.gold,1,6)}
  for(const f of [-1,1])for(let j=0;j<3;j++)for(let k=0;k<3;k++){const a=f*(.22+.13*j),r=.5-.013*k;M.ball(r*sin(a),-.13-k*.05,-r*cos(a),.0145,.0145,.01,h.ink,0,6,{ry:-a})}
 }else if(kind==='barbute'){
  M.tube(skull,h.metal,{n:44,ridge:.02,rw:.12});slit(.92);wrap(.92)
  M.patch((u,v)=>{const a=mix(-.13,.13,u),y=mix(-.33,-.05,v);return [.5*sin(a),y,-.5*cos(a)-.004]},4,1,h.ink)
  M.tube([[.507,-.055],[.509,-.12],[.5,-.22],[.482,-.32],[.468,-.355],[.45,-.345,.6]],h.metal,{a0:.145,a1:tau-.145,n:46})
  for(const f of [-1,1]){M.patch((u,v)=>{const y=mix(-.345,-.066,u),a=f*(.135+v*.05),r=(y<-.12?mix(.509,.477,ease((-.12-y)/.23)):.509)+.016*sin(PI*v);return [r*sin(a),y,-r*cos(a)]},seg(10),3,h.brass)}
  M.patch((u,v)=>{const a=mix(-.94,.94,u),r=.51+.018*sin(PI*v),y=.072+.036*v;return [r*sin(a),y,-r*cos(a)]},seg(26),3,h.brass)
  for(const f of [-1,1])M.patch((u,v)=>{const a=f*mix(.18,.94,u),r=.51+.016*sin(PI*v),y=-.085+.032*v;return [r*sin(a),y,-r*cos(a)]},seg(14),3,h.brass)
  comb(.036,.06,h.brass);M.hoop(.47,-.345,.015,h.brass,{n:40,a0:.16,a1:tau-.16})
  for(const f of [-1,1])for(let i=0;i<5;i++){const a=f*(1.25+i*.38);M.stud(.512*sin(a),-.02,-.512*cos(a),.017,h.gold,1,6)}
 }else if(kind==='bec'){
  M.tube([[.0,.7],[.05,.67],[.14,.6],[.25,.52],[.35,.43],[.43,.33],[.48,.22],[.503,.12],[.506,.07]],h.metal,{n:44});slit(.9);wrap(.9)
  M.patch((u,v)=>{const a=mix(-1.25,1.25,u),y=mix(-.058,-.29,v),q=Math.exp(-(a*a)/.16)*sin(PI*clamp(v*.86+.12))*.3,r=mix(.508,.452,ease(v))+q;return [r*sin(a)*(1-q*.6),y-.1*q,-r*cos(a)]},seg(34),seg(10),h.metal,{out:[0,-.15,0]})
  M.tube([[.507,-.055],[.5,-.15],[.468,-.28],[.45,-.3],[.43,-.29,.6]],h.trim,{a0:1.2,a1:tau-1.2,n:30})
  M.patch((u,v)=>{const a=mix(-1.0,1.0,u),r=.512+.024*sin(PI*v)+.05*Math.exp(-a*a/.03)*v*0,y=-.082+.036*v;return [r*sin(a),y,-r*cos(a)]},seg(26),3,h.brass)
  for(const f of [-1,1])for(let j=0;j<3;j++)for(let k=0;k<2;k++){const a=f*(.13+.1*j),q=Math.exp(-(a*a)/.16)*(k?.27:.295),r=.49+q;M.ball(r*sin(a)*(1-q*.6),-.15-k*.055-.1*q,-r*cos(a),.014,.018,.016,h.ink,0,6,{ry:-a})}
  band(.103,.505);nape();pivot()
 }else if(kind==='loup'){
  M.tube(skull,h.metal,{n:44});slit(.86);wrap(.86);band(.118,.503)
  M.patch((u,v)=>{const a=mix(-1.2,1.2,u),y=mix(-.056,-.285,v),q=Math.exp(-(a*a)/.09)*sin(PI*clamp(v*.8+.2))*.24,r=mix(.508,.455,ease(v))+q;return [r*sin(a),y-.05*q,-r*cos(a)]},seg(34),seg(9),h.metal,{out:[0,-.15,0]})
  M.tube([[.507,-.055],[.5,-.15],[.468,-.27],[.45,-.29],[.43,-.28,.6]],h.trim,{a0:1.15,a1:tau-1.15,n:30})
  M.ball(0,-.1,-.735,.062,.045,.04,h.ink,0,seg(10));for(const f of [-1,1]){for(let j=0;j<3;j++){const a=f*(.14+j*.13),r=.7-.075*j;M.cyl(r*sin(a),-.255+.012*j,-r*cos(a)+.02,.002,.024,.075-.012*j,h.ivory,0,6)}
   M.at(f*.3,.43,.02,0,()=>{M.lathe(0,0,0,[[.15,-.06],[.135,.06],[.075,.21],[0,.33]],h.metal,0,seg(12),{sz:.5});M.lathe(0,.0,-.045,[[.09,-.02],[.08,.06],[.04,.17],[0,.24]],h.lining,0,seg(10),{sz:.42})},{rz:-f*.34,rx:-.08})
   for(let j=0;j<4;j++)M.ball(f*(.47-.02*j),-.13-.05*j,.12+.09*j,.05,.035,.12,h.trim,0,seg(8),{rx:.5,ry:f*.3})}
  nape();pivot()
 }else{
  M.tube(skull,h.metal,{n:44});slit(.9);wrap(.9);comb(.04,.042)
  M.tube([[.506,-.055],[.505,-.09],[.493,-.16],[.468,-.232],[.444,-.262],[.42,-.258,.6]],h.metal,{n:44,ridge:.036,rw:.13})
  M.hoop(.452,-.25,.02,h.trim,{n:40});band(.118,.503)
  for(const y of [.076,-.066])M.patch((u,v)=>{const a=mix(-.96,.96,u),r=.507+.016*sin(PI*v);return [r*sin(a),y-.013+.026*v,-r*cos(a)]},seg(26),3,h.trim)
  holes(-.115,2,.503);nape();pivot()
 }
 M.lathe(0,kind==='droit'?.45:kind==='bec'?.62:.565,0,[[.13,0],[.118,.03],[.098,.05],[.104,.09],[.085,.1]],h.brass,0,seg(20));return M
}
function plume(M,path,w,a,b,{n=16,cup=.35,tips=5}={}){
 const at=u=>{const k=u*(path.length-1),i=min(path.length-2,Math.floor(k)),v=k-i,p=q=>path[clamp(q,0,path.length-1)];return [0,1,2].map(c=>{const [p0,p1,p2,p3]=[p(i-1),p(i),p(i+1),p(i+2)].map(x=>x[c]);return .5*(2*p1+(p2-p0)*v+(2*p0-5*p1+4*p2-p3)*v*v+(3*p1-p0-3*p2+p3)*v*v*v)})}
 M.patch((u,v)=>{
  const p=at(u),q=at(min(1,u+.02)),o=at(max(0,u-.02)),d=[0,1,2].map(i=>q[i]-o[i]),L=hypot(...d)||1,s=(v-.5)*2,W=w*sin(PI*clamp(.12+u*.86))**.62*(1+.12*sin(u*tips*tau+abs(s)*2))
  let sx=d[2]/L,sz=-d[0]/L,k=hypot(sx,sz);if(k<.2){sx=1;sz=0;k=1}
  return [p[0]+sx/k*s*W,p[1]-cup*W*s*s-.02*abs(s)*u,p[2]+sz/k*s*W,mix(.72,1.08,1-abs(s))*mix(.8,1.05,u)]
 },seg(n),4,a,{both:true,out:[path[0][0],-2,path[0][2]]})
 M.patch((u,v)=>{const p=at(u*.94),h=tau*v,r=.013*(1-u*.7);return [p[0]+r*cos(h),p[1]+.004+r*sin(h),p[2]]},seg(8),3,b,{out:[path[0][0],-3,0]})
}
function ostrich(M,path,w,a,b,{n=26,droop=.5,graine=0}={}){
 const at=u=>{const k=clamp(u)*(path.length-1),i=min(path.length-2,floor(k)),v=k-i,p=q=>path[clamp(q,0,path.length-1)];return [0,1,2].map(c=>{const [p0,p1,p2,p3]=[p(i-1),p(i),p(i+1),p(i+2)].map(x=>x[c]);return .5*(2*p1+(p2-p0)*v+(2*p0-5*p1+4*p2-p3)*v*v+(3*p1-p0-3*p2+p3)*v*v*v)})}
 const N=seg(n*1.85),K=max(3,seg(6.6)),al=x=>{const q=sin((x+graine*17.3)*127.1)*43758.5;return q-floor(q)},norme=v=>{const l=hypot(...v)||1;return v.map(c=>c/l)},croix=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]]
 M.patch((u,v)=>{const p=at(u),h=tau*v,r=.019*(1-u*.85);return [p[0]+r*cos(h),p[1]+r*sin(h),p[2],.7]},seg(12),4,b,{out:[path[0][0],-3,0]})
 const barbe=(u,s,e9)=>{const p=at(u),d=norme([0,1,2].map(c=>at(min(1,u+.03))[c]-at(max(0,u-.03))[c])),k=hypot(d[0],d[2]),X=k<.25?[1,0,0]:[d[2]/k,0,-d[0]/k],H=norme(croix(X,d)),haut=H[1]<0?H.map(c=>-c):H,g=al(e9*3.1+s*7.7),g2=al(e9*5.3+s*3.3+4)
  const L=w*(.50+.66*sin(PI*clamp(.12+u*.76)))*(.88+.26*g)*(s?1:.74),W=.035*(1-.20*u)*(.9+.3*g2)*(N<24?1.6:1),lat=s?s*(.95+.10*g):(g-.5)*1.1,leve=s?.34+.22*g2:.80,ton=.90+.20*g2,P=[p.slice()],D=[]
  let v=norme([0,1,2].map(c=>X[c]*lat+haut[c]*leve+d[c]*.50));for(let i=0;i<=K;i++){D.push(v);const t=(i+.5)/K,roule=2.5*max(0,t-.46)*(.75+.5*g),c=P[i];if(i<K)P.push(c.map((q,a)=>q+v[a]*L*1.12/K));v=norme(v.map((q,a)=>q+(-(X[a]*(s||lat)*.80+haut[a]*.45)*roule+(a===1?-droop*(.42+1.05*t):0))*(5/K)))}
  M.color(e9%5===4?b:a);const base=M.n
  for(let i=0;i<=K;i++){const t=i/K,c=P[i],T=norme(D[i].map((q,a)=>q+(D[i-1]?.[a]??q))),nn=norme([0,1,2].map(k=>haut[k]*.80+X[k]*(s||lat)*(.30+.62*t)+d[k]*.15*t)),B=norme(croix(T,nn)),r=W*(.50+.50*sin(PI*clamp(t*.90+.08)))*(i===K?.42:1)
   for(const y of [-1,0,1]){const m=norme([0,1,2].map(k=>nn[k]+B[k]*y*.62)),x=[0,1,2].map(k=>c[k]+B[k]*y*r-nn[k]*abs(y)*r*.50);M.vert(x[0],x[1],x[2],m[0],m[1],m[2],0,0,0,0,0,mix(.58,1.20,ease(t))*ton*(y?.86:1.07))}
   if(i){const o=base+(i-1)*3;for(const y of [0,1]){const A=o+y,C=A+3;M.tri(A,C,A+1);M.tri(A+1,C,C+1);M.tri(A,A+1,C);M.tri(A+1,C+1,C)}}}}
 {const D9=N>24?2:1,rangs=seg(23)*D9
 M.patch((u,v,i)=>{const y=2*v-1,creux=D9>1&&i%2,q9=clamp(u*.97+.02+.075*abs(y)*(1-u)),p=at(q9),q=at(min(1,q9+.03)),o=at(max(0,q9-.03)),d=norme([0,1,2].map(c=>q[c]-o[c])),k=hypot(d[0],d[2]),X=k<.25?[1,0,0]:[d[2]/k,0,-d[0]/k],H=norme(croix(X,d)),h=H[1]<0?-1:1,l=w*(creux?.60:.71)*sin(PI*clamp(.13+u*.77))*y,e=.016+(creux?0:.012);return [p[0]+X[0]*l-h*H[0]*e,p[1]+X[1]*l-h*H[1]*e-droop*l*l*2.6,p[2]+X[2]*l-h*H[2]*e,(creux?.46:.80)+.14*u-.10*(1-abs(y))]},rangs,6,a,{both:true,out:[path[0][0],-3,0]})}
 for(let i=N;i>=0;i--)for(const s of i%2?[-1,1,0]:[1,-1,0]){const u=clamp((i+(s>0?.33:s?0:.66))/N,.02,.995);if(s||i%2===0&&N>18)barbe(u,s,i)}
}
function penne(M,len,r,c,nervure,{couche=.05,graine=0,barbes=11,plat=.80,pans=13}={}){
 const B=max(3,seg(barbes)),R9=B*2+1,K=seg(pans),al=x=>{const q=sin((x+graine*7.7)*91.7)*43758.5;return q-floor(q)}
 const large=u=>r*(u<.40?mix(.42,1,sin(u/.40*PI/2)):sqrt(max(0,1-((u-.40)/.60)**2.7))),pli=u=>couche*u*u
 M.patch((u,v,i)=>{const a=tau*v,e=abs(sin(a)),b=i>>1,bord=i&1,k=(b+(bord?.92:0))/(B+.30),y=clamp(k+.23*e*min(1,(1-k)*1.9)*min(1,k*5+.3)*(1+.35*(al(b)-.5))),fin=i===R9,doux=min(1,(1-k)*3.2),w=fin?0:large(min(y,.975))*(bord?1.02+(.03+.07*e*al(b+3))*doux:1.01-.12*doux)
  return [w*plat*cos(a),len*(fin?1:y),w*.86*sin(a)+pli(y),(fin?1.06:bord?1.10:1.06-.42*doux)*mix(.80,1.06,y)*(1-.10*e)]},R9,K,c,{out:[0,len/2,0]})
 if(fineness>.6)for(const f of [-1,1])M.patch((u,v)=>{const y=.02+.84*u,q=.0080*(1-.74*u),a=PI*(v-.5);return [f*(large(y)*plat*1.02+q*cos(a)*.9),len*y,q*sin(a)*1.5+pli(y),1]},seg(11),2,nervure,{out:[0,len/2,0]})
}
function tige30(M,chemin,rayon,c,{n=24,k=10,a0=0,a1=tau}={}){
 const F=chemin.length-1,at=u=>{const x=clamp(u)*F,i=min(F-1,floor(x)),v=x-i,p=q=>chemin[clamp(q,0,F)];return [0,1,2].map(c=>{const [p0,p1,p2,p3]=[p(i-1),p(i),p(i+1),p(i+2)].map(x=>x[c]);return .5*(2*p1+(p2-p0)*v+(2*p0-5*p1+4*p2-p3)*v*v+(3*p1-p0-3*p2+p3)*v*v*v)})}
 const uni=v=>{const l=hypot(...v)||1;return v.map(c=>c/l)},croix=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],N=seg(n),R9=[]
 let X=null;for(let i=0;i<=N;i++){const u=i/N,p=at(u),q=at(min(1,u+.01)),o=at(max(0,u-.01)),d=uni(q.map((c,j)=>c-o[j]));if(!X)X=abs(d[0])<.8?[1,0,0]:[0,0,1];const h=X[0]*d[0]+X[1]*d[1]+X[2]*d[2];X=uni(X.map((c,j)=>c-d[j]*h));R9.push([p,X,croix(d,X)])}
 const m=R9[N>>1][0];return M.patch((u,v,i)=>{const [p,x,y]=R9[i],a=mix(a0,a1,v),[r,t=1]=rayon(u,a);return [0,1,2].map(j=>p[j]+r*(x[j]*cos(a)+y[j]*sin(a))).concat(t)},N,a1-a0<6?k:seg(k),c,{out:a1-a0<6?at(.5):m})
}
function forgeCrest(kind){
 const M=new Smith().on('cimier'),{plumeA:A,plumeB:B,brass:G,gold:O,ivory:I}=hue
 if(kind==='panache'){
  M.at(0,.1,0,0,()=>{for(const [f,l,z] of [[0,1.06,0],[-.62,.9,.0],[.62,.9,.0]])ostrich(M,[[0,.0,0],[f*.07,.22*l,.03],[f*.2,.37*l,.2+z],[f*.33,.32*l,.44+z],[f*.42,.1*l,.64+z],[f*.45,-.12,.7+z]],.182,A,B,{n:23,droop:.62,graine:f*2+3});M.lathe(0,-.03,0,[[.1,0],[.115,.05],[.09,.1]],G,0,seg(16))})
 }else if(kind==='gerbe'){
  const al=n=>{const x=sin(n*127.1+311.7)*43758.5453;return x-floor(x)}
  const meche=(h,L,w,e,c,g)=>{const F=L.length-1,at=(u,j)=>{const x=clamp(u)*F,i=min(F-1,floor(x)),v=x-i,p=q=>L[clamp(q,0,F)][j],p0=p(i-1),p1=p(i),p2=p(i+1),p3=p(i+2);return .5*(2*p1+(p2-p0)*v+(2*p0-5*p1+4*p2-p3)*v*v+(3*p1-p0-3*p2+p3)*v*v*v)},R9=al(g)*2-1
   M.patch((u,v)=>{const a=tau*v,ca=cos(a),sa=sin(a),q0=max(0,u-.02),q1=min(1,u+.02),dr=at(q1,0)-at(q0,0),dy=at(q1,1)-at(q0,1),l=hypot(dr,dy)||1,H=h+.16*R9*u*u+.035*sin(u*5.5+g)*u,W=w*min(1,.36+1.5*u)*(1-u**3)**.85,E=e*min(1,.55+u)*(1-u**2.4)**.8*sa*(sa>0?1+.22*cos(3*a+PI/2):.62),s9=W*ca,r9=at(u,0)-dy/l*E,sH=sin(H),cH=cos(H)
    return [r9*sH+s9*cH,at(u,1)+dr/l*E,r9*cH-s9*sH,mix(.58,1.10,ease(u*1.7))*(1-.26*abs(ca)**5)*(sa<-.2?.72:1)*(1+.11*R9)]},seg(13),seg(8),c,{out:[at(.6,0)*sin(h)*.8,at(.6,1)-.03,at(.6,0)*cos(h)*.8]})}
  const melange=(P,Q,k)=>P.map((p,i)=>p.map((x,j)=>mix(x,Q[i][j],k)))
  const long=[[.030,.215],[.062,.287],[.140,.300],[.238,.205],[.318,.060],[.380,-.080],[.436,-.196]],front=[[.030,.215],[.058,.285],[.122,.296],[.196,.226],[.250,.128],[.288,.040],[.318,-.030]],haut=[[.022,.225],[.046,.312],[.112,.348],[.196,.292],[.262,.184],[.308,.062],[.340,-.040]]
  const N9=fineness>.4?14:9;for(let j=0;j<N9;j++){const h=(j+.5)*tau/N9+.10*(al(j+3)-.5),k=ease((-cos(h)-.35)/.45);meche(h,melange(long,front,k).map(([x,y],i)=>[x*(1+.05*(al(j+7)-.5)*i/6),y+.05*(al(j+19)-.5)*i/6]),.062-.008*k,.030,j%4===2?B:A,j*1.7+2)}
  if(fineness>.4)for(let j=0;j<9;j++){const h=j*tau/9+.2;meche(h,haut.map(([x,y],i)=>[x*(1+.08*(al(j+31)-.5)*i/6),y+.06*(al(j+41)-.5)*i/6]),.050,.027,j%4===3?B:A,j*2.3+40)}
  M.lathe(0,0,0,[[.070,.020],[.094,.030],[.099,.044],[.088,.056],[.060,.070],[.040,.094],[.033,.130],[.036,.166],[.050,.190],[.064,.214],[.066,.232],[.054,.244],[.030,.246]],G,0,seg(22))
  M.lathe(0,0,0,[[.022,.236],[.030,.290],[.040,.312],[.044,.332],[.036,.352],[.020,.366],[.016,.374],[.026,.388],[.027,.402],[.017,.424],[.007,.446],[0,.456]],O,0,seg(16));if(fineness>.6)for(let i=0;i<8;i++){const h=i*tau/8;M.ball(.0655*sin(h),.223,.0655*cos(h),.0085,.0085,.0085,O,0,seg(7))}
 }else if(kind.startsWith('eventail')){
  const j0=kind==='eventail'?-9:-3,h0=j0*.143-.075,h1=9*.143+.075,rail=(x,r,h)=>[x,-.433+r*cos(h),r*sin(h)],bout=u=>sqrt(1-(2*u-1)**14)
  for(let j=j0;j<=9;j++){const h=j*.143,s=sin(h),c=cos(h),l=.315+.032*cos(j*1.3);M.at(0,-.433+.535*c,.535*s,0,()=>{penne(M,l,.102,A,j%3?B:O,{couche:.065,graine:j+11});if(fineness>.6)M.lathe(0,0,0,[[.036,-.012],[.050,.010],[.043,.026],[.047,.042],[.036,.050]],G,0,seg(11))},{rx:h})}
  M.patch((u,v)=>{const h=mix(h0,h1,u),q=bout(u),a=PI*v;return [...rail(.060*cos(a)*q,.522+.040*sin(a)**.7*q,h),mix(.86,1.06,sin(a))]},seg(46),seg(9),G,{out:[0,-.433,0]})
  for(const f of [-1,1])M.patch((u,v)=>{const h=mix(h0,h1,u),q=bout(u),a=tau*v;return [...rail(f*.060*q+.0125*cos(a),.527+.0125*sin(a),h),1]},seg(46),seg(6),O,{out:rail(f*.060,.40,(h0+h1)/2)})
 }else if(kind==='cornes'){
  for(const f of [-1,1]){const path=[[.33,-.135,0],[.52,-.085,.0],[.675,.065,0],[.735,.29,-.03],[.665,.52,-.10]],at=u=>{const k=clamp(u)*4,i=min(3,floor(k)),v=k-i,p=q=>path[clamp(q,0,4)];return [0,1,2].map(c=>{const [p0,p1,p2,p3]=[p(i-1),p(i),p(i+1),p(i+2)].map(x=>x[c]);return .5*(2*p1+(p2-p0)*v+(2*p0-5*p1+4*p2-p3)*v*v+(3*p1-p0-3*p2+p3)*v*v*v)})},n=seg(56)
   M.patch((u,v)=>{const p=at(u),q=at(min(1,u+.02)),o=at(max(0,u-.02)),dx=q[0]-o[0],dy=q[1]-o[1],L=hypot(dx,dy)||1,an=(u*17)%1,force=ease((.72-u)/.45),r=.118*(1-u)**.62*(1+force*.075*(1-an)**1.6)+.0035,a=tau*v+u*.6;return [f*(p[0]-dy/L*r*cos(a)),p[1]+dx/L*r*cos(a),p[2]+r*sin(a),mix(.74,1.10,u**.8)*(1-.26*force*an**4)]},n,seg(16),A,{out:[f*.5,.05,.0]})
   M.at(f*.345,-.13,0,0,()=>{M.lathe(0,0,0,[[0,-.056],[.128,-.056],[.143,-.040],[.147,-.026],[.137,-.014],[.137,.018],[.147,.030],[.143,.044],[.126,.052],[.108,.046]],G,0,seg(26));for(let i=0;i<8;i++){const h=i*tau/8;M.ball(.139*sin(h),.002,.139*cos(h),.0135,.0135,.0135,O,0,seg(8))}},{rz:-f*(PI/2-.32)})}
  M.lathe(0,-.03,0,[[.1,0],[.12,.04],[.07,.09],[0,.12]],G,0,seg(14))
 }else if(kind==='ailes'){
  for(const f of [-1,1]){
   for(let j=0;j<8;j++){const u=j/7;M.at(f*(.468+.006*j),-.125+.012*j,.030+.012*j,0,()=>penne(M,mix(.68,.30,u**.9),.088-.016*u,j%3===2?B:A,j%3===2?A:B,{couche:.11-.05*u,graine:j+3,barbes:11-j*.5,plat:.24,pans:10}),{rx:mix(.05,1.36,u),rz:-f*(.10+.05*u)})}
   for(let j=0;j<6;j++){const u=j/5;M.at(f*(.492+.004*j),-.13+.006*j,.028+.010*j,0,()=>penne(M,mix(.36,.19,u),.066,j%2?A:B,j%2?B:A,{couche:.05,graine:j+23,barbes:7,plat:.30,pans:10}),{rx:mix(.02,1.30,u),rz:-f*(.07+.04*u)})}
   for(let j=0;j<5;j++){const u=j/4;M.at(f*.512,-.13,.03,0,()=>penne(M,mix(.20,.135,u),.050,A,B,{couche:.03,graine:j+43,barbes:5,plat:.36,pans:10}),{rx:mix(.10,1.20,u),rz:-f*.05})}
   M.at(f*.478,-.135,.035,0,()=>{M.lathe(0,0,0,[[0,-.062],[.098,-.062],[.110,-.012],[.112,.008],[.103,.022],[.088,.026],[.080,.020],[.066,.030],[.040,.052],[0,.060]],G,0,seg(28));for(let i=0;i<10;i++){const h=i*tau/10;M.ball(.099*sin(h),.022,.099*cos(h),.011,.011,.011,O,0,seg(8))}M.ball(0,.054,0,.030,.020,.030,B,0,seg(14))},{rz:-f*PI/2})}
  M.lathe(0,-.03,0,[[.1,0],[.12,.04],[.07,.09],[0,.14]],G,0,seg(14))
 }else if(kind==='flamme'){
  for(let j=0;j<11;j++){const u=j/10,z=mix(-.3,.44,u),hgt=.2+.36*sin(PI*(.12+u*.72))+.05*sin(j*2.4),x=.045*(j%2?1:-1)*(1-u*.4)
   M.patch((q,v)=>{const a=tau*v,r=.082*(1-q)**.72*(1+.55*sin(PI*q)),y=-.05-.2*(u-.42)**2*2+hgt*q;return [x+r*.72*cos(a)+.035*sin(q*5+j)*q,y,z+r*sin(a)+.2*q*q+.02*sin(q*7+j*2),1]},seg(9),seg(8),j%2?B:A,{out:[x,0,z]})}
  M.lathe(0,-.03,0,[[.11,0],[.12,.04],[.09,.07]],G,0,seg(14))
 }else if(kind==='couronne')M.at(0,.05,0,0,()=>{
  M.tube([[.336,-.078,.6],[.360,-.078],[.371,-.066],[.371,-.052],[.362,-.044],[.361,.030],[.369,.038],[.369,.052],[.358,.064],[.336,.066,.6]],O,{n:52});M.patch((u,v)=>[.337*sin(tau*u),mix(-.07,.066,v),-.337*cos(tau*u),.45+.4*v],seg(40),1,O,{both:true})
  if(fineness>.6)for(let i=0;i<40;i++){const h=(i+.5)*tau/40;for(const y of [-.034,.021])M.ball(.3655*sin(h),y,-.3655*cos(h),.0078,.0078,.0078,G,0,seg(6))}
  const petale=(x,y,l,r,rz,courbe=0)=>M.at(x,y,0,0,()=>M.patch((u,v)=>{const a=tau*v,q=r*(u<.42?mix(.34,1,sin(u/.42*PI/2)):max(0,cos((u-.42)/.58*PI/2))**.85);return [q*cos(a)+courbe*u*u,l*u,q*.46*sin(a)*(1-.45*abs(cos(a))**6)*(1+.35*(abs(cos(a))<.3)*sin(PI*u)),mix(.80,1.10,u)]},seg(14),seg(16),O,{out:[courbe*.3,l/2,0]}),{rz})
  for(let j=0;j<8;j++){const h=j*PI/4,s=sin(h),c=-cos(h);M.at(.350*s,.056,.350*c,-h,()=>{
    if(j%2){petale(0,0,.150,.031,0);M.ball(0,.150,0,.0125,.0125,.0125,G,0,seg(12))}
    else{petale(0,.0,.225,.045,0);for(const f of [-1,1])petale(f*.010,.022,.135,.027,-f*.42,f*.060);M.lathe(0,.046,0,[[.020,-.010],[.026,0],[.020,.010]],G,0,seg(14),{sz:.8});M.ball(0,.222,0,.0145,.0145,.0145,G,0,seg(12))}
    M.lathe(0,0,0,[[.034,0],[.040,.006],[.034,.014],[.020,.020]],G,0,seg(14),{sz:.62})})
   M.at(.3655*s,-.007,.3655*c,-h,()=>{M.lathe(0,0,0,[[.034,0],[.036,.008],[.031,.013],[.027,.012]],G,0,seg(18));M.patch((u,v)=>{const a=tau*v,q=u<.5?mix(.028,.021,u*2):mix(.021,0,(u-.5)*2);return [q*cos(a),.010+(u<.5?u*.030:.015+.003*(u-.5)),q*sin(a),mix(.86,1.18,u)]},4,seg(10),j%2?A:B,{out:[0,-.02,0]})},{rx:-PI/2})}
  M.patch((u,v)=>{const a=tau*u,b=v*PI/2,k=1+.045*(abs(cos(a*4))-.6)*sin(b)*cos(b)*2;return [.325*k*sin(b)*sin(a),-.01+.215*k*cos(b)**.9,-.325*k*sin(b)*cos(a),mix(1.06,.62,v)*(.80+.20*abs(cos(a*4))**.5)]},seg(64),seg(12),B,{out:[0,-.05,0]})
  M.lathe(0,.198,0,[[.040,0],[.046,.010],[.036,.020],[.018,.026]],O,0,seg(18));M.ball(0,.242,0,.026,.026,.026,O,0,seg(16))
 })
 else if(kind==='dragon')M.at(0,.08,0,0,()=>{
  const dos=[[0,-.01,.17],[0,.10,.155],[0,.22,.06],[0,.345,.005],[0,.455,-.055],[0,.485,-.150]],gros=u=>.094*(1-.46*u)*(1+.16*sin(PI*clamp(u*2.2)))
  tige30(M,dos,(u,a)=>{const k=u*17,b=floor(k),q=k-b,w=abs(sin(a*4+b*PI/2)),e=q*(.40+.60*w);return [gros(u)*(1+.10*e-.03),mix(.56,1.12,e)]},A,{n:50,k:30})
  tige30(M,dos,(u,a)=>{const k=u*15,q=k-floor(k);return [gros(u)*(1.055+.045*q),mix(.70,1.12,q)]},O,{n:42,k:7,a0:PI/2-.66,a1:PI/2+.66})
  M.at(0,.492,-.150,0,()=>{
   const tete=(u,a,bas)=>{const L=[[.052,.052],[.074,.064],[.080,.058],[.060,.040],[.050,.034],[.052,.036],[.034,.024],[0,0]],k=u*7,i=min(6,floor(k)),q=k-i,m=q*q*(3-2*q),x=mix(L[i][0],L[i+1][0],m),y=mix(L[i][1],L[i+1][1],m),h=sin(a);return bas?[x*.86*cos(a),(h<0?h*y*.62:h*.004),-.250*u*.90]:[x*cos(a),(h>0?h*y*(1+.22*Math.exp(-((u-.34)**2)/.008)*abs(cos(a))):h*y*.34),-.250*u]}
   M.patch((u,v)=>{const a=tau*v,p=tete(u,a,false);return [p[0],p[1]+.012,p[2],mix(.80,1.10,.5+.5*sin(a))*(1-.18*(sin(u*46)>.5))]},seg(28),seg(20),A,{out:[0,.01,-.10]})
   M.at(0,-.012,-.012,0,()=>{M.patch((u,v)=>{const a=tau*v,p=tete(u,a,true);return [p[0],p[1],p[2],mix(.74,1.04,.5+.5*sin(a))]},seg(24),seg(16),A,{out:[0,-.012,-.10]});for(const f of [-1,1])for(let i=0;i<6;i++){const u=.38+.10*i,p=tete(u,f>0?.05:PI-.05,true);M.cyl(p[0]*.90,.011,p[2],.0062,.0008,.022,I,0,seg(8))}},{rx:-.42})
   for(const f of [-1,1]){for(let i=0;i<7;i++){const u=.36+.078*i,p=tete(u,f>0?-.05:PI+.05,false),h=.021+(i===5?.013:0);M.cyl(p[0]*.90,.010-h/2,p[2],.0008,.0064,h,I,0,seg(8))}
    M.ball(f*.058,.046,-.082,.0165,.0175,.0190,O,0,seg(12));M.ball(f*.0705,.047,-.086,.0050,.0125,.0060,hue.ink??I,0,seg(8));M.patch((u,v)=>{const a=mix(-.4,PI+.2,u);return [f*(.050+.021*v),.050+.021*sin(a)*(1+.1*v),-.082-.026*cos(a),.9]},seg(12),2,A,{both:true,out:[0,.03,-.08]})
    M.ball(f*.020,.0405,-.203,.0080,.0052,.0100,hue.ink??B,0,seg(8))
    tige30(M,[[f*.036,.058,-.030],[f*.060,.110,.030],[f*.082,.140,.095],[f*.092,.190,.135]],(u,a)=>[.0165*(1-u)**.75*(1+.10*((u*9)%1<.4))+.001,mix(.70,1.10,u)],I,{n:22,k:10})
    for(let i=0;i<4;i++){const a=.15+.42*i;M.patch((u,v)=>{const w=(v-.5)*.036*(1-u)*(1+.4*sin(PI*u)),d=[f*(.30+.55*sin(a)),.62*cos(a)-.12,.70];return [f*.060+d[0]*.115*u,.012+d[1]*.115*u+w*sin(a)*f*0+w,-.018+d[2]*.115*u,mix(.72,1.12,u)]},seg(8),4,B,{both:true,out:[0,.0,-.05]})}}
  })
  for(let j=0;j<11;j++){const u=.05+.090*j,k=clamp(u)*5,i=min(4,floor(k)),q=k-i,p=dos[i].map((c,n)=>mix(c,dos[i+1][n],q)),d=dos[i+1].map((c,n)=>c-dos[i][n]),L=hypot(...d),ny=d[2]/L*-1,nz=d[1]/L,h=.052*(.55+.75*sin(PI*clamp(u*.9+.05)));M.patch((s9,v)=>{const w=.030*(1-s9)*(1+.35*sin(PI*s9)),t=v*2-1,R=gros(u)*.86+h*s9*1.35;return [.0085*(1-s9)*(1-abs(t))*(v<.5?1:1),p[1]+(ny*-1)*0+nz*0+d[1]/L*(w*t-.018*s9)+Math.abs(d[2]/L)*R,p[2]+d[2]/L*(w*t-.018*s9)+d[1]/L*R,mix(.74,1.14,s9)]},seg(7),4,B,{both:true,out:[-.2,p[1],p[2]]})}
  for(const f of [-1,1]){const e=[f*.070,.150,.105],c=[f*.200,.330,.150],D=[[f*.330,.520,.120],[f*.440,.400,.230],[f*.430,.230,.310],[f*.110,.080,.255]],bosse=(p,q,t)=>[0,1,2].map(n=>mix(p[n],q[n],t)+(n===1?.055*sin(PI*t):0))
   tige30(M,[e,[f*.150,.235,.150],c],(u,a)=>[.022*(1-.35*u),mix(.85,1.05,u)],A,{n:12,k:9});M.ball(...c,.020,.020,.020,A,0,seg(10));tige30(M,[c,[f*.205,.372,.128],[f*.200,.405,.112]],(u,a)=>[.011*(1-u)+.0008,1],I,{n:8,k:7})
   for(let i=0;i<3;i++)tige30(M,[c,bosse(c,D[i],.33),bosse(c,D[i],.66),D[i]],(u,a)=>[.0125*(1-.72*u),mix(.85,1.08,u)],A,{n:16,k:8})
   for(let i=0;i<3;i++)M.patch((u,v)=>{const p=bosse(c,D[i],u),q=i<2?bosse(c,D[i+1],u):[0,1,2].map(n=>mix(mix(c[n],e[n],min(1,u*1.0)),D[3][n],u*u)),r=[0,1,2].map(n=>mix(p[n],q[n],v)),k=1-.20*sin(PI*v)*u**2;return [c[0]+(r[0]-c[0])*k-f*.016*sin(PI*v)*sin(PI*u*.9),c[1]+(r[1]-c[1])*k,c[2]+(r[2]-c[2])*k,mix(.62,1.10,u)*(1-.14*sin(PI*v))]},seg(12),seg(10),B,{both:true,out:[f*.6,.30,.10]})}
  tige30(M,[[0,.012,.165],[.080,.004,.200],[.170,.006,.110],[.180,.010,-.020],[.095,.014,-.135],[-.030,.020,-.165],[-.105,.050,-.150]],(u,a)=>[.052*(1-u)**.8+.006,mix(.82,1.08,.5+.5*sin(a))*(1-.16*((u*26)%1<.3))],A,{n:46,k:11})
  M.at(-.112,.054,-.147,.15,()=>M.patch((u,v)=>{const a=tau*v,q=.010*(1-u)+.036*(u<.35?sin(u/.35*PI/2):(1-u)/.65);return [-.105*u,q*sin(a),q*.30*cos(a),mix(.8,1.15,u)]},seg(12),seg(10),B,{out:[-.05,0,0]}),{rz:-.35})
  M.lathe(0,-.03,0,[[.118,-.012],[.140,0],[.143,.014],[.130,.024],[.120,.034],[.126,.046],[.112,.056],[.060,.060]],G,0,seg(28));for(let i=0;i<12;i++){const h=i*tau/12;M.ball(.139*sin(h),-.020,.139*cos(h),.0105,.0105,.0105,O,0,seg(8))}
 })
 return M
}
const shields={
 rond:{name:'Rondache au soleil',price:0},
 ecu:{name:'Écu armorié',price:80},
 targe:{name:'Targe de joute',price:120},
 rayon:{name:'Bouclier rayonnant',price:170},
 rose:{name:'Rose de fer',price:210},
 gladiateur:{name:'Scutum aux foudres',price:170},
 viking:{name:'Rondache à planches',price:140},
 croise:{name:'Écu en amande',price:180},
 noir:{name:'Écu à encoche',price:230}}
function forgeShield(kind,art){
 kind=cousine.ecu[kind]||kind
 const M=new Smith().on('ecu'),h=hue,edge={
  rond:()=>.5,ecu:a=>{const x=sin(a),y=cos(a);if(y>.0)return min(.45/max(.001,abs(x)),.46/max(.001,y));return 1/hypot(x/.45,y/.66)},
  targe:a=>{const x=sin(a),y=cos(a),r=min(.42/max(.001,abs(x)),.52/max(.001,abs(y)));return min(r,.58)-.13*Math.exp(-(angleDiff(a,.62)**2)/.02)},
  rayon:a=>.44+.095*max(0,cos(a*12))**.6,rose:a=>.47+.05*abs(cos(a*3))}[kind]
 const dome=kind==='rond'?.05:.085,Z=t=>-.052-dome*(1-t*t),n=seg(kind==='rond'?40:64)
 const face=(t,a)=>{const r=edge(a)*t;return [r*sin(a),r*cos(a),Z(t)]}
 M.patch((u,v)=>face(v*.93,tau*u),n,seg(5),h.cloth,{out:[0,0,.6]})
 M.patch((u,v)=>{const p=face(v,tau*u);return [p[0],p[1],.02-.0*v,.55]},n,2,h.wood,{out:[0,0,-.8]})
 M.patch((u,v)=>{const a=tau*u,t=[.9,.915,.965,1.0,1.0,.97][Math.round(v*5)],z=[-.052,-.078,-.09,-.07,-.01,.03][Math.round(v*5)],p=face(t,a);return [p[0],p[1],z-(t<.95?dome*(1-t*t):0),v<.1?.6:1]},n,5,h.brass,{out:[0,0,.3]})
 const studs=kind==='rayon'?12:kind==='rose'?6:14;for(let i=0;i<studs;i++){const a=tau*(i+(kind==='rayon'?0:.5))/studs,p=face(.955,a);M.stud(p[0],p[1],-.092,.017,h.gold,1,6)}
 for(const y of [.1,-.1])M.box(0,y,.036,.3,.05,.018,h.leather);M.cyl(0,0,.09,.022,.022,.22,h.leather,0,8)
 if(kind==='rond'){
  M.patch((u,v)=>{const a=mix(-PI/2,PI/2,u),r=.165*v;return [r*sin(a),-.05+r*cos(a),-.112-.02*(1-v*v)]},seg(18),3,h.gold,{out:[0,0,.6]});M.box(0,-.056,-.108,.35,.02,.022,h.brass)
  for(let i=-2;i<=2;i++){const a=i*.56,w0=.034,w1=.062;M.patch((u,v)=>{const r=mix(.215,.35,v),x=(u-.5)*2*mix(w0,w1,v);return [r*sin(a)+x*cos(a),-.05+r*cos(a)-x*sin(a),-.1-.02*sin(PI*u)-.012*sin(PI*v)]},4,3,h.gold,{out:[0,0,.6]})}
 }else if(kind==='rayon'){M.patch((u,v)=>{const a=tau*u,r=.19*v;return [r*sin(a),r*cos(a),-.13-.07*(1-v*v)]},seg(26),4,h.metal,{out:[0,0,.6]});M.stud(0,0,-.2,.05,h.gold,1,10);for(let i=0;i<12;i++){const a=tau*i/12;M.patch((u,v)=>{const r=mix(.2,.42,v),x=(u-.5)*.075*(1-v*.86);return [r*sin(a)+x*cos(a),r*cos(a)-x*sin(a),Z(r/.47)-.016-.016*sin(PI*u)]},4,3,h.gold,{out:[0,0,.6]})}}
 else if(kind==='rose')for(let k=0;k<2;k++)for(let i=0;i<6;i++){const a=tau*(i+k*.5)/6,r=k?.13:.26,s=k?.09:.13;M.ball(r*sin(a),r*cos(a),-.12-k*.03,s,s,.035,k?h.metal:h.lining,0,seg(12))}
 if(kind==='rose')M.ball(0,0,-.185,.07,.07,.045,h.gold,0,seg(12))
 if(art&&(kind==='ecu'||kind==='targe')){const c=.062,y0=kind==='ecu'?.27:.29;art.forEach((row,y)=>[...row].forEach((q,x)=>{if(q==='#'){const X=(x-4.5)*c,Y=y0-y*c,t=hypot(X,Y)/edge(atan2(X,Y));M.box(X,Y,Z(min(1,t))-.012,c*1.01,c*1.01,.024,h.gold,0,{soft:0})}}))}
 return M
}
const forged=new Map(),crestSeat={rond:0,droit:-.05,barbute:0,bec:.03,loup:0,gladiateur:.078,viking:.078,croise:-.03,noir:.038,samourai:.004,oni:0,general:.078,dragon:.004,lion:.004,crane:.014,lune:.010,tonnelier:-.080}
const stock=(key,make,light)=>{const k=key+(light?'~'.repeat(+light):'');if(!forged.has(k)){const f=fineness;if(light)fineness*=light===2?.42:.62;forged.set(k,make().suitGeometry());fineness=f}return forged.get(k)}
function plate(p,parent,key,make){
 const m=new T.Mesh(stock(key,make,p.light),p.hard||p.cloak);m.castShadow=!R.software;m.userData.suit=true;parent.add(m)
 if(R.software){m.material=softMetal;bakeDye(m,p.cloak.userData.palette);p.plates.push(m)}
 return m
}
const softMetal=new T.MeshPhongMaterial({vertexColors:true});softMetal.userData.metal=true
let suitPieces=null
function donArmor(p,bones){
 bones=p.bones=[...bones,bones[0]]
 p.cloak=suitMaterial();p.hard=suitMaterial(p.cloak.userData);p.plates=[]
 for(const [k,v] of Object.entries(suitRoles))dyeSuit(p,{[k]:v})
 if(R.software){
  if(!suitPieces){const M=forgeSuit(),sets=bones.map(()=>new Smith());suitPieces=bones.map((_,b)=>{const pick=[];for(let i=0;i<M.idx.length;i+=3)if(M.J[M.idx[i]*4]===b)pick.push(M.idx[i],M.idx[i+1],M.idx[i+2]);const map=new Map(),S=sets[b];for(const i of pick){if(!map.has(i)){map.set(i,S.n);S.color(M.K[i*3]);S.vert(M.P[i*3],M.P[i*3+1],M.P[i*3+2],M.N[i*3],M.N[i*3+1],M.N[i*3+2],0,0,0,0,0,M.K[i*3+1])}S.idx.push(map.get(i))}return S.suitGeometry()})}
  p.suit=new T.Group();p.root.add(p.suit);p.suitParts=bones.map((_,b)=>{const m=new T.Mesh(suitPieces[b],softMetal);bones[b].add(m);p.plates.push(m);bakeDye(m,p.cloak.userData.palette);return m})
 }else{
  const m=new T.SkinnedMesh(stock('suit',forgeSuit,p.light),p.cloak);m.bind(new T.Skeleton(bones,bones.map(()=>new T.Matrix4())),new T.Matrix4())
  m.boundingSphere=new T.Sphere(V(0,.95,0),1.9);m.castShadow=true;p.root.add(m);p.suit=m
 }
 return p
}
function don(p,slot,parent,key,make){
 p.worn??={};const old=p.worn[slot];if(old?.key===key)return old.m
 if(old){parent.remove(old.m);const i=p.plates.indexOf(old.m);if(i>=0)p.plates.splice(i,1)}
 const m=plate(p,parent,key,make);if(slot==='heaume')assombrir9(m.geometry,key);p.worn[slot]={key,m};return m
}
const sombres9=new WeakSet()
function assombrir9(g,key=''){
 const P=g?.attributes.position,N=g?.attributes.normal,D=g?.attributes.dye;if(!D||sombres9.has(g)||/lion|crane/.test(key))return;sombres9.add(g);const n=24,bord=new Float32Array(n).fill(9),ou=(x,z)=>Math.floor((atan2(x,z)/tau+1)*n)%n
 for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i),r=hypot(x,z);if(r>.30&&r<.62){const k=ou(x,z);bord[k]=min(bord[k],P.getY(i))}}
 for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),r=hypot(x,z);if(r>.58||D.getX(i)>7.5||D.getY(i)<.2||(N.getX(i)*x+N.getZ(i)*z)>-.35*r)continue;D.setY(i,D.getY(i)*mix(1,.22,ease(clamp((y-bord[ou(x,z)]-.02)/.17))))}
 D.needsUpdate=true
}
const showSuit=(p,on)=>{p.suit.visible=on;if(p.suitParts)for(const m of p.suitParts)m.visible=on}
const lidGeometry=(()=>{const g=new T.BufferGeometry(),v=[],u=[],I=[],n=seg(20);for(let j=0;j<=1;j++)for(let i=0;i<=n;i++){const a=mix(-.62,.62,i/n);v.push(.519*sin(a),mix(-.075,.095,j),-.519*cos(a));u.push(a,mix(-.075,.095,j));if(j<1&&i<n){const k=i,b=i+n+1;I.push(k,b,k+1,k+1,b,b+1)}}
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(I);g.computeVertexNormals();return g})()
function openEyes(p){
 p.mood={anger:.25,joy:0,pain:0,dizzy:0,open:1,gx:0,gy:0,next:1+p.root.id%5*.7,shown:''}
 if(R.software){
  p.eyes=new T.Group();for(const f of [-1,1]){const g=new T.BufferGeometry(),vs=[],ids=[];for(let i=0;i<18;i++){const a=tau*i/18,h=f*(.286+.102*cos(a)),y=.024+.033*sin(a)+.012*cos(a);vs.push(.519*sin(h),y,-.519*cos(h));if(i>1)ids.push(...(f===1?[0,i,i-1]:[0,i-1,i]))}g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setIndex(ids);g.computeVertexNormals();p.eyes.add(new T.Mesh(g,new T.MeshBasicMaterial({color:0xffc048})))}
  p.head.add(p.eyes);p.gaze=c=>p.eyes.children.forEach(m=>m.material.color.setHex(c));return
 }
 const U={tone:{value:new T.Color(0xffc048)},mood:{value:new T.Vector4(.25,0,0,0)},lid:{value:new T.Vector3(1,0,0)},clock:{value:0}}
 const m=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
  vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 q;uniform vec3 tone;uniform vec4 mood;uniform vec3 lid;uniform float clock;
  float seg2(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));}
  void main(){
   float f=q.x<0.?-1.:1.;vec2 p=vec2(q.x*f-.286,q.y-.014)-vec2(lid.y*f,lid.z);
   // Œil au repos : amande large. La colère coupe le haut en biais, la joie creuse le bas.
   vec2 r=vec2(.112,.047*max(.06,lid.x)*(1.+.3*mood.y-.12*mood.x));
   float e=(length(p/r)-1.)*min(r.x,r.y);
   float brow=p.y-(.05-.049*mood.x+p.x*.42*mood.x);e=max(e,brow);
   if(mood.y>.02){float smile=.075-length(vec2(p.x*.62,p.y+.062));e=max(e,mix(-1.,smile,step(.02,mood.y))*mood.y);}
   if(mood.z>.5){float k=min(seg2(p,vec2(-.07,.0),vec2(.06,.04)),seg2(p,vec2(-.07,.0),vec2(.06,-.04)));e=k-.013;}
   if(mood.w>.5){float a=atan(p.y,p.x)+clock*5.*f,l=length(p*vec2(.62,1.));e=abs(fract(a/6.2832-l*24.)-.5)*.05-.011;e=max(e,l-.05);}
   // Sa lueur garde sa taille quand l'œil se ferme, et s'éteint avant le bord de la fente : jamais un carré de lumière.
   float ry=max(.030,r.y),h=mood.z>.5||mood.w>.5?e:max((length(p/vec2(r.x,ry))-1.)*min(r.x,ry),brow),bord=smoothstep(.62,.47,abs(q.x))*smoothstep(.095,.070,q.y)*smoothstep(-.075,-.050,q.y);
   float w=fwidth(e)*.9+.0006,a=1.-smoothstep(-w,w,e),halo=.42*exp(-max(h,0.)*46.)*bord*mix(.55,1.,min(1.,lid.x*1.6));
   vec3 c=mix(tone,vec3(1.,.96,.78),smoothstep(0.,.03,-e)*.75);
   float k=max(a,halo*(.35+.65*step(.0,1.)));if(k<.012)discard;gl_FragColor=vec4(mix(tone*1.05,c,a),k);
   #include <colorspace_fragment>
  }`})
 p.eyes=new T.Mesh(lidGeometry,m);p.eyes.renderOrder=3;p.eyes.userData.bare=true;p.head.add(p.eyes);p.gaze=c=>U.tone.value.setHex(c);p.lids=U
}
function lookAlive(p,d){
 const m=p.mood;if(!m)return
 const k=p.k,win=p.cheerful>0,to={anger:k==='hit'||k==='rush'||k==='kick'||k==='shove'||k==='slam'?1:p.calm>.5?-.15:.3,joy:p.salute>0||win?1:0,pain:k==='hurt'||k==='held'?1:0,dizzy:k==='fall'&&p.u>.2?1:0}
 const s=1-Math.exp(-d*14);m.anger=mix(m.anger,to.anger,s);m.joy=mix(m.joy,to.joy,s);m.pain=to.pain;m.dizzy=to.dizzy;if(win)p.cheerful-=d
 m.next-=d;if(m.next<0){m.next=1.6+((p.root.id*7+t*13)%30)/9;m.lid=.17}
 m.lid=max(0,(m.lid||0)-d);const shut=m.lid>0?abs(m.lid-.085)/.085:1;m.open=min(shut,p.block>.6?.7:1)
 m.gx=mix(m.gx,clamp(p.glance||0,-.09,.09),s*.6)
 if(p.lids){p.lids.mood.value.set(m.anger,m.joy,m.pain,m.dizzy);p.lids.lid.value.set(m.open,m.gx,m.gy);p.lids.clock.value=t}
 else p.eyes.visible=m.open>.4
}
//@@ armes.js
'use strict'
const allonge9={hands:.16,sword:1.38,sun:1.46,spear:2.35,axe:1.26,hammer:1.12}
const orne9={plat:1,fil:2,gorge:3,tresse:4,veines:5,email:6,cuir:7,frene:8,laiton:9,toile:10,noir:11,runes:12,argent:13,noyer:14,braise:15,croix:16,etendard:17}
class Enclume extends Smith{
 constructor(){super();this.on('arme');this.orne=0}
 sets(){return [...super.sets(),['O',3]]}
 vert(x,y,z,nx,ny,nz,u=0,v=0,l=0,s=0,g=0,k=1){const n=super.vert(x,y,z,nx,ny,nz,0,0,0,0,0,k),i=n*3;this.O[i]=u||0;this.O[i+1]=v||0;this.O[i+2]=this.orne;return n}
 pan(n){return max(3,Math.round(n*min(1,fineness/.8)))}
 sens(t0){const {P,N,idx:I}=this;for(let k=t0;k<I.length;k+=3){const a=I[k]*3,b=I[k+1]*3,c=I[k+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2];let d=0;for(const i of [a,b,c])d+=(uy*vz-uz*vy)*N[i]+(uz*vx-ux*vz)*N[i+1]+(ux*vy-uy*vx)*N[i+2];if(d<0){const q=I[k+1];I[k+1]=I[k+2];I[k+2]=q}}return this}
 nappe(fn,nu,nv,c,{dehors=[0,0,0],orne=0,deux=false}={}){
  const a=this.n,S=[];this.orne=orne;this.patch((u,v,i,j)=>{const p=fn(u,v,i,j);S.push(p[5],p[6]);return p},nu,nv,c,{out:dehors,both:deux});this.orne=0
  const {P,O}=this,n=(nu+1)*(nv+1),pas=(i,j)=>hypot(P[i*3]-P[j*3],P[i*3+1]-P[j*3+1],P[i*3+2]-P[j*3+2]),jm=nv>>1,im=nu>>1,L=[0],W=[0]
  for(let i=1;i<=nu;i++)L.push(L[i-1]+pas(a+jm*(nu+1)+i,a+jm*(nu+1)+i-1));for(let j=1;j<=nv;j++)W.push(W[j-1]+pas(a+j*(nu+1)+im,a+(j-1)*(nu+1)+im))
  for(let k=a;k<this.n;k++){const q=(k-a)%n,i=q%(nu+1),j=floor9(q/(nu+1));O[k*3]=S[q*2]??L[i];O[k*3+1]=S[q*2+1]??W[j]-W[nv]/2}return this
 }
 fut(R0,n,c,{x=0,y=0,sx=1,sy=1,vif=false,pans=false,orne=0,tour=0,autour=0}={}){
  n=this.pan(n);this.color(c);this.orne=orne;const t0=this.idx.length,S=Math.sign(R0.at(-1)[0]-R0[0][0])||1,m=R0.length-1,dir=j=>{const [z0,r0]=R0[j],[z1,r1]=R0[j+1],L=hypot(z1-z0,r1-r0)||1;return [-(r1-r0)/L*S,(z1-z0)/L*S]};let run=0
  for(let j=0;j<m;j++){
   const A=R0[j],B=R0[j+1],run0=run,d=dir(j),p=j&&!vif?dir(j-1):d,q=j<m-1&&!vif?dir(j+1):d,dl=hypot(B[0]-A[0],B[1]-A[1]),first=this.n,rang=(Q,k,l)=>{for(let i=0;i<=n;i++)for(const s of pans?[-1,1]:[0]){if(pans&&(i===0&&s<0||i===n&&s>0))continue;const a=tau*i/n+tour,b=a+s*PI/n;this.vert(x+Q[1]*cos(a)*sx,y+Q[1]*sin(a)*sy,Q[0],k[1]*cos(b)/sx,k[1]*sin(b)/sy,k[0],autour?i/n*autour:l,autour?l-hypot(B[0]-A[0],B[1]-A[1])/2-run0:i/n,0,0,0,Q[2]??1)}}
   rang(A,[d[0]+p[0],d[1]+p[1]],run);rang(B,[d[0]+q[0],d[1]+q[1]],run+=dl);const w=(this.n-first)/2
   for(let i=0;i<n;i++){const a=first+(pans?2*i:i),b=a+1;if(A[1]>1e-4)this.tri(a,b,a+w);if(B[1]>1e-4)this.tri(b,b+w,a+w)}
  }
  this.orne=0;return this.sens(t0)
 }
 bras(fn,nu,n,c,{pans=false,orne=0,tour=0,bouts=true,e=1}={}){
  nu=this.pan(nu);n=pans?n:this.pan(n);this.color(c);this.orne=orne;const t0=this.idx.length,first=this.n,K=[];for(let i=0;i<=nu;i++)K.push(fn(i/nu))
  const bombe=q=>Math.sign(q)*abs(q)**e,T9=i=>{const a=K[max(0,i-1)],b=K[min(nu,i+1)],L=hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[0]-a[0])/L,(b[1]-a[1])/L]};let run=0
  K.forEach((k,i)=>{if(i)run+=hypot(k[0]-K[i-1][0],k[1]-K[i-1][1]);const [tx,tz]=T9(i),nx=-tz,nz=tx,r=max(k[2],.0005),y=max(k[3],.0005),q=K[min(nu,i+1)],o=K[max(0,i-1)],pente=(q[2]-o[2])/(hypot(q[0]-o[0],q[1]-o[1])||1)
   for(let j=0;j<=n;j++)for(const s of pans?[-1,1]:[0]){if(pans&&(j===0&&s<0||j===n&&s>0))continue;const a=tau*j/n+tour,b=a+s*PI/n,C=cos(b)*y,D=sin(b)*r,l=hypot(C,D)||1;this.vert(k[0]+nx*bombe(cos(a))*r,bombe(sin(a))*y,k[1]+nz*bombe(cos(a))*r,nx*C/l-tx*pente,D/l,nz*C/l-tz*pente,run,j/n,0,0,0,k[4]??1)}})
  const w=(this.n-first)/(nu+1);for(let i=0;i<nu;i++)for(let j=0;j<n;j++){const a=first+i*w+(pans?2*j:j),b=a+w;this.tri(a,b,a+1);this.tri(a+1,b,b+1)}
  if(bouts)for(const [i,s] of [[0,-1],[nu,1]]){const k=K[i];if(k[2]<.006)continue;const [tx,tz]=T9(i),m=this.vert(k[0],0,k[1],tx*s,0,tz*s,0,0,0,0,0,k[4]??1);for(let j=0;j<=n;j++){const a=tau*j/n+tour;this.vert(k[0]-tz*bombe(cos(a))*k[2],bombe(sin(a))*k[3],k[1]+tx*bombe(cos(a))*k[2],tx*s,0,tz*s,0,0,0,0,0,k[4]??1)}for(let j=1;j<=n;j++)this.tri(m,m+j,m+j+1)}
  this.orne=0;return this.sens(t0)
 }
 pave(x,y,z,w,h,d,e,c,{ton=1,orne=0}={}){
  this.color(c);this.orne=orne;const t0=this.idx.length,f=this.n,D=[w/2,h/2,d/2],s=k=>k?1:-1,id=(a,b,g,k)=>f+(a*4+b*2+g)*3+k
  for(let i=0;i<8;i++){const S=[s(i>>2&1),s(i>>1&1),s(i&1)];for(let k=0;k<3;k++){const p=S.map((q,a)=>q*(D[a]-(a===k?0:min(e,D[a]*.9)))),n=S.map((q,a)=>q*(a===k?1:.12));this.vert(x+p[0],y+p[1],z+p[2],...n,-(z+p[2]),p[0],0,0,0,ton)}}
  const Q=(a,b,g,j)=>{this.tri(a,b,g);this.tri(a,g,j)},at=(k,v)=>{const o=[0,0,0];[k,(k+1)%3,(k+2)%3].forEach((a,i)=>o[a]=v[i]);return o}
  for(let k=0;k<3;k++)for(const q of [0,1]){Q(...[[0,0],[1,0],[1,1],[0,1]].map(([a,b])=>id(...at(k,[q,a,b]),k)));for(const r of [0,1]){const l=(k+1)%3,A=v=>at(k,[q,r,v]);Q(id(...A(0),k),id(...A(1),k),id(...A(1),l),id(...A(0),l))}}
  for(let i=0;i<8;i++){const a=f+i*3;this.tri(a,a+1,a+2)}this.orne=0;return this.sens(t0)
 }
 plaque(pts,y1,e,c,{y0=0,orne=0,centre=null,ton=1,bombe=0,cotes=[-1,1],large=1}={}){
  this.color(c);const t0=this.idx.length,n=pts.length;let air=0;pts.forEach((p,i)=>{const q=pts[(i+1)%n];air+=p[0]*q[1]-q[0]*p[1]});const S=Math.sign(air)
  const bord=pts.map((p,i)=>{const q=pts[(i+1)%n],L=hypot(q[0]-p[0],q[1]-p[1])||1;return [(q[1]-p[1])/L*S,-(q[0]-p[0])/L*S]})
  const rentre=pts.map((p,i)=>{const a=bord[(i+n-1)%n],b=bord[i],x=a[0]+b[0],z=a[1]+b[1],k=e/max(.35,(x*x+z*z)/2);return [p[0]-x*k,p[1]-z*k]}),doux=(i,j)=>bord[i][0]*bord[j][0]+bord[i][1]*bord[j][1]>.72,nb=(i,b)=>{const j=b?(i+1)%n:(i+n-1)%n;return doux(i,j)?[(bord[i][0]+bord[j][0])/2,(bord[i][1]+bord[j][1])/2]:bord[i]}
  const g=centre||rentre.reduce((o,p)=>[o[0]+p[0]/n,o[1]+p[1]/n],[0,0])
  for(const s of cotes){
   this.orne=orne;const m=this.vert(g[0],s*(y1+bombe),g[1],0,s,0,-g[1],g[0]/large,0,0,0,ton);for(let i=0;i<=n;i++){const p=rentre[i%n];this.vert(p[0],s*y1,p[1],bombe*3*(p[0]-g[0]),s,bombe*3*(p[1]-g[1]),-p[1],p[0]/large,0,0,0,ton)}for(let i=1;i<=n;i++)this.tri(m,m+i,m+i+1)
   this.orne=c===hue.brass||c===hue.gold?orne9.laiton:orne9.plat;for(let i=0;i<n;i++){const j=(i+1)%n,a=nb(i,0),b=nb(i,1),v=this.n;for(const [p,k,u,q] of [[pts[i],a,.55,y1-e],[pts[j],b,.55,y1-e],[rentre[j],b,1.6,y1],[rentre[i],a,1.6,y1]])this.vert(p[0],s*q,p[1],k[0],s*u,k[1],-p[1],p[0],0,0,0,ton);this.quad(v,v+1,v+2,v+3)
    if(y1-e>y0+1e-4){const w=this.n;for(const [p,k,q] of [[pts[i],a,y0],[pts[j],b,y0],[pts[j],b,y1-e],[pts[i],a,y1-e]])this.vert(p[0],s*q,p[1],k[0],0,k[1],-p[1],p[0],0,0,0,ton*(q===y0&&y0?.7:1));this.quad(w,w+1,w+2,w+3)}}
  }
  return this.sens(t0)
 }
 clou(x,y,z,r,c,s=1,h=.6,n=6){
  this.color(c);this.orne=orne9.laiton;const t0=this.idx.length,f=this.n;for(const [q,k,l] of [[1,0,.5],[.74,.62,1.1]])for(let i=0;i<=n;i++){const a=tau*i/n;this.vert(x+r*q*sin(a),y+s*r*h*k,z-r*q*cos(a),sin(a),s*l,-cos(a),0,0,0,0,0,k?1:.8)}const m=this.vert(x,y+s*r*h,z,0,s,0)
  for(let i=0;i<n;i++){const a=f+i,b=a+n+1;this.tri(a,b,a+1);this.tri(a+1,b,b+1);this.tri(b,m,b+1)}this.orne=0;return this.sens(t0)
 }
 medaillon(x,y,z,r,{cotes=[-1,1],n=16,fond=hue.cloth,cercle=hue.gold,h=.012,orne=orne9.email}={}){
  n=this.pan(n);for(const s of cotes)this.at(x,s*y,z,0,()=>{
   this.orne=orne9.laiton;this.lathe(0,0,0,[[r*1.24,-h*.6],[r*1.2,h*.75],[r*1.04,h],[r*.97,h*.2]],cercle,0,n);this.color(fond);this.orne=orne;const m=this.vert(0,h*.75,0,0,1,0,0,0,0,0,0,1.06);for(let i=0;i<=n;i++){const a=tau*i/n;this.vert(r*sin(a),h*.25,-r*cos(a),.32*sin(a),1,-.32*cos(a),s*sin(a),s*cos(a),0,0,0,.9)}for(let i=1;i<=n;i++)this.tri(m,m+i+1,m+i);this.orne=0
  },{rx:s<0?PI:0});return this
 }
 spire(z0,z1,rayon,t,tours,c,{sy=1,pas=10}={}){
  this.color(c);this.orne=orne9.laiton;const N=this.pan(tours*pas),t0=this.idx.length,f=this.n
  for(let i=0;i<=N;i++){const u=i/N,a=tours*tau*u,z=mix(z0,z1,u),r=rayon(z),C=cos(a),S=sin(a)*sy;for(const [q,k,l,b] of [[-.1,-1,.35,.6],[1,0,1,1.05],[-.1,1,.35,.6]])this.vert((r+t*q)*C,(r+t*q)*S,z+t*k,C*l,S*l,k,0,0,0,0,0,b)}
  for(let i=0;i<N;i++)for(let j=0;j<2;j++){const a=f+i*3+j,b=a+3;this.tri(a,b,a+1);this.tri(a+1,b,b+1)}this.orne=0;return this.sens(t0)
 }
 virole(z,r,l,c=hue.brass,{x=0,sy=1,n=12,h=.009}={}){return this.fut([[z-l/2,r-.002,.7],[z-l/2+h*.4,r+h],[z+l/2-h*.4,r+h],[z+l/2,r-.002,.7]],n,c,{x,sy,vif:true,orne:orne9.laiton})}
 lame(z0,z1,large,mince,{gorge=[0,.66,.3,.5],arete=.62,crans=lameCrans,ame=hue.core,plat=hue.core,fil=hue.edge,onde=()=>0,creux=orne9.gorge,fin=null,denture=null}={}){
  const [g0,g1,gl,gp]=gorge,z=u=>mix(z0,z1,u),fond=u=>ease((u-g0)/.05+1)*(1-ease((u-g1)/.09)),toit=k=>1-.2*k,mi=[0,0,(z0+z1)/2],L=abs(z1-z0),nu=crans.length-1,F=fin||crans,nf=F.length-1
  for(const s of [-1,1]){
   const cote={dehors:mi};if(gl)this.nappe((_,v,i)=>{const u=crans[i],w=large(u),q=v*2-1,k=fond(u);return [onde(u)+q*gl*w,s*mince(u)*(toit(abs(q)*gl/arete*.6)-k*gp*(1-q*q)**.8),z(u),1-.3*k*(1-q*q),0,u*L,creux>=orne9.runes&&creux<orne9.argent?q*gl*w:q]},nu,4,ame,{...cote,orne:creux+min(.2,gl*large(.2))})
   for(const f of [-1,1]){
    this.nappe((_,v,i)=>{const u=crans[i],w=large(u),k=mix(gl,arete,v);return [onde(u)+f*k*w,s*mince(u)*toit(k/arete*.6+(v?.4:0)),z(u),1,0,u*L,v]},nu,1,plat,{...cote,orne:orne9.plat})
    this.nappe((_,v,i)=>{const u=F[i],w=large(u);return [onde(u)+f*(v?denture?denture(u,w,f):w:arete*w),s*mince(u)*(v?0:.8),z(u),v?1.12:1,v,u*L,v]},nf,1,fil,{...cote,orne:orne9.fil})
   }
  }
  return this
 }
 ombrer(force=1.25,R0=.1){
  const {P,N,K,idx:I}=this,g=new Map(),cle=(x,y,z)=>x*73856093^y*19349663^z*83492791,q=v=>floor9(v/R0),T0=[]
  for(let k=0;k<I.length;k+=3){const a=I[k]*3,b=I[k+1]*3,c=I[k+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=hypot(nx,ny,nz);if(l<1e-9)continue;const o=[(P[a]+P[b]+P[c])/3,(P[a+1]+P[b+1]+P[c+1])/3,(P[a+2]+P[b+2]+P[c+2])/3,nx/l,ny/l,nz/l,l/2],h=cle(q(o[0]),q(o[1]),q(o[2]));g.has(h)?g.get(h).push(o):g.set(h,[o])}
  for(let i=0;i<this.n;i++){
   const j=i*3,x=P[j]+N[j]*.002,y=P[j+1]+N[j+1]*.002,z=P[j+2]+N[j+2]*.002;let s=0
   for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let c=-1;c<2;c++){const l=g.get(cle(q(x)+a,q(y)+b,q(z)+c));if(l)for(const o of l){const dx=o[0]-x,dy=o[1]-y,dz=o[2]-z,r=dx*dx+dy*dy+dz*dz;if(r>R0*R0||r<1e-8)continue;const w=sqrt(r),ci=(dx*N[j]+dy*N[j+1]+dz*N[j+2])/w;if(ci<.06)continue;s+=o[6]*ci*abs(dx*o[3]+dy*o[4]+dz*o[5])/w/(PI*r+o[6])*(1-r/(R0*R0))}}
   K[j+1]*=1-min(.72,s*force)
  }
  return this
 }
 suitGeometry(){this.ombrer();const g=super.suitGeometry();g.setAttribute('orne',new T.BufferAttribute(this.O.slice(0,this.n*3),3));return g}
}
const floor9=Math.floor,lameCrans=[0,.1,.22,.34,.46,.58,.66,.72,.78,.84,.885,.925,.96,.985,1]
const forges9={}
function fusee9(M,z0,z1,r,{sy=.9,cuir=hue.leather,fil=hue.gold,tours=5,viroles=hue.brass,ventre=.16,n=12}={}){
 const R0=z=>{const u=(z-z0)/(z1-z0);return r*(1+ventre*sin(PI*clamp(u))**.8-ventre*.5)},P=[];for(let i=0;i<=6;i++){const z=mix(z0,z1,i/6);P.push([z,R0(z)])}
 M.fut(P,n,cuir,{sy,orne:orne9.cuir});if(tours)M.spire(z0+.012,z1-.012,R0,.0068,tours,fil,{sy});if(viroles!==null)for(const [z,s] of [[z0,1],[z1,-1]])M.virole(z,R0(z),.026,viroles,{sy:mix(1,sy,.6)})
}
function roue9(M,z,r,e,{cercle=hue.brass,fond=hue.cloth,n=20,orne=orne9.email}={}){
 M.at(0,0,z,0,()=>M.fut([[e*.72,r*.6],[e,r*.7],[e*.92,r*.84],[e*.4,r],[-e*.4,r],[-e*.92,r*.84],[-e,r*.7],[-e*.72,r*.6]],n,cercle,{vif:true,orne:orne9.laiton}),{rx:PI/2})
 M.medaillon(0,e*.72,z,r*.56,{fond,n:n*.8,h:.006,orne})
}
forges9.sword=(M,h)=>{
 M.lame(-.19,-allonge9.sword,u=>u<.78?mix(.102,.08,u/.78):.08*sqrt(max(0,1-((u-.78)/.22)**1.75)),u=>.038*mix(1,.72,u)*(u>.8?mix(1,.35,(u-.8)/.2):1),{gorge:[.1,.64,.34,.62],arete:.64})
 const langue=(k,y0)=>[[-.062*k,-.18],[-.062*k,-.27-.03*k],[-.044*k,-.33-.02*k],[0,-.36-.06*k],[.044*k,-.33-.02*k],[.062*k,-.27-.03*k],[.062*k,-.18]]
 M.plaque(langue(1),.05,.01,h.brass,{orne:orne9.laiton,centre:[0,-.26]});M.plaque(langue(.7),.055,.004,h.trim,{y0:.045,orne:orne9.tresse+.03,centre:[0,-.26]})
 M.plaque([[-.088,-.155],[-.058,-.21],[.058,-.21],[.088,-.155],[.058,-.098],[-.058,-.098]],.07,.016,h.brass,{orne:orne9.laiton,bombe:.004})
 M.medaillon(0,.072,-.155,.03,{n:12,fond:h.plumeB,h:.01});for(const s of [-1,1])M.ball(0,s*.078,-.155,.027,.016,.027,h.plumeB,0,M.pan(9))
 for(const f of [-1,1]){
  M.bras(u=>[f*(.06+.208*u),-.155-.098*u**2,mix(.036,.02,ease(u*1.2)),mix(.047,.022,ease(u*1.1)),1],8,6,h.brass,{pans:true,orne:orne9.laiton})
  M.bras(u=>[f*(.112+.02*u),-.158-.008*u,.041-.012*abs(u-.5),.048-.012*abs(u-.5)],2,8,h.gold,{orne:orne9.laiton})
  const X=f*.285,Z=-.265,a0=atan2(-.196,.208),pts=[];for(const k of [-1,0,1])for(let i=0;i<6;i++){const a=k*PI/2,b=a+(i/5-.5)*3.7,x=.036*cos(a)+.0245*cos(b),z=.036*sin(a)+.0245*sin(b);pts.push([X+f*(x*cos(a0)-z*sin(a0)),Z+x*sin(a0)+z*cos(a0)])}for(const q of [.014,-.014])pts.push([X+f*(-.034*cos(a0)-q*sin(a0)),Z-.034*sin(a0)+q*cos(a0)])
  M.plaque(pts,.027,.008,h.brass,{orne:orne9.laiton,centre:[X,Z]});for(const s of [-1,1])M.clou(X,s*.025,Z,.018,h.gold,s,.7,7)
 }
 fusee9(M,-.1,.146,.043,{tours:4.5});roue9(M,.223,.088,.046);M.fut([[.3,.026],[.312,.024],[.32,.012],[.323,0]],8,h.gold,{orne:orne9.laiton})
}
const manche9=(z,f=1)=>f*.034*sin(z*3.1)*(z<-.8?1-ease((-.8-z)/.25):1)
function taillant9(M,F,haut,bas,ventre,{joue=hue.metal,bande=orne9.tresse+.05,ton=1,epais=.05,v0=.3,v1=.7,nu=20,fil=hue.edge,rive=hue.trim,denture=null,ame=hue.metal,pas=null,mince=1}={}){
 const bez=(q,v)=>[0,1].map(k=>(1-v)**2*q[0][k]+2*v*(1-v)*q[1][k]+v*v*q[2][k]),at=(u,v)=>{const a=bez(haut,v),b=bez(bas,v),k=1-(2*u-1)**2,d=denture&&v>.99?denture(u):0;return [F*(mix(a[0],b[0],u)+ventre*v*v*k-d),mix(a[1],b[1],u)]}
 const y=v=>mince*(v<.24?mix(epais,.031,ease(v/.24)):v<v1?mix(.031,.024,(v-.24)/(v1-.24)):v<(1+v1)/2?mix(.024,.0085,(v-v1)/(1-v1)*2):.0085*(2-(v-v1)/(1-v1)*2)),mi=[...at(.5,.45)],dehors=[mi[0],0,mi[1]];nu=pas?pas.length-1:M.pan(nu)
 for(const s of [-1,1]){const pan=(a,b,n,c,orne,fil,t0=1,t1=1,k=1)=>M.nappe((U,v,i)=>{const u=pas?pas[i]:U,w=mix(a,b,v),[x,z]=at(u,w);return [x,s*y(w),z,mix(t0,t1,v)*ton,fil?v:0,undefined,orne===orne9.fil||orne===orne9.plat?v:undefined]},nu,n,c,{dehors,orne})
  pan(0,v0,3,ame,orne9.noir,0,.82,1);pan(v0,v1,1,joue,bande,0);pan(v1,1,2,fil,orne9.fil,1,1,1.12)}
 for(const u of [0,1])M.nappe((q,v)=>{const [x,z]=at(u,q);return [x,(v*2-1)*y(q),z,.92]},8,2,rive,{dehors,orne:orne9.fil})
 return at
}
forges9.axe=(M,h,{fer=M=>taillant9(M,-1,[[.06,-1.105],[.2,-1.1],[.4,-1.26]],[[.06,-.9],[.31,-.95],[.335,-.53]],.105,{bande:orne9.tresse+.072}),dos=pointe9,bois=orne9.noyer,cuir=h.leather,bague=h.brass,or=h.gold,oeil=h.trim,email=orne9.email,coiffe=1}={})=>{
 const F=-1,c=z=>manche9(z,F),z=u=>mix(.37,-1.14,u)
 M.bras(u=>[c(z(u)),z(u),mix(.05,.047,u)+.016*ease((.12-u)/.12)-.006*sin(PI*u),.04+.012*ease((.1-u)/.1)],18,10,bois===orne9.frene?h.ivory:h.wood,{orne:bois})
 M.bras(u=>{const q=mix(.215,-.2,u);return [c(q),q,.056,.047]},6,11,cuir,{orne:orne9.cuir});for(const [q,r] of [[.215,.054],[-.2,.054],[-.47,.047],[-.51,.047]])M.virole(q,r,q<-.4?.02:.028,q<-.4?oeil:bague,{x:c(q),sy:.86})
 M.fut([[.355,.066],[.372,.07],[.392,.058],[.402,.03],[.404,0]],10,bague,{x:c(.37),sy:.8,orne:orne9.laiton})
 for(const s of [-1,1]){M.pave(c(-.72),s*.046,-.735,.034,.016,.3,.007,oeil,{orne:orne9.noir});for(const q of [-.63,-.8])M.clou(c(q),s*.053,q,.013,or,s)}
 M.fut([[-.875,.066],[-.885,.076],[-1.115,.076],[-1.125,.066]],10,oeil,{sx:1.12,sy:.92,vif:true,orne:orne9.noir});for(const q of [-.872,-1.128])M.virole(q,.072,.034,bague,{sy:.92,h:.011});if(email)M.medaillon(0,.066,-1,.043,{n:14,orne:email,cercle:or})
 if(coiffe)M.fut([[-1.14,.062],[-1.165,.058],[-1.19,.036],[-1.198,0]],10,bague,{sy:.9,orne:orne9.laiton})
 fer(M);dos?.(M,-F,bague)
}
function pointe9(M,f,c){M.bras(u=>[f*(.07+.235*u),-1+.05*u*u,mix(.054,.004,u**.9),mix(.05,.004,u**.9)],6,4,hue.edge,{pans:true,orne:orne9.plat});M.at(f*.09,0,-1,-f*PI/2,()=>M.fut([[.014,.052],[.012,.06],[-.016,.057],[-.018,.045]],8,c,{vif:true,orne:orne9.laiton}))}
function talon9(M,f,c){M.pave(f*.115,0,-1,.09,.085,.13,.014,hue.trim,{orne:orne9.noir});M.pave(f*.175,0,-1,.05,.105,.155,.016,hue.metal,{orne:orne9.noir});M.pave(f*.075,0,-1,.03,.12,.17,.01,c,{orne:orne9.laiton})}
forges9.sun=(M,h)=>{
 const C=[];for(let i=0;i<=22;i++)C.push(i/22*.86);C.push(.9,.93,.96,.985,1);const w=u=>.118*(u<.8?mix(1,.84,u/.8):.84*sqrt(max(0,1-((u-.8)/.2)**1.7)))*(1+.15*sin(u*32)*(1-u*.75))
 M.lame(-.2,-allonge9.sun,w,u=>.043*mix(1,.72,u)*(u>.82?mix(1,.35,(u-.82)/.18):1),{gorge:[.04,.84,.36,.5],arete:.68,crans:C,ame:h.ivory,plat:h.gold,fil:h.edge,creux:orne9.veines})
 M.at(0,0,-.2,0,()=>M.fut([[.052,.05],[.06,.062],[.056,.082],[.034,.128],[.018,.136],[-.018,.136],[-.034,.128],[-.056,.082],[-.06,.062],[-.052,.05]],20,h.gold,{vif:true,orne:orne9.laiton}),{rx:PI/2})
 M.orne=orne9.braise;for(const s of [-1,1])M.ball(0,s*.05,-.2,.052,.026,.052,h.ivory,0,M.pan(12));M.orne=0
 for(const s of [-1,1])for(let i=0;i<12;i++){const a=(i+.5)*tau/12;M.at(.104*sin(a),0,-.2-.104*cos(a),-a,()=>M.plaque([[-.013,.016],[0,-.022],[.013,.016]],.05,.006,h.brass,{y0:.03,cotes:[s],orne:orne9.laiton}))}
 for(let i=0;i<16;i++){const a=i*tau/16,long=i%2?.1:.15,l=i%2?.036:.042;if(i===0||i===8||i===4||i===12)continue;for(const s of [-1,1])for(const f of [-1,1])M.nappe((u,v)=>{const r=.128+long*u,x=(1-v)*f*l*(1-u)+(i%2?0:.016*sin(u*5)*u);return [r*sin(a)+x*cos(a),s*.022*v*(1-u*.8),-.2-r*cos(a)+x*sin(a),mix(.86,1.12,v)]},i%2?1:4,1,i%2?h.brass:h.gold,{dehors:[(.128+long*.4)*sin(a),0,-.2-(.128+long*.4)*cos(a)],orne:orne9.laiton})}
 for(const f of [-1,1])M.bras(u=>[f*(.11+.25*u),-.2+.034*sin(u*6.6)-.15*u**2.2,mix(.042,.003,u**1.2),mix(.036,.004,u**1.3)],12,6,h.gold,{pans:true,orne:orne9.laiton})
 fusee9(M,-.085,.185,.042,{cuir:h.ivory,tours:5,viroles:h.gold})
 M.fut([[.2,.03],[.21,.056],[.225,.06],[.232,.05]],14,h.brass,{vif:true,orne:orne9.laiton});M.orne=orne9.braise;M.ball(0,0,.268,.05,.05,.05,h.ivory,0,M.pan(12));M.orne=0
 for(let i=0;i<6;i++){const a=i*tau/6;M.at(0,0,.262,0,()=>M.bras(u=>[.03+.032*sin(PI*u*.8),-.036+.1*u,.009,.012*(1-u*.7)],5,4,h.gold,{pans:true,orne:orne9.laiton}),{rz:a})}
 M.fut([[.31,.022],[.322,.026],[.336,.012],[.352,0]],8,h.gold,{orne:orne9.laiton})
}
forges9.spear=(M,h,{tete=feuille9,fanion=h.cloth,frange=h.lining,dessin=orne9.toile+.08,cuir=h.leather,bague=h.brass,or=h.gold,bois=orne9.frene}={})=>{
 const r=u=>mix(.039,.033,u)*(1+.018*sin(u*37)),z=u=>mix(.5,-1.7,u)
 M.bras(u=>[.004*sin(u*9),z(u),r(u),r(u)],20,10,bois===orne9.frene?h.ivory:h.wood,{orne:bois})
 fusee9(M,-.17,.17,.046,{tours:0,sy:1,ventre:.06,cuir,viroles:bague});for(const q of [.36,-.55,-1.0])M.virole(q,.038,.03,h.trim,{h:.007})
 M.fut([[.47,.043],[.48,.052],[.56,.05],[.575,.036],[.7,.012],[.72,0]],9,h.trim,{vif:true,orne:orne9.noir});M.virole(.475,.046,.024,bague)
 tete(M,h,bague,or)
 if(fanion===null)return
 for(const s of [-1,1])for(const [a,b,c,ton] of [[0,.86,fanion,1],[.86,1,frange,1]])M.nappe((u,v)=>{const q=abs(v-.5)*2,k=mix(a,b,u),x=.045+.44*k*(.68+.32*q);return [x,s*.0022,-1.1-.3*v,ton,2+x/.49,x,v]},a?1:8,4,c,{dehors:[.2,-s*2,-1.25],orne:a?orne9.toile:dessin})
 for(const q of [-1.095,-1.405])M.virole(q,.037,.03,or,{h:.009})
}
function douille9(M,c,or){M.fut([[-1.56,.045],[-1.57,.057],[-1.65,.053],[-1.81,.04],[-1.87,.034]],8,hue.trim,{pans:true,orne:orne9.noir});M.virole(-1.56,.052,.036,c,{h:.011});M.virole(-1.79,.04,.028,or,{h:.009})}
function feuille9(M,h,c,or,{ailes=[[.03,-1.605],[.115,-1.63],[.198,-1.735],[.212,-1.82],[.135,-1.755],[.03,-1.715]],plat=h.metal,denture=null}={}){
 const L=allonge9.spear,w=u=>.15*(u<.3?mix(.3,1,ease(u/.3)):max(0,1-((u-.3)/.7)**1.9)**.8);let C=[0,.06,.12,.18,.24,.3,.4,.5,.6,.7,.8,.88,.94,.98,1];if(denture)C=[0,.06,.12,.18,.24,.3,.36,.362,.46,.462,.56,.562,.66,.662,.78,.88,.94,.98,1]
 douille9(M,c,or);for(const f of [-1,1]){M.plaque(ailes.map(p=>[f*p[0],p[1]]),.018,.013,h.edge,{orne:orne9.plat,centre:[f*.1,-1.685]});for(const s of [-1,1])M.clou(f*.07,s*.016,-1.662,.015,or,s)}
 M.lame(-1.8,-L,w,u=>.04*mix(1,.4,u),{gorge:[0,1,0,0],arete:.5,crans:C,plat,denture});M.bras(u=>[0,mix(-1.8,-L+.02,u),mix(.026,.002,u),mix(.052,.013,u)],6,4,h.edge,{pans:true,orne:orne9.plat})
}
forges9.hammer=(M,h,{email=orne9.email,acier=h.metal,bague=h.brass,cuir=h.leather}={})=>{
 const F=-1,Z=-.884,K=1.18
 M.bras(u=>[0,mix(.36,-1,u),mix(.056,.05,u),mix(.05,.046,u)],12,10,h.wood,{orne:orne9.noyer});M.bras(u=>[0,mix(.25,-.2,u),.063,.057],6,11,cuir,{orne:orne9.cuir});for(const [q,r,c] of [[.25,.06,bague],[-.2,.06,bague],[-.4,.052,h.trim],[-.56,.052,h.trim]])M.virole(q,r,.034,c,{sy:.92,h:.011})
 M.fut([[.34,.058],[.35,.074],[.385,.076],[.405,.05],[.41,.0]],10,h.trim,{vif:true,sy:.94,orne:orne9.noir});for(let i=0;i<5;i++){const a=i*tau/5;M.at(0,0,.367,0,()=>M.clou(0,.072,0,.013,h.gold),{rz:a})}
 for(const s of [-1,1]){M.pave(0,s*.054,-.65,.05,.018,.26,.008,h.trim,{orne:orne9.noir});for(const q of [-.55,-.69])M.clou(0,s*.062,q,.015,h.gold,s)}
 M.at(0,0,Z*(1-K),0,()=>{
 M.pave(0,0,Z,.19,.25,.27,.035,h.trim,{orne:orne9.noir});M.medaillon(0,.127,Z,.075,{n:18,h:.014,orne:email});for(const s of [-1,1])for(const a of [-1,1])for(const b of [-1,1])M.clou(a*.062,s*.124,Z+b*.098,.014,h.gold,s)
 M.at(0,0,Z,-F*PI/2,()=>{
  M.fut([[-.09,.122],[-.13,.118],[-.145,.14]],8,acier,{pans:true,vif:true,orne:orne9.noir,tour:PI/8});M.fut([[-.145,.14],[-.215,.198]],8,h.trim,{pans:true,vif:true,orne:orne9.runes+.032,tour:PI/8,autour:1.05});M.fut([[-.215,.198],[-.285,.2],[-.31,.182]],8,acier,{pans:true,vif:true,orne:orne9.noir,tour:PI/8});M.fut([[-.31,.182],[-.322,.12],[-.326,0]],8,h.edge,{pans:true,vif:true,orne:orne9.plat,tour:PI/8})
  for(const [q,r,l] of [[-.108,.121,.034],[-.232,.2,.036]])M.fut([[q+l/2,r-.004,.7],[q+l/2,r+.014],[q-l/2,r+.016],[q-l/2,r-.004,.7]],8,bague,{pans:true,vif:true,orne:orne9.laiton,tour:PI/8})
 })
 M.bras(u=>[-F*(.085+.265*u),Z+.12*u*u,mix(.115,.006,u**.85),mix(.1,.008,u**.9)],9,6,acier,{pans:true,orne:orne9.noir});M.at(-F*.1,0,Z,F*PI/2,()=>M.fut([[.018,.112],[.018,.126],[-.018,.122],[-.018,.105]],8,bague,{pans:true,vif:true,orne:orne9.laiton,tour:PI/8}))
 },{s:K})
 M.fut([[-1.035,.084],[-1.045,.078],[-1.07,.07],[-1.1,.04],[-allonge9.hammer,0]],10,bague,{orne:orne9.laiton})
}
const lobes9=(n,R0,r,z,ouvre=PI*.92,q=5)=>{const P=[];for(let k=0;k<n;k++){const a=mix(-ouvre/2,ouvre/2,k/(n-1));for(let i=0;i<q;i++){const b=a+(i/(q-1)-.5)*(k===0||k===n-1?2.7:2.2);P.push([R0*sin(a)+r*sin(b),z+R0*cos(a)*.62+r*cos(b)])}}return P}
forges9['viking-sword']=(M,h)=>{
 M.lame(-.185,-allonge9.sword,u=>u<.82?mix(.112,.096,u/.82):.096*sqrt(max(0,1-((u-.82)/.18)**2)),u=>.036*mix(1,.74,u)*(u>.84?mix(1,.4,(u-.84)/.16):1),{gorge:[0,.74,.46,.5],arete:.7,creux:orne9.runes+.032})
 M.bras(u=>[mix(-.185,.185,u),-.15-.02*(2*u-1)**2,.037-.006*(2*u-1)**2,.056-.012*(2*u-1)**2],10,12,h.trim,{orne:orne9.argent+.034,e:.72});for(const f of [-1,1])M.at(f*.184,0,-.17,0,()=>M.ball(0,0,0,.014,.04,.032,h.edge,0,M.pan(8)))
 fusee9(M,-.11,.16,.042,{tours:0,viroles:h.edge});for(const q of [-.03,.07])M.virole(q,.044,.016,h.edge,{h:.005,sy:.9})
 M.bras(u=>[mix(-.115,.115,u),.19+.012*(2*u-1)**2,.026,.05-.01*(2*u-1)**2],8,12,h.trim,{orne:orne9.argent+.024,e:.72})
 M.plaque(lobes9(5,.062,.032,.225),.046,.016,h.edge,{orne:orne9.plat,centre:[0,.245]});for(const s of [-1,1])for(let k=1;k<4;k++){const a=mix(-PI*.46,PI*.46,k/4);M.clou(.055*sin(a),s*.043,.228+.034*cos(a),.012,h.gold,s,.5)}
}
forges9['viking-axe']=(M,h)=>forges9.axe(M,h,{bois:orne9.frene,bague:h.edge,or:h.edge,email:0,dos:talon9,fer:M=>{
 taillant9(M,-1,[[.06,-1.1],[.24,-1.06],[.43,-1.26]],[[.06,-.9],[.26,-.96],[.4,-.55]],.085,{bande:orne9.runes+.052,joue:h.trim,ame:h.trim,v0:.34,v1:.7,epais:.046})
 for(const s of [-1,1])M.at(0,s*.066,-1,0,()=>M.fut([[-.008,.05],[.006,.05],[.013,.04],[.006,.024],[.017,.0]],14,h.edge,{vif:true,orne:orne9.plat}),{rx:-s*PI/2})}})
forges9['tonnelier-axe']=(M,h)=>{forges9.axe(M,h,{bois:orne9.frene,bague:h.trim,or:h.edge,email:0,coiffe:0,dos:talon9,fer:M=>{
 taillant9(M,-1,[[.06,-1.10],[.22,-1.13],[.42,-1.26]],[[.06,-.90],[.17,-.84],[.40,-.36]],.045,{bande:orne9.noir,joue:h.trim,ame:h.trim,v0:.30,v1:.68,epais:.046})
 for(const s of [-1,1])for(const [x,z] of [[-.17,-1.02],[-.22,-.93],[-.27,-.83]])M.clou(x,s*.027,z,.012,h.edge,s)}})
 for(const q of [-.33,-.60])M.virole(q,.049,.036,h.trim,{x:manche9(q,-1),sy:.86,h:.010})}
forges9['viking-hammer']=(M,h)=>{
 M.bras(u=>[0,mix(.36,-.86,u),.052,.047],10,10,h.ivory,{orne:orne9.frene});M.bras(u=>[0,mix(.27,-.24,u),.06,.055],6,11,h.leather,{orne:orne9.cuir});for(const [q,r] of [[.27,.057],[-.24,.057],[-.5,.05],[-.74,.056]])M.virole(q,r,.032,h.edge,{sy:.92,h:.01})
 M.fut([[.34,.056],[.35,.07],[.38,.07],[.395,.045],[.4,0]],10,h.edge,{vif:true,sy:.94,orne:orne9.plat});M.at(0,0,.42,0,()=>M.hoop(.034,0,.011,h.edge,{n:12}),{rz:PI/2})
 const T9=(k,b=0)=>[[-.32,-.79],[-.32,-.985],[-.17,-1.045],[-.1,-allonge9.hammer],[.1,-allonge9.hammer],[.17,-1.045],[.32,-.985],[.32,-.79]].map(([x,z])=>[x*k,-.9+(z+.9)*k-b]);M.plaque(T9(1),.155,.04,h.trim,{orne:orne9.noir,centre:[0,-.9]})
 for(const s of [-1,1])M.nappe((u,v)=>[mix(-.235,.235,u),s*.158,mix(-.99,-.825,v),1,0,mix(-.235,.235,u),mix(-.0825,.0825,v)],1,1,h.metal,{dehors:[0,0,-.9],orne:orne9.argent+.082})
 for(const f of [-1,1]){M.pave(f*.315,0,-.888,.05,.27,.175,.022,h.metal,{orne:orne9.noir});for(const s of [-1,1])for(const q of [-.985,-.79])M.clou(f*.262,s*.15,q,.014,h.edge,s)}
}
forges9['gladiateur-sword']=(M,h)=>{
 M.lame(-.175,-allonge9.sword,u=>u<.36?mix(.112,.094,ease(u/.36)):u<.68?mix(.094,.118,ease((u-.36)/.32)):.118*max(0,1-((u-.68)/.32)**1.5)**.85,u=>.04*mix(1,.68,u),{gorge:[0,1,.12,.35],arete:.56,crans:[0,.08,.18,.28,.36,.44,.52,.6,.68,.75,.81,.87,.92,.96,.985,1],creux:orne9.plat})
 M.fut([[-.095,.03],[-.105,.062],[-.15,.07],[-.17,.058],[-.176,.03]],16,h.brass,{sx:2.05,sy:1.02,vif:false,orne:orne9.laiton});M.fut([[-.172,.071],[-.19,.073],[-.2,.05]],16,h.gold,{sx:1.95,sy:.98,vif:true,orne:orne9.laiton})
 const P=[];for(let i=0;i<=16;i++){const u=i/16;P.push([mix(-.095,.165,u),.037+.0085*abs(sin(u*PI*4)),.78+.3*abs(sin(u*PI*4))])}M.fut(P,12,h.ivory,{sy:.92})
 M.virole(.17,.04,.02,h.brass);M.ball(0,0,.24,.078,.07,.07,h.brass,0,M.pan(16));M.medaillon(0,.063,.24,.04,{n:14,h:.008});M.fut([[.3,.03],[.318,.026],[.33,0]],8,h.gold,{orne:orne9.laiton})
}
forges9['gladiateur-spear']=(M,h)=>forges9.spear(M,h,{fanion:null,tete:(M,h,c,or)=>{
 const L=allonge9.spear;M.fut([[-1.62,.044],[-1.63,.058],[-1.7,.056],[-1.86,.042]],8,c,{pans:true,orne:orne9.laiton});for(const q of [-1.62,-1.75,-1.86])M.virole(q,.052,.03,or,{h:.009});M.pave(0,0,-1.9,.13,.075,.09,.018,c,{orne:orne9.laiton});M.medaillon(0,.038,-1.9,.026,{n:12,h:.008})
 M.bras(u=>[0,mix(-1.9,-L+.15,u),mix(.034,.022,u),mix(.034,.022,u)],3,4,h.edge,{pans:true,orne:orne9.plat});for(const f of [-1,1])M.bras(u=>[f*(.03+.15*sin(min(1,u*1.7)*PI/2)),-1.9-.02*u-.33*max(0,u-.12)**1.15,mix(.036,.021,u),mix(.034,.022,u)],10,4,h.edge,{pans:true,orne:orne9.plat})
 for(const [x,z,k] of [[0,-L,1],[-.18,-2.235,.86],[.18,-2.235,.86]])M.plaque([[x,z],[x+.052*k,z+.13*k],[x+.02*k,z+.115*k],[x+.016*k,z+.19*k],[x-.016*k,z+.19*k],[x-.02*k,z+.115*k],[x-.052*k,z+.13*k]],.02,.018,h.edge,{orne:orne9.plat,centre:[x,z+.09*k]})
}})
forges9['gladiateur-axe']=(M,h)=>forges9.axe(M,h,{dos:null,oeil:h.brass,bague:h.gold,fer:M=>{for(const F of [-1,1])taillant9(M,F,[[.06,-1.09],[.17,-1.07],[.31,-1.26]],[[.06,-.91],[.17,-.93],[.31,-.74]],.085,{bande:orne9.tresse+.05,joue:h.brass,ame:h.brass,v0:.34,v1:.66,nu:16})}})
forges9['gladiateur-hammer']=(M,h)=>forges9.hammer(M,h,{acier:h.brass,bague:h.gold})
forges9['croise-sword']=(M,h)=>{
 M.lame(-.18,-allonge9.sword,u=>u<.7?mix(.09,.07,u/.7):.07*max(0,1-((u-.7)/.3)**1.6)**.8,u=>.039*mix(1,.66,u)*(u>.86?mix(1,.4,(u-.86)/.14):1),{gorge:[0,.76,.3,.6],arete:.62,crans:[0,.1,.2,.3,.4,.5,.6,.7,.76,.82,.87,.915,.95,.98,1]})
 M.plaque([[-.05,-.17],[-.05,-.25],[0,-.3],[.05,-.25],[.05,-.17]],.05,.01,h.metal,{orne:orne9.plat,centre:[0,-.23]});M.medaillon(0,.051,-.232,.022,{n:10,orne:orne9.croix,h:.005})
 M.pave(0,0,-.148,.13,.115,.075,.02,h.metal,{orne:orne9.noir});for(const f of [-1,1]){M.bras(u=>[f*(.05+.25*u),-.148,.026-.007*sin(PI*u)+.02*ease((u-.72)/.28),.032-.009*sin(PI*u)+.004*ease((u-.72)/.28)],9,8,h.metal,{pans:true,orne:orne9.plat,tour:PI/8});M.bras(u=>[f*(.296+.02*u),-.148,.05,.039],1,8,h.gold,{pans:true,orne:orne9.laiton,tour:PI/8});M.bras(u=>[f*(.085+.018*u),-.148,.034,.039],1,8,h.gold,{pans:true,orne:orne9.laiton,tour:PI/8})}
 fusee9(M,-.108,.17,.041,{cuir:h.lin,tours:5});roue9(M,.262,.1,.05,{cercle:h.gold,fond:h.camp,orne:orne9.croix,n:22});M.fut([[.35,.024],[.364,.02],[.372,0]],8,h.gold,{orne:orne9.laiton})
}
forges9['croise-spear']=(M,h)=>forges9.spear(M,h,{cuir:h.lin,fanion:h.lin,frange:h.camp,dessin:orne9.etendard+.1,tete:(M,h,c,or)=>feuille9(M,h,c,or,{ailes:[[.03,-1.63],[.145,-1.645],[.155,-1.615],[.21,-1.615],[.21,-1.745],[.155,-1.745],[.145,-1.715],[.03,-1.73]]})})
forges9['croise-axe']=(M,h)=>forges9.axe(M,h,{email:orne9.croix,cuir:h.lin})
forges9['croise-hammer']=(M,h)=>forges9.hammer(M,h,{email:orne9.croix,cuir:h.lin})
const dentelure9=(a,b,n)=>{const C=[];for(let i=0;i<n;i++){const u=mix(a,b,i/n),v=mix(a,b,(i+1)/n);C.push(u,v-(v-u)*.06)}C.push(b);return C},scie9=(a,b,n,h)=>u=>{const k=(u-a)/(b-a)*n;return u<=a||u>=b-1e-6?0:h*((k+1e-6)%1)}
forges9['noir-sword']=(M,h)=>{
 const a=.13,b=.76,n=8,s9=scie9(a,b,n,.034);M.lame(-.19,-allonge9.sword,u=>u<.76?mix(.098,.078,u/.76):.078*max(0,1-((u-.76)/.24)**1.5)**.85,u=>.04*mix(1,.7,u)*(u>.84?mix(1,.4,(u-.84)/.16):1),{gorge:[.03,.7,.3,.6],arete:.66,crans:[0,...dentelure9(a,b,n),.8,.85,.9,.94,.975,1],ame:h.ink,plat:h.trim,denture:(u,w)=>w+s9(u),creux:orne9.noir})
 M.plaque([[0,-.33],[.052,-.2],[.09,-.16],[.05,-.1],[-.05,-.1],[-.09,-.16],[-.052,-.2]],.066,.018,h.trim,{orne:orne9.noir,centre:[0,-.17]});for(const s of [-1,1])M.at(0,s*.066,-.168,0,()=>{M.fut([[0,.04],[-.012,.038],[-.016,.028]],8,h.edge,{pans:true,vif:true,orne:orne9.plat});M.ball(0,0,-.012,.027,.027,.017,h.plumeB,0,M.pan(9))},{rx:s*PI/2})
 for(const f of [-1,1])for(const [l,k,q] of [[.27,-.13,.034],[.2,-.03,.03],[.13,.055,.026]])M.bras(u=>[f*(.05+l*u),-.155+.055*sin(u*2.6)*(q/.034)+k*u**1.7,q*(1-u)**.8+.002,.036*(1-u*.75)],7,4,h.trim,{pans:true,orne:orne9.plat})
 fusee9(M,-.1,.165,.042,{cuir:h.ink,fil:h.metal,viroles:h.metal,tours:5});M.fut([[.17,.044],[.19,.052],[.2,.04]],8,h.trim,{pans:true,vif:true,orne:orne9.noir});M.ball(0,0,.25,.044,.044,.05,h.plumeB,0,M.pan(11))
 for(let i=0;i<4;i++)M.at(0,0,0,0,()=>M.bras(u=>[.03+.034*sin(PI*min(1,u*1.05)),mix(.185,.325,u),mix(.017,.003,u),mix(.016,.004,u)],6,4,h.trim,{pans:true,orne:orne9.plat}),{rz:i*PI/2})
}
forges9['noir-axe']=(M,h)=>{const n=6,s9=scie9(.12,.9,n,.05),nu=26;forges9.axe(M,h,{cuir:h.ink,bague:h.metal,or:h.metal,email:0,coiffe:0,dos:(M,f,c)=>{M.bras(u=>[f*(.07+.27*u),-1.02+.15*u*u,mix(.075,.004,u**.8),mix(.05,.004,u)],8,6,h.trim,{pans:true,orne:orne9.plat});M.bras(u=>[f*(.07+.12*u),-.93+.05*u,mix(.03,.003,u),mix(.03,.003,u)],4,4,h.trim,{pans:true,orne:orne9.plat})},fer:M=>{
 taillant9(M,-1,[[.06,-1.11],[.17,-1.12],[.36,-1.26]],[[.06,-.88],[.3,-.9],[.3,-.56]],.12,{bande:orne9.noir,joue:h.trim,ame:h.ink,rive:h.trim,denture:s9,v0:.3,v1:.68,pas:[0,.06,...dentelure9(.12,.9,n),.95,1]})
 for(const s of [-1,1])M.at(0,s*.068,-1,0,()=>{M.fut([[0,.046],[-.012,.044],[-.016,.032]],8,h.edge,{pans:true,vif:true,orne:orne9.plat});M.ball(0,0,-.012,.031,.031,.018,h.plumeB,0,M.pan(9))},{rx:s*PI/2});M.bras(u=>[0,mix(-1.12,-1.245,u),mix(.05,.003,u),mix(.05,.003,u)],3,4,h.metal,{pans:true,orne:orne9.plat})}})}
forges9['noir-hammer']=(M,h)=>{
 M.fut([[.33,.04],[-.74,.034]],8,h.trim,{pans:true,orne:orne9.noir});M.bras(u=>[0,mix(.25,-.2,u),.056,.052],6,11,h.ink,{orne:orne9.cuir});M.spire(-.24,-.68,()=>.036,.011,5,h.metal,{pas:9});for(const [q,r] of [[.25,.053],[-.2,.053],[-.7,.046]])M.virole(q,r,.034,h.metal,{h:.011})
 M.fut([[.31,.05],[.325,.07],[.36,.072],[.385,.045],[.41,0]],8,h.trim,{pans:true,vif:true,orne:orne9.noir});M.fut([[-.7,.05],[-.74,.075],[-.82,.09],[-.96,.09],[-1.02,.06],[-1.04,.045]],10,h.trim,{orne:orne9.noir})
 for(let i=0;i<7;i++)M.at(0,0,0,0,()=>{M.plaque([[.05,-.735],[.135,-.77],[.2,-.845],[.232,-.9],[.178,-.94],[.15,-.985],[.05,-1.035]],.02,.016,h.metal,{orne:orne9.plat,centre:[.12,-.88]});M.clou(.115,.0185,-.875,.014,h.plumeB,1);M.clou(.115,-.0185,-.875,.014,h.plumeB,-1)},{rz:i*tau/7+PI/2})
 M.virole(-1.035,.05,.03,h.metal,{h:.012});M.bras(u=>[0,mix(-1.04,-allonge9.hammer,u),mix(.045,.003,u),mix(.045,.003,u)],2,4,h.metal,{pans:true,orne:orne9.plat})
}
forges9['noir-spear']=(M,h)=>{const s9=scie9(.3,.66,4,.04);forges9.spear(M,h,{cuir:h.ink,bague:h.metal,or:h.metal,bois:orne9.noyer,tete:(M,h,c,or)=>feuille9(M,h,c,or,{plat:h.trim,ailes:[[.03,-1.6],[.13,-1.615],[.225,-1.55],[.18,-1.665],[.23,-1.78],[.135,-1.735],[.03,-1.72]],denture:(u,w)=>w+(u>.3&&u<.66?.034*(((u-.26)/.1)%1):0)})})}
function forgeWeapon(type,facon=''){const M=new Enclume();(forges9[facon+'-'+type]||forges9[type])(M,hue);return M}
const pouls9={value:0},trempes={claire:0,braise:1,mer:2,obsidienne:3,rosee:4}
const tremper=(p,lame)=>{const u=p?.cloak?.userData.trempe;if(u)u.value.x=trempes[lame]||0}
const graver=(p,art)=>{const u=p?.cloak?.userData.embleme;if(u)for(let y=0;y<10;y++)u.value[y]=[...(art?.[y]||'')].reduce((n,q,x)=>n+(q==='#'?2**x:0),0)}
const croixDor=['....##....','....##....','.########.','.########.','....##....','....##....','....##....','....##....','...####...','..........']
const armeGLSL=`uniform vec4 trempe;uniform float pouls,embleme[10];varying vec3 vOrne;float burin9=0.;vec3 lueur9=vec3(0.);
   float brin9(vec2 p,vec2 a,vec2 b){vec2 d=b-a,q=p-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
   // Tresse à trois brins. x : couvert, y : bombé.
   vec2 tresse9(vec2 q,float L,float A,float b,float px){float haut=-9.;vec2 o=vec2(0.);for(int i=0;i<3;i++){float a=q.x*6.2832/L+2.0944*float(i),e=A*6.2832/L*cos(a),d=abs(q.y-A*sin(a))/sqrt(1.+e*e),z=sin(2.*a+.5);if(d<b*1.5&&z>haut){haut=z;o=vec2(1.-smoothstep(b-px*.6,b+px*.6,d),max(0.,1.-d*d/(b*b)));}}return o;}
   float rune9(vec2 p,float n){float r=fract(sin(n*12.99)*437.5),s=fract(sin(n*39.35)*437.5),d=brin9(p,vec2(-.2,-.82),vec2(-.2,.82));d=min(d,brin9(p,vec2(-.2,.82-r*.5),vec2(.3,.3-r*.6)));if(s>.35)d=min(d,brin9(p,vec2(-.2,.1-r*.4),vec2(.3,-.4-r*.3)));if(s>.7)d=min(d,brin9(p,vec2(.3,.3-r*.6),vec2(-.2,-.05)));return d;}
   float brode9(vec2 c){vec2 i=floor(c);if(i.x<0.||i.x>9.||i.y<0.||i.y>9.)return 0.;float v=0.;for(int k=0;k<10;k++)if(abs(float(k)-i.y)<.5)v=embleme[k];return mod(floor(v/exp2(i.x)+.0004),2.);}
   float figure9(vec2 p){vec2 c=p-.5,f=fract(c);return mix(mix(brode9(c),brode9(c+vec2(1.,0.)),f.x),mix(brode9(c+vec2(0.,1.)),brode9(c+1.),f.x),f.y);}
   float entre9(vec2 q,float W,float px){vec2 o=tresse9(q,W*3.6,W*.5,W*.17,px);return .0032*sqrt(o.y)*o.x+.0016*smoothstep(W*.13,0.,abs(abs(q.y)-W*.86));}
   float vu9(float taille,float px){return smoothstep(taille*1.1,taille*.4,px);}
`,armeCouleur=`float carved=0.;
   if(abs(vScar.x-22.)<.5&&vOrne.z>.5){
    float k9=floor(vOrne.z+.25),W=max(vOrne.z-k9,.004),px=length(fwidth(vRest))*.7;vec2 q=vOrne.xy,qX9=dFdx(q),qY9=dFdy(q);vec3 c9=vDye.rgb;float bosse=smoothstep(.0042,.0011,px);
    if(k9<2.5){ // acier poli : meulé dans la longueur ; le biseau, en travers, plus clair vers le fil
     float b=grit(vec3(vRest.x*230.,vRest.y*230.,vRest.z*7.))*vu9(.004,px)+(1.-vu9(.004,px))*.5,g=grit(vec3(vRest.x*46.+3.,vRest.y*46.,vRest.z*2.6));
     if(k9<1.5){c9*=.56+.07*b+.06*g;gloss=.82+.3*b;
      if(trempe.x>.5&&trempe.x<1.5){c9=mix(c9*.8,vec3(.62,.13,.02),.5*q.y*q.y);gloss*=.85;}
      else if(trempe.x>1.5&&trempe.x<2.5){float w=sin(vRest.z*58.+5.*sin(vRest.x*30.)+6.*g);c9*=1.+.22*w*vu9(.03,px);}
      else if(trempe.x>2.5&&trempe.x<3.5){float w=abs(sin(vRest.z*19.+2.*sin(vRest.x*22.)+3.*g));w*=w;c9=mix(c9*.75,vec3(.20,.085,.46),.55*w*w);gloss=.75+.25*w;}
      else if(trempe.x>3.5){float w=sin(34.*grit(vec3(vRest.x*16.,vRest.y*16.,vRest.z*9.)));c9*=1.+.16*w*vu9(.02,px);}}
     else{float v=clamp(q.y,0.,1.),t=grit(vec3(vRest.z*260.,q.y*1.5,2.));gloss=1.;c9=mix(c9*(.63+.035*mix(.5,t,vu9(.004,px))+.03*g),min(c9*1.12+.1,vec3(1.1)),smoothstep(.72,.98,v)*.85);if(trempe.x>.5&&trempe.x<1.5)lueur9+=vec3(.62,.13,.012)*(.25+.75*v)*(.86+.14*sin(pouls*2.1-vRest.z*7.));
      if(trempe.y>.01){float n=grit(vRest*26.)*.6+grit(vRest*61.)*.4,k=smoothstep(.98-trempe.y*.75,1.06-trempe.y*.6,v*.62+n*.5);c9=mix(c9,vec3(.27,.004,.012),k*.94);gloss*=1.-.55*k;}}
    }else if(k9<3.5){ // gouttière : l'ombre au fond, deux lèvres claires
     float b=grit(vec3(vRest.x*180.,3.,vRest.z*6.));gloss=.95;c9*=(.44+.12*b)*mix(.62,1.05,q.y*q.y)+.45*smoothstep(.84,1.,abs(q.y));
     if(trempe.x>.5&&trempe.x<1.5){float n=grit(vec3(q.x*15.,q.y*2.2,1.))*.65+grit(vec3(q.x*37.,q.y*4.,5.))*.35,v=smoothstep(.16,.02,abs(n-.5))*(1.-.5*q.y*q.y);c9*=.5;lueur9+=vec3(1.25,.3,.03)*(v*v*1.15+.07)*(.78+.22*sin(pouls*2.1-q.x*7.));}
    }else if(k9<4.5||k9>12.5&&k9<13.5){ // entrelacs incrusté sur fond noirci, filet au bord
     bool or9=k9<4.5;float L=W*3.6,y=q.y;vec2 o=tresse9(vec2(q.x,y),L,W*.5,W*.17,px);float l=1.-smoothstep(W*.055,W*.055+px*.7,abs(abs(y)-W*.86)),f=vu9(W*.5,px);
     vec3 metal9=or9?vec3(1.,.66,.22):vec3(.82,.88,.95);float m=max(o.x,l);if(f*bosse>.01){float h9=entre9(q,W,px);trait9=vec2(entre9(q+qX9,W,px)-h9,entre9(q+qY9,W,px)-h9)*f*bosse;}c9=mix(c9*mix(.42,.16,f),metal9*(.5+.42*o.y*o.x+.3*l),m*mix(.55,1.,f));gloss=mix(.45,1.,m);
    }else if(k9<5.5){ // veines de lumière : elles battent doucement, de la garde vers la pointe
     float a=q.x*17.,d=min(abs(q.y-.5*sin(a)),abs(q.y+.42*sin(a*.73+1.3))),bat=.62+.38*sin(pouls*1.7-q.x*6.5),v=smoothstep(.34,.0,d);c9=mix(c9*.75,vec3(1.,.8,.4),v);lueur9+=vec3(1.25,.72,.2)*(v*v*bat*1.05+.16*bat);
    }else if(k9<6.5){ // émail translucide, emblème d'or en réserve
     float r=length(q),f=figure9(vec2(q.x*6.4+5.,5.-q.y*6.4)),e9=clamp(px*70.,.04,.5),m=smoothstep(.5-e9,.5+e9,f);c9*=mix(1.25,.62,r*r);c9=mix(c9,vec3(1.,.7,.26)*1.05,m);burin9=.0022*m*bosse;gloss=mix(.5,1.,m);
    }else if(k9<7.5){ // lanière de cuir en spirale
     float s=fract(q.x/.027+q.y),e=min(s,1.-s),z9=2.*s-1.;vec4 g9=pentu(vRest*150.);float g=g9.w;vec2 s9=vec2(qX9.x/.027+qX9.y,qY9.x/.027+qY9.y);trait9=((abs(s9.x)+abs(s9.y)<.6?s9*(-.0072*z9/sqrt(max(.06,1.-z9*z9))):vec2(0.))+.09*vec2(dot(g9.xyz,dX9),dot(g9.xyz,dY9)))*bosse;c9*=mix(.34,1.22,smoothstep(.0,.2,e))*(.78+.44*g);gloss=.2*smoothstep(.1,.4,e);
    }else if(k9<8.5||k9>13.5&&k9<14.5){ // bois : fil long, veines et pores
     vec3 clair=k9<8.5?vec3(.60,.335,.125):vec3(.225,.095,.04);float a=q.y*6.2832,n=grit(vec3(cos(a)*3.2,sin(a)*3.2,q.x*2.2)),v=fract(n*5.+.6*sin(a+q.x*1.7)),g=smoothstep(.0,.45,v)*smoothstep(1.,.7,v),pores=smoothstep(.6,.8,grit(vec3(cos(a)*34.,sin(a)*34.,q.x*15.)));
     c9=clair*mix(.52,1.14,g)*(1.-.34*pores*vu9(.004,px))*min(1.1,vTon*1.05+.05);burin9=(.0007*g-.0004*pores)*bosse;gloss=k9<8.5?.13:.17;
    }else if(k9<9.5){ // laiton : poli sur les arêtes, bruni dans les creux
     float g=grit(vRest*60.)*.5+grit(vRest*17.)*.5;c9=mix(c9*vec3(.94,.95,1.),vec3(1.22,.9,.36)*dot(c9,vec3(.3,.6,.1)),.14)*(.8+.24*g);c9=mix(c9,vec3(.17,.085,.028),smoothstep(.85,.4,vTon)*.75);gloss=.74+.3*g;
    }else if(k9<10.5){ // toile : trame et plis
     float w=sin(vRest.x*620.)*sin(vRest.z*620.);c9*=.93+.09*w*vu9(.008,px);if(W>.02){float f=figure9(vec2(5.+(q.y-.5)*.3/W*4.4,5.+(q.x-.2)/W*4.4)),e9=clamp(px*30.,.04,.5);c9=mix(c9,vec3(1.,.66,.2),smoothstep(.5-e9,.5+e9,f));}
    }else if(k9>15.5){ // émail rouge à croix blanche, ou toile blanche à croix rouge
     bool toile=k9>16.5;vec2 p=toile?vec2((q.x-.2)/W,(q.y-.5)*.3/W):q;float r=length(p),l=min(abs(p.x)-.13-.2*abs(p.y),abs(p.y)-.13-.2*abs(p.x)),e9=clamp(px*(toile?9.:22.),.01,.2),m=(1.-smoothstep(-e9,e9,l))*(1.-smoothstep(.8-e9,.8+e9,max(abs(p.x),abs(p.y))));
     if(toile){float w=sin(vRest.x*620.)*sin(vRest.z*620.);c9=mix(c9*(.93+.09*w*vu9(.008,px)),vec3(.46,.012,.016),m);}else{c9=mix(vec3(.52,.012,.014)*mix(1.25,.6,r*r),vec3(.92,.9,.84),m);burin9=.0018*m*bosse;gloss=mix(.5,.35,m);}
    }else if(k9<11.5||k9>14.5&&k9<15.5){
     if(k9>14.5){float r=clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.);c9*=vec3(1.,.55,.2);lueur9+=mix(vec3(.75,.2,.015),vec3(1.25,.72,.16),r*r*r)*(.66+.16*sin(pouls*1.7));gloss=.35;} // ambre : la lumière est dedans
     else{ // fer noirci au marteau : cuvettes douces, arêtes polies
      vec3 u=vRest*31.,i=floor(u),v9=vec3(1.);float d=1.;for(int j=0;j<8;j++){vec3 o=vec3(mod(float(j),2.),mod(floor(float(j)/2.),2.),floor(float(j)/4.)),k=floor(u-.5+o)+.5,r=fract(sin(vec3(dot(k,vec3(12.9,78.2,37.7)),dot(k,vec3(39.3,11.1,83.1)),dot(k,vec3(73.1,52.2,9.7))))*4375.5)-.5;vec3 w=u-k-r*.7;float l=length(w);if(l<d){d=l;v9=w;}}
      float f=vu9(.02,px);trait9=vec2(dot(v9,dX9),dot(v9,dY9))*(.1426*f*bosse/max(d,.03));c9*=mix(.8,.6+.42*d,f)*(.86+.24*grit(vRest*75.));gloss=.72+.3*d;}
    }else{ // runes : gravées, dorées, elles s'éclairent quand le coup se charge
     float w=W*1.25,n=floor(q.x/w),r=rune9(vec2(fract(q.x/w)-.5,q.y/W),n),l=smoothstep(W*.07,W*.07+px*.7,abs(abs(q.y)-W*1.12)),m=max(1.-smoothstep(.095,.095+px/W*1.1,r),1.-l);c9=mix(c9*.42,vec3(1.,.66,.22)*.85,m);gloss=.6+.4*m;burin9=-.0016*m*bosse;lueur9+=vec3(1.2,.5,.1)*m*trempe.z;
    }
    if(trempe.w>.01&&(k9<5.5||k9>8.5&&k9<9.5||k9>10.5&&k9<13.5)){ // la rouille (nippes.js) : des plaques piquées qui mangent le fer ; rien sur le bois ni sur l'étoffe
     float n=grit(vRest*9.+2.)*.46+grit(vRest*24.+7.)*.34+grit(vRest*70.)*.2,g=grit(vRest*150.),T9=mix(.70,.44,trempe.w),k=smoothstep(T9,T9+.11,n);
     c9=mix(c9*mix(1.,.66,trempe.w),mix(vec3(.40,.150,.040),vec3(.150,.052,.022),.35+.9*(g-.5)+1.3*(n-.55)),k*.96);gloss*=1.-(.90*k+.35*trempe.w*(1.-k));burin9+=.0024*(g-.4)*k*bosse;
    }
    diffuseColor.rgb=c9;
   }`
{const base=suitMaterial;suitMaterial=function(data){
 const m=base(data),u=m.userData;u.trempe=data?.trempe||{value:new T.Vector4(0,0,0,0)};u.embleme=data?.embleme||{value:new Float32Array(10)};u.fanion=data?.fanion||{value:new T.Vector4(1,-.1,0,.12)};if(!data?.embleme)graver({cloak:m},croixDor)
 const avant=m.onBeforeCompile;m.onBeforeCompile=s=>{
  avant(s);Object.assign(s.uniforms,{trempe:u.trempe,embleme:u.embleme,fanion:u.fanion,pouls:pouls9})
  s.vertexShader=s.vertexShader.replace('attribute vec3 dye;','attribute vec3 dye,orne;varying vec3 vOrne;uniform vec4 fanion;uniform float pouls;')
   .replace('if(dye.z>.5&&vScar.y>.02)','vOrne=orne;if(piece==22)vPlate=0.;if(dye.z>.5&&dye.z<1.5&&vScar.y>.02)')
   .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
   vec3 toile9=position;if(dye.z>1.5){float s=dye.z-2.,l=position.x-.04,f=pouls*7.-s*7.+position.z*5.,a=(.02+fanion.w*.075)*s,o=a*sin(f);vec3 d=normalize(fanion.xyz),n=normalize(cross(vec3(0.,0.,1.),d));toile9=vec3(0.,0.,position.z)+d*(.04+l*(1.-.12*s*fanion.w))+n*(o+sign(position.y)*.0022)-vec3(0.,0.,.03*s*s)*fanion.w;objectNormal=normalize(n+d*a*cos(f)*14.)*sign(position.y);}`)
   .replace('#include <begin_vertex>','#include <begin_vertex>\n   transformed=toile9;')
  s.fragmentShader=s.fragmentShader.replace('float relief(vec3 p)',armeGLSL+'   float relief(vec3 p)').replace('float carved=0.;',armeCouleur)
   .replace('#include <emissivemap_fragment>',`
    if(abs(vScar.x-22.)<.5&&vOrne.z>.5){vec2 dh=vec2(dFdx(burin9),dFdy(burin9))+trait9;vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));}
    #include <emissivemap_fragment>
    totalEmissiveRadiance+=lueur9;`)
 }
 return m
}}
function couchage9(g){
 const P=g.attributes.position,D=g.attributes.dye,bas=new Map();let z0=9,z1=-9
 for(let i=0;i<P.count;i++){if(D.getZ(i)>1.5)continue;const y=P.getY(i),z=P.getZ(i),k=Math.round(z*100);z0=min(z0,z);z1=max(z1,z);const o=bas.get(k);if(!o||y<o[1])bas.set(k,[z,y])}
 const L=[...bas.values()].sort((a,b)=>a[0]-b[0]),H=[];for(const p of L){while(H.length>1){const a=H.at(-2),b=H.at(-1);if((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])<=0)H.pop();else break}H.push(p)}
 const m=(z0+z1)/2;let i=1;while(i<H.length-1&&H[i][0]<m)i++;const a=H[i-1],b=H[i],k=(b[1]-a[1])/(b[0]-a[0]),t9=Math.atan(k);return [-(a[1]-k*a[0])*cos(t9)+.004,t9,-(z0+z1)/2]
}
const facon9=(p,type)=>{if(p?.vieille&&forges9[p.vieille+'-'+type])return p.vieille;const c=p?.look&&typeof wares==='object'&&wares.armure.items[p.look.armure]?.coupe;return c&&forges9[c+'-'+type]?c:''}
const creuse9=(()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(9),3));g.boundingSphere=new T.Sphere(V(),.01);return g})()
function poignee9(facon){
 const f0=fineness;fineness*=.72;const M=forgeWeapon('sword',facon).ombrer(),S=new Enclume(),map=new Map(),k=.6;fineness=f0;S.ombrer=()=>S
 for(let i=0;i<M.idx.length;i+=3){const t=[M.idx[i],M.idx[i+1],M.idx[i+2]];if(t.some(j=>M.P[j*3+2]<-.215))continue
  for(const j of t){if(!map.has(j)){const q=j*3;map.set(j,S.n);S.color(M.K[q]);S.orne=M.O[q+2];S.vert(M.P[q]*k,.032+(M.P[q+2]+.15)*k,-M.P[q+1]*k,M.N[q],M.N[q+2],-M.N[q+1],M.O[q],M.O[q+1],0,0,0,M.K[q+1])}S.idx.push(map.get(j))}}
 return S
}
//@@ arena.js
'use strict'
const radius=19.25,plinths=[],walls=[],roar={value:0,at:-9,from:0,banner:0}
let layout='all',wanted='all',staging=null
const dressing={marche:{},pont:{}}
const chooseLayout=mode=>{wanted=mode;raiseLayout(mode)}
function raiseLayout(mode){
 if(layout===mode&&raiseLayout.done)return
 raiseLayout.done=true;layout=mode;dressing[mode]?.raise?.()
 for(const k in dressing)if(dressing[k].g)dressing[k].g.visible=k===mode
 for(const pad of platforms)if(pad.structure)pad.structure.visible=mode==='all'||mode===pad.axis
 for(const item of plinths){
  item.floor=level(item.x,item.z)
  item.root.position.y=item.floor
 }
 R.invalidate?.()
}
const platforms=[],annexes=[]
for(const side of [-1,1]){
 platforms.push({axis:'x',cross:'z',side,start:5,top:10,end:13.7,width:2.48,height:2})
 platforms.push({axis:'z',cross:'x',side,start:8.2,top:13.4,end:16, width:2.8,height:2.4})
}
for(const side of [1,-1])annexes.push({axis:'x',cross:'z',side,start:10.4,top:6,end:0,width:1.9,height:1.5,deck:true,on:['pont']})
annexes.push({axis:'x',cross:'z',side:1,start:6.4,top:10.2,end:13.7,width:2.9,height:1.9,on:['marche']})
const inPlace=pad=>pad.on?pad.on.includes(layout):layout==='all'||layout===pad.axis
const grounds=()=>(layout in dressing?annexes:platforms).filter(inPlace)
const climb=(pad,x,z)=>((pad.axis==='x'?x:z)*pad.side-pad.start)*(pad.deck?-1:1)
let pose14=null,poses14=[]
function platformAt(x,z,margin=0){
 if(pose14!==layout){pose14=layout;poses14=grounds()}
 for(let i=0;i<poses14.length;i++){
  const pad=poses14[i],u=(pad.axis==='x'?x:z)*pad.side,v=pad.axis==='x'?z:x
  if((pad.deck?u>=0&&u<=pad.start:u>pad.start&&u<=pad.end+margin)&&abs(v)<=pad.width+margin)return pad
 }
 return null
}
let relief=null
function level(x,z){
 if(relief){const r=relief(x,z);if(r!==undefined)return r}
 const pad=platformAt(x,z)
 if(!pad)return 0
 return pad.height*clamp(((pad.axis==='x'?x:z)*pad.side-pad.start)/(pad.top-pad.start))
}
function groundTilt(x,z){
 const pad=platformAt(x,z)
 if(!pad)return [0,0]
 const u=(pad.axis==='x'?x:z)*pad.side;if(pad.deck?u<=pad.top:u>=pad.top)return [0,0]
 const angle=pad.side*Math.atan(pad.height/(pad.top-pad.start))
 return pad.axis==='x'?[0,angle]:[-angle,0]
}
let seed=54236
function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
function skyAndGround(){
 ring(land,0,0,74,53,0x86ad4e,-.04)
 const skyGeo=new T.SphereGeometry(77,48,32),skyColor=[]
 for(let i=0;i<skyGeo.attributes.position.count;i++){
  const f=ease((skyGeo.attributes.position.getY(i)/66+.07)/.6)
  const c=new T.Color(0xdff4ff).lerp(new T.Color(0x3297ed),sqrt(f));skyColor.push(c.r,c.g,c.b)
 }
 skyGeo.setAttribute('color',new T.Float32BufferAttribute(skyColor,3))
 if(!R.software)backdrop.add(new T.Mesh(skyGeo,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false})))
 for(let i=0;i<21;i++){
  const h=(i+.45)*tau/21,p=group(backdrop,40*sin(h),11+(i%3)*2.87,40*cos(h));p.rotation.y=h
  for(let j=-3;j<=3;j++)egg(p,j*1.38,1.08*(rand()-.36)-.3*abs(j),0,1.7+rand(),1.42+rand()*1.5-.27*abs(j),1.7,0xfffcf5,10)
  batch(p);p.children[0].material.userData.sky=true
 }
 const sandGeom=new T.PlaneGeometry(44,44,88,88).rotateX(-PI/2),colors=[]
 const P=sandGeom.attributes.position
 for(let i=0;i<P.count;i++){
  let x=P.getX(i),z=P.getZ(i),r=hypot(x,z)
  let f=.95+.029*sin(x*2+z)*cos(z*2.7)+.049*sin(x*.93-z*1.41)+.041*(rand()-.5)
  f-=.37*ease((r-15.5)/4)+.11*Math.exp(-((r-5.8)**2)/.4)
  f-=.22*ease((abs(x)-5)/5)*ease((3.7-abs(z))/1.2)
  const c=new T.Color(0xe4a460).multiplyScalar(f)
  colors.push(c.r,c.g,c.b)
 }
 sandGeom.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 let groundMat=new T.MeshLambertMaterial({vertexColors:true})
 if(typeof Image!=='undefined'){
  const grain=new T.TextureLoader().load('sable.webp',map=>{
   if(R.software)R.setSand(map.image)
  })
  grain.wrapS=grain.wrapT=T.MirroredRepeatWrapping
  grain.repeat.set(7,7)
  if(!R.software){
   grain.colorSpace=T.SRGBColorSpace
   grain.anisotropy=min(8,R.capabilities.getMaxAnisotropy())
   groundMat.map=grain
   groundMat.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{uContact:airs.uContact,uPlan:airs.uPlan,uCadre:airs.uCadre});shader.vertexShader=assise.vertex(shader.vertexShader);shader.fragmentShader=assise.fragment(shader.fragmentShader)
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
       vec3 grain = texture2D(map,vMapUv).rgb;
       float variation = dot(grain,vec3(.32,.54,.14));
       diffuseColor.rgb *= clamp(.99+1.93*(variation-.452), .52, 1.41);
    `)
   }
  }
 }
 let sand=new T.Mesh(sandGeom,groundMat);sand.userData.sand=true;sand.receiveShadow=true;land.add(sand)
 let mosaic=group(land)
 const ochre=0xac552c,ivory=0xffdb94
 function band(a,b,n,col1,col2,space,y=.014){
  for(let i=0;i<n;i++){
   let h=i*tau/n+space/2
   let arc=mesh(mosaic,'seg'+[a,b,n,space],()=>new T.RingGeometry(a,b,Math.ceil(128/n),1,0,tau/n-space),i%2?col1:col2,0,y,0)
   arc.rotation.set(-PI/2,0,h)
  }
 }
 band(.03,1.1,24,0xc08648,0xca8342,.001)
 band(2.91,3.32,48,0xac532a,0xc3713b,.009)
 band(16.55,17.92,96,0x985434,0xb96a45,.005)
 for(let r of [1.1,2.77,3.43,5.98,16.52,17.96])ring(mosaic,0,0,r,.067,ochre)
 for(let r of [.88,1.2,2.87,3.51,7.89,18.16])ring(mosaic,0,0,r,.052,ivory,.019)
 for(let i=0;i<24;i++){
  const h=i*PI/12,r=i%2?2.16:2.66
  let ray=group(mosaic);ray.rotation.y=h
  panel(ray,[[-.153,.016,1.31],[0,.016,r],[0,.016,1.55]],0xffe6aa)
  panel(ray,[[0,.016,1.55],[0,.016,r],[.153,.016,1.31]],0xbe6538)
  let tip=group(mosaic);tip.rotation.y=h
  for(let f of [-1,1])box(tip,.122*f,.013,3.92,.066,.007,i%2?.54:1.04,i%2?ochre:ivory).rotation.y=-f*(i%2?.5:.23)
  box(tip,0,.021,3.11,.146,.007,.146,ivory).rotation.y=PI/4
  box(tip,0,.016,8.35,.39,.01,.39,ivory).rotation.y=PI/4
  box(tip,0,.016,8.35,.25,.016,.25,ochre).rotation.y=PI/4
 }
 for(let i=0;i<800;i++){
  let h=i*2.4,r=19.73*sqrt(rand()),x=r*sin(h),z=r*cos(h),len=.015+.104*rand()
  panel(mosaic,[[x,.009,z],[x+.013,.009,z+.034],[x+len,.009,z+.02]],i%4?0xcd8c4c:0xffd184)
  if(i<110&&r>4.5){
   let m=group(mosaic,x,.012,z);m.rotation.y=h+rand()
   for(let j=0;j<4;j++)box(m,.14*(j%2),0,j*.3,.097,.005,.14,0xcf9052).rotation.y=j%2?.17:-.17
  }
 }
 batch(mosaic)
}
function sunBadge(p,x,y,z,size,c){
 let badge=group(p,x,y,z);badge.scale.setScalar(size)
 let disk=mesh(badge,'half-sun',()=>new T.CircleGeometry(.425,18,0,PI),c,0,-.32,0);disk.rotation.y=PI
 for(let i=-2;i<=2;i++){
  let ray=group(badge,0,-.32,0);ray.rotation.z=i*.6
  panel(ray,[[-.066,.51,0],[-.144,.86,0],[.143,.86,0],[.066,.51,0]],c)
 }
 return badge
}
const supporters=[],gateLeaves=[],gateIndex=2
const backdrop=group(land)
function animateCrowd(){
 if(!R.software){if(typeof tribunes==='object')tribunes.effacer?.();return}
 for(const {wall,g,phase,flag} of supporters){
  g.visible=wall.visible
  if(!g.visible)continue
  const late=abs(angleDiff(wall.rotation.y,roar.from))/PI*.85,surge=roar.value*clamp((t-roar.at-late)*5),calm=.35+.65*abs(sin(phase*1.7))
  let jump=.028*calm*sin(t*3.3+phase)+(.043*calm+.25*surge)*max(0,sin(t*(5.6+phase%2)+phase))
  g.position.y=jump
  g.rotation.y=wall.rotation.y+.003*sin(t*3+phase)
  if(flag){flag.rotation.z=.27*sin(t*3.4+phase)*(.65+surge);flag.position.y=3.8+.62*ease(roar.banner)*clamp((t-roar.at-late)*4)}
 }
}
function stands(){
 for(let i=0;i<40;i++){
  const h=i*tau/40,p=group(land,21.04*sin(h),0,21.04*cos(h)),color=i%8<4?0x16458b:0xae1924,stone=0xffd69f
  p.rotation.y=h;walls.push(p)
  const passage=i===gateIndex
  if(passage){for(let f of [-1,1])box(p,1.53*f,2.1,0,.46,4.2,.64,0x93513b)}
  else box(p,0,1.3,0,3.54,2.6,.64,0x93513b)
  if(!passage)for(let j=0;j<5;j++)for(let f of [-1,1]){
   let w=1.69+.22*f*(j%2?1:-1)
   box(p,(1.72-w/2)*f,.36+j*.435,-.32,w,.411,.052,[0xd48c59,0xde985d,0xc78251][(j+i+f+6)%3])
  }
  if(!passage)for(let y of [.15,2.36,2.61])box(p,0,y,0,3.58,.18,.95,stone)
  const fans=group(world,p.position.x,0,p.position.z)
  fans.rotation.y=h
  for(let j=passage?2:0;j<3;j++){
   let y=2.8+j*.83,z=.69+j*1.02;box(p,0,y,z,4.2,.84,1.07,0x9d5038)
   for(let k=-2;k<=2;k++){
    let x=k*(.757+j*.035)+.15*(rand()-.5),dy=.24*(rand()-.5),a=Math.floor(rand()*7)
    const c=[0x2364bd,0x95222f,0xf1dfb8,0xeb993d,0x197671,0x9c4333,0x594497][a]
    const skin=[0xbb7049,0x84472e,0xf9be87,0xe9985d][Math.floor(rand()*4)]
    const fan=(j===0||!R.software&&k%2===0)?fans:p
    cyl(fan,x,y+.76+dy,z,.29,.82,c,6,.348)
    egg(fan,x,y+1.39+dy,z-.04,.292,.339,.285,skin,6)
    cyl(fan,x,y+1.61+dy,z-.01,.205,.228,a%2?ink:a===4?0xf9d995:0x64321f,7,.31)
    for(let f of [-1,1]){
     if(j===0||!R.software)box(fan,x+f*.102,y+1.4+dy,z-.305,.045,.061,.025,ink)
     let cheer=rand()<.22
     box(fan,x+.309*f,y+(cheer?1.19:.76)+dy,z-.123,.156,cheer?.74:.53,.164,c).rotation.z=f*(cheer?-.49:.46)
     if(cheer)box(fan,x+.48*f,y+1.54+dy,z-.12,.158,.18,.168,skin)
    }
   }
  }
  batch(fans)
  let flag=null
  if(i%3===1){
   flag=group(fans,-.85,3.8,.18)
   cyl(flag,0,.7,0,.028,1.56,0x542a22,6)
   box(flag,.38,1.24,0,.76,.407,.056,color)
   box(flag,.36,1.24,-.042,.174,.174,.032,gold).rotation.z=PI/4
  }
  supporters.push({wall:p,g:fans,phase:i*2.7,flag})
  box(p,0,5.36,3.86,4.39,2.65,.68,0xe7a065)
  box(p,0,6.7,3.86,4.47,.23,.99,stone)
  for(let k of [-1,0,1])box(p,1.48*k,7.04,3.86,.82,.65,.64,stone)
  box(p,-1.7,1.33,-.38,.35,2.79,.44,stone)
  if(i%10===2){
   if(passage){
    for(let f of [-1,1])box(p,1.52*f,1.94,-.55,.44,3.9,.45,0x8e5030)
    box(p,0,4.3,-.55,3.47,.5,.45,0x8e5030);box(p,0,4.14,1.6,3.4,.2,3.9,0x6d3a28)
   }else{
   box(p,0,1.94,-.55,3.47,3.9,.45,0x8e5030)
   box(p,0,1.39,-.815,2.49,2.81,.1,ink)
   cyl(p,0,2.76,-.81,1.25,.11,ink,18).rotation.x=PI/2
   }
   const hung=passage?group(land,p.position.x,0,p.position.z):null
   if(hung)hung.rotation.y=h
   const leaf=f=>{
    if(!passage)return p
    if(!gateLeaves.some(l=>l.f===f)){const pivot=group(hung,1.21*f,0,-.9);gateLeaves.push({f,pivot,skin:group(pivot,-1.21*f,0,.9)})}
    return gateLeaves.find(l=>l.f===f).skin
   }
   for(let k=-5;k<=5;k++){
    let top=2.75+sqrt(max(0,1.48-(k*.218)**2))
    box(leaf(k<0?-1:1),k*.218,top/2,-.91,.201,top,.09,k%2?0x70381d:0x864221)
   }
   for(let f of [-1,1]){
    const p=leaf(f)
    box(p,.062*f,1.91,-.988,.072,3.78,.086,ink)
    const knob=mesh(p,'knocker',()=>new T.TorusGeometry(.136,.028,6,16),brass,.273*f,1.54,-1.065)
    egg(p,.273*f,1.673,-1.061,.066,.079,.065,gold)
    for(let y of [.44,2.01,2.9])for(let x of [.22,.88,1.09])egg(p,x*f,y,-1.046,.044,.044,.026,brass,8)
   }
   for(let y of [.43,2.01,2.9])for(let f of [-1,1])box(leaf(f),.61*f,y,-.99,1.22,.14,.08,0x483337)
   for(const l of gateLeaves)if(passage)batch(l.skin)
   for(let f of [-1,1])box(p,1.44*f,1.42,-.8,.4,2.94,.76,stone)
   for(let j=-5;j<=5;j++){let v=j*PI/10;box(p,1.46*sin(v),2.75+1.46*cos(v),-.78,.42,.48,.7,stone).rotation.z=-v}
   box(p,0,4.16,-1.12,.79,.79,.119,brass).rotation.z=PI/4
   box(p,0,4.16,-1.19,.67,.67,.07,color).rotation.z=PI/4
   sunBadge(p,0,4.12,-1.234,.49,gold)
  }else if(i%2===0){
   box(p,0,1.83,-.42,1.22,1.53,.085,color);box(p,0,1.12,-.48,1.22,.082,.057,brass)
   panel(p,[[-.61,1.086,-.47],[.61,1.086,-.47],[0,.57,-.47]],color)
   sunBadge(p,0,1.77,-.49,.62,brass)
   for(let f of [-1,1])box(p,f*.54,1.84,-.476,.023,1.44,.05,brass)
  }
  if(passage){}else if(i%4!==0&&i%10!==2){
   for(let k=-2;k<=2;k++){
    let c=k%2?color:i%8<4?0x236bc3:0xdc3225
    box(p,k*.788,6.67,2.35,.802,.12,3.71,c).rotation.x=-.26
    box(p,k*.76,6.08,.56,.779,.28,.126,c)
    panel(p,[[k*.76-.39,5.96,.49],[k*.76+.39,5.96,.49],[k*.76,5.74,.49]],c)
   }
   box(p,0,6.24,.54,3.84,.086,.16,brass)
   for(let f of [-1,1])cyl(p,1.8*f,4.44,.61,.062,3.8,0x723a24,6)
  }else{
   let tall=i%8?10.3:8.1
   cyl(p,0,tall*.5,6,2.01,tall,stone,10)
   for(let y of [tall-2.33,tall-.14])cyl(p,0,y,6,2.24,.26,0xd28148,10)
   for(let j=-1;j<2;j++){
    let window=group(p,0,tall-1.23,6);window.rotation.y=j*.63
    box(window,0,0,-1.96,.44,1,.1,0x5a3750)
   }
   cyl(p,0,tall+1.61,6,.05,3.4,i%8?0xb13c2b:0x2d63a0,10,2.68)
   cyl(p,0,tall+3.89,6,.053,1.71,0x653924,6)
   panel(p,[[0,tall+4.68,6],[1.84,tall+4.33,6],[0,tall+3.84,6]],color)
  }
  if(i%4===2||i%4===1)for(let k=-1;k<=1;k++){
   let x=k*1.12,y=7.27+rand()*1.11
   egg(p,x,y,6.5,1.32,1.19,1.35,[0x81a046,0x668b43,0xe4a023][k+1],8);cyl(p,x,y/2,6.5,.17,y,0x6d4630,6,.3)
  }
  batch(p)
 }
}
function lookouts(){
 for(let pad of platforms.filter(p=>p.axis==='z')){
  const {start,top,end,width:w,height:h,side:s}=pad
  let g=group(land);pad.structure=g;g.rotation.y=s===1?0:PI
  let mid=(end+top)/2,len=end-top,run=top-start,angle=Math.atan(h/run)
  box(g,0,h*.5-.07,mid,2*w,h-.14,len,0x85482b)
  for(let f of [-1,1]){
   for(let z of [top+.09,mid,end-.09])box(g,(w-.015)*f,h/2,z,.135,h,.16,0x583346)
   box(g,0,h*.65,mid+f*(len/2+.011),w*2,.19,.075,0xd99050)
  }
  for(let j=0;j<10;j++)box(g,0,h-.065,top+len*(j+.5)/10,2*w,.13,len/10-.01,j%2?0xce935c:0xdb9d5a)
  for(let i=0;i<16;i++){
   let z=start+run*(i+.5)/16,y=h*(i+.5)/16
   box(g,0,y-.058,z,w*2,.123,hypot(run,h)/16-.011,i%2?0xc78643:0xd89351).rotation.x=-angle
   if(i>0)box(g,0,y/2-.078,z,w*2-.08,y-.09,run/16+.01,0x95512e)
  }
  for(let f of [-1,1]){
   box(g,(w-.102)*f,h/2+.022,(start+top)/2,.115,.076,hypot(run,h),brass).rotation.x=-angle
   box(g,(w-.102)*f,h,mid,.115,.061,len,brass)
  }
  const paint=s>0?0x305da4:0xad2924
  ring(g,0,mid,1.08,.14,paint,h+.012)
  ring(g,0,mid,.86,.036,gold,h+.013)
  for(let i=0;i<8;i++){
   let pt=group(g,0,h+.016,mid);pt.rotation.y=i*PI/4
   panel(pt,[[-.093,0,.37],[0,0,.763],[.093,0,.37]],0xffe6aa)
  }
  batch(g);g.children[0].castShadow=true
 }
}
function horizon(){
 let oldSeed=seed;seed=7841
 for(let sector=0;sector<12;sector++){
  const g=group(backdrop);g.rotation.y=sector*tau/12;g.userData.sector=sector
  for(let layer=0;layer<2;layer++){
   let z=layer?58:45,col=layer?0x889aca:0x91ab9f
   for(let i=-2;i<=2;i++){
    const x=i*z*.132,y=6.4+rand()*11+(layer?5:0),w=6+rand()*9
    let peak=cyl(g,x,y/2-1,z+rand()*4,.45+rand(),y+2,col,7,w);peak.rotation.y=rand()*2;peak.rotation.z=(rand()-.5)*.24
   }
  }
  for(let j=-4;j<=4;j++){
   let x=j*2.35,z=32+rand()*5,y=5+rand()*6.1
   const house=group(g,x,0,z);house.rotation.y=rand()*.45
   const stone=[0xd49b72,0xf5c684,0xe6b380,0xffd49a][j+4&3]
   box(house,0,y/2,0,2.4,y,2.8,stone)
   cyl(house,0,y+.8,0,.07,1.82,j%3?0xab4937:0x385373,4,2.12).rotation.y=PI/4
   for(let f of [-1,1])box(house,.58*f,y-.9,-1.42,.34,.85,.042,0x573349)
  }
  if(sector%3!==1){
   const keep=group(g,2,0,36.4),h=11+4.3*rand()
   cyl(keep,0,h/2,0,2.12,h,0xf1ba80,12,2.5)
   for(let y of [h-2.6,h-.25])cyl(keep,0,y,0,2.37,.39,0xc17a55,12)
   for(let i=-1;i<=1;i++)box(keep,i*1.25,h-1.42,i? -1.72:-2.14,.42,1.49,.18,0x543d56)
   cyl(keep,0,h+2.32,0,.075,4.7,sector%2?0x254678:0xa5392c,12,2.66)
   cyl(keep,0,h+5.25,0,.056,1.45,0x553229,6)
   panel(keep,[[0,h+5.96,0],[1.87,h+5.55,0],[0,h+5.11,0]],0xf8a429)
  }
  batch(g)
 }
 seed=oldSeed
}
function outline(){for(let i=0;i<40;i++){const h=i*tau/40,p=group(land,21.04*sin(h),0,21.04*cos(h));p.rotation.y=h;walls.push(p)}}
function buildArena(){
 if(R.software){skyAndGround();stands();horizon();lookouts()}else outline()
 for(let s of [-1,1]){
  if(R.software)scaffold(s)
  addRack(s*11.54,0,s===1?'sun':'hammer')
  addRack(-s*1.25,s*14.77,s===1?'axe':'spear')
  addRack(s*4.74,s*4.16,s===1?'hammer':'axe')
 }
}
function scaffold(s){
  const stage=group(land);stage.rotation.y=s===1?0:PI
  box(stage,11.85,.94,0,3.7,1.88,4.96,0x874125)
  for(let j=0;j<10;j++)box(stage,10.185+j*.37,1.94,0,.356,.12,4.96,j%2?0xc58546:0xd1904e)
  for(let f of [-1,1]){
  box(stage,11.85,1.81,f*2.445,3.7,.18,.18,brass)
  for(let j=0;j<4;j++)box(stage,10.12+j*1.14,.91,f*2.45,.16,1.86,.13,0x553427)
  }
  for(let j=0;j<14;j++){
  let x=5+5*(j+.5)/14,y=(x-5)*.4
  box(stage,x,y-.06,0,.382,.121,4.96,j%2?0xd89853:0xc27e45).rotation.z=Math.atan(.4)
  if(j>0)box(stage,x,y/2-.09,0,.36,y-.09,4.89,0x8b512e)
  }
  for(let f of [-1,1])box(stage,7.5,1.033,2.38*f,5.38,.092,.127,brass).rotation.z=Math.atan(.4)
  platforms.find(p=>p.axis==='x'&&p.side===s).structure=stage
  batch(stage);stage.children[0].castShadow=true
}
//@@ knight.js
'use strict'
const vif14={on:true}
const pas14={d:1/60},part14=(f,d=pas14.d)=>1-Math.pow(1-f,d*120)
const coupe14=()=>roam?.active||ended?1/45:1/90
const ecart14=()=>min(.08,.045*120*pas14.d)
const armoire13={L:new Map(),max:5,
 cle:(S,m)=>[S,m.main,m.second,m.hem,m.motif,JSON.stringify(m.bord??null),m.doublure??'',m.art?.clef||m.art?.join?.('')||'',m.or??''].join('|'),
 garder(S,m,data){if(S<512)return;const k=this.cle(S,m);this.L.delete(k);this.L.set(k,data);while(this.L.size>this.max)this.L.delete(this.L.keys().next().value)},
 metier(look,camp){const c=look?wares.cape.items[look.cape]||wares.cape.items[starter.cape]:null,B=look&&blasons[look.blason]||blasons.croix,id=look&&wares.cape.items[look.cape]?look.cape:starter.cape;return c?{main:c.main,second:c.second??c.main,hem:c.hem,motif:c.motif??'uni',bord:c.bord||(typeof bordures==='object'?bordures[id]:null)||null,doublure:c.doublure,art:B.art,or:B.color}:{main:camp,second:camp,hem:gold,motif:'uni',bord:null,doublure:undefined,art:B.art,or:B.color}},
 *tisser(look,camp){const S=512,m=this.metier(look,camp);if(this.L.has(this.cle(S,m)))return;const d=new Uint8Array(S*S*4);yield* tisser(S,m,d);this.garder(S,m,d)}}
function makeCape(parent,color,light=0){
 const riche=!R.software&&light!==2&&typeof tisser==='function',cloth=group(parent,0,.59,.305),nx=22,ny=22,idx=[],colors=[],nb=(nx+1)*(ny+1),cordon=riche?cordon9(nx,ny):null
 const geom=new T.BufferGeometry(),positions=new T.BufferAttribute(new Float32Array(3*(nb+(cordon?cordon.n:0))),3)
 const logo=[],tri=[]
 function tile(x,y,w,h){
  for(let a=x;a<x+w;a++)for(let b=y;b<y+h;b++){
   let k=logo.length;logo.push([a,b],[a+1,b],[a,b+1],[a+1,b+1]);tri.push(k,k+2,k+1,k+1,k+2,k+3)
  }
 }
 tile(10,6,2,7);tile(7,8,3,2);tile(12,8,3,2);tile(9,12,1,1);tile(12,12,1,1)
 const badge=new T.BufferGeometry();let pts
 const stitch=()=>{pts=new T.BufferAttribute(new Float32Array(logo.length*3),3);badge.setAttribute('position',pts);badge.setIndex([...tri])}
 stitch()
 const patch=new T.Mesh(badge,new T.MeshBasicMaterial({side:T.DoubleSide,color:0xffcb53}))
 patch.frustumCulled=false;cloth.add(patch)
 cloth.emblem=(art,color)=>{
  if(riche){metierDe.art=art;metierDe.or=color;vouloir();return}
  logo.length=tri.length=0
  art.forEach((row,y)=>[...row].forEach((c,x)=>{if(c==='#')tile(6+x,5+y,1,1)}))
  badge.dispose();stitch();patch.material.color.setHex(color)
  logo.forEach(([i,j],k)=>{const n=j*(nx+1)+i;pts.setXYZ(k,positions.getX(n),positions.getY(n),positions.getZ(n)+.006)})
 }
 const strips=Array.from({length:ny+1},()=>({x:0,z:0,dx:0,dz:0}))
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
  const a=j*(nx+1)+i,b=a+nx+1
  if(j<ny&&i<nx)idx.push(a,b,a+1,a+1,b,b+1)
  let c=new T.Color(riche?0xffffff:(i===1||i===nx-1||j===ny-1)?gold:color)
  c.multiplyScalar(.78+.14*cos((i-11)*PI/3)+.2*j/ny);colors.push(c.r,c.g,c.b)
 }
 const pan=idx.length;if(cordon){idx.push(...cordon.idx);for(let i=0;i<cordon.n;i++)colors.push(1,1,1)}
 geom.setIndex(idx);geom.setAttribute('position',positions);geom.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 let metierDe={main:color,second:color,hem:gold,motif:'uni',bord:null,doublure:undefined,art:null,or:null},tissu=null,sale=null,petite=null
 const meme=o=>!!o&&Object.keys(metierDe).every(k=>o[k]===metierDe[k]),vouloir=()=>{
  if(cloth.vif){cloth.aTisser=true;return}
  if(cloth.unie!==metierDe.main&&petite?.vue)cloth.unie=metierDe.main
  if(cloth.unie!==metierDe.main){const c=cloth.unie=metierDe.main;new Uint32Array(tissu.image.data.buffer).fill((70<<24|(c&255)<<16|c&65280|c>>16&255)>>>0);tissu.needsUpdate=true;cloth.tissee=cloth.ouvrage=null}
  if(!cloth.ouvrage&&meme(cloth.tissee)){cloth.aTisser=false;if(petite?.vue){cloth.toile.map=cloth.toile.bumpMap=tissu;petite.vue=false}return}
  if(!light&&metierDe.art){const d=armoire13.L.get(armoire13.cle(tissu.image.width,metierDe));if(d){tissu.image.data.set(d);tissu.needsUpdate=true;cloth.ouvrage=null;cloth.tissee={...metierDe};cloth.aTisser=false;lustrer();if(petite?.vue){cloth.toile.map=cloth.toile.bumpMap=tissu;petite.vue=false}return}}
  if(cloth.ouvrage&&!meme(cloth.enCours))cloth.ouvrage=null;cloth.aTisser=true
 }
 if(riche){
  const S=light?256:512,uv=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)uv.push(i/nx,j/ny*metier.haut);uv.push(...cordon.uv);geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geom.setAttribute('sale',sale=new T.BufferAttribute(new Float32Array(2*(nb+cordon.n)),2));geom.setAttribute('normal',new T.BufferAttribute(new Float32Array(3*(nb+cordon.n)),3))
  tissu=new T.DataTexture(new Uint8Array(S*S*4),S,S,T.RGBAFormat);Object.assign(tissu,{colorSpace:T.SRGBColorSpace,magFilter:T.LinearFilter,minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true,anisotropy:4});patch.visible=false
  cloth.toile=drap9(tissu);vouloir()
  cloth.salir=(sang,terre)=>{const A=sale.array,h=n=>{const x=sin(n*127.1+31)*43758.5;return x-Math.floor(x)},L=[];for(let k=0;k<7;k++)L.push([h(k)*.86+.07,h(k+20)*.86+.1,.1+.12*h(k+40)]);const n=sang*7
   for(let q=0;q<nb+cordon.n;q++){const g=q<nb?q:cordon.noeuds[(q-nb)/cordon.K|0][0],u=g%(nx+1)/nx,v=(g/(nx+1)|0)/ny;let s=0;for(let k=0;k<7;k++){const f=clamp(n-k);if(f)s=max(s,f*clamp(1.25-hypot(u-L[k][0],(v-L[k][1])*1.2)/L[k][2]))}A[q*2]=s;A[q*2+1]=clamp(terre*1.5*(v*1.3-.22))}
   sale.needsUpdate=true}
 }
 const lustrer=()=>{const u=cloth.toile.userData.u,m=metierDe;u.uFil.value.setHex(m.bord?.fil??m.hem);u.uDoublure.value.setHex(m.doublure??(m.second!==m.main?m.second:fondre(m.main,luisance9(m.main)>.6?0x8a6a4a:0xffffff,.22)))},poserToile=x=>{if(cloth.toile.map!==x)cloth.toile.map=cloth.toile.bumpMap=x}
 const essayer=()=>{
  if(!petite){const n=tissu.image.width/2,x=new T.DataTexture(new Uint8Array(n*n*4),n,n,T.RGBAFormat);Object.assign(x,{colorSpace:T.SRGBColorSpace,magFilter:T.LinearFilter,minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true,anisotropy:4});petite={x,g:null,de:null,vue:false}}
  if(!petite.g){if(meme(petite.de)&&petite.vue)return;petite.de={...metierDe};petite.g=tisser(petite.x.image.width,petite.de,petite.x.image.data)}
  const de=performance.now();while(!petite.g.next().done)if(performance.now()-de>7)return
  petite.g=null;petite.vue=true;petite.x.needsUpdate=true;poserToile(petite.x);lustrer()}
 const tissage=tout=>{
  if(cloth.vif&&!tout){essayer();return}
  if(!cloth.ouvrage){cloth.tissee=null;cloth.ouvrage=tisser(tissu.image.width,cloth.enCours={...metierDe},tissu.image.data)}
  const de=performance.now();while(!cloth.ouvrage.next().done)if(!tout&&performance.now()-de>4)return
  cloth.ouvrage=null;cloth.aTisser=false;cloth.tissee=cloth.enCours;tissu.needsUpdate=true;lustrer();if(!light&&metierDe.art)armoire13.garder(tissu.image.width,cloth.tissee,tissu.image.data.slice())
  if(petite?.vue){poserToile(tissu);petite.vue=false;petite.g=null;petite.x.dispose()}
 }
 cloth.essai=oui=>{if(!riche||!!cloth.vif===!!oui)return;cloth.vif=!!oui;if(oui)cloth.aTisser=true;else{if(petite)petite.g=null;vouloir()}}
 cloth.dye=(main,second,hem,motif='uni',bord=null,doublure=undefined)=>{
  if(riche){Object.assign(metierDe,{main,second,hem,motif,bord,doublure});vouloir();return}
  const c=new T.Color(),K=geom.attributes.color
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
   const edge=i===1||i===nx-1||j===ny-1
   const other=motif==='parti'?i>nx/2:motif==='raies'?(i>>2)%2:motif==='damier'?((i/4.4|0)+(j/4.4|0))%2:motif==='pointe'?j>ny*.62-abs(i-nx/2)*.5:motif==='semis'?i%4===2&&j%4===2:motif==='rayons'?(floor((atan2(i-nx/2,ny+2-j)+PI)*7.4)&1):motif==='losange'?(floor((i+j)/3.7)+floor((i-j+40)/3.7))&1:false
   c.setHex(edge?hem:other?second:main).multiplyScalar(.78+.14*cos((i-11)*PI/3)+.2*j/ny)
   K.setXYZ(j*(nx+1)+i,c.r,c.g,c.b)
  }
  K.needsUpdate=true
 }
 let mat=riche?cloth.toile:new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 let sheet=obj(cloth,new T.Mesh(geom,mat),0,0,0);sheet.frustumCulled=false
 const whole=geom.index.array.slice();cloth.torn=0
 cloth.tear=k=>{
  if(cloth.torn===k)return;cloth.torn=k;const I=geom.index.array,chance=n=>{const x=sin(n*78.233+11)*4375.5;return x-Math.floor(x)};I.set(whole)
  const bas=riche?cloth.toile.userData.u:null,mort=new Set();if(bas){bas.uLoque.value=k;bas.uBas.value.fill(0)}
  if(k>0)for(let i=0;i<nx;i++){
   const strip=chance((i/3|0)+3),own=chance(i+40),slit=i===4||i===18?16*k:0,parti=min(i>5&&i<16?ny-16:14,max(slit,k*(1.5+11*strip+4*own))),deep=Math.round(parti)
   for(let r=0;r<deep;r++)mort.add((ny-1-r)*nx+i)
   if(bas){bas.uBas.value[i]=parti;for(let r=0;r<floor(parti)-2;r++){const at=6*((ny-1-r)*nx+i);for(let c=0;c<6;c++)I[at+c]=0}}
   else for(let r=0;r<deep;r++){const at=6*((ny-1-r)*nx+i),edge=r===deep-1;for(let c=edge&&own>.5?3:0;c<(edge&&own<=.5?3:6);c++)I[at+c]=0}
  }
  if(cordon)for(let r=0;r<cordon.carreau.length;r++)if(mort.has(cordon.carreau[r]))I.fill(0,pan+r*(cordon.K-1)*6,pan+(r+1)*(cordon.K-1)*6)
  geom.index.needsUpdate=true
 }
 cloth.reset=()=>strips.forEach(s=>s.x=s.z=s.dx=s.dz=0)
 let last=false,clock=0,lean=0,fall=0
 cloth.pose=(d,speed,lateral,quand,penche,chute,turn)=>{
  last=true;clock=quand;lean=penche;fall=chute
  const targetX=clamp(-lateral*.3-turn*.035,-.44,.44),targetZ=clamp(speed+.45*lean,0,1.3),fin=coupe14()
  while(d>.00001){const h=min(fin,d),amorti=Math.exp(-h*19);d-=h
   for(let j=0;j<=ny;j++){
    const s=strips[j],k=strips[max(0,j-3)],spring=370-195*(j/ny)
    s.dx+=(mix(targetX,k.x,.43)-s.x)*h*spring;s.dx*=amorti;s.x+=s.dx*h
    s.dz+=(mix(targetZ,k.z,.41)-s.z)*h*spring;s.dz*=amorti;s.z+=s.dz*h
   }
  }
 }
 cloth.flush=tout=>{
  if(riche&&cloth.aTisser&&(tout||typeof aisance!=='object'||aisance.place?.(cloth)!==false))tissage(tout)
  if(!last)return
  const P=positions.array;last=false;let m9=null;if(fall>.02){cloth.updateWorldMatrix(true,false);m9=cloth.matrixWorld.elements;if(m9[9]>-.15)m9=null}
  const C14=trame14,sj=garde14
  for(let j=0,n=0;j<=ny;j++){
   const v=j/ny,s=strips[j],sz=s.z,large=.32+.168*v+.07*v*sz,cote=v*v*(s.x+.038*sin(3*clock-4*v)),fond=.044+v*(.174+.46*sz+.05*lean),pli=.032+v*.039,garde=sj[j],sol=.16+.15*v,sA=sin(clock*6-v*6),cA=cos(clock*6-v*6),haut=v*v*.233*sz,vague=v*v*.049*(.31+sz),houle=.066*v*(.23+sz)
   for(let i=0,k=0;i<=nx;i++,n+=3,k+=6){
    const u=C14[k],q=C14[k+5],wave=sA*C14[k+2]+cA*C14[k+1],y=.25*wave,y2=y*y,fold=C14[k+4]*(1-y2*(.5-y2*(1/24-y2/720)))-C14[k+3]*y*(1-y2*(1/6-y2*(1/120-y2/5040)))
    P[n]=u*large+cote
    P[n+1]=-v*(.972-q*(.114/.092)+.035*fold)+haut+vague*wave
    const z=fond+pli*fold+houle*wave-q+.063,z1=fall?mix(z,sol,fall):z,z0=garde-q;P[n+2]=z0>z1?z0:z1;if(m9)P[n+2]=min(P[n+2],((cloth.sol||0)+.03+.012*v-m9[13]-m9[1]*P[n]-m9[5]*P[n+1])/m9[9])
   }
  }
  cloth.coucher?.(P,nx,ny);positions.needsUpdate=true;if(vif14.on&&!cloth.torn&&geom.attributes.normal)lisserToile14(geom,nx,ny);else lisser(geom,pan,nb)
  if(cordon){
   const {K,noeuds,rayon}=cordon,N=geom.attributes.normal.array,F=noeuds.length,tour14=cordon.tour14??=Float64Array.from({length:K*2},(_,i)=>i%2?sin((i>>1)/(K-1)*tau):cos((i>>1)/(K-1)*tau))
   for(let r=0;r<F;r++){
    const c=noeuds[r][0]*3,e=noeuds[r][1]*3,g=noeuds[max(0,r-1)][0]*3,h=noeuds[min(F-1,r+1)][0]*3
    let tx=P[h]-P[g],ty=P[h+1]-P[g+1],tz=P[h+2]-P[g+2],bx=P[c]-P[e],by=P[c+1]-P[e+1],bz=P[c+2]-P[e+2],q=1/(sqrt(tx*tx+ty*ty+tz*tz)||1);tx*=q;ty*=q;tz*=q
    q=bx*tx+by*ty+bz*tz;bx-=q*tx;by-=q*ty;bz-=q*tz;q=1/(sqrt(bx*bx+by*by+bz*bz)||1);bx*=q;by*=q;bz*=q
    const nx9=ty*bz-tz*by,ny9=tz*bx-tx*bz,nz9=tx*by-ty*bx
    for(let k=0;k<K;k++){const co=tour14[k*2],si=tour14[k*2+1],o=(nb+r*K+k)*3,X=co*bx+si*nx9,Y=co*by+si*ny9,Z=co*bz+si*nz9;P[o]=P[c]+rayon*X;P[o+1]=P[c+1]+rayon*Y;P[o+2]=P[c+2]+rayon*Z;N[o]=X;N[o+1]=Y;N[o+2]=Z}
   }
  }
  if(riche)return
  const Q=pts.array;for(let k=0;k<logo.length;k++){const l=logo[k],n=(l[1]*(nx+1)+l[0])*3;Q[k*3]=P[n];Q[k*3+1]=P[n+1];Q[k*3+2]=P[n+2]+.006}
  pts.needsUpdate=true
 }
 return cloth
}
const trame14=new Float64Array(23*6),garde14=new Float64Array(23)
for(let i=0;i<23;i++){const u=i/22*2-1,k=i*6,v=i/22;trame14[k]=u;trame14[k+1]=sin(u*1.35);trame14[k+2]=cos(u*1.35);trame14[k+3]=sin(3*PI*u);trame14[k+4]=cos(3*PI*u);trame14[k+5]=.092*u*u;garde14[i]=.118+.095*ease(v/.46)+.115*ease((v-.46)/.33)}
const pentes14=new Float64Array(3*23*23)
function lisserToile14(g,nx,ny){
 const P=g.attributes.position.array,N=g.attributes.normal.array,S=pentes14,L=(nx+1)*3,nn=L*(ny+1);S.fill(0)
 for(let j=0;j<ny;j++){
  let a=j*L,b=a+L
  for(let i=0;i<nx;i++,a+=3,b+=3){
   const x=P[b],y=P[b+1],z=P[b+2],ax=P[a]-x,ay=P[a+1]-y,az=P[a+2]-z,bx=P[a+3]-x,by=P[a+4]-y,bz=P[a+5]-z,cx=P[b+3]-x,cy=P[b+4]-y,cz=P[b+5]-z
   const p=by*az-bz*ay,q=bz*ax-bx*az,r=bx*ay-by*ax,p2=cy*bz-cz*by,q2=cz*bx-cx*bz,r2=cx*by-cy*bx,p3=p+p2,q3=q+q2,r3=r+r2
   S[a]+=p;S[a+1]+=q;S[a+2]+=r;S[a+3]+=p3;S[a+4]+=q3;S[a+5]+=r3;S[b]+=p3;S[b+1]+=q3;S[b+2]+=r3;S[b+3]+=p2;S[b+4]+=q2;S[b+5]+=r2
  }
 }
 for(let i=0;i<nn;i+=3){const x=S[i],y=S[i+1],z=S[i+2],s=1/(sqrt(x*x+y*y+z*z)||1);N[i]=x*s;N[i+1]=y*s;N[i+2]=z*s}
 g.attributes.normal.needsUpdate=true
}
function lisser(g,fin,sommets){
 if(!g.attributes.normal||!g.index){g.computeVertexNormals();return}
 const P=g.attributes.position.array,N=g.attributes.normal.array,I=g.index.array,ni=fin??I.length,nn=(sommets??N.length/3)*3;N.fill(0,0,nn)
 for(let t=0;t<ni;t+=3){
  const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3;if(a===b&&b===c)continue
  const x=P[b],y=P[b+1],z=P[b+2],ux=P[c]-x,uy=P[c+1]-y,uz=P[c+2]-z,vx=P[a]-x,vy=P[a+1]-y,vz=P[a+2]-z,p=uy*vz-uz*vy,q=uz*vx-ux*vz,r=ux*vy-uy*vx
  N[a]+=p;N[a+1]+=q;N[a+2]+=r;N[b]+=p;N[b+1]+=q;N[b+2]+=r;N[c]+=p;N[c+1]+=q;N[c+2]+=r
 }
 for(let i=0;i<nn;i+=3){const x=N[i],y=N[i+1],z=N[i+2],s=1/(sqrt(x*x+y*y+z*z)||1);N[i]=x*s;N[i+1]=y*s;N[i+2]=z*s}
 g.attributes.normal.needsUpdate=true
}
const fused=new Map()
function fuse(p,key){
 let parts=fused.get(key)
 if(!parts){
  const sets=new Map();p.updateWorldMatrix(true,true);const inv=p.matrixWorld.clone().invert()
  const collect=o=>{
   if(o.userData.loose)return
   if(o.isMesh){
    if(!sets.has(o.material))sets.set(o.material,{v:[],n:[],i:[]})
    const s=sets.get(o.material),g=o.geometry.clone().applyMatrix4(inv.clone().multiply(o.matrixWorld)),off=s.v.length/3
    for(const x of g.attributes.position.array)s.v.push(x)
    for(const x of g.attributes.normal.array)s.n.push(x)
    if(g.index)for(const x of g.index.array)s.i.push(x+off)
    else for(let x=0;x<g.attributes.position.count;x++)s.i.push(x+off)
    g.dispose()
   }
   o.children.forEach(collect)
  }
  p.children.forEach(collect)
  parts=[...sets].map(([mat,s])=>{
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(s.v,3));g.setAttribute('normal',new T.Float32BufferAttribute(s.n,3))
   g.setIndex(s.i);g.computeBoundingSphere();return [g,mat]
  })
  fused.set(key,parts)
 }
 for(const o of [...p.children])if(!o.userData.loose)p.remove(o)
 for(const [g,mat] of parts)p.add(new T.Mesh(g,mat))
}
const weaponStats={
 hands:{name:'Poings',damage:6,reach:1.98,duration:.474,force:3.3,stagger:1},
 sword:{name:'Épée',damage:10,reach:2.26,duration:.56,force:3.65,stagger:1},
 sun:{name:'Lame solaire',damage:14,reach:2.26,duration:.57,force:4.83,stagger:2},
 spear:{name:'Lance',damage:9,reach:2.97,duration:.6,force:4.55,stagger:1},
 axe:{name:'Hache',damage:13,reach:2.2,duration:.71,force:6,stagger:2},
 hammer:{name:'Marteau',damage:16,reach:2.13,duration:.86,force:8.25,stagger:3}
}
const armoury={plates:[],cloak:suitMaterial()}
for(const [k,v] of Object.entries({...suitRoles,metal:[steel,1],trim:[0x4c5d82,1],cloth:0xb52422,lining:0xf0d9a0,plumeA:0xd82517,plumeB:0xff6829}))dyeSuit(armoury,{[k]:v})
function weaponModel(parent,type,owner=armoury,plusTard=false){
 const w=group(parent),f=facon9(owner,type),cle='arme'+type+(f&&'-'+f);if(plusTard&&!R.software){const m=new T.Mesh(creuse9,owner.hard);m.userData.suit=true;w.add(m)}else{plate(owner,w,cle,()=>forgeWeapon(type,f));w.userData.forme=cle}w.edge=group(w);return w
}
function equip(p,type){
 p.weapon=type;p.upgraded=type==='sun';p.armed=type!=='hands'
 for(let [key,m] of Object.entries(p.weapons))m.visible=type===key
}
const lying={sword:[.108,-.066,.528],sun:[.089,-.044,.554],spear:[.061,.004,.815],axe:[.064,.019,.428],hammer:[.126,.142,.355]}
const layDown=(m,type)=>{const g=m.children[0]?.geometry,[y,tilt,mid]=g?g.userData.couche??=couchage9(g):lying[type];m.position.set(0,y,mid);m.rotation.set(tilt,0,0)}
function rackDisplay(pad,type,owner=armoury){
 if(pad.model)pad.blade.remove(pad.model)
 pad.type=type;pad.model=null
 if(type!=='hands'){const own=R.software?armoury:owner,m=(pad.stock??={})[type+facon9(own,type)+(own.root?.id||'')]??=weaponModel(pad.blade,type,own);pad.model=m;pad.blade.add(m);layDown(m,type)}
 pad.root.visible=!!pad.model
}
function groundMark(root){
 const s=shade(root,.62,.34);s.scale.set(.2,1.02,1);s.position.y=.024;ring(root,0,0,.86,.022,0xffdc70,.03)
}
function addRack(x,z,type){
 const floor=level(x,z),root=group(world,x,floor,z),blade=group(root)
 groundMark(root);blade.userData.loose=true;fuse(root,'rack');blade.rotation.y=root.rotation.y=0
 const pad={x,z,floor,root,blade,initial:type,ready:0}
 root.rotation.y=pad.turn=(x*1.7+z*2.9)%tau
 rackDisplay(pad,type);plinths.push(pad)
}
const birth={[blue]:{metal:steel,trim:0x4c5d82,cloth:blue,lining:0x3f6fd8,plumeA:0x285ce1,plumeB:blue},[red]:{metal:bronze,trim:0x773919,cloth:red,lining:0xe2563a,plumeA:0xd82517,plumeB:0xf0a03c}}
function fighter(team,light=false){
 const root=group(world);root.userData.vivant=true;const rig=group(root,0,.68),pivot=group(rig,0,-.68),body=group(pivot,0,.675),isBlue=team===blue
 const skin=isBlue?0x9a5430:0xc57a49
 const head=group(body,0,.943),legs=[],hands=[],swap=[],bones=[body]
 const shadow=group(world),contact=shade(shadow,.594,.36)
 const drop=shade(shadow,.76,.19);drop.position.set(.32,.021,-.245);drop.scale.set(.91,.55,1);drop.rotation.z=.62;drop.visible=R.software
 ring(shadow,0,0,.81,.032,team,.036)
 const shorts=group(body),skinMat=material(skin)
 egg(shorts,0,.318,0,.39,.39,.298,skin)
 cyl(shorts,0,.061,0,.368,.265,team,24,.392);cyl(shorts,0,.175,0,.371,.056,0xf6e6c4,24)
 for(let f of [-1,1])cyl(shorts,.209*f,-.055,0,.19,.185,team)
 shorts.visible=false
 const cape=makeCape(body,team,light),plume=group(head,0,.51,0)
 for(let f of [-1,1]){
  let leg=group(pivot,.222*f,0,0),thigh=cyl(leg,0,0,0,.135,1,skin),shin=cyl(leg,0,0,0,.128,1,skin,16,.146),knee=egg(leg,0,0,0,.148,.135,.148,skin),foot=group(leg)
  let shoe=egg(foot,0,-.01,-.056,.168,.126,.216,skin)
  let shoulder=group(body,.435*f,.47,0),hand=group(body),elbow=egg(body,0,0,0,.133,.137,.138,skin)
  let upper=cyl(body,0,0,0,.128,1,skin),fore=cyl(body,0,0,0,.13,1,skin,18,.116)
  const ball=egg(shoulder,0,0,0,.205,.183,.22,skin),fist=egg(hand,0,0,0,.147,.147,.157,skin);swap.push(thigh,shin,knee,shoe,ball,upper,fore,elbow,fist)
  legs.push({leg,thigh,shin,knee,foot,f,skin:[thigh,shin,knee,shoe],b:{thigh:group(leg),knee:group(leg),shin:group(leg)}})
  hands.push({f,shoulder,hand,elbow,upper,fore,skin:[ball,upper,fore,elbow,fist],b:{upper:group(body),elbow:group(body),fore:group(body),fist:group(body)}})
 }
 const both=(list,k)=>list.map(o=>o.b[k])
 bones.push(...hands.map(o=>o.shoulder),...both(hands,'upper'),...both(hands,'elbow'),...both(hands,'fore'),...both(hands,'fist'),...both(legs,'thigh'),...both(legs,'knee'),...both(legs,'shin'),...legs.map(o=>o.foot))
 const sword=group(hands[1].hand),shield=group(hands[0].hand,0,0,-.129),p={root,body,head,plume,shield,light}
 donArmor(p,bones);openEyes(p)
 dyeSuit(p,birth[team])
 don(p,'heaume',head,'heaume-rond',()=>forgeHead('rond'));don(p,'ecu',shield,'ecu-rond',()=>forgeShield('rond'))
 const crest=isBlue?'panache':'eventail';don(p,'cimier',plume,'cimier-'+crest,()=>forgeCrest(crest))
 const weapons={}
 for(let type of Object.keys(weaponStats))if(type!=='hands'){
  const model=weaponModel(sword,type,p,light&&type!=='sword');weapons[type]=model;model.visible=type==='sword'
 }
 const blade=weapons.sword.edge
 const sheath=weaponHilt(body,p)
 const face=group(body,0,.92,0)
 egg(face,0,.045,0,.405,.45,.405,skin,26)
 egg(face,0,.27,.036,.425,.26,.401,ink,22)
 for(let f of [-1,1]){
  egg(face,.14*f,.017,-.378,.037,.048,.012,ink)
  box(face,.143*f,.102,-.377,.119,.03,.017,ink).rotation.z=.22*f
 }
 cyl(face,0,.209,0,.427,.088,team,32,.417)
 if(!R.software)fuse(face,'visage'+skin+team)
 face.visible=false
 if(!R.software)root.traverse(m=>{if(m.isMesh&&!m.userData.bare)m.castShadow=true})
 const accents=makeAccents()
 const signal=group(shadow)
 for(let i=0;i<2;i++){
  const band=ring(signal,0,0,1.04+.186*i,.065,0xffce33,.057)
  band.material=new T.MeshBasicMaterial({color:i?0xff8024:0xfff49b,side:T.DoubleSide})
 }
 const lamp=new T.PointLight(0xffad33,0,3.8);root.add(lamp);lamp.position.set(0,1,-1.03)
 accents.signal=signal;accents.lamp=lamp
 const bare=egg(body,0,.044,0,.343,.215,.279,skin)
 return wear(Object.assign(p,{legs,hands,cape,sword,blade,weapons,sheath,weapon:'sword',team,rig,shorts,skinMat,swap,bare,face,shadow,contact,accents,outfit:'armure',armed:true,gear:true,upgraded:false}),'armure',true)
}
function weaponHilt(body,p){
 const g=group(body,-.4,.045,.1);g.rotation.set(-.62,0,-.2);plate(p,g,'poignee',()=>poignee9(''));return g
}
function wear(p,kind,armed){
 let suit=kind==='armure'
 p.outfit=kind;p.gear=p.armed=armed;showSuit(p,suit);p.cape.visible=p.head.visible=suit
 p.shorts.visible=p.face.visible=!suit;p.bare.visible=kind==='nu'
 p.shorts.children.forEach((m,i)=>m.visible=i===0||kind==='short')
 for(let m of p.swap)m.visible=!suit
 return p
}
const fx3=V(),fy3=V(),fz3=V(),basis3=new T.Matrix4()
function frame3(m,a,b,pole,at=.5,rigid=false){
 fy3.copy(a).sub(b);const L=fy3.length()||.001;fy3.divideScalar(L)
 fz3.copy(pole).addScaledVector(fy3,-pole.dot(fy3));if(fz3.lengthSq()<1e-4)fz3.set(0,fy3.z<0?-1:1,0).addScaledVector(fy3,-fy3.y*(fy3.z<0?-1:1))
 fz3.normalize().negate();fx3.crossVectors(fy3,fz3);m.quaternion.setFromRotationMatrix(basis3.makeBasis(fx3,fy3,fz3));m.position.copy(a).lerp(b,at);m.scale.y=rigid?1:L/.34
}
function ferrer13(b,A,e,main,pli){frame3(b.upper,A,e,pli);frame3(b.fore,e,main,pli);frame3(b.fist,e,main,pli,1,true);frame3(b.elbow,A,main,pli,.5,true);b.elbow.position.copy(e)}
function jamber13(p,l,hanche,genou,pied,pli){if(p.outfit!=='armure'||l.nu||p.enBraies||p.shorts.visible){
  bone(l.thigh,hanche,genou);bone(l.shin,genou,pied)}frame3(l.b.thigh,hanche,genou,pli);frame3(l.b.shin,genou,pied,pli);frame3(l.b.knee,hanche,pied,pli,.5,true);l.b.knee.position.copy(genou)}
function bone(m,a,b){
 const v=pli14.os.copy(b).sub(a);m.position.copy(a).lerp(b,.5);m.scale.y=v.length();m.quaternion.setFromUnitVectors(up,v.normalize())
}
const pli14={os:V(),A:V(),B:V(),hanche:V(),pied:V(),axe:V(),sens:V(),milieu:V(),bras:V(),dehors:V(),coude:V()}
const vers14=(m,x,y,z,k)=>{m.x+=(x-m.x)*k;m.y+=(y-m.y)*k;m.z+=(z-m.z)*k}
function gait(p,d,X,Z,height,flop){
 const legs=p.legs,travel=hypot(X,Z)
 const velX=X/d*(1-flop),velZ=Z/d*(1-flop),vel=hypot(velX,velZ)
 let local=angleDiff(atan2(-velX,-velZ),p.h)
 if(abs(local)>1.65)local=angleDiff(local,PI)
 let turnTo=clamp(local,-1.08,1.08)*ease(vel/2.5)*(1-flop)
 p.pelvis=mix(p.pelvis,turnTo,1-Math.exp(-d*13))
 const heading=p.h+p.pelvis,cs=cos(heading),sn=sin(heading)
 let cross=abs(sin(local-p.pelvis))
 const stepTime=clamp((.57-.14*cross)/max(vel,1),.087,.237)
 const lone=p.corps?.jambe||0,feet=p.feet;p.bond=0
 let swing=null,worst=null,error=.066;for(let i=0;i<legs.length;i++)if(legs[i].swing){swing=legs[i];break}
 const cp=cos(p.pelvis),sp=sin(p.pelvis)
 for(let i=0;i<legs.length;i++){
  const l=legs[i]
  l.leg.rotation.y=p.pelvis
  l.leg.position.set(cp*l.f*.222,0,-sp*l.f*.222)
  const lx=l.f*(lone?.075:.252)+(feet?feet[l.f<0?0:2]:0),lz=l.f*.044+(feet?feet[l.f<0?1:3]:0)
  l.homeX=p.x+cs*lx+sn*lz;l.homeZ=p.z-sn*lx+cs*lz
  if(lone===l.f){l.px=l.homeX;l.pz=l.homeZ;l.heading=heading;if(l.swing){l.swing=null;swing=null}continue}
  if(l.px==null||travel>.35||flop>.05){l.px=l.homeX;l.pz=l.homeZ;l.heading=heading;l.swing=null;swing=null}
  let err=hypot(l.px-l.homeX,l.pz-l.homeZ)+.106*abs(angleDiff(l.heading,heading))
  if(err>error){error=err;worst=l}
 }
 if(!swing&&worst){
  let l=worst
  if(!lone&&vel>.3&&p.lastLeg===l.f)l=legs[0].f!==p.lastLeg?legs[0]:legs[1]
  let start=p.lastLeg===0||t-p.lastStep>.304
  p.lastLeg=l.f;p.lastStep=t
  l.swing={time:0,x:l.px,z:l.pz,h:l.heading,duration:stepTime*(lone?1.35:start?.58:1)}
 }
 const pente=groundTilt(p.x,p.z),gx=pente[0],gz=pente[1]
 for(let i=0;i<legs.length;i++){
  const l=legs[i],{thigh,knee,foot,f}=l
  let rise=0,tilt=0
  if(l.swing){
   let s=l.swing;s.time+=d
   let u=min(1,s.time/s.duration),fade=ease(u),ahead=min(.307,vel*stepTime*.504)/max(.001,vel)
   l.px=mix(s.x,l.homeX+velX*ahead,fade);l.pz=mix(s.z,l.homeZ+velZ*ahead,fade)
   l.heading=s.h+angleDiff(heading,s.h)*fade
   rise=sin(PI*u)*(lone?.19:.058+.11*min(1,vel/4.7));if(lone)p.bond=sin(PI*u)*(.06+.13*min(1,vel/2.4))
   tilt=-sin(tau*u)*min(.2,vel*.06)*cos(atan2(-velX,-velZ)-heading)
   if(u===1){l.swing=null;if(vel>1.3&&p===a&&!flop)stepSound(p);signal('step',{p,l,vel})}
  }
  let x=cs*(l.px-p.x)-sn*(l.pz-p.z),z=sn*(l.px-p.x)+cs*(l.pz-p.z)
  x=f*clamp(x*f,.048,.604);z=clamp(z,-.49,.49)
  let dy=level(l.px,l.pz)-p.floor
  const hip=pli14.hanche.set(p.body.position.x*.66,height+.025,p.body.position.z*.72),ank=pli14.pied.set(x-f*.222,.151+rise+clamp(dy,-.164,.194),z)
  if(p.tuck>.01)vers14(ank,f*.03,.4+.05*f,-.2-.14*f,p.tuck*.9)
  if(flop){const kick=.5+.5*sin(p.u*30+f*1.52);vers14(ank,f*(.121+.077*kick),.071+.236*kick,-.215-.264*kick,flop);tilt+=flop*(.62-.96*kick)}
  if(p.chute9)tilt=fight.jambe(p,p.chute9,ank,f,tilt)
  tilt+=(gx*cs-gz*sn)*(1-flop)
  if(p.sweep&&f===1)vers14(ank,-.1,.13,-1.02,p.sweep)
  if(p.k==='kick'&&f===1){
   let lift=sin(PI*p.u),extend=ease((p.u-.2)/.19)-ease((p.u-.49)/.29)
   vers14(ank,-.06,.53+.15*lift,-.31,lift)
   vers14(ank,-.085,p.tir10?.3:.89,-1.055,extend);tilt+=extend*(p.tir10?.3:1.07)
  }
  if(lone===f){ank.set(f*.02+.02*sin(t*7),.4-.05*p.bond,l.bande?.2:-.17-.5*p.bond);tilt=l.bande?-.9:0}
  const axis=pli14.axe.copy(ank).sub(hip),bend=pli14.sens.set(0,0,-1).projectOnPlane(pli14.os.copy(axis).normalize()).normalize()
  const mid=pli14.milieu.copy(hip).lerp(ank,.5).addScaledVector(bend,Math.sqrt(max(.002,.34**2-axis.lengthSq()/4)))
  knee.position.copy(mid);l.b.knee.position.copy(mid);foot.position.copy(ank);foot.rotation.set(tilt,clamp(angleDiff(l.heading,heading),-.54,.54)-.08*f,(gz*cs+gx*sn)*(1-flop))
  jamber13(p,l,hip,mid,ank,bend)
  if(l.perdu){l.cap.position.copy(mid);l.cap.quaternion.copy(thigh.quaternion)}
 }
}

function poseArm(arm,target,flare,bareSkin){
 const {shoulder,hand,elbow,upper,fore,f,b}=arm,A=shoulder.position
 if(arm.perdu){
  const s=sin(t*8+f)*.03,e=A.clone().add(V(f*(.1+s),-.155-s,.03+s));bone(upper,A,e);arm.cap.position.copy(e);arm.cap.quaternion.copy(upper.quaternion);hand.position.copy(e);shoulder.rotation.z=flare*f*.4;return
 }
 if(arm.bande)target.set(f*.16,.2+.012*sin(t*3),-.43)
 if(arm.nu)bareSkin=true
 const direction=pli14.bras.copy(target).sub(A),n=direction.length()
 const side=pli14.dehors.set(f*.54,-.84,.77).projectOnPlane(direction.normalize()).normalize()
 const e=pli14.coude.copy(A).lerp(target,.5).addScaledVector(side,sqrt(max(.002,.34*.34-n*n*.25))+.032*flare)
 elbow.position.copy(e);hand.position.copy(target)
 if(bareSkin){bone(upper,A,e);bone(fore,e,target)}
 ferrer13(b,A,e,target,side)
 shoulder.rotation.z=flare*f*.4
}
const hampe14={start:V(),head:V(),dir:V(),pos:V(),taille:V(),q:new T.Quaternion(),qm:new T.Quaternion(),angle:new T.Euler()}
const enCombat14=()=>vif14.on&&!stage&&!ended&&!(closing>0)&&!roam?.active
function aimSword(p,heading,pitch,roll,D,E,gap=.156){
 let wrist=p.hands[p.gaucher?0:1].hand;const {start,head,dir,q}=hampe14
 if(enCombat14()){wrist.updateWorldMatrix(true,false);p.head.updateWorldMatrix(false,false)}else p.root.updateMatrixWorld(true)
 start.setFromMatrixPosition(wrist.matrixWorld);head.set(0,.1,0).applyMatrix4(p.head.matrixWorld)
 const flatD=D?hypot(D.x,D.z)||1:1,hx=D?D.x/flatD:-sin(heading),hz=D?D.z/flatD:-cos(heading);if(D)dir.copy(D);else dir.set(hx*cos(pitch),sin(pitch),hz*cos(pitch))
 let reach=max(1.35,allonge9[p.weapon]||0),ex=start.x+dir.x*reach,ey=start.y+dir.y*reach,ez=start.z+dir.z*reach
 let floor=level(ex,ez)
 if(floor>p.floor+1.33)floor=p.floor
 if(ey<floor+gap){
  dir.y=clamp((floor+gap+.004-start.y)/reach,-.84,.84)
  let c=sqrt(1-dir.y*dir.y);dir.x=hx*c;dir.z=hz*c
 }
 const offset=head.sub(start),len=offset.length()
 let proj=offset.dot(dir)
 if(proj>0&&len*len-proj*proj<.38){
  offset.normalize()
  let s=clamp(.634/max(.64,len))
  dir.addScaledVector(offset,-proj).normalize().multiplyScalar(s).addScaledVector(offset,sqrt(1-s*s))
 }
 if(E){fz3.copy(dir).negate();fx3.copy(E).addScaledVector(dir,-E.dot(dir));if(fx3.lengthSq()<1e-4)fx3.set(hz,0,-hx);fx3.normalize();fy3.crossVectors(fz3,fx3);q.setFromRotationMatrix(basis3.makeBasis(fx3,fy3,fz3))}
 else q.setFromEuler(hampe14.angle.set(Math.asin(clamp(dir.y,-1,1)),atan2(-dir.x,-dir.z),roll,'YXZ'))
 p.lame??=V();p.lame.copy(dir)
 wrist.matrixWorld.decompose(hampe14.pos,hampe14.qm,hampe14.taille);p.sword.quaternion.copy(hampe14.qm).invert().multiply(q)
}
function animate(p,d){
 pas14.d=d
 let X=p.x-p.root.position.x,Z=p.z-p.root.position.z,ds=hypot(X,Z),u=p.u,k=p.k
 let stride=k==='hurt'||k==='fall'?0:min(ds,.13)
 p.walk+=stride*PI/.58;p.v=mix(p.v,min(1,stride/max(d,.001)/3.3),min(1,d*16))
 if(ds>.0001){p.rx=(cos(p.h)*X-sin(p.h)*Z)/ds;p.rz=(sin(p.h)*X+cos(p.h)*Z)/ds}
 const cle=k==='hit'&&p.geste?keyPose(p):null,base=k==='hit'&&!cle;p.tour=cle?cle.tour:0;p.feet=cle?cle.feet:fight.pieds?.(p)||null;p.sweep=cle?cle.sweep:0
 let turn=angleDiff(p.h+p.tour,p.root.rotation.y)/d
 p.root.position.set(p.x,p.floor,p.z);p.root.rotation.y=p.h+p.tour
 const pente=groundTilt(p.x,p.z)
 p.shadow.position.set(p.x,level(p.x,p.z),p.z);p.shadow.rotation.set(pente[0],0,pente[1])
 let warning=k==='rush'&&u<rushStart
 p.accents.signal.visible=warning
 p.accents.signal.scale.setScalar(1.34-.55*clamp(u/rushStart))
 p.accents.lamp.intensity=warning?4+2*sin(39*t):p.flash*(p.mat26?1.1:8)
 let wave=sin(PI*u),charge=k==='rush'?ease(u/.27)-ease((u-.69)/.31):0,duck=k==='evade'?wave:0
 let knock=k==='hurt'?sin(PI*sqrt(u)):0,lift=k==='pickup'||k==='loot'?wave:0,holding=!!p.carry,block=p.block
 let toss=k==='throw'?ease(u/.26)-ease((u-.27)/.26):0,send=k==='throw'?ease((u-.3)/.23)-ease((u-.53)/.47):0
 const fall=k==='fall',flop=fall?ease(u/.237)-ease((u-.615)/.385):0,ch=p.chute9=fall&&fight.chute?.(p,d)||null,getUp=fall&&!ch?sin(PI*ease((u-.63)/.37)):0
 const landing=k==='leap'&&!p.air?sin(PI*u):0
 p.tuck=mix(p.tuck,+!!p.air?.leap,min(1,d*14))
 let wind=base?ease(u/.295):0,sweep=base?ease((u-.282)/.25):0,recover=base?ease((u-.55)/.45):0
 let ready=wind-sweep,finish=sweep-recover,strike=wind-recover,cut=base?sin(PI*clamp((u-.282)/.25)):0
 let direction=p.second?-1:1,twist=(ready-finish)*direction,lean=finish*.82+cut*.24
 let hold=k==='hold'?1:k==='grip'?ease(u/.46)*(1-ease((u-.61)/.39)):0
 let push=k==='shove'||k==='slam'?1-ease((u-.39)/.61):0
 let kick=k==='kick'?wave:0,heavy=p.weapon==='hammer'||p.weapon==='axe'
 if(p.weapon==='spear')twist*=.34
 let bob=.042*sin(p.walk)*sin(p.walk)*p.v,breath=.012*sin(t*3.48)
 let height=.708-.065*hold-.092*push-.035*kick-.059*strike+bob-.145*duck-.183*lift-.063*block-.064*charge-.063*getUp-.2*landing+breath+(p.bond||0)
 p.body.position.set(-.124*kick+.078*twist+.042*sin(p.walk)*p.v,-.011+height,-.12*hold-.14*push-.139*lean-.088*block+.087*knock)
 if(cle)p.body.position.add(cle.pos);if(p.gaucher)p.body.position.x*=-1
 const chu=fight.corps?.(p,d);if(chu){p.body.position.x+=chu.px;p.body.position.y+=chu.py;p.body.position.z+=chu.pz}
 if(p.ride)sit(p,height);else gait(p,d,X,Z,height,flop)
 let rx=.27*knock-.38*charge-.39*lift-.16*duck+.125*ready-.243*lean+.24*toss-.27*send-.42*getUp-.078*p.v,ry=-.43*twist+.069*sin(p.walk)*p.v+.16*block,rz=.31*duck*p.dodgeSide+.091*twist+.133*knock*p.spin-.115*(p.rx||0)*p.v
 rx+=.29*kick-.13*hold-.22*push+(k==='held'?.14:0)+.017*sin(t*3.48)
 rx-=.34*p.tuck+.3*landing
 rz+=.124*kick+.049*sin(p.walk)*p.v
 ry+=.12*kick+.048*sin(t*2.35)
 if(cle){rx+=cle.rot.x;ry+=cle.rot.y;rz+=cle.rot.z}
 if(p.gaucher){ry*=-1;rz*=-1}if(p.corps?.jambe)rz+=p.corps.jambe*.09
 if(chu){rx+=chu.rx;ry+=chu.ry;rz+=chu.rz}
 {const bobHead=-.041*abs(twist)-.073*duck-.073*getUp;let x=.034*sin(t*2.7)+.18*charge+.16*lift+.108*lean,y=.286*twist-.13*block-.09*p.v*sin(p.walk),z=flop*(.263*sin(26*u)+p.wobble*.51)-.122*duck*p.dodgeSide
  if(chu){x+=chu.tx;y+=chu.ty;z+=chu.tz}
  p.head.position.y=p.face.position.y=.943+bobHead;p.head.rotation.set(x,y,z);p.face.rotation.set(x,y,z)}
 p.plume.rotation.x=.066*sin(5*t)+.18*p.v+.16*knock-.145*twist+.19*flop*sin(30*u)
 p.cape.sol=p.floor;if(p.cape.visible)p.cape.pose(d,p.ride?max(.35,p.v):p.v,(p.rx||0)*p.v,t,p.ride?.5+.4*min(1,p.ride.v/8):charge,flop,turn)
 p.rig.position.y=.68+(p.ride?saddle+p.ride.y:0)+(fall?p.alt:0)+.17*sin(flop*PI)-.106*flop
 p.rig.rotation.set(flop*(1.51+.067*sin(23*u)),flop*p.spin*.204,flop*(.155*p.spin*sin(20*u)+p.wobble*.42)+p.spin*.24*getUp);p.rig.position.z=0;if(ch)fight.bassin(p,ch)
 p.contact.material.opacity=(R.software?.36:.31)*(1-.59*min(1,p.alt*2))
 const left=p.hands[0],right=p.hands[1]
 p.sword.visible=!holding&&(k!=='throw'||u>.86)&&!hold&&!push&&k!=='held'&&(k!=='loot'||p.done);p.shield.visible=p.sword.visible&&(p.ecu??p.armed);p.sword.visible&&=p.armed
 let swing=p.v*sin(p.walk)*.134
 const A=pli14.A.set(-.544+.345*block-.115*strike+.23*charge,.165+.256*block+.162*charge-.061*p.recoil-.055*swing,-.37-.283*block-.211*charge+.146*p.recoil+swing*(1-block)+.13*strike)
 const B=pli14.B.set(.558+.156*direction*ready-.238*direction*finish,.055+.396*ready+.169*finish+.118*cut+.076*block+.055*swing,-.292-.275*ready-.342*finish-.266*cut-swing*(1-strike))
 if(!p.armed){
  if(!p.ecu)A.set(-.36+.15*block,.4+.17*block,-.5-.15*block);B.set(.36-.15*block,.4+.17*block,-.5-.15*block)
  if(base){
   const fist=p.second?A:B,rear=p.second?B:A,f=p.second?-1:1
   vers14(fist,.5*f,.2,-.08,max(0,ready));vers14(fist,-.05*f,.5,-1.03,cut)
   vers14(rear,-.27*f,.56,-.42,strike)
   ry+=-.52*(ready-cut)*f;rz-=.1*cut*f
   p.body.position.x-=.05*cut*f;p.body.position.z-=.1*cut
  }
 }
 p.body.rotation.set(rx,ry,rz)
 if(holding||k==='throw')for(let f=-1;f<2;f+=2){
  const reach=k==='throw'?1-ease((u-.52)/.38):1
  vers14(f<0?A:B,f*(.354+.063*send),.471-.235*lift+.513*toss+.1*send,-.732-.15*lift+.163*toss-.28*send,reach)
 }
 if(flop)for(let f=-1;f<2;f+=2)vers14(f<0?A:B,f*(.81+.132*sin(23*u+f)),.353+.36*sin(22*u+f),-.208-.207*cos(29*u+f)-.28*p.wobble*f,flop)
 let slope=clamp((level(p.x-1.03*sin(p.h),p.z-1.03*cos(p.h))-p.floor)/.41)
 if(p.armed&&!holding)B.y+=slope*(.13+.147*strike)*(1-flop)
 if(k==='loot'&&p.loot){
  let target=p.body.worldToLocal(V(p.loot.x,p.loot.floor+.24,p.loot.z))
  B.lerp(target,ease(u/.43)-ease((u-.46)/.4));B.y+=.39*sin(PI*clamp((u-.46)/.54))
 }
 if(k==='pickup'&&p.carry){
  for(let [f,m] of [[-1,A],[1,B]]){
   let target=p.body.worldToLocal(V(p.carry.x,p.carry.y,p.carry.z));target.x+=f*.378
   m.lerp(target,ease(u/.4)-ease((u-.55)/.45))
  }
 }
 if(p.weapon==='spear'&&strike)vers14(B,.321,.372,-.98,cut)
 if(heavy&&strike)B.y+=.18*ready
 if(cle){A.lerp(cle.A,cle.w);B.lerp(cle.B,cle.w)}
 if(k==='held'){A.set(-.58,.45+.12*sin(26*t),-.38);B.set(.58,.47-.12*sin(26*t),-.38)}
 if(hold){vers14(A,-.378,.42,-.846,hold);vers14(B,.378,.42,-.846,hold)}
 if(push){const y=k==='slam'?.69-.82*ease(u/.4):.46;vers14(A,-.38,y,-1.015,push);vers14(B,.38,y,-1.015,push)}
 if(p.calm>.01){
  const s=p.v*sin(p.walk)*.36
  vers14(A,-.53,-.02+.05*abs(s),-.04+s,p.calm);vers14(B,.53,-.02+.05*abs(s),-.04-s,p.calm)
 }
 if(p.salute>0){const s=sin(PI*clamp(p.salute/1.1));vers14(B,.5+.12*sin(t*13),1.12,-.2,min(1,s*1.6))}
 if(p.tuck>.01){vers14(A,-.72,.62,-.12,p.tuck);vers14(B,.72,.66,-.12,p.tuck)}
 if(p.ride&&!p.armed){vers14(A,-.19,.2,-.6,.92);vers14(B,.19,.2,-.6,.92)}
 if(p.gaucher){fx3.copy(A);A.copy(B);B.copy(fx3);A.x*=-1;B.x*=-1}
 fight.bras?.(p,A,B);p.pose?.(A,B);fight.fondu?.(p,A,B,d);const bareSkin=p.outfit!=='armure';poseArm(left,A,block+flop,bareSkin);poseArm(right,B,strike+flop,bareSkin)
 p.shield.rotation.set(-p.body.rotation.x*.74+.155*knock-.4*flop,.36*(1-block)*(1-charge)+.14*twist,-.23*block)
 if(p.sword.visible){
  let bladeTurn=p.second?.56*ready-1.21*finish:-1.25*ready+.885*finish
  let elevation=.441+.075*p.v*sin(p.walk)+.065*ready-.468*finish-.157*cut+.074*block-.3*charge+.25*knock-(fight.pointe?.(p)||0)
  if(p.weapon==='spear'&&strike){bladeTurn=mix(bladeTurn,.125,strike);elevation=mix(elevation,.17,strike)}
  if(heavy)elevation+=.34*ready
  if(k==='loot'){bladeTurn=-.21;elevation=mix(elevation,1.52,ease(u/.39)-ease((u-.54)/.45))}
  if(p.point)aimSword(p,p.h+p.point[0],p.point[1],0);else if(cle)aimSword(p,0,0,0,cle.D,cle.E,cle.gap);else{const m=p.gaucher?-1:1;aimSword(p,p.h+m*mix(bladeTurn-.337*(1-strike),-1.37,flop),mix(elevation,.15+.135*sin(29*u),flop),m*(1.25*strike+.23*ready))}
  fight.lame?.(p,d)
 }
 p.sheath.visible=p.weapon==='sword'&&!p.sword.visible&&p.gear;if(!R.software)lookAlive(p,d)
 drawAccents(p,d)
}

function makeAccents(){
 let stars=group(world)
 for(let i=0;i<3;i++){
  const star=group(stars)
  for(let f=0;f<2;f++){
   let point=cyl(star,0,0,0,.001,.21,0xffd12c,5,.078)
   point.rotation.z=f*PI;point.position.y=.105*(f?-1:1)
   let side=cyl(star,0,0,0,.001,.157,gold,5,.068)
   side.rotation.z=(f-.5)*PI;side.position.x=.078*(f?-1:1)
  }
  star.scale.setScalar(.68)
 }
 const geom=new T.BufferGeometry(),ind=[]
 for(let i=0;i<2*(NT14-1);i+=2)ind.push(i,i+1,i+2,i+1,i+3,i+2)
 for(const [k,n] of [['position',3],['fil',2]]){const q=new T.BufferAttribute(new Float32Array(2*NT14*n),n);q.setUsage(T.DynamicDrawUsage);geom.setAttribute(k,q)}
 geom.setIndex(ind);const mat=matiereTrace14()
 const swipe=new T.Mesh(geom,mat);swipe.frustumCulled=false;world.add(swipe)
 stars.visible=swipe.visible=false
 return {stars,swipe,path:[]}
}
const NT14=61,presFil14={spear:.74,axe:.58,hammer:.62}
function matiereTrace14(){
 const m=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{uTeinte:{value:new T.Color(0xfff7ce)},uForce:{value:1}},
  vertexShader:'attribute vec2 fil;varying vec2 q;void main(){q=fil;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 q;uniform vec3 uTeinte;uniform float uForce;
   float trait(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(fract(sin(i*127.1)*43758.5),fract(sin((i+1.)*127.1)*43758.5),f);}
   void main(){float a=clamp(q.x,0.,1.),v=clamp(q.y,0.,1.),r=1.-a,peigne=.55*trait(v*17.+2.)+.45*trait(v*46.+9.); // les traits d'air sont couchés dans le sens du coup
    float corps=smoothstep(0.,.62,v)*(1.-smoothstep(.93,1.,v)*.35),usure=smoothstep(a*1.15-.30,a*1.15+.22,peigne+.10*v),bord=smoothstep(.80,.955,v)*(1.-smoothstep(.975,1.,v)),lame=exp(-a*13.)*smoothstep(.02,.30,v);
    float k=(corps*r*sqrt(r)*.135*mix(1.,.36+1.22*peigne,min(1.,.35+a*2.6))*usure+bord*r*r*.40*mix(1.,usure,.75)+lame*.13)*uForce;
    gl_FragColor=vec4(uTeinte*k,k*.62);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`})
 m.color=m.uniforms.uTeinte.value;Object.defineProperty(m,'opacity',{get:()=>m.uniforms.uForce.value,set:x=>{if(m.uniforms)m.uniforms.uForce.value=x}});m.uniforms.uForce.value=1;return m
}
const points14=[],q14=new T.Quaternion(),v14=V(),w14=V(),e14=V()
function drawAccents(p,d){
 let {stars,swipe,path}=p.accents
 const dazed=p.sonne>t;stars.visible=dazed||p.k==='fall'&&p.u>.214&&p.u<.825
 if(stars.visible){
  let at=(p.head.visible?p.head:p.face).localToWorld(V(0,.085,0)),s=dazed?min(1,(p.sonne-t)*4):sin(PI*(p.u-.214)/.611)
  stars.position.copy(at);stars.position.y+=.728
  stars.scale.setScalar(ease(s*2.7))
  for(let i=0;i<3;i++){
   let h=t*5.41+tau*i/3,star=stars.children[i]
   star.position.set(.535*sin(h),.087*sin(h*2),.535*cos(h))
   star.rotation.set(0,h*2,h)
  }
 }
 const trail=p.geste&&p.k==='hit'?gestes[p.geste].trail:[.272,.56]
 if(p.k==='hit'&&p.sword.visible&&p.u>trail[0]&&p.u<trail[1]){
  const far=allonge9[p.weapon]||1.34;swipe.material.color.setHex(p.weapon==='sun'?0xffc83c:p.charge>.5?0xffd98a:0xfff7ce)
  p.sword.updateWorldMatrix(true,false);const o=points14.pop()||{time:0,far:1,de:V(),q:new T.Quaternion()};o.time=t;o.far=far;o.pres=presFil14[p.weapon]||.30;p.sword.matrixWorld.decompose(o.de,o.q,e14);path.unshift(o)
 }
 while(path.length&&(path.length>11||t-path[path.length-1].time>.105))points14.push(path.pop())
 swipe.visible=path.length>1
 if(swipe.visible){
  const {position:P9,fil:F9}=swipe.geometry.attributes,out=P9.array,fil=F9.array,end=path.length-1,N=min(12,floor((NT14-1)/end));let n=0,k=0
  for(let i=0;i<=end;i++){const B=path[i],C=path[min(end,i+1)]
   for(let j=0;j<(i<end?N:1);j++){const s=j/N,age=clamp((t-mix(B.time,C.time,s))/.105),f=mix(B.far,C.far,s);q14.copy(B.q).slerp(C.q,s);v14.copy(B.de).lerp(C.de,s);w14.set(0,0,-1).applyQuaternion(q14)
    const de=mix(B.pres,.97,age*age)*f;out[n]=v14.x+w14.x*f;out[n+1]=v14.y+w14.y*f;out[n+2]=v14.z+w14.z*f;out[n+3]=v14.x+w14.x*de;out[n+4]=v14.y+w14.y*de;out[n+5]=v14.z+w14.z*de;n+=6
    fil[k]=fil[k+2]=age;fil[k+1]=1;fil[k+3]=0;k+=4}}
  swipe.geometry.setDrawRange(0,n-6);P9.needsUpdate=F9.needsUpdate=true
  swipe.material.opacity=clamp(1-(t-path[0].time)/.095)
 }
}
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
  s.fragmentShader='#define HAUT9 '+metier.haut.toFixed(4)+'\nvarying vec2 vSale;uniform vec3 uDoublure,uFil;uniform float uLoque,uBas[24];float or9=0.,alpha9=1.;float hache9(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}\nfloat bruit9(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hache9(i),hache9(i+vec2(1.,0.)),f.x),mix(hache9(i+vec2(0.,1.)),hache9(i+vec2(1.,1.)),f.x),f.y);}\n'+s.fragmentShader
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
   .replace('#include <opaque_fragment>','#include <opaque_fragment>\ngl_FragColor.a=alpha9;')}
 m.customProgramCacheKey=()=>'cape10b'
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
 if(p.air||wire&&p===b)return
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
 if(!p.hp||wire&&p===b)return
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
 if(loss>0){damage(p,loss);say('Réception  −'+loss+' PV',1.1)}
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
  if(loss>0){damage(p,loss);say('Chute  −'+loss+' PV',1.25)}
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
 if(wire&&p===b)return wire.echo(p,h,kind)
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
 if(fight.steady?.(p,q,kind)){say(p===a?'Tu tiens bon':fight.faible?.(q,kind)||fight.mou?.(q)>energie.mou?'Coup sans force…':'Il tient bon !',.6);return true}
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
 p.guarding=(p===a?pointerGuard():wire?wire.guard:bot&&!closing&&!p.k&&rivalGuards(p,q,L))&&!p.carry&&!p.k&&p.hp>0&&fight.able?.(p,'guard')!==false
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
 if(!wire||p===a)move(p,dir,speed*d)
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
 animateCrowd();R.render(world,camera)
}
const page14={h:-1e9,ka:null,kb:null,va:0,vb:0,garde:false,vise:false,passees:1}
function pageDue14(now){
 const P=page14,garde=pointerGuard(),vise=!!aiming||a.charge>0,vif=vise||a.k==='held'||a.k==='hold'||a.k==='lutte'||a.k==='fall'||!!a.sous
 if(a.k===P.ka&&b.k===P.kb&&a.hp===P.va&&b.hp===P.vb&&garde===P.garde&&vise===P.vise&&now>=P.h&&now-P.h<(vif?24:58)){P.passees++;return false}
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
  if(!juge9)track?.pause();ended=paused=true;clearInput();juger();setText('#result',fight.score?.()||a.hp+'  –  '+b.hp+' PV');$('#finish').hidden=false
  tone(ended9.win?395:237,ended9.win?790:122,.73,'triangle');fight.apres?.()
 }
}
let enPlus14=false,debut26=0
const suivante14=()=>{if(!enPlus14)requestAnimationFrame(frame)}
function frame(now){
 if(!pageLue()){suivante14();return}
 if(typeof pace==='object'&&pace.passe(now)||fight.saute?.(now)){suivante14();return}
 if(typeof rythme==='function')now=rythme(now)
 let d=min(.09,max(0,(now-last)/1000))*slow*lens.tempo;last=now
 if(!paused&&!(typeof aisance==='object'&&aisance.noir)){
  const h=debut26=performance.now();if(hitStop>0){let s=min(d,hitStop);d-=s;hitStop-=s}
  const pas=d>.00001?max(1,Math.ceil(d*(roam?.active||ended?45:60)-.2)):0;for(let i=0;i<pas&&!paused;i++)step(d/pas)
  if(pageDue14(now)){updateHud();page14.passees=1;page14.ecrite=true}dessiner15();finir14();if(typeof pace==='object')pace.fin(performance.now()-h)
 }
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
 rush:{share:.2,clue:'Le rival attend ta charge',tip:'Feinte : Esquive pendant l’élan'},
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
function daylight(){
 if(R.software||abs(shownDusk-lens.dusk)<.004&&abs(shownNight-lens.night)<.004&&abs(shownGold-lens.gold)<.004&&shownIn===lens.indoor)return
 shownDusk=lens.dusk;shownNight=lens.night;shownIn=lens.indoor;shownGold=lens.gold;for(const f of skies)f(shownGold,shownDusk,shownNight)
 hemi.intensity=mix(1.66-.2*shownGold-.24*shownDusk,1.12,shownNight);sunMain.intensity=mix(2.1+.42*shownGold+.1*shownDusk,.86,shownNight);if(coolSun)coolSun.intensity=mix(1.06-.2*shownGold,.62,shownNight)
 if(shownIn){hemi.intensity*=.62;sunMain.intensity*=.46;if(coolSun)coolSun.intensity*=.4}
}
const marks=(()=>{
 if(R.software)return null
 const c=document.createElement('canvas');c.width=c.height=64
 const g=c.getContext('2d'),r=g.createRadialGradient(32,32,4,32,32,31)
 r.addColorStop(0,'#fff');r.addColorStop(.62,'#ffffffb0');r.addColorStop(1,'#ffffff00');g.fillStyle=r;g.fillRect(0,0,64,64)
 const mat=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),color:0x7d4218,transparent:true,opacity:.42,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})
 const m=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),mat,320)
 m.frustumCulled=false;m.count=0;m.renderOrder=-1;world.add(m);return m
})()
const spot=new T.Object3D();let markIndex=0
function mark(x,z,h,w,l){
 if(!marks||level(x,z)>0||hypot(x,z)>radius)return
 spot.position.set(x,.03,z);spot.rotation.set(0,h,0);spot.scale.set(w,1,l);spot.updateMatrix()
 marks.setMatrixAt(markIndex%320,spot.matrix);markIndex++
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
  Object.assign(kickCam,{x:0,y:0,z:0,vx:0,vy:0,vz:0});slowUntil=0;lens.tempo=1;lens.fov=lens.x=lens.y=lens.z=0;lens.dusk=lens.night=0;shine.value=1;miroir.face=0;if(!miroir.complet&&coulisses.pret)reflect(true)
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
 B.relief=(D,{pose,finesse=130,champ=null,sans=false,biseau=.026,hauts=[.010,.020,.020,.034],pas=9,serre=pas,ample=1.06,plafond=0}={})=>{
  const P=[],N=[],U=[],I=[],v2=([x,y])=>new T.Vector2(x,y),normale=(x,y)=>{const e=.01,a=pose(x,y,0),b=pose(x+e,y,0),c=pose(x,y+e,0),u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const h=pose(x,y,.01),s=(h[0]-a[0])*n[0]+(h[1]-a[1])*n[1]+(h[2]-a[2])*n[2]<0?-1:1,l=hypot(...n)||1;return n.map(q=>q*s/l)}
  const tri=(a,b,c,n)=>{const q=i=>[P[i*3],P[i*3+1],P[i*3+2]],[A,B9,C]=[q(a),q(b),q(c)],u=[0,1,2].map(i=>B9[i]-A[i]),v=[0,1,2].map(i=>C[i]-A[i]),s=(u[1]*v[2]-u[2]*v[1])*n[0]+(u[2]*v[0]-u[0]*v[2])*n[1]+(u[0]*v[1]-u[1]*v[0])*n[2];s<0?I.push(a,c,b):I.push(a,b,c)}
  for(const o of B.plaques(D,{finesse,champ,sans,ample,plafond})){
   const fig=o.n>1.6,e9=hauts[3]-hauts[2],h=o.n===0?hauts[0]*.45:hauts[o.n===1?o.m===3?1:0:o.n<2?2:3]*(o.n===1.6?1.1:1)+(fig?e9*(.36*min(4,o.etage)+.03*(o.rang%4)):0),pied=o.n>1.5?hauts[2]*.6:-.012,b=o.n<2?biseau*.45:min(biseau,sqrt(o.s)*.14),fin9=min(b,max(.011,1.34/finesse)),bas9=u=>!fig?pied:u?pied+.2*e9*min(4,o.etage):h-.52*e9,aplat=L=>L.flatMap(p=>[p[0],p[1]]),refaire=L=>{const r=[];for(let i=0;i<L.length;i+=2)r.push([L[i],L[i+1]]);return r}
   let dedans,F;for(let k=1;;k*=.4){dedans=[o.dehors,...o.trous].map((L,i)=>{const P=i?[...L].reverse():L,w=i?-b*.4:b;return refaire(rentrer(aplat(P),fig?P.map(p=>(p[2]?w:i?-fin9:fin9)*k):w*k))});const pts=dedans.flat();try{F=T.ShapeUtils.triangulateShape(dedans[0].map(v2),dedans.slice(1).map(L=>L.map(v2)))}catch{F=[]}
    const A=abs(aire(dedans[0]))-dedans.slice(1).reduce((s,L)=>s+abs(aire(L)),0),t9=F.reduce((s,[a,b,c])=>s+abs((pts[b][0]-pts[a][0])*(pts[c][1]-pts[a][1])-(pts[c][0]-pts[a][0])*(pts[b][1]-pts[a][1]))/2,0);if(abs(t9-A)<.012*abs(A)||k<.03)break}
   const bords=[o.dehors,...o.trous].map((L,i)=>i?[...L].reverse():L),ang=o.a===null?1.05:o.m===3?.8:o.a,met=(x,y,z,n,ton,rel)=>{P.push(...pose(x,y,z));N.push(...n);U.push(o.c,ton*o.k,((ang/PI%1)+1)%1,rel);return P.length/3-1}
   const pts=dedans.flat(),ids=pts.map(([x,y])=>met(x,y,h,normale(x,y),1,1))
   const milieu=new Map(),long=(a,b)=>hypot(pts[a][0]-pts[b][0],pts[a][1]-pts[b][1]),couper=(a,b)=>{const k=a<b?a+','+b:b+','+a;let m=milieu.get(k);if(m===undefined){const x=(pts[a][0]+pts[b][0])/2,y=(pts[a][1]+pts[b][1])/2;m=pts.push([x,y])-1;ids.push(met(x,y,h,normale(x,y),1,1));milieu.set(k,m)}return m}
   const pile=F.map(f=>[...f]);while(pile.length){const [a,b,c]=pile.pop(),l=[long(a,b),long(b,c),long(c,a)],m=max(...l);if(m>(fig?serre:pas)){const i=l.indexOf(m),[p,q,r]=[[a,b,c],[b,c,a],[c,a,b]][i],k=couper(p,q);pile.push([p,k,r],[k,q,r]);continue}const n=normale(pts[a][0],pts[a][1]);tri(ids[a],ids[b],ids[c],n)}
   bords.forEach((L,q)=>{const J=dedans[q],n=L.length,rang=[];for(let i=0;i<n;i++){const [x,y,q9]=L[i],[u,v]=J[i],l=hypot(x-u,y-v)||1,ex=(x-u)/l,ey=(y-v)/l,n0=normale(x,y),A=pose(x,y,0),B9=pose(x+ex*.01,y+ey*.01,0),d=[0,1,2].map(k=>(B9[k]-A[k])/.01),dl=hypot(...d)||1,N9=[0,1,2].map(k=>n0[k]*.72+d[k]/dl*.70),t9=1.02-.24*ey;rang.push([met(u,v,h,N9,t9,1),met(x,y,bas9(q9),N9.map((w,k)=>w-n0[k]*.40),t9*(fig&&!q9?.58:.66),0)])}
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

 F('croix','formes','Croix d’or',[or,or,encre],[1,'|0,-98! 26,-98! 17,-70 15,-47! 48,-51 80,-60! 80,-6! 48,-15 15,-19! 18,40 31,90! 0,98!',{a:32}],[1,'|0,-84! 8,-84! 5,-39! 66,-45! 66,-21! 5,-27! 9,76! 0,80!',{k:.80,a:-40}],[1,'0,-50! 17,-33! 0,-16! -17,-33!',{k:1.08,a:0}])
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
 F('coeur','formes','Cœur',[rouge,0xf08a94,encre],[1,'|0,-36! 15,-68 48,-82 80,-60 82,-18 54,30 0,90!',{a:50}],[2,'~10/4 -58,-20 -54,-46 -36,-60',{a:0}],[1,'34,60 66,10 82,-18 80,-46! 72,-10 46,30 0,72 0,90! 20,74',{k:.72,a:-40}])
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
 F('masse','armes','Masse d’armes',[0xb9c6d6,or,0x6a2a1c],[3,'|0,-20! 6.500,-20! 6.500,92! 0,97!',{a:90}],[1,'|0,-99! 9,-86 18,-84! 44,-80! 30,-60! 44,-40! 18,-34! 12,-20 0,-16!',{a:90}],[1,'&10,-84! 44,-80! 26,-60! 10,-60!;-7,-90! 0,-99! 0,-18! -7,-22!',{k:.72,a:0}],[2,'-11,-20! 11,-20! 11,-10! -11,-10!;-10,34! 10,34! 10,42! -10,42!;o 0,92,9',{a:0}],[3,'~3 -6,52 6,60;~3 -6,64 6,72;~3 -6,76 6,84',{k:1.5}])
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
 croix:{name:'Croix d’or',color:0xffcb53,deeds:{},art:['....##....','....##....','.########.','.########.','....##....','....##....','....##....','....##....','...####...','..........']},
 rempart:{name:'Le Rempart',color:0xffe3a0,deeds:{parry:'Parade parfaite',grip:'Saisie',throw:'Projection d’une terrasse'},art:['#..#..#..#','##########','##########','.########.','.###..###.','.##....##.','.##....##.','.##....##.','.##....##.','##########']},
 renard:{name:'Le Renard',color:0xff9a4a,deeds:{feint:'Feinte de charge',leap:'Saut d’un rebord',unread:'Déjouer sa lecture'},art:['#........#','##......##','###....###','##########','##.####.##','##########','.########.','..######..','...####...','....##....']},
 forge:{name:'La Forge',color:0xd7e6ff,deeds:{arms:'Toucher avec trois armes',break:'Briser une garde',barrel:'Toucher au tonneau'},art:['.########.','.########.','.########.','....##....','....##....','....##....','....##....','....##....','....##....','....##....']},
 soleil:{name:'Le Soleil levant',color:0xfff0a6,deeds:{win:'Vaincre',calm:'Sans aller au tapis',swift:'En moins d’une minute'},art:['....##....','.#..##..#.','..#....#..','...####...','##.####.##','##.####.##','...####...','..#....#..','.#..##..#.','....##....']}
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
 else if(target)box.textContent=blasons[target.k].name+'\n'+Object.entries(blasons[target.k].deeds).map(([d,label])=>(deeds.has(d)?'✓ ':'○ ')+label).join('\n')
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
 const dire=()=>{for(const [k,b,mot] of B){const on=book.worn===k;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));mot.textContent=on?'Portée':'La porter'}suite.textContent=L.includes(book.worn)?'Elle est sur ta cape. Touche encore pour reprendre l’autre.':L.length>1?'Elles t’attendent dans ta garde-robe.':'Elle t’attend dans ta garde-robe.'}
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
  lame:{e:['Tranchant','edge','lame'],c:['Cœur de lame','core','lame']},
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
  acier:{name:'Acier des recrues',price:0,metal:steel,trim:0x4c5d82},
  bronze:{name:'Bronze martelé',price:60,metal:0xb8662e,trim:0x773919,motif:1},
  argent:{name:'Argent cannelé',price:110,metal:0xd9e4f2,trim:0x7f8fb0,motif:2},
  jade:{name:'Écailles des marais',price:140,metal:0x3f9c82,trim:0x1f5b52,motif:3},
  ebene:{name:'Damas de veille',price:180,metal:0x4a5270,trim:0x191c2e,motif:5},
  rose:{name:'Cuivre rose gravé',price:180,metal:0xdc8c80,trim:0x8a4652,motif:4},
  or:{name:'Or des vainqueurs',price:320,metal:0xf2b83c,trim:0xa5641c,motif:4},
  email:{name:'Émail de minuit',price:220,metal:0x2a48a8,trim:0xd9a441},
  neige:{name:'Ivoire et or',price:260,metal:0xf6efe0,trim:0xe0a93c,motif:2},
  dragon:{name:'Écailles de dragon',price:340,metal:0xb0302c,trim:0x4a1622,motif:3},
  gladiateur:{name:'Harnais du gladiateur',price:260,metal:0xcf9440,trim:0x7a4422,coupe:'gladiateur'},
  viking:{name:'Cuir et fourrure du Nord',price:280,metal:0x9fb0c2,trim:0x4f4440,coupe:'viking'},
  croise:{name:'Tabard du croisé',price:300,metal:0xcdd8e4,trim:0x70809c,coupe:'croise'},
  noir:{name:'Plates du chevalier noir',price:340,metal:0x47506a,trim:0x1f2331,coupe:'noir'},
  samourai:{name:'Lames du levant',price:360,metal:0x2a2f45,trim:0x7d1b1b,coupe:'samourai',note:'Laque rouge et noire, lacée à tes couleurs. Aucun avantage.'},
  general:{name:'Écailles du général',price:380,metal:0x8296ad,trim:0x7a2a1f,coupe:'general',note:'Deux fauves d’or te tiennent les épaules. Aucun avantage.'}}},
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
  panache:{name:'Panache d’azur',price:0,kind:'panache',main:0x285ce1,second:blue},
  blanc:{name:'Panache blanc',price:50,kind:'panache',main:0xfffaf0,second:0xd8e2f0},
  eventail:{name:'Éventail',price:90,kind:'eventail',main:0x2f9d78,second:0xf2d27a},
  cornes:{name:'Cornes d’auroch',price:120,kind:'cornes',main:0xf3e3c2,second:0x6d4a34},
  ailes:{name:'Ailes de héraut',price:160,kind:'ailes',main:0xffffff,second:0xf0c85a},
  flamme:{name:'Flamme',price:190,kind:'flamme',main:0xff7a1f,second:0xffd34a},
  couronne:{name:'Couronne',price:260,kind:'couronne',main:0xffc84a,second:0xc52323},
  dragon:{name:'Dragon du tournoi',gift:'Se gagne au Tournoi des Huit Heaumes',kind:'dragon',main:0x2f9d78,second:0xe2572f},
  dore:{name:'Panache d’or',gift:'Réunis les douze plumes d’or de la ville',kind:'panache',main:0xffc83c,second:0xfff0b0,glow:.3}}},
 lame:{label:'Lame',items:{
  claire:{name:'Lame claire',price:0,edge:0xeef8ff,core:0xa9c2de},
  braise:{name:'Braise',price:90,edge:0xff9a4e,core:0x5a4448},
  mer:{name:'Verre de mer',price:90,edge:0xa6f7e6,core:0x2fa39c},
  obsidienne:{name:'Obsidienne',price:150,edge:0xb089ff,core:0x2a2240},
  rosee:{name:'Rosée d’aube',price:120,edge:0xffe4ee,core:0xf09cbc}}},
 arme:{label:'Arme de départ',items:{
  sword:{name:'Épée',price:0},
  spear:{name:'Lance',price:120,note:'De loin la plus longue · dégâts 9 au lieu de 10'},
  axe:{name:'Hache',price:160,note:'Dégâts 13 · plus courte et plus lente que l’épée'},
  hammer:{name:'Marteau',price:200,note:'Dégâts 16 · le plus court et le plus lent'}}},
 compagnon:{label:'Compagnon',items:{
  seul:{name:'Sans compagnon',price:0},
  chien:{name:'Biscuit, le chien',price:120},
  chat:{name:'Réglisse, le chat',price:120},
  renard:{name:'Cannelle, la renarde',price:180},
  hibou:{name:'Minerve, la chouette',price:200},
  dragonnet:{name:'Braisou, dragon de braise',price:360,note:'La braise luit entre ses écailles. Il souffle des anneaux de fumée.'},
  givre:{name:'Grésil, dragon de givre',price:480,note:'Crinière de neige, cornes de glace. Il plane longtemps et sème des flocons.'},
  orage:{name:'Grondin, dragon d’orage',price:620,note:'Des nuages sur la nuque, l’éclair dans les cornes. Le plus vif de tous.'},
  foret:{name:'Mousseron, dragon des bois',price:420,note:'Écorce, mousse et champignons. Des feuilles tombent là où il passe.'},
  cristal:{name:'Géode, dragon de cristal',price:760,note:'Des ailes en vitrail et des gemmes plein le dos. Il tinte quand il parle.'},
  lanterne:{name:'Lampion, dragon de fête',price:900,note:'Laque rouge et or, un lampion à la queue. Son souffle est un feu d’artifice.'},
  ombre:{name:'Minuit, dragon d’ombre',price:1200,note:'La lune entre les cornes, la nuit étoilée dans les ailes. Il vole sans un bruit.'},
  corail:{name:'Récif, dragon de corail',price:540,note:'Branchies de corail, nageoires et bulles. Il nage dans l’air comme dans l’eau.'}}},
 monture:{label:'Monture',items:steeds},
 parure:{label:'Parures',items:{
  collier:{name:'Collier à médaillon',price:0,note:'Aux couleurs de ta cape.'},
  echarpe:{name:'Écharpe de laine',price:60,note:'Deux tours et un nœud, aux couleurs de ta cape. Elle vole derrière lui.'},
  selle:{name:'Selle de poche',price:110,note:'Couverture roulée, étriers et fanion. Personne n’est assez petit pour y monter.'},
  casque:{name:'Heaume miniature',price:160,note:'Forgé à sa taille, avec un plumet. Les cornes passent, on a vérifié.'}}}
}
for(const [k,v] of [['armure',{name:'Tonneau de Baudouin',price:0,metal:0x6f7d93,trim:0x3d4656,cuir:0xb3875a,coupe:'tonnelier'}],['heaume',{name:'Tonnelet à anses',price:0}],['ecu',{name:'Fond de tonneau',price:0}],['cape',{name:'Toile de Baudouin',price:0,main:0xc0332b,second:0xf3e6c8,hem:gold}],['cimier',{name:'Bouchon et plumes de mouette',price:0,kind:'panache',main:0xfffaf0,second:0xd8b083}]])Object.defineProperty(wares[k].items,'tonnelier',{enumerable:false,value:v})
cuve12.tendre(wares)
const kinds=Object.keys(wares),starter={armure:'acier',heaume:'rond',ecu:'rond',cape:'azur',cimier:'panache',lame:'claire',arme:'sword',compagnon:'seul',monture:'pied',parure:'collier'}
const firstNames=['Aldric','Aubin','Béatrix','Blanche','Clotaire','Diane','Eudes','Flore','Garin','Guilhem','Hermine','Isaure','Joran','Lancelin','Mahaut','Maïa','Nolwenn','Odilon','Oriane','Perrin','Quentin','Renaud','Roxane','Sibylle','Tancrède','Thibault','Ursule','Vaillant','Ysé','Zélie','Moïra','Gautier']
const epithets=['Pied-Léger','Grand-Cœur','Sans-Peur','Cœur-Franc','du Vieux-Pont','des Marais','Brise-Écu','Main-Légère','l’Espiègle','du Matin','Trois-Plumes','Tête-Dure','du Grand-Pré','Belle-Garde','Pas-de-Loup','des Collines','Tient-Bon','Rit-au-Vent','du Clocher','Poing-de-Miel','des Sables','Œil-Clair','l’Audace','Vif-Argent','de la Source','Porte-Soleil','du Levant','Sans-Terre','Longue-Lame','Clair-Matin','des Brumes','Cent-Tours']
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
const chantier=(fn,options={},sec=/quai|mer|large|front|allee/.test(quarter))=>works.push(()=>{const M=new Mason(),from=lamps.length;M.sec=sec;fn(M);M.build(town,options);for(const l of lamps.slice(from))pools.push([l[0],l[2],l[1]-ground(l[0],l[2])])})
const gravel=0xd9bd94,cobble=0xd8bf9c,moss=0x86a04e

Object.assign(craft,{
 lampPost(M,x,z,h=2.75){
  const y=ground(x,z);M.at(x,y,z,0,()=>{
   M.lathe(0,0,0,[[.22,0],[.22,.1],[.15,.16],[.12,.3],[.16,.36],[.075,.46],[.05,.6],[.045,h-.5],[.075,h-.46],[.06,h-.38],[.045,h-.3],[.05,h-.21]],iron,0,8)
   for(const f of [-1,1]){M.box(f*.13,h-.52,0,.26,.03,.03,iron);M.ball(f*.27,h-.52,0,.036,.036,.036,brass,0,6)}
   craft.lampBody(M,0,h,0,1.2)
  });post(x,z,.24)
 },
 barrel(M,x,z,s=1,y=ground(x,z)){M.at(x,y,z,x*3,()=>{const n=14,P=[[.27,0],[.34,.2],[.36,.43],[.34,.66],[.28,.86]];for(let i=0;i<n;i++)M.lathe(0,0,0,P,[0xa8703f,0x99613a,0xb67d4a,0xa0693b][(i*7+(i>6?1:0)+Math.abs(Math.round(x*3)))&3],3,1,{from:tau*(i+.025)/n,arc:tau*.95/n});M.lathe(0,0,0,[[.262,.02],[.35,.43],[.272,.85]],0x3d2616,0,n);M.disc(0,.835,0,.272,0x8f5a34,11,n)
  for(const k of [.12,.3,.58,.74]){const b=.36-.42*(k-.43)**2,q=k<.43?.006:-.006;M.lathe(0,k,0,[[b-q-.008,-.032],[b-q+.012,-.03],[b+q+.012,.03],[b+q-.008,.032]],iron,0,n)}},{s})},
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
 board(M,x,z,turn,w=2.2,h=1.35,roof=0xb5482f){M.at(x,ground(x,z),z,turn,()=>{for(const s of [-1,1])M.box(s*(w/2-.05),1.2,.05,.14,2.4,.14,oak,3,{fade:.6});M.box(0,1.5,0,w,h,.1,0xb98352,11);for(const s of [-1,1])M.box(0,1.5+s*h/2,-.03,w+.1,.1,.14,oak,3);M.at(0,2.21,.02,0,()=>{for(const s of [-1,1])M.box(0,.1,s*.24,w+.5,.05,.62,roof,4,{rx:s*.62})})})}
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
 {id:'tailleur',phi:-1.16,name:'Au Fil d’Or',who:'Dame Odile, tailleuse',tabs:['cape','blason'],c:[0x7a2a8c,0xf6ead0],seed:21,say:'Une cape, c’est la dernière chose que voit ton rival.',murs:{haut:'atelier',enseigne:true}},
 {id:'forge',phi:1.16,name:'L’Enclume',who:'Maître Garin, forgeron',tabs:['lame','arme'],c:[0x3b3f55,0xff9a3c],seed:28,say:'Le fer ne ment jamais. Le manche, parfois.',murs:{haut:'croupe',enseigne:true,base:'pierre',shutter:0xa03c33}},
 {id:'heaumier',phi:2.3,name:'Au Heaume d’Argent',who:'Sœur Isaure, heaumière',tabs:['armure','heaume','cimier','ecu'],c:[0x2a6fb0,0xf6ead0],seed:23,say:'On salue le cimier avant de saluer le chevalier.',murs:{haut:'volutes',enseigne:true,shutter:0x2a6fb0,tile:0x9a4a3a}},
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
chantier(M=>{const r=dice(8)
 craft.board(M,-4.9,59.4,-.35);for(let i=0;i<6;i++)M.at(-4.9,0,59.4,-.35,()=>{M.box(-.76+(i%3)*.74,1.78-(i>2)*.56,-.07,.52,.46,.02,[0xfff3d6,0xf7e3b4,0xffffff][i%3],0,{rz:.07*(i%3-1)});for(let k=0;k<4;k++)M.box(-.76+(i%3)*.74-.03*(k%2),1.86-(i>2)*.56-k*.07,-.085,.34-.08*(k%2),.018,.01,k?0x8a7a6a:0xb52a2a);M.ball(-.76+(i%3)*.74,1.96-(i>2)*.56,-.09,.03,.03,.02,0xc52323,0,6)});post(-4.9,59.4,1.05)
 for(const [x,z] of [[-5.8,53.6],[5.8,53.6],[-7,79.4],[6.3,81.65],[-13.6,67.4+3.4],[13.6,67-3.4]])craft.lampPost(M,x,z)
 for(const [x,z,t] of [[-6.2,77.2,-.55],[6.2,77.2,.55],[-3.7,55.2,-2.84]])craft.bench(M,x,z,t)
 craft.pot(M,-2.9,53.2,r,1.2);craft.pot(M,2.9,53.2,r,1.2);craft.pot(M,3.9,82.2,r,1.4);craft.pot(M,-3.9,82.2,r,1.4)
})
shops.push({id:'contrats',name:'Tableau des contrats',who:'Défis de la place',tabs:['contrats'],say:'Choisis un défi. Il t’attendra dans l’arène.',x:-4.45,z:58.0,facing:-.35})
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
chantier(M=>{const r=dice(37)
 for(let i=0;i<20;i++){const z=57.4+i*1.1;M.box(-40.6,.62,z,.12,.86,1.06,i%2?0xf6ead0:0xb52a2a,11,{fade:.8});M.box(-40.6,1.09,z,.2,.1,1.1,0xd9a441,3)}for(const z of [56.8,67.8,79])M.box(-40.6,.65,z,.24,1.3,.24,oak,3)
 const fence=(x0,z0,x1,z1,e=0)=>{const L=hypot(x1-x0,z1-z0),n=Math.round(L/1.9);for(let i=0;i<=n;i++)M.box(mix(x0,x1,i/n),.55,mix(z0,z1,i/n),.14+e,1.1+e,.14+e,0x8a5a34,3,{fade:.6});for(const y of [.5,.92])M.box((x0+x1)/2,y,(z0+z1)/2,.07,.1,L,0xa9713f,3,{ry:atan2(x1-x0,z1-z0)})}
 fence(-28.2,54,-28.2,64);fence(-28.2,70,-28.2,82);if(typeof grange11==='function'){fence(-28.2,54,-36.6,54,.02);fence(-46.4,54,-52.4,54,.02)}else fence(-28.2,54,-52.4,54,.02);fence(-28.2,82.2,-52.4,82.2,.02)
 for(const z of [55.2,57.6,60])M.at(-31.4,0,z,-PI/2,()=>{M.cyl(0,.75,0,.08,.11,1.5,0x8a5a34,3,7);M.ball(0,1.15,0,.27,.4,.22,0xdcc089,9,9);M.ball(0,1.78,0,.2,.22,.2,0xdcc089,9,9);M.box(0,1.38,0,1.2,.1,.1,0x8a5a34,3);M.cyl(0,1.2,-.22,.2,.2,.05,0xc52323,0,14,{rx:PI/2});M.lathe(0,.62,0,[[.3,0],[.12,.2]],0xc9a765,9,8);M.lathe(0,1.84,0,[[.215,0],[.2,.12],[.02,.22]],0x8f9db4,0,9)}),wall(-31.4,z,.5,1.24,false)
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
 for(let k=0;k<3;k++){M.box(-50.6-k*1.1,.35+k*.5,68,1.1,.7+k,17,0xb98a58,11,{fade:.7});M.box(-50.13-k*1.1,.74+k*.5,68,.2,.08,17.02,0xd9a441,3)}
 for(let i=0;i<5;i++){const z=60+i*4;M.box(-53.4,2.7,z,.18,5.4,.18,oak,3);M.box(-49.9,2,z,.14,4,.14,oak,3)}for(let i=0;i<17;i++){const z=59.75+i*1.03,c=i%2?0xc52323:0xf6ead0;M.sheet([[-53.6,5.2,z,0],[-53.6,5.2,z+1.03,0],[-51.6,4.85,z+1.03,.02],[-51.6,4.85,z,.02]],c,9);M.sheet([[-51.6,4.85,z,.02],[-51.6,4.85,z+1.03,.02],[-49.6,4,z+1.03,.01],[-49.6,4,z,.01]],c,9);M.sheet([[-49.6,4,z,.01],[-49.6,4,z+1.03,.01],[-49.6,3.7,z+1.03,.03],[-49.6,3.55,z+.5,.04],[-49.6,3.7,z,.03]],i%2?0xf6ead0:0xc52323,9)}
 M.at(-49.9,1.3,68,-PI/2,()=>craft.banner(M,0,.1,1.7,.9,0x1f4d9c,m=>craft.sun(m,.7)))
})
wall(-52.05,68,4,17.1)
let quintain=null
works.push(()=>{const M=new Mason();chantierPost(M);M.build(town);const A=new Mason();A.box(.1,0,0,2.7,.14,.14,0x8a5a34,3);A.cyl(0,0,0,.14,.14,.26,iron,0,10);A.at(-1.25,-.15,0,-PI/2,()=>{A.sheet([[-.42,.5,-.06],[.42,.5,-.06],[.42,-.1,-.06],[0,-.62,-.06],[-.42,-.1,-.06]],0xb52a2a,0);A.box(0,.0,-.09,.1,.8,.02,0xffd97a);A.box(0,.12,-.09,.6,.1,.02,0xffd97a)});A.cyl(1.35,-.4,0,.012,.012,.74,0xd9bf8e,0,4);A.lathe(1.35,-1.1,0,[[.05,0],[.2,.1],[.22,.3],[.12,.46],[.025,.5]],0xc9a765,9,9)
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
const skins=[0xfbd3b0,0xf0bd8c,0xd9a06c,0xb0704a,0x7d4a2e,0x5c3524],hairs=[0x3a2418,0x7a4a26,0xc98a3c,0xb5482a,0x1f1a1c,0xb9b4ae,0xe8cf8a]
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
 {id:'odile',name:'Dame Odile',job:'tailleuse',at:at(-1.16,.4,.5),turn:-1.16,do:'attend',spec:{skin:skins[1],hair:hairs[3],style:'chignon',top:0x7a2a8c,robe:0x7a2a8c,trim:0xf6ead0,apron:0xf6ead0,scarf:0xf6c244},lines:['Je brode les blasons moi-même. Trois gestes dans l’arène, une figure sur la cape.','Le velours pardonne tout, sauf la pluie.']},
 {id:'garin',name:'Maître Garin',job:'forgeron',at:at(1.16,.42,-.5),turn:1.16,do:'martele',spec:{skin:skins[2],hair:hairs[4],style:'chauve',beard:'pleine',top:0xb9a184,low:0x3a3a48,apron:0x5a3a2c,belly:.05,held:'marteau',sleeves:0xb9a184,frown:.3},lines:['Le fer ne ment jamais. Le manche, parfois.','Une lame solaire ? Elle choisit son matin, pas son maître.']},
 {id:'isaure',name:'Sœur Isaure',job:'heaumière',at:at(2.3,.4,.4),turn:2.3,do:'attend',spec:{skin:skins[4],hair:hairs[4],style:'tresses',top:0x2a6fb0,robe:0x2a6fb0,trim:0xf6ead0,hat:'coiffe'},lines:['On salue le cimier avant de saluer le chevalier.','Le heaume du loup ? Je l’ai forgé une nuit de pleine lune.']},
 {id:'aubin',name:'Aubin',job:'héraut',at:at(-2.3,.4,.6),turn:-2.3,do:'attend',spec:{skin:skins[0],hair:hairs[2],style:'court',top:0xb52a2a,low:0xf6ead0,trim:0xffd97a,hat:'heraut',hatColor:0xb52a2a,cape:0xffc84a},lines:['Ton nom, tes victoires, et ceux qui passent par ici : tout est au Registre.']},
 {id:'basile',name:'Basile',job:'oiseleur',at:at(-1.97,.4,.35),turn:-1.97,do:'attend',spec:{skin:skins[1],hair:hairs[5],style:'boucle',beard:'moustache',top:0x2f8f6a,low:0x5a4a33,trim:0xf6ead0,scarf:0xf0a03c,belly:.03},lines:['Ils te choisissent autant que tu les choisis.','Le dragonnet ne mord pas. Il réchauffe.']},
 {id:'perrine',name:'Perrine',job:'boulangère',at:at(1.97,-.85,-.2),turn:1.97,do:'balaie',spec:{skin:skins[0],hair:hairs[2],style:'chignon',top:0xf6ead0,robe:0xd98a3c,apron:0xffffff,hat:'toque',held:'balai',belly:.05,laugh:true},lines:['Sors-moi donc cette lame du pain, chevalier !','La brioche du matin, c’est la vraie victoire.']},
 {id:'colas',name:'Colas',job:'maraîcher',at:[9.5,54.0],turn:2.55+PI*0,do:'attend',spec:{skin:skins[2],hair:hairs[0],style:'court',top:0x5f8f3f,low:0x6a4a33,hat:'paille',hatColor:0xc52323,apron:0xd9bf8e},lines:['Mes pommes sont rouges comme le rival, et bien plus douces.','Un tonneau bien lancé vaut trois discours.']},
 {id:'jehanne',name:'Jehanne',job:'potière',at:[13.4,60.7],turn:1.95,do:'attend',spec:{skin:skins[3],hair:hairs[4],style:'queue',top:0xb9603c,robe:0x8a4a33,apron:0xd9b795,sleeves:0xb9603c},lines:['Une cruche se casse, une promesse aussi. Je répare les cruches.']},
 {id:'thibaud',name:'Thibaud',job:'fromager',at:[-7.55,33.3],turn:-PI/2,do:'attend',spec:{skin:skins[0],hair:hairs[1],style:'court',beard:'moustache',top:0x1f4d9c,low:0x4a3a33,apron:0xf6ead0,hat:'beret',hatColor:0x28406f,belly:.07},lines:['Celui-ci a trois ans de cave. Plus que ton rival n’a de patience.']},
 {id:'mahaut',name:'Mahaut',job:'fleuriste',at:[6.3,36.1],turn:0,do:'attend',spec:{skin:skins[1],hair:hairs[3],style:'long',top:0xf6ead0,robe:0xd8587a,hat:'fleurs',held:'fleurs',laugh:true},lines:['Une fleur au cimier, ça n’a jamais fait perdre un duel.','Les tilleuls sentent bon le soir. Reviens à la tombée du jour.']},
 {id:'florimond',name:'Florimond',job:'barde',at:[3.6,62.2],turn:2.5,do:'joue',spec:{skin:skins[3],hair:hairs[4],style:'boucle',top:0x7a2a8c,low:0xf6c244,trim:0xf6c244,hat:'beret',hatColor:0x7a2a8c,held:'luth',cape:0x2f7391,laugh:true},lines:['Je chante tes victoires. Pour tes défaites, je prends un supplément.','Un couplet sur ton panache ? Il se balance en mesure !']},
 {id:'garde1',name:'Hermine',job:'garde',at:[-4.6,83.0],turn:0,do:'garde',spec:{skin:skins[2],hair:hairs[1],style:'tresses',top:0x1f4d9c,low:0x3a3f55,trim:gold,hat:'casque',held:'hallebarde',boots:true,frown:.2},lines:['L’hôtel de ville garde les coupes du Tournoi. On ne touche pas.']},
 {id:'garde2',name:'Eudes',job:'garde',at:[2.25,81.85],turn:0,do:'garde',spec:{skin:skins[0],hair:hairs[0],style:'court',beard:'pleine',top:0xb52a2a,low:0x3a3f55,trim:gold,hat:'casque',held:'hallebarde',boots:true},lines:['Il ne se passe jamais rien, ici. Sauf quand tu arrives.']},
 {id:'anselme',name:'Anselme',job:'ancien champion',at:[-6.2,77.05],turn:.5,do:'assis',spec:{skin:skins[1],hair:0xf0ece4,style:'chauve',beard:'longue',beardColor:0xf0ece4,brow:0xf0ece4,top:0x59627a,low:0x4a4a55,sit:true,cape:0x7a2a2a},lines:['Le petit chevalier de la fontaine ? Il a éteint un incendie. Ne demande pas comment.','Regarde les pieds de ton rival, jamais ses yeux.','Quand le soleil descend dans l’arène, c’est que les deux souffrent.']},
 {id:'nine',name:'Nine',job:'lavandière',path:[[-1.4,38],[.6,45],[-4.4,54.5]],spec:{skin:skins[2],hair:hairs[0],style:'carre',top:0xf6ead0,robe:0x2f7391,hat:'fichu',hatColor:0xe0702f,held:'panier'},lines:['Tu marches comme quelqu’un qui a gagné quelque chose.','Du linge aux fenêtres, c’est le drapeau des braves.']},
 {id:'guilhem',name:'Guilhem',job:'colporteur',path:[[1.6,47],[2.2,54.5],[6.4,58.2],[2.4,56]],spec:{skin:skins[0],hair:hairs[1],style:'court',beard:'pleine',top:0x8a5a2c,low:0x5a4a33,hat:'capuche',hatColor:0x6a4a2c,bag:true,boots:true},lines:['Mon cousin parie toujours sur le rouge. Il est ruiné.','On dit qu’il y a douze plumes d’or cachées dans la ville.']},
 {id:'ysee',name:'Ysée',job:'savante',path:[[4,71.5],[7.6,69],[4.6,64.4],[8.4,66.4]],spec:{skin:skins[4],hair:hairs[4],style:'long',top:0x28506f,robe:0x28506f,trim:0xf6c244,held:'livre',cape:0x5a3a6a},lines:['L’horloge du beffroi donne l’heure de ton monde, pas du nôtre.','Le rival apprend tes habitudes. Change-les.']},
 {id:'bertrande',name:'Bertrande',job:'porteuse d’eau',path:[[-4.6,69.4],[-7.4,66.6],[-3.6,62.4]],spec:{skin:skins[1],hair:hairs[6],style:'tresses',top:0x3f7257,robe:0x3f7257,apron:0xf6ead0,held:'seau'},lines:['Vingt seaux par jour. Et toi, combien de charges ?']},
 {id:'milo',name:'Milo',job:'gamin',size:.72,run:true,path:[[-3.4,71.6],[3.6,71.8],[4.2,63.8],[-3.8,63.2]],spec:{skin:skins[3],hair:hairs[4],style:'boucle',top:0xe0702f,low:0x4a5a6a,held:'fanion',laugh:true},lines:['Quand je serai grand, je serai toi !','Saute par-dessus un tonneau, pour voir !']},
 {id:'lison',name:'Lison',job:'gamine',size:.7,run:true,path:[[-3.8,63.2],[-3.4,71.6],[3.6,71.8],[4.2,63.8]],spec:{skin:skins[0],hair:hairs[2],style:'tresses',top:0xd8587a,robe:0xd8587a,laugh:true},lines:['Milo triche. Il court avec un drapeau.','Tu as vu mon chat ? Il s’appelle Moustique.']},
 {id:'goulven',name:'Goulven',job:'pêcheur',at:[48.2,77.5],turn:PI-.25,do:'peche',spec:{skin:skins[2],hair:0xd9d4cc,style:'court',beard:'pleine',top:0xf6ead0,stripes:0x28506f,low:0x28406f,hat:'bonnet',hatColor:0xc52323,held:'canne',boots:true},lines:['La mer donne à qui sait attendre. Ferre quand le bouchon plonge, pas avant.','Au crépuscule, des poissons que le jour ne voit jamais.']},
 {id:'rozenn',name:'Rozenn',job:'poissonnière',at:[29.0,50.65],turn:-PI/2,do:'attend',spec:{skin:skins[0],hair:hairs[3],style:'carre',top:0x5fa8c4,robe:0x28506f,apron:0xf6ead0,hat:'fichu',hatColor:0xf6c244,belly:.05,laugh:true},lines:['Fraîche, ma sardine ! Plus fraîche que ton armure !']},
 {id:'maelle',name:'Maëlle',job:'capitaine',at:[34.2,64.6],turn:-PI*.75,do:'attend',spec:{skin:skins[4],hair:hairs[4],style:'queue',top:0x28406f,low:0xf6ead0,trim:gold,hat:'heraut',hatColor:0x1f2f55,held:'epee',boots:true,cape:0xc52323},lines:['La Belle Enclume part quand la marée le dit. Et la marée est bavarde.','J’ai vu des arènes sur trois mers. Aucune n’a ces reflets sur les casques.']},
 {id:'yann',name:'Yann',job:'docker',path:[[30.6,57],[31.6,71],[30.4,79]],spec:{skin:skins[3],hair:hairs[0],style:'court',top:0x8a5a2c,low:0x4a4a55,held:'filet',boots:true},lines:['Un tonneau, ça se lance avec les hanches.','La barre de la saline se lève quand on approche. Monte donc : il y a un hamac.']},
 {id:'brune',name:'Dame Brune',job:'maîtresse d’armes',at:[-33.4,70.6],turn:PI/2,do:'garde',spec:{skin:skins[3],hair:hairs[4],style:'queue',top:0x7a2a2a,low:0x3a3f55,trim:0xd6e2f0,held:'epee',boots:true,scarf:0xf6ead0,frown:.28},lines:['La quintaine tourne aussi vite que ta mauvaise foi. Vise le cœur de l’écu.','Bloquer, c’est bien. Bloquer au dernier moment, c’est mieux.']},
 {id:'martin',name:'Martin',job:'palefrenier',at:[-33.9,77.8],turn:2.6,do:'balaie',spec:{skin:skins[1],hair:hairs[1],style:'court',top:0x6d9a48,low:0x6a4a33,hat:'paille',held:'balai',boots:true},lines:['Lui, c’est Tonnerre. Elle, c’est Farine. Ils parient sur tes duels.']},
 {id:'clarisse',name:'Clarisse',job:'arbitre du Tournoi',at:[-30.6,63.4],turn:-PI/2-.35,do:'attend',spec:{skin:skins[0],hair:hairs[6],style:'chignon',top:0xf6ead0,robe:0x1f4d9c,trim:gold,held:'livre',cape:0xc52323},lines:['Huit heaumes, huit manières de se battre. Un seul dragon au bout.']}]
const lodge=c=>works.push(()=>naitre(c))
quarter='peuple';citizens.forEach(lodge)
const gallery={value:new T.Vector4(0,0,0,0)};quarter='lices'
works.push(()=>{
 if(R.software)return
 const M=new Mason(true),r=dice(77),tops=[0xc52323,0x1f4d9c,0x2f8f6a,0xe0a03c,0x7a2a8c,0xf6ead0,0xd8587a,0x28506f],styles=['court','carre','queue','boucle','tresses','long','chignon']
 for(let i=0;i<22;i++){const k=i%3,z=60.8+(i-k)/3*2.0+r(-.3,.3)+k*.5,o={skin:pick(skins,floor(r(6))),hair:pick(hairs,floor(r(7))),style:pick(styles,floor(r(7))),top:pick(tops,floor(r(8))),low:0x4a4a55,laugh:i%2,hat:[null,null,'paille','beret','fichu'][floor(r(5))],hatColor:pick(tops,i),light:true};if(i%4===0)o.robe=pick(tops,i+3)
  M.at(-50.4-k*1.1,.72+k*.5,z,-PI/2+r(-.25,.25),()=>{const from=M.n;person(M,o);
   for(let v=from;v<M.n;v++){const j=v*4,p=M.point(M.J[j],M.J[j+1],M.J[j+2]);M.J[j]=p.x;M.J[j+1]=p.y;M.J[j+2]=p.z;if(M.J[j+3]!==3&&M.J[j+3]!==2)M.J[j+3]=0}})}
 gradins=M.build(town,{material:fondable(cityMaterial({uGait:gallery,uLook:{value:new T.Vector4(0,0,0,0)}}),{uFondu:tribune}),receive:false,cast:false});gradins.userData.q='gradins'
})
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
function palStep(p,d,on=true){
 const kind=p.look?.compagnon||'seul',q=palOf(p,kind);if(!q)return
 q.g.visible=on;if(!on){q.x=p.x+1;q.z=p.z+1;return}
 if(p===a&&menerIci(q,d))return
 if(q.bete instanceof Dragon){suivre10(q,p,d);return}
 const fly=flyers.includes(kind),side=p===a?-1:1,back=p.h+PI+side*.62,gapTo=(fly?1.3:1.25)+(p.ride?.7:0),goalX=p.x-sin(back)*gapTo,goalZ=p.z-cos(back)*gapTo,dx=goalX-q.x,dz=goalZ-q.z,L=hypot(dx,dz)
 if(L>9){q.x=goalX;q.z=goalZ}
 const go=L>(q.still>1.2?1.1:.35),v=go?min(p.ride?12:6.4,L*3.1):0;q.pace=mix(q.pace||0,v,min(1,d*7));if(go){q.x+=dx/L*min(L,q.pace*d);q.z+=dz/L*min(L,q.pace*d);q.h+=angleDiff(atan2(-dx,-dz),q.h)*min(1,d*9);q.still=0}else{q.still+=d;q.h+=angleDiff(q.still>.8?angle(q,p):q.h,q.h)*min(1,d*3)}
 const pose=fly&&q.still>(q.bete?3.2:5);if(!fly||pose||q.y-level(q.x,q.z)<.7){ecarter(q,p,p.ride?.95:.62);if(p!==a)ecarter(q,a,.55)}
 if(roam.active){const p0=toTown(q.x,q.z);if(horsLice9(p0)||p0.z>18&&abs(p0.x)<1.7){const o=settle(p0,.2),w=toWorld(o.x,o.z);q.x=w.x;q.z=w.z}else bound(q,radius)}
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
 motes=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uTime:airs.uTime,uNight:airs.uNight,uDusk:airs.uDusk,scale:{value:400}},
  vertexShader:`attribute vec2 kind;uniform float uTime,uNight,uDusk,scale;varying vec4 c;varying float shape;
  void main(){float k=kind.y,s=kind.x,size=.1;vec3 p=position;float day=1.-uNight*.62;shape=0.;
   if(k<.5){float u=fract(uTime*.085+s+p.x*.13);p+=vec3(.7*u+1.5*u*u+.16*sin(u*9.+s*20.),3.4*u,.5*u*u);size=.34+1.7*u;c=vec4(mix(vec3(.96,.94,.93),vec3(1.,.82,.72),uDusk*.6)*day,.34*smoothstep(0.,.12,u)*pow(1.-u,1.4));}
   else if(k<1.5){float a=uTime*.35+s*41.+p.x;p+=vec3(1.7*sin(a)+.5*sin(a*2.7),.7*sin(a*1.3+s*9.)+.35*sin(a*3.1),1.7*cos(a*.8+s*5.));float b=pow(max(0.,sin(uTime*1.7+s*37.)),2.);size=.17;c=vec4(.86,1.,.42,b*clamp(uNight*1.3+uDusk*.8-.45,0.,1.));}
   else if(k<2.5){float u=fract(uTime*.07+s*1.7),h=position.y;p.y=h*(1.-u);p.x+=1.3*u+.45*sin(uTime*1.4+s*30.);p.z+=.5*cos(uTime*1.1+s*22.);size=.085;shape=1.;c=vec4(mix(vec3(1.,.92,.55),vec3(1.,.78,.84),step(.5,fract(s*7.)))*day,smoothstep(0.,.06,u)*smoothstep(1.,.93,u));}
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
 charger(){if(this.va||R.software||typeof Image!=='function')return;this.va=true;const i=new Image();i.decoding='async';i.onload=()=>{this.img=i;for(const c of photos.values())if(c.sujet13&&!c.dataset?.prete&&!c.avance19)this.poser(c,...c.sujet13)};i.onerror=()=>{this.va=false};i.src='vignettes.webp?v=65'},
 poser(c,k,id){const g=c.getContext?.('2d');if(!g)return false;const cle=k+':'+id,a9=this.dernieres.get(cle),r=this.rang.get(cle);g.setTransform(1,0,0,1,0,0)
  if(a9&&a9!==c)g.drawImage(a9,0,0,c.width,c.height);else if(r!==undefined&&this.img)g.drawImage(this.img,r%this.n*this.c,floor(r/this.n)*this.c,this.c,this.c,0,0,c.width,c.height);else return false
  return c.avance19=true}}
{let i=0;for(const q of vignettes19.noms.split(' ')){const [k,L]=q.split(':');for(const id of L.split(','))vignettes19.rang.set(k+':'+id,i++)}}
listeners.push((name,e)=>{if(name==='town'&&e.open)vignettes19.charger()})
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
function develop(){
 if(!wishes.length||R.software||veiled||photoUne++%2||photoUne<0||typeof relance13==='object'&&relance13.perdue)return;const voeu=prochaine13();if(!voeu)return;if(voeu[2].avance19&&!venu19(voeu[0],voeu[1])){voeu[2].quand13=performance.now()+500;const n=voeu[2].attentes19=(voeu[2].attentes19||0)+1;if(voeu[2].isConnected||n<30)wishes.push(voeu);return}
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
//@@ ville.js
'use strict'
const zones=[
 {k:'passage',x0:-1.12,x1:1.12,z0:17.4,z1:30.6,roof:3.7,m:.18,name:'Passage des Vainqueurs'},
 {k:'parvis',x0:-7.6,x1:7.6,z0:30.4,z1:35.72,m:.5,name:'Parvis de l’Arène'},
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
let started=false
function workshop(budget){
 if(!started){started=true;if(layered)works.unshift(...grains().steps)}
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
  const o=new T.Object3D();low.forEach(([x,z],i)=>{o.position.set(x,ground(x,z)+.045,z);o.rotation.z=Math.atan((ground(x+1.5,z)-ground(x-1.5,z))/3);o.scale.set(6,1,6);o.updateMatrix();lightPools.setMatrixAt(i,o.matrix)});lightPools.frustumCulled=false;town.add(lightPools)
 }
 const lieux=[...shops,...doors],pose=g=>{ring(g,0,0,.95,.09,0xffd97a,.05);ring(g,0,0,.72,.04,0xfff3d0,.054)}
 if(R.software)for(const s of lieux){const g=group(town,s.x,ground(s.x,s.z),s.z);pose(g);s.mark=g}
 else{
  const anneaux=n=>{const P=[],N=[],K=[],I=[],teinte=(r,w,y,c)=>{const o=P.length/3,q=new T.Color(c);for(let i=0;i<=n;i++){const h=i*tau/n;for(const R9 of [r-w,r]){P.push(R9*cos(h),y,R9*sin(h));N.push(0,1,0);K.push(q.r,q.g,q.b)}if(i<n){const e=o+i*2;I.push(e,e+2,e+1,e+1,e+2,e+3)}}};teinte(.95,.09,.05,0xffd97a);teinte(.72,.04,.054,0xfff3d0);const g=new T.BufferGeometry();for(const [k,A] of [['position',P],['normal',N],['color',K]])g.setAttribute(k,new T.Float32BufferAttribute(A,3));g.setIndex(I);return g}
  const or=material(0xffffff).clone();or.vertexColors=true;reperes=[48,24].map(n=>{const s=new T.InstancedMesh(anneaux(n),or,lieux.length);s.frustumCulled=false;s.count=0;town.add(s);return s});for(const s of lieux)s.sol=ground(s.x,s.z)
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
  for(const s of pres(p.x,p.z)){const R=(s.r||s.w+s.d)+r;if(abs(p.x-s.x)<R&&abs(p.z-s.z)<R&&horsDe(s,p,r))mu=true}}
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
   if(here.z<29.5&&abs(here.x)<4.2){dismount(a);say('On entre dans l’arène à pied',1.8)}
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
  animateCrowd();drawTown();signal('view');const cache=a.root.visible&&(tropPres()||pose&&pose.libre&&hypot(camera.position.x-a.x,camera.position.z-a.z)<2.1);const rond9=a.shadow.visible;if(cache)a.root.visible=a.shadow.visible=false;R.render(world,camera);if(cache){a.root.visible=true;a.shadow.visible=rond9}return true
 }}
function ride(){
 if(sheet||pastime||speech)return
 if(roomNow){say('Ta monture attend dehors',2);return}
 if(a.ride){dismount(a);return}
 if(purse.worn.monture==='pied'){say('Ta première monture t’attend à la Ménagerie',3);guideTo(shops.find(s=>s.id==='menagerie'));return}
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
let reperes=null
function poserReperes(){
 const [pres9,loin9]=reperes;let n=0,l=0;if(!pastime&&!speech&&!sheet?.fixe){const c=toTown(camera.position.x,camera.position.z),w=t*.6,p=1+.05*sin(t*3),cw=cos(w),sw=sin(w)
  for(const L of [shops,doors])for(const s of L){if(s.sol===undefined||roomNow&&!inside(roomNow,s.x,s.z,.6))continue;const D=hypot(s.x-c.x,s.z-c.z);if(D>46)continue;const m=s.monde14??=toWorld(s.x,s.z);if(!oeil14.voit(m.x,s.sol,m.z,1.1))continue
   const k=(s.inside?.58:1)*p*clamp((46-D)/6),a=k*cw,b=k*sw,r=D<12?pres9:loin9,M=r.instanceMatrix.array,o=(r===pres9?n++:l++)*16;M[o]=a;M[o+1]=0;M[o+2]=-b;M[o+3]=0;M[o+4]=0;M[o+5]=k;M[o+6]=0;M[o+7]=0;M[o+8]=b;M[o+9]=0;M[o+10]=a;M[o+11]=0;M[o+12]=s.x;M[o+13]=s.sol;M[o+14]=s.z;M[o+15]=1}}
 pres9.count=n;loin9.count=l;pres9.visible=n>0;loin9.visible=l>0;if(n)pres9.instanceMatrix.needsUpdate=true;if(l)loin9.instanceMatrix.needsUpdate=true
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
 terrasse:{name:'Le grand saut',text:'Fais tomber ton rival d’une terrasse.',pay:30},
 parades:{name:'Fer contre fer',text:'Réussis deux parades parfaites dans un duel.',pay:35},
 eclair:{name:'L’éclair',text:'Gagne en moins d’une minute.',pay:35},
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
 $('#sheetNote').textContent=tab==='blason'&&!own?Object.values(w.deeds).join(' · ')+', dans un même duel':w.gift||w.note||(tab==='compagnon'?'Il te suit partout et regarde tes duels depuis la porte.':tab==='monture'?'Pour la ville et la quintaine. Jamais en duel.':'')||(tab==='blason'?'Se gagne dans l’arène, ne s’achète pas.':tab==='arme'?'Ton arme au début de chaque duel.':'Apparence seule, aucun avantage.')
 cta.textContent=chosen===worn?(tab==='compagnon'?'À tes côtés':tab==='monture'?'Ta monture':'Porté'):own?(tab==='compagnon'?'L’emmener':tab==='monture'?'Choisir':'Porter'):tab==='blason'?'À gagner dans l’arène':w.gift?'À gagner':short>0?'Il te manque '+short+' pièces':'Acheter · '+w.price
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
 $('#sheetNote').textContent=contract?'Un seul contrat à la fois. Tu peux en changer sans rien perdre.':'Choisis un défi. Il paie dès qu’il est réussi.'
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
const demander15=()=>{const c=call;if(ended&&!wire&&rematch)el('#again',o=>o.textContent=c?.s==='ask'?'On attend…':c?.s==='asked'&&c.to===rematch.peer?'Accepter la revanche':'Revanche');if(typeof bandeau15==='object'&&bandeau15.on){dire15();return}if(!c)hush();else if(c.s==='asked')speak(nameOf(c.k),'te défie en duel, en direct. Épée au clair ?',[['Relever le défi',()=>answer(true)],['Pas maintenant',()=>answer(false)]]);else speak(nameOf(c.k),'Ton défi est lancé. Il ou elle a vingt secondes pour le relever.',[['Annuler',()=>dismiss('no')]])}
function invite(peer,k){
 if(wire||call?.s==='oui')return false
 if(call?.s==='asked'&&call.to===peer){answer(true);return true}
 const o=online.get(peer),sort=ended&&lastFoe?.peer===peer&&(!o?.vers||o.vers.to===myPeer)
 if(o&&!sort&&typeof libre15==='function'&&!libre15(o)){dire15(nameOf(k)+({visite:' visite une ville. Attends son retour.',cote:' a posé son appareil.'}[o.etat]||(o.absent?' a perdu sa liaison.':' est en plein duel. Attends la fin.')),'non');return false}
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
 if(evading(p)||p.k==='fall'||closing>0||!p.hp)return false
 wire.kind=kind;if(p.guarding&&cos(p.h-h)<-.22){p.recoil=1;burst(p,h,'block');fight.knock?.(p,a,kind,null)||clang();return false}
 const spot=wire.spot=fight.spot?.(p,a,kind,h)||null;burst(p,h,kind==='rush'?'dust':spot?spot.fx:'blood',spot?.y);if(!fight.knock?.(p,a,kind,spot)){tone(155,43,.2,'triangle',.16);foley(970,190,.16,.3)}hitStop=.03;return true
}
function recevable15(){
 if(wire||starting||tour||typeof school!=='undefined'&&school||typeof gala==='object'&&gala.playing||typeof visite==='object'&&visite.film||document.body?.classList?.contains?.('butin9'))return false
 if(typeof accueil==='object'&&accueil.ouvert)return true
 return roam.active?!pastime&&!sheet&&!speech&&!veiled:ended
}
const ecart26=(w,q)=>((q%1e7-w.H)%1e7+1.5e7)%1e7-5e6
const horloge26=(w,q)=>{const e=ecart26(w,q);if(!(q-(w.H0||0)<1200)){w.H0=q;w.m1=w.m0??e;w.m0=e}else w.m0=min(w.m0,e);w.base=min(w.m0,w.m1)}
function hear(peer,d,k){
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
function mimic(d){
 b.k='';b.u=0;b.done=false;b.air=null;b.alt=0;b.rushReady=0;if(closing&&d.k!=='fall')return;const h=finite(d.r,99)?d.r:b.h
 if(d.k==='fall'){fallState(b,h,max(3,min(14,+d.o||6)));tone(260,62,.44,'triangle',.17);cheer(1);return}
 if(d.k==='leap'){Object.assign(b,{k:'leap',u:0,d:moveTimes.leap,force:0});return}
 act(b,d.k);if(d.k==='evade'||d.k==='hurt'){b.dir=h;b.dodgeSide=sin(h-b.h)>0?1:-1}
}
function interrupt(text,su=false){
 const w=wire;if(!w||ended)return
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
  if(c.s==='asked'){if(age>delais15.relever){refuses15.unshift(refused=c.n);finir('')}else if(q-c.vu>(o&&!o.absent?delais15.vu:1800))finir(o&&!o.absent?nom+' a retiré son défi.':nom+' n’est plus là.','non')}
  else if(c.s==='oui'){if(age>delais15.pret)finir(nom+' n’a pas pu attendre.','non',true);else if(bati15())begin(c.to,c.k,c.n,c.side)}
  else if(!o&&age>1500)finir(nom+' n’est plus là.','non')
  else if(o?.etat==='duel'&&o.vers?.s==='go'&&o.vers.to!==myPeer)finir(nom+' vient de partir en duel avec quelqu’un d’autre.','non',true)
  else if(age>(c.oui?delais15.pret:delais15.relever))finir(nom+(c.oui?' n’arrive pas jusqu’à l’arène.':' n’a pas répondu.'),'non',true)
 }
 if(rematch&&ended&&!w&&!online.has(rematch.peer)){const nom=nameOf(rematch.k);rematch=null;el('#again',o=>o.textContent='Rejouer');dire15(nom+' n’est plus là.','non')}
 if(!w||ended||!w.peer)return
 if(closing>0&&!w.attente)return
 if(document.hidden){if(w.attente)w.attente.de=q;return}
 const muet=q-w.heard>delais15.silence,cause=w.lui>1?'ailleurs':muet?w.seq<0?'pret':'silence':w.lui?'lui':''
 if(!cause){if(w.attente){w.hold=max(w.attente.hold,t+.35);w.attente=null;dire15()}}
 else{
  if(w.attente?.cause!==cause){const suite=w.attente&&cause!=='ailleurs'&&w.attente.cause!=='ailleurs';w.attente={cause,de:suite?w.attente.de:q,hold:w.attente?w.attente.hold:w.hold};w.hold=1e9;clearInput();dire15()}w.attente.quoi=w.lui
  if(q-max(w.attente.de,cause==='pret'?w.signe||0:0)>reste15(w))interrupt(cause==='ailleurs'?nameOf(w.k)+' n’est pas revenu':'Plus de nouvelles de '+nameOf(w.k))
 }
 if(wire===w&&w.perdu&&q-w.perdu>delais15.perdu)interrupt(nameOf(w.k)+' n’est plus là',true)
}
const reste15=w=>w.attente?.cause==='ailleurs'?delais15.ailleurs:w.attente?.cause==='pret'&&(online.get(w.peer)?.absent??1)?6000:delais15.liaison
{const pas=step;step=d=>{if(wire?.attente&&!ended&&!roam?.active){sendLive();veiller15();return}pas(d)}}
{const avant=blurGame;blurGame=()=>{if(wire&&!ended){clearInput();return}avant()};window.onblur=()=>blurGame()}
for(const q of ['#pause','#pauseLabel']){const o=$(q),f=o?.onclick;if(o)o.onclick=(...x)=>{if(wire&&!ended){say('Pas de pause en direct : passe par le menu',2.6);return}f?.(...x)}}
function motFin26(w){if(w.dernier26)return;w.dernier26=roomClock()||1;sendLive()}
listeners.push((n,e)=>{const w=wire;if(n!=='tick'||!w||ended||juge9||!(closing>0)||closing>e.d+1e-4)return;motFin26(w);if(!w.fin&&!w.perdu&&roomClock()-w.dernier26<900)closing=e.d+.004})
{const j0=juger;juger=()=>{const F=wire?.fin,compte=fight.tally;if(!F){j0();return}const moi=F[2]?compte26(a):F[1];fight.tally=p=>p===a?moi:F[0];try{j0()}finally{fight.tally=compte}}}
listeners.push((name,e)=>{
 const w=wire
 if(name==='tick'&&w){
  if(e.d>0){const m=v=>clamp(v/e.d,-13,13);elan26.x=mix(elan26.x,m(a.x-(a.prevX??a.x)),.6);elan26.z=mix(elan26.z,m(a.z-(a.prevZ??a.z)),.6)}
  if(!(a.k==='hold'&&b.k==='held')&&b.k!=='agonie'&&!(typeof fatal==='object'&&fatal.S)){
  const net=w.H!=null,vieux=net?max(0,ecart26(w,roomClock())-w.base)/1000:min(.14,(roomClock()-(w.at||w.heard))/1000),age=vieux<.16?vieux:.16+.07*(1-Math.exp((.16-vieux)/.07)),X=w.x+w.vx*age,Z=w.z+w.vz*age
  if(hypot(X-b.x,Z-b.z)>(net?5:2.6)){b.x=X;b.z=Z;for(const l of b.legs)l.px=null}
  else if(net){const g=(vieux<.16?1:Math.exp((.16-vieux)/.07))*e.d,k=1-Math.exp(-8*e.d);b.x+=w.vx*g;b.z+=w.vz*g;b.x=mix(b.x,X,k);b.z=mix(b.z,Z,k)}
  else{const k=min(1,e.d*15);b.x=mix(b.x,X,k);b.z=mix(b.z,Z,k)}
  bound(b)
  b.h+=angleDiff(w.h,b.h)*min(1,e.d*14);b.floor=mix(b.floor,w.f,min(1,e.d*14))}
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
 if(!online.has(r.peer)){rematch=null;el('#again',o=>o.textContent='Rejouer');dire15(nameOf(r.k)+' n’est plus là.','non');return true}
 invite(r.peer,r.k);return true
}
document.addEventListener('visibilitychange',()=>{sendLive(true);if(!document.hidden)veiller15()})
if(typeof window==='object'&&typeof window.addEventListener==='function')window.addEventListener('pagehide',()=>{if(wire&&!ended){dismissLink();ended=paused=true}else if(call)dismiss('no')})
//@@
