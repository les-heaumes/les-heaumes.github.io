// Les Heaumes : 17 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ coup-lance.js
'use strict'
const coupLance={on:true}
if(!R.software&&typeof fatal==='object'&&fatal.styles&&typeof empoigne==='object'&&empoigne.outils){
 const Z=coupLance,F=fatal,A=apparat,{etape,secousse,clameur}=A.outils,{repere,ici,vers,tourne,cote9,etatDe}=empoigne.outils,v1=V(),v2=V(),v3=V(),v4=V(),v5=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),m1=new T.Matrix4(),m2=new T.Matrix4(),e9=new T.Euler()
 const LONG=2.35,TALON=.72,SORT=.45,CREUX=.12,MILIEU=.30
 const T9={traverse:.56,voit:.64,leve:1.20,plante:2.12,lache:2.60,g1:3.02,g2:3.36,g3:3.74,sol:4.38,main:4.92,tombe:5.46,pied:5.50,tire1:6.06,tire2:6.46,sort:6.92,rend:99,foule:7.16,fin:9.9}
 Z.T=T9
 const depuis=(K,u)=>{if(u<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(u<K[i][0]){const a=K[i-1],b=K[i],k=(u-a[0])/(b[0]-a[0]);return mix(a[1],b[1],b[2]===1?k*k:b[2]===2?1-(1-k)*(1-k):ease(k))}return K[K.length-1][1]}
 const plat=(x,z,y)=>{if(hypot(x,z)>18.5||abs(level(x,z)-y)>.07)return false;for(let i=0;i<14;i++){const a=i/7*tau+(i>6?.45:0),r=i>6?1.30:.70,X=x+sin(a)*r,Z9=z+cos(a)*r;if(abs(level(X,Z9)-y)>.07||hypot(X,Z9)>19)return false}return !(typeof barrels==='object'&&barrels.some(b=>(b.state==='ground'||b.state===undefined)&&hypot(b.x-x,b.z-z)<1.55))}
 const placer=(x,z,h,y)=>{let R9=null,m=9;const s=sin(h),c=cos(h);for(const a of [.12,-.35,.55,-.8,-1.3,-1.8])for(const b of [0,.6,-.6,1.2,-1.2,1.8,-1.8]){const l=hypot(a-.12,b*1.1);if(l<m){const X=x-s*a+c*b,Z9=z-c*a-s*b;if(plat(X,Z9,y)){m=l;R9=[X,Z9]}}}return R9}
 const corpsDe=p=>{const c=carrure(p);return {v:c.v,d:c.d}}
 const style=Z.style={nom:'lance',lent:true,lampe:.35,pres:3.20,son:'lance',coup:3.42,T:T9,
  convient:(p,q)=>{if(!(Z.on&&gore&&bot&&fatal.libre()&&p.armed&&p.weapon==='spear'&&q.outfit!=='mannequin'&&!q.light&&!p.light&&!q.sanstete11&&!q.tronc10&&!q.jambes33))return false;const h=angle(p,q),k=LONG-SORT-corpsDe(q).d;return !!placer(q.x+sin(h)*k,q.z+cos(h)*k,h,q.floor)},
  allure:S=>{const u=S.u;return u<.40?.035:u<.62?mix(.035,.60,etape(.40,.62,u)):u<T9.leve?.60:1}}
 style.debut=S=>{S.sens=S.sens31=1;S.cam=hasShield(S.q)?(S.q.gaucher?1:-1):S.p.gaucher?-1:1;tiedir();if(typeof cratere29==='object')cratere29.tiedir?.()}
 const etat=(S,u)=>{const L=S.L36??={g:V(),D:V(),X:V(),C:V(),Y:V(),th:0,s:0,phi:0},{v,d}=S.corps36,s0=LONG-SORT-d,B=S.B36,fin=v+.012-(TALON-CREUX),ca=cos(S.az36),sa=sin(S.az36),fx=S.av[0]*ca+S.dr[0]*sa,fz=S.av[2]*ca+S.dr[2]*sa
  const e=max(S.e36,depuis([[0,0],[.10,.15,2],[.36,.34],[T9.traverse,v+d+SORT]],u)),recul=.24*ease(clamp((u-.34)/.26)),k=ease(clamp((u-T9.leve)/(T9.plante-.20-T9.leve))),y=u-T9.plante
  L.th=mix(.05,PI/2,k)+(y>0?-.035*sin(y*21)*Math.exp(-y*5):0);const y9=u-T9.sol;if(y9>0)L.th+=.03*sin(y9*24)*Math.exp(-y9*4.5)
  L.D.set(fx*cos(L.th),sin(L.th),fz*cos(L.th));L.X.set(S.dr[0]*ca-S.av[0]*sa,0,S.dr[2]*ca-S.av[2]*sa)
  L.s=u<T9.leve?LONG+v-e:depuis([[T9.leve,s0],[T9.plante,s0],[T9.plante+.07,s0-.10,2],[T9.g1,s0-.10],[T9.g1+.17,s0-.36,2],[T9.g2,s0-.37],[T9.g2+.19,s0-.70,2],[T9.g3,s0-.72],[T9.sol,fin,1]],u)
  L.phi=S.tour36*depuis([[T9.leve,0],[1.95,.5*PI],[T9.g1,.5*PI],[T9.g1+.20,.82*PI,2],[T9.g2,.84*PI],[T9.g2+.22,1.30*PI,2],[T9.g3,1.32*PI],[T9.sol,3*PI]],u)
  const x1=S.Qx[0]+fx*recul-L.D.x*L.s,z1=S.Qx[1]+fz*recul-L.D.z*L.s,yc=S.hy36
  if(u<T9.leve)L.g.set(x1,yc-L.D.y*L.s,z1)
  else{const s9=LONG+v-(v+d+SORT),D0=cos(.05),X1=S.Qx[0]+fx*.24-fx*D0*s9,Z1=S.Qx[1]+fz*.24-fz*D0*s9,h0=yc-sin(.05)*s9-B-TALON*sin(.05),h=depuis([[T9.leve,h0],[T9.plante-.16,.36],[T9.plante,-CREUX,1]],u);L.g.set(mix(X1,S.pl36[0],k),B+TALON*sin(L.th)+h,mix(Z1,S.pl36[1],k))
   if(u>T9.tire1){const t9=depuis([[T9.tire1,0],[T9.tire1+.14,.045,2],[T9.tire2,.040],[T9.tire2+.16,.11,2],[T9.sort,.12],[T9.sort+.20,1.45,2]],u);L.g.y+=t9;L.s-=t9}}
  L.C.copy(L.g).addScaledVector(L.D,L.s)
  v1.crossVectors(L.X,L.D);v2.crossVectors(L.D,v1);L.Y.copy(v1).multiplyScalar(cos(L.phi)).addScaledVector(v2,sin(L.phi));L.u=u;return L}
 Z.etat=etat
 agonie.poses.lance36=(p,o,A9,d)=>{
  repere(p,p.h);const S=F.S?.q===p&&F.S.style===style?F.S:null,cp=cos(p.h),sp=sin(p.h),loc=(x,y,z)=>{const X=x-p.x,Z9=z-p.z;return [cp*X-sp*Z9,y-p.floor,sp*X+cp*Z9]};let m=A9.mou36
  if(!m){const vu=etatDe(p).vu,l=v=>loc(v.x,v.y,v.z);m=A9.mou36={b0:l(vu.b),M:[0,1].map(i=>l(vu.M[i])),VM:[0,1].map(()=>[0,0,0]),P:[0,1].map(i=>l(vu.P[i])),VP:[0,1].map(()=>[0,0,0]),u:0,a:[0,0,0],va:[0,0,0],qh:new T.Quaternion(),w:0}}
  const L=S?.L36;if(L)m.L={C:[L.C.x-p.x,L.C.y-p.floor,L.C.z-p.z],D:[L.D.x,L.D.y,L.D.z],Y:[L.Y.x,L.Y.y,L.Y.z],g:[L.g.x-p.x,L.g.y-p.floor,L.g.z-p.z],s:L.s};const N=m.L;if(!N){ici(o.b,...m.b0);tourne(o.q,0,0,0);o.k.copy(o.q);return}
  const u=S?S.u:max(m.u,T9.foule)+d;d=clamp(u-m.u,0,.05);m.u=u;const sol=u>=T9.sol,TF=0,k0=S?ease(clamp(u/.14)):1
  v3.set(...N.D);v2.set(...N.Y);if(TF>0){v4.copy(v2);v2.multiplyScalar(cos(TF)).addScaledVector(v3,sin(TF));v3.multiplyScalar(cos(TF)).addScaledVector(v4,-sin(TF))}v1.crossVectors(v2,v3).normalize();v3.crossVectors(v1,v2);m1.makeBasis(v1,v2,v3);q1.setFromRotationMatrix(m1)
  const plie=u<T9.leve?-.30*Math.exp(-abs(u-.5)*2.2)*k0:0;tourne(q2,0,0,0);o.q.slerpQuaternions(q2,q1,k0);if(plie){q2.setFromEuler(e9.set(plie,0,0));o.q.multiply(q2)}
  const B=[N.C[0]-v2.x*MILIEU,N.C[1]-v2.y*MILIEU,N.C[2]-v2.z*MILIEU];if(plie){v4.set(0,MILIEU,0).applyQuaternion(o.q);B[0]=N.C[0]-v4.x;B[1]=N.C[1]-v4.y;B[2]=N.C[2]-v4.z}
  const b=[cp*B[0]-sp*B[2],B[1],sp*B[0]+cp*B[2]].map((x,i)=>mix(m.b0[i],x,k0)),inv=q2.copy(tourne(q1,0,0,0)).invert().multiply(o.q),corps=(x,y,z)=>{const c=v5.set(x,y,z).applyQuaternion(inv);return [b[0]+c.x,b[1]+c.y,b[2]+c.z]}
  const bois=l=>{const x=N.g[0]+N.D[0]*l,y=N.g[1]+N.D[1]*l,z=N.g[2]+N.D[2]*l;return [cp*x-sp*z,y,sp*x+cp*z]}
  const cote=S?.cote36??m.cote??1;m.cote=cote;const glisse=u>T9.g1&&u<T9.sol,but=u<.30?[.30,0,.10]:u<T9.voit?[.10,0,0]:u<T9.voit+.40?[-.50,0,.05]:u<T9.leve?[.06,.10,-.06]:u<T9.plante?[.10,.05,0]:u<T9.g1?[.30,.30*sin((u-T9.plante)*3.2),.06]:glisse?[.34,.20*sin(u*7),.14*sin(u*5)]:u<T9.main-.1?[.46,.10*cote,.10*cote]:u<T9.tombe?[1.05,.12*cote,.05]:u<T9.tire1?[.62,.16*cote,.16*cote]:u<T9.sort?[1.0,.10*cote,.08*cote]:[.66,.18*cote,.20*cote]
  const regarde=u<T9.voit+.44?0:u<T9.leve?.75:u<T9.g3?.80:u<T9.main-.06?0:u<T9.tombe?.72:u<T9.tire1?0:u<T9.sort+.34?.62:.30
  const [K,C9]=u<.30?[260,20]:sol?[110,12]:[90,11];if(sol&&!m.pose){m.pose=1;m.va[0]+=6}if(u>=T9.plante&&!m.choc){m.choc=1;m.va[0]-=7;for(const v of [...m.VM,...m.VP])v[1]-=2.2}if(u>=T9.sort&&!m.sorti){m.sorti=1;m.va[0]+=3.5;for(const v of m.VP)v[1]+=2.4;for(const v of m.VM)v[1]+=1.6}
  let reste=d;const tient=u>T9.voit&&u<T9.g3+.10,secoue=u>T9.tire1&&u<T9.sort?.05*max(sin((u-T9.tire1)*17),0)*(u<T9.tire1+.2||u>T9.tire2&&u<T9.tire2+.25?1:.2):0
  while(reste>1e-6){const h=min(reste,1/120);reste-=h;for(let i=0;i<3;i++){m.va[i]+=((but[i]-m.a[i])*K-m.va[i]*C9)*h;m.a[i]+=m.va[i]*h}
   const lie=(q,v,a,mx,mn)=>{const X=q[0]-a[0],Y=q[1]-a[1],Z9=q[2]-a[2],l=hypot(X,Y,Z9)||1e-4,g=clamp(l,mn,mx);if(g!==l){const c=g/l;q[0]=a[0]+X*c;q[1]=a[1]+Y*c;q[2]=a[2]+Z9*c;const n=(v[0]*X+v[1]*Y+v[2]*Z9)/l;if((l>mx)===(n>0)){v[0]-=n*X/l;v[1]-=n*Y/l;v[2]-=n*Z9/l}}}
   for(const i of [0,1]){const s=cote9(i),q=m.M[i],v=m.VM[i],a=corps(s*.435,.47,0),leve=i===(cote>0?1:0);let but9,raide=60,fr=8,g9=0
    if(u<T9.voit-.10)but9=corps(s*.70,.62,-.44),raide=130,fr=11
    else if(tient){const l=N.s-(S?.corps36.v||.42)-.15-.17*(i?1:0);but9=bois(l);but9[0]+=s*.05;raide=u<T9.voit+.12?160:420;fr=20}
    else if(!sol)but9=corps(s*.95,.55,.30),raide=50,fr=6
    else if(leve&&u>T9.main-.24&&u<T9.tombe)but9=corps(s*(.52+.05*sin(u*13)),.98,.62),raide=90,fr=10
    else but9=corps(s*.96,.66-(i?.12:0),-.28),raide=u<T9.sol+.12?8:64,fr=8,g9=9.8
    v[1]-=g9*h;const f=Math.exp(-h*fr);for(let c=0;c<3;c++){v[c]+=(but9[c]-q[c])*raide*h;v[c]*=f;q[c]+=v[c]*h}lie(q,v,a,.655,.22);if(q[1]<.12){q[1]=.12;if(v[1]<0)v[1]*=-.30;v[0]*=Math.exp(-h*8);v[2]*=Math.exp(-h*8)}}
   for(const i of [0,1]){const s=cote9(i),q=m.P[i],v=m.VP[i],a=corps(s*.222,.036,0);let but9,raide=26,fr=2.6,g9=9.8
    if(u<.40)but9=[m.P[i][0],.151,m.P[i][2]],raide=40,fr=12,g9=0
    else if(u<T9.leve)but9=corps(s*(.24+.02*sin(u*9)),-.66,.10),raide=80,fr=9,g9=2
    else if(!sol)but9=corps(s*(.30+.14*sin(u*(glisse?11:6)+i*2.4)),-.62,-.10+.22*sin(u*(glisse?13:7)+i*2.9))
    else but9=corps(s*.32,-.66,-.27),raide=u<T9.sol+.10?6:70,fr=9
    v[1]-=g9*h;const f=Math.exp(-h*fr);for(let c=0;c<3;c++){v[c]+=(but9[c]-q[c])*raide*h;v[c]*=f;q[c]+=v[c]*h}lie(q,v,a,.70,.30);if(q[1]<.151){q[1]=.151;if(v[1]<0)v[1]*=-.32;if(sol){v[0]*=Math.exp(-h*7);v[2]*=Math.exp(-h*7)}}}}
  ici(o.b,b[0],b[1]+secoue*.6,b[2]);o.k.copy(o.q);o.h.setFromEuler(e9.set(m.a[0],m.a[1],m.a[2],'YXZ'))
  {v1.set(0,.92,0).applyQuaternion(o.q).add(o.b);v2.copy(camera.position).sub(v1).normalize();v3.set(0,1,0).applyQuaternion(o.q);v3.y+=.9;v3.normalize();v4.copy(v2).negate();v1.crossVectors(v3,v4);if(v1.lengthSq()>.01){v1.normalize();v3.crossVectors(v4,v1);m1.makeBasis(v1,v3,v4);q2.setFromRotationMatrix(m1).premultiply(q1.copy(o.q).invert());const w=2*Math.acos(min(1,abs(q2.w))),mx=1.45;if(w>mx)q2.slerp(q1.identity(),1-mx/w);m.qh.slerp(q2,1-Math.exp(-d*8))}m.w+=(regarde-m.w)*(1-Math.exp(-d*7));if(m.w>.01)o.h.slerp(m.qh,m.w)
   v1.set(0,0,-1).applyQuaternion(o.h);const bas=Math.asin(clamp(-v1.y,-1,1))-.36;if(bas>0){v2.set(-v1.z,0,v1.x).normalize();o.h.premultiply(q1.setFromAxisAngle(v2,bas))}}
  for(const i of [0,1]){const s=cote9(i);ici(o.M[i],...m.M[i]);o.C[i].set(s*.95,tient?-.45:-.10,tient?.10:.45).applyQuaternion(o.q);ici(o.P[i],m.P[i][0],m.P[i][1],m.P[i][2]);o.G[i].set(s*.25,-.05,-1).applyQuaternion(o.q)
   if(u<T9.leve)tourne(o.F[i],-.10*k0,-s*.2,0);else{q2.setFromEuler(e9.set(sol?1.25:.75+.25*sin(u*9+i),0,0));o.F[i].copy(o.q).multiply(q2)}}}
 const coucher=S=>{const p=S.q;if(S.couche||p.k!=='fall'||p.air||p.alt>.03)return;S.couche=max(S.u,1e-4);p.agonie={phase:'acharne',quoi:'acharne',pose:'lance36',i:0,passe:.05,ne:t,t:0,res:0,graine:3,peur:0,patience:0,phi:0,cap:0,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0,L:[],bloc:0,pares:0,pareA:-9};Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,vy:0,done:true,whoosh:true,wobble:0,wobbleSpeed:0,sol:null,air:null})}
 const chairM=new T.MeshPhongMaterial({color:0xffffff,vertexColors:true,side:T.DoubleSide,shininess:70,specular:0x5a2020});let gAnneau=null,gTole=null,gBois=null,tiede=false
 const forme=(P,C,I)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();return g}
 Z.preparer=()=>{if(gAnneau)return;const N=22,bruit=(i,k)=>.5+.5*sin(i*12.9898*k+k*4.1);
  {const P=[],C=[],I=[],R9=[[.046,-.012,[.10,.0,.004]],[.062,.012,[.62,.02,.03]],[.088,.016,[.44,.006,.012]],[.118,.002,[.20,.002,.006]]];R9.forEach(([r,z,c],j)=>{for(let i=0;i<N;i++){const a=i/N*tau,q=r*(1+(j===3?.34*(bruit(i,1.7)-.4):j===2?.12*(bruit(i,2.3)-.5):0));P.push(sin(a)*q,cos(a)*q,z);C.push(...c)}});for(let j=0;j<3;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N;I.push(a,b,a+N,b,b+N,a+N)}gAnneau=forme(P,C,I)}
  {const P=[],C=[],I=[],n=8;for(let i=0;i<n;i++){const a=i/n*tau+.2,w=tau/n*.46,L=.085+.055*bruit(i,3.1),f=P.length/3,q=(r,b,z,c)=>{P.push(sin(b)*r,cos(b)*r,z);C.push(...c)};q(.074,a-w,.0,[.34,.34,.36]);q(.074,a+w,.0,[.34,.34,.36]);q(.074+L*.62,a-w*.55,.050,[.52,.53,.56]);q(.074+L*.62,a+w*.55,.050,[.52,.53,.56]);q(.074+L*.86,a+.05,.115,[.74,.75,.78]);I.push(f,f+1,f+2,f+1,f+3,f+2,f+2,f+3,f+4)}gTole=forme(P,C,I)}
  {const P=[],C=[],I=[],H9=8;for(let k=0;k<7;k++){const a0=k/7*tau+.5*bruit(k,2.1),w=.09+.20*bruit(k,3.7),z0=.10*bruit(k,1.9),z1=.72+.28*bruit(k,4.3),f=P.length/3;for(let j=0;j<=H9;j++){const t9=j/H9,z=mix(z0,z1,t9),l=w*(j===0?.55:j===H9?.12:1+.35*(bruit(k*3+j,1.3)-.5)),a=a0+.10*sin(z*9+k);for(const [s,r] of [[-1,.0440],[-.45,.0485],[.45,.0485],[1,.0440]]){const b=a+s*l;P.push(sin(b)*r,cos(b)*r,-z);const c=abs(s)>.5?[.24,.003,.008]:[.46,.008,.016];C.push(...c)}}for(let j=0;j<H9;j++)for(let i=0;i<3;i++){const q=f+j*4+i;I.push(q,q+1,q+4,q+1,q+5,q+4)}}gBois=forme(P,C,I)}}
 coulisses.file.push(()=>Z.preparer());if(typeof aisance==='object')aisance.figurants?.push(()=>{Z.preparer();return new T.Mesh(gAnneau,chairM)})
 const tiedir=()=>{Z.preparer();if(tiede||typeof R.compile!=='function')return;tiede=true;try{R.compile(new T.Mesh(gAnneau,chairM),camera,world)}catch{}}
 const percer=(q,c)=>{if(q.trou36)return q.trou36;Z.preparer();const o=q.trou36={L:[]},acier=q.outfit==='armure'&&(q.corps?.fer?.torse??1)>0;for(const [z,s] of [[-c.v,-1],[c.d,1]]){const g=new T.Group();g.position.set(0,MILIEU,z*.985);if(s<0)g.rotation.y=PI;g.add(new T.Mesh(gAnneau,chairM));if(acier){const m=new T.Mesh(gTole,chairM);if(s<0)m.scale.set(.8,.8,-.55);g.add(m)}g.traverse(m=>{if(m.isMesh){m.castShadow=false;m.receiveShadow=true}});g.visible=false;q.body.add(g);o.L.push(g)}return o}
 const recoudre=q=>{if(q.boyau36){q.boyau36.m.removeFromParent();q.boyau36.m.geometry.dispose();q.boyau36=null}if(!q.trou36)return;for(const g of q.trou36.L)g.removeFromParent();q.trou36=null}
 Z.recoudre=recoudre
 const libre=(p,oui)=>{if(oui&&!p.vus35){p.vus35=[];p.root.traverse(o=>{if(o.isMesh&&o.frustumCulled){o.frustumCulled=false;p.vus35.push(o)}})}else if(!oui&&p.vus35){for(const o of p.vus35)o.frustumCulled=true;p.vus35=null}}
 listeners.push((name,e)=>{if(name==='round'||name==='town')for(const p of fighters){libre(p,false);recoudre(p)}else if(name==='mend'&&e?.p)recoudre(e.p);else if(name==='gore'&&!gore)for(const p of fighters)recoudre(p)})
 const NB=64,KB=12,CROC=LONG-.36,LB=1.02,GB=i=>sqrt(abs(sin(i*.70+.4))),RB=i=>(i===0||i===NB-1?.30:i===1||i===NB-2?.78:1)*(.0325+.0110*GB(i)+.0035*sin(i*.23))
 const boyauter=q=>{const n=NB*(KB+1),C=new Float32Array(n*3),I=[],g=new T.BufferGeometry();for(let i=0;i<NB;i++)for(let k=0;k<=KB;k++){const o=(i*(KB+1)+k)*3,w=.34+.66*GB(i),v=max(0,sin(k/KB*tau*2+i*.31))**8*.30,r=i>NB-8?(i-NB+8)*.10:i<4?.5-.12*i:0;C[o]=(.80*w-.14*v)*(1-r*.55);C[o+1]=(.175*w-.09*v)*(1-r);C[o+2]=(.150*w-.05*v)*(1-r);if(i<NB-1&&k<KB){const e=i*(KB+1)+k;I.push(e,e+1,e+KB+1,e+1,e+KB+2,e+KB+1)}}
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new T.BufferAttribute(C,3));g.setIndex(I);const m=new T.Mesh(g,chairM);m.frustumCulled=false;m.castShadow=true;m.receiveShadow=true;m.visible=false;world.add(m)
  return q.boyau36={m,Q:Array.from({length:NB},()=>V()),P:Array.from({length:NB},()=>V()),neuf:true,libre:false,tombe:false,seg:0}}
 const nB=V(),bB=V(),tB=V(),peauB=B=>{const A=B.m.geometry.attributes,P=A.position.array,N=A.normal.array,Q=B.Q;nB.set(0,0,0)
  for(let i=0;i<NB;i++){tB.copy(Q[min(NB-1,i+1)]).sub(Q[max(0,i-1)]);if(tB.lengthSq()<1e-9)tB.set(0,1,0);tB.normalize();if(nB.lengthSq()<.01)nB.set(abs(tB.x)>.8?0:1,abs(tB.x)>.8?1:0,0);nB.addScaledVector(tB,-nB.dot(tB)).normalize();bB.crossVectors(tB,nB);const r=RB(i);for(let k=0;k<=KB;k++){const a=k/KB*tau,c=cos(a),s=sin(a),o=(i*(KB+1)+k)*3;for(let j=0;j<3;j++){const e=j===0?nB.x*c+bB.x*s:j===1?nB.y*c+bB.y*s:nB.z*c+bB.z*s;N[o+j]=e;P[o+j]=(j===0?Q[i].x:j===1?Q[i].y:Q[i].z)+e*r}}}
  A.position.needsUpdate=A.normal.needsUpdate=true}
 const croc=(S,v)=>{if(S.g36)return v.copy(S.L36.g).addScaledVector(S.L36.D,CROC).addScaledVector(S.L36.X,.055);const e=S.p.sword;e.updateWorldMatrix(true,false);return v.set(.055,0,-CROC).applyMatrix4(e.matrixWorld)}
 const derouler=(S,d)=>{const u=S.u,q=S.q,L=S.L36;let B=q.boyau36;if(!B){if(u<.47||u>T9.sort)return;B=boyauter(q)}B.m.visible=true;const {d:dos}=S.corps36
  if(!B.libre){
   const fin=L.s+dos-.05,long=CROC-fin,voulu=max(.70,abs(long)*1.12),R9=clamp(1.25*sqrt(max(0,voulu*voulu-long*long))/max(abs(L.phi),2.6),.030,.20),couche=1-abs(L.D.y),k=1-Math.exp(-d*24),n9=ease(clamp((u-.47)/.22));v1.crossVectors(L.X,L.D);v2.crossVectors(L.D,v1)
   for(let i=0;i<NB;i++){const t9=i/(NB-1),m=sin(PI*t9),a=.5+L.phi*t9**1.15+.10*sin(u*7+t9*6)*m,r=.062*(1-t9*.6)+R9*m**.8*n9*(1+.12*sin(u*9+i*.33));v3.copy(L.g).addScaledVector(L.D,mix(mix(fin,CROC,n9),fin,t9)).addScaledVector(v1,cos(a)*r).addScaledVector(v2,sin(a)*r);v3.y-=.20*m*couche*n9;v3.y=max(v3.y,level(v3.x,v3.z)+.03);if(B.neuf)B.Q[i].copy(v3);else B.Q[i].lerp(v3,i<3||i>NB-4?1:k);B.P[i].copy(B.Q[i])}
   B.neuf=false;if(u>=T9.sort+.05){B.libre=true;B.seg=long/(NB-1);gicler(B.Q[NB-1],v2.set(0,1,0),10,1.4,.8)}}
  else{
   B.seg=mix(B.seg,LB/(NB-1),1-Math.exp(-d*9));if(!B.tombe&&u>=T9.foule+1.30){B.tombe=true;gicler(B.Q[4],v2.set(0,-1,0),8,.8,.7)}let reste=min(d,.05);croc(S,v4)
   while(reste>1e-5){const h=min(reste,1/120);reste-=h;for(let i=0;i<NB;i++){const Q=B.Q[i],P=B.P[i],f=Math.exp(-h*1.7);v3.copy(Q).sub(P).multiplyScalar(f);P.copy(Q);Q.add(v3);Q.y-=9.8*h*h}
    for(let n=0;n<26;n++){if(!B.tombe)B.Q[0].copy(v4);for(let i=0;i<NB-1;i++){const A=B.Q[i],C=B.Q[i+1];v3.copy(C).sub(A);const l=v3.length()||1e-5,e=(l-B.seg)/l,w=i===0&&!B.tombe?0:.5;A.addScaledVector(v3,e*w);C.addScaledVector(v3,-e*(1-w))}}
    for(let i=0;i<NB;i++){const Q=B.Q[i],y=level(Q.x,Q.z)+RB(i)*.9;if(Q.y<y){Q.y=y;const P=B.P[i];P.x=mix(P.x,Q.x,.55);P.z=mix(P.z,Q.z,.55);P.y=y}}}}
  peauB(B)}
 const lancer36=S=>{if(S.g36)return S.g36;const g=S.g36=new T.Group();weaponModel(g,'spear',S.p);g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false}});g.matrixAutoUpdate=false;const s=S.sang36=new T.Mesh(gBois,chairM);s.visible=false;s.frustumCulled=false;s.receiveShadow=true;g.add(s);world.add(g);return g}
 const dresser=S=>{const L=S.L36,g=lancer36(S);v1.copy(L.D).negate();v2.crossVectors(v1,L.X).normalize();m2.makeBasis(L.X,v2,v1).setPosition(L.g.x,L.g.y,L.g.z);g.matrix.copy(m2);g.matrixWorldNeedsUpdate=true;const {d}=S.corps36,de=L.s+d-.06,a=1.70,s=S.sang36;s.visible=de<a-.06&&S.u>T9.traverse;if(s.visible){s.position.z=-de;s.scale.set(1,1,a-de)}}
 const ranger36=S=>{if(S.g36){S.g36.removeFromParent();S.g36=null}S.p.sword.visible=S.p.armed}
 const film=A.outils.film([0,{w:0,b:[.50,.12,.20],a:[.02,.22,-.46],l:[-.04,.02],c:{rx:.10,ry:-.66,rz:-.03,bas:.17,tx:.05,ty:.54},s:[-.02,.34,.10,-.42]}],[1,{w:1,b:[.34,.26,-.44],a:[-.16,.22,-.78],l:[.10,.05],c:{rx:.24,ry:.06,rz:0,bas:.20,tx:-.10,ty:0},s:[-.06,-.40,.06,.44]}],[1+T9.traverse,{c:{rx:.30,ry:.18,bas:.22}}],[1+T9.leve,{c:{rx:.24,ry:.10,bas:.21}}],
  [1+1.62,{c:{rx:-.06,ry:.04,bas:.07,tx:.10},s:[-.10,-.20,.10,.22],v:1}],[1+T9.plante,{c:{rx:.20,ry:0,bas:.21,tx:.12}}],[1+T9.plante+.26,{c:{rx:.02,bas:.08,tx:.36}}],[1+T9.lache,{}],[1+T9.lache+.42,{b:[.62,.06,-.10],a:[-.58,.10,-.14],l:[-.3,-.4],c:{rx:-.08,bas:.03,tx:.30},s:[-.03,.03,.04,-.05],v:1}],[1+T9.g3,{c:{tx:.10}}],
  [1+T9.sol+.12,{c:{rx:.08,tx:-.20}}],[1+T9.pied,{}],[1+T9.pied+.40,{c:{rx:.26,bas:.17,tx:-.16},s:[-.12,-.06,.12,.06]}],[1+T9.tire1,{}],[1+T9.tire1+.16,{c:{rx:.02,bas:.10,tx:.06},v:1}],[1+T9.tire2-.06,{c:{rx:.24,bas:.17,tx:-.10}}],[1+T9.tire2+.18,{c:{rx:-.08,bas:.08,tx:.12},v:1}],[1+T9.sort-.07,{c:{rx:.28,bas:.20,tx:-.12}}],[1+T9.sort+.18,{b:[.40,.62,-.40],a:[-.44,.30,-.36],l:[.1,1.50],c:{rx:-.24,bas:.02,tx:.20},s:[-.10,.14,.12,.20],v:1}],
  [1+T9.foule+.20,{b:[.40,.96,-.22],a:[-.56,.10,-.16],l:[.04,1.46],c:{rx:-.10,tx:.14,bas:-.01,ty:0},s:[-.06,.05,.06,-.04]}],[1+T9.foule+1.55,{}],[1+T9.foule+2.0,{b:[.52,.16,-.34],l:[.10,1.52],c:{rx:.02,tx:-.02}}],[1+T9.fin+.3,{}])
 const calme=p=>{const e=p.elan9;if(e){e.lx=p.x;e.lz=p.z;e.vx=e.vz=0}}
 style.geste=S=>{const p=S.p,u=S.u;if(p.elan9)p.elan9.t=9;calme(p);calme(S.q);const m=S.geste=A.outils.poser(p,film,u<0?0:1+u),main=p.gaucher?-1:1
  if(u<0){const w=etape(.25,1.15,S.t),x=.75*etape(F.T.lache+.20,F.T.lache+F.T.arrive+.20,S.t)**3,o=film[0],n=film[1];m.b=o.b.map((v,i)=>mix(v,n.b[i],x));m.a=o.a.map((v,i)=>mix(v,n.a[i],x));for(const k of ['rx','ry','rz','bas','tx','ty'])m[k]=mix(o.c[k]||0,n.c[k]||0,x)*w;m.w=w;p.point=o.l.map((v,i)=>mix(i?.44:-.337,mix(v,n.l[i],x),w));m.s=w>.4?o.s:null}
  if(p.gaucher){const a9=m.a;m.a=[-m.b[0],m.b[1],m.b[2]];m.b=[-a9[0],a9[1],a9[2]];for(const k of ['ry','rz','ty'])m[k]*=-1;if(p.point)p.point[0]*=-1}
  const L=S.L36,k9=u<0||!L?0:u<T9.lache?1:u<T9.lache+.22?1-ease((u-T9.lache)/.22):u<T9.pied+.16?0:u<T9.sort+.10?ease(clamp((u-T9.pied-.16)/.24)):1-ease(clamp((u-T9.sort-.10)/.16))
  if(k9>0){const reprend=u>T9.lache+.3;p.body.updateWorldMatrix(true,false);m1.copy(p.body.matrixWorld).invert();const sur=l=>v4.copy(L.g).addScaledVector(L.D,l).applyMatrix4(m1).toArray(),arme=p.gaucher?'a':'b',autre=p.gaucher?'b':'a',l1=reprend?.30:0,l2=reprend?.66:mix(.62,.50,etape(T9.leve,T9.plante,u));const x=sur(l1);m[arme]=m[arme].map((v,i)=>mix(v,x[i],k9));if(!hasShield(p)&&armsLeft(p)>1){const y=sur(l2);m[autre]=m[autre].map((v,i)=>mix(v,y[i],k9))}
   if(p.point){const c=p.h,az=atan2(-(L.D.x*cos(c)-L.D.z*sin(c)),-(L.D.x*sin(c)+L.D.z*cos(c))),el=Math.asin(clamp(L.D.y,-1,1));p.point=[mix(p.point[0],el>1.3?0:az,k9),mix(p.point[1],el,k9)]}}
  p.pose=(A9,B9)=>{A9.lerp(v2.set(...m.a),m.w);B9.lerp(v3.set(...m.b),m.w)}}
 {const c0=fight.corps,K9=['px','py','pz','rx','ry','rz','tx','ty','tz'];fight.corps=(p,d)=>{const o=c0?.(p,d),S=F.S,m=p.mise9;if(!o||!m||p!==S?.p||S.style!==style)return o;const w=etape(.25,1.0,S.t);for(const k of K9)o[k]=mix(o[k]||0,m[k]||0,w);return o}}
 {const k0=keyPose;keyPose=p=>{const o=k0(p),S=F.S;if(!o||p!==S?.p||S.style!==style)return o;const w=1-etape(.25,1.0,S.t);o.pos.multiplyScalar(w);o.rot.set(o.rot.x*w,o.rot.y*w,o.rot.z*w);o.tour*=w;o.sweep*=w;return o}}
 {const an=animate;animate=function(p,d){an(p,d);const S=F.S;if(S&&S.style===style&&p===S.p){p.rig.position.z*=1-etape(.25,1.0,S.t);if(S.g36)p.sword.visible=false}}}
 style.contact=S=>{const q=S.q,p=S.p;q.h=S.h+PI;q.dir=S.h;q.root.rotation.y=q.h;q.root.updateMatrixWorld(true);libre(q,true);S.Qx=[q.x,q.z];S.Px=[p.x,p.z];S.B36=q.floor;S.corps36=corpsDe(q);S.hy36=clamp(v1.setFromMatrixPosition(q.body.matrixWorld).y,q.floor+.60,q.floor+.84)+MILIEU;{const x=q.x-S.x,z=q.z-S.z;S.Q=[x*S.av[0]+z*S.av[2],x*S.dr[0]+z*S.dr[2]]}
  const main=p.gaucher?-1:1,{v,d}=S.corps36;S.az36=-.10*main;const dist=(q.x-p.x)*S.av[0]+(q.z-p.z)*S.av[2];S.e36=clamp(LONG+v-dist-.42,0,1.2);S.tour36=S.cam;S.cote36=S.cam
  {const k=LONG-SORT-d-.24,h=S.h+PI;S.pl36=placer(q.x+sin(h)*k*-1*-1,q.z+cos(h)*k,h,q.floor)||[q.x-S.av[0]*k,q.z-S.av[2]*k]}
  const s0=hasShield(p)?-main:S.cam;for(const s of [s0,-s0]){let ok=true;for(const [l,c] of [[.5,3.2],[-.6,3.0],[1.6,2.0]]){const x=S.pl36[0]+S.av[0]*l+S.dr[0]*c*s,z=S.pl36[1]+S.av[2]*l+S.dr[2]*c*s;if(level(x,z)-q.floor>.5||hypot(x,z)>19.6)ok=false}if(ok){S.cam=s;break}}S.tour36=S.cam;S.cote36=S.cam
  S.C=[q.x,q.floor+1,q.z];coupCote.mines?.(q);percer(q,S.corps36);lancer36(S);etat(S,0)
  S.mimes29=[[0,'serre31',0,.05,0,.12,1],[T9.voit-.08,'quoi31',0,.10,.04,.22,.2],[T9.voit+.38,'peur31',.05,-.06,0,.22,.9],[T9.leve,'peur31',0,.05,.05,.24,1],[T9.plante+.02,'serre31',0,0,0,.30,1],[T9.plante+.34,'sonne31',.1,.0,.08,.34,.2],[T9.g1-.06,'peur31',0,.10,0,.22,1],[T9.g1+.22,'ouf31',0,0,.05,.26,0],[T9.g2,'peur31',.1,.05,0,.22,1],[T9.g3,'peur31',0,.15,0,.24,1],[T9.sol,'serre31',0,0,0,.34,.8],[T9.sol+.32,'sonne31',0,.05,.08,.40,.1],[T9.main-.06,'ouf31',.04,.06,0,.30,.3],[T9.tombe,'sonne31',0,0,.05,.40,0],[T9.tire1,'serre31',0,0,0,.30,.9],[T9.tire1+.26,'quoi31',.05,.05,0,.24,.2],[T9.tire2,'serre31',0,0,0,.30,1],[T9.tire2+.28,'peur31',.05,.05,0,.24,.6],[T9.sort,'serre31',0,0,0,.30,1],[T9.sort+.34,'ouf31',.02,.04,0,.36,0],[T9.foule+1.5,'mort31',0,.05,.03,.50,0]];S.cils29=[[.02,.16],[T9.plante+.02,.14],[T9.sol+.02,.22],[T9.main+.28,.09],[T9.tire1+.2,.10],[T9.sort+.5,.12]]}
 style.avant=(S,ds)=>{const q=S.q,p=S.p,u=S.u;if(u<0)return;const L=etat(S,u),main=p.gaucher?-1:1,ca=cos(S.az36),sa=sin(S.az36),fx=S.av[0]*ca+S.dr[0]*sa,fz=S.av[2]*ca+S.dr[2]*sa,X=L.X
  {const r=hypot(L.C.x,L.C.z),k=r>19.1?19.1/r:1;q.x=L.C.x*k;q.z=L.C.z*k;q.h=S.h+PI;q.dir=S.h;q.floor=level(q.x,q.z)}
  const k1=ease(clamp(u/.50)),k2=ease(clamp((u-T9.leve)/(T9.plante-.25-T9.leve))),k3=ease(clamp((u-T9.lache)/.46)),k4=ease(clamp((u-T9.pied+.42)/.62)),k5=ease(clamp((u-T9.sort)/.22)),av9=mix(.58,.74,k2),co=mix(.30,.10,k2)*main,gx=L.g.x,gz=L.g.z
  let x=mix(S.Px[0],gx-fx*av9-X.x*co,k1),z=mix(S.Px[1],gz-fz*av9-X.z*co,k1),h=S.h;const [px,pz]=S.pl36;x=mix(x,px-fx*1.72,k3);z=mix(z,pz-fz*1.72,k3);const s=-S.cam,bx=px+X.x*.74*s-fx*.18,bz=pz+X.z*.74*s-fz*.18;x=mix(x,bx+X.x*s*.34*k5,k4);z=mix(z,bz+X.z*s*.34*k5,k4)
  if(k4>0)h+=angleDiff(atan2(-(px-bx),-(pz-bz)),S.h)*k4;const k6=ease(clamp((u-T9.foule+.02)/.10));if(k6>0)h+=angleDiff(atan2(-(fx*1.0+X.x*S.cam*.55),-(fz*1.0+X.z*S.cam*.55)),h)*k6
  const r=hypot(x,z),k=r>19.1?19.1/r:1;p.x=x*k;p.z=z*k;p.h=h;p.dir=h;p.floor=level(p.x,p.z)}
 const jeter9=(x,y,z,vx,vy,vz,s,l,c,o)=>F.poudre?.jette(4,x,y,z,vx,vy,vz,s,l,c,o),vif=typeof sangvif==='object'?sangvif:null
 const gicler=(P,D,n,f,ouvre=.5)=>{if(!vif?.on||!gore)return;for(let i=0;i<n;i++){const a=.4+.8*Math.random();vif.jeter([P.x+(Math.random()-.5)*.06,P.y+(Math.random()-.5)*.06,P.z+(Math.random()-.5)*.06],[D.x*f*a+(Math.random()-.5)*ouvre*f,D.y*f*a+(Math.random()-.3)*ouvre*f,D.z*f*a+(Math.random()-.5)*ouvre*f],.007+.013*Math.random()**2)}}
 const bord=(S,s)=>v3.copy(S.L36.C).addScaledVector(S.L36.D,s>0?S.corps36.d:-S.corps36.v)
 const rond=(x,y,z,n,v,s,c=0xe3e6ee)=>{for(let i=0;i<n;i++){const h=i/n*tau+Math.random()*.2,w=v*(.7+.6*Math.random());jeter9(x+sin(h)*.12,y+.05,z+cos(h)*.12,sin(h)*w,.15+.8*Math.random(),cos(h)*w,s*(.7+.6*Math.random()),.8+.7*Math.random(),c,{w:.42,p:.25})}}
 const OZ=1.5,flaque=(trait,coulee,v)=>{const g=ease(clamp(v/1.3)),r=mix(.03,.42,g);trait(-.10,OZ-.05,.12,OZ+.05,r,r*.9,.07);for(const [x,z,a,L,co,w0,w1,rb,re] of [[.20,.05,-.4,.62,.5,.10,.038,.060,.05],[-.22,.0,3.5,.66,-.5,.10,.038,.060,.10],[.10,-.20,-1.1,.55,.4,.09,.034,.056,.16],[-.12,.22,2.2,.52,.4,.09,.034,.054,.20],[.24,.16,.55,.58,-.4,.10,.036,.058,.26],[-.16,-.18,-2.2,.46,-.4,.08,.032,.052,.32]]){const u=1-Math.pow(1-clamp((v-.2-re)/1.2),3);if(u>0)coulee(x,z+OZ,a,L,co,w0,w1,rb,u)}}
 const YEUX=[[0,.0,.1,.5,1],[T9.voit,0,-.9,.0,-.9],[T9.voit+.36,0,.1,.0,.1],[T9.leve,0,-.3,.0,-.3],[T9.plante,.3,-.6,-.2,-.6],[T9.g1,0,-.8,0,-.8],[T9.sol,0,0,.6,.3],[T9.main-.05,.1,.1,.1,.1],[T9.tombe,0,-.2,.4,.2],[T9.tire1,.3,.6,.3,.6],[T9.foule,0,.1,0,.1],[T9.fin,0,0,0,0]]
 const marquer=S=>{if(typeof cratere29==='object'&&S.pl36&&!S.marque36){S.marque36=cratere29.poser(S.pl36[0],S.B36,S.pl36[1],S.h,.46);fatal.onde29?.(S,S.pl36[0],S.pl36[1],.8,{fentes:2.4,balaie:2.6})}}
 style.pas=(S,d,ds)=>{const u=S.u,q=S.q,p=S.p;coucher(S);if(u<0)return;const L=S.L36,o=q.trou36
  {let i=0;while(i<YEUX.length-2&&u>YEUX[i+1][0])i++;const a=YEUX[i],b=YEUX[i+1],k=ease(clamp((u-a[0])/(b[0]-a[0])*1.6));q.regard18=[1,2,3,4].map(j=>mix(a[j],b[j],k)).concat(0)}
  if(S.g36)dresser(S);if(o){o.L[0].visible=u>.03;o.L[1].visible=u>.44}
  if(u>=.02)S.uneFois('entre',()=>{gicler(bord(S,-1),v2.copy(L.D).negate(),16,2.4,.7);S.vol36=[]
   if(hasShield(q)){q.ecu=false;signal('shield',{p:q,h:q.h+PI});const o=heap.findLast(x=>x.owner===q&&x.quoi==='ecu');if(o)S.vol36.push([o,4.2,-2.6,1.3,4])}
   if(q.armed&&q.weapon!=='hands'){const o=fight.unhand(q,S.h,.5)?.flying;if(o)S.vol36.push([o,.2,-.7,-2.0,1.5])}
   {const o=F.envoler?.(S,{vers:[0,0],haut:.2});if(o)S.vol36.push([o,1.2,-2.7,2.6,5])}
   for(const [o,l,c,y,w] of S.vol36){o.v.set(S.av[0]*l+S.dr[0]*S.cam*c,y,S.av[2]*l+S.dr[2]*S.cam*c);o.w?.set(-S.dr[0]*w,.6,-S.dr[2]*w)}})
  if(S.vol36&&u<.50)for(const [o,l,c,y,w] of S.vol36){const k=d*.85;o.g.position.x+=o.v.x*k;o.g.position.y=max(o.g.position.y+y*k,S.B36+.12);o.g.position.z+=o.v.z*k;o.g.quaternion.premultiply(q1.setFromAxisAngle(v1.set(-S.dr[0],.2,-S.dr[2]).normalize(),k*w))}
  if(u>=.47)S.uneFois('sort',()=>{gicler(bord(S,1),L.D,40,4.2,.55);p.filSang=.75;secousse?.(.45);clameur?.(.8)})
  if(u>T9.traverse&&u<T9.sol&&vif?.on&&gore){S.gou36=(S.gou36||0)+d*(u<T9.leve?14:26);while(S.gou36>1){S.gou36-=1;bord(S,Math.random()<.5?1:-1);vif.jeter([v3.x+(Math.random()-.5)*.1,v3.y-.04,v3.z+(Math.random()-.5)*.1],[(Math.random()-.5)*.4,-.2-.5*Math.random(),(Math.random()-.5)*.4],.007+.009*Math.random())}}
  if(u>=T9.plante)S.uneFois('plante',()=>{const [x,z]=S.pl36,y=S.B36;secousse?.(.9);rond(x,y,z,44,3.0,.30);rond(x,y,z,22,1.2,.34,0xcfc3b0);marquer(S);signal('fatal',{acte:'sol',p,q});tribunes.chutBut=0;clameur?.(1.4);cheer(1)})
  if(u>=T9.sol-.27)S.uneFois('net',()=>{const [x,z]=S.pl36,P=(l,c)=>[x+S.av[0]*l+S.dr[0]*S.cam*c,z+S.av[2]*l+S.dr[2]*S.cam*c];F.degager?.([[...P(3.1,.8),...P(1.0,0)],[...P(2.2,2.1),...P(.7,.3)],[...P(3.2,1.3),...P(1.0,.1)]])})
  for(const [t9,k] of [[T9.g1,.4],[T9.g2,.5]])if(u>=t9)S.uneFois('g'+t9,()=>gicler(bord(S,-1),v2.set(0,-1,0),9,1.2,.6))
  if(u>=T9.sol)S.uneFois('sol',()=>{const [x,z]=S.pl36,y=S.B36;secousse?.(.7);rond(x,y,z,40,2.6,.34);gicler(v3.set(x,y+.12,z),v2.set(0,1,0),26,1.7,1.3);if(vif?.on&&gore){const h=q.h+PI,s=sin(h),c=cos(h);m1.makeRotationY(h).setPosition(x-s*OZ,y,z-c*OZ);vif.commencer(m1,{});vif.neuf=true}})
  if(vif?.on&&gore&&u>=T9.sol+.12)vif.verser(flaque,u-T9.sol-.12)
  if(gore)derouler(S,d)
  if(u>=T9.sort)S.uneFois('sortie',()=>{const [x,z]=S.pl36;gicler(v3.set(x,S.B36+S.corps36.v*2,z),v2.set(0,1,0),44,3.4,.45);secousse?.(.35)})
  if(u>=T9.foule)S.uneFois('foule',()=>{ranger36(S);tribunes.chutBut=0;cheer(2);clameur?.(1.8)})
  if(u>T9.voit&&u<T9.leve)tribunes.chutBut=max(tribunes.chutBut||0,.8);if(vif?.on)vif.avancer(ds);if(S.marque36)cratere29.avancer(d)}
 const debout=()=>clamp((1.05-camera.aspect)/.4)
 style.vue=(S,O)=>{const {la,courbe,autour,sortir}=O,t9=S.t,u=S.u,P9=F.T,g=S.cam||1,B=S.sol,P1=debout()
  if(u<0){const M9=(A9,B9)=>A9.map((v,i)=>mix(v,B9[i],P1)),[l,c0,y]=la(S,S.p,1),[m,e,h]=la(S,S.q,1),K=[[.42,...autour(2.42,3.0,.92,.12),.50,.05,1.45,54,.0,0],[P9.moi-.42,...autour(1.90,2.8,.40,.12),.42,.05,1.30,52,.05,0],
    [P9.moi-.40,l+1.34,c0+g*1.50,y+.02,l+.24,c0+g*.24,y-.10,43,.08*g,1],[P9.moi+.50,l+1.14,c0+g*1.20,y+.10,l+.02,c0+g*.02,y-.08,34,.03*g,1],[P9.moi+.52,m-1.26,e+g*1.50,h-.06,m-.02,e,h-.02,31,.03*g,1],[P9.lui+.44,m-1.10,e+g*1.32,h+.02,m-.02,e,h-.02,28.5,.02*g,1],
    M9([P9.lui+.46,m+.04,e+g*1.22,B+1.44,l+.60,c0+.04,B+1.14,54,-.03*g,0],[P9.lui+.46,m-.78,e+g*.56,B+.92,l+.10,c0+.10,B+1.16,52,-.03*g,0]),M9([P9.lache+.62,m+.08,e+g*1.10,B+1.36,l+.95,c0,B+1.08,50,-.02*g,0],[P9.lache+.62,m-.66,e+g*.50,B+.95,l+.20,c0+.10,B+1.16,46,-.02*g,0]),M9([P9.lache+1.10,m+.08,e+g*1.05,B+1.34,l+1.15,c0,B+1.04,48,-.02*g,0],[P9.lache+1.10,m-.64,e+g*.48,B+.96,l+.20,c0+.10,B+1.16,45,-.02*g,0])]
   S.vue0=courbe(K,t9);return sortir(S.vue0,{serre:1,k:etape(0,.62,t9),de:t9<.7,net:t9>P9.moi-.41&&t9<P9.lui+.40?(w9=>({x:w9.x,z:w9.z,y:S.sol,r:1.6}))(t9<P9.moi+.51?S.p:S.q):null},1)}
  const L=S.L36||etat(S,u),en=(x,z)=>{const X=x-S.x,Z9=z-S.z;return [X*S.av[0]+Z9*S.av[2],X*S.dr[0]+Z9*S.dr[2]]},[cl,cc]=en(L.C.x,L.C.z),cy=L.C.y,[pl,pc]=en(...S.pl36),G9=S.B36,o=(t,a,b,f,r=0)=>[t,...a,...b,f,r,0],F1=v=>v+v*.20*P1,z9=1+.34*P1
  if(u<T9.voit-.04){const k=ease(clamp(u/(T9.voit-.06))),w=mix(-.72,.92,k),r=mix(1.95,2.15,k)*z9;return sortir([cl+sin(w)*r,cc+g*cos(w)*r,mix(1.24,1.52,k)+G9,cl+mix(-.22,.22,k),cc,cy+mix(.27,.22,k),F1(mix(47,50,k)),mix(-.03,.04,k)*g,0],{serre:.7,dessus:1,biais:0},1,true)}
  if(u<T9.leve-.02)return sortir(courbe([o(T9.voit-.04,[cl-1.36*z9,cc-g*1.04*z9,cy+.34],[cl-.10,cc,cy+.33],F1(50),-.02*g),o(T9.leve-.02,[cl-1.22*z9,cc-g*.88*z9,cy+.28],[cl-.08,cc,cy+.40],F1(46),0)],u),{serre:.4,dessus:1,biais:0},1,true)
  if(u<T9.lache){const k=ease(clamp((u-T9.leve)/(T9.plante-T9.leve))),w=mix(1.42,.26,k),r=mix(3.1,3.5,k)*z9;const [pw]=en(S.p.x,S.p.z);return sortir([pl+cos(w)*r,pc+g*sin(w)*r,G9+mix(.46,.34,k),mix((cl+pw)/2+.10,pl-.05,k),pc,G9+mix(1.12,1.42,k)+.06*clamp((u-T9.plante)*2),F1(mix(54,53,k)),mix(.04,-.02,k)*g,0],{serre:.4,dessus:1,biais:0},1,true)}
  if(u<T9.sol-.26){const k=clamp((u-T9.lache)/(T9.sol-.26-T9.lache)),w=mix(.30,-.10,ease(k)),r=mix(2.75,2.55,k)*z9;return sortir([pl+cos(w)*r,pc+g*sin(w)*r,G9+max(cy-G9-.75,.42),pl,pc,cy-.02,F1(mix(48,50,k)),.02*g,0],{serre:.4,dessus:1,biais:0},1,true)}
  if(u<T9.pied+.16)return sortir(courbe([o(T9.sol-.26,[pl+3.05*z9,pc+g*.75,G9+.56],[pl+.30,pc,G9+.78],F1(47),0),o(T9.sol+.25,[pl+2.80*z9,pc+g*.62,G9+.46],[pl+.40,pc,G9+.74],F1(44),0),o(T9.pied+.16,[pl+2.60*z9,pc+g*.50,G9+.44],[pl+.45,pc,G9+.72],F1(42),0)],u),{serre:.4,dessus:1,biais:0},1,true)
  if(u<T9.foule-.02)return sortir(courbe([o(T9.pied+.18,[pl+2.15*z9,pc+g*2.05*z9,G9+.62],[pl+.18,pc-g*.12,G9+.92],F1(48),.02*g),o(T9.sort-.05,[pl+1.95*z9,pc+g*1.85*z9,G9+.58],[pl+.16,pc-g*.14,G9+.94],F1(46),0),o(T9.foule-.02,[pl+2.05*z9,pc+g*1.95*z9,G9+.62],[pl+.10,pc-g*.20,G9+1.10],F1(52),-.02*g)],u),{serre:.4,dessus:1,biais:0},1,true)
  return sortir(courbe([o(T9.foule,[pl+2.75*z9,pc+g*1.05*z9,G9+.46],[pl+.10,pc-g*.30,G9+1.08],F1(49),.02*g),o(T9.fin,[pl+3.10*z9,pc+g*1.20*z9,G9+.56],[pl+.10,pc-g*.28,G9+1.10],F1(48),0)],u),{serre:.4,dessus:1,biais:0},1,true)}
 F.styles.unshift(style)
 {const B=typeof bande18==='object'?bande18:null;if(B){B.fiches.lance=[style.coup,14.9,1.24];const v0=B.aVenir,porte9=p=>p?.armed&&p.weapon==='spear';B.aVenir=()=>{const L=v0();if(Z.on&&gore&&F.on&&bot&&fatal.libre()&&!roam?.active&&(porte9(a)||porte9(b))&&!L.includes('lance'))L.push('lance');return L}}}
 style.fin=S=>{const q=S.q;q.regard18=null;tribunes.chutBut=0;ranger36(S);if(S.u>=0&&S.pl36&&S.L36&&S.u<T9.fin-.2){marquer(S);if(q.trou36)for(const g of q.trou36.L)g.visible=true;etat(S,T9.foule+1);const L=S.L36;q.x=L.C.x;q.z=L.C.z;q.floor=level(q.x,q.z);const m=q.agonie?.mou36;if(m){const v=x=>[x.x,x.y,x.z];m.L={C:[0,L.C.y-q.floor,0],D:v(L.D),Y:v(L.Y),g:[L.g.x-q.x,L.g.y-q.floor,L.g.z-q.z],s:L.s};m.u=T9.foule+1;m.pose=m.choc=m.sorti=1;m.cote=S.cote36}}}
 {const c0=contacts;contacts=(...r)=>{if(F.S?.style!==style)return c0(...r);for(const p of fighters)terrain(p)}}
}
//@@ onde-choc.js
'use strict'
const ondeChoc={on:true,actif:false,reste:0,L:[]}
if(!R.software&&typeof fatal==='object'&&fatal.styles&&typeof orages==='object'&&orages.outils13?.rafale&&typeof piste==='object'&&piste?.sol){
 const Z=ondeChoc,F=fatal,{PREMUL,voile,naitre,cacher,uT,rafale}=orages.outils13,poudre=orages.poudre,v1=V(),NA=144,NV=12,NS=17,BORD=20.3,CORNICHE=2.52
 const u=Z.u={uVoile:voile,uT,uJourC:poudre.u.uJourC,uOmbreC:poudre.u.uOmbreC,uSoleil:ciel.commun.uSoleil,uO:{value:new T.Vector4(0,0,0,0)},uF:{value:new T.Vector4(.4,1,0,0)},uTeinte:{value:V(.88,.92,1)}}
 let anneau=null,sols=null
 naitre(()=>{
  const g=new T.BufferGeometry(),P=new Float32Array((NA+1)*NS*3),I=[];let n=0;for(let i=0;i<=NA;i++)for(let j=0;j<NS;j++){P[n++]=i/NA*tau;P[n++]=j<NV?j/(NV-1)*2-1:2+(j-NV)/(NS-NV-1);P[n++]=0}
  for(let i=0;i<NA;i++)for(let j=0;j<NS-1;j++){if(j===NV-1)continue;const a=i*NS+j,b=a+NS;I.push(a,b,a+1,b,b+1,a+1)}g.setAttribute('position',new T.BufferAttribute(P,3));g.setIndex(I);sols=g.attributes.position;sols.setUsage(T.DynamicDrawUsage)
  anneau=Z.anneau=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:u,vertexShader:`uniform vec4 uO,uF;varying vec3 vN,vP;varying float vH,vS;
   float al9(float a){return .46*sin(a*5.+uF.w*1.7)+.30*sin(a*11.-uF.w*2.3+1.7)+.24*sin(a*23.+uF.w*3.9+4.1)+.16*sin(a*47.-uF.w*5.1);}
   float pr9(float s){float t=smoothstep(-1.,.45,s);return smoothstep(1.,.45,s)*t*t;}
   void main(){float a=position.x,s=position.y,g=al9(a),W=uF.y*(1.+.22*g),H=uF.x*(1.+.42*g);vec3 e=vec3(sin(a),0.,cos(a));vS=s;
    if(s>1.5){float v=s-2.,r=max(.04,uO.z+.30*W-.55*W*v*v+.16*g*min(1.,uO.z*.4));vP=vec3(uO.x,position.z+.02+v*H*2.7,uO.y)+e*r;vN=normalize(e+vec3(0.,.55,0.));vH=1.-v;}
    else{float r=max(.04,uO.z+s*W+.16*g*min(1.,uO.z*.4)),h=pr9(s),k=(pr9(s+.05)-h)*H/(.05*W);vN=normalize(vec3(-k*e.x,1.,-k*e.z));vP=vec3(uO.x,position.z+.012+h*H,uO.y)+e*r;vH=h;}
    gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
   fragmentShader:`uniform sampler2D uVoile;uniform vec4 uO,uF;uniform vec3 uJourC,uOmbreC,uSoleil,uTeinte;varying vec3 vN,vP;varying float vH,vS;
   void main(){float bord=smoothstep(20.65,19.9,length(vP.xz));if(bord<=0.)discard;vec2 q=vP.xz-uO.xy,e=q/max(.05,length(q));float a,w,x,y;
    if(vS>1.5){float v=vS-2.,b=atan(q.x,q.y)*max(1.2,uO.z);vec2 l=vec2(b*.21+uF.w*.12,v*.46-uF.w*.80);w=texture2D(uVoile,l).r;x=texture2D(uVoile,l*2.3+.37).r;y=texture2D(uVoile,l*5.3+.11).g;
      a=smoothstep(.10,.80,(1.-v)*(.22+1.15*w)+.30*(x-.5)+.18*(y-.5)-.30*v)*smoothstep(0.,.10,v)*.80*uF.z*uO.w*smoothstep(1.1,3.2,uO.z);}
    else{vec2 l=vP.xz*.40-e*uF.w*.55;w=texture2D(uVoile,l).r;x=texture2D(uVoile,l*2.7+.3-e*uF.w*.4).r;y=texture2D(uVoile,l*6.7+.7-e*uF.w*.9).g;a=smoothstep(.02,.62,vH*(.34+1.30*w)-.46*(1.-x)-.26*(1.-y)+.10)*uF.z;}
    vec3 Z9=cameraPosition-vP;float z9=length(Z9);a*=bord*smoothstep(.7,vS>1.5?4.2:2.2,z9)*mix(smoothstep(.05,.66,abs(dot(normalize(vN),Z9/z9))),1.,smoothstep(4.,11.,z9));if(a<.006)discard; // tout près de l'\u0153il, elle s'efface : une vague que l'on traverse n'est pas une vitre. Et là où on la voit par la tranche, elle fond : de la poussière n'a pas d'arête
    vec3 N=normalize(vN+vec3(e.x,0.,e.y)*(x-.5)*1.7+vec3(-e.y,0.,e.x)*(w-.5)*1.9+vec3(0.,1.,0.)*(y-.5)*.9);float j=clamp(.34+.72*dot(N,uSoleil)+(x-.5)*.8+(y-.5)*.35,0.,1.15);vec3 o=uTeinte*(uOmbreC*(1.-.50*j)+uJourC*j);
    gl_FragColor=vec4(linearToOutputTexel(vec4(max(o,0.),1.)).rgb*a,a);}`})));anneau.renderOrder=4;anneau.name='onde29'})
 const C=airs.uChoc29.value,D=airs.uChocB29.value,neige=()=>typeof neige12==='object'&&neige12.etat.x>.12
 const angle9=()=>Math.random()*tau
 const vu=(x,y,z)=>{v1.set(x,y,z).project(camera);return v1.z<1&&abs(v1.x)<1.35&&abs(v1.y)<1.5}
 const blanc=[0xdfe4ee,0xd5dbe7,0xe8ecf3],terre=[0xcdb18a,0xbfa27c,0xd8c19c],gris=[0xc9b79c,0xa8988a]
 F.onde29=(S,x,z,f=1,o={})=>{if(!Z.on)return null;if(Z.L[0]?.f>f*1.4&&Z.L[0].r<18)return Z.L[0]
  const y=level(x,z),fentes=o.fentes??(f>=.6?2.2+4.6*clamp(f-.5):0),balaie=o.balaie??2.0+4.4*clamp(f-.3),avant=C.w>.5&&hypot(C.x-x,C.y-z)<1.2?Z.fait:0
  if(fentes||balaie||!(C.w>.5))C.set(x,z,max(.05,avant),fentes||balaie?1:0);if(fentes||balaie)D.set(max(fentes,avant&&D.x||0),max(balaie,avant&&D.y||0),avant?D.z:Math.random(),f);Z.actif=true;Z.reste=16;Z.fait=max(avant,balaie*1.3)
  const portee=o.portee??99,w={x,y,z,f,portee,t:0,r:0,avant,dit:0,vus:new Set(),mur:portee<18,foule:o.foule===false||portee<18,nu:!!o.nu};Z.L=[w]
  u.uTeinte.value.set(...(neige()?[1.22,1.28,1.40]:[1.12,.90,.66]));if(anneau)anneau.visible=!o.nu
  const K=neige()?blanc:terre;if(o.gerbe!==false)for(let i=0;i<26*f;i++){const h=angle9(),d=.28+.40*Math.random(),v=.35+1.0*Math.random(),k=(3.2+4.6*Math.random())*Math.sqrt(f);poudre.jette(4,x+sin(h)*d,y+.05,z+cos(h)*d,sin(h)*v,k,cos(h)*v,.16+.26*Math.random(),.9+.8*Math.random(),i%4?K[i%3]:gris[i%2],{w:.55,p:-.9})}
  return w}
 const rayon=t9=>12.4*t9+5.0*(1-Math.exp(-t9*3.8))
 const pas=(w,d)=>{
  w.t+=d;const r0=w.r,r=w.r=rayon(w.t),f=w.f,K=neige()?blanc:terre,vif=clamp(1-r/23);if(C.w>0)C.z=max(C.z,min(r,60))
  if(anneau){const a=clamp(r/.7)*clamp((w.portee-r)/(.35*w.portee))*clamp((BORD+hypot(w.x,w.z)+.6-r)/3.2);anneau.visible=a>0&&!w.nu;if(a>0){u.uO.value.set(w.x,w.z,r,w.portee<18?0:1);
   u.uF.value.set((.10+.46*Math.exp(-r/7.5))*mix(.6,1,clamp(f)),.62+.060*r,a*mix(.55,1,clamp(f)),w.t);for(let i=0;i<=NA;i++){const h=i/NA*tau,y=level(w.x+sin(h)*r,w.z+cos(h)*r);for(let j=0;j<NS;j++)sols.array[(i*NS+j)*3+2]=y}sols.needsUpdate=true}}
  if(r<min(BORD+hypot(w.x,w.z),w.portee))for(let q=floor(r/.62);q>w.dit;w.dit++){const R9=(w.dit+1)*.62,n=min(90,18+R9*8)*Math.sqrt(f);for(let i=0;i<n;i++){const h=angle9(),R1=R9+.35*(Math.random()-.5),X=w.x+sin(h)*R1,Z9=w.z+cos(h)*R1;if(hypot(X,Z9)>BORD||!vu(X,w.y+.2,Z9))continue;const v=(4.2+3*Math.random())*vif;poudre.jette(4,X,level(X,Z9)+.08,Z9,sin(h)*v,.5+1.7*Math.random()*vif*f,cos(h)*v,.20+.32*Math.random()+.014*R9,.55+.85*Math.random(),K[i%3],{w:.58,p:.34,ton:1.25})}}
  if(r<w.portee)for(const o of heap){if(w.vus.has(o)||!o.rest||o.life<.5)continue;const P=o.g.position,dx=P.x-w.x,dz=P.z-w.z,l=hypot(dx,dz);if(l>r)continue;w.vus.add(o);const k=f*Math.exp(-l/9)*mix(.3,1,clamp((hypot(P.x-camera.position.x,P.z-camera.position.z)-1.8)/2.4)),s=l>.05?1/l:0;if(k<.12)continue;o.v.set(dx*s*1.7*k,.9+1.9*k,dz*s*1.7*k);
   o.w?.set(dz*s*7*k,(Math.random()-.5)*6*k,-dx*s*7*k);o.rest=o.down=false;o.bounce=1}
  if(r<w.portee)for(const o of barrels){if(o.state!=='ground'||w.vus.has(o))continue;const l=hypot(o.x-w.x,o.z-w.z);if(l>r)continue;w.vus.add(o);const k=f*mix(.35,1,Math.exp(-l/8));o.bond29={t:0,v:1.15+1.7*k,k,h:atan2(o.x-w.x,o.z-w.z)}}
  if(w.portee>18)rafale.value.set(w.x,w.z,r,1.5*f*Math.exp(-w.t*1.1))
  if(!w.foule&&r>11){w.foule=true;if(typeof cohue==='object'&&cohue.saut)Object.assign(cohue.saut,{t,f:min(1.7,.5+1.1*f),h:atan2(w.x-camera.position.x,w.z-camera.position.z),k:0,pres:f>.8?1:0})}
  if(!w.mur&&r>BORD-.8-hypot(w.x,w.z)*.92){w.mur=true;for(let i=0;i<150;i++){const h=angle9(),haut=i%5>1,R1=haut?20.62:20.2,X=R1*sin(h),Z9=R1*cos(h),y=haut?CORNICHE:.15;if(!vu(X,y,Z9))continue;const e=.4+.6*Math.random();if(haut)poudre.jette(4,X,y,Z9,-sin(h)*.5*e,.10,-cos(h)*.5*e,.14+.24*Math.random(),1.3+1.1*Math.random(),K[i%3],{w:.5*min(1,f),p:-1.15-.5*Math.random(),dans:.02+.5*Math.random()*Math.random()});else poudre.jette(4,X,y,Z9,-sin(h)*.8*e,1.5+2.2*e,-cos(h)*.8*e,.34+.30*Math.random(),1.0+.7*Math.random(),K[i%3],{w:.42*min(1,f),p:.10})}}}
 {const b0=barrelTick;barrelTick=function(d){b0(d);if(!Z.actif)return;for(const o of barrels){const q=o.bond29;if(!q)continue;if(o.state!=='ground'){o.bond29=null;o.penche=0;continue}q.t+=d;const T1=2*q.v/9.8,T2=T1*.42;let y=0;if(q.t<T1)y=q.v*q.t-4.9*q.t*q.t;else if(q.t<T1+T2){const s=q.t-T1;y=q.v*.42*s-4.9*s*s}const a=.20*q.k*Math.exp(-q.t*2.6)*sin(q.t*15);o.y+=max(0,y)+.36*abs(sin(a));o.rot=a*cos(q.h);o.penche=-a*sin(q.h);if(q.t>1.9){o.bond29=null;o.penche=0}}}}
 F.onde29.avancer=(S,d)=>{for(const w of Z.L)pas(w,min(d,.05));Z.L=Z.L.filter(w=>w.t<2.6);if(!Z.L.length){if(anneau)anneau.visible=false;rafale.value.w=0}}
 F.onde29.cacher=()=>{Z.L=[];Z.actif=false;Z.fait=0;C.w=0;if(anneau)anneau.visible=false;rafale.value.w=0;for(const o of barrels){o.bond29=null;o.penche=0}}
 listeners.push((name,e)=>{if(name==='round'||name==='town')F.onde29.cacher();if(name==='tick'&&Z.actif&&!F.S){F.onde29.avancer(null,e.d);Z.reste-=e.d;if(Z.reste<2.2)C.w=clamp(Z.reste/2.2);if(Z.reste<=0)F.onde29.cacher()}})
}
//@@ effroi.js
'use strict'
const effroi={on:true,H:[],P:[],w:null,max:[54,34],vol:22}
if(!R.software&&typeof ondeChoc==='object'&&typeof cohue==='object'&&typeof fatal==='object'){
 const E=effroi,F=fatal,BORD=20.3,CORNICHE=2.52,v1=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),m1=new T.Matrix4(),e1=new T.Euler(0,0,0,'YXZ'),c1=new T.Color(),un=V(1,1,1),zero=new T.Matrix4().makeScale(0,0,0)
 const vu=(x,y,z,k=1.25)=>{v1.set(x,y,z).project(camera);return v1.z<1&&abs(v1.x)<k&&abs(v1.y)<1.4},alea=(a,b)=>a+(b-a)*Math.random(),sobre=()=>1-.33*(typeof pace==='object'&&pace.leger||0)
 let M=null,feutres=null,pailles=null,volee=null,A9=null
 const tour=(L,n=13)=>{const P=[],C=[],I=[];for(let i=0;i<L.length;i++)for(let j=0;j<=n;j++){const a=j/n*tau,[r,y,t,ov=0]=L[i],o=1+ov*cos(a*2);P.push(r*o*sin(a),y+ov*.16*cos(a*2),r*cos(a)/o);C.push(t,t,t);if(i&&j<n){const k=(i-1)*(n+1)+j,q=k+n+1;I.push(k,q,k+1,k+1,q,q+1)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();return g}
 E.batir=()=>{if(M)return;M=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  const poser=(g,n)=>{const o=new T.InstancedMesh(g,M,n);o.instanceColor=new T.InstancedBufferAttribute(new Float32Array(n*3).fill(1),3);o.frustumCulled=false;o.castShadow=false;o.receiveShadow=false;o.visible=false;o.count=0;o.name='chapeaux29';world.add(o);return o}
  feutres=poser(tour([[.001,.235,1],[.10,.232,1.02],[.175,.200,1],[.205,.130,.94],[.214,.070,.90],[.217,.068,.38],[.219,.022,.38],[.222,.020,.92,.02],[.300,.004,1,.07],[.350,.022,1.04,.10],[.348,.014,.66,.10],[.222,-.004,.55,.02]]),E.max[0])
  pailles=poser(tour([[.001,.190,1],[.090,.190,1.05],[.165,.180,1],[.186,.150,.92],[.200,.060,.86],[.203,.058,.45],[.206,.022,.45],[.210,.016,.95],[.330,-.012,1.06],[.450,-.004,1],[.448,-.012,.70],[.210,-.010,.6]],15),E.max[1])
  if(typeof formePigeon==='function'){const n=E.vol,g=formePigeon();A9={};for(const k of ['vol','geste9','pas9']){const b=A9[k]=new T.InstancedBufferAttribute(new Float32Array(n*4),4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b)}volee=new T.InstancedMesh(g,matierePigeon(),n);volee.frustumCulled=false;volee.castShadow=false;volee.visible=false;volee.count=0;volee.name='volee29';world.add(volee)
   if(typeof layered!=='undefined'&&layered&&typeof etaler==='function'&&typeof degrossir14==='function')etaler((function*(){const A=g.attributes,[I]=yield* degrossir14(g,[[60,.0042]],{formes:[A.replie.array],traits:[[A.pl.array,4,[.012,.012,1,.02]],[A.aile.array,1,[1]]]});g.setIndex(new T.BufferAttribute(I,1))})(),'pigeons-arene')}}
 coulisses.file.push(()=>E.batir())
 E.lancer=w=>{if(!E.on||!M||w.portee<18)return;E.ranger();E.w=w;const L=[];for(const s of cohue.gens){if(!s||s.metier===11||Math.random()>(.34+.12*w.f)*sobre())continue;L.push([hypot(s.x-w.x,s.z-w.z),s])}L.sort((p,q)=>p[0]-q[0]);E.file=L;E.i=0;E.envol=E.pres=0}
 const partir=(s,f)=>{const paille=Math.random()<.4,k=paille?1:0,n=E.H.filter(h=>h.k===k).length;if(n>=E.max[k])return;const dx=s.x-E.w.x,dz=s.z-E.w.z,l=hypot(dx,dz)||1,dedans=Math.random()<.42,o=dedans?-alea(1.1,3.2):alea(.4,1.7),t9=alea(-1.3,1.3)
  c1.setHex(paille?[0xe6c374,0xd9b262,0xf0d594][n%3]:s.coiffe||0x9c4a3c);const S=paille?pailles:feutres;S.setColorAt(n,c1);S.instanceColor.needsUpdate=true
  const y=s.y+(.62+.36)*(s.taille||1);E.H.push({k,i:n,x:s.x,y,z:s.z,u:dx/l*o-dz/l*t9,v:alea(4.2,7.6)*mix(.8,1.1,clamp(f)),w:dz/l*o+dx/l*t9,q:new T.Quaternion().setFromAxisAngle(AXE9,s.h+alea(-.4,.4)),ax:V(alea(-1,1),alea(-.3,.3),alea(-1,1)).normalize(),om:alea(4,11),t:0,ph:alea(0,6),r:(s.taille||1)*alea(1.18,1.38),sol:false})}
 const AXE9=V(0,1,0),bruit=gain=>typeof remue29==='object'&&remue29.jouer('envol',{gain,plat:true})
 const fond=(x,z)=>{const r=hypot(x,z);return r<BORD-.35?level(x,z)+.012:r<21.3?CORNICHE+.30:2.52+.62*(r-21.3)/.93+.62}
 const poserH=h=>{const S=h.k?pailles:feutres;S.setMatrixAt(h.i,m1.compose(v1.set(h.x,h.y,h.z),h.q,un.setScalar(h.r*(h.g??1))));S.instanceMatrix.needsUpdate=true}
 const effaroucher=w=>{if(!volee)return;const X=w.x-camera.position.x,Z=w.z-camera.position.z,l=hypot(X,Z)||1,ux=X/l,uz=Z/l,b=camera.position.x*ux+camera.position.z*uz,c=camera.position.x**2+camera.position.z**2-20.55**2,d=-b+Math.sqrt(max(0,b*b-c)),h0=atan2(camera.position.x+ux*d,camera.position.z+uz*d);bruit(.55)
  for(let i=0;i<Math.round((E.vol-9)*sobre());i++){const s=i%2?1:-1,h=h0+s*alea(.05,.62),x=20.55*sin(h),z=20.55*cos(h);if(!vu(x,CORNICHE+.3,z,1.2))continue;const cap=h+PI+s*alea(-.35,1.25),v=alea(3.4,5.2)
   E.P.push({x,y:CORNICHE+.12,z,h:h+PI*alea(.7,1.3),cap,vit:0,but:v,t:-alea(0,.26),f:0,ph:alea(0,6),amp:0,di:0,incl:0,roul:0,monte:alea(3.0,4.6),vire:alea(-.5,.5),s:alea(1.7,2.15),sorte:[0,4,1,0,4,3,2][i%7]})}}
 const passer=()=>{if(!volee)return true;camera.getWorldDirection(v1);if(v1.y<-.42)return false;const l=hypot(v1.x,v1.z)||1,ux=v1.x/l,uz=v1.z/l,C=camera.position,sol=level(C.x,C.z);bruit(.95);for(let i=0;i<Math.round(9*sobre());i++){const s=(i%2?1:-1)*alea(.8,4.4),de=alea(-.4,3.4),v=alea(8.6,11.4),cap=atan2(ux,uz)+alea(-.16,.16)-s*.02;E.P.push({x:C.x-ux*de-uz*s,y:max(C.y,sol+1)+alea(1.2,2.2),z:C.z-uz*de+ux*s,h:cap+PI,cap,vit:v*.8,but:v/1.25,t:.3,f:1,ph:alea(0,6),amp:.9,di:.1,incl:.2,roul:0,monte:alea(.4,1.3),vire:alea(-.12,.12),s:alea(1.15,1.4),sorte:[0,1,4,0,3,1,4,2,0][i]})}return true}
 const pasP=(p,d)=>{p.t+=d;if(p.t<0)return;p.f+=(1-p.f)*min(1,d*13);const monte=p.t<1.5,plane=!monte&&sin(p.t*4.2+p.ph)>.35;p.ph+=d*(monte?64:plane?12:46);p.amp+=((monte?.98:plane?.08:.62)-p.amp)*min(1,d*10);p.di+=((plane?.2:.1)-p.di)*min(1,d*6);p.vit+=(p.but*1.25-p.vit)*min(1,d*2.6);p.cap+=p.vire*d
  const q=angleDiff(p.cap,p.h+PI);p.h+=clamp(q,-d*7,d*7);p.roul+=(clamp(-q*1.6,-.7,.7)-p.roul)*min(1,d*5);p.incl+=((monte?.50:.02)-p.incl)*min(1,d*6);p.x+=sin(p.cap)*p.vit*d;p.z+=cos(p.cap)*p.vit*d;p.y+=p.monte*min(1,p.t*5)*Math.exp(-max(0,p.t-1.4)*.5)*d}
 E.avancer=d=>{const w=E.w;if(!w&&!E.H.length&&!E.P.length)return
  if(w){while(E.i<E.file.length&&E.file[E.i][0]<w.r+.4){const s=E.file[E.i++][1];if(vu(s.x,s.y+.9,s.z))partir(s,w.f)}if(!E.pres&&w.r>hypot(camera.position.x-w.x,camera.position.z-w.z)+3.2)E.pres=passer()||w.r>27?1:0;if(!E.envol&&w.r>BORD-1.6-hypot(w.x,w.z)*.9){E.envol=1;effaroucher(w)}if(E.i>=E.file.length&&E.envol&&E.pres)E.w=null}
  let vifs=false
  const C9=camera.position,F9=typeof fatal==='object'&&fatal.S?.q?.face,D9=F9?v2.setFromMatrixPosition(F9.matrixWorld).sub(C9).length():0;if(D9>0)v2.multiplyScalar(1/D9)
  for(const h of E.H){const X9=h.x-C9.x,Y9=h.y-C9.y,Z9=h.z-C9.z,d9=hypot(X9,Y9,Z9);let g=clamp((d9-1.15)/.55);if(D9>0&&D9<5.5&&d9<D9-.3&&g>0)g*=clamp((.965-(X9*v2.x+Y9*v2.y+Z9*v2.z)/d9)/.03);if(h.sol){if(h.r&&g!==(h.g??1)){h.g=g;poserH(h)}continue}h.g=g;vifs=true;
   h.t+=d;const tombe=h.v<0;h.v=max(tombe?-2.5:-9,h.v-(tombe?4.6:7.4)*d);const f=Math.exp(-d*.8);h.u*=f;h.w*=f;const s=tombe?.55*sin(h.t*5.1+h.ph):0;h.x+=(h.u+s*cos(h.ph))*d;h.z+=(h.w+s*sin(h.ph))*d;h.y+=h.v*d;h.om*=Math.exp(-d*(tombe?1.5:.5));h.q.premultiply(q1.setFromAxisAngle(h.ax,h.om*d))
   const y=fond(h.x,h.z);if(tombe&&h.y-y<.6){e1.setFromQuaternion(h.q);q2.setFromEuler(e1.set(h.ph>5?PI:0,e1.y,0));h.q.slerp(q2,1-Math.exp(-d*9))}
   if(tombe&&h.y<=y){h.sol=true;h.y=y;if(hypot(h.x,h.z)>BORD-.35){h.r=0;(h.k?pailles:feutres).setMatrixAt(h.i,zero);(h.k?pailles:feutres).instanceMatrix.needsUpdate=true;continue}e1.setFromQuaternion(h.q);h.q.setFromEuler(e1.set(h.ph>5?PI:0,e1.y,0));if(h.ph>5)h.y+=.22*h.r;orages.poudre?.jette?.(4,h.x,y+.05,h.z,0,.35,0,.22,.7,0xdfe4ee,{w:.4,p:.2})}
   poserH(h)}
  for(const [S,k] of [[feutres,0],[pailles,1]])if(S){S.count=E.H.reduce((n,h)=>n+(h.k===k),0);S.visible=S.count>0&&!roam.active}
  if(volee){let n=0;for(const p of E.P){pasP(p,d);if(p.t<0||p.t>5.4||p.y>17)continue;e1.set(p.incl,p.h,p.roul);volee.setMatrixAt(n,m1.compose(v1.set(p.x,p.y,p.z),q1.setFromEuler(e1),un.set(p.s,p.s,p.s)));A9.vol.setXYZW(n,p.f,p.ph%tau,p.amp,p.di);A9.geste9.setXYZW(n,.01,.55,0,0);A9.pas9.setXYZW(n,p.sorte,p.s%1,0,0);n++}
   E.P=E.P.filter(p=>p.t<5.4&&p.y<=17);volee.count=n;volee.visible=n>0&&!roam.active;if(n){volee.instanceMatrix.needsUpdate=true;for(const k in A9)A9[k].needsUpdate=true}}
  E.vifs=vifs||E.P.length>0}
 E.ranger=()=>{E.H=[];E.P=[];E.w=null;E.file=[];for(const S of [feutres,pailles,volee])if(S){S.count=0;S.visible=false}}
 {const a0=F.onde29.avancer;F.onde29.avancer=(S,d)=>{a0(S,d);E.avancer(min(d,.05))}}
 {const l0=F.onde29;const f=(...x)=>{const de=ondeChoc.L[0],w=l0(...x);if(w&&w!==de)E.lancer(w);return w};Object.assign(f,l0);F.onde29=f}
 listeners.push((name,e)=>{if(name==='round'||name==='town')E.ranger();if(name==='tick'&&!F.S&&!ondeChoc.actif&&(E.vifs||E.w))E.avancer(e.d)})
}
//@@ coup-clou.js
'use strict'
const coupClou={on:true}
if(!R.software&&typeof fatal==='object'&&fatal.styles&&typeof empoigne==='object'&&empoigne.outils&&typeof cratere29==='object'){
 const Z=coupClou,F=fatal,A=apparat,{etape,secousse,clameur,onde}=A.outils,{repere,ici,vers,tourne,cote9,etatDe}=empoigne.outils,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e9=new T.Euler()
 const T9={cede:.40,mains:.78,pousse:1.26,voit:1.86,coup2:2.82,cede2:3.00,calme:4.30,penche:4.90,vise:5.70,toc:6.56,debout:7.20,foule:7.70,rend:99,fin:10.4}
 Z.T=T9
 const depuis=(K,u)=>{if(u<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(u<K[i][0]){const a=K[i-1],b=K[i],k=(u-a[0])/(b[0]-a[0]);return mix(a[1],b[1],b[2]===1?k*k:b[2]===2?1-(1-k)*(1-k):ease(k))}return K[K.length-1][1]}
 const BAS=[[0,.68],[.10,.58,2],[T9.cede,.53],[T9.cede+.11,-.46,1],[T9.cede+.24,-.30],[T9.cede+.40,-.34],[T9.pousse,-.34],[T9.pousse+.20,-.25],[T9.pousse+.36,-.345],[T9.coup2,-.34],[T9.coup2+.06,-.40,2],[T9.cede2,-.42],[T9.cede2+.10,-.76,1],[T9.cede2+.24,-.59],[T9.cede2+.44,-.62],[T9.toc,-.62],[T9.toc+.05,-.70,2],[T9.toc+.22,-.68],[99,-.68]]
 const plat=q=>{if(abs(q.floor)>.05||hypot(q.x,q.z)>17.6)return false;for(let i=0;i<14;i++){const a=i/7*tau+(i>6?.45:0),r=i>6?1.25:.65;if(abs(level(q.x+sin(a)*r,q.z+cos(a)*r)-q.floor)>.05)return false}return true}
 const style=Z.style={nom:'clou',lent:true,pres:1.52,son:'clou',coup:3.42,T:T9,
  convient:(p,q)=>Z.on&&bot&&fatal.libre()&&p.armed&&p.weapon==='hammer'&&p.geste==='plongeant'&&!p.art&&q.outfit!=='mannequin'&&!q.light&&!p.light&&!q.sanstete11&&!q.tronc10&&!q.jambes33&&plat(q),
  allure:S=>{const u=S.u;return u<T9.cede-.08?.035:u<T9.cede+.10?mix(.035,.60,etape(T9.cede-.08,T9.cede+.10,u)):u<1.1?.62:u<T9.coup2-.05?1:u<T9.cede2-.03?.05:u<T9.cede2+.12?mix(.05,.62,etape(T9.cede2-.03,T9.cede2+.12,u)):u<T9.cede2+1.1?mix(.62,1,etape(T9.cede2+.5,T9.cede2+1.1,u)):1}}
 style.debut=S=>{S.sens=S.sens31=1;S.cam=S.p.gaucher?-1:1;cratere29.tiedir?.()}
 agonie.poses.clou36=(p,o,A9,d)=>{
  repere(p,p.h);const S=F.S?.q===p&&F.S.style===style?F.S:null,cp=cos(p.h),sp=sin(p.h);let m=A9.mou37
  if(!m){const vu=etatDe(p).vu,loc=v=>{const x=v.x-p.x,z=v.z-p.z;return [cp*x-sp*z,v.y-p.floor,sp*x+cp*z]};m=A9.mou37={b0:loc(vu.b),M:[0,1].map(i=>loc(vu.M[i])),VM:[0,1].map(()=>[0,0,0]),u:0,a:[0,0,0,0,0],va:[0,0,0,0,0]}}
  const u=S?S.u:max(m.u,T9.debout+1.6)+d;d=clamp(u-m.u,0,.05);m.u=u;const k0=S?ease(clamp(u/.12)):1,bx=mix(m.b0[0],0,k0),bz=mix(m.b0[2],0,k0),by=mix(m.b0[1],depuis(BAS,u),k0)-(m.fond||0),x2=u-T9.cede2
  const flou=u-T9.mains,B=u<T9.cede?[-.10,0,-.36,.04,0]:u<T9.mains?[.06,0,.30,0,0]:u<T9.pousse?[.03*sin(flou*3.1),.06*sin(flou*3.7),-.16+.13*sin(flou*6.1),.18*sin(flou*6.1+1.5),.12*sin(flou*3)]:u<T9.voit?[-.16*sin(PI*clamp((u-T9.pousse)/.40)),0,-.04,.02,0]:u<T9.coup2?[.10,0,.46+.02*sin(u*46),.03*sin(u*31),0]
   :u<T9.cede2?[0,0,-.36,0,0]:u<T9.calme-.2?[0,0,-.12+.12*sin(x2*6.3),.17*sin(x2*6.3+1.5),.10*sin(x2*3)]:u<T9.vise-.5?[0,0,-.10+.05*sin(u*2.6),.10*sin(u*2.1),0]:u<T9.vise+.10?[0,0,.02,.05,.46*ease(clamp((u-T9.vise+.5)/.3))]:u<T9.toc-.34?[0,0,.02,-.05,-.42]:u<T9.toc?[0,0,.10,0,.04]:u<T9.toc+.14?[0,0,-.40,0,0]:[0,0,-.12+.07*sin((u-T9.toc)*3.2)*Math.exp(-(u-T9.toc)*.6),.12*sin((u-T9.toc)*3.2+1.4)*Math.exp(-(u-T9.toc)*.5)+.04,0]
  const K=u<T9.cede||u>=T9.coup2&&x2<.05||u>=T9.toc&&u<T9.toc+.14?[300,260,420,260,160]:[120,90,95,70,70],C9=u<T9.cede||x2<.05&&u>=T9.coup2?[24,22,30,24,18]:[15,13,10,9,11]
  if(u>=T9.cede&&!m.un){m.un=1;m.va[2]+=5;for(const v of m.VM)v[1]+=3.4}if(u>=T9.cede2&&!m.deux){m.deux=1;m.va[2]+=4;for(const v of m.VM)v[1]+=2.6}if(u>=T9.toc&&!m.trois){m.trois=1;m.va[2]-=9;for(const v of m.VM)v[1]+=1.5}
  {const n9=typeof acharne==='object'&&acharne.p===p&&acharne.n||0;if(!S&&n9>(m.n9??n9)){m.va[2]-=9;m.va[3]+=n9%2?4:-4;for(const v of m.VM)v[1]+=1.5;m.fond=min(.09,(m.fond||0)+.013)}m.n9=n9}
  const inv=q2;let reste=min(d,.05);do{const h=min(reste,1/120);reste-=h;for(let i=0;i<5;i++){m.va[i]+=((B[i]-m.a[i])*K[i]-m.va[i]*C9[i])*h;m.a[i]+=m.va[i]*h}m.a[2]=clamp(m.a[2],-.62,.55)
   inv.copy(tourne(q1,0,0,0)).invert().multiply(tourne(o.q,m.a[0],0,m.a[1]));const corps=(x,y,z)=>{const c=v2.set(x,y,z).applyQuaternion(inv);return [bx+c.x,by+c.y,bz+c.z]},lie=(q,v,a,mx,mn)=>{const X=q[0]-a[0],Y=q[1]-a[1],Z9=q[2]-a[2],l=hypot(X,Y,Z9)||1e-4,g=clamp(l,mn,mx);if(g!==l){const c=g/l;q[0]=a[0]+X*c;q[1]=a[1]+Y*c;q[2]=a[2]+Z9*c;const n=(v[0]*X+v[1]*Y+v[2]*Z9)/l;if((l>mx)===(n>0)){v[0]-=n*X/l;v[1]-=n*Y/l;v[2]-=n*Z9/l}}}
   for(const i of [0,1]){const s=cote9(i),q=m.M[i],v=m.VM[i],a=corps(s*.435,.47,0);let but,raide=90,fr=10,g9=0
    if(u<T9.cede)but=corps(s*.66,.66,-.34),raide=120
    else if(u<T9.mains-.12)but=corps(s*.60,1.02,-.04),raide=150,fr=9
    else if(u<T9.pousse-.06)but=[bx+s*.90,.115,bz-.12],raide=190,fr=13,g9=8
    else if(u<T9.voit+.20)but=[bx+s*.68,.115,bz-.24],raide=170,fr=14,g9=6
    else if(u<T9.coup2)but=[bx+s*(.52+.03*sin(u*23+i*2)),by+1.08+.03*sin(u*27+i),bz-.34],raide=120,fr=11
    else if(x2<.30)but=corps(s*.66,.98,-.06),raide=160,fr=10
    else if(u<T9.calme-.4)but=[bx+s*.62,.14,bz-.10],raide=60,fr=8,g9=8
    else but=[bx+s*.475,.112,bz-.335],raide=130,fr=13,g9=3
    v[1]-=g9*h;const f=Math.exp(-h*fr);for(let c=0;c<3;c++){v[c]+=(but[c]-q[c])*raide*h;v[c]*=f;q[c]+=v[c]*h}lie(q,v,a,.655,.24);if(q[1]<.112){q[1]=.112;if(v[1]<0)v[1]*=-.24;v[0]*=Math.exp(-h*9);v[2]*=Math.exp(-h*9)}}
  }while(reste>1e-6)
  ici(o.b,bx,by,bz);tourne(o.q,m.a[0],0,m.a[1]);o.k.copy(o.q);o.h.setFromEuler(e9.set(m.a[2],m.a[4],m.a[3],'YXZ'))
  const debout=by>.30;for(const i of [0,1]){const s=cote9(i);ici(o.M[i],...m.M[i]);if(u<T9.mains-.12||x2>=0&&x2<.30)vers(o.C[i],s*1,.1,.3);else if(u>=T9.voit+.20&&u<T9.coup2)vers(o.C[i],s*.9,-.5,.1);else vers(o.C[i],s*.8,.1,.7);ici(o.P[i],bx+s*(debout?.27:.20),debout?.151:by-.70,bz+(debout?.02:.02));vers(o.G[i],s*.55,.1,-1);tourne(o.F[i],debout?0:.9,-s*.25,0)}}
 const coucher=S=>{const p=S.q;if(S.couche||p.k!=='fall'||p.air||p.alt>.03)return;S.couche=max(S.u,1e-4);p.agonie={phase:'acharne',quoi:'acharne',pose:'clou36',enfoui:true,i:0,passe:.05,ne:t,t:0,res:0,graine:3,peur:0,patience:0,phi:0,cap:0,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0,L:[],bloc:0,pares:0,pareA:-9};Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,vy:0,done:true,whoosh:true,wobble:0,wobbleSpeed:0,sol:null,air:null})}
 const FILM=A.outils.film([0,{w:0,b:[.20,.96,-.04],a:[-.10,.90,-.08],l:[.04,2.35],c:{rx:-.14,bas:.06},s:[-.06,.10,.06,-.10]}],[1,{w:1,b:[.12,.70,-.42],a:[-.05,.58,-.34],l:[0,.42],c:{rx:.14,bas:0}}],[1+T9.cede-.05,{b:[.12,.64,-.44],a:[-.05,.52,-.36],l:[0,.36],c:{rx:.18}}],
  [1+T9.cede+.13,{b:[.12,.34,-.56],a:[-.04,.20,-.48],l:[0,.18],c:{rx:.26,bas:.16},v:1}],[1+T9.mains+.30,{b:[.12,.36,-.56],a:[-.04,.22,-.48],l:[0,.22],c:{rx:.22,bas:.12}}],[1+T9.pousse+.10,{}],
  [1+T9.voit+.30,{b:[.20,.98,.0],a:[-.10,.92,-.04],l:[.03,2.40],c:{rx:-.18,bas:0},v:1}],[1+T9.coup2-.26,{b:[.20,1.0,.02],a:[-.10,.94,-.02],l:[.03,2.52],c:{rx:-.24}}],
  [1+T9.coup2,{b:[.12,.36,-.56],a:[-.04,.22,-.48],l:[0,.20],c:{rx:.26,bas:.10},v:1}],[1+T9.cede2-.02,{b:[.12,.33,-.56],a:[-.04,.19,-.48],l:[0,.17]}],[1+T9.cede2+.12,{b:[.12,.12,-.60],a:[-.04,-.02,-.52],l:[0,.10],c:{rx:.46,bas:.30},v:1}],[1+T9.calme-.5,{b:[.12,.14,-.60],a:[-.04,0,-.52],l:[0,.12],c:{rx:.42,bas:.26}}],
  [1+T9.penche-.10,{b:[.24,-.10,-.46],a:[-.34,-.10,-.42],l:[1.28,-.12],c:{rx:.12,bas:.04}}],[1+T9.vise-.30,{c:{rx:.50,rz:.16,bas:.30,tx:.10,ty:.16}}],[1+T9.vise+.10,{c:{rx:.46,rz:-.12,tx:.06,ty:-.12}}],[1+T9.toc-.40,{b:[.24,.34,-.46],a:[-.36,-.36,-.36],l:[.05,.92],c:{rx:.40,rz:0,bas:.26,ty:0}}],[1+T9.toc-.12,{b:[.24,.40,-.44],l:[.05,1.06]}],
  [1+T9.toc,{b:[.16,.10,-.60],l:[.02,.10],c:{rx:.44,bas:.28},v:1}],[1+T9.toc+.26,{b:[.16,.14,-.58],l:[.02,.24],c:{rx:.42}}],[1+T9.debout+.40,{b:[.50,.42,-.24],a:[-.44,-.06,-.06],l:[.95,2.15],c:{rx:-.08,rz:0,bas:0,tx:.10,ty:0},v:1}],[1+T9.fin+.3,{}])
 const calme=p=>{const e=p.elan9;if(e){e.lx=p.x;e.lz=p.z;e.vx=e.vz=0}}
 style.geste=S=>{const p=S.p,u=S.u,film=FILM;if(p.elan9)p.elan9.t=9;calme(p);calme(S.q);const m=S.geste=A.outils.poser(p,film,u<0?0:1+u)
  if(u<0){const w=etape(.25,1.15,S.t),x=.8*etape(F.T.lache+.16,F.T.lache+F.T.arrive+.20,S.t)**2,o=film[0],n=film[1];m.b=o.b.map((v,i)=>mix(v,n.b[i],x));m.a=o.a.map((v,i)=>mix(v,n.a[i],x));for(const k of ['rx','ry','rz','bas','tx','ty','py'])m[k]=mix(o.c[k]||0,n.c[k]||0,x)*w;m.w=w;p.point=o.l.map((v,i)=>mix(i?.44:-.337,mix(v,n.l[i],x),w));m.s=w>.4?o.s:null}
  if(hasShield(p))m.a=[-.58,mix(.20,m.a[1],.22),-.32]
  if(p.gaucher){const a9=m.a;m.a=[-m.b[0],m.b[1],m.b[2]];m.b=[-a9[0],a9[1],a9[2]];for(const k of ['ry','rz','ty'])m[k]*=-1;if(p.point)p.point[0]*=-1}
  p.pose=(A9,B9)=>{A9.lerp(v2.set(...m.a),m.w);B9.lerp(v3.set(...m.b),m.w)}}
 {const c0=fight.corps,K9=['px','py','pz','rx','ry','rz','tx','ty','tz'];fight.corps=(p,d)=>{const o=c0?.(p,d),S=F.S,m=p.mise9;if(!o||!m||p!==S?.p||S.style!==style)return o;const w=etape(.25,1.0,S.t);for(const k of K9)o[k]=mix(o[k]||0,m[k]||0,w);return o}}
 {const k0=keyPose;keyPose=p=>{const o=k0(p),S=F.S;if(!o||p!==S?.p||S.style!==style)return o;const w=1-etape(.25,1.0,S.t);o.pos.multiplyScalar(w);o.rot.set(o.rot.x*w,o.rot.y*w,o.rot.z*w);o.tour*=w;o.sweep*=w;return o}}
 {const an=animate;animate=function(p,d){const S=F.S,lui=S&&S.style===style&&p===S.p;if(lui&&(S.bond37>.01||S.pas37>.001)){const f=p.floor,x=p.x,z=p.z,e=S.pas37||0;p.tuck=max(p.tuck||0,S.bond37*1.5);p.floor=f+S.bond37;p.x=x+S.av[0]*e;p.z=z+S.av[2]*e;try{an(p,d)}finally{p.floor=f;p.x=x;p.z=z}}else an(p,d);if(lui)p.rig.position.z*=1-etape(.25,1.0,S.t)}}
 const libre=(p,oui)=>{if(oui&&!p.vus37){p.vus37=[];p.root.traverse(o=>{if(o.isMesh&&o.frustumCulled){o.frustumCulled=false;p.vus37.push(o)}})}else if(!oui&&p.vus37){for(const o of p.vus37)o.frustumCulled=true;p.vus37=null}}
 listeners.push(name=>{if(name==='round'||name==='town')for(const p of fighters)libre(p,false)})
 style.contact=S=>{const q=S.q,p=S.p;libre(q,true);q.h=S.h+PI;q.dir=S.h;q.root.rotation.y=q.h;q.root.updateMatrixWorld(true);S.Qx=[q.x,q.z];S.Px=[p.x,p.z];{const x=q.x-S.x,z=q.z-S.z;S.Q=[x*S.av[0]+z*S.av[2],x*S.dr[0]+z*S.dr[2]]}
  S.C=[q.x,q.floor+1.45,q.z];S.tour37=2.62*S.cam;coupCote.mines?.(q)
  S.mimes29=[[0,'serre31',0,.05,0,.32,1],[T9.cede+.02,'peur31',0,.05,0,.22,1],[T9.mains,'sonne31',.06,.05,.10,.36,.2],[T9.pousse,'serre31',0,0,0,.30,1],[T9.voit-.10,'quoi31',0,-.12,0,.24,.2],[T9.voit+.34,'peur31',0,-.22,0,.20,1],[T9.coup2,'serre31',0,.05,0,.34,1],[T9.cede2+.30,'sonne31',.05,.05,.12,.40,.2],[T9.vise-.52,'quoi31',.14,0,0,.26,.1],[T9.vise+.10,'quoi31',-.14,0,0,.26,.1],[T9.toc-.32,'ouf31',0,-.04,0,.26,.4],[T9.toc,'serre31',0,.05,0,.34,1],[T9.toc+.30,'sonne31',.05,.10,.14,.44,.1],[T9.foule+1.4,'mort31',0,.05,.03,.55,0]];S.cils29=[[T9.mains+.30,.09],[T9.calme+.1,.12],[T9.penche+.3,.09],[T9.vise-.2,.08],[T9.toc+.6,.10]]}
 style.avant=(S,ds)=>{const q=S.q,p=S.p,u=S.u
  S.bond37=u<0?depuis([[0,0],[2.52,0],[3.16,.46,2],[3.42,.42,1]],S.t):depuis([[0,.42],[T9.cede-.03,.37],[T9.cede+.12,0,1]],u);S.pas37=u<0?(S.L-1.52)*ease(clamp((S.t-2.3)/1.1)):0;if(u<0)return
  q.x=S.Qx[0];q.z=S.Qx[1];q.floor=level(q.x,q.z);q.h=S.h+PI+S.tour37*ease(clamp((u-T9.cede2)/.34));q.dir=q.h+PI
  const l0=1.52,l=depuis([[0,l0],[T9.cede,l0],[T9.cede+.14,1.62,2],[T9.voit,1.62],[T9.coup2,1.60],[T9.cede2,1.60],[T9.cede2+.14,1.60,2],[T9.calme,1.60],[T9.penche,1.30],[T9.toc-.3,1.34],[T9.toc,1.52,2],[T9.debout,1.52],[T9.debout+.5,1.34]],u);p.x=S.Qx[0]-S.av[0]*l-S.dr[0]*S.Q[1]*0;p.z=S.Qx[1]-S.av[2]*l;p.h=S.h;p.dir=S.h}
 const jeter9=(x,y,z,vx,vy,vz,s,l,c,o)=>F.poudre?.jette(4,x,y,z,vx,vy,vz,s,l,c,o)
 const frapper=(S,f)=>{const q=S.q,B=q.floor;const H9=S.h+PI+S.tour37;cratere29.poser(q.x,B,q.z,S.h,f<.8?.46:.86,{droit:true,cabre:f<.8?1.2:2.1,devant:f<.8?S.h+PI*.5*S.cam:H9+PI,bas:f<.8?.5:.05});F.onde29?.(S,q.x,q.z,f,f<.8?{fentes:1.9,balaie:2.1}:{fentes:7.4,balaie:7.0})
  for(let i=0;i<60*f;i++){const h=i/(60*f)*tau+Math.random()*.2,v=(1.2+3.0*Math.random())*f;jeter9(q.x+sin(h)*.45,B+.06,q.z+cos(h)*.45,sin(h)*v,.5+2.4*Math.random()*f,cos(h)*v,(.26+.40*Math.random())*min(1,f),(1.0+1.1*Math.random())*(f<.8?.55:1),i%3?0xdfe4ee:i%2?0xc9b79c:0xa8988a,{w:.5,p:.28})}}
 const vif=typeof sangvif==='object'?sangvif:null
 const saigner=(S,n,f)=>{const q=S.q;if(!vif?.on||!gore)return;q.head.getWorldPosition(v1);for(let i=0;i<n;i++){const h=Math.random()*tau,v=(.5+1.5*Math.random())*f;vif.jeter([v1.x+sin(h)*.30,v1.y-.05+.2*Math.random(),v1.z+cos(h)*.30],[sin(h)*v,1.0+2.0*Math.random()*f,cos(h)*v],.006+.012*Math.random()**2)}}
 const YEUX=[[0,0,.4,.6,.2],[T9.mains,.5,-.3,.8,-.5],[T9.pousse,0,.3,2,.1],[T9.voit,0,-.9,3,-.8],[T9.coup2,0,-.6,.4,.3],[T9.cede2+.3,.5,.3,1,-.4],[T9.calme,-.4,-.2,1,.4],[T9.vise-.5,.9,0,2.4,0],[T9.vise+.1,-.9,0,2.4,0],[T9.toc-.3,0,-.4,2.4,-.3],[T9.toc,0,.4,.6,.8],[T9.toc+.4,.4,-.4,1.2,.5],[T9.foule+1.4,0,0,2,0]]
 style.pas=(S,d,ds)=>{const u=S.u,q=S.q;coucher(S)
  if(u>=0){let i=0;while(i<YEUX.length-2&&u>YEUX[i+1][0])i++;const a=YEUX[i],b=YEUX[i+1],k=ease(clamp((u-a[0])/(b[0]-a[0])*1.6));q.regard18=[1,2,3,4].map(j=>mix(a[j],b[j],k)).concat(0)}
  if(u>=.02)S.uneFois('fer',()=>{if(hasShield(q)){q.ecu=false;signal('shield',{p:q,h:q.h+PI});const o=heap.findLast(x=>x.owner===q&&x.quoi==='ecu');if(o){o.v.set(S.dr[0]*S.cam*-2.6-S.av[0]*.6,3.2,S.dr[2]*S.cam*-2.6-S.av[2]*.6);o.w?.set(S.av[0]*6,2,S.av[2]*6)}}saigner(S,8,.7)})
  if(u>=T9.cede)S.uneFois('un',()=>{frapper(S,.72);secousse?.(1.0);if(q.armed&&q.weapon!=='hands'){const o=fight.unhand(q,S.h-PI*.5*S.cam,1.0)?.flying;if(o)o.v.set(S.dr[0]*S.cam*-2.7-S.av[0]*.5,3.6,S.dr[2]*S.cam*-2.7-S.av[2]*.5)}const o=F.envoler?.(S,{vers:[0,0],haut:3.4});if(o){o.v.set(S.av[0]*2.6-S.dr[0]*S.cam*1.7,3.8,S.av[2]*2.6-S.dr[2]*S.cam*1.7);o.w?.set(S.dr[0]*7,2,S.dr[2]*7)}clameur?.(.9);saigner(S,16,.9);signal('fatal',{acte:'sol',p:S.p,q})})
  if(u>=T9.cede2)S.uneFois('deux',()=>{frapper(S,1.25);secousse?.(1.9);clameur?.(1.5);saigner(S,30,1.2)})
  if(u>=T9.toc)S.uneFois('toc',()=>{secousse?.(.22);for(let i=0;i<14;i++){const h=i/14*tau,v=.4+.5*Math.random();jeter9(q.x+sin(h)*.40,q.floor+.05,q.z+cos(h)*.40,sin(h)*v,.2+.3*Math.random(),cos(h)*v,.12+.12*Math.random(),.7+.5*Math.random(),0xdcd6cc,{w:.4,p:.25})}saigner(S,5,.5)})
  cratere29.avancer(d);if(u>T9.cede2+.9&&u<T9.foule-.1)tribunes.chutBut=max(tribunes.chutBut||0,.9);if(vif?.on)vif.avancer(ds);if(u>T9.foule)S.uneFois('foule',()=>{tribunes.chutBut=0;cheer(2);clameur?.(1.9)})}
 const debout9=()=>clamp((1.05-camera.aspect)/.4)
 style.vue=(S,O)=>{const {la,courbe,autour,sortir}=O,t9=S.t,u=S.u,P9=F.T,g=S.cam||1,B=S.sol,P1=debout9(),F1=v=>v+v*.20*P1
  if(u<0){const [l,c0,y]=la(S,S.p,1),[m,e,h]=la(S,S.q,1),K=[[.42,...autour(2.42,3.0,.92,.12),.50,.05,1.45,54,.0,0],[P9.moi-.42,...autour(1.90,2.8,.40,.12),.42,.05,1.30,52,.05,0],
    [P9.moi-.40,l+.84,c0+g*1.50,B+.36,l-.02,c0+g*.05,B+1.60,50,.07*g,1],[P9.moi+.50,l+.74,c0+g*1.30,B+.32,l-.04,c0+g*.05,B+1.78,46,.03*g,1],[P9.moi+.52,m-1.06,e+g*.74,h+.56,m-.02,e,h-.10,38,.03*g,1],[P9.lui+.44,m-.96,e+g*.66,h+.62,m-.02,e,h-.10,34,.02*g,1],
    [P9.lui+.46,m-.60,e+g*2.90,B+.62,l+.62,c0+g*.10,B+1.62,56,-.03*g,0],[P9.lache+.62,m-.70,e+g*2.70,B+.64,l+.74,c0+g*.10,B+1.62,52,-.02*g,0],[P9.lache+1.10,m-.72,e+g*2.66,B+.66,l+.80,c0+g*.10,B+1.62,50,-.02*g,0]]
   S.vue0=courbe(K,t9);return sortir(S.vue0,{serre:1,k:etape(0,.62,t9),de:t9<.7,net:t9>P9.moi-.41&&t9<P9.lui+.40?(w9=>({x:w9.x,z:w9.z,y:S.sol,r:1.6}))(t9<P9.moi+.51?S.p:S.q):null},1)}
  const [L,G]=S.Q,H=S.tour37,fl=-cos(H),fc=sin(H)
  const vue=(E,f,r=0,o={})=>sortir([...E,f,r,0],{serre:0,dessus:1,biais:0,...o},1,true)
  if(u<T9.cede+.02){const k=ease(u/(T9.cede+.02));return vue([L-.95+.25*k,G+g*(2.05-.12*k),B+mix(1.72,1.46,k),L-.18,G,B+mix(1.86,1.70,k)],F1(mix(46,43,k)),mix(-.02,-.06,k)*g,{serre:.6})}
  if(u<1.22){const k=ease(clamp((u-T9.cede)/.8));return vue([L-.62+.10*k,G+g*(4.7+.35*k),B+mix(.62,.78,k),L-.62,G,B+mix(1.12,1.02,k)],F1(mix(46,49,k)),mix(-.03,.02,k)*g)}
  if(u<T9.voit+.36){const k=clamp((u-1.22)/(T9.voit+.36-1.22));return vue([L-1.10+.08*k,G+g*(1.60-.20*k),B+mix(.72,.60,k),L+mix(.20,.08,k),G-g*.02,B+mix(.62,.70,k)],F1(mix(41,37,k)),.02*g)}
  if(u<T9.coup2-.06){const k=clamp((u-T9.voit-.36)/(T9.coup2-.06-T9.voit-.36));return vue([L+1.16-.08*k,G+g*(1.28-.06*k),B+mix(.46,.40,k),L-.92,G+g*.02,B+mix(1.50,1.72,k)],F1(mix(63,59,k)),-.05*g)}
  if(u<T9.cede2+.52){const k=ease(clamp((u-T9.coup2+.06)/.74));return vue([L-.55+.02*k,G+g*.30,B+mix(5.0,6.3,k),L-.02,G,B+.2],F1(mix(40,50,k)),mix(.10,-.06,k)*g)}
  const X=(d9,c9)=>[L+fl*d9-fc*c9*g,G+fc*d9*1+fl*c9*g]
  if(u<T9.penche-.10){const k=clamp((u-T9.cede2-.52)/(T9.penche-.62-T9.cede2));return vue([...X(3.3-.5*k,.80),B+mix(.34,.46,k),...X(-.35,.05),B+mix(.80,.70,k)],F1(mix(50,46,k)),.02*g)}
  if(u<T9.toc-.30){const k=clamp((u-T9.penche+.10)/(T9.toc-.20-T9.penche));return vue([...X(1.62-.14*k,.26),B+mix(.50,.44,k),...X(-.10,-.02),B+mix(.50,.46,k)],F1(mix(44,40,k)),0)}
  if(u<T9.toc+.66){const k=clamp((u-T9.toc+.30)/.96);return vue([...X(2.15-.10*k,.62),B+mix(.62,.56,k),...X(-.22,.0),B+mix(.66,.56,k)],F1(45),-.02*g)}
  if(u<T9.debout+.30){const k=clamp((u-T9.toc-.66)/(T9.debout-.36-T9.toc));return vue([...X(1.36,-.20),B+.42,...X(0,.02),B+.40],F1(mix(37,34,k)),.03*g)}
  const k=ease(clamp((u-T9.debout-.30)/(T9.fin-T9.debout-.30)));return vue([...X(mix(2.55,3.35,k),mix(.95,1.30,k)),B+mix(.24,.42,k),...X(-.62,.12),B+mix(1.02,1.00,k)],F1(mix(52,50,k)),mix(.03,0,k)*g)}
 F.styles.unshift(style)
 {const B=typeof bande18==='object'?bande18:null;if(B){B.fiches.clou=[style.coup,15.4,1.24];const v0=B.aVenir,porte9=p=>p?.armed&&p.weapon==='hammer';B.aVenir=()=>{const L=v0();if(Z.on&&F.on&&bot&&fatal.libre()&&!roam?.active&&(porte9(a)||porte9(b))&&!L.includes('clou'))L.push('clou');return L}}}
 style.fin=S=>{const q=S.q;q.regard18=null;tribunes.chutBut=0;if(typeof cohue==='object'&&cohue.saut)cohue.saut.pres=0;if(S.u>=0&&S.Qx&&S.u<T9.fin-.2){if(!S.faits.has('deux')){cratere29.poser(q.x,q.floor,q.z,S.h,.86,{droit:true,cabre:2.1,devant:S.h+(S.tour37||0),bas:.05});cratere29.avancer(1)}q.h=S.h+PI+(S.tour37||0);q.dir=q.h+PI;const m=q.agonie?.mou37;if(m)m.u=T9.debout+1.6}}
 {const c0=contacts;contacts=(...r)=>{const S=F.S;if(S?.style!==style)return c0(...r);for(const p of fighters)terrain(p)}}
}
//@@ coup-ami.js
'use strict'
if(typeof fatal==='object'&&fatal.styles&&typeof hear==='function'){
 const F=fatal;F.fil=true
 tells.push(o=>{const S=F.S;if(!wire||!S||S.q!==a)return;o.p=0;o.Z9=S.p.geste||''})
 const lancer=d=>{
  const w=wire,g=typeof d.Z9==='string'&&d.Z9.length<14?d.Z9:null;if(g===null||g&&!Object.hasOwn(gestes,g)||F.S||!F.on||!F.moi||stage||closing>0||ended||roam?.active||!a.hp||a.air||b.air||/^(fall|lutte|held|hold|agonie)$/.test(a.k)||/^(lutte|held|hold|agonie)$/.test(b.k)||a.light||b.light)return false
  const avant={k:a.k,u:a.u,d:a.d,geste:a.geste,done:a.done,next:a.next};a.k='';a.next=g?{k:g,side:a.second?-1:1}:null;act(a,'hit');a.geste=g||null;a.u=.38;a.done=true
  if(!(F.coupera?.(a,b)||F.styles.some(x=>x.convient(a,b)))){Object.assign(a,avant);return false}
  if(w.attente){w.hold=t;w.attente=null;dire15()}b.guarding=false;F.lancer(a,b,{reste:.10,depuis:F.entree});return !!F.S}
 {const h0=hear;hear=function(peer,d,k){const w=wire
  if(w&&!ended&&peer===w.peer&&d&&typeof d==='object'&&d.to===myPeer&&d.n===w.n&&d.s==='go'&&d.q>w.seq){
   if(!F.S&&d.p===0&&w.hp>0&&typeof d.Z9==='string')lancer(d)
   const S=F.S;if(S||w.joue29){const c0=closing;d={...d,c:w.c};if(S){d.F=d.T=undefined;if(S.q===b&&S.u<0)d.p=max(1,w.hp)}const r=h0(peer,d,k);if(S&&F.S===S&&!c0)closing=0;return r}}
  return h0(peer,d,k)}}
 listeners.push((n,e)=>{if(n!=='fatal'||e.acte!=='debut'||!wire)return;wire.joue29=true;if(F.S?.q===a)wire.frappe=wire.c})
 {const v0=veiller15;veiller15=()=>{if(F.S&&wire&&!ended)return;v0()}}
 F.tombe=S=>{const w=wire,h=S.h;if(!w||!w.hp&&!b.hp)return;w.hp=b.hp=0;b.flash=.27;b.k='';const spot=fight.spot?.(b,a,'hit',h)||null;signal('hit',{p:b,q:a,h,kind:'hit',points:1,full:1,power:weaponStats[a.weapon].force,spot});fallState(b,h,max(3,min(14,weaponStats[a.weapon].force)));if(F.S===S)S.clos=true;else if(!closing)closing=final9.duree}
}
//@@ coup-pret.js
'use strict'
const coupPret={etat:'attente',rates:0}
if(!R.software&&typeof fendu==='object'&&typeof fatal==='object'&&typeof fetch==='function'&&typeof location==='object'&&location.protocol!=='file:'){
 const Z=coupPret,repos=()=>!document.hidden&&!roam?.active&&(paused||!!stage||closing>0||ended)&&!(typeof ouverture16==='object'&&ouverture16.calme&&!ouverture16.calme()),dormir=ms=>new Promise(ok=>setTimeout(ok,ms)),calme=async()=>{while(!repos())await dormir(400)}
 const figurer=()=>{const g=new T.PlaneGeometry(.1,.1),n=g.attributes.position.count,c=new T.BufferAttribute(new Float32Array(n*3).fill(1),3);g.setAttribute('color',c);g.setAttribute('org',new T.BufferAttribute(new Float32Array(n*2),2));g.setAttribute('luit',new T.BufferAttribute(new Float32Array(n),1))
  const G=new T.Group();for(const m of [...dedans.matieres,...dedans.matieresBord,fendu.matiereTrait,fendu.envers(a),...fatal.metaux,...(typeof coupePlate==='object'?coupePlate.matieres:[])])G.add(new T.Mesh(g,m));for(const p of fighters)if(p.peau10)G.add(new T.Mesh(g,p.peau10))
  for(const o of G.children)o.receiveShadow=true;return G}
 const preparer=async()=>{
  Z.etat='en route';for(const [quoi,pret] of [[fendu,()=>fendu.pret],[typeof entrailles==='object'?entrailles:null,()=>entrailles.pret],[typeof coupePlate==='object'?coupePlate:null,()=>coupePlate.pret]]){if(!quoi?.charger)continue;await calme();if(!pret())await quoi.charger();await dormir(250)}
  await calme();if(typeof aisance==='object'){aisance.figurants.push(figurer);aisance.recense?.()}Z.etat='prêt'}
 const lancer=()=>{preparer().catch(()=>{Z.etat='raté';if(++Z.rates<5)setTimeout(lancer,15e3*Z.rates)})}
 coulisses.file.push(()=>setTimeout(lancer,2500))
}
//@@ assises.js
'use strict'
const assises29={on:true,locales:[],chez:false,charges:[[-225.80,61.70],[-230.10,60.31]],meubles:{
 chaise:[[0,-.13,0,.47]],tabouret:[[0,0,null,.41]],cathedre:[[0,-.25,0,.57]],curule:[[0,-.06,0,.54]],banc:[[-.40,-.16,0,.53],[.40,-.16,0,.53]],banc_jardin:[[.44,-.05,0,.48],[.02,-.05,0,.48]],banc_lions:[[-.34,-.15,0,.50],[.34,-.15,0,.50]],
 trone:[[0,-.21,0,.88,.80]],trone_lions:[[0,-.09,0,.62,.9]],fauteuil:[[0,-.17,0,.48]],banquette:[[-.42,-.20,0,.48],[.40,-.20,0,.48]],meridienne:[[.12,-.16,0,.51]],coussins:[[0,0,null,.57]],pouf:[[0,0,null,.40]],lit:[[.02,-.28,-PI/2,.57,1.35]]},
 mots:{chaise:['Tu souffles un moment','Une chaise. Une vraie.'],tabouret:['Trois pieds. Ça suffit.','Tu souffles un moment'],cathedre:['Tu te tiens tout droit, d\u2019un coup','On dirait un évêque'],curule:['Comme à Rome','Tu te sens de bon conseil'],banc:['Il reste de la place à côté','Tu souffles un moment'],banc_jardin:['Le jardin sent la terre et le fer chaud','Tu souffles un moment'],banc_lions:['Les lions ne disent rien','La pierre est fraîche'],
  trone:['Le royaume attendra','Tes pieds ne touchent pas le sol. Un détail.'],trone_lions:['Les lions sont d\u2019accord','Tu lèves un peu le menton'],fauteuil:['Il t\u2019avale presque','Tu ne te relèveras plus jamais'],banquette:['Il y en a pour deux','Les coussins soupirent'],meridienne:['Très chic. Un peu glissant.','On s\u2019y ferait'],coussins:['Tu t\u2019enfonces. Doucement.','La montagne tient bon'],pouf:['Pouf.','C\u2019est plus bas que prévu'],lit:['Le matelas rebondit','Juste cinq minutes'],tablee:['Tu prends place à table','Le banc grince. Tout va bien.'],hote:['Tu prends sa place. Il est sorti, après tout.','Elle est encore chaude'],autre:['Tu souffles un moment','Personne ne te demande rien']}}
{
 const A=assises29,dernier={},vers=(x,z,X,Z)=>atan2(-(X-x),-(Z-z))
 const inscrire=(M,u,v,cap,haut,k)=>{if(M.m[5]<.9)return;const p=M.point(u,0,v),q={x:p.x,z:p.z,h:cap===null?null:atan2(M.m[2],M.m[0])+cap,haut,k,chez:A.chez};for(let i=A.locales.length;i--;)if(hypot(A.locales[i].x-q.x,A.locales[i].z-q.z)<.24)A.locales.splice(i,1);A.locales.push(q)}
 {const s0=stool;stool=(M,x,z,...r)=>{s0(M,x,z,...r);inscrire(M,x,z,null,.495,'tabouret')}}
 {const t0=trestle;trestle=(M,x,z,len,turn=0)=>{t0(M,x,z,len,turn);const n=max(1,Math.round(len*1.17));M.at(x,0,z,turn,()=>{for(const s of [-1,1])for(let i=0;i<n;i++)inscrire(M,(i+.5-n/2)*len*.94/n,s*.86,s>0?0:PI,.475,'tablee')})}}
 if(typeof meubler==='object'){const c0=meubler.chaise,f0=meubler.fauteuil
  meubler.chaise=function(M,x,z,ry,c,coussin=null,h=.47){c0.apply(this,arguments);M.at(x,0,z,ry,()=>inscrire(M,0,-.04,0,h+(coussin===null?0:.05),'chaise'))}
  meubler.fauteuil=function(M,x,z,ry){f0.apply(this,arguments);M.at(x,0,z,ry,()=>inscrire(M,0,-.14,0,.52,'fauteuil'))}}
 if(typeof batir7==='function'){const b0=batir7;batir7=function(k){A.locales=A.locales.filter(q=>!q.chez);A.chez=true;try{return b0(k)}finally{A.chez=false}}}
 const duMeuble=o=>(A.meubles[o.k]||[]).map(([u,v,cap,haut,pas=.55])=>{const c=cos(o.h),s=sin(o.h);return {k:o.k,o,pas,haut:haut+(nidLift(o)||0),x:nidR.x+o.x+u*c+v*s,z:nidR.z+o.z-u*s+v*c,h:cap===null?null:o.h+cap}})
 const dedans=(r,q)=>abs(q.x-r.x)<r.w/2+.1&&abs(q.z-r.z)<r.d/2+.1
 A.places=()=>{const r=roomNow;if(!r)return [];const L=A.locales.filter(q=>dedans(r,q)),I=r.foyer&&(r.places||interieurs7[r.foyer]?.places);
  if(I)for(const id in I)for(const p of I[id])if(p[4]&&/^assis/.test(p[3])){const x=r.x+p[0],z=r.z+p[1];if(!L.some(q=>hypot(q.x-x,q.z-z)<.45))L.push({k:'hote',x,z,h:p[2],haut:p[4]})}
  if(typeof nidR==='object'&&nidR===r)for(const o of nidP())if(nidGoods[o.k]&&nidGoods[o.k].kind!=='mur')L.push(...duMeuble(o));if(r.dehors)for(const q of bancs)if(dedans(r,{x:q[0],z:q[1]}))for(const u of q.seul?[0]:[-.42,.42]){const [x,z]=auBanc(q,u,.06);L.push({k:'banc_jardin',x,z,h:q[2],haut:sieges.haut})}return L}
 const pris=q=>folk.some(n=>!n.absent&&hypot(n.x-q.x,n.z-q.z)<.58)||A.charges.some(c=>hypot(c[0]-q.x,c[1]-q.z)<.12)
 const cap=q=>{if(q.h!==null)return q.h
  if(typeof nidR==='object'&&nidR===roomNow){let m=1.35,h=null;for(const o of nidP())if(nidGoods[o.k]?.shelf==='table'&&nidGoods[o.k].kind===''){const X=nidR.x+o.x,Z=nidR.z+o.z,l=hypot(X-q.x,Z-q.z);if(l>.2&&l<m){m=l;h=vers(q.x,q.z,X,Z)}}if(h!==null)return h}
  const h=vers(q.x,q.z,here.x,here.z);for(const e of [0,.4,-.4,.8,-.8,1.2,-1.2,1.6,-1.6,2,-2,2.5,-2.5,PI])if(enfonce(q.x-sin(h+e)*.44,q.z-cos(h+e)*.44,.15)<.02)return h+e;return h}
 A.proche=()=>{let b=null,m=1.12;for(const q of A.places()){const l=hypot(here.x-q.x,here.z-q.z),e=q.pas||.55,f=q.h===null?l-.2:min(l,hypot(here.x-(q.x-sin(q.h)*e),here.z-(q.z-cos(q.h)*e))+.2);if(f<m&&l<e+.75&&!pris(q)){m=f;b=q}}return b&&[b,m]}
 const dire=k=>{const L=A.mots[k]||A.mots.autre;let i=Math.floor(Math.random()*L.length);if(L.length>1&&i===dernier[k])i=(i+1)%L.length;dernier[k]=i;return L[i]}
 A.asseoir=q=>{
  hush();goal=null;const de=[here.x,here.z],D=clamp(hypot(q.x-de[0],q.z-de[1])*.55,.5,.85),h=gateAngle+cap(q),mou=['fauteuil','banquette','coussins','pouf','meridienne','lit'].includes(q.k);a.assise29=q.haut
  pastime={kind:'banc',label:'Se lever',objet:q.o,time:0,leve:0,de,assis:[q.x,q.z],debout:de,h,dedans:true,meuble:q.k,
   step(d){
    if(!this.leve){this.time+=d;if(this.time>.7&&controls().strength>.3)this.leve=.001}else this.leve+=d
    const k=this.leve?1-ease(this.leve/D):ease((this.time-.12)/D),x=mix(this.de[0],this.assis[0],k),z=mix(this.de[1],this.assis[1],k),w=toWorld(x,z)
    a.x=w.x;a.z=w.z;here={x,z};a.floor=ground(x,z);a.v=0;a.siege=k;a.h+=angleDiff(this.h,a.h)*min(1,d*9)
    if(!this.leve&&this.time-d<D+.1&&this.time>=D+.1){if(mou){foley(520,140,.16,.13);foley(300,90,.22,.08)}else foley(260,150,.12,.16);say(dire(this.meuble),2.2);signal('assis',{meuble:this.meuble})}
    if(this.leve>=D)this.end()},
   key(){if(!this.leve)this.leve=.001},end(){a.siege=0;a.assise29=undefined;pastime=null;hudKey='';for(const l of a.legs){l.px=null;l.swing=null}}}
  hudKey=''}
 const cede=d=>/^(amenager|regard|trophees|achat-)/.test(d.id)
 {const f0=findAction;findAction=()=>{f0();if(!A.on||!roomNow||nearShop||nearDoor&&!cede(nearDoor)||guestNear||pastime||sheet||speech||typeof passe!=='undefined'&&passe)return
  const r=A.proche();if(!r)return;const [q,m]=r;if(nearDoor&&hypot(here.x-nearDoor.x,here.z-nearDoor.z)<m||talkTo&&(m>.62||talkTo.close<1.05))return
  talkTo=null;nearDoor={id:'siege',name:'S\u2019asseoir',x:q.x,z:q.z,inside:true,open(){A.asseoir(q)}}}}
}
//@@ couture.js
'use strict'
const couture={on:true}
if(!R.software&&typeof remede==='object'&&remede.outils&&typeof fendu==='object'&&fendu.refermer&&typeof entrailles==='object'&&entrailles.ranger){
 const Z=couture,E=epilogue,Va=valets,O=fendu,{TAILLE,vivre,aller,porte,ouvrir,finPorte}=Va.outils,{auSol,but,nuage,plans:Vu}=E.outils,{alea,poussiere,clameur,boum,secousse}=apparat.outils,{etape,son,voix,sansNeige,mainDe}=remede.outils
 const v1=V(),v2=V(),v3=V(),v4=V(),q1=new T.Quaternion(),e9=new T.Euler(),m1=new T.Matrix4(),m3=new T.Matrix4(),FIL=0xf6e7c2,GROS=.0105,PAS=.100,NF=18,CF=6,decor=Z.decor={points:[null,null],aiguille:null,fil:null,noeud:null}
 const chemin=S9=>[['buste',-.62,1.05,.03,.585],['tete',-.62,1.30,.72,1.54]].map(([nom,a,b,y0,y1])=>{const tete=nom==='tete',A9=tete?S9.ext.visage:S9.ext.buste,H9=S9.ext.cheveu,N=A9.length,c=O.centres[nom],L=[];for(let w=a;w<=b;w+=.02){const j=((w/tau*N-.5)%N+N)%N,i=Math.floor(j),k=(i+1)%N,poil=tete?mix(H9[i],H9[k],j-i):0;let r=mix(A9[i],A9[k],j-i);if(poil>r+.014){if(w>.32)break;if(w<-.1)r=poil}const y=c[1]+r*sin(w);if(y>=y0&&y<=y1)L.push([c[0]+r*cos(w),y])}return L})
 const semer=L=>{const K=[0];for(let i=1;i<L.length;i++)K.push(K[i-1]+hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));const l=K[K.length-1]||0,n=max(3,Math.round(l/PAS)),lire=s=>{s=clamp(s,0,l);let i=1;while(i<K.length-1&&K[i]<s)i++;const k=clamp((s-K[i-1])/(K[i]-K[i-1]||1));return [mix(L[i-1][0],L[i][0],k),mix(L[i-1][1],L[i][1],k)]}
  return Array.from({length:n},(_,i)=>{const s=(i+.5)*l/n,p=lire(s),a=lire(s-.05),b=lire(s+.05),d=hypot(b[0]-a[0],b[1]-a[1])||1,t9=[(b[0]-a[0])/d,(b[1]-a[1])/d];return {p,t:t9,n:[t9[1],-t9[0]]}})}
 const ou=(o,x,s,h)=>[x,o.p[1]+o.t[1]*s+o.n[1]*h,-(o.p[0]+o.t[0]*s+o.n[0]*h)]
 const croix=(M,o)=>{for(const k of [0,1]){const de=M.n,s9=k?-1:1,L=[];for(let j=0;j<=8;j++){const t9=j/8,u=2*t9-1;L.push(ou(o,.056*u,.034*u*s9,-.013+(.034+.013*k)*sin(PI*t9)**.55))}M.strand(L,()=>GROS,FIL,0,CF,{shade:.30});M.glaze(de,x=>abs(x)>.045?.50:1)}}
 const geometries=S9=>chemin(S9).map(L=>{const M=new Mason(),P=semer(L);for(const o of P)croix(M,o);return {g:M.geometry(),P,pas:P.length?M.idx.length/P.length:0}})
 function tailler(){
  const mat=sansNeige({}),M=new Mason();croix(M,{p:[0,0],t:[0,1],n:[1,0]});for(const i of [0,1]){const m=decor.points[i]=new T.Mesh(M.geometry(),mat);m.matrixAutoUpdate=false;m.frustumCulled=false;m.castShadow=false;m.receiveShadow=true;m.visible=false;m.name='points38';world.add(m)}
  const A=new Mason(),acier=0xd6dee8,chas=[];A.lathe(0,0,0,[[0,0],[.009,.07],[.017,.22],[.021,.40],[.019,.50],[.024,.54]],acier,0,10);for(let i=0;i<=12;i++){const w=i/12*tau;chas.push([.034*sin(w),.585-.050*cos(w),0])}A.strand(chas,()=>.0125,acier,0,7);const a9=decor.aiguille=group(world);A.build(a9,{material:mat});a9.visible=false
  const F=new Mason();F.strand(Array.from({length:NF},(_,i)=>[0,i*.03,0]),()=>.008,FIL,0,CF);const f=decor.fil=new T.Mesh(F.geometry(),mat);for(const k of ['position','normal'])f.geometry.attributes[k].setUsage(T.DynamicDrawUsage);f.frustumCulled=false;f.castShadow=true;f.visible=false;f.name='fil38';world.add(f)
  const N=new Mason();for(const s of [-1,1]){const L=[];for(let i=0;i<=14;i++){const w=i/14*tau;L.push([s*.105*(1-cos(w))/1.7,.070*sin(w)+.030*(1-cos(w))/2,-.030-.040*sin(w/2)])}N.strand(L,()=>.0145,FIL,0,7,{shade:.3});N.strand([[0,0,-.03],[s*.035,-.05,-.055],[s*.062,-.115,-.045],[s*.075,-.175,-.018]],u=>.0135-.004*u,FIL,0,7,{shade:.3})}N.ball(0,0,-.040,.030,.028,.026,FIL,0,10);const n9=decor.noeud=group(world);N.build(n9,{material:mat});n9.matrixAutoUpdate=false;n9.visible=false}
 coulisses.file.push(tailler)
 const filer=L=>{const A=decor.fil.geometry.attributes,P=A.position.array,N=A.normal.array;v3.set(.2,1,.13);for(let i=0;i<NF;i++){const a=L[max(0,i-1)],b=L[min(NF-1,i+1)],o=L[i];v1.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);if(v1.lengthSq()<1e-10)v1.set(0,1,0);v1.normalize();v2.crossVectors(v1,v3);if(v2.lengthSq()<1e-6)v2.set(1,0,0);v2.normalize();v3.crossVectors(v2,v1);for(let j=0;j<=CF;j++){const w=j/CF*tau,c=cos(w),n=sin(w),k=(i*(CF+1)+j)*3,x=v2.x*c+v3.x*n,y=v2.y*c+v3.y*n,z=v2.z*c+v3.z*n;P[k]=o[0]+x*.0108;P[k+1]=o[1]+y*.0108;P[k+2]=o[2]+z*.0108;N[k]=x;N[k+1]=y;N[k+2]=z}}A.position.needsUpdate=A.normal.needsUpdate=true}
 const repere=(S,g,o=m1)=>{const p=S.lui;if(O.S&&O.S===S.F)return o.copy(g?S.F.W1:S.F.W0);if(!g)return o.copy(p.body.matrixWorld);return o.makeTranslation(0,-O.TETE,0).premultiply(p.face.matrixWorld)}
 const tenir=S=>{for(const g of [0,1]){const m=decor.points[g];if(!m.visible)continue;repere(S,g,m.matrix);m.matrixWorldNeedsUpdate=true}const n=decor.noeud;if(n.visible){const o=S.K[S.K.length-1],k=max(.001,S.tn||0);repere(S,o.g,n.matrix);const Y=o.t[1],F9=o.t[0];m2.set(k,0,0,0, 0,Y*k,o.n[1]*-k,o.p[1]+o.t[1]*.03, 0,-F9*k,o.n[0]*k,-(o.p[0]+o.t[0]*.03), 0,0,0,1);n.matrix.multiply(m2);n.matrixWorldNeedsUpdate=true}},m2=new T.Matrix4()
 listeners.push((name,e)=>{if(name==='draw'&&E.en?.K)tenir(E.en)})
 const lieu=(S,i,h,o)=>{const q=S.K[clamp(i,0,S.K.length-1)];o.set(...ou(q,0,0,h));return o.applyMatrix4(repere(S,q.g))}
 const viser=(v,w,o)=>{const x=w.x-v.x,z=w.z-v.z,c=cos(v.h),n=sin(v.h);o[0]=(x*c-z*n)/TAILLE;o[1]=(w.y-v.floor-(v.haut||0))/TAILLE;o[2]=(x*n+z*c)/TAILLE;const l=hypot(o[0],o[1]-1.02,o[2]),k=l>.62?.62/l:1;o[0]*=k;o[1]=1.02+(o[1]-1.02)*k;o[2]*=k;return o}
 const T0={voit:1.35,range:1.45,ferme:.95,noeud:1.35}
 function debut(S){
  const p=S.lui=S.p,F=S.F=O.S,e=F.sol9.elements,h=S.h9=F.h9,g=porte(21),hg=atan2(g.x-p.x,g.z-p.z);S.vols=[];S.gens=Va.L;S.capv=h+PI;S.o9=[e[12],e[13],e[14]]
  S.P=(x,z)=>[S.o9[0]+x*cos(h)+z*sin(h),S.o9[2]-x*sin(h)+z*cos(h)]
  S.role(S.g,[['va',3.6],['attend',99]]);S.role(p,[['couche38',99]]);S.mine='sonne';S.chute=[...S.P(0,-1.3),4.1]
  const L=min(10.5,hypot(g.x-p.x,g.z-p.z)-1);Va.L.forEach((v,i)=>{const e9=(i?1:-1)*.55;Object.assign(v,{x:p.x+sin(hg)*(L+i*.5)+e9*cos(hg),z:p.z+cos(hg)*(L+i*.5)-e9*sin(hg),h:hg,vit:3.2,pas:1,haut:0,roulis:0});v.floor=level(v.x,v.z);v.g.visible=true;S.objets.push(v.g)})
  const cote=v=>(v.x-S.o9[0])*cos(h)-(v.z-S.o9[2])*sin(h);S.duo=cote(Va.L[0])>cote(Va.L[1])?[Va.L[1],Va.L[0]]:[Va.L[0],Va.L[1]];S.versLui=[-1,1].map(s=>atan2(s*cos(h),-s*sin(h)));S.place=[-1,1].map((s,i)=>{const [x,z]=S.P(s*1.34,.34);return {x,z,h:S.versLui[i]}})
  S.ira=(v,u9)=>{const i=S.etat==='vient'?S.duo.indexOf(v):-1;return i<0?null:S.place[i]}
  const G=geometries(F);S.K=[];G.forEach((q,g9)=>{const m=decor.points[g9];m.geometry.dispose();m.geometry=q.g;m.geometry.setDrawRange(0,0);m.visible=true;S.objets.push(m);q.P.forEach(o=>S.K.push({...o,g:g9}))});S.nb=G.map(q=>q.P.length);S.par=G.map(q=>q.pas);decor.noeud.visible=false;S.tn=0;S.objets.push(decor.aiguille,decor.fil,decor.noeud)
  {let u=0;const n=S.K.length;S.tc=[0];for(let i=0;i<n;i++){u+=mix(.40,.125,clamp(i/(n*.62))**.7);S.tc.push(u)}}
  S.etat='vient';S.quand=0;S.cousus=0
  let o=null;for(const [x,z] of [[.35,3.5],[-.35,3.5],[1.2,3.2],[-1.2,3.2],[2.0,2.6],[-2.0,2.6],[2.6,1.2],[-2.6,1.2]]){const [X,Z9]=S.P(x,z);if(hypot(X,Z9)<16.5&&abs(level(X,Z9)-level(p.x,p.z))<.08){o={x:X,z:Z9};break}}if(o)but(S,S.g,o.x,o.z,null,2.2)
  fatal.degager?.([[-.9,-3.4],[0,-3.8],[.9,-3.4]].map(([x,z])=>[...S.P(x,z),...S.P(0,.4)]),1.35);fatal.degager?.([[...S.P(-2.0,.3),...S.P(-.9,.3)],[...S.P(2.0,.3),...S.P(.9,.3)],[...S.P(-1.5,1.3),...S.P(1.5,1.3)]],.85)
 }
 const suite=(S,k,coupe)=>{S.etat=k;S.quand=S.X;if(coupe)S.reste=0}
 function pas(S,X,d){
  const p=S.lui,F=S.F,e=S.etat,u=S.X-S.quand,Q=[{},{}],duo=S.duo;if(S.ecu9!==undefined)F.large=.74*ease(clamp((S.X-S.ecu9)/.42));S.mine=e==='vient'?(X<1.6?'sonne':'surpris'):e==='ferme'||e==='noeud'?'dents':'surpris';S.trem=max(0,(S.trem||0)-d*3);if(S.palA&&S.palA<17)S.palA=17;if(typeof faille==='object'&&faille.actif)faille.reste=max(faille.reste,3)
  ouvrir(S,d,S.X<2.4||S.etat==='part'&&duo.some(v=>hypot(v.x,v.z)>11&&v.g.visible));decor.aiguille.visible=false;decor.fil.visible=false
  if(e==='vient'){let la=0;duo.forEach((v,i)=>{if(aller(v,S.place[i].x,S.place[i].z,3.4,d,S.place[i].h))la++;v.foulee=.42});{const s=O.S===F&&F.W0?[0,1].find(k=>F.D[k].armes.some(q=>q.ecu)):undefined,v=s===undefined?null:duo[s];if(v&&hypot(v.x-S.place[s].x,v.z-S.place[s].z)<1.0)S.une('ecu',S.X,()=>{S.ecu9=S.X;son('racle',p)||foley(900,300,.3,.12);fight.clink?.(.5,'arme')})}
   if(la===2&&u>.3||X>8.5)suite(S,'voit')}
  else if(e==='voit'){
   duo.forEach((v,i)=>{v.vit=0;aller(v,v.x,v.z,0,d,S.place[i].h)});const k=etape(.05,.35,u)*(1-etape(.95,1.25,u)),k2=etape(.45,.80,u);Object.assign(Q[0],{mgx:-.13,mgy:mix(.62,1.38,k),mgz:mix(-.05,-.40,k),mdx:.13,mdy:mix(.62,1.38,k),mdz:mix(-.05,-.40,k),try:.55*k,trx:-.10*k,cgx:-.8,cdx:.8,bouche:.5*k,sourcil:.8,clin:k>.6?1:0})
   Object.assign(Q[1],{mdx:mix(.34,.26,k2),mdy:mix(.62,1.62,k2),mdz:mix(.10,-.24,k2),cdx:1,cdy:.1,mgx:-.34,mgy:.72,mgz:-.10,trx:-.16*k2,sourcil:.6,bouche:.18+.4*k2});if(u>.45){aiguilleEnMain(S,duo[1],Q[1],.62);S.une('sort',S.X,()=>{fight.remue?.('tinte',p,1)||tone(1700,1500,.3,'triangle',.05);son('manche',duo[1])})}
   if(u>T0.voit)suite(S,'range',true)}
  else if(e==='range'){
   const k=clamp(u/(T0.range-.12)),n=entrailles.on&&F.te!==undefined?entrailles.ranger(F,k)||0:0;if(n>(S.mis||0)){S.mis=n;son('goutte',p)||foley(600,200,.05,.14);if(n%2)fight.remue?.('succion',p,0)}
   duo.forEach((v,i)=>{v.vit=0;const w=u*9.5+i*2.2,b=sin(w),c=sin(w+1.4),[x,z]=S.P((i?1:-1)*1.12,.30);v.x=mix(v.x,x,min(1,d*7));v.z=mix(v.z,z,min(1,d*7));v.h=S.versLui[i];Object.assign(Q[i],{urx:.42+.12*b,brx:.16,py:-.09,trx:.12,mgx:-.20,mgy:.72+.24*b,mgz:-.42-.05*c,mdx:.20,mdy:.72+.24*c,mdz:-.42-.05*b,cgx:-.8,cdx:.8,bouche:.2,sourcil:-.3})});if(u>T0.range)suite(S,'ferme')}
  else if(e==='ferme'){
   const k=clamp(u/.62),r=k<1?k*k*(3-2*k):1+.10*Math.exp(-(u-.62)*9)*sin((u-.62)*30),f=etape(0,.16,u)*(1-etape(.72,.92,u));O.refermer(F,min(1,r));duo.forEach((v,i)=>{const s=i?1:-1,[x,z]=S.P(s*mix(1.12,.80,k),.34);v.x=x;v.z=z;v.h=S.versLui[i];v.vit=.5*(1-k);Object.assign(Q[i],{urx:.62*f,brx:.34*f,py:-.14*f,trx:-.10*f,mgx:-.24,mgy:mix(.70,.60,f),mgz:-.44,mdx:.24,mdy:mix(.70,.60,f),mdz:-.44,cgx:-.7,cdx:.7,bouche:.35,clin:k>.4&&k<1?.95:0,sourcil:-.8})})
   if(u>.02)S.une('pousse',S.X,()=>{son('pese',p)||foley(200,80,.3,.2)});if(u>.60)S.une('clac',S.X,()=>{O.refermer(F,1);son('rebond',p,1)||boum(110,.2,.3);fight.remue?.('succion',p,2);voix(p,'han',.5);S.trem=.8;secousse(.7);clameur(.9);poussiere(...S.P(0,.4),{n:9,v:1.5,taille:.26,force:.45,haut:.5,rayon:.7})});if(u>T0.ferme){O.refermer(F,1);suite(S,'coud',true)}}
  else if(e==='coud')coudre(S,Q,d,u)
  else if(e==='noeud'){
   const n=S.K.length-1,tire=etape(.10,.55,u)*(1-etape(.80,1.05,u)),P=lieu(S,n,.05,v4);duo.forEach((v,i)=>{const s=i?1:-1;v.vit=0;v.h=S.versLui[i];v2.set(P.x,P.y+.10+.10*tire,P.z);const [x,z]=S.P(s*mix(.34,.62,tire),S.zt);v2.x=x;v2.z=z;const m=viser(v,v2,[0,0,0]);Object.assign(Q[i],{mgx:m[0]-.05,mgy:m[1],mgz:m[2],mdx:m[0]+.05,mdy:m[1]+.04,mdz:m[2],cgx:-.8,cdx:.8,urx:.30-.70*tire,brx:.10-.2*tire,py:-.08*tire,trx:.05,bouche:tire>.4?.4:.15,clin:tire>.5?.9:0,sourcil:-.6});S.bout??=[V(),V()];S.bout[i].copy(v2)})
   {const a9=S.bout[0],b9=S.bout[1],L=[];for(let i=0;i<NF;i++){const t9=i/(NF-1),c=1-abs(2*t9-1);L.push([mix(a9.x,b9.x,t9),mix(a9.y,b9.y,t9)-(a9.y-P.y+.02)*c**(2-tire),mix(a9.z,b9.z,t9)+(P.z-mix(a9.z,b9.z,t9))*c])}if(u<.92){filer(L);decor.fil.visible=true}}
   if(u>.12)S.une('serre',S.X,()=>{son('fil',p);voix(p,'han',.4)});if(u>.55)S.une('serre2',S.X,()=>son('fil',p))
   if(u>.86){S.une('noeud',S.X,()=>{decor.noeud.visible=true;S.pop=S.X;son('cueille',p)||tone(500,1200,.06,'triangle',.2);son('ciseaux',p);clameur(.8)});const w=S.X-S.pop;S.tn=1-Math.exp(-w*9)*cos(w*26)}
   if(u>T0.noeud){S.tn=1;suite(S,'reveil',true);reveiller(S)}}
  else if(e==='reveil'){
   S.tn=mix(S.tn,1,min(1,d*8));duo.forEach((v,i)=>{const s=i?1:-1,[x,z]=S.P(s*1.42,-.10),la=aller(v,x,z,2.0,d,S.capv+PI-s*.30);if(la||u>.7){v.vit=0;v.h+=angleDiff(S.capv+PI-s*.30,v.h)*min(1,d*8);const k=etape(.75,1.05,u)*(1-etape(2.5,2.9,u)),r=etape(3.0,3.3,u)*(1-etape(4.1,4.5,u));Object.assign(Q[i],{mgx:mix(-.36,-.62,k),mgy:mix(.62,1.32,k),mgz:mix(-.05,-.16,k),mdx:mix(.36,.62,k),mdy:mix(.62,1.32,k),mdz:mix(-.05,-.16,k),cgx:-1,cdx:1,cgy:-.4,cdy:-.4,urx:.75*r,trx:-.06*k+.25*r,bouche:.15+.45*k,clin:k>.5?.7:0,sourcil:.6*k});if(i&&k<.3&&r<.3)aiguilleEnMain(S,v,Q[1],.0)}})
   if(u>1.0)S.une('tada',S.X,()=>{fight.remue?.('tinte',p,1);clameur(1.6);cheer(1.4);tribunes.ola.prete=0;tribunes.lancerOla?.()});if(u>4.8)suite(S,'part')}
  else if(e==='part'){const g=porte(24);duo.forEach((v,i)=>{if(!v.g.visible)return;v.haut=0;const s=i?.5:-.5;aller(v,g.x+s*cos(gateAngle),g.z-s*sin(gateAngle),2.5,d);v.foulee=.36;if(hypot(v.x,v.z)>21.5)v.g.visible=false;if(i)Object.assign(Q[1],{mdx:.40,mdy:1.02,mdz:-.16,cdx:1,cdy:-.4});else if(X*.6%3>1.7)Object.assign(Q[0],{mdx:.40,mdy:1.36+.05*sin(X*12),mdz:-.12,bouche:.4})});if(duo[1].g.visible)aiguilleEnMain(S,duo[1],Q[1],-.35)}
  if(e==='reveil'||e==='part')p.regard18=null;else{const w=S.X*2.1,cote=e==='coud'&&S.na?clamp(((S.na.x-S.o9[0])*cos(S.h9)-(S.na.z-S.o9[2])*sin(S.h9))*1.5,-.85,.85):e==='noeud'?0:.75*sin(w),k=S.yeux??=[0,0];k[0]=mix(k[0],cote,min(1,d*14));k[1]=mix(k[1],e==='noeud'?.25:-.70,min(1,d*8));p.regard18=[k[0],k[1],k[0],k[1],0]}
  apparat.tremble=max(apparat.tremble||0,S.trem);duo.forEach((v,i)=>vivre(v,d,Q[i]))
 }
 function aiguilleEnMain(S,v,Q,penche){const a=decor.aiguille;mainDe(v,Q.mdx??.36,Q.mdy??.62,Q.mdz??-.05,v1);a.quaternion.setFromEuler(e9.set(PI-penche,v.h,.12,'YXZ'));v2.set(0,-.42,0).applyQuaternion(a.quaternion);a.position.copy(v1).add(v2);a.visible=true}
 function coudre(S,Q,d,u){
  const p=S.lui,n=S.K.length,tc=S.tc;let i=S.cousus;while(i<n&&u>=tc[i+1])i++;const j=min(i,n-1),t9=i>=n?1:clamp((u-tc[j])/(tc[j+1]-tc[j])),s=j%2?1:-1,PIQ=.44
  const faits=i>=n?n:j+(t9>PIQ?1:0);if(faits>(S.vus9||0)){S.vus9=faits;for(const g of [0,1])decor.points[g].geometry.setDrawRange(0,clamp(faits-(g?S.nb[0]:0),0,S.nb[g])*S.par[g]);son('pique',p)||foley(2600,900,.04,.14);if(faits%3===1||tc[j+1]-tc[j]>.22)son('fil',p);if(faits%4===2)voix(p,'han',.22);S.trem=max(S.trem,.12)}S.cousus=min(i,n)
  const place=(k,s9,o)=>{lieu(S,k,.0,v1);const x=v1.x-S.o9[0],z=v1.z-S.o9[2],h=S.h9,az=x*sin(h)+z*cos(h);S.zt=az;const [X,Z9]=S.P(s9*.60,az);return o.set(X,max(v1.y+.16,S.o9[1]+.62),Z9)},A=place(j-1<0?0:j-1,s,S.ma??=V()),B=place(j,-s,S.mb??=V()),C=lieu(S,j,-.05,v4),N=v3
  if(t9<PIQ){const k=t9/PIQ,w=k*k;N.set(mix(A.x,C.x,w),mix(A.y,C.y,k)+.34*sin(PI*k)*(1-k*.4),mix(A.z,C.z,w))}else{const k=(t9-PIQ)/(1-PIQ),w=1-(1-k)*(1-k);N.set(mix(C.x,B.x,w),mix(C.y,B.y,w)+.40*sin(PI*k),mix(C.z,B.z,w))}
  S.na??=N.clone();v2.copy(N).sub(S.na);if(v2.lengthSq()>1e-7){v2.normalize();S.dir=S.dir?S.dir.lerp(v2,.45).normalize():v2.clone()}S.na.copy(N);const a=decor.aiguille,D9=S.dir||v2.set(0,-1,0);a.quaternion.setFromUnitVectors(v1.set(0,-1,0),D9);a.position.copy(N).addScaledVector(D9,.10);a.visible=true
  {const q=lieu(S,max(0,faits-1),.02,v1),x0=q.x,y0=q.y,z0=q.z,X=a.position.x-D9.x*.60,Y=a.position.y-D9.y*.60,Z9=a.position.z-D9.z*.60,l=hypot(X-x0,Y-y0,Z9-z0),mou=.10+.12*max(0,.7-l),L=[];for(let k=0;k<NF;k++){const w=k/(NF-1);L.push([mix(x0,X,w)+.03*sin(w*9+u*7)*sin(PI*w),mix(y0,Y,w)-mou*4*w*(1-w)+.10*sin(PI*w),mix(z0,Z9,w)])}if(faits>0){filer(L);decor.fil.visible=true}}
  S.duo.forEach((v,k)=>{const s9=k?1:-1,moi=s9===(t9<PIQ?s:-s);lieu(S,min(n-1,j+(t9>.5?1:0)),0,v1);const x=v1.x-S.o9[0],z=v1.z-S.o9[2],az=x*sin(S.h9)+z*cos(S.h9),[X,Z9]=S.P(s9*1.02,az),dx=X-v.x,dz=Z9-v.z,l=hypot(dx,dz);v.x+=dx*min(1,d*9);v.z+=dz*min(1,d*9);v.h=S.versLui[k]+.0;v.vit=0;v.haut=.035*abs(sin(u*11+k*1.5))*clamp(l*6);const m=viser(v,moi?v2.copy(N):v2.copy(k===(s>0?1:0)?A:B),[0,0,0]);
   Object.assign(Q[k],{urx:.22+.10*(moi?1:0),brx:.08,py:-.04,trx:.10,try:0,mgx:m[0]-.09,mgy:m[1]-.02,mgz:m[2],mdx:m[0]+.07,mdy:m[1]+.02,mdz:m[2],cgx:-.8,cdx:.8,cgy:-.2,cdy:-.2,bouche:moi?.30:.16,sourcil:.3,clin:0})})
  S.mine=t9>PIQ&&t9<PIQ+.3?'dents':'surpris';if(i>=n&&u>tc[n]+.12)suite(S,'noeud')}
 function reveiller(S){const p=S.lui,F=S.F,A=F?.D?.flatMap(o=>o.armes)||[],e=A.find(q=>q.ecu&&q.libre!==undefined);if(e){e.x.updateWorldMatrix?.(true,false);m1.copy(e.x.matrixWorld)}if(O.S===F)O.finir()
  if(e&&p.shield?.visible&&p.ecu!==false){p.shield.updateWorldMatrix(true,false);m3.copy(p.shield.matrixWorld).invert();const deja=heap.length;p.ecu=false;signal('shield',{p,h:p.h+PI/2});p.shield.visible=false;const o=heap.length>deja&&heap[heap.length-1];if(o?.quoi==='ecu'){o.g.updateMatrix();m1.multiply(m3.multiply(o.g.matrix)).decompose(o.g.position,o.q,v1);o.g.quaternion.copy(o.q);o.v.set(0,0,0);o.w.set(0,0,0);o.bounce=2}}
  E.outils.deposer(p);p.sonne=0;S.role(p,[['couture38',5.4],['moue',11],['applaudit',7]],2);S.role(S.g,[['attend',.8],['leve',3.6],['repos',6],['attend',99]]);voix(p,'aie',.6);foley(400,150,.2,.2);S.trem=.4}
 agonie.poses.couture38=(p,o,A9,d)=>{agonie.poses.assis(p,o,A9,d);const x=A9.x38=(A9.x38||0)+min(d||0,.05),b=etape(.55,1.0,x)*(1-etape(2.5,2.9,x)),t9=etape(2.7,3.2,x)*(1-etape(4.7,5.1,x));q1.setFromEuler(e9.set(-.34*b+.07*t9+.03*sin(x*2.3),.13*sin(x*3.1)*b+.05*sin(x*1.3),.05*t9,'YXZ'));o.h.slerp(q1,etape(.05,.45,x))
  if(b>.01||t9>.01){const {ici}=empoigne.outils;for(const i of [0,1]){const s=i?1:-1;if(p.hands[i].perdu)continue;ici(v1,s*.30,.74+.05*sin(x*7+i*2),-.44);o.M[i].lerp(v1,b*.9)}if(!p.hands[1].perdu){ici(v1,.10,1.42+.02*sin(x*9),-.50);o.M[1].lerp(v1,t9)}}}
 E.actes.couche38={pas(S,p){p.mine9=S.mine||'sonne';p.sonne=S.mine==='sonne'?t+.4:0}};E.actes.couche38.nom='couche38'
 E.actes.couture38={debut(S,p){auSol(p,'couture38',.6)},pas(S,p,x){p.mine9=x<.6?'sonne':x<2.6?'surpris':x<4.6?'dents':'sourire'}};E.actes.couture38.nom='couture38'
 const faux=(S,x,z,y=0)=>{const [X,Z9]=S.P(x,z);return [{x:X,z:Z9,h:0,floor:S.o9[1]+y,os:1}]}
 const eux=S=>S.duo.filter(v=>v.g.visible&&hypot(v.x-S.lui.x,v.z-S.lui.z)<3.2).map(v=>[v]),large=(k,f)=>{f.ecart=k;return f}
 const plans=[[9,large(.6,(S,u)=>({L:[[S.lui],...(S.etat==='vient'?[faux(S,-1.34,.34),faux(S,1.34,.34)]:eux(S))],az:S.capv+mix(.42,.20,u),D:mix(5.0,4.2,u),y:2.1,vise:.55,f:40}))],
  [9,large(.6,(S,u)=>({L:[[S.lui],...eux(S)],az:S.capv+mix(-.24,.08,u),D:mix(3.9,3.5,u),y:2.5,vise:.45,f:40}))],
  [14,large(.6,(S,u,x)=>{const k=clamp((S.zt??0)/1.15);return {L:[...eux(S),faux(S,0,mix(-.25,.95,k),-.75)],az:S.capv+mix(.36,-.24,ease(clamp(x/4.2))),D:mix(3.2,2.8,k),y:mix(2.0,2.3,k),vise:mix(.55,.70,k),f:40}})],
  [6.4,(S,u)=>({L:[[S.lui],...eux(S)],az:S.capv+mix(-.22,.16,u),D:mix(4.4,3.7,u),y:1.25,vise:.75,f:40})],
  [5.4,(S,u)=>({L:[[S.lui]],az:S.capv+mix(.34,.10,u),D:mix(2.9,2.5,u),y:1.15,vise:.85,f:38})],[6,Vu.large()],[6,Vu.haut({k:.1})]]
 const fin=S=>{finPorte(S);if(S.lui)S.lui.regard18=null;for(const m of [...decor.points,decor.aiguille,decor.fil,decor.noeud])if(m)m.visible=false;if(S.F&&O.S===S.F)O.finir();for(const v of Va.L){v.haut=0;v.roulis=0}},veut=C=>Z.on&&decor.noeud&&valets.pret&&O.S?.W0&&O.S.p===C.p&&C.p.root.visible&&!C.p.sanstete11&&remede.libre({x:O.S.W0.elements[12],z:O.S.W0.elements[14]},O.S.h9,[[-1.34,.34],[1.34,.34],[-1,1.1],[1,1.1],[-1.4,-.1],[1.4,-.1]])?40:0
 Object.assign(E.scenes,{cousu:{pour:'v',titre:'Cousu main',quand:veut,debut,pas,fin,plans,boucle:3},recousu:{pour:'d',titre:'Recousu, comme neuf',quand:veut,debut,pas,fin,plans,boucle:3}})
}
//@@ bouchon.js
'use strict'
const bouchon={on:true}
if(!R.software&&typeof remede==='object'&&remede.outils){
 const Z=bouchon,E=epilogue,Va=valets,{TAILLE,vivre,aller,porte,ouvrir,finPorte}=Va.outils,{auSol,but,nuage,plans:Vu}=E.outils,{alea,poussiere,clameur,boum,secousse}=apparat.outils,{etape,son,voix,sansNeige,mainDe,cote9,champ}=remede.outils,{repere,ici,vers,tourne}=empoigne.outils
 const v1=V(),v2=V(),v3=V(),v4=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e9=new T.Euler(),m1=new T.Matrix4(),haut9=V(0,1,0),decor=Z.decor={L:[null,null]},TROU=.30
 function tailler(){
  const M=new Mason();M.lathe(0,0,0,[[0,-.195],[.080,-.193],[.090,-.172],[.096,-.02],[.106,.014],[.140,.040],[.151,.084],[.137,.128],[.092,.156],[0,.165]],0xe39a4a,0,20);M.lathe(0,0,0,[[.142,.070],[.153,.082],[.140,.128],[.094,.160],[0,.170]],0xf0b93a,0,20);M.lathe(0,0,0,[[.060,.166],[.058,.174],[0,.177]],0xc0242c,0,18);M.glaze(0,(x,y,z)=>{const k=x=>{const s=sin(x)*43758.5;return s-Math.floor(s)},a=k(Math.round(x*46)*12.9+Math.round(y*46)*78.2+Math.round(z*46)*37.7);return y>.064?1:(y<-.02?.94:1.06)*(a>.84?.66:a>.66?.86:1)})
  const mat=sansNeige({});for(const i of [0,1]){const m=decor.L[i]=new T.Mesh(M.geometry(),mat);m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;m.visible=false;m.name='bouchon38';world.add(m)}}
 coulisses.file.push(tailler)
 agonie.poses.perce38=(p,o,A9,d)=>{const N=A9.perce;repere(p,p.h);d=min(d||0,.05);N.x+=d;{const f=(-N.lean*190-N.vl*15)*d;N.vl+=f;N.lean+=N.vl*d}const r=sin(N.x*2.2),l=clamp(N.lean,-.42,.42)
  ici(o.b,0,.34,.16+.10*l);tourne(o.q,.13+l-.02*r,0,.015*r);o.k.copy(tourne(q1,.10+.35*l,0,0));for(let i=0;i<3;i++)N.t[i]+=(N.tete[i]-N.t[i])*min(1,d*9);o.h.setFromEuler(e9.set(N.t[0]-.35*l,N.t[1],N.t[2],'YXZ'))
  for(const i of [0,1]){const s=cote9(i);ici(o.P[i],s*.29,.151,-.42+(i?.03:0)+(l<0?.0:.05*l));vers(o.G[i],s*.3,1,-.3);tourne(o.F[i],.15+.5*max(0,l),-s*.3,0);if(p.hands[i].perdu)continue;const lib=i===(p.gaucher?0:1);v1.set(s*.50,.30,-.30);if(lib&&N.doigt>.01){v2.set(.03,TROU+.02*sin(N.x*13),-(A9.devant||.36)-.10).applyQuaternion(o.q).add(o.b);ici(o.M[i],s*.50,.30,-.34).lerp(v2,N.doigt)}else ici(o.M[i],s*(.50+.16*abs(l)),.30+.22*abs(l),-.34-.10*l);vers(o.C[i],s*.9,-.2,.4)}}
 E.actes.perce38={debut(S,p){const T8=p.trou36?.L,A=p.agonie;if(A){A.perce??={x:0,lean:0,vl:0,t:[.2,0,0],tete:[0,0,0],doigt:0};A.devant=abs(T8?.[0]?.position.z??.36)}auSol(p,'perce38',.75);p.sonne=0},pas(S,p){p.mine9=S.bo?.mine||'surpris'}};E.actes.perce38.nom='perce38'
 const bord=(p,k,dehors,o)=>{const L=p.trou36?.L,z=L?.[k]?.position.z??(k?.34:-.36),s=k?1:-1;p.body.updateWorldMatrix(true,false);o.set(0,TROU,z+s*(dehors+(k&&p.cape?.visible?.05:0))).applyMatrix4(p.body.matrixWorld);return o},sens=(p,k,o)=>o.set(0,0,k?1:-1).transformDirection(p.body.matrixWorld)
 const viser=(v,w,o)=>{const x=w.x-v.x,z=w.z-v.z,c=cos(v.h),n=sin(v.h);o[0]=(x*c-z*n)/TAILLE;o[1]=(w.y-v.floor-(v.haut||0))/TAILLE;o[2]=(x*n+z*c)/TAILLE;return o}
 const T0={voit:2.7,pousse:1.0,vol:1.45,regard:1.15,deux:1.55,tenue:1.55,tada:1.8}
 function debut(S){
  const p=S.lui=S.p,h=p.h,g=porte(21),hg=atan2(g.x-p.x,g.z-p.z),o=S.bo={de:0,mine:'sonne',tour:0,lances:[null,null],chutes:[-9,-9],mis:[0,0]};S.gens=Va.L;S.etat='vient';const c=cos(h),n=sin(h);o.P=(x,z)=>[p.x+x*c+z*n,p.z-x*n+z*c];o.caps=[h+PI,h]
  S.role(S.g,[['va',3.4],['attend',99]]);S.role(p,[['couche',1.15],['perce38',99]])
  const L=min(10.5,hypot(g.x-p.x,g.z-p.z)-1);Va.L.forEach((v,i)=>{const e9=(i?1:-1)*.55;Object.assign(v,{x:p.x+sin(hg)*(L+i*.5)+e9*cos(hg),z:p.z+cos(hg)*(L+i*.5)-e9*sin(hg),h:hg,vit:3.2,pas:1,haut:0,roulis:0});v.floor=level(v.x,v.z);v.g.visible=true;S.objets.push(v.g)});S.objets.push(...decor.L)
  const dev=v=>(v.x-p.x)*n+(v.z-p.z)*c;o.duo=dev(Va.L[0])<dev(Va.L[1])?[Va.L[0],Va.L[1]]:[Va.L[1],Va.L[0]];o.loc=[[.04,-.98],[.20,1.16]];o.place=o.loc.map(([x,z],i)=>{const [X,Z9]=o.P(x,z);return {x:X,z:Z9,h:o.caps[i]+(i?.17:-.04)}});S.ira=v=>{const i=S.etat==='vient'?o.duo.indexOf(v):-1;return i<0?null:o.place[i]}
  const cote=[1,-1].sort((u,w)=>abs(angleDiff(h+u*PI/2,S.cap))-abs(angleDiff(h+w*PI/2,S.cap)))[0];S.capv=h+PI-cote*(PI/2-.20);o.vue=angleDiff(S.capv+PI,h)*.76;o.cote=cote;S.chute=[p.x+sin(S.capv)*2,p.z+cos(S.capv)*2,3.2];let b=null;for(const w of [2.35,2.05,1.70,-2.5,2.7,-2.1,0]){const x=p.x-sin(S.capv)*2.3-cote*w*cos(S.capv),z=p.z-cos(S.capv)*2.3+cote*w*sin(S.capv);if(hypot(x,z)<16.5&&abs(level(x,z)-level(p.x,p.z))<.08){b={x,z};break}}if(b)but(S,S.g,b.x,b.z,null,2.2)
  S.degage9=()=>{champ(p.x,p.z,S.capv);fatal.degager?.([[...o.P(0,-2.2),...o.P(0,2.3)]],.75)};S.degage9()
 }
 const suite=(S,k,coupe)=>{S.etat=k;S.bo.de=S.X;if(coupe){S.reste=0;S.degage9()}}
 const planter=(p,k,m,e)=>{bord(p,k,e,m.position);sens(p,k,v4);m.quaternion.setFromUnitVectors(haut9,v4);m.visible=true}
 const enMain=(v,m,x,y,z)=>{mainDe(v,x,y,z,m.position);v4.set(sin(v.h),.12,cos(v.h)).normalize();m.quaternion.setFromUnitVectors(haut9,v4);m.visible=true}
 function voler(S,k,u){const o=S.bo,p=S.lui,v=o.duo[k],m=decor.L[0],f=o.vol??={de:bord(p,k,.02,V()).clone(),w:alea(8,14)};mainDe(v,0,1.30,-.40,v1);const T1=.13;if(u<T1){const t9=u/T1;m.position.copy(f.de).lerp(v1,t9);sens(p,k,v4);m.quaternion.setFromUnitVectors(haut9,v4)}
  else{f.choc??=v1.clone();const x=u-T1,b=k?1:-1,y9=v.floor+.13;let y=f.choc.y+3.2*x-6.2*x*x;const pose=y<y9;if(pose){y=y9;f.pose??=x}const t9=min(x,f.pose??x),[dx,dz]=[sin(p.h)*b,cos(p.h)*b],l=-.55*t9+.10,lat=.50*t9;m.position.set(f.choc.x+dx*l+cos(p.h)*lat,y,f.choc.z+dz*l-sin(p.h)*lat);q1.setFromAxisAngle(v3.set(cos(p.h),.2,-sin(p.h)).normalize(),t9*f.w);m.quaternion.copy(q1).multiply(q2.setFromUnitVectors(haut9,v4.set(0,0,1)));if(pose)S.une('sol'+o.tour,S.X,()=>{foley(900,300,.06,.2);son('froisse',p)})}
  m.visible=true;if(u>=T1)S.une('front'+o.tour,S.X,()=>{o.chutes[k]=S.X;boum(190,.16,.4);foley(1700,500,.06,.4);if(typeof poings26==='object')poings26.jouer?.('gifle',{x:v.x,z:v.z,gain:.7});clameur(1);cheer(1);secousse(.35);grains?.jette&&[...Array(9)].forEach(()=>grains.jette(1,v1.x,v1.y,v1.z,alea(-1.4,1.4),alea(.4,2),alea(-1.4,1.4),alea(.05,.09),alea(.35,.6),0xffd45a))})}
 function sonner(S,k,Q){const o=S.bo,v=o.duo[k],x=S.X-o.chutes[k];if(x>1.75)return 0;const t9=clamp(x/.42),leve=etape(1.15,1.70,x),b=(1-leve)*etape(.10,.40,x),s=k?1:-1,L=.50*ease(t9)*(1-leve),[X,Z9]=o.P(o.loc[k][0],o.loc[k][1]+s*L);v.x=X;v.z=Z9;v.vit=0;v.h=o.place[k].h;v.haut=t9<1?.22*4*t9*(1-t9)*.8:0
  if(x>.40)S.une('assis'+o.tour,S.X,()=>{foley(280,80,.16,.28);nuage(v,6,1.4,.26)});Object.assign(Q[k],{assis:b,py:-.31*b,pgz:-.2*b,pdz:-.2*b,urx:-.34*(1-t9)-.08*b,trx:-.30*(1-etape(.2,.6,x)),mgx:-.36,mgy:mix(.62,.40,b),mgz:mix(-.05,.24,b),mdx:mix(.36,.06,etape(.45,.7,x)),mdy:mix(.62,1.22,etape(.45,.7,x)),mdz:mix(-.05,-.42,etape(.45,.7,x)),cdx:.9,cdy:-.3,bouche:x<.5?.6:.2,clin:x<.8?.95:.3,sourcil:x<.6?.9:-.6});return 1}
 function pas(S,X,d){
  const p=S.lui,o=S.bo,A=p.agonie,N=A?.perce,duo=o.duo,Q=[{},{}],u=S.X-o.de,e=S.etat,[m0,m9]=decor.L;S.trem=max(0,(S.trem||0)-d*3);if(S.palA&&S.palA<20)S.palA=20;ouvrir(S,d,S.X<2.4||e==='part'&&duo.some(v=>hypot(v.x,v.z)>11&&v.g.visible));m0.visible=m9.visible=false
  const face=k=>{const v=duo[k];v.h+=angleDiff(o.place[k].h,v.h)*min(1,d*9);v.vit=0;v.x+=(o.place[k].x-v.x)*min(1,d*8);v.z+=(o.place[k].z-v.z)*min(1,d*8);v.haut=0},pousser=(k,f)=>{const v=duo[k];bord(p,k,mix(.42,.10,f),v2);const m=viser(v,v2,[0,0,0]);Object.assign(Q[k],{urx:.16+.44*f,brx:.10+.22*f,py:-.10*f-.04,trx:-.08,mgx:m[0]-.09,mgy:m[1]-.03,mgz:m[2]+.10,mdx:m[0]+.09,mdy:m[1]+.03,mdz:m[2]+.10,cgx:-.8,cdx:.8,cgy:-.3,cdy:-.3,bouche:.28,sourcil:-.7,clin:f>.55&&f<1?.9:0})}
  if(e==='vient'){let la=0;duo.forEach((v,i)=>{if(aller(v,o.place[i].x,o.place[i].z,3.4,d,o.place[i].h))la++;v.foulee=.42});o.mine=X<1.7?'sonne':'surpris';if(N){N.tete=[-.38*etape(1.8,2.2,X),.45*o.vue*etape(1.8,2.2,X),.05];N.doigt=etape(2.2,2.7,X)}if(la===2&&X>2.6||X>8.5)suite(S,'voit',true)}
  else if(e==='voit'){
   face(0);face(1);const k=etape(.10,.50,u)*(1-etape(1.35,1.65,u)),c9=etape(1.75,2.05,u);N.doigt=1-etape(0,.25,u);N.tete=[mix(-.34,.02,etape(1.2,1.6,u)),o.vue*mix(.45,.9,etape(1.2,1.6,u))+.22*sin(u*4)*(u<1.3?1:.3),0];duo.forEach((v,i)=>Object.assign(Q[i],{urx:.60*k,brx:.34*k,py:-.24*k,trx:-.26*k,mgx:-.30,mgy:.60,mgz:-.24*k-.05,mdx:mix(.30,.16,k),mdy:mix(.60,1.10+.05*sin(u*15+i),k*etape(.6,.8,u)),mdz:-.30*k-.05,sourcil:.8*k,bouche:.35*etape(.6,.8,u)*k,clin:0}))
   if(u>.62)S.une('coucou',S.X,()=>{voix(p,'han',.3)});if(c9>0){Object.assign(Q[0],{mdx:mix(.34,.30,c9),mdy:mix(.62,1.46,c9),mdz:mix(.16,-.20,c9),cdx:1,cdy:.1,bouche:.5*c9,sourcil:.7});if(u>1.85)enMain(duo[0],m0,.30,1.52,-.26);S.une('trouve',S.X,()=>{fight.remue?.('tinte',p,1)})}
   if(u>T0.voit){o.tour=1;suite(S,'pousse')}}
  else if(e==='pousse'){
   const k=o.tour===1?0:1,f=etape(.12,.40,u)*.45+etape(.45,.86,u)*.55,s=k?-1:1;face(0);face(1);pousser(k,f);const g=1-k;if(sonner(S,g,Q)===0)Object.assign(Q[g],{urx:.14,trx:.05,mgx:-.24,mgy:.80,mgz:-.24,mdx:.24,mdy:.80,mdz:-.24,sourcil:.5,bouche:.15})
   if(f>.02)N.vl+=s*(f<.98?1:0)*(6+3*sin(X*50))*d*(f>.4?1.6:1);N.tete=[k?-.10:.06,o.vue,0];o.mine=f>.4?'dents':'surpris';if(f<.985){planter(p,k,m0,.20*(1-etape(.40,.86,u))+.30*(1-etape(.12,.40,u))-.02)}
   if(f>.40)S.une('serre'+o.tour,S.X,()=>{son('succion',p,1);voix(p,'han',.4)});if(u>.62)S.une('grince'+o.tour,S.X,()=>son('fil',p))
   if(u>=.90){S.trem=.5;N.vl+=s*2.6;son('bouchon',p)||tone(180,720,.09,'triangle',.22);o.vol=null;poussiere(...o.P(0,k?-.5:.6),{n:5,v:1.2,taille:.14,force:.4,haut:.8,rayon:.12});suite(S,'vol')}}
  else if(e==='vol'){const k=o.tour===1?1:0,g=1-k;face(g);voler(S,k,u);if(!sonner(S,k,Q)&&u<.14)Object.assign(Q[k],{urx:.14,mgx:-.24,mgy:.80,mgz:-.24,mdx:.24,mdy:.80,mdz:-.24,sourcil:.7})
   Object.assign(Q[g],{urx:.16*(1-etape(.1,.4,u)),mgx:-.14,mgy:1.24,mgz:-.36,mdx:.14,mdy:1.24,mdz:-.36,cgx:-.8,cdx:.8,bouche:.5,sourcil:1,clin:u>.7?.5:0});N.tete=[.03,o.vue*.8+.45*sin(u*5)*Math.exp(-u*1.5),0];o.mine='surpris';if(u>T0.vol){if(o.tour===1){o.tour=2;suite(S,'pousse')}else suite(S,'regard')}}
  else if(e==='regard'){
   face(0);face(1);const k=etape(.15,.45,u),h=etape(.62,.82,u);duo.forEach((v,i)=>{const s=i?1:-1;if(sonner(S,i,Q))return;Object.assign(Q[i],{trz:.16*k*s,try:-.22*k*s,trx:.10*sin((u-.5)*18)*etape(.45,.55,u)*(1-etape(.95,1.1,u)),mdx:.26,mdy:mix(.62,1.0,h),mdz:mix(-.05,-.34,h),mgx:-.26,mgy:mix(.62,1.0,h),mgz:mix(-.05,-.34,h),sourcil:-.4,bouche:.12})});N.tete=[0,o.vue*.55+.55*sin(u*5.5),0];o.mine='surpris';if(h>.05)enMain(duo[0],m0,0,1.0,-.42);if(h>.05)enMain(duo[1],m9,0,1.0,-.42);if(u>T0.regard){o.tour=3;suite(S,'deux')}}
  else if(e==='deux'){
   const f=u<.36?.16*sin(PI*u/.36):u<.72?.16*sin(PI*(u-.36)/.36):etape(.78,.98,u)*.5+etape(1.0,1.18,u)*.5;face(0);face(1);pousser(0,f);pousser(1,f);const ou=mix(.30,-.02,u<.72?f:etape(.78,1.18,u));planter(p,0,m0,ou);planter(p,1,m9,ou);N.tete=[.08*f,o.vue,.03*sin(X*40)*f];o.mine=f>.4?'dents':'surpris'
   for(const [i,x] of [[0,.16],[1,.52]])if(u>x)S.une('compte'+i,S.X,()=>foley(420,160,.10,.22));if(u>1.10)S.une('ploc',S.X,()=>{son('cueille',p)||tone(300,900,.08,'triangle',.2);son('succion',p,0);boum(130,.16,.3);voix(p,'aie',.6);S.trem=.8;secousse(.6);clameur(1.1)});if(u>T0.deux){o.mis=[1,1];suite(S,'tenue')}}
  else{
   const h9=e==='tenue'?Math.exp(-abs(u-.85)*16):0,j=.05*h9;if(N){planter(p,0,m0,-.02+j);planter(p,1,m9,-.02+j)}
   if(e==='tenue'){const k=1-etape(.25,.55,u),r=u>.85?Math.exp(-(u-.85)*5):0;face(0);face(1);duo.forEach((v,i)=>Object.assign(Q[i],{urx:.60*k-.16*r,py:-.10*k-.06*r,mgx:-.20,mgy:mix(1.02,.84,k),mgz:-.42,mdx:.20,mdy:mix(1.02,.84,k),mdz:-.42,cgx:-.8,cdx:.8,sourcil:.9,bouche:.10+.4*r,clin:0}));N.tete=[-.04+.24*h9,o.vue*.9+.16*sin(u*3),0];o.mine='surpris';if(u>.83)S.une('hoquet',S.X,()=>{N.vl+=.9;voix(p,'han',.7);tone(420,760,.07,'triangle',.05);for(const v of duo)v.haut=0});if(u>T0.tenue){suite(S,'tada',true);S.role(S.g,[['leve',3.6],['repos',6],['attend',99]])}}
   else if(e==='tada'){const k=etape(.05,.3,u);duo.forEach((v,i)=>{const b=S.capv+PI,[X9,Z9]=o.P(i?o.cote*.86:o.cote*.10,i?1.02:-1.06),L9=hypot(X9-v.x,Z9-v.z),m=min(L9,2.6*d);v.vit=L9>.05?1.6:0;if(L9>1e-3){v.x+=(X9-v.x)/L9*m;v.z+=(Z9-v.z)/L9*m}v.h+=angleDiff(b+(i?.25:-.25)*o.cote*-1,v.h)*min(1,d*8);Object.assign(Q[i],{mgx:mix(-.36,-.62,k),mgy:mix(.62,1.32,k),mgz:-.16,mdx:mix(.36,.62,k),mdy:mix(.62,1.32,k),mdz:-.16,cgx:-1,cdx:1,cgy:-.4,cdy:-.4,bouche:.6*k,clin:.6*k,sourcil:.6})});N.tete=[-.38*etape(.2,.5,u)*(1-etape(1.1,1.4,u)),o.vue*.8,0];o.mine=u>1.1?'sourire':'surpris';if(u>.06)S.une('voila',S.X,()=>{fight.remue?.('tinte',p,1);clameur(1.6);cheer(1.4);tribunes.ola.prete=0;tribunes.lancerOla?.()});if(u>T0.tada)suite(S,'part')}
   else{const g=porte(24);if(N)N.tete=[-.06+.16*sin(X*.8),o.vue*.75+.2*sin(X*.6),0];o.mine=(X%7)<4.6?'sourire':'surpris';duo.forEach((v,i)=>{if(!v.g.visible)return;const s=i?.5:-.5;aller(v,g.x+s*cos(gateAngle),g.z-s*sin(gateAngle),2.5,d);v.foulee=.36;if(hypot(v.x,v.z)>21.5)v.g.visible=false;if((X*.6+i)%3>1.7)Object.assign(Q[i],{mdx:.40,mdy:1.36+.05*sin(X*12),mdz:-.12,bouche:.4})})}}
  apparat.tremble=max(apparat.tremble||0,S.trem);duo.forEach((v,i)=>vivre(v,d,Q[i]))
 }
 const eux=S=>S.bo.duo.filter(v=>v.g.visible&&hypot(v.x-S.lui.x,v.z-S.lui.z)<3).map(v=>[v]),large=(k,f)=>{f.ecart=k;return f},faux=(S,x,z)=>{const [X,Z9]=S.bo.P(x,z);return [{x:X,z:Z9,h:0,floor:level(X,Z9),os:1}]}
 const plans=[[9,large(.7,(S,u)=>({L:[[S.lui],faux(S,0,-1.1),faux(S,0,1.2)],az:S.capv+mix(.42,.20,u),D:mix(4.6,3.9,u),y:1.35,vise:.62,f:40}))],[30,large(.6,(S,u,x)=>({L:[[S.lui],faux(S,0,-1.62),faux(S,0,1.30)],az:S.capv+.16*sin(x*.32),D:mix(3.9,3.4,clamp(x/9)),y:1.12,vise:.68,f:40}))],[6.5,large(.6,(S,u)=>({L:[[S.lui],...eux(S)],az:S.capv+mix(-.12,.20,u),D:mix(3.7,3.3,u),y:1.05,vise:.70,f:38}))],[5.4,large(.8,(S,u)=>({L:[[S.lui]],az:S.capv+mix(.10,.30,u),D:mix(2.7,2.4,u),y:1.05,vise:.75,f:38}))],[6,Vu.large()],[6,Vu.haut({k:.1})]]
 const fin=S=>{finPorte(S);for(const m of decor.L)if(m)m.visible=false;for(const v of Va.L){v.haut=0;v.roulis=0}},veut=C=>Z.on&&decor.L[1]&&valets.pret&&C.p.root.visible&&C.p.trou36&&C.p.agonie?.pose==='lance36'&&!C.p.sanstete11&&remede.libre(C.p,C.p.h,[[0,-1.3],[0,1.5],[.5,-1],[-.5,1.2],[1,0],[-1,0]])?40:0
 Object.assign(E.scenes,{bouche:{pour:'v',titre:'Rebouché',quand:veut,debut,pas,fin,plans,boucle:3},rebouche:{pour:'d',titre:'Rebouché, et ça tient',quand:veut,debut,pas,fin,plans,boucle:3}})
}
//@@ tete-envers.js
'use strict'
const envers={on:true}
if(!R.software&&typeof remede==='object'&&remede.outils&&typeof acharne==='object'&&acharne.recoller){
 const Z=envers,E=epilogue,Va=valets,{TAILLE,vivre,aller,porte,ouvrir,finPorte}=Va.outils,{auSol,but,nuage,plans:Vu}=E.outils,{alea,poussiere,clameur,boum,secousse}=apparat.outils,{etape,son,voix,mainDe,cote9,champ}=remede.outils,{repere,ici,vers,tourne}=empoigne.outils
 const v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e9=new T.Euler(),AXE=.27,PENTE=.95
 agonie.poses.sanstete38=(p,o,A9,d)=>{const N=A9.tetu;repere(p,p.h);d=min(d||0,.05);N.x+=d;{const f=(N.but-N.lean)*130-N.vl*15;N.vl+=f*d;N.lean+=N.vl*d}const r=sin(N.x*2.1),l=N.lean
  ici(o.b,0,.34,.16);tourne(o.q,.10-l-.02*r,0,.02*r+N.roule);o.k.copy(tourne(q1,.10-.35*l,0,0));o.h.setFromEuler(e9.set(N.t[0],N.t[1],N.t[2],'YXZ'))
  for(const i of [0,1]){const s=cote9(i);ici(o.P[i],s*.29,.151,-.42+(i?.03:0));vers(o.G[i],s*.3,1,-.3);tourne(o.F[i],.15,-s*.3,0);if(p.hands[i].perdu)continue;const m=N.m[i],M=N.M[i],k=1-Math.exp(-d*(N.vif||10));for(let c=0;c<3;c++)m[c]+=(M[c]-m[c])*k
   v1.set(s*.435,.47,0).applyQuaternion(o.q).add(o.b);ici(v2,...m);v3.subVectors(v2,v1);const L9=v3.length();if(L9>.655)v2.copy(v1).addScaledVector(v3,.655/L9);o.M[i].copy(v2);vers(o.C[i],s*.9,-.3,.3)}}
 E.actes.sanstete38={debut(S,p){const A=p.agonie;if(A)A.tetu??={x:0,but:0,lean:.35,vl:0,roule:0,t:[0,0,0],vif:10,M:[0,1].map(i=>[cote9(i)*.56,.11,-.02]),m:[0,1].map(i=>[cote9(i)*.50,.11,-.40])};auSol(p,'sanstete38',.85);p.sonne=0},pas(S,p){p.mine9=S.te?.mine||'surpris'}};E.actes.sanstete38.nom='sanstete38'
 const monde=(G,x,y,z,h,rx=0,rz=0)=>{if(G.parent!==world)world.add(G);G.position.set(x,y,z);G.quaternion.setFromEuler(e9.set(rx,h,rz,'YXZ'))},vers9=(v,x,z)=>atan2(v.x-x,v.z-z)
 const auCou=(S,tour,leve,rx=0,rz=0)=>{const p=S.lui,H=p.sanstete11;if(!H)return;if(H.G9.parent!==p.body)p.body.add(H.G9);H.G9.position.set(0,(H.y0||1.25)+leve,0);H.G9.quaternion.setFromEuler(e9.set(rx,tour,rz,'YXZ'))}
 const BRAS={mgx:-.44,mdx:.44,mgz:-.60,mdz:-.60,cgx:-1,cdx:1,cgy:-.35,cdy:-.35},tenir=(Q,y,k=1)=>Object.assign(Q,BRAS,{mgy:y,mdy:y}),centre=(v,y,o)=>mainDe(v,0,y,-.74,o)
 const T0={ramasse:1.55,passe:3.05,pose:1.75,gaffe:3.0,manege:3.25,sonne:1.5,tada:1.8}
 function debut(S){
  const p=S.lui=S.p,h=p.h,g=porte(21),hg=atan2(g.x-p.x,g.z-p.z),o=S.te={de:0,mine:'sonne',tour:PI},H=p.sanstete11;S.gens=Va.L;S.etat='vient';const c=cos(h),n=sin(h);o.P=(x,z)=>[p.x+x*c+z*n,p.z-x*n+z*c];o.ou=(x,z)=>[(x-p.x)*c-(z-p.z)*n,(x-p.x)*n+(z-p.z)*c]
  {const i=heap.findIndex(x=>x.g===H.G9);if(i>=0)heap.splice(i,1)}H.G9.visible=true;o.p0=H.G9.position.clone();o.q0=H.G9.quaternion.clone();o.dep=[...o.p0]
  S.role(S.g,[['va',3.4],['attend',99]]);S.role(p,[['couche',1.0],['sanstete38',99]])
  const L=min(10.5,hypot(g.x-p.x,g.z-p.z)-1);Va.L.forEach((v,i)=>{const e9=(i?1:-1)*.55;Object.assign(v,{x:p.x+sin(hg)*(L+i*.5)+e9*cos(hg),z:p.z+cos(hg)*(L+i*.5)-e9*sin(hg),h:hg,vit:3.2,pas:1,haut:0,roulis:0});v.floor=level(v.x,v.z);v.g.visible=true;S.objets.push(v.g)})
  const [lx,lz]=o.ou(o.p0.x,o.p0.z);o.s=lx<0?-1:1;const pres=v=>hypot(v.x-o.p0.x,v.z-o.p0.z);o.duo=pres(Va.L[0])<=pres(Va.L[1])?[Va.L[0],Va.L[1]]:[Va.L[1],Va.L[0]]
  {v1.set(0,0,-1).applyQuaternion(o.q0);const pref=h+PI-o.s*.6,a0=hypot(v1.x,v1.z)>.35?atan2(v1.x,v1.z):pref;o.az0=a0+clamp(angleDiff(pref,a0),-.7,.7);const a9=[1,-1].map(k=>o.az0+k*PI/2).sort((u,w)=>hypot(o.p0.x+sin(w)-p.x,o.p0.z+cos(w)-p.z)-hypot(o.p0.x+sin(u)-p.x,o.p0.z+cos(u)-p.z))[0];o.la={x:o.p0.x+sin(a9)*.68,z:o.p0.z+cos(a9)*.68,h:a9};o.htete=a9+angleDiff(o.az0,a9)*.55+PI}const bord=(s,x=1.22)=>{const [X,Z9]=o.P(s*x,.10);return {x:X,z:Z9,h:h+s*PI/2}};o.bords=[bord(o.s),bord(-o.s)];{const [x,z]=o.P(0,-1.42);o.face={x,z,h:h+PI}}{const [x,z]=o.P(0,1.06);o.dos={x,z,h}}
  S.ira=v=>S.etat==='vient'?o.duo.indexOf(v)?o.bords[1]:o.la:null
  S.capv=h+o.s*PI/2;S.capv=[h+PI/2,h-PI/2].sort((u,w)=>abs(angleDiff(u,S.cap))-abs(angleDiff(w,S.cap)))[0];S.chute=[...o.P(0,-2.1),3.0];const loin9=-Math.sign(sin(S.capv-h))||1;let b=null;for(const [X,Z9] of [[2.35,.55],[2.1,.9],[2.6,.2],[1.7,1.6],[-2.35,.55],[-1.7,1.6],[0,2.5]]){const [x,z]=o.P(X*loin9,Z9);if(hypot(x,z)<16.5&&abs(level(x,z)-level(p.x,p.z))<.08){b={x,z};break}}if(b)but(S,S.g,b.x,b.z,null,2.2)
  const milieu=[(p.x+o.p0.x)/2,(p.z+o.p0.z)/2],VUES={vient:()=>champ(...milieu,o.az0),ramasse:()=>champ(o.p0.x,o.p0.z,o.az0,3.6,1.9),porte:()=>champ(p.x,p.z,h+PI),avance:()=>champ(p.x,p.z,S.capv+angleDiff(h+PI,S.capv)*.17),gaffe:()=>champ(p.x,p.z,h,3.6,2),manege:()=>champ(p.x,p.z,h+PI),tada:()=>champ(p.x,p.z,h+PI)};S.degage9=k=>VUES[k]?.();S.degage9('vient');fatal.degager?.([[...o.P(-1.6,0),...o.P(1.6,0)],[...o.P(0,-1.8),p.x,p.z]],.8)
 }
 const suite=(S,k,coupe)=>{S.etat=k;S.te.de=S.X;if(coupe){S.reste=0;S.degage9(k)}}
 const tate=(N,X)=>{for(const i of [0,1]){const s=cote9(i),a=X*3.1+i*PI,l=max(0,sin(a));N.M[i][0]=s*(.46+.22*sin(X*1.3+i*2));N.M[i][1]=.11+.16*l;N.M[i][2]=-.05-.34*(.5+.5*cos(a))}N.roule=.08*sin(X*3.1)}
 function pas(S,X,d){
  const p=S.lui,o=S.te,N=p.agonie?.tetu,H=p.sanstete11,duo=o.duo,Q=[{},{}],u=S.X-o.de,e=S.etat,[A9,B9]=duo;S.trem=max(0,(S.trem||0)-d*3);if(S.palA&&S.palA<24)S.palA=24;ouvrir(S,d,S.X<2.4||e==='part'&&duo.some(v=>hypot(v.x,v.z)>11&&v.g.visible))
  const fixe=(v,b)=>{v.h+=angleDiff(b.h,v.h)*min(1,d*9);v.vit=0;v.x+=(b.x-v.x)*min(1,d*8);v.z+=(b.z-v.z)*min(1,d*8);v.haut=0},regarde=(a,b,c=.85,f=0,j=0)=>{p.regard18=[a,b,c,f,j]},repos=i=>{const s=cote9(i);return [s*.54,.12,-.04]}
  if(N&&!/passe|gaffe|manege/.test(e))N.vif=10
  if(e==='vient'){let la=0;if(aller(A9,o.la.x,o.la.z,3.4,d,o.la.h))la++;if(aller(B9,o.bords[1].x,o.bords[1].z,3.4,d,o.bords[1].h))la++;A9.foulee=B9.foulee=.42;if(N)tate(N,X);o.mine=X<1.7?'sonne':'surpris';if(X>1.6)regarde(.5*sin(X*2.2),.35,.95);if(la===2&&X>2.7||X>8.5){o.p0.copy(H.G9.position);o.q0.copy(H.G9.quaternion);suite(S,'ramasse',true)}}
  else if(e==='ramasse'){
   fixe(A9,o.la);fixe(B9,o.bords[1]);if(N)tate(N,X);const b=etape(0,.38,u)*(1-etape(.46,.95,u)),m=etape(.42,.95,u),y=mix(.42,.98,m);Object.assign(Q[0],{urx:.62*b,py:-.20*b,brx:.30*b,trx:-.10*b+.12*m*etape(1,1.2,u),bouche:.35*etape(1.05,1.2,u),sourcil:.6});tenir(Q[0],mix(.62,y,etape(0,.35,u)));centre(A9,y,v2);if(u<.42)monde(H.G9,o.p0.x,o.p0.y,o.p0.z,0),H.G9.quaternion.copy(o.q0)
   else{q2.setFromEuler(e9.set(-.10,o.htete+.18*sin(u*5)*etape(1,1.2,u),0,'YXZ'));if(H.G9.parent!==world)world.add(H.G9);H.G9.position.lerpVectors(o.p0,v2,m);H.G9.quaternion.slerpQuaternions(o.q0,q2,m)}
   Object.assign(Q[1],{mdx:.34,mdy:1.30+.05*sin(X*11),mdz:-.20,cdx:1,bouche:.4,sourcil:.6});o.mine=u<1?'surpris':'sourire';regarde(0,.25,1);if(u>.42)S.une('prise',S.X,()=>{son('saisit',p);son('froisse',p)});if(u>1.1)S.une('bonjour',S.X,()=>voix(p,'han',.4));if(u>T0.ramasse)suite(S,'porte',true)}
  else if(e==='porte'){fixe(B9,o.bords[1]);if(N)tate(N,X);const la=aller(A9,o.bords[0].x,o.bords[0].z,2.6,d,o.bords[0].h);A9.foulee=.30;tenir(Q[0],.98);centre(A9,.98,v2);monde(H.G9,v2.x,v2.y+.02*sin(X*12),v2.z,o.htete+angleDiff(A9.h,o.htete)*etape(0,.5,u),0,.06*sin(X*12));Object.assign(Q[1],{mgx:-.34,mdx:.34,mgy:1.05,mdy:1.05,mgz:-.40,mdz:-.40,bouche:.4,sourcil:.6});o.mine='surpris';regarde(.3*sin(X*3),0,1);if(la&&u>.5||u>4)suite(S,'passe')}
  else if(e==='passe'){
   fixe(A9,o.bords[0]);fixe(B9,o.bords[1]);const J=[[.25,.97,0],[1.40,2.12,1]];let vol=null,chez=u<J[0][0]?0:u<J[1][0]?1:0;for(const [a,b,k] of J)if(u>=a&&u<b)vol={k,x:(u-a)/(b-a)}
   duo.forEach((v,i)=>{const j=J[i],prend=J[1-i][1],lance=etape(j[0]-.22,j[0]-.05,u)*(1-etape(j[0]+.05,j[0]+.35,u)),recu=Math.exp(-abs(u-prend-.05)*9)*(u>prend-.1?1:0),ici9=chez===i&&!vol;tenir(Q[i],.98-.22*etape(j[0]-.24,j[0]-.10,u)*(1-etape(j[0]-.08,j[0],u))+.42*etape(j[0]-.08,j[0]+.02,u)*(1-etape(j[0]+.2,j[0]+.5,u))-.16*recu);Object.assign(Q[i],{urx:.12*lance-.16*recu,py:-.10*recu-.06*lance,bouche:.45,sourcil:.7,clin:ici9?0:.2})})
   if(vol){const v=duo[vol.k],w=duo[1-vol.k],x=vol.x;centre(v,1.30,v1);centre(w,.96,v2);v3.lerpVectors(v1,v2,x);v3.y+=4*.96*x*(1-x);const s=vol.k?-1:1;monde(H.G9,v3.x,v3.y,v3.z,p.h,0,-s*o.s*tau*x);S.une('lance'+vol.k,S.X,()=>{fight.remue?.('envol',p,1)||son('froisse',p);voix(p,'aie',.5)});regarde(0,0,1);o.mine='surpris'}
   else{const v=duo[chez];centre(v,Q[chez].mgy,v2);monde(H.G9,v2.x,v2.y,v2.z,v.h+PI,0,0);o.mine=u>2.2?'sourire':'surpris';regarde(.2*sin(u*7),0,1)}
   for(const [i,j] of J.entries())if(u>j[1])S.une('recu'+i,S.X,()=>{son('saisit',p);foley(520,200,.05,.2);clameur(.8)})
   if(N){N.vif=14;N.roule=0;const [gx]=o.ou(H.G9.position.x,H.G9.position.z),k=u<2.45;for(const i of [0,1]){const s=cote9(i),f=u>2.45?etape(2.45,2.62,u)-etape(2.62,2.72,u):0;N.M[i]=k?[clamp(gx*.75,-.42,.42)+s*.17,1.32+.05*sin(u*16+i*2),.02]:[s*.50,.12+.55*f,-.30]}N.but=k?0:.25*etape(2.55,2.7,u);if(u>2.68)S.une('poing',S.X,()=>{boum(150,.14,.4);foley(300,90,.12,.3);nuage(A9,3,.8,.16);S.trem=.6;poussiere(...o.P(0,-.35),{n:6,v:1.3,taille:.14,force:.5,haut:.12,rayon:.4})})
    if(u>2.72)duo.forEach((v,i)=>{const b=Math.exp(-(u-2.72)*7);v.haut=.18*4*clamp((u-2.72)/.26)*(1-clamp((u-2.72)/.26));Q[i].sourcil=1;Q[i].bouche=.6*b+.1})}
   if(u>T0.passe){for(const v of duo)v.haut=0;suite(S,'avance',true)}}
  else if(e==='avance'){aller(B9,o.dos.x,o.dos.z,2.2,d,o.dos.h);B9.foulee=.30;const la=aller(A9,o.face.x,o.face.z,2.5,d,o.face.h);A9.foulee=.28;tenir(Q[0],.98);centre(A9,.98,v2);monde(H.G9,v2.x,v2.y+.02*sin(X*12),v2.z,A9.h+PI,0,.05*sin(X*12));o.mine='sourire';regarde(0,0,.9);if(N){N.but=0;N.M=[repos(0),repos(1)]}if(la&&u>.4||u>4)suite(S,'pose')}
  else if(e==='pose'){
   fixe(A9,o.face);fixe(B9,o.dos);{const k=etape(0,.35,u)*(1-etape(1.35,1.6,u));Object.assign(Q[1],{urx:.42*k,brx:.10*k,mgx:-.20,mdx:.20,mgy:mix(.66,.98,k),mdy:mix(.66,.98,k),mgz:mix(-.06,-.44,k),mdz:mix(-.06,-.44,k),cgx:-.8,cdx:.8,bouche:.2*k,sourcil:-.5*k})}if(N){N.but=PENTE*etape(0,.1,u)*(1-etape(1.35,1.4,u));N.M=[repos(0),repos(1)]}const f=etape(.55,.82,u),y=mix(.98,1.22,etape(.1,.5,u));tenir(Q[0],y);Object.assign(Q[0],{urx:.10*f,brx:.10*f,py:-.04*f,sourcil:-.4,bouche:.2,clin:u>.7&&u<1?.95:0})
   if(u<.55){centre(A9,y,v2);monde(H.G9,v2.x,v2.y,v2.z,A9.h+PI,0,.06*sin(u*20));o.pq=null}
   else if(u<.86){if(!o.pq){const G=H.G9;p.body.attach(G);o.pq={p:G.position.clone(),q:G.quaternion.clone()}}const k=(u-.55)/.31,g=ease(k);H.G9.position.copy(o.pq.p).lerp(v2.set(0,H.y0||1.25,0),k<1?k*k:1);q2.setFromEuler(e9.set(0,PI,0));H.G9.quaternion.slerpQuaternions(o.pq.q,q2,g)}
   else{auCou(S,PI,-.03*Math.exp(-(u-.86)*8)*cos((u-.86)*30));const w=etape(1.0,1.2,u),b=sin((u-1.0)*16);Object.assign(Q[0],{mgx:mix(-.44,-.10,w),mdx:mix(.44,.10,w),mgy:mix(y,.86+.06*b,w),mdy:mix(y,.86-.06*b,w),mgz:mix(-.60,-.36,w),mdz:mix(-.60,-.36,w),bouche:.5*w,clin:.8*w,sourcil:.6*w,urx:0})}
   if(u>.84)S.une('plante',S.X,()=>{son('cueille',p);son('succion',p,0);boum(170,.13,.35);voix(p,'han',.8);S.trem=.5;secousse(.45);clameur(1)});o.mine=u>.8&&u<1.05?'dents':'sonne';regarde(0,0,u>.8&&u<1.05?.1:.9);if(u>T0.pose){suite(S,'gaffe',true);const b=o.bords[1];B9.x=b.x;B9.z=b.z;B9.h=b.h}}
  else if(e==='gaffe'){
   fixe(A9,u<.7?o.face:o.bords[0]);if(u>=.7)A9.vit=1.4;fixe(B9,o.bords[1]);if(N){N.but=0;N.vif=9;const k=etape(.7,1.0,u);N.M=[0,1].map(i=>{const s=cote9(i);return k>.5?[s*(.20+.05*sin(u*9+i)),1.36+.07*sin(u*11+i*2),-.34]:repos(i)})}
   auCou(S,PI+.10*sin(u*7)*etape(1.6,1.7,u),0,.16*etape(.5,.8,u)*(1-etape(1.5,1.7,u)),0);const bas=etape(.45,.7,u)*(1-etape(1.45,1.6,u));regarde(u>1.6?.75*sin((u-1.6)*6):0,-.75*bas,1);o.mine='surpris';if(u>.75)S.une('mondos',S.X,()=>{voix(p,'aie',1);tone(620,330,.16,'triangle',.05)})
   duo.forEach((v,i)=>{const k=etape(1.5,1.8,u);Object.assign(Q[i],{urx:.18*k,try:0,trx:-.05*k,mgx:-.30,mdx:.30,mgy:mix(.62,1.12,k),mdy:mix(.62,1.12,k),mgz:-.20,mdz:-.20,sourcil:1*k,bouche:.55*k})});if(u>T0.gaffe)suite(S,'manege',true)}
  else if(e==='manege'){
   const k=clamp((u-.42)/2.0),tour=3*PI*k*k*(3-2*k),saut=clamp(u/.42),R9=.70+.20*ease(clamp((u-.42)/.45))*(1-etape(2.0,2.4,u)),pend=u<.42?ease(saut):1-etape(2.44,2.56,u),lache=u>2.46
   if(!o.colle)auCou(S,PI+tour,0,0,0);duo.forEach((v,i)=>{const s=i?-o.s:o.s,th=s*PI/2+tour,r=lache?mix(R9,1.10,ease(clamp((u-2.46)/.28))):mix(1.22,R9,ease(saut)),[x,z]=o.P(sin(th)*r,AXE+cos(th)*r);v.x=x;v.z=z;v.vit=0;v.h=p.h+th;const c=clamp((u-2.46)/.28),vite=min(1,k*4)*(1-etape(.8,1,k));v.haut=u<.42?.40*ease(saut)+.16*4*saut*(1-saut):lache?.40*(1-c*c):.40+.02*sin(u*20)
    if(!lache)Object.assign(Q[i],{mgx:-.20,mdx:.20,mgy:mix(.62,1.36,ease(saut)),mdy:mix(.62,1.36,ease(saut)),mgz:-.44-.12*vite,mdz:-.44-.12*vite,cgx:-.8,cdx:.8,cgy:-.2,cdy:-.2,urx:.10*vite,brx:.16*vite,pgz:.52*vite+.10*sin(u*17+i),pdz:.52*vite-.10*sin(u*17+i),pgy:.16*vite,pdy:.16*vite,trx:-.22*vite,bouche:.7,sourcil:1,clin:vite>.6?.85:0})
    else{const b=etape(.75,1,c);Object.assign(Q[i],{assis:b,py:-.31*b,pgz:-.2*b,pdz:-.2*b,urx:-.10*b,mgx:-.36,mdx:.36,mgy:mix(1.0,.40,b),mdy:mix(1.0,.40,b),mgz:.10*b,mdz:.10*b,bouche:.6,sourcil:.9,clin:.9*b})}})
   {const n=Math.floor(tour/(PI/3));if(n>(o.cran||0)&&!lache){o.cran=n;foley(1500,700,.035,.22);fight.remue?.('racle',p,.5)}}if(N){N.vif=12;N.roule=.05*sin(tour);N.M=[0,1].map(i=>{const s=cote9(i);return [s*.60,.30+.10*sin(tour+i*PI),-.06]})}
   o.mine=lache?'sonne':'surpris';regarde(.8*sin(u*19),.4*cos(u*19),1);if(lache&&!o.colle){o.colle=1;acharne.recoller(p);S.une('clac',S.X,()=>{son('releve',p);foley(900,220,.09,.4);boum(200,.15,.4);S.trem=.7;secousse(.6);clameur(1.6);cheer(1.2)})}if(u>2.74)S.une('assis',S.X,()=>{foley(280,80,.16,.3);for(const v of duo)nuage(v,6,1.4,.26)});if(u>T0.manege){suite(S,'sonne')}}
  else{duo.forEach(v=>v.haut=0);const z=S.X-(o.t9??=S.X),r=Math.exp(-z*1.1);if(N){N.t=[.10*r*sin(z*8),.34*r*sin(z*5.2),.24*r*sin(z*6.4+1)];N.but=0;N.roule=0;N.vif=8}
   if(e==='sonne'){duo.forEach((v,i)=>{const b=1-etape(.55,1.05,u);v.vit=0;Object.assign(Q[i],{assis:b,py:-.31*b,pgz:-.2*b,pdz:-.2*b,trz:.16*sin(u*7+i)*b,mgx:-.36,mdx:.36,mgy:mix(.62,.40,b),mdy:mix(.62,.40,b),mgz:.1*b,mdz:.1*b,bouche:.3,clin:.4*b,sourcil:.3})});regarde(.7*cos(u*9)*r,.6*sin(u*9)*r,.8);o.mine='sonne';if(N)N.M=[repos(0),repos(1)];if(u>T0.sonne){suite(S,'tada',true);S.role(S.g,[['leve',3.6],['repos',6],['attend',99]])}}
   else if(e==='tada'){p.regard18=null;const k=etape(.05,.3,u);duo.forEach((v,i)=>{v.vit=0;v.h+=angleDiff(p.h+(sin(v.h-p.h)>0?.25:-.25),v.h)*min(1,d*8);Object.assign(Q[i],{mgx:mix(-.36,-.62,k),mgy:mix(.62,1.32,k),mgz:-.16,mdx:mix(.36,.62,k),mdy:mix(.62,1.32,k),mdz:-.16,cgx:-1,cdx:1,cgy:-.4,cdy:-.4,bouche:.6*k,clin:.6*k,sourcil:.6})});if(N){const g=etape(.3,.6,u);N.M=[0,1].map(i=>{const s=cote9(i);return g>.5?[s*.40,1.10+.02*sin(u*14),-.16]:repos(i)});N.t[1]+=.35*sin((u-.5)*6)*etape(.5,.7,u)}o.mine=u>.9?'sourire':'surpris';if(u>.06)S.une('voila',S.X,()=>{fight.remue?.('tinte',p,1);clameur(1.6);cheer(1.4);tribunes.ola.prete=0;tribunes.lancerOla?.()});if(u>T0.tada)suite(S,'part')}
   else{const g=porte(24);if(N){N.t[1]+=.2*sin(X*.6);N.t[0]+=.06*sin(X*.8);const w=(X*.5)%3;N.M=[0,1].map(i=>{const s=cote9(i);return w<1.1&&i===0?[s*.36,1.10,-.18]:repos(i)})}o.mine=(X%7)<4.6?'sourire':'surpris';duo.forEach((v,i)=>{if(!v.g.visible)return;const s=i?.5:-.5;aller(v,g.x+s*cos(gateAngle),g.z-s*sin(gateAngle),2.5,d);v.foulee=.36;if(hypot(v.x,v.z)>21.5)v.g.visible=false;if((X*.6+i)%3>1.7)Object.assign(Q[i],{mdx:.40,mdy:1.36+.05*sin(X*12),mdz:-.12,bouche:.4})})}}
  apparat.tremble=max(apparat.tremble||0,S.trem);duo.forEach((v,i)=>vivre(v,d,Q[i]))
 }
 const large=(k,f)=>{f.ecart=k;return f},faux=(S,x,z)=>{const [X,Z9]=S.te.P(x,z);return [{x:X,z:Z9,h:0,floor:level(X,Z9),os:1}]},eux=S=>S.te.duo.filter(v=>v.g.visible&&hypot(v.x-S.lui.x,v.z-S.lui.z)<3).map(v=>[v]),av=S=>S.lui.h+PI
 const plans=[[9,large(.7,(S,u)=>{const [x,z]=S.te.ou(S.te.p0.x,S.te.p0.z);return {L:[[S.lui],faux(S,x*1.12,z*1.12)],az:S.te.az0+mix(-.10,.12,u),D:mix(4.4,3.8,u),y:.85,vise:.50,f:40}})],[9,large(.6,(S,u)=>({L:[[S.te.duo[0]],[{x:S.te.p0.x,z:S.te.p0.z,h:0,floor:level(S.te.p0.x,S.te.p0.z),os:1}]],az:S.te.az0+mix(.12,-.06,u),D:mix(2.9,2.6,u),y:.85,vise:.72,f:38}))],[9,large(.6,(S,u)=>({L:[[S.lui],faux(S,1.2,.1),faux(S,-1.2,.1)],az:av(S)+mix(.16,-.10,u),D:mix(3.7,3.3,u),y:1.15,vise:.85,f:40}))],[9,large(.6,(S,u)=>({L:[[S.lui],faux(S,0,-1.6)],az:S.capv+angleDiff(av(S),S.capv)*mix(.10,.24,u),D:mix(3.4,2.9,u),y:1.05,vise:.75,f:39}))],[9,large(.5,(S,u)=>({L:[[S.lui],faux(S,1.0,.1),faux(S,-1.0,.1)],az:S.lui.h+mix(-.16,.10,u),D:mix(3.0,2.45,ease(u)),y:1.40,vise:1.02,f:38}))],[9,large(.5,(S,u,x)=>({L:[[S.lui],faux(S,.8,.2),faux(S,-.8,.2)],az:av(S)+.14*sin(x*.5),D:mix(3.7,3.2,clamp(x/3)),y:1.20,vise:.98,f:40}))],[6.5,large(.6,(S,u)=>({L:[[S.lui],...eux(S)],az:av(S)+mix(-.14,.18,u),D:mix(3.6,3.2,u),y:1.10,vise:.85,f:38}))],[5.4,large(.8,(S,u)=>({L:[[S.lui]],az:av(S)+mix(.30,.10,u),D:mix(2.6,2.3,u),y:1.10,vise:.90,f:38}))],[6,Vu.large()],[6,Vu.haut({k:.1})]]
 const fin=S=>{finPorte(S);const p=S.lui;if(p){p.regard18=null;const H=p.sanstete11;if(H&&H.G9.parent!==world)world.attach(H.G9)}for(const v of Va.L){v.haut=0;v.roulis=0}},veut=C=>Z.on&&valets.pret&&C.p.root.visible&&C.p.sanstete11?.G9.name==='tete31'&&C.p.agonie?.pose==='tete31'&&!C.p.tronc10&&!C.p.jambes33&&remede.libre(C.p,C.p.h,[[0,-1.42],[1.22,.1],[-1.22,.1],[0,1],[.8,-1],[-.8,-1]])?40:0
 Object.assign(E.scenes,{envers:{pour:'v',titre:'La tête à l\u2019envers',quand:veut,debut,pas,fin,plans,boucle:3},endroit:{pour:'d',titre:'La tête sur les épaules',quand:veut,debut,pas,fin,plans,boucle:3}})
}
//@@ jambes-folles.js
'use strict'
const folles={on:true}
if(!R.software&&typeof remede==='object'&&remede.outils&&typeof coupCote==='object'&&coupCote.poserBas){
 const Z=folles,E=epilogue,Va=valets,{TAILLE,vivre,aller,porte,ouvrir,finPorte}=Va.outils,{auSol,but,nuage,plans:Vu}=E.outils,{alea,poussiere,clameur,boum,secousse}=apparat.outils,{etape,son,voix,mainDe,cote9,champ}=remede.outils,{repere,ici,vers,tourne,etatDe}=empoigne.outils
 const v1=V(),v2=V(),v3=V(),v4=V(),q1=new T.Quaternion(),e9=new T.Euler(),Y9=tronc10.y,DEBOUT=.70,RAYON=1.5
 const neuves=(x,z,h)=>({x,z,h,floor:level(x,z),y:.235,Y:.235,rx:-1.36,RX:-1.36,rz:0,RZ:0,saut:0,vit:0,ph:0,amp:.36,lift:.24,court:0,vif:16,pieds:[[-.25,.17,.74,-1.75],[.25,.17,.80,-1.75]],but9:[[-.25,.17,.74,-1.75],[.25,.17,.80,-1.75]]})
 function marcher(J,d){const k=1-Math.exp(-d*J.vif);J.y+=(J.Y-J.y)*k;J.rx+=(J.RX-J.rx)*k;J.rz+=(J.RZ-J.rz)*k;J.floor=mix(J.floor,level(J.x,J.z),min(1,d*14));if(J.court>.01){const p0=J.ph;J.ph+=PI*J.vit/(2*J.amp)*d;for(const i of [0,1])if(Math.floor((p0+i*PI)/PI)!==Math.floor((J.ph+i*PI)/PI)&&Math.floor((J.ph+i*PI)/PI)%2)foley(alea(300,420),130,.05,.16)}
  for(const i of [0,1]){const s=cote9(i),f=J.ph+i*PI,c=J.pieds[i],b=J.but9[i];let q=b;if(J.court>.01){const l=max(0,sin(f));q=[s*.19,.151+J.lift*l,J.amp*cos(f)-.02,-.75*l*(cos(f)>0?1:.25)].map((v,j)=>mix(b[j],v,J.court))}const k9=J.court>.5?1-Math.exp(-d*40):k;for(let j=0;j<4;j++)c[j]+=(q[j]-c[j])*k9}}
 agonie.poses.folles38=(p,o,A9,d)=>{const N=A9.folles,J=N.J,T8=p.tronc10;d=min(d||0,.05);N.x+=d;marcher(J,d);for(let i=0;i<3;i++)N.t[i]+=(N.T[i]-N.t[i])*min(1,d*9)
  const pris=ease(clamp(N.x/.7)),bob=J.court*.045*abs(sin(J.ph)),leve=J.saut
  repere(J,J.h);const C=T8?.bassin,B=C?C.b:v4,K=C?C.q:q1;ici(B,0,J.y+bob+leve,0);tourne(K,J.rx,0,J.rz+J.court*.05*sin(J.ph));if(C){if(pris<1){B.lerpVectors(N.b0,v1.copy(B),pris);K.copy(q1.copy(K)).slerp(N.q0,1-pris)}coupCote.poserBas(C)}o.k.copy(K)
  for(const i of [0,1]){const s=cote9(i),f=J.pieds[i],u=clamp((J.y-.455)/.245);ici(o.P[i],f[0],f[1]+leve,f[2]);vers(o.G[i],s*mix(.24,.14,u),mix(-.55,.34,u),-1);tourne(o.F[i],f[3],-s*.14,0)}
  if(N.entier){tourne(o.q,J.rx*.5+N.rx,0,N.rz);o.b.copy(B)}else{repere(N.siege,p.h+N.yaw);ici(o.b,0,N.haut-Y9+.012,0);tourne(o.q,N.rx+.02*sin(N.x*2.2),0,N.rz+.02*sin(N.x*1.7))}
  o.h.setFromEuler(e9.set(N.t[0],N.t[1],N.t[2],'YXZ'))
  for(const i of [0,1]){const s=cote9(i);if(p.hands[i].perdu)continue;const m=N.m[i],M=N.M[i],k=1-Math.exp(-d*N.vif);if(N.monde[i]){v2.copy(N.monde[i])}else{for(let c=0;c<3;c++)m[c]+=(M[c]-m[c])*k;v2.set(...m).applyQuaternion(o.q).add(o.b)}
   v1.set(s*.435,.47,0).applyQuaternion(o.q).add(o.b);v3.subVectors(v2,v1);const L9=v3.length();if(L9>.655)v2.copy(v1).addScaledVector(v3,.655/L9);v2.y=max(v2.y,level(v2.x,v2.z)+.11);o.M[i].copy(v2);v3.set(s*.9,N.entier?-.25:-.3,.35).applyQuaternion(o.q);o.C[i].copy(v3)}}
 const appui=i=>[cote9(i)*.52,.13+Y9,-.12]
 E.actes.folles38={debut(S,p){const A=p.agonie,C=p.tronc10?.bassin;if(A&&C&&!A.folles){const o=S.fo;A.folles={x:0,J:o.J,siege:o.siege,yaw:0,haut:0,rx:.06,rz:0,t:[0,0,0],T:[0,0,0],vif:10,entier:false,monde:[null,null],M:[appui(0),appui(1)],m:[appui(0),appui(1)],b0:C.b.clone(),q0:C.q.clone()}}auSol(p,'folles38',.8);p.sonne=0},pas(S,p){p.mine9=S.fo?.mine||'surpris'}};E.actes.folles38.nom='folles38'
 const T0={eveil:2.9,voit:1.05,fuite:3.9,stop:1.15,danse:2.05,tient:1.65,pose:1.75,entier:1.75,repart:9}
 function debut(S){
  const p=S.lui=S.p,h=p.h,e=p.agonie.sens31||1,g=porte(21),hg=atan2(g.x-p.x,g.z-p.z),C=p.tronc10.bassin,o=S.fo={de:0,mine:'sonne'};S.gens=Va.L;S.etat='eveil';const c=cos(h),n=sin(h),P=(x,z)=>[p.x+x*c+z*n,p.z-x*n+z*c]
  o.J=neuves(C.b.x,C.b.z,h);{const [x,z]=P(e*.66,-.24);o.siege={x,z,floor:level(x,z)}}o.sg=1
  S.role(S.g,[['va',3.4],['attend',99]]);S.role(p,[['folles38',99]]);if(coupCote.cordes?.m)coupCote.cordes.m.visible=false;S.depart=null
  const L=min(10.5,hypot(g.x-p.x,g.z-p.z)-1);Va.L.forEach((v,i)=>{const e9=(i?1:-1)*.55;Object.assign(v,{x:p.x+sin(hg)*(L+i*.5)+e9*cos(hg),z:p.z+cos(hg)*(L+i*.5)-e9*sin(hg),h:hg,vit:3.2,pas:1,haut:0,roulis:0});v.floor=level(v.x,v.z);v.g.visible=true;S.objets.push(v.g)})
  const A9=atan2(o.J.x-o.siege.x,o.J.z-o.siege.z);
  const av=atan2(S.g.x-o.siege.x,S.g.z-o.siege.z);S.capv=[A9+PI/2,A9-PI/2].sort((u,w)=>abs(angleDiff(w,av))-abs(angleDiff(u,av)))[0];S.cap=S.capv;S.chute=[o.siege.x+sin(S.capv)*1.4,o.siege.z+cos(S.capv)*1.4,3.4]
  const fond=-Math.sign(angleDiff(S.capv,A9)||1),loin=[0,1].map(i=>{const a=A9+fond*(i?.62:.12),r=i?2.35:2.6;return {x:o.siege.x+sin(a)*r,z:o.siege.z+cos(a)*r}});o.place=loin.map(q=>({...q,h:atan2(q.x-o.J.x,q.z-o.J.z)}));o.duo=[Va.L[0],Va.L[1]];S.ira=v=>S.etat==='eveil'?o.place[o.duo.indexOf(v)]:null
  let b=null;for(const w of [0,.4,-.4,.8,-.8,1.2,-1.2]){const x=o.siege.x-sin(S.capv+w)*3.1,z=o.siege.z-cos(S.capv+w)*3.1;if(hypot(x,z)<16.5&&abs(level(x,z)-o.siege.floor)<.08){b={x,z};break}}if(b)but(S,S.g,b.x,b.z,null,2.2)
  S.degage9=()=>{for(const q of heap){const G=q?.g?.position;if(!G)continue;const x=G.x-o.siege.x,z=G.z-o.siege.z,l=hypot(x,z)||.01,r=2.5+(q.f?.r||.3);if(l<r){const X=o.siege.x+x/l*r,Z9=o.siege.z+z/l*r;if(hypot(X,Z9)<18){G.y+=level(X,Z9)-level(G.x,G.z);G.x=X;G.z=Z9}}}champ(o.siege.x,o.siege.z,S.capv,5.4,2.8)};S.degage9()
 }
 const suite=(S,k,coupe)=>{S.etat=k;S.fo.de=S.X;if(coupe){S.reste=0;S.degage9()}}
 const rond=(o,a,r)=>[o.siege.x+sin(a)*r,o.siege.z+cos(a)*r],cap9=(a,sg)=>atan2(-cos(a)*sg,sin(a)*sg)
 const tendre=(Q,y,z,k=1)=>Object.assign(Q,{mgx:-.18*k-.30*(1-k),mdx:.18*k+.30*(1-k),mgy:mix(.62,y,k),mdy:mix(.62,y,k),mgz:mix(-.05,z,k),mdz:mix(-.05,z,k),cgx:-.8,cdx:.8,cgy:-.3,cdy:-.3})
 function pas(S,X,d){
  const p=S.lui,o=S.fo,N=p.agonie?.folles,J=o.J,duo=o.duo,Q=[{},{}],u=S.X-o.de,e=S.etat;S.trem=max(0,(S.trem||0)-d*3);if(S.palA&&S.palA<26)S.palA=26;ouvrir(S,d,S.X<2.4||e==='repart'&&u>2);if(!N)return
  const suivre9=(vers9=.5,az=S.capv)=>{const c=atan2(o.siege.x-J.x,o.siege.z-J.z),w=angleDiff(c+angleDiff(az+PI,c)*vers9,p.h+N.yaw);N.yaw+=w*min(1,d*6);return w},pied=(i,...f)=>{J.but9[i]=f},repos=(l=.21)=>{pied(0,-l,.151,.02,0);pied(1,l,.151,-.02,0)};for(const v of duo)if(e!=='stop'&&e!=='fuite')v.haut=0
  J.saut=0;N.monde[0]=N.monde[1]=null
  if(e==='eveil'){
   J.vif=14;const kick=u<.55?.10*abs(sin(u*17)):0;if(u<.55){J.Y=.235+kick*.4;J.RX=-1.36;pied(0,-.25,.17+kick,.74,-1.75);pied(1,.25,.17+.10*abs(cos(u*17))*(u<.5?1:0),.80,-1.75)}
   else if(u<1.05){J.Y=.455;J.RX=0;pied(0,-.24,.17,.40,-1.75);pied(1,.24,.17,.40,-1.75)}else if(u<1.40){J.Y=.52;pied(0,-.22,.17,.34,-1.45);pied(1,.24,.151,-.16,0)}else if(u<1.75){J.Y=DEBOUT;repos()}
   else{const k=u<2.2?0:1,a=u<2.2?u-1.75:u-2.2;J.Y=DEBOUT-.01;const l=etape(0,.10,a)*(1-etape(.34,.44,a)),s=cote9(k);J.RZ=-s*.10*l;pied(1-k,-s*.20,.151,0,0);pied(k,s*(.24+.10*sin(X*46)*l),.151+.20*l,-.12*l,-.4*l)}
   for(const [k,x] of [[0,.12],[1,1.08],[2,1.42],[3,1.80],[4,2.25]])if(u>x)S.une('e'+k,S.X,()=>{foley(260,90,.10,.2);if(k>2)son('froisse',p)});if(u>1.45)S.une('debout',S.X,()=>{clameur(1);voix(p,'han',.6)})
   suivre9(.62);N.T=[-.06,.5*sin(u*2.4),0];o.mine=u<.7?'sonne':'surpris';N.M=[appui(0),u>1.5&&u<2.6?[.50,.58+.03*sin(u*9),-.46]:appui(1)];let la=0;duo.forEach((v,i)=>{if(aller(v,o.place[i].x,o.place[i].z,3.4,d,o.place[i].h))la++;v.foulee=.42});if(u>T0.eveil&&la===2||u>7)suite(S,'voit')}
  else if(e==='voit'){
   const cible=atan2(J.x-(duo[0].x+duo[1].x)/2,J.z-(duo[0].z+duo[1].z)/2);J.h+=angleDiff(cible,J.h)*min(1,d*12);J.RZ=0;J.saut=.17*4*clamp((u-.22)/.26)*(1-clamp((u-.22)/.26));J.Y=DEBOUT-.10*etape(.5,.7,u);const w=.02*sin(X*52)*etape(.5,.6,u);pied(0,-.17+w,.151,.03,0);pied(1,.17+w,.151,-.03,0);if(u>.24)S.une('sursaut',S.X,()=>{fight.remue?.('envol',p,1);foley(900,300,.05,.2)});if(u>.5)S.une('trem',S.X,()=>{fight.remue?.('racle',p,.4)})
   duo.forEach((v,i)=>{aller(v,o.place[i].x,o.place[i].z,1,d,atan2(o.place[i].x-J.x,o.place[i].z-J.z));const k=etape(.1,.3,u);tendre(Q[i],1.30,-.24,k);Object.assign(Q[i],{bouche:.7*k,sourcil:1})});suivre9(.62);N.T=[.05,0,0];o.mine='surpris';N.M=[appui(0),appui(1)];if(u>T0.voit){const a=atan2(J.x-o.siege.x,J.z-o.siege.z),v=duo[0],w=angleDiff(atan2(v.x-o.siege.x,v.z-o.siege.z),a);o.a0=o.a=a;o.r=hypot(J.x-o.siege.x,J.z-o.siege.z);o.sg=w>0?-1:1;{
     const G=S.buts?.get?.(S.g),W=atan2((G?.x??S.g.x)-o.siege.x,(G?.z??S.g.z)-o.siege.z),fin9=W+PI+o.sg*1.45;let D=o.sg*angleDiff(fin9,a);while(D<5.4)D+=tau;o.reste=D-.18;o.allant=clamp(D/3.7,1.8,2.9)}o.v0=duo.map(v=>({a:atan2(v.x-o.siege.x,v.z-o.siege.z),r:hypot(v.x-o.siege.x,v.z-o.siege.z)}));o.w=0;suite(S,'fuite',true)}}
  else if(e==='fuite'){
   o.w=mix(o.w,o.allant,min(1,d*5));o.a+=o.sg*o.w*d;o.reste-=o.w*d;o.r=mix(o.r,RAYON,min(1,d*3));[J.x,J.z]=rond(o,o.a,o.r);J.h+=angleDiff(cap9(o.a,o.sg),J.h)*min(1,d*14);J.vit=o.w*o.r;J.court=etape(0,.15,u);J.Y=DEBOUT-.03;J.RX=-.17;J.RZ=-o.sg*.10
   duo.forEach((v,i)=>{const q=o.v0[i],k=ease(clamp(u/.7)),rec=o.sg*(.80+i*.52),but9=o.a-rec,a=q.a+angleDiff(but9,q.a)*k,r=mix(q.r,1.62+.12*i,k),A8=k<1?a:but9,[x,z]=rond(o,A8,r);v.vit=hypot(x-v.x,z-v.z)/max(d,.004);v.vit=min(v.vit,4.2);v.x=x;v.z=z;v.h+=angleDiff(cap9(A8,o.sg),v.h)*min(1,d*12);v.haut=0;v.foulee=.40;tendre(Q[i],1.02+.05*sin(X*9+i),-.62);Object.assign(Q[i],{urx:.26,bouche:.6,sourcil:-.5})})
   const w=suivre9(.18);N.vif=12;N.T=[.02,clamp(w*.5,-.6,.6),0];N.M=[appui(0),[.70,.98+.12*sin(X*11),-.06]];o.mine=u%2<1.2?'furieux':'surpris';if(u%.32<d)poussiere(J.x,J.z,{n:3,v:1.2,taille:.16,force:.45,haut:.12,rayon:.12});if(u>.4)S.une('course',S.X,()=>{clameur(1.4);cheer(1.2)});if(u>2.2)S.une('ola',S.X,()=>{tribunes.ola.prete=0;tribunes.lancerOla?.()});if(o.reste<=0||u>8){o.v1=duo.map((v,i)=>o.a-o.sg*(.80+i*.52));suite(S,'stop')}}
  else if(e==='stop'){
   const f=etape(0,.22,u);o.w=mix(o.w,0,min(1,d*13));o.a+=o.sg*o.w*d;[J.x,J.z]=rond(o,o.a,RAYON);J.h+=angleDiff(cap9(o.a,o.sg),J.h)*min(1,d*14);J.court=max(0,1-u/.10);J.vit=o.w*RAYON;J.vif=20;J.RX=u<.25?.30:-.10;J.RZ=0;J.Y=mix(DEBOUT-.05,.44,f)+.26*etape(.85,1.1,u);if(u<.8){pied(0,-.24,.151,-.24,.10);pied(1,.24,.151,-.18,.10)}else repos();if(u<.25)S.une('frein',S.X,()=>{fight.remue?.('racle',p,1);poussiere(J.x,J.z,{n:9,v:1.8,taille:.22,force:.55,haut:.15,rayon:.2})})
   duo.forEach((v,i)=>{const t1=.10+i*.17,t2=t1+.52,k=clamp((u-t1)/(t2-t1)),a0=o.v1[i],a1=o.a+o.sg*(.62+.46*(1-i)),A8=u<t1?a0+o.sg*2.0*u:mix(a0+o.sg*2.0*t1,a0+o.sg*2.0*t1+angleDiff(a1,a0+o.sg*2.0*t1),k),[x,z]=rond(o,A8,1.62+.10*i);v.x=x;v.z=z;v.h+=angleDiff(cap9(A8,o.sg),v.h)*min(1,d*12);v.vit=u<t1?3.2:0;v.haut=k>0&&k<1?.95*4*k*(1-k):0;if(k>=1)S.une('chute'+i,S.X,()=>{foley(280,80,.16,.3);boum(170,.12,.3);nuage(v,7,1.5,.28);S.trem=.4;clameur(1.2)});if(k>0)S.une('vole'+i,S.X,()=>fight.remue?.('envol',p,1))
    const b=etape(.82,1,k);Object.assign(Q[i],k<=0?{mgx:-.18,mdx:.18,mgy:1.02,mdy:1.02,mgz:-.62,mdz:-.62,bouche:.8,sourcil:1}:{mgx:-.50,mdx:.50,mgy:mix(1.15+.12*sin(u*24),.42,b),mdy:mix(1.15-.12*sin(u*24),.42,b),mgz:mix(-.40,.16,b),mdz:mix(-.40,.16,b),urx:.55*(1-b)-.10*b,pgz:mix(.42,-.2,b),pdz:mix(.42,-.2,b),assis:b,py:-.31*b,bouche:.8,sourcil:1,clin:b>.8?.8:0})})
   suivre9(.4);N.T=[.02,0,0];N.M=[appui(0),appui(1)];o.mine='surpris';if(u>T0.stop){o.h0=J.h;suite(S,'danse',true)}}
  else if(e==='danse'){
   const face=o.a+PI;J.h+=angleDiff(face,J.h)*min(1,d*9);const r=mix(RAYON,.92,etape(.5,1.7,u));[J.x,J.z]=rond(o,o.a,r);J.court=0;J.vif=26;const b=u/.24,k=Math.floor(b)%2,f=b%1,l=sin(PI*f),s=cote9(k);J.Y=DEBOUT-.05*l+.03;J.RX=.08*sin(b*PI);J.RZ=-s*.14*l;J.saut=.05*l;pied(k,s*.20,.151+.30*l,-.26*l,-.5*l);pied(1-k,-s*.20,.151,.02,0);if(f<d/.24)foley(k?520:640,220,.05,.2)
   duo.forEach((v,i)=>{v.vit=0;v.haut=0;Object.assign(Q[i],{assis:1,py:-.31,pgz:-.2,pdz:-.2,urx:-.06,try:clamp(angleDiff(atan2(v.x-J.x,v.z-J.z),v.h),-1,1)*.8,trz:.12*sin(X*6+i),mgx:-.36,mdx:.36,mgy:.40,mdy:.40,mgz:.16,mdz:.16,bouche:.2,sourcil:-.6,clin:0})})
   suivre9(.42,o.azd=o.a-o.sg*1.45);const m=etape(1.35,1.62,u);N.vif=14;N.T=[-.14,0,.05];o.mine=u>.8?'sourire':'furieux';N.M=[appui(0),u<.9?appui(1):[.10,.46,-.42]];N.rx=mix(.06,-.22,etape(1.1,1.5,u));if(m>0){ici9(J,1,v2);N.monde[1]=(o.main??=V()).copy(o.main1??=main9(p,1,V())).lerp(v2,m)}if(u>T0.danse){o.pa=J.pieds[1].slice();suite(S,'tient');son('saisit',p);foley(700,240,.06,.35);clameur(1.5);S.trem=.4}}
  else if(e==='tient'){
   const l=1-etape(1.25,1.5,u);J.court=0;J.vif=30;J.RX=-.42*l;J.Y=DEBOUT-.07;J.RZ=.06*sin(X*37)*l;const f=X*24;pied(1,.20,.20+.03*sin(X*31)*l,.30*l,-.55*l);pied(0,-.20,.151+.20*max(0,sin(f))*l,-.10+.34*cos(f)*l,-.6*max(0,sin(f))*l);[J.x,J.z]=rond(o,o.a,.92+.03*sin(X*29)*l);if(u%.14<d&&l>.5){foley(alea(300,420),130,.05,.2);poussiere(J.x,J.z,{n:3,v:1.6,taille:.18,force:.5,haut:.12,rayon:.15})}
   ici9(J,1,v2);N.monde[1]=(o.main??=V()).copy(v2);N.rx=-.26;N.T=[-.10,0,.06*sin(X*30)*l];o.mine='dents';N.M=[[-.50,.13+Y9,.10],appui(1)];suivre9(.36,o.azd);duo.forEach((v,i)=>{const k=1-etape(.15+i*.1,.65+i*.1,u);v.vit=0;v.haut=0;Object.assign(Q[i],{assis:k,py:-.31*k,pgz:-.2*k,pdz:-.2*k,urx:.30*k*(1-k)*4,mgx:-.36,mdx:.36,mgy:mix(.62,.40,k),mdy:mix(.62,.40,k),mgz:.1*k,mdz:.1*k,bouche:.4,sourcil:.7})});if(u>T0.tient){
     o.cap=S.capv+PI;const a=o.cap;p.x=o.siege.x;p.z=o.siege.z;N.yaw=0;p.h=o.cap;duo.forEach((v,i)=>{const s=i?1:-1;v.x=o.siege.x+s*.72*cos(a)+.10*sin(a);v.z=o.siege.z-s*.72*sin(a)+.10*cos(a);v.h=atan2(v.x-o.siege.x,v.z-o.siege.z);v.haut=0});J.x=o.siege.x+sin(a)*.62;J.z=o.siege.z+cos(a)*.62;J.h=a;J.RX=J.rx=0;N.rx=.04;suite(S,'pose',true)}}
  else if(e==='pose'){
   const k=etape(.28,.92,u),bas=etape(1.05,1.20,u);N.haut=mix(0,DEBOUT+.20,k)-.20*bas+(k>.5?.012*sin(X*33)*(1-bas):0);N.vif=10;N.rx=.05*sin(u*9)*k*(1-bas);N.rz=.05*sin(u*7)*k*(1-bas);N.T=[-.20*k,.3*sin(u*4)*k,0];o.mine='surpris';N.M=[0,1].map(i=>k>.05?[cote9(i)*.66,.62+.05*sin(u*13+i*2),-.10]:appui(i));J.court=0;J.vif=16;J.Y=DEBOUT;J.RX=0;const g=etape(.55,1.0,u);J.x=o.siege.x+sin(o.cap)*.62*(1-g);J.z=o.siege.z+cos(o.cap)*.62*(1-g);{const w=sin(u*22)*(g>0&&g<1?1:0);pied(0,-.21,.151+.08*max(0,w),.02,0);pied(1,.21,.151+.08*max(0,-w),-.02,0)}
   duo.forEach((v,i)=>{const y=(N.haut+.62-.12)/TAILLE,t9=min(1.40,max(.66,y)),b=etape(.05,.28,u);v.haut=max(0,(y-1.40)*TAILLE)*.6;Object.assign(Q[i],{mgx:-.14,mdx:.14,mgy:mix(.62,t9,b),mdy:mix(.62,t9,b),mgz:-.42,mdz:-.42,cgx:-.8,cdx:.8,urx:.30*b*(1-k),brx:.12*b*(1-k),py:-.10*b*(1-k),clin:k>.1&&k<.95?.9:0,bouche:.3,sourcil:-.6})});if(u>.3)S.une('hisse',S.X,()=>{voix(p,'han',.6);son('succion',p,1);fight.remue?.('charge',p,.6)})
   if(u>1.18)S.une('emboite',S.X,()=>{coupCote.recoller(p);N.entier=true;p.x=J.x=o.siege.x;p.z=J.z=o.siege.z;p.floor=level(p.x,p.z);son('cueille',p);boum(180,.14,.4);foley(900,220,.09,.35);S.trem=.6;secousse(.5);clameur(1.5);cheer(1.2);poussiere(p.x,p.z,{n:8,v:1.5,taille:.18,force:.5,haut:.2,rayon:.3})});if(u>T0.pose){suite(S,'entier');S.role(S.g,[['leve',3.6],['repos',6],['attend',99]])}}
  else if(e==='entier'){
   repos();J.Y=DEBOUT;N.haut=0;N.rx=.02;N.rz=0;const k=etape(.05,.3,u),t9=etape(.95,1.2,u);N.T=[-.34*etape(.1,.35,u)*(1-t9),.30*sin(u*5)*(1-t9),0];o.mine=u<.95?'surpris':'sourire';N.M=[0,1].map(i=>{const s=cote9(i);return t9>.5?[s*.62,.86+.04*sin(u*12),-.16]:[s*.20,.20+.02*sin(u*16),-.46]});if(u>.9)S.une('voila',S.X,()=>{fight.remue?.('tinte',p,1);clameur(1.6);cheer(1.4)})
   duo.forEach((v,i)=>{const s=i?1:-1,a=o.cap,x=o.siege.x+s*1.02*cos(a)-.05*sin(a),z=o.siege.z-s*1.02*sin(a)-.05*cos(a),L9=hypot(x-v.x,z-v.z),m=min(L9,2.4*d);v.haut=0;if(L9>1e-3){v.x+=(x-v.x)/L9*m;v.z+=(z-v.z)/L9*m}v.vit=L9>.05?1.5:0;v.h+=angleDiff(o.cap+(i?-.2:.2),v.h)*min(1,d*8);Object.assign(Q[i],{mgx:mix(-.36,-.62,k),mgy:mix(.62,1.32,k),mgz:-.16,mdx:mix(.36,.62,k),mdy:mix(.62,1.32,k),mdz:-.16,cgx:-1,cdx:1,cgy:-.4,cdy:-.4,bouche:.6*k,clin:.6*k,sourcil:.6})});if(u>T0.entier){o.guide={x:p.x,z:p.z,h:p.h,vit:0,floor:p.floor};suite(S,'repart')}}
  else if(e==='repart'){
   const part=.75,g=porte(24);if(S.plan>4)S.p=S.g;if(u<part){const w=.03*sin(X*48)*etape(.1,.3,u);pied(0,-.19+w,.151,.02,0);pied(1,.19+w,.151,-.02,0);J.Y=DEBOUT-.07*etape(.2,.6,u);N.T=[-.40*etape(.15,.4,u),0,0];o.mine='surpris';N.M=[0,1].map(i=>[cote9(i)*.50,.34,-.22]);duo.forEach((v,i)=>{v.vit=0;Object.assign(Q[i],{sourcil:1,bouche:.4*etape(.3,.5,u)})});if(u>.1)S.une('retrem',S.X,()=>fight.remue?.('racle',p,.5))}
   else if(!o.sorti){const G=o.guide,w=u-part;aller(G,g.x,g.z,mix(1.5,3.9,etape(0,.5,w)),d);J.x=p.x=G.x;J.z=p.z=G.z;p.floor=level(p.x,p.z);J.h=p.h=G.h;J.vit=G.vit;J.court=etape(0,.12,w);J.Y=DEBOUT-.03;J.RX=-.10;N.rx=.26+.05*sin(X*12);N.rz=.08*sin(X*9);N.T=[.16,.4*sin(X*5),0];o.mine='furieux';N.vif=12;N.M=[0,1].map(i=>[cote9(i)*(.44+.14*sin(X*14+i*2)),1.02+.08*sin(X*17+i),.12]);S.une('fuit',S.X,()=>{S.reste=0;voix(p,'aie',1);clameur(1.8);cheer(1.5);tribunes.ola.prete=0;tribunes.lancerOla?.();fight.remue?.('envol',p,1)});if(u%.3<d)poussiere(p.x,p.z,{n:3,v:1.3,taille:.18,force:.45,haut:.12,rayon:.12});if(hypot(p.x,p.z)>21.6){o.sorti=1;p.root.visible=p.shadow.visible=false;S.p=S.g}}
   if(u>=part)duo.forEach((v,i)=>{if(!v.g.visible)return;const w=u-part-.75-i*.45;if(w<0){
     const dx=g.x-o.siege.x,dz=g.z-o.siege.z,l=hypot(dx,dz)||1,lat=((v.x-o.siege.x)*dz-(v.z-o.siege.z)*dx)/l,s=Math.sign(lat)||(i?1:-1),m=max(0,1.35-abs(lat))*min(1,d*9)*s,b=clamp((u-part)/.32);v.x+=dz/l*m;v.z-=dx/l*m;v.haut=.22*4*b*(1-b);v.h+=angleDiff(atan2(v.x-p.x,v.z-p.z),v.h)*min(1,d*9);Object.assign(Q[i],{bouche:.8,sourcil:1,mgx:-.50,mdx:.50,mgy:1.05,mdy:1.05,mgz:-.16,mdz:-.16,urx:-.20});return}v.haut=0;const s=(hypot(v.x,v.z)<16?1.5:.5)*(v.cote9??=((v.x-o.siege.x)*(g.z-o.siege.z)-(v.z-o.siege.z)*(g.x-o.siege.x)>0?1:-1));aller(v,g.x+s*cos(gateAngle),g.z-s*sin(gateAngle),3.6,d);v.foulee=.42;tendre(Q[i],1.20+.08*sin(X*11+i),-.55);Object.assign(Q[i],{urx:.20,bouche:.7,sourcil:1});if(hypot(v.x,v.z)>21.5)v.g.visible=false})}
  apparat.tremble=max(apparat.tremble||0,S.trem);duo.forEach((v,i)=>vivre(v,d,Q[i]))
 }
 const ici9=(J,i,o)=>{const f=J.pieds[i],c=cos(J.h),n=sin(J.h);return o.set(J.x+f[0]*c+f[2]*n,J.floor+f[1]+.10,J.z-f[0]*n+f[2]*c)},main9=(p,i,o)=>o.copy(etatDe(p).vu.M[i])
 const large=(k,f)=>{f.ecart=k;return f},faux=(x,z,y=0)=>[{x,z,h:0,floor:level(x,z)+y,os:1}],R9=(S,r)=>{const o=S.fo.siege,a=S.capv+PI/2;return [faux(o.x+sin(a)*r,o.z+cos(a)*r),faux(o.x-sin(a)*r,o.z-cos(a)*r)]},eux=S=>S.fo.duo.filter(v=>v.g.visible&&hypot(v.x-S.lui.x,v.z-S.lui.z)<4).map(v=>[v])
 const plans=[[9,large(.7,(S,u)=>({L:[faux(S.fo.siege.x,S.fo.siege.z),faux(S.fo.J.x,S.fo.J.z),...(S.etat==='voit'?eux(S):[])],az:S.capv+mix(-.12,.14,u),D:mix(4.2,3.6,u),y:.95,vise:.55,f:40}))],[9,large(.5,(S,u,x)=>({L:[faux(S.fo.siege.x,S.fo.siege.z),...(S.etat==='stop'?[faux(S.fo.J.x,S.fo.J.z),...eux(S)]:R9(S,1.75))],az:S.capv+.12*sin(x*.6),D:mix(5.2,4.7,u),y:1.75,vise:.45,f:42}))],[9,large(.7,(S,u)=>({L:[faux(S.fo.siege.x,S.fo.siege.z),faux(S.fo.J.x,S.fo.J.z),...eux(S)],az:S.fo.a-S.fo.sg*(1.45+mix(-.08,.10,u)),D:mix(3.9,3.3,u),y:.95,vise:.55,f:40}))],[9,large(.6,(S,u)=>({L:[faux(S.fo.siege.x,S.fo.siege.z),faux(S.fo.siege.x,S.fo.siege.z,.75),...R9(S,.85)],az:S.capv+mix(-.14,.10,u),D:mix(4.1,3.7,u),y:1.15,vise:.95,f:40}))],[2.8,large(.7,(S,u,x)=>{const p=S.lui,g=porte(24),dos=atan2(p.x-g.x,p.z-g.z);return {L:[S.fo.sorti?[S.g]:[p],...(S.fo.sorti?[]:eux(S))],az:dos+angleDiff(S.capv,dos)*mix(.62,-.02,ease(clamp(x/2.0))),D:mix(3.8,4.4,u),y:mix(1.35,2.05,ease(clamp(x/2.4))),vise:.95,f:44}})],[6,Vu.large()],[6,Vu.haut({k:.1})]]
 const fin=S=>{finPorte(S);for(const v of Va.L){v.haut=0;v.roulis=0;v.cote9=undefined}},veut=C=>{const T8=C.p.tronc10,o=C.p.agonie;if(!Z.on||!valets.pret||!C.p.root.visible||!T8?.bassin||o?.pose!=='cote31'||C.p.sanstete11||C.p.corps?.perdu?.has?.('jambeG')||C.p.corps?.perdu?.has?.('jambeD'))return 0;const e=o.sens31||1;return remede.libre({x:C.p.x+e*.66*cos(C.p.h),z:C.p.z-e*.66*sin(C.p.h)},C.p.h,[0,1,2,3,4,5,6,7].map(i=>[1.75*sin(i*PI/4),1.75*cos(i*PI/4)]))?40:0}
 Object.assign(E.scenes,{folles:{pour:'v',titre:'Ses jambes n\u2019en font qu\u2019à leur tête',quand:veut,debut,pas,fin,plans,boucle:3},cou:{pour:'d',titre:'Prendre ses jambes à son cou',quand:veut,debut,pas,fin,plans,boucle:3}})
}
//@@ sommeil.js
'use strict'
const sommeil29={on:true,dort:false,en:'',fois:0,formes:0,images:0,octets:0,ms:0}
{
 const S=sommeil29,A=aisance,props=R.properties,taches=n=>A.travaux?.some(o=>o.nom===n),possible=()=>S.on&&typeof A.lacher==='function'&&typeof tas14==='object'&&!R.getContext?.()?.isContextLost?.()
 S.duel=()=>possible()&&!roam.active&&!veiled&&!ended&&coulisses.pret&&!town.visible&&(!!stage||!paused)&&!$('#menu')?.open
 const matieres=(o,f)=>{for(const m of [o.material,o.customDepthMaterial,o.customDistanceMaterial].flat())if(m?.isMaterial)f(m)}
 const images=(m,f)=>{for(const k in m)if(m[k]?.isTexture)f(m[k]);const U=props.get(m).uniforms;if(U)for(const k in U){const v=U[k]?.value;if(v?.isTexture)f(v);else if(Array.isArray(v))for(const x of v)if(x?.isTexture)f(x)}}
 const racines=()=>[town,...(typeof crew==='object'?crew:[]).map(p=>p.root)]
 function* arene(G,X){
  const dort=new Set(racines()),L=[...world.children];let n=0
  while(L.length){const o=L.pop();if(dort.has(o))continue;for(const c of o.children)L.push(c);const g=o.geometry;if(g){G.add(g);for(const k in g.attributes)G.add(g.attributes[k]);if(g.index)G.add(g.index)}matieres(o,m=>images(m,t=>X.add(t)));if(++n%300===0)yield}}
 const surCarte=g=>!!g._listeners?.dispose?.length,gardee=(g,G)=>{if(G.has(g)||g.index&&G.has(g.index))return true;for(const k in g.attributes)if(G.has(g.attributes[k]))return true;return false}
 const poids=g=>{let n=g.index?.array?.byteLength||0;for(const k in g.attributes)n+=g.attributes[k].array?.byteLength||0;return n}
 const entiere=g=>{if(g.index&&!g.index.isGLBufferAttribute&&g.index.array.length<g.index.count)return false;for(const k in g.attributes){const q=g.attributes[k];if(q.isGLBufferAttribute||!(q.isInterleavedBufferAttribute?q.data.array:q.array)?.length)return false}return true}
 const rendable=(t,partagees)=>{const I=t.image;if(!t.version||!I||t.isRenderTargetTexture||t.isFramebufferTexture||t.isVideoTexture||Array.isArray(I)||partagees.has(I))return false;return 'data' in I?!!I.data?.length:(I.naturalWidth??I.width)>1&&I.complete!==false}
 function* coucher(){
  const de=performance.now(),G=new Set(),X=new Set();S.formes=S.images=S.octets=0;yield* arene(G,X);tas14.coucher();if(typeof ombres14==='object')ombres14.oublier?.();yield
  if(soils.layers)planches.coucher(soils.layers);yield
  const Y=new Set(),vues=new Set(),parties=new Set(),L=racines();let n=0
  const lacher=g=>{if(vues.has(g))return false;vues.add(g);if(!surCarte(g)||gardee(g,G)||!entiere(g))return false;S.octets+=poids(g);S.formes++;parties.add(g);g.dispose();return true}
  while(L.length){const o=L.pop();for(const c of o.children)L.push(c);const g=o.geometry;if(g){if(lacher(g))n+=6;if(parties.has(g))A.lacher(o)}matieres(o,m=>images(m,t=>{if(!X.has(t))Y.add(t)}));if((n+=1)>70){n=0;yield}}
  for(const f of S.aussi)for(const g of f())if(g&&lacher(g)){A.lacher(g);if((n+=6)>70){n=0;yield}}
  const sources=new Map(),partagees=new Set();for(const t of [...X,...Y]){const I=t.image;if(!I)continue;if(sources.has(I)&&sources.get(I)!==t)partagees.add(I);sources.set(I,t)}yield
  for(const t of Y)if(rendable(t,partagees)&&props.get(t).__webglTexture){t.dispose();S.images++;yield}
  S.dort=true;S.en='';S.fois++;S.ms=performance.now()-de}
 S.coucher=coucher
 S.aussi=[()=>(typeof folk==='object'?folk:[]).flatMap(n=>[n.fin7,n.m?.geometry]).filter(g=>g?.isBufferGeometry)]
 function* lever(){
  const de=performance.now();let sols=false;(soils.layers?planches.lever(soils.layers):Promise.resolve()).then(()=>{sols=true},()=>{sols=true})
  yield* tas14.lever();if(typeof ombres14==='object')ombres14.oublier?.();while(!sols)yield 'attend'
  S.en='';S.leve=performance.now()-de;signal('reveil',{});if(paused||veiled)A.recense()}
 S.lever=()=>{if(S.en==='reveil'||!S.dort&&S.en!=='coucher')return false;const i=A.travaux.findIndex(o=>o.nom==='sommeil');if(i>=0)A.travaux.splice(i,1)[0].suite.return();S.dort=false;S.en='reveil';A.etaler(lever(),'reveil');return true}
 {const avant=roam.enter;roam.enter=(...x)=>{S.lever();return avant.apply(roam,x)}}
 let depuis=0,finie=0;const tour=()=>{later(tour,320);if(!possible()||relance13.perdue)return
  if(S.en==='coucher'&&!taches('sommeil')){S.en='';S.dort=true}
  if(S.duel()){finie=0;if(++depuis>9&&!S.dort&&!S.en&&builtTown&&!taches('tas')&&!taches('reveil')){S.en='coucher';A.etaler(coucher(),'sommeil')}}
  else{depuis=0;const calme=ended&&!stage&&!A.regarde?.()||paused&&!!$('#menu')?.open&&ended;finie=calme?finie+1:0;if(finie>4&&(S.dort||S.en==='coucher'))S.lever()}}
 if(typeof setTimeout==='function'&&!R.software)later(tour,2500)
 R.domElement?.addEventListener?.('webglcontextrestored',()=>{if(S.en==='coucher'){S.en='';S.dort=true}})
}
//@@ parties.js
'use strict'
{
 const P=partie,rempli=(o,v)=>{for(const k of Object.keys(o))if(!(k in v))delete o[k];return Object.assign(o,v)}
 const nb=(x,n=0)=>Number.isFinite(+x)&&x!==null?max(0,floor(+x)):n,objet=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},liste=v=>Array.isArray(v)?v:[],tri=(v,ok)=>Object.fromEntries(Object.entries(objet(v)).filter(([k])=>ok[k])),refaire=(L,N)=>{L.splice(0,L.length,...N)}
 P.volet('bourse',v=>ouvrirBourse(v),()=>purse)
 P.volet('emblemes',v=>armorial12.ouvrir(v),()=>armorial12.tenir())
 P.volet('blasons',v=>ouvrirBlasons(v),()=>book)
 P.volet('penderie',v=>penderie12.ouvrir(v),()=>penderie12.tenues)
 P.volet('achats',v=>refaire(bought,liste(v).filter(k=>furnishings[k])),()=>bought)
 P.volet('meubles',v=>{meubles=liste(v).filter(k=>furnishings[k])})
 P.volet('nid',v=>{rempli(nid,lireNid(v));meubles=[];nidRevoir()},()=>nid)
 P.volet('etages',v=>{Object.assign(etages,lireEtages(v));revoirPieces()},()=>({ouvert:etages.ouvert,acquis:etages.acquis,decor:etages.decor}))
 P.volet('bras',v=>{strength=clamp(nb(v),0,2)},()=>strength)
 P.volet('services',v=>{const d=objet(v);duty.open=tri(d.open,errands);duty.done=liste(d.done).filter(k=>errands[k])},()=>duty)
 P.volet('plumes',v=>{refaire(treasure,liste(v).filter(i=>feathers[i]));if(builtTown)scatter()},()=>treasure)
 P.volet('album',v=>rempli(album,tri(v,fishes)),()=>album)
 P.volet('quintaine',v=>{jousted=nb(v)},()=>jousted)
 P.volet('lauriers',v=>rempli(laurels,{titres:0,vaincus:[],...objet(v)}),()=>laurels)
 P.volet('contrat',v=>{contract=contracts[v]?v:null},()=>contract)
 P.volet('besace',v=>rempli(bag,Object.fromEntries(Object.entries(tri(v,foods)).filter(([,n])=>n>0).map(([k,n])=>[k,min(bagRoom,floor(n))]))),()=>bag)
 P.volet('gouts',v=>{tasted.clear();for(const k of liste(v))if(foods[k])tasted.add(k)},()=>[...tasted])
 P.volet('palmares',v=>rempli(palmares,lirePalmares(objet(v))),()=>palmares)
 P.volet('grandtournoi',v=>rempli(gala.book,{titres:0,editions:0,...objet(v)}),()=>gala.book)
 P.volet('renom',v=>{auxGradins.renom=clamp(nb(v,20),0,999)},()=>auxGradins.renom)
 P.volet('causeries',v=>rempli(souvenirs7,relit7(v)),()=>souvenirs7)
 P.volet('modes',v=>rempli(annales,lireAnnales(objet(v))),()=>annales)
 P.volet('rivaux',v=>refaire(panoplies.vus,liste(v).filter(n=>typeof n==='string')),()=>panoplies.vus)
 P.volet('visage',v=>rempli(visage,visagePropre(v||{})))
 P.volet('appris',v=>rempli(met9,objet(v)));P.volet('lecon',v=>{learned=!!v});P.volet('amis',v=>refaire(friends,liste(v).filter(c=>typeof c==='string'&&decodeKnight(c)).slice(0,12)));P.volet('partage',v=>{shareMe=v!==false&&v!==0})
 P.volet('habits',v=>{habits={...freshHabits(),...objet(v)}});P.volet('niveau',v=>{if(niveaux[v]){niveau=v;skill=niveaux[v];const o=$('#rival');if(o&&o.value!=='passif')o.value=v}});P.volet('sang',v=>{gore=v!==false});P.volet('vise',v=>setMire(v!==false,true));P.volet('dirigee',v=>{escrime.option=v===true})
 P.volet('heure',v=>{if(moods[v])mood=v});P.volet('taille',v=>{if(+v)document.documentElement?.style?.setProperty('--taille',+v)});P.volet('agres',v=>v===null?rempli(ressorts.vus,{}):Object.assign(ressorts.vus,objet(v)))
 function nidRevoir(){if(roomNow&&roomNow===nidR){roomNow.enter?.();nidBuild()}}
 function revoirPieces(){
  for(const [k,r] of Object.entries(rooms)){
   if(r.origine||etages.decor[k]){const voulu={...r.origine,...etages.decor[k]},change=JSON.stringify(voulu)!==JSON.stringify(r.decor);r.decor=voulu;if(change&&r.bati&&r.murs)try{habiller9(r,'mur')}catch(e){console.error('decor',e)}}
   for(const q of r.issues||[])if(q.clef){
    const oui=ouvert9(q),i=zones.indexOf(q.zone);if(oui&&i<0)zones.push(q.zone);else if(!oui&&i>=0)zones.splice(i,1)
    if(k===devis9[q.clef].de){
     if(!oui&&!q.achat){const D=devis9[q.clef],v=dansVille(r,q,0,-.72);q.achat={id:'achat-'+q.clef,name:D.nom+' · '+D.prix,x:v.x,z:v.z,facing:cotes9[q.cote][2],inside:true,reach:1.2,open(){proposer9(q)}}}
     const d=q.achat?doors.indexOf(q.achat):-1;if(!oui&&d<0)doors.push(q.achat);else if(oui&&d>=0)doors.splice(d,1)
     if(oui&&q.barre){q.barre.parent?.remove(q.barre);q.barre.traverse(o=>o.geometry?.dispose());q.barre=null;bois9b(r,q.cote)}else if(!oui&&!q.barre&&r.bati&&r.murs?.[q.cote]){bois9b(r,q.cote);barrer9(r,q)}}
    if(oui&&k===q.clef&&!r.bati&&builtTown)batir9(r)}}
  if(builtTown&&typeof facade9==='function'&&revoirPieces.toit!==etages.ouvert.filter(k=>k==='chambre'||k==='tourelle').length)facade9()
  revoirPieces.toit=etages.ouvert.filter(k=>k==='chambre'||k==='tourelle').length
 }
 revoirPieces.toit=etages.ouvert.filter(k=>k==='chambre'||k==='tourelle').length
 const propre=k=>!P.communs.has(k)
 P.garder=()=>{for(const [k,v] of Object.entries(P.volets))if(propre(k)&&v.tenir){const x=v.tenir();if(x!==undefined)keep.set(k,x)}}
 P.relire=sujets=>{
  const nom=P.prefixe(),L=(sujets||Object.keys(P.volets).filter(propre)).filter(k=>!sujets||(P.communs.has(k)?true:nom?k.startsWith(nom):!/^[a-z]{1,2}_/.test(k))).map(k=>nom&&k.startsWith(nom)?k.slice(nom.length):k)
  const vus=P.vus=Object.fromEntries(L.map(k=>[k,keep.get(k,undefined)]))
  for(const k of Object.keys(P.volets))if(L.includes(k)){const v=vus[k];try{P.volets[k].relire(v===undefined&&nom?structure(P.vierge[k]):v??null)}catch(e){if(!document.body)throw e;console.error('partie',k,e)}}
  redress();if(typeof donnerVisage==='function')donnerVisage(a,teintesDe(visage))
  hudKey='';seen='';updateHud();if(roam.active)townHud?.();if(typeof showBag==='function')showBag();if(typeof showContract==='function')showContract()
  signal('partie',{courante:P.courante,sujets:L})
 }
 const structure=v=>v===undefined?null:JSON.parse(JSON.stringify(v))
 const changer=nom=>{
  if(roam.active)roam.leave();if(typeof closeSheet==='function')closeSheet();if(typeof hush==='function')hush();P.garder();P.courante=nom;const neuve=keep.get('bourse',null)===null;P.relire();return neuve}
 P.entrer=(nom='histoire')=>{if(P.courante===nom)return false;const neuve=changer(nom);if(neuve)P.garder();return neuve}
 P.sortir=()=>{if(P.courante!=='libre')changer('libre')}
 P.effacer=(nom=P.courante)=>{const ici=P.courante;P.courante=nom;for(const k of Object.keys(P.volets))if(propre(k)&&k!=='visage'&&(P.volets[k].tenir||keep.get(k,null)!==null))keep.set(k,null);if(nom===ici)P.relire();P.courante=ici}
 P.monder=(m='',neuf=false)=>{
  if(m===P.monde&&!neuf||neuf&&!m)return false;if(P.courante!=='libre')changer('libre');if(roam.active)roam.leave();if(typeof closeSheet==='function')closeSheet();if(typeof hush==='function')hush();P.garder()
  if(neuf)for(const k of carnet.clefs())if(k.startsWith(m+'_')||k.startsWith(m+'h_'))carnet.ecrire(k,null)
  P.monde=m;if(m&&!niveaux[keep.get('niveau',null)])keep.set('niveau','ecuyer');P.relire();for(const k of P.experience)P.volets[k]?.relire(keep.get(k,null));if(P.courante==='libre'&&keep.get('bourse',null)===null)P.garder();return true}
 P.commencee=(nom='histoire')=>{const ici=P.courante;P.courante=nom;const oui=keep.get('bourse',null)!==null;P.courante=ici;return oui}
 const mis13=ici=>Object.fromEntries(kinds.filter(k=>typeof ici.worn?.[k]==='string'&&ici.worn[k]!==starter[k]).map(k=>[k,ici.worn[k]])),libre13=(la,ici)=>{const t9=[...(la.t||[])],n=[...(la.n||[1,1,1])],vu=[...(la.vu||[])];(ici.t||[]).forEach((D,i)=>{const j=D?[i,0,1,2].find(q=>!t9[q]):-1;if(j>=0){t9[j]=D;vu[j]=ici.vu?.[i]??null;n[j]=max(n[j]||1,ici.n?.[i]||1)}});return {...la,t:t9,n,vu}}
 carnet.fondre={bourse:(ici,la)=>({...la,coins:max(la.coins||0,ici.coins||0),wins:(la.wins||0)+(ici.wins||0),duels:(la.duels||0)+(ici.duels||0),owned:Object.fromEntries(kinds.map(k=>[k,[...new Set([...(la.owned?.[k]||[]),...(ici.owned?.[k]||[])])]])),
   worn:{...la.worn,...mis13(ici)},teints:Object.fromEntries([...new Set([...Object.keys(la.teints||{}),...Object.keys(ici.teints||{})])].map(k=>[k,{...la.teints?.[k],...ici.teints?.[k]}])),flacons:[...new Set([...(la.flacons||[]),...(ici.flacons||[])])],harnais:ici.harnais||la.harnais||'',collier:ici.collier||la.collier||''}),
  blasons:(ici,la)=>({...la,worn:ici.worn&&ici.worn!=='croix'?ici.worn:la.worn,won:[...new Set([...(la.won||[]),...(ici.won||[])])]}),
  emblemes:(ici,la)=>libre13(la,ici),penderie:(ici,la)=>Array.isArray(la)&&Array.isArray(ici)?[...la,...ici]:la}
}
//@@ plein.js
'use strict'
const plein19={refus:false,voulu:false,adresse:'https://les-heaumes.github.io/',site:globalThis.site19===true}
{
 const P=plein19,E=document.documentElement,dom=typeof document.createElement==='function'&&!!document.body&&!!E&&typeof document.body.append==='function',nav=globalThis.navigator||{},ua=String(nav.userAgent||'')
 const prendre=E?.requestFullscreen||E?.webkitRequestFullscreen,rendre=document.exitFullscreen||document.webkitExitFullscreen
 P.iphone=/iPhone|iPod/.test(ua);P.ipad=/iPad/.test(ua)||/Macintosh/.test(ua)&&(nav.maxTouchPoints||0)>1
 P.app=nav.standalone===true||!!globalThis.matchMedia?.('(display-mode: standalone),(display-mode: fullscreen),(display-mode: minimal-ui)')?.matches
 P.permis=()=>!!prendre&&(document.fullscreenEnabled??document.webkitFullscreenEnabled)===true
 P.plein=()=>!!(document.fullscreenElement||document.webkitFullscreenElement)
 P.auto=()=>keep.get('plein',!P.ipad)!==false
 P.entrer=()=>{if(!P.permis()||P.plein())return false;P.voulu=true;try{prendre.call(E,{navigationUI:'hide'})?.catch?.(()=>{P.refus=true})}catch{P.refus=true}if(dom)guetter();return true}
 P.remonter=()=>{
  for(const d of document.querySelectorAll?.('dialog[open]')||[]){
   const z=d.getBoundingClientRect(),e=document.elementFromPoint(z.left+z.width/2,z.top+z.height/2);if(!e||e.closest('dialog[open]')||!d.matches(':modal'))continue
   const lieu=d.parentNode,apres=d.nextSibling,foyer=d.contains(document.activeElement)?document.activeElement:null,defile=[...d.querySelectorAll('*')].filter(e=>e.scrollTop||e.scrollLeft).map(e=>[e,e.scrollTop,e.scrollLeft])
   d.remove();d.removeAttribute('open');lieu.insertBefore(d,apres);d.showModal()
   try{for(const n of d.getAnimations({subtree:true}))if(n.effect?.getTiming().iterations!==Infinity)n.finish()}catch{}
   for(const [e,y,x] of defile){e.scrollTop=y;e.scrollLeft=x}foyer?.focus?.({preventScroll:true})}}
 const guetter=()=>{let n=0;const voir=()=>{if(P.plein())P.remonter();if(++n<100)requestAnimationFrame(voir)};requestAnimationFrame(voir)}
 P.sortir=()=>{P.voulu=false;try{rendre?.call(document)?.catch?.(()=>{})}catch{}}
 P.seuil=suite=>{
  if(!P.amorcer())return false;let parti=false;const noms=['fullscreenchange','webkitfullscreenchange','fullscreenerror','webkitfullscreenerror'],va=e=>{if(parti)return;parti=true;setTimeout(()=>{if(e&&!P.plein())P.refus=P.voulu=false;suite()},e?90:0)}
  for(const n of noms)document.addEventListener(n,va,{once:true});setTimeout(va,900);return true}
 P.amorcer=()=>{if(P.refus||P.app||!P.auto()||!P.permis()||P.plein()||globalThis.innerHeight>=(globalThis.screen?.height||1e9)-4)return false;return P.entrer()}
 if(dom){
  const change=()=>{const la=P.plein();document.body.classList.toggle('plein19',la);if(la){P.remonter();setTimeout(P.remonter,120)}if(!la){if(P.voulu){P.refus=true;if(!paused&&!ended&&!roam.active&&!wire&&!$('#menu').open)togglePause()}P.voulu=false}if(typeof accueil==='object'&&accueil.ouvert){accueil.pose9=true;accueil.redire()}boutonner()}
  for(const n of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,change)
  $('#menu')?.addEventListener('click',e=>{if(e.isTrusted!==false&&e.target?.closest?.('.fleche,.medaille,.gold,.avis9 button:not(.ferme9)'))P.amorcer()},true)
  const dessin=on=>'<svg viewBox="0 0 32 32" aria-hidden="true"><path d="'+(on?'M12 5v7H5M27 12h-7V5M20 27v-7h7M5 20h7v7':'M5 12V5h7M20 5h7v7M27 20v7h-7M12 27H5v-7')+'"/></svg>'
  const rond=make('button','rond19');rond.type='button'
  const boutonner=()=>{const on=P.plein(),utile=!P.app&&(P.permis()||P.iphone);rond.hidden=!utile;const n=on?'Quitter le plein écran':'Plein écran';if(rond.title!==n){rond.title=n;rond.setAttribute('aria-label',n);rond.innerHTML=dessin(on)}}
  rond.onclick=()=>{if(typeof sonMenu==='function')sonMenu('reglage');if(P.iphone&&!P.permis())P.carte();else if(P.plein()){P.sortir();P.refus=true}else{P.refus=false;P.entrer()}}
  if(P.site)globalThis.pause19=()=>P.pause()
  P.pause=()=>{if(!paused&&!ended&&!roam.active&&!wire&&!$('#menu')?.open)togglePause()}
  boutonner();const tete=$('#menu')?.querySelector?.('.tete');tete?.append(rond)
  let colis='',colisDe=0;const lien=()=>P.adresse+(colis?'#partie='+colis:'')
  const preparer=()=>{if(P.site||!P.adresse||typeof amis!=='object'||!amis.emporter||Date.now()-colisDe<2500)return;colisDe=Date.now();amis.emporter().then(c=>{colis=c||'';for(const l of document.querySelectorAll('.aller19'))l.href=lien()}).catch(()=>{})}
  P.aller=(classe,...dedans)=>{preparer();const l=make('a',classe+' aller19');l.append(...dedans);l.href=lien();l.target='_blank';l.rel='noopener';l.addEventListener('pointerdown',()=>{colisDe=0;preparer()});l.addEventListener('click',()=>keep.set('adresse19vu',true));return l}
  P.partir=()=>{const l=P.aller('');l.hidden=true;($('#menu')?.open?$('#menu'):document.body).append(l);l.click();setTimeout(()=>l.remove(),900)}
  const icones={page:'<path d="M6 5h20v13H6z"/><path d="M6 23h20M6 28h13"/>',points:'<circle cx="7" cy="16" r="2.6"/><circle cx="16" cy="16" r="2.6"/><circle cx="25" cy="16" r="2.6"/>',partage:'<path d="M11 12H7v16h18V12h-4M16 21V4M10.500 9 16 3.500 21.500 9"/>',plus:'<path d="M6 6h20v20H6zM16 11v10M11 16h10"/>'}
  const touche=(k,mot)=>{const s=make('span','touche19'+(k==='points'?' pleine19':''));s.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true">'+icones[k]+'</svg>';if(mot)s.append(make('b','',mot));return s}
  const pas=(titre,...L)=>{const a=make('article',''),d=make('div','suite19');L.forEach((o,i)=>{if(i)d.append(make('i','','\u203a'));d.append(typeof o==='string'?make('b','',o):o)});a.append(make('h3','',titre),d);return a}
  let carte=null
  P.carte=()=>{
   if(!carte){
    carte=make('dialog','');carte.id='carte19';const fermer=button('J\u2019ai compris',()=>carte.close(),'gold');const boite=make('div','boite19');boite.append(make('h2','','Tout l\u2019écran pour le jeu'))
    if(P.adresse&&!P.site)boite.append(P.aller('gold ouvrir19','Ouvrir le jeu seul'))
    const un=pas('Le mieux : comme une application',touche('partage','Partager'),touche('plus','Sur l\u2019écran d\u2019accueil'));if(P.site)un.append(make('small','','Fais-le avant de commencer : l\u2019application garde sa propre partie.'))
    const glisser=button('Cacher les barres',()=>{carte.close();try{parent.postMessage('glisse19',location.origin)}catch{}},'puce');glisser.type='button'
    boite.append(un,P.site&&parent!==globalThis?pas('Ou tout de suite',glisser):pas('Ou tout de suite, dans Safari',touche('page'),touche('points'),'Masquer la barre d\u2019outils'),fermer)
    carte.append(boite);carte.addEventListener('click',e=>{if(e.target===carte)carte.close()});document.body.append(carte)}
   if(!carte.open)carte.showModal();keep.set('plein19vu',true)}
  if(typeof accueil==='object'){
   const seul=o=>P.site||!P.adresse?null:P.aller('inter geste10',o.el2('span','',make('strong','','Le jeu à son adresse'),make('small','','Sans rien autour, et ta partie te suit')),make('i',''))
   accueil.rayons.unshift(o=>P.app?null:P.permis()?o.rayon('Écran','confort',o.inter('Plein écran',P.ipad?'Un geste vers le bas en fait sortir':'Le jeu prend tout l\u2019écran dès que tu joues',P.plein()||P.auto()&&!P.ipad,()=>{const on=!(P.plein()||P.auto()&&!P.ipad);keep.set('plein',on);if(on){P.refus=false;P.entrer()}else P.sortir()}),seul(o)):P.iphone?o.rayon('Écran','confort',o.geste('Plein écran','Les gestes qui marchent sur un iPhone',P.carte),seul(o)):P.site?null:o.rayon('Écran','confort',seul(o)))
   accueil.avis.unshift(()=>{if(P.site||!P.adresse||keep.get('adresse19vu',false)||online.size||visite.active)return null;preparer();return {petit:'Le jeu a son adresse',grand:'Joue sans rien autour',texte:'Un simple lien pour tes amis, et ta partie te suit.',bouton:'Y aller',fn:P.partir,ferme:()=>keep.set('adresse19vu',true)}})
   accueil.avis.push(()=>P.iphone&&!P.app&&!P.permis()&&!keep.get('plein19vu',false)?{petit:'Sur ton iPhone',grand:'Joue en plein écran',texte:'Deux gestes, et les barres s\u2019en vont.',bouton:'Montre-moi',fn:P.carte}:null)}
 }
}
//@@ essai.js
'use strict'
const banc10={on:false,plein:99999,bas:30000,suites:[]}
{
 const E=banc10,dom=typeof document.createElement==='function'&&!!document.body
 E.on=dom&&keep.get('essai',true)!==false
 E.remplir=()=>{if(!E.on||partie.monde||partie.courante!=='libre'||purse.coins>=E.bas)return false;purse.reel??=purse.coins;purse.coins=E.plein;savePurse();hudKey='';updateHud();if(typeof accueil==='object'&&accueil.ouvert)setText('#purseMenu',String(purse.coins));return true}
 E.regler=v=>{E.on=!!v;keep.set('essai',E.on);if(E.on)E.remplir();else if(partie.courante==='libre'&&purse.reel!==undefined){purse.coins=purse.reel;delete purse.reel;savePurse()}hudKey='';updateHud()}
 E.tout=()=>{
  for(const k of kinds)purse.owned[k]=Object.keys(wares[k].items)
  if(typeof entrees9==='object')purse.entrees=Object.keys(entrees9);if(typeof robes9==='object')for(const k in robes9)purse.betes[k]={r:robes9[k].map(o=>o.id),p:parures9[k].map(o=>o.id)}
  for(const k in blasons)if(!book.won.includes(k))book.won.push(k);keep.set('blasons',book)
  partie.volets.etages.relire({ouvert:Object.keys(devis9),acquis:Object.fromEntries(Object.entries(decors9).map(([g,L])=>[g,Object.keys(L)])),decor:etages.decor});sauver9()
  for(const [k,G] of Object.entries(nidGoods))if(!G.gift&&!(nid.stock[k]>0)&&!ouPose9(k).length)nid.stock[k]=1;nidSave()
  for(const f of E.suites)try{f()}catch(e){if(!dom)throw e;console.error('essai',e)}
  savePurse();hudKey='';updateHud();return true
 }
 E.zero=()=>{partie.effacer('libre');E.remplir()}
 let n=0;listeners.push(name=>{if(name==='partie'||name==='round'||name==='town'||name==='ready'||name==='draw'&&!(++n%240))E.remplir()});E.remplir()
 let sur=0
 accueil.rayons.push(o=>{
  if(partie.courante!=='libre')return null
  if(partie.monde)return o.rayon('À l\u2019essai','confort',o.geste('Revenir à ma partie','Ton chevalier, ta bourse et ta maison t\u2019attendent',()=>{o.bruit('destination');debut13.monde(false)}),o.geste('Recommencer à neuf','Une chemise, trois sous, tout à refaire',()=>{o.bruit('destination');debut13.monde(true,true)}))
  const fait=(s,k='reglage')=>{o.peindre();o.mot(s);o.bruit(k)},efface=o.geste(sur?'Appuie encore pour effacer':'Repartir de zéro',sur?'Tenues, pièces, maison et victoires de la partie libre':'Pour essayer le jeu comme la première fois',()=>{
   if(!sur){sur=setTimeout(()=>{sur=0;if(accueil.ouvert)o.peindre()},4000);o.bruit('choix');o.peindre();return}clearTimeout(sur);sur=0;E.zero();fait('La partie libre repart de zéro.')})
  if(sur)efface.classList.add('sur10')
  return o.rayon('À l\u2019essai','confort',
   o.inter('Bourse pleine',E.on?'Toujours de quoi tout acheter, sauf dans l\u2019histoire':'Tu comptes tes vraies pièces',E.on,()=>E.regler(!E.on)),
   o.geste('Voir comme un nouveau joueur','En chemise et sans armure. Ta partie reste à côté, intacte',()=>{o.bruit('destination');debut13.monde(true)}),
   o.geste('Tout débloquer','Tenues, armes, bêtes, broderies, meubles et pièces de la maison',()=>{E.tout();fait('Tout est à toi. Passe au miroir de ta maison.')}),efface)})
}
//@@ manette.js
'use strict'
const manette={actif:false,nom:'',famille:'xbox',cible:null,vibre:true,inverse:false,plans:[],x:.5,y:.45}
{
 const M=manette,dom=typeof document.createElement==='function'&&!!document.body,nav=globalThis.navigator
 {const o=keep.get('manette',null);if(o&&typeof o==='object'){M.vibre=o.vibre!==false;M.inverse=o.inverse===true}}
 const garder=()=>keep.set('manette',{vibre:M.vibre,inverse:M.inverse})
 const noms={xbox:['A','B','X','Y','LB','RB','LT','RT'],sony:['\u2715','\u25cb','\u25a1','\u25b3','L1','R1','L2','R2'],nintendo:['B','A','Y','X','L','R','ZL','ZR']}
 M.bouton=i=>noms[M.famille][i]
 M.deviner=id=>/dual|playstation|sony|054c/i.test(id)?'sony':/nintendo|joy-?con|switch|057e/i.test(id)?'nintendo':'xbox'
 M.envoyer=(code,bas)=>{document.dispatchEvent(new KeyboardEvent(bas?'keydown':'keyup',{code,key:{Enter:'Enter',Escape:'Escape',Space:' '}[code]||code,bubbles:true,cancelable:true}))}
 const coup=code=>{M.envoyer(code,true);M.envoyer(code,false)}
 const tenus=new Map()
 const appuyer=(i,code)=>{if(tenus.has(i))relacher(i);tenus.set(i,code);M.envoyer(code,true)},relacher=i=>{const c=tenus.get(i);if(c===undefined)return;tenus.delete(i);M.envoyer(c,false)}
 const piloter=(x,y)=>{if(stick===null||stick==='manette'){stick='manette';stickX=x;stickZ=y}},rendre=()=>{if(stick==='manette'){stick=null;stickX=stickZ=0}}
 const val=(g,i)=>{const b=g.buttons?.[i];return b===undefined||b===null?0:typeof b==='number'?b:max(+b.value||0,b.pressed?1:0)}
 const manche=(x,y,mort)=>{x=+x||0;y=+y||0;const L=hypot(x,y);if(L<mort)return {x:0,y:0,L:0};const k=min(1,(L-mort)/(.93-mort));return {x:x/L*k,y:y/L*k,L:k}}
 const prises=()=>{try{return [...(nav?.getGamepads?.()||[])].filter(g=>g&&g.connected!==false&&g.buttons?.length>3)}catch{return []}}
 const remue=g=>[...g.buttons].some((b,i)=>val(g,i)>.4)||[...g.axes||[]].slice(0,4).some(v=>abs(v)>.45)
 const ouvert=o=>!!o&&!o.hidden&&o.isConnected!==false
 M.plans.push(()=>dom&&document.querySelector('dialog[open]'),()=>$('#talk'),()=>$('#boutique'),()=>$('#finish'))
 const plan=()=>{if(!dom)return null;for(const f of M.plans){const o=f();if(ouvert(o))return o}return paused&&!ended?document.body:null}
 const visible=o=>!o.disabled&&o.getClientRects().length>0&&!o.closest('[hidden],[inert]')&&getComputedStyle(o).visibility!=='hidden'
 const prenables=P=>[...(P===document.body?document.querySelectorAll('#pauseLabel,header button'):P.querySelectorAll('button,select,input,summary')),...(P.id==='boutique'?[$('#cabine19')].filter(Boolean):[])].filter(visible)
 let dernier=null,ou={x:0,y:0,texte:''},lieu=null
 M.viser=(o,bruit=true)=>{
  if(M.cible===o)return;M.cible?.classList?.remove('vise10');M.cible=o;if(!o)return
  o.classList.add('vise10');o.scrollIntoView?.({block:'nearest',inline:'nearest'});const r=o.getBoundingClientRect();ou={x:(r.left+r.right)/2,y:(r.top+r.bottom)/2,texte:o.textContent};if(bruit&&typeof sonMenu==='function')sonMenu('survol')}
 const retrouver=L=>L.find(o=>o.textContent===ou.texte&&ou.texte)||L.map(o=>{const r=o.getBoundingClientRect();return [hypot((r.left+r.right)/2-ou.x,(r.top+r.bottom)/2-ou.y),o]}).sort((p,q)=>p[0]-q[0])[0]?.[1]
 const premier=(P,L)=>L.find(o=>o.matches('.combattre,#again,#pauseLabel'))||(P.id==='talk'?L[0]:null)||L.find(o=>o.closest('#sheetBody')&&o.matches('.on'))||L.find(o=>o.closest('#sheetBody,.corps')&&!o.matches('.retour'))||L.find(o=>o.matches('.gold'))||L[0]
 M.suivre=P=>{const L=prenables(P);if(!L.length){M.viser(null);return L}const page=P.id+'/'+(P.id==='menu'?accueil.vue:P.id==='boutique'?sheet?.shop?.id:P.id==='talk'?$('#talkText').textContent:'');if(lieu!==page){lieu=page;M.viser(premier(P,L),false)}else if(!M.cible||!M.cible.isConnected||!L.includes(M.cible))M.viser(retrouver(L),false);return L}
 M.aller=(P,dx,dy)=>{
  const L=M.suivre(P),o=M.cible;if(!o)return false
  if(dx&&o.matches('input[type=range]')){o.value=+o.value+dx*(+o.step||1)*(((+o.max||100)-(+o.min||0))/(+o.step||1)>40?4:1);for(const n of ['input','change'])o.dispatchEvent(new Event(n,{bubbles:true}));return true}
  if(dx&&o.tagName==='SELECT'){const i=clamp(o.selectedIndex+dx,0,o.options.length-1);if(i!==o.selectedIndex){o.selectedIndex=i;o.dispatchEvent(new Event('change',{bubbles:true}))}return true}
  const c=o.getBoundingClientRect(),cx=(c.left+c.right)/2,cy=(c.top+c.bottom)/2;let best=null,s=1e9
  for(const q of L){if(q===o||q.contains(o)||o.contains(q))continue;const r=q.getBoundingClientRect(),x=(r.left+r.right)/2,y=(r.top+r.bottom)/2;if((dx?dx*(x-cx):dy*(y-cy))<7)continue
   const devant=max(0,dx?dx>0?r.left-c.right:c.left-r.right:dy>0?r.top-c.bottom:c.top-r.bottom),ecart=dx?max(0,r.top-c.bottom,c.top-r.bottom):max(0,r.left-c.right,c.left-r.right),n=devant+ecart*3.2+(dx?abs(y-cy):abs(x-cx))*.34;if(n<s){s=n;best=q}}
  if(best){M.viser(best);return true}return false}
 M.choisir=P=>{M.suivre(P);const o=M.cible;if(!o)return;enableAudio();if(o.tagName==='SELECT'){o.selectedIndex=(o.selectedIndex+1)%o.options.length;o.dispatchEvent(new Event('change',{bubbles:true}))}else o.click()}
 M.revenir=P=>{
  if(P===document.body){togglePause();return}
  const q=s=>[...P.querySelectorAll(s)].find(visible)
  if(P.id==='talk')hush();else if(P.id==='boutique')$('#sheetClose').click();else{const o=q('.retour,.fermer,[aria-label="Fermer"],[data-retour]')||q('.reprise');o?.click()}}
 M.onglet=(P,s)=>{
  if(accueil.touches&&P.id==='menu'){accueil.touches(s);return}
  const L=[...P.querySelectorAll(P.id==='boutique'?'#sheetTabs button':'[role=tab],.onglets button')].filter(o=>!o.disabled),i=L.findIndex(o=>o.matches('.on,[aria-selected=true]'));if(L.length<2)return
  const o=L[(max(0,i)+s+L.length)%L.length];o.click();o.scrollIntoView?.({block:'nearest',inline:'center'});ou.texte=''}
 const defilant=P=>{for(let e=M.cible;e&&e!==P.parentNode;e=e.parentElement)if(e.scrollHeight>e.clientHeight+4&&/auto|scroll/.test(getComputedStyle(e).overflowY))return e;return [...P.querySelectorAll('#sheetBody,.defile9,.liste9,.long12c')].find(e=>e.scrollHeight>e.clientHeight+4)||null}
 const ID=4242;let main=null,tient=null
 if(dom&&globalThis.Element?.prototype?.setPointerCapture)for(const n of ['setPointerCapture','releasePointerCapture']){const f=Element.prototype[n];Element.prototype[n]=function(id){if(id!==ID)return f.call(this,id)}}
 const doigt=(type,o)=>o?.dispatchEvent(new PointerEvent(type,{pointerId:ID,pointerType:'touch',isPrimary:true,button:0,buttons:type==='pointerup'?0:1,clientX:M.x*innerWidth,clientY:M.y*innerHeight,bubbles:true,cancelable:true}))
 const sous=()=>document.elementFromPoint(M.x*innerWidth,M.y*innerHeight)||C
 const montrerMain=on=>{if(!dom)return;if(!main){if(!on)return;main=make('div','');main.id='main10';main.innerHTML='<svg viewBox="0 0 40 44"><path d="M13 3c2.300 0 3.600 1.700 3.600 4v10l1-.200c1-1.700 4.700-1.500 5.200.500 1.600-1.200 4.600-.500 4.800 1.700 1.900-.600 4.400.600 4.400 3.200v7.800c0 6.300-3.800 10.500-10.200 10.500-5.200 0-7.700-2-10-6L6.600 25c-1.200-2.100.300-4.500 2.700-4.300V7c0-2.300 1.400-4 3.700-4z"/></svg>';document.body.append(main)}main.hidden=!on;if(on)main.style.transform=`translate(${(M.x*innerWidth).toFixed(1)}px,${(M.y*innerHeight).toFixed(1)}px) scale(${tient?.88:1})`}
 const lacherMain=()=>{if(!tient)return;const q=tient;tient=null;doigt('pointerup',q.o===C?C:sous())}
 const bas=[];let repete=0,sens='',fouet=false,visee='',vivant=0
 const sensDe=(m,g)=>{const x=(val(g,15)>.5?1:0)-(val(g,14)>.5?1:0),y=(val(g,13)>.5?1:0)-(val(g,12)>.5?1:0);if(x||y)return [x,x?0:y];if(m.L<.5)return [0,0];return abs(m.x)>abs(m.y)?[Math.sign(m.x),0]:[0,Math.sign(m.y)]}
 const flotte=()=>a.sol||a.sous||typeof fer9==='object'&&fer9.actif
 M.pas=(g,d)=>{
  const neuf=i=>val(g,i)>.5&&!bas[i],fini=i=>val(g,i)<=.5&&!!bas[i],mg=manche(g.axes?.[0],g.axes?.[1],.2),md=manche(g.axes?.[2],g.axes?.[3],.22)
  const scene=typeof stage==='object'&&stage,film=dom&&(depart.encours||!!arrivee.acte&&arrivee.acte!=='fini'),P=film?null:plan(),nid=!P&&pastime?.kind==='nid',assis=!P&&typeof auxGradins==='object'&&auxGradins.assis,apercu=typeof essayage==='object'&&essayage.actif
  for(const i of [...tenus.keys()])if(fini(i)||P&&i<8)relacher(i)
  if(nid||P||assis||film||apercu)rendre()
  montrerMain(nid&&M.actif);if(!nid)lacherMain()
  if(!P){if(M.cible)M.viser(null);lieu=null}
  const [sx,sy]=sensDe(mg,g),cle=sx+','+sy;let pousse=false;if(!sx&&!sy){sens='';repete=0}else if(cle!==sens){sens=cle;repete=.36;pousse=true}else if((repete-=d)<=0){repete=.13;pousse=true}
  const un=[0,1,2,3].some(neuf)
  if(film||apercu||scene&&!paused&&!P){if(un||neuf(9))coup('Enter')}
  else if(P){
   M.suivre(P);if(pousse&&!M.aller(P,sx,sy)&&sy){const e=defilant(P);if(e)e.scrollTop+=sy*90}
   if(neuf(0))M.choisir(P);else if(neuf(1))M.revenir(P);else if(neuf(4))M.onglet(P,-1);else if(neuf(5))M.onglet(P,1);else if(neuf(9)&&P===document.body)togglePause()
   else if((neuf(8)||neuf(9))&&P.id==='menu')M.revenir(P)
   if(md.L){const e=defilant(P);if(e&&abs(md.y)>.1)e.scrollTop+=md.y*d*1000;if(P.id==='boutique'&&sheet?.turn!==undefined&&abs(md.x)>abs(md.y)){if(sheet.fixe)tournette13.manche(md.x,0,d);else if(cabine19.solo){cabine19.tour+=md.x*d*3.2;cabine19.oisif=0}else sheet.turn+=md.x*d*3.2}}
  }
  else if(assis){if(un&&!neuf(1))coup('Enter');if(neuf(1))coup('Escape');const x=abs(md.x)>abs(mg.x)?md.x:mg.x;if(abs(x)>.3){auxGradins.cap=clamp(auxGradins.cap-x*d*1.6,-1.5,1.5);auxGradins.repos=0}if(neuf(9))coup('KeyP')}
  else if(nid){
   const v=tient?.38:.62,k=min(innerWidth,innerHeight);M.x=clamp(M.x+mg.x*d*v*k/innerWidth*1.5,.01,.99);M.y=clamp(M.y+mg.y*d*v*k/innerHeight*1.5,.01,.99)
   if(neuf(0)){const o=sous();tient={o,x:M.x,y:M.y};doigt('pointerdown',o)}else if(tient&&mg.L)doigt('pointermove',tient.o)
   if(fini(0)&&tient){const q=tient,b=q.o.closest?.('button');lacherMain();if(b&&sous().closest?.('button')===b)b.click()}
   if(md.L)tournette13.manche(md.x,md.y*(M.inverse?-1:1),d);if(neuf(10)||neuf(11))tournette13.remettre()
   {const z=val(g,7)-val(g,6);if(abs(z)>.1){if(accrocher9.plan==='mur')pastime.shot.zoom=clamp(pastime.shot.zoom*Math.exp(-z*d),4.5,16);else tournette13.loupe(Math.exp(-z*d))}}
   if(neuf(2)||neuf(5))nidTurn();if(neuf(4))nidStow();if(neuf(3)){const L=[...document.querySelectorAll('#nidVues button')].filter(visible),i=L.findIndex(o=>o.matches('.on')||o.dataset.plan===accrocher9.plan);L[(i+1)%max(1,L.length)]?.click()}if(neuf(1)||neuf(9))$('#nidDone').click()
  }
  else if(!paused&&!veiled9()){
   piloter(mg.x,mg.y)
   if(roam.active){
    yaw-=md.x*d*2.7;pitch=clamp(pitch+md.y*d*1.35*(M.inverse?-1:1),.073,1.27);const z=val(g,7)-val(g,6)+(val(g,12)>.5?1:0)-(val(g,13)>.5?1:0);if(abs(z)>.1&&!pastime)zoom=clamp(zoom*Math.exp(-z*d*.9),3.3,14)
    if(neuf(0))appuyer(0,'Enter');if(neuf(1)&&pastime)pastime.key('leave');if(neuf(3)&&!pastime)coup('KeyG');if(neuf(2)&&!pastime)$('#rideButton').onclick?.();if(neuf(4)&&!pastime)openMap();if(neuf(10)||neuf(11))resetCamera()
   }else if(flotte()){for(const i of [0,1,2,3,4,5,7])if(neuf(i))coup('Space');if(neuf(6))appuyer(6,'ShiftLeft')}
   else{
    if(neuf(0))coup('KeyC');if(neuf(1))coup('KeyK');if(neuf(3))coup('KeyG');if(neuf(5))coup('KeyR')
    if(neuf(2))appuyer(2,'Space');if(neuf(7))appuyer(7,'KeyF');if(neuf(4))appuyer(4,'KeyE');if(neuf(6))appuyer(6,'ShiftLeft')
    if(neuf(11))fight.lock?.();if(neuf(10))resetCamera()
    const s=md.L>.72?abs(md.x)>abs(md.y)?md.x<0?'KeyU':'KeyO':md.y<0?'KeyI':'KeyJ':'',garde=pointerGuard()
    if(fight.locked||garde){if(s&&!fouet){fouet=true;visee=s;garde?M.envoyer(s,true):coup(s)}else if(!s&&md.L<.45){if(visee&&garde)M.envoyer(visee,false);visee='';fouet=false}}
    else{yaw-=md.x*d*2.7;pitch=clamp(pitch+md.y*d*1.35*(M.inverse?-1:1),.073,1.27)}
    for(const [i,c] of [[12,'KeyI'],[13,'KeyJ'],[14,'KeyU'],[15,'KeyO']])if(neuf(i))appuyer(i,c)
   }
   if(neuf(9))coup('KeyP');if(neuf(8)){if(acharne.actif)acharne.finir();else $('#kit').onclick?.()}
  }
  for(let i=0;i<17;i++)bas[i]=val(g,i)>.5
 }
 const veiled9=()=>roam.active&&typeof veiled!=='undefined'&&!!veiled
 M.poser=()=>{for(const i of [...tenus.keys()])relacher(i);lacherMain();bas.length=0;rendre();if(M.cible)M.viser(null);lieu=null;fouet=false;visee=''}
 M.prendre=on=>{if(M.actif===on)return;M.actif=on;if(dom){document.body.classList.toggle('manette10',on);document.body.dataset.manette=M.famille;for(const [k,i] of [['A',0],['B',1],['X',2],['Y',3],['G',4],['D',5]])document.body.style.setProperty('--b'+k,'"'+M.bouton(i)+'"')}if(!on)M.poser();hudKey=''}
 M.secouer=(fort,doux,ms)=>{if(!M.vibre||!M.actif||!dernier)return;try{const v=dernier.vibrationActuator;const p=v?.playEffect?v.playEffect('dual-rumble',{duration:ms,strongMagnitude:clamp(fort),weakMagnitude:clamp(doux)}):dernier.hapticActuators?.[0]?.pulse?.(clamp(max(fort,doux)),ms);p?.catch?.(()=>{})}catch{}}
 listeners.push((name,e)=>{
  if(!M.actif||roam.active&&name!=='smash')return
  if(name==='hit'){if(e.q===a)M.secouer(.45+.05*min(10,e.points||0),.6,150);else if(e.p===a)M.secouer(.1,.38,70)}
  else if(name==='block'){if(e.p===a||e.q===a)M.secouer(.2,.5,80)}else if(name==='parry'){if(e.p===a)M.secouer(.7,.7,120)}else if(name==='land'){if(e.p===a&&e.loss)M.secouer(.8,.4,180)}else if(name==='end')M.secouer(.6,.8,420)
 })
 M.nommer=g=>{dernier=g;const f=M.deviner(g.id||'');if(f!==M.famille){M.famille=f;if(M.actif){M.actif=false;M.prendre(true)}}M.nom=String(g.id||'Manette').replace(/\s*\(.*?\)\s*|extended gamepad|wireless controller/gi,' ').replace(/\s+/g,' ').trim()||'Manette'}
 M.saluer=()=>{if(M.salue)return;M.salue=true;say(`Manette · ${M.bouton(2)} frappe, ${M.bouton(0)} esquive, ${M.bouton(6)} garde`,4.6)}
 if(dom&&typeof nav?.getGamepads==='function'){
  let avant=0;const tour=(now,seul)=>{
   const L=prises();if(!L.length){if(M.actif)M.prendre(false);M.la=false;if(seul!==true)setTimeout(()=>requestAnimationFrame(tour),500);return}
   M.la=true;const d=min(.05,max(0,(now-avant)/1000));avant=now;const g=L.find(q=>q.index===dernier?.index&&q.id===dernier?.id)&&(!L.some(q=>q.index!==dernier.index&&remue(q)))?L.find(q=>q.index===dernier.index):L.find(remue)||L[0]
   if(!dernier||g.index!==dernier.index||g.id!==dernier.id){M.nommer(g);if(accueil.ouvert&&accueil.vue==='duel')accueil.redire?.()}dernier=g;if(remue(g))M.vive=now
   if(!M.actif&&remue(g)){enableAudio();M.prendre(true);M.saluer();for(let i=0;i<17;i++)bas[i]=val(g,i)>.5;if(!plan()&&!paused){}}
   else if(M.actif&&!document.hidden)M.pas(g,d)
   if(seul!==true)requestAnimationFrame(tour)}
  M.relire=now=>{if(M.la)tour(now,true)}
  requestAnimationFrame(tour);window.addEventListener('gamepaddisconnected',()=>{if(!prises().length&&M.actif){M.prendre(false);if(!roam.active&&!paused&&!ended&&!$('#menu').open)togglePause();say('La manette s\u2019est éteinte',2.6)}})
  document.addEventListener('pointerdown',e=>{if(M.actif&&e.isTrusted)M.prendre(false)},{capture:true,passive:true})
 }
 M.legende=()=>[[M.bouton(2),'Frapper, tenir pour un coup appuyé'],['Manche droit','Plongeant, fauche, revers'],[M.bouton(0),'Esquiver'],[M.bouton(6),'Garder'],[M.bouton(5),'Charger'],[M.bouton(3),'Saisir'],[M.bouton(1),'Pied'],[M.bouton(4),'Ramasser, viser, lancer']]
 accueil.rayons.push(o=>{
  const la=M.la,l=make('div','legende10');for(const [b,s] of M.legende())l.append(o.el2('span','',make('b','',b),document.createTextNode(s)))
  const etat=o.el2('div','etat10',make('strong','',la?(M.nom||'Manette')+' est prête':'Aucune manette pour l\u2019instant'),make('small','',la?'Elle mène aussi la ville, les boutiques et les menus.':'Allume-la, associe-la dans les réglages Bluetooth de ta tablette, reviens ici et appuie sur un de ses boutons.'))
  return o.rayon('Manette','confort manette9',etat,o.inter('Vibrations','Elle tremble quand un coup porte',M.vibre,()=>{M.vibre=!M.vibre;garder();M.secouer(.5,.5,160)}),o.inter('Vue inversée','Manche droit vers le haut : regarder en bas',M.inverse,()=>{M.inverse=!M.inverse;garder()}),l)})
}
//@@ repetition.js
'use strict'
const repet26={on:true,etat:'',pas:0,ms:0,fin:0,limite:900,minuteries:0,avancer:()=>false,finir(){},auMenu:()=>false}
{
 const Q=repet26,GESTES='hit hit kick hit evade grip hit shove rush hit slam hit evade kick'.split(' '),NATIFS=['setTimeout','setInterval','requestAnimationFrame','requestIdleCallback'];let reel=null,vrais=null,tete=null,doigt=-9999
 const tenus=()=>{const T9={appris:()=>met9,habits:()=>habits,lecon:()=>learned,agres:()=>ressorts.vus,visage:()=>visage};for(const [k,v] of Object.entries(partie.volets))if(v.tenir)T9[k]=v.tenir;return T9},dire=f=>JSON.stringify(f()??null)
 const entrer=()=>{
  const {on,garde,dernier,suivant}=panoplies;reel={v:{bot,skill,free,limitSeconds,muted,yaw,pitch,zoom,foeLook,manner,paused},rival:{on,garde,dernier,suivant},courante:partie.courante,suite:typeof avance13==='object'?avance13.suite:null,mouler:donnerVisage,pret:coulisses.pret,reflet:reflect}
  if(reel.suite)avance13.suite=null
  partie.courante='visite';muted=bot=free=true;limitSeconds=0;skill=.65;paused=false;if(foeLook)panoplies.garde=true;else panoplies.on=false
  coulisses.pret=true
  reflect=()=>{}
  const mouler=donnerVisage;donnerVisage=(p,v)=>{if(p!==b)mouler(p,v)}
  vrais={};for(const k of NATIFS)if(typeof globalThis[k]==='function'){vrais[k]=globalThis[k];globalThis[k]=()=>{Q.minuteries++;return 0}}}
 const sortir=()=>{for(const k in vrais)globalThis[k]=vrais[k];stick=null;stickX=stickZ=0;({bot,skill,free,limitSeconds,muted,yaw,pitch,zoom,foeLook,manner,paused}=reel.v);Object.assign(panoplies,reel.rival);partie.courante=reel.courante;donnerVisage=reel.mouler;coulisses.pret=reel.pret;reflect=reel.reflet;if(reel.suite)avance13.suite=reel.suite;reel=vrais=null}
 const faute=e=>{if(!document.body)throw e;noterFaute15('répétition',e);Q.limite=0}
 const unPas=()=>{
  const n=Q.pas++;if(n%24===12&&!a.k)queueAction(GESTES[(n/24|0)%GESTES.length])
  const h=n/70;stick=n%210<150?1:null;stickX=stick?sin(h):0;stickZ=stick?-.8+.5*cos(h*1.7):0
  for(const p of [a,b])if(p.hp<55)p.hp=maxHP
  step(1/60)}
 Q.avancer=(ms=12)=>{
  if(!Q.on||Q.etat==='faite')return false;const de=performance.now();entrer()
  try{if(Q.etat!=='joue'){tete=Object.fromEntries(Object.entries(tenus()).map(([k,f])=>[k,dire(f)]));Q.etat='joue';reset();if(typeof stage==='object')stage?.finir?.()}while(Q.pas<Q.limite&&performance.now()-de<ms)unPas()}catch(e){faute(e)}finally{sortir()}
  Q.ms+=performance.now()-de;if(Q.pas>=Q.limite)Q.finir();return Q.etat==='joue'}
 Q.finir=()=>{
  if(Q.etat!=='joue')return
  Q.etat=Q.pas<Q.limite?'pause':'faite';const de=performance.now();entrer()
  try{reset();if(typeof stage==='object')stage?.finir?.();say('');msg=0}catch(e){faute(e)}finally{sortir()}
  try{carnet.oublier();const T9=tenus();for(const k in tete)if(T9[k]&&dire(T9[k])!==tete[k])partie.volets[k]?.relire(JSON.parse(tete[k]))}catch(e){faute(e)}
  tete=null;Q.fin=Math.round(performance.now()-de)}
 const libre=()=>typeof accueil==='object'&&accueil.ouvert&&accueil.neuf&&accueil.vue==='jeu'&&paused&&!stage&&!roam.active&&!wire&&!ended&&!sheet&&(typeof arrivee!=='object'||!arrivee.acte||arrivee.acte==='fini')
 Q.auMenu=()=>{if(Q.etat==='faite'||!Q.on)return false;if(!libre()||performance.now()-doigt<900){Q.finir();return false}Q.avancer(12);return true}
 if(typeof aisance==='object'&&aisance.loge){const loge=aisance.loge;aisance.loge=()=>loge()||Q.auMenu()}
 if(typeof document.addEventListener==='function')for(const n of ['pointerdown','keydown','click'])document.addEventListener(n,()=>{doigt=performance.now();if(!reel)Q.finir()},true)
 {const r=reset,g=partie.garder;reset=(...x)=>{if(!reel)Q.finir();return r(...x)};if(g)partie.garder=(...x)=>{if(!reel)Q.finir();return g(...x)}}
 listeners.push(name=>{if(name==='end'&&!reel)Q.etat='faite'})
}
//@@
